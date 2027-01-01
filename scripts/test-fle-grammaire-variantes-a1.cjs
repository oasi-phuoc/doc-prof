const { test } = require('node:test')
const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const { variantesA1 } = load(root + '/src/fle/grammaire/contextes/variantes-a1')
const { variantes, variantesA2, variantesB1 } = load(root + '/src/fle/grammaire/contextes/variantes')
const { contextItems, contextPractice } = load(root + '/src/fle/grammaire/contextes')
const { ContextSheet } = load(root + '/src/fle/grammaire/contextes/ContextSheet')

const objectifs = require('../src/fle/grammaire/contextes/objectifs.json')
const mots = texte => texte.toLocaleLowerCase('fr').match(/\p{L}+/gu) ?? []

test('A1 · des salutations au concert, au moins dix cas par objectif', () => {
  for (let i = 1; i <= 103; i++) {
    const code = 'G' + String(i).padStart(3, '0')
    assert.ok(variantesA1[code]?.length >= 8, code)
  }
})

test('A2 · des achats au planning de travail, dix cas par objectif', () => {
  for (const {id} of objectifs.filter(o => o.bank.startsWith('GR-A2-')))
    assert.equal(variantesA2[id]?.length,8,id)
})

test('B1 · de la fête de l’école aux décisions de quartier, dix cas par objectif', () => {
  for (const {id} of objectifs.filter(o => o.bank.startsWith('b1-')))
    assert.equal(variantesB1[id]?.length,8,id)
})

