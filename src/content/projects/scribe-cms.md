---
title: Scribe CMS
summary: A minimal, markdown-driven publishing system built for developers. Highly optimized structure yielding 100/100 performance scores across Google Lighthouse audits.
tags: ['Astro', 'TypeScript', 'CSS Grid']
theme: scribe
order: 2
role: Solo Product Engineer
metrics:
  - '100/100 Lighthouse Score'
  - '0 KB Runtime JS Baseline'
  - '< 400ms Cold Build Time'
---

## Overview

Scribe CMS is a zero-bloat publishing engine designed for technical writers and engineering blogs that prioritize authoring ergonomics, strict content validation, and instant page loads.

## The Challenge

Headless CMS setups often introduce heavy client bundles, brittle schema drift, and unnecessary runtime database hops for content that changes only on git push.

## Architecture

- **Git-Backed Content Layer**: Strict Zod-validated Markdown and MDX collections catch broken metadata, missing cover assets, and invalid slugs at compile time.
- **Zero-JS Island Delivery**: Pages ship pure semantic HTML and scoped CSS Grid layouts by default, hydrating interactive search and code-copy controls only where needed.
- **Asset & Typography Pipeline**: Automated responsive WebP/AVIF image sizing and self-hosted variable font subsetting eliminate layout shift across mobile and desktop viewports.

## Results

Every published article consistently achieves 100/100 across Performance, Accessibility, Best Practices, and SEO in Google Lighthouse.
