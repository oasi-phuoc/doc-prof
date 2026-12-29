"""Voix provisoires FLE. Préparer un lot choisi dans scripts/fle-voix.mjs --list.

Installation isolée avec Python 3.12, piper-tts==1.9.3 et FFmpeg muni de
rubberband. Fournir les deux fichiers fr_FR-siwis-medium.onnx et .onnx.json
du paquet vits-piper-fr_FR-siwis-medium.tar.bz2 de sherpa-onnx (tts-models).
Le texte reste en local. L'import se fait après écoute des MP3.

  node scripts/fle-voix.mjs --kind co --list > /tmp/co.json
  python scripts/fle-voix-locales.py /tmp/co.json /tmp/fr_FR-siwis-medium.onnx /tmp/mp3 --ids ID1 ID2
  node scripts/fle-voix.mjs --kind co --import /tmp/mp3
  npm run audio:index
  node --test scripts/test-fle-audios.cjs
  node scripts/test-fle-ecoutes.cjs
"""
import argparse
import hashlib
import json
import re
import subprocess
import tempfile
from pathlib import Path

import numpy as np
import onnxruntime
from piper_tts import PiperVoice
from piper_tts.config import PiperConfig

MODEL = "fr_FR-siwis-medium"
CREDIT = "SIWIS French Speech Synthesis Database · CC BY 4.0 · https://datashare.is.ed.ac.uk/handle/10283/2353"


def load_voice(path):
    # Le moteur ne télécharge aucun fichier et ne change jamais de voix en
    # cas d'erreur de configuration.
    if path.name != MODEL + ".onnx":
        raise ValueError(f"Modèle requis · {MODEL}")
    with path.with_suffix(".onnx.json").open(encoding="utf8") as file:
        config = PiperConfig.from_dict(json.load(file))
    options = onnxruntime.SessionOptions()
    options.intra_op_num_threads = options.inter_op_num_threads = 1
    session = onnxruntime.InferenceSession(
        str(path), sess_options=options, providers=["CPUExecutionProvider"]
    )
    return PiperVoice(config=config, session=session)


def spoken(text):
    # Homophones pour lesquels le moteur propose parfois une lecture anglaise.
    text = text.replace("’", "'").replace("Madame Roy", "Madame Roi").replace("à la menthe", "à la mante")
    if text == "bruns":
        text = "brun"
    def hour(match):
        h, minute = match.groups()
        return h + (" heure" if int(h) <= 1 else " heures") + (
            " " + minute if minute and minute != "00" else ""
        )
    text = re.sub(r"(?<![0-9])(\d{1,2})\s*h(?:\s?(\d{2}))?(?![a-z0-9])", hour, text)
    text = text.replace("«", "").replace("»", "").replace("CHF", "francs").replace("–", ",").strip()
    return text if text[-1] in ".?!" else text + "."


def render(item, output, voice):
    text = item["text"]
    name = hashlib.sha256(text.encode()).hexdigest()[:20] + ".mp3"
    if name != item["name"]:
        raise ValueError(f"Le texte a changé · {item['id']}")
    target = output / name
    if target.exists():
        raise FileExistsError(target)
    rate = voice.config.sample_rate
    audio = []
    for part in voice.synthesize(spoken(text)):
        if audio:
            audio.append(np.zeros(int(rate * 0.18), dtype="float32"))
        audio.append(part.audio_float_array)
    samples = np.concatenate(audio)
    peak = np.abs(samples).max()
    if not np.isfinite(peak) or peak < 0.005:
        raise ValueError(f"Piste vide · {item['id']}")
    samples *= 0.75 / peak
    tags = {
        "title": item["label"], "genre": "Voix provisoire FLE", "status": "À remplacer",
        "artist": "Piper " + MODEL, "language": "fra", "provider": "Piper", "model": MODEL,
        "voice": "siwis", "speed": "0.7", "replacement": "ElevenLabs V4", "comment": CREDIT,
    }
    # Les lecteurs restent à vitesse normale. Le ralentissement n'est appliqué
    # qu'ici, avant les silences de début et de fin.
    filters = "rubberband=tempo=0.7:pitch=1,adelay=180:all=1,apad=pad_dur=0.32,asetpts=N/SR/TB"
    with tempfile.TemporaryDirectory(dir=output) as temp:
        path = Path(temp) / name
        subprocess.run([
            "ffmpeg", "-loglevel", "error", "-xerror", "-n",
            "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-",
            "-af", filters, "-b:a", "112k", "-id3v2_version", "3",
            *(arg for key, value in tags.items() for arg in ("-metadata", f"{key}={value}")),
            str(path),
        ], input=samples.tobytes(), check=True)
        target.hardlink_to(path)
    print(item["id"], name, flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("inventory", type=Path)
    parser.add_argument("model", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--ids", required=True, nargs="+", help="Identifiants relus pour une narratrice.")
    args = parser.parse_args()
    rows = {r["id"]: r for r in json.loads(args.inventory.read_text(encoding="utf8"))}
    # Le choix des textes reste éditorial. Les dialogues et les scènes à
    # plusieurs voix ont besoin de prises distinctes.
    for key in args.ids:
        row = rows[key]
        if (not row["missing"] or row["kind"] not in ("mot", "titre", "co")
                or row.get("dialogue") or "\n—" in row["text"]):
            parser.error(f"Prise à une voix impossible · {key}")
    args.output.mkdir(parents=True, exist_ok=True)
    voice = load_voice(args.model)
    for key in args.ids:
        render(rows[key], args.output, voice)


if __name__ == "__main__":
    main()
