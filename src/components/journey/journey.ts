/** Mutable scroll state shared by the DOM and the WebGL scene (no React re-renders). */
export interface JourneyState {
  /** 0 = Hero, 1 = About, 2 = Core Foundation, 3 = Our Work */
  s: number;
  /** 0..1 vertical scroll progress for the Our Work portals stream while resting at s = 3. */
  workScroll: number;
  /** True when the scenes are framed for an upright screen. */
  portrait?: boolean;
  /** Portrait only: height in CSS px taken by the text above each scene. */
  tops?: number[];
  pointerX: number;
  pointerY: number;
}
