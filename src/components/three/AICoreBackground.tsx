"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Energy Core — central glowing sphere with internal neural flow    */
/* ------------------------------------------------------------------ */
function EnergyCore({
  scrollIntensity,
  reducedMotion,
}: {
  scrollIntensity: number;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  // Internal neural node positions (for "energy flowing between nodes")
  const nodes = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    const count = 14;
    for (let i = 0; i < count; i++) {
      const r = 0.55 + Math.random() * 0.15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        )
      );
    }
    return arr;
  }, []);

  // Pre-build a line-segments geometry connecting random node pairs
  const neuralGeometry = useMemo(() => {
    const positions: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (Math.random() > 0.65) {
          positions.push(...nodes[i].toArray(), ...nodes[j].toArray());
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [nodes]);

  const nodeGeo = useMemo(() => {
    const positions = new Float32Array(nodes.flatMap((n) => n.toArray()));
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [nodes]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const speedFactor = reducedMotion ? 0.25 : 1;
    const pulse = 1 + Math.sin(t * 0.6) * 0.04 * (1 + scrollIntensity * 0.6);

    if (groupRef.current) {
      // Slow self-rotation — like the Sun rotating in place
      groupRef.current.rotation.y = t * 0.08 * speedFactor;
      groupRef.current.rotation.x = Math.sin(t * 0.04) * 0.05;
    }
    if (coreRef.current) {
      const s = pulse;
      coreRef.current.scale.setScalar(s);
      const mat = coreRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.4 + scrollIntensity * 1.2 + Math.sin(t * 0.6) * 0.15;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.18 * speedFactor;
      innerRef.current.rotation.z = t * 0.05 * speedFactor;
    }
    if (haloRef.current) {
      const mat = haloRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.18 + scrollIntensity * 0.18 + Math.sin(t * 0.5) * 0.03;
      haloRef.current.scale.setScalar(1.4 + scrollIntensity * 0.15);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer halo */}
      <mesh ref={haloRef} scale={1.4}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color={new THREE.Color("#4aa8ff")}
          transparent
          opacity={0.18}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Core sphere */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.7, 64, 64]} />
        <meshStandardMaterial
          color="#0a1430"
          emissive={new THREE.Color("#3b82f6")}
          emissiveIntensity={1.4}
          roughness={0.35}
          metalness={0.6}
        />
      </mesh>

      {/* Inner neural shell */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshBasicMaterial
          color={new THREE.Color("#22d3ee")}
          wireframe
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Neural network — nodes */}
      <points geometry={nodeGeo}>
        <pointsMaterial
          color={new THREE.Color("#7dd3fc")}
          size={0.06}
          sizeAttenuation
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Neural network — connecting lines */}
      <lineSegments geometry={neuralGeometry}>
        <lineBasicMaterial
          color={new THREE.Color("#4aa8ff")}
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Metallic Ring System                                              */
/* ------------------------------------------------------------------ */
function Ring({
  radius,
  speed,
  tilt,
  color,
  thickness = 0.012,
  segment = 64,
}: {
  radius: number;
  speed: number;
  tilt: number;
  color: string;
  thickness?: number;
  segment?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.z = t * speed;
    }
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <torusGeometry args={[radius, thickness, 16, segment]} />
      <meshStandardMaterial
        color={color}
        emissive={new THREE.Color(color)}
        emissiveIntensity={0.6}
        metalness={0.95}
        roughness={0.25}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Floating particles & sparks                                       */
/* ------------------------------------------------------------------ */
function Particles({
  count = 220,
  reducedMotion,
}: {
  count?: number;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.45;
      positions[i * 3 + 2] = r * Math.cos(phi);
      scales[i] = Math.random();
    }
    return { positions, scales };
  }, [count]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.015;
      const mat = pointsRef.current.material as THREE.PointsMaterial;
      mat.size = reducedMotion ? 0.025 : 0.04 + Math.sin(t * 0.3) * 0.005;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial
        color={new THREE.Color("#7dd3fc")}
        size={0.04}
        sizeAttenuation
        transparent
        opacity={0.55}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/*  Subtle camera orbit — never move the AI Core, only the camera     */
/* ------------------------------------------------------------------ */
function CinematicCamera({
  scrollIntensity,
  reducedMotion,
}: {
  scrollIntensity: number;
  reducedMotion: boolean;
}) {
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Maximum orbit: 2-5 degrees
    const maxOrbit = reducedMotion ? 0.5 : 2.5;
    const orbit = (Math.sin(t * 0.12) * maxOrbit * Math.PI) / 180;
    const radius = 8 - scrollIntensity * 0.6;
    const cam = state.camera;
    // Mutating the THREE.Camera's internal position vector is the standard
    // pattern in React Three Fiber — these are mutable Three.js objects,
    // not React state. useFrame runs in the animation loop, never during render.
    cam.position.set(
      Math.sin(orbit) * radius,
      Math.sin(t * 0.08) * 0.2 + scrollIntensity * 0.4,
      Math.cos(orbit) * radius
    );
    cam.lookAt(0, 0, 0);
  });
  return null;
}

/* ------------------------------------------------------------------ */
/*  Full-scene wrapper                                                */
/* ------------------------------------------------------------------ */
function AICoreScene({
  scrollIntensity,
  reducedMotion,
}: {
  scrollIntensity: number;
  reducedMotion: boolean;
}) {
  return (
    <>
      <ambientLight intensity={0.18} />
      <pointLight position={[0, 0, 0]} intensity={6} color="#4aa8ff" distance={10} />
      <pointLight position={[4, 2, 4]} intensity={0.6} color="#22d3ee" />
      <pointLight position={[-4, -2, -4]} intensity={0.4} color="#8b5cf6" />

      <EnergyCore scrollIntensity={scrollIntensity} reducedMotion={reducedMotion} />

      {/* Two independent metallic rings + thin holographic ring */}
      <Ring radius={1.6} speed={0.12} tilt={0.08} color="#4aa8ff" thickness={0.014} />
      <Ring radius={1.9} speed={-0.09} tilt={-0.18} color="#22d3ee" thickness={0.011} />
      <Ring radius={2.15} speed={0.22} tilt={0.32} color="#8b5cf6" thickness={0.005} />

      <Particles count={reducedMotion ? 80 : 220} reducedMotion={reducedMotion} />

      <CinematicCamera scrollIntensity={scrollIntensity} reducedMotion={reducedMotion} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Public component — fixed full-viewport canvas behind everything  */
/* ------------------------------------------------------------------ */
export default function AICoreBackground({
  scrollIntensity = 0,
  reducedMotion = false,
}: {
  scrollIntensity?: number;
  reducedMotion?: boolean;
}) {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.8]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <AICoreScene scrollIntensity={scrollIntensity} reducedMotion={reducedMotion} />
      </Canvas>

      {/* Vignette + depth-of-field-like blur behind text overlays */}
      <div className="absolute inset-0 bg-vignette pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, transparent 0%, transparent 30%, rgba(4,6,10,0.55) 70%, rgba(4,6,10,0.92) 100%)",
        }}
      />
    </div>
  );
}
