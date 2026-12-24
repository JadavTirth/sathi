"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface VehicleModelProps {
  pointerX: number;
  pointerY: number;
  targetX?: number;
  seatOneColor?: string;
  reducedMotion: boolean;
  position?: [number, number, number];
  scale?: number;
}

export function VehicleModel({
  pointerX,
  pointerY,
  targetX = 0,
  seatOneColor = "#236BFE",
  reducedMotion,
  position = [0, 0, 0],
  scale = 0.78,
}: VehicleModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<Array<THREE.Group | null>>([]);

  // Lower sculpted body beltline (optimized segment count for fast mount)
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
      bevelSegments: 2,
      curveSegments: 8,
    });
    geo.translate(0, 0, -0.78);
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Sleek dark panoramic glass greenhouse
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
      bevelSegments: 2,
      curveSegments: 8,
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
      bevelSegments: 1,
      curveSegments: 6,
    });
    geo.translate(0, 0, -0.63);
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const goalX = position[0] + targetX;
    const targetYaw = reducedMotion ? -0.18 : -0.18 + pointerX * 0.2;
    const targetPitch = reducedMotion ? 0 : pointerY * 0.04;

    const dxPos = Math.abs(groupRef.current.position.x - goalX);
    const dy = Math.abs(groupRef.current.rotation.y - targetYaw);
    const dx = Math.abs(groupRef.current.rotation.x - targetPitch);

    if (reducedMotion) {
      groupRef.current.position.x = goalX;
      groupRef.current.rotation.y = targetYaw;
      groupRef.current.rotation.x = targetPitch;
      return;
    }

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      goalX,
      Math.min(1, delta * 4.2)
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetYaw,
      Math.min(1, delta * 5)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetPitch,
      Math.min(1, delta * 5)
    );

    if (dxPos > 0.004 || dy > 0.002 || dx > 0.002) {
      const wheelSpeed = dxPos > 0.01 ? 5.5 : 2.0;
      for (const wheel of wheelRefs.current) {
        if (wheel) {
          wheel.rotation.z -= delta * wheelSpeed;
        }
      }
      state.invalidate();
    }
  });

  const wheelPositions: Array<[number, number, number]> = [
    [-1.28, 0.34, 0.84],
    [1.32, 0.34, 0.84],
    [-1.28, 0.34, -0.84],
    [1.32, 0.34, -0.84],
  ];

  return (
    <group ref={groupRef} position={position} scale={scale} rotation={[0, -0.18, 0]}>
      {/* Sculpted lower body */}
      <mesh geometry={lowerBodyGeometry}>
        <meshStandardMaterial
          color="#e2eaf6"
          metalness={0.55}
          roughness={0.24}
        />
      </mesh>

      {/* Dark panoramic glass cabin */}
      <mesh geometry={cabinGlassGeometry}>
        <meshStandardMaterial
          color="#0a1628"
          metalness={0.35}
          roughness={0.14}
          emissive="#0f2342"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Metallic roof trim */}
      <mesh geometry={roofCapGeometry}>
        <meshStandardMaterial
          color="#e8eff9"
          metalness={0.5}
          roughness={0.22}
        />
      </mesh>

      {/* Chassis undertray */}
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[4.1, 0.12, 1.66]} />
        <meshStandardMaterial color="#0b1220" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Front LED light bar */}
      <mesh position={[2.22, 0.56, 0]}>
        <boxGeometry args={[0.07, 0.065, 1.46]} />
        <meshStandardMaterial
          color="#72C8FF"
          emissive="#72C8FF"
          emissiveIntensity={2.5}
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

      {/* Seat occupancy indicator beacon above cabin (Driver + Seat 1 passenger handoff color + 2 open seats) */}
      <mesh position={[-0.1, 1.44, 0]}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial
          color={seatOneColor}
          emissive={seatOneColor}
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Four alloy wheels */}
      {wheelPositions.map((wPos, idx) => (
        <group
          key={idx}
          position={wPos}
          ref={(el) => {
            wheelRefs.current[idx] = el;
          }}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.35, 0.35, 0.24, 20]} />
            <meshStandardMaterial
              color="#111827"
              roughness={0.65}
              metalness={0.2}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.25, 16]} />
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
