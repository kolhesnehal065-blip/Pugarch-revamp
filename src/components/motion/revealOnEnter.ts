/** Phones and tablets, where the page height changes as layouts swap and scroll positions go stale. */
export const isCompactScreen = () => window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches;

/**
 * Plays a paused GSAP animation when the element actually appears on screen.
 * Unlike a ScrollTrigger start position, this cannot be left pointing at an old scroll offset.
 */
export function playOnEnter(animation: { play: () => unknown }, element: Element) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    animation.play();
    observer.disconnect();
  });
  observer.observe(element);
  return () => observer.disconnect();
}
