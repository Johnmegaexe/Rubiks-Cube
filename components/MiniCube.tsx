import { useRef } from 'react'
import { Mesh, Vector3 } from 'three'
import { RoundedBox } from '@react-three/drei'
import { getGradientColor } from '@/utils/colors'

interface MiniCubeProps {
  position: Vector3
  rotation: { x: number; y: number; z: number }
}

/**
 * Individual Mini-Cube Component
 * Represents one of the 27 cubes that make up the Rubik's Cube
 * Features:
 * - Soft rounded edges (beveled)
 * - Gradient-like coloring based on position
 * - Smooth metallic/glossy material
 */
export default function MiniCube({ position, rotation }: MiniCubeProps) {
  const meshRef = useRef<Mesh>(null)
  
  // Get a unique gradient color based on cube position
  const color = getGradientColor(position)

  return (
    <group position={position} rotation={[rotation.x, rotation.y, rotation.z]}>
      <RoundedBox
        ref={meshRef}
        args={[0.95, 0.95, 0.95]} // Slightly smaller than 1 to create gaps
        radius={0.08} // Rounded corner radius - adjust for more/less bevel
        smoothness={4} // Higher = smoother curves
        castShadow
        receiveShadow
      >
        {/* 
          Material setup for soft, premium look
          - MeshStandardMaterial for realistic lighting
          - Metalness and roughness for silky appearance
          - Emissive for subtle glow
        */}
        <meshStandardMaterial
          color={color}
          metalness={0.3} // Slight metallic sheen
          roughness={0.4} // Smooth but not mirror-like
          emissive={color}
          emissiveIntensity={0.1} // Subtle inner glow
        />
      </RoundedBox>
    </group>
  )
}
