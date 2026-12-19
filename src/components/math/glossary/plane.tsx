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
  violet,
} from './marks'

const polygons: Record<string, string> = {
  carre: 'M49 9H111V71H49Z',
  rectangle: 'M24 12H136V68H24Z',
  losange: 'M20 40L80 8L140 40L80 72Z',
  parallelogramme: 'M22 66L48 14H138L112 66Z',
  trapeze: 'M16 66L54 14H125L136 66Z',
  'trapeze-isocele': 'M15 66L45 14H115L145 66Z',
  'trapeze-rectangle': 'M27 66V14H107L138 66Z',
  'cerf-volant': 'M30 40L65 8L136 40L65 72Z',
  fleche: 'M26 10L136 40L26 70L55 40Z',
  triangle: 'M23 68L69 9L136 68Z',
  'triangle-scalene': 'M19 67L48 13L141 67Z',
  'triangle-equilateral': 'M44 71L80 8.646L116 71Z',
  'triangle-isocele': 'M24 66L80 13L136 66Z',
  'triangle-rectangle': 'M40 10V70H120Z',
  pentagone: 'M80 6L118 31L103 72H57L42 31Z',
  hexagone: 'M45 40L62.5 9.69H97.5L115 40L97.5 70.31H62.5Z',
  quadrilatere: 'M32 22L120 8L141 65L20 56Z',
  polygone: 'M16 37L40 8L88 25L131 13L142 61L68 71Z',
  'figure-plane': 'M19 38L44 10H125L140 53L73 70Z',
}
export function circle(id: string, filled = false) {
  const names: Record<string, string> = {
    centre: 'Le centre du cercle est marqué par O.',
    cercle: 'Le bord du cercle est tracé.',
    circonference: 'Un fil suit tout le tour du cercle.',
    disque: 'Toute la surface du disque est colorée.',
    rayon: 'Un rayon relie le centre au bord.',
    diametre: 'Un diamètre traverse le centre et relie deux points du bord.',
    'demi-disque': 'Une moitié du disque, jusqu’au diamètre.',
    pi: 'Le tour du cercle divisé par le diamètre vaut environ 3,14.',
    corde: 'Un segment relie deux points du cercle sans passer ici par le centre.',
    arc: 'Une partie du cercle est mise en évidence.',
  }
  if (!names[id]) return
  if (id === 'demi-disque') return picture(names[id], path('M28 66A52 52 0 0 1 132 66Z', mint, teal, 2.5))
  if (id === 'pi')
    return picture(
      names[id],
      <>
        {dot(40, 40, 30, 'none', blue)}
        {line(10, 40, 70, 40, accent, 3)}
        {label(114, 14, 'tour', blue, 14)}
        {line(82, 26, 146, 26)}
        {label(114, 38, 'diamètre', accent, 14)}
        {label(114, 63, '≈ 3,14')}
      </>,
    )
  return picture(
    names[id],
    <>
      {dot(80, 40, 34, id === 'disque' || filled ? mint : 'none', blue)}
      {id === 'circonference' && (
        <circle cx="80" cy="40" r="34" fill="none" stroke={accent} strokeDasharray="6 3" strokeWidth="4" />
      )}
      {id === 'centre' && (
        <>
          {dot(80, 40, 5)}
          {label(93, 29, 'O')}
        </>
      )}
      {(id === 'diametre' || id === 'rayon') && (
        <>
          {line(id === 'rayon' ? 80 : 46, 40, 114, 40, accent, 3.5)}
          {dot(80, 40, 3, ink)}
          {dot(114, 40)}
          {id === 'diametre' && dot(46, 40)}
        </>
      )}
      {id === 'corde' && line(50, 24, 110, 24, accent, 3.5)}
      {id === 'arc' && path('M46 40A34 34 0 0 1 80 6', 'none', accent, 5)}
    </>,
  )
}

