"""Rebuild the distributed lesson MP3s. See docs/ASSETS.md."""

import argparse
import json
from pathlib import Path
import subprocess

import numpy as np
import onnxruntime as rt
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parents[1]
AUDIO = ROOT / "public" / "audio"
VOICES = {
    "Maya": ("af_heart", "en-us"),
    "Traveller": ("am_michael", "en-us"),
    "Leo": ("bm_george", "en-gb"),
    "Agent": ("bm_george", "en-gb"),
    "Crew": ("bf_emma", "en-gb"),
    "Officer": ("bm_george", "en-gb"),
    "Receptionist": ("bf_emma", "en-gb"),
    "Guest": ("bm_lewis", "en-gb"),
    "Announcer": ("bf_emma", "en-gb"),
}
SPOKEN = {
    "EM204": "E M two zero four", "A6": "A six", "B12": "B twelve", "C8": "C eight",
    "12C": "twelve C", "204": "two oh four", "315": "three fifteen",
    "EM512": "E M five one two", "EM637": "E M six three seven",
    "E2": "E two", "B7": "B seven",
    "2:45 p.m.": "two forty-five P M.", "3:10 p.m.": "three ten P M.",
}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("model", type=Path)
    parser.add_argument("voices", type=Path)
    parser.add_argument("--missing", action="store_true", help="Generate only unpublished audio files.")
    args = parser.parse_args()
    settings = rt.SessionOptions()
    settings.intra_op_num_threads = 2
    settings.inter_op_num_threads = 1
    session = rt.InferenceSession(str(args.model), sess_options=settings, providers=["CPUExecutionProvider"])
    engine = Kokoro.from_session(session, str(args.voices))
    catalog = subprocess.check_output(
        ["node", "--input-type=module", "-e",
         "import { recordings } from './public/audio/catalog.js';console.log(JSON.stringify(recordings))"],
        cwd=ROOT, text=True,
    )
    for key, line in json.loads(catalog).items():
        destination = AUDIO / f"{key}.mp3"
        if args.missing and destination.exists():
            continue
        chunks = []
        for part in line.get("parts", [line]):
            text = part["en"]
            for written, spoken in SPOKEN.items():
                text = text.replace(written, spoken)
            voice, lang = VOICES[part["speaker"]]
            samples, rate = engine.create(text, voice=voice, lang=lang, speed=0.93)
            chunks.append(np.pad(samples, (int(rate * 0.1), int(rate * 0.24))))
        padded = np.concatenate(chunks)
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(rate), "-ac", "1",
             "-i", "pipe:0", "-map_metadata", "-1", "-codec:a", "libmp3lame", "-b:a",
             "64k", str(destination)],
            input=padded.astype("<f4").tobytes(), check=True,
        )
        print(f"{key}: {len(padded) / rate:.2f} s", flush=True)


if __name__ == "__main__":
    main()
