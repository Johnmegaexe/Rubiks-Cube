'use client'

import { useRef, useState, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Vector3, Euler } from 'three'
import MiniCube from './MiniCube'
import { easeInOutCubic } from '@/utils/easing'

/**
 * Cube piece interface - tracks each mini-cube's position and rotation
 */
interface CubePiece {
  id: string
  position: Vector3
  rotation: Euler
  colorIndex: number
}

/**
 * Move notation interface - standard Rubik's Cube notation
 * R = Right, L = Left, U = Up, D = Down, F = Front, B = Back
 * ' = counter-clockwise, no prime = clockwise
 */
interface Move {
  face: 'R' | 'L' | 'U' | 'D' | 'F' | 'B'
  prime: boolean
}

/**
 * Main Rubik's Cube Component
 * Creates a 3x3x3 cube with realistic solving animations
 * Tracks actual cube state and performs sequential moves
 */
export default function RubiksCube() {
  const cubeGroupRef = useRef<Group>(null)
  const offset = 1.05

  /**
   * Initialize cube state - all 27 pieces with their positions
   */
  const [cubeState, setCubeState] = useState<CubePiece[]>(() => {
    const pieces: CubePiece[] = []
    let id = 0
    
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          pieces.push({
            id: `cube-${id++}`,
            position: new Vector3(x * offset, y * offset, z * offset),
            rotation: new Euler(0, 0, 0),
            colorIndex: id % 9,
          })
        }
      }
    }
    
    return pieces
  })

  /**
   * Animation state for smooth move execution
   */
  const animationState = useRef({
    time: 0,
    isAnimating: false,
    moveProgress: 0,
    moveDuration: 1.2,
    currentMove: null as Move | null,
    moveQueue: [] as Move[],
    pauseUntil: 0.5,
  })

  // Force re-render during animation
  const [, forceUpdate] = useState(0)
  const triggerRender = useCallback(() => {
    forceUpdate(prev => prev + 1)
  }, [])

  /**
   * Generate a sequence of solving-style moves
   * These are realistic Rubik's Cube algorithms
   */
  const generateSolvingMoves = (): Move[] => {
    const algorithms = [
      // Sexy move
      [
        { face: 'R' as const, prime: false },
        { face: 'U' as const, prime: false },
        { face: 'R' as const, prime: true },
        { face: 'U' as const, prime: true },
      ],
      // Sune
      [
        { face: 'R' as const, prime: false },
        { face: 'U' as const, prime: false },
        { face: 'R' as const, prime: true },
        { face: 'U' as const, prime: false },
        { face: 'R' as const, prime: false },
        { face: 'U' as const, prime: false },
        { face: 'U' as const, prime: false },
        { face: 'R' as const, prime: true },
      ],
      // T-Perm
      [
        { face: 'R' as const, prime: false },
        { face: 'U' as const, prime: false },
        { face: 'R' as const, prime: true },
        { face: 'U' as const, prime: true },
        { face: 'R' as const, prime: true },
        { face: 'F' as const, prime: false },
        { face: 'R' as const, prime: false },
        { face: 'F' as const, prime: true },
      ],
      // Cross moves
      [
        { face: 'F' as const, prime: false },
        { face: 'R' as const, prime: false },
        { face: 'U' as const, prime: false },
        { face: 'R' as const, prime: true },
        { face: 'U' as const, prime: true },
        { face: 'F' as const, prime: true },
      ],
    ]

    return algorithms[Math.floor(Math.random() * algorithms.length)]
  }

  /**
   * Apply a move to the cube state
   * Updates positions and rotations of affected pieces
   */
  const applyMove = (move: Move) => {
    setCubeState((prevState) => {
      const newState = prevState.map((piece) => ({
        ...piece,
        position: piece.position.clone(),
        rotation: piece.rotation.clone(),
      }))
      
      const affectedPieces = newState.filter((piece) => {
        const tolerance = 0.1 // Increased tolerance for floating point comparison
        switch (move.face) {
          case 'R': return Math.abs(piece.position.x - offset) < tolerance
          case 'L': return Math.abs(piece.position.x + offset) < tolerance
          case 'U': return Math.abs(piece.position.y - offset) < tolerance
          case 'D': return Math.abs(piece.position.y + offset) < tolerance
          case 'F': return Math.abs(piece.position.z - offset) < tolerance
          case 'B': return Math.abs(piece.position.z + offset) < tolerance
          default: return false
        }
      })
      
      console.log(`Move ${move.face}${move.prime ? "'" : ''}: ${affectedPieces.length} pieces affected`)

      const angle = move.prime ? -Math.PI / 2 : Math.PI / 2
      
      affectedPieces.forEach((piece) => {
        const pos = piece.position.clone()
        
        switch (move.face) {
          case 'R':
          case 'L': {
            const y = pos.y
            const z = pos.z
            piece.position.y = Math.cos(angle) * y - Math.sin(angle) * z
            piece.position.z = Math.sin(angle) * y + Math.cos(angle) * z
            piece.rotation.x += angle
            break
          }
          case 'U':
          case 'D': {
            const x = pos.x
            const z = pos.z
            piece.position.x = Math.cos(angle) * x + Math.sin(angle) * z
            piece.position.z = -Math.sin(angle) * x + Math.cos(angle) * z
            piece.rotation.y += angle
            break
          }
          case 'F':
          case 'B': {
            const x = pos.x
            const y = pos.y
            piece.position.x = Math.cos(angle) * x - Math.sin(angle) * y
            piece.position.y = Math.sin(angle) * x + Math.cos(angle) * y
            piece.rotation.z += angle
            break
          }
        }
        
        piece.position.x = Math.round(piece.position.x / offset) * offset
        piece.position.y = Math.round(piece.position.y / offset) * offset
        piece.position.z = Math.round(piece.position.z / offset) * offset
      })

      return newState
    })
  }

  /**
   * Get animated rotation for pieces during a move
   */
  const getAnimatedRotation = (piece: CubePiece): Euler => {
    const anim = animationState.current
    
    if (!anim.isAnimating || !anim.currentMove) {
      return piece.rotation
    }

    const move = anim.currentMove
    
    const tolerance = 0.1 // Increased tolerance for floating point comparison
    let isAffected = false
    switch (move.face) {
      case 'R': isAffected = Math.abs(piece.position.x - offset) < tolerance; break
      case 'L': isAffected = Math.abs(piece.position.x + offset) < tolerance; break
      case 'U': isAffected = Math.abs(piece.position.y - offset) < tolerance; break
      case 'D': isAffected = Math.abs(piece.position.y + offset) < tolerance; break
      case 'F': isAffected = Math.abs(piece.position.z - offset) < tolerance; break
      case 'B': isAffected = Math.abs(piece.position.z + offset) < tolerance; break
    }

    if (!isAffected) return piece.rotation

    const easedProgress = easeInOutCubic(anim.moveProgress)
    const angle = (move.prime ? -Math.PI / 2 : Math.PI / 2) * easedProgress
    
    const animRotation = new Euler(
      piece.rotation.x,
      piece.rotation.y,
      piece.rotation.z
    )

    switch (move.face) {
      case 'R':
      case 'L':
        animRotation.x += angle
        break
      case 'U':
      case 'D':
        animRotation.y += angle
        break
      case 'F':
      case 'B':
        animRotation.z += angle
        break
    }

    return animRotation
  }

  /**
   * Animation loop - handles move execution and cube rotation
   */
  useFrame((_state, delta) => {
    if (!cubeGroupRef.current) return

    const anim = animationState.current
    anim.time += delta

    // Gentle auto-rotation of entire cube
    cubeGroupRef.current.rotation.y += delta * 0.08
    cubeGroupRef.current.rotation.x += delta * 0.04

    // Wait for initial pause
    if (anim.time < anim.pauseUntil) return

    // Handle move execution
    if (!anim.isAnimating) {
      // Queue new moves if needed
      if (anim.moveQueue.length === 0) {
        anim.moveQueue = generateSolvingMoves()
        console.log('New algorithm queued:', anim.moveQueue.length, 'moves')
      }

      // Start next move
      if (anim.moveQueue.length > 0) {
        anim.currentMove = anim.moveQueue.shift()!
        anim.isAnimating = true
        anim.moveProgress = 0
        console.log('Starting move:', anim.currentMove.face + (anim.currentMove.prime ? "'" : ''))
      }
    } else {
      // Animate current move
      anim.moveProgress += delta / anim.moveDuration
      
      // Force re-render to show animation
      triggerRender()
      
      // Log progress every 25%
      if (Math.floor(anim.moveProgress * 4) !== Math.floor((anim.moveProgress - delta / anim.moveDuration) * 4)) {
        console.log(`Progress: ${Math.floor(anim.moveProgress * 100)}%`)
      }

      if (anim.moveProgress >= 1) {
        // Move complete
        if (anim.currentMove) {
          applyMove(anim.currentMove)
          console.log('Move completed:', anim.currentMove.face + (anim.currentMove.prime ? "'" : ''))
        }
        
        anim.isAnimating = false
        anim.moveProgress = 0
        anim.currentMove = null
        
        // Small pause before next move
        anim.pauseUntil = anim.time + 0.2
      }
    }
  })

  // Get current animation state for rendering
  const currentAnim = animationState.current
  const isAnimating = currentAnim.isAnimating
  const currentMove = currentAnim.currentMove
  const moveProgress = currentAnim.moveProgress

  return (
    <group ref={cubeGroupRef}>
      {cubeState.map((piece) => {
        const animRotation = getAnimatedRotation(piece)
        return (
          <MiniCube
            key={piece.id}
            position={piece.position}
            rotation={{ x: animRotation.x, y: animRotation.y, z: animRotation.z }}
          />
        )
      })}
    </group>
  )
}
