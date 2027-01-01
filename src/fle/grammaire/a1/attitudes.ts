import { makeBank } from '../model'
import { lines,task } from '../a1/support'

// L’adjectif est fourni au masculin. Les gestes expliquent le choix du mot,
// le sujet ou le destinataire détermine sa terminaison.
const equipe=lines(`
Elle laisse son siège au visiteur./La secrétaire/gentil/f/avec le visiteur
Paul tremble avant son premier appel./Le stagiaire/nerveux/m/au téléphone
Elles parlent avec tout le monde./Les apprenties/sociable/fp/pendant la pause
Ils préfèrent écrire leurs questions./Les nouveaux collègues/timide/mp/en réunion
Elle prépare encore un dossier après sa tournée./Notre cheffe/travailleur/f/même le soir
Il reçoit le poste de ses rêves./Le candidat/content/m/de son nouveau poste
Elles laissent les autres faire le travail./Les vendeuses/paresseux/fp/ce matin
Il prépare du café pour ses collègues./Mon chef/gentil/m/avec son équipe
Elle vérifie trois fois son dossier avant de parler./Ma collègue/nerveux/f/avant la discussion
Ils invitent les nouveaux à leur table./Les employés/sociable/mp/au repas
Léa parle très doucement devant le directeur./Léa/timide/f/devant le directeur
Ils préparent le déménagement du bureau toute la journée./Les ouvriers/travailleur/mp/pendant le déménagement
Le projet de la secrétaire est accepté./La secrétaire/content/f/du résultat
Il évite de ranger les dossiers./Le stagiaire/paresseux/m/cet après-midi
Elles offrent des fleurs à la nouvelle collègue./Les formatrices/gentil/fp/avec la nouvelle collègue
Ils passent un test demain./Les apprentis/nerveux/mp/avant le test
Elle souhaite la bienvenue à chaque client./La réceptionniste/sociable/f/à l’accueil
Ils hésitent à se présenter au groupe./Les candidats/timide/mp/pendant le tour de table
Les deux sœurs terminent toutes les commandes./Les deux sœurs/travailleur/fp/au magasin
Marc et Ali vont recevoir une prime./Les collègues/content/mp/de la bonne nouvelle
Elle ne veut jamais aider au rangement./Mon amie/paresseux/f/au bureau
Les agents aident une dame à trouver son chemin./Les agents/gentil/mp/avec cette dame
Les stagiaires vont parler au micro./Léa et Ana/nerveux/fp/avant leur présentation
Il adore les discussions entre collègues./Notre directeur/sociable/m/à la pause-café
Elle reste seule pendant la pause./La nouvelle employée/timide/f/avec les autres
Il prépare trois commandes en une heure./Le magasinier/travailleur/m/au dépôt
Elles ont choisi leurs vacances./Les secrétaires/content/fp/des dates proposées
Ils laissent tout le ménage aux autres./Les employés/paresseux/mp/à la fermeture
Elle partage sa table avec le nouveau stagiaire./La dessinatrice/gentil/f/avec son voisin
La réunion commence dans une minute./Le chef/nerveux/m/avant la réunion
Les infirmières aiment discuter avec les patients./Les infirmières/sociable/fp/avec les patients
Le stagiaire n’ose pas demander son chemin./Le jeune homme/timide/m/le premier jour
Elle prépare ses cours chaque soir./La formatrice/travailleur/f/pendant la semaine
Les collègues reçoivent un nouvel écran./Les deux employés/content/mp/du nouvel écran
Elle remplace une amie malade./La collègue/gentil/f/avec son amie
Les apprenties aident le chauffeur à décharger./Les apprenties/gentil/fp/avec le chauffeur
Les deux techniciennes attendent un client difficile./Les techniciennes/nerveux/fp/au téléphone
Le chauffeur parle aux habitants du quartier./Le chauffeur/sociable/m/pendant sa tournée
Les vendeuses préfèrent la caisse aux présentations./Les vendeuses/timide/fp/devant un groupe
Ils terminent ensemble le nouveau tableau./Les assistants/travailleur/mp/au service des ventes
Elle reçoit une réponse positive./La candidate/content/f/de son entretien
L’employé regarde des vidéos au lieu de ranger./L’employé/paresseux/m/pendant le service
Hugo et Paul apportent le repas au gardien./Mes camarades/gentil/mp/avec le gardien
Le technicien cherche son badge depuis dix minutes./Le technicien/nerveux/m/à l’entrée
Les nouvelles employées organisent une sortie./Mes voisines de bureau/sociable/fp/avec leurs collègues
Elle rougit avant de lire son rapport./Ma responsable/timide/f/devant la classe
Il reste concentré pendant la formation./L’apprenti/travailleur/m/en formation
Les deux peintres terminent la façade./Sara et Nora/content/fp/de leur travail
Ils se disputent pour éviter le rangement./Mes collègues/paresseux/mp/à la fin du cours
Les voisins de bureau se passent les documents./Mes deux voisins/gentil/mp/avec moi
`)

