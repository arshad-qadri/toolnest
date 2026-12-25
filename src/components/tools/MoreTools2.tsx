'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { formatINR } from '@/lib/utils'
import { trackEvent } from '@/lib/analytics'

const field = 'field'
const num = (value: string) => Number(value) || 0

function Panel({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return <section className="surface rounded-3xl p-5 shadow-soft sm:p-8"><div className="mb-7"><h2 className="text-xl font-bold">{title}</h2><p className="mt-2 text-sm text-[var(--muted)]">{subtitle}</p></div>{children}</section>
}

function Actions({ onCopy, onReset, disabled = false }: { onCopy?: () => void; onReset: () => void; disabled?: boolean }) {
  return <div className="mt-5 flex flex-wrap gap-3">{onCopy && <button className="btn-primary" onClick={onCopy} disabled={disabled}>Copy result</button>}<button className="btn-secondary" onClick={onReset}>Clear</button></div>
}

function Output({ value, label = 'Result' }: { value: string; label?: string }) {
  return <label className="mt-5 block text-sm font-medium">{label}<textarea className={`${field} mt-2 min-h-[130px] resize-y bg-[#f8faff] font-mono text-sm dark:bg-[#10182b]`} readOnly value={value} /></label>
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return <div className="rounded-xl border border-[var(--line)] p-4"><p className="text-xs text-[var(--muted)]">{label}</p><p className="mt-1 break-words text-sm font-semibold">{value}</p></div>
}

export function SIPCalculator() {
  const [monthly, setMonthly] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')
  const months = Math.max(0, Math.floor(num(years) * 12)), monthlyRate = num(rate) / 1200
  const value = monthlyRate ? num(monthly) * (((1 + monthlyRate) ** months - 1) / monthlyRate) * (1 + monthlyRate) : num(monthly) * months
  return <Panel title="Calculate SIP returns" subtitle="Estimate the future value of a monthly Systematic Investment Plan contribution."><div className="grid gap-4 sm:grid-cols-3"><label className="text-sm font-medium">Monthly investment<input className={`${field} mt-2`} type="number" min="0" value={monthly} onChange={(e) => setMonthly(e.target.value)} placeholder="5000" /></label><label className="text-sm font-medium">Expected return (%)<input className={`${field} mt-2`} type="number" min="0" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="12" /></label><label className="text-sm font-medium">Period (years)<input className={`${field} mt-2`} type="number" min="0" value={years} onChange={(e) => setYears(e.target.value)} placeholder="10" /></label></div><div className="mt-6 grid gap-3 sm:grid-cols-3"><Stat label="Invested amount" value={formatINR(num(monthly) * months)} /><Stat label="Estimated returns" value={formatINR(Math.max(0, value - num(monthly) * months))} /><Stat label="Future value" value={formatINR(value)} /></div><p className="mt-4 text-xs text-[var(--muted)]">Estimate only. Actual market returns are not guaranteed.</p></Panel>
}

export function ProfitMarginCalculator() {
  const [cost, setCost] = useState('')
  const [selling, setSelling] = useState('')
  const costValue = num(cost), sellingValue = num(selling), profit = sellingValue - costValue
  return <Panel title="Calculate profit margin" subtitle="See profit, margin and markup from cost and selling price."><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Cost price<input className={`${field} mt-2`} type="number" min="0" value={cost} onChange={(e) => setCost(e.target.value)} placeholder="800" /></label><label className="text-sm font-medium">Selling price<input className={`${field} mt-2`} type="number" min="0" value={selling} onChange={(e) => setSelling(e.target.value)} placeholder="1000" /></label></div><div className="mt-6 grid gap-3 sm:grid-cols-3"><Stat label="Profit / loss" value={formatINR(profit)} /><Stat label="Profit margin" value={`${sellingValue ? ((profit / sellingValue) * 100).toFixed(2) : '0.00'}%`} /><Stat label="Markup" value={`${costValue ? ((profit / costValue) * 100).toFixed(2) : '0.00'}%`} /></div></Panel>
}

export function BreakEvenCalculator() {
  const [fixed, setFixed] = useState('')
  const [price, setPrice] = useState('')
  const [variable, setVariable] = useState('')
  const contribution = num(price) - num(variable), units = contribution > 0 ? num(fixed) / contribution : 0
  return <Panel title="Calculate break-even point" subtitle="Find how many units you need to sell before a product starts making a profit."><div className="grid gap-4 sm:grid-cols-3"><label className="text-sm font-medium">Fixed costs<input className={`${field} mt-2`} type="number" min="0" value={fixed} onChange={(e) => setFixed(e.target.value)} placeholder="50000" /></label><label className="text-sm font-medium">Price per unit<input className={`${field} mt-2`} type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="500" /></label><label className="text-sm font-medium">Variable cost per unit<input className={`${field} mt-2`} type="number" min="0" value={variable} onChange={(e) => setVariable(e.target.value)} placeholder="300" /></label></div><div className="mt-6 grid gap-3 sm:grid-cols-3"><Stat label="Contribution / unit" value={formatINR(contribution)} /><Stat label="Break-even units" value={contribution > 0 ? Math.ceil(units).toLocaleString() : '—'} /><Stat label="Break-even sales" value={contribution > 0 ? formatINR(Math.ceil(units) * num(price)) : '—'} /></div></Panel>
}

export function CGPACalculator() {
  const [grades, setGrades] = useState('8, 9, 7, 10')
  const [credits, setCredits] = useState('')
  const result = useMemo(() => { const values = grades.split(/[\s,]+/).map(Number).filter(Number.isFinite); const weight = credits.split(/[\s,]+/).map(Number).filter(Number.isFinite); if (!values.length) return { score: 0, total: 0 }; const total = weight.length === values.length ? weight.reduce((sum, value) => sum + value, 0) : values.length; const score = weight.length === values.length ? values.reduce((sum, value, index) => sum + value * weight[index], 0) / total : values.reduce((sum, value) => sum + value, 0) / values.length; return { score, total } }, [grades, credits])
  return <Panel title="Calculate CGPA" subtitle="Enter grade points and optional subject credits to calculate a weighted CGPA."><label className="text-sm font-medium">Grade points<textarea className={`${field} mt-2 min-h-[100px] resize-y`} value={grades} onChange={(e) => setGrades(e.target.value)} placeholder="8, 9, 7, 10" /></label><label className="mt-4 block text-sm font-medium">Credits (optional, same order)<textarea className={`${field} mt-2 min-h-[90px] resize-y`} value={credits} onChange={(e) => setCredits(e.target.value)} placeholder="3, 4, 3, 2" /></label><div className="mt-6 grid gap-3 sm:grid-cols-2"><Stat label="CGPA" value={result.score.toFixed(2)} /><Stat label="Subjects counted" value={result.total} /></div></Panel>
}

export function AverageMedianCalculator() {
  const [text, setText] = useState('')
  const result = useMemo(() => { const values = text.split(/[\s,]+/).map(Number).filter(Number.isFinite).sort((a, b) => a - b); if (!values.length) return { average: 0, median: 0, min: 0, max: 0, count: 0 }; const middle = Math.floor(values.length / 2); return { average: values.reduce((sum, value) => sum + value, 0) / values.length, median: values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2, min: values[0], max: values[values.length - 1], count: values.length } }, [text])
  return <Panel title="Calculate average and median" subtitle="Paste numbers separated by commas, spaces or new lines to get quick statistics."><textarea className={`${field} min-h-[160px] resize-y font-mono text-sm`} value={text} onChange={(e) => setText(e.target.value)} placeholder={'12, 18, 9, 25, 14'} /><div className="mt-6 grid gap-3 sm:grid-cols-3"><Stat label="Average" value={result.count ? result.average.toFixed(2) : '—'} /><Stat label="Median" value={result.count ? result.median.toFixed(2) : '—'} /><Stat label="Count / range" value={result.count ? `${result.count} · ${result.min}–${result.max}` : '—'} /></div></Panel>
}

type Unit = { label: string; factor: number }
const unitGroups: Record<string, Unit[]> = { Length: [{ label: 'Meter', factor: 1 }, { label: 'Kilometer', factor: 1000 }, { label: 'Centimeter', factor: .01 }, { label: 'Foot', factor: .3048 }, { label: 'Inch', factor: .0254 }, { label: 'Mile', factor: 1609.344 }], Weight: [{ label: 'Kilogram', factor: 1 }, { label: 'Gram', factor: .001 }, { label: 'Pound', factor: .45359237 }, { label: 'Ounce', factor: .0283495 }], Data: [{ label: 'Byte', factor: 1 }, { label: 'Kilobyte', factor: 1024 }, { label: 'Megabyte', factor: 1024 ** 2 }, { label: 'Gigabyte', factor: 1024 ** 3 }] }
export function UnitConverter() {
  const [group, setGroup] = useState('Length')
  const [value, setValue] = useState('1')
  const [from, setFrom] = useState('Meter')
  const [to, setTo] = useState('Kilometer')
  const units = unitGroups[group]
  const fromUnit = units.find((unit) => unit.label === from) || units[0], toUnit = units.find((unit) => unit.label === to) || units[0]
  const converted = num(value) * fromUnit.factor / toUnit.factor
  const changeGroup = (next: string) => { const nextUnits = unitGroups[next]; setGroup(next); setFrom(nextUnits[0].label); setTo(nextUnits[1]?.label || nextUnits[0].label) }
  return <Panel title="Convert units" subtitle="Convert common length, weight and data units instantly."><div className="grid gap-4 sm:grid-cols-4"><label className="text-sm font-medium">Category<select className={`${field} mt-2`} value={group} onChange={(e) => changeGroup(e.target.value)}>{Object.keys(unitGroups).map((item) => <option key={item}>{item}</option>)}</select></label><label className="text-sm font-medium">Value<input className={`${field} mt-2`} type="number" value={value} onChange={(e) => setValue(e.target.value)} /></label><label className="text-sm font-medium">From<select className={`${field} mt-2`} value={from} onChange={(e) => setFrom(e.target.value)}>{units.map((unit) => <option key={unit.label}>{unit.label}</option>)}</select></label><label className="text-sm font-medium">To<select className={`${field} mt-2`} value={to} onChange={(e) => setTo(e.target.value)}>{units.map((unit) => <option key={unit.label}>{unit.label}</option>)}</select></label></div><div className="mt-6 rounded-xl border border-[var(--line)] p-5 text-center"><p className="text-xs text-[var(--muted)]">Converted value</p><p className="mt-2 text-2xl font-bold text-[#3158f5]">{converted.toLocaleString(undefined, { maximumFractionDigits: 8 })} {toUnit.label}</p></div></Panel>
}

function escapeHtml(value: string) { return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') }
function markdownHtml(value: string) { let html = escapeHtml(value); html = html.replace(/^### (.*)$/gm, '<h3>$1</h3>').replace(/^## (.*)$/gm, '<h2>$1</h2>').replace(/^# (.*)$/gm, '<h1>$1</h1>').replace(/^[-*] (.*)$/gm, '<li>$1</li>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>').replace(/`([^`]+)`/g, '<code>$1</code>'); html = html.replace(/(?:<li>.*<\/li>\n?)+/g, (list) => `<ul>${list}</ul>`).replace(/\n/g, '<br />'); return html }
export function MarkdownPreviewer() {
  const [text, setText] = useState('# Hello AQ Utility Lab\n\nWrite **Markdown** here.\n\n- Fast\n- Local\n- Free')
  return <Panel title="Preview Markdown" subtitle="Write lightweight Markdown and see a safe live preview in your browser."><div className="grid gap-5 lg:grid-cols-2"><textarea className={`${field} min-h-[330px] resize-y font-mono text-sm`} value={text} onChange={(e) => setText(e.target.value)} /><div className="min-h-[330px] rounded-xl border border-[var(--line)] p-5 leading-7" dangerouslySetInnerHTML={{ __html: markdownHtml(text) }} /></div></Panel>
}

export function TextDifferenceChecker() {
  const [left, setLeft] = useState('apple\nbanana\norange')
  const [right, setRight] = useState('apple\nblueberry\norange')
  const output = useMemo(() => { const a = left.split(/\r?\n/), b = right.split(/\r?\n/), length = Math.max(a.length, b.length); return Array.from({ length }, (_, index) => { if (a[index] === b[index]) return `  ${a[index] || ''}`; return `${a[index] ? `- ${a[index]}` : ''}${a[index] && b[index] ? '\n' : ''}${b[index] ? `+ ${b[index]}` : ''}` }).join('\n') }, [left, right])
  return <Panel title="Compare two texts" subtitle="See added and removed lines in a simple side-by-side text diff."><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Original text<textarea className={`${field} mt-2 min-h-[220px] resize-y font-mono text-sm`} value={left} onChange={(e) => setLeft(e.target.value)} /></label><label className="text-sm font-medium">New text<textarea className={`${field} mt-2 min-h-[220px] resize-y font-mono text-sm`} value={right} onChange={(e) => setRight(e.target.value)} /></label></div><Output value={output} label="Difference (+ added, - removed)" /><Actions onCopy={() => navigator.clipboard.writeText(output)} onReset={() => { setLeft(''); setRight('') }} /></Panel>
}

export function LineCounter() {
  const [text, setText] = useState('')
  const lines = text ? text.split(/\r?\n/) : [], nonEmpty = lines.filter((line) => line.trim()).length, longest = lines.reduce((max, line) => Math.max(max, line.length), 0)
  return <Panel title="Count text lines" subtitle="Count total lines, non-empty lines and the longest line in your text."><textarea className={`${field} min-h-[230px] resize-y`} value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your text here..." /><div className="mt-6 grid gap-3 sm:grid-cols-3"><Stat label="Total lines" value={lines.length} /><Stat label="Non-empty lines" value={nonEmpty} /><Stat label="Longest line" value={`${longest} characters`} /></div></Panel>
}

export function ReverseTextGenerator() {
  const [text, setText] = useState('')
  const [mode, setMode] = useState('characters')
  const output = mode === 'words' ? text.trim().split(/\s+/).filter(Boolean).reverse().join(' ') : text.split('').reverse().join('')
  return <Panel title="Reverse text" subtitle="Reverse characters or reorder words from any text block."><textarea className={`${field} min-h-[180px] resize-y`} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type text to reverse..." /><label className="mt-4 block max-w-xs text-sm font-medium">Reverse by<select className={`${field} mt-2`} value={mode} onChange={(e) => setMode(e.target.value)}><option value="characters">Characters</option><option value="words">Words</option></select></label>{text && <Output value={output} label="Reversed text" />}<Actions onCopy={() => navigator.clipboard.writeText(output)} onReset={() => setText('')} disabled={!text} /></Panel>
}

function formatMarkup(input: string) { const tokens = input.replace(/>\s*</g, '><').split(/(?=<)/); let depth = 0; return tokens.map((token) => { const trimmed = token.trim(); if (!trimmed) return ''; if (/^<\//.test(trimmed)) depth = Math.max(0, depth - 1); const line = `${'  '.repeat(depth)}${trimmed}`; if (/^<[^!?/][^>]*[^/]?>$/.test(trimmed) && !/<\/(?:[^>]+)>$/.test(trimmed) && !/^<[^>]+>[^<]+<\//.test(trimmed)) depth += 1; return line }).filter(Boolean).join('\n') }
export function HTMLFormatter() { const [text, setText] = useState(''); const [output, setOutput] = useState(''); return <Panel title="Format HTML" subtitle="Indent HTML markup for easier reading and editing."><textarea className={`${field} min-h-[190px] resize-y font-mono text-sm`} value={text} onChange={(e) => setText(e.target.value)} placeholder="<div><h1>Hello</h1><p>World</p></div>" spellCheck={false} /><div className="mt-5 flex gap-3"><button className="btn-primary" onClick={() => { setOutput(formatMarkup(text)); trackEvent('tool_used', { tool: 'html-formatter' }) }} disabled={!text.trim()}>Format HTML</button><button className="btn-secondary" onClick={() => { setText(''); setOutput('') }}>Clear</button></div>{output && <Output value={output} label="Formatted HTML" />}</Panel> }
export function XMLFormatter() { const [text, setText] = useState(''); const [output, setOutput] = useState(''); return <Panel title="Format XML" subtitle="Add readable indentation to XML documents locally."><textarea className={`${field} min-h-[190px] resize-y font-mono text-sm`} value={text} onChange={(e) => setText(e.target.value)} placeholder="<root><item>Value</item></root>" spellCheck={false} /><div className="mt-5 flex gap-3"><button className="btn-primary" onClick={() => setOutput(formatMarkup(text))} disabled={!text.trim()}>Format XML</button><button className="btn-secondary" onClick={() => { setText(''); setOutput('') }}>Clear</button></div>{output && <Output value={output} label="Formatted XML" />}</Panel> }
export function CSSFormatter() { const [text, setText] = useState(''); const [output, setOutput] = useState(''); const format = () => setOutput(text.replace(/\s*{\s*/g, ' {\n  ').replace(/;\s*/g, ';\n  ').replace(/\s*}\s*/g, '\n}\n').replace(/\n  \n}/g, '\n}').trim()); return <Panel title="Format CSS" subtitle="Beautify compressed CSS with consistent indentation."><textarea className={`${field} min-h-[190px] resize-y font-mono text-sm`} value={text} onChange={(e) => setText(e.target.value)} placeholder="body{color:#222;margin:0} .card{padding:16px}" spellCheck={false} /><div className="mt-5 flex gap-3"><button className="btn-primary" onClick={format} disabled={!text.trim()}>Format CSS</button><button className="btn-secondary" onClick={() => { setText(''); setOutput('') }}>Clear</button></div>{output && <Output value={output} label="Formatted CSS" />}</Panel> }

function decodeBase64Url(value: string) { const normalized = value.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(value.length / 4) * 4, '='); return decodeURIComponent(atob(normalized).split('').map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, '0')}`).join('')) }
export function JWTDecoder() {
  const [token, setToken] = useState('')
  const result = useMemo(() => { try { const parts = token.split('.'); if (parts.length !== 3) return { error: token ? 'A JWT must contain three dot-separated parts.' : '', header: '', payload: '' }; return { error: '', header: JSON.stringify(JSON.parse(decodeBase64Url(parts[0])), null, 2), payload: JSON.stringify(JSON.parse(decodeBase64Url(parts[1])), null, 2) } } catch { return { error: 'Unable to decode this JWT. Check that it is a valid token.', header: '', payload: '' } } }, [token])
  return <Panel title="Decode a JWT" subtitle="Inspect the header and payload of a JSON Web Token. Decoding does not verify its signature."><textarea className={`${field} min-h-[160px] resize-y font-mono text-sm`} value={token} onChange={(e) => setToken(e.target.value)} placeholder="Paste your JWT here..." spellCheck={false} />{result.error && <p className="mt-4 text-sm text-red-500">{result.error}</p>}{result.header && <div className="mt-5 grid gap-4 sm:grid-cols-2"><Output value={result.header} label="Header" /><Output value={result.payload} label="Payload" /></div>}<Actions onReset={() => setToken('')} /></Panel>
}

function parseCSV(input: string) { const rows: string[][] = []; let row: string[] = [], cell = '', quoted = false; for (let index = 0; index < input.length; index += 1) { const char = input[index]; if (char === '"' && input[index + 1] === '"' && quoted) { cell += '"'; index += 1 } else if (char === '"') quoted = !quoted; else if (char === ',' && !quoted) { row.push(cell.trim()); cell = '' } else if ((char === '\n' || char === '\r') && !quoted) { if (char === '\r' && input[index + 1] === '\n') index += 1; row.push(cell.trim()); rows.push(row); row = []; cell = '' } else cell += char } if (cell || row.length) { row.push(cell.trim()); rows.push(row) } return rows.filter((item) => item.some(Boolean)) }
export function CSVToJSON() {
  const [text, setText] = useState('name,age\nAlice,28\nBob,31')
  const [output, setOutput] = useState('')
  const convert = () => { const rows = parseCSV(text); if (rows.length < 2) { setOutput('Please provide a header row and at least one data row.'); return } const headers = rows[0]; setOutput(JSON.stringify(rows.slice(1).map((row) => Object.fromEntries(headers.map((header, index) => [header || `column${index + 1}`, row[index] || '']))), null, 2)); trackEvent('tool_used', { tool: 'csv-to-json' }) }
  return <Panel title="Convert CSV to JSON" subtitle="Turn comma-separated data into a structured JSON array in your browser."><textarea className={`${field} min-h-[220px] resize-y font-mono text-sm`} value={text} onChange={(e) => setText(e.target.value)} placeholder={'name,age\nAlice,28'} spellCheck={false} /><div className="mt-5 flex gap-3"><button className="btn-primary" onClick={convert} disabled={!text.trim()}>Convert to JSON</button><button className="btn-secondary" onClick={() => { setText(''); setOutput('') }}>Clear</button></div>{output && <Output value={output} label="JSON output" />}</Panel>
}

type ImageState = { file: File; url: string } | null
function ImagePicker({ image, setImage, accept }: { image: ImageState; setImage: (image: ImageState) => void; accept: string }) { const input = useRef<HTMLInputElement>(null); const choose = (file?: File) => { if (!file) return; if (!file.type.startsWith('image/')) return; if (image) URL.revokeObjectURL(image.url); setImage({ file, url: URL.createObjectURL(file) }) }; useEffect(() => () => { if (image) URL.revokeObjectURL(image.url) }, [image]); return <div onClick={() => input.current?.click()} className="cursor-pointer rounded-2xl border-2 border-dashed border-[#cdd7f5] bg-[#f8faff] px-6 py-10 text-center dark:bg-[#10182b]"><input ref={input} type="file" accept={accept} hidden onChange={(e) => choose(e.target.files?.[0])} />{image ? <img src={image.url} alt="Selected image" className="mx-auto max-h-64 max-w-full rounded-xl object-contain" /> : <p className="text-sm font-semibold">Click to choose an image</p>}</div> }
function loadImage(url: string): Promise<HTMLImageElement> { return new Promise((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = url }) }

export function PNGToJPG() {
  const [image, setImage] = useState<ImageState>(null)
  const [result, setResult] = useState('')
  const convert = async () => { if (!image) return; const source = await loadImage(image.url); const canvas = document.createElement('canvas'); canvas.width = source.naturalWidth; canvas.height = source.naturalHeight; const context = canvas.getContext('2d'); if (context) { context.fillStyle = '#ffffff'; context.fillRect(0, 0, canvas.width, canvas.height); context.drawImage(source, 0, 0) }; setResult(canvas.toDataURL('image/jpeg', .92)); trackEvent('file_converted', { tool: 'png-to-jpg' }) }
  return <Panel title="Convert PNG to JPG" subtitle="Create a JPG copy of a PNG image with a white background for broad compatibility."><ImagePicker image={image} setImage={(next) => { setImage(next); setResult('') }} accept="image/png" />{result && <img src={result} alt="JPG preview" className="mx-auto mt-6 max-h-72 max-w-full rounded-xl object-contain" />}<div className="mt-5 flex flex-wrap gap-3"><button className="btn-primary" onClick={convert} disabled={!image}>Convert to JPG</button><a className="btn-primary" href={result || undefined} download="converted-image.jpg" aria-disabled={!result}>Download JPG</a><button className="btn-secondary" onClick={() => { setImage(null); setResult('') }}>Reset</button></div></Panel>
}

export function ImageCropper() {
  const [image, setImage] = useState<ImageState>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [crop, setCrop] = useState({ x: 0, y: 0, width: 0, height: 0 })
  const [result, setResult] = useState('')
  const choose = (next: ImageState) => { setImage(next); setResult(''); if (next) loadImage(next.url).then((source) => { const width = source.naturalWidth, height = source.naturalHeight; setDimensions({ width, height }); setCrop({ x: 0, y: 0, width, height }) }) }
  const cropImage = async () => { if (!image) return; const source = await loadImage(image.url); const canvas = document.createElement('canvas'); canvas.width = Math.max(1, crop.width); canvas.height = Math.max(1, crop.height); canvas.getContext('2d')?.drawImage(source, crop.x, crop.y, crop.width, crop.height, 0, 0, crop.width, crop.height); setResult(canvas.toDataURL(image.file.type || 'image/png')); trackEvent('file_converted', { tool: 'image-cropper' }) }
  return <Panel title="Crop an image" subtitle="Choose a crop rectangle in pixels and download the result locally."><ImagePicker image={image} setImage={choose} accept="image/png,image/jpeg,image/webp" />{image && <><p className="mt-4 text-xs text-[var(--muted)]">Original: {dimensions.width} × {dimensions.height}px</p><div className="mt-4 grid gap-4 sm:grid-cols-4">{(['x', 'y', 'width', 'height'] as const).map((key) => <label key={key} className="text-sm font-medium">{key.toUpperCase()}<input className={`${field} mt-2`} type="number" min="0" max={key === 'x' ? dimensions.width : key === 'y' ? dimensions.height : undefined} value={crop[key]} onChange={(e) => setCrop({ ...crop, [key]: Math.max(0, num(e.target.value)) })} /></label>)}</div></>}{result && <img src={result} alt="Cropped preview" className="mx-auto mt-6 max-h-72 max-w-full rounded-xl object-contain" />}<div className="mt-5 flex flex-wrap gap-3"><button className="btn-primary" onClick={cropImage} disabled={!image}>Crop image</button><a className="btn-primary" href={result || undefined} download="cropped-image.png" aria-disabled={!result}>Download crop</a><button className="btn-secondary" onClick={() => { setImage(null); setResult('') }}>Reset</button></div></Panel>
}
