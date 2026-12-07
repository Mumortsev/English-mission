// CH01 local author scenario acceptance; valid/wrong are symbolic, not production evaluation.
import fs from 'node:fs';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
function validate(ch,source,learn0,learn1,pro,nar,following,original){
 const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y), checks=[], check=(name,v)=>{if(!v)throw Error(name);checks.push(name)};
 const ss=ch.episodes.flatMap(e=>e.steps), rr=source.episodes.flatMap(e=>e.steps), f=ch.localFlow;
 const placement=a=>a.map(x=>({id:x.id,activation:x.activation,channels:x.channels,entry:x.entry}));
 check("2_episode_boundaries",ch.episodes.length===2&&eq(ch.episodes.map(e=>[e.id,e.entryState,e.exitState,e.carry,e.role,e.location]),source.episodes.map(e=>[e.id,e.entryState,e.exitState,e.carry,e.actorRole,e.location])));
 check("4_source_situations",ss.length===4&&ss.every((t,i)=>{let r=rr[i];return t.id===r.id&&eq(t.source.requires,r.requires)&&eq(t.source.result,r.result)&&eq(t.source.criticalSlots,r.learningSource.criticalSlots)&&eq(t.source.skillIds,r.learningSource.skillIds)&&eq(t.source.branchPolicy,r.branches)&&t.source.referencePath===r.referencePath&&t.source.rehearsalId==="07/SCENE/"+r.id}));
 check("9_grammar_exact",ch.episodes.flatMap(e=>e.grammar).length===9&&ch.episodes.every((e,i)=>eq(e.grammar,placement(source.episodes[i].learning.grammar)))&&eq(ch.episodes.flatMap(e=>e.grammar.map(x=>x.id)).sort(),learn1.grammar.map(x=>x.target).sort()));
 check("36_lexical_exact",ch.episodes.flatMap(e=>e.lexical).length===36&&ch.episodes.every((e,i)=>eq(e.lexical,placement(source.episodes[i].learning.lexical)))&&eq(ch.episodes.flatMap(e=>e.lexical.map(x=>x.id)).sort(),learn1.vocabulary.map(x=>x.target).sort()));
 check("5_assessment_anchors_and_phonology",eq(ch.assessment,source.assessment)&&ch.assessment.anchors.length===5&&ch.assessment.anchors.every(a=>!a.storyRequired)&&eq(ch.assessment.phonology,["P-TEEN-TENS"]));
 check("reference_and_dependencies",ss.every(t=>{let ref=learn1.rehearsal.find(x=>x.id===t.source.rehearsalId);return ref&&t.pedagogicalDelivery.g.every(g=>ref.referenceMicroIds.includes(g))&&t.pedagogicalDelivery.l.every(l=>[...learn0.vocabulary,...learn1.vocabulary].some(v=>v.target===l)||ref.referenceLexicalKeys.includes(l))})&&learn1.grammar.every(g=>g.requiresAll.every(x=>[...learn0.grammar,...learn1.grammar].some(q=>q.target===x))));
 check("unchanged_turns_and_delivery_ids",ss.every((t,i)=>{let o=original.episodes.flatMap(e=>e.steps)[i];return eq(t.turns,o.turns)&&eq(t.source,o.source)&&eq(t.pedagogicalDelivery.g,o.pedagogicalDelivery.g)&&eq(t.pedagogicalDelivery.l,o.pedagogicalDelivery.l)}));
 check("visible_hidden_no_credit",ss.every(t=>t.credit==="none"&&t.pedagogicalDelivery.credit==="none"&&t.turns.every(x=>["A","C","S","W"].includes(x.mode)?x.visibility==="author_model_or_expected_hidden":x.mode==="L"?x.visibility==="audio_only_until_support":x.visibility==="visible_supported_input")));
 check("narrative_synced",ch.endingRu===nar.endingRu&&ch.openingRu===nar.openingRu&&ch.bridgeRu===nar.bridgeRu&&ch.episodes.every((e,i)=>e.openingRu===nar.episodes[i].openingRu&&e.endingRu===nar.episodes[i].endingRu));
 check("chapter_boundaries",pro.exit.next===ch.id&&ch.entryState===source.entryState&&ch.next===following.id&&ch.exitState===following.entryState&&f.entry.requires.every(k=>pro.exit.persist.includes(k))&&following.episodes[0].steps[0].source.requires.every(k=>f.exit.requires.includes(k)));
 check("6_screens_exact",f.screens.length===6&&new Set(f.screens.map(x=>x.id)).size===6&&eq(f.screens.map(x=>x.situation),[ss[0].id,ss[0].id,ss[1].id,ss[1].id,ss[2].id,ss[3].id])&&f.screens.every(x=>x.credit==="none"));
 check("4_commits_exact",eq(f.commits.map(x=>x.key),rr.map(x=>x.result.key))&&eq(f.commits.map(x=>x.screen),[f.screens[1].id,f.screens[3].id,f.screens[4].id,f.screens[5].id])&&f.commits[0].value.phone==="702"&&f.commits[1].value.phone==="702"&&f.commits[1].value.rehearsal==="308"&&f.commits[2].value.number===7&&f.commits[3].value.number===14);
 check("support_and_exit_guard",f.exit.storyCompletionIsMastery===false&&f.screens.every(x=>x.wrong===x.id&&x.help===x.id&&x.unavailable===x.id&&x.resume==="FIRST_UNCOMMITTED")&&f.exit.requires.length===7&&f.exit.next==="CH02");
 check("3_profiles_and_channels",Object.keys(f.profiles).length===3&&f.audio.includes("без L")&&f.audio.includes("без S/I-oral")&&f.assessment.includes("не свежая проба"));
 const first=[f.screens[0].id,f.screens[2].id,f.screens[4].id,f.screens[5].id,"CH02"];
 const stateKey=x=>JSON.stringify(x), init={idx:0,at:first[0],support:false};
 const events=["valid","wrong","help","unavailable","back","resume"];
 function step(x,ev){const y={...x}; if(x.at==="CH02")return y;
  const rev=f.reviews.find(q=>q.id===x.at); if(rev){if(["valid","back","resume"].includes(ev)){y.at=rev.returnTo;y.support=false}return y}
  const sc=f.screens.find(q=>q.id===x.at); if(!sc)throw Error("unknown screen");
  if(ev==="resume"){y.at=first[x.idx];y.support=false;return y}
  if(ev==="wrong")return y;
  if(ev==="help"||ev==="unavailable"){y.support=true;return y}
  if(ev==="back"){y.at=sc.back;y.support=false;return y}
  if(ev==="valid"){if(sc.valid.startsWith("COMMIT:")){const cm=f.commits[x.idx];if(!cm||cm.screen!==sc.id||sc.valid!=="COMMIT:"+cm.key)throw Error("wrong commit");y.idx++;y.at=cm.next;y.support=false}else{y.at=sc.valid}return y}
  throw Error("event");
 }
 const seen=new Map([[stateKey(init),init]]), edges=[];for(const x of seen.values()){if(x.at==="CH02")continue;for(const e of events){let y=step(x,e);if(y.idx<x.idx||y.idx>x.idx+1||e!=="valid"&&x.idx!==y.idx)throw Error("commit invariant");if(y.at==="CH02"&&y.idx!==4)throw Error("early exit");edges.push([stateKey(x),stateKey(y),e]);seen.set(stateKey(y),y)}}
 const reachable=new Set([...seen].filter(([k,x])=>x.at==="CH02").map(([k])=>k));let changed=true;while(changed){changed=false;for(const [a,b] of edges)if(reachable.has(b)&&!reachable.has(a)){reachable.add(a);changed=true}}
 check("all_states_can_exit",reachable.size===seen.size);
 check("all_screen_events_covered",f.screens.every(sc=>events.every(e=>edges.some(([a,b,ev])=>JSON.parse(a).at===sc.id&&ev===e))));
 let routes=0;for(const profile of Object.keys(f.profiles))for(const audio of [true,false])for(const mic of [true,false])for(const strategy of ["direct","repair_resume"]){let x={...init};let count=0;while(x.at!=="CH02"){if(++count>12)throw Error("route loop");if(strategy==="repair_resume"&&x.at===first[x.idx]){x=step(x,"wrong");x=step(x,"back");x=step(x,"resume");x=step(x,"help")}if(!audio||!mic)x=step(x,"unavailable");x=step(x,"valid")}if(x.idx!==4)throw Error("route incomplete");routes++}
 check("24_profile_audio_mic_routes",routes===24);
 return {checks,screenEvents:6*events.length,reviewBranches:f.reviews.length,reachableStates:seen.size,transitionInstances:edges.length,routes,localAccepted:true,stageAccepted:false};
}
function mutations(ch,args){const cases=[["missing_grammar",x=>x.episodes[0].grammar.pop()],["premature_credit",x=>x.episodes[0].steps[0].credit="W"],["wrong_contact",x=>x.localFlow.commits[1].value.phone="308"],["wrong_advance",x=>x.localFlow.screens[0].valid="CH02"],["wrong_exit",x=>x.localFlow.exit.storyCompletionIsMastery=true],["unavailable_commits",x=>x.localFlow.screens[2].unavailable="COMMIT:contact"],["changed_slot",x=>x.episodes[0].steps[0].source.criticalSlots.pop()],["wrong_review_return",x=>x.localFlow.reviews[0].returnTo="CH02"]];return cases.map(([name,mut])=>{const x=JSON.parse(JSON.stringify(ch));mut(x);try{validate(x,...args)}catch(e){return {name,rejectedBy:e.message}}throw Error("mutation accepted: "+name)})}
const baseline={
  "episodes": [
    {
      "steps": [
        {
          "turns": [
            {
              "index": 0,
              "mode": "R",
              "text": "Name.",
              "visibility": "visible_supported_input"
            },
            {
              "index": 1,
              "mode": "H",
              "text": "Phone number.",
              "visibility": "visible_supported_input"
            },
            {
              "index": 2,
              "mode": "C",
              "text": "{{profile.ticketName}}; 702",
              "visibility": "author_model_or_expected_hidden"
            }
          ],
          "source": {
            "requires": [
              "bagOwners",
              "ticket",
              "bagStart"
            ],
            "result": {
              "key": "profile",
              "value": "Профиль сохранён",
              "observedSlots": [
                "name",
                "phone",
                "field"
              ]
            },
            "skillIds": [
              "C003",
              "C008"
            ],
            "criticalSlots": [
              "name",
              "phone",
              "field"
            ],
            "referencePath": "S-DIG-01",
            "rehearsalId": "07/SCENE/S-DIG-01",
            "branchPolicy": {
              "correct": "commit_observed_world_result",
              "incorrect": "keep_previous_state_offer_specific_repair",
              "supported": "commit_only_after_supported_action_or_npc_resolution_no_credit",
              "unavailable": "offer_supported_text_visual_or_npc_resolution_no_channel_credit"
            }
          },
          "pedagogicalDelivery": {
            "g": [
              "F03.labels"
            ],
            "l": [
              "L-P01-001",
              "L-K01-003"
            ]
          }
        },
        {
          "turns": [
            {
              "index": 0,
              "mode": "L",
              "text": "Seven, zero, two.",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 1,
              "mode": "A",
              "text": "702",
              "visibility": "author_model_or_expected_hidden"
            },
            {
              "index": 2,
              "mode": "S",
              "text": "Three, zero, eight.",
              "visibility": "author_model_or_expected_hidden"
            }
          ],
          "source": {
            "requires": [
              "profile"
            ],
            "result": {
              "key": "contact",
              "value": "Контакт проверен",
              "observedSlots": [
                "phone_digits"
              ]
            },
            "skillIds": [
              "C008"
            ],
            "criticalSlots": [
              "phone_digits"
            ],
            "referencePath": "S-DIG-02",
            "rehearsalId": "07/SCENE/S-DIG-02",
            "branchPolicy": {
              "correct": "commit_observed_world_result",
              "incorrect": "keep_previous_state_offer_specific_repair",
              "supported": "commit_only_after_supported_action_or_npc_resolution_no_credit",
              "unavailable": "offer_supported_text_visual_or_npc_resolution_no_channel_credit"
            }
          },
          "pedagogicalDelivery": {
            "g": [
              "F05.digits",
              "F07.phone"
            ],
            "l": [
              "L-P10-001",
              "L-P10-003",
              "L-P10-004",
              "L-P10-008",
              "L-P10-009"
            ]
          }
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
              "text": "Seven.",
              "visibility": "author_model_or_expected_hidden"
            },
            {
              "index": 1,
              "mode": "A",
              "text": "7",
              "visibility": "author_model_or_expected_hidden"
            }
          ],
          "source": {
            "requires": [
              "contact",
              "profile",
              "ticket"
            ],
            "result": {
              "key": "travelNumbers",
              "value": "Числовые данные внесены в план",
              "observedSlots": [
                "number"
              ]
            },
            "skillIds": [
              "C007"
            ],
            "criticalSlots": [
              "number"
            ],
            "referencePath": "S-TIM-01",
            "rehearsalId": "07/SCENE/S-TIM-01",
            "branchPolicy": {
              "correct": "commit_observed_world_result",
              "incorrect": "keep_previous_state_offer_specific_repair",
              "supported": "commit_only_after_supported_action_or_npc_resolution_no_credit",
              "unavailable": "offer_supported_text_visual_or_npc_resolution_no_channel_credit"
            }
          },
          "pedagogicalDelivery": {
            "g": [
              "F05.digits",
              "F05.teens",
              "F05.say"
            ],
            "l": [
              "L-P10-008",
              "L-P11-002",
              "L-P11-003",
              "L-P11-008"
            ]
          }
        },
        {
          "turns": [
            {
              "index": 0,
              "mode": "L",
              "text": "Fourteen.",
              "visibility": "audio_only_until_support"
            },
            {
              "index": 1,
              "mode": "A",
              "text": "14",
              "visibility": "author_model_or_expected_hidden"
            }
          ],
          "source": {
            "requires": [
              "travelNumbers"
            ],
            "result": {
              "key": "numbersChecked",
              "value": "Числа поездки сверены",
              "observedSlots": [
                "number"
              ]
            },
            "skillIds": [
              "C008"
            ],
            "criticalSlots": [
              "number"
            ],
            "referencePath": "S-TIM-02",
            "rehearsalId": "07/SCENE/S-TIM-02",
            "branchPolicy": {
              "correct": "commit_observed_world_result",
              "incorrect": "keep_previous_state_offer_specific_repair",
              "supported": "commit_only_after_supported_action_or_npc_resolution_no_credit",
              "unavailable": "offer_supported_text_visual_or_npc_resolution_no_channel_credit"
            }
          },
          "pedagogicalDelivery": {
            "g": [
              "F05.digits",
              "F05.teens",
              "F06.tens"
            ],
            "l": [
              "L-P11-004",
              "L-P12-002"
            ]
          }
        }
      ]
    }
  ]
};
const d=read('08_SCENARIO_CH01_CH08.json'), c=d.chapters[0];
const args=[read('07_STORY_INTEGRATION.json').chapters[1],read('07_LEARNING_CH00.json'),read('07_LEARNING_CH01.json'),read('08_CH00_SCENARIO.json'),read('08_CAMPAIGN_NARRATIVE.json').chapters.find(x=>x.id==='CH01'),d.chapters[1],baseline];
console.log(JSON.stringify({...validate(c,...args),negative:mutations(c,args)},null,2));
