# The Teaching Hub (TTH)

Official frontend website for **The Teaching Hub (TTH)**, an academic coaching centre serving school students from **Classes 1 to 12** across academic subjects, founded by **ER. Nitin Chauhan**.

## Highlights

- **Dual Design Experience:** Instant, persistent switching between **Experimental** (default charcoal-slate and chartreuse kinetic layout) and **Editorial** (warm archival paper and oxblood monograph layout) via a floating theme switcher, stored in `localStorage` with zero page reload.
- **Complete Multi-Page Structure:** Dedicated routes for Home (`/`), Programmes (`/programmes`), Individual Class Pages (`/programmes/class-1` through `/programmes/class-12`), Subjects (`/subjects`), About (`/about`), Founder (`/founder`), FAQs (`/faqs`), and Contact (`/contact`).
- **Component-Based Architecture:** Built around shared customizable primitives (`Button`, `PageContainer`, `Accordion`, `Reveal`, `FooterParallaxWordmark`) and centralized typed content modules under `src/data/`.
- **Verified Public Content:** Displays verified Google Maps reviews (`4.8 / 5` across `43` reviews), centre location, hours, and phone contact, while keeping unconfirmed institutional fields transparently marked.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + CSS Custom Properties
- **Icons:** Lucide React
- **Deployment:** Vercel (`vercel.json` included)

## Getting Started

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production application |
| `npm run start` | Run the compiled production server |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across the repository |
| `npm run check:no-emdash` | Verify zero em-dashes exist in `src/` and `public/` |

## Project Structure

```text
src/
├── app/                   # Next.js App Router pages and metadata
├── components/
│   ├── contact/           # Verified institute contact channels
│   ├── forms/             # Client-validated enquiry form
│   ├── layout/            # SiteShell, ScrollProgress, FooterParallaxWordmark
│   ├── navigation/        # Floating Experimental / Editorial switcher
│   ├── sections/          # Shared dual-theme views for all inner pages
│   └── ui/                # Reusable primitives (Button, PageContainer, Accordion, Reveal)
├── context/               # DesignContext (persistent theme state)
├── data/                  # Centralized typed site, programme, subject, and review data
├── designs/
│   ├── experimental/      # Default charcoal-slate kinetic header, home, and footer
│   └── editorial/         # Archival monograph header, home, and footer
├── lib/                   # Metadata helpers and utilities
└── types/                 # Shared TypeScript definitions
```

## Updating Content

All institute copy, class details, subject categories, FAQs, founder details, and reviews live in `src/data/`:

- `src/data/site.ts` - Brand copy, founder details, strengths, learning path, FAQs, and verified contact details
- `src/data/programmes.ts` - Primary, Middle School, Secondary, and Senior Secondary stages plus Classes 1 to 12
- `src/data/subjects.ts` - Multi-subject directory and stage applicability
- `src/data/reviews.ts` - Verified public Google Maps reviews and rating summary
- `src/data/navigation.ts` - Primary navigation links

## Deployment

This repository includes `vercel.json` configured for Next.js. Every production build automatically runs `npm run check:no-emdash && npm run build`.
