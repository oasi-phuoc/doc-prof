// Chaque identifiant reste stable quand une notion est ajoutée au sous-thème.
// Les crochets délimitent seulement la forme étudiée, imprimée en gras et en couleur.
export type Notion = {
  id:string
  title:string
  image:string
  alt:string
  scene:string[]
  rule:string
  head:[string,string]
  rows:[string,string][]
  change:string
  why:string
  pairs:[string,string][]
  remember:string
}
