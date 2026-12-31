import type { Card } from './lexique'

// Les articles et prépositions restent en dehors du blanc.
const identity:Record<string,string[]> = {
  'carte d’identité':['Je renouvelle ma ~ demain.', 'La photo de ma ~ est récente.', 'Le policier vérifie ma ~.', 'Je range ma ~ dans mon portefeuille.'],
  prénom:['Mon ~ commence par un S.', 'Épelle ton ~ lentement.', 'Le bébé porte le ~ de son grand-père.', 'Je signe avec mon ~.'],
  'nom de famille':['Les deux sœurs portent le même ~.', 'Écris ton ~ en majuscules.', 'Mon ~ est Ali.', 'La liste est classée par ~.'],
  'pays d’origine':['Mon ~ est le Maroc.', 'Je retourne dans mon ~ en été.', 'Quel est ton ~ ?', 'Je présente mon ~ à la classe.'],
  nationalité:['Ma ~ est suisse.', 'Il a la double ~.', 'Le passeport indique ma ~.', 'Elle demande la ~ italienne.'],
  domicile:['J’ai changé de ~ en mars.', 'Le médecin vient à mon ~.', 'Mon ~ est près de la gare.', 'Je travaille à ~ le mardi.'],
  âge:['Quel ~ as-tu ?', 'Nous avons le même ~.', 'Il donne son ~ au médecin.', 'Je dois indiquer mon ~ sur la fiche.'],
  'langue parlée':['Le français est la ~ à la maison.', 'Quelle est la ~ dans cette région ?', 'Le guide précise la ~ pendant la visite.'],
  profession:['Quelle est votre ~ ?', 'Elle change de ~ en juin.', 'Je parle de ma ~ aux élèves.', 'Le formulaire demande ma ~.'],
  courriel:['Je réponds à ton ~ ce soir.', 'Le secrétariat envoie un ~ aux parents.', 'Vérifie ton adresse de ~.', 'Je joins une photo au ~.'],
  'numéro de téléphone':['Je compose ton ~.', 'Le client laisse son ~.', 'Elle change de ~.', 'Note mon ~ dans ton carnet.'],
  'permis de séjour':['Mon ~ expire en avril.', 'Je demande un ~ à la commune.', 'Voici une copie de mon ~.', 'La mairie délivre mon ~.'],
  badge:['Je montre mon ~ à l’entrée.', 'Mon nom figure sur le ~.', 'Le gardien contrôle mon ~.', 'Je rends mon ~ le soir.'],
  passeport:['Mon ~ est valable cinq ans.', 'Je présente mon ~ à la frontière.', 'Je voyage avec un ~ suisse.'],
  formulaire:['Je signe le ~ en bas.', 'Je complète le ~ à la main.', 'Il manque une case sur ce ~.'],
}
const families = [
  ['pomme poire abricot kiwi raisin cerise banane melon mangue ananas orange fraise pomme_de_terre chou courgette champignon aubergine brocoli radis',
    'Je choisis % au marché.', 'Nous lavons % à l’eau froide.', 'Papa coupe % en morceaux.', 'Je mets % dans le panier.'],
  ['fromage confiture soupe poulet pâtes gâteau jambon pain sandwich riz saucisse salade omelette biscuit tarte quiche yaourt poisson œuf brioche gaufre macaron tartelette flan miel chocolat beurre crème sucre farine salade_composée fromage_de_chèvre pain_au_chocolat',
    'Je goûte % dans la cuisine.', 'Nous achetons % pour le repas.', 'Lina aime beaucoup %.', 'Je pose % sur la table.'],
  ['lait tisane limonade eau_gazeuse jus_d’orange thé café thé_glacé smoothie chocolat_chaud grenadine citronnade café_au_lait sirop',
    'Je verse % dans un grand verre.', 'Tu veux goûter % ?', 'Le serveur apporte %.', 'Mon frère boit % lentement.'],
  ['frigo four télévision cafetière bouilloire grille-pain congélateur lave-vaisselle mixeur aspirateur fer_à_repasser ventilateur lave-linge sèche-linge réfrigérateur ordinateur téléphone smartphone imprimante tablette ordinateur_portable téléphone_portable lampe réveil micro-ondes chauffe-eau climatiseur machine_à_laver radiateur',
    'Je branche % avant de commencer.', 'Nous devons réparer %.', 'Tu peux éteindre % ?', 'Le vendeur me montre %.'],
  ['fièvre grippe rhume toux nausée allergie douleur blessure fracture coupure mal_de_tête mal_de_ventre',
    'Le médecin soigne %.', 'Je parle de % avec le médecin.', 'Cette fiche explique %.', 'Nous étudions % en classe.'],
  ['voiture bus métro tram train navette autocar ferry vélo moto trottinette bateau camion camionnette ambulance avion taxi locomotive téléphérique scooter',
    'Je regarde % passer.', 'Tu vois % devant nous ?', 'Nous attendons % près du pont.', 'Je prends une photo de %.'],
  ['danse musique natation football gymnastique basketball tennis boxe rugby karaté judo escalade patinage hockey vélo lecture tricot bricolage jardinage photographie couture kayak cyclisme yoga dessin peinture',
    'Mon amie adore %.', 'Nous découvrons % à l’école.', 'Tu veux essayer % ?', 'Je pratique % le mercredi.'],
  ['chaussures veste manteau lunettes jupe chapeau bonnet tee-shirt pantalon cravate baskets gants chemise écharpe pull imperméable foulard ceinture collier bracelet bague blouson lunettes_de_soleil maillot_de_bain',
    'Je porte % pour sortir.', 'Elle essaie % devant le miroir.', 'Tu préfères % ?', 'Nous choisissons % ensemble.'],
  ['maison immeuble école mairie banque poste gare pharmacie bibliothèque parc hôpital université magasin hôtel cinéma musée stade restaurant boulangerie librairie marché garage aéroport piscine ferme chalet village parking plage château centre-ville camping jardin forêt terrasse bureau',
    'Je cherche % sur le plan.', 'Nous passons devant %.', 'Montre-moi % sur la carte.', 'Tu vois % au loin ?'],
  ['neige pluie brouillard grêle givre soleil vent orage averse tempête',
    'Je regarde % par la fenêtre.', 'La météo annonce % pour demain.', 'Tu aimes % ?', 'Nous photographions %.'],
] as const
const byWord = new Map<string,string[]>()
for (const [names,...examples] of families) for (const name of names.split(' ')) byWord.set(name.replaceAll('_',' '),examples)
const people = new Set(('père mère frère sœur famille enfant jumeaux grands-parents parents cousins tante oncle fille grand-père grand-mère couple mariés collègues voisins élève maîtresse voyageur amie agente touriste '+
  'chauffeur vendeur couturière mécanicien vendeuse boulanger infirmière jardinier agriculteur berger cheminot pâtissier peintre cuisinier dentiste déménageur funambule facteur fromager vigneron jongleuse pompier matelot serveur violoniste électricien plombier bijoutière boucher caissier coiffeur comptable contrôleur enseignant explorateur gantier gendarme livreur menuisier policier webmestre éleveur pharmacienne urgentiste aide-soignante chanteur chanteuse danseuse photographe pianiste clown actrice danseur journaliste garagiste plombière électricienne serrurier technicien horloger ouvrier informaticien réceptionniste secrétaire').split(' ').concat(['employé de bureau','chauffeur de bus']))

