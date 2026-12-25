import { ImageResponse } from 'next/og'
import { getTool, tools } from '@/data/tools'
import { seoConfig } from '@/lib/seo'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'AQ Utility Lab online tool'

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }))
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = getTool(slug)
  const name = tool?.name || 'Free Online Tool'
  const description = tool?.description || seoConfig.defaultDescription
  return new ImageResponse(<div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '72px', color: '#101828', background: '#f8faff', fontFamily: 'Arial' }}><div style={{ display: 'flex', alignItems: 'center', gap: '18px', color: '#3158f5', fontSize: 28, fontWeight: 700 }}><div style={{ width: 56, height: 56, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', background: 'linear-gradient(135deg, #3158f5, #7848e8)', fontSize: 32 }}>*</div>{seoConfig.siteName}</div><div style={{ marginTop: 44, fontSize: 58, lineHeight: 1.08, fontWeight: 800, maxWidth: 1020 }}>{name}</div><div style={{ marginTop: 24, fontSize: 27, color: '#667085', maxWidth: 1000 }}>{description}</div></div>, size)
}
