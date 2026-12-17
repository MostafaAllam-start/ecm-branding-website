# Constitution

Rules for working on the ECM+ marketing site. Keep each rule short, and add to this file when a decision should outlast one conversation.

## Content

- Describe the suite as **multi-language**, never "bilingual". Name specific languages only where a feature really is limited to them (for example, OCR in Arabic and English).
- Do not invent figures, quotes, customer stories, certifications or contact details. Use facts the site already states, or label the content clearly as an illustration.
- English and Arabic copy is written in place (`components/home/copy.ts`, `data/*.ts`). French and German come from `i18n/fr.json` and `i18n/de.json`, keyed by the English string. Every new string needs all four languages.

## Layout

- On cards, the **icon sits on the same row as the title**, with the description below.
- No page may scroll sideways between 320 px and 1280 px wide. Long words must wrap (German especially).
- Layouts must work right-to-left. Use logical properties (`inline-start`, `margin-inline`) rather than left and right.
- Respect `prefers-reduced-motion` for any animation or transition.

## Git

- Commit under the author's own identity. Do not add Claude as co-author or add a "Generated with Claude Code" line to commits or pull request descriptions.
- Do not commit local scratch files (`docs/ideas/`, `pr-description.md`, `.claude/launch.json`, the stale `ecm-branding-website/` copy).
