# Consolidated QA Report — Raman Superspeciality Hospital (V2)

**Last updated:** Phase 7.5 — Final Quality Assurance  
**Branch:** `feature/premium-healthcare-redesign`

---

## 1. Test Results Matrix

| Category | Test Case | Method | Expected | Actual | Status | Evidence / Remaining Action |
|---|---|---|---|---|---|---|
| **Routes** | All 6 routes (`/`, `/about/`, `/specialities/`, `/contact/`, `/privacy/`, `/404.html`) | `astro build` + HTML scan | 6 routes build cleanly, 1 `<h1>` each | 6 routes + `/robots.txt` built, `h1Count: 1` each | **PASS** | Automated `dist/` inspection |
| **Responsive (320px)** | 2-col doctor grid readability at `320px` | Code inspection (`DoctorsSection.astro`) | Readable without cramped text | Fixed to `grid-cols-1 min-[360px]:grid-cols-2` | **PASS** (Static) | Live browser visual check pending |
| **Live Browser / AT** | `320px`–`1920px` layout, 200% zoom, mobile drawer, tabs, keyboard/SR | Browser subagent + `Get-Command` | Render & interaction verified | `DevToolsActivePort ENOENT`; no browser on `PATH` | **NOT TESTED** | Run manual checklist in local Chrome/Edge |
| **Hospital NAP** | Name, Marathi name, Bhargav Layout, PIN `431401`, `+91 90967 92332` | Source & `dist/` scan | Consistent everywhere, no manager PII | Verified `431401`, `tel:+919096792332`, `wa.me/919096792332`, `hasSatpute: false` | **PASS** | `dist/` HTML verified |
| **Env Matrix (A–F)** | 6 env configs (preview, no URL, HTTP, `*.pages.dev`, HTTPS noindex/index) | `run-env-matrix.mjs` (`astro build`) | Fail-closed indexing & photo exclusion | All 6 configs matched expected outputs | **PASS** | `hasPreviewPhoto: false` in B–F; sitemap only in F |
| **Security & CSP** | `public/_headers`, external `/scripts/*.js`, JSON-LD escaping | Static `dist/` audit | 0 inline exec scripts, 0 inline styles, safe JSON-LD | `inlineExecScripts: 0`, `styles: 0`, `httpRefs: 0`, `_headers` present | **PASS** (Static) | Live Cloudflare header enforcement **NOT TESTED** |
| **Dependencies** | `npm audit` & `npm audit --omit=dev` | npm CLI | Identify advisories | 4 moderate (`css-what` via `astro`/`svgo`) | **DEFERRED** | Build-time only; avoid breaking downgrade |
| **Privacy & DPDP** | Zero forms/cookies/trackers; complete Marathi notice draft; `privacy` `noindex` | Source & `dist/` scan | 0 cookies/storage/trackers; `noindex` on `/privacy/` | `cookieOrStorageHits: 0`, `externalTrackerHits: 0`, `privacyNoindex: true` | **PASS** (Tech) | Legal & Marathi translation review **BLOCKED** |
| **Performance** | Asset sizes, unused `Manrope` removal, PNG icon compression | `perf-baseline.mjs` | Lean `dist/` output | `dist/` reduced `977,228 B` → `854,035 B` (`-12.6%`) | **PASS** (Static) | Lighthouse lab & CrUX **NOT TESTED** |
| **Photography** | Authentic hero, intro, 5 doctor portraits, 3 preview approvals | `ASSET-INVENTORY.md` | Approved production photos | Missing hero, intro, 5 doctor portraits; 3 previews pending sign-off | **BLOCKED** | Client supply & sign-off required |

---

## 2. Defects Discovered & Resolved in Phase 7.5
1. **Low / Medium (Responsive):** Two-column mobile doctor grid (`grid-cols-2`) was overly tight at `320px` (`~136px` per column). **Resolved** in `DoctorsSection.astro` via `grid-cols-1 min-[360px]:grid-cols-2` (stacks cleanly at `320px`, 2 columns at `>= 360px`).
2. **Medium (Privacy Completeness):** Marathi notice in `src/pages/privacy.astro` was a short summary. **Resolved** by expanding `#mr-summary` into a complete equivalent Marathi notice draft marked as requiring human & legal review.

---

## 3. Unresolved Items & Launch Blockers
- **Critical / High Launch Blockers:**
  - Client confirmation of legal entity name, verified privacy/grievance contact, doctor qualifications/names, specialities/facilities, and opening/OPD hours.
  - Client publication approval for the 3 preview photos + supply of missing Hero, Introduction, and 5 Doctor Portrait photographs.
  - Human & legal approval of English & Marathi Privacy Policy (`src/pages/privacy.astro`).
  - Confirmed HTTPS custom domain (`PUBLIC_SITE_URL`) and Cloudflare Access setup on preview deployments.
- **Deferred (Non-Blocking unless requested):** Exact Google Maps URL and GPS coordinates.
- **Post-Deploy Verification Required:** Live browser responsive/accessibility testing, Cloudflare `_headers` / strict CSP verification, and Lighthouse/PageSpeed runs.

---

## 4. Manual Browser Testing Checklist (For Local Chrome / Edge)
1. Open `npm run preview` (`http://localhost:4321/`) at `320px`, `390px`, `768px`, `1024px`, `1440px`, `1920px`, and `200%` zoom; verify zero horizontal overflow.
2. Test Mobile Navigation drawer open/close, `Escape`, `Tab` focus trap, focus restoration, and link dismissal.
3. Test all 6 Medical Speciality tabs via click, `ArrowUp`/`ArrowDown`, `Home`, and `End`.
4. Verify all internal routes, `#anchors`, `tel:+919096792332`, and `https://wa.me/919096792332` links.
