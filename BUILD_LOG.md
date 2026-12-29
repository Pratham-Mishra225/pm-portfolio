# Build Log

## Stage 0 — Repository Bootstrap (Complete)

Date: 2026-12-29

### Summary
Initialized the blank `pm-portfolio` repository with the agreed Vite, React, TypeScript, React Router, Motion, Lucide React, and ESLint scaffold. No portfolio UI, navigation, sections, demo projects, or visual assets were added. Existing root `AGENTS.md` was preserved untouched.

### Dependencies Installed
- Runtime: `react`, `react-dom`, `react-router-dom`, `motion`, `lucide-react`
- Development: `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`, `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`

### Structure Created
```text
pm-portfolio/
├── public/
│   └── projects/
├── src/
│   ├── app/
│   ├── components/
│   │   ├── layout/
│   │   ├── ui/
│   │   └── builds/
│   ├── pages/
│   │   └── builds/
│   ├── data/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── .gitignore
├── AGENTS.md (preserved)
├── BUILD_LOG.md
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

### Verification
- `npm install`: succeeded (0 vulnerabilities; two transitive `EBADENGINE` warnings for `hookified@3.3.1` and `hashery@3.0.6` expecting Node `>=22.18.0`, current runtime is `v22.17.1`).
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` and `dist/assets/index-*.js` built in 497ms).
- Dev server startup (`vite --port 5173 --strictPort`): returned `HTTP 200` and stopped cleanly.

### Handoff Notes
- Repository is ready for the design system stage (CSS variables, typography, base layout tokens) and subsequent implementation of the five sections (`Index`, `Instruments`, `Builds`, `Trajectory`, `Credentials`).
- `src/App.tsx` currently returns `null`; `src/main.tsx` mounts it inside `StrictMode` and `BrowserRouter`.
- No Git commits or remote modifications were performed.

## Stage 2 — Design System (Complete)

Date: 2026-12-29

### Summary
Established the foundational editorial engineering journal design system: colour and semantic tokens, Google Fonts typography scale, layout grid and spacing variables, global reset and accessibility defaults, motion conventions, and five reusable UI primitives. No portfolio sections, navigation, or demo content were added.

### Files Created or Modified
- Modified: `index.html` (Google Fonts links for Fraunces, DM Sans, IBM Plex Mono)
- Modified: `src/main.tsx` (imports `tokens.css`, `typography.css`, `global.css`, `utilities.css`)
- Created: `src/styles/tokens.css`, `src/styles/typography.css`, `src/styles/global.css`, `src/styles/utilities.css`
- Created: `src/components/ui/Button.tsx`, `src/components/ui/Button.module.css`
- Created: `src/components/ui/Container.tsx`, `src/components/ui/Container.module.css`
- Created: `src/components/ui/SectionLabel.tsx`, `src/components/ui/SectionLabel.module.css`
- Created: `src/components/ui/Divider.tsx`, `src/components/ui/Divider.module.css`
- Created: `src/components/ui/TextLink.tsx`, `src/components/ui/TextLink.module.css`

### Design Tokens Established
- Primary palette: `--color-paper` (`#f3f0e5`), `--color-forest` (`#193c30`), `--color-lime` (`#d8eb94`), `--color-ink` (`#252723`), `--color-sage` (`#a8b5a0`)
- Supporting palette: `--color-lavender` (`#c8b8f0`), `--color-apricot` (`#e7a47c`), `--color-stone` (`#c8c3b6`), `--color-moss` (`#526d5d`)
- Semantic tokens: backgrounds/surfaces (`--bg`, `--surface`, `--surface-inverse`), text (`--text-primary`, `--text-secondary`, `--text-muted`, `--text-inverse`, `--text-inverse-secondary`), accents, borders/rules, interactive/focus/selection states
- Typography: `--font-display` (Fraunces), `--font-body` (DM Sans), `--font-mono` (IBM Plex Mono), fluid scale (`--text-display` through `--text-meta`), line-height and tracking scales, `.serif-italic` emphasis class
- Layout & spacing: `--container-max` (`82rem`), responsive `--gutter`, 12-column editorial grid (`4` / `8` / `12` responsive columns in `.editorial-grid`), `--space-1` through `--space-10`, `--section-space`, restrained radii (`0px`, `2px`, `4px`)
- Motion conventions: transform/opacity/color durations and easing tokens with `prefers-reduced-motion: reduce` overrides; no global smooth scrolling

