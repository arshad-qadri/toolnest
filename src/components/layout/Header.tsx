'use client'

import Link from 'next/link'
import { Menu, Moon, Search, Sun, X, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { siteName } from '@/lib/utils'

export default function Header() {
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => { const saved = localStorage.getItem('aq-utility-lab-theme'); const isDark = saved === 'dark'; document.documentElement.classList.toggle('dark', isDark); requestAnimationFrame(() => setDark(isDark)) }, [])
  const toggleTheme = () => { const next = !dark; setDark(next); document.documentElement.classList.toggle('dark', next); localStorage.setItem('aq-utility-lab-theme', next ? 'dark' : 'light') }
  const nav = [['Home', '/'], ['All Tools', '/tools'], ['Image Tools', '/categories/image-tools'], ['Text Tools', '/categories/text-tools'], ['Calculators', '/categories/calculators'], ['Developer Tools', '/categories/developer-tools']]
  return <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--background)]/90 backdrop-blur-xl"><div className="container-wide flex h-[72px] items-center justify-between gap-6">
    <Link href="/" className="focus-ring flex items-center gap-2.5 font-bold tracking-tight" onClick={() => setOpen(false)}><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#3158f5] to-[#7848e8] text-white shadow-md"><Sparkles size={18} /></span><span className="text-lg">{siteName}<span className="text-[#3158f5]">.</span></span></Link>
    <nav className="hidden items-center gap-6 text-sm font-medium text-[var(--muted)] lg:flex">{nav.map(([label, href]) => <Link key={href} href={href} className="transition hover:text-[#3158f5]">{label}</Link>)}</nav>
    <div className="flex items-center gap-2"><Link href="/tools" aria-label="Search tools" className="btn-secondary h-10 w-10 p-0"><Search size={17} /></Link><button className="btn-secondary h-10 w-10 p-0" onClick={toggleTheme} aria-label="Toggle dark mode">{dark ? <Sun size={17} /> : <Moon size={17} />}</button><button className="btn-secondary h-10 w-10 p-0 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={18} /> : <Menu size={18} />}</button></div>
  </div>{open && <nav className="border-t border-[var(--line)] px-4 py-3 lg:hidden">{nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-medium text-[var(--muted)] hover:bg-[var(--line)]">{label}</Link>)}</nav>}</header>
}
