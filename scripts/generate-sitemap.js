const fs = require('fs')
const path = require('path')

// Generate sitemap from authoritative SEO manifest so it's always in sync with metadata
const manifestPath = path.join(__dirname, '..', 'src', 'seo', 'seo-manifest.json')
let routes = []
if (fs.existsSync(manifestPath)) {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    routes = Object.keys(manifest).filter((k) => typeof k === 'string' && k.startsWith('/'))
  } catch (e) {
    console.error('Failed to read SEO manifest:', e.message)
  }
}

// Production base URL (Cloudflare / HTTPS). Update if your canonical domain changes.
const baseUrl = 'https://100eyestechnologies.com'
const publicDir = path.join(__dirname, '..', 'public')
const outPath = path.join(publicDir, 'sitemap.xml')

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true })
}

const now = new Date().toISOString()

const items = routes.map((r) => `  <url>\n    <loc>${baseUrl}${r}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>`).join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>`

fs.writeFileSync(outPath, xml, 'utf8')
console.log('Sitemap written to', outPath)
