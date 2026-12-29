import records from './missions.json'
import additions from './propositions.json'

export type MissionId = `atelier-${string}`
export type Mission = {
  id:string, title:string, question:string, answer:string, alternative:string, detail:string
}
export const missions = new Map<MissionId,{unit:string, position:number, item:Mission, transfer:Mission}>()
const named = {
  ecole: 'Saluer à l’école',
  visiteur: 'Accueillir un visiteur',
  nouvelles: 'Prendre des nouvelles',
  fermeture: 'Dire au revoir',
  amis: 'Présenter deux amis',
  cartecours: 'Corriger sa carte de cours',
  retrait: 'Retirer un colis',
  homonymes: 'Retrouver son badge',
  agesport: 'S’inscrire au sport',
  attestation: 'Demander une attestation',
  portraits: 'Corriger un portrait',
  cafe: 'Au café des langues',
  binomes: 'Former des binômes',
  interprete: 'Demander un interprète',
  carte: 'La carte du groupe',
  boulangerie: 'Une journée en boulangerie',
  horlogere: 'Le bon service de réparation',
  affichepro: 'L’affiche des métiers',
  menuisier: 'Le portrait du menuisier',
  jardinage: 'Un atelier pour deux',
  canari:'Aider un ami à retrouver son oiseau',
  retour: 'Retourner un article',
  vue: 'Passer le test de vue',
}
export type Parcours = keyof typeof named | MissionId
export const titles:Record<Parcours,string> = {...named}

export const ready: Partial<Record<string,Parcours[]>> = {
  salutations:['ecole','visiteur','nouvelles','fermeture','amis'],
  identite:['cartecours','retrait','homonymes','agesport','attestation'],
  nationalites:['portraits','cafe','binomes','interprete','carte'],
  metiers:['boulangerie','horlogere','affichepro','menuisier','jardinage'],
  descriptionLieu:['canari'],
  'a1-l10':['retour'], tenue:['retour'], voiture:['vue'],
  savA2:['retour'], autoA2:['vue'],
}

// Les identifiants des fiches enregistrées ne dépendent pas de la position dans le menu.
for (const [unit,group] of Object.entries(records)) {
  const ids = ready[unit] ?? []
  group.forEach((item,position)=>{
    const id=item.id as MissionId
    titles[id]=item.title
    ids.push(id)
    missions.set(id,{unit,position,item,transfer:group[(position+1)%group.length]})
  })
  ready[unit]=ids
}

// Enlever un identifiant du lot quand ses huit images ont été intégrées et contrôlées.
export const withoutArt = new Set<Parcours>(['canari', ...missions.keys()])

