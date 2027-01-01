import type { TcfQuestionQcmTexte } from '@/tcf/types'
import type { Layout, Reading } from '..'

// Les identifiants des sous-thèmes sont aussi ceux des anciennes fiches.
export function readingLevel(unit:string) {
  if (unit.startsWith('fle-b1-')) return 'fle-b1'
  if (unit.startsWith('a2-') || unit.endsWith('A2') || unit.startsWith('fle-a2-')) return 'fle-a2'
  return 'fle-a1'
}

type Format =
  | ['dialogue' | 'situation' | 'advert', dessin: string, description: string]
  | ['mail' | 'sent', de: string, à: string]
  | ['sms', contact: string]
  | ['notice' | 'announcement' | 'news' | 'story']

// Le premier choix est le passage à repérer. L'éditeur mélange les trois choix.
// Une réponse rédigée peut préciser le corrigé sur les lignes.
type Item = [question: string, réponse: string, distracteurA: string, distracteurB: string, modèle?: string]
export type Support = [Format, titre: string, texte: string, Item, Item, Item, Item]

function layout([genre, first, second]: Format): Layout {
  switch (genre) {
    case 'dialogue': case 'situation': case 'advert': {
      const path=first.startsWith('/lib/images/vocabulaire/') ? first : '/lib/images/grammaire/fle/'+first
      return {genre, image:[path+'.webp',second]}
    }
    case 'mail': case 'sent': return {genre, from:first, to:second}
    case 'sms': return {genre, from:first, thread:true}
    default: return {genre}
  }
}

function question([enonce, answer, a, b, model]: Item): TcfQuestionQcmTexte {
  return {
    enonce, type_reponse:'qcm_texte',
    choix:[answer,a,b].map((texte,i)=>({id:String(i+1),texte,correct:i===0})),
    formes:model ? {lignes:{nb_lignes:1,reponse_modele:model}} : undefined,
  }
}

export function documents(unit:string, rows:Support[]):Reading[] {
  return rows.map(([format,title,texte,...questions])=>({
    ...layout(format), title,
    source:{id:'fle-ce/'+unit+'/'+title, support:{texte}, questions:questions.map(question)},
  }))
}
