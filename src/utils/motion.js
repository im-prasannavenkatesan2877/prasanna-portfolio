/**
 * Unified kinetic & scroll reveal presets using cubic-bezier(0.16, 1, 0.3, 1).
 */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.16,
};

export const scrollReveal = (delay = 0, y = 20) => ({
  initial: { opacity: 0, y, scale: 0.96 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: REVEAL_VIEWPORT,
  transition: {
    duration: 0.72,
    delay,
    ease: EASE_OUT_EXPO,
  },
});

export const maskRevealLine = (delay = 0) => ({
  initial: { y: '110%', opacity: 0 },
  animate: { y: '0%', opacity: 1 },
  transition: {
    duration: 0.85,
    delay,
    ease: EASE_OUT_EXPO,
  },
});
