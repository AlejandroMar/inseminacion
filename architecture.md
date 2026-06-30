Architecture
Content Management System
The project uses Astro's content collections located in src/content/ with corresponding schemas in src/contentSchemas/. Collections include:

homePage - Main landing page content
aboutPage - About doctor page content
services - Individual service pages (e.g., cataract surgery, blepharoplasty)
blog - Blog posts
contactPage - Contact page content
testimonials - Patient testimonials
Page Structure
Pages in src/pages/ follow Astro's file-based routing
Main layout in src/layouts/Layout.astro includes NavBar and Footer
Sections in src/sections/ contain reusable page components (Hero, Services, Contact, etc.)
Each section accepts colorScheme and content props
Component Organization
src/components/ - Reusable UI components (buttons, cards, etc.)
src/sections/ - Page sections with specific layouts and content
Components follow Astro component patterns with frontmatter and template sections
Content Schema Pattern
Content schemas define the structure for markdown files. Each schema uses Zod validation and includes:

headMetaData - SEO metadata (title, description, etc.)
Section-specific content structures (hero, services, testimonials, etc.)
Styling
TailwindCSS 3(latest version) with custom configuration
Global styles in src/styles/global.css
Prettier configured with Astro and TailwindCSS plugins
Contact Information
Centralized contact data in src/data/contact.ts with TypeScript interfaces for consistency across components.

Development Notes
Content is managed through markdown files with YAML frontmatter
Images stored in src/assets/ and public/ directories
uses Mdx for blog posts