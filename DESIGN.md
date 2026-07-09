# SAFWAH — Design System

The SAFWAH visual language, adapted from **[talise.io](https://www.talise.io/)**: a warm,
premium fintech look built on a light green → cream canvas, very dark-green ink, a single
lime highlight, and heavy uppercase display type. Tokens below were sampled directly from
the live Talise site and re-pointed to SAFWAH's content (UAE · AED · USDT · Polygon).

This file is the source of truth. When theming any surface (landing, web dashboards, mobile),
map these tokens into that platform's theme layer — don't hand-pick new colors per screen.

---

## 1. Color tokens

| Token            | Hex        | Role |
|------------------|------------|------|
| `ink`            | `#15300C`  | Primary text, buttons, ink on light surfaces (very dark green) |
| `ink-soft`       | `#2F4A24`  | Softened ink for secondary copy |
| `paper`          | `#F7FCF2`  | Cream — text/detail on dark surfaces |
| `cream`          | `#FBF3EA`  | Warm paper — alternating light section base |
| `base`           | `#0A0E0B`  | Near-black green — dark sections + app (mobile) chrome |
| `lime`           | `#CAFFB8`  | **Signature** — highlighter behind key words + accents |
| `mint`           | `#B6F5A0`  | Pastel pop-card |
| `coral`          | `#F58A6E`  | Pastel pop-card |
| `lavender`       | `#C7B2F0`  | Pastel pop-card |
| `butter`         | `#F5D688`  | Pastel pop-card |
| `live`           | `#1F9D46`  | Live/success status dot, check marks |

**Hero canvas** (the signature background):
```css
background: radial-gradient(120% 90% at 12% -5%, #E6F9D6 0%, #F7FCF2 46%, #FFEEDE 100%);
```

**Light / dark rhythm:** sections alternate between the hero gradient, flat `cream`, and a
`base` dark section (used for the final CTA on the landing, and as the default canvas for the
mobile app). Dark surfaces flip text to `#F2F4F2`.

---

## 2. Typography

| Role     | Family              | Usage |
|----------|---------------------|-------|
| Display  | **Hanken Grotesk**  | Weight **800**, `text-transform: uppercase`, `letter-spacing: -0.03em`, `line-height: 0.96`. All big headlines. |
| Body/UI  | **DM Sans**         | 400–700. Paragraphs, card titles, buttons. (Talise uses Google Sans; DM Sans is the free stand-in.) |
| Mono     | **JetBrains Mono**  | Eyebrows, amounts, addresses, handles, metadata. Uppercase + `letter-spacing: ~0.2em` for labels. |

Display sizes: `d-hero` `clamp(2.9rem, 8vw, 6.5rem)` · `d-xl` `clamp(2.3rem, 5.6vw, 4.4rem)` · `d-lg` `clamp(1.7rem, 3.4vw, 2.7rem)`.

**Lime highlight** — wrap the key phrase of a headline in the lime block; it clones across
line breaks:
```css
.hl { background:#CAFFB8; color:#15300C; padding:0.01em 0.15em; border-radius:0.1em;
      -webkit-box-decoration-break: clone; box-decoration-break: clone; }
```

---

## 3. Components

- **Pop-card** — the core surface. Pastel fill (`mint`/`coral`/`lavender`/`butter`), radius `22px`,
  1px `rgba(16,29,11,.14)` border, and a **solid offset drop-shadow** `5px 8px 0 0 #101D0B`
  (lifts to `8px 12px 0` on hover). Carries either a numbered badge (`01`/`02`/`03`) or an icon chip,
  a mono `card-label`, a bold `card-title`, and a muted `card-body`.
- **Buttons (pill):** `btn-dark` (ink fill, cream text) · `btn-ghost` (transparent, ink text, faint border)
  · `btn-lime` (lime fill, ink text). All fully rounded, `translateY(-2px)` on hover.
- **Eyebrow:** mono, uppercase, `0.22em` tracking, `#4A6B3A`. Optional white pill (`eyebrow-pill`)
  with a leading live dot.
- **Receipt card (dark):** `#14300A` fill, cream text, mono numerals — for balances / confirmations.
- **Floating nav:** frosted white pill fixed at bottom-center; section links + a dark "Get the app" cta.
- **Icon chip:** 44px rounded-square, `rgba(16,29,11,.1)` bg, ink icon (lucide-react).
- **Number badge:** 40px ink rounded-square, cream mono numeral.

---

## 4. Where it lives

- **Landing** (`safwah-landing-page`): `src/app/globals.css` holds every token + component class;
  `src/app/layout.tsx` loads the three fonts; `src/app/page.tsx` composes the sections.
- **Web dashboards** (`safwah-app`, `safwah-merchant-app`): map the same tokens into each app's
  `src/app/globals.css` (they already theme via CSS vars).
- **Mobile** (`safwah-app-expo`, `safwah-merchant-app-expo`): the app runs the **dark** variant —
  `base` canvas, `paper` text, `lime` accents, mono metadata. See `constants/Colors.ts` / `constants/theme.ts`.

## 5. Voice

Plain, confident, lower-case sentence copy in the body; SHOUTED uppercase in the display.
Name things by what the user does ("Get the app", "Pay by name"), consistent across the flow.
Money is concrete: `AED 4,528.00`, `souk.safwah`, `settled in 0.8s`.
