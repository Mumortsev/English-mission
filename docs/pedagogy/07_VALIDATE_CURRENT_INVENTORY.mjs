// Stage 07 current inventory audit; does not replace strict acceptance gate.
import fs from 'node:fs';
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
function mutate(name,fn){const x=JSON.parse(JSON.stringify(d));fn(x);try{audit(x);throw Error("accepted mutation: "+name)}catch(e){if(e.message.startsWith("accepted mutation"))throw e;negative.push({id:name,rejectedBy:e.message})}}
mutate("missing_outcome",x=>x[files[0]].cases.pop());
mutate("incorrect_slot",x=>x[files[0]].cases[0].events[0].evaluatorOnly.observations[0].slot="wrong");
mutate("leaked_answer",x=>x[files[0]].cases[0].events[0].visible.model="answer");
mutate("missing_component",x=>x[files[1]].groups.pop());
mutate("wrong_component_mode",x=>x[files[1]].groups[0].cases[0].modality="L");
mutate("early_retention",x=>x[files[1]].groups[0].cases[2].execution.minimumHoursAfterIndependent=1);
mutate("false_approval",x=>x[files[0]].cases[0].review.approved=true);
mutate("missing_lexical_key",x=>x[files[4]].rows.pop());
report.negativeChecks=negative;
console.log(JSON.stringify(report,null,2));
if(process.argv.includes('--require-accepted')&&!report.stageAccepted)process.exitCode=1;
