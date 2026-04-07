# DESIGN SYSTEM — Baraem Al Ain School

## Design Inspiration

Reference: [Univaze — University Landing Page UI Kit](https://elements.envato.com/university-landing-page-4UNENX2) by pixslides

Key design decisions taken from the reference:
- Deep navy (`#0B1F3A`) hero with full-bleed background image + gradient overlay
- Pink/magenta (`#C8185A`) animated marquee ticker strip below hero
- White content sections alternating with light blue-grey (`#F4F7FB`)
- Teal (`#1A9E8F`) as the primary CTA/action color
- Gold/amber (`#F5A623`) as the accent/decorative color
- Stats bar embedded in the hero bottom edge
- Programs section as an interactive accordion with dark active state
- Split layout sections (image + text, 50/50)
- Dark navy CTA section with "Begin Your Journey" headline

---

## Token System

All tokens live in `src/lib/tokens.ts` and are wired as CSS custom properties in `src/app/globals.css`.

### Colors

| Variable | Hex | Usage |
|---|---|---|
| `--brand-primary` | `#0B1F3A` | Hero bg, footer, headings, dark sections |
| `--brand-primary-dark` | `#071529` | Hover on primary |
| `--brand-secondary` | `#1A9E8F` | CTAs, links, active states, section labels |
| `--brand-secondary-light` | `#22C5B3` | Hover on secondary |
| `--brand-accent` | `#F5A623` | Gold lines, badges, accordion arrow, marquee dots |
| `--brand-bg-alt` | `#F4F7FB` | Alternating section backgrounds |
| `--brand-muted` | `#6B7A99` | Secondary text, labels |
| `--brand-card-border` | `#E4EAF4` | Card borders, dividers |
| Marquee strip | `#C8185A` | Pink/magenta — hardcoded in Marquee.tsx only |

### Rules
- Never use raw hex in components — always `var(--brand-*)` or Tailwind semantic classes
- Exception: the marquee pink `#C8185A` is a one-off decorative element

---

## Typography

Fonts loaded via `next/font/google` in `layout.tsx`:

| Role | Font | Variable |
|---|---|---|
| Heading | Geist Sans | `var(--font-geist-sans)` |
| Body | Geist Sans | `var(--font-geist-sans)` |
| Mono | Geist Mono | `var(--font-geist-mono)` |

### Scale
- `text-[11-12px]` — labels, badges, uppercase tags
- `text-[13-14px]` — nav links, captions, secondary text
- `text-[15-16px]` — body copy, card text
- `text-xl / text-2xl` — card headings (h3)
- `text-3xl / text-4xl` — section headings (h2)
- `text-5xl / text-6xl / text-7xl` — hero headline (h1)

---

## Spacing System

Standard section padding: `py-20 md:py-24` (via `<Section>` component)
Container max-width: `1200px` with `px-5 sm:px-8 lg:px-10`

---

## Component System

| Component | Location | Purpose |
|---|---|---|
| `Container` | `ui/container.tsx` | Max-width wrapper, horizontal padding |
| `Section` | `ui/section.tsx` | Vertical padding, bg variants (alt/dark) |
| `Heading` | `ui/heading.tsx` | h1–h4 with enforced scale |
| `Text` | `ui/text.tsx` | Body copy, muted/light variants |
| `Card` | `ui/card.tsx` | Surface with border, hover lift |
| `Badge` | `ui/badge.tsx` | Tags, categories (primary/accent/muted/outline) |
| `Button` | `ui/button.tsx` | shadcn/ui — default/outline/ghost/link |

---

## Page Section Order

1. `<Navbar>` — fixed white nav, logo + links + CTA
2. `<Hero>` — full-screen dark navy, headline, stats bar
3. `<Marquee>` — pink animated ticker strip
4. `<About>` — split layout, school image + text + highlights
5. `<Programs>` — accordion with stats (98%, NO.1, 2.5M)
6. `<Features>` — 6-card icon grid on alt background
7. `<Gallery>` — masonry grid with real school photos
8. `<NewsSection>` — 3-card news grid
9. `<CTA>` — dark navy "Begin Your Journey" section
10. `<Footer>` — dark navy 5-column footer

---

## Animation Strategy

All animations use `motion/react` (Motion for React):

- **Hero content**: staggered `y: 24 → 0` with `opacity: 0 → 1`, delays 0–0.55s
- **Stats bar**: slides up with `delay: 0.5`
- **Marquee**: infinite `x: 0% → -50%` loop, `duration: 28s`
- **Scroll sections**: `whileInView` with `viewport={{ once: true }}`, `y: 28 → 0`
- **Card stagger**: `delay: i * 0.07`
- **Programs accordion**: `AnimatePresence` height animation, `duration: 0.28s`
- **Gallery images**: `scale: 0.96 → 1` on scroll entry, hover `scale(1.05)`
- **Navbar dropdown**: `y: 8 → 0`, `scale: 0.97 → 1`, `duration: 0.15s`

---

## Asset Migration

All real assets from the original HTML project are in `public/images/`:

```
public/images/
  hero-bg.avif          ← front side of school (hero background)
  hero-bg-2.webp        ← secondary background (CTA section)
  school-front.jpg      ← school building (About section)
  school-2.avif         ← school photo
  school-3.avif         ← school photo
  principal.png         ← principal photo
  logo/
    logo.png            ← school logo
    logo-alt.avif       ← alternate logo
  events/
    1–6.avif            ← event photos (Gallery section)
  life/
    1–6.jpg             ← life at school photos
    carousel-1–6.avif   ← carousel images
    kg-1–5.jpg          ← kindergarten photos
```

---

## Future Development Guidelines

1. **No inline styles** — Tailwind classes or `var(--brand-*)` only
2. **No raw colors** — always reference design tokens
3. **New sections** → `src/components/sections/`
4. **New primitives** → `src/components/ui/`
5. **New pages** → `src/app/<route>/page.tsx` (App Router)
6. **Mobile first** — base styles are mobile, scale up with `sm:` `md:` `lg:`
7. **Images** — always use `next/image` with `fill` + `sizes` prop
8. **Animations** — keep durations 0.4–0.7s, use `once: true` for scroll triggers
