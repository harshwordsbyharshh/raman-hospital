# Architecture Specification

**Project:** Raman Superspeciality Hospital Website  
**Agency:** ÖTZI  
**Reference Documents:** [PRD.md](./PRD.md) | [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md)  

---

## 1. Architecture Objectives

Design a production-quality, static-first architecture that prioritizes:

- **Strong Technical SEO:** Pre-rendered semantic HTML, canonical URLs, structured data, XML sitemap, and `robots.txt`.
- **Fast Loading Performance:** Zero unnecessary runtime frameworks, optimized build-time images, and self-hosted fonts.
- **Maintainability & Reusability:** Clean separation between reusable UI components and hospital-specific configuration/data so the pattern scales to future ÖTZI commercial clients.
- **Responsive Design & Accessibility:** Mobile-first CSS Grid/Flexbox layouts targeting WCAG 2.2 AA.
- **Minimal JavaScript:** Static HTML/CSS by default; client-side JS strictly for essential interactions (such as mobile navigation).
- **Low Development & Operational Costs:** Zero backend servers, zero databases, and static hosting on Cloudflare Pages Free.

Avoid unnecessary abstraction, enterprise-level over-engineering, and premature optimization.

---

## 2. Finalized Technology Stack

| Technology | Responsibility |
| :--- | :--- |
| **Astro** | Static website framework & build pipeline |
| **TypeScript** | Type safety and structured content schemas |
| **Tailwind CSS** | Utility-first responsive styling |
| **Lucide** | Lightweight medical & UI icons |
| **Astro Image / Picture** | Build-time image optimization (`AVIF` / `WebP`) |
| **Astro Sitemap** | Automated XML sitemap generation |
| **Native CSS** | Simple transitions and `prefers-reduced-motion` support |
| **Git** | Local version control |
| **GitHub** | Private source code repository |
| **Cloudflare Pages** | Static production hosting & CDN |
| **Cloudflare Web Analytics** | Optional privacy-friendly website analytics |
| **Google Search Console** | Search indexing & performance monitoring |
| **Google Business Profile** | Local SEO alignment |

Use stable, mutually compatible package versions during implementation and verify installation steps against official documentation.

---

## 3. Architectural Approach

The website uses a **static-first, component-based architecture**. Every page is compiled at build time into static HTML, CSS, optimized images, and minimal client-side JavaScript, requiring no persistent application server.

### Build & Delivery Flow

```text
Verified hospital information
            |
            v
TypeScript configuration and content files
            |
            v
Reusable Astro components
            |
            v
Shared page layouts
            |
            v
Astro static build
            |
            v
dist/ production output
            |
            v
Cloudflare Pages CDN
            |
            v
Hospital website
```

### External Visitor Interactions

```text
Website visitor
      |
      |-- WhatsApp --> Hospital reception
      |-- Phone -----> Hospital reception
      |-- Maps ------> Google Maps directions
```

No patient information or medical records pass through any ÖTZI or hospital application server.

---

## 4. Rendering Strategy

Use Astro's default **static output** (`output: 'static'`):

- Pre-render every public website page into crawlable HTML at build time.
- **No** server-side rendering (SSR) at request time.
- **No** server islands or server actions.
- **No** runtime API endpoints (note: `src/pages/robots.txt.ts` is a build-time static file generator emitting `dist/robots.txt`, not a runtime API).
- **No** unnecessary component hydration (`client:*` directives avoided unless genuinely required).
- Use minimal vanilla JavaScript only for essential DOM interactions such as the accessible mobile navigation drawer.
- Keep `dist/` output portable across any static hosting provider.

---

## 5. Proposed Project Folder Structure

