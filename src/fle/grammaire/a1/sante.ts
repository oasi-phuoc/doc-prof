import { context, lines, series, task, noun, join, cap, quel, people, person } from './support'
import { ask } from './temps'
import { conjugate } from './actions'

const visits = lines(`
faire contrôler une dent*le dentiste|chercher des lunettes*un opticien|montrer une rougeur*la dermatologue|changer un pansement*l’infirmière|parler du sommeil*mon médecin
apprendre à marcher avec des béquilles*la physiothérapeute|mesurer la tension*le généraliste|prendre les gouttes*la pharmacie|donner du sang*le centre de don|faire une radio*le service de garde
peser le bébé*la pédiatre|essayer un appareil pour entendre*le spécialiste|faire le vaccin*le centre médical|examiner une brûlure*les urgences|acheter un thermomètre*la droguerie
retirer les points*le chirurgien|suivre le cours de naissance*la maternité|choisir des semelles*le podologue|faire une prise de sang*le laboratoire|parler du stress*la psychologue
vérifier la vue*l’ophtalmologue|suivre le traitement*la clinique|demander une ordonnance*la doctoresse|discuter des repas*la diététicienne|discuter des résultats du test*le cabinet
signer le formulaire*l’accueil|changer la date*le secrétariat|annoncer une allergie*le médecin de famille|demander de l’aide pour arrêter de fumer*le centre de santé|faire soigner la plaie*l’hôpital
montrer le carnet de santé*le pédiatre|faire les exercices pour le dos*le centre de rééducation|recevoir les conseils de voyage*le médecin|faire un test auditif*l’hôpital cantonal|retirer le plâtre*la consultation
vérifier la cicatrice après mon opération*le chirurgien|parler du mal de ventre*la généraliste|poser une question sur la grossesse*la sage-femme|tester le genou*le médecin du sport|enlever une écharde*l’infirmerie
faire nettoyer les dents*l’hygiéniste|renouveler le certificat*le cabinet médical|commencer la rééducation*la physiothérapeute|montrer une piqûre*la pharmacie de garde|expliquer la chute*le médecin de garde
vérifier le poids*la consultation de nutrition|prendre une attelle*le magasin médical|faire écouter la toux*la pédiatre|faire examiner une oreille*le spécialiste|récupérer le dossier*les admissions`)
const symptoms = lines(`
mal en mangeant|les yeux rouges après la piscine|des boutons sur le bras|une plaie au doigt|du mal à dormir
mal au pied sur le chemin|la tête qui tourne|le nez bouché|besoin de repos|une douleur dans le dos
très pâle ce matin|mal à l’oreille gauche|un peu de fièvre|une brûlure à la main|des frissons sous la couverture
une cicatrice au genou|mal au ventre depuis hier|une ampoule au talon|soif après le test|du mal à respirer
mal en lisant|à jeun avant l’opération|de la toux la nuit|faim après le sport|le cœur qui bat vite
en retard pour la visite|encore malade lundi|allergique au lait|souvent à bout de souffle|du sang sur la manche
de mauvaise humeur au réveil|mal en montant les escaliers|malade en voiture|des bruits dans la tête|le bras cassé
en pleine forme après la marche|des nausées après le souper|froid malgré le pull|une jambe dans le plâtre|une épine dans la peau
les dents sensibles au froid|en arrêt de travail|envie de vomir|une bosse sur la joue|mal au cou au réveil
au lit depuis trois jours|des difficultés à marcher|la gorge sèche|un problème pour entendre|en bonne santé`)
const withEtre = new Set([10, 21, 25, 26, 27, 28, 30, 32, 35, 41, 45, 49])
const pharmacy = lines(`
m sirop*calmer la toux|q gouttes*soigner les yeux|m savon*laver la peau|p pansements*protéger une coupure|f crème*éviter le soleil
f bande*tenir la cheville|m thermomètre*prendre la température|m spray*dégager le nez|p gants*nettoyer la plaie|f poche de glace*refroidir le genou
m lait*nourrir le bébé|p bouchons*se protéger du bruit|m vaccin*préparer le voyage|q compresses*couvrir la brûlure|p masques*entrer dans le service
f pommade*masser le dos|f tisane*dormir plus facilement|q semelles*marcher sans douleur|m test*vérifier le taux de sucre|m gel*désinfecter les mains
q lunettes*lire le journal|m médicament*baisser la fièvre|q pastilles*soulager la gorge|p compléments*suivre le régime|m appareil*contrôler la tension
f ordonnance*retirer le traitement|m carnet*noter les heures|m bracelet*signaler une allergie|p timbres*arrêter de fumer|m désinfectant*nettoyer une égratignure
q couches*changer le petit|f ceinture*soutenir le ventre|m répulsif*éviter les piqûres|q piles*remettre l’appareil en marche|f écharpe*soutenir le bras
m ruban*fixer la gaze|q capsules*faciliter la digestion|q vitamines*compléter le repas|f genouillère*reprendre le sport|f pince*retirer une épine
m dentifrice*protéger les dents|f boîte*ranger les comprimés|q béquilles*monter les marches|f lotion*calmer la peau|m coussin*reposer la nuque
f balance*suivre le poids|f attelle*garder le pied droit|m mouchoir*se moucher|q protections*couvrir les oreilles|f trousse*partir en montagne`)
const motives = lines(`
Une dent bouge.|Ma vue change.|Une tache apparaît.|Ma plaie est propre.|Je dors mal.
Je sors de l’hôpital.|Je suis souvent fatigué.|Mon ordonnance est prête.|La collecte commence.|Mon poignet est gonflé.
Le bébé grandit.|J’entends mal la radio.|Je voyage bientôt.|La soupe était trop chaude.|Mon fils a chaud.
Mon bras va mieux.|Le bébé arrive en mai.|Mes chaussures me font mal.|Je dois rester à jeun.|Je suis inquiet.
Les lettres sont floues.|Le traitement commence lundi.|Je n’ai plus de comprimés.|Je change mes repas.|Le test est fini.
Le formulaire est complet.|Je travaille demain.|Je ne supporte pas le lait.|Je fume trop.|La coupure est profonde.
Je retrouve le carnet.|Mon dos est raide.|Je pars loin.|Le téléphone sonne trop bas.|La jambe est guérie.
La peau est encore rouge.|Mon ventre me fait mal.|Je vais avoir un enfant.|Je reprends le foot.|J’ai touché du bois.
Je prépare le contrôle annuel.|Mon certificat arrive à la fin.|J’ai eu un accident.|Un insecte m’a piqué.|J’ai une bosse.
Je mange différemment.|Mon bras doit rester droit.|La petite tousse.|J’ai mal après la piscine.|Je change de médecin.`)
const contacts = lines(`
le dentiste|une opticienne|la dermatologue|une infirmière|mon médecin
le physiothérapeute|la doctoresse|le pharmacien|une infirmière|la radiologue
la pédiatre|un spécialiste|le médecin|la doctoresse|la pharmacienne
le chirurgien|une sage-femme|un podologue|l’infirmière|la psychologue
le spécialiste|une infirmière|le médecin traitant|la diététicienne|la doctoresse
la secrétaire|le secrétariat|mon médecin|la spécialiste|le médecin de garde
le pédiatre|mon physiothérapeute|une infirmière|le spécialiste|le chirurgien
la chirurgienne|la généraliste|la sage-femme|le médecin du sport|un infirmier
une hygiéniste|mon médecin|la physiothérapeute|le pharmacien|la doctoresse
la diététicienne|un spécialiste|la pédiatre|le médecin de famille|la secrétaire`)
const impersonal = 'Il faut '
const obligation = 'dois dois doit devons devez doivent'
function treatment(s: string, i: number) {
  const action = s.split('*')[1]
  return action.replace(/^se /, ['me ', 'te ', 'se ', 'nous ', 'vous ', 'se '][i % 6])
}
export const health = [
  series(
    'consultation',
    'Demandez la personne avec qui. Pour l’heure, demandez à quelle heure.',
    'Demandez une précision pour le rendez-vous.',
    visits,
    (s, i) => {
      const action = s.split('*')[0]
      return context(
        motives[i],
        i % 2
          ? ask(action, 'À quelle heure', 'l’heure', 'à ' + (8 + (i % 10)) + ' heures', [
              'À quel heure',
              'À quelles heure',
            ])
          : ask(action, 'Avec qui', 'la personne', 'avec ' + contacts[i], ['À quoi', 'Quel heure']),
      )
    },
  ),
  series(
    'symptomes',
    'Je suis malade. J’ai mal. Utilisez être pour un état et avoir devant mal.',
    'Expliquez ce qui se passe.',
    symptoms,
    (s, i) => {
      const state = withEtre.has(i)
      const p = state ? i % 3 : i % 6
      const verb = (state ? 'suis es est sommes êtes sont' : 'ai as a avons avez ont').split(' ')[p]
      const other = (state ? 'ai as a avons avez ont' : 'suis es est sommes êtes sont').split(' ')[p]
      const start = p ? people[p] + ' ' : ''
      return task(
        start + '[' + (p ? verb : person(p, verb)) + '] ' + s + '.',
        [p ? other : person(p, other), p ? 'suis' : 'Je êtes'],
        people[p] + ' • ' + s,
        'Ajoutez être ou avoir au présent.',
        cap(s) + '. Que dis-tu avec « ' + people[p] + ' » ?',
        undefined,
        'On dit « ' + person(p, verb) + ' ' + s + ' ».',
      )
    },
  ),
  ...['soignants', 'centres'].map((unit, k) =>
    series(
      unit,
      'Dites chez devant une personne. Pour un lieu, dites au, à la, à l’ ou aux.',
      'Expliquez où vous allez pour ce soin.',
      visits,
      (s, i) => {
        const [action, to] = s.split('*')
        const human =
          /dentiste|opticien|dermatologue|infirmière|médecin|thérapeute|généraliste|pédiatre|spécialiste|chirurgien|podologue|psychologue|ophtalmologue|doctoresse|diététicienne|sage-femme|hygiéniste/.test(
            to,
          )
        const where =
          k && human
            ? ['le cabinet', 'la clinique', 'l’hôpital', 'le centre médical', 'les consultations'][i % 5]
            : to
        const a =
          human && !k
            ? 'chez'
            : where.startsWith('les ')
              ? 'aux'
              : where.startsWith('le ')
                ? 'au'
                : where.startsWith('la ')
                  ? 'à la'
                  : 'à l’'
        const rest = a === 'chez' ? where : where.replace(/^(la |le |les |l’)/, '')
        const actor = ['on va', 'tu vas', 'elle va', 'je vais', 'nous allons', 'vous allez', 'mes parents vont'][i % 7]
        const start = k ? 'Pour ' + action + ', ' + actor + ' ' : 'Je vais '
        const end = k ? '.' : ' pour ' + action + '.'
        return task(
          start + '[' + a + ']' + (a === 'à l’' ? '' : ' ') + rest + end,
          ['chez', 'au', 'à la', 'aux', 'à l’'].filter((w) => w !== a),
          cap(action) + ' • ' + where,
          'Indiquez la destination. Utilisez aller.',
          k ? 'Pour ' + action + ' • ' + where + '. Comment indiquer le lieu avec « ' + actor + ' » ?'
            : 'Tu dois ' + action + '. Destination • ' + where + '. Où vas-tu ?',
          undefined,
          'On dit « ' + join(a, rest) + ' ».',
        )
      },
    ),
  ),
  series(
    'a1-l14',
    'Je dois appeler. On peut aussi dire « Il faut appeler ».',
    'Donnez une règle avec il faut ou devoir.',
    visits,
    (s, i) => {
      const action = s.split('*')[0]
      const p = i % 6
      const v = obligation.split(' ')[p]
      const start = people[p] + ' ' + v + ' '
      return i % 2
        ? task(
            '[Il faut] ' + action + '.',
            ['Il fallent', 'Il dois'],
            start + action + '.',
            'Commencez par « Il ». Utilisez falloir.',
            '« ' + start + action + '. » Comment donner la règle à tout le monde avec falloir ?',
            'Falloir',
          )
        : task(
            people[p] + ' [' + v + '] ' + action + '.',
            obligation
              .split(' ')
              .filter((w) => w !== v)
              .filter((w, j, a) => a.indexOf(w) === j),
            impersonal + action + '.',
            'Utilisez devoir avec « ' + people[p] + ' ».',
            '« ' + impersonal + action + '. » Comment dire cette obligation avec devoir et « ' + people[p] + ' » ?',
            'Devoir',
          )
    },
  ),
  series(
    'medicaments',
    'Dites quel produit, quelle crème, quels produits et quelles crèmes.',
    'Demandez le bon produit à la pharmacie.',
    pharmacy,
    (s) => {
      const [tag, action] = s.split('*')
      const { g, name } = noun(tag)
      return task(
        '[' + cap(quel[g]) + '] ' + name + ' choisir pour ' + action + ' ?',
        quel.filter((w) => w !== quel[g]).map(cap),
        cap(name) + ' • ' + action,
        'Posez la question avec choisir et quel.',
        cap(name) + ' • ' + action + '. Comment demander conseil avec quel et choisir ?',
        undefined,
        'On demande « ' + quel[g] + ' ' + name + ' ».',
      )
    },
  ),
  series(
    'soins',
    'Il y a une bande. Il n’y a pas de bande. Devant une voyelle, utilisez d’.',
    'Dites ce qui manque ou ce qui est disponible.',
    pharmacy,
    (s, i) => {
      const [tag, action] = s.split('*')
      const { n, name, d } = noun(tag)
      const positive = 'Il y a ' + ['un ', 'une ', 'des '][n]
      const negative = 'Il n’y a pas ' + (d === 3 ? 'd’' : 'de ')
      const tail = name + '.'
      const a = i % 2 ? positive : negative
      return context(
        cap(action) + ' •',
        task(
          '[' + a.trim() + ']' + (a.endsWith(' ') ? ' ' : '') + tail,
          i % 2 ? ['Il y as', 'Il a y'] : ['Il y a pas des', 'Il ne a pas'],
          (i % 2 ? negative : positive) + tail,
          'Dites le contraire.',
          name + (i % 2 ? ' en stock. Comment annoncer sa présence ?' : ' en rupture. Comment signaler son absence ?'),
          i % 2 ? 'Disponible' : 'Absent',
        ),
      )
    },
  ),
  series(
    'garde',
    'Je dois appeler. Vous devez appeler. Après devoir, gardez le verbe à l’infinitif.',
    'Expliquez ce que vous devez faire.',
    pharmacy,
    (s, i) => conjugate(obligation, 'devoir', treatment(s, i), i),
  ),
]
