#!/usr/bin/env python3
"""Produit les scènes et les plans élève et corrigé depuis les cas du catalogue."""

import argparse
import itertools
import json
from pathlib import Path

from logistique_drawing import ANSWER, INK, LINE, PALETTES, Drawing, font, mix, projection


ROOT = Path(__file__).resolve().parents[1]
BANK = ROOT / "src/logistique/banks/plans-3d"
GREEN = ("#dbead7", "#6a8d72", "#a7c4a5")
BLUE = ("#d7ecf8", "#5a839e", "#9bc1d8")
WOOD = ("#f4d7a8", "#a77146", "#d6a475")
STEEL = ("#e7edf2", "#7d96a9", "#aec0cf")
RED = ("#f3c7b7", "#a14b3e", "#d8846f")
VIOLET = ("#e6def5", "#7e64a3", "#b2a0cd")
TINTS = [PALETTES["A"], BLUE, GREEN, VIOLET]
FLOORS = {
    "entrepot": ("#e7edf0", "#9eafb9", "#bdcbd3"),
    "quai": ("#e4ebf1", "#869fb3", "#a2b6c5"),
    "atelier": ("#eee8dd", "#ae9e8b", "#c5b6a1"),
    "bureau": ("#eee7f4", "#a18eae", "#c2afcc"),
    "reseau": ("#e5eee2", "#a3b39e", "#bdcdb8"),
}
LAYOUTS = {
    "entrepot": [(0.35, .29), (3.1, .29), (0.35, 2.25), (3.1, 2.25)],
    "quai": [(0.35, .29), (3.1, .29), (3.1, 2.25), (0.35, 2.25)],
    "atelier": [(0.35, .29), (0.35, 2.25), (3.1, 2.25), (3.1, .29)],
    "bureau": [(0.35, 2.25), (0.35, .29), (3.1, .29), (3.1, 2.25)],
    "reseau": [(0.35, .29), (3.1, 2.25), (0.35, 2.25), (3.1, .29)],
}
CODES = "ABCD"


def correction(case):
    marks = {ref: str(index) for index, ref in enumerate(case.get("route", ""), 1)}
    marks.update(case.get("marks", {}))
    return marks


def rectangle(iso, x, y, width, depth, z=0):
    return [iso(x, y, z), iso(x + width, y, z), iso(x + width, y + depth, z), iso(x, y + depth, z)]


