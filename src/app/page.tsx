"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingNav } from "@/components/layout/floating-nav";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  QrCode, Wallet, Landmark, ShieldCheck, KeyRound, Eye, Globe2,
  Link2, Zap, TrendingUp, Check, ArrowDown, Sparkles,
} from "lucide-react";

const TOURIST_URL = process.env.NEXT_PUBLIC_TOURIST_URL || "http://localhost:3001";
const MERCHANT_URL = process.env.NEXT_PUBLIC_MERCHANT_URL || "http://localhost:3002";

/* ---------------- reusable bits ---------------- */
function Eyebrow({ children, pill = false, center = false }: { children: React.ReactNode; pill?: boolean; center?: boolean }) {
  if (pill) {
    return (
      <span className={`eyebrow-pill ${center ? "mx-auto" : ""}`}>
        <span className="dot-live" />
        <span className="eyebrow !tracking-[0.18em]">{children}</span>
      </span>
    );
  }
  return <span className={`eyebrow block ${center ? "text-center" : ""}`}>{children}</span>;
}

function PopCard({
  color, label, title, body, icon, num,
}: {
  color: string; label?: string; title: string; body: string;
  icon?: React.ReactNode; num?: string;
}) {
  return (
    <div className={`pop ${color} p-7`}>
      {num ? <span className="badge-num mb-8">{num}</span> : icon ? <span className="chip mb-8">{icon}</span> : null}
      {label && <div className="card-label mb-2.5">{label}</div>}
      <h3 className="card-title">{title}</h3>
      <p className="card-body mt-2.5">{body}</p>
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
          gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
            gsap.set(el, { opacity: 0, y: reduce ? 0 : 34 });
            ScrollTrigger.create({
              trigger: el, start: "top 88%", once: true,
              onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: reduce ? 0.3 : 0.8, ease: "power3.out" }),
            });
          });
          const t = setTimeout(() => ScrollTrigger.refresh(), 600);
          return () => clearTimeout(t);
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative overflow-x-hidden">
      <Header />
      <FloatingNav />

      {/* ================= HERO ================= */}
      <section className="canvas-hero relative">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-36 pb-24 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:pt-40 lg:pb-28">
          <div className="rise">
            <Eyebrow pill>USDT → AED, ON POLYGON</Eyebrow>
            <h1 className="display d-hero mt-6">
              Pay in crypto.<br />Settle in <span className="hl">dirhams.</span>
            </h1>
            <p className="lead mt-6 max-w-md text-lg">
              Hold real value, pay any UAE merchant by name or QR, and they receive AED instantly.
              No seed phrase to memorise, no gas to think about — money that finally makes sense.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={TOURIST_URL} className="btn-dark">Get the app <span aria-hidden>↗</span></a>
              <a href="#how" className="btn-ghost">How it works</a>
            </div>
            <a href={`${TOURIST_URL}/live`} className="eyebrow mt-7 inline-flex items-center gap-2 !tracking-[0.14em] transition-opacity hover:opacity-60">
              <span className="dot-live" /> Try the live on-chain demo →
            </a>
          </div>

          {/* floating receipt cards */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="receipt-dark floaty p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] receipt-mute">Your balance</div>
              <div className="mt-2 font-mono text-4xl font-semibold">AED 4,528.00</div>
              <div className="mt-1 font-mono text-[13px] receipt-mute">1,232.50 USDT · on Polygon</div>
              <div className="mt-5 rounded-2xl bg-white/[0.06] p-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] receipt-mute">Send to</div>
                <div className="mt-1 text-lg font-semibold">souk.safwah</div>
              </div>
            </div>

            <div className="pop pop-paper floaty absolute -bottom-14 -right-2 w-64 p-5" style={{ animationDelay: "1.2s" }}>
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1f9d46]"><Check size={13} color="#fff" strokeWidth={3} /></span>
                <span className="card-label !text-[0.62rem]">Received</span>
              </div>
              <div className="mt-2 text-2xl font-bold text-ink">+AED 250.00</div>
              <div className="mt-1 font-mono text-[11px] text-ink/50">settled in 0.8s · cafe.safwah</div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40 lg:flex">
          <span className="flex items-center gap-2 text-ink/70"><span className="h-1.5 w-1.5 rounded-full bg-ink" /> Pay by name</span>
          <span>Scan to pay</span>
          <span>VAT refund</span>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="how" className="canvas-cream">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="display d-xl reveal mt-4">Set up in <span className="hl">a minute.</span></h2>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="reveal"><PopCard color="pop-mint" num="01" title="Connect a wallet" body="Reown-powered sign-in with 300+ wallets or a social login. No seed phrase to write down." /></div>
            <div className="reveal"><PopCard color="pop-butter" num="02" title="Pay by name or QR" body="Send to souk.safwah, not a long string of characters. Or scan the merchant's QR and confirm." /></div>
            <div className="reveal"><PopCard color="pop-lavender" num="03" title="They settle in AED" body="The merchant receives Dirhams instantly, with VAT and loyalty recorded on-chain." /></div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES / WHAT YOU GET ================= */}
      <section id="features" className="canvas-hero">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center md:px-10">
          <Eyebrow center>What you get</Eyebrow>
          <h2 className="display d-xl reveal mx-auto mt-4 max-w-4xl">
            Everything money <span className="hl">should already do.</span>
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-6 text-left md:grid-cols-2 lg:grid-cols-4">
            <div className="reveal"><PopCard color="pop-mint" icon={<Wallet size={22} />} label="Hold" title="Real dirhams." body="Hold AED-backed value on Polygon, yours to spend or send, any time." /></div>
            <div className="reveal"><PopCard color="pop-coral" icon={<QrCode size={22} />} label="Pay" title="Send to a name." body="Type cafe.safwah, hit pay, it lands in under a second. Gas is on us." /></div>
            <div className="reveal"><PopCard color="pop-lavender" icon={<TrendingUp size={22} />} label="Earn" title="Loyalty grows." body="Earn SFL at every merchant, redeemable for AED — automatic and always yours." /></div>
            <div className="reveal"><PopCard color="pop-butter" icon={<Landmark size={22} />} label="Refund" title="VAT, on-chain." body="Your 5% tourist VAT refund is tracked on-chain and ready to reclaim." /></div>
          </div>
        </div>
      </section>

      {/* ================= WAYS TO PAY ================= */}
      <section className="canvas-cream">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <h2 className="display d-xl reveal">Every way to <span className="hl">move money.</span></h2>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="reveal"><PopCard color="pop-coral" icon={<QrCode size={22} />} label="Scan to pay" title="Tap, scan, paid." body="Point your camera at a merchant QR and pay in a tap. Money moves the moment you confirm." /></div>
            <div className="reveal"><PopCard color="pop-mint" icon={<Link2 size={22} />} label="Invoices" title="Bill by a link." body="Merchants send a claimable invoice as a link. The customer opens it and pays in seconds." /></div>
            <div className="reveal"><PopCard color="pop-lavender" icon={<Zap size={22} />} label="Settlement" title="Straight to IBAN." body="Sweep settled AED to a UAE bank account whenever you like — 0% fee, no hardware." /></div>
          </div>
        </div>
      </section>

      {/* ================= GLOBAL / UAE ================= */}
      <section id="global" className="canvas-hero">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-24 md:px-10 lg:grid-cols-2">
          <div>
            <Eyebrow pill>Built for the emirates</Eyebrow>
            <h2 className="display d-xl reveal mt-6">Spend crypto across the <span className="hl">UAE.</span></h2>
            <p className="lead reveal mt-6 max-w-md text-lg">
              Pay a souk in Dubai, a café in Abu Dhabi, or a driver in Sharjah — settled to a name,
              across the counter, and it lands in under a second. Stablecoin transfers on Polygon cost next to nothing.
            </p>
          </div>
          <div className="relative mx-auto grid h-80 w-80 place-items-center">
            <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-ink/15" />
            <div
              className="flex items-center justify-center rounded-full bg-[#15300c] text-6xl"
              style={{ width: 210, height: 210 }}
            >
              🌍
            </div>
            {[
              { t: "souk.safwah", cls: "pop-mint", style: { top: -6, left: "50%", transform: "translateX(-50%)" } },
              { t: "driver.safwah", cls: "pop-lavender", style: { top: "42%", right: -30 } },
              { t: "cafe.safwah", cls: "pop-coral", style: { bottom: 4, left: "18%" } },
            ].map((h) => (
              <span
                key={h.t}
                className={`floaty pop absolute ${h.cls} whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[12px] font-medium text-ink`}
                style={h.style}
              >
                {h.t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EARN ================= */}
      <section id="earn" className="canvas-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-24 md:px-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Put dirhams to work</Eyebrow>
            <h2 className="display d-xl reveal mt-4">Your money works <span className="hl">while it waits.</span></h2>
            <p className="lead reveal mt-6 max-w-md text-lg">
              Idle balances earn loyalty and on-chain rewards automatically. Always liquid, always yours —
              spend or withdraw any time.
            </p>
            <ul className="reveal mt-7 space-y-3">
              {["Loyalty accrues automatically", "Stays fully spendable", "Redeem for AED whenever"].map((b) => (
                <li key={b} className="flex items-center gap-3 text-ink/75">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1f9d46]"><Check size={14} color="#fff" strokeWidth={3} /></span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="receipt-dark reveal p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] receipt-mute">Your balance</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#caffb8]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#caffb8]">
                <Sparkles size={11} /> Earning
              </span>
            </div>
            <div className="mt-3 font-mono text-4xl font-semibold">AED 4,207.45</div>
            <div className="mt-1 font-mono text-[13px] receipt-mute">SFL + rewards · always withdrawable</div>
            <svg viewBox="0 0 300 90" className="mt-6 w-full">
              <polyline points="0,78 50,70 100,72 150,54 200,44 250,30 300,18" fill="none" stroke="#caffb8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </section>

      {/* ================= TRUST ================= */}
      <section className="canvas-hero">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <Eyebrow>Safe by design</Eyebrow>
          <h2 className="display d-xl reveal mt-4">Built to be <span className="hl">trusted.</span></h2>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="reveal"><PopCard color="pop-butter" icon={<KeyRound size={22} />} label="You hold the keys" title="Non-custodial." body="Your funds are yours by design. SAFWAH can't move them — you're always in control." /></div>
            <div className="reveal"><PopCard color="pop-mint" icon={<ShieldCheck size={22} />} label="On-chain proof" title="Verifiable." body="Every payment, VAT record, and loyalty point is settled and provable on Polygon." /></div>
            <div className="reveal"><PopCard color="pop-lavender" icon={<Eye size={22} />} label="Compliant" title="Quiet, not hidden." body="Your activity stays private to you and above board — the way real money should be." /></div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA (dark) ================= */}
      <section id="faq" className="canvas-dark">
        <div className="mx-auto max-w-4xl px-6 py-28 text-center md:px-10">
          <Eyebrow center>On Polygon now</Eyebrow>
          <h2 className="display d-hero reveal mx-auto mt-5 max-w-3xl">
            Money that moves like a <span className="hl">message.</span>
          </h2>
          <p className="lead reveal mx-auto mt-6 max-w-lg text-lg">
            People and businesses are already moving Dirhams across the UAE on SAFWAH. Your turn.
          </p>
          <div className="reveal mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={TOURIST_URL} className="btn-lime btn-dark">Get the app <ArrowDown size={16} className="-rotate-90" /></a>
            <a href={MERCHANT_URL} className="btn-ghost !border-white/25 !text-[#f2f4f2] hover:!bg-white/10">Open the merchant app</a>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 font-mono text-[12px] text-[#f2f4f2]/45">
            <Globe2 size={13} /> Powered by Polygon · settles in under a second
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
