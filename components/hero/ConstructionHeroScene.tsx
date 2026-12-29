
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Building({
  position,
  width,
  depth,
  height,
  floors,
}: {
  position: [number, number, number];
  width: number;
  depth: number;
  height: number;
  floors: number;
}) {
  return (
    <group position={position}>
      {/* Main building structure */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial
          color="#87909a"
          metalness={0.72}
          roughness={0.3}
        />
      </mesh>

      {/* Floor separation */}
      {Array.from({ length: floors }).map((_, i) => (
        <mesh
          key={i}
          position={[0, ((i + 1) * height) / (floors + 1), depth / 2 + 0.008]}
        >
          <boxGeometry args={[width * 0.94, 0.035, 0.025]} />
          <meshStandardMaterial
            color="#a9b1ba"
            metalness={0.7}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Burgundy architectural accents */}
      <mesh position={[width / 2 + 0.015, height / 2, 0]}>
        <boxGeometry args={[0.035, height, depth + 0.03]} />
        <meshStandardMaterial
          color="#8A1538"
          metalness={0.45}
          roughness={0.3}
        />
      </mesh>

      {/* Rooftop */}
      <mesh position={[0, height + 0.06, 0]}>
        <boxGeometry args={[width + 0.12, 0.12, depth + 0.12]} />
        <meshStandardMaterial color="#c2c7cc" metalness={0.6} />
      </mesh>
    </group>
  );
}

function TowerCrane({
  position,
  rotation = 0,
}: {
  position: [number, number, number];
  rotation?: number;
}) {
  const arm = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (arm.current) {
      arm.current.rotation.y =
        rotation + Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
    }
  });

  return (
    <group position={position}>
      {/* Tower mast */}
      <mesh position={[0, 2, 0]} castShadow>
        <boxGeometry args={[0.09, 4, 0.09]} />
        <meshStandardMaterial
          color="#8A1538"
          metalness={0.65}
          roughness={0.3}
        />
      </mesh>

      {/* Mast cross braces */}
      {Array.from({ length: 7 }).map((_, i) => (
        <group key={i} position={[0, 0.45 + i * 0.5, 0]}>
          <mesh rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.65, 0.025, 0.025]} />
            <meshStandardMaterial color="#c2c7cc" metalness={0.7} />
          </mesh>
          <mesh rotation={[0, 0, -Math.PI / 4]}>
            <boxGeometry args={[0.65, 0.025, 0.025]} />
            <meshStandardMaterial color="#c2c7cc" metalness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Rotating crane arm */}
      <group ref={arm} position={[0, 4.05, 0]}>
        <mesh position={[1.1, 0, 0]} castShadow>
          <boxGeometry args={[2.8, 0.1, 0.12]} />
          <meshStandardMaterial color="#b8c0c9" metalness={0.75} />
        </mesh>

        <mesh position={[-0.8, -0.08, 0]}>
          <boxGeometry args={[0.7, 0.38, 0.3]} />
          <meshStandardMaterial color="#8A1538" metalness={0.45} />
        </mesh>

        {/* Cable */}
        <mesh position={[2.1, -0.7, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 1.25, 8]} />
          <meshStandardMaterial color="#d0d4d8" metalness={0.7} />
        </mesh>

        {/* Suspended load */}
        <mesh position={[2.1, -1.38, 0]} castShadow>
          <boxGeometry args={[0.36, 0.35, 0.36]} />
          <meshStandardMaterial color="#8A1538" metalness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function ConstructionSite() {
  const scene = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!scene.current) return;

    const targetY = state.pointer.x * 0.13;
    const targetX = -state.pointer.y * 0.07;

    scene.current.rotation.y = THREE.MathUtils.lerp(
      scene.current.rotation.y,
      targetY,
      0.035
    );

    scene.current.rotation.x = THREE.MathUtils.lerp(
      scene.current.rotation.x,
      targetX,
      0.035
    );
  });

  return (
    <group ref={scene}>
      {/* Main floating platform */}
      <mesh position={[0, -0.12, 0]} receiveShadow>
        <boxGeometry args={[8.5, 0.25, 5.2]} />
        <meshStandardMaterial
          color="#323941"
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>

      {/* Platform top */}
      <mesh position={[0, 0.015, 0]}>
        <boxGeometry args={[8.35, 0.04, 5.05]} />
        <meshStandardMaterial
          color="#535c66"
          metalness={0.55}
          roughness={0.5}
        />
      </mesh>

      {/* Construction buildings */}
      <Building
        position={[-2.1, 0.04, -0.4]}
        width={1.35}
        depth={1.3}
        height={2.7}
        floors={8}
      />

      <Building
        position={[0.1, 0.04, -0.4]}
        width={1.4}
        depth={1.4}
        height={4.15}
        floors={12}
      />

      <Building
        position={[2.2, 0.04, 0.4]}
        width={1.25}
        depth={1.3}
        height={2.15}
        floors={7}
      />

      {/* Incomplete steel structure */}
      <group position={[-3.2, 0.05, 1.35]}>
        {Array.from({ length: 4 }).map((_, i) => (
          <mesh key={i} position={[0, 0.55 + i * 0.4, 0]}>
            <boxGeometry args={[0.85, 0.055, 0.055]} />
            <meshStandardMaterial color="#aeb7c1" metalness={0.8} />
          </mesh>
        ))}
        {[-0.4, 0.4].map((x) => (
          <mesh key={x} position={[x, 1.15, 0]}>
            <boxGeometry args={[0.055, 2.3, 0.055]} />
            <meshStandardMaterial color="#8A1538" metalness={0.65} />
          </mesh>
        ))}
      </group>

      {/* Tower cranes */}
      <TowerCrane position={[-2.1, 0.05, -1.25]} />
      <TowerCrane position={[1.9, 0.05, -1.15]} rotation={0.6} />

      {/* Industrial ground markings */}
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh key={i} position={[-3 + i, 0.042, 2.25]}>
          <boxGeometry args={[0.48, 0.008, 0.035]} />
          <meshStandardMaterial
            color="#bfc5cc"
            emissive="#8A1538"
            emissiveIntensity={0.15}
          />
        </mesh>
      ))}

      {/* Accent light */}
      <pointLight position={[0, 3, 2]} color="#8A1538" intensity={3} distance={8} />
    </group>
  );
}

export default function ConstructionHeroScene() {
  return (
    <Canvas
      camera={{ position: [9, 7, 10], fov: 35 }}
      dpr={[1, 1.5]}
      shadows
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
    >
      <ambientLight intensity={1.4} />

      <directionalLight
        position={[6, 10, 7]}
        intensity={2.3}
        castShadow
      />

      <directionalLight
        position={[-6, 4, -5]}
        color="#8A1538"
        intensity={2}
      />

      <Float
        speed={1}
        rotationIntensity={0.035}
        floatIntensity={0.13}
      >
        <ConstructionSite />
      </Float>

      <ContactShadows
        position={[0, -0.25, 0]}
        opacity={0.35}
        blur={2.5}
        scale={12}
      />
    </Canvas>
  );
}
