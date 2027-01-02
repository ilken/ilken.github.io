# Motion Spec — ilken.github.io

Still by default. Things move when touched.

- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)` (`ease-settle`).
- **Lift, 200ms**: a desk item or hobby tile fades to its lifted render on hover and focus, and its label rises 6px.
- **Move, 300ms**: a project image grows 2%; the radio player slides up from the bottom.
- **Gear ring**: a silent looping video, the only thing that moves without being touched, besides the terminal cursor. It plays only while on screen and has a pause button.
- **Links within the page** scroll smoothly. Old addresses such as `/projects` jump straight to their section.
- **`prefers-reduced-motion`**: no transitions, no smooth scrolling, and the gear ring stays on its still.
