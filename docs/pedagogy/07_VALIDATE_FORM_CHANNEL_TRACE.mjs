import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
function compile(data){
const paths=data.slice(0,5).flatMap(x=>x.paths);const [bind,map,form,review]=data.slice(5);
const alias=new Map(map.aliases.map(x=>[x.alias,x.canonical])),norm=s=>s.toLowerCase().replace(/’/g,"'").replace(/[^a-z0-9'\s]/g," ").replace(/\s+/g," ").trim();
const canonical=k=>alias.get(k)??k,formMap=new Map(),refs=new Map(),grammarRefs=new Map(),derived=[];
for(const e of form.entries)for(const f of e.forms){const id=e.key+"|"+norm(f.form);if(formMap.has(id))throw Error("normalization collision "+id);formMap.set(id,{e,f});}
let total=0;
for(const p of paths)for(const v of p.variants)for(const t of v.turns)for(const l of t.lexical){if(!l.lexicalId)continue;const key=canonical(l.lexicalId),id=key+"|"+norm(l.surface);if(!formMap.has(id))throw Error("unbound source "+id);if(!refs.has(id))refs.set(id,[]);refs.get(id).push({path:p.id,variant:v.id,turn:t.index,channel:t.mode,support:t.support,lexicalMode:l.mode,surface:l.surface});total++}
for(const b of bind.bindings)for(const [kind,slots] of [["example",b.exampleSlots],["transfer",b.transferSlots]])for(const s of slots){if(!s.lexicalId)continue;const key=canonical(s.lexicalId),id=key+"|"+norm(s.surface);if(!formMap.has(id)){if(b.grammarMicroId==="G20.plural"&&s.surface.endsWith("'")&&formMap.has(key+"|"+norm(s.surface.slice(0,-1)))){derived.push({key,sourceSurface:s.surface,baseForm:s.surface.slice(0,-1),microId:b.grammarMicroId,modelKind:kind,policy:"compositional plural possessive; exact apostrophe is grammar output, not a new lexical sense",credit:false});continue;}throw Error("unbound grammar "+id)}
if(!grammarRefs.has(id))grammarRefs.set(id,[]);grammarRefs.get(id).push({microId:b.grammarMicroId,modelKind:kind,surface:s.surface});}
const vr=new Map(review.variantReviews.map(x=>[x.key+"|"+norm(x.form),x]));let rows=[];
for(const [id,{e,f}] of formMap){
const p=refs.get(id)??[],g=grammarRefs.get(id)??[],v=vr.get(id);
const head=f.roles.some(r=>r.role==="headword_or_fixed_expression");
const channels=e.channels.map(ch=>{
const direct=p.filter(x=>x.channel===ch&&(x.support==="H0"||x.support==="H1")&&["recognition","production"].includes(x.lexicalMode));
return {channel:ch,status:head?"source_profile_target":direct.length?"reference_use_requires_contextual_contract":v&&["regional_equivalent","full_contraction_equivalent"].includes(v.classification)?"sense_equivalent_variant_reviewed_not_separate_gate":v?.classification==="construction_gap"?"unsupported_construction_hold":g.length?"grammar_model_use_requires_contextual_contract":"form_channel_scope_unresolved",referenceUses:direct.length,independentCredit:false}
});
rows.push({key:e.key,form:f.form,band:e.band,chapter:e.chapter,scope:e.scope,roles:f.roles.map(r=>[r.role,r.notBeforeChapter,r.microIds]),channels,stage03ModelRefs:g,stage04Refs:p,variantClassification:v?.classification??null,authorApproved:false});
}
let positions=rows.flatMap(r=>r.channels),counts={keys:form.entries.length,forms:rows.length,positions:positions.length,stage04Paths:paths.length,stage04LexicalRefs:total,stage03ModelRefs:rows.reduce((n,x)=>n+x.stage03ModelRefs.length,0),derivedPossessiveRefs:derived.length,positionsByStatus:positions.reduce((o,x)=>(o[x.status]=(o[x.status]??0)+1,o),{}),approved:0};
const checks={allKeys:form.entries.length===997,allForms:rows.length===1868,allPositions:positions.length===7364,allPaths:paths.length===171,allStage04Refs:total===2843,exactDerived:derived.length===2&&new Set(derived.map(x=>x.key)).size===2,allNoCredit:positions.every(x=>!x.independentCredit)&&rows.every(x=>!x.authorApproved),headwords:rows.filter(r=>r.channels.every(c=>c.status==="source_profile_target")).length===997,allReferencesRetained:rows.reduce((n,r)=>n+r.stage04Refs.length,0)===total,allAliasesCanonical:rows.every(r=>!alias.has(r.key))};
if(Object.values(checks).some(v=>!v))throw Error(JSON.stringify(checks));return {version:"0.11-reference-backed-form-channel-trace",status:"trace_complete_scope_and_independent_bank_not_accepted",policy:{purpose:"Trace every existing lexical form and source-profile channel to exact stage03 grammar models and stage04 turn usages. No reference occurrence by itself grants learner credit or settles all obligatory form scope.",normalization:"Case, punctuation and hyphen separator normalization for reference matching only; preserve apostrophes, surface, lexical sense ID and original spelling. Not a scoring normalization.",stage04:"Historical baseline contracts; apply 05 and A09 overlays at final contract authoring. H0/H1 source occurrences are candidates for contextual dependencies, not approved probes. H/C/P never imply productive evidence.",scope:"Headword follows source channel profile. Explicit regional/full contraction variants without direct usage may be alternatives, not extra mandatory gate. Direct uses and grammar models require exact scenario-specific review. Unresolved positions not silently excluded. No changes to stage06."},counts,checks,derivedGrammarForms:derived,rows,stageAccepted:false};
}
const files=["04_PATH_CONTRACTS_01.json","04_PATH_CONTRACTS_02.json","04_PATH_CONTRACTS_03.json","04_PATH_CONTRACTS_04.json","04_OUTCOME_AND_SKILL_PROBES_V2.json","03_MICRO_LEXICAL_BINDINGS.json","07_CAMPAIGN_MAP.json","07_LEXICAL_FORM_READINESS_DRAFT.json","07_VARIANT_SCOPE_REVIEW.json"];
const data=files.map(f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')));
const expected=compile(data);
const stored=JSON.parse(fs.readFileSync(path.join(dir,'07_FORM_CHANNEL_SOURCE_TRACE.json'),'utf8'));
delete stored.sourceBlobs;
if(JSON.stringify(expected)!==JSON.stringify(stored))throw Error('stored trace mismatch');
console.log(JSON.stringify({checks:expected.checks,counts:expected.counts},null,2));
