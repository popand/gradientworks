// Runs after `vite build` and `vite build --ssr`. Writes the rendered homepage
// into dist/index.html, so the h1, <main> and copy are in the HTML the server
// sends, and writes dist/404.html, which Vercel serves with status 404.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { renderApp, renderNotFound } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const slot = '<div id="root"></div>'
if (!template.includes(slot)) throw new Error('prerender: <div id="root"></div> not found in dist/index.html')

await writeFile(path.join(dist, 'index.html'), template.replace(slot, `<div id="root">${renderApp()}</div>`))

const notFound = template
  .replace(slot, `<div id="root">${renderNotFound()}</div>`)
  .replace(/<script type="module"[^>]*><\/script>\s*/g, '')
  .replace(/<link rel="modulepreload"[^>]*>\s*/g, '')
  .replace(/<link rel="preload" as="image"[^>]*>\s*/g, '')
  .replace(/<title>[^<]*<\/title>/, '<title>Page not found · GradientWorks</title>')
  .replace(/<link rel="canonical"[^>]*>\s*/, '')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/, '')
  .replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n    <meta name="robots" content="noindex" />')
await writeFile(path.join(dist, '404.html'), notFound)

await rm(ssrDir, { recursive: true, force: true })
console.log('prerender: wrote dist/index.html and dist/404.html')
