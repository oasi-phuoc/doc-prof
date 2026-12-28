import { cap, lines, series, task, vowel } from '../a1/support'

// Une action qui cesse, une action qui n'a jamais lieu ou un refus ponctuel.
// Le mot de départ est lui aussi affiché dans les questions à trou.
const bakery = lines(`
Je porte encore le tablier bleu|Tu goûtes parfois la pâte|Il travaille ce lundi|Nous préparons encore les commandes|Vous ouvrez parfois le dimanche
Je prends le bus ce matin|On vend encore cette brioche|Les clients paient parfois en euros|Elle coupe le pain aujourd’hui|Je commence encore à quatre heures
Nous jetons parfois les invendus|Le chef signe le contrat ce soir|Tu utilises encore la balance|Il confond parfois le sel et le sucre|Je ferme la boutique samedi
Les apprentis livrent encore les hôtels|On oublie parfois les étiquettes|Vous rangez la farine maintenant|Je nettoie encore les plaques|Elle arrive parfois en retard
Nous acceptons ce paiement|Le four chauffe encore la salle|Tu remplaces parfois le responsable|Je décore ce gâteau|Ils servent encore le café
La patronne appelle parfois le soir|Il pétrit la pâte à la main|On commande encore du beurre ici|Je mélange parfois les tailles|Tu participes au marché demain
Vous gardez encore les tickets|Nous cassons parfois les œufs|Le magasin ouvre à midi|Elle emballe encore les biscuits|On change parfois les prix
Je livre ce client|Il attend encore son salaire|Elles manquent parfois le cours|Nous remplissons cette fiche|Tu portes encore les sacs
Il brûle parfois les croissants|La formatrice vient mardi|Je cherche encore ma blouse|Les vendeurs offrent parfois le dessert|Vous vérifiez le stock ce soir
Nous fabriquons encore ce pain|Je touche parfois la caisse|Le livreur revient à dix heures|Elle apprend encore le métier|On sert parfois les voisins
`)
const beginning = lines(`
Je cherche encore un stage|Tu voyages parfois pour le travail|Nous acceptons ce poste|Il suit encore le cours du soir|Vous travaillez parfois de nuit
Le bureau recrute ce mois-ci|On attend encore votre réponse|Elle envoie parfois son CV par courrier|Je connais cette entreprise|Nous habitons encore près du dépôt
Ils consultent parfois le journal|Tu commences demain|Vous proposez encore ce contrat|Le patron reçoit parfois les candidats|Je viens à cet entretien
Ma sœur travaille encore à mi-temps|Nous répondons parfois en allemand|Il conduit cette machine|Je prépare encore mon dossier|On demande parfois le permis
Tu signes ce document|Elles offrent encore une formation|Le recruteur téléphone parfois le samedi|Vous gardez ce créneau|Nous avons encore besoin du plan
Je travaille parfois à domicile|La place convient à mon profil|Tu prends encore le train|Il parle parfois aux clients|Nous envoyons la lettre ce soir
On cherche encore du personnel|Vous faites parfois des remplacements|Elle présente son projet ce matin|Je dépends encore de cet horaire|Ils organisent parfois des visites
Le directeur part vendredi|Nous utilisons encore ce site|Tu lis parfois les petites annonces|Je comprends cette condition|Les collègues restent encore après le service
On engage parfois des débutants|Vous participez à la séance|Elle porte encore cet uniforme|Nous changeons parfois de bureau|Il confirme le rendez-vous
Je reçois encore les offres|Les employés mangent parfois sur place|Tu connais le salaire|Vous attendez encore le certificat|Je refuse parfois une mission
`)
function negative(unit: string, items: string[]) {
  return series(
    unit,
    'Pas • une action. Plus • c’est fini. Jamais • à aucun moment. Je ne travaille plus ici.',
    'Dites le contraire. Utilisez la négation qui convient.',
    items,
    (row) => {
      const word = row.includes(' encore ') ? 'plus' : row.includes(' parfois ') ? 'jamais' : 'pas'
      const parts = row.replace(/ (encore|parfois) /, ' ').split(' ')
      const who = parts.splice(0, /^(Les|Le|La|Ma) /.test(row) ? 2 : 1).join(' ')
      const verb = parts.shift()!
      const start = who === 'Je' && vowel(verb) ? 'J’' : who + ' '
      const rest = parts.join(' ').replace(/^(un |une |du |des )/, 'de ')
      const source = start + row.slice(who.length + 1) + '.'
      const ne = vowel(verb) ? 'n’' : 'ne '
      const hint = word === 'plus' ? 'C’est fini' : word === 'jamais' ? 'Aucune fois' : 'Non, cette fois'
      const choices = ['pas', 'plus', 'jamais'].filter((w) => w !== word)
      return task(
        who + ' ' + ne + verb + ' [' + word + '] ' + rest + '.',
        choices,
        source,
        'Dites le contraire. ' + hint + '.',
        source + ' ' + hint + '. Que réponds-tu ?',
        hint,
        word === 'plus'
          ? 'L’action a cessé. Utilisez ne … plus.'
          : word === 'jamais'
            ? 'Cela n’arrive à aucun moment. Utilisez ne … jamais.'
            : 'Vous refusez ou vous corrigez ce fait. Utilisez ne … pas.',
      )
    },
  )
}
// Cause avec un nom ou une phrase complète.
const cv = lines(`
Le CV revient/l’adresse est fausse|Je réécris la lettre/des erreurs|On reporte l’envoi/le site est fermé|La pièce manque/du filtre de sécurité|Je réduis la photo/elle est trop lourde
Le message arrive tard/de la panne|Il vérifie son numéro/un chiffre manque|L’envoi échoue/du réseau|Nous appelons le secrétariat/la page reste vide|Tu imprimes le dossier/du problème de connexion
Le recruteur rappelle/il manque une date|Je change de photo/du fond sombre|Mon amie relit le texte/je doute de la formule|Le document est illisible/des taches|Elle joint son diplôme/le poste exige une formation
Je change le format/du logiciel|Tu modifies le titre/le métier a changé|Mon frère perd ses fichiers/du virus|Nous refaisons le CV/il est trop long|La réponse tarde/des vacances
Vous traduisez la lettre/le patron parle italien|Je renonce à la vidéo/du bruit|Le portail bloque/le mot de passe est faux|Je recommence la saisie/de la coupure|Elle ajoute une ligne/elle a fini son stage
On lit mal le texte/de la taille des lettres|Il utilise son téléphone/son ordinateur est cassé|Tu remplaces le scan/des ombres|Nous corrigeons le nom/il manque un accent|Le bureau refuse le dossier/du délai dépassé
Je demande une copie/mon certificat est perdu|La date est cachée/du dessin|Le candidat signe à nouveau/la signature est trop claire|On change de poste/de la souris cassée|Vous envoyez un rappel/la réponse est en retard
Le courriel est bloqué/du lien suspect|La conseillère simplifie le texte/les phrases sont longues|Je ferme la page/des publicités|Tu joins deux lettres/on demande des références|La demande reste en attente/du formulaire incomplet
Il choisit la poste/le guichet est loin|Je refais le fichier/de la mauvaise version|Le patron hésite/le salaire manque|Les lignes bougent/de la police choisie|Je vérifie mes courriels/la réponse arrive aujourd’hui
Nous cherchons une imprimante/du manque de papier|Elle retire le permis/il est périmé|Le CV reste chez moi/de la grève|Je masque mon adresse/le profil est public|On repousse la candidature/de la maladie
`)
const reception = lines(`
Je postule ici/le contact me plaît|Le rendez-vous change/du chantier|Elle parle anglais/les visiteurs viennent de Londres|Nous arrivons tard/du trafic|Je propose mes services/je connais le quartier
La porte reste fermée/de la neige|Tu prends le bus/le parking est plein|Le visiteur attend/du contrôle|On ouvre un guichet/la file est longue|Elle téléphone/de son retard
Il cherche un temps partiel/il étudie le soir|La séance est annulée/de la panne de courant|Je montre mon badge/le gardien le demande|Les candidats attendent/de la réunion|Vous changez de salle/un groupe arrive
Je rate le train/du réveil en panne|Le chef sourit/ma réponse est claire|Le test commence tard/des problèmes techniques|Elle demande un plan/le bâtiment est grand|Tu manques le début/des escaliers fermés
Nous prenons des notes/le poste est nouveau|Il refuse cet horaire/du manque de bus le soir|Je pose une question/la consigne est difficile|On reporte le stage/de la fermeture du site|Tu vérifies la liste/un nom manque
La ligne est occupée/des appels nombreux|Je propose un autre jour/mon enfant est malade|Le candidat repart/de la longue attente|La cheffe précise le salaire/je le demande|Le service ralentit/du changement de caisse
On cherche une chaise/une dame veut s’asseoir|Je perds du temps/des travaux en ville|Le responsable rappelle/il souhaite me voir|Elle quitte la salle/du bruit du couloir|Je prends un stylo/je dois signer
La réception ferme tôt/de la fête locale|Il demande une formation/le programme est nouveau|Tu repousses le départ/de la pluie|Je choisis ce poste/les horaires me conviennent|Nous changeons de route/de la course en ville
Elle accepte la mission/elle aime aider|Le chef appelle un collègue/du manque de personnel|Je travaille le samedi/je suis libre ce jour-là|La date est fausse/de mon erreur|Les clients reviennent/le bureau ouvre enfin
Il parle lentement/de ma difficulté à comprendre|Vous notez mon numéro/le directeur est absent|Je cherche un autre emploi/du trajet trop long|On prépare du café/le jury arrive|La visite est courte/du retard du car
`)
function cause(unit: string, items: string[]) {
  return series(
    unit,
    'Parce que introduit une phrase. À cause de introduit un nom. Je suis en retard à cause du bus.',
    'Expliquez la raison.',
    items,
    (row, i) => {
      const [fact, why] = row.split('/')
      const phrase = i % 2 === 0
      const [article, ...name] = why.split(' ')
      const link = phrase ? (vowel(why) ? 'parce qu’' : 'parce que') : 'à cause ' + article
      const rest = phrase ? why : name.join(' ')
      const noun = article === 'du' ? 'le ' + rest : article === 'des' ? 'les ' + rest : rest
      const source = fact + '. Raison • ' + (phrase ? why : noun) + '.'
      return task(
        fact + ' [' + link + ']' + (link.endsWith('’') ? '' : ' ') + rest + '.',
        [phrase ? 'à cause de' : 'parce que', 'malgré que'],
        source,
        'Reliez les deux idées avec parce que ou à cause de.',
        fact + '. ' + (phrase ? cap(why) : cap(noun)) + '. Pourquoi ?',
        undefined,
        phrase
          ? 'La raison contient un verbe. Écrivez « ' + link + ' ».'
          : 'La raison est un nom. Utilisez « ' + link + ' ».',
      )
    },
  )
}
export const work = [
  negative('boulangerieA2', bakery),
  negative('a2-l21', beginning),
  cause('candidatureA2', cv),
  cause('a2-l22', reception),
]
