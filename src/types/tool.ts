import type { LucideIcon } from 'lucide-react'

export type ToolCategory = 'Image Tools' | 'Text Tools' | 'Calculators' | 'Developer Tools' | 'QR Code Tools'

export type ToolDefinition = {
  id: string
  name: string
  slug: string
  description: string
  category: ToolCategory
  icon: LucideIcon
  keywords: string[]
  popular: boolean
  seoTitle: string
  seoDescription: string
  relatedTools: string[]
}
