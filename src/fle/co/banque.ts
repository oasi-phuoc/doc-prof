import { createListeningBank, type Banque } from './banque-commune'

export { scriptId, type ScriptCO } from './banque-commune'

// Les contrôles éditoriaux et le développement disposent de toutes les transcriptions.
const themes = import.meta.glob<Banque>(['./a1-*.json', './a2-*.json', './b1-*.json'], { eager: true, import: 'default' })
export const { scripts, supports, recordedScript, supportsFor, supportCO } = createListeningBank(themes)
