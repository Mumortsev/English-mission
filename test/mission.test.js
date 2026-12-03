import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { missions, chapters, firstMissionReviews, welcomeCheckpoints } from '../public/content.js';
import { recordings } from '../public/audio/catalog.js';
import { accepts, stepsOf, schedule, intervals, flightPass, readProgress, assessSteps, addEvidence } from '../public/engine.js';
import { aiService } from '../server/ai.js';

test('course has 48 places and all eight Welcome missions, with unique steps and complete audio',async()=>{
  assert.equal(chapters.flatMap(x=>x[2]).length,48);
  assert.deepEqual(missions.map(m=>m.title),chapters[0][2]);
  const allIds=new Set();
  const variants=welcomeCheckpoints.flatMap(check=>check.variants);
  for(const mission of [...missions,...variants]){
    const steps=stepsOf(mission);
    if(mission.id) {
      assert.equal(mission.stages.length,7);
      assert.ok(steps.length>=17);
      steps.push(...(mission.review??firstMissionReviews[mission.id]??[]));
    }
    for(const id of mission.key??[])assert.ok(steps.some(step=>step.id===id&&step.answers?.length));
    for(const step of steps){
      assert.ok(!allIds.has(step.id),step.id);
      allIds.add(step.id);
    }
    for(const step of steps){
      if(step.options)assert.ok(step.options.some(a=>accepts(step.answers,a)));
      if(step.tokens)assert.deepEqual(step.tokens.map(x=>x.toLowerCase()).sort(),
        step.answers[0].toLowerCase().replace(/[^a-z0-9' -]/g,'').split(' ').sort(),step.id);
      if(step.rows)assert.equal(step.rows.find(r=>r.flight===flightPass.flight)?.gate,step.target);
      for(const key of step.lines??(step.audio?[step.audio]:[])){
        assert.ok(recordings[key],key);
        assert.ok((await stat(new URL(recordings[key].file,new URL('../public/',import.meta.url)))).size>1000);
      }
    }
  }
  assert.deepEqual(welcomeCheckpoints.map(check=>check.after),[missions[3].id,missions[7].id]);
  assert.equal(stepsOf(missions[0]).at(-1).kind,'issue');
  assert.equal(stepsOf(missions[1])[0].kind,'read');
});
test('equivalent phrases, punctuation, and gate spacing are accepted',()=>{
  assert.ok(accepts(["I'd like an aisle seat, please."],"I would like an aisle seat"));
  assert.ok(accepts(["Where is gate B12?"],"Excuse me, where’s gate B 12?"));
  assert.ok(accepts(['3:10 p.m.'],'3:10 pm'));
  assert.ok(!accepts(['I have two suitcases.'],'I have one suitcase'));
});
test('review intervals adapt and corrupted storage recovers',()=>{
  let progress;
  for(const days of intervals){progress=schedule(progress,true,0); assert.equal(progress.due,days*86400000);}
  assert.deepEqual(schedule(progress,false,0),{level:0,due:86400000});
  assert.equal(readProgress({getItem:()=>'{broken'}).version,1);
});
test('checkpoint requires both 75% and the key goal, excluding speech',()=>{
  const material=welcomeCheckpoints[0].variants[0];
  const steps=stepsOf(material);
  const results=Object.fromEntries(steps.map(step=>[step.id,{independent:true}]));
  const score=()=>assessSteps(steps,results,.75,material.key);
  assert.deepEqual(score(),{correct:7,total:7,needed:6,target:true,passed:true});
  results[material.key[0]].independent=false;
  assert.equal(score().correct,6);
  assert.equal(score().passed,false);
  assert.equal(score().target,false);
  assert.notDeepEqual(steps,stepsOf(welcomeCheckpoints[0].variants[1]));
});

test('legacy saves retain progress and evidence takes at least seven days',()=>{
  const saved={version:1,missions:{gate:{done:true,index:19}},pass:{seat:'12C'},review:{'g-arrival':{level:3,due:123}}};
  const progress=readProgress({getItem:()=>JSON.stringify(saved)});
  assert.deepEqual(progress.missions,saved.missions);
  assert.deepEqual(progress.pass,saved.pass);
  assert.deepEqual(progress.review,saved.review);
  assert.deepEqual(progress.evidence,{});
  const first=addEvidence(null,0);
  assert.equal(addEvidence(first,6*86400000).settled,false);
  assert.equal(addEvidence(first,7*86400000).settled,true);
  assert.equal(addEvidence(first,86400000,true).transferred,true);
});

test('cloud checks validate context and persist usage even on invalid model output',async(t)=>{
  const temp=await mkdtemp(join(tmpdir(),'mission-test-'));
  t.after(()=>rm(temp,{recursive:true,force:true}));
  const usageFile=join(temp,'cost.json');
  const fetchImpl=async(url,request)=>{
    assert.match(url,/polza\.ai/);
    const parsed=JSON.parse(request.body);
    assert.equal(parsed.model,'deepseek/deepseek-v4-flash');
    return Response.json({usage:{cost_rub:.005,prompt_tokens:22,completion_tokens:10},choices:[{message:{content:
      parsed.messages[1].content.includes('malformed')?'invalid':JSON.stringify({communicated:true,grammar:false,feedback:'Исправьте артикль.',reply:'Here you are.'})
    }}]});
  };
  const ai=aiService({key:'test',usageFile,fetchImpl});
  await assert.rejects(ai.ask({kind:'check',step:'fake',answer:'Example'},'test'),{status:400});
  const result=await ai.ask({kind:'check',step:'ci-choose-seat',answer:'A window seat'},'test');
  assert.equal(result.grammar,false);
  await assert.rejects(ai.ask({kind:'mentor',answer:'malformed'},'test'),{status:502});
  const second=aiService({key:'test',usageFile,fetchImpl,budget:.01});
  assert.equal((await second.status()).usage.tokens,64);
  assert.equal((await second.status()).usage.requests,2);
  await assert.rejects(second.ask({kind:'mentor',answer:'example'},'test'),{status:429});
});
