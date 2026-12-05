// Stage07: disposition of original non-plural form/channel scope. No learner credit.
// Each grammatical role is preserved separately; a lexical spelling is not a construction.
import fs from 'node:fs';import assert from 'node:assert/strict';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
const idOf=(k,f,ch)=>JSON.stringify([k,f,ch]);
const spellingToSpeech={'G54.d':'G54.ed','G54.ied':'G54.ed','G54.double':'G54.ed','G46.drop-e':'G46.ing','G46.double':'G46.ing','G49.ier':'G49.er','G49.double':'G49.er'};
const specialIng=new Set(['L-P07-001','L-P07-002','L-P07-003','L-A01-007','L-S01-017','L-E08-001','L-E08-004','L-E08-006','L-K02-008','L-K02-009','L-K02-010','L-K02-011','L-K02-014','L-K02-019','L-U01-009','L-U01-012','L-U01-016','L-U01-020','L-U01-024']);
const variantRoles=new Set(['fixed_context_variant','auxiliary_context','polarity_contrast','present_inflection','past','past_participle','ing_form','construction_variant','subject_specific_contraction','superlative','possession_variant','subject_specific_variant','regional_equivalent','full_contraction_equivalent','construction_gap']);
const constructions={
 present_inflection:'present_simple_subject_agreement',
 past:'past_time_finite_verb_not_participle',
 past_participle:'participle_in_explicitly_authorized_perfect_or_passive_construction',
 ing_form:'dynamic_verb_in_validated_ing_construction_not_automatic_continuous',
 comparison:'comparison_with_correct_degree_and_comparison_set',
 fixed_context_variant:'exact_fixed_expression_in_source_context',
 auxiliary_context:'correct_auxiliary_with_its_clause_not_lexical_verb',
 polarity_contrast:'retain_negative_meaning_never_positive_equivalent',
 construction_variant:'explicit_construction_and_its_arguments',
 subject_specific_contraction:'correct_subject_and_contraction',
 superlative:'superlative_with_explicit_comparison_set',
 possession_variant:'possession_construction_and_subject_agreement',
 subject_specific_variant:'correct_referent_not_free_interchange'
};
export function compileOtherScope(trace,draft,review,map,route,spec){
 const L=new Map(spec.lexicalProfiles.map(x=>[x.key,x])),M=new Map(map.micro.map(x=>[x.id,x]));
 const D=new Map(draft.entries.flatMap(e=>e.forms.map(f=>[JSON.stringify([e.key,f.form]),{e,f}]))),V=new Map(review.variantReviews.map(v=>[JSON.stringify([v.key,v.form]),v]));
 const rows=[];
 for(const r of trace.rows){
  const k=JSON.stringify([r.key,r.form]),d=D.get(k),v=V.get(k),p=L.get(r.key);assert(d&&p&&p.forms.includes(r.form),k);
  if(d.f.roles.some(x=>x.role==='plural')||!r.channels.some(c=>c.status==='form_channel_scope_unresolved'))continue;
  assert.deepEqual(d.f.roles.map(x=>[x.role,x.notBeforeChapter,x.microIds]),r.roles);
  for(const c of r.channels.filter(c=>c.status==='form_channel_scope_unresolved')){
   const ch=c.channel;assert(p.channels.includes(ch));
   const roles=[];
   for(const role of d.f.roles){
    let kind=role.role,ids=role.microIds,lower=role.notBeforeChapter;
    if(kind==='listed_variant'){
     assert(v&&variantRoles.has(v.classification),k);
     kind=v.classification;ids=v.minimumMicroIds;lower=Math.max(lower,v.notBeforeChapter);
    }
    const originalIds=[...ids];
    for(const id of originalIds)assert(M.has(id),id);
    const normalizedIds=ids.map(id=>ch==='S'?(spellingToSpeech[id]??id):id);
    // R/L can observe a form without claiming W/S mastery. Teaching lower bound remains.
    const directMicroIds=normalizedIds.filter(id=>M.get(id)?.channels.includes(ch)&&M.get(id)?.scope!=='support_only');
    const chapter=Math.max(r.chapter,lower,...originalIds.map(id=>M.get(id).chapter),...normalizedIds.map(id=>M.get(id).chapter));
    let disposition='required_when_used_in_validated_construction',reason=constructions[kind];
    if(kind==='regional_equivalent'||kind==='full_contraction_equivalent'){disposition='equivalent_variant_not_separate_gate';reason='same_sense_only_in_equivalent_construction';}
    else if(kind==='construction_gap'){disposition='hold_unapproved_construction';reason='no_authorized_construction_in_current_graph';}
    else if(kind==='ing_form'&&specialIng.has(r.key)){disposition='hold_specific_ing_sense';reason='stative_or_sense_sensitive_verb_requires_explicit_licensed_construction';}
    else if(!reason||originalIds.length===0){disposition='hold_missing_exact_construction';reason='no_exact_micro_binding_do_not_infer_from_suffix';}
    else if((ch==='S'||ch==='W')&&directMicroIds.length!==normalizedIds.length){disposition='hold_channel_mismatch';reason='do_not_inherit_orthographic_or_receptive_target_as_productive_evidence';}
    const ep=route.chapters[chapter]?.episodes.at(-1);assert(ep,k);
    roles.push({kind,originalRole:role.role,disposition,reason,sourceMicroIds:originalIds,channelMicroIds:directMicroIds,earliestChapter:chapter,checkpoint:ep.id,variantNote:v?.note??null});
   }
   const resolved=roles.every(x=>!x.disposition.startsWith('hold_'));
   rows.push({id:idOf(r.key,r.form,ch),key:r.key,form:r.form,channel:ch,scope:r.scope,previousStatus:c.status,roles,scopeDisposition:resolved?'context_conditioned_scope_decided':'explicit_hold_requires_author_decision',headwordGateChanged:false,independentCredit:false});
  }
 }
 assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
 return rows;
}
const trace=read('07_FORM_CHANNEL_SOURCE_TRACE.json'),draft=read('07_LEXICAL_FORM_READINESS_DRAFT.json'),review=read('07_VARIANT_SCOPE_REVIEW.json'),map=read('07_CAMPAIGN_MAP.json'),route=read('07_EDUCATIONAL_ROUTE.json'),spec=read('06_ADAPTIVE_CONTRACT.json');
const rows=compileOtherScope(trace,draft,review,map,route,spec),decided=rows.filter(x=>x.scopeDisposition==='context_conditioned_scope_decided'),held=rows.filter(x=>x.scopeDisposition==='explicit_hold_requires_author_decision');
assert.equal(rows.length,1882);assert.equal(decided.length+held.length,1882);
assert(rows.every(r=>!r.independentCredit&&!r.headwordGateChanged&&r.roles.length>0&&r.roles.every(x=>route.chapters[x.earliestChapter].episodes.some(e=>e.id===x.checkpoint))));
assert(rows.filter(r=>r.channel==='S').every(r=>r.roles.every(x=>x.channelMicroIds.every(id=>!Object.keys(spellingToSpeech).includes(id)))));
assert(rows.filter(r=>r.key==='L-P07-001'&&r.form==='needing').every(r=>r.scopeDisposition==='explicit_hold_requires_author_decision'));
assert(rows.filter(r=>r.key==='L-P07-001'&&r.form==='needed').every(r=>r.roles.length===2&&r.roles.some(x=>x.kind==='past')&&r.roles.some(x=>x.kind==='past_participle')));
assert(rows.filter(r=>r.form==="can't"&&r.key==='L-A08-002').every(r=>r.roles[0].reason==='retain_negative_meaning_never_positive_equivalent'));
assert(rows.filter(r=>r.roles.some(x=>x.kind==='possession_variant')&&['S','W'].includes(r.channel)).every(r=>r.scopeDisposition==='explicit_hold_requires_author_decision'));
const source=structuredClone(draft);source.entries.find(e=>e.key==='L-P07-001').forms.find(f=>f.form==='needed').roles.pop();assert.throws(()=>compileOtherScope(trace,source,review,map,route,spec));
const broken=structuredClone(review);broken.variantReviews=broken.variantReviews.filter(v=>!(v.key==='L-P02-001'&&v.form==='one-way ticket'));assert.throws(()=>compileOtherScope(trace,draft,broken,map,route,spec));
const report={version:'0.39',scope:'non_plural_context_conditioned_scope_only',originalUnresolvedNonPlural:rows.length,resolvedNonPluralScope:decided.length,remainingUnresolvedScope:held.length,holdsByReason:held.flatMap(r=>r.roles.filter(x=>x.disposition.startsWith('hold_'))).reduce((a,r)=>(a[r.disposition]=(a[r.disposition]??0)+1,a),{}),independentTasksApproved:0,stageAccepted:false};
console.log(JSON.stringify(process.argv.includes('--rows')?{report,rows}:report,null,2));
