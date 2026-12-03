import { missions, chapters, firstMissionReviews, welcomeCheckpoints } from './content.js';
import { stepsOf, flightPass, schedule, readProgress, emptyProgress, assessSteps, addEvidence } from './engine.js';
import { renderStep, bindStep, resetMedia } from './player.js';

const root = document.querySelector('#app');
const pages = [
  ['home','⌂','Главная'], ['map','◇','Карта путешествия'], ['words','▤','Словарь'],
  ['review','↻','Повторение'], ['errors','◌','Мои ошибки'], ['passport','▣','English Passport'],
  ['ai','✧','Mission AI'], ['settings','⚙','Настройки']
];
const assets = ['./art/check-in.webp','./art/gate.webp'];
const course = missions.flatMap(mission=>[mission,...welcomeCheckpoints.filter(check=>check.after===mission.id)]);
const stepLists = Object.fromEntries(missions.map(m => [m.id,stepsOf(m)]));
const reviewLists = Object.fromEntries(missions.map(m=>[m.id,m.review??firstMissionReviews[m.id]??[]]));
const reviewSteps = Object.values(reviewLists).flat();
const allSteps = [...Object.values(stepLists).flat(),...reviewSteps];
const terms = [...new Map(allSteps.flatMap(s => s.words ?? []).map(word=>[word.en,word])).values()];
const materialFor = m => m.variants?.[(state.missions[m.id]?.variant??0)%m.variants.length] ?? m;
const stepsFor = m => stepLists[m.id] ?? stepsOf(materialFor(m));
let state = readProgress(localStorage);
let query = '';
let reviewItem;
let mentor = [];
let aiStatus;
let diagnosticIndex = 0;
let diagnosticScore = 0;
let lastRoute = '';
let storageError = false;
let pwaReady = false;

export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const e = esc;
const href = (path,title,cls='button') => '<a class="'+cls+'" href="#'+path+'">'+title+'</a>';
const chapterLabel = 'ГЛАВА 1 / WELCOME';
const stageMinutes=[2,4,4,5,4,4,1];

