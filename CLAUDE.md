# AGI Solution — Project Documentation for Claude Code

## Overview

AGI Solution is a premium AI-first technology company website built with Next.js 15. The site showcases three core services: AI-Powered Web Development, Intelligent Automation, and Custom AI Agents. The company is co-founded by **Tahir** (CEO) and **Ehtisham** (CTO), based in Pakistan.

The site is designed to be a high-conversion marketing website with a sleek, modern aesthetic — pure black dark mode, clean white light mode, no neon/blue/cyan colors anywhere except the brand logo.

---

## Tech Stack

| Layer        | Technology                    | Version   |
|-------------|-------------------------------|-----------|
| Framework   | Next.js (App Router)          | 16.2.1    |
| React       | React                         | 19.2.4    |
| Language    | TypeScript                    | ^5        |
| Styling     | Tailwind CSS                  | ^4        |
| CSS Method  | Tailwind v4 + CSS variables   | —         |
| Theming     | next-themes                   | ^0.4.6    |
| Icons       | lucide-react                  | ^1.7.0    |
| Animations  | Custom CSS keyframes          | —         |
| Motion      | framer-motion (available)     | ^12.38.0  |
| Database    | PostgreSQL via Prisma          | ^7.6.0    |
| Fonts       | Inter + Plus Jakarta Sans     | Google    |
| Deployment  | Vercel (planned)              | —         |

### Dev Commands

```bash
npm run dev      # Start dev server (default port 3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## Project Structure

```
agi-solution-app/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout (fonts, ThemeProvider, PageLoader)
│   ├── page.tsx                # Home page — composes all sections
│   ├── globals.css             # 🎨 ALL design tokens & CSS utilities live here
│   ├── favicon.ico
│   ├── about/                  # /about page
│   ├── blog/                   # /blog page
│   ├── case-studies/           # /case-studies page
│   ├── contact/                # /contact page (has form → API)
│   ├── services/               # /services page
│   └── api/                    # API routes (contact form, etc.)
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Fixed navbar with scroll-aware styling
│   │   └── Footer.tsx          # Site footer with columns + newsletter
│   │
│   ├── sections/               # Home page sections (order matches page.tsx)
│   │   ├── HeroSection.tsx     # Full-screen hero with video background
│   │   ├── TrustedBySection.tsx # Partner logo marquee (2 rows, images)
│   │   ├── ServicesSection.tsx  # Tab-based service showcase (3 services)
│   │   ├── ImpactSection.tsx    # Animated counter stats (4 cards)
│   │   ├── CaseStudiesSection.tsx # Project cards (placeholder content)
│   │   ├── TransformationSection.tsx # Traditional vs AI comparison table
│   │   ├── TechStackSection.tsx # Filterable tech grid (5 categories)
│   │   ├── TeamSection.tsx      # Team member cards with photos
│   │   ├── BlogPreviewSection.tsx # Blog post cards (placeholder)
│   │   └── CTABannerSection.tsx # Final call-to-action section
│   │
│   └── ui/                     # Reusable UI primitives
│       ├── Badge.tsx           # Pill badge component (5 variants)
│       ├── Button.tsx          # Button component (4 variants, 3 sizes)
│       ├── Card.tsx            # Base card wrapper
│       ├── PageLoader.tsx      # Full-screen typing animation loader
│       ├── SectionTitle.tsx    # Standardized section header (label + title + subtitle)
│       └── ThemeToggle.tsx     # Dark/light mode toggle button
│
├── lib/
│   ├── constants.ts            # 📦 ALL site content/data lives here
│   └── db.ts                   # Prisma client singleton
│
├── prisma/
│   └── schema.prisma           # Database schema (Contact, CaseStudy, BlogPost, Newsletter)
│
├── public/
│   ├── videos/
│   │   └── hero-bg.mp4        # Hero section background video
│   ├── images/
│   │   ├── team/              # Team photos: tahir.png, ehtisham.png
│   │   ├── partners/          # Partner/tech logos (140×48px PNGs)
│   │   └── case-studies/      # Case study images (placeholder)
│   └── icons/                 # Misc icons
│
├── .env.local                 # Environment variables (DATABASE_URL)
├── next.config.ts             # Next.js config (remote image patterns)
├── tsconfig.json              # TypeScript config
├── postcss.config.mjs         # PostCSS (Tailwind v4)
└── eslint.config.mjs          # ESLint config
```

---

## Design System

### Color Philosophy

**NO neon, cyan, or blue colors** are used anywhere in the site (except the brand logo gradient in the Header, which is intentionally kept). The entire design uses:
- **Light mode**: White backgrounds, black text, gray accents
- **Dark mode**: Pure black (`#000000`) backgrounds, white text, charcoal cards

