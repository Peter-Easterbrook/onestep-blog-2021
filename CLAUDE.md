# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev`: dev server, using webpack (`--webpack`)
- `npm run build`: production build (Turbopack, so dev and production bundle differently). Needs network access: `next/font` downloads Google Fonts
- `npm start`: serve the production build
- `npm run typecheck`: generate route types, then run `tsc`

There are no tests, linter or formatter configured.

## Architecture

A Markdown blog on the Next.js App Router in TypeScript. Every route is prerendered; there is no server code at request time. `[slug]`, `[page]` and `[category]` set `dynamicParams = false`, so unknown URLs are 404s.

Posts are `posts/*.md`; the filename is the slug. `lib/posts.ts` reads and validates them (a missing field or unreadable date fails the build), and `lib/markdown.ts` renders bodies with `marked` and Shiki and collects the headings for the table of contents. If a body contains its own `#` heading, all its headings are demoted one level, because the page title is the only h1.

Only `Search` and `ThemeToggle` are client components. Search fetches `/search-index.json`, a `force-static` route handler generated from the posts on every build, so there is no cache file to maintain.

### Adding posts

Required frontmatter: `title`, `date` (`2026-01-31` or `'May 8, 2021'`), `excerpt`, `cover_image` (path under `public/`), `category`, `author`. Label code fences with a language to get highlighting.

`sample: true` marks placeholder content: it shows a "Sample" label and sets `noindex`. Leave it out of real posts.

A new category works without setup but gets a grey swatch until it has an entry in `categoryColors` in `lib/site.ts`.

### Styling

- Tailwind v4, configured in `app/globals.css` (no config file). Colours are tokens (`bg-paper`, `text-ink`, `text-ink-soft`, `border-rule`, `text-link`, `text-pencil`, `bg-blueprint`) defined as `light-dark()` pairs, so use them rather than `dark:` variants.
- Themes follow `color-scheme`. `data-theme` on `<html>` exists only when the reader has overridden the system setting.
- Headings, and anything else in `font-display`, are weight 300, as is all text inside `.on-blueprint`. White text is never bold: `font-semibold` drops to 400 in the dark theme. The home page also sets its labels at 400.
- No underlines anywhere. Use `tactile` for text controls and `sheet` / `sheet-button` / `card` for things that lift and press (all in `app/globals.css`). Links in post bodies sit on a tinted label (so they do not rely on text colour alone) and get a marker swipe on hover.
- Images are deliberately kept out of image search, through `public/robots.txt` and `noimageindex`.
- The logo is polished steel and washes out on white: always place it on `bg-blueprint`, which is the same in both themes. `osw-mark.png` is the inner emblem cropped from `osw-logo-26.png` for small sizes.
