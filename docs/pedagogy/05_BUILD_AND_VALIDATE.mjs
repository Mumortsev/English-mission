import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const situationFiles = ['01', '02', '03', '04'].map(part => '04_PATH_CONTRACTS_' + part + '.json');
const probeFile = '04_OUTCOME_AND_SKILL_PROBES_V2.json';
const evidenceFile = '04_EVIDENCE_MATRIX_V2.json';
const componentFile = '04_COMPONENT_CONTRACT_V2.json';
const outcomeFile = '01_OUTCOME_CONTRACT.json';
const grammarFiles = ['02_MICROSKILLS_R_A1.json', '02_MICROSKILLS_A2_B1.json'];
const lexicalFile = '03_LEXICAL_MAP.json';
const reviewFile = '05_ORAL_PATH_REVIEW.tsv';
const refinementFile = '05_SCENE_REFINEMENTS.json';
const phonologyFile = '05_PHONOLOGY_MAP.json';
const sourceFiles = [
  ...situationFiles, probeFile, evidenceFile, componentFile, outcomeFile,
  ...grammarFiles, lexicalFile, '03_PRONUNCIATION_CANDIDATES.json',
  '03_VERB_FORM_PRONUNCIATION.json', reviewFile, refinementFile, phonologyFile,
];

const bandOrder = ['R', 'A1', 'A2', 'B1'];
const oralModalities = ['L', 'S', 'I-oral', 'P'];
const naturalRepeat = 'H1_natural_repeat_not_first_pass';
const obscured = 'obscured_no_evidence';
const readouts = {
  'S-TAX-02': [0], 'S-DIG-02': [2], 'S-TIM-01': [0],
  A103: [6, 7, 8], A201: [1], A210: [1], C008: [2, 3],
};
const adaptations = {
  'S-SOC-08': [2], 'S-DIG-08': [2], 'S-TIM-08': [2],
  A201: [3], 'A203/B': [6], A211: [1], B101: [3],
};
const narrowSkillReferences = {
  'C001/greeting/C001': [0, 1],
  'C001/farewell/C001': [3],
  'C001/farewell/R03': [3],
};

function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}

function indexById(rows, label, key = 'id') {
  const index = new Map(rows.map(row => [row[key], row]));
  requireThat(!index.has(undefined) && index.size === rows.length, 'Duplicate or missing ID in ' + label);
  return index;
}

function sameValues(left, right) {
  return left.length === right.length && left.every((value, i) => value === right[i]);
}

function parseReview(text) {
  const rows = text.split(/\r?\n/).filter(line => line && !line.startsWith('#')).map(line => {
    const [id, listening, interaction, extra] = line.split('\t');
    requireThat(id && listening && interaction && extra === undefined, 'Invalid review row: ' + line);
    return {
      id,
      listening: listening === '-' ? [] : listening.split(','),
      interaction: interaction === '-' ? [] : interaction.split(','),
    };
  });
  return indexById(rows, reviewFile);
}

function validateRefinements(refinements, pathById) {
  for (const [id, entry] of refinements) {
    const path = pathById.get(id);
    requireThat(path && entry.reason && sameValues(Object.keys(entry.variants), ['A', 'B']),
      'Invalid scene refinement: ' + id);
    const observations = indexById(entry.observations ?? [], id + ' supplemental observations');
    for (const variant of path.variants) {
      const card = entry.variants[variant.id];
      requireThat(card.initialCardRu?.trim(), 'Missing revised role card: ' + id);
      if (card.laterCard) {
        const { beforeTurn, modality, textRu } = card.laterCard;
        requireThat(['S', 'W'].includes(modality) && variant.turns[beforeTurn]?.mode === modality && textRu?.trim(),
          'Invalid production-card timing: ' + id);
      }
      for (const observation of observations.values()) {
        const cue = variant.turns[observation.afterTurn];
        requireThat(cue?.mode === 'L' && observation.beforeTurn === cue.index + 1
          && variant.turns[observation.beforeTurn] && observation.answerVisibility === 'hidden'
          && observation.evidenceModality === 'L' && observation.promptRu?.trim()
          && observation.criticalSlots.length
          && observation.criticalSlots.every(slot => cue.criticalSlots.includes(slot))
          && observation.answerByVariant[variant.id]?.trim(),
        'Invalid supplemental listening observation: ' + id + '/' + observation.id);
      }
    }
  }
}

