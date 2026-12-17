import { buildCompositeContour, compositeContourBank, widthLabel } from './composite-contours'
import { pickInRange, type NumberRange } from './difficulty'
import { PERIMETER_DEFAULT_RANGE } from './mesures'
import { int, shuffle, type Rng } from './rng'
import type { CompositeLabel, CompositeRight, CompositeScene, CompositeTick, Difficulty, MathItem } from './types'

const PI = 3.14

function fmt(n: number): string {
  const r = Math.round(n * 100) / 100
  return String(r).replace('.', ',')
}

function cm(n: number): string {
  return `${fmt(n)} cm`
}

function r2(n: number): number {
  return Math.round(n * 100) / 100
}

let activeRange: NumberRange | undefined

function nLen(rng: Rng, difficulty: Difficulty, min: number, max: number): number {
  if (activeRange) {
    const range = activeRange === PERIMETER_DEFAULT_RANGE
      ? { ...activeRange, min: Math.min(min, activeRange.max), max: Math.min(max, activeRange.max) }
      : activeRange
    const n = pickInRange(rng, range)
    return n > 0 ? n : activeRange.decimals ? 0.1 : 1
  }
  if (difficulty === 'avance' && rng() < 0.35) {
    return Math.round(int(rng, min * 2, max * 2) * 5) / 10
  }
  return int(rng, min, max)
}

function tick(x1: number, y1: number, x2: number, y2: number, n: 1 | 2 | 3): CompositeTick {
  return {
    x: (x1 + x2) / 2,
    y: (y1 + y2) / 2,
    angle: (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI,
    n,
  }
}

function right(x: number, y: number, ax: number, ay: number, bx: number, by: number): CompositeRight {
  return { x, y, ax, ay, bx, by }
}

function lab(x: number, y: number, text: string, anchor: CompositeLabel['anchor'] = 'middle'): CompositeLabel {
  // Écarter les cotes du contour : leur corps HTML ne rétrécit plus avec le SVG.
  return { x: Math.max(16, Math.min(244, 130 + (x - 130) * 1.25)),
    y: Math.max(-16, Math.min(209, 100 + (y - 100) * 1.27)), text, anchor }
}

type Draft = {
  scene: CompositeScene
  calc: string
  value: number
  usesPi?: boolean
  hasX?: boolean
}

function itemOf(d: Draft): MathItem {
  const prompt = d.hasX
    ? d.usesPi
      ? 'Calculez x, puis le périmètre. Prenez π = 3,14.'
      : 'Calculez x, puis le périmètre.'
    : d.usesPi
      ? 'Calculez le périmètre. Prenez π = 3,14.'
      : 'Calculez le périmètre.'
  return {
    layout: 'geo',
    hideItemNumber: true,
    prompt,
    compositeScene: d.scene,
    calcAnswer: d.calc,
    responseAnswer: `${fmt(d.value)} cm`,
    answer: `${fmt(d.value)} cm`,
  }
}

/** Rectangle + carré en retrait + triangle (esprit « maison »). */
function houseAnnex(rng: Rng, difficulty: Difficulty): Draft {
  const a = nLen(rng, difficulty, 5, 8)
  const s = nLen(rng, difficulty, 3, 5)
  const c = 3 * s / 4
  const slant = r2(5 * s / 4)
  const x0 = 28
  const y0 = 48
  const bw = 150
  const bh = 61
  const ww = 48
  const wh = 48
  const tw = 44
  const outline = `M ${x0} ${y0 + wh} H ${x0 + bw - ww} V ${y0} H ${x0 + bw} V ${y0 + wh} L ${x0 + bw + tw} ${y0 + wh + bh} H ${x0} Z`
  const bottom = r2(a + s + c)
  return {
    scene: {
      outline,
      helpers: [{ d: `M ${x0 + bw - ww} ${y0 + wh} H ${x0 + bw} V ${y0 + wh + bh}`, dashed: true }],
      labels: [
        lab(x0 + (bw - ww) / 2, y0 + wh - 28, cm(a)),
        lab(x0 + bw - ww / 2, y0 - 22, cm(s)),
        lab(x0 + (bw + tw) / 2, y0 + wh + bh + 16, cm(bottom)),
        lab(x0 + bw + tw + 8, y0 + wh + bh / 2, cm(slant), 'start'),
      ],
      ticks: [
        tick(x0, y0 + wh, x0, y0 + wh + bh, 2),
        tick(x0 + bw - ww, y0, x0 + bw - ww, y0 + wh, 2),
        tick(x0 + bw - ww, y0, x0 + bw, y0, 2),
        tick(x0 + bw, y0, x0 + bw, y0 + wh, 2),
      ],
      rights: [
        right(x0, y0 + wh + bh, 1, 0, 0, -1),
        right(x0, y0 + wh, 1, 0, 0, 1),
        right(x0 + bw, y0 + wh, -1, 0, 0, 1),
        right(x0 + bw, y0, -1, 0, 0, 1),
      ],
    },
    calc: `${fmt(a)} + 3 × ${fmt(s)} + ${fmt(slant)} + ${fmt(bottom)} + ${fmt(s)}`,
    value: r2(a + 4 * s + slant + bottom),
  }
}

/** Rectangle + triangle isocèle à droite. */
function flagRect(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 6, 10)
  const H = nLen(rng, difficulty, 3, 6)
  const side = nLen(rng, difficulty, 4, 7)
  const x0 = 36
  const y0 = 52
  const w = 130
  const h = 78
  const tip = 56
  const outline = `M ${x0} ${y0} H ${x0 + w} L ${x0 + w + tip} ${y0 + h / 2} L ${x0 + w} ${y0 + h} H ${x0} Z`
  return {
    scene: {
      outline,
      helpers: [{ d: `M ${x0 + w} ${y0} V ${y0 + h}`, dashed: true }],
      labels: [
        lab(x0 + w / 2, y0 - 8, cm(L)),
        lab(x0 - 10, y0 + h / 2, cm(H), 'end'),
        lab(x0 + w + tip / 2 + 10, y0 + 2, cm(side), 'start'),
        lab(x0 + w / 2, y0 + h + 14, cm(L)),
      ],
      ticks: [
        tick(x0 + w, y0, x0 + w + tip, y0 + h / 2, 1),
        tick(x0 + w, y0 + h, x0 + w + tip, y0 + h / 2, 1),
      ],
      rights: [
        right(x0, y0, 1, 0, 0, 1),
        right(x0, y0 + h, 1, 0, 0, -1),
        right(x0 + w, y0, -1, 0, 0, 1),
        right(x0 + w, y0 + h, -1, 0, 0, -1),
      ],
    },
    calc: `${fmt(L)} + ${fmt(H)} + ${fmt(side)} + ${fmt(side)} + ${fmt(L)}`,
    value: r2(2 * L + H + 2 * side),
  }
}

