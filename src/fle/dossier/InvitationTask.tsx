import type { InvitationUnit } from './invitations'
import { Answers } from './TaskAnswers'
import './invitations.css'

const times = [[8, 15], [2, 30], [5, 10], [9, 45]] as const

export function InvitationTask({unit, correction}: {unit: InvitationUnit, correction: boolean}) {
  switch (unit) {
    case 'dateInvitation': return <>
      <h2>Je complète le calendrier</h2>
      <p>Les dates sont déjà inscrites. Écrivez les jours manquants dans la première ligne du calendrier.</p>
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
        ['Écrivez la date complète de la fête après le changement.', 'Dimanche 14 juin 2026.'],
      ]}/>
    </>
    case 'heureInvitation': return <>
      <h2>Je lis les aiguilles</h2>
      <div className="fd-note"><p><b>Petite aiguille bleue</b> · Lisez la dernière heure passée.</p>
        <p><b className="fd-minute">Grande aiguille orange</b> · Partez de 12 et comptez de 5 en 5. Sur le 12, il y a zéro minute.</p></div>
      <p>Écrivez l’heure et les minutes sous chaque cadran.</p>
      <div className="fd-clocks">{times.map(([hour,minute],index) =>
        <figure key={hour}><img src={`/lib/images/grammaire/fle/supports/horloge-${hour}h${minute}.webp`} alt={'Horloge ' + (index + 1)}/>
          <figcaption><b className="fle-num">{index + 1}.</b> {correction ? <b className="fd-key">{hour} h {minute}</b> : <> <span className="fle-blank"/> h <span className="fle-blank"/></>}</figcaption>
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
        ['Proposez d’apporter un de ces produits.', 'J’apporte le jus d’orange.'],
        ['Demandez à votre ami d’apporter l’autre.', 'Tu apportes l’eau gazeuse ?'],
      ]}/>
    </>
    case 'a1-l03': return <>
      <h2>Je réponds à une invitation</h2>
      <div className="fd-invite">
        <h3>Samedi 13 juin · Pique-nique au parc</h3>
        <p>Je fête mon anniversaire. On se retrouve à midi près de la fontaine. Apporte une boisson. Merci de me répondre avant jeudi.</p>
        <p>Kateryna</p>
      </div>
      <p>Pour chaque réponse, écrivez « oui », « non » ou « à confirmer ».</p>
      <Answers correction={correction} rows={[
        ['Milan — Merci, je viens avec plaisir. J’apporte de l’eau.', 'Oui. Milan accepte.'],
        ['Léna — Je dois vérifier mon horaire. Je te redis demain.', 'À confirmer. Léna ne sait pas encore.'],
        ['Youssef — Merci, je ne suis pas libre ce samedi. Bon anniversaire !', 'Non. Youssef refuse poliment.'],
        ['Qui va apporter une boisson ?', 'Milan apporte de l’eau.'],
      ]}/>
      <p>À deux, invitez votre partenaire à une autre fête. Votre partenaire accepte ou propose un autre jour.</p>
    </>
  }
}
