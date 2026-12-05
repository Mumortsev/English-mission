// Map-level project validation. Does not grant language evidence or implement the game.
import fs from 'node:fs';import assert from 'node:assert/strict';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
const story=read('07_STORY_INTEGRATION.json'),route=read('07_EDUCATIONAL_ROUTE.json'),placement=read('07_LEARNING_PLACEMENT.json'),campaign=read('07_CAMPAIGN_MAP.json'),spec=read('06_ADAPTIVE_CONTRACT.json');
const eq=(a,b)=>assert.deepEqual(a,b),sorted=a=>[...a].sort(),nonempty=x=>typeof x==='string'&&x.trim().length>0;
const paths=new Map(campaign.paths.map(x=>[x.id,x])),micro=new Map(campaign.micro.map(x=>[x.id,x])),lex=new Map(campaign.lexical.map(x=>[x.key,x]));
function validate(s){
 assert.equal(s.status,'author_story_map_not_final_stage_acceptance');eq(s.chapters.map(x=>x.id),route.chapters.map(x=>x.id));
 assert.equal(s.chapters.length,18);eq(s.chapters.filter(x=>x.optional).map(x=>x.id),['CH17']);
 const known=new Set(Object.keys(s.initialState)),allSteps=[],allEpisodes=[],allG=[],allL=[],anchors=[],usedRoles=new Set(),counts={};let previous='decision';
 assert(known.has(previous));assert(!('evidence' in s.initialState));
 for(const [i,c] of s.chapters.entries()){
  const source=route.chapters[i],p=placement.chapters[i];
  eq([c.title,c.band,c.optional,c.next,c.optionalNext],[source.title,source.band,source.optional,source.next,source.optionalNext]);
  assert(nonempty(c.arc)&&nonempty(c.transition));eq(c.entryState,previous);
  eq(c.episodes.map(x=>x.id),source.episodes.map(x=>x.id));eq(c.assessment.paths,source.otherReferencePaths);eq(c.assessment.outcomes,source.outcomeIds);eq(c.assessment.gates,source.gates);eq(c.assessment.phonology,source.assessmentPhonology);
  eq(c.assessment.anchors.map(x=>x.id),c.assessment.paths);eq(sorted(c.assessment.paths),sorted(p.assessmentPaths));
  for(const a of c.assessment.anchors){assert(c.episodes.some(e=>e.id===a.episode)&&paths.has(a.id)&&nonempty(a.context));assert.equal(a.storyRequired,false);assert.equal(a.independentCredit,'only_on_06_A09_validated_evidence');assert.equal(a.freshness,'new_source_contract_fact_not_replay');anchors.push(a.id);}
  for(const [j,e] of c.episodes.entries()){
   const src=source.episodes[j],pl=p.episodes[j];allEpisodes.push(e.id);eq(e.entryState,previous);
   eq(e.mechanic,src.mechanic);eq(e.goal,src.goal);assert(nonempty(e.location)&&nonempty(e.obstacle)&&nonempty(e.actor));assert(s.roles.includes(e.actorRole)&&nonempty(s.actors[e.actorRole]));usedRoles.add(e.actorRole);
   assert(e.carry.every(k=>known.has(k)),e.id);eq(e.steps.map(x=>x.id),src.situations.map(x=>x.id));
   eq(e.learning.placementRef,'07_LEARNING_PLACEMENT.json#'+e.id);
   eq(e.learning.assessmentRefs,c.assessment.anchors.filter(a=>a.episode===e.id).map(a=>a.id));
   for(const kind of ['grammar','lexical']){
    eq(e.learning[kind].map(x=>x.id),pl[kind].map(x=>x.target));
    for(const [n,x] of e.learning[kind].entries()){
     const y=pl[kind][n],original=(kind==='grammar'?micro:lex).get(x.id);
     assert(original&&original.chapter===i);eq(x.entry,y.learningEntry);eq(x.scope,y.scope);eq(x.channels,y.channels);eq(x.credit,'training_only_no_independent_evidence');
     const same=y.referenceUses.filter(z=>z.chapter===i&&z.episode===j+1),chapter=y.referenceUses.filter(z=>z.chapter===i),later=y.referenceUses.filter(z=>z.chapter>i);
     const activation=same.length?'scene_language_on_demand':chapter.length?'prepare_for_chapter_reference':later.length?'supported_preparation_for_later_reference':y.referenceUses.length?'source_exception_only_no_early_credit':'supported_source_context_no_direct_reference';
     eq(x.activation,activation);
     const refs=same.length?same:chapter.length?chapter:later.length?later.filter(z=>z.chapter===Math.min(...later.map(t=>t.chapter))):y.referenceUses;
     eq(x.anchorRefs,refs);assert(x.anchorRefs.every(z=>paths.has(z.path)));
     if(kind==='grammar'){eq(x.requiresAll,y.requiresAll);eq(x.requiresAny,y.requiresAny);eq(x.modelLexicalKeys,y.modelLexicalKeys);eq(x.sourcePurpose,y.reason);allG.push(x.id);}
     else {eq(x.sourceContext,y.sourceContext);eq(x.reviewContexts,y.reviewContexts);eq(x.formPolicy,y.formPolicy);allL.push(x.id);}
     counts[kind+':'+activation]=(counts[kind+':'+activation]??0)+1;
    }
   }
   for(const [k,t] of e.steps.entries()){
    const origin=src.situations[k];allSteps.push(t.id);
    assert([t.stimulus,t.action,t.repair,t.result.key,t.result.value].every(nonempty),t.id);
    eq(t.kind,'step_of_existing_episode');eq(t.referencePath,origin.referencePath);eq(t.learningSource.routeSituation,origin.id);eq(t.learningSource.placementEpisode,e.id);eq(t.learningSource.skillIds,origin.skillIds);eq(t.learningSource.criticalSlots,origin.criticalSlots);eq(t.learningSource.readiness,origin.readiness);eq(t.result.observedSlots,origin.criticalSlots);
    eq(t.completionPolicy,'story_result_separate_from_independent_credit');
    eq(t.requires,[...new Set([previous,...(k===0?e.carry:[])])]);assert(t.requires.every(k=>known.has(k)),t.id);
    assert(!known.has(t.result.key),t.result.key);known.add(t.result.key);previous=t.result.key;
    eq(t.branches.correct,'commit_observed_world_result');eq(t.branches.incorrect,'keep_previous_state_offer_specific_repair');eq(t.branches.supported,'commit_only_after_supported_action_or_npc_resolution_no_credit');eq(t.branches.unavailable,'offer_supported_text_visual_or_npc_resolution_no_channel_credit');
    if(t.id==='S-CAF-06')eq(t.branches.unresolvedRestriction,'record_unknown_no_order');
    if(t.id==='S-CAF-07')eq(t.branches.safeCancellation,'record_cancelled_no_order');
    if(t.id==='S-CAF-08')eq(t.branches.priorCancellation,'skip_bill_no_bill_evidence');
    if(['S-MED-05','S-MED-07','S-MED-08'].includes(t.id))eq(t.branches.safeAbstention,'record_safe_clarification_or_refusal_no_medical_action');
   }
   eq(e.exitState,previous);
  }
  eq(c.exitState,previous);
 }
 eq(sorted(allSteps),sorted(campaign.missions.map(x=>x.id)));eq(allSteps.length,128);eq(new Set(allSteps).size,128);eq(allEpisodes.length,45);eq(new Set(allEpisodes).size,45);eq(sorted(allG),sorted(campaign.micro.map(x=>x.id)));eq(sorted(allL),sorted(campaign.lexical.map(x=>x.key)));
 eq(sorted(anchors),sorted(route.chapters.flatMap(x=>x.otherReferencePaths)));eq(new Set(anchors).size,anchors.length);
 eq(sorted([...usedRoles]),sorted(s.roles));eq(sorted(Object.keys(s.actors)),sorted(s.roles));
 eq(s.chapters[16].exitState,'mainStoryComplete');eq(s.chapters[16].next,null);eq(s.chapters[16].optionalNext,'CH17');eq(s.chapters[17].entryState,'mainStoryComplete');eq(s.chapters[17].exitState,'extensionComplete');
 eq(s.exitPolicy.ids,campaign.exits.map(x=>x.id));eq(s.exitPolicy.storyFinalRequiresEvidence,false);eq(s.exitPolicy.chapter,'CH16');eq(s.exitPolicy.storyFinal,'mainStoryComplete');
 eq(sorted(s.chapters[16].assessment.anchors.filter(a=>a.mode==='existing_exit_reference_revisit').map(a=>a.id)),sorted(campaign.exits.map(e=>e.outcomeId)));
 eq(sorted(s.chapters.flatMap(c=>c.assessment.gates)),sorted(campaign.gates.map(g=>g.id)));eq(sorted(s.chapters.flatMap(c=>c.assessment.phonology)),sorted(campaign.phonology.map(p=>p.id)));
 eq(sorted(s.chapters.flatMap(c=>c.assessment.outcomes)),sorted(spec.outcomes.map(o=>o.id)));
 return {chapters:s.chapters.length,episodes:allEpisodes.length,situations:allSteps.length,grammarTargets:allG.length,lexicalKeys:allL.length,assessmentAnchors:anchors.length,gates:campaign.gates.length,exits:campaign.exits.length,activationCounts:counts};
}
// Symbolic reachability of designed state changes only. A successful observed action
// or completed supported resolution is an input to the model, not an actual grade.
function initial(s){return {world:Object.fromEntries(Object.entries(s.initialState).map(([k,v])=>[k,{value:v,via:'initial'}])),completed:[],evidence:[]};}
function advance(t,state,event){
 if(state.completed.includes(t.id)||!t.requires.every(k=>Object.hasOwn(state.world,k)))return null;
 if(!['correct','incorrect','supported','unavailable','restriction_unknown','safe_cancel','safe_abstain','skip_bill'].includes(event.kind))return null;
 if(event.kind==='incorrect'||event.kind==='unavailable'||event.resolved!==true)return structuredClone(state);
 if(event.kind==='restriction_unknown'&&t.id!=='S-CAF-06')return null;
 if(event.kind==='safe_cancel'&&t.id!=='S-CAF-07')return null;
 // A09 F05: unknown composition is a world state, never confirmation.
 if(t.id==='S-CAF-06'&&event.kind!=='restriction_unknown'&&event.restrictionConfirmed!==true)return null;
 // A new alternative must itself be confirmed compatible, even if the original
 // ingredients were known. An unresolved alternative allows cancellation only.
 if(t.id==='S-CAF-07'&&event.kind!=='safe_cancel'&&event.replacementConfirmed!==true)return null;
 if(event.kind==='safe_abstain'&&!t.branches.safeAbstention)return null;
 const canceled=state.world.foodReplacement?.via==='safe_cancel';
 if(t.id==='S-CAF-08'&&canceled&&event.kind!=='skip_bill')return null;
 if(event.kind==='skip_bill'&&!(t.id==='S-CAF-08'&&canceled))return null;
 const out=structuredClone(state);
 const value=event.kind==='restriction_unknown'?'Состав неизвестен, заказ не сделан':event.kind==='safe_cancel'?'Заказ отменён; еда не заказана':event.kind==='skip_bill'?'Счёт отсутствует, оплата не совершалась':event.kind==='safe_abstain'?'Безопасный отказ от действия, медицинское действие отсутствует':t.result.value;
 out.world[t.result.key]={value,via:event.kind};out.completed.push(t.id);return out;
}
// Context links describe supported use of the existing episode, not new tasks or credit.
const links=read('07_STORY_CONTEXT_LINKS.json');
const dictionary=new Map(read('03_LEXICAL_MAP.json').entries.map(x=>[x.id,x]));
const standard=new Map([...read('02_MICROSKILLS_R_A1.json').micros,...read('02_MICROSKILLS_A2_B1.json').micros].map(x=>[x.id,x]));
function validateContextLinks(s,m){
 const episodeList=s.chapters.flatMap(c=>c.episodes.map(e=>({...e,optional:c.optional})));
 const byEpisode=new Map(episodeList.map((e,i)=>[e.id,{...e,index:i}]));
 const all=kind=>new Map(episodeList.flatMap(e=>e.learning[kind].filter(t=>t.activation==='supported_source_context_no_direct_reference').map(t=>[t.id,{...t,episode:e.id}])));
 const expectedLex=all('lexical'),expectedGrammar=all('grammar');
 const seenLex=new Set(),seenGrammar=new Set();
 const uniqueFields=(o,fields)=>eq(sorted(Object.keys(o)),sorted(fields));
 const checkContext=(g,t,source)=>{const a=byEpisode.get(t.introductionEpisode),b=byEpisode.get(g.episode);assert(a&&b&&b.steps.some(z=>z.id===g.step)&&nonempty(g.cue));eq(t.introductionEpisode,source.episode);assert(a.index<=b.index,'context before introduction');eq(a.optional,b.optional);};
 for(const g of m.groups){
  uniqueFields(g,['sourceContext','sourceGroup','episode','step','cue','targets']);
  assert(g.targets.length>0);
  for(const t of g.targets){
   uniqueFields(t,['key','headword','meaningRu','introductionEpisode']);
   const source=expectedLex.get(t.key),word=lex.get(t.key),definition=dictionary.get(t.key);
   assert(source&&word&&definition&&!seenLex.has(t.key),'missing or duplicated source lexical target');seenLex.add(t.key);
   eq(t.headword,word.forms[0]);eq(t.meaningRu,definition.meaningRu);eq(g.sourceContext,source.sourceContext);eq(g.sourceGroup,word.group);checkContext(g,t,source);
   eq(source.credit,'training_only_no_independent_evidence');
  }
 }
 for(const g of m.grammarGroups){
  uniqueFields(g,['episode','step','cue','targets']);
  assert(g.targets.length>0);
  for(const t of g.targets){
   uniqueFields(t,['id','introductionEpisode','sourcePurpose','sourceExample','channels','scope']);
   const source=expectedGrammar.get(t.id),original=standard.get(t.id);
   assert(source&&original&&!seenGrammar.has(t.id),'missing or duplicated source grammar target');seenGrammar.add(t.id);
   eq(t.sourcePurpose,source.sourcePurpose);eq(t.sourceExample,original.example);eq(t.channels,source.channels);eq(t.scope,source.scope);
   checkContext(g,t,source);eq(source.credit,'training_only_no_independent_evidence');
  }
 }
 eq(sorted(seenLex),sorted(expectedLex.keys()));eq(sorted(seenGrammar),sorted(expectedGrammar.keys()));
 eq(m.counts,{sourceContextOnlyLexical:expectedLex.size,linked:seenLex.size,pending:0,groups:m.groups.length});
 eq(m.grammarCounts,{sourceContextOnlyGrammar:expectedGrammar.size,linked:seenGrammar.size,pending:0,groups:m.grammarGroups.length});
 eq(m.pendingBySourceContext,{});
 return {linkedLexical:seenLex.size,linkedGrammar:seenGrammar.size,totalContextLinks:seenLex.size+seenGrammar.size,remainingContextOnlyTargets:0,newMandatoryActions:0,independentEvidenceGenerated:0};
}

