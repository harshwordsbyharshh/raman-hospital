# SEO Strategy & Implementation Guide

**Project:** Raman Superspeciality Hospital Website  
**Agency:** ÖTZI  
**Reference Documents:** [PRD.md](./PRD.md) | [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) | [ARCHITECTURE.md](./ARCHITECTURE.md)  

> [!NOTE]
> **How to Read This Document:**
> Each section clearly distinguishes between **Confirmed Requirements** (locked in `PRD.md` / `ARCHITECTURE.md`), **Proposed Implementation** (technical approach for Astro), **Preliminary Candidates** (unvalidated keyword ideas), **Pending Verification / Research**, and **Post-Launch Responsibilities**.

---

## 1. SEO Objectives *(Confirmed)*

The website must:

- Establish Raman Superspeciality Hospital's organic search presence.
- Improve local search visibility in **Parbhani** and surrounding areas of Maharashtra.
- Help patients discover the hospital's six medical specialities and five specialist doctors.
- Improve visibility for branded hospital searches (English and Marathi).
- Provide accurate, trustworthy, accessible hospital information.
- Generate genuine consultation enquiries directly through hospital reception (WhatsApp and phone).
- Maintain strong technical SEO and Core Web Vitals performance.

**Guardrails:**
- Do **not** guarantee search rankings, traffic volume, or patient enquiry numbers.
- **GEO (Generative Engine Optimization)** is explicitly excluded from scope.

---

## 2. Business & NAP Information *(Confirmed + Pending)*

Consistent **Name, Address, and Phone (NAP)** details must be maintained across every website page, structured data block, and external directory listing:

| Field | Value | Status |
| :--- | :--- | :--- |
| **English Name** | Raman Superspeciality Hospital | Confirmed |
| **Marathi Name** | रमण सुपरस्पेशालिटी हॉस्पिटल | Confirmed |
| **Target Location** | Parbhani, Maharashtra, India | Confirmed |
| **Street / Area (English)** | Bhargav Layout, New Doctor Line, Bus Stand Road, Parbhani, Maharashtra — 431401, India | Confirmed |
| **Address (Marathi)** | भार्गव ले-आउट, न्यू डॉक्टर लाईन, बस स्टँड रोड, परभणी, महाराष्ट्र — ४३१४०१ | Confirmed |
| **Official Reception & WhatsApp** | `+91 90967 92332` | Confirmed |
| **Hospital Manager (Internal)** | Ram Satpute | Internal only — **do not publish** |
| **Canonical Production Domain** | *Pending domain registration* | Pending |
| **Opening Hours** | *Pending verification* | Pending |
| **Google Maps URL & Coordinates** | *Pending verification* | Pending |

> [!CAUTION]
> **NAP Privacy Rule:** Never publish additional phone numbers or the hospital manager's personal/direct contact details. Only `+91 90967 92332` may appear publicly.

---

## 3. SEO Scope *(Confirmed)*

| Included | Excluded |
| :--- | :--- |
| Technical SEO (static HTML, sitemap, `robots.txt`, canonicals, HTTP status) | GEO (Generative Engine Optimization) |
| On-page SEO (headings, metadata, internal linking, natural copy) | Black-hat SEO, keyword stuffing, doorway pages |
| Local SEO (NAP consistency, Google Business Profile, local citations) | Paid backlinks, fake reviews, review gating |
| Keyword research & competitor analysis | Automatically generated medical articles / blog |
| Healthcare content quality & E-E-A-T alignment | Guaranteed ranking claims |
| Image SEO & JSON-LD structured data | Unnecessary paid SEO tool subscriptions |
| Free search performance monitoring | Client-side tracking of patient messages or medical data |

---

## 4. Keyword Research Strategy *(Pending Research + Preliminary Candidates)*

Keyword research must be grounded in actual hospital services, local patient search behaviour in Parbhani, and competitor gaps — using free tools:

- Google Search & Google Autocomplete
- Google Trends
- Google Keyword Planner (where accessible)
- Google Maps local pack results
- Google Search Console & Google Business Profile performance data (post-launch)

### Preliminary Keyword Candidates *(Unverified — Not Search-Volume Data)*

