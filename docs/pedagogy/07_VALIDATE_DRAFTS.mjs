import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
function checkDrafts(c,m,a,p,o,d){
 const checks=[];function check(id,ok){if(!ok)throw Error(id);checks.push(id)}
 const missing=a.outcomes.filter(x=>x.credit==="independent"&&x.fullCandidates===0).map(x=>x.id);
 const rows=o.cases, probes=d.axes.flatMap(x=>x.probes), ids=[...rows,...probes,...d.phonology].map(x=>x.id);
 check("25_missing_outcomes_75_drafts",missing.length===25&&rows.length===75&&missing.every(id=>rows.filter(x=>x.outcomeId===id).length===3));
 check("no_baseline_or_unknown_outcome",rows.every(x=>missing.includes(x.outcomeId)));
 check("unique_item_ids",new Set(ids).size===ids.length);
 check("unique_fact_ids",new Set([...rows,...probes].map(x=>x.factId)).size===rows.length+probes.length);
 check("three_distinct_contexts_per_outcome",missing.every(id=>new Set(rows.filter(x=>x.outcomeId===id).map(x=>x.contextId)).size===3&&new Set(rows.filter(x=>x.outcomeId===id).map(x=>x.context)).size===3));
 check("chapter_matches_07",rows.every(x=>m.outcomes.find(y=>y.id===x.outcomeId)?.chapter===x.chapter));
 check("exact_required_pairs",rows.every(x=>{const t=c.outcomes.find(y=>y.id===x.outcomeId);const expected=Object.entries(t.requirements).flatMap(([k,v])=>v.map(s=>k+":"+s)).sort();const actual=x.observations.map(y=>y.modality+":"+y.slot).sort();return JSON.stringify(expected)===JSON.stringify(actual)}));
 check("critical_slots_and_repair_preserved",rows.every(x=>{const t=c.outcomes.find(y=>y.id===x.outcomeId);return JSON.stringify(x.criticalSlots)===JSON.stringify(t.criticalSlots)&&x.repairRequired===t.requiresRepair}));
 check("concrete_nonempty_roles_stimuli_keys",rows.every(x=>[x.role,x.stimulus,x.deliveryRule,...x.observations.map(y=>y.expectedMeaning)].every(z=>typeof z==="string"&&z.trim().length>0)));
 check("eight_diagnostic_axes_24_probes",d.axes.length===c.diagnostics.length&&probes.length===24&&c.diagnostics.every(x=>d.axes.filter(y=>y.axisId===x.id&&y.probes.length<=x.maxTasks&&y.order===x.order&&y.prerequisite===x.prerequisite&&JSON.stringify(y.target)===JSON.stringify(x.target)).length===1));
 check("diagnostics_baseline_only",probes.every(x=>x.credit==="baseline_only"&&x.prompt&&x.stimulus&&x.hiddenKey));
 check("fifteen_exact_phonology_targets",d.phonology.length===p.targets.length&&p.targets.every(x=>d.phonology.filter(y=>y.targetId===x.id&&y.band===x.band&&JSON.stringify(y.sourceExamples)===JSON.stringify(x.examples)).length===1));
 check("phonology_blind_keys_no_credit",d.phonology.every(x=>x.blindListenerKey&&x.prompt&&x.credit==="none_pending_calibration_and_dependencies"));
 check("no_draft_approved",[...rows,...probes,...d.phonology].every(x=>x.authorValidated===false));
 check("official_gate_remains_closed",a.stageAccepted===false&&a.counts.approvedFullContracts===0);
 return {status:"draft_structure_only",passed:checks.length,total:checks.length,checks,scenarioDrafts:rows.length,scenarioFamilies:missing.length,observations:rows.reduce((n,x)=>n+x.observations.length,0),diagnosticDrafts:probes.length,phonologyDrafts:d.phonology.length,approvedIndependentTasks:0,stageAccepted:false};
}
const inputs=["06_ADAPTIVE_CONTRACT.json","07_CAMPAIGN_MAP.json","07_ACCEPTANCE_AUDIT.json","05_PHONOLOGY_MAP.json","07_OUTCOME_SCENARIO_DRAFTS.json","07_DIAGNOSTIC_PHONOLOGY_DRAFTS.json"].map(p=>JSON.parse(fs.readFileSync(path.join(dir,p),'utf8')));
const report=checkDrafts(...inputs);
const negative=[];
for(const [id,mutate] of [["missing_pair",a=>a[4].cases[0].observations.pop()],["duplicate_id",a=>a[4].cases[1].id=a[4].cases[0].id],["unearned_approval",a=>a[4].cases[0].authorValidated=true],["diagnostic_mastery",a=>a[5].axes[0].probes[0].credit="independent"],["missing_phonology",a=>a[5].phonology.pop()]]){const copy=JSON.parse(JSON.stringify(inputs));mutate(copy);let rejected=false;try{checkDrafts(...copy)}catch{rejected=true}if(!rejected)throw Error(id);negative.push(id)}
report.negativeChecks=negative;
const output=JSON.stringify(report,null,2)+'\n';
if(process.argv.includes('--write'))fs.writeFileSync(path.join(dir,'07_DRAFT_VALIDATION.json'),output);else if(fs.readFileSync(path.join(dir,'07_DRAFT_VALIDATION.json'),'utf8')!==output)throw Error('draft validation stale');
console.log(report.passed+'/'+report.total+' draft structural checks; '+negative.length+' negative checks; no independent approval');
