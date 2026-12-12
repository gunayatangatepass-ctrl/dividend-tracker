// Builds the static site for Netlify: renders templates/index.html (the Flask
// template) into dist/index.html and copies static/ alongside it. The API routes
// are served by Netlify Functions in netlify/functions/.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const out = 'dist'
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

const html = readFileSync('templates/index.html', 'utf8').replace(
  /\{\{\s*url_for\(\s*'static'\s*,\s*filename\s*=\s*'([^']+)'\s*\)\s*\}\}/g,
  '/static/$1',
)
if (html.includes('{{') || html.includes('{%')) {
  throw new Error('templates/index.html contains Jinja syntax this build script does not handle')
}
writeFileSync(`${out}/index.html`, html)
cpSync('static', `${out}/static`, { recursive: true })

console.log(`Built ${out}/index.html and ${out}/static/`)
