import { spawn } from 'node:child_process'
import { copyFile, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const directory = fileURLToPath(new URL('.', import.meta.url))
const wrangler = fileURLToPath(new URL('./node_modules/wrangler/bin/wrangler.js', import.meta.url))
const accessSecrets = ['ACCESS_ADMIN', 'ACCESS_FULL', 'ACCESS_PARTIAL', 'ACCESS_LOG']

function runWrangler(args, input) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [wrangler, ...args], {
      cwd: directory,
      stdio: [input === undefined ? 'ignore' : 'pipe', 'inherit', 'inherit'],
    })
    child.once('error', reject)
    child.once('close', code => resolve(code ?? 1))
    if (child.stdin) {
      child.stdin.on('error', error => { if (error.code !== 'EPIPE') reject(error) })
      child.stdin.end(input)
    }
  })
}

export async function applyResultsMigration(run) {
  const deploymentConfig = await readFile(new URL('./wrangler.toml', import.meta.url), 'utf8')
  const isolatedConfig = deploymentConfig
    .replace(/^\[assets\]\n(?:[^\n]+\n)*\n/m, '')
    .replace(/^migrations_dir = "migrations"$/m, 'migrations_dir = "."')
  if (!isolatedConfig.includes('migrations_dir = "."')) throw new Error('Dossier de migrations introuvable.')
  const temporary = await mkdtemp(join(tmpdir(), 'clairfle-d1-0007-'))
  try {
    await copyFile(new URL('./migrations/0007_exam_results.sql', import.meta.url), join(temporary, '0007_exam_results.sql'))
    const configPath = join(temporary, 'wrangler.toml')
    await writeFile(configPath, isolatedConfig)
    return await run(['d1', 'migrations', 'apply', 'clairfle-fiches', '--remote', '--config', configPath])
  } finally {
    await rm(temporary, { recursive: true, force: true })
  }
}

export async function deployWithBuildSecrets({ env = process.env, args = [], run = runWrangler, log = console.log } = {}) {
  // Les options Wrangler (dry-run, autre environnement, autre configuration…)
  // conservent les secrets distants. La synchronisation concerne la commande
  // sans options configurée pour le build de production de ce Worker.
  if (args.length === 0) {
    const secrets = {}
    for (const name of accessSecrets) {
      // Le code Full peut être fourni sous le même nom que dans le build client.
      const value = name === 'ACCESS_FULL' && !env.ACCESS_FULL?.trim()
        ? env.VITE_ACCESS_FULL?.trim()
        : env[name]
      if (typeof value !== 'string' || value.trim() === '') continue
      if (value !== value.trim()) {
        log(`La variable de build ${name} contient un espace en début ou fin. Corrigez sa valeur avant de déployer.`)
        return 1
      }
      secrets[name] = value
    }
    const names = Object.keys(secrets)
    if (names.length > 0) {
      log(`Configuration des secrets d’accès du Worker : ${names.join(', ')}.`)
      // Entrée standard JSON : aucune valeur dans les arguments, logs ou fichiers.
      // Le PATCH de Wrangler ne modifie que les clés fournies ; aucune clé nulle.
      const code = await run(['secret', 'bulk'], JSON.stringify(secrets))
      if (code !== 0) return code
    }
    if (env.WORKERS_CI_BRANCH === 'main') {
      try {
        const code = await applyResultsMigration(run)
        if (code !== 0) log('La migration D1 0007 a échoué. Le module Résultats attend son application.')
      } catch {
        log('La migration D1 0007 est indisponible. Le module Résultats attend son application.')
      }
    }
  }
  return run(['deploy', ...args])
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    const args = process.argv.slice(2)
    if (args.length === 1 && args[0] === '--migration-resultats') {
      process.exitCode = await applyResultsMigration(runWrangler)
    } else {
      process.exitCode = await deployWithBuildSecrets({ args })
    }
  } catch {
    console.error('Le processus de déploiement n’a pas pu être lancé.')
    process.exitCode = 1
  }
}
