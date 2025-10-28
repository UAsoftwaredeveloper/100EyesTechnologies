# SEO Integration Checklist

This checklist helps you verify the site-wide SEO improvements and run the included automated tests.

## Purpose
- Ensure every important page has a <title>, a non-empty `<meta name="description">`, and an `<h1>`.
- Provide contextual outbound links to authoritative sources.
- Add automated tests to catch regressions.

## Files added
- `src/__tests__/seoMeta.test.js` — Jest tests that render key pages and assert title + meta description presence.

## Manual verification steps
1. Install dependencies and start the dev server:

```powershell
npm install
npm start
```

2. Open pages in your browser and inspect head for each page:
   - `http://localhost:3000/about-us`
   - `http://localhost:3000/contact-us`
   - `http://localhost:3000/call-us`
   - `http://localhost:3000/team`
   - `http://localhost:3000/testimonial`
   - 404 page

3. Confirm each page has:
   - A meaningful `<title>`
   - A non-empty `<meta name="description">`
   - An `<h1>` element describing page content
   - The footer contains outbound links to MDN Web Performance and the Google SEO Starter Guide

## Run automated tests
Run tests (uses testing libraries already in `package.json`):

```powershell
npm test -- --watchAll=false
```

If all tests pass, core SEO tags are present on the sampled pages.

## Next steps (recommended)
- Standardize pages to use `src/components/SEO.js` wrapper instead of raw `<Helmet>` usage to keep meta behavior uniform.
- Add a sitemap generator script that runs at build time and outputs `public/sitemap.xml`.
- Add a small CI job (GitHub Actions) that runs the tests after PRs are opened.
- Audit `Appointment.js` and other incomplete components for runtime issues and fix them in a follow-up.

## Notes

