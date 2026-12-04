import fs from 'node:fs';
const names=["04_COMPONENT_CONTRACT_V2.json","04_COMMUNICATIVE_MAP.json","04_SITUATION_PORTFOLIO.json","01_OUTCOME_CONTRACT.json","03_LEXICAL_MAP.json","03_MICRO_LEXICAL_BINDINGS.json"];
const [d,c,s,o,l,b]=names.map(n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8')));
function validate(d,c,s,o,l,b){
 const R={R:0,A1:1,A2:2,B1:3},L=new Map(l.entries.map(x=>[x.id,x])),B=new Map(b.bindings.map(x=>[x.grammarMicroId,x])),S=new Map(d.skills.map(x=>[x.id,x])),T=new Map(d.tasks.map(x=>[x.id,x])),O=new Map(d.outcomes.map(x=>[x.outcomeId,x])),row=[...d.skills,...d.tasks];
 const eq=(x,y)=>JSON.stringify([...x].sort())===JSON.stringify([...y].sort()),uniq=x=>new Set(x).size===x.length;
 return {
 skills53:d.skills.length===53&&uniq(d.skills.map(x=>x.id))&&eq([...S.keys()],c.skills.map(x=>x.id)),
 situations128:d.tasks.length===128&&uniq(d.tasks.map(x=>x.id))&&eq([...T.keys()],s.tasks.map(x=>x.id)),
 outcomes34:d.outcomes.length===34&&uniq(d.outcomes.map(x=>x.outcomeId))&&eq([...O.keys()],o.outcomes.map(x=>x.id)),
 candidateBands: d.tasks.every(x=>x.band===s.tasks.find(z=>z.id===x.id)?.band),
 skillBands:d.skills.every(x=>x.band===c.skills.find(z=>z.id===x.id)?.band),
 validSkillLinks:d.tasks.every(x=>x.skillIds.length&&x.skillIds.every(id=>S.has(id))),
 priorSkillsExist:d.skills.every(x=>x.priorSkills.every(id=>S.has(id))),
 outcomeSkillLinks:d.outcomes.every(x=>x.skillIds.length&&uniq(x.skillIds)&&x.skillIds.every(id=>S.has(id))),
 outcomeSituationLinks:d.outcomes.every(x=>x.situationIds.length&&uniq(x.situationIds)&&x.situationIds.every(id=>T.has(id))),
 reciprocalOutcomeSkills:d.skills.every(x=>x.outcomeIds.length&&eq(x.outcomeIds,d.outcomes.filter(y=>y.skillIds.includes(x.id)).map(y=>y.outcomeId))),
 reciprocalOutcomeSituations:d.tasks.every(x=>x.outcomeIds.length&&eq(x.outcomeIds,d.outcomes.filter(y=>y.situationIds.includes(x.id)).map(y=>y.outcomeId))),
 outcomeSlotsPreserved:d.outcomes.every(x=>eq(x.criticalSlots,o.outcomes.find(y=>y.id===x.outcomeId).criticalSlots)),
 allRowsHaveComponents:row.every(x=>x.targetComponents.length||(x.fixedLexicalComponents||[]).length),
 microIdsExist:row.every(x=>x.targetComponents.every(z=>B.has(z.microId))),
 microBands:row.every(x=>x.targetComponents.every(z=>B.has(z.microId)&&R[B.get(z.microId).band]<=R[x.band])),
 microModelBindingsPreserved:row.every(x=>x.targetComponents.every(z=>B.has(z.microId)&&z.model===B.get(z.microId).exampleText&&z.transferModel===B.get(z.microId).transferText&&eq(z.modelLexicalIds,B.get(z.microId).lexicalIds))),
 modelLexicalIdsExist:row.every(x=>x.targetComponents.every(z=>z.modelLexicalIds.every(id=>L.has(id)))),
 modelLexicalBands:row.every(x=>x.targetComponents.every(z=>z.modelLexicalIds.every(id=>L.has(id)&&R[L.get(id).band]<=R[x.band]))),
 topicIdsExist:d.tasks.every(x=>x.topicLexicalIds.every(id=>L.has(id))),
 topicBands:d.tasks.every(x=>x.topicLexicalIds.every(id=>L.has(id)&&R[L.get(id).band]<=R[x.band])),
 topicMetadataConsistent:d.tasks.every(x=>eq(x.topicLexicalIds,x.topicLexicon.map(z=>z.id))&&x.topicLexicon.every(z=>L.get(z.id)?.expression===z.expression&&L.get(z.id)?.meaningRu===z.meaningRu)),
 fixedLexicalBands:row.every(x=>(x.fixedLexicalComponents||[]).every(z=>L.has(z.id)&&R[L.get(z.id).band]<=R[x.band])),
 supportedLaterExplicit:row.every(x=>(x.supportedLexicalItems||[]).every(z=>L.has(z.id)&&typeof z.support==="string"&&z.support.includes("H4"))),
 skillCriticalSlots:d.skills.every(x=>x.criticalSlots.length&&uniq(x.criticalSlots)),
 situationCriticalSlots:d.tasks.every(x=>x.criticalSlots.length&&uniq(x.criticalSlots)&&eq(x.criticalSlots,x.slotAcceptance.map(z=>z.id))),
 situationSuccessTransfer:d.tasks.every(x=>x.success&&x.transfer&&x.assessment.alternativesRequireAudit),
 exitsFive:d.exits.length===5&&uniq(d.exits.map(x=>x.id))&&eq(d.exits.map(x=>x.id),c.mandatoryExitScenarios.map(x=>x.id)),
 exitSlotsMatchOutcome:d.exits.every(x=>O.has(x.outcomeId)&&eq(x.critical,O.get(x.outcomeId).criticalSlots)&&eq(x.critical,c.mandatoryExitScenarios.find(z=>z.id===x.id).critical)),
 taxiPayment:d.exits.find(x=>x.id==="EXIT-TAXI")?.critical.includes("payment")===true&&c.mandatoryExitScenarios.find(x=>x.id==="EXIT-TAXI")?.critical.includes("payment")===true,
 c050NoEmbedded:S.get("C050").targetComponents.every(z=>z.microId!=="G81.embedded"&&R[B.get(z.microId).band]<=R.A2)&&c.skills.find(x=>x.id==="C050").model==="Excuse me. Where is the hotel?",
 noIndependentReady:d.validation.independentReady===0&&d.validation.releaseReady===false&&d.tasks.every(x=>x.status==="candidate_component_contract_not_executable"),
 legacyPoolMarkedNonNormative:c.legacyPolicy.includes("compatibility metadata only")&&s.gatePolicy.includes("not normative prerequisites")
 };
}
function regression(d,c,s,o,l,b){const clone=x=>JSON.parse(JSON.stringify(x));let q=clone(d);q.tasks[0].targetComponents[0].microId="NONEXISTENT";const missingMicro=!validate(q,c,s,o,l,b).microIdsExist;q=clone(d);q.tasks[0].topicLexicalIds.push("L-B01-005");const futureLexical=!validate(q,c,s,o,l,b).topicBands;q=clone(d);q.exits.find(x=>x.id==="EXIT-TAXI").critical=q.exits.find(x=>x.id==="EXIT-TAXI").critical.filter(x=>x!=="payment");const missingPayment=!validate(q,c,s,o,l,b).taxiPayment;q=clone(d);q.skills.find(x=>x.id==="C050").targetComponents[0].microId="G81.embedded";const futureMicro=!validate(q,c,s,o,l,b).microBands&&!validate(q,c,s,o,l,b).c050NoEmbedded;q=clone(d);q.tasks[0].outcomeIds=[];const orphanSituation=!validate(q,c,s,o,l,b).reciprocalOutcomeSituations;q=clone(d);q.tasks[0].slotAcceptance=[];const missingSlot=!validate(q,c,s,o,l,b).situationCriticalSlots;return {missingMicro,futureLexical,missingPayment,futureMicro,orphanSituation,missingSlot};}
const checks=validate(d,c,s,o,l,b),reg=regression(d,c,s,o,l,b);console.log(JSON.stringify({checks,regression:reg},null,2));if([...Object.values(checks),...Object.values(reg)].some(x=>!x))process.exitCode=1;
