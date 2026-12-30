import { cap, lines, series, task, vowel } from '../a1/support'

// Chaque ligne associe un verbe à cinq objectifs de formation distincts.
const prep = [
  'Je me prépare à',
  'Tu hésites à',
  'Nous apprenons à',
  'Elle renonce à',
  'Vous réussissez à',
  'Il décide de',
  'On évite de',
  'Je rêve de',
  'Elles proposent de',
  'Nous essayons de',
]
export const parcours = series(
  'b1-l02-1',
  'Avant un infinitif, certains verbes demandent « à », d’autres « de ». Devant une voyelle, « de » devient « d’ ».',
  'Reprenez le premier verbe. Ajoutez « à » ou « de » et un infinitif.',
  lines(`
lire des plans|utiliser le tour|classer les factures|poser des fenêtres|tenir la caisse
signer le contrat|reprendre tes études|changer de filière|parler au directeur|accepter le stage de nuit
réparer un frein|saluer les clients en allemand|filmer une interview|préparer une perfusion|faire un inventaire
redoubler son année|partir en échange|suivre deux cours le soir|travailler le samedi|passer le concours
décrocher une bourse|équilibrer le budget|réunir les pièces du dossier|convaincre le jury|trouver une place en crèche
quitter son apprentissage|refaire son CV|ouvrir un cabinet|demander une dispense|consulter une conseillère
copier le corrigé|gaspiller du tissu|mélanger les produits|manquer les répétitions|envoyer des données privées
devenir horlogère|diriger une cuisine|étudier à Bâle|piloter un hélicoptère|créer ma marque
organiser le bal|traduire la brochure|guider les nouveaux|partager un atelier|animer le débat
rattraper le cours perdu|améliorer notre accent|construire une maquette|financer le voyage|résoudre la panne
`),
  (row, i) => {
    const head = prep[Math.floor(i / 5)]
    const verb = head.slice(0, -2).trim()
    const link = head.endsWith('à') ? 'à' : vowel(row) ? 'd’' : 'de'
    return task(
      verb + ' [' + link + ']' + (link === 'd’' ? '' : ' ') + row + '.',
      [link === 'à' ? 'de' : 'à', 'avec'],
      verb + ' / ' + row,
      'Reliez les deux parties.',
      'Formation · ' + cap(row) + '. Comment compléter « ' + verb + ' » ?',
      undefined,
      'On dit « ' + head + ' » devant un infinitif.' + (link === 'd’' ? ' Ici, « de » devient « d’ ».' : ''),
    )
  },
)

const moves = ['monte monté', 'descend descendu', 'sort sorti', 'rentre rentré', 'retourne retourné']
const learners = [
  'La stagiaire',
  'Le formateur',
  'Notre déléguée',
  'Le candidat',
  'Ma tutrice',
  'Mon collègue',
  'La mécanicienne',
  'Le surveillant',
  'La fleuriste',
  'Le cuisinier',
]
export const movement = series(
  'b1-l02-2',
  'Pour ces verbes, utilisez être pour un déplacement sans objet direct. Avec un objet direct, utilisez avoir.',
  'Racontez le geste au passé composé. Vérifiez l’auxiliaire et la fin du participe.',
  lines(`
sur le toit pour le diagnostic|sur un escabeau pour la démonstration|dans le car des apprentis|dans la cabine de la grue|sur scène pour le diplôme
un échafaudage|les pièces du moteur|le matériel au grenier|un court métrage|la crème en chantilly
au vestiaire après le sport|du train à Viège|à la cave pour les archives|de la passerelle|dans la fosse du garage
le rideau de la scène|le pont élévateur|la pente à ski|les caisses de roses|le sac de farine
de la bibliothèque|du laboratoire en blouse|avec sa promotion|par la porte de secours|de la réunion du conseil
son ordinateur du sac|une clé plate|les dossiers confidentiels|les bouquets du frigo|le pain du four
chez elle après le cours|de mission en Italie|à pied après le bal|en classe après la pause|du salon des métiers
les vélos avant la pluie|la voiture du client|les poubelles vides|les plantes fragiles|le chariot de service
au secrétariat pour sa carte|sur le chantier|en cours du soir|chez son ancien patron|à la remise des prix
la feuille du test|le pneu usé|le sablier de l’épreuve|le pot de terre cuite|la crêpe
`),
  (row, i) => {
    const [verb, pp] = moves[Math.floor(i / 10)].split(' ')
    const subject = i === 8 ? 'Le vidéaste' : i === 17 ? 'Le moniteur' : learners[i % 10]
    const direct = i % 10 >= 5
    const form = pp + (!direct && i % 2 === 0 ? 'e' : '')
    return task(
      subject + ' [' + (direct ? 'a ' : 'est ') + form + '] ' + row + '.',
      [direct ? 'est ' + pp : 'a ' + pp, 'ont ' + pp],
      subject + ' ' + verb + ' ' + row + '.',
      'Racontez au passé composé.',
      subject + ' ' + verb + ' ' + row + '. Et hier ?',
      verb,
      direct
        ? 'Demandez « quoi ? » après « ' + verb + ' ». Il y a un objet direct. Choisissez « avoir ».'
        : 'La personne se déplace sans objet direct. Avec « être », le participe s’accorde avec le sujet.',
    )
  },
)
