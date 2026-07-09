"use client";

import Link from "next/link";
import { Logo } from "./logo";

const TOURIST_URL = process.env.NEXT_PUBLIC_TOURIST_URL || "http://localhost:3001";
const DOCS_URL = process.env.NEXT_PUBLIC_DOCS_URL || "http://localhost:3003";

export const Header = () => {
  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <Link href="/" className="shrink-0 transition-opacity hover:opacity-70">
          <Logo />
        </Link>

        <div className="flex items-center gap-2.5">
          <a href={DOCS_URL} className="btn-ghost hidden !px-4 !py-2 !text-[0.9rem] sm:inline-flex">
            Docs
          </a>
          <a href={TOURIST_URL} className="btn-dark !px-4 !py-2 !text-[0.9rem]">
            Launch app
          </a>
        </div>
      </div>
    </header>
  );
};
