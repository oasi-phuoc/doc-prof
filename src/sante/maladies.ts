import type { MathTheoryLesson } from '@/math/theory-lessons'

export const SANTE_DISEASES_TOPIC = 'sante-maladies'
export const SANTE_DISEASES_THEORY = 'sante-maladies-symptomes-theorie-a1'

const scenes = '/lib/images/sante/symptomes/'
const vocab = '/lib/images/vocabulaire/sante/'

export const santeSymptoms = [
  { id: 'nez-bouche', label: 'le nez bouché', gender: 'm', text: 'J’ai de la peine à respirer par le nez.', image: `${scenes}nez-bouche.webp`, alt: 'Une femme se pince le haut du nez et respire par la bouche.' },
  { id: 'nez-qui-coule', label: 'le nez qui coule', gender: 'm', text: 'Du liquide sort de mon nez. Je me mouche souvent.', image: `${scenes}nez-qui-coule.webp`, alt: 'Un homme tient un mouchoir sous son nez.' },
  { id: 'eternuements', label: 'les éternuements', gender: 'm', text: 'L’air sort d’un coup par mon nez et ma bouche.', image: `${scenes}eternuements.webp`, alt: 'Une femme éternue dans son coude.' },
  { id: 'toux', label: 'la toux', gender: 'f', text: 'Ma gorge me gêne et je tousse.', image: `${vocab}toux.webp`, alt: 'Une personne tousse.' },
  { id: 'fievre', label: 'la fièvre', gender: 'f', text: 'La température de mon corps monte.', image: `${vocab}fievre.webp`, alt: 'Une personne vérifie sa température avec un thermomètre.' },
  { id: 'gorge', label: 'le mal de gorge', gender: 'm', text: 'J’ai mal à la gorge, surtout quand j’avale.', image: `${scenes}gorge.webp`, alt: 'Un homme touche sa gorge et hésite à boire.' },
  { id: 'fatigue', label: 'la fatigue', gender: 'f', text: 'Je manque d’énergie. J’ai besoin de me reposer.', image: `${scenes}fatigue.webp`, alt: 'Une femme fatiguée est assise sur un canapé.' },
  { id: 'courbatures', label: 'les courbatures', gender: 'f', text: 'Mes muscles me font mal. Par exemple, dans les bras ou les jambes.', image: `${scenes}courbatures.webp`, alt: 'Un homme se masse le bras et la cuisse.' },
  { id: 'ventre', label: 'le mal de ventre', gender: 'm', text: 'J’ai mal au ventre. Parfois, la douleur vient et repart.', image: `${vocab}mal-de-ventre.webp`, alt: 'Une personne tient son ventre.' },
  { id: 'nausee', label: 'la nausée', gender: 'f', text: 'J’ai envie de vomir.', image: `${vocab}nausee.webp`, alt: 'Une personne a l’air nauséeuse.' },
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
] as const

type SymptomId = (typeof santeSymptoms)[number]['id']
const symptomsById = new Map(santeSymptoms.map((symptom) => [symptom.id, symptom]))

export const santeDiseases: ReadonlyArray<{ id: string; name: string; image: string; audio?: string; symptoms: SymptomId[] }> = [
  { id: 'rhume', name: 'Le rhume', image: `${scenes}nez-bouche.webp`, audio: 'rhume', symptoms: ['nez-bouche', 'nez-qui-coule', 'eternuements'] },
  { id: 'grippe', name: 'La grippe', image: `${vocab}fievre.webp`, audio: 'grippe', symptoms: ['fievre', 'fatigue', 'courbatures', 'toux'] },
  { id: 'gastro-enterite', name: 'La gastro-entérite', image: `${vocab}mal-de-ventre.webp`, symptoms: ['ventre', 'nausee', 'vomissement', 'diarrhee'] },
  { id: 'angine', name: 'L’angine', image: `${scenes}gorge.webp`, symptoms: ['gorge', 'fievre'] },
  { id: 'covid-19', name: 'Le Covid-19', image: `${scenes}odorat.webp`, symptoms: ['toux', 'fievre', 'fatigue', 'odorat'] },
  { id: 'otite', name: 'L’otite', image: `${scenes}oreille.webp`, symptoms: ['oreille', 'fievre'] },
  { id: 'varicelle', name: 'La varicelle', image: `${scenes}boutons.webp`, symptoms: ['boutons', 'demangeaisons', 'fievre'] },
  { id: 'allergie', name: 'L’allergie saisonnière', image: `${scenes}yeux.webp`, audio: 'allergie', symptoms: ['eternuements', 'nez-qui-coule', 'yeux'] },
  { id: 'bronchite', name: 'La bronchite', image: `${vocab}toux.webp`, symptoms: ['toux', 'souffle', 'fatigue'] },
  { id: 'migraine', name: 'La migraine', image: `${scenes}migraine.webp`, symptoms: ['tete', 'lumiere', 'nausee'] },
]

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
  [['J’ai le ', 'rhume'], ['. Mon nez ', 'coule', 'nez-qui-coule'], [' et il est ', 'bouché', 'nez-bouche'], ['.']],
  [['J’ai la ', 'grippe'], ['. J’ai de la ', 'fièvre', 'fievre'], [' et je suis très ', 'fatigué', 'fatigue'], ['.']],
  [['J’ai la ', 'gastro'], ['. J’ai mal au ', 'ventre', 'ventre'], [' et j’ai la ', 'diarrhée', 'diarrhee'], ['. J’ai envie de ', 'vomir', 'vomissement'], ['.']],
  [['J’ai la ', 'bronchite'], ['. Je ', 'tousse', 'toux'], [' beaucoup et j’ai du mal à ', 'respirer', 'souffle'], ['.']],
  [['J’ai des ', 'allergies'], ['. Ça pique dans le ', 'nez', 'nez-qui-coule'], [' et les ', 'yeux', 'yeux'], ['.']],
]

export function santeSymptomImage(id: SymptomId) {
  const { image, alt } = symptomsById.get(id)!
  return { src: image, alt }
}
