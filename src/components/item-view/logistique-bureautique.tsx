import type { Guide, Screen } from '@/logistique/bureautique'
import type { LogistiqueLesson } from '@/logistique/illustrated-course'
import './logistique-bureautique.css'

const applications: Record<Screen, [string, string]> = {
  windows: ['#18568f', 'PC'], files: ['#355574', 'PC'], portal: ['#164968', '365'],
  drive: ['#1162a1', 'D'], mail: ['#085795', 'O'], teams: ['#50438f', 'T'],
  word: ['#1b509d', 'W'], excel: ['#126145', 'X'], notes: ['#75349c', 'N'], slides: ['#a83918', 'P'],
}

function Reference({ number }: { number: number }) {
  return <span className="og-marker" aria-hidden="true">{number}</span>
}

// Petits extraits de la feuille de calcul. Les coordonnées et les formules
// restent lisibles en noir et blanc, même sur une demi-page.
const grids: Record<number, [string, string, string[][]]> = {
  1: ['B2', '12', [['', ''], ['', '12']]],
  2: ['C3', '6', [['Article','Prévu','Reçu','Écart'], ['Bac','12','10',''], ['Caisse','6','6','']]],
  3: ['D2', '=C2-B2', [['Article','Prévu','Reçu','Écart'], ['Bac','12','10','−2'], ['Caisse','6','6','0']]],
  4: ['D3', '=(B2+2)*C2', [['', 'Qté','Prix','CHF'], ['', '3','4','12'], ['','','','20']]],
  5: ['C4', '=SOMME(C2:C3)', [['Article','Prévu','Reçu'],['Bac','12','10'],['Caisse','6','6'],['Total','18','16']]],
  6: ['A1', '=MIN(C2:C3)', [['6','','Reçu'],['10','','10'],['2','','6']]],
  7: ['C3', '=B3*$E$1', [['','Prix','Part','','5 %'],['','100','5','',''],['','200','10','','']]],
  8: ['B1', '=945/1000', [['Taux','94,5 %'],['Prix','120.00 CHF']]],
  9: ['B2', '=ARRONDI.SUP(25/12;0)', [['Pièces','25'],['Cartons','3'],['Pleins','2']]],
  10: ['E2', '=SI(D2=0;"Complet";"À vérifier")', [['Écart','État'],['−2','À vérifier'],['0','Complet']]],
  11: ['E2', '=NB.SI(D2:D3;"<0")', [['Reçu','Écart','Manques'],['10','−2','1'],['6','0','']]],
  12: ['E2', '=RECHERCHEX(D2;A2:A9;B2:B9;"Absent")', [['Code','Nom','','Clé','Nom'],['B12','Bac','','B12','Bac']]],
  13: ['D2', '=B2&"-"&C2', [['Code','Dépôt','Casier','Copie'],['GE-042','GE','042','GE-042']]],
  14: ['C3', '=SOMME(C1:C2)', [['Date','Jour','14:00'],['15.04.26','15','12:30'],['','','26:30']]],
  15: ['B5', '=VPM(B3/12;B4;-B2)', [['Prêt','CHF'],['Capital','1200'],['Taux','6 %'],['Mois','12'],['Mensualité','103.28']]],
  16: ['D2', '=C2-B2', [['Prévu','Reçu','Écart'],['12','10','=C2-B2'],['6','6','=C3-B3']]],
  18: ['A2', 'Martin', [['Nom','Rue','Localité'],['Martin','Quai 4','Sion']]],
}

function Grid({ index }: { index: number }) {
  const [active, formula, rows] = grids[index]
  const start = index === 10 ? 3 : index === 11 ? 2 : index === 16 ? 1 : 0
  const columns = 'ABCDE'.slice(start, start + rows[0].length).split('')
  return <div className="og-grid">
    <div className="og-formula"><b>{active}</b><i>fx</i><span>{formula}</span></div>
    <table>
      <thead><tr><th/>{columns.map(c => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i}><th>{i + 1}</th>
        {row.map((v, j) => <td key={j} data-selected={columns[j] + (i + 1) === active}>{v}</td>)}
      </tr>)}</tbody>
    </table>
  </div>
}

