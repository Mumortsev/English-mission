import {readFileSync} from 'node:fs';
import {makeModel, DAY} from './06_ADAPTIVE_ENGINE.mjs';
import {runTests} from './06_ADAPTIVE_TESTS.mjs';
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),'utf8'));
const spec=read('06_ADAPTIVE_CONTRACT.json'), o=read('01_OUTCOME_CONTRACT.json'), g=read('02_GRAMMAR_GRAPH.json'), a=read('A09_DESIGN_AMENDMENTS.json'), e=read('04_EVIDENCE_MATRIX_V2.json'), l=read('03_LEXICAL_MAP.json'), ms=[...read('02_MICROSKILLS_R_A1.json').micros,...read('02_MICROSKILLS_A2_B1.json').micros];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b), unique=x=>new Set(x).size===x.length;
const checks={
 outcomes:spec.outcomes.length===34&&spec.outcomes.every(x=>{const y=o.outcomes.find(z=>z.id===x.id);return y&&eq(x.criticalSlots,y.criticalSlots)&&eq(x.requiredModalities,y.modalities)&&eq(Object.keys(x.requirements).sort(),[...x.requiredModalities].sort())&&unique(Object.keys(x.requirements))&&x.criticalSlots.every(s=>[...Object.values(x.requirements).flat(),...(x.actionSlots??[])].includes(s))&&Object.values(x.requirements).flat().every(s=>x.criticalSlots.includes(s))}),
 diagnostics:eq(spec.diagnostics.map(x=>x.id),o.diagnostics.map(x=>x.id)),
 microProfiles:spec.microProfiles.length===354&&eq(spec.microProfiles.map(x=>x.id).sort(),g.microTopologicalOrder.slice().sort())&&spec.microProfiles.every(x=>{const m=ms.find(y=>y.id===x.id);return m&&eq(x.channels,m.evidenceChannels)&&eq(x.requiresAll,m.requiresAll)&&eq(x.requiresAny,m.requiresAny)}),
 lexicalProfiles:spec.lexicalProfiles.length===998&&spec.lexicalProfiles.every(x=>{const y=l.entries.find(z=>z.id===x.id);return y&&x.targetMode===y.targetMode&&eq(x.forms,[...new Set([y.expression,...y.forms])])})&&new Set(spec.lexicalProfiles.map(x=>x.key)).size===997,
 skills:spec.skills.length===53&&spec.skills.every(x=>{const y=e.skills.find(z=>z.id===x.id);return y&&eq(x.components,y.components)&&eq(x.criticalSlots,y.criticalSlots)}),
 exits:spec.exits.length===5&&spec.exits.every(x=>e.exits.some(y=>x.id===y.id&&eq(x.criticalSlots,y.criticalSlots)&&eq(x.requiredModalities,y.requiredModalities))),
 gates:eq(spec.gates,e.gates)&&spec.gates.length===10,
 overlay:eq(spec.mandatoryOverlayPaths,a.families.map(x=>x.pathId))&&eq(spec.aliases,a.lexicalAliases)&&a.families.every(f=>eq(spec.overlayCases[f.pathId].map(c=>c.id),f.cases.map(c=>c.id))),
 modalities:eq(spec.modalities,o.policy.modalities), baseline:spec.outcomes.filter(x=>x.credit==="baseline_only").length===2, optionalB1:spec.outcomes.filter(x=>x.band==="B1").every(x=>x.scope==="optional")
};
const oral=read('05_ORAL_SKILL_MAP.json'), gaps=[];
for(const o of spec.outcomes.filter(o=>o.credit==="independent"&&!["A201","A203"].includes(o.id))){
 const source=oral.outcomes.find(y=>y.id===o.id);if(!source){gaps.push([o.id,"missing_source","",""]);continue;}
 for(const v of source.variants)for(const [ch,arr] of Object.entries({L:v.listening,S:v.speaking,"I-oral":v.interaction,P:v.pronunciation}))for(const slot of o.requirements[ch]??[])if(!arr.some(z=>z.criticalSlots.includes(slot)))gaps.push([o.id,v.id,ch,slot]);
}
checks.oralTraceability=gaps.every(([id,v,ch,slot])=>spec.futureObservations.some(x=>x.outcomeId===id&&x.modality===ch&&x.slot===slot&&x.requirement))&&spec.futureObservations.every(x=>gaps.filter(([id,v,ch,slot])=>id===x.outcomeId&&ch===x.modality&&slot===x.slot).length===2);
checks.arrivalAction=eq(spec.outcomes.find(x=>x.id==="A204").actionSlots,["arrival"])&&!spec.outcomes.find(x=>x.id==="A204").requirements["I-oral"].includes("arrival");
const tests=runTests(spec,makeModel,DAY), report={checks,tests,passed:[...Object.values(checks),...Object.values(tests)].every(Boolean),counts:{structural:Object.keys(checks).length,behavioral:Object.keys(tests).length},externalValidation:false};
console.log(JSON.stringify(report,null,2));if(!report.passed)process.exitCode=1;
