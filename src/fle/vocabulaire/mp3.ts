import { tcfSilenceSrc } from '@/tcf/co-audio-playlist'
import { Mp3Encoder } from '@breezystack/lamejs'
import { audioGroup, oralPauses } from './groupe'

const rate = 44100
const secondsBetweenWords = 2

// Les anciens MP3 ont des fréquences et des silences différents. Les décoder
// en mono à la même fréquence avant de produire un unique flux lisible partout.
function speech(buffer: AudioBuffer) {
  const samples = buffer.getChannelData(0)
  // Des interlocuteurs peuvent être enregistrés sur des canaux différents.
  for (let channel = 1; channel < buffer.numberOfChannels; channel++) {
    const other = buffer.getChannelData(channel)
    for (let i = 0; i < samples.length; i++) samples[i] = (samples[i] * channel + other[i]) / (channel + 1)
  }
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
  const pause = new Int16Array((group.oral ? oralPauses : secondsBetweenWords) * rate)
  const repeated = new Map<string, Int16Array>()
  const firstWord = group.tracks.length - group.labels.length
  for (const [i, src] of group.tracks.entries()) {
    signal.throwIfAborted()
    // La séquence TCF inclut ses propres temps de lecture et de réponse.
    // Ne pas passer les plages de silence dans le filtre de parole.
    if ((group.association || group.playlist) && (src===tcfSilenceSrc(30) || src===tcfSilenceSrc(15))) {
      const silence=new Int16Array(rate*3)
      for (let n=0;n<(src===tcfSilenceSrc(30)?10:5);n++) {
        signal.throwIfAborted()
        encode(silence)
        await new Promise(resolve=>setTimeout(resolve,0))
      }
      continue
    }
    let samples = repeated.get(src)
    if (!samples) {
      const response = await fetch(src, { signal })
      if (!response.ok) throw new Error('Enregistrement indisponible')
      samples = speech(await context.decodeAudioData(await response.arrayBuffer()))
      if (group.tracks.includes(src, i + 1)) repeated.set(src, samples)
    }
    if (i > 0 && !group.association && !group.playlist) encode(group.oral || i > firstWord ? pause : pause.subarray(0, i < firstWord ? rate / 2 : rate))
    // Laisser le navigateur répondre pendant les dialogues longs.
    for (let j = 0; j < samples.length; j += rate * 3) {
      signal.throwIfAborted()
      encode(samples.subarray(j, j + rate * 3))
      await new Promise(resolve => setTimeout(resolve, 0))
    }
  }
  chunks.push(new Uint8Array(encoder.flush()))
  return new Blob(chunks, { type: 'audio/mpeg' })
}
