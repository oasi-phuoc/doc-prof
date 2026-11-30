type Bytes = Uint8Array<ArrayBuffer>

const encoder = new TextEncoder()

function bytes(value: number, width = Math.max(1, Math.ceil(Math.log2(value + 1) / 8))): Bytes {
  const output = new Uint8Array(width)
  for (let i = width - 1; i >= 0; i--) {
    output[i] = value % 256
    value = Math.floor(value / 256)
  }
  return output
}

function join(parts: readonly Bytes[]): Bytes {
  const output = new Uint8Array(parts.reduce((total, part) => total + part.length, 0))
  let offset = 0
  for (const part of parts) {
    output.set(part, offset)
    offset += part.length
  }
  return output
}

function element(id: number, ...payload: Bytes[]): Bytes {
  const length = payload.reduce((total, part) => total + part.length, 0)
  // The leading bit encodes the field's width. An all-ones length is reserved.
  const width = Math.ceil(Math.log2(length + 2) / 7)
  return join([bytes(id), bytes(2 ** (width * 7) + length, width), ...payload])
}

function integer(id: number, value: number, width?: number): Bytes {
  return element(id, bytes(value, width))
}

/** Lossy WebP wraps one VP8 keyframe in a RIFF container. */
export async function vp8Frame(webp: Blob): Promise<Bytes> {
  const data = await webp.arrayBuffer()
  const view = new DataView(data)
  for (let offset = 12; offset + 8 <= view.byteLength;) {
    const size = view.getUint32(offset + 4, true)
    const next = offset + 8 + size
    if (next > view.byteLength) break
    if (view.getUint32(offset) === 0x56503820) return new Uint8Array(data, offset + 8, size)
    offset = next + (size % 2)
  }
  throw new Error('VP8 indisponible')
}

export type TutorialFrame = { picture: Bytes; duration: number }

/** Each instructional slide is an independently seekable still frame. Durations are in ms. */
export function tutorialWebm(frames: readonly TutorialFrame[], width: number, height: number): Blob {
  const header = element(0x1a45dfa3, integer(0x4286, 1), integer(0x42f7, 1),
    integer(0x42f2, 4), integer(0x42f3, 8), element(0x4282, encoder.encode('webm')),
    integer(0x4287, 4), integer(0x4285, 2))
  const duration = new Uint8Array(8)
  new DataView(duration.buffer).setFloat64(0, frames.reduce((total, frame) => total + frame.duration, 0))
  const app = encoder.encode('ClairFLE')
  const info = element(0x1549a966, integer(0x2ad7b1, 1_000_000), element(0x4489, duration),
    element(0x4d80, app), element(0x5741, app))
  const tracks = element(0x1654ae6b, element(0xae,
    integer(0xd7, 1), integer(0x73c5, 1), integer(0x83, 1), integer(0x9c, 0),
    element(0x86, encoder.encode('V_VP8')), element(0xe0, integer(0xb0, width), integer(0xba, height))))

  const cuesId = 0x1c53bb6b
  const seekHead = (position: number) => element(0x114d9b74, element(0x4dbb,
    element(0x53ab, bytes(cuesId)), integer(0x53ac, position, 4)))
  let position = seekHead(0).length + info.length + tracks.length
  let time = 0
  const cues: Bytes[] = []
  const clusters = frames.map(({ picture, duration }) => {
    const block = element(0xa1, Uint8Array.of(0x81, 0, 0, 0), picture)
    const cluster = element(0x1f43b675, integer(0xe7, time),
      element(0xa0, block, integer(0x9b, duration)))
    cues.push(element(0xbb, integer(0xb3, time), element(0xb7, integer(0xf7, 1), integer(0xf1, position))))
    position += cluster.length
    time += duration
    return cluster
  })
  const index = element(cuesId, ...cues)
  const length = position + index.length
  const sizeWidth = Math.ceil(Math.log2(length + 2) / 7)
  return new Blob([header, bytes(0x18538067), bytes(2 ** (sizeWidth * 7) + length, sizeWidth),
    seekHead(position), info, tracks, ...clusters, index], { type: 'video/webm' })
}
