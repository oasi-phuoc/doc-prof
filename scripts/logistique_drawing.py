"""Primitives de dessin pour les plans logistiques imprimables."""

from functools import cache
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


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
