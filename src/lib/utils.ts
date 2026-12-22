export const formatBytes = (bytes: number) => {
  if (!bytes) return '0 Bytes'
  const units = ['Bytes', 'KB', 'MB', 'GB']
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  return `${(bytes / 1024 ** index).toFixed(index ? 2 : 0)} ${units[index]}`
}

export const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ')
import { seoConfig } from './seo'
export { seoConfig }
export const siteUrl = seoConfig.siteUrl
export const siteName = seoConfig.siteName
export const formatINR = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number.isFinite(value) ? value : 0)

export function getWordStats(text: string) {
  const trimmed = text.trim()
  return {
    words: trimmed ? trimmed.split(/\s+/).length : 0,
    characters: text.length,
    withoutSpaces: text.replace(/\s/g, '').length,
    sentences: trimmed ? (trimmed.match(/[.!?]+(?=\s|$)/g) || []).length || (trimmed ? 1 : 0) : 0,
    paragraphs: trimmed ? trimmed.split(/\n\s*\n/).filter(Boolean).length : 0,
    readingTime: Math.max(0, Math.ceil((trimmed ? trimmed.split(/\s+/).length : 0) / 200)),
  }
}

export function calculateAge(birth: Date, end: Date) {
  if (birth > end) throw new Error('Birth date cannot be in the future.')
  let years = end.getFullYear() - birth.getFullYear()
  let months = end.getMonth() - birth.getMonth()
  let days = end.getDate() - birth.getDate()
  if (days < 0) { months -= 1; const previousMonth = new Date(end.getFullYear(), end.getMonth(), 0).getDate(); days += previousMonth }
  if (months < 0) { years -= 1; months += 12 }
  const msPerDay = 86_400_000
  const totalDays = Math.floor((Date.UTC(end.getFullYear(), end.getMonth(), end.getDate()) - Date.UTC(birth.getFullYear(), birth.getMonth(), birth.getDate())) / msPerDay)
  return { years, months, days, totalDays }
}

export function percentageResults(x: number, y: number) {
  return { of: (x / 100) * y, isOf: y === 0 ? null : (x / y) * 100, increase: y === 0 ? null : ((x - y) / y) * 100, decrease: y === 0 ? null : ((y - x) / y) * 100, difference: x + y === 0 ? null : Math.abs(x - y) / ((x + y) / 2) * 100 }
}
