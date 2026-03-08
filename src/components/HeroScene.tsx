"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, MeshDistortMaterial } from "@react-three/drei";
import type { Mesh } from "three";

function AnimatedSphere() {
  const meshRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.15;
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <Icosahedron ref={meshRef} args={[1.5, 4]}>
      <MeshDistortMaterial
        color="#00ffaa"
        emissive="#006644"
        emissiveIntensity={0.4}
        wireframe
        distort={0.3}
        speed={2}
        roughness={0.2}
      />
    </Icosahedron>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 opacity-60">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ffaa" />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#ff00ff" />
        <AnimatedSphere />
      </Canvas>
    </div>
  );
}
