# Asset Inventory — Raman Superspeciality Hospital (V2)

**Last updated:** Pre-Push Preparation (`v2.0.0-rc.2`)  
**Policy:** Original photographs remain untouched in `references/photography/` and optimized preview WebPs are stored locally in `references/photography-optimized/` (excluded from Git via `references/` and `src/assets/*/*.webp` in `.gitignore`). Unapproved or privacy-sensitive photographs are excluded from outgoing Git history and never published in production (`PUBLIC_DEPLOY_ENV=production`). Clean checkouts build cleanly with neutral institutional fallbacks via optional `import.meta.glob` loading.

---

## 1. Branding & Social Assets

| Asset Path | Format | Dimensions | Size | Status | Usage |
|---|---|---:|---:|---|---|
| `src/assets/branding/hospital-emblem.png` | PNG (RGBA) | 1148 × 1172 | — | Confirmed | Header, Footer, Favicon source, OG card |
| `src/assets/branding/marathi-wordmark.png` | PNG (RGBA) | 1978 × 544 | — | Confirmed | Header, Footer, OG card |
| `public/social/og-default.png` | PNG | 1200 × 630 | 125,556 B | Confirmed (V2) | Default Open Graph / social sharing card |

---

## 2. Supplied Photographs Audit (`references/photography/`)

All 9 supplied WhatsApp JPEG files were visually inspected and checked for EXIF metadata (`hasExif: false` across all 9).

| # | Original Filename | Dimensions | Size | Classification | Privacy / Visual Findings | Disposition | Approval Status |
|---|---|---:|---:|---|---|---|---|
| 1 | `WhatsApp Image 2026-12-16 at 12.20.53.jpeg` | 1280 × 960 | 133,440 B | Patient Wards (Privacy-Sensitive) | Two patients on beds (pulse oximeter on finger), active vital-sign monitors, personal bags/bottles. | **Excluded** | Unsuitable (Patient Privacy) |
| 2 | `WhatsApp Image 2026-12-16 at 12.20.54.jpeg` | 960 × 1280 | 79,845 B | Medical Equipment / Ward (Privacy-Sensitive) | Patient under blanket on bed; third-party shop bag (`काकोते कलेक्शन`) with visible phone numbers. | **Excluded** | Unsuitable (Patient Privacy & Third-Party PII) |
| 3 | `WhatsApp Image 2026-12-16 at 12.20.55.jpeg` | 4032 × 3024 | 2,653,918 B | Hospital Infrastructure / Clinical Room | Empty clinical observation room, clean bed, wall-mounted monitor (powered off), stainless trolley, natural daylight. No patients or records. | **Processed → `src/assets/facilities/clinical-observation-room.webp`** | Pending Client Approval (Preview-only) |
| 4 | `WhatsApp Image 2026-12-16 at 12.21.06.jpeg` | 3024 × 4032 | 667,615 B | Hospital Interior (Doorway) | Doorway view of same empty room (`12.20.55`); visible wall dampness/peeling plaster at upper left; portrait orientation. | **Excluded** | Redundant / Lower Visual Quality |
| 5 | `WhatsApp Image 2026-12-16 at 12.21.07.jpeg` | 1280 × 960 | 121,145 B | Patient Wards (Privacy-Sensitive) | Multi-bed ward with patient lying on bed receiving IV infusion; another person partially visible at right. | **Excluded** | Unsuitable (Patient Privacy) |
| 6 | `WhatsApp Image 2026-12-16 at 12.21.08.jpeg` | 960 × 1280 | 101,543 B | Hospital Interior (Clinic Corridor) | Clean corridor outside Urology & Andrology clinic featuring Dr. Sainath Balaji Revanwar's nameplate. No patients or PII. | **Processed → `src/assets/hospital/urology-clinic-corridor.webp`** | Pending Client Approval (Preview-only) |
| 7 | `WhatsApp Image 2026-12-16 at 12.21.32.jpeg` | 1280 × 960 | 142,333 B | Hospital Exterior (Shared Facade) | Left half prominently displays adjacent Chirayu Multispeciality Hospital branding & doctors; parked motorcycles on left. | **Excluded** | Unsuitable (Competing Hospital Branding) |
| 8 | `WhatsApp Image 2026-12-16 at 12.21.52.jpeg` | 960 × 1280 | 132,372 B | Hospital Exterior (Diagnostic Center) | Clean angled exterior of Raman Diagnostic Center (Sonography & X-Ray) with Dr. Shalaka Revanwar fascia. No patients or plates. | **Processed → `src/assets/hospital/raman-diagnostic-exterior.webp`** | Pending Client Approval (Preview-only) |
| 9 | `WhatsApp Image 2026-12-16 at 12.21.54.jpeg` | 1280 × 960 | 134,839 B | Hospital Exterior (Main Entrance) | Main hospital facade, but includes parked motorcycles with partial plate (`421`), slippers, stretcher, overhead wire, and partial Chirayu logo on right. | **Excluded** | Unsuitable for Hero / Needs Clean Reshoot |

---

## 3. Optimized Local-Only Preview Assets (`references/photography-optimized/`)

All processed assets have EXIF/GPS metadata stripped (`hasExif: false`), preserve authentic appearance (minor brightness/contrast balance only), and are stored locally outside Git history (`references/photography-optimized/`, with `src/assets/*/*.webp` gitignored). When present locally in `src/assets/` during development/preview (`siteConfig.allowPlaceholders` and `PUBLIC_DEPLOY_ENV !== "production"`), components load them via optional `import.meta.glob`; on clean checkouts or `PUBLIC_DEPLOY_ENV=production` builds, components render neutral institutional fallbacks.

| Asset Path | Source File | Format | Dimensions | Size | Placement |
|---|---|---|---:|---:|---|
| `src/assets/facilities/clinical-observation-room.webp` | `12.20.55.jpeg` | WebP | 1600 × 1200 | 160,238 B | `FacilitiesSection.astro` (`/` & `/about/`) |
| `src/assets/hospital/urology-clinic-corridor.webp` | `12.21.08.jpeg` | WebP | 960 × 1280 | 89,702 B | `src/pages/about.astro` (`#introduction`) |
| `src/assets/hospital/raman-diagnostic-exterior.webp` | `12.21.52.jpeg` | WebP | 960 × 1280 | 133,210 B | `src/pages/contact.astro` (`#location`) |

---

## 4. Remaining Missing Photographs & Pending Client Information

### Missing Authentic Photographs
1. **Homepage Hero (Wide Landscape):** Clean, wide daytime exterior or reception/lobby photograph with clear left-side composition space for typography (no parked vehicles, loose footwear, or adjacent hospital signage).
2. **Homepage About Preview (4:3 Landscape):** Authentic reception desk or consultation environment photograph without patients.
3. **Doctor Portraits (5 × 4:5 Portrait):** Confirmed studio or clean clinical portraits for:
   - Dr. Sainath Balaji Revanwar
   - Dr. Mahesh Deshmukh
   - Dr. Pradeep Pawar (Patil)
   - Dr. Kanchan Venkatesh Harale
   - Dr. Shalaka Sainath Revanwar (Madurwar)
4. **Verified Facilities / Equipment:** Additional patient-free photographs of confirmed departments/equipment if approved for publication.

### Pending Hospital / Legal Verification Items
- Publication approval sign-off for the 3 processed preview photographs above.
- PIN code, official business email, Google Maps URL & coordinates.
- Hospital opening hours, OPD timings, establishment year, emergency availability.
- Production domain (`PUBLIC_SITE_URL`), legal entity name, and DPDP grievance contact.
