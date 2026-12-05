// Stage 07 current inventory audit; does not replace strict acceptance gate.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
const files=["07_OUTCOME_EVENT_CONTRACTS_V2.json","07_SKILL_COMPONENT_CONTEXT_BANK.json","06_ADAPTIVE_CONTRACT.json","07_CAMPAIGN_MAP.json","07_LEXICAL_HEADWORD_COVERAGE_INDEX.json","07_ACCEPTANCE_AUDIT.json","07_GRAMMAR_READINESS_AUDIT.json","07_FORM_CHANNEL_SOURCE_TRACE.json"];
const d=Object.fromEntries(files.map(p=>[p,JSON.parse(fs.readFileSync(path.join(dir,p),'utf8'))]));
function audit(d){
 const [o,c,a,m,l,h,g,f]=["07_OUTCOME_EVENT_CONTRACTS_V2.json","07_SKILL_COMPONENT_CONTEXT_BANK.json","06_ADAPTIVE_CONTRACT.json","07_CAMPAIGN_MAP.json","07_LEXICAL_HEADWORD_COVERAGE_INDEX.json","07_ACCEPTANCE_AUDIT.json","07_GRAMMAR_READINESS_AUDIT.json","07_FORM_CHANNEL_SOURCE_TRACE.json"].map(p=>d[p]);
 const checks=[],check=(id,v)=>{checks.push({id,passed:!!v});if(!v)throw Error(id)},set=x=>[...new Set(x)].sort().join("|"),unique=x=>new Set(x).size===x.length;
 const independent=a.outcomes.filter(x=>x.credit==="independent"),oc=o.cases,cc=c.groups.flatMap(x=>x.cases),ev=oc.flatMap(x=>x.events),old=h.outcomes.filter(x=>x.fullCandidates>0),mic=new Set(m.micro.map(x=>x.id)),lex=new Set(m.lexical.map(x=>x.key)),expectedComponents=a.skills.flatMap(x=>x.components.map(y=>`${x.id}:${y.slot}`));
 check("outcome_families_exact",set([...old.map(x=>x.id),...oc.map(x=>x.outcomeId)])===set(independent.map(x=>x.id))&&old.every(x=>!oc.some(y=>y.outcomeId===x.id)));
 check("three_new_contexts_per_family",new Set(oc.map(x=>x.outcomeId)).size===25&&oc.length===75&&[...new Set(oc.map(x=>x.outcomeId))].every(id=>oc.filter(x=>x.outcomeId===id).length===3));
 check("unique_outcome_ids",unique(oc.map(x=>x.id))&&unique(oc.map(x=>x.contextId))&&unique(oc.map(x=>x.factId))&&unique(ev.map(x=>x.eventId)));
 check("outcome_required_pairs",oc.every(x=>{const t=a.outcomes.find(y=>y.id===x.outcomeId);return t?.credit==="independent"&&set(x.requiredPairs)===set(Object.entries(t.requirements).flatMap(([k,v])=>v.map(s=>`${k}:${s}`)))&&set(x.requiredPairs)===set(x.events.flatMap(e=>e.evaluatorOnly.observations.map(v=>`${v.modality}:${v.slot}`)))&&set(x.criticalSlots)===set(t.criticalSlots)}));
 check("ordered_events_and_response_links",oc.every(x=>x.events.every((e,i)=>e.index===i&&(!e.mode.startsWith("I-")||(Number.isInteger(e.execution.responseTo)&&e.execution.responseTo<i&&["I-oral","I-text"].includes(e.mode)&& (e.mode==="I-oral"?["L","npc_audio"]:["R","npc_text"]).includes(x.events[e.execution.responseTo].mode))))));
 check("event_modalities",ev.every(e=>[...a.modalities,"npc_audio","npc_text","ui_reading","learner_speech"].includes(e.mode)&&e.evaluatorOnly.observations.every(v=>v.modality===e.mode)));
 check("no_productive_model_in_visible_fields",ev.filter(e=>["S","W","I-oral","I-text","P","learner_speech"].includes(e.mode)).every(e=>!e.visible.reading&&!e.visible.audioScript&&!e.visible.englishAnswer&&!e.visible.model));
 check("masked_input_and_phonology",ev.every(e=>!e.execution.maskLastFact||!e.visible.audioScript)&&ev.filter(e=>e.mode==="P").every(e=>e.execution.blind));
 check("outcome_candidate_dependencies_exist",ev.every(e=>e.readiness.microIds.every(x=>mic.has(x))&&e.readiness.lexicalBindings.every(x=>x.generator||lex.has(x.key))));
 check("outcome_no_false_approval",o.stageAccepted===false&&oc.every(x=>!x.review.approved&&x.registryStatus==="not_registered"&&x.events.every(e=>!e.approval)));
 check("component_inventory",expectedComponents.length===113&&c.groups.length===113&&set(c.groups.map(x=>`${x.skillId}:${x.slot}`))===set(expectedComponents)&&unique(c.groups.map(x=>`${x.skillId}:${x.slot}`)));
 check("component_samples",cc.length===339&&c.groups.every(x=>x.cases.length===3&&x.cases.every(y=>y.modality===x.modality)&&x.cases.filter(y=>y.execution.sample==="independent_candidate").length===2&&x.cases.filter(y=>y.execution.sample==="delayed_candidate"&&y.execution.minimumHoursAfterIndependent>=24).length===1));
 check("component_identity",unique(cc.map(x=>x.id))&&unique(cc.map(x=>x.contextId))&&unique(cc.map(x=>x.factId)));
 check("component_channel_separation",cc.every(x=>!x.visible.englishAnswer&&(x.modality!=="R"||!x.visible.audioScript)&&(x.modality!=="L"||!x.visible.reading)&&x.execution.noAutomaticOtherModalityCredit));
 check("component_candidate_dependencies_exist",cc.every(x=>x.readiness.candidateMicroIds.every(y=>mic.has(y))&&[...x.readiness.stimulusBindings,...x.readiness.answerBindings].every(y=>y.generator||lex.has(y.key))));
 check("component_no_false_approval",c.stageAccepted===false&&cc.every(x=>!x.approved&&!x.credit&&!!x.readiness.hold));
 check("lexical_headword_coverage",l.rows.length===997&&unique(l.rows.map(x=>x.key))&&set(l.rows.map(x=>x.key))===set(m.lexical.map(x=>x.key))&&l.rows.every(x=>x.contextIds.length===3&&x.factGroups.length===3&&!x.approved));
 check("lexical_channel_inventory",l.rows.reduce((s,x)=>s+x.channels.length,0)===3886&&l.counts.channelCueReferences===11658&&f.counts.positions===7364&&f.counts.forms===1868);
 check("grammar_inventory",g.counts.microtargets===354&&g.counts.coreAndOptionalChannelObligations===729&&g.counts.supportChannelObligations===2&&g.counts.rows===2193);
 check("historical_gate_not_replaced",h.stageAccepted===false&&g.stageAccepted===false&&f.stageAccepted===false&&l.stageAccepted===false);
 return {version:"0.15",status:"candidate_inventory_complete_not_accepted",counts:{lexicalKeys:l.rows.length,lexicalContextCues:l.counts.contextCues,headwordChannels:l.counts.headwordChannels,grammarRows:g.counts.rows,grammarLaterRows:g.counts.selectedLaterRows,grammarRepeatedSurfaceRows:g.counts.sourceRowsWithRepeatedSurfaceWithinChannel,lexicalFormChannelPositions:f.counts.positions,lexicalScopeUnresolved:f.counts.positionsByStatus.form_channel_scope_unresolved,skillComponents:c.groups.length,componentCases:cc.length,componentLaterCases:c.groups.flatMap(x=>x.cases.filter(y=>y.readiness.notBeforeChapter>x.chapter)).length,outcomeFamilies:independent.length,outcomeCandidateRuns:old.reduce((s,x)=>s+x.fullCandidates,0)+oc.length,newOutcomeEvents:ev.length,newOutcomeRequiredPairs:oc.reduce((s,x)=>s+x.requiredPairs.length,0),outcomeCasesWithReferenceRepeats:o.counts.referenceRepeatCases,approvedIndependentContracts:0,diagnosticAxes:a.diagnostics.length,phonologyTargets:m.phonology.length},checks,blockers:[{id:"B07-01",status:"open",reason:"Exact surface dependencies, fresh facts, semantic alternatives, and 151 later grammar candidates require review."},{id:"B07-02",status:"open",reason:"2991 headword cues are not executable independent tasks; 2947 form-channel scope decisions remain unresolved."},{id:"B07-03",status:"open",reason:"339 component candidates require semantic review, exact modality selection and 129 later-candidate dispositions."},{id:"B07-04",status:"open",reason:"All 32 independent outcome families have candidates; exact dependencies, fresh facts, alternatives and actual behavior remain unapproved."},{id:"B07-05",status:"open",reason:"Diagnostic and phonology probes require route-specific authoring and review."},{id:"B07-06",status:"open",reason:"No new case registry activation or actual adaptive replay acceptance."},{id:"B07-07",status:"open",reason:"Structural checks do not substitute for final independent semantic and pedagogical acceptance."}],stageAccepted:false};
}
let report=audit(d);const negative=[];
const expectedRejections={missing_outcome:"three_new_contexts_per_family",incorrect_slot:"outcome_required_pairs",leaked_answer:"no_productive_model_in_visible_fields",missing_component:"component_inventory",wrong_component_mode:"component_samples",early_retention:"component_samples",false_approval:"outcome_no_false_approval",missing_lexical_key:"lexical_headword_coverage"};
function mutate(name,fn){const x=JSON.parse(JSON.stringify(d));fn(x);let rejection;try{audit(x)}catch(e){rejection=e.message}if(rejection!==expectedRejections[name])throw Error("unexpected mutation result: "+name+" expected "+expectedRejections[name]+" got "+rejection);negative.push({id:name,rejectedBy:rejection})}
mutate("missing_outcome",x=>x[files[0]].cases.pop());
mutate("incorrect_slot",x=>x[files[0]].cases[0].events[0].evaluatorOnly.observations[0].slot="wrong");
mutate("leaked_answer",x=>x[files[0]].cases[0].events[0].visible.model="answer");
mutate("missing_component",x=>x[files[1]].groups.pop());
mutate("wrong_component_mode",x=>x[files[1]].groups[0].cases[0].modality="L");
mutate("early_retention",x=>x[files[1]].groups[0].cases[2].execution.minimumHoursAfterIndependent=1);
mutate("false_approval",x=>x[files[0]].cases[0].review.approved=true);
mutate("missing_lexical_key",x=>x[files[4]].rows.pop());
report.negativeChecks=negative;
const snapshot=path.join(dir,"07_CURRENT_INVENTORY_AUDIT.json");
const output=JSON.stringify(report,null,2)+"\n";
if(process.argv.includes("--write"))fs.writeFileSync(snapshot,output);
else if(JSON.stringify(JSON.parse(fs.readFileSync(snapshot,"utf8")))!==JSON.stringify(report))throw Error("07 current inventory audit stale");
console.log(output);
// The immutable v0.15 inventory above is historical. Evaluate the current author-design
// state against the original seven blockers, without mistaking synthetic tests for pilot evidence.
const parse=n=>JSON.parse(fs.readFileSync(path.join(dir,n),'utf8'));
const verify=n=>JSON.parse(execFileSync(process.execPath,[path.join(dir,n)],{encoding:'utf8'}));
const bank=parse('07_REFERENCE_OUTCOME_BANK.json'),source=parse('07_OVERLAY_CANDIDATES.json');
const outcomeTest=verify('07_VALIDATE_REFERENCE_OUTCOMES.mjs');
const diagnosticTest=verify('07_VALIDATE_DIAGNOSTIC_CONTRACTS.mjs');
const overlayTest=verify('07_VALIDATE_OVERLAY_REFERENCE_REGISTRY.mjs');
const phonologyTest=verify('07_VALIDATE_PHONOLOGY_REFERENCE.mjs');
const componentTest=verify('07_VALIDATE_COMPONENT_REFERENCE.mjs');
const pluralScope=verify('07_VALIDATE_PLURAL_SCOPE.mjs');
const nonPluralScope=verify('07_VALIDATE_NONPLURAL_SCOPE.mjs');
const lateGrammarPlacement=verify('07_VALIDATE_LATE_GRAMMAR_PLACEMENT.mjs');
const grammarReference=verify('07_VALIDATE_GRAMMAR_REFERENCE.mjs');
const foundationReference=verify('07_VALIDATE_CH00_REFERENCE.mjs');
const priorityLexical=verify('07_VALIDATE_PRIORITY_LEXICAL_REFERENCE.mjs');
const storyIntegration=verify('07_VALIDATE_STORY_INTEGRATION.mjs');
const auxiliaryReference=verify('07_VALIDATE_AUXILIARY_REFERENCE.mjs');
const irregularReference=verify('07_VALIDATE_IRREGULAR_FORM_REFERENCE.mjs');
const copulaReference=verify('07_VALIDATE_COPULA_REFERENCE.mjs');
const contextualVerbReference=verify('07_VALIDATE_CONTEXTUAL_VERB_REFERENCE.mjs');
const contextualVariantReference=verify('07_VALIDATE_CONTEXTUAL_VARIANT_REFERENCE.mjs');
const contextualRemainingReference=verify('07_VALIDATE_CONTEXTUAL_REMAINING_REFERENCE.mjs');
const contextualFinalReference=verify('07_VALIDATE_CONTEXTUAL_FINAL_REFERENCE.mjs');
const equivalentDependencies=verify('07_VALIDATE_EQUIVALENT_DEPENDENCY_REFERENCE.mjs');
const crossCatalogAudit=verify('07_VALIDATE_CROSS_CATALOG_ACCEPTANCE.mjs');

