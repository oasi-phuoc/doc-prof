import { localDocuments } from '../voix-provisoires'
import documents from './documents.json'
import { listeningTopics } from './selection'

// Les codes imprimés sont permanents. Ne pas renuméroter les entrées des deux banques.
export const recordings = new Map(documents.map(doc=>[doc.code,doc]))
const extra=new Map<string,number[]>()
for(const {code,id,label:title,src,genre,units} of localDocuments){
  if(recordings.has(code)) throw Error('Code de document oral déjà utilisé · '+code)
  recordings.set(code,{code,id,title,src,genre})
  for(const unit of units)extra.set(unit,[...extra.get(unit)??[],code])
}

export function documentsFor(unit:string) {
  const codes=[...listeningTopics(unit).documents,...extra.get(unit)??[]]
  return codes.map(code=>recordings.get(code)!)
}
export function recording(unit:string,index=0) {
  const bank=documentsFor(unit)
  return bank[index] ?? bank[0]
}
export const oralLabels={
  CO:'Compréhension orale I',
  CO2:'Compréhension orale II',
}

// Certains supports existent comme piste de grammaire et comme extrait TCF.
// Leur code reste valable pour la réimpression, mais dans une nouvelle série
// un même échange ne compte qu’une fois, quelle que soit sa prise de son.
const sameContent=new Map<number,number>([
  [17,2],[18,5],[27,7],[35,8],[39,0],[41,4],[51,16],[55,6],[111,28],
  [152,13],[170,38],[177,141],[178,30],[205,25],[210,158],[245,209],
  [246,36],[249,234],[255,29],[264,240],[266,257],[270,104],[274,106],
  [277,190],[278,276],[281,233],[311,37],[318,189],[326,50],[356,52],
  [409,3],[411,241],[547,175],[700,113],
])

// Chaque série complétée garde ses propres enregistrements et uniquement les
// extraits communs pertinents. Les codes, contrairement aux positions, sont
// stables si le catalogue se développe. Les anciens QR ne sont pas filtrés.
const sharedByUnit:Record<string, readonly number[]> = {
  'a2-l01':[108,521,427,485,486,487,488,489,400,600,825,658,681,349,745],
  achatA2:[108,521,427,485,486,487,488,400,600,825,658,681,349,745],
  paiementA2:[469],
  livraisonA2:[176,393,802,961],
  savA2:[109,522,861,911,601,847],
  'a2-l02':[116,590,891,892,692,699,741,743,561,909,959],
  autoA2:[892,716,574,590,890],
  locationAutoA2:[273],
  'a2-l03':[49,180,181,730,731,732,320],
  visiteA2:[71,130,180,181,730,731,732],
  demenagementA2:[182],
  'a2-l04':[],
  sejourA2:[76],
  banqueA2:[469,769],
  forfaitA2:[900],
  reportageA2:[],
  'a2-l05':[22],
  'piqueNiqueA2':[884,656],
  'a2-l06':[118,114,810],
  'salsaA2':[118,668,519],
  'a2-l07':[777],
  'preparatifsA2':[239,530,531,615,612,810,1249,1250,1394,1611,1612,1802,2260,2261,2262,2263],
  'a2-l08':[531,810,1251,1252,1395,1803,2264,2265,2266,2267,2268,2269],
  'venteLivresA2':[176,895],
  'a2-l09':[858,804],
  'collecteA2':[],
  'a2-l10':[702],
  'menuVegetarienA2':[236,531],
  'a2-l11':[930],
  'poterieA2':[],
  'a2-l12':[698,821,905,906],
  'saladeA2':[902,598,374,1263,1404,1405,1623,1812,2336,2337,2338,2339,2340],
  'a2-l13':[562,698,720,855,856,857,905,906,894,1264,1624,1813,2341,2342,2343,2344,2345,2346,2347],
}

export function initialListeningTrack(unit:string) {
  return sharedByUnit[unit] ? listeningOrder(unit)[0] : undefined
}

// Conserver les index absolus, y compris quand le premier document demandé
// correspond à une ancienne piste. Alterner les formats à chaque tour.
export function listeningOrder(unit:string,track?:number) {
  const bank=documentsFor(unit)
  const first=track!==undefined && bank[track] ? track : 0
  const shared=sharedByUnit[unit]
  const seen=new Set<number>()
  const byGenre=new Map<string,number[]>()
  for (let offset=0;offset<bank.length;offset++) {
    const index=(first+offset)%bank.length
    const {code,genre,id}=bank[index]
    if (shared && index!==track && !id.startsWith('fle-co-'+unit+'-') && !shared.includes(code)) continue
    const content=sameContent.get(code) ?? code
    if (seen.has(content)) continue
    seen.add(content)
    const group=byGenre.get(genre) ?? []
    group.push(index)
    byGenre.set(genre,group)
  }
  const result:number[]=[]
  while (result.length<seen.size) {
    for (const group of byGenre.values()) {
      if (group.length) result.push(group.shift()!)
    }
  }
  return result
}