```text
raman-hospital/
|
|-- AGENTS.md
|-- BRAIN.md
|-- README.md
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- astro.config.mjs
|-- tsconfig.json
|
|-- docs/
|   |-- PRD.md
|   |-- DESIGN-SYSTEM.md
|   |-- ARCHITECTURE.md
|   |-- SEO.md
|
|-- references/
|   |-- branding/
|   |-- design/
|   |-- photography/
|
|-- public/
|   |-- favicon.svg
|   |-- _headers
|   |-- _redirects
|   |-- fonts/
|   |-- social/
|
|-- src/
|   |-- assets/
|   |   |-- branding/
|   |   |-- hospital/
|   |   |-- doctors/
|   |   |-- facilities/
|   |
|   |-- components/
|   |   |-- layout/
|   |   |   |-- Header.astro
|   |   |   |-- MobileNav.astro
|   |   |   |-- Footer.astro
|   |   |
|   |   |-- ui/
|   |   |   |-- Button.astro
|   |   |   |-- Container.astro
|   |   |   |-- SectionHeading.astro
|   |   |   |-- Breadcrumb.astro
|   |   |   |-- PageHero.astro
|   |   |
|   |   |-- hospital/
|   |   |   |-- DoctorCard.astro
|   |   |   |-- DoctorGrid.astro
|   |   |   |-- SpecialityCard.astro
|   |   |   |-- SpecialityGrid.astro
|   |   |   |-- FacilityCard.astro
|   |   |   |-- FacilitiesGrid.astro
|   |   |   |-- ContactPanel.astro
|   |   |
|   |   |-- sections/
|   |   |   |-- HeroSection.astro
|   |   |   |-- AboutPreview.astro
|   |   |   |-- SpecialitiesSection.astro
|   |   |   |-- DoctorsSection.astro
|   |   |   |-- FacilitiesSection.astro
|   |   |   |-- ContactSection.astro
|   |   |
|   |   |-- seo/
|   |       |-- SEOHead.astro
|   |       |-- StructuredData.astro
|   |
|   |-- config/
|   |   |-- hospital.ts
|   |   |-- navigation.ts
|   |   |-- site.ts
|   |
|   |-- data/
|   |   |-- doctors.ts
|   |   |-- specialities.ts
|   |   |-- facilities.ts
|   |   |-- openingHours.ts
|   |
|   |-- types/
|   |   |-- hospital.ts
|   |   |-- doctor.ts
|   |   |-- speciality.ts
|   |   |-- facility.ts
|   |
|   |-- layouts/
|   |   |-- BaseLayout.astro
|   |
|   |-- pages/
|   |   |-- index.astro
|   |   |-- about.astro
|   |   |-- specialities.astro
|   |   |-- contact.astro
|   |   |-- privacy.astro
|   |   |-- 404.astro
|   |   |-- robots.txt.ts
|   |
|   |-- styles/
|   |   |-- global.css
|   |
|   |-- utils/
|       |-- whatsapp.ts
|       |-- seo.ts
|       |-- schema.ts
|
|-- tests/
|
|-- dist/          # Generated production output
|-- node_modules/  # Installed dependencies
```

> [!NOTE]
> This structure is a blueprint, not a mandate to create every file upfront. Create files only when they have a genuine responsibility, avoiding empty abstractions or redundant utility wrappers.

---

## 6. Separation of Responsibilities

| Layer | Responsibility |
| :--- | :--- |
| **Pages (`src/pages/`)** | Compose `BaseLayout` and page sections, supply page-specific metadata and copy, and avoid duplicating UI logic. |
| **Components (`src/components/`)** | Handle presentation and minimal UI interaction via typed Astro props; never hard-code hospital-specific contact details or copy. |
| **Configuration (`src/config/`)** | Centralize hospital identity, address, reception phone/WhatsApp, canonical domain (when confirmed), and navigation links. |
| **Data (`src/data/`)** | Store typed arrays/records for doctors, specialities, facilities, and opening hours with explicit verification states. |
| **Utilities (`src/utils/`)** | Provide small, pure functions for WhatsApp URL construction, SEO metadata formatting, and JSON-LD schema generation. |
| **Styles (`src/styles/`)** | Centralize `:root` CSS design tokens and base typography/accessibility rules aligned with [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md). |

---

## 7. Routing Architecture

Implement **only** the approved routes via Astro file-based routing:

| URL | Source File | Responsibility |
| :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | Hospital homepage |
| `/about/` | `src/pages/about.astro` | Hospital overview and infrastructure |
| `/specialities/` | `src/pages/specialities.astro` | Medical specialities |
| `/contact/` | `src/pages/contact.astro` | Reception information and Google Maps directions |
| `/privacy/` | `src/pages/privacy.astro` | Website privacy information |
| `/404.html` | `src/pages/404.astro` | Custom error page (static output for Cloudflare Pages) |

- Enforce a consistent trailing-slash strategy (`trailingSlash: 'always'` recommended for directory-style routes `/about/`, `/specialities/`, `/contact/`, `/privacy/`) in `astro.config.mjs` to match canonical URLs.
- Do **not** create individual doctor routes, blog routes, patient portals, or individual speciality sub-pages without approval.

