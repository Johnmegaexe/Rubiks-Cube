import { Vector3, Color } from 'three'

/**
 * Pastel gradient color palette
 * Inspired by the reference image: soft blues, purples, aqua, and teal
 * 
 * To customize: modify these hex values to your preferred palette
 */
const GRADIENT_COLORS = [
  '#a8d8ea', // Soft aqua
  '#aa96da', // Lavender purple
  '#fcbad3', // Soft pink
  '#ffffd2', // Pale yellow
  '#95e1d3', // Mint green
  '#b4a7d6', // Muted purple
  '#89cff0', // Baby blue
  '#c5b9e2', // Light purple
  '#7dd3c0', // Teal
]

/**
 * Generate a gradient-like color for each cube based on its position
 * This creates the varied pastel look similar to the reference image
 * 
 * @param position - The 3D position of the mini-cube
 * @returns A Three.js Color object
 */
export function getGradientColor(position: Vector3): Color {
  // Normalize position to 0-1 range
  const x = (position.x + 1.05) / 2.1
  const y = (position.y + 1.05) / 2.1
  const z = (position.z + 1.05) / 2.1
  
  // Create a unique index based on position
  // This ensures each cube gets a consistent color
  const index = Math.floor((x + y + z) * 3) % GRADIENT_COLORS.length
  
  return new Color(GRADIENT_COLORS[index])
}

/**
 * Alternative: Create a true gradient blend between colors
 * Uncomment this function and use it in MiniCube.tsx for smoother color transitions
 */
export function getBlendedGradientColor(position: Vector3): Color {
  const x = (position.x + 1.05) / 2.1
  const y = (position.y + 1.05) / 2.1
  
  // Blend between two colors based on position
  const color1 = new Color(GRADIENT_COLORS[0])
  const color2 = new Color(GRADIENT_COLORS[4])
  
  return color1.lerp(color2, (x + y) / 2)
}
