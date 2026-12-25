"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { CarFront } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  type BuildContext,
  createContactShadow,
  createRealisticCarWithWheels,
  detectWebGLSupport,
  disposeBuildContext,
  trackGeo,
  trackMat,
} from "./mobility3dBuilders";

interface WhySathiEditorial3DProps {
  interactive: boolean;
  hovered: boolean;
  pointerX: number;
  pointerY: number;
  scrollProgress: number;
}

export function WhySathiEditorial3D({
  interactive,
  hovered,
  pointerX,
  pointerY,
  scrollProgress,
}: WhySathiEditorial3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [webglUnavailable, setWebglUnavailable] = useState(
    () => !detectWebGLSupport()
  );

  const allowMotion = interactive && !prefersReducedMotion;
  const targetRef = useRef({
    hovered: false,
    x: 0,
    y: 0,
    scroll: scrollProgress,
  });
  const renderWakeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    targetRef.current = {
      hovered: allowMotion ? hovered : false,
      x: allowMotion ? pointerX : 0,
      y: allowMotion ? pointerY : 0,
      scroll: prefersReducedMotion ? 0.6 : scrollProgress,
    };
    renderWakeRef.current?.();
  }, [allowMotion, hovered, pointerX, pointerY, prefersReducedMotion, scrollProgress]);

  useEffect(() => {
    if (webglUnavailable) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      const raf = window.requestAnimationFrame(() => setWebglUnavailable(true));
      return () => window.cancelAnimationFrame(raf);
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.replaceChildren(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#EAF2FF");
    scene.fog = new THREE.Fog("#EAF2FF", 9.5, 22);
    scene.environment = envTarget.texture;

    const baseCamPos = new THREE.Vector3(4.8, 2.75, 6.45);
    const lookAtPos = new THREE.Vector3(0.25, 0.58, -0.55);
    const camera = new THREE.PerspectiveCamera(31, 1.25, 0.1, 45);
    camera.position.copy(baseCamPos);
    camera.lookAt(lookAtPos);

    scene.add(new THREE.HemisphereLight("#ffffff", "#cbd5e1", 0.72));
    const keyLight = new THREE.DirectionalLight("#fff9ed", 1.55);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#93c5fd", 0.75);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    const buildCtx: BuildContext = {
      geometries: [],
      materials: [],
      textures: [],
    };

    // Subtle seamless studio floor matching #EAF2FF backdrop
    const floor = new THREE.Mesh(
      trackGeo(buildCtx, new THREE.PlaneGeometry(40, 40)),
      trackMat(
        buildCtx,
        new THREE.MeshStandardMaterial({
          color: "#e2ecfc",
          roughness: 0.92,
          metalness: 0.02,
        })
      )
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    scene.add(floor);

    // Secondary background element: sweeping curved asphalt road across the scene
    const roadCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-7.4, 0, 2.15),
      new THREE.Vector3(-2.1, 0, 0.42),
      new THREE.Vector3(1.15, 0, -0.45),
      new THREE.Vector3(4.2, 0, -2.15),
      new THREE.Vector3(7.2, 0, -4.6),
    ]);

    const roadGeo = trackGeo(
      buildCtx,
      new THREE.TubeGeometry(roadCurve, 80, 1.12, 8, false)
    );
    roadGeo.scale(1, 0.04, 1);
    const road = new THREE.Mesh(
      roadGeo,
      trackMat(
        buildCtx,
        new THREE.MeshStandardMaterial({
          color: "#1e293b",
          roughness: 0.78,
          metalness: 0.08,
        })
      )
    );
    road.position.y = 0.015;
    scene.add(road);

    // Dual subtle glowing blue route lines running cleanly along the road curve
    const routeLineGeo = trackGeo(
      buildCtx,
      new THREE.TubeGeometry(roadCurve, 80, 0.045, 8, false)
    );
    routeLineGeo.scale(1, 0.35, 1);
    const routeLineMat = trackMat(
      buildCtx,
      new THREE.MeshStandardMaterial({
        color: "#60a5fa",
        emissive: "#236BFE",
        emissiveIntensity: 0.65,
        roughness: 0.2,
      })
    );
    const routeLine = new THREE.Mesh(routeLineGeo, routeLineMat);
    routeLine.position.y = 0.068;
    scene.add(routeLine);

    // Distant soft miniature city silhouettes in #EAF2FF atmospheric fog
    const cityMat = trackMat(
      buildCtx,
      new THREE.MeshStandardMaterial({
        color: "#c7d9f2",
        roughness: 0.85,
        metalness: 0.05,
      })
    );
    (
      [
        [-5.6, 1.2, -6.2, 0.9, 2.4, 0.9],
        [-4.1, 1.7, -7.0, 1.0, 3.4, 1.0],
        [-2.5, 1.0, -6.5, 0.8, 2.0, 0.8],
        [-1.0, 1.5, -7.8, 1.1, 3.0, 1.0],
        [0.6, 1.9, -8.2, 1.0, 3.8, 1.0],
        [2.2, 1.2, -7.4, 0.95, 2.4, 0.9],
        [3.6, 1.55, -7.8, 1.0, 3.1, 1.0],
        [5.2, 1.1, -7.1, 0.9, 2.2, 0.9],
      ] as const
    ).forEach(([x, y, z, w, h, d]) => {
      const tower = new THREE.Mesh(
        trackGeo(buildCtx, new THREE.BoxGeometry(w, h, d)),
        cityMat
      );
      tower.position.set(x, y, z);
      scene.add(tower);
    });

    // Primary hero subject: full realistic metallic electric-blue coupe framed cleanly on the curve
    const carRig = new THREE.Group();
    scene.add(carRig);

    const { group: blueCar, wheels } = createRealisticCarWithWheels(buildCtx, {
      bodyColor: "#236BFE",
      roofColor: "#0a1222",
      bodyMetalness: 0.56,
      bodyRoughness: 0.14,
      fastbackRoof: true,
      scale: 0.94,
    });
    carRig.add(blueCar);
    carRig.add(createContactShadow(buildCtx, 4.4, 2.2, 0.34));

    carRig.position.set(-0.45, 0.04, 0.08);
    carRig.rotation.y = 0.25;
    const baseCarRotY = carRig.rotation.y;

    const current = {
      parallaxX: 0,
      parallaxY: 0,
      tiltY: 0,
      tiltX: 0,
      glow: prefersReducedMotion ? 1 : 0.45,
    };
    let rafId = 0;

    const renderScene = () => {
      renderer.render(scene, camera);
    };

    const tick = () => {
      rafId = 0;
      const t = targetRef.current;

      const targetPX = allowMotion ? t.x * 0.26 : 0;
      const targetPY = allowMotion ? -t.y * 0.12 : 0;
      const targetTiltY = allowMotion && t.hovered ? t.x * 0.055 : 0;
      const targetTiltX = allowMotion && t.hovered ? t.y * 0.022 : 0;
      const targetGlow = 0.4 + Math.min(1, Math.max(0, t.scroll)) * 1.9;

      const factor = 0.11;
      current.parallaxX += (targetPX - current.parallaxX) * factor;
      current.parallaxY += (targetPY - current.parallaxY) * factor;
      current.tiltY += (targetTiltY - current.tiltY) * factor;
      current.tiltX += (targetTiltX - current.tiltX) * factor;
      current.glow += (targetGlow - current.glow) * factor;

      camera.position.set(
        baseCamPos.x + current.parallaxX,
        baseCamPos.y + current.parallaxY,
        baseCamPos.z
      );
      camera.lookAt(lookAtPos);

      carRig.rotation.y = baseCarRotY + current.tiltY;
      carRig.rotation.x = current.tiltX;
      wheels.forEach((w) => {
        w.rotation.z = -current.tiltY * 1.6;
      });
      routeLineMat.emissiveIntensity = current.glow;

      renderScene();

      const settled =
        Math.abs(targetPX - current.parallaxX) < 0.0008 &&
        Math.abs(targetPY - current.parallaxY) < 0.0008 &&
        Math.abs(targetTiltY - current.tiltY) < 0.0006 &&
        Math.abs(targetTiltX - current.tiltX) < 0.0006 &&
        Math.abs(targetGlow - current.glow) < 0.005;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    renderWakeRef.current = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      const width = host.clientWidth || 560;
      const height = host.clientHeight || 420;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderScene();
    };

    handleResize();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(host);
    } else {
      window.addEventListener("resize", handleResize);
    }

    return () => {
      renderWakeRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);

      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener("resize", handleResize);
      }

      disposeBuildContext(buildCtx);
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
      renderer.dispose();
      host.replaceChildren();
    };
  }, [allowMotion, prefersReducedMotion, webglUnavailable]);

  if (webglUnavailable) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#EAF2FF] text-[#236BFE]">
        <CarFront className="h-16 w-16 opacity-80" />
        <span className="font-mono text-xs uppercase tracking-wider text-[#1B5BE0]">
          The Sathi Experience
        </span>
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      className="h-full w-full"
      aria-label="3D realistic blue car on curved highway with glowing route line"
    />
  );
}
