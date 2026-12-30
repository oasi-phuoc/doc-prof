import { createContext, useContext, useState, type ReactNode } from 'react'
import { readCards, type Palette } from './printed'
import { Shape } from '../components/CardBadge'
import { defaultShapes, inkForColor, PALETTE } from '../domain/palette'

const base: Palette = { colors: PALETTE.map(c => c.color), shapes: defaultShapes }
const Paper = createContext<Palette>(base)

export function PrintedCards({ children, palette }: { children: ReactNode; palette?: Palette }) {
  return <Paper.Provider value={palette ?? base}>{children}</Paper.Provider>
}

export function Card({ index }: { index: number }) {
  const { colors, shapes } = useContext(Paper)
  const color = colors[index]
  return <b style={{ background: color, color: inkForColor(color) }}>{PALETTE[index].letter} <Shape shape={shapes[index]} /></b>
}

export function CardSettings({ set, count }: { set: (palette: Palette | undefined) => void; count: number }) {
  const [notice, tell] = useState('')
  const [busy, wait] = useState(false)
  return <div className="fg-stack">
    <div className="fg-line">
      <a href="/interactif/cartes" target="_blank" rel="noreferrer">Vérifier les cartes sur papier</a>
      <button disabled={busy} onClick={async () => {
        wait(true)
        try { set(await readCards()); tell('Les cartes de cet appareil sont chargées.') }
        catch { set(undefined); tell('Lecture impossible. Les cartes standard restent affichées.') }
        finally { wait(false) }
      }}>Recharger la palette</button>
    </div>
    <p>{count <= 3 ? 'Les cartes A à C suffisent.' : 'Imprimez les six cartes A à F.'} Montrez seulement les lettres proposées à chaque question.</p>
    <div className="fg-line fg-swatch">{PALETTE.map((c, index) => <Card key={c.letter} index={index} />)}</div>
    {notice && <p role="status">{notice}</p>}
  </div>
}
