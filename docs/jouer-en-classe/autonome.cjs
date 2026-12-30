// Construire la maquette téléchargeable à partir du seul HTML source et des deux mascottes.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')

const cible = path.join(__dirname, 'figaro', 'Maquette-EVA-PQ.html')
let contenu = fs.readFileSync(path.join(__dirname, 'maquette.html'), 'utf8')
for (const nom of ['owl', 'dragon']) {
  const source = '../../public/lib/images/interactive/' + nom + '-mascot-transparent.png'
  assert.ok(contenu.includes(source), 'Image introuvable dans le HTML : ' + nom)
  const donnees = fs.readFileSync(path.resolve(__dirname, source)).toString('base64')
  contenu = contenu.replaceAll(source, 'data:image/png;base64,' + donnees)
}
if (process.argv.includes('--verifier')) {
  assert.ok(fs.readFileSync(cible, 'utf8') === contenu, 'Maquette autonome à actualiser')
  console.log('OK · version autonome identique à la source, mascottes incluses')
} else {
  fs.writeFileSync(cible, contenu)
  console.log('Maquette autonome actualisée.')
}
