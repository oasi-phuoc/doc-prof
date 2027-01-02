// Ne choisir que des illustrations présentes dans le catalogue. Les noms de
// fichiers indiquent le mot représenté, pas le numéro de la fiche.
const catalogue:Record<string,string> = {
  "grammaire/fle/lexique/": "carte-dembarquement chanteur cle danseur dormir formation gouter laine lire marcher poli rendez-vous reunion salle-a-manger salle-dattente salle-informatique sous-sol",
  "grammaire/fle/parcours/a2-mot-": "four horloge lunettes",
  "vocabulaire/accessoires/": "bracelet sac-a-dos sac-de-course",
  "vocabulaire/actions/": "montrer-son-billet",
  "vocabulaire/aliments/": "aliments conserve déjeuner farine ingredient menu pain petit-dejeuner portion sandwich soupe viande viennoiserie",
  "vocabulaire/animaux-ferme-compagnie/": "chien hamster",
  "vocabulaire/animaux-sauvages/": "tortue",
  "vocabulaire/argent-administration/": "attestation boîte-aux-lettres carte-de-credit carte-didentite colis dossier enveloppe facture formulaire monnaie permis-de-sejour recu signature ticket-de-caisse",
  "vocabulaire/autre/": "morceau part recyclage",
  "vocabulaire/boissons/": "boisson café",
  "vocabulaire/corps/": "cheveux dent doigt jambe yeux",
  "vocabulaire/cuisine/": "assiette bocal couteau couvercle plat recette tablier tasse ustensile verre",
  "vocabulaire/desserts/": "bonbon dessert gâteaux",
  "vocabulaire/ecole-bureau/": "agenda bureau cahier calculatrice cantine carnet casier ciseaux classeur compas crayon devoirs dictionnaire diplôme examen feutre fusain invitation livre papier photocopie salle-de-classe stylo tableau-blanc trousse",
  "vocabulaire/electromenager/": "aspirateur bouilloire frigo lave-linge lave-vaisselle machine machine-à-café micro-ondes refrigerateur sèche-linge",
  "vocabulaire/famille-personnes/": "enfant famille grands-parents",
  "vocabulaire/fruits/": "cerise framboise fruit poire",
  "vocabulaire/hygiene/": "brosse brosse-a-dents douche lavabo lessive serviette",
  "vocabulaire/legumes/": "légume salade",
  "vocabulaire/loisirs/": "album barbecue camping couture danse dessin doudou festival jardinage jeton jeu-de-cartes jouet kermesse lecture manege peinture photo photographie pique-nique promenade scene spectacle",
  "vocabulaire/maison/": "appartement armoire balcon buffet cabane cave chalet chambre cheminée couloir cuisine déchets escalier etagere fenêtre garage grenier guirlande jardin lumière maison meubles miroir ménage oreiller placard plancher porte radiateur refuge rez-de-chaussee salle-de-bain table tapis tiroir",
  "vocabulaire/meteo/": "brouillard grêle neige pluie soleil température",
  "vocabulaire/metiers/": "artiste boulanger capitaine chauffeur coiffeuse concierge conducteur dentiste détective enseignant infirmière journaliste livreur menuisier médecin ouvrier peintre photographe plombier professeure réceptionniste secrétaire serveur technicien vendeur",
  "vocabulaire/musique/": "batterie concert instruments musique piano",
  "vocabulaire/nature/": "champ chemin colline forêt montagne moulin pelouse plage ponton prairie rivière ruisseau sentier vallee étang",
  "vocabulaire/objets/": "badge bouteille cadeau cadeaux caisse chariot journal jumelles lampe-de-poche magazine panier paquet porte-cles poubelle étiquette",
  "vocabulaire/outils/": "casque-de-chantier lunettes-de-protection outil",
  "vocabulaire/pays/": "pologne",
  "vocabulaire/plantes/": "arbre fleur",
  "vocabulaire/presenter/": "allemand",
  "vocabulaire/sante/": "allergie blessure béquilles carte-d-assurance douleur fauteuil-roulant fracture masque medicament ordonnance pilulier radiographie thermometre trousse-de-secours vitamine",
  "vocabulaire/sports/": "ballon basket football gymnastique hockey judo kayak natation patinage patins randonnée tennis yoga",
  "vocabulaire/technologie/": "appareil-photo camera carte-bancaire carte-sim chargeur courriel câble internet interview ordinateur radio tablette téléphone télévision écouteurs écran",
  "vocabulaire/temps-calendrier/": "calendrier",
  "vocabulaire/transports/": "ambulance autocar avion bateau bus camion camionnette carte-journaliere ferry navette poussette ticket-de-bus train tram trottinette tunnel téléphérique velo voiture",
  "vocabulaire/vetements/": "bonnet bottes chapeau chaussures costume foulard gilet manteau pantalon pull veste vetements écharpe",
  "vocabulaire/ville/": "abri banque bibliotheque boulangerie boutique bâtiment canal chantier château cinema comptoir fontaine gare guichet gymnase hopital hôtel immeuble librairie magasin mairie musee panneau papeterie parc parking patisserie pharmacie piscine pont restaurant salle-de-sport salon-de-coiffure stade station statue supermarche terrasse theatre travaux trottoir village vitrine école épicerie",
  "vocabulaire/voyage/": "bagage chambre-simple destination embarquement enregistrement escale horaire passeport pension-complete quai reception reservation souvenirs terminal valise voyage voyageur",
}

