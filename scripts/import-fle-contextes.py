"""Actualise les deux tâches de chaque objectif depuis le cahier de grammaire FLE."""
import argparse
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'docs/grammaire/refonte-a1-b1/Banques-grammaire.csv'
TARGET = ROOT / 'src/fle/grammaire/contextes/objectifs.json'


def collect():
    with SOURCE.open(encoding='utf-8-sig', newline='') as file:
        rows = csv.DictReader(file, delimiter=';')
        for row in rows:
            yield {
                'id': row['Fiche'],
                'bank': row['Banque'],
                'unit': row['Identifiant'],
                'title': row['Notion travaillée'],
                'format': row['Exemple'],
                'first': [row[key] for key in ('Consigne élève et données', 'Réponse possible', 'À vérifier dans le corrigé')],
                'second': [row[key] for key in ('Titre du nouvel exercice', 'Support et consigne', 'Corrigé du nouvel exercice', 'Contrôle de distinction')],
            }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Vérifier la synchronisation sans écrire.')
    rows = list(collect())
    if len({r['id'] for r in rows}) != len(rows) or len({r['bank'] for r in rows}) != len(rows):
        raise SystemExit('Identifiant ou banque en double')
    result = json.dumps(rows, ensure_ascii=False, indent=2) + '\n'
    if parser.parse_args().check:
        if result != TARGET.read_text(encoding='utf-8'):
            raise SystemExit('Exécuter python3 scripts/import-fle-contextes.py')
    else:
        TARGET.write_text(result, encoding='utf-8')


if __name__ == '__main__':
    main()
