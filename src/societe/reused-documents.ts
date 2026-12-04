import { tcfExerciseById } from '@/tcf/loader'
import type { TcfCeExercise, TcfPeExercise } from '@/tcf/types'
import type { SocieteUnite } from './types'

const readingReferences: Readonly<Record<string, readonly (readonly [string, string])[]>> = {
  cantons: [['tcf-a1-tpa-ce-2', 'publicite']],
  eaux: [['delf-a1v-ce-023', 'email'], ['delf-a1s-ce-040', 'publicite']],
  langues: [['delf-a1v-ce-062', 'panneau']],
  histoire: [['delf-a2j-ce-015', 'annonce']],
  commune: [['delf-a2j-ce-038', 'panneau']],
  transports: [['delf-a1v-ce-053', 'annonce']],
  formation: [['delf-a2j-ce-004', 'affiche']],
}
const writingReferences: Readonly<Record<string, readonly string[]>> = {
  paysages: ['delf-a1s-pe-027'],
  eaux: ['delf-a1s-pe-031'],
  langues: ['delf-a1s-pe-038'],
  histoire: ['delf-a2r-pe-007'],
  transports: ['tcf-a2-dlg-gare'],
  logement: ['delf-a1v-pe-043', 'delf-a2r-pe-043'],
  formation: ['delf-a2r-pe-048'],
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
    return exercise?.competence === 'PE' ? [{ ...exercise, id: `societe-${unit.id}-pe-${id}`, theme: unit.titre }] : []
  })
}
