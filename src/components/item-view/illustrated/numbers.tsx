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
  line,
  dot,
  label,
  fraction,
  lattice,
  series,
} from './drawing'

function numberLine([lo, hi, a, b, step = 1]: number[]) {
  const x = (n: number) => 54 + ((n - lo) * 492) / (hi - lo)
  const change = b !== undefined && b !== a
  const jump = +(b - a).toFixed(2)
  return (
    <>
      {arrow(37, 115, 567, 115, ink)}
      {series(1 + Math.round((hi - lo) / step), (i) => {
        const n = +(lo + step * i).toFixed(2)
        return (
          <>
            {line(x(n), 104, x(n), 126)}
            {label(x(n), 155, n.toString().replace('.', ','), 18, n === a ? blue : n === b ? green : ink)}
          </>
        )
      })}
      {change && (
        <>
          {line(x(a), 115, x(a), 67, blue, 2, true)}
          {arrow(x(a), 67, x(b), 67)}
          {label((x(a) + x(b)) / 2, 47, (b > a ? '+' : '') + String(jump).replace('.', ','), 22, amber)}
          {line(x(b), 67, x(b), 115, green, 2, true)}
          {dot(x(b), 115, 8, green)}
        </>
      )}
      {!change && arrow(x(a), 47, x(a), 97)}
      {dot(x(a), 115, 8)}
    </>
  )
}

function fractionBars(items: string[]) {
  return series(items.length, (i) => {
    const y = 105 + (i - (items.length - 1) / 2) * 65
    const [part, whole] = items[i].split('/').map(Number)
    const step = 410 / whole
    return (
      <>
        {fraction(62, y, items[i])}
        {series(whole, (j) =>
          box(
            125 + j * step,
            y - 18,
            step,
            36,
            j < part ? (i === 1 ? mint : sky) : 'white',
            ink,
            whole > 20 ? 0.7 : 1.5,
          ),
        )}
      </>
    )
  })
}

function tiles(type: string) {
  if (type === 'identity' || type === 'double') {
    const k = type === 'identity' ? 3 : 2,
      row = k * 20
    return (
      <g transform="translate(222 38)">
        {box(0, 0, 90, 90, sky)}
        {box(90, 0, 60, 90, mint)}
        {box(0, 90, 90, row, sand)}
        {box(90, 90, 60, row, 'white')}
        {label(45, -11, 'x')}
        {label(120, -11, 3)}
        {label(-20, 51, 'x')}
        {label(-20, 97 + row / 2, k)}
        {label(45, 53, 'x²', 21)}
        {label(120, 53, '3x', 21)}
        {label(45, 97 + row / 2, k + 'x', 21)}
        {label(120, 97 + row / 2, 3 * k, 21)}
      </g>
    )
  }
  if (type === 'reduce')
    return (
      <>
        {series(5, (i) => (
          <>
            {box(55 + i * 98, 55, 98, 55, i < 3 ? sky : mint)}
            {label(104 + i * 98, 90, 'x', 24)}
          </>
        ))}
        {label(300, 163, '3x + 2x = 5x', 24, green)}
      </>
    )
  if (type === 'product')
    return (
      <>
        {series(6, (i) => (
          <>
            {box(195 + (i % 3) * 70, 42 + Math.floor(i / 3) * 70, 70, 70, sky)}
            {label(230 + (i % 3) * 70, 85 + Math.floor(i / 3) * 70, 'x²', 22)}
          </>
        ))}
        {label(300, 30, '3x')}
        {label(165, 118, '2x')}
        {label(475, 118, '6x²', 24, green)}
      </>
    )
  const factor = type === 'factor'
  const w = factor ? 240 : 180,
    u = factor ? 90 : 120
  return (
    <g transform={`translate(${300 - (w + u) / 2} 61)`}>
      {box(0, 0, w, 90, sky)}
      {box(w, 0, u, 90, mint)}
      {label(-22, 51, 3)}
      {label(w / 2, -12, factor ? '2x' : 'x')}
      {label(w + u / 2, -12, factor ? 3 : 4)}
      {label(w / 2, 54, factor ? '6x' : '3x', 23)}
      {label(w + u / 2, 54, factor ? 9 : 12, 23)}
    </g>
  )
}

