# Skill: new-astro-project

> **Purpose:** Scaffold a complete Astro 5 project boilerplate from scratch.
> **Stack:** Astro 5 · TailwindCSS 3 or 4 · TypeScript · Zod content schemas · MDX
>
> When ready to use as a real Claude Code skill, save this file as:
> `.claude/commands/new-astro-project.md`

---

## Invocation

```
/new-astro-project [project-name]
```

Example: `/new-astro-project mi-portafolio`

---

## Skill instructions (what Claude follows)

You are scaffolding a new Astro 5 static site. The project name is `$ARGUMENTS`.

If no name is given, ask before proceeding.

Work through the steps below in order. After completing each step, confirm before moving to the next.

---

## Step 1 — Gather requirements

Ask the user the following questions before writing any files:

1. **TailwindCSS version:** Which version of Tailwind do you want? (3 or 4)
2. **Site purpose:** What kind of site is this? (portfolio, blog, landing page, e-commerce, docs, other)
3. **Language:** What language is the site content in? (Provide the BCP 47 code, e.g. `en`, `es`, `pt-BR`, `fr`)
4. **Pages:** What top-level pages do you need? (e.g. Home, About, Services, Blog, Contact)
5. **Content collections:** Which pages will be driven by Markdown/MDX content collections? Which are static?
6. **Blog:** Does the site need a blog? (yes / no)
7. **Testimonials:** Does the site need a testimonials section? (yes / no)
8. **Contact info:** What is the primary contact method? (WhatsApp, email, form, etc.)
9. **Production URL:** What is the production domain? (e.g. `https://www.example.com`) — required for the sitemap.

Record the answers. Reference them throughout the rest of the steps.

---

## Step 2 — Initialize the project

Run:

```bash
npm create astro@latest [project-name] -- --template minimal --typescript strict --no-install --no-git
cd [project-name]
npm install
```

Then install Tailwind based on the version chosen in Step 1:

**Tailwind v3:**
```bash
npx astro add tailwind
```
This installs `@astrojs/tailwind` and adds it to `astro.config.mjs` automatically.

**Tailwind v4:**
```bash
npm install tailwindcss@latest @tailwindcss/vite@latest
```
No Astro integration needed — v4 uses a Vite plugin (configured in Step 13).

Then install MDX and sitemap:

```bash
npx astro add mdx
npx astro add sitemap
```

---

## Step 2b — TypeScript path aliases

Add the `@/` alias to `tsconfig.json` so imports can use `@/components/...` instead of relative paths:

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

After this, prefer `@/` imports everywhere (components, layouts, data, ui, etc.):

```ts
import { contact } from '@/data/contact';
import { navRoutesAndNames } from '@/ui/nav';
import Layout from '@/layouts/Layout.astro';
```

---

## Step 3 — Create the folder structure

Create these directories inside `src/`:

```
src/
├── assets/           # Images and local fonts optimized by Astro
│   └── fonts/        # Local font files (only if using local provider)
├── components/       # Atomic UI components (Button, Card, etc.)
├── content/          # Markdown/MDX content files per collection
├── contentSchemas/   # Zod schemas imported by content.config.ts
│   └── common/       # Shared schema fragments (headMetaData, etc.)
├── data/             # Static TypeScript data files (contact.ts, etc.)
├── ui/               # UI config (nav routes, etc.)
├── layouts/          # Layout wrappers (Layout.astro)
├── pages/            # File-based routing
├── sections/         # Full-width page sections (Hero, Footer, etc.)
└── styles/           # Global CSS
```

Also create `public/` at the root for unprocessed static assets (favicon, OG images, robots.txt).

Create `public/robots.txt` referencing the sitemap (replace the domain with the production URL from Step 1):

```
User-agent: *
Allow: /

Sitemap: https://www.example.com/sitemap-index.xml
```

**Note:** Do NOT place font files in `public/`. The experimental Fonts API copies them there at build time — putting them there manually results in duplicated files in the build output. Use `src/assets/fonts/` instead.

---

## Step 4 — Global styles

