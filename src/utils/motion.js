/**
 * Unified global cinematic animation language.
 * Applies consistent weighted deceleration (`cubic-bezier(0.16, 1, 0.3, 1)`),
 * coordinated durations, and accessible viewport triggers across all sections.
 */
export const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

export const CINEMATIC_VIEWPORT = {
  once: true,
  amount: 0.18,
};

export const cinematicReveal = (delay = 0, y = 22) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: CINEMATIC_VIEWPORT,
  transition: {
    duration: 0.75,
    delay,
    ease: CINEMATIC_EASE,
  },
});

export const cinematicMaskLine = (delay = 0) => ({
  initial: { y: '112%', opacity: 0 },
  animate: { y: '0%', opacity: 1 },
  transition: {
    duration: 0.9,
    delay,
    ease: CINEMATIC_EASE,
  },
});
