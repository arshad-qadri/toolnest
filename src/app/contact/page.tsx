import type { Metadata } from 'next'
import { Mail } from 'lucide-react'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata('Contact AQ Utility Lab', 'Contact AQ Utility Lab by email for questions, feedback and tool suggestions.', '/contact')

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL

  return <main className="container-wide py-16 sm:py-24"><div className="mx-auto max-w-3xl"><p className="eyebrow">Contact</p><h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Let’s stay in touch.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)]">For questions, feedback or tool suggestions, contact us directly using the details below.</p><div className="surface mt-10 rounded-3xl p-6 shadow-soft sm:p-8"><p className="text-sm font-semibold text-[var(--muted)]">Email address</p>{email ? <><a href={`mailto:${email}`} className="mt-3 flex items-center gap-3 text-lg font-semibold text-[#3158f5] hover:underline"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef2ff] dark:bg-[#1d2b60]"><Mail size={20} /></span>{email}</a><a href={`mailto:${email}`} className="btn-primary mt-6"><Mail size={16} /> Send an email</a></> : <p className="mt-3 text-sm text-[var(--muted)]">Email contact is not configured yet.</p>}</div></div></main>
}
