"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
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

function GroundSoftShadow({ position }: { position: [number, number, number] }) {
  const shadowTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const grad = ctx.createRadialGradient(128, 64, 12, 128, 64, 118);
    grad.addColorStop(0, "rgba(2, 6, 23, 0.78)");
    grad.addColorStop(0.6, "rgba(2, 6, 23, 0.35)");
    grad.addColorStop(1, "rgba(2, 6, 23, 0)");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }, []);

  if (!shadowTexture) return null;

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={position}>
      <planeGeometry args={[5.2, 2.5]} />
      <meshBasicMaterial map={shadowTexture} transparent depthWrite={false} />
    </mesh>
  );
}

function RoadEnvironment({
  pointerX,
  pointerY,
  activeMarkerId,
  onHoverMarker,
  onSelectMarker,
  particleCount,
  reducedMotion,
}: {
  pointerX: number;
  pointerY: number;
  activeMarkerId: string | null;
  onHoverMarker: (id: string | null) => void;
  onSelectMarker: (id: string) => void;
  particleCount: number;
  reducedMotion: boolean;
}) {
  const dashGroupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!reducedMotion) {
      const targetCamX = pointerX * 0.45;
      const targetCamY = 2.5 + pointerY * 0.24;
      const dx = Math.abs(state.camera.position.x - targetCamX);
      const dy = Math.abs(state.camera.position.y - targetCamY);

      state.camera.position.x = THREE.MathUtils.lerp(
        state.camera.position.x,
        targetCamX,
        Math.min(1, delta * 4.5)
      );
      state.camera.position.y = THREE.MathUtils.lerp(
        state.camera.position.y,
        targetCamY,
        Math.min(1, delta * 4.5)
      );
      state.camera.lookAt(0, 0.72, -0.1);

      if (dashGroupRef.current && (dx > 0.002 || dy > 0.002)) {
        dashGroupRef.current.position.x -= delta * 1.8;
        if (dashGroupRef.current.position.x < -2.4) {
          dashGroupRef.current.position.x = 0;
        }
        state.invalidate();
      }
    }
  });

  return (
    <>
      <color attach="background" args={["#081121"]} />
      <fog attach="fog" args={["#081121", 10, 24]} />

      {/* 100% local procedural lighting — zero external HDRI network calls */}
      <hemisphereLight args={["#93c5fd", "#0b1629", 0.95]} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.9}
        color="#f8fbff"
      />
      <directionalLight position={[-5, 4, -4]} intensity={0.85} color="#72C8FF" />
      <pointLight position={[-4, 3, 2]} intensity={1.2} color="#236BFE" />
      <pointLight position={[4, 2.8, 3]} intensity={1.0} color="#72C8FF" />

      {/* Minimal architectural road deck */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
      >
        <planeGeometry args={[28, 12]} />
        <meshStandardMaterial color="#0b1629" roughness={0.85} metalness={0.15} />
      </mesh>

      {/* Road strip surface */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.008, 0.3]}
      >
        <planeGeometry args={[26, 3.6]} />
        <meshStandardMaterial color="#11203a" roughness={0.78} metalness={0.12} />
      </mesh>

      {/* Subtle highway edge lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 2.05]}>
        <planeGeometry args={[26, 0.04]} />
        <meshStandardMaterial color="#236BFE" emissive="#236BFE" emissiveIntensity={0.7} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, -1.45]}>
        <planeGeometry args={[26, 0.04]} />
        <meshStandardMaterial color="#72C8FF" transparent opacity={0.35} />
      </mesh>

      {/* Animated centre lane dashes */}
      <group ref={dashGroupRef}>
        {Array.from({ length: 14 }, (_, i) => (
          <mesh
            key={i}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[-12 + i * 2.4, 0.015, 0.3]}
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
        position={[0, 0.02, 0.65]}
        scale={0.82}
      />

      <GroundSoftShadow position={[0, 0.018, 0.65]} />

      <FloatingRouteMarkers
        activeMarkerId={activeMarkerId}
        onHoverMarker={onHoverMarker}
        onSelectMarker={onSelectMarker}
        particleCount={particleCount}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

function HeroWebGLFallback() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#081121] p-6 pt-16 pb-16 navy-grid-bg">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-[#72C8FF]">
          ROUTE PREVIEW · 2D ARCHITECTURAL VIEW
        </span>
        <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] text-white/80">
          WebGL-independent
        </span>
      </div>

      <svg
        viewBox="0 0 600 220"
        className="my-auto w-full"
        role="img"
        aria-label="Illustrative route diagram from Ahmedabad through Dholera and Sihor to Bhavnagar"
      >
        <path
          d="M40 155 C 160 155, 190 85, 300 100 C 410 115, 450 75, 560 75"
          fill="none"
          stroke="#236BFE"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {[
          { x: 40, y: 155, name: "Ahmedabad" },
          { x: 215, y: 110, name: "Dholera" },
          { x: 390, y: 102, name: "Sihor" },
          { x: 560, y: 75, name: "Bhavnagar" },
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
  const [hoveredMarkerId, setHoveredMarkerId] = useState<string | null>(null);
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  const activeMarkerId = hoveredMarkerId || selectedMarkerId;
  const activeMarker = heroRouteMarkers.find((m) => m.id === activeMarkerId);

  const handleToggleSelect = (id: string) => {
    setSelectedMarkerId((prev) => (prev === id ? null : id));
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isMobile) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    setIsInteracting(true);
    setPointer({ x: nx, y: ny });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setIsInteracting(false);
        setPointer({ x: 0, y: 0 });
      }}
      className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#081121] shadow-[0_24px_60px_-20px_rgba(8,17,33,0.7)] sm:h-[440px] lg:h-[500px]"
    >
      <WebGLBoundary fallback={<HeroWebGLFallback />}>
        <Canvas
          dpr={[1, isMobile ? 1.15 : 1.5]}
          camera={{ position: [0, 2.5, 7.1], fov: 40 }}
          frameloop={
            isVisible && !reducedMotion && (isInteracting || Boolean(activeMarkerId))
              ? "always"
              : "demand"
          }
          gl={{ antialias: true, powerPreference: "default" }}
        >
          <RoadEnvironment
            pointerX={pointer.x}
            pointerY={pointer.y}
            activeMarkerId={activeMarkerId}
            onHoverMarker={setHoveredMarkerId}
            onSelectMarker={handleToggleSelect}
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
            const isLocked = selectedMarkerId === marker.id;
            return (
              <div key={marker.id} className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  aria-pressed={isLocked}
                  onMouseEnter={() => setHoveredMarkerId(marker.id)}
                  onMouseLeave={() => setHoveredMarkerId(null)}
                  onFocus={() => setHoveredMarkerId(marker.id)}
                  onBlur={() => setHoveredMarkerId(null)}
                  onClick={() => handleToggleSelect(marker.id)}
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
          Click or hover stops · Move cursor for parallax
        </span>
      </div>
    </div>
  );
}