---

## 8. Layout Architecture

Use a single shared `BaseLayout.astro`:

- Manages `<!DOCTYPE html>`, `lang="en"`, `<head>` (`SEOHead`, `StructuredData`, global CSS, font preloads), skip-to-content link, `Header`, `<main id="main-content">`, and `Footer`.
- Individual pages pass typed metadata props (`title`, `description`, `canonicalPath`, `schemaType`, `noindex` if needed) and slot their page sections into `<main>`.
- Eliminates any duplication of header, footer, or document scaffolding across pages.

---

## 9. Component Architecture

Follow a composition-based Astro component hierarchy:

```text
BaseLayout
|
|-- SEOHead
|-- Header
|   |-- Branding
|   |-- Navigation
|   |-- MobileNav
|
|-- Main
|   |-- Page-specific sections
|   |-- Reusable hospital components
|
|-- Footer
```

**Guidelines:**
- Prefer `.astro` components over React/client-framework components.
- Extract a reusable component only when a pattern repeats across pages or owns a clear independent responsibility (e.g., `DoctorCard`, `SpecialityCard`, `ContactPanel`).
- Avoid over-atomizing simple HTML elements into unnecessary wrapper components.
- Define explicit TypeScript `Props` interfaces for every component.

---

## 10. Content Architecture

All hospital-specific content is isolated from presentation components in `src/config/` and `src/data/`:

- **Centralized Hospital Configuration (`src/config/hospital.ts`):**
  - English hospital name (`Raman Superspeciality Hospital`)
  - Marathi hospital name (`रमण सुपरस्पेशालिटी हॉस्पिटल`)
  - Address (PIN code pending verification)
  - Official reception phone (`+91 90967 92332`)
  - WhatsApp number (`919096792332`) and prefilled consultation message
  - Google Maps directions URL (when verified)
  - Opening hours reference
  - Canonical site URL (when confirmed)
- **Doctor Data (`src/data/doctors.ts`):**
  - Typed fields: `id`, `name`, `qualifications`, `designation`, `speciality`, `registrationNumber` (optional), `image`, `displayOrder`, `verificationStatus`.
  - Sources strictly from the five finalized doctors in [PRD.md](./PRD.md), with **Dr. Sainath Balaji Revanwar** ordered first (`displayOrder: 1`).
  - Never invent missing doctor details or duplicate hospital data across page files.

Detailed data schemas and hospital content requirements are defined in [PRD.md](./PRD.md) and this document.

---

## 11. Temporary Content Architecture

Unverified hospital details and unavailable photographs are handled safely using explicit verification states:

- **`confirmed`** — Verified by the hospital/client and safe for production.
- **`pending`** — Known field awaiting client confirmation (e.g., PIN code, establishment year, opening hours).
- **`placeholder`** — Temporary development asset or stub (e.g., neutral doctor portrait placeholder).

**Guardrails:**
- Never silently convert placeholders into factual claims.
- Never publish placeholder facilities, fictional statistics, fake doctor portraits, or unverified medical claims.
- Unknown optional fields (such as unconfirmed registration numbers or opening hours) may be omitted cleanly from UI rendering until confirmed.
- Pre-launch verification checks must flag any remaining `pending` or `placeholder` states before production deployment.

---

## 12. Contact Functionality

All reception contact links are generated from `src/config/hospital.ts` and `src/utils/whatsapp.ts`:

| Channel | Value / Format |
| :--- | :--- |
| **Display Number** | `+91 90967 92332` |
| **WhatsApp Digits** | `919096792332` |
| **Click-to-Call** | `tel:+919096792332` |
| **WhatsApp URL** | `https://wa.me/919096792332?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20consultation%20at%20Raman%20Superspeciality%20Hospital.%20Please%20share%20the%20available%20timings.` |

- **Strict Rules:**
  - All consultation buttons must use this centralized generator.
  - Never hard-code phone numbers inside components.
  - Never publish the hospital manager's (Ram Satpute) phone number or any additional phone numbers.
  - No WhatsApp Business API, chatbot, booking database, or paid messaging service.

---

## 13. Image Architecture

