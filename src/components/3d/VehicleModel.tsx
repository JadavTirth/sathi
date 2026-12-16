"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface VehicleModelProps {
  pointerX: number;
  pointerY: number;
  reducedMotion: boolean;
  position?: [number, number, number];
}

export function VehicleModel({
  pointerX,
  pointerY,
  reducedMotion,
  position = [0, 0, 0],
}: VehicleModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<Array<THREE.Group | null>>([]);

  // Sculpted side profile extruded for a sleek modern electric-touring silhouette
  const bodyGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2.15, 0.22);
    shape.lineTo(-2.12, 0.56);
    shape.quadraticCurveTo(-1.95, 0.72, -1.3, 0.78);
    shape.quadraticCurveTo(-0.78, 1.24, -0.15, 1.28);
    shape.lineTo(0.65, 1.26);
    shape.quadraticCurveTo(1.25, 1.18, 1.65, 0.82);
    shape.quadraticCurveTo(2.08, 0.76, 2.15, 0.52);
    shape.lineTo(2.15, 0.22);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.56,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.1,
      bevelSegments: 5,
      curveSegments: 16,
    });
    geo.translate(0, 0, -0.78);
    geo.computeVertexNormals();
    return geo;
  }, []);

  const cabinGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.14, 0.78);
    shape.quadraticCurveTo(-0.68, 1.2, -0.1, 1.24);
    shape.lineTo(0.58, 1.22);
    shape.quadraticCurveTo(1.12, 1.14, 1.46, 0.8);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.38,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.05,
      bevelSegments: 3,
      curveSegments: 12,
    });
    geo.translate(0, 0, -0.69);
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetYaw = reducedMotion ? -0.45 : -0.45 + pointerX * 0.24;
    const targetPitch = reducedMotion ? 0 : pointerY * 0.05;
    const hoverFloat = reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * 1.4) * 0.025;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetYaw,
      Math.min(1, delta * 3.2)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetPitch,
      Math.min(1, delta * 3.2)
    );
    groupRef.current.position.y = position[1] + hoverFloat;

    if (!reducedMotion) {
      for (const wheel of wheelRefs.current) {
        if (wheel) {
          wheel.rotation.z -= delta * 2.6;
        }
      }
    }
  });

  const wheelPositions: Array<[number, number, number]> = [
    [-1.28, 0.34, 0.84],
    [1.32, 0.34, 0.84],
    [-1.28, 0.34, -0.84],
    [1.32, 0.34, -0.84],
  ];

  return (
    <group ref={groupRef} position={position} rotation={[0, -0.45, 0]}>
      {/* Main sculpted body */}
      <mesh geometry={bodyGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#dce6f5"
          metalness={0.55}
          roughness={0.22}
          clearcoat={0.9}
          clearcoatRoughness={0.12}
        />
      </mesh>

      {/* Dark panoramic glass cabin */}
      <mesh geometry={cabinGeometry} castShadow>
        <meshPhysicalMaterial
          color="#0a1628"
          metalness={0.2}
          roughness={0.08}
          clearcoat={1}
          opacity={0.92}
          transparent
        />
      </mesh>

      {/* Chassis undertray */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.1, 0.12, 1.66]} />
        <meshStandardMaterial color="#0b1220" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Front LED light bar */}
      <mesh position={[2.22, 0.54, 0]}>
        <boxGeometry args={[0.06, 0.06, 1.44]} />
        <meshStandardMaterial
          color="#72C8FF"
          emissive="#72C8FF"
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Rear LED light strip */}
      <mesh position={[-2.2, 0.56, 0]}>
        <boxGeometry args={[0.05, 0.055, 1.4]} />
        <meshStandardMaterial
          color="#236BFE"
          emissive="#236BFE"
          emissiveIntensity={1.6}
        />
      </mesh>

      {/* Subtle seat occupancy indicators visible inside cabin */}
      {[
        { pos: [0.22, 0.92, -0.32] as [number, number, number], active: true },
        { pos: [0.22, 0.92, 0.32] as [number, number, number], active: true },
        { pos: [-0.48, 0.92, -0.32] as [number, number, number], active: false },
        { pos: [-0.48, 0.92, 0.32] as [number, number, number], active: false },
      ].map((seat, idx) => (
        <mesh key={idx} position={seat.pos}>
          <sphereGeometry args={[0.07, 14, 14]} />
          <meshStandardMaterial
            color={seat.active ? "#16A36A" : "#72C8FF"}
            emissive={seat.active ? "#16A36A" : "#236BFE"}
            emissiveIntensity={seat.active ? 1.5 : 0.8}
          />
        </mesh>
      ))}

      {/* Four alloy wheels */}
      {wheelPositions.map((wPos, idx) => (
        <group
          key={idx}
          position={wPos}
          ref={(el) => {
            wheelRefs.current[idx] = el;
          }}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.35, 0.35, 0.24, 28]} />
            <meshStandardMaterial
              color="#111827"
              roughness={0.65}
              metalness={0.2}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.25, 20]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 0, idx < 2 ? 0.13 : -0.13]}>
            <boxGeometry args={[0.34, 0.04, 0.02]} />
            <meshStandardMaterial color="#236BFE" metalness={0.5} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
