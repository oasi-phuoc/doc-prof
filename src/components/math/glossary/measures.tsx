import {
  accent,
  arrow,
  blue,
  dot,
  faint,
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

const equivalences: Record<string, [string, string, string?]> = {
  conversion: ['2 m', '200 cm'],
  'unite-commune': ['2 m + 5 cm', '200 cm + 5 cm'],
  longueur: ['1 m', '100 cm'],
  masse: ['1 kg', '1 000 g'],
  contenance: ['1 L', '1 000 mL'],
  surface: ['1 m²', '100 dm²'],
  'volume-capacite': ['1 dm³', '1 L'],
  temps: ['1 jour', '24 h'],
  vitesse: ['60 km', '1 h', '60 km/h'],
  metre: ['1 m', '10 dm'],
  centimetre: ['1 cm', '10 mm'],
  millimetre: ['1 mm', '0,1 cm'],
  kilometre: ['1 km', '1 000 m'],
  volume: ['1 m³', '1 000 dm³'],
  litre: ['1 L', '100 cL'],
  gramme: ['1 g', '1 000 mg'],
  'echelle-plan': ['1 cm', '10 m', '1 : 1 000'],
  'heure-minute': ['1 h', '60 min'],
  facteur: ['3 m', '300 cm', '× 100'],
}
export function measures(topic: string, id: string) {
  if (topic === 'conversions') {
    const pair = equivalences[id]
    if (pair) {
      const [a, b, note] = pair
      if (id === 'vitesse')
        return picture(
          '60 kilomètres en une heure donnent 60 kilomètres par heure.',
          <>
            {label(80, 20, '60 km en 1 h', blue, 17)}
            {label(80, 55, '60 km/h', teal, 22)}
          </>,
        )
      return picture(
        [a, note || 'équivaut à', b].join(' '),
        <>
          {label(80, 16, a, blue, 18)}
          {arrow(80, 29, 80, 48, ink)}
          {note && label(119, 38, note, accent, 13)}
          {label(80, 64, b, teal, 18)}
        </>,
      )
    }
    if (id === 'tableau-conversion')
      return picture(
        '2 m et 3 cm donnent 203 cm. Le zéro garde la place des décimètres.',
        <>
          {rect(14, 11, 132, 26, pale, 'none')}
          {repeat(4, (i) => line(14 + i * 44, 11, 14 + i * 44, 65, faint, 1.2))}
          {line(14, 37, 146, 37, blue)}
          {repeat(3, (i) => (
            <>
              {label(36 + i * 44, 23, ['m', 'dm', 'cm'][i], blue)}
              {label(36 + i * 44, 52, '203'[i], i === 1 ? accent : ink, 19)}
            </>
          ))}
        </>,
      )
  }
  switch (id) {
    case 'horaire':
    case 'duree':
      return picture(
        'De 14 h 35 à 15 h 20, il passe 45 minutes.',
        <>
          {label(34, 21, '14 h 35', ink, 15)}
          {label(126, 21, '15 h 20', ink, 15)}
          {arrow(34, 40, 126, 40, teal, 3)}
          {dot(34, 40, 4, teal)}
          {label(80, 61, '45 min', teal, 17)}
        </>,
      )
    case 'masse':
    case 'equilibre':
      return picture(
        id === 'masse' ? 'Une balance indique une masse de 2 kg.' : 'Les deux plateaux sont au même niveau.',
        id === 'masse' ? (
          <>
            {rect(35, 39, 90, 30, pale, blue)}
            {rect(56, 9, 48, 30, mint, teal)}
            {label(80, 54, '2 kg', ink, 17)}
          </>
        ) : (
          <>
            {path('M80 31L62 70H98Z', pale, blue)}
            {line(15, 31, 145, 31, teal, 3)}
            {dot(80, 31)}
            {rect(18, 10, 28, 20, mint, teal)}
            {dot(123, 21, 10, rose, accent)}
          </>
        ),
      )
    case 'superposable':
      return picture(
        'Deux triangles identiques coïncident quand on les superpose.',
        <>
          {path('M9 21V58H50Z', pale, blue)}
          {arrow(57, 41, 85, 41)}
          {path('M96 21V58H137Z', mint, teal, 4)}
          <path d="M96 21V58H137Z" stroke={blue} strokeWidth="2" strokeDasharray="4 4" fill="none" />
        </>,
      )
    case 'grandeur':
      return picture(
        'On peut mesurer la longueur et la masse de la boîte.',
        <>
          {rect(16, 18, 71, 39, pale, blue)}
          {line(16, 66, 87, 66, accent, 3)}
          {label(51, 37, '25 cm', accent)}
          {label(125, 37, '2 kg', teal, 17)}
        </>,
      )
    case 'unite':
    case 'mesure':
      return picture(
        id === 'unite' ? 'Le symbole cm est repéré.' : 'La mesure associe le nombre 12 et l’unité cm.',
        <>
          {rect(20, 13, 120, 18, pale, blue)}
          {id === 'unite' && rect(76, 37, 47, 34, mint, teal)}
          {label(57, 54, '12', id === 'unite' ? ink : blue, 22)}
          {label(99, 54, 'cm', teal, 22)}
        </>,
      )
    case 'etalon':
    case 'report-unite':
      return picture(
        id === 'etalon'
          ? 'Quatre unités égales recouvrent la bande.'
          : 'On reporte la même longueur quatre fois sans laisser de vide.',
        <>
          {rect(16, 12, 128, 15, pale, blue)}
          {repeat(4, (i) => (
            <>
              {rect(16 + i * 32, 34, 32, 20, i % 2 ? mint : rose, ink)}
              {id === 'report-unite' && label(32 + i * 32, 66, i + 1, ink, 13)}
            </>
          ))}
          {id === 'etalon' && rect(16, 59, 32, 15, mint, teal, 2)}
        </>,
      )
    case 'longueur':
    case 'distance':
      return picture(
        'Le segment droit relie les deux extrémités A et B.',
        <>
          {id === 'distance' && path('M22 49L82 9L138 49', 'none', faint)}
          {line(22, 49, 138, 49, teal, 3)}
          {dot(22, 49)}
          {dot(138, 49)}
          {label(22, 65, 'A')}
          {label(138, 65, 'B')}
        </>,
      )
    case 'centimetre':
    case 'regle':
    case 'graduation':
    case 'extremites':
    case 'intervalle': {
      const span = id === 'extremites',
        tick = id === 'graduation'
      return picture(
        {
          centimetre: 'Entre 0 et 1, il y a un centimètre.',
          regle: 'Règle graduée en centimètres et en millimètres.',
          graduation: 'Un seul trait est repéré par une flèche.',
          extremites: 'Le segment commence à 1 et finit à 3.',
          intervalle: 'La distance entre deux petits traits voisins est repérée.',
        }[id],
        <>
          {rect(11, 30, 138, 40, '#fef3d3', ink)}
          {repeat(31, (i) => line(20 + i * 4, 30, 20 + i * 4, i % 10 === 0 ? 49 : i % 5 === 0 ? 44 : 39, ink, 1.15))}
          {repeat(4, (i) => label(20 + i * 40, 59, i, ink, 13))}
          {tick ? (
            arrow(100, 6, 100, 28, accent, 3)
          ) : id === 'intervalle' ? (
            <>
              {rect(80, 30, 4, 13, rose, accent, 1)}
              {arrow(50, 8, 79, 28, accent)}
              {arrow(114, 8, 85, 28, accent)}
            </>
          ) : id !== 'regle' ? (
            <>
              {line(span ? 60 : 20, 20, span ? 140 : 60, 20, teal, 3)}
              {dot(span ? 60 : 20, 20)}
              {dot(span ? 140 : 60, 20)}
              {!span && label(108, 14, '1 cm', teal)}
            </>
          ) : (
            label(80, 13, 'cm', ink, 14)
          )}
        </>,
      )
    }
  }
}
export function chart(id: string) {
  const names: Record<string, string> = {
    barres: 'Les barres indiquent 2, 6 et 4 mm.',
    courbe: 'Les valeurs montent puis descendent.',
    'axe-horizontal': 'L’axe horizontal porte les jours.',
    'axe-vertical': 'L’axe vertical porte les hauteurs de pluie.',
    graduation: 'La graduation 4 est entourée.',
    legende: 'Chaque couleur de la légende désigne une série.',
  }
  if (id === 'legende')
    return picture(
      names[id],
      <>
        {rect(20, 35, 20, 35, mint, teal)}
        {rect(44, 10, 20, 60, pale, blue)}
        {rect(84, 20, 11, 11, mint, teal)}
        {label(120, 26, 'Mai')}
        {rect(84, 49, 11, 11, pale, blue)}
        {label(120, 54, 'Juin')}
      </>,
    )
  const x = id === 'axe-horizontal',
    y = id === 'axe-vertical'
  return picture(
    names[id]!,
    <>
      {repeat(4, (i) => (
        <>
          {label(16, 57 - 15 * i, i * 2, i === 2 && id === 'graduation' ? accent : ink, 12)}
          {line(27, 57 - 15 * i, 141, 57 - 15 * i, faint, 1)}
        </>
      ))}
      {id === 'courbe' ? (
        <>
          {path('M46 42L84 12L122 27', 'none', teal, 3)}
          {dot(46, 42)}
          {dot(84, 12)}
          {dot(122, 27)}
        </>
      ) : (
        repeat(3, (i) =>
          rect(34 + i * 38, 57 - [15, 45, 30][i]!, 24, [15, 45, 30][i]!, id === 'barres' ? mint : pale, teal),
        )
      )}
      {line(27, 57, 141, 57, x ? accent : ink, x ? 4 : 1.5)}
      {line(27, 57, 27, 6, y ? accent : ink, y ? 4 : 1.5)}
      {repeat(3, (i) => label(46 + i * 38, 69, ['Lu', 'Ma', 'Me'][i], x ? accent : ink, 12))}
      {id === 'graduation' && dot(16, 27, 9, 'none', accent)}
    </>,
  )
}
