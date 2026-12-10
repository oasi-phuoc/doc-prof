import { hasWarmTcfObjectBackdrop } from './worksheet-object-images'

type RGB = [number, number, number]

const MAX_IMAGE_EDGE = 840
const MAX_CACHE_SIZE = 80
const MAX_LOADING_TIME = 12_000
const cache = new Map<string, Promise<string | undefined>>()

const distance = (a: RGB, b: RGB) => Math.max(...a.map((channel, i) => Math.abs(channel - b[i]!)))

function median(colors: RGB[]): RGB {
  const middle = Math.floor(colors.length / 2)
  return [0, 1, 2].map(channel => colors.map(color => color[channel]!).sort((a, b) => a - b)[middle]!) as RGB
}

/** Matting for the pale studio backgrounds used by the isolated illustrations. */
export function revealTcfObjectBackground(data: Uint8ClampedArray, width: number, height: number, warm = false): 'native' | 'cutout' | 'opaque' {
  if (width < 8 || height < 8) return 'opaque'
  const rgb = (x: number, y: number): RGB => {
    const i = (y * width + x) * 4
    return [data[i]!, data[i + 1]!, data[i + 2]!]
  }
  const border: RGB[] = []
  let translucent = 0
  const sampleBorder = (x: number, y: number) => {
    border.push(rgb(x, y))
    if (data[(y * width + x) * 4 + 3]! < 250) translucent++
  }
  for (let sample = 0; sample < 32; sample++) {
    const x = Math.round(sample * (width - 1) / 31)
    const y = Math.round(sample * (height - 1) / 31)
    sampleBorder(x, 0)
    sampleBorder(x, height - 1)
    sampleBorder(0, y)
    sampleBorder(width - 1, y)
  }
  if (translucent >= border.length / 8) return 'native'

  const backdrop = median(border)
  if (Math.min(...backdrop) < (warm ? 155 : 168) || Math.max(...backdrop) < 218 ||
      border.filter(color => distance(color, backdrop) <= 24).length < (warm ? .60 : .84) * border.length) return 'opaque'

  const cornerColors = [
    [0, 0], [width - 1, 0], [0, height - 1], [width - 1, height - 1],
  ].map(([x, y], i) => {
    const dx = i % 2 ? -1 : 1
    const dy = i < 2 ? 1 : -1
    const values = [rgb(x!, y!), rgb(x! + dx * 2, y!), rgb(x!, y! + dy * 2), rgb(x! + dx * 3, y! + dy * 3)]
    const corner = median(values)
    return distance(corner, backdrop) <= (warm ? 43 : 23) ? corner : backdrop
  })

  const pixels = width * height
  const deltas = new Uint8Array(pixels)
  const backgroundAt = (channel: number, h: number, v: number) => {
    const top = cornerColors[0]![channel]! * (1 - h) + cornerColors[1]![channel]! * h
    const bottom = cornerColors[2]![channel]! * (1 - h) + cornerColors[3]![channel]! * h
    return top * (1 - v) + bottom * v
  }
  const clear = warm ? 14 : 8
  const solid = warm ? 33 : 25
  let foreground = 0
  for (let y = 0; y < height; y++) {
    const v = y / (height - 1)
    for (let x = 0; x < width; x++) {
      const h = x / (width - 1)
      const pixel = y * width + x
      const base = pixel * 4
      const delta = Math.round(Math.max(
        Math.abs(data[base]! - backgroundAt(0, h, v)),
        Math.abs(data[base + 1]! - backgroundAt(1, h, v)),
        Math.abs(data[base + 2]! - backgroundAt(2, h, v)),
      ))
      // The reviewed warm images are centered dishes. Their pale interiors
      // can otherwise be mistaken for the table through a light rim.
      const insideDish = warm && (h - .5) ** 2 + (v - .5) ** 2 < .31 ** 2
      deltas[pixel] = insideDish ? 255 : delta
      if (delta >= solid) foreground++
    }
  }
  if (foreground < pixels * .008 || foreground > pixels * .88) return 'opaque'

  const seen = new Uint8Array(pixels)
  const queue = new Uint32Array(pixels)
  let length = 0
  const enqueue = (pixel: number) => {
    if (seen[pixel] || deltas[pixel]! >= solid) return
    seen[pixel] = 1
    queue[length++] = pixel
  }
  for (let y = 0; y < height; y++) {
    enqueue(y * width)
    enqueue(y * width + width - 1)
  }
  for (let x = 0; x < width; x++) {
    enqueue(x)
    enqueue((height - 1) * width + x)
  }
  const spread = (start: number) => {
    for (let cursor = start; cursor < length; cursor++) {
      const pixel = queue[cursor]!
      const x = pixel % width
      if (x > 0) enqueue(pixel - 1)
      if (x < width - 1) enqueue(pixel + 1)
      if (pixel >= width) enqueue(pixel - width)
      if (pixel < pixels - width) enqueue(pixel + width)
    }
  }
  spread(0)
  if (length < pixels * .07) return 'opaque'

  // Reopen gaps surrounded by the object, such as a handle. Only a nearly
  // uniform patch matching the tinted backdrop qualifies as a gap.
  if (!warm && backdrop[0] - backdrop[2] >= 12) {
    for (let pixel = 0; pixel < pixels; pixel++) {
      if (seen[pixel] || deltas[pixel]! > clear) continue
      const start = length
      enqueue(pixel)
      spread(start)
      let matching = 0
      for (let i = start; i < length; i++) if (deltas[queue[i]!]! <= clear) matching++
      const area = length - start
      if (area < Math.max(12, pixels * .0002) || matching / area < .82) {
        for (let i = start; i < length; i++) seen[queue[i]!] = 2
      }
    }
  }

  for (let cursor = 0; cursor < length; cursor++) {
    const pixel = queue[cursor]!
    if (seen[pixel] === 2) continue
    const base = pixel * 4
    const opacity = Math.max(0, (deltas[pixel]! - clear) / (solid - clear))
    data[base + 3] = Math.round(data[base + 3]! * opacity)
    if (opacity === 0) continue
    const h = (pixel % width) / (width - 1)
    const v = Math.floor(pixel / width) / (height - 1)
    for (let channel = 0; channel < 3; channel++) {
      data[base + channel] = (data[base + channel]! - backgroundAt(channel, h, v) * (1 - opacity)) / opacity
    }
  }
  return 'cutout'
}