| Category | Preliminary Keyword Candidates |
| :--- | :--- |
| **Primary / Brand & Local** | `Superspeciality hospital in Parbhani`, `Raman Superspeciality Hospital`, `Raman Hospital Parbhani` |
| **Urology & Andrology** | `Urologist in Parbhani`, `Urology hospital in Parbhani`, `Kidney stone treatment in Parbhani` |
| **Orthopaedics** | `Orthopaedic doctor in Parbhani`, `Joint replacement in Parbhani` |
| **General & Laparoscopic Surgery** | `General surgeon in Parbhani`, `Laparoscopic surgery in Parbhani` |
| **Obstetrics, Gynaecology & Infertility** | `Gynaecologist in Parbhani` |
| **Radiology** | `Radiology services in Parbhani` |

> [!IMPORTANT]
> These are preliminary candidates only. Never fabricate search volumes, keyword difficulty scores, or competitor rankings, and never target treatments or procedures that the hospital does not actually provide.

---

## 5. Keyword Mapping & Page Architecture *(Confirmed)*

Maintain the exact approved sitemap without adding new routes:

| Route | Primary Search Intent | Indexable |
| :--- | :--- | :--- |
| `/` | Hospital brand searches and broad local superspeciality hospital searches in Parbhani | Yes |
| `/about/` | Hospital credibility, background, infrastructure, and patient-care approach | Yes |
| `/specialities/` | Medical specialities, clinical departments, and verified services | Yes |
| `/contact/` | Hospital address, reception phone/WhatsApp, opening hours, and directions | Yes |
| `/privacy/` | Website privacy notice (no patient data collection) | Yes |
| `/404.html` | Error handling fallback | **No** (`noindex`) |

- Each page targets a distinct intent to prevent keyword cannibalization and duplicate content.
- Dedicated speciality sub-pages may only be considered in a future phase if keyword research, verified clinical content, and client approval justify them.

---

## 6. Technical SEO *(Proposed Implementation)*

### Rendering & Crawlability
- Pre-render all public pages as static HTML via Astro (`output: 'static'`).
- Ensure all core hospital, doctor, speciality, and contact content is present in raw HTML without requiring client-side JavaScript execution.
- Use semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and standard `<a href="...">` links for navigation.

