"""Synchronize A1 lesson navigation; report technical checks only."""
import json,re,hashlib,runpy,sys
from pathlib import Path
from collections import Counter
ROOT=Path(__file__).resolve().parents[1]
COURSE=ROOT/"docs/textbook/course"
seq=json.loads((COURSE/"A1_SEQUENCE.json").read_text(encoding="utf-8"))
ids=[x["id"] for x in seq]
assert len(ids)==len(set(ids))
index=(COURSE/"A1.md").read_text(encoding="utf-8")
rows=re.findall(r"^\| (\d+) \| \[(A1-[^ ]+) · .+?\]\(([^)]+)\) \| (.+?) \|$",index,re.M)
assert [int(r[0]) for r in rows]==list(range(1,len(ids)+1))
assert [r[1] for r in rows]==ids
assert [r[2] for r in rows]==[x["path"] for x in seq]
report={"lessons":len(ids),"types":dict(Counter(r[3] for r in rows)),"navigation_checked":0,"missing_markdown_links":[],"missing_audio_links":[],"unbalanced_details":[],"status":"technical checks only; independent language and audio review pending"}
for i,item in enumerate(seq):
    path=COURSE/item["path"]
    assert path.parent==COURSE/"A1" and path.stem==item["id"]
    body=path.read_text(encoding="utf-8")
    heading=re.match(r"^# ([^\n]+)",body)
    assert heading and heading.group(1).startswith(item["id"]+". "),item["id"]
    prev=f"[Предыдущее: {ids[i-1]}]({ids[i-1]}.md)" if i else "[Старт с нуля](../../START_FROM_ZERO.md)"
    nxt=f"[Следующее: {ids[i+1]}]({ids[i+1]}.md)" if i+1<len(ids) else "[Завершение уровня](../A1.md)"
    nav=prev+" · [Оглавление A1](../A1.md) · "+nxt
    rest=body[heading.end():].strip()
    rest=re.sub(r"^.*\[Оглавление A1\]\(\.\./A1\.md\).*\[(?:Следующее:|Завершение уровня\]).*$","",rest,flags=re.M)
    rest=re.sub(r"^\[Оглавление A1\]\(\.\./A1\.md\)\s*·.*$","",rest,flags=re.M)
    rest=re.sub(r"^Занятие \d+ из \d+\.\s*","",rest,flags=re.M)
    rest=re.sub(r"\n{3,}","\n\n",rest).strip()
    aid=item["id"]
    if re.fullmatch(r"A1-(?:V\d{3}-\d+|R\d{2}|EXT\d{2}|L02-\d|PH(?:0[1-4]|-NUM|-ED)|C0[1-4])",aid) and f"/{aid}.mp3)" not in rest:
        note=f"[Аудиозапись к занятию](../../audio/A1/{aid}.mp3) — используйте после проверки звучания."
        if aid.startswith("A1-PH"):
            note+=f" [Звуковая модель](../../audio/A1/{aid}-MODEL.mp3)."
        rest=note+"\n\n"+rest
    new=f"# {heading.group(1)}\n\n{nav}\n\nЗанятие {i+1} из {len(ids)}.\n\n{rest}\n\n{nav}\n"
    assert new.splitlines().count(nav)==2, f"duplicate navigation: {item['id']}"
    if new!=body: path.write_text(new,encoding="utf-8")
    report["navigation_checked"]+=1
    if new.count("<details>")!=new.count("</details>"): report["unbalanced_details"].append(aid)
    for link in re.findall(r"\]\(([^)]+)\)",new):
        if link.startswith(("http:","https:","mailto:","#")): continue
        target=link.split("#",1)[0].strip()
        if target.endswith((".md",".mp3")) and not (path.parent/target).is_file():
            report["missing_audio_links" if target.endswith(".mp3") else "missing_markdown_links"].append([aid,target])
# Check all A1 support files, repeat forms and entry pages, not only the linear sequence.
def check_extra(path):
    body=path.read_text(encoding="utf-8")
    if body.count("<details>") != body.count("</details>"):
        report["unbalanced_details"].append(str(path.relative_to(ROOT)))
    for link in re.findall(r"\]\(([^)]+)\)",body):
        if link.startswith(("http:","https:","mailto:","#")): continue
        target=link.split("#",1)[0].strip()
        if target.endswith((".md",".mp3")) and not (path.parent/target).is_file():
            report["missing_audio_links" if target.endswith(".mp3") else "missing_markdown_links"].append([path.stem,target])