function angle(degrees: number) {
  const rad = (degrees * Math.PI) / 180,
    cx = degrees === 180 ? 80 : degrees > 90 ? 83 : 47,
    cy = degrees > 180 ? 37 : 64
  const r = degrees > 180 ? 30 : 52
  const x = (d: number) => cx + d * Math.cos(rad),
    y = (d: number) => cy - d * Math.sin(rad)
  return picture(
    'Ouverture de ' + degrees + ' degrés.',
    <>
      {degrees === 90
        ? rect(cx, cy - 14, 14, 14, rose, accent)
        : path(
            'M' + cx + ' ' + cy + 'h21A21 21 0 ' + (degrees > 180 ? 1 : 0) + ' 0 ' + x(21) + ' ' + y(21) + 'Z',
            rose,
            accent,
            1.6,
          )}
      {line(cx, cy, x(r), y(r), blue, 2.5)}
      {line(cx, cy, cx + 55, cy, blue, 2.5)}
      {label(degrees > 90 ? 126 : 117, degrees > 180 ? 59 : 26, degrees + '°', accent, 16)}
    </>,
  )
}
export function plane(topic: string, id: string, alt: string) {
  const degrees: Record<string, number> = {
    angle: 65,
    'angle-droit': 90,
    'angle-aigu': 40,
    'angle-obtus': 130,
    'angle-plat': 180,
    'angle-rentrant': 250,
  }
  if (degrees[id]) return angle(degrees[id]!)
  if (polygons[id])
    return picture(
      alt,
      <>
        {path(polygons[id]!, id.startsWith('tri') ? mint : pale, id.startsWith('tri') ? teal : blue, 2.4)}
        {id === 'triangle-rectangle' && path('M40 58H52V70', 'none', accent)}
        {id === 'trapeze-rectangle' && path('M27 25H38V14M27 55H38V66', 'none', accent)}
        {id === 'triangle-isocele' && path('M45 33L57 46M103 46L115 33', 'none', accent)}
        {id === 'triangle-equilateral' && path('M55 35L69 44M91 44L105 35M80 64V77', 'none', accent)}
      </>,
    )
  switch (id) {
    case 'point':
      return picture(
        'Un point A.',
        <>
          {dot(76, 44, 5)}
          {label(91, 29, 'A', ink, 18)}
        </>,
      )
    case 'droite':
    case 'segment':
    case 'demi-droite':
    case 'alignement':
    case 'points-alignes': {
      const aligned = id === 'alignement' || id === 'points-alignes'
      return picture(
        aligned
          ? 'Les points A, B et C sont sur la même droite.'
          : id === 'segment'
            ? 'Le segment commence en A et finit en B.'
            : id === 'droite'
              ? 'La droite se prolonge des deux côtés de A et B.'
              : 'La demi-droite part de A et se prolonge au-delà de B.',
        <>
          {line(36, 53, 124, 27, blue, 2.5)}
          {(id === 'droite' || aligned) && arrow(36, 53, 9, 61, blue)}
          {id !== 'segment' && arrow(124, 27, 151, 19, blue)}
          {dot(36, 53)}
          {dot(124, 27)}
          {label(36, 36, 'A')}
          {label(124, 44, aligned ? 'C' : 'B')}
          {aligned && (
            <>
              {dot(80, 40)}
              {label(80, 23, 'B')}
            </>
          )}
        </>,
      )
    }
    case 'cote':
    case 'sommet':
    case 'diagonale':
    case 'propriete':
    case 'paralleles':
    case 'perpendiculaires': {
      if (topic === 'figures' && (id === 'paralleles' || id === 'perpendiculaires'))
        return picture(
          alt,
          id === 'paralleles' ? (
            <>
              {line(22, 39, 138, 13, blue, 3)}
              {line(22, 67, 138, 41, teal, 3)}
            </>
          ) : (
            <>
              {line(17, 48, 143, 48, blue, 3)}
              {line(78, 8, 78, 72, teal, 3)}
              {path('M78 35H91V48', 'none', accent)}
            </>
          ),
        )
      return picture(
        {
          cote: 'Le côté du bas est repassé en rouge.',
          sommet: 'Un point rouge marque le sommet en haut à droite.',
          diagonale: 'Un segment relie deux sommets opposés.',
          propriete: 'Deux côtés opposés de même longueur et un angle droit sont repérés.',
          paralleles: 'Les deux côtés horizontaux sont parallèles.',
          perpendiculaires: 'Deux côtés voisins forment un angle droit.',
        }[id],
        <>
          {rect(29, 13, 102, 54, pale, blue, 2)}
          {id === 'sommet' && dot(131, 13, 6)}
          {id === 'diagonale' && line(29, 13, 131, 67, accent, 3)}
          {['cote', 'perpendiculaires', 'paralleles'].includes(id) && line(29, 67, 131, 67, accent, 4)}
          {id === 'paralleles' && line(29, 13, 131, 13, accent, 4)}
          {id === 'perpendiculaires' && line(29, 13, 29, 67, teal, 4)}
          {['propriete', 'perpendiculaires'].includes(id) && path('M29 54H42V67', 'none', accent)}
          {id === 'propriete' && path('M80 6V20M80 60V74', 'none', accent, 3)}
        </>,
      )
    }
    case 'secantes':
      return picture(
        alt,
        <>
          {line(18, 16, 142, 64, teal, 3)}
          {line(19, 70, 141, 10, blue, 3)}
          {dot(80, 40, 4)}
        </>,
      )
    case 'ligne-ouverte':
    case 'ligne-fermee':
      return picture(
        id === 'ligne-ouverte'
          ? 'La ligne présente une petite ouverture entre ses extrémités.'
          : 'La ligne revient à son point de départ.',
        <>
          {path('M84 11H124L142 64H24L37 11H' + (id === 'ligne-ouverte' ? 68 : 84), 'none', blue, 3)}
          {id === 'ligne-ouverte' && (
            <>
              {dot(84, 11)}
              {dot(68, 11)}
            </>
          )}
        </>,
      )
    case 'equerre':
      return picture(
        alt,
        <>
          {path('M20 8V71H142ZM41 42V58H72Z', mint, teal)}
          {path('M20 55H36V71', 'none', accent, 3)}
        </>,
      )
    case 'rapporteur':
      return picture(
        'Demi-cercle gradué de 0 à 180 degrés.',
        <>
          {path('M12 72A68 68 0 0 1 148 72Z', pale, blue)}
          {repeat(37, (i) => (
            <g transform={'rotate(' + -i * 5 + ' 80 72)'}>{line(147, 72, i % 3 === 0 ? 137 : 142, 72, ink, 1.3)}</g>
          ))}
          {label(125, 61, '0', ink, 12)}
          {label(80, 28, '90', ink, 12)}
          {label(37, 61, '180', ink, 12)}
          {dot(80, 72, 3)}
        </>,
      )
    case 'bases':
    case 'bases-trapeze':
      return picture(
        'Les deux côtés parallèles du trapèze sont repérés.',
        <>
          {path(polygons.trapeze!, pale, faint)}
          {line(54, 14, 125, 14, blue, 4)}
          {line(16, 66, 136, 66, teal, 4)}
        </>,
      )
    case 'hypotenuse':
    case 'reciproque':
    case 'theoreme':
      return picture(
        id === 'hypotenuse'
          ? 'Le côté opposé à l’angle droit est repassé.'
          : id === 'theoreme'
            ? 'Un triangle rectangle de côtés 3, 4 et 5 vérifie 3² + 4² = 5².'
            : 'Un triangle de côtés 3, 4 et 5.',
        <>
          {path('M26 10V58H90Z', pale, blue)}
          {path('M26 47H37V58', 'none', accent)}
          {line(26, 10, 90, 58, teal, 4)}
          {id !== 'hypotenuse' && (
            <>
              {label(15, 35, '3')}
              {label(58, 69, '4')}
              {label(68, 25, '5', teal)}
            </>
          )}
          {id === 'theoreme' && (
            <>
              {label(125, 27, '3² + 4²', blue, 14)}
              {label(125, 48, '= 5²', teal)}
            </>
          )}
        </>,
      )
    case 'hauteur':
    case 'base':
      return picture(
        id === 'base' ? 'La base du triangle est repassée en rouge.' : 'La hauteur tombe à angle droit sur la base.',
        <>
          {path('M19 68L61 9L142 68Z', pale, blue)}
          {id === 'base' ? (
            line(19, 68, 142, 68, accent, 4)
          ) : (
            <>
              {line(61, 9, 61, 68, accent, 3)}
              {path('M61 57H72V68', 'none', accent)}
            </>
          )}
        </>,
      )
    case 'aire':
    case 'surface':
    case 'unite-carree':
    case 'rangee':
    case 'demi-carreau':
    case 'aire-egale':
    case 'agrandissement-aire': {
      if (id === 'demi-carreau')
        return picture(
          'Une diagonale partage le carreau en deux moitiés.',
          <>
            {rect(50, 10, 60, 60, 'white')}
            {path('M50 10V70H110Z', mint, teal)}
          </>,
        )
      if (id === 'aire-egale')
        return picture(
          'Deux rectangles différents occupent chacun six carreaux.',
          <>
            {rect(6, 32, 72, 12, mint)}
            {grid(6, 32, 6, 1, 12, teal)}
            {label(91, 38, '=')}
            {rect(106, 26, 36, 24, pale)}
            {grid(106, 26, 3, 2, 12, blue)}
          </>,
        )
      if (id === 'agrandissement-aire')
        return picture(
          'Doubler les côtés donne quatre fois la surface.',
          <>
            {rect(18, 27, 26, 26, mint)}
            {arrow(52, 40, 77, 40)}
            {rect(86, 14, 52, 52, mint)}
            {grid(86, 14, 2, 2, 26, teal)}
          </>,
        )
      return picture(
        id === 'rangee'
          ? 'Une rangée horizontale et une colonne verticale.'
          : id === 'surface'
            ? 'Tout l’intérieur du rectangle est coloré.'
            : id === 'unite-carree'
              ? 'Un carreau carré est repéré parmi les quinze.'
              : 'Quinze carreaux recouvrent le rectangle.',
        <>
          {rect(35, 13, 90, 54, id === 'surface' ? mint : pale, blue, 2)}
          {id === 'rangee' && (
            <>
              {rect(35, 31, 90, 18, mint, teal)}
              {rect(71, 13, 18, 54, rose, accent)}
            </>
          )}
          {id !== 'surface' && grid(35, 13, 5, 3, 18, blue)}
          {id === 'unite-carree' && rect(35, 49, 18, 18, rose, accent, 3)}
        </>,
      )
    }
    case 'decomposition':
    case 'figure-composee':
    case 'bord-commun':
    case 'contour':
    case 'perimetre': {
      const shape = 'M21 9H80V34H139V70H21Z'
      return picture(
        alt,
        <>
          {path(shape, id === 'contour' ? 'none' : pale, blue, 3)}
          {id === 'decomposition' && rect(80, 34, 59, 36, mint, teal)}
          {id === 'bord-commun' && line(80, 34, 80, 70, accent, 4)}
          {id === 'figure-composee' && line(80, 34, 80, 70, teal, 2, '4 4')}
          {id === 'perimetre' && (
            <>
              {path(shape, 'none', teal, 4)}
              {arrow(30, 9, 62, 9, accent, 4)}
              {arrow(124, 70, 91, 70, accent, 4)}
            </>
          )}
        </>,
      )
    }
    case 'longueur-cote':
    case 'marques':
    case 'longueur-largeur':
    case 'mesure-manquante':
      return picture(
        id === 'longueur-cote'
          ? 'Un côté du rectangle mesure 6 cm.'
          : id === 'marques'
            ? 'Les quatre côtés du carré portent la même marque.'
            : id === 'mesure-manquante'
              ? topic === 'aires'
                ? 'Aire de 18 cm², longueur de 6 cm, largeur à trouver.'
                : 'Périmètre de 18 cm, longueur de 6 cm, largeur à trouver.'
              : 'Le rectangle mesure 6 cm de long et 3 cm de large.',
        <>
          {id === 'marques' ? (
            <>
              {rect(52, 12, 56, 56, pale, blue)}
              {path('M80 5V19M80 61V75M45 40H59M101 40H115', 'none', accent, 3)}
            </>
          ) : (
            <>
              {rect(13, 8, 96, 48, pale, blue)}
              {line(13, 56, 109, 56, teal, 3)}
              {label(61, 69, '6 cm', teal, 14)}
              {id !== 'longueur-cote' && label(134, 32, id === 'mesure-manquante' ? '?' : '3 cm', accent, 14)}
              {id === 'mesure-manquante' && label(61, 32, topic === 'aires' ? '18 cm²' : 'P = 18 cm', ink, 14)}
            </>
          )}
        </>,
      )
    case 'centimetre-carre':
    case 'decimetre-carre':
    case 'hectare': {
      const size = id === 'hectare' ? '100 m' : id === 'centimetre-carre' ? '1 cm' : '1 dm'
      return picture(
        'Carré de ' + size + ' de côté.',
        <>
          {rect(54, 4, 52, 52, mint, teal)}
          {label(80, 68, size)}
          {label(130, 30, size, teal, 14)}
        </>,
      )
    }
    case 'ligne-brisee':
      return picture(
        'Une ligne formée de plusieurs segments.',
        path('M9 59L39 15L69 60L97 36L119 65L151 10', 'none', violet, 3),
      )
  }
  return circle(id, topic === 'aires')
}
