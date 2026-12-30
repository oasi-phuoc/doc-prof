import { createRng, shuffle } from '@/math/rng'
import { buildCoAssociationPlaylist } from '@/tcf/co-audio-playlist'

import scenes from './co/scenes.json'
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
export const listeningScenes=[...scenes,...legacy.map(({art,src,label},i)=>({
  code:200+i,src,label,image:'/lib/images/tcf/co/scenes/ecoutes-a1/'+art+'.webp',
  group:['amis','rencontre','depart','marche','boulangerie'][i],
}))]
const byCode=new Map(listeningScenes.map(clip=>[clip.code,clip]))

export function priorityScenes(unit:string) {
  const focus=listeningTopics(unit).scenes
  return unit==='salutations' ? [...focus,200,201,202] : focus
}

export function listeningSet(seed=0,unit='salutations') {
  const rng=createRng(seed)
  const priority=priorityScenes(unit)
  const selected:typeof listeningScenes=[]
  function take(bank:typeof listeningScenes,n:number) {
    for(const item of shuffle(rng,bank)) {
      if(selected.length>=n) break
      if(!selected.some(c=>c.group===item.group || c.image===item.image || c.src===item.src)) selected.push(item)
    }
  }
  take(listeningScenes.filter(c=>priority.includes(c.code)),2)
  take(listeningScenes,6)
  const clips=shuffle(rng,selected.slice(0,4))
  const pictures=shuffle(rng,selected.map(c=>c.image))
  return {clips,pictures,selection:'scenes.'+clips.map(c=>c.code).join('-')}
}

export function dialogueTracks(selection:string) {
  if (/^scenes\.\d{1,3}(-\d{1,3}){3}$/.test(selection)) {
    const clips=selection.slice(7).split('-').map(code=>byCode.get(Number(code)))
    if (new Set(clips).size!==4 || !clips.every(Boolean)) return
    return buildCoAssociationPlaylist(clips.map(c=>c!.src))
  }
  if (!/^dialogues\.[0-4]{4}$/.test(selection)) return
  const codes=selection.slice('dialogues.'.length)
  if (new Set(codes).size!==4 || !['0','3','4'].every(code=>codes.includes(code))) return
  return buildCoAssociationPlaylist([...codes].map(code=>legacy[Number(code)].src))
}
