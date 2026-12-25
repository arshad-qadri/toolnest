'use client'

import { useMemo, useState } from 'react'
import { Copy, Fuel, RefreshCw, WandSparkles } from 'lucide-react'
import { formatINR } from '@/lib/utils'
import { trackEvent } from '@/lib/analytics'

const field = 'field'
const number = (value: string) => Number(value) || 0

function Panel({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return <section className="surface rounded-3xl p-5 shadow-soft sm:p-8"><div className="mb-7"><h2 className="text-xl font-bold">{title}</h2><p className="mt-2 text-sm text-[var(--muted)]">{subtitle}</p></div>{children}</section>
}

function Actions({ onCopy, onReset, disabled = false }: { onCopy?: () => void; onReset: () => void; disabled?: boolean }) {
  return <div className="mt-5 flex flex-wrap gap-3">{onCopy && <button className="btn-primary" onClick={onCopy} disabled={disabled}><Copy size={16} /> Copy result</button>}<button className="btn-secondary" onClick={onReset}><RefreshCw size={16} /> Clear</button></div>
}

function Output({ value, label = 'Result' }: { value: string; label?: string }) {
  return <label className="mt-5 block text-sm font-medium">{label}<textarea className={`${field} mt-2 min-h-[130px] resize-y bg-[#f8faff] font-mono text-sm dark:bg-[#10182b]`} readOnly value={value} /></label>
}

export function BMICalculator() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const bmi = number(weight) / (number(height) / 100) ** 2
  const valid = Number.isFinite(bmi) && bmi > 0
  const category = !valid ? '—' : bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy range' : bmi < 30 ? 'Overweight' : 'Obesity range'
  return <Panel title="Calculate your BMI" subtitle="Estimate body mass index from your height and weight. This is a general screening tool, not medical advice."><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Height (cm)<input className={`${field} mt-2`} type="number" min="1" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="170" /></label><label className="text-sm font-medium">Weight (kg)<input className={`${field} mt-2`} type="number" min="1" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70" /></label></div><div className="mt-6 grid gap-3 sm:grid-cols-2"><Stat label="BMI" value={valid ? bmi.toFixed(1) : '—'} /><Stat label="Category" value={category} /></div></Panel>
}

export function TipCalculator() {
  const [bill, setBill] = useState('')
  const [tip, setTip] = useState('10')
  const [people, setPeople] = useState('1')
  const amount = number(bill), tipAmount = amount * number(tip) / 100, total = amount + tipAmount, split = total / Math.max(1, number(people))
  return <Panel title="Calculate a tip" subtitle="Split a restaurant bill and see the tip, total and amount per person."><div className="grid gap-4 sm:grid-cols-3"><label className="text-sm font-medium">Bill amount<input className={`${field} mt-2`} type="number" min="0" value={bill} onChange={(e) => setBill(e.target.value)} placeholder="1200" /></label><label className="text-sm font-medium">Tip (%)<input className={`${field} mt-2`} type="number" min="0" value={tip} onChange={(e) => setTip(e.target.value)} /></label><label className="text-sm font-medium">People<input className={`${field} mt-2`} type="number" min="1" value={people} onChange={(e) => setPeople(e.target.value)} /></label></div><div className="mt-6 grid gap-3 sm:grid-cols-3"><Stat label="Tip amount" value={formatINR(tipAmount)} /><Stat label="Total bill" value={formatINR(total)} /><Stat label="Per person" value={formatINR(split)} /></div></Panel>
}

export function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')
  const [frequency, setFrequency] = useState('12')
  const p = number(principal), n = Math.max(1, number(frequency)), t = number(years), r = number(rate) / 100
  const amount = p * (1 + r / n) ** (n * t), interest = Math.max(0, amount - p)
  return <Panel title="Calculate compound interest" subtitle="Estimate how an investment grows when interest is added repeatedly over time."><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><label className="text-sm font-medium">Principal<input className={`${field} mt-2`} type="number" min="0" value={principal} onChange={(e) => setPrincipal(e.target.value)} placeholder="100000" /></label><label className="text-sm font-medium">Annual rate (%)<input className={`${field} mt-2`} type="number" min="0" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="8" /></label><label className="text-sm font-medium">Years<input className={`${field} mt-2`} type="number" min="0" value={years} onChange={(e) => setYears(e.target.value)} placeholder="5" /></label><label className="text-sm font-medium">Compounding<select className={`${field} mt-2`} value={frequency} onChange={(e) => setFrequency(e.target.value)}><option value="1">Annually</option><option value="4">Quarterly</option><option value="12">Monthly</option><option value="365">Daily</option></select></label></div><div className="mt-6 grid gap-3 sm:grid-cols-2"><Stat label="Final amount" value={formatINR(amount)} /><Stat label="Interest earned" value={formatINR(interest)} /></div></Panel>
}

