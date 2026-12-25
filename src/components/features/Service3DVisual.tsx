"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Bike, CarFront, Compass } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  type BuildContext,
  createContactShadow,
  createRealisticBike,
  createRealisticCar,
  detectWebGLSupport,
  disposeBuildContext,
  trackGeo,
  trackMat,
} from "./mobility3dBuilders";

export type ServiceVisualVariant = "share" | "taxi" | "trips";

interface Service3DVisualProps {
  variant: ServiceVisualVariant;
  hovered: boolean;
  pointerX: number;
  pointerY: number;
}

function createTripsWorld(ctx: BuildContext): THREE.Group {
  const world = new THREE.Group();

  const basePlinth = new THREE.Mesh(
    trackGeo(ctx, new THREE.CylinderGeometry(2.35, 2.45, 0.14, 56)),
    trackMat(
      ctx,
      new THREE.MeshStandardMaterial({
        color: "#224638",
        roughness: 0.78,
        metalness: 0.08,
      })
    )
  );
  basePlinth.position.y = 0.05;
  world.add(basePlinth);

  const gridGeo = trackGeo(ctx, new THREE.PlaneGeometry(4.6, 4.6, 56, 56));
  gridGeo.rotateX(-Math.PI / 2);

  const pos = gridGeo.attributes.position;
  const colors: number[] = [];
  const valleyColor = new THREE.Color("#579c73");
  const hillColor = new THREE.Color("#366c4d");
  const rockColor = new THREE.Color("#6b7c74");

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 2.32) {
      const scale = 2.32 / r;
      x *= scale;
      z *= scale;
      pos.setX(i, x);
      pos.setZ(i, z);
    }
    const clampedR = Math.hypot(x, z);
    const rimFalloff = Math.max(0, 1 - (clampedR / 2.32) ** 3);
    const peak1 = Math.exp(-((x + 0.9) ** 2 + (z + 0.85) ** 2) / 0.95) * 1.3;
    const peak2 = Math.exp(-((x - 0.6) ** 2 + (z + 0.95) ** 2) / 0.85) * 1.45;
    const peak3 = Math.exp(-((x - 1.3) ** 2 + (z + 0.25) ** 2) / 0.75) * 0.75;
    const y = 0.12 + (peak1 + peak2 + peak3) * rimFalloff;
    pos.setY(i, y);

    const c = valleyColor.clone();
    if (y > 0.35) c.lerp(hillColor, Math.min(1, (y - 0.35) / 0.55));
    if (y > 0.9) c.lerp(rockColor, Math.min(1, (y - 0.9) / 0.45));
    colors.push(c.r, c.g, c.b);
  }
  gridGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  gridGeo.computeVertexNormals();

  world.add(
    new THREE.Mesh(
      gridGeo,
      trackMat(
        ctx,
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 0.84,
          metalness: 0.04,
        })
      )
    )
  );

  const roadCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.05, 0.24, 0.75),
    new THREE.Vector3(-0.85, 0.26, 0.45),
    new THREE.Vector3(0.35, 0.26, 0.92),
    new THREE.Vector3(1.85, 0.23, 0.55),
  ]);
  const roadPoints = roadCurve.getPoints(48);
  const roadGeo = trackGeo(
    ctx,
    new THREE.TubeGeometry(roadCurve, 48, 0.25, 8, false)
  );
  roadGeo.scale(1, 0.18, 1);
  const road = new THREE.Mesh(
    roadGeo,
    trackMat(
      ctx,
      new THREE.MeshStandardMaterial({
        color: "#222b3d",
        roughness: 0.68,
        metalness: 0.14,
      })
    )
  );
  road.position.y = 0.15;
  world.add(road);

  const trunkMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({ color: "#5b4434", roughness: 0.85 })
  );
  const foliageMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({ color: "#23573d", roughness: 0.78 })
  );
  const trunkGeo = trackGeo(ctx, new THREE.CylinderGeometry(0.03, 0.04, 0.18, 8));
  const crownGeoA = trackGeo(ctx, new THREE.ConeGeometry(0.16, 0.34, 8));
  const crownGeoB = trackGeo(ctx, new THREE.ConeGeometry(0.12, 0.26, 8));

  (
    [
      [-1.55, 0.24, -0.35],
      [-1.15, 0.42, -0.15],
      [-0.15, 0.48, -0.35],
      [0.25, 0.34, 0.18],
      [1.05, 0.38, -0.5],
      [1.5, 0.24, -0.65],
      [-0.55, 0.2, 1.2],
      [0.95, 0.18, 1.15],
    ] as const
  ).forEach(([x, y, z]) => {
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.set(x, y + 0.08, z);
    const c1 = new THREE.Mesh(crownGeoA, foliageMat);
    c1.position.set(x, y + 0.26, z);
    const c2 = new THREE.Mesh(crownGeoB, foliageMat);
    c2.position.set(x, y + 0.4, z);
    world.add(trunk, c1, c2);
  });

  const suv = createRealisticCar(ctx, {
    bodyColor: "#236BFE",
    roofColor: "#0f172a",
    fastbackRoof: false,
    scale: 0.31,
  });
  const carPos = roadPoints[25];
  const lookAhead = roadPoints[28];
  suv.position.set(carPos.x, carPos.y - 0.01, carPos.z);
  suv.rotation.y = Math.atan2(-(lookAhead.z - carPos.z), lookAhead.x - carPos.x);
  world.add(suv);

  return world;
}

export function Service3DVisual({
  variant,
  hovered,
  pointerX,
  pointerY,
}: Service3DVisualProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [webglUnavailable, setWebglUnavailable] = useState(
    () => !detectWebGLSupport()
  );

  const targetRef = useRef({ hovered: false, x: 0, y: 0 });
  const renderWakeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    targetRef.current = { hovered, x: pointerX, y: pointerY };
    renderWakeRef.current?.();
  }, [hovered, pointerX, pointerY]);

  useEffect(() => {
    if (webglUnavailable) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      const raf = window.requestAnimationFrame(() => setWebglUnavailable(true));
      return () => window.cancelAnimationFrame(raf);
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.replaceChildren(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);

    const scene = new THREE.Scene();
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(32, 1.5, 0.1, 40);
    if (variant === "share") {
      camera.position.set(3.55, 2.02, 5.15);
      camera.lookAt(0.12, 0.56, 0.18);
    } else if (variant === "taxi") {
      camera.position.set(3.35, 1.66, 4.45);
      camera.lookAt(0.05, 0.58, 0);
    } else {
      camera.position.set(3.55, 2.65, 4.25);
      camera.lookAt(0, 0.45, 0);
    }

    scene.add(new THREE.HemisphereLight("#ffffff", "#94a3b8", 0.65));
    const keyLight = new THREE.DirectionalLight("#fff8eb", 1.45);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight("#dbeafe", 0.65);
    fillLight.position.set(-5, 4, -3);
    scene.add(fillLight);

    const buildCtx: BuildContext = {
      geometries: [],
      materials: [],
      textures: [],
    };

    const subject = new THREE.Group();
    scene.add(subject);

    if (variant === "share") {
      const car = createRealisticCar(buildCtx, {
        bodyColor: "#f8fafc",
        roofColor: "#0f172a",
        fastbackRoof: true,
        scale: 0.96,
      });
      car.position.set(-0.22, 0, -0.35);
      subject.add(car);
      const carShadow = createContactShadow(buildCtx, 4.4, 2.3, 0.28);
      carShadow.position.set(-0.22, 0.01, -0.35);
      subject.add(carShadow);

      const bike = createRealisticBike(buildCtx);
      bike.position.set(0.65, 0, 0.98);
      bike.rotation.y = 0.08;
      subject.add(bike);
      const bikeShadow = createContactShadow(buildCtx, 2.2, 0.95, 0.26);
      bikeShadow.position.set(0.65, 0.01, 0.98);
      subject.add(bikeShadow);

      subject.rotation.y = -0.22;
    } else if (variant === "taxi") {
      const sedan = createRealisticCar(buildCtx, {
        bodyColor: "#eef2f7",
        roofColor: "#0f172a",
        bodyMetalness: 0.52,
        bodyRoughness: 0.16,
        fastbackRoof: true,
        taxiBeacon: true,
        scale: 1.02,
      });
      subject.add(sedan);
      subject.add(createContactShadow(buildCtx, 4.6, 2.4, 0.28));
      subject.rotation.y = -0.24;
    } else {
      subject.add(createTripsWorld(buildCtx));
      subject.add(createContactShadow(buildCtx, 5.2, 5.2, 0.24));
      subject.rotation.y = -0.18;
    }

    const baseRotY = subject.rotation.y;
    const current = { forward: 0, rotY: baseRotY, rotX: 0 };
    let rafId = 0;

    const renderScene = () => {
      renderer.render(scene, camera);
    };

    const tick = () => {
      rafId = 0;
      const target = prefersReducedMotion
        ? { hovered: false, x: 0, y: 0 }
        : targetRef.current;

      const targetForward = target.hovered ? 0.22 : 0;
      const targetRotY = baseRotY + (target.hovered ? target.x * 0.09 : 0);
      const targetRotX = target.hovered ? target.y * 0.04 : 0;

      const lerpFactor = 0.12;
      current.forward += (targetForward - current.forward) * lerpFactor;
      current.rotY += (targetRotY - current.rotY) * lerpFactor;
      current.rotX += (targetRotX - current.rotX) * lerpFactor;

      subject.position.x = current.forward * Math.cos(baseRotY);
      subject.position.z = -current.forward * Math.sin(baseRotY) * 0.5;
      subject.rotation.y = current.rotY;
      subject.rotation.x = current.rotX;

      renderScene();

      const settled =
        Math.abs(targetForward - current.forward) < 0.0008 &&
        Math.abs(targetRotY - current.rotY) < 0.0008 &&
        Math.abs(targetRotX - current.rotX) < 0.0008;

      if (!settled && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    renderWakeRef.current = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      const width = host.clientWidth || 420;
      const height = host.clientHeight || 240;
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
  }, [prefersReducedMotion, variant, webglUnavailable]);

  if (webglUnavailable) {
    const FallbackIcon =
      variant === "share" ? Bike : variant === "taxi" ? CarFront : Compass;
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white/40 text-[#236BFE]">
        <FallbackIcon className="h-14 w-14 opacity-80" />
      </div>
    );
  }

  return <div ref={hostRef} className="h-full w-full" aria-hidden="true" />;
}
