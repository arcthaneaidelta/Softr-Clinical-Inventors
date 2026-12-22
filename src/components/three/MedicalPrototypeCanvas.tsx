import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface PrototypeSceneProps {
  exploded?: boolean;
  interactive?: boolean;
  pointerOffset?: { x: number; y: number };
}

/**
 * Precision-engineered modular airway & surgical alignment device prototype.
 * Muted brushed titanium, matte porcelain ceramic, and deep graphite finishes.
 * Zero neon or sci-fi glow.
 */
const ModularMedicalInstrument: React.FC<PrototypeSceneProps> = ({
  exploded = true,
  interactive = false,
  pointerOffset = { x: 0, y: 0 },
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const upperCradleRef = useRef<THREE.Group>(null);
  const collarRingRef = useRef<THREE.Mesh>(null);
  const lowerRailRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (rootRef.current) {
      if (!interactive) {
        rootRef.current.rotation.y += delta * 0.24;
        const targetX = 0.22 + pointerOffset.y * 0.22;
        const targetZ = -0.14 - pointerOffset.x * 0.16;
        rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.05);
        rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, targetZ, 0.05);
      } else {
        rootRef.current.rotation.y += delta * 0.12;
      }
      rootRef.current.position.y = Math.sin(t * 0.9) * 0.06;
    }

    const offsetFactor = exploded ? 1 : 0.15;
    if (upperCradleRef.current) {
      const targetY = 0.56 * offsetFactor + Math.sin(t * 0.9) * 0.02;
      upperCradleRef.current.position.y = THREE.MathUtils.lerp(
        upperCradleRef.current.position.y,
        targetY,
        0.06
      );
    }
    if (collarRingRef.current) {
      const targetY = 0.18 * offsetFactor;
      collarRingRef.current.position.y = THREE.MathUtils.lerp(
        collarRingRef.current.position.y,
        targetY,
        0.06
      );
    }
    if (lowerRailRef.current) {
      const targetY = -0.52 * offsetFactor;
      lowerRailRef.current.position.y = THREE.MathUtils.lerp(
        lowerRailRef.current.position.y,
        targetY,
        0.06
      );
    }
  });

  return (
    <group ref={rootRef} rotation={[0.22, -0.5, -0.14]} scale={1.08}>
      {/* Central Precision Titanium Core Cylinder */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.48, 0.92, 48]} />
        <meshStandardMaterial color="#8E9BA1" metalness={0.78} roughness={0.28} />
      </mesh>

      {/* Recessed Deep Graphite Micro-Ratchet Band */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.455, 0.455, 0.24, 36]} />
        <meshStandardMaterial color="#27333A" metalness={0.35} roughness={0.45} />
      </mesh>

      {/* Terracotta-Bronze Calibration Indexing Pin */}
      <mesh position={[0.46, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 0.18, 24]} />
        <meshStandardMaterial color="#B77D69" metalness={0.55} roughness={0.32} />
      </mesh>

      {/* Precision Alignment Rods (Exploded Vertical Axis Guides) */}
      {[-0.3, 0.3].map((xPos, i) => (
        <mesh key={i} position={[xPos, 0.1, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 1.9, 16]} />
          <meshStandardMaterial color="#B5C0C4" metalness={0.85} roughness={0.2} />
        </mesh>
      ))}

      {/* Floating Mineral-Blue Anodized Locking Collar */}
      <mesh ref={collarRingRef} position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.64, 0.065, 24, 64]} />
        <meshStandardMaterial color="#617B86" metalness={0.62} roughness={0.3} />
      </mesh>

      {/* Exploded Upper Matte Ceramic Ergonomic Cradle */}
      <group ref={upperCradleRef} position={[0, 0.56, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.68, 0.56, 0.26, 48]} />
          <meshStandardMaterial color="#EFECE6" metalness={0.08} roughness={0.38} />
        </mesh>
        {/* Contoured Ceramic Arch Arms */}
        <mesh position={[-0.48, 0.2, 0]} rotation={[0, 0, 0.28]} castShadow>
          <boxGeometry args={[0.14, 0.42, 0.48]} />
          <meshStandardMaterial color="#F4F2ED" metalness={0.06} roughness={0.34} />
        </mesh>
        <mesh position={[0.48, 0.2, 0]} rotation={[0, 0, -0.28]} castShadow>
          <boxGeometry args={[0.14, 0.42, 0.48]} />
          <meshStandardMaterial color="#F4F2ED" metalness={0.06} roughness={0.34} />
        </mesh>
        {/* Inner Graphite Cushion Bridge */}
        <mesh position={[0, 0.16, 0]}>
          <boxGeometry args={[0.72, 0.08, 0.36]} />
          <meshStandardMaterial color="#39454B" metalness={0.18} roughness={0.58} />
        </mesh>
      </group>

      {/* Exploded Lower Radiolucent Rail Sub-Frame */}
      <group ref={lowerRailRef} position={[0, -0.52, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.55, 0.12, 0.72]} />
          <meshStandardMaterial color="#27333A" metalness={0.42} roughness={0.42} />
        </mesh>
        {/* Brushed Steel Rail Clamps */}
        <mesh position={[-0.64, -0.1, 0]}>
          <boxGeometry args={[0.18, 0.16, 0.78]} />
          <meshStandardMaterial color="#9CA9AF" metalness={0.8} roughness={0.26} />
        </mesh>
        <mesh position={[0.64, -0.1, 0]}>
          <boxGeometry args={[0.18, 0.16, 0.78]} />
          <meshStandardMaterial color="#9CA9AF" metalness={0.8} roughness={0.26} />
        </mesh>
        {/* Indexing Scale Strip */}
        <mesh position={[0, 0.065, 0.31]}>
          <boxGeometry args={[0.92, 0.015, 0.05]} />
          <meshStandardMaterial color="#B77D69" metalness={0.5} roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
};

