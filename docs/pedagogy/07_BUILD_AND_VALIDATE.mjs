import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
function buildStage07(d){
 const c=d["06_ADAPTIVE_CONTRACT.json"],g=d["02_GRAMMAR_GRAPH.json"],lex=d["03_LEXICAL_MAP.json"],bind=d["03_MICRO_LEXICAL_BINDINGS.json"],portfolio=d["04_SITUATION_PORTFOLIO.json"],ph=d["05_PHONOLOGY_MAP.json"],overlay=d["A09_DESIGN_AMENDMENTS.json"];
 const paths=[...["01","02","03","04"].flatMap(n=>d["04_PATH_CONTRACTS_"+n+".json"].paths),...d["04_OUTCOME_AND_SKILL_PROBES_V2.json"].paths];
 const chapters=[
 [0,"R","Билет в новую жизнь","Герой решает переехать, выбирает билет, проверяет бронь и начинает сборы."],
 [1,"R","Последние приготовления","Телефон, цифры, профиль и подготовка к путешествию."],
 [2,"A1","День вылета","Чемодан, регистрация, посадка, багаж."],
 [3,"A1","Первые улицы","Такси от аэропорта, адрес и оплата."],
 [4,"A1","Первая ночь","Заселение и запрос базовых удобств."],
 [5,"A1","Первый завтрак","Напитки, заказ, счёт."],
 [6,"A1","Карта города","Дорога, остановки, транспорт."],
 [7,"A1","Необходимые покупки","Размеры, цвета, оплата."],
 [8,"A1","Аптека рядом","Просьба о помощи и понимание учебных инструкций."],
 [9,"A1","Новые знакомые и жильё","Соседи, распорядок и осмотр квартиры."],
 [10,"A1","Первый рабочий день","Коллеги, простые обязанности, просьбы."],
 [11,"A1","Самостоятельный день","Телефон, время, бюджет и повторная поездка; базовый рубеж."],
 [12,"A2","Планы меняются","Бронь, багаж, такси, неисправности в гостинице."],
 [13,"A2","Город без подсказок","Маршруты, ограничения в кафе, покупки и возвраты."],
 [14,"A2","Люди и забота о себе","Встречи, аптека и обращения за помощью."],
 [15,"A2","Свой дом и работа","Условия жилья, ремонт, рабочие задачи."],
 [16,"A2","Моя новая жизнь","Сервисы, изменение планов, самостоятельные проверки пяти EXIT."],
 [17,"B1","Следующая глава жизни","Дополнительные переговоры, рассказы и сообщения."]
 ].map(([index,band,title,story])=>({id:"CH"+String(index).padStart(2,"0"),index,band,title,story,optional:band==="B1"}));
 const bands=["R","A1","A2","B1"],range={R:[0,1],A1:[2,11],A2:[12,16],B1:[17,17]};
 const domain={R:{TKT:0,PKG:0,DIG:1,TIM:1},A1:{PKG:2,AIR:2,TAX:3,HOT:4,CAF:5,CTY:6,SHP:7,MED:8,SOC:9,HOM:9,WRK:10,DIG:11,TIM:11,IND:11,TKT:11},A2:{TKT:12,PKG:12,AIR:12,TAX:12,HOT:12,CAF:13,CTY:13,SHP:13,MED:14,SOC:14,HOM:15,WRK:15,DIG:16,TIM:16,IND:16},B1:{EXT:17}};
 const outcomeCh={R01:0,R02:1,R03:1,R04:0,A101:11,A102:9,A103:11,A104:11,A105:5,A106:10,A107:11,A108:11,A109:11,A110:11,A201:16,A202:16,A203:16,A204:16,A205:16,A206:12,A207:13,A208:14,A209:15,A210:15,A211:16,A212:16,A213:16,A214:16,A215:16,A216:16,A217:16,B101:17,B102:17,B103:17};
 const mp=new Map(c.microProfiles.map(x=>[x.id,x])),lp=new Map(c.lexicalProfiles.map(x=>[x.id,x])),pm=new Map(paths.map(x=>[x.id,x])),bm=new Map(bind.bindings.map(x=>[x.grammarMicroId,x]));
 const require=(ok,msg)=>{if(!ok)throw Error(msg)};
 const scenarioChapter=new Map(portfolio.tasks.map(t=>[t.id,domain[t.band][t.domain]]));
 const skillChapter=new Map(c.skills.map(s=>[s.id,range[s.band][1]]));
 for(const t of portfolio.tasks)for(const id of t.skillIds)if(skillChapter.has(id)&&c.skills.find(s=>s.id===id).band===t.band)skillChapter.set(id,Math.min(skillChapter.get(id),scenarioChapter.get(t.id)));
 for(let i=c.skills.length-1;i>=0;i--)for(const prior of c.skills[i].priorSkills)skillChapter.set(prior,Math.min(skillChapter.get(prior),skillChapter.get(c.skills[i].id)));
 const placement=new Map(paths.map(p=>[p.id,scenarioChapter.get(p.id)??outcomeCh[p.id]??skillChapter.get(p.id)??range[p.band][1]]));
 const ms=new Map(),ls=new Map();const tops=g.microTopologicalOrder;
 for(const band of bands){const ids=tops.filter(id=>mp.get(id).band===band),[start,end]=range[band];ids.forEach((id,i)=>ms.set(id,start+Math.floor(i*(end-start+1)/ids.length)));}
 const canonical=c.lexicalProfiles.filter(p=>p.id===p.key);
 for(const band of bands){const ids=canonical.filter(p=>p.band===band),[start,end]=range[band];ids.forEach((p,i)=>ls.set(p.key,start+Math.floor(i*(end-start+1)/ids.length)));}
 const exceptions=[];
 function lower(map,id,band,ch){if(ch<range[band][0])return false;map.set(id,Math.min(map.get(id),ch));return true}
 const pathRows=paths.map(p=>{
   const ch=placement.get(p.id),micro=new Set(),words=new Set();
   for(const v of p.variants)for(const t of v.turns){
    for(const id of [...(t.grammar?.targetMicroIds||[]),...(t.grammar?.surfaceMicroIds||[]),...(t.grammar?.learningPrerequisites||[])]){
      require(mp.has(id),"unknown micro "+id);micro.add(id);
      if(!lower(ms,id,mp.get(id).band,ch))exceptions.push({path:p.id,variant:v.id,turn:t.index,target:id,mode:t.mode,support:t.support});
    }
    for(const x of t.lexical||[])if(x.lexicalId){const q=lp.get(x.lexicalId);require(q,"unknown lexical "+x.lexicalId);words.add(q.key);const cp=lp.get(q.key);if(!lower(ls,q.key,cp.band,ch))exceptions.push({path:p.id,variant:v.id,turn:t.index,target:q.key,mode:t.mode,support:t.support});}
   }
   return {id:p.id,kind:p.kind,band:p.band,chapter:ch,title:p.title,criticalSlots:p.criticalSlots,sourceVariants:p.variants.map(v=>v.id),referenceMicroIds:[...micro].sort(),referenceLexicalKeys:[...words].sort(),overlay:overlay.families.some(f=>f.pathId===p.id),status:"reference_only_needs_fresh_authored_contract"};
 });
 // Required micro edges are recursively placed no later than their dependent.
 for(const id of [...tops].reverse()){
   const p=mp.get(id);for(const pre of p.requiresAll){const q=mp.get(pre);require(q,"missing prerequisite "+pre);require(lower(ms,pre,q.band,ms.get(id)),"future-band required prerequisite "+pre);}
   if(p.requiresAny.length)throw Error("requiresAny changed: explicitly resolve a complete route before building");
 }
 // Introduce each model sense no later than the micro lesson. It is not a blanket runtime gate.
 for(const id of tops){for(const word of bm.get(id).lexicalIds){const p=lp.get(word);require(p,"unknown binding "+word);const q=lp.get(p.key);require(lower(ls,p.key,q.band,ms.get(id)),"future lexical model "+word);}}
 const microRows=tops.map((id,i)=>{const p=mp.get(id);return {id,band:p.band,chapter:ms.get(id),order:i+1,channels:p.channels,scope:p.supportOnly?"support_only":p.requiredForCore?"core":"optional",requiresAll:p.requiresAll,requiresAny:p.requiresAny,modelLexicalKeys:[...new Set(bm.get(id).lexicalIds.map(x=>lp.get(x).key))],lifecycle:p.supportOnly?"support":"standard",status:"planned_not_authored"}});
 const lexRows=canonical.map(p=>({key:p.key,band:p.band,chapter:ls.get(p.key),group:p.group,channels:p.channels,forms:p.forms,scope:p.band==="B1"?"optional":"core",lifecycle:"standard",status:"planned_not_authored"}));
 const outcomes=c.outcomes.map(o=>({id:o.id,chapter:outcomeCh[o.id],band:o.band,scope:o.scope,requirements:o.requirements,criticalSlots:o.criticalSlots,lifecycle:o.credit==="baseline_only"?"baseline":"standard",status:"planned_not_authored"}));
 const skills=c.skills.map(s=>({id:s.id,band:s.band,chapter:skillChapter.get(s.id),priorSkills:s.priorSkills,components:s.components,oralRefs:s.oralRefs,status:"planned_component_modality_contract_pending"}));
 const phonology=ph.targets.map(t=>({id:t.id,band:t.band,chapter:range[t.band][1],focus:t.focusRu,examples:t.examples,anchors:t.anchors,lifecycle:"phonology",status:"planned_calibrated_assessment_pending"}));
 const gates=c.gates.map(x=>({id:x.id,band:x.maxBand,chapter:Math.max(...x.scopedPaths.map(p=>placement.get(p)??range[x.maxBand][1])),paths:x.scopedPaths,storyFallback:x.storyFallback,independentGate:x.independentGate}));
 const exits=c.exits.map(x=>({id:x.id,chapter:16,outcomeId:x.outcomeId,requirements:x.requirements,policy:x.policy,status:"fresh_variants_pending"}));
 const missionRows=portfolio.tasks.map(t=>({id:t.id,chapter:scenarioChapter.get(t.id),band:t.band,title:t.action,skillIds:t.skillIds,referencePath:t.id,story:"prepare → supported action → feedback → new transfer → delayed review",status:"planned_not_playable"}));
 const rows={chapters:chapters.map(ch=>({...ch,missions:missionRows.filter(x=>x.chapter===ch.index).map(x=>x.id),microCount:microRows.filter(x=>x.chapter===ch.index).length,lexicalCount:lexRows.filter(x=>x.chapter===ch.index).length,outcomeIds:outcomes.filter(x=>x.chapter===ch.index).map(x=>x.id)})),missions:missionRows,micro:microRows,lexical:lexRows,aliases:c.aliases,outcomes,skills,phonology,gates,exits,paths:pathRows,exceptions,futureObservations:c.futureObservations,overlayFamilies:overlay.families.map(f=>({pathId:f.pathId,hiddenFactor:f.hiddenFactor,visibleFactor:f.visibleFactor,referenceCases:f.cases.map(v=>v.id),status:"fresh_equivalent_variants_pending"}))};
 const checks=[];function check(id,ok){checks.push({id,passed:!!ok});require(ok,id)}
 function exact(a,b){return a.length===b.length&&new Set(a).size===a.length&&a.every(x=>b.includes(x))}
 const inBand=(ch,band)=>Number.isInteger(ch)&&ch>=range[band][0]&&ch<=range[band][1];
 check("18_unique_chapters",chapters.length===18&&new Set(chapters.map(x=>x.id)).size===18);
 check("128_missions",exact(missionRows.map(x=>x.id),portfolio.tasks.map(x=>x.id))&&missionRows.length===128);
 check("core_120_optional_8",missionRows.filter(x=>x.band!=="B1").length===120&&missionRows.filter(x=>x.band==="B1").length===8);
 check("354_micro_exact",exact(microRows.map(x=>x.id),c.microProfiles.map(x=>x.id))&&microRows.length===354);
 check("998_records_997_canonical",lex.entries.length===998&&lexRows.length===997&&exact(lexRows.map(x=>x.key),[...new Set(c.lexicalProfiles.map(x=>x.key))]));
 check("alias_one_mastery_key",c.aliases.length===1&&lexRows.some(x=>x.key===c.aliases[0].canonical)&&!lexRows.some(x=>x.key===c.aliases[0].alias));
 check("34_outcomes",outcomes.length===34&&exact(outcomes.map(x=>x.id),c.outcomes.map(x=>x.id)));
 check("53_skills",skills.length===53&&exact(skills.map(x=>x.id),c.skills.map(x=>x.id)));
 check("15_phonology",phonology.length===15&&exact(phonology.map(x=>x.id),ph.targets.map(x=>x.id)));
 check("10_gates_5_exits",gates.length===10&&exits.length===5&&exits.every(e=>outcomes.some(o=>o.id===e.outcomeId)));
 check("171_reference_paths",paths.length===171&&new Set(paths.map(x=>x.id)).size===171);
 check("all_band_placements", [...microRows,...lexRows,...outcomes,...skills,...missionRows,...phonology,...pathRows].every(x=>inBand(x.chapter,x.band)));
 check("micro_prerequisites_prior",microRows.every(x=>x.requiresAll.every(y=>ms.get(y)<=x.chapter&&tops.indexOf(y)<tops.indexOf(x.id))));
 check("model_lexical_prior",microRows.every(x=>x.modelLexicalKeys.every(y=>ls.get(y)<=x.chapter)));
 check("skill_prior",skills.every(x=>x.priorSkills.every(y=>skillChapter.get(y)<=x.chapter)));
 check("path_mission_same_chapter",missionRows.every(x=>pm.has(x.referencePath)&&placement.get(x.referencePath)===x.chapter));
 check("path_lexical_due_or_exception",pathRows.every(x=>x.referenceLexicalKeys.every(y=>ls.get(y)<=x.chapter||exceptions.some(e=>e.path===x.id&&e.target===y))));
 check("path_micro_due_or_exception",pathRows.every(x=>x.referenceMicroIds.every(y=>ms.get(y)<=x.chapter||exceptions.some(e=>e.path===x.id&&e.target===y))));
 check("later_band_exceptions_only_copy_or_supported",exceptions.every(x=>x.mode==="C"||["H2","H3","H4"].includes(x.support)));
 check("future_observations_four",c.futureObservations.length===4&&c.futureObservations.every(x=>outcomes.some(o=>o.id===x.outcomeId&&o.requirements[x.modality]?.includes(x.slot))));
 check("overlay_22_reference_cases",overlay.families.reduce((n,x)=>n+x.cases.length,0)===22&&overlay.families.every(f=>pm.has(f.pathId)));
 check("all_profiles_channels",microRows.every(x=>x.channels.length>0&&x.channels.every(y=>c.modalities.includes(y)))&&lexRows.every(x=>x.channels.length>0&&x.forms.length>0));
 check("support_only_excluded",microRows.filter(x=>x.scope==="support_only").length===1&&microRows.find(x=>x.id==="G79.receptive").lifecycle==="support");
 check("core_does_not_depend_on_optional",microRows.filter(x=>x.scope==="core").every(x=>x.requiresAll.every(y=>mp.get(y).requiredForCore||mp.get(y).supportOnly)));
 check("not_ready_by_assignment",missionRows.every(x=>x.status==="planned_not_playable")&&microRows.every(x=>x.status==="planned_not_authored")&&lexRows.every(x=>x.status==="planned_not_authored"));
 return {map:{version:"0.1",status:"coverage_allocation_only_not_accepted",sourceCommit:"a6397df823015aa5a46e1ab542c44f1426621a97",policy:{standard:"Introduction and supported practice; two independent fresh probes per required channel, then third fresh delayed context/fact at scheduled time >=24h after independent. Exact form and meaning verified separately. Rows are authoring obligations, not tasks or proof.",baseline:"R01/R02 baseline only; no independent outcome credit from copy.",support:"No independent mastery requirement; supported exposure only.",phonology:"Separate calibrated blind intelligibility; no credit for free speaking from imitation.",withinChapter:"Mission-specific language prerequisites before independent task. Introduce bound lexical senses, then microtargets in global topological order; early story playable with support. Same chapter does not itself prove readiness.",freshness:"New actual context and facts, no ID-only mutation; answers hidden and not disclosed by another modality. Never auto-generate independent credits.",scope:"R/A1/A2 core; B1 optional. Reference paths are not full executable authored task catalog."},...rows},report:{status:"allocation_checks_only_not_stage_acceptance",checks,passed:checks.filter(x=>x.passed).length,total:checks.length,counts:{chapters:18,coreMissions:120,optionalMissions:8,micro:microRows.length,canonicalLexical:lexRows.length,outcomes:outcomes.length,skills:skills.length,phonology:phonology.length,referencePaths:pathRows.length,exceptions:exceptions.length,coreMicro:microRows.filter(x=>x.scope==="core").length,optionalMicro:microRows.filter(x=>x.scope==="optional").length,supportMicro:1,coreLexical:lexRows.filter(x=>x.scope==="core").length,optionalLexical:lexRows.filter(x=>x.scope==="optional").length},authoredIndependentTaskCount:0,stageAccepted:false,remaining:["Author actual exercises with exact language, fact/context IDs, per-channel observations and form requirements; validate alternatives and freshness.","Author four missing observations A202/A209/B101 and independent A09 variants.","Prove per-channel and form coverage and route availability using actual task contracts, not only allocation.","Run complete stage01–06+A09 regression in CI and test negative fixtures; external semantic review and pilot remain separate."]}};
}
const files=["06_ADAPTIVE_CONTRACT.json","02_GRAMMAR_GRAPH.json","03_LEXICAL_MAP.json","03_MICRO_LEXICAL_BINDINGS.json","04_SITUATION_PORTFOLIO.json","04_PATH_CONTRACTS_01.json","04_PATH_CONTRACTS_02.json","04_PATH_CONTRACTS_03.json","04_PATH_CONTRACTS_04.json","04_OUTCOME_AND_SKILL_PROBES_V2.json","05_PHONOLOGY_MAP.json","A09_DESIGN_AMENDMENTS.json"];
const inputs=Object.fromEntries(files.map(p=>[p,JSON.parse(fs.readFileSync(path.join(dir,p),'utf8'))]));
const {map,report}=buildStage07(inputs);
const serialize=x=>JSON.stringify(x,null,2)+'\n';
if(process.argv.includes('--write')){fs.writeFileSync(path.join(dir,'07_CAMPAIGN_MAP.json'),serialize(map));fs.writeFileSync(path.join(dir,'07_ALLOCATION_VALIDATION.json'),serialize(report));}else{for(const [p,data] of [['07_CAMPAIGN_MAP.json',map],['07_ALLOCATION_VALIDATION.json',report]])if(fs.readFileSync(path.join(dir,p),'utf8')!==serialize(data))throw Error(p+' stale; review changes and regenerate');}
console.log(report.passed+'/'+report.total+' allocation checks PASS; stage 07 not accepted');