export function contexts(c:Card) {
  if (!c.phrase) return []
  if (identity[c.bare]) return identity[c.bare]
  if (!c.prefix) {
    if (c.bare.includes('heure') || c.bare==='midi') return ['Le cours commence à ~.', 'Mon train arrive à ~.', 'Il est déjà ~.', 'On se retrouve à ~.']
    if (['à gauche','à droite','tout droit'].includes(c.bare)) return ['Continue ~.', 'Le guide continue ~.', 'Nous allons ~.', 'Je regarde ~.']
    if (/er$|ir$|re$|^lever |^faire |^aller /.test(c.bare) && !c.pair) return ['Il aime ~.', 'Paul veut ~.', 'Il prend le temps de ~.', 'Il apprend à ~.']
    if ('rouge bleu jaune vert noir blanc gris rose violet beige marron'.split(' ').includes(c.bare)) return ['Ce pull est ~.', 'Le stylo ~ est à moi.', 'Elle préfère le sac ~.', 'Le bus est ~.']
    return ['Mon voisin est ~.', 'Paul semble ~.', 'Mon frère est aussi ~.', 'Il est ~ comme moi.']
  }
  const article = c.definite || c.prefix
  const patterns = /^[A-ZÉ]/.test(c.bare) ?
    ['Nous visitons % en mai.', 'Je situe % sur la carte.', 'Ma sœur connaît bien %.', 'Un film présente %.']
    : people.has(c.bare) ? ['Je salue % dans la rue.', 'Nous invitons % à la fête.', 'Tu connais % ?', 'Marie attend % devant la gare.']
    : byWord.get(c.bare) ?? ['Je reconnais % sur la photo.', 'Nous cherchons % dans le livre.', 'Tu peux montrer % ?', 'Le professeur dessine % au tableau.']
  return patterns.map(s=>s.replace('%',article+'~'))
}
