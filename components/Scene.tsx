import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import RubiksCube from './RubiksCube'

/**
 * Main 3D Scene Component
 * Sets up the Three.js canvas with camera, lighting, and the Rubik's Cube
 */
export default function Scene() {
  return (
    <Canvas
      camera={{
        position: [5, 5, 5],
        fov: 50,
      }}
      gl={{
        antialias: true,
        alpha: true,
      }}
    >
      {/* Ambient light for overall soft illumination */}
      <ambientLight intensity={0.6} />
      
      {/* Main directional light from top-right */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.8}
        castShadow
      />
      
      {/* Fill light from the left for softer shadows */}
      <directionalLight
        position={[-5, 5, 5]}
        intensity={0.3}
      />
      
      {/* Subtle point light for depth */}
      <pointLight position={[0, 0, 10]} intensity={0.2} />

      {/* The animated Rubik's Cube */}
      <RubiksCube />

      {/* Optional: Allow manual camera control (disable if you want pure auto-rotation) */}
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={4}
        maxDistance={12}
        autoRotate={false}
      />
    </Canvas>
  )
}
