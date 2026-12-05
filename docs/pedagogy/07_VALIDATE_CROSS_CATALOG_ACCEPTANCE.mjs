// B07-02 / B07-07: independent all-catalog join and abstract readiness analysis.
// A structural match, an exposed form, or a seeded fixture is NOT evidence of a learner's mastery.
import fs from 'node:fs';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
import {makeModel,DAY} from './06_ADAPTIVE_ENGINE.mjs';
import {makeGrammarReference} from './07_GRAMMAR_REFERENCE.mjs';
import {makeChapter00Bank} from './07_CH00_REFERENCE_ADAPTER.mjs';
import {makePriorityLexicalReference} from './07_PRIORITY_LEXICAL_REFERENCE.mjs';
import {makePluralBank} from './07_PLURAL_REFERENCE.mjs';
import {makeAuxiliaryReference} from './07_AUXILIARY_REFERENCE.mjs';
import {makeCopulaReference} from './07_COPULA_REFERENCE.mjs';
import {makeIrregularFormReference} from './07_IRREGULAR_FORM_REFERENCE.mjs';
import {makeContextualVerbBanks} from './07_CONTEXTUAL_VERB_REFERENCE.mjs';
import {makeContextualVariantBanks} from './07_CONTEXTUAL_VARIANT_REFERENCE.mjs';
import {makeContextualRemainingBanks} from './07_CONTEXTUAL_REMAINING_REFERENCE.mjs';
import {makeContextualFinalBanks} from './07_CONTEXTUAL_FINAL_REFERENCE.mjs';
import {makeEquivalentDependencyBank} from './07_EQUIVALENT_DEPENDENCY_REFERENCE.mjs';
import {makeComponentReference} from './07_COMPONENT_REFERENCE.mjs';
import {makePhonologyBank} from './07_PHONOLOGY_REFERENCE.mjs';
import {compileStage07Overlay} from './07_OVERLAY_REFERENCE_REGISTRY.mjs';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
const map=read('07_CAMPAIGN_MAP.json'),route=read('07_EDUCATIONAL_ROUTE.json'),spec=read('06_ADAPTIVE_CONTRACT.json'),model=makeModel(spec),draft=read('07_LEXICAL_FORM_READINESS_DRAFT.json'),trace=read('07_FORM_CHANNEL_SOURCE_TRACE.json'),variant=read('07_VARIANT_SCOPE_REVIEW.json'),index=read('07_LEXICAL_HEADWORD_COVERAGE_INDEX.json');
const L=new Map(map.lexical.map(x=>[x.key,x])),M=new Map(map.micro.map(x=>[x.id,x])),V=new Map(variant.variantReviews.map(x=>[JSON.stringify([x.key,x.form]),x]));
const source={entries:['07_LEXICAL_CONTEXTS_REMAINDER_A.json','07_LEXICAL_CONTEXTS_REMAINDER_B.json','07_PRIORITY_DOMAIN_LEXICAL_CONTEXTS.json'].flatMap(n=>read(n).entries)},sourcePriority={entries:source.entries.map(x=>({...x,headword:x.headword??x.expression,homographKeys:x.homographKeys??x.homographs,contexts:x.contexts??x.samples}))};
const foundation=makeChapter00Bank(read('07_FOUNDATION_GRAMMAR_CANDIDATES.json'),read('07_FOUNDATION_LEXICAL_CANDIDATES.json'),model,map),grammar=makeGrammarReference(read('07_A1_GRAMMAR_G03_G21_CANDIDATES.json'),read('07_A1_GRAMMAR_G22_PLUS_AUTHOR_SOURCE.json'),map,route,model,read('07_FOUNDATION_GRAMMAR_CANDIDATES.json'),[read('07_A2_GRAMMAR_AUTHOR_SOURCE_I.json'),read('07_A2_B1_GRAMMAR_AUTHOR_SOURCE_II.json')]),priority=makePriorityLexicalReference(sourcePriority,map,route,model),plural=makePluralBank(draft,map,model,route,read('03_MICRO_LEXICAL_BINDINGS.json').bindings.flatMap(b=>[b.exampleText,b.transferText])),aux=makeAuxiliaryReference(source,map,route,model),irr=makeIrregularFormReference(source,map,route,model),verbBanks=makeContextualVerbBanks(source,map,route,model),copula=makeCopulaReference(source,map,route,model);
const groups=[],ids=new Set(),roleReviewed=new Map(),directForms=new Set(),headwords=new Set(),grammarTargets=new Set(),allDeps=new Map();
const pk=(id,ch,form)=>JSON.stringify([id,ch,form]),rk=(id,ch,form,role)=>JSON.stringify([id,ch,form,role]);
const bankList=[['foundation',foundation],['grammar',grammar],['headword',priority],['plural',plural],['auxiliary',aux],['irregular',irr],['copula',copula],...verbBanks.map(x=>['verb:'+x.role,x.bank]),...makeContextualVariantBanks(source,map,route,model).map(x=>['variant:'+x.role,x.bank]),...makeContextualRemainingBanks(source,map,route,model).map(x=>['remaining:'+x.role,x.bank]),...makeContextualFinalBanks(source,map,route,model).map(x=>['final:'+x.role,x.bank]),['equivalent_dependency',makeEquivalentDependencyBank(source,priority,map,route,model)]];
const depErrors=[],coreLate=[],semanticFindings=[],catalogCounts={};let lexicalReferences=0;
function depsOf(t,catalog,seen=new Set()){
 const list=[];function visit(d,trail){const m=M.get(d.id),l=L.get(d.id),k=model.key(d.id,d.modality,d.form);
  if(!m&&!l||!(m??l).channels.includes(d.modality)||l&&!l.forms.includes(d.form)||trail.has(d.id)){depErrors.push({catalog,task:t.id,dependency:d,reason:'invalid exact dependency'});return;}
  if(Number.isInteger(t.chapter)&&(m??l).chapter>t.chapter)depErrors.push({catalog,task:t.id,dependency:d.id,reason:'dependency after task'});
  if(l){const p=pk(d.id,d.modality,d.form),v=allDeps.get(p)??{count:0,samples:[]};v.count++;if(v.samples.length<3)v.samples.push(t.id);allDeps.set(p,v);lexicalReferences++;}
  if(!seen.has(k)){seen.add(k);list.push(k);}
  const next=new Set([...trail,d.id]);for(const x of Object.values(d.prerequisites??{}))visit(x,next);
 }
 for(const d of t.dependencies??[])visit(d,new Set());
 return list;
}
for(const [catalog,bank] of bankList){catalogCounts[catalog]=bank.tasks.length;const by=new Map();
 for(const t of bank.tasks){assert(!ids.has(t.id),'duplicate executable ID '+t.id);ids.add(t.id);const {id,modality:ch,form}=t.target,k=model.key(id,ch,form);
  assert(t.authorValidated&&t.fresh&&t.exactDependenciesComplete&&t.contextKey&&t.factKey,t.id);assert(t.phase==='independent'||t.phase==='review',t.id);const row=L.get(id)??M.get(id);assert(row?.channels.includes(ch),t.id);
  if(row.scope==='core'&&t.chapter===17)coreLate.push({catalog,id:t.id,reason:'core target only after optional chapter'});
  const dependencies=depsOf(t,catalog);if(dependencies.includes(k))depErrors.push({catalog,task:t.id,dependency:id,reason:'self readiness'});
  const a=by.get(k)??[];a.push({t,dependencies});by.set(k,a);
  if(L.has(id)){assert(row.forms.includes(form));directForms.add(pk(id,ch,form));if(catalog==='headword'||catalog==='foundation')headwords.add(pk(id,ch,form));if(catalog==='plural'||t.formRole&&catalog!=='equivalent_dependency'){const role=catalog==='plural'?'plural':t.formRole,kr=rk(id,ch,form,role),rs=roleReviewed.get(kr)??[];rs.push(t.id);roleReviewed.set(kr,rs);}
   if(t.evaluator?.expected&&t.evaluator?.wrong?.some(w=>String(w).toLowerCase().trim()===t.evaluator.expected.toLowerCase().trim()))semanticFindings.push({catalog,id:t.id,reason:'wrong identical to correct'});
   if(t.evaluator?.expected&&t.evaluator?.meaningAlternatives?.some(w=>String(w).toLowerCase().trim()===t.evaluator.expected.toLowerCase().trim()))semanticFindings.push({catalog,id:t.id,reason:'alternative identical to exact'});
  }else grammarTargets.add(k);
 }
 for(const [key,a] of by){assert.equal(a.length,3,catalog+' '+key);assert.equal(new Set(a.map(x=>x.t.factKey)).size,3,key);assert.equal(new Set(a.map(x=>x.t.contextKey)).size,3,key);assert.equal(a.filter(x=>x.t.phase==='independent').length,2,key);assert.equal(a.filter(x=>x.t.phase==='review'&&x.t.minimumHoursAfterIndependent>=24).length,1,key);groups.push({key,catalog,a,scope:(L.get(a[0].t.target.id)??M.get(a[0].t.target.id)).scope});}
}
assert.equal(grammarTargets.size,729);assert.equal(headwords.size,3878);for(const [key,rs] of roleReviewed)assert.equal(rs.length,3,key);
const canonical=new Set(headwords);for(const id of ['L-U06-032','L-U06-033'])for(const ch of L.get(id).channels){for(const f of ['am','is','are','was','were'])assert(roleReviewed.has(rk(id,ch,f,'auxiliary_context')));canonical.add(pk(id,ch,'be'));}
assert.equal(canonical.size,3886);assert(index.rows.every(x=>x.channels.every(ch=>canonical.has(pk(x.key,ch,x.headword)))));
const scopeRows=JSON.parse(execFileSync(process.execPath,[fileURLToPath(new URL('07_VALIDATE_NONPLURAL_SCOPE.mjs',import.meta.url)),'--rows'],{encoding:'utf8',maxBuffer:32*1024*1024})).rows,scopeBy=new Map(scopeRows.map(x=>[pk(x.key,x.channel,x.form),x]));assert.equal(scopeBy.size,1882);
const dispositions={},contextRoles=[],allPositions=new Set(),excluded=[],headRole='headword_or_fixed_expression';
for(const row of trace.rows)for(const ch of row.channels){const id=row.key,form=row.form,key=pk(id,ch.channel,form),v=V.get(JSON.stringify([id,form]));assert(!allPositions.has(key));allPositions.add(key);dispositions[ch.status]=(dispositions[ch.status]??0)+1;
 const exactScope=scopeBy.get(key);let roles=exactScope?exactScope.roles.map(r=>({kind:r.kind,disposition:r.disposition,earliestChapter:r.earliestChapter})):row.roles.map(([r,min])=>({kind:r==='listed_variant'?v?.classification:r,disposition:ch.status==='unsupported_construction_hold'?'unsupported_construction':ch.status==='sense_equivalent_variant_reviewed_not_separate_gate'?'equivalent_variant_not_separate_gate':'context_conditioned',earliestChapter:min}));
 for(const r of roles){if(r.kind===headRole||r.kind==='plural')continue;if(r.kind==='possession_variant'&&['S','W'].includes(ch.channel))r.disposition='supported_only_in_this_channel';assert(r.kind,key);const roleKey=rk(id,ch.channel,form,r.kind),required=roleReviewed.has(roleKey)||!['equivalent_variant_not_separate_gate','supported_only_in_this_channel','contextual_only_not_required_in_progressive','unsupported_construction'].includes(r.disposition)&&!r.disposition.startsWith('hold_')&&!['regional_equivalent','full_contraction_equivalent','construction_gap'].includes(r.kind);
 const entry={id,form,channel:ch.channel,role:r.kind,sourceStatus:ch.status,disposition:r.disposition,earliestChapter:r.earliestChapter,reviewed:roleReviewed.has(roleKey),directForm:directForms.has(key),usedAsPrerequisite:allDeps.has(key)};
 (required?contextRoles:excluded).push(entry);
 }
}
assert.equal(allPositions.size,7364);assert.equal(new Set(contextRoles.map(x=>rk(x.id,x.channel,x.form,x.role))).size,contextRoles.length);
for(const [key,rs] of roleReviewed){const [id,ch,form,role]=JSON.parse(key);assert(allPositions.has(pk(id,ch,form)),key);if(role!=='plural')assert(contextRoles.some(x=>x.id===id&&x.channel===ch&&x.form===form&&x.role===role),key);}
const now=1000000,cap={audio:true,microphone:true,speechVerifier:true,offlineVerifier:true,optionalB1:true};
function reach(optionalB1){const p=model.profileAt([],now),known=new Set(),byChapter=[],groupReady=new Set();
 for(let chapter=0;chapter<=(optionalB1?17:16);chapter++){let gained=0,changed=true;while(changed){changed=false;for(const g of groups){if(known.has(g.key)||!optionalB1&&g.scope==='optional')continue;const a=g.a.filter(x=>x.t.phase==='independent'&&x.t.chapter<=chapter&&x.dependencies.every(k=>known.has(k)));if(a.length!==2)continue;if(!a.every(x=>model.taskReady(x.t,p,now,{...cap,optionalB1})))continue;known.add(g.key);p.skills[g.key]={status:'independent',dueAt:now+10*DAY,samples:[],exposures:[]};gained++;changed=true;}}
  byChapter.push({chapter,reachable:known.size,newlyReachable:gained});
 }
 const max=optionalB1?17:16;for(const g of groups)if((optionalB1||g.scope!=='optional')&&g.a.every(x=>x.t.chapter<=max&&x.dependencies.every(k=>known.has(k))))groupReady.add(g.catalog+'|'+g.key);
 return {known,p,byChapter,groupReady};
}
const core=reach(false),full=reach(true),missingGroups=groups.filter(g=>!full.groupReady.has(g.catalog+'|'+g.key)).map(g=>({catalog:g.catalog,key:g.key,target:g.a[0].t.target,missing:[...new Set(g.a.flatMap(x=>x.dependencies.filter(k=>!full.known.has(k))))]})),missingDeps=new Map();
function inspectOperational(catalog,tasks){catalogCounts[catalog]=tasks.length;let inaccessible=0;for(const t of tasks){const keys=depsOf(t,catalog),optional=t.scope==='optional'||t.band==='B1'||t.chapter===17,p=optional?full:core;const missing=keys.filter(k=>!p.known.has(k));if(missing.length){inaccessible++;for(const k of missing){const a=missingDeps.get(k)??{count:0,samples:[]};a.count++;if(a.samples.length<3)a.samples.push(catalog+':'+t.id);missingDeps.set(k,a);}}}return {catalog,total:tasks.length,inaccessible};}
const comp=makeComponentReference(read('07_SKILL_COMPONENT_CONTEXT_BANK.json'),read('07_COMPONENT_REFERENCE_BANK.json'),map,spec,route),phon=makePhonologyBank(read('07_DIAGNOSTIC_PHONOLOGY_CONTRACTS.json'),map,spec,route),out=read('07_REFERENCE_OUTCOME_BANK.json'),overlay=compileStage07Overlay(spec,out,read('07_OVERLAY_CANDIDATES.json'),map);
const operational=[inspectOperational('components',comp.tasks),inspectOperational('phonology',phon.tasks),inspectOperational('outcomes',out.contracts),inspectOperational('overlay',overlay.tasks)];for(const g of missingGroups)for(const k of g.missing){const a=missingDeps.get(k)??{count:0,samples:[]};a.count++;if(a.samples.length<3)a.samples.push(g.catalog+':'+g.key);missingDeps.set(k,a);}
const directKeys=new Set(groups.map(g=>g.key)),missing=[...missingDeps.entries()].map(([key,v])=>({key,...v,hasDirectReference:directKeys.has(key)})).sort((a,b)=>b.count-a.count);
for(const x of contextRoles)x.usedAsPrerequisite=allDeps.has(pk(x.id,x.channel,x.form));
const pending=contextRoles.filter(x=>!x.reviewed),roleSummary={};for(const x of contextRoles){const v=roleSummary[x.role]??={positions:0,reviewed:0,remaining:0,prerequisiteUse:0};v.positions++;if(x.reviewed)v.reviewed++;else v.remaining++;if(x.usedAsPrerequisite)v.prerequisiteUse++;}
// Diagnose terminal strongly connected dependency clusters, not just their downstream symptoms.
const unresolvedKeys=new Set(missingGroups.map(g=>g.key).filter(k=>!full.known.has(k)));
const graph=new Map([...unresolvedKeys].map(k=>[k,new Set()]));
for(const g of missingGroups)if(graph.has(g.key))for(const d of g.missing)if(!full.known.has(d))graph.get(g.key).add(d);
for(const ds of [...graph.values()])for(const d of ds)if(!graph.has(d))graph.set(d,new Set());
let serial=0;const indices=new Map(),low=new Map(),stack=[],onStack=new Set(),scc=[];
function visitScc(k){indices.set(k,serial);low.set(k,serial++);stack.push(k);onStack.add(k);for(const d of graph.get(k)){if(!indices.has(d)){visitScc(d);low.set(k,Math.min(low.get(k),low.get(d)));}else if(onStack.has(d))low.set(k,Math.min(low.get(k),indices.get(d)));}if(low.get(k)===indices.get(k)){const a=[];let d;do{d=stack.pop();onStack.delete(d);a.push(d);}while(d!==k);scc.push(a);}}
for(const k of graph.keys())if(!indices.has(k))visitScc(k);
const terminalClusters=scc.filter(a=>{const set=new Set(a);return a.every(k=>[...graph.get(k)].every(d=>set.has(d)));});
const rootDiagnostics={unresolvedTargets:unresolvedKeys.size,terminalClusters:terminalClusters.map(a=>({size:a.length,keys:a.slice(0,40),groups:missingGroups.filter(g=>a.includes(g.key)).slice(0,8).map(g=>({key:g.key,catalog:g.catalog,missing:g.missing.slice(0,16)}))})).sort((a,b)=>b.size-a.size).slice(0,45),allTerminalKeys:terminalClusters.map(a=>a),missingExactReferences:missing.filter(x=>!x.hasDirectReference).map(x=>x.key),coreLate:coreLate.slice(0,30),readyButRejected:missingGroups.filter(g=>!g.missing.length).slice(0,15)};

