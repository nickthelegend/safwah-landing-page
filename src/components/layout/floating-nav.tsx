"use client";

const TOURIST_URL = process.env.NEXT_PUBLIC_TOURIST_URL || "http://localhost:3001";

const LINKS = [
  { label: "How it works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "Global", href: "#global" },
  { label: "Earn", href: "#earn" },
  { label: "FAQ", href: "#faq" },
];

export function FloatingNav() {
  return (
    <nav className="floating-nav" aria-label="Section navigation">
      {LINKS.map((l) => (
        <a key={l.label} href={l.href} className="hidden sm:inline-flex">
          {l.label}
        </a>
      ))}
      <a href={TOURIST_URL} className="cta">
        Get the app
      </a>
    </nav>
  );
}
