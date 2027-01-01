import { timeBank, relationBank } from './relations-bank'
import { forms as determinants } from './possessifs'
import { agreement as genders, examples, pronouns } from './pronoms-possessifs'
import { makeBank, type ExerciseCase, type SituationBank } from './model'
import type { Notion } from '../dossier/notions'

// Une banque distincte par fiche. Même phrase, même explication et mêmes
// indices pour le choix, la transformation, la dictée et le corrigé.
function exercise(cue:string, marked:string, choices:string[], source:string, change:string,
  hint:string, reason:string):ExerciseCase {
  const answer=marked.match(/\[([^\]]+)\]/)![1]
  const [wrong,other]=choices.filter(form=>form!==answer)
  return [cue,marked,wrong,other,source,change,hint,reason]
}

const close=['le père','la mère','les parents','le fils','la fille','les enfants','le frère','la sœur','les grands-parents','la famille']
const frames=['Voici','Sur la photo, on voit','Nina présente','Paul invite','Dans le jardin, il y a'] as const
const forms={
  mon:['mon','ma','mes'],ton:['ton','ta','tes'],son:['son','sa','ses'],
}
const persons={
  mon:['Moi','Léa','Vous êtes Léa.'],ton:['Toi','Tom','Vous parlez à Tom. Dites « tu ».'],
  son:['Lui ou elle','Sara','Vous parlez de Sara.'],
}
function possessive(person:keyof typeof forms) {
  const [hint,owner,role]=persons[person]
  const rows=frames.flatMap(frame=>close.map(group=>{
    const [article,noun]=group.split(' ')
    const index=['le','la','les'].indexOf(article)
    const answer=forms[person][index]
    const choices=forms[person]
    const agreement=['masculin singulier','féminin singulier','au pluriel'][index]
    return exercise(role+' Utilisez « '+noun+' » dans une phrase.',
      frame+' ['+answer+'] '+noun+'.',choices,frame+' '+group+' de '+owner+'.',
      role+' Remplacez « '+group+' de '+owner+' » par un possessif et le nom.',hint,
      '« '+noun+' » est '+agreement+'. On écrit « '+answer+' '+noun+' ».')
  }))
  return makeBank('famille-'+person,'Pour « '+hint.toLowerCase()+' », choisissez entre '+[...new Set(forms[person])].join(', ')+'. Regardez le nom qui suit.',
    'Choisissez le possessif qui convient.',rows)
}

const states=['célibataire','fiancé','marié','séparé','divorcé']
function statusForm(base:string,female:boolean,many:boolean) {
  return base+(female && base!=='célibataire'?'e':'')+(many?'s':'')
}

function situation() {
  const subjects=['Je','Tu','Il','Elle','Nous','Vous','Ils','Elles','Max','Lina']
  const verbs=['suis','es','est','est','sommes','êtes','sont','sont','est','est']
  return states.flatMap(state=>subjects.map((subject,i)=>{
    const verb=verbs[i]
    const start='Aujourd’hui, '+(i<8?subject.toLowerCase():subject)
    const adj=statusForm(state,[3,7,9].includes(i),i>=4 && i<=7)
    const choices=[...new Set([verb,'est','sont','suis'])].slice(0,3)
    return exercise('Sujet « '+subject+' », situation « '+adj+' ».',start+' ['+verb+'] '+adj+'.',
      choices,start+' (être) '+adj+'.','Conjuguez « être » au présent.','Être au présent',
      'Avec « '+subject+' », le verbe être devient « '+verb+' ».')
  }))
}

function agreement(plural:boolean) {
  const from=plural ? ['Il','Elle','Paul','Lina','Mon frère','Ma sœur','Luc','Anne','Ton fils','Sa fille']
    : ['Il','Luc','Mon frère','Mon fils','Paul','Ton père','Son frère','Hugo','Marc','Ton fils']
  const to=plural ? ['Ils','Elles','Paul et Tom','Lina et Léa','Mes frères','Mes sœurs','Luc et Nina','Anne et Eva','Tes fils','Ses filles']
    : ['Elle','Léa','Ma sœur','Ma fille','Nina','Ta mère','Sa sœur','Jade','Sara','Ta fille']
  return states.flatMap(state=>to.map((subject,i)=>{
    const female=!plural || i%2===1
    const before=statusForm(state,plural && female,false)
    const answer=statusForm(state,female,plural)
    const verb=plural?'sont':'est'
    const neutral=state==='célibataire'
    const choices=neutral
      ? [verb+' '+answer,verb+' '+(plural?state:state+'s'),(plural?'est':'sont')+' '+answer]
      : [...new Set([answer,state,state+'s',state+'e',state+'es'])].slice(0,3)
    const reason=state==='célibataire' ? '« Célibataire » a la même forme au masculin et au féminin.' :
      female ? 'Au féminin, on ajoute un e.' : 'Au masculin, on garde la forme de départ.'
    return exercise('Présentez « '+subject+' » avec le mot « '+state+' ».',subject+' '+(neutral?'['+verb+' ':verb+' [')+answer+'].',
      choices,from[i]+' est '+before+'.','Commencez par « '+subject+' ».',state,
      reason+(plural?' Au pluriel, on ajoute un s.':''))
  }))
}

