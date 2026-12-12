#!/usr/bin/env python3
"""Dessine les plans élève et les corrigés des pilotes depuis la banque JSON."""

import argparse
from functools import cache
import json
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/logistique/banks/pilotes-3d.scenarios.json"
WIDTH, HEIGHT = 1280, 540
INK = "#19354a"
PAPER = "#f7fafc"
LINE = "#9ab1c2"
BLUE = "#21638a"
ANSWER = "#186346"
WOOD = ("#e7b980", "#aa754a", "#c6925e")
PALETTES = {
    "A": ("#fadea0", "#b47b2d", "#dba34c"),
    "B": ("#b7dde9", "#447f98", "#76b4ca"),
    "C": ("#cde5c3", "#557e50", "#8cad7c"),
}
FONTS = Path("/usr/share/fonts/truetype/dejavu")


@cache
def font(size, bold=False):
    return ImageFont.truetype(str(FONTS / ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf")), size)


def mix(a, b, fraction):
    return tuple(x + (y - x) * fraction for x, y in zip(a, b))


class Drawing:
    def __init__(self):
        self.image = Image.new("RGB", (WIDTH, HEIGHT), PAPER)
        self.d = ImageDraw.Draw(self.image)

    def text(self, point, text, size=31, *, fill=INK, bold=False):
        self.d.text(point, text, anchor="mm", font=font(size, bold), fill=fill)

    def tag(self, point, text, *, size=28, fill="#ffffff", outline=LINE, ink=INK):
        x, y = point
        half = font(size, True).getlength(text) / 2 + 13
        self.d.rounded_rectangle((x - half, y - size * .65, x + half, y + size * .65),
                                 radius=10, fill=fill, outline=outline, width=2)
        self.text(point, text, size, fill=ink, bold=True)

    def arrow(self, start, end, color=BLUE, width=7):
        self.d.line([start, end], fill=color, width=width)
        x, y = end
        angle = math.atan2(y - start[1], x - start[0])
        pts = [(x - 17 * math.cos(angle + delta), y - 17 * math.sin(angle + delta)) for delta in (-.58, .58)]
        self.d.polygon([end, *pts], fill=color)

    def box(self, iso, xyz, dimensions, colors):
        x, y, z = xyz
        w, depth, h = dimensions
        p000, p100 = iso(x, y, z), iso(x + w, y, z)
        p010, p110 = iso(x, y + depth, z), iso(x + w, y + depth, z)
        p001, p101 = iso(x, y, z + h), iso(x + w, y, z + h)
        p011, p111 = iso(x, y + depth, z + h), iso(x + w, y + depth, z + h)
        self.d.polygon([p010, p110, p111, p011], fill=colors[1], outline=INK, width=2)
        self.d.polygon([p100, p110, p111, p101], fill=colors[2], outline=INK, width=2)
        self.d.polygon([p001, p101, p111, p011], fill=colors[0], outline=INK, width=2)

    def pallet(self, iso, xyz, width, label, colors, height=.52):
        x, y, z = xyz
        self.box(iso, xyz, (1.05, width, .1), WOOD)
        self.box(iso, (x + .035, y + .035, z + .10), (.98, width - .07, height), colors)
        self.d.line([iso(x + .50, y + .04, z + .10 + height), iso(x + .50, y + width - .035, z + .10 + height)],
                    fill=colors[1], width=3)
        if label:
            self.tag(iso(x + .57, y + width / 2, z + .14 + height), label, size=24)


def projection(origin, u, v, z_scale):
    return lambda x, y, z=0: (origin[0] + u[0] * x + v[0] * y,
                             origin[1] + u[1] * x + v[1] * y - z_scale * z)


def truck_iso(scene, corrected):
    picture = Drawing()
    iso = projection((468, 214), (141, 34), (-82, 46), 112)
    length = scene["rows"] * scene["slotLength"] / 100
    width = sum(lane["width"] for lane in scene["lanes"]) / 100
    box = {unit["id"]: unit for unit in scene["pallets"]}
    picture.box(iso, (-1.36, -.12, -.32), (1.45, width + .19, .27), ("#b8d4e6", "#3c637d", "#628eab"))
    picture.box(iso, (-1.28, -.08, -.05), (1.14, width + .11, .77), ("#a9cfe2", "#40799c", "#629aba"))
    picture.d.polygon([iso(-1.22, width + .03, .48), iso(-.57, width + .03, .48),
                       iso(-.57, width + .03, .66), iso(-1.20, width + .03, .66)],
                      fill="#dfedf5", outline=INK, width=2)
    picture.box(iso, (0, 0, -.28), (length, width, .28), ("#f4f7f9", "#6c859a", "#98acba"))
    picture.box(iso, (0, 0, 0), (length, .04, .69), ("#e8f1f8", "#b4cada", "#a4bacb"))
    picture.box(iso, (0, 0, 0), (.04, width, .69), ("#e8f1f8", "#b4cada", "#a4bacb"))
    for i in (.52, length - .77, length - .32):
        x, y = iso(i, width, -.32)
        picture.d.ellipse((x - 32, y - 17, x + 25, y + 31), fill="#24394b", outline=INK, width=3)
        picture.d.ellipse((x - 14, y - 4, x + 10, y + 19), fill="#b1c1ca")
    x, y = iso(-.88, width, -.31)
    picture.d.ellipse((x - 30, y - 17, x + 21, y + 27), fill="#24394b", outline=INK, width=3)
    picture.d.ellipse((x - 14, y - 5, x + 7, y + 16), fill="#b1c1ca")
    y = 0
    for lane_index, lane in enumerate(reversed(scene["lanes"])):
        lane_width = lane["width"] / 100
        for row in range(1, scene["rows"] + 1):
            x = (row - 1) * scene["slotLength"] / 100
            x2 = x + scene["slotLength"] / 100
            corners = [iso(x, y), iso(x2, y), iso(x2, y + lane_width), iso(x, y + lane_width)]
            picture.d.polygon(corners, fill=("#e8f3f6", "#f8f1e5")[lane_index], outline=LINE, width=3)
            tag = f"{lane['id']}{row}"
            if corrected:
                pallet = box[scene["placement"][tag]]
                picture.pallet(iso, (x + .075, y + .03, 0), pallet["width"] / 100 - .06,
                               pallet["id"], PALETTES[pallet["stop"]])
            else:
                picture.tag(iso((x + x2) / 2, y + lane_width / 2), tag)
        y += lane_width
    for y in (.02, width - .06):
        picture.box(iso, (length - .05, y, 0), (.045, .04, .65), ("#e8f1f8", "#b4cada", "#a4bacb"))
    picture.tag((222, 315), "Cabine", size=29)
    picture.arrow((965, 446), (877, 416))
    picture.tag((1075, 454), "Portes arrière", size=30)
    return picture.image


def truck_plan(scene, corrected):
    picture = Drawing()
    left, top, cell = 192, 125, 266
    lanes = list(reversed(scene["lanes"]))
    height = [lane["width"] * 1.48 for lane in lanes]
    box = {unit["id"]: unit for unit in scene["pallets"]}
    end = left + cell * scene["rows"]
    y = top
    picture.tag((left + 92, 57), "Cabine", size=30)
    picture.tag((end - 87, 57), "Vers les portes", size=30)
    picture.arrow((left + 220, 57), (end - 245, 57))
    for i, lane in enumerate(lanes):
        for row in range(1, scene["rows"] + 1):
            x = left + (row - 1) * cell
            picture.d.rectangle((x, y, x + cell, y + height[i]), fill=("#dcecf4", "#faeed9")[i], outline=INK, width=3)
            slot = f"{lane['id']}{row}"
            picture.text((x + 33, y + 29), slot, 26, bold=True)
            if corrected:
                pallet = box[scene["placement"][slot]]
                picture.d.rounded_rectangle((x + 70, y + 14, x + cell - 13, y + 14 + pallet["width"] * 1.05),
                                            radius=10, fill=PALETTES[pallet["stop"]][0], outline=INK, width=2)
                picture.text((x + 154, y + 63), pallet["id"], 42, bold=True)
            else:
                picture.d.line([(x + 91, y + height[i] * .65), (x + cell - 40, y + height[i] * .65)], fill=LINE, width=3)
        picture.text((105, y + height[i] * .48), lane["name"], 29, bold=True)
        picture.text((105, y + height[i] * .70), f"{lane['width']} cm", 24)
        y += height[i]
    picture.d.line([(end, top), (end, y)], fill=BLUE, width=9)
    picture.text(((left + end) / 2, 485), f"Longueur d’une place : {scene['slotLength']} cm", 28)
    return picture.image


def tour_stops(scene):
    return {stop["id"]: stop for stop in [scene["origin"], *scene["stops"]]}


def tour_schedule(scene):
    origin = scene["origin"]["id"]
    stops = tour_stops(scene)
    times = {frozenset((road["from"], road["to"])): road["minutes"] for road in scene["roads"]}
    begins, waits = {origin: scene["start"]}, {}
    now, previous = scene["start"], origin
    for id in scene["order"]:
        stop = stops[id]
        arrival = now + times[frozenset((previous, id))]
        now = begins[id] = max(arrival, stop["opens"])
        if now > arrival:
            waits[id] = now - arrival
        now += stop["service"]
        previous = id
    return begins, waits


def time_label(minutes):
    return f"{minutes // 60} h {minutes % 60:02}"


def tour_view(scene, corrected, perspective):
    picture = Drawing()
    coords = tour_stops(scene)
    iso = projection((407, 124), (109, 35), (-70, 39), 79)
    def at(stop):
        x, y = coords[stop]["x"], coords[stop]["y"]
        return iso(x, y) if perspective else (207 + 184 * x, 62 + 116 * y)

    nodes = {key: at(key) for key in coords}
    if perspective:
        picture.box(iso, (-.25, -.3, -.18), (5, 4.07, .18), ("#e5efdf", "#a6b59f", "#c0cfb7"))
    positions = {}
    for road in scene["roads"]:
        start, end = nodes[road["from"]], nodes[road["to"]]
        segments = road["from"] + road["to"]
        bends = (-62 if perspective else -58) if segments == "DB" else (58 if perspective else 49) if segments == "AC" else 0
        centre = mix(start, end, .5)
        mid = (centre[0], centre[1] + bends)
        picture.d.line([start, mid, end], fill="#8e9eaa", width=21 if perspective else 12, joint="curve")
        picture.d.line([start, mid, end], fill="#f7fafb", width=2, joint="curve")
        positions[(road["from"], road["to"])] = mid
    if corrected:
        order = [scene["origin"]["id"], *scene["order"], scene["origin"]["id"]]
        for start_id, end_id in zip(order, order[1:]):
            start, end = nodes[start_id], nodes[end_id]
            p, q = mix(start, end, .28), mix(start, end, .76)
            picture.arrow(p, q, ANSWER, 9)
    for index, road in enumerate(scene["roads"]):
        a, b = road["from"], road["to"]
        if perspective:
            picture.tag((1110, 83 + index * 67), f"{a}–{b}  ·  {road['minutes']} min", size=29)
            continue
        x, y = positions[a, b]
        offset = {"DA": (0, -24), "DB": (0, -18), "DC": (-28, 0),
                  "AB": (36, 0), "AC": (-18, 20), "BC": (0, 26)}[a + b]
        picture.tag((x + offset[0], y + offset[1]), f"{road['minutes']} min", size=27)
    schedule, waits = tour_schedule(scene)
    for i, (id, stop) in enumerate(coords.items()):
        x, y = nodes[id]
        if perspective:
            tint = ("#a3c1df", "#6794ba", "#8cafd0") if id == "D" else tuple(PALETTES[id])
            xx, yy = stop["x"], stop["y"]
            height = (.59, .42, .67, .49)[i]
            picture.box(iso, (xx - .29, yy - .24, 0), (.58, .48, height), tint)
            roof = iso(xx, yy, height)
            label_y = roof[1] - 23
        else:
            picture.d.ellipse((x - 19, y - 19, x + 19, y + 19), fill="#fff", outline=INK, width=5)
            label_y = y + (-41 if i < 2 else 42)
        label = f"{id} · {stop['name']}" if not corrected else f"{id} · {time_label(schedule[id])}"
        picture.tag((x, label_y), label, size=29, fill="#ffffff" if not corrected else "#e3f0e8", ink=INK if not corrected else ANSWER)
    if corrected and not perspective and waits:
        waiting = "  ·  ".join(f"{stop} : {minutes} min" for stop, minutes in waits.items())
        picture.tag((972, 492), f"Attente  ·  {waiting}", size=29, fill="#e3f0e8", ink=ANSWER)
    return picture.image


def storage_iso(scene, corrected):
    picture = Drawing()
    iso = projection((470, 270), (148, 23), (-80, 42), 75)
    picture.box(iso, (-.48, -.3, -.17), (5.63, 3.53, .17), ("#e6edef", "#9db0bd", "#b7c7ce"))
    side = 1.12
    for index, block in enumerate(scene["blocks"]):
        x, y = 3.28, .34 + index * 1.38
        picture.d.polygon([iso(x, y), iso(x + side, y), iso(x + side, y + 1.05), iso(x, y + 1.05)],
                          fill="#f5e8ca", outline="#a77323", width=4)
        stack = scene["placement"].get(block["id"], []) if corrected else []
        for row in range(len(stack)):
            picture.pallet(iso, (x + .04, y + .07, row * .52), .73, None, PALETTES["A"], height=.42)
        picture.tag(iso(x + side + .44, y + .63), block["id"], size=27)
        if stack:
            picture.tag(iso(x + .69, y + .68, .86), " + ".join(stack), size=25,
                        fill="#e3f0e8", ink=ANSWER)
    steel = ("#9abccc", "#446980", "#6a94ac")
    beam = ("#ffd197", "#aa6428", "#df9a59")
    for bay in range(2):
        x = bay * 1.30
        for level in range(2):
            z = level * 1.47
            picture.box(iso, (x + .03, .16, z), (1.25, 1.0, .11), beam)
            if corrected:
                slot = next(slot for slot in scene["rack"] if slot["bay"] == bay + 1 and slot["level"] == level + 1)
                id = scene["placement"][slot["id"]]
                pallet = next(pallet for pallet in scene["pallets"] if pallet["id"] == id)
                picture.pallet(iso, (x + .12, .28, z + .11), pallet["width"] / 135, None,
                               (PALETTES["B"], PALETTES["C"])[level], height=pallet["height"] / 159)
    for x in (0, 1.3, 2.6):
        for y in (.11, 1.18):
            picture.box(iso, (x, y, 0), (.055, .055, 2.83), steel)
    picture.tag((364, 55), "Rayonnage à palettes", size=30)
    if corrected:
        for slot in scene["rack"]:
            x = (slot["bay"] - 1) * 1.30
            z = (slot["level"] - 1) * 1.47
            picture.tag(iso(x + .62, 1.28, z + .58), scene["placement"][slot["id"]],
                        size=24, fill="#e3f0e8", ink=ANSWER)
    picture.tag((1080, 229), "Stockage en bloc", size=29)
    picture.arrow((1028, 255), (971, 312))
    picture.tag((470, 447), "Allée A", size=29)
    return picture.image


def rack_plan(scene, corrected):
    picture = Drawing()
    left, top, w, h = 145, 99, 454, 175
    picture.text((left + w / 2, 48), "Travée 01", 32, bold=True)
    picture.text((left + w * 1.5 + 10, 48), "Travée 02", 32, bold=True)
    for slot in scene["rack"]:
        x, y = left + (slot["bay"] - 1) * (w + 22), top + (2 - slot["level"]) * (h + 15)
        color = "#e7f2ec" if corrected else "#ffffff"
        picture.d.rounded_rectangle((x, y, x + w, y + h), radius=9, fill=color, outline=INK, width=4)
        picture.tag((x + w / 2, y + 32), slot["id"], size=28, fill="#e7eef5")
        picture.text((x + w / 2, y + 76), f"{slot['width']} × {slot['height']} cm · {slot['capacity']} kg max.", 27)
        if corrected:
            picture.tag((x + w / 2, y + 129), scene["placement"][slot["id"]], size=35, fill="#d0e8d8", ink=ANSWER)
        else:
            picture.d.line([(x + 185, y + 132), (x + 269, y + 132)], fill=LINE, width=3)
    picture.text((640, 503), "Largeur × hauteur de la place · Profondeur de 120 cm", 25)
    return picture.image


def block_plan(scene, corrected):
    picture = Drawing()
    for i, block in enumerate(scene["blocks"]):
        x, y = 143 + 526 * i, 60
        filled = corrected and block["id"] in scene["placement"]
        picture.d.rounded_rectangle((x, y, x + 468, y + 404), radius=18,
                                    fill="#def0e6" if filled else "#fcf0d6", outline=INK, width=4)
        picture.tag((x + 234, y + 52), block["id"], size=38)
        picture.text((x + 234, y + 118), f"{scene['palletLength']} × {block['width']} cm au sol", 32)
        picture.text((x + 234, y + 162), f"Hauteur maximale : {block['height']} cm", 28)
        picture.text((x + 234, y + 204), f"Charge maximale : {block['capacity']} kg", 28)
        if filled:
            pallets = [next(pallet for pallet in scene["pallets"] if pallet["id"] == id) for id in scene["placement"][block["id"]]]
            picture.tag((x + 234, y + 275), " + ".join(pallet["id"] for pallet in pallets),
                        size=39, fill="#c9e7d6", ink=ANSWER)
            totals = f"{sum(p['mass'] for p in pallets)} kg · {sum(p['height'] for p in pallets)} cm"
            picture.text((x + 234, y + 345), totals, 32, fill=ANSWER, bold=True)
        else:
            picture.d.line([(x + 138, y + 295), (x + 330, y + 295)], fill=LINE, width=3)
    picture.text((640, 500), "Stockage au sol · Vue de dessus", 26)
    return picture.image


def render(output):
    data = json.loads(DATA.read_text(encoding="utf-8"))
    scenes = [
        ("truck", "camion-3d", truck_iso), ("truck", "camion-plan", truck_plan),
        ("tour", "tournee-3d", lambda scene, corrected: tour_view(scene, corrected, True)),
        ("tour", "tournee-plan", lambda scene, corrected: tour_view(scene, corrected, False)),
        ("storage", "stock-3d", storage_iso), ("storage", "stock-rayonnage", rack_plan),
        ("storage", "stock-blocs", block_plan),
    ]
    for key, view, draw in scenes:
        scene = data[key]
        module = scene["module"]
        directory = output / f"{module[0]}00" / module / "commun"
        directory.mkdir(parents=True, exist_ok=True)
        for version in ("eleve", "corrige"):
            image = draw(scene, version == "corrige")
            image.save(directory / f"log-{module}-pilote-{view}-{version}-schema-v001.webp", quality=94, method=6)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / "public/assets/logistique")
    render(parser.parse_args().output)