/** Losange / cerf-volant avec deux encoches en demi-cercle. */
function kiteBites(rng: Rng, difficulty: Difficulty): Draft {
  const a = nLen(rng, difficulty, 4, 7)
  const b = nLen(rng, difficulty, 3, 5)
  const r = nLen(rng, difficulty, 1, 2)
  const cx = 130
  const cy = 95
  const outline = `M 40 ${cy} L ${cx} 28 A 22 22 0 0 0 ${cx} 72 L 220 ${cy} L ${cx} 162 A 22 22 0 0 0 ${cx} 118 Z`
  const arc = PI * r
  return {
    scene: {
      outline,
      helpers: [{ d: 'M 130 28 V 72 M 130 118 V 162', dashed: true }],
      labels: [
        lab(70, 52, cm(a)),
        lab(190, 52, cm(b)),
        lab(70, 136, cm(b)),
        lab(190, 150, cm(a)),
        lab(cx, -10, `r = ${cm(r)}`),
        lab(cx, 200, `r = ${cm(r)}`),
      ],
      ticks: [tick(40, cy, cx, 28, 1), tick(220, cy, cx, 162, 1)],
    },
    calc: `${fmt(a)} + ${fmt(b)} + ${fmt(a)} + ${fmt(b)} + 3,14 × ${fmt(r)} + 3,14 × ${fmt(r)}`,
    value: r2(2 * a + 2 * b + 2 * arc),
    usesPi: true,
  }
}

/** Rectangle écorné de quatre quarts de cercle (coussin). */
function cushion(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 8, 12)
  const H = nLen(rng, difficulty, 4, 7)
  const r = Math.min(nLen(rng, difficulty, 1, 2), H * .4, L * .4)
  const x = 40
  const y = 40
  const w = 180
  const h = 110
  const rr = 36
  const outline = `M ${x + rr} ${y} A ${rr} ${rr} 0 0 1 ${x} ${y + rr} V ${y + h - rr} A ${rr} ${rr} 0 0 1 ${x + rr} ${y + h} H ${x + w - rr} A ${rr} ${rr} 0 0 1 ${x + w} ${y + h - rr} V ${y + rr} A ${rr} ${rr} 0 0 1 ${x + w - rr} ${y} Z`
  const straight = 2 * (L - 2 * r) + 2 * (H - 2 * r)
  const arcs = r2(2 * PI * r)
  return {
    scene: {
      outline,
      helpers: [
        { d: `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`, dashed: true },
        { d: `M ${x} ${y + rr} V ${y}`, dashed: true },
      ],
      labels: [
        lab(130, 22, cm(L)),
        lab(232, 95, cm(H), 'start'),
        lab(32, 58, cm(r), 'end'),
      ],
      ticks: [
        tick(x, y, x + w, y, 2),
        tick(x, y + h, x + w, y + h, 2),
        tick(x, y, x, y + h, 1),
        tick(x + w, y, x + w, y + h, 1),
      ],
    },
    calc: `2 × (${fmt(L)} − 2 × ${fmt(r)}) + 2 × (${fmt(H)} − 2 × ${fmt(r)}) + 2 × 3,14 × ${fmt(r)}`,
    value: r2(straight + arcs),
    usesPi: true,
  }
}

/** Grande arche moins deux petites encoches. */
function archBites(rng: Rng, difficulty: Difficulty): Draft {
  const R = nLen(rng, difficulty, 4, 7)
  const r = R / 2
  return {
    scene: {
      outline: `M 36 150 A 94 94 0 0 1 224 150 A 47 47 0 0 1 130 150 A 47 47 0 0 1 36 150 Z`,
      helpers: [{ d: 'M 36 150 H 224', dashed: true }],
      labels: [lab(83, 194, `d = ${cm(R)}`)],
      ticks: [tick(36, 150, 130, 150, 1), tick(130, 150, 224, 150, 1)],
    },
    calc: `3,14 × ${fmt(R)} + 2 × (3,14 × ${fmt(R)} ÷ 2)`,
    value: r2(PI * R + 2 * PI * r),
    usesPi: true,
  }
}

