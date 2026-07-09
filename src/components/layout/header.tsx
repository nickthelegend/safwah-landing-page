"use client";

import Link from "next/link";
import { Logo } from "./logo";

const TOURIST_URL = process.env.NEXT_PUBLIC_TOURIST_URL || "http://localhost:3001";
const DOCS_URL = process.env.NEXT_PUBLIC_DOCS_URL || "http://localhost:3003";

const NAV = [
  { label: "Personal", href: "/personal", external: false },
  { label: "Business", href: "/business", external: false },
  { label: "How it works", href: "/#how", external: false },
  { label: "Docs", href: DOCS_URL, external: true },
];

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-3">
      <div className="mx-auto flex max-w-5xl items-center rounded-full border border-ink/[0.05] bg-[#eeeef0]/85 px-4 py-2.5 pl-5 shadow-[0_6px_24px_-10px_rgba(19,19,22,0.18)] backdrop-blur-xl">
        <Link href="/" className="shrink-0 transition-opacity hover:opacity-70">
          <Logo />
        </Link>

        <div className="ml-auto flex items-center gap-7">
          <div className="hidden items-center gap-7 md:flex">
            {NAV.map((l) =>
              l.external ? (
                <a key={l.label} href={l.href} className="text-[15px] font-semibold text-ink transition-colors hover:text-ink/55">
                  {l.label}
                </a>
              ) : (
                <Link key={l.label} href={l.href} className="text-[15px] font-semibold text-ink transition-colors hover:text-ink/55">
                  {l.label}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            <a href={TOURIST_URL} className="hidden text-[15px] font-semibold text-ink transition-colors hover:text-ink/55 sm:inline-flex">
              Log in
            </a>
            <a
              href={TOURIST_URL}
              className="rounded-full bg-ink px-5 py-2 text-[15px] font-semibold text-paper transition-transform duration-300 hover:scale-[1.03] active:scale-95"
            >
              Get the app
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
