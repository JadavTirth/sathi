"use client";

import { useEffect, useMemo, useRef } from "react";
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
    position: [-2.65, 1.38, -1.35],
    accent: "#236BFE",
  },
  {
    id: "dholera",
    label: "Dholera",
    sublabel: "Stop 2 · Intermediate pickup",
    position: [-0.9, 1.72, -1.25],
    accent: "#72C8FF",
  },
  {
    id: "sihor",
    label: "Sihor",
    sublabel: "Stop 3 · Seat handoff",
    position: [0.92, 1.72, -1.25],
    accent: "#16A36A",
  },
  {
    id: "bhavnagar",
    label: "Bhavnagar",
    sublabel: "Destination · Segment complete",
    position: [2.65, 1.38, -1.35],
    accent: "#72C8FF",
  },
];

interface FloatingRouteMarkersProps {
  activeMarkerId: string | null;
  onHoverMarker: (id: string | null) => void;
  onSelectMarker: (id: string) => void;
  particleCount: number;
  reducedMotion: boolean;
}

export function FloatingRouteMarkers({
  activeMarkerId,
  onHoverMarker,
  onSelectMarker,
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
    () => new THREE.TubeGeometry(curve, 64, 0.028, 8, false),
    [curve]
  );

  const particleOffsets = useMemo(
    () => Array.from({ length: particleCount }, (_, i) => i / particleCount),
    [particleCount]
  );

  useEffect(() => {
    if (!instancedRef.current) return;
    for (let i = 0; i < particleCount; i++) {
      const t = particleOffsets[i];
      const point = curve.getPointAt(t);
      dummy.position.copy(point);
      dummy.scale.setScalar(activeMarkerId ? 1.15 : 0.9);
      dummy.updateMatrix();
      instancedRef.current.setMatrixAt(i, dummy.matrix);
    }
    instancedRef.current.instanceMatrix.needsUpdate = true;
  }, [activeMarkerId, curve, dummy, particleCount, particleOffsets]);

  useFrame((state) => {
    if (!instancedRef.current || reducedMotion) return;
    const elapsed = state.clock.elapsedTime * 0.12;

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
      {/* Glowing spline connecting the four stops above the car */}
      <mesh geometry={tubeGeometry}>
        <meshStandardMaterial
          color="#236BFE"
          emissive="#236BFE"
          emissiveIntensity={1.25}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Instanced route particles gliding along the shared road */}
      <instancedMesh
        ref={instancedRef}
        args={[undefined, undefined, particleCount]}
      >
        <sphereGeometry args={[0.048, 10, 10]} />
        <meshStandardMaterial
          color="#72C8FF"
          emissive="#72C8FF"
          emissiveIntensity={2.2}
        />
      </instancedMesh>

      {/* Interactive 3D route stop pins */}
      {heroRouteMarkers.map((marker) => {
        const isHighlighted = activeMarkerId === marker.id;
        return (
          <group
            key={marker.id}
            position={marker.position}
            onPointerOver={(e) => {
              e.stopPropagation();
              onHoverMarker(marker.id);
            }}
            onPointerOut={() => onHoverMarker(null)}
            onClick={(e) => {
              e.stopPropagation();
              onSelectMarker(marker.id);
            }}
          >
            {/* Vertical tether to ground */}
            <mesh position={[0, -marker.position[1] / 2, 0]}>
              <cylinderGeometry args={[0.012, 0.012, marker.position[1], 8]} />
              <meshStandardMaterial
                color={marker.accent}
                transparent
                opacity={isHighlighted ? 0.9 : 0.45}
              />
            </mesh>

            {/* Ground ring */}
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, -marker.position[1] + 0.02, 0]}
              scale={isHighlighted ? 1.45 : 1}
            >
              <ringGeometry args={[0.11, 0.16, 24]} />
              <meshStandardMaterial
                color={marker.accent}
                emissive={marker.accent}
                emissiveIntensity={isHighlighted ? 1.8 : 0.7}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Elevated marker sphere */}
            <mesh scale={isHighlighted ? 1.38 : 1}>
              <sphereGeometry args={[0.11, 20, 20]} />
              <meshStandardMaterial
                color={marker.accent}
                emissive={marker.accent}
                emissiveIntensity={isHighlighted ? 2.4 : 1.25}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
