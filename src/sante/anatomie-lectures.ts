import type { AnatomyTopic } from './anatomie'
import type { SanteImage } from './pratique-types'

const image = (path: string, alt: string): SanteImage => ({ src: '/lib/images/' + path + '.webp', alt })
const anatomy = (name: string, alt: string) => image('sante/anatomie/' + name, alt)
const scene = (name: string, alt: string) => anatomy('lecture-' + name, alt)
const action = (name: string, alt: string) => image('tcf/catalogue/actions/' + name, alt)
const gesture = (name: string, alt: string) => image('gattegno/verbe-' + name, alt)

const teacher = scene('portrait-professeure', 'Une professeure sourit.')
const mirror = image('grammaire/theorie/kenza-se-prepare-devant-le-miroir', 'Une personne se prépare devant le miroir.')
const drawing = scene('dessin-visage', 'Une personne esquisse un portrait au crayon.')
const cold = scene('profil-hiver', 'Une femme porte un bonnet et une écharpe.')
const cup = scene('boire-tasse', 'Une femme boit dans une tasse.')
const older = anatomy('visage-age', 'Une femme âgée sourit.')
const smiling = anatomy('visage-jeune', 'Portrait d’un jeune adulte qui sourit.')
const face = anatomy('visage-adulte', 'Portrait d’un homme adulte vu de face.')
const makeup = gesture('se-maquiller', 'Une personne se maquille devant un miroir.')
const brush = image('tcf/catalogue/ajouts-20261117/actions/se-brosser-les-dents-devant-le-miroir', 'Une personne se brosse les dents devant le miroir.')
const soup = image('tcf/catalogue/ajouts-20261117/actions/servir-la-soupe-a-la-louche', 'Une personne remplit un bol de soupe.')
const athlete = scene('sport-samir', 'Un adulte lève un bras et plie un genou.')
const warmup = scene('echauffement', 'Une sportive s’échauffe debout.')
const backpack = scene('sac-marche', 'Un homme avec un sac à dos monte une marche.')
const writing = scene('ecrire-main', 'Une femme écrit à une table.')
const standing = anatomy('corps-avant', 'Une femme debout, vue de face.')
const back = anatomy('corps-dos', 'Un homme debout, vu de dos.')
const olderBody = anatomy('corps-avant-age', 'Un homme âgé debout.')
const drying = gesture('se-secher', 'Une personne se sèche avec une serviette.')
const handUp = action('lever-la-main', 'Une personne lève la main.')
const shoes = image('grammaire/communication/i4-09-une-cliente-essaie-des-chaussures-dans-un-magasin', 'Une personne essaie une chaussure.')
const running = action('courir', 'Une personne court.')
const torso = anatomy('organes-modele', 'Illustration anatomique du tronc et de la tête.')
const kidneys = anatomy('organes-reins', 'Illustration des reins et des voies urinaires.')

export const originalReadingImages: Record<AnatomyTopic, readonly SanteImage[]> = {
  corps: [athlete, warmup, standing, backpack, writing, drying, warmup, shoes, handUp, backpack],
  visage: [teacher, mirror, drawing, cold, cup, older, makeup, soup, smiling, drawing],
  organes: [torso, torso, torso, running, torso, torso, torso, torso, torso, torso],
}