function column([first, second, total, carry]: string[]) {
  const digits = Math.max(first.length, second.length, total.length)
  return (
    <>
      {series(digits, (i) => box(300 + (i - digits / 2) * 47, 39, 47, 154, i % 2 ? sky : 'white', grid))}
      {[first, second, total].map((s, j) => (
        <g key={j}>
          {series(s.length, (i) =>
            label(
              300 + (digits / 2 - s.length + i + 0.5) * 47,
              [79, 125, 179][j],
              s[i] === '.' ? ',' : s[i],
              33,
              [blue, ink, green][j],
            ),
          )}
        </g>
      ))}
      {line(286 - digits * 23.5, 140, 314 + digits * 23.5, 140)}
      {carry && label(300 + (digits / 2 - 1.5) * 47, 32, carry, 22, amber)}
    </>
  )
}

export function numbers(kind: string, value: string) {
  const parts = value.split(','),
    args = parts.map(Number)
  const [a, b, c] = args
  switch (kind) {
    case 'sequence':
      return (
        <>
          {series(4, (i) => (
            <>
              {dot(90 + 140 * i, 111, 36, sky)}
              {label(90 + 140 * i, 119, 12 + 3 * i, 24)}
              {i < 3 && (
                <>
                  {arrow(132 + 140 * i, 111, 189 + 140 * i, 111)}
                  {label(160 + 140 * i, 88, '+3', 20, amber)}
                </>
              )}
            </>
          ))}
        </>
      )
    case 'line':
      return numberLine(args)
    case 'column':
      return column(parts)
    case 'tiles':
      return tiles(value)
    case 'bars':
      return fractionBars(parts)
    case 'place':
      return series(3, (i) => {
        const n = Number(value[i]),
          x = 110 + 190 * i
        return (
          <>
            {label(x, 29, ['Centaines', 'Dizaines', 'Unités'][i])}
            {series(n, (j) =>
              lattice(
                x - ((n - 1) * (i ? 17 : 24) + (i ? 0 : 60)) / 2 + j * (i ? 17 : 24),
                i === 2 ? 93 : 57 + (i ? 0 : j * 10),
                i ? 1 : 10,
                i === 2 ? 1 : 10,
                i ? 9 : 6,
                [sky, mint, sand][i],
              ),
            )}
            {label(x, 185, n, 30, [blue, green, amber][i])}
          </>
        )
      })
    case 'compare':
      return (
        <>
          {series(5, (i) => dot(106 + 95 * i, 63, 24, blue))}
          {series(4, (i) => dot(106 + 95 * i, 145, 24, green))}
          {series(4, (i) => line(106 + 95 * i, 90, 106 + 95 * i, 118, ink, 2, true))}
          {label(40, 71, 5, 24, blue)}
          {label(40, 153, 4, 24, green)}
          {label(487, 154, '+ 1', 24, amber)}
        </>
      )
    case 'pairs':
      return series(2, (i) => {
        const n = args[i]
        return (
          <>
            {series(n, (j) => (
              <>
                {j % 2 === 0 && j + 1 < n && box(50 + 270 * i + Math.floor(j / 2) * 49, 40, 44, 83, sky, blue)}
                {dot(
                  72 + 270 * i + Math.floor(j / 2) * 49,
                  62 + (j % 2) * 39,
                  13,
                  j === n - 1 && n % 2 ? amber : blue,
                )}
              </>
            ))}
            {label(155 + 270 * i, 170, n + (n % 2 ? ' • impair' : ' • pair'), 23)}
          </>
        )
      })
    case 'dots':
    case 'remove':
      return (
        <>
          {series(kind === 'remove' ? a : a + b, (i) => {
            const total = kind === 'remove' ? a : a + b,
              x = 300 + (i - (total - 1) / 2) * 55
            const out = kind === 'remove' && i >= a - b
            return (
              <>
                {dot(x, 82, 20, out ? sand : i < a ? sky : mint, out ? amber : i < a ? blue : green)}
                {out && line(x - 18, 104, x + 18, 60, amber, 4)}
              </>
            )
          })}
          {label(300, 167, kind === 'remove' ? `${a} − ${b} = ${a - b}` : `${a} + ${b} = ${a + b}`, 29, green)}
        </>
      )
    case 'groups':
      return (
        <>
          {series(a, (i) => {
            const x = 300 + (i - (a - 1) / 2) * 117 - (c ? 45 : 0)
            return (
              <>
                {box(x - 49, 48, 98, 100, sky, blue)}
                {series(b, (j) => dot(x + ((j % 2) - 0.5) * 40, 78 + Math.floor(j / 2) * 40, 13, blue))}
                {label(x, 178, b, 22)}
              </>
            )
          })}
          {c && (
            <>
              {series(c, (i) => dot(535, 78 + i * 40, 13, amber))}
              {label(535, 178, 'reste', 17, amber)}
            </>
          )}
        </>
      )
    case 'division': {
      const zero = a === 816,
        dec = a === 7.5
      const dividend = zero ? '816' : dec ? '7,5' : '85'
      const quotient = zero ? '204' : dec ? '2,5' : '21'
      const work = zero
        ? ['−8', '01', '−0', '16', '−16', '0']
        : dec
          ? ['−6', '15', '−15', '0']
          : ['−8', '05', '−4', '1']
      return (
        <>
          {line(226, 15, 226, 97, blue)}
          {line(226, 43, 321, 43, blue)}
          {series(dividend.length, (i) => label(144 + i * 25, 36, dividend[i], 24, blue))}
          {label(267, 36, dec ? 3 : 4, 24, blue)}
          {series(quotient.length, (i) => label(243 + i * 25, 74, quotient[i], 24, zero && i === 1 ? amber : green))}
          {series(work.length, (i) => {
            const row = work[i],
              x = 144 + (i > 2 && zero ? 50 : i >= 1 ? (dec ? 50 : 25) : 0),
              y = 60 + i * 26
            return (
              <>
                {series(row.length, (j) =>
                  label(x - (row.length - 1 - j) * 25, y, row[j], 20, i === work.length - 1 ? amber : ink),
                )}
                {i % 2 === 0 && line(x - 25 * row.length + 10, y + 5, x + 12, y + 5, ink, 1.4)}
              </>
            )
          })}
          {label(431, 73, 'Quotient', 19, green)}
          {label(431, 103, quotient, 23, green)}
          {label(431, 143, 'Reste', 19, amber)}
          {label(431, 173, a === 85 ? 1 : 0, 23, amber)}
        </>
      )
    }
    case 'product':
      return (
        <>
          {series(8, (i) =>
            box(134 + (i % 4) * 83, 36 + Math.floor(i / 4) * 70, 83, 70, i % 4 === 3 ? 'white' : i < 4 ? mint : sky),
          )}
          {label(258, 25, '3 colonnes sur 4', 17, blue)}
          {label(71, 78, '1 ligne', 18, green)}
          {label(71, 101, 'sur 2', 18, green)}
          {label(300, 200, '3 cases sur 8', 17, green)}
        </>
      )
    case 'square':
    case 'hundred': {
      const n = a || 10
      return (
        <>
          {series(n * n, (i) =>
            box(
              135 + ((i % n) * 16 * 10) / n,
              25 + (Math.floor(i / n) * 16 * 10) / n,
              160 / n,
              160 / n,
              !a ? (i < 25 ? mint : 'white') : sky,
              blue,
              1.2,
            ),
          )}
          {label(405, 89, !a ? '25 cases' : n + ' × ' + n, 24)}
          {label(405, 136, !a ? '25 %' : n + '² = ' + n * n, 25, green)}
        </>
      )
    }
    case 'cross':
      return (
        <>
          {lattice(240, 54, 2, 2, 65)}
          {box(240, 54, 65, 65, sand, amber)}
          {box(305, 119, 65, 65, grid, grid)}
          {label(273, 97, 1, 30, amber)}
          {label(337, 97, 2, 30)}
          {label(273, 161, 3, 30)}
          {label(273, 41, 'E', 22, green)}
          {label(212, 95, 'A', 22, blue)}
          {label(440, 97, 'A → 12', 22, blue)}
          {label(440, 161, 'E ↓ 13', 22, green)}
        </>
      )
    case 'arrays':
      return series(3, (i) => (
        <>
          {series([4, 8, 9][i], (j) => box(57 + 180 * i + j * 17, 115, 17, 28, sky))}
          {label(130 + 180 * i, 78, ['2² = 4', '2³ = 8', '3² = 9'][i], 24, blue)}
        </>
      ))
    case 'factorsX':
      return (
        <>
          {series(5, (i) => (
            <>
              {dot(120 + 90 * i, 75, 25, i < 2 ? sky : mint)}
              {label(120 + i * 90, 83, 'x', 26)}
              {i < 4 && label(165 + i * 90, 83, '×', 24)}
            </>
          ))}
          {label(300, 160, 'x² × x³ = x⁵', 30, green)}
        </>
      )
    case 'factors':
      return series(3, (i) => {
        const w = i + 1,
          h = 12 / w
        return (
          <>
            {lattice(120 + i * 180 - h * 6, 95 - w * 6, h, w, 12, sky)}
            {label(120 + 180 * i, 160, w + ' × ' + h, 22)}
          </>
        )
      })
    case 'priceshift':
      return (
        <>
          {series(5, (i) => (
            <>
              {box(90 + i * 84, 78, 84, 53, [mint, mint, mint, sand, sky][i])}
              {label(132 + i * 84, 112, '20', 22)}
            </>
          ))}
          {label(258, 58, '80 CHF au départ', 21)}
          {line(90, 65, 426, 65)}
          {label(215, 171, '60 CHF après remise', 19, green)}
          {label(460, 171, '+ 20 CHF', 19, blue)}
        </>
      )
    case 'lists':
      return series(2, (i) => (
        <>
          {label(77, 72 + i * 80, '× ' + args[i], 23)}
          {series(6, (j) => {
            const n = args[i] * (j + 1)
            return (
              <>
                {n === 12 && dot(160 + 70 * j, 65 + 80 * i, 27, mint)}
                {label(160 + 70 * j, 72 + i * 80, n, 23, n === 12 ? green : blue)}
              </>
            )
          })}
        </>
      ))
    case 'decimal':
      return series(3, (i) => (
        <>
          {label(130 + 170 * i, 48, ['unités', 'dixièmes', 'centièmes'][i])}
          {series(2, (j) => (
            <>
              {box(52 + 170 * i, 59 + 60 * j, 156, 60, i === 1 ? mint : 'white', grid)}
              {label(130 + 170 * i, 99 + 60 * j, parts[j][i ? i + 1 : 0], 27, i === 1 ? green : ink)}
            </>
          ))}
        </>
      ))
    case 'signs':
    case 'prices':
    case 'values': {
      const rows =
        kind === 'signs'
          ? [
              ['Signe', '+', '+', '−', '−'],
              ['Signe', '+', '−', '+', '−'],
              ['Produit', '+', '−', '−', '+'],
            ]
          : kind === 'prices'
            ? [
                ['Jus', 1, 2, 3, 4],
                ['CHF', 3, 6, 9, 12],
              ]
            : [
                ['x', '−1', 0, 1, 2, 3],
                ['2x + 1', '−1', 1, 3, 5, 7],
              ]
      const width = 528 / rows[0].length
      return series(rows.length, (i) =>
        series(rows[i].length, (j) => {
          const y = 105 + (i - rows.length / 2) * 54
          return (
            <>
              {box(36 + j * width, y, width, 54, i === rows.length - 1 ? mint : i ? sky : 'white', grid)}
              {label(36 + (j + 0.5) * width, y + 35, rows[i][j], 21, i === rows.length - 1 ? green : ink)}
            </>
          )
        }),
      )
    }
    case 'unitsrow': {
      const mass = value === 'mass',
        cap = value === 'capacity'
      const units = mass
        ? ['t', 'kg', 'g', 'mg']
        : cap
          ? ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL']
          : ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm']
      const digits = mass ? '   1075   ' : cap ? '   125 ' : '   150 '
      const w = 520 / digits.length
      return (
        <>
          {series(units.length, (i) => {
            const start = mass && i ? 1 + (i - 1) * 3 : i,
              len = mass && i ? 3 : 1
            return (
              <>
                {box(40 + w * start, 36, len * w, 44, i === (mass ? 1 : 3) ? mint : sky, grid)}
                {label(40 + w * (start + len / 2), 65, units[i], 19)}
              </>
            )
          })}
          {series(digits.length, (i) => (
            <>
              {box(40 + i * w, 80, w, 54, 'white', grid)}
              {label(40 + (i + 0.5) * w, 116, digits[i], 24, i === 3 ? green : ink)}
            </>
          ))}
          {label(300, 177, mass ? '1,075 kg = 1 075 g' : cap ? '1,25 L = 125 cL' : '1,5 m = 150 cm', 23, green)}
        </>
      )
    }
    case 'timeline': {
      const clock = value === 'clock',
        scale = value === 'scale'
      return (
        <>
          {line(85, 108, 515, 108, blue, 5)}
          {series(3, (i) => {
            const x = i === 1 ? (clock ? 324 : scale ? 228 : 429) : 85 + 215 * i
            return (
              <>
                {dot(x, 108, 9, blue)}
                {label(
                  x,
                  73,
                  (clock
                    ? ['14 h 35', '15 h', '15 h 20']
                    : scale
                      ? ['0 cm', '1 cm', '3 cm']
                      : ['0', '1 h', '1 h 15'])[i],
                  21,
                )}
                {label(
                  x,
                  157,
                  (clock
                    ? ['départ', '+ 25 min', '+ 20 min']
                    : scale
                      ? ['0 m', '25 m', '75 m']
                      : ['0 min', '60 min', '75 min'])[i],
                  20,
                  green,
                )}
              </>
            )
          })}
        </>
      )
    }
    default:
      return null
  }
}
