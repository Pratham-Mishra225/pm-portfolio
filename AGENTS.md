# pm-portfolio — Agent Rules

Build a personal portfolio with a distinct editorial character. These decisions are persistent; do not ask the user to repeat them.

## Identity and art direction

- Make it feel like a thoughtful personal publication by a real builder—not a corporate résumé, SaaS template, or generic AI portfolio.
- Character comes from specific work, honest writing, typography, composition, and useful interaction. Do not chase novelty for its own sake.
- Direction: editorial + Swiss-modernist structure; playful, sophisticated, warm, restrained, human.
- Palette: paper `#F3F0E5`, forest `#193C30`, ink `#252723`, lime `#D8EB94`, sage `#A8B5A0`. Light-first; use lime sparingly and forest for deliberate contrast.
- Fonts: Fraunces (display), DM Sans (body/interface), IBM Plex Mono (labels/metadata). Preserve hierarchy; do not overuse all three.
- Use whitespace, fine rules, asymmetry, numbered labels, and varied editorial layouts. Avoid generic card grids, excessive rounded corners, gradients, glassmorphism, glowing orbs, blobs, fake terminal UI, and decorative motion.

## Non-negotiable content and asset rules

- **Never use AI-generated images or visual assets.** Do not generate images, use generated mockups as site content, or create synthetic image assets.
- Use genuine project screenshots/captures, actual charts and outputs, user-provided photography, or manually authored diagrams that accurately represent the implementation. Hand-authored CSS/SVG is allowed when it communicates real information. If no useful authentic visual exists, use typography and whitespace; never add stock imagery just to fill space.
- Never invent features, architecture, metrics, users, results, dates, credentials, experience, deployment status, or claims. Verify against source code, README, actual output, or user-provided facts.
- Write like a person: direct, specific, natural. Avoid generic/corporate phrases (“passionate developer”, “cutting-edge”, “innovative solutions”, “leveraging technology”). Don't turn every sentence into a slogan. Be honest about unfinished work, uncertainty, trade-offs, and mistakes.

## Exactly five primary sections

Use these names in navigation and section identity:
1. **Index** — homepage/introduction.
2. **Instruments** — tools and technologies, connected to projects where useful.
3. **Builds** — project archive and case studies.
4. **Trajectory** — education and experience.
5. **Credentials** — certifications.

Do not add separate About, Skills, Projects, Experience, Certifications, Blog, or Contact sections. Contact may appear as a supporting link/footer item, not a sixth section. Do not rename these five sections without asking.

## Builds behaviour

- The archive combines an editorial project list and interactive preview. Give every project equal visual importance; no arbitrary featured-project sizing.
- Selecting a project updates its preview with real media (if available), accurate description, category, technologies, and valid links. User controls selection; never auto-rotate.
- Show **Open case study**, **GitHub**, and **View deployment** only when their destinations exist. No dead or placeholder links.
- Case studies use internal, shareable routes such as `/builds/<slug>`, not modals. Support browser back and a clear return-to-Builds link.
- Reuse one case-study template. Its only chapters are **Problem**, **Approach**, **Implementation**, **Learnings**. Title, metadata, media, technologies, navigation and links are supporting elements, not extra chapters. Put failures and trade-offs inside Learnings.
- Do not imply unfinished work is complete. Use README/source as evidence before writing. Missing media/diagrams may be omitted or clearly marked as temporary during development—never fake them. Draw architecture diagrams manually only after verifying the real implementation.
- Do not assume the known project list is complete; preserve the user's inventory and add projects only when confirmed.

## Engineering and accessibility

- Inspect the repository, package manifest, routes, components and styling before editing. Determine the actual stack; do not assume one.
- Preserve existing stack and behaviour. No framework migration, dependency replacement, UI kit, or broad restructure unless essential and justified.
- Prefer small reusable components, data-driven project content, semantic HTML, and content separate from presentation. Reuse dependencies; add packages only when necessary.
- Responsive at 320, 390, 768, 1024 and 1440px; no horizontal overflow. Hover must have touch/keyboard equivalents. Ensure visible focus, keyboard access, meaningful labels, contrast and useful alt text.
- Respect `prefers-reduced-motion`. Motion must clarify state or aid navigation; no scroll hijacking, autoplay, or constant motion. Keep the first screen fast.

## Token-efficient workflow

- Work in the smallest useful slice. Inspect only relevant files; do not repeatedly scan or summarize the whole repository.
- State a brief plan and likely files, then implement. Avoid long speculative plans and unsolicited alternatives.
- No broad refactors, duplicate components, unnecessary abstractions, or unrelated formatting.
- Run narrow checks first, then relevant build/lint/tests. Fix regressions caused by the change.
- Final report only: files changed, what changed, checks/results, genuine blockers or unverified items. Do not restate these rules.
- When unsure, inspect source first. Ask only for decisions that cannot be recovered; never fabricate to save a turn.
