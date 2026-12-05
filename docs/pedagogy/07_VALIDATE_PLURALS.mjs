import fs from 'node:fs';import assert from 'node:assert/strict';
import {makeModel,DAY} from './06_ADAPTIVE_ENGINE.mjs';
import {makePluralBank} from './07_PLURAL_REFERENCE.mjs';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
const data=read('07_LEXICAL_FORM_READINESS_DRAFT.json'),map=read('07_CAMPAIGN_MAP.json'),route=read('07_EDUCATIONAL_ROUTE.json'),spec=read('06_ADAPTIVE_CONTRACT.json'),model=makeModel(spec);
const sourceModels=read('03_MICRO_LEXICAL_BINDINGS.json').bindings.flatMap(b=>[b.exampleText,b.transferText]);
const bank=makePluralBank(data,map,model,route,sourceModels),profiles=new Map(map.lexical.map(x=>[x.key,x])),micro=new Map(map.micro.map(x=>[x.id,x]));
const rows=data.entries.flatMap(e=>e.forms.filter(f=>f.roles.some(r=>r.role==='plural')).map(f=>({e,f}))),checks=[];
const norm=s=>typeof s==='string'?s.normalize('NFKC').replace(/’/g,"'").trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?]+$/,''):null;
const trained=new Set(sourceModels.map(norm).filter(Boolean));
const cap={audio:true,microphone:true,speechVerifier:true,offlineVerifier:true,optionalB1:true},now=1000000,correct={semantic:'correct',targetForm:'correct'},incorrect={semantic:'incorrect',targetForm:'incorrect'};
function check(n,f){f();checks.push(n)}
const groups=new Map(),approved=[];
function dep(d,chapter){const m=micro.get(d.id),l=profiles.get(d.id);if(m){assert(m.channels.includes(d.modality)&&chapter>=m.chapter);for(const id of m.requiresAll){assert(d.prerequisites[id]);dep(d.prerequisites[id],chapter);}}else assert(l&&l.channels.includes(d.modality)&&l.forms.includes(d.form)&&chapter>=l.chapter);}
function seed(t,p,at){const add=d=>{p.skills[model.key(d.id,d.modality,d.form)]={status:'retained',dueAt:at+10*DAY};Object.values(d.prerequisites??{}).forEach(add)};t.dependencies.forEach(add);return p;}
function good(t,answer=t.evaluator.expected){return {trustedAdapter:true,presentedTaskId:t.id,support:'H0',stimulusId:t.delivery.stimulusId,firstCommitted:true,actualAction:true,readingDisplayed:true,audioPlayed:true,responseAfterAudio:true,selected:t.evaluator.choiceId,actualTyping:true,text:answer,recordedSpeech:true,calibratedVerifier:true,verified:true,recordingId:t.id+':recording',verifierRecordingId:t.id+':recording',verifierTaskId:t.id,transcript:answer};}
function grade(t,p,at,input=good(t),chapter=t.chapter){return bank.grade(t.id,input,{id:t.id+':'+at,attemptId:t.id+':'+at,at},p,cap,chapter);}
check('exact original 286 forms and 1144 source channel obligations; original task IDs unchanged',()=>{
 assert.equal(rows.length,286);assert.equal(bank.tasks.length,3432);assert.equal(new Set(bank.tasks.map(t=>t.id)).size,3432);
 const expected=[];
 for(const {e,f} of rows){
  const p=f.numberTask;assert(p&&p.plural===f.form&&p.singular!==p.plural&&p.meaning);
  assert.equal(p.chapter,f.roles.find(r=>r.role==='plural').notBeforeChapter);assert.deepEqual(p.channels,e.channels);assert.equal(p.scope,e.scope);
  for(const ch of p.channels)for(let i=0;i<3;i++)expected.push('PL07-'+e.key+'-'+p.plural.replaceAll(' ','_')+'-'+ch+'-'+(i+1));
 }
 assert.deepEqual(bank.tasks.map(t=>t.id).sort(),expected.sort());
 const find=s=>rows.find(x=>x.f.form===s).f.numberTask;assert.notEqual(find('pence').meaning,find('pennies').meaning);
 for(const s of ['teas','coffees','people','feet','lives','wives','shelves','potatoes','tomatoes','teeth'])assert(find(s).rule);
 for(const t of bank.tasks){
  const p=rows.find(x=>x.e.key===t.target.id&&x.f.form===t.target.form).f.numberTask;
  assert(t.chapter>=profiles.get(t.target.id).chapter&&t.chapter>=p.chapter);assert.equal(t.scope,p.scope);
  assert(route.chapters[t.chapter].episodes.some(e=>e.id===t.checkpoint));
  t.dependencies.forEach(d=>dep(d,t.chapter));assert(t.dependencies.some(d=>d.id===t.target.id&&d.form===p.singular));assert(!t.dependencies.some(d=>d.id===t.target.id&&d.form===p.plural));
  const k=model.key(t.target.id,t.target.modality,t.target.form);(groups.get(k)??groups.set(k,[]).get(k)).push(t);
 }
 assert.equal(groups.size,1144);
 assert(bank.tasks.every(t=>t.authorValidated&&t.fresh&&!t.hold));
});
check('distinct actual group or quantity facts and context; no reused source teaching phrase; protected answers',()=>{
 for(const a of groups.values()){
  assert.equal(a.length,3);assert.equal(new Set(a.map(t=>t.factKey)).size,3);assert.equal(new Set(a.map(t=>t.contextKey)).size,3);
  assert.equal(new Set(a.map(t=>JSON.stringify(t.evaluator.fact))).size,3);assert.equal(new Set(a.map(t=>norm(t.evaluator.expected))).size,3);
  assert.equal(a[2].phase,'review');assert(a[2].chapter>=Math.max(a[0].chapter,a[1].chapter));
  if(!a[0].authorValidated)continue;
  for(const t of a){
   const ch=t.target.modality,v=bank.view(t.id),k=t.evaluator;
   assert(!('evaluator'in v)&&!('delivery'in v));assert(!trained.has(norm(k.expected)),t.id);
   if(ch==='L'||ch==='S'||ch==='W')assert(!JSON.stringify(v).toLowerCase().includes(k.expected.toLowerCase()),t.id);
   if(ch==='R'||ch==='L'){
    assert(t.visible.choices.length>=3&&t.visible.choices.some(c=>c.id===k.choiceId));
    if(t.target.id==='L-C03-002'){
     const selected=t.visible.choices.find(c=>c.id===k.choiceId);assert(selected.label.startsWith(String(k.fact.quantity*15)+' минут'));assert(k.expected.endsWith(' quarters of an hour'));assert(t.visible.choices.some(c=>c.id!==k.choiceId&&c.label.startsWith(String(k.fact.quantity)+' полных часа')));assert(t.dependencies.some(d=>d.id==='L-R02-005'&&d.form==='of'));
    }else if(['money_value','individual_coins'].includes(k.fact.rule)){
     const selected=t.visible.choices.find(c=>c.id===k.choiceId);assert(selected.label.includes(String(k.fact.quantity)));
     assert(t.visible.choices.some(c=>c.id!==k.choiceId&&c.label.includes(String(k.fact.quantity))),t.id+' wrong kind contrast');
    }else{
     const selected=t.visible.choices.find(c=>c.id===k.choiceId);assert.equal(selected.owner,k.fact.group);assert.equal(selected.number,'multiple');
     assert(t.visible.choices.some(c=>c.owner===selected.owner&&c.number==='single'));
     assert(t.visible.choices.some(c=>c.owner!==selected.owner&&c.number==='multiple'));
    }
   }
  }
  approved.push(a[0]);
 }
 assert.equal(approved.length,1144);assert.equal(new Set(bank.tasks.map(t=>t.factKey)).size,bank.tasks.length);
});
check('all 1144 reviewed plural form-channel obligations replay two fresh independent and one delayed observation through actual 06',()=>{
 for(const a of groups.values()){
  const [x,y,z]=a;if(!x.authorValidated)continue;
  const e1=grade(x,seed(x,model.profileAt([],now),now),now);assert(e1&&model.classify(e1)==='correct',x.id);
  const e2=grade(y,seed(y,model.profileAt([e1],now+1),now+1),now+1);assert(e2&&model.classify(e2)==='correct',y.id);
  const k=model.key(z.target.id,z.target.modality,z.target.form),p2=seed(z,model.profileAt([e1,e2],now+1),now+1);
  assert.equal(p2.skills[k].status,'independent');assert(!bank.eligible(z.id,p2,now+1,cap,z.chapter));
  const at=now+1+DAY,p3=seed(z,model.profileAt([e1,e2],at),at),e3=grade(z,p3,at);assert(e3&&model.classify(e3)==='correct',z.id);
  assert.equal(model.profileAt([e1,e2,e3],at).skills[k].status,'retained');assert(!bank.eligible(x.id,seed(x,model.profileAt([e1,e2,e3],at),at),at,cap,x.chapter));
 }
});
check('exact observation, money and serving sense, wrong number, protected channel and no candidate credit',()=>{
 for(const t of bank.tasks){
  const ch=t.target.modality,k=t.evaluator,p=seed(t,model.profileAt([],now),now),input=good(t);
  if(!t.authorValidated){assert(!bank.eligible(t.id,p,now,cap,t.chapter));assert.equal(grade(t,p,now),null);continue;}
  assert.deepEqual(bank.evaluate(t.id,input),correct,t.id);
  assert(!bank.eligible(t.id,model.profileAt([],now),now,cap,t.chapter));
  assert(!bank.eligible(t.id,p,now,cap,t.chapter-1));
  for(const patch of [{support:'H3'},{answerLeak:true},{copy:true},{imitation:true},{sameTrainingAnswer:true},{trustedAdapter:false},{presentedTaskId:'wrong'}])assert.equal(grade(t,p,now,{...input,...patch}),null);
  if(ch==='R'||ch==='L'){
   for(const c of t.visible.choices.filter(c=>c.id!==k.choiceId))assert.deepEqual(bank.evaluate(t.id,{...input,selected:c.id}),incorrect);
   for(const patch of [{stimulusId:'wrong'},{firstCommitted:false},{actualAction:false}])assert.equal(bank.evaluate(t.id,{...input,...patch}).semantic,'unverified');
   if(ch==='R')assert.equal(bank.evaluate(t.id,{...input,readingDisplayed:false}).semantic,'unverified');
   else {assert.equal(t.visible.reading,null);assert.equal(t.delivery.audioScript,k.expected);for(const patch of [{audioPlayed:false},{transcriptDisplayed:true},{responseAfterAudio:false}])assert.equal(bank.evaluate(t.id,{...input,...patch}).semantic,'unverified');assert(!bank.eligible(t.id,p,now,{...cap,audio:false},t.chapter));}
  }else{
   for(const text of k.acceptedTypedForms)assert.deepEqual(bank.evaluate(t.id,good(t,text)),correct,t.id);
   for(const text of k.alternatives)assert.deepEqual(bank.evaluate(t.id,good(t,text)),{semantic:'correct',targetForm:'incorrect'},t.id);
   for(const text of k.rejected)assert.deepEqual(bank.evaluate(t.id,good(t,text)),incorrect,t.id);
   assert.equal(bank.evaluate(t.id,good(t,'zzzz unknown')).semantic,'unverified');
   if(ch==='S'){assert(!bank.eligible(t.id,p,now,{...cap,microphone:false},t.chapter));for(const patch of [{recordedSpeech:false},{calibratedVerifier:false},{verifierRecordingId:'different'},{verifierTaskId:'different'}])assert.equal(bank.evaluate(t.id,{...input,...patch}).semantic,'unverified');}
   else assert.equal(bank.evaluate(t.id,{...input,actualTyping:false}).semantic,'unverified');
  }
 }
 for(const t of bank.tasks.filter(t=>['pence','pennies'].includes(t.target.form)&&['S','W'].includes(t.target.modality))){
  const opposite=t.target.form==='pence'?'pennies':'pence';assert(t.evaluator.rejected.some(s=>s.endsWith(' '+opposite)));assert(!t.evaluator.acceptedTypedForms.some(s=>s.endsWith(' '+opposite)));
 }
});
console.log(JSON.stringify({version:'0.48',forms:rows.length,tasks:bank.tasks.length,chapters:[...new Set(bank.tasks.map(t=>t.chapter))].sort((a,b)=>a-b),checks,requiredPluralObligations:groups.size,reviewedPluralObligations:approved.length,remainingPluralObligations:groups.size-approved.length,authorReviewedReferenceTasks:approved.length*3,reviewedObligationIds:approved.map(t=>[t.target.id,t.target.modality,t.target.form]),heldObligationIds:bank.tasks.filter(t=>!t.authorValidated&&t.phase==='review').map(t=>[t.target.id,t.target.modality,t.target.form]),approvedIndependentTasks:0,productionVerified:false,stageAccepted:false}));
