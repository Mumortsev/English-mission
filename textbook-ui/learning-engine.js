// Shared engine: all steps are generated from the source manuscript at build time.
const root=document.querySelector('#learning-engine');
if(root){
const raw=document.querySelector('#learning-data');
const lesson=JSON.parse(raw.textContent),steps=lesson.steps,id=lesson.id,storageKey='english-mission:textbook:engine:v1:'+id;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const norm=s=>String(s??'').normalize('NFC').trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ');
let state={step:0,records:{},finished:false};let saved=true;
try{const old=JSON.parse(localStorage.getItem(storageKey)||'null');if(old&&Number.isInteger(old.step)&&old.step>=0&&old.step<=steps.length&&old.records&&typeof old.records==='object')state={step:old.step,records:old.records,finished:old.finished===true,finalStatus:['done','help','repeat','unchecked'].includes(old.finalStatus)?old.finalStatus:''};}catch{saved=false;}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(state));}catch{saved=false;}}
function record(i,patch){state.records[i]={...(state.records[i]||{}),...patch};save();}
function journal(status){
 const field=document.querySelector('#status');if(field){field.value=status;field.dispatchEvent(new Event('change'));}
}
function draft(){
 const d=document.querySelector('#draft');if(d){d.value=steps.map((s,i)=>state.records[i]?.value?String(i+1)+'. '+s.title+'\n'+state.records[i].value:'').filter(Boolean).join('\n\n');d.dispatchEvent(new Event('input'));}
}
const vocab=lesson.template==='vocabulary',isAssessment=lesson.template==='assessment';
const phase={word:'Изучение',recall:'Воспроизведение',closed:'Практика',study:'Объяснение и материалы',response:'Самостоятельная работа',check:'Самопроверка'};
const skill={vocabulary:'Лексика',grammar:'Грамматика',practice:'Закрепление',pronunciation:'Произношение',integrated:'Практическая ситуация',speaking:'Говорение',writing:'Письмо',reading:'Чтение',listening:'Аудирование',review:'Повторение',assessment:'Контроль знаний',study:'Занятие'};
function move(n){for(const a of root.querySelectorAll('audio'))a.pause();state.step=Math.max(0,Math.min(steps.length,n));save();render(true);}
function scheduleReview(){
 const key='english-mission:textbook:review:v1';
 try{const queue=JSON.parse(localStorage.getItem(key)||'{}');
 const difficult=steps.flatMap((s,i)=>{const r=state.records[i];return ['recall','closed'].includes(s.kind)&&(!r?.first||r?.revealed)?[{index:i,title:s.title,prompt:s.prompt||s.meaning}]:[]});
 if(difficult.length){const today=new Date();const dates=[1,3,7,14].map(n=>{const d=new Date(today);d.setDate(d.getDate()+n);return d.toISOString();});queue[id]={dates,difficult};}else delete queue[id];
 localStorage.setItem(key,JSON.stringify(queue));}catch{saved=false;}
}
function render(focus=false){
 const i=state.step,finished=i===steps.length,s=steps[i],r=state.records[i]||{},auto=s&&['recall','closed'].includes(s.kind),response=s&&['response','check'].includes(s.kind);
 let html='<div class="pilot-top"><div class="eyebrow">'+esc(skill[lesson.template]||lesson.category)+' · '+(finished?'Итоги':esc(phase[s.kind]))+'</div><span class="pilot-counter">'+Math.min(i+1,steps.length)+' / '+steps.length+'</span></div><progress aria-label="Шаги занятия" max="'+steps.length+'" value="'+Math.min(i+1,steps.length)+'"></progress><section class="pilot-card engine-card"><h1 id="engine-title" tabindex="-1">'+esc(finished?'Итоги занятия':s.title)+'</h1>';
 if(finished){
  const all=steps.map((s,j)=>({s,r:state.records[j]||{}})),automatic=all.filter(x=>['recall','closed'].includes(x.s.kind)),first=automatic.filter(x=>x.r.first===true).length,solved=automatic.filter(x=>x.r.solved===true).length,help=automatic.filter(x=>x.r.revealed).length,manual=all.filter(x=>['response','check'].includes(x.s.kind)),review=manual.filter(x=>x.r.self==='repeat').length;
  html+='<p>Вы дошли до конца занятия. Результаты автоматических заданий и личная самопроверка учитываются отдельно.</p>';
  if(automatic.length)html+='<div class="pilot-score"><strong>'+first+' / '+automatic.length+'</strong><span>совпали с ключом с первой попытки</span></div><p>Всего совпали с ключом: '+solved+' · Открыто образцов: '+help+'</p>';
  if(manual.length)html+='<p>Блоков самостоятельной работы: '+manual.length+' · Отмечено на повторение: '+review+'. Открытые ответы и произношение автоматически не оцениваются.</p>';
  html+='<div class="pilot-tip"><strong>Что дальше?</strong><p>Повторите трудные задания через 1, 3, 7 и 14 дней. Отметка о выполнении не является подтверждением уровня A1.</p></div><label for="engine-final-status">Личная отметка занятия</label><select id="engine-final-status"><option value="unchecked">Навык не проверен</option><option value="repeat">Нужно повторить</option><option value="help">С подсказкой</option><option value="done">Самостоятельно выполнено (самооценка)</option></select><button class="btn secondary" id="engine-restart" type="button">Начать занятие заново</button>';
 }else if(s.kind==='word'){
  html+='<div class="word-card"><strong lang="en">'+esc(s.word)+'</strong><span>'+esc(s.meaning)+'</span><div lang="en" class="word-example">'+esc(s.example)+'</div></div><p class="muted">Произнесите слово и прочитайте модель. Незнакомые конструкции пока воспринимайте как готовые выражения.</p>';
 }else if(auto){
  html+='<div class="question-box"><div class="question-text">'+esc(s.prompt||s.meaning)+'</div><p>'+(s.kind==='recall'?'Напишите английскую единицу из этого занятия.':'Напишите ответ на английском.')+'</p></div><form id="engine-answer"><label for="engine-value">Ваш ответ</label><input id="engine-value" autocomplete="off" spellcheck="false" lang="en" value="'+esc(r.value||'')+'" '+(r.solved||r.revealed?'disabled':'')+'><button type="submit" class="btn primary" '+(r.solved||r.revealed?'disabled':'')+'>Проверить</button></form>';
  if(r.solved)html+='<div class="feedback good" role="status"><strong>Совпало с ключом</strong><p>'+esc(s.why||s.example)+'</p></div>';
  else if(r.revealed)html+='<div class="feedback neutral" role="status"><strong>Образец: <span lang="en">'+esc(s.answers.join(' / '))+'</span></strong><p>'+esc(s.why||s.example)+'</p><p>Не засчитывается как самостоятельный ответ.</p></div>';
  else if(r.tries)html+='<div class="feedback bad" role="status"><strong>Ответ не совпал с ключом.</strong><p>Проверьте написание. Другой естественный вариант может быть допустим; сравните его с моделью.</p></div><button id="engine-reveal" class="btn secondary" type="button">Показать образец</button>';
 }else{
  html+='<div class="engine-source paper">'+s.html+'</div>';
  if(response)html+='<div class="engine-work"><label for="engine-draft">'+(lesson.template==='speaking'||lesson.template==='pronunciation'?'Запишите, что произнесли, или отметьте результат устной репетиции.':'Запишите ответы до открытия ключей.')+'</label><textarea id="engine-draft" rows="4" placeholder="Ответы или заметки…">'+esc(r.value||'')+'</textarea><label for="engine-self">Самопроверка блока</label><select id="engine-self"><option value="">Не отмечено</option><option value="done">Выполнено самостоятельно</option><option value="help">С подсказкой</option><option value="repeat">Нужно повторить</option><option value="unchecked">Не проверено</option></select><p class="muted">Сравнивайте с исходным ключом, если он предусмотрен. Это личная оценка.</p></div>';
 }
 html+='</section>';
 const unlocked=!auto||r.solved||r.revealed;
 html+='<div class="pilot-nav"><button id="engine-back" type="button" class="btn secondary" '+(i===0?'disabled':'')+'>← Назад</button>'+ (finished?'<a class="btn primary" href="'+esc(root.dataset.next)+'">Следующее занятие →</a>':'<button id="engine-next" type="button" class="btn primary" '+(!unlocked?'disabled':'')+'>'+(i===steps.length-1?'Итоги':'Продолжить →')+'</button>')+'</div>';
 if(!saved)html+='<p class="muted" role="status">Не удалось сохранить данные на устройстве.</p>';
 root.innerHTML=html;root.hidden=false;document.querySelector('#engine-original').hidden=true;
 if(focus){root.querySelector('#engine-title').focus({preventScroll:true});window.scrollTo(0,0);}
 root.querySelector('#engine-back').onclick=()=>move(i-1);
 const next=root.querySelector('#engine-next');if(next)next.onclick=()=>{if(unlocked)move(i+1);};
 if(auto){
  const form=root.querySelector('#engine-answer');form.onsubmit=e=>{e.preventDefault();const value=form.querySelector('input').value;if(!value.trim()||r.solved||r.revealed)return;const ok=s.answers.some(a=>norm(a)===norm(value));record(i,{value,tries:(r.tries||0)+1,first:!r.tries&&ok,solved:ok});draft();render();};
  const reveal=root.querySelector('#engine-reveal');if(reveal)reveal.onclick=()=>{record(i,{revealed:true});render();};
 }
 if(response){
  const d=root.querySelector('#engine-draft'),self=root.querySelector('#engine-self');self.value=r.self||'';
  d.oninput=()=>{record(i,{value:d.value});draft();};self.onchange=()=>record(i,{self:self.value});
  // Opening any source key remains deliberate and is recorded as support.
  root.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open)record(i,{opened:true});}));
 }
 if(finished){
  if(!state.finished){state.finished=true;save();scheduleReview();}
  const field=root.querySelector('#engine-final-status');
  field.value=state.finalStatus||'unchecked';
  if(!state.finalStatus){state.finalStatus=field.value;save();journal(field.value);}
  field.onchange=()=>{state.finalStatus=field.value;save();journal(field.value);};
  root.querySelector('#engine-restart').onclick=()=>{if(confirm('Начать заново? Заметки к занятию сохранятся.')){state={step:0,records:{},finished:false};save();draft();journal('');render(true);}};
 }
}
render();
}
