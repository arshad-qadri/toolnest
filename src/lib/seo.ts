import type { Metadata } from 'next'

export const seoConfig = {
  siteName: process.env.NEXT_PUBLIC_SITE_NAME || 'ToolNest',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://tools.arshadqadri.site',
  parentPortfolioUrl: 'https://arshadqadri.site',
  defaultDescription: 'Free, fast online tools for images, text, calculations and everyday tasks. No registration required.',
}

export function canonicalUrl(path = '') {
  return `${seoConfig.siteUrl}${path.startsWith('/') || !path ? path : `/${path}`}`
}

export function pageMetadata(title: string, description: string, path?: string): Metadata {
  return {
    title,
    description,
    alternates: path ? { canonical: canonicalUrl(path) } : undefined,
    openGraph: { title, description, url: path ? canonicalUrl(path) : undefined, siteName: seoConfig.siteName, type: 'website', images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/twitter-image'] },
  }
}
