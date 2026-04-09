import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, MeshDistortMaterial, ContactShadows } from '@react-three/drei'

function LiquidEssence() {
  return (
    <Float speed={2.5} rotationIntensity={1.5} floatIntensity={2.5}>
      <mesh>
        <sphereGeometry args={[1.3, 128, 128]} />
        <MeshDistortMaterial
          color="#f5e6d3"
          envMapIntensity={1.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.6}
          roughness={0.2}
          distort={0.3}
          speed={1.5}
        />
      </mesh>
    </Float>
  )
}

export default function Luxury3DViewer() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '600px', background: '#eae8e3', overflow: 'hidden', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10, fontFamily: 'Cinzel, serif', color: '#888', letterSpacing: '2px', fontSize: '12px' }}>
        Interactive Essence
      </div>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <LiquidEssence />
        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