- **Production Assets (`src/assets/`):** Organized into `branding/`, `hospital/`, `doctors/`, and `facilities/`, processed via Astro's `<Image />` and `<Picture />` components.
- **Optimization:** Build-time `WebP`/`AVIF` generation, responsive `widths`/`sizes`, explicit `width` and `height` attributes (preventing CLS), and descriptive `alt` text.
- **Loading Priority:** `loading="eager"` and `fetchpriority="high"` for the main hero image; `loading="lazy"` for below-the-fold photographs.
- **Branding Integrity:** Preserve original circular emblem and Marathi wordmark aspect ratios on white backgrounds.
- **Asset Hygiene:** Keep raw Figma exports, unedited client photos, and reference materials in `references/` (excluded from production builds and deployment).

---

## 14. Styling Architecture

- **Framework & Tokens:** Tailwind CSS paired with centralized CSS custom properties in `src/styles/global.css` as specified in [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md).
- **Locked V2 Palette:** Pure White (`#FFFFFF`) dominant surface, Clinical Blue (`#176B98`), Institutional Navy (`#123B63`), Deep Teal Green (`#247568`), Soft Sage (`#E6F0EA`), Warm Amber (`#D99A38`), Cloud White (`#F4F8FB`), Soft Medical Blue (`#E4EFF6`), Midnight Slate (`#182D40`), Muted Slate (`#4C6075`), Cool Grey (`#DCE3E9`), and Raman Red (`#E10600`).
- **Layout:** Fluid CSS Grid and Flexbox across standard breakpoints (`320px`, `390px`, `768px`, `1024px`, `1280px` max container, `1440px+`), avoiding fixed Figma pixel heights.
- **Restraint:** Minimal custom CSS, no duplicated style rules, and no heavy UI component libraries.

---

## 15. SEO Architecture

SEO is built directly into `BaseLayout.astro`, `SEOHead.astro`, and `StructuredData.astro`:

- Unique `<title>` and `<meta name="description">` per route.
- Canonical URL generation (omitted or guarded until the production domain is finalized — never invent a production domain).
- Open Graph metadata (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`).
- Hospital JSON-LD (`MedicalClinic` / `Hospital` Schema.org) and `BreadcrumbList` structured data where applicable.
- Automated XML sitemap via `@astrojs/sitemap` and build-time `robots.txt`.
- Semantic HTML5 landmarks and crawlable internal `<a href="...">` links.
- **Environment Indexing Protection:** Preview and development deployments must emit `noindex, nofollow` (via `robots` meta / HTTP header) so staging URLs are never indexed.
- **GEO Excluded:** Generative Engine Optimization is explicitly out of scope.

Detailed implementation will be documented in `docs/SEO.md`.

---

## 16. Performance Architecture

- Minimal client-side JavaScript (essential interactive UI only).
- Build-time optimized images (`AVIF`/`WebP`) with explicit dimensions.
- Self-hosted `WOFF2` fonts (`Inter`, `Noto Sans Devanagari`) with `font-display: swap` and subsetting.
- Zero unnecessary third-party scripts or heavy animation libraries.
- **No auto-loaded external map `<iframe>`:** The `/contact/` page links out to Google Maps directions rather than loading heavy third-party map embeds on page load.

**Engineering Optimization Targets** *(not guarantees of real-world performance or search ranking)*:
- Lighthouse Performance: `90+`
- LCP: `≤ 2.5s`
- INP: `≤ 200ms`
- CLS: `≤ 0.1`

---

## 17. Security Architecture

Minimize the attack surface through static delivery:

- Static HTML/CSS/JS hosting over HTTPS on Cloudflare Pages.
- Security headers configured in `public/_headers` (including a tested Content Security Policy, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`).
- Committed `package-lock.json` for deterministic dependency builds.
- Zero committed secrets, API keys, or credentials.
- Zero patient data collection, databases, authentication, or backend APIs.

Detailed security, privacy, and testing requirements are consolidated in [AGENTS.md](../AGENTS.md).

---

## 18. Dependency Policy

Install only packages directly required by approved functionality:

- **Production Dependencies:** `astro`, Tailwind CSS (and its compatible Astro/Vite integration), `@astrojs/sitemap`, and Astro-compatible Lucide icons.
- **Development Tooling:** `typescript`, `@astrojs/check`, Prettier + `prettier-plugin-astro`, and targeted verification/testing tools where justified.
- **Prohibited Packages:** React, Next.js, Redux, Prisma, Supabase, database/auth libraries, GSAP, Framer Motion, heavy UI component libraries, or unnecessary utility packages.

---

## 19. Development Commands

Intended `package.json` script interface (to be configured during implementation):

```bash
npm install
npm run dev
npm run check
npm run build
npm run preview
```

