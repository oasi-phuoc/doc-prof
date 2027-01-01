// Le support précède la tâche. Une même unité peut combiner plusieurs
// présentations, chacune à partir de sa propre banque de cas et de corrigés.
export type CasA2 = {
  support?: string
  titre?: string
  image?: string
  photos?: {image:string,alt:string,legende?:string}[]
  alt?: string
  legende?: string
  clock?: string
  colonnes?: string[]
  lignes?: string[][]
  cartes?: string[]
  paires?: [string,string][]
  indices?: string[]
  phrase?: string
  choix?: string[]
  reponse: string
  explication?: string
}
export type FormatA2 = 'annonces'|'etiquette'|'photo'|'note'|'message'|'courriel'|'dialogue'|
  'tableau'|'agenda'|'frise'|'relier'|'classer'|'choix'|'trous'|'ordre'|'corriger'|'transformer'|
  'production'|'billet'|'panneau'|'liste'|'recit'|'formulaire'|'question'
export type SerieA2 = {
  format: FormatA2
  consigne: string
  cas: CasA2[]
  quantite?: number
  exemple?: string
  ouvert?: boolean
}
export type BanquesA2 = Record<number,SerieA2>
