import {
  accent,
  arrow,
  blue,
  dot,
  faint,
  grid,
  ink,
  label,
  line,
  mint,
  pale,
  path,
  picture,
  rect,
  repeat,
  rose,
  teal,
} from './marks'

const apple = (x: number, y: number, green = false) => (
  <g transform={'translate(' + x + ' ' + y + ')'}>
    {path('M0 -5C-10 -11 -9 6 -3 7Q0 6 3 7C9 5 10 -11 0 -5Z', green ? mint : '#feafa1', green ? teal : accent, 1.5)}
    {path('M0 -5Q0 -11 5 -10Q5 -6 0 -5', teal, teal, 1)}
  </g>
)
function apples(n: number, x: number, y: number, green = false) {
  return repeat(n, (i) => apple(x + 18 * i, y, green))
}
function fraction(id: string) {
  const slice = ({ demi: 2, tiers: 3, quart: 4 } as Record<string, number>)[id]
  if (slice) {
    const a = (Math.PI * 2) / slice
    return picture(
      'Une part colorée sur ' + slice + ' parts égales.',
      <>
        {dot(61, 40, 34, pale, blue)}
        {path('M61 40V6A34 34 0 0 1 ' + (61 + 34 * Math.sin(a)) + ' ' + (40 - 34 * Math.cos(a)) + 'Z', mint, teal)}
        {repeat(slice, (i) => line(61, 40, 61 + 34 * Math.sin(i * a), 40 - 34 * Math.cos(i * a), blue, 1.5))}
        {label(126, 24, '1', teal, 20)}
        {line(114, 40, 138, 40)}
        {label(126, 56, slice, ink, 20)}
      </>,
    )
  }
  const [n, d] = id === 'numerateur' ? [3, 4] : id === 'denominateur' ? [2, 5] : [2, 3]
  const bar = (a: number, b: number, y: number) => (
    <>
      {repeat(b, (i) => rect(9 + (i * 100) / b, y, 100 / b, 22, i < a ? mint : 'white', blue))}
      {label(132, y + 11, a + '/' + b, teal, 17)}
    </>
  )
  if (id === 'equivalentes')
    return picture(
      'Une moitié couvre la même longueur que deux quarts.',
      <>
        {bar(1, 2, 9)}
        {bar(2, 4, 47)}
      </>,
    )
  if (id === 'simplifier')
    return picture(
      'Quatre sixièmes et deux tiers occupent la même longueur.',
      <>
        {bar(4, 6, 9)}
        {bar(2, 3, 47)}
      </>,
    )
  return picture(
    n + ' parts colorées sur ' + d + ' parts égales.',
    <>
      {repeat(d, (i) => rect(9 + (i * 94) / d, 23, 94 / d, 34, i < n ? mint : 'white', teal))}
      {id === 'numerateur' && rect(114, 6, 30, 30, rose, 'none')}
      {id === 'denominateur' && rect(114, 44, 30, 30, rose, 'none')}
      {label(129, 21, n, id === 'numerateur' ? accent : ink, 21)}
      {line(112, 40, 146, 40)}
      {label(129, 59, d, id === 'denominateur' ? accent : ink, 21)}
    </>,
  )
}
function chartFunction(id: string) {
  if (id === 'tableau-valeurs')
    return picture(
      'Le tableau associe les nombres 1, 2 et 3 à leurs doubles.',
      <>
        {rect(13, 15, 134, 50, 'white', blue)}
        {rect(13, 15, 44, 50, pale, blue)}
        {line(13, 40, 147, 40, blue)}
        {label(35, 27, 'x')}
        {label(35, 53, 'f(x)')}
        {repeat(3, (i) => (
          <>
            {label(72 + i * 30, 27, i + 1)}
            {label(72 + i * 30, 53, 2 * i + 2, teal)}
          </>
        ))}
      </>,
    )
  if (
    !['graphique', 'fonction-carre', 'affine', 'lineaire', 'ordonnee-origine', 'coefficient-directeur'].includes(id)
  )
    return
  const parabola = id === 'fonction-carre' || id === 'graphique'
  const shift = ['affine', 'ordonnee-origine'].includes(id) ? 10 : 0
  return picture(
    parabola
      ? 'Les points du graphique forment une parabole.'
      : shift
        ? 'La droite coupe l’axe vertical en 1.'
        : 'La droite passe par l’origine.',
    <>
      {grid(20, 10, 12, 6, 10, '#dae4ec')}
      {arrow(12, 60, 149, 60, ink, 1.5)}
      {arrow(80, 74, 80, 4, ink, 1.5)}
      {parabola ? path('M34 7Q80 113 126 7', 'none', teal, 3) : line(73, 74 - shift, 106 - shift / 2, 8, blue, 3)}
      {id === 'fonction-carre' && (
        <>
          {dot(60, 50)}
          {dot(100, 50)}
          {label(121, 66, 'x²', accent)}
        </>
      )}
      {id === 'graphique' && (
        <>
          {dot(40, 20)}
          {dot(80, 60)}
          {dot(120, 20)}
        </>
      )}
      {id === 'coefficient-directeur' && (
        <>
          {path('M80 60H100V20', 'none', accent)}
          {label(116, 39, '+4', accent, 13)}
          {label(94, 70, '+2', accent, 12)}
        </>
      )}
      {id === 'ordonnee-origine' && (
        <>
          {dot(80, 50)}
          {label(68, 48, '1', accent)}
        </>
      )}
      {id === 'lineaire' && (
        <>
          {dot(80, 60)}
          {label(68, 68, 'O', accent, 12)}
        </>
      )}
    </>,
  )
}
export function algebra(topic: string, id: string, alt: string) {
  if (topic === 'nombres-croises' && id !== 'indice') {
    if (id === 'separation')
      return picture(
        alt,
        repeat(5, (i) => (
          <>
            {rect(10 + i * 28, 26, 28, 28, i === 2 ? '#8391a2' : mint)}
            {label(24 + i * 28, 40, '12 34'[i])}
          </>
        )),
      )
    const vertical = id === 'vertical'
    const horizontal = id === 'horizontal'
    return picture(
      alt,
      <>
        {repeat(9, (i) => {
          const col = i % 3,
            row = Math.floor(i / 3)
          const active = vertical ? col === 1 : horizontal ? row === 1 : i === (id === 'case' ? 5 : 4)
          const value = ' 4 123 5 '[i]
          return (
            <>
              {rect(47 + col * 22, 7 + row * 22, 22, 22, active ? mint : value === ' ' ? '#bec9d3' : 'white')}
              {label(58 + col * 22, 18 + row * 22, value, active ? teal : ink)}
            </>
          )
        })}
        {vertical && arrow(125, 9, 125, 70)}
        {horizontal && arrow(15, 40, 42, 40)}
        {id === 'croisement' && rect(69, 29, 22, 22, 'none', accent, 3)}
      </>,
    )
  }
  if (topic === 'fractions') return fraction(id)
  if (topic === 'fonctions') return chartFunction(id)
  if (topic === 'relatifs' && id !== 'signe' && id !== 'zero') {
    const values = id === 'oppose' ? [-2, 2] : id === 'positif' ? [3] : id === 'negatif' ? [-3] : [-4]
    return picture(
      alt,
      <>
        {arrow(9, 42, 152, 42, ink)}
        {repeat(9, (i) => line(16 + 16 * i, 37, 16 + 16 * i, 47))}
        {label(80, 59, '0')}
        {values.map((v) => (
          <g key={v}>
            {dot(80 + 16 * v, 42, 5, v < 0 ? accent : teal)}
            {label(80 + 16 * v, 22, (v < 0 ? '−' : '+') + Math.abs(v), v < 0 ? accent : teal)}
          </g>
        ))}
        {id === 'distance-zero' && (
          <>
            {line(16, 59, 72, 59, blue, 3)}
            {label(44, 70, '4', blue, 13)}
          </>
        )}
      </>,
    )
  }
  switch (id) {
    case 'unite':
    case 'dizaine':
    case 'centaine':
    case 'centieme':
    case 'pourcentage':
    case 'dixieme': {
      const square = ['centaine', 'centieme', 'pourcentage'].includes(id)
      const cols = id === 'unite' ? 1 : 10,
        rows = square ? 10 : 1,
        side = square ? 7 : id === 'unite' ? 36 : 14
      const count = id === 'dixieme' || id === 'centieme' ? 1 : id === 'pourcentage' ? 25 : cols * rows
      const x = 80 - (cols * side) / 2,
        y = 40 - (rows * side) / 2
      return picture(
        count + ' cases colorées sur ' + cols * rows + '.',
        <>
          {repeat(count, (i) =>
            rect(
              x + (i % cols) * side,
              y + Math.floor(i / cols) * side,
              side,
              side,
              count === 1 ? teal : mint,
              'none',
            ),
          )}
          {grid(x, y, cols, rows, side, blue)}
          {id === 'centieme' && arrow(23, 10, 42, 9, accent, 2.5)}
        </>,
      )
    }
    case 'comptine':
      return picture(
        alt,
        <>
          {repeat(5, (i) => label(20 + i * 30, 28, i + 1, blue, 20))}
          {arrow(12, 53, 148, 53, teal, 3)}
        </>,
      )
    case 'pointer':
    case 'cardinal':
    case 'denombrer':
      return picture(
        'Cinq pommes numérotées de 1 à 5.',
        <>
          {repeat(5, (i) => (
            <>
              {apple(28 + i * 26, 41)}
              {label(28 + i * 26, 18, i + 1, blue, 15)}
            </>
          ))}
          {id === 'cardinal'
            ? dot(132, 18, 12, 'none', accent)
            : id === 'pointer'
              ? arrow(80, 73, 80, 53, teal, 3)
              : label(80, 66, '= 5', teal, 18)}
        </>,
      )
    case 'collection':
      return picture(
        alt,
        <>
          {apples(3, 62, 30)}
          {apples(3, 62, 53)}
        </>,
      )
    case 'paire':
    case 'compter-par':
    case 'pair':
    case 'impair': {
      const n = id === 'paire' ? 3 : 4
      return picture(
        alt,
        <>
          {repeat(n, (i) => (
            <>
              {rect(12 + i * 34, 12, 26, 44, pale, blue)}
              {apple(25 + i * 34, 26)}
              {apple(25 + i * 34, 46, true)}
              {id === 'compter-par' && label(25 + i * 34, 68, 2 * (i + 1), teal, 14)}
            </>
          ))}
          {id === 'impair' && apple(151, 37)}
        </>,
      )
    }
    case 'regrouper':
      return picture(
        alt,
        <>
          {apples(5, 44, 29)}
          {apples(5, 44, 54, true)}
        </>,
      )
    case 'deplacer':
      return picture(
        alt,
        <>
          {rect(9, 21, 58, 36, pale, blue)}
          {apples(3, 20, 41)}
          {arrow(97, 40, 73, 40)}
          {apples(2, 117, 41, true)}
        </>,
      )
    case 'correspondance':
    case 'autant':
      return picture(
        alt,
        <>
          {repeat(3, (i) => (
            <>
              {apple(34 + i * 30, 21)}
              {line(34 + i * 30, 31, 34 + i * 30, 49, faint)}
              {apple(34 + i * 30, 61, true)}
            </>
          ))}
          {id === 'correspondance' && apple(124, 21)}
        </>,
      )
    case 'addition':
    case 'somme':
    case 'operation':
    case 'reponse': {
      const a = topic === 'problemes' ? 5 : 3
      return picture(
        a + ' pommes et 2 pommes donnent ' + (a + 2) + ' pommes.',
        <>
          {apples(a, 12, 24)}
          {label(12 + a * 18, 24, '+', teal, 20)}
          {apples(2, 34 + a * 18, 24, true)}
          {id === 'reponse' ? (
            label(80, 59, '7 pommes', teal, 18)
          ) : (
            <>
              {label(63, 58, a + ' + 2 =', ink, 19)}
              {id === 'somme' && dot(111, 58, 17, mint, teal)}
              {label(111, 58, a + 2, teal, 21)}
            </>
          )}
        </>,
      )
    }
    case 'signe-plus':
      return picture(
        alt,
        <>
          {apple(43, 41)}
          {label(80, 40, '+', teal, 38)}
          {apple(117, 41, true)}
        </>,
      )
    case 'addition-posee':
      return picture(
        alt,
        <>
          {repeat(2, (i) => (
            <>
              {rect(60 + i * 26, 6, 26, 68, i === 0 ? pale : mint, 'none')}
              {label(73 + i * 26, 18, '24'[i])}
              {label(73 + i * 26, 38, '13'[i])}
              {label(73 + i * 26, 62, '37'[i])}
            </>
          ))}
          {label(48, 38, '+')}
          {line(42, 50, 112, 50)}
        </>,
      )
    case 'retenue':
      return picture(
        alt,
        <>
          {label(81, 9, '1', accent, 14)}
          {label(81, 25, '2')}
          {label(103, 25, '8')}
          {label(57, 42, '+')}
          {label(103, 42, '5')}
          {line(52, 52, 117, 52)}
          {label(81, 65, '3', teal)}
          {label(103, 65, '3', teal)}
          {arrow(65, 9, 74, 9, accent)}
        </>,
      )
    case 'soustraction':
    case 'quantite-depart':
      return picture(
        alt,
        <>
          {apples(id === 'soustraction' ? 5 : 7, id === 'soustraction' ? 44 : 26, 41)}
          {id === 'soustraction' && (
            <>
              {line(88, 51, 108, 28, ink, 3)}
              {line(106, 51, 126, 28, ink, 3)}
            </>
          )}
        </>,
      )
    case 'echange':
      return picture(
        'Une barre de dix donne dix unités séparées.',
        <>
          {grid(20, 10, 10, 1, 12, blue)}
          {arrow(80, 29, 80, 48)}
          {repeat(10, (i) => rect(7 + i * 15, 55, 11, 11, mint, teal))}
        </>,
      )
    case 'egal':
    case 'inferieur':
    case 'superieur':
      return picture(
        alt,
        <>
          {apples(2, 21, 29)}
          {apples(2, 119, 29, true)}
          {id === 'superieur' && apples(2, 21, 53)}
          {id === 'inferieur' && apples(2, 119, 53, true)}
          {label(80, 40, id === 'egal' ? '=' : id === 'inferieur' ? '<' : '>', blue, 30)}
        </>,
      )
    case 'ranger':
      return picture(alt, label(80, 40, '2 < 5 < 8', teal, 23))
    case 'difference':
    case 'arrondir':
    case 'multiple': {
      const unit = id === 'arrondir' ? 40 : 0,
        step = id === 'multiple' ? 11 : 13
      return picture(
        alt,
        <>
          {line(11, 44, 149, 44)}
          {repeat(id === 'multiple' ? 13 : 11, (i) => line(15 + i * step, 39, 15 + i * step, 49, ink, 1.4))}
          {(id === 'multiple' ? [0, 3, 6, 9, 12] : id === 'arrondir' ? [0, 7, 10] : [4, 7]).map((i) => (
            <g key={i}>
              {dot(15 + step * i, 44, 4)}
              {label(15 + step * i, 62, i + unit, blue, 14)}
            </g>
          ))}
          {id === 'arrondir' && arrow(106, 25, 145, 25, teal, 3)}
          {id === 'difference' && (
            <>
              {line(67, 27, 106, 27, teal, 3)}
              {label(86, 14, '3', teal)}
            </>
          )}
        </>,
      )
    }
    case 'multiplication':
    case 'produit':
    case 'division':
    case 'reste':
    case 'diviseur': {
      const n = id === 'diviseur' ? 4 : 3,
        items = id === 'reste' || id === 'diviseur' ? 3 : 4
      return picture(
        n + ' groupes de ' + items + (id === 'reste' ? ' et une unité restante.' : '.'),
        <>
          {repeat(n, (i) => (
            <>
              {rect(7 + i * 38, 8, 32, 43, pale, blue)}
              {repeat(items, (j) => dot(17 + i * 38 + (j % 2) * 12, 21 + Math.floor(j / 2) * 16, 5, teal))}
            </>
          ))}
          {id === 'reste' && dot(139, 30, 7)}
          {id === 'produit' ? (
            <>
              {label(62, 65, '3 × 4 =')}
              {label(105, 65, '12', accent, 18)}
            </>
          ) : (
            label(
              80,
              65,
              id === 'reste'
                ? '9 + 1 = 10'
                : id === 'division'
                  ? '12 ÷ 3 = 4'
                  : id === 'diviseur'
                    ? '12 ÷ 3 = 4'
                    : '3 × 4 = 12',
              ink,
              16,
            )
          )}
        </>,
      )
    }
    case 'carre':
    case 'carre-parfait': {
      const n = topic === 'pythagore' ? 5 : id === 'carre' ? 4 : 6
      return picture(
        n + ' rangées de ' + n + ' carreaux.',
        <>
          {rect(7, 10, 60, 60, mint, 'none')}
          {grid(7, 10, n, n, 60 / n, teal)}
          {label(113, 40, n + '² = ' + n * n, ink, 19)}
        </>,
      )
    }
    case 'equation':
      return picture(
        'Une égalité équilibrée, x plus deux vaut cinq.',
        <>
          {label(39, 28, 'x + 2', blue, 18)}
          {label(121, 28, '5', teal, 18)}
          {label(80, 28, '=', ink, 18)}
          {line(14, 44, 146, 44, ink, 2.5)}
          {path('M80 44L65 67H95Z', pale, blue)}
        </>,
      )
  }
}
