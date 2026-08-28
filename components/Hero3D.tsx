"use client"

import { Suspense, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Sparkles, MeshDistortMaterial } from "@react-three/drei"
import type * as THREE from "three"

function RotatingKnot() {
  const coreRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.1
      coreRef.current.rotation.y += delta * 0.14
    }
    if (wireRef.current) {
      wireRef.current.rotation.x -= delta * 0.06
      wireRef.current.rotation.y -= delta * 0.1
    }
  })

  return (
    <group>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.95, 1]} />
        <MeshDistortMaterial
          color="#DEA035"
          roughness={0.3}
          metalness={0.65}
          distort={0.2}
          speed={1.1}
          transparent
          opacity={0.7}
        />
      </mesh>
      <mesh ref={wireRef} scale={1.28}>
        <icosahedronGeometry args={[0.95, 0]} />
        <meshBasicMaterial color="#F5E3B8" wireframe transparent opacity={0.16} />
      </mesh>
    </group>
  )
}

export default function Hero3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 35 }}
      gl={{ alpha: true, antialias: true }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 4, 4]} intensity={1.3} color="#DEA035" />
      <pointLight position={[-4, -2, -3]} intensity={0.5} color="#8A6A2F" />
      <Suspense fallback={null}>
        <Float speed={1.3} rotationIntensity={0.5} floatIntensity={0.6}>
          <RotatingKnot />
        </Float>
        <Sparkles count={25} scale={3.2} size={1.8} speed={0.25} color="#DEA035" opacity={0.45} />
      </Suspense>
    </Canvas>
  )
}
