import type { Metadata } from 'next'
import ToolsIndexClient from '@/components/tools/ToolsIndexClient'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata('All Free Online Tools', 'Browse AQ Utility Lab tools for images, text, calculations, QR codes and developer tasks.', '/tools')

export default function ToolsPage() { return <ToolsIndexClient /> }
