import { OfficeLesson } from './logistique-bureautique'
import { Fragment } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import type { LogistiqueLesson } from '@/logistique/illustrated-course'
import './logistique-lesson.css'

function Text({ value }: { value: string }) {
  return (
    <>
      {value
        .split(/\{g\}([\s\S]+?)\{\/g\}/g)
        .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>))}
    </>
  )
}

function History({ page }: { page: LogistiqueLesson }) {
  if (page.comparison)
    return (
      <>
        <WorksheetImage className="history-diagram" src={page.pictures[0]!.src} alt={page.pictures[0]!.alt} />
        <table className="history-comparison">
          <thead>
            <tr>
              <th scope="col">Avant</th>
              <th scope="col">Maintenant</th>
            </tr>
          </thead>
          <tbody>
            {[0, 2, 4].map((i) => (
              <tr key={i}>
                {page.comparison!.slice(i, i + 2).map((cell, j) => {
                  const photo = page.pictures[i + j + 1]!
                  return (
                    <td key={cell.picture}>
                      <figure>
                        <WorksheetImage src={photo.src} alt={photo.alt} />
                        <figcaption>
                          <b>{cell.title}</b>
                          {cell.text}
                        </figcaption>
                      </figure>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </>
    )
  return (
    <div className="history-rows" data-count={page.rows!.length}>
      {page.rows!.map((row, i) => (
        <div className={'history-row is-' + row.style} key={row.picture}>
          <figure>
            <WorksheetImage src={page.pictures[i]!.src} alt={page.pictures[i]!.alt} />
            {row.caption && <figcaption>{row.caption}</figcaption>}
          </figure>
          <div>
            <h4>
              {row.date && <span>{row.date}</span>}
              {row.title}
            </h4>
            <p>
              <Text value={row.text} />
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

function Diagram({ page }: { page: LogistiqueLesson }) {
  const { groups, compare, flow } = page
  if (groups)
    return (
      <figure className="quantity-chart">
        {groups.rows.map(({ label, count }) => (
          <div key={label}>
            <span>{label}</span>
            <div aria-hidden="true" style={{ gridTemplateColumns: `repeat(${groups.columns}, 1fr)` }}>
              {Array.from({ length: Math.ceil(count / groups.columns) * groups.columns }, (_, i) => (
                <i key={i} className={i < count ? 'filled' : ''} />
              ))}
            </div>
            <b>{count}</b>
          </div>
        ))}
      </figure>
    )
  if (compare)
    return (
      <table className="lesson-compare">
        <thead>
          <tr>
            {compare[0]!.map((col) => (
              <th scope="col" key={col}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compare.slice(1).map(([rule, ...cells]) => (
            <tr key={rule}>
              <th scope="row">{rule}</th>
              {cells.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    )
  if (!flow) return null
  return (
    <ol className="lesson-flow" aria-label="Étapes">
      {flow.map((step, i) => (
        <li key={i}>{step}</li>
      ))}
    </ol>
  )
}

function Topic({ page }: { page: LogistiqueLesson }) {
  return (
    <>
      <div className="lesson-points">
        {page.paragraphs!.map((text, i) => (
          <p key={i}>
            <Text value={text} />
          </p>
        ))}
      </div>
      {!!page.terms?.length && (
        <dl className="lesson-terms">
          {page.terms.map(([word, meaning]) => (
            <div key={word}>
              <dt>{word}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className={'lesson-visual' + (page.pictures.length ? '' : ' is-process')}>
        {page.pictures.length > 0 && (
          <div className="lesson-gallery">
            {page.pictures.map(({ src, alt, caption }) => (
              <figure key={src}>
                <WorksheetImage src={src} alt={alt} />
                {caption && (
                  <figcaption>
                    <Text value={caption} />
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
        <Diagram page={page} />
      </div>
    </>
  )
}

export function LogistiqueLessonView({ page }: { page: LogistiqueLesson }) {
  if (page.guide) return <OfficeLesson page={page} guide={page.guide} />
  const history = Boolean(page.rows || page.comparison)
  const density = [
    page.title,
    page.subtitle,
    ...(page.paragraphs ?? []),
    ...(page.terms ?? []).flat(),
    ...page.pictures.map((p) => p.caption),
    page.example.body,
    page.warning.body,
  ].join('').length
  return (
    <article
      className="log-lesson"
      data-module={page.code}
      data-layout={page.comparison ? 'comparison' : history ? 'history' : density > 730 ? 'dense' : 'topic'}
    >
      <div className="lesson-top">
        <b>Logistique · Module {page.code}</b>
        <span>{page.diploma}</span>
      </div>
      <div className="lesson-heading">
        <h2>{page.title}</h2>
        <h3>{page.subtitle}</h3>
      </div>
      {page.lead && (
        <p>
          <Text value={page.lead} />
        </p>
      )}
      {history ? <History page={page} /> : <Topic page={page} />}
      {page.note && <small>{page.note}</small>}
      {(['example', 'warning'] as const).map((kind) => (
        <aside key={kind} className={'lesson-' + kind}>
          <h4>{page[kind].title}</h4>
          <p>
            <Text value={page[kind].body} />
          </p>
        </aside>
      ))}
    </article>
  )
}
