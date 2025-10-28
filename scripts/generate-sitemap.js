const fs = require('fs')
const path = require('path')

// NOTE: This is a simple sitemap generator. Adjust routes as your site grows.
const routes = [
  '/',
  '/about-us',
  '/service',
  '/blogs',
  '/contact-us',
  '/call-us',
  '/appointment',
  '/team',
  '/testimonial',
  '/privacy-policy',
  '/terms-and-conditions',
  '/sitemap',
  '/on-payroll',
  '/mobile-app-development',
  '/web-development-services',
  '/ecommerce',
  '/feature',
  '/custom-software-development',
  '/digital-marketing-seo',
  '/customer-relationship-management',
  '/content-management-system',
  '/business-automation-cloud'
]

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
