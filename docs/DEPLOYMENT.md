# Deployment Readiness Guide — Raman Superspeciality Hospital (V2)

**Last updated:** Phase 7.5 — Final Quality Assurance  
**Hosting Platform:** Cloudflare Pages (Static)

---

## 1. Repository & Build Configuration
- **Git Repository:** Private GitHub repository (`https://github.com/harshwordsbyharshh/raman-hospital.git`)
- **Branches:** `main` (`v1-baseline` at `b00bcf7`) | Active V2 branch: `feature/premium-healthcare-redesign` (merge to `main` only after client sign-off)
- **Build Command:** `npm run build`
- **Build Output Directory:** `dist`
- **Node.js Version:** `v24.x` (project validated on `v24.21.0`, `npm@11.19.0`)

---

## 2. Preview Deployment Configuration (`*.pages.dev`)
- **Environment Variables:** Leave `PUBLIC_DEPLOY_ENV`, `PUBLIC_SITE_URL`, and `PUBLIC_ENABLE_INDEXING` unset (or `PUBLIC_DEPLOY_ENV=preview`).
- **Behavior:** Renders `noindex, nofollow`, `robots.txt` (`Disallow: /`), no sitemap, and shows preview-gated placeholder labels/photos.
- **Access Control (Mandatory):** Enable **Cloudflare Access** (OTP/email allowlist) on all `*.pages.dev` preview URLs before sharing externally. Do not rely on `noindex` or `robots.txt` as access control.

---

## 3. Production Environment Variables (Custom HTTPS Domain Only)
Configure in Cloudflare Pages **Production** environment only after [CLIENT-APPROVAL.md](./CLIENT-APPROVAL.md) is signed off:
- `PUBLIC_DEPLOY_ENV=production`
- `PUBLIC_SITE_URL=https://<confirmed-domain>` *(must be `https://`, non-localhost, non-`*.pages.dev`)*
- `PUBLIC_ENABLE_INDEXING=true` *(set only when explicitly authorized for public search indexing)*

---

## 4. Custom Domain, Security Headers & HSTS Activation
1. Attach confirmed custom domain in Cloudflare Pages Custom Domains and enable **Always Use HTTPS**.
2. Verify `public/_headers` response headers on live URLs via `curl -I` / DevTools (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and `Cache-Control`).
3. Verify zero CSP console errors across all 6 routes, mobile menu drawer, and speciality tabs.
4. **HSTS Activation:** Once HTTPS is verified stable across the custom domain, add `Strict-Transport-Security: max-age=31536000; includeSubDomains` to `/*` in `public/_headers`.

---

## 5. Post-Deployment Verification, Rollback & SEO Setup
- **Rollback Procedure:** In Cloudflare Pages **Deployments**, click **Rollback to this deployment** on the last known-good build (or revert `main` via Git).
- **Performance Checks:** Run PageSpeed Insights / Lighthouse (Mobile & Desktop) on `/`, `/about/`, `/specialities/`, `/` (repeat after final photography integration) and verify Brotli compression & `Cache-Control` headers.
- **Google Search Console:** Create Domain property, verify via DNS TXT, submit `<PUBLIC_SITE_URL>/sitemap-index.xml`, and inspect `/`, `/about/`, `/specialities/`, `/contact/`.
- **Google Business Profile:** Claim/align official listing (`Raman Superspeciality Hospital`, `Bhargav Layout, New Doctor Line, Bus Stand Road, Parbhani, Maharashtra 431401`, `+91 98221 31205`), add verified hours & approved photos.