const assessmentLinks=read('07_STORY_ASSESSMENT_LINKS.json'),referenceBank=read('07_REFERENCE_OUTCOME_BANK.json');
function validateAssessmentLinks(s,m){
 const episodeRank=new Map(),stepRank=new Map(),anchors=new Map();
 for(const [i,c] of s.chapters.entries()){
  for(const [j,e] of c.episodes.entries()){const rank=i*100+j;episodeRank.set(e.id,{rank,chapter:i,optional:c.optional});for(const t of e.steps)stepRank.set(t.id,rank);}
  for(const a of c.assessment.anchors)anchors.set(a.id,a);
 }
 const covered=[],cases=[],branches=[];
 for(const x of m.rows){
  const o=spec.outcomes.find(o=>o.id===x.outcomeId),a=anchors.get(x.outcomeId),e=episodeRank.get(x.episode);
  assert(o&&a&&e&&nonempty(x.purpose));eq(x.episode,a.episode);eq(x.chapter,s.chapters[e.chapter].id);eq(x.scope,o.scope);eq(x.credit,o.credit);eq(x.storyRequired,false);
  assert(x.priorSteps.length>0&&new Set(x.priorSteps).size===x.priorSteps.length&&x.priorSteps.every(id=>stepRank.has(id)&&stepRank.get(id)<=e.rank),x.outcomeId);
  eq(e.optional,o.band==='B1');
  const source=referenceBank.contracts.filter(t=>t.outcomeId===o.id),branch=referenceBank.branchCases.filter(t=>t.outcomeId===o.id);
  eq(x.referenceCaseIds,source.map(t=>t.id));eq(x.branchCaseIds,branch.map(t=>t.id));
  if(o.credit==='baseline_only'){eq(source.length,0);eq(branch.length,0);}
  else {eq(source.length,3);eq(new Set(source.map(t=>t.contextKey)).size,3);eq(new Set(source.map(t=>t.factKey)).size,3);}
  assert([...source,...branch].every(t=>t.chapter<=e.chapter&&t.registryStatus==='reference_only'&&t.authorValidated===true),x.outcomeId);
  eq(sorted(Object.keys(x)),sorted(['outcomeId','scope','chapter','episode','priorSteps','purpose','referenceCaseIds','branchCaseIds','credit','storyRequired']));
  covered.push(o.id);cases.push(...x.referenceCaseIds);branches.push(...x.branchCaseIds);
 }
 eq(sorted(covered),sorted(spec.outcomes.map(o=>o.id)));eq(sorted(cases),sorted(referenceBank.contracts.map(t=>t.id)));eq(sorted(branches),sorted(referenceBank.branchCases.map(t=>t.id)));
 return {outcomes:covered.length,independentFamilies:m.rows.filter(x=>x.credit==='independent').length,baselineOnly:m.rows.filter(x=>x.credit==='baseline_only').length,referenceCases:cases.length,branchCases:branches.length,exitRevisits:m.rows.filter(x=>campaign.exits.some(e=>e.outcomeId===x.outcomeId)).length,newMandatoryActions:0};
}
const assessmentRoute=validateAssessmentLinks(story,assessmentLinks);
function rejectAssessment(mutate){const copy=structuredClone(assessmentLinks);mutate(copy);assert.throws(()=>validateAssessmentLinks(story,copy));}
rejectAssessment(m=>m.rows.pop());
rejectAssessment(m=>m.rows.find(x=>x.outcomeId==='A201').referenceCaseIds.pop());
rejectAssessment(m=>m.rows.find(x=>x.outcomeId==='R01').credit='independent');
rejectAssessment(m=>m.rows.find(x=>x.outcomeId==='R04').priorSteps.push('S-EXT-08'));
rejectAssessment(m=>m.rows.find(x=>x.outcomeId==='B101').episode='CH16-E3');
rejectAssessment(m=>m.rows.find(x=>x.outcomeId==='A203').storyRequired=true);

