/**
 * Rubik's Cube Logic Utilities
 * Helper functions for cube state management and move validation
 */

/**
 * Standard Rubik's Cube move notation
 * R = Right face, L = Left face, U = Up face
 * D = Down face, F = Front face, B = Back face
 * Prime (') = counter-clockwise rotation
 */
export type Face = 'R' | 'L' | 'U' | 'D' | 'F' | 'B'

export interface CubeMove {
  face: Face
  prime: boolean
}

/**
 * Convert move notation string to CubeMove object
 * Examples: "R" -> {face: 'R', prime: false}
 *           "U'" -> {face: 'U', prime: true}
 */
export function parseMoveNotation(notation: string): CubeMove {
  const face = notation[0] as Face
  const prime = notation.includes("'")
  return { face, prime }
}

/**
 * Common Rubik's Cube algorithms used in solving
 * These create realistic solving patterns
 */
export const SOLVING_ALGORITHMS = {
  // Beginner method - Sexy move (most common)
  sexyMove: ["R", "U", "R'", "U'"],
  
  // OLL algorithms
  sune: ["R", "U", "R'", "U", "R", "U", "U", "R'"],
  antiSune: ["R", "U", "U", "R'", "U'", "R", "U'", "R'"],
  
  // PLL algorithms
  tPerm: ["R", "U", "R'", "U'", "R'", "F", "R", "R", "U'", "R'", "U'", "R", "U", "R'", "F'"],
  jPerm: ["R", "U", "R'", "F'", "R", "U", "R'", "U'", "R'", "F", "R", "R", "U'", "R'", "U'"],
  
  // F2L patterns
  f2lBasic: ["U", "R", "U'", "R'"],
  f2lCorner: ["R", "U", "R'", "U'", "R", "U", "R'"],
  
  // Cross patterns
  crossPattern1: ["F", "R", "U", "R'", "U'", "F'"],
  crossPattern2: ["F", "U", "R", "U'", "R'", "F'"],
}

/**
 * Get a random solving algorithm
 */
export function getRandomAlgorithm(): string[] {
  const algorithms = Object.values(SOLVING_ALGORITHMS)
  return algorithms[Math.floor(Math.random() * algorithms.length)]
}

/**
 * Generate a sequence of moves that looks like solving
 * Mixes different algorithms for variety
 */
export function generateSolvingSequence(length: number = 20): CubeMove[] {
  const moves: CubeMove[] = []
  
  while (moves.length < length) {
    const algorithm = getRandomAlgorithm()
    algorithm.forEach((notation) => {
      if (moves.length < length) {
        moves.push(parseMoveNotation(notation))
      }
    })
  }
  
  return moves
}
