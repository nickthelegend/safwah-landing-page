"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TOURIST_URL = process.env.NEXT_PUBLIC_TOURIST_URL || "http://localhost:3001";
const MERCHANT_URL = process.env.NEXT_PUBLIC_MERCHANT_URL || "http://localhost:3002";

const SHOTS = [
  "/shot-consumer-home.png",
  "/shot-merchant-home.png",
  "/shot-consumer-analytics.png",
  "/shot-merchant-pos.png",
  "/shot-merchant-analytics.png",
];

const STATS = [
  { big: "0%", label: "Fee to pay or get paid" },
  { big: "0.8s", label: "Average settlement time" },
  { big: "300+", label: "Crypto wallets accepted" },
  { big: "5%", label: "VAT tracked on-chain" },
];

/* ---------- marquee tile row ---------- */
function Wall({ imgs, dir = "l", dur = 64 }: { imgs: string[]; dir?: "l" | "r"; dur?: number }) {
  const tiles = [...imgs, ...imgs];
  return (
    <div className="marquee">
      <div className={`marquee-track marquee-${dir}`} style={{ ["--dur" as string]: `${dur}s` }}>
        {tiles.map((src, i) => (
          <div key={i} className="shot-tile h-[300px] w-[142px] sm:h-[360px] sm:w-[170px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="object-top" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();

      mm.add(
        { reduce: "(prefers-reduced-motion: reduce)", ok: "(prefers-reduced-motion: no-preference)" },
        (mc) => {
          const reduce = !!mc.conditions?.reduce;

          /* hero entrance is pure CSS (.hero-rise) — no GSAP needed */

          /* fade-up reveals */
          gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
            gsap.set(el, { opacity: 0, y: reduce ? 0 : 40 });
            ScrollTrigger.create({
              trigger: el, start: "top 88%", once: true,
              onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: reduce ? 0.3 : 0.9, ease: "power3.out" }),
            });
          });

          /* scale-in showcases (scrub) */
          gsap.utils.toArray<HTMLElement>(".scale-in").forEach((el) => {
            if (reduce) { gsap.set(el, { opacity: 1, scale: 1 }); return; }
            gsap.set(el, { opacity: 0, scale: 0.85 });
            gsap.to(el, {
              opacity: 1, scale: 1, ease: "none",
              scrollTrigger: { trigger: el, start: "top 88%", end: "top 46%", scrub: true },
            });
          });

          /* pinned, scrubbed stats cycle */
          const stats = gsap.utils.toArray<HTMLElement>(".pin-stat");
          if (reduce) {
            gsap.set(".stats-stack", { height: "auto" });
            gsap.set(stats, { position: "relative", autoAlpha: 1, y: 0, marginBottom: 40 });
          } else if (stats.length) {
            gsap.set(stats, { autoAlpha: 0, y: 40 });
            gsap.set(stats[0], { autoAlpha: 1, y: 0 });
            const tl = gsap.timeline({
              scrollTrigger: { trigger: ".stats-pin", start: "top top", end: "+=" + stats.length * 320, pin: true, scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true },
            });
            for (let i = 1; i < stats.length; i++) {
              tl.to(stats[i - 1], { autoAlpha: 0, y: -40, duration: 0.5 });
              tl.fromTo(stats[i], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "<0.15");
              tl.to({}, { duration: 0.5 });
            }
          }

          /* recalc after screenshots load */
          const imgs = Array.from(root.current!.querySelectorAll("img"));
          let pending = imgs.length;
          const done = () => { if (--pending <= 0) ScrollTrigger.refresh(); };
          imgs.forEach((im) => { if (im.complete) done(); else { im.addEventListener("load", done); im.addEventListener("error", done); } });
          const t1 = setTimeout(() => ScrollTrigger.refresh(), 900);
          const t2 = setTimeout(() => ScrollTrigger.refresh(), 2000);
          return () => { clearTimeout(t1); clearTimeout(t2); };
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative bg-paper text-ink overflow-x-hidden">
      <Header />

      {/* ================= HERO ================= */}
      <section className="hero-rise mx-auto flex max-w-5xl flex-col items-center px-6 pt-[13vh] pb-16 text-center">
        <span className="hero-anim inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-paper px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-live" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
          </span>
          Now live across the UAE
        </span>

        <h1 className="hero-anim display display-hero mt-7 text-ink">
          Crypto in. Dirhams out.
        </h1>

        <p className="hero-anim subtle mx-auto mt-6 max-w-xl text-lg md:text-xl">
          Pay with USDT or ETH anywhere in the UAE — merchants settle instantly in AED. On-chain VAT
          refunds and loyalty built in. One rail, both sides of the counter.
        </p>

        <div className="hero-anim mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <Link href={TOURIST_URL} className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-transform duration-300 hover:scale-[1.03] active:scale-95">
            Get the app <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
          <Link href="/business" className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/12 bg-paper px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-soft">
            For business <span className="text-ink/40">→</span>
          </Link>
        </div>

        <a href={`${TOURIST_URL}/live`} className="hero-anim mt-6 inline-flex items-center gap-2 font-mono text-xs text-ink/50 transition-colors hover:text-ink">
          <span className="relative flex h-1.5 w-1.5"><span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-live" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" /></span>
          Try the live on-chain demo — real transactions on Polygon Amoy →
        </a>
      </section>

      {/* ================= SCREENSHOT WALL ================= */}
      <section className="space-y-5 py-6">
        <Wall imgs={SHOTS} dir="l" dur={70} />
        <Wall imgs={[...SHOTS].reverse()} dir="r" dur={58} />
      </section>

      {/* ================= PINNED STATS ================= */}
      <section className="stats-pin relative">
        <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <p className="reveal font-mono text-[11px] uppercase tracking-[0.24em] text-ink/45">One rail that moves money</p>
          <div className="stats-stack relative mt-8 h-[13rem] w-full max-w-3xl">
            {STATS.map((s) => (
              <div key={s.label} className="pin-stat absolute inset-0 flex flex-col items-center justify-center">
                <div className="display display-xl text-ink">{s.big}</div>
                <div className="mt-3 text-base uppercase tracking-wide text-ink/45 md:text-lg">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SHOWCASE 1 ================= */}
      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="reveal display display-lg text-ink">Pay in seconds.</h2>
        <p className="reveal subtle mx-auto mt-5 max-w-lg text-lg">
          Scan the merchant&apos;s QR, confirm the exact Dirham amount, and pay in crypto. No card, no cash, no terminal.
        </p>
        <div className="scale-in mx-auto mt-14 max-w-[300px]">
          <div className="premium-card overflow-hidden p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/shot-consumer-home.png" alt="SAFWAH wallet — pay by QR" className="block w-full rounded-[18px]" />
          </div>
        </div>
      </section>

      {/* ================= SHOWCASE 2 ================= */}
      <section className="bg-soft py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="reveal display display-lg text-ink">Settle straight to your bank.</h2>
          <p className="reveal subtle mx-auto mt-5 max-w-lg text-lg">
            Merchants receive AED the moment a customer taps — no hardware, 0% fee, withdraw to a UAE IBAN whenever you like.
          </p>
          <div className="scale-in mx-auto mt-14 max-w-[300px]">
            <div className="premium-card overflow-hidden p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/shot-merchant-home.png" alt="SAFWAH merchant — instant AED" className="block w-full rounded-[18px]" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRIPLET ================= */}
      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="reveal display display-lg text-ink">One tap, fully handled.</h2>
        <p className="reveal subtle mx-auto mt-5 max-w-lg text-lg">Every payment does more than move money.</p>
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            { t: "VAT refunded", d: "5% recorded on-chain automatically, ready to reclaim." },
            { t: "Loyalty earned", d: "Safwah Loyalty (SFL) at every merchant, redeemable for AED." },
            { t: "Receipt saved", d: "A full, verifiable history — always in your pocket." },
          ].map((f) => (
            <div key={f.t} className="reveal premium-card p-8 text-left">
              <h3 className="display text-2xl text-ink">{f.t}</h3>
              <p className="subtle mt-3 text-sm leading-relaxed">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WALL 2 ================= */}
      <section className="py-6">
        <Wall imgs={[SHOTS[2], SHOTS[4], SHOTS[0], SHOTS[3], SHOTS[1]]} dir="l" dur={62} />
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="reveal display display-xl text-ink">Get paid in the future.</h2>
        <p className="reveal subtle mx-auto mt-6 max-w-lg text-lg md:text-xl">
          People and businesses are already moving money across the UAE on SAFWAH.
        </p>
        <div className="reveal mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href={TOURIST_URL} className="rounded-full bg-ink px-8 py-4 text-sm font-semibold text-paper transition-transform duration-300 hover:scale-[1.03]">
            Get the app →
          </Link>
          <Link href={MERCHANT_URL} className="rounded-full border border-ink/12 bg-paper px-8 py-4 text-sm font-semibold text-ink transition-colors hover:bg-soft">
            Open the merchant app →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