### Components Created
- `Button` (`primary` | `secondary` | `ghost`, `sm` | `md`)
- `Container` (polymorphic `as`, responsive max-width and gutters)
- `SectionLabel` (optional monospaced `index`, `inverse` mode)
- `Divider` (`horizontal` | `vertical`, `subtle` | `strong` | `inverse`)
- `TextLink` (React Router `to` or anchor `href` with safe `rel`, `default` | `subtle`)

### Verification
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.80 kB, `dist/assets/index-*.css` 6.29 kB, `dist/assets/index-*.js` 254.37 kB, built in 771ms).

### Known Limitations
- Google Fonts are loaded via external stylesheet; offline environments fall back to Georgia / system sans / system monospace stacks.
- UI primitives are not yet visually rendered on a page because `src/App.tsx` intentionally remains `null` until layout/section stages.

## Stage 3 — Site Shell and Navigation (Complete)

Date: 2026-12-29

### Files Created or Modified
- Modified: `src/App.tsx`
- Created: `src/data/navigation.ts`
- Created: `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteHeader.module.css`
- Created: `src/components/layout/SiteFooter.tsx`, `src/components/layout/SiteFooter.module.css`
- Created: `src/components/layout/SiteLayout.tsx`, `src/components/layout/SiteLayout.module.css`
- Created: `src/pages/PageShell.tsx`, `src/pages/PageShell.module.css`
- Created: `src/pages/IndexPage.tsx`, `src/pages/InstrumentsPage.tsx`, `src/pages/BuildsPage.tsx`, `src/pages/TrajectoryPage.tsx`, `src/pages/CredentialsPage.tsx`, `src/pages/NotFoundPage.tsx`
- Created: `src/pages/builds/BuildCaseStudyPage.tsx`

### Implementation Summary
- **Header & Navigation:** Text-based wordmark (`pm-portfolio`), skip-to-content link, semantic `<nav>` landmarks (`Primary` and `Primary mobile`), and all five destinations (`01 Index`, `02 Instruments`, `03 Builds`, `04 Trajectory`, `05 Credentials`) driven by `PRIMARY_NAV_ITEMS`. Active routes are styled via React Router `NavLink` (`Index` uses `end`; `/builds/:slug` keeps `Builds` active). Mobile menu (`< 768px`) uses a `Menu`/`X` toggle button with `aria-expanded`, `aria-controls`, `aria-label`, Escape-to-close, and automatic close on route change without `setState` in an effect.
- **Footer:** Restrained shared footer with `Divider`, `Container`, `pm-portfolio` identity label, and neutral subtitle. No unverified social/contact URLs, emails, or dates added.
- **Layout & Routes:** `SiteLayout` wraps `<Outlet />` in `<main id="main-content" tabIndex={-1}>` with `overflow-x: clip`. Neutral placeholder page shells exist for `/`, `/instruments`, `/builds`, `/builds/:slug`, `/trajectory`, `/credentials`, and `*` (404). `BuildCaseStudyPage` validates the `:slug` pattern and renders a fallback with a link back to `/builds` when invalid.

### Routes Tested (Dev Server HTTP Check)
- `/` -> `HTTP 200`
- `/instruments` -> `HTTP 200`
- `/builds` -> `HTTP 200`
- `/builds/sample-slug` -> `HTTP 200`
- `/trajectory` -> `HTTP 200`
- `/credentials` -> `HTTP 200`
- `/unknown-path` -> `HTTP 200`

### Commands Executed & Results
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.80 kB, `dist/assets/index-BsLJC4G1.css` 12.02 kB, `dist/assets/index-kdImA-xB.js` 267.07 kB, built in 3.02s).
- Dev server SPA route probe: all 7 routes returned `HTTP 200` and server exited cleanly.

### Responsive & Accessibility Checks
- Implemented breakpoint switch at `768px` (compact mobile toggle below `768px`, inline 5-link bar at `>= 768px`).
- `overflow-x: clip` on `.shell`, `min-width/height: 2.75rem` mobile button touch target, no hover-only controls, visible `:focus-visible` outlines, skip link, semantic `<header>`, `<nav>`, `<main>`, `<footer>`, `aria-expanded` / `aria-controls` / `aria-label` on mobile menu toggle, Escape key close.

### Known Gaps / Limitations
- No interactive headless browser visual screenshot/click audit was run in this environment; HTTP SPA fallback and code-level checks passed.
- Verified social, GitHub, and contact details are not yet provided, so none are rendered in the footer.

### Next Stage
**Stage 4 — Index homepage**

## Stage 4 — Index Homepage (Complete)

Date: 2026-12-29

### Files Created or Modified
- Created: `src/data/indexContent.ts`
- Created: `src/pages/IndexPage.module.css`
- Modified: `src/pages/IndexPage.tsx`