// Projet initial de chaque sous-thème. Les projets ne créent aucune page vide.
const projects: Record<string,string> = {
  'a1-l02':'Présenter sa famille à un nouveau voisin',
  etatCivil:'Remplir une fiche de renseignements à la commune',
  parente:'Organiser une visite chez ses grands-parents',
  dateInvitation:'Confirmer la date d’une fête de classe',
  mois:'Choisir le mois des vacances avec un ami',
  saisons:'Préparer sa valise pour un séjour en montagne',
  heureInvitation:'Prévenir un ami de son retard',
  'a1-l03':'Inviter un voisin à dîner et confirmer sa venue',
  buffet:'Répartir les plats pour un buffet de classe',
  adresse:'Guider un livreur jusqu’à son immeuble',
  logements:'Demander à visiter un studio',
  'a1-l04':'Faire visiter son appartement à un colocataire',
  'a1-l05':'Signaler une machine à laver en panne',
  reparateurs:'Fixer un rendez-vous avec un plombier',
  pannes:'Décrire une fuite à la régie',
  'a1-l06':'Trouver la buanderie et réserver un créneau',
  qualites:'Présenter un nouveau voisin à la concierge',
  voisinage:'Demander à un voisin de baisser la musique',
  animaux:'Faire garder son chat pendant les vacances',
  vieClasse:'Expliquer les règles à un nouvel élève',
  'a1-l07':'Vérifier un changement de salle',
  campus:'Trouver le secrétariat le premier jour',
  materiel:'Emprunter le matériel oublié pour un cours',
  devoirs:'Récupérer les devoirs après une absence',
  inscription:'Faire remplacer une carte d’élève perdue',
  tempsJournee:'Choisir une heure pour un appel en famille',
  rituels:'Organiser son matin pour arriver à l’heure',
  'a1-l08':'Préparer ses affaires pour une nuit au foyer',
  troisRepas:'Commander son repas à la cantine',
  quotidien:'Répartir les tâches entre colocataires',
  outilsBureau:'Demander de l’aide pour imprimer un dossier',
  'a1-l09':'Accueillir un collègue le premier jour',
  entreprise:'Trouver son responsable sur le lieu de stage',
  cadeaux:'Trouver un cadeau avec un budget limité',
  couleurs:'Demander un pull dans une autre couleur',
  accessoires:'Déclarer une écharpe perdue dans le train',
  matieres:'Demander comment laver un vêtement',
  'a1-l11':'Commander un plat végétarien au restaurant',
  boissons:'Signaler une erreur dans sa commande au café',
  marche:'Acheter des fruits pour quatre personnes',
  'a1-l12':'Commander un sandwich à emporter',
  viennoiseries:'Acheter le petit-déjeuner pour la classe',
  patisseries:'Réserver un gâteau d’anniversaire',
  recette:'Adapter les quantités pour deux invités de plus',
  monCorps:'Expliquer une douleur après le sport',
  monVisage:'Décrire une irritation à la pharmacie',
  'a1-l13':'Expliquer son mal de tête au médecin',
  consultation:'Déplacer un rendez-vous médical',
  symptomes:'Appeler le cabinet en cas de fièvre',
  soignants:'Demander quel spécialiste consulter',
  centres:'Trouver le bon service à l’hôpital',
  'a1-l14':'Présenter une ordonnance au comptoir',
  medicaments:'Faire préciser une consigne de prise',
  soins:'Demander une crème adaptée à sa peau',
  blessures:'Demander un pansement pour une coupure',
  garde:'Trouver une pharmacie ouverte le dimanche',
  'a1-l15':'Prendre le bon bus pour aller à la commune',
  itineraire:'Guider un passant vers la poste',
  lieuxVille:'Trouver un distributeur près de la gare',
  'a1-l16':'Retrouver une correspondance après un retard',
  billets:'Acheter un aller-retour au distributeur',
  autocar:'Retrouver le point de départ du car',
  'a1-l17':'Repérer un changement de porte à l’aéroport',
  bagages:'Déclarer une valise manquante',
  formalites:'Vérifier les documents avant le départ',
  'a1-l18':'Réserver une nuit par téléphone',
  pension:'Vérifier si le petit-déjeuner est compris',
  chambre:'Demander une chambre plus calme',
  paysages:'Choisir une excursion au bord du lac',
  meteo:'Reporter un pique-nique à cause de la pluie',
  'a1-l19':'Demander une séance d’essai au club',
  'a1-l20':'Inviter un ami au cinéma',
  musees:'Réserver une visite de groupe',
  lieuxCulturels:'Retrouver ses amis devant le théâtre',
  artistes:'Poser trois questions à une musicienne',
  'a2-l01':'Comparer deux lave-linge d’occasion avant de choisir',
  'achatA2':'Demander une démonstration en magasin',
  'paiementA2':'Régler un achat quand sa carte est refusée',
  'livraisonA2':'Signaler un colis livré à la mauvaise adresse',
  'a2-l02':'Trouver une alternative à un bus supprimé',
  'locationAutoA2':'Rendre une voiture de location et signaler une rayure',
  'a2-l03':'Répondre à une annonce pour un studio',
  'visiteA2':'Questionner la régie sur les charges',
  'demenagementA2':'Réserver une camionnette pour le déménagement',
  'a2-l04':'Déclarer un changement de domicile',
  'sejourA2':'Demander un délai pour fournir un justificatif',
  'banqueA2':'Faire bloquer une carte perdue',
  'forfaitA2':'Choisir un forfait pour appeler sa famille',
  'reportageA2':'Interroger un marchand sur ses produits',
  'a2-l05':'Prévenir son groupe du changement de lieu',
  'piqueNiqueA2':'Réorganiser un pique-nique en cas de pluie',
  'a2-l06':'Confirmer sa participation à la fête de quartier',
  'salsaA2':'S’inscrire à un cours de danse pour débutants',
  'a2-l07':'Trouver un partenaire de conversation',
  'preparatifsA2':'Répartir les préparatifs d’un anniversaire',
  'a2-l08':'Négocier les horaires de location d’une salle',
  'venteLivresA2':'Tenir un stand de livres d’occasion',
  'a2-l09':'Demander une aide pour réviser un examen',
  'collecteA2':'Organiser une collecte de manteaux',
  'a2-l10':'Faire enlever un meuble à donner',
  'menuVegetarienA2':'Vérifier la composition d’un plat du jour',
  'a2-l11':'Demander à être servi avant le départ du train',
  'poterieA2':'Réserver un atelier de poterie pour deux',
  'a2-l12':'Emprunter du matériel de peinture',
  'saladeA2':'Organiser un repas avec les restes du frigo',
  'a2-l13':'Proposer une promenade accessible à tous',
  'sentierA2':'Vérifier le dernier bateau avant une randonnée',
  'a2-l14':'Changer une réservation à cause de la météo',
  'gardeA2':'Décrire ses symptômes au service de garde',
  'a2-l15':'Obtenir un rendez-vous pour une dent cassée',
  'parcoursSanteA2':'Fixer un point de rencontre pour courir',
  'a2-l16':'Prévenir son entraîneur d’une blessure',
  'coursesA2':'Respecter un budget pour un repas de groupe',
  'a2-l17':'Signaler une allergie à la cantine',
  'loyersA2':'Comparer deux loyers charges comprises',
  'a2-l18':'Choisir un logement proche du travail',
  'pauseA2':'Demander une pause pendant une discussion tendue',
  'a2-l19':'Trouver un endroit tranquille pour étudier',
  'orientationA2':'Demander un entretien d’orientation',
  'a2-l20':'Concilier un cours du soir et son travail',
  'boulangerieA2':'Demander un stage à la boulangerie du quartier',
  'a2-l21':'Téléphoner pour vérifier les conditions d’une offre',
  'candidatureA2':'Renvoyer une pièce jointe oubliée',
  'a2-l22':'Se présenter à la réception pour un entretien',
  'creationA2':'Présenter son travail à un recruteur',
  'a2-l23':'Faire préciser le salaire et les horaires',
  'depotA2':'Demander les consignes de sécurité au dépôt',
  'a2-l24':'Échanger un service avec un collègue',
  'fle-b1-l01':'Raconter un souvenir pour le journal du quartier',
  'fle-b1-l02':'Faire reconnaître une formation suivie à l’étranger',
  'fle-b1-l03':'Obtenir une solution après une correspondance manquée',
  'fle-b1-l04':'Négocier une visite guidée pour un groupe',
  'fle-b1-l05':'Contester une facture de réparation',
  'fle-b1-l06':'Relancer une entreprise après un entretien',
  'fle-b1-l07':'Résoudre un désaccord sur les charges de colocation',
  'fle-b1-l08':'Répartir les tâches après le départ d’un bénévole',
  'fle-b1-l09':'Organiser une aide à domicile après une opération',
  'fle-b1-l10':'Proposer une adaptation de ses horaires',
  'fle-b1-l11':'Prévoir un menu pour plusieurs régimes alimentaires',
  'fle-b1-l12':'Expliquer un dysfonctionnement au service technique',
  'fle-b1-l13':'Vérifier une rumeur avant de la diffuser',
  'fle-b1-l14':'Défendre un projet de jardin partagé',
  'fle-b1-l15':'Demander un passage piéton à la commune',
  'fle-b1-communication':'Animer une permanence d’entraide linguistique',
}
export function proposal(unit:string,label:string) {
  return projects[unit] ?? label.replace(/^\d+\. /,'')
}

const extensions: Partial<Record<string,{ grammar:string, tasks:string[] }>> = additions

export function situationsFor(unit:string,label:string) {
  const available = (ready[unit] ?? []).map(id=>titles[id])
  const extra = extensions[unit]
  const tasks = extra?.tasks ?? []
  return {
    grammar: extra?.grammar,
    available,
    planned: available.length ? tasks : [proposal(unit,label), ...tasks],
  }
}
