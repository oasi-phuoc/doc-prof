import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import loader from './gattegno-loader.cjs'

const { root, load } = loader
const modelId = 'eleven_v4'
const caroline = 'kwhMCf63M8O3rCfnQ3oQ'
const tag = 'v4'
const speed = 0.7
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const options = { timeoutInSeconds: 45, maxRetries: 0 }
const clean = word => word.trim().normalize('NFC').replaceAll("'", '’')
// Ces doublets ont la même prononciation. Ne pas dire « barre oblique ».
const homophones = new Set(['fiancé / fiancée', 'marié / mariée', 'divorcé / divorcée', 'séparé / séparée', 'seul / seule'])

export function inventory(lessons = []) {
  const { courses } = load(root + '/src/grammaire/theory/fle/course')
  const { wordBank, unitTitles } = load(root + '/src/fle/dossier/parcours')
  const { libelleAudio } = load(root + '/src/fle/vocabulaire/voix')
  const items = new Map()
  for (const id of lessons) {
    if (!courses.some(l => l.id === id)) throw new Error('Leçon inconnue · ' + id)
  }
  for (const lesson of courses) {
    for (const [unit] of unitTitles('fle-' + lesson.id) ?? [[lesson.id]]) {
      for (const card of wordBank(lesson, unit)) {
        const word = clean(libelleAudio(card.word, unit))
        const text = homophones.has(word) ? word.split(' / ')[0] : word.replaceAll(' / ', ', ')
        const item = items.get(word) ?? { word, text, uses: [], missing: false }
        item.uses.push(lesson.id + '/' + unit)
        if ((!lessons.length || lessons.includes(lesson.id)) &&
            (!card.audio || !existsSync(join(root, 'public', card.audio)))) item.missing = true
        items.set(word, item)
      }
    }
  }
  // Un libellé commun conserve tous ses niveaux même si le lot porte sur une seule leçon.
  return [...items.values()].filter(i => !lessons.length || i.uses.some(u => lessons.includes(u.split('/')[0])))
    .sort((a, b) => Number(b.uses.some(u => u.startsWith('a1-'))) - Number(a.uses.some(u => u.startsWith('a1-'))) ||
      Number(b.missing) - Number(a.missing))
}

export function announcements(kind) {
  const { consignesCO, annoncesVocabulaire } = load(root+'/src/fle/vocabulaire/annonces')
  const titles = load(root+'/src/fle/dossier/titres-ecoutes.json')
  const texts = kind === 'co' ? Object.values(consignesCO) :
    kind === 'titres-co' ? Object.values(titles).map(t => t.title) :
    [...annoncesVocabulaire.values()].map(t => t.text)
  return [...new Set(texts)].map(text => ({word:text, text, uses:[], announcement:true}))
}

export function selectProfile(models, voices, previous) {
  const model = models.find(m => m.canDoTextToSpeech &&
    m.modelId === modelId &&
    (!m.languages?.length || m.languages.some(l => l.languageId === 'fr')))
  if (!model) throw new Error('ElevenLabs V4 en français indisponible. Vérifier npm run elevenlabs:check.')
  const voice = voices.find(v => v.voiceId === caroline && !v.isLegacy)
  if (!voice || (previous.voiceId && previous.voiceId !== caroline))
    throw new Error('Voix féminine Caroline introuvable ou incompatible avec le lot V4.')
  return { voice, model }
}

// Un seul ralentissement dans le fichier pour la lecture, le téléchargement et le ZIP.
// Les prises précédentes gardent leur voix et leur provenance.
export function slowMp3(bytes, text, voice, segment) {
  const label = voice ? [tag, voice, 'lent'].join(' ') : 'lent'
  // Découper une prise groupée avant le ralentissement, sans réencoder deux fois.
  if (segment && !(Number.isFinite(segment.start) && Number.isFinite(segment.end) &&
      segment.start >= 0 && segment.end > segment.start)) throw new Error('Intervalle audio invalide.')
  // Lire le flux jusqu’au bout pour ne pas fermer le canal d’entrée de Node sur Windows.
  const trim = segment ? `aselect='between(t,${segment.start},${segment.end})',asetpts=N/SR/TB,` : ''
  return execFileSync('ffmpeg', ['-v','error','-xerror','-f','mp3','-i','pipe:0','-map','0:a:0',
    '-af',trim + 'rubberband=tempo=' + speed + ':pitch=1,adelay=180:all=1,apad=pad_dur=0.32,asetpts=N/SR/TB',
    '-ar','44100','-c:a','libmp3lame','-b:a','128k','-map_metadata','-1','-id3v2_version','3',
    '-metadata','title=' + text,'-metadata','genre=' + label,'-metadata','speed=' + speed,
    ...(voice ? ['-metadata','artist=' + voice,'-metadata','version=' + tag,'-metadata','model=' + modelId] : []),
    '-f','mp3','pipe:1'], { input:bytes })
}

