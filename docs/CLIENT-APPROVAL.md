# Client Approval Checklist — Raman Superspeciality Hospital (V2)

**Last updated:** Phase 7.5 — Final Quality Assurance  
**Status:** Pending Formal Hospital & Legal Sign-Off

---

## A. Hospital Identity & Legal Information
- [x] **Hospital Names:** `Raman Superspeciality Hospital` / `रमण सुपरस्पेशालिटी हॉस्पिटल` *(confirmed)*
- [x] **Postal Address & PIN Code:** `Bhargav Layout, New Doctor Line, Bus Stand Road, Parbhani, Maharashtra — 431401, India` (`भार्गव ले-आउट, न्यू डॉक्टर लाईन, बस स्टँड रोड, परभणी, महाराष्ट्र — ४३१४०१`) *(PIN `431401` confirmed)*
- [x] **Official Reception & WhatsApp Number:** `+91 90967 92332` *(confirmed; hospital manager number excluded; supersedes previously supplied incorrect `+91 98221 31205`)*
- [ ] **Full Legal Entity Name:** Registered trust/company/LLP/proprietorship name *(pending)*
- [ ] **Official Business Email & Privacy/Grievance Contact:** Verified institutional email and grievance officer/desk *(pending)*
- [ ] **Establishment Year & Opening/OPD Hours:** Verified hospital hours, OPD timings, and emergency service availability *(pending)*
- *(Note: Exact Google Maps URL and GPS coordinates are **intentionally deferred** and are not a mandatory launch blocker unless map links are requested prior to launch.)*

---

## B. Doctor Names, Qualifications & Designations
Written confirmation required for all 5 specialists before public launch:
- [ ] **Dr. Sainath Balaji Revanwar** — `MBBS, MS (General Surgery), FMAS, DNB (General Surgery), DrNB (Urology)` — Main Doctor / Consultant Urologist & Andrologist
- [ ] **Dr. Mahesh Deshmukh** — `MBBS, DNB (Orthopaedics)` — Consultant Orthopaedic & Joint Replacement Surgeon
- [ ] **Dr. Pradeep Pawar (Patil)** — `MBBS, MS (General Surgery)` — Consultant General & Laparoscopic Surgeon
- [ ] **Dr. Kanchan Venkatesh Harale** — `MBBS, MS (OBGY), DNB (OBGY), FRM (Fellowship in Reproductive Medicine)` — Consultant Obstetrician, Gynaecologist & Infertility Specialist
- [ ] **Dr. Shalaka Sainath Revanwar (Madurwar)** — `MBBS, DMRE (Mumbai)` — Consultant Radiologist

---

## C. Verified Medical Specialities, Treatments & Facilities
- [ ] Confirm public scope of the 6 shortlisted specialities (`Urology & Andrology`, `Orthopaedics & Joint Replacement`, `General & Laparoscopic Surgery`, `Obstetrics & Gynaecology`, `Infertility Care`, `Radiology & Diagnostic Imaging`).
- [ ] Supply approved, factually verified department descriptions and confirmed in-house facilities list (no unverified ICU/OT/emergency claims).

---

## D. Photography Supply & Publication Permission
- [ ] **Publication Sign-Off for Existing Preview Photos (3):** Written approval for `clinical-observation-room.webp`, `urology-clinic-corridor.webp`, and `raman-diagnostic-exterior.webp` (noting `raman-diagnostic-exterior.webp` depicts Raman Diagnostic Center).
- [ ] **Missing Wide Hero Photograph:** Clean daytime exterior or lobby photograph without parked vehicles or adjacent hospital signage.
- [ ] **Missing Hospital Introduction Photograph:** Clean 4:3 consultation/reception photograph without patients.
- [ ] **Missing Doctor Portraits (5 × 4:5):** Confirmed portraits + written publication authorization from each specialist.

---

## E. English & Marathi Privacy Notice Approval
- [ ] Legal & hospital review of the English privacy notice (`src/pages/privacy.astro`).
- [ ] Human & legal review of the complete Marathi privacy notice draft (`#mr-summary`, `lang="mr"`).
- [ ] Confirmation of Cloudflare log retention, hospital reception WhatsApp/phone enquiry retention, and policy effective date.
- [ ] Adoption of internal Data Principal rights & grievance redressal workflow (`docs/PRIVACY-COMPLIANCE.md`).

---

## F. Domain & Hosting Authorization
- [ ] Confirm custom HTTPS production domain (`PUBLIC_SITE_URL`).
- [ ] Authorize Cloudflare Pages deployment under hospital-owned Cloudflare account and Cloudflare Access protection on preview URLs (`*.pages.dev`).
- [ ] Authorize enabling public search indexing (`PUBLIC_ENABLE_INDEXING=true`) after final review.

---

## G. Final Visual & Content Approval
- [ ] Client review of live preview deployment across mobile (`390px`) and desktop (`1440px`) viewports.
- [ ] Final sign-off to merge `feature/premium-healthcare-redesign` into `main` and deploy.
