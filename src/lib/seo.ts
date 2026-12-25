import type { Metadata } from 'next'

export const seoConfig = {
  siteName: process.env.NEXT_PUBLIC_SITE_NAME || 'AQ Utility Lab',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://tools.arshadqadri.site',
  parentPortfolioUrl: 'https://arshadqadri.site',
  defaultDescription: 'Free, fast online tools for images, text, calculations and everyday tasks. No registration required.',
  authorName: 'Arshad Qadri',
}

export function canonicalUrl(path = '') {
  return `${seoConfig.siteUrl}${path.startsWith('/') || !path ? path : `/${path}`}`
}

export function pageMetadata(title: string, description: string, path?: string, options: { keywords?: string[]; imagePath?: string } = {}): Metadata {
  const image = options.imagePath || '/opengraph-image'
  return {
    title,
    description,
    keywords: options.keywords,
    authors: [{ name: seoConfig.authorName, url: seoConfig.parentPortfolioUrl }],
    creator: seoConfig.authorName,
    publisher: seoConfig.siteName,
    category: 'technology',
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    alternates: path ? { canonical: canonicalUrl(path) } : undefined,
    openGraph: { title, description, url: path ? canonicalUrl(path) : undefined, siteName: seoConfig.siteName, type: 'website', images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [options.imagePath ? image : '/twitter-image'] },
  }
}