function Example({ guide }: { guide: Guide }) {
  const { screen, index, result } = guide
  const text = result.map((value, i) => <div key={i}>{value}</div>)
  const chart = (screen === 'excel' && index === 17) || (screen === 'slides' && index === 6)
  const photo = screen === 'word' && [9, 10, 19].includes(index)
  const table = (screen === 'word' && [12, 13, 14].includes(index)) || (screen === 'slides' && index === 5)
  if (chart) return <div className="og-chart">{result.map((label, i) =>
    <div key={label}><b>{label}</b><span style={{ width: i ? '57%' : '95%' }} /></div>)}</div>
  if (table) return <table className="og-table"><tbody>{result.map((row, i) => {
    const cells = row.split(/ {2,}/)
    return <tr key={i}>{cells.map((label, j) =>
      <td key={j} colSpan={cells.length === 1 ? 3 : 1}>{label}</td>)}</tr>
  })}</tbody></table>
  if (photo) return <div className="og-photo">
    <svg viewBox="0 0 106 84" aria-label="Carton avec un coin enfoncé" role="img">
      <rect width="106" height="84" rx="4" fill="#e2eaf1" />
      <path fill="#8198aa" d="M0 61h106v23H0z"/>
      <g stroke="#79481e" strokeLinejoin="round" strokeWidth="1.4">
        <path d="M12 24L49 9l43 12-37 17z" fill="#f4ce91" />
        <path d="M12 24l43 14v39L12 61z" fill="#e4ab60" />
        <path d="M55 38l37-17v15l-9 10 10 6v9L55 77z" fill="#b67a39" />
        <path d="M83 46l-14-2 11 6-6 9 12-8" fill="#79481e" />
        <path d="M28 17l10-4 42 13-10 5z" fill="#fff4cd" />
      </g>
    </svg><div>{text}</div></div>
  if (screen === 'excel') return <Grid index={index} />
  if (screen === 'slides') return <div className="og-slides">
    <div aria-hidden="true"><i/><i/><i/></div><div>{text}</div>
  </div>
  if (screen === 'word' || screen === 'notes') {
    return <div className={'og-paper og-' + screen}>{text}<i/><i/></div>
  }
  if (screen === 'mail' || screen === 'teams') return <div className="og-message">
    <div className="og-mailbar" aria-hidden="true">{screen === 'mail' ? 'Courrier' : 'Classe'}<span>↶　↷　···</span></div>
    {text}
  </div>
  if (screen === 'drive' || screen === 'files') return <div className="og-folders">
    <div className="og-folderbar" aria-hidden="true">←　↑　 Mes fichiers</div>
    {result.map(line => <div key={line}><i className={/\.(?:docx|xlsx|pdf)$/i.test(line) ? 'is-file' : undefined} />{line}</div>)}
  </div>
  if (screen === 'windows' && index === 2) return <div className="og-photo">
    <svg viewBox="0 0 106 84" role="img" aria-label="Bouton gauche de la souris">
      <rect rx="27" x="24" y="4" width="58" height="76" fill="#fff" stroke="#394b64" strokeWidth="2"/>
      <path d="M25 32A26 26 0 0 1 52 5v30H25z" fill="#b62729"/>
      <path d="M53 5v31M24 36h58" fill="none" stroke="#394b64" strokeWidth="2"/>
      <rect x="49" y="16" width="8" height="14" rx="4" fill="#233649"/>
    </svg><div>{text}</div></div>
  return <div className="og-desktop">{text}</div>
}

export function OfficeLesson({ page, guide }: { page: LogistiqueLesson; guide: Guide }) {
  const [color, short] = applications[guide.screen]
  return <article className="log-lesson office-guide" data-module={page.code} style={{'--office':color} as React.CSSProperties}>
    <div className="lesson-top">
      <b>Logistique · {page.diploma} · {page.code}</b>
      <span>{page.title}　 {guide.index} / {guide.count}</span>
    </div>
    <div className="lesson-heading"><h2>{page.subtitle}</h2></div>
    <p className="og-purpose">{page.lead}</p>
    <figure className="og-screen" aria-label={'Repères illustrés pour ' + page.title}>
      <div className="og-window"><b>{short}</b> {page.title}<span>Schéma simplifié</span></div>
      <div className="og-workspace">
        <div className="og-targets">
          {guide.actions.map(([target], i) => <div key={i}><Reference number={i + 1}/>{target}</div>)}
        </div>
        <div className="og-preview">
          <div className="og-caption">Exemple</div>
          <Example guide={guide}/>
        </div>
      </div>
    </figure>
    <ol aria-label="Étapes" className="og-steps">
      {guide.actions.map(([target, instruction], i) => <li key={i}>
        <Reference number={i + 1}/><div><h3>{target}</h3><p>{instruction}</p></div>
      </li>)}
    </ol>
    <aside className="lesson-warning"><h4>{page.warning.title}</h4><p>{page.warning.body}</p></aside>
  </article>
}