Create `src/styles/global.css` based on the Tailwind version chosen in Step 1:

**Tailwind v3:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --color-brand: #000000; /* replace with actual brand color */
}

html {
  scroll-behavior: smooth;
}

body {
  @apply font-sans text-gray-900 bg-white;
  /* DESIGN PHASE: set font-family via experimental Fonts API */
}
```

**Tailwind v4:**
```css
@import "tailwindcss";

:root {
  --color-brand: #000000; /* replace with actual brand color */
}

html {
  scroll-behavior: smooth;
}

body {
  /* DESIGN PHASE: set font-family via experimental Fonts API */
}
```

Import it in the root Layout (Step 10).

---

## Step 5 — Contact data

Create `src/data/contact.ts`. Ask the user for real values:

```ts
export const contact = {
  phone: "",         // e.g. "+1 555 000 0000"
  whatsapp: "",      // e.g. "https://wa.me/15550000000"
  email: "",         // e.g. "info@example.com"
  instagram: "",     // e.g. "https://instagram.com/handle"
  address: "",       // optional
} as const;
```

**Rule:** Every component that displays contact information must import from this file. Never hardcode contact details.

---

## Step 5b — Nav routes data

Create `src/ui/nav.ts`. Ask the user for the real page names and routes (derived from Step 1 answers). Include dropdown support for sections like Services that have sub-pages:

```ts
export type NavRoute = {
  name: string;
  route: string;
  dropdown?: { name: string; route: string }[];
};

export const navRoutesAndNames: NavRoute[] = [
  {
    name: "Home",
    route: "/",
  },
  {
    name: "Services",
    route: "/services",
    // Add a dropdown entry per service sub-page, if any
    dropdown: [
      // { name: "Service name", route: "/services/service-slug" },
    ],
  },
  // Add remaining pages from Step 1...
  {
    name: "Blog",
    route: "/blog",
  },
  {
    name: "Contact",
    route: "/contact",
  },
];
```

**Rule:** The `NavBar` component must always import from this file. Never hardcode nav links inside a component.

---

## Step 5c — Routes

Create `src/ui/routes.ts` with a typed `routes` const — one key per top-level route. This is the single source of truth for every route string used in sections, components, and pages.

```ts
export const routes = {
  home: '/',
  // add one key per top-level route, derived from Step 1 answers
  about: '/about',
  services: '/services',
  blog: '/blog',
  contact: '/contact',
  notFound: '/404',
} as const;
```

Name each key after the page in the project's language (e.g. `nosotros`, `servicios`, `contacto` for a Spanish site).

**Rule:** Never hardcode a path string in a component, section, or page. Always import `routes` from `@/ui`:

```ts
import { routes } from '@/ui';
```

Use it for static links:

```astro
<a href={routes.about}>Nosotros</a>
```

And as a base for dynamic sub-routes (detail pages):

```astro
href={`${routes.services}/${service.id}`}
href={`${routes.blog}/${post.id}`}
```

**Note:** `nav.ts` (Step 5b) keeps its own inline strings because it is only used by `NavBar` and `Footer`. All other files use `routes` from this file.

---

## Step 5d — Fonts (experimental Fonts API)

Scaffold the font infrastructure now. Fonts will be chosen and installed during the design phase — do not ask the user to pick fonts.

### What to do now:

1. Create the `src/assets/fonts/` directory (already in Step 3). Leave it empty — local font files go here when the design phase adds them.
2. In `astro.config.mjs` (Step 13), the `experimental.fonts` array is already stubbed — leave it with a commented example.
3. In `Layout.astro` (Step 10), leave a clearly marked comment where `<Font />` components will be added.
4. In `src/styles/global.css` (Step 4), add a placeholder CSS variable for the body font:

```css
body {
  /* font-family set during design phase via experimental Fonts API */
  font-family: sans-serif;
}
```

### How fonts get added later (design phase reference):

**Remote provider (Google, Fontsource, Bunny)** — add to `astro.config.mjs`:
```js
{
  provider: fontProviders.google(),
  name: "Inter",
  cssVariable: "--font-inter",
  weights: [400, 500, 700],
  styles: ["normal"],
  subsets: ["latin"],
}
```

**Local font files** — place `.woff2` files in `src/assets/fonts/`, then add to `astro.config.mjs`:
```js
{
  provider: fontProviders.local(),
  name: "CustomFont",
  cssVariable: "--font-custom",
  options: {
    variants: [
      { weight: 400, style: "normal", src: ["./src/assets/fonts/CustomFont-Regular.woff2"] },
      { weight: 700, style: "normal", src: ["./src/assets/fonts/CustomFont-Bold.woff2"] },
    ],
  },
}
```

Then for each font, add to `Layout.astro` inside `<head>`:
```astro
<Font cssVariable="--font-inter" preload />
```

And update `global.css`:
```css
body {
  font-family: var(--font-inter), sans-serif;
}
```

**Rule:** Never import fonts via a `<link>` tag or `@import` in CSS. Always use the experimental Fonts API.

---

## Step 6 — Common schema fragment

Create `src/contentSchemas/common/headMetaData.ts`:

```ts
import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';