### Homepage Sections Implemented
- **Editorial Hero:** Top metadata rule (`01 Index`, `B.E. Computer Engineering · Mumbai, India`), asymmetric 7/5 desktop grid with `Pratham Mishra`, Fraunces display headline with selective italic emphasis, grounded first-person summary, primary `Explore Builds` CTA, secondary internal `TextLink` CTAs (`Instruments`, `Trajectory`, `Credentials`), and verified external profile links (`GitHub`, `LinkedIn`, `Codolio`).
- **Selected Metadata Band:** Deliberate forest-green (`--surface-inverse`) 4-column strip showing verified values from `data.json` (`B.E. Computer Engineering` / June 2028, `9.23 / 10 CGPA`, `10 projects` / `2 roles · 3 certifications`, `Mumbai, India` / seeking Data Science & ML internships).
- **Focus Areas:** Typography-led hairline-ruled register mirroring the exact 4 `skills` categories from `data.json` without badges, logos, or proficiency claims, linking to `/instruments`.
- **Explore Directory:** Quiet 4-column hairline-divided row linking to `Instruments`, `Builds`, `Trajectory`, and `Credentials`.

### `data.json` Fields Used
- `identity.name`, `identity.summary`, `identity.location`, `identity.links.github`, `identity.links.linkedin`, `identity.links.codolio`
- `education.institution`, `education.degree`, `education.cgpa`, `education.expectedGraduation`
- `skills` (all 4 category names and item lists)
- Verified record counts: `projects.length` (`10`), `experience.length` (`2`), `certifications.length` (`3`)
- `data.json` was not modified; `identity.email` and `identity.phone` were intentionally omitted (no Contact section).

### Verification
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.80 kB, `dist/assets/index-DsJelz7S.css` 20.23 kB, `dist/assets/index-JZbzasWw.js` 273.55 kB, built in 1.34s).

### Responsive Checks & Known Gaps
- Responsive grid rules implemented for single-column mobile (`320px`, `390px`), 2-column tablet (`768px`), and 12-column-equivalent asymmetric desktop (`1024px`, `1440px`) layouts inside the existing `overflow-x: clip` shell.
- Interactive headless browser screenshot/click verification was not run in this environment; code-level responsive, semantic, and build checks passed.
- Footer still reflects the Stage 3 minimal shell (`data.json` verified links are surfaced in the Index hero).

### Next Stage
**Stage 5 — Instruments**

## Stage 5 — Instruments (Complete)

Date: 2026-12-29

### Files Created or Modified
- Created: `src/data/instrumentsContent.ts`
- Created: `src/pages/InstrumentsPage.module.css`
- Modified: `src/pages/InstrumentsPage.tsx`

### Instruments Page Structure
- **Editorial Introduction:** Top rule (`02 Instruments`, `4 categories · 14 entries`), asymmetric 7/5 desktop layout with Fraunces heading (*Tools, libraries, and working methods.*) and concise explanation.
- **Technology Index:** Four hairline-ruled category bands (`01 Programming & Querying`, `02 Data Analysis`, `03 Machine Learning`, `04 Data Visualization & BI`) with numbered entries and inline project annotations where explicitly supported by `data.json`. No pills, badges, logo walls, ratings, or proficiency bars.
- **Project Cross-Reference:** Forest-green (`--surface-inverse`) band listing exact matches between `skills` entries and `projects[].tech` (5 matching projects), with a note that projects may also use additional technologies documented in Builds, and a link to `/builds`.

### Data Fields & Categories Used
- `skills` (verbatim categories and all 14 entries):
  - `Programming & Querying` (3): `Python`, `SQL`, `Java(DSA)`
  - `Data Analysis` (4): `Pandas`, `NumPy`, `Exploratory Data Analysis (EDA)`, `Statistical Analysis`
  - `Machine Learning` (2): `Scikit-learn`, `PyTorch`
  - `Data Visualization & BI` (5): `Power BI`, `Tableau`, `Matplotlib`, `Seaborn`, `Excel`
- `projects[].title`, `projects[].year`, `projects[].tech` used solely for exact cross-reference matches (`Customer Churn Prediction`, `Google Play Store Data Analysis`, `Sales Analytics Dashboard`, `Social Media Crisis Agent`, `AI Decision Intelligence System (AIDIS)`).
- `data.json` was not modified; unverified technologies, proficiency levels, and years of experience were not added.

### Verification
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.77 kB, `dist/assets/index-C3suIxUa.css` 25.68 kB, `dist/assets/index-h6M5F0Y9.js` 279.12 kB, built in 3.06s).

