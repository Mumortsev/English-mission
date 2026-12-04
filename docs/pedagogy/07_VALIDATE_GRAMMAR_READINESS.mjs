import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
function auditGrammar(m,source,f,early,...banks){
 const checks=[];function check(id,ok){if(!ok)throw Error(id);checks.push(id)}
 const map=new Map(m.micro.map(x=>[x.id,x])), lex=new Map(m.lexical.map(x=>[x.key,x]));
 const words=new Map(), norm=s=>s.toLowerCase().replace(/’/g,"'").trim(), tokenize=s=>s.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*|\d+(?::\d+)?/g)??[];
 for(const l of m.lexical)for(const form of l.forms){
 const k=tokenize(norm(form)).join(" ");if(!k)continue;
 if(!words.has(k))words.set(k,new Set());words.get(k).add(l.key)
 }
 const sourceMap=new Map(source.bindings.map(x=>[x.grammarMicroId,x]));
 const names=new Set("Anna Ben Mia Leo Eva Sam Ivy Noah Luca Maya Owen Nina Milo Liam Zoe Theo Ella Dana Erin Lina Max Ava Lea Rob Nia Tom".split(" "));
 function scan(text,id){
 const ts=tokenize(text).flatMap(w=>/^(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-(one|two|three|four|five|six|seven|eight|nine|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)$/i.test(w)?w.split('-'):[w]), dp=new Array(ts.length+1);dp[ts.length]={unknown:0,parts:[],ambiguity:0};
 for(let i=ts.length-1;i>=0;i--){
 let candidates=[];const s=ts[i];
 for(let n=1;n<=Math.min(10,ts.length-i);n++){
 const form=ts.slice(i,i+n).join(" "),keys=[...(words.get(norm(form))??[])].sort();if(!keys.length)continue;
 const tail=dp[i+n];candidates.push({unknown:tail.unknown,parts:[{form,keys},...tail.parts],ambiguity:tail.ambiguity+(keys.length>1?1:0)})
 }
 if(names.has(s)||/^\d+(?::\d+)?$/.test(s)){
 const tail=dp[i+1];candidates.push({unknown:tail.unknown,parts:[{form:s,generator:names.has(s)?"GEN-NAMES":"GEN-NUMBERS_OR_TIME_REVIEW"},...tail.parts],ambiguity:tail.ambiguity})
 }
 const tail=dp[i+1];candidates.push({unknown:tail.unknown+1,parts:[{form:s,unbound:true},...tail.parts],ambiguity:tail.ambiguity});
 candidates.sort((a,b)=>a.unknown-b.unknown||a.parts.length-b.parts.length||a.ambiguity-b.ambiguity);
 dp[i]=candidates[0];
 }
 const p=dp[0].parts;return p.map(x=>{if(!x.keys)return x;const model=(sourceMap.get(id)?.lexicalIds??[]).filter(k=>x.keys.includes(k));return {...x,referenceModelCandidates:model,earliestPossibleChapter:Math.min(...x.keys.map(k=>lex.get(k).chapter)),latestCandidateChapter:Math.max(...x.keys.map(k=>lex.get(k).chapter))}})
 }
 const rows=[...f.cases.map(x=>({id:x.id,target:x.targetId,ch:x.channel,role:x.role,approved:x.authorValidated===true,kind:"explicit_foundation",bindings:x.lexicalBindings,schedule:x.minimumChapter,answer:x.hiddenAnswer,stim:x.stimulus})),...early.items.map(x=>({id:x.id,target:x.targetId,ch:x.channel,role:x.visible.role,approved:x.authorValidated===true,kind:"explicit_early_A1",bindings:[...x.evaluatorOnly.answerBindings,...x.evaluatorOnly.stimulusBindings],schedule:x.minimumChapter,answer:x.evaluatorOnly.targetForm??x.visible.reading??x.visible.audioScript,stim:x.visible.promptStimulus}))];
 for(const [bi,bank] of banks.entries())for(const [id,items] of Object.entries(bank.targets)){
 const target=map.get(id);if(!target||items.length!==target.channels.length*3)throw Error("bank count "+id);
 for(const [j,x] of items.entries()){
 const ch=target.channels[Math.floor(j/3)],receptive=ch==="R"||ch==="L";
 rows.push({id:`G07-B${bi+1}-${id}-${ch}-${j%3+1}`,target:id,ch,role:x.role,approved:false,kind:"author_source",answer:receptive?null:x.answer,stim:typeof x.stimulus==="string"?x.stimulus:x.stimulus?.numberScript??x.stimulus?.audioScript??null,event:typeof x.stimulus==="object"&&x.stimulus!==null?x.stimulus.event:null,options:x.options??null,support:x.support??"H0",extraGrammar:x.extraGrammar??[]});
 }
 }
 const required=m.micro.flatMap(t=>t.channels.map(ch=>({id:t.id,ch,scope:t.scope})));
 const obligations=new Map();for(const x of rows){const key=x.target+"|"+x.ch;if(!obligations.has(key))obligations.set(key,[]);obligations.get(key).push(x)}
 check("354_exact_grammar_targets",new Set(rows.map(x=>x.target)).size===354&&m.micro.every(x=>rows.some(y=>y.target===x.id)));
 check("three_rows_per_declared_channel",required.every(x=>obligations.get(x.id+"|"+x.ch)?.length===3)&&obligations.size===required.length);
 check("729_independent_channel_obligations_plus_2_support",required.filter(x=>x.scope!=="support_only").length===729&&required.filter(x=>x.scope==="support_only").length===2);
 check("unique_row_ids",new Set(rows.map(x=>x.id)).size===rows.length);
 check("all_roles_nonempty",rows.every(x=>typeof x.role==="string"&&x.role.trim()));
 check("no_approval_in_draft_bank",rows.every(x=>!x.approved));
 check("support_only_kept_separate",rows.filter(x=>x.target==="G79.receptive").every(x=>x.support==="H2"));
 check("source_rows_have_answer_or_input",rows.filter(x=>x.kind==="author_source").every(x=>x.answer||x.stim));
 const explicit=rows.filter(x=>x.kind!=="author_source");
 const formProblems=[];for(const x of explicit)for(const b of x.bindings??[])if(b.key&&(!lex.has(b.key)||!lex.get(b.key).forms.some(f=>norm(f)===norm(b.form))))formProblems.push({id:x.id,key:b.key,form:b.form});
 const missing=new Map(),ambiguous=new Map(),issues=[],targetRows=new Map();
 let sourceRows=0,rowsMissing=0,rowsAmbiguous=0,rowsLater=0,rowsRepeatedAnswer=0,rowsNoInteraction=0;
 for(const x of rows){
 const t=map.get(x.target);
 if(!targetRows.has(x.target))targetRows.set(x.target,{id:x.target,band:t.band,scope:t.scope,chapter:t.chapter,rows:0,sourceRows:0,unboundRows:0,ambiguousRows:0,laterMinimumRows:0,repeatedFormRows:0,interactionReviewRows:0,missingForms:[]});
 const tr=targetRows.get(x.target);tr.rows++;
 if(x.kind!=="author_source")continue;
 sourceRows++;tr.sourceRows++;
 const parts=[...(typeof x.answer==="string"?scan(x.answer,x.target):[]),...(typeof x.stim==="string"?scan(x.stim,x.target):[])];
 const unbound=[...new Set(parts.filter(y=>y.unbound).map(y=>norm(y.form)))],amb=[...new Set(parts.filter(y=>y.keys?.length>1).map(y=>norm(y.form)))];
 const minimum=Math.max(t.chapter,...parts.filter(y=>y.keys).map(y=>y.earliestPossibleChapter),...(x.extraGrammar??[]).map(id=>map.get(id)?.chapter??t.chapter));
 const repeated=x.answer&&obligations.get(x.target+"|"+x.ch).filter(y=>y.answer===x.answer).length>1;
 const interaction=x.ch.startsWith("I-")&&!x.event;
 if(unbound.length){rowsMissing++;tr.unboundRows++;tr.missingForms.push(...unbound);for(const w of unbound){if(!missing.has(w))missing.set(w,new Set());missing.get(w).add(x.target)}}
 if(amb.length){rowsAmbiguous++;tr.ambiguousRows++;for(const w of amb){if(!ambiguous.has(w))ambiguous.set(w,new Set());ambiguous.get(w).add(x.target)}}
 if(minimum>t.chapter){rowsLater++;tr.laterMinimumRows++}
 if(repeated){rowsRepeatedAnswer++;tr.repeatedFormRows++}
 if(interaction){rowsNoInteraction++;tr.interactionReviewRows++}
 if(unbound.length||amb.length||minimum>t.chapter||repeated||interaction)issues.push({id:x.id,target:x.target,channel:x.ch,minimumPossibleChapter:minimum,unbound,ambiguous:amb,repeatedSurface:!!repeated,interactionEventMissing:interaction});
 }
 const targets=[...targetRows.values()].map(x=>({...x,missingForms:[...new Set(x.missingForms)].sort()}));
 return {version:"0.9-grammar-readiness-audit",status:"structural_coverage_complete_author_acceptance_blocked",policy:"Longest exact listed-form candidate segmentation (minimize unbound words first) is a triage aid, not linguistic proof. Ambiguous forms are never auto-selected. Earliest possible chapter is a lower bound, not permission. Repeated surface forms may be legitimate fixed formula probes but require real context/fact review. No approved task or learner evidence; stage06 and acceptance gate remain unchanged.",counts:{microtargets:354,coreAndOptionalChannelObligations:729,supportChannelObligations:2,rows:rows.length,explicitBindingRows:explicit.length,authorSourceRows:sourceRows,explicitBindingProblems:formProblems.length,sourceRowsWithUnbound:rowsMissing,sourceRowsWithAmbiguity:rowsAmbiguous,sourceRowsWithLaterLowerBound:rowsLater,sourceRowsWithRepeatedSurfaceWithinChannel:rowsRepeatedAnswer,sourceInteractionRowsMissingEvent:rowsNoInteraction,approvedIndependentRows:0},checks,explicitBindingProblems:formProblems,unboundForms:[...missing].sort().map(([form,ids])=>({form,targets:[...ids].sort()})),ambiguousForms:[...ambiguous].sort().map(([form,ids])=>({form,targets:[...ids].sort()})),targets,issues,stageAccepted:false};
}
const inputs=["07_CAMPAIGN_MAP.json","03_MICRO_LEXICAL_BINDINGS.json","07_FOUNDATION_GRAMMAR_CANDIDATES.json","07_A1_GRAMMAR_G03_G21_CANDIDATES.json","07_A1_GRAMMAR_G22_PLUS_AUTHOR_SOURCE.json","07_A2_GRAMMAR_AUTHOR_SOURCE_I.json","07_A2_B1_GRAMMAR_AUTHOR_SOURCE_II.json"].map(p=>JSON.parse(fs.readFileSync(path.join(dir,p),'utf8')));
const report=auditGrammar(...inputs);
const data=JSON.stringify(report)+'\n';
if(process.argv.includes('--write'))fs.writeFileSync(path.join(dir,'07_GRAMMAR_READINESS_AUDIT.json'),data);else if(fs.readFileSync(path.join(dir,'07_GRAMMAR_READINESS_AUDIT.json'),'utf8')!==data)throw Error('grammar readiness audit stale');
console.log(report.checks.length+' structural checks PASS; '+report.counts.rows+' grammar drafts; acceptance blocked');
