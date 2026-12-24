"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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

function GroundSoftShadow({
  position,
  targetX,
}: {
  position: [number, number, number];
  targetX: number;
}) {
  const shadowRef = useRef<THREE.Mesh>(null);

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
    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame((_, delta) => {
    if (!shadowRef.current) return;
    const goalX = position[0] + targetX;
    shadowRef.current.position.x = THREE.MathUtils.lerp(
      shadowRef.current.position.x,
      goalX,
      Math.min(1, delta * 4.2)
    );
  });

  if (!shadowTexture) return null;

  return (
    <mesh ref={shadowRef} rotation={[-Math.PI / 2, 0, 0]} position={position}>
      <planeGeometry args={[4.8, 2.2]} />
      <meshBasicMaterial map={shadowTexture} transparent depthWrite={false} />
    </mesh>
  );
}

function RoadEnvironment({
  pointerX,
  pointerY,
  scrollTilt,
  activeMarkerId,
  onHoverMarker,
  onSelectMarker,
  particleCount,
  reducedMotion,
}: {
  pointerX: number;
  pointerY: number;
  scrollTilt: number;
  activeMarkerId: string | null;
  onHoverMarker: (id: string | null) => void;
  onSelectMarker: (id: string) => void;
  particleCount: number;
  reducedMotion: boolean;
}) {
  const dashGroupRef = useRef<THREE.Group>(null);

  const activeMarker =
    heroRouteMarkers.find((m) => m.id === activeMarkerId) || null;
  const targetVehicleX = activeMarker ? activeMarker.vehicleX : 0;
  const seatOneColor = activeMarker ? activeMarker.seatColor : "#236BFE";

  useFrame((state, delta) => {
    if (!reducedMotion) {
      const targetCamX = pointerX * 0.45 + targetVehicleX * 0.18;
      const targetCamY = 2.6 + pointerY * 0.24 + scrollTilt * 0.55;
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
      state.camera.lookAt(targetVehicleX * 0.15, 0.72, -0.15);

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
      <fog attach="fog" args={["#081121", 11, 24]} />

      {/* 100% local procedural studio lighting — zero external HDRI network calls */}
      <hemisphereLight args={["#93c5fd", "#0b1629", 0.95]} />
      <directionalLight position={[5, 8, 6]} intensity={1.9} color="#f8fbff" />
      <directionalLight position={[-5, 4, -4]} intensity={0.85} color="#72C8FF" />
      <pointLight position={[-4, 3, 2]} intensity={1.2} color="#236BFE" />
      <pointLight position={[4, 2.8, 3]} intensity={1.0} color="#72C8FF" />

      {/* Architectural aerial highway landscape deck */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[30, 14]} />
        <meshStandardMaterial color="#091326" roughness={0.88} metalness={0.12} />
      </mesh>

      {/* Multi-lane highway corridor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0.25]}>
        <planeGeometry args={[28, 4.1]} />
        <meshStandardMaterial color="#101e37" roughness={0.78} metalness={0.14} />
      </mesh>

      {/* Outer highway boundary glow rails */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 2.25]}>
        <planeGeometry args={[28, 0.045]} />
        <meshStandardMaterial color="#236BFE" emissive="#236BFE" emissiveIntensity={0.75} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, -1.7]}>
        <planeGeometry args={[28, 0.045]} />
        <meshStandardMaterial color="#72C8FF" transparent opacity={0.4} />
      </mesh>

      {/* Animated multi-lane dashes */}
      <group ref={dashGroupRef}>
        {Array.from({ length: 14 }, (_, i) => (
          <group key={i}>
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[-12 + i * 2.4, 0.015, 0.25]}
            >
              <planeGeometry args={[1.0, 0.05]} />
              <meshStandardMaterial color="#64748b" transparent opacity={0.55} />
            </mesh>
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[-12 + i * 2.4, 0.015, -0.75]}
            >
              <planeGeometry args={[0.9, 0.04]} />
              <meshStandardMaterial color="#475569" transparent opacity={0.4} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Primary host vehicle gliding to active segment */}
      <VehicleModel
        pointerX={pointerX}
        pointerY={pointerY}
        targetX={targetVehicleX}
        seatOneColor={seatOneColor}
        reducedMotion={reducedMotion}
        position={[0, 0.02, 0.65]}
        scale={0.78}
      />

      <GroundSoftShadow position={[0, 0.018, 0.65]} targetX={targetVehicleX} />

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
  const [scrollTilt, setScrollTilt] = useState(0);
  const [hoveredMarkerId, setHoveredMarkerId] = useState<string | null>(null);
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  const activeMarkerId = hoveredMarkerId || selectedMarkerId;
  const activeMarker = heroRouteMarkers.find((m) => m.id === activeMarkerId);

  useEffect(() => {
    if (reducedMotion || isMobile) return;
    const onScroll = () => {
      const progress = Math.min(1, window.scrollY / 520);
      setScrollTilt(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion, isMobile]);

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
      className="relative h-[400px] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#081121] shadow-[0_28px_70px_-20px_rgba(2,6,23,0.85)] sm:h-[460px] lg:h-[520px]"
    >
      <WebGLBoundary fallback={<HeroWebGLFallback />}>
        <Canvas
          dpr={[1, isMobile ? 1.15 : 1.5]}
          camera={{ position: [0, 2.6, 7.2], fov: 40 }}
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
            scrollTilt={scrollTilt}
            activeMarkerId={activeMarkerId}
            onHoverMarker={setHoveredMarkerId}
            onSelectMarker={handleToggleSelect}
            particleCount={isMobile ? 14 : 28}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </WebGLBoundary>

      {/* Top interactive route stop chips — synced with 3D pins & vehicle position */}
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

        <span className="hidden rounded-md border border-white/15 glass-navy px-2.5 py-1 font-mono text-[10px] text-[#72C8FF] sm:inline-block">
          {activeMarker
            ? activeMarker.seatStatus
            : "Blue: Leg A · Green: Seat 1 Reused"}
        </span>
      </div>

      {/* Bottom telemetry bar */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 glass-navy px-4 py-2.5 text-xs text-white/90">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: activeMarker ? activeMarker.seatColor : "#16A36A",
            }}
          />
          <span className="font-medium">
            {activeMarker
              ? `${activeMarker.label} — ${activeMarker.sublabel}`
              : "Illustrative 3D Corridor: Ahmedabad → Dholera → Sihor → Bhavnagar"}
          </span>
        </div>
        <span className="hidden font-mono text-[11px] text-[#72C8FF] sm:inline">
          Click stops to move car · Cursor parallax
        </span>
      </div>
    </div>
  );
}
