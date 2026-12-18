# Product Requirements Document (PRD)

**Project:** Raman Superspeciality Hospital Website  
**Agency:** ÖTZI  
**Document Status:** Draft — Pending Client Verification & Approval  

---

## 1. Project Overview

| Attribute | Details |
| :--- | :--- |
| **Project Name** | Raman Superspeciality Hospital Website |
| **Agency** | ÖTZI |
| **Project Type** | Commercial hospital showcase website |
| **Location** | Parbhani, Maharashtra, India |
| **Service Context** | Delivered as part of ÖTZI's digital marketing service package |

This website is provided as part of ÖTZI's digital marketing service package. Priorities are professional institutional quality, strong SEO, low development complexity, minimal maintenance, and zero recurring hosting costs within applicable free-plan limits.

---

## 2. Project Objectives

- Establish a professional digital presence for the hospital.
- Showcase medical specialities, specialist doctors, and hospital infrastructure.
- Build patient trust through accurate, verified hospital information.
- Improve organic and local search visibility for Parbhani and surrounding regions.
- Connect patients directly with hospital reception via WhatsApp and phone calls.
- Establish a clean, reusable architecture for future ÖTZI commercial clients.

---

## 3. Target Audience

- Patients seeking specialist medical consultations.
- Patients' families and caregivers.
- Senior citizens.
- Residents of Parbhani and surrounding areas.
- Existing patients looking for reception contact details and directions.

---

## 4. Hospital Information

| Field | Value / Specification | Verification Status |
| :--- | :--- | :--- |
| **English Name** | Raman Superspeciality Hospital | Confirmed |
| **Marathi Name** | रमण सुपरस्पेशालिटी हॉस्पिटल | Confirmed |
| **Address** | Bhargav Layout, New Doctor Line, Bus Stand Road, Parbhani, Maharashtra, India | Partial (PIN code pending) |
| **Official Reception & WhatsApp Number** | `+91 90967 92332` | Confirmed |
| **Hospital Manager (Internal Only)** | Ram Satpute | Confirmed (Internal coordination only) |
| **Establishment Year** | *Pending verification* | Unverified |
| **Complete Address & PIN Code** | *Pending verification* | Unverified |
| **Opening Hours** | *Pending verification* | Unverified |
| **Facilities & Detailed Services** | *Pending verification* | Unverified |

> [!CAUTION]
> **Contact Privacy Rule:** Hospital manager details (Ram Satpute) are strictly for internal coordination. Do **not** publish the manager's phone number or any additional phone numbers on the website. Only the official reception number (`+91 90967 92332`) may be published.

---

## 5. Finalized Doctors

> [!IMPORTANT]
> **Verification & Placeholder Rules:**
> - Doctor photographs are currently unavailable; use neutral placeholders during development.
> - English name spellings, qualifications, and current designations must be verified before publication.
> - Do **not** invent experience, awards, achievements, or unverified medical claims.

| Name | Designation / Speciality | Qualifications | Registration No. | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Dr. Sainath Balaji Revanwar** | Consultant Urologist & Andrologist *(Main Doctor)* | MBBS, MS (General Surgery), DNB (General Surgery), DrNB (Genito Urinary Surgery), FMAS (Minimally Invasive Surgery) | `2015/03/1141` | Main doctor |
| **Dr. Mahesh Deshmukh** | Orthopaedics & Joint Replacement | MBBS, MS Orthopedics, Fellowship in Joint Replacement | — | — |
| **Dr. Pradeep Pawar (Patil)** | General & Laparoscopic Surgery | MBBS, MS (General Surgery), DNB, FIAGES | — | — |
| **Dr. Kanchan Venkatesh Harale** | Obstetrics, Gynaecology & Infertility | MBBS, DGO (Mumbai) | — | — |
| **Dr. Shalaka Sainath Revanwar (Madurwar)** | Consultant Radiologist — Radiology & Diagnostic Imaging | MBBS, DMRE (Mumbai) | — | — |

---

## 6. Website Sitemap

| Route | Page Title | Purpose |
| :--- | :--- | :--- |
| `/` | Home | Primary hospital showcase, specialities preview, doctors, infrastructure, and reception contact |
| `/about/` | About Us | Hospital introduction, background, patient-care approach, infrastructure, and authentic photography |
| `/specialities/` | Medical Specialities | Overview of the six medical speciality categories and verified service descriptions |
| `/contact/` | Contact Us | Address, reception phone/WhatsApp, opening hours, and Google Maps directions |
| `/privacy/` | Privacy Policy | Static privacy notice aligned with no-data-collection static architecture |
| `/404` | Custom 404 Page | Helpful fallback page with navigation back to key hospital pages |

> [!NOTE]
> Do **not** add additional pages (such as individual doctor pages or a blog) without explicit approval.

---

