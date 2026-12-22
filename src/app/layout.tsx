import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter } from 'next/font/google'
import './globals.css'
import { seoConfig } from '@/lib/seo'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL(seoConfig.siteUrl),
  title: { default: `${seoConfig.siteName} — Free Online Tools`, template: `%s | ${seoConfig.siteName}` },
  description: 'Free, fast online tools for images, text, calculations and more. No registration required.',
  applicationName: seoConfig.siteName,
  alternates: { canonical: './' },
  openGraph: { type: 'website', siteName: seoConfig.siteName, title: `${seoConfig.siteName} — Free Online Tools`, description: 'Free, fast online tools for everyday tasks.', images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title: `${seoConfig.siteName} — Free Online Tools`, description: 'Free, fast online tools for everyday tasks.', images: ['/twitter-image'] },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const ga = process.env.NEXT_PUBLIC_GA_ID
  return <html lang="en" suppressHydrationWarning><body className={`${inter.variable} min-h-screen antialiased`}><Header />{children}<Footer />
    {ga ? <><Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" /><Script id="ga-script" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${ga}',{anonymize_ip:true});`}</Script></> : null}
  </body></html>
}
