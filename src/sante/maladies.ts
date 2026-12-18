import type { MathTheoryLesson } from '@/math/theory-lessons'

export const SANTE_DISEASES_TOPIC = 'sante-maladies'
export const SANTE_DISEASES_THEORY = 'sante-maladies-symptomes-theorie-a1'

const scenes = '/lib/images/sante/symptomes/'

export const santeSymptoms = [
  { id: 'nez-bouche', label: 'le nez bouché', gender: 'm', text: 'J’ai de la peine à respirer par le nez.', image: `${scenes}nez-bouche.webp`, alt: 'Une femme se pince le haut du nez et respire par la bouche.' },
  { id: 'nez-qui-coule', label: 'le nez qui coule', gender: 'm', text: 'Du liquide sort de mon nez. Je me mouche souvent.', image: `${scenes}nez-qui-coule.webp`, alt: 'Un homme tient un mouchoir sous son nez.' },
  { id: 'eternuements', label: 'les éternuements', gender: 'm', text: 'L’air sort d’un coup par mon nez et ma bouche.', image: `${scenes}eternuements.webp`, alt: 'Une femme éternue dans son coude.' },
  { id: 'toux', label: 'la toux', gender: 'f', text: 'Ma gorge me gêne et je tousse.', image: '/lib/images/grammaire/fle/parcours/a2-mot-toux.webp', alt: 'Une personne tousse.' },
  { id: 'fievre', label: 'la fièvre', gender: 'f', text: 'La température de mon corps monte.', image: '/lib/images/grammaire/fle/parcours/a2-mot-fievre.webp', alt: 'Une personne vérifie sa température avec un thermomètre.' },
  { id: 'gorge', label: 'le mal de gorge', gender: 'm', text: 'J’ai mal à la gorge, surtout quand j’avale.', image: '/lib/images/fle/parcours/sante-gorge.webp', alt: 'Un homme pose la main sur sa gorge.' },
  { id: 'fatigue', label: 'la fatigue', gender: 'f', text: 'Je manque d’énergie. J’ai besoin de me reposer.', image: '/lib/images/grammaire/theorie/source/etre-fatiguee.webp', alt: 'Une femme fatiguée est assise sur une chaise.' },
  { id: 'courbatures', label: 'les courbatures', gender: 'f', text: 'Mes muscles me font mal. Par exemple, dans les bras ou les jambes.', image: `${scenes}courbatures.webp`, alt: 'Un homme se masse le bras et la cuisse.' },
  { id: 'ventre', label: 'le mal de ventre', gender: 'm', text: 'J’ai mal au ventre. Parfois, la douleur vient et repart.', image: `${scenes}ventre.webp`, alt: 'Une personne tient son ventre.' },
  { id: 'nausee', label: 'la nausée', gender: 'f', text: 'J’ai envie de vomir.', image: `${scenes}nausee.webp`, alt: 'Une personne a l’air nauséeuse.' },
  { id: 'vomissement', label: 'le vomissement', gender: 'm', text: 'Ce qui est dans mon estomac ressort par la bouche.', image: `${scenes}vomissement.webp`, alt: 'Un homme se penche au-dessus d’un lavabo parce qu’il se sent mal.' },
  { id: 'diarrhee', label: 'la diarrhée', gender: 'f', text: 'Je vais souvent aux toilettes. Mes selles sont liquides.', image: `${scenes}diarrhee.webp`, alt: 'Une femme se dirige rapidement vers les toilettes en tenant son ventre.' },
  { id: 'odorat', label: 'la perte de l’odorat', gender: 'f', text: 'Je ne sens plus les odeurs. Par exemple, je ne sens plus l’odeur d’une orange.', image: `${scenes}odorat.webp`, alt: 'Une femme approche un morceau d’orange de son nez.' },
  { id: 'oreille', label: 'le mal d’oreille', gender: 'm', text: 'J’ai mal à l’intérieur de l’oreille.', image: `${scenes}oreille.webp`, alt: 'Une femme pose sa main sur son oreille.' },
  { id: 'boutons', label: 'les boutons', gender: 'm', text: 'De petites bosses apparaissent sur ma peau.', image: `${scenes}boutons.webp`, alt: 'De petits boutons roses apparaissent sur le haut d’un bras.' },
  { id: 'demangeaisons', label: 'les démangeaisons', gender: 'f', text: 'Ma peau me gratte.', image: `${scenes}demangeaisons.webp`, alt: 'Un homme se gratte le bras.' },
  { id: 'yeux', label: 'l’irritation des yeux', gender: 'f', text: 'Mes yeux piquent ou pleurent.', image: `${scenes}yeux.webp`, alt: 'Une femme approche un mouchoir de son œil qui pleure.' },
  { id: 'tete', label: 'le mal de tête', gender: 'm', text: 'J’ai mal à la tête. La douleur peut être plus forte d’un côté.', image: `${scenes}migraine.webp`, alt: 'Une femme ferme les yeux et tient une tempe.' },
  { id: 'souffle', label: 'le manque de souffle', gender: 'm', text: 'J’ai du mal à respirer.', image: `${scenes}respirer.webp`, alt: 'Un homme pose une main sur son thorax pendant qu’il respire.' },
  { id: 'lumiere', label: 'la gêne à la lumière', gender: 'f', text: 'La lumière forte me gêne. Je préfère rester dans la pénombre.', image: `${scenes}lumiere.webp`, alt: 'Un homme protège ses yeux de la lumière qui entre par la fenêtre.' },
  { id: 'pression-visage', label: 'la pression dans le visage', gender: 'f', text: 'Je sens une pression autour du nez ou sous les yeux.', image: `${scenes}pression-visage.webp`, alt: 'Une femme appuie doucement sur ses joues, près du nez.' },
  { id: 'oeil-rouge', label: 'l’œil rouge', gender: 'm', text: 'Le blanc de mon œil devient rouge.', image: `${scenes}oeil-rouge.webp`, alt: 'Le blanc d’un œil est rouge.' },
] as const

