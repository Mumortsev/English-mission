import fs from 'node:fs';
import assert from 'node:assert/strict';
import {makeModel,DAY} from './06_ADAPTIVE_ENGINE.mjs';
import {makeReferenceBank} from './07_REFERENCE_OUTCOME_ADAPTER.mjs';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
const data=read('07_REFERENCE_OUTCOME_BANK.json'),spec=read('06_ADAPTIVE_CONTRACT.json'),map=read('07_CAMPAIGN_MAP.json'),model=makeModel(spec),bank=makeReferenceBank(data,model);
const checks=[];function check(n,f){f();checks.push(n)}
const same=(a,b)=>assert.deepEqual(a,b),now=1000000,cap={audio:true,microphone:true,speechVerifier:true,offlineVerifier:true};
const ids=data.contracts.map(x=>x.id);
check('nine reviewed reference contracts, three exact outcome families',()=>{same(ids.length,9);same(new Set(ids).size,9);for(const id of ['R03','R04','A104'])same(data.contracts.filter(x=>x.outcomeId===id).length,3);});
check('preserve exact stage06 required slots, distinct facts and contexts',()=>{for(const t of data.contracts){const o=spec.outcomes.find(x=>x.id===t.outcomeId);same(t.evaluatorOnly.slots.map(x=>x.modality+':'+x.slot).sort(),Object.entries(o.requirements).flatMap(([k,v])=>v.map(s=>k+':'+s)).sort());assert(t.authorValidated&&t.registryStatus==='reference_only'&&t.fresh&&t.exactDependenciesComplete);if(t.freshness.baselineNames)assert(!t.freshness.baselineNames.includes(t.evaluatorOnly.name));}same(new Set(data.contracts.map(x=>x.factKey)).size,9);same(new Set(data.contracts.map(x=>x.contextKey)).size,9)});
check('exact dependency forms, channels and recursive prerequisites',()=>{function validate(d,chapter){const l=map.lexical.find(x=>x.key===d.id),g=map.micro.find(x=>x.id===d.id);assert(l||g,d.id);assert((l??g).chapter<=chapter);assert((l??g).channels.includes(d.modality),d.id+' '+d.modality);if(l)assert(l.forms.includes(d.form));if(g)for(const id of g.requiresAll){assert(d.prerequisites?.[id]);validate(d.prerequisites[id],chapter)}}for(const t of data.contracts)for(const d of t.dependencies)validate(d,t.chapter)});
const good=t=>t.outcomeId==='A104'?{trustedAdapter:true,support:'H0',readingDisplayed:true,documentMatchesTask:true,actualSelection:true,selections:t.evaluatorOnly.answers}:t.outcomeId==='R04'?{trustedAdapter:true,support:'H0',readingDisplayed:true,selected:t.evaluatorOnly.choice,actualTyping:true,name:t.evaluatorOnly.name}:{trustedAdapter:true,support:'H0',calibratedVerifier:true,introRecorded:true,intro:{name:'correct',greeting:'correct'},audioPlayed:true,replyRecorded:true,replyAfterAudio:true,separateRecordings:true,reply:'correct'};
function profile(t,at){const p=model.profileAt([],at);function seed(d){p.skills[model.key(d.id,d.modality,d.form)]={status:'retained',dueAt:at+10*DAY};for(const x of Object.values(d.prerequisites??{}))seed(x)}for(const d of t.dependencies)seed(d);return p}
const run=(t,patch={},at=now,attempt=t.id+'-'+at,capability=cap)=>bank.grade(t.id,{...good(t),...patch},{attemptId:attempt,at},profile(t,at),capability);
check('reference learner view omits evaluator and raw audio',()=>{for(const t of data.contracts){const v=bank.view(t.id);assert(!('evaluatorOnly'in v));assert(!('npcAudio'in v.visible))}});
check('all nine exact reference task routes and actual 06 complete grading',()=>{for(const t of data.contracts)same(run(t).status,'complete')});
check('untrained exact dependency prevents independent task',()=>{for(const t of data.contracts)same(bank.grade(t.id,good(t),{attemptId:'test',at:now},model.profileAt([],now),cap).status,'not_eligible')});
check('unknown registry ID, unsupported hint, leaked answer and untrusted submission',()=>{const t=data.contracts[0];same(bank.grade('invented',good(t),{attemptId:'x',at:now},profile(t,now),cap).status,'not_eligible');for(const t of data.contracts){same(run(t,{support:'H3'}).status,'not_eligible');same(run(t,{answerLeak:true}).status,'not_eligible');same(run(t,{trustedAdapter:false}).status,'not_eligible')}});
check('R04 exact trip selection, name and constrained input',()=>{for(const t of data.contracts.filter(x=>x.outcomeId==='R04')){const wrong=t.evaluatorOnly.choice==='choice0'?'choice1':'choice0';same(run(t,{selected:wrong}).status,'failed');same(run(t,{name:'Wrongname'}).status,'failed');same(run(t,{paste:true}).status,'incomplete');same(run(t,{autofilled:true}).status,'incomplete');same(run(t,{readingDisplayed:false}).status,'incomplete')}});
check('R03 wrong identity, missing separate reply, unavailable microphone and unverified speech',()=>{for(const t of data.contracts.filter(x=>x.outcomeId==='R03')){same(run(t,{intro:{name:'incorrect',greeting:'correct'}}).status,'failed');same(run(t,{replyAfterAudio:false}).status,'incomplete');same(run(t,{separateRecordings:false}).status,'incomplete');same(run(t,{calibratedVerifier:false}).status,'incomplete');same(run(t,{},now,'disabled',{audio:false,microphone:false}).status,'not_eligible')}});
check('actual 06 retention uses distinct context and fact at least 24h apart',()=>{for(const id of ['R03','R04','A104']){const a=data.contracts.filter(x=>x.outcomeId===id),r1=run(a[0]).run,r2=run(a[1],{},now+DAY).run,rEarly=run(a[1],{},now+1).run,rDup=run(a[0],{},now+DAY).run;assert(r1&&r2);same(model.outcomeStatus(id,[r1],now),'provisional');same(model.outcomeStatus(id,[r1,rEarly],now+1),'provisional');same(model.outcomeStatus(id,[r1,rDup],now+DAY),'provisional');same(model.outcomeStatus(id,[r1,r2],now+DAY),'retained')}});
check('A104 exact selected source row, semantic option labels, independent critical slots and wrong-row traps',()=>{
 const cards=data.contracts.filter(t=>t.outcomeId==='A104'),positions={place:new Set(),time:new Set(),item:new Set()};
 const places={airport:'аэропорт',station:'вокзал',hotel:'гостиница',museum:'музей',park:'парк'},types={'one way':'в один конец','return ticket':'туда и обратно'};
 for(const t of cards){
  const v=bank.view(t.id).visible,row=v.document.rows.find(r=>r[0]===v.role.number),other=v.document.rows.find(r=>r[0]!==v.role.number),k=t.evaluatorOnly.answers;
  assert(row&&other);same(row.map(x=>x.toLowerCase()),t.evaluatorOnly.sourceRow);
  const timeLabel=x=>x.split(':').map((n,j)=>Number(n)+' '+(j?'мин':'ч')).join(' ');
  const expected={place:places[row[1].toLowerCase()],time:timeLabel(row[2]),item:types[row[3].toLowerCase()]};
  const distractor={place:places[other[1].toLowerCase()],time:timeLabel(other[2]),item:types[other[3].toLowerCase()]};
  assert(!JSON.stringify(v).includes('answers'));assert(!JSON.stringify(v).includes('sourceRow'));
  for(const slot of ['place','time','item']){
   const options=v.controls.options[slot],correct=options.find(x=>x.id===k[slot]),wrong=options.find(x=>x.label===distractor[slot]);assert(correct&&wrong&&correct.id!==wrong.id);same(correct.label,expected[slot]);positions[slot].add(correct.id);
   same(run(t,{selections:{...k,[slot]:wrong.id}}).status,'failed');
   const missing={...k};delete missing[slot];same(run(t,{selections:missing}).status,'incomplete');
   same(run(t,{selections:{...k,[slot]:'not-an-option'}}).status,'incomplete');
  }
  for(const patch of [{readingDisplayed:false},{documentMatchesTask:false},{actualSelection:false}])same(run(t,patch).status,'incomplete');
  assert(run(t).run.observations.every(x=>x.modality==='R'));
 }
 for(const s of Object.values(positions))assert(s.size>=2,'constant correct option');
});
console.log(JSON.stringify({version:data.version,passed:checks.length,checks,authorReviewedReferenceContracts:9,referenceFamilies:3,productionSpeechVerified:false,stageAccepted:false},null,2));
