// Stage07: explicit form-channel scope for the original plural inventory.
// A scope decision is not an approved independent task or learner evidence.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
export function compilePluralScope(trace,formDraft,campaign,route,spec){
 const key=(id,form,ch)=>JSON.stringify([id,form,ch]);
 const profiles=new Map(spec.lexicalProfiles.map(p=>[p.key,p]));
 const micro=new Map(campaign.micro.map(g=>[g.id,g]));
 const draft=new Map(formDraft.entries.flatMap(e=>e.forms.map(f=>[JSON.stringify([e.key,f.form]),{e,f}])));
 const out=[];
 for(const r of trace.rows){
  const source=draft.get(JSON.stringify([r.key,r.form]));
  assert(source,'missing form '+r.key+' '+r.form);
  const {e,f}=source,p=f.numberTask;
  if(!f.roles.some(x=>x.role==='plural'))continue;
  assert(p&&p.plural===r.form&&p.singular===e.forms[0].form&&p.singular!==p.plural);
  const profile=profiles.get(r.key);assert(profile&&profile.forms.includes(r.form)&&profile.forms.includes(p.singular));
  assert.deepEqual(p.channels,profile.channels);assert.equal(p.scope,r.scope);
  assert(p.cue&&p.meaning&&p.reject.includes(p.singular));
  assert.equal(p.chapter,f.roles.find(x=>x.role==='plural').notBeforeChapter);
  const formRule=p.grammar.map(id=>{const g=micro.get(id);assert(g&&g.scope!=='support_only',id);return g;});
  for(const c of r.channels){
   const ch=c.channel;assert(profile.channels.includes(ch));
   const productive=ch==='S'||ch==='W';
   // Orthography-only microgoals must never become speech or listening gates.
   const requiredMicroIds=productive?formRule.map(g=>g.id==='G16.y'&&ch==='S'?'G16.s':g.id):[];
   for(const id of requiredMicroIds)assert(micro.get(id)?.channels.includes(ch),id+' '+ch);
   const chapter=Math.max(r.chapter,p.chapter,...requiredMicroIds.map(id=>micro.get(id).chapter));
   const ep=route.chapters[chapter]?.episodes.at(-1);assert(ep,'missing existing checkpoint');
   const requiredScope='required_exact_number_form_in_source_channel';
   const sense=p.rule==='money_value'?'money_amount_not_individual_coins':p.rule==='individual_coins'?'individual_coins_not_money_amount':p.rule==='count_servings'?'countable_servings_not_mass_noun':'countable_lexical_sense';
   out.push({id:key(r.key,r.form,ch),key:r.key,form:r.form,channel:ch,scope:r.scope,previousStatus:c.status,decision:requiredScope,meaning:p.meaning,sense,rule:p.rule,sourceSingular:p.singular,requiredMicroIds,earliestChapter:chapter,checkpoint:ep.id,referenceTaskIds:p.counts.map((_,i)=>'PL07-'+r.key+'-'+p.plural.replaceAll(' ','_')+'-'+ch+'-'+(i+1)),requiresContextualFreshnessReview:true,independentCredit:false});
  }
 }
 assert.equal(new Set(out.map(x=>x.id)).size,out.length);
 return out;
}
const trace=read('07_FORM_CHANNEL_SOURCE_TRACE.json'),form=read('07_LEXICAL_FORM_READINESS_DRAFT.json'),map=read('07_CAMPAIGN_MAP.json'),route=read('07_EDUCATIONAL_ROUTE.json'),spec=read('06_ADAPTIVE_CONTRACT.json');
const rows=compilePluralScope(trace,form,map,route,spec),unresolved=trace.rows.flatMap(r=>r.channels.filter(c=>c.status==='form_channel_scope_unresolved').map(c=>JSON.stringify([r.key,r.form,c.channel]))),covered=rows.filter(r=>r.previousStatus==='form_channel_scope_unresolved');
assert.equal(rows.length,1144);assert.equal(covered.length,1065);assert.equal(unresolved.length,2947);
assert.equal(new Set(rows.map(r=>JSON.stringify([r.key,r.form]))).size,286);
assert(rows.every(r=>!r.independentCredit&&r.requiresContextualFreshnessReview&&r.referenceTaskIds.length===3&&route.chapters[r.earliestChapter].episodes.some(e=>e.id===r.checkpoint)));
const src=new Map(trace.rows.flatMap(r=>r.channels.map(c=>[JSON.stringify([r.key,r.form,c.channel]),c])));
assert(rows.every(r=>src.get(r.id)?.status===r.previousStatus));
for(const [form,sense] of [['pence','money_amount_not_individual_coins'],['pennies','individual_coins_not_money_amount'],['teas','countable_servings_not_mass_noun'],['coffees','countable_servings_not_mass_noun']])assert(rows.filter(r=>r.form===form).length===4&&rows.filter(r=>r.form===form).every(r=>r.sense===sense));
assert(rows.filter(r=>r.channel==='R'||r.channel==='L').every(r=>r.requiredMicroIds.length===0));
assert(rows.filter(r=>r.channel==='S').every(r=>!r.requiredMicroIds.includes('G16.y')));
function reject(mutate){const copy=structuredClone(form);mutate(copy);assert.throws(()=>compilePluralScope(trace,copy,map,route,spec));}
reject(d=>{const f=d.entries.find(e=>e.key==='L-P01-002').forms.find(f=>f.form==='cities');delete f.numberTask;});
reject(d=>{d.entries.find(e=>e.key==='L-P01-002').forms.find(f=>f.form==='cities').numberTask.channels=['S'];});
reject(d=>{d.entries.find(e=>e.key==='L-P01-002').forms.find(f=>f.form==='cities').numberTask.chapter=0;});
const report={version:'0.38',scope:'form_channel_disposition_only',pluralForms:286,pluralChannelPositions:rows.length,previouslyUnresolved:unresolved.length,resolvedPluralScope:covered.length,remainingUnresolvedScope:unresolved.length-covered.length,independentTasksApproved:0,stageAccepted:false};
if(process.argv.includes('--rows'))console.log(JSON.stringify({report,rows},null,2));else console.log(JSON.stringify(report,null,2));
