import lessons from './lecons.json'
import openings from './situations.json'
import restaurant from './restaurant.json'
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
    message: {id,title,text,questions:[['Qui parle ?', 'Noé'],['Quel est le lien avec Noé ?', link!],['Comment se fait le trajet ?',transport!],['À quelle heure ?', time + ' h']]},
    reading: {id,title,genre:'Message de Noé', text: `Salut ! ${day[0]!.toUpperCase()+day.slice(1)}, on se retrouve ${place} pour ${activity}. Je viens avec ${who}, ${name}. ${name} apporte${plural ? 'nt' : ''} ${item}. À bientôt !`,
      questions:[['Quel jour ?',day],['Où est le rendez-vous ?',place!],['Pour faire quoi ?',activity!],['Qui vient avec Noé ?',name!],['Que faut-il apporter ?',item!]]},
    situation: {id, intro:'Noé présente sa famille avant une rencontre.', roleA:'Demandez qui vient avec Noé. Demandez où aller.',roleB:'Vous êtes Noé. Présentez votre famille. Précisez le lieu.',
      oralModel:`Qui vient avec toi ? — ${name}. ${reply} — On se retrouve où ? — On se retrouve ${place}.`,
      writing:'Écrivez à un ami. Présentez la personne ou les personnes. Indiquez le jour, le lieu et l’activité.',writtenModel},
  }
}


type Lesson = typeof lessons[3]
const days = ['lundi','mardi','mercredi','jeudi','vendredi']
const names = ['Nora','Lucas','Amir','Inès','Maya']

function question(template: string) {
  const match = template.match(/\[(.+?)\]/)!
  return [template.replace(match[0], '…'), ...match[1]!.split('/')]
}

function scenario(n: number, l: Lesson, i: number, sheet: number) {
  const j = i % 10
  const k = Math.floor(i / 10)
  const id = 'a1-' + n + '-' + (i + 1)
  const subject = l.subjects[i % 20]!
  const day = days[k]!
  const name = names[(j+k)%5]!
  const place = l.places[(k+j)%5]!
  const detail = l.details[(k+2*j)%5]!
  const hour = (n === 8 ? 6 : n === 3 || n === 20 ? 16 : 9) + (k+j)%5
  const when = day + ' à ' + hour + ' h'
  const title = subject + ' · ' + (i + 1)
  const ask = (l.question + ' ' + subject + ' ?').replace(/ de ([aeioué])/g, ' d’$1')
  const note = l.extra + ' ' + detail + '.'
  const reply = l.response.replace('#',detail).replace('@',when)
  const slot = `${when} ${place}`
  const plans: Record<number, string> = {
    3: `Je t’invite pour ${subject}. On se retrouve ${slot}.`,
    4: `Appartement à louer ${place}. Venez voir ${subject} ${when}.`,
    5: `Il faut réparer ${subject}. Pouvez-vous venir ${slot} ?`,
    6: `Merci de ${subject} ${slot}.`,
    7: `Rendez-vous ${slot} pour ${subject}.`,
    8: `Je me prépare ${slot}. Je dois ${subject}.`,
    9: `Ma collègue doit ${subject} ${slot}. Elle est sérieuse.`,
    11: `Je voudrais ${subject}. Je viens ${when}. Merci de garder une table ${place}.`,
    12: `Je voudrais commander ce produit : ${subject}. Je passe ${slot}.`,
    13: `J’ai mal ${subject.replace(/^mon /,'au ').replace(/^ma /,'à la ').replace(/^au (oreille|épaule)/,'à l’$1')}. Je viens ${slot}.`,
    14: `J’ai une question sur ${subject}. Je passe ${slot}.`,
    15: `Je cherche ${subject}. Je pars ${slot}.`,
    16: `Je cherche une information sur ${subject}. Rendez-vous ${slot}.`,
    17: `J’ai une question sur ${subject}. On se retrouve ${slot}.`,
    18: `Je voudrais réserver une chambre ${place}. J’arrive ${when}. J’ai une question sur ${subject}.`,
    19: `Tu veux essayer ${subject} ? On se retrouve ${slot}.`,
    20: `Viens découvrir ${subject} ${slot} !`,
  }
  const plan = plans[n]!.replace(/ de ([aeioué])/g, ' d’$1')
  const request = [
    [l.ask,reply,...l.bad],
    ['Quel jour ?', day + '.', 'Devant la porte.', 'En voiture.'],
    ['À quelle heure ?', 'À ' + hour + ' h.', 'Au téléphone.', 'Avec mon frère.'],
    ['Où est le rendez-vous ?', place + '.', 'Demain matin.', 'À pied.'],
    ['Qui laisse le message ?', name + '.', 'Au centre.', 'À midi.'],
  ][k]!
  const oralModel = n === 5
    ? `Il faut réparer ${subject}. — ${l.ask} — ${reply} — Je peux venir ${when}.`
    : `${plan} — ${l.ask} — ${reply} — Merci !`
  const writtenModel = `Bonjour ! ${plan} ${note} ${name}`
  const common = {id, title}
  const listening = [
    `Bonjour, c’est ${name}. ${ask} Je propose ${slot}. ${note} Merci de rappeler.`,
    `Allô, c’est ${name}. ${ask} ${note} On peut se voir ${slot} ?`,
    `Bonjour, ici ${name}. Changement d’heure ! On se voit ${slot}. ${ask} ${note}`,
    `Salut ! C’est ${name}. Pour ${day}, le lieu change. On se retrouve ${place} à ${hour} heures. ${ask} ${note}`,
    `C’est ${name}. Je confirme pour ${slot}. Encore une question. ${ask} ${note}`,
  ][k]!
  const documents = [
    ['Message', `Bonjour ! ${plan} ${note} Merci et à bientôt ! ${name}`],
    ['Agenda', `${name} · ${day}\n${plan}\nÀ retenir : ${note}`],
    ['Courriel', `Bonjour,\n${plan} ${note} Merci de confirmer.\nBonne journée ! ${name}`],
    ['Rappel', `Attention au changement de lieu ! ${plan} ${note} À bientôt, ${name}`],
    ['Confirmation', `Merci pour la réponse. ${plan} ${note} À ${day} ! ${name}`],
  ][k]!
  const where = ['Où ?',place]
  const what = n === 13 ? ['Où est la douleur ?',subject.replace(/^mon /,'le ').replace(/^ma /,'la ').replace(/^le (oreille|épaule)/,'l’$1')] : ['Quel est le sujet du message ?',subject]
  const time = ['À quelle heure ?', hour + ' h']
  const date = ['Quel jour ?',day]
  const who = [k === 1 ? 'À qui appartient cet agenda ?' : 'Qui écrit ?',name]
  return {
    grammar: question(l.grammar[sheet]![i]!),
    dialogue: [`${subject} — ${request[0]}`,...request.slice(1)],
    message:{...common,text:listening,
      questions:[['Qui parle ?',name],date,where,[l.listeningQuestion,detail]]},
    reading:{...common,genre:documents[0]!,text:documents[1]!,
      questions:[who,date,time,where,what]},
    situation:{id,intro:`Vous recevez un message. Écoutez pour préparer votre réponse.`,roleA:l.roleA,roleB:l.roleB,oralModel,writing:l.writing,writtenModel},
  }
}

