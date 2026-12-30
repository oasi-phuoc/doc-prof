"""Exporter le bilan des quatre compétences dans un classeur filtrable."""

import json
import sys
from pathlib import Path

import openpyxl as xl
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter as lett
from openpyxl.worksheet.properties import PageSetupProperties

navy, teal, ice, blue = "#182F49", "#006C67", "#E8F4F3", "#EDF3F8"


def wrap(s, n):
    return max(1, sum(1 + len(line) // n for line in str(s or "").split("\n")))


def tab(w, name, title, intro, cols, widths, rows, freeze="B5"):
    s = w.create_sheet(name)
    n = len(cols)
    s.sheet_view.showGridLines = False
    s.freeze_panes = freeze
    s.sheet_properties.pageSetUpPr = PageSetupProperties(fitToPage=True)
    s.page_setup.orientation = "landscape"
    s.page_setup.paperSize = s.PAPERSIZE_A3
    s.page_setup.fitToHeight = 0
    s.page_setup.fitToWidth = 1
    s.sheet_properties.tabColor = teal[1:]
    s.print_title_rows = "1:4"
    s.sheet_view.zoomScale = 80
    for i, k in enumerate(widths, 1):
        s.column_dimensions[lett(i)].width = k
    for i, text in [(1, title), (2, intro)]:
        s.merge_cells(start_row=i, start_column=1, end_row=i, end_column=n)
        c = s.cell(i, 1, text)
        c.font = Font(
            name="Calibri",
            size=15 if i == 1 else 11,
            color="FFFFFF" if i == 1 else navy[1:],
            bold=i == 1,
        )
        c.fill = PatternFill("solid", fgColor=navy[1:] if i == 1 else ice[1:])
        c.alignment = Alignment(vertical="center", wrap_text=True, indent=1)
        s.row_dimensions[i].height = 32 if i == 1 else 39
    s.row_dimensions[3].height = 6
    for j, r in enumerate([cols] + list(rows), 4):
        for column, x in enumerate(r, 1):
            c = s.cell(j, column)
            c.value = x
            if isinstance(x, str):
                c.data_type = "s"
            c.font = Font(
                name="Calibri",
                size=11,
                bold=j == 4 or column == 1,
                color=("FFFFFF" if j == 4 else teal[1:] if column == 1 else navy[1:]),
            )
            c.alignment = Alignment(wrap_text=True, vertical="center")
            c.fill = PatternFill(
                "solid", fgColor=(teal[1:] if j == 4 else "F1F5FA" if j % 2 else "FFFFFF")
            )
        s.row_dimensions[j].height = (
            35
            if j == 4
            else min(380, 12 + 16 * max(wrap(x, max(6, int(0.87 * ww))) for x, ww in zip(r, widths)))
        )
    s.auto_filter.ref = "A4:" + lett(n) + str(s.max_row)
    return s


def book():
    w = xl.Workbook()
    w.remove(w.active)
    return w


if len(sys.argv) not in (2, 3):
    raise SystemExit(
        "node scripts/bilan-competences-fle.cjs | python3 scripts/bilan-competences-fle.py bilan.xlsx [suivi.xlsx]"
    )
r = json.load(sys.stdin)
lessons = r["data"]
if not lessons or len({x["unit"] for x in lessons}) != len(lessons):
    raise ValueError("Bilan vide ou identifiants de leçon en double")
w = book()


def make(*args, freeze="C5"):
    s = tab(w, *args, freeze=freeze)
    for i in range(5, s.max_row + 1):
        s.row_dimensions[i].height = max(31, s.row_dimensions[i].height)
    return s


def color(s, cols):
    for k in cols:
        for i in range(5, s.max_row + 1):
            c = s.cell(i, k)
            if isinstance(c.value, int):
                c.fill = PatternFill(
                    "solid",
                    fgColor="DDF3E9" if c.value == 0 else "FBE4D5" if c.value >= 10 else "FFF0CE",
                )


def gap(row, k):
    return sum(max(0, 10 - x) for x in row[k])


def shortfall(row, k):
    return max(10 - row[k], 0)


def group(level):
    return [x for x in lessons if x["level"] == level or level == "Tout"]


def deficit(s, k):
    return sum(gap(x, k) for x in s)


def ready(s, k):
    return sum(min(x[k]) >= 10 for x in s)


def fill(k):
    return sum(shortfall(x, k) for x in lessons)


def coded(i):
    return f"{i:,}".replace(",", " ")


total = len(lessons)
a1 = group("A1")
illustrated = sum(x["poArt"] for x in a1)
po2 = sum(x["po2"] for x in a1)
brief = [
    [
        "Compréhension écrite",
        ready(lessons, "ce"),
        total,
        deficit(lessons, "ce"),
        "Documents",
        "Dix formats par leçon. Voir le détail des manques par type de document dans « Par format ».",
    ],
    [
        "Compréhension orale 1",
        ready(lessons, "co"),
        total,
        deficit(lessons, "co"),
        "Supports à proposer",
        "Sept genres. Un document commun à plusieurs thèmes est compté dans chaque menu où il peut être tiré.",
    ],
    [
        "Compréhension orale 2",
        sum(x["coScenes"] >= 10 for x in lessons),
        total,
        fill("coScenes"),
        "Liens thématiques",
        "Dialogues à proposer en priorité dans chaque leçon pour en avoir dix. Un même extrait peut convenir à plusieurs leçons.",
    ],
    [
        "Production écrite · textes",
        ready(lessons, "pe"),
        total,
        deficit(lessons, "pe"),
        "Sujets",
        "Dix situations, dix courriels et dix messages, emprunts compris. La feuille Correspondance distingue les sujets propres à la leçon.",
    ],
    [
        "Production écrite · images",
        sum(x["peArt"] >= 10 for x in lessons),
        total,
        fill("peArt"),
        "Situations à illustrer",
        "Le décompte vérifie la présence d’une image disponible dans la fiche élève standard. Il ne garantit pas son originalité.",
    ],
    [
        "Production orale 1 · cartes",
        sum(x["po1"] >= 10 for x in lessons),
        total,
        sum(shortfall(x, "po1") for x in lessons),
        "Scénarios",
        f"{r['roles']} objectifs de jeu distincts pour {coded(sum(x['po1'] for x in lessons))} situations. Revoir la variété des échanges.",
    ],
    [
        "Production orale 2 · scénarios",
        sum(x["po2"] >= 10 for x in a1),
        len(a1),
        sum(shortfall(x, "po2") for x in a1),
        "Scénarios A1",
        "Type 2 réservé à A1. " + str(po2) + " scénarios.",
    ],
    [
        "Production orale 2 · images",
        sum(x["poArt"] >= 10 for x in a1),
        len(a1),
        sum(shortfall(x, "poArt") for x in a1),
        "Séries de 4 images",
        "Sur "
        + str(po2)
        + " histoires A1, "
        + str(illustrated)
        + " sont illustrées. Il en reste "
        + str(po2 - illustrated)
        + " si on veut illustrer toutes les histoires.",
    ],
]
s = make(
    "Synthèse",
    "FLE   /   Le travail restant pour les quatre compétences",
    f"Seuil de 10 exemples par format et par leçon. Base de {len(a1)} sous-thèmes A1, {len(group('A2'))} A2 et {len(group('B1'))} leçons B1. La bibliothèque transversale B1 est exclue du dénominateur.",
    ["Compétence", "Au seuil", "Sur", "À compléter", "Unité", "Lecture du résultat"],
    [39, 13, 10, 16, 25, 80],
    brief,
    freeze="B5",
)
for i, (title, desc) in enumerate(
    [
        (
            "Écoute de scénario · type 2",
            f"{r['scenes']} dialogues illustrés mutualisés. Chaque tirage associe 4 extraits à 6 images. Un nouveau tirage peut réutiliser des extraits déjà vus. Voir Oral par leçon pour le nombre de pistes prioritaires.",
        ),
        (
            "Pistes de compréhension",
            f"{coded(r['audio'])} pistes distinctes dans les {total} leçons, {coded(r['withLibrary'])} avec la bibliothèque. {coded(r['temporary'])} sont provisoires et marquées pour remplacement. Les lacunes par genre concernent des contenus à enrichir.",
        ),
        (
            "Mises en situation",
            f"{r['missions'] - r['pendingArt']} missions illustrées sur {r['missions']} dans tout le catalogue. Les scènes de ces missions peuvent alimenter la production orale. Ne pas additionner les deux chantiers.",
        ),
        (
            "Interprétation",
            "Les nombres mesurent le menu et les fichiers disponibles. Un volume de 10 ne prouve ni la pertinence des distracteurs, ni la diversité pédagogique. Les exercices excédentaires ne compensent pas un autre format.",
        ),
        (
            "Ordre proposé",
            "Regrouper les besoins par sous-thème, en donnant la priorité à A1. Vérifier la pertinence de chaque support avant de le proposer dans plusieurs leçons.",
        ),
    ],
    14,
):
    s.merge_cells(start_row=i, start_column=2, end_row=i, end_column=6)
    for j, v in [(1, title), (2, desc)]:
        c = s.cell(i, j, v)
        c.alignment = Alignment(wrap_text=True, vertical="center", indent=1)
        c.font = Font(bold=j == 1, color=navy[1:], size=11)
        c.fill = PatternFill("solid", fgColor=(ice if i % 2 == 0 else blue)[1:])
    s.row_dimensions[i].height = 60
levels = ["A1", "A2", "B1", "Tout"]
summary = []
for k, n in [("ce", "Lecture"), ("co", "Écoute"), ("pe", "Écriture")]:
    for i, f in enumerate(r["genres"][k]):
        values = [[x[k][i] for x in group(level)] for level in levels]
        summary.append(
            [
                n,
                f,
                *[sum(max(10 - t, 0) for t in v) for v in values],
                sum(t >= 10 for t in values[-1]),
                sum(values[-1]),
            ]
        )
s = make(
    "Par format",
    "Les 20 formats   /   Écart au seuil",
    "Les quatre colonnes colorées indiquent les ajouts nécessaires. Seuil mesuré séparément dans chaque leçon. Les deux dernières colonnes décrivent le stock accessible.",
    [
        "Compétence",
        "Format",
        "À faire A1",
        "À faire A2",
        "À faire B1",
        "À faire en tout",
        "Leçons au seuil",
        "Documents proposés",
    ],
    [20, 36, 16, 16, 16, 19, 20, 23],
    summary,
)
color(s, [3, 4, 5, 6])
s = make(
    "Par leçon",
    f"{total} leçons   /   Travail restant",
    "Les nombres colorés indiquent ce qu’il faut encore ajouter pour atteindre 10 dans chaque format. Les illustrations de production orale 2 concernent seulement A1.",
    [
        "Niveau",
        "Leçon",
        "Lectures",
        "Écoutes 1",
        "Écoutes 2 · liens",
        "Écrits",
        "Images de départ PE",
        "Séries de 4 images PO 2",
        "Code",
    ],
    [13, 47, 16, 16, 16, 16, 21, 24, 32],
    [
        [
            x["level"],
            x["label"],
            gap(x, "ce"),
            gap(x, "co"),
            shortfall(x, "coScenes"),
            gap(x, "pe"),
            shortfall(x, "peArt"),
            shortfall(x, "poArt") if x["level"] == "A1" else "Hors A1",
            x["unit"],
        ]
        for x in lessons
    ],
)
color(s, range(3, 9))
for k, name in [
    ("ce", "Compréhension écrite"),
    ("co", "Compréhension orale"),
    ("pe", "Production écrite"),
]:
    cats = r["genres"][k]
    s = make(
        name,
        name + "   /   Ce qui manque par leçon",
        "Chaque cellule colorée indique les ajouts nécessaires. Vert = seuil atteint. Jaune = un à neuf ajouts. Orange = le format est à créer pour cette leçon.",
        ["Niveau", "Leçon", *cats, "Total à faire", "Disponibles", "Code"],
        [13, 42] + [21] * len(cats) + [17, 16, 27],
        [
            [x["level"], x["label"], *(max(10 - v, 0) for v in x[k]), gap(x, k), sum(x[k]), x["unit"]]
            for x in lessons
        ],
    )
    color(s, range(3, 3 + len(cats)))
specific = ready(lessons, "replies")
s = make(
    "Correspondance",
    "Production écrite   /   Répondre à un courriel ou à un message",
    f"{specific} leçons sur {total} ont au moins dix sujets de chaque type hors emprunts. Les deux niveaux d’un sujet comptent une fois. Les emprunts TCF restent accessibles dans le menu.",
    [
        "Niveau", "Leçon", "Courriels propres", "Messages propres", "Courriels TCF", "Messages TCF",
        "Courriels propres à ajouter", "Messages propres à ajouter", "Code",
    ],
    [13, 43, 19, 19, 18, 18, 23, 23, 27],
    [
        [
            x["level"], x["label"], *x["replies"],
            *(available - own for available, own in zip(x["pe"][1:], x["replies"], strict=True)),
            *(max(10 - n, 0) for n in x["replies"]), x["unit"],
        ]
        for x in lessons
    ],
)
color(s, [7, 8])
s = make(
    "Oral par leçon",
    "Cartes, récits et dialogues   /   Contenus disponibles",
    "Volumes disponibles par leçon. Les dialogues prioritaires de CO 2 sont complétés par des extraits du catalogue commun. La colonne H indique ce qui manque pour atteindre 10 histoires illustrées par sous-thème A1.",
    [
        "Niveau",
        "Leçon",
        "CO 2 · dialogues prioritaires",
        "PO 1 · scénarios",
        "PO 1 · objectifs distincts ici",
        "PO 2 · scénarios",
        "PO 2 · illustrés",
        "PO 2 · manque pour 10",
        "CO 2 · manque pour 10",
        "Code",
    ],
    [13, 42, 21, 17, 18, 17, 19, 22, 22, 26],
    [
        [
            x["level"],
            x["label"],
            x["coScenes"],
            x["po1"],
            x["goals"],
            x["po2"] or "—",
            x["poArt"] if x["po2"] else "—",
            shortfall(x, "poArt") if x["po2"] else "—",
            shortfall(x, "coScenes"),
            x["unit"],
        ]
        for x in lessons
    ],
)
color(s, [8, 9])
levels_table = []
for level in levels:
    rows = group(level)
    pop = [x for x in rows if x["level"] == "A1"]
    levels_table.append(
        [
            level,
            len(rows),
            deficit(rows, "ce"),
            deficit(rows, "co"),
            sum(shortfall(x, "coScenes") for x in rows),
            sum(max(10 - x["pe"][1], 0) for x in rows),
            sum(max(10 - x["pe"][2], 0) for x in rows),
            sum(shortfall(x, "peArt") for x in rows),
            sum(shortfall(x, "poArt") for x in pop) if pop else "Hors A1",
        ]
    )
s = make(
    "Par niveau",
    "Travail à prévoir par niveau",
    "Les chiffres expriment les manques au seuil de 10 supports par format et par leçon. Les deux dernières colonnes se rapportent à des contenus déjà rédigés.",
    [
        "Niveau",
        "Leçons",
        "Lectures",
        "Documents oraux type 1",
        "Écoutes 2 · liens",
        "Courriels à traiter",
        "Messages à traiter",
        "Situations PE à illustrer",
        "Séries PO de 4 images à créer",
    ],
    [15, 15, 18, 25, 20, 22, 22, 25, 26],
    levels_table,
    freeze="B5",
)
w.move_sheet(s, offset=1 - len(w.worksheets) + 1)
s = make(
    "Illustrations des écrits",
    "Production écrite   /   Situation illustrée",
    "Les sujets sont comptés par leçon. Les illustrations correspondent aux situations comportant au moins une image accessible dans le rendu élève. Le dernier chiffre est le nombre de sujets à illustrer pour en proposer dix.",
    ["Niveau", "Leçon", "Sujets rédigés", "Avec image", "Sans image", "Manque pour 10", "Code"],
    [13, 43, 19, 19, 19, 20, 32],
    [
        [
            x["level"],
            x["label"],
            x["pe"][0],
            x["peArt"],
            x["pe"][0] - x["peArt"],
            shortfall(x, "peArt"),
            x["unit"],
        ]
        for x in lessons
    ],
)
color(s, [6])
w.save(Path(sys.argv[1]))

def export_catalogue(path):
    catalogue = r["catalogue"]
    media = {x["id"]: x for x in r["media"]}
    if len(media) != r["missions"] or len(catalogue) != total + 1:
        raise ValueError("Inventaire des missions incomplet")
    refs = {key: ([], []) for key in media}
    for row in catalogue:
        for key in row["missions"]:
            levels, names = refs[key]
            if row["level"] not in levels:
                levels.append(row["level"])
            if row["label"] not in names:
                names.append(row["label"])

    def complete(key):
        return media[key]["illustrated"] and media[key]["audio"]

    def mark(value):
        return "Oui" if value else "À faire"

    def coverage(key):
        return f"{ready(lessons, key)} / {total}"

    family = [x for x in lessons if x["unit"] in ("a1-l02", "parente", "etatCivil")]
    family_ids = {m for row in family for m in row["missions"]}
    missing = [[x["level"], x["label"], title] for x in catalogue for title in x["missing"]]
    report = book()

    def page(name, title, note, headers, widths, rows, freeze="C5"):
        sheet = tab(report, name, title, note, headers, widths, rows, freeze)
        sheet.page_setup.paperSize = sheet.PAPERSIZE_A4
        sheet.oddFooter.center.text = "FLE   ·   &A     |     &P / &N"
        return sheet

    page(
        "Bilan", "FLE   /   Suivi du catalogue",
        f"{total} leçons de A1 à B1. La bibliothèque Communication B1 figure à part dans les onglets détaillés.",
        ["Périmètre", "Nombre", "Comment lire cet indicateur"], [33, 23, 82],
        [
            ["Missions rédigées", len(media), "Chaque mission distincte compte une fois, même si plusieurs menus la proposent."],
            ["Missions avec médias", f"{sum(map(complete, media))} / {len(media)}", "Huit visuels dédiés et un dialogue enregistré. L’onglet Missions distingue les deux contrôles."],
            ["Famille A1", f"{sum(map(complete, family_ids))} / {len(family_ids)}", "Missions avec médias sur la famille, la situation familiale et la famille élargie."],
            ["Lectures", coverage("ce"), "Au moins dix documents dans chacun des dix formats."],
            ["Écriture", coverage("pe"), "Au moins dix situations, dix courriels et dix messages. Ce nombre porte sur les textes."],
            ["Écoutes", coverage("co"), "Au moins dix documents dans chacun des sept genres, y compris les emprunts au catalogue."],
            ["Textes sans piste", len(missing), "Textes de compréhension orale en attente d’un fichier. Les dialogues de mission sont comptés séparément."],
            ["Voix provisoires", "70 %", "Voix de synthèse locales marquées pour remplacement par ElevenLabs."],
            ["Seuil par format", 10, "Le vert indique au moins dix supports, l’orange entre un et neuf et le rose aucun."],
        ], freeze="B5",
    )
    page(
        "Famille", "A1   /   Les liens et la situation familiale",
        "Documents et missions proposés dans chacun des trois sous-thèmes.",
        ["Niveau", "Sous-thème", "Lectures", "Écriture", "Écoutes", "Missions", "Avec les médias", "Pistes CO à faire"],
        [12, 36, 14, 14, 14, 15, 15, 16],
        [[x["level"], x["label"], sum(x["ce"]), sum(x["pe"]), sum(x["co"]), len(x["missions"]),
          sum(map(complete, x["missions"])), len(x["missing"])] for x in family],
    )
    for key, name, title in [
        ("ce", "Lectures", "Compréhension écrite"),
        ("pe", "Écriture", "Production écrite"),
        ("co", "Écoutes", "Compréhension orale"),
    ]:
        labels = r["genres"][key]
        sheet = page(
            name, title + "   /   Par format",
            "Un document partagé est compté dans chaque leçon concernée. La ligne Communication B1 porte sur sa banque propre, hors activités transversales.",
            ["Niveau", "Sous-thème", *labels, "Total", "Formats à 10 ou plus"],
            [12, 39] + [max(15, min(23, len(t))) for t in labels] + [11, 15],
            [[x["level"], x["label"], *x[key], sum(x[key]), f"{sum(a >= 10 for a in x[key])} / {len(labels)}"] for x in catalogue],
        )
        for row in sheet.iter_rows(min_row=5, min_col=3, max_col=len(labels) + 2):
            for c in row:
                c.fill = PatternFill("solid", fgColor="DDF3E9" if c.value >= 10 else "FFF0CE" if c.value else "FCE3E2")
    page(
        "À enregistrer", "Compréhension orale   /   Enregistrements manquants",
        "Textes de la banque sans fichier audio disponible.",
        ["Niveau", "Sous-thème", "Texte à enregistrer"], [14, 44, 76], missing,
    )
    sheet = page(
        "Missions", "Mises en situation   /   État des supports",
        "Contrôle des huit illustrations et du fichier audio de chaque mission. La validation pédagogique reste distincte.",
        ["Niveau", "Sous-thème", "Mission", "8 visuels", "Dialogue audio", "Identifiant"], [14, 37, 69, 15, 16, 35],
        [[" / ".join(levels), " • ".join(names), media[k]["title"], mark(media[k]["illustrated"]),
          mark(media[k]["audio"]), k] for k, (levels, names) in refs.items()],
    )
    for row in sheet.iter_rows(min_row=5, min_col=4, max_col=5):
        for c in row:
            c.fill = PatternFill("solid", fgColor="DDF3E9" if c.value == "Oui" else "FFF0CE")
    report.save(path)


if len(sys.argv) == 3:
    export_catalogue(Path(sys.argv[2]))
