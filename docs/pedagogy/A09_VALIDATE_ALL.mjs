import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { validate, regress } from './A09_VALIDATE_CORE.mjs';
const names=["01_OUTCOME_CONTRACT.json","02_MICROSKILLS_R_A1.json","02_MICROSKILLS_A2_B1.json","02_GRAMMAR_GRAPH.json","02_GRAMMAR_CROSSWALK.json","03_LEXICAL_MAP.json","03_MICRO_LEXICAL_BINDINGS.json","03_LEXICAL_CURRICULUM_COVERAGE.json","04_PATH_CONTRACTS_01.json","04_PATH_CONTRACTS_02.json","04_PATH_CONTRACTS_03.json","04_PATH_CONTRACTS_04.json","04_OUTCOME_AND_SKILL_PROBES_V2.json","04_EVIDENCE_MATRIX_V2.json","05_ORAL_SKILL_MAP.json","05_SCENE_REFINEMENTS.json","05_PHONOLOGY_MAP.json"];
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),'utf8'));
const data=Object.fromEntries(names.map(n=>[n,read(n)]));
const patch=read('A09_DESIGN_AMENDMENTS.json');
const report=validate(data,patch),regressions=regress(data,patch);
console.log(JSON.stringify({report,regressions},null,2));
if(!report.passed||!Object.values(regressions).every(Boolean))process.exit(1);
if(!process.argv.includes('--cross-only')){
 for(const n of ['02_VALIDATE_GRAMMAR.mjs','03_VALIDATE_LEXICAL.mjs','04_VALIDATE_COMPONENTS.mjs','04_BUILD_AND_VALIDATE_PATHS.mjs','05_BUILD_AND_VALIDATE.mjs']){
  const r=spawnSync(process.execPath,[fileURLToPath(new URL(n,import.meta.url))],{encoding:'utf8',maxBuffer:20*1024*1024});
  console.log(n, r.status===0?'PASS':'FAIL', r.stdout||'',r.stderr||'');
  if(r.status!==0)process.exitCode=1;
 }
}
