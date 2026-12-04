import {readQueue,saveQueue,addDifficult} from './review-core.js';
import {theory,questions,vocabulary,correct,result} from './interactive-001-data.js';
const host=document.querySelector('#interactive-001');
if(host){
const fallback=document.querySelector('#original-lesson'),key='english-mission:textbook:interactive:001:v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const total=theory.length+questions.length;let state={step:0,records:{},spoken:false};let storageOK=true;
try{const old=JSON.parse(localStorage.getItem(key)||'null');if(old&&Number.isInteger(old.step)&&old.step>=0&&old.step<=total&&old.records&&typeof old.records==='object'){state={step:old.step,records:old.records,spoken:old.spoken===true,reviewScheduled:old.reviewScheduled===true};}}catch{storageOK=false;}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{storageOK=false;}};
const setJournal=(value)=>{const s=document.querySelector('#status');if(s){s.value=value;s.dispatchEvent(new Event('change'));}};
const syncDraft=()=>{const d=document.querySelector('#draft');if(d){d.value=questions.map((q,i)=>state.records[i]?.value?String(i+1)+'. '+state.records[i].value:'').filter(Boolean).join('\n');d.dispatchEvent(new Event('input'));}};
const audioIds=new Set((host.dataset.audio||'').split(','));
const wordHelp='<details class="vocab-help"><summary>Слова и перевод</summary><dl>'+vocabulary.map(([a,b])=>'<div><dt lang="en">'+esc(a)+'</dt><dd>'+esc(b)+'</dd></div>').join('')+'</dl></details>';
function sound(id){return audioIds.has(id)?'<button class="sound-button" type="button" data-audio="'+id+'" aria-label="Прослушать пример"><span aria-hidden="true">▶</span> Слушать</button>':'<small class="muted">Запись пока недоступна</small>';}
const audio=new Audio();let audioButton=null;
function stopAudio(){audio.pause();if(audioButton){audioButton.innerHTML='<span aria-hidden="true">▶</span> Слушать';audioButton=null;}}
audio.addEventListener('ended',stopAudio);
audio.addEventListener('error',()=>{stopAudio();const n=host.querySelector('#audio-message');if(n)n.textContent='Не удалось загрузить запись. Проверьте соединение.';});
function move(n){stopAudio();state.step=Math.max(0,Math.min(total,n));save();render(true);}
function render(focus=false){
 const step=state.step, isTheory=step<theory.length, finished=step===total;
 const title=finished?'Итоги занятия':isTheory?theory[step].title:step<theory.length+3?'Проверка понимания':step<theory.length+8?'Тренировка':'Самостоятельное применение';
 const phase=finished?'Результат':isTheory?'Объяснение':step<theory.length+3?'Понимание':step<theory.length+8?'Практика':'Новая ситуация';
 let html='<div class="pilot-top"><div class="eyebrow">ЗАНЯТИЕ 2 · '+esc(phase)+'</div><span class="pilot-counter">'+Math.min(step+1,total)+' / '+total+'</span></div><progress aria-label="Шаги занятия" max="'+total+'" value="'+Math.min(step+1,total)+'"></progress><section class="pilot-card"><h1 id="pilot-title" tabindex="-1">'+esc(title)+'</h1>';
 if(isTheory){
  const t=theory[step];
  html+='<p class="pilot-lead">'+esc(t.lead)+'</p>';
  if(t.groups)html+='<div class="be-grid">'+t.groups.map(([p,r,v])=>'<div class="be-tile"><span lang="en">'+esc(p)+'</span><strong lang="en">'+esc(v)+'</strong><small>'+esc(r)+'</small></div>').join('')+'</div>';
  html+='<div class="example-list">'+t.cards.map(([en,ru,id])=>'<div class="example-card"><div><strong lang="en">'+esc(en)+'</strong><small>'+esc(ru)+'</small></div>'+sound(id)+'</div>').join('')+'</div><p id="audio-message" class="muted" role="status">Послушайте и повторите вслух. Записи синтетические.</p><div class="pilot-tip">'+esc(t.tip)+'</div>';
 }else if(!finished){
  const i=step-theory.length,q=questions[i],r=state.records[i]||{},done=r.solved||r.revealed;
  html+='<p class="muted">'+(i<6?'Выберите нужную форму.':i<8?'Напишите полное предложение на английском.':'Составьте полное предложение без подсказки.')+'</p><div class="question-box"><div class="question-text" '+(q.kind==='choice'?'lang="en"':'')+'>'+esc(q.prompt)+'</div><p>'+esc(q.ru)+'</p></div>';
  if(q.kind==='choice')html+='<div class="choice-grid">'+['am','is','are'].map(v=>'<button type="button" class="choice'+(r.value===v?(r.solved?' correct':' wrong'):'')+'" data-choice="'+v+'" '+(done?'disabled':'')+'>'+v+'</button>').join('')+'</div>';
  else html+='<form id="answer-form"><label for="answer">Ваш ответ</label><input id="answer" lang="en" autocomplete="off" autocapitalize="sentences" spellcheck="false" value="'+esc(r.value||'')+'" '+(done?'disabled':'')+'><button class="btn primary" type="submit" '+(done?'disabled':'')+'>Проверить</button></form>';
  if(r.solved)html+='<div class="feedback good" role="status"><strong>Верно!</strong><p>'+esc(q.why)+'</p></div>';
  else if(r.revealed)html+='<div class="feedback neutral" role="status"><strong>Образец: <span lang="en">'+esc(q.answers[0])+'</span></strong><p>'+esc(q.why)+'</p><p>Этот ответ не считается самостоятельным.</p></div>';
  else if(r.tries)html+='<div class="feedback bad" role="status"><strong>'+(q.kind==='choice'?'Не совсем. Попробуйте ещё раз.':'Ответ не совпал с известными вариантами.')+'</strong><p>'+(q.kind==='choice'?'Вспомните, о ком говорится в предложении.':'Проверьте форму am/is/are, порядок слов и полный смысл. Другой естественный вариант может быть допустим.')+'</p></div><button class="btn secondary" type="button" id="reveal">Посмотреть образец</button>';
  if(!done&&i<8)html+=wordHelp;
 }else{
  const r=result(state.records);
  html+='<div class="pilot-score"><strong>'+r.first+' / '+r.total+'</strong><span>верно с первой попытки без словаря</span></div><p>Решено: '+r.solved+' из '+r.total+' · С просмотром образца: '+r.help+'.</p><p>'+ (r.first===r.total?'Все письменные задания выполнены с первой попытки без словаря.':'Повторите задания, в которых потребовались исправления, словарь или образцы.')+'</p><div class="pilot-tip"><strong>Закрепите устно</strong><p>Закройте ответы. Представьте Sam и Lina: имя, страна, занятие. Запишите себя на диктофон и сравните с изученными моделями. Это самостоятельная репетиция; качество речи автоматически не оценено.</p><label><input type="checkbox" id="spoken" '+(state.spoken?'checked':'')+'> Я произнёс(ла) шесть фраз вслух</label></div><p class="muted">Завтра повторите три трудных пункта; через 3–7 дней представьте других людей.</p><button id="restart-pilot" class="btn secondary" type="button">Пройти заново</button>';
 }
 html+='</section>';
 const unlocked=isTheory||finished||state.records[step-theory.length]?.solved||state.records[step-theory.length]?.revealed;
 html+='<div class="pilot-nav"><button class="btn secondary" id="prev-step" type="button" '+(!step?'disabled':'')+'>← Назад</button>'+ (finished?'<a class="btn primary" href="A1-G001.html">К закреплению →</a>':'<button class="btn primary" id="next-step" type="button" '+(!unlocked?'disabled':'')+'>'+(step===total-1?'Результат':'Продолжить →')+'</button>')+'</div>';
 if(!storageOK)html+='<p class="muted" role="status">Хранилище недоступно: прогресс может не сохраниться.</p>';
 host.innerHTML=html;host.hidden=false;fallback.hidden=true;
 if(focus){host.querySelector('#pilot-title').focus({preventScroll:true});window.scrollTo(0,0);}
 host.querySelectorAll('[data-audio]').forEach(b=>b.onclick=()=>{if(audioButton===b&&!audio.paused){stopAudio();return;}stopAudio();audioButton=b;b.textContent='■ Остановить';audio.src='../../audio/A1/A1-001-EX-'+b.dataset.audio+'.mp3';audio.play().catch(()=>{stopAudio();const n=host.querySelector('#audio-message');if(n)n.textContent='Не удалось воспроизвести запись.';});});
 host.querySelector('#prev-step').onclick=()=>move(step-1);
 const next=host.querySelector('#next-step');if(next)next.onclick=()=>{if(unlocked)move(step+1);};
 if(!isTheory&&!finished){
  const i=step-theory.length,q=questions[i];
  const submit=value=>{if(!String(value).trim())return;const old=state.records[i]||{};if(old.solved||old.revealed)return;const ok=correct(q,value);state.records[i]={value,tries:(old.tries||0)+1,first:old.tries?old.first===true:ok&&!old.hinted,solved:ok,revealed:false};save();syncDraft();render();const f=host.querySelector('.feedback');if(f){f.tabIndex=-1;f.focus({preventScroll:true});}};
  host.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>submit(b.dataset.choice));
  const form=host.querySelector('#answer-form');if(form)form.onsubmit=e=>{e.preventDefault();submit(form.querySelector('input').value);};
  const help=host.querySelector('.vocab-help');if(help)help.addEventListener('toggle',()=>{if(help.open){state.records[i]={...state.records[i],hinted:true};save();}});
  const reveal=host.querySelector('#reveal');if(reveal)reveal.onclick=()=>{state.records[i]={...state.records[i],revealed:true};save();render();};
 }
 if(finished){const r=result(state.records);if(!state.reviewScheduled){try{const difficult=questions.flatMap((q,i)=>!state.records[i]?.first?[{index:i,prompt:q.prompt+' — '+q.ru,answers:q.answers,why:q.why}]:[]);if(saveQueue(localStorage,addDifficult(readQueue(localStorage),'A1-001',difficult))){state.reviewScheduled=true;save();}}catch{storageOK=false;}}const journal=()=>setJournal(!state.spoken?'unchecked':r.first===r.total?'done':r.help?'help':'repeat');journal();const spoken=host.querySelector('#spoken');spoken.onchange=()=>{state.spoken=spoken.checked;save();journal();};host.querySelector('#restart-pilot').onclick=()=>{if(confirm('Начать заново? Результаты этого занятия будут сброшены, заметки сохранятся.')){state={step:0,records:{},spoken:false};save();syncDraft();setJournal('');render(true);}};}
}
render();
}
