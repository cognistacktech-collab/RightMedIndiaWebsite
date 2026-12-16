# RightMed India — Website Development Plan

## Planning Status

Planning and implementation are complete. This document was not used to modify existing website source files during the planning phase.

## Project Summary

Transform the existing six-page static HTML/CSS/JavaScript website into a complete, professional, modern and responsive medicine-safety and patient-awareness website.

The implementation will preserve:

- Existing `index.html`, `about.html`, `mission.html`, `services.html`, `founder.html`, and `contact.html`
- Static HTML, CSS and JavaScript architecture
- Shared `css/style.css`
- Shared `js/script.js`
- Existing browser-relative navigation
- Existing assets where suitable
- The existing project structure

The implementation will not:

- Introduce React, Next.js or another framework
- Install packages or dependencies
- Add fake business registrations, certifications, partnerships or achievements
- Generate or invent a founder photograph
- Claim that the contact form sends messages until a submission service or backend is connected
- Modify or delete existing files during the implementation planning phase

## Technical Context

- **Language:** HTML5, CSS and vanilla JavaScript
- **Website type:** Static multi-page website
- **Primary audience:** Patients, caregivers, pharmaceutical companies and healthcare professionals
- **Responsive targets:** 320px, 375px, 425px, 768px, 1024px and 1440px
- **Browser support:** Current desktop and mobile browsers
- **Styling:** One maintainable shared stylesheet
- **JavaScript:** Shared script for navigation, active states and configurable form validation/feedback
- **SEO:** Per-page titles and descriptions plus standard metadata
- **Accessibility:** Semantic landmarks, associated form fields, keyboard navigation and live form status

## Constitution and Project Constraints

- Preserve existing HTML pages and static architecture.
- Do not migrate frameworks.
- Do not delete or rename existing files without approval.
- Reuse existing assets where appropriate.
- Use only verified founder and organization information.
- Do not invent medical claims, qualifications or contact details.
- Keep DBA as written; do not expand or interpret it.
- Clearly distinguish awareness and educational activities from regulated clinical or medical services.
- Use no unnecessary paid services or dependencies.
- Do not deploy without approval.
- Implement one page at a time and test each page before proceeding.

## Applied Guidelines

- **Project guideline:** RightMed India AI Agent Instructions
- **Accessibility guideline:** Semantic HTML5, labeled controls, visible keyboard focus and accessible mobile navigation
- **Content guideline:** Avoid unsupported medical, business or professional claims
- **Frontend guideline:** Reusable CSS components, responsive layouts and no horizontal overflow
- **Migration guideline:** No framework migration; static-file transformation only
- **Modernization guideline lookup:** No matching framework migration guideline applies because the project remains HTML, CSS and JavaScript

## Requirements Extracted

| REQ ID | Requirement |
|---|---|
| REQ-001 | Preserve the existing static HTML, CSS and JavaScript architecture and all six pages |
| REQ-002 | Use the official RightMed India logo and matching brand identity |
| REQ-003 | Use navy blue, healthcare green, orange, teal blue and white consistently |
| REQ-004 | Build a professional, modern, trustworthy and responsive homepage |
| REQ-005 | Home hero must present “A New Approach to Medicine Safety” and “Right Medicine for Healthy Life.” |
| REQ-006 | Home supporting copy must promote medicine safety, patient awareness and responsible medicine use |
| REQ-007 | Homepage must include introduction, four “What We Stand For” cards, CTA and footer |
| REQ-008 | About Us must explain organization purpose, awareness approach and responsible use accurately |
| REQ-009 | Mission and vision must use the approved mission, vision and core values |
| REQ-010 | Services must cover six awareness and education areas and distinguish them from regulated services |
| REQ-011 | Founder page must use Lokesh Kumar, B.Pharm, DBA and verified professional details |
| REQ-012 | Founder page must use an approved photograph or a clearly labeled placeholder without generating a fake photo |
| REQ-013 | Contact page must contain Name, Email, Subject and Message fields with validation and feedback |
| REQ-014 | Contact form must remain demonstrative until a real submission service or backend is configured |
| REQ-015 | Responsive breakpoints must cover 320px, 375px, 425px, 768px, 1024px and 1440px |
| REQ-016 | Header must include responsive logo and accessible navigation |
| REQ-017 | Mobile navigation must use a keyboard-accessible hamburger menu |
| REQ-018 | No page may create horizontal overflow or broken internal links |
| REQ-019 | Every page must use semantic HTML5 and accessibility improvements |
| REQ-020 | Every page must have an SEO-friendly title and meta description |
| REQ-021 | Images must have appropriate alt attributes and remain responsive |
| REQ-022 | Header and footer must be consistent across all pages |
| REQ-023 | Website status/concept disclaimer must remain until official status is confirmed |
| REQ-024 | Full QA must validate layout, navigation, form behavior, SEO and accessibility |

