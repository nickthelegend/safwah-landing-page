"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TOURIST_URL = process.env.NEXT_PUBLIC_TOURIST_URL || "http://localhost:3001";

const FEATURES = [
  { t: "Pay by QR", d: "Scan any SAFWAH merchant and pay in AED — no card, no cash, no terminal." },
  { t: "Convert as you spend", d: "USDT and ETH become Dirhams the instant you pay, on-chain in under a second." },
  { t: "5% VAT, refunded", d: "Every eligible purchase records VAT automatically. Reclaim it right from the app." },
  { t: "Loyalty everywhere", d: "Earn Safwah Loyalty (SFL) at every merchant. Redeem for AED discounts or gift it." },
  { t: "Your keys, your crypto", d: "Non-custodial by design. You hold your funds until the moment you choose to pay." },
  { t: "See every Dirham", d: "Live balances, spending analytics and a full receipt history — always to hand." },
];

const STEPS = [
  { n: "01", t: "Open & scan", d: "Point the app at the merchant's SAFWAH QR at checkout." },
  { n: "02", t: "Confirm in AED", d: "See the exact Dirham amount and rate, then pay in USDT or ETH." },
  { n: "03", t: "Walk away", d: "The merchant is paid instantly. VAT and loyalty are handled for you." },
];

export default function Personal() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);
      gsap.matchMedia().add(
        { reduce: "(prefers-reduced-motion: reduce)", ok: "(prefers-reduced-motion: no-preference)" },
        (mc) => {
          const reduce = mc.conditions?.reduce;
          gsap.from(".hero-anim", { opacity: 0, y: reduce ? 0 : 26, duration: reduce ? 0.3 : 0.9, stagger: 0.09, ease: "power3.out" });
          gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
            gsap.set(el, { opacity: 0, y: reduce ? 0 : 28 });
            ScrollTrigger.create({ trigger: el, start: "top 88%", once: true,
              onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: reduce ? 0.3 : 0.75, ease: "power3.out" }) });
          });
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative min-h-screen bg-paper text-ink overflow-x-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-grid-light" />
      <div className="relative flex min-h-screen flex-col">
        <Header />

        {/* hero */}
        <section className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-16 pb-14 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24">
          <div className="max-w-xl">
            <span className="hero-anim font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">For people · B2C</span>
            <h1 className="hero-anim font-display mt-4 text-5xl text-ink sm:text-6xl xl:text-[4.75rem]">Spend your crypto like a local.</h1>
            <p className="hero-anim mt-6 max-w-lg text-lg leading-relaxed text-ink/55">
              SAFWAH turns USDT and ETH into Dirhams the second you pay. Scan, confirm, done — with
              automatic VAT refunds and loyalty at every merchant. Wherever you are in the UAE, whether
              you live here or you&apos;re just visiting.
            </p>
            <div className="hero-anim mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={TOURIST_URL} className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-transform duration-300 hover:scale-[1.03]">Get the app →</Link>
              <Link href="/#how" className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/12 bg-paper px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-soft">See how it works</Link>
            </div>
          </div>
          <div className="hero-anim relative mx-auto w-full max-w-[300px]">
            <div className="relative overflow-hidden rounded-[28px] border border-ink/10 bg-soft p-2 shadow-[0_30px_70px_-30px_rgba(19,19,22,0.35)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/shot-consumer-home.png" alt="SAFWAH wallet" className="block w-full rounded-[22px]" />
            </div>
          </div>
        </section>

        {/* features */}
        <section className="relative z-10 py-16">
          <div className="mx-auto w-full max-w-7xl px-6">
            <h2 className="reveal font-display max-w-2xl text-3xl text-ink md:text-5xl">Everything you need to pay in crypto</h2>
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <div key={f.t} className="reveal premium-card p-7">
                  <h3 className="font-display text-xl text-ink">{f.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* steps */}
        <section className="relative z-10 border-t border-ink/[0.07] bg-soft py-16">
          <div className="mx-auto w-full max-w-7xl px-6">
            <h2 className="reveal font-display max-w-2xl text-3xl text-ink md:text-5xl">Three taps, done</h2>
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {STEPS.map((s) => (
                <div key={s.n} className="reveal premium-card p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-mono text-sm font-bold text-paper">{s.n}</div>
                  <h4 className="font-display mt-5 text-lg text-ink">{s.t}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* cta */}
        <section className="relative z-10 px-6 py-16">
          <div className="reveal mx-auto max-w-6xl rounded-[32px] bg-ink px-8 py-20 text-center text-paper">
            <h2 className="font-display text-4xl md:text-6xl">Your crypto, spendable today.</h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-paper/60 md:text-lg">Download SAFWAH and pay at any partner merchant across the UAE.</p>
            <div className="mt-9">
              <Link href={TOURIST_URL} className="rounded-full bg-paper px-8 py-4 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]">Get the app →</Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
