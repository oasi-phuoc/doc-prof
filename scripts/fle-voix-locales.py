"""Voix provisoires FLE. Préparer un lot choisi dans scripts/fle-voix.mjs --list.

Installation isolée avec Python 3.12, piper-tts==1.9.3 et FFmpeg muni de
rubberband. Fournir les deux fichiers fr_FR-siwis-medium.onnx et .onnx.json
du paquet vits-piper-fr_FR-siwis-medium.tar.bz2 de sherpa-onnx (tts-models).
Le texte reste en local. L'import se fait après écoute des MP3.

Pour deux interlocutrices, installer aussi kokoro-onnx==0.4.9 et passer
--kokoro DOSSIER qui contient kokoro-v1.0.onnx et voices-v1.0.bin de
thewh1teagle/kokoro-onnx (model-files-v1.0). Utiliser --inverse pour inverser
les rôles. Pour une voix masculine, utiliser fr_FR-tom-medium.onnx comme
modèle principal pour les monologues ou --tom CHEMIN pour la seconde voix
des dialogues. Conserver ses poids d’origine et suivre les conditions du
modèle. Ne jamais attribuer ce timbre synthétique à une personne réelle.
Tout modèle reconstruit ou entraîné à partir des sorties de cette voix doit
être publié sous AGPL-3.0. Ne pas redistribuer les poids avec les fiches.
Vérifier les noms, les heures et les nombres avant import.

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
from piper_tts import PiperVoice, SynthesisConfig
from piper_tts.config import PiperConfig

MODEL = "fr_FR-siwis-medium"
TOM = "fr_FR-tom-medium"
TOM_CREDIT = "Piper fr_FR-tom-medium · voix de synthèse"
CREDIT = "SIWIS French Speech Synthesis Database · CC BY 4.0 · https://datashare.is.ed.ac.uk/handle/10283/2353"


def load_voice(path, model):
    # Le moteur ne télécharge aucun fichier et ne change jamais de voix en
    # cas d'erreur de configuration.
    if path.name != model + ".onnx":
        raise ValueError(f"Modèle requis · {model}")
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
    text = re.sub(r"\bLine\b", "Lyne", text)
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


def load_second_voice(directory):
    from kokoro_onnx import Kokoro

    options = onnxruntime.SessionOptions()
    options.intra_op_num_threads = options.inter_op_num_threads = 1
    session = onnxruntime.InferenceSession(
        str(directory / "kokoro-v1.0.onnx"), sess_options=options, providers=["CPUExecutionProvider"]
    )
    return Kokoro.from_session(session, str(directory / "voices-v1.0.bin"))


def synthesize(voice, words, model):
    config = SynthesisConfig(noise_scale=0.32, noise_w_scale=0.28, length_scale=1.0) if model == TOM else None
    return voice.synthesize(words, config)


def dialogue(text, voice, second, inverse, mixed):
    audio = []
    for index, line in enumerate(text.splitlines()):
        words = line.removeprefix("— ").strip().replace("’", "'").replace("«", "").replace("»", "")
        words = re.sub(r"\bdos\b", "dô", words)
        words = re.sub(r"\bbruns\b", "brun", words).replace("Noé", "Nôé").replace("week-end", "ouiquènde")
        words = words.replace("Monthey", "Montè").replace("le tram ?", "le trâme ?")
        words = words.replace("Maya", "Maïa").replace("Sofia ! Tu", "Sofia. Tu")
        words = words.replace("numéro un ?", "numéro 1 ?").replace("une blouse ?", "une blouze ?")
        if mixed:
            words = words.replace("Müller", "Mulère").replace("houmous", "houmousse")
            words = words.replace("Yasmin", "Yassmine")
            words = words.replace("Linh", "Line")
        other = index % 2 == (0 if inverse else 1)
        if other and not mixed:
            samples, rate = second.create(words, voice="ff_siwis", lang="fr-fr", trim=True)
        else:
            reader = second if other else voice
            rate = reader.config.sample_rate
            samples = np.concatenate([p.audio_float_array for p in synthesize(
                reader, spoken(words) if mixed else words, TOM if other else MODEL
            )])
        if rate != 24000:
            pcm = subprocess.run([
                "ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(rate),
                "-ac", "1", "-i", "-", "-ar", "24000", "-ac", "1", "-f", "f32le", "-",
            ], input=samples.astype("float32").tobytes(), stdout=subprocess.PIPE, check=True)
            samples = np.frombuffer(pcm.stdout, dtype="float32").copy()
        peak = np.abs(samples).max()
        if not np.isfinite(peak) or peak < 0.005:
            raise ValueError(f"Réplique vide · {line}")
        if audio:
            audio.append(np.zeros(6200, dtype="float32"))
        audio.append(samples * (0.72 / peak))
    return np.concatenate(audio)


def render(item, output, voice, second, inverse, model, mixed):
    text = item["text"]
    name = hashlib.sha256(text.encode()).hexdigest()[:20] + ".mp3"
    if name != item["name"]:
        raise ValueError(f"Le texte a changé · {item['id']}")
    target = output / name
    if target.exists():
        raise FileExistsError(target)
    if second:
        rate = 24000
        samples = dialogue(text, voice, second, inverse, mixed)
    else:
        rate = voice.config.sample_rate
        audio = []
        for part in synthesize(voice, spoken(text), model):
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
    if mixed:
        tags.update(artist="Piper", model=MODEL + " et " + TOM, voice="siwis et tom",
                    comment=CREDIT + " · " + TOM_CREDIT)
    elif model == TOM:
        tags.update(artist="Piper " + TOM, model=TOM, voice="tom", comment=TOM_CREDIT)
    elif second:
        tags.update(artist="Kokoro et Piper", provider="Kokoro et Piper",
                    model="kokoro-v1.0 et fr_FR-siwis-medium", voice="ff_siwis et siwis")
    # Les lecteurs restent à vitesse normale. Le ralentissement n'est appliqué
    # qu'ici, avant les silences de début et de fin.
    tempo = "highpass=f=85,lowpass=f=7800,atempo=0.70" if mixed or model == TOM else "rubberband=tempo=0.7:pitch=1"
    filters = tempo + ",adelay=180:all=1,apad=pad_dur=0.32,asetpts=N/SR/TB"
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
    parser.add_argument("--ids", required=True, nargs="+", help="Identifiants relus pour ces voix.")
    partner = parser.add_mutually_exclusive_group()
    partner.add_argument("--tom", type=Path, help="Voix masculine du dialogue, fr_FR-tom-medium.onnx.")
    partner.add_argument("--kokoro", type=Path, help="Dossier de la seconde voix pour les dialogues.")
    parser.add_argument("--inverse", action="store_true", help="Confier la première réplique à la seconde voix.")
    args = parser.parse_args()
    model = TOM if args.model.name == TOM + ".onnx" else MODEL
    if model == TOM and (args.kokoro or args.tom):
        parser.error("Pour un dialogue, indiquer SIWIS comme modèle principal et --tom comme seconde voix.")
    rows = {r["id"]: r for r in json.loads(args.inventory.read_text(encoding="utf8"))}
    # Les dialogues doivent avoir des répliques alternées, sans noms lus.
    for key in args.ids:
        row = rows[key]
        if not row["missing"] or row["kind"] not in ("mot", "titre", "co"):
            parser.error(f"Piste indisponible · {key}")
        if args.kokoro or args.tom:
            lines = row["text"].splitlines()
            if not row.get("dialogue") or len(lines) < 2 or not all(s.startswith("— ") for s in lines):
                parser.error(f"Dialogue à vérifier · {key}")
        elif row.get("dialogue") or "\n—" in row["text"] or args.inverse:
            parser.error(f"Prise à une voix impossible · {key}")
    args.output.mkdir(parents=True, exist_ok=True)
    voice = load_voice(args.model, model)
    second = load_second_voice(args.kokoro) if args.kokoro else load_voice(args.tom, TOM) if args.tom else None
    for key in args.ids:
        render(rows[key], args.output, voice, second, args.inverse, model, bool(args.tom))


if __name__ == "__main__":
    main()