### CSS Variables (defined in `globals.css`)

#### Light Mode (`:root`)
```
--bg-primary:     #ffffff      (page background)
--bg-secondary:   #f8fafc      (alternating section bg)
--bg-card:        #f1f5f9      (card backgrounds)
--bg-card-hover:  #e2e8f0      (card hover state)
--border:         rgba(0,0,0,0.06)
--border-strong:  rgba(0,0,0,0.10)
--text-primary:   #0f172a      (headings, body text)
--text-secondary: #64748b      (subtitles, descriptions)
--accent-blue:    #475569      (subtle accent)
--accent-cyan:    #334155      (subtle accent)
```

#### Dark Mode (`.dark`)
```
--bg-primary:     #000000      (PURE BLACK)
--bg-secondary:   #0a0a0a      (near-black)
--bg-card:        #141414      (charcoal cards)
--bg-card-hover:  #1c1c1c      (card hover)
--border:         rgba(255,255,255,0.08)
--border-strong:  rgba(255,255,255,0.15)
--text-primary:   #ffffff      (white text)
--text-secondary: #a1a1aa      (gray text)
--accent-blue:    #e2e8f0      (light gray accent)
--accent-cyan:    #ffffff      (white accent)
```

### Key CSS Utilities

| Class              | Purpose                                          |
|--------------------|--------------------------------------------------|
| `.glass-card`      | Card with bg, border, shadow, blur backdrop       |
| `.gradient-text`   | Text with `--accent-gradient` background clip     |
| `.dot-grid`        | Dot pattern background overlay                    |
| `.hover-lift`      | Hover effect: translateY(-4px) + glow shadow      |
| `.section-padding` | Responsive vertical padding (5rem → 6rem → 7rem)  |
| `.animate-marquee` | Horizontal scroll animation (25s loop)            |
| `.animate-float`   | Floating up/down animation                        |

### Typography

- **Headlines**: `Plus Jakarta Sans` (var `--font-jakarta`), extrabold
- **Body text**: `Inter` (var `--font-inter`)
- Both loaded via `next/font/google` in `layout.tsx`

### Icon Gradients (for icon circles/badges)

Since we removed blue/cyan, icon backgrounds use adaptive gray gradients:
```
from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400
```
Icon text uses `text-white dark:text-gray-900` to remain visible on both modes.

---

## Component Architecture

### Layout Components

#### `Header.tsx`
- **Fixed position**, transparent on hero, blurred bg on scroll
- **Scroll-aware**: Nav links and CTA button change style when scrolled
- **Not scrolled (on hero)**: White text, glass CTA, no bg on active link
- **Scrolled**: Theme-colored text, solid CTA, bg-card on active link  
- Contains desktop nav, mobile drawer, Services dropdown with submenu
- **NOTE**: The Header still uses the blue-to-cyan brand gradient for the logo icon — this is intentional branding

#### `Footer.tsx`
- 4-column layout: Company, Services, Resources, Contact
- Newsletter signup form
- Social links + copyright
- Same `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` container

### Section Components (Home Page Order)

