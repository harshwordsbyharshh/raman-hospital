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
- **WhatsApp-Based Consultation:** All consultation CTAs route to `https://wa.me/919096792332` with prefilled enquiry text; `tel:+919096792332` for click-to-call (reception-managed; manager Ram Satpute's number must never be published).
- **Five Finalized Specialist Doctors:** Dr. Sainath Balaji Revanwar (main doctor, first) + 4 specialists; no individual doctor pages.
- **Hospital-First Branding:** Hospital emblem and Marathi wordmark (`रमण` `#E10600`, `सुपरस्पेशालिटी हॉस्पिटल` `#25283D`) take visual priority over consultation buttons.
- **Approved Routes:** Four primary pages (`/`, `/about/`, `/specialities/`, `/contact/`) plus `/privacy/` and `/404.html`.
- **V2 Brand Colour System:** Pure White (`#FFFFFF`), Cloud White (`#F4F8FB`), Soft Medical Blue (`#E4EFF6`), Clinical Blue (`#176B98`), Institutional Navy (`#123B63`), Deep Teal Green (`#247568`), Soft Sage Green (`#E6F0EA`), Warm Amber (`#D99A38`), Midnight Slate (`#182D40`), Muted Slate (`#4C6075`), Cool Grey (`#DCE3E9`), Raman Red (`#E10600`).
- **V2 Typography:** `Inter` for all English headings/body/UI + `Noto Sans Devanagari` for Marathi (superseding V1 `Manrope`).
- **Figma V2 & Stitch V2:** `QhnyI9rXN2w9qQN9zamwWa` (14 frames) + `references/design-v2/` + Narayana Health screenshot (inspiration only).
- **V1 Recovery Checkpoint:** Commit `b00bcf7` / tag `v1-baseline` on `main`; V2 work isolated on `feature/premium-healthcare-redesign`.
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
- [x] V1 baseline checkpoint (`b00bcf7`, tag `v1-baseline` on `main`) & V2 branch (`feature/premium-healthcare-redesign`)
- [x] Phase 6.1 & 6.2 — V2 preparation, documentation updates, V2 design tokens, `Inter` + `Noto Sans Devanagari` typography, and `1280px` layout foundations
- [x] Phase 6.3 — V2 Shared Header (`39px` utility bar + `88px` nav), MobileNav, Footer, and MobileContactBar
- [x] Phase 6.4 — V2 Premium Homepage (`/`) with Hero, QuickNavBar, AboutPreview, Interactive Specialities Selector, 5-Doctor Grid, WhyChoose, Infrastructure, and Reception Contact
- [x] Phase 6.5 — V2 Interior Pages (`/about/`, `/specialities/`, `/contact/`, `/privacy/`, `/404.html`) + removal of V1 compatibility aliases
- [x] Phase 6.6 — Responsive & WCAG 2.2 AA accessibility audit (`44px` mobile touch targets, WAI-ARIA Tabs roving `tabindex` + `Home`/`End`, zero broken links/anchors, contrast verified; live browser verification pending)
- [x] Phase 6.7 — Authentic photography audit & asset integration (`docs/ASSET-INVENTORY.md`; 3 clean WebP preview photos preserved locally in `references/photography-optimized/` and gitignored from `src/assets/` pending external storage & publication authorization; 6 excluded for patient privacy/competing branding/quality; V2 `public/social/og-default.png` generated; hero & 5 doctor portraits still missing)
- [x] Phase 6.8 — Final visual refinement (unboxed Swiss-editorial Clinical Approach & Consultation bands, portrait-led 2-col mobile / 5-col desktop Doctors grid, compact mobile visual placeholders, tighter Specialities/About/Contact rhythm)
- [x] Phase 7.1 — Technical & Local SEO (`StructuredData.astro`, `robots.txt.ts`, confirmed PIN `431401` in `hospital.ts`, OG image dimensions/MIME metadata, `BreadcrumbList` on interior routes, `docs/SEO.md` GSC/GBP checklists)
- [x] Phase 7.2 — Production Security Hardening (`public/_headers` with strict CSP without `'unsafe-inline'`/`'unsafe-eval'`, externalized `public/scripts/`, URL/JSON-LD hardening, draft `/privacy/` `noindex`, `docs/SECURITY.md`)
- [x] Phase 7.3 — Privacy & DPDP Readiness (`docs/PRIVACY-COMPLIANCE.md`, `src/pages/privacy.astro` security/retention/rights/children's data updates, `/fonts/*` revalidation caching, `sitemap` gated on `PUBLIC_ENABLE_INDEXING`)
- [x] Phase 7.4 — Performance Optimization (`docs/PERFORMANCE.md`, removed unused `manrope-latin-variable.woff2` `-24.5 KB`, optimized PNG icons `-98.7 KB`, added `/scripts/*` revalidation caching, total `dist/` `977 KB` -> `854 KB`)
- [x] Phase 7.5 — Final Quality Assurance & Release Readiness (`docs/QA-REPORT.md`, `docs/CLIENT-APPROVAL.md`, `docs/DEPLOYMENT.md`, `320px` doctor grid fix `grid-cols-1 min-[360px]:grid-cols-2`, complete Marathi privacy draft, 6-config env matrix verified)
- [ ] Phase 8.0 — Client approval & Cloudflare Pages production deployment

### V2 RC1 Development Freeze Status (`v2.0.0-rc.1`)
- Active development completed.
- Technical static validation completed (`format:check`, `astro check`, `astro build`, `git diff --check`).
- Client approval pending ([CLIENT-APPROVAL.md](./docs/CLIENT-APPROVAL.md)).
- Final photography pending (Hero, Hospital Intro, 5 Doctor Portraits, and sign-off on 3 preview photos).
- Live browser validation pending (`DevToolsActivePort ENOENT` locally; run manual checklist post-deploy).
- Public production launch blocked (pending client content, photography, legal entity/grievance contact, and custom domain).
- Search engine indexing disabled (`noindex, nofollow` / `Disallow: /`).
- [ ] SEO implementation (`SEOHead.astro`, `StructuredData.astro`, sitemap, `robots.txt`)
- [ ] Testing (`npm run check`, `npm run build`, responsive, a11y, link, SEO checks)
- [ ] Client approval
- [ ] Deployment (Cloudflare Pages)

---

## 5. Pending Client Information

Never treat any item below as verified or invent values:

- Doctor photographs (neutral non-AI placeholders required in development)
- Verified English name spellings, qualifications, and designations for all 5 doctors
- Verified Google Maps link and coordinates (PIN code `431401` confirmed)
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
  - *WhatsApp (`wa.me`) & Phone (`tel:`):* Visitor-initiated contact routed to hospital reception (`+91 90967 92332`); WhatsApp LLC acts as independent platform for WhatsApp messages; Hospital is Data Fiduciary for reception handling.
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
| `2026-12-18` | Corrected official reception & WhatsApp number to `+91 90967 92332` (superseding incorrect `+91 98221 31205`) | Client-confirmed reception telephone and WhatsApp number correction | Updated `src/config/hospital.ts`, `public/social/og-default.png`, and documentation |
| `2026-12-18` | Removed 3 unapproved preview WebPs from `feature/premium-healthcare-redesign` history; switched to optional `import.meta.glob` loading | Pending external storage & client publication authorization; clean-checkout build compatibility | Preserved originals/WebPs in gitignored `references/`; created `v2.0.0-rc.2` |

---

## 9. Latest Development Session

- **Last Completed Task:** Committed Phase 6.5 checkpoint (`d4440f3`) on `feature/premium-healthcare-redesign`, investigated `DevToolsActivePort ENOENT` (Chrome installed, not running with remote debugging), audited all 6 built routes for headings/landmarks/links/anchors/WCAG contrast, upgraded mobile touch targets to `>= 44px` (`Footer.astro`, `PageHero.astro`, `privacy.astro`, `specialities.astro`), and added roving `tabindex` + `Home`/`End` support to `SpecialitiesSection.astro`.
- **Important Files Modified:** `src/components/layout/Footer.astro`, `src/components/ui/PageHero.astro`, `src/pages/privacy.astro`, `src/pages/specialities.astro`, `src/components/sections/SpecialitiesSection.astro`, `BRAIN.md`.
- **Validation Results:** `npm run check`, `npm run build`, `npm run format:check`, `git diff --check`, and static `dist/` link/anchor/heading/WCAG contrast checks passed; live Chrome DevTools viewport/AT testing NOT TESTED (`DevToolsActivePort` absent).
- **Remaining Blockers:** Live browser responsive/screenshot verification (`320px`–`1920px`) & manual screen-reader/keyboard testing, authentic hospital/facility/doctor photographs (Phase 6.7), client verification items (Section 5), and legal/hospital sign-off on `/privacy/`.
- **Immediate Next Task:** Phase 6.7 — Authentic photography and asset integration (or manual Chrome DevTools review at `http://localhost:4321/`).

---

## 10. Rules for Maintaining Project Memory

- Read `BRAIN.md` at the beginning of every significant development session.
- Update `BRAIN.md` after completing a significant milestone.
- Keep information concise, factual, and approximately within 150–200 lines.
- Remove or archive obsolete progress information.
- Never record unverified test results, credentials, secrets, or patient information.
- Never override `AGENTS.md` or approved project documentation; clearly distinguish assumptions from confirmed decisions.
- Do not use `BRAIN.md` as a replacement for Git history.
