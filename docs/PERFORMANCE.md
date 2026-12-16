# Performance Engineering & Optimization Guide — Raman Superspeciality Hospital (V2)

**Last updated:** Phase 7.4 — Performance Optimization  
**Target Hosting:** Cloudflare Pages (Static Output: `output: 'static'`)

---

## 1. Performance Baseline & Post-Optimization Measurements

All sizes below are **measured** on the local `dist/` build output (preview mode, where the 3 preview photographs are included). In `PUBLIC_DEPLOY_ENV=production` builds, the 3 unapproved preview WebP files (`154,640 B` combined) are excluded.

| Metric | Baseline (Before) | Optimized (After) | Delta |
|---|---:|---:|---:|
| Total `dist/` files | 25 | 24 | -1 |
| Total `dist/` uncompressed size | 977,228 B | 854,035 B | -123,193 B (-12.6%) |
| `apple-touch-icon.png` (180×180) | 64,393 B | 17,815 B | -46,578 B (-72.3%) |
| `favicon-192x192.png` (192×192) | 71,974 B | 19,823 B | -52,151 B (-72.5%) |
| `manrope-latin-variable.woff2` (unused V1) | 24,532 B | Removed | -24,532 B (-100%) |
| `astro build` duration | 29.17s | 23.58s | -5.59s |

---

## 2. Asset Size Inventory (Post-Optimization)

- **HTML (raw / gzipped):**
  - `/` (`dist/index.html`): `67,681 B` / `9,772 B`
  - `/about/`: `49,381 B` / `7,578 B`
  - `/specialities/`: `50,419 B` / `6,958 B`
  - `/contact/`: `36,073 B` / `6,060 B`
  - `/privacy/`: `34,807 B` / `7,495 B`
  - `/404.html`: `27,592 B` / `4,686 B`
- **CSS (shared external bundle):** `37,630 B` raw / `7,768 B` gzipped (`dist/_astro/BaseLayout.*.css`).
- **JavaScript (deferred external):**
  - `/scripts/mobile-nav.js` (all routes): `2,653 B` raw / `841 B` gzipped.
  - `/scripts/specialities-tabs.js` (`/` only): `3,251 B` raw / `999 B` gzipped.
- **Self-Hosted Fonts (`dist/fonts/`):**
  - `inter-latin-variable.woff2`: `48,368 B` (preloaded in `BaseLayout.astro`).
  - `noto-sans-devanagari-variable.woff2`: `120,056 B` (loaded on demand via `unicode-range` + `font-display: swap`).
  - `LICENSES.txt`: `13,362 B`.
- **Images (`dist/_astro/*.webp` & `dist/social/og-default.png`):**
  - `hospital-emblem` (Header): `12,452 B` | `hospital-emblem` (Footer): `10,210 B` | `marathi-wordmark`: `18,622 B`
  - Preview-only photos: `clinical-observation-room` (`44,442 B`), `urology-clinic-corridor` (`44,680 B`), `raman-diagnostic-exterior` (`65,518 B`)
  - `og-default.png` (1200×630 social card, not loaded on page view): `124,984 B`

---

## 3. Optimization Findings & Changes Implemented

1. **Removed unused V1 font (`manrope-latin-variable.woff2`):** Superseded by `Inter` in V2; removing it eliminated `24.5 KB` of dead build output.
2. **Optimized `apple-touch-icon.png` and `favicon-192x192.png`:** Re-encoded with `sharp` palette/level-9 PNG compression, saving `98.7 KB` combined without altering `180×180` / `192×192` dimensions.
3. **Added `/scripts/*` revalidation caching in `public/_headers`:** `Cache-Control: public, max-age=86400, must-revalidate` for unversioned interactive scripts.
4. **Retained lean JS/CSS architecture:** `7.8 KB` gzipped CSS and `< 1.9 KB` gzipped total JS (no hydration frameworks, no third-party scripts).

---