const pluralReference=verify('07_VALIDATE_PLURALS.mjs');
const sourceCampaign=d['07_CAMPAIGN_MAP.json'],headwordIndex=d['07_LEXICAL_HEADWORD_COVERAGE_INDEX.json'],formDraft=parse('07_LEXICAL_FORM_READINESS_DRAFT.json');
function exactCoverage(label,required,reviewed){
 const key=x=>JSON.stringify(x),need=new Set(required.map(key)),seen=new Set(reviewed.map(key));
 if(need.size!==required.length||seen.size!==reviewed.length||[...seen].some(x=>!need.has(x)))throw Error(label+' duplicate or out-of-scope reviewed identity');
 return {required:need.size,reviewed:seen.size,remaining:need.size-seen.size};
}
const grammarCoverage=exactCoverage('B07-01',sourceCampaign.micro.filter(x=>x.scope!=='support_only').flatMap(x=>x.channels.map(ch=>[x.id,ch])),[...foundationReference.reviewedGrammarObligationIds,...grammarReference.reviewedObligationIds]);
const headwordCoverage=exactCoverage('B07-02 headword',headwordIndex.rows.flatMap(x=>x.channels.map(ch=>[x.key,ch,x.headword])),[...foundationReference.reviewedHeadwordObligationIds,...priorityLexical.reviewedObligationIds]);
const canonicalSenseCoverage=exactCoverage('B07-02 canonical sense',headwordIndex.rows.flatMap(x=>x.channels.map(ch=>[x.key,ch,x.headword])),[...foundationReference.reviewedHeadwordObligationIds,...priorityLexical.reviewedObligationIds,...auxiliaryReference.reviewedCanonicalSenseIds]);
const pluralCoverage=exactCoverage('B07-02 plural',formDraft.entries.flatMap(e=>e.forms.filter(f=>f.numberTask).flatMap(f=>f.numberTask.channels.map(ch=>[e.key,ch,f.form]))),pluralReference.reviewedObligationIds);
if(grammarCoverage.required!==729||headwordCoverage.required!==3886||pluralCoverage.required!==1144||grammarCoverage.reviewed!==grammarReference.grammarObligations+foundationReference.reviewedGrammarObligationIds.length||headwordCoverage.reviewed!==priorityLexical.headwordObligations+foundationReference.reviewedHeadwordObligationIds.length||pluralCoverage.reviewed!==pluralReference.reviewedPluralObligations||pluralCoverage.remaining!==pluralReference.remainingPluralObligations)throw Error('live acceptance coverage mismatch');