1. **HeroSection** — Full-screen with `hero-bg.mp4` video background, centered text, floating stat cards, dual CTAs, scrolling ticker
2. **TrustedBySection** — Two-row infinite marquee of partner logos (images from `/public/images/partners/`). Logos are 110×48px, scale up 125% on hover
3. **ServicesSection** — Left tab rail (3 services) + right detail panel. Data from `lib/constants.ts`
4. **ImpactSection** — 4 animated counter stat cards with IntersectionObserver trigger
5. **CaseStudiesSection** — 3-column grid of case study cards (currently placeholder content)
6. **TransformationSection** — 3-column comparison table (Traditional vs AGI)
7. **TechStackSection** — Filterable grid with 5 categories (AI/ML, Frontend, Backend, Database, Cloud)
8. **TeamSection** — 2-column grid of team cards with real photos from `/public/images/team/`
9. **BlogPreviewSection** — 3-column grid of blog post cards (placeholder content)
10. **CTABannerSection** — Final CTA with headline, subtext, and two action buttons

### UI Primitives

#### `SectionTitle.tsx`
Every section uses this for consistent headers:
```tsx
<SectionTitle
  label="WHAT WE BUILD"         // uppercase pill badge
  title="AI Services That "     // main heading
  highlight="Deliver Results"   // highlighted portion (text-secondary color)
  subtitle="Description text"   // paragraph below
  center={true}                 // default: centered
/>
```
- The label badge uses `border-[var(--border)] bg-[var(--bg-card)]` — soft, subtle, NOT harsh black

#### `Button.tsx`
4 variants: `primary` (solid bg), `secondary` (outlined), `ghost`, `outline`
3 sizes: `sm`, `md`, `lg`
All use `--text-primary` / `--bg-primary` for color, no blue/cyan.

#### `PageLoader.tsx`
Full-screen typing animation ("AGI Solution" types out character by character).
- Uses `mounted` state check to prevent hydration mismatch
- Phases: `typing` → `hold` → `exit` → `done`
- Children of `LoaderProvider` only render after loader completes
- Background is pure `bg-black`

---

## Container Strategy

**ALL sections** use a uniform centered container:
```tsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
```
This ensures:
- Content never touches the edges
- Consistent horizontal alignment across all sections
- Responsive padding (16px → 24px → 32px)

Sections alternate backgrounds between `bg-[var(--bg-primary)]` and `bg-[var(--bg-secondary)]` for visual rhythm.

---

## Data Layer

### `lib/constants.ts`

ALL site content is centralized here:
- `services[]` — 3 service objects with id, icon, title, tagline, description, features[], cta, color
- `stats[]` — 4 impact numbers
- `team[]` — Team member data (name, title, bio, image path, social links)
- `caseStudies[]` — 3 placeholder case studies (set `placeholder: true`)
- `techStack{}` — 5 categories, each with 6 tools (name + emoji icon)
- `transformation[]` — 5 rows of traditional vs AGI comparison
- `tickerItems[]` — 7 service keywords for hero ticker
- `navLinks[]` — 5 navigation links

### Prisma Schema (`prisma/schema.prisma`)

Database models (PostgreSQL):
- **Contact** — name, email, company?, service?, message
- **CaseStudy** — title, slug, description, industry, result, image, tags[], content, featured
- **BlogPost** — title, slug, excerpt, content, coverImage, tags[], published
- **Newsletter** — email (unique)

Connection string in `.env.local` as `DATABASE_URL`.

---

## Partner Logo System

Partner/technology logos display in the `TrustedBySection` marquee.

### Image Specifications
- **Dimensions**: 140px wide × 48px tall
- **Format**: PNG with transparent background
- **Location**: `/public/images/partners/`
- **Displayed at**: 110×48px (slightly smaller), scales to 125% on hover

### Expected File Names
```
openai.png, langchain.png, aws.png, vercel.png, supabase.png,
nextjs.png, postgresql.png, docker.png, langgraph.png, huggingface.png,
claude.png, gemini.png, python.png, typescript.png, redis.png, pinecone.png
```

### Fallback
If any image fails to load, it falls back to `/images/partners/placeholder.png`.

---

## Theme System

