/**
 * Composition d’audios de nombres 1–1000 à partir de
 * `public/lib/audio/nombre/{1..100}.mp3` + cent / mille (vocabulaire).
 *
 * Noms de fichiers : voir `@/francais/soutien/download-name`
 * (`TCM-CFR_NOMBRE-MULTIPLICATION_Semestre-1.zip` avec les deux WAV).
 *
 * Les playlists groupées sont décodées puis réencodées en un seul WAV :
 * coller des MP3 bout à bout casse durée / barre de progression.
 */
import {
  tcmCfrAudioDownloadName,
  tcmCfrAudioZipDownloadName,
  type TcmCfrAudioKind,
} from '@/francais/soutien/download-name'
import { loadAudioClips } from '@/lib/audio-clips'
import { zipStoreBlob } from '@/lib/zip-store'

export {
  tcmCfrAudioDownloadName,
  tcmCfrAudioZipDownloadName,
  tcmCfrSemestre,
  type TcmCfrAudioKind,
} from '@/francais/soutien/download-name'

export type TcmCfrAudioPlaylist = {
  parts: readonly string[]
  kind?: TcmCfrAudioKind
  exerciseNo?: number
}

const NOMBRE_DIR = '/lib/audio/nombre'
const MESURES_DIR = '/lib/audio/vocabulaire/nombres-mesures'

export const FOIS_AUDIO = `${NOMBRE_DIR}/fois.mp3`

/** Silence de 6 s entre chaque nombre / chaque calcul au téléchargement. */
export const SILENCE_6S_AUDIO = `${NOMBRE_DIR}/silence-6s.mp3`

/** Déduit NOMBRE / MULTIPLICATION à partir de la playlist (présence de `fois.mp3`). */
export function tcmCfrAudioKindFromParts(parts: readonly string[]): TcmCfrAudioKind {
  return parts.some((p) => p === FOIS_AUDIO || p.endsWith('/fois.mp3'))
    ? 'MULTIPLICATION'
    : 'NOMBRE'
}

function writeString(view: DataView, offset: number, text: string) {
  for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i))
}

/** Encode un AudioBuffer en WAV PCM 16-bit. */
export function encodeWav(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels
  const sampleRate = buffer.sampleRate
  const samples = buffer.length
  const bytesPerSample = 2
  const blockAlign = numChannels * bytesPerSample
  const dataSize = samples * blockAlign
  const ab = new ArrayBuffer(44 + dataSize)
  const view = new DataView(ab)
  writeString(view, 0, 'RIFF')
  view.setUint32(4, 36 + dataSize, true)
  writeString(view, 8, 'WAVE')
  writeString(view, 12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, numChannels, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * blockAlign, true)
  view.setUint16(32, blockAlign, true)
  view.setUint16(34, bytesPerSample * 8, true)
  writeString(view, 36, 'data')
  view.setUint32(40, dataSize, true)

  const channels: Float32Array[] = []
  for (let c = 0; c < numChannels; c++) channels.push(buffer.getChannelData(c))
  let offset = 44
  for (let i = 0; i < samples; i++) {
    for (let c = 0; c < numChannels; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c]![i]!))
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true)
      offset += 2
    }
  }
  return new Blob([ab], { type: 'audio/wav' })
}

export async function encodeWavCancellable(buffer: AudioBuffer, signal?: AbortSignal): Promise<Blob> {
  const numChannels = buffer.numberOfChannels
  const sampleRate = buffer.sampleRate
  const samples = buffer.length
  const bytesPerSample = 2
  const blockAlign = numChannels * bytesPerSample
  const dataSize = samples * blockAlign
  const ab = new ArrayBuffer(44 + dataSize)
  const view = new DataView(ab)
  writeString(view, 0, 'RIFF')
  view.setUint32(4, 36 + dataSize, true)
  writeString(view, 8, 'WAVE')
  writeString(view, 12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, numChannels, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * blockAlign, true)
  view.setUint16(32, blockAlign, true)
  view.setUint16(34, bytesPerSample * 8, true)
  writeString(view, 36, 'data')
  view.setUint32(40, dataSize, true)

  const channels: Float32Array[] = []
  for (let c = 0; c < numChannels; c++) channels.push(buffer.getChannelData(c))
  let offset = 44
  for (let i = 0; i < samples; i++) {
    if (i % 65536 === 0) {
      await new Promise(resolve => setTimeout(resolve, 0))
      signal?.throwIfAborted()
    }
    for (let c = 0; c < numChannels; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c]![i]!))
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true)
      offset += 2
    }
  }
  return new Blob([ab], { type: 'audio/wav' })
}

function createAudioContext(): AudioContext {
  const AC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  return new AC()
}

const JUNCTION_SILENCE = 0.001

/** Raccourcit de 0,5 s chaque silence entre les mots d’un « nombre plus/moins nombre ». */
export function spokenJunctionSeconds(parts: readonly string[]) {
  return parts.some((part) => /\/(?:plus|moins)\.mp3$/.test(part)) ? 0.5 : 0
}

