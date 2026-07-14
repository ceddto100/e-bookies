# e-bookies

The ebook storefront for Thoughts Evoked Media. Companion site to
[Apex Trailers](https://apextrailers.vercel.app) — Apex Trailers markets each
book with a short-form video trailer, and every "Read Now" / "Watch the
Trailer" call-to-action links across to this site (and back).

## Stack

Astro + Tailwind CSS, matching the apextrailers visual system (Bebas Neue /
DM Sans / JetBrains Mono, dark cinematic theme).

## Data

Book data is persisted in [`src/data/books.csv`](./src/data/books.csv) —
title, genre, tagline, description, price, page count, cover art, and the
buy/read link for each title. `src/data/books.ts` parses the CSV at build
time into typed `Book` records that the pages render.

## Features (sprint 1 of 2 — first 3 user stories)

1. **Browse the catalog** — As a reader, I can see every book in the
   catalog on the homepage, filtered by genre, so I can discover titles
   that interest me. (`src/pages/index.astro`, `FilterBar.astro`)
2. **View book details** — As a reader, I can open a dedicated page for a
   book with its full description, price, and page count so I can decide
   whether to read it. (`src/pages/books/[slug].astro`)
3. **Read/buy CTA** — As a reader, I can click a "Read Now" call-to-action
   on any book card or detail page that takes me straight to the reading
   link. (`BookCard.astro`, book detail page)

Next sprint: search, reading progress, and account/library features.

## Development

```bash
npm install
npm run dev
```