Managed by `next-themes`:
- Default theme: `dark`
- Attribute: `class` (adds `.dark` to `<html>`)
- Toggle: `ThemeToggle.tsx` component in Header
- `suppressHydrationWarning` on both `<html>` and `<body>` to prevent hydration errors from browser extensions (like Speechify) and next-themes script injection

---

## Known Issues & Notes

1. **Service colors in `constants.ts`** still reference `from-blue-600 to-cyan-500` etc. — these are used for the icon gradient backgrounds in ServicesSection. The actual rendered gradients were bulk-replaced to `from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400` in the component files, but the `constants.ts` color field is NOT used for rendering directly by most sections (they read `current.color` as a class string). If adding new services, use gray gradient classes, not blue/cyan.

2. **Placeholder content** — Case studies, blog posts, and some team data are placeholders. Replace content in `lib/constants.ts`.

3. **Partner logos** — Currently using a placeholder image (ehtisham.png copied). Upload real 140×48px PNGs to `/public/images/partners/`.

4. **Contact form API** — The `/app/api/` directory has contact form handling. Requires `DATABASE_URL` in `.env.local` to be set up with a PostgreSQL database and `npx prisma db push` to create tables.

5. **Hero video** — `/public/videos/hero-bg.mp4` must exist. If missing, the hero section shows a black background (video element fails silently).

6. **Header is special** — The Header component still uses `from-blue-600 to-cyan-500` gradient for the brand logo icon and `from-blue-600/20 to-cyan-500/20` for the dropdown dot. This is intentional branding — do NOT remove it.

---

## Style Rules for New Code

When creating new components or pages:

1. **No blue or cyan Tailwind classes** — Use `gray-*` scale or CSS variables
2. **Use CSS variables** — `var(--text-primary)`, `var(--bg-card)`, etc. instead of hardcoded colors
3. **Container wrapping** — Always use `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
4. **Section pattern** — Wrap in `<section className="section-padding bg-[var(--bg-primary)]">` or `bg-[var(--bg-secondary)]`
5. **Use SectionTitle** — For any section header, use the `<SectionTitle>` component
6. **Icon circles** — Use `from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400` with `text-white dark:text-gray-900` for the icon color
7. **Cards** — Use `glass-card rounded-2xl` class + `hover-lift` for hover effect
8. **Fonts** — Headlines: `font-[var(--font-jakarta)]`, Body: default (Inter)
9. **Animations** — Available: `animate-fadeInUp`, `animate-marquee`, `animate-float`, `animate-scaleIn`
10. **No gradient-text for headings** — Use `text-[var(--text-secondary)]` for highlights instead

---

## Deployment Notes

- **Platform**: Vercel (recommended, project is Next.js)
- **Build**: `npm run build` — ensure zero errors
- **Env vars needed**: `DATABASE_URL` (PostgreSQL connection string)
- **Database setup**: `npx prisma generate && npx prisma db push`
- **Images**: All in `/public/` — served statically by Next.js
- **Video**: `hero-bg.mp4` is ~791KB, served from `/public/videos/`

---

## Quick Reference

| What                      | Where                                              |
|--------------------------|-----------------------------------------------------|
| All site content          | `lib/constants.ts`                                  |
| Design tokens / CSS vars  | `app/globals.css` (lines 1–42)                      |
| Home page layout          | `app/page.tsx`                                      |
| Root layout + fonts       | `app/layout.tsx`                                    |
| Section header component  | `components/ui/SectionTitle.tsx`                    |
| Navbar                   | `components/layout/Header.tsx`                       |
| Theme toggle             | `components/ui/ThemeToggle.tsx`                      |
| Loading animation        | `components/ui/PageLoader.tsx`                       |
| Partner logos             | `public/images/partners/` (140×48px PNGs)           |
| Team photos              | `public/images/team/` (tahir.png, ehtisham.png)     |
| Hero video               | `public/videos/hero-bg.mp4`                          |
| Database schema          | `prisma/schema.prisma`                               |
| Environment variables    | `.env.local`                                         |
