/** The Worker only needs exact activity IDs and the public menu names for review. Do not bundle course banks,
 * generators or student sheets in the room server. */
const fs = require('node:fs')
const { root, load } = require('./gattegno-loader.cjs')
const { branches } = load(root + '/src/interactive/figaro/programmes')
const { labels } = load(root + '/src/interactive/figaro/policy')
const access = { account: 'admin', domains: Object.keys(labels) }
const menu = access.domains.flatMap(domain => branches(access, domain)
  .map(({ topic, name, units }) => ({ domain, topic, name, units: units.map(({ id, name, year }) =>
    ({ id, name, year })) })))
const entries = menu.filter(row => row.domain !== 'logistique-pq').map(({domain, topic, units}) =>
  [domain, topic, units.map(u => u.id), units.map(u => u.name)])
for (const [file, rows] of [
  ['/api/fiches/src/figaro-programme.generated.json', entries],
  ['/src/interactive/figaro/menu.generated.json', menu],
]) {
  const output = '[\n' + rows.map(entry => '  ' + JSON.stringify(entry)).join(',\n') + '\n]\n'
  if (process.argv.includes('--check')) {
    if (!fs.existsSync(root + file) || fs.readFileSync(root + file, 'utf8') !== output) {
      throw Error(file + ' à actualiser · lancer node scripts/figaro-programme.cjs')
    }
  } else fs.writeFileSync(root + file, output)
}
console.log(menu.length + ' rubriques de menu dont ' + entries.length + ' rubriques de quiz en salle')