function validatePhonology(phonology, pathById, lexical, grammar, pronunciation) {
  const targets = indexById(phonology.targets, phonologyFile);
  const anchors = new Map();
  for (const target of targets.values()) {
    const rank = bandOrder.indexOf(target.band);
    const forms = new Set(target.examples.map(example => example.form));
    requireThat(rank >= 0 && target.focusRu && target.practiceRu && target.transferRu && target.anchors.length,
      'Incomplete pronunciation target: ' + target.id);
    for (const example of target.examples) {
      const entry = lexical.get(example.lexicalId);
      const wordForms = entry ? [entry.expression, ...entry.forms] : [];
      requireThat(entry && pronunciation.has(entry.id) && bandOrder.indexOf(entry.band) <= rank
        && wordForms.some(form => form.toLowerCase() === example.form.toLowerCase()) && example.cue?.trim(),
      'Unknown or later pronunciation example: ' + target.id + '/' + example.form);
    }
    requireThat(target.minimalPairs.every(pair => pair.length === 2 && pair[0] !== pair[1]
      && pair.every(form => forms.has(form))), 'Unbound minimal pair: ' + target.id);
    for (const id of target.microIds ?? []) {
      requireThat(grammar.has(id) && bandOrder.indexOf(grammar.get(id).band) <= rank,
        'Unknown or later pronunciation prerequisite: ' + target.id + '/' + id);
    }
    const lexicalIds = new Set(target.examples.map(example => example.lexicalId));
    for (const anchor of target.anchors) {
      const path = pathById.get(anchor.pathId);
      requireThat(path && bandOrder.indexOf(path.band) >= rank && anchor.variants.length,
        'Invalid pronunciation anchor: ' + target.id + '/' + anchor.pathId);
      for (const variantId of anchor.variants) {
        const turn = path.variants.find(variant => variant.id === variantId)?.turns[anchor.turn];
        requireThat(turn && ['L', 'S', 'P'].includes(turn.mode)
          && turn.lexical.some(binding => lexicalIds.has(binding.lexicalId)),
        'Pronunciation anchor has no bound example: ' + target.id + '/' + anchor.pathId + '/' + variantId);
        const key = [path.id, variantId, anchor.turn].join('/');
        if (!anchors.has(key)) anchors.set(key, []);
        requireThat(!anchors.get(key).includes(target.id), 'Duplicate pronunciation anchor: ' + key);
        anchors.get(key).push(target.id);
      }
    }
  }
  for (const pair of phonology.regionalVariants) {
    requireThat(pair.concept && pair.enUS !== pair.enGB && lexical.has(pair.enUS) && lexical.has(pair.enGB),
      'Unbound regional variant: ' + pair.concept);
  }
  return anchors;
}

function listeningTarget(entry, variant, refinement) {
  const match = /^(L[0-5]):(\d+)>(\d+|[a-z][a-z_]+)$/.exec(entry);
  requireThat(match, 'Invalid listening selector: ' + entry);
  const [, tier, input, response] = match;
  const cue = variant.turns[Number(input)];
  requireThat(cue?.mode === 'L' && ['H0', naturalRepeat].includes(cue.support),
    'Listening cue must be audible L at H0 or H1: ' + entry);
  const observed = /^\d+$/.test(response) ? variant.turns[Number(response)] : null;
  const observation = refinement?.observations?.find(item => item.id === response);
  requireThat((observed && ['A', 'S', 'W'].includes(observed.mode) && observed.index > cue.index
    && observed.support === 'H0') || (observation?.afterTurn === cue.index),
  'Listening requires a later observable response: ' + entry);
  const slots = cue.criticalSlots.filter(slot => (observed ?? observation).criticalSlots.includes(slot));
  requireThat(slots.length, 'Listening response does not observe the selected slot: ' + entry);
  return {
    tier,
    inputTurn: cue.index,
    ...(observed ? { responseTurn: observed.index } : { observationId: observation.id }),
    criticalSlots: slots,
    support: cue.support === naturalRepeat ? 'H1' : 'H0',
    firstPass: cue.support === 'H0',
  };
}

