import type { AcmActivity, AcmFoldArrow, AcmStepImage } from './types'
import { tutorialWebm, vp8Frame, type TutorialFrame } from './tutorialWebm'

const width = 960
const height = 720
const margin = 44
const captionSize = 34
const captionLine = 41
const materialSize = 30
const materialLine = 38
const font = 'system-ui, sans-serif'

type Slide =
  | { kind: 'material'; label: string; heading: string[]; lines: string[] }
  | { kind: 'step'; label: string; lines: string[]; visual?: AcmStepImage | null }

export type TutorialChapter = { label: string; start: number }
export type AcmTutorial = { video: Blob; chapters: TutorialChapter[] }

function setFont(context: CanvasRenderingContext2D, size: number, weight = 500) {
  context.font = `${weight} ${size}px ${font}`
}

function wrap(context: CanvasRenderingContext2D, text: string, available: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.trim().split(/\s+/)) {
    const joined = line ? `${line} ${word}` : word
    if (context.measureText(joined).width <= available) {
      line = joined
      continue
    }
    if (line) lines.push(line)
    line = ''
    for (const letter of word) {
      if (context.measureText(line + letter).width > available) {
        lines.push(line)
        line = ''
      }
      line += letter
    }
  }
  if (line) lines.push(line)
  return lines
}

function chunks<T>(values: readonly T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(values.length / size) }, (_, index) =>
    values.slice(index * size, (index + 1) * size))
}

function prepareSlides(context: CanvasRenderingContext2D, activity: AcmActivity): Slide[] {
  const available = width - 2 * margin
  setFont(context, 42, 700)
  const title = wrap(context, activity.title, available)
  setFont(context, materialSize)
  const materials = activity.materials.flatMap((item) => wrap(context, `•  ${item}`, available))
  const titlePages = chunks(title, 4)
  const intro = titlePages.slice(0, -1).map<Slide>((heading) => ({
    kind: 'material', label: 'Présentation', heading, lines: [],
  }))
  const heading = titlePages.at(-1) ?? []
  const materialPages = chunks(materials, Math.min(10, 13 - heading.length))
  intro.push(...(materialPages.length ? materialPages : [[]]).map<Slide>((lines, index) => ({
    kind: 'material', label: index ? 'Matériel (suite)' : lines.length ? 'Matériel' : 'Présentation', heading, lines,
  })))

  setFont(context, captionSize)
  return [...intro, ...activity.steps.flatMap((text, index) => {
    const lines = wrap(context, text, available)
    return chunks(lines.length ? lines : [''], 5).map<Slide>((group, part) => ({
      kind: 'step',
      label: `Étape ${index + 1}${part ? ' (suite)' : ''}`,
      lines: group,
      visual: activity.stepImages?.[index],
    }))
  })]
}

function durationOf(slide: Slide): number {
  const text = [...(slide.kind === 'material' ? slide.heading : []), ...slide.lines].join(' ')
  const readingSeconds = Math.max(text.length / 15, text.split(/\s+/).length / 2.7)
  return Math.max(6, Math.ceil(1.6 + readingSeconds)) * 1_000
}

