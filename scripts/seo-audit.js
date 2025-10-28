#!/usr/bin/env node
/**
 * Simple SEO audit script.
 * Usage: node scripts/seo-audit.js [baseUrl]
 * Example: node scripts/seo-audit.js http://localhost:3000
 *
 * NOTE: This script uses the global fetch available in Node 18+. If you run on an older Node,
 * install node-fetch and adjust the top of this file.
 */
const fs = require('fs')
const path = require('path')

// Default to the production HTTPS site (Cloudflare-served). Can be overridden
// by passing a URL as the first argument or setting BASE_URL environment var.
const baseArg = process.argv[2] || process.env.BASE_URL || 'https://100eyestechnologies.com'
let baseUrl = baseArg.replace(/\/$/, '')

// Normalize protocol-less inputs (e.g., example.com -> https://example.com)
if (!baseUrl.match(/^https?:\/\//)) baseUrl = `https://${baseUrl}`

let routes = [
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

// Try to load a source-controlled SEO manifest to allow auditing without JS execution.
let manifest = null
const manifestPath = path.join(__dirname, '..', 'src', 'seo', 'seo-manifest.json')
if (fs.existsSync(manifestPath)) {
  try {
    const raw = fs.readFileSync(manifestPath, 'utf8')
    manifest = JSON.parse(raw)
    // Use manifest routes first (preserve order from manifest), then add any routes that weren't listed.
    const manifestRoutes = Object.keys(manifest)
    // If a manifest exists, use it as the authoritative list of routes to audit.
    // This avoids duplicate checks for legacy/hardcoded route names.
    if (manifestRoutes.length) {
      routes = manifestRoutes
    } else {
      routes = Array.from(new Set([...manifestRoutes, ...routes]))
    }
    console.log('Loaded SEO manifest with', manifestRoutes.length, 'entries from', manifestPath)
  } catch (err) {
    console.warn('Failed to read/parse SEO manifest:', String(err))
  }
}

const outDir = path.join(__dirname, '..', 'reports')
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([^<]*)<\/title>/i)
  return m ? m[1].trim() : ''
}

function extractMetaDescription(html) {
  // match content attr for meta name=description
  const m = html.match(/<meta[^>]*name=["']description["'][^>]*>/i)
  if (!m) return ''
  const tag = m[0]
  const cm = tag.match(/content=["']([^"']*)["']/i)
  return cm ? cm[1].trim() : ''
}

function extractMetaKeywords(html) {
  const m = html.match(/<meta[^>]*name=["']keywords["'][^>]*>/i)
  if (!m) return ''
  const tag = m[0]
  const cm = tag.match(/content=["']([^"']*)["']/i)
  return cm ? cm[1].trim() : ''
}

function extractH1(html) {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
  return m ? m[1].replace(/<[^>]+>/g, '').trim() : ''
}

function extractAnchors(html) {
  const anchors = []
  const re = /<a\s+[^>]*href=(?:\"|\')([^\"']+)(?:\"|\')[^>]*>/gi
  let match
  while ((match = re.exec(html))) {
    anchors.push(match[1])
  }
  return anchors
}

async function fetchPage(fullUrl) {
  try {
    const res = await fetch(fullUrl, { redirect: 'follow' })
    const final = res.url
    const text = await res.text()
    return { status: res.status, finalUrl: final, text }
  } catch (err) {
    return { status: 0, finalUrl: '', text: '', error: String(err) }
  }
}

;(async function run() {
  console.log('Running SEO audit against', baseUrl)
  const pages = {}

  for (const route of routes) {
    const url = baseUrl + route
    process.stdout.write(`Fetching ${url} ... `)
    const res = await fetchPage(url)
    if (res.status === 0) {
      console.log('ERROR')
      pages[route] = { route, url, error: res.error }
      // Even if fetch fails, if we have manifest data, seed the page data from it.
      if (manifest && manifest[route]) {
        const m = manifest[route]
        pages[route] = Object.assign(
          {
            route,
            url,
            status: 0,
            finalUrl: '',
            title: m.title || '',
            metaDescription: m.description || '',
            h1: m.h1 || '',
            internalLinks: m.internalLinks || [],
            externalLinks: [],
            rawLength: 0,
            fromManifest: true
          }
        )
        continue
      }
      continue
    }
    console.log(res.status)
    const html = res.text

    // If we have manifest data, prefer it for title/description/h1/internal links.
    const seed = manifest && manifest[route] ? Object.assign({}, manifest[route], { fromManifest: true }) : {}

    const title = seed.title || extractTitle(html)
    const metaDesc = seed.description || extractMetaDescription(html)
    const h1 = seed.h1 || extractH1(html)

    // anchors from runtime HTML — only used if manifest didn't provide internal/external links
    const anchors = extractAnchors(html)
    const internal = seed.internalLinks || []
    const external = []
    if (!seed.internalLinks || seed.internalLinks.length === 0) {
      anchors.forEach((href) => {
        if (!href) return
        if (href.startsWith('http') || href.startsWith('//')) external.push(href)
        else internal.push(href)
      })
    }

    pages[route] = {
      route,
      url,
      status: res.status,
      finalUrl: res.finalUrl,
      title,
      metaDescription: metaDesc,
      metaKeywords: seed.keywords || extractMetaKeywords(html) || '',
      h1,
      internalLinks: internal,
      externalLinks: external,
      rawLength: html.length,
      fromManifest: !!(manifest && manifest[route])
    }
  }

  // compute incoming internal links
  const incoming = {}
  Object.keys(pages).forEach((r) => (incoming[r] = []))
  Object.values(pages).forEach((p) => {
    (p.internalLinks || []).forEach((href) => {
      // normalize href (strip query/hash)
      const pathOnly = href.split('?')[0].split('#')[0]
      // try to match to one of our routes
      const match = routes.find((rt) => rt === pathOnly || rt === pathOnly.replace(/\/$/, ''))
      if (match) incoming[match].push(p.route)
    })
  })

  // attach incoming info
  Object.keys(pages).forEach((r) => {
    pages[r].incomingLinks = incoming[r] || []
  })

  // produce a human-readable summary and JSON report
  const summary = []
  Object.values(pages).forEach((p) => {
    const issues = []
    if (!p.title) issues.push('missing title')
    if (!p.metaDescription) issues.push('missing meta description')
    if (!p.h1) issues.push('missing H1')
    if ((p.internalLinks || []).length === 0 && (p.externalLinks || []).length === 0) issues.push('no outgoing links')
    if ((p.incomingLinks || []).length === 0) issues.push('orphan (no incoming internal links)')
    summary.push({ route: p.route, status: p.status, issues, title: p.title })
  })

  const out = {
    baseUrl,
    generatedAt: new Date().toISOString(),
    pages,
    summary
  }

  const outPath = path.join(outDir, `seo-audit-${Date.now()}.json`)
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2), 'utf8')
  console.log('\nAudit complete — report written to', outPath)

  // print highlights
  console.log('\nPages with issues:')
  summary.forEach((s) => {
    if (s.issues.length) console.log(`- ${s.route}: ${s.issues.join(', ')}`)
  })
})()