function interactionTarget(entry, variant) {
  requireThat(/^\d+(?:>\d+)+$/.test(entry), 'Invalid interaction selector: ' + entry);
  const indices = entry.split('>').map(Number);
  const turns = indices.map(index => variant.turns[index]);
  requireThat(turns.every((turn, i) => turn && ['L', 'S', 'A'].includes(turn.mode)
    && (i === 0 || turn.index > indices[i - 1]))
    && turns.some(turn => turn.mode === 'L') && turns.some(turn => turn.mode === 'S')
    && ['A', 'S'].includes(turns.at(-1).mode),
  'Interaction requires audible input and a consequential spoken turn: ' + entry);
  const masked = turns.filter(turn => turn.support === obscured);
  if (masked.length) {
    requireThat(masked.length === 1 && turns[0] === masked[0] && turns[1]?.mode === 'S'
      && turns[2]?.mode === 'L' && turns[2].support === naturalRepeat && turns.length >= 4,
    'Obscured prompt must lead to a spoken repair and an observed response: ' + entry);
  }
  return {
    turns: indices,
    criticalSlots: [...new Set(turns.flatMap(turn => turn.criticalSlots))],
    support: turns.some(turn => turn.support === naturalRepeat) ? 'H1' : 'H0',
    repairRequired: masked.length > 0,
  };
}

function speakingTarget(path, variant, turn, interaction) {
  const fixedFormula = /^(?:hi|hello|bye|goodbye|thank you|thanks|yes|no|sorry|here you are)[.!?]$/i.test(turn.text)
    || turn.grammar.targetMicroIds.some(id => /^F0[12]\./.test(id));
  const confirmation = /^(?:yes\. (?:at|on)\b|did you say\b|(?:left|right), then\b)/i.test(turn.text);
  const format = (readouts[path.id] ?? []).includes(turn.index) ? 'fact_verbalization'
    : confirmation ? 'confirmation_or_restate'
    : fixedFormula ? 'learned_formula'
    : 'original_utterance';
  let tier = interaction.some(plan => plan.turns.includes(turn.index)) ? 'S3' : 'S2';
  if ((adaptations[path.id] ?? []).includes(turn.index)
    || (adaptations[path.id + '/' + variant.id] ?? []).includes(turn.index)) tier = 'S4';
  if (path.id === 'B102' && turn.index === 0) tier = 'S5';
  return {
    tier, turn: turn.index, format, criticalSlots: turn.criticalSlots,
    training: format === 'original_utterance' ? ['S0', 'S1'] : ['S0'],
  };
}

function mapVariant(path, variant, review, refinement, phonologyAnchors) {
  requireThat(variant.turns.every((turn, i) => turn.index === i), 'Invalid turn numbering: ' + path.id);
  const listening = review.listening.map(entry => listeningTarget(entry, variant, refinement));
  const interaction = review.interaction.map(entry => interactionTarget(entry, variant));
  const speaking = variant.turns.filter(turn => turn.mode === 'S').map(turn => {
    requireThat(turn.learnerVisibility === 'hidden_expected_response' && turn.support === 'H0',
      'Speaking sample exposes its model or has support: ' + path.id + '/' + turn.index);
    return speakingTarget(path, variant, turn, interaction);
  });
  const pronunciation = variant.turns.filter(turn => turn.mode === 'P').map(turn => {
    const key = [path.id, variant.id, turn.index].join('/');
    const targetIds = phonologyAnchors.get(key);
    requireThat(targetIds?.length && turn.learnerVisibility === 'sample_card_only',
      'Missing pronunciation-only target: ' + key);
    return { turn: turn.index, targetIds, criticalSlots: turn.criticalSlots, rating: 'blind_intelligibility' };
  });
  const usedListening = new Set(listening.map(plan => plan.inputTurn));
  const instructionalAudioTurns = variant.turns.filter(turn => turn.mode === 'L'
    && turn.support !== obscured && !usedListening.has(turn.index)).map(turn => turn.index);
  return {
    id: variant.id, listening, speaking, interaction, pronunciation,
    instructionalAudioTurns,
    obscuredInputTurns: variant.turns.filter(turn => turn.support === obscured).map(turn => turn.index),
    explicitSupportTurns: variant.turns.filter(turn => turn.support === 'H4').map(turn => turn.index),
  };
}

function modalities(variant) {
  return [
    ...(variant.listening.length ? ['L'] : []),
    ...(variant.speaking.length ? ['S'] : []),
    ...(variant.interaction.length ? ['I-oral'] : []),
    ...(variant.pronunciation.length ? ['P'] : []),
  ];
}

