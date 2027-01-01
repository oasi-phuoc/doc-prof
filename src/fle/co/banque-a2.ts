import { createListeningBank, type Banque } from './banque-commune'

// Le document 976 sur les métiers sert aussi en boulangerie et pour les candidatures.
const themes = import.meta.glob<Banque>(['./a2-*.json', './a1-01.json'], { eager: true, import: 'default' })
export default createListeningBank(themes)