### Responsive Checks & Known Gaps
- Responsive layouts cover single-column mobile (`320px`, `390px`), 3-column cross-reference rows on tablet (`768px`), and asymmetric 4/8 category splits on desktop (`1024px`, `1440px`), with `overflow-wrap: break-word` on entry names and no hover dependency.
- Interactive headless browser screenshot/click verification was not run in this environment.
- Cross-reference rows link to `/builds` rather than `/builds/:slug` until Builds slugs are finalized in Stage 6.

### Next Stage
**Stage 5.1 — Builds archive and interactive preview**

## Refinement — Remove Repeated Content (Index & Instruments)

Date: 2026-12-29

### Files Changed
- Modified: `src/data/indexContent.ts`
- Modified: `src/pages/IndexPage.tsx`
- Modified: `src/pages/IndexPage.module.css`
- Modified: `src/data/instrumentsContent.ts`
- Modified: `src/pages/InstrumentsPage.tsx`
- Modified: `src/pages/InstrumentsPage.module.css`

### Changes Made
- **Index (`/`):** Removed the entire Focus Areas section (heading, 4 category rows, technology lists, `View Instruments` link), `INDEX_FOCUS_AREAS`, and unused focus CSS. Added `padding-block: var(--section-space)` to `.exploreSection` so the preserved 4-item directory strip sits cleanly below the dark-green metadata band.
- **Instruments (`/instruments`):**
  - Removed `4 CATEGORIES · 14 ENTRIES` from the top metadata bar (kept `02 Instruments`).
  - Replaced intro copy with the exact text: *"A plain register of the languages, analysis libraries, machine learning frameworks, and reporting tools used across my work."*
  - Removed entry-count labels (`3 ENTRIES`, `4 ENTRIES`, `2 ENTRIES`, `5 ENTRIES`) from category headers; kept `01`–`04` and all four category names.
  - Simplified category rows to a two-column layout (category index + title on the left; numbered technology names on the right) preserving all 14 entries verbatim.
  - Removed inline project-reference annotations and the dark-green `02.1 CROSS-REFERENCE` section, plus unused `INSTRUMENT_PROJECT_LINKS` / `INSTRUMENT_TOTAL_COUNT` logic and styles.
  - Added a single restrained bottom handoff link (`03 Builds` -> `/builds`) styled to match the Index directory strip.

### Verification
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.77 kB, `dist/assets/index-DKavAtQp.css` 22.39 kB, `dist/assets/index-DPcpVv_f.js` 274.78 kB, built in 1.56s).

### Limitations
- Interactive headless browser screenshot/click verification was not run in this environment; code-level responsive and build checks passed.

## Refinement — Shared Prev / Next Page Navigation

Date: 2026-12-29

### Files Created or Modified
- Created: `src/components/layout/PageNavigation.tsx`, `src/components/layout/PageNavigation.module.css`
- Modified: `src/data/navigation.ts`
- Modified: `src/pages/InstrumentsPage.tsx`, `src/pages/InstrumentsPage.module.css`
- Modified: `src/pages/BuildsPage.tsx`, `src/pages/TrajectoryPage.tsx`, `src/pages/CredentialsPage.tsx`

### Implementation & Integration
- Added `PageNavItem` and `PAGE_NAV_ITEMS` to `src/data/navigation.ts` with exact section numbers, titles, routes, and descriptions.
- Built `PageNavigation` accepting required `previous` and optional `next`:
  - Uses `#d8d5cc` top/bottom borders and vertical centre divider on desktop (`>= 768px`), switching to a stacked layout with a horizontal divider on mobile.
  - Full-column React Router `<Link>` targets with `rel="prev"`/`rel="next"`, `lucide-react` `ArrowLeft`/`ArrowRight` icons, hover tint (`--interactive-hover-bg`), and subtle directional arrow shift using existing motion tokens.
  - Renders a single column when `next` is omitted (no empty second column or placeholder).
- Integrated into `InstrumentsPage` (`01 Index` / `03 Builds`, replacing the old `.handoffSection` and removing its unused CSS), `BuildsPage` (`02 Instruments` / `04 Trajectory`), `TrajectoryPage` (`03 Builds` / `05 Credentials`), and `CredentialsPage` (`04 Trajectory` only).
- Left `IndexPage`, `BuildCaseStudyPage`, `SiteHeader`, `SiteFooter`, and `data.json` untouched.

### Verification
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.77 kB, `dist/assets/index-Bc6Q34Oz.css` 23.48 kB, `dist/assets/index-T_LBJoQW.js` 276.78 kB, built in 2.64s).

