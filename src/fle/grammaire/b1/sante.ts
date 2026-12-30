import { cap, lines, series, task, vowel } from '../a1/support'
const speakers = [
  'Le patient',
  'La voisine',
  'Le secouriste',
  'La secrétaire',
  'Mon frère',
  'La doctoresse',
  'Le pharmacien',
  'La patiente',
  'La bénévole',
  'Le dentiste',
]
export const report = series(
  'b1-l09-1',
  'Pour rapporter une information, utilisez que ou qu’. Pour une question avec une réponse oui ou non, utilisez si. Pour un ordre, utilisez de et un infinitif.',
  'Rapportez les paroles au présent. Gardez le sens et indiquez qui parle.',
  lines(`
La douleur revient le soir|Les courses sont devant la porte|Le pouls est régulier|Un créneau est libre vendredi|Le plâtre gratte
Le résultat est normal|La commande arrive demain|Les béquilles sont trop hautes|Un interprète va venir|La radio montre une carie
Une marche manque à l’entrée|Le chien peut rester ici|Les pompiers sont en route|La carte est périmée|Une dent bouge
Un peu de repos ferait du bien|Les gouttes sont prêtes|La lumière est trop forte|Le repas est au frigo|La couronne tient bien
le cabinet est ouvert|la fièvre baisse|le blessé respire|le numéro a changé|la pharmacie livre à domicile
la toux dure depuis lundi|le client a une ordonnance|le bus passe devant la clinique|la famille a besoin de linge|la gencive saigne
les frais sont remboursés|le fauteuil entre dans la voiture|les secours ont accès à la cour|la personne a reçu le message|la visite est possible
le poignet fait encore mal|la boîte est vide|le test est gratuit|le bébé dort|le froid provoque une douleur
fermer la fenêtre|garder le petit|libérer le passage|rappeler après midi|prévenir le travail
montrer la cicatrice|lire la notice|parler moins vite|remplir la gourde|montrer les dents
`),
  (row, i) => {
    const s = speakers[i % 10]
    const q = i >= 20 && i < 40
    const order = i >= 40
    const word = order ? 'de' : q ? 'si' : vowel(row) ? 'qu’' : 'que'
    const text = q
      ? 'Est-ce que ' + row + ' ?'
      : order
        ? [
            'Fermez',
            'Gardez',
            'Libérez',
            'Rappelez',
            'Prévenez',
            'Montrez',
            'Lisez',
            'Parlez',
            'Remplissez',
            'Montrez',
          ][i - 40] +
          row.slice(row.indexOf(' ')) +
          '.'
        : row + '.'
    const source = s + ' dit « ' + text + ' »'
    const body = order || q ? row : row[0].toLowerCase() + row.slice(1)
    const head = s + (order ? ' me demande' : q ? ' demande' : ' explique')
    return task(
      head + ' [' + word + ']' + (word === 'qu’' ? '' : ' ') + body + '.',
      order ? ['que', 'si'] : q ? ['que', 'de'] : ['de', 'si'],
      source,
      'Rapportez ces mots. Commencez par « ' + head + ' ».',
      source + ' Comment transmettre le message ?',
      undefined,
      order
        ? 'La personne donne une consigne. Utilisez « de » et un infinitif.'
        : q
          ? 'On peut répondre oui ou non. Utilisez « si » sans « est-ce que ».'
          : 'La personne donne une information. Employez « que » ou « qu’ » devant une voyelle.',
    )
  },
)

