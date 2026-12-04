import { tcfExerciseById } from '@/tcf/loader'
import type { TcfCeExercise, TcfPeExercise } from '@/tcf/types'
import type { SocieteUnite } from './types'

const readingReferences: Readonly<Record<string, readonly (readonly [string, string])[]>> = {
  cantons: [['tcf-a1-tpa-ce-2', 'publicite']],
  paysages: [['delf-a1s-ce-050', 'lettre']],
  eaux: [['delf-a1v-ce-023', 'email'], ['delf-a1s-ce-040', 'publicite']],
  langues: [['delf-a1v-ce-062', 'panneau']],
  histoire: [
    ['delf-a2j-ce-015', 'annonce'],
    ['delf-a2r-ce-013', 'publicite'],
    ['delf-a2r-ce-049', 'panneau'],
  ],
  commune: [
    ['delf-a2j-ce-038', 'panneau'],
    ['delf-a2j-ce-013', 'affiche'],
    ['delf-a2j-ce-034', 'panneau'],
  ],
  transports: [
    ['delf-a1v-ce-053', 'annonce'],
    ['delf-a2j-ce-030', 'panneau'],
    ['delf-a2j-ce-031', 'panneau'],
    ['delf-a2j-ce-032', 'email'],
    ['delf-a2j-ce-049', 'annonce'],
  ],
  logement: [
    ['tcf-a2p-s4-ce-1', 'annonce'],
    ['delf-a2r-ce-009', 'publicite'],
    ['delf-a2r-ce-027', 'email'],
    ['delf-a1-2022-ce-ex4-voisins', 'affiche'],
  ],
  formation: [
    ['delf-a2j-ce-004', 'affiche'],
    ['delf-a2j-ce-001', 'affiche'],
    ['delf-a2j-ce-047', 'panneau'],
    ['delf-a2r-ce-059', 'annonce'],
    ['delf-a2r-ce-063', 'annonce'],
  ],
  participer: [
    ['tcf-b1-ce-collecte-bouchons', 'affiche'],
    ['tcf-b1-ce-ateliers-citoyens', 'annonce'],
  ],
}
const writingReferences: Readonly<Record<string, readonly string[]>> = {
  cantons: ['delf-a1s-pe-026'],
  paysages: ['delf-a1s-pe-027'],
  eaux: ['delf-a1s-pe-031'],
  langues: ['delf-a1s-pe-038'],
  histoire: ['delf-a2r-pe-007', 'delf-a2j-pe-028', 'tcf-a2-dlg-musee'],
  commune: ['delf-a1s-pe-029', 'delf-a1s-pe-039', 'tcf-a1-sem1-pe-1'],
  transports: ['tcf-a2-dlg-gare', 'tcf-a2-dlg-velo', 'delf-a2r-pe-038', 'delf-a2r-pe-045', 'delf-a2j-pe-024'],
  logement: ['delf-a1v-pe-043', 'delf-a2r-pe-043', 'tcf-a2p-s2-pe-2', 'tcf-a2-dlg-appartement'],
  formation: ['delf-a2r-pe-048', 'tcf-a2-dlg-secretariat', 'delf-a2j-pe-003', 'delf-a2j-pe-032', 'delf-a2j-pe-015'],
  participer: ['tcf-b1-pe-message-benevolat', 'tcf-b1-pe-argumentation-quartier'],
}

const writingTitles: Readonly<Partial<Record<string, string>>> = {
  'delf-a1s-pe-026': 'S’inscrire au club de jeux de société de Fribourg',
  'delf-a2j-pe-028': 'Accepter une invitation au musée',
  'tcf-a2-dlg-musee': 'Compléter un échange à la billetterie du musée',
  'delf-a1s-pe-029': 'S’inscrire au centre de loisirs des Pâquis',
  'delf-a1s-pe-039': 'Indiquer ses jours de cantine et ses allergies',
  'tcf-a1-sem1-pe-1': 'S’inscrire à un cours à la piscine de Sion',
  'tcf-a2-dlg-secretariat': 'Expliquer une absence au secrétariat',
  'delf-a2j-pe-003': 'Raconter un séjour dans une école de langue',
  'delf-a2j-pe-032': 'Répondre à une invitation au cours de guitare',
  'delf-a2j-pe-015': 'Raconter la fête de fin d’année',
  'delf-a1v-pe-043': 'Déposer sa candidature pour un logement',
  'delf-a2r-pe-043': 'Décrire son nouveau logement à une amie',
  'tcf-a2p-s2-pe-2': 'Répondre à une demande d’aide pour des cartons',
  'delf-a2r-pe-038': 'Répondre à une proposition de balade à vélo',
  'delf-a2r-pe-045': 'Répondre à un ami qui part en train',
  'delf-a2j-pe-024': 'Répondre à une invitation en voiture dans le Valais',
}

export function societeImportedReadings(unit: SocieteUnite): TcfCeExercise[] {
  return (readingReferences[unit.id] ?? []).flatMap(([id, genre]) => {
    const exercise = tcfExerciseById(id)
    return exercise?.competence === 'CE' ? [{
      ...exercise, id: `societe-${unit.id}-ce-${id}`, theme: unit.titre,
      scene: exercise.type_exercice === 'annonce' ? exercise.support.titre : exercise.scene,
      tags: [...(exercise.tags ?? []), `societe-ce-${genre}`],
    }] : []
  })
}

export function societeImportedWriting(unit: SocieteUnite): TcfPeExercise[] {
  return (writingReferences[unit.id] ?? []).flatMap(id => {
    const exercise = tcfExerciseById(id)
    return exercise?.competence === 'PE' ? [{
      ...exercise, id: `societe-${unit.id}-pe-${id}`, theme: unit.titre, scene: writingTitles[id] ?? exercise.scene,
    }] : []
  })
}