/** Retire jusqu’à `seconds` de silence à chaque jointure, sans couper la parole. */
export function junctionRanges(lengths: readonly number[], isQuiet: (buffer: number, index: number) => boolean, sampleRate: number, seconds: number) {
  const ranges = lengths.map((length) => ({ start: 0, end: length }))
  const budget = Math.max(0, Math.round(seconds * sampleRate))
  for (let i = 0; i < ranges.length - 1; i++) {
    let left = budget
    while (left > 0 && ranges[i]!.end > ranges[i]!.start && isQuiet(i, ranges[i]!.end - 1)) {
      ranges[i]!.end -= 1
      left -= 1
    }
    const next = ranges[i + 1]!
    while (left > 0 && next.start < lengths[i + 1]! && isQuiet(i + 1, next.start)) {
      next.start += 1
      left -= 1
    }
  }
  return ranges
}

/**
 * Concatène des fichiers audio (MP3 TTS) en un seul WAV continu.
 * Évite le collage binaire MP3 qui fait avancer / reculer la barre de progression.
 */
export async function concatMp3(urls: readonly string[], options: { signal?: AbortSignal; onProgress?: (done: number, total: number) => void; trimJunctionSeconds?: number } = {}): Promise<Blob> {
  options.signal?.throwIfAborted()
  if (urls.length === 0) return new Blob([], { type: 'audio/wav' })
  if (urls.length === 1) {
    const res = await fetch(urls[0]!, { signal: options.signal })
    if (!res.ok) throw new Error(`Audio introuvable : ${urls[0]}`)
    const ab = await res.arrayBuffer()
    const ctx = createAudioContext()
    try {
      const decoded = await ctx.decodeAudioData(ab.slice(0))
      options.signal?.throwIfAborted()
      options.onProgress?.(1, 1)
      return await encodeWavCancellable(decoded, options.signal)
    } finally {
      await ctx.close().catch(() => undefined)
    }
  }

  const ctx = createAudioContext()
  try {
    const clips = await loadAudioClips(urls, async (url, signal) => {
      const res = await fetch(url, { signal })
      if (!res.ok) throw new Error(`Audio introuvable : ${url}`)
      const data = await res.arrayBuffer()
      signal.throwIfAborted()
      return ctx.decodeAudioData(data)
    }, options)
    const decoded = urls.map(url => clips.get(url)!)
    const sampleRate = decoded[0]!.sampleRate
    const numChannels = Math.max(...decoded.map((b) => b.numberOfChannels))
    for (const buf of decoded) {
      if (buf.sampleRate !== sampleRate) {
        throw new Error(
          `Fréquences d’échantillonnage incompatibles (${buf.sampleRate} ≠ ${sampleRate}).`,
        )
      }
    }
    const ranges = junctionRanges(
      decoded.map((buf) => buf.length),
      (buffer, index) => {
        const buf = decoded[buffer]!
        for (let c = 0; c < buf.numberOfChannels; c++) if (Math.abs(buf.getChannelData(c)[index]!) >= JUNCTION_SILENCE) return false
        return true
      },
      sampleRate,
      options.trimJunctionSeconds ?? 0,
    )
    const totalLength = ranges.reduce((n, range) => n + range.end - range.start, 0)
    const out = ctx.createBuffer(numChannels, totalLength, sampleRate)
    let offset = 0
    decoded.forEach((buf, index) => {
      const range = ranges[index]!
      for (let c = 0; c < numChannels; c++) {
        out.getChannelData(c).set(buf.getChannelData(Math.min(c, buf.numberOfChannels - 1)).subarray(range.start, range.end), offset)
      }
      offset += range.end - range.start
    })
    await new Promise(resolve => setTimeout(resolve, 0))
    options.signal?.throwIfAborted()
    return await encodeWavCancellable(out, options.signal)
  } finally {
    await ctx.close().catch(() => undefined)
  }
}

/**
 * Enchaîne plusieurs playlists (un nombre ou un calcul chacune)
 * avec 6 secondes de silence entre elles.
 */
export async function concatPlaylistsWithGap(
  playlists: readonly (readonly string[])[],
  gapUrl = SILENCE_6S_AUDIO,
  options: { signal?: AbortSignal; onProgress?: (done: number, total: number) => void; trimJunctionSeconds?: number } = {},
): Promise<Blob> {
  const urls: string[] = []
  for (let i = 0; i < playlists.length; i++) {
    urls.push(...playlists[i]!)
    if (i < playlists.length - 1) urls.push(gapUrl)
  }
  if (urls.length === 0) return new Blob([], { type: 'audio/wav' })
  if (!options.trimJunctionSeconds) return concatMp3(urls, options)
  const kept: string[] = []
  const temporary: string[] = []
  try {
    for (const [index, parts] of playlists.entries()) {
      if (parts.length > 1) {
        const blob = await concatMp3(parts, { ...options, onProgress: undefined })
        const url = URL.createObjectURL(blob)
        temporary.push(url)
        kept.push(url)
      } else if (parts[0]) kept.push(parts[0])
      if (index < playlists.length - 1) kept.push(gapUrl)
    }
    return await concatMp3(kept, { ...options, trimJunctionSeconds: 0 })
  } finally {
    for (const url of temporary) URL.revokeObjectURL(url)
  }
}