export const habit = series(
  'b1-l10-1',
  'Le gérondif relie deux actions du même sujet. Écrivez en puis la forme en -ant. Exemple · nous faisons → en faisant.',
  'Indiquez comment vous prenez soin de vous. Gardez le même sujet et utilisez le gérondif.',
  lines(`
Je me réveille/ouvrir/ouvrant/les volets|Tu te détends/écouter/écoutant/la pluie|On gagne en souplesse/faire/faisant/du yoga|Elle soulage son dos/plier/pliant/les genoux|Nous prenons l’air/sortir/sortant/le chien
Je bois davantage/remplir/remplissant/ma gourde le matin|Il garde le rythme/compter/comptant/les pas|On apaise le bébé/chanter/chantant/une berceuse|Tu préserves tes yeux/baisser/baissant/la lumière|Vous évitez le stress/préparer/préparant/vos affaires la veille
Je marche plus/descendre/descendant/un arrêt plus tôt|Elle se concentre/couper/coupant/les notifications|Il s’endort/lire/lisant/un roman|On garde le moral/voir/voyant/des amis|Nous partageons nos soucis/prendre/prenant/un thé
Tu respires mieux/aérer/aérant/ta chambre|Je me défoule/jouer/jouant/au tennis|Ils rompent la solitude/rejoindre/rejoignant/un club|Vous ménagez votre voix/parler/parlant/doucement|Elle oublie le bureau/jardiner/jardinant/après le travail
Je me calme/respirer/respirant/par le nez|Tu soignes ton équilibre/tenir/tenant/sur un pied|On limite le sucre/choisir/choisissant/des fruits|Il se réchauffe/frotter/frottant/ses mains|Elles se reposent/fermer/fermant/les yeux
Je retrouve confiance/noter/notant/mes progrès|Nous varions nos repas/cuisiner/cuisinant/de saison|Il protège sa peau/mettre/mettant/de la crème|Les amis gardent la forme/nager/nageant/dans le lac|Tu commences bien la journée/rire/riant/avec tes enfants
Je vide ma tête/écrire/écrivant/un journal|Elle change de rythme/quitter/quittant/la ville|Nous récupérons/dormir/dormant/une heure de plus|Il renforce ses jambes/monter/montant/les escaliers|Vous gardez une bonne posture/régler/réglant/le siège
On se protège du soleil/porter/portant/un chapeau|Il travaille sa mémoire/apprendre/apprenant/des chansons|Je tiens ma résolution/cocher/cochant/les jours|Tu évites les oublis/suivre/suivant/une routine|Elle s’évade/peindre/peignant/des paysages
Ils évitent les chutes/dégager/dégageant/le couloir|Je me sens utile/aider/aidant/ma voisine|On découvre le quartier/courir/courant/le long du canal|Tu ralentis/poser/posant/tes couverts entre les bouchées|Nous retrouvons le silence/éteindre/éteignant/la radio
Elles se font des amis/danser/dansant/le jeudi|Je mange moins vite/mâcher/mâchant/longuement|Il repose ses yeux/regarder/regardant/au loin|Vous prévenez les tensions/bouger/bougeant/les épaules|Elle lutte contre la fatigue/réduire/réduisant/les trajets
`),
  (row) => {
    const [a, v, g, b] = row.split('/')
    return task(
      a + ' [en ' + g + '] ' + b + '.',
      ['en ' + v, 'en ' + g + 's'],
      a + '. Moyen · ' + v + ' ' + b + '.',
      'Reliez avec un gérondif.',
      a + '. Moyen · ' + v + ' ' + b + '. Comment relier les deux actions ?',
      v,
      'Les deux actions ont le même sujet. « Nous ' + g.slice(0, -3) + 'ons » donne « en ' + g + ' ».',
    )
  },
)

