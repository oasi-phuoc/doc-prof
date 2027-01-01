import { makeBank } from '../model'
import { lines, task, vowel } from './support'

// Les cartels distinguent une artiste, un artiste et plusieurs artistes.
// Le métier ou le rôle donne l’indice nécessaire même sans photo.
const invitations=lines(`
une artiste/prépare le portrait du maire/Peintre invitée
un artiste/joue de la guitare en plein air/Guitariste invité
des artistes/ouvrent le festival avec un duo/Deux amis
une chanteuse/connaît toutes les chansons du pays/Voix de la Suisse
un pianiste/donne des cours aux enfants/Clavier du conservatoire
une danseuse/tourne au milieu de la scène/Ballet du soir
un violoniste/accorde son instrument avant le concert/Orchestre de chambre
des photographes/suivent la parade dans les rues/Reportage en ville
un clown/fait rire les plus petits/Numéro du cirque
une actrice/joue le rôle de la reine/Conte de fées
un guitariste/branche son instrument sur la scène/Concert de rock
des musiciens/répètent dans la cour du château/Répétition publique
un sculpteur/travaille le bois des montagnes/Atelier ouvert
une réalisatrice/présente son premier film/Cinéma suisse
un magicien/cherche un volontaire dans la salle/Tour de cartes
un acteur/articule chaque mot pour les élèves/Théâtre en français
une photographe/expose ses portraits en noir et blanc/Galerie des visages
des interprètes/chantent en italien et en français/Soirée bilingue
une violoniste/accompagne le chœur de l’école/Concert des familles
un accordéoniste/anime la fête du village/Bal populaire
une artiste/dessine des animaux pour les livres/Illustratrice du mois
un musicien/écrit la mélodie pour sa sœur/Chanson en famille
un auteur/lit une histoire à la bibliothèque/Heure du conte
des danseuses/montrent les pas aux débutants/Cours de salsa
une comédienne/imite la voix de la directrice/Scène comique
un artiste/monte sur un fil au-dessus du public/Acrobate invité
des clowns/maquillent les enfants avant la fête/Atelier des couleurs
une chanteuse/monte sur scène avec son père/Deux générations
un réalisateur/répond aux questions après la séance/Rencontre au cinéma
une artiste/peint une fresque sur le mur de la gare/Peintre de rue invitée
des guitaristes/forment un groupe de jazz/Nouveau groupe
un illustrateur/signe les albums au salon du livre/Dédicace
une magicienne/cache une pièce sous le verre/Spectacle pour tous
un chef d’orchestre/lève sa baguette en silence/Début de la symphonie
des acteurs/saluent le public après la pièce/Dernier salut
un artiste/fabrique des personnages en papier/Créateur invité
une pianiste/joue sans partition sur le piano rouge/Récital du samedi
un danseur/saute très haut pendant le ballet/Danse moderne
des chanteurs/partagent un seul micro/Chanson à plusieurs voix
une musicienne/prête son violon à son élève/Premier concert de l’élève
un artiste/raconte la vie des gens du quartier/Conteur de Lausanne
des artistes/proposent des cours pendant les vacances/Stage collectif
une acrobate/garde son équilibre sur une roue/Numéro en solo
un écrivain/rencontre ses lecteurs au café/Club de lecture
une artiste/crée les costumes de la comédie/Créatrice invitée
des sculpteurs/travaillent ensemble sur une grande statue/Projet de groupe
un humoriste/parle de son premier voyage/Soirée du rire
une actrice/double la voix de la princesse/Dessin animé
un artisan/répare les instruments du groupe/Visite de l’atelier
des artistes/décorent les vitrines du marché/Fête des lumières`)

export const artistes=makeBank('artistes',
  'Une artiste devient cette artiste, un artiste devient cet artiste. Pour plusieurs personnes, dites ces artistes.',
  'Présentez la personne ou le groupe à la classe.',
  invitations.map((row,i)=>{
    const [personne,action,theme]=row.split('/')
    const [article,...mots]=personne.split(' ')
    const nom=mots.join(' ')
    const forme=article==='des'?'Ces':article==='une'?'Cette':vowel(nom)?'Cet':'Ce'
    const autres=['Ce','Cet','Cette','Ces'].filter(v=>v!==forme)
    const source=personne[0].toUpperCase()+personne.slice(1)+' '+action+'.'
    const explication=forme==='Ces'?'Le groupe est au pluriel.':forme==='Cette'?'« Une » indique le féminin.':
      forme==='Cet'?'Le mot masculin commence par une voyelle ou un h muet.':'Le mot masculin commence par une consonne.'
    return task('['+forme+'] '+nom+' '+action+'.',[autres[i%3],autres[(i+2)%3]],source,
      'Montrez « '+personne+' » avec un démonstratif.',theme+' • '+source+' Comment présenter « '+personne+' » ?',
      theme+' • '+personne,explication+' Écrivez « '+forme+' '+nom+' ».')
  }),2)