- `npm run check` runs `astro check` for TypeScript and Astro template diagnostics; a successful `npm run build` alone is not treated as sufficient type validation.
- Formatting and test scripts will be added as needed during implementation.

---

## 20. Version Control Strategy

- **Hosting:** Private GitHub repository using Git.
- **Branching:**
  - `main`: Stable, production-ready code.
  - `feature/*`: Individual implementation tasks and isolated changes.
- **Commit Hygiene:** Clear, descriptive commit messages. Never commit `node_modules/`, `dist/`, `.env` secrets, credentials, patient data, or raw oversized client media dumps.

---

## 21. Deployment Architecture

```text
Antigravity development
         |
         v
GitHub private repository
         |
         v
Cloudflare Pages build
         |
         v
Static dist/ output
         |
         v
CDN + HTTPS
         |
         v
Client-owned domain
```

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environments:** Separate development, preview, and production environments.
- **Ownership:** Raman Superspeciality Hospital owns its domain and Cloudflare/infrastructure accounts; ÖTZI receives authorized management access.
- **Hosting Tier:** Cloudflare Pages Free, subject to applicable terms and limits.

---

## 22. Error Handling

- **Custom 404 Page (`src/pages/404.astro`):** Provides clear navigation back to Home, Specialities, and Contact.
- **Optional Content Guarding:** Safely omit unverified optional fields in templates rather than rendering `undefined` or broken strings.
- **Development Placeholders:** Explicit neutral placeholders for missing doctor/hospital photos during development.
- **Build-Time Validation:** Fail or warn clearly at build time if required configuration (e.g., reception phone/WhatsApp format) is invalid, without silently substituting fabricated hospital data.

---

## 23. Architecture Decision Records (ADRs)

| Decision | Rationale | Trade-offs / Limitations |
| :--- | :--- | :--- |
| **Astro instead of Next.js** | Ships zero JS by default, excels at static content sites, simpler build/hosting model. | Less suited if complex client-side app state or SSR were added later (out of scope here). |
| **Structured TypeScript content instead of a database** | Zero hosting cost, version-controlled, type-checked at build time, zero DB maintenance. | Content edits require a developer commit and rebuild rather than a live admin UI. |
| **WhatsApp consultation instead of an appointment backend** | Matches hospital reception workflow, avoids storing sensitive patient PII/PHI, zero backend cost. | No automated slot availability or online booking confirmation tracking. |
| **Shared components instead of duplicated pages** | Enforces design-system consistency and enables ÖTZI reuse across future clients. | Requires disciplined prop design so components stay flexible without over-engineering. |
| **Static hosting instead of a dedicated server** | Free tier on Cloudflare Pages, global CDN, minimal security surface, high reliability. | No server-side dynamic endpoints or runtime form processing. |
| **Native CSS instead of heavy animation libraries** | Keeps bundle size tiny, improves Core Web Vitals, naturally supports `prefers-reduced-motion`. | Limited to clean transitions rather than complex timeline/scroll choreography (not needed). |
| **Multi-page architecture instead of single-page-only** | Better SEO targeting per intent (About, Specialities, Contact), cleaner navigation, faster individual loads. | Slightly more routing/layout structure than a single landing page. |
| **Client-owned infrastructure instead of agency-exclusive ownership** | Ethical transparency, clean handoff, hospital retains full control of domain and accounts. | Requires onboarding coordination with the client for account setup and access grants. |

---

## 24. Architecture Acceptance Criteria

- [ ] Clean static build (`npm run build` → `dist/`) with zero runtime backend dependencies.
- [ ] `npm run check` (`astro check`) passes with zero TypeScript or template errors.
- [ ] Centralized hospital configuration (`src/config/`) and typed data (`src/data/`).
- [ ] Reusable, typed Astro components with no hard-coded hospital contact details.
- [ ] Exact approved routes (`/`, `/about/`, `/specialities/`, `/contact/`, `/privacy/`, `/404.html`).
- [ ] Original branding and locked 9-colour palette preserved per [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md).
- [ ] Responsive five-doctor grid with Dr. Sainath Balaji Revanwar displayed first.
- [ ] Working centralized WhatsApp consultation and `tel:` links across all CTAs.
- [ ] SEO-ready static HTML, sitemap, `robots.txt`, and structured data.
- [ ] Optimized build-time images and self-hosted `WOFF2` fonts.
- [ ] Portable static output with minimal ongoing maintenance requirements.