### Known Limitations
- Interactive headless browser screenshot/click verification across desktop and mobile widths was not run in this environment; code-level responsive, accessibility, and build checks passed.

## Stage 6 — Builds Archive and Interactive Preview (Complete)

Date: 2026-12-29

### Files Created or Modified
- Created: `src/data/buildsContent.ts`
- Created: `src/components/builds/BuildPreviewPanel.tsx`, `src/components/builds/BuildPreviewPanel.module.css`
- Created: `src/pages/BuildsPage.module.css`
- Modified: `src/pages/BuildsPage.tsx`

### Project Data Fields Used
- All 10 projects from `data.json` (`projects`): `title`, `year`, `tech`, `github`, `liveDemo`, `highlights`.
- Derived deterministic, collision-free slugs matching `/^[a-z0-9]+(?:-[a-z0-9]+)*$/`.
- `data.json` does not include a `category` field, so none was invented; missing fields (`year: null`, `tech: []`, `highlights: []` on `InsightRAG` and `CreditGuard`, and missing URLs) are omitted or noted honestly.
- `data.json` was not modified.

### Archive, Preview & Responsive Behaviour
- **Editorial Introduction:** `03 Builds` top rule with asymmetric 7/5 desktop layout, Fraunces heading (*Selected work, recorded plainly.*), and neutral description.
- **Desktop (`>= 1024px`):** Two-panel layout with equal-weight hairline-ruled archive rows on the left (`01`–`10`, title, year when present) and a sticky typography-led `BuildPreviewPanel` on the right. Active selection uses React state (deterministically initialized to project `01`), forest-green left border accent, and `--surface` highlight. No autoplay or hover-to-select.
- **Mobile & Tablet (`< 1024px`):** Shares the same `selectedSlug` state and `BuildPreviewPanel` component as an inline expandable accordion below the tapped project row, with `aria-pressed`, `aria-expanded`, and `aria-controls`.
- **Actions:** Every project includes `Open case study` (`/builds/:slug`). `GitHub` and `View deployment` render only when valid URLs exist in `data.json` (7 projects have `github`; 2 have `liveDemo`: `QuizCraft` and `BlogSpace`).
- **Bottom Navigation:** Reuses shared `PageNavigation` (`02 Instruments` / `04 Trajectory`).

### Verification
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.77 kB, `dist/assets/index-O21kf8w-.css` 29.60 kB, `dist/assets/index-BmRoiCNX.js` 285.91 kB, built in 980ms).

### Known Gaps
- `public/projects/` contains no screenshots or diagrams, so all previews use deliberate typography-led composition with no fake media.
- `InsightRAG` and `CreditGuard` currently lack `year`, `tech`, and `highlights` in `data.json`.
- `Sales Analytics Dashboard`, `PromptVault`, and `AI Decision Intelligence System (AIDIS)` have no `github` or `liveDemo` URLs recorded.
- Interactive headless browser screenshot/click verification across `320px`–`1440px` was not run in this environment.

### Next Stage
`Stage 7 — Reusable case-study template`

## Stage 7 — Reusable Project Case-Study Template (Complete)

Date: 2026-12-29

### Files Created or Modified
- Created: `src/data/caseStudies.ts`
- Created: `src/pages/builds/BuildCaseStudyPage.module.css`
- Modified: `src/pages/builds/BuildCaseStudyPage.tsx`

### Data Model & Template Structure
- Extended the Builds data layer via `src/data/caseStudies.ts` (`CaseStudyMedia`, `BuildCaseStudy`, `ResolvedCaseStudy`, `getCaseStudyBySlug`) linked to the single source of truth `BUILD_PROJECTS` by stable slug.
- Reusable template structure in `BuildCaseStudyPage.tsx`:
  - Header with top `Back to Builds` link, build index (`Build 01`), Fraunces title, optional subtitle, metadata rail (year, technologies, conditional `GitHub` and `View deployment` links).
  - Optional authentic media section rendered only when `image` or `diagram` is provided (omitted when absent; no placeholders or fake media).
  - Exactly four chapters in order: `01 Problem`, `02 Approach`, `03 Implementation`, `04 Learnings`.
  - Bottom `Back to Builds` return link (no second Prev / Next bar).
  - Graceful fallback for invalid/unknown slugs (`Case study not found` + `Back to Builds`).
  - Honest pending state for the 9 archive projects not yet populated for Stage 8.

### Sample Project Selected
- `customer-churn-prediction` (`Customer Churn Prediction`, 2026), populated strictly from verified fields in `data.json` with no fabricated metrics, errors, or planned features.

