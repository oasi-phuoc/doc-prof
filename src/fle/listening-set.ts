import { catalogueScenes } from './co/scenes-sources'
import { sceneRevisionFor } from './co/scene-revision'
import { createRng, shuffle } from '@/math/rng'
import { buildCoAssociationPlaylist } from '@/tcf/co-audio-playlist'

import scenes from './co/scenes.json'
import otherScenes from './co/scenes-tcf.json'
import { missionScenes, sceneTopics } from './co/scenes-missions'
import { listeningTopics } from './co/selection'

type Clip = { art:string, label:string, src:string }
function clip(code:string, art:string, label:string):Clip {
  const [track,part]=code.split('-')
  return {art:'bb-a11-'+code+'-'+art,label,
    src:'/lib/audio/grammaire/co/bonjour/a11/piste-'+track+'-extrait-'+part+'.mp3'}
}
const friends=clip('020-1','deux-amies-se-saluent-sur-un-trottoir','Deux amies se saluent.')
const greeting=clip('020-2','deux-adultes-se-saluent-dune-poignee-de-main','Deux adultes se disent bonjour.')
const goodbyeClip=clip('020-5','deux-personnes-se-disent-au-revoir-dans-la-rue','Deux adultes se disent au revoir.')
const market=clip('107-1','une-cliente-fait-ses-achats-a-un-etal-de-fruits','Une cliente demande du raisin.')
const bakery=clip('107-2','un-pere-et-son-enfant-parlent-a-la-boulangere','Un père et son enfant achètent du pain.')
// Conserver les cinq premières références des QR déjà distribués.
const legacy=[friends,greeting,goodbyeClip,market,bakery]
const originalScenes=[...scenes,...legacy.map(({art,src,label},i)=>({
  code:200+i,src,label,image:'/lib/images/tcf/co/scenes/ecoutes-a1/'+art+'.webp',
  group:['amis','rencontre','depart','marche','boulangerie'][i],
}))]
// Les codes figurent sur des QR déjà imprimés. Les ajouts du catalogue manuel
// ne changent jamais la permutation des fiches créées à partir d’une graine.
export const listeningScenes=[...originalScenes,...missionScenes,...otherScenes,...catalogueScenes]
export type DialogueScene = typeof listeningScenes[number]
export type SceneRow = {code:number,slot:number} // ordre d’impression A–F, pistes 1–4 puis leurres 5 et 6
const byCode=new Map(listeningScenes.map(clip=>[clip.code,clip]))

function originalPriority(unit:string) {
  const focus=listeningTopics(unit).scenes
  return unit==='salutations' ? [...focus,200,201,202] : focus
}

export function priorityScenes(unit:string) {
  const topic=sceneTopics[unit]
  return topic ? [...topic.focus,...topic.related] : originalPriority(unit)
}

// Toutes les sorties (PDF, corrigé, lecteur et MP3) partent des mêmes six lignes.
function fromRows(rows:SceneRow[]) {
  const ordered=rows.slice().sort((a,b)=>a.slot-b.slot)
  if (rows.length!==6 || ordered.some((row,i)=>row.slot!==i+1 || !byCode.has(row.code))) return
  const clips=ordered.slice(0,4).map(row=>byCode.get(row.code)!)
  const pictures=rows.map(row=>byCode.get(row.code)!.image)
  if (new Set(pictures).size!==6 || new Set(clips.map(c=>c.src)).size!==4) return
  return {rows,clips,pictures,selection:'scenes.'+clips.map(c=>c.code).join('-')}
}

// Sans révision, conserver les tirages des fiches enregistrées et leurs QR.
export function listeningSet(seed=0,unit='salutations',revision:0|1|2=0, rows?:SceneRow[]) {
  if (Array.isArray(rows) && rows.every(r=>r && Number.isInteger(r.code))) {
    const custom=fromRows(rows)
    if (custom) return custom
  }
  const rng=createRng(seed)
  const topic=revision>=sceneRevisionFor(unit) ? sceneTopics[unit] : undefined
  const selected:typeof listeningScenes=[]
  function take(bank:typeof listeningScenes,n:number) {
    for(const item of shuffle(rng,bank)) {
      if(selected.length>=n) break
      if(!selected.some(c=>c.group===item.group || c.image===item.image || c.src===item.src)) selected.push(item)
    }
  }
  if(topic) {
    const focus=listeningScenes.filter(c=>topic.focus.includes(c.code))
    const related=listeningScenes.filter(c=>topic.related.includes(c.code))
    take(focus,2)
    take(related,3)
    take([...focus,...related],6)
  } else {
    const priority=originalPriority(unit)
    take(originalScenes.filter(c=>priority.includes(c.code)),2)
    take(originalScenes,6)
  }
  const clips=shuffle(rng,selected.slice(0,4))
  const slots=[...clips,...selected.slice(4)]
  return fromRows(shuffle(rng,selected).map(scene=>({code:scene.code,slot:slots.indexOf(scene)+1})))!
}

export function dialogueTracks(selection:string) {
  if (/^scenes\.\d{1,5}(-\d{1,5}){3}$/.test(selection)) {
    const clips=selection.slice(7).split('-').map(code=>byCode.get(Number(code)))
    if (new Set(clips).size!==4 || !clips.every(Boolean)) return
    return buildCoAssociationPlaylist(clips.map(c=>c!.src))
  }
  if (!/^dialogues\.[0-4]{4}$/.test(selection)) return
  const codes=selection.slice('dialogues.'.length)
  if (new Set(codes).size!==4 || !['0','3','4'].every(code=>codes.includes(code))) return
  return buildCoAssociationPlaylist([...codes].map(code=>legacy[Number(code)].src))
}