export const headMetaData = ({ image }: SchemaContext) =>
  z.object({
    title: z.string(),
    description: z.string(),
    ogImage: image().optional(),
    noindex: z.boolean().optional(),
  });
```

This is reused by every page-level schema.

---

## Step 7 — Content schemas

For each content collection identified in Step 1, create a schema file in `src/contentSchemas/`.

### Always create: `homePageSchema.ts`

```ts
import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';
import { headMetaData } from './common/headMetaData';

export const homePageSchema = ({ image }: SchemaContext) =>
  z.object({
    headMetaData: headMetaData({ image }),
    heroTitle: z.string(),
    heroSubtitle: z.string(),
    heroCtaLabel: z.string(),
  });
```

### If blog was requested: `blogSchema.ts`

```ts
import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';
import { headMetaData } from './common/headMetaData';

export const blogSchema = ({ image }: SchemaContext) =>
  z.object({
    headMetaData: headMetaData({ image }),
    title: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string(),
    tags: z.array(z.string()).optional(),
  });
```

### If testimonials were requested: `testimonialsSchema.ts`

```ts
import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';

export const testimonialsSchema = (_ctx: SchemaContext) =>
  z.object({
    author: z.string(),
    location: z.string().optional(),
    body: z.string(),
    rating: z.number().min(1).max(5).optional(),
  });
```

### For each static page (About, Contact, etc.): create a `[page]Schema.ts`

Follow the same pattern — always include `headMetaData` plus any page-specific fields.

---

## Step 8 — Content config

Create `src/content.config.ts`. Import only the schemas that exist:

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { homePageSchema } from './contentSchemas/homePageSchema';
// import other schemas as needed...

const homePage = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/homePage' }),
  schema: homePageSchema,
});

// Add one defineCollection block per collection...

export const collections = {
  homePage,
  // add others...
};
```

**Rules:**
- Schemas are never defined inline here — always imported from `src/contentSchemas/`
- Blog collection uses `pattern: '**/*.mdx'`
- All others use `pattern: '**/*.md'`

---

## Step 9 — Seed content files

For each collection, create at least one placeholder `.md` / `.mdx` file so the glob loader does not warn on startup.

Place files at `src/content/[collectionName]/[slug].md`.

Frontmatter must satisfy the collection's Zod schema exactly.

---

## Step 9b — Cross-collection references on shared pages

When items from one collection appear on a *different* page (e.g. a curated set of services or testimonials shown on the home page), **do not fetch that collection directly on the host page**. Instead, store references inside the host page's own content entry and resolve them with `getEntries()`.

This keeps editorial control in the content layer: a content editor can change which items appear on the home page by editing a Markdown file, without touching code.

### 1 — Declare reference fields in the host page's schema

In the schema for the page that will *display* the items (e.g. `homePageSchema.ts`), import `reference` and declare the fields:

```ts
import { reference } from 'astro:content';

// inside z.object({}):
services: z.array(reference('services')),
testimonials: z.array(reference('testimonials')),
```

