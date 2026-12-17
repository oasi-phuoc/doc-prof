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

export function coordinates(id: string) {
  const cells: Record<string, string> = {
    ligne: 'Les quatre cases de la ligne 2 sont colorées de gauche à droite.',
    colonne: 'Les trois cases de la colonne B sont colorées de haut en bas.',
    case: 'Seule la case B2, dans la colonne B et sur la ligne 2, est colorée.',
    intersection: 'Un point marque le croisement de deux traits du quadrillage.',
    quadrillage: 'Quatre colonnes et trois lignes forment douze cases.',
    trajet: 'La flèche passe par plusieurs cases du quadrillage.',
    plan: 'Le chemin relie deux lieux sur un plan.',
    noeud: 'Un sommet du triangle est marqué au croisement des lignes.',
  }
  if (cells[id]) {
    const row = id === 'ligne',
      col = id === 'colonne',
      cell = id === 'case'
    const showLetters = row || col || cell
    return picture(
      cells[id]!,
      <>
        {row && rect(44, 37, 72, 18, mint, 'none')}
        {col && rect(62, 19, 18, 54, pale, 'none')}
        {cell && rect(62, 37, 18, 18, rose, 'none')}
        {grid(44, 19, 4, 3, 18)}
        {showLetters && repeat(4, (i) => label(53 + 18 * i, 9, 'ABCD'[i], i === 1 && !row ? blue : ink, 13))}
        {showLetters && repeat(3, (i) => label(33, 28 + 18 * i, i + 1, i === 1 && !col ? teal : ink, 13))}
        {row && rect(44, 37, 72, 18, 'none', teal, 2.5)}
        {col && rect(62, 19, 18, 54, 'none', blue, 2.5)}
        {cell && rect(62, 37, 18, 18, 'none', accent, 2.5)}
        {id === 'intersection' && (
          <>
            {line(80, 19, 80, 73, blue)}
            {line(44, 37, 116, 37, teal)}
            {dot(80, 37, 5, accent, 'white')}
          </>
        )}
        {id === 'noeud' && (
          <>
            {path('M44 55L80 19L116 55Z', 'none', blue)}
            {dot(80, 19, 5)}
          </>
        )}
        {id === 'trajet' && (
          <>
            {dot(53, 64)}
            {path('M53 64V46H89V28', 'none', teal, 3)}
            {arrow(89, 28, 107, 28)}
          </>
        )}
        {id === 'plan' && (
          <>
            {path('M53 64H107V28', 'none', blue, 3)}
            {rect(48, 59, 10, 10, rose, accent)}
            {dot(107, 28, 6, teal)}
          </>
        )}
      </>,
    )
  }
  if (id === 'legende')
    return picture(
      'La légende associe un carré à la gare et un rond au parc.',
      <>
        {rect(27, 15, 14, 14, rose, accent)}
        {label(89, 22, 'Gare')}
        {dot(34, 56, 8, mint, teal)}
        {label(89, 56, 'Parc')}
      </>,
    )
  if (id === 'points-cardinaux')
    return picture(
      'Nord en haut, est à droite, sud en bas et ouest à gauche.',
      <>
        {line(55, 40, 105, 40)}
        {line(80, 65, 80, 40)}
        {arrow(80, 40, 80, 16, accent, 3)}
        {label(80, 8, 'N', accent, 13)}
        {label(80, 72, 'S', ink, 13)}
        {label(44, 40, 'O')}
        {label(116, 40, 'E')}
      </>,
    )
  if (id === 'cercles-concentriques' || id === 'rayon')
    return picture(
      id === 'rayon' ? 'Un rayon du centre au cercle extérieur.' : 'Trois cercles partagent le même centre.',
      <>
        {repeat(3, (i) => dot(80, 40, 11 * (i + 1), 'none', blue))}
        {id === 'rayon' && line(80, 40, 106.4, 20.2, accent, 3)}
        {dot(80, 40, 3)}
      </>,
    )
  if (id === 'quadrant' || id === 'premier-quadrant')
    return picture(
      id === 'quadrant'
        ? 'Les quatre quadrants sont numérotés de I à IV.'
        : 'Le premier quadrant est au-dessus et à droite de l’origine.',
      <>
        {repeat(id === 'quadrant' ? 4 : 1, (i) => (
          <>
            {rect(i === 0 || i === 3 ? 80 : 38, i < 2 ? 12 : 40, 42, 28, [mint, pale, rose, '#f4e5a5'][i], 'none')}
            {label(i === 0 || i === 3 ? 101 : 59, i < 2 ? 26 : 54, ['I', 'II', 'III', 'IV'][i])}
          </>
        ))}
        {arrow(29, 40, 132, 40, ink)}
        {arrow(80, 73, 80, 4, ink)}
      </>,
    )
  const captions: Record<string, string> = {
    repere: 'Deux axes gradués se croisent en zéro.',
    origine: 'Le point O est au croisement des axes.',
    abscisse: 'Le point A se projette sur 3 sur l’axe horizontal.',
    ordonnee: 'Le point A se projette sur 2 sur l’axe vertical.',
    coordonnees: 'A a pour coordonnées (3 ; 2).',
    'axe-abscisses': 'L’axe horizontal est accentué.',
    'axe-ordonnees': 'L’axe vertical est accentué.',
    graduation: 'Le trait de la graduation 2 est repéré.',
  }
  if (captions[id]) {
    const x = id === 'abscisse' || id === 'coordonnees',
      y = id === 'ordonnee' || id === 'coordonnees'
    return picture(
      captions[id]!,
      <>
        {grid(40, 12, 5, 3, 16, '#cad6e3')}
        {arrow(28, 60, 136, 60, id === 'axe-abscisses' ? accent : ink, id === 'axe-abscisses' ? 4 : 1.5)}
        {arrow(40, 68, 40, 4, id === 'axe-ordonnees' ? accent : ink, id === 'axe-ordonnees' ? 4 : 1.5)}
        {repeat(5, (i) => line(56 + 16 * i, 57, 56 + 16 * i, 63, i === 1 && id === 'graduation' ? accent : ink, 1.6))}
        {repeat(3, (i) => line(37, 44 - i * 16, 43, 44 - i * 16, ink, 1.6))}
        {label(31, 70, id === 'origine' ? 'O' : '0', ink, 12)}
        {label(144, 60, 'x', blue)}
        {label(28, 11, 'y', teal)}
        {x && (
          <>
            {line(88, 28, 88, 60, blue, 2, '4 3')}
            {label(88, 71, '3', blue, 14)}
          </>
        )}
        {y && (
          <>
            {line(40, 28, 88, 28, teal, 2, '4 3')}
            {label(29, 28, '2', teal, 14)}
          </>
        )}
        {(x || y) && (
          <>
            {dot(88, 28)}
            {label(100, 18, 'A', accent, 14)}
          </>
        )}
        {id === 'repere' && (
          <>
            {label(56, 71, '1', ink, 12)}
            {label(29, 44, '1', ink, 12)}
          </>
        )}
        {id === 'origine' && dot(40, 60, 5)}
        {id === 'graduation' && (
          <>
            {dot(72, 60, 6, 'none', accent)}
            {label(72, 72, '2', accent, 12)}
          </>
        )}
      </>,
    )
  }
  return undefined
}

