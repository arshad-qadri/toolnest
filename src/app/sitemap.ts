import type { MetadataRoute } from 'next'
import { categories, tools } from '@/data/tools'
import { siteUrl } from '@/lib/utils'
export default function sitemap(): MetadataRoute.Sitemap { const now = new Date(); return ['/', '/tools', '/about', '/contact', '/privacy-policy', '/terms', '/disclaimer', ...categories.map((category) => `/categories/${category.name.toLowerCase().replaceAll(' ', '-')}`), ...tools.map((tool) => `/tools/${tool.slug}`)].map((path) => ({ url: `${siteUrl}${path}`, lastModified: now, changeFrequency: 'monthly', priority: path === '/' ? 1 : path.startsWith('/tools/') ? .8 : .6 })) }
