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
// Les cartes gardent un seul libellé pour les deux genres quand la forme est identique.
export const appearance = cards('grammaire/fle/physique',[
  ['grand','grand','Mon frère est ~.','De haute taille.','famille/grand'],
  ['petit','petit','Mon voisin est ~.','De petite taille.','famille/petit'],
  ['gros','gros','Le personnage du dessin est ~.','Qui a beaucoup de volume. Pour une personne, ce mot peut blesser.'],
  ['mince','mince','Lucas est ~.','Qui a une silhouette fine.','presenter/mince'],
  ['fort','fort','Ce sportif est ~.','Qui peut soulever un objet lourd.'],
  ['faible','faible','Après sa maladie, Tom est encore ~.','Qui a peu de force.','presenter/faible'],
  ['corpulent','corpulent','Le gardien est ~.','Qui a un corps large et massif.'],
  ['svelte','svelte','Ce danseur est ~.','Qui a une silhouette fine et élancée.'],
  ['jeune','jeune','Mon voisin est ~.','Qui a peu d’années.','presenter/jeune'],
  ['vieux','vieux','Le roi est très ~.','Qui a beaucoup d’années.'],
  ['beau','beau','Le jeune homme est ~.','Qui plaît beaucoup quand on le regarde.','presenter/beau'],
  ['laid','laid','Avec cette grimace, il se trouve ~.','Le contraire de beau. Ce jugement peut blesser.','presenter/laid'],
  ['joli','joli','Ce bébé est très ~.','Agréable à regarder.'],
  ['moche','moche','Sur cette photo, elle se trouve ~.','Mot familier pour dire « laid ». Ce mot peut blesser.'],
  ['élégant','elegant','Le marié est ~.','Qui est habillé avec goût.'],
  ['négligé','neglige','Ce comédien est ~.','Qui manque de soin dans sa tenue.'],
  ['longs','longs','Elle a les cheveux ~.','Ils descendent sur les épaules ou dans le dos.'],
  ['courts','courts','Il a les cheveux ~.','Ils ne couvrent pas les oreilles.'],
  ['clairs','clairs','Elle a les yeux ~.','Des yeux qui paraissent lumineux, peu foncés.'],
  ['foncés','fonces','Il a les yeux ~.','Des yeux très sombres.'],
  ['lisses','lisses','Elle a les cheveux ~.','Des cheveux droits et sans boucles.'],
  ['bouclés','boucles','Il a les cheveux ~.','Des cheveux qui forment des boucles.'],
])

export const character = cards('grammaire',[
  ['gentil','fle/lexique/gentil','Il est ~ avec ses voisins.','Il aide les autres avec plaisir.','lecture/gentil'],
  ['calme','fle/lexique/calme','Il reste ~ quand il y a du bruit.','Il parle et agit sans s’agiter.','presenter/calme'],
  ['timide','fle/lexique/timide','Il est ~ devant le groupe.','Il a du mal à parler aux autres.','lecture/timide'],
  ['patient','fle/lexique/patient','Il attend son tour. Il est ~.','Il sait attendre sans se fâcher.','lecture/patient'],
  ['impatient','fle/lexique/impatient','Il veut partir tout de suite. Il est ~.','Il a du mal à attendre.','lecture/impatient'],
  ['poli','fle/lexique/poli','Il dit merci. Il est ~.','Il dit bonjour et merci.','lecture/poli'],
  ['impoli','fle/lexique/impoli','Il coupe la parole. Il est ~.','Il parle sans respecter les autres.','lecture/impoli'],
  ['doux','fle/lexique/doux','Ce garçon est ~ avec les animaux.','Il agit avec délicatesse.','journee/doux'],
  ['nerveux','fle/lexique/nerveux','Il est ~ avant chaque visite.','Il a du mal à rester tranquille.'],
  ['joyeux','fle/lexique/joyeux','Mon ami rit souvent. Il est ~.','Il montre sa joie.','lecture/joyeux'],
  ['souriant','fle/famille/marc','Mon voisin est ~.','Il sourit souvent.'],
  ['travailleur','fle/lexique/travailleur','Ali est ~.','Il fait beaucoup d’efforts.'],
  ['serviable','/lib/images/vocabulaire/actions/aider-aux-devoirs.webp','Ce voisin ~ aide aux devoirs.','Il rend service aux autres.'],
  ['bavard','theorie/bavarder-dans-le-couloir-apres-le-cours','Ce garçon ~ parle toute la matinée.','Il parle beaucoup.'],
  ['attentif','communication/f10-06-un-adulte-ecoute-une-formatrice-dans-une-salle-de-cours','Cet homme ~ écoute la formatrice.','Il écoute avec soin.'],
])
export const extraCharacter = cards('grammaire',[
  ['généreux','theorie/detourees/donner-un-livre-a-lina','Il offre ses livres. Il est ~.','Il donne volontiers ce qu’il a.'],
  ['curieux','/lib/images/vocabulaire/actions/regarder-une-peinture.webp','Cet élève ~ pose beaucoup de questions.','Il veut découvrir de nouvelles choses.'],
  ['réservé','fle/lexique/adjectif-reserve','Il parle peu de sa vie. Il est ~.','Il garde ses pensées pour lui.'],
  ['sociable','fle/lexique/adjectif-sociable','Paul se fait vite des amis. Il est ~.','Il aime rencontrer les autres.','lecture/sociable'],
  ['discret','fle/lexique/adjectif-discret','Il ferme doucement la porte. Il est ~.','Il respecte la vie privée des autres.'],
  ['sérieux','fle/lexique/adjectif-serieux','Cet employé ~ vérifie chaque facture.','Il fait son travail avec soin.'],
  ['drôle','fle/lexique/adjectif-drole','Cet homme ~ fait rire son collègue.','Il fait rire les autres.'],
  ['courageux','fle/lexique/adjectif-courageux','Il a peur, mais il parle en public. Il est ~.','Il agit même quand il a peur.'],
  ['honnête','fle/lexique/adjectif-honnete','Elle rend le portefeuille. Elle est ~.','Elle dit la vérité et ne garde pas ce qui ne lui appartient pas.'],
  ['organisé','fle/lexique/adjectif-organise','Cet homme ~ classe ses papiers.','Il prépare son travail et range ses affaires.'],
  ['aimable','fle/lexique/adjectif-aimable','Cette vendeuse ~ accompagne la cliente.','Elle accueille les personnes avec gentillesse.'],
  ['extraverti','fle/lexique/sociable','Il parle facilement aux autres. Il est ~.','Il aime aller vers les autres.'],
]).map(card=>({...card,optional:true}))

export const feminine:Record<string,string>={
  corpulent:'corpulente',vieux:'vieille',beau:'belle',laid:'laide',joli:'jolie',négligé:'négligée',
  musclé:'musclée',grand:'grande',petit:'petite',gros:'grosse',âgé:'âgée',fort:'forte',élégant:'élégante',sportif:'sportive',
  réservé:'réservée',discret:'discrète',sérieux:'sérieuse',courageux:'courageuse',organisé:'organisée',
  généreux:'généreuse',bavard:'bavarde',curieux:'curieuse',attentif:'attentive',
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
