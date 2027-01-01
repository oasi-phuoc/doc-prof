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
Pour un atelier illustré, utiliser --kind mission pour la liste et l’import.
Les étiquettes de locuteur et les indications de jeu restent dans le guide.
Le lecteur compose les deux écoutes à partir d’une seule prise.
Pour trois ou quatre personnages, fournir --tom et --kokoro, puis par
exemple --roles '{"Nora":"ff_siwis","Madame Roy":"siwis","Sam":"tom"}'.
Pour une quatrième voix, ajouter --upmc fr_FR-upmc-medium.onnx et attribuer
« upmc-0 » à un rôle. La piste crédite le corpus UPMC et sa licence.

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
UPMC = "fr_FR-upmc-medium"
UPMC_CREDIT = "UPMC Jessica Voice Data · https://github.com/marytts/upmc-jessica-data · synthèse à 70 % · CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/"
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
    if text == "Halloween":
        text = "Halowine"
    if text == "bleus":
        text = "bleu"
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


def narration(text, model):
    if model == TOM:
        # Prononciation des noms propres, des lieux romands et des sigles.
        forms = {
            "Monthey": "Montè", "Pully": "Pu-ly", "Renens": "Renan", "Idris": "Idrisse",
            "Yanis": "Yanisse", "Jonas": "Jonasse", "Khaled": "Khalède", "Maëlle": "Ma-ëlle",
            "Kateryna": "Katérina", "Maya": "Maïa", "Kate": "Kèïte", "Amir": "A mir",
            "SMS": "ès èm ès", "USB": "u ès bé", "pull": "pulle,",
        }
        text = re.sub(r"\b\w+\b", lambda m: forms.get(m[0], m[0]), text)
        text = re.sub(r"\b21\s*h\b", "vingt et une heures", text)
    return spoken(text)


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
    if model == UPMC:
        config = SynthesisConfig(speaker_id=0, noise_scale=0.55, noise_w_scale=0.50, length_scale=1.2)
    return voice.synthesize(words, config)