## 7. Homepage Requirements

The homepage (`/`) must include the following sections in a clear, institutional layout:

1. **Global Navigation Header** — Hospital branding (emblem + Marathi/English wordmark), primary navigation links, and quick reception contact CTA.
2. **Hospital-Focused Hero** — Clear institutional positioning for Raman Superspeciality Hospital in Parbhani with direct WhatsApp consultation and call actions.
3. **About the Hospital Preview** — Concise introduction with a link to `/about/`.
4. **Medical Specialities Preview** — Overview of the core speciality categories with a link to `/specialities/`.
5. **Five Specialist Doctor Cards** — Displaying all five finalized doctors with verified qualifications, designations/specialities, and neutral photo placeholders until real photos are provided.
6. **Hospital Infrastructure & Facilities** — Showcase of verified hospital facilities and equipment.
7. **Reception Contact Section** — Direct WhatsApp and click-to-call actions plus location summary.
8. **Global Footer** — Hospital address, official reception number, quick links, and privacy policy link.

---

## 8. About Us Requirements

The About Us page (`/about/`) must include:

- Hospital introduction.
- Hospital background (including verified establishment year once confirmed).
- Patient-care approach.
- Infrastructure and facilities overview.
- Authentic hospital photographs (once provided; neutral placeholders in development).
- Reception contact action (WhatsApp and click-to-call).

---

## 9. Specialities Requirements

Initial speciality categories to feature on `/specialities/`:

1. Urology & Andrology
2. Orthopaedics & Joint Replacement
3. General & Laparoscopic Surgery
4. Obstetrics & Gynaecology
5. Infertility Care
6. Radiology & Diagnostic Imaging

**Content Guidelines:**
- Detailed treatments and in-house facilities must be verified with the hospital before publication.
- Write meaningful, accurate, SEO-friendly medical service descriptions without fabricating clinical claims.

---

## 10. Contact Page Requirements

The Contact Us page (`/contact/`) must include:

- Hospital address (including PIN code once verified).
- Official reception phone number (`+91 90967 92332`).
- WhatsApp consultation link.
- Click-to-call functionality.
- Hospital opening hours (once verified).
- Google Maps directions.
- **No contact form** (explicitly excluded).

---

## 11. Consultation Functionality

All consultation buttons across the website must direct visitors to hospital reception rather than an online booking system:

| Channel | Implementation |
| :--- | :--- |
| **WhatsApp Consultation** | `https://wa.me/919096792332?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20consultation%20at%20Raman%20Superspeciality%20Hospital.%20Please%20share%20the%20available%20timings.` |
| **Prefilled Message (Decoded)** | `"Hello, I would like to enquire about a consultation at Raman Superspeciality Hospital. Please share the available timings."` |
| **Click-to-Call** | `tel:+919096792332` |

- Reception staff will manually arrange all consultations.
- Do **not** collect patient information, form submissions, or medical records on the website.

---

## 12. V2 Brand Colour System & Wordmark Rules

The V1 nine-colour palette is superseded by the finalized V2 colour system:

| Role | Colour Name | HEX Code | Usage |
| :--- | :--- | :--- | :--- |
| **Primary** | **Clinical Blue** | `#176B98` | Primary CTAs, active navigation, links, clinical icons |
| **Primary** | **Institutional Navy** | `#123B63` | Secondary/institutional CTAs, utility bar, footer surface |
| **Secondary** | **Deep Teal Green** | `#247568` | Healthcare identity accents, secondary clinical highlights |
| **Secondary** | **Soft Sage Green** | `#E6F0EA` | Gentle healthcare tint surface |
| **Accent** | **Warm Amber** | `#D99A38` | Restrained accent highlights |
| **Neutral Surface** | **Pure White** | `#FFFFFF` | Dominant page and card canvas |
| **Neutral Surface** | **Cloud White** | `#F4F8FB` | Subtle alternating section background |
| **Neutral Surface** | **Soft Medical Blue** | `#E4EFF6` | Supporting medical-blue container tint |
| **Text** | **Midnight Slate** | `#182D40` | Headings and primary readable text |
| **Text** | **Muted Slate** | `#4C6075` | Supporting body copy, captions, labels |
| **Border** | **Cool Grey** | `#DCE3E9` | Subtle structural borders and dividers |
| **Original Brand** | **Raman Red** | `#E10600` | Original hospital brand identity (`रमण`) |

**Branding & Proportion Rules:**
- Pure White (`#FFFFFF`) is the dominant surface; blue establishes institutional credibility; green establishes healthcare identity; amber is a restrained accent; red belongs primarily to the original hospital brand identity.
- Preserve the original hospital emblem and Marathi wordmark (`रमण` `#E10600`, `सुपरस्पेशालिटी हॉस्पिटल` `#123B63`/`#182D40`).

---

## 13. Design Reference

