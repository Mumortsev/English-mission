import {readQueue,saveQueue,dueItems,reviewResult,matches} from './review-core.js';
const root=document.querySelector('#review-app');
if(root){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
let q=readQueue(localStorage),active=null,failed=false,revealed=false,solved=false,value='',persisted=true;
function render(){
 const due=dueItems(q);if(!active&&due.length){active=due[0];failed=false;revealed=false;solved=false;value='';}
 if(!active){
  const next=Object.values(q).filter(x=>Number.isFinite(x?.due)).sort((a,b)=>a.due-b.due)[0];
  root.innerHTML='<section class="pilot-card"><h1>Повторение</h1><p>Сегодня нет заданий для повторения.</p><p class="muted">'+(next?'Следующее повторение: '+esc(new Date(next.due).toLocaleDateString('ru-RU'))+'. Всего в очереди: '+Object.keys(q).length+'.':'Трудные слова и закрытые задания будут появляться здесь после завершения занятия.')+'</p><a class="btn primary" href="index.html">К учебнику</a></section>';return;
 }
 const [key,item]=active;let html='<section class="pilot-card"><div class="eyebrow">ПОВТОРЕНИЕ · '+due.length+' на сегодня</div><h1>Вспомните без подсказки</h1><div class="question-box"><div class="question-text">'+esc(item.prompt)+'</div></div><form id="review-form"><label for="review-value">Ваш ответ</label><input id="review-value" lang="en" autocomplete="off" spellcheck="false" value="'+esc(value)+'" '+(solved||revealed?'disabled':'')+'><button type="submit" class="btn primary" '+(solved||revealed?'disabled':'')+'>Проверить</button></form>';
 if(solved||revealed)html+='<div class="feedback '+(solved?'good':'neutral')+'" role="status"><strong>'+(solved?'Совпало с ключом':'Образец: '+esc(item.answers.join(' / ')))+'</strong><p>'+esc(item.why)+'</p><p>'+(!failed&&solved?'Следующее повторение по графику.':'Повторим это задание завтра.')+'</p></div><button id="review-next" class="btn primary" type="button">Далее →</button>';
 else if(failed)html+='<div class="feedback bad" role="status">Ответ не совпал с ключом. Попробуйте ещё раз.</div><button id="review-reveal" class="btn secondary" type="button">Показать образец</button>';
 html+='<p><a href="course/A1/'+esc(item.lessonId)+'.html">Вернуться к исходному занятию</a></p></section>';
 if(!persisted)html+='<p role="status">Не удалось сохранить график. Не закрывайте страницу, если хотите продолжить текущую тренировку.</p>';
 root.innerHTML=html;
 root.querySelector('#review-form').onsubmit=e=>{e.preventDefault();value=root.querySelector('#review-value').value;if(!value.trim()||solved||revealed)return;solved=matches(item.answers,value);if(!solved)failed=true;render();};
 const reveal=root.querySelector('#review-reveal');if(reveal)reveal.onclick=()=>{revealed=true;render();};
 const next=root.querySelector('#review-next');if(next)next.onclick=()=>{q=reviewResult(q,key,solved&&!failed&&!revealed);persisted=saveQueue(localStorage,q);active=null;render();};
}
render();
}
