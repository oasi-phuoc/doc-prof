import { roomNeeds } from './indices'
import { context, lines, series, task, cap, join, definite, noun } from './support'

const travel = lines(`
Suisse*étudier à Sion*un sac de cours|Canada*voir les baleines*une veste chaude|Italie*visiter Rome*un guide|États-Unis*faire un stage*une valise à roulettes|France*voir la famille*un album
Maroc*prendre le ferry*un tapis|Espagne*apprendre la langue*un dictionnaire|Japon*prendre le train rapide*un appareil photo|Pays-Bas*faire du vélo*un casque|Allemagne*acheter une voiture*une boîte à outils
Portugal*surfer*une planche|Autriche*skier*une paire de skis|Belgique*goûter les chocolats*un paquet cadeau|Brésil*danser au carnaval*un costume|Inde*suivre un cours de yoga*un tapis de sol
Mexique*visiter les temples*un sac à dos|Norvège*voir le soleil de minuit*une lampe|Argentine*apprendre le tango*des chaussures de danse|Sénégal*jouer du tambour*un instrument|Grèce*voir les îles*un maillot
Tunisie*profiter de la plage*un parasol|Angleterre*assister au match*un ballon|Pérou*traverser les montagnes*des bâtons|Philippines*faire de la plongée*un masque|Irlande*écouter de la musique*une guitare
Chili*observer les étoiles*des jumelles|Finlande*faire de la luge*une combinaison|Australie*travailler dans une ferme*des bottes|Vietnam*suivre un cours de cuisine*des épices|Égypte*descendre le Nil*un chapeau
Chine*visiter un salon*un ordinateur|Cameroun*participer à un mariage*une robe|Islande*voir les volcans*un manteau|Maldives*nager*des palmes|Turquie*faire des achats*un panier
Luxembourg*signer un contrat*une mallette|Suède*faire du camping*une tente|Afrique du Sud*visiter un parc*une carte|Liban*retrouver des amis*des cadeaux|Indonésie*prendre un bateau*un sac étanche
Pologne*chercher un logement*un dossier|Danemark*participer à une course*des baskets|Écosse*marcher sous la pluie*un parapluie|Émirats arabes unis*changer d’avion*un bagage cabine|Roumanie*rendre visite à une tante*un livre
Kenya*photographier les animaux*un grand objectif|Croatie*louer un voilier*un gilet de sauvetage|Algérie*passer les fêtes*des dattes|Belgique*voir une exposition*un dessin|Îles Canaries*faire une promenade*une gourde`)
const masc = new Set(
  'Canada Maroc Japon Portugal Brésil Mexique Sénégal Pérou Chili Vietnam Cameroun Luxembourg Liban Danemark Kenya'.split(
    ' ',
  ),
)
const plural = ['États-Unis', 'Pays-Bas', 'Philippines', 'Maldives', 'Émirats arabes unis', 'Îles Canaries']
const activities = lines(`
déposer les valises|prendre les clés|payer la chambre|prendre le petit déjeuner|changer les draps
voir la gardienne|rendre la carte|laisser les skis|ranger les vélos|réserver une table
demander un lit de bébé|chercher une couverture|faire la lessive|boire un café|rencontrer le guide
trouver le mot de passe|acheter un timbre|allumer le chauffage|rejoindre le groupe|signer la fiche
prendre la navette|emprunter une serviette|commander le dîner|demander un réveil|recevoir le courrier
montrer le passeport|remplir la gourde|attendre le taxi|lire le menu|sortir le chien
garer la voiture|faire sécher les chaussures|rencontrer les autres clients|jouer aux cartes|réserver une nuit de plus
régler la taxe|prendre une douche|obtenir le plan du village|demander un panier-repas|déjeuner au soleil
imprimer les billets|trier les déchets|goûter les produits locaux|donner les habits à laver|louer une luge
aller au sauna|appeler le service de nuit|faire garder les enfants|participer à la visite|libérer la chambre`)
const rooms = lines(`
les oreillers*sur le lit|les draps*dans l’armoire|les chaussures*sous la chaise|les clés*derrière le vase|les serviettes*près de la douche
les lits*devant la fenêtre|les cintres*dans la penderie|les lampes*au-dessus du bureau|les sacs*entre les fauteuils|les coussins*contre le mur
les savons*à droite du lavabo|les verres*sur le plateau|les valises*sous le banc|les chaussons*au pied du lit|les couvertures*dans le tiroir
les prises*à côté de la porte|les rideaux*devant la baie vitrée|les tapis*dans la salle de bains|les chaises*autour de la table|les jouets*dans le panier
les fauteuils*près du feu|les peignoirs*derrière la porte|les brochures*à gauche du téléphone|les bouteilles*dans le frigo|les billets*sur la commode
les livres*dans la bibliothèque|les fleurs*dans un pot bleu|les photos*au-dessus du lit|les lunettes*sur le journal|les manteaux*près de la sortie
les assiettes*dans le buffet|les cuillères*à côté du café|les chargeurs*dans le sac rouge|les valises vides*derrière le canapé|les vêtements*dans la malle
les mouchoirs*dans la poche|les clés du coffre*sous la lampe|les crayons*dans une tasse|les chaussures de ski*sur le balcon|les bagues*dans la boîte
les cartes postales*près du miroir|les tickets*dans le portefeuille|les passeports*dans le coffre|les valises des enfants*près du couloir|les pulls*sur une étagère
les bouteilles vides*sous l’évier|les gants*dans le bonnet|les sacs de voyage*contre la porte|les parapluies*près du radiateur|les billets de train*entre les pages`)
const landscape = lines(`
m Rhône*On campe|f forêt*Les enfants jouent|m lac*Je lis|f cascade*Le chemin passe|m torrent*La passerelle commence
m château*La fanfare répète|f rivière*Il pêche|m glacier*Les touristes marchent|m canal*Nous courons|f chapelle*La fête commence
f mer*Le soleil se couche|p vignes*On vend du raisin|m bisse*Vous faites une pause|m sommet*Un aigle vole|m ruisseau*Le chien boit
f gare*Le car attend|m lac Léman*Des amis roulent à vélo|m refuge*Le groupe dort|m fleuve*La piste tourne|f fontaine*Je retrouve ma classe
f plage*Le kiosque ouvre|m sentier*Des fleurs poussent|m bassin*Les oiseaux se posent|f tour*On prend une photo|m lac de montagne*La famille mange
m village*Le troupeau avance|f route*Les ouvriers travaillent|m col*Des cyclistes arrivent|m quai*Les voyageurs patientent|f grange*Deux vaches dorment
m lac de Neuchâtel*On loue un bateau|m pont*Le marché ferme|f rivière sauvage*La tente tient bon|p arbres*Tu cherches de l’ombre|m plan d’eau*La buvette sert des glaces
f ferme*Un tracteur passe|f piscine*Les parents discutent|m télésiège*Les skieurs font la queue|m port*Les pêcheurs déjeunent|f vallée*Le train ralentit
m canal de Sion*Tu promènes le chien|m barrage*Le guide montre la carte|f rive*Les canards nagent|q montagnes*La ville grandit|m bois*Les randonneurs montent
m parc*Les voisins se rencontrent|f plage de sable*Je dessine|f prairie*Le cheval marche|m lac gelé*Les patineurs se préparent|m camping*La navette s’arrête`)
const destinations = ['au', 'en', 'aux']
const origins = ['du', 'de', 'des', 'd’']
function itinerary(row: string, i: number, unit: string) {
  const [country, action, bag] = row.split('*')
  const n = masc.has(country) ? 0 : plural.includes(country) ? 2 : 1
  const from = n === 1 && /^[AEÉI]/.test(country) ? 3 : n
  const inbound = unit === 'bagages' || (unit === 'formalites' && i % 2 === 0)
  const a = inbound ? origins[from] : destinations[n]
  const start =
    unit === 'bagages'
      ? ['Je rapporte ', 'Tu ramènes ', 'On rapporte ', 'Elle rapporte ', 'Vous ramenez '][i % 5] + bag + ' '
      : unit === 'formalites'
        ? inbound
          ? [
              'Je rentre ',
              'On revient ',
              'Mon vol arrive ',
              'Nous revenons ',
              'Tu rentres ',
              'Il revient ',
              'Le groupe rentre ',
            ][i % 7]
          : ['Je pars ', 'Le groupe va ', 'Nous partons ', 'On va ', 'Je voyage ', 'La famille part ', 'Tu vas '][
              i % 7
            ]
        : ['Nous allons ', 'Elle part ', 'Ils vont ', 'Nous voyageons ', 'Il part '][i % 5]
  const end =
    unit === 'bagages'
      ? '.'
      : inbound
        ? '. ' +
          ['Je montre ', 'La douane vérifie ', 'On déclare ', 'Le contrôle porte sur ', 'Je transporte '][i % 5] +
          bag +
          '.'
        : ' pour ' + action + '.'
  const hint = inbound ? 'Origine' : 'Destination'
  return task(
    start + '[' + a + ']' + (from === 3 && inbound ? '' : ' ') + country + end,
    (unit === 'formalites'
      ? [inbound ? destinations[n] : origins[from], 'à']
      : inbound
        ? origins
        : destinations
    ).filter((w) => w !== a),
    start + '• ' + country + end,
    'Ajoutez le mot qui indique ' + (inbound ? 'l’origine.' : 'la destination.'),
    hint + ' • ' + country + '. ' + (inbound ? 'Bagage • ' + bag : 'Projet • ' + action) +
      (unit === 'bagages' ? '. D’où vient ce bagage ?' : inbound ? '. De quel pays revient-on et que faut-il montrer ?' : '. Où va-t-on et pour quoi faire ?'),
    hint,
    'On dit « ' + join(a, country) + ' ».',
  )
}
export const trip = [
  ...['a1-l17', 'bagages', 'formalites'].map((unit) =>
    series(
      unit,
      'Je vais en Suisse, au Canada ou aux États-Unis. Je reviens de Suisse, d’Italie, du Canada ou des États-Unis.',
      unit === 'bagages' ? 'Indiquez d’où vient le bagage.' : 'Indiquez le sens du voyage.',
      travel,
      (s, i) => itinerary(s, i, unit),
    ),
  ),
  series(
    'a1-l18',
    'Un objet • Où est le sac ? Plusieurs objets • Où sont les sacs ?',
    'Demandez où sont les objets.',
    rooms,
    (s, i) => {
      const [obj, position] = s.split('*')
      const simple = i % 2
      const before = simple ? '' : cap(obj) + ' '
      return context(
        roomNeeds[i],
        task(
          before + '[' + (simple ? 'Où sont' : 'sont où') + ']' + (simple ? ' ' + obj : '') + ' ?',
          simple ? ['Où est', 'Où êtes'] : ['est où', 'suis où'],
          cap(obj) + ' sont ' + position + '.',
          'Demandez le lieu. Commencez par « ' + (simple ? 'Où' : cap(obj)) + ' ».',
          'Tu cherches ' + obj + '. Que demandes-tu ?',
        ),
      )
    },
  ),
  series(
    'pension',
    'Où demande le lieu. Quand demande le moment.',
    'Posez une question à la réception.',
    activities,
    (s, i) => {
      const time = i % 2 === 0
      const start = time ? 'Quand' : 'Où'
      const v = ['peut-on', 'doit-on', 'faut-il', 'peut-on', 'doit-on'][i % 5]
      const d = time ? 'le moment' : 'le lieu'
      return task(
        '[' + start + '] ' + v + ' ' + s + ' ?',
        [time ? 'Où' : 'Quand', 'Qui'],
        cap(s) + ' • ' + d,
        'Demandez ' + d + ' avec « ' + v + ' ».',
        'Tu veux ' + s + '. Comment demander ' + d + ' ?',
        cap(d),
      )
    },
  ),
  series(
    'chambre',
    'Dites sur le lit, sous la table ou dans le sac. Le petit mot indique la place.',
    'Indiquez la place des objets.',
    rooms,
    (s) => {
      const [obj, pos] = s.split('*')
      const a = pos.match(/^(à droite|à gauche|à côté|au pied|au-dessus|[^ ]+)/)![0]
      const rest = pos.slice(a.length)

      const hint =
        (
          {
            sur: 'au-dessus, en contact',
            sous: 'plus bas',
            dans: 'à l’intérieur',
            devant: 'en face',
            derrière: 'à l’arrière',
            entre: 'au milieu',
            contre: 'appuyé sur',
            près: 'pas loin',
          } as Record<string, string>
        )[a] ??
        (
          {
            'à côté': 'juste à côté',
            'à droite': 'côté droit',
            'à gauche': 'côté gauche',
            'au pied': 'en bas',
            'au-dessus': 'plus haut',
            autour: 'tout autour',
          } as Record<string, string>
        )[a]
      return task(
        cap(obj) + ' sont [' + a + ']' + rest + '.',
        ['sur', 'sous', 'dans', 'derrière'].filter((w) => w !== a),
        cap(obj) + ' • ' + pos,
        'Faites une phrase avec sont.',
        'Tu vois ' + obj + ' ' + pos + '. Où sont ces objets ?',
        cap(hint),
      )
    },
  ),
  series(
    'paysages',
    'Dites au bord du lac ou près de la forêt. Devant les, de devient des.',
    'Situez cette action dans le paysage.',
    landscape,
    (s, i) => {
      const [tag, event] = s.split('*')
      const { d, name } = noun(tag)
      const start = event + (i % 2 ? ' près ' : ' au bord ')
      const a = ['du', 'de la', 'des'][d]
      return task(
        start + '[' + a + '] ' + name + '.',
        ['du', 'de la', 'des'].filter((w) => w !== a),
        event + ' • ' + join(definite[d], name),
        'Ajoutez le lieu avec « ' + (i % 2 ? 'près' : 'au bord') + ' ».',
        event + ' • ' + join(definite[d], name) + '. Comment préciser le lieu avec « ' + (i % 2 ? 'près' : 'au bord') + ' » ?',
      )
    },
  ),
]
