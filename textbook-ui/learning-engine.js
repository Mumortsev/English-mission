import {readQueue,saveQueue,addDifficult} from './review-core.js';
// Shared engine: all steps are generated from the source manuscript at build time.
const root=document.querySelector('#learning-engine');
if(root){
const raw=document.querySelector('#learning-data');
const lesson=JSON.parse(raw.textContent),steps=lesson.steps,id=lesson.id,storageKey='english-mission:textbook:engine:v2:'+id;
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
const phase={intro:'Цель занятия',listenWords:'Слушаем и повторяем',word:'Изучение',recall:'Воспроизведение',closed:'Практика',study:'Объяснение и материалы',response:'Самостоятельная работа',check:'Самопроверка',quiz:'Проверка понимания'};
const skill={vocabulary:'Лексика',grammar:'Грамматика',practice:'Закрепление',pronunciation:'Произношение',integrated:'Практическая ситуация',speaking:'Говорение',writing:'Письмо',reading:'Чтение',listening:'Аудирование',review:'Повторение',assessment:'Контроль знаний',study:'Занятие'};
function move(n){for(const a of root.querySelectorAll('audio'))a.pause();state.step=Math.max(0,Math.min(steps.length,n));save();render(true);}
function scheduleReview(){
 const difficult=steps.flatMap((s,i)=>{const r=state.records[i];return ['recall','closed'].includes(s.kind)&&(!r?.first||r?.revealed)?[{index:'v2-'+i,prompt:s.prompt||s.meaning,answers:s.answers,why:s.why||s.example}]:[]});
 try{const queue=addDifficult(readQueue(localStorage),id,difficult);if(!saveQueue(localStorage,queue))saved=false;}catch{saved=false;}
}
function render(focus=false){
 const i=state.step,finished=i===steps.length,s=steps[i],r=state.records[i]||{},auto=s&&['recall','closed'].includes(s.kind),response=s&&['response','check'].includes(s.kind),quiz=s?.kind==='quiz';
 let html='<div class="pilot-top"><div class="eyebrow">'+esc(skill[lesson.template]||lesson.category)+' · '+(finished?'Итоги':esc(phase[s.kind]))+'</div><span class="pilot-counter">'+Math.min(i+1,steps.length)+' / '+steps.length+'</span></div><progress aria-label="Шаги занятия" max="'+steps.length+'" value="'+Math.min(i+1,steps.length)+'"></progress><section class="pilot-card engine-card"><h1 id="engine-title" tabindex="-1">'+esc(finished?'Итоги занятия':s.title)+'</h1>';
 if(finished){
  const all=steps.map((s,j)=>({s,r:state.records[j]||{}})),automatic=all.filter(x=>['recall','closed'].includes(x.s.kind)),first=automatic.filter(x=>x.r.first===true).length,solved=automatic.filter(x=>x.r.solved===true).length,help=automatic.filter(x=>x.r.revealed).length,manual=all.filter(x=>['response','check'].includes(x.s.kind)),review=manual.filter(x=>x.r.self==='repeat').length;
  html+='<p>Вы дошли до конца занятия. Результаты автоматических заданий и личная самопроверка учитываются отдельно.</p>';
  if(automatic.length)html+='<div class="pilot-score"><strong>'+first+' / '+automatic.length+'</strong><span>совпали с ключом с первой попытки</span></div><p>Всего совпали с ключом: '+solved+' · Открыто образцов: '+help+'</p>';
  const quizzes=all.filter(x=>x.s.kind==='quiz');if(quizzes.length)html+='<p>Тренировочная проверка чтения/слуха: '+quizzes.reduce((n,x)=>n+(x.r.firstCount??0),0)+' / '+quizzes.reduce((n,x)=>n+x.s.items.length,0)+' совпадений с ключом при первой проверке. Синтетический звук ещё требует слуховой приёмки.</p>';
  if(manual.length)html+='<p>Блоков самостоятельной работы: '+manual.length+' · Отмечено на повторение: '+review+'. Открытые ответы и произношение автоматически не оцениваются.</p>';
  html+='<div class="pilot-tip"><strong>Что дальше?</strong><p>Повторите трудные задания через 1, 3, 7 и 14 дней. Отметка о выполнении не является подтверждением уровня A1.</p></div><label for="engine-final-status">Личная отметка занятия</label><select id="engine-final-status"><option value="unchecked">Навык не проверен</option><option value="repeat">Нужно повторить</option><option value="help">С подсказкой</option><option value="done">Самостоятельно выполнено (самооценка)</option></select><button class="btn secondary" id="engine-restart" type="button">Начать занятие заново</button>';
 }else if(s.kind==='intro'){
  html+='<div class="pilot-tip"><strong>'+esc(s.headline)+'</strong><p>'+esc(s.lead)+'</p></div><div class="engine-source paper">'+(s.html||'')+'</div><p class="muted">Нажмите «Продолжить», чтобы начать. Вы можете вернуться к предыдущему шагу.</p>';
 }else if(s.kind==='listenWords'){
  html+='<p>Включите запись. Диктор читает слова и примеры в порядке списка ниже. Следите за строками, затем повторите вслух.</p><div class="audio-block"><audio controls preload="metadata" src="'+esc(s.audio)+'"></audio></div><div class="listen-word-list">'+s.rows.map((w,k)=>'<div><span class="muted">'+(k+1)+'.</span><strong lang="en">'+esc(w.word)+'</strong><span>'+esc(w.meaning)+'</span><p lang="en">'+esc(w.example)+'</p>'+(w.translation?'<p class="muted">'+esc(w.translation)+'</p>':'')+'</div>').join('')+'</div><p class="muted">Если звук не работает, изучите слова по тексту. Аудио синтетическое, произношение требует проверки.</p>';
 }else if(s.kind==='word'){
  html+='<div class="word-card"><strong lang="en">'+esc(s.word)+'</strong><span>'+esc(s.meaning)+'</span><div lang="en" class="word-example">'+esc(s.example)+'</div>'+(s.translation?'<span class="example-translation">'+esc(s.translation)+'</span>':'')+'</div><p class="muted">Прочитайте слово и его значение. Пример показывает, как его употребляют. Пока не нужно самостоятельно строить такую фразу.</p>';
 }else if(quiz){
  html+='<p class="muted">'+esc(s.lead)+'</p>';
  if(s.passage)html+='<div class="quiz-passage" lang="en">'+esc(s.passage).replace(/\n/g,'<br>')+'</div>';
  if(s.audio)html+='<div class="audio-block"><strong>Запись задания</strong><audio id="quiz-audio" controls preload="none" src="'+esc(s.audio)+'"></audio><p class="muted">Синтетическая запись. Совпадение с ключом не подтверждает качество произношения.</p></div>';
  html+='<form id="quiz-form">'+s.items.map((item,k)=>{
   const v=r.values?.[k]||'',checked=r.checked===true,ok=checked&&item.answers.some(a=>norm(a)===norm(v));
   return '<div class="quiz-item"><label for="quiz-'+k+'">'+(k+1)+'. '+esc(item.prompt)+'</label>'+(item.options?'<select id="quiz-'+k+'" name="q'+k+'" '+(checked?'disabled':'')+'><option value="">Выберите ответ</option>'+item.options.map(opt=>'<option value="'+esc(opt)+'" '+(opt===v?'selected':'')+'>'+esc(opt)+'</option>').join('')+'</select>':'<input id="quiz-'+k+'" name="q'+k+'" autocomplete="off" value="'+esc(v)+'" '+(checked?'disabled':'')+'>')+(checked?'<p class="feedback '+(ok?'good':'neutral')+'">'+(ok?'Совпало с ключом':'Ключ: '+esc(item.answers[0])+'. Другой ответ может быть допустим — проверьте смысл.')+'</p>':'')+'</div>';
  }).join('')+'<button type="submit" class="btn primary" '+(r.checked||r.skipped||s.audio&&!r.played?'disabled':'')+'>Проверить все ответы</button></form>';
  if(s.audio&&!r.checked&&!r.skipped)html+='<p class="muted" id="quiz-play-status">'+(r.played?'Запись прослушана.':'Прослушайте запись до конца, чтобы проверить ответы.')+'</p><button id="quiz-skip" class="btn secondary" type="button">Звук недоступен — пропустить проверку</button>';
  if(r.skipped)html+='<p class="feedback neutral" role="status">Слух не проверен.</p>';
  if(r.checked)html+='<p class="feedback good" role="status">Совпали с ключом: '+r.count+' / '+s.items.length+'.</p><button class="btn secondary" id="quiz-retry" type="button">Повторить задание</button>';
 }else if(auto){
  html+='<div class="question-box"><div class="question-text">'+esc(s.prompt||s.meaning)+'</div><p>'+(s.kind==='recall'?'Напишите по-английски слово или выражение с этим значением.':'Напишите ответ на английском.')+'</p></div><form id="engine-answer"><label for="engine-value">Ваш ответ</label><input id="engine-value" autocomplete="off" spellcheck="false" lang="en" value="'+esc(r.value||'')+'" '+(r.solved||r.revealed?'disabled':'')+'><button type="submit" class="btn primary" '+(r.solved||r.revealed?'disabled':'')+'>Проверить</button></form>';
  if(r.solved)html+='<div class="feedback good" role="status"><strong>Правильно по ключу!</strong><p>'+esc(s.why||s.example)+'</p></div>';
  else if(r.revealed)html+='<div class="feedback neutral" role="status"><strong>Образец: <span lang="en">'+esc(s.answers.join(' / '))+'</span></strong><p>'+esc(s.why||s.example)+'</p><p>Не засчитывается как самостоятельный ответ.</p></div>';
  else if(r.tries)html+='<div class="feedback bad" role="status"><strong>Ответ не совпал с ключом.</strong><p>Проверьте написание. Другой естественный вариант может быть допустим; сравните его с моделью.</p></div><button id="engine-reveal" class="btn secondary" type="button">Показать образец</button>';
 }else{
  html+='<div class="engine-source paper">'+s.html+'</div>';
  if(response)html+='<div class="engine-work"><label for="engine-draft">'+(lesson.template==='speaking'||lesson.template==='pronunciation'?'Запишите, что произнесли, или отметьте результат устной репетиции.':'Запишите ответы до открытия ключей.')+'</label><textarea id="engine-draft" rows="4" placeholder="Ответы или заметки…">'+esc(r.value||'')+'</textarea><label for="engine-self">Самопроверка блока</label><select id="engine-self"><option value="">Не отмечено</option><option value="done">Выполнено самостоятельно</option><option value="help">С подсказкой</option><option value="repeat">Нужно повторить</option><option value="unchecked">Не проверено</option></select><p class="muted">Сравнивайте с исходным ключом, если он предусмотрен. Это личная оценка.</p></div>';
 }
 html+='</section>';
 const unlocked=quiz?(r.checked||r.skipped):(!auto||r.solved||r.revealed);
 html+='<div class="pilot-nav"><button id="engine-back" type="button" class="btn secondary" '+(i===0?'disabled':'')+'>← Назад</button>'+ (finished?'<a class="btn primary" href="'+esc(root.dataset.next)+'">Следующее занятие →</a>':'<button id="engine-next" type="button" class="btn primary" '+(!unlocked?'disabled':'')+'>'+(i===steps.length-1?'Итоги':'Продолжить →')+'</button>')+'</div>';
 if(!saved)html+='<p class="muted" role="status">Не удалось сохранить данные на устройстве.</p>';
 root.innerHTML=html;root.hidden=false;document.querySelector('#engine-original').hidden=true;
 if(focus){root.querySelector('#engine-title').focus({preventScroll:true});window.scrollTo(0,0);}
 root.querySelector('#engine-back').onclick=()=>move(i-1);
 const next=root.querySelector('#engine-next');if(next)next.onclick=()=>{if(unlocked)move(i+1);};
 if(quiz){
  const form=root.querySelector('#quiz-form'),fields=[...form.querySelectorAll('input,select')];
  const values=()=>fields.map(f=>f.value);
  for(const field of fields)field.addEventListener('input',()=>{record(i,{values:values(),value:values().join(' | ')});draft();});
  const audio=root.querySelector('#quiz-audio');if(audio)audio.addEventListener('ended',()=>{record(i,{played:true});if(!state.records[i]?.checked&&!state.records[i]?.skipped)form.querySelector('button').disabled=false;const msg=root.querySelector('#quiz-play-status');if(msg)msg.textContent='Запись прослушана.';});
  const skip=root.querySelector('#quiz-skip');if(skip)skip.onclick=()=>{record(i,{skipped:true});render();};
  form.onsubmit=event=>{event.preventDefault();if(s.audio&&!state.records[i]?.played||state.records[i]?.skipped)return;const v=values();if(v.some(x=>!x.trim())){const empty=fields.find(x=>!x.value.trim());empty?.focus();return;}const count=s.items.filter((item,k)=>item.answers.some(a=>norm(a)===norm(v[k]))).length;record(i,{values:v,value:v.join(' | '),checked:true,count,firstCount:r.firstCount??count});draft();render();};
  const retry=root.querySelector('#quiz-retry');if(retry)retry.onclick=()=>{record(i,{values:[],value:'',checked:false,played:false,skipped:false});render();};
 }
 if(auto){
  const form=root.querySelector('#engine-answer');form.onsubmit=e=>{e.preventDefault();const value=form.querySelector('input').value;if(!value.trim()||r.solved||r.revealed)return;const ok=s.answers.some(a=>norm(a)===norm(value));record(i,{value,tries:(r.tries||0)+1,first:!r.tries&&ok,solved:ok});draft();render();};
  const reveal=root.querySelector('#engine-reveal');if(reveal)reveal.onclick=()=>{record(i,{revealed:true});render();};
 }
 if(response){
  const d=root.querySelector('#engine-draft'),self=root.querySelector('#engine-self');self.value=r.self||'';
  d.oninput=()=>{record(i,{value:d.value});draft();};self.onchange=()=>record(i,{self:self.value});
  // Opening any source key remains deliberate and is recorded as support.
  root.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open){record(i,{opened:true});if(!d.value.trim()&&!self.value){self.value='help';record(i,{self:'help'});}}}));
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