/** Rectangle + demi-disque collé au-dessus. */
function chapel(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 6, 10)
  const H = nLen(rng, difficulty, 4, 7)
  const r = L / 2
  const x = 70
  const y = 88
  const w = 120
  const h = 70
  const outline = `M ${x} ${y} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y} V ${y + h} H ${x} Z`
  return {
    scene: {
      outline,
      helpers: [{ d: `M ${x} ${y} H ${x + w}`, dashed: true }],
      labels: [
        lab(x - 10, y + h / 2, cm(H), 'end'),
        lab(x + w / 2, 3, `r = ${cm(r)}`),
        lab(x + w / 2, y + h + 14, cm(L)),
      ],
      ticks: [
        tick(x, y + h, x + w / 2, y + h, 1),
        tick(x + w / 2, y + h, x + w, y + h, 1),
        tick(x, y, x, y + h, 2),
        tick(x + w, y, x + w, y + h, 2),
      ],
      rights: [right(x, y + h, 1, 0, 0, -1), right(x + w, y + h, -1, 0, 0, -1)],
    },
    calc: `${fmt(H)} + ${fmt(H)} + ${fmt(L)} + 3,14 × ${fmt(r)}`,
    value: r2(2 * H + L + PI * r),
    usesPi: true,
  }
}

/** Rectangle avec un demi-disque ajouté sur un côté. */
function tub(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 6, 10)
  const H = nLen(rng, difficulty, 4, 6)
  const rest = Math.min(nLen(rng, difficulty, 2, 4), L * .6)
  const r = (L - rest) / 2
  const x = 40
  const y = 36
  const w = 180
  const h = 88
  const outline = `M ${x} ${y} H ${x + w} V ${y + h} H ${x + w * 0.55} A ${w * .275} ${w * .275} 0 0 1 ${x} ${y + h} Z`
  return {
    scene: {
      outline,
      helpers: [{ d: `M ${x} ${y + h} H ${x + w * 0.55}`, dashed: true }],
      labels: [
        widthLabel(cm(L), x, x + w, y, y - 15),
        lab(x + w + 10, y + h / 2, cm(H), 'start'),
        lab(x + w * 0.78, y + h + 14, cm(rest)),
      ],
      rights: [
        right(x, y, 1, 0, 0, 1),
        right(x + w, y, -1, 0, 0, 1),
        right(x + w, y + h, -1, 0, 0, -1),
        right(x, y + h, 1, 0, 0, -1),
      ],
    },
    calc: `${fmt(L)} + ${fmt(H)} + ${fmt(L - 2 * r)} + ${fmt(H)} + 3,14 × ${fmt(r)}`,
    value: r2(L + 2 * H + (L - 2 * r) + PI * r),
    usesPi: true,
  }
}

/** Stade : rectangle + deux demi-disques. */
function stadium(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 5, 9)
  const H = nLen(rng, difficulty, 3, 5)
  const r = H / 2
  const x = 70
  const y = 55
  const w = 120
  const h = 80
  const outline = `M ${x} ${y} H ${x + w} A ${h / 2} ${h / 2} 0 0 1 ${x + w} ${y + h} H ${x} A ${h / 2} ${h / 2} 0 0 1 ${x} ${y} Z`
  return {
    scene: {
      outline,
      helpers: [
        { d: `M ${x} ${y} V ${y + h}`, dashed: true },
        { d: `M ${x + w} ${y} V ${y + h}`, dashed: true },
      ],
      labels: [lab(x + w / 2, y - 8, cm(L)), lab(40, y + h / 2, cm(H), 'end')],
      rights: [
        right(x, y, 1, 0, 0, 1),
        right(x, y + h, 1, 0, 0, -1),
        right(x + w, y, -1, 0, 0, 1),
        right(x + w, y + h, -1, 0, 0, -1),
      ],
    },
    calc: `${fmt(L)} + ${fmt(L)} + 2 × 3,14 × ${fmt(r)}`,
    value: r2(2 * L + 2 * PI * r),
    usesPi: true,
  }
}

/** Trois quarts de disque. */
function threeQuarter(rng: Rng, difficulty: Difficulty): Draft {
  const r = nLen(rng, difficulty, 4, 8)
  const outline = `M 130 40 A 70 70 0 1 1 60 110 L 130 110 Z`
  return {
    scene: {
      outline,
      labels: [lab(130, -10, `r = ${cm(r)}`)],
      helpers: [{ d: 'M 130 110 L 200 110', dashed: false }],
    },
    calc: `(3/4) × 2 × 3,14 × ${fmt(r)} + ${fmt(r)} + ${fmt(r)}`,
    value: r2(1.5 * PI * r + 2 * r),
    usesPi: true,
  }
}

/** Rectangle à coin coupé : x est le petit côté restant (différence). */
function cutCorner(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 8, 12)
  const H = nLen(rng, difficulty, 5, 8)
  const cut = Math.min(nLen(rng, difficulty, 2, 3), L * .8, H * .8)
  const x0 = 40
  const y0 = 40
  const w = 180
  const h = 110
  const outline = `M ${x0 + 40} ${y0} H ${x0 + w} V ${y0 + h} H ${x0} V ${y0 + 40} Z`
  return {
    scene: {
      outline,
      labels: [
        lab(x0 + w / 2 + 10, y0 - 8, cm(L - cut)),
        lab(x0 + w + 10, y0 + h / 2, cm(H), 'start'),
        lab(130, y0 + h + 16, cm(L)),
        lab(x0 - 10, y0 + h / 2 + 10, cm(H - cut), 'end'),
        lab(x0 - 4, y0 - 12, 'x', 'end'),
      ],
      rights: [
        right(x0 + w, y0, -1, 0, 0, 1),
        right(x0 + w, y0 + h, -1, 0, 0, -1),
        right(x0, y0 + h, 1, 0, 0, -1),
      ],
    },
    calc: `x = √(${fmt(cut)}² + ${fmt(cut)}²) ; P = ${fmt(L - cut)} + ${fmt(H)} + ${fmt(L)} + ${fmt(H - cut)} + x`,
    value: r2(2 * (L + H - cut) + Math.SQRT2 * cut),
    hasX: true,
  }
}

