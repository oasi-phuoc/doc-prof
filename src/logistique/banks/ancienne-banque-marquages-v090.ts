import type { LogistiqueUnit } from '../approved-banks'
import { formatsBanqueHistorique } from './ancienne-banque-formats'

const { question } = formatsBanqueHistorique('v090')

const fragile = ['Zerbrechlich', 'Fragile', 'Fragile'] as const
const haut = ['Oben', 'Haut', 'Top'] as const
const ouvrir = ['Hier öffnen', 'Ouvrir ici', 'Open here'] as const
const humidite = ['Vor Feuchtigkeit schützen', 'Tenir au sec', 'Keep dry'] as const
const chute = ['Nicht fallen lassen', 'Ne pas laisser tomber', 'Do not drop'] as const
const vertical = ['Nicht kippen', 'Maintenir debout', 'Keep upright'] as const
const bas = ['Unten', 'Bas', 'Bottom'] as const
const lever = ['Hier anheben', 'Soulever ici', 'Lift here'] as const

type Etiquette = readonly [string, string, string]
type CaseVide = 0 | 1 | 2

function tableau(reference: number, entrees: readonly (readonly [Etiquette, CaseVide])[]) {
  return question(reference, '602',
    'Complétez chaque inscription de manutention en respectant la langue indiquée dans la colonne.',
    'Lisez les mots déjà écrits sur chaque ligne. Écrivez le mot ou la consigne qui manque.', '', {
      table: {
        presentation: 'tableau-classement',
        headers: ['Allemand', 'Français', 'Anglais'],
        rows: entrees.map(([row, column]) => row.map((cell, index) => index === column ? { answer: cell } : cell)),
      },
    })
}

const traductions: readonly (readonly [number, string, 'allemand' | 'anglais', string])[] = [
  [1009, 'Vorsicht', 'allemand', 'Attention.'],
  [1010, 'Handle with care', 'anglais', 'Manipuler avec précaution.'],
  [1011, 'Nicht fallen lassen', 'allemand', 'Ne pas laisser tomber.'],
  [1012, 'Hier anheben', 'allemand', 'Soulever ici.'],
  [1013, 'Oben', 'allemand', 'Haut : le côté à garder en haut.'],
  [1014, 'Unten', 'allemand', 'Bas : le côté à garder en bas.'],
  [1015, 'Nicht kippen', 'allemand', 'Ne pas basculer. Garder le colis debout.'],
  [1016, 'Hier öffnen', 'allemand', 'Ouvrir ici.'],
  [1017, 'Zerbrechlich', 'allemand', 'Fragile.'],
  [1018, 'Not to be dropped', 'anglais', 'Ne pas laisser tomber.'],
  [1019, 'Heave here', 'anglais', 'Soulever ici. Une formulation courante est « Lift here ».'],
  [1020, 'Top', 'anglais', 'Haut : le côté à garder en haut.'],
  [1021, 'Bottom', 'anglais', 'Bas : le côté à garder en bas.'],
  [1022, 'Keep upright', 'anglais', 'Maintenir debout : garder le colis droit.'],
  [1023, 'Glass', 'anglais', 'Verre. Le mot désigne le matériau. « Fragile » indique une fragilité.'],
  [1024, 'Open here', 'anglais', 'Ouvrir ici.'],
]

export const ancienneBanqueMarquagesV090: LogistiqueUnit[] = [
  question(978, '602', 'Identifiez les organismes ISO et DIN. Que décrit la référence ISO 780 dans la distribution ?',
    'Sur une notice, vous voyez ISO, DIN et ISO 780. Donnez le nom des deux organismes. À quoi sert la règle ISO 780 ?',
    'ISO est l’Organisation internationale de normalisation, en anglais International Organization for Standardization. DIN est le Deutsches Institut für Normung, l’institut allemand de normalisation. ISO 780 décrit les symboles de manutention et de stockage des colis de distribution.'),
  tableau(1002, [[fragile, 0], [haut, 1], [ouvrir, 2], [humidite, 2], [chute, 1], [vertical, 0], [bas, 2], [lever, 0]]),
  tableau(1003, [[fragile, 0], [haut, 1], [ouvrir, 2], [humidite, 2], [chute, 1], [vertical, 0]]),
  tableau(1004, [[fragile, 1], [haut, 2], [ouvrir, 0], [humidite, 1], [chute, 0], [vertical, 2]]),
  tableau(1005, [[lever, 0], [bas, 2], [vertical, 1], [ouvrir, 0], [chute, 2], [humidite, 1]]),
  tableau(1006, [[lever, 2], [bas, 1], [vertical, 0], [ouvrir, 2], [chute, 1], [humidite, 0]]),
  tableau(1007, [[fragile, 1], [haut, 2], [vertical, 2], [bas, 0], [lever, 0], [chute, 1]]),
  tableau(1008, [[fragile, 2], [haut, 1], [vertical, 0], [bas, 2], [lever, 1], [chute, 0]]),
  ...traductions.map(([reference, inscription, langue, answer]) =>
    question(reference, '602', `Interprétez en français la mention d’emballage « ${inscription} » écrite en ${langue}.`,
      `Vous lisez « ${inscription} » sur le colis. Que veut dire cette mention en français ?`, answer)),
]
