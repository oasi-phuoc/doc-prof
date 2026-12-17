import {
  arrow,
  blue,
  amber,
  green,
  ink,
  grid,
  sky,
  mint,
  box,
  path,
  line,
  dot,
  label,
  lattice,
  series,
} from './drawing'

function graph(mode: string, root = 0) {
  const tariff = mode === 'tariff',
    both = ['mirror', 'quadrant'].includes(mode)
  const minX = root ? -root - 1 : both ? -4 : 0,
    maxX = root ? root + 1 : both ? 4 : 5
  const maxY = root ? root * root + 2 : tariff ? 25 : mode === 'affine' ? 9 : both ? 4 : 7,
    minY = both ? -4 : 0
  const sy = 160 / (maxY - minY),
    sx = both ? sy : root ? 36 : 54
  const x = (n: number) => 216 + (n - (minX + maxX) / 2) * sx,
    y = (n: number) => 177 - (n - minY) * sy
  const segment = (a: number, b: number, c: number, d: number, color = blue) => line(x(a), y(b), x(c), y(d), color, 3)
  const point = (a: number, b: number) => (
    <>
      {line(x(a), y(0), x(a), y(b), amber, 2, true)}
      {line(x(0), y(b), x(a), y(b), amber, 2, true)}
      {dot(x(a), y(b), 5, amber)}
    </>
  )
  const tick = tariff ? 5 : root === 4 ? 4 : 1
  const legend: Record<string, string[]> = {
    affine: ['y = 2x + 1', '(3 ; 7)'],
    linear: ['y = x + 2', '(0 ; 2) et (2 ; 4)'],
    tariff: ['5x', '3x + 6', '3 unités • 15 CHF'],
    quadrant: ['C (−2 ; 3)', 'cadran II'],
    point: ['A (3 ; 2)', '3 à droite, 2 en haut'],
    crossing: ['y = 0,5x + 2', 'y = 5 − x', '(2 ; 3)'],
    mirror: ['P (2 ; 3)', 'P′ (−2 ; 3)'],
    curve: ['y = x²', 'y = ' + root * root, 'x = ±' + root],
  }
  return (
    <>
      {series(maxX - minX + 1, (i) => {
        const v = minX + i
        return (
          <>
            {line(x(v), y(minY), x(v), y(maxY), grid, 1)}
            {label(x(v) - (v ? 0 : 10), y(0) + 18, v, 14)}
          </>
        )
      })}
      {series(Math.floor((maxY - minY) / tick) + 1, (i) => {
        const v = minY + i * tick
        return (
          v !== 0 && (
            <>
              {line(x(minX), y(v), x(maxX), y(v), grid, 1)}
              {!both && !root && label(x(0) - 19, y(v) + 5, v, 14)}
            </>
          )
        )
      })}
      {arrow(x(minX), y(0), x(maxX) + 14, y(0), ink)}
      {arrow(x(0), y(minY), x(0), 5, ink)}
      {label(x(maxX) + 29, y(0) + 6, 'x', 16)}
      {label(x(0) + 16, 16, 'y', 16)}
      {mode === 'affine' && (
        <>
          {segment(0, 1, 4, 9)}
          {point(3, 7)}
        </>
      )}
      {mode === 'linear' && (
        <>
          {segment(0, 2, 5, 7)}
          {point(0, 2)}
          {point(2, 4)}
        </>
      )}
      {mode === 'tariff' && (
        <>
          {segment(0, 0, 5, 25)}
          {segment(0, 6, 5, 21, green)}
          {point(3, 15)}
        </>
      )}
      {mode === 'crossing' && (
        <>
          {segment(0, 2, 5, 4.5)}
          {segment(0, 5, 5, 0, green)}
          {point(2, 3)}
        </>
      )}
      {mode === 'point' && point(3, 2)}
      {both && point(-2, 3)}
      {mode === 'mirror' && point(2, 3)}
      {root > 0 && (
        <>
          {path(
            `M${x(-root)} ${y(root * root)}Q${x(0)} ${y(-root * root)} ${x(root)} ${y(root * root)}`,
            'none',
            blue,
            3,
          )}
          {segment(minX, root * root, maxX, root * root, green)}
          {point(root, root * root)}
          {point(-root, root * root)}
        </>
      )}
      {(both || root > 0) &&
        series(Math.floor((maxY - minY) / tick) + 1, (i) => {
          const v = minY + i * tick
          return (
            v !== 0 && (
              <>
                {box(x(0) - 30, y(v) - 8, 21, 16, '#f1f7fc', 'none')}
                {label(x(0) - 19, y(v) + 5, v, 14)}
              </>
            )
          )
        })}
      {legend[mode].map((s, i) => (
        <g key={s}>{label(492, 72 + 42 * i, s, s.length > 16 ? 16 : 18, [blue, green, amber][i])}</g>
      ))}
    </>
  )
}

