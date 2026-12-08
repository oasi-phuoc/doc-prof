import { DocumentFooter, SheetBody } from '@/components/math/PrintDocumentChrome'
import { roleLabel, type InteractionTurn } from '@/tcf/interaction-lines'
import type { TcfPoImageInteraction, TcfRepliqueLocuteur } from '@/tcf/types'

export function InteractionCorrigeSheet({ exercise, speaker, turns, csc, continuation, pageNumber, totalPages, reference }: {
  exercise: TcfPoImageInteraction
  speaker: TcfRepliqueLocuteur
  turns: InteractionTurn[]
  csc: boolean
  continuation: boolean
  pageNumber: number
  totalPages: number
  reference?: string
}) {
  const { je_suis, vous_etes, lieu, vous_voulez } = exercise.support
  const role = speaker === 'examinateur' ? roleLabel(je_suis || 'La personne qui répond') : roleLabel(vous_etes || 'Le client ou la cliente')
  const scene = exercise.scene || exercise.theme || 'Interaction'
  return (
    <article className={`worksheet-sheet ${pageNumber % 2 === 1 ? 'sheet-odd' : 'sheet-even'} tcf-interaction-sheet`}
      data-worksheet-domain={csc ? 'tcf-csc' : undefined}>
      <SheetBody>
        <header className="tcf-interaction-heading">
          <h2 className="tcf-po-theme">{scene}{continuation && ' (suite)'}</h2>
          <dl>
            <dt>Votre rôle</dt><dd>{role}</dd>
            {lieu.trim() && <><dt>Lieu</dt><dd>{roleLabel(lieu)}</dd></>}
            {speaker === 'eleve' && vous_voulez.trim() && <><dt>Votre objectif</dt><dd>{roleLabel(vous_voulez)}</dd></>}
          </dl>
        </header>
        <p className="tcf-text">Lisez vos répliques dans l’ordre des numéros.{csc && <> Écoutez l’autre personne avant de répondre.</>}</p>
        <ol className="tcf-interaction-turns" aria-label="Vos répliques">
          {turns.map(({ number, lines, alternatives }) => (
            <li key={number} value={number}>
              {lines.map((line, index) => <p key={index}>{line}</p>)}
              {alternatives?.length ? <div className="tcf-interaction-alternatives">
                <strong>{alternatives.length === 1 ? 'Autre réplique possible' : 'Autres répliques possibles'}</strong>
                <ul>
                  {alternatives.map((phrases, index) => <li key={index}>
                    {phrases.map((line, position) => <p key={position}>{line}</p>)}
                  </li>)}
                </ul>
              </div> : null}
            </li>
          ))}
        </ol>
      </SheetBody>
      <DocumentFooter pageNumber={pageNumber} total={totalPages} reference={reference} />
    </article>
  )
}
