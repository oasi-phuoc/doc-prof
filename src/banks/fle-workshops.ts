import { fleWorkshops } from './load'

type Source = typeof import('../fle/fide/ateliersPersonnalises')
export const atelierPour: Source['atelierPour'] = id => fleWorkshops.read().atelierPour(id)
