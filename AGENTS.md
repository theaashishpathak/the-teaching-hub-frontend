# Agent Instructions: The Teaching Hub (TTH)

Read `implementation-plan.md` before making architectural, design, or content decisions. This document defines mandatory rules for every agent working in this repository.

## Project Context

- **Brand:** The Teaching Hub (TTH) (primary brand in navigation, titles, and messaging)
- **Owner & Founder:** ER. Nitin Chauhan (Mathematics expert; highlight in the founder profile, but represent TTH as a multi-subject coaching centre for Classes 1 to 12, not maths-only)
- **Scope:** Frontend-only website using Next.js (App Router), TypeScript, and Tailwind CSS
- **Content Integrity:** Never invent testimonials, student names, marks, ranks, years of experience, board affiliations, fees, schedules, addresses, phone numbers, or unconfirmed class-to-subject mappings. Keep content in typed data modules under `src/content/` and gate draft entries with `published: false`.

---

## Mandatory Rules

### 1. Zero Em-Dashes in the Website Build (Pre-Push Gate)

Before committing or pushing any code, verify that there are **no em-dashes** (`\u2014`, `&mdash;`, or `&#8212;`) anywhere in the website source code, content modules, metadata, or production build output.

- Replace em-dashes with regular hyphens (`-`), colons (`:`), commas, parentheses, or rewritten sentences.
- Run a check across `src/` and `public/` before every push (for example, searching for `\u2014` and `&mdash;`).
- Do not push if any em-dash exists in the codebase or build artifacts.

### 2. Component-Based Composable Architecture

Build all layouts and pages by composing reusable, customizable components instead of duplicating markup or styling across pages.

- **Single source of truth for UI primitives:** Create one shared component per UI pattern (for example, a single `Button` component in `src/components/ui/button.tsx` supporting all needed variants, sizes, icon slots, link/button rendering, and style customization) and call it everywhere across the site.
- **No one-off duplicates:** Do not write ad-hoc styled `<button>`, heading, container, or card markup when a shared component exists or should be extended.
- **Composable layout building blocks:** Assemble pages from structured layout components (`PageContainer`, `SiteHeader`, `SiteFooter`, `SectionHeading`, etc.) and domain components (`src/components/home/`, `src/components/academics/`, `src/components/founder/`, `src/components/contact/`).
- **Extend via props and variants:** When a new visual variation is needed, extend the existing shared component cleanly with typed props or design tokens rather than copying the component.

### 3. Local Datewise Activity Log (`changelog.md`, Never Committed)

Maintain a local `changelog.md` file in the project root to record every activity, code change, setup step, and decision datewise.

- **Format:** Group entries under ISO date headings (`## YYYY-MM-DD`) in reverse chronological order (newest date at the top), with concise bullet points describing each action and the files affected.
- **Update on every task:** Whenever you create, modify, or delete files, run setup/build steps, or make project decisions, log the activity in `changelog.md` under the current date.
- **Local-only (never push to GitHub):** `changelog.md` must remain listed in `.gitignore` and must never be staged, committed, or pushed to GitHub. Before committing, verify `git status` does not include `changelog.md` (especially after scaffolding tools like `create-next-app` that may overwrite `.gitignore`).

---

## Pre-Push Checklist

Before any commit or push, confirm all of the following:

1. No em-dashes (`\u2014`, `&mdash;`, `&#8212;`) exist in website code, content files, or build output.
2. UI elements and layouts reuse shared customizable components from `src/components/ui/` and `src/components/layout/`.
3. `changelog.md` is updated with today's activity and is ignored by Git (not staged or tracked).
4. TypeScript, linting, and production build pass without errors.
5. No unverified facts, placeholder testimonials, fabricated metrics, or broken contact links are exposed in production views.