## 4. Font, Image, JS & CSS Strategy

- **Fonts:** Only `inter-latin-variable.woff2` (`48.4 KB`) is preloaded; `noto-sans-devanagari-variable.woff2` (`120 KB`) uses `unicode-range` + `font-display: swap` so English-only views avoid blocking on Devanagari glyphs while Marathi text renders cleanly.
- **Images:** Header branding uses `loading="eager"` + `fetchpriority="high"`; Footer and below-the-fold images use `loading="lazy"` + `decoding="async"` with explicit `width`/`height` and `aspect-[...]` containers.
- **JavaScript & CSS:** Zero render-blocking JS (`defer` on `/scripts/*.js`), route-scoped `specialities-tabs.js`, single external Tailwind v4 CSS bundle (`7.8 KB` gzipped), strict CSP compatible (`script-src 'self'; style-src 'self'`).

---

## 5. Future Photography Performance Budgets

When final hospital and doctor photographs are supplied:
- **Desktop Hero (1440–1600px wide, 16:9 / ~510px crop):** Target `<= 250–350 KB` WebP (`loading="eager"`, `fetchpriority="high"`, explicit dimensions).
- **Mobile Hero (640–800px wide):** Target `<= 100–150 KB` WebP via responsive `widths`/`sizes`.
- **Doctor Portraits (5 × 4:5 portrait, ~480×600px):** Target `<= 40–80 KB` each (`loading="lazy"`).
- **Infrastructure / Facility Photos (4:3, ~800–1200px wide):** Target `<= 80–150 KB` each (`loading="lazy"`).
- **Mandatory:** Strip all EXIF/GPS metadata and gate unapproved photos out of `PUBLIC_DEPLOY_ENV=production`.

---

## 6. Caching Policy (`public/_headers`)

- `/_astro/*` (content-hashed CSS & WebP): `public, max-age=31536000, immutable`
- `/fonts/*` (unversioned WOFF2): `public, max-age=604800, must-revalidate`
- `/scripts/*` (unversioned JS): `public, max-age=86400, must-revalidate`
- HTML, `robots.txt`, `sitemap-*.xml`: Default edge/revalidation behaviour so updated hospital timings, privacy notices, and contact info reach returning visitors promptly.

---

## 7. Core Web Vitals Readiness & Lighthouse Limitations

- **LCP:** Currently dominated by the Hero `<h1>` / container (`~9.8 KB` gzipped HTML + `7.8 KB` gzipped CSS + `48.4 KB` preloaded `Inter` WOFF2). When the final hero photograph is supplied, it must use `loading="eager"` and `fetchpriority="high"`.
- **CLS:** Explicit `width`/`height` on all `<Image />` elements and `aspect-[...]` containers on all photo/placeholder slots prevent layout shift (`target <= 0.1`).
- **INP:** Minimal DOM-only event listeners (`mobile-nav.js` and `specialities-tabs.js` `< 1 KB` gzipped each) with no heavy main-thread work.
- **Testing Limitation:** Automated Lighthouse / Chrome DevTools runs could not execute locally due to `DevToolsActivePort ENOENT` (Chrome remote debugging unavailable). Laboratory Lighthouse and field CrUX/INP metrics are **NOT MEASURED** and must be verified on a live Cloudflare Pages preview/production URL.

---

## 8. Post-Deployment Testing Checklist

- [ ] Run PageSpeed Insights / Lighthouse (Mobile & Desktop) on `/`, `/about/`, `/specialities/`, `/contact/`.
- [ ] Verify Cloudflare Brotli compression and `Cache-Control` headers via `curl -I` / DevTools Network tab.
- [ ] Verify LCP, CLS (`<= 0.1`), and zero CSP console errors after final hero and doctor photographs are integrated.
- [ ] Review the 4 moderate build-time advisories (`css-what`/`css-select`/`svgo` via `astro`) when upstream non-breaking Astro patch releases are available.