/* Replay an entire synthetic curriculum from an empty 06 profile. Unlike reach(),
   this path never sets skills or seeds prerequisites. Each fact must be graded by its
   own reference adapter, then the original 06 event reducer derives the status. */
function inputFor(t,catalog){
 const k=t.evaluator,d=t.delivery??{},answer=k.expected??k.exactForm,rec=t.id+':recording';
 return {trustedAdapter:true,presentedTaskId:t.id,support:'H0',stimulusDisplayed:true,readingDisplayed:true,stimulusId:d.stimulusId,firstCommitted:true,actualAction:true,audioPlayed:true,responseAfterAudio:true,actualTyping:true,text:answer,selected:catalog==='grammar'?answer:k.choiceId,matches:k.orderedMatch,recordedSpeech:true,calibratedVerifier:true,verified:true,semantic:'correct',targetForm:'correct',recordingId:rec,verifierRecordingId:rec,verifierTaskId:t.id,transcript:answer,deliveredProsody:k.prosody,verifiedSpeechAct:k.speechAct,verifiedProsody:k.prosody,repairIntentVerified:true,maskedInput:true,repairInitiated:true,followupAfterRepair:true,followupStimulusId:t.id+':followup',fragmentIds:d.fragmentIds,fragmentsObserved:true,actualExchange:true,responseTo:d.responseTo,consequenceId:d.consequenceId,...(k.pronunciation?{pronunciationVerified:true,targetPronunciation:k.pronunciation.ipa,audioPronunciation:k.pronunciation.ipa}:{})};
}
function actualReplay(optionalB1){
 const banks=new Map(bankList),events=[],selected=new Map(),failures=[],initial=now,capacity={...cap,optionalB1};
 let p=model.profileAt([],initial),at=initial,waves=0;
 const permitted=groups.filter(g=>optionalB1||g.scope!=='optional');
 const targetKeys=new Set(permitted.map(g=>g.key));
 function grade(t,catalog,when){
  const event=banks.get(catalog).grade(t.id,inputFor(t,catalog),{id:'cross:'+t.id+':'+when,attemptId:'cross:'+t.id+':'+when,at:when},p,capacity,t.chapter);
  if(!event||model.classify(event)!=='correct'){failures.push({catalog,id:t.id,phase:t.phase,classification:event?model.classify(event):'rejected'});return null;}return event;
 }
 for(let chapter=0;chapter<=(optionalB1?17:16);chapter++){
  while(true){
   const ready=new Map();
   for(const g of permitted){if(selected.has(g.key)||ready.has(g.key))continue;const a=g.a.filter(x=>x.t.phase==='independent');
    if(a.length===2&&a.every(x=>x.t.chapter<=chapter&&model.taskReady(x.t,p,at,capacity)))ready.set(g.key,g);
   }
   if(!ready.size)break;waves++;
   const before=events.length;
   for(const [key,g] of ready){at++;const a=g.a.filter(x=>x.t.phase==='independent'),es=a.map(x=>grade(x.t,g.catalog,at));if(es.every(Boolean)){events.push(...es);selected.set(key,{g,at});}}
   if(events.length===before)break;
   p=model.profileAt(events,at);
   for(const key of ready.keys())if(selected.has(key)&&p.skills[key]?.status!=='independent')failures.push({key,phase:'initial',status:p.skills[key]?.status??'absent'});
   if(failures.length)break;
  }
  if(failures.length)break;
 }
 const independent=[...targetKeys].filter(k=>p.skills[k]?.status==='independent').length;
 const reviewQueue=[...selected.values()].sort((a,b)=>a.at-b.at);let reviewed=0,pendingEvents=0;
 if(independent===targetKeys.size&&!failures.length){
  for(const entry of reviewQueue){
   const {g}=entry,t=g.a.find(x=>x.t.phase==='review').t,when=p.skills[g.key]?.dueAt;
   if(!Number.isFinite(when)||when-entry.at<DAY){failures.push({key:g.key,phase:'review',reason:'invalid due time'});break;}
   if(pendingEvents&&(pendingEvents>=128||!model.taskReady(t,p,when,capacity))){p=model.profileAt(events,when);pendingEvents=0;}
   // Refresh if any previously due prerequisites were reviewed in this batch.
   const event=grade(t,g.catalog,when);if(!event)break;
   events.push(event);pendingEvents++;reviewed++;
  }
  if(events.length)p=model.profileAt(events,events.at(-1).at);
 }
 const retained=[...targetKeys].filter(k=>p.skills[k]?.status==='retained').length;
 return {optionalB1,targets:targetKeys.size,independent,reviewed,retained,waves,events:events.length,failures:failures.slice(0,20),remaining:[...targetKeys].filter(k=>!selected.has(k)).slice(0,20),noSeededPrerequisites:true};
}
const replay=missingGroups.length===0&&operational.every(x=>x.inaccessible===0)?[actualReplay(false),actualReplay(true)]:[];