const voisins=lines(`
Un voisin arrive dans l’ascenseur./à votre voisine/poli/f/et dis bonjour
Le facteur cherche le numéro de rue./à votre voisin/patient/m/avec le facteur
La porte claque à cause du vent./à votre voisine/calme/f/dans le hall
Une locataire porte de gros sacs./à votre voisin/gentil/m/et ouvre la porte
Des enfants jouent dans la cour./à votre voisine/patient/f/avec les enfants
Votre voisin est parfois impoli./à votre voisin/poli/m/quand tu réponds
Les voisins se préparent pour une fête./à votre amie/joyeux/f/à la fête
Le gardien explique le nouveau règlement./à votre voisin/attentif/m/aux explications
Le bébé dort. Il faut du silence./à votre amie/discret/f/dans l’escalier
Le voisin se plaint du bruit./à votre ami/calme/m/pendant la discussion
Le lave-linge est encore occupé./à votre voisine/patient/f/à la laverie
Un monsieur hésite devant le digicode./à votre ami/gentil/m/avec ce monsieur
La voisine prête un seau à votre sœur./à votre sœur/poli/f/avec elle
La régie annonce un retard./à votre frère/patient/m/avec la régie
Un voisin a l’air triste./à votre voisine/gentil/f/et propose ton aide
Des amis arrivent pour le repas./à votre voisin/souriant/m/à leur arrivée
L’assemblée va commencer./à votre amie/attentif/f/aux questions des voisins
Votre voisin rentre à minuit./à votre voisin/discret/m/près des chambres
La boîte aux lettres est bloquée./à votre voisine/calme/f/et appelle le gardien
Une famille emménage ce matin./à votre ami/poli/m/avec les nouveaux voisins
Les enfants du premier étage apprennent le français./à votre sœur/patient/f/quand ils cherchent leurs mots
Le concierge est en colère./à votre frère/calme/m/et écoute sa demande
Un gardien triste apporte le courrier./à votre amie/souriant/f/avec le gardien
La voisine ne connaît personne ici./à votre voisin/gentil/m/et invite la voisine
La voisine et votre fille se serrent la main./à votre fille/poli/f/et salue cette dame
Le concierge montre le tri des déchets./à votre fils/attentif/m/à ses gestes
La voisine travaille cette nuit./à votre sœur/discret/f/pendant sa sieste
Votre frère attend devant la laverie./à votre frère/patient/m/dans la file
La fête du quartier commence./à votre amie/joyeux/f/avec tes amis
Un visiteur a oublié ses clés./à votre voisin/gentil/m/et prête ton téléphone
Une dispute commence sur le balcon./à votre voisine/calme/f/et parle doucement
Le gardien prête son balai à votre ami./à votre ami/poli/m/et remercie le gardien
Le règlement de la laverie change./à votre amie/attentif/f/aux nouvelles heures
Votre voisin est très impatient./à votre voisin/patient/m/avant la réunion
Un nouveau voisin veut se présenter./à votre fille/souriant/f/avec le nouveau voisin
Les habitants dorment tôt./à votre fils/discret/m/au retour du cinéma
La voisine demande un chiffon./à votre sœur/gentil/f/et apporte un chiffon
La fête se termine tard./à votre frère/calme/m/en quittant la salle
Votre voisine écrit à la concierge./à votre voisine/poli/f/dans ton message
Le propriétaire explique le chauffage./à votre ami/attentif/m/pendant la visite
Le colis de votre amie arrive demain./à votre amie/patient/f/encore une journée
Les voisins organisent un bal./à votre fils/joyeux/m/pendant la danse
La voisine se repose après son travail./à votre fille/discret/f/devant sa porte
Votre frère va à la régie./à votre frère/poli/m/au rendez-vous
Un meuble bloque le passage./à votre sœur/calme/f/et cherche un autre chemin
Un voisin marche avec des béquilles./à votre ami/gentil/m/et propose de porter les sacs
La gardienne explique le recyclage./à votre voisine/attentif/f/aux couleurs des bacs
Le camion de déménagement est en retard./à votre voisin/patient/m/avec les déménageurs
Votre amie ouvre la porte à une cliente./à votre amie/souriant/f/quand tu ouvres
Le voisin apprend à utiliser la machine./à votre fils/patient/m/avec ton voisin
`)

