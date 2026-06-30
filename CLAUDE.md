# Vetresa — CLAUDE.md

## Project Overview

Vetresa is the digital portfolio website for **Vetresa** and **VetresaFIV**, Colombian companies specializing in livestock reproductive biotechnology. The site targets Colombian cattle farmers and showcases services, proven results, and contact information.

**Contact:**
- WhatsApp: 312 289 61 14
- Instagram: @Vetresa_bovinos

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Astro 5 | Framework (static site, `output: 'static'`) |
| TailwindCSS 3 (via `@astrojs/tailwind`) | Styling — Astro integration |
| TypeScript (strict) | Language |
| Zod (via `astro/zod`) | Content schema validation |
| Markdown / MDX | Content format (MDX for blog) |
| `@astrojs/mdx` | MDX support |
| `@astrojs/sitemap` | Auto-generated sitemap |

---

## Folder Structure

```
src/
├── assets/             # Images and local fonts optimized by Astro
│   └── fonts/          # Local font files (only if using local font provider)
├── components/         # Atomic reusable UI components (Button, ServiceCard, etc.)
├── content/            # Markdown/MDX content files, organized by collection
│   ├── aboutPage/
│   ├── blog/
│   ├── contactPage/
│   ├── homePage/
│   ├── services/
│   └── testimonials/
├── contentSchemas/     # Zod schemas — imported by src/content.config.ts
│   └── common/         # Shared schema fragments (headMetaData.ts)
├── data/               # Static TypeScript data (contact.ts, etc.)
├── layouts/            # Layout components (wraps pages with NavBar + Footer)
├── pages/              # File-based routing (Astro reserved directory)
│   ├── blog/
│   └── servicios/
├── sections/           # Full-width page sections (Hero, Services, Contact, etc.)
├── styles/             # Global CSS
└── ui/                 # UI config (nav routes, etc.)
public/                 # Static unprocessed assets (favicon, OG images, robots.txt)
```

---

## Key Conventions

- **Path aliases:** Use `@/` for all imports (maps to `src/`). Example: `import Layout from '@/layouts/Layout.astro'`. Configured in `tsconfig.json`.
- **Content collections:** Defined in `src/content.config.ts` using the Astro v5 loader API (`glob`). Zod schemas live in `src/contentSchemas/` and are imported there. Do not define schemas inline in `content.config.ts`.
- **Layouts:** Every page uses `src/layouts/Layout.astro`, which wraps content with `<NavBar />` and `<Footer />`. Pass `title`, `description`, and optionally `ogImage`/`noindex` props.
- **Sections vs Components:**
  - `src/sections/` — Page-level sections that compose pages (Hero, ServicesSection, etc.). Accept a `content` prop.
  - `src/components/` — Atomic, reusable UI pieces (Button, ServiceCard, TestimonialCard, etc.).
- **Contact data:** Always import from `src/data/contact.ts`. Never hardcode phone numbers or social handles.
- **Nav routes:** Always import from `src/ui/nav.ts`. Never hardcode nav links inside components.
- **Styling:** TailwindCSS 3 utility classes only. Global base styles (resets, fonts, CSS variables) in `src/styles/global.css`. Uses `@tailwind base/components/utilities` directives (v3 syntax).
- **Fonts:** Never import fonts via `<link>` tags or `@import` in CSS. Use the experimental Fonts API in `astro.config.mjs` + `<Font />` in `Layout.astro`.
- **Images:** Use `src/assets/` for images that Astro should optimize. Use `public/` for assets that need a stable URL (favicon, OG images, PDFs). Do NOT put font files in `public/` — use `src/assets/fonts/` instead.
- **Blog posts:** `.mdx` files in `src/content/blog/`.
- **Language:** All site-facing content is in Spanish. HTML `lang="es"`.
- **SEO:** Every page's `<head>` is driven by `headMetaData` from the corresponding content collection entry. Canonical URL, OG, and Twitter meta are all set in `Layout.astro`.
- **Eyebrow decoration:** Centered eyebrows (e.g. Blog index, About) use two gold lines—one on each side of the text. Left-aligned eyebrows (e.g. Home, Services list, Service/Blog detail) use a single line on the left. Line: `w-6 h-[0.5px] bg-brand-gold`.

---

## Pages & Routes

| Route | File | Description |
|-------|------|-------------|
| `/` | `src/pages/index.astro` | Home — hero, services overview, results, purpose |
| `/nosotros` | `src/pages/nosotros.astro` | About Vetresa & VetresaFIV |
| `/servicios` | `src/pages/servicios/index.astro` | Services listing |
| `/servicios/[slug]` | `src/pages/servicios/[slug].astro` | Individual service detail |
| `/blog` | `src/pages/blog/index.astro` | Blog listing |
| `/blog/[slug]` | `src/pages/blog/[slug].astro` | Blog post |
| `/contacto` | `src/pages/contacto.astro` | Contact page |
| `/404` | `src/pages/404.astro` | 404 error page |

---

## Content Collections

| Collection | Loader | Description |
|------------|--------|-------------|
| `homePage` | `glob` | Single entry — landing page content |
| `aboutPage` | `glob` | Single entry — about page content |
| `services` | `glob` | One `.md` file per service |
| `blog` | `glob` | MDX blog posts |
| `contactPage` | `glob` | Single entry — contact page content |
| `testimonials` | `glob` | Client/producer testimonials |

---

## Services (9 total)

| Slug | Service |
|------|---------|
| `gerencia-programas-reproductivos` | Gerencia de programas reproductivos |
| `chequeos-reproductivos-ecografia` | Chequeos reproductivos con ecografía |
| `transferencia-embriones` | Transferencia de embriones |
| `inseminacion-artificial-iatf` | Inseminación Artificial a Tiempo Fijo (IATF) |
| `aspiracion-folicular` | Aspiración folicular |
| `maquila-embriones` | Maquila de embriones frescos y vitrificados |
| `venta-genetica` | Venta de genética de todas las razas |
| `capacitaciones` | Capacitaciones en técnicas de biotecnología |
| `software-ganadero` | Gestión de información con Software Ganadero |

---

## Dev Commands

```bash
npm run dev       # Start dev server at localhost:4321
npm run build     # Production build
npm run preview   # Preview production build
npx astro check   # TypeScript check for .astro files
```

---

## Pending (Design Phase)

- Set real production URL in `astro.config.mjs` (`site` field) and `public/robots.txt`
- Set Vetresa brand color in `src/styles/global.css` (`--color-brand`)
- Add fonts via the experimental Fonts API (`astro.config.mjs` → `experimental.fonts[]`, then `<Font />` in `Layout.astro`)
- Place local font files in `src/assets/fonts/` if using local provider