def dialogue(text, voice, second, inverse, mixed, cast=None):
    audio = []
    pause = 6200
    for index, line in enumerate(text.splitlines()):
        if cast:
            if re.fullmatch(r"\[.+\]", line):
                pause = 24000
                continue
            name, _, line = line.partition(" — ")
            model, reader = cast[name]
        else:
            other = index % 2 == (0 if inverse else 1)
            model = (TOM if mixed else "kokoro") if other else MODEL
            reader = second if other else voice
        words = line.removeprefix("— ").strip().replace("’", "'").replace("«", "").replace("»", "")
        words = re.sub(r"\bdos\b", "dô", words)
        words = words.replace("badge", "badje")
        words = words.replace("18 h", "dix-huit heures").replace("16 h", "seize heures").replace("10 h", "dix heures")
        words = re.sub(r"\bbruns\b", "brun", words).replace("Noé", "Nôé").replace("week-end", "ouiquènde")
        words = words.replace("Monthey", "Montè").replace("le tram ?", "le trâme ?")
        words = words.replace("Maya", "Maïa").replace("Sofia ! Tu", "Sofia. Tu")
        words = words.replace("numéro un ?", "numéro 1 ?").replace("une blouse ?", "une blouze ?")
        if mixed:
            words = re.sub(r"\bRui\b", "Rou-i", words).replace("Lopes", "Lopèsse")
            words = re.sub(r"\bCarlos\b", "Carlosse", words)
            words = words.replace("première fête à Sion", "première fête, à Sion")
            words = words.replace("avec un S à la fin", "avec un, ès, à la fin")
            words = words.replace("deux N ?", "deux, enne ?").replace("un seul N.", "un seul, enne.")
            words = re.sub(r"\bAmir\b", "A mir", words)
            words = words.replace("Müller", "Mulère").replace("houmous", "houmousse")
            words = re.sub(r"\bNils\b", "Nilsse", words)
            words = words.replace("Yasmin", "Yassmine")
            words = words.replace("Linh", "Line").replace("1950 Sion", "mille neuf cent cinquante, Sion")
            # À l’oreille, la différence entre les noms, les portes et les codes postaux résout la mission.
            words = words.replace("madame Roy", "madame Roi").replace("Chez moi, c'est un E.", "Chez moi, c'est un, [[ˈø]].")
            words = words.replace("1007 Lausanne", "mille sept, Lausanne")
            words = words.replace("La porte B.", "La porte, bé.").replace("La porte A,", "La porte, a,")
            words = words.replace("R, O, S, S, I.", "[[ˈɛʁ, ˈo, ˈɛs, ˈɛs, i,]].").replace("un S.", "un, ès.")
            words = words.replace("D, I, A, L, L, O.", "[[dˈe, i, ˈa, ˈɛl, ˈɛl, ˈo]].").replace("Diallo", "Di allo")
            words = words.replace("Et Kim,", "Et, Kime,").replace("peux écrire", "peu écrire")
            words = words.replace("la carte du groupe", "la carte, du groupe").replace("la carte ensemble", "la carte, ensemble")
            words = words.replace("moi samedi", "moi sameudi")
            words = words.replace("Le sol de la cuisine", "Le [[sˈɔl]] de la cuisine")
            words = words.replace("grand bac gris", "grand [[bˈak]], gris").replace("Qui nettoie le premier étage", "[[kˈi]] nettoie le premier étage")
            words = words.replace("du hall ?", "du [[ˈɔl]] ?").replace("je plie la nappe", "je [[plˈi]] la nappe")
            words = words.replace("éloignez les livres", "[[elwaɲˈe]] les livres").replace("le bac à verre", "le [[bˈak]] à verre")
            words = words.replace("Le bac vert", "Le [[bˈak]], vert").replace("la musique dans la chambre", "la musique, dans la chambre")
            words = words.replace("Où est la laisse bleue", "Où, est la laisse bleue").replace("Signez en bas", "Signez, en bas")
            words = words.replace("Dans le placard du bas", "Dans le [[plakˈaʁ]] du bas")
            words = words.replace("Un groupe écoute un texte", "Un groupe [[ekˈutœ̃]] texte")
            words = words.replace("On monte au premier", "On [[mˈɔ̃to]] premier").replace("ma case est vide", "ma [[kˈazɛ]] vide")
            words = words.replace("Je finis à seize heures", "Je finis, à seize heures").replace("Je note. Je dois", "Je [[nˈot]]. Je dois")
            words = words.replace("Au rez-de-chaussée, la salle", "Au [[ʁɛdəʃosˈe]], la salle")
            words = words.replace("Oui. On corrige ensemble", "Oui, on corrige ensemble")
            words = words.replace("du lait et des céréales", "du [[lˈɛ]] et des céréales")
            words = re.sub(r"\bYanis\b", "Yanisse", words).replace("sur le planning ?", "sur le [[planˈiŋ]] ?")
            words = words.replace("On joue où ?", "On joue, où ?")
            words = words.replace("Il y a une vitre", "[[il i a]] une vitre").replace("il y a plus de place", "[[il i a plˈys]] de place")
        if cast:
            words = re.sub(r"\bLin\b", "Lyne", words).replace("Diaz", "Diaze")
            words = spoken(words).replace("À demain, Nora", "A demain, Nora")
        if mixed:
            # Distinguer les trois lettres et éviter les liaisons parasites.
            words = words.replace("SMS", "ès èm ès").replace("un ès", "un, ès")
            words = words.replace("HDMI", "ache, dé, èm, i")
            words = words.replace("Un ès", "Un, ès").replace("carton", "car ton")
            words = words.replace("En bas à", "En ba, à").replace("En haut à", "En haut, à")
            words = words.replace("dans le hall", "dans le, hol").replace("Dans le hall", "Dans le, hol").replace("Il y a", "Il ya")
            words = words.replace("un pull bleu", "un pulle, bleu").replace("peux avoir", "peu avoir")
            words = words.replace("Jeudi ?", "Jeu-di ?").replace("ferment en août", "ferme en août")
        if model == "kokoro":
            phrases = re.split(r"(?<=[.!?]) ", words) if cast else [words]
            chunks = []
            for part in phrases:
                samples, rate = reader.create(part, voice="ff_siwis", lang="fr-fr", trim=True)
                if chunks:
                    chunks.append(np.zeros(int(rate * 0.24), dtype="float32"))
                chunks.append(samples)
            samples = np.concatenate(chunks)
        else:
            rate = reader.config.sample_rate
            # Laisser entendre le I de « Rossi » avant « Il manque un S ».
            chunks = []
            if model == UPMC:
                words = words.replace("avec Lina !", "avec, [[lˈina]] !")
                parts = re.split(r"(?<=affiche,) ", words)
            else:
                parts = re.split(r"(?<=\]\]\.) ", words)
            for part in parts:
                if chunks:
                    chunks.append(np.zeros(int(rate * 0.45), dtype="float32"))
                chunks.extend(p.audio_float_array for p in synthesize(
                    reader, spoken(part) if mixed and not cast else part, model
                ))
            samples = np.concatenate(chunks)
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
            audio.append(np.zeros(pause, dtype="float32"))
            pause = 6200
        audio.append(samples * (0.72 / peak))
    return np.concatenate(audio)