## Brand and Asset Assessment

### Confirmed Asset

`images/rightmed-logo.webp.jpeg` is the available official logo asset. It includes:

- Navy-blue “RightMed” text and structure
- Healthcare-green text and accent colors
- Orange and teal accent curves
- The tagline “Right Medicine for Healthy Life”
- The secondary line “Safer Medicines. Healthier Tomorrow.”
- Supporting medicine-safety, patient-awareness and healthcare imagery

The implementation should use this asset directly or prepare a clean header-sized derivative approved from the official asset. The full logo must not be recreated, stretched or distorted.

### Existing Broken Assets

- `images/logo.png` is 0 bytes.
- `images/founder.jpg` is 0 bytes.

The broken assets must remain untouched during the planning phase. Implementation should not pretend that the zero-byte founder asset is valid.

### Missing Information Before Implementation

The following items require user confirmation or supplied assets before the corresponding implementation step:

- Real founder photograph or explicit approval to use a tasteful placeholder
- Confirmed contact email address
- Confirmed phone number or address, if these are intended for publication
- Confirmed contact form submission endpoint or backend
- Preferred form integration: custom endpoint, email form service, or static-form provider
- Formal privacy policy and healthcare disclaimer text
- Confirmed official website status/registration wording
- Approval of exact brand color extraction for CSS variables
- Canonical domain URL for SEO metadata
- Social sharing image, if one should be separate from the logo

No fake details will be substituted for these values.

## Files to Modify

After approval, implementation may modify these existing files:

| File | Planned Work |
|---|---|
| `index.html` | Redesign within static structure using all required homepage sections |
| `about.html` | Replace placeholder copy with approved company profile content |
| `mission.html` | Add mission, vision and core values using accurate approved language |
| `services.html` | Present six awareness and education areas with scope distinction |
| `founder.html` | Update to Lokesh Kumar profile and use a placeholder or supplied photo |
| `contact.html` | Add full contact form fields, associated labels and status feedback |
| `css/style.css` | Rebuild into reusable, organized, brand-consistent responsive CSS |
| `js/script.js` | Replace demo behavior with mobile navigation, active state and configurable form handling |

## Files to Create

Only files explicitly required or approved should be created.

### Planning and Documentation

- `docs/development-plan.md` — this implementation plan

### Optional Assets

- A responsive or optimized copy of the official logo, if approved
- A clean favicon derived from the official logo, if approved
- A real founder photograph, only if supplied and approved
- A social sharing image, only if supplied or explicitly approved

### Optional SEO Files

- `robots.txt`
- `sitemap.xml`
- Privacy/disclaimer page, only if approved

## Development Phases

### Phase 1 — Foundation and Shared Components

#### 1.1 Brand and CSS foundation

- Extract a restrained brand palette from the official logo.
- Define CSS variables for navy, green, orange, teal and white.
- Reorganize [css/style.css](/C:/Users/panka/OneDrive/Desktop/RightMedIndia/css/style.css) into base, layout, component, page and responsive sections.
- Build reusable container, typography, button, card, header, navigation, footer and disclaimer styles.
- Preserve the existing stylesheet filename and static architecture.
- Map requirements: REQ-001, REQ-002, REQ-003, REQ-018, REQ-022.

#### 1.2 Shared JavaScript foundation

- Replace console/demo behavior with maintainable JavaScript.
- Implement accessible mobile hamburger menu behavior.
- Support Escape-key closing and click-outside behavior.
- Add `aria-expanded`, focus handling and active navigation support.
- Keep form behavior separate from navigation behavior.
- Map requirements: REQ-001, REQ-016, REQ-017, REQ-019.

#### 1.3 Shared document structure

- Add semantic `<header>`, `<main>`, `<nav>`, `<section>`, and `<footer>` landmarks.
- Add skip navigation.
- Add one clear page `<h1>`.
- Use correct heading hierarchy.
- Add per-page SEO descriptions and metadata.
- Map requirements: REQ-019, REQ-020, REQ-022.

### Phase 2 — Homepage Implementation

#### 2.1 Header and hero

- Use the official logo in [index.html](/C:/Users/panka/OneDrive/Desktop/RightMedIndia/index.html).
- Include responsive navigation links for all six existing pages.
- Implement hero heading “A New Approach to Medicine Safety”.
- Implement subheading “Right Medicine for Healthy Life.”
- Implement supporting copy exactly within the supplied meaning.
- Add “Explore Our Mission” and “Contact Us” CTAs.
- Map requirements: REQ-002, REQ-004, REQ-005, REQ-006, REQ-016, REQ-017.

