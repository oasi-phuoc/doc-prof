export const pharmacyReadingIds: ReadonlySet<string> = new Set([
  'sante-soins-lecture-03', 'sante-soins-lecture-06', 'sante-soins-lecture-11', 'sante-soins-lecture-15', 'delf-a1v-ce-032',
])

export const dentalReadingId = 'sante-soins-ce-a2'
export const dentalOralId = 'ss-po-consultation-05'

export function isPharmacyOralId(id: string): boolean {
  return id.startsWith('ss-po-pharmacie-')
}

export const fixedSanteThemeLevels: Readonly<Partial<Record<string, 'A1' | 'A2'>>> = {
  'sante-douleurs': 'A1', 'sante-maladies': 'A1', 'sante-specialistes': 'A2', 'sante-soins': 'A1', 'sante-dentiste': 'A1', 'sante-pharmacie': 'A1',
}
