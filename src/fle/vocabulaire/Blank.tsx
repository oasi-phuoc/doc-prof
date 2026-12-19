export type Answers = { correction: boolean }

export function Blank({ answer, correction }: Answers & { answer: string }) {
  return <span className="fv-blank">{correction ? answer : null}</span>
}
