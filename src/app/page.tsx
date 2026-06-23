"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { motion, type Variants } from "framer-motion";

const SCREENS = [
  "/shot-consumer-home.png",
  "/shot-consumer-analytics.png",
  "/shot-merchant-pos.png",
  "/shot-merchant-analytics.png",
];

const TOURIST_URL = process.env.NEXT_PUBLIC_TOURIST_URL || "http://localhost:3001";
const MERCHANT_URL = process.env.NEXT_PUBLIC_MERCHANT_URL || "http://localhost:3002";

const reveal: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const sectionMotion = {
  variants: reveal,
  initial: "hidden" as const,
  whileInView: "show" as const,
  viewport: { once: true, amount: 0.2 },
};

function StoreBadge({ store }: { store: "apple" | "google" }) {
  return (
    <div className="inline-flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.04] px-5 py-3 opacity-70">
      {store === "apple" ? (
        <svg viewBox="0 0 384 512" className="h-6 w-6 fill-white">
          <path d="M318.7 268c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C71.4 141 16 184.6 16 273.5c0 26.3 4.8 53.5 14.4 81.5 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-92.9zM262.1 90.1c27.3-32.4 24.8-61.9 24-72.1-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.5 26.1 2 49.9-11.4 69.5-34.3z" />
        </svg>
      ) : (
        <svg viewBox="0 0 512 512" className="h-6 w-6">
          <path fill="#34d399" d="M48 59.5C40.5 65.7 36 75.3 36 86.4v339.2c0 11.1 4.5 20.7 12 26.9l198-196.5L48 59.5z" />
          <path fill="#CCFF00" d="M380 232L300 186 246 256l54 70 80-46c16-9 16-39 0-48z" />
          <path fill="#60a5fa" d="M48 59.5L246 256 300 186 80 41c-12-7-23-3-32 18.5z" />
          <path fill="#f472b6" d="M48 452.5C57 474 68 478 80 471l220-125-54-70L48 452.5z" />
        </svg>
      )}
      <div className="text-left leading-tight">
        <div className="text-[9px] uppercase tracking-wider text-white/40">{store === "apple" ? "Download on the" : "Get it on"}</div>
        <div className="text-sm font-semibold text-white">{store === "apple" ? "App Store" : "Google Play"}</div>
      </div>
      <span className="ml-1 rounded-full bg-white/10 px-2 py-0.5 text-[8px] font-mono uppercase tracking-wider text-white/50">soon</span>
    </div>
  );
}

function Phone({ src, alt, className = "", rotate = "" }: { src: string; alt: string; className?: string; rotate?: string }) {
  return (
    <div
      className={`relative rounded-[2.2rem] border border-white/12 bg-[#0a0a0a] p-2 shadow-[0_30px_80px_rgba(0,0,0,0.7)] ${className}`}
      style={{ transform: rotate }}
    >
      <div className="absolute left-1/2 top-2.5 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-white/15" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={src} src={src} alt={alt} className="block w-full rounded-[1.7rem] fade-swap" />
    </div>
  );
}

const FEATURES = [
  { tag: "TOURISTS", title: "Pay in crypto, spend in Dirhams", body: "Arrive with USDT or ETH. Scan a merchant QR and pay in compliant AED — auto-converted on-chain, sub-second.", accent: "#CCFF00" },
  { tag: "MERCHANTS", title: "Settle instantly to your bank", body: "Receive AED the moment a tourist taps. Zero hardware, 0% fee, withdraw straight to a UAE IBAN.", accent: "#10b981" },
  { tag: "VAT", title: "5% refunds, tracked on-chain", body: "Every eligible purchase records VAT automatically. Tourists reclaim it; merchants stay PTSR-compliant.", accent: "#CCFF00" },
  { tag: "LOYALTY", title: "One token, every merchant", body: "Earn Safwah Loyalty (SFL) across partners. Redeem for AED discounts or gift it — instantly and free.", accent: "#10b981" },
];

