"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";
import { VehicleModel } from "./VehicleModel";
import {
  FloatingRouteMarkers,
  heroRouteMarkers,
} from "./FloatingRouteMarkers";
import { WebGLBoundary } from "./WebGLBoundary";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useInViewVisibility } from "@/hooks/useInViewVisibility";

function RoadEnvironment({
  pointerX,
  pointerY,
  activeMarkerId,
  onHoverMarker,
  particleCount,
  reducedMotion,
}: {
  pointerX: number;
  pointerY: number;
  activeMarkerId: string | null;
  onHoverMarker: (id: string | null) => void;
  particleCount: number;
  reducedMotion: boolean;
}) {
  const dashGroupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!reducedMotion) {
      const targetCamX = pointerX * 0.45;
      const targetCamY = 2.15 + pointerY * 0.25;
      state.camera.position.x = THREE.MathUtils.lerp(
        state.camera.position.x,
        targetCamX,
        Math.min(1, delta * 2.8)
      );
      state.camera.position.y = THREE.MathUtils.lerp(
        state.camera.position.y,
        targetCamY,
        Math.min(1, delta * 2.8)
      );
      state.camera.lookAt(0, 0.55, -0.25);

      if (dashGroupRef.current) {
        dashGroupRef.current.position.x -= delta * 2.2;
        if (dashGroupRef.current.position.x < -2.4) {
          dashGroupRef.current.position.x = 0;
        }
      }
    }
  });

  return (
    <>
      <color attach="background" args={["#081121"]} />
      <fog attach="fog" args={["#081121", 10, 24]} />

      <ambientLight intensity={0.48} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.65}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        color="#f8fbff"
      />
      <pointLight position={[-5, 3, -3]} intensity={1.1} color="#236BFE" />
      <pointLight position={[4, 2.5, 2]} intensity={0.8} color="#72C8FF" />

      <Suspense fallback={null}>
        <Environment preset="city" environmentIntensity={0.4} />
      </Suspense>

      {/* Minimal architectural road deck */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[28, 12]} />
        <meshStandardMaterial color="#0b1629" roughness={0.85} metalness={0.15} />
      </mesh>

      {/* Road strip surface */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.008, 0.1]}
        receiveShadow
      >
        <planeGeometry args={[26, 3.4]} />
        <meshStandardMaterial color="#11203a" roughness={0.78} metalness={0.12} />
      </mesh>

      {/* Subtle highway edge lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 1.75]}>
        <planeGeometry args={[26, 0.04]} />
        <meshStandardMaterial color="#236BFE" emissive="#236BFE" emissiveIntensity={0.6} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, -1.55]}>
        <planeGeometry args={[26, 0.04]} />
        <meshStandardMaterial color="#72C8FF" transparent opacity={0.35} />
      </mesh>

      {/* Animated centre lane dashes */}
      <group ref={dashGroupRef}>
        {Array.from({ length: 14 }, (_, i) => (
          <mesh
            key={i}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[-12 + i * 2.4, 0.015, 0.1]}
          >
            <planeGeometry args={[1.0, 0.05]} />
            <meshStandardMaterial color="#64748b" transparent opacity={0.55} />
          </mesh>
        ))}
      </group>

      <VehicleModel
        pointerX={pointerX}
        pointerY={pointerY}
        reducedMotion={reducedMotion}
        position={[0, 0.02, 0.25]}
      />

      <FloatingRouteMarkers
        activeMarkerId={activeMarkerId}
        onHoverMarker={onHoverMarker}
        particleCount={particleCount}
        reducedMotion={reducedMotion}
      />

      <ContactShadows
        position={[0, 0.02, 0.25]}
        opacity={0.55}
        scale={10}
        blur={2.2}
        far={3}
        color="#020617"
      />
    </>
  );
}

