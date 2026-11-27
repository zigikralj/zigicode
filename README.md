# Zigi Code Website

Solo software engineering consultancy portfolio and landing page for **Zigi Code** (Nemanja Stanojevic), built with **Astro 7**.

## Tech Stack

- **Framework**: Astro 7 (`output: 'static'`)
- **Language**: TypeScript (`astro/tsconfigs/strict`, verified via `@astrojs/check`)
- **Typography**: Astro 7 built-in Fonts API (`Orbitron` and `Fira Code` self-hosted at build time)
- **Assets**: Optimized local images via `astro:assets` (`<Image />` with Sharp)
- **Content**: Astro Content Collections (`src/content.config.ts`) for portfolio case studies (`/projects/[id]`)
- **Deployment**: GitHub Actions (`withastro/action@v6`) to GitHub Pages

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server at `localhost:4321/zigicode/` |
| `npm run check` | Run TypeScript & Astro diagnostics (`astro check`) |
| `npm run build` | Build production static site to `./dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD
├── public/                        # Favicons and canvas orb SVG
├── src/
│   ├── assets/                    # Optimized images (logo.png, stairs.png)
│   ├── components/                # Scoped Astro UI components
│   ├── content/projects/          # Markdown case studies
│   ├── data/site.ts               # Typed site metadata, services, nav & contact data
│   ├── layouts/Layout.astro       # Base HTML shell, SEO tags, Astro Fonts
│   ├── pages/
│   │   ├── index.astro            # Landing page
│   │   └── projects/[id].astro    # Dynamic case study route
│   ├── styles/global.css          # Matrix design tokens & shared utilities
│   └── content.config.ts          # Content Collection schema
└── astro.config.mjs               # Site, base path, and Fonts API config
```

## Adding Portfolio Case Studies

Create a new `.md` file in `src/content/projects/` matching the schema in `src/content.config.ts`:

```markdown
---
title: Project Name
summary: Short card summary shown on the landing page.
tags: ['Astro', 'TypeScript']
theme: scribe # 'nebula' | 'scribe' | 'apex'
order: 4
role: Principal Engineer
metrics:
  - 100/100 Lighthouse
---

Detailed case study content in Markdown...
```

## Contact Form Configuration

Copy `.env.example` to `.env` and set `PUBLIC_CONTACT_FORM_ENDPOINT` to a static form endpoint (such as Formspree or Web3Forms) to submit inquiries via `fetch`. When omitted, the form opens a pre-filled `mailto:` draft instead.
