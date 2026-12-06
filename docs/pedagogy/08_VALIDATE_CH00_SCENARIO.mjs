// Stage 08 v0.1 structural authoring checks, not final acceptance.
import fs from 'node:fs';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
function validate(s,source,pkg,refs,diag){
const checks=[];function check(n,v){if(!v)throw Error(n);checks.push(n)}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const set=a=>[...new Set(a)].sort();const steps=s.episodes.flatMap(e=>e.steps),orig=source.episodes.flatMap(e=>e.steps),screens=steps.flatMap(t=>t.screens);
check("chapter",s.chapter===source.id&&s.title===source.title&&s.band===source.band&&s.exit.next===source.next);
check("episodes",same(s.episodes.map(e=>e.id),source.episodes.map(e=>e.id)));
check("steps",same(steps.map(t=>t.id),orig.map(t=>t.id)));
check("state_and_slots",steps.every((t,i)=>same(t.source.requires,orig[i].requires)&&same(t.source.result,orig[i].result)&&same(t.source.criticalSlots,orig[i].learningSource.criticalSlots)&&same(t.source.skillIds,orig[i].learningSource.skillIds)));
check("episode_boundaries",s.episodes.every((e,i)=>e.entryState===source.episodes[i].entryState&&e.exitState===source.episodes[i].exitState));
check("grammar",same(set(s.episodes.flatMap(e=>e.learning.grammar.map(x=>x.id))),set(pkg.grammar.map(x=>x.target)))&&pkg.grammar.length===15);
check("lexical",same(set(s.episodes.flatMap(e=>e.learning.lexical.map(x=>x.id))),set(pkg.vocabulary.map(x=>x.target)))&&pkg.vocabulary.length===48);
check("exact_activations",s.episodes.every((e,i)=>["grammar","lexical"].every(k=>same(e.learning[k],source.episodes[i].learning[k].map(({id,entry,activation,channels,anchorRefs})=>({id,entry,activation,channels,anchorRefs}))))));
check("on_demand",s.episodes.every(e=>["grammar","lexical"].every(k=>e.steps.flatMap(t=>t[k]).every(id=>e.learning[k].some(x=>x.id===id&&x.activation==="scene_language_on_demand")))));
check("authored_branches",steps.every(t=>t.narration.length&&t.setting&&t.success&&t.wrong&&t.assisted&&t.unavailable&&t.after&&t.screens.length));
check("screen_ids",set(screens.map(x=>x.id)).length===screens.length);
check("no_story_credit",screens.every(x=>x.credit==="none")&&s.exit.storyCompletionIsMastery===false);
check("hidden_audio",screens.filter(x=>x.delivery?.audioScript).every(x=>x.delivery.transcriptInitiallyHidden&&!JSON.stringify(x.visible).includes(x.delivery.audioScript)));
check("fictional",!s.fictionalWorld.realTransactions&&!s.fictionalWorld.personalDataRequired);
check("copy_not_writing",steps[0].screens[0].mode==="C"&&steps[0].screens[0].support==="H4");
check("diagnostics",same(s.prologue.diagnosticIds,diag.diagnostics.map(t=>({id:t.id,axis:t.axis}))));
check("anchors",s.assessment.gate===source.assessment.gates[0]&&same(s.assessment.anchors.map(a=>a.id),source.assessment.outcomes)&&s.assessment.anchors.every(a=>a.storyRequired===false)&&s.assessment.anchors[0].credit==="baseline_only");
check("R04",same(s.assessment.anchors[1].referenceCases,refs.contracts.filter(x=>x.outcomeId==="R04").map(x=>({id:x.id,contextKey:x.contextKey,factKey:x.factKey,phase:x.phase}))));
check("rehearsals",steps.every(t=>pkg.rehearsal.some(x=>x.id===t.source.rehearsalId)));
check("exit",same(s.exit.requires,["ticket","bagOwners"]));
check("reference_credit",s.assessment.anchors[1].credit==="06_reference_only");
check("supported_routes",steps.every(t=>t.source.branches.supported==="commit_only_after_supported_action_or_npc_resolution_no_credit"&&t.source.branches.incorrect==="keep_previous_state_offer_specific_repair"));
const state=new Set(["decision"]);for(const t of steps){check("state_"+t.id,t.source.requires.every(k=>state.has(k)));state.add(t.source.result.key);}
check("symbolic_exit",s.exit.persist.every(k=>state.has(k))&&s.exit.requires.every(k=>state.has(k)));
return checks;
}
const s=read('08_CH00_SCENARIO.json'), source=read('07_STORY_INTEGRATION.json').chapters.find(x=>x.id==='CH00'),pkg=read('07_LEARNING_CH00.json'),refs=read('07_REFERENCE_OUTCOME_BANK.json'),diag=read('07_DIAGNOSTIC_PHONOLOGY_CONTRACTS.json');
const checks=validate(s,source,pkg,refs,diag);
const mutations=[["wrong_order",s=>s.episodes[0].steps.reverse()],["missing_lexical",s=>s.episodes[0].learning.lexical.pop()],["premature_credit",s=>s.episodes[0].steps[0].screens[0].credit="W"],["audio_leak",s=>s.episodes[1].steps[0].screens[0].visible.answer="Phone. Passport."],["wrong_next",s=>s.exit.next="CH02"],["copy_as_writing",s=>s.episodes[0].steps[0].screens[0].mode="W"],["missing_ref",s=>s.assessment.anchors[1].referenceCases.pop()]];
const rejected=[];for(const [id,mut] of mutations){const x=structuredClone(s);mut(x);try{validate(x,source,pkg,refs,diag);throw Error('mutation accepted: '+id)}catch(e){if(String(e).includes('mutation accepted'))throw e;rejected.push({id,rejectedBy:e.message})}}
console.log(JSON.stringify({version:s.version,stageAccepted:false,scope:'authoring_structure_and_symbolic_state_only',checks,rejected},null,2));