/** Carré à deux encoches opposées, x = côté (traits). */
function notchedSquare(rng: Rng, difficulty: Difficulty): Draft {
  const side = nLen(rng, difficulty, 5, 8)
  const depth = r2(Math.min(nLen(rng, difficulty, 1, 2), side / 3))
  const inset = 130 * depth / side
  return {
    scene: {
      outline: `M 65 30 H 195 V 76 H ${195 - inset} V 114 H 195 V 160 H 65 V 114 H ${65 + inset} V 76 H 65 Z`,
      labels: [lab(130, 23, 'x'), lab(130, 173, cm(side)), lab(204, 60, cm(depth), 'start')],
      ticks: [
        tick(65, 30, 195, 30, 1), tick(65, 160, 195, 160, 1),
        tick(195 - inset, 76, 195, 76, 2), tick(195 - inset, 114, 195, 114, 2),
        tick(65, 76, 65 + inset, 76, 2), tick(65, 114, 65 + inset, 114, 2),
      ],
      rights: [right(65, 30, 1, 0, 0, 1), right(195, 30, -1, 0, 0, 1),
        right(65, 160, 1, 0, 0, -1), right(195, 160, -1, 0, 0, -1)],
    },
    calc: `x = ${fmt(side)} cm ; P = 4 × ${fmt(side)} + 4 × ${fmt(depth)}`,
    value: r2(4 * side + 4 * depth),
    hasX: true,
  }
}

/** Maison pentagonale, x égal au côté vertical (traits). */
function houseX(rng: Rng, difficulty: Difficulty): Draft {
  const base = nLen(rng, difficulty, 6, 10)
  const h = nLen(rng, difficulty, 4, 7)
  const roof = nLen(rng, difficulty, 4, 6)
  return {
    scene: {
      outline: `M 50 80 L 130 28 L 210 80 V 150 H 50 Z`,
      labels: [
        lab(130, 168, cm(base)),
        lab(222, 118, cm(h), 'start'),
        lab(78, 40, cm(roof), 'end'),
        lab(36, 118, 'x', 'end'),
      ],
      ticks: [tick(50, 80, 50, 150, 1), tick(210, 80, 210, 150, 1)],
    },
    calc: `x = ${fmt(h)} ; ${fmt(base)} + ${fmt(h)} + ${fmt(roof)} + ${fmt(roof)} + ${fmt(h)}`,
    value: r2(base + 2 * h + 2 * roof),
    hasX: true,
  }
}

/** Trapèze rectangle, x = petite base (différence visible + traits). */
function trapX(rng: Rng, difficulty: Difficulty): Draft {
  const B = nLen(rng, difficulty, 8, 12)
  const h = nLen(rng, difficulty, 4, 7)
  const side = nLen(rng, difficulty, 5, 8)
  const b = Math.min(nLen(rng, difficulty, 5, 7), B * .8)
  const outline = `M 50 150 H 210 L 180 50 H 50 Z`
  return {
    scene: {
      outline,
      labels: [
        widthLabel(cm(B), 50, 210, 150, 188),
        lab(36, 100, cm(h), 'end'),
        lab(208, 96, cm(side), 'start'),
        lab(118, 40, 'x'),
        { x: 170, y: 166, text: cm(B - b), anchor: 'end' },
      ],
      helpers: [{ d: 'M 180 50 V 150', dashed: true }, { d: 'M 195 153 L 185 166 H 174' }],
    },
    calc: `x = ${fmt(B)} − ${fmt(B - b)} = ${fmt(b)} ; ${fmt(b)} + ${fmt(h)} + ${fmt(B)} + ${fmt(side)}`,
    value: r2(b + h + B + side),
    hasX: true,
  }
}

/** Figure en L : je reconstitue la hauteur totale. */
function ellX(rng: Rng, difficulty: Difficulty): Draft {
  const width = nLen(rng, difficulty, 6, 9)
  const upper = nLen(rng, difficulty, 3, 4)
  const lower = nLen(rng, difficulty, 2, 3)
  const height = upper + lower
  return {
    scene: {
      outline: 'M 50 40 H 200 V 90 H 110 V 150 H 50 Z',
      labels: [
        lab(125, 30, cm(width)),
        lab(210, 68, cm(upper), 'start'),
        lab(120, 124, cm(lower), 'start'),
        lab(36, 95, 'x', 'end'),
      ],
      rights: [right(50, 40, 1, 0, 0, 1), right(200, 40, -1, 0, 0, 1), right(50, 150, 1, 0, 0, -1)],
    },
    calc: `x = ${fmt(upper)} + ${fmt(lower)} = ${fmt(height)} cm. P = 2 × (${fmt(width)} + ${fmt(height)})`,
    value: r2(2 * (width + height)),
    hasX: true,
  }
}

