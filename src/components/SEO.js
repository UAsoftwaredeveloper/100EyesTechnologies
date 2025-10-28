import React from 'react'
import Helmet from './Helmet'

const DEFAULT = {
  titleBase: '100Eyes Technologies',
  description:
    '100Eyes Technologies delivers enterprise-grade software, real-time analytics, and cloud solutions that help businesses scale securely.',
  siteUrl: 'https://www.100eyestechnologies.com',
  defaultImage: '/img/logo.webp',
}

/**
 * SEO wrapper using the project's Helmet helper.
 * Props:
 * - title: page title (string)
 * - description: meta description (string)
 * - canonical: canonical URL (string)
 * - image: open graph image URL (string)
 * - children: optional extra tags
 */
export default function SEO({ title, description, canonical, image, children }) {
  const metaTitle = title ? `${title} | ${DEFAULT.titleBase}` : DEFAULT.titleBase
  const metaDescription = description || DEFAULT.description
  const url = canonical || (typeof window !== 'undefined' ? window.location.href : DEFAULT.siteUrl)

  return (
    <Helmet>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="robots" content="index,follow" />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={DEFAULT.titleBase} />
      <meta property="og:image" content={image || DEFAULT.defaultImage} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      {image && <meta name="twitter:image" content={image} />}

      {children}
    </Helmet>
  )
}
