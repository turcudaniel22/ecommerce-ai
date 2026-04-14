import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, Float, Text } from "@react-three/drei";
import * as THREE from "three";

export function BottleBody() {
  return (
    <group>
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.45, 3.55, 0.62]} />
        <meshPhysicalMaterial color="#D6A14A" roughness={0.28} />
      </mesh>

      <mesh position={[0, 0.05, 0.33]} castShadow>
        <boxGeometry args={[2.15, 3.18, 0.02]} />
        <meshPhysicalMaterial
          color="#F5E7D0"
          metalness={0.82}
          roughness={0.35}
          clearcoat={1}
          clearcoatRoughness={0.18}
        />
      </mesh>

      <mesh position={[-1.17, 0.05, 0]} castShadow>
        <boxGeometry args={[0.12, 3.68, 0.68]} />
        <meshPhysicalMaterial color="#D6A14A" roughness={0.18} />
      </mesh>
      <mesh position={[1.17, 0.05, 0]} castShadow>
        <boxGeometry args={[0.12, 3.68, 0.68]} />
        <meshPhysicalMaterial color="#D6A14A" roughness={0.18} />
      </mesh>

      <mesh position={[0, 1.88, 0]} castShadow>
        <boxGeometry args={[2.28, 0.24, 0.62]} />
        <meshPhysicalMaterial color="#D6A14A" roughness={0.18} />
      </mesh>

      <Text
        position={[0, -0.25, 0.35]}
        fontSize={0.26}
        color="#1A120F"
        anchorX="center"
        anchorY="middle"
      >
        ARTISCENTIA
      </Text>
    </group>
  );
}

export function Nozzle({ x = 0 }) {
  return (
    <group position={[x, 2.18, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.26, 0.3, 0.2, 48]} />
        <meshPhysicalMaterial color="#D6A14A" roughness={0.16} />
      </mesh>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.34, 48]} />
        <meshPhysicalMaterial color="#D6A14A" roughness={0.14} />
      </mesh>
      <mesh position={[0.07, 0.28, 0.12]} castShadow>
        <cylinderGeometry args={[0.028, 0.028, 0.02, 24]} />
        <meshStandardMaterial color="#4A2A22" metalness={0.25} roughness={0.65} />
      </mesh>
    </group>
  );
}

export function Cap({ side = "left" }) {
  const isLeft = side === "left";
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const base = isLeft ? 0.88 : -0.88;
    const swing = Math.sin(t * 1.2) * 0.04;
    if (group.current) {
      group.current.rotation.z = base + swing;
    }
  });

  return (
    <group ref={group} position={[isLeft ? -1.05 : 1.05, 2.08, 0]}>
      <mesh position={[isLeft ? -0.18 : 0.18, 0, 0]} castShadow>
        <boxGeometry args={[0.12, 0.44, 0.2]} />
        <meshPhysicalMaterial color="#D6A14A" roughness={0.2} />
      </mesh>

      <mesh position={[isLeft ? -0.55 : 0.55, 0.62, 0]} castShadow>
        <boxGeometry args={[1.02, 1.52, 0.48]} />
        <meshPhysicalMaterial color="#D6A14A" roughness={0.23} />
      </mesh>
    </group>
  );
}

export function MistParticles() {
  const points = useRef<THREE.Points>(null);
  const particles = useMemo(() => {
    const count = 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.35 + Math.random() * 1.6;
      arr[i3] = Math.cos(angle) * radius * 0.55;
      arr[i3 + 1] = 2.5 + Math.random() * 1.6;
      arr[i3 + 2] = Math.sin(angle) * radius * 0.25;
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (points.current) {
      points.current.rotation.y = t * 0.08;
      if (points.current.material instanceof THREE.PointsMaterial) {
        points.current.material.opacity = 0.18 + (Math.sin(t * 1.6) + 1) * 0.06;
      }
    }
  });

  return (
    <points ref={points} position={[0, 0, 0.35]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#FFB866"
        size={0.045}
        transparent
        opacity={0.22}
        depthWrite={false}
      />
    </points>
  );
}

export function MarbleTable() {
  return (
    <group position={[0, -1.8, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 18]} />
        <meshStandardMaterial color="#4A2A22" roughness={0.5} metalness={0.08} />
      </mesh>
      <mesh position={[0, -0.28, -3.8]} receiveShadow>
        <boxGeometry args={[18, 0.56, 10]} />
        <meshStandardMaterial color="#1A120F" roughness={0.8} />
      </mesh>
    </group>
  );
}

export function BackdropGlow() {
  return (
    <mesh position={[0, 1.9, -2.8]}>
      <planeGeometry args={[8, 6]} />
      <meshBasicMaterial color="#FFB866" transparent opacity={0.12} />
    </mesh>
  );
}

export function BottleModel() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      group.current.position.y = Math.sin(t * 1.1) * 0.04;
      group.current.rotation.y = Math.sin(t * 0.5) * 0.22;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.1}>
      <group ref={group}>
        <BottleBody />
        <Nozzle x={-0.38} />
        <Nozzle x={0.38} />
        <Cap side="left" />
        <Cap side="right" />
        <MistParticles />
      </group>
    </Float>
  );
}
