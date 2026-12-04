import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
function buildOverlay(d){
 const c=d["06_ADAPTIVE_CONTRACT.json"],l=d["03_LEXICAL_MAP.json"],map=d["07_CAMPAIGN_MAP.json"],overlay=d["A09_DESIGN_AMENDMENTS.json"];
 const w=new Map(l.entries.map(x=>[x.id,x])),g=new Map(c.microProfiles.map(x=>[x.id,x])),lp=new Map(c.lexicalProfiles.map(x=>[x.id,x]));
 const dict={i:"L-P06-001",you:"L-P06-002",they:"L-A01-006",do:"L-A08-001","don't":"L-U05-010","have to":"L-E02-003",pay:"L-K02-029",the:"L-A02-007",deposit:"L-E07-006",rent:"L-E07-001",wait:"L-K02-021",call:"L-K02-031",open:"L-K02-024",close:"L-K02-025",door:"L-K04-006",window:"L-K04-007",come:"L-K02-003",help:"L-K02-020",bring:"L-R01-019",ticket:"L-P01-003",need:"L-P07-001",a:"L-A02-005",taxi:"L-K07-004",to:"L-U06-001",station:"L-K07-001",hotel:"L-K07-014",museum:"L-K07-017",please:"L-P09-001",yes:"L-P08-005",no:"L-P08-006",street:"L-K07-007",dollars:"L-T01-007","how much is it":"L-T01-018","can i pay by card":"L-U05-027","in cash":"L-T01-017",can:"L-A08-003",have:"L-P07-002","i'd like":"L-A08-004",sandwiches:"L-K05-018",salads:"L-K05-017",eat:"L-R01-016",eggs:"L-K05-008",cheese:"L-K05-009",nuts:"L-E03-003",contain:"L-U01-016",without:"L-C04-002","no thanks":"L-R02-013","can i have the bill":"L-U05-028",one:"L-P10-002",two:"L-P10-003",three:"L-P10-004",four:"L-P10-005",five:"L-P10-006",six:"L-P10-007",seven:"L-P10-008",eight:"L-P10-009",nine:"L-P10-010",twenty:"L-P11-010",thirty:"L-P12-001",forty:"L-P12-002",fifty:"L-P12-003",sixty:"L-P12-004",seventy:"L-P12-005",eighty:"L-P12-006"};
 const spell={2:"two",3:"three",4:"four",5:"five",26:"twenty-six",62:"sixty-two",47:"forty-seven",74:"seventy-four",38:"thirty-eight",83:"eighty-three",28:"twenty-eight",40:"forty",31:"thirty-one",45:"forty-five",32:"thirty-two",56:"fifty-six",22:"twenty-two",34:"thirty-four",27:"twenty-seven",41:"forty-one",35:"thirty-five",52:"fifty-two"};
 const proper=new Set(["oak","maple","river"]);
 const line=(text,grammarIds)=>{let s=text.toLowerCase().replace(/[.?!,]/g,"").replace(/-/g," ");for(const phrase of ["can i pay by card","can i have the bill","how much is it","have to","i'd like","no thanks","in cash"])s=s.replaceAll(phrase,phrase.replaceAll(" ","_"));return {text,grammarIds,lexical:s.split(/\s+/).filter(Boolean).map(z=>{const surface=z.replaceAll("_"," ");return proper.has(surface)?{surface,generator:"GEN-PLACE-NAMES"}:{surface,lexicalId:dict[surface]}})}};
 const say=(id,model,expected,onCorrect,onIncorrect="remediate")=>({id,kind:"learner_speech",model,expected,onCorrect,onIncorrect});
 const audio=(id,stimulus,next)=>({id,kind:"npc_audio",stimulus,next});
 const observe=(id,promptRu,expected,onCorrect)=>({id,kind:"learner_action",promptRu,responseType:"free_entry_or_independent_action",expected,onCorrect,onIncorrect:"remediate"});
 const obs=(modality,slot,steps,expected)=>({modality,slot,steps,expected});
 const yes=line("Yes.",["F02.yesno"]), no=line("No.",["F02.yesno"]);
 const tasks=[];
 for(const h of [
 {ctx:"taxi-station-rank",place:"station",placeRu:"вокзал",street:"Oak",number:26,other:62,payment:"card",payRu:"картой",prices:[28,40],scene:"Поездка с городской стоянки такси."},
 {ctx:"taxi-hotel-pickup",place:"hotel",placeRu:"гостиница",street:"Maple",number:47,other:74,payment:"cash",payRu:"наличными",prices:[31,45],scene:"Заказ машины у стойки транспортной службы."},
 {ctx:"taxi-museum-return",place:"museum",placeRu:"музей",street:"River",number:38,other:83,payment:"card",payRu:"картой",prices:[32,56],scene:"Возвращение в центр на такси."}
 ])for(const mismatch of [false,true])for(const price of h.prices){
  const wanted=h.number+" "+h.street+" Street",heard=(mismatch?h.other:h.number)+" "+h.street+" Street",branch=mismatch?"mismatch":"match",actual=mismatch?h.other:h.number;
  const addr=n=>spell[n][0].toUpperCase()+spell[n].slice(1)+" "+h.street+" Street";
  const request=line("I need a taxi. To the "+h.place+", please.",["G09.need","G31.destination","G18.the"]);
  const payment=h.payment==="card"?line("Can I pay by card?",["G31.pay"]):line("Can I pay in cash?",["G31.pay"]);
  const steps=[say("destination",request,{destination:h.place},"address"),say("address",line(addr(h.number)+".",["F06.compound"]),{address:wanted},"heard"),audio("heard",line(addr(actual)+"?",["F06.compound"]),"observe-address"),observe("observe-address","Введи адрес, который действительно произнёс водитель.",{heardAddress:heard},"repair"),say("repair",mismatch?line("No. "+addr(h.number)+", please.",["F02.yesno","F06.compound","F02.please"]):yes,{decision:mismatch?"correct":"confirm",address:wanted},"ack-address"),audio("ack-address",line(addr(h.number)+".",["F06.compound"]),"verify-address"),observe("verify-address","Отметь, совпал ли подтверждённый адрес с нужным.",{resolved:true},"ask-price"),say("ask-price",line("How much is it?",["G41.is"]),{intent:"ask_price"},"price"),audio("price",line(spell[price][0].toUpperCase()+spell[price].slice(1)+" dollars.",["G41.currency","F06.compound"]),"observe-price"),observe("observe-price","Введи услышанную стоимость в долларах.",{price},"payment"),say("payment",payment,{payment:h.payment},"ack-payment"),audio("ack-payment",yes,"complete")];
  const observations=[obs("S","destination",["destination"],{destination:h.place}),obs("S","address",["address"],{address:wanted}),obs("L","repair",["heard","observe-address"],{heardAddress:heard}),obs("S","repair",["repair"],{decision:mismatch?"correct":"confirm",address:wanted}),...(mismatch?[obs("I-oral","repair",["heard","observe-address","repair","ack-address","verify-address"],{address:wanted,resolved:true})]:[]),obs("L","price",["price","observe-price"],{price}),obs("S","payment",["payment"],{payment:h.payment}),obs("I-oral","payment",["payment","ack-payment"],{payment:h.payment})];
  tasks.push({id:"07-A09-A201-"+h.ctx+"-"+branch+"-"+price,pathId:"A201",band:"A2",chapter:16,contextId:h.ctx,visibleKey:h.ctx,branch,roleCardRu:h.scene+" Нужна машина: "+h.placeRu+", "+wanted+". Оплата "+h.payRu+". Цена неизвестна.",hidden:{heardAddressCorrect:!mismatch,heardAddress:heard,price},truth:{destination:h.place,address:wanted,price,repair:{heard,resolved:true},payment:h.payment},steps,observations,completion:mismatch?"full_outcome_candidate":"partial_no_repair_credit"});
 }
 for(const h of [
 {ctx:"food-lunch-counter",dish:"sandwiches",dishKey:"sandwich",qty:4,ingredient:"eggs",role:"В кафе у вокзала закажи четыре сэндвича. Вымышленный герой не ест яйца.",bills:[22,34]},
 {ctx:"food-market-cafe",dish:"salads",dishKey:"salad",qty:2,ingredient:"cheese",role:"В кафе на рынке закажи два салата. Вымышленный герой не ест сыр.",bills:[27,41]},
 {ctx:"food-evening-canteen",dish:"sandwiches",dishKey:"sandwich",qty:3,ingredient:"nuts",role:"В столовой вечером закажи три сэндвича. Вымышленный герой не ест орехи.",bills:[35,52]}
 ])for(const branch of ["clear","replacement_clear","replacement_unavailable"])for(const bill of branch==="replacement_unavailable"?[null]:h.bills){
  const qty=spell[h.qty],plural=h.dish==="sandwiches"?"G16.es":"G16.s",ingredient=h.ingredient,present=branch!=="clear",cancel=branch==="replacement_unavailable";
  const order=line("I'd like "+qty+" "+h.dish+", please.",["G32.noun",plural,"F05.say","F02.please"]);
  const restriction=line("I don't eat "+ingredient+".",["G24.dont","G01.subject"]);
  const question=line("Do they contain "+ingredient+"?",["G26.plural"]);
  const absent=line("No "+ingredient+".",["F02.yesno"]),has=line("They contain "+ingredient+".",["G22.plural"]);
  const accept=line("Yes. "+qty[0].toUpperCase()+qty.slice(1)+" "+h.dish+" without "+ingredient+", please.",["F02.yesno",plural,"F05.say","F02.please"]);
  const change=line("No, thanks. Can I have "+qty+" "+h.dish+" without "+ingredient+"?",["F02.yesno","G31.have",plural,"F05.say"]);
  const steps=[say("order",order,{dish:h.dishKey,quantity:h.qty},"restriction"),say("restriction",restriction,{ingredient,excluded:true},"question"),say("question",question,{ingredient,intent:"check_content"},"first-audio"),audio("first-audio",present?has:absent,"first-observe"),observe("first-observe","Содержится ли исключённый продукт в заказе?",{ingredientPresent:present},present?"change":"accept")];
  if(present)steps.push(say("change",change,{dish:h.dishKey,quantity:h.qty,without:ingredient},"second-audio"),audio("second-audio",cancel?has:absent,"second-observe"),observe("second-observe","Что сотрудник сказал после просьбы заменить заказ?",{ingredientPresent:cancel},cancel?"cancel":"accept"));
  if(cancel)steps.push(say("cancel",line("No, thanks.",["F02.yesno"]),{decision:"cancel"},"complete"));
  else steps.push(say("accept",accept,{decision:"accept",dish:h.dishKey,quantity:h.qty,without:ingredient},"ask-bill"),say("ask-bill",line("Can I have the bill, please?",["G31.bill","F02.please"]),{intent:"ask_bill"},"bill-audio"),audio("bill-audio",line(spell[bill][0].toUpperCase()+spell[bill].slice(1)+" dollars.",["G41.currency","F06.compound"]),"bill-observe"),observe("bill-observe","Введи сумму счёта в долларах.",{bill},"complete"));
  const sequence=["question","first-audio","first-observe",...(present?["change","second-audio","second-observe"]:[]),cancel?"cancel":"accept"];
  const observations=[obs("S","dish",["order"],{dish:h.dishKey}),obs("S","quantity",["order"],{quantity:h.qty}),obs("S","restriction",["restriction"],{ingredient,excluded:true}),obs("L","confirmation",["first-audio","first-observe",...(present?["second-audio","second-observe"]:[])],{firstPresent:present,finalPresent:cancel}),obs("S","confirmation",[cancel?"cancel":"accept"],{decision:cancel?"cancel":"accept"}),obs("I-oral","confirmation",sequence,{decision:cancel?"cancel":"accept",firstPresent:present,finalPresent:cancel}),...(!cancel?[obs("L","bill",["bill-audio","bill-observe"],{bill})]:[])];
  tasks.push({id:"07-A09-A203-"+h.ctx+"-"+branch+"-"+(bill??"cancel"),pathId:"A203",band:"A2",chapter:16,contextId:h.ctx,visibleKey:h.ctx,branch,roleCardRu:h.role+" Проверь состав. Если исключённый продукт есть, попроси замену; при невозможности откажись. Сумма неизвестна.",hidden:{ingredientOutcome:branch,bill},truth:{dish:h.dishKey,quantity:h.qty,restriction:ingredient,confirmation:{firstPresent:present,finalPresent:cancel,decision:cancel?"cancel":"accept"},bill},steps,observations,completion:cancel?"partial_valid_refusal_no_bill":"full_outcome_candidate"});
 }
 const obligationConfigs=[
 ["S-HOM-06","rent-office-deposit","pay the deposit","В вымышленном договоре нужно выяснить, обязателен ли залог."],
 ["S-HOM-06","rent-office-rent","pay the rent","У управляющего уточни, нужно ли оплачивать условную аренду в данной учебной ситуации."],
 ["S-HOM-06","housing-repair-access","open the door","У управляющего выясни, обязательно ли открывать дверь мастеру в вымышленном сценарии."],
 ["S-WRK-07","workshop-start","open the window","На вымышленной смене спроси, обязательно ли открывать окно."],
 ["S-WRK-07","office-handover","close the door","При передаче смены уточни, обязательно ли закрывать дверь."],
 ["S-WRK-07","stockroom-delivery","bring the ticket","На учебном складе уточни, обязательно ли принести талон."],
 ["S-IND-06","visitor-desk","wait","У стойки посетителей выясни, обязательно ли ждать."],
 ["S-IND-06","service-center","come","В сервисном центре выясни, обязательно ли приходить."],
 ["S-IND-06","community-office","call","В общественном центре уточни, обязательно ли звонить."]
 ];
 for(const [pathId,contextId,action,role] of obligationConfigs)for(const required of [true,false]){
  const branch=required?"required":"not_required",gram=["G62.q","G01.subject",...(action.includes("the ")?["G18.the"]:[])],responseGrammar=[required?"G62.have":"G62.dont","G01.subject",...(action.includes("the ")?["G18.the"]:[])];
  const steps=[say("question",line("Do I have to "+action+"?",gram),{intent:"ask_obligation",action},"answer"),audio("answer",line("You "+(required?"":"don't ")+"have to "+action+".",responseGrammar),"observe"),observe("observe","Это обязательно, необязательно или запрещено?",{obligation:branch},"complete")];
  tasks.push({id:"07-A09-"+pathId+"-"+contextId+"-"+branch,pathId,band:"A2",chapter:map.paths.find(x=>x.id===pathId).chapter,contextId,visibleKey:contextId,branch,roleCardRu:role+" Ответ заранее неизвестен.",hidden:{obligation:branch},truth:{action,obligation:branch},steps,observations:[obs("L","obligation",["answer","observe"],{obligation:branch}),obs("S","question",["question"],{intent:"ask_obligation",action})],completion:"component_candidate_not_full_C_credit"});
 }
 const checks=[];function check(id,ok){checks.push({id,passed:!!ok});if(!ok)throw Error(id)}
 const collect=t=>t.steps.flatMap(s=>[s.model,s.stimulus].filter(Boolean));
 for(const t of tasks){t.factId=JSON.stringify(t.truth);t.overlayVersion="2.1-audit";t.authorValidated=false;t.status="new_overlay_candidate_not_active_registry";t.support={independent:"H0",H1Allowed:false,afterError:"guided remediation; use a different unexposed case"};t.dependencies={microIds:[...new Set(collect(t).flatMap(x=>x.grammarIds))].sort(),lexical:[...new Map(collect(t).flatMap(x=>x.lexical).map(x=>[(x.lexicalId||x.generator)+":"+x.surface,x])).values()]};t.presentationPolicy="Select hidden factor independently within visibleKey; only role card and active stimulus; never reveal truth, expected answers or branch before response. No medical/legal advice; fiction only."}
 const invalid=tasks.flatMap(t=>collect(t).flatMap(s=>s.lexical.filter(z=>{if(z.generator)return z.generator!=="GEN-PLACE-NAMES";const e=w.get(z.lexicalId);const norm=x=>x.toLowerCase().replace(/[.?!,]/g,"").trim();return !e||![e.expression,...e.forms].map(norm).includes(norm(z.surface));})));
 check("45_unique_cases",tasks.length===45&&new Set(tasks.map(x=>x.id)).size===45);
 check("all_five_overlay_families",overlay.families.every(f=>tasks.some(t=>t.pathId===f.pathId)));
 check("three_contexts_per_family",overlay.families.every(f=>new Set(tasks.filter(t=>t.pathId===f.pathId).map(t=>t.contextId)).size===3));
 check("same_visible_card_vary_hidden", [...new Set(tasks.map(t=>t.pathId+"|"+t.contextId))].every(k=>{const rows=tasks.filter(t=>t.pathId+"|"+t.contextId===k);return new Set(rows.map(t=>t.roleCardRu)).size===1&&new Set(rows.map(t=>t.branch)).size>1}));
 check("exact_surface "+JSON.stringify(invalid),!invalid.length);
 check("known_grammar",tasks.every(t=>t.dependencies.microIds.every(x=>g.has(x))));
 check("grammar_placement",tasks.every(t=>t.dependencies.microIds.every(x=>map.micro.some(m=>m.id===x&&m.chapter<=t.chapter))));
 check("lexical_placement",tasks.every(t=>t.dependencies.lexical.every(x=>x.generator||map.lexical.some(m=>m.key===lp.get(x.lexicalId).key&&m.chapter<=t.chapter))));
 check("all_edges_and_steps",tasks.every(t=>new Set(t.steps.map(s=>s.id)).size===t.steps.length&&t.steps.every(s=>[s.next,s.onCorrect,s.onIncorrect].filter(Boolean).every(id=>["complete","remediate"].includes(id)||t.steps.some(x=>x.id===id)))&&t.observations.every(o=>o.steps.every(id=>t.steps.some(s=>s.id===id)))));
 check("listening_needs_audio_and_action",tasks.every(t=>t.observations.filter(o=>o.modality==="L").every(o=>o.steps.some(id=>t.steps.find(s=>s.id===id).kind==="npc_audio")&&o.steps.some(id=>t.steps.find(s=>s.id===id).kind==="learner_action"))));
 check("oral_observation_requires_speech",tasks.every(t=>t.observations.filter(o=>["S","I-oral"].includes(o.modality)).every(o=>o.steps.some(id=>t.steps.find(s=>s.id===id).kind==="learner_speech"))));
 check("correct_taxi_never_repair_credit",tasks.filter(t=>t.pathId==="A201").every(t=>t.observations.some(o=>o.modality==="I-oral"&&o.slot==="repair")===(t.branch==="mismatch")));
 check("canceled_food_never_bill_credit",tasks.filter(t=>t.pathId==="A203").every(t=>t.observations.some(o=>o.modality==="L"&&o.slot==="bill")===(t.branch!=="replacement_unavailable")));
 check("complete_candidates_cover_all_pairs",tasks.filter(t=>t.completion==="full_outcome_candidate").every(t=>{const o=c.outcomes.find(x=>x.id===t.pathId);return Object.entries(o.requirements).every(([ch,slots])=>slots.every(slot=>t.observations.some(x=>x.modality===ch&&x.slot===slot)))}));
 check("price_independent_of_taxi_branch",tasks.filter(t=>t.pathId==="A201").every(t=>tasks.some(x=>x.pathId===t.pathId&&x.contextId===t.contextId&&x.branch!==t.branch&&x.hidden.price===t.hidden.price)));
 check("obligation_not_prohibition",tasks.filter(t=>t.hidden.obligation).every(t=>["required","not_required"].includes(t.hidden.obligation)));
 check("no_id_collision_existing_registry",tasks.every(t=>!c.overlayCases[t.pathId]?.some(x=>x.id===t.id)));
 check("new_registry_not_activated",tasks.every(t=>!t.authorValidated&&t.status==="new_overlay_candidate_not_active_registry"));
 const registry=Object.fromEntries(overlay.families.map(f=>[f.pathId,tasks.filter(t=>t.pathId===f.pathId).map(t=>({id:t.id,visibleKey:t.visibleKey,branch:t.branch}))]));
 return {bank:{version:"0.5",sourceCommit:"8c1cb85ab80b7912ccb0703de36ca262d2cda127",status:"new_overlay_candidate_contracts_not_active",tasks,proposedRegistryExtension:registry,policy:"Stage06 registry remains unchanged until semantic review and explicit activation. New cases use the 2.1-audit branch semantics; unknown IDs still rejected by current engine."},report:{status:"structural_overlay_candidate_checks_only",checks,passed:checks.length,total:checks.length,cases:tasks.length,fullOutcomeCandidates:tasks.filter(t=>t.completion==="full_outcome_candidate").length,counts:Object.fromEntries(overlay.families.map(f=>[f.pathId,tasks.filter(t=>t.pathId===f.pathId).length])),approvedIndependentTasks:0,stageAccepted:false}};
}
const d=Object.fromEntries(["06_ADAPTIVE_CONTRACT.json","03_LEXICAL_MAP.json","07_CAMPAIGN_MAP.json","A09_DESIGN_AMENDMENTS.json"].map(p=>[p,JSON.parse(fs.readFileSync(path.join(dir,p),'utf8'))]));
const {bank,report}=buildOverlay(d);
for(const [p,data] of [['07_OVERLAY_CANDIDATES.json',bank],['07_OVERLAY_VALIDATION.json',report]]){const s=JSON.stringify(data,null,2)+'\n';if(process.argv.includes('--write'))fs.writeFileSync(path.join(dir,p),s);else if(fs.readFileSync(path.join(dir,p),'utf8')!==s)throw Error(p+' stale');}
console.log(report.passed+'/'+report.total+' overlay candidate checks PASS');
