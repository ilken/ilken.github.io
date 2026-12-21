# Design Tokens — ilken.github.io

Source of truth: the music-player reference design (dark warm-grey chrome, cream content, lime accent). Tokens live as CSS custom properties in `src/styles/index.css` under `@theme`.

## Color Palette

```css
/* Chrome (sidebar, player bar) */
--color-chrome: #3b3734; /* warm dark grey */
--color-chrome-raised: #4a4541; /* active pill, hover */
--color-chrome-text: #f5f2ee;
--color-chrome-muted: #b8b2ac; /* 4.5:1 on chrome-raised */

/* Content area */
--color-cream: #faf7f1; /* main surface */
--color-cream-raised: #f1ece3; /* now-playing panel, cards */
--color-cream-sunken: #e9e3d8; /* dividers, skeletons */

/* Text on cream */
--color-ink: #2e2a27;
--color-ink-soft: #6f6962;
--color-ink-muted: #706a63; /* 4.5:1 on cream-raised */

/* Accent */
--color-lime: #dff24b; /* play button, waveform, active highlights */
--color-lime-ink: #2b2b1f; /* text/icons on lime */

/* Hero gradient (curated-playlist card) */
--color-ember: #a14613;
--color-ember-deep: #6e300d;
```

## Typography

- Single family: **Montserrat** (Google Fonts, 400/500/600/700/800). Display moments use 700–800 with tight tracking; body 400–500.
- Scale: hero `text-4xl`–`5xl`/800, section titles `text-title` (22px, the one custom step)/700, card titles `text-lg`/700, body `text-sm`, meta `text-xs`.

## Shape & Depth

- Radii: app window 24px, cards 16px, pills/buttons full, artwork 12px (squares) / full (artist circles).
- Shadows: soft and warm — `0 8px 30px rgb(59 55 52 / 0.08)` on raised cards; no hard borders, separation by surface tone.

## Layout

- App shell: top bar with burger menu and logo · scrollable cream main · Now Playing panel (~300px, cream-raised, hidden < lg; artwork shrinks with the window height so the panel fits short screens) · fixed bottom player bar (chrome, full width).
- Navigation lives in a chrome drawer at every width: full-screen on phones, a 320px left drawer over a dimmed backdrop from `sm`.
- Content max-width none; generous 32–40px gutters.

## Accessibility

- Every text colour pair meets WCAG AA (4.5:1). Muted text can't go lighter than `ink-muted` on `cream-raised`, so meta lines get hierarchy from size and weight, not a paler grey.
- Focus: `:focus-visible` draws a 2px ring in `--focus-ring`. It is lime by default (the chrome around the app); `surface-light` switches it to ember on cream, `surface-ember` to cream on the hero. A new surface sets one of these classes.
- A "Skip to content" link is the first Tab stop; `main` has `id="main"`.

## Components (`src/components/ui/`)

| Component                                  | Use                                                                              |
| ------------------------------------------ | -------------------------------------------------------------------------------- |
| `Button` / `buttonClass()`                 | `primary` (lime) and `secondary` (chrome); `buttonClass` styles links as buttons |
| `Pill`                                     | `chrome` (role badges), `lime` (grades, highlights), `soft` (stats)              |
| `Card`                                     | Raised cream surface; `interactive` lifts on hover and focus-within              |
| `Artwork`                                  | Gradient cover with one line icon, for entries without a screenshot              |
| `ExternalLink`                             | Underlined link with the external-link icon, opens in a new tab                  |
| `FilterChips`, `SectionHeader`, `Skeleton` | As before                                                                        |

Icons are inline SVG with a 2px round stroke; artwork icons come from Tabler Icons (MIT). No emoji as icons.

The live style guide is the `/design` route ("Liner notes"): it reads these tokens from the stylesheet and checks their contrast in the browser.
