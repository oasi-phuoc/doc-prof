// L’image est liée à l’annonce et non à sa position dans la liste d’un cours.
const art:Record<string,[string,string]>={
  'tcf-a1j-s3-ce-4':['vocabulaire/voyage/carte','Une carte pour visiter la ville'],
  'tcf-a1-s2-ce-2':['vocabulaire/plantes/bouquet','Un bouquet de fleurs'],
  'tcf-a1p-s4-ce-2':['vocabulaire/ville/école','Une école'],
  'tcf-a1p-s4-ce-4':['grammaire/fle/lexique/cinema','Un cinéma'],
  'tcf-a1-tpa-ce-2':['vocabulaire/ville/ville','Une ville'],
  'tcf-a1-tpb-ce-4':['grammaire/fle/lexique/concert','Un concert'],
  'delf-a1v-ce-010':['vocabulaire/technologie/appareil-photo','Un appareil photo'],
  'delf-a1v-ce-013':['vocabulaire/transports/vélo','Un vélo'],
  'delf-a1v-ce-018':['vocabulaire/ecole-bureau/livre','Un livre'],
  'delf-a1v-ce-030':['grammaire/fle/lexique/pain','Du pain'],
  'delf-a1v-ce-063':['vocabulaire/boissons/café','Un café'],
  'delf-a1s-ce-011':['grammaire/fle/lexique/stylo','Un stylo'],
  'delf-a1s-ce-019':['vocabulaire/ville/école','Une école'],
  'delf-a1s-ce-033':['vocabulaire/ecole-bureau/livre','Un livre'],
  'delf-a1s-ce-036':['vocabulaire/technologie/robot','Un robot'],
  'delf-a1s-ce-039':['vocabulaire/loisirs/jeu','Un jeu'],
  'delf-a1s-ce-043':['grammaire/fle/roles/metiers','Des professionnels'],
  'delf-a2j-ce-001':['grammaire/fle/roles/metiers','Des professionnels'],
  'delf-a2j-ce-029':['vocabulaire/ville/ville','Une ville'],
  'delf-a2j-ce-060':['vocabulaire/sports/ballon','Un ballon'],
  'delf-a2r-ce-065':['grammaire/fle/lexique/restaurant','Un restaurant'],
  'delf-a2r-ce-066':['vocabulaire/ecole-bureau/livre','Un livre'],
}
export function poster(id:string):[string,string]|undefined {
  const entry=art[id]
  return entry && ['/lib/images/'+entry[0]+'.webp',entry[1]]
}