// Les questions du restaurant portent sur le menu, les ingrédients et le service.
const unrelatedReplies = [
  'Je règle par carte.', 'Ma table est près de la fenêtre.', 'Mon ami arrive à midi.',
  'Le restaurant ferme le dimanche.', 'Nous avons réservé pour six personnes.',
]
const restaurantDialogues = restaurant.map(([question, answer], i) => [
  question!, answer!, unrelatedReplies[i % unrelatedReplies.length]!, unrelatedReplies[(i + 2) % unrelatedReplies.length]!,
])

const familyPictures = [0,4,0,1,2,5,6,7,8,9,26,11,12,13,14,23,37,21,35,34]
function makeLesson(n: number, rows: string[][], build: (i:number) => ReturnType<typeof family>, alt: string) {
  const course = cours[n - 1]!
  const lesson = lessons[String(n) as keyof typeof lessons]
  const images = rows.map(([label,image,audio],i) => {
    const article = articles[i]!
    const word = n === 2 ? article + (article.endsWith('’') ? '' : ' ') + label : label!
    const context = lesson?.subjects[i]
    const sentence = context && i !== 0 && !(n === 11 && [13,14,15,16,17,18].includes(i))
      ? (lesson.question + ' ' + context + ' ?').replace(/ de ([aeioué])/g, ' d’$1')
      : n === 2 ? `Sur la photo, je vois ${word}.` : [
      `Je reconnais ${word}.`, `Tu vois ${word} ?`, `Voici ${word}.`, `Je montre ${word}.`, `Où est ${word} ?`,
    ][word.startsWith('les ') ? i%4 : i%5]!
    return {word, image:image!, audio:audio!, group:course.id, sentence}
  })
  const cases = images.map((_, i) => build(i))
  const readings = cases.map(c => c.reading)
  const messages = cases.map(c => c.message)
  const situations = cases.map(({situation}, i) => {
    const pic = images[n === 2 ? familyPictures[i]! : i]!
    return { ...situation,
      image: i === 0 ? `/lib/images/fle/parcours/${n}.webp` : i < 20 ? pic.image : '',
      alt: i === 0 ? alt : i < 20 ? pic.word : '' }
  })
  // La scène d’ouverture conserve le même identifiant pour les quatre compétences.
  const opening = openings[String(n) as keyof typeof openings]
  if (opening) {
    const { title, reading, message, ...scene } = opening
    readings.unshift({ id: scene.id, title, ...reading })
    messages.unshift({ id: scene.id, title, ...message })
    situations.unshift(scene)
  }
  return {
    title:course.title, firstWords:[0,1,2], firstSituation:situations[0]!.id,
    images, grammarRows:cases.map(c => c.grammar), dialogues:n === 11 ? restaurantDialogues : cases.map(c => c.dialogue),
    readings, messages, situations,
  }
}

export const parcours: Record<string, ReturnType<typeof makeLesson>> = {
  'fle-a1-l02': makeLesson(2, mots[2], family, 'Noé montre une photo de famille.'),
}
for (const [key, lesson] of Object.entries(lessons)) {
  const n = Number(key)
  const topic = 'fle-' + cours[n-1]!.id
  lesson.grammar.forEach((_, sheet) => {
    parcours[sheet ? topic + '-' + (sheet+1) : topic] = makeLesson(n, mots[key as keyof typeof mots],
      i => scenario(n, lesson, i, sheet), lesson.alt)
  })
}
