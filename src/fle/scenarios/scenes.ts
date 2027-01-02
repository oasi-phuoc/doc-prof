import { greetingGames } from './salutations'
import { suites } from './ecoutes'
import { apresEcoute } from './suite'
import { contextes } from './contextes'
import { identite } from './identite'
import { chapter } from '../dossier/parcours'
import { lessonB1 } from '../b1/programme'

type Question = [question:string, answer:string]
export type Scene = [
  titre:string, texte:string, suite:string,
  reperer:Question, comprendre:Question, deduire:Question,
  consigne:string, modele:string, precision:string, complement:string,
]

// La consigne et les questions des cartes suivent la fiche, y compris en mode renforcé.
export function production(scene:Scene, advanced = false) {
  const [title,text,more,q1,q2,q3,task,model,extra,example] = scene
  return {
    title, content: advanced ? text+'\n'+more : text,
    questions: advanced ? [q1,q2,q3] : [q1,q2],
    task, model, extra, example,
  }
}

// Une pièce personnelle, un justificatif ou un médicament ne se donne pas.
// L’annonce des anciennes activités utilise un objet choisi pour cet usage.
const dons:Record<keyof typeof contextes,string> = {
  nationalites:'un atlas', metiers:'une blouse de travail', 'a1-l02':'un cadre photo',
  etatCivil:'un album de mariage neuf', parente:'un album photo vide',
  descriptionLieu:'une lampe de bureau', caractere:'un livre de contes', portrait:'une écharpe rouge',
  mois:'un calendrier en bois', dateInvitation:'un jeu de société', saisons:'un arrosoir', heureInvitation:'un réveil',
  'a1-l03':'une guirlande', buffet:'un saladier', monCorps:'un tapis de sport', monVisage:'un miroir de poche',
  adresse:'une boîte aux lettres', logements:'une lampe de salon', 'a1-l04':'une chaise pliante',
  'a1-l05':'un mètre pliant', reparateurs:'une boîte à outils', pannes:'une lampe de poche',
  'a1-l06':'un porte-clés', qualites:'un panier de courses', voisinage:'un jeu de cartes', animaux:'une laisse',
  vieClasse:'un dictionnaire', 'a1-l07':'un cartable', campus:'une calculatrice', materiel:'une trousse',
  devoirs:'un cahier neuf', inscription:'un classeur', tempsJournee:'une horloge', rituels:'un réveil',
  'a1-l08':'un peignoir', troisRepas:'un plateau', quotidien:'un cabas', outilsBureau:'une agrafeuse',
  'a1-l09':'une sacoche', entreprise:'un porte-documents', 'a1-l10':'une ceinture', cadeaux:'un jeu de construction',
  couleurs:'un pull bleu', accessoires:'un foulard', matieres:'un coupon de coton', tenue:'un pantalon noir',
  'a1-l11':'une carafe', boissons:'une gourde', marche:'un panier', 'a1-l12':'un sac à pain',
  viennoiseries:'une corbeille à pain', patisseries:'un moule à gâteau', recette:'un verre doseur',
  'a1-l13':'un livre sur le corps humain', consultation:'une pochette à documents', symptomes:'un thermomètre neuf',
  soignants:'une blouse blanche', centres:'un guide de la ville', 'a1-l14':'une armoire à pharmacie vide',
  medicaments:'un pilulier neuf', soins:'une trousse de toilette', blessures:'une paire de béquilles', garde:'un téléphone',
  'a1-l15':'un guide de la ville', itineraire:'une boussole', lieuxVille:'un livre sur le quartier',
  'a1-l16':'un sac de voyage', billets:'un portefeuille', voiture:'un siège pour enfant', autocar:'un coussin de voyage',
  'a1-l17':'une petite valise', bagages:'un sac de voyage', formalites:'une pochette de voyage',
  'a1-l18':'un guide des hôtels de Suisse', pension:'une cafetière', chambre:'une lampe de chevet',
  paysages:'une paire de jumelles', meteo:'un parapluie', 'a1-l19':'une raquette', 'a1-l20':'un appareil photo',
  musees:'un livre sur la peinture', lieuxCulturels:'un guide des musées', artistes:'une boîte de peinture',
  'a2-l01':'un clavier', achatA2:'un pantalon neuf', paiementA2:'un porte-monnaie', livraisonA2:'un chariot pliant',
  savA2:'un chargeur de téléphone', autoA2:'un grattoir à glace', 'a2-l02':'une valise à roulettes',
  locationAutoA2:'un porte-vélos', 'a2-l03':'une étagère', visiteA2:'un rideau', demenagementA2:'un grand carton',
  'a2-l04':'un classeur', sejourA2:'une pochette à documents', banqueA2:'une tirelire', forfaitA2:'un téléphone',
  reportageA2:'un micro', 'a2-l05':'un livre sur les musées', piqueNiqueA2:'une couverture', 'a2-l06':'un jeu de cartes',
  salsaA2:'une paire de chaussures de danse', 'a2-l07':'un dictionnaire', preparatifsA2:'une guirlande',
  'a2-l08':'une table pliante', venteLivresA2:'une caisse de livres', 'a2-l09':'un cartable', collecteA2:'un manteau',
  'a2-l10':'un livre de recettes', menuVegetarienA2:'un panier à légumes', 'a2-l11':'un tablier',
  poterieA2:'un tour de potier', 'a2-l12':'une boîte de pinceaux', saladeA2:'un saladier', 'a2-l13':'un guide touristique',
  sentierA2:'une paire de bâtons de marche', 'a2-l14':'une tente', gardeA2:'une trousse de secours vide',
  'a2-l15':'une trousse de toilette', parcoursSanteA2:'un chronomètre', 'a2-l16':'un sac de sport',
  coursesA2:'un panier', 'a2-l17':'une balance de cuisine', loyersA2:'une calculatrice', 'a2-l18':'un réveil',
  pauseA2:'une cafetière', 'a2-l19':'un casque audio', orientationA2:'un guide des métiers', 'a2-l20':'une lampe de bureau',
  boulangerieA2:'un moule à pain', 'a2-l21':'une sacoche', candidatureA2:'une imprimante', 'a2-l22':'une veste',
  creationA2:'un chevalet', 'a2-l23':'une calculatrice', depotA2:'un gilet de sécurité', 'a2-l24':'un tableau blanc',
  'fle-b1-l01':'un album photo vide', 'fle-b1-l02':'un classeur', 'fle-b1-l03':'un sac à dos',
  'fle-b1-l04':'un livre sur les châteaux', 'fle-b1-l05':'un grille-pain', 'fle-b1-l06':'une veste de costume',
  'fle-b1-l07':'un aspirateur', 'fle-b1-l08':'un tableau blanc', 'fle-b1-l09':'une canne de marche',
  'fle-b1-l10':'un tapis de sport', 'fle-b1-l11':'un livre de cuisine', 'fle-b1-l12':'une lampe à piles',
  'fle-b1-l13':'un appareil photo', 'fle-b1-l14':'une pince à déchets', 'fle-b1-l15':'un panier de vélo',
}

