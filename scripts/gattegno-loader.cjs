/** Shared TypeScript loader for the Gattegno bank audits. */
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const root = path.resolve(__dirname, '..')
const cache = new Map()
function load(file) {
  file = path.resolve(file)
  if (!path.extname(file)) {
    const candidates = [file + '.ts', file + '.tsx', path.join(file, 'index.ts'), path.join(file, 'index.tsx')]
    file = candidates.find(candidate => fs.existsSync(candidate)) ?? candidates[0]
  }
  if (cache.has(file)) return cache.get(file).exports
  const module = { exports: {} }; cache.set(file, module)
  if (file.endsWith('.json')) {
    const raw = JSON.parse(fs.readFileSync(file,'utf8'))
    // Vite utilise aussi les barres obliques sur Windows.
    const editorial = /\/src\/(?:tcf\/content\/[^/]+\/(?:ce|co)\.json|grammaire\/exercises\/co-bank\.json)$/.test(file.replaceAll('\\','/'))
    module.exports = editorial ? load(path.join(root,'src/tcf/editorial-json.mjs')).normalizeEditorialBank(raw) : raw
    return module.exports
  }
  if (file.endsWith('.css')) return module.exports
  if (/\.(?:webp|svg|png|jpg)(?:\?inline)?$/.test(file)) { module.exports=file; return file }
  const globImport = /import\.meta\.glob(?:<[^>]+>)?\(\s*('[^']+'|\[[^\]]+\])\s*,\s*\{[^}]*\}\)/g
  const source = fs.readFileSync(file, 'utf8').replace(globImport, (_match, input) => {
    const globs = [...input.matchAll(/'([^']+)'/g)].map(([, pattern]) => `require(${JSON.stringify('__eager_glob__:' + pattern)})`)
    return globs.length === 1 ? globs[0] : `Object.assign({}, ${globs.join(', ')})`
  })
    .replace(/\bimport\.meta\.env\b/g, '__testViteEnv')
  const code = ts.transpileModule(source, {
    fileName: /\.tsx?$/.test(file) ? file : undefined,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  }).outputText
  const env = Object.fromEntries(Object.entries(process.env).filter(([name])=>name.startsWith('VITE_')))
  new Function('require','module','exports','__testViteEnv', code)(id => {
    if(id.startsWith('__eager_glob__:')) return Object.fromEntries(fs.globSync(id.slice(15),{cwd:path.dirname(file)}).map(name=>['./'+name.replaceAll('\\','/'),load(path.join(path.dirname(file),name))]))
    return id.startsWith('@/') ? load(path.join(root,'src',id.slice(2))) : id.startsWith('.') ? load(path.resolve(path.dirname(file),id)) : require(id)
  },module,module.exports,{...env,MODE:'test',DEV:false,PROD:false,SSR:false,BASE_URL:'/'})
  return module.exports
}
const get = name => load(path.join(root,'src/francais',name))

module.exports = { load, get, root, styles: () => [...cache.keys()].filter(file => file.endsWith(".css")) }
