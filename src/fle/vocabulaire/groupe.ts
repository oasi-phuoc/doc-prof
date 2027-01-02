import archives from './archives-famille.json'
import { months, timeThemes } from './temps'
import { localDocuments, localMissions } from '../voix-provisoires'
import titles from '../dossier/titres-ecoutes.json'
import banks from '../dossier/banques.json'
import { appearance, previousAppearance, character, extraCharacter, positions } from './description'
import { annonce, annoncesVocabulaire, blocsCO, consignesCO } from './annonces'
import { greetingUnit, greetingWords } from '../salutations'
import { audioMot, libelleAudio } from './voix'

type Entry = { code: string, word: string, audio?: string }
const lists = new Map<string, Entry[]>(Object.entries(banks))

// Les cartes retirées restent accessibles uniquement via les anciens QR imprimés.
for (const [unit, retired] of Object.entries(archives)) {
  lists.set(unit, [...(lists.get(unit) ?? []), ...retired])
}

// Conserver A à O pour les portraits déjà imprimés. Un mot garde son code
// si l’ordre change sur la fiche ou si sa piste devient disponible plus tard.
function addWords(unit:string, cards:{word:string, audio?:string}[], codes:Record<string,string>) {
  const existing = lists.get(unit) ?? []
  const extra = cards.filter(c => codes[c.word]).map(c => ({word:c.word, audio:c.audio, code:codes[c.word]}))
  lists.set(unit,[...existing,...extra])
}
addWords(greetingUnit,greetingWords,{
  bonjour:'A', bonsoir:'B', monsieur:'C', salut:'D', 'au revoir':'E', madame:'F',
  merci:'G', bien:'H', 'le matin':'I', oui:'J', non:'K', 'le soir':'L',
})
addWords('descriptionLieu',positions,{
  'à gauche de':'A', 'à droite de':'B', dans:'C', sur:'D', sous:'E', 'au-dessus de':'F',
  'au-dessous de':'G', devant:'H', derrière:'I', entre:'J', 'à côté de':'K',
  'en haut':'L', 'en bas':'M', ici:'N', 'là-bas':'O',
})
// Les anciens mots (dont les couleurs) restent lisibles sur les fiches déjà imprimées.
const portraitCodes:Record<string,string>={
  faible:'s',corpulent:'t',svelte:'u',vieux:'v',beau:'w',laid:'x',joli:'y',moche:'z',négligé:'0',lisses:'1',
  musclé:'k',verts:'l',raides:'m',ondulés:'n',gris:'o',clairs:'p',foncés:'q',chauve:'r',
  gros:'V',âgé:'W',courts:'X',longs:'Y',blonds:'Z',bruns:'a',
  bouclés:'b',frisés:'c',fort:'d',élégant:'e',châtains:'f',noirs:'g',blancs:'h',bleus:'i',sportif:'j',
}
addWords('portrait',Object.keys(portraitCodes).map(word=>appearance.find(c=>c.word===word)??{word}),portraitCodes)
addWords('portrait',previousAppearance,{
  mince:'P', 'les cheveux courts':'Q', 'les cheveux longs':'R', 'les cheveux bouclés':'S',
  'les cheveux frisés':'T', roux:'U',
})
addWords('caractere',[...character,...extraCharacter,{word:'méchant'},{word:'paresseux'}],{
  réservé:'V',sociable:'W',discret:'X',sérieux:'Y',drôle:'Z',courageux:'a',honnête:'b',organisé:'c',aimable:'d',
  patient:'A', impatient:'B', calme:'C', timide:'D', gentil:'E', poli:'F', impoli:'G',
  méchant:'H', doux:'I', nerveux:'J', paresseux:'K', travailleur:'L', joyeux:'M',
  souriant:'N', extraverti:'P',
  généreux:'Q', serviable:'R', bavard:'S', curieux:'T', attentif:'U',
})
// Le code O reste réservé au QR des anciennes fiches.
addWords('caractere',[{word:'de la patience'}],{'de la patience':'O'})
addWords('dateInvitation',timeThemes.dateInvitation.cards,{'aujourd’hui':'P',demain:'Q',hier:'R'})
addWords('mois',months,Object.fromEntries(months.map((m,i)=>[m.word,String.fromCharCode(65+i)])))
// Les quinze anciens codes A–O restent attribués aux premières fiches.
addWords('saisons',[{word:'la désalpe'},{word:'la Saint-Nicolas'}],{'la désalpe':'R','la Saint-Nicolas':'S'})
addWords('saisons',timeThemes.saisons.cards,{
  'le carnaval':'P','la fête nationale suisse':'Q',Halloween:'T','la Saint-Valentin':'U',
  'la Toussaint':'V','la Pentecôte':'W',
})
addWords('heureInvitation',[{word:'l’heure pile'}],{'l’heure pile':'S'})
addWords('heureInvitation',timeThemes.heureInvitation.cards,{
  'le cadran':'P','la petite aiguille':'Q','la grande aiguille':'R','l’heure':'b',
  'un quart d’heure':'T','une demi-heure':'U','trois quarts d’heure':'V','et quart':'W',
  'et demie':'X','moins le quart':'Y','midi':'Z','minuit':'a',
})
export const additionalTitles = new Map([
  [greetingUnit,'Les salutations'],
  ['mois','Les mois'],['dateInvitation',timeThemes.dateInvitation.title],
  ['descriptionLieu','La description du lieu'], ['portrait','La description physique'], ['caractere','Le caractère'],
])