def prop(picture, iso, kind, x, y, colors):
    def box(dx, dy, z, w, d, h, scheme=colors):
        picture.box(iso, (x + dx, y + dy, z), (w, d, h), scheme)

    def line(points, color=INK, width=3):
        picture.d.line([iso(x + dx, y + dy, z) for dx, dy, z in points], fill=color, width=width)

    def wheels(spots, y_offset, z):
        for dx in spots:
            px, py = iso(x + dx, y + y_offset, z)
            picture.d.ellipse((px - 14, py - 12, px + 14, py + 12), fill=INK)
            picture.d.ellipse((px - 6, py - 5, px + 6, py + 5), fill="#c1ced7")

    if kind == "sortie-obstruee":
        prop(picture, iso, "porte", x, y, GREEN)
        box(.47, .60, 0, .54, .35, .42, WOOD)
        box(1.03, .61, 0, .41, .34, .30, WOOD)
    elif kind == "fuite":
        picture.d.polygon([iso(x + dx, y + dy) for dx, dy in
                           [(.52, .42), (.68, .28), (1.14, .30), (1.46, .60), (1.11, .80), (.74, .65)]],
                          fill="#6eaac2", outline=INK, width=2)
        box(.08, .15, 0, .54, .50, .54, RED)
        line([(.22, .66, .31), (.48, .66, .31)], "#ffffff", 6)
    elif kind == "chemin":
        picture.d.polygon(rectangle(iso, x + .12, y + .11, 1.32, .77), fill="#dcf0df", outline=GREEN[1], width=3)
        for dx in (.18, .44, .70, .96, 1.22):
            line([(dx, .16, .02), (dx, .83, .02)], "#ffffff", 6)
    elif kind == "colis-abime":
        box(.34, .13, 0, .89, .66, .58, WOOD)
        picture.d.polygon([iso(x + dx, y + dy, z) for dx, dy, z in
                           [(.34, .51, .58), (.58, .79, .58), (.34, .79, .32)]], fill="#8d5c41", outline=INK)
        line([(.34, .79, .26), (.54, .79, .13), (.62, .79, .19)], BLUE[1], 5)
    elif kind == "palette":
        picture.pallet(iso, (x + .15, y + .12, 0), .86, None, colors, height=.47)
    elif kind in {"colis", "bacs"}:
        if kind == "colis":
            box(.1, .1, 0, .75, .64, .43, WOOD)
            box(.22, .14, .43, .53, .5, .27, colors)
            box(.89, .21, 0, .45, .49, .31, WOOD)
            line([(.47, .15, .71), (.47, .64, .71)], "#f9efdd", 7)
        else:
            for dx in (.07, .76):
                box(dx, .1, 0, .64, .67, .29)
                box(dx + .06, .17, .29, .52, .53, .018, STEEL)
    elif kind in {"rayonnage", "froid"}:
        if kind == "froid":
            box(.18, .12, 0, 1.02, .62, 1.26, BLUE)
            line([(.21, .75, .70), (1.17, .75, .70)], INK, 4)
            line([(.96, .76, .59), (.96, .76, .45)], "#ffffff", 7)
            line([(.96, .76, .93), (.96, .76, .79)], "#ffffff", 7)
        else:
            for z in (.06, .65):
                box(.04, .11, z, 1.38, .66, .08, WOOD)
                box(.19, .18, z + .08, .46, .4, .31)
                box(.77, .17, z + .08, .47, .43, .28, STEEL)
            for dx, dy in itertools.product((.04, 1.39), (.09, .77)):
                box(dx, dy, 0, .05, .05, 1.23, BLUE)
    elif kind in {"camion", "rail", "chariot"}:
        if kind == "chariot":
            box(.18, .18, .12, .62, .52, .38)
            box(.69, .25, .10, .08, .40, .87, STEEL)
            box(.74, .24, .1, .54, .07, .05, STEEL)
            box(.74, .58, .1, .54, .07, .05, STEEL)
            wheels([.28, .64], .69, .09)
        else:
            if kind == "rail":
                for dy in (.05, .84):
                    line([(0, dy, .015), (1.49, dy, .015)], "#637588", 5)
            box(.03, .19, .12, 1.47, .55, .12, STEEL)
            box(.03, .19, .24, .46, .55, .52, BLUE)
            box(.56, .19, .24, .94, .55, .59, colors)
            line([(.09, .75, .59), (.40, .75, .59)], "#d9f1ff", 9)
            wheels([.28, .62, 1.25], .75, .13)
    elif kind == "depot":
        box(.09, .08, 0, 1.26, .76, .79, BLUE)
        box(.05, .03, .79, 1.34, .89, .1, STEEL)
        box(.29, .84, 0, .83, .035, .58, colors)
        line([(.29, .88, .36), (1.12, .88, .36)], "#f1f6fa", 4)
    elif kind in {"quai", "porte", "conteneur"}:
        box(.05, .06, 0, 1.39, .71, .12, STEEL)
        box(.15, .06, .12, 1.19, .34, .86, BLUE if kind == "quai" else colors)
        panel = BLUE if kind == "conteneur" else STEEL
        box(.37, .4, .12, .76, .03, .66, panel)
        if kind != "porte":
            for z in (.27, .39, .51, .63):
                line([(.38, .44, z), (1.11, .44, z)], panel[1], 2)
        else:
            line([(.91, .45, .48), (1.03, .45, .48)], "#fff9e6", 6)
    elif kind in {"bureau", "atelier", "comptoir", "lecteur", "feuille", "poste"}:
        counter = kind in {"atelier", "comptoir"}
        for dx, dy in itertools.product((.13, 1.25), (.16, .69)):
            box(dx, dy, 0, .09, .09, .51, STEEL)
        box(.08, .1, .5, 1.31, .67, .09, WOOD)
        if counter:
            box(.12, .12, .59, .41, .4, .30, colors)
            box(.7, .22, .59, .49, .36, .19, STEEL)
        elif kind == "feuille":
            box(.25, .21, .59, .56, .39, .04, STEEL)
            for dy in (.3, .4, .5):
                line([(.34, dy, .64), (.7, dy, .64)], BLUE[1], 3)
            box(.88, .24, .59, .2, .29, .23, colors)
        else:
            box(.53, .16, .59, .08, .1, .2, STEEL)
            box(.25, .11, .76, .70, .06, .35, BLUE)
            line([(.34, .18, .95), (.84, .18, .95)], "#ffffff", 5)
            box(.36, .44, .59, .49, .16, .025, STEEL)
            if kind == "lecteur":
                box(.98, .35, .59, .19, .27, .14, RED)
    elif kind in {"convoyeur", "barriere", "panneau"}:
        if kind == "convoyeur":
            box(.03, .11, .23, 1.48, .57, .13, STEEL)
            for dx in (.12, .35, .58, .81, 1.04, 1.27):
                line([(dx, .14, .37), (dx, .65, .37)], "#ffffff", 6)
            box(.51, .21, .37, .46, .40, .28, WOOD)
        else:
            for dx in (.19, 1.26):
                box(dx, .31, 0, .08, .1, .67, STEEL)
            box(.15, .29, .45, 1.24, .09, .24, RED if kind == "barriere" else colors)
            for dx in (.29, .58, .87, 1.16):
                line([(dx, .395, .48), (dx + .12, .395, .65)], "#fff3c9", 5)
    elif kind in {"avion", "bateau"}:
        if kind == "avion":
            line([(.10, .44, .27), (1.38, .44, .27)], BLUE[1], 18)
            picture.d.polygon([iso(x + dx, y + dy, .27) for dx, dy in
                               [(1.16, .41), (.53, .02), (.36, .04), (.56, .44), (.38, .89), (.58, .88)]],
                              fill=BLUE[0], outline=INK, width=2)
            line([(.15, .44, .29), (.09, .44, .62)], BLUE[1], 9)
        else:
            picture.d.polygon([iso(x + dx, y + dy) for dx, dy in
                               [(-.06, 0), (1.54, 0), (1.54, .88), (-.06, .88)]], fill=BLUE[2])
            box(.14, .18, .02, 1.18, .55, .19, STEEL)
            box(.69, .25, .21, .51, .41, .32, colors)
            box(.22, .28, .21, .32, .31, .47, BLUE)
    elif kind in {"vrac", "dechets", "produit", "batterie"}:
        for index, (dx, dy) in enumerate([(.11, .13), (.79, .17)]):
            scheme = (GREEN, BLUE)[index] if kind == "dechets" else colors
            if kind == "vrac":
                box(dx, dy, 0, .61, .58, .34 + .13 * index, WOOD)
            else:
                box(dx, dy, 0, .57, .59, .51, scheme)
                box(dx - .02, dy - .01, .50, .61, .61, .06, STEEL)
                line([(dx + .14, dy + .61, .33), (dx + .44, dy + .61, .33)], "#ffffff", 6)
    elif kind == "client":
        box(.16, .39, .18, 1.11, .38, .13, STEEL)
        for dx, coat in ((.35, colors), (.92, BLUE)):
            box(dx, .10, 0, .24, .22, .64, coat)
            px, py = iso(x + dx + .12, y + .21, .77)
            picture.d.ellipse((px - 12, py - 15, px + 12, py + 12), fill="#c49a78", outline=INK, width=2)
    else:
        raise ValueError(f"Élément de plan inconnu : {kind}")


