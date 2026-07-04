"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Environment, Float, ScrollControls, useScroll } from "@react-three/drei";
import * as THREE from "three";

function DistortedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);
  const { mouse, viewport } = useThree();
  const scroll = useScroll();

  // Create a base color and emissive color matching the violet accent
  const baseColor = useMemo(() => new THREE.Color("#6d28d9"), []);
  const emissiveColor = useMemo(() => new THREE.Color("#4c1d95"), []);

  useFrame((state, delta) => {
    if (!meshRef.current || !materialRef.current) return;

    // Slow, smooth constant rotation
    meshRef.current.rotation.x += delta * 0.04;
    meshRef.current.rotation.y += delta * 0.06;

    // Smooth mouse parallax — higher lerp factor = slower/smoother follow
    const targetX = (mouse.x * viewport.width) / 14;
    const targetY = (mouse.y * viewport.height) / 14;
    const lerpFactor = 1 - Math.pow(0.04, delta);
    meshRef.current.position.x += (targetX - meshRef.current.position.x) * lerpFactor;
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * lerpFactor;

    // Pulsing distortion driven by time for organic breathing effect
    const t = state.clock.elapsedTime;
    const baseDistort = 0.35 + Math.sin(t * 0.4) * 0.08 + Math.sin(t * 0.7) * 0.04;

    // Scroll effect - scale down and move up as user scrolls past hero
    if (scroll) {
      const scrollOffset = scroll.offset;
      const scale = THREE.MathUtils.lerp(1.5, 0.5, scrollOffset);
      meshRef.current.scale.setScalar(scale);
      // Blend scroll distortion with base pulsing distort
      materialRef.current.distort = THREE.MathUtils.lerp(baseDistort, 0.75, scrollOffset);
    } else {
      materialRef.current.distort = baseDistort;
    }

    // Slowly shift emissive intensity for a glowing pulse
    materialRef.current.emissiveIntensity = 0.4 + Math.sin(t * 0.5) * 0.15;
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8} floatingRange={[-0.08, 0.08]}>
      <mesh ref={meshRef} scale={1.5}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial
          ref={materialRef}
          color={baseColor}
          emissive={emissiveColor}
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.8}
          distort={0.35}
          speed={1.2}
          wireframe={true}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-full opacity-60">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]} // limit dpr for performance
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} color="#a78bfa" />
        <directionalLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
        
        {/* ScrollControls allows the 3D scene to react to scroll progress */}
        <ScrollControls pages={1} damping={0.25}>
          <DistortedSphere />
        </ScrollControls>
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