function save() {
  try { localStorage.setItem('english-mission-v1', JSON.stringify(state)); }
  catch { storageError = true; }
}
const done = m => !!state.missions[m.id]?.done;
const predecessor = m => course[course.indexOf(m)-1];
const locked = m => !state.settings.test && predecessor(m) && !done(predecessor(m));
const isOpenAnswer = step => ['write','challenge','dialogue','speak'].includes(step.type);
function skillLabel(step) {
  const modality=step.type==='speak'?'письменная форма устной реплики':
    step.audio&&!isOpenAnswer(step)?'аудирование':
    ['gap','build'].includes(step.type)?'языковая форма':
    isOpenAnswer(step)?'письменная коммуникация':'чтение';
  return step.skill+' · '+modality;
}
const due = () => Object.entries(state.review).filter(([, value]) => value.due <= Date.now()).map(([key]) => key);
const countDone = () => missions.filter(done).length;
const missionHref = m => 'lesson/'+m.id;
function top(label,title,body='') {
  return '<header class="page-title"><div class="eyebrow">'+label+'</div><h1>'+title+'</h1>'+(body?'<p>'+body+'</p>':'')+'</header>';
}
function missionCard(m,i) {
  const started = state.missions[m.id]?.index > 0;
  const previous = predecessor(m);
  const art = assets[i===0?0:1];
  return '<article class="mission-card"><div class="mission-image mission-image-'+i+'" style="--art:url('+art+')"><span class="badge">МИССИЯ 0'+(i+1)+'</span></div><div class="mission-copy"><div class="card-meta"><span>◷ '+(m.time??'20–25')+' мин</span><span>'+ (done(m)?'✓ Завершено':locked(m)?'После предыдущего этапа':'Доступно') +'</span></div><h3 lang="en">'+m.title+'</h3><p>'+m.ru+'</p>'+
    (locked(m)?href(missionHref(previous),'Предыдущий этап','button subtle'):href(missionHref(m),done(m)?'Посмотреть результаты':started?'Продолжить':'Начать миссию','button '+(i===0?'primary':'subtle')))+ '</div></article>';
}
function home() {
  const active = course.find(m => !done(m));
  return '<section class="hero"><div class="hero-content"><div class="eyebrow"><span class="live-dot"></span> '+chapterLabel+'</div><h1>Ваш английский.<br><em>Ваше путешествие.</em></h1><p>Первый рейс, новый город и разговоры, которые действительно нужны в дороге.</p>'+
    href(active?missionHref(active):'passport',active?(state.missions[active.id]?.index?'Продолжить миссию':'Начать путешествие'):'Открыть English Passport','button primary')+
    '</div><div class="hero-tag"><span>✈</span> ТЕРМИНАЛ ВЫЛЕТА <b>EM204</b></div></section>'+
    '<section class="journey-heading"><div><div class="eyebrow">'+chapterLabel+'</div><h2>Миссии Welcome</h2></div>'+href('map','Вся карта','text-link')+'</section><div class="mission-grid">'+missions.map(missionCard).join('')+'</div>'+
    '<section class="lower-card"><div><h3>С чего начать?</h3><p>Короткая диагностика подскажет, какие фразы стоит потренировать.</p></div>'+href('diagnostic','Пройти диагностику','button subtle')+'</section>';
}
function mapPage() {
  const entry = item => '<li>'+(locked(item)?e(item.title)+' <small>После предыдущего этапа</small>':href(missionHref(item),e(item.title),'text-link')+(done(item)?' <small>✓</small>':''))+'</li>';
  return top('МАРШРУТ','Карта путешествия','6 глав · 48 миссий · '+countDone()+' из 8 миссий Welcome завершено')+
    '<div class="chapter-track">'+chapters.map(([name,ru,names],i)=>'<details class="chapter" '+(i===0?'open':'')+'><summary><span class="pin">'+String(i+1).padStart(2,'0')+'</span><span><b>'+name+'</b><small>'+ru+'</small></span><span class="future">'+(i===0?countDone()+' / 8':'В планах')+'</span></summary><ol>'+(i===0?course.map(entry).join(''):names.map(title=>'<li>'+e(title)+' <small>В планах</small></li>').join(''))+'</ol></details>').join('')+'</div>';
}
export function ticket(pass) {
  return '<div class="ticket"><div class="ticket-top"><span>✈ ENGLISH MISSION</span><span>BOARDING PASS</span></div><strong>'+e(pass.city)+'</strong><div class="ticket-grid">'+[['Flight',pass.flight],['Gate',pass.gate],['Boarding time',pass.time],['Seat',pass.seat]].map(([label,value])=>'<div><small>'+label+'</small><b>'+e(value)+'</b></div>').join('')+'</div></div>';
}
export function travelTicketCard(travel) {
  return '<div class="ticket"><div class="ticket-top">TRAVEL TICKET</div><strong>'+e(travel.vehicle)+' · '+e(travel.destination)+'</strong><p style="color:inherit">£'+e(travel.price)+' · '+e(travel.time)+' · Platform '+e(travel.platform)+'</p></div>';
}
function passport() {
  const levels = {};
  for (const step of allSteps) {
    const result = state.results[step.id];
    const label=skillLabel(step);
    const evidence = state.evidence[label];
    if (!result&&!evidence) continue;
    const rank = evidence?.transferred || (step.stage===5&&result?.independent) ? 4 : evidence?.settled ? 3 : evidence || result?.independent ? 2 : 1;
    levels[label] = Math.max(levels[label] ?? 0, rank);
  }
  const speechResults=allSteps.filter(s=>s.type==='speak').map(s=>state.results[s.id]).filter(Boolean);
  return top('ВАШ ПРОФИЛЬ','English Passport','Паспорт навыков, которые вы практиковали в миссиях.')+
    (state.pass?ticket(state.pass):'<p class="panel">Посадочный талон появится после прохождения Check-in.</p>')+
    (state.missions.gate?.done?'<p>Изменение посадки EM204: выход C8, 15:10.</p>':'')+
    (state.travelTicket?travelTicketCard(state.travelTicket):'')+
    '<div class="panel"><h2>Освоенные навыки</h2>'+ (Object.keys(levels).length?Object.entries(levels).map(([skill,rank])=>'<div class="line"><strong>'+e(skill)+'</strong><span>'+['','Знаком','В практике','Закреплён','Перенос подтверждён'][rank]+'</span></div>').join(''):'<p>Пройдите первую миссию, чтобы увидеть навыки.</p>')+'</div>'+
    (speechResults.length?'<div class="panel"><h2>Устная практика</h2><p>Запись для самосверки: '+speechResults.filter(r=>r.speech==='self-review').length+'. Распознано браузером: '+speechResults.filter(r=>['recognized','edited-transcript'].includes(r.speech)).length+'. Устный ответ не проверен: '+speechResults.filter(r=>!r.speech||r.speech==='unverified').length+'.</p></div>':'');
}
function words() {
  return top('СЛОВАРЬ','Дорожные выражения','Переводы и примеры из первой главы.')+
    '<label class="filter">Поиск по словарю <input id="word-filter" type="search" placeholder="Например, boarding" value="'+e(query)+'"></label><div id="word-results" class="word-grid">'+wordResults()+'</div>';
}
function wordResults() {
  const found = terms.filter(w => (w.en+' '+w.ru).toLowerCase().includes(query.trim().toLowerCase()));
  return found.length ? found.map(w=>'<article class="panel"><strong lang="en">'+e(w.en)+'</strong><p>'+e(w.ru)+'</p><small lang="en">'+e(w.example)+'</small></article>').join('') : '<p>По этому запросу ничего не найдено.</p>';
}
function errors() {
  return top('ПРАКТИКА','Мои ошибки','Вернитесь к своим ответам и попробуйте ещё раз.')+
    (state.mistakes.length?state.mistakes.slice().reverse().map(x=>'<article class="panel"><h3>'+e(x.title)+'</h3><p>Ваш ответ: <strong>'+e(x.answer)+'</strong></p><p>'+e(x.explanation)+'</p>'+href('review/'+x.id,'Потренировать','button subtle')+'</article>').join(''):'<p class="panel">Здесь будут ответы, которые стоит повторить.</p>');
}
function reviewTask(id) {
  const original=allSteps.find(step=>step.id===id);
  if(original) {
    const mission=missions.find(m=>stepLists[m.id].some(step=>step.id===id));
    const level=state.review[id]?.level??0;
    const variants=mission?.review?.filter(v=>skillLabel(v)===skillLabel(original))??[];
    if(level>0&&variants.length) return {...variants[(level-1)%variants.length],id,skill:original.skill};
    return original;
  }
  const term=terms.find(t=>'word:'+t.en===id);
  if(term)return {id,type:'write',title:'Вспомните выражение',prompt:term.ru,answers:[term.en],explanation:term.example,skill:'Лексика аэропорта'};
}
function review(id) {
  reviewItem = id || due()[0];
  const step = reviewTask(reviewItem);
  const next = Object.entries(state.review).sort((a,b)=>a[1].due-b[1].due)[0];
  return top('ИНТЕРВАЛЬНОЕ ПОВТОРЕНИЕ','Повторение',due().length+' карточек к повторению сегодня')+
    (step?'<section class="panel">'+renderStep(step,state)+'</section>':
      '<div class="panel"><p>'+(next?'Ближайшая тренировка '+new Date(next[1].due).toLocaleDateString('ru')+'.':'Карточки появятся после первых заданий.')+'</p>'+
       (next?href('review/'+encodeURIComponent(next[0]),'Потренироваться сейчас','button subtle'):href('map','К карте','button subtle'))+'</div>');
}
function modeName() {
  if (state.settings.offline || state.settings.mode==='demo' || !aiStatus?.enabled || !navigator.onLine) return 'Демонстрационный режим';
  return 'DeepSeek Flash через Polza.ai';
}
const demos = [
  ['Как попросить место у прохода?','Скажите: “Could I have an aisle seat, please?” Затем попробуйте заменить aisle на window.'],
  ['Как спросить, где выход?','Скажите: “Excuse me, where is gate B12?” Для маршрута добавьте “How can I get there?”'],
  ['Почему two suitcases?','После two нужно множественное число: two suitcases. Слово luggage обозначает багаж в целом.'],
  ['Как сказать время посадки?','“Boarding starts at two forty-five p.m.” Затем попробуйте сказать, что посадка начинается в 15:10.']
];
function ai() {
  return top('ЛИЧНЫЙ НАСТАВНИК','Mission AI',modeName())+
    '<section class="panel"><p>Попрактикуйтесь в ситуациях из аэропорта. Выберите тему или задайте свой вопрос в облачном режиме.</p><div class="options">'+
    demos.map(([q],i)=>'<button data-mentor="'+i+'" class="button subtle">'+e(q)+'</button>').join('')+'</div><div id="mentor-history" aria-live="polite">'+mentor.map(([q,a])=>'<div class="mentor"><b>'+e(q)+'</b><p>'+e(a)+'</p></div>').join('')+'</div>'+
    (modeName().startsWith('DeepSeek')?'<form id="mentor-form"><label>Вопрос наставнику<textarea maxlength="500" required></textarea></label><button class="button primary">Отправить</button></form>':'')+'</section>';
}
function settings() {
  return top('ПАРАМЕТРЫ','Настройки')+'<section class="panel"><h2>Обучение</h2>'+
    '<label class="line">Скорость аудио <select id="rate"><option value=".75">0,75×</option><option value="1">1×</option><option value="1.25">1,25×</option></select></label>'+
    '<label class="line">Режим ИИ <select id="mode"><option value="auto">Облачный при доступности</option><option value="demo">Демонстрационный</option></select></label>'+
    '<label class="line">Тестовый режим <input id="test" type="checkbox" '+(state.settings.test?'checked':'')+'></label>'+
    '<label class="line">Имитировать офлайн для ИИ <input id="offline" type="checkbox" '+(state.settings.offline?'checked':'')+'></label>'+
    '<p>'+e(modeName())+' · '+(pwaReady?'Миссии сохранены офлайн':'Офлайн-копия ещё не готова')+'</p>'+
    (aiStatus?.usage ? '<p>Сегодня на сервере: '+e(aiStatus.usage.requests)+' запросов · '+e(aiStatus.usage.tokens)+' токенов · '+e(aiStatus.usage.rub.toFixed(5))+' ₽</p>':'')+
    '</section><section class="panel"><h2>Прогресс на этом устройстве</h2><p>Можно начать заново или пройти входную диагностику.</p><div class="options">'+href('diagnostic','Диагностика','button subtle')+'<button id="reset" class="button danger">Сбросить прогресс</button></div></section>';
}
const diagnostic = [
  ['Попросите место у окна.',['Can I have a window seat?','Where is the window?','There are two suitcases.'],0],
  ['Что означает “Turn right at the café”?',['Остановитесь у кафе','Поверните направо у кафе','Поверните налево у кафе'],1],
  ['Как сообщить, что у вас два чемодана?',['I have two luggage.','I have two suitcase.','I have two suitcases.'],2],
  ['Во сколько начинается посадка в “Boarding starts at a quarter to three”?',['15:15','14:45','14:15'],1],
];
function diagnosticPage() {
  const task = diagnostic[diagnosticIndex];
  const score = state.diagnostic ?? 0;
  return top('ПЕРЕД ПОЛЁТОМ','Входная диагностика','Четыре ситуации из первых миссий.')+
    (task?'<section class="panel"><div class="eyebrow">ВОПРОС '+(diagnosticIndex+1)+' / 4</div><h2>'+e(task[0])+'</h2><div class="options">'+task[1].map((x,i)=>'<button class="button subtle" data-diag="'+i+'">'+e(x)+'</button>').join('')+'</div></section>':
    '<section class="panel"><h2>'+score+' из 4</h2><p>'+(score<3?'Начните с Check-in и воспользуйтесь подсказками на репетиции.':'Начните с Check-in и попробуйте самостоятельные задания без подсказок.')+'</p>'+href(missionHref(missions[0]),'К первой миссии','button primary')+' <button id="redo-diagnostic" class="button subtle">Пройти снова</button></section>');
}
function lessonResult(m,list) {
  const final=m.variants?list:list.filter(step=>step.stage===5);
  const status=m.threshold?assessSteps(final,state.results,m.threshold,materialFor(m).key):null;
  const next=course[course.indexOf(m)+1];
  const passed=status?.passed??true;
  const previousPass=done(m);
  const after=next?href(missionHref(next),e(next.title),'button primary'):href('passport','Открыть English Passport','button primary');
  const speech=final.filter(step=>step.type==='speak').map(step=>state.results[step.id]?.speech);
  const corrections=final.filter(step=>step.answers?.length&&step.type!=='speak'&&!state.results[step.id]?.independent);
  const remedy=(m.variants?missions.slice(m.after==='on-the-plane'?0:4,m.after==='on-the-plane'?4:8):[m])
    .flatMap(mission=>reviewLists[mission.id].slice(0,2));
  return top(chapterLabel,e(m.title),passed||previousPass?'Этап завершён':'Нужна ещё одна попытка')+
    '<section class="panel"><h2>'+ (m.id==='check-in'?'Вы зарегистрированы':m.id==='gate'?'Вы нашли новый выход':m.variants?'Итоги контрольной':'Итоги переноса')+'</h2>'+
    '<p>Самостоятельно: '+(status?status.correct+' из '+status.total+' · порог '+status.needed+' · ключевая цель '+(status.target?'достигнута':'пока не достигнута'):final.filter(step=>state.results[step.id]?.independent).length+' из '+final.length)+'.</p>'+
    (state.missions[m.id]?.seconds?'<p>Активное время на заданиях: '+Math.max(1,Math.round(state.missions[m.id].seconds/60))+' мин.</p>':'')+
    (speech.length?'<p>Устная практика отдельно: '+speech.filter(x=>x==='self-review').length+' записано для самосверки, '+speech.filter(x=>['recognized','edited-transcript'].includes(x)).length+' распознано, '+speech.filter(x=>!x||x==='unverified').length+' без проверки речи.</p>':'')+
    (m.id==='check-in'&&state.pass?ticket(state.pass):'')+
    (corrections.length&&status?'<details><summary>Разбор заданий</summary>'+corrections.map(step=>'<p><strong>'+e(step.title)+'</strong><br>'+e(step.explanation)+'</p>').join('')+'</details>':'')+
    (!passed&&remedy.length?'<h3>Перед новой попыткой</h3><div class="options">'+remedy.map(step=>href('review/'+step.id,e(step.title),'button subtle')).join('')+'</div>':'')+
    '<div class="options">'+(passed||previousPass?after:'')+href('review','К повторению','button subtle')+
    (m.variants&&passed?'':'<button id="restart" class="button subtle">'+(m.variants?'Начать другой вариант':passed?'Пройти ещё раз':'Повторить перенос')+'</button>')+'</div></section>';
}
function lesson(m, rawIndex) {
  if (!m) return top(chapterLabel,'Миссия недоступна')+href('map','К карте','button primary');
  if (locked(m)) {
    const previous=predecessor(m);
    return top(chapterLabel,e(m.title),'Сначала завершите предыдущий этап.')+href(missionHref(previous),e(previous.title),'button primary');
  }
  const list = stepsFor(m);
  const index = state.settings.test && rawIndex !== undefined && /^\d+$/.test(rawIndex) ? Math.min(+rawIndex,list.length-1) : state.missions[m.id]?.index ?? 0;
  if (index >= list.length) return lessonResult(m,list);
  const step = list[index];
  const timings=m.time?[3,4,5,6,4,4,1]:stageMinutes;
  return '<div class="lesson-top">'+href('map','‹ К карте','text-link')+'<span>'+e(m.title)+'</span><span>'+ (index+1)+' / '+list.length+'</span></div>'+
    '<progress aria-label="Прогресс миссии" max="'+list.length+'" value="'+index+'"></progress><div class="stage-nav">'+materialFor(m).stages.map((s,i)=>'<span class="'+(i===step.stage?'current':i<step.stage?'past':'')+'" title="'+e(s.title)+'">'+ (state.settings.test?href(missionHref(m)+'/'+list.findIndex(x=>x.stage===i),String(i+1),'stage-link'):i+1)+'</span>').join('')+'</div>'+
    '<section class="panel lesson-panel"><div class="eyebrow">'+(m.variants?'ВАРИАНТ '+((state.missions[m.id]?.variant??0)%m.variants.length+1)+' · 75% И КЛЮЧЕВАЯ ЦЕЛЬ':'ЭТАП '+(step.stage+1)+' / '+e(m.stages[step.stage].title)+' · '+timings[step.stage]+' мин')+'</div>'+
    (step.type==='dialogue'&&['check-in','gate'].includes(m.id)?'<div class="speaker-strip"><img src="'+assets[m.id==='check-in'?0:1]+'" alt=""><span><strong>'+(m.id==='check-in'?'Майя':'Лео')+'</strong><small>'+e(modeName())+'</small></span></div>':'')+renderStep(step,state)+'</section>';
}
function storeStep(step, result, reviewMode) {
  const canReview=!step.assessment&&(reviewMode||step.answers||['match','route','board'].includes(step.type));
  if (canReview && (!result.correct || result.hints)) {
    state.review[step.id] = schedule(state.review[step.id], false);
  } else if (canReview && (reviewMode || !state.review[step.id])) state.review[step.id] = schedule(state.review[step.id], true);
  if(result.independent&&!step.assessment&&step.skill) {
    const label=skillLabel(step);
    state.evidence[label]=addEvidence(state.evidence[label],Date.now(),!reviewMode&&(step.transfer||step.stage===5));
  }
  if (!reviewMode) {
    state.results[step.id] = result;
    for (const word of step.words ?? []) {
      const key = 'word:'+word.en;
      state.review[key] ??= schedule(null,true);
    }
  }
  save();
}
function render() {
  const route = location.hash.slice(1) || 'home';
  const [page,id,raw] = route.split('/');
  const m = course.find(x=>x.id===id);
  if (route!==lastRoute) { resetMedia(); root.classList.remove('menu-open'); lastRoute=route; }
  const pagesHtml = {home,map:mapPage,words,review:()=>review(id?decodeURIComponent(id):undefined),errors,passport,ai,settings,diagnostic:diagnosticPage,lesson:()=>lesson(m,raw)};
  const content = (pagesHtml[page] ?? home)();
  root.innerHTML = '<aside class="sidebar"><a class="brand" href="#home"><span class="logo">✈</span><span>English Mission<small>MY NEW LIFE</small></span></a><nav aria-label="Разделы">'+
    pages.map(([url,icon,label])=>'<a href="#'+url+'" '+(url===page?'aria-current="page"':'')+'><span class="nav-icon" aria-hidden="true">'+icon+'</span>'+label+(url==='review'&&due().length?'<b>'+due().length+'</b>':'')+'</a>').join('')+
    '</nav><div class="sidebar-bottom"><span class="live-dot"></span> '+(pwaReady?'Готово к офлайн':'Прогресс на устройстве')+'</div></aside><div class="shell"><header class="topbar"><button id="menu" class="button subtle" aria-expanded="false" aria-label="Меню">☰</button><span>MY NEW LIFE <i></i> УЧЕБНОЕ ПУТЕШЕСТВИЕ</span><a href="#passport" class="profile" aria-label="English Passport">EP</a></header><main id="main" tabindex="-1">'+
    (storageError?'<p class="notice">Браузер заблокировал сохранение прогресса.</p>':'')+content+'</main></div>';
  document.querySelector('#menu').onclick = event => {
    const open = root.classList.toggle('menu-open');
    event.currentTarget.setAttribute('aria-expanded',String(open));
  };
  if(page==='lesson' && m && !locked(m)) bindLesson(m,raw);
  if(page==='review' && reviewItem) {
    const step = reviewTask(reviewItem);
    if(step) bindStep(step,state,{
      mistake, next:result=>{resetMedia();storeStep(step,result,true); if (id) location.hash='review'; else render();}, cloud
    });
  }
  if(page==='words') document.querySelector('#word-filter').oninput = ev => {
    query=ev.target.value; document.querySelector('#word-results').innerHTML=wordResults();
  };
  if(page==='settings') bindSettings();
  if(page==='ai') bindMentor();
  if(page==='diagnostic') bindDiagnostic();
}
function mistake(step,answer) {
  state.mistakes.push({id:step.id,title:step.title??'Повторение',answer:String(answer).slice(0,200),explanation:step.explanation??step.answers?.[0]??''});
  state.mistakes=state.mistakes.slice(-100);
  if (step.answers || ['match','board','route'].includes(step.type)) state.review[step.id]=schedule(state.review[step.id],false);
  save();
}
function bindLesson(m,rawIndex) {
  const list=stepsFor(m);
  const testJump=state.settings.test && rawIndex!==undefined && /^\d+$/.test(rawIndex);
  const current=state.missions[m.id]??{index:0};
  const index=testJump ? Math.min(+rawIndex,list.length-1) : current.index;
  const restart=document.querySelector('#restart');
  if(restart) restart.onclick=()=>{
    const failed=m.threshold&&!done(m);
    const start=failed&&!m.variants?list.findIndex(step=>step.stage===5):0;
    state.missions[m.id]={...current,index:start,variant:(current.variant??0)+(m.variants?1:0)};
    save(); render();
  };
  if(!list[index]) return;
  const step=list[index];
  const startTime=performance.now();
  bindStep(step,state,{
    cloud,mistake:testJump?()=>{}:mistake,
    next:result=>{
      resetMedia();
      if(testJump) { location.hash=index+1<list.length?missionHref(m)+'/'+(index+1):'map'; return; }
      storeStep(step,result,false);
      if(step.kind==='issue') state.pass={...flightPass};
      if(step.travelTicket) state.travelTicket=step.travelTicket;
      const final=m.variants?list:list.filter(item=>item.stage===5);
      const passed=index+1===list.length&&(!m.threshold||assessSteps(final,state.results,m.threshold,materialFor(m).key).passed);
      if(passed) for(const card of reviewLists[m.id]??[]) state.review[card.id]??=schedule(null,true);
      state.missions[m.id]={...current,index:index+1,done:done(m)||passed,
        seconds:(current.seconds??0)+Math.min(300,Math.round((performance.now()-startTime)/1000))};
      save(); render(); document.querySelector('.lesson-panel h1, .page-title h1')?.focus(); window.scrollTo(0,0);
    }
  });
}
async function cloud(payload) {
  if(modeName().startsWith('DeepSeek')) {
    try {
      const response=await fetch('./api/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(18000)});
      if(response.ok) return await response.json();
    } catch { /* Offline deterministic assessment remains available. */ }
  }
  return null;
}
function bindMentor() {
  document.querySelectorAll('[data-mentor]').forEach(button=>button.onclick=()=>{
    mentor.push(demos[+button.dataset.mentor]); render();
  });
  const form=document.querySelector('#mentor-form');
  if(form) form.onsubmit=async ev=>{
    ev.preventDefault(); const q=form.querySelector('textarea').value.trim(); if(!q)return;
    const submit=form.querySelector('button'); submit.disabled=true;
    try {
      const response=await cloud({kind:'mentor',answer:q,focus:state.mistakes.at(-1)?.id??''});
      mentor.push([q,response?.feedback??'Облачный ответ сейчас недоступен. Попробуйте готовую тему выше.']);
    } finally { if(location.hash==='#ai') render(); }
  };
}
function bindSettings(){
  const rate=document.querySelector('#rate');
  rate.value=String(state.settings.rate);
  rate.onchange=()=>{state.settings.rate=+rate.value;save();};
  const mode=document.querySelector('#mode');
  mode.value=state.settings.mode;
  mode.onchange=()=>{state.settings.mode=mode.value;save();render();};
  for(const name of ['test','offline']){
    const input=document.querySelector('#'+name);
    input.onchange=()=>{state.settings[name]=input.checked;save();render();};
  }
  document.querySelector('#reset').onclick=()=>{
    if(!confirm('Сбросить прогресс, результаты и настройки на этом устройстве?'))return;
    state=emptyProgress(); mentor=[]; diagnosticIndex=0; diagnosticScore=0; save(); location.hash='home';
  };
}
function bindDiagnostic(){
  document.querySelectorAll('[data-diag]').forEach(btn=>btn.onclick=()=>{
    if(+btn.dataset.diag===diagnostic[diagnosticIndex][2]) diagnosticScore++;
    diagnosticIndex++;
    if(diagnosticIndex===diagnostic.length){state.diagnostic=diagnosticScore;save();}
    render();
  });
  const retry=document.querySelector('#redo-diagnostic');
  if(retry)retry.onclick=()=>{diagnosticIndex=0;diagnosticScore=0;render();};
}
async function refreshStatus(){
  try {const response=await fetch('./api/status',{cache:'no-store',signal:AbortSignal.timeout(3500)}); if(response.ok&&response.headers.get('content-type')?.includes('application/json'))aiStatus=await response.json();}
  catch { aiStatus=null; }
  if(['#settings','#ai'].includes(location.hash))render();
}
addEventListener('hashchange',()=>{render();window.scrollTo(0,0);if(location.hash==='#settings'||location.hash==='#ai')void refreshStatus();});
render();
void refreshStatus();
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
    pwaReady=true;
    const status=document.querySelector('.sidebar-bottom');
    if(status) status.innerHTML='<span class="live-dot"></span> Готово к офлайн';
  }).catch(()=>{});
}
