import { NUMBER_RIDDLE_INSTRUCTION, NUMBER_RIDDLE_MAX_QUESTIONS, numberRiddle, numberRiddleOrder } from './number-riddles'
import { int, pick, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const BASE_TEN_EXCHANGES = 'nombres-echanges-base-dix'
export const NUMBER_TAGS = 'nombres-associer-ecritures'
export const THROWING_GAME = 'nombres-jeu-de-lancers'
export const THROWING_GAME_MAX_QUESTIONS = 4
export const NUMBER_RIDDLES = 'nombres-qui-suis-je'
export const LARGE_COLLECTIONS = 'nombres-compter-en-images'
export const COMPARISON_WORKSHOP = 'nombres-atelier-comparaison'
export const COLOR_BEAMS_MAX_DISCS = 4
export const COLOR_BEAMS_MIN_NUMBERS = 6
export const COLOR_BEAMS_DEFAULT_NUMBERS = 12
export const COLOR_BEAMS_MAX_NUMBERS = 20
export const NUMBER_PLACEMENT_MAX_QUESTIONS = 6
const COMBINE_DIGITS_INSTRUCTION = 'Utilise chacune des neuf cartes une fois. Compose trois nombres qui se suivent.'
const FROG_COLORING_INSTRUCTION = 'Colorie chaque mouche avec la couleur de sa grenouille.'
export const FROG_COLORS = [
  { name: 'verte', color: '#5fad54' },
  { name: 'bleue', color: '#35a5d0' },
  { name: 'jaune', color: '#e8ba26' },
] as const
export const NUMBER_LINE = 'nombres-droite-graduee'
export const NUMBER_SEQUENCE = 'nombres-suite'
export const NUMBER_SEQUENCES_TOPIC = 'suites-nombres'
export const NUMBER_DECOMPOSITION = 'nombres-decompose'
export const COMPARISON_WORKSHOP_EXERCISES = {
  faisceaux: 'Faisceaux de couleurs', place: 'Chaque nombre à sa place', combine: 'Combiner des chiffres',
  'encadrer-10': 'Encadrer par 10', 'encadrer-100': 'Encadrer par 100',
  grenouilles: 'Les grenouilles ont faim', entre: 'Un nombre entre deux',
  classer: 'Nombres à classer', ranger: 'Ranger les nombres', extremes: 'Plus petit ou plus grand', taches: 'Les nombres tachés',
} as const
export const NUMERACY_VARIANTS = {
  [BASE_TEN_EXCHANGES]: { blocs: 'Compter les pièces', argent: 'Échanger des billets et des pièces', somme: 'Somme des billets et des pièces' },
  [NUMBER_DECOMPOSITION]: { guidee: 'Aide sous les nombres', ligne: 'Exemple puis un seul trait' },
  [NUMBER_LINE]: { fleches: 'Lire les flèches', intervalles: 'Colorier les intervalles', traits: 'Colorier les graduations' },
} as const
export type NumeracyVariantType = keyof typeof NUMERACY_VARIANTS

type Chip = { text: string; color?: string; match?: boolean; pair?: number }
type PromptRow = { text: string; answer: string }
export type NumberWorkshop =
  | { kind:'sequence'; step:number; values:number[]; clues:number[] }
  | { kind:'axis'; variant:string; start:number; step:number; divisions:number; major:number; marks:number[] }
  | { kind:'base-ten'; amount:[number,number,number]; money:boolean; exchange:boolean }
  | { kind:'collection'; subject:'moutons'|'carres'|'billes'|'feuilles'; number:number; goal?:number }
  | { kind:'throws'; players:{ name:string; tokens:[number,number,number] }[] }
  | { kind:'tags'; number:number; options:Chip[] }
  | { kind: 'bounds'; step: 10 | 100; number: number; lower: number; upper: number }
  | { kind:'group'; riddle?: true; riddleModel?: number; title?:string; prompt?:string; clues?:string[]; options:Chip[]; rows?:PromptRow[]; circle?:boolean; frogs?:boolean; consecutiveNumbers?: string[] }

export function isNumberWorkshop(type:string) {
  return isComparisonWorkshop(type) || (type !== NUMBER_DECOMPOSITION && Object.hasOwn(NUMERACY_VARIANTS,type)) ||
    [NUMBER_TAGS,THROWING_GAME,NUMBER_RIDDLES,LARGE_COLLECTIONS,NUMBER_SEQUENCE].includes(type)
}

export function comparisonWorkshopExercise(variant: string) {
  return `${COMPARISON_WORKSHOP}-${variant}`
}

export function comparisonWorkshopVariant(type: string, variant?: string) {
  if (type === COMPARISON_WORKSHOP) return variant ?? 'faisceaux'
  if (!type.startsWith(`${COMPARISON_WORKSHOP}-`)) return undefined
  const key = type.slice(COMPARISON_WORKSHOP.length + 1)
  return key === 'encadrer' || Object.hasOwn(COMPARISON_WORKSHOP_EXERCISES, key) ? key : undefined
}

export function numberBounds(number: number, step: 10 | 100) {
  const lower = Math.floor(number / step) * step
  return { number, lower, upper: lower + step }
}

export function isComparisonWorkshop(type: string) {
  return comparisonWorkshopVariant(type) !== undefined
}

export function colorBeamsVariant(type: string, variant?: string) {
  return comparisonWorkshopVariant(type, variant) === 'faisceaux'
}

export function colorBeamsNumberCount(value = COLOR_BEAMS_DEFAULT_NUMBERS) {
  if (!Number.isFinite(value)) return COLOR_BEAMS_DEFAULT_NUMBERS
  return Math.max(COLOR_BEAMS_MIN_NUMBERS, Math.min(COLOR_BEAMS_MAX_NUMBERS, Math.round(value)))
}

const numberWorkshopEditableTypes = new Set([
  BASE_TEN_EXCHANGES, NUMBER_TAGS, THROWING_GAME, LARGE_COLLECTIONS, NUMBER_LINE, NUMBER_RIDDLES,
])
const numberWorkshopEditableVariants = new Set(['faisceaux', 'combine', 'encadrer-10', 'encadrer-100', 'grenouilles'])
export function hasNumberWorkshopFields(type: string) {
  return numberWorkshopEditableTypes.has(type) || numberWorkshopEditableVariants.has(comparisonWorkshopVariant(type) ?? '')
}

const colors = ['#15916a','#dd4153','#1879be','#d79408','#8a57b4']
const beamColors = ['Vert', 'Rouge', 'Bleu', 'Orange', 'Violet'].map((name, index) => ({ name, value: colors[index]! }))
const beamGaps = [100, 10, 1]
const options = (numbers:readonly number[]) => numbers.map(number => ({text:String(number)}))
const rows = (entries:readonly [string,number|string][]) => entries.map(([text,answer]) => ({text,answer:String(answer)}))
function comparison(variant: string, rng: Rng, palette: typeof beamColors, numbersPerDisc: number): NumberWorkshop {
  const n = int(rng,180,650)
  if (variant==='faisceaux') {
    const pairs = [[n,n+100],[n+26,n+36],[n+64,n+65]]
    const chips: Chip[] = pairs.flatMap((pair,index) => pair.map(value => ({text:String(value),color:palette[index]?.value,pair:index})))
    const used = pairs.flat()
    const candidates = shuffle(rng, Array.from({ length: 201 }, (_, i) => n - 50 + i))
    // Une seule paire doit convenir à chaque écart, même avec davantage de nombres.
    for (const candidate of candidates) {
      if (chips.length === numbersPerDisc) break
      if (used.some(value => value === candidate || beamGaps.includes(Math.abs(value - candidate)))) continue
      used.push(candidate)
      chips.push({ text: String(candidate) })
    }
    return { kind:'group', circle:true, options:shuffle(rng,chips) }
  }
  if (variant==='place') {
    const values = [n,n+47,n+92,n+133,n+207]
    return {kind:'group',prompt:'Place chaque nombre une seule fois dans une case.',
      options:options(shuffle(rng,values)),
      rows:rows(shuffle(rng,[
        [`est plus petit que ${n+20}.`,values[0]!],[`se trouve juste avant ${n+48}.`,values[1]!],
        [`est plus petit que ${n+105}.`,values[2]!],[`est entre ${n+60} et ${n+140}.`,values[3]!],
        [`est plus grand que ${n+90}.`,values[4]!],
      ] as [string,number][])) }
  }
  if (variant==='combine') {
    const first=int(rng,11,89)*10+int(rng,0,7)
    const values=[first,first+1,first+2]
    return { kind: 'group', consecutiveNumbers: values.map(String),
      options: shuffle(rng, values.join('').split('')).map(text => ({ text })) }
  }
  if (variant==='encadrer') {
    const gap = rng()<.5 ? 10 : 100
    const example=Math.floor(n/gap)*gap
    const values=Array.from({length:5},()=>int(rng,10,89)*10+int(rng,1,9))
    return {kind:'group',prompt:`Encadre par les deux graduations les plus proches. La droite avance de ${gap} en ${gap}.`,
      clues:[`0, ${gap}, ${2*gap}, ${3*gap}…`,`Exemple   ${example} < ${example+1} < ${example+gap}`],options:[],
      rows:rows(values.map(value=>[`… < ${value} < …`,`${Math.floor(value/gap)*gap} < ${value} < ${(Math.floor(value/gap)+1)*gap}`]))}
  }
  if (variant==='grenouilles') {
    const limits = [[200,340],[660,710],[400,610]] as const
    const nums = [78,149,351,621,711,983,...limits.flatMap(([a,b])=>Array.from({length:4},()=>int(rng,a+1,b-1)))]
    return { kind: 'group', frogs: true,
      clues: limits.map(([lower, upper], index) => `Grenouille ${FROG_COLORS[index]!.name} · entre ${lower} et ${upper}`),
      options: shuffle(rng, [...new Set(nums)]).map(value => ({
        text: String(value), color: FROG_COLORS[limits.findIndex(([lower, upper]) => lower < value && value < upper)]?.color,
      })) }
  }
  if (variant==='entre') {
    const right=pick(rng,[n-5,n+1,n+2,n+10])
    const ascending=rng()<.5
    const a=ascending?n:right
    const b=ascending?right:n
    return {kind:'group',prompt:'Écris un nombre entier qui convient. Si c’est impossible, écris « impossible ».',options:[],
      rows:rows([[ascending?`${a} < … < ${b}`:`${a} > … > ${b}`,right>n+1?n+1:'Impossible']])}
  }
  if (variant==='classer') {
    const spans=[[n,n+36],[n+12,n+74],[n+41,n+105],[n+94,n+130]]
    const values=shuffle(rng,Array.from({length:13},(_,i)=>n-4+10*i))
    return {kind:'group',prompt:'Écris les nombres dans les bonnes bulles. Certains nombres entrent dans plusieurs bulles.',
      options:options(values),rows:rows(spans.map(([a,b])=>[`Entre ${a} et ${b}`,values.filter(v=>v>a!&&v<b!).sort((a,b)=>a-b).join(', ')]))}
  }
  if (variant==='ranger') {
    const values=shuffle(rng,[n,n+9,n+11,n+23,n-30,n+53])
    const up=rng()<.5
    return {kind:'group',prompt:up?'Range du plus petit au plus grand.':'Range du plus grand au plus petit.',options:options(values),
      rows:rows([['Écris les six nombres dans l’ordre.',values.toSorted((a,b)=>up?a-b:b-a).join(up?' < ':' > ')]])}
  }
  if (variant==='taches') {
    const templates:readonly [string,string,string][]=[['3●2','4●1','4●1'],['7●4','7●9','Impossible'],['9●','1●0','1●0'],['42●','43●','43●'],['●97','8●2','Impossible']]
    const [a,b,answer]=pick(rng,templates)
    return {kind:'group',prompt:'Compare les nombres malgré les taches. Entoure le plus grand si tu peux. Sinon, écris « impossible ».',options:[a,b].map(text=>({text,match:text===answer})),rows:answer==='Impossible'?rows([['Peux-tu répondre ?',answer]]):undefined}
  }
  const small= n-int(rng,2,15)
  const big=n+int(rng,5,33)
  const mode=int(rng,0,2)
  return {kind:'group',prompt:mode===0?'Entoure le plus grand nombre en rouge.':mode===1?'Entoure le plus petit nombre en vert.':
    'Entoure le plus petit nombre en vert et le plus grand en rouge.',
    options:shuffle(rng,[{text:String(small),color:mode!==0?colors[0]:undefined},{text:String(n)},{text:String(big),color:mode!==1?colors[1]:undefined}])}
}

export function numberWorkshopAnswer(data:NumberWorkshop):string {
  switch(data.kind) {
    case 'sequence':return data.values.filter((_,i)=>!data.clues.includes(i)).join(' · ')
    case 'axis':return data.marks.join(' · ')
    case 'base-ten':return String(data.amount[0]*100+data.amount[1]*10+data.amount[2])
    case 'collection':return String(data.goal!=null?data.goal-data.number:data.number)
    case 'throws': return data.players.map(({tokens:[a,b,c]})=>a*100+b*10+c).join(' · ')
    case 'tags': return data.options.filter(option => option.match).map(option => option.text).join(' · ')
    case 'bounds': return `${data.lower} < ${data.number} < ${data.upper}`
    case 'group':return data.consecutiveNumbers?.join(' < ') || data.rows?.map(({answer})=>answer).join(' · ') || data.options.filter(option=>option.match||option.color).map(option=>option.text).join(' · ') || 'Voir le corrigé.'
  }
}

export function numeracyItems(type:string,count:number,rng:Rng,variant?:string,increment?:number,beamNumberCount?:number): { instruction:string; items:MathItem[] } | undefined {
  if(!isNumberWorkshop(type))return undefined
  const selected = comparisonWorkshopVariant(type, variant) ?? variant ?? (type === NUMBER_LINE ? 'fleches' : 'blocs')
  const boundsStep = selected === 'encadrer-10' ? 10 : selected === 'encadrer-100' ? 100 : undefined
  const boundsNumbers = boundsStep && shuffle(rng, Array.from({ length: 900 }, (_, i) => i + 100)
    .filter(value => value % boundsStep !== 0))
  const beams = colorBeamsVariant(type, selected)
  const numbersPerDisc = colorBeamsNumberCount(beamNumberCount)
  const palette = beams ? shuffle(rng, beamColors).slice(0, beamGaps.length) : beamColors
  const riddles = type === NUMBER_RIDDLES ? numberRiddleOrder(rng) : undefined
  const make=(i:number):NumberWorkshop=>{
    if (boundsStep && boundsNumbers) {
      return { kind: 'bounds', step: boundsStep, ...numberBounds(boundsNumbers[i % boundsNumbers.length]!, boundsStep) }
    }
    if(type===NUMBER_SEQUENCE){
      const step=typeof increment==='number'?Math.max(1,Math.min(100,Math.round(increment))):[1,1,10,10,2,3,4,5,6,25,50,100][i%12]!
      const start=int(rng,0,step===1?94:200)
      const visible=int(rng,0,5)
      return {kind:'sequence',step,values:Array.from({length:7},(_,i)=>start+i*step),clues:[visible,visible+1]}
    }
    if(type===NUMBER_LINE){
      const step=selected==='intervalles'?pick(rng,[10,20,50,100]):selected==='traits'?pick(rng,[1,2,5,10]):pick(rng,[1,1,2,10])
      const divisions=selected==='intervalles'?12:selected==='traits'?50:28
      const start=step*int(rng,0,step===1?760:70)
      const marks=selected==='intervalles'?shuffle(rng,[1,2,3,4,5,6,7,8,9,10]).slice(0,5).map(v=>start+v*step+int(rng,1,step-1)):
        selected==='traits'?shuffle(rng,Array.from({length:divisions-3},(_,i)=>i+2)).slice(0,5).map(v=>start+v*step):
          [start+int(rng,3,11)*step,start+int(rng,16,25)*step]
      return {kind:'axis',variant:selected,start,step,divisions,major:selected==='traits'?10:selected==='intervalles'?2:10,marks}
    }
    if(type===LARGE_COLLECTIONS){
      const subject=(['moutons','carres','billes','feuilles'] as const)[i%4]!
      return {kind:'collection',subject,number:subject==='billes'?int(rng,165,192):int(rng,113,194),...(subject==='billes'?{goal:203}:{})}
    }
    if(type===BASE_TEN_EXCHANGES){
      const money = selected === 'argent' || selected === 'somme'
      const exchange = selected === 'argent'
      const amount: [number, number, number] = money
        ? [int(rng, 1, 5), int(rng, exchange ? 10 : 1, 17), int(rng, 8, 22)]
        : [int(rng, 1, 8), int(rng, 1, 8), int(rng, 1, 8)]
      return { kind: 'base-ten', amount, money, exchange }
    }
    if(type===THROWING_GAME){
      const values=shuffle(rng,Array.from({length:75},(_,i)=>123+11*i)).slice(0,4)
      return {kind:'throws',players:shuffle(rng,['Laura','Charlie','Mirka','Léo']).map((name,j)=>{
        const value=values[j]!
        return {name,tokens:[Math.floor(value/100),Math.floor(value/10)%10,value%10]}
      })}
    }
    if(type===NUMBER_TAGS){
      const a=int(rng,2,8),b=int(rng,1,8),c=int(rng,1,8)
      return {kind:'tags',number:100*a+10*b+c,
        options:shuffle(rng,[{text:`${a*100} + ${b*10} + ${c}`,match:true},{text:`${a*10+b} dizaines et ${c} unités`,match:true},
          {text:`${a} centaines, ${c} dizaines et ${b+1} unités`,match:false}])}
    }
    if (riddles) return numberRiddle(rng, riddles[i % riddles.length]!)
    return comparison(selected,rng,palette,numbersPerDisc)
  }
  const instruction = beams ? `Relie deux nombres. ${palette.map(({ name }, index) => `${name} pour ${beamGaps[index]} d’écart.`).join(' ')}`
    : selected === 'combine' ? COMBINE_DIGITS_INSTRUCTION
    : selected === 'grenouilles' ? FROG_COLORING_INSTRUCTION
    : boundsStep ? `Encadre chaque nombre entre les deux ${boundsStep === 10 ? 'dizaines' : 'centaines'} qui l’entourent.`
    : type===NUMBER_RIDDLES ? NUMBER_RIDDLE_INSTRUCTION : type===NUMBER_SEQUENCE?'Complète les suites.':type===NUMBER_LINE?
    selected==='intervalles'?'Colorie l’intervalle de chaque nombre avec sa couleur.':
      selected==='traits'?'Colorie la graduation de chaque nombre avec sa couleur.':'Écris les nombres indiqués par les flèches.':''
  const maximum = beams ? COLOR_BEAMS_MAX_DISCS
    : type === THROWING_GAME ? THROWING_GAME_MAX_QUESTIONS
      : type === NUMBER_RIDDLES ? NUMBER_RIDDLE_MAX_QUESTIONS
        : selected === 'place' ? NUMBER_PLACEMENT_MAX_QUESTIONS : count
  return {instruction,items:Array.from({length: Math.min(count, maximum)},(_,i)=>{
    const numberWorkshop=make(i)
    return {layout:'text',numberWorkshop,answer:numberWorkshopAnswer(numberWorkshop), ...(beams ? { hideItemNumber: true } : {})}
  })}
}