async function getPhoto(src: string, signal: AbortSignal): Promise<HTMLImageElement> {
  const response = await fetch(src, { signal })
  if (!response.ok) throw new Error('Illustration indisponible')
  const objectUrl = URL.createObjectURL(await response.blob())
  try {
    const photo = new Image()
    photo.src = objectUrl
    await photo.decode()
    signal.throwIfAborted()
    return photo
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}

function drawFold(context: CanvasRenderingContext2D, fold: AcmFoldArrow, x: number, y: number, w: number, h: number) {
  const [fromX, fromY] = fold.from
  const [toX, toY] = fold.to
  const a = x + w * fromX / 100
  const b = y + h * fromY / 100
  const c = x + w * toX / 100
  const d = y + h * toY / 100
  const angle = Math.atan2(d - b, c - a)
  context.beginPath()
  context.moveTo(a, b)
  context.lineTo(c, d)
  context.moveTo(c - 25 * Math.cos(angle - .50), d - 25 * Math.sin(angle - .50))
  context.lineTo(c, d)
  context.lineTo(c - 25 * Math.cos(angle + .50), d - 25 * Math.sin(angle + .50))
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.strokeStyle = '#fff9e9'
  context.lineWidth = 11
  context.stroke()
  context.strokeStyle = '#9a382f'
  context.lineWidth = 6
  context.stroke()
}

async function drawSlide(context: CanvasRenderingContext2D, slide: Slide, signal: AbortSignal) {
  context.fillStyle = '#fcf8ef'
  context.fillRect(0, 0, width, height)
  const top = 37
  context.textBaseline = 'top'
  context.fillStyle = '#345753'
  setFont(context, 29, 700)
  context.fillText(slide.label, margin, top)
  context.fillStyle = '#c7b9a2'
  context.fillRect(margin, 82, width - 2 * margin, 2)
  context.fillStyle = '#242c2d'

  if (slide.kind === 'material') {
    setFont(context, 42, 700)
    slide.heading.forEach((line, index) => context.fillText(line, margin, 122 + index * 50))
    setFont(context, materialSize)
    const listTop = 155 + 50 * slide.heading.length
    slide.lines.forEach((line, index) => context.fillText(line, margin, listTop + index * materialLine))
    return
  }

  const captionTop = height - 35 - slide.lines.length * captionLine
  if (slide.visual?.src) {
    const photo = await getPhoto(slide.visual.src, signal)
    const availableHeight = captionTop - 121
    const scale = Math.min((width - 2 * margin) / photo.naturalWidth, availableHeight / photo.naturalHeight)
    const w = photo.naturalWidth * scale
    const h = photo.naturalHeight * scale
    const x = (width - w) / 2
    const y = 104 + (availableHeight - h) / 2
    context.drawImage(photo, x, y, w, h)
    if (slide.visual.nextFold) drawFold(context, slide.visual.nextFold, x, y, w, h)
  } else if (slide.visual && 'brief' in slide.visual) {
    setFont(context, 32, 500)
    wrap(context, slide.visual.brief, width - 2 * margin).slice(0, 6).forEach((line, index) => {
      context.fillText(line, margin, 154 + index * 39)
    })
  }

  setFont(context, captionSize)
  const textTop = slide.visual ? captionTop : Math.round((height - slide.lines.length * captionLine) / 2)
  slide.lines.forEach((line, index) => context.fillText(line, margin, textTop + captionLine * index))
}

function canvasWebp(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise(resolve => canvas.toBlob(resolve, 'image/webp', .87))
}

export async function buildAcmTutorial(
  activity: AcmActivity,
  signal: AbortSignal,
  onProgress: (prepared: number, total: number) => void,
): Promise<AcmTutorial> {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) throw new Error('Le navigateur ne peut pas préparer les images.')
  const slides = prepareSlides(context, activity)

  const chapters: TutorialChapter[] = []
  const frames: TutorialFrame[] = []
  let fallback: typeof import('./tutorialWebpFallback').encodeTutorialSlide | undefined
  let position = 0
  onProgress(0, slides.length)
  for (const slide of slides) {
    signal.throwIfAborted()
    await drawSlide(context, slide, signal)
    let webp = fallback ? null : await canvasWebp(canvas)
    if (webp?.type !== 'image/webp') {
      fallback ??= (await import('./tutorialWebpFallback')).encodeTutorialSlide
      webp = await fallback(context)
    }
    const picture = await vp8Frame(webp)
    signal.throwIfAborted()
    const duration = durationOf(slide)
    chapters.push({ label: slide.label, start: position / 1_000 })
    frames.push({ picture, duration })
    position += duration
    onProgress(frames.length, slides.length)
  }
  signal.throwIfAborted()
  return { video: tutorialWebm(frames, width, height), chapters }
}
