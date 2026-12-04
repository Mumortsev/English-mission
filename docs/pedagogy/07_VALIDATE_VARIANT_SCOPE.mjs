import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
function validate(m,l,g,b,r){
 const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 const mm=new Map(m.micro.map(x=>[x.id,x])),lm=new Map(m.lexical.map(x=>[x.key,x])),pp=new Map(g.lexicalProfiles.map(x=>[x.key,x]));
 const variants=l.entries.flatMap(e=>e.forms.filter(f=>f.roles.some(x=>x.role==="listed_variant")).map(f=>e.key+"|"+f.form)).sort();
 const actual=r.variantReviews.map(v=>v.key+"|"+v.form).sort();
 const late=b.rows.filter(x=>x.candidateMinimumChapter>mm.get(x.target).chapter);
 const lateMap=new Map(late.map(x=>[x.id,x]));
 return {all_997_lexical_keys: l.entries.length===997&&new Set(l.entries.map(x=>x.key)).size===997&&l.entries.every(e=>lm.has(e.key)),
 exact_form_and_channel_profiles:l.entries.every(e=>eq(e.channels,pp.get(e.key)?.channels)&&eq(e.forms.map(f=>f.form),lm.get(e.key)?.forms)),
 all_1868_forms:l.entries.reduce((n,e)=>n+e.forms.length,0)===1868,
 all_7364_positions:l.entries.reduce((n,e)=>n+e.forms.length*e.channels.length,0)===7364,
 exact_113_listed_variants:variants.length===113&&eq(variants,actual)&&new Set(actual).size===113,
 variant_review_has_note_and_classification:r.variantReviews.every(v=>v.note?.trim()&&v.classification?.trim()),
 variant_ids_known:r.variantReviews.every(v=>v.minimumMicroIds.every(id=>mm.has(id))),
 variant_readiness_lower_bound:r.variantReviews.every(v=>v.minimumMicroIds.every(id=>mm.has(id))&&v.notBeforeChapter===Math.max(lm.get(v.key).chapter,...v.minimumMicroIds.map(id=>mm.get(id).chapter))),
 no_variant_credit:r.variantReviews.every(v=>v.independentCredit===false),
 exact_late_151:late.length===151&&r.lateGrammarHolds.length===151&&new Set(r.lateGrammarHolds.map(x=>x.id)).size===151&&r.lateGrammarHolds.every(x=>lateMap.has(x.id)),
 exact_late_target_and_channel:r.lateGrammarHolds.every(x=>{let y=lateMap.get(x.id);return !!y&&x.target===y.target&&x.channel===y.channel&&x.originalChapter===mm.get(y.target).chapter&&x.notBeforeChapter===y.candidateMinimumChapter&&x.notBeforeChapter>x.originalChapter;}),
 exact_late_lexical_blockers:r.lateGrammarHolds.every(x=>{let y=lateMap.get(x.id);return !!y&&eq(x.blockingLexicalKeys,[...new Set(y.parts.filter(p=>lm.has(p[1])&&lm.get(p[1]).chapter>x.originalChapter).map(p=>p[1]))]);}),
 no_stage_acceptance:r.stageAccepted===false&&r.counts.approvedIndependent===0};
}
function run(data){const checks=validate(...data);if(Object.values(checks).some(v=>!v))throw Error(JSON.stringify(checks));const negative=[];
function reject(name,mutate){let a=[...data.slice(0,4),JSON.parse(JSON.stringify(data[4]))];mutate(a[4]);if(Object.values(validate(...a)).every(Boolean))throw Error("negative not rejected "+name);negative.push(name);}
reject("missing_variant",x=>x.variantReviews.pop());reject("unknown_micro",x=>x.variantReviews[0].minimumMicroIds=["NONEXISTENT"]);reject("premature_variant",x=>x.variantReviews[0].notBeforeChapter=-1);reject("missing_late_hold",x=>x.lateGrammarHolds.pop());reject("premature_late_hold",x=>x.lateGrammarHolds[0].notBeforeChapter=x.lateGrammarHolds[0].originalChapter);reject("unauthorized_credit",x=>x.variantReviews[0].independentCredit=true);reject("fake_stage_acceptance",x=>x.stageAccepted=true);return {checks,negative,passed:Object.keys(checks).length+negative.length,stageAccepted:false}}
const files=["07_CAMPAIGN_MAP.json","07_LEXICAL_FORM_READINESS_DRAFT.json","06_ADAPTIVE_CONTRACT.json","07_GRAMMAR_CONTEXT_BINDINGS.json","07_VARIANT_SCOPE_REVIEW.json"];
console.log(JSON.stringify(run(files.map(f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')))),null,2));
