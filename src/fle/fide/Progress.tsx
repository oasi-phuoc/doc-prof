import { AnswerBox } from '@/fle/AnswerBox'
export function Progress({goals}:{goals:string[]}) {
  return <table><thead><tr><th>Je fais le point</th><th>Seul</th><th>Avec aide</th><th>À revoir</th></tr></thead>
    <tbody>{goals.map(g=><tr key={g}><td>{g}</td><td><AnswerBox/></td><td><AnswerBox/></td><td><AnswerBox/></td></tr>)}</tbody></table>
}
