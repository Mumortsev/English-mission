// English Mission 07. Deterministic map compiler; does not author or certify independent tasks.
export const SOURCE_FILES=["06_ADAPTIVE_CONTRACT.json","02_GRAMMAR_GRAPH.json","02_MICROSKILLS_R_A1.json","02_MICROSKILLS_A2_B1.json","03_LEXICAL_MAP.json","03_MICRO_LEXICAL_BINDINGS.json","03_LEXICAL_CURRICULUM_COVERAGE.json","04_PATH_CONTRACTS_01.json","04_PATH_CONTRACTS_02.json","04_PATH_CONTRACTS_03.json","04_PATH_CONTRACTS_04.json","04_OUTCOME_AND_SKILL_PROBES_V2.json","04_EVIDENCE_MATRIX_V2.json","05_ORAL_SKILL_MAP.json","05_PHONOLOGY_MAP.json","A09_DESIGN_AMENDMENTS.json","05_SCENE_REFINEMENTS.json"];
export const CHAPTERS=[
  {
    "id": "CH00",
    "band": "R",
    "title": "Билет в один конец",
    "story": "Герой принимает решение, оформляет билет, собирает чемодан; знакомится с интерфейсом, числами и базовыми формулами.",
    "goal": "Поддержанное оформление и сохранение билета",
    "next": "CH01",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH00",
    "checkpoint": "CHECK-CH00"
  },
  {
    "id": "CH01",
    "band": "A1",
    "title": "День вылета",
    "story": "Регистрация, документы, посадка, багаж; учимся называть себя и вещи, спрашивать и уточнять.",
    "goal": "Добраться до места прибытия",
    "next": "CH02",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH01",
    "checkpoint": "CHECK-CH01"
  },
  {
    "id": "CH02",
    "band": "A1",
    "title": "Первая поездка",
    "story": "Пункт назначения, адрес, цена, оплата; неясный адрес можно переспросить.",
    "goal": "Доехать до гостиницы",
    "next": "CH03",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH02",
    "checkpoint": "CHECK-CH02"
  },
  {
    "id": "CH03",
    "band": "A1",
    "title": "Первый номер",
    "story": "Бронь, номер, вещи, удобства, время выезда.",
    "goal": "Получить комнату",
    "next": "CH04",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH03",
    "checkpoint": "CHECK-CH03"
  },
  {
    "id": "CH04",
    "band": "A1",
    "title": "Первый обед",
    "story": "Меню, заказ, количество, счёт.",
    "goal": "Поесть в кафе",
    "next": "CH05",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH04",
    "checkpoint": "CHECK-CH04"
  },
  {
    "id": "CH05",
    "band": "A1",
    "title": "Знакомство с городом",
    "story": "Вывески, карта, повороты, остановки, расписание.",
    "goal": "Найти нужное место",
    "next": "CH06",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH05",
    "checkpoint": "CHECK-CH05"
  },
  {
    "id": "CH06",
    "band": "A1",
    "title": "Покупки для новой жизни",
    "story": "Одежда, размеры, цвета, сравнение и оплата.",
    "goal": "Купить необходимую вещь",
    "next": "CH07",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH06",
    "checkpoint": "CHECK-CH06"
  },
  {
    "id": "CH07",
    "band": "A1",
    "title": "Помощь и аптека",
    "story": "Вымышленная карточка симптома, просьба и безопасные учебные надписи.",
    "goal": "Понять нейтральное сообщение; никаких реальных медицинских советов",
    "next": "CH08",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH07",
    "checkpoint": "CHECK-CH07"
  },
  {
    "id": "CH08",
    "band": "A1",
    "title": "Знакомые и повседневность",
    "story": "Соседи, семья, рабочий день, телефон, распорядок.",
    "goal": "Познакомиться и договориться о простом контакте",
    "next": "CH09",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH08",
    "checkpoint": "CHECK-CH08"
  },
  {
    "id": "CH09",
    "band": "A1",
    "title": "Осваиваемся",
    "story": "Жильё, работа, инструкции, бытовые сообщения; интеграция A1.",
    "goal": "Подготовить следующий день",
    "next": "CH10",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH09",
    "checkpoint": "CHECK-CH09"
  },
  {
    "id": "CH10",
    "band": "A2",
    "title": "Планы меняются",
    "story": "Изменение билета, багажа и поездки, прошлые события и планы.",
    "goal": "Решить проблему поездки",
    "next": "CH11",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH10",
    "checkpoint": "CHECK-CH10"
  },
  {
    "id": "CH11",
    "band": "A2",
    "title": "Гостиница: решение проблемы",
    "story": "Неисправность, просьба о замене, уточнение решения.",
    "goal": "Согласовать решение с сотрудником",
    "next": "CH12",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH11",
    "checkpoint": "CHECK-CH11"
  },
  {
    "id": "CH12",
    "band": "A2",
    "title": "Ресторан: проверяем условия",
    "story": "Состав, ограничение, замена, отказ, счёт.",
    "goal": "Принять безопасное решение по вымышленной карточке",
    "next": "CH13",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH12",
    "checkpoint": "CHECK-CH12"
  },
  {
    "id": "CH13",
    "band": "A2",
    "title": "Город и покупки: альтернативы",
    "story": "Закрытый маршрут, встреча, другой товар, количество и цена.",
    "goal": "Найти альтернативу и добраться до места",
    "next": "CH14",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH13",
    "checkpoint": "CHECK-CH13"
  },
  {
    "id": "CH14",
    "band": "A2",
    "title": "Аптека: понять инструкцию",
    "story": "Нейтральные вымышленные инструкции, различение правил и советов.",
    "goal": "Уточнить смысл, не получать медицинский совет",
    "next": "CH15",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH14",
    "checkpoint": "CHECK-CH14"
  },
  {
    "id": "CH15",
    "band": "A2",
    "title": "Новая жизнь: люди и работа",
    "story": "Интересы, планы, смены, расписание, сообщения.",
    "goal": "Согласовать план и рабочую задачу",
    "next": "CH16",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH15",
    "checkpoint": "CHECK-CH15"
  },
  {
    "id": "CH16",
    "band": "A2",
    "title": "Свой дом и самостоятельность",
    "story": "Аренда, ремонт, визит, сообщения, объяснение событий и альтернатив.",
    "goal": "Решить бытовую задачу самостоятельно",
    "next": "CH17",
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH16",
    "checkpoint": "CHECK-CH16"
  },
  {
    "id": "CH17",
    "band": "A2",
    "title": "Самостоятельный день",
    "story": "Интеграция всех обязательных целей, отдельные EXIT и отложенные проверки; не одна общая оценка.",
    "goal": "Завершить сюжет и получить раздельный профиль навыков",
    "next": null,
    "optionalNext": "CH18",
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH17",
    "checkpoint": "CHECK-CH17"
  },
  {
    "id": "CH18",
    "band": "B1",
    "title": "Новые горизонты",
    "story": "Добровольное расширение: нетипичная проблема, история перемен, чужое сообщение.",
    "goal": "Отдельное завершение B1 без влияния на основную кампанию",
    "next": null,
    "optionalNext": null,
    "storyFallback": "H4_supported_no_mastery",
    "learningHub": "HUB-CH18",
    "checkpoint": "CHECK-CH18"
  }
];
const bandRank={R:0,A1:1,A2:2,B1:3};
const minChapter={R:0,A1:1,A2:10,B1:18};
const maxChapter={R:0,A1:9,A2:17,B1:18};
const clamp=(n,b)=>Math.max(minChapter[b],Math.min(maxChapter[b],n));
const uniq=xs=>[...new Set(xs)];
const idx=id=>Number(id.slice(2));
const ch=n=>"CH"+String(n).padStart(2,"0");
const parentChapter=id=>{if(id[0]==="F")return 0;const n=Number(id.slice(1));if(n<=2)return 0;if(n<=21)return 1;if(n<=29)return 8;if(n<=34)return 2;if(n<=36)return 3;if(n<=41)return 4;if(n<=43)return 1;if(n<=45)return 5;if(n<=48)return 9;if(n===49)return 6;if(n<=51)return 13;if(n<=60)return 10;if(n===61)return 11;if(n<=64)return 14;if(n<=66)return 11;if(n===67)return 15;if(n<=70)return 13;if(n<=73)return 15;if(n<=78)return 16;if(n<=81)return 16;return 18;};
const contextChapter={"0-ticket":0,"0-pack":0,"0-intro":0,"0-time":0,"1-airport":1,"2-taxi":2,"3-hotel":3,"4-food":4,"5-directions":5,"6-shopping":6,"7-pharmacy":7,"8-social":8,"3-hotel-return":11,"4-food-return":12,"6-shopping-return":13,"7-pharmacy-return":14,"9-home-return":16,"8-social-return":15,"cross-time":1,"cross-discourse":15,"optional":18};
const domainBasic={TKT:0,PKG:0,AIR:1,TAX:2,HOT:3,CAF:4,CTY:5,SHP:6,MED:7,SOC:8,HOM:9,WRK:9,DIG:8,TIM:1,IND:9,EXT:18};
const domainReturn={TKT:10,PKG:10,AIR:10,TAX:10,HOT:11,CAF:12,CTY:13,SHP:13,MED:14,SOC:15,HOM:16,WRK:15,DIG:15,TIM:15,IND:16,EXT:18};
const outcomeChapter={R01:0,R02:0,R03:0,R04:0,A101:1,A102:1,A103:1,A104:1,A105:4,A106:9,A107:2,A108:8,A109:8,A110:9,A201:17,A202:17,A203:17,A204:17,A205:17,A206:10,A207:13,A208:15,A209:15,A210:16,A211:15,A212:15,A213:16,A214:16,A215:16,A216:16,A217:17,B101:18,B102:18,B103:18};
const skillChapter=id=>{const n=Number(id.slice(1));return n<=5?0:n===6?1:n<=8?0:n<=20?1:n<=24?2:n<=28?3:n<=31?4:n<=34?5:n<=36?6:n<=38?7:n<=40?9:n===41?13:n===42?11:n===43?15:n===44?11:n===45?14:n===46?15:n===47?13:n===48?12:n===49?16:n===50?16:n===51?16:18;};
const phase=(n,b,supportOnly=false,kind="micro")=>({introduce:{chapter:ch(n),phase:"introduce",support:"H4"},practice:{chapter:ch(n),phase:"practice",support:"H2-H4"},...(supportOnly?{supportedTransfer:{chapter:ch(n),credit:"none"}}:{probe1:{chapter:ch(n),phase:"independent",support:"H0_or_explicit_H1"},probe2:{chapter:ch(n),phase:"independent",support:"H0_or_explicit_H1",differentItemFactContext:true},review:{chapter:ch(Math.min(maxChapter[b],n+1)),phase:"review",minElapsedDays:1,requiresNewContext:true,calendarQueue:true},retentionProtocol:kind==="outcome"||kind==="skill"?"06_two_complete_fresh_runs_delayed":"06_two_independent_then_delayed"}),authoringStatus:"unwritten_not_evidence"});
function require(x,msg){if(!x)throw Error(msg);return x;}
export function compile(read){
 const s=read(SOURCE_FILES[0]),g=read(SOURCE_FILES[1]),micros=[...read(SOURCE_FILES[2]).micros,...read(SOURCE_FILES[3]).micros],lex=read(SOURCE_FILES[4]),bindings=read(SOURCE_FILES[5]),coverage=read(SOURCE_FILES[6]),paths=SOURCE_FILES.slice(7,12).flatMap(n=>read(n).paths),matrix=read(SOURCE_FILES[12]),oral=read(SOURCE_FILES[13]),phon=read(SOURCE_FILES[14]),a=read(SOURCE_FILES[15]);
 const mi=new Map(s.microProfiles.map(x=>[x.id,x])), lx=new Map(s.lexicalProfiles.map(x=>[x.id,x])), bm=new Map(bindings.bindings.map(x=>[x.grammarMicroId,x])), lm=new Map(lex.entries.map(x=>[x.id,x])), cv=new Map(coverage.rows.map(x=>[x.lexicalId,x])), pm=new Map(paths.map(x=>[x.id,x])), sm=new Map(s.skills.map(x=>[x.id,x]));
 const placements=new Map(), grammar=[];
 for(const id of g.microTopologicalOrder){const x=require(mi.get(id),"missing micro "+id),m=require(micros.find(z=>z.id===id),"missing micro source "+id),b=require(bm.get(id),"missing binding "+id);let n=clamp(parentChapter(m.parentId),x.band);
 const need=dep=>require(placements.has(dep),"non-topological dependency "+dep)&&placements.get(dep);
 const all=x.requiresAll.map(need);const routes=x.requiresAny.map(route=>Math.max(...route.map(need)));if(all.length)n=Math.max(n,...all);if(routes.length)n=Math.max(n,Math.min(...routes));require(n<=maxChapter[x.band],"dependency exceeds band "+id);
 placements.set(id,n);
 grammar.push({id,band:x.band,scope:x.supportOnly?"supported_only":x.requiredForCore?"core":"optional",chapter:ch(n),sequence:grammar.length+1,channels:x.channels,requiresAll:x.requiresAll,requiresAny:x.requiresAny,recommendedBefore:x.recommendedBefore,goal:m.goal,sourceBinding:id,modelLexicalIds:b.lexicalIds,modelOnly:true,phasePolicy:x.supportOnly?"supported":"micro",phases:phase(n,x.band,x.supportOnly)});
 }
 // Canonical mastery uses the canonical entry's band and scope; aliases are review pointers.
 const lexical=[];
 for(const x of s.lexicalProfiles){const m=require(lm.get(x.id),"missing lexical source "+x.id),c=require(cv.get(x.id),"missing coverage "+x.id);const canonical=require(lx.get(x.key),"missing canonical "+x.key);
 let n=contextChapter[m.firstContext];if(n===undefined){const related=c.grammarModelMicroIds.map(i=>placements.get(i)).filter(Number.isInteger);n=related.length?Math.min(...related):x.band==="A1"?({K02:8,K10:8,K11:1,K12:9,Z01:8,Z02:2,U01:8,U02:1,U03:9,U04:6,U05:2,U06:8}[x.group]??8):15;}
 n=clamp(n,x.band);const isAlias=x.id!==x.key,supportOnly=m.curriculumScope==="supported_reception";
 lexical.push({id:x.id,key:x.key,band:x.band,scope:isAlias?"review_alias":supportOnly?"supported_only":x.band==="B1"?"optional":"core",chapter:ch(n),group:x.group,expression:m.expression,meaningRu:m.meaningRu,forms:x.forms,channels:x.channels,firstContext:m.firstContext,sourceCoverage:x.id,transferContexts:[c.practicePlan.firstTransfer,c.practicePlan.secondTransfer],outcomeCandidates:c.outcomeCandidates,phasePolicy:isAlias?"alias":supportOnly?"supported":"lexical",phases:isAlias?{reviewReference:canonical.id,authoringStatus:"unwritten_not_evidence"}:phase(n,x.band,supportOnly)});
 }
 const pathPlans=paths.map(p=>{let n=p.kind==="outcome"?outcomeChapter[p.id]:p.kind==="skill"?skillChapter(p.id):(p.band==="A2"||p.band==="B1"?domainReturn:domainBasic)[p.id.split("-")[1]];require(Number.isInteger(n),"unmapped path "+p.id);n=clamp(n,p.band);return {id:p.id,kind:p.kind,band:p.band,chapter:ch(n),title:p.title,criticalSlots:p.criticalSlots,sourceVariants:p.variants.map(v=>v.id),sourceVariantCredit:a.families.some(f=>f.pathId===p.id)?"legacy_independent_replaced":"reference_only",refinement:read(SOURCE_FILES[13]).outcomes.some(o=>o.id===p.id&&o.sceneRefinement)||false,authoringStatus:"unwritten_not_evidence",gateIds:s.gates.filter(g=>g.scopedPaths.includes(p.id)).map(g=>g.id)};});
 const pp=new Map(pathPlans.map(x=>[x.id,x]));
 const lexicalById=new Map(lexical.map(x=>[x.id,x])),grammarById=new Map(grammar.map(x=>[x.id,x]));
 const refinements=read(SOURCE_FILES[16]),refineMap=new Map(refinements.paths.map(x=>[x.pathId,x]));
 const gatePaths=new Set(s.gates.flatMap(g=>g.scopedPaths));
 const moves=[];
 const advanceGrammar=(id,deadline,reason,trail=new Set())=>{const x=require(grammarById.get(id),"unknown micro "+id);if(trail.has(id)||x.scope==="supported_only"||minChapter[x.band]>deadline)return false;const next=new Set([...trail,id]);if(!x.requiresAll.every(d=>advanceGrammar(d,deadline,reason,next)))return false;if(x.requiresAny.length){const route=x.requiresAny.filter(r=>r.every(d=>minChapter[grammarById.get(d).band]<=deadline)).sort((a,b)=>a.length-b.length||a.join().localeCompare(b.join()))[0];if(!route||!route.every(d=>advanceGrammar(d,deadline,reason,next)))return false;}if(placements.get(id)>deadline){moves.push({kind:"grammar",id,from:x.chapter,to:ch(deadline),reason});placements.set(id,deadline);x.chapter=ch(deadline);x.phases=phase(deadline,x.band,false);}return true;};
 const advanceLex=(id,deadline,reason)=>{const entry=require(lexicalById.get(id),"unknown lexical "+id),x=lexicalById.get(entry.key);if(x.scope==="supported_only"||minChapter[x.band]>deadline)return false;if(idx(x.chapter)>deadline){moves.push({kind:"lexical",id:x.id,from:x.chapter,to:ch(deadline),reason});x.chapter=ch(deadline);x.phases=phase(deadline,x.band,false);}return true;};
 for(const p of paths.filter(p=>gatePaths.has(p.id)&&!s.mandatoryOverlayPaths.includes(p.id))){const deadline=idx(pp.get(p.id).chapter);for(const v of p.variants)for(const t of v.turns){const copyOverride=p.id===a.copyPath.pathId&&t.index===a.copyPath.variants[v.id]?.responseTurn;if(copyOverride||!["H0","H1"].includes(t.support)||["C","H"].includes(t.mode))continue;for(const id of uniq([...(t.grammar.targetMicroIds??[]),...(t.grammar.surfaceMicroIds??[]),...(t.grammar.learningPrerequisites??[])]))advanceGrammar(id,deadline,p.id);for(const l of t.lexical)if(l.lexicalId&&!["copy","supported"].includes(l.mode))advanceLex(l.lexicalId,deadline,p.id);}}
 // Earlier reference readiness is an authoring floor, not a bypass of retention or task authorization.
 const norm=s=>String(s??"").toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' -]/g,"").replace(/\s+/g," ").trim();
 const exactLex=l=>{if(l.generator)return {surface:l.surface,generator:l.generator,mode:l.mode};const x=require(lexicalById.get(l.lexicalId),"unknown lexical "+l.lexicalId);const canonical=lexicalById.get(x.key);const exact=x.forms.find(z=>norm(z)===norm(l.surface));const typoAllowed=["L-A05-001","L-H01-007","L-H01-020"].includes(l.lexicalId);const form=exact??(typoAllowed?x.forms.find(z=>norm(z).replace(/-/g," ")===norm(l.surface).replace(/-/g," ")):undefined)??null;return {surface:l.surface,id:l.lexicalId,key:x.key,form,mode:l.mode,chapter:canonical.chapter,formStatus:exact?"listed":form?"source_tokenization_alias_not_spelling_acceptance":"requires_form_review"};};
 // Reference line ledger: floor is a scheduling lower bound, never sufficient readiness or authorization.
 const lineLedger=paths.map(p=>({id:p.id,storyChapter:pp.get(p.id).chapter,variants:p.variants.map(v=>{const turns=v.turns.map(t=>{const copyOverride=p.id===a.copyPath.pathId&&t.index===a.copyPath.variants[v.id]?.responseTurn;const effectiveSupport=copyOverride?"H4":t.support;const ids=uniq([...(t.grammar.targetMicroIds??[]),...(t.grammar.surfaceMicroIds??[]),...(t.grammar.learningPrerequisites??[])]);const lexical=t.lexical.map(exactLex);const alternativeRefs=(t.alternatives??[]).map((alt,i)=>({index:i,grammarIds:uniq([...(alt.grammar?.targetMicroIds??[]),...(alt.grammar?.surfaceMicroIds??[]),...(alt.grammar?.learningPrerequisites??[]),...(alt.extraMicroIds??[])]),lexical:(alt.lexical??[]).map(exactLex)}));const chapter=Math.max(idx(pp.get(p.id).chapter),...ids.map(id=>require(placements.has(id),"unknown line micro "+id)&&placements.get(id)),...lexical.filter(l=>l.chapter).map(l=>idx(l.chapter)));return {turn:t.index,mode:t.mode,sourceSupport:t.support,support:effectiveSupport,slots:t.criticalSlots,grammarIds:ids,lexical,alternatives:alternativeRefs,lowerBoundChapter:ch(chapter),visibility:t.learnerVisibility,copyOnly:copyOverride,authoringStatus:"reference_not_validated"};});const eligible=turns.filter(t=>["H0","H1"].includes(t.support));return {id:v.id,turns,lowerBoundChapter:ch(Math.max(idx(pp.get(p.id).chapter),...eligible.map(t=>idx(t.lowerBoundChapter)))),overlaySuperseded:a.families.some(f=>f.pathId===p.id),refinement:refineMap.get(p.id)?.variants[v.id]??null};})}));
 for(const p of pathPlans){const line=lineLedger.find(x=>x.id===p.id);p.referenceReadinessFloor=ch(Math.max(...line.variants.map(v=>idx(v.lowerBoundChapter))));p.requiresReauthoring=p.sourceVariantCredit==="legacy_independent_replaced"||idx(p.referenceReadinessFloor)>idx(p.chapter)||line.variants.some(v=>v.turns.some(t=>t.lexical.some(l=>l.formStatus==="requires_form_review")));p.storyCredit="none_until_validated_observations";p.referenceAssessmentChapter=p.sourceVariantCredit==="legacy_independent_replaced"?null:p.referenceReadinessFloor;p.independentRoute=p.sourceVariantCredit==="legacy_independent_replaced"?"new_overlay_registry":idx(p.referenceReadinessFloor)>idx(p.chapter)?"supported_story_then_domain_revisit":"teach_then_fresh_authoring";}

 // Explicit candidate observation sources only, not automatic C credit. For non-oral C, use source turn types as candidates for author review.
 const skills=[];for(const x of s.skills){const source=require(matrix.skills.find(y=>y.id===x.id),"missing skill "+x.id),n0=clamp(skillChapter(x.id),x.band);const n=Math.max(n0,...x.priorSkills.map(id=>idx(require(skills.find(y=>y.id===id),"skill order "+id).chapter)));
 require(n<=maxChapter[x.band],"skill band "+x.id);
 const components=x.components.map(c=>({slot:c.slot,evidencePaths:c.evidencePaths.map(r=>{const p=require(pm.get(r.pathId),"unknown source path"),o=x.oralRefs.find(z=>z.slot===c.slot)?.evidencePaths.find(z=>z.pathId===r.pathId&&z.slot===r.slot);
 const perVariant=p.variants.map(v=>{const ov=o?.variants.find(z=>z.id===v.id);const channels=[];if(ov?.listeningInputs.length)channels.push("L");if(ov?.speakingTurns.length)channels.push("S");if(ov?.interactionPlans.length)channels.push("I-oral");if(ov?.pronunciationTurns.length)channels.push("P");const modes=v.turns.filter(t=>t.criticalSlots.includes(r.slot)).map(t=>t.mode);if(modes.includes("R"))channels.push("R");if(modes.includes("W"))channels.push("W");return {variant:v.id,candidateChannels:uniq(channels),sourceSlot:r.slot,oralRefs:ov??null};});return {...r,sourceChapter:pp.get(r.pathId).chapter,variants:perVariant};}),requiredModalities:null,authoringStatus:"requires_exact_modality_contract"}));
 skills.push({id:x.id,band:x.band,scope:x.band==="B1"?"optional":"core",chapter:ch(n),title:source.title,priorSkills:x.priorSkills,components,phases:phase(n,x.band,false,"skill")});}
 const outcomes=s.outcomes.map(o=>({id:o.id,band:o.band,scope:o.scope,chapter:ch(outcomeChapter[o.id]),goal:o.goal,requirements:o.requirements,actionSlots:o.actionSlots??[],credit:o.credit,writingScope:o.writingScope,repair:o.requiresRepair,sourcePath:o.sourcePath,overlay:o.overlay,missingNewObservations:s.futureObservations.filter(z=>z.outcomeId===o.id),phases:phase(outcomeChapter[o.id],o.band,o.credit!=="independent","outcome")}));
 const phonology=phon.targets.map(p=>({id:p.id,band:p.band,chapter:ch(clamp(Math.min(...p.anchors.map(x=>idx(require(pp.get(x.pathId),"phon source").chapter))),p.band)),examples:p.examples,anchors:p.anchors,channel:"P",scope:p.band==="B1"?"optional":"core",phases:phase(clamp(Math.min(...p.anchors.map(x=>idx(pp.get(x.pathId).chapter))),p.band),p.band)}));
 const gates=s.gates.map(g=>({id:g.id,chapter:g.id==="M-A2-SERVICE"?"CH17":ch(Math.min(...g.scopedPaths.map(p=>idx(pp.get(p).chapter)))),maxBand:g.maxBand,scopedPaths:g.scopedPaths,storyFallback:"supported_story",independentGate:"stage06.gateStatus"}));
 const overlay=a.families.map(f=>({pathId:f.pathId,chapter:pp.get(f.pathId).chapter,visibleFactor:f.visibleFactor,hiddenFactor:f.hiddenFactor,caseIds:f.cases.map(c=>c.id),freshFamilyStatus:"new_registry_required",rule:"select hidden independently, hide answers/branch/case ID until observation, no legacy independent credit"}));
 const blocks=CHAPTERS.flatMap(c=>{const items=grammar.filter(x=>x.chapter===c.id),words=lexical.filter(x=>x.chapter===c.id&&x.scope!=="review_alias");const count=Math.max(1,Math.ceil(items.length/5),Math.ceil(words.length/12));return Array.from({length:count},(_,i)=>({id:c.id+"-L"+String(i+1).padStart(2,"0"),chapter:c.id,sequence:i+1,grammar:items.slice(i*5,(i+1)*5).map(x=>x.id),lexical:words.slice(i*12,(i+1)*12).map(x=>x.id),scope:"capacity_planning_only",credit:"none",note:"Teaching blocks are scheduling containers; actual tasks must check exact line dependencies, teach lexical prerequisites first, and use fresh evidence."}));});
 const backlog={sourceFormReview:lineLedger.flatMap(p=>p.variants.flatMap(v=>v.turns.flatMap(t=>t.lexical.filter(l=>l.formStatus==="requires_form_review").map(l=>({pathId:p.id,variantId:v.id,turn:t.turn,id:l.id,surface:l.surface}))))),referenceFloors:pathPlans.filter(p=>idx(p.referenceReadinessFloor)>idx(p.chapter)).map(p=>({pathId:p.id,storyChapter:p.chapter,floor:p.referenceReadinessFloor})),newAuthoring:s.futureObservations,overlayFamilies:a.families.map(f=>f.pathId),note:"References may be used with support; no independent credit until authored task passes exact grammar/form/channel/freshness checks. A later floor is not a requirement to block the story."};
 return {version:"0.2",foundation:"a6397df823015aa5a46e1ab542c44f1426621a97",chapters:CHAPTERS,blocks,grammar,lexical,paths:pathPlans,lineLedger,backlog,placementMoves:moves,skills,outcomes,phonology,gates,exits:s.exits,diagnostics:s.diagnostics,overlay,requiredAuthoring:s.futureObservations};
}
export function validate(map,read){
 const s=read(SOURCE_FILES[0]),g=read(SOURCE_FILES[1]),paths=SOURCE_FILES.slice(7,12).flatMap(n=>read(n).paths),a=read(SOURCE_FILES[15]),p=read(SOURCE_FILES[14]);
 const equal=(x,y)=>JSON.stringify(x)===JSON.stringify(y),ids=x=>x.map(z=>z.id).sort(),set=x=>new Set(x),all=(rows,fn)=>rows.every(fn),mi=new Map(map.grammar.map(x=>[x.id,x])),lm=new Map(map.lexical.map(x=>[x.id,x])),pm=new Map(map.paths.map(x=>[x.id,x])),sm=new Map(map.skills.map(x=>[x.id,x])),cm=new Map(map.chapters.map(x=>[x.id,x]));
 const known=x=>cm.has(x.chapter)&&bandRank[cm.get(x.chapter).band]===bandRank[x.band];
 const phases=x=>x.phases?.introduce?.phase==="introduce"&&x.phases.practice?.phase==="practice"&&x.phases.authoringStatus==="unwritten_not_evidence"&&(x.scope==="supported_only"||x.credit==="baseline_only"?!!x.phases.supportedTransfer&&!x.phases.probe1:!!x.phases.probe1&&!!x.phases.probe2&&x.phases.probe2?.differentItemFactContext&&x.phases.review?.minElapsedDays===1&&x.phases.review?.requiresNewContext&&x.phases.review?.calendarQueue);
 let reached=new Set(),at="CH00";while(at&&!reached.has(at)&&cm.has(at)){reached.add(at);at=cm.get(at).next;}
 const checks={
 chapterUnique:cm.size===map.chapters.length&&map.chapters.length===19,
 coreRoute:reached.size===18&&at===null&&!reached.has("CH18")&&cm.get("CH17").optionalNext==="CH18"&&cm.get("CH18").next===null,
 storyFallback:all(map.chapters,x=>x.storyFallback==="H4_supported_no_mastery"&&x.learningHub&&x.checkpoint),
 grammarIds:equal(ids(map.grammar),ids(s.microProfiles))&&mi.size===354,
 grammarOrder:equal(map.grammar.map(x=>x.id),g.microTopologicalOrder),
 grammarChannels:all(s.microProfiles,x=>{const m=mi.get(x.id);return m&&equal(m.channels,x.channels)&&equal(m.requiresAll,x.requiresAll)&&equal(m.requiresAny,x.requiresAny)&&equal(m.recommendedBefore,x.recommendedBefore)&&m.scope===(x.supportOnly?"supported_only":x.requiredForCore?"core":"optional")}),
 grammarPlacement:all(map.grammar,x=>known(x)&&x.requiresAll.every(id=>mi.has(id)&&mi.get(id).sequence<x.sequence&&idx(mi.get(id).chapter)<=idx(x.chapter))&&(!x.requiresAny.length||x.requiresAny.some(r=>r.every(id=>mi.has(id)&&mi.get(id).sequence<x.sequence&&idx(mi.get(id).chapter)<=idx(x.chapter))))),
 grammarPhases:all(map.grammar,phases),
 lexicalIds:equal(ids(map.lexical),ids(s.lexicalProfiles))&&lm.size===998&&set(map.lexical.map(x=>x.key)).size===997,
 lexicalForms:all(s.lexicalProfiles,x=>{const y=lm.get(x.id);return y&&equal(x.forms,y.forms)&&equal(x.channels,y.channels)&&x.key===y.key&&y.band===x.band}),
 lexicalAliases:all(map.lexical,x=>x.id===x.key?x.scope!=="review_alias":x.scope==="review_alias"&&x.phases.reviewReference===x.key&&lm.has(x.key)&&!x.phases.probe1),
 lexicalPhases:all(map.lexical,x=>known(x)&&(x.scope==="review_alias"||phases(x))&&x.transferContexts.every(Boolean)),
 pathIds:equal(ids(map.paths),ids(paths))&&pm.size===171&&map.paths.reduce((n,x)=>n+x.sourceVariants.length,0)===342,
 pathPlacement:all(map.paths,x=>known(x)&&x.authoringStatus==="unwritten_not_evidence"&&x.sourceVariantCredit===(s.mandatoryOverlayPaths.includes(x.id)?"legacy_independent_replaced":"reference_only")),
 skillIds:equal(ids(map.skills),ids(s.skills))&&sm.size===53,
 skillComponents:all(s.skills,x=>{const y=sm.get(x.id);return y&&known(y)&&phases(y)&&equal(y.priorSkills,x.priorSkills)&&equal(y.components.map(c=>c.slot),x.components.map(c=>c.slot))&&y.components.every((c,i)=>c.requiredModalities===null&&equal(c.evidencePaths.map(z=>({pathId:z.pathId,slot:z.slot})),x.components[i].evidencePaths)&&c.evidencePaths.every(z=>pm.has(z.pathId)))}),
 skillOrder:all(map.skills,x=>x.priorSkills.every(id=>sm.has(id)&&idx(sm.get(id).chapter)<=idx(x.chapter))),
 outcomeIds:equal(ids(map.outcomes),ids(s.outcomes)),
 outcomeParity:all(s.outcomes,x=>{const y=map.outcomes.find(z=>z.id===x.id);return y&&known(y)&&phases(y)&&equal(y.requirements,x.requirements)&&equal(y.actionSlots,x.actionSlots??[])&&y.credit===x.credit&&y.writingScope===x.writingScope&&y.repair===x.requiresRepair}),
 exitParity:equal(map.exits,s.exits)&&map.exits.length===5&&all(map.exits,x=>map.outcomes.find(y=>y.id===x.outcomeId)?.chapter==="CH17"),
 diagnosticParity:equal(map.diagnostics,s.diagnostics)&&map.diagnostics.length===8,
 gateParity:equal(ids(map.gates),ids(s.gates))&&all(map.gates,x=>{const y=s.gates.find(z=>z.id===x.id);return y&&equal(x.scopedPaths,y.scopedPaths)&&x.maxBand===y.maxBand&&x.scopedPaths.every(id=>pm.has(id))&&x.storyFallback==="supported_story"}),
 phonology:equal(ids(map.phonology),ids(p.targets))&&all(map.phonology,x=>known(x)&&x.channel==="P"&&x.examples.every(e=>lm.get(e.lexicalId)?.forms.includes(e.form))),
 overlayParity:map.overlay.length===5&&map.overlay.reduce((n,x)=>n+x.caseIds.length,0)===22&&all(map.overlay,x=>equal(x.caseIds,a.families.find(y=>y.pathId===x.pathId)?.cases.map(z=>z.id))&&x.freshFamilyStatus==="new_registry_required"),
 futureObservations:equal(map.requiredAuthoring,s.futureObservations)&&map.requiredAuthoring.length===4,
 blockCoverage:equal(map.blocks.flatMap(x=>x.grammar).sort(),ids(map.grammar))&&equal(map.blocks.flatMap(x=>x.lexical).sort(),ids(map.lexical.filter(x=>x.scope!=="review_alias")))&&all(map.blocks,x=>x.grammar.length<=5&&x.lexical.length<=12&&x.grammar.every(id=>mi.get(id)?.chapter===x.chapter)&&x.lexical.every(id=>lm.get(id)?.chapter===x.chapter)),
 lineLedgerCoverage:equal(ids(map.lineLedger),ids(paths))&&all(map.lineLedger,x=>{const p=paths.find(y=>y.id===x.id);return p&&x.variants.length===p.variants.length&&x.variants.every(v=>{const sv=p.variants.find(z=>z.id===v.id);return sv&&v.turns.length===sv.turns.length&&v.turns.every(t=>{const st=sv.turns.find(z=>z.index===t.turn);return st&&t.mode===st.mode&&t.sourceSupport===st.support&&t.support===(p.id===a.copyPath.pathId&&t.turn===a.copyPath.variants[v.id]?.responseTurn?"H4":st.support)&&equal(t.slots,st.criticalSlots)&&equal(t.grammarIds,uniq([...(st.grammar.targetMicroIds??[]),...(st.grammar.surfaceMicroIds??[]),...(st.grammar.learningPrerequisites??[])]))&&t.lexical.length===st.lexical.length&&t.lexical.every((l,i)=>l.surface===st.lexical[i].surface&&l.id===st.lexical[i].lexicalId&&l.generator===st.lexical[i].generator)&&t.authoringStatus==="reference_not_validated";});});}),
 referenceFloorSafety:all(map.paths,x=>{const l=map.lineLedger.find(y=>y.id===x.id);return l&&x.storyCredit==="none_until_validated_observations"&&idx(x.referenceReadinessFloor)===Math.max(...l.variants.map(v=>idx(v.lowerBoundChapter)))&&idx(x.referenceReadinessFloor)>=idx(x.chapter);}),
 copyNoCredit:map.lineLedger.find(x=>x.id===a.copyPath.pathId).variants.every(v=>{const t=v.turns.find(t=>t.turn===a.copyPath.variants[v.id].responseTurn);return t?.support==="H4"&&t.copyOnly===true;}),
 refinementParity:read(SOURCE_FILES[16]).paths.every(p=>map.lineLedger.find(x=>x.id===p.pathId)?.variants.every(v=>equal(v.refinement,p.variants[v.id]??null))),
 readinessRoute:all(map.paths,x=>x.sourceVariantCredit==="legacy_independent_replaced"?x.referenceAssessmentChapter===null&&x.independentRoute==="new_overlay_registry":x.referenceAssessmentChapter===x.referenceReadinessFloor&&x.independentRoute===(idx(x.referenceReadinessFloor)>idx(x.chapter)?"supported_story_then_domain_revisit":"teach_then_fresh_authoring")),
 noFalseAuthoredCredit:all([...map.grammar,...map.lexical,...map.outcomes,...map.skills,...map.phonology],x=>x.phases.authoringStatus==="unwritten_not_evidence")
 };
 return {checks,passed:Object.values(checks).every(Boolean),counts:{chapters:map.chapters.length,coreChapters:18,optionalChapters:1,grammar:map.grammar.length,grammarCore:map.grammar.filter(x=>x.scope==="core").length,grammarOptional:map.grammar.filter(x=>x.scope==="optional").length,grammarSupported:map.grammar.filter(x=>x.scope==="supported_only").length,lexicalRecords:map.lexical.length,canonicalLexical:set(map.lexical.map(x=>x.key)).size,lexicalFormChannelObligations:map.lexical.filter(x=>x.scope==="core"||x.scope==="optional").reduce((n,x)=>n+x.forms.length*x.channels.length,0),grammarChannelObligations:map.grammar.filter(x=>x.scope!=="supported_only").reduce((n,x)=>n+x.channels.length,0),skills:map.skills.length,skillComponents:map.skills.reduce((n,x)=>n+x.components.length,0),outcomes:map.outcomes.length,outcomePairObligations:map.outcomes.filter(x=>x.credit==="independent").reduce((n,x)=>n+Object.values(x.requirements).flat().length+x.actionSlots.length,0),paths:map.paths.length,referenceVariants:map.paths.reduce((n,x)=>n+x.sourceVariants.length,0),phonology:map.phonology.length,gates:map.gates.length,exits:map.exits.length,overlayCases:22,learningBlocks:map.blocks.length,referenceTurns:map.lineLedger.reduce((n,x)=>n+x.variants.reduce((a,v)=>a+v.turns.length,0),0),sourceFormReview:map.backlog.sourceFormReview.length,laterReferenceFloors:map.backlog.referenceFloors.length,authoredNewIndependentTasks:0}};
}
export function regress(map,read){
 const cases=[
 ["missing_grammar",m=>m.grammar.pop(),"grammarIds"],
 ["lexical_form_lost",m=>m.lexical[0].forms.pop(),"lexicalForms"],
 ["channel_lost",m=>m.grammar[0].channels.pop(),"grammarChannels"],
 ["unearned_credit",m=>m.grammar[0].phases.authoringStatus="complete","noFalseAuthoredCredit"],
 ["story_dead_end",m=>m.chapters[2].next=null,"coreRoute"],
 ["mandatory_B1",m=>m.chapters[17].next="CH18","coreRoute"],
 ["alias_double_credit",m=>m.lexical.find(x=>x.scope==="review_alias").scope="core","lexicalAliases"],
 ["missing_skill_component",m=>m.skills[0].components.pop(),"skillComponents"],
 ["missing_review",m=>delete m.grammar[0].phases.review,"grammarPhases"],
 ["wrong_exit",m=>m.exits.pop(),"exitParity"],
 ["legacy_overlay_credit",m=>m.paths.find(x=>x.id==="A201").sourceVariantCredit="reference_only","pathPlacement"],
 ["missing_future_observation",m=>m.requiredAuthoring.pop(),"futureObservations"],
 ["wrong_story_fallback",m=>m.chapters[0].storyFallback="require_microphone","storyFallback"],
 ["changed_outcome_pair",m=>m.outcomes.find(x=>x.id==="A201").requirements.L.pop(),"outcomeParity"],
 ["missing_prereq",m=>m.grammar.find(x=>x.requiresAll.length).requiresAll.pop(),"grammarChannels"],
 ["block_omits_target",m=>m.blocks.find(b=>b.grammar.length).grammar.pop(),"blockCoverage"],
 ["missing_reference_turn",m=>m.lineLedger[0].variants[0].turns.pop(),"lineLedgerCoverage"],
 ["wrong_reference_floor",m=>m.paths[0].referenceReadinessFloor="CH18","referenceFloorSafety"],
 ["copy_credit",m=>m.lineLedger.find(x=>x.id==="S-TKT-01").variants[0].turns[1].support="H0","copyNoCredit"],
 ["refinement_lost",m=>m.lineLedger.find(x=>x.id==="A103").variants[0].refinement=null,"refinementParity"],
 ["early_assessment",m=>m.paths.find(x=>x.independentRoute==="supported_story_then_domain_revisit").referenceAssessmentChapter="CH00","readinessRoute"]
 ];return Object.fromEntries(cases.map(([id,mut,check])=>{const c=JSON.parse(JSON.stringify(map));mut(c);try{return [id,validate(c,read).checks[check]===false]}catch{return [id,false]}}));
}
