import type { Metadata } from 'next'
import Legal from '@/components/common/Legal'
import { pageMetadata } from '@/lib/seo'
export const metadata: Metadata = pageMetadata('Terms and Conditions', 'AQ Utility Lab terms and conditions for using the free online tools.', '/terms')
export default function TermsPage() { return <Legal title="Terms and conditions" updated="December 2026"><p>AQ Utility Lab provides free utilities for general informational and practical use. You may use the tools for lawful purposes and should review any output before relying on it.</p><p>Calculators provide estimates based on the values and assumptions you enter. Salary and tax results are not financial, tax, legal or employment advice.</p><p>We aim to keep the tools available and accurate, but the service is provided without a guarantee that every output will be error-free or suitable for a particular purpose. Do not use AQ Utility Lab as the only basis for a high-stakes decision.</p></Legal> }
