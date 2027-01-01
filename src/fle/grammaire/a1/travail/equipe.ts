import {lecon,liste,modele} from '../cahier/modele'
import {lines} from '../support'

// Le fait observable donne la qualité. Aucune personnalité n’est déduite
// d’une photo. Le genre et le nombre viennent des mentions du portrait.
const formes:Record<string,string>={
  gentil:'gentille',nerveux:'nerveuse',sociable:'sociable',timide:'timide',travailleur:'travailleuse',
  content:'contente',sérieux:'sérieuse',ponctuel:'ponctuelle',
}
export const qualite=(mot:string,feminin:boolean,pluriel=false)=>{
  const adj=feminin?formes[mot]:mot
  return adj+(pluriel&&!adj.endsWith('x')?'s':'')
}
const mots=Object.keys(formes)
const faits=lines(`
Lina arrive toujours à l’heure./ponctuel/nerveux
Mia aide la nouvelle collègue à trouver sa salle./gentil/ponctuel
Zoé parle facilement avec toutes les équipes./sociable/timide
Nora rougit quand le directeur lui pose une question./timide/sociable
Emma travaille sans arrêt sur le dossier./travailleur/nerveux
Léa sourit en apprenant sa promotion./content/timide
Mila vérifie chaque commande avant de la signer./sérieux/ponctuel
Anna tremble juste avant son entretien./nerveux/content
Rita est à son poste à 8 h pile tous les jours./ponctuel/timide
Jade offre son repas à une collègue qui a oublié le sien./gentil/nerveux
Nina discute avec tout le monde à la pause./sociable/timide
Lila n’ose pas prendre la parole en réunion./timide/sociable
Yara prépare encore les cartons à la fin de son service./travailleur/content
Tina est heureuse de rejoindre son groupe./content/nerveux
Aïcha relit toutes les adresses pour éviter une erreur./sérieux/timide
Lise a les mains qui tremblent avant la présentation./nerveux/ponctuel
Maya ne manque jamais le début de la réunion./ponctuel/sociable
Sofia donne sa place à une collègue fatiguée./gentil/ponctuel
Rosa va vers les visiteurs pour faire connaissance./sociable/timide
Elsa baisse les yeux et parle tout bas devant le groupe./timide/sociable
Marie termine un dossier difficile sans abandonner./travailleur/timide
Julie se réjouit du succès de son équipe./content/nerveux
Alma respecte chaque étape du contrôle de sécurité./sérieux/sociable
Alia a peur de se tromper et sa voix tremble./nerveux/content
Lou rejoint le client à l’heure exacte du rendez-vous./ponctuel/nerveux
Iris aide son collègue à porter une caisse lourde./gentil/ponctuel
Eva fait vite connaissance avec les apprentis./sociable/timide
Célia a envie de poser une question mais elle n’ose pas./timide/sociable
Sara fait beaucoup de travail pendant son service./travailleur/ponctuel
Rose saute de joie après sa réussite./content/nerveux
Vera vérifie les chiffres du rapport avec soin./sérieux/content
Inès respire très vite avant de parler au chef./nerveux/ponctuel
Éva apporte chaque jour le courrier à l’heure prévue./ponctuel/timide
Lucie prête son parapluie à une cliente sous la pluie./gentil/ponctuel
Fatima aime passer ses pauses avec des collègues différents./sociable/timide
Clara n’ose pas se présenter à ses nouveaux collègues./timide/sociable
Élise reste concentrée sur ses tâches toute la journée./travailleur/nerveux
Leïla est ravie de commencer sa formation./content/nerveux
Jeanne consulte les consignes avant chaque livraison./sérieux/content
Sarah est tellement inquiète avant la réunion qu’elle tremble./nerveux/ponctuel
Rania commence son service à l’heure chaque semaine./ponctuel/content
Léonie apporte une chaise à une collègue blessée./gentil/timide
Amina aime parler avec les autres services./sociable/timide
Laura rougit et n’ose pas parler devant les clients./timide/sociable
Zara travaille beaucoup pour préparer le salon./travailleur/ponctuel
Anita a le sourire car sa demande est acceptée./content/nerveux
Maëlle note chaque défaut pour ne rien oublier./sérieux/sociable
Chloé se ronge les ongles avant son entretien./nerveux/content
Nadia arrive toujours au dépôt à la minute prévue./ponctuel/nerveux
Alice aide un visiteur perdu à retrouver son chemin./gentil/ponctuel`).map(row=>row.split('/'))
const choix=(label:string)=>liste(label,mots)
const groupes=['L’équipe','Les collègues','Le groupe','Les secrétaires','La cheffe','Les chefs','Le secrétaire','Les deux équipes']
export const accordGroupe=(s:string,mot:string)=>[s.startsWith('Les ')?'sont':'est',qualite(mot,['L’équipe','La cheffe','Les deux équipes'].includes(s),s.startsWith('Les '))]
const duos=faits.map(([phrase,mot],i)=>{
  const a=phrase.split(' ')[0],b=faits[(i+7)%50][0].split(' ')[0]
  return [a,b,mot]
})
export const equipe={
  'a1-l09':lecon('a1-l09',6,{
    id:'equipe-qualites',title:'Décrire les collègues et accorder l’adjectif',
    scene:['Lina est [sérieuse].','Zoé aussi.','Lina et Zoé [sont sérieuses].'],
    rule:'Je regarde qui je décris. Avec une personne, je dis « est ». Avec plusieurs personnes, je dis « sont ». J’accorde aussi l’adjectif.',
    head:['Il est…','Elle est…'],
    rows:[['sérieux','sérieuse'],['travailleur','travailleuse'],['ponctuel','ponctuelle']],
    change:'Une équipe ou plusieurs collègues ?',why:'Une équipe compte plusieurs personnes mais le mot « équipe » est au singulier.',
    pairs:[['L’équipe [est gentille].','Les équipes [sont gentilles].'],['Il [est nerveux].','Ils [sont nerveux].']],
    remember:'Le masculin « nerveux » se termine déjà par x. Au féminin pluriel, j’écris « nerveuses ».',
  },{
    421:modele('Justifier une qualité','Lisez le témoignage. Entourez la qualité qui correspond au geste décrit.',4,
      'Le témoignage donne un indice. Une collègue ponctuelle arrive à l’heure. Une collègue sociable va facilement vers les autres.',
      ['Témoignage',choix('Qualité illustrée'),choix('Autre qualité')],faits,([,a,b])=>a===b?'Choisissez deux adjectifs différents.':undefined),
    422:modele('Choisir le sujet','Complétez les deux légendes avec « est » ou « sont ».',2,
      '« L’équipe » et « Le groupe » demandent « est ». Pour les sujets au pluriel, utilisez « sont ».',
      [liste('Sujet au singulier',groupes.filter((_,i)=>i%2===0)),liste('Sujet au pluriel',groupes.filter((_,i)=>i%2===1)),choix('Adjectif')],
      mots.flatMap(m=>[0,2,4,6].map(i=>[groupes[i],groupes[i+1],m]))),
    423:modele('Élargir le portrait','La seconde collègue a la même qualité. Ajoutez son prénom et accordez la phrase.',3,
      'Avec deux femmes, employez « sont » et l’adjectif au féminin pluriel.',
      ['Première collègue','Deuxième collègue',choix('Qualité commune')],duos,([a,b])=>a===b?'Indiquez deux prénoms différents.':undefined),
    424:modele('Présenter deux collègues','Décrivez chaque collègue, puis les deux ensemble. Accordez les trois adjectifs.',2,
      'Réponse possible. Une phrase par collègue avec « est », puis une phrase avec « elles sont » et l’adjectif commun au féminin pluriel.',
      ['Prénom 1',choix('Qualité 1'),'Prénom 2',choix('Qualité 2'),choix('Qualité commune')],
      duos.map(([a,b,m],i)=>{
        const autres=mots.filter(t=>t!==m)
        return [a,m,b,autres[i%7],autres[(i+3)%7]]
      }),
      ([a,x,b,y,z])=>a===b||new Set([x,y,z]).size<3?'Donnez deux prénoms et trois qualités différentes.':undefined),
  }),
}
