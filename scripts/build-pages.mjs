// GitHub Pages derlemesi: alt dizin tabani ile derler ve SPA yonlendirmesi icin
// dist/404.html olusturur. Sayfa yenilendiginde uygulama yine acilir.
import { execSync } from 'node:child_process'
import { copyFileSync } from 'node:fs'
import { join } from 'node:path'

const env = { ...process.env, GITHUB_PAGES: '1' }
execSync('npm run build', { stdio: 'inherit', env })

const dist = join(process.cwd(), 'dist')
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))
console.log('Pages derlemesi hazir: dist/ (404.html dahil)')
