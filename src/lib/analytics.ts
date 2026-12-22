'use client'

export function trackEvent(name: string, params?: Record<string, string | number>) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag('event', name, params)
}

declare global { interface Window { gtag?: (...args: unknown[]) => void } }
