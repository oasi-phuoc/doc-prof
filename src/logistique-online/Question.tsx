import type { OnlineQuestion } from './model'

export function QuestionContent({ question }: { question: OnlineQuestion }) {
  return <>
    <div className="online-text">{question.prompt}</div>
    {question.images?.map((image, index) => <figure key={index}>
      <img src={image.src} alt={image.alt} />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>)}
    {question.table && <div className="online-table"><table>
      {question.table.title && <caption>{question.table.title}</caption>}
      <thead><tr>{question.table.headers.map((header, index) => <th scope="col" key={index}>{header}</th>)}</tr></thead>
      <tbody>{question.table.rows.map((row, index) => <tr key={index}>{row.map((cell, column) => <td key={column}>{cell}</td>)}</tr>)}</tbody>
    </table></div>}
  </>
}

export const showAnswer = (answer: string | undefined) => answer?.replace(/\u001f/g, '\n') || 'Sans réponse'
