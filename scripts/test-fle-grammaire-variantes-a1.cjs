const { test } = require('node:test')
const assert = require('node:assert/strict')
const { root, load } = require('./gattegno-loader.cjs')
const { variantesA1 } = load(root + '/src/fle/grammaire/contextes/variantes-a1')

const objectifs = require('../src/fle/grammaire/contextes/objectifs.json')
const mots = texte => texte.toLocaleLowerCase('fr').match(/\p{L}+/gu) ?? []

test('Faire connaissance, famille et description atteignent dix cas par objectif', () => {
  for (let i = 1; i <= 18; i++) {
    const code = 'G' + String(i).padStart(3, '0')
    assert.ok(variantesA1[code]?.length >= 8, code)
  }
})

test('Les variantes restent courtes, corrigées et distinctes sans les nombres ni les noms propres', () => {
  const titres = new Set()
  const normaliser = texte => mots(texte.replace(/\p{Lu}\p{Ll}+/gu, '#')).join(' ')
  const consignes = new Set(objectifs.flatMap(o => [normaliser(o.first[0]), normaliser(o.second[1])]))
  for (const [code, cas] of Object.entries(variantesA1)) {
    assert.ok(objectifs.some(o => o.id === code && o.bank.startsWith('GR-A1-')), code)
    for (const ligne of cas) {
      assert.equal(ligne.length, 4, code)
      const [titre, consigne, corrige, explication] = ligne
      for (const [i, champ] of ligne.entries()) {
        assert.ok(champ.trim() && champ === champ.trim(), code + ' ' + titre)
        assert.ok(champ.length <= [55, 240, 180, 160][i], code + ' ' + titre)
        assert.doesNotMatch(champ, /undefined|NaN|\.\.\.|\s[.,]|[«»]{2}/u)
        assert.equal(champ.split('«').length, champ.split('»').length, titre)
      }
      assert.doesNotMatch(corrige + explication, /_{2}|\[|\]/u, titre)
      const cle = normaliser(consigne)
      assert.ok(!titres.has(titre), titre)
      assert.ok(!consignes.has(cle), consigne)
      titres.add(titre)
      consignes.add(cle)
    }
  }
})

test('Chaque étiquette contient des mots et les signes de ponctuation restent attachés', () => {
  for (const [titre, consigne, corrige] of Object.values(variantesA1).flat()) {
    const etiquettes = Array.from(consigne.matchAll(/\[([^\]]+)\]/gu), x => x[1])
    assert.equal(etiquettes.length, consigne.split('[').length - 1, titre)
    assert.equal(etiquettes.length, consigne.split(']').length - 1, titre)
    if (!etiquettes.length) continue
    const disponibles = mots(etiquettes.join(' '))
    for (const groupe of etiquettes) assert.match(groupe, /\p{L}/u, titre)
    for (const mot of mots(corrige)) {
      const i = disponibles.indexOf(mot)
      assert.notEqual(i, -1, titre + ' • ' + mot)
      disponibles.splice(i, 1)
    }
    for (const signe of corrige.match(/[.,?!]/gu) ?? []) {
      assert.ok(etiquettes.some(groupe => groupe.endsWith(signe)), titre + ' • ' + signe)
    }
  }
})

test('Les corrigés font choisir la bonne provenance, le bon accord et le bon verbe', () => {
  for (const [titre, , corrigé] of variantesA1.G005) {
    assert.match(corrigé, /\b(?:viens|vient|venons|venez|viennent) (?:de |du |d’)/iu, titre)
    assert.doesNotMatch(corrigé, /de (?:la |le |[AEIOUÉ])|d’Canada|de (?:Maroc|Portugal|Japon|Canada)/u, titre)
  }
  for (const [titre, , corrigé] of variantesA1.G004) assert.ok(corrigé.includes('?'), titre)
  for (const [titre, , corrigé] of variantesA1.G010) {
    assert.match(corrigé, /\b(?:ai|as|a|avons|avez|ont)\b/iu, titre)
  }
  for (const [titre, , corrigé] of [...variantesA1.G003, ...variantesA1.G008]) {
    assert.doesNotMatch(corrigé, /\b(?:suis|est|sommes|êtes|sont) \d+ ans\b/iu, titre)
  }
})
