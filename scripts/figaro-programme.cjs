/** The Worker only needs exact activity IDs and the public menu names for review. Do not bundle course banks,
 * generators or student sheets in the room server. */
const fs = require('node:fs')
const { root, load } = require('./gattegno-loader.cjs')
const { branches } = load(root + '/src/interactive/figaro/programmes')
const { labels } = load(root + '/src/interactive/figaro/policy')
const access = { account: 'admin', domains: Object.keys(labels) }
const entries = access.domains.filter(id => id !== 'logistique-pq').flatMap(domain =>
  branches(access, domain).map(({ topic, units }) => [domain, topic, units.map(u => u.id), units.map(u => u.name)]))
const path = root + '/api/fiches/src/figaro-programme.generated.json'
const output = '[\n' + entries.map(entry => '  ' + JSON.stringify(entry)).join(',\n') + '\n]\n'
if (process.argv.includes('--check')) {
  if (fs.readFileSync(path, 'utf8') !== output) throw Error('Relancer node scripts/figaro-programme.cjs')
} else fs.writeFileSync(path, output)
console.log(entries.length + ' rubriques de quiz en salle')
