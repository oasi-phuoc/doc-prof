import { createRng, shuffle } from '@/math/rng'
import { buildCoAssociationPlaylist } from '@/tcf/co-audio-playlist'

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
const distractors=['bb-a11-029-1-un-eleve-pose-une-question-a-son-professeur','bb-a12-030-1-une-patiente-parle-au-medecin-avant-lexamen']

export function listeningSet(seed=0) {
  const rng=createRng(seed)
  const clips=shuffle(rng,[friends,seed%2 ? goodbyeClip : greeting,market,bakery])
  const pictures=shuffle(rng,[...clips.map(c=>c.art),...distractors])
  return {clips,pictures,selection:'dialogues.'+clips.map(c=>codebook.indexOf(c)).join('')}
}

// Les codes imprimés restent stables, même si le tirage change.
const codebook=[friends,greeting,goodbyeClip,market,bakery]
export function dialogueTracks(selection:string) {
  if (!/^dialogues\.[0-4]{4}$/.test(selection)) return
  const codes=selection.slice('dialogues.'.length)
  if (new Set(codes).size!==4 || !['0','3','4'].every(code=>codes.includes(code))) return
  return buildCoAssociationPlaylist([...codes].map(code=>codebook[Number(code)].src))
}
