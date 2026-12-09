// Local manuscript route audit. No application logic or independent learner evidence.
import fs from 'node:fs';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
export function verifyCH03(f,sc,source,narr,learn,paths,review,manuscript){
 const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),checks=[],check=(name,v)=>{if(!v)throw Error(name);checks.push(name)};
 const ch=sc.chapters.find(x=>x.id==='CH03'),src=source.chapters.find(x=>x.id==='CH03'),prev=sc.chapters.find(x=>x.id==='CH02'),next=sc.chapters.find(x=>x.id==='CH04'),nr=narr.chapters.find(x=>x.id==='CH03');
 const s=ch.episodes.flatMap(e=>e.steps),rs=src.episodes.flatMap(e=>e.steps);
 check('two_episodes',ch.episodes.length===2&&eq(ch.episodes.map(e=>[e.id,e.entryState,e.exitState,e.carry,e.role,e.location]),src.episodes.map(e=>[e.id,e.entryState,e.exitState,e.carry,e.actorRole,e.location])));
 check('five_source_situations',s.length===5&&s.every((t,i)=>t.id===rs[i].id&&eq(t.source.requires,rs[i].requires)&&eq(t.source.result,rs[i].result)&&eq(t.source.skillIds,rs[i].learningSource.skillIds)&&eq(t.source.criticalSlots,rs[i].learningSource.criticalSlots)&&eq(t.source.branchPolicy,rs[i].branches)));
 const place=x=>x.map(y=>({id:y.id,activation:y.activation,channels:y.channels,entry:y.entry}));
 check('grammar_16',learn.grammar.length===16&&ch.episodes.every((e,i)=>eq(e.grammar,place(src.episodes[i].learning.grammar)))&&eq(ch.episodes.flatMap(e=>e.grammar.map(x=>x.id)).sort(),learn.grammar.map(x=>x.target).sort()));
 check('lexical_71',learn.vocabulary.length===71&&ch.episodes.every((e,i)=>eq(e.lexical,place(src.episodes[i].learning.lexical)))&&eq(ch.episodes.flatMap(e=>e.lexical.map(x=>x.id)).sort(),learn.vocabulary.map(x=>x.target).sort()));
 check('exact_reference_paths',learn.rehearsal.length===5&&s.every(t=>learn.rehearsal.some(r=>r.pathId===t.id&&r.id===t.source.rehearsalId)&&paths.paths.find(p=>p.id===t.id)?.variants.length===2));
 check('chapter_boundaries',prev.exitState===ch.entryState&&ch.exitState===next.entryState&&prev.next===ch.id&&ch.next===next.id&&f.entry===ch.entryState&&f.exit===ch.exitState&&f.next===next.id);
 check('narrative_boundaries',nr.entryState===ch.entryState&&nr.exitState===ch.exitState&&nr.openingRu===ch.openingRu&&nr.endingRu===ch.endingRu);
 check('gate_unchanged',eq(ch.assessment.gates,['M2-TAXI-BASIC'])&&ch.assessment.outcomes.length===0&&ch.assessment.mode==='existing_reference_contracts_only_not_story_barriers');
 check('exact_flow',f.scenes.length===5&&f.scenes.every((q,i)=>q.id===s[i].id&&eq([q.requires],s[i].source.requires)&&q.result===s[i].source.result.key&&eq(q.turns,s[i].turns.map(t=>[t.mode,t.text]))));
 check('no_story_credit',f.credit==='none'&&s.every(t=>t.credit==='none'&&t.turns.every(x=>x.mode==='L'?x.visibility==='audio_only_until_support':x.visibility==='author_model_or_expected_hidden')));
 check('fact_continuity',f.facts.flight==='AB17'&&f.facts.date==='5 May'&&f.facts.sasha==='home'&&f.facts.suitcase==='red'&&f.facts.handbag==='separate'&&f.facts.passport==='with_player'&&f.facts.hotelAddress==='24 King Street'&&f.facts.misheardAddress==='42 King Street'&&f.facts.price==='20 dollars'&&f.facts.priceIsSimulated===true&&f.facts.realCurrency==='GBP'&&f.facts.payment==='card');
 check('repair_order',eq(f.scenes[2].turns.map(t=>t[0]),['L','A','S','L','A'])&&f.scenes[2].turns[1][1]===f.facts.misheardAddress&&f.scenes[2].turns[4][1]===f.facts.hotelAddress);
 check('fare_and_payment',f.scenes[3].turns.at(-1)[1]===f.facts.price&&f.scenes[4].turns.at(-1)[1]===f.facts.price+'; '+f.facts.payment);
 const all=[...learn.grammar,...learn.vocabulary].flatMap(x=>x.activities.map(a=>a.id)).concat(learn.rehearsal.map(x=>x.activity.id));
 check('manuscript_518_activities',all.length===518&&new Set(all).size===518&&all.every(id=>manuscript.includes('`'+id+'`')));
 check('form_and_bank_report',review.totals.contracts===1691&&review.totals.unique===1691&&review.totals.unknownOrUnlistedDependencies===0&&review.unboundPositions.every(p=>p[4]==='equivalent_not_extra_gate'));
 const initial={scene:0,turn:0,review:false,supported:false,payments:0,commits:[],credit:0};
 function move(st,ev,value){const q=structuredClone(st);if(q.scene===5)return q;
   if(ev==='back'){q.review=true;return q}
   if(ev==='resume'){q.review=false;return q}
   if(q.review)return q;
   if(ev==='help'||ev==='unavailable'){q.supported=true;return q}
   if(ev==='wrong')return q;
   const scene=f.scenes[q.scene],turn=scene.turns[q.turn];
   if(ev!=='valid'||value!==turn[1])return q;
   if(q.turn+1<scene.turns.length){q.turn++;return q}
   const required=q.scene===0?f.entry:q.commits.at(-1);
   if(required!==scene.requires)throw Error('invalid_commit_precondition');
   if(q.commits.includes(scene.result))throw Error('duplicate_commit');
   q.commits.push(scene.result);if(scene.result===f.exit)q.payments++;
   q.scene++;q.turn=0;q.supported=false;return q;
 }
 const keys=JSON.stringify,seen=new Map([[keys(initial),initial]]),edges=[];
 for(const a of seen.values()){
  if(a.scene===5)continue;
  for(const ev of ['valid','wrong','help','unavailable','back','resume','invalid_value']){
    const b=move(a,ev==='invalid_value'?'valid':ev,ev==='valid'?f.scenes[a.scene].turns[a.turn][1]:'__wrong__');
    if(b.credit!==0||b.payments>1||b.scene<a.scene||b.scene>a.scene+1||ev!=='valid'&&b.commits.length!==a.commits.length||b.scene===5&&b.commits.length!==5)throw Error('bad_transition');
    edges.push([keys(a),keys(b),ev]);seen.set(keys(b),b);
  }
 }
 const canExit=new Set([...seen].filter(([k,a])=>a.scene===5).map(([k])=>k));
 let changed=true;while(changed){changed=false;for(const [a,b] of edges)if(canExit.has(b)&&!canExit.has(a)){canExit.add(a);changed=true}}
 check('all_symbolic_states_can_finish',canExit.size===seen.size);
 let routes=0;for(const profile of ['new','partial','review'])for(const audio of [true,false])for(const mic of [true,false])for(const retry of [true,false]){
  let x=structuredClone(initial),iterations=0;while(x.scene<5){if(++iterations>100)throw Error('route_loop');const t=f.scenes[x.scene].turns[x.turn];if(retry){x=move(x,'wrong');x=move(x,'back');x=move(x,'resume');x=move(x,'help')}if((t[0]==='L'&&!audio)||(t[0]==='S'&&!mic))x=move(x,'unavailable');x=move(x,'valid',t[1]);}
  if(x.payments!==1||x.credit!==0||x.commits.at(-1)!==f.exit)throw Error('route_incomplete');const y=move(x,'valid','20 dollars; card');if(y.payments!==1)throw Error('payment_repeat');routes++;
 }
 check('24_symbolic_routes',routes===24);
 return {checks,turns:f.scenes.reduce((n,x)=>n+x.turns.length,0),states:seen.size,transitionInstances:edges.length,routes,credit:'none',stageAccepted:false};
}
export function runNegatives(flow,args){
 const mutations=[['wrong_address',x=>x.facts.hotelAddress='42 King Street'],['wrong_currency',x=>x.facts.price='20 pounds'],['wrong_early_exit',x=>x.scenes[0].result='hotelArrival'],['missing_repair_turn',x=>x.scenes[2].turns.splice(2,1)],['wrong_correction',x=>x.scenes[2].turns[4][1]='42 King Street'],['changed_request',x=>x.scenes[0].turns[0][1]='To the station, please.'],['wrong_payment',x=>x.scenes[4].turns[2][1]='20 dollars; cash'],['premature_credit',x=>x.credit='S'],['lost_passport',x=>x.facts.passport='lost'],['wrong_next',x=>x.next='CH05']];
 return mutations.map(([name,mutate])=>{const x=structuredClone(flow);mutate(x);try{verifyCH03(x,...args)}catch(e){return {name,rejectedBy:e.message}}throw Error('accepted mutation '+name)});
}
const args=[read('08_SCENARIO_CH01_CH08.json'),read('07_STORY_INTEGRATION.json'),read('08_CAMPAIGN_NARRATIVE.json'),read('07_LEARNING_CH03.json'),read('04_PATH_CONTRACTS_01.json'),read('08_CH03_REFERENCE_REVIEW.json'),fs.readFileSync(new URL('08_CH03_FULL_PLAYTHROUGH.md',import.meta.url),'utf8')];
const flow=read('08_CH03_LOCAL_FLOW.json');
console.log(JSON.stringify({...verifyCH03(flow,...args),negative:runNegatives(flow,args)},null,2));
