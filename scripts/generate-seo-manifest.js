const fs = require('fs')
const path = require('path')

const pagesDir = path.join(__dirname, '..', 'src', 'pages')
const manifestPath = path.join(__dirname, '..', 'src', 'seo', 'seo-manifest.json')

// Map variant routes to canonical ones to avoid duplicates (keep in sync with normalize-seo-manifest)
const canonicalMap = {
  '/contact': '/contact-us',
  '/custome-software-development': '/custom-software-development',
  '/business-automation-&-cloud': '/business-automation-cloud',
  '/digital-marketing-seo': '/digital-marketing',
  '/web-development-services': '/service',
  '/terms': '/terms-and-conditions',
  '/not-found': '/404'
}

function kebab(name) {
  // Convert PascalCase or camelCase to kebab-case, fallback to lowercased name
  return (
    name
      // insert hyphen between lower->upper
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      // replace spaces/underscores
      .replace(/[_\s]+/g, '-')
      .toLowerCase()
  )
}

function extractFromSEOProps(content) {
  const propsMatch = content.match(/<SEO\b([^>]*)\/?>/i)
  if (!propsMatch) return null
  const props = propsMatch[1]
  const pick = (key) => {
    // try double-quoted then single-quoted
    let m = props.match(new RegExp(key + '\\s*=\\s*"([^\"]+)"'))
    if (m) return m[1]
    m = props.match(new RegExp(key + "\\s*=\\s*'([^']+)'") )
    return m ? m[1] : ''
  }
  return {
    title: pick('title') || '',
    description: pick('description') || '',
    keywords: pick('keywords') || '',
    image: pick('image') || '',
    canonical: pick('canonical') || ''
  }
}

function extractFromHelmet(content) {
  const block = content.match(/<Helmet>[\s\S]*?<\/Helmet>/i)
  if (!block) return null
  const html = block[0]
  const title = (html.match(/<title[^>]*>([^<]+)<\/title>/i) || [])[1] || ''
  const desc = (html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["'][^>]*>/i) || [])[1] || ''
  const keywords = (html.match(/<meta[^>]*name=["']keywords["'][^>]*content=["']([^"']+)["'][^>]*>/i) || [])[1] || ''
  const image = (html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["'][^>]*>/i) || [])[1] || ''
  return { title, description: desc, keywords, image, canonical: '' }
}

function extractH1FromContent(content) {
  const m = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
  if (!m) return ''
  return m[1].replace(/<[^>]+>/g, '').trim()
}

function routeForFile(filename) {
  const name = path.basename(filename, path.extname(filename))
  if (/^Home$/i.test(name)) return '/'
  if (/^Index$/i.test(name)) return '/'
  // category or dynamic pages we'll skip if they contain params
  // simple mapping: file -> /kebab-name
  return '/' + kebab(name)
}

function main() {
  let manifest = {}
  if (fs.existsSync(manifestPath)) {
    try {
      manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    } catch (err) {
      console.error('Failed to parse existing manifest:', err.message)
      return process.exit(1)
    }
  }

  const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.js'))
  const added = []

  files.forEach((file) => {
    const full = path.join(pagesDir, file)
    const content = fs.readFileSync(full, 'utf8')

    const route = routeForFile(file)
    // map to a canonical route if available to prevent adding duplicates
    const preferred = canonicalMap[route] || route
    // Try extracting from <SEO ... /> props first (we do it early so we can merge into existing entries)
    let data = extractFromSEOProps(content)
    if (!data || (!data.title && !data.description && !data.keywords)) {
      data = extractFromHelmet(content)
    }

    // If a manifest entry already exists for the preferred key, merge missing fields rather than skipping entirely.
    if (manifest[preferred]) {
      const existing = manifest[preferred]
      let merged = false
      const maybeSet = (k, v) => {
        if ((!existing[k] || existing[k] === '') && v) {
          existing[k] = v
          merged = true
        }
      }

      const possibleH1 = extractH1FromContent(content)
      maybeSet('title', data && data.title)
      maybeSet('description', data && data.description)
      maybeSet('keywords', data && data.keywords)
      maybeSet('image', data && data.image)
      maybeSet('canonical', data && data.canonical)
      maybeSet('h1', possibleH1)

      if (merged) {
        added.push(preferred)
      }
      return
    }

    if (data && (data.title || data.description || data.keywords)) {
      manifest[preferred] = {
        title: data.title || '',
        description: data.description || '',
        keywords: data.keywords || '',
        canonical: data.canonical || `https://100eyestechnologies.com${preferred}`,
        image: data.image || `https://100eyestechnologies.com/img/logo.webp`,
        h1: extractH1FromContent(content) || '',
        noIndex: false,
        internalLinks: []
      }
      added.push(preferred)
    }
  })

  if (added.length === 0) {
    console.log('No new entries found to add to manifest.')
    return
  }

  // write sorted manifest (stable order)
  const out = {}
  Object.keys(manifest)
    .sort()
    .forEach((k) => (out[k] = manifest[k]))

  fs.writeFileSync(manifestPath, JSON.stringify(out, null, 2), 'utf8')
  console.log('Added', added.length, 'entries to manifest:')
  added.forEach((r) => console.log(' -', r))
}

main()
