// Dix dessins du repérage en géométrie et cinq scènes propres au FLE.
// Les mots isolés ont leur sens dans cette leçon, y compris « court » et « long ».
type CardRow = [word:string, drawing:string, example:string, definition:string, voice?:string]
function cards(folder:string, rows:CardRow[]) {
  return rows.map(([word,id,example,definition,voice])=>({
    word, literal:true, image:id.startsWith('/') ? id : '/lib/images/'+folder+'/'+id+'.webp',
    audio:voice ? '/lib/audio/vocabulaire/'+voice+'.mp3' : '',
    example, definition, note:example.replace('~',word),
  }))
}
export const positions = cards('maths/reperage/positions',[
  ['à gauche de','gauche','L’oiseau est ~ la cage.','Du côté opposé à la droite.'],
  ['à droite de','droite','L’oiseau est ~ la cage.','Du côté opposé à la gauche.'],
  ['dans','dans','L’oiseau est ~ la cage.','À l’intérieur.','orientation/dans'],
  ['sur','sur','L’oiseau est posé ~ la cage.','Plus haut, en touchant le dessus.','orientation/sur'],
  ['sous','sous','L’oiseau est caché ~ la cage.','Juste en dessous.','orientation/sous'],
  ['au-dessus de','au-dessus','L’oiseau vole ~ la cage.','Plus haut, sans toucher la cage.'],
  ['au-dessous de','au-dessous','L’oiseau vole ~ la cage.','Plus bas que la cage.'],
  ['devant','devant','L’oiseau se pose ~ la cage.','Du côté le plus proche de moi.','orientation/devant'],
  ['derrière','derriere','L’oiseau est ~ la cage.','De l’autre côté, en partie caché.','orientation/derrière'],
  ['entre','entre','L’oiseau est ~ deux cages.','Au milieu de deux objets.','orientation/entre'],
])
positions.push(...cards('grammaire/fle/positions',[
  ['à côté de','a-cote-de','Le canari est ~ la cage.','Tout près, sur le côté.','orientation/à-côté-de'],
  ['en haut','en-haut','Le canari est tout ~.','Dans la partie la plus haute.','orientation/en-haut'],
  ['en bas','en-bas','Le canari est tout ~.','Dans la partie la plus basse.','orientation/en-bas'],
  ['ici','ici','Le canari est ~.','Tout près de moi, sur ma main.','orientation/ici'],
  ['là-bas','la-bas','Le canari est ~.','Loin de moi, sur le perchoir.','orientation/la-bas'],
]))
export const previousAppearance = cards('grammaire/fle/lexique',[
  ['grand','grand','Mon frère est ~.','De haute taille.','famille/grand'],
  ['mince','mince','Lucas est ~.','Avec une silhouette fine.','presenter/mince'],
  ['jeune','jeune','Mon voisin est ~.','Qui a peu d’années.','presenter/jeune'],
  ['les cheveux courts','court','Mon frère a ~.','Qui a peu de longueur.'],
  ['les cheveux longs','long','Lina a ~.','Qui a beaucoup de longueur.'],
  ['les cheveux bouclés','boucle','Sa fille a ~.','Avec des boucles.'],
  ['les cheveux frisés','frise','Mon frère a ~.','Avec de petites boucles serrées.'],
  ['blond','blond','Sami est ~.','Avec des cheveux très clairs.','presenter/blond'],
  ['brun','brun','Mon père est ~.','Avec des cheveux foncés.','presenter/brun'],
  ['roux','roux','Mon fils est ~.','Avec des cheveux de couleur orange.','presenter/roux'],
])
export const appearance = cards('grammaire/fle/lexique',[
  ['grand','grand','Mon frère est ~.','De haute taille.','famille/grand'],
  ['petit','/lib/images/grammaire/fle/famille/enfant.webp','Mon voisin est ~.','De petite taille.','famille/petit'],
  ['gros','gros','Le personnage du dessin est ~.','Avec une silhouette large.'],
  ['mince','mince','Lucas est ~.','Avec une silhouette fine.','presenter/mince'],
  ['jeune','jeune','Mon voisin est ~.','Qui a peu d’années.','presenter/jeune'],
  ['âgé','age','Mon grand-père est ~.','Qui a beaucoup d’années.'],
  ['les cheveux','/lib/images/vocabulaire/corps/cheveux.webp','Je me lave ~.','Ils poussent sur la tête.'],
  ['courts','court','Il a les cheveux ~.','Ils ne couvrent pas les oreilles.'],
  ['longs','long','Elle a les cheveux ~.','Ils descendent sur les épaules.'],
  ['blonds','blond','Il a les cheveux ~.','De couleur très claire.'],
  ['bruns','brun','Il a les cheveux ~.','De couleur marron foncé.'],
  ['roux','roux','Elle a les cheveux ~.','De couleur orange.','presenter/roux'],
])
export const character = cards('grammaire/fle/lexique',[
  ['gentil','gentil','Il est ~ avec ses voisins.','Il aide les autres avec plaisir.','lecture/gentil'],
  ['méchant','mechant','Il se moque de moi. Il est ~.','Il fait de la peine aux autres.'],
  ['timide','timide','Il est ~ devant le groupe.','Il a du mal à parler aux autres.','lecture/timide'],
  ['patient','patient','Il attend son tour. Il est ~.','Il sait attendre sans se fâcher.','lecture/patient'],
  ['impatient','impatient','Il veut partir tout de suite. Il est ~.','Il a du mal à attendre.','lecture/impatient'],
  ['extraverti','sociable','Il parle facilement aux autres. Il est ~.','Il aime aller vers les autres.'],
  ['poli','poli','Il dit merci. Il est ~.','Il dit bonjour et merci.','lecture/poli'],
  ['impoli','impoli','Il coupe la parole. Il est ~.','Il parle sans respecter les autres.','lecture/impoli'],
  ['calme','calme','Il reste ~ quand il y a du bruit.','Il parle et agit sans s’agiter.','presenter/calme'],
  ['doux','doux','Ce garçon est ~ avec les animaux.','Il agit avec délicatesse.','journee/doux'],
  ['nerveux','nerveux','Il est ~ avant chaque visite.','Il a du mal à rester tranquille.'],
  ['paresseux','paresseux','Le personnage du film est ~.','Il évite les efforts.'],
  ['travailleur','travailleur','Ali est ~.','Il fait beaucoup d’efforts.'],
  ['joyeux','joyeux','Mon ami rit souvent. Il est ~.','Il montre sa joie.','lecture/joyeux'],
])
character.push(...cards('grammaire',[
  ['souriant','fle/famille/marc','Mon voisin est ~.','Il sourit souvent.'],
]))
export const feminine:Record<string,string>={
  gentil:'gentille',méchant:'méchante',patient:'patiente',impatient:'impatiente',
  extraverti:'extravertie',poli:'polie',impoli:'impolie',doux:'douce',nerveux:'nerveuse',
  paresseux:'paresseuse',travailleur:'travailleuse',joyeux:'joyeuse',souriant:'souriante',
}

// Les anciennes fiches conservent le chemin et la phrase du dessin d’origine.
// Ne remplacer que les valeurs standard, jamais une image ou une phrase personnelle.
const oldPositions = new Map([
  ['à côté de',['à-côté-de','La balle est ~ la boîte.']],
  ['en haut',['en-haut','La balle est tout ~.']],
  ['en bas',['en-bas','La balle est tout ~.']],
  ['ici',['ici','Le rendez-vous est ~.']],
  ['là-bas',['la-bas','La montagne est ~.']],
])

export function refreshPosition(card:import('../dossier/parcours').Word) {
  const old = oldPositions.get(card.word)
  if (!old || card.image !== '/lib/images/vocabulaire/orientation/'+old[0]+'.webp') return card
  const updated = positions.find(p=>p.word===card.word)!
  return {
    ...card, image:updated.image,
    example:card.example===old[1] ? updated.example : card.example,
    note:card.note===old[1].replace('~',card.word) ? updated.note : card.note,
  }
}
