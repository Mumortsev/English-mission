// Stage 07 author-design registry for existing A09 branches only; not production runtime.
import {referenceSpec,makeComplexReference} from './07_COMPLEX_REFERENCE_RUNS.mjs';
import {makeReferenceBank} from './07_REFERENCE_OUTCOME_ADAPTER.mjs';
import {makeModel} from './06_ADAPTIVE_ENGINE.mjs';
const norm=s=>s.toLowerCase().replace(/’/g,"'").trim();
const unique=xs=>[...new Map(xs.map(x=>[x.id+'|'+x.modality+'|'+(x.form??''),x])).values()];
const canon=x=>Array.isArray(x)?x.map(canon):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canon(x[k])])):x;
const equal=(a,b)=>JSON.stringify(canon(a))===JSON.stringify(canon(b));
const insist=(ok,msg)=>{if(!ok)throw Error(msg)};
const priceWords={22:'Twenty-two',27:'Twenty-seven',28:'Twenty-eight',31:'Thirty-one',32:'Thirty-two',34:'Thirty-four',35:'Thirty-five',40:'Forty',41:'Forty-one',45:'Forty-five',52:'Fifty-two',56:'Fifty-six'};
export function compileStage07Overlay(spec,bank,source,map){
 const M=new Map(map.micro.map(x=>[x.id,x])),L=new Map(map.lexical.map(x=>[x.key,x]));
 function gram(id,prefer,chapter,trail=[]){
  const g=M.get(id);insist(g&&g.chapter<=chapter&&g.scope!=='support_only'&&!trail.includes(id),'grammar readiness '+id);
  const ch=g.channels.includes(prefer)?prefer:(g.channels.includes('R')?'R':g.channels.includes('S')?'S':g.channels[0]);
  const prerequisites={};
  // A concrete, previously taught route; a single requiresAny branch is sufficient.
  for(const p of [...g.requiresAll,...(g.requiresAny[0]??[])])prerequisites[p]=gram(p,ch,chapter,[...trail,id]);
  return {id,modality:ch,...(Object.keys(prerequisites).length?{prerequisites}:{})};
 }
 function lexical(binding,ch,chapter){
  if(binding.generator){insist(binding.generator==='GEN-PLACE-NAMES','unknown generator');return null;}
  const l=L.get(binding.lexicalId),form=l?.forms.find(f=>norm(f)===norm(binding.surface));
  insist(l&&form&&l.chapter<=chapter&&l.channels.includes(ch),'lexical readiness '+binding.lexicalId+' '+binding.surface+' '+ch);
  return {id:l.key,form,modality:ch};
 }
 const reviewed=[...bank.contracts,...bank.branchCases].filter(t=>t.overlayCaseId),variants=[],obligation=[];
 insist(reviewed.length===15&&source.tasks.length===45,'source count changed');
 for(const c of source.tasks){
  const existing=reviewed.find(t=>t.overlayCaseId===c.id);
  if(existing){variants.push(structuredClone(existing));continue;}
  if(['A201','A203'].includes(c.pathId)){
   const template=reviewed.find(t=>t.pathId===c.pathId&&t.branch===c.branch&&t.contextKey===c.pathId+'|'+c.visibleKey);
   insist(template,'missing reviewed template '+c.id);
   const oldTruth=JSON.parse(template.factKey.slice(c.pathId.length+1)),slot=c.pathId==='A201'?'price':'bill';
   insist(equal({...oldTruth,[slot]:c.truth[slot]},c.truth)&&oldTruth[slot]!==c.truth[slot],'not a price-only variant '+c.id);
   const t=structuredClone(template),audioId=c.pathId==='A201'?'price':'bill-audio',actionId=c.pathId==='A201'?'observe-price':'bill-observe';
   const sourceAudio=c.steps.find(s=>s.id===audioId),sourceAction=c.steps.find(s=>s.id===actionId);
   insist(sourceAudio?.stimulus?.text===priceWords[c.truth[slot]]+' dollars.'&&sourceAction?.expected?.[slot]===c.truth[slot],'price script mismatch '+c.id);
   const seq=t.evaluatorOnly.complexSequence,audio=seq.find(s=>s.id===audioId),action=seq.find(s=>s.id===actionId);
   const oldBindings=audio.language.lexical.map(l=>lexical(l,'L',t.chapter)).filter(Boolean);
   audio.language=structuredClone(sourceAudio.stimulus);action.expected=structuredClone(sourceAction.expected);
   for(const rule of t.evaluatorOnly.rules)if(rule.slot===slot)rule.expected[slot]=c.truth[slot];
   const usedOther=seq.filter(s=>s.kind==='audio'&&s.id!==audioId).flatMap(s=>s.language.lexical.map(l=>lexical(l,'L',t.chapter)).filter(Boolean));
   t.dependencies=unique([...t.dependencies.filter(d=>!oldBindings.some(o=>equal(d,o))||usedOther.some(o=>equal(d,o))),...audio.language.lexical.map(l=>lexical(l,'L',t.chapter)).filter(Boolean)]);
   t.id='OV07-'+c.id;t.overlayCaseId=c.id;t.factKey=c.pathId+'|'+JSON.stringify(c.truth);t.freshness.sourceCandidate=c.id;
   t.evaluatorOnly.branchExpected=c.branch==='match'?'incomplete':'complete';
   t.notes='Reviewed price-only variation of '+template.id+'; shared context cannot count as new retention context.';
   variants.push(t);continue;
  }
  insist(['S-HOM-06','S-WRK-07','S-IND-06'].includes(c.pathId)&&['required','not_required'].includes(c.branch),'unknown obligation path');
  const [q,a,o]=c.steps,act=c.truth.action,required=c.branch==='required';
  insist(c.steps.length===3&&q.kind==='learner_speech'&&a.kind==='npc_audio'&&o.kind==='learner_action','obligation sequence '+c.id);
  insist(q.model.text==='Do I have to '+act+'?'&&a.stimulus.text==='You '+(required?'have to ':"don't have to ")+act+'.','obligation script '+c.id);
  insist(c.truth.obligation===c.branch&&equal(q.expected,{intent:'ask_obligation',action:act})&&equal(o.expected,{obligation:c.branch}),'obligation fact '+c.id);
  const dependencies=unique([...q.model.lexical.map(l=>lexical(l,'S',c.chapter)),...a.stimulus.lexical.map(l=>lexical(l,'L',c.chapter)),
   ...q.model.grammarIds.map(id=>gram(id,'S',c.chapter)),...a.stimulus.grammarIds.map(id=>gram(id,'L',c.chapter))].filter(Boolean));
  obligation.push({id:'OV07-'+c.id,pathId:c.pathId,band:c.band,chapter:c.chapter,phase:'independent',channels:['S','L','I-oral'],dependencies,
   contextKey:c.pathId+'|'+c.visibleKey,factKey:c.pathId+'|'+JSON.stringify(c.truth),overlayCaseId:c.id,overlayVersion:c.overlayVersion,branch:c.branch,
   authorValidated:true,fresh:true,exactDependenciesComplete:true,registryStatus:'reference_only',visible:{role:c.roleCardRu},
   evaluatorOnly:{complexSequence:[
    {id:'question',kind:'speech',support:'H0',public:{prompt:'Задай свой вопрос голосом.'},expected:q.expected,language:q.model},
    {id:'answer',kind:'audio',support:'H0',public:{prompt:'Выслушай собеседника.'},expected:{},language:a.stimulus,masked:false},
    {id:'observe',kind:'action',support:'H0',public:{prompt:o.promptRu},expected:o.expected,audioSource:'answer'}],
    rules:[{modality:'S',slot:'question',steps:['question'],support:'H0'},{modality:'L',slot:'obligation',steps:['answer','observe'],support:'H0'}]},
   credit:'component_observation_only'});
 }
 const extra=variants.filter(t=>!reviewed.some(r=>r.overlayCaseId===t.overlayCaseId)),augmented={...bank,branchCases:[...bank.branchCases,...extra]};
 const combined=referenceSpec(spec,augmented,source);
 for(const t of obligation){const arr=combined.overlayCases[t.pathId];insist(!arr.some(x=>x.id===t.overlayCaseId),'duplicate obligation registry');arr.push({id:t.overlayCaseId,visibleKey:t.contextKey.slice(t.pathId.length+1),branch:t.branch});}
 const tasks=[...variants,...obligation],groups=new Map();
 for(const t of tasks){const g=groups.get(t.contextKey)??[];g.push(t);groups.set(t.contextKey,g);}
 insist(tasks.length===45&&new Set(tasks.map(t=>t.overlayCaseId)).size===45,'incomplete overlay registry');
 return {spec:combined,bank:augmented,tasks,groups,extra,obligation};
}
export function createOverlaySession(compiled,contextKey,choice,opaqueToken,profile,at,cap){
 const options=compiled.groups.get(contextKey),model=makeModel(compiled.spec);
 // Do not choose a hidden branch based on readiness. Either every branch in the context
 // is ready, or the scene uses a supported route without independent credit.
 if(!options||typeof opaqueToken!=='string'||!opaqueToken||!Number.isInteger(choice)||choice<0||choice>=options.length||
    !options.every(t=>model.taskReady(t,profile,at,cap)))return null;
 const t=options[choice],ref=makeReferenceBank(compiled.bank,model),seq=t.evaluatorOnly.complexSequence;
 const goodInput=input=>input?.trustedAdapter===true&&input.support==='H0'&&!input.answerLeak&&!input.sameTrainingAnswer&&!input.linguisticHint&&!input.technicalFailure;
 // Only these views may reach the learner. Opaque token must be issued independently of branch.
 function view(){return {token:opaqueToken,role:structuredClone(t.visible.role),instruction:'Действуй самостоятельно. Ответы заранее не показаны.'};}
 function translate(input){
  if(!goodInput(input)||!Array.isArray(input.events))return null;
  const events=[];
  for(const [i,r] of input.events.entries()){
   const s=seq[i];if(!s||r.id!==i||r.stimulusId!==opaqueToken+':'+i)return null;
   const sourceIndex=seq.findIndex(x=>x.id===s.audioSource);
   if(s.kind==='action'&&r.observedAudioId!==opaqueToken+':'+sourceIndex)return null;
   events.push({...r,id:s.id,stimulusId:t.id+':'+s.id,...(s.kind==='action'?{observedAudioId:t.id+':'+s.audioSource}:{})});
  }return {...input,events};
 }
 function eventView(index,input){
  if(!Number.isInteger(index)||index<0||index>=seq.length)return null;
  if(index>0){const prev=translate(input);if(!prev||prev.events.length!==index||!makeComplexReference({...t,evaluatorOnly:{...t.evaluatorOnly,complexSequence:seq.slice(0,index)}},prev,()=>({})).complete)return null;}
  const s=seq[index];return {id:index,stimulusId:opaqueToken+':'+index,mode:s.kind,visible:structuredClone(s.public)};
 }
 function grade(input,identity){
  const x=translate(input);if(!x||!identity?.attemptId||!Number.isFinite(identity.at)||identity.at<at||x.events.length!==seq.length)return {status:'incomplete',run:null};
  if(!options.every(o=>model.taskReady(o,profile,identity.at,cap)))return {status:'not_eligible',run:null};
  if(t.outcomeId)return ref.grade(t.id,x,identity,profile,cap);
  const result=makeComplexReference(t,x,(modality,slot,semantic,extra)=>({modality,slot,semantic,...extra}));
  return {status:result.complete?'component_observed':result.fault?'failed':'incomplete',observations:result.complete?result.observations:[],run:null,fullSkillCredit:false,overlayCaseId:t.overlayCaseId};
 }
 // Audio script is for a trusted renderer, never part of a public view.
 function trustedAudio(index,input){const v=eventView(index,input);return v?.mode==='audio'?seq[index].language.text:null;}
 return {view,eventView,grade,trustedAudio};
}