function links() {
  const relations=[
    ['Nina','la tante','Ali'],['Marc','le père','Mila'],['Mila','la cousine','Eva'],
    ['Inès','la sœur','Léo'],['Rosa','la grand-mère','Inès'],['Jean','le grand-père','Léo'],
    ['Paul','le père','Eva'],['Emma','la tante','Mila'],['Ali','le frère','Eva'],['Marc','le gendre','Rosa'],
  ]
  const formats=['@ est #.','Voici #.','Sur la photo, on voit #.','Je vous présente #.','Je cherche #.']
  return formats.flatMap(frame=>relations.map(([who,relation,owner])=>{
    const vowel=/^[AEIOU]/.test(owner)
    const link=vowel?'d’':'de'
    const start=frame.replace('@',who)
    return exercise('Présentez '+who+' avec les mots « '+relation+' » et « '+owner+' ».',
      start.replace('#',relation+' ['+link+']'+(vowel?'':' ')+owner),['de','d’','du'],
      start.replace('#',relation+' ('+owner+')'),'Reliez le nom et le prénom.','Lien de famille',
      '« '+owner+' » commence par une '+(vowel?'voyelle. On écrit d’.':'consonne. On écrit de.'))
  }))
}

function possessivePronouns() {
  return examples.map(({form,person,noun,who,choices,prompt,answer})=>{
    const hint='Pour « '+who+' »'
    return exercise('Parlez de « '+noun+' » pour « '+who+' ».',prompt.replace('…','['+answer+']'),
      choices,prompt.replace('…',pronouns[(person+1)%6][form]),
      'Corrigez le pronom possessif.',hint,
      '« '+noun+' » est au '+genders[form]+'. '+hint+', on dit « '+answer+' ».')
  })
}

function presentation() {
  const groups=['le cousin de Mila','les cousines d’Ali','la tante d’Eva','les enfants de Paul','la nièce de Nina','les cousins de Léo','le beau-père d’Emma','les parents de Nina','la marraine de Mila','les filles de Marc']
  return ['Ici','À gauche','Sur la photo','Au centre','Devant la maison'].flatMap(place=>groups.map(group=>{
    const many=group.startsWith('les ')
    const answer=many?'ce sont':'c’est'
    return exercise('Présentez « '+group+' ». Commencez par « '+place+' ».',
      place+', ['+answer+'] '+group+'.',['c’est','ce sont','ce sera'],place+', voici '+group+'.',
      'Remplacez « voici » par « c’est » ou « ce sont ».','Au présent, à l’écrit',
      many?'Plusieurs personnes sont présentées. On écrit « ce sont ».':'Une seule personne est présentée. On écrit « c’est ».')
  }))
}

export const familyGrammarBanks:Record<Notion,SituationBank> = {
  temps:timeBank, prepositions:relationBank,
  mon:possessive('mon'),ton:possessive('ton'),son:possessive('son'),
  possessifs:makeBank('famille-possessifs','Le pronom possessif remplace le nom. Il garde son genre et son nombre.',
    'Utilisez un pronom possessif.',possessivePronouns()),
  situation:makeBank('famille-situation','Je suis, tu es, il ou elle est, nous sommes, vous êtes, ils ou elles sont.',
    'Écrivez une phrase avec être au présent.',situation()),
  feminin:makeBank('famille-feminin','Il est marié. Elle est mariée. Célibataire ne change pas au féminin.',
    'Écrivez une phrase au féminin.',agreement(false)),
  pluriel:makeBank('famille-pluriel','Il est marié. Ils sont mariés. Elles sont mariées.',
    'Écrivez une phrase au pluriel.',agreement(true)),
  lien:makeBank('famille-lien','Écrivez « de » devant une consonne et « d’ » devant une voyelle.',
    'Indiquez le lien de famille.',links()),
  presentation:makeBank('famille-presentation','C’est la tante de Mila. Ce sont les cousins de Mila.',
    'Présentez les personnes par écrit.',presentation()),
}

// Le même tirage alimente les groupes colorés, la liste dans Contenu et le corrigé.
// Conserver la banque « mon » des anciens formats séparément.
const orderVerbs=[
  ['présente','présentes','présente','présentons','présentez','présentent'],
  ['cherche','cherches','cherche','cherchons','cherchez','cherchent'],
  ['retrouve','retrouves','retrouve','retrouvons','retrouvez','retrouvent'],
]
const orderBank=makeBank('famille-determinants','Le déterminant accompagne le nom.',
  'Remettez les groupes dans l’ordre.',determinants.flatMap(([subject,m,f,p],i)=>
    // Dix noms, cinq personnes différentes par nom, soit les 50 phrases du format.
    close.filter((_,j)=>j%determinants.length!==i).map((group,j):ExerciseCase=>{
      const [article,name]=group.split(' ')
      const pronoun=subject.split(' / ')[j%2] ?? subject
      const start=pronoun+' '+orderVerbs[(i+j)%orderVerbs.length][i]
      const answer=article==='le'?m:article==='la'?f:p
      const choices=[...new Set([m,f,p,'mon','ton'])]
      return exercise('Présentez votre famille.',start+' ['+answer+'] '+name+'.',choices,
        start+' '+group+'.','Ajoutez le déterminant possessif.',pronoun,
        'Avec « '+pronoun.toLowerCase()+' », on écrit « '+answer+' '+name+' ».')
    })))

export function familyTrainingBank(notion:Notion,id:number) {
  return notion==='mon' && id===6 ? orderBank : familyGrammarBanks[notion]
}