#### 2.2 Homepage content sections

- Add “Your Health. Our Responsibility.”
- Add explanatory introduction copy.
- Add four cards: Medicine Safety, Patient Awareness, ADR Awareness, Responsible Use.
- Add CTA: “Let’s Make Medicines Safer”.
- Add the supplied join-us message.
- Map requirements: REQ-004, REQ-007.

#### 2.3 Homepage footer

- Include RightMed India and “Right Medicine for Healthy Life”.
- Include “Medicine Safety | Patient Awareness | Pharmacovigilance”.
- Include the 2026 copyright line.
- Include the concept/status disclaimer until official status is confirmed.
- Map requirements: REQ-007, REQ-022, REQ-023.

### Phase 3 — Inner Page Implementation

#### 3.1 About Us page

- Create a professional profile describing who the initiative is for and its purpose.
- Describe responsible medicine use, patient awareness and healthcare communication.
- Avoid claims of registration, certification, partnerships or results.
- Map requirements: REQ-001, REQ-008, REQ-019, REQ-020.

#### 3.2 Mission and Vision page

- Use the approved mission language.
- Use the approved vision language.
- Present core values: patient awareness, medicine safety, responsible practices and healthcare collaboration.
- Map requirements: REQ-009, REQ-019, REQ-020.

#### 3.3 Services page

- Present all six approved areas.
- Clarify that these are awareness and educational activities.
- Explicitly avoid claims of regulated clinical or medical service delivery.
- Map requirements: REQ-010, REQ-018, REQ-019, REQ-020.

#### 3.4 Founder page

- Use Lokesh Kumar.
- Use “Founder – RightMed India”.
- Use “B.Pharm, DBA”.
- Use “Pharmaceutical Marketing Professional”.
- Use “7+ Years of Experience in Pharmaceutical Industry”.
- Cover the four supplied areas.
- Use the exact approved founder message.
- Keep DBA unexpanded.
- Use a supplied portrait or visible placeholder.
- Map requirements: REQ-011, REQ-012, REQ-019, REQ-020.

#### 3.5 Contact page

- Add Name, Email, Subject and Message fields.
- Add associated labels, placeholders and autocomplete attributes.
- Implement name, email, subject and message validation.
- Add accessible success and error status elements.
- Keep submission configurable and demonstrative until an endpoint exists.
- Do not invent a phone number, email address or office location.
- Map requirements: REQ-013, REQ-014, REQ-019, REQ-020.

### Phase 4 — Responsive and Accessibility QA

- Test 320px, 375px, 425px, 768px, 1024px and 1440px layouts.
- Test the logo and navigation at all breakpoints.
- Test mobile menu opening, closing and keyboard focus.
- Test cards, CTA sections and founder layout.
- Test form labels, keyboard order and status messages.
- Check horizontal overflow and text wrapping.
- Check color contrast and visible focus indicators.
- Map requirements: REQ-015, REQ-016, REQ-017, REQ-018, REQ-019.

### Phase 5 — SEO and Final Validation

- Add a unique title and meta description to each page.
- Add canonical URLs when the domain is confirmed.
- Add Open Graph metadata once domain and sharing image are confirmed.
- Add alt attributes to all meaningful images.
- Mark decorative images and icons appropriately.
- Add favicon and SEO files only if assets/domains are supplied.
- Verify all internal links and assets.
- Fix the footer character encoding issue.
- Validate HTML and JavaScript syntax.
- Avoid claiming that a form, partnership or regulated service exists without evidence.
- Map requirements: REQ-020, REQ-021, REQ-023, REQ-024.

## Implementation Task Breakdown