const STEPS = [
  { num: "01", title: "Tourist scans a QR", desc: "At checkout, the merchant shows a SAFWAH QR. The tourist opens the app and scans it." },
  { num: "02", title: "Pays in USDT or ETH", desc: "The app swaps crypto to AED on Polygon in one tap — the tourist never thinks about exchange rates." },
  { num: "03", title: "Merchant receives AED", desc: "Dirhams land in the merchant's balance instantly, VAT is recorded, and loyalty is minted. Withdraw to bank anytime." },
];

export default function Home() {
  const [si, setSi] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSi((x) => (x + 1) % SCREENS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative min-h-screen bg-[#0c0c0c] text-[#ebebeb] overflow-x-hidden selection:bg-[#CCFF00] selection:text-black">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#CCFF00]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-[#10b981]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative w-full bg-[#0c0c0c] overflow-hidden flex flex-col min-h-screen">
        <div className="absolute inset-0 bg-grid pointer-events-none opacity-80" />
        <div className="absolute inset-0 bg-noise pointer-events-none" />

        <Header />

        {/* Hero */}
        <section className="relative z-10 pt-16 pb-10">
          <div className="w-full max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
            <div className="mb-7 flex justify-center">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(204,255,0,0.3)] bg-[rgba(204,255,0,0.05)] px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#CCFF00] backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#CCFF00] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#CCFF00]" />
                </span>
                Built on Polygon · PTSR-ready
              </span>
            </div>

            <h1 className="mx-auto mb-6 max-w-4xl font-sans font-extrabold tracking-[-0.04em] leading-[1.04] text-4xl sm:text-6xl xl:text-[5rem]">
              Pay in crypto.
              <br />
              <span className="bg-gradient-to-r from-[#CCFF00] via-[#10b981] to-white bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(204,255,0,0.25)]">
                Spend in Dirhams.
              </span>
            </h1>

            <p className="mx-auto mb-9 max-w-2xl text-lg leading-relaxed text-white/60 md:text-xl">
              SAFWAH is the crypto payment rail for UAE tourism. Tourists pay in USDT or ETH, merchants settle
              instantly in AED — with on-chain VAT refunds and loyalty baked in.
            </p>

            <div className="mb-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
              <Link
                href={TOURIST_URL}
                className="group relative flex items-center justify-center overflow-hidden rounded-full bg-[#CCFF00] px-8 py-4 text-sm font-black text-black shadow-[0_0_35px_rgba(204,255,0,0.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_45px_rgba(204,255,0,0.5)] active:scale-95"
              >
                <span className="relative z-10 flex items-center gap-2">Open the tourist app <span className="font-normal">→</span></span>
              </Link>
              <Link
                href={MERCHANT_URL}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/[0.07]"
              >
                I&apos;m a merchant <span className="font-normal text-white/50">→</span>
              </Link>
            </div>

            <div className="mb-14 flex items-center justify-center gap-3">
              <StoreBadge store="apple" />
              <StoreBadge store="google" />
            </div>

            {/* Phone mockups — real app screens */}
            <div className="relative mx-auto w-full max-w-4xl">
              <div className="absolute left-1/2 top-10 h-[70%] w-[60%] -translate-x-1/2 rounded-full bg-[#CCFF00]/10 blur-[130px]" />
              <div className="absolute bottom-0 left-1/3 h-[50%] w-[45%] rounded-full bg-[#10b981]/10 blur-[110px]" />
              <div className="relative flex items-end justify-center">
                <Phone src={SCREENS[(si + 2) % SCREENS.length]} alt="SAFWAH app" className="hidden w-[30%] sm:block animate-float" rotate="rotate(-9deg) translateY(28px)" />
                <Phone src={SCREENS[si]} alt="SAFWAH app" className="z-20 w-[58%] sm:w-[34%] animate-float-reverse" />
                <Phone src={SCREENS[(si + 1) % SCREENS.length]} alt="SAFWAH app" className="hidden w-[30%] sm:block animate-float" rotate="rotate(9deg) translateY(28px)" />
              </div>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="relative z-10 border-y border-white/5 py-8">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
            {[
              { v: "0%", l: "Merchant fee" },
              { v: "<1s", l: "Settlement" },
              { v: "5%", l: "VAT tracked" },
              { v: "AED", l: "Auto-settled" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-mono text-3xl font-bold text-[#CCFF00] md:text-4xl">{s.v}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-white/40">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <motion.section id="features" {...sectionMotion} className="relative z-10 py-20">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="mb-14 text-center">
              <span className="rounded-full border border-[#CCFF00]/20 bg-[#CCFF00]/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#CCFF00]">
                One rail, four pillars
              </span>
              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight md:text-5xl">
                Everything tourism payments need
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {FEATURES.map((f) => (
                <div key={f.tag} className="glass-panel group rounded-[2rem] p-8 transition-colors duration-300 hover:border-[#CCFF00]/30">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: f.accent }}>
                    {f.tag}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">{f.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/55">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* How it works */}
        <motion.section id="how" {...sectionMotion} className="relative z-10 border-t border-white/5 py-20">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="mb-14 text-center">
              <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">
                How it works
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Crypto in, Dirhams out — in one tap</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {STEPS.map((s) => (
                <div key={s.num} className="glass-panel rounded-[2rem] p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#CCFF00]/30 bg-[#CCFF00]/10 font-mono text-sm font-bold text-[#CCFF00]">
                    {s.num}
                  </div>
                  <h4 className="mt-5 text-lg font-bold text-white">{s.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* The apps */}
        <motion.section id="apps" {...sectionMotion} className="relative z-10 border-t border-white/5 py-20">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="mb-14 text-center">
              <span className="rounded-full border border-[#10b981]/20 bg-[#10b981]/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#10b981]">
                Two apps, one network
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Built for both sides of the counter</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <AppCard
                eyebrow="For tourists"
                title="SAFWAH Wallet"
                href={TOURIST_URL}
                cta="Open tourist app"
                shot="/shot-consumer-analytics.png"
                bullets={["Pay any merchant by QR", "Swap USDT · ETH → AED", "Reclaim 5% VAT automatically", "Earn & redeem loyalty (SFL)"]}
              />
              <AppCard
                eyebrow="For merchants"
                title="SAFWAH Merchant"
                href={MERCHANT_URL}
                cta="Open merchant app"
                shot="/shot-merchant-analytics.png"
                bullets={["Accept crypto, get AED instantly", "Phone-as-terminal QR checkout", "Withdraw to a UAE bank, 0% fee", "Live revenue & VAT analytics"]}
                accent="#10b981"
              />
            </div>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section {...sectionMotion} className="relative z-10 py-24">
          <div className="mx-auto w-full max-w-4xl px-6 text-center">
            <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">Ready to get paid in the future?</h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-white/55 md:text-lg">
              Join the merchants and travelers moving money across the UAE on SAFWAH — crypto-fast, Dirham-settled.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href={TOURIST_URL} className="rounded-full bg-[#CCFF00] px-8 py-4 text-sm font-black text-black shadow-[0_0_35px_rgba(204,255,0,0.35)] transition-all duration-300 hover:scale-105">
                Open the tourist app →
              </Link>
              <Link href={MERCHANT_URL} className="rounded-full border border-white/12 bg-white/[0.03] px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/[0.07]">
                Open the merchant app →
              </Link>
            </div>
          </div>
        </motion.section>

        <Footer />
      </div>
    </div>
  );
}

function AppCard({ eyebrow, title, href, cta, shot, bullets, accent = "#CCFF00" }: { eyebrow: string; title: string; href: string; cta: string; shot: string; bullets: string[]; accent?: string }) {
  return (
    <div className="glass-panel flex flex-col gap-6 overflow-hidden rounded-[2.5rem] p-8 md:flex-row md:items-center">
      <div className="flex-1">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>{eyebrow}</span>
        <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">{title}</h3>
        <ul className="mt-5 space-y-3">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-sm text-white/70">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
              {b}
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-black transition-all duration-300 hover:scale-105"
          style={{ backgroundColor: accent }}
        >
          {cta} →
        </Link>
      </div>
      <div className="relative w-full shrink-0 md:w-[40%]">
        <div className="absolute inset-0 rounded-[2rem] blur-[60px]" style={{ backgroundColor: `${accent}1a` }} />
        <div className="relative rounded-[1.8rem] border border-white/10 bg-[#0a0a0a] p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot} alt={title} className="block w-full rounded-[1.4rem]" />
        </div>
      </div>
    </div>
  );
}
