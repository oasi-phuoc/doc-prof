import { logistics } from './load'
type Source = typeof import('@/logistique/approved-banks')

export const currentLogistiquePublication: Source['currentLogistiquePublication'] = {
  get revision() { return logistics.read().currentLogistiquePublication.revision },
  get units() { return logistics.read().currentLogistiquePublication.units },
}
export const logistiquePublication: Source['logistiquePublication'] =
  revision => logistics.read().logistiquePublication(revision)