export function FuelCostCalculator() {
  const [distance, setDistance] = useState('')
  const [mileage, setMileage] = useState('')
  const [price, setPrice] = useState('')
  const litres = number(distance) / Math.max(1, number(mileage)), cost = litres * number(price)
  return <Panel title="Calculate fuel cost" subtitle="Estimate fuel required and travel cost from distance, vehicle mileage and fuel price."><div className="grid gap-4 sm:grid-cols-3"><label className="text-sm font-medium">Distance (km)<input className={`${field} mt-2`} type="number" min="0" value={distance} onChange={(e) => setDistance(e.target.value)} placeholder="350" /></label><label className="text-sm font-medium">Mileage (km/L)<input className={`${field} mt-2`} type="number" min="0.1" value={mileage} onChange={(e) => setMileage(e.target.value)} placeholder="18" /></label><label className="text-sm font-medium">Fuel price (₹/L)<input className={`${field} mt-2`} type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="100" /></label></div><div className="mt-6 grid gap-3 sm:grid-cols-2"><Stat label="Fuel required" value={`${litres.toFixed(2)} L`} /><Stat label="Estimated cost" value={formatINR(cost)} /></div><p className="mt-4 text-xs text-[var(--muted)]"><Fuel className="mr-1 inline" size={14} />Actual mileage and price may vary by vehicle and route.</p></Panel>
}

const loremWords = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat'.split(' ')
function makeLorem(paragraphs: number) { return Array.from({ length: paragraphs }, (_, paragraph) => Array.from({ length: 45 }, (_, index) => loremWords[(paragraph * 45 + index) % loremWords.length]).join(' ').replace(/^\w/, (char) => char.toUpperCase()) + '.').join('\n\n') }
export function LoremIpsumGenerator() {
  const [paragraphs, setParagraphs] = useState('2')
  const [output, setOutput] = useState('')
  const generate = () => { const count = Math.min(10, Math.max(1, Math.floor(number(paragraphs)))); setOutput(makeLorem(count)); trackEvent('tool_used', { tool: 'lorem-ipsum-generator', paragraphs: count }) }
  return <Panel title="Generate Lorem Ipsum" subtitle="Create placeholder copy for mockups, layouts and prototypes."><label className="text-sm font-medium">Number of paragraphs<input className={`${field} mt-2 max-w-xs`} type="number" min="1" max="10" value={paragraphs} onChange={(e) => setParagraphs(e.target.value)} /></label><button className="btn-primary mt-5" onClick={generate}><WandSparkles size={16} /> Generate text</button>{output && <Output value={output} label="Generated placeholder text" />}<Actions onCopy={() => navigator.clipboard.writeText(output)} onReset={() => setOutput('')} disabled={!output} /></Panel>
}

export function SlugGenerator() {
  const [text, setText] = useState('')
  const output = useMemo(() => text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''), [text])
  return <Panel title="Generate a URL slug" subtitle="Turn a title or phrase into a clean, lowercase, search-friendly URL slug."><textarea className={`${field} min-h-[140px] resize-y`} value={text} onChange={(e) => setText(e.target.value)} placeholder="10 useful tools every freelancer needs" />{output && <Output value={output} label="URL slug" />}<Actions onCopy={() => navigator.clipboard.writeText(output)} onReset={() => setText('')} disabled={!output} /></Panel>
}

export function TextSorter() {
  const [text, setText] = useState('')
  const [descending, setDescending] = useState(false)
  const [unique, setUnique] = useState(false)
  const output = useMemo(() => { let lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean); if (unique) lines = [...new Set(lines)]; lines.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })); if (descending) lines.reverse(); return lines.join('\n') }, [text, descending, unique])
  return <Panel title="Sort text lines" subtitle="Sort a list alphabetically, naturally and without repeated entries."><textarea className={`${field} min-h-[220px] resize-y font-mono text-sm`} value={text} onChange={(e) => setText(e.target.value)} placeholder={'Banana\nApple\nCherry\nApple'} /><div className="mt-4 flex flex-wrap gap-5 text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={descending} onChange={(e) => setDescending(e.target.checked)} className="accent-[#3158f5]" /> Z to A</label><label className="flex items-center gap-2"><input type="checkbox" checked={unique} onChange={(e) => setUnique(e.target.checked)} className="accent-[#3158f5]" /> Remove duplicates</label></div>{text && <Output value={output} label="Sorted lines" />}<Actions onCopy={() => navigator.clipboard.writeText(output)} onReset={() => setText('')} disabled={!text} /></Panel>
}

