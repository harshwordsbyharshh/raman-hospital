# Security Architecture & Hardening Guide — Raman Superspeciality Hospital (V2)

**Last updated:** Phase 7.2 — Production Security Hardening  
**Hosting Target:** Cloudflare Pages (Static Output: `output: 'static'`)

---

## 1. Attack Surface Assessment

This website is a static-first Astro showcase with **no** backend runtime, **no** database, **no** authentication, **no** contact/appointment forms, **no** cookies, **no** analytics trackers, and **no** third-party embedded scripts or iframes.

The realistic attack surface is limited to:
1. **Static HTTP response hardening & clickjacking/MIME protection** at the Cloudflare Pages CDN edge (`public/_headers`).
2. **Client-side DOM interactions** in two small vanilla JS files (`public/scripts/mobile-nav.js` and `public/scripts/specialities-tabs.js`).
3. **JSON-LD structured data serialization** (`src/components/seo/StructuredData.astro`).
4. **External outbound navigation** (`https://wa.me/919096792332?...`, `tel:+919096792332`).
5. **Build-time dependencies** (`astro`, `svgo`, `css-select`, `css-what`) and **environment gating** (`PUBLIC_DEPLOY_ENV`, `PUBLIC_SITE_URL`, `PUBLIC_ENABLE_INDEXING`).
6. **Photography & PII hygiene** (preventing unapproved or privacy-sensitive hospital photos or internal contacts from entering Git or production `dist/`).

---

## 2. Cloudflare Pages Security Headers (`public/_headers`)

Applied to `/*`:
- `X-Content-Type-Options: nosniff` — Prevents MIME-type sniffing.
- `Referrer-Policy: strict-origin-when-cross-origin` — Prevents full-path referrer leakage to external origins.
- `X-Frame-Options: DENY` — Legacy clickjacking protection.
- `Cross-Origin-Opener-Policy: same-origin` — Isolates top-level browsing context.
- `Permissions-Policy: accelerometer=(), autoplay=(), camera=(), display-capture=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()` — Disables unused browser hardware/sensor APIs.
- `Content-Security-Policy` (see Section 3 below).

> [!NOTE]
> `public/_headers` is enforced by Cloudflare Pages on deployment; local `astro preview` does not simulate Cloudflare edge headers. Live header verification must be performed post-deploy.

---

## 3. Content Security Policy (CSP) & Justifications

```text
default-src 'none';
script-src 'self';
style-src 'self';
img-src 'self' data:;
font-src 'self';
connect-src 'self';
object-src 'none';
base-uri 'self';
frame-ancestors 'none';
form-action 'none';
frame-src 'none';
upgrade-insecure-requests
```

- **`script-src 'self'` (no `'unsafe-inline'`, no `'unsafe-eval'`):** Interactive scripts are served as static external files (`/scripts/mobile-nav.js`, `/scripts/specialities-tabs.js`). `<script type="application/ld+json">` is non-executable metadata and is unaffected by `script-src`.
- **`style-src 'self'` (no `'unsafe-inline'`):** All CSS is compiled into external `/_astro/*.css` bundles; zero inline `<style>` blocks exist.
- **`img-src 'self' data:`:** All images are self-hosted or Astro-optimized local WebP/PNG assets.
- **`font-src 'self'`:** Fonts (`Inter`, `Noto Sans Devanagari`) are self-hosted in `public/fonts/`; zero external font providers are contacted.
- **`form-action 'none'; frame-src 'none'; object-src 'none'; frame-ancestors 'none'`:** Zero HTML forms, zero iframes/embeds, zero plugins, zero framing.
- **No WhatsApp / Google Maps whitelisting:** Outbound `<a href="https://wa.me/...">` links do not load resources and do not belong in `script-src`, `img-src`, or `connect-src`.

---

## 4. HTTPS & HSTS Activation Strategy

- Zero `http://` resource references, zero mixed content, and zero hardcoded localhost URLs exist in source or build output.
- `PUBLIC_SITE_URL` validation in `src/config/site.ts` and `astro.config.mjs` rejects non-`https:` URLs, `localhost`, `127.0.0.1`, `::1`, and `*.pages.dev`.
- **HSTS Activation (Post-Domain Confirmation):** Do not enable HSTS `preload` prematurely. Once the final custom domain is live on Cloudflare with valid HTTPS, add:
  ```text
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  ```
  to `/*` in `public/_headers` (and consider `preload` only after verifying permanent HTTPS across all subdomains).

---

## 5. Dependency Audit Findings

- `npm audit` and `npm audit --omit=dev` report **4 moderate** vulnerabilities in the transitive build-time chain: `astro >=5.16.0` → `svgo >=2.0.0` → `css-select 2.1.0 - 6.0.0` → `css-what 2.0.0 - 8.0.0` (`GHSA-4x64-245j-54h4`, `GHSA-2xp8-p559-r942`, `GHSA-9j36-46c5-8qff`).
- **Exposure:** Build-time only on trusted local assets; `astro` and `svgo` do not execute in the browser or on a production server. `npm audit fix --force` is rejected because it downgrades `astro` to `5.15.9` (breaking change).

---

## 6. Environment, Photography & Access-Control Safeguards

- **Fail-Closed Environment Variables:**
  - `PUBLIC_DEPLOY_ENV`: Must be `"production"` (alongside a valid HTTPS `PUBLIC_SITE_URL`) to disable placeholders (`allowPlaceholders = false`).
  - `PUBLIC_SITE_URL`: Must be a valid `https:` non-localhost/non-`*.pages.dev` origin.
  - `PUBLIC_ENABLE_INDEXING`: Must be `"true"` (with `deployEnv === "production"`) to allow `index, follow` and `Allow: /` in `robots.txt`.
- **Photography Exclusion:** Pending-approval preview photos (`clinical-observation-room.webp`, `urology-clinic-corridor.webp`, `raman-diagnostic-exterior.webp`) are loaded via conditional dynamic `import(...)` gated on `import.meta.env.PUBLIC_DEPLOY_ENV !== "production" && siteConfig.allowPlaceholders` so Vite/Astro never emits them into `dist/_astro/` in production builds.
- **Preview Access Control:** `noindex, nofollow` and `robots.txt` are **not** access controls. Client-review preview deployments (e.g., `*.pages.dev`) must be protected with **Cloudflare Access** before sharing externally.

---

## 7. Production Security Verification Checklist

- [ ] Confirm custom HTTPS domain (`PUBLIC_SITE_URL`) and enable Cloudflare Always Use HTTPS.
- [ ] Protect preview branches with Cloudflare Access.
- [ ] Deploy with `PUBLIC_DEPLOY_ENV=production` and inspect `dist/_astro/` to confirm zero unapproved preview photos.
- [ ] Verify live HTTP response headers (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) via `curl -I` / browser DevTools.
- [ ] Verify zero CSP console violations across all 6 routes, mobile menu drawer, and speciality tabs.
- [ ] Enable `Strict-Transport-Security` after confirming HTTPS stability on the custom domain.