export const extraAnatomyReadings: Record<AnatomyTopic, readonly (readonly [string, SanteImage])[]> = {
  corps: [
    ['Dans la classe, Zoé lève la {main}. Son {bras} monte au-dessus de sa {tete}. Elle attend avant de parler.', handUp],
    ['Je regarde la sportive. Elle écarte les {jambe:p}. Elle garde les {pied:p} au sol et pose une {main} sur chaque {genou}.', warmup],
    ['Yanis porte un sac. Les bretelles reposent sur ses {epaule:p}. Le sac touche son {dos}. Il le tient avec une {main} quand il monte.', backpack],
    ['Au magasin, Salomé essaie une chaussure. Elle plie un {genou}. Elle glisse son {pied} dans la chaussure. Il reste de la place devant ses {orteil:p}.', shoes],
    ['Pour recopier un mot, je pose le {coude} sur la table. Je tiens le stylo avec les {doigt:p}. Ma {main} avance sur le papier.', writing],
    ['Le modèle se tourne. Je vois son {dos} et ses deux {epaule:p}. Ses {bras:p} pendent le long du corps et ses {pied:p} restent immobiles.', back],
    ['La personne se tient droite. Sa {tete} est au-dessus des {epaule:p}. Son {ventre} est à l’avant et ses {jambe:p} soutiennent le corps.', standing],
    ['Le sportif plie un {coude}. Sa {main} est près de la {tete}. Il plie aussi le {genou} de l’autre côté.', athlete],
    ['À la sortie de la douche, je prends la serviette avec une {main}. Je sèche mes {epaule:p}, mes {bras:p} et mes {jambe:p}.', drying],
    ['Je dessine la silhouette d’un homme âgé. Les {genou:p} se trouvent au milieu des {jambe:p}. Les {pied:p} sont tout en bas.', olderBody],
    ['Lina monte sur la pointe des {pied:p}. Elle garde le {dos} droit. Puis elle plie les {genou:p} et repose les talons.', warmup],
    ['Quand je cours, mes {bras:p} bougent en même temps que mes {jambe:p}. Mon {coude} est plié. À chaque pas, un {pied} touche le sol.', running],
    ['Milo prend appui sur une {jambe}. Il pose l’autre {pied} sur la marche. Il plie son {genou} pour monter.', backpack],
    ['Une élève met ses deux {pied:p} sous la table. Elle pose une {main} près du cahier. De l’autre, elle guide le crayon avec ses {doigt:p}.', writing],
    ['Je montre le corps à une amie. Je désigne le {ventre} à l’avant. Elle montre un {bras}, une {jambe} puis un {pied}.', standing],
  ],
  visage: [
    ['Avant de sortir, Hugo se regarde. Un {cheveux:s} tombe sur son {front}. Il le repousse et ouvre grand les {yeux}.', mirror],
    ['Maya dessine un portrait. Elle place les {yeux} au-dessus du {nez}. La {bouche} est plus bas, juste au-dessus du {menton}.', drawing],
    ['On voit bien le sourire de la professeure. Ses {levres} s’ouvrent et ses {dents} apparaissent. Ses {joues} remontent un peu.', teacher],
    ['Un vent froid souffle. L’écharpe protège le {cou}. Le bonnet descend sur les {oreilles}. Le nez et les {joues} restent à l’air.', cold],
    ['Avant la photo, Adam relève la {tete}. Il ouvre les {yeux} et avance un peu le {menton}. Puis il ferme la {bouche}.', face],
    ['La femme âgée sourit. Des rides se forment au coin des {yeux} et sur son {front}. Ses {cheveux} sont gris.', older],
    ['On boit du thé à petites gorgées. Le bord de la tasse touche les {levres}. Quand la tasse descend, on voit le {menton} et la {bouche}.', cup],
    ['Sam se prépare pour une fête. Il colore ses {levres}. Il met un peu de rose sur les {joues}, puis il brosse ses {sourcils}.', makeup],
    ['À la salle de bain, je prends une brosse. J’ouvre la {bouche}. Je brosse mes {dents} puis je rince ma {langue}.', brush],
    ['Au repas, Nino approche le bol de son {visage}. Il sent la soupe avec son {nez}. Sa {langue} lui permet de goûter.', soup],
    ['Sur une photo, le garçon montre ses {dents} en souriant. Ses {joues} se soulèvent. Ses {levres} restent ouvertes.', smiling],
    ['Je précise le dessin. Les {sourcils} sont au-dessus des {yeux}. Les {cils} bordent les paupières. Le {front} est plus haut.', drawing],
    ['La professeure déplace ses {cheveux} derrière les {oreilles}. On voit mieux ses {joues} et la forme de son {visage}.', teacher],
    ['Dans le miroir, une personne regarde son {oeil}. Elle écoute un bruit avec ses {oreilles}. Puis elle tourne le {cou}.', mirror],
    ['Pour exprimer la surprise, je lève les {sourcils}. J’ouvre la {bouche}. Le {front} se plisse et les {yeux} s’ouvrent grand.', drawing],
  ],
  organes: [
    ['Sur le schéma, je pars du cou et je descends. Je vois les {poumons} dans la poitrine, le {coeur} entre eux et le {foie} sous les côtes.', torso],
    ['La {vessie} garde l’urine. Deux petits tubes y amènent l’urine depuis les {reins}.', kidneys],
    ['Novak montre le trajet d’un repas. Après l’{estomac}, les aliments arrivent dans l’{intestin-grele}, puis dans le {gros-intestin}.', torso],
    ['Lina a couru jusqu’au portail. Son {coeur} bat vite et ses {poumons} font entrer de l’air. Son {cerveau} coordonne les pas.', running],
    ['Pour trouver la {vessie}, regarde le bas de l’image. Repère ensuite les {reins} plus haut, un de chaque côté.', kidneys],
    ['Les muscles travaillent pendant l’effort. Le {coeur} leur envoie du sang. Les {poumons} aident à fournir de l’oxygène et le {cerveau} commande les mouvements.', running],
    ['Dans le ventre, le {foie} est surtout à droite. La {rate} est à gauche, près de l’{estomac}.', torso],
    ['La professeure suit le bord du {gros-intestin}. Elle montre les boucles de l’{intestin-grele} à l’intérieur, puis l’{estomac} plus haut.', torso],
    ['Le {cerveau} est protégé dans la tête. Plus bas, le {coeur} et les {poumons} se trouvent dans la poitrine.', torso],
    ['Pendant la digestion, l’{estomac} mélange le repas. Le {foie} produit la bile. L’{intestin-grele} récupère des nutriments.', torso],
    ['Les {reins} filtrent le sang. L’urine descend dans deux tubes jusqu’à la {vessie}.', kidneys],
    ['Je montre le chemin de l’air sur le dessin. L’air entre dans les {poumons}. Le {coeur} fait circuler le sang, y compris vers le {cerveau}.', torso],
    ['Sous les côtes, à gauche, je trouve la {rate}. Plus près du centre, je vois l’{estomac}. Le {foie} occupe une grande place du côté droit.', torso],
    ['Le {gros-intestin} entoure une partie de l’{intestin-grele}. En haut, je repère l’{estomac}. Il reçoit le repas après l’œsophage.', torso],
    ['Le médecin compare deux organes en forme de haricot. Ce sont les {reins}. Il montre où arrive l’urine, dans la {vessie}.', kidneys],
  ],
}