function HeroWebGLFallback() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#081121] p-6 navy-grid-bg">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-[#72C8FF]">
          ROUTE PREVIEW · 2D ARCHITECTURAL VIEW
        </span>
        <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] text-white/80">
          WebGL-independent
        </span>
      </div>

      <svg
        viewBox="0 0 600 240"
        className="my-auto w-full"
        role="img"
        aria-label="Illustrative route diagram from Ahmedabad through Dholera and Sihor to Bhavnagar"
      >
        <path
          d="M40 165 C 160 165, 190 95, 300 110 C 410 125, 450 85, 560 85"
          fill="none"
          stroke="#236BFE"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {[
          { x: 40, y: 165, name: "Ahmedabad" },
          { x: 215, y: 120, name: "Dholera" },
          { x: 390, y: 112, name: "Sihor" },
          { x: 560, y: 85, name: "Bhavnagar" },
        ].map((stop) => (
          <g key={stop.name}>
            <circle cx={stop.x} cy={stop.y} r="7" fill="#72C8FF" />
            <text
              x={stop.x}
              y={stop.y - 16}
              textAnchor="middle"
              fill="#F8F9FB"
              fontSize="12"
              fontFamily="sans-serif"
            >
              {stop.name}
            </text>
          </g>
        ))}
      </svg>

      <p className="text-xs text-white/65">
        Interactive route map and calculator below remain fully functional without
        3D acceleration.
      </p>
    </div>
  );
}

export function Hero3DScene() {
  const { ref, isVisible } = useInViewVisibility<HTMLDivElement>();
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(null);

  const activeMarker = heroRouteMarkers.find((m) => m.id === activeMarkerId);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isMobile) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    setPointer({ x: nx, y: ny });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#081121] shadow-[0_24px_60px_-20px_rgba(8,17,33,0.7)] sm:h-[440px] lg:h-[500px]"
    >
      <WebGLBoundary fallback={<HeroWebGLFallback />}>
        <Canvas
          shadows
          dpr={[1, isMobile ? 1.25 : 1.75]}
          camera={{ position: [0, 2.2, 6.7], fov: 40 }}
          frameloop={isVisible && !reducedMotion ? "always" : "demand"}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <RoadEnvironment
            pointerX={pointer.x}
            pointerY={pointer.y}
            activeMarkerId={activeMarkerId}
            onHoverMarker={setActiveMarkerId}
            particleCount={isMobile ? 14 : 28}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </WebGLBoundary>

      {/* Top interactive route stop chips — synced with 3D pins */}
      <div className="absolute inset-x-4 top-4 z-10 flex flex-wrap items-center justify-between gap-2">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Interactive 3D route stops"
        >
          {heroRouteMarkers.map((marker, idx) => {
            const isSelected = activeMarkerId === marker.id;
            return (
              <div key={marker.id} className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onMouseEnter={() => setActiveMarkerId(marker.id)}
                  onMouseLeave={() => setActiveMarkerId(null)}
                  onFocus={() => setActiveMarkerId(marker.id)}
                  onBlur={() => setActiveMarkerId(null)}
                  onClick={() =>
                    setActiveMarkerId((prev) =>
                      prev === marker.id ? null : marker.id
                    )
                  }
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#72C8FF] ${
                    isSelected
                      ? "border-[#72C8FF] bg-[#236BFE] text-white shadow-md"
                      : "border-white/15 glass-navy text-white/90 hover:border-[#72C8FF]/60"
                  }`}
                >
                  {marker.label}
                </button>
                {idx < heroRouteMarkers.length - 1 && (
                  <span className="text-[10px] text-white/40" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom telemetry bar */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 glass-navy px-4 py-2.5 text-xs text-white/85">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#16A36A]" />
          <span className="font-medium">
            {activeMarker
              ? `${activeMarker.label} — ${activeMarker.sublabel}`
              : "Illustrative 3D Corridor: Ahmedabad → Dholera → Sihor → Bhavnagar"}
          </span>
        </div>
        <span className="hidden font-mono text-[11px] text-[#72C8FF] sm:inline">
          Hover route pins · Move cursor for parallax
        </span>
      </div>
    </div>
  );
}
