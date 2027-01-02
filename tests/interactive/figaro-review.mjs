// Réexécuter les vérifications sans déploiement, avec un seul serveur par lot.
// Les fiches de test, mots de passe et salles sont tous locaux.
import { spawn } from 'node:child_process'
import { createServer } from 'vite'

const selected = process.argv.slice(2)
const suites = ['moteur','classe','bibliotheque','salle','retour']
const modes = selected.length ? selected : suites
for (const mode of modes) {
  if (!suites.includes(mode)) throw Error('Lot inconnu. Choisir parmi ' + suites.join(', '))
}

async function run(args, variables = {}) {
  console.log('\nnode ' + args.join(' '))
  const child = spawn(process.execPath, args, { stdio: 'inherit', env: { ...process.env, ...variables } })
  await new Promise((resolve, reject) => {
    child.once('error', reject)
    child.once('exit', (status, signal) => {
      if (status === 0) resolve()
      else reject(Error('Échec de ' + args.join(' ') + ' · ' + (signal ?? status)))
    })
  })
}

async function browsers(port, names, fiches = false, pilot = true) {
  const host = '127.0.0.1'
  const base = 'http://' + host + ':' + port
  const vite = await createServer({
    server: { watch: null, hmr: false, strictPort: true, host, port },
    // The saved list loads the print module lazily. Pre-bundle its dependencies
    // so the first navigation does not invalidate imports on a cold checkout.
    ...(fiches && { cacheDir:'node_modules/.vite-figaro-test', optimizeDeps: { include: ['jspdf','modern-screenshot'] } }),
    define: {
      // Vérifier le réglage par défaut, sauf pour le test du retour au jeu historique.
      ...(!pilot && { 'import.meta.env.VITE_FIGARO_PILOT': JSON.stringify('false') }),
      'import.meta.env.VITE_FICHES_API_URL': JSON.stringify(fiches ? base : ''),
      'import.meta.env.VITE_COMPETITION_API_URL': JSON.stringify(''),
    },
  })
  try {
    await vite.listen()
    for (const name of names) {
      await run(['tests/interactive/figaro' + name + '-browser.mjs'], { INTERACTIVE_TEST_URL: base })
    }
  } finally {
    await vite.close()
  }
}

for (const mode of modes) {
  if (mode === 'moteur') {
    await run(['scripts/figaro-programme.cjs', '--check'])
    await run(['scripts/figaro-fle-formats.cjs'])
    await run(['--test', '--test-concurrency=1', 'tests/interactive/figaro.test.mjs',
      'tests/interactive/figaro-sources.test.cjs', 'tests/interactive/fiches-access.test.mjs',
      ...['api','core','local','teacher-access','transcripts'].map(name=>'tests/interactive/competition-'+name+'.test.mjs')])
  }
  if (mode === 'classe') await browsers(5220, ['','-options','-listening','-skills','-math','-print','-timing'])
  if (mode === 'bibliotheque') await browsers(5221, ['-access','-library','-composition','-current','-tcf'], true)
  if (mode === 'retour') {
    await run(['tests/interactive/figaro-observation-browser.mjs'])
    await browsers(5222, ['-rollback'], true, false)
  }
  if (mode === 'salle') {
    await run(['tests/interactive/figaro-room-browser.mjs'])
    await run(['tests/interactive/competition-worker.mjs','--check'])
  }
}