### Verification
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.77 kB, `dist/assets/index-DJp7SPa2.css` 34.57 kB, `dist/assets/index-HA5xgJ0P.js` 291.43 kB, built in 1.02s).

### Known Limitations & Missing Content
- No screenshots or architecture diagrams exist in `public/projects/` for the sample project, so the media section is omitted.
- Only `customer-churn-prediction` has authored four-chapter content; the other 9 archive entries display their verified header metadata and links with a neutral pending notice until Stage 8.
- Interactive headless browser click/history/viewport verification was not run in this environment.

### Next Stage
`Stage 8 — Populate and verify project case studies`

## Stage 8 — Populate and Verify All Project Case Studies (Complete)

Date: 2026-12-29

### Files Modified
- Modified: `src/data/caseStudies.ts`

### All 10 Projects Populated
All entries use the existing reusable `BuildCaseStudyPage` template with exactly four chapters (`01 Problem`, `02 Approach`, `03 Implementation`, `04 Learnings`), preserving the archive order and slugs from `src/data/buildsContent.ts`:
1. `customer-churn-prediction` — Customer Churn Prediction (2026)
2. `quizcraft` — QuizCraft (2026)
3. `google-play-store-data-analysis` — Google Play Store Data Analysis (2026)
4. `social-media-crisis-agent` — Social Media Crisis Agent (2026)
5. `blogspace` — BlogSpace (2026)
6. `sales-analytics-dashboard` — Sales Analytics Dashboard (2026)
7. `promptvault` — PromptVault (2026)
8. `ai-decision-intelligence-system-aidis` — AI Decision Intelligence System (AIDIS) (2025)
9. `insightrag` — InsightRAG (pending metadata/notes)
10. `creditguard` — CreditGuard (pending metadata/notes)

### Sources Used & Verification
- Verified strictly against root `data.json` and `src/data/buildsContent.ts` (no sibling project repositories exist inside this workspace sandbox).
- `data.json` was not modified; no metrics, architecture components, dates, technologies, URLs, or personal outcomes were invented.
- `public/projects/` contains no authentic screenshots or diagrams, so all 10 case studies remain text-led with no media placeholders added.

### Verification
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.77 kB, `dist/assets/index-DJp7SPa2.css` 34.57 kB, `dist/assets/index-DoJxlLBB.js` 298.69 kB, built in 1.06s).

### Remaining Content Gaps
- `InsightRAG` and `CreditGuard`: missing `year`, `tech`, and `highlights` in `data.json`; case studies explicitly note pending documentation.
- `Sales Analytics Dashboard`, `PromptVault`, and `AI Decision Intelligence System (AIDIS)`: no recorded `github` or `liveDemo` URLs.
- Deeper engineering learnings/trade-offs (from individual project READMEs and source repos outside this workspace) have not yet been supplied in `data.json`.
- No screenshots or diagrams exist in `public/projects/`.
- Interactive headless browser inspection across case studies was not run in this environment.

### Next Stage
`Stage 9 — Trajectory, Credentials and final QA`

## Stage 9 — Trajectory, Credentials and Final QA (Complete)

Date: 2026-12-29

### Files Created or Modified
- Created: `src/data/trajectoryContent.ts`
- Created: `src/pages/TrajectoryPage.module.css`
- Modified: `src/pages/TrajectoryPage.tsx`
- Created: `src/data/credentialsContent.ts`
- Created: `src/pages/CredentialsPage.module.css`
- Modified: `src/pages/CredentialsPage.tsx`

### Implementation Summary
- **Trajectory (`/trajectory`):** Section header `04 / TRAJECTORY` with Fraunces heading (*Experience, recorded in order.*) and a single vertical timeline spine (no zigzag/alternating layout). Displays only the 2 verified work experience entries from `data.json` (`Management Executive` at `Axios EDIC, TCET Mumbai`, and `Cybersecurity Research Intern (Academic Internship)` at `CyberPeace Foundation`) with duration, location, role, organization, and highlights. Dates stack above role details on mobile (`< 768px`). Reuses shared `PageNavigation` (`03 Builds` / `05 Credentials`).
- **Credentials (`/credentials`):** Section header `05 / CREDENTIALS` with heading `Proof of learning.` and a single-column editorial register containing the 3 verified completed entries from `data.json` (`01 McKinsey Forward Program`, `02 Aspire leaders Program`, `03 Machine Learning Specialization`). Supports optional `category` and `verifyUrl` fields (omitted cleanly when absent; no placeholder links). Reuses shared `PageNavigation` (`04 Trajectory` only).

