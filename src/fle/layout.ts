import type { Face } from './dossier/parcours'

// Même valeur dans le panneau, la mesure de la feuille et le PDF.
export function flePadding(value?:number, face?:Face) {
  if (value != null) return value
  if (face?.part==='grammaire') {
    const order=face.unit==='identite' ? 7 : 6
    if (face.options.greeting==='ordre' || face.session?.tasks.some(t=>t.id===order)) return 22
  }
  return 25
}