function mapPath(path, review, refinement, phonologyAnchors, source) {
  requireThat(sameValues(path.variants.map(variant => variant.id), ['A', 'B']),
    'Expected two named reference variants: ' + path.id);
  if (path.variants.some(variant => variant.turns.some(turn => turn.support === obscured))) {
    requireThat(refinement, 'Repair requires a role card without the suggested move: ' + path.id);
  }
  const variants = path.variants.map(variant => {
    try {
      return mapVariant(path, variant, review, refinement, phonologyAnchors);
    } catch (error) {
      throw new Error(path.id + '/' + variant.id + ': ' + error.message);
    }
  });
  const [a, b] = path.variants;
  const changedSlots = path.criticalSlots.filter(slot => a.scenarioTruth[slot] !== b.scenarioTruth[slot]);
  const changedOralTurns = a.turns.filter(turn => ['L', 'S', 'P'].includes(turn.mode)
    && turn.text !== b.turns[turn.index]?.text).map(turn => turn.index);
  const required = path.requiredModalities?.filter(mode => oralModalities.includes(mode));
  if (required) {
    requireThat(variants.every(variant => required.every(mode => modalities(variant).includes(mode))),
      'Required oral outcome modality has no planned observation: ' + path.id);
  }
  return {
    id: path.id, band: path.band, title: path.title, criticalSlots: path.criticalSlots,
    ...(source?.skillIds ? { skillIds: source.skillIds } : {}),
    ...(required ? { scope: path.scope, requiredModalities: path.requiredModalities } : {}),
    ...(refinement ? { sceneRefinement: path.id } : {}),
    modalities: oralModalities.filter(mode => variants.some(variant => modalities(variant).includes(mode))),
    variants,
    variantDifferences: { criticalSlots: changedSlots, oralTurns: changedOralTurns },
  };
}

function mapSkill(skill, pathPlans) {
  const components = skill.components.map(component => ({
    slot: component.slot,
    evidencePaths: component.evidencePaths.map(reference => {
      const path = pathPlans.get(reference.pathId);
      requireThat(path?.criticalSlots.includes(reference.slot), 'Unknown skill evidence slot: ' + skill.id);
      const allowedTurns = narrowSkillReferences[[skill.id, component.slot, path.id].join('/')];
      const allowed = index => !allowedTurns || allowedTurns.includes(index);
      const inSlot = plan => plan.criticalSlots.includes(reference.slot);
      return {
        ...reference,
        variants: path.variants.map(variant => ({
          id: variant.id,
          listeningInputs: variant.listening.filter(plan => inSlot(plan) && allowed(plan.inputTurn))
            .map(plan => plan.inputTurn),
          speakingTurns: variant.speaking.filter(plan => inSlot(plan) && allowed(plan.turn)).map(plan => plan.turn),
          interactionPlans: variant.interaction.flatMap((plan, i) => inSlot(plan) && plan.turns.every(allowed) ? [i] : []),
          pronunciationTurns: variant.pronunciation.filter(plan => inSlot(plan) && allowed(plan.turn))
            .map(plan => plan.turn),
        })),
      };
    }),
  }));
  return { id: skill.id, band: skill.band, title: skill.title, priorSkills: skill.priorSkills, components };
}

