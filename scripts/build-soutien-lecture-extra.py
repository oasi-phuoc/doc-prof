#!/usr/bin/env python3
"""Repère les mots Voc courants (A1–B1) absents de la banque lecture.

Affiche les nouvelles entrées à transcrire, sans écraser les lectures validées.
"""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LECTURE = ROOT / "src" / "francais" / "soutien" / "lecture-word-items.ts"
VOCAB_DIR = ROOT / "src" / "francais" / "vocab-banks"
OUT = ROOT / "src" / "francais" / "soutien" / "lecture-word-items-extra.ts"


def load_vocab_labels() -> list[str]:
    labels: list[str] = []
    for path in sorted(VOCAB_DIR.glob("fr-*.ts")):
        text = path.read_text(encoding="utf-8")
        for m in re.finditer(
            r'\{\s*"id"\s*:\s*"[^"]+"\s*,\s*"label"\s*:\s*"([^"]+)"', text
        ):
            lab = m.group(1).strip()
            if not lab or " " in lab:
                continue
            labels.append(lab)
    # Uniques, ordre stable
    seen: set[str] = set()
    out: list[str] = []
    for lab in labels:
        key = lab.lower()
        if key in seen:
            continue
        seen.add(key)
        out.append(lab)
    return out


def main() -> None:
    existing = {m.lower() for m in re.findall(r'label:\s*"([^"]+)"', LECTURE.read_text(encoding="utf-8"))}
    # Aussi les extras déjà générés
    if OUT.exists():
        existing |= {
            m.lower()
            for m in re.findall(r'label:\s*"([^"]+)"', OUT.read_text(encoding="utf-8"))
        }

    for word in load_vocab_labels():
        if word.lower() not in existing and len(word) >= 2 and not any(ch.isdigit() for ch in word):
            print(word)


if __name__ == "__main__":
    main()
