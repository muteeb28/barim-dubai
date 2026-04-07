# Bareem Al Ain School — Official Website

The official website for **Bareem Al Ain School**, built with Next.js 15 (App Router), TypeScript, and Tailwind CSS. Designed to give prospective families, students, and staff a beautiful, modern experience.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Next.js 15](https://nextjs.org) | Framework (App Router) |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Tailwind CSS v4](https://tailwindcss.com) | Styling |
| [Motion for React](https://motion.dev) | Animations (`motion/react`) |
| [shadcn/ui](https://ui.shadcn.com) | Base UI primitives |
| [next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) | Geist Sans / Geist Mono |
| [next/image](https://nextjs.org/docs/app/building-your-application/optimizing/images) | Optimized images |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## Project Structure

```
bareem-nextjs/
├── public/
│   └── images/               # All static assets (photos, logo, events)
├── src/
│   ├── app/                  # Next.js App Router pages
│   │   ├── page.tsx          # Homepage
│   │   ├── layout.tsx        # Root layout (fonts, metadata)
│   │   ├── globals.css       # CSS custom properties + base styles
│   │   ├── about/
│   │   ├── admissions/
│   │   ├── programs/
│   │   ├── contact/
│   │   └── ...               # One folder per route
│   ├── components/
│   │   ├── Navbar.tsx        # Fixed top navigation
│   │   ├── PageShell.tsx     # Shared layout wrapper (Navbar + Footer)
│   │   ├── sections/         # Full-width page sections
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Programs.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── Marquee.tsx
│   │   │   ├── NewsSection.tsx
│   │   │   ├── ImageCarousel.tsx
│   │   │   ├── VideoSlider.tsx
│   │   │   ├── CTA.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/               # Reusable primitives
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── badge.tsx
│   │       ├── container.tsx
│   │       ├── section.tsx
│   │       ├── heading.tsx
│   │       └── text.tsx
│   └── lib/
│       ├── tokens.ts          # Design tokens (colors, spacing)
│       └── utils.ts           # Utility helpers (cn, etc.)
```

---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage with all main sections |
| `/about` | School history and mission |
| `/admissions` | Enrollment information |
| `/programs` | Academic programs overview |
| `/curriculum` | Curriculum details |
| `/kindergarten` | KG program |
| `/elementary` | Elementary program |
| `/middle-school` | Middle school program |
| `/high-school` | High school program |
| `/events` | School events |
| `/calendar` | Academic calendar |
| `/principal` | Message from the principal |
| `/history` | School history |
| `/teaching` | Teaching staff info |
| `/fees` | Fee structure |
| `/contact` | Contact page |
| `/login` | Parent/student login |
| `/bus-service` | Transportation info |
| `/timings` | School timings |
| `/virtual-admission` | Online admission form |
| `/withdrawal` | Withdrawal process |
| `/privacy` | Privacy policy |
| `/terms` | Terms of use |

---

## Design System

All design tokens are defined in [`src/lib/tokens.ts`](src/lib/tokens.ts) and exposed as CSS custom properties in [`src/app/globals.css`](src/app/globals.css).

### Colors

| Token | Hex | Usage |
|---|---|---|
| `--brand-primary` | `#0B1F3A` | Hero, footer, dark sections |
| `--brand-secondary` | `#1A9E8F` | CTAs, links, active states |
| `--brand-accent` | `#F5A623` | Gold badges, decorative lines |
| `--brand-bg-alt` | `#F4F7FB` | Alternating section backgrounds |
| `--brand-muted` | `#6B7A99` | Secondary text |
| `--brand-card-border` | `#E4EAF4` | Card borders |

> Always use `var(--brand-*)` or Tailwind semantic classes. Never use raw hex values in components.

### Homepage Section Order

1. `<Navbar>` — fixed white top nav
2. `<Hero>` — full-screen dark navy, headline + stats bar
3. `<Marquee>` — pink animated ticker strip
4. `<About>` — split layout, school image + text
5. `<Programs>` — accordion with stats
6. `<Features>` — 6-card icon grid
7. `<Gallery>` — masonry photo grid
8. `<NewsSection>` — 3-card news grid
9. `<CTA>` — dark navy call-to-action
10. `<Footer>` — 5-column footer

---

## Adding New Content

### New page
Create `src/app/<route>/page.tsx`. Use `<PageShell>` to get the Navbar and Footer automatically:

```tsx
import PageShell from "@/components/PageShell";

export default function MyPage() {
  return (
    <PageShell>
      {/* your content */}
    </PageShell>
  );
}
```

### New section
Add it to `src/components/sections/`. Use the `<Section>` and `<Container>` primitives for consistent spacing:

```tsx
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";

export default function MySection() {
  return (
    <Section>
      <Container>
        {/* content */}
      </Container>
    </Section>
  );
}
```

### New images
Drop files into `public/images/` and reference with `next/image`:

```tsx
import Image from "next/image";

<Image src="/images/my-photo.jpg" alt="..." fill sizes="..." />
```

---

## Development Rules

- **No inline styles** — use Tailwind classes or `var(--brand-*)` only
- **No raw hex colors** — always reference design tokens
- **Mobile first** — base styles are mobile, scale up with `sm:` `md:` `lg:`
- **Images** — always `next/image` with `fill` + `sizes`
- **Animations** — use `motion/react`, keep durations 0.4–0.7s, `once: true` for scroll triggers
- **New sections** → `src/components/sections/`
- **New primitives** → `src/components/ui/`
- **New pages** → `src/app/<route>/page.tsx`
