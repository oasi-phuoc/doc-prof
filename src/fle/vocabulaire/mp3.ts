import { Mp3Encoder } from '@breezystack/lamejs'
import { audioGroup } from './groupe'

const rate = 44100
const secondsBetweenWords = 2

// Les anciens MP3 ont des fréquences et des silences différents. Les décoder
// en mono à la même fréquence avant de produire un unique flux lisible partout.
function speech(buffer: AudioBuffer) {
  const samples = buffer.getChannelData(0)
  let start = 0, end = samples.length
  while (start < end && Math.abs(samples[start]) < 0.006) start++
  while (end > start && Math.abs(samples[end - 1]) < 0.006) end--
  if (start === end) throw new Error('Piste silencieuse')
  const pcm = samples.subarray(Math.max(0,start - 2205),end + 2205)
  let peak = 0
  for (const v of pcm) peak = Math.max(peak, Math.abs(v))
  const gain = Math.min(3, 0.9 / peak) * 32767
  return Int16Array.from(pcm, v => Math.round(v * gain))
}

export async function groupMp3(selection: string, signal: AbortSignal) {
  const group = audioGroup(selection)
  if (!group) throw new Error('Sélection indisponible')
  const context = new OfflineAudioContext(1, 1, rate)
  const encoder = new Mp3Encoder(1, rate, 128)
  const chunks: Uint8Array<ArrayBuffer>[] = []
  const encode = (pcm: Int16Array) => {
    const block = encoder.encodeBuffer(pcm)
    if (block.length) chunks.push(new Uint8Array(block))
  }
  const pause = new Int16Array(secondsBetweenWords * rate)
  for (const [i, src] of group.tracks.entries()) {
    signal.throwIfAborted()
    const response = await fetch(src, { signal })
    if (!response.ok) throw new Error('Enregistrement indisponible')
    const decoded = await context.decodeAudioData(await response.arrayBuffer())
    signal.throwIfAborted()
    if (i > 0) encode(i === 1 ? pause.subarray(0, rate / 2) : i === 2 ? pause.subarray(0, rate) : pause)
    encode(speech(decoded))
  }
  chunks.push(new Uint8Array(encoder.flush()))
  return new Blob(chunks, { type: 'audio/mpeg' })
}
