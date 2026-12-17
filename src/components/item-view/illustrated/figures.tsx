import {
  arrow,
  blue,
  amber,
  green,
  ink,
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

const polygons: Record<string, number[][]> = {
  carre: [
    [225, 30],
    [375, 30],
    [375, 180],
    [225, 180],
  ],
  rectangle: [
    [167, 41],
    [433, 41],
    [433, 169],
    [167, 169],
  ],
  losange: [
    [300, 20],
    [450, 105],
    [300, 190],
    [150, 105],
  ],
  parallelogramme: [
    [228, 40],
    [452, 40],
    [372, 170],
    [148, 170],
  ],
  trapeze: [
    [251, 40],
    [407, 40],
    [448, 170],
    [152, 170],
  ],
  'trapeze-isocele': [
    [228, 40],
    [372, 40],
    [448, 170],
    [152, 170],
  ],
  'trapeze-rectangle': [
    [170, 40],
    [370, 40],
    [430, 170],
    [170, 170],
  ],
  triangle: [
    [160, 178],
    [336, 26],
    [440, 178],
  ],
  'triangle-equilateral': [
    [210, 183],
    [300, 183 - 90 * Math.sqrt(3)],
    [390, 183],
  ],
  'triangle-isocele': [
    [180, 178],
    [300, 27],
    [420, 178],
  ],
  'triangle-rectangle': [
    [181, 178],
    [181, 31],
    [419, 178],
  ],
  pentagone: Array.from({ length: 5 }, (_, i) => [
    300 + 91 * Math.sin((i * 2 * Math.PI) / 5),
    105 - 91 * Math.cos((i * 2 * Math.PI) / 5),
  ]),
}

export function shape(mode: string, legend = true) {
  if (mode === 'cercle' || mode === 'ovale')
    return (
      <>
        <ellipse
          cx="300"
          cy="105"
          rx={mode === 'cercle' ? 82 : 150}
          ry="82"
          fill={sky}
          stroke={blue}
          strokeWidth="3"
        />
        {line(300, 23, 300, 187, green, 2, true)}
        {line(mode === 'cercle' ? 218 : 150, 105, mode === 'cercle' ? 382 : 450, 105, green, 2, true)}
        {dot(300, 105)}
        {mode === 'cercle' && (
          <>
            {line(300, 105, 382, 105, amber, 3)}
            {label(340, 93, 'rayon', 17, amber)}
          </>
        )}
      </>
    )
  const points = polygons[mode]
  const lengths = points.map(([x, y], i) =>
    Math.round(Math.hypot(points[(i + 1) % points.length][0] - x, points[(i + 1) % points.length][1] - y) * 100),
  )
  const equal = [...new Set(lengths.filter((n) => lengths.filter((v) => v === n).length > 1))]
  return (
    <>
      {path('M' + points.join(' ') + 'Z', sky, blue, 3)}
      {series(points.length, (i) => {
        const [x, y] = points[i],
          [u, v] = points[(i + 1) % points.length],
          [s, t] = points[(i + points.length - 1) % points.length]
        const angle = (Math.atan2(v - y, u - x) * 180) / Math.PI
        const right = Math.abs((u - x) * (s - x) + (v - y) * (t - y)) < 0.01
        const ticks = equal.indexOf(lengths[i]) + 1
        return (
          <>
            {dot(x, y, 4)}
            <g transform={`translate(${(x + u) / 2} ${(y + v) / 2}) rotate(${angle})`}>
              {series(ticks, (j) => line(j * 6 - (ticks - 1) * 3, -8, j * 6 - (ticks - 1) * 3, 8, amber, 3))}
            </g>
            {right &&
              box(x + (s + u - 2 * x < 0 ? -15 : 0), y + (t + v - 2 * y < 0 ? -15 : 0), 15, 15, 'none', green, 2.6)}
          </>
        )
      })}
      {legend && equal.length > 0 && (
        <>
          {line(19, 80, 115, 80, blue, 3)}
          {line(67, 72, 67, 88, amber, 3)}
          {label(67, 111, 'même trait', 15)}
          {label(67, 132, 'même longueur', 15)}
        </>
      )}
    </>
  )
}

function plane(mode: string) {
  switch (mode) {
    case 'tour':
    case 'area':
      return (
        <>
          {mode === 'area' ? lattice(170, 28, 5, 3, 52, sky) : box(170, 28, 260, 156, 'none', blue, 4)}
          {label(300, 21, '5 cm')}
          {label(478, 113, '3 cm')}
          {mode === 'tour' ? (
            <>
              {arrow(202, 28, 269, 28)}
              {arrow(430, 65, 430, 141)}
              {arrow(346, 184, 254, 184)}
              {arrow(170, 147, 170, 64)}
              {dot(170, 28, 7, green)}
            </>
          ) : (
            box(170, 132, 52, 52, mint, green)
          )}
        </>
      )
    case 'circle':
    case 'disc':
      return (
        <>
          {dot(300, 105, 85, mode === 'disc' ? mint : 'white', blue)}
          {line(215, 105, 300, 105, ink, 2, true)}
          {line(300, 105, 385, 105, amber, 3)}
          {dot(300, 105)}
          {label(343, 93, '3 cm', 18, amber)}
          {label(486, 112, mode === 'disc' ? 'π × 3²' : '2 × π × 3', 23, green)}
        </>
      )
    case 'missing':
      return (
        <>
          {path('M150 179L258 21.25L438 179Z', 'none', blue, 3)}
          {label(152, 92, '4 cm')}
          {label(402, 92, '5 cm')}
          {label(295, 201, '? cm', 19, amber)}
          {label(292, 143, 'P = 15 cm')}
        </>
      )
    case 'composite':
      return (
        <>
          {path('M200 25H400V105H320V185H200Z', 'none', blue, 3)}
          {label(300, 19, 5)}
          {label(421, 72, 2)}
          {label(363, 129, 2)}
          {label(342, 163, 2)}
          {label(259, 205, 3)}
          {label(174, 109, 4)}
          {label(505, 187, 'en cm', 16)}
        </>
      )
    case 'shared':
      return (
        <>
          {box(70, 49, 460, 115, 'none', blue, 3)}
          {line(254, 49, 254, 164, amber, 3, true)}
          {label(162, 35, '8 m')}
          {label(392, 35, '12 m')}
          {label(562, 112, '5 m')}
          {label(254, 195, 'bord commun', 17, amber)}
        </>
      )
    case 'half':
      return (
        <>
          {lattice(210, 15, 4, 4, 45)}
          {path('M210 195V15L390 195Z', sky, blue)}
          {series(3, (i) => (
            <>
              {line(210, 60 + 45 * i, 255 + 45 * i, 60 + 45 * i, blue, 1)}
              {line(255 + 45 * i, 60 + 45 * i, 255 + 45 * i, 195, blue, 1)}
            </>
          ))}
          {series(4, (i) => path(`M${210 + 45 * i} ${15 + 45 * i}v45h45Z`, sand, amber, 1.5))}
          {label(108, 100, '6 entiers', 18, blue)}
          {label(488, 100, '4 demis', 18, amber)}
        </>
      )
    case 'height':
      return series(2, (i) => (
        <g transform={`translate(${32 + i * 298} 65)`}>
          {path(i ? 'M0 75H200L55 0Z' : 'M0 75H200L255 0H55Z', i ? mint : sky, i ? green : blue)}
          {line(55, 0, 55, 75, amber, 2, true)}
          {box(55, 63, 12, 12, 'none', amber)}
          {label(74, 45, 3, 18, amber)}
          {label(100, 103, 8)}
        </g>
      ))
    case 'diamond':
      return (
        <>
          {box(200, 30, 200, 150, 'white', blue)}
          {path('M200 105L300 30 400 105 300 180Z', mint, green)}
          {line(200, 105, 400, 105, amber, 2, true)}
          {line(300, 30, 300, 180, amber, 2, true)}
          {box(300, 105, 12, 12, 'none', amber)}
          {label(250, 97, '8 cm')}
          {label(329, 137, '6 cm')}
        </>
      )
    case 'trapeze':
      return (
        <>
          {path('M80 153L144 57H272L336 153Z', sky, blue)}
          {path('M272 57H528L464 153H336Z', mint, green)}
          {line(144, 57, 144, 153, amber, 2, true)}
          {label(167, 110, 3, 18, amber)}
          {label(208, 45, 4)}
          {label(400, 45, 8)}
          {label(208, 181, 8)}
          {label(400, 181, 4)}
        </>
      )
    case 'grow':
      return (
        <>
          {lattice(63, 81, 4, 2, 24, sky)}
          {arrow(180, 105, 231, 105)}
          {lattice(252, 33, 12, 6, 24, mint)}
          {series(2, (i) => (
            <>
              {line(348 + i * 96, 33, 348 + i * 96, 177, green)}
              {line(252, 81 + i * 48, 540, 81 + i * 48, green)}
            </>
          ))}
        </>
      )
    case 'reverse':
      return (
        <>
          {lattice(225, 28, 5, 5, 30, sky)}
          {label(300, 202, '? cm', 20, amber)}
          {label(465, 110, '25 cm²', 24, blue)}
        </>
      )
    case 'cut':
      return (
        <>
          {box(167, 105, 120, 80, sky, blue)}
          {box(207, 25, 80, 80, mint, green)}
          {label(227, 151, '3 × 2', 20)}
          {label(247, 71, '2 × 2', 20)}
          {label(462, 114, '6 cm² + 4 cm²', 20, green)}
        </>
      )
    case 'compare':
      return (
        <>
          {lattice(46, 73, 6, 2, 35, sky)}
          {lattice(360, 55, 4, 3, 35, mint)}
          {label(151, 186, '6 × 2')}
          {label(430, 186, '4 × 3')}
        </>
      )
    case 'tiles':
      return (
        <>
          {lattice(90, 70, 3, 2, 38, sky)}
          {lattice(360, 70, 3, 2, 38, mint)}
          {path('M360 70h38v-38Z M436 70v-38l38 38Z', sand, amber)}
          {label(147, 181, 'A')}
          {label(417, 181, 'B')}
        </>
      )
  }
}

export function figures(kind: string, value: string) {
  switch (kind) {
    case 'shape':
      return shape(value)
    case 'plane':
      return plane(value)
    case 'outlines':
      return (
        <>
          {path('M36 132L83 45 130 132Z', sky, blue)}
          {dot(228, 93, 47, mint, green)}
          {path('M325 132L365 53 420 123 381 138', 'none', amber, 3)}
          {path('M465 80L512 31 562 80 543 139 484 139Z', sky, blue)}
          {series(4, (i) => label(83 + 144 * i, 177, 'ABCD'[i], 22))}
        </>
      )
    case 'build':
      return (
        <>
          {lattice(86, 21, 8, 8, 21)}
          {lattice(346, 21, 8, 8, 21)}
          {box(128, 63, 84, 84, sky, blue)}
          {path('M430 42L493 105 430 168 367 105Z', mint, green)}
          {line(430, 42, 493, 42, amber, 2, true)}
          {line(493, 42, 493, 105, amber, 2, true)}
        </>
      )
    case 'overlay':
      return series(3, (i) => (
        <g transform={`translate(${104 + i * 194} 94)`}>
          <g transform={['', 'rotate(-90)', 'scale(-1 1)'][i]}>
            {path('M-40 -55H-10V25H45V55H-40Z', sky, blue)}
            {label(-25, -18, '+', 25, amber)}
            {label(23, 48, '+', 25, amber)}
          </g>
          {label(0, 94, ['Départ', 'Quart de tour', 'Retournement'][i])}
        </g>
      ))
    case 'units':
      return series(2, (i) => (
        <>
          {series(8 / (i + 1), (j) => box(86 + j * (i + 1) * 54, 33 + 95 * i, (i + 1) * 54, 37, i ? sky : mint))}
          {label(300, 95 + i * 95, i ? '4 grandes unités' : '8 petites unités')}
        </>
      ))
    case 'instruments':
      return (
        <>
          {box(17, 71, 120, 39, sand, amber)}
          {series(13, (j) => line(23 + j * 9, 71, 23 + j * 9, j % 3 ? 81 : 93, amber, 1.4))}
          {path('M177 134L187 66H247L257 134Z', sky, blue)}
          {line(173, 66, 261, 66, blue, 4)}
          {dot(217, 100, 23, 'white', blue)}
          {line(217, 100, 228, 87)}
          {path('M314 46L325 133H387L398 46', mint, green)}
          {series(5, (i) => line(324, 65 + 12 * i, 346, 65 + 12 * i, green))}
          {dot(512, 91, 47, 'white', blue)}
          {line(512, 91, 512, 57)}
          {line(512, 91, 540, 98)}
          {dot(512, 91)}
          {series(4, (i) => label([77, 217, 356, 512][i], 176, ['Longueur', 'Masse', 'Capacité', 'Durée'][i]))}
        </>
      )
    case 'ruler':
      return series(2, (i) => (
        <g transform={`translate(68 ${i * 96 + 18})`}>
          {box(0, 26, 464, 57, sand, amber)}
          {series(81, (j) =>
            line(16 + j * 5.4, 26, 16 + j * 5.4, 26 + (j % 10 === 0 ? 23 : j % 5 === 0 ? 16 : 9), ink, 1.1),
          )}
          {series(9, (j) => label(16 + j * 54, 72, j, 16))}
          {line(16 + i * 108, 9, 313 + i * 108, 9, blue, 5)}
          {series(2, (j) => line(16 + j * 297 + i * 108, 1, 16 + j * 297 + i * 108, 26, blue))}
        </g>
      ))
    case 'route':
      return (
        <>
          {path('M56 54H200V162', 'none', blue, 4)}
          {path('M350 54H422V162H566', 'none', green, 4)}
          {label(128, 37, 4)}
          {label(219, 116, 3)}
          {label(386, 37, 2)}
          {label(443, 113, 3)}
          {label(494, 187, 4)}
        </>
      )
    case 'scales':
      return series(3, (i) => (
        <g transform={`translate(${104 + i * 196} 88)`}>
          {path('M-24 55L0 0 24 55Z', sky, blue)}
          <g transform={`rotate(${[-14, 14, 0][i]})`}>
            {line(-70, 0, 70, 0, ink, 4)}
            {dot(-51, -19, i ? 16 : 21, blue)}
            {box(32, i === 1 ? -39 : -31, 34, i === 1 ? 38 : 30, sand, amber)}
          </g>
          {label(0, 98, ['Plus lourd à gauche', 'Plus lourd à droite', 'Même masse'][i], 16)}
        </g>
      ))
    case 'angles':
      return series(5, (i) => {
        const d = [45, 90, 120, 180, 240][i],
          r = (d * Math.PI) / 180
        return (
          <g transform={`translate(${66 + i * 118} 99)`}>
            {path(`M0 0H30A30 30 0 ${d > 180 ? 1 : 0} 0 ${30 * Math.cos(r)} ${-30 * Math.sin(r)}Z`, sand, amber, 1.5)}
            {line(0, 0, 50, 0, blue, 3)}
            {line(0, 0, 50 * Math.cos(r), -50 * Math.sin(r), blue, 3)}
            {label(0, 78, d + '°', 20)}
          </g>
        )
      })
    case 'protractor':
      return (
        <>
          {path('M144 174A156 156 0 0 1 456 174Z', sky, blue)}
          {series(37, (i) => (
            <g transform={`rotate(${-5 * i} 300 174)`}>{line(456, 174, i % 6 ? 446 : 436, 174, blue, 1.5)}</g>
          ))}
          {series(7, (i) => (
            <>
              {box(
                276 + 112 * Math.cos((i * Math.PI) / 6),
                157 - 112 * Math.sin((i * Math.PI) / 6),
                48,
                18,
                sky,
                'none',
              )}
              {label(
                300 + 112 * Math.cos((i * Math.PI) / 6),
                169 - 112 * Math.sin((i * Math.PI) / 6),
                30 * i + '°',
                15,
              )}
            </>
          ))}
          {path('M300 174H357A57 57 0 0 0 328.5 124.64Z', sand, amber)}
          {line(300, 174, 481, 174, amber, 3)}
          {line(300, 174, 389, 19.845, amber, 3)}
          {dot(300, 174)}
          {box(336, 61, 40, 24, sky, 'none')}
          {label(356, 79, '60°', 19, amber)}
          {label(502, 198, 'Départ à 0°', 16, amber)}
        </>
      )
    case 'lines':
      return series(3, (i) => (
        <g transform={`translate(${28 + i * 193} 21)`}>
          {line(0, 84, 157, 84, blue, 3)}
          {line([0, 12, 79][i], [37, 8, 8][i], [157, 142, 79][i], [37, 120, 129][i], green, 3)}
          {i === 2 && box(79, 68, 16, 16, 'none', amber)}
          {label(79, 168, ['Parallèles', 'Sécantes', 'Perpendiculaires'][i], 16)}
        </g>
      ))
    case 'parallel':
      return (
        <>
          {line(76, 163, 534, 163, blue, 3)}
          {box(123, 13, 36, 182, sand, amber)}
          {path('M159 163H411L159 93Z', sky, blue)}
          {path('M159 87H411L159 17Z', mint, green)}
          {line(73, 87, 534, 87, green, 3)}
          {arrow(450, 148, 450, 102)}
          {box(159, 148, 15, 15)}
          {box(159, 72, 15, 15)}
        </>
      )
    case 'families':
      return (
        <>
          {box(80, 44, 110, 110, sky, blue)}
          {path('M240 154H350L295 44Z', sand, amber)}
          {path('M405 73L450 42H535V124L490 155H405Z', mint, green)}
          {path('M405 73H490L535 42M490 73V155', 'none', green)}
          {label(135, 189, 'Carré')}
          {label(295, 189, 'Triangle')}
          {label(470, 189, 'Cube')}
        </>
      )
    default:
      return null
  }
}
