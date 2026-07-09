'use client';

import Link from 'next/link';
import { Logo } from './logo';

const TOURIST = process.env.NEXT_PUBLIC_TOURIST_URL || 'http://localhost:3001';
const MERCHANT = process.env.NEXT_PUBLIC_MERCHANT_URL || 'http://localhost:3002';
const DOCS = process.env.NEXT_PUBLIC_DOCS_URL || 'http://localhost:3003';

const columns: Record<string, { name: string; href: string }[]> = {
  Personal: [
    { name: 'Get the app', href: TOURIST },
    { name: 'Pay by QR', href: '/personal' },
    { name: 'VAT refunds', href: '/personal' },
    { name: 'Loyalty (SFL)', href: '/personal' },
  ],
  Business: [
    { name: 'Accept crypto', href: MERCHANT },
    { name: 'Instant AED settlement', href: '/business' },
    { name: 'QR checkout', href: '/business' },
    { name: 'Analytics', href: '/business' },
  ],
  Company: [
    { name: 'How it works', href: '/#how' },
    { name: 'Documentation', href: DOCS },
    { name: 'Built on Polygon', href: '#' },
    { name: 'Contact', href: '#' },
  ],
};

export function Footer() {
  return (
    <footer className="relative w-full border-t border-ink/[0.08] bg-soft">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/50">
              Pay with crypto anywhere in the UAE. Settle instantly in Dirhams. Built on Polygon.
            </p>
          </div>
          {Object.entries(columns).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-ink">{title}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((l) => (
                  <li key={l.name}>
                    <Link href={l.href} className="text-sm text-ink/50 transition-colors hover:text-ink">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink/[0.08] pt-8 sm:flex-row">
          <p className="font-mono text-xs text-ink/45">© {new Date().getFullYear()} SAFWAH · Built on Polygon</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-ink/45 transition-colors hover:text-ink">Privacy</Link>
            <Link href="#" className="text-xs text-ink/45 transition-colors hover:text-ink">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