const componentComplete=componentTest.complete===true&&componentTest.sourceLateCasesResolved===report.counts.componentLaterCases&&componentTest.checks.includes('every source case respects the original readiness lower bound and existing route')&&componentTest.reviewedComponents===113&&componentTest.totalComponents===113&&componentTest.reviewedCases===339&&componentTest.totalCases===339&&componentTest.checks.includes('all 53 skills require every original component and retained observations')&&componentTest.checks.includes('six repair cases require ordered natural repair and a verified follow-up');
const independent=d['06_ADAPTIVE_CONTRACT.json'].outcomes.filter(o=>o.credit==='independent');
const approved=independent.filter(o=>{
 const cases=bank.contracts.filter(t=>t.outcomeId===o.id);
 const required=Object.entries(o.requirements).flatMap(([k,v])=>v.map(s=>k+':'+s)).sort().join('|');
 return cases.length===3&&new Set(cases.map(t=>t.contextKey)).size===3&&new Set(cases.map(t=>t.factKey)).size===3&&cases.every(t=>
  t.authorValidated===true&&t.fresh===true&&t.exactDependenciesComplete===true&&t.registryStatus==='reference_only'&&
  t.evaluatorOnly.slots.map(x=>x.modality+':'+x.slot).sort().join('|')===required);
});
const referenceComplete=approved.length===independent.length&&independent.length===32&&bank.contracts.length===96&&
 outcomeTest.referenceFamilies===approved.length&&outcomeTest.authorReviewedReferenceContracts===bank.contracts.length&&
 outcomeTest.checks.includes('all 96 exact reference task routes and actual 06 complete grading')&&
 outcomeTest.checks.includes('actual 06 retention uses distinct context and fact at least 24h apart');
