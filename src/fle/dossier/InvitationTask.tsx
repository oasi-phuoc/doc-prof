import type { InvitationUnit } from './invitations'
import { Answers } from './TaskAnswers'
import './invitations.css'

const times = [[8, 15], [2, 30], [5, 10], [9, 45]] as const
const ticks = Array.from({ length: 60 }, (_, i) => i)

function Clock({ hour, minute, index }: { hour: number, minute: number, index: number }) {
  return <svg viewBox="0 0 140 140" role="img" aria-label={'Horloge ' + (index + 1)}>
    <circle cx="70" cy="70" r="68" fill="white" stroke="#283444" strokeWidth="2"/>
    {ticks.map(i => <g key={i} transform={`rotate(${6*i} 70 70)`}>
      <path d={i % 5 ? 'M70 5v3' : 'M70 4v7'} stroke="#36475a" strokeWidth={i % 5 ? 1 : 2}/>
      {i%5 === 0 && <text x="70" y="24" textAnchor="middle" fontSize="14" fontWeight="bold"
        transform={`rotate(${-6*i} 70 19)`} fill="#182838">{i / 5 || 12}</text>}
    </g>)}
    <g strokeLinecap="round">
      <path d="M70 70V28" stroke="#9c4614" strokeWidth="2.5" transform={`rotate(${minute*6} 70 70)`}/>
      <path d="M70 70V41" stroke="#164d7c" strokeWidth="5" transform={`rotate(${hour*30+minute/2} 70 70)`}/>
    </g>
    <circle cx="70" cy="70" r="3.5" fill="#243240"/>
  </svg>
}

export function InvitationTask({unit, correction}: {unit: InvitationUnit, correction: boolean}) {
  switch (unit) {
    case 'dateInvitation': return <>
      <h2>Je complète le calendrier</h2>
      <p>Les dates sont déjà inscrites. Écris les jours manquants dans la première ligne du calendrier.</p>
      <div className="fd-note">dimanche　·　mercredi　·　samedi　·　mardi　·　vendredi</div>
      <table className="fd-week">
        <caption>Juin 2026</caption>
        <thead><tr>{['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'].map((day,i) =>
          <th key={day} scope="col">{i === 0 || i === 3 ? day : correction ? <b className="fd-key">{day}</b> : ''}</th>)}</tr></thead>
        <tbody>{[1,8,15,22,29].map(start => <tr key={start}>{Array.from({length:7},(_,i) =>
          <td key={i}>{start+i <= 30 ? start+i : ''}</td>)}</tr>)}</tbody>
      </table>
      <p>Tu reçois une invitation pour le samedi 13 juin. Tu dois répondre le jeudi de la même semaine.</p>
      <Answers correction={correction} rows={[
        ['À quelle date dois-tu répondre ?', 'Le jeudi 11 juin.'],
        ['La fête aura lieu le lendemain du 13. Quel jour sera-t-on ?', 'Le dimanche 14 juin.'],
        ['Écris la date complète de la fête après le changement.', 'Dimanche 14 juin 2026.'],
      ]}/>
    </>
    case 'heureInvitation': return <>
      <h2>Je lis les aiguilles</h2>
      <div className="fd-note"><p><b>Petite aiguille bleue</b> · Lis la dernière heure passée.</p>
        <p><b className="fd-minute">Grande aiguille orange</b> · Pars de 12 et compte de 5 en 5. Sur le 12, il y a zéro minute.</p></div>
      <p>Écris l’heure et les minutes sous chaque cadran.</p>
      <div className="fd-clocks">{times.map(([hour,minute],index) =>
        <figure key={hour}><Clock hour={hour} minute={minute} index={index}/>
          <figcaption>{index + 1}. {correction ? <b className="fd-key">{hour} h {minute}</b> : '_____ h _____'}</figcaption>
        </figure>)}</div>
      <Answers correction={correction} rows={[
        ['Quelle horloge indique un quart d’heure avant 10 h ?', 'L’horloge 4. Il est 9 h 45.'],
      ]}/>
    </>
    case 'buffet': return <>
      <h2>Je prépare le buffet</h2>
      <p>Le buffet est une table où chacun choisit ce qu’il veut manger ou boire. Range ces six produits dans le tableau.</p>
      <div className="fd-note">la tarte aux pommes　·　le jus d’orange　·　la salade composée　·　le sandwich au fromage　·　le biscuit au chocolat　·　l’eau gazeuse</div>
      <table className="fd-buffet"><thead><tr><th>Salé</th><th>Sucré</th><th>Boissons</th></tr></thead>
        <tbody>{[['la salade composée','la tarte aux pommes','le jus d’orange'],['le sandwich au fromage','le biscuit au chocolat','l’eau gazeuse']].map(row =>
          <tr key={row[0]}>{row.map(word=><td key={word}>{correction && <b className="fd-key">{word}</b>}</td>)}</tr>)}</tbody>
      </table>
      <p>La salade, les sandwichs, la tarte et les biscuits sont sur la table. Il faut encore deux produits.</p>
      <Answers correction={correction} rows={[
        ['Que manque-t-il ?', 'Le jus d’orange et l’eau gazeuse.'],
        ['Propose d’apporter un de ces produits.', 'J’apporte le jus d’orange.'],
        ['Demande à ton ami d’apporter l’autre.', 'Tu apportes l’eau gazeuse ?'],
      ]}/>
    </>
    case 'a1-l03': return <>
      <h2>Je réponds à une invitation</h2>
      <div className="fd-invite">
        <h3>Samedi 13 juin · Pique-nique au parc</h3>
        <p>Je fête mon anniversaire. On se retrouve à midi près de la fontaine. Apporte une boisson. Merci de me répondre avant jeudi.</p>
        <p>Kateryna</p>
      </div>
      <p>Pour chaque réponse, écris « oui », « non » ou « à confirmer ».</p>
      <Answers correction={correction} rows={[
        ['Milan — Merci, je viens avec plaisir. J’apporte de l’eau.', 'Oui. Milan accepte.'],
        ['Léna — Je dois vérifier mon horaire. Je te redis demain.', 'À confirmer. Léna ne sait pas encore.'],
        ['Youssef — Merci, je ne suis pas libre ce samedi. Bon anniversaire !', 'Non. Youssef refuse poliment.'],
        ['Qui va apporter une boisson ?', 'Milan apporte de l’eau.'],
      ]}/>
      <p>À deux, invite ton partenaire à une autre fête. Ton partenaire accepte ou propose un autre jour.</p>
    </>
  }
}