const feminins:Record<string,string>={
  gentil:'gentille',nerveux:'nerveuse',travailleur:'travailleuse',content:'contente',
  paresseux:'paresseuse',poli:'polie',patient:'patiente',joyeux:'joyeuse',
  attentif:'attentive',discret:'discrète',souriant:'souriante',
}
function accorder(unit:string,items:string[]){
  const conseil=unit==='qualites'
  return makeBank(unit,conseil?'Après sois, accordez la qualité avec la personne à qui vous parlez. Sois poli ! Sois polie !':
    'Avec être, accordez la qualité avec le sujet. Il est gentil. Elles sont gentilles.',
    conseil?'Donnez un conseil avec « Sois ». Tutoyez la personne indiquée.':'Présentez la personne ou le groupe au travail.',items.map(row=>{
      const [contexte,sujet,base,genre,fin]=row.split('/')
      const femme=genre.startsWith('f'),pluriel=genre.endsWith('p')
      const feminin=feminins[base] ?? base
      const forme=femme?feminin:base
      const accord=forme+(pluriel && !forme.endsWith('x')?'s':'')
      const verbe=conseil?'Sois':pluriel?'sont':'est'
      const erreur=conseil?'Soyez':pluriel?'est':'sont'
      const autre=femme?base:feminin
      const variante=feminin===base ? (pluriel?base:base+'s'):autre+(pluriel && !autre.endsWith('x')?'s':'')
      const source=sujet+' • '+base+' '+fin
      return task((conseil?'':sujet+' ')+'['+verbe+' '+accord+'] '+fin+(conseil?' !':'.'),
        [verbe+' '+variante,erreur+' '+accord],source,conseil?'Donnez un conseil. Commencez par « Sois ».':'Accordez être et la qualité avec le sujet.',
        contexte+' '+source+'. '+(conseil?'Quel conseil donnez-vous ?':'Comment décrire cette personne ou ce groupe ?'),
        conseil?'Conseil '+sujet+' • '+base:base,
        (femme?'Féminin':'Masculin')+(pluriel?' pluriel. ':' singulier. ')+(feminin===base?'Même forme aux deux genres. ':femme?'Au féminin, « '+feminin+' ». ':'')+
        (pluriel && forme.endsWith('x')?'Le x reste au pluriel.':pluriel?'On ajoute un s.':conseil?'On dit « Sois » à une seule personne.':'Une personne → est.'))
    }),2)
}
export const collegues=accorder('a1-l09',equipe)
export const attitudes=[collegues,accorder('qualites',voisins)]
