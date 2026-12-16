# Design System Specification

**Project:** Raman Superspeciality Hospital Website  
**Agency:** ÖTZI  
**Reference PRD:** [PRD.md](./PRD.md)  
**Design Reference:** [Figma V3 — Raman Superspeciality Hospital (Node 8-976)](https://www.figma.com/design/QdDKQrbxpFOZv25bHTK5B6/Raman-Superspeciality-Hospital-%E2%80%94-Website-Design?node-id=8-976)  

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

## 2. Locked Brand Colour System

The following nine-colour palette is **permanently finalized** and must not be modified.

| Colour Name | HEX Code | Target Proportion | Primary Role |
| :--- | :--- | :--- | :--- |
| **Pale Mint Green** | `#CFE5D9` | 30% | Dominant soft section backgrounds & hero surfaces |
| **Soft Sage Green** | `#9DC7B2` | 25% | Dominant secondary surfaces, speciality & consultation bands |
| **Pure White** | `#FFFFFF` | 25% | Clean reading surfaces, cards, header, and branding backdrop |
| **Pale Ice Blue** | `#D6E4ED` | 6% | Supporting surface & subtle structural separation |
| **Powder Blue** | `#AFD3E5` | 4% | Supporting UI accents & secondary facility highlights |
| **Pastel Sky Blue** | `#8BC0DC` | 2% | Restraint-driven visual highlights |
| **Deep Forest Green** | `#285C48` | 3% | Primary actions (CTAs), icons, and active interactive accents |
| **Deep Navy** | `#25283D` | 4% | Headings, body copy, footer surface, wordmark (`सुपरस्पेशालिटी हॉस्पिटल`) |
| **Bright Red** | `#E10600` | 1% | Reserved exclusively for the `रमण` Marathi wordmark |

> [!CAUTION]
> **Palette Rules:**
> - Never change any HEX value.
> - Never introduce additional brand colours.
> - Never modify recommended proportions without explicit approval (proportions represent overall site-wide visual targets, not rigid per-component ratios).
> - Mint (`#CFE5D9`) and sage (`#9DC7B2`) are the dominant brand colours; pastel blues are supporting; white provides clean reading surfaces and visual balance.
> - Forest green (`#285C48`) is reserved for primary actions and functional accents; deep navy (`#25283D`) is used for headings and readable text; bright red (`#E10600`) is reserved for the `रमण` wordmark.
> - The **original circular hospital emblem** is exempt from palette restrictions and must remain unchanged.

---

## 3. Semantic Colour Tokens

All future components must reference centralized CSS custom properties rather than hard-coded HEX values.

```css
:root {
  /* Core Locked Palette */
  --color-mint: #CFE5D9;
  --color-sage: #9DC7B2;
  --color-white: #FFFFFF;
  --color-ice-blue: #D6E4ED;
  --color-powder-blue: #AFD3E5;
  --color-sky-blue: #8BC0DC;
  --color-forest: #285C48;
  --color-navy: #25283D;
  --color-red: #E10600;

  /* Semantic Tokens */
  --color-primary: var(--color-sage);
  --color-background: var(--color-white);
  --color-background-alt: var(--color-mint);
  --color-surface: var(--color-white);
  --color-text: var(--color-navy);
  --color-heading: var(--color-navy);
  --color-action: var(--color-forest);
  --color-brand-accent: var(--color-red);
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

**Finalized Self-Hosted Font Families (SIL Open Font License 1.1):**
- **English Headings & Doctor Names:** `Manrope` (`manrope-latin-variable.woff2`, weights `600–700`)
- **English Body, Navigation, Buttons & Qualifications:** `Inter` (`inter-latin-variable.woff2`, weights `400–600`)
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
| **Desktop Design Width** | `1440px` |
| **Max Content Container Width** | `~1240px` (centered, consistent horizontal gutter padding) |
| **Layout Engine** | Fluid CSS Grid and Flexbox |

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

## 17. Figma Design Reference

- **Primary Visual Reference:** [Figma V3 — Node 8-976](https://www.figma.com/design/QdDKQrbxpFOZv25bHTK5B6/Raman-Superspeciality-Hospital-%E2%80%94-Website-Design?node-id=8-976)
- Treat Figma V3 as a visual direction reference rather than production code.
- Preserve the approved institutional aesthetic while correcting known responsive issues and doctor-grid inconsistencies.
- Never blindly copy fixed pixel dimensions, broken assets, or inconsistent spacing from the design file.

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
