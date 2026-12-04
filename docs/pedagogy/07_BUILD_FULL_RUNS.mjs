import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
function buildRuns(d){
 const c=d["06_ADAPTIVE_CONTRACT.json"],bank=d["07_COMPONENT_CANDIDATES.json"],map=d["07_CAMPAIGN_MAP.json"],lex=d["03_LEXICAL_MAP.json"],refs=d["04_OUTCOME_AND_SKILL_PROBES_V2.json"];
 const lp=new Map(c.lexicalProfiles.map(x=>[x.id,x])),mp=new Map(c.microProfiles.map(x=>[x.id,x])),words=new Map(lex.entries.map(x=>[x.id,x]));
 const num={one:"L-P10-002",two:"L-P10-003",three:"L-P10-004",four:"L-P10-005",five:"L-P10-006",six:"L-P10-007",seven:"L-P10-008",eight:"L-P10-009",nine:"L-P10-010",ten:"L-P10-011",eleven:"L-P11-001",twelve:"L-P11-002",thirteen:"L-P11-003",fourteen:"L-P11-004",fifteen:"L-P11-005",sixteen:"L-P11-006",seventeen:"L-P11-007",eighteen:"L-P11-008",nineteen:"L-P11-009",twenty:"L-P11-010",thirty:"L-P12-001",forty:"L-P12-002",fifty:"L-P12-003",sixty:"L-P12-004"};
 const nspell={7:"seven",8:"eight",9:"nine",10:"ten",11:"eleven",12:"twelve",21:"twenty-one",23:"twenty-three",24:"twenty-four",25:"twenty-five",26:"twenty-six",28:"twenty-eight",30:"thirty",45:"forty-five"};
 const ln=(text,grammarIds,lexical)=>({text,grammarIds,lexical:lexical.map(([surface,lexicalId])=>({surface,lexicalId}))});
 const numberSlots=n=>nspell[n].split("-").map(s=>[s,num[s]]);
 const original=(o,v,i)=>{const t=refs.paths.find(p=>p.id===o).variants.find(x=>x.id===v).turns.find(t=>t.index===i);return {text:t.text,grammarIds:[...new Set([...t.grammar.targetMicroIds,...t.grammar.surfaceMicroIds,...t.grammar.learningPrerequisites])],lexical:t.lexical.map(z=>z.lexicalId?{surface:z.surface,lexicalId:z.lexicalId}:{surface:z.surface,generator:z.generator})}};
 const say=(id,model,expectedSlots,onCorrect,alternatives=[])=>({id,kind:"learner_speech",model,expectedSlots,onCorrect,onIncorrect:"remediate",alternatives});
 const audio=(id,line,next)=>({id,kind:"npc_audio",line,next});
 const action=(id,promptRu,expectedSlots,onCorrect)=>({id,kind:"learner_action",promptRu,responseType:"free_entry_or_unlabeled_action",expectedSlots,onCorrect,onIncorrect:"remediate"});
 const obs=(modality,slot,requiredSteps,expected)=>({modality,slot,requiredSteps,expected});
 const configs={
 "hotel-front-desk-night":{place:"Городской отель после вечернего приезда",problem:"noisy",old:[21,23],hours:[9,10],minutes:[30,45],names:["Dana","Lee"]},
 "hotel-annex-reception":{place:"Гостиничный корпус у вокзала",problem:"cold",old:[24,25],hours:[7,11],minutes:[45,30],names:["Robin","Kim"]},
 "hotel-housekeeping-desk":{place:"Небольшой отель после дневного заселения",problem:"dirty",old:[26,28],hours:[8,12],minutes:[30,45],names:["Casey","Jules"]}
 };
 const dirty=lex.entries.find(x=>x.expression.toLowerCase()==="dirty"&&x.band!=="B1");
 if(!dirty)throw Error("dirty sense absent");
 const runs=[];
 for(const t of bank.tasks){
  let steps,observations,role,truth,contextId=t.contextId;
  if(t.outcomeId==="A202"){
   const h=configs[t.contextId],group=bank.tasks.filter(x=>x.contextId===t.contextId),i=group.findIndex(x=>x.id===t.id),name=h.names[i],room=h.old[i],hour=h.hours[i],minute=h.minutes[i],checkout=hour+":"+minute,problem=h.problem,trait=t.visibleFactor,newRoom=t.authorPrivate.hiddenValue;
   role=h.place+". У тебя есть бронь на имя "+name+". Сначала заселись и выясни номер и время выезда. После заселения появится проблема; сообщи о ней администратору и согласуй замену.";
   const identify=ln("My name is "+name+".",["G13.name","G02.my"],[["my","L-P06-003"],["name","L-A03-009"],["is","L-A01-007"]]);identify.lexical.push({surface:name.toLowerCase(),generator:"GEN-NAMES"});
   const oldRoom=ln("Room "+nspell[room]+".",["F06.compound"],[["room","L-U06-017"],...numberSlots(room)]);
   const time=ln("At "+nspell[hour]+" "+nspell[minute]+".",["G42.at","G42.digital"],[["at","L-C03-003"],...numberSlots(hour),...numberSlots(minute)]);
   const issue=ln("The room is "+(problem==="dirty"?"":"too ")+problem+".",["G21.pred","G18.the",...(problem==="dirty"?[]:["G51.too"])],[["the","L-A02-007"],["room","L-U06-017"],["is","L-A01-007"],...(problem==="dirty"?[]:[["too","L-E02-009"]]),[problem,problem==="cold"?"L-Z01-001":problem==="noisy"?"L-H01-012":dirty.id]]);
   steps=[say("reservation",original("A202","A",0),{reservation:true},"ask-name"),audio("ask-name",original("A202","A",1),"identity"),say("identity",identify,{identity:name},"initial-room"),audio("initial-room",oldRoom,"room-observe"),action("room-observe","Введи услышанный номер комнаты.",{room},"ask-checkout"),say("ask-checkout",original("A202","A",5),{intent:"ask_checkout"},"checkout-audio"),audio("checkout-audio",time,"checkout-observe"),action("checkout-observe","Установи время выезда на часах.",{checkout},"problem-card"),{id:"problem-card",kind:"world_event",promptRu:t.initialRoleCardRu,next:"problem"},say("problem",issue,{problem},"request"),...t.steps];
   observations=[obs("S","reservation",["reservation"],{reservation:true}),obs("S","identity",["identity"],{identity:name}),obs("I-oral","identity",["ask-name","identity","initial-room"],{identity:name}),obs("L","room",["initial-room","room-observe"],{room}),obs("L","checkout",["checkout-audio","checkout-observe"],{checkout}),obs("S","problem",["problem"],{problem}),obs("S","solution",["request"],{request:trait}),...t.observations];
   truth={reservation:true,identity:name,room,checkout,problem,solution:{request:trait,room:newRoom}};
  }else if(t.outcomeId==="A209"){
   const [task,time]=[t.authorPrivate.expected.task,t.authorPrivate.expected.time];
   role=t.initialRoleCardRu+" Сначала зафиксируй услышанное поручение в рабочем блокноте, затем устно согласуй его.";
   const taskStep={...t.steps.find(s=>s.id==="task"),next:"task-observe"};
   const timeStep={...t.steps.find(s=>s.id==="time"),next:"time-observe"};
   steps=[taskStep,action("task-observe","Отметь нужное действие на схеме помещения.",{task},"time"),timeStep,action("time-observe","Установи услышанный час на циферблате.",{time},"confirm"),...t.steps.filter(s=>!["task","time"].includes(s.id))];
   observations=[obs("L","task",["task","task-observe"],{task}),obs("L","time",["time","time-observe"],{time}),obs("S","task",["confirm"],{task}),obs("S","time",["confirm"],{time}),...t.observations];truth={task,time,confirmation:true};
  }else if(t.outcomeId==="B101"){
   const group=bank.tasks.filter(x=>x.contextId===t.contextId),i=group.findIndex(x=>x.id===t.id);
   const kind=i===0?"cheaper":"earlier",problem=kind==="cheaper"?"too expensive":"too late",v=kind==="cheaper"?"A":"B";
   // The visible card reveals neither obstacle nor answer. The proposal must address the actual heard obstacle.
   role=({"travel-agent-budget":"У турагента","airport-disruption-desk":"У стойки авиакомпании","telephone-rebooking":"При звонке в службу перебронирования"})[t.contextId]+". У тебя ограниченный бюджет и время. Сначала определи, какая проблема с рейсом. Объясни, почему исходный вариант не подходит, попроси подходящую альтернативу и согласуй конкретный рейс.";
   steps=[audio("problem-audio",original("B101",v,0),"problem-observe"),action("problem-observe","Укажи причину, которую сообщил сотрудник (цена или время).",{problem},"explain"),say("explain",original("B101",v,2),{constraint:kind},"propose"),...t.steps.map(s=>s.id==="propose"?{...s,model:original("B101",v,3),expectedSlots:{alternative:kind}}:s)];
   observations=[obs("L","problem",["problem-audio","problem-observe"],{problem}),obs("S","alternative",["propose"],{alternative:kind}),...t.observations.map(o=>o.modality==="I-oral"?{...o,expected:{...o.expected,alternative:kind}}:o)];truth={problem,alternative:kind,agreement:{flightNumber:t.authorPrivate.hiddenValue}};
  }else throw Error("unexpected component");
  const o=c.outcomes.find(x=>x.id===t.outcomeId),id=t.id.replace("07-","07-RUN-");
  runs.push({id,outcomeId:t.outcomeId,band:t.band,chapter:t.chapter,contextId,factId:"full:"+JSON.stringify(truth),componentId:t.id,initialRoleCardRu:role,authorPrivate:{truth},steps,observations,requirements:o.requirements,criticalSlots:o.criticalSlots,creditPolicy:{status:"candidate_full_contract_not_validated_runtime_evidence",mode:"H0",H1Allowed:false,independentOnlyOnVerifiedCompleteRun:true,grammarMastery:false,phonology:false,retention:"new real context and facts, not same family variant",onError:"remediate; never count repeated known answer"},presentationPolicy:"Author-private fields, expectedSlots, models and correct transitions are inaccessible to learner. Only active stimulus and relevant prompt. Observed audio/action/speech verified by trusted adapter. No transcript/answer until response.",reviewStatus:"author_draft_semantic_and_runtime_review_pending"});
 }
 const collect=x=>Array.isArray(x)?x.flatMap(collect):x&&typeof x==="object"?(typeof x.text==="string"&&x.lexical&&x.grammarIds?[x]:Object.values(x).flatMap(collect)):[];
 for(const r of runs){
   const lines=collect(r.steps);
   r.dependencies={microIds:[...new Set(lines.flatMap(q=>q.grammarIds))].sort(),lexical:[...new Map(lines.flatMap(q=>q.lexical).filter(q=>q.lexicalId).map(q=>[q.lexicalId+":"+q.surface,q])).values()].sort((a,b)=>{let x=a.lexicalId+":"+a.surface,y=b.lexicalId+":"+b.surface;return x<y?-1:x>y?1:0}),generators:[...new Set(lines.flatMap(q=>q.lexical).map(x=>x.generator).filter(Boolean))]};
 }
 const checks=[];function check(id,ok){checks.push({id,passed:!!ok});if(!ok)throw Error(id)}
 check("24_unique_full_run_candidates",runs.length===24&&new Set(runs.map(x=>x.id)).size===24);
 check("component_referenced_once",new Set(runs.map(x=>x.componentId)).size===bank.tasks.length);
 check("all_required_pairs_exact",runs.every(r=>{const required=Object.entries(r.requirements).flatMap(([m,slots])=>slots.map(s=>m+":"+s));const actual=r.observations.map(o=>o.modality+":"+o.slot);return required.length===actual.length&&new Set(actual).size===actual.length&&required.every(p=>actual.includes(p))}));
 check("all_critical_facts_present",runs.every(r=>r.criticalSlots.every(s=>Object.hasOwn(r.authorPrivate.truth,s))));
 check("observation_refs_resolve",runs.every(r=>r.observations.every(o=>o.requiredSteps.every(s=>r.steps.some(x=>x.id===s)))));
 check("all_steps_unique_and_edges_valid",runs.every(r=>new Set(r.steps.map(s=>s.id)).size===r.steps.length&&r.steps.every(s=>[s.next,s.onCorrect,s.onIncorrect].filter(Boolean).every(id=>["complete","remediate"].includes(id)||r.steps.some(x=>x.id===id)))));
 check("listening_has_audio_before_action",runs.every(r=>r.observations.filter(o=>o.modality==="L").every(o=>{let s=o.requiredSteps.map(id=>r.steps.find(x=>x.id===id));return s[0].kind==="npc_audio"&&s.some(x=>x.kind==="learner_action")})));
 check("speaking_not_button",runs.every(r=>r.observations.filter(o=>o.modality==="S"||o.modality==="I-oral").every(o=>o.requiredSteps.some(id=>r.steps.find(x=>x.id===id).kind==="learner_speech"))));
 check("interaction_has_npc_and_speech",runs.every(r=>r.observations.filter(o=>o.modality==="I-oral").every(o=>o.requiredSteps.some(id=>r.steps.find(x=>x.id===id).kind==="npc_audio"))));
 const invalid=runs.flatMap(r=>collect(r.steps).flatMap(q=>q.lexical.filter(z=>{if(z.generator)return z.generator!=="GEN-NAMES";const e=words.get(z.lexicalId);const norm=s=>s.toLowerCase().replace(/[-?!.,]/g," ").replace(/\s+/g," ").trim();return !e||![e.expression,...e.forms].map(norm).includes(norm(z.surface));})));
 check("lexical_exact "+JSON.stringify(invalid),!invalid.length);
 check("grammar_known",runs.every(r=>r.dependencies.microIds.every(x=>mp.has(x))));
 check("grammar_chapter_due",runs.every(r=>r.dependencies.microIds.every(x=>map.micro.some(m=>m.id===x&&m.chapter<=r.chapter))));
 check("lexical_chapter_due",runs.every(r=>r.dependencies.lexical.every(x=>map.lexical.some(m=>m.key===lp.get(x.lexicalId).key&&m.chapter<=r.chapter))));
 check("unique_actual_full_facts",new Set(runs.map(r=>r.factId)).size===runs.length);
 check("3_contexts_per_outcome",["A202","A209","B101"].every(o=>new Set(runs.filter(r=>r.outcomeId===o).map(r=>r.contextId)).size===3));
 check("checkout_request_semantically_targeted",runs.filter(r=>r.outcomeId==="A202").every(r=>r.steps.find(s=>s.id==="ask-checkout").expectedSlots.intent==="ask_checkout"));
 check("B101_hidden_problem_matches_solution",runs.filter(r=>r.outcomeId==="B101").every(r=>r.authorPrivate.truth.alternative===(r.authorPrivate.truth.problem==="too expensive"?"cheaper":"earlier"))&&[...new Set(runs.filter(r=>r.outcomeId==="B101").map(r=>r.contextId))].every(ctx=>{const rows=runs.filter(r=>r.contextId===ctx);return new Set(rows.map(r=>r.initialRoleCardRu)).size===1&&new Set(rows.map(r=>r.authorPrivate.truth.problem)).size===2}));
 check("no_automatic_credit",runs.every(r=>!r.creditPolicy.grammarMastery&&!r.creditPolicy.phonology&&r.reviewStatus.includes("pending")));
 return {catalog:{version:"0.3",status:"full_pair_candidate_contracts_not_release_ready",sourceCommit:"b7a4e7afc2aac5f31d8ddfe9684af364e1896eaa",runs},report:{status:"structural_full_run_candidate_validation_only",checks,passed:checks.length,total:checks.length,runs:runs.length,outcomes:["A202","A209","B101"].map(o=>({id:o,runs:runs.filter(r=>r.outcomeId===o).length,contexts:3})),approvedIndependentRuns:0,stageAccepted:false}};
}
const d=Object.fromEntries(["06_ADAPTIVE_CONTRACT.json","07_COMPONENT_CANDIDATES.json","07_CAMPAIGN_MAP.json","03_LEXICAL_MAP.json","04_OUTCOME_AND_SKILL_PROBES_V2.json","02_GRAMMAR_CROSSWALK.json"].map(p=>[p,JSON.parse(fs.readFileSync(path.join(dir,p),'utf8'))]));
const {catalog,report}=buildRuns(d);
for(const [p,data] of [['07_FULL_RUN_CANDIDATES.json',catalog],['07_FULL_RUN_VALIDATION.json',report]]){const s=JSON.stringify(data,null,2)+'\n';if(process.argv.includes('--write'))fs.writeFileSync(path.join(dir,p),s);else if(fs.readFileSync(path.join(dir,p),'utf8')!==s)throw Error(p+' stale');}
console.log(report.passed+'/'+report.total+' full run structural checks PASS');
