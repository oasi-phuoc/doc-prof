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
const extended=['le cousin','la cousine','les cousins','le neveu','la nièce','les tantes','le gendre','la belle-fille','les oncles','la belle-famille']
const frames=['Voici','Sur la photo, on voit','Nina présente','Paul invite','Dans le jardin, il y a'] as const
const forms={
  mon:['mon','ma','mes'],ton:['ton','ta','tes'],son:['son','sa','ses'],
  notre:['notre','notre','nos'],votre:['votre','votre','vos'],leur:['leur','leur','leurs'],
}
const persons={
  mon:['Moi','Léa','Vous êtes Léa.'],ton:['Toi','Tom','Vous parlez à Tom. Dites « tu ».'],
  son:['Lui ou elle','Sara','Vous parlez de Sara.'],
  notre:['Nous','Léa et Tom','Vous êtes Léa et Tom. Vous parlez ensemble.'],
  votre:['Vous','Léa et Tom','Vous parlez à Léa et à Tom.'],
  leur:['Eux','Léa et Tom','Vous parlez de Léa et de Tom.'],
}
function possessive(person:keyof typeof forms) {
  const [hint,owner,role]=persons[person]
  const pluralOwner=['notre','votre','leur'].includes(person)
  const nouns=pluralOwner ? extended : close
  const rows=frames.flatMap(frame=>nouns.map(group=>{
    const [article,noun]=group.split(' ')
    const index=['le','la','les'].indexOf(article)
    const answer=forms[person][index]
    const choices=person ==='notre' ? ['notre','nos','mon'] : person==='votre' ? ['votre','vos','ton'] :
      person==='leur' ? ['leur','leurs','son'] : forms[person]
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
    : ['Il','Luc','Mon frère','Mon fils','Paul','Ton père','Son frère','Mon mari','Marc','Ton fils']
  const to=plural ? ['Ils','Elles','Paul et Tom','Lina et Léa','Mes frères','Mes sœurs','Luc et Nina','Anne et Eva','Tes fils','Ses filles']
    : ['Elle','Léa','Ma sœur','Ma fille','Nina','Ta mère','Sa sœur','Mon épouse','Sara','Ta fille']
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

function vowels() {
  const nouns=['amie','épouse','meilleure amie','tante','amie de classe','cousine','ancienne voisine','nièce','ancienne collègue','belle-sœur']
  const people=['mon','ton','son'] as const
  return frames.flatMap((frame,i)=>nouns.map((noun,j)=>{
    const person=people[(i+j)%3]
    const [hint,owner,role]=persons[person]
    const vowel=/^[aé]/.test(noun)
    const article=vowel?'l’':'la '
    const answer=forms[person][vowel?0:1]
    return exercise(role+' Faites une phrase avec « '+noun+' ».',frame+' ['+answer+'] '+noun+'.',
      forms[person],frame+' '+article+noun+' de '+owner+'.',role+' Utilisez un possessif.',hint,
      '« '+noun.split(' ')[0]+' » commence par une '+(vowel?'voyelle':'consonne')+'. On dit « '+answer+' '+noun+' ».')
  }))
}

function presentation() {
  const groups=['mon cousin','mes cousines','ma tante','mes oncles','ma nièce','mes neveux','mon beau-père','mes beaux-frères','ma marraine','mes belles-sœurs']
  return ['Ici','À gauche','Sur la photo','Au centre','Devant la maison'].flatMap(place=>groups.map(group=>{
    const many=group.startsWith('mes ')
    const answer=many?'ce sont':'c’est'
    return exercise('Présentez « '+group+' ». Commencez par « '+place+' ».',
      place+', ['+answer+'] '+group+'.',['c’est','ce sont','ce sera'],place+', voici '+group+'.',
      'Remplacez « voici » par « c’est » ou « ce sont ».','Au présent, à l’écrit',
      many?'Plusieurs personnes sont présentées. On écrit « ce sont ».':'Une seule personne est présentée. On écrit « c’est ».')
  }))
}

export const familyGrammarBanks:Record<Notion,SituationBank> = {
  mon:possessive('mon'),ton:possessive('ton'),son:possessive('son'),
  notre:possessive('notre'),votre:possessive('votre'),leur:possessive('leur'),
  situation:makeBank('famille-situation','Je suis, tu es, il ou elle est, nous sommes, vous êtes, ils ou elles sont.',
    'Écrivez une phrase avec être au présent.',situation()),
  feminin:makeBank('famille-feminin','Il est marié. Elle est mariée. Célibataire ne change pas au féminin.',
    'Écrivez une phrase au féminin.',agreement(false)),
  pluriel:makeBank('famille-pluriel','Il est marié. Ils sont mariés. Elles sont mariées.',
    'Écrivez une phrase au pluriel.',agreement(true)),
  lien:makeBank('famille-lien','Écrivez « de » devant une consonne et « d’ » devant une voyelle.',
    'Indiquez le lien de famille.',links()),
  voyelle:makeBank('famille-voyelle','Au féminin singulier, on dit mon, ton ou son devant une voyelle ou un h muet.',
    'Regardez le mot juste après le possessif.',vowels()),
  presentation:makeBank('famille-presentation','C’est ma tante. Ce sont mes tantes.',
    'Présentez les personnes par écrit.',presentation()),
}
