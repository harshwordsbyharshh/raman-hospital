# Raman Superspeciality Hospital Website

Static commercial hospital showcase website for **Raman Superspeciality Hospital** (Parbhani, Maharashtra, India), developed by **ÖTZI**.

## Technology Stack

- **Framework:** Astro (`output: 'static'`, `trailingSlash: 'always'`)
- **Language:** TypeScript (`astro/tsconfigs/strict`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + centralized V2 CSS tokens (`Inter` + `Noto Sans Devanagari` self-hosted `WOFF2`)
- **Icons:** `@lucide/astro`
- **SEO:** `@astrojs/sitemap` (enabled when `PUBLIC_SITE_URL` is configured with the confirmed production domain)
- **Formatting & Checks:** Prettier (`prettier-plugin-astro`), `@astrojs/check`

## Prerequisites

- Node.js `v24.x` (verified on `v24.21.0`)
- npm `11.x` (verified on `11.19.0`)

## Development Commands

```bash
npm install          # Install dependencies from package-lock.json
npm run dev          # Start local Astro development server
npm run check        # Run Astro & TypeScript diagnostics
npm run build        # Build static production output to dist/
npm run preview      # Preview the production dist/ build locally
npm run format       # Format source files with Prettier
npm run format:check # Verify Prettier formatting
```

## Environment Variables

- `PUBLIC_SITE_URL` _(optional)_: Confirmed production HTTPS URL (e.g., `https://example.com`). Leave unset during local development so production sitemap generation is not activated with an unconfirmed domain.

## Project Documentation

- [AGENTS.md](./AGENTS.md) — Engineering standards, non-negotiable rules, and privacy/security guardrails
- [BRAIN.md](./BRAIN.md) — Persistent project status, pending client verifications, and DPDP-readiness inventory
- [docs/PRD.md](./docs/PRD.md) — Product requirements, finalized doctors, and sitemap
- [docs/DESIGN-SYSTEM.md](./docs/DESIGN-SYSTEM.md) — Locked 9-colour palette, typography, and component standards
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Static architecture and folder structure
- [docs/SEO.md](./docs/SEO.md) — Technical, on-page, and local SEO guidelines
