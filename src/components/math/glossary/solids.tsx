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
import { circle } from './plane'

function box(x: number, y: number, w: number, h: number, d: number, mark = '') {
  const offset = d * 0.65
  return (
    <g transform={'translate(' + x + ' ' + y + ')'} strokeWidth={1.5} stroke={ink}>
      <polygon
        fill={mark === 'base' || mark === 'aire-base' ? mint : 'white'}
        points={'0,' + h + ' ' + d + ',' + (h - offset) + ' ' + (w + d) + ',' + (h - offset) + ' ' + w + ',' + h}
      />
      <polygon
        fill="#a9c9eb"
        points={w + ',0 ' + (w + d) + ',' + -offset + ' ' + (w + d) + ',' + (h - offset) + ' ' + w + ',' + h}
      />
      <polygon fill="#f3f9ff" points={'0,0 ' + d + ',' + -offset + ' ' + (w + d) + ',' + -offset + ' ' + w + ',0'} />
      {rect(0, 0, w, h, mark === 'face' ? mint : pale)}
      {(mark === 'base' || mark === 'aire-base') && (
        <polygon
          fill={mint}
          points={'0,' + h + ' ' + d + ',' + (h - offset) + ' ' + (w + d) + ',' + (h - offset) + ' ' + w + ',' + h}
          stroke={teal}
          strokeWidth="2"
          strokeDasharray={mark === 'base' ? '4 2' : undefined}
        />
      )}
      {mark === 'arete' && line(0, 0, w, 0, accent, 4)}
      {mark === 'sommet' && dot(w, 0, 5)}
      {mark === 'profondeur' && line(w, 0, w + d, -offset, accent, 4)}
      {mark === 'perspective' && (
        <path
          d={'M0 ' + h + 'l' + d + ' ' + -offset + 'h' + w + 'm-' + w + ' 0v-' + h}
          fill="none"
          strokeDasharray="4 3"
        />
      )}
    </g>
  )
}
function vessel(x: number, level: number) {
  return (
    <g transform={'translate(' + x + ' 0)'}>
      {rect(0, level, 39, 70 - level, '#88d6e9', 'none')}
      {path('M0 7V70H39V7', 'none', blue, 2)}
      {repeat(6, (i) => line(31, 20 + i * 8, 39, 20 + i * 8, ink, 1.4))}
      {line(0, level, 39, level, teal, 2.5)}
    </g>
  )
}
function stack() {
  return (
    <>
      {box(33, 41, 23, 23, 12)}
      {box(21, 49, 23, 23, 12)}
      {box(44, 49, 23, 23, 12)}
      {box(21, 26, 23, 23, 12)}
    </>
  )
}
function roundSolid(x: number, cone: boolean) {
  return (
    <g transform={'translate(' + x + ' 0)'}>
      {path(cone ? 'M0 8L-26 62A26 9 0 0 0 26 62Z' : 'M-26 15V62A26 9 0 0 0 26 62V15Z', pale, blue)}
      {!cone && <ellipse rx="26" ry="9" cy="15" fill={mint} stroke={teal} strokeWidth="2" />}
      <path d="M-26 62A26 9 0 0 1 26 62" stroke={blue} strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
    </g>
  )
}

