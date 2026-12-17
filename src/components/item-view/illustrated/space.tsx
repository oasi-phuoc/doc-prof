import {
  arrow,
  blue,
  amber,
  green,
  ink,
  grid,
  sky,
  mint,
  sand,
  box,
  path,
  line,
  dot,
  label,
  lattice,
  series,
} from './drawing'

// Oblique projection. Adjacent faces share exactly the same vertices.
function block(x: number, y: number, a: number, b: number, c: number, size: number, fill = sky, showGrid = true) {
  const w = a * size,
    h = c * size,
    u = b * size * 0.52,
    v = b * size * 0.34
  return (
    <>
      {path(`M${x} ${y}l${u} -${v}h${w}l-${u} ${v}Z`, mint)}
      {path(`M${x + w} ${y}l${u} -${v}v${h}l-${u} ${v}Z`, sand)}
      {box(x, y, w, h, fill)}
      {showGrid && (
        <>
          {series(a - 1, (i) => {
            const l = x + (i + 1) * size
            return (
              <>
                {line(l, y, l, y + h, ink, 1)}
                {line(l, y, l + u, y - v, ink, 1)}
              </>
            )
          })}
          {series(b - 1, (i) => {
            const l = x + (u * (i + 1)) / b,
              t = y - (v * (i + 1)) / b
            return (
              <>
                {line(l, t, l + w, t, ink, 1)}
                {line(l + w, t, l + w, t + h, ink, 1)}
              </>
            )
          })}
          {series(c - 1, (i) => {
            const t = y + (i + 1) * size
            return (
              <>
                {line(x, t, x + w, t, ink, 1)}
                {line(x + w, t, x + w + u, t - v, ink, 1)}
              </>
            )
          })}
        </>
      )}
    </>
  )
}
function solid(type: string) {
  switch (type) {
    case 'cube':
      return block(211, 62, 1, 1, 1, 125, sky, false)
    case 'pave':
      return block(171, 68, 2, 1, 1, 101, sky, false)
    case 'prism':
      return (
        <>
          {path('M152 181L295 104H445L302 181Z', sand)}
          {path('M152 81L295 4 445 104 302 181Z', mint)}
          {path('M152 81V181H302Z', sky, blue)}
          {box(152, 168, 13, 13)}
          {label(227, 202, '6 cm')}
          {label(112, 137, '4 cm')}
          {label(417, 167, '8 cm')}
        </>
      )
    case 'sphere':
    case 'ball':
      return (
        <>
          {dot(300, 105, 86, sky, blue)}
          <ellipse
            cx={300}
            cy={105}
            rx={86}
            ry={21}
            fill="none"
            stroke={blue}
            strokeDasharray="5 4"
            strokeWidth={1.8}
          />
          {dot(300, 105)}
          {line(300, 105, 386, 105, amber, 3)}
          {label(337, 78, type === 'sphere' ? 'rayon' : '3 cm', 17, amber)}
        </>
      )
    case 'pyramid':
      return (
        <>
          {path('M183 149L300 14 417 149 300 192Z', sky, blue)}
          {path('M300 14L417 149 300 192Z', mint, green)}
          {path('M183 149L300 106 417 149', 'none', grid)}
          {line(300, 14, 300, 149, amber, 3, true)}
          {dot(300, 149, 4, amber)}
          {label(337, 114, '9 cm', 18, amber)}
          {label(212, 194, '4 cm')}
        </>
      )
    default: {
      const cone = type === 'cone' || type === 'conev'
      return (
        <>
          {path(cone ? 'M206 160L300 14 394 160Z' : 'M206 160V47H394V160Z', sky, blue)}
          <ellipse cx="300" cy="160" rx="94" ry="28" fill={mint} stroke={green} strokeWidth={2} />
          {!cone && <ellipse cx="300" cy="47" rx="94" ry="28" fill={mint} stroke={green} strokeWidth={2} />}
          {type === 'tank' && (
            <>
              {line(206, 47, 394, 47, ink)}
              {label(300, 40, '8 cm', 16)}
              {line(425, 47, 425, 160, amber, 3)}
              {label(467, 110, '5 cm', 18, amber)}
            </>
          )}
          {type === 'conev' && (
            <>
              {line(300, 14, 300, 160, amber, 3, true)}
              {line(300, 160, 394, 160, amber, 3)}
              {box(300, 148, 12, 12)}
              {label(337, 113, '6 cm', 18, amber)}
              {label(349, 149, '2 cm', 16, amber)}
            </>
          )}
        </>
      )
    }
  }
}
function views(type: string) {
  if (type === 'arrows')
    return (
      <>
        {box(152, 58, 110, 91, sky, blue)}
        {box(152, 139, 110, 10, green, green)}
        {series(8, (i) => {
          const t = ((i - 5) * Math.PI) / 4,
            dx = Math.sin(t),
            dy = Math.cos(t)
          return (
            <>
              {arrow(207 + dx * 106, 104 + dy * 80, 207 + dx * 83, 104 + dy * 57, i === 5 ? green : blue)}
              {label(207 + dx * 124, 110 + dy * 94, i + 1, 16, i === 5 ? green : ink)}
            </>
          )
        })}
        {box(386, 55, 140, 91, mint, green)}
        {box(387, 83, 138, 22, sand, amber)}
        {label(456, 178, 'Vue depuis 6', 17, green)}
      </>
    )
  if (type === 'side')
    return (
      <>
        {block(153, 48, 1, 1, 3, 40)}
        {block(132.2, 141.6, 1, 1, 1, 40, mint)}
        {arrow(86, 185, 121, 163)}
        {series(3, (i) => box(315, 46 + i * 40, 40, 40, i === 2 ? mint : sky))}
        {box(463, 66, 40, 40, sky)}
        {box(463, 106, 40, 40, mint)}
        {label(335, 193, 'De côté')}
        {label(483, 193, 'De dessus')}
      </>
    )
  return (
    <>
      {series(4, (i) => {
        const n = [2, 3, 1, 2][i],
          x = 90 + (i % 2) * 42 + (i < 2 ? 21.84 : 0)
        return (
          <>
            {block(x, 177 - n * 42 - (i < 2 ? 14.28 : 0), 1, 1, n, 42)}
            {box(369 + (i % 2) * 61, 32 + Math.floor(i / 2) * 61, 61, 61, mint)}
            {label(400 + (i % 2) * 61, 72 + Math.floor(i / 2) * 61, n, 27)}
          </>
        )
      })}
      {label(430, 185, 'Avant')}
      {arrow(256, 105, 332, 105)}
    </>
  )
}
function pyth(type: string) {
  if (type === 'squares')
    return (
      <g transform="translate(36 30) scale(.86)">
        {path('M252 105H324L252 51Z', sand)}
        {box(252, 105, 72, 72, sky, blue)}
        {box(198, 51, 54, 54, sky, blue)}
        {path('M252 51L306 -21 378 33 324 105Z', mint, green)}
        {label(225, 85, 9)}
        {label(288, 149, 16)}
        {label(316, 52, 25)}
        {label(466, 105, '9 + 16 = 25', 21, green)}
      </g>
    )
  if (type === 'grid')
    return (
      <>
        {lattice(210, 15, 10, 10, 18)}
        {line(246, 177, 354, 33, blue, 3)}
        {line(246, 177, 354, 177, amber, 2, true)}
        {line(354, 177, 354, 33, amber, 2, true)}
        {label(230, 178, 'A')}
        {label(368, 34, 'B')}
        {label(300, 169, 6)}
        {label(368, 111, 8)}
      </>
    )
  if (type === 'test')
    return series(2, (i) => {
      // Six and eight are the adjacent sides. The third side determines the angle.
      const dx = i ? (-21 * 18) / 16 : 0,
        h = Math.sqrt(108 ** 2 - dx ** 2)
      return (
        <g transform={`translate(${92 + 274 * i} 169)`}>
          {path(`M0 0L${dx} -${h} 144 0Z`, i ? sand : sky, i ? amber : blue)}
          {label(-13, 13, 'A', 15)}
          {label(161, 9, 'B', 15)}
          {label(dx, -h - 11, 'C', 15)}
          {label(72, 24, '8 cm')}
          {label(-47 + dx / 2, -51, '6 cm')}
          {label(113, -66, i ? '11 cm' : '10 cm')}
        </g>
      )
    })
  if (type === 'ladder')
    return (
      <>
        {box(175, 17, 23, 161, sky, blue)}
        {line(141, 178, 438, 178)}
        {box(198, 161, 17, 17)}
        {line(198, 18, 318, 178, amber, 5)}
        {series(8, (i) => line(203 + 13 * i, 38 + (i * 52) / 3, 222 + 13 * i, 24 + (i * 52) / 3, amber, 3))}
        {label(257, 201, '3 m')}
        {label(325, 90, '5 m')}
        {label(145, 104, '? m', 22, green)}
      </>
    )
  const w = type === 'side' ? 65 : 100,
    h = type === 'side' ? 156 : 140
  return (
    <>
      {path(`M236 178h${w}l-${w} -${h}Z`, sky, blue)}
      {box(236, 162, 16, 16, 'white', green)}
      {line(236, 178 - h, 236 + w, 178, amber, 3)}
      {label(219, 192, 'A')}
      {label(251 + w, 192, 'B')}
      {label(219, 183 - h, 'C')}
      {type !== 'identify' && (
        <>
          {label(236 + w / 2, 201, '5 cm')}
          {label(192, 110, type === 'hyp' ? '7 cm' : '? cm')}
        </>
      )}
      {label(359, 90, type === 'hyp' ? '? cm' : type === 'side' ? '13 cm' : 'hypoténuse', 18, amber)}
    </>
  )
}
export function space(kind: string, value: string) {
  switch (kind) {
    case 'pyth':
      return pyth(value)
    case 'view':
      return views(value)
    case 'solid':
      return solid(value)
    case 'blocks': {
      const [a, b, c] = value.split(',').map(Number)
      const u = 145 / (c + 0.34 * b),
        x = 300 - ((a + 0.52 * b) * u) / 2
      return (
        <>
          {block(x, 167 - c * u, a, b, c, u)}
          {label(300, 198, `${a} × ${b} × ${c} = ${a * b * c}`, 22, green)}
        </>
      )
    }
    case 'layers':
      return series(3, (i) => (
        <>
          {lattice(46 + i * 190, 52, [4, 4, 3][i], [3, 2, 1][i], 31, [sky, mint, sand][i])}
          {label(106 + i * 190, 180, [12, 8, 3][i] + ' cubes')}
        </>
      ))
    case 'joined':
      return (
        <>
          {block(158, 110, 10, 4, 3, 21, sky, false)}
          {block(158, 68, 4, 4, 2, 21, mint, false)}
          {label(263, 201, '10 cm')}
          {label(119, 142, '3 cm')}
          {label(119, 95, '2 cm')}
          {label(209, 28, '4 cm')}
          {label(438, 86, '4 cm')}
        </>
      )
    case 'water':
      return value === 'tank' ? (
        <>
          {block(165, 55, 4, 2, 3, 42, 'white', false)}
          {box(165, 76, 168, 105, sky, blue)}
          {label(246, 202, '40 cm')}
          {label(371, 181, '20 cm')}
          {label(118, 128, '25 cm', 18, blue)}
          {label(430, 105, '30 cm')}
        </>
      ) : (
        series(2, (i) => (
          <g transform={`translate(${92 + i * 267} 15)`}>
            {box(0, 0, 144, 155, 'white', ink)}
            {box(0, i ? 25 : 51, 144, i ? 130 : 104, sky, blue)}
            {i === 1 && path('M41 142L53 87 98 81 117 112 109 151Z', sand, amber)}
            {label(72, i ? 18 : 44, i ? '10 cm' : '8 cm')}
            {label(72, 183, '10 cm × 8 cm')}
          </g>
        ))
      )
    default:
      return null
  }
}