type SymptomId = (typeof santeSymptoms)[number]['id']
const symptomsById = new Map(santeSymptoms.map((symptom) => [symptom.id, symptom]))

export const santeDiseases: ReadonlyArray<{ id: string; name: string; image: string; audio?: string; symptoms: SymptomId[] }> = [
  { id: 'rhume', name: 'Le rhume', image: `${scenes}nez-bouche.webp`, audio: 'rhume', symptoms: ['nez-bouche', 'nez-qui-coule', 'eternuements'] },
  { id: 'grippe', name: 'La grippe', image: '/lib/images/grammaire/fle/parcours/a2-mot-fievre.webp', audio: 'grippe', symptoms: ['fievre', 'fatigue', 'courbatures', 'toux'] },
  { id: 'gastro-enterite', name: 'La gastro-entérite', image: `${scenes}ventre.webp`, symptoms: ['ventre', 'nausee', 'vomissement', 'diarrhee'] },
  { id: 'angine', name: 'L’angine', image: '/lib/images/fle/parcours/sante-gorge.webp', symptoms: ['gorge', 'fievre'] },
  { id: 'covid-19', name: 'Le Covid-19', image: `${scenes}odorat.webp`, symptoms: ['toux', 'fievre', 'fatigue', 'odorat'] },
  { id: 'otite', name: 'L’otite', image: `${scenes}oreille.webp`, symptoms: ['oreille', 'fievre'] },
  { id: 'varicelle', name: 'La varicelle', image: `${scenes}boutons.webp`, symptoms: ['boutons', 'demangeaisons', 'fievre'] },
  { id: 'allergie', name: 'L’allergie saisonnière', image: `${scenes}yeux.webp`, audio: 'allergie', symptoms: ['eternuements', 'nez-qui-coule', 'yeux'] },
  { id: 'bronchite', name: 'La bronchite', image: '/lib/images/grammaire/fle/parcours/a2-mot-toux.webp', symptoms: ['toux', 'souffle', 'fatigue'] },
  { id: 'migraine', name: 'La migraine', image: `${scenes}migraine.webp`, symptoms: ['tete', 'lumiere', 'nausee'] },
  { id: 'sinusite', name: 'La sinusite', image: `${scenes}pression-visage.webp`, symptoms: ['pression-visage', 'nez-bouche', 'odorat'] },
  { id: 'conjonctivite', name: 'La conjonctivite', image: `${scenes}oeil-rouge.webp`, symptoms: ['oeil-rouge', 'yeux'] },
]