- [x] T001 [Plan:1.1] Inspect and define the CSS palette variables in `css/style.css` using the official logo asset
- [x] T002 [Plan:1.1] Reorganize shared CSS for base, layout, components, pages and responsive breakpoints
- [x] T003 [Plan:1.1] Create reusable header, navigation, logo, button, card, section and footer styles
- [x] T004 [Plan:1.2] Replace demo JavaScript behavior in `js/script.js` with reusable navigation setup
- [x] T005 [Plan:1.2] Implement keyboard-accessible mobile menu and active navigation behavior
- [x] T006 [Plan:1.3] Add semantic landmarks and skip navigation to all six HTML pages
- [x] T007 [Plan:1.3] Add unique titles and meta descriptions to all six HTML pages
- [x] T008 [Plan:2.1] Update `index.html` header and navigation with the official logo
- [x] T009 [Plan:2.1] Implement the approved hero heading, subheading and CTAs
- [x] T010 [Plan:2.2] Implement “Your Health. Our Responsibility.” and the four standing-card sections
- [x] T011 [Plan:2.3] Implement the homepage CTA and consistent footer disclaimer
- [x] T012 [P] [Plan:3.1] Update `about.html` with the professional awareness-initiative profile
- [x] T013 [P] [Plan:3.2] Update `mission.html` with approved mission, vision and values
- [x] T014 [P] [Plan:3.3] Update `services.html` with six awareness and education areas
- [x] T015 [P] [Plan:3.4] Update `founder.html` with Lokesh Kumar profile and approved founder message
- [x] T016 [P] [Plan:3.4] Replace or remove the broken founder image behavior using only a supplied photo or placeholder
- [x] T017 [Plan:3.5] Update `contact.html` with Name, Email, Subject and Message fields
- [x] T018 [Plan:3.5] Associate form labels, autocomplete attributes and accessible status regions
- [x] T019 [Plan:3.5] Implement configurable form validation and submission state in `js/script.js`
- [x] T020 [Plan:4] Test responsive layouts at all specified breakpoints
- [x] T021 [Plan:4] Test keyboard navigation and mobile menu behavior
- [x] T022 [Plan:4] Test form validation and accessible status feedback
- [x] T023 [Plan:5] Verify internal links, assets and footer text encoding
- [x] T024 [Plan:5] Verify SEO metadata, image alternatives and semantic structure
- [x] T025 [Plan:5] Run final HTML, CSS and JavaScript quality checks

## Requirement Mapping

| REQ ID | Description | Plan Items | Implementation Evidence |
|---|---|---|---|
| REQ-001 | Preserve static architecture and all six pages | 1.1, 1.2, 1.3, 3.1 | Existing HTML pages, `css/style.css`, `js/script.js` |
| REQ-002 | Use official logo and brand identity | 1.1, 2.1 | `images/rightmed-logo.webp.jpeg`, shared header markup |
| REQ-003 | Use approved brand colors | 1.1 | CSS brand variables and component styles |
| REQ-004 | Professional modern homepage | 2.1, 2.2 | Redesigned `index.html` sections |
| REQ-005 | Approved hero heading and tagline | 2.1 | Homepage hero markup |
| REQ-006 | Approved supporting medicine-safety copy | 2.1 | Homepage hero copy |
| REQ-007 | Required homepage sections and footer | 2.2, 2.3 | Introduction, cards, CTA and footer |
| REQ-008 | Accurate About Us profile | 3.1 | Updated `about.html` |
| REQ-009 | Approved mission, vision and values | 3.2 | Updated `mission.html` |
| REQ-010 | Six awareness and education services | 3.3 | Updated `services.html` |
| REQ-011 | Verified founder profile | 3.4 | Updated Lokesh Kumar founder content |
| REQ-012 | Founder photograph or honest placeholder | 3.4 | Founder profile image container |
| REQ-013 | Complete validated contact form | 3.5 | Updated `contact.html` |
| REQ-014 | Configurable, non-claimed form submission | 3.5 | Configurable `js/script.js` form handler |
| REQ-015 | Required responsive breakpoints | 1.1, 4 | Responsive CSS and viewport test evidence |
| REQ-016 | Responsive accessible header | 1.2, 1.3, 2.1, 4 | Shared header and navigation |
| REQ-017 | Accessible mobile menu | 1.2, 4 | Mobile menu JavaScript and CSS |
| REQ-018 | No overflow or broken links | 1.1, 3.3, 4 | Responsive CSS and link verification |
| REQ-019 | Semantic and accessible pages | 1.3, 3.1–3.5, 4 | Landmarks, labels and keyboard behavior |
| REQ-020 | SEO titles and descriptions | 1.3, 3.1–3.5, 5 | Unique page metadata |
| REQ-021 | Responsive accessible images | 2.1, 3.4, 5 | Logo and founder image markup |
| REQ-022 | Consistent header and footer | 1.1, 1.3, 2.3 | Shared layout components |
| REQ-023 | Website status disclaimer | 2.3, 5 | Footer and appropriate concept-status copy |
| REQ-024 | Complete quality validation | 4, 5 | QA results and link/SEO checks |

## Testing Requirements

### Automated or Scripted Checks

- HTML syntax and structure
- JavaScript syntax
- CSS parsing
- Internal link existence
- Image asset existence
- Required form IDs and label associations
- No missing source files

### Browser and Manual Checks

- Homepage at 320px, 375px, 425px, 768px, 1024px and 1440px
- Inner pages at the same breakpoints
- Navigation links and active states
- Hamburger menu keyboard behavior
- Form validation, success and error states
- Founder photo or placeholder behavior
- Footer and disclaimer rendering
- Text contrast and readability
- Horizontal overflow
- Browser console

### Deployment Gate

No deployment is planned during implementation unless separately approved.
