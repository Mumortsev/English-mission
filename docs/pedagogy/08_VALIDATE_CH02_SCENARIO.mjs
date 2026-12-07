// Local author scenario acceptance CH02; symbolic, not production.
import fs from 'node:fs';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
function verify(ch, source, prior, next, priorProlog, learn, nar, old, refinements){
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b), checks=[], check=(k,v)=>{if(!v)throw Error(k);checks.push(k)};
const f=ch.localFlow, ss=ch.episodes.flatMap(e=>e.steps), rr=source.episodes.flatMap(e=>e.steps), allG=learn.flatMap(x=>x.grammar), allL=learn.flatMap(x=>x.vocabulary), pack=learn[2];
const place=x=>x.map(y=>({id:y.id,activation:y.activation,channels:y.channels,entry:y.entry}));
check("4_episodes",ch.episodes.length===4&&eq(ch.episodes.map(e=>[e.id,e.entryState,e.exitState,e.carry,e.role,e.location]),source.episodes.map(e=>[e.id,e.entryState,e.exitState,e.carry,e.actorRole,e.location])));
check("12_situations_sources",ss.length===12&&ss.every((t,i)=>{const s=rr[i];return t.id===s.id&&eq(t.source.requires,s.requires)&&eq(t.source.result,s.result)&&eq(t.source.skillIds,s.learningSource.skillIds)&&eq(t.source.criticalSlots,s.learningSource.criticalSlots)&&eq(t.source.branchPolicy,s.branches)&&t.source.referencePath===s.referencePath&&t.source.rehearsalId==="07/SCENE/"+s.id}));
check("41_grammar",ch.episodes.every((e,i)=>eq(e.grammar,place(source.episodes[i].learning.grammar)))&&eq(ch.episodes.flatMap(e=>e.grammar.map(x=>x.id)).sort(),pack.grammar.map(x=>x.target).sort())&&pack.grammar.length===41);
check("98_lexical",ch.episodes.every((e,i)=>eq(e.lexical,place(source.episodes[i].learning.lexical)))&&eq(ch.episodes.flatMap(e=>e.lexical.map(x=>x.id)).sort(),pack.vocabulary.map(x=>x.target).sort())&&pack.vocabulary.length===98);
check("dependencies",pack.grammar.every(g=>g.requiresAll.every(x=>allG.some(q=>q.target===x))));
check("rehearsal_exact",ss.every(t=>{let ref=pack.rehearsal.find(x=>x.id===t.source.rehearsalId);return ref&&eq(t.pedagogicalDelivery.g,ref.referenceMicroIds)&&eq(t.pedagogicalDelivery.l,ref.referenceLexicalKeys)&&ref.referenceMicroIds.every(x=>allG.some(g=>g.target===x))&&ref.referenceLexicalKeys.every(x=>allL.some(l=>l.target===x))}));
check("english_turns_unchanged",ss.every((t,i)=>eq(t.turns,old.episodes.flatMap(e=>e.steps)[i].turns)));
check("no_story_credit",ss.every(t=>t.credit==="none"&&t.pedagogicalDelivery.credit==="none"&&t.turns.every(x=>["A","C","S","W"].includes(x.mode)?x.visibility==="author_model_or_expected_hidden":x.mode==="L"?x.visibility==="audio_only_until_support":x.visibility==="visible_supported_input")));
check("assessment_and_gates",eq(ch.assessment,source.assessment)&&eq(ch.assessment.gates,["M0-PACK","M1-AIRPORT"])&&ch.assessment.anchors.every(x=>!x.storyRequired)&&f.exit.storyCompletionIsMastery===false);
check("narrative_synced",ch.openingRu===nar.openingRu&&ch.endingRu===nar.endingRu&&ch.bridgeRu===nar.bridgeRu&&ch.episodes.every((e,i)=>e.openingRu===nar.episodes[i].openingRu&&e.endingRu===nar.episodes[i].endingRu));
check("CH00_CH01_CH02_CH03",priorProlog.exit.next===prior.id&&prior.localFlow.exit.next===ch.id&&f.entry.requires.every(k=>prior.localFlow.exit.requires.includes(k))&&prior.exitState===ch.entryState&&ch.next===next.id&&ch.exitState===next.entryState&&next.episodes[0].steps[0].source.requires.every(x=>f.exit.requires.includes(x)));
check("05_staged_cards",refinements.paths.some(x=>x.pathId==="S-PKG-05"&&x.variants.A.laterCard.beforeTurn===2)&&ss[2].pedagogicalDelivery.action.includes("только после подтверждения")&&f.screens.find(x=>x.phase==="listen_group").valid===f.screens.find(x=>x.phase==="speak_group").id);
check("05_self_initiated_repair",refinements.paths.some(x=>x.pathId==="S-AIR-05")&&ss[9].pedagogicalDelivery.action.includes("сам инициирует")&&f.screens.find(x=>x.phase==="repeat_request").expected==="repeat_requested");
check("fact_identity",f.facts.flight==="AB17"&&f.facts.date==="5 May"&&f.facts.contact==="702"&&f.facts.rehearsalCode==="308"&&f.facts.sashaBag==="stays_home"&&f.facts.handbag!==f.facts.checkedSuitcase&&f.facts.tag==="fictional_matching_individual_pair_not_flight_alone"&&f.facts.gateBefore==="12"&&f.facts.gateAfter==="18"&&f.facts.seat==="window");
check("world_guards",ss[6].successRu.includes("Единственный талон")&&ss[8].pedagogicalDelivery.action.includes("не свежая проба")&&ss[11].pedagogicalDelivery.action.includes("недостаточен")&&ss[4].successRu.includes("сумка Саши остаётся дома"));
check("screen_contracts",new Set(f.screens.map(s=>s.id)).size===f.screens.length&&ss.every(t=>f.screens.some(s=>s.situation===t.id))&&f.screens.every(s=>s.credit==="none"&&s.wrong===s.id&&s.help===s.id&&s.unavailable===s.id&&s.resume==="FIRST_UNCOMMITTED")&&f.reviews.length===12&&f.reviews.every(x=>x.readOnly));
check("commit_contracts",eq(f.commits.map(x=>x.key),rr.map(x=>x.result.key))&&f.commits.every(cm=>f.screens.find(s=>s.id===cm.screen)?.valid==="COMMIT:"+cm.key));
const first=ss.map(t=>f.screens.find(x=>x.situation===t.id).id), initial={idx:0,at:first[0],support:false};
const evs=["valid","wrong","help","unavailable","back","resume"];
function move(x,ev){let y={...x};if(x.at==="CH03")return y;let rv=f.reviews.find(q=>q.id===x.at);if(rv){if(["valid","back","resume"].includes(ev)){y.at=rv.returnTo;y.support=false}return y}let s=f.screens.find(q=>q.id===x.at);if(!s)throw Error("unknown");if(s.situation!==ss[x.idx].id)throw Error("cross situation");if(ev==="resume"){y.at=first[x.idx];y.support=false}else if(ev==="help"||ev==="unavailable"){y.support=true}else if(ev==="back"){y.at=s.back;y.support=false}else if(ev==="valid"){if(s.valid.startsWith("COMMIT:")){const cm=f.commits[x.idx], facts=new Set([...f.entry.requires,...f.commits.slice(0,x.idx).map(q=>q.key)]);if(cm.screen!==s.id||s.valid!=="COMMIT:"+cm.key||!rr[x.idx].requires.every(k=>facts.has(k)))throw Error("invalid commit");y.idx++;y.at=cm.next;y.support=false}else y.at=s.valid}return y}
const key=JSON.stringify, seen=new Map([[key(initial),initial]]), edges=[];for(const x of seen.values()){if(x.at==="CH03")continue;for(let ev of evs){let y=move(x,ev);if(y.idx<x.idx||y.idx>x.idx+1||ev!=="valid"&&x.idx!==y.idx||y.at==="CH03"&&y.idx!==12)throw Error("early or duplicate commit");edges.push([key(x),key(y),ev]);seen.set(key(y),y)}}
let reachable=new Set([...seen].filter(([k,x])=>x.at==="CH03").map(([k])=>k));let changed=true;while(changed){changed=false;for(let [x,y] of edges)if(reachable.has(y)&&!reachable.has(x)){reachable.add(x);changed=true}}
check("all_states_exit",reachable.size===seen.size);
check("all_screen_events",f.screens.every(s=>evs.every(ev=>edges.some(([a,b,e])=>JSON.parse(a).at===s.id&&e===ev))));
let routes=0;for(let profile of f.profiles)for(let audio of [true,false])for(let mic of [true,false])for(let repair of [true,false]){let x={...initial};let count=0;while(x.at!=="CH03"){if(++count>100)throw Error("route loop");if(repair){x=move(x,"wrong");if(x.at===first[x.idx]){x=move(x,"back");x=move(x,"resume")}x=move(x,"help")}if(!audio||!mic)x=move(x,"unavailable");x=move(x,"valid")}if(x.idx!==12)throw Error("route not complete");routes++}
check("24_symbolic_routes",routes===24);
return {checks,screens:f.screens.length,screenEvents:f.screens.length*evs.length,reviews:f.reviews.length,reachableStates:seen.size,transitionInstances:edges.length,routes,localAccepted:true,stageAccepted:false};
}
function negative(ch,args){const m=[["missing_grammar",x=>x.episodes[0].grammar.pop()],["premature_credit",x=>x.episodes[0].steps[0].credit="S"],["wrong_gate",x=>x.localFlow.facts.gateAfter="12"],["wrong_bag",x=>x.localFlow.facts.handbag=x.localFlow.facts.checkedSuitcase],["early_exit",x=>x.localFlow.screens[0].valid="CH03"],["wrong_commit",x=>x.localFlow.screens[0].valid="COMMIT:arrivalBag"],["unavailable_commits",x=>x.localFlow.screens[0].unavailable="CH03"],["wrong_review_return",x=>x.localFlow.reviews[0].returnTo="CH03"],["changed_turn",x=>x.episodes[0].steps[0].turns[0].text="I need a taxi."],["changed_gates",x=>x.assessment.gates.pop()],["show_second_card_early",x=>x.episodes[0].steps[2].pedagogicalDelivery.action="Сначала обе карточки."]];return m.map(([name,mut])=>{let x=JSON.parse(JSON.stringify(ch));mut(x);try{verify(x,...args)}catch(e){return {name,rejectedBy:e.message}}throw Error("accepted mutation "+name)})}
const baseline={
  "episodes": [
    {
      "steps": [
        {
          "turns": [
            {
              "index": 0,
              "mode": "S",
              "text": "I need my passport.",
              "visibility": "author_model_or_expected_hidden"
            }
          ]
        },
        {
          "turns": [
            {
              "index": 0,
              "mode": "S",
              "text": "I have my phone.",
              "visibility": "author_model_or_expected_hidden"
            }
          ]
        },
        {
          "turns": [
            {
              "index": 0,
              "mode": "L",
              "text": "Two keys.",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 1,
              "mode": "A",
              "text": "2 keys",
              "visibility": "author_model_or_expected_hidden"
            },
            {
              "index": 2,
              "mode": "S",
              "text": "These are three bags.",
              "visibility": "author_model_or_expected_hidden"
            }
          ]
        },
        {
          "turns": [
            {
              "index": 0,
              "mode": "S",
              "text": "Where is my phone?",
              "visibility": "author_model_or_expected_hidden"
            },
            {
              "index": 1,
              "mode": "L",
              "text": "Your phone is in your bag.",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 2,
              "mode": "A",
              "text": "phone in bag",
              "visibility": "author_model_or_expected_hidden"
            }
          ]
        },
        {
          "turns": [
            {
              "index": 0,
              "mode": "L",
              "text": "Open your bag.",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 1,
              "mode": "A",
              "text": "open bag",
              "visibility": "author_model_or_expected_hidden"
            }
          ]
        }
      ]
    },
    {
      "steps": [
        {
          "turns": [
            {
              "index": 0,
              "mode": "R",
              "text": "Check-in. Security. Passport control.",
              "visibility": "visible_supported_input"
            },
            {
              "index": 1,
              "mode": "A",
              "text": "check-in",
              "visibility": "author_model_or_expected_hidden"
            }
          ]
        },
        {
          "turns": [
            {
              "index": 0,
              "mode": "L",
              "text": "What's your name?",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 1,
              "mode": "S",
              "text": "My name is {{profile.ticketName}}.",
              "visibility": "author_model_or_expected_hidden"
            },
            {
              "index": 2,
              "mode": "L",
              "text": "Can I have your passport?",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 3,
              "mode": "A",
              "text": "passport",
              "visibility": "author_model_or_expected_hidden"
            },
            {
              "index": 4,
              "mode": "S",
              "text": "Here you are.",
              "visibility": "author_model_or_expected_hidden"
            }
          ]
        },
        {
          "turns": [
            {
              "index": 0,
              "mode": "S",
              "text": "Can I have a window seat?",
              "visibility": "author_model_or_expected_hidden"
            },
            {
              "index": 1,
              "mode": "L",
              "text": "Yes.",
              "visibility": "audio_only_until_support"
            }
          ]
        }
      ]
    },
    {
      "steps": [
        {
          "turns": [
            {
              "index": 0,
              "mode": "R",
              "text": "Flight number: AB17.",
              "visibility": "visible_supported_input"
            },
            {
              "index": 1,
              "mode": "S",
              "text": "Where is the gate?",
              "visibility": "author_model_or_expected_hidden"
            },
            {
              "index": 2,
              "mode": "L",
              "text": "Gate twelve.",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 3,
              "mode": "A",
              "text": "AB17; 12",
              "visibility": "author_model_or_expected_hidden"
            }
          ]
        },
        {
          "turns": [
            {
              "index": 0,
              "mode": "R",
              "text": "Gate 12.",
              "visibility": "visible_supported_input"
            },
            {
              "index": 1,
              "mode": "L",
              "text": "Gate eighteen.",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 2,
              "mode": "S",
              "text": "Can you repeat that, please?",
              "visibility": "author_model_or_expected_hidden"
            },
            {
              "index": 3,
              "mode": "L",
              "text": "Gate eighteen.",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 4,
              "mode": "A",
              "text": "12 to 18",
              "visibility": "author_model_or_expected_hidden"
            }
          ]
        }
      ]
    },
    {
      "steps": [
        {
          "turns": [
            {
              "index": 0,
              "mode": "S",
              "text": "Can I have some water?",
              "visibility": "author_model_or_expected_hidden"
            },
            {
              "index": 1,
              "mode": "L",
              "text": "Wait here, please.",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 2,
              "mode": "A",
              "text": "wait",
              "visibility": "author_model_or_expected_hidden"
            }
          ]
        },
        {
          "turns": [
            {
              "index": 0,
              "mode": "R",
              "text": "Baggage claim. Exit.",
              "visibility": "visible_supported_input"
            },
            {
              "index": 1,
              "mode": "A",
              "text": "baggage claim",
              "visibility": "author_model_or_expected_hidden"
            },
            {
              "index": 2,
              "mode": "L",
              "text": "A red suitcase.",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 3,
              "mode": "A",
              "text": "red suitcase",
              "visibility": "author_model_or_expected_hidden"
            }
          ]
        }
      ]
    }
  ]
};
const d=read('08_SCENARIO_CH01_CH08.json'), c=d.chapters[1];
const args=[read('07_STORY_INTEGRATION.json').chapters[2],d.chapters[0],d.chapters[2],read('08_CH00_SCENARIO.json'),[0,1,2].map(i=>read('07_LEARNING_CH0'+i+'.json')),read('08_CAMPAIGN_NARRATIVE.json').chapters.find(x=>x.id==='CH02'),baseline,read('05_SCENE_REFINEMENTS.json')];
console.log(JSON.stringify({...verify(c,...args),negative:negative(c,args)},null,2));
