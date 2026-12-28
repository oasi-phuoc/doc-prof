import { meals } from './indices'
import { context, lines, series, task, cap, people, vowel, join } from './support'

const routines = lines(`
lève avant le soleil|lave après le sport|réveille au bruit du train|prépare pour la fête|couche tôt le dimanche
brosse les dents|coiffe devant la glace|dépêche pour le bus|repose après le travail|promène avec le chien
habille sans aide|installe à table|amuse au parc|arrête au marché|occupe du bébé
regarde dans le miroir|rince le visage|parfume pour sortir|douche au vestiaire|change avant le dîner
entraîne au stade|abrite sous le toit|assois près du feu|essuie les mains|inscris au cours du soir
rends à la gare|sers du café|mets au travail|détends avec un livre|souviens du rendez-vous
inquiète pour le chat|endors devant le film|organise pour les courses|approche de la fenêtre|éloigne du bruit
concentre sur la lecture|couvre pour sortir|salis les mains|retrouve devant la gare|balade au bord du lac
équipe pour le ski|charge du courrier urgent|entraîne à lire|enferme pour étudier|améliore en français
sens bien au réveil|réchauffe avec une soupe|prépare un chocolat|dégourdis les jambes|lance dans un projet`)
const dressing = lines(`
habille pour le mariage|étire après la danse|essuie le front|attache les cheveux|occupe du linge
installe devant la glace|examine le nez|applique à faire un nœud|achète un manteau|entraîne à faire des lacets
abrite de la pluie|arrête au magasin|équipe pour la neige|allonge sur le lit|habitue aux lunettes
habille en noir|essuie avec une serviette|offre une écharpe|adapte au froid|avance vers la douche
accroche à la rampe|imagine avec une barbe|inquiète pour la peau|enduis de crème|approche du lavabo
assois pour mettre des bottes|essuie les pieds|éloigne du miroir|installe au soleil|achète des sandales
occupe des chaussures|entraîne à faire une tresse|étire au réveil|arrête chez le coiffeur|abrite sous un parapluie
équipe pour la randonnée|enroule dans une couverture|observe de profil|étonne du prix|habille en tenue de sport
étonne de la couleur|intéresse au maquillage|adapte à la chaleur|allonge après la douche|offre un parfum
amuse avec un chapeau|attache au siège|installe pour la photo|approche de la cabine|exerce à fermer les boutons`)
const forms: Record<string, string> = {
  assois: 'assoit',
  inscris: 'inscrit',
  rends: 'rend',
  sers: 'sert',
  mets: 'met',
  détends: 'détend',
  souviens: 'souvient',
  endors: 'endort',
  sens: 'sent',
  dégourdis: 'dégourdit',
  enduis: 'enduit',
  salis: 'salit',
  couvre: 'couvre',
}
function reflexive(s: string, i: number, elision: boolean) {
  const [root, ...rest] = s.split(' ')
  const n = i % 3
  const verb = n === 2 ? (forms[root] ?? root) : root
  const word = n === 1 && !verb.endsWith('s') ? verb + 's' : verb
  const pronoun = (vowel(word) ? ['m’', 't’', 's’'] : ['me', 'te', 'se'])[n]
  const subject = people[n]
  const action = join(pronoun, word) + ' ' + rest.join(' ')
  const answer = elision ? pronoun : join(pronoun, word)
  const errors = elision
    ? ['m’', 't’', 's’'].filter((w) => w !== pronoun)
    : [join(['te', 'se', 'me'][n], word), join(['se', 'me', 'te'][n], word)].map((v) =>
        v.replace(/e ([aeiouéh])/, '’$1'),
      )
  const alternate = n === 2 ? 0 : 2
  const other = alternate === 2 ? (forms[root] ?? root) : root.replace(/t$/, 's')
  const otherAction = join((vowel(other) ? ['m’', 't’', 's’'] : ['me', 'te', 'se'])[alternate], other)
  const source = people[alternate] + ' ' + otherAction + ' ' + rest.join(' ') + '.'
  return task(
    subject + ' ' + action.replace(answer, '[' + answer + ']') + '.',
    errors,
    source,
    'Commencez par « ' + subject + ' ».',
    '« ' + source + ' » Comment le dis-tu avec « ' + subject + ' » ?',
    undefined,
    'Avec « ' + subject.toLowerCase() + ' », écrivez « ' + join(pronoun, word) + ' ».',
  )
}
const actions = lines(`
je bois du lait|je prépare les tartines|je déjeune en famille|je mets les assiettes|je sors le pain
je mange une pomme|je partage le fromage|je passe à la boulangerie|je coupe les fruits|je fais le café
je réchauffe le riz|je lis le menu|je commande une soupe|je choisis le plat du jour|je prends un dessert
je réserve deux places|je pèse le sucre|je verse de l’eau|je goûte la sauce|je sers les invités
je lave les légumes|je prépare le pique-nique|je mange à la cantine|je garde une part|je débarrasse la table
je rentre pour le repas|je cuis les pâtes|je demande du sel|je propose du thé|je mange dehors
je regarde la carte|je paie la note|je finis les restes|je porte le plateau|je dîne avec mes amis
je nettoie le comptoir|je fais la vaisselle|je plie les serviettes|je prends le goûter|je range les verres
je prépare une salade|je remplis la carafe|je grignote devant la télé|je change la nappe|je sors les chaises
je remercie le cuisinier|je demande la recette|je décore le gâteau|je goûte le chocolat|je prépare le biberon`)
const phases = lines(`
le café est chaud|la table est prête|le pain sort du four|le jus est servi|tout le monde est debout
le petit se réveille|la radio annonce huit heures|le beurre est sur la table|les fruits sont coupés|la nuit se termine
le cours est fini|la cloche sonne|le plat arrive|la soupe est prête|la pause commence
le bus arrive à midi|les collègues arrivent|les enfants rentrent|le marché ferme|le riz est cuit
la réunion se termine|la cantine ouvre|la salade est prête|le serveur apporte le pain|le pique-nique commence
le four sonne|le travail est fini|le soleil se couche|les voisins arrivent|le film est terminé
la tarte refroidit|les courses sont rangées|les devoirs sont faits|les amis sont là|la pizza arrive
le feu est allumé|le jardin est arrosé|le repas est servi|la viande est cuite|les lumières du soir brillent
le fromage est fondu|la famille est réunie|le poulet est prêt|la visite est finie|le téléphone ne sonne plus
le bébé dort|la pluie commence|la leçon est finie|la fête commence|le lait est chaud`)
export const daily = [
  series(
    'rituels',
    'Je me lève. Tu te lèves. Elle se lève. Le petit mot change avec la personne.',
    'Racontez une habitude.',
    routines,
    (s, i) => reflexive(s, i, false),
  ),
  series(
    'a1-l08',
    'Écrivez je m’habille, tu t’habilles ou il s’habille. Le e disparaît devant la voyelle ou le h muet.',
    'Racontez votre préparation.',
    dressing,
    (s, i) => reflexive(s, i, true),
  ),
  series(
    'tempsJournee',
    'Dites d’abord pour le début, puis pour la suite et enfin pour la fin.',
    'Racontez une étape du repas.',
    actions,
    (s, i) => {
      const n = i % 3
      const label = ['Début', 'Suite', 'Fin'][n]
      const terms = ['D’abord', 'Puis', 'Enfin']
      return task(
        '[' + terms[n] + '], ' + s + '.',
        terms.filter((w) => w !== terms[n]),
        label + ' • ' + cap(s) + '.',
        'Ajoutez le mot qui indique cette étape.',
        cap(s) + '. Comment indiquer cette étape • ' + label.toLowerCase() + ' ?',
        label,
      )
    },
  ),
  series(
    'quotidien',
    'Je mange toujours ici. Je ne mange jamais ici. Mettez ne avant le verbe et jamais après.',
    'Dites ce que vous ne faites jamais.',
    actions,
    (s) => {
      const [, v, ...rest] = s.split(' ')
      const original = rest.join(' ')
      const tail = original.replace(/^(du |une? |de l’)/, (match) => (match === 'de l’' ? 'd’' : 'de '))
      return task(
        'Je [ne ' + v + ' jamais] ' + tail + '.',
        ['jamais ' + v, 'ne jamais ' + v],
        'Je ' + v + ' toujours ' + original + '.',
        'Remplacez toujours par ne … jamais.',
        'Une personne dit « ' + s + '. » Et toi, jamais ?',
      )
    },
  ),
  series(
    'troisRepas',
    'Je me mets à table. Nous nous mettons à table. Le petit mot change aussi.',
    'Dites qui commence le repas.',
    phases,
    (s, i) => {
      const n = i % 6
      const all = ['me mets', 'te mets', 'se met', 'nous mettons', 'vous mettez', 'se mettent']
      return context(
        meals[i],
        task(
          cap(s) + '. ' + people[n] + ' [' + all[n] + '] à table.',
          [all[(n + 1) % 6], all[(n + 2) % 6]],
          cap(s) + '. ' + people[n] + ' • se mettre à table.',
          'Conjuguez se mettre au présent.',
          cap(s) + '. Qui se met à table ?',
        ),
      )
    },
  ),
]
