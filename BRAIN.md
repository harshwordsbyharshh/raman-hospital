# BRAIN.md — Persistent Project Memory

## 1. Project Identity

- **Project:** Raman Superspeciality Hospital Website
- **Agency:** ÖTZI
- **Project Type:** Static commercial hospital showcase website (Parbhani, Maharashtra, India)
- **Primary Objectives:** Professional institutional design, strong SEO, fast performance, WCAG 2.2 AA accessibility, maintainability, and zero recurring hosting costs.

---

## 2. Source-of-Truth Documents

Read these before implementation (do not duplicate their contents here):

- [PRD.md](./docs/PRD.md) — Scope, finalized doctors, sitemap, consultation links, pending verification items.
- [DESIGN-SYSTEM.md](./docs/DESIGN-SYSTEM.md) — Locked 9-colour palette, CSS tokens, branding, typography, spacing, components.
- [ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Static Astro architecture, folder structure, routing, dependency policy.
- [SEO.md](./docs/SEO.md) — Technical, on-page, local SEO, JSON-LD, healthcare content quality, pre-launch checklist.
- [AGENTS.md](./AGENTS.md) — Engineering rules, permission boundaries, validation, and completion reporting.

---

## 3. Confirmed Project Decisions

- **Astro (`output: 'static'`):** Lightweight static HTML generation with minimal JS.
- **TypeScript:** Strict type safety and structured content/config separation.
- **Tailwind CSS:** Consistent responsive utility styling paired with `:root` design tokens.
- **No Backend or Database:** Zero server-side state, forms, auth, or patient data storage.
- **Cloudflare Pages (Free):** Planned static hosting; client owns domain and infrastructure accounts.
- **WhatsApp-Based Consultation:** All consultation CTAs route to `https://wa.me/919822131205` with prefilled enquiry text; `tel:+919822131205` for click-to-call (reception-managed; manager Ram Satpute's number must never be published).
- **Five Finalized Specialist Doctors:** Dr. Sainath Balaji Revanwar (main doctor, first) + 4 specialists; no individual doctor pages.
- **Hospital-First Branding:** Hospital emblem and Marathi wordmark (`रमण` `#E10600`, `सुपरस्पेशालिटी हॉस्पिटल` `#25283D`) take visual priority over consultation buttons.
- **Approved Routes:** Four primary pages (`/`, `/about/`, `/specialities/`, `/contact/`) plus `/privacy/` and `/404.html`.
- **Locked 9-Colour Palette:** `#CFE5D9`, `#9DC7B2`, `#FFFFFF`, `#D6E4ED`, `#AFD3E5`, `#8BC0DC`, `#285C48`, `#25283D`, `#E10600` (permanently finalized).
- **Figma V3 Reference:** Node `8-976` serves as the primary visual direction (fixing known responsive/grid flaws).
- **SEO & Exclusions:** Technical, on-page, and local SEO included; **GEO explicitly excluded**.
- **Deferred Setup:** Domain registration, GitHub remote, and Cloudflare deployment deferred until later phases.

---

## 4. Current Development Status

- [x] Requirements gathering (`docs/PRD.md` drafted; client verification items open)
- [x] Brand identity (locked 9-colour palette & Marathi/emblem rules finalized)
- [x] Stitch design (prior draft reviewed; layout issues documented)
- [x] Figma design (V3 Node `8-976` selected as visual reference; client approval pending)
- [x] Project documentation (`PRD.md`, `DESIGN-SYSTEM.md`, `ARCHITECTURE.md`, `SEO.md`, `AGENTS.md`, `BRAIN.md`)
- [x] Environment initialization (`astro@7.5.2`, `typescript@6.0.3`, `tailwindcss@4.3.5`, `@tailwindcss/vite@4.3.5`, `@lucide/astro@1.92.0`, `@astrojs/sitemap@3.7.8`, `@astrojs/check@0.9.12`, `prettier@3.10.3`)
- [x] Asset organization (`src/assets/branding/` populated with transparent `hospital-emblem.png` & `marathi-wordmark.png`; `public/fonts/` & favicons populated; hospital/doctor photos pending)
- [x] Hospital data configuration (`src/types/hospital.ts`, `src/config/`, `src/data/`, `src/utils/`)
- [x] Global styling (`src/styles/global.css` — locked 9-colour `@theme` + semantic tokens + base typography)
- [x] Shared layout (`src/layouts/BaseLayout.astro`) and SEO head (`src/components/seo/SEOHead.astro`)
- [x] Header and footer (`Header.astro`, `MobileNav.astro`, `Footer.astro`, `HospitalBrand.astro`)
- [x] Homepage (`/`) — Stitch-aligned sections (`HeroSection`, `AboutPreviewSection`, `SpecialitiesSection`, `DoctorsSection`, `FacilitiesSection`, `ContactSection`) using centralized data & `hospital-emblem.png`
- [x] About page (`/about/`) — Stitch-aligned institutional overview, patient-care philosophy, facilities preview, and reception strip
- [x] Specialities page (`/specialities/`) — All 6 shortlisted specialities with specialist attribution and pending-verification safeguards
- [x] Contact page (`/contact/`) — Reception details (`+91 98221 31205`), WhatsApp/call actions, no forms, conditional Google Maps directions
- [x] Privacy and 404 pages (`/privacy/`, `/404.html`) — English & Marathi DPDP draft notice + custom `noindex` 404 page
- [ ] SEO implementation (`SEOHead.astro`, `StructuredData.astro`, sitemap, `robots.txt`)
- [ ] Testing (`npm run check`, `npm run build`, responsive, a11y, link, SEO checks)
- [ ] Client approval
- [ ] Deployment (Cloudflare Pages)

---

## 5. Pending Client Information

Never treat any item below as verified or invent values:

- Doctor photographs (neutral non-AI placeholders required in development)
- Verified English name spellings, qualifications, and designations for all 5 doctors
- Complete hospital postal address and PIN code
- Verified Google Maps link and coordinates
- Hospital and OPD opening hours
- Confirmed in-house facilities and infrastructure list
- Confirmed medical treatments/procedures per speciality
- Emergency service availability
- Hospital establishment year
- Client design (Figma V3) and content approval
- Production domain name
- Legal/hospital approval for final `/privacy/` policy (English & Marathi), privacy/grievance contact email, retention disclosures, and Cloudflare Web Analytics decision
- Organizational personal data breach-response procedure and DPDP-readiness review with hospital

---

## 6. Technical Environment

- **OS / Shell:** Windows / PowerShell
- **Node.js:** `v24.21.0`
- **npm:** `11.19.0`
- **Git:** `2.55.0.windows.5` (local repository initialized)
- **Astro:** `7.5.2` (`output: 'static'`, `trailingSlash: 'always'`)
- **TypeScript:** `6.0.3` (`astro/tsconfigs/strict`)
- **Tailwind CSS:** `4.3.5` + `@tailwindcss/vite@4.3.5`
- **Icons & Sitemap:** `@lucide/astro@1.92.0`, `@astrojs/sitemap@3.7.8` (gated on `PUBLIC_SITE_URL`)
- **Tooling:** `@astrojs/check@0.9.12`, `prettier@3.10.3`, `prettier-plugin-astro@1.1.2`
- **Fonts:** Self-hosted variable `WOFF2` fonts in `public/fonts/` (`Manrope`, `Inter`, `Noto Sans Devanagari` — SIL OFL 1.1, `font-display: swap`, zero external font requests).

---

## 6A. Privacy, DPDP Readiness & Data Processing Inventory

- **Legal Baseline (MeitY / Gazette G.S.R. 846(E), 13 Nov 2025):**
  - *In force (13 Nov 2025):* DPDP Rules 1, 2, 17–21 & Act §§ 2, 18–26, 35, 38–44 (definitions, Data Protection Board).
  - *In force (13 Nov 2026):* DPDP Rule 4 & Act §§ 6(9), 27(1)(d) (Consent Managers).
  - *Commencing (13 May 2027):* DPDP Rules 3, 5–16, 22–23 (Data Fiduciary notice, security safeguards, breach notification, Data Principal rights, children's data).
- **Privacy-by-Design Defaults:** No analytics/ad trackers, no non-essential cookies, no decorative cookie banner, self-hosted `WOFF2` fonts, direct Google Maps links (no auto-loaded `<iframe>`), direct `wa.me` / `tel:` links with generic administrative message only.
- **Processing Inventory (Proportionate to Static Site):**
  - *Cloudflare Pages / CDN / Security:* Visitor IP, request headers, operational/security logs (provider-side; verify Cloudflare DPA & retention before launch).
  - *WhatsApp (`wa.me`) & Phone (`tel:`):* Visitor-initiated contact routed to hospital reception (`+91 98221 31205`); WhatsApp LLC acts as independent platform for WhatsApp messages; Hospital is Data Fiduciary for reception handling.
  - *Google Maps (Outbound Link):* External navigation only when clicked; governed by Google's privacy policy.
  - *Doctor Info & Photos:* Public professional details/portraits published by Hospital as Data Fiduciary with verified doctor consent/authorization.
  - *ÖTZI Role:* Website developer/technical agency (no access to patient enquiries or hospital reception systems).
- **Environment & Preview Protection:** `siteConfig` (`src/config/site.ts`) distinguishes `development`, `preview` (default `npm run build`), and `production` (`PUBLIC_DEPLOY_ENV=production` + confirmed `PUBLIC_SITE_URL`). Indexing (`index, follow`) is disabled by default (`noindex, nofollow`), and client-review preview deployments must additionally be access-restricted (e.g., Cloudflare Access / password gate) before sharing externally.

---

## 7. Known Issues & Solutions

| Issue | Cause | Solution | Status |
| :--- | :--- | :--- | :--- |
| Uneven doctor card heights & empty grid gaps in Stitch/Figma drafts | Fixed design dimensions and inconsistent card flex/grid alignment | Use fluid CSS Grid (`align-items: stretch`) with equal-height cards and responsive columns (5 desktop, 2–3 tablet, 1–2 mobile) | Documented in `DESIGN-SYSTEM.md` |
| Stale references to excluded docs (`DATA.md`, `SECURITY.md`, `TESTING.md`) in `docs/ARCHITECTURE.md` | Folder tree and cross-refs written before excluding those 3 docs | Replaced with references to `AGENTS.md` and `PRD.md` | Resolved |
| 4 moderate npm audit advisories (`GHSA-4x64-245j-54h4`, `GHSA-2xp8-p559-r942`, `GHSA-9j36-46c5-8qff` in `css-what` via `css-select` -> `svgo` -> `astro`) | `svgo` depends on `css-select` -> `css-what` `<8.1.0`; `npm audit fix --force` would downgrade `astro` to `5.15.9` | Build-time SVG tool only (not in static `dist/` output); process only trusted local SVGs and monitor upstream `astro`/`svgo` patches | Open (low risk; no breaking downgrade) |

---

## 8. Decision Log

| Date | Decision | Reason | Impact |
| :--- | :--- | :--- | :--- |
| `2026-12-12` | Finalized 4-doc suite (`PRD`, `DESIGN-SYSTEM`, `ARCHITECTURE`, `SEO`) + root `AGENTS.md` & `BRAIN.md` | Consolidate data, security, and testing rules without doc bloat | Single source of truth ready for implementation |
| `2026-12-12` | Static Astro + TypeScript + Tailwind architecture on Cloudflare Pages Free | Zero hosting cost, fast Core Web Vitals, zero patient data backend | Portable `dist/` output, minimal maintenance |

---

## 9. Latest Development Session

- **Last Completed Task:** Verified emblem/wordmark fidelity against original Stitch references, generated branded `1200×630` Open Graph image (`public/social/og-default.png`, 187,157 bytes) using only approved assets and locked palette, and configured `defaultOgImagePath` in `src/config/site.ts`.
- **Important Files Modified:** `public/social/og-default.png`, `src/config/site.ts`, `BRAIN.md`.
- **Validation Results:** `npm run check`, `npm run build`, `npm run format:check`, and `git diff --check` executed after final edits.
- **Remaining Blockers:** Authentic hospital/facility/doctor photographs, client verification items (Section 5), legal/hospital sign-off on `/privacy/`, and live browser verification (Chrome DevTools remote debugging unavailable).
- **Immediate Next Task:** Implement Technical SEO & Security Hardening (`StructuredData.astro`, `src/pages/robots.txt.ts`, `public/_headers`) and run live browser/accessibility verification.

---

## 10. Rules for Maintaining Project Memory

- Read `BRAIN.md` at the beginning of every significant development session.
- Update `BRAIN.md` after completing a significant milestone.
- Keep information concise, factual, and approximately within 150–200 lines.
- Remove or archive obsolete progress information.
- Never record unverified test results, credentials, secrets, or patient information.
- Never override `AGENTS.md` or approved project documentation; clearly distinguish assumptions from confirmed decisions.
- Do not use `BRAIN.md` as a replacement for Git history.
