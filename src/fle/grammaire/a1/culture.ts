import { lines, series, task, determiner, demo, definite, noun, part, join, people } from './support'

export const sports = lines(`
m ski*à Crans-Montana|f danse*pour le spectacle|m vélo*le long du Rhône|f escalade*en salle|m tennis*avec une collègue
f natation*pour le dos|m football*après l’école|f marche*au bord du lac|m athlétisme*au stade|m judo*sur le tapis
f boxe*avec des gants|m yoga*avant le travail|f voile*sur le Léman|m patinage*à la patinoire|f course à pied*pour préparer le marathon
m basket*dans la cour|f randonnée*dans les Alpes|m golf*pendant les vacances|f équitation*au manège|m surf*sur les vagues
f gymnastique*au club des aînés|m volley*sur le sable|f plongée*avec un masque|m tir à l’arc*à la fête|m badminton*au centre sportif
f luge*quand il neige|m karaté*pour passer la ceinture jaune|f musculation*avec des poids|m roller*au parc|f pétanque*avec les voisins
m ping-pong*à la pause|f lutte*à la fête cantonale|m snowboard*sur la piste bleue|f planche à voile*quand le vent se lève|m canoë*en famille
m ski de fond*dans la vallée|f danse classique*devant une glace|m VTT*en forêt|f aquagym*à la piscine|m curling*sur la glace
f marche rapide*à midi|m parapente*au-dessus des vignes|f corde à sauter*à la récréation|m patin à roulettes*avec les enfants|f plongée sous glace*avec un guide
m vélo de course*pour monter le col|f danse moderne*en musique|m rugby*avec le groupe du quartier|f gymnastique douce*sur une chaise|m sport*pour rester en forme`)
const exhibitions = lines(`
Je regarde *m tableau* de loin.|Nous visitons *f exposition* sur les Alpes.|On écoute *m extrait* au casque.|Elle dessine *f statue* au crayon.|Il lit *m article* sur le peintre.
Tu reconnais *m objet* en bois ?|Vous prenez *f photo* pour le journal.|Je cherche *m escalier* pour monter.|On admire *m ancien vase* grec.|La guide explique *f œuvre* en français.
Il ferme *f vitrine* à clé.|Vous suivez *m itinéraire* en rouge.|Je choisis *m album* de portraits.|Tu signes *f carte* à la boutique.|La classe ouvre *m atelier* de peinture.
Le musée reçoit *m instrument* de musique.|Je trouve *f salle* très claire.|Nous réservons *m audioguide* en italien.|Le gardien surveille *f entrée* à midi.|Le groupe observe *m animal* sur la toile.
On raconte *f histoire* aux petits.|Je montre *m uniforme* de soldat.|La lumière traverse *m vitrail* coloré.|Le professeur présente *f affiche* du film.|Nous essayons *m outil* en pierre.
Tu achètes *m aimant* en souvenir.|Elle déplace *f chaise* pour mieux voir.|Je lis *f inscription* sur le mur.|Vous fermez *m écran* après la visite.|Le photographe range *m appareil* dans le sac.
Les enfants copient *m alphabet* ancien.|On change *f lampe* du couloir.|Je note *m horaire* sur le plan.|Un visiteur photographie *f maquette* du château.|La famille attend *m ascenseur* près des casiers.
Nous comparons *f peinture* avec une photo.|La libraire emballe *m ouvrage* sur le Valais.|Tu vérifies *f date* sur le ticket.|On suit *m parcours* pour enfants.|Je garde *m échantillon* de laine.
La guide porte *m insigne* du musée.|Je colorie *f image* du village.|Le groupe traverse *m espace* de repos.|Tu touches *f pierre* avec la main.|La conservatrice nettoie *m ordinateur* du bureau.
On prépare *f visite* de nuit.|Je retrouve *m ami* à la sortie.|Elle filme *m automate* en marche.|Le guide ouvre *f armoire* aux costumes.|Nous utilisons *m index* pour trouver le nom.`)
const places = lines(`
m amphithéâtre*accueille la chorale|m atelier*propose de la peinture|m espace*sert aux répétitions|m auditorium*ferme pour travaux|m hôtel*expose des photos
m ancien cinéma*devient une école|m immeuble*abrite la bibliothèque|m escalier*mène aux loges|m ascenseur*monte à la galerie|m arrêt*est devant le musée
m institut*donne des cours|m office*vend des billets|m endroit*est calme pour lire|m édifice*date du Moyen Âge|m accueil*ouvre à midi
m entrepôt*devient une salle de danse|m atelier de quartier*prête des outils|m étage*présente les costumes|m abri*protège les musiciens|m espace jeunesse*invite un auteur
m ancien théâtre*cherche des bénévoles|m opéra*affiche complet|m hôtel de ville*ouvre ses portes|m endroit couvert*convient au marché|m atelier photo*organise une sortie
m écran*annonce les séances|m établissement*propose un tarif étudiant|m accès*est réservé aux artistes|m escalier en bois*grince|m ancien moulin*reçoit les classes
m îlot*inspire les peintres|m observatoire*prête des lunettes|m édifice en pierre*attire les visiteurs|m hôpital*organise un concert|m espace vert*accueille le festival
m atelier de dessin*manque de papier|m ancien garage*sert de studio|m étage du musée*est fermé|m abri de jardin*cache les décors|m arrêt de tram*porte le nom du poète
m immeuble moderne*domine la place|m endroit magique*plaît aux enfants|m institut de musique*loue des violons|m ancien couvent*devient un musée|m atelier de danse*commence demain
m amphithéâtre romain*attend les acteurs|m ancien marché*abrite les stands|m espace de lecture*reste ouvert le soir|m hôtel du village*héberge les chanteurs|m atelier de cinéma*prépare un film`)
const artists = lines(`
m artiste*peint les vignes|f danseuse*saute très haut|p musiciens*accordent leurs instruments|m auteur*signe son livre|f actrice*apprend son texte
m chanteur*salue le public|q étudiantes*filment le spectacle|m écrivain*parle de Sion|f guide*montre le portrait|m photographe*attend la lumière
p enfants*jouent du tambour|f pianiste*répète seule|m homme*lit un poème|m peintre*mélange les couleurs|f violoniste*accompagne la chorale
m élève*dessine un oiseau|p comédiens*changent de costume|f artiste*travaille la terre|m sculpteur*taille le bois|f réalisatrice*choisit le décor
m humoriste*fait rire la salle|q choristes*chantent en italien|m acteur*entre en scène|f couturière*répare la robe|m guitariste*joue dans la rue
f écrivaine*raconte son enfance|p danseurs*suivent le rythme|m illustrateur*prépare la couverture|f chanteuse*enregistre une chanson|m musicien*cherche une partition
m acrobate*marche sur un fil|q artistes*vendent leurs dessins|f auteure*répond aux lecteurs|m enfant*finit sa sculpture|m magicien*cache une carte
f décoratrice*place les fleurs|p clowns*font des bulles|m étudiant*fabrique une marionnette|f créatrice*présente ses bijoux|m chef*dirige l’orchestre
m invité*raconte son voyage|q musiciennes*préparent un concert|f poète*écrit sur la neige|m danseur*montre un pas|f animatrice*accueille les familles
m apprenti*grave un nom|p peintres*ouvrent leur atelier|m architecte*dessine le théâtre|f comédienne*prête sa voix|m voisin*joue de la flûte`)
const events = lines(`
m concert*commence en plein air|q places*sont près de la scène|f pièce*dure une heure|m orchestre*joue demain|p billets*donnent accès au balcon
f séance*est en français|m film*passe à Martigny|m atelier*accepte les débutants|q affiches*annoncent le festival|f fête*attire les familles
m musée*prête des casques|f bibliothèque*organise une lecture|m événement*est gratuit|p cours*reprennent en septembre|f chanson*passe à la radio
m spectacle*se joue sous la tente|m acteur*remplace le héros|q lumières*changent de couleur|m livre*parle de cuisine|f visite*se termine ici
m album*sort lundi|p tableaux*racontent la guerre|f émission*présente le Valais|m cirque*arrive en train|f salle*offre une belle vue
m étage*est réservé aux enfants|q danses*viennent du Brésil|f scène*domine le lac|m billet*sert aussi pour le bus|m piano*appartient à la ville
f sortie*coûte cinq francs|m instrument*produit un son grave|q statues*ornent la place|f exposition*voyage en Suisse|m groupe*chante en allemand
f carte*donne une réduction|p invités*attendent la navette|m opéra*parle d’amour|f galerie*vend des dessins|m théâtre*propose des cours
m animateur*distribue les rôles|q photos*montrent le vieux Sion|f robe*brille sous les lampes|m disque*tourne encore|f chorale*cherche des voix
m horaire*convient aux écoles|p casiers*ferment à clé|m conte*se passe en hiver|f histoire*finit bien|m artiste*signe des autographes`)
export const culture = [
  series('a1-l19', 'Dites je fais du ski, de la danse ou de l’escalade.', 'Parlez d’un sport.', sports, (s, i) => {
    const [tag, end] = s.split('*')
    const { d, name } = noun(tag)
    const start = people[i % 6] + ' ' + ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'][i % 6] + ' '
    return task(
      start + '[' + part[d] + ']' + (d === 3 ? '' : ' ') + name + ' ' + end + '.',
      ['du', 'de la', 'de l’'].filter((w) => w !== part[d]),
      start + '• ' + name + ' ' + end + '.',
      'Ajoutez du, de la ou de l’.',
      start + '• ' + name + ' ' + end + '. Comment nommer cette activité avec faire ?',
      undefined,
      'On dit « faire ' + join(part[d], name) + ' ».',
    )
  }),
  ...(
    [
      ['a1-l20', events, 'une activité culturelle'],
      ['musees', exhibitions, 'une chose au musée'],
      ['lieuxCulturels', places, 'un lieu'],
      ['artistes', artists, 'une personne'],
    ] as const
  ).map(([unit, items, topic]) =>
    series(
      unit,
      'Dites ce livre, cet artiste, cette salle ou ces photos. Cet va devant un nom masculin qui commence par une voyelle ou un h muet.',
      'Montrez ' + topic + '.',
      items,
      (s) => {
        const [tag, end] = s.split('*')
        return determiner(
          unit === 'musees' ? s : '*' + tag + '* ' + end + '.',
          demo,
          definite,
          'Remplacez l’article par ce, cet, cette ou ces.',
        )
      },
    ),
  ),
]
