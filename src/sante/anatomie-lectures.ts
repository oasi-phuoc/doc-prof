import { ANATOMY_IMAGES, type AnatomyTopic } from './anatomie'
import type { SanteImage } from './pratique-types'

type Scene = {
  image: SanteImage
  sentences: readonly [first: string, second: string]
}

function scene(file: string, alt: string, first: string, second: string): Scene {
  return { image: { src: `${ANATOMY_IMAGES}texte/${file}.webp`, alt }, sentences: [first, second] }
}

const head = scene('bonnet', 'Une personne enfile un bonnet.',
  'Lina met le bonnet sur sa {tete}.', 'Le bonnet couvre la {tete} de Lina.')

const scenes: Record<AnatomyTopic, readonly Scene[]> = {
  corps: [
    head,
    scene('sangle', 'Un randonneur ajuste la bretelle de son sac.',
      'La bretelle du sac repose sur l’{epaule}.', 'Pour porter son sac, Lina ajuste la sangle sur son {epaule}.'),
    scene('bras-leve', 'Un élève lève le bras pour participer.',
      'Ilyas lève le {bras} pour demander la parole.', 'Le {bras} de l’élève monte au-dessus de sa tête.'),
    scene('coude-table', 'Un élève s’appuie sur une table, le bras plié.',
      'Mila pose le {coude} sur la table.', 'Le {coude} touche la table et l’avant-bras reste en l’air.'),
    scene('main-salut', 'Une personne salue en ouvrant la paume.',
      'Nina agite la {main} pour dire bonjour.', 'Pour saluer, Nina ouvre la {main} et la lève.'),
    scene('doigt-bouton', 'Une personne appuie sur un bouton avec son index.',
      'Yanis appuie sur le bouton avec un {doigt}.', 'Pour faire sonner la porte, Yanis pose un {doigt} sur le bouton.'),
    scene('ventre-respiration', 'Une personne place les mains sur son abdomen.',
      'Sara pose ses deux mains sur son {ventre} pour sentir son souffle.', 'Quand Sara inspire, son {ventre} se soulève sous ses mains.'),
    scene('dos-sac', 'Une personne porte un sac à deux bretelles.',
      'Jade porte son sac sur le {dos}.', 'Le sac de Jade se trouve derrière elle, contre son {dos}.'),
    scene('jambe-tendue', 'Une personne étend une jambe devant un banc.',
      'Assise sur le banc, Léa tend la {jambe} devant elle.', 'Léa garde une {jambe} tendue devant le banc.'),
    scene('genou-marche', 'Une personne monte une marche avec la jambe pliée.',
      'Pour monter la marche, Sam plie le {genou}.', 'La jambe de Sam se plie au niveau du {genou}.'),
    scene('pied-chaussure', 'Une personne enfile une basket.',
      'Hugo glisse son {pied} dans la chaussure.', 'La basket est ouverte pour laisser entrer le {pied}.'),
    scene('orteils-sandale', 'Les doigts du pied dépassent d’une sandale ouverte.',
      'Les {orteil:p} dépassent de la sandale.', 'Lina peut bouger ses {orteil:p} dans cette chaussure ouverte.'),
  ],
  visage: [
    head,
    scene('cheveux-brosse', 'Une personne se coiffe avec une brosse.',
      'Lina brosse ses {cheveux} pour les démêler.', 'Pour se coiffer, Lina passe la brosse dans ses {cheveux}.'),
    scene('visage-miroir', 'Une personne se lave au lavabo.',
      'Nora se lave le {visage} avec de l’eau.', 'Au lavabo, Nora rince tout son {visage}.'),
    scene('front-main', 'Une personne vérifie la température au-dessus des sourcils.',
      'La main se pose sur le {front}, au-dessus des sourcils.', 'Pour vérifier la température, on touche le {front}.'),
    scene('oeil-clin', 'Une personne fait un clin d’œil.',
      'Nora ferme un {oeil} pour faire un signe.', 'Nora garde un {oeil} ouvert et ferme l’autre.'),
    scene('yeux-lunettes', 'Une personne met des lunettes.',
      'Les verres des lunettes sont placés devant les {yeux}.', 'Sam met ses lunettes pour mieux voir avec ses {yeux}.'),
    scene('cils-mascara', 'Une personne applique du mascara.',
      'Inès met du mascara sur ses {cils}.', 'Le mascara colore les {cils} au bord de la paupière.'),
    scene('sourcils-surprise', 'Une personne exprime sa surprise par le regard.',
      'Mila lève les {sourcils} quand elle est surprise.', 'Les {sourcils} de Mila remontent au-dessus des yeux.'),
    scene('nez-fleur', 'Une personne sent une fleur.',
      'Inès sent la fleur avec son {nez}.', 'Inès approche la fleur de son {nez} pour sentir son odeur.'),
    scene('oreilles-casque', 'Une personne met un casque audio.',
      'Léa pose le casque sur ses {oreilles}.', 'Le casque couvre les deux {oreilles} de Léa.'),
    scene('joues-gonflees', 'Une personne retient de l’air dans la bouche.',
      'Mia garde de l’air dans la bouche et gonfle ses {joues}.', 'Les {joues} de Mia deviennent rondes quand elle garde l’air dans sa bouche.'),
    scene('bouche-bailler', 'Une personne bâille.',
      'Sami ouvre grand la {bouche} pour bâiller.', 'Quand Sami bâille, sa {bouche} est ouverte.'),
    scene('dents-brosse', 'Une personne utilise une brosse à dents.',
      'Après le repas, Léa se brosse les {dents}.', 'La brosse passe sur les {dents} de Léa.'),
    scene('langue-gouter', 'Une personne goûte une cuillère de soupe.',
      'Nora reconnaît le goût de la soupe avec sa {langue}.', 'La pointe de la {langue} touche la soupe.'),
    scene('levres-baume', 'Une personne applique un baume.',
      'Jade met du baume sur ses {levres}.', 'Jade passe le baume sur les {levres} pour les protéger.'),
    scene('cou-echarpe', 'Une personne enroule une écharpe.',
      'Sara met son écharpe autour du {cou}.', 'Quand il fait froid, l’écharpe protège le {cou} de Sara.'),
    scene('menton-main', 'Une personne appuie le bas de son visage sur sa main.',
      'Pour réfléchir, Sam pose le {menton} sur sa main.', 'La main soutient le {menton}, juste sous la bouche.'),
  ],
  organes: [
    scene('cerveau-cours', 'Une main montre une maquette rose avec des replis.',
      'La maquette du {cerveau} montre l’organe qui aide à penser.', 'Sur cette maquette, on voit les replis du {cerveau}.'),
    scene('coeur-cours', 'Une main présente une maquette rouge avec des vaisseaux.',
      'Le modèle du {coeur} montre l’organe qui pousse le sang dans le corps.', 'La maquette montre les vaisseaux qui entrent dans le {coeur} ou en sortent.'),
    scene('poumons-cours', 'Une main montre une paire d’organes reliés à un tube ramifié.',
      'Sur le modèle, l’air arrive dans les {poumons} par la trachée.', 'Cette maquette des {poumons} aide à comprendre comment on respire.'),
    scene('foie-cours', 'Une main montre une grande maquette brun rouge.',
      'Ce modèle représente le {foie}, qui produit la bile.', 'Le {foie} montré ici se trouve surtout à droite, sous les côtes.'),
    scene('estomac-cours', 'Une main montre une maquette en forme de poche.',
      'La poche en forme de J représente l’{estomac}.', 'L’{estomac} montré ici mélange les aliments avec des sucs digestifs.'),
    scene('reins-cours', 'Une main montre deux maquettes en forme de haricot.',
      'Les deux organes en forme de haricot sont les {reins}.', 'Sur cette maquette des {reins}, on voit les tubes qui emportent l’urine vers la vessie.'),
    scene('intestin-grele-cours', 'Une main montre une maquette formée de nombreuses boucles fines.',
      'Les boucles fines de cette maquette représentent l’{intestin-grele}.', 'L’{intestin-grele} montré ici forme un long tube qui absorbe des nutriments.'),
    scene('gros-intestin-cours', 'Une main montre une maquette en forme de cadre épais.',
      'Le tube épais forme le cadre du {gros-intestin}.', 'Le {gros-intestin} montré ici récupère une partie de l’eau.'),
    scene('vessie-cours', 'Une main montre une poche arrondie reliée à de petits tubes.',
      'La poche ronde au centre de la maquette est la {vessie}.', 'Cette maquette de la {vessie} montre où l’urine est gardée avant d’être évacuée.'),
    scene('rate-cours', 'Une main montre une petite maquette ovale de couleur violette.',
      'Cette maquette ovale représente la {rate}.', 'La {rate} présentée ici se trouve à gauche, près de l’estomac.'),
  ],
}

function readingsFor(topic: AnatomyTopic) {
  const bank = scenes[topic]
  return Array.from({ length: 25 }, (_, variant) => {
    const stride = Math.floor(variant / bank.length) + 1
    return Array.from({ length: 4 }, (_, row) => {
      const { image, sentences } = bank[(variant + row * stride) % bank.length]!
      return { sentence: sentences[(variant + row) % 2]!, image }
    })
  })
}

export const anatomyReadings = {
  corps: readingsFor('corps'),
  visage: readingsFor('visage'),
  organes: readingsFor('organes'),
}
