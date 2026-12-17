import { blue, green, amber, sky, mint, sand, ink, box, path, line, dot, label, series } from './drawing'
import { numbers } from './numbers'

export function clue(kind: string, value: string) {
  const [a, b, c] = value.split(',').map(Number)
  switch (kind) {
    case 'dots':
      return series(2, (i) => series(i ? b : a, (j) => dot(71 + 41 * j, 73 + i * 60, 14, i ? green : blue)))
    case 'cycles':
      return series(2, (i) => (
        <>
          {line(55, 68 + 72 * i, 555, 68 + 72 * i)}
          {series(13, (j) => (
            <>
              {j % (i ? 6 : 4) === 0 && dot(55 + 41 * j, 68 + 72 * i, 10, i ? green : blue)}
              {label(55 + 41 * j, 105 + 72 * i, j, 20)}
            </>
          ))}
        </>
      ))
    case 'cross':
      return (
        <>
          {box(225, 26, 76, 76, sky)}
          {box(301, 26, 76, 76, sand)}
          {box(301, 102, 76, 76, mint)}
          {label(263, 79, 2, 40)}
          {label(339, 79, '?', 40)}
          {label(339, 155, 7, 40)}
        </>
      )
    case 'hundred':
      return series(100, (i) =>
        box(
          208 + (i % 10) * 18,
          15 + Math.floor(i / 10) * 18,
          18,
          18,
          (a === 24 ? i % 10 < 6 && i < 40 : i < 37) ? sky : 'white',
          blue,
          1,
        ),
      )
    case 'third':
      return series(15, (i) =>
        box(151 + (i % 5) * 60, 15 + Math.floor(i / 5) * 60, 60, 60, i % 5 > 1 ? 'white' : i < 2 ? mint : sky),
      )
    case 'rows': {
      const d = Math.min(47, 178 / b)
      return (
        <>
          {series(b, (i) => (
            <>
              {box(300 - (a * 39) / 2 - (c ? 48 : 0), 105 + (i - b / 2) * d, a * 39, d, sky, blue)}
              {series(a, (j) => dot(300 + (j - (a - 1) / 2) * 39 - (c ? 48 : 0), 105 + (i - (b - 1) / 2) * d, 11))}
            </>
          ))}
          {!!c && series(c, (i) => dot(455, 105 + 36 * (i - (c - 1) / 2), 11, amber))}
        </>
      )
    }
    case 'arrays':
      return series(2, (i) =>
        series(i ? 8 : 16, (j) =>
          box(121 + i * 226 + (j % 4) * 36, 33 + Math.floor(j / 4) * 36 + i * 36, 36, 36, i ? mint : sky),
        ),
      )
    case 'double':
      return (
        <>
          {series(4, (i) => (
            <>
              {box(
                160 + 200 * (i % 2),
                36 + 100 * Math.floor(i / 2),
                i % 2 ? 90 : 200,
                i < 2 ? 100 : 60,
                [sky, mint, mint, sand][i],
              )}
              {label(i % 2 ? 405 : 260, i < 2 ? 96 : 175, ['x²', '4x', 'x', '4'][i], 28)}
            </>
          ))}
          {label(260, 27, 'x', 24)}
          {label(405, 27, 4, 24)}
          {label(131, 91, 'x', 24)}
          {label(131, 173, 1, 24)}
        </>
      )
    case 'balance':
      return (
        <>
          {path('M250 185L300 113 350 185Z', sky, blue)}
          {line(65, 113, 535, 113, ink, 5)}
          {box(84, 54, 67, 55, sky, blue)}
          {label(117, 91, 'x', 28)}
          {series(3, (i) => dot(172 + 30 * i, 95, 13, amber))}
          {series(8, (i) => dot(345 + 24 * i, 96, 11, i < 5 ? green : amber))}
          {label(167, 160, 'x + 3', 24)}
          {label(425, 160, '8', 24)}
        </>
      )
    case 'compare':
      return (
        <>
          {box(207, 16, 180, 180, mint, green)}
          {box(207, 61, 135, 135, sky, blue)}
          {label(172, 134, 3, 26)}
          {label(418, 111, 4, 26)}
        </>
      )
    case 'stacks':
      return (
        <>
          {series(4, (i) => box(300, 24 + 40 * i, 40, 40, sky))}
          {series(2, (i) => box(260, 104 + 40 * i, 40, 40, mint))}
          {label(150, 153, 'regard →', 24, blue)}
        </>
      )
    case 'rhombus':
      return (
        <>
          {path('M69 105L179 31 289 105 179 179Z', sky, blue)}
          {box(360, 39, 132, 132, mint, green)}
          {box(360, 39, 23, 23)}
        </>
      )
    case 'axes':
      return (
        <>
          {box(100, 30, 400, 150, sky, blue)}
          {line(300, 10, 300, 200, amber, 3, true)}
          {line(70, 105, 530, 105, amber, 3, true)}
        </>
      )
    case 'opposite':
      return (
        <>
          {path('M112 167L209 43H479L382 167Z', sky, blue)}
          {line(209, 43, 479, 43, green, 5)}
          {line(112, 167, 382, 167, green, 5)}
          {label(343, 33, '5 cm', 23, green)}
          {label(115, 101, '3 cm', 23, blue)}
          {label(244, 197, '?', 26)}
          {label(466, 115, '?', 26)}
        </>
      )
    case 'tilt':
      return (
        <g transform="rotate(-14 300 105)">
          {path('M136 158L232 52H360L464 158Z', sky, blue)}
          {line(232, 52, 360, 52, green, 6)}
          {line(136, 158, 464, 158, green, 6)}
        </g>
      )
    case 'right':
      return (
        <>
          {path('M158 40H333L445 170H158Z', sky, blue)}
          {line(158, 40, 158, 170, amber, 5)}
        </>
      )
    case 'five':
      return path('M133 105L244 20 458 32 482 192 202 160Z', sky, blue)
    case 'diameter':
    case 'oval': {
      const r = kind === 'oval' ? 165 : 90
      return (
        <>
          <ellipse cx={300} cy={105} rx={r} ry="90" fill={sky} stroke={blue} strokeWidth={3} />
          {line(300 - r, 105, 300, 105, green, 4)}
          {line(300, 105, kind === 'oval' ? 300 : 390, kind === 'oval' ? 15 : 105, amber, 4)}
          {dot(300, 105, 6, ink)}
        </>
      )
    }
    case 'net':
      return (
        <>
          {series(4, (i) => box(176 + 62 * i, 74, 62, 62, sky, blue))}
          {box(238, 12, 62, 62, mint, green)}
          {box(238, 136, 62, 62, mint, green)}
        </>
      )
    case 'cylindernet':
      return (
        <>
          {box(222, 65, 50 * Math.PI, 80, sky, blue)}
          {dot(300, 40, 25, mint, green)}
          {dot(300, 170, 25, mint, green)}
        </>
      )
    case 'def':
      return (
        <>
          {path('M160 167V33L424 167Z', sky, blue)}
          {box(160, 144, 23, 23)}
          {label(138, 37, 'D', 25)}
          {label(137, 190, 'E', 25)}
          {label(444, 190, 'F', 25)}
        </>
      )
    default:
      return numbers(kind, value)
  }
}
