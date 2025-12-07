/**
 * Easing Functions
 * These create smooth, natural-feeling animations
 * 
 * All functions take a value from 0 to 1 and return an eased value from 0 to 1
 */

/**
 * Ease In-Out Cubic
 * Starts slow, speeds up in the middle, slows down at the end
 * Perfect for the calming Rubik's Cube turns
 * 
 * @param t - Progress from 0 to 1
 * @returns Eased progress from 0 to 1
 */
export function easeInOutCubic(t: number): number {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/**
 * Ease In-Out Sine
 * Even smoother, more gentle easing
 * Use this for an even more meditative feel
 */
export function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2
}

/**
 * Ease Out Elastic
 * Adds a subtle bounce at the end
 * Uncomment in RubiksCube.tsx for a playful touch
 */
export function easeOutElastic(t: number): number {
  const c4 = (2 * Math.PI) / 3
  return t === 0
    ? 0
    : t === 1
    ? 1
    : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1
}
