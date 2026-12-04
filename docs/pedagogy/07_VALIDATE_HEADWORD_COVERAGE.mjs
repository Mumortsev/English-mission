import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
function compile(data){
const [lex,map,contract,found,priority,a,b]=data, keyMap=new Map(map.lexical.map(x=>[x.key,x])), src=new Map(lex.entries.map(x=>[x.id,x])), profile=new Map(contract.lexicalProfiles.map(x=>[x.key,x])), rows=[], allCues=[];
const add=(key,form,source,samples,type,homographs,channelList)=>{
const k=keyMap.get(key),l=src.get(key),p=profile.get(key);if(!k||!l||!p||form!==k.forms[0]||JSON.stringify(channelList)!==JSON.stringify(p.channels))throw Error("profile mismatch "+key);
if(rows.some(x=>x.key===key))throw Error("duplicate "+key);
if(samples.length!==3||new Set(samples.map(x=>x.factGroup)).size!==3||samples[2].minimumHoursAfterIndependent!==24)throw Error("sample lifecycle "+key);
if(samples.some(x=>!x.cueRu?.trim()||!x.id||!x.factGroup))throw Error("cue empty "+key);
const grammatical=type.startsWith("construction")||["subject","weather","determiner","grammar","question","preposition","object","aux","modal","time_preposition","substitute","possessive","conjunction","relative","comparison","sequence","duration","possibility","direction","experience","quantity","price","negative"].includes(l.kind);
const contexts=samples.map((s,i)=>({id:s.id,factGroup:s.factGroup,cueRu:s.cueRu,source:source,usage:i===2?"delayed_candidate":"independent_candidate",minimumHoursAfterIndependent:i===2?24:0}));
allCues.push(...contexts.map(x=>x.id));
const obligations=channelList.map(channel=>({channel,stage06Target:key,sense:l.meaningRu,form,independentCredit:false,cases:contexts.map((s,i)=>({id:`LX07-INDEX-${key}-${channel}-${i+1}`,contextId:s.id,factGroup:s.factGroup,usage:s.usage,minimumHoursAfterIndependent:s.minimumHoursAfterIndependent,delivery:channel==="R"?"visible English form; no Russian answer before response":channel==="L"?"English audio only; no English text or Russian answer before response":channel==="S"?"Russian cue or visual role; real oral retrieval; no English answer": "Russian cue or visual role; typed retrieval; no English answer",observed:channel==="R"||channel==="L"?"separate meaning response or demonstrated semantic choice":channel==="S"?"actual spoken response":"actual typed response",hold:grammatical?"construction_and_complete_line_dependencies":homographs.length?"sense_disambiguating_context_and_dependencies":"freshness_semantic_review_and_delivery",credit:false})),status:"candidate_obligation_not_approved"}));
rows.push({key,headword:form,meaningRu:l.meaningRu,band:k.band,chapter:k.chapter,scope:k.scope,channels:channelList,source,contexts,homographs,constructionSpecific:grammatical,referenceModel:{en:l.example,ru:l.exampleRu,usage:"teaching_only_never_fresh_assessment"},obligations,approved:false});
}
const fkeys=[...new Set(found.items.map(x=>x.lexicalKey))];
for(const key of fkeys){
const k=keyMap.get(key),l=src.get(key);
const cases=found.items.filter(x=>x.lexicalKey===key&&x.channel===k.channels[0]);
const homographs=lex.entries.filter(x=>x.id!==key&&x.expression.toLowerCase()===l.expression.toLowerCase()&&keyMap.has(x.id)).map(x=>x.id);
add(key,l.expression,"foundation",cases.map(x=>({id:x.contextId,factGroup:x.factGroup,cueRu:x.variantContext,minimumHoursAfterIndependent:x.minimumHoursAfterIndependent})),"foundation",homographs,k.channels);
}
for(const e of priority.entries)add(e.key,e.headword,"priority",e.contexts.map(x=>({id:x.id,factGroup:x.factGroup,cueRu:x.cueRu,minimumHoursAfterIndependent:x.minimumHoursAfterIndependent})),"priority",e.homographKeys,e.channels);
for(const [source,bank] of [["remainder_a",a],["remainder_b",b]])for(const e of bank.entries)add(e.key,e.expression,source,e.samples,e.contextType,e.homographs,e.channels);
rows.sort((a,b)=>a.chapter-b.chapter||a.key.localeCompare(b.key));
let obligations=rows.flatMap(x=>x.obligations),cases=obligations.flatMap(x=>x.cases);
const checks={canonical997:rows.length===997&&keyMap.size===997&&rows.every(x=>keyMap.has(x.key)),exactUniqueKeys:new Set(rows.map(x=>x.key)).size===997,fullSourceProfiles:rows.every(x=>JSON.stringify(x.channels)===JSON.stringify(profile.get(x.key).channels)),allHeadwordChannels:obligations.length===3886,allCases:cases.length===11658,allCaseIdsUnique:new Set(cases.map(x=>x.id)).size===cases.length,allContextsUnique:allCues.length===2991&&new Set(allCues).size===2991,noScopePromotion:rows.every(x=>x.scope===keyMap.get(x.key).scope),noIndependentApproval:rows.every(x=>!x.approved)&&cases.every(x=>!x.credit)&&obligations.every(x=>!x.independentCredit),delayedThird:obligations.every(x=>x.cases[2].minimumHoursAfterIndependent===24),noRecognitionOnlyProduction:rows.filter(x=>x.channels.length===2).every(x=>x.channels.every(c=>c==="R"||c==="L")),allSenseHolds:rows.filter(x=>x.homographs.length).every(x=>x.obligations.every(c=>c.cases.every(s=>s.hold!=="freshness_semantic_review_and_delivery")))};
if(Object.values(checks).some(v=>!v))throw Error(JSON.stringify(checks));
return {version:"0.12-complete-headword-cue-index",status:"100_percent_headword_candidate_coverage_not_stage_acceptance",policy:{coverage:"Complete source-profile lexical headword channel inventory, 3 cue references each. These are authoring candidate records, not 11658 completed unique assessment tasks.",freshness:"Same factGroup across modalities is one exposure. Different cue wording or place alone does not establish a fresh fact. Independent use blocked until actual new fact/context reviewed. Do not equate retrieval of the same word with sentence/interaction competence.",sense:"Context-specific function words and ambiguous forms need new sentence or audiovisual context with all exact dependencies. No answer shown before observed action. Reference examples remain training only.",form:"Non-headword roles and required form-specific task contracts remain separate. B1 and support-only scope preserved.",gate:"No approved independent evidence or registry activation. 07 acceptance remains blocked."},counts:{keys:rows.length,contextCues:allCues.length,headwordChannels:obligations.length,channelCueReferences:cases.length,constructionKeys:rows.filter(x=>x.constructionSpecific).length,homographKeys:rows.filter(x=>x.homographs.length).length,sourceCounts:rows.reduce((o,x)=>(o[x.source]=(o[x.source]??0)+1,o),{}),approved:0},checks,rows,stageAccepted:false};
}
const files=["03_LEXICAL_MAP.json","07_CAMPAIGN_MAP.json","06_ADAPTIVE_CONTRACT.json","07_FOUNDATION_LEXICAL_CANDIDATES.json","07_PRIORITY_DOMAIN_LEXICAL_CONTEXTS.json","07_LEXICAL_CONTEXTS_REMAINDER_A.json","07_LEXICAL_CONTEXTS_REMAINDER_B.json"];
const data=files.map(f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')));
const r=compile(data);
const expected={...r,rows:r.rows.map(x=>({key:x.key,headword:x.headword,band:x.band,chapter:x.chapter,scope:x.scope,channels:x.channels,source:x.source,contextIds:x.contexts.map(c=>c.id),factGroups:x.contexts.map(c=>c.factGroup),holds:[...new Set(x.obligations.flatMap(o=>o.cases.map(c=>c.hold)))],approved:false}))};
const stored=JSON.parse(fs.readFileSync(path.join(dir,'07_LEXICAL_HEADWORD_COVERAGE_INDEX.json'),'utf8'));delete stored.sourceBlobs;
if(JSON.stringify(stored)!==JSON.stringify(expected))throw Error('coverage index mismatch');
const negative=[];function reject(name,mutate){const copy=data.map(x=>JSON.parse(JSON.stringify(x)));mutate(copy);let blocked=false;try{compile(copy)}catch{blocked=true}if(!blocked)throw Error(name);negative.push(name)}
reject('missing_key',d=>d[5].entries.pop());reject('duplicate_key',d=>d[6].entries.push(d[5].entries[0]));reject('wrong_channel',d=>d[5].entries[0].channels=['L']);reject('missing_context',d=>d[5].entries[0].samples.pop());reject('early_delayed',d=>d[5].entries[0].samples[2].minimumHoursAfterIndependent=0);
console.log(JSON.stringify({counts:r.counts,checks:r.checks,negative,stageAccepted:false},null,2));
