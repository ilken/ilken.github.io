# ilken.github.io

Personal portfolio at [ilken.pages.dev](https://ilken.pages.dev): a dark 3D desk where every object opens part of the page. One page holds the AI harness, projects, career, hobbies and setup; the desk is the navigation.

The desk is pre-rendered images with real HTML on the screens, so there is no 3D engine to load. The design system is in `DESIGN-TOKENS.md`, `BRAND-VOICE.md` and `MOTION-SPEC.md`, and live at `/design`.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- TanStack Router (file-based)
- iTunes Search API for the radio's preview (no key, client-side fetch)
- Deployed to Cloudflare Pages via Actions; `ilken.github.io` redirects there

`functions/[[path]].ts` serves the other apps under `ilken.pages.dev/<app>/`. Never name a route after a prefix in `public/_routes.json`.

## Develop

```bash
yarn install
yarn dev       # local dev server
yarn validate  # typecheck + eslint + prettier
yarn build     # production build (includes 404.html SPA fallback)
```

Pushing to `master` deploys automatically.

To preview a branch first:

```bash
yarn build && rm dist/404.html
npx wrangler@4 pages deploy dist --project-name ilken --branch <name>
```
