'use strict'
// Vérification autonome. Lancer avec node figaro-equilibre.cjs
const assert = require('node:assert/strict')
const intentions = {
  3: [10, 30, 20],
  4: [10, 10, 40, 20],
  5: [10, 10, 20, 40, 30],
  6: [10, 10, 0, 20, 60, 30],
}
const coups = { attaque: 20, protection: 10, pouvoir: 40 }
const verdicts = ['direct', 'aide', 'echec']
const depart = (n) => ({ joueur: 20 * (n - 1), dragon: 20 * (n - 1), energie: 0 })
const fin = (s) => !s.joueur || !s.dragon

// Une ligne par action légale après la réponse. L'entraînement ne modifie rien.
function effets(s, menace, verdict) {
  if (fin(s)) return { entrainement: s }
  const energie = Math.min(2, s.energie + Number(verdict === 'direct'))
  const options = verdict === 'echec' ? { aucune: 0 } : coups
  const resultat = {}
  for (const [action, base] of Object.entries(options)) {
    if (action === 'protection' && !menace) continue
    if (action === 'pouvoir' && energie < 2) continue
    const degats = Math.max(0, base - (verdict === 'aide' ? 10 : 0))
    const dragon = Math.max(0, s.dragon - degats)
    const riposte = dragon && action !== 'protection' ? menace : 0
    resultat[action] = {
      joueur: Math.max(0, s.joueur - riposte),
      dragon,
      energie: energie - (action === 'pouvoir' ? 2 : 0),
    }
  }
  return resultat
}

function scenario(actions) {
  let s = depart(6)
  for (const [tour, [verdict, action, joueur, dragon, energie]] of actions.entries()) {
    s = effets(s, intentions[6][tour], verdict)[action]
    assert.deepEqual(s, { joueur, dragon, energie }, 'Tour ' + (tour + 1))
  }
}
scenario([
  ['direct', 'attaque', 90, 80, 1],
  ['direct', 'protection', 90, 70, 2],
  ['direct', 'pouvoir', 90, 30, 0],
  ['direct', 'attaque', 70, 10, 1],
  ['direct', 'attaque', 70, 0, 2],
  ['direct', 'entrainement', 70, 0, 2],
])
const debut = [
  ['echec', 'aucune', 90, 100, 0],
  ['echec', 'aucune', 80, 100, 0],
  ['direct', 'attaque', 80, 80, 1],
  ['direct', 'pouvoir', 60, 40, 0],
]
scenario([...debut, ['direct', 'attaque', 0, 20, 1], ['direct', 'entrainement', 0, 20, 1]])
scenario([...debut, ['direct', 'protection', 60, 30, 1], ['direct', 'pouvoir', 60, 0, 0]])
const plein = { joueur: 90, dragon: 70, energie: 2 }
assert.equal(effets(plein, 0, 'direct').protection, undefined)
assert.equal(effets(depart(6), 10, 'direct').pouvoir, undefined)
assert.deepEqual(effets(plein, 60, 'aide'), {
  attaque: { joueur: 30, dragon: 60, energie: 2 },
  protection: plein,
  pouvoir: { joueur: 30, dragon: 40, energie: 0 },
})
assert.deepEqual(effets(plein, 60, 'echec'), { aucune: { joueur: 30, dragon: 70, energie: 2 } })
assert.equal(effets(depart(6), 10, 'aide').attaque.energie, 0)

// Compter chaque suite complète une seule fois, quel que soit le nombre de chemins gagnants.
function* suites(n) {
  if (!n) {
    yield []
    return
  }
  for (const suite of suites(n - 1)) for (const v of verdicts) yield [...suite, v]
}
function gagnable(sequence, protection) {
  const menaces = intentions[sequence.length]
  function visiter(s, i) {
    if (fin(s) || i === sequence.length) return s.dragon === 0
    return Object.entries(effets(s, menaces[i], sequence[i])).some(
      ([action, suivant]) => (protection || action !== 'protection') && visiter(suivant, i + 1),
    )
  }
  return visiter(depart(sequence.length), 0)
}
const tableau = []
for (const n of [3, 4, 5, 6]) {
  const menaces = intentions[n]
  assert.equal(
    menaces.slice(0, -1).reduce((a, b) => a + b, 0),
    depart(n).joueur,
  )
  for (const [v, action] of [
    ['direct', 'attaque'],
    ['echec', 'aucune'],
  ]) {
    let s = depart(n)
    for (let i = 0; i < n - 1; i++) {
      assert.ok(!fin(s))
      s = effets(s, menaces[i], v)[action]
    }
    assert.equal(s.dragon === 0, v === 'direct')
    assert.equal(s.joueur === 0, v === 'echec')
    assert.deepEqual(effets(s, menaces[n - 1], v), { entrainement: s })
  }
  assert.ok(!gagnable(Array(n).fill('aide'), true))
  let total = 0,
    gagnables = 0,
    protectionRequise = 0
  for (const sequence of suites(n)) {
    total++
    if (gagnable(sequence, true)) {
      gagnables++
      if (!gagnable(sequence, false)) protectionRequise++
    }
  }
  assert.equal(total, 3 ** n)
  tableau.push({ questions: n, total, gagnables, protectionRequise })
}
console.table(tableau)
console.log('Parcours de référence, alternative tactique, aides et extrêmes vérifiés.')
console.log(
  'Comptage exhaustif des suites de verdicts, entraînement compris. Aucune probabilité de réussite élève déduite.',
)