async function renderCutout(src: string): Promise<string | undefined> {
  const image = new Image()
  image.src = src
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    const ready = await Promise.race([
      image.decode().then(() => true),
      new Promise<false>(resolve => { timer = setTimeout(() => resolve(false), MAX_LOADING_TIME) }),
    ])
    if (!ready || !image.naturalWidth) throw new Error('Image indisponible')
    const scale = Math.min(1, MAX_IMAGE_EDGE / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
    const context = canvas.getContext('2d', { willReadFrequently: true })
    if (!context) return undefined
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height)
    const result = revealTcfObjectBackground(pixels.data, canvas.width, canvas.height, hasWarmTcfObjectBackdrop(src))
    if (result === 'native') return src
    if (result === 'opaque') return undefined
    context.putImageData(pixels, 0, 0)
    return canvas.toDataURL('image/webp', .94)
  } finally {
    clearTimeout(timer)
  }
}

export function tcfObjectCutout(src: string): Promise<string | undefined> {
  const previous = cache.get(src)
  if (previous) {
    cache.delete(src)
    cache.set(src, previous)
    return previous
  }
  if (cache.size >= MAX_CACHE_SIZE) cache.delete(cache.keys().next().value!)
  const prepared = renderCutout(src).catch(() => {
    if (cache.get(src) === prepared) cache.delete(src)
    return undefined
  })
  cache.set(src, prepared)
  return prepared
}

/** PDF capture clones the DOM, so the print copy must already hold the transparent image bytes. */
export async function waitForTcfPrintImages(root: HTMLElement): Promise<void> {
  await Promise.all(Array.from(root.querySelectorAll<HTMLImageElement>('img[data-tcf-object-source]'), async image => {
    const source = image.dataset.tcfObjectSource!
    if (!image.classList.contains('is-tcf-object-cutout')) {
      const cutout = await tcfObjectCutout(source)
      if (!cutout || image.dataset.tcfObjectSource !== source) return
      image.src = cutout
      image.classList.add('is-tcf-object-cutout')
    }
    await image.decode().catch(() => undefined)
  }))
}
