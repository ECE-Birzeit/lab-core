// config/*.mts -> dist/*.mjs. Node doesn't run TypeScript from node_modules, so the config helpers
// ship as plain JavaScript. The theme ships as source: each site's Vite compiles it.
import { stripTypeScriptTypes } from 'node:module'
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const root = new URL('..', import.meta.url)
rmSync(new URL('dist', root), { recursive: true, force: true })
mkdirSync(new URL('dist', root))
for (const f of readdirSync(new URL('config', root))) {
  const js = stripTypeScriptTypes(readFileSync(new URL(`config/${f}`, root), 'utf8'))
  writeFileSync(new URL(`dist/${f.replace('.mts', '.mjs')}`, root), js.replace(/(from '\.\/[^']+)\.mts'/g, "$1.mjs'"))
}
