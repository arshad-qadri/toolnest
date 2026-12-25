import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ToolPage from '@/components/tools/ToolPage'
import { getTool, tools } from '@/data/tools'
import { pageMetadata } from '@/lib/seo'

export function generateStaticParams() { return tools.map((tool) => ({ slug: tool.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const tool = getTool(slug); if (!tool) return {}; return pageMetadata(tool.seoTitle, tool.seoDescription, `/tools/${tool.slug}`, { keywords: tool.keywords, imagePath: `/tools/${tool.slug}/opengraph-image` }) }
export default async function ToolRoute({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; if (!getTool(slug)) notFound(); return <ToolPage slug={slug} /> }