export function solids(topic: string, id: string, alt: string) {
  if (topic === 'volumes' && ['diametre', 'rayon'].includes(id)) return circle(id, true)
  if (['contenance', 'niveau', 'litre', 'millilitre'].includes(id))
    return picture(
      alt,
      <>
        {vessel(id === 'contenance' ? 61 : 38, id === 'millilitre' ? 44 : 20)}
        {id === 'niveau' && (
          <>
            {line(26, 20, 126, 20, accent, 2, '4 3')}
            {dot(129, 20, 4)}
          </>
        )}
        {(id === 'litre' || id === 'millilitre') &&
          label(115, id === 'litre' ? 20 : 44, id === 'litre' ? '1 L' : '500 mL', teal)}
      </>,
    )
  if (
    [
      'solide',
      'cube',
      'pave',
      'arete',
      'face',
      'sommet',
      'base',
      'aire-base',
      'hauteur',
      'profondeur',
      'perspective',
      'mesure-manquante',
      'unite-cubique',
      'metre-cube',
      'centimetre-cube',
      'decimetre-cube',
    ].includes(id)
  ) {
    const wide = ['pave', 'solide', 'base', 'aire-base', 'mesure-manquante', 'profondeur'].includes(id)
    const unit = (
      { 'centimetre-cube': '1 cm', 'decimetre-cube': '1 dm', 'metre-cube': '1 m', 'unite-cubique': '1' } as Record<
        string,
        string
      >
    )[id]
    return picture(
      unit ? 'Cube de côté ' + unit + '.' : id === 'mesure-manquante' ? 'La hauteur du pavé est à trouver.' : alt,
      <>
        {box(wide ? 24 : 46, 22, wide ? 85 : 47, 47, 21, id)}
        {(id === 'hauteur' || id === 'mesure-manquante') && (
          <>
            {line(16, 22, 16, 69, accent, 3)}
            {line(11, 22, 21, 22)}
            {line(11, 69, 21, 69)}
            {label(16, 11, id === 'hauteur' ? 'h' : '?', accent, 14)}
          </>
        )}
        {unit && (
          <>
            {line(46, 22, 46, 69, accent, 3)}
            {label(23, 46, unit, accent, 13)}
          </>
        )}
        {id === 'aire-base' && path('M50 69L71 55M67 69L88 55M84 69L105 55', 'none', teal)}
        {id === 'solide' && arrow(147, 67, 125, 53)}
      </>,
    )
  }
  switch (id) {
    case 'deploiement':
    case 'patron':
      return picture(
        'Six carrés forment un patron qui se replie en cube.',
        <>
          {repeat(4, (i) => rect(36 + i * 22, 29, 22, 22, i === 1 ? mint : pale, blue))}
          {rect(58, 7, 22, 22, pale, blue)}
          {rect(58, 51, 22, 22, pale, blue)}
        </>,
      )
    case 'vue-face':
    case 'vue-cote':
    case 'vue-arriere':
    case 'vue-dessus': {
      const top = id === 'vue-dessus',
        right = id === 'vue-arriere'
      return picture(
        'La flèche indique la direction du regard. La vue obtenue est à droite.',
        <>
          {stack()}
          {top
            ? arrow(40, 4, 40, 15, accent, 3)
            : right
              ? arrow(74, 6, 62, 22, accent, 3)
              : id === 'vue-face'
                ? arrow(8, 76, 19, 63, accent, 3)
                : arrow(96, 52, 79, 52, accent, 3)}
          {rect(108, 41, 20, 20, mint, teal)}
          {rect(128, 41, 20, 20, mint, teal)}
          {rect(right ? 128 : 108, 21, 20, 20, mint, teal)}
          {id === 'vue-cote' && line(100, 65, 100, 17, blue, 1.4)}
        </>,
      )
    }
    case 'pile':
    case 'hauteur-pile':
      return picture(
        'Trois cubes sont empilés.',
        <>
          {repeat(3, (i) => box(62, 52 - 20 * i, 20, 20, 11))}
          {id === 'hauteur-pile' && (
            <>
              {line(52, 12, 52, 72, accent, 3)}
              {label(38, 42, '3', accent, 18)}
            </>
          )}
        </>,
      )
    case 'case-occupee':
    case 'plan-piles':
      return picture(
        id === 'plan-piles'
          ? 'Le plan indique les hauteurs des trois piles.'
          : 'Une case occupée du plan est repérée.',
        <>
          {stack()}
          {grid(95, 16, 2, 2, 24)}
          {id === 'case-occupee' ? (
            rect(95, 16, 24, 24, rose, accent)
          ) : (
            <>
              {label(107, 28, '1')}
              {label(107, 52, '2', teal)}
              {label(131, 52, '1')}
            </>
          )}
        </>,
      )
    case 'assemblage':
    case 'point-de-vue':
    case 'silhouette':
      return picture(
        alt,
        <>
          {stack()}
          {id === 'point-de-vue' && (
            <>
              {arrow(36, 3, 36, 14, accent)}
              {arrow(112, 49, 79, 49, accent)}
              {arrow(7, 76, 18, 62, accent)}
            </>
          )}
          {id === 'silhouette' && path('M98 18H122V42H146V66H98Z', ink)}
        </>,
      )
    case 'volume':
    case 'couche':
    case 'cubes-caches':
    case 'cube-cache':
    case 'volume-retire':
    case 'solide-compose':
      return picture(
        alt,
        <>
          {repeat(2, (k) =>
            repeat(2, (j) =>
              repeat(3, (i) => {
                if (k === 1 && j === 1 && i === 2 && id === 'volume-retire') return null
                if (k === 1 && id === 'solide-compose' && i === 2) return null
                return box(
                  48 + i * 22 - j * 12,
                  41 - k * 22 + j * 8,
                  22,
                  22,
                  12,
                  id === 'couche' && k === 1 ? 'face' : '',
                )
              }),
            ),
          )}
          {id === 'cube-cache' || id === 'cubes-caches' ? (
            <>
              <rect
                x="48"
                y="41"
                width="22"
                height="22"
                stroke={accent}
                strokeWidth="2.5"
                fill={rose}
                fillOpacity=".6"
                strokeDasharray="4 3"
              />
              {arrow(15, 46, 44, 51, accent)}
            </>
          ) : null}
          {id === 'volume-retire' && arrow(142, 37, 111, 45, accent)}
        </>,
      )
    case 'cone':
    case 'cylindre':
      return picture(alt, roundSolid(80, id === 'cone'))
    case 'tiers':
      return picture(
        'À base et hauteur égales, trois volumes de cône remplissent un cylindre.',
        <>
          {roundSolid(36, true)}
          {label(80, 40, '⅓', accent, 23)}
          {roundSolid(124, false)}
        </>,
      )
    case 'sphere':
    case 'boule':
      return picture(
        id === 'sphere' ? 'La sphère est la surface extérieure.' : 'La boule comprend aussi l’intérieur.',
        <>
          {dot(80, 40, 33, id === 'sphere' ? 'none' : mint, blue)}
          {path('M47 40A33 11 0 0 0 113 40', 'none', blue)}
          <path d="M47 40A33 11 0 0 1 113 40" fill="none" stroke={blue} strokeDasharray="4 3" strokeWidth="1.5" />
          {id === 'boule' && dot(80, 40, 3, teal)}
        </>,
      )
    case 'prisme-droit':
      return picture(
        'Prisme droit à deux bases triangulaires.',
        <>
          {path('M18 66L43 17L105 7L80 56Z', pale, blue)}
          {path('M43 17L105 7L132 56L70 66Z', '#96c7ef', blue)}
          {path('M18 66L43 17L70 66Z', mint, teal)}
        </>,
      )
    case 'pyramide':
      return picture(
        alt,
        <>
          {path('M20 55L78 6L139 55L80 74Z', pale, blue)}
          {path('M78 6L80 74L139 55Z', '#9bc5ee', blue)}
          {line(20, 55, 82, 41, faint, 1.5, '4 3')}
          {line(82, 41, 139, 55, faint, 1.5, '4 3')}
        </>,
      )
    case 'eau-deplacee':
      return picture(
        'La pierre immergée fait monter le niveau de l’eau.',
        <>
          {vessel(20, 44)}
          {arrow(67, 39, 92, 39)}
          {vessel(101, 28)}
          {dot(120, 54, 13, ink)}
          {line(94, 44, 147, 44, accent, 1.6, '4 3')}
        </>,
      )
    case 'rayon-cube':
      return picture(
        'Un rayon de 2 donne 2 au cube, soit 8.',
        <>
          {dot(34, 40, 27, mint, teal)}
          {line(34, 40, 61, 40, accent, 3)}
          {label(47, 30, '2')}
          {label(112, 40, '2³ = 8', ink, 20)}
        </>,
      )
  }
}