export const symptomArticlePhrases = [
  ['Eva dort mal parce que ', 'le nez bouché', ' la gêne.'],
  ['Depuis ce matin, ', 'le nez qui coule', ' oblige Sami à se moucher souvent.'],
  ['Chez Noé, ', 'les éternuements', ' commencent quand il sort au parc.'],
  ['La nuit, ', 'la toux', ' réveille Lina plusieurs fois.'],
  ['L’infirmière surveille ', 'la fièvre', ' avec un thermomètre.'],
  ['En avalant sa soupe, Adam sent que ', 'le mal de gorge', ' revient.'],
  ['Après le repas, ', 'la fatigue', ' oblige Inès à se reposer.'],
  ['Quand Malo monte les marches, ', 'les courbatures', ' lui font mal aux jambes.'],
  ['Après le repas, ', 'le mal de ventre', ' revient par moments.'],
  ['Dans le bus, ', 'la nausée', ' donne à Pilar envie de vomir.'],
  ['Le médecin demande si ', 'le vomissement', ' a eu lieu avant ou après le repas.'],
  ['Depuis hier, ', 'la diarrhée', ' oblige Rita à aller souvent aux toilettes.'],
  ['Paul ne sent plus le café et signale ', 'la perte de l’odorat', ' à son médecin.'],
  ['La petite dit que ', 'le mal d’oreille', ' l’empêche de dormir.'],
  ['Sur le bras de Maya, ', 'les boutons', ' forment de petites bosses roses.'],
  ['Le soir, ', 'les démangeaisons', ' donnent à Tom envie de se gratter le bras.'],
  ['Après avoir passé du temps dans la poussière, ', 'l’irritation des yeux', ' fait pleurer Samira.'],
  ['Pendant le cours, ', 'le mal de tête', ' empêche Luis de se concentrer.'],
  ['Dans l’escalier, ', 'le manque de souffle', ' oblige Amir à faire une pause pour respirer.'],
  ['Près de la fenêtre, ', 'la gêne à la lumière', ' pousse Sarah à fermer le rideau.'],
  ['Lola montre ses joues pour expliquer ', 'la pression dans le visage', ' qu’elle ressent.'],
  ['Ce matin, ', 'l’œil rouge', ' de Mehdi est plein de larmes.'],
  ['Chez Lina, ', 'le rhume', ' commence par un nez qui coule.'],
  ['Cette semaine, ', 'la grippe', ' donne à Hugo de la fièvre et des courbatures.'],
  ['Le médecin dit que ', 'la gastro-entérite', ' explique les nausées et la diarrhée de Zoé.'],
  ['Le médecin pense que ', 'l’angine', ' explique pourquoi Ana a mal quand elle avale.'],
  ['Nour fait un test pour savoir si elle a ', 'le Covid-19', '.'],
  ['Le pédiatre dit que ', 'l’otite', ' explique le mal d’oreille de Mia.'],
  ['Chez Léo, ', 'la varicelle', ' provoque des boutons qui grattent.'],
  ['Au printemps, ', 'l’allergie saisonnière', ' fait éternuer Emma.'],
  ['Depuis plusieurs jours, ', 'la bronchite', ' fait tousser Karim.'],
  ['Quand ', 'la migraine', ' revient, Élodie se repose dans une pièce sombre.'],
  ['Chez David, ', 'la sinusite', ' s’accompagne d’un nez bouché et d’une pression sous les yeux.'],
  ['Le médecin explique que ', 'la conjonctivite', ' rend l’œil de Jade rouge.'],
] as const

export function selectedSanteDiseases(ids?: readonly string[]) {
  const selected = santeDiseases.filter(({ id }) => ids?.includes(id))
  return selected.length ? selected : santeDiseases.slice(0, 1)
}

