import test from 'node:test';
import assert from 'node:assert/strict';
import { stat } from 'node:fs/promises';
import { zeroLessons, zeroDiagnostic, zeroExtra } from '../public/lessons/zero.js';
import { zeroRecordings, zeroLetters, zeroNumbers } from '../public/audio/zero.js';
import { accepts, emptyProgress, stepsOf, readProgress, assessSteps } from '../public/engine.js';
import { firstRoute, nextZeroQuestion, zeroRecommendations, zeroAudioStatus } from '../public/zero-engine.js';

const correct={independent:true,correct:true};
const missing={skipped:true,independent:false};
const base=()=>Object.fromEntries(zeroDiagnostic.map(step=>[step.id,correct]));

test('Mission Zero adapts by block, retains gaps and excludes optional speech',()=>{
  const answers=base();
  assert.equal(nextZeroQuestion({}).id,'z-d01');
  assert.equal(nextZeroQuestion(answers),undefined);
  assert.deepEqual(zeroRecommendations(answers).filter(row=>row.recommended),[]);
  answers['z-d03']={...missing,audioUnavailable:true};
  answers['z-d06']={...correct,hints:1};
  assert.equal(nextZeroQuestion(answers).id,'z-dx2');
  answers['z-dx2']=correct;
  assert.equal(nextZeroQuestion(answers).id,'z-dx3');
  answers['z-dx3']=correct;
  assert.deepEqual(zeroRecommendations(answers).filter(row=>row.recommended).map(row=>row.id),['z2','z3']);
  assert.deepEqual(zeroAudioStatus(answers),{checked:2,correct:2,unverified:1});
  assert.equal(nextZeroQuestion({...answers,'z-d11':undefined}).id,'z-d11');
  const none=Object.fromEntries(zeroDiagnostic.map(step=>[step.id,missing]));
  assert.equal(nextZeroQuestion(none),undefined);
  assert.equal(zeroRecommendations(none).filter(row=>row.recommended).length,5);
});

test('first launch leads to Mission Zero, existing profiles and opt-outs lead to Welcome',()=>{
  assert.equal(firstRoute(emptyProgress()),'diagnostic');
  assert.equal(firstRoute({...emptyProgress(),zero:{status:'running',attempts:{'z-d01':correct}}}),'diagnostic');
  assert.equal(firstRoute({...emptyProgress(),zero:{status:'skipped'}}),'home');
  assert.equal(firstRoute({...emptyProgress(),zero:{status:'done',enteredWelcome:true}}),'home');
  const legacy={version:1,missions:{gate:{index:19,done:true}},pass:{gate:'A6',seat:'12C'},diagnostic:2};
  const parsed=readProgress({getItem:()=>JSON.stringify(legacy)});
  assert.equal(firstRoute(parsed),'home');
  assert.deepEqual(parsed.pass,legacy.pass);
  assert.deepEqual(parsed.missions,legacy.missions);
  assert.equal(parsed.diagnostic,2);
  assert.equal(parsed.zero,null);
});

test('five lessons have independent variants and all promised audio files',async()=>{
  assert.equal(zeroLessons.length,5);
  assert.equal(zeroLetters.length,26);
  assert.equal(zeroNumbers.length,24);
  const known=new Set();
  const records = new URL('../public/',import.meta.url);
  for(const entry of Object.values(zeroRecordings))assert.ok((await stat(new URL(entry.file,records))).size>1000);
  const steps=[...zeroDiagnostic,...zeroExtra,...zeroLessons.flatMap(lesson=>{
    const standard=stepsOf(lesson);
    const final=standard.filter(step=>step.transfer);
    assert.deepEqual(assessSteps(final,Object.fromEntries(final.map(step=>[step.id,correct])),lesson.threshold,[]),
      {correct:2,total:2,needed:2,target:true,passed:true});
    assert.equal(lesson.retry.steps.length,2);
    return [...standard,...lesson.retry.steps,...lesson.review];
  })];
  for(const step of steps){
    assert.ok(!known.has(step.id),step.id);
    known.add(step.id);
    for(const key of [step.audio,...(step.lines??[]),...(step.audioGroups??[]).flatMap(group=>group.items.map(item=>item.id))].filter(Boolean))
      assert.ok(zeroRecordings[key],key);
    if(step.options)assert.ok(step.options.some(option=>accepts(step.answers,option)),step.id);
  }
  assert.ok(accepts(zeroDiagnostic.find(step=>step.id==='z-d10').answers,'Excuse me, where’s the toilet'));
});