// Repérer des mots entiers, y compris après « l’ », avec priorité au titre
// et aux objets précis (« carte bancaire » plutôt que « carte »).
function words(text:string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/\b[dl]['’]/gu,'')
    .split(/[^a-z]+/).filter(Boolean)
}

const images = new Map<string,string>()
for(const [directory,files] of Object.entries(catalogue)) {
  for(const name of files.split(' ')) {
    const key=words(name).join(' ')
    images.set(key,'/lib/images/'+directory+name+'.webp')
  }
}
const synonyms:Record<string,string>={
  'carte identite':'carte didentite','carte embarquement':'carte dembarquement',
  'salle attente':'salle dattente','cles':'cle','clef':'cle','billet':'montrer son billet',
  'fiche':'formulaire','planning':'agenda','creche':'enfant',
  'ordinateur portable':'ordinateur','message':'telephone','appel':'telephone',
  'tournage':'camera','collegue':'reunion','pendant le marche':'panier','entretien':'dossier',
  'remboursement':'facture','en ligne':'ordinateur','a distance':'ordinateur','alarme':'horloge',
  'candidature':'dossier','candidat':'dossier','emploi':'dossier','paiement':'carte bancaire',
  'cours':'cahier','classe':'salle de classe','seance':'agenda','horaire':'horloge',
  'tri':'recyclage','rappel':'agenda','sacs de courses':'sac de course','sac':'sac a dos',
  'marche couvert':'panier','lunette':'lunettes','gardien':'immeuble','feuille':'papier','document':'dossier','dechet':'dechets',
  'physiotherapie':'medecin','chiffre':'calculatrice','langues':'livre',
}
// Les lieux peuvent être ambigus. Par exemple, une maison de quartier
// n’est pas un logement. Privilégier l’objet utile pour la consigne.
const preferred:Record<string,string>={
  'Accueil à la maison de quartier':'badge',
  'La carte des grands-parents':'grands parents',
  'Le sac pour la classe verte':'sac a dos',
  'Le prêt de vélos':'velo',
  'Une image dans l’annuaire':'photo',
  'La buanderie des locataires':'lave linge',
  'Protéger les plantes de la cour':'fleur',
  'Visite aux nouveau-nés':'enfant',
  'Le passage des secours':'ambulance',
  'Stationnement des visiteurs':'parking',
  'Le public au studio':'camera',
}
const secondary=new Set(['famille','enfant','bureau','dossier','porte','table','papier','maison','boite','photo',
  'cours','agenda','document','sac','caisse','chambre','formation','batiment','parc','feuille','ecole'])
const cache=new Map<string,[string,string] | undefined>()
export function noticeArt(title:string,text:string):[string,string] | undefined {
  const key=title+'\n'+text
  if(cache.has(key)) return cache.get(key)
  const selected=Object.hasOwn(preferred,title) && images.get(preferred[title])
  if (selected) return [selected,'']
  const tokens=words(key)
  const heading=words(title).length
  let best=-Infinity
  let result:[string,string] | undefined
  for (let i=0;i<tokens.length;i++) {
    for (let n=1;n<=Math.min(4,tokens.length-i);n++) {
      const token=tokens.slice(i,i+n).join(' ')
      const term=images.has(token) || Object.hasOwn(synonyms,token) ? token : token.replace(/s$/,'')
      const path=images.get(Object.hasOwn(synonyms,term) ? synonyms[term] : term)
      if(!path) continue
      const score=(i<heading ? 80:0) + 12*n - i - (secondary.has(term) ? 32 : 0)
      if(score>best) {
        best=score
        result=[path,''] // L’information complète figure déjà dans le texte accessible.
      }
    }
  }
  cache.set(key,result)
  return result
}