const checks=[],report=validate(story),contextLinks=validateContextLinks(story,links);
checks.push('all source-context-only targets have existing non-earlier supported checkpoints, exact source meaning/form scope and no independent credit');
checks.push('all source chapter, episode, situation, language and reference identities preserved');
const steps=story.chapters.flatMap(c=>c.episodes.flatMap(e=>e.steps)),core=story.chapters.filter(c=>!c.optional).flatMap(c=>c.episodes.flatMap(e=>e.steps));
function run(list,mode){let state=initial(story);for(const t of list){
 if(mode==='support'){eq(advance(t,state,{kind:'incorrect',resolved:true}),state);eq(advance(t,state,{kind:'unavailable',resolved:true}),state);eq(advance(t,state,{kind:'supported',resolved:false}),state);}
 const next=advance(t,state,{kind:mode==='support'?'supported':'correct',resolved:true,restrictionConfirmed:true,replacementConfirmed:true});assert(next&&next.completed.length===state.completed.length+1,t.id);assert.equal(advance(t,next,{kind:'correct',resolved:true}),null);state=next;
 }return state;}
for(const mode of ['correct','support']){const c=run(core,mode);assert(c.world.mainStoryComplete&&!c.world.extensionComplete);eq(c.completed.length,120);eq(c.evidence,[]);const a=run(steps,mode);assert(a.world.mainStoryComplete&&a.world.extensionComplete);eq(a.completed.length,128);eq(a.evidence,[]);}
checks.push('main story and optional B1 reachable with completed independent or fully supported world actions, no evidence generated');
assert.equal(advance(steps[1],initial(story),{kind:'correct',resolved:true}),null);assert.equal(advance(steps.at(-1),initial(story),{kind:'supported',resolved:true}),null);
let state=initial(story);
for(const t of core){
 let kind='correct';if(t.id==='S-CAF-07')kind='safe_cancel';if(t.id==='S-CAF-08'){assert.equal(advance(t,state,{kind:'correct',resolved:true}),null);kind='skip_bill';}
 if(t.branches.safeAbstention)kind='safe_abstain';
 state=advance(t,state,{kind,resolved:true,restrictionConfirmed:true,replacementConfirmed:true});assert(state,t.id);
}
assert(state.world.mainStoryComplete);eq(state.world.foodResolution.via,'skip_bill');eq(state.world.foodResolution.value,'Счёт отсутствует, оплата не совершалась');eq(state.world.pharmacySafe.via,'safe_abstain');eq(state.evidence,[]);
checks.push('cancellation and safe refusal reach main ending without fictitious bill or medical action');
const restriction=core.find(t=>t.id==='S-CAF-06'),replacement=core.find(t=>t.id==='S-CAF-07'),bill=core.find(t=>t.id==='S-CAF-08');
let beforeFood=initial(story);
for(const t of core.slice(0,core.indexOf(restriction)))beforeFood=advance(t,beforeFood,{kind:'correct',resolved:true});
assert(beforeFood);
for(const kind of ['correct','supported']){
 assert.equal(advance(restriction,beforeFood,{kind,resolved:true}),null);
 const unknown=advance(restriction,beforeFood,{kind:'restriction_unknown',resolved:true});
 eq(unknown.world.foodRestriction.value,'Состав неизвестен, заказ не сделан');
 assert.equal(advance(replacement,unknown,{kind,resolved:true}),null);
 const known=advance(restriction,beforeFood,{kind,resolved:true,restrictionConfirmed:true});
 assert.equal(advance(replacement,known,{kind,resolved:true}),null);
 const replaced=advance(replacement,unknown,{kind,resolved:true,replacementConfirmed:true});
 assert(replaced&&replaced.world.foodReplacement);
 assert(advance(bill,replaced,{kind,resolved:true}));
 const canceled=advance(replacement,unknown,{kind:'safe_cancel',resolved:true});
 assert.equal(advance(bill,canceled,{kind,resolved:true}),null);
 assert(advance(bill,canceled,{kind:'skip_bill',resolved:true}));
 eq(canceled.evidence,[]);
}
checks.push('A09 F05 unknown composition blocks unconfirmed replacement in both independent and supported routes; only confirmed alternative or cancellation can proceed');
const negative=[];
function reject(name,mutate){const copy=structuredClone(story);mutate(copy);assert.throws(()=>validate(copy));negative.push(name);}
reject('missing source step',s=>s.chapters[0].episodes[0].steps.pop());
reject('new episode',s=>s.chapters[0].episodes.push(structuredClone(s.chapters[0].episodes[0])));
reject('future story prerequisite',s=>s.chapters[0].episodes[0].steps[0].requires.push('mainStoryComplete'));
reject('reused state result',s=>s.chapters[0].episodes[0].steps[1].result.key=s.chapters[0].episodes[0].steps[0].result.key);
reject('lost lexical target',s=>s.chapters[0].episodes[0].learning.lexical.pop());
reject('invented reference',s=>s.chapters[0].episodes[0].learning.grammar[0].anchorRefs.push({path:'FAKE'}));
reject('fake learning evidence',s=>s.chapters[0].episodes[0].learning.grammar[0].credit='independent');
reject('B1 forced',s=>s.chapters[16].next='CH17');
reject('assessment as story barrier',s=>s.chapters[16].assessment.anchors[0].storyRequired=true);
reject('removed food cancellation',s=>delete s.chapters[13].episodes[0].steps[2].branches.priorCancellation);
reject('lost exit',s=>s.exitPolicy.ids.pop());
function rejectContext(name,mutate){const copy=structuredClone(links);mutate(copy);assert.throws(()=>validateContextLinks(story,copy));negative.push(name);}
rejectContext('lost contextual lexical target',m=>m.groups[0].targets.pop());
rejectContext('duplicated contextual grammar target',m=>m.grammarGroups[0].targets.push(structuredClone(m.grammarGroups[0].targets[0])));
rejectContext('wrong lexical sense',m=>m.groups[0].targets[0].meaningRu='wrong meaning');
rejectContext('invented contextual situation',m=>m.groups[0].step='FAKE');
rejectContext('context earlier than exact introduction',m=>{const g=m.grammarGroups.at(-1);g.episode='CH00-E1';g.step='S-TKT-01';});
rejectContext('B1 context made core',m=>{const g=m.grammarGroups.at(-1);g.episode='CH16-E3';g.step='S-IND-05';});
rejectContext('changed source grammar channels',m=>m.grammarGroups[0].targets[0].channels=['fake']);
rejectContext('false context credit',m=>m.groups[0].targets[0].credit='independent');
console.log(JSON.stringify({version:'0.46',scope:'educational_story_map_integration_only',...report,contextLinks,assessmentRoute,coreSituations:core.length,optionalSituations:steps.length-core.length,checks,negative,remainingUnmappedStorySituations:0,remainingUnmappedEpisodes:0,remainingUnmappedChapters:0,independentEvidenceGenerated:0,stageAccepted:false},null,2));