interface MedicalPrototypeCanvasProps {
  mode?: 'hero' | 'cad-viewer';
  exploded?: boolean;
  resetSignal?: number;
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export const MedicalPrototypeCanvas: React.FC<MedicalPrototypeCanvasProps> = ({
  mode = 'hero',
  exploded = true,
  resetSignal = 0,
}) => {
  const [webglReady, setWebglReady] = useState(true);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    setWebglReady(hasWebGLSupport());
  }, []);

  useEffect(() => {
    if (controlsRef.current && resetSignal > 0) {
      controlsRef.current.reset();
    }
  }, [resetSignal]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mode !== 'hero') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  if (!webglReady) {
    return (
      <div className="relative w-full h-full flex items-center justify-center rounded-[12px] border border-[#F4F2ED]/15 bg-[#27333A]/50 p-6">
        <img
          src="/images/editorial-engineering-bench.jpg"
          alt="Precision medical device prototype assembly"
          className="w-full h-full object-cover rounded-[8px] opacity-85"
        />
      </div>
    );
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative w-full h-full select-none"
    >
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: mode === 'cad-viewer' ? [2.8, 1.9, 3.2] : [2.4, 1.45, 3.15], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={mode === 'cad-viewer' ? 0.72 : 0.62} />
        <directionalLight
          position={[4.5, 6, 4]}
          intensity={1.55}
          color="#FFFBF5"
          castShadow
          shadow-mapSize-width={512}
          shadow-mapSize-height={512}
        />
        <directionalLight position={[-4, 2, -3]} intensity={0.75} color="#C7D7DC" />
        <pointLight position={[0, -3, 2]} intensity={0.45} color="#E6E0D6" />

        <Suspense fallback={null}>
          <ModularMedicalInstrument
            exploded={exploded}
            interactive={mode === 'cad-viewer'}
            pointerOffset={pointer}
          />
          <ContactShadows
            position={[0, -1.25, 0]}
            opacity={mode === 'cad-viewer' ? 0.35 : 0.25}
            scale={6}
            blur={2.4}
            far={3.5}
          />
        </Suspense>

        {mode === 'cad-viewer' && (
          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            minDistance={2.2}
            maxDistance={6.5}
            enableDamping
            dampingFactor={0.07}
          />
        )}
      </Canvas>
    </div>
  );
};
