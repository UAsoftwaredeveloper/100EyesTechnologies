const fs = require('fs')
const path = require('path')

const manifestPath = path.join(__dirname, '..', 'src', 'seo', 'seo-manifest.json')

// Map variant or file-derived routes to preferred canonical keys (router-driven)
const canonicalMap = {
  '/contact': '/contact-us',
  '/custome-software-development': '/custom-software-development',
  '/business-automation-&-cloud': '/business-automation-cloud',
  '/digital-marketing-seo': '/digital-marketing',
  '/web-development-services': '/service',
  '/terms': '/terms-and-conditions',
  '/not-found': '/404'
}

function load() {
  if (!fs.existsSync(manifestPath)) {
    console.error('Manifest not found at', manifestPath)
    process.exit(1)
  }
  return JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
}

function save(manifest) {
  const out = {}
  Object.keys(manifest)
    .sort()
    .forEach((k) => (out[k] = manifest[k]))
  fs.writeFileSync(manifestPath, JSON.stringify(out, null, 2), 'utf8')
}

function normalize() {
  const manifest = load()
  const canonical = {}

  Object.keys(manifest).forEach((key) => {
    const preferred = canonicalMap[key] || key
    if (!canonical[preferred]) {
      canonical[preferred] = manifest[key]
      // ensure canonical URL uses preferred key as path if not set
      if (!canonical[preferred].canonical) canonical[preferred].canonical = `https://100eyestechnologies.com${preferred}`
    } else {
      // Merge missing fields (prefer existing canonical)
      const src = manifest[key]
      const dst = canonical[preferred]
      Object.keys(src).forEach((f) => {
        if ((!dst[f] || dst[f] === '') && src[f]) dst[f] = src[f]
      })
      // ensure canonical points to preferred
      if (!dst.canonical) dst.canonical = `https://100eyestechnologies.com${preferred}`
    }
  })

  // Save normalized manifest
  save(canonical)
  console.log('Normalized manifest written with', Object.keys(canonical).length, 'entries')
}

normalize()
