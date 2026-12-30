"""Synchroniser les quantités et les exercices, sans modifier les décisions de relecture."""
import argparse
import csv
import json
from pathlib import Path
import subprocess
import textwrap
from collections import Counter
from tempfile import NamedTemporaryFile

from openpyxl import load_workbook


ROOT = Path(__file__).resolve().parents[1]
FOLDER = ROOT / 'docs/grammaire/refonte-a1-b1'
BOOK = FOLDER / 'Repartition-grammaire-A1-B1.xlsx'


def bank():
    # Lire les mêmes tâches que la fiche, y compris les variantes et les codes A/B.
    export = """
    const {root, load} = require('./scripts/gattegno-loader.cjs')
    const path = root + '/src/fle/grammaire/contextes'
    const {contextItems, contextPractice} = load(path)
    const cases = load(path+'/objectifs.json').map(({id, bank}) => {
      const practiceQuantity = contextPractice(id).pool.questions.length
      return [id, bank, contextItems({context:id, practiceQuantity})]
    })
    console.log(JSON.stringify(cases))
    """
    output = subprocess.check_output(['node', '-e', export], cwd=ROOT)
    with (FOLDER / 'Banques-grammaire.csv').open(encoding='utf-8-sig', newline='') as source:
        rows = list(csv.DictReader(source, delimiter=';'))
    exercises, counts = [], Counter()
    for meta, (code, key, tasks) in zip(rows, json.loads(output), strict=True):
        if code != meta['Fiche'] or key != meta['Banque'] or not tasks or code in counts:
            raise ValueError(f'Vérifier le registre pour {code}')
        counts[code] = len(tasks)
        for task in tasks:
            exercises.append([
                task['id'], meta['Niveau'], meta['Sous-thème'], meta['Notion travaillée'],
                key, task['title'], task['prompt'], task['answer'], task['note'],
                meta['Repère grammatical'],
            ])
    if len({row[0] for row in exercises}) != len(exercises):
        raise ValueError('Code d’exercice en double')
    return exercises, counts


def update(path, check):
    exercises, counts = bank()
    book = load_workbook(path)
    changed = []

    def write(cell, value):
        if cell.value != value:
            changed.append(f'{cell.parent.title} {cell.coordinate}')
            cell.value = value
            if isinstance(value, str):
                cell.data_type = 's'

    summary = book['Lecture']
    write(summary['B8'], f'{len(exercises)} exercices corrigés dans {len(counts)} banques du générateur.')
    write(summary['C8'], 'Les colonnes « Exercices » indiquent la quantité disponible par objectif. La validation pédagogique reste séparée.')
    summary.row_dimensions[8].height = 45
    seen = set()
    for level in ['A1', 'A2', 'B1']:
        sheet = book[level]
        if sheet['P4'].value not in (None, 'Exercices'):
            raise ValueError(f'Colonne P déjà utilisée dans {level}')
        sheet.column_dimensions['P'].width = 16
        sheet.auto_filter.ref = f'A4:P{sheet.max_row}'
        for n in range(4, sheet.max_row + 1):
            code = sheet.cell(n, 1).value
            if n > 4:
                if code in seen or code not in counts:
                    raise ValueError(f'Vérifier les objectifs de {level} pour {code}')
                seen.add(code)
            cell = sheet.cell(n, 16)
            cell._style = sheet.cell(n, 1)._style
            write(cell, 'Exercices' if n == 4 else counts[code])
    if seen != counts.keys():
        raise ValueError('Objectifs absents du classeur')
    sheet = book['Exercices']
    if sheet.max_row > 4 + len(exercises):
        raise ValueError('Le nombre d’exercices a diminué. Vérifier les anciennes sélections.')
    write(sheet['A1'], 'Grammaire en contexte    /    Consignes et corrigés du générateur')
    write(sheet['A2'], 'A et B correspondent aux deux exemples du cahier. Les cas suivants sont numérotés à partir de 3. Les images sont disponibles dans le générateur.')
    for i, fields in enumerate(exercises, 5):
        lines = 1
        for j, value in enumerate(fields, 1):
            cell = sheet.cell(i, j)
            cell._style = sheet.cell(5 + (i - 5) % 2, j)._style
            write(cell, value)
            width = int(sheet.column_dimensions[cell.column_letter].width * .82)
            lines = max(lines, sum(max(1, len(textwrap.wrap(line, width))) for line in value.splitlines()))
        sheet.row_dimensions[i].height = max(44, 16 * lines + 12)
    sheet.auto_filter.ref = f'A4:J{sheet.max_row}'
    if check:
        if changed:
            raise SystemExit('Suivi à actualiser dès ' + changed[0])
    elif changed:
        with NamedTemporaryFile(dir=path.parent, suffix='.xlsx', delete=False) as tmp:
            target = Path(tmp.name)
        try:
            book.save(target)
            target.replace(path)
        finally:
            target.unlink(missing_ok=True)
    print(f'{len(counts)} objectifs, {len(exercises)} exercices. Répartition par taille de banque',
          dict(sorted(Counter(counts.values()).items())))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Comparer le contenu sans écrire.')
    update(BOOK, parser.parse_args().check)