function checkMp3(bytes) {
  const { streams, format } = JSON.parse(execFileSync('ffprobe', ['-v','error','-select_streams','a:0',
    '-show_entries','stream=codec_name:format_tags=version,model,speed','-of','json','-i','pipe:0'], { input:bytes }))
  if (streams[0]?.codec_name !== 'mp3') throw new Error('Format audio inattendu.')
  if (Number(format.tags?.speed) !== speed || format.tags?.version !== tag || format.tags?.model !== modelId) throw new Error('Tag V4 absent.')
  const samples = execFileSync('ffmpeg', ['-v','error','-xerror','-i','pipe:0','-ac','1','-ar','16000','-f','s16le','pipe:1'],
    { input:bytes, maxBuffer:1024*1024 })
  const duration = samples.length / 32000
  if (!samples.some(byte => byte !== 0)) throw new Error('Piste silencieuse.')
  if (duration < 0.2 || duration > 20) throw new Error('Durée MP3 incohérente.')
}

export function isCurrent(folder, index, { word, text }) {
  const clip = index.clips[word]
  if (index.voiceId !== caroline || index.modelId !== modelId || clip?.tag !== tag || clip.modelId !== modelId ||
      clip.voiceId !== index.voiceId || clip.speed !== speed || clip.text !== text || !clip.sha256 ||
      clip.src !== clipPath(clip.sha256)) return false
  const file = join(folder,'public',clip.src)
  // L’empreinte porte sur le MP3 après vérification des métadonnées et du décodage.
  return existsSync(file) && digest(readFileSync(file)) === clip.sha256
}

function clipPath(hash) {
  return '/lib/audio/vocabulaire/fle/' + hash.slice(0,16) + '-' + tag + '.mp3'
}

// Point d’entrée commun au SDK et aux prises téléchargées depuis le connecteur ElevenLabs.
export function saveClip({ folder, index, word, text, bytes, voiceId, modelId:sourceModel, generationId, segment, credits, uses = [], announcement = false }) {
  if (sourceModel !== modelId || voiceId !== caroline) throw new Error('Prise ElevenLabs V4 attendue.')
  if (index.voiceId && voiceId !== index.voiceId) throw new Error('Changement de voix.')
  const tagged = slowMp3(bytes, text, 'Caroline', segment)
  checkMp3(tagged)
  const sha256 = digest(tagged)
  const src = clipPath(sha256)
  const file = join(folder, 'public', src)
  mkdirSync(dirname(file), { recursive:true })
  writeFileSync(file + '.part', tagged)
  renameSync(file + '.part', file)
  index.voiceName = 'Caroline'
  index.voiceId = voiceId
  index.modelId = modelId
  const levels = [...new Set(uses.map(unit => unit.split('-')[0].toUpperCase()))].sort()
  index.clips[word] = { text, src, tag, speed, modelId, voiceId, generationId, segment, sha256, credits, levels }
  const manifest = join(folder, 'src/fle/vocabulaire', announcement ? 'annonces.json' : 'voix.json')
  writeFileSync(manifest + '.part', JSON.stringify(index,null,2) + '\n')
  renameSync(manifest + '.part', manifest)
}