export const sceneCount = 20
export function scenarios(unit:string):Scene[] {
  if (unit === 'salutations') return greetingGames.map(game=>game.scene)
  if (unit === 'identite') return identite
  const context = contextes[unit as keyof typeof contextes]
  if (!context) return []
  const [lieu,projet,objet,incident,solution] = context
  const don = dons[unit as keyof typeof contextes]
  const lesson = chapter(unit)
  const b1 = lessonB1(unit)
  const capital = (word:string) => word.charAt(0).toUpperCase()+word.slice(1)
  const exchange = lesson?.phrases ?? b1!.expressions
  const [q,a] = exchange[0]
  const [q2,a2] = exchange[1]
  const phrase = b1 ? '« '+q+' » signifie « '+a+' ».' : q+' — '+a
  const tip = b1 ? '« '+q2+' » signifie « '+a2+' ».' : q2+' — '+a2
  const title = lesson?.title ?? b1!.title
  const story = lesson?.situation ?? b1!.document
  const example = lesson?.example ?? b1!.points[0][4]
  const goal:Question = ['Quel est le but de cette démarche ?',capital(projet)+'.']
  const where:Question = ['Où se passe la scène ?',capital(lieu)+'.']
  const issue:Question = ['Quel est le problème ?',incident]
  const answer:Question = ['Quelle solution est proposée ?',capital(solution)+'.']
  const what:Question = ['Quel objet est mentionné ?',capital(objet)+'.']
  const scenes:Scene[] = [
    ['Une demande d’aide', 'Bonjour, je suis Olena. Je voudrais '+projet+'. '+incident+' Tu peux m’aider ?',
      'Je suis '+lieu+' jusqu’à midi. Après, je pars travailler et je ne peux plus répondre.',
      ['Qui demande de l’aide ?','Olena.'],issue,['Pourquoi faut-il répondre avant midi ?','Olena part travailler à midi.'],
      'Écrivez à Olena. Montrez que vous avez compris son problème et proposez une solution.',
      'Bonjour Olena. Tu veux '+projet+'. Tu peux '+solution+'.',
      'Proposez un moment et un lieu pour vous retrouver.','Je te rejoins '+lieu+' à 11 h.'],
    ['Un objet retrouvé','Trouvé '+lieu+' : '+objet+'. Demandez Idris à la réception. Indiquez le jour de la perte.',
      'Sans réponse avant vendredi, Idris déposera les objets au bureau communal. La réception ferme à 16 h.',
      what,['Qui garde les objets ?','Idris.'],['Où chercher cet objet la semaine prochaine ?','Au bureau communal.'],
      'Tu as perdu cet objet. Réponds à l’annonce. Précise le lieu et le jour de la perte.',
      'Bonjour Idris, j’ai perdu '+objet+' lundi '+lieu+'. Est-ce que je peux passer ?',
      'Explique pourquoi tu souhaites venir jeudi.','Je viendrai jeudi à 15 h, avant le transfert au bureau communal.'],
    ['Un changement de programme','SMS de Noé. Je suis '+lieu+'. '+incident+' Je vais '+solution+'. Ne m’attends pas devant la porte.',
      'Mon téléphone est presque déchargé. Si tu ne peux pas me joindre, retrouve-moi à la sortie principale à 18 h.',
      where,answer,['Où faut-il aller si Noé ne répond pas ?','À la sortie principale à 18 h.'],
      'Préviens une personne qui attend Noé. Explique le changement et dis où il se trouve.',
      'Noé est '+lieu+'. Il va '+solution+'. Il ne faut pas attendre à la porte.',
      'Indique une solution si son téléphone ne fonctionne plus.','Sans nouvelles, rendez-vous à la sortie principale à 18 h.'],
    ['La permanence du quartier','Besoin de conseils pour '+projet+' ? Une bénévole vous reçoit mardi. Sans rendez-vous le matin. Sur inscription après 14 h.',
      'Pour un entretien avec un interprète, inscrivez-vous au moins deux jours avant la visite, même le matin.',
      goal,['Quand peut-on venir librement ?','Mardi matin.'],['Peut-on demander un interprète le lundi pour le lendemain ?','Non, il faut deux jours de délai.'],
      'Demande par écrit un entretien l’après-midi. Indique le jour et le but de ta visite.',
      'Bonjour, je voudrais '+projet+'. Puis-je venir mardi à 15 h pour un conseil ?',
      'Précise si tu souhaites un interprète et dans quelle langue.','Je souhaite aussi un interprète en ukrainien.'],
    ['Une petite annonce','Je déménage et je donne '+don+' en bon état. Vous pouvez venir samedi à la maison de quartier. Je ne fais pas d’envoi. Samira.',
      'Je serai dans le hall de 9 h à midi. Écrivez-moi avant de venir pour réserver l’objet.',
      ['Que donne Samira ?',capital(don)+'.'],['Quel jour faut-il venir ?','Samedi.'],['Pourquoi faut-il se déplacer ?','Samira ne fait pas d’envoi.'],
      'Écris à Samira pour réserver l’objet. Propose une heure pour le retrait.',
      'Bonjour Samira, je cherche '+don+'. Je peux venir samedi à 10 h. Est-ce possible ?',
      'Confirme le lieu et précise comment tu viendras.','Je viendrai en bus à la maison de quartier.'],
    ['Un message à traduire','Mila écrit à son voisin. « Je dois '+projet+'. '+incident+' Peux-tu téléphoner avec moi ? »',
      'Mila comprend bien le français écrit. Au téléphone, elle demande souvent de répéter car les gens parlent vite.',
      ['Qui reçoit la demande ?','Le voisin de Mila.'],goal,['Pourquoi Mila demande-t-elle de l’aide au téléphone ?','Les gens parlent trop vite pour elle.'],
      'Vous aidez Mila. Préparez une note pour son appel avec sa demande et une question.',
      'Bonjour, je souhaite '+projet+'. '+incident+' Est-ce que je peux '+solution+' ?',
      'Demandez une réponse écrite en expliquant pourquoi.','Pouvez-vous aussi écrire votre réponse ? Je comprends mieux à la lecture.'],
    ['Un rendez-vous à deux','Invitation pour vendredi. Rendez-vous '+lieu+' à 9 h pour '+projet+'. Apporte '+objet+'.',
      'En cas de retard, laisse un message à Daria. Elle partira à 9 h 10 et entrera par la porte latérale.',
      where,what,['Que faire si on arrive à 9 h 15 ?','Prévenir Daria et la retrouver à l’intérieur.'],
      'Annonce à Daria que tu auras quinze minutes de retard. Confirme ce que tu apportes.',
      'Salut Daria, je viens à 9 h 15. J’apporte '+objet+'. Merci de ne pas m’attendre.',
      'Précise par quelle porte tu vas entrer et demande où la retrouver.','Je prendrai la porte latérale. Où seras-tu ?'],
    ['Le cahier de liaison','Lundi, note de Zoé. '+incident+'\nMardi, réponse de Léo. « On pourrait '+solution+'. Je peux venir avec toi. »',
      'Mercredi, Zoé confirme la proposition. Elle veut prévenir elle-même la personne responsable pour éviter deux appels.',
      issue,answer,['Qui doit prendre contact avec la personne responsable ?','Zoé.'],
      'Continue le cahier de liaison. Tu es Zoé. Remercie Léo et accepte son idée.',
      'Merci Léo ! Je suis d’accord pour '+solution+'. Viens avec moi, s’il te plaît.',
      'Répartis les tâches pour éviter un double appel.','Je téléphone à la personne responsable. Tu peux préparer nos questions.'],
    ['Une visite de groupe','Le groupe se retrouve '+lieu+'. Le guide montre '+objet+'. Chacun prépare une question sur le thème « '+title+' ».',
      'Une personne prend des notes pour les absents. Il est interdit de filmer, mais le guide accepte de répondre par écrit.',
      where,what,['Comment garder une trace sans filmer ?','Prendre des notes ou demander une réponse écrite.'],
      'Rédige un court compte rendu pour les absents. Décris le lieu et ce que le guide a montré.',
      'Nous étions '+lieu+'. Le guide nous a montré '+objet+'. Nous avons parlé du thème « '+title+' ».',
      'Ajoute une question pour le guide et demande une réponse écrite.','Dans quels cas peut-on '+solution+' ? Pouvez-vous nous écrire ?'],
    ['Un échange de services','Je propose une heure de conversation en français. En échange, je cherche une personne pour m’aider à '+projet+'. Rui.',
      'Je suis libre après mon service, à 17 h, sauf le vendredi. Je préfère un premier échange dans un lieu public.',
      ['Que propose Rui ?','Une heure de conversation en français.'],goal,['Une rencontre vendredi à 18 h est-elle possible ?','Non, Rui n’est pas libre le vendredi.'],
      'Répondez à Rui. Proposez votre aide et choisissez un lieu de rencontre.',
      'Salut Rui, je peux t’aider à '+projet+'. On se retrouve devant la bibliothèque ?',
      'Proposez un horaire adapté et dites ce que vous souhaitez travailler en français.','Jeudi à 18 h, je voudrais travailler les questions.'],
    ['Une erreur sur le site','Page d’aide. Pour '+projet+', cliquez sur le bouton vert. Un message confirme votre demande. Ne cliquez qu’une fois.',
      'Si le message ne vient pas, vérifiez votre courrier indésirable. Le service répond aux demandes déjà envoyées sous deux jours.',
      goal,['Combien de fois faut-il cliquer ?','Une seule fois.'],['Où chercher la confirmation avant de contacter le service ?','Dans le courrier indésirable.'],
      'Tu n’as reçu aucune confirmation. Écris au service pour expliquer ce que tu as fait.',
      'Bonjour, je veux '+projet+'. J’ai cliqué une fois sur le bouton vert. Je n’ai rien reçu.',
      'Décris ta vérification et demande la suite de la procédure.','J’ai vérifié mon courrier indésirable. Que dois-je faire maintenant ?'],
    ['Un conseil sur le forum','Question de Bilal. « '+incident+' Que faire ? »\nAna propose de demander conseil sur place. Jean préfère '+solution+'.',
      'Bilal veut éviter un déplacement inutile. Il décide de téléphoner avant de choisir entre les deux propositions.',
      issue,['Qui propose de demander conseil sur place ?','Ana.'],['Pourquoi Bilal veut-il appeler ?','Pour éviter un déplacement inutile.'],
      'Réponds sur le forum. Choisis un conseil et explique ton choix.',
      'Bonjour Bilal. Je préfère le conseil d’Ana. Sur place, tu peux montrer ce qui se passe.',
      'Rappelle aussi la proposition de Jean et pose une question à Bilal.','Jean propose une autre idée : '+solution+'. Quel conseil te convient ?'],
    ['Une question pour le journal','Le journal du quartier prépare un article sur le thème « '+title+' ». Il recherche une personne pour raconter une expérience. Voici le début du récit.\n'+story,
      'Le journal demande une autorisation écrite avant publication. Les lecteurs verront uniquement le prénom choisi par la personne.',
      ['Qui prépare l’article ?','Le journal du quartier.'],['Quelle forme de témoignage est demandée ?','Le récit d’une expérience.'],['Le journal peut-il publier le nom complet ?','Non, seul le prénom choisi sera publié.'],
      'Écrivez au journal et proposez de raconter une difficulté rencontrée dans ce domaine.',
      'Bonjour, je voudrais témoigner. Voici mon problème : '+incident+' Je pense '+solution+'.',
      'Précisez comment vous souhaitez signer et donnez votre accord pour la publication.','Vous pouvez publier mon récit sous le prénom de Lou.'],
    ['Le panneau des ateliers','Atelier « '+title+' ». Deux possibilités : lundi à 10 h pour observer ou jeudi à 16 h pour essayer. Une seule inscription par personne.',
      'Pour participer le jeudi, apportez '+objet+'. Tout est fourni le lundi. La priorité est donnée aux nouveaux participants.',
      ['Quand peut-on observer ?','Lundi à 10 h.'],['Quel jour peut-on essayer ?','Jeudi.'],['Quel atelier choisir si on ne peut rien apporter ?','Celui du lundi, car tout est fourni.'],
      'Écrivez votre choix à la personne qui anime l’atelier. Donnez le thème, le jour et votre objectif.',
      'Je choisis l’atelier « '+title+' » du jeudi. Je voudrais essayer à 16 h.',
      'Confirmez ce que vous apportez et précisez si vous avez déjà participé.','J’apporterai '+objet+'. C’est ma première participation.'],
    ['Une boîte à idées','Le centre cherche une idée pour mieux informer les visiteurs. Exemple de demande reçue : « Je voudrais '+projet+'. Qui peut m’aider ? »',
      'Le centre peut imprimer des affiches en couleur. Il ne peut pas acheter de nouveaux écrans. Les idées sont à déposer avant lundi.',
      goal,['Qui a besoin de renseignements ?','Les visiteurs.'],['Pourquoi proposer une affiche plutôt qu’un écran ?','Le centre peut imprimer des affiches et ne peut pas acheter d’écran.'],
      'Rédige un texte court pour orienter les visiteurs. Indique un lieu et une action.',
      'Vous souhaitez '+projet+' ? Rendez-vous '+lieu+'. Demandez conseil à l’accueil.',
      'Décris un dessin qui aiderait une personne qui lit peu.','Je propose un dessin avec une flèche vers la personne à contacter.'],
    ['Une réclamation','Bonjour, hier je suis passé '+lieu+' pour '+projet+'. J’ai attendu une heure. Personne ne m’a répondu. Carlos.',
      'Carlos avait réservé un créneau à 14 h. La réception a fermé à 14 h 30 sans prévenir les personnes qui attendaient.',
      where,['Combien de temps Carlos a-t-il attendu ?','Une heure.'],['Combien de temps après le début du rendez-vous la réception a-t-elle fermé ?','Trente minutes.'],
      'Tu travailles à l’accueil. Réponds à Carlos, rappelle sa demande et présente des excuses.',
      'Bonjour Carlos, vous souhaitez '+projet+'. Nous sommes désolés pour cette longue attente.',
      'Propose un nouveau rendez-vous avec une personne qui pourra le recevoir.','Demain à 10 h, notre collègue Alba pourra vous recevoir.'],
    ['La boîte à questions','À la fin de la rencontre « '+title+' », une question reste dans la boîte. Elle concerne cet échange.\n'+phrase,
      'Mariam doit préparer une réponse compréhensible pour tout le groupe. Elle peut donner un exemple ou montrer un objet.',
      ['Quel est le thème de la rencontre ?',title+'.'],['Où reste la question ?','Dans la boîte.'],['Qui doit préparer une explication ?','Mariam.'],
      'Préparez une carte pour le groupe. Recopiez l’information utile avec vos mots et demandez une précision.',
      'Je retiens cet échange : '+phrase+' Pouvez-vous donner un autre exemple ?',
      'Proposez une autre phrase à apprendre sur ce thème.','Voici aussi une phrase utile : « '+example+' »'],
    ['La relève','Note pour le groupe de l’après-midi. Nous devions '+projet+'. '+incident+' Il faut maintenant '+solution+'.',
      'L’équipe du matin a déjà prévenu la responsable. À la fin de la journée, laissez-lui une note avec le résultat.',
      issue,answer,['Pourquoi ne faut-il pas annoncer le problème une deuxième fois ?','La responsable est déjà prévenue.'],
      'Écris une note de fin de journée. Rappelle la difficulté et indique la solution retenue.',
      'Voici le bilan. '+incident+' Nous avons choisi cette solution : '+solution+'.',
      'Précise ce que la prochaine équipe doit vérifier.','Demain, merci de vérifier si nous pouvons enfin '+projet+'.'],
    ['Un enregistrement pour la classe','Podcast « '+title+' ». La classe prépare un épisode de deux minutes. Le premier extrait est prêt.\n'+tip,
      'La deuxième partie doit être un dialogue. Les deux personnes doivent se présenter sans donner leur adresse ni leur numéro.',
      ['Quel est le thème du podcast ?',title+'.'],['Quelle est la durée prévue ?','Deux minutes.'],['Quelles informations sont privées ?','L’adresse et le numéro de téléphone.'],
      'Écrivez le début de la deuxième partie. Faites parler deux personnes autour d’une demande.',
      '— Bonjour, je suis Kim. Je voudrais '+projet+'.\n— Moi, c’est Luca. Quelle est ta question ?',
      'Ajoutez une difficulté et une réponse possible.','— '+incident+'\n— Tu pourrais '+solution+'.'],
    ['Un bilan de fin de semaine','Carnet de bord de Léna. Mon objectif était de '+projet+'. Mon premier essai a été difficile. '+incident+' Puis j’ai trouvé une idée : '+solution+'.',
      'Léna souhaite partager son expérience avec une personne qui commence la semaine prochaine. Elle lui propose une rencontre de quinze minutes.',
      goal,issue,['À qui Léna souhaite-t-elle transmettre son expérience ?','À une personne qui commence la semaine prochaine.'],
      'Écris une carte de conseil pour la personne qui commence. Présente le problème et une piste de solution.',
      'Voici une difficulté possible : '+incident+' Dans ce cas, tu peux '+solution+'.',
      'Propose une rencontre et demande une confirmation.','On peut en parler lundi de 9 h à 9 h 15. Est-ce que cela te convient ?'],
  ]
  suites[unit as keyof typeof suites].forEach(([event,action],i)=>{
    scenes[i] = apresEcoute(i,event,action)
  })
  // Respecter les élisions dans les phrases construites avec un infinitif.
  return scenes.map(scene=>scene.map(value=>typeof value === 'string'
    ? value.replace(/\bde ([aeiouéèêîôœ])/g,'d’$1').replace(/\bque ([aeiouéèêîôœ])/g,'qu’$1') : value) as Scene)
}