### QA & Verification Results
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.77 kB, `dist/assets/index-DBijiORl.css` 40.76 kB, `dist/assets/index-BMFYi5rP.js` 303.18 kB, built in 1.95s).
- Dev server SPA route probe (port `5199`): all 17 routes (`/`, `/instruments`, `/builds`, `/trajectory`, `/credentials`, all 10 `/builds/:slug` routes, `/builds/non-existent-slug`, and `/unknown-path`) returned `HTTP 200` and stopped cleanly.
- Verified no fabricated URLs, metrics, dates, or AI/stock imagery exist across the site; `data.json` and `AGENTS.md` remain untouched.

### Known Gaps & Deployment Status
- Interactive headless browser visual/click testing across `320px`, `390px`, `768px`, `1024px`, and `1440px` was not executed in this environment; responsive CSS breakpoints and HTTP SPA fallback passed.
- Credentials have no verification URLs in `data.json`, so no `Verify Credential` links are rendered.
- `InsightRAG` and `CreditGuard` remain missing `year`, `tech`, and `highlights` in `data.json`; `public/projects/` contains no screenshots or diagrams.
- **Deployment:** Not connected to Vercel (no `.vercel/` or `vercel.json` present). Ready for manual connection/deploy once authenticated; add an SPA rewrite rule in `vercel.json` (`"/(.*)" -> "/index.html"`) so direct client-route refreshes resolve cleanly in production.
- No Git commit performed (per instructions).

## Refinement — Credentials Ordering & Shared Footer Refactor

Date: 2026-12-29

### Files Changed
- Modified: `src/data/credentialsContent.ts`, `src/pages/CredentialsPage.tsx`, `src/pages/CredentialsPage.module.css`
- Modified: `src/components/layout/SiteFooter.tsx`, `src/components/layout/SiteFooter.module.css`

### Summary
- **Credentials:** Added `issuedAt` / `dateLabel` fields, dynamic descending sort (`01` Machine Learning Specialization / Dec 2026, `02` Aspire Leaders Program / Sep 2026, `03` McKinsey.org Forward Program / Dec 2025), and inline understated `Verify ↗` links beside titles where verified URLs exist.
- **Footer:** Refactored shared `SiteFooter` to the compact oversized-signature layout on Forest Green (`#193C30`) with Warm Paper (`#F3F0E5`) text, Soft Lime (`#D8EB94`) tagline (`PERSONAL ENGINEERING PUBLICATION`), exact `PM` display signature (no punctuation), keyboard-accessible `BACK TO TOP ↑` button respecting `prefers-reduced-motion`, muted-green divider aligned inside `Container`, and bottom line `© 2026 — MADE WITH INTENTION.`.

### Verification
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.77 kB, `dist/assets/index-C35yklPo.css` 42.05 kB, `dist/assets/index-Bf5TpTai.js` 304.19 kB, built in 2.98s).
- Note: Interactive headless browser visual/focus testing was not run in this environment.

## Refinement — Editorial-Colophon Shared Footer

Date: 2026-12-29

### Files Changed
- Modified: `src/components/layout/SiteFooter.tsx`, `src/components/layout/SiteFooter.module.css`

### Summary
- Replaced the oversized Forest Green footer with the restrained editorial-colophon layout on Warm Paper (`#F3F0E5`) with Forest Green (`#193C30`) primary type, Muted Sage/Moss (`#526D5D`) secondary metadata, thin horizontal dividers, and `18px` rounded outer frame inside `Container`.
- Main row: exact `PM` (no punctuation) in medium Fraunces on the left; `End of page.` in Fraunces Italic on the right.
- Metadata row: `INDEPENDENTLY MADE · 2026` on the left; accessible `RETURN TO TOP ↑` button on the right respecting `prefers-reduced-motion: reduce`.
- Bottom row: `PERSONAL ENGINEERING PUBLICATION` on the left; `VOL. 01` on the right.

### Verification
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.77 kB, `dist/assets/index-tzd2csbL.css` 42.26 kB, `dist/assets/index-CGTbCgk7.js` 304.53 kB, built in 2.03s).
- Interactive headless browser visual comparison against the reference image was not run in this environment.

## Refinement — Instruments Four-Row Editorial Redesign

Date: 2026-12-29

### Files Changed
- Modified: `src/data/instrumentsContent.ts`, `src/pages/InstrumentsPage.tsx`, `src/pages/InstrumentsPage.module.css`

