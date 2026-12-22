import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { categories, tools } from '@/data/tools'
import ToolCard from '@/components/common/ToolCard'
import { pageMetadata } from '@/lib/seo'

const categoryName = (slug: string) => categories.find((category) => category.name.toLowerCase().replaceAll(' ', '-') === slug)?.name
export function generateStaticParams() { return categories.map((category) => ({ slug: category.name.toLowerCase().replaceAll(' ', '-') })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const name = categoryName(slug); if (!name) return {}; return pageMetadata(`${name} — Free Online Tools`, `Browse free ${name.toLowerCase()} for simple, fast everyday tasks.`, `/categories/${slug}`) }
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const name = categoryName(slug); if (!name) notFound(); const category = categories.find((item) => item.name === name); const items = tools.filter((tool) => tool.category === name); return <main className="container-wide py-14 sm:py-20"><p className="eyebrow">Category</p><h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{name}</h1><p className="mt-4 max-w-2xl text-lg leading-7 text-[var(--muted)]">{category?.description} Explore free utilities designed to give you a clear result quickly.</p><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((tool) => <ToolCard key={tool.id} tool={tool} />)}</div></main> }
