import { lines, series, task, place, noun, join, cap } from './support'

const body = lines(`
genou*genoux*plie*pour descendre|bras*bras*lève*pour attraper le ballon|œil*yeux*ferme*au soleil|main*mains*montre*au médecin|pied*pieds*pose*sur la marche
jambe*jambes*tends*sur le tapis|épaule*épaules*baisse*pour me détendre|coude*coudes*protège*à vélo|oreille*oreilles*couvre*contre le bruit|cheville*chevilles*masse*après la marche
dent*dents*brosse*avant le coucher|joue*joues*sèche*après la pluie|doigt*doigts*tape*sur la table|orteil*orteils*bouge*dans le sable|sourcil*sourcils*fronce*pour lire
poignet*poignets*tourne*avant le tennis|talon*talons*décolle*du sol|lèvre*lèvres*serre*pour ne pas rire|pouce*pouces*lève*pour dire oui|cuisse*cuisses*muscle*à vélo
mollet*mollets*masse*après la course|paume*paumes*ouvre*vers le haut|hanche*hanches*bouge*en musique|ongle*ongles*coupe*avec des ciseaux|poumon*poumons*remplis*avec de l’air
main*mains*lave*avant de manger|genou*genoux*pose*sur le coussin|œil*yeux*ouvre*au réveil|pied*pieds*essuie*sur le paillasson|bras*bras*croise*devant la poitrine
épaule*épaules*hausse*sans répondre|jambe*jambes*plie*sur le siège|oreille*oreilles*bouche*au concert|cheville*chevilles*protège*avec des bottes|doigt*doigts*passe*dans mes cheveux
dent*dents*montre*au dentiste|coude*coudes*pose*sur le bureau|lèvre*lèvres*protège*avec du baume|joue*joues*gonfle*pour faire rire|poignet*poignets*cache*sous les manches
talon*talons*rapproche*pour danser|pouce*pouces*pose*sur le clavier|orteil*orteils*plie*pour tenir la serviette|mollet*mollets*étire*contre le mur|ongle*ongles*décore*avec du vernis
sourcil*sourcils*lève*de surprise|paume*paumes*frotte*pour avoir chaud|hanche*hanches*tourne*en rythme|cuisse*cuisses*protège*avec un pantalon épais|bras*bras*balance*en marchant`)
const eyes = lines(`
Le vent pique|Le bébé ouvre|Le médecin examine|Le savon brûle|Le clown cache
La poussière irrite|La lumière fatigue|Le chat ferme|La fumée fait pleurer|Les lunettes protègent
Le peintre dessine|La fille se maquille|Le soleil gêne|Le nageur se rince|La poupée bouge
Le garçon montre|Le masque couvre|La dame se soigne|Le chapeau protège|Le photographe regarde
Le chien lève|La crème pique|Le père nettoie|Le foulard cache|Le médecin éclaire
La lampe éblouit|Le bébé se frotte|Le miroir reflète|La mère essuie|Une larme mouille
Le crayon souligne|L’enfant colorie|La skieuse protège|Un bandeau couvre|Le client ferme
La frange cache|La chanteuse ferme|Le patient ouvre|Le sable fait mal à|La balle touche
La cuisinière plisse|Le médecin teste|Le shampoing irrite|Le bébé cligne de|L’infirmière lave
Le soleil fait mal à|Le père embrasse|La main protège|Le moniteur observe|Le froid fait pleurer`)
const eyeEnds = lines(`
sur le quai|dans son berceau|avec une lampe|sous la douche|avec son chapeau
sur le chantier|après deux heures de lecture|près du poêle|devant le feu|au laboratoire
sur le portrait|avant la fête|sur la neige|après la piscine|quand on la couche
sur le dessin|en avion|avec des gouttes|au bord du lac|du modèle
vers la porte|près du nez|du bébé|du pirate|pour le contrôle
au réveil|avec ses poings|de la cliente|de sa fille|sur la photo
du personnage|du poisson|avec un masque|pendant le jeu|chez le coiffeur
sur le portrait de Léa|pendant le refrain|pour lire les lettres|à la plage|du gardien
en coupant un oignon|à l’école|pendant le bain|en souriant|avec une compresse
à midi|de son fils|contre les branches|des élèves|sur le vélo`)
const accidents = lines(`
en sortant du bus|pendant le match|sur une plaque de glace|en ratant la marche|à vélo près du lac
en portant les cartons|sur un tapis mouillé|en jouant au ballon|dans les escaliers|en courant vers le train
pendant le cours de ski|en sautant du banc|dans la cour de l’école|en descendant la pente|contre le bord du lit
en marchant sur une pierre|sur le dos au judo|en quittant la douche|en cueillant des pommes|sur le sable
en reculant dans le garage|près du passage piéton|en montant sur la chaise|à la patinoire|dans la neige profonde
en ouvrant la fenêtre|en tirant la valise|pendant la danse|en glissant sur une feuille|sur le chemin du travail
en enjambant un sac|à la sortie du cinéma|en skate au parc|en changeant de direction|dans un trou
en descendant du bateau|sur le quai de Sion|en poussant le vélo|pendant la promenade du chien|en grimpant dans un arbre
au réveil dans la chambre|pendant le déménagement|en évitant une voiture|sur le sol de la cuisine|en passant sous la barrière
au début de la course|en portant les courses|sur le pont en bois|en glissant dans la baignoire|pendant la récréation`)
const pain = lines(`
m genou|m dos|p yeux|f main|m pied|f jambe|f tête|m coude|f oreille|f cheville
q dents|f joue|m doigt|p orteils|m cou|m poignet|m talon|f lèvre|m pouce|f cuisse
m mollet|f poitrine|f hanche|m bras|m ventre|p pieds|p genoux|m œil|f gorge|q épaules
f nuque|q jambes|q oreilles|q chevilles|p doigts|f dent|p coudes|q lèvres|m front|p poignets
p talons|f épaule|m orteil|p mollets|m nez|m menton|q mains|q hanches|q cuisses|p bras`)
const female = 'main jambe épaule oreille cheville dent joue lèvre cuisse paume hanche'.split(' ')
export const anatomy = [
  series(
    'monCorps',
    'Une main, les mains. Un genou, les genoux. Un bras, les bras.',
    'Décrivez un geste avec les deux côtés du corps.',
    body,
    (s) => {
      const [one, many, v, end] = s.split('*')
      const start = (/^[aeioué]/.test(v) ? 'J’' : 'Je ') + v + ' '
      const object = join(/^[oœé]/.test(one) ? 'l’' : female.includes(one) ? 'la' : 'le', one)
      return task(
        start + '[les ' + many + '] ' + end + '.',
        ['le ' + many, 'la ' + many],
        start + object + ' ' + end + '.',
        'Mettez « ' + object + ' » au pluriel.',
        '« ' + start + object + ' ' + end + '. » Comment faire ce geste des deux côtés ?',
        'Pluriel',
        'Le pluriel de « ' + object + ' » est « les ' + many + ' ».',
      )
    },
  ),
  series(
    'monVisage',
    'Un œil devient les yeux. À l’œil devient aux yeux.',
    'Parlez des deux yeux.',
    eyes,
    (s, i) => {
      const prep = s.endsWith(' à') ? 'à' : s.endsWith(' de') ? 'de' : ''
      const start = prep ? s.slice(0, -prep.length) : s + ' '
      const a = prep === 'à' ? 'aux' : prep ? 'des' : 'les'
      const end = ' ' + eyeEnds[i] + '.'
      return task(
        start + '[' + a + ' yeux]' + end,
        [a + ' œil', a + ' œils'],
        s + ' l’œil' + end,
        'Parlez des deux yeux.',
        '« ' + s + ' l’œil' + end + ' » Comment parler des deux yeux à la fois ?',
        'Pluriel',
      )
    },
  ),
  series(
    'a1-l13',
    'J’ai mal au dos, à la tête, à l’oreille ou aux pieds.',
    'Indiquez la douleur avec avoir mal.',
    pain,
    (s, i) => {
      const { name, d } = noun(s)
      const event = cap(accidents[i])
      const start = event + ', ' + ['j’ai', 'il a', 'elle a', 'tu as'][i % 4] + ' mal '
      return task(
        start + '[' + place[d] + ']' + (d === 3 ? '' : ' ') + name + '.',
        place.filter((w) => w !== place[d]),
        start + '• ' + name,
        'Complétez avec au, à la, à l’ ou aux.',
        event + ' • ' + name + '. Comment indiquer la douleur avec « ' + ['Je', 'Il', 'Elle', 'Tu'][i % 4] + ' » ?',
        undefined,
        'On dit « mal ' + join(place[d], name) + ' ».',
      )
    },
  ),
  series(
    'blessures',
    'Il est tombé. Elle est tombée. Ils sont tombés. Elles sont tombées.',
    'Racontez cette chute.',
    accidents,
    (s, i) => {
      const n = i % 4
      const who = [
        'Le garçon',
        'Ma voisine',
        'Les enfants',
        'Mes sœurs',
        'Un ami',
        'La skieuse',
        'Deux frères',
        'Elles',
        'Mon père',
        'Une passante',
        'Ils',
        'Les filles',
        'Le petit',
        'Elle',
        'Mes amis',
        'Deux touristes suisses',
      ][i % 16]
      const start = who + (n < 2 ? ' est ' : ' sont ')
      const a = ['tombé', 'tombée', 'tombés', 'tombées']
      return task(
        start + '[' + a[n] + '] ' + s + '.',
        a.filter((w) => w !== a[n]),
        who + ' tombe' + (n > 1 ? 'nt' : '') + ' ' + s + '.',
        'Racontez la chute au passé.',
        who + ' • chute ' + s + '. Que s’est-il passé ?',
      )
    },
  ),
]
