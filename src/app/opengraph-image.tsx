import { ImageResponse } from 'next/og'
import { seoConfig } from '@/lib/seo'

export const alt = 'AQ Utility Lab — Free Online Tools'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '72px', color: '#101828', background: '#f8faff', fontFamily: 'Arial' }}><div style={{ display: 'flex', alignItems: 'center', gap: '18px', color: '#3158f5', fontSize: 28, fontWeight: 700 }}><div style={{ width: 56, height: 56, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', background: 'linear-gradient(135deg, #3158f5, #7848e8)', fontSize: 32 }}>*</div>{seoConfig.siteName}</div><div style={{ marginTop: 44, fontSize: 64, lineHeight: 1.08, fontWeight: 800, maxWidth: 950 }}>Free online tools for everyday tasks</div><div style={{ marginTop: 24, fontSize: 27, color: '#667085' }}>Images, text, calculations and more. No registration required.</div></div>, size)
}
