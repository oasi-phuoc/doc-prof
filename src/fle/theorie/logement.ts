import type {Notion} from './model'
const objets='/lib/images/grammaire/fle/parcours/a2-mot-'

export const logement:Record<string,Notion[]>={
  adresse:[{
    id:'adresse-reprise',title:'Une rue, puis la rue',
    image:objets+'boite-aux-lettres',alt:'Une lettre dépasse de la boîte aux lettres.',
    scene:['Tu as reçu du courrier ?','Oui, j’ai reçu [une] lettre.','Tu as ouvert [la] lettre ?','Oui, elle vient de Neuchâtel.'],
    rule:'Je parle d’un objet pour la première fois avec [un] ou [une]. Pour parler du même objet, je choisis [le], [la] ou [l’].',
    head:['Je présente','Je parle du même objet'],
    rows:[['Je reçois [un] colis.','Je prends [le] colis.'],['Je cherche [une] rue.','Je trouve [la] rue.'],
      ['Il reste [une] enveloppe.','Je poste [l’]enveloppe.'],['On me donne [un] étage.','Je note [l’]étage.']],
    change:'Je vérifie le numéro',why:'Un numéro identique désigne le même colis. Un numéro différent indique un autre colis.',
    pairs:[['Je prends [un] colis A5.','Je livre [le] colis A5.'],['Je prends [un] colis A5.','Je prends aussi [un] colis B4.']],
    remember:'Devant une voyelle, « le » et « la » deviennent [l’]. J’écris [l’adresse] et [l’étage] sans espace.',
  }],
  logements:[{
    id:'offre-logement',title:'Un, une ou des pour une annonce',
    image:objets+'immeuble',alt:'Un immeuble de plusieurs étages.',
    scene:['Qu’est-ce que vous proposez ?','Nous avons [un] studio et [une] maison.','Et des chambres ?','Oui, il reste [des] chambres.'],
    rule:'Je présente une offre. Pour un logement, je regarde le genre du nom. Pour plusieurs logements, je choisis [des].',
    head:['Une seule offre','Plusieurs offres'],
    rows:[['[Un] studio','[Des] studios'],['[Une] chambre à louer','[Des] chambres à louer'],
      ['[Un] appartement','[Des] appartements'],['[Une] maison','[Des] maisons']],
    change:'Je retire une annonce',why:'Il y a deux offres. Une personne loue un des deux logements.',
    pairs:[['Il reste [des] chalets.','Il reste [un] chalet.'],['Il reste [des] villas.','Il reste [une] villa.']],
    remember:'Je compte les logements proposés. Un immeuble peut avoir plusieurs fenêtres et rester [un] seul immeuble.',
  }],
  'a1-l04':[{
    id:'pieces-plan',title:'Les pièces sur le plan',
    image:'',alt:'Le plan du logement.',
    scene:[],
    rule:'Je connais les pièces du plan. J’utilise [le], [la], [l’] ou [les] pour les nommer.',
    head:['Sur le plan','Je montre la pièce'],
    rows:[['1 · entrée','Voici [l’]entrée.'],['2 · salon','Regarde [le] salon.'],
      ['3 · deux chambres','Voici [les] chambres.'],['4 · toilettes','Voilà [les] toilettes.']],
    change:'Je repère la pièce',why:'Pour une pièce, je regarde le genre et la première lettre du nom.',
    pairs:[['Cuisine','Je visite [la] cuisine.'],['Entrée','Je traverse [l’]entrée.']],
    remember:'Je retiens le groupe [la salle de bains]. Je dis [les toilettes], même pour un seul local.',
  }],
}

export const plurielPlan:Notion={
  id:'pieces-nombre',title:'Les pièces sur le plan',
  image:'',alt:'Le même logement après la visite.',scene:[],
  rule:'S’il y a plusieurs pièces du même type, j’utilise [les]. À l’écrit, j’ajoute souvent [s] au nom.',
  head:['Une seule pièce','Plusieurs pièces'],
  rows:[['[la] chambre','[les] chambre[s]'],['[le] salon','[les] salon[s]'],['[l’]entrée','[les] entrée[s]']],
  change:'Je compare les plans',why:'Sur ce plan, le numéro 3 indique deux chambres. Si on les réunit, il reste une chambre.',
  pairs:[['Je repeins [les chambres].','Je repeins [la chambre].'],['Je visite [le salon].','Je visite [les salons].']],
  remember:'Je regarde le nombre de pièces, puis je vérifie l’article et la fin du nom. [Les toilettes] restent au pluriel.',
}
