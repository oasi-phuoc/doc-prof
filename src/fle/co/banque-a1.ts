import { createListeningBank, type Banque } from './banque-commune'

const themes = import.meta.glob<Banque>('./a1-*.json', { eager: true, import: 'default' })
export default createListeningBank(themes)
