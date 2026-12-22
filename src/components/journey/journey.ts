/** Mutable scroll state shared by the DOM and the WebGL scene (no React re-renders). */
export interface JourneyState {
  /** 0 = Hero, 1 = About, 2 = Core Foundation */
  s: number;
  pointerX: number;
  pointerY: number;
}
