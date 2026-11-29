import type { LogistiqueUnit } from '../approved-banks'

const falcById: Readonly<Partial<Record<string, readonly string[]>>> = {
  'log-104-maths-source-1': [
    'Une pièce coûte 1 CHF.',
    'La commande de 1 000 pièces est au prix normal.',
    'Pour 1 100 pièces, la remise est de 10 %.',
    'La remise s’applique au prix de toute la commande.',
    'Calculez et comparez les deux prix d’achat.',
  ],
  'log-104-maths-source-2': [
    'Vous ajoutez 100 pièces à produire.',
    'Chaque pièce demande 15 secondes de travail.',
    'Calculez le temps de travail supplémentaire.',
    'Écrivez le résultat en secondes, puis en minutes.',
  ],
  'log-104-maths-source-3': [
    'Le camion parcourt 275 km.',
    'Sa vitesse moyenne est de 55 km/h.',
    'Calculez le temps de conduite sans les arrêts.',
  ],
  'log-104-maths-source-4': [
    'Le produit et son emballage pèsent 1 155 g.',
    'Le produit seul pèse 912 g.',
    'Combien de grammes pèse l’emballage ?',
  ],
  'log-104-maths-origine-1': [
    'L’atelier reçoit 18 caisses.',
    'Chaque caisse contient 20 pièces.',
    'Combien de pièces l’atelier reçoit-il avant le contrôle ?',
  ],
  'log-104-verification-source-1': [
    'La chaîne de processus relie plusieurs domaines logistiques.',
    'Nommez les quatre domaines principaux présentés dans le cours.',
  ],
  'log-104-verification-source-2': [
    'Une personne ou un service recherche les offres.',
    'Cette personne ou ce service négocie aussi les conditions d’achat.',
    'Qui fait ce travail ?',
  ],
  'log-104-verification-source-3': [
    'Des produits partent du site de production.',
    'Ils sont livrés aux points de vente.',
    'Comment s’appelle cette étape ?',
  ],
  'log-104-verification-source-4': [
    'Écrivez les trois mots représentés par les lettres TTS.',
    'Donnez un exemple de transbordement.',
  ],
  'log-104-verification-source-5': [
    'Les flux peuvent se faire à différentes échelles.',
    'À quelle échelle se fait l’intralogistique ?',
    'À quelle échelle se fait la métalogistique ?',
    'À quelle échelle se fait la macrologistique ?',
  ],
  'log-104-verification-origine-1': [
    'Un emballage peut servir à nouveau.',
    'Expliquez la différence entre le réemploi et le recyclage.',
  ],
  'log-104-situation-source-1': [
    'Un atelier reçoit des composants.',
    'L’atelier assemble les composants.',
    'L’atelier expédie le produit fini.',
    'L’atelier trie les chutes de matière.',
    'Nommez l’étape logistique de chaque opération.',
  ],
  'log-104-situation-source-2': [
    'Un négociant reçoit des cartons et les revend en l’état.',
    'Un atelier reçoit des pièces et les assemble.',
    'Quelle opération distingue le flux de l’atelier ?',
  ],
  'log-104-situation-source-3': [
    'Sur un quai, des palettes attendent 30 minutes.',
    'Elles passent ensuite du wagon au camion.',
    'Repérez les opérations TTS.',
    'Quelle information pouvez-vous noter pour suivre cet envoi ?',
  ],
  'log-104-situation-origine-1': [
    'Une commande groupée réduit le prix d’achat.',
    'Elle prend plus de place dans le dépôt.',
    'Expliquez deux éléments à examiner avant de choisir.',
  ],
  'log-104-situation-origine-2': [
    'Des cartons arrivent dans un magasin.',
    'Les cartons bloquent le passage avant la mise en rayon.',
    'Proposez un changement dans l’organisation.',
    'Comment pouvez-vous vérifier si ce changement aide ?',
  ],
  'log-104-maths-v003-01': [
    'Vous avez 24 composants.',
    'Vous les répartissez dans 8 kits identiques.',
    'Combien de composants mettez-vous dans chaque kit ?',
  ],
  'log-104-maths-v003-02': [
    'Il y a 80 sacs réutilisables en stock.',
    'Le magasin remet 32 sacs à la distribution.',
    'Il reçoit ensuite 21 sacs de retour.',
    'Combien de sacs reste-t-il dans le stock ?',
  ],
  'log-104-maths-v003-03': [
    'La livraison apporte 120 kg de matière.',
    'Après transformation, le produit fini pèse 99 kg.',
    'Le reste de la matière part au tri.',
    'Combien de kilogrammes partent au tri ?',
  ],
  'log-104-maths-v003-04': [
    'Le chariot porte au maximum quatre bacs par voyage.',
    'Vous devez déplacer 19 bacs identiques.',
    'Combien de voyages faut-il ?',
  ],
  'log-104-maths-v003-05': [
    'Vous assemblez 150 pièces.',
    'Chaque pièce finie contient 0,24 kg de matière.',
    '10 % de la matière utilisée devient une chute.',
    'Quelle masse de matière faut-il au départ ?',
  ],
  'log-104-verification-v003-01': [
    'Une matière arrive à l’étape de production.',
    'Que devient cette matière pendant la production ?',
  ],
  'log-104-verification-v003-02': [
    'Un produit a déjà été distribué.',
    'Donnez un exemple de flux retour après la distribution.',
  ],
  'log-104-verification-v003-03': [
    'Un lot passe par le contrôle avant le rangement.',
    'Dans quel cas le lot doit-il rester en attente ?',
  ],
  'log-104-verification-v003-04': [
    'Une personne prélève des articles à préparer.',
    'Une autre personne ramène des emballages.',
    'Pourquoi repérer les endroits où ces deux trajets se croisent ?',
  ],
  'log-104-verification-v003-05': [
    'L’atelier a produit une chute de matière.',
    'Quelle information permet de retrouver d’où vient cette chute ?',
  ],
  'log-104-situation-v003-01': [
    'Des bacs vides se trouvent dans la zone d’expédition.',
    'Ils sont mélangés avec les articles prêts à partir.',
    'Comment organisez-vous les deux flux ?',
  ],
  'log-104-situation-v003-02': [
    'Une série de produits présente un défaut.',
    'Le contrôleur doit l’isoler avant la distribution.',
    'À quelle étape placez-vous le contrôle ?',
    'Quelles informations gardez-vous sur la série ?',
  ],
  'log-104-situation-v003-03': [
    'Deux livraisons arrivent au quai.',
    'En même temps, une expédition doit partir en urgence.',
    'Comment évitez-vous de mélanger les entrées et le départ ?',
  ],
  'log-104-situation-v003-04': [
    'Le nombre de palettes augmente.',
    'Le volume fabriqué reste le même.',
    'Quelles mesures peuvent aider à comprendre cet écart ?',
  ],
  'log-104-verification-acquis-v008-1': [
    'Une palette voyage d’abord en camion.',
    'Elle attend une nuit au terminal.',
    'Elle passe ensuite du camion au train.',
    'Nommez les trois fonctions TTS que vous observez.',
  ],
  'log-104-verification-acquis-v008-2': [
    'Comparez un flux de négoce à un flux de production.',
    'À quel signe reconnaissez-vous le flux de négoce ?',
  ],
  'log-104-situation-acquis-v008-1': [
    'À la sortie de l’atelier, certains bacs sont intacts.',
    'Ces bacs peuvent servir au prochain lot.',
    'D’autres bacs sont fissurés. Ils sont refusés au réemploi.',
    'Organisez deux flux. Où envoyez-vous les bacs de chaque groupe ?',
  ],
  'log-104-situation-acquis-v008-2': [
    'Le dépôt reçoit des meubles déjà montés.',
    'Il reçoit aussi des pièces qu’il faut assembler.',
    'Où ajoutez-vous le contrôle de fabrication ?',
  ],
  'log-104-maths-acquis-v008-1': [
    'Deux lots évitent une étape de stockage.',
    'Le premier lot gagne 19 h d’attente.',
    'Le deuxième lot gagne 7 h 30.',
    'Combien de temps les deux lots gagnent-ils en tout ?',
  ],
}

export function reviewLogistiqueProcessWording(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    const lines = falcById[unit.id]
    if (unit.wording || !('prompt' in unit) || !lines) return unit
    return { ...unit, wording: { normal: unit.prompt, falc: lines.join('\n') } }
  })
}
