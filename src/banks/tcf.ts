import extracts from 'virtual:shared-extracts'
import { tcf } from './load'
type Source = typeof import('@/tcf/loader')
export const tcfBank: Source['tcfBank'] = (...args) => tcf.read().tcfBank(...args)
export const tcfBankAllLevels: Source['tcfBankAllLevels'] = (...args) => tcf.read().tcfBankAllLevels(...args)
export const tcfExerciseAllowedAtLevel: Source['tcfExerciseAllowedAtLevel'] = (...args) => tcf.read().tcfExerciseAllowedAtLevel(...args)
export const tcfCoBankForLevel: Source['tcfCoBankForLevel'] = (...args) => tcf.read().tcfCoBankForLevel(...args)
export const tcfSlotBank: Source['tcfSlotBank'] = (...args) => tcf.read().tcfSlotBank(...args)
export const tcfExerciseById: Source['tcfExerciseById'] = (...args) =>
  tcf.ready() ? tcf.read().tcfExerciseById(...args) : extracts.find(exercise => exercise.id === args[0])
