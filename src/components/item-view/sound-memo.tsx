import { WorksheetImage } from '@/components/WorksheetImage'
import type { SoundMemo } from '@/francais/soutien/sound-memo'
import './sound-memo.css'

type Row = SoundMemo['rows'][number]

function MarkedWord({ row }: { row: Row }) {
  const target = row[row.focus]
  const start = row.wordStart + (row.focus === 'right' ? row.left.length : 0)
  return <>{row.word.slice(0, start)}<strong>{target}</strong>{row.word.slice(start + target.length)}</>
}

function Puzzle({ row }: { row: Row }) {
  return <div className="sound-memo-puzzle" aria-label={row.left + ' et ' + row.right}>
    <svg viewBox="0 0 104 40" aria-hidden="true">
      <path d="M2 3 H49 V13 C59 11 62 28 49 27 V37 H2 Z" />
      <path d="M53 3 H102 V37 H53 V30 C65 27 64 12 53 10 Z" />
    </svg>
    <span className={row.focus === 'left' ? 'is-target' : undefined}>{row.left}</span>
    <span className={row.focus === 'right' ? 'is-target' : undefined}>{row.right}</span>
  </div>
}

export function SoundMemoView({ memo }: { memo: SoundMemo }) {
  const [example] = memo.rows
  const upper = memo.spelling.toLocaleUpperCase('fr-FR')
  return <article className="sound-memo" aria-label={'Mémo du son ' + memo.sound}>
    <header className="sound-memo-banner">
      <h2 className="sound-memo-sound">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M7 11a6 6 0 1 1 12 0c0 4-3 4-4 7-.6 1.8-1.5 3-3.4 3-2 0-3.1-1.4-3.1-3.3M10 11a3 3 0 1 1 5.4 1.8c-.9 1.1-2.1 1.4-2.4 3" strokeLinecap="round" />
        </svg>
        {memo.sound}
      </h2>
      <div className="sound-memo-spellings">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" />
          <circle cx="12" cy="12" r="2.6" />
        </svg>
        <span>{memo.spelling}</span><span className="sound-memo-cursive">{memo.spelling}</span>
        <span>{upper}</span><span className="sound-memo-cursive">{upper}</span>
        {memo.otherSpellings.length > 0 && <small>{memo.otherSpellings.join(' · ')}</small>}
      </div>
    </header>

    {example && <div className="sound-memo-key">
      <div>
        <p><MarkedWord row={example} /></p>
        <p className="sound-memo-cursive"><MarkedWord row={example} /></p>
      </div>
      {example.imageSrc && <WorksheetImage src={example.imageSrc} alt="" />}
    </div>}

    <section>
      <h3 className="sound-memo-section-title">{memo.spellingCombinations ? 'Des combinaisons, des mots' : 'Des syllabes, des mots'}</h3>
      <div className="sound-memo-main">
        <ol className="sound-memo-rows" role="list">
          {memo.rows.map(row => <li className="sound-memo-row" key={row.word}>
            <Puzzle row={row} />
            <span className="sound-memo-arrow" aria-hidden="true" />
            <b className="sound-memo-combination"><span className={row.focus === 'left' ? 'is-target' : undefined}>{row.left}</span><span className={row.focus === 'right' ? 'is-target' : undefined}>{row.right}</span></b>
            <span className="sound-memo-arrow" aria-hidden="true" />
            <span className="sound-memo-word"><MarkedWord row={row} /></span>
            {row.imageSrc && <WorksheetImage className="sound-memo-picture" src={row.imageSrc} alt="" />}
          </li>)}
        </ol>
        <aside className="sound-memo-reading">
          <h4>Je sais lire</h4>
          <p>{memo.reading.join(', ')}</p>
          <p>{memo.rows.slice(0, 3).map(row => row.word).join(', ')}</p>
          {memo.note && <p className="sound-memo-note">{memo.note}</p>}
        </aside>
      </div>
    </section>

    <section>
      <h3 className="sound-memo-section-title">Les mots de la classe</h3>
      <div className="sound-memo-lines" aria-label="Cinq lignes pour écrire les mots de la classe">
        {Array.from({ length: 5 }, (_, index) => <span key={index} aria-hidden="true" />)}
      </div>
    </section>
  </article>
}
