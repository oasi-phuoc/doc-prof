import { tokenizeAlpha } from '@/jeux/alpha-phonics'

export const E_SOUND_GRAPHEMES = ['e', 'eu', 'œu', 'oeu', 'œ', 'oe'] as const

/** Noms concrets retenus pour les exercices de mots, avec leur déterminant. */
export const E_NOUN_ARTICLES: Readonly<Record<string, 'Un' | 'Une'>> = {
  agrafeuse: 'Une', appartement: 'Un', ascenseur: 'Un', aspirateur: 'Un',
  betterave: 'Une', beurre: 'Un', biberon: 'Un', bleuet: 'Un', boulangerie: 'Une',
  boxeur: 'Un', bracelet: 'Un', brebis: 'Une', boucherie: 'Une', cadenas: 'Un',
  cafetière: 'Une', carrefour: 'Un', casserole: 'Une', céleri: 'Un', cerise: 'Une',
  cerisier: 'Un', chanteuse: 'Une', chargeur: 'Un', chemin: 'Un', cheminée: 'Une',
  chemise: 'Une', chenille: 'Une', cheval: 'Un', classeur: 'Un', climatiseur: 'Un',
  cœur: 'Un', coeur: 'Un', coiffeur: 'Un', coiffeuse: 'Une', congélateur: 'Un',
  coquelicot: 'Un', crevette: 'Une', danseuse: 'Une', docteur: 'Un',
  doseur: 'Un', douleur: 'Une', écureuil: 'Un', enveloppe: 'Une', éleveur: 'Un',
  extincteur: 'Un', fauteuil: 'Un', fenêtre: 'Une', fenouil: 'Un', feu: 'Un',
  feuille: 'Une', feutre: 'Un', fleur: 'Une', fleuriste: 'Un', fleuve: 'Un',
  genou: 'Un', grenade: 'Une', grenier: 'Un', grenouille: 'Une', heure: 'Une',
  immeuble: 'Un', interrupteur: 'Un', javelot: 'Un', jeu: 'Un', livreuse: 'Une',
  marguerite: 'Une', marqueur: 'Un', melon: 'Un', menu: 'Un', meuble: 'Un',
  mixeur: 'Un', nœud: 'Un', noisetier: 'Un', ordinateur: 'Un', œuf: 'Un',
  paquebot: 'Un', pâquerette: 'Une', passeport: 'Un', pelote: 'Une', peluche: 'Une',
  penderie: 'Une', peuplier: 'Un', pieuvre: 'Une', portefeuille: 'Un',
  professeure: 'Une', radiateur: 'Un', rapporteur: 'Un', recette: 'Une',
  recyclage: 'Un', réfrigérateur: 'Un', renard: 'Un', repas: 'Un', requin: 'Un',
  sauterelle: 'Une', semaine: 'Une', serveur: 'Un', serveuse: 'Une', sœur: 'Une',
  surligneur: 'Un', tournesol: 'Un', tournevis: 'Un', tracteur: 'Un', vendeur: 'Un',
  vendeuse: 'Une', ventilateur: 'Un', vœu: 'Un',
}

const SPOKEN_FINAL_E = new Set(['ce', 'de', 'je', 'le', 'me', 'ne', 'que', 'se', 'te'])
const EU_AS_U = /^(?:eu|eus|eut|eue|eues|eûmes|eûtes|eurent)$/u
const SILENT_MEDIAL_E = /^(?:mademoiselles?|madeleines?|samedis?)$/u
const VOWEL = /^[aàâäeéèêëiîïoôöuùûüyÿœæ]/u
const OPEN_NEXT_SYLLABLE = /^(?:[bcdfgklmnprstvz]|ch|gn|ph|qu|th|[bcdfgkptv][lr])[aàâäeéèêëiîïoôöuùûüyÿœæ]/u

function readsAsSchwa(word: string, index: number): boolean {
  if (SPOKEN_FINAL_E.has(word)) return true
  if (word === 'dehors' && index === 1) return true
  const before = word.slice(0, index)
  const after = word.slice(index + 1)
  if (!before || VOWEL.test(after) || !OPEN_NEXT_SYLLABLE.test(after)) return false
  // Dans « samedi » le e disparaît en français courant.
  if (SILENT_MEDIAL_E.test(word)) return false
  // « changeons » et « mangeait » : le e sert à lire G comme dans « girafe ».
  if (/g$/u.test(before) && /^[aàâoôuùû]/u.test(after)) return false
  return true
}

/** Repère e /ə/, eu et œu /ø/ ou /œ/ dans des mots complets. */
export function eSoundSegments(text: string, digraphsOnly = false): Array<{ text: string; hit: boolean }> {
  const segments: Array<{ text: string; hit: boolean }> = []
  const normalized = text.normalize('NFC')
  let offset = 0
  for (const { 0: value, index } of normalized.matchAll(/\p{L}+/gu)) {
    if (offset < index) segments.push({ text: normalized.slice(offset, index), hit: false })
    const word = value.toLocaleLowerCase('fr')
    let pos = 0
    for (const segment of tokenizeAlpha(value)) {
      const spelling = segment.text.toLocaleLowerCase('fr')
      const hit = segment.tone === 'eu'
        ? !EU_AS_U.test(word) && !/^gageures?$/u.test(word)
        : !digraphsOnly && spelling === 'e' && readsAsSchwa(word, pos)
      segments.push({ text: segment.text, hit })
      pos += segment.text.length
    }
    offset = index + value.length
  }
  if (offset < normalized.length) segments.push({ text: normalized.slice(offset), hit: false })
  return segments
}
