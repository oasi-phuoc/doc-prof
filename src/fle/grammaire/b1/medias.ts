import { cap, lines, series, task, vowel } from '../a1/support'
const views = [
  'La radio confirme',
  'Je doute',
  'Les images prouvent',
  'Il est possible',
  'Le journal indique',
  'Il est peu probable',
  'On sait',
  'La rédaction craint',
  'Il est certain',
  'Nous ne pensons pas',
]
const infinitive: Record<string, string> = {
  est: 'être',
  sont: 'être',
  vient: 'venir',
  ont: 'avoir',
  a: 'avoir',
  dit: 'dire',
  appartient: 'appartenir',
  fait: 'faire',
  atteint: 'atteindre',
  veut: 'vouloir',
  conduit: 'conduire',
  part: 'partir',
  'se tient': 'se tenir',
  prend: 'prendre',
  sait: 'savoir',
  peut: 'pouvoir',
  contient: 'contenir',
  vend: 'vendre',
  croit: 'croire',
  rend: 'rendre',
  connaît: 'connaître',
  convient: 'convenir',
  doit: 'devoir',
}
export const facts = series(
  'b1-l13-1',
  'Après une certitude, choisissez l’indicatif. Après un doute, une crainte ou une possibilité, choisissez le subjonctif.',
  'Présentez une nouvelle. Indiquez si elle est vérifiée ou incertaine. Choisissez le bon mode.',
  lines(`
le col/est/soit/ouvert|la panne/vient/vienne/du réseau|les écoles/ont/aient/congé|le vote/a/ait/lieu dimanche|les bus/sont/soient/gratuits
la photo/est/soit/récente|le témoin/dit/dise/toute la vérité|la vidéo/vient/vienne/de Sierre|les chiffres/sont/soient/exacts|le compte/appartient/appartienne/au maire
la route/fait/fasse/un détour|le feu/est/soit/maîtrisé|les manifestants/ont/aient/des vélos|la grue/atteint/atteigne/le toit|les panneaux/sont/soient/tombés
la source/veut/veuille/rester anonyme|le montage/fait/fasse/rire|le reportage/est/soit/traduit|le photographe/a/ait/un double|le lien/conduit/conduise/ailleurs
le train/part/parte/de Brigue|le musée/fait/fasse/peau neuve|la finale/se tient/se tienne/au stade|les résultats/sont/soient/en ligne|le président/prend/prenne/sa retraite
le prix/est/soit/définitif|le témoin/sait/sache/où se trouve le sac|l’auteur/peut/puisse/répondre|les témoins/ont/aient/le même souvenir|ce texte/contient/contienne/des citations originales
les lecteurs/ont/aient/accès aux archives|la citation/est/soit/incomplète|la chaîne/fait/fasse/de la publicité|ce site/vend/vende/des billets|la rumeur/vient/vienne/d’un forum
le micro/est/soit/coupé|la diffusion/prend/prenne/du retard|le public/croit/croie/la fausse alerte|la neige/rend/rende/le direct difficile|les données/sont/soient/perdues
la ville/veut/veuille/un débat|le communiqué/contient/contienne/une erreur|la caméra/est/soit/en panne|le sondage/a/ait/des limites|le journaliste/connaît/connaisse/le dossier
le titre/convient/convienne/au sujet|la rédaction/doit/doive/payer|la signature/est/soit/authentique|les images/sont/soient/libres de droits|le message/a/ait/une valeur officielle
`),
  (row, i) => {
    const [s, ind, sub, b] = row.split('/')
    const head = views[Math.floor(i / 5)]
    const open = head + (vowel(s) ? ' qu’' : ' que ') + s
    const sure = i % 10 < 5
    const mode = sure ? 'l’indicatif' : 'le subjonctif'
    return task(
      open + ' [' + (sure ? ind : sub) + '] ' + b + '.',
      [sure ? sub : ind, infinitive[ind]],
      cap(s) + ' ' + ind + ' ' + b + '.',
      'Commencez par « ' + head + (vowel(s) ? ' qu’' : ' que') + ' ». Choisissez le mode.',
      cap(s) + ' / ' + infinitive[ind] + ' ' + b + '. Comment continuer « ' + head + ' » ?',
      infinitive[ind],
      '« ' +
        head +
        ' » indique ' +
        (sure ? 'un fait présenté comme sûr' : 'une incertitude') +
        '. Choisissez ' +
        mode +
        '.',
    )
  },
)