### Summary
- Replaced numbered sub-rows with four full-width vertically stacked editorial rows separated by subtle horizontal dividers:
  - `01 / CODE` — `Programming & Querying` (`Python`; `SQL, Java (DSA)`)
  - `02 / ANALYSE` — `Data Analysis` (`Pandas`; `NumPy, Exploratory Data Analysis (EDA), Statistical Analysis`)
  - `03 / MODEL` — `Machine Learning` (`Scikit-learn`; `PyTorch`)
  - `04 / PRESENT` — `Data Visualization & BI` (`Power BI`; `Tableau, Matplotlib, Seaborn, Excel`)
- Two-column desktop layout (`2fr` / `3fr`, ~40% / 60%, vertically centered); stacks metadata above title above technology group on mobile (`< 768px`).
- Bold DM Sans category titles, prominent bold Forest Green primary technology (visual hierarchy only, not proficiency), and comma-separated muted Moss secondary technologies with no trailing comma, bullets, cards, badges, or logos.
- Preserved page introduction, shared `PageNavigation`, and footer.

### Verification
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.77 kB, `dist/assets/index-CHW6I7y4.css` 41.98 kB, `dist/assets/index-CEs-GYAa.js` 304.26 kB, built in 2.24s).
- Interactive headless browser visual inspection across `320px`–`1440px` was not run in this environment.

## Refinement — Mobile Responsiveness (Mobile-Only Overrides)

Date: 2026-12-29

### Problems Identified
- **Builds mobile (`< 1024px`):** Expanded project previews stacked 6 competing borders (item bottom border, selected button left border, preview 4-sided border, and 4 inner horizontal rules) and felt visually heavy and disconnected from the selected row.
- **Tablet header (`768px`–`1023px`):** Five inline nav links plus the wordmark sat tight at `768px` with `gap: var(--space-5)`.
- **Mobile vertical rhythm & tap targets (`< 768px`):** Header, intro blocks, prev/next nav, footer frame padding, and inline links (`externalLink`, `verifyLink`, `backLink`, `returnToTop`) had slightly oversized vertical spacing or compact tap heights.
- **Trajectory mobile (`< 768px`):** Timeline spine gutter (`padding-left: var(--space-6)`) could be slightly tighter at `320px`.

### Files Changed (CSS-only, zero desktop `1440px` changes)
- `src/pages/BuildsPage.module.css`
- `src/components/builds/BuildPreviewPanel.module.css`
- `src/components/layout/SiteHeader.module.css`
- `src/components/layout/PageNavigation.module.css`
- `src/components/layout/SiteFooter.module.css`
- `src/pages/IndexPage.module.css`
- `src/pages/InstrumentsPage.module.css`
- `src/pages/TrajectoryPage.module.css`
- `src/pages/CredentialsPage.module.css`
- `src/pages/builds/BuildCaseStudyPage.module.css`

### Mobile-Only Changes Implemented
- Scoped every rule strictly inside `@media (max-width: 1023px)`, `@media (max-width: 767px)`, `@media (max-width: 520px)`, or `@media (min-width: 768px) and (max-width: 1023px)` (for tablet nav spacing). No `>= 1024px` / `1440px` desktop rules were altered.
- **Builds:** Joined `.mobilePreview` visually to `.projectButtonSelected` with a single left accent rule and `--surface` fill; removed redundant `.panel` outer border and inner dividers on mobile (keeping one divider above `.actions`); tightened internal gaps and aligned text cleanly (switching to flush `--space-3` left indent below `520px`).
- **Shared layout:** Tightened mobile header height (`4rem`), `44px` minimum mobile menu link target, tablet `768px` nav gap (`var(--space-4)`), compact `PageNavigation` mobile spacing with left-aligned `nextMetaRow`, and edge-aligned mobile `SiteFooter` frame with `2.5rem` min tap target on `Return to top ↑`.
- **Pages:** Tightened mobile intro/section rhythm and ensured comfortable tap heights on inline external/verify/back links across Index, Instruments, Trajectory (tighter spine gutter), Credentials, and Case Study pages.

### Verification & Remaining Issues
- `npm run typecheck`: exited 0.
- `npm run lint`: exited 0.
- `npm run build`: exited 0 (`dist/index.html` 0.77 kB, `dist/assets/index-DDAvSl8D.css` 45.99 kB, `dist/assets/index-Bs98KquT.js` 304.67 kB, built in 2.90s).
- Screenshots referenced in the prompt were not attached in this message, and headless browser visual inspection across `320px`–`1440px` was not executed in this environment; all CSS changes are strictly scoped to mobile/tablet media queries leaving `1440px` desktop CSS untouched.
- No Git commit performed.














