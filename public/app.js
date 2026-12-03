import { missions, chapters } from './content.js';
import { stepsOf, flightPass, schedule, readProgress, emptyProgress } from './engine.js';
import { renderStep, bindStep, resetMedia } from './player.js';

const root = document.querySelector('#app');
const pages = [
  ['home','⌂','Главная'], ['map','◇','Карта путешествия'], ['words','▤','Словарь'],
  ['review','↻','Повторение'], ['errors','◌','Мои ошибки'], ['passport','▣','English Passport'],
  ['ai','✧','Mission AI'], ['settings','⚙','Настройки']
];
const assets = ['./art/check-in.webp','./art/gate.webp'];
const stepLists = Object.fromEntries(missions.map(m => [m.id,stepsOf(m)]));
const allSteps = Object.values(stepLists).flat();
const terms = allSteps.flatMap(s => s.words ?? []);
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
const locked = m => m.id === 'gate' && !state.pass && !state.settings.test;
const due = () => Object.entries(state.review).filter(([, value]) => value.due <= Date.now()).map(([key]) => key);
const countDone = () => missions.filter(done).length;
const missionHref = m => 'lesson/'+m.id;
function top(label,title,body='') {
  return '<header class="page-title"><div class="eyebrow">'+label+'</div><h1>'+title+'</h1>'+(body?'<p>'+body+'</p>':'')+'</header>';
}
function missionCard(m,i) {
  const started = state.missions[m.id]?.index > 0;
  return '<article class="mission-card"><div class="mission-image mission-image-'+i+'" style="--art:url('+assets[i]+')"><span class="badge">МИССИЯ 0'+(i+1)+'</span></div><div class="mission-copy"><div class="card-meta"><span>◷ 20–25 мин</span><span>'+ (done(m)?'✓ Завершено':locked(m)?'После Check-in':'Доступно') +'</span></div><h3 lang="en">'+m.title+'</h3><p>'+m.ru+'</p>'+
    (locked(m)?href(missionHref(missions[0]),'Сначала Check-in','button subtle'):href(missionHref(m),done(m)?'Посмотреть результаты':started?'Продолжить':'Начать миссию','button '+(i===0?'primary':'subtle')))+ '</div></article>';
}
function home() {
  const active = missions.find(m => !done(m));
  return '<section class="hero"><div class="hero-content"><div class="eyebrow"><span class="live-dot"></span> '+chapterLabel+'</div><h1>Ваш английский.<br><em>Ваше путешествие.</em></h1><p>Первый рейс, новый город и разговоры, которые действительно нужны в дороге.</p>'+
    href(active?missionHref(active):'passport',active?(state.missions[active.id]?.index?'Продолжить миссию':'Начать путешествие'):'Открыть English Passport','button primary')+
    '</div><div class="hero-tag"><span>✈</span> ТЕРМИНАЛ ВЫЛЕТА <b>EM204</b></div></section>'+
    '<section class="journey-heading"><div><div class="eyebrow">'+chapterLabel+'</div><h2>Первые миссии</h2></div>'+href('map','Вся карта','text-link')+'</section><div class="mission-grid">'+missions.map(missionCard).join('')+'</div>'+
    '<section class="lower-card"><div><h3>С чего начать?</h3><p>Короткая диагностика подскажет, какие фразы стоит потренировать.</p></div>'+href('diagnostic','Пройти диагностику','button subtle')+'</section>';
}
function mapPage() {
  return top('МАРШРУТ','Карта путешествия','6 глав · 48 миссий · '+countDone()+' из 2 доступных завершено')+
    '<div class="chapter-track">'+chapters.map(([name,ru,names],i)=>'<details class="chapter" '+(i===0?'open':'')+'><summary><span class="pin">'+String(i+1).padStart(2,'0')+'</span><span><b>'+name+'</b><small>'+ru+'</small></span><span class="future">'+(i===0?countDone()+' / 8':'В планах')+'</span></summary><ol>'+names.map((title,j)=>'<li>'+(i===0&&j<2&&!locked(missions[j])?href(missionHref(missions[j]),title,'text-link'):e(title)+' <small>'+(i===0&&j===1?'После Check-in':'В планах')+'</small>')+'</li>').join('')+'</ol></details>').join('')+'</div>';
}
export function ticket(pass) {
  return '<div class="ticket"><div class="ticket-top"><span>✈ ENGLISH MISSION</span><span>BOARDING PASS</span></div><strong>'+e(pass.city)+'</strong><div class="ticket-grid">'+[['Flight',pass.flight],['Gate',pass.gate],['Boarding time',pass.time],['Seat',pass.seat]].map(([label,value])=>'<div><small>'+label+'</small><b>'+e(value)+'</b></div>').join('')+'</div></div>';
}
function passport() {
  const levels = {};
  for (const step of allSteps) {
    const result = state.results[step.id];
    if (!result) continue;
    const rank = result.independent && step.stage===5 ? 3 : result.correct && !result.hints ? 2 : 1;
    levels[step.skill] = Math.max(levels[step.skill] ?? 0, rank);
  }
  return top('ВАШ ПРОФИЛЬ','English Passport','Паспорт навыков, которые вы практиковали в миссиях.')+
    (state.pass?ticket(state.pass):'<p class="panel">Посадочный талон появится после прохождения Check-in.</p>')+
    '<div class="panel"><h2>Освоенные навыки</h2>'+ (Object.keys(levels).length?Object.entries(levels).map(([skill,rank])=>'<div class="line"><strong>'+e(skill)+'</strong><span>'+['','Изучен','Закреплён','Применён в новой ситуации'][rank]+'</span></div>').join(''):'<p>Пройдите первую миссию, чтобы увидеть навыки.</p>')+'</div>';
}
function words() {
  return top('СЛОВАРЬ','Дорожные выражения','Переводы и примеры из обеих миссий.')+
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
function review(id) {
  reviewItem = id || due()[0];
  const step = allSteps.find(s=>s.id===reviewItem);
  const term = terms.find(t=>'word:'+t.en===reviewItem);
  const next = Object.entries(state.review).sort((a,b)=>a[1].due-b[1].due)[0];
  return top('ИНТЕРВАЛЬНОЕ ПОВТОРЕНИЕ','Повторение',due().length+' карточек к повторению сегодня')+
    (step||term?'<section class="panel">'+renderStep(step ?? {id:reviewItem,type:'write',title:'Вспомните выражение',prompt:term.ru,answers:[term.en],explanation:term.example},state)+'</section>':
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
function lesson(m, rawIndex) {
  if (!m || locked(m)) return top(chapterLabel,'Сначала Check-in','Чтобы начать вторую миссию, получите посадочный талон.')+href(missionHref(missions[0]),'К регистрации','button primary');
  const list = stepLists[m.id];
  const index = state.settings.test && rawIndex !== undefined && /^\d+$/.test(rawIndex) ? Math.min(+rawIndex,list.length-1) : state.missions[m.id]?.index ?? 0;
  if (index >= list.length) {
    const final = list.filter(s=>s.stage===5);
    const independent = final.filter(s=>state.results[s.id]?.independent).length;
    return top(chapterLabel,m.title,'Миссия завершена')+'<section class="panel"><h2>'+ (m.id==='check-in'?'Вы зарегистрированы':'Вы нашли новый выход')+'</h2><p>Самостоятельно с первой попытки: '+independent+' из '+final.length+' финальных заданий.</p>'+
      (m.id==='check-in'&&state.pass?ticket(state.pass):'')+'<div class="options">'+href(m.id==='check-in'?missionHref(missions[1]):'passport',m.id==='check-in'?'Find Your Gate':'Открыть English Passport','button primary')+
      href('review','К повторению','button subtle')+'<button id="restart" class="button subtle">Пройти ещё раз</button></div></section>';
  }
  const step = list[index];
  return '<div class="lesson-top">'+href('map','‹ К карте','text-link')+'<span>'+e(m.title)+'</span><span>'+ (index+1)+' / '+list.length+'</span></div>'+
    '<progress aria-label="Прогресс миссии" max="'+list.length+'" value="'+index+'"></progress><div class="stage-nav">'+m.stages.map((s,i)=>'<span class="'+(i===step.stage?'current':i<step.stage?'past':'')+'" title="'+e(s.title)+'">'+ (state.settings.test?href(missionHref(m)+'/'+list.findIndex(x=>x.stage===i),String(i+1),'stage-link'):i+1)+'</span>').join('')+'</div>'+
    '<section class="panel lesson-panel"><div class="eyebrow">ЭТАП '+(step.stage+1)+' / '+e(m.stages[step.stage].title)+' · '+stageMinutes[step.stage]+' мин</div>'+(step.type==='dialogue'?'<div class="speaker-strip"><img src="'+assets[m.id==='check-in'?0:1]+'" alt=""><span><strong>'+(m.id==='check-in'?'Майя':'Лео')+'</strong><small>'+e(modeName())+'</small></span></div>':'')+renderStep(step,state)+'</section>';
}
function storeStep(step, result, reviewMode) {
  const canReview=reviewMode||step.answers||['match','route','board'].includes(step.type);
  if (canReview && (!result.correct || result.hints)) {
    state.review[step.id] = schedule(state.review[step.id], false);
  } else if (canReview && (reviewMode || !state.review[step.id])) state.review[step.id] = schedule(state.review[step.id], true);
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
  const m = missions.find(x=>x.id===id);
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
    const step = allSteps.find(s=>s.id===reviewItem);
    const term = terms.find(t=>'word:'+t.en===reviewItem);
    if(step||term) bindStep(step ?? {id:reviewItem,type:'write',answers:[term.en],explanation:term.example},state,{
      mistake, next:result=>{storeStep(step??{id:reviewItem},result,true); if (id) location.hash='review'; else render();}, cloud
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
  const list=stepLists[m.id];
  const testJump=state.settings.test && rawIndex!==undefined && /^\d+$/.test(rawIndex);
  const index=testJump ? Math.min(+rawIndex,list.length-1) : state.missions[m.id]?.index??0;
  const restart=document.querySelector('#restart');
  if(restart) restart.onclick=()=>{state.missions[m.id]={...state.missions[m.id],index:0}; save(); render();};
  if(!list[index]) return;
  const step=list[index];
  bindStep(step,state,{
    cloud,mistake:testJump?()=>{}:mistake,
    next:result=>{
      resetMedia();
      if(testJump) { location.hash=index+1<list.length?missionHref(m)+'/'+(index+1):'map'; return; }
      storeStep(step,result,false);
      if(step.kind==='issue') state.pass={...flightPass};
      state.missions[m.id]={index:index+1,done:done(m)||index+1===list.length};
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