export async function record({ client, folder, profile, index, pending }) {
  const { voice, model } = profile
  if (model.modelId !== modelId || voice.voiceId !== caroline || index.voiceId && voice.voiceId !== index.voiceId)
    throw new Error('Voix ou modèle incompatible avec le lot V4.')
  for (const { word, text, uses, announcement } of pending) {
    if (isCurrent(folder, index, { word, text })) continue
    const { data, rawResponse } = await client.textToSpeech.convert(voice.voiceId, {
      modelId, languageCode:'fr', outputFormat:'mp3_44100_128', text,
    }, options).withRawResponse()
    const bytes = Buffer.from(await new Response(data).arrayBuffer())
    const cost = rawResponse.headers.get('character-cost')
    const credits = cost != null && Number.isFinite(Number(cost)) ? Number(cost) : undefined
    saveClip({ folder, index, word, text, uses, announcement, bytes, voiceId:voice.voiceId, modelId, credits })
    console.log(word, credits == null ? '' : credits + ' crédits')
  }
}

async function run() {
  const { values:args } = parseArgs({ options:{
    co:{type:'boolean'}, 'titres-co':{type:'boolean'}, 'titres-vocabulaire':{type:'boolean'},
    lesson:{type:'string',multiple:true}, all:{type:'boolean'}, list:{type:'boolean'}, generate:{type:'boolean'}, missing:{type:'boolean'},
  } })
  const kinds = ['co','titres-co','titres-vocabulaire'].filter(key => args[key])
  if (kinds.length > 1 || kinds.length && (args.lesson || args.all || args.missing))
    throw new Error('Choisir un seul lot d’annonces ou un lot de vocabulaire.')
  const kind = kinds[0]
  if (args.all && args.lesson) throw new Error('Choisir --all ou --lesson.')
  if (args.generate && !kind && !args.all && !args.lesson) throw new Error('Préciser --lesson a1-l01 ou --all avant génération.')
  const cards = kind ? announcements(kind) : inventory(args.lesson)
  const index = JSON.parse(readFileSync(join(root,'src/fle/vocabulaire',kind ? 'annonces.json' : 'voix.json'), 'utf8'))
  const pending = cards.filter(item => (!args.missing || item.missing) && !isCurrent(root, index, item))
  if (args.list) {
    if (args.generate) throw new Error('Choisir --list ou --generate.')
    console.log(JSON.stringify(pending, null, 2))
    return
  }
  const chars = pending.reduce((n, item) => n + item.text.length, 0)
  const uses = cards.flatMap(w => w.uses).filter(unit => !args.lesson || args.lesson.includes(unit.split('/')[0]))
  if (!kind) console.log(uses.length, 'cartes,', cards.length, 'libellés distincts.')
  console.log(pending.length, pending.length === 1 ? 'prise à réaliser,' : 'prises à réaliser,', chars, 'caractères.')
  if (!args.generate || !pending.length) return
  if (!process.env.ELEVENLABS_API_KEY?.trim()) throw new Error('Secret ELEVENLABS_API_KEY absent de l’environnement.')
  for (const program of ['ffprobe','ffmpeg']) execFileSync(program,['-version'],{stdio:'ignore'})
  const client = new ElevenLabsClient({ apiKey:process.env.ELEVENLABS_API_KEY.trim() })
  try {
    const models = await client.models.list(options)
    const { voices } = await client.voices.getAll({ showLegacy:false },options)
    const profile = selectProfile(models, voices, index)
    const rates = profile.model.modelRates
    const rate = rates?.characterCostMultiplier ?? profile.model.tokenCostFactor
    console.log('Voix',profile.voice.name, '· modèle',profile.model.modelId)
    if (rate != null) console.log('Estimation hors remises éventuelles', Math.ceil(chars * rate), 'crédits.')
    if (kind) {
      const subscription = await client.user.subscription.get(options)
      const balance = subscription.characterLimit - subscription.characterCount
      if (!Number.isFinite(balance) || balance < Math.ceil(chars * (rate ?? 1))) {
        console.error('Crédits inclus insuffisants pour ce lot. Aucune synthèse lancée.')
        process.exitCode = 1
        return
      }
    }
    await record({ client, folder:root, profile, index, pending })
  } catch (e) {
    if (e.statusCode) throw new Error('ElevenLabs a répondu HTTP ' + e.statusCode + '. Vérifier les droits et les crédits.')
    if (e.message?.startsWith('ElevenLabs V4') || e.message?.startsWith('Voix féminine')) throw e
    throw new Error('Lot interrompu. Vérifier la connexion, les droits et le dernier MP3. Les prises déjà indexées sont conservées.')
  }
}
if (resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  run().catch(e => { console.error(e.message); process.exitCode = 1 })
}
