import { AnswerBox } from '../AnswerBox'
import type { ExerciseCard } from './practice'
import { nounValues } from './genre-nombre'
import './genre-nombre.css'

const columns=['masculin','féminin','singulier','pluriel']

export function GenreNombre({rows,correction,offset=0}:{
  rows:ExerciseCard[],correction:boolean,offset?:number
}) {
  return <table className="fle-genre-nombre">
    <thead><tr><th scope="col">Nom</th>{columns.map(col=>
      <th key={col} scope="col">{col[0].toUpperCase()+col.slice(1)}</th>)}</tr></thead>
    <tbody>{rows.map((c,i)=>{
      const values=nounValues(c,c.index??(offset+i))
      if (!values) return null
      const [name,gender,number]=c.custom??values
      return <tr key={i}>
        <th scope="row"><b className="fle-num">{offset+i+1}.</b> {name}</th>
        {columns.map((col,j)=><td key={col}><AnswerBox checked={correction && (j<2?gender:number)===col}/></td>)}
      </tr>
    })}</tbody>
  </table>
}