function compile(inputs) {
  const load = name => JSON.parse(inputs[name]);
  const sourceSituations = situationFiles.flatMap(file => load(file).paths);
  const sourceProbes = load(probeFile).paths;
  const pathById = indexById([...sourceSituations, ...sourceProbes], 'stage 04 paths');
  const evidence = load(evidenceFile);
  const component = load(componentFile);
  const outcome = indexById(load(outcomeFile).outcomes, 'stage 01 outcomes');
  const skills = indexById(evidence.skills, 'stage 04 skill evidence');
  const tasks = indexById(component.tasks, 'stage 04 situations');
  const review = parseReview(inputs[reviewFile]);
  const lexical = indexById(load(lexicalFile).entries, 'stage 03 lexicon');
  const grammar = indexById(grammarFiles.flatMap(file => load(file).micros), 'stage 02 micro-skills');
  const pronunciation = indexById(load('03_PRONUNCIATION_CANDIDATES.json').rows, 'stage 03 pronunciation candidates');
  const phonology = load(phonologyFile);
  const refinements = indexById(load(refinementFile).paths, refinementFile, 'pathId');
  requireThat(skills.size === 53 && component.skills.length === skills.size
    && component.skills.every(skill => skills.has(skill.id)), 'Missing stage 04 communicative skills');
  requireThat(sourceSituations.length === 128 && tasks.size === 128 && sourceSituations.every(path => tasks.has(path.id)),
    'Missing stage 04 situations');
  requireThat(outcome.size === 34 && sourceProbes.length === 43
    && [...outcome.keys()].every(id => pathById.get(id)?.kind === 'outcome'), 'Missing stage 01 outcomes or stage 04 probes');
  requireThat(review.size === pathById.size && [...pathById.keys()].every(id => review.has(id)),
    'Missing or extraneous oral path review');
  for (const [id, target] of outcome) {
    const path = pathById.get(id);
    requireThat(sameValues(path.requiredModalities, target.modalities) && sameValues(path.criticalSlots, target.criticalSlots),
      'Outcome contract changed: ' + id);
  }
  validateRefinements(refinements, pathById);
  const phonologyAnchors = validatePhonology(phonology, pathById, lexical, grammar, pronunciation);
  const pathPlans = new Map([...pathById].map(([id, path]) =>
    [id, mapPath(path, review.get(id), refinements.get(id), phonologyAnchors, tasks.get(id))]));
  const exitById = indexById(evidence.exits, 'stage 04 EXIT');
  for (const exitId of ['EXIT-TAXI', 'EXIT-HOTEL', 'EXIT-FOOD', 'EXIT-CITY', 'EXIT-PHARMACY']) {
    const exit = exitById.get(exitId);
    const target = exit && outcome.get(exit.outcomeId);
    requireThat(exit && target?.exit === exitId && exit.pathId === target.id
      && sameValues(exit.criticalSlots, target.criticalSlots) && sameValues(exit.requiredModalities, target.modalities)
      && sameValues(exit.variantIds, ['A', 'B']), 'EXIT contract changed: ' + exitId);
  }
  requireThat(exitById.size === 5 && exitById.get('EXIT-TAXI').criticalSlots.includes('payment'),
    'Taxi payment or EXIT coverage is missing');
  const result = {
    version: '2.0',
    status: 'author_design_observations_only',
    evidencePolicy: {
      assessmentReady: false,
      exactTurnDependencies: 'Use each referenced stage 04 turn and its lexical, grammar and alternative bindings.',
      listening: 'Count the observed slot only. Separate first-pass H0 and comprehension after natural H1.',
      speaking: 'Verify the actual recording and relevant meaning. Preserve formula, constrained output and original utterance distinctions.',
      interaction: 'Verify a consequential exchange and log any repair. Isolated playback and acknowledgments do not suffice.',
      pronunciation: 'Blind intelligibility sample. Report P separately from speaking and form recall.',
      supportedPractice: 'H2-H4, listening with answer captions, S0/S1 and self-evaluation are practice.',
    },
    sources: { situationFiles, probeFile, evidenceFile, reviewFile, refinementFile, phonologyFile },
    skills: [...skills.values()].map(skill => mapSkill(skill, pathPlans)),
    situations: sourceSituations.map(path => pathPlans.get(path.id)),
    outcomes: sourceProbes.filter(path => path.kind === 'outcome').map(path => pathPlans.get(path.id)),
    skillProbes: sourceProbes.filter(path => path.kind === 'skill').map(path => pathPlans.get(path.id)),
    exits: [...exitById.values()].map(exit => ({
      id: exit.id,
      outcomeId: exit.outcomeId,
      pathId: exit.pathId,
      criticalSlots: exit.criticalSlots,
      requiredModalities: exit.requiredModalities,
      variantIds: exit.variantIds,
      independentCondition: 'Every required slot and modality must be observed in a fresh equivalent variant.',
    })),
  };
  return { result, phonology, refinements, pathPlans, pathById };
}

