import fs from 'node:fs';import assert from 'node:assert/strict';
import {makeModel,DAY} from './06_ADAPTIVE_ENGINE.mjs';
import {makePriorityLexicalReference} from './07_PRIORITY_LEXICAL_REFERENCE.mjs';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
const source={entries:[...read('07_PRIORITY_DOMAIN_LEXICAL_CONTEXTS.json').entries,...['07_LEXICAL_CONTEXTS_REMAINDER_A.json','07_LEXICAL_CONTEXTS_REMAINDER_B.json'].flatMap(n=>read(n).entries.map(x=>({...x,headword:x.expression,homographKeys:x.homographs,contexts:x.samples}))) ]},map=read('07_CAMPAIGN_MAP.json'),route=read('07_EDUCATIONAL_ROUTE.json'),spec=read('06_ADAPTIVE_CONTRACT.json'),model=makeModel(spec),bank=makePriorityLexicalReference(source,map,route,model);
const index=new Map(read('07_LEXICAL_HEADWORD_COVERAGE_INDEX.json').rows.map(x=>[x.key,x])),L=new Map(map.lexical.map(x=>[x.key,x])),M=new Map(map.micro.map(x=>[x.id,x]));
const groups=new Map(),checks=[],now=1000000,cap={audio:true,microphone:true,speechVerifier:true,offlineVerifier:true,optionalB1:true};
function check(n,f){f();checks.push(n)}
function seed(t,p,at){const add=d=>{p.skills[model.key(d.id,d.modality,d.form)]={status:'retained',dueAt:at+10*DAY};Object.values(d.prerequisites??{}).forEach(add)};t.dependencies.forEach(add);return p;}
function fixture(t,answer=t.evaluator.expected){return {trustedAdapter:true,presentedTaskId:t.id,support:'H0',stimulusId:t.delivery.stimulusId,firstCommitted:true,actualAction:true,selected:t.evaluator.choiceId,readingDisplayed:true,audioPlayed:true,responseAfterAudio:true,actualTyping:true,text:answer,recordedSpeech:true,calibratedVerifier:true,verified:true,recordingId:t.id+':recording',verifierRecordingId:t.id+':recording',verifierTaskId:t.id,transcript:answer};}
function grade(t,p,at,input=fixture(t),chapter=t.chapter){return bank.grade(t.id,input,{id:t.id+':'+at,attemptId:t.id+':'+at,at},p,cap,chapter);}
check('exact existing 911 lexical keys, 3586 channel obligations and 2733 shared source facts',()=>{
 assert.equal(bank.tasks.length,10758);assert.equal(new Set(bank.tasks.map(t=>t.id)).size,10758);
 assert.equal(new Set(bank.tasks.map(t=>t.target.id)).size,911);assert.equal(new Set(bank.tasks.map(t=>t.factKey)).size,2733);
 for(const t of bank.tasks){
 const k=model.key(t.target.id,t.target.modality,t.target.form),a=groups.get(k)??[];a.push(t);groups.set(k,a);
 const row=index.get(t.target.id),l=L.get(t.target.id);assert(row.channels.includes(t.target.modality)&&l.forms.includes(t.target.form)&&row.headword===t.target.form);
 assert(row.factGroups.includes(t.factKey)&&row.contextIds.includes(t.contextKey));assert(t.chapter>=row.chapter&&route.chapters[t.chapter].episodes.some(e=>e.id===t.checkpoint));
 assert(!t.dependencies.some(d=>d.id===t.target.id));function dep(d){const x=L.get(d.id)??M.get(d.id);assert(x.channels.includes(d.modality)&&t.chapter>=x.chapter);if(L.has(d.id))assert(x.forms.includes(d.form));else {assert(x.requiresAll.every(z=>d.prerequisites[z]?.id===z));Object.values(d.prerequisites).forEach(dep);}}t.dependencies.forEach(dep);
 const v=bank.view(t.id);assert(!('evaluator' in v)&&!('delivery' in v));
 if(t.target.modality==='L'||t.target.modality==='S'||t.target.modality==='W')assert(t.lexicalTransfer==='contextual_focus_word'?!JSON.stringify(t.visible).toLowerCase().match(/[a-z]+/g)?.includes(t.evaluator.expected.toLowerCase()):!JSON.stringify(v).toLowerCase().includes(t.evaluator.expected.toLowerCase()),t.id);
 if(t.target.modality==='R'||t.target.modality==='L'){const c=t.visible.choices.find(x=>x.id===t.evaluator.choiceId);assert(c);if(['fixed_unit_context_only','contextual_focus_word'].includes(t.lexicalTransfer)){assert.equal(t.visible.choices.length,4);assert.equal(new Set(t.visible.choices.map(x=>x.item)).size,4);assert.equal(t.evaluator.expected,t.target.form);continue;}if(t.lexicalTransfer==='explicit_phrase_context'){assert.equal(t.visible.choices.length,4);assert.equal(new Set(t.visible.choices.map(x=>x.item)).size,4);assert(t.dependencies.length>0);assert(t.evaluator.expected.toLowerCase().includes(t.target.form.toLowerCase()));continue;}assert(t.visible.choices.some(x=>x.owner!==c.owner&&x.item===c.item));assert(t.visible.choices.some(x=>x.owner===c.owner&&x.item!==c.item));assert.equal(t.visible.choices.length,4);assert(t.visible.choices.some(x=>x.owner!==c.owner&&x.item!==c.item));for(const row of t.visible.choices){assert.equal(t.visible.choices.filter(x=>x.owner===row.owner).length,2);assert.equal(t.visible.choices.filter(x=>x.item===row.item).length,2);}}
 }
 for(const [key,prefix,dep] of [['L-K07-007','on the','L-A06-002'],['L-K07-008','on the','L-A06-002'],['L-K07-009','on the','L-A06-002'],['L-K12-034','in the','L-A06-001'],['L-U03-045','in the','L-A06-001']]){
 const ts=bank.tasks.filter(x=>x.target.id===key&&x.id.endsWith('-1'));assert.equal(ts.length,4);for(const q of ts){assert(q.evaluator.expected.startsWith(prefix+' '));assert(q.dependencies.some(x=>x.id===dep&&x.modality===q.target.modality));}
 }
 // Distinct lexical senses of identical spellings retain different source keys and facts.
 for(const keys of [['L-H01-013','L-H01-014','L-U06-013'],['L-K08-015','L-U06-018']]){
  const ts=bank.tasks.filter(x=>keys.includes(x.target.id));assert.equal(ts.length,keys.length*12);assert.equal(new Set(ts.map(x=>x.factKey)).size,keys.length*3);assert.equal(new Set(keys.map(k=>ts.find(x=>x.target.id===k).evaluator.meaning)).size,keys.length);
 }
 // The action contrasts preserve the same object and vary only the actor/action.
 for(const q of bank.tasks.filter(x=>x.visible.role.startsWith('Алиса сообщает о действии'))){
  assert(q.dependencies.some(d=>['L-P06-001','L-P06-002','L-A01-005'].includes(d.id)));
  assert(q.dependencies.some(d=>d.form&&q.evaluator.expected.endsWith(' '+d.form)&&d.id!==q.target.id));
  if(q.visible.choices)assert(q.visible.choices.every(c=>c.item.includes('Объект: ')));
 }
 assert.equal(groups.size,3586);for(const a of groups.values()){assert.equal(a.length,3);assert.equal(new Set(a.map(t=>t.factKey)).size,3);assert.equal(new Set(a.map(t=>t.contextKey)).size,3);if(a.every(t=>['fixed_unit_context_only','contextual_focus_word'].includes(t.lexicalTransfer))){assert.equal(new Set(a.map(t=>t.visible.scene)).size,3);assert.equal(new Set(a.map(t=>t.evaluator.expected)).size,1);if(['S','W'].includes(a[0].target.modality))assert.equal(new Set(a.map(t=>t.visible.prompt)).size,3);assert(a.every(t=>t.target.form===t.evaluator.expected&&t.dependencies.length===0));}else assert.equal(new Set(a.map(t=>t.evaluator.expected)).size,3);assert.equal(a[2].phase,'review');assert(a[2].chapter>=Math.max(a[0].chapter,a[1].chapter));if(a[0].visible.choices)assert.equal(new Set(a.map(t=>t.evaluator.choiceId)).size,3);}
});
check('explicit contextual contrasts and mixed-channel grammar prerequisite identity',()=>{
 for(const t of bank.tasks.filter(x=>x.lexicalTransfer==='explicit_phrase_context')){
  assert(!/^Существующая контекстная карточка/.test(t.visible.scene));
  assert(t.dependencies.length>0);
  assert(t.evaluator.expected.toLowerCase().includes(t.target.form.toLowerCase()));
  if(t.target.modality==='S'||t.target.modality==='W'){
   const count=t.dependencies.find(d=>['G38.someplural','G40.many'].includes(d.id))?.prerequisites['G37.count'];
   if(count){assert.equal(count.modality,'R');for(const id of ['G07.a','G16.s'])assert.equal(count.prerequisites[id].modality,t.target.modality);}
   const p=seed(t,model.profileAt([],now),now);
   for(const d of t.dependencies){const a=structuredClone(p);delete a.skills[model.key(d.id,d.modality,d.form)];assert(!bank.eligible(t,a,now,cap,t.chapter),t.id+' '+d.id);}
  }
 }
});
check('quantity, possession and basic construction recognition scenes do not expose source answers',()=>{
 const keys=new Set(["L-A01-002","L-A01-006","L-A02-004","L-A02-008","L-A08-002","L-A08-003","L-A08-005","L-A08-006","L-R02-002","L-R02-003","L-R02-004","L-R02-006","L-R02-007","L-R02-008","L-E04-001","L-E04-002","L-E04-003","L-E04-004","L-E04-005","L-E04-006","L-E04-007","L-E04-008","L-E04-009","L-E04-010","L-E04-011","L-E04-012","L-E04-013","L-C03-001","L-U05-026"]);const qs=bank.tasks.filter(t=>keys.has(t.target.id));assert.equal(qs.length,348);
 for(const q of qs.filter(t=>['R','L'].includes(t.target.modality))){
  const peer=bank.tasks.find(t=>t.target.id===q.target.id&&t.factKey===q.factKey&&t.target.modality==='W');assert(peer);assert(!('card' in q.visible));assert(q.visible.scene!==peer.visible.scene||q.visible.scene==='Расписание');if(q.target.id==='L-C03-001'||q.target.id==='L-U05-026')assert(!/\d/.test(q.visible.scene));
 }
});
check('time prepositions retain temporal sense, neutral recognition and exact dependencies',()=>{
 const pairs=new Map([['L-C03-003','G42.at'],['L-C03-004','G43.on'],['L-C03-005','G43.in'],['L-E09-009','G80.until'],['L-E09-010','G80.before'],['L-E09-011','G80.after']]);
 const ts=bank.tasks.filter(t=>pairs.has(t.target.id));assert.equal(ts.length,72);
 for(const t of ts){assert.equal(t.lexicalTransfer,'explicit_phrase_context');assert(t.evaluator.expected.toLowerCase().startsWith(t.target.form+' '));assert(t.dependencies.some(d=>d.form&&d.id!==t.target.id));if(['S','W'].includes(t.target.modality))assert(t.dependencies.some(d=>d.id===pairs.get(t.target.id)));else{assert(!('card' in t.visible));assert(!/\\d/.test(t.visible.scene));const peer=ts.find(x=>x.target.id===t.target.id&&x.factKey===t.factKey&&x.target.modality==='W');assert(peer&&peer.visible.scene!==t.visible.scene);}}
});
check('modal and infinitive lexical senses retain exact request, promise, duty, advice and intention',()=>{
 const pairs=new Map([['L-E02-001','G60.will'],['L-E02-002','G61.you'],['L-E02-003','G62.have'],['L-E02-004','G63.must'],['L-E02-005','G64.should'],['L-E02-006','G65.need'],['L-E02-007','G65.want'],['L-E02-008','G66.to']]);
 const ts=bank.tasks.filter(t=>pairs.has(t.target.id));assert.equal(ts.length,96);
 for(const t of ts){assert.equal(t.lexicalTransfer,'explicit_phrase_context');assert(t.evaluator.expected.toLowerCase().includes(t.target.form.toLowerCase()));if(['S','W'].includes(t.target.modality))assert(t.dependencies.some(d=>d.id===pairs.get(t.target.id)));else{assert(!('card' in t.visible));const peer=ts.find(x=>x.target.id===t.target.id&&x.factKey===t.factKey&&x.target.modality==='W');assert(peer&&peer.visible.scene!==t.visible.scene);}if(t.target.id==='L-E02-002')assert(t.evaluator.expected.startsWith('Could you ')&&t.evaluator.expected.endsWith('?'));}
});
check('reviewed batch preserves exact contextual dependencies and separates receptive setting from productive fact',()=>{
 const keys=new Set(["L-K02-002","L-K02-003","L-K02-006","L-K02-012","L-K02-014","L-K02-015","L-K02-016","L-K02-020","L-K02-026","L-K02-029","L-K02-031","L-K09-001","L-K09-006","L-K09-010","L-K09-011","L-K09-012","L-K09-013","L-K09-015","L-K09-016","L-K09-018","L-K09-019","L-K09-020","L-K09-022","L-K09-023","L-K09-024","L-K13-001","L-Z01-008","L-Z02-006","L-U01-001","L-U01-002","L-U01-003","L-U01-005","L-U01-010","L-U01-011","L-U01-024","L-U01-028","L-E09-021","L-E07-009","L-E08-004","L-B01-010","L-B01-012","L-H01-018","L-H01-019","L-D01-005","L-D01-008","L-D01-009","L-E01-008","L-E06-003","L-E06-004","L-E06-005","L-S01-016","L-U05-031","L-U05-032","L-U05-033","L-U06-029","L-U06-023","L-U06-026","L-U05-034","L-K06-001","L-K06-002","L-K06-003","L-U02-019","L-K13-042","L-K13-044","L-K13-045","L-U06-025","L-U06-005","L-U02-039","L-U02-006","L-U02-034","L-K13-039","L-K13-026","L-K13-027","L-U04-006","L-U04-021","L-K11-003","L-K11-004","L-K11-001","L-K11-002","L-U02-025","L-U02-026","L-K11-006","L-U02-038","L-R02-001","L-K11-009","L-U02-010","L-U02-011","L-U02-012","L-Z01-004","L-U02-040","L-D01-003","L-D01-004","L-U02-007","L-U02-009","L-U02-028","L-U02-032","L-U02-033","L-U06-003","L-U06-001","L-U06-002","L-A06-001","L-A06-002","L-A06-003","L-A06-006","L-A06-008","L-A02-005","L-A02-006","L-A02-007","L-A02-001","L-A02-002","L-A02-003","L-A01-003","L-A01-005","L-A01-007","L-A08-004","L-A08-001","L-A03-001","L-A03-002","L-A03-003","L-A03-004","L-A03-005","L-A03-006","L-A03-007"]);const ts=bank.tasks.filter(t=>keys.has(t.target.id));assert.equal(ts.length,1476);for(const t of ts){if(t.lexicalTransfer==='contextual_focus_word')continue;assert.equal(t.lexicalTransfer,'explicit_phrase_context');assert(t.dependencies.length>0);if(['R','L'].includes(t.target.modality)){assert(!('card' in t.visible));const peer=ts.find(x=>x.target.id===t.target.id&&x.factKey===t.factKey&&x.target.modality==='W');assert(peer&&peer.visible.scene!==t.visible.scene);}}
});
check('remaining contextual batch: exact source identity, neutral recognition, and distinct productive facts',()=>{
 const keys=new Set(["L-A01-001","L-A01-004","L-R02-005","L-S01-017","L-C03-002","L-C04-003","L-C04-004","L-E02-010","L-E02-012","L-E09-001","L-E09-002","L-E09-003","L-E09-004","L-E09-005","L-E09-006","L-E09-007","L-E09-012","L-E09-013","L-E09-014","L-E09-015","L-E09-016","L-E09-017","L-B01-001","L-B01-003","L-B01-004","L-B01-005","L-B01-006","L-B01-007","L-B01-008","L-B01-009","L-B01-011","L-K02-013","L-K02-021","L-K03-012","L-K06-007","L-K06-017","L-K07-019","L-K10-001","L-K10-002","L-K10-003","L-K10-004","L-K10-005","L-K10-010","L-K11-007","L-K13-003","L-K13-038","L-K13-040","L-K13-041","L-K13-043","L-K13-046","L-Z01-005","L-Z02-009","L-Z02-010","L-U01-009","L-U01-012","L-U01-013","L-U01-015","L-U01-016","L-U01-020","L-U01-021","L-U01-022","L-U01-023","L-U02-004","L-U02-005","L-U02-008","L-U02-013","L-U02-015","L-U02-020","L-U02-021","L-U02-022","L-U02-023","L-U02-024","L-U02-027","L-U02-031","L-U02-035","L-U02-036","L-U02-037","L-U03-014","L-U03-031","L-U03-032","L-U03-033","L-U05-002","L-U05-003","L-U05-004","L-U05-005","L-U05-006","L-U05-007","L-U05-008","L-U05-009","L-U05-010","L-U05-011","L-U05-012","L-U05-013","L-U05-014","L-U05-015","L-U05-016","L-U05-017","L-U05-018","L-U05-019","L-U05-020","L-U05-021","L-U05-022","L-U05-023","L-U05-024","L-U05-025","L-U05-030","L-U06-004","L-U06-021","L-U06-028","L-U06-030","L-U06-031","L-T01-006","L-T01-007","L-T01-008","L-T01-009","L-T01-010","L-T01-013","L-M01-002","L-M01-008"]);const ts=bank.tasks.filter(t=>keys.has(t.target.id));assert.equal(ts.length,1416);for(const t of ts){if(t.lexicalTransfer==='contextual_focus_word')continue;assert.equal(t.lexicalTransfer,'explicit_phrase_context');assert(t.dependencies.length>0);if(['R','L'].includes(t.target.modality))assert(!('card' in t.visible));if(['S','W'].includes(t.target.modality)&&/^L-U05-0(0[2-9]|1[0-9]|2[0-3])$/.test(t.target.id))assert(t.evaluator.meaningAlternatives.length===1);}
});
check('final contextual batch: original IDs, exact base form, receptive relative and fixed greeting',()=>{
 const keys=new Set(["L-A03-008","L-H01-007","L-C04-001","L-K02-009","L-U02-002","L-U02-003","L-E09-008","L-E09-018","L-U03-040","L-U03-051","L-B01-002","L-B01-015","L-K01-010"]), ts=bank.tasks.filter(t=>keys.has(t.target.id));assert.equal(ts.length,150);
 for(const t of ts){assert(t.evaluator.expected.toLowerCase().includes(t.target.form.toLowerCase()));if(t.target.id==='L-E09-008')assert(['R','L'].includes(t.target.modality));if(t.target.id==='L-K01-010')assert.equal(t.lexicalTransfer,'fixed_unit_context_only');else if(t.target.id==='L-C04-001')assert.equal(t.lexicalTransfer,'contextual_focus_word');else assert.equal(t.lexicalTransfer,'explicit_phrase_context');if(t.target.id==='L-U03-040')assert(!t.dependencies.some(d=>d.id==='L-U01-006'));if(t.target.id==='L-U03-051')assert(!t.dependencies.some(d=>d.id==='L-U04-010'));}
});
check('search and hurt use the exact uninflected target in licensed constructions',()=>{
 const keys=new Set(["L-U01-029","L-E06-001"]), ts=bank.tasks.filter(t=>keys.has(t.target.id));assert.equal(ts.length,24);
 for(const t of ts){assert.equal(t.lexicalTransfer,'explicit_phrase_context');assert(t.evaluator.expected.toLowerCase().split(/\W+/).includes(t.target.form));if(t.target.id==='L-U01-029'){assert(t.evaluator.expected.startsWith('Search for '));assert(!t.dependencies.some(d=>['L-U06-003','L-B01-001'].includes(d.id)));}else{assert(t.evaluator.expected.startsWith('Does your ')&&t.evaluator.expected.endsWith(' hurt?'));assert(t.dependencies.some(d=>d.id==='L-A08-001'&&d.form==='does'));if(['S','W'].includes(t.target.modality))assert(t.dependencies.some(d=>d.id==='G27.question'));}}
});
check('calendar names and ordinal positions retain original lexical identity and written capitalization',()=>{
 const calendar=bank.tasks.filter(t=>/^L-C0[12]-/.test(t.target.id)&&['explicit_phrase_context','contextual_focus_word'].includes(t.lexicalTransfer));
 assert.equal(new Set(calendar.map(t=>t.target.id)).size,19);
 for(const q of calendar.filter(t=>t.target.modality==='W')){
  const p=seed(q,model.profileAt([],now),now);
  if(q.phase==='independent'){const e=grade(q,p,now,fixture(q,q.evaluator.expected.toLowerCase()));assert.equal(e.semantic,'correct',q.id);assert.equal(e.targetForm,'incorrect',q.id);}
 }
 const ordinal=bank.tasks.filter(t=>/^L-C03-0(0[6-9]|1[0-9]|2[0-6])$/.test(t.target.id)&&t.lexicalTransfer==='explicit_phrase_context');
 assert.equal(new Set(ordinal.map(t=>t.target.id)).size,21);
 for(const q of ordinal){assert(q.evaluator.expected.includes('the '+q.target.form+' '));assert(q.dependencies.some(d=>d.id==='L-A02-007'));if(['S','W'].includes(q.target.modality))assert(q.dependencies.some(d=>d.id==='G43.ordinal'));}
});
check('all 3586 obligations replay independent and delayed retained through stage06',()=>{
 for(const a of groups.values()){const [x,y,z]=a;
 const e1=grade(x,seed(x,model.profileAt([],now),now),now);assert(e1&&model.classify(e1)==='correct',x.id);
 const e2=grade(y,seed(y,model.profileAt([e1],now+1),now+1),now+1);assert(e2&&model.classify(e2)==='correct',y.id);
 const k=model.key(z.target.id,z.target.modality,z.target.form),p2=seed(z,model.profileAt([e1,e2],now+1),now+1);assert.equal(p2.skills[k].status,'independent');assert(!bank.eligible(z,p2,now+1,cap,z.chapter));
 const at=now+1+DAY,p3=seed(z,model.profileAt([e1,e2],at),at),e3=grade(z,p3,at);assert(e3&&model.classify(e3)==='correct',z.id);assert.equal(model.profileAt([e1,e2,e3],at).skills[k].status,'retained');
 assert(!bank.eligible(x,seed(x,model.profileAt([e1,e2,e3],at),at),at,cap,x.chapter));}
});
check('exact owner and object, no answer leaks, actual channel, independent observations and distinct meaning/form',()=>{
 for(const t of bank.tasks.filter(t=>t.phase==='independent')){
 const p=seed(t,model.profileAt([],now),now),good=fixture(t);
 if(t.dependencies.length)assert(!bank.eligible(t,model.profileAt([],now),now,cap,t.chapter));else assert(['fixed_unit_context_only','contextual_focus_word'].includes(t.lexicalTransfer));assert(!bank.eligible(t,p,now,cap,t.chapter-1));
 for(const patch of [{support:'H3'},{trustedAdapter:false},{presentedTaskId:'wrong'},{answerLeak:true},{copy:true},{imitation:true},{sameTrainingAnswer:true}])assert.equal(grade(t,p,now,{...good,...patch}),null,t.id);
 if(t.target.modality==='R'||t.target.modality==='L'){
  for(const c of t.visible.choices.filter(x=>x.id!==t.evaluator.choiceId))assert.equal(model.classify(grade(t,p,now,{...good,selected:c.id})),'incorrect',t.id);
  for(const patch of [{stimulusId:'wrong'},{firstCommitted:false},{actualAction:false}])assert.equal(model.classify(grade(t,p,now,{...good,...patch})),'technical',t.id);
  if(t.target.modality==='R')assert.equal(model.classify(grade(t,p,now,{...good,readingDisplayed:false})),'technical',t.id);
  else {assert.equal(bank.audio(t.id,p,now,cap,t.chapter),t.evaluator.expected);assert.equal(bank.audio(t.id,p,now,{...cap,audio:false},t.chapter),null);for(const patch of [{audioPlayed:false},{transcriptDisplayed:true},{responseAfterAudio:false}])assert.equal(model.classify(grade(t,p,now,{...good,...patch})),'technical',t.id);}
 }else {
  for(const w of t.evaluator.wrong){const e=grade(t,p,now,fixture(t,w));assert.equal(e.semantic,'incorrect',t.id);assert.equal(e.targetForm,'incorrect');}
  for(const a of t.evaluator.accepted)assert.equal(model.classify(grade(t,p,now,fixture(t,a))),'correct',t.id);
  for(const a of t.evaluator.meaningAlternatives){const e=grade(t,p,now,fixture(t,a));assert.equal(e.semantic,'correct',t.id);assert.equal(e.targetForm,'incorrect');}
  assert.equal(model.classify(grade(t,p,now,fixture(t,'zzzz unknown'))),'technical');
  if(t.target.modality==='S'){assert(!bank.eligible(t,p,now,{...cap,microphone:false},t.chapter));for(const patch of [{recordedSpeech:false},{calibratedVerifier:false},{verifierRecordingId:'different'},{verifierTaskId:'different'}])assert.equal(model.classify(grade(t,p,now,{...good,...patch})),'technical',t.id);}
  else assert.equal(model.classify(grade(t,p,now,{...good,actualTyping:false})),'technical',t.id);
 }
 }
});
console.log(JSON.stringify({version:'0.69',checks,referenceCases:bank.tasks.length,headwordObligations:groups.size,reviewedKeys:new Set(bank.tasks.map(t=>t.target.id)).size,distinctSharedFacts:new Set(bank.tasks.map(t=>t.factKey)).size,productionVerified:false,reviewedObligationIds:[...groups.values()].map(a=>[a[0].target.id,a[0].target.modality,a[0].target.form]),stageAccepted:false},null,2));

check('bootstrap lexical probes retain source identity and assess only the word',()=>{const ts=bank.tasks.filter(t=>t.lexicalTransfer==='contextual_focus_word');assert.equal(new Set(ts.map(t=>t.target.id)).size,86);for(const t of ts){assert.equal(t.evaluator.expected,t.target.form);assert.equal(t.dependencies.length,0);assert(t.visible.scene);if(['R','L'].includes(t.target.modality))assert(t.visible.scene.startsWith('Карточка')||t.visible.scene.startsWith('Словарная')||t.visible.scene.startsWith('Новая'));assert(t.phase!=='review'||t.minimumHoursAfterIndependent>=24);}});
