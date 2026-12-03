"""Render the A1 textbook audio only. No app files or network services at synthesis time.
Model: Kokoro-82M (Apache-2.0), kokoro-onnx (MIT). Output is synthetic, needs listening review.
Run with: python scripts/generate-textbook-a1-audio.py MODEL VOICES
"""
import argparse, hashlib, json, re, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "textbook" / "audio" / "A1"
COURSE = ROOT / "docs" / "textbook" / "course"

def collect():
    entries = {}
    for p in sorted(OUT.glob("manifest-*.json")):
        for key, parts in json.loads(p.read_text(encoding="utf-8")).items():
            if key in entries:
                raise ValueError(f"duplicate recording: {key}")
            entries[key] = parts
    # Vocabulary model recordings: each entry and its collocation, no Russian text.
    def vocabulary_rows(body):
        for line in body.splitlines():
            if not line.startswith("| "):
                continue
            cells = [x.strip() for x in line.split("|")[1:-1]]
            if len(cells) != 3 or cells[0] in ("Единица", "Слово / выражение"):
                continue
            if re.search(r"[А-Яа-яЁё]", cells[0] + cells[2]):
                raise ValueError(f"non-English model: {line}")
            yield cells[0], cells[2]
    def parts(rows):
        result = []
        for word, example in rows:
            result.append(dict(text=word + ". " + example, voice="bf_emma", lang="en-gb", speed=0.88, pause=0.6))
        return result
    for p in sorted((COURSE / "A1").glob("A1-V*.md")):
        rows = list(vocabulary_rows(p.read_text(encoding="utf-8")))
        if rows:
            entries[p.stem] = parts(rows)
    text = (COURSE / "A1_VOCABULARY_PLUS.md").read_text(encoding="utf-8")
    for section in re.split(r"(?=^## A1-\d{3} )", text, flags=re.M):
        unit = re.match(r"## (A1-\d{3})", section)
        if not unit:
            continue
        for group in re.split(r"(?=^### Группа \d+)", section, flags=re.M):
            num = re.match(r"### Группа (\d+)", group)
            if num:
                rows = list(vocabulary_rows(group))
                if rows:
                    entries[unit[1] + "-PLUS-" + num[1]] = parts(rows)
    return entries

def main():
    import numpy as np
    from kokoro_onnx import Kokoro
    parser = argparse.ArgumentParser()
    parser.add_argument("model", type=Path)
    parser.add_argument("voices", type=Path)
    args = parser.parse_args()
    engine = None
    entries = collect()
    report_path = OUT / "render-report.json"
    previous = json.loads(report_path.read_text(encoding="utf-8")) if report_path.exists() else {}
    report = {}
    for key, parts in sorted(entries.items()):
        if not re.fullmatch(r"[A-Za-z0-9-]+", key):
            raise ValueError(key)
        destination = OUT / (key + ".mp3")
        source_hash = hashlib.sha256(json.dumps(parts,sort_keys=True,ensure_ascii=False).encode()).hexdigest()
        old = previous.get(key, {})
        if (destination.is_file() and old.get("source_text_sha256") == source_hash
                and old.get("sha256") == hashlib.sha256(destination.read_bytes()).hexdigest()
                and old.get("bytes") == destination.stat().st_size
                and old.get("duration_seconds",0) > 0):
            report[key] = old
            print("Reuse", key, flush=True)
            continue
        if engine is None:
            engine = Kokoro(str(args.model), str(args.voices))
        chunks, rate = [], None
        for part in parts:
            text = part["text"].strip()
            if not text:
                raise ValueError(f"empty speech: {key}")
            samples, sr = engine.create(text, voice=part["voice"], lang=part.get("lang","en-gb"), speed=part.get("speed",0.9))
            if rate is not None and sr != rate:
                raise ValueError("sample rate changed")
            rate = sr
            if len(samples) == 0:
                raise ValueError(f"empty audio: {key}")
            chunks += [samples.astype(np.float32), np.zeros(int(sr * part.get("pause",0.4)), dtype=np.float32)]
        data = np.concatenate(chunks)
        destination = OUT / (key + ".mp3")
        subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(rate),"-ac","1","-i","pipe:0","-map_metadata","-1","-codec:a","libmp3lame","-b:a","64k",str(destination)],input=data.astype("<f4").tobytes(),check=True)
        duration = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",str(destination)],text=True))
        if duration <= 0 or destination.stat().st_size < 500:
            raise ValueError(f"invalid audio: {key}")
        report[key] = {"duration_seconds":round(duration,2),"bytes":destination.stat().st_size,"sha256":hashlib.sha256(destination.read_bytes()).hexdigest(),"source_text_sha256":source_hash,"listening_review":"pending"}
        print(key, duration, flush=True)
    (OUT / "render-report.json").write_text(json.dumps(report,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    print(f"Rendered and technically checked {len(report)} files; human listening review is pending.")

if __name__ == "__main__":
    main()
