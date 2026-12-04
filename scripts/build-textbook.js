import { cp, mkdir, readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { esc, renderMarkdown } from './textbook-markdown.js';
import { compileLesson } from './compile-textbook.js';

const root=fileURLToPath(new URL('../docs/textbook/',import.meta.url));
const dest=fileURLToPath(new URL('../dist/textbook/',import.meta.url));
const ui=fileURLToPath(new URL('../textbook-ui/',import.meta.url));
const github='https://github.com/Mumortsev/English-mission/blob/main/docs/';
const read=p=>readFile(join(root,p),'utf8');
const page=p=>p.replace(/\.md$/,'.html');
const relative=(from,to)=>posix.relative(posix.dirname(from),to)||posix.basename(to);
const seq=JSON.parse(await read('course/A1_SEQUENCE.json'));
const report=JSON.parse(await read('course/A1_TECHNICAL_REPORT.json'));
const indexSource=await read('course/A1.md');
const categories=new Map([...indexSource.matchAll(/^\| \d+ \| \[(A1-[^ ]+) · .+?\]\([^)]+\) \| (.+?) \|$/gm)].map(m=>[m[1],m[2]]));
if(new Set(seq.map(x=>x.id)).size!==seq.length||categories.size!==seq.length)throw Error('A1 sequence mismatch');
const rootMd=(await readdir(root)).filter(p=>p.endsWith('.md')&&!/^(A2|B1|B2)/.test(p));
const courseMd=(await readdir(join(root,'course'))).filter(p=>/^A1.*\.md$/.test(p)).map(p=>'course/'+p);
const lessonMd=(await readdir(join(root,'course/A1'))).filter(p=>p.endsWith('.md')).map(p=>'course/A1/'+p);
const sources=new Set([...rootMd,...courseMd,...lessonMd,'audio/A1/README.md']);
const audio=(await readdir(join(root,'audio/A1'))).filter(p=>p.endsWith('.mp3'));
const assets=new Set(audio.map(p=>'audio/A1/'+p));
const positions=new Map(seq.map((x,i)=>['course/'+x.path,i]));
const contents=new Map(await Promise.all([...sources].map(async p=>[p,await read(p)])));
const titleOf=p=>contents.get(p)?.match(/^# (.+)$/m)?.[1]??p;
for(const item of seq)if(!sources.has('course/'+item.path))throw Error('Missing lesson '+item.id);
await mkdir(dest,{recursive:true});
await cp(ui,dest,{recursive:true});
await mkdir(join(dest,'audio/A1'),{recursive:true});
for(const f of audio)await cp(join(root,'audio/A1',f),join(dest,'audio/A1',f));
function resolve(from,url){
  if(url.startsWith('#'))return url;
  if(/^https?:\/\//i.test(url))return url;
  if(/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url))return null;
  const [raw,...frags]=url.split('#'),fragment=frags.length?'#'+frags.join('#'):'';
  const target=posix.normalize(posix.join(posix.dirname(from),raw));
  if(sources.has(target))return relative(page(from),page(target))+fragment;
  if(assets.has(target))return relative(page(from),target)+fragment;
  if(target.endsWith('.mp3')&&target.startsWith('audio/A1/'))throw Error('Missing audio: '+from+' -> '+target);
  // Broader or historical reference files remain references, not published learning routes.
  return github+posix.normalize(posix.join('textbook',target))+fragment;
}
function shell({from,title,body,id='',index=-1,extra=''}){
  const home=relative(from,'index.html'),css=relative(from,'reader.css'),js=relative(from,'reader.js'),app=relative(from,'../index.html');
  return '<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#122521"><title>'+esc(title)+' · English Mission</title><link rel="stylesheet" href="'+esc(css)+'"><script defer src="'+esc(js)+'"></script></head><body data-lesson="'+esc(id)+'" data-position="'+index+'" data-total="'+seq.length+'"><a class="skip" href="#main">К содержанию</a><header class="top"><div class="top-inner"><a class="brand" href="'+esc(home)+'"><span class="monogram">EM</span><span>English Mission<small>УЧЕБНИК · A1</small></span></a><a class="app-link" href="'+esc(app)+'">В приложение ↗</a></div></header><main id="main" class="layout">'+body+'</main>'+extra+'<footer class="footer">English Mission · Редакция для самостоятельной проверки. Прогресс хранится на этом устройстве.</footer></body></html>';
}
function lessonNav(p,i){
  const home=relative(page(p),'index.html');
  const prev=i>0?relative(page(p),page('course/'+seq[i-1].path)):relative(page(p),'START_FROM_ZERO.html');
  const next=i<seq.length-1?relative(page(p),page('course/'+seq[i+1].path)):home;
  return '<nav class="lesson-nav" aria-label="Переход между занятиями"><a class="btn secondary" href="'+esc(prev)+'">← '+(i===0?'Старт с нуля':'Назад')+'</a><a class="btn secondary" href="'+esc(home)+'">Оглавление</a><a class="btn primary" href="'+esc(next)+'">'+(i===seq.length-1?'К оглавлению':'Далее →')+'</a></nav>';
}
const compiled=[];
for(const [p,source] of contents){
  const out=page(p),i=positions.get(p)??-1,id=i>=0?seq[i].id:'',home=relative(out,'index.html');
  const lesson=i>=0;
  const banner=lesson?'<div class="eyebrow">'+esc(categories.get(id))+' · Занятие '+(i+1)+' из '+seq.length+'</div><progress class="route-progress" value="'+(i+1)+'" max="'+seq.length+'" aria-label="Позиция в маршруте"></progress>':'<div class="eyebrow">Материалы курса</div>';
  const content=renderMarkdown(source,url=>resolve(p,url));
  const workspace=lesson?'<section class="workspace" aria-label="Личный журнал"><h2>Моя работа</h2><p class="muted">Ответы не отправляются на сервер. Отметка — самооценка, не автоматический результат теста.</p><label for="draft">Черновик ответов</label><textarea id="draft" rows="5" placeholder="Напиши ответы до открытия ключей…"></textarea><label for="status">Результат занятия</label><select id="status"><option value="">Не отмечено</option><option value="done">Выполнено самостоятельно</option><option value="help">Выполнено с подсказкой</option><option value="repeat">Нужно повторить</option><option value="unchecked">Навык не проверен</option></select><label for="note">Заметка или ошибка в учебнике</label><textarea id="note" rows="3" placeholder="Что непонятно? Что следует исправить?"></textarea><p id="save-status" class="muted" role="status">Сохранение на устройстве</p></section>':'';
  let body='<a class="crumb" href="'+esc(home)+'">← Все занятия A1</a>'+banner+'<article class="paper">'+content+'</article>'+workspace+(lesson?lessonNav(p,i):'<a class="btn primary" href="'+esc(home)+'">К учебнику</a>');
  if(id==='A1-001'){
    const clips=Array.from({length:8},(_,n)=>String(n+1)).filter(n=>assets.has('audio/A1/A1-001-EX-'+n+'.mp3'));
    if(clips.length!==8)throw Error('Interactive A1-001 requires all eight example recordings');
    body='<a class="crumb" href="'+esc(home)+'">← Оглавление</a><div id="interactive-001" data-audio="'+clips.join(',')+'" hidden></div><article id="original-lesson" class="paper">'+content+'</article><noscript><p>Интерактивный режим требует JavaScript. Выше доступна полная текстовая версия.</p></noscript><details class="pilot-journal"><summary>Заметка к занятию</summary><label for="note">Что непонятно или нужно исправить?</label><textarea id="note" rows="3"></textarea><div hidden><textarea id="draft"></textarea><select id="status"><option value="">Не отмечено</option><option value="done">Самостоятельно</option><option value="help">С подсказкой</option><option value="repeat">Повторить</option><option value="unchecked">Не проверено</option></select></div><p id="save-status" class="muted" role="status">Сохранение на устройстве</p></details><script type="module" src="../../interactive-001.js"></script><a class="pilot-exit" href="A1-V001-1.html">← Предыдущее занятие</a>';
  }
  if(lesson&&id!=='A1-001'){
    const data=compileLesson({id,category:categories.get(id),source,resolve:url=>resolve(p,url)});
    if(data.steps[0].kind!=='intro')throw Error('Missing learning goal '+id);
    compiled.push({id,template:data.template,steps:data.steps.length,lexical:data.lexical,automatic:data.automatic});
    const next=i<seq.length-1?relative(out,page('course/'+seq[i+1].path)):home;
    const serialized=JSON.stringify(data).replace(/</g,'\\u003c');
    body='<a class="crumb" href="'+esc(home)+'">← Оглавление</a><p class="eyebrow">Занятие '+(i+1)+' из '+seq.length+'</p><div id="learning-engine" data-next="'+esc(next)+'" hidden></div><div id="engine-original"><article class="paper">'+content+'</article>'+lessonNav(p,i)+'</div><script type="application/json" id="learning-data">'+serialized+'</script><details class="pilot-journal"><summary>Заметка к занятию</summary><label for="note">Что непонятно или нужно исправить?</label><textarea id="note" rows="3"></textarea><div hidden><textarea id="draft"></textarea><select id="status"><option value="">Не отмечено</option><option value="done">Самостоятельно</option><option value="help">С подсказкой</option><option value="repeat">Повторить</option><option value="unchecked">Не проверено</option></select></div><p id="save-status" class="muted" role="status">Сохранение на устройстве</p></details><script type="module" src="../../learning-engine.js"></script>';
  }
  await mkdir(join(dest,posix.dirname(out)),{recursive:true});
  await writeFile(join(dest,out),shell({from:out,title:titleOf(p),body,id,index:i}));
}
const rows=seq.map((x,i)=>{
  const p='course/'+x.path,cat=categories.get(x.id)||'Занятие';
  const title=titleOf(p).replace(new RegExp('^'+x.id.replace(/[-]/g,'\\-')+'\\.\\s*'),'');
  return '<li class="lesson-row" data-id="'+esc(x.id)+'" data-cat="'+esc(cat)+'"><a href="'+esc(page(p))+'"><span class="row-number">'+String(i+1).padStart(3,'0')+'</span><span class="row-main"><strong>'+esc(title)+'</strong><small>'+esc(x.id)+' · '+esc(cat)+'</small></span><span class="row-status" data-status-label></span><span aria-hidden="true">›</span></a></li>';
}).join('');
const options=[...new Set(categories.values())].map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('');
const dashboard='<section class="hero"><div class="eyebrow">УРОВЕНЬ A1 · РЕДАКЦИЯ ДЛЯ ПРОВЕРКИ</div><h1>Английский<br>с первого шага.</h1><p>Полный последовательный учебник: изучай, слушай, практикуйся и проверяй себя в собственном темпе.</p><div class="hero-actions"><a class="btn primary" id="resume" href="'+esc(page('course/'+seq[0].path))+'">Начать A1 →</a><a class="btn secondary" href="START_FROM_ZERO.html">Начать с нуля</a></div><div class="stats"><div><strong>'+seq.length+'</strong><small>занятий</small></div><div><strong>'+audio.length+'</strong><small>аудиозаписей</small></div><div><strong>'+esc(report.lexical_model_rows_checked??869)+'</strong><small>словарных записей</small></div></div></section><section class="progress-card"><div class="progress-top"><h2>Мой прогресс</h2><strong id="progress-count">0 / '+seq.length+'</strong></div><progress id="progress" max="'+seq.length+'" value="0" aria-label="Самостоятельно выполненные занятия"></progress><p id="progress-detail" class="muted">Отмечай занятия после выполнения.</p><div class="hero-actions"><a class="btn primary" href="review.html" id="review-link">Повторение</a><button id="export" class="btn secondary" type="button">Скачать журнал и замечания</button></div><p class="muted" id="storage-warning" hidden>Хранилище недоступно: прогресс не сохранится после закрытия страницы.</p></section><section class="guide-links"><a href="course/A1_SELF_STUDY.html">Как заниматься <span>↗</span></a><a href="course/A1_ASSESSMENT_GUIDE.html">Критерии проверки <span>↗</span></a><a href="audio/A1/README.html">Аудиоматериалы <span>↗</span></a></section><section class="contents"><div class="section-head"><h2>Оглавление</h2><p class="muted">Все обязательные занятия в исходном порядке. Дополнительные материалы доступны по ссылкам внутри уроков.</p></div><div class="filters"><label>Поиск<input id="search" type="search" placeholder="Название или A1-001"></label><label>Тип занятия<select id="category"><option value="">Все типы</option>'+options+'</select></label><label>Статус<select id="filter-status"><option value="">Все</option><option value="new">Не отмечено</option><option value="done">Самостоятельно</option><option value="repeat">Повторить</option><option value="help">С подсказкой</option><option value="unchecked">Не проверено</option></select></label></div><p id="result-count" class="muted" role="status">'+seq.length+' занятий</p><ol id="lessons" class="lesson-list">'+rows+'</ol><p id="empty" hidden>Ничего не найдено. Измените фильтры.</p></section><section class="note"><strong>Важно</strong><p>Это отдельная веб-версия рукописи A1, не сертифицированный экзамен. Аудио синтетическое; слуховая приёмка и независимая оценка навыков ещё не завершены.</p></section>';
await writeFile(join(dest,'index.html'),shell({from:'index.html',title:'Учебник A1',body:dashboard}));
await writeFile(join(dest,'review.html'),shell({from:'review.html',title:'Повторение A1',body:'<a class="crumb" href="index.html">← Оглавление</a><div id="review-app"><p>Для интерактивного повторения требуется JavaScript.</p></div><script type="module" src="review.js"></script>'}));
for(const x of seq)await stat(join(dest,page('course/'+x.path)));
if(compiled.length!==seq.length-1)throw Error('Incomplete interactive conversion');
await writeFile(join(dest,'interactive-report.json'),JSON.stringify({total:seq.length,pilot:1,compiled:compiled.length,lessons:compiled},null,2));
console.log('Interactive conversion: '+compiled.length+' shared-engine lessons; '+compiled.reduce((n,x)=>n+x.automatic,0)+' automatic prompts');
console.log('Textbook built: '+seq.length+' lessons, '+sources.size+' pages, '+audio.length+' audio files');