const bySource = new Map(Object.entries(titles))
for(const {code,src,label:title} of localDocuments)bySource.set(src,{code:'document.'+code,title})
const byCode = new Map([...bySource].map(([src,t]) => [t.code, { ...t, src }]))
export function comprehension(src: string) {
  const item = bySource.get(src)
  if (!item) throw new Error('Titre de compréhension orale manquant · ' + src)
  return item
}

export const oralPauses = 2

// Le code court est permanent dans son sous-thème. Le QR imprimé reste
// utilisable quand l'ordre du lexique ou une prise de voix change.
export function audioSelection(unit: string, words: { word: string }[]) {
  const entries = lists.get(unit)
  if (!entries) return
  const codes = new Map(entries.filter(w => audioMot(w.word, w.audio || undefined, unit)).map(w => [w.word, w.code]))
  const selected = words.flatMap(w => codes.get(w.word) ?? [])
  // Les ajouts personnels sans code sont annoncés dans GroupDownload. Les mots
  // du catalogue, eux, doivent tous être lus dans l’ordre de la fiche.
  if (!selected.length) return
  const selection = unit + '.' + selected.join('')
  if (additionalTitles.has(unit) && !audioGroup(selection)) return
  return selection
}

import { recordings } from '../co/media'
import { buildCoLongPlaylist } from '@/tcf/co-audio-playlist'
import { dialogueTracks } from '../listening-set'

export function audioGroup(selection: string) {
  // Garder le QR imprimé quand on remplace une prise, quel que soit son nom de fichier.
  if (selection.startsWith('mission.')) {
    const clip=localMissions.get(selection.slice(8))
    if (!clip) return
    return {subject:'Mise en situation',title:clip.label,tracks:[clip.src,clip.src],
      labels:[] as string[],oral:true,mission:true}
  }
  if (/^document\.\d{1,5}$/.test(selection)) {
    const doc=recordings.get(Number(selection.slice(9)))
    if (!doc) return
    return {subject:'Compréhension orale',title:doc.title,tracks:buildCoLongPlaylist(doc.src),labels:[] as string[],oral:true,association:false,playlist:true}
  }
  const dialogues=dialogueTracks(selection)
  if (dialogues) return {subject:'Compréhension orale',title:'Quatre dialogues en images',tracks:dialogues,labels:[] as string[],oral:true,association:true}
  const oral = byCode.get(selection)
  if (oral) {
    const { title, src } = oral
    return { subject: consignesCO.intro, title, tracks: blocsCO(title,src), labels: [] as string[], oral: true }
  }
  const [unit, codes, extra] = selection.split('.')
  const entries = lists.get(unit)
  const intro = annoncesVocabulaire.get('intro')
  const header = annoncesVocabulaire.get(unit)
  const title = additionalTitles.get(unit) ?? header?.text
  if (!entries || !intro || !title || !codes || extra != null || new Set(codes).size !== codes.length) return
  const spokenTitle = annonce(title, header?.text===title ? header.src : undefined)
  const tracks = spokenTitle ? [intro.src, spokenTitle] : [intro.src]
  const labels: string[] = []
  for (const code of codes) {
    const entry = entries.find(e => e.code === code)
    if (!entry) return
    const src = audioMot(entry.word, entry.audio || undefined, unit)
    if (!src) return
    labels.push(libelleAudio(entry.word, unit))
    tracks.push(src)
  }
  return { subject: 'Vocabulaire', title, tracks, labels, oral: false }
}

export function groupUrl(selection: string) {
  return '/?audio-fle=' + encodeURIComponent(selection)
}