### Metadata (`src/components/seo/SEOHead.astro`)
Every indexable page must define:
- Unique `<title>` and `<meta name="description">` written for human clarity and search relevance (never duplicated across pages).
- `<link rel="canonical" href="..." />` generated only once the production domain is finalized (do not invent a domain during development).
- Appropriate `<meta name="robots" ...>` directives (`index, follow` in production; `noindex, nofollow` in preview/development environments).
- Open Graph tags (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`) with a dedicated social sharing image in `public/social/`.

### URL Structure
- Lowercase, human-readable slugs with a consistent trailing-slash policy (`trailingSlash: 'always'` in `astro.config.mjs`).
- Single canonical HTTPS domain in production, with alternate variants (`http://`, `www`/non-`www`) permanently redirected (`301`) to the preferred domain.

### XML Sitemap (`@astrojs/sitemap`)
- Configure `@astrojs/sitemap` with the confirmed production `site` URL.
- Include only valid, canonical, indexable production pages (`/`, `/about/`, `/specialities/`, `/contact/`, `/privacy/`).
- Exclude `/404.html` and any non-indexable routes using the sitemap integration's `filter` option.
- Submit the sitemap URL to Google Search Console after production launch.

### Robots.txt (`src/pages/robots.txt.ts`)
- Generate `dist/robots.txt` at build time using the confirmed production site URL:
  - Allow crawling of public production pages.
  - Reference the full `Sitemap:` URL.
- **Environment Protection:** Prevent preview/staging deployments from being indexed using `noindex, nofollow` (`<meta name="robots">` and/or `X-Robots-Tag` HTTP header in Cloudflare Pages), as `robots.txt` alone only controls crawling and does not guarantee de-indexing.

### HTTP Status Codes
- Valid public routes return `HTTP 200`.
- Non-existent URLs serve `404.html` with `HTTP 404` (avoid soft 404s and broken internal links).
- Domain/URL canonical redirects use permanent `301`/`308` status codes.

---

## 7. On-Page SEO *(Proposed Implementation)*

- **Heading Hierarchy:** Exactly one descriptive `<h1>` per page, logical `<h2>` section headings, and `<h3>` subheadings where appropriate.
- **Natural Copy:** Integrate Parbhani and speciality terms naturally within meaningful, verified hospital copy — avoid unnatural repetition of city names, hidden text, or keyword-stuffed `alt` attributes.
- **Internal Linking:** Use descriptive anchor text connecting:
  - `/` → `/about/` and `/specialities/`
  - `/specialities/` → `/contact/`
  - `/about/` → relevant hospital and speciality information
  - All primary pages → reception contact actions and `/contact/`

---

## 8. Healthcare Content Quality & E-E-A-T *(Confirmed Guardrails)*

Medical/healthcare content is high-trust ("Your Money or Your Life" / YMYL). Follow Google's people-first content principles and demonstrate **Experience, Expertise, Authoritativeness, and Trustworthiness (E-E-A-T)** *(note: E-E-A-T is a holistic quality framework, not a standalone numerical ranking score)*:

**Mandatory Pre-Publication Verification:**
1. Confirm exact English spellings, qualifications, designations, and registration numbers for all five doctors.
2. Confirm actual treatments, procedures, and in-house diagnostic/surgical facilities.
3. Confirm emergency service availability (or explicitly omit if not 24/7 verified) and OPD/hospital timings.
4. Supply authentic hospital and doctor photographs approved for public use.
5. Obtain formal client sign-off on all clinical copy.

**Strictly Prohibited Content:**
- Fake testimonials or fabricated patient reviews
- Unverified medical outcomes, guaranteed cures, or unsupported clinical claims
- Fabricated accreditations, awards, or invented doctor experience
- Unsupported superlatives (e.g., *"Best Hospital"*, *"No. 1 Hospital"*)
- Unverified development placeholders shipped to production

---

## 9. Structured Data *(Proposed Implementation)*

Generate clean JSON-LD via `src/components/seo/StructuredData.astro` and `src/utils/schema.ts` strictly from verified configuration in `src/config/hospital.ts`:

- **Candidate Schema.org Types:** `Hospital` (or `MedicalClinic`), `Organization`, `PostalAddress`, `BreadcrumbList`, and `WebSite` (where appropriate).
- **Verified Properties to Include (when confirmed):**
  - Hospital name (`Raman Superspeciality Hospital`) and alternate Marathi name
  - Canonical website URL and verified logo URL
  - Reception telephone (`+91-90967-92332`)
  - `PostalAddress` (including verified PIN code)
  - `openingHoursSpecification` (once verified)
  - `geo` coordinates (`GeoCoordinates`, once verified)
  - `medicalSpecialty` (matching verified hospital departments)
  - Official social profiles (`sameAs`, if applicable)
- **Strict Rules:**
  - Never invent missing properties, `AggregateRating`, `Review`, or unverified accreditations.
  - Distinguish valid Schema.org syntax from Google's specific rich-result eligibility; structured data does not guarantee rich results or higher rankings.
  - Validate before launch using **Schema Markup Validator** and **Google Rich Results Test**.

---

## 10. Image SEO *(Proposed Implementation)*

- Use genuine, client-supplied hospital photography processed at build time via Astro `<Image />` / `<Picture />` (`WebP`/`AVIF`, responsive `widths`/`sizes`, explicit `width` and `height`).
- Use `loading="eager"` and `fetchpriority="high"` on the hero image; `loading="lazy"` on below-the-fold images.
- Use descriptive, kebab-case filenames reflecting actual facilities (e.g., `raman-hospital-exterior.webp`, `raman-hospital-reception.webp`, `raman-hospital-consultation-room.webp`).
- Write concise, accurate `alt` text describing the image without keyword stuffing.
- Never include identifiable patient faces or confidential medical records in photographs.

---

## 11. Local SEO *(Confirmed Priority + Post-Launch)*

Local visibility in Parbhani is a primary driver of genuine patient enquiries:

- **Google Business Profile (GBP) Alignment:**
  - Official name: `Raman Superspeciality Hospital` (never stuff promotional keywords into the business name).
  - Verified street address + PIN code, primary phone (`+91 90967 92332`), accurate primary/secondary categories, verified opening hours, official website URL, and authentic hospital photos.
- **Directory & Profile Consistency:** Keep identical NAP across the website, Google Business Profile, Google Maps, Justdial, legitimate healthcare directories, and official social profiles.
- **Patient Reviews:** Encourage genuine patient feedback ethically; never use fake reviews, incentives, or review gating. Respond to reviews professionally without disclosing any patient health information.

---

## 12. Competitor Analysis *(Pending Research)*

Once the hospital's exact treatments and facilities are confirmed, audit **~5 relevant local hospital or speciality competitors** in Parbhani to evaluate:

- Organic search visibility & Google Maps local pack presence
- Site structure, speciality page depth, titles, and heading patterns
- Local keyword targeting and content gaps/opportunities
- Mobile usability, PageSpeed/Core Web Vitals, and GBP completeness
- Legitimate local directory citations and backlinks

*Do not copy competitor content or fabricate competitor findings prior to conducting the actual audit.*

---

## 13. Website Performance *(Engineering Targets)*

Target strong **Core Web Vitals** (evaluated in the field at the **75th percentile** once sufficient real-user data exists):

| Metric / Audit | Engineering Target |
| :--- | :--- |
| **LCP (Largest Contentful Paint)** | `≤ 2.5s` |
| **INP (Interaction to Next Paint)** | `≤ 200ms` |
| **CLS (Cumulative Layout Shift)** | `≤ 0.1` |
| **Lighthouse (Performance / Accessibility / Best Practices / SEO)** | `90+` / `95+` / `95+` / `95+` |

*(These are internal engineering benchmarks, not guarantees of search rankings.)*

Achieved via static HTML, build-time image optimization, self-hosted `WOFF2` fonts, minimal JS, no heavy animation libraries, and no auto-loaded external map `<iframe>` embeds.

---

## 14. SEO Monitoring Tools *(Post-Launch — Free Tools)*

| Tool | Purpose |
| :--- | :--- |
| **Google Search Console** | Organic impressions, clicks, CTR, average position, indexing status, Core Web Vitals |
| **Google Business Profile** | Local search views, map directions requests, call clicks |
| **PageSpeed Insights & Lighthouse** | Lab & field Core Web Vitals and accessibility/SEO audits |
| **Google Rich Results Test & Schema Markup Validator** | JSON-LD structured data validation |
| **Bing Webmaster Tools** | Optional secondary search indexing |
| **Cloudflare Web Analytics** | Optional privacy-first traffic overview (subject to approval) |

> [!CAUTION]
> **Analytics Privacy Rule:** Monitoring must never collect patient PII, WhatsApp message contents, or medical information.

---

## 15. Off-Page SEO *(Ethical Recommendations)*

- **Recommended:** Accurate local business citations, legitimate Indian healthcare directories, genuine local community/medical partnerships, consistent official social profiles.
- **Prohibited:** Spam backlinks, link farms, automated comment links, private blog networks (PBNs), fake directory blasts, or paid link schemes.

---

## 16. Pre-Launch SEO Checklist

- [ ] Unique, accurate `<title>` and `<meta name="description">` on every indexable page
- [ ] Confirmed canonical production domain configured and `<link rel="canonical">` verified
- [ ] Valid XML sitemap (`@astrojs/sitemap`) excluding `/404.html` and non-indexable routes
- [ ] Valid `robots.txt` pointing to production sitemap; `noindex` removed from production and enforced on preview/staging
- [ ] All internal links crawlable (`<a>`), working mobile navigation, zero broken links (`HTTP 200` on valid routes, `HTTP 404` on missing routes)
- [ ] Validated JSON-LD structured data with zero fabricated ratings or unverified properties
- [ ] All hospital info, opening hours, facilities, and doctor details verified and client-approved
- [ ] Consistent NAP (`+91 90967 92332`) with zero unauthorized numbers
- [ ] Working WhatsApp and `tel:` links across all CTAs
- [ ] Single `<h1>` per page, logical heading hierarchy, optimized images with accurate `alt` text
- [ ] HTTPS enforced and alternate domain variants redirected (`301`/`308`) to canonical domain
- [ ] Zero unverified placeholders remaining in production
- [ ] Google Search Console verified, sitemap submitted, and Google Business Profile aligned with website URL

---

## 17. Initial vs. Ongoing SEO Responsibilities

| Phase | Scope |
| :--- | :--- |
| **Initial Website SEO** *(Included in build)* | Technical SEO architecture, metadata, keyword mapping, JSON-LD structured data, sitemap & `robots.txt`, image optimization, Search Console setup, GBP information alignment |
| **Ongoing SEO** *(Per agreed service package only)* | Search Console & GBP performance analysis, keyword & competitor monitoring, GBP updates, content refinements, local citations, legitimate backlink outreach, periodic technical audits & reporting |

*(Ongoing SEO work is governed by the agreed ÖTZI service package and is not assumed to be unlimited.)*

---

## 18. Project Restrictions *(Confirmed)*

- **Preserve the V2 colour system** and original Marathi/emblem hospital branding.
- Maintain the approved 5-page + 404 sitemap (no blog, no individual doctor pages, no new routes).
- **Do not** introduce GEO, unnecessary paid SEO tools/packages, databases, or backend APIs.
- Defer domain registration, deployment, and Search Console/GBP account setup until the designated project phase.

---

## 19. Phase 7.1 Technical & Local SEO Implementation Summary

### Implemented Architecture
- **Centralized NAP (`src/config/hospital.ts`):** Confirmed PIN code `431401` integrated across English (`Bhargav Layout, New Doctor Line, Bus Stand Road, Parbhani, Maharashtra — 431401, India`) and Marathi (`भार्गव ले-आउट, न्यू डॉक्टर लाईन, बस स्टँड रोड, परभणी, महाराष्ट्र — ४३१४०१`) address fields, Footer, Contact Us, and Schema.org JSON-LD.
- **Metadata (`src/components/seo/SEOHead.astro`):** Unique page `<title>`, `<meta name="description">`, trailing-slash canonical URL normalization (when `PUBLIC_SITE_URL` is set), fail-closed `robots` meta (`noindex, nofollow` unless `PUBLIC_DEPLOY_ENV=production`, `PUBLIC_SITE_URL` set, and `PUBLIC_ENABLE_INDEXING=true`), Open Graph (`1200×630` `image/png` `/social/og-default.png`), and Twitter/X cards.
- **Structured Data (`src/components/seo/StructuredData.astro`):** Schema.org `@graph` containing `Hospital` (with `PostalAddress` including `postalCode: "431401"`, `telephone: "+919096792332"`, `alternateName`), `WebSite` (homepage), `WebPage` (interior routes), and `BreadcrumbList` (interior routes). Omitted on `/404.html`. Zero fabricated `geo`, `openingHoursSpecification`, `aggregateRating`, `review`, `sameAs`, or unverified procedures.
- **Dynamic `robots.txt` (`src/pages/robots.txt.ts`):** Outputs `Disallow: /` in development/preview and `Allow: /` + `Sitemap: <PUBLIC_SITE_URL>/sitemap-index.xml` only when `PUBLIC_ENABLE_INDEXING=true` in production.
- **Sitemap (`astro.config.mjs`):** `@astrojs/sitemap` enabled only when `PUBLIC_DEPLOY_ENV=production`, `PUBLIC_SITE_URL` is valid HTTPS, and `PUBLIC_ENABLE_INDEXING=true`; filters out `/404/`, `/404.html`, and draft `/privacy/`.

### Google Search Console Readiness Checklist (Post-Launch)
1. Confirm HTTPS production domain (`PUBLIC_SITE_URL`) and DNS readiness.
2. Create a Google Search Console **Domain property** (or URL-prefix property) and verify ownership via DNS TXT record (do not add unverified meta tokens beforehand).
3. Deploy with `PUBLIC_DEPLOY_ENV=production`, `PUBLIC_SITE_URL=https://<domain>`, and `PUBLIC_ENABLE_INDEXING=true`.
4. Submit `<PUBLIC_SITE_URL>/sitemap-index.xml` in Search Console.
5. Run URL Inspection on `/`, `/about/`, `/specialities/`, `/contact/`, `/privacy/`.
6. Monitor Index Coverage and Core Web Vitals after real user traffic accumulates.

### Google Business Profile Readiness Checklist (Post-Launch)
1. Create or claim the official **Raman Superspeciality Hospital** listing (do not duplicate listings).
2. Align exact NAP: `Raman Superspeciality Hospital`, `Bhargav Layout, New Doctor Line, Bus Stand Road, Parbhani, Maharashtra 431401`, `+91 90967 92332`.
3. Select accurate primary/secondary healthcare categories (e.g., Hospital / Urology / Orthopaedic / Maternity categories as verified).
4. Add verified hospital & OPD opening hours, official website URL, and client-approved, privacy-safe photographs.
5. Verify physical pin location and supply the confirmed Google Maps URL / coordinates back to `src/config/hospital.ts`.

### Remaining Verified-Content & Launch Blockers
- Confirmed production domain (`PUBLIC_SITE_URL`).
- Verified Google Maps URL and GPS coordinates.
- Verified hospital opening hours, OPD timings, establishment year, and emergency availability.
- Verified medical procedures/treatments per speciality and confirmed in-house facilities list.
- Client publication approval for the 3 preview photographs + missing hero/doctor photographs.
- Legal/hospital approval of the `/privacy/` policy and DPDP grievance contact.
