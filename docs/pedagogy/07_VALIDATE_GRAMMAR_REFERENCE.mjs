import fs from 'node:fs';import assert from 'node:assert/strict';
import {makeModel,DAY} from './06_ADAPTIVE_ENGINE.mjs';
import {makeGrammarReference} from './07_GRAMMAR_REFERENCE.mjs';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
const early=read('07_A1_GRAMMAR_G03_G21_CANDIDATES.json'),later=read('07_A1_GRAMMAR_G22_PLUS_AUTHOR_SOURCE.json'),map=read('07_CAMPAIGN_MAP.json'),route=read('07_EDUCATIONAL_ROUTE.json'),spec=read('06_ADAPTIVE_CONTRACT.json'),model=makeModel(spec),bank=makeGrammarReference(early,later,map,route,model,read('07_FOUNDATION_GRAMMAR_CANDIDATES.json'),[read('07_A2_GRAMMAR_AUTHOR_SOURCE_I.json'),read('07_A2_B1_GRAMMAR_AUTHOR_SOURCE_II.json')]);
const groups=new Map(),M=new Map(map.micro.map(x=>[x.id,x])),L=new Map(map.lexical.map(x=>[x.key,x])),bindings=new Map(read('07_GRAMMAR_CONTEXT_BINDINGS.json').rows.map(x=>[x.id,x]));
const standard=new Map([...read('02_MICROSKILLS_R_A1.json').micros,...read('02_MICROSKILLS_A2_B1.json').micros].map(x=>[x.id,x]));
const norm=s=>s?.trim().toLowerCase().replace(/’/g,"'").replace(/[.!?]+$/,'');
const checks=[];function check(n,f){f();checks.push(n)}
const now=1000000,cap={audio:true,microphone:true,speechVerifier:true,offlineVerifier:true,optionalB1:true};
function seed(t,p,at){const add=d=>{p.skills[model.key(d.id,d.modality,d.form)]={status:'retained',dueAt:at+10*DAY};Object.values(d.prerequisites??{}).forEach(add)};t.dependencies.forEach(add);return p;}
function fixture(t,answer=t.evaluator.exactForm){return {trustedAdapter:true,presentedTaskId:t.id,support:'H0',stimulusDisplayed:true,stimulusId:t.delivery.stimulusId,repairIntentVerified:true,maskedInput:true,repairInitiated:true,followupAfterRepair:true,followupStimulusId:t.id+':followup',fragmentIds:t.delivery.fragmentIds,fragmentsObserved:true,actualTyping:true,selected:answer,firstCommitted:true,actualAction:true,audioPlayed:true,responseAfterAudio:true,actualExchange:true,responseTo:t.delivery.responseTo,consequenceId:t.delivery.consequenceId,text:answer,recordedSpeech:true,calibratedVerifier:true,verified:true,recordingId:t.id+':recording',verifierRecordingId:t.id+':recording',verifierTaskId:t.id,transcript:answer};}
function grade(t,p,at,input=fixture(t),chapter=t.chapter,suffix=''){return bank.grade(t.id,input,{id:t.id+':'+at+suffix,attemptId:t.id+':'+at+suffix,at},p,cap,chapter);}
check('2178 existing source cases for 726 declared target/channel obligations',()=>{
 assert.equal(bank.tasks.length,2178);assert.equal(new Set(bank.tasks.map(t=>t.id)).size,2178);
 for(const t of bank.tasks){const k=t.target.id+'|'+t.target.modality;const a=groups.get(k)??[];a.push(t);groups.set(k,a);
 const m=M.get(t.target.id);assert(m.channels.includes(t.target.modality));assert(t.chapter>=m.chapter&&t.chapter>=t.sourceMinimum);assert(route.chapters[t.chapter].episodes.some(e=>e.id===t.checkpoint));
 assert(!t.dependencies.some(d=>d.id===m.id));assert(m.requiresAll.every(id=>t.dependencies.some(d=>d.id===id)));
 function validate(d){const l=L.get(d.id),g=M.get(d.id);assert((l??g).channels.includes(d.modality),d.id+' '+d.modality);assert(t.chapter>=(l??g).chapter);if(l)assert(l.forms.includes(d.form));else {assert(g.requiresAll.every(z=>d.prerequisites[z]?.id===z));Object.values(d.prerequisites).forEach(validate);}}
 t.dependencies.forEach(validate);
 const k2=t.evaluator.lexicalTarget;if(k2){assert(L.get(k2.key).forms.includes(k2.base));assert(L.get(k2.key).forms.includes(k2.form));}
 const old=bindings.get(t.id);if(old)assert(t.chapter>=old.candidateMinimumChapter,t.id);
 if(!t.evaluator.fixedShortAnswer&&!t.evaluator.fixedFormula&&!t.evaluator.recognition){assert.notEqual(norm(t.evaluator.exactForm),norm(standard.get(t.target.id).example),t.id+' repeated teaching example');assert.notEqual(norm(t.evaluator.exactForm),norm(standard.get(t.target.id).transferModel),t.id+' repeated teaching transfer');}
 if(!t.evaluator.recognition&&!t.evaluator.fixedFormula)assert(!JSON.stringify(bank.view(t.id)).includes(t.evaluator.exactForm),t.id+' leaked answer');else {assert(!('evaluator' in bank.view(t.id)));assert(!JSON.stringify(bank.view(t.id)).includes('choiceId'));if(t.target.modality==='L'){const v=bank.view(t.id);assert(!('stimulus' in v.visible)&&!('audioScript'in v.visible)&&!('transcript'in v.visible));if(!t.evaluator.sourceReview)assert(!JSON.stringify(v).includes(t.delivery.audioScript));}}}
 assert.equal(groups.size,726);
 for(const a of groups.values()){assert.equal(a.length,3);assert.equal(new Set(a.map(t=>t.contextKey)).size,3);assert.equal(new Set(a.map(t=>t.factKey)).size,3);if(!a[0].evaluator.fixedShortAnswer&&!a[0].evaluator.fixedFormula)assert.equal(new Set(a.map(t=>norm(t.evaluator.exactForm))).size,3);else if(a[0].evaluator.fixedShortAnswer){assert(a.every(t=>t.evaluator.fixedShortAnswer));assert.equal(new Set(a.map(t=>t.visible.stimulus)).size,3);assert.equal(new Set(a.map(t=>t.evaluator.stimulusFact.card)).size,3);}assert.equal(a[2].phase,'review');assert(a[2].chapter>=Math.max(a[0].chapter,a[1].chapter));}
});
check('G06 existing source IDs, exact lexical surfaces, fresh facts and story steps',()=>{
 const rows=bank.tasks.filter(t=>['G06.this','G06.that'].includes(t.target.id));assert.equal(rows.length,12);
 const story=read('07_STORY_INTEGRATION.json');for(const t of rows){
  const source=early.items.find(x=>x.id===t.id);assert(source&&source.targetId===t.target.id&&source.channel===t.target.modality);
  const episode=story.chapters[t.chapter].episodes.find(e=>e.id===t.checkpoint);assert(episode?.steps.some(s=>s.id===t.storyStep));
  const parts=norm(t.evaluator.exactForm).split(' '),forms=[...t.dependencies.filter(d=>L.has(d.id)),...(t.evaluator.assessedLexicalMarkers??[])].map(d=>d.form.toLowerCase());
  assert.deepEqual(parts.sort(),forms.sort(),t.id);
  assert(t.evaluator.wrong.every(w=>norm(w)!==norm(t.evaluator.exactForm)));
 }
});
check('G07-G09 original 48 source IDs, actual scene anchors and exact lexical surfaces',()=>{
 const rows=bank.tasks.filter(t=>/^G0[789]\./.test(t.target.id)&&t.target.id!=='G08.havegot');assert.equal(rows.length,48);const story=read('07_STORY_INTEGRATION.json');
 for(const t of rows){const source=early.items.find(x=>x.id===t.id);assert(source&&source.targetId===t.target.id&&source.channel===t.target.modality);
  assert(story.chapters[t.chapter].episodes.find(e=>e.id===t.checkpoint)?.steps.some(s=>s.id===t.storyStep),t.id);
  const parts=norm(t.evaluator.exactForm).split(' '),forms=[...t.dependencies.filter(d=>L.has(d.id)),...(t.evaluator.assessedLexicalMarkers??[])].map(d=>d.form.toLowerCase());assert.deepEqual(parts.sort(),forms.sort(),t.id);
 }
});
check('new G13-G21 source IDs, actual story steps and number-form separation',()=>{
 const ids=new Set(['G13.name','G14.where','G14.plural','G17.these','G17.those','G18.the','G19.his','G19.her','G19.our','G19.their','G21.pred','G21.attr','G13.which','G13.when','G16.s','G16.es','G16.y','G16.irreg','G16.men','G16.women']);
 const rows=bank.tasks.filter(t=>ids.has(t.target.id));assert.equal(rows.length,117);const story=read('07_STORY_INTEGRATION.json');
 for(const t of rows){const source=early.items.find(x=>x.id===t.id);assert(source&&source.targetId===t.target.id&&source.channel===t.target.modality);
  assert(story.chapters[t.chapter].episodes.find(e=>e.id===t.checkpoint)?.steps.some(s=>s.id===t.storyStep),t.id);
  if(t.target.id.startsWith('G16.')){const k=t.evaluator.lexicalTarget;assert(k&&k.base!==k.form&&t.dependencies.some(d=>d.id===k.key&&d.form===k.base)&&!t.dependencies.some(d=>d.id===k.key&&d.form===k.form),t.id);}
 }
});
check('B07-01 remaining productive early A1 exact source IDs and existing scenes',()=>{
 const ids=new Set(["G10.am","G10.is","G10.are","G11.am","G11.is","G11.are","G04.it","G13.what","G15.in","G15.on","G15.under","G15.at","G15.clause","G19.its","G20.s","G03.origin","G04.itref","G05.short","G04.short","G13.who","G18.zero","G18.zeroplural"]),rows=bank.tasks.filter(t=>ids.has(t.target.id));assert.equal(rows.length,132);const story=read('07_STORY_INTEGRATION.json');
 for(const t of rows){const source=early.items.find(x=>x.id===t.id);assert(source&&source.targetId===t.target.id&&source.channel===t.target.modality,t.id);assert(story.chapters[t.chapter].episodes.find(e=>e.id===t.checkpoint)?.steps.some(s=>s.id===t.storyStep),t.id);assert(t.evaluator.wrong.every(w=>!t.evaluator.accepted.some(a=>norm(w)===norm(a))),t.id);}
});
check('original fixed short answers: source policy, new actual question and true/false fact instead of answer repetition',()=>{
 const ids=['G11.yes','G12.noam','G11.yesis','G12.nois','G12.noare','G11.yesare','G12.nothey'],rows=bank.tasks.filter(t=>t.evaluator.fixedShortAnswer);assert.equal(rows.length,42);
 for(const t of rows){const o=standard.get(t.target.id),s=t.evaluator.stimulusFact;
  assert(ids.includes(t.target.id)&&o.assessmentPolicy==='independent_target_form_and_separate_meaning_on_new_facts');assert(o.transferPolicy.startsWith('same_surface_allowed')||t.target.id==='G11.yesis'&&o.goal==='Положительный краткий ответ is');
  assert(early.items.some(x=>x.id===t.id&&x.targetId===t.target.id&&x.channel===t.target.modality));
  assert.equal(t.visible.stimulus,s.question);assert(t.visible.role.includes(s.card));assert(s.question.endsWith('?'));assert.equal(t.evaluator.exactForm.startsWith('Yes,'),s.truth);
  assert(t.dependencies.some(d=>d.modality==='R'&&d.id==='L-A01-007'));assert(!JSON.stringify(bank.view(t.id)).includes(t.evaluator.exactForm));
  const p=seed(t,model.profileAt([],now),now);if(t.phase==='independent'){for(const patch of [{stimulusDisplayed:false},{stimulusId:'wrong'}])assert.equal(model.classify(grade(t,p,now,{...fixture(t),...patch})),'technical');}
 }
});
check('all 411 original early A1 source IDs; exact recognition and consequential exchange channels',()=>{
 const ids=new Set(early.items.map(x=>x.id));assert.equal(bank.tasks.filter(t=>ids.has(t.id)).length,411);
 for(const t of bank.tasks.filter(t=>['G08.havegot','G18.places'].includes(t.target.id))){
  assert(ids.has(t.id));const ch=t.target.modality,k=t.evaluator,p=seed(t,model.profileAt([],now),now),u=fixture(t);
  if(t.phase!=='independent')continue;
  if(k.recognition){assert(t.visible.choices.length===4&&t.visible.choices.some(o=>o.id===k.choiceId));for(const patch of [{firstCommitted:false},{actualAction:false},{stimulusId:'wrong'}])assert.equal(model.classify(grade(t,p,now,{...u,...patch})),'technical');
   if(ch==='R')assert.equal(model.classify(grade(t,p,now,{...u,stimulusDisplayed:false})),'technical');
  }
  if(t.delivery.audioScript){assert.equal(bank.audio(t.id,p,now,cap,t.chapter),t.delivery.audioScript);assert.equal(bank.audio(t.id,p,now,{...cap,audio:false},t.chapter),null);assert(!JSON.stringify(bank.view(t.id)).includes(t.delivery.audioScript));for(const patch of [{audioPlayed:false},{transcriptDisplayed:true},{responseAfterAudio:false}])assert.equal(model.classify(grade(t,p,now,{...u,...patch})),'technical');}
  if(k.exchange){for(const patch of [{actualExchange:false},{responseTo:'wrong'},{consequenceId:'wrong'},{firstCommitted:false}])assert.equal(model.classify(grade(t,p,now,{...u,...patch})),'technical');assert.equal(grade(t,p,now).consequentialExchange,true);}
 }
});
check('all remaining 162 original foundation IDs, real modalities and fixed formula facts',()=>{
 const source=read('07_FOUNDATION_GRAMMAR_CANDIDATES.json').cases.filter(s=>!s.referenceTask),rows=bank.tasks.filter(t=>t.evaluator.sourceReview==='foundation_original_contract');
 assert.equal(source.length,162);assert.deepEqual(rows.map(t=>t.id).sort(),source.map(s=>s.id).sort());
 for(const t of rows){const s=source.find(s=>s.id===t.id),k=t.evaluator,ch=t.target.modality;assert(s.targetId===t.target.id&&s.channel===ch);assert(t.chapter>=s.minimumChapter);
  if(k.recognition){assert(t.visible.choices.some(c=>c.id===k.choiceId));if(ch==='L'){const v=bank.view(t.id);assert(!('stimulus'in v.visible)&&!('audioScript'in v.visible)&&!('transcript'in v.visible));}}
  if(k.fixedFormula){assert(standard.get(t.target.id).assessmentPolicy.includes('fixed_formula')||t.target.id==='F06.hundred');}
  if(t.phase!=='independent')continue;
  const p=seed(t,model.profileAt([],now),now),u=fixture(t);
  if(k.exchange){assert(t.delivery.responseTo&&t.delivery.consequenceId);for(const patch of [{actualExchange:false},{responseTo:'wrong'},{consequenceId:'wrong'},{firstCommitted:false}])assert.equal(model.classify(grade(t,p,now,{...u,...patch})),'technical');}
  if(k.exchange?.repair){assert(!JSON.stringify(bank.view(t.id)).includes(k.exchange.followup));assert.equal(bank.repairFollowup(t.id,{trustedAdapter:true,presentedTaskId:t.id,repairInitiated:false,verifiedRepair:true},p,now,cap,t.chapter),null);assert.equal(bank.repairFollowup(t.id,{trustedAdapter:true,presentedTaskId:t.id,repairInitiated:true,verifiedRepair:true},p,now,cap,t.chapter).script,k.exchange.followup);assert.equal(model.classify(grade(t,p,now,{...u,followupAfterRepair:false})),'technical');}
 }
});
check('all 690 original later A1 IDs with reviewed facts',()=>{const rows=bank.tasks.filter(t=>t.id.startsWith('G07-B1-'));assert.equal(rows.length,690);for(const [id,src] of Object.entries(later.targets))for(const [j,r] of src.entries()){const ch=M.get(id).channels[Math.floor(j/3)],key='G07-B1-'+id+'-'+ch+'-'+(j%3+1),t=rows.find(x=>x.id===key);assert(t,key);if(r.referenceDecision){assert.equal(t.evaluator.exactForm,r.referenceDecision.info.expected);assert.equal(t.evaluator.semanticFact,r.referenceDecision.info.fact);assert(t.evaluator.wrong.length);}}});
check('exact original A2 and optional B1 source IDs and channel observations',()=>{
 for(const [bi,name] of [[2,'07_A2_GRAMMAR_AUTHOR_SOURCE_I.json'],[3,'07_A2_B1_GRAMMAR_AUTHOR_SOURCE_II.json']]){
 const src=read(name);for(const [id,rows] of Object.entries(src.targets)){const g=M.get(id);if(g.scope==='support_only'){assert(rows.every(r=>!r.referenceDecision));continue;}
 for(const [j,row] of rows.entries()){const ch=g.channels[Math.floor(j/3)],key='G07-B'+bi+'-'+id+'-'+ch+'-'+(j%3+1),t=bank.tasks.find(t=>t.id===key);assert(t&&row.referenceDecision,key);assert.equal(t.evaluator.exactForm,row.referenceDecision.info.expected);assert.equal(t.evaluator.semanticFact,row.referenceDecision.info.fact);assert.equal(t.target.modality,ch);assert(t.evaluator.wrong.length);
 if(t.phase!=='independent')continue;const p=seed(t,model.profileAt([],now),now),u=fixture(t);
 if(t.delivery.audioScript){assert(!JSON.stringify(bank.view(t.id).visible).includes(t.delivery.audioScript));for(const patch of [{audioPlayed:false},{transcriptDisplayed:true},{stimulusId:'wrong'}])assert.equal(model.classify(grade(t,p,now,{...u,...patch})),'technical',key);}
 if(t.evaluator.exchange){for(const patch of [{actualExchange:false},{consequenceId:'wrong'},{responseTo:'wrong'}])assert.equal(model.classify(grade(t,p,now,{...u,...patch})),'technical',key);}
 }
 }
 }
});
check('all 726 obligations replay independent and delayed retained on 06',()=>{
 for(const a of groups.values()){const [x,y,z]=a;
 const p0=seed(x,model.profileAt([],now),now),e1=grade(x,p0,now);assert(e1&&model.classify(e1)==='correct',x.id);
 const p1=seed(y,model.profileAt([e1],now+1),now+1),e2=grade(y,p1,now+1);assert(e2&&model.classify(e2)==='correct',y.id);
 const key=model.key(z.target.id,z.target.modality),p2=seed(z,model.profileAt([e1,e2],now+1),now+1);
 assert.equal(p2.skills[key].status,'independent');assert(!bank.eligible(z,p2,now+1,cap,z.chapter));
 const at=now+1+DAY,p3=seed(z,model.profileAt([e1,e2],at),at),e3=grade(z,p3,at);assert(e3&&model.classify(e3)==='correct',z.id);
 assert.equal(model.profileAt([e1,e2,e3],at).skills[key].status,'retained');
 assert(!bank.eligible(x,seed(x,model.profileAt([e1,e2,e3],at),at),at,cap,x.chapter));}
});
check('wrong fact, unknown alternatives, full/contraction distinction and exact channel boundaries',()=>{
 for(const t of bank.tasks.filter(t=>t.phase==='independent')){
 const p=seed(t,model.profileAt([],now),now),good=fixture(t);
 assert(!bank.eligible(t,model.profileAt([],now),now,cap,t.chapter));assert(!bank.eligible(t,p,now,cap,t.chapter-1));
 for(const patch of [{support:'H3'},{trustedAdapter:false},{presentedTaskId:'wrong'},{answerLeak:true},{copy:true},{imitation:true},{sameTrainingAnswer:true}])assert.equal(grade(t,p,now,{...good,...patch}),null,t.id);
 const wrong=grade(t,p,now,fixture(t,t.evaluator.wrong[0]));assert.equal(wrong.semantic,'incorrect',t.id);assert.equal(wrong.targetForm,'incorrect');
 assert.equal(model.classify(grade(t,p,now,fixture(t,'zzzz unknown'))),'technical');
 for(const alt of t.evaluator.meaningAlternatives){const v=grade(t,p,now,fixture(t,alt));assert.equal(v.semantic,'correct',t.id);assert.equal(v.targetForm,'incorrect');}
 if(t.target.modality==='S'||t.target.modality==='I-oral'){assert(!bank.eligible(t,p,now,{...cap,microphone:false},t.chapter));for(const patch of [{recordedSpeech:false},{calibratedVerifier:false},{verifierRecordingId:'different'},{verifierTaskId:'different'}])assert.equal(model.classify(grade(t,p,now,{...good,...patch})),'technical',t.id);}
 else if(t.target.modality==='W'||t.target.modality==='I-text')assert.equal(model.classify(grade(t,p,now,{...good,actualTyping:false})),'technical');
 }
});
console.log(JSON.stringify({version:'0.50',checks,referenceCases:bank.tasks.length,grammarObligations:groups.size,grammarTargets:new Set(bank.tasks.map(t=>t.target.id)).size,productionVerified:false,reviewedObligationIds:[...groups.values()].map(a=>[a[0].target.id,a[0].target.modality]),stageAccepted:false},null,2));

check('assessed markers are not circular prerequisites or extra lexical credit',()=>{let n=0;for(const t of bank.tasks){for(const m of t.evaluator.assessedLexicalMarkers??[]){n++;assert(L.get(m.id).forms.includes(m.form));assert((' '+norm(t.evaluator.exactForm)+' ').includes(' '+norm(m.form)+' '));assert(!t.dependencies.some(d=>d.id===m.id&&d.form===m.sourceForm&&d.modality===m.modality));}}assert(n>70);});

check('regular inflection assessment retains lexical base and does not require the tested surface',()=>{let n=0;for(const t of bank.tasks.filter(t=>['G46.ing','G46.sing','G46.plural','G54.ed','G76.regular'].includes(t.target.id))){for(const m of t.evaluator.assessedLexicalMarkers??[]){const base=L.get(m.id).forms[0];if(base===m.form)continue;n++;assert(t.dependencies.some(d=>d.id===m.id&&d.form===base&&d.modality===m.modality),t.id);assert(!t.dependencies.some(d=>d.id===m.id&&d.form===m.form&&d.modality===m.modality),t.id);}}assert(n>=27);});
