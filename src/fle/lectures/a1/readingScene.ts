// Chaque scène accompagne les deux versions de la même lecture, quel que soit le tirage.
type Scene = [image: string, description: string]
const scenes: Record<string, Scene> = {
  "Un appel aux Tilleuls": ["/lib/images/maths/collections/problemes-illustres/actions/soustraction/wp2-restaurant-rendre-1.webp", "Un serveur accueille deux clients à table."],
  "Une soupe à deux": ["/lib/images/maths/collections/problemes-illustres/actions/division/pots-pour-la-confiture-du-jardin-scene-1.webp", "Une femme soulève le couvercle de sa casserole."],
  "Dix minutes pour faire connaissance": ["/lib/images/tcf/catalogue/actions/cafe-entre-amis.webp", "Trois personnes discutent à la terrasse d’un café."],
  "Un mot dans l’ascenseur": ["/lib/images/maths/collections/problemes-illustres/actions/fete-dans-la-salle.webp", "Des voisins se retrouvent autour d’un buffet."],
  "La seconde entrée": ["/lib/images/maths/collections/problemes-illustres/actions/division/billets-concert-1.webp", "Une cliente prend un billet au guichet."],
  "Un mercredi à l’atelier": ["/lib/images/grammaire/fle/roles/a2-l10.webp", "Deux personnes examinent la roue d’un vélo."],
  "Le groupe privé de Nina": ["/lib/images/grammaire/fle/lexique/gateau-danniversaire.webp", "Un gâteau aux fruits avec des bougies."],
  "Un nom sur le carton": ["/lib/images/maths/collections/problemes-illustres/actions/addition-soustraction/wp2-cadeaux-1.webp", "Deux lectrices regardent un livre dans les rayons."],
  "Les photos du retour": ["/lib/images/grammaire/fle/roles/a1-l02.webp", "Deux amis regardent un album de photos."],
  "Le terrain est mouillé": ["/lib/images/maths/collections/problemes-illustres/actions/match-jaunes-et-verts.webp", "Deux joueurs de football se disputent le ballon."],
  "Deux mots pour vendredi": ["/lib/images/tcf/catalogue/objets/reperage/plante.webp", "Une petite plante en pot à offrir."],
  "Le dernier arrêt avant le film": ["/lib/images/grammaire/fle/roles/a1-l15.webp", "Deux personnes se renseignent près d’un bus."],
  "Des bottes dimanche": ["/lib/images/vocabulaire/animaux-ferme-compagnie/ferme.webp", "Des animaux devant une grange."],
  "Deux rues du Lac": ["/lib/images/grammaire/fle/roles/a2-l18.webp", "Deux personnes cherchent leur chemin sur un plan."],
  "Une petite place de plus": ["/lib/images/vocabulaire/transports/poussette.webp", "Une poussette avec un siège pour bébé."],
  "Après la marche": ["/lib/images/maths/collections/problemes-illustres/actions/operations-combinees/randonneurs-avec-un-panneau-fleche-045-1.webp", "Des marcheurs suivent une flèche."],
  "Oser dire un mot": ["/lib/images/vocabulaire/actions/cafe-entre-amis.webp", "Trois personnes échangent autour d’une table."],
  "Une réponse aux mariés": ["/lib/images/grammaire/fle/famille/maries.webp", "Les mariés se regardent après la cérémonie."],
  "La porte en face": ["/lib/images/grammaire/fle/a1-l03-1-usage-2.webp", "Deux collègues se retrouvent avec un gâteau."],
  "Des places sous les étoiles": ["/lib/images/grammaire/fle/lexique/couverture.webp", "Une couverture à carreaux pliée."],
  "Le menu de samedi": ["/lib/images/grammaire/fle/roles/a2-l17.webp", "Un homme parle avec la personne qui sert le plat."],
  "Une inconnue dans mes messages": ["/lib/images/vocabulaire/sports/bowling.webp", "Une boule et des quilles de bowling."],
  "Un dossard pour deux": ["/lib/images/maths/collections/problemes-illustres/actions/operations-combinees/des-randonneurs-observent-leur-circuit-045-2.webp", "Des marcheurs examinent le parcours ensemble."],
  "Le salon devient une salle": ["/lib/images/grammaire/fle/lexique/concert.webp", "Un groupe joue de la musique devant le public."],
  "À mon tour de recevoir": ["/lib/images/grammaire/fle/roles/buffet.webp", "Deux personnes échangent un plat et un dessert."],
}

export function readingScene(title: string) {
  return Object.hasOwn(scenes, title) ? scenes[title] : undefined
}
