// Mettre en évidence chaque action de la consigne, y compris après « et ».
const actions = new Set((
  'accordez ajoutez associez barrez cachez choisissez classez cochez comparez complétez corrigez dites écoutez écrivez ' +
  'entourez expliquez faites identifiez inversez commencez présentez situez jouez lisez numérotez observez passez recopiez réécrivez regardez reliez remettez remplacez ' +
  'répétez répondez retrouvez séparez soulignez transformez trouvez utilisez'
).split(' '))

export function Consigne({text, number}: {text:string, number?:number}) {
  return <>
    {number != null && <h3 className="fle-exercise-no">Exercice {number}</h3>}
    <p className="fle-instruction">{text.split(/(\p{L}+)/u).map((word,i)=>
      actions.has(word.toLowerCase()) ? <b key={i}>{word}</b> : word)}</p>
  </>
}