export function HtmlEntityTool() {
  const [text, setText] = useState('')
  const [decode, setDecode] = useState(false)
  const [output, setOutput] = useState('')
  const convert = () => { const area = document.createElement('textarea'); if (decode) { area.innerHTML = text; setOutput(area.value) } else { area.textContent = text; setOutput(area.innerHTML) }; trackEvent('tool_used', { tool: 'html-entity-encoder', action: decode ? 'decode' : 'encode' }) }
  return <Panel title="Encode or decode HTML entities" subtitle="Escape special characters for HTML or decode an existing entity string locally."><div className="mb-4 flex rounded-xl border border-[var(--line)] p-1"><button className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold ${!decode ? 'bg-[#eef2ff] text-[#3158f5] dark:bg-[#1d2b60]' : 'text-[var(--muted)]'}`} onClick={() => setDecode(false)}>Encode</button><button className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold ${decode ? 'bg-[#eef2ff] text-[#3158f5] dark:bg-[#1d2b60]' : 'text-[var(--muted)]'}`} onClick={() => setDecode(true)}>Decode</button></div><textarea className={`${field} min-h-[180px] resize-y font-mono text-sm`} value={text} onChange={(e) => setText(e.target.value)} placeholder={decode ? '&lt;h1&gt;Hello&lt;/h1&gt;' : '<h1>Hello & welcome</h1>'} />{output && <Output value={output} label="Converted output" />}<div className="mt-5 flex flex-wrap gap-3"><button className="btn-primary" onClick={convert} disabled={!text}><WandSparkles size={16} /> {decode ? 'Decode entities' : 'Encode entities'}</button><Actions onCopy={() => navigator.clipboard.writeText(output)} onReset={() => { setText(''); setOutput('') }} disabled={!output} /></div></Panel>
}

export function RegexTester() {
  const [pattern, setPattern] = useState('\\d+')
  const [flags, setFlags] = useState('g')
  const [text, setText] = useState('Order 123, invoice 456')
  const result = useMemo(() => { try { const regex = new RegExp(pattern, flags); const matches = text.match(regex) || []; return { matches, error: '' } } catch (error) { return { matches: [], error: error instanceof Error ? error.message : 'Invalid regular expression.' } } }, [pattern, flags, text])
  return <Panel title="Test a regular expression" subtitle="Try a JavaScript regex against sample text and inspect all matching values."><div className="grid gap-4 sm:grid-cols-[1fr_140px]"><label className="text-sm font-medium">Pattern<input className={`${field} mt-2 font-mono`} value={pattern} onChange={(e) => setPattern(e.target.value)} /></label><label className="text-sm font-medium">Flags<input className={`${field} mt-2 font-mono`} value={flags} onChange={(e) => setFlags(e.target.value)} placeholder="gim" /></label></div><label className="mt-4 block text-sm font-medium">Test text<textarea className={`${field} mt-2 min-h-[150px] resize-y`} value={text} onChange={(e) => setText(e.target.value)} /></label>{result.error ? <p className="mt-4 text-sm text-red-500">{result.error}</p> : <div className="mt-5 rounded-xl border border-[var(--line)] p-4 text-sm"><p className="text-[var(--muted)]">Matches found: <strong className="text-[var(--foreground)]">{result.matches.length}</strong></p><p className="mt-2 break-words font-mono">{result.matches.join(' · ') || 'No matches'}</p></div>}</Panel>
}

export function NumberBaseConverter() {
  const [value, setValue] = useState('255')
  const [from, setFrom] = useState('10')
  const [to, setTo] = useState('16')
  const parsed = value.trim() ? parseInt(value, Number(from)) : NaN
  const output = Number.isFinite(parsed) ? parsed.toString(Number(to)).toUpperCase() : 'Invalid number for selected base.'
  return <Panel title="Convert number bases" subtitle="Convert binary, decimal, hexadecimal and any base from 2 through 36."><div className="grid gap-4 sm:grid-cols-3"><label className="text-sm font-medium">Number<input className={`${field} mt-2 font-mono`} value={value} onChange={(e) => setValue(e.target.value)} /></label><label className="text-sm font-medium">From base<input className={`${field} mt-2`} type="number" min="2" max="36" value={from} onChange={(e) => setFrom(e.target.value)} /></label><label className="text-sm font-medium">To base<input className={`${field} mt-2`} type="number" min="2" max="36" value={to} onChange={(e) => setTo(e.target.value)} /></label></div><Output value={output} label="Converted value" /><Actions onCopy={() => navigator.clipboard.writeText(output)} onReset={() => { setValue(''); setFrom('10'); setTo('16') }} /></Panel>
}

function Stat({ label, value }: { label: string; value: string | number }) { return <div className="rounded-xl border border-[var(--line)] p-4"><p className="text-xs text-[var(--muted)]">{label}</p><p className="mt-1 break-words text-sm font-semibold">{value}</p></div> }
