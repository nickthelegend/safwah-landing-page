"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const MERCHANT_URL = process.env.NEXT_PUBLIC_MERCHANT_URL || "http://localhost:3002";

const FEATURES = [
  { t: "Accept crypto, settle AED", d: "Take USDT or ETH from any customer — Dirhams land in your balance the moment they tap. 0% fee, no hardware." },
  { t: "Invoices", d: "Send a payment request; your client pays in crypto and AED settles to you, instantly. No entity abroad needed." },
  { t: "Payouts", d: "Pay suppliers, staff and contractors from your AED balance — to a UAE bank or a crypto wallet, same-day." },
  { t: "Corporate cards", d: "Issue virtual & physical cards, spend your AED balance anywhere Visa is accepted, and set limits per team." },
  { t: "Treasury", d: "Hold AED and digital dollars in one account, convert at on-chain rates, and earn on idle funds." },
  { t: "VAT & compliance", d: "On-chain 5% VAT records, AML/KYC screening and licensed custody — PTSR-ready out of the box." },
];

const STEPS = [
  { n: "01", t: "Show the QR", d: "Open the merchant app and display your SAFWAH QR at checkout." },
  { n: "02", t: "Customer pays", d: "They scan and pay in USDT or ETH — it's converted to AED on the spot." },
  { n: "03", t: "AED lands", d: "Your balance updates instantly. Withdraw to your bank whenever you want." },
];

const SHOTS = ["/shot-merchant-home.png", "/shot-merchant-pos.png", "/shot-merchant-analytics.png"];

export default function Business() {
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
            <span className="hero-anim font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">For business · B2B</span>
            <h1 className="hero-anim font-display mt-4 text-5xl text-ink sm:text-6xl xl:text-[4.75rem]">Accept crypto. Get Dirhams.</h1>
            <p className="hero-anim mt-6 max-w-lg text-lg leading-relaxed text-ink/55">
              Collect payments in crypto, settle instantly in AED, pay anyone, and spend on corporate
              cards — the operating account built for UAE business. No hardware, no borders, 0% fee.
            </p>
            <div className="hero-anim mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={MERCHANT_URL} className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-transform duration-300 hover:scale-[1.03]">Open merchant app →</Link>
              <Link href="/#how" className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/12 bg-paper px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-soft">See how it works</Link>
            </div>
            <div className="hero-anim mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-ink/40">
              <span>0% fee</span><span className="h-3 w-px bg-ink/15" />
              <span>Instant AED</span><span className="h-3 w-px bg-ink/15" />
              <span>No hardware</span><span className="h-3 w-px bg-ink/15" />
              <span>PTSR-ready</span>
            </div>
          </div>
          <div className="hero-anim relative mx-auto h-[380px] w-full max-w-[420px]">
            {SHOTS.map((src, i) => (
              <div
                key={src}
                className="absolute overflow-hidden rounded-[26px] border border-ink/10 bg-soft p-1.5 shadow-[0_30px_70px_-30px_rgba(19,19,22,0.4)]"
                style={{
                  width: "58%",
                  left: `${i * 20}%`,
                  top: `${i * 14}px`,
                  zIndex: i,
                  transform: `rotate(${(i - 1) * 4}deg)`,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="SAFWAH merchant" className="block w-full rounded-[20px]" />
              </div>
            ))}
          </div>
        </section>

        {/* features */}
        <section className="relative z-10 py-16">
          <div className="mx-auto w-full max-w-7xl px-6">
            <h2 className="reveal font-display max-w-2xl text-3xl text-ink md:text-5xl">One account to collect, hold, send and spend</h2>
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
            <h2 className="reveal font-display max-w-2xl text-3xl text-ink md:text-5xl">From tap to bank</h2>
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
            <h2 className="font-display text-4xl md:text-6xl">Start accepting crypto today.</h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-paper/60 md:text-lg">No hardware, no setup fees. Open the merchant app and show your first QR in minutes.</p>
            <div className="mt-9">
              <Link href={MERCHANT_URL} className="rounded-full bg-paper px-8 py-4 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]">Open merchant app →</Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