function maps(kind: string) {
  if (kind === 'grids')
    return series(2, (i) => (
      <g transform={`translate(${100 + 305 * i} 39) skewX(${i ? -18 : 0})`}>
        {lattice(0, 0, 4, 4, 37)}
        {series(4, (j) => (
          <>
            {label(18 + j * 37, -10, 'ABCD'[j], 16)}
            {label(-18, 24 + j * 37, j + 1, 16)}
          </>
        ))}
        {label(56, 64, '★', 26, amber)}
      </g>
    ))
  if (kind === 'radial') {
    const pos = (i: number, r: number) => [
      220 + Math.sin((i * Math.PI * 2) / 7) * r,
      105 - Math.cos((i * Math.PI * 2) / 7) * r,
    ]
    return (
      <>
        {series(4, (i) => dot(220, 105, (i + 1) * 19, 'none', grid))}
        {series(7, (i) => (
          <>
            {line(220, 105, pos(i, 76)[0], pos(i, 76)[1], blue, 1.5)}
            {label(pos(i, 92)[0], pos(i, 92)[1] + 5, 'ABCDEFG'[i], 15)}
          </>
        ))}
        {series(4, (i) => label(208, 110 - (i + 1) * 19, i + 1, 13))}
        {label(pos(1, 38)[0], pos(1, 38)[1] + 7, '★', 24, amber)}
        {label(pos(4, 76)[0], pos(4, 76)[1] + 7, '▲', 22, green)}
        {label(425, 90, '★   B2', 23, amber)}
        {label(425, 140, '▲   E4', 23, green)}
      </>
    )
  }
  return (
    <>
      {lattice(75, 35, 5, 4, 40)}
      {series(5, (i) => (
        <>
          {label(95 + i * 40, 25, 'ABCDE'[i], 17)}
          {i < 4 && label(55, 61 + i * 40, i + 1, 17)}
        </>
      ))}
      {kind === 'map' ? (
        <>
          {box(121, 121, 28, 28, sky, blue)}
          {dot(175, 95, 13, amber)}
          {box(325, 66, 22, 22, sky, blue)}
          {label(415, 84, 'Gare')}
          {dot(336, 127, 12, amber)}
          {label(429, 133, 'Boulangerie')}
        </>
      ) : (
        <>
          {dot(135, 95, 6)}
          {arrow(135, 95, 215, 95)}
          {arrow(215, 95, 215, 135)}
          {dot(215, 135, 6, green)}
          {arrow(425, 151, 425, 57, blue)}
          {line(379, 104, 471, 104, blue)}
          {label(425, 41, 'Nord')}
          {label(425, 177, 'Sud')}
          {label(504, 111, 'Est')}
          {label(336, 111, 'Ouest')}
        </>
      )}
    </>
  )
}

function transform(mode: string) {
  if (['grow', 'shrink', 'copy'].includes(mode))
    return (
      <>
        {series(2, (i) => {
          const n = mode === 'copy' ? 3 : (mode === 'grow' ? i : 1 - i) + 1
          return (
            <g transform={`translate(${67 + i * 290} 32)`}>
              {lattice(0, 0, 8, 6, 24)}
              {path(`M24 120h${48 * n}l-${24 * n} -${24 * n}Z`, i ? mint : sky, i ? green : blue, 3)}
            </g>
          )
        })}
        {label(308, 89, mode === 'grow' ? '× 2' : mode === 'copy' ? '× 1' : '÷ 2', 19)}
        {arrow(271, 105, 342, 105)}
      </>
    )
  return (
    <>
      {lattice(132, 21, 16, 8, 21)}
      {mode === 'mirror' && (
        <>
          {line(300, 16, 300, 194, amber, 3)}
          {line(237, 84, 363, 84, ink, 2, true)}
          {path('M237 84H195V147Z', sky, blue)}
          {path('M363 84H405V147Z', mint, green)}
          {label(237, 74, 'A')}
          {label(363, 74, 'A′')}
          {label(267, 106, 3)}
          {label(333, 106, 3)}
        </>
      )}
      {mode === 'slide' && (
        <>
          {path('M195 147V105L237 147Z', sky, blue)}
          {path('M258 126V84L300 126Z', mint, green)}
          {arrow(195, 105, 258, 84)}
          {label(181, 94, 'A', 17)}
          {label(269, 74, 'A′', 17)}
          {label(365, 60, '3 à droite, 1 en haut', 16)}
        </>
      )}
      {mode === 'turn' && (
        <>
          {line(237, 105, 300, 105, blue, 3)}
          {line(300, 105, 300, 42, green, 3)}
          {path('M237 105A63 63 0 0 1 300 42', 'none', amber, 3)}
          {arrow(284, 43, 300, 42)}
          {label(218, 109, 'A')}
          {label(320, 49, 'A′')}
          {label(321, 127, 'O')}
          {label(264, 90, '90°')}
        </>
      )}
      {mode === 'half' && (
        <>
          {line(258, 42, 342, 168, amber, 2)}
          {dot(342, 168, 6)}
          {dot(258, 42, 6, green)}
          {dot(300, 105, 5, ink)}
          {label(321, 106, 'O')}
          {label(419, 171, 'A (2 ; −3)')}
          {label(201, 48, 'A′ (−2 ; 3)')}
        </>
      )}
    </>
  )
}

export function coordinates(kind: string, value: string) {
  switch (kind) {
    case 'graph':
      return graph(value)
    case 'curve':
      return graph('curve', Math.sqrt(Number(value)))
    case 'grid':
      return transform(value)
    case 'grids':
    case 'radial':
    case 'map':
    case 'mapwalk':
      return maps(kind)
    case 'axes':
      return (
        <>
          {box(93, 29, 136, 136, sky, blue)}
          {box(320, 52, 200, 90, mint, green)}
          {series(2, (i) => (
            <>
              {line(161 + i * 259, 18, 161 + i * 259, 176, amber, 2, true)}
              {line(74 + i * 227, 97, 248 + i * 291, 97, amber, 2, true)}
            </>
          ))}
          {line(85, 21, 237, 173, amber, 2, true)}
          {line(85, 173, 237, 21, amber, 2, true)}
          {label(161, 198, '4 axes')}
          {label(420, 198, '2 axes')}
        </>
      )
    default:
      return null
  }
}