extra=[p for p in (COURSE/"A1").glob("*.md") if p.stem not in ids]
extra += [COURSE/"A1.md",COURSE/"A1_ASSESSMENT_GUIDE.md",COURSE/"A1_ACCEPTANCE.md",COURSE/"A1_SELF_STUDY.md",ROOT/"docs/textbook/START_FROM_ZERO.md",ROOT/"docs/textbook/audio/A1/README.md"]
for path in extra: check_extra(path)
report["extra_files_checked"]=len(extra)
# Check planned audio against the same source collection used by generation.
# The audio generator imports heavy dependencies only inside main().
audio_dir=ROOT/"docs/textbook/audio/A1"
expected=runpy.run_path(str(ROOT/"scripts/generate-textbook-a1-audio.py"))["collect"]()
audio_report=json.loads((audio_dir/"render-report.json").read_text(encoding="utf-8"))
report["expected_audio"]=len(expected)
published={p.stem for p in audio_dir.glob("*.mp3")}
report["published_audio"]=len(published)
report["unexpected_audio"]=sorted(published-set(expected))
report["unexpected_audio_report_entries"]=sorted(set(audio_report)-set(expected))
report["missing_planned_audio"]=[]
report["stale_or_invalid_audio"]=[]
report["human_listening_pending"]=[]
for key,parts in sorted(expected.items()):
    path=audio_dir/(key+".mp3")
    rec=audio_report.get(key,{})
    source_hash=hashlib.sha256(json.dumps(parts,sort_keys=True,ensure_ascii=False).encode()).hexdigest()
    if not path.is_file():
        report["missing_planned_audio"].append(key)
    elif (rec.get("source_text_sha256") != source_hash or rec.get("sha256") != hashlib.sha256(path.read_bytes()).hexdigest()
            or rec.get("bytes") != path.stat().st_size or rec.get("duration_seconds",0)<=0):
        report["stale_or_invalid_audio"].append(key)
    if rec.get("listening_review") != "approved":
        report["human_listening_pending"].append(key)
# Check the actual visible lexical tables, not only the manifest or reference bank.
# Exact text matching is a structural check; it does not certify translations or audio quality.
def lesson_vocabulary_models(body):
    models=[]
    for line in body.splitlines():
        if not line.startswith("| "):
            continue
        cells=[c.strip() for c in line.split("|")[1:-1]]
        if len(cells)!=3 or cells[0] in ("Единица","Слово / выражение","Слово"):
            continue
        models.append(cells[0]+". "+cells[2])
    return models

report["lexical_lesson_tables_checked"]=0
report["lexical_model_rows_checked"]=0
report["lexical_model_mismatches"]=[]
for item in seq:
    aid=item["id"]
    if re.fullmatch(r"A1-(?:V\d{3}-\d+|\d{3}-PLUS-\d+)",aid):
        body=(COURSE/item["path"]).read_text(encoding="utf-8")
        models=lesson_vocabulary_models(body)
        report["lexical_lesson_tables_checked"]+=1
        report["lexical_model_rows_checked"]+=len(models)
        if not models or models!=[p["text"] for p in expected.get(aid,[])]:
            report["lexical_model_mismatches"].append(aid)
    elif re.fullmatch(r"A1-R\d{2}",aid) and "A1-LEX-"+aid[3:] in expected:
        models=lesson_vocabulary_models((COURSE/item["path"]).read_text(encoding="utf-8"))
        report["lexical_model_rows_checked"]+=len(models)
        if not models or models!=[p["text"] for p in expected["A1-LEX-"+aid[3:]]]:
            report["lexical_model_mismatches"].append(aid)

# Verify that each dialogue audio part corresponds to a line in its lesson.
report["dialogue_audio_scripts_checked"]=0
report["dialogue_audio_script_mismatches"]=[]
for aid,parts in sorted(expected.items()):
    m=re.fullmatch(r"(A1-DIALOG-\d{3})-(T[123]|HELP)",aid)
    if not m:
        continue
    body=(COURSE/"A1"/(m[1]+".md")).read_text(encoding="utf-8")
    report["dialogue_audio_scripts_checked"]+=1
    if len(parts)!=1 or parts[0]["text"] not in body or f"/{aid}.mp3)" not in body:
        report["dialogue_audio_script_mismatches"].append(aid)

# Structural proof of the new self-checking tasks (not evaluation of the models).
report["transfer_models_checked"]=0
report["missing_transfer_models"]=[]
for item in seq:
    aid=item["id"]
    marker=None
    if re.fullmatch(r"A1-G\d{3}",aid):
        marker="**Пример для новой ситуации:**"
    elif re.fullmatch(r"A1-R\d{2}",aid):
        marker="**Модели продуктивных ответов (после попытки):**"
    elif re.fullmatch(r"A1-WRITE-\d{3}",aid):
        marker="Модель отсроченного задания — только после новой попытки"
    if marker:
        report["transfer_models_checked"]+=1
        body=(COURSE/item["path"]).read_text(encoding="utf-8")
        if not any(marker in block for block in re.findall(r"<details>[\s\S]*?</details>",body)):
            report["missing_transfer_models"].append(aid)

report["technical_pass"]=not any(report[k] for k in ("missing_markdown_links","unbalanced_details","missing_audio_links","missing_planned_audio","stale_or_invalid_audio","unexpected_audio","unexpected_audio_report_entries","lexical_model_mismatches","dialogue_audio_script_mismatches","missing_transfer_models"))
report["release_ready"]=False
(COURSE/"A1_TECHNICAL_REPORT.json").write_text(json.dumps(report,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
print(json.dumps(report,ensure_ascii=False))
if not report["technical_pass"]: raise SystemExit("A1 validation failed; inspect report. Missing or stale audio blocks technical acceptance.")
