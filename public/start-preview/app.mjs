import {intro} from './story.mjs';
import {load,save,begin,advance,finish,mute,setSound,frameFor,canPlay,validProfile,DEFAULT_SOUND} from './model.mjs';
const root=document.querySelector('#app');
let state=load(localStorage), screen='home', previous='home', paused=false, draft={gender:'',displayName:''}, audioCtx=null, nodes=[], speech=null;
let storageOk=true;
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const persist=()=>{storageOk=save(localStorage,state)};
function stopAudio(){for(const n of nodes){try{n.stop()}catch{}}nodes=[];try{window.speechSynthesis?.cancel()}catch{}}
function tone(hz,delay,dur,volume,type='sine'){try{audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume().catch(()=>{});const o=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime+delay;o.type=type;o.frequency.value=hz;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(audioCtx.destination);o.start(t);o.stop(t+dur+.02);nodes.push(o)}catch{}}
function playFrame(){stopAudio();if(paused||screen!=='cinematic')return;
 if(canPlay(state.sound,'music',screen)){const dramatic=intro.reasons.find(r=>r.id===state.profile.reason)?.tone==='dramatic';for(const [i,n] of (dramatic?[220,261.63,329.63]:[261.63,329.63,392]).entries())tone(n,i*.17,1.9,.026);}
 if(canPlay(state.sound,'effects',screen))tone(720,.05,.22,.022,'triangle');
 if(canPlay(state.sound,'voice',screen)&&'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window){try{speech=new SpeechSynthesisUtterance(frameFor(state).textRu);speech.lang='ru-RU';speech.rate=.96;const voices=window.speechSynthesis.getVoices();const ru=voices.find(v=>v.lang.toLowerCase().startsWith('ru'));if(ru){speech.voice=ru;window.speechSynthesis.speak(speech)}}catch{}}
}
function go(next,play=false){stopAudio();screen=next;render();if(play)playFrame();}
const button=(id,label,primary=false,disabled=false)=>'<button type="button" data-action="'+id+'" class="'+(primary?'primary':'')+'"'+(disabled?' disabled':'')+'>'+escape(label)+'</button>';
const wrap=content=>'<header class="top"><div class="brand">English Mission</div><button class="quiet" type="button" data-action="settings" '+(screen==='settings'?'disabled':'')+'>Настройки</button></header><section class="panel">'+content+'</section><footer class="footer">Прототип стартового меню · v0.5 · Этап 08 · '+(storageOk?'Профиль хранится на этом устройстве':'Хранилище недоступно: прогресс сохранится только до закрытия страницы')+'</footer>';
function render(){let body='';
 if(screen==='home'){body='<div class="hero"><span class="eyebrow">Интерактивная история</span><h1>My New Life.</h1><p>Твоя история. Твой английский. Твой первый шаг.</p></div><div class="stack">'+button('new','Новая игра',true)+button('continue','Продолжить',false,!state.profile)+'</div><p class="small gap">Демонстрация начала игры. Главы и учебные задания пока не реализованы в этом прототипе.</p>'}
 if(screen==='profile'){body='<span class="eyebrow">Новая игра / Персонализация</span><h2 class="gap">Твоя новая жизнь</h2><p>Создай персонажа. Настоящие данные не нужны.</p><form id="profile-form" class="stack gap"><fieldset><legend>Выбери персонажа</legend><div class="choices">'+[['male','Мужчина'],['female','Женщина']].map(([id,label])=>'<label class="choice"><input type="radio" name="gender" value="'+id+'" '+(draft.gender===id?'checked':'')+'><span>'+label+'</span></label>').join('')+'</div></fieldset><div><label class="field" for="displayName">Как тебя зовут?</label><input id="displayName" class="name" name="displayName" maxlength="60" autocomplete="off" placeholder="Имя или псевдоним" value="'+escape(draft.displayName)+'"></div><p class="error" id="form-error" role="alert"></p><button class="primary" type="submit">Начать историю</button>'+button('home','Назад')+'</form>'}
 if(screen==='cinematic'){const f=frameFor(state),r=intro.reasons.find(x=>x.id===state.profile.reason);body='<div class="row"><span class="eyebrow">Пролог · '+escape(r.title)+'</span><span class="small" style="text-align:right">'+(state.frame+1)+' / 4</span></div><h2 class="gap">'+escape(intro.title)+'</h2><div class="progress gap" aria-label="Кадр '+(state.frame+1)+' из 4">'+Array.from({length:4},(_,i)=>'<span class="'+(i<=state.frame?'active':'')+'"></span>').join('')+'</div><div class="scene gap"><p>'+escape(f.visual)+'</p></div><p class="small">Текстовый эскиз кадра · не готовое видео</p><p class="storytext gap '+(!state.sound.captions?'hidden':'')+'">'+escape(f.textRu)+'</p><details class="gap"><summary>Полный текст кадра</summary><p>'+escape(f.textRu)+'</p></details><div class="row gap">'+button('pause',paused?'Продолжить':'Пауза')+button('next',state.frame===3?'К главе 0':'Далее',true,paused)+'</div><div class="row gap">'+button('skip','Пропустить заставку')+button('home','В меню')+'</div><p class="small gap">Звук — временный синтезированный пример. Текст доступен независимо от звука; кадры меняются вручную.</p>'}
 if(screen==='chapter'){body='<span class="eyebrow">Предисловие</span><div class="hero"><h1>Билет в новую жизнь</h1><p>'+escape(state.profile.displayName)+', первый шаг — купить билет в один конец.</p></div><p class="notice">Здесь заканчивается прототип стартового меню и начинается будущее предисловие. Учебный прогресс не начисляется.</p><div class="stack gap">'+button('replay','Пересмотреть пролог')+button('home','Вернуться в меню',true)+'</div>'}
 if(screen==='settings'){const options=[['music','Музыка заставок','Только во вступительных сценах'],['effects','Звуковые эффекты','Только в заставках'],['voice','Озвучка','Голос заставок и будущая учебная речь'],['captions','Субтитры заставок','Полный текст доступен в любом случае']];body='<span class="eyebrow">Меню</span><h2 class="gap">Звук и озвучка</h2><p>Ни один звук не влияет на сюжет или результаты обучения.</p><div class="gap">'+options.map(([k,label,desc])=>'<label class="setting"><span><strong>'+label+'</strong><small>'+desc+'</small></span><input type="checkbox" data-sound="'+k+'" '+(state.sound[k]?'checked':'')+'></label>').join('')+'</div><div class="stack gap">'+button('mute','Беззвучный режим')+button('defaults','Восстановить настройки')+button('back','Назад',true)+'</div><p class="small gap">В беззвучном режиме обучение в будущем остаётся доступным с поддержкой; аудирование не считается проверенным. Настройки сохраняются автоматически.</p>'}
 root.innerHTML=wrap(body);
}
root.addEventListener('input',e=>{if(screen==='profile'&&e.target.name==='displayName')draft.displayName=e.target.value;});
root.addEventListener('change',e=>{if(screen==='profile'&&e.target.name==='gender')draft.gender=e.target.value;if(e.target.dataset.sound){state=setSound(state,e.target.dataset.sound,e.target.checked);persist();}});
root.addEventListener('submit',e=>{if(e.target.id!=='profile-form')return;e.preventDefault();const f=new FormData(e.target);draft={gender:f.get('gender')||'',displayName:f.get('displayName')||''};if(!validProfile(draft)){root.querySelector('#form-error').textContent='Выбери персонажа и введи имя или псевдоним.';return;}if(state.profile&&!window.confirm('Начать заново? Сохранённый профиль этого прототипа будет заменён.'))return;state=begin(state,draft);persist();paused=false;go('cinematic',true)});
root.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;switch(b.dataset.action){
case 'new':draft={gender:'',displayName:''};go('profile');break;
case 'continue':paused=false;go(state.progress==='chapter'?'chapter':'cinematic',state.progress==='cinematic');break;
case 'home':go('home');break;
case 'settings':previous=screen;go('settings');break;
case 'back':go(previous,previous==='cinematic'&&!paused);break;
case 'mute':state=mute(state);stopAudio();persist();render();break;
case 'defaults':state={...state,sound:{...DEFAULT_SOUND}};persist();render();break;
case 'pause':paused=!paused;stopAudio();render();if(!paused)playFrame();break;
case 'next':if(paused)break;state=advance(state);persist();go(state.progress==='chapter'?'chapter':'cinematic',state.progress==='cinematic');break;
case 'skip':state=finish(state);persist();go('chapter');break;
case 'replay':state={...state,progress:'cinematic',frame:0};persist();paused=false;go('cinematic',true);break;
}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAudio();if(screen==='cinematic'){paused=true;render()}}});
window.addEventListener('pagehide',stopAudio);
render();
