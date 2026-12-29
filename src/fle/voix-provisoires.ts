import manifest from './voix-provisoires.json'

type Clip = {
  kind:string, id:string, src:string, label:string, units:string[],
  code?:number, genre?:string
}
const clips:Clip[]=manifest.clips

// Une prise validée reste prioritaire. La clé du vocabulaire est toujours le
// libellé prononcé en entier (article inclus), jamais la position sur la page.
export const localWords=new Map(clips.filter(c=>c.kind==='mot').map(c=>[c.id,c.src]))
export const localTitles=new Map(clips.filter(c=>c.kind==='titre').map(c=>[c.id,c.src]))
export const localMissions=new Map(clips.filter(c=>c.kind==='mission').map(c=>[c.id,c]))
export const localDocuments=clips.filter((c):c is Clip & {code:number,genre:string}=>
  c.kind==='co' && c.code!=null && !!c.genre)