export function diseaseLessons(ids?: readonly string[]): MathTheoryLesson[] {
  return selectedSanteDiseases(ids).map(({ name, symptoms }) => ({
    title: name, heading: name, goal: '', steps: [], example: '', visualAlt: '', hideVisual: true,
    words: symptoms.map((id) => {
      const { label, text, image, alt } = symptomsById.get(id)!
      return [label[0]!.toUpperCase() + label.slice(1), text, undefined, { src: image, alt }]
    }),
  }))
}

type SymptomGap = readonly [text: string, answer?: string, imageId?: SymptomId]
export const diseaseGaps: readonly (readonly SymptomGap[])[] = [
  [['J’ai le ', 'rhume', 'nez-bouche'], ['. Mon nez ', 'coule', 'nez-qui-coule'], [' et il est ', 'bouché', 'nez-bouche'], ['.']],
  [['J’ai la ', 'grippe', 'fievre'], ['. J’ai de la ', 'fièvre', 'fievre'], [' et je suis très ', 'fatigué', 'fatigue'], ['.']],
  [['J’ai la ', 'gastro', 'ventre'], ['. J’ai mal au ', 'ventre', 'ventre'], [' et j’ai la ', 'diarrhée', 'diarrhee'], ['. J’ai envie de ', 'vomir', 'vomissement'], ['.']],
  [['J’ai la ', 'bronchite', 'toux'], ['. Je ', 'tousse', 'toux'], [' beaucoup et j’ai du mal à ', 'respirer', 'souffle'], ['.']],
  [['J’ai des ', 'allergies', 'yeux'], ['. Ça pique dans le ', 'nez', 'nez-qui-coule'], [' et les ', 'yeux', 'yeux'], ['.']],
  [['J’ai une ', 'sinusite', 'pression-visage'], ['. Mon nez est ', 'bouché', 'nez-bouche'], [' et je sens une pression dans le ', 'visage', 'pression-visage'], ['.']],
  [['J’ai une ', 'conjonctivite', 'oeil-rouge'], ['. Mon œil est ', 'rouge', 'oeil-rouge'], [' et il ', 'pleure', 'yeux'], ['.']],
  [['Au printemps, Mila éternue quand le pollen est dans l’air. Elle parle de son ', 'allergie', 'eternuements'], [' au médecin.']],
  [['Ce matin, Léo utilise un thermomètre car il a de la ', 'fièvre', 'fievre'], ['.']],
  [['Chez le pédiatre, Sami apprend que son mal d’oreille vient d’une ', 'otite', 'oreille'], ['.']],
  [['Pendant la dictée, Lila ne peut pas se concentrer à cause d’un mal de ', 'tête', 'tete'], ['.']],
  [['Nora ferme les rideaux, car la ', 'lumière', 'lumiere'], [' lui fait mal aux yeux.']],
  [['En montant l’escalier de la gare, Karim fait une pause. Il manque de ', 'souffle', 'souffle'], ['.']],
  [['Au retour de la randonnée, Jules sent des ', 'courbatures', 'courbatures'], [' dans les jambes.']],
  [['Le médecin observe de petits ', 'boutons', 'boutons'], [' sur le bras d’Ida.']],
  [['Depuis ce matin, Emma tousse. Sa ', 'toux', 'toux'], [' la gêne quand elle veut parler.']],
  [['À l’accueil, Sam explique que sa ', 'gorge', 'gorge'], [' lui fait mal quand il avale de l’eau.']],
  [['Ana passe sa main sur sa joue et décrit une ', 'pression', 'pression-visage'], [' sous les yeux.']],
  [['Avant le petit-déjeuner, Milo sent une ', 'nausée', 'nausee'], [' et s’assoit un moment.']],
  [['Chez le médecin, Zoé explique qu’elle a la ', 'diarrhée', 'diarrhee'], [' depuis hier.']],
  [['Sur la fiche de suivi, l’infirmière écrit « un ', 'vomissement', 'vomissement'], [' après le repas ».']],
  [['Sofia approche une tranche d’orange de son nez. Elle ne sent plus l’', 'odeur', 'odorat'], [' du fruit.']],
  [['Nassim porte sa main à son ', 'oreille', 'oreille'], [' parce qu’elle lui fait mal.']],
  [['Au réveil, Eva voit dans le miroir que son œil gauche est ', 'rouge', 'oeil-rouge'], ['.']],
  [['À la bibliothèque, Tom demande un mouchoir. Son ', 'nez', 'nez-qui-coule'], [' coule sans arrêt.']],
  [['Iris ouvre la bouche pour respirer, car son nez est ', 'bouché', 'nez-bouche'], ['.']],
  [['Dans le bus, Nils tourne la tête et ', 'éternue', 'eternuements'], [' dans son coude.']],
  [['Sur le canapé, Maya se repose. Elle ressent beaucoup de ', 'fatigue', 'fatigue'], [' après sa journée.']],
  [['En cours de sport, Kenza interrompt sa course parce qu’elle a mal au ', 'ventre', 'ventre'], ['.']],
  [['Léon a la peau qui le gratte. Il décrit ses ', 'démangeaisons', 'demangeaisons'], [' à l’infirmière.']],
  [['En sortant d’une pièce poussiéreuse, Idris essuie ses ', 'yeux', 'yeux'], [' avec un mouchoir.']],
  [['Paul laisse un message au secrétariat. Il explique qu’il a un ', 'rhume', 'nez-bouche'], [' et qu’il se mouche souvent.']],
  [['La pharmacienne prépare une affiche sur la ', 'grippe', 'fievre'], ['. Elle mentionne la fièvre et les courbatures.']],
  [['Jade explique son absence pendant son rendez-vous. Elle a eu une ', 'gastro-entérite', 'ventre'], [' avec mal de ventre et diarrhée.']],
  [['À la consultation, Ana a du mal à avaler. Le médecin lui dit qu’elle a une ', 'angine', 'gorge'], ['.']],
  [['Au téléphone, Léa explique qu’elle a le ', 'Covid', 'odorat'], ['. Elle ne sent plus le parfum du savon.']],
  [['À la crèche, les parents de Mia signalent une ', 'varicelle', 'boutons'], ['. La petite a de nombreux boutons.']],
  [['Léo revient au cabinet après plusieurs jours de toux. Le médecin lui parle d’une ', 'bronchite', 'toux'], ['.']],
  [['En arrivant à l’atelier, Jade demande une salle calme. Sa ', 'migraine', 'tete'], [' rend la lumière difficile à supporter.']],
  [['La médecin examine Yara. Son nez est bouché et elle sent une pression sous les yeux. La médecin note une ', 'sinusite', 'pression-visage'], [' dans le dossier.']],
  [['À l’accueil du cabinet, Alix explique que le médecin lui a parlé d’une ', 'conjonctivite', 'oeil-rouge'], [' parce que son œil est rouge.']],
  [['Dans l’ascenseur, Farid s’arrête de parler pour mieux ', 'respirer', 'souffle'], ['.']],
  [['Ces derniers jours, Alex ne reconnaît plus les odeurs de cuisine. Il a perdu l’', 'odorat', 'odorat'], ['.']],
  [['La voisine apporte à Inès un ', 'thermomètre', 'fievre'], [' pour mesurer sa température.']],
  [['Au marché, Yanis trouve vite un ', 'mouchoir', 'nez-qui-coule'], [' dans sa poche pour se moucher.']],
  [['Pendant la réunion, Farah essaie de parler, mais elle se met à ', 'tousser', 'toux'], ['.']],
  [['Milo laisse sa soupe refroidir, car il a mal quand il doit ', 'avaler', 'gorge'], ['.']],
  [['À vélo, les yeux d’Aya se mettent à ', 'pleurer', 'yeux'], [' à cause du vent.']],
  [['Après l’exercice, Noor se masse les bras. Elle a mal aux ', 'muscles', 'courbatures'], ['.']],
  [['Dans la salle d’attente, Rami évite de se ', 'gratter', 'demangeaisons'], [' le bras.']],
  [['Au bord du lavabo, Teo dit qu’il a envie de ', 'vomir', 'vomissement'], ['.']],
  [['À la fin du cours, Ana retourne chez elle pour se ', 'reposer', 'fatigue'], ['. Elle n’a plus d’énergie.']],
]

export function santeSymptomImage(id: SymptomId) {
  const { image, alt } = symptomsById.get(id)!
  return { src: image, alt }
}
