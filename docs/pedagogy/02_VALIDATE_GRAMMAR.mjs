// Stage 02 reproducible project-contract checks, Node.js, no dependencies.
// node docs/pedagogy/02_VALIDATE_GRAMMAR.mjs
import { readFileSync } from 'node:fs';
const read = name => JSON.parse(readFileSync(new URL(name,import.meta.url),'utf8'));
function validate(a,b,g,c,o){
 const all=[...a.micros,...b.micros],m=new Map(all.map(x=>[x.id,x])),p=new Map(g.nodes.map(x=>[x.id,x])),om=new Map(o.outcomes.map(x=>[x.id,x])),ranks=["R","A1","A2","B1"];
 const expectedParents=[...Array.from({length:7},(_,i)=>"F"+String(i+1).padStart(2,"0")),...Array.from({length:90},(_,i)=>"G"+String(i+1).padStart(2,"0"))];
 const fields=["goal","example","error","explanation","transferPrompt","transferModel","assessmentPolicy","dependencyPolicy","requiredExampleReview","levelEvidence","contrastPolicy","transferPolicy"];
 const allPaths=c.outcomes.flatMap(x=>x.grammarCoverage.flatMap(y=>y.anyOf.map(path=>({id:x.outcomeId,band:x.band,path}))));
 const idx=new Map(g.microTopologicalOrder.map((id,i)=>[id,i]));
 const refSet=new Set(Object.keys(a.sourceRegistry));
 const modeAllowed=new Set(["R","F","P"]);
 const ready=(id,known)=>{const x=m.get(id);return !!x&&x.requiresAll.every(y=>known.has(y))&&(x.requiresAny.length===0||x.requiresAny.some(path=>path.every(y=>known.has(y))))};
 const pathReady=(component,known)=>component.anyOf.some(path=>path.every(id=>known.has(id)));
 const checks={
  parentIdsPreserved:p.size===97&&g.nodes.length===97&&expectedParents.every(id=>p.has(id)),
  microIdsUnique:m.size===all.length,
  everyParentHasMicros:g.nodes.every(n=>n.microIds.length>0&&n.microIds.length===all.filter(x=>x.parentId===n.id).length&&n.microIds.every(id=>m.get(id)?.parentId===n.id)),
  microParentIdValid:all.every(x=>p.has(x.parentId)&&x.id.startsWith(x.parentId+".")),
  legacyNotRuntime:g.nodes.every(x=>x.requiresStatus==="legacy_non_normative")&&g.milestones.every(x=>x.requiresStatus==="legacy_non_normative"),
  legacyRefsExist:g.nodes.every(x=>x.requires.every(id=>p.has(id))),
  everyMicroHasFullContent:all.every(x=>fields.every(k=>typeof x[k]==="string"&&x[k].trim().length>0)),
  allModesValid:all.every(x=>modeAllowed.has(x.mode)&&ranks.includes(x.band)),
  typedDependenciesExist:all.every(x=>[...x.requiresAll,...x.recommendedBefore,...x.requiresAny.flat()].every(id=>m.has(id))),
  noLaterDependencies:all.every(x=>[...x.requiresAll,...x.recommendedBefore,...x.requiresAny.flat()].every(id=>ranks.indexOf(m.get(id)?.band)<=ranks.indexOf(x.band))),
  topologicalOrderComplete:g.microTopologicalOrder.length===all.length&&idx.size===all.length&&all.every(x=>idx.has(x.id)),
  noCyclesTopological:all.every(x=>[...x.requiresAll,...x.requiresAny.flat()].every(id=>idx.get(id)<idx.get(x.id))),
  noSelfOrDuplicateEdges:all.every(x=>new Set(x.requiresAll).size===x.requiresAll.length&&new Set(x.recommendedBefore).size===x.recommendedBefore.length&&![...x.requiresAll,...x.recommendedBefore,...x.requiresAny.flat()].includes(x.id)),
  dependencyNotesAligned:all.every(x=>x.dependencyNotes.length===x.requiresAll.length&&x.dependencyNotes.every((n,i)=>n.id===x.requiresAll[i]&&n.rationale.length>0)&&x.recommendedBeforeNotes.length===x.recommendedBefore.length&&x.recommendedBeforeNotes.every((n,i)=>n.id===x.recommendedBefore[i]&&n.rationale.length>0)),
  sourceRegistryConsistent:JSON.stringify(a.sourceRegistry)===JSON.stringify(b.sourceRegistry),
  sourceLinksExist:all.every(x=>x.references.length>0&&x.references.every(id=>refSet.has(id))),
  allEvidenceChannelsValid:all.every(x=>x.evidenceChannels.length>0&&x.evidenceChannels.every(ch=>["R","L","W","S","I-oral","I-text"].includes(ch))),
  recognitionNotProduction:all.filter(x=>x.mode==="R").every(x=>x.evidenceChannels.every(ch=>["R","L"].includes(ch))),
  formulasNotGeneralRules:all.filter(x=>x.mode==="F").every(x=>x.assessmentPolicy.includes("not_general_rule")),
  optionalB1NeverCore:all.filter(x=>x.band==="B1").every(x=>x.scope==="optional_extension"&&x.requiredForCore===false),
  supportedReceptionNotIndependent:all.filter(x=>x.requiredSupport).every(x=>x.scope==="supported_reception"&&!x.requiredForCore&&x.assessmentPolicy.includes("no_independent_production")),
  spellingNotOral:["G16.y","G20.plural","G46.drop-e","G46.double","G54.d","G54.ied","G54.double","G49.double","G49.ier"].every(id=>JSON.stringify(m.get(id)?.evidenceChannels)==='["W"]'),
  correctedG55:p.get("G55").goal.includes("прошлое")&&p.get("G55").goal!=="get",
  allOutcomesMapped:c.outcomes.length===om.size&&new Set(c.outcomes.map(x=>x.outcomeId)).size===om.size&&c.outcomes.every(x=>om.has(x.outcomeId)),
  outcomesMatchFoundation:c.outcomes.every(x=>{const y=om.get(x.outcomeId);return y&&x.band===y.band&&x.goal===y.goal&&JSON.stringify(x.modalities)===JSON.stringify(y.modalities)&&x.exitId===y.exit}),
  pathsNonempty:c.outcomes.every(x=>x.grammarCoverage.length>0&&x.grammarCoverage.every(y=>y.component&&y.anyOf.length>0&&y.anyOf.every(path=>path.length>0&&new Set(path).size===path.length))),
  pathsUseKnownMicros:allPaths.every(x=>x.path.every(id=>m.has(id))),
  pathsNoFutureOrSupportOnly:allPaths.every(x=>x.path.every(id=>ranks.indexOf(m.get(id)?.band)<=ranks.indexOf(x.band)&&!m.get(id)?.requiredSupport)),
  allExitIdsCovered:o.policy.requiredExitIds.every(id=>c.outcomes.filter(x=>x.exitId===id&&x.band==="A2").length===1),
  allGatesCovered:c.gates.length===g.milestones.length&&new Set(c.gates.map(x=>x.id)).size===g.milestones.length&&g.milestones.every(x=>c.gates.some(y=>y.id===x.id)),
  gateReferencesValid:c.gates.every(x=>x.outcomeIds.every(id=>om.has(id)&&ranks.indexOf(om.get(id).band)<=ranks.indexOf(x.maxBand))&&x.additionalCandidateIds.every(id=>m.has(id)&&ranks.indexOf(m.get(id).band)<=ranks.indexOf(x.maxBand))),
  gateStoryFallback:c.gates.every(x=>x.storyFallback==="available_with_support_no_independent_credit"),
  pronunciationOnlyAnchors:["A110","A217"].every(id=>c.outcomes.find(x=>x.outcomeId===id)?.purpose.includes("no_grammar_credit")),
  G79B1Production:["G79.who","G79.which","G79.that"].every(id=>m.get(id)?.band==="B1")&&m.get("G79.receptive").requiredSupport,
  G81B1Indirect:m.get("G81.embedded").band==="B1"&&m.get("G81.chunk").band==="A2"&&c.downstreamCorrections.some(x=>x.id==="C050"),
  paymentAndBillExplicit:c.outcomes.find(x=>x.outcomeId==="A201").grammarCoverage.some(x=>x.component==="оплата"&&x.anyOf.some(y=>y.includes("G31.pay")))&&c.outcomes.find(x=>x.outcomeId==="A203").grammarCoverage.some(x=>x.component==="счёт"&&x.anyOf.some(y=>y.includes("G31.bill"))),
  graphCountsAgree:g.validation.microCount===all.length&&g.validation.microEdges===all.reduce((n,x)=>n+x.requiresAll.length,0)&&g.validation.outcomeCoverage===c.outcomes.length&&g.validation.gateCount===c.gates.length,
  noFalseEGPClaim:g.validation.fullEGPItemVerification===false&&all.filter(x=>x.levelEvidence==="published_EGP_B1_example").length===1
 };
 const cases={
  "need_a_taxi_without_possessive":ready("G09.need",new Set(["G01.subject","G07.a"]))&&!m.get("G09.need").requiresAll.includes("G02.my"),
  "telephone_not_blocked_by_hundreds":ready("F07.phone",new Set(["F05.digits"]))&&!ready("F07.hundreds",new Set(["F05.digits"])),
  "spelling_independent_of_numbers":ready("F07.letters",new Set(["F07.letter-names"]))&&!ready("F07.letters",new Set(["F05.digits"])),
  "third_person_forms_separate":new Set(["G23.s","G23.es","G23.ies","G23.has","G23.goes","G23.does"]).size===6&&["G23.has","G23.goes","G23.does"].every(id=>!m.get(id).requiresAll.includes("G23.s")),
  "questions_without_negative_or_third_person_s":ready("G26.question",new Set(["G22.base"]))&&ready("G27.question",new Set(["G04.she","G26.question"])),
  "polite_request_without_ability_mastery":ready("G31.request",new Set())&&m.get("G31.request").recommendedBefore.includes("G30.can"),
  "taxi_alternative_not_all_paths":pathReady(c.outcomes.find(x=>x.outcomeId==="A201").grammarCoverage[0],new Set(["G31.destination"]))&&!pathReady(c.outcomes.find(x=>x.outcomeId==="A201").grammarCoverage[0],new Set(["G45.tofrom"])),
  "no_indirect_question_in_core_exit":c.outcomes.filter(x=>x.band!=="B1").every(x=>x.grammarCoverage.every(y=>y.anyOf.every(z=>!z.includes("G81.embedded")))),
  "not_obligatory_vs_prohibited":m.get("G62.dont").explanation.includes("можно не делать")&&m.get("G63.mustnt").explanation.includes("Запрет"),
  "reception_not_spoken_credit":!m.get("G08.havegot").evidenceChannels.includes("S")&&!m.get("G79.receptive").evidenceChannels.includes("S"),
  "alphabet_root":ready("F07.alphabet",new Set()),
  "B1_extension_not_core":!m.get("G85.hyp").requiredForCore
 };
 const summary={parents:p.size,microSkills:all.length,requiredEdges:all.reduce((n,x)=>n+x.requiresAll.length,0),recommendedEdges:all.reduce((n,x)=>n+x.recommendedBefore.length,0),bands:Object.fromEntries(ranks.map(k=>[k,all.filter(x=>x.band===k).length])),modes:Object.fromEntries(["R","F","P"].map(k=>[k,all.filter(x=>x.mode===k).length])),outcomes:c.outcomes.length,components:c.outcomes.reduce((n,x)=>n+x.grammarCoverage.length,0),alternativePaths:allPaths.length,gates:c.gates.length,exitTargets:o.policy.requiredExitIds.length,sourceFamilies:refSet.size,structuralChecks:Object.keys(checks).length,contractRegressionChecks:Object.keys(cases).length};
 return {summary,checks,cases,allPassed:[...Object.values(checks),...Object.values(cases)].every(Boolean)};
}
function validateLevel(a,b,g,l,catalog){
 const all=[...a.micros,...b.micros],m=new Map(all.map(x=>[x.id,x])),r=new Map(l.rows.map(x=>[x.id,x]));
 const fields=[["goal","Цель"],["example","Образец"],["error","Контрпример в целевом контексте"],["explanation","Объяснение"],["transferPrompt","Новый контекст"],["transferModel","Модель целевого ответа"]];
 const segments=new Map();
 for(const part of catalog.split(/^### /m).slice(1))segments.set(part.split(" · ")[0],part);
 return {
  allTargetsReviewed:l.rows.length===all.length&&r.size===all.length&&all.every(x=>r.has(x.id)),
  allParentFamiliesReviewed:Object.keys(l.reviewedFamilies).length===g.nodes.length&&g.nodes.every(n=>l.reviewedFamilies[n.id]),
  targetsMatchCurrentData:l.rows.every(x=>m.get(x.id)?.goal===x.target&&m.get(x.id)?.band===x.projectBand&&m.get(x.id)?.parentId===x.parentId),
  allSourceAnchorsPresent:l.rows.every(x=>x.inventoryPages.length>0&&x.ruleReferences.length>0&&x.ruleReferences.every(y=>l.sourceRegistry[y])&&x.placementRationale.trim().length>0),
  evidenceGranularityExplicit:l.rows.every(x=>x.evidenceGranularity==="family_and_author_target_review_not_individual_EGP_or_proven_CEFR_attainment"),
  noImplicitEGPVerification:l.fullEGPItemVerification===false&&g.validation.fullEGPItemVerification===false,
  allB1Optional:l.rows.filter(x=>x.projectBand==="B1").every(x=>x.disposition==="optional_extension"),
  supportedOnlyRecognized:l.rows.filter(x=>m.get(x.id).requiredSupport).every(x=>x.disposition==="supported_reception_only"),
  exceptionsDocumented:l.rows.filter(x=>x.disposition==="bounded_early_or_late_project_placement").every(x=>x.placementRationale.length>50),
  catalogueMatchesJSON:all.every(x=>segments.has(x.id)&&fields.every(([key,label])=>segments.get(x.id).includes("**"+label+":** "+x[key]+"\n"))),
  commercialRightsDecisionRecorded:l.sourceRegistry.EGP_TERMS&&l.sourceRegistry.EGP_LICENSE&&l.limits.some(x=>x.includes("сторонние выгрузки не включены"))?true:false,
  presentPerfectTransferTestsBoth:m.get("G77.contrast").transferModel.includes("yesterday")&&m.get("G77.contrast").transferModel.includes("I've")&&m.get("G77.contrast").explanation.includes("AmE")
 };
}
const a=read('02_MICROSKILLS_R_A1.json'),b=read('02_MICROSKILLS_A2_B1.json'),g=read('02_GRAMMAR_GRAPH.json'),c=read('02_GRAMMAR_CROSSWALK.json'),o=read('01_OUTCOME_CONTRACT.json'),l=read('02_GRAMMAR_LEVEL_REVIEW.json');
const result=validate(a,b,g,c,o);
result.levelReviewChecks=validateLevel(a,b,g,l,readFileSync(new URL('02_GRAMMAR_MICROSKILLS.md',import.meta.url),'utf8'));
result.allPassed=result.allPassed&&Object.values(result.levelReviewChecks).every(Boolean);
console.log(JSON.stringify(result,null,2));
if(!result.allPassed)process.exitCode=1;