/* Independent consistency review of the authored semantic contracts, not merely
   successful replay of the same expected answers. Inspect actual delivery,
   accepted/rejected sets, and exact form in each source-language observation. */
const normalize=s=>typeof s==='string'?s.normalize('NFKC').replace(/[’‘]/g,"'").replace(/[‐‑–-]/g,' ').toLowerCase().replace(/[^\p{L}\p{N}' ]/gu,' ').replace(/\s+/g,' ').trim():'';
const includesForm=(answer,form)=>(' '+normalize(answer)+' ').includes(' '+normalize(form)+' ');
const semanticAudit={checked:0,lexicalFormChecks:0,choiceChecks:0,answerSeparationChecks:0,viewChecks:0,findings:[]};
function semanticIssue(catalog,t,reason,detail){semanticAudit.findings.push({catalog,id:t.id,reason,detail});}
for(const [catalog,bank] of bankList)for(const t of bank.tasks){
 const k=t.evaluator??{},v=bank.view(t.id),expected=k.expected??k.exactForm,good=[expected,...(k.accepted??[]),...(k.acceptedTypedForms??[])].filter(x=>typeof x==='string'),wrong=[...(k.wrong??[]),...(k.rejected??[])].filter(x=>typeof x==='string'),alt=[...(k.meaningAlternatives??[]),...(k.alternatives??[])].filter(x=>typeof x==='string');
 semanticAudit.checked++;
 if(!v||Object.hasOwn(v,'evaluator')||Object.hasOwn(v,'delivery'))semanticIssue(catalog,t,'private contract exposed','view');
 else semanticAudit.viewChecks++;
 if(good.length&&wrong.length){semanticAudit.answerSeparationChecks++;const a=new Set(good.map(normalize)),b=new Set(wrong.map(normalize));for(const x of b)if(a.has(x)||alt.some(y=>normalize(y)===x))semanticIssue(catalog,t,'rejected response is also a valid response',x);}
 if(L.has(t.target.id)&&typeof expected==='string'){semanticAudit.lexicalFormChecks++;if(!includesForm(expected,t.target.form))semanticIssue(catalog,t,'expected observation lacks exact source form',{form:t.target.form,expected});}
 const choices=v?.visible?.choices;
 if(Array.isArray(choices)&&k.choiceId!=null){semanticAudit.choiceChecks++;const ids=choices.map(x=>typeof x==='object'?x.id:x);if(ids.filter(x=>x===k.choiceId).length!==1||new Set(ids).size!==ids.length)semanticIssue(catalog,t,'ambiguous or missing correct option',{choiceId:k.choiceId,ids});}
 if(t.target.modality==='L'&&typeof expected==='string'&&L.has(t.target.id)){
  const audio=t.delivery?.audio??t.delivery?.audioScript;
  if(typeof audio==='string'&&normalize(audio)!==normalize(expected))semanticIssue(catalog,t,'listening delivery does not match authored observation',{audio,expected});
 }
}
// Check numerical comparison semantics independently of the chosen answer label.
const lowDegree=new Set(['cheaper','cheapest','smaller','smallest','worse','worst','easier','easiest','lower','lowest','younger','youngest','earlier','earliest']);
semanticAudit.comparisonFactChecks=0;
for(const [catalog,bank] of bankList)for(const t of bank.tasks){
 if(!['comparison','superlative'].includes(t.formRole)||!['S','W'].includes(t.target.modality))continue;
 const expected=t.evaluator.expected,scene=t.visible.scene??'',form=t.target.form;
 const part=scene.split('Сообщи характеристику А.')[0],nums=[...part.matchAll(/\d+(?:[.,]\d+)?/g)].map(x=>Number(x[0].replace(',','.')));
 const superlative=normalize(expected).includes(' is the '),count=superlative?3:2;
 semanticAudit.comparisonFactChecks++;
 if(nums.length!==count||!nums.slice(1).every(n=>lowDegree.has(form)?nums[0]<n:nums[0]>n)||(!superlative&&!normalize(expected).includes(' than ')))semanticIssue(catalog,t,'comparison contradicts the supplied facts',{scene,expected,nums});
}
semanticAudit.findingCount=semanticAudit.findings.length;
semanticAudit.findings=semanticAudit.findings.slice(0,120);
const crossCatalogChecksPassed=semanticAudit.checked===ids.size&&semanticAudit.viewChecks===ids.size&&semanticAudit.findingCount===0&&semanticAudit.comparisonFactChecks>0&&depErrors.length===0&&coreLate.length===0&&semanticFindings.length===0&&pending.length===0&&missingGroups.length===0&&missing.length===0&&operational.every(x=>x.inaccessible===0)&&replay.length===2&&replay.every(r=>r.noSeededPrerequisites&&r.targets===r.independent&&r.targets===r.reviewed&&r.targets===r.retained&&r.failures.length===0&&r.remaining.length===0)&&replay[0].targets===core.known.size&&replay[1].targets===directKeys.size;
const report={version:'0.87',scope:'all_catalog_author_design_semantic_contract_audit',crossCatalogChecksPassed,sourcePositions:allPositions.size,sourceDispositions:dispositions,canonicalSenseObligations:canonical.size,grammarObligations:grammarTargets.size,exactIndependentReferenceTargets:directKeys.size,executableReferenceCases:ids.size,catalogCounts,contextualRolePositions:contextRoles.length,reviewedContextualRolePositions:contextRoles.length-pending.length,remainingContextualRolePositions:pending.length,remainingUsedContextualRolePositions:pending.filter(x=>x.usedAsPrerequisite).length,excludedRolePositions:excluded.length,roleSummary,actualEmptyProfileReplay:replay,semanticContractAudit:semanticAudit,coreReachableTargets:core.known.size,allReachableTargets:full.known.size,unreachableReferenceGroups:missingGroups.length,missingDependencyIdentities:missing.length,missingDependencyIdentitiesWithoutDirectReference:missing.filter(x=>!x.hasDirectReference).length,operational,dependencyErrors:depErrors.length,coreLate:coreLate.length,semanticFindings:semanticFindings.length,lexicalDependencyReferences:lexicalReferences,roleEvidenceIsNotAdditionalLearnerCredit:true,independentSemanticContractAuditPassed:semanticAudit.findingCount===0&&semanticAudit.checked===ids.size,externalLinguisticReviewPerformed:false,productionSpeechVerified:false,stageAccepted:false};
const details={report,coreByChapter:core.byChapter,fullByChapter:full.byChapter,missingDependencies:missing,unreachableGroups:missingGroups,remainingContextualRoles:pending,excludedContextualRoles:excluded,dependencyErrors:depErrors,coreLate,semanticFindings};
console.log(JSON.stringify(process.argv.includes('--details')?details:{...report,topMissingDependencies:missing.slice(0,20),topMissingWithoutDirectReference:missing.filter(x=>!x.hasDirectReference).slice(0,25),rootDiagnostics},null,2));