export const neutral = series(
  'b1-l13-2',
  '« Ce qui » est sujet. « Ce que » reprend un objet direct. « Ce dont » remplace un groupe avec « de ».',
  'Présentez un point de l’information avec ce qui, ce que ou ce dont.',
  lines(`
inquiète les parents/la fermeture de l’école|surprend le public/le départ du présentateur|manque à la vidéo/le début du discours|change demain/le prix du billet|attire les jeunes/le concours en ligne
prouve la date/le calendrier au mur|explique le bruit/le chantier voisin|rassure les lecteurs/le lien vers la source|pose problème/le titre trompeur|divise la rédaction/le choix de la photo
rend le débat difficile/le retard du son|intéresse la presse/le vote du quartier|fait rire les auditeurs/le lapsus de la ministre|reste à vérifier/le montant du don|a causé la panne/la foudre
circule sur le réseau/un faux avis de police|montre le danger/la trace des pneus
la radio annonce/la reprise du trafic|la commune dément/la hausse des taxes|les experts confirment/la fuite de gaz
le témoin décrit/un éclair violet|la caméra cache/le numéro du camion|les élèves préparent/un journal bilingue|tu lis à haute voix/la météo|je partage avec ma famille/le lien du concert
la police recherche/le vélo volé|nous voulons comprendre/le résultat du match|le site propose/un abonnement gratuit|le photographe demande/le retrait du portrait|la journaliste traduit/le message du guide
les voisins contestent/le plan de circulation|la pub promet/un cadeau|vous entendez/le générique du matin|le public attend/la fin du suspense
la presse parle/le retour du loup|le journaliste a besoin/un second témoignage|tu te souviens/le reportage sur les vignes|les habitants se plaignent/le bruit des avions|la chaîne est fière/son film sur la montagne|le reporter se sert/un micro discret
les abonnés profitent/un accès sans publicité|la chronique traite/la vie à la ferme|la revue donne un exemple/la fraude en ligne|les lecteurs doutent/la fiabilité du classement|nous discutons/la place des écrans
la rédaction dispose/un studio mobile|les animateurs rêvent/une émission en public|les aînés se souviennent/le premier studio du quartier|la mairie se félicite/la baisse du trafic|le comité se méfie/un lien inconnu
`),
  (row, i) => {
    const [a, b] = row.split('/')
    const n = Math.floor(i / 17)
    const opts = ['Ce qui', 'Ce que', 'Ce dont']
    const why = [
      'Le pronom fait l’action.',
      'Le verbe a un objet direct.',
      'La construction demande « de ».',
    ][n]
    const complement = b
      .replace(/^le /, 'du ')
      .replace(/^la /, 'de la ')
      .replace(/^un(e?) /, 'd’un$1 ')
      .replace(/^son /, 'de son ')
    const source = (n === 0 ? cap(b) + ' ' + a : cap(a) + ' ' + (n === 1 ? b : complement)) + '.'
    const errors = opts.filter((_, k) => k !== n)
    if (vowel(a)) errors.splice(0, 2, 'Ce dont', 'Ce qu’')
    return task(
      '[' + opts[n] + '] ' + a + ', c’est ' + b + '.',
      errors,
      source,
      'Commencez par « ce qui », « ce que » ou « ce dont ».',
      source + ' Comment mettre en valeur « ' + b + ' » ?',
      undefined,
      '« ' + a + ' » donne un indice. ' + why,
    )
  },
)