- **Figma V2 Reference:** [Raman Superspeciality Hospital — Final Design V2](https://www.figma.com/design/QhnyI9rXN2w9qQN9zamwWa/Raman-Superspeciality-Hospital-%E2%80%94-Final-Design-V2.?node-id=0-1)
- **Local Stitch V2 Exports:** `references/design-v2/` (with Narayana Health full-page screenshot as institutional inspiration only)
- **Visual Direction:** Bespoke institutional healthcare website with editorial typography, calm whitespace, and restrained styling.

---

## 14. Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Astro |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **Icons** | Lucide Icons |
| **Media Optimization** | Astro Image / Picture |
| **Sitemap** | Astro Sitemap |
| **Version Control** | Git + GitHub (private repository) |
| **Hosting** | Cloudflare Pages (static hosting, Free plan) |

No backend server or database will be used.

---

## 15. SEO Requirements

- **Technical SEO:** Clean URLs, semantic HTML5 landmarks, XML sitemap, `robots.txt`, canonical URLs, and responsive image optimization.
- **On-Page SEO:** Unique page titles and meta descriptions, structured heading hierarchy, and purposeful internal linking.
- **Local SEO:** Hospital structured data (Schema.org), consistent NAP (Name, Address, Phone) details, and Google Business Profile alignment.
- **Search Verification:** Google Search Console setup at launch.
- **Exclusions & Guardrails:**
  - **GEO (Generative Engine Optimization) is explicitly excluded.**
  - Do **not** promise or imply guaranteed search rankings.

---

## 16. Non-Functional Requirements

- **Responsiveness:** Mobile-first responsive design across mobile, tablet, and desktop viewports.
- **Performance:** Fast page loading with minimal JavaScript and optimized photographs.
- **Accessibility:** Accessible typography, colour contrast, and WCAG 2.2 AA-oriented implementation.
- **Maintainability:** Clean, modular, reusable components with minimal third-party dependencies.
- **Security:** Secure static architecture with no client-side or server-side patient data collection.

---

## 17. Out of Scope

The following items are explicitly excluded from this project:

- Database or backend APIs
- User authentication or admin dashboard
- CMS (Content Management System)
- Patient portal or online appointment booking system
- Payment gateway
- Chatbot
- Contact forms
- Individual doctor profile pages
- Blog or news section
- Complex animations
- GEO (Generative Engine Optimization)
- Unnecessary paid services or SaaS integrations

---

## 18. Temporary Content Policy

- Unverified hospital information may be represented using clearly identified development placeholders.
- **Never** silently convert placeholders into factual claims.
- Do **not** publish unverified medical information, fabricated doctors, fake reviews, invented statistics, unconfirmed emergency availability, or unverified facilities.
- Store hospital-specific content separately from reusable UI components so content updates and future ÖTZI client reuse remain clean.

---

## 19. Deployment & Ownership

- **Ownership:** Raman Superspeciality Hospital will own its domain and infrastructure accounts.
- **Agency Access:** ÖTZI will receive authorized management access.
- **Hosting Plan:** Cloudflare Pages Free, subject to applicable terms and limits.
- **Timeline:** Domain registration, account creation, and production deployment are deferred until later phases.

---

## 20. Acceptance Criteria

The project is considered complete when all of the following conditions are met:

- [ ] All required pages (`/`, `/about/`, `/specialities/`, `/contact/`, `/privacy/`, and custom `404`) are implemented.
- [ ] All five finalized doctors are displayed with verified details.
- [ ] Original hospital branding (emblem and Marathi wordmark colours) is preserved.
- [ ] The locked brand colour palette remains unchanged.
- [ ] Reception WhatsApp consultation links and click-to-call (`tel:`) links function correctly across devices.
- [ ] Mobile and desktop layouts are responsive and match the approved institutional aesthetic.
- [ ] Technical, on-page, and local SEO requirements are implemented.
- [ ] All hospital content is verified and approved by the client.
- [ ] Performance, accessibility (WCAG 2.2 AA-oriented), and security checks pass.
- [ ] Zero unverified placeholders remain in production.
- [ ] Final client approval is obtained.

---

## Appendix: Unresolved & Pending Verification Items

Before production launch, the following items must be confirmed with the hospital/client:

1. **Hospital Details:** Establishment year, complete postal address with PIN code, and official opening hours.
2. **Facilities & Services:** Verified list of in-house facilities, infrastructure, and detailed treatments per speciality.
3. **Doctor Verification:** Confirmation of exact English name spellings, qualifications, and current designations for all five doctors.
4. **Media Assets:** Authentic hospital photographs and specialist doctor photographs (replacing development placeholders), plus final emblem/logo source assets.
5. **Design & Map Details:** Client approval on Figma V3 design direction and exact Google Maps link/coordinates for the hospital location.
