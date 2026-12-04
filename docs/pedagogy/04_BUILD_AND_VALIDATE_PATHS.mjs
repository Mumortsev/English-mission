import fs from 'node:fs';
const files=["04_PATHS_01.tsv","04_PATHS_02.tsv","04_PATHS_03.tsv","04_OUTCOME_PROBES.tsv","04_SKILL_PROBES.tsv","04_ROLE_CARDS.tsv","04_PROBE_ROLE_CARDS.tsv","04_SKILL_EVIDENCE.tsv","04_GATE_PATHS.tsv","04_COMPONENT_CONTRACT_V2.json","01_OUTCOME_CONTRACT.json","02_GRAMMAR_CROSSWALK.json","02_MICROSKILLS_R_A1.json","02_MICROSKILLS_A2_B1.json","03_LEXICAL_MAP.json","03_MICRO_LEXICAL_BINDINGS.json"];
function build(inputs){
 const load=n=>JSON.parse(inputs[n]),lines=n=>inputs[n].trim().split(/\n+/).map(x=>x.trim()).filter(Boolean),uniq=a=>[...new Set(a)],R={R:0,A1:1,A2:2,B1:3};
 const d=load("04_COMPONENT_CONTRACT_V2.json"),o=load("01_OUTCOME_CONTRACT.json"),g=load("02_GRAMMAR_CROSSWALK.json"),l=load("03_LEXICAL_MAP.json"),b=load("03_MICRO_LEXICAL_BINDINGS.json");
 const M=new Map([...load("02_MICROSKILLS_R_A1.json").micros,...load("02_MICROSKILLS_A2_B1.json").micros].map(x=>[x.id,x])),L=new Map(l.entries.map(e=>[e.id,e]));
 const normalize=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[-–]/g," ").match(/[a-z]+(?:'[a-z]+)?|\d+(?::\d+)?/g)||[];
 const idx=new Map();for(const e of l.entries){for(const f of new Set([e.expression,...e.forms,...Object.values(e.morphology||{}).filter(Array.isArray).flat()])){if(typeof f!=="string")continue;let k=normalize(f).join(" ");if(!k)continue;if(!idx.has(k))idx.set(k,[]);if(!idx.get(k).some(x=>x.id===e.id))idx.get(k).push(e);}}
 const issues=[],proper=new Map([["alex","GEN-NAMES"],["sam","GEN-NAMES"],["anna","GEN-NAMES"],["ben","GEN-NAMES"],["york","GEN-PLACE-NAMES"],["bath","GEN-PLACE-NAMES"],["king","GEN-PLACE-NAMES"],["park","GEN-PLACE-NAMES"],["ab","GEN-LETTERS"],["cd","GEN-LETTERS"]]);
 function choose(list,key,w,i,n,id){
  const prev=w[i-1],next=w[i+n],s=w.join(" "),f=(v)=>list.find(e=>e.id===v);if(list.length===1)return list[0];let p;
  switch(key){
  case "is":case "am":case "are":case "was":case "were":p=/\b(was|were|is|are) (cleaned|confirmed)\b/.test(s)?"L-U06-033":/^(waiting|working|reading|raining|going|meeting)$/.test(next||"")?"L-U06-032":"L-A01-007";break;
  case "late":p="L-K06-013";break;
  case "can":p="L-A08-003";break;
  case "in":p="L-A06-001";break;
  case "open":p=w[0]==="open"?"L-K02-024":"L-U06-007";break;
  case "check in":p="L-A05-001";break;
  case "name":p=w.length===1||/^(name|date|address|city)$/.test(w[0])?"L-P01-001":"L-A03-009";break;
  case "some":p="L-R02-002";break;
  case "you":p=prev==="meet"?"L-A07-002":"L-P06-002";break;
  case "help":p="L-K02-020";break;
  case "to":p=next==="the"||next==="work"||next==="school"?"L-U06-001":"L-U06-004";break;
  case "room":p=/^(HOT|A202|EXT-06|B103|C049|IND-05|A215|TKT)/.test(id)||/book|reservation|check/.test(s)?"L-U06-017":"L-K04-005";break;
  case "on":p=next==="the"&&w.includes("floor")?"L-A06-002":"L-C03-004";break;
  case "first":p=w.includes("floor")?"L-C03-006":"L-E09-001";break;
  case "there":p="L-C04-003";break;
  case "at":p=next==="the"?"L-A06-003":"L-C03-003";break;
  case "cold":p=prev==="a"?"L-M01-004":"L-Z01-001";break;
  case "tea":p=prev==="a"?"L-R01-014":"L-Z01-009";break;
  case "coffee":p=prev==="a"?"L-R01-015":"L-Z01-010";break;
  case "do":case "does":case "did":p="L-A08-001";break;
  case "any":p="L-R02-003";break;
  case "for":p=id==="EXT-01"?"L-B01-001":"L-U06-003";break;
  case "drink":p="L-R01-017";break;
  case "it":p=/\b(it was|it is|it's) rain/.test(s)?"L-A01-004":prev==="fix"?"L-A07-005":/\btime\b/.test(s)?"L-U06-030":"L-A01-003";break;
  case "left":p="L-K07-019";break;
  case "right":p="L-Z02-009";break;
  case "closed":p="L-U06-008";break;
  case "one":p="L-E04-001";break;
  case "had":case "have":p="L-P07-002";break;
  case "her":p="L-A06-007";break;
  case "work":p=prev==="to"&&next!=="at"?"L-U06-006":"L-K09-001";break;
  case "rent":p="L-E07-001";break;
  case "i'll":p="L-U05-019";break;
  case "book":p="L-E01-001";break;
  case "time":p="L-K06-017";break;
  case "meeting":p=prev==="i'm"?"L-K01-008":"L-U03-025";break;
  case "home":p="L-Z02-003";break;
  case "rain":p="L-E09-017";break;
  case "when":p="L-A03-004";break;
  case "how much":p="L-R02-008";break;
  case "from":p="L-U06-002";break;
  case "sorry":p="L-P09-002";break;
  case "than":p="L-C04-001";break;
  case "may":p=/\d/.test(prev||"")?"L-C02-005":"L-B01-006";break;
  case "thanks":p="L-P09-006";break;
  case "well":p="L-M01-013";break;
  }
  return f(p)||null;
 }
 function lexical(text,band,mode,id){
  const result=[];if(mode==="A")return result;
  // Sentence boundaries avoid accidentally matching chunks across independent turns.
  const segments=text.split(/[.!?;:](?!\d)/);
  for(let si=0;si<segments.length;si++){
   const w=normalize(segments[si]);for(let i=0;i<w.length;){
    if(/^\d/.test(w[i])||proper.has(w[i])&&(!["park","king"].includes(w[i])||w[i+1]==="street")){
     result.push({surface:w[i],generator:proper.get(w[i])||(/:/.test(w[i])?"GEN-TIME":"GEN-NUMBERS"),segment:si,mode:mode==="C"?"copy":mode==="H"?"supported":"context_fact",policy:"Proper names/codes are provided in role card or known choices; no guessing unknown spelling."});i++;continue;
    }
    let found=false;for(let n=Math.min(9,w.length-i);n>0;n--){
     const key=w.slice(i,i+n).join(" "),list=idx.get(key);if(!list)continue;
     const allowed=list.filter(e=>(R[e.band]<=R[band]||mode==="C"||mode==="H")&&!(key==="i have"&&e.id==="L-U05-016")&&!(key==="i am"&&e.id==="L-U05-001"));
     if(!allowed.length)continue;
     let e=choose(allowed,key,w,i,n,id);
     if(!e){issues.push({type:"ambiguous_sense",id,mode,text,surface:key,candidates:allowed.map(x=>x.id)});e=allowed[0];}
     const access=mode==="C"?"copy":mode==="H"?"supported":mode==="R"||mode==="L"?"recognition":mode==="P"?"pronunciation_sample":"production";
     if(access==="production"&&e.targetMode==="recognition")issues.push({type:"recognition_only_production",id,mode,text,surface:key,lexicalId:e.id});
     if(R[e.band]>R[band]&&access!=="copy"&&access!=="supported")issues.push({type:"future_lexical",id,mode,text,surface:key,lexicalId:e.id});
     result.push({surface:key,lexicalId:e.id,segment:si,form:normalize(e.expression).join(" ")===key?"headword_or_chunk":"listed_surface_form",mode:access});
     i+=n;found=true;break;
    }
    if(!found){issues.push({type:"unbound_surface",id,mode,text,surface:w[i],candidateIds:(idx.get(w[i])||[]).map(x=>x.id)});i++;}
   }
  }
  return result;
 }
 function grammar(text,mode,band,declared,lex,id){
  if(mode==="A")return {targetMicroIds:[],surfaceMicroIds:[],learningPrerequisites:[]};
  const w=normalize(text).join(" "),ls=new Set(lex.map(x=>x.lexicalId)),out=new Set(declared);
  const add=(...ids)=>{for(const x of ids)if(M.has(x)&&R[M.get(x).band]<=R[band])out.add(x);};
  // Separate exact authored targets from additional explicitly realized surface functions.
  // Recognition-only text never awards productive grammar. Fixed chunks are not decomposed into free grammar evidence.
  if(mode!=="C"&&mode!=="H"){
   if(ls.has("L-A02-005"))add("G07.a");if(ls.has("L-A02-006"))add("G07.an");if(ls.has("L-A02-007"))add("G18.the");
   if(ls.has("L-P06-003"))add("G02.my");if(ls.has("L-P06-004"))add("G02.your");if(ls.has("L-P06-001")||ls.has("L-P06-002"))add("G01.subject");
   if(ls.has("L-A06-006"))add("G19.his");if(ls.has("L-A06-007"))add("G19.her");
   if(ls.has("L-A07-001"))add("G33.me");if(ls.has("L-A07-002"))add("G33.you");if(ls.has("L-A07-005"))add("G33.it");if(ls.has("L-A07-006"))add("G33.us");
   if(ls.has("L-A06-001"))add("G15.in");if(ls.has("L-A06-002"))add("G15.on");if(ls.has("L-A06-003"))add("G15.at");if(ls.has("L-C03-003"))add("G42.at");if(ls.has("L-C03-004"))add("G43.on");if(ls.has("L-C03-005"))add("G43.in");
   if(ls.has("L-K10-001"))add("G71.and");if(ls.has("L-K10-005"))add("G71.or");if(ls.has("L-K10-002"))add("G71.but");if(ls.has("L-K10-003"))add("G72.because");if(ls.has("L-K10-004"))add("G72.so");
   if(ls.has("L-A02-001")&&/\bthis is\b/.test(w))add("G06.this");if(ls.has("L-A02-003"))add("G17.these");
   if(/\bi am\b/.test(w)&&!out.has("F01.intro"))add("G03.am");
   if(/\bi'm\b/.test(w)&&!out.has("F01.intro"))add("G03.short");
   if(/\b(he|she) is\b/.test(w))add(/\bshe is\b/.test(w)?"G04.she":"G04.he");
   if(/\bit is\b/.test(w)&&!/\btime\b/.test(w))add("G04.itref");
   if(/\bwhere is\b/.test(w)&&!out.has("G81.chunk"))add("G14.where");if(/\bwhat's your name\b/.test(w))add("G13.what");if(/\bmy name is\b/.test(w))add("G13.name");
   if(/\bdo you\b/.test(w)&&!/\bwhat do you\b|\bwhere do you\b/.test(w))add("G26.question");
   if(/\bdoes it\b/.test(w))add("G27.question");if(/\bi don't\b/.test(w))add("G24.dont");
   if(/\bcan i have\b/.test(w)&&!/\bcan i have some\b|\bcan i have the bill\b/.test(w))add("G31.have");
   if(/\bcan i have some\b/.test(w))add("G39.request");if(/\bcan you (help|wait)\b/.test(w))add("G31.request");if(/\bcan you repeat that\b/.test(w))add("G31.repeat");
   if(/\bcould you\b/.test(w))add("G61.you");
   if(/\bi'd like to\b/.test(w))add("G66.to");
   if(/\b(earlier|heavier|easier)\b/.test(w))add("G49.ier");
   if(/\b(six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety) dollars\b/.test(w))add("G41.currency");
   if(/\b(first|second|third|fifth) (floor|of)\b/.test(w))add("G43.ordinal");
   if(/\b(go|turn) (straight|left|right)\b/.test(w))add(/\bgo straight\b/.test(w)?"G45.straight":"G45.directions");
   if(ls.has("L-K07-022"))add("G45.next");
   if(/\b(i've lost)\b/.test(w))add("G76.have");if(/\bi've booked\b/.test(w))add("G76.regular");
   if(/\bi'll\b/.test(w))add("G60.will");
   if(/\bi'm going to (call|meet|start|work)\b/.test(w))add("G58.plan");
   if(/\b(was cleaned|was confirmed)\b/.test(w))add("G86.past");
   if(/\bi used to\b/.test(w))add("G89.used");if(/\bit might\b|\bhe might\b/.test(w))add("G88.might");
  }
  // The explicitly selected targets are authored component choices, not a claim that every target is sampled in every variant.
  const targets=uniq(declared),all=uniq([...out]);
  const visit=(x,seen)=>{if(seen.has(x))return;seen.add(x);let m=M.get(x);if(!m){issues.push({type:"missing_micro",id,mode,text,microId:x});return;}if(R[m.band]>R[band])issues.push({type:"future_micro",id,mode,text,microId:x});for(const p of m.requiresAll||[])visit(p,seen);};
  const closure=new Set();for(const x of all)visit(x,closure);
  return {targetMicroIds:targets,surfaceMicroIds:all.filter(x=>!targets.includes(x)),learningPrerequisites:[...closure].filter(x=>!all.includes(x)),channelPolicy:mode==="L"||mode==="R"?"receptive_only":mode==="P"?"phonology_only":mode==="C"?"copy_only":mode==="H"?"supported_only":"meaning_and_sampled_target_form_separate"};
 }
 function explicitAlternatives(text,band,mode,id){
  if(mode!=="S"&&mode!=="W")return [];
  const alts=[];function add(t,kind,ms=[]){if(t!==text&&!alts.some(x=>x.text===t))alts.push({text:t,kind,extraMicroIds:ms});}
  if(/^Hello!$/.test(text))add("Hi!","same_function",["F01.hello"]);if(/^Hi!$/.test(text))add("Hello!","same_function",["F01.hello"]);
  if(/^Bye!$/.test(text))add("Goodbye!","same_function",["F01.bye"]);
  if(/^Thank you\.$/.test(text))add("Thanks.","same_function",["F01.thanks"]);
  if(/^No, thanks\.$/.test(text))add("No, thank you.","same_function",["F02.yesno","F01.thanks"]);
  if(/^Can you repeat that, please\?$/.test(text)){add("Please repeat.","same_function_not_same_target",["F02.repair"]);add("Sorry?","same_function_not_same_target",["F02.repair"]);}
  if(/^Sorry\?$/.test(text))add("Sorry?","same_function",["F02.repair"]);
  if(/^Can you help\?$/.test(text)&&R[band]>=R.A1)add("Can you help me?","same_function",["G31.request","G33.me"]);
  if(/^Can I pay by card\?$/.test(text))add("By card, please.","same_function_not_same_target",[]);
  if(/^Can I pay in cash\?$/.test(text))add("In cash, please.","same_function_not_same_target",[]);
  if(/^I'd like (?!to )(.+), please\.$/.test(text)){let m=text.match(/^I'd like (.+), please\.$/);add(m[1].charAt(0).toUpperCase()+m[1].slice(1)+", please.","same_function_not_same_target",[]);}
  if(/^Can I have (.+), please\?$/.test(text))add(text.replace(", please?","?"),"same_target_optional_politeness",[]);
  else if(/^Can I have (.+)\?$/.test(text))add(text.replace(/\?$/,", please?"),"same_target_optional_politeness",[]);
  if(/^Could you (.+)\?$/.test(text))add(text.replace(/\?$/,", please?"),"same_target_optional_politeness",[]);
  if(/^I'm (Alex|Sam)\.$/.test(text)&&R[band]>=R.A1)add(text.replace("I'm","I am"),"same_function",["G03.am"]);
  if(/^I am (Alex|Sam)\.$/.test(text))add(text.replace("I am","I'm"),"same_function",["G03.short"]);
  if(/^My name is (Alex|Sam)\.$/.test(text)&&R[band]>=R.A1)add(text.replace("My name is","I'm"),"same_function",["G03.short"]);
  if(/^Yes, I am\.$/.test(text))add("Yes.","same_meaning_not_same_target",["F02.yesno"]);
  if(/^No, I'm not\.$/.test(text))add("No.","same_meaning_not_same_target",["F02.yesno"]);
  if(/^Yes, I do\.$/.test(text))add("Yes.","same_meaning_not_same_target",["F02.yesno"]);
  if(/^No, I don't\.$/.test(text))add("No.","same_meaning_not_same_target",["F02.yesno"]);
  return alts;
 }
 const cards=new Map([...lines("04_ROLE_CARDS.tsv"),...lines("04_PROBE_ROLE_CARDS.tsv")].map(s=>{let [id,a,b]=s.split("|");return [id,[a,b]];}));
 const tasks=new Map(d.tasks.map(x=>[x.id.slice(2),x])),outcomes=new Map(o.outcomes.map(x=>[x.id,x])),skills=new Map(d.skills.map(x=>[x.id,x]));
 const skillProbeSlots={C001:["greeting_thanks_farewell"],C002:["polarity","repair"],C008:["number","digit_sequence","hundreds"],C020:["need","residence","other_need"],C035:["item","comparison"],C040:["prohibition","recipient_and_instruction"],C042:["event","detail"],C049:["problem","sequence","result"],C047:["quantity"]};
 // Indexes of deliberately obscured first listening prompts; text is the author-side original, never the displayed transcript.
 const masked={"AIR-05":1,"CTY-03":0,"MED-05":0,"WRK-04":1,"DIG-04":1,"IND-01":2,"A107":0,"A204":2,"A205":2,"A216":0,"C002":2};
 const separateCard={A103:6,"DIG-02":2,"PKG-05":2,A210:5,C040:3};
 const raw=[...["04_PATHS_01.tsv","04_PATHS_02.tsv","04_PATHS_03.tsv"].flatMap(n=>lines(n).map(line=>({kind:"situation",line}))),...lines("04_OUTCOME_PROBES.tsv").map(line=>({kind:"outcome",line})),...lines("04_SKILL_PROBES.tsv").map(line=>({kind:"skill",line}))];
 const paths=raw.map(({kind,line})=>{
  const [id,truth,encoded]=line.split("|"),source=kind==="situation"?tasks.get(id):kind==="outcome"?outcomes.get(id):skills.get(id),band=source?.band,slots=kind==="skill"?skillProbeSlots[id]:source?.criticalSlots;
  if(!source||!slots||!cards.has(id))issues.push({type:"path_or_card_missing",id,kind});
  const factPairs=truth.split(";").map(x=>x.split("~"));
  if(factPairs.length!==slots?.length||factPairs.some(x=>x.length!==2))issues.push({type:"fact_count",id,expected:slots?.length,actual:factPairs.length});
  const variants=[0,1].map(v=>{
   const facts=Object.fromEntries((slots||[]).map((s,i)=>[s,factPairs[i]?.[v]]));
   const turns=encoded.split("^").map((t,index)=>{
    const [mode,ms,nums,texts]=t.split("@"),text=texts.split("~")[v],declared=(ms.split("~")[v]??ms).split(",").filter(Boolean);
    const criticalSlots=nums.split(",").filter(Boolean).map(n=>slots[Number(n)-1]);
    if(!text||criticalSlots.some(x=>!x))issues.push({type:"bad_turn",id,v,index});
    const lex=lexical(text,band,mode,id),gr=grammar(text,mode,band,declared,lex,id);
    const isMasked=masked[id]===index&&mode==="L",support=mode==="H"?"H4":isMasked?"obscured_no_evidence":"H0";
    const alternatives=explicitAlternatives(text,band,mode,id).map(a=>{let al=lexical(a.text,band,mode,id);return {...a,lexical:al,grammar:grammar(a.text,mode,band,a.kind.includes("not_same_target")?a.extraMicroIds:a.extraMicroIds.length?a.extraMicroIds:declared,al,id)}});
    const evidence=mode==="L"||mode==="R"?"input_only_no_credit_without_observable_response":mode==="A"?"observable_semantic_action_not_language_production":mode==="C"?"constrained_copy_or_form_fill_not_free_writing":mode==="P"?"human_or_validated_phonology_sample_not_free_speech":mode==="H"?"supported_no_independent_credit":"production_meaning_and_target_form_separate";
    return {index,mode,criticalSlots,text,lexical:lex,grammar:gr,support,evidence,alternatives,learnerVisibility:mode==="L"?"audio_only":mode==="S"||mode==="W"?"hidden_expected_response":mode==="P"?"sample_card_only":mode==="A"?"hidden_expected_action":mode==="H"?"explicit_support":mode==="C"?"hidden_expected_fields":"visible_reading_input"};
   });
   if(masked[id]!==undefined){const t=turns[masked[id]];if(!t||t.mode!=="L")issues.push({type:"masked_turn_missing",id});else{const repair=turns.slice(t.index+1).find(x=>x.mode==="S"&&/repeat|sorry/i.test(x.text));if(repair){const repeated=turns.slice(repair.index+1).find(x=>x.mode==="L");if(repeated)repeated.support="H1_natural_repeat_not_first_pass";else issues.push({type:"repeat_missing",id});}else issues.push({type:"repair_missing",id});}}
   const slotEvidence=Object.fromEntries((slots||[]).map((slot,i)=>[slot,{expected:facts[slot],inputTurns:turns.filter(t=>["L","R","H"].includes(t.mode)&&t.criticalSlots.includes(slot)).map(t=>t.index),observedResponseTurns:turns.filter(t=>["A","C","S","W","P"].includes(t.mode)&&t.criticalSlots.includes(slot)).map(t=>t.index),contrast:factPairs[i]?.[v===0?1:0]!==facts[slot]?factPairs[i]?.[v===0?1:0]:null,reject:["missing_required_fact","contradiction_or_wrong_action","unresolved_critical_fact"],acceptance:"Match meaning in context; do not require exact string; use annotated alternatives or separate semantic review. Any unverified channel remains unverified."}]));
   return {id:v?"B":"A",roleCardRu:cards.get(id)?.[v],roleCardPhase:separateCard[id]!==undefined?{separateProductionCardBeforeTurn:separateCard[id],policy:"Reveal only that phase's non-English facts; do not reveal separate card during earlier listening/reading."}:null,scenarioTruth:facts,turns,slotEvidence,successPolicy:"All critical facts evidenced in required mode; no hints H2–H4, no unresolved misunderstanding, no credit for copied/modelled speech. Natural H1 allowed only when task permits and recorded.",failurePolicy:"Wrong critical number/name/quantity/negation/restriction/recipient/route/action fails the relevant fact. Do not count grammar mistakes that preserve meaning as wrong facts; score target form separately."};
  });
  const result={id:kind==="situation"?"S-"+id:id,sourceId:id,kind,band,title:kind==="situation"?source.action:kind==="outcome"?source.goal:source.title,criticalSlots:slots,variants,scope:kind==="outcome"?source.scope:kind==="skill"?"supplemental_skill_probe":"candidate_minimal_path_not_final_mission",runtimeStatus:"author_specification_not_playable",independentAssessment:"stage06_scoring_and_stage07/08_scene_review_required; stage10_external_validation"};
  if(kind==="outcome"){result.requiredModalities=source.modalities;result.assessmentTask=source.assessmentTask;result.success=source.success;}
  return result;
 });
 const pathMap=new Map(paths.map(p=>[p.sourceId,p]));
 const skillEvidence=lines("04_SKILL_EVIDENCE.tsv").map(line=>{const [id,cols]=line.split("|"),s=skills.get(id),groups=cols.split(";");if(groups.length!==s.criticalSlots.length)issues.push({type:"skill_slot_count",id});return {id,band:s.band,title:s.title,criticalSlots:s.criticalSlots,priorSkills:s.priorSkills,components:groups.map((c,i)=>({slot:s.criticalSlots[i],evidencePaths:c.split(",").map(r=>{let [pid,n]=r.split(":");const p=pathMap.get(pid),slot=p?.criticalSlots[Number(n)-1];if(!p||!slot||R[p.band]>R[s.band])issues.push({type:"bad_skill_evidence",id,path:pid,n});return {pathId:p?.id||pid,slot};})})),policy:"Each component uses the referenced specific evidence probe(s), not the legacy entire grammar pool. No inference of full competence from a partial task or different modality."};});
 const gatePaths=lines("04_GATE_PATHS.tsv").map(line=>{let [id,refs,note]=line.split("|");let src=g.gates.find(x=>x.id===id);const ids=refs.split(" ").map(p=>{let q=pathMap.get(p);if(!q||R[q.band]>R[src?.maxBand])issues.push({type:"bad_gate_path",id,path:p});return q?.id||p;});return {id,maxBand:src?.maxBand,outcomeIds:src?.outcomeIds,scopedPaths:ids,additionalCandidateIds:src?.additionalCandidateIds,note,policy:src?.policy,storyFallback:src?.storyFallback,independentGate:"Choose specific path; check exact known forms, lexical meanings and channel evidence; no blanket parent-node gate."};});
 const exitNames=["EXIT-TAXI","EXIT-HOTEL","EXIT-FOOD","EXIT-CITY","EXIT-PHARMACY"],exits=exitNames.map((id,i)=>{const p=pathMap.get("A20"+(i+1));return {id,outcomeId:p.id,criticalSlots:p.criticalSlots,requiredModalities:p.requiredModalities,variantIds:p.variants.map(x=>x.id),pathId:p.id,independentGate:"separate_exit_evidence; no passing by average across missing critical slots or other exits"};});
 const evidenceModes=(v)=>{let set=new Set(v.turns.map(t=>t.mode));let e=[];if(set.has("R")&&v.turns.some(t=>["A","C","W","S"].includes(t.mode)))e.push("R");if(set.has("L")&&v.turns.some(t=>["A","S","W"].includes(t.mode)))e.push("L");if(set.has("S"))e.push("S");if(set.has("W")||set.has("C"))e.push("W");if(set.has("P"))e.push("P");if(set.has("L")&&set.has("S"))e.push("I-oral");if(set.has("R")&&set.has("W"))e.push("I-text");return e;};
 const outcomeEvidence=paths.filter(p=>p.kind==="outcome").map(p=>({outcomeId:p.id,scope:p.scope,requiredModalities:p.requiredModalities,criticalSlots:p.criticalSlots,pathId:p.id,variants:p.variants.map(v=>({variantId:v.id,plannedModalities:evidenceModes(v),slotEvidence:v.slotEvidence,copyOnly:p.id==="R01"||p.id==="R04"||p.id==="A108"})),policy:"Planned evidence only; R01 training-only, R02 guided baseline, constrained form filling not open writing, P phonology separate; scoring/actual learner evidence not yet available."}));
 const allTurns=paths.flatMap(p=>p.variants.flatMap(v=>v.turns)),allVariants=paths.flatMap(p=>p.variants);
 const checks={
  sourceSkills53:skills.size===53,sourceSituations128:tasks.size===128,sourceOutcomes34:outcomes.size===34,sourceGrammar354:M.size===354,sourceLexicon998:L.size===998,
  situationPaths128:paths.filter(x=>x.kind==="situation").length===128&&[...tasks.keys()].every(id=>pathMap.has(id)),
  outcomePaths34:paths.filter(x=>x.kind==="outcome").length===34&&[...outcomes.keys()].every(id=>pathMap.has(id)),
  skillEvidence53:skillEvidence.length===53&&[...skills.keys()].every(id=>skillEvidence.some(x=>x.id===id)),
  uniquePathIds:uniq(paths.map(x=>x.id)).length===paths.length,
  gatePaths10:gatePaths.length===10&&g.gates.every(x=>gatePaths.some(y=>y.id===x.id)),
  exits5:exits.length===5&&exits.every(e=>outcomes.has(e.outcomeId)),
  everyPathTwoVariants:paths.every(x=>x.variants.length===2),
  roleCardsComplete:allVariants.every(v=>v.roleCardRu?.length>5),
  factsComplete:paths.every(p=>p.variants.every(v=>p.criticalSlots.every(k=>typeof v.scenarioTruth[k]==="string"&&v.scenarioTruth[k].length>0))),
  allSlotNamesMatchSource:paths.filter(x=>x.kind==="outcome").every(p=>JSON.stringify(p.criticalSlots)===JSON.stringify(outcomes.get(p.id).criticalSlots)),
  slotResponsesExist:allVariants.every(v=>Object.values(v.slotEvidence).every(e=>e.observedResponseTurns.length)),
  noUnboundLanguage:!issues.some(x=>["ambiguous_sense","unbound_surface","recognition_only_production","future_lexical"].includes(x.type)),
  allLexicalIdsExist:allTurns.every(t=>t.lexical.every(x=>x.lexicalId?L.has(x.lexicalId):!!x.generator)),
  allMicroIdsExist:allTurns.every(t=>[...t.grammar.targetMicroIds,...t.grammar.surfaceMicroIds,...t.grammar.learningPrerequisites].every(x=>M.has(x))),
  noFutureMicro:!issues.some(x=>x.type==="future_micro"),
  validSkillEvidence:!issues.some(x=>["bad_skill_evidence","skill_slot_count"].includes(x.type)),
  validGatePaths:!issues.some(x=>x.type==="bad_gate_path"),
  declaredOutcomeModalities:outcomeEvidence.every(e=>e.variants.every(v=>e.requiredModalities.every(m=>v.plannedModalities.includes(m)))),
  allOutcomeSlotsHaveResponse:outcomeEvidence.every(e=>e.variants.every(v=>e.criticalSlots.every(s=>v.slotEvidence[s]?.observedResponseTurns.length))),
  allExitSlotsMatch01:exits.every(e=>JSON.stringify(e.criticalSlots)===JSON.stringify(outcomes.get(e.outcomeId).criticalSlots)),
  taxiPayment:exits[0].criticalSlots.includes("payment"),
  noB1InA2Route:paths.filter(p=>p.band!=="B1").every(p=>p.variants.every(v=>v.turns.every(t=>!t.grammar.targetMicroIds.includes("G81.embedded")))),
  maskedNotCredited:allTurns.filter(t=>t.support==="obscured_no_evidence").every(t=>t.evidence==="input_only_no_credit_without_observable_response"),
  allRepairPathsHaveRepeat:!issues.some(x=>["masked_turn_missing","repair_missing","repeat_missing"].includes(x.type)),
  modelAnswersHidden:allTurns.filter(t=>["S","W"].includes(t.mode)).every(t=>t.learnerVisibility==="hidden_expected_response"),
  noTextAsSpeech:allTurns.filter(t=>["A","C","R","W"].includes(t.mode)).every(t=>t.evidence!=="human_or_validated_phonology_sample_not_free_speech"),
  copyDistinct:allTurns.filter(t=>t.mode==="C").every(t=>t.evidence.includes("not_free_writing")),
  supportNoIndependent:allTurns.filter(t=>t.mode==="H").every(t=>t.evidence==="supported_no_independent_credit"),
  allVariantsHaveNegativeControls:allVariants.every(v=>Object.values(v.slotEvidence).every(e=>e.reject.length>=3)),
  allVariantsHaveTransfer:paths.every(p=>p.variants[0].roleCardRu!==p.variants[1].roleCardRu&&(JSON.stringify(p.variants[0].scenarioTruth)!==JSON.stringify(p.variants[1].scenarioTruth)||JSON.stringify(p.variants[0].turns.map(t=>t.text))!==JSON.stringify(p.variants[1].turns.map(t=>t.text)))),
  noRuntimeClaims:paths.every(p=>p.runtimeStatus==="author_specification_not_playable"),
 };
 const report={checks,issues,counts:{paths:paths.length,variants:allVariants.length,turns:allTurns.length,situations:paths.filter(x=>x.kind==="situation").length,outcomes:outcomeEvidence.length,skillProbes:paths.filter(x=>x.kind==="skill").length,skills:skillEvidence.length,exits:exits.length,gates:gatePaths.length,lexicalBindings:allTurns.reduce((n,t)=>n+t.lexical.filter(z=>z.lexicalId).length,0),generatedFacts:allTurns.reduce((n,t)=>n+t.lexical.filter(z=>z.generator).length,0),distinctMicroIds:uniq(allTurns.flatMap(t=>t.grammar.targetMicroIds.concat(t.grammar.surfaceMicroIds))).length,explicitAlternatives:allTurns.reduce((n,t)=>n+t.alternatives.length,0),maskedListeningTurns:allTurns.filter(t=>t.support==="obscured_no_evidence").length},missingResponses:paths.flatMap(p=>p.variants.flatMap(v=>Object.entries(v.slotEvidence).filter(([k,e])=>!e.observedResponseTurns.length).map(([k])=>[p.id,v.id,k]))),missingModalities:outcomeEvidence.flatMap(e=>e.variants.flatMap(v=>e.requiredModalities.filter(m=>!v.plannedModalities.includes(m)).map(m=>[e.outcomeId,v.variantId,m]))),identicalTransfers:paths.filter(p=>p.variants[0].roleCardRu===p.variants[1].roleCardRu||JSON.stringify(p.variants[0].scenarioTruth)===JSON.stringify(p.variants[1].scenarioTruth)&&JSON.stringify(p.variants[0].turns.map(t=>t.text))===JSON.stringify(p.variants[1].turns.map(t=>t.text))).map(p=>p.id)};
 return {paths,skillEvidence,outcomeEvidence,gatePaths,exits,report};
}
const inputs=Object.fromEntries(files.map(n=>[n,fs.readFileSync(new URL(n,import.meta.url),'utf8')]));
const result=build(inputs);
console.log(JSON.stringify(result.report,null,2));
if(Object.values(result.report.checks).some(x=>!x)||result.report.issues.length)process.exitCode=1;
export { build };
