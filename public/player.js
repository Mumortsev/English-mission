import { recordings } from './audio/catalog.js';
import { accepts, flightPass } from './engine.js';
import { esc as e, ticket, travelTicketCard } from './app.js';

let audio;
let stream;
let recorder;
let recognition;
let voiceUrl;
let mediaGeneration = 0;
const characterReplies = {
  'ci-hand-passport':'Thank you. Do you have any luggage to check in?',
  'ci-check-bag':'One suitcase. Would you like a window seat or an aisle seat?',
  'ci-choose-seat':'A window seat. Of course.',
  'g-ask':'You can check the departures board.',
  'g-followup':'Of course. Listen and I’ll show you the way.'
};
export function resetMedia() {
  mediaGeneration++;
  audio?.pause();
  stream?.getTracks().forEach(track=>track.stop());
  if(recorder?.state==='recording') recorder.stop();
  recognition?.abort();
  if(voiceUrl) URL.revokeObjectURL(voiceUrl);
  voiceUrl=undefined;
}
const button=(text,attrs='',cls='subtle')=>'<button type="button" class="button '+cls+'" '+attrs+'>'+text+'</button>';
function recording(key, transcript) {
  const clip=recordings[key];
  if(!clip)return '';
  return '<div class="audio-block">'+button('▶ Прослушать','data-audio="'+e(key)+'"')+
    (transcript?'<details><summary>Текст и перевод</summary><p lang="en">'+e(clip.en).replaceAll('\n','<br>')+'</p><details><summary>Показать перевод</summary><p>'+e(clip.ru)+'</p></details></details>':'')+'</div>';
}
const textInput = () => '<label>Ваш ответ по-английски<textarea id="answer" lang="en" maxlength="500" rows="2" placeholder="Напишите фразу…"></textarea></label>';
const matchIcons={'book-user':'📕',luggage:'🧳',ticket:'🎫',tea:'🍵',juice:'🧃',blanket:'🛏️',water:'💧'};
const moves={straight:'↑ Прямо',left:'← Налево',right:'→ Направо'};
function routeCanvas(step) {
  return '<div class="airport-grid" aria-label="Схема терминала"><div class="airport-cell gate-cell" data-gate="B12">B12</div><div class="airport-cell"></div><div class="airport-cell gate-cell" data-gate="C8">C8</div><div class="airport-cell" data-corridor="left">Левый коридор</div><div class="airport-cell" data-cafe>Кафе</div><div class="airport-cell" data-corridor="right">Правый коридор</div><div></div><div class="airport-cell active-location" data-start>Вы здесь</div><div></div></div>'+
    '<p id="route-location" aria-live="polite">'+e(step.directions[0])+'</p><div class="options">'+Object.entries(moves).map(([key,title])=>button(title,'data-move="'+key+'"')).join('')+'</div>';
}
function clock(time) {
  const [hours,minutes]=time.split(':').map(Number);
  return '<div class="clock" role="img" aria-label="Стрелочные часы. Время '+e(time)+'"><span class="twelve">12</span><span class="three">3</span><span class="six">6</span><span class="nine">9</span><i style="--angle:'+((hours%12)*30+minutes/2)+'deg"></i><b style="--angle:'+(minutes*6)+'deg"></b></div>';
}
function body(step,state) {
  const travel=step.travelTicket;
  switch(step.type){
    case 'scene': return (step.pass ? ticket({...state.pass??flightPass,gate:'C8',time:'15:10'}) : '')+
      (travel ? travelTicketCard(travel) : '')+
      (step.lines?.length?button('▶ Включить весь диалог','id="play-all"','primary'):'')+
      '<div class="dialogue">'+(step.lines??[]).map(key=>'<article><b>'+e(recordings[key]?.speaker)+'</b>'+recording(key,true)+'</article>').join('')+'</div>'+
      (step.audioGroups??[]).map(group=>'<section><h2>'+e(group.title)+'</h2><div class="options">'+
        group.items.map(item=>button(e(item.label),'data-audio="'+e(item.id)+'" aria-label="Прослушать '+e(item.label)+'"')).join('')+'</div></section>').join('');
    case 'vocab': return '<div class="word-grid">'+step.words.map(w=>'<article class="word"><strong lang="en">'+e(w.en)+'</strong><p>'+e(w.ru)+'</p><small lang="en">'+e(w.example)+'</small></article>').join('')+'</div>';
    case 'choice': return '<div class="options">'+step.options.map((x,i)=>button(e(x),'data-choice="'+i+'"')).join('')+'</div>';
    case 'build': return '<div id="built" class="token-box" lang="en" aria-label="Собранная фраза"></div><div class="options">'+step.tokens.map((x,i)=>button(e(x),'data-token="'+i+'" lang="en"')).join('')+'</div>'+button('Очистить','id="clear-tokens"');
    case 'match': return '<div class="match">'+step.pairs.map((pair,i)=>'<label>'+(pair.label?'<strong>'+e(pair.label)+'</strong>':'<span aria-hidden="true">'+(matchIcons[pair.icon]??'▣')+'</span><span class="sr">'+e(pair.ru??('Предмет '+(i+1)))+'</span>')+'<select data-match aria-label="Сопоставить '+e(pair.label??('предмет '+(i+1)))+'"><option value="">Выберите слово</option>'+
      step.pairs.slice().reverse().map(w=>'<option>'+e(w.en)+'</option>').join('')+'</select></label>').join('')+'</div>';
    case 'board': return '<div class="board"><div class="board-header"><span>FLIGHT</span><span>DESTINATION</span><span>TIME</span><span>GATE</span></div>'+step.rows.map(row=>'<button type="button" data-gate-row="'+e(row.gate)+'"><span>'+e(row.flight)+'</span><span>'+e(row.city)+'</span><span>'+e(row.time)+'</span><strong>'+e(row.gate)+'</strong></button>').join('')+'</div>';
    case 'clock': return clock(step.time)+textInput();
    case 'route': return routeCanvas(step);
    case 'document': return ticket(step.kind==='read'?(state.pass??flightPass):flightPass);
    case 'speak': return '<div class="options">'+button('Записать голос','id="record"')+button('Распознать речь','id="recognize"')+'</div><p id="voice-status" aria-live="polite">Можно произнести фразу и ввести её вручную. Распознавание зависит от браузера и может использовать его облачную службу.</p><div id="voice-playback"></div>'+textInput();
    default: return textInput();
  }
}
const passive = ['scene','vocab','document'];
const immediate=['choice','board','route'];
export function renderStep(step,state) {
  const isPassive=passive.includes(step.type);
  return '<h1 tabindex="-1">'+e(step.title??'Вспомните ответ')+'</h1>'+String(step.prompt??'').split('\n\n').map(paragraph=>'<p class="step-prompt">'+e(paragraph)+'</p>').join('')+
    (step.audio?recording(step.audio,false):'')+body(step,state)+
    '<div id="feedback" aria-live="polite"></div><div class="step-actions">'+
    (step.zeroDiagnostic&&step.type!=='speak'?button(step.audio?'Звук недоступен':'Не знаю','id="zero-skip"')+(step.audio?button('Не знаю','id="zero-unknown"'):''):
      step.localOnly&&step.audio?button('Звук недоступен','id="zero-skip"'):'')+
    (step.hint&&!step.assessment&&!step.transfer?button('Подсказка','id="hint"'):'')+
    (step.audio&&!step.assessment&&!step.transfer?button('Текст аудио','id="reveal-audio"'):'')+
    (isPassive?button(step.kind==='issue'?'Взять талон':'Продолжить','id="continue"','primary'):
      (step.type==='speak'?button('Оставить речь без проверки','id="skip-speech"'):'')+
      (immediate.includes(step.type)?'':button(step.assessment?'Сохранить ответ':'Проверить','id="check"','primary'))+button('Продолжить','id="continue" hidden','primary'))+
    '</div>';
}
export function bindStep(step,state,{next,mistake,cloud}) {
  const node=document.querySelector('.lesson-panel')??document.querySelector('#main .panel');
  const get=(id)=>node.querySelector('#'+id);
  const audioKey=step.audio;
  let hints=0;
  let attempts=0;
  let success=false;
  let assisted=false;
  let busy=false;
  let chosen=[];
  let position=0;
  let submitted=false;
  let speech='unverified';
  let transcript='';
  let audioPlayed=false;
  let meaningMatched=false;
  const setFeedback=(html,style)=>{get('feedback').innerHTML='<div class="feedback '+style+'">'+html+'</div>';};
  const showAudio=()=> {
    const clip=recordings[audioKey];
    if(clip)setFeedback('<span lang="en">'+e(clip.en)+'</span><p>'+e(clip.ru)+'</p>','tip');
  };
  if(get('hint'))get('hint').onclick=()=>{
    hints++;
    if(get('reveal-audio'))get('reveal-audio').hidden=false;
    setFeedback(e(step.hint),'tip');
  };
  if(get('reveal-audio'))get('reveal-audio').onclick=()=>{hints++;showAudio();};
  function showResult(correct,message,answer) {
    if (submitted) return;
    attempts++;
    if (step.zeroDiagnostic) {
      success=correct;
      finish();
      return;
    }
    if(get('skip-speech'))get('skip-speech').hidden=true;
    if (step.assessment) {
      success=correct;
      submitted=true;
      setFeedback('Ответ сохранён. Разбор будет после контрольной.','tip');
      get('continue').hidden=false;
      if(get('check'))get('check').hidden=true;
      node.querySelectorAll('textarea,select,[data-choice],#record,#recognize').forEach(el=>el.disabled=true);
      return;
    }
    if(correct){
      success=true;
      setFeedback('<b>Задание выполнено</b><p>'+message+'</p>','good');
      get('continue').hidden=false;
      if(get('check'))get('check').hidden=true;
      if(get('reveal-audio'))get('reveal-audio').hidden=false;
      if(get('zero-skip'))get('zero-skip').hidden=true;
      node.querySelectorAll('textarea,select,[data-choice],[data-token],[data-gate-row],[data-move],#clear-tokens,#record,#recognize').forEach(el=>el.disabled=true);
      return;
    }
    mistake(step,answer);
    setFeedback('<b>Попробуйте ещё раз</b><p>'+message+'</p>'+
      (attempts>=2||step.transfer?button('Разобрать ответ','id="explain"'):'') ,'try');
    if(get('explain'))get('explain').onclick=()=>{
      hints++;
      const model=step.answers?.[0];
      setFeedback(e(step.explanation??step.hint??'Сверьтесь с условием.')+
        (model?'<p lang="en"><b>'+e(model)+'</b></p>':'')+button('Продолжить после разбора','id="guided-next"'),'tip');
      get('guided-next').onclick=()=>{assisted=true;finish();};
    };
  }
  function finish(extra = {}) {
    const independent=success&&attempts===1&&!hints&&!assisted;
    const form = step.meaningAnswers ? {communicated:success||meaningMatched,formCorrect:success} : {};
    const voice = step.type==='speak'
      ? {speech:speech==='recognized' && get('answer').value!==transcript?'edited-transcript':speech}
      : {};
    next({correct:success,hints,attempts,independent,...voice,...form,...extra});
  }
  if(get('skip-speech'))get('skip-speech').onclick=()=>finish({skipped:true});
  if(get('zero-skip'))get('zero-skip').onclick=()=>finish({skipped:true,audioUnavailable:!!audioKey});
  if(get('zero-unknown'))get('zero-unknown').onclick=()=>finish({skipped:true,audioUnavailable:!audioPlayed});
  get('continue').onclick=()=>{if(passive.includes(step.type))success=true;finish();};
  async function check(value) {
    if(busy||success||submitted||!String(value??'').trim()) {
      if(!busy&&!success)setFeedback('Введите ответ или заполните все поля.','tip');
      return;
    }
    if((step.zeroDiagnostic||step.localOnly)&&audioKey&&!audioPlayed) {
      setFeedback('Сначала прослушайте запись. Если звук недоступен, отметьте это кнопкой.','tip');
      return;
    }
    const local=accepts(step.answers,value);
    meaningMatched=accepts(step.meaningAnswers,value);
    const open=['dialogue','challenge','write','speak'].includes(step.type);
    const canAsk=open&&!step.assessment&&!step.transfer&&!step.localOnly;
    busy=true;
    if(get('check'))get('check').disabled=true;
    try {
      const evaluation=canAsk?await cloud({kind:'check',step:step.id,answer:value}):null;
      if(!node.isConnected)return;
      const success=local || evaluation?.communicated===true;
      const info=e(evaluation?.feedback??(success?(step.explanation??'Ответ подходит к ситуации.'):(open?'Фраза не совпала с офлайн-ключом. Попробуйте ещё или откройте образец после второй попытки.':step.hint??'Сверьтесь с условиями и проверьте формулировку.')));
      const details=evaluation?'<br>Коммуникация: '+(success?'цель достигнута':'цель пока не достигнута')+' · Грамматика: '+(evaluation.grammar?'корректно':'требует внимания'):
        open&&local&&step.answers?.[0]?'<br>Коммуникация: цель достигнута. Образец формы: <span lang="en">'+e(step.answers[0])+'</span>':'';

      const scripted=success?(step.reply??characterReplies[step.id]):'';
      const replyText=evaluation?.reply||scripted;
      const reply=replyText?'<br><span lang="en">'+e(replyText)+'</span>':'';
      showResult(success,!success&&meaningMatched?'Смысл понятен. Проверьте форму: '+e(step.explanation):info+details+reply,value);
    } finally {busy=false;if(get('check'))get('check').disabled=false;}
  }
  function play(keys) {
    audio?.pause();
    const generation=++playback;
    let index=0;
    async function advance(){
      if(generation!==playback||!node.isConnected||index>=keys.length)return;
      audio=new Audio(recordings[keys[index++]].file);
      audio.playbackRate=state.settings.rate;
      audio.addEventListener('ended',advance,{once:true});
      audio.addEventListener('playing',()=>{audioPlayed=true;},{once:true});
      try { await audio.play(); }
      catch { if(node.isConnected)setFeedback(step.zeroDiagnostic?'Запись не запустилась. Попробуйте снова или отметьте, что звук недоступен.':'Аудио не запустилось. Повторите попытку.','tip'); if(get('reveal-audio'))get('reveal-audio').hidden=false; }
    }
    void advance();
  }
  let playback=0;
  node.querySelectorAll('[data-audio]').forEach(btn=>btn.onclick=()=>play([btn.dataset.audio]));
  if(get('play-all'))get('play-all').onclick=()=>play(step.lines);
  node.querySelectorAll('[data-choice]').forEach(btn=>btn.onclick=()=>check(step.options[+btn.dataset.choice]));
  node.querySelectorAll('[data-token]').forEach(btn=>btn.onclick=()=>{
    chosen.push(+btn.dataset.token); btn.disabled=true;
    get('built').textContent=chosen.map(i=>step.tokens[i]).join(' ');
  });
  if(get('clear-tokens'))get('clear-tokens').onclick=()=>{
    chosen=[]; get('built').textContent=''; node.querySelectorAll('[data-token]').forEach(x=>x.disabled=false);
  };
  if(get('check'))get('check').onclick=()=>{
    if(step.type==='build'){void check(chosen.map(i=>step.tokens[i]).join(' '));return;}
    if(step.type==='match'){
      const selections=[...node.querySelectorAll('[data-match]')].map(x=>x.value);
      if(selections.includes('')){setFeedback('Выберите слово для каждого предмета.','tip');return;}
      const correct=selections.every((x,i)=>x===step.pairs[i].en);
      showResult(correct,e(correct?step.explanation:'Сверьте английские названия с предметами.'),selections.join(', '));return;
    }
    void check(get('answer')?.value);
  };
  get('answer')?.addEventListener('keydown',ev=>{
    if(ev.key==='Enter'&&(ev.ctrlKey||ev.metaKey)){ev.preventDefault();get('check')?.click();}
  });
  node.querySelectorAll('[data-gate-row]').forEach(btn=>btn.onclick=()=>{
    const correct=btn.dataset.gateRow===step.target;
    showResult(correct,e(correct?step.explanation:'Сверьте номер рейса на талоне и табло.'),btn.dataset.gateRow);
  });
  node.querySelectorAll('[data-move]').forEach(btn=>btn.onclick=()=>{
    const move=btn.dataset.move;
    if(move!==step.path[position]){
      showResult(false,e(step.hint??'Переслушайте инструкцию и проверьте направление.'),move);
      return;
    }
    position++;
    node.querySelector('.active-location')?.classList.remove('active-location');
    const marker=position===1?'[data-cafe]':position===2?'[data-corridor="'+move+'"]':'[data-gate="'+(step.path[1]==='left'?'B12':'C8')+'"]';
    node.querySelector(marker)?.classList.add('active-location');
    get('route-location').textContent=step.directions[position]??'Вы у выхода';
    if(position===step.path.length)showResult(true,e(step.explanation),step.path.join(' → '));
  });
  const record=get('record');
  if(record)record.onclick=async()=>{
    const status=get('voice-status');
    if(recorder?.state==='recording'){recorder.stop();return;}
    const generation=mediaGeneration;
    try {
      if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw new Error('unsupported');
      record.disabled=true;
      const source=await navigator.mediaDevices.getUserMedia({audio:true});
      if(generation!==mediaGeneration){source.getTracks().forEach(t=>t.stop());return;}
      stream=source;
      recorder=new MediaRecorder(stream);
      const parts=[];
      recorder.ondataavailable=ev=>parts.push(ev.data);
      recorder.onstop=()=>{
        source.getTracks().forEach(t=>t.stop());
        if(generation!==mediaGeneration)return;
        if(voiceUrl)URL.revokeObjectURL(voiceUrl);
        voiceUrl=URL.createObjectURL(new Blob(parts,{type:recorder.mimeType}));
        const player=document.createElement('audio');
        player.controls=true; player.src=voiceUrl;
        speech='self-review';
        get('voice-playback').replaceChildren(player);
        status.textContent='Прослушайте свой ответ и запишите его в поле.';
        record.textContent='Записать заново';
      };
      recorder.start();
      record.textContent='Остановить запись';
      status.textContent='Идёт запись…';
      const current=recorder;
      setTimeout(()=>{if(current.state==='recording')current.stop();},30000);
    } catch { status.textContent='Микрофон недоступен. Произнесите фразу и введите её вручную.'; }
    finally {record.disabled=false;}
  };
  const recognizer=get('recognize');
  if(recognizer)recognizer.onclick=()=>{
    const status=get('voice-status');
    const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Speech||state.settings.offline||!navigator.onLine){status.textContent='Распознавание сейчас недоступно. Введите свою фразу вручную.';return;}
    recognition=new Speech();
    recognition.lang='en-GB';
    recognition.onresult=ev=>{
      transcript=ev.results[0][0].transcript;
      speech='recognized';
      get('answer').value=transcript;
      status.textContent='Сверьте распознанный текст с тем, что вы сказали.';
    };
    recognition.onerror=()=>{status.textContent='Речь не удалось распознать. Можно ввести ответ вручную.';};
    recognition.onend=()=>{recognizer.disabled=false;};
    try{recognition.start();recognizer.disabled=true;status.textContent='Произнесите фразу по-английски…';}
    catch {status.textContent='Распознавание недоступно.';}
  };
}
