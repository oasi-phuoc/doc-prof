// Les consignes du catalogue tutoient l’élève. Garder leur formulation,
// y compris quand une consigne contient deux actions ou commence par une question.
const actions = new Set((
  'accorde ajoute associe barre cache choisis classe coche compare complète corrige dis écoute écris ' +
  'entoure explique fais joue lis numérote observe passe recopie réécris regarde relie remets remplace ' +
  'répète réponds retrouve sépare souligne transformer utilise'
).split(' '))

export function Consigne({text, number}: {text:string, number?:number}) {
  return <>
    {number != null && <h3 className="fle-exercise-no">Exercice {number}</h3>}
    <p className="fle-instruction">{text.split(/(\p{L}+)/u).map((word,i)=>
      actions.has(word.toLowerCase()) ? <b key={i}>{word}</b> : word)}</p>
  </>
}
