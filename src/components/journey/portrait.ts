/**
 * Portrait (phone / upright tablet) framing of the same four 3D scenes.
 * Coordinates are the desktop reference pixels from design.ts.
 */
export const PORTRAIT_QUERY = '(max-aspect-ratio: 4/5) and (min-height: 560px)';

/** The part of each scene the camera must keep in view: centre and size. */
export const PORTRAIT_FOCUS = [
  { cx: 838, cy: 528, w: 720, h: 590 }, // Hero
  { cx: 1190, cy: 500, w: 750, h: 840 }, // About
  { cx: 836, cy: 503, w: 800, h: 875 }, // Foundation
  { cx: 836, cy: 503, w: 800, h: 875 }, // Our Work
];

/** How far wide, desktop-only scenery is pulled in towards the centre. */
export const PORTRAIT_SQUEEZE = 0.48;