def conversation(item):
    text = item["text"]
    if item["kind"] != "mission":
        return text
    # Les noms servent au guide papier. Seules les répliques sont prononcées.
    lines = [line.partition(" — ") for line in text.splitlines() if not re.fullmatch(r"\[.+\]", line)]
    names = [name for name, _, _ in lines]
    if not item.get("illustrated") or len(set(names)) != 2 or any(
        name != names[i % 2] or not name or not words for i, (name, _, words) in enumerate(lines)
    ):
        raise ValueError(f"Vérifier les deux rôles et les scènes · {item['id']}")
    return "\n".join("— " + words for _, _, words in lines)


def render(item, output, voice, second, inverse, model, mixed, cast=None):
    text = item["text"]
    name = hashlib.sha256(text.encode()).hexdigest()[:20] + ".mp3"
    if name != item["name"]:
        raise ValueError(f"Le texte a changé · {item['id']}")
    target = output / name
    if target.exists():
        raise FileExistsError(target)
    if cast or second:
        rate = 24000
        samples = dialogue(text if cast else conversation(item), voice, second, inverse, mixed, cast)
    else:
        rate = voice.config.sample_rate
        audio = []
        for part in synthesize(voice, narration(text, model), model):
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
    if cast:
        tags.update(artist="Kokoro et Piper", provider="Kokoro et Piper",
                    model="kokoro-v1.0 et " + MODEL + " et " + TOM,
                    voice="ff_siwis et siwis et tom", comment=CREDIT + " · " + TOM_CREDIT)
        if len(cast) == 4:
            tags["model"] += " et " + UPMC
            tags["voice"] += " et upmc-0"
            tags["comment"] += " · " + UPMC_CREDIT
    elif mixed:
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
    parser.add_argument("--tom", type=Path, help="Voix masculine du dialogue, fr_FR-tom-medium.onnx.")
    parser.add_argument("--kokoro", type=Path, help="Dossier de la seconde voix pour les dialogues.")
    parser.add_argument("--upmc", type=Path, help="Quatrième voix du dialogue, fr_FR-upmc-medium.onnx.")
    parser.add_argument("--roles", type=json.loads, help="Objet JSON associant chaque rôle à une voix.")
    parser.add_argument("--inverse", action="store_true", help="Confier la première réplique à la seconde voix.")
    args = parser.parse_args()
    model = TOM if args.model.name == TOM + ".onnx" else MODEL
    if model == TOM and (args.kokoro or args.tom):
        parser.error("Pour un dialogue, indiquer SIWIS comme modèle principal et --tom comme seconde voix.")
    if args.roles is not None:
        voices = {"siwis", "ff_siwis", "tom"} | ({"upmc-0"} if args.upmc else set())
        if (not args.tom or not args.kokoro or args.inverse or not isinstance(args.roles, dict)
                or len(args.roles) != len(voices) or set(args.roles.values()) != voices):
            parser.error("Attribuer chaque voix une seule fois et fournir les modèles correspondants.")
    elif args.upmc or (args.tom and args.kokoro):
        parser.error("Pour trois ou quatre voix, préciser --roles.")
    rows = {r["id"]: r for r in json.loads(args.inventory.read_text(encoding="utf8"))}
    # Les dialogues doivent avoir des répliques alternées, sans noms lus.
    for key in args.ids:
        row = rows[key]
        if not row["missing"] or row["kind"] not in ("mot", "titre", "co", "mission"):
            parser.error(f"Piste indisponible · {key}")
        if args.roles:
            lines = [s.partition(" — ") for s in row["text"].splitlines() if not re.fullmatch(r"\[.+\]", s)]
            if (row["kind"] != "mission" or not row.get("illustrated") or
                    {name for name, _, _ in lines} != set(args.roles) or any(not s for _, _, s in lines)):
                parser.error(f"Distribution à vérifier · {key}")
        elif args.kokoro or args.tom:
            lines = conversation(row).splitlines()
            if not row.get("dialogue") or len(lines) < 2 or not all(s.startswith("— ") for s in lines):
                parser.error(f"Dialogue à vérifier · {key}")
        elif row.get("dialogue") or "\n—" in row["text"] or args.inverse:
            parser.error(f"Prise à une voix impossible · {key}")
    args.output.mkdir(parents=True, exist_ok=True)
    voice = load_voice(args.model, model)
    second = load_second_voice(args.kokoro) if args.kokoro else load_voice(args.tom, TOM) if args.tom else None
    cast = None
    if args.roles:
        actors = {"siwis": (MODEL, voice), "ff_siwis": ("kokoro", second), "tom": (TOM, load_voice(args.tom, TOM))}
        if args.upmc:
            # Rejouer la prise validée des noms propres avec le même bruit initial.
            onnxruntime.set_seed(20)
            actors["upmc-0"] = (UPMC, load_voice(args.upmc, UPMC))
        cast = {name: actors[key] for name, key in args.roles.items()}
    for key in args.ids:
        render(rows[key], args.output, voice, second, args.inverse, model, bool(args.tom), cast)


if __name__ == "__main__":
    main()
