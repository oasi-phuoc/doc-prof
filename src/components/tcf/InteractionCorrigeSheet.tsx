import { DocumentFooter, SheetBody } from '@/components/math/PrintDocumentChrome'
import { oralRoleInformation, roleLabel, type InteractionTurn, type OralCorrectionExercise } from '@/tcf/interaction-lines'
import type { TcfRepliqueLocuteur } from '@/tcf/types'
import { isTpfFamilyDomain } from '@/tcf/catalog'
import { OralDescriptionPanel } from './TexteSupport'
import { TcfImageFrames } from './TcfImage'

type OralCorrectionSheetProps = {
  exercise: OralCorrectionExercise
  domain: string
  pageNumber: number
  totalPages: number
  reference?: string
  hideChrome?: boolean
}

export function OralDescriptionCorrigeSheet({ exercise, domain, pageNumber, totalPages, reference, hideChrome }: OralCorrectionSheetProps) {
  return (
    <article className={`worksheet-sheet ${pageNumber % 2 === 1 ? 'sheet-odd' : 'sheet-even'} tcf-oral-description-sheet`}
      data-worksheet-domain={domain}>
      <SheetBody>
        <p className="tcf-oral-description-scene">{exercise.scene || exercise.theme || 'Production orale'}</p>
        <TcfImageFrames.Provider value={isTpfFamilyDomain(domain)}>
          <OralDescriptionPanel exercise={exercise} />
        </TcfImageFrames.Provider>
      </SheetBody>
      {!hideChrome && <DocumentFooter pageNumber={pageNumber} total={totalPages} reference={reference} />}
    </article>
  )
}

export function InteractionCorrigeSheet({ exercise, speaker, turns, domain, continuation, pageNumber, totalPages, reference, hideChrome }: OralCorrectionSheetProps & {
  speaker: TcfRepliqueLocuteur
  turns: InteractionTurn[]
  continuation: boolean
}) {
  const { examinateur, eleve, place, goal } = oralRoleInformation(exercise)
  const role = roleLabel(speaker === 'examinateur' ? examinateur || 'Votre partenaire' : eleve || 'La personne qui répond')
  const scene = exercise.scene || exercise.theme || 'Interaction'
  return (
    <article className={`worksheet-sheet ${pageNumber % 2 === 1 ? 'sheet-odd' : 'sheet-even'} tcf-interaction-sheet`}
      data-worksheet-domain={domain}>
      <SheetBody>
        <header className="tcf-interaction-heading">
          <h2 className="tcf-po-theme">{scene}{continuation && ' (suite)'}</h2>
          <dl>
            <dt>Votre rôle</dt><dd>{role}</dd>
            {place.trim() && <><dt>Lieu</dt><dd>{roleLabel(place)}</dd></>}
            {speaker === 'eleve' && goal.trim() && <><dt>Votre objectif</dt><dd>{roleLabel(goal)}</dd></>}
          </dl>
        </header>
        <p className="tcf-text">Lisez vos répliques dans l’ordre des numéros. Écoutez l’autre personne avant de répondre.</p>
        <ol className="tcf-interaction-turns" aria-label="Vos répliques">
          {turns.map(({ number, lines, alternatives, topic }, index) => (
            <li key={number} value={number}>
              {topic && topic !== turns[index - 1]?.topic && <p className="tcf-interaction-topic">{topic}</p>}
              {lines.map((line, position) => <p key={position}>{line}</p>)}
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
      {!hideChrome && <DocumentFooter pageNumber={pageNumber} total={totalPages} reference={reference} />}
    </article>
  )
}