### 2 — List slugs in the host page's content file

In the corresponding `.md` frontmatter, list the IDs (file slugs, without extension) of the entries to show:

```yaml
services:
  - gerencia-programas-reproductivos
  - transferencia-embriones
  - inseminacion-artificial-iatf
testimonials:
  - andres-villalba
  - carlos-mendoza
```

Each value must match the filename (slug) of an entry in that collection.

### 3 — Resolve references in the page component

In the page's `.astro` file, import `getEntries`, destructure the reference arrays from the entry, and call `getEntries()` to load the full data:

```astro
---
import { getCollection, getEntries } from 'astro:content';

const [entry] = await getCollection('homePage');
const { services, testimonials } = entry.data;

const servicesList = await getEntries(services);
const testimonialsList = await getEntries(testimonials);
---

<ServicesSection content={servicesList} />
<TestimonialsSection content={testimonialsList} />
```

### When to use `getCollection()` directly instead

Only fetch a collection directly on a non-primary page when the selection is **automatic** (not editorial). The canonical example is "latest N blog posts" on the home page — no curator decides which posts appear, so no reference field is needed:

```astro
const latestPosts = (await getCollection('blog'))
  .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
  .slice(0, 3);
```

**Rule:** A human editor chooses *which specific items* appear → use `reference()` + `getEntries()`. Selection is automatic (latest, all, random) → use `getCollection()` directly.

---

## Step 10 — Root layout

Create `src/layouts/Layout.astro`:

```astro
---
import '@/styles/global.css';
// DESIGN PHASE: import { Font } from 'astro:assets';
import NavBar from '@/components/NavBar.astro';
import Footer from '@/components/Footer.astro';

interface Props {
  title: string;
  description: string;
  ogImage?: string;
  noindex?: boolean;
}

const { title, description, ogImage, noindex } = Astro.props;
const canonicalURL = new URL(Astro.url.pathname, Astro.site);
---

<!doctype html>
<html lang="[language code from Step 1 question 3]">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonicalURL} />
    {noindex && <meta name="robots" content="noindex" />}

    <!-- Open Graph -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content={canonicalURL} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    {ogImage && <meta property="og:image" content={ogImage} />}

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    {ogImage && <meta name="twitter:image" content={ogImage} />}

    <link rel="icon" href="/favicon.ico" />
    <!-- DESIGN PHASE: add one <Font cssVariable="--font-[name]" preload /> per font here -->
  </head>
  <body>
    <NavBar />
    <main>
      <slot />
    </main>
    <Footer />
  </body>
</html>
```

Set `lang` to the correct BCP 47 code for the language chosen in Step 1 (e.g. `"en"` for English, `"es"` for Spanish, `"pt-BR"` for Brazilian Portuguese). Do not leave a placeholder — ask the user if it wasn't answered.

---

## Step 11 — NavBar and Footer components

Create `src/components/NavBar.astro` and `src/components/Footer.astro` as minimal stubs. Import nav routes from `src/ui/nav.ts` (created in Step 5b).

```astro
---
// NavBar.astro stub
import { navRoutesAndNames } from '@/ui/nav';
---

<nav>
  {navRoutesAndNames.map(link => (
    <div>
      <a href={link.route}>{link.name}</a>
      {link.dropdown && (
        <ul>
          {link.dropdown.map(sub => (
            <li><a href={sub.route}>{sub.name}</a></li>
          ))}
        </ul>
      )}
    </div>
  ))}
</nav>
```

```astro
---
// Footer.astro stub
import { contact } from '@/data/contact';
---

<footer>
  <p>&copy; {new Date().getFullYear()}</p>
  {contact.instagram && <a href={contact.instagram}>Instagram</a>}
  {contact.whatsapp && <a href={contact.whatsapp}>WhatsApp</a>}
</footer>
```

---

## Step 12 — Pages

Create one `.astro` file in `src/pages/` for each page identified in Step 1.

Standard page pattern:

```astro
---
import { getCollection } from 'astro:content';
import Layout from '@/layouts/Layout.astro';

const [entry] = await getCollection('homePage');
const { headMetaData, heroTitle, heroSubtitle } = entry.data;
---

<Layout
  title={headMetaData.title}
  description={headMetaData.description}
>
  <!-- sections go here -->
</Layout>
```

For blog dynamic routes, create `src/pages/blog/index.astro` and `src/pages/blog/[slug].astro`:

```astro
---
// blog/[slug].astro
import { getCollection, render } from 'astro:content';
import Layout from '@/layouts/Layout.astro';

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map(post => ({ params: { slug: post.id }, props: { post } }));
}

const { post } = Astro.props;
const { Content } = await render(post);
const { headMetaData } = post.data;
---

<Layout title={headMetaData.title} description={headMetaData.description}>
  <Content />
</Layout>
```

If the site has a services (or similar) collection with individual pages, follow the same pattern at `src/pages/services/[slug].astro`:

```astro
---
// services/[slug].astro
import { getCollection, render } from 'astro:content';
import Layout from '@/layouts/Layout.astro';

export async function getStaticPaths() {
  const services = await getCollection('services');
  return services.map(s => ({ params: { slug: s.id }, props: { service: s } }));
}

const { service } = Astro.props;
const { Content } = await render(service);
const { headMetaData } = service.data;
---

<Layout title={headMetaData.title} description={headMetaData.description}>
  <Content />
</Layout>
```

Always create `src/pages/404.astro` regardless of the page list:

```astro
---
import Layout from '@/layouts/Layout.astro';
---

<Layout title="Page not found" description="The page you are looking for does not exist.">
  <h1>404 — Page not found</h1>
  <a href="/">Back to home</a>
</Layout>
```

---

## Step 13 — astro.config.mjs

Use the config that matches the Tailwind version chosen in Step 1:

**Tailwind v3:**
```js
import { defineConfig, fontProviders } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.example.com', // replace with production URL from Step 1
  integrations: [tailwind(), mdx(), sitemap()],
  output: 'static',
  experimental: {
    fonts: [
      // DESIGN PHASE: add font entries here.
      // Example (Google):
      // {
      //   provider: fontProviders.google(),
      //   name: "Inter",
      //   cssVariable: "--font-inter",
      //   weights: [400, 500, 700],
      //   styles: ["normal"],
      //   subsets: ["latin"],
      // },
    ],
  },
});
```

**Tailwind v4:**
```js
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.example.com', // replace with production URL from Step 1
  integrations: [mdx(), sitemap()],
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  experimental: {
    fonts: [
      // DESIGN PHASE: add font entries here.
      // Example (Google):
      // {
      //   provider: fontProviders.google(),
      //   name: "Inter",
      //   cssVariable: "--font-inter",
      //   weights: [400, 500, 700],
      //   styles: ["normal"],
      //   subsets: ["latin"],
      // },
    ],
  },
});
```

---

## Step 14 — CLAUDE.md

Create a `CLAUDE.md` at the project root documenting:

- Project purpose and audience
- Tech stack table
- Folder structure
- Key conventions (content collections, layout usage, contact data rule, styling rule)
- Pages & routes table
- Content collections table
- Dev commands (`npm run dev`, `npm run build`, `npm run preview`)

Use the project's own structure as a guide — cover everything another developer (or Claude) would need to work on the codebase without prior context.

---

## Step 15 — Final checks

1. Run `npx astro check` — fixes TypeScript errors in `.astro` files. Then run `npm run build` — fix any remaining errors before handing off.
2. Confirm all glob loaders have at least one matching file (no `[WARN] No files found` on startup).
3. Confirm `src/data/contact.ts` has no placeholder empty strings left unfilled.
4. Confirm `Layout.astro` uses the correct `lang` attribute.
5. Confirm `experimental.fonts` in `astro.config.mjs` has no placeholder comments left, and that every configured font has a matching `<Font />` in `Layout.astro`.
6. Confirm `site` in `astro.config.mjs` is set to the real production URL, not the placeholder.
7. Confirm `public/robots.txt` references the correct sitemap URL.