function uShape(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 7, 11)
  const H = nLen(rng, difficulty, 5, 8)
  const depth = Math.min(nLen(rng, difficulty, 2, 4), H * .8)
  const g = Math.min(nLen(rng, difficulty, 2, 4), L * .8)
  const outline = `M 40 40 H 90 V 120 H 170 V 40 H 220 V 150 H 40 Z`
  const top = (L - g) / 2
  return {
    scene: {
      outline,
      labels: [
        lab(130, 168, cm(L)),
        lab(28, 95, cm(H), 'end'),
        widthLabel(cm(g), 90, 170, 40, 18),
        { x: 99, y: 81, text: cm(depth), anchor: 'start' },
        lab(65, 28, cm(top)),
      ],
      ticks: [
        tick(40, 40, 40, 150, 1),
        tick(220, 40, 220, 150, 1),
        tick(90, 40, 90, 120, 2),
        tick(170, 40, 170, 120, 2),
        tick(40, 40, 90, 40, 3),
        tick(170, 40, 220, 40, 3),
      ],
      rights: [right(40, 150, 1, 0, 0, -1), right(220, 150, -1, 0, 0, -1)],
    },
    calc: `2 × (${fmt(L)} + ${fmt(H)}) + 2 × ${fmt(depth)}`,
    value: r2(2 * (L + H + depth)),
  }
}

function tShape(rng: Rng, difficulty: Difficulty): Draft {
  const top = nLen(rng, difficulty, 8, 12)
  const h = nLen(rng, difficulty, 6, 9)
  const stem = Math.min(nLen(rng, difficulty, 3, 5), h * .8)
  const outline = `M 40 40 H 220 V 85 H 155 V 155 H 105 V 85 H 40 Z`
  return {
    scene: {
      outline,
      labels: [lab(130, 30, cm(top)), lab(28, 62, cm(stem), 'end'), lab(96, 120, cm(h - stem), 'end')],
      rights: [right(40, 40, 1, 0, 0, 1), right(220, 40, -1, 0, 0, 1)],
    },
    calc: `2 × (${fmt(top)} + ${fmt(stem)} + ${fmt(h - stem)})`,
    value: r2(2 * top + 2 * h),
  }
}

function plusShape(rng: Rng, difficulty: Difficulty): Draft {
  const a = nLen(rng, difficulty, 6, 9)
  const t = Math.min(nLen(rng, difficulty, 2, 3), a * .5)
  const outline = `M 100 30 H 160 V 70 H 200 V 120 H 160 V 160 H 100 V 120 H 60 V 70 H 100 Z`
  return {
    scene: {
      outline,
      labels: [lab(130, 20, cm(t)), lab(45, 95, cm(t), 'end'), lab(85, 50, cm((a - t) / 2), 'end')],
      ticks: [tick(100, 30, 160, 30, 1), tick(60, 70, 60, 120, 1), tick(100, 160, 160, 160, 1), tick(200, 70, 200, 120, 1),
        tick(100, 30, 100, 70, 2), tick(160, 30, 160, 70, 2), tick(100, 120, 100, 160, 2), tick(160, 120, 160, 160, 2),
        tick(60, 70, 100, 70, 2), tick(160, 70, 200, 70, 2), tick(60, 120, 100, 120, 2), tick(160, 120, 200, 120, 2)],
    },
    calc: `4 × ${fmt(t)} + 8 × ${fmt((a - t) / 2)}`,
    value: r2(4 * a),
  }
}

function stairs2(rng: Rng, difficulty: Difficulty): Draft {
  const width = nLen(rng, difficulty, 7, 10)
  const height = nLen(rng, difficulty, 4, 6)
  return buildCompositeContour(7, width, height, [.35, 1])
}

function stairs3(rng: Rng, difficulty: Difficulty): Draft {
  const width = nLen(rng, difficulty, 7, 10)
  const height = nLen(rng, difficulty, 4, 6)
  return buildCompositeContour(35, width, height, [.2, .7, 1])
}

function frameRect(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 8, 12)
  const H = nLen(rng, difficulty, 5, 8)
  const t = Math.min(nLen(rng, difficulty, 1, 2), Math.min(H, L) * .4)
  return {
    scene: {
      outline: `M 40 36 H 220 V 154 H 40 Z M 68 60 H 192 V 130 H 68 Z`,
      labels: [lab(130, 26, cm(L)), lab(230, 95, cm(H), 'start'), { x: 130, y: 81, text: cm(L - 2 * t) }, { x: 130, y: 112, text: cm(H - 2 * t) }],
    },
    calc: `2 × (${fmt(L)} + ${fmt(H)}) + 2 × (${fmt(L - 2 * t)} + ${fmt(H - 2 * t)})`,
    value: r2(2 * (L + H) + 2 * (L - 2 * t + H - 2 * t)),
  }
}

function halfRing(rng: Rng, difficulty: Difficulty): Draft {
  const R = nLen(rng, difficulty, 5, 7)
  const r = Math.min(nLen(rng, difficulty, 2, 3), R * .75)
  const inner = 80 * r / R
  return {
    scene: {
      outline: `M 50 140 A 80 80 0 0 1 210 140 H ${130 + inner} A ${inner} ${inner} 0 0 0 ${130 - inner} 140 Z`,
      helpers: [{ d: 'M 50 140 H 210', dashed: true }],
      labels: [lab(130, 28, `R = ${cm(R)}`), lab(130, 150, `r = ${cm(r)}`)],
    },
    calc: `3,14 × ${fmt(R)} + 3,14 × ${fmt(r)} + ${fmt(R - r)} + ${fmt(R - r)}`,
    value: r2(PI * R + PI * r + 2 * (R - r)),
    usesPi: true,
  }
}