const overlayComplete=overlayTest.reviewedOverlayIds===source.tasks.length&&source.tasks.length===45&&overlayTest.referenceRegistryOnly===true&&overlayTest.checks.includes('all 45 ordered routes and branch-specific results; no full C credit')&&overlayTest.checks.includes('branch identity and future sequence concealed; no readiness-based hidden answer');
const phonologyComplete=phonologyTest.reviewedPhonologyCases===45&&phonologyTest.reviewedTargets===15&&phonologyTest.checks.includes('all 15 targets demonstrate fresh two samples and delayed 24h transfer')&&phonologyTest.checks.includes('every probe requires exact channel readiness and actual calibrated blind speech');
const diagnosticComplete=diagnosticTest.diagnostics===24&&diagnosticTest.tests.includes('24 diagnostic tasks in exact 8 axes')&&diagnosticTest.tests.includes('actual 06 replay: successful full route including D08')&&diagnosticTest.tests.includes('actual 06 replay: no audio/mic gives usable route')&&diagnosticTest.tests.includes('actual 06 replay: learner skip exits axis, no credit');
const lexicalComplete=canonicalSenseCoverage.remaining===0&&pluralCoverage.remaining===0&&nonPluralScope.remainingUnresolvedScope===0&&crossCatalogAudit.remainingContextualRolePositions===0&&crossCatalogAudit.remainingUsedContextualRolePositions===0&&crossCatalogAudit.dependencyErrors===0&&crossCatalogAudit.semanticFindings===0;
const liveBlockers=report.blockers.map(b=>b.id==='B07-01'?{...b,status:grammarCoverage.remaining===0&&lateGrammarPlacement.remainingUnscheduledLateRows===0?'closed_author_design':'open',reason:grammarCoverage.remaining===0?'All original grammar target/channel identities have reviewed reference contracts; final cross-catalog semantic acceptance remains B07-07.':'Original late grammar candidates have existing-checkpoint placement; exact surface/channel readiness, fresh facts and semantic alternatives still require independent contract acceptance.',lateGrammarRowsPlaced:lateGrammarPlacement.checkpointDispositions,lateGrammarRowsUnscheduled:lateGrammarPlacement.remainingUnscheduledLateRows,reviewedGrammarReferenceCases:grammarCoverage.reviewed*3,reviewedGrammarObligations:grammarCoverage.reviewed,requiredGrammarObligations:grammarCoverage.required,remainingGrammarObligations:grammarCoverage.remaining}:b.id==='B07-02'?{...b,status:lexicalComplete?'closed_author_design':'open',reason:lexicalComplete?'All original lexical senses, plural and contextual form/channel/role positions have explicit scope decisions and validated reference contracts; remaining cross-catalog reachability and independent semantic acceptance belong to B07-07.':'Lexical form/construction coverage or validation remains incomplete.',resolvedPluralScope:pluralScope.resolvedPluralScope,resolvedNonPluralScope:nonPluralScope.resolvedNonPluralScope,remainingUnresolvedScope:nonPluralScope.remainingUnresolvedScope,scopeHolds:nonPluralScope.holdsByReason,sourceUnresolvedScope:pluralScope.previouslyUnresolved,reviewedHeadwordObligations:headwordCoverage.reviewed,reviewedPriorityHeadwordKeys:priorityLexical.reviewedKeys,reviewedPriorityReferenceCases:priorityLexical.referenceCases,requiredHeadwordObligations:headwordCoverage.required,remainingHeadwordObligations:headwordCoverage.remaining,reviewedPluralObligations:pluralCoverage.reviewed,requiredPluralObligations:pluralCoverage.required,remainingPluralObligations:pluralCoverage.remaining,reviewedPluralReferenceCases:pluralReference.authorReviewedReferenceTasks,reviewedCanonicalSenseObligations:canonicalSenseCoverage.reviewed,requiredCanonicalSenseObligations:canonicalSenseCoverage.required,remainingCanonicalSenseObligations:canonicalSenseCoverage.remaining,reviewedAuxiliaryFiniteObligations:auxiliaryReference.reviewedFiniteObligations,reviewedAuxiliaryReferenceCases:auxiliaryReference.reviewedReferenceCases,bareBeEvidence:auxiliaryReference.bareBeEvidence,reviewedIrregularFormObligations:irregularReference.reviewedIrregularObligations,reviewedIrregularFormCases:irregularReference.reviewedReferenceCases,reviewedContextualVerbRoleObligations:contextualVerbReference.reviewedRoleObligations,reviewedContextualVerbPositions:contextualVerbReference.reviewedFormPositions,reviewedContextualVerbCases:contextualVerbReference.reviewedReferenceCases,reviewedContextualVariantObligations:contextualVariantReference.reviewedRoleObligations,reviewedContextualVariantCases:contextualVariantReference.reviewedReferenceCases,reviewedContextualRemainingRoleObligations:contextualRemainingReference.reviewedRoleObligations,reviewedContextualRemainingCases:contextualRemainingReference.reviewedReferenceCases,reviewedContextualFinalRoleObligations:contextualFinalReference.reviewedRoleObligations,reviewedContextualFinalCases:contextualFinalReference.reviewedReferenceCases,remainingContextualRolePositions:crossCatalogAudit.remainingContextualRolePositions,reviewedContextualRolePositions:crossCatalogAudit.reviewedContextualRolePositions,requiredContextualRolePositions:crossCatalogAudit.contextualRolePositions,remainingUsedContextualRolePositions:crossCatalogAudit.remainingUsedContextualRolePositions,otherContextualFormsAccepted:lexicalComplete}:b.id==='B07-03'?{...b,status:componentComplete?'closed_author_design':'open',reason:componentComplete?'All 113 original components and 339 cases have authored reference decisions and positive/negative 06 replay, exact source slots, readiness/checkpoint placement, ordered repair and delayed independent transfer. All 53 skills tested. Final cross-catalog semantic acceptance remains B07-07.':'Component reference acceptance incomplete.',reviewedComponents:componentTest.reviewedComponents,reviewedCases:componentTest.reviewedCases,sourceLateCasesResolved:componentTest.sourceLateCasesResolved,lateCasesRepositioned:componentTest.lateCasesRepositioned}:b.id==='B07-04'?{
 ...b,status:referenceComplete?'closed_author_design':'open',
 reason:referenceComplete?'All 32 independent outcomes have three author-reviewed reference contracts, exact modality/dependency checks, fresh facts and contexts, and positive/negative 06 replay. Historical candidates are not approved or used for credit. Final cross-catalog semantic acceptance stays B07-07.':'Reference outcome design remains incomplete.',
 reviewedFamilies:approved.length,requiredFamilies:independent.length,reviewedContracts:bank.contracts.length
}:b.id==='B07-05'?{...b,status:phonologyComplete&&diagnosticComplete?'closed_author_design':'open',diagnosticAxes:8,diagnosticReferenceTasks:diagnosticTest.diagnostics,reviewedPhonologyCases:phonologyTest.reviewedPhonologyCases,reviewedPhonologyTargets:phonologyTest.reviewedTargets,reason:phonologyComplete&&diagnosticComplete?'All eight baseline axes and fifteen phonology targets have reference contracts, exact readiness, current-route checkpoints, unavailable-channel and delayed-transfer tests. Production calibration remains later-stage work.':'Diagnostic/phonology design acceptance incomplete.'}:b.id==='B07-06'?{...b,status:overlayComplete?'closed_author_design':'open',reviewedReferenceOverlayIds:overlayTest.reviewedOverlayIds,sourceCandidateIds:source.tasks.length,reason:overlayComplete?'All 45 source IDs activated in a compatible stage07 project registry; ordered positive/negative 06 replay, hidden branches, readiness and same-context freshness checked. Production registry and ASR are later-stage work.':'Reference registry acceptance incomplete.'}:b.id==='B07-07'?{...b,reason:'Final cross-catalog audit: actual reachability and semantic review are separate from seeded reference fixtures; unresolved findings prevent acceptance.',crossCatalogAudit}:b);
const closed=liveBlockers.filter(b=>b.status==='closed_author_design').length;
const live={version:'0.48-live',scope:'author_design_only',exactReviewedIdentitiesChecked:true,storyMap:storyIntegration,closedBlockers:closed,totalBlockers:liveBlockers.length,remainingBlockers:liveBlockers.length-closed,blockers:liveBlockers,stageAccepted:closed===liveBlockers.length,productionSpeechVerified:false};
console.log(JSON.stringify(live,null,2));
if(process.argv.includes('--require-accepted')&&!live.stageAccepted)process.exitCode=1;
