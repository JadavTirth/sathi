"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroRouteMarkers } from "@/data/routes";

export { heroRouteMarkers };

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

  // Split curve into Passenger A segment (Ahmedabad->Sihor) and Passenger B segment (Sihor->Bhavnagar)
  const legACurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        heroRouteMarkers.slice(0, 3).map((m) => new THREE.Vector3(...m.position))
      ),
    []
  );

  const legBCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        heroRouteMarkers.slice(2, 4).map((m) => new THREE.Vector3(...m.position))
      ),
    []
  );

  const fullCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        heroRouteMarkers.map((m) => new THREE.Vector3(...m.position))
      ),
    []
  );

  const legAGeometry = useMemo(
    () => new THREE.TubeGeometry(legACurve, 44, 0.032, 8, false),
    [legACurve]
  );

  const legBGeometry = useMemo(
    () => new THREE.TubeGeometry(legBCurve, 24, 0.032, 8, false),
    [legBCurve]
  );

  const particleOffsets = useMemo(
    () => Array.from({ length: particleCount }, (_, i) => i / particleCount),
    [particleCount]
  );

  useEffect(() => {
    if (!instancedRef.current) return;
    for (let i = 0; i < particleCount; i++) {
      const t = particleOffsets[i];
      const point = fullCurve.getPointAt(t);
      dummy.position.copy(point);
      dummy.scale.setScalar(activeMarkerId ? 1.15 : 0.9);
      dummy.updateMatrix();
      instancedRef.current.setMatrixAt(i, dummy.matrix);
    }
    instancedRef.current.instanceMatrix.needsUpdate = true;
  }, [activeMarkerId, fullCurve, dummy, particleCount, particleOffsets]);

  useFrame((state) => {
    if (!instancedRef.current || reducedMotion) return;
    const elapsed = state.clock.elapsedTime * 0.12;

    for (let i = 0; i < particleCount; i++) {
      const t = (particleOffsets[i] + elapsed) % 1;
      const point = fullCurve.getPointAt(t);
      dummy.position.copy(point);
      dummy.scale.setScalar(activeMarkerId ? 1.15 : 0.9);
      dummy.updateMatrix();
      instancedRef.current.setMatrixAt(i, dummy.matrix);
    }
    instancedRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {/* Segment 1 & 2 (Passenger A: Ahmedabad -> Sihor) */}
      <mesh geometry={legAGeometry}>
        <meshStandardMaterial
          color="#236BFE"
          emissive="#236BFE"
          emissiveIntensity={1.3}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Segment 3 (Passenger B: Sihor -> Bhavnagar on same Seat 1) */}
      <mesh geometry={legBGeometry}>
        <meshStandardMaterial
          color="#16A36A"
          emissive="#16A36A"
          emissiveIntensity={1.35}
          transparent
          opacity={0.92}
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
            {/* Vertical tether to highway shoulder */}
            <mesh position={[0, -marker.position[1] / 2, 0]}>
              <cylinderGeometry args={[0.012, 0.012, marker.position[1], 8]} />
              <meshStandardMaterial
                color={marker.accent}
                transparent
                opacity={isHighlighted ? 0.95 : 0.45}
              />
            </mesh>

            {/* Ground ring */}
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, -marker.position[1] + 0.02, 0]}
              scale={isHighlighted ? 1.45 : 1}
            >
              <ringGeometry args={[0.11, 0.17, 24]} />
              <meshStandardMaterial
                color={marker.accent}
                emissive={marker.accent}
                emissiveIntensity={isHighlighted ? 1.9 : 0.8}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Elevated marker sphere */}
            <mesh scale={isHighlighted ? 1.4 : 1}>
              <sphereGeometry args={[0.115, 18, 18]} />
              <meshStandardMaterial
                color={marker.accent}
                emissive={marker.accent}
                emissiveIntensity={isHighlighted ? 2.4 : 1.3}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
