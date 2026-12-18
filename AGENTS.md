# AGENTS.md

## 1. Project Context

This is a commercial hospital showcase website developed by **ÖTZI** for **Raman Superspeciality Hospital**, Parbhani, Maharashtra, India.

Prioritize professional institutional design, strong SEO, fast performance, accessibility, maintainability, and low operational costs. Keep the implementation simple and production-ready. Do not overengineer.

---

## 2. Sources of Truth

Read the relevant project documentation before implementing any task:

- [PRD.md](./docs/PRD.md) — Project requirements, finalized doctors, sitemap, consultation links, and scope.
- [DESIGN-SYSTEM.md](./docs/DESIGN-SYSTEM.md) — Locked colour palette, tokens, branding, typography, spacing, and component standards.
- [ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Technical architecture, folder structure, rendering strategy, and dependency policy.
- [SEO.md](./docs/SEO.md) — Technical SEO, on-page SEO, local SEO, structured data, and healthcare content quality rules.
- [BRAIN.md](./BRAIN.md) — Persistent project memory, current development status, and pending client information (read at the start of every significant session and update after major milestones).

If documents conflict, report the inconsistency rather than silently changing established decisions.

Separate documentation files for data, security, and testing (`DATA.md`, `SECURITY.md`, `TESTING.md`) are intentionally excluded. Their essential requirements are consolidated into the four documents above, `BRAIN.md`, and this `AGENTS.md`.

---

## 3. Non-Negotiable Rules

- Never change the finalized V2 colour system (`#176B98`, `#123B63`, `#247568`, `#E6F0EA`, `#D99A38`, `#FFFFFF`, `#F4F8FB`, `#E4EFF6`, `#182D40`, `#4C6075`, `#DCE3E9`, `#E10600`).
- Never alter or distort the original circular hospital emblem or Marathi wordmark (`रमण सुपरस्पेशालिटी हॉस्पिटल`).
- Never introduce unauthorized features (no contact forms, databases, CMS, auth, chatbots, or appointment backends).
- Preserve the approved website routes (`/`, `/about/`, `/specialities/`, `/contact/`, `/privacy/`, and `/404.html`).
- Follow the Final Figma V2 and Stitch V2 design direction (with Narayana Health screenshot as institutional inspiration only) while building genuinely responsive layouts.
- Maintain hospital-first branding (hospital identity more prominent than consultation buttons).
- Use **only** the official reception and WhatsApp number: `+91 90967 92332` (never publish Ram Satpute's or any additional phone numbers).
- Never fabricate hospital, facility, or doctor information.
- Do **not** introduce GEO (Generative Engine Optimization).
- Do **not** deploy without authorization.
- Do **not** purchase services or enable paid features without approval.

---

## 4. Development Workflow

For every development task:

1. Read relevant project documentation.
2. Inspect the existing codebase.
3. Identify the files and functionality affected.
4. Prepare a concise implementation plan.
5. Implement the smallest complete solution.
6. Validate the implementation.
7. Review changes for regressions.
8. Report completed work, test results, and remaining issues.

Do not rewrite unrelated code. Do not repeatedly ask for approval for routine implementation decisions already authorized by project documentation.

---

## 5. Coding Standards

- Use **Astro** and strict **TypeScript**.
- Prefer static rendering (`output: 'static'`).
- Use semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
- Follow consistent naming conventions.
- Write readable, maintainable code with typed component `Props`.
- Separate content (`src/config/`, `src/data/`) from presentation (`src/components/`, `src/pages/`).
- Centralize hospital configuration and reception contact links.
- Reuse components where beneficial without unnecessary abstractions.
- Avoid duplicate logic, unused imports, and dead code.
- Never suppress TypeScript errors (`@ts-ignore`, `any` workarounds) just to make a build pass.
- Add comments only where they provide meaningful non-obvious context.

---

## 6. Dependency Policy

Use the approved technology stack from [ARCHITECTURE.md](./docs/ARCHITECTURE.md) (`astro`, Tailwind CSS + Astro/Vite integration, `@astrojs/sitemap`, Astro-compatible Lucide icons, TypeScript, `@astrojs/check`).

Before installing any additional dependency:

- Identify the exact requirement it solves.
- Check whether native Astro, CSS, or JavaScript can solve it.
- Verify compatibility using official documentation or Context7 where available.
- Consider performance, maintenance, licensing, and security implications.

Do **not** introduce React, Next.js, databases, authentication systems, backend services, GSAP, Framer Motion, or unnecessary UI frameworks. Always commit `package-lock.json`.

---

## 7. Design Implementation

[DESIGN-SYSTEM.md](./docs/DESIGN-SYSTEM.md) is the authoritative visual reference:

- Use centralized `:root` CSS design tokens (`--color-*`).
- Preserve all finalized HEX values and target visual proportions.
- Maintain original logo and Marathi wordmark aspect ratios on Pure White (`#FFFFFF`) backgrounds.
- Use fluid responsive CSS Grid/Flexbox layouts (`320px` to `1440px+`, `1280px` max container, `32px` desktop padding).
- Maintain consistent typography (`Inter`, `Noto Sans Devanagari`) and spacing tokens (`4px–96px`).
- Prioritize authentic hospital photography (`AVIF`/`WebP` via Astro Image/Picture).
- Follow mobile-first WCAG 2.2 AA accessibility principles (`≥ 44px` touch targets, `:focus-visible`, contrast pairings).
- Avoid unnecessary animations, glassmorphism, blobs, and heavy visual effects.
- Correct responsive layout issues rather than blindly copying fixed Figma dimensions.

Never redesign approved sections without authorization.

---

## 8. Content Integrity

Store hospital information in centralized TypeScript configuration and data files with explicit verification states (`confirmed`, `pending`, `placeholder`):

- Clearly distinguish verified information from development placeholders.
- Never invent doctor qualifications, registration numbers, or experience.
- Never invent facilities, medical outcomes, or accreditations.
- Never generate fake reviews or testimonials.
- Never use AI-generated portraits to represent actual doctors.
- Never publish private contact details or patient information.
- Exclude unresolved placeholders and unverified claims from production.

Display all five finalized doctors together, with **Dr. Sainath Balaji Revanwar** listed first and no per-card booking buttons or promotional rankings.

---

## 9. SEO Requirements

Follow [SEO.md](./docs/SEO.md) throughout implementation. Every relevant change must preserve:

- Crawlable static HTML (essential content never hidden behind JS).
- Semantic heading hierarchy (one clear `<h1>` per page).
- Unique page-specific `<title>`, `<meta name="description">`, and Open Graph metadata.
- Canonical URL handling (using confirmed production domain only; never invent a domain).
- Crawlable internal `<a>` linking.
- Build-time image optimization with descriptive filenames and accurate `alt` text.
- Accurate Schema.org JSON-LD structured data without fabricated ratings or unverified properties.
- Valid `@astrojs/sitemap` and `robots.txt` directives.
- Consistent local NAP (`Raman Superspeciality Hospital`, Parbhani address, `+91 90967 92332`).

Do not fabricate keyword research, search volumes, or ranking results. Prevent development and preview deployments from being indexed (`noindex, nofollow`).

---

## 10. Security and Privacy

- Maintain a static-first architecture with zero patient data collection or contact forms.
- Never commit secrets, credentials, or `.env` files containing secrets.
- Do not expose confidential client information.
- Configure HTTP security headers in `public/_headers` and test Content Security Policy (CSP) against required functionality.
- Avoid unnecessary third-party scripts (including auto-loaded external map `<iframe>` embeds).
- Default to a privacy-preserving configuration: do not enable Google Analytics, Meta Pixel, advertising trackers, session recording, heatmaps, non-essential cookies, or decorative cookie banners. Keep Cloudflare Web Analytics disabled unless explicitly approved.
- Align privacy architecture with the **Digital Personal Data Protection (DPDP) Act, 2023** and **DPDP Rules, 2025** (G.S.R. 846(E), notified 13 Nov 2025: Rules 1, 2, 17–21 effective 13 Nov 2025; Rule 4 effective 13 Nov 2026; Rules 3, 5–16, 22–23 effective 13 May 2027). Distinguish currently enforceable obligations from future commencement obligations, never claim legal compliance merely because the site is static, and require legal/hospital approval before publishing the final `/privacy/` policy (supporting English and Marathi notices where appropriate).
- Validate external links (`rel="noopener noreferrer"` where appropriate) and URL configuration.
- Do not automatically fix dependency vulnerabilities using breaking upgrades.
- Enforce HTTPS in production (and HSTS only after confirming HTTPS and domain readiness).

All WhatsApp consultation (`https://wa.me/919096792332?...`) and click-to-call (`tel:+919096792332`) links must use the centralized reception configuration with a generic administrative message (never medical conditions or patient PII), and make clear that reception coordinates consultations and WhatsApp is neither an appointment confirmation nor an emergency response channel.

---

## 11. Performance

- Minimize client-side JavaScript (vanilla JS only for essential interactions like mobile navigation).
- Optimize images at build time with explicit `width` and `height`.
- Lazy-load below-the-fold images; prioritize the main hero image (`loading="eager"`, `fetchpriority="high"`).
- Self-host `WOFF2` fonts (`font-display: swap`) and avoid unnecessary font downloads.
- Prevent Cumulative Layout Shift (`CLS ≤ 0.1`).
- Avoid excessive network requests.
- Respect `prefers-reduced-motion`.

Follow the engineering performance targets in [SEO.md](./docs/SEO.md) (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`, Lighthouse `90+`/`95+`).

---

## 12. Testing and Validation

Run the appropriate checks after relevant implementation changes:

- TypeScript and Astro diagnostics (`npm run check`)
- Production build (`npm run build`)
- Internal and external link checks
- Mobile and desktop responsiveness (no horizontal overflow `320px–1440px+`)
- Keyboard navigation and focus visibility
- Accessibility checks (WCAG 2.2 AA contrast, landmarks, touch targets)
- WhatsApp and telephone link validation
- SEO metadata and Schema.org JSON-LD structured data validation
- Missing image and placeholder content checks

Expected validation commands once configured:

```bash
npm run check
npm run build
```

Never claim a check passed unless it was actually executed successfully. If browser testing or another validation cannot be performed, explicitly report the limitation.

---

## 13. Permission Boundaries

**The agent may independently:**
- Implement approved website components and pages.
- Fix relevant bugs and improve code readability.
- Optimize existing functionality within approved dependencies.
- Run local tests, type checks, and builds.
- Create necessary files within the approved architecture.

**Explicit approval is required before:**
- Changing project scope or approved routes.
- Changing the technology stack or adding unapproved dependencies.
- Changing branding, wordmark rules, or locked colour values.
- Modifying approved medical or doctor information.
- Deleting important files or executing destructive Git operations.
- Creating external accounts, purchasing services, or deploying/publishing the website.

---

## 14. Git Standards

- Inspect existing changes (`git status`, `git diff`) before editing.
- Preserve unrelated user modifications.
- Use clear, meaningful commit messages.
- Never commit `node_modules/`, `dist/`, secrets, or confidential raw client media.
- Never force-push, reset, or overwrite existing work without permission.

---

## 15. Documentation Maintenance

- Keep existing documentation consistent with approved project decisions.
- Do not silently modify established requirements.
- Do not create unnecessary Markdown files.
- Update `README.md` with practical setup and maintenance instructions once the application is initialized.

---

## 16. Completion Reporting

After every significant task, report concisely and factually:

- What was implemented.
- Files created or modified.
- Validation results.
- Bugs or limitations.
- Assumptions and unresolved decisions.
- Recommended next action.
