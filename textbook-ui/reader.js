(() => {
  'use strict';
  const key='english-mission:textbook:a1:v1';
  const valid=new Set(['done','help','repeat','unchecked']);
  const labels={done:'✓ Самостоятельно',help:'С подсказкой',repeat:'Повторить',unchecked:'Не проверено'};
  let storageOK=true, data={last:'',lessons:{}};
  try{
    const raw=JSON.parse(localStorage.getItem(key)||'null');
    if(raw&&raw.lessons&&typeof raw.lessons==='object'&&!Array.isArray(raw.lessons)){
      data.last=typeof raw.last==='string'?raw.last:'';
      for(const [id,v] of Object.entries(raw.lessons)){
        if(!/^A1-[A-Z0-9-]+$/.test(id)||!v||typeof v!=='object')continue;
        data.lessons[id]={status:valid.has(v.status)?v.status:'',draft:typeof v.draft==='string'?v.draft:'',note:typeof v.note==='string'?v.note:'',updated:typeof v.updated==='string'?v.updated:''};
      }
    }
    localStorage.setItem(key,JSON.stringify(data));
  }catch{storageOK=false;}
  const $=id=>document.getElementById(id);
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(data));return true;}catch{storageOK=false;return false;}};
  const id=document.body.dataset.lesson;
  if(id&&$('status')){
    const draft=$('draft'),status=$('status'),note=$('note'),message=$('save-status');
    const old=data.lessons[id]||{};
    draft.value=old.draft||'';status.value=old.status||'';note.value=old.note||'';
    if(old.draft){try{const backupKey='english-mission:textbook:original-draft:'+id;if(localStorage.getItem(backupKey)===null)localStorage.setItem(backupKey,old.draft);}catch{}}
    data.last=id;
    if(!save())message.textContent='Хранилище недоступно. Ответы могут потеряться при закрытии страницы.';
    const update=()=>{
      data.lessons[id]={status:status.value,draft:draft.value,note:note.value,updated:new Date().toISOString()};
      message.textContent=save()?'Сохранено на устройстве':'Не удалось сохранить. Скопируйте ответы перед уходом.';
    };
    draft.addEventListener('input',update);note.addEventListener('input',update);status.addEventListener('change',update);
  }
  if($('lessons')){
    const rows=[...$('lessons').querySelectorAll('[data-id]')];
    const done=rows.filter(r=>data.lessons[r.dataset.id]?.status==='done').length;
    const other=rows.filter(r=>['help','repeat','unchecked'].includes(data.lessons[r.dataset.id]?.status)).length;
    $('progress').value=done;$('progress-count').textContent=done+' / '+rows.length;
    $('progress-detail').textContent='Самостоятельно: '+done+' · С подсказкой, на повторении или не проверено: '+other+'. Это личная отметка, не подтверждение уровня.';
    if(!storageOK)$('storage-warning').hidden=false;
    for(const row of rows){
      const state=data.lessons[row.dataset.id]?.status||'new';
      row.dataset.state=state;row.querySelector('[data-status-label]').textContent=labels[state]||'';
    }
    const resume=rows.find(r=>r.dataset.id===data.last)||rows.find(r=>r.dataset.state!=='done')||rows[0];
    if(resume){$('resume').href=resume.querySelector('a').href;if(data.last)$('resume').textContent='Продолжить: '+resume.dataset.id+' →';}
    const filter=()=>{
      const q=$('search').value.trim().toLocaleLowerCase('ru'),cat=$('category').value,state=$('filter-status').value;
      let count=0;
      for(const r of rows){const match=(!q||r.textContent.toLocaleLowerCase('ru').includes(q))&&(!cat||r.dataset.cat===cat)&&(!state||r.dataset.state===state);r.hidden=!match;if(match)count++;}
      $('result-count').textContent='Найдено: '+count;$('empty').hidden=count!==0;
    };
    $('search').addEventListener('input',filter);$('category').addEventListener('change',filter);$('filter-status').addEventListener('change',filter);
    const queue=(()=>{try{return JSON.parse(localStorage.getItem('english-mission:textbook:review-items:v1')||'{}')||{};}catch{return {};}})();
    const reviewLink=$('review-link');if(reviewLink){const due=Object.values(queue).filter(v=>v&&Number.isFinite(v.due)&&v.due<=Date.now()).length;reviewLink.textContent='Повторение'+(due?' · '+due+' сегодня':'');}
    $('export').addEventListener('click',()=>{
      const exportData={course:'English Mission A1',exportedAt:new Date().toISOString(),...data,reviewQueue:queue};
      const url=URL.createObjectURL(new Blob([JSON.stringify(exportData,null,2)],{type:'application/json'}));
      const a=document.createElement('a');a.href=url;a.download='english-mission-a1-journal.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    });
  }
  document.addEventListener('play',e=>{if(e.target instanceof HTMLAudioElement)for(const a of document.querySelectorAll('audio'))if(a!==e.target)a.pause();},true);
})();
