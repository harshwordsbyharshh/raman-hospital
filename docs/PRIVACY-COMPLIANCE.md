# Privacy & DPDP Readiness — Raman Superspeciality Hospital (V2)

**Last updated:** Phase 7.3 — Privacy and DPDP Readiness  
**Note:** Internal engineering & compliance review document. Not a legal certification and not published as a public website route.

---

## 1. Applicable Legal References & Commencement Timeline

Verified against MeitY / Gazette of India Notification **G.S.R. 846(E)** (dated 13 November 2025) under the **Digital Personal Data Protection (DPDP) Act, 2023**:

- **In force (13 November 2025):** DPDP Rules 1, 2, and 17–21 (short title, definitions, Data Protection Board administrative provisions) and corresponding Act provisions.
- **In force (13 November 2026):** DPDP Rule 4 (Consent Managers registration and obligations).
- **Scheduled commencement (13 May 2027):** DPDP Rules 3, 5–16, and 22–23 (Data Fiduciary notices, processing grounds, reasonable security safeguards, personal data breach notifications, Data Principal rights, children's personal data obligations).
- **Existing framework:** Applicable provisions of the Information Technology Act, 2000 and healthcare confidentiality obligations governing hospital clinical operations.

---

## 2. Website Data Inventory

Verified against source code (`src/`) and built static output (`dist/`):

| Feature / Category | Status in Website |
|---|---|
| Contact / registration / appointment forms | **Absent** |
| Patient database / user authentication | **Absent** |
| Analytics / advertising trackers / pixels | **Absent** |
| Application cookies / `localStorage` / `sessionStorage` PII | **Absent** |
| External fonts / embedded iframes (Google Maps) / 3rd-party JS | **Absent** (self-hosted WOFF2 fonts; outbound links only) |
| Hosting / CDN request logs (IP, headers, TLS metadata) | **Present on deployment** (Cloudflare Pages infrastructure) |

---

## 3. Data-Flow Assessment

1. **Visitor ↔ Cloudflare Pages (Static Delivery):** Visitor browser requests static HTML/CSS/JS/fonts/images. Cloudflare processes IP address and HTTP request metadata for delivery and DDoS/security protection.
2. **Visitor → WhatsApp (`https://wa.me/919096792332?text=...`):** Visitor-initiated outbound navigation with a generic administrative greeting (`Hello, I would like to enquire about a consultation...`). Zero patient PII or medical conditions in the URL. WhatsApp LLC processes messages independently; hospital reception handles subsequent enquiries.
3. **Visitor → Telephone (`tel:+919096792332`):** Visitor-initiated phone call routed via telecom carriers to hospital reception. No claim of call recording is made.
4. **Visitor → Google Maps (Deferred):** No map embeds or links are active until a verified Maps URL is confirmed.

---

## 4. Hospital & Agency Responsibilities (Requiring Confirmation)

- **Raman Superspeciality Hospital (Intended Data Fiduciary):** Owns hospital domain, Cloudflare/hosting accounts, published doctor/facility content, reception WhatsApp/phone enquiry handling, privacy policy approval, and grievance redressal.
- **ÖTZI Marketing (Technical Agency):** Static website design, development, and technical maintenance; does **not** receive, store, or access patient enquiries or reception communications. Formal DPA/contractual roles to be confirmed with the hospital.

---

## 5. Third-Party Service Inventory

- **Cloudflare Pages (Hosting/CDN):** Static delivery & edge security logs (provider DPA and log retention settings to be confirmed under hospital account).
- **Cloudflare Access (Recommended for Preview):** Access control for `*.pages.dev` client-review previews (may set session cookies on preview URLs only).
- **WhatsApp LLC:** External messaging platform when visitor initiates WhatsApp enquiry.
- **Google LLC (Future):** Outbound Google Maps link only when verified URL is supplied.

---

## 6. Privacy Notice Requirements (`src/pages/privacy.astro`)

- Plain-language English notice + Marathi summary (`#mr-summary`, `lang="mr"`).
- **Marathi completeness note:** `#mr-summary` is currently a shorter summary of the English notice (it does not yet translate the full DPDP `G.S.R. 846(E)` timeline, retention boundaries, rights, and children's data sections 1:1). A complete, human-reviewed Marathi translation must be approved alongside the English policy before final publication.
- Marked as **Draft** and **`noindex={true}`** (excluded from `robots.txt` Allow and `sitemap-0.xml`) until hospital legal approval.

---

## 7. Cookie & Tracking Assessment

- Zero application cookies, zero `localStorage`/`sessionStorage` personal data, zero analytics, and zero decorative cookie banners.
- Any future analytics (including Cloudflare Web Analytics) or preview Cloudflare Access cookies require a fresh privacy review before enabling.

---

## 8. Photography Publication Requirements

- Governed by [ASSET-INVENTORY.md](./ASSET-INVENTORY.md): originals gitignored in `references/photography/`, patient-sensitive photos excluded, EXIF/GPS stripped, and 3 pending-approval preview photos gated out of `PUBLIC_DEPLOY_ENV=production` builds.
- Doctor portrait publication requires documented authorization from each specialist before removal of placeholders.

---

## 9. Data Retention Requirements

- Website stores zero form submissions.
- **Pending Hospital Confirmation:** Cloudflare log retention settings, reception WhatsApp/telephone enquiry handling & deletion practices, and clinical medical record retention policy.

---

## 10. Data Rights & Grievance Procedure (Draft — Pending Adoption)

Before public launch, hospital management must confirm and publish a verified privacy/grievance contact and adopt a workflow for:
1. Request intake & identity verification.
2. Access, correction, erasure, and consent-withdrawal handling (where applicable).
3. Grievance escalation, response timelines, and audit logging.

---

## 11. Incident-Response Checklist

- **Accidental private photo / hospital info exposure:** ÖTZI immediately removes asset, triggers clean rebuild/purge; Hospital assesses impact and notification duties.
- **Compromised GitHub / Cloudflare / domain credentials:** Rotate credentials immediately, review audit logs, preserve evidence, and assess breach notification obligations under applicable law.

---

## 12. Client Approval & Production Launch Checklist

- [ ] Confirm full legal entity name of Raman Superspeciality Hospital.
- [ ] Confirm dedicated privacy & grievance redressal contact (email/desk).
- [ ] Review and approve English & Marathi privacy notices (`src/pages/privacy.astro`) and set effective date.
- [ ] Confirm Cloudflare DPA/log retention and enable Cloudflare Access on preview deployments.
- [ ] Confirm retention & enquiry handling practices for reception WhatsApp/phone.
- [ ] Obtain documented publication authorization for hospital & doctor photographs.
- [ ] Remove `noindex={true}` from `src/pages/privacy.astro` and sitemap filter only after formal approval.