function quarterFan(rng: Rng, difficulty: Difficulty): Draft {
  const r = nLen(rng, difficulty, 5, 9)
  return {
    scene: {
      outline: `M 60 150 H 200 A 140 140 0 0 0 60 10 Z`,
      labels: [lab(130, 168, cm(r)), lab(48, 80, cm(r), 'end')],
      rights: [right(60, 150, 1, 0, 0, -1)],
    },
    calc: `3,14 × ${fmt(r)} / 2 + ${fmt(r)} + ${fmt(r)}`,
    value: r2((PI * r) / 2 + 2 * r),
    usesPi: true,
  }
}

function iceCream(rng: Rng, difficulty: Difficulty): Draft {
  const r = nLen(rng, difficulty, 3, 5)
  const side = nLen(rng, difficulty, 6, 9)
  return {
    scene: {
      outline: `M 80 80 A 50 50 0 0 1 180 80 L 130 165 Z`,
      helpers: [{ d: 'M 80 80 H 180', dashed: true }],
      labels: [lab(130, 12, `r = ${cm(r)}`), lab(200, 120, cm(side), 'start')],
      ticks: [tick(80, 80, 130, 165, 1), tick(180, 80, 130, 165, 1)],
    },
    calc: `3,14 × ${fmt(r)} + ${fmt(side)} + ${fmt(side)}`,
    value: r2(PI * r + 2 * side),
    usesPi: true,
  }
}

function arrowUp(rng: Rng, difficulty: Difficulty): Draft {
  const w = nLen(rng, difficulty, 4, 6)
  const h = nLen(rng, difficulty, 5, 8)
  const roof = nLen(rng, difficulty, 5, 7)
  return {
    scene: {
      outline: `M 90 80 L 130 28 L 170 80 V 155 H 90 Z`,
      labels: [lab(80, 118, cm(h), 'end'), lab(130, 168, cm(w)), lab(168, 46, cm(roof))],
      ticks: [tick(90, 80, 130, 28, 1), tick(130, 28, 170, 80, 1)],
      rights: [right(90, 155, 1, 0, 0, -1), right(170, 155, -1, 0, 0, -1)],
    },
    calc: `${fmt(w)} + ${fmt(h)} + ${fmt(h)} + ${fmt(roof)} + ${fmt(roof)}`,
    value: r2(w + 2 * h + 2 * roof),
  }
}

function hexagon(rng: Rng, difficulty: Difficulty): Draft {
  const s = nLen(rng, difficulty, 3, 6)
  return {
    scene: {
      outline: `M 130 28 L 200 62 L 200 128 L 130 162 L 60 128 L 60 62 Z`,
      labels: [lab(130, 18, cm(s))],
      ticks: [
        tick(130, 28, 200, 62, 1),
        tick(200, 62, 200, 128, 1),
        tick(200, 128, 130, 162, 1),
        tick(130, 162, 60, 128, 1),
        tick(60, 128, 60, 62, 1),
        tick(60, 62, 130, 28, 1),
      ],
    },
    calc: `6 × ${fmt(s)}`,
    value: r2(6 * s),
  }
}

function windowArch(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 5, 8)
  const H = nLen(rng, difficulty, 4, 6)
  const r = L / 2
  return {
    scene: {
      outline: `M 70 95 A 60 60 0 0 1 190 95 V 155 H 70 Z`,
      helpers: [{ d: 'M 70 95 H 190', dashed: true }],
      labels: [lab(58, 125, cm(H), 'end'), lab(130, 168, cm(L))],
      ticks: [tick(70, 95, 70, 155, 1), tick(190, 95, 190, 155, 1)],
    },
    calc: `${fmt(L)} + ${fmt(H)} + ${fmt(H)} + 3,14 × ${fmt(r)}`,
    value: r2(L + 2 * H + PI * r),
    usesPi: true,
  }
}

function bridge(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 8, 12)
  const H = nLen(rng, difficulty, 3, 5)
  const r = Math.min(nLen(rng, difficulty, 2, 3), H * .8, L * .4)
  return {
    scene: {
      outline: `M 36 60 H 224 V 130 H 176 A 46 46 0 0 0 84 130 H 36 Z`,
      helpers: [{ d: 'M 84 130 H 176', dashed: true }],
      labels: [widthLabel(cm(L), 36, 224, 60, 45), lab(28, 95, cm(H), 'end'), lab(130, 150, cm(2 * r))],
    },
    calc: `${fmt(L)} + ${fmt(H)} + ${fmt(H)} + ${fmt(L - 2 * r)} + 3,14 × ${fmt(r)}`,
    value: r2(L + 2 * H + (L - 2 * r) + PI * r),
    usesPi: true,
  }
}

function zBar(rng: Rng, difficulty: Difficulty): Draft {
  const a = nLen(rng, difficulty, 7, 10)
  const t = nLen(rng, difficulty, 2, 3)
  return {
    scene: {
      outline: `M 40 40 H 200 V 80 H 150 V 110 H 220 V 150 H 60 V 110 H 110 V 80 H 40 Z`,
      labels: [lab(120, 30, cm(a)), lab(28, 60, cm(t), 'end'), { x: 130, y: 58, text: cm(t) }],
      ticks: [tick(40, 40, 200, 40, 1), tick(60, 150, 220, 150, 1),
        tick(40, 40, 40, 80, 2), tick(200, 40, 200, 80, 2), tick(110, 80, 110, 110, 2), tick(150, 80, 150, 110, 2),
        tick(60, 110, 60, 150, 2), tick(220, 110, 220, 150, 2)],
      helpers: [{ d: 'M 110 80 H 150 M 110 110 H 150', dashed: true }],
    },
    calc: `2 × ${fmt(a)} + 2 × (${fmt(a)} − ${fmt(t)}) + 6 × ${fmt(t)}`,
    value: r2(4 * a + 4 * t),
  }
}

