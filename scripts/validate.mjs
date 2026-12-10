// Icerik dogrulama calistiricisi: validate-content.mjs dosyasini esbuild ile paketleyip calistirir.
// Kullanim: npm run validate
import { build } from 'esbuild'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const entry = join(here, 'validate-content.mjs')

const result = await build({
  entryPoints: [entry],
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
  logLevel: 'error',
  loader: { '.ts': 'ts' },
})

const code = result.outputFiles[0].text
await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'))