def draw_van(case, corrected, overhead):
    picture = Drawing()
    marks = correction(case) if corrected else {}
    if overhead:
        picture.d.rounded_rectangle((126, 160, 1141, 397), radius=18, fill=BLUE[0], outline=INK, width=4)
        picture.tag((208, 279), "Cabine", size=29)
        for index, (code, station) in enumerate(zip(CODES, case["stations"])):
            x = 316 + index * 268
            fill = "#dbede0" if code in marks else TINTS[index][0]
            picture.d.rectangle((x, 177, x + 249, 378), fill=fill, outline=INK, width=3)
            picture.tag((x + 124, 214), code, size=29)
            picture.text((x + 124, 268), station[0], 25, bold=True)
            if code in marks:
                picture.tag((x + 124, 326), marks[code], ink=ANSWER, outline=ANSWER)
            else:
                picture.d.line([(x + 59, 332), (x + 189, 332)], fill=LINE, width=3)
        picture.arrow((1003, 441), (1125, 441))
        picture.tag((920, 445), "Sortie", size=28)
    else:
        view = projection((385, 194), (166, 38), (-96, 58), 114)
        picture.box(view, (-.99, -.07, -.17), (1.03, 1.55, .89), BLUE)
        picture.d.polygon([view(-.87, 1.49, .38), view(-.29, 1.49, .38), view(-.29, 1.49, .60),
                           view(-.8, 1.49, .60)], fill="#ebf5fa", outline=INK, width=2)
        picture.box(view, (0, 0, -.2), (3.8, 1.5, .2), STEEL)
        picture.box(view, (0, 0, 0), (3.8, .035, .73), BLUE)
        for index, code in enumerate(CODES[:3]):
            x = index * 1.26
            tint = TINTS[index]
            picture.d.polygon(rectangle(view, x, .04, 1.25, 1.42), fill=tint[0], outline=INK, width=2)
            if code in marks:
                prop(picture, view, "bacs", x + .12, .41, tint)
            label = f"{code} · {marks[code]}" if code in marks else code
            picture.tag(view(x + .63, 1.52, .05), label, size=28, ink=ANSWER if code in marks else INK)
        for x in (-.64, .55, 3.14):
            a, b = view(x, 1.52, -.20)
            picture.d.ellipse((a - 25, b - 11, a + 25, b + 31), fill=INK)
            picture.d.ellipse((a - 11, b + 1, a + 11, b + 21), fill=STEEL[2])
        picture.tag((143, 209), "Cabine", size=30)
        picture.arrow((1010, 413), (930, 426))
        picture.tag((1108, 407), "Portes arrière", size=29)
    return picture.image