async function downloadBlob(blob: Blob, filename: string) {
  const objectUrl = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = objectUrl
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(objectUrl)
}

export type TcmCfrAudioGroup = {
  kind: TcmCfrAudioKind
  parts: string[][]
  exerciseNo?: number
}

function asPlaylist(
  input: readonly string[] | TcmCfrAudioPlaylist,
): TcmCfrAudioPlaylist | null {
  if (Array.isArray(input)) {
    return input.length > 0 ? { parts: input } : null
  }
  const row = input as TcmCfrAudioPlaylist
  return row.parts.length > 0 ? row : null
}

/** Groupe les playlists nombres / multiplications (type d’exercice ou `fois.mp3`). */
export function groupTcmCfrPlaylists(
  playlists: readonly (readonly string[] | TcmCfrAudioPlaylist)[],
): TcmCfrAudioGroup[] {
  const byKind: Record<TcmCfrAudioKind, TcmCfrAudioGroup> = {
    NOMBRE: { kind: 'NOMBRE', parts: [] },
    MULTIPLICATION: { kind: 'MULTIPLICATION', parts: [] },
  }
  for (const raw of playlists) {
    const row = asPlaylist(raw)
    if (!row) continue
    const kind = row.kind ?? tcmCfrAudioKindFromParts(row.parts)
    const group = byKind[kind]
    group.parts.push([...row.parts])
    if (group.exerciseNo == null && row.exerciseNo != null && row.exerciseNo > 0) {
      group.exerciseNo = row.exerciseNo
    }
  }
  return (['NOMBRE', 'MULTIPLICATION'] as const)
    .map((kind) => byKind[kind])
    .filter((group) => group.parts.length > 0)
}

/**
 * Télécharge les audios TCM CFR groupés :
 * nombres + multiplications dans un ZIP (un WAV chacun, 6 s entre les items).
 * Un seul fichier si un seul type est présent.
 */
export async function downloadTcmCfrAudios(
  playlists: readonly (readonly string[] | TcmCfrAudioPlaylist)[],
  options: { signal?: AbortSignal; onProgress?: (done: number, total: number) => void } = {},
): Promise<number> {
  const groups = groupTcmCfrPlaylists(playlists)
  if (groups.length === 0) return 0

  const files: { name: string; blob: Blob }[] = []
  const denise = await import('@/tcm-csc/denise-recordings')
  const montage = denise.cscDeniseRecordingsReady() ? await import('@/tcm-csc/denise-audio') : null
  for (const group of groups) {
    try {
      const groupOptions = { ...options, onProgress: (done: number, total: number) => options.onProgress?.(files.length + done / total, groups.length) }
      const blob = montage
        ? await montage.renderCscDeniseAudio(montage.planCfrDeniseAudio(group.kind === 'MULTIPLICATION' ? 'multiplications' : 'nombres', group.parts), groupOptions)
        : await concatPlaylistsWithGap(group.parts, undefined, groupOptions)
      files.push({
        name: tcmCfrAudioDownloadName({ kind: group.kind, exerciseNo: group.exerciseNo }),
        blob,
      })
    } catch {
      options.signal?.throwIfAborted()
      throw new Error("Impossible de préparer toutes les pistes audio.")
    }
  }
  options.signal?.throwIfAborted()
  if (files.length === 0) return 0
  if (files.length === 1) {
    await downloadBlob(files[0]!.blob, files[0]!.name)
    return 1
  }

  const zip = await zipStoreBlob(files.map((file) => ({ name: file.name, data: file.blob })), undefined, options.signal)
  options.signal?.throwIfAborted()
  await downloadBlob(zip, tcmCfrAudioZipDownloadName())
  return files.length
}

/** Chemins MP3 à enchaîner pour lire `n` (1–1000). */
export function numberAudioParts(n: number): string[] {
  const value = Math.max(1, Math.min(1000, Math.round(n)))
  if (value <= 100) return [`${NOMBRE_DIR}/${value}.mp3`]
  if (value === 1000) return [`${MESURES_DIR}/mille.mp3`]
  const hundreds = Math.floor(value / 100)
  const rest = value % 100
  const parts: string[] = []
  if (hundreds === 1) {
    parts.push(`${NOMBRE_DIR}/100.mp3`)
  } else {
    parts.push(`${NOMBRE_DIR}/${hundreds}.mp3`)
    parts.push(`${MESURES_DIR}/cent.mp3`)
  }
  if (rest > 0) parts.push(`${NOMBRE_DIR}/${rest}.mp3`)
  return parts
}

/** Playlist pour « a fois b ». */
export function mulAudioParts(a: number, b: number): string[] {
  return [...numberAudioParts(a), FOIS_AUDIO, ...numberAudioParts(b)]
}