function hShape(rng: Rng, difficulty: Difficulty): Draft {
  const H = nLen(rng, difficulty, 6, 9)
  const g = nLen(rng, difficulty, 3, 5)
  const t = nLen(rng, difficulty, 2, 3)
  return {
    scene: {
      outline: `M 50 36 H 95 V 78 H 165 V 36 H 210 V 154 H 165 V 112 H 95 V 154 H 50 Z`,
      labels: [lab(36, 95, cm(H), 'end'), widthLabel(cm(g), 95, 165, 36, 15), lab(72, 26, cm(t)), { x: 130, y: 96, text: cm(t) }],
      helpers: [{ d: 'M 95 36 H 165 M 95 154 H 165', dashed: true }],
      ticks: [tick(50, 36, 95, 36, 1), tick(165, 36, 210, 36, 1), tick(50, 154, 95, 154, 1), tick(165, 154, 210, 154, 1)],
    },
    calc: `4 × ${fmt(H)} + 2 × ${fmt(g)} + 2 × ${fmt(t)}`,
    value: r2(4 * H + 2 * g + 2 * t),
  }
}

function flagTri(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 6, 9)
  const H = nLen(rng, difficulty, 4, 6)
  const s = nLen(rng, difficulty, 5, 7)
  return {
    scene: {
      outline: `M 40 50 H 150 L 230 95 L 150 140 H 40 Z`,
      helpers: [{ d: 'M 150 50 V 140', dashed: true }],
      labels: [lab(95, 40, cm(L)), lab(28, 95, cm(H), 'end'), lab(200, 44, cm(s))],
      ticks: [tick(150, 50, 230, 95, 1), tick(150, 140, 230, 95, 1)],
      rights: [right(40, 50, 1, 0, 0, 1), right(40, 140, 1, 0, 0, -1)],
    },
    calc: `${fmt(L)} + ${fmt(H)} + ${fmt(L)} + ${fmt(s)} + ${fmt(s)}`,
    value: r2(2 * L + H + 2 * s),
  }
}

function kiteTail(rng: Rng, difficulty: Difficulty): Draft {
  const s = nLen(rng, difficulty, 4, 6)
  const t = nLen(rng, difficulty, 2, 3)
  return {
    scene: {
      outline: `M 130 24 L 190 80 L 150 80 L 150 155 H 110 V 80 L 70 80 Z`,
      labels: [lab(88, 44, cm(s), 'end'), lab(130, 168, cm(t)), lab(162, 120, cm(s), 'start')],
      ticks: [tick(130, 24, 70, 80, 1), tick(130, 24, 190, 80, 1), tick(110, 80, 110, 155, 1), tick(150, 80, 150, 155, 1),
        tick(70, 80, 110, 80, 2), tick(150, 80, 190, 80, 2), tick(110, 155, 150, 155, 2)],
    },
    calc: `4 × ${fmt(s)} + 3 × ${fmt(t)}`,
    value: r2(4 * s + 3 * t),
  }
}

function sectorThird(rng: Rng, difficulty: Difficulty): Draft {
  const r = nLen(rng, difficulty, 5, 8)
  return {
    scene: {
      outline: `M 130 144 L 216.603 94 A 100 100 0 0 0 43.397 94 Z`,
      labels: [lab(176, 134, cm(r), 'start'), lab(84, 134, cm(r), 'end'), lab(130, 100, '120°')],
    },
    calc: `(1/3) × 2 × 3,14 × ${fmt(r)} + ${fmt(r)} + ${fmt(r)}`,
    value: r2((2 * PI * r) / 3 + 2 * r),
    usesPi: true,
  }
}

function rectQuarters(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 6, 9)
  const H = nLen(rng, difficulty, 4, 6)
  const r = H / 2
  return {
    scene: {
      outline: `M 70 50 H 190 A 40 40 0 0 1 190 130 H 70 A 40 40 0 0 1 70 50 Z`,
      labels: [lab(130, 34, cm(L)), lab(40, 90, cm(H), 'end')],
      helpers: [{ d: 'M 70 50 V 130 M 190 50 V 130', dashed: true }],
    },
    calc: `${fmt(L)} + ${fmt(L)} + 3,14 × ${fmt(r)} + 3,14 × ${fmt(r)}`,
    value: r2(2 * L + 2 * PI * r),
    usesPi: true,
  }
}

function foldedCorner(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 8, 11)
  const H = nLen(rng, difficulty, 5, 8)
  const c = Math.min(nLen(rng, difficulty, 2, 3), Math.min(L, H) * .75)
  const cut = r2(c * Math.SQRT2)
  return {
    scene: {
      outline: `M 50 40 H 180 L 210 70 V 150 H 50 Z`,
      labels: [
        lab(115, 30, cm(L - c)),
        lab(204, 52, cm(cut), 'start'),
        lab(222, 110, cm(H - c), 'start'),
        lab(130, 168, cm(L)),
        lab(38, 95, cm(H), 'end'),
      ],
      rights: [right(50, 40, 1, 0, 0, 1), right(50, 150, 1, 0, 0, -1), right(210, 150, -1, 0, 0, -1)],
    },
    calc: `${fmt(L - c)} + ${fmt(cut)} + ${fmt(H - c)} + ${fmt(L)} + ${fmt(H)}`,
    value: r2(L - c + cut + H - c + L + H),
  }
}

