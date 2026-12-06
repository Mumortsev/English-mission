// Stage 08 campaign authoring check; not the final semantic acceptance gate.
import fs from 'node:fs';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
function validateCampaign(src,c0,drafts,sp,a09,pathFiles,adaptation){
 const checks=[];const check=(n,v)=>{if(!v)throw Error(n);checks.push(n)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),unique=a=>new Set(a).size===a.length,canonical=a=>[...new Set(a)].sort();
 const drafted=drafts.flatMap(x=>x.chapters),c00=src.chapters[0],sourceSteps=src.chapters.flatMap(c=>c.episodes.flatMap(e=>e.steps)),authSteps=drafted.flatMap(c=>c.episodes.flatMap(e=>e.steps)),firstSteps=c0.episodes.flatMap(e=>e.steps),allSteps=[...firstSteps,...authSteps],map=new Map(pathFiles.flatMap(p=>p.paths).map(p=>[p.id,p]));
 const placements=e=>e.map(x=>({id:x.id,activation:x.activation,channels:x.channels,entry:x.entry}));
 check("18_chapters",eq([c0.chapter,...drafted.map(x=>x.id)],src.chapters.map(x=>x.id))&&src.chapters.length===18);
 check("45_episodes",eq([...c0.episodes,...drafted.flatMap(c=>c.episodes)].map(e=>e.id),src.chapters.flatMap(c=>c.episodes.map(e=>e.id)))&&src.chapters.flatMap(c=>c.episodes).length===45);
 check("128_situations",eq(allSteps.map(t=>t.id),sourceSteps.map(t=>t.id))&&sourceSteps.length===128&&unique(allSteps.map(t=>t.id)));
 check("spine_exact",eq(sp.chapters.map(c=>[c.id,c.title,c.entryState,c.exitState,c.next,c.optionalNext,c.episodes.map(e=>[e.id,e.entryState,e.exitState,e.situationIds])]),src.chapters.map(c=>[c.id,c.title,c.entryState,c.exitState,c.next,c.optionalNext,c.episodes.map(e=>[e.id,e.entryState,e.exitState,e.steps.map(t=>t.id)])])));
 check("authored_spine",sp.chapters.every(c=>c.openingRu&&c.endingRu&&c.bridgeRu&&c.episodes.every(e=>e.openingRu&&e.endingRu)));
 check("roles",sp.characters.length===15&&eq(canonical(sp.characters.map(x=>x.role)),canonical(src.roles))&&sp.characters.every(x=>x.name&&x.description&&x.appearance));
 check("exact_chapter_boundaries",drafted.every((c,i)=>{const r=src.chapters[i+1];return c.title===r.title&&c.band===r.band&&c.entryState===r.entryState&&c.exitState===r.exitState&&c.next===r.next&&(c.optionalNext??null)===r.optionalNext&&(c.optional??false)===r.optional}));
 check("exact_episode_boundaries",drafted.every((c,i)=>c.episodes.every((e,j)=>{const r=src.chapters[i+1].episodes[j];return e.id===r.id&&e.entryState===r.entryState&&e.exitState===r.exitState&&e.role===r.actorRole&&e.location===r.location&&eq(e.carry,r.carry)&&e.learningRef===r.learning.placementRef})));
 check("exact_grammar_placement",drafted.every((c,i)=>c.episodes.every((e,j)=>eq(e.grammar,placements(src.chapters[i+1].episodes[j].learning.grammar))))&&c0.episodes.every((e,i)=>eq(placements(e.learning.grammar),placements(c00.episodes[i].learning.grammar))));
 check("exact_lexical_placement",drafted.every((c,i)=>c.episodes.every((e,j)=>eq(e.lexical,placements(src.chapters[i+1].episodes[j].learning.lexical))))&&c0.episodes.every((e,i)=>eq(placements(e.learning.lexical),placements(c00.episodes[i].learning.lexical))));
 const e1=drafted.flatMap(c=>c.episodes),g=canonical([...c0.episodes.flatMap(e=>e.learning.grammar.map(x=>x.id)),...e1.flatMap(e=>e.grammar.map(x=>x.id))]),l=canonical([...c0.episodes.flatMap(e=>e.learning.lexical.map(x=>x.id)),...e1.flatMap(e=>e.lexical.map(x=>x.id))]);
 check("354_grammar_ids",g.length===354);
 check("997_lexical_ids",l.length===997);
 check("exact_sources",allSteps.every((t,i)=>{const r=sourceSteps[i];return eq(t.source.requires,r.requires)&&eq(t.source.result,r.result)&&eq(t.source.criticalSlots,r.learningSource.criticalSlots)&&eq(t.source.skillIds,r.learningSource.skillIds)&&t.source.referencePath===r.referencePath&&t.source.rehearsalId==="07/SCENE/"+r.id&&eq(t.source.branchPolicy??t.source.branches,r.branches)&&map.has(r.id)}));
 check("assessment_anchors",drafted.every((c,i)=>eq(c.assessment,src.chapters[i+1].assessment)&&c.assessment.anchors.every(a=>a.storyRequired===false))&&c0.assessment.anchors.every(a=>a.storyRequired===false));
 check("all_authored_scenes",authSteps.every(t=>t.title&&t.settingRu&&t.goalRu&&t.successRu&&t.wrongRu&&t.assistedRu&&t.authorNote&&t.turns.length));
 check("story_no_credit",authSteps.every(t=>t.credit==="none")&&firstSteps.every(t=>t.screens.every(x=>x.credit==="none"))&&c0.exit.storyCompletionIsMastery===false);
 check("hidden_models",authSteps.every(t=>t.turns.every((x,i)=>x.index===i&&x.text&&(["S","W","A","C"].includes(x.mode)?x.visibility==="author_model_or_expected_hidden":x.mode==="L"?x.visibility==="audio_only_until_support":["R","H"].includes(x.mode)&&x.visibility==="visible_supported_input"))));
 const delta=authSteps.flatMap(t=>t.turns.filter(x=>["R","L","S","W","H"].includes(x.mode)&&!map.get(t.id).variants.some(v=>v.turns.some(q=>q.mode===x.mode&&q.text===x.text))).map(x=>[t.id,x.mode,x.text]));
 check("explicit_story_adaptations",eq(delta,adaptation.map(x=>x.slice(0,3)))&&adaptation.every(x=>x[3]));
 const byId=new Map(authSteps.map(t=>[t.id,t]));
 for(const id of ["S-HOM-06","S-WRK-07","S-IND-06"]){const f=a09.families.find(x=>x.pathId===id),v=byId.get(id).branchOverlay.variants;
 check("a09_"+id,eq(v.map(x=>[x.id,x.visibleKey,x.roleCardRu,x.question,x.audio,x.hidden,x.expected,x.credit]),f.cases.map(x=>[x.id,x.visibleKey,x.roleCardRu,x.question.text,x.audio.text,x.hidden,x.observation.expected,"none"]))&&v.length===4);}
 const food=byId.get("S-CAF-06").branchOverlay,replace=byId.get("S-CAF-07").branchOverlay,bill=byId.get("S-CAF-08").branchOverlay,finalFood=byId.get("S-IND-08").branchOverlay;
 check("ingredient_unknown_not_accepted",food.variants.length===3&&food.variants.find(x=>x.id==="unknown").observed==="unconfirmed"&&food.variants.every(x=>x.next==="S-CAF-07")&&replace.outcomes.length===3&&replace.outcomes.filter(x=>x.orderStatus==="accepted").length===1&&replace.outcomes.find(x=>x.orderStatus==="accepted").id==="replacement_clear"&&replace.outcomes.every(x=>x.next==="S-CAF-08"));
 check("cancel_no_bill",bill.variants.length===2&&bill.variants.find(x=>x.orderStatus==="cancelled").showBill===false&&bill.variants.find(x=>x.orderStatus==="cancelled").payment===false&&bill.variants.every(x=>x.credit==="none"&&x.commit==="foodResolution"));
 check("final_safe",finalFood.noBillCreditOnCancel===true&&finalFood.variants.length===3&&finalFood.variants.find(x=>x.id==="unknown").decision.includes("never accept unknown")&&byId.get("S-IND-08").turns.some(t=>t.mode==="L"&&t.text==="No nuts."));
 check("fixed_orders",byId.get("S-CAF-03").successRu.includes("не добавляем")&&byId.get("S-CAF-05").settingRu.includes("итог 20")&&byId.get("S-CAF-08").settingRu.includes("итог 26"));
 check("travel_continuity",sp.world.firstTrip.flight==="AB17"&&sp.world.secondTrip.flight==="CD27"&&sp.world.secondTrip.initialDate==="5 June"&&sp.world.secondTrip.correctedDate==="3 June"&&byId.get("S-TKT-08").successRu.includes("3 июня")&&byId.get("S-TAX-08").successRu.includes("не считается найденным")&&byId.get("S-AIR-08").successRu.includes("не «найден»"));
 check("optional_b1",src.chapters[16].next===null&&src.chapters[16].optionalNext==="CH17"&&drafted.at(-1).optional===true&&drafted.at(-1).entryState==="mainStoryComplete");
 const scenarioRuns=[];
 for(const strategy of ["correct","supported","unavailable_then_supported"]){
  const state=new Set(["decision"]);let transitions=0,repairs=0;
  for(const [i,t] of allSteps.entries()){
   const r=sourceSteps[i];if(!r.requires.every(k=>state.has(k)))throw Error("unmet "+r.id);
   // Wrong attempt and unavailable channel never create a result. Supported confirmation follows separately.
   const before=state.size;
   if(strategy!=="correct"){if(state.has(r.result.key))throw Error("premature result "+r.id);repairs++;if(state.size!==before)throw Error("wrong mutation "+r.id)}
   if(state.has(r.result.key))throw Error("duplicate "+r.id);state.add(r.result.key);transitions++;
   // Reopening a committed step only reads the result, does not create another object.
  }
  check("symbolic_route_"+strategy,state.has("mainStoryComplete")&&state.has("extensionComplete")&&transitions===128&&state.size===129);
  scenarioRuns.push({strategy,transitions,repairs,scope:"symbolic story results only, not implemented gameplay"});
 }
 return {checks,coverage:{chapters:18,episodes:45,situations:128,grammarIds:g.length,lexicalIds:l.length,authoredTurnsCH01to17:authSteps.reduce((n,t)=>n+t.turns.length,0),ch00Screens:firstSteps.flatMap(t=>t.screens).length,explicitAdaptedTurns:delta.length},scenarioRuns,stageAccepted:false,scope:"structural_source_binding_and_symbolic_routes_not_semantic_or_runtime_acceptance"};
}
const [src,c0,d1,d2,d3,sp,a09,...pf]=["07_STORY_INTEGRATION.json","08_CH00_SCENARIO.json","08_SCENARIO_CH01_CH08.json","08_SCENARIO_CH09_CH12.json","08_SCENARIO_CH13_CH17.json","08_CAMPAIGN_NARRATIVE.json","A09_DESIGN_AMENDMENTS.json","04_PATH_CONTRACTS_01.json","04_PATH_CONTRACTS_02.json","04_PATH_CONTRACTS_03.json","04_PATH_CONTRACTS_04.json"].map(read);
const adaptation=[
  [
    "S-AIR-02",
    "S",
    "My name is {{profile.ticketName}}.",
    "Имя из подтверждённой сюжетной карточки; та же формула My name is; source A/B unchanged."
  ],
  [
    "S-TAX-01",
    "S",
    "I need a taxi. To the hotel, please.",
    "Гостиница — утверждённая цель эпизода 07, вместо station/airport в учебных A/B; hotel — имеющийся словарный ключ, при незнании поддержка."
  ],
  [
    "S-HOT-01",
    "S",
    "My name is {{profile.ticketName}}.",
    "Имя из профиля для той же вымышленной брони."
  ],
  [
    "S-SOC-01",
    "S",
    "My name is {{profile.ticketName}}. What's your name?",
    "Сохранена формула; имя из профиля."
  ],
  [
    "S-SOC-04",
    "S",
    "I live in Westbridge. I work at the office.",
    "Имя вымышленного города вместо York; не оценивать произношение незнакомого собственного имени."
  ],
  [
    "S-WRK-01",
    "S",
    "I am {{profile.ticketName}}. I work at the office.",
    "Сохранена формула, персонализировано имя."
  ],
  [
    "S-TKT-04",
    "R",
    "Flight number: CD27. Date: 5 June. Departure time: 10:30.",
    "Новый документ CD27, июнь уже существует в source B; отличить от первого AB17."
  ],
  [
    "S-TKT-06",
    "R",
    "Flight number: CD27.",
    "Код того же нового рейса, не прежний AB17."
  ],
  [
    "S-DIG-03",
    "R",
    "2 June. 10:30.",
    "Встреча перед короткой поездкой; date card not new target."
  ],
  [
    "S-TIM-04",
    "L",
    "On the second of June.",
    "Дата встречи из S-DIG-03; source B подтверждает модель of June, second — поддержанная порядковая форма, сверить точный учебный ключ при дальнейшей редактуре."
  ],
  [
    "S-TKT-08",
    "R",
    "Date: 5 June.",
    "Совпадает с первоначальным новым билетом CD27; после исправления 3 June."
  ],
  [
    "S-CAF-07",
    "S",
    "Does it contain nuts?",
    "Та же формула, что S-CAF-06 и A09 F05; обязательная новая проверка состава замены."
  ],
  [
    "S-CAF-07",
    "L",
    "No nuts.",
    "Явное подтверждение замены по A09 F05; при неизвестности отказаться."
  ],
  [
    "S-IND-08",
    "L",
    "No nuts.",
    "Явное подтверждение ограничения вместо неоднозначного No, по A09 F05."
  ]
];
const result=validateCampaign(src,c0,[d1,d2,d3],sp,a09,pf,adaptation);
const mutations=[["missing_chapter",x=>x.drafts[2].chapters.pop()],
["wrong_order",x=>x.drafts[0].chapters[0].episodes[0].steps.reverse()],
["missing_grammar",x=>x.drafts[0].chapters[0].episodes[0].grammar.pop()],
["changed_slot",x=>x.drafts[0].chapters[0].episodes[0].steps[0].source.criticalSlots.pop()],
["premature_credit",x=>x.drafts[0].chapters[0].episodes[0].steps[0].credit="W"],
["visible_model",x=>x.drafts[0].chapters[0].episodes[0].steps[0].turns.at(-1).visibility="visible_supported_input"],
["unregistered_dialogue",x=>x.drafts[0].chapters[0].episodes[0].steps[0].turns[0].text="What is your address?"],
["wrong_b1",x=>x.drafts[2].chapters.at(-1).optional=false],
["no_optional_rule",x=>x.drafts[2].chapters.find(c=>c.id==="CH15").episodes[0].steps.find(t=>t.id==="S-HOM-06").branchOverlay.variants.pop()],
["unsafe_order",x=>x.drafts[2].chapters[0].episodes[0].steps[1].branchOverlay.outcomes[2].orderStatus="accepted"],
["cancel_bill",x=>x.drafts[2].chapters[0].episodes[0].steps[2].branchOverlay.variants[1].showBill=true],
["wrong_spine_transition",x=>x.sp.chapters[4].next="CH06"]];
const rejected=[];for(const [id,mut] of mutations){const x=structuredClone({c0,drafts:[d1,d2,d3],sp});mut(x);try{validateCampaign(src,x.c0,x.drafts,x.sp,a09,pf,adaptation);throw Error('mutation accepted: '+id)}catch(e){if(String(e).includes('mutation accepted'))throw e;rejected.push({id,rejectedBy:e.message})}}
console.log(JSON.stringify({...result,rejected},null,2));
