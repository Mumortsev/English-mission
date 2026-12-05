// Exact plural-form reference tasks. Number and form, not sentence or new sense mastery.
export function makePluralBank(data,campaign,model){
 const micro=new Map(campaign.micro.map(x=>[x.id,x])),tasks=[];
 const dep=(id,ch)=>{const a=micro.get(id);if(!a?.channels.includes(ch))throw Error('wrong dependency '+id+' '+ch);return {id,modality:ch,prerequisites:Object.fromEntries(a.requiresAll.map(z=>[z,dep(z,ch)]))};};
 for(const e of data.entries)for(const f of e.forms){const p=f.numberTask;if(!p)continue;for(const ch of p.channels)for(let i=0;i<3;i++){
 const rec=ch==='R'||ch==='L',n=p.counts[i],prefix='PL07-'+e.key+'-'+p.plural.replaceAll(' ','_'),order=((i+[...e.key].reduce((n,c)=>n+c.charCodeAt(0),0)+(ch==='L'?1:0))%2===0?[p.singular,p.plural]:[p.plural,p.singular]),choices=order.map((word,j)=>({id:'opt'+j,label:ch==='R'?word:'Запись '+(j+1)}));
 const visible={setting:campaign.chapters[p.chapter].title,meaningScope:p.cue,prompt:rec?'Выбери форму, обозначающую несколько единиц. Одна из двух форм обозначает одну единицу.':p.rule==='money_value'?'Укажи английскую форму денежной единицы для суммы '+n+' пенсов, не для отдельных монет.':p.rule==='individual_coins'?'Укажи английскую форму для '+n+' отдельных монет по одному пенсу.':'На карточке '+n+' единиц. '+(ch==='S'?'Произнеси':'Напиши')+' только английское существительное во множественном числе, без числа и артикля.',stimulus:null,quantity:rec?null:n,choices:rec?choices:null};
 const dependencies=[{id:e.key,modality:ch,form:p.singular},...(!rec?p.grammar.map(id=>dep(id==='G16.y'&&ch==='S'?'G16.s':id,ch)):[])];
 tasks.push({id:prefix+'-'+ch+'-'+(i+1),target:{id:e.key,modality:ch,form:p.plural},band:campaign.chapters[p.chapter].band,scope:p.scope,chapter:p.chapter,phase:i===2?'review':'independent',channels:[ch],dependencies,contextKey:prefix+'-CTX-'+(i+1),factKey:prefix+'-FACT-'+(i+1),minimumHoursAfterIndependent:i===2?24:0,visible,evaluator:{exactForm:p.plural,meaning:p.meaning,acceptedTypedForms:[p.plural,...p.typedVariants],alternatives:p.alternatives,rejected:p.reject,choiceId:rec?choices[order.indexOf(p.plural)].id:null},delivery:{mode:ch==='R'?'reading_observation':ch==='L'?'audio_observation':ch==='S'?'recorded_speech':'authored_text',audioScript:ch==='L'?order:null,requireActualObservation:true,requireCalibratedSpeech:ch==='S',hideEvaluator:true},authorValidated:false,fresh:false,exactDependenciesComplete:true,hold:rec?'Repeated isolated word is not a fresh independent context.':'Review distinct count cues against training exposures before independent credit.'});
 }}
 const entries=new Map(tasks.map(t=>[t.id,t]));if(entries.size!==tasks.length)throw Error('duplicate task');
 const get=id=>entries.get(id),unknown={semantic:'unverified',targetForm:'not_targeted'},result=v=>({semantic:v,targetForm:v});
 function evaluate(id,input){const t=get(id);if(!t||!input||input.trustedAdapter!==true||input.support!=='H0'||input.answerLeak||input.linguisticHint||input.copy||input.imitation||input.technicalFailure)return unknown;
 const ch=t.target.modality,k=t.evaluator;
 if(ch==='R'||ch==='L'){if(ch==='R'&&input.readingDisplayed!==true||ch==='L'&&(input.audioPlayed!==true||input.bothClipsPlayed!==true||input.transcriptDisplayed===true)||!t.visible.choices.some(c=>c.id===input.selected))return unknown;return result(input.selected===k.choiceId?'correct':'incorrect');}
 if(ch==='S'){if(input.recordedSpeech!==true||input.calibratedVerifier!==true||input.verified!==true||!['correct','incorrect'].includes(input.semantic)||!['correct','incorrect'].includes(input.targetForm))return unknown;return {semantic:input.semantic,targetForm:input.targetForm};}
 if(input.actualTyping!==true||typeof input.text!=='string'||!input.text.trim())return unknown;
 const norm=s=>s.normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' '),n=norm(input.text);
 if(k.acceptedTypedForms.some(s=>norm(s)===n))return result('correct');
 if(k.alternatives.some(s=>norm(s)===n))return {semantic:'correct',targetForm:'incorrect'};
 if(k.rejected.some(s=>norm(s)===n))return result('incorrect');
 return input.semanticReviewVerified===true&&['correct','incorrect'].includes(input.semantic)?{semantic:input.semantic,targetForm:'incorrect'}:unknown;
 }
 function view(id){const t=get(id);return t?{id:t.id,visible:structuredClone(t.visible),audioRequired:!!t.delivery.audioScript}:null;}
 return {tasks,get,view,evaluate,eligible:(id,profile,at,cap)=>model.taskReady(get(id),profile,at,cap)};
}