export function transformation(id: string) {
  const triangle = (x: number, y: number, scale: number, color = blue) => (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {path('M0 0V-24L36 0Z', color === blue ? pale : mint, color, 2 / scale)}
    </g>
  )
  if (['agrandissement', 'reduction', 'facteur'].includes(id)) {
    const reduce = id === 'reduction'
    return picture(
      reduce
        ? 'Les longueurs du triangle sont divisées par deux.'
        : 'Les longueurs du triangle sont multipliées par deux.',
      <>
        {triangle(7, 63, reduce ? 2 : 1)}
        {triangle(reduce ? 116 : 80, 63, reduce ? 1 : 2, teal)}
        {arrow(reduce ? 81 : 46, 46, reduce ? 111 : 76, 46)}
        {id === 'facteur' && label(61, 30, '× 2', accent)}
      </>,
    )
  }
  if (['rotation', 'sens', 'angle-rotation', 'centre'].includes(id))
    return picture(
      id === 'centre'
        ? 'Le centre de rotation reste fixe.'
        : id === 'angle-rotation'
          ? 'Un angle de 90° est repéré entre deux rayons.'
          : id === 'sens'
            ? 'Une flèche montre le sens inverse des aiguilles d’une montre.'
            : 'Le triangle tourne d’un quart de tour autour du point.',
      <>
        {path('M70 56H117V37Z', pale, blue)}
        {path('M70 56V9H51Z', mint, teal)}
        {id === 'angle-rotation' ? (
          <>
            {path('M70 43H83V56', 'none', accent)}
            {label(107, 69, '90°', accent)}
          </>
        ) : (
          <>
            {path('M101 56A31 31 0 0 0 70 25', 'none', accent, id === 'sens' ? 4 : 2)}
            {path('M70 25l8 -4v9Z', accent, accent, 1)}
          </>
        )}
        {dot(70, 56, id === 'centre' ? 6 : 3)}
        {id === 'centre' && label(69, 71, 'O', accent, 13)}
      </>,
    )
  if (id === 'symetrie-centrale' || id === 'milieu')
    return picture(
      id === 'milieu'
        ? 'Le point O est à mi-distance des deux extrémités.'
        : 'Un demi-tour autour de O superpose les triangles.',
      <>
        {id === 'symetrie-centrale' && (
          <>
            {triangle(26, 32, 1)}
            <g transform="rotate(180 80 40)">{triangle(26, 32, 1, teal)}</g>
          </>
        )}
        {line(26, 32, 134, 48, ink, 1.6)}
        {dot(26, 32, 3, blue)}
        {dot(134, 48, 3, teal)}
        {dot(80, 40)}
        {line(54, 31, 52, 41)}
        {line(108, 39, 106, 49)}
        {label(80, 55, 'O', accent, 13)}
      </>,
    )
  if (['axe-symetrie', 'symetrie-axiale', 'reflet'].includes(id))
    return picture(
      id === 'axe-symetrie'
        ? 'Un axe en pointillé partage la figure en deux moitiés superposables.'
        : 'Les deux triangles se font face de chaque côté de l’axe.',
      <>
        {id === 'axe-symetrie' ? (
          path('M32 27L80 10L128 27L110 67H50Z', pale, blue)
        ) : (
          <>
            {triangle(24, 57, 1.3)}
            <g transform="translate(160 0) scale(-1 1)">{triangle(24, 57, 1.3, teal)}</g>
          </>
        )}
        {id === 'symetrie-axiale' && line(24, 26, 136, 26, faint, 1.5, '4 3')}
        {line(80, 5, 80, 75, accent, 2.5, '5 4')}
      </>,
    )
  const onGrid = ['modele', 'reproduction', 'coordonnees'].includes(id)
  const start = id === 'modele' || id === 'figure-depart'
  const end = id === 'reproduction' || id === 'image'
  return picture(
    (
      {
        modele: 'Le modèle à gauche est repéré.',
        reproduction: 'La même figure est reproduite à droite sur le quadrillage.',
        'figure-depart': 'Le triangle de départ est en bleu.',
        image: 'Le triangle obtenu est en vert.',
        deplacement: 'La flèche indique le déplacement.',
        'sommets-correspondants': 'A et A′ sont deux sommets correspondants.',
        coordonnees: 'Sur le quadrillage, le sommet passe de (1 ; 1) à (7 ; 1).',
        translation: 'La figure glisse vers la droite sans tourner.',
      } as Record<string, string>
    )[id]!,
    <>
      {onGrid && grid(8, 10, 12, 5, 12)}
      {triangle(20, 58, 1, end ? faint : blue)}
      {triangle(92, 58, 1, start ? faint : teal)}
      {(start || end) && line(start ? 20 : 92, 65, start ? 56 : 128, 65, start ? blue : teal, 3)}
      {id === 'coordonnees' ? (
        <>
          {label(34, 69, '(1 ; 1)', blue, 13)}
          {label(106, 69, '(7 ; 1)', teal, 13)}
          {dot(20, 58)}
          {dot(92, 58)}
        </>
      ) : id === 'sommets-correspondants' ? (
        <>
          {dot(20, 34)}
          {dot(92, 34)}
          {label(20, 19, 'A')}
          {label(92, 19, 'A′')}
        </>
      ) : (
        !onGrid && arrow(20, 24, 92, 24, accent, id === 'deplacement' ? 4 : 2)
      )}
      {id === 'translation' && arrow(56, 58, 128, 58, violet, 1.6)}
    </>,
  )
}
