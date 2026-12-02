type Action = readonly [verb: string, before?: string, after?: string]

const actions: Record<string, readonly Action[]> = {
  tete: [['tourner'], ['pencher'], ['lever'], ['baisser'], ['incliner']],
  epaule: [['toucher'], ['masser'], ['bouger'], ['protéger'], ['lever']],
  bras: [['lever'], ['tendre'], ['plier'], ['bouger'], ['protéger']],
  coude: [['plier'], ['toucher'], ['frotter'], ['poser', '', 'sur la table'], ['protéger']],
  main: [['lever'], ['ouvrir'], ['fermer'], ['laver'], ['agiter']],
  doigt: [['montrer', 'avec'], ['toucher', 'avec'], ['pointer', 'avec'], ['plier'], ['protéger']],
  ventre: [['toucher'], ['masser'], ['protéger'], ['couvrir'], ['observer']],
  dos: [['redresser'], ['frotter'], ['masser'], ['couvrir'], ['protéger']],
  jambe: [['tendre'], ['lever'], ['bouger'], ['masser'], ['plier']],
  genou: [['plier'], ['toucher'], ['couvrir'], ['masser'], ['protéger']],
  pied: [['poser', '', 'au sol'], ['lever'], ['laver'], ['bouger'], ['taper', 'avec']],
  orteil: [['bouger'], ['laver'], ['protéger'], ['observer'], ['dessiner']],
  cheveux: [['brosser'], ['laver'], ['couper'], ['attacher'], ['essorer']],
  visage: [['laver'], ['dessiner'], ['photographier'], ['couvrir'], ['observer']],
  front: [['toucher'], ['essuyer'], ['couvrir'], ['protéger'], ['dessiner']],
  oeil: [['ouvrir'], ['fermer'], ['observer'], ['protéger'], ['dessiner']],
  yeux: [['regarder', 'avec'], ['voir', 'avec'], ['ouvrir'], ['fermer'], ['protéger']],
  cils: [['brosser'], ['colorer'], ['observer'], ['dessiner'], ['recourber']],
  sourcils: [['froncer'], ['lever'], ['brosser'], ['dessiner'], ['observer']],
  nez: [['sentir', 'avec'], ['respirer', 'par'], ['toucher'], ['pincer'], ['dessiner']],
  oreilles: [['écouter', 'avec'], ['entendre', 'avec'], ['couvrir'], ['protéger'], ['dessiner']],
  joues: [['gonfler'], ['essuyer'], ['masser'], ['caresser'], ['colorer']],
  bouche: [['parler', 'avec'], ['ouvrir'], ['fermer'], ['essuyer'], ['couvrir']],
  dents: [['mordre', 'avec'], ['mâcher', 'avec'], ['brosser'], ['serrer'], ['montrer']],
  langue: [['goûter', 'avec'], ['tirer'], ['bouger'], ['observer'], ['montrer']],
  levres: [['sourire', 'avec'], ['fermer'], ['ouvrir'], ['colorer'], ['essuyer']],
  cou: [['tourner'], ['couvrir'], ['masser'], ['protéger'], ['incliner']],
  menton: [['lever'], ['baisser'], ['toucher'], ['essuyer'], ['dessiner']],
  cerveau: [['réfléchir', 'avec'], ['observer', '', 'sur le schéma'], ['dessiner'], ['repérer', '', 'dans la tête'], ['montrer']],
  coeur: [['écouter', '', 'avec un stéthoscope'], ['repérer', '', 'dans la poitrine'], ['dessiner'], ['observer', '', 'sur le schéma'], ['colorier', '', 'en rouge']],
  poumons: [['respirer', 'avec'], ['remplir', '', 'd’air'], ['observer', '', 'sur la radio'], ['dessiner'], ['repérer', '', 'dans la poitrine']],
  foie: [['repérer', '', 'sous les côtes'], ['dessiner'], ['observer', '', 'sur le schéma'], ['colorier'], ['montrer']],
  estomac: [['repérer', '', 'dans le ventre'], ['dessiner'], ['montrer'], ['observer', '', 'sur le schéma'], ['colorier', '', 'en rose']],
  reins: [['repérer', '', 'près du dos'], ['dessiner'], ['observer', '', 'sur le schéma'], ['colorier'], ['montrer']],
  'intestin-grele': [['repérer', '', 'au milieu du ventre'], ['dessiner'], ['suivre', '', 'sur le schéma'], ['colorier'], ['montrer']],
  'gros-intestin': [['repérer', '', 'autour des boucles'], ['tracer', '', 'sur le schéma'], ['observer'], ['colorier'], ['montrer']],
  vessie: [['repérer', '', 'sous les reins'], ['dessiner'], ['montrer'], ['observer', '', 'sur le schéma'], ['colorier']],
  rate: [['repérer', '', 'près de l’estomac'], ['dessiner'], ['observer', '', 'sur le schéma'], ['colorier'], ['montrer']],
}

export const actionPronouns = ['Je', 'Tu', 'Elle', 'Nous', 'Vous', 'Ils'] as const
const endings = ['e', 'es', 'e', 'ons', 'ez', 'ent'] as const
const irregular: Record<string, readonly string[]> = {
  lever: ['lève', 'lèves', 'lève', 'levons', 'levez', 'lèvent'],
  tendre: ['tends', 'tends', 'tend', 'tendons', 'tendez', 'tendent'],
  ouvrir: ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent'],
  couvrir: ['couvre', 'couvres', 'couvre', 'couvrons', 'couvrez', 'couvrent'],
  voir: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'],
  sentir: ['sens', 'sens', 'sent', 'sentons', 'sentez', 'sentent'],
  entendre: ['entends', 'entends', 'entend', 'entendons', 'entendez', 'entendent'],
  mordre: ['mords', 'mords', 'mord', 'mordons', 'mordez', 'mordent'],
  sourire: ['souris', 'souris', 'sourit', 'sourions', 'souriez', 'sourient'],
  réfléchir: ['réfléchis', 'réfléchis', 'réfléchit', 'réfléchissons', 'réfléchissez', 'réfléchissent'],
  remplir: ['remplis', 'remplis', 'remplit', 'remplissons', 'remplissez', 'remplissent'],
  suivre: ['suis', 'suis', 'suit', 'suivons', 'suivez', 'suivent'],
  essuyer: ['essuie', 'essuies', 'essuie', 'essuyons', 'essuyez', 'essuient'],
  protéger: ['protège', 'protèges', 'protège', 'protégeons', 'protégez', 'protègent'],
  repérer: ['repère', 'repères', 'repère', 'repérons', 'repérez', 'repèrent'],
}

export function conjugateAnatomyAction(verb: string, person: number): string {
  const special = irregular[verb]?.[person]
  if (special) return special
  const stem = verb.slice(0, -2)
  const adjusted = person !== 3 ? stem : stem.endsWith('c') ? stem.slice(0, -1) + 'ç' : stem.endsWith('g') ? stem + 'e' : stem
  return adjusted + endings[person]
}

export const anatomyActions = actions