def drawings(case, corrected, overhead=False):
    if case["layout"] == "fourgon":
        return draw_van(case, corrected, overhead)
    picture = Drawing()
    layout = case["layout"]
    view = projection((436, 83), (134, 32), (-93, 49), 84)
    stations = dict(zip(CODES, case["stations"]))
    places = dict(zip(stations, LAYOUTS[layout]))
    marks = correction(case) if corrected else {}

    if overhead:
        anchors = {ref: (222 if x < 2 else 824, 60 if y < 1 else 295) for ref, (x, y) in places.items()}
        for ref, (x, y) in anchors.items():
            color = "#deefe4" if ref in marks else TINTS[CODES.index(ref)][0]
            picture.d.rounded_rectangle((x, y, x + 270, y + 164), radius=13, fill=color, outline=INK, width=3)
            picture.tag((x + 135, y + 31), ref, size=29)
            name = stations[ref][0]
            name_size = next(size for size in range(25, 14, -1) if font(size, True).getlength(name) <= 248)
            picture.text((x + 135, y + 78), name, name_size, bold=True)
            if ref in marks:
                picture.tag((x + 135, y + 128), marks[ref], size=26, ink=ANSWER, outline=ANSWER)
            else:
                picture.d.line([(x + 80, y + 135), (x + 190, y + 135)], fill=LINE, width=3)
        points = {ref: (x + 135, y + 82) for ref, (x, y) in anchors.items()}
    else:
        picture.box(view, (-.12, -.12, -.21), (5.48, 3.81, .21), FLOORS[layout])
        if layout != "bureau":
            strip = rectangle(view, .28, 1.53, 4.68, .54)
            picture.d.polygon(strip, fill="#d9e3e8" if layout == "quai" else "#f8f8ed", outline=LINE)
            for step in range(6):
                x = .42 + .76 * step
                picture.d.line([view(x, 1.81), view(x + .46, 1.81)], fill="#a6b7c1", width=3)
        points = {ref: view(x + .92, y + 1.31, .05) for ref, (x, y) in places.items()}
        for ref, (x, y) in sorted(places.items(), key=lambda item: sum(item[1])):
            tint = TINTS[CODES.index(ref)]
            picture.d.polygon(rectangle(view, x, y, 1.76, 1.18, .01),
                              fill="#dceee2" if ref in marks else tint[0], outline=ANSWER if ref in marks else LINE, width=3)
            prop(picture, view, stations[ref][1], x + .14, y + .18, tint)

    if corrected:
        route = case.get("route", "")
        for first, second in zip(route, route[1:]):
            origin, target = points[first], points[second]
            if overhead:
                dx, dy = abs(origin[0] - target[0]), abs(origin[1] - target[1])
                inset = min(143 / dx if dx else 1, 90 / dy if dy else 1)
                start, end = mix(origin, target, inset), mix(origin, target, 1 - inset)
            else:
                start, end = mix(origin, target, .27), mix(origin, target, .72)
            picture.arrow(start, end, ANSWER, 6)
    if not overhead:
        for ref, (x, y) in points.items():
            label = ref if ref not in marks else f"{ref} · {marks[ref]}"
            picture.tag((x, y), label, size=29, ink=ANSWER if ref in marks else INK,
                        outline=ANSWER if ref in marks else LINE)
        legend = "   ·   ".join(f"{ref}  {name}" for ref, (name, _, _) in stations.items())
        legend_size = next(size for size in range(29, 16, -1) if font(size, True).getlength(legend) <= 1180)
        picture.text((640, 509), legend, legend_size, bold=True)
    return picture.image


def render(output, themes):
    for path in sorted(BANK.glob("*.json")):
        if themes and path.stem not in themes:
            continue
        for case in json.loads(path.read_text(encoding="utf-8")):
            module = case["module"]
            directory = output / path.stem / module / "commun"
            directory.mkdir(parents=True, exist_ok=True)
            views = [("scene", False), ("plan", True)] if case.get("plan") else [("scene", False)]
            for view, overhead in views:
                for version in ("eleve", "corrige"):
                    image = drawings(case, version == "corrige", overhead)
                    image.save(directory / f"log-{module}-cas-3d-{view}-{version}-schema-v001.webp", quality=94, method=6)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / "public/assets/logistique")
    parser.add_argument("--theme", action="append", help="Limite le rendu à ce thème, par exemple 300.")
    options = parser.parse_args()
    render(options.output, options.theme)