function checkKeyCases({ result, pathPlans, pathById }) {
  const plans = id => pathPlans.get(id).variants;
  const c001 = result.skills.find(skill => skill.id === 'C001').components;
  const c046 = result.skills.find(skill => skill.id === 'C046').components;
  return {
    greetingAndFarewellHaveSeparateTurnReferences: c001[0].evidencePaths
      .every(ref => ref.variants.every(variant => sameValues(variant.speakingTurns, [1])))
      && c001[1].evidencePaths.every(ref => ref.variants.every(variant => sameValues(variant.speakingTurns, [3])
        && variant.interactionPlans.length === 0)),
    polarityAndNaturalRepairAreDistinct: plans('C002').every(variant => sameValues(variant.listening.map(plan => plan.support), ['H0', 'H1'])
      && variant.interaction.some(plan => plan.repairRequired)),
    numericOutputIsConstrained: plans('C008').every(variant => variant.listening.length === 1
      && variant.speaking.length === 2 && variant.speaking.every(plan => plan.format === 'fact_verbalization')),
    interestsUseOwnAndOtherFacts: sameValues(c046[0].evidencePaths.map(ref => ref.slot), ['own_interest', 'other_interest'])
      && plans('S-SOC-06').every(variant => variant.listening.some(plan => sameValues(plan.criticalSlots, ['other_interest']))
        && variant.speaking.some(plan => sameValues(plan.criticalSlots, ['own_interest']))),
    noListeningFromPreknownAddressEcho: plans('S-TAX-02').every(variant => !variant.listening.length)
      && plans('S-TAX-03').every(variant => sameValues(variant.listening.map(plan => plan.inputTurn), [0])),
    readingAndFormFillRemainSeparate: ['S-TKT-01', 'S-DIG-01', 'A108', 'A214']
      .every(id => plans(id).every(variant => modalities(variant).length === 0)),
    pronunciationSamplesStaySeparate: ['A110', 'A217'].every(id =>
      plans(id).every(variant => sameValues(modalities(variant), ['P']))),
    repairRequiresAudibleFollowup: [...pathPlans.values()].every(path => path.variants.every(variant =>
      variant.interaction.filter(plan => plan.repairRequired).every(plan =>
        variant.listening.some(listening => listening.inputTurn === plan.turns[2] && !listening.firstPass)))),
    eachExitHasPlannedModalitiesAndExactSlots: result.exits.every(exit =>
      pathById.get(exit.pathId).variants.every((source, i) => exit.criticalSlots.every(slot =>
        source.slotEvidence[slot].observedResponseTurns.length)
        && exit.requiredModalities.every(mode => modalities(plans(exit.pathId)[i]).includes(mode)))),
    newObservationUsesHiddenAnswer: plans('A211').every(variant =>
      variant.listening.some(plan => plan.observationId === 'offered_time' && plan.inputTurn === 0)),
    allCasesRemainDesignOnly: !result.evidencePolicy.assessmentReady,
  };
}

function mutateJson(inputs, file, change) {
  const value = JSON.parse(inputs[file]);
  change(value);
  return { ...inputs, [file]: JSON.stringify(value) };
}

function regressions(inputs) {
  const changeReview = (id, line) => ({
    ...inputs,
    [reviewFile]: inputs[reviewFile].split('\n').map(row => row.startsWith(id + '\t') ? line : row).join('\n'),
  });
  const tests = [
    ['missing_review', () => changeReview('R01', ''), 'Missing or extraneous'],
    ['duplicate_review', () => ({ ...inputs, [reviewFile]: inputs[reviewFile] + 'R01\t-\t-\n' }), 'Duplicate'],
    ['printed_prompt_as_listening', () => changeReview('S-TKT-01', 'S-TKT-01\tL1:0>1\t-'), 'cue must be audible'],
    ['obscured_prompt_as_listening', () => changeReview('A107', 'A107\tL2:0>3\t0>1>2>3'), 'cue must be audible'],
    ['copy_used_as_listening_observation', () => mutateJson(inputs, probeFile, data => {
      data.paths.find(path => path.id === 'R02').variants[0].turns[1].mode = 'C';
    }), 'requires a later observable response'],
    ['wrong_listening_slot', () => changeReview('A103', 'A103\tL2:0>3,L2:2>3,L2:4>5\t-'), 'does not observe the selected slot'],
    ['role_card_readout_as_interaction', () => changeReview('C008', 'C008\tL2:0>1\t2>3'), 'requires audible input'],
    ['repair_without_repeat', () => changeReview('A107', 'A107\tL2:2>3\t0>1>3'), 'must lead to a spoken repair'],
    ['outcome_without_listening', () => changeReview('A211', 'A211\t-\t0>1'), 'Required oral outcome modality'],
    ['late_written_role_card', () => mutateJson(inputs, refinementFile, data => {
      data.paths.find(path => path.pathId === 'A210').variants.A.laterCard.beforeTurn = 5;
    }), 'Invalid production-card timing'],
    ['repair_card_missing', () => mutateJson(inputs, refinementFile, data => {
      data.paths = data.paths.filter(path => path.pathId !== 'A107');
    }), 'Repair requires a role card'],
    ['visible_auditory_answer', () => mutateJson(inputs, refinementFile, data => {
      data.paths.find(path => path.pathId === 'A211').observations[0].answerVisibility = 'visible';
    }), 'Invalid supplemental listening observation'],
    ['unfamiliar_minimal_pair', () => mutateJson(inputs, phonologyFile, data => {
      data.targets.find(target => target.id === 'P-I-VOWELS').minimalPairs.push(['ship', 'sheep']);
    }), 'Unbound minimal pair'],
    ['unknown_pronunciation_example', () => mutateJson(inputs, phonologyFile, data => {
      data.targets[0].examples[0].lexicalId = 'MISSING';
    }), 'Unknown or later pronunciation example'],
    ['missing_taxi_payment', () => mutateJson(inputs, evidenceFile, data => {
      data.exits.find(exit => exit.id === 'EXIT-TAXI').criticalSlots.pop();
    }), 'EXIT contract changed'],
  ];
  return Object.fromEntries(tests.map(([name, mutate, clue]) => {
    try {
      compile(mutate());
      return [name, false];
    } catch (error) {
      return [name, error.message.includes(clue)];
    }
  }));
}

