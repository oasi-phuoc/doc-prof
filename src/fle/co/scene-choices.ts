import { listeningScenes, priorityScenes, type SceneRow } from '../listening-set'
import { localMissions } from '../voix-provisoires'
import { documentsFor } from './media'
import { listeningTopics } from './selection'

// Le premier sous-thème de chaque famille est celui de selection.ts. Un dialogue
// peut convenir à plusieurs leçons. Les codes restent stables pour les QR.
const related:Record<string,number[]>={
  salutations:[502,505,506,524,525,530,557,581,582],
  metiers:[502,524,530,556,579,580],
  'a1-l02':[506,521,536,539,548,552,574,578,581],
  descriptionLieu:[502,519,521,531,552,567,310,314,416,417,418,419],
  dateInvitation:[500,505,513,515,517,534,537,538,542,557,569,573,574,579,581,582],
  buffet:[509,520,534,538,548,563,569,572,327],
  adresse:[508,519,411,412,413,414,415],
  'a1-l05':[508,411,413,414,415,423],
  'a1-l06':[527,548,566,574,300,378,396,402],
  vieClasse:[501,502,510,511,512,524,525,528,529,534,535,543,544,545,546,547,550,558,560,575,577,578],
  tempsJournee:[500,513,517,537,542,550,563,573,365,366,367,368,369],
  'a1-l10':[507,521,522,530,531,552,581,348],
  monCorps:[554,567,577,323,337],
  'a1-l14':[554,567,577,337],
  'a1-l15':[513,516,519,532,541,542,550,571,304,441,442],
  'a1-l16':[513,517,518,523,526,527,539,541,542,549,550,551,554,556,571,576],
  'a1-l17':[503,513,514,517,518,523,526,540,549,551,562],
  'a1-l18':[500,503,514,532,540,551,552,562,570,571,382],
  'a1-l19':[500,536,541,557,561,571,576,325],
  'a1-l20':[501,505,515,516,529,532,555,558,559,564,573,582],
  'a2-l01':[403,504,507,508,520,522,530,531,533,537,538,539,553,565,567,568,581],
  'a2-l02':[513,523,539,541,542,549,550,554,556,576],
  'a2-l03':[301,373,378,379,380,381,383,384,385,386,387,411,416,420,421,422,423],
  'a2-l04':[533,545,568,374,375,455,457],
  reportageA2:[505,532,534,555,557,559,569,573,580,582,406,407,408],
  preparatifsA2:[501,522,533,534,548,555,580,406,407,409,410],
  menuVegetarienA2:[509,520,534,538,563,569,572,406,407,408,409,410],
  poterieA2:[514,532,540,551,555,564,570,571,580],
  gardeA2:[500,527,557,561,574,577,354,362,425,426],
  pauseA2:[510,524,535,544,575,578,579,580,436,453],
  boulangerieA2:[524,530,537,538,545,579,580,327,328,329,330,345],
  'fle-b1-l01':[506,524,539,574,581], 'fle-b1-l02':[510,524,544,575,578,580],
  'fle-b1-l03':[508,411,416,420,421], 'fle-b1-l04':[507,533,553,568,403],
  'fle-b1-l05':[509,534,563,569,572], 'fle-b1-l06':[505,557,559,573,582],
  'fle-b1-l07':[519,532,554,556,576], 'fle-b1-l08':[510,544,545,575,578],
  'fle-b1-l09':[554,556,567,577,337], 'fle-b1-l10':[549,550,554,556,576],
  'fle-b1-l11':[509,534,563,569,572], 'fle-b1-l12':[501,555,558,559,580],
  'fle-b1-l13':[510,544,579,580,345], 'fle-b1-l14':[514,540,551,562,571],
  'fle-b1-l15':[519,541,549,550,576], 'fle-b1-communication':[505,524,569,573,579,581],
}

export function sceneChoices(unit:string) {
  const topic=listeningTopics(unit)
  const units=topic.units.split(' ')
  const ids=new Set([...priorityScenes(unit),...topic.scenes,...related[units[0]]??[]])
  const recordings=new Set(documentsFor(unit).map(doc=>doc.src))
  const own=new Set<string>()
  for(const clip of localMissions.values()){
    if(clip.units.includes(unit)) own.add(clip.src)
    if(clip.units.some(id=>units.includes(id)))recordings.add(clip.src)
  }
  const sorted=listeningScenes.slice().sort((a,b)=>a.label.localeCompare(b.label,'fr'))
  return {
    theme:sorted.filter(s=>own.has(s.src) || ids.has(s.code) || recordings.has(s.src))
      .sort((a,b)=>Number(own.has(b.src))-Number(own.has(a.src))),
    catalogue:sorted,
  }
}

// Les flèches changent uniquement la place de la carte. Un changement de
// numéro échange les deux rôles, sans perdre de piste ni doubler un leurre.
export function moveScene(rows:SceneRow[], from:number, to:number) {
  if(from===to || !rows[from] || !rows[to])return rows
  const next=rows.slice()
  next.splice(to,0,...next.splice(from,1))
  return next
}

export function editScene(rows:SceneRow[], index:number, code:number, slot:number) {
  const before=rows[index].slot
  return rows.map((row,i)=>i===index ? {slot,code} : row.slot===slot ? {...row,slot:before} : row)
}
