import type { Metadata } from 'next'
import HomeClient from '@/components/home/HomeClient'
import { pageMetadata } from '@/lib/seo'
export const metadata: Metadata = pageMetadata('Free Online Tools for Everyday Tasks', 'Use free, fast online tools for images, text, calculations and more. No registration required.', '/')
export default function HomePage() { return <HomeClient /> }