function summarize(compiled, inputs) {
  const { result, pathPlans, phonology, refinements } = compiled;
  const variants = [...pathPlans.values()].flatMap(path => path.variants);
  const listening = variants.flatMap(variant => variant.listening);
  const checks = checkKeyCases(compiled);
  const negativeTests = regressions(inputs);
  return {
    version: result.version,
    status: 'author_design_verified',
    counts: {
      skills: result.skills.length, situations: result.situations.length, outcomes: result.outcomes.length,
      skillProbes: result.skillProbes.length, exits: result.exits.length, variants: variants.length,
      listeningFirstPass: listening.filter(plan => plan.firstPass).length,
      listeningAfterRepair: listening.filter(plan => !plan.firstPass).length,
      speakingTurns: variants.reduce((count, variant) => count + variant.speaking.length, 0),
      interactionPlans: variants.reduce((count, variant) => count + variant.interaction.length, 0),
      pronunciationSamples: variants.reduce((count, variant) => count + variant.pronunciation.length, 0),
      pronunciationTargets: phonology.targets.length, refinedPaths: refinements.size,
    },
    checks,
    regressions: negativeTests,
    passed: Object.values(checks).every(Boolean) && Object.values(negativeTests).every(Boolean),
    audioValidated: false,
    learnerOutcomesValidated: false,
    externalValidation: ['scene_authoring', 'blind_audio_qa', 'independent_linguistic_review', 'learner_pilot'],
    inputSha256: Object.fromEntries(sourceFiles.map(file =>
      [file, createHash('sha256').update(inputs[file]).digest('hex')])),
  };
}

function mapJson(map) {
  const rows = Object.entries(map).map(([key, value]) => {
    if (Array.isArray(value)) {
      return '  ' + JSON.stringify(key) + ': [\n    ' + value.map(row => JSON.stringify(row)).join(',\n    ') + '\n  ]';
    }
    return '  ' + JSON.stringify(key) + ': ' + JSON.stringify(value);
  });
  return '{\n' + rows.join(',\n') + '\n}\n';
}

const inputs = Object.fromEntries(sourceFiles.map(file => [file, readFileSync(new URL(file, import.meta.url), 'utf8')]));
const compiled = compile(inputs);
const report = summarize(compiled, inputs);
const reportText = JSON.stringify(report, null, 2) + '\n';
const outputs = {
  '05_ORAL_SKILL_MAP.json': mapJson(compiled.result),
  '05_ORAL_VALIDATION.json': reportText,
};
requireThat(report.passed, 'Stage 05 checks failed:\n' + reportText);
for (const [file, contents] of Object.entries(outputs)) {
  const destination = new URL(file, import.meta.url);
  if (process.argv.includes('--write')) writeFileSync(destination, contents);
  requireThat(readFileSync(destination, 'utf8') === contents, 'Stage 05 output is out of date: ' + file);
}
console.log(reportText);