function diamondCut(rng: Rng, difficulty: Difficulty): Draft {
  const s = nLen(rng, difficulty, 4, 7)
  const c = nLen(rng, difficulty, 2, 3)
  return {
    scene: {
      outline: `M 130 28 L 200 80 L 170 110 L 130 162 L 60 95 Z`,
      labels: [lab(86, 52, cm(s), 'end'), lab(196, 102, cm(c), 'start')],
      ticks: [tick(130, 28, 60, 95, 1), tick(60, 95, 130, 162, 1), tick(130, 162, 170, 110, 2), tick(170, 110, 200, 80, 2), tick(130, 28, 200, 80, 1)],
    },
    calc: `3 × ${fmt(s)} + ${fmt(c)} + ${fmt(c)}`,
    value: r2(3 * s + 2 * c),
  }
}

function doubleEll(rng: Rng, difficulty: Difficulty): Draft {
  const L = nLen(rng, difficulty, 5, 8)
  const s = nLen(rng, difficulty, 3, 5)
  return {
    scene: {
      outline: `M 40 95 L 80 40 H 180 L 220 95 L 180 150 H 80 Z`,
      labels: [lab(130, 30, cm(L)), lab(52, 60, cm(s), 'end')],
      ticks: [
        tick(40, 95, 80, 40, 1),
        tick(40, 95, 80, 150, 1),
        tick(180, 40, 220, 95, 1),
        tick(180, 150, 220, 95, 1),
        tick(80, 40, 180, 40, 2),
        tick(80, 150, 180, 150, 2),
      ],
    },
    calc: `2 × ${fmt(L)} + 4 × ${fmt(s)}`,
    value: r2(2 * L + 4 * s),
  }
}

function cutHex(rng: Rng, difficulty: Difficulty): Draft {
  const B = nLen(rng, difficulty, 7, 10)
  const h = nLen(rng, difficulty, 4, 6)
  const s = nLen(rng, difficulty, 3, 5)
  const shortSide = Math.min(nLen(rng, difficulty, 2, 3), h * .8)
  return {
    scene: {
      outline: `M 50 70 L 90 36 H 200 V 150 H 50 Z`,
      labels: [
        lab(130, 168, cm(B)),
        lab(222, 95, cm(h), 'start'),
        lab(145, 26, cm(s)),
        lab(60, 46, 'x'),
        lab(42, 111, cm(shortSide), 'end'),
      ],
      ticks: [tick(50, 70, 90, 36, 1), tick(90, 36, 200, 36, 1)],
    },
    calc: `x = ${fmt(s)} ; ${fmt(B)} + ${fmt(h)} + ${fmt(shortSide)} + 2 × ${fmt(s)}`,
    value: r2(B + h + shortSide + 2 * s),
    hasX: true,
  }
}

const MAKERS: Array<(rng: Rng, difficulty: Difficulty) => Draft> = [
  houseAnnex,
  flagRect,
  kiteBites,
  cushion,
  archBites,
  chapel,
  tub,
  stadium,
  threeQuarter,
  cutCorner,
  notchedSquare,
  houseX,
  trapX,
  ellX,
  cutHex,
  uShape,
  tShape,
  plusShape,
  stairs2,
  stairs3,
  frameRect,
  halfRing,
  quarterFan,
  iceCream,
  arrowUp,
  hexagon,
  windowArch,
  bridge,
  zBar,
  hShape,
  flagTri,
  kiteTail,
  sectorThird,
  rectQuarters,
  foldedCorner,
  diamondCut,
  doubleEll,
]

export function generatePerimetreComposeItems(rng: Rng, count: number, difficulty: Difficulty, range?: NumberRange): MathItem[] {
  const indices = shuffle(rng, compositeTemplateLabels.map((_, index) => index))
  return Array.from({ length: count }, (_, index) => compositeTemplateItem(indices[index % indices.length]!, rng, difficulty, range)!)
}

export function compositeTemplateCount(): number {
  return compositeTemplateLabels.length
}

export const compositeTemplateLabels = [
  'Maison avec annexe', 'Drapeau rectangulaire', 'Cerf-volant découpé', 'Coussin', 'Arc découpé', 'Chapelle',
  'Bac arrondi', 'Stade', 'Trois quarts de cercle', 'Coin coupé', 'Carré avec encoche', 'Maison avec longueur à trouver',
  'Trapèze avec longueur à trouver', 'Figure en L', 'Pentagone avec côtés égaux', 'Figure en U', 'Figure en T', 'Croix',
  'Escalier à deux marches', 'Escalier à trois marches', 'Cadre rectangulaire', 'Demi-anneau', 'Éventail',
  'Cornet de glace', 'Flèche', 'Hexagone', 'Fenêtre cintrée', 'Pont', 'Figure en Z', 'Figure en H',
  'Drapeau triangulaire', 'Cerf-volant avec queue', 'Secteur de cercle', 'Rectangle et quarts de cercle',
  'Coin plié', 'Losange découpé', 'Double L',
  ...compositeContourBank.map(({ name }) => name),
] as const

export function compositeTemplateItem(index: number, rng: Rng, difficulty: Difficulty, range?: NumberRange): MathItem | undefined {
  activeRange = range
  try {
    const maker = MAKERS[index]
    if (maker) {
      const draft = maker(rng, difficulty)
      return { ...itemOf(draft), prompt: draft.hasX ? 'Calculez x.' : undefined, compositeTemplate: index }
    }
    const contour = index - MAKERS.length
    if (!compositeContourBank[contour]) return undefined
    const draft = buildCompositeContour(contour, nLen(rng, difficulty, 7, 10), nLen(rng, difficulty, 4, 7))
    return { ...itemOf(draft), prompt: undefined, compositeTemplate: index }
  } finally {
    activeRange = undefined
  }
}
