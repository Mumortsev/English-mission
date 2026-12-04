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
checks.exitOutcomeParity=spec.exits.every(x=>{const y=spec.outcomes.find(o=>o.id===x.outcomeId);return y&&eq(x.requirements,y.requirements)&&eq(x.actionSlots??[],y.actionSlots??[])&&eq(x.criticalSlots,y.criticalSlots)&&eq(x.requiredModalities,y.requiredModalities)});
checks.outcomeSourceParity=spec.outcomes.every(x=>{const y=o.outcomes.find(z=>z.id===x.id);return y&&x.band===y.band&&x.scope===y.scope&&x.goal===y.goal&&x.sourcePath===x.id&&x.credit===(["training_only","guided_baseline"].includes(y.scope)?"baseline_only":"independent")&&(x.actionSlots??[]).every(z=>x.criticalSlots.includes(z))});
checks.diagnosticSourceParity=spec.diagnostics.every((x,i)=>{const y=o.diagnostics[i];return y&&Object.entries(y).every(([k,v])=>eq(x[k],v))&&x.order===i+1&&x.maxTasks===spec.thresholds.maxDiagnosticPerAxis&&x.target.every(id=>spec.outcomes.some(z=>z.id===id))});
checks.microSourceParity=spec.microProfiles.every(x=>{const y=ms.find(z=>z.id===x.id);return y&&x.band===y.band&&x.mode===y.mode&&x.requiredForCore===y.requiredForCore&&eq(x.recommendedBefore,y.recommendedBefore)&&x.supportOnly===(y.scope==="supported_reception"&&y.requiredSupport===true)});
checks.lexicalSourceParity=spec.lexicalProfiles.every(x=>{const y=l.entries.find(z=>z.id===x.id);const alias=spec.aliases.find(z=>z.alias===x.id);return y&&x.band===y.band&&x.group===y.group&&x.key===(alias?.canonical??x.id)&&eq(x.channels,x.targetMode==="recognition"?["R","L"]:["R","L","S","W"])});
checks.skillOralSourceParity=spec.skills.every(x=>{const y=oral.skills.find(z=>z.id===x.id),z=e.skills.find(z=>z.id===x.id);return y&&z&&x.band===y.band&&x.band===z.band&&eq(x.priorSkills,y.priorSkills)&&eq(x.priorSkills,z.priorSkills)&&eq(x.oralRefs,y.components)});
const phon=read('05_PHONOLOGY_MAP.json');checks.phonologyTraceability=phon.targets.length===spec.phonologyPolicy.targets&&phon.targets.every(x=>x.examples.every(y=>spec.lexicalProfiles.some(z=>z.id===y.lexicalId&&z.forms.includes(y.form))))&&[...oral.outcomes,...oral.situations,...oral.skillProbes].every(x=>x.variants.every(v=>v.pronunciation.every(p=>p.targetIds.every(id=>phon.targets.some(t=>t.id===id)))));
const tests=runTests(spec,makeModel,DAY), report={checks,tests,passed:[...Object.values(checks),...Object.values(tests)].every(Boolean),counts:{structural:Object.keys(checks).length,behavioral:Object.keys(tests).length},externalValidation:false};
console.log(JSON.stringify(report,null,2));if(!report.passed)process.exitCode=1;
