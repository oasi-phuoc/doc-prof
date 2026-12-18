import famille from './famille.json'
import mots from './mots.json'
import cours from '@/grammaire/theory/fle/cours.json'

const articles = 'le la les la le les les la l’ la la le les l’ le les le la les l’ le le la les la le le les la les le la la la la le le la la le le le les l’ les la la le le le'.split(' ')

function family(i: number) {
  const [name, link, sign, activity, place, item] = famille[i]! as string[]
  const plural = name!.includes(' et ')
  const feminine = ['sœur','grand-mère','tante','fille','mère','cousine','femme','nièce'].includes(link!)
  const pos = plural ? 2 : feminine ? 1 : 0
  const forms = ['mon', 'ma', 'mes']
  const who = forms[pos] + ' ' + link
  const subject = plural ? 'Ce sont' : 'C’est'
  const day = ['samedi','dimanche','mercredi','vendredi','jeudi'][i % 5]!
  const time = 14 + i % 4
  const transport = ['en bus','à pied','en voiture','en train','à vélo'][Math.floor(i / 2) % 5]
  const id = 'famille-' + (i + 1)
  const title = 'La photo de ' + name
  const question = name + ', c’est qui pour toi ?'
  const reply = subject + ' ' + who + '.'
  const text = `Bonjour, c’est Noé. Tu connais ${name} ? ${reply} Regarde la photo. Tu vois ${sign} ? ${name} arrive${plural ? 'nt' : ''} ${transport} à ${time} heures.`
  const writtenModel = `Salut ! Voici ${who}, ${name}. On se retrouve ${day} ${place} pour ${activity}.`
  const choices = [['mon','ma','mes'],['ton','ta','tes'],['son','sa','ses']][Math.floor(i / 10) % 3]!
  const owner = ['Je présente','Tu présentes','Noé présente'][Math.floor(i / 10) % 3]
  return {
    grammar: [`${owner} … ${link}, ${name}.`, choices[pos]!, ...choices.filter((_, j) => j !== pos)],
    dialogue: [question, reply, 'À la maison.', 'À huit heures.'],
    message: {id,title,text,questions:[['Qui parle ?', 'Noé'],['Quel est le lien avec Noé ?', link!],['Comment se fait le trajet' + ' ?',transport!],['À quelle heure ?', time + ' h']]},
    reading: {id,title,genre:'Message de Noé', text: `Salut ! ${day[0]!.toUpperCase()+day.slice(1)}, on se retrouve ${place} pour ${activity}. Je viens avec ${who}, ${name}. ${name} apporte${plural ? 'nt' : ''} ${item}. À bientôt !`,
      questions:[['Quel jour ?',day],['Où est le rendez-vous ?',place!],['Pour faire quoi ?',activity!],['Qui vient avec Noé ?',name!],['Que faut-il apporter ?',item!]]},
    situation: {id, intro:'Noé présente sa famille avant une rencontre.', roleA:'Demandez qui vient avec Noé. Demandez où aller.',roleB:'Vous êtes Noé. Présentez votre famille. Précisez le lieu.',
      oralModel:`Qui vient avec toi ? — ${name}. ${reply} — On se retrouve où ? — On se retrouve ${place}.`,
      writing:'Écrivez à un ami. Présentez la personne ou les personnes. Indiquez le jour, le lieu et l’activité.',writtenModel},
  }
}

function makeLesson(n: number, rows: string[][], build: typeof family, alt: string) {
  const course = cours[n - 1]!
  const images = rows.map(([label,image,audio],i) => {
    const article = articles[i]!
    const word = article + (article.endsWith('’') ? '' : ' ') + label
    return {word, image:image!, audio:audio!, group:course.id, sentence:`Sur la photo, je vois ${word}.`}
  })
  const cases = images.map((_, i) => build(i))
  return {
    title:course.title, firstWords:[0,1,2], firstSituation:cases[0]!.situation.id,
    images, grammarRows:cases.map(c => c.grammar), dialogues:cases.map(c => c.dialogue),
    readings:cases.map(c => c.reading), messages:cases.map(c => c.message),
    situations:cases.map(({situation},i) => ({...situation,
      image:i === 0 ? `/lib/images/fle/parcours/${n}.webp` : i < 20 ? images[[0,4,0,1,2,5,6,7,8,9,26,11,12,13,14,23,37,21,35,34][i]!]!.image : '',
      alt:i === 0 ? alt : i < 20 ? images[[0,4,0,1,2,5,6,7,8,9,26,11,12,13,14,23,37,21,35,34][i]!]!.word : ''})),
  }
}

export const parcours: Record<string, ReturnType<typeof makeLesson>> = {
  'fle-a1-l02': makeLesson(2, mots[2], family, 'Noé montre une photo de famille.'),
}
