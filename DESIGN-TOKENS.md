# Design Tokens — ilken.github.io

A dark, realistic desk. Every object on it opens part of the site. Tokens live in `src/styles/index.css` under `@theme`; the live guide is `/design`, which reads them from the stylesheet and checks their contrast.

## Colour

Dark only.

| Token        | Value     | Use                                                       |
| ------------ | --------- | --------------------------------------------------------- |
| `page`       | `#1b1b1c` | Page. The floor in every render is this exact colour      |
| `raised`     | `#262729` | Cards                                                     |
| `line`       | `#37393d` | Dividers                                                  |
| `screen`     | `#0b0e12` | Monitors, radio player, timeline tracks                   |
| `ink`        | `#eceae5` | Headings and body                                         |
| `soft`       | `#c3c6ca` | Body on cards and screens                                 |
| `muted`      | `#a9adb3` | Supporting text                                           |
| `steel`      | `#767b82` | Past jobs on the timeline. Too dark for text              |
| `sky`        | `#7fc3f2` | The one accent: buttons, focus, the current job           |
| `sky-bright` | `#a3d5f7` | Button hover                                              |
| `sky-ink`    | `#0d1c28` | Text on sky                                               |
| `amber`      | `#ffb45a` | The radio only, with `amber-dim` `#c98a45` for the artist |

Changing `page` means rendering every picture again.

## Type

- **Schibsted Grotesk** for everything, **JetBrains Mono** for the terminal.
- `text-title` (34 to 52px), `text-feature` 38px, `text-card` 22px and `text-item` 18px, all weight 600. `text-body` 17px and `text-meta` 15px, weight 400.

## Shape and layout

- Radii: `rounded-control` 6px, `rounded-panel` 8px. Lists are divided by lines, never boxed.
- `wrap` is the page column: 1236px at most, 40px gutters, 20px on phones.
- Breakpoints: `md` 700px, `lg` 1100px. Below `lg` the two screens stack and the phone render replaces the desk.
- `edge-fade` dissolves the edges of a render into the page (`--fade-x`, `--fade-y`).

## Scenes

- Renders are in `public/desk/`; `src/styles/scenes.css` styles the desk and the hobby tiles.
- Hotspots are pixel boxes in `desk.constants.ts` and `hobbies.constants.ts`, turned into percentages by `src/lib/scene.ts`.
- Each hotspot holds a cropped "lifted" render that fades in over the scene. The screens are real HTML, sized in `cqw`.
- The gear ring has six gears because a closed ring only turns with an even number.

## Accessibility

- Text is 4.5:1 or better. Labels on the light gears use `sky-ink`; the others are white.
- Every desk item is a link or button with its name as text, and lifts on keyboard focus as well as hover.
- "Skip the desk" is the first Tab stop.
