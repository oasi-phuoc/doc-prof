import { cap, lines, series, task, vowel } from '../a1/support'

// Nom commun aux deux phrases, puis information donnée à son sujet.
// Le signe + marque le sujet, le signe ~ le complément du verbe.
const books = lines(`
le roman+parle des Alpes|la BD~nous vendons à moitié prix|les cartes+montrent les sentiers|le guide~tu cherches partout|les albums+plaisent aux petits
la caisse~elle transporte seule|le vendeur+range les dictionnaires|la table~on déplace à midi|les livres+sentent le café|le journal~vous offrez aux clients
la cliente+paie en espèces|le manuel~je garde pour un voisin|les bénévoles+accueillent les familles|la revue~ils lisent dans le bus|la cloche+annonce la fermeture
le sac~tu remplis de contes|le livre de cuisine+contient des menus simples|le prix~nous notons au crayon|les affiches+attirent les passants|la couverture~elle répare avec soin
le poète+signe son recueil|les cartons~vous ouvrez demain|la libraire+conseille les jeunes|le billet~je glisse dans la caisse|les élèves+récoltent des fonds
la collection~on réserve pour le musée|la boîte+sert à rendre la monnaie|le livre rare~il protège du soleil|les voisins+prêtent leur voiture|la liste~nous vérifions avant la vente
la pancarte+indique les soldes|les photos~elle trouve entre les pages|le camion+ramasse les dons|le marque-page~tu fabriques à la main|la lectrice+hésite entre deux titres
le paquet~vous préparez pour la crèche|les auteurs+présentent leurs nouveautés|les invendus~on donne à la prison|le plan+indique les rayons|la poésie~je récite au micro
le parasol+protège les magazines|la monnaie~il compte en fin de journée|le musicien+anime la brocante|les chaises~nous sortons pour la lecture|les histoires+font rire les enfants
le reçu~vous envoyez par la poste|la carte+donne droit à un rabais|les volumes~je classe par date|le conteur+imite les animaux|la somme~elles versent à une association
`)
const homework = lines(`
la règle~tu apprends par cœur|le tuteur+explique la division|le cahier~je laisse au centre|les enfants+ont besoin de calme|la phrase~nous lisons ensemble
le dessin+illustre le texte|les mots~vous soulignez en rouge|la gomme+enlève les traces|le problème~il résout sans aide|la maîtresse+répond aux parents
le calcul~on vérifie à deux|les fiches+restent à finir|la question~elle pose en classe|le dictionnaire+donne le sens du mot|la rédaction~tu corriges ce soir
les amis+révisent le test|le bruit~nous entendons au fond|la carte+situe le Valais|les dates~je mélange souvent|le groupe+travaille en silence
le stylo~elle prête à son frère|la bénévole+vient le mardi|le verbe~vous conjuguez au passé|les crayons+roulent sous la table|la leçon~on reprend après la pause
le triangle+a trois côtés|la feuille~tu plies en deux|les parents+signent le carnet|les fautes~ils corrigent au tableau|la consigne+semble difficile
le chapitre~je résume en une page|la chanson+aide à retenir les jours|le tableau~elle complète au feutre|le nombre+manque dans la suite|la note~nous recevons vendredi
les exercices+prennent du temps|le texte~vous traduisez en italien|la directrice+ouvre la salle|les réponses~tu compares au modèle|le banc+se trouve près de la fenêtre
la vidéo~on regarde pour comprendre|le livre+reste dans le casier|la carte de Suisse~il dessine de mémoire|les voisins+gardent le petit frère|le cours~je prépare pour lundi
la pendule+indique la fin de la séance|les pinces~elles utilisent pour le bricolage|la lampe+éclaire le bureau|le résultat~nous trouvons ensemble|les devoirs+commencent après le goûter
`)
function relative(unit: string, items: string[]) {
  return series(
    unit,
    'Qui fait l’action. Après que, on trouve un autre sujet. Voici le livre que tu lis.',
    'Reliez les phrases avec qui, que ou qu’.',
    items,
    (row, i) => {
      const [name, rest] = row.split(/[+~]/)
      const subject = row.includes('+')
      if (!name || !rest) throw Error(row)
      const pronoun = subject ? 'qui' : vowel(rest) ? 'qu’' : 'que'
      const opening = [
        'Voici ',
        'Regardez ',
        'Je vois ',
        'Voilà ',
        'Tu connais ',
        'On cherche ',
        'Je montre ',
      ][i % 7]
      const end = i % 7 === 4 ? ' ?' : '.'
      const first = opening + name
      const [who, v, ...after] = rest.split(' ')
      if (!subject && !v) throw Error(row)
      const second = subject
        ? cap(name) + ' ' + rest
        : cap(who) + ' ' + v + ' ' + name + (after.length ? ' ' + after.join(' ') : '')
      const source = first + end + ' ' + second + '.'
      const reason = subject
        ? '« ' + name + ' » fait l’action. Utilisez qui.'
        : 'Le sujet est « ' +
          who +
          ' ». ' +
          (pronoun === 'qu’' ? 'Que devient qu’ devant une voyelle.' : 'Utilisez que.')
      return task(
        first + ' [' + pronoun + ']' + (pronoun === 'qu’' ? '' : ' ') + rest + end,
        [subject ? 'que' : 'qui', 'où'],
        source,
        'Reliez les deux phrases. Ne répétez pas « ' + name + ' ».',
        source + ' Comment éviter la répétition ?',
        undefined,
        reason,
      )
    },
  )
}
const clothes = lines(`
Deux chaussettes sont seules/le tri des chaussettes|Un pull a un petit trou/les habits troués|Un enfant cherche un manteau/la taille des manteaux|Un pull a rétréci/le lavage de la laine|La salle de sport manque de baskets/les dons de chaussures
Une maman attend des jumeaux/les besoins des bébés|Le bac déborde de sacs/les sacs en plastique|Les bottes sont pleines de terre/le nettoyage des bottes|Un gant a perdu sa paire/le bac pour les gants perdus|Une classe change de tenue/les uniformes scolaires
La vente ouvre demain/les étiquettes de prix|Les foulards tombent du cintre/le rangement des foulards|Une personne porte seule les cartons/le poids des cartons|Le club accueille des juniors/les tenues de sport|Une veste est tachée/les taches de peinture
Un blouson ne ferme plus/la réparation des fermetures|Une chemise a perdu ses boutons/les boutons manquants|La sortie continue sous la pluie/les habits de pluie|Un téléphone est resté dans une veste/le contrôle des poches|Des francs tombent du pantalon/les pièces de monnaie trouvées
Le tissu est très fin/les vêtements trop usés|Le groupe veut venir samedi/les horaires de tri|On prépare un bal/la vente des robes|Un jean est troué au genou/le recyclage des jeans|Une famille dort dans un abri/la distribution des couvertures
Une livraison arrive sans tailles/les tailles adultes|Le nouveau ne trouve pas le bac blanc/la couleur des bacs|Un sac sent mauvais/les vêtements humides|La réserve manque de place/le prêt de cintres|Une blouse en soie est arrivée/les tissus fragiles
Le foyer prépare la nuit/la collecte des pyjamas|Les pulls prennent toute une étagère/le pliage des pulls|Un enfant vient à vélo/les casques de vélo|Le propriétaire du sac est inconnu/les sacs sans nom|Le froid arrive cette semaine/le stock de bonnets
Le tri se termine/la désinfection des tables|Une bénévole éternue souvent/les allergies à la poussière|C’est la première séance/le groupe des débutants|La boutique ouvre lundi/la mise en rayon|Un carton bloque la porte/les consignes de sécurité
Les lacets sont cassés/les chaussures sans lacets|Le chauffeur attend dehors/le départ du camion|La collecte reprend bientôt/la date du prochain tri|La couture du drap a lâché/les draps déchirés|Il reste des ceintures en cuir/le don des ceintures
La distribution commence à midi/le nombre de colis pour les familles|Le dernier bénévole part/la fermeture du local|Une future maman cherche un pantalon/les vêtements de grossesse|Le groupe veut boire un café/la zone de pause|Le comité veut faire le bilan/le comptage des lots
`)
const donation = lines(`
Un lit est à donner/les meubles acceptés|Une voisine ne peut pas sortir/la collecte à domicile|Le canapé ne tient pas dans la voiture/le transport du canapé|Le trajet coûte cher/les frais de livraison|La bibliothèque manque de romans/le don de livres
Le dépôt change de bâtiment/les horaires du dépôt|La personne ne sera pas là/la remise des clés|Le donateur prépare sa déclaration/le reçu pour les impôts|Un hôpital lance un appel/le don de sang|La réserve de riz est vide/le besoin de nourriture
Les bénévoles préparent une affiche/la date de la vente|Une amie habite loin/les dons en ligne|Le site demande une carte bancaire/la sécurité du paiement|La crèche ouvre une nouvelle salle/les jouets pour enfants|La classe veut verser sa recette/le compte de la fondation
Un écran reste noir/les ordinateurs à réparer|Un vélo est trop petit/la reprise des vélos|Un atelier manque de perceuses/le prêt de matériel|Une paire de lunettes ne sert plus/les lunettes usagées|Un magasin vide son stock/les produits encore fermés
La rentrée approche/la collecte de cartables|Des familles ont tout perdu/les dons après une inondation|Le chalet manque de chauffage/la livraison de bois|Une personne veut payer pour deux/le prix du repas solidaire|Les fêtes approchent/les paniers de Noël
Une entreprise propose son aide/le nom du responsable|Un fleuriste ferme sa boutique/le transport des fleurs|Une cliente veut aider chaque mois/les dons réguliers|Une armoire est démontée/les conditions de reprise|Une boîte contient des piles/les objets interdits
Le dortoir est petit/la taille du lit|Le foyer manque de bols/le don de vaisselle|Le verger donne beaucoup de pommes/le partage des fruits|Une école veut monter un orchestre/les instruments de musique|Les collègues préparent une caisse/la collecte au bureau
Le camion attend les bénévoles/le lieu de rendez-vous|Le groupe veut éviter les déchets/les cadeaux sans emballage|Trois bénévoles sont libres ce soir/la distribution des repas|Il faudra porter le frigo/le poids du frigo|Le refuge accueille plus de chiens/les besoins du refuge
Un club prête du matériel aux jeunes/la reprise des skis|Un balcon va être vidé/le don de plantes|Le donateur préfère son mobile/le versement par téléphone|Une classe veut aider/la participation des écoles|La recette servira à payer le camp/les ventes de gâteaux
Une famille arrive sans meubles/le soutien aux familles|Un commerce souhaite offrir des achats/les chèques cadeaux|La ludothèque cherche des jeux solides/la collecte de jouets en bois|La commune reçoit des chatons/les aliments pour chats|Un menuisier prend sa retraite/la reprise des outils
`)
function inquiries(unit: string, items: string[], question: boolean) {
  return series(
    unit,
    'Au passé composé, utilisez être. Elle s’est renseignée. Ils se sont renseignés.',
    question ? 'Posez la question au passé composé.' : 'Dites ce qui a été fait. Utilisez le passé composé.',
    items,
    (line, i) => {
      const [situation, topic] = line.split('/')
      const p = i % 6
      const who = ['Luc', 'Tu', 'Elle', 'Nous', 'Vous', 'Elles'][p]
      const context = situation + '. '
      const group = ['', ' (Hugo)', '', ' (Luc et moi)', ' (deux amies)', ''][p]
      const verb = [
        's’est renseigné',
        't’es renseigné',
        's’est renseignée',
        'nous sommes renseignés',
        'vous êtes renseignées',
        'se sont renseignées',
      ][p]
      const [a, b] = [
        's’est renseigné',
        's’est renseignée',
        'se sont renseignés',
        'nous sommes renseignées',
        't’es renseignée',
      ].filter((x) => x !== verb)
      const end = ' sur ' + topic + (question ? ' ?' : '.')
      const intro =
        context +
        (question && i % 4 === 0
          ? p === 2
            ? 'Est-ce qu’elle'
            : 'Est-ce que ' + (p === 0 ? who : who.toLowerCase())
          : who)
      const source =
        intro +
        ' ' +
        [
          'se renseigne',
          'te renseignes',
          'se renseigne',
          'nous renseignons',
          'vous renseignez',
          'se renseignent',
        ][p] +
        end
      return task(
        intro + ' [' + verb + ']' + end,
        [a, b],
        source,
        'Mettez « se renseigner » au passé composé.' + group,
        context +
          who +
          group +
          ' • ' +
          topic +
          '. ' +
          (question ? 'Quelle question poses-tu ?' : 'Quelle démarche a été faite ?'),
        group.trim() || undefined,
        'Avec « ' +
          who +
          ' »' +
          group +
          ', utilisez « ' +
          verb +
          ' ». Le dernier mot s’accorde avec le sujet.',
      )
    },
  )
}
export const clubs = [
  relative('venteLivresA2', books),
  relative('a2-l09', homework),
  inquiries('collecteA2', clothes, false),
  inquiries('a2-l10', donation, true),
]
