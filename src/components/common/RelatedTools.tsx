import { tools } from '@/data/tools'
import ToolCard from './ToolCard'
export default function RelatedTools({ slugs }: { slugs: string[] }) { return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{slugs.map((slug) => { const tool = tools.find((item) => item.slug === slug); return tool ? <ToolCard key={slug} tool={tool} /> : null })}</div> }
