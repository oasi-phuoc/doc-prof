import { OralTimeline } from '@/components/tcf/OralTimeline'
import type { Face } from '../dossier/parcours'
import { speakingStories } from './speakingStories'
import './speaking-story.css'

export function SpeakingStory({face,correction}:{face:Face,correction:boolean}) {
  const {unit,options}=face
  const stories=speakingStories(unit)
  const index=options.scenario ?? 0
  const story=stories[index] ?? stories[0]
  return <article className="fle-activity fle-dossier fle-scenario fd-speaking-story" data-step="PO"
    data-unit={unit} data-scenario={index} lang="fr">
    <header><b>Production orale type 2</b>{correction && <span>Corrigé</span>}</header>
    <div><b className="fd-level">Scénario {index+1}</b><h2>{story.title}</h2></div>
    <div className="tcf-po">
      <p>{story.instruction}</p>
      <ul className="tcf-po-questions">
        {story.questions.map((q,i)=><li key={i}>{q}</li>)}
      </ul>
      <OralTimeline frames={story.images ?? story.cues} cues={!story.images} title={story.title} csc/>
    </div>
    {correction && <section className="fd-note">
      <h3>Exemple de réponse</h3>
      <p>{story.model}</p>
    </section>}
  </article>
}
