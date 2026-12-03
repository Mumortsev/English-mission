"""Synchronize A1 lesson navigation; report technical checks only."""
import json,re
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
    rest=re.sub(r"^.*\[Оглавление A1\]\(\.\./A1\.md\).*\[Следующее.*$","",rest,flags=re.M)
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
    if new!=body: path.write_text(new,encoding="utf-8")
    report["navigation_checked"]+=1
    if new.count("<details>")!=new.count("</details>"): report["unbalanced_details"].append(aid)
    for link in re.findall(r"\]\(([^)]+)\)",new):
        if link.startswith(("http:","https:","mailto:","#")): continue
        target=link.split("#",1)[0].strip()
        if target.endswith((".md",".mp3")) and not (path.parent/target).is_file():
            report["missing_audio_links" if target.endswith(".mp3") else "missing_markdown_links"].append([aid,target])
(COURSE/"A1_TECHNICAL_REPORT.json").write_text(json.dumps(report,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
print(json.dumps(report,ensure_ascii=False))
if report["missing_markdown_links"] or report["unbalanced_details"]: raise SystemExit("Markdown validation failed; inspect report.")