const infinitives: Record<string, string> = {
  prévu: 'prévoir',
  pris: 'prendre',
  fait: 'faire',
  éteint: 'éteindre',
  lu: 'lire',
  mis: 'mettre',
  ouvert: 'ouvrir',
  suivi: 'suivre',
  bu: 'boire',
  dormi: 'dormir',
  réduit: 'réduire',
  prévenu: 'prévenir',
  réparti: 'répartir',
  ralenti: 'ralentir',
  choisi: 'choisir',
}
export const regret = series(
  'b1-l10-2',
  'Pour un regret, utilisez avoir ou être au conditionnel puis le participe passé. Avec être, vérifiez l’accord.',
  'Exprimez un regret avec le conditionnel passé. Dites ce qui aurait changé.',
  lines(`
coupé le réveil/je dormirais encore|pris une veste/je serais au chaud|mangé avant la course/je tiendrais mieux|refusé cette garde/je serais moins fatigué|écouté le kiné/je marcherais sans douleur
gardé mon vélo/je roulerais encore|prévu une pause/je serais plus calme|éteint l’écran plus tôt/mes yeux piqueraient moins|lu la notice/je connaîtrais la dose|accepté ton aide/j’aurais moins de soucis
arrêté le café du soir/tu dormirais mieux|fait des étirements/tu serais plus souple|mis un casque/tu aurais moins mal|demandé un siège/tu serais mieux installé|choisi un sac léger/tes épaules iraient mieux
évité le soleil/ta peau serait moins rouge|emporté des noix/tu aurais un goûter|consulté plus tôt/tu serais rassuré|vérifié tes chaussures/tes pieds te feraient moins mal|laissé le téléphone dehors/tu lirais en paix
réservé le bassin/nous nagerions seuls|ouvert les fenêtres/la salle serait fraîche|réparti les tâches/on aurait du temps|acheté des légumes/le menu serait varié|suivi le sentier/nous serions déjà au refuge
appelé le club/on connaîtrait les horaires|invité les voisins/le repas serait animé|changé de matelas/notre dos irait mieux|ralenti l’allure/on aurait du souffle|pris le vélo/le trajet serait fini
protégé mes oreilles/je n’aurais pas ce sifflement|bu de l’eau/je serais en forme|noté mon rendez-vous/je saurais où aller|parlé de mon stress/je me sentirais moins seul|préparé une soupe/le dîner serait prêt
annulé la séance/elle serait au repos|rangé le tapis/la porte ouvrirait mieux|réglé son guidon/elle aurait moins mal aux bras|pris ses lunettes/elle verrait le panneau|prévenu sa famille/ses parents seraient tranquilles
dormi à l’hôtel/vous seriez reposés|acheté des bouchons/le bruit vous gênerait moins|consulté la météo/vous auriez un abri|gardé la recette/vous pourriez refaire ce plat|réduit vos heures/vous verriez vos enfants
vérifié la piscine/ils sauraient si elle est ouverte|lavé les draps/le lit serait prêt|évité la pente/ils auraient plus de force|emmené le chien/il serait content|organisé la relève/ils pourraient rentrer
`),
  (row, i) => {
    const [a, b] = row.split('/')
    const [s, aux] = [
      'J’/aurais',
      'J’/aurais',
      'Tu /aurais',
      'Tu /aurais',
      'Nous /aurions',
      'Nous /aurions',
      'J’/aurais',
      'Elle /aurait',
      'Vous /auriez',
      'Ils /auraient',
    ][Math.floor(i / 5)].split('/')
    const pp = a.split(' ')[0]
    const verb = a.replace(pp, infinitives[pp] ?? pp.replace(/é$/, 'er'))
    const subj = s === 'J’' ? 'Je' : s.trim()
    return task(
      s + '[' + aux + ' dû] ' + verb + '. ' + cap(b) + '.',
      [(aux === 'aurait' ? 'aurais' : 'aurait') + ' dû', aux + ' dus'],
      subj + ' / devoir / ' + verb + '. Résultat possible · ' + b + '.',
      'Dites le regret avec « devoir » au conditionnel passé.',
      cap(b) + '. Quel regret exprimer avec « ' + subj + ' / ' + verb + ' » ?',
      'devoir',
      'Avec « devoir », utilisez « avoir » au conditionnel et le participe « dû ». Gardez le verbe suivant à l’infinitif.',
    )
  },
)
