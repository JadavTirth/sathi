"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface VehicleModelProps {
  pointerX: number;
  pointerY: number;
  reducedMotion: boolean;
  position?: [number, number, number];
  scale?: number;
}

export function VehicleModel({
  pointerX,
  pointerY,
  reducedMotion,
  position = [0, 0, 0],
  scale = 0.84,
}: VehicleModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<Array<THREE.Group | null>>([]);

  // Lower sculpted body beltline
  const lowerBodyGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2.15, 0.24);
    shape.lineTo(-2.12, 0.62);
    shape.quadraticCurveTo(-1.95, 0.78, -1.35, 0.82);
    shape.lineTo(1.42, 0.82);
    shape.quadraticCurveTo(2.05, 0.78, 2.15, 0.52);
    shape.lineTo(2.15, 0.24);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.56,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.08,
      bevelSegments: 5,
      curveSegments: 16,
    });
    geo.translate(0, 0, -0.78);
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Sleek dark panoramic glass greenhouse (wider than upper roof spine so side windows read clearly)
  const cabinGlassGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.26, 0.78);
    shape.quadraticCurveTo(-0.74, 1.24, -0.1, 1.29);
    shape.lineTo(0.62, 1.27);
    shape.quadraticCurveTo(1.14, 1.16, 1.46, 0.78);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.5,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.04,
      bevelSegments: 3,
      curveSegments: 14,
    });
    geo.translate(0, 0, -0.75);
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Bright metallic roof cap over the glasshouse
  const roofCapGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.92, 1.18);
    shape.quadraticCurveTo(-0.4, 1.32, 0.1, 1.32);
    shape.lineTo(0.64, 1.29);
    shape.quadraticCurveTo(0.95, 1.22, 1.12, 1.08);
    shape.lineTo(0.62, 1.23);
    shape.lineTo(-0.1, 1.25);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.26,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 2,
      curveSegments: 10,
    });
    geo.translate(0, 0, -0.63);
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetYaw = reducedMotion ? -0.42 : -0.42 + pointerX * 0.24;
    const targetPitch = reducedMotion ? 0 : pointerY * 0.05;
    const hoverFloat = reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * 1.4) * 0.02;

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
    <group ref={groupRef} position={position} scale={scale} rotation={[0, -0.42, 0]}>
      {/* Sculpted lower body */}
      <mesh geometry={lowerBodyGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#e2eaf6"
          metalness={0.45}
          roughness={0.28}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
        />
      </mesh>

      {/* Dark panoramic glass cabin */}
      <mesh geometry={cabinGlassGeometry} castShadow>
        <meshPhysicalMaterial
          color="#0a1628"
          metalness={0.25}
          roughness={0.08}
          clearcoat={1}
          emissive="#0f2342"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Metallic roof trim */}
      <mesh geometry={roofCapGeometry}>
        <meshPhysicalMaterial
          color="#e2eaf6"
          metalness={0.5}
          roughness={0.22}
          clearcoat={0.9}
        />
      </mesh>

      {/* Chassis undertray */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.1, 0.12, 1.66]} />
        <meshStandardMaterial color="#0b1220" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Front LED light bar */}
      <mesh position={[2.22, 0.56, 0]}>
        <boxGeometry args={[0.07, 0.065, 1.46]} />
        <meshStandardMaterial
          color="#72C8FF"
          emissive="#72C8FF"
          emissiveIntensity={2.4}
        />
      </mesh>

      {/* Rear LED light strip */}
      <mesh position={[-2.2, 0.58, 0]}>
        <boxGeometry args={[0.06, 0.06, 1.42]} />
        <meshStandardMaterial
          color="#236BFE"
          emissive="#236BFE"
          emissiveIntensity={1.8}
        />
      </mesh>

      {/* Subtle seat occupancy indicators visible inside cabin */}
      {[
        { pos: [0.24, 0.96, -0.32] as [number, number, number], active: true },
        { pos: [0.24, 0.96, 0.32] as [number, number, number], active: true },
        { pos: [-0.46, 0.96, -0.32] as [number, number, number], active: false },
        { pos: [-0.46, 0.96, 0.32] as [number, number, number], active: false },
      ].map((seat, idx) => (
        <mesh key={idx} position={seat.pos}>
          <sphereGeometry args={[0.07, 14, 14]} />
          <meshStandardMaterial
            color={seat.active ? "#16A36A" : "#72C8FF"}
            emissive={seat.active ? "#16A36A" : "#236BFE"}
            emissiveIntensity={seat.active ? 1.6 : 0.9}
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
