# Design System Specification

**Project:** Raman Superspeciality Hospital Website  
**Agency:** ÖTZI  
**Reference PRD:** [PRD.md](./PRD.md)  
**Design Reference:** [Figma V2 — Raman Superspeciality Hospital (Node 0-1)](https://www.figma.com/design/QhnyI9rXN2w9qQN9zamwWa/Raman-Superspeciality-Hospital-%E2%80%94-Final-Design-V2.?node-id=0-1) | Local Stitch V2 (`references/design-v2/`) | Narayana Health screenshot (inspiration only)  

---

## 1. Design Philosophy

- **Institutional Healthcare Presence:** Convey clinical credibility, clarity, and trust appropriate for a superspeciality hospital in Parbhani, Maharashtra.
- **Hospital-First Visual Identity:** Prioritize the hospital's authentic branding, doctors, and medical specialities over generic marketing patterns.
- **Modern, Minimal, Calm & Approachable:** Generous breathing room, calm mint-and-sage surfaces, and uncluttered reading flows.
- **Premium Without Complexity:** Achieve a refined visual standard using clean static HTML/CSS/Tailwind without heavy scripts or fragile UI patterns.
- **Senior-Citizen Accessibility:** Clear contrast, legible body sizes, unambiguous button labels, and comfortable touch targets.
- **Photography-Led Presentation:** Showcase authentic hospital exterior, infrastructure, and specialist photography once supplied.
- **Cross-Device Consistency:** Cohesive experience across desktop, tablet, and mobile viewports.
- **No Template Clichés:** Strictly avoid generic SaaS aesthetics, decorative gradients, or AI-generated template patterns.

---

## 2. Final V2 Brand Colour System

The V1 nine-colour palette is superseded by the finalized **V2 colour system**. Pure White (`#FFFFFF`) is the dominant surface; Clinical Blue (`#176B98`) and Institutional Navy (`#123B63`) establish institutional credibility; Deep Teal Green (`#247568`) and Soft Sage (`#E6F0EA`) establish healthcare identity; Warm Amber (`#D99A38`) is a restrained accent; and Raman Red (`#E10600`) belongs primarily to the original brand identity.

| Category | Colour Name | HEX Code | Primary Role |
| :--- | :--- | :--- | :--- |
| **Primary** | **Clinical Blue** | `#176B98` | Primary CTAs, active nav states, links, clinical icons |
| **Primary** | **Institutional Navy** | `#123B63` | Secondary/institutional CTAs, utility bar, footer surface |
| **Secondary** | **Deep Teal Green** | `#247568` | Healthcare identity accents, secondary clinical badges |
| **Secondary** | **Soft Sage Green** | `#E6F0EA` | Gentle healthcare tint surface |
| **Accent** | **Warm Amber** | `#D99A38` | Restrained accent highlights |
| **Neutral Surface** | **Pure White** | `#FFFFFF` | Dominant page and card canvas |
| **Neutral Surface** | **Cloud White** | `#F4F8FB` | Subtle alternating section background |
| **Neutral Surface** | **Soft Medical Blue** | `#E4EFF6` | Approved supporting medical-blue container tint |
| **Text** | **Midnight Slate** | `#182D40` | Headings and primary readable text |
| **Text** | **Muted Slate** | `#4C6075` | Supporting body copy, captions, labels |
| **Border** | **Cool Grey** | `#DCE3E9` | Subtle structural borders and dividers |
| **Original Brand** | **Raman Red** | `#E10600` | Original hospital brand identity (`रमण`) |

> [!CAUTION]
> **Palette Rules:**
> - Never alter any approved HEX value or introduce arbitrary extra brand colours.
> - `#E4EFF6` is approved exclusively as a supporting medical-blue container tint.
> - Pair Midnight Slate (`#182D40`) / Institutional Navy (`#123B63`) text on light surfaces (`#FFFFFF`, `#F4F8FB`, `#E4EFF6`, `#E6F0EA`); pair Pure White (`#FFFFFF`) text on `#176B98`, `#123B63`, and `#247568`.
> - The **original circular hospital emblem** and **Marathi wordmark** remain unchanged.

---

## 3. Semantic Colour Tokens

All components must reference centralized CSS custom properties rather than hard-coded HEX values:

```css
:root {
  /* Core V2 Palette */
  --color-clinical-blue: #176B98;
  --color-institutional-navy: #123B63;
  --color-deep-teal: #247568;
  --color-soft-sage: #E6F0EA;
  --color-warm-amber: #D99A38;
  --color-white: #FFFFFF;
  --color-cloud-white: #F4F8FB;
  --color-soft-medical-blue: #E4EFF6;
  --color-midnight-slate: #182D40;
  --color-muted-slate: #4C6075;
  --color-cool-grey: #DCE3E9;
  --color-raman-red: #E10600;

  /* Semantic Tokens */
  --color-primary: var(--color-clinical-blue);
  --color-primary-dark: var(--color-institutional-navy);
  --color-secondary: var(--color-deep-teal);
  --color-secondary-tint: var(--color-soft-sage);
  --color-accent: var(--color-warm-amber);
  --color-background: var(--color-white);
  --color-background-alt: var(--color-cloud-white);
  --color-surface: var(--color-white);
  --color-surface-tint: var(--color-soft-medical-blue);
  --color-text: var(--color-midnight-slate);
  --color-text-muted: var(--color-muted-slate);
  --color-heading: var(--color-midnight-slate);
  --color-border: var(--color-cool-grey);
  --color-action: var(--color-clinical-blue);
  --color-action-text: var(--color-white);
  --color-brand-accent: var(--color-raman-red);
}
```

---

## 4. Original Hospital Branding

Both supplied branding assets must be preserved verbatim:

1. **Original circular hospital emblem** (exempt from palette restrictions).
2. **Original stylized Marathi wordmark:** `रमण सुपरस्पेशालिटी हॉस्पिटल`

**Branding Rules:**
- **रमण** must appear in **Bright Red (`#E10600`)**.
- **सुपरस्पेशालिटी हॉस्पिटल** must appear in **Deep Navy (`#25283D`)**.
- Preserve the original Marathi lettering using the actual supplied image assets rather than recreating the wordmark with ordinary system/web text.
- Never redraw, re-proportion, or distort the logo or emblem; always preserve original aspect ratios.
- Place branding on **Pure White (`#FFFFFF`)** backgrounds.
- Hospital identity in the header must have greater visual prominence than consultation action buttons.

---

## 5. Typography System

**Finalized V2 Self-Hosted Font Families (SIL Open Font License 1.1):**
- **All English Typography (Headings, Body, Navigation, Buttons, Qualifications, Captions):** `Inter` (`inter-latin-variable.woff2`, weights `400–700`; supersedes V1 `Manrope` headings)
- **Marathi Content:** `Noto Sans Devanagari` (`noto-sans-devanagari-variable.woff2`, weights `400–700`)
- *(Note: The original hospital wordmark image asset remains independent of website typography.)*

### Typography Scale

| Element | Desktop Size | Mobile Size | Font Weight |
| :--- | :--- | :--- | :--- |
| **Display Heading** | `56px` | `36px` | `700` |
| **H1** | `48px` | `32px` | `700` |
| **H2** | `36px` | `28px` | `600–700` |
| **H3** | `24px` | `22px` | `600` |
| **H4** | `20px` | `18px` | `600` |
| **Body Large** | `18px` | `17px` | `400` |
| **Body** | `16px` | `16px` | `400` |
| **Navigation** | `15px` | `16px` | `500` |
| **Buttons** | `15px` | `15px` | `600` |
| **Labels** | `14px` | `14px` | `500` |

**Typography Requirements:**
- Use responsive fluid/stepped scaling where appropriate.
- Maintain comfortable line heights (`~1.2–1.3` for headings, `~1.55–1.65` for body copy) and readable paragraph widths (`~60–75ch`).
- Enforce strict semantic heading hierarchy (`H1` → `H2` → `H3` → `H4`).
- Avoid excessively thin font weights (minimum `400` for body, `500–700` for UI/headings).
- Self-host commercially licensed `WOFF2` fonts where practical, with `font-display: swap`, loading only required weights and character subsets.

---

## 6. Spacing System

**Base Scale:** `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `80px`, `96px`.

| Viewport | Recommended Section Vertical Padding |
| :--- | :--- |
| **Desktop (`≥ 1024px`)** | `48px – 80px` |
| **Tablet (`768px – 1023px`)** | `40px – 64px` |
| **Mobile (`< 768px`)** | `32px – 48px` |

Avoid excessive vertical whitespace that inflates page scroll length unnecessarily.

---

## 7. Layout System

| Reference | Specification |
| :--- | :--- |
| **Desktop Design Widths** | `1485px` (homepage) / `1440px` (interior screens) |
| **Max Content Container Width** | `1280px` (`80rem`), `32px` desktop horizontal padding |
| **Header & Hero Proportions** | `39px` utility bar + `88px` main nav (`~128px` total), `64×64px` emblem, `48px` wordmark, `~510px` hero, `~98px` quick nav |
| **Layout Engine** | Fluid CSS Grid and Flexbox (`~96px` major desktop section spacing) |

**Responsive Reference Breakpoints:**
- **Small Mobile:** `320px`
- **Mobile:** `390px`
- **Tablet:** `768px`
- **Desktop:** `1024px+`
- **Large Desktop:** `1440px+`

Layouts must adapt fluidly across viewports without horizontal overflow or fixed-pixel rigidity.

---

## 8. Component Design Standards

All components must consume centralized `--color-*`, spacing, and typography tokens:

| Component | Specification |
| :--- | :--- |
| **Global Header** | Pure White (`#FFFFFF`) background, subtle bottom border, hospital emblem + Marathi wordmark on left/leading edge, concise nav links (`15px`, weight `500`), and reception CTA. |
| **Mobile Navigation** | Accessible drawer/panel triggered by a `≥ 44px` tap target, clear close button, `16px` nav links, direct reception WhatsApp & call actions. |
| **Global Footer** | Deep Navy (`#25283D`) background with Pure White (`#FFFFFF`) / soft mint text, hospital address, official reception number (`+91 98221 31205`), sitemap links, and `/privacy/` link. |
| **Homepage Hero** | Pale Mint Green (`#CFE5D9`) surface, Display/H1 institutional headline, concise summary, primary WhatsApp + secondary Call CTAs, and wide landscape hospital exterior photograph. |
| **Interior Page Hero** | Pale Mint Green (`#CFE5D9`) band with breadcrumb, `H1` page title, and concise 1–2 line lead description. |
| **Breadcrumb** | `14px` label scale, Deep Navy (`#25283D`) / Deep Forest Green (`#285C48`) links, semantic `<nav aria-label="Breadcrumb">`. |
| **Section Heading** | Optional `14px` uppercase/tracked label, `H2` in Deep Navy (`#25283D`), optional `Body Large` intro constrained to readable width. |
| **Primary Button** | Deep Forest Green (`#285C48`) fill, Pure White (`#FFFFFF`) text, `8px` radius, `≥ 44px` min-height, clear hover/focus states. |
| **Secondary Button** | Pure White (`#FFFFFF`) or transparent background, `1px–1.5px` Deep Forest Green (`#285C48`) border, Deep Forest Green text, `8px` radius. |
| **Text Link** | Deep Forest Green (`#285C48`) on white/mint backgrounds; Deep Navy (`#25283D`) where contrast requires; distinct underline or icon indicator. |
| **WhatsApp Button** | Primary button styling linking to `https://wa.me/919822131205?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20consultation%20at%20Raman%20Superspeciality%20Hospital.%20Please%20share%20the%20available%20timings.` with Lucide icon. |
| **Phone Button** | Secondary or Primary button linking to `tel:+919822131205` with phone icon and `+91 98221 31205` label. |
| **Directions Button** | Secondary button linking to verified Google Maps hospital URL (`target="_blank" rel="noopener noreferrer"`). |
| **Doctor Card** | Pure White (`#FFFFFF`) surface, subtle border, consistent portrait frame, doctor name (`H4`), qualifications, speciality, and registration no. (where applicable). |
| **Speciality Card** | Pale Mint Green (`#CFE5D9`) or Soft Sage Green (`#9DC7B2`) surface, consistent Lucide medical line icon, department name (`H4`), and concise description in Deep Navy (`#25283D`). |
| **Facility Card** | Supporting pastel surface (`#D6E4ED` / `#AFD3E5` / `#CFE5D9`) or clean white card with landscape photo/icon, facility title, and verified description. |
| **Contact Panel** | Pure White (`#FFFFFF`) elevated panel on Soft Sage Green (`#9DC7B2`) or Mint section, displaying address, opening hours, WhatsApp, Call, and Directions actions. |
| **Content Container** | Centered `max-width: 1240px` wrapper with responsive horizontal padding (`16px` mobile, `24px–32px` tablet/desktop). |

---

## 9. Button System

- **Primary Buttons:** Deep Forest Green (`#285C48`) background, Pure White (`#FFFFFF`) text, restrained corner radius (`8px`), clear hover darkening/elevation and visible keyboard focus ring.
- **Secondary Buttons:** Pure White (`#FFFFFF`) or transparent background, Deep Forest Green (`#285C48`) text and border.
- **Text Links:** Deep Forest Green (`#285C48`) on suitable light backgrounds; Deep Navy (`#25283D`) where contrast requires; visually distinct from surrounding body text.
- **Strict Rules:**
  - **Never** use Bright Red (`#E10600`) for ordinary buttons.
  - All consultation buttons must route to the official reception WhatsApp URL defined in [PRD.md](./PRD.md).

---

## 10. Doctor Card System

All **five finalized specialist doctors** must be displayed together without individual doctor sub-pages:

- **Order & Fairness:** Main doctor (Dr. Sainath Balaji Revanwar) displayed first; no promotional rankings, star ratings, or individual consultation buttons per card.
- **Card Content:** Consistent portrait aspect ratio (e.g., `3:4` or `4:5`), Doctor Name, Qualifications, and Medical Speciality (plus Registration No. where specified in PRD).
- **Grid Alignment:** Equal-width and equal-height cards (`align-items: stretch`) to eliminate the empty space and uneven card heights observed in earlier Stitch drafts.
- **Placeholders:** Use neutral, non-AI-generated placeholders until authentic doctor portraits are provided.

| Viewport | Doctor Grid Columns |
| :--- | :--- |
| **Desktop (`≥ 1024px`)** | 5 columns (where container width permits) |
| **Tablet (`768px – 1023px`)** | 2 or 3 columns |
| **Mobile (`< 768px`)** | 1 or 2 columns (depending on readable card width) |

---

## 11. Speciality Card System

Follow the compact clinical department layout from Figma V3:

- **Contents:** Consistent Lucide medical line icon, department name, and concise SEO-friendly description.
- **Styling:** Pale Mint Green (`#CFE5D9`) or Soft Sage Green (`#9DC7B2`) card surfaces with Deep Navy (`#25283D`) typography.
- **Consistency:** Equal internal padding, aligned icon/heading baselines, and uniform spacing.
- **Routing:** Displayed on `/` (preview) and `/specialities/` without creating separate individual speciality routes unless approved later.

---

## 12. Photography System

Use authentic hospital photographs supplied by the client:

- **Hero:** Wide landscape photograph of the hospital exterior.
- **Doctors:** Consistent portrait framing (`object-cover`, `object-top` / appropriate `object-position` to prevent cropping faces).
- **Facilities:** Balanced landscape photographs.
- **Technical Standards:** Responsive `srcset`/`sizes` via Astro Image/Picture, explicit `width` and `height` attributes (preventing CLS), descriptive `alt` text, zero aspect-ratio distortion, and build-time `AVIF`/`WebP` optimization.
- **Restrictions:**
  - **Never** use AI-generated portraits to represent real doctors.
  - **Never** publish identifiable patient photographs or visible confidential medical records without authorization.

---

## 13. Borders, Shadows & Corners

| Token / Level | Value | Usage |
| :--- | :--- | :--- |
| **Radius Small** | `4px` | Badges, small tags, inner media |
| **Radius Medium** | `8px` | Buttons, inputs/panels, small cards |
| **Radius Large** | `12px` | Standard content cards, contact panels |
| **Radius Max (Cards)** | `16px` | Maximum corner radius for ordinary cards |

Use subtle `1px` borders (derived from mint/ice-blue tones) and restrained, low-opacity shadows.

**Explicitly Avoid:**
- Glassmorphism (`backdrop-filter` blurs)
- Heavy or multi-stop gradients
- Oversized rounded cards (`> 16px`)
- Decorative background blobs
- Excessive pill-shaped components
- Unnecessary visual effects

---

## 14. Accessibility (WCAG 2.2 AA Target)

- **Contrast Pairings:**
  - Use **Deep Navy (`#25283D`)** text on Mint (`#CFE5D9`), Sage (`#9DC7B2`), Pure White (`#FFFFFF`), and Ice/Powder Blue (`#D6E4ED` / `#AFD3E5`) surfaces.
  - Use **Pure White (`#FFFFFF`)** text on Deep Forest Green (`#285C48`) or Deep Navy (`#25283D`).
  - **Avoid** white text on pastel backgrounds (`#CFE5D9`, `#9DC7B2`, `#D6E4ED`, `#AFD3E5`, `#8BC0DC`).
  - **Avoid** small Deep Forest Green (`#285C48`) text on Soft Sage Green (`#9DC7B2`) backgrounds.
- **Interaction & Navigation:**
  - Clear visible keyboard `:focus-visible` outlines on all links, buttons, and controls.
  - Touch targets preferably `≥ 44px × 44px`.
  - Semantic HTML landmarks and heading hierarchy.
  - Accessible mobile menu (focus management, Escape-to-close, `aria-expanded`).
  - Respect `prefers-reduced-motion`.
  - Never rely on colour alone to convey meaning.

---

## 15. Motion System

- **Implementation:** Native CSS transitions only where functionally helpful (hover, focus, mobile drawer toggle).
- **Duration:** `150ms – 250ms` with standard easing (`ease` or `cubic-bezier(0.2, 0, 0, 1)`).
- **Reduced Motion:** Wrap transitions in `@media (prefers-reduced-motion: no-preference)` or reset durations under `@media (prefers-reduced-motion: reduce)`.
- **Exclusions:** No GSAP, Framer Motion, parallax scrolling, autoplay video, or heavy animation libraries.

---

## 16. Page-Level Colour Application

| Page | Surface & Colour Sequence |
| :--- | :--- |
| **Home (`/`)** | White header → Mint hero → White hospital intro → Mint/Sage speciality cards → White doctor section → Mint facilities section → Sage consultation band with White contact panel → Navy footer |
| **About Us (`/about/`)** | Mint page intro → White editorial content sections → Supporting pastel surfaces (`#D6E4ED` / `#AFD3E5` / `#CFE5D9`) for facilities → Navy footer |
| **Specialities (`/specialities/`)** | Mint page intro → White reading surfaces → Mint & Sage clinical department cards → Navy footer |
| **Contact (`/contact/`)** | Mint page intro → White contact information panels → Forest green primary actions → Navy footer |
| **Privacy & 404** | Clean White and Mint surfaces → Consistent White header & Navy footer |

*(These are layout guidelines and must never be used as justification to alter the locked brand palette.)*

---

## 17. Figma V2 & Stitch Design Reference

- **Primary Visual Reference:** [Figma V2 — Raman Superspeciality Hospital (Node 0-1)](https://www.figma.com/design/QhnyI9rXN2w9qQN9zamwWa/Raman-Superspeciality-Hospital-%E2%80%94-Final-Design-V2.?node-id=0-1)
  - Desktop frames: Homepage (`2:2`), About Us (`2:429`), Medical Specialities (`2:784`), Contact Us (`2:1229`), Privacy Policy (`2:1496`), 404 (`2:1788`).
  - Mobile frames: Homepage (`2:1935`), Expanded Nav (`2:2288`), About Us (`2:2375`), Medical Specialities (`2:2659`), Contact Us (`2:2984`), Privacy Policy (`2:3195`), 404 (`2:3396`).
  - Design System Reference Board (`2:3511`).
- **Local Stitch V2 Exports:** `references/design-v2/` + Narayana Health full-page screenshot (institutional inspiration only).
- Build genuinely responsive layouts rather than copying fixed screenshot pixel dimensions.

---

## 18. Design Acceptance Criteria

The implemented website is visually compliant when it:

- [ ] Preserves all nine finalized brand colours and their exact HEX codes.
- [ ] Preserves the original circular hospital emblem and Marathi wordmark (`रमण` in `#E10600`, `सुपरस्पेशालिटी हॉस्पिटल` in `#25283D`) on white backgrounds.
- [ ] Follows the Figma V3 institutional healthcare visual direction.
- [ ] Maintains consistent typography (`Manrope`, `Inter`, `Noto Sans Devanagari`) and spacing tokens (`4px–96px`).
- [ ] Displays all five finalized doctors in a responsive, equal-height grid.
- [ ] Produces zero horizontal overflow across `320px` through `1440px+` viewports.
- [ ] Meets WCAG 2.2 AA contrast, focus, and touch-target (`≥ 44px`) standards.
- [ ] Uses authentic hospital photography (no AI-generated doctor portraits).
- [ ] Remains lightweight, static, and free of prohibited visual effects or animation libraries.
