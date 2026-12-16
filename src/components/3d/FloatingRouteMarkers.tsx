"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface MarkerStop {
  id: string;
  label: string;
  sublabel: string;
  position: [number, number, number];
  accent: string;
}

export const heroRouteMarkers: MarkerStop[] = [
  {
    id: "ahmedabad",
    label: "Ahmedabad",
    sublabel: "Start · 3 open seats",
    position: [-2.45, 0.72, -1.4],
    accent: "#236BFE",
  },
  {
    id: "dholera",
    label: "Dholera",
    sublabel: "Stop 2 · Intermediate pickup",
    position: [-0.82, 0.8, -1.15],
    accent: "#72C8FF",
  },
  {
    id: "sihor",
    label: "Sihor",
    sublabel: "Stop 3 · Seat handoff",
    position: [0.85, 0.8, -1.1],
    accent: "#16A36A",
  },
  {
    id: "bhavnagar",
    label: "Bhavnagar",
    sublabel: "Destination · Segment complete",
    position: [2.45, 0.72, -1.4],
    accent: "#72C8FF",
  },
];

interface FloatingRouteMarkersProps {
  activeMarkerId: string | null;
  onHoverMarker: (id: string | null) => void;
  particleCount: number;
  reducedMotion: boolean;
}

export function FloatingRouteMarkers({
  activeMarkerId,
  onHoverMarker,
  particleCount,
  reducedMotion,
}: FloatingRouteMarkersProps) {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        heroRouteMarkers.map((m) => new THREE.Vector3(...m.position))
      ),
    []
  );

  const tubeGeometry = useMemo(
    () => new THREE.TubeGeometry(curve, 64, 0.025, 8, false),
    [curve]
  );

  const particleOffsets = useMemo(
    () =>
      Array.from({ length: particleCount }, (_, i) => i / particleCount),
    [particleCount]
  );

  useFrame((state) => {
    if (!instancedRef.current) return;
    const elapsed = reducedMotion ? 0.25 : state.clock.elapsedTime * 0.12;

    for (let i = 0; i < particleCount; i++) {
      const t = (particleOffsets[i] + elapsed) % 1;
      const point = curve.getPointAt(t);
      dummy.position.copy(point);
      const scale = activeMarkerId ? 1.15 : 0.9;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      instancedRef.current.setMatrixAt(i, dummy.matrix);
    }
    instancedRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {/* Glowing spline connecting the four stops */}
      <mesh geometry={tubeGeometry}>
        <meshStandardMaterial
          color="#236BFE"
          emissive="#236BFE"
          emissiveIntensity={1.1}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Instanced route particles gliding along the shared road */}
      <instancedMesh
        ref={instancedRef}
        args={[undefined, undefined, particleCount]}
      >
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshStandardMaterial
          color="#72C8FF"
          emissive="#72C8FF"
          emissiveIntensity={2}
        />
      </instancedMesh>

      {/* Interactive 3D route stop pins */}
      {heroRouteMarkers.map((marker) => {
        const isHovered = activeMarkerId === marker.id;
        return (
          <group
            key={marker.id}
            position={marker.position}
            onPointerOver={(e) => {
              e.stopPropagation();
              onHoverMarker(marker.id);
            }}
            onPointerOut={() => onHoverMarker(null)}
          >
            {/* Vertical tether to ground */}
            <mesh position={[0, -marker.position[1] / 2, 0]}>
              <cylinderGeometry args={[0.014, 0.014, marker.position[1], 8]} />
              <meshStandardMaterial
                color={marker.accent}
                transparent
                opacity={isHovered ? 0.9 : 0.55}
              />
            </mesh>

            {/* Ground ring */}
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, -marker.position[1] + 0.02, 0]}
              scale={isHovered ? 1.45 : 1}
            >
              <ringGeometry args={[0.12, 0.17, 24]} />
              <meshStandardMaterial
                color={marker.accent}
                emissive={marker.accent}
                emissiveIntensity={isHovered ? 1.8 : 0.7}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Elevated marker sphere */}
            <mesh scale={isHovered ? 1.4 : 1}>
              <sphereGeometry args={[0.12, 20, 20]} />
              <meshStandardMaterial
                color={marker.accent}
                emissive={marker.accent}
                emissiveIntensity={isHovered ? 2.4 : 1.2}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