test('Les séries à partir des jours gardent les exemples A et B puis leurs huit variantes', () => {
  for (const {id: context, unit, first, second} of objectifs.filter(o => o.id >= 'G019' && variantes[o.id])) {
    const options = {context, practiceQuantity:10}
    const cases = contextItems(options)
    assert.deepEqual(cases.map(t => t.id), ['A','B',3,4,5,6,7,8,9,10].map(s => context+'-'+s))
    assert.deepEqual(cases.slice(0,2).map(t => t.prompt), [first[0],second[1]])
    const render = correction => renderToStaticMarkup(createElement(ContextSheet,{face:{unit,options},correction}))
    const student = render(false), key = render(true)
    assert.doesNotMatch(student, /fd-key|fc-note|___|\[|\]/)
    assert.equal((key.match(/class="fc-note"/g)??[]).length,10)
    assert.equal((key.match(/class="fd-key"/g)??[]).length,10)
    for (const html of [student,key]) {
      assert.deepEqual([...html.matchAll(/data-case="([^"]+)"/g)].map(m=>m[1]), cases.map(t=>t.id))
    }
  }
})

test('Les cadrans restent liés aux questions après un changement d’ordre et disparaissent si la consigne est modifiée', () => {
  const context = 'G023', unit = 'heureInvitation'
  const {pool} = contextPractice(context)
  const practice = {key:pool.key, ids:[5,3,2,4]}
  const render = correction => renderToStaticMarkup(createElement(ContextSheet, {face:{unit,options:{context,practice}},correction}))
  const clocks = html => [...html.matchAll(/<img [^>]*src="([^"]+)"/g)].map(m=>m[1])
  const expected = ['5h10','2h30','8h15','9h45'].map(h => '/lib/images/grammaire/fle/supports/horloge-'+h+'.webp')
  for (const path of expected) assert.ok(existsSync(root+'/public'+path),path)
  assert.deepEqual(clocks(render(false)),expected)
  assert.deepEqual(clocks(render(true)),expected)
  practice.edits = {3:{values:['Il est midi. Donnez l’heure du repas.', 'On mange à midi.', 'Le repas', 'Employer à.']}}
  assert.deepEqual(clocks(render(false)),expected.filter((_,i)=>i!==1))
  assert.match(render(true),/On mange à midi\./)
})

test('Les mois, les saisons et les refus emploient les formes travaillées', () => {
  for (const [titre, , corrigé] of variantesA1.G021) {
    assert.match(corrigé, /\ben (?:quel mois|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/iu, titre)
  }
  for (const [titre, , corrigé] of variantesA1.G022) {
    assert.match(corrigé, /\b(?:au printemps|en (?:été|automne|hiver))/iu, titre)
    assert.doesNotMatch(corrigé, /\b(?:en printemps|au (?:été|automne|hiver))/iu, titre)
  }
  for (const [titre, , corrigé] of variantesA1.G025) {
    assert.match(corrigé, /\b(?:ne |n’)\p{L}+ pas\b/iu, titre)
  }
})

test('Les variantes restent courtes, corrigées et distinctes sans les nombres ni les noms propres', () => {
  const titres = new Set()
  const normaliser = texte => mots(texte.replace(/\p{Lu}\p{Ll}+/gu, '#')).join(' ')
  const consignes = new Set(objectifs.flatMap(o => [normaliser(o.first[0]), normaliser(o.second[1])]))
  for (const [code, cas] of Object.entries(variantes)) {
    assert.ok(objectifs.some(o => o.id === code && o.bank.startsWith(variantesA1[code] ? 'GR-A1-' : variantesA2[code] ? 'GR-A2-' : 'b1-')), code)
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

// Chaque étiquette doit rester entière, y compris sa ponctuation. Plusieurs
// ordres sont possibles et certaines tâches contiennent un intrus à écarter.
function reconstituer(texte, etiquettes) {
  if (!texte) return true
  return etiquettes.some((groupe, i) =>
    (texte === groupe || texte.startsWith(groupe+' ')) &&
    reconstituer(texte.slice(groupe.length).trimStart(), etiquettes.filter((_, j) => i !== j)))
}

test('Les étiquettes entières permettent de reconstituer le corrigé avec sa ponctuation', () => {
  const exemples=objectifs.filter(o=>o.format==='T06').map(o=>[o.id,...o.first])
  for (const [titre, consigne, corrige] of [...exemples,...Object.values(variantes).flat()]) {
    const etiquettes = Array.from(consigne.matchAll(/\[([^\]]+)\]/gu), x => x[1].toLocaleLowerCase('fr'))
    assert.equal(etiquettes.length, consigne.split('[').length - 1, titre)
    assert.equal(etiquettes.length, consigne.split(']').length - 1, titre)
    if (!etiquettes.length) continue
    for (const groupe of etiquettes) assert.match(groupe, /\p{L}/u, titre)
    // Une barre oblique sépare les groupes demandés dans les exercices de tri.
    const modele = corrige.toLocaleLowerCase('fr').replaceAll(' / ', ' ')
    assert.ok(reconstituer(modele, etiquettes), titre+' • '+corrige)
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

test('Avant une visite ou une consigne, les réponses respectent le sujet et la négation', () => {
  for (const [, , réponse] of variantesA1.G034) {
    assert.match(réponse, /\b(?:viens|vient|venons|venez|viennent)\b/iu)
    assert.doesNotMatch(réponse, /\b(?:(?:je|tu) vient|elle viens|nous venez|vous venons)\b/iu)
  }
  for (const [, , réponse] of variantesA1.G035)
    assert.match(réponse, /\b(?:prends|prend|prenons|prenez|prennent)(?: chacun)? rendez-vous/iu)
  for (const [, , réponse] of variantesA1.G038)
    assert.match(réponse, /\bil (?:faut|ne faut pas)\b/iu)
  for (const [, , réponse] of variantesA1.G042) {
    assert.match(réponse, /est-ce qu(?:e |’)/iu)
    assert.doesNotMatch(réponse, /est-ce que (?:il|elle)\b/iu)
  }
})

test('Pronoms de la toilette, équipement du bureau et accueil au futur proche', () => {
  for (const [, , réponse] of variantesA1.G049)
    assert.doesNotMatch(réponse, /\b(?:me|te|se) (?:essui|habill)|[mts]’(?:peign|lav)/iu)
  for (const [, , réponse] of variantesA1.G052)
    assert.doesNotMatch(réponse, /(?:de (?:le |les |un|une|l )|du souris)\b/iu)
  for (const [, , réponse] of variantesA1.G055) {
    assert.match(réponse, /\b(?:vais|va|allons|allez|vont)\b/iu)
    assert.doesNotMatch(réponse, /\b(?:vais|va|allons|allez|vont) (?:participent|visitez|commencent)\b/iu)
  }
})

test('Au comptoir et au cabinet, les corrigés conservent les articles et les pronoms attendus', () => {
  for (const [, , réponse] of variantesA1.G065)
    assert.doesNotMatch(réponse, /à le(?:s)? |au (?:tomate|salade)|à la (?:œuf|ail|fromage)/iu)
  for (const [, , réponse] of variantesA1.G067.slice(2)) {
    assert.match(réponse, /\ben /iu)
    assert.doesNotMatch(réponse, /(?:veux|prenez|prends|ai) en /iu)
  }
  for (const [, , réponse] of variantesA1.G071)
    assert.doesNotMatch(réponse, /\b(?:nezs|un yeux|deux œils?)\b/iu)
  for (const [, , réponse] of variantesA1.G072)
    assert.doesNotMatch(réponse, /à le(?:s)? |à la (?:oreille|épaule|genou)|au cheville/iu)
  for (const [, , réponse] of variantesA1.G075)
    assert.match(réponse, /\bchez /iu)
})

test('Après une chute ou en voyage, les accords suivent la personne et le nom', () => {
  for (const [, , réponse] of variantesA1.G081) {
    assert.match(réponse, /(?:suis|est|sont) tombée?s?(?!\p{L})/iu)
    assert.doesNotMatch(réponse, /\b(?:ai|a|ont) tombé|elles sont tombés\b/iu)
  }
  for (const cas of [variantesA1.G079,variantesA1.G086,variantesA1.G087,variantesA1.G088,variantesA1.G089])
    for (const [, , réponse] of cas)
      assert.doesNotMatch(réponse, /\b(?:quel (?:sortie|voie|voiture|boîte)|quelle (?:parking|billet|train|sirop)|quels (?:zones|routes|villes)|quelles (?:tunnels|comprimés|tarifs))\b/iu)
})

test('Voyages et loisirs au niveau A1, destinations, activités et démonstratifs', () => {
  for (const [, , réponse] of variantesA1.G090)
    assert.doesNotMatch(réponse, /(?:en (?:Canada|Maroc|Japon|États-Unis)|au (?:Madrid|Rabat|Montréal)|à (?:Portugal|Belgique))/iu)
  for (const [, , réponse] of variantesA1.G098)
    assert.doesNotMatch(réponse, /de le (?:vélo|tennis|judo)|du (?:natation|escalade)|de la (?:escalade|athlétisme)/iu)
  for (const cas of [variantesA1.G100,variantesA1.G101,variantesA1.G102,variantesA1.G103])
    for (const [, , réponse] of cas)
      assert.doesNotMatch(réponse, /\b(?:ce (?:atelier|artiste|exposition)|cet (?:cinéma|concert|entrée)|cette (?:atelier|événement)|ces artiste\b)/iu)
})

test('A2 · accord des couleurs et du mot nouveau, place de la négation au futur proche', () => {
  for (const [, , réponse] of variantesA2.G105)
    assert.doesNotMatch(réponse, /(?:oranges|marrons|marronne|lampes vert\b)/iu)
  for (const [, , réponse] of variantesA2.G108)
    assert.doesNotMatch(réponse, /nouveau (?:ordinateur|écran|horaire)|nouvel (?:câble|chargeur|facture)/iu)
  for (const [, , réponse] of variantesA2.G116) {
    assert.match(réponse, /(?:n’all(?:ons|ez)|ne va(?:is|s)?|ne vont) pas /iu)
    assert.doesNotMatch(réponse, /(?:va|allons|allez) ne pas /iu)
  }
})

test('A2 · auxiliaires, participe passé et pronom de lieu dans les démarches et sorties', () => {
  const titre=contextItems({context:'G118',practiceQuantity:10})
  for (const {answer,id} of titre)
    assert.doesNotMatch(answer, /(?:ai|as|a|avons|avez|ont) (?:recevu|reçois|faits|prend|prendre|envoyer)/iu,id)
  assert.match(titre[0].answer,/j’ai reçu.*j’ai fait.*j’ai pris.*j’ai envoyé/iu)
  const lecture=contextItems({context:'G126'})[0]
  assert.match(lecture.answer,/nous y avons .*nous allons y /iu)
  assert.doesNotMatch(lecture.answer,/bibliothèque/iu)
  for (const cas of [variantesA2.G121,variantesA2.G122])
    for (const [, , réponse] of cas)
      assert.doesNotMatch(réponse, /\b(?:ai|as|a|avons|avez|ont) (?:arrivé|reparti|resté|revenu)/iu)
  for (const [, , réponse] of variantesA2.G126.slice(2))
    assert.match(réponse, /(?:vais|va|allez|allons)(?: pas)? y /iu)
})

test('A2 · les quatre pronoms en poterie et leur place devant l’infinitif en peinture', () => {
  const options={context:'G138'}
  const argile=contextItems(options)[1]
  const face={options,unit:'poterieA2'}
  const html=renderToStaticMarkup(createElement(ContextSheet,{face,correction:false}))
  assert.equal((html.match(/class="fle-blank"/gu)??[]).length,4)
  assert.doesNotMatch(html,/…|___|Je l’utilise/)
  const mots=argile.answer.split('. ').map(s=>s.match(/^Je (le |la |l’|les )/u)?.[1].trim())
  assert.deepEqual(mots,['le','la','l’','les'])
  const [photo,materiel]=contextItems({context:'G139'})
  assert.match(photo.answer,/vais la prendre .*vais l’accrocher/u)
  assert.match(materiel.answer,/dois les ranger.*ne peux pas la laver/u)
})

test('A2 · pronoms et conditions pour les dons et les loisirs', () => {
  for (const cas of [variantesA2.G130,variantesA2.G131])
    for (const [, , réponse] of cas)
      assert.doesNotMatch(réponse, /\bque (?:elle|il|intéresse)|\bqui (?:tu|je|nous) /iu)
  for (const cas of [variantesA2.G140,variantesA2.G141])
    for (const [, , réponse] of cas)
      assert.doesNotMatch(réponse, /\bleurs (?:donne|envoie|montre)|\b(?:leur|lui) vais /iu)
  for (const cas of [variantesA2.G142,variantesA2.G143])
    for (const [, , réponse] of cas)
      assert.doesNotMatch(réponse, /\bsi il |\bs’il (?:pleuvra|fera)|\bsi le (?:bateau|sentier) (?:arrivera|sera|partira)/iu)
})

test('A2 · les rappels du cabinet et les demandes de déplacement gardent la bonne personne', () => {
  const accueil=contextItems({context:'G144',practiceQuantity:10})
  for(const {id,answer,prompt} of accueil) {
    if(id==='G144-3') {
      // Pour la tâche de repérage, on relève seulement les deux formes.
      assert.match(prompt,/vous veniez .*vous apportiez/iu)
      assert.match(answer,/veniez .*apportiez/iu)
    } else assert.match(answer,/il faut que vous (?:veniez|preniez|apportiez)/iu,id)
  }
  const dentiste=contextItems({context:'G145',practiceQuantity:10})
  for(const {id,answer} of dentiste)
    assert.match(answer,/je (?:vienne|prenne|signe|sois|présente)/iu,id)
  const bureau=contextItems({context:'G156',practiceQuantity:10})
  for(const n of [0,4,6,8])
    assert.match(bureau[n].answer,/demande à (?:changer|déplacer|s’installer|utiliser)/iu,bureau[n].id)
})

test('A2 · obligation, comparaison et prépositions avant un infinitif', () => {
  for (const cas of [variantesA2.G144,variantesA2.G145])
    for (const [, , réponse] of cas)
      assert.doesNotMatch(réponse, /il faut que (?:je suis|nous sommes|vous (?:êtes|avez)|tu (?:es|as))/iu)
  for (const [, , réponse] of variantesA2.G153)
    assert.doesNotMatch(réponse, /plus meilleur|une mieux |(?:chauffe|ferment|éclairent) meilleur/iu)
  for (const cas of [variantesA2.G155,variantesA2.G156])
    for (const [, , réponse] of cas)
      assert.doesNotMatch(réponse, /(?:décide|essaie|accepte|propose) à \p{L}+er\b|apprends de \p{L}+er\b/iu)
})

test('A2 · quantités, place de la négation et actions successives en formation et au travail', () => {
  const cours=contextItems({context:'G159',practiceQuantity:10})
  for(const n of [0,7,9])
    assert.match(cours[n].answer,/(?:vais|va) en (?:choisir|ouvrir|laisser) (?:un|deux|trois)\b/iu,cours[n].id)
  const rdv=contextItems({context:'G169'})
  for(const {id,answer} of rdv)
    assert.match(answer,/ne peux pas .*[.] En revanche, je suis libre /iu,id)
  for (const cas of [variantesA2.G157,variantesA2.G159])
    for (const [, , réponse] of cas.slice(2))
      assert.match(réponse, /\ben /iu)
  for (const [, , réponse] of variantesA2.G161.slice(2))
    assert.match(réponse, /\bn’(?:ai|a|avons) (?:pas|plus|jamais) /iu)
  for (const [, , réponse] of variantesA2.G166.slice(2))
    assert.doesNotMatch(réponse, /après avoir (?:coudre|choisir|découper|mesurer)\b/iu)
})

test('B1 · accords, relatifs et doubles pronoms au musée et au guichet', () => {
  const [train] = contextItems({context:'G175'})
  const horaires = texte => [...texte.matchAll(/\b(\d+) h(?: (\d+))?/gu)].map(([,h,m])=>60*Number(h)+Number(m??0))
  const [premier,ouverture,second] = horaires(train.prompt)
  assert.ok(premier < ouverture && ouverture < second,train.prompt)
  assert.deepEqual(horaires(train.answer),[premier,second])
  const [visite] = contextItems({context:'G176'})
  assert.match(visite.answer,/dont .*visite libre.*11 h/iu)
  const [réparation] = contextItems({context:'G179'})
  assert.match(réparation.answer,/le rend à la cliente.*lui rend le téléphone.*le lui rend/iu)
  for (const [, , réponse] of variantesB1.G173.slice(2))
    assert.doesNotMatch(réponse, /(?:sont|est) (?:passée?s?|sortie?s?) (?:leur|son|les) /iu)
  for (const [, , réponse] of variantesB1.G176.slice(2))
    assert.doesNotMatch(réponse, /dont (?:sa|son|ses) /iu)
  for (const [, , réponse] of variantesB1.G179.slice(2)) {
    assert.match(réponse, /\b(?:le|la|les) (?:lui|leur) /iu)
    assert.doesNotMatch(réponse, /\b(?:lui|leur) (?:le|la|les) /iu)
  }
})

test('B1 · le gérondif, les actions achevées et les concessions respectent la construction attendue', () => {
  const [loyers] = contextItems({context:'G181'})
  const francs = texte => [...texte.matchAll(/(\d+) francs/gu)].map(([,n])=>Number(n))
  const [chambre,charges,studio] = francs(loyers.prompt)
  assert.deepEqual(francs(loyers.answer),[chambre+charges,studio])
  const repas = contextItems({context:'G186',practiceQuantity:10})[9]
  const [plat,boisson,menu,budget] = francs(repas.prompt)
  assert.deepEqual(francs(repas.answer),[plat+boisson,menu])
  assert.ok(menu<=budget && plat+boisson>budget,repas.prompt)
  const [plantation] = contextItems({context:'G190'})
  assert.match(plantation.answer,/aient planté douze arbres.*reste six à planter mercredi/iu)
  for (const [, , réponse] of variantesB1.G184.slice(5))
    assert.match(réponse, /\ben (?:se )?\p{L}+ant\b/iu)
  for (const [, , réponse] of variantesB1.G190.slice(2))
    assert.match(réponse, /\b(?:ait|ayez|aient|soit|soyez|soient) /iu)
  for (const [, , réponse] of variantesB1.G191.slice(2))
    assert.match(réponse, /même s(?:i |’il)/iu)
})

test('Toutes les banques A1, A2 et B1 ont dix questions indépendantes et le tirage initial reste stable', () => {
  assert.equal(Object.keys(variantes).length,191)
  const nombres = Object.values(variantes).map(cas => cas.length + 2)
  assert.equal(nombres.reduce((s,n) => s+n,0),1910)
  const corrigés = new Set()
  for (const {id} of objectifs) {
    const {pool} = contextPractice(id,10)
    assert.equal(pool.questions.length,10,id)
    assert.deepEqual(contextPractice(id).pool.defaults,[0,1],id)
    for (const [, réponse] of pool.values) {
      const texte = mots(réponse).join(' ')
      assert.ok(!corrigés.has(texte), id+' • '+réponse)
      corrigés.add(texte)
    }
  }
})
