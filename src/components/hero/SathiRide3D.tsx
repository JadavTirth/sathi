"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useInViewVisibility } from "@/hooks/useInViewVisibility";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HudState {
  caption: string;
  seats: readonly [string, string, string];
}

const ROUTE_STOPS: ReadonlyArray<readonly [string, number]> = [
  ["Ahmedabad", 0],
  ["Dholera", 33.25],
  ["Sihor", 53.2],
  ["Bhavnagar", 60.9],
];

const RIDE_PLAN: ReadonlyArray<readonly [number, number, number, string]> = [
  [2.5, 60.9, 60.9, "Starting from Bhavnagar"],
  [3, 60.9, 53.2, "All three seats are open"],
  [4, 53.2, 53.2, "Sihor: passenger A takes seat 1"],
  [5, 53.2, 33.25, "Seats 2 and 3 are open"],
  [4, 33.25, 33.25, "Dholera: passenger B takes a back seat"],
  [6, 33.25, 0, "Two passengers sharing the ride"],
  [5, 0, 0, "Ahmedabad: both get off"],
];

const TOTAL_DURATION = RIDE_PLAN.reduce((sum, step) => sum + step[0], 0);

const SEAT_POSITIONS: ReadonlyArray<readonly [number, number]> = [
  [0.0, -0.36],
  [-0.8, -0.36],
  [-0.8, 0.36],
];

const SKY_KEYS: ReadonlyArray<readonly [number, string]> = [
  [0, "#9fd8ff"],
  [0.45, "#8fc8f5"],
  [0.7, "#ffb36b"],
  [0.85, "#c0607a"],
  [1, "#1b2150"],
];

const ease = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

function skyAt(progress: number): THREE.Color {
  let i = 1;
  while (i < SKY_KEYS.length - 1 && progress > SKY_KEYS[i][0]) i++;
  const [a, colorA] = SKY_KEYS[i - 1];
  const [b, colorB] = SKY_KEYS[i];
  return new THREE.Color(colorA).lerp(
    new THREE.Color(colorB),
    (progress - a) / (b - a)
  );
}

function detectWebGLSupport(): boolean {
  if (typeof document === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function SathiRide3D() {
  const { ref: visibilityRef, isVisible } = useInViewVisibility<HTMLDivElement>();
  const prefersReducedMotion = useReducedMotion();
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const fadeRef = useRef<HTMLDivElement | null>(null);
  const frameFnRef = useRef<((timeSeconds: number) => void) | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  // Start past the initial 0.8s loop cross-fade so frame 1 is immediately visible on load
  const elapsedRef = useRef(0.9);

  const [webglUnavailable, setWebglUnavailable] = useState(() => !detectWebGLSupport());
  const [hud, setHud] = useState<HudState>({
    caption: "Starting from Bhavnagar",
    seats: ["open", "open", "open"],
  });

  useEffect(() => {
    if (webglUnavailable) return;
    const host = canvasHostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      const raf = window.requestAnimationFrame(() => setWebglUnavailable(true));
      return () => window.cancelAnimationFrame(raf);
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.replaceChildren(renderer.domElement);
    rendererRef.current = renderer;

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#9fd8ff");
    scene.fog = new THREE.Fog("#9fd8ff", 24, 48);

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const hemi = new THREE.HemisphereLight("#dcecff", "#3a4a30", 0.85);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight("#fff1d6", 0.95);
    sun.castShadow = true;
    sun.shadow.mapSize.set(512, 512);
    Object.assign(sun.shadow.camera, {
      left: -12,
      right: 12,
      top: 12,
      bottom: -12,
    });
    scene.add(sun, sun.target);

    const matCache = new Map<string, THREE.MeshStandardMaterial>();
    const trackMat = (
      color: string,
      extra?: Partial<THREE.MeshStandardMaterialParameters>
    ) => {
      if (!extra) {
        const cached = matCache.get(color);
        if (cached) return cached;
      }
      const m = new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...extra });
      materials.push(m);
      if (!extra) {
        matCache.set(color, m);
      }
      return m;
    };

    const addMesh = (
      geo: THREE.BufferGeometry,
      color: string,
      x: number,
      y: number,
      z: number,
      parent: THREE.Object3D = scene,
      extra?: Partial<THREE.MeshStandardMaterialParameters>
    ) => {
      geometries.push(geo);
      const mesh = new THREE.Mesh(geo, trackMat(color, extra));
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    const addBox = (
      w: number,
      h: number,
      d: number,
      color: string,
      x: number,
      y: number,
      z: number,
      parent: THREE.Object3D = scene,
      extra?: Partial<THREE.MeshStandardMaterialParameters>
    ) => addMesh(new THREE.BoxGeometry(w, h, d), color, x, y, z, parent, extra);

    // Land, road, lane dashes, borders and trees
    addBox(130, 0.2, 50, "#5c9a58", 30, -0.2, 0);
    addBox(130, 0.1, 4, "#2b3346", 30, -0.05, 0);

    const dashGeo = new THREE.BoxGeometry(1.1, 0.02, 0.09);
    const dashMat = trackMat("#e8ecf2");
    geometries.push(dashGeo);
    for (let x = -30; x < 90; x += 2.4) {
      const dash = new THREE.Mesh(dashGeo, dashMat);
      dash.position.set(x, 0.01, 0);
      dash.receiveShadow = true;
      scene.add(dash);
    }

    [-1.9, 1.9].forEach((z) => addBox(130, 0.02, 0.09, "#f5b800", 30, 0.01, z));

    const trunkGeo = new THREE.BoxGeometry(0.18, 0.6, 0.18);
    const trunkMat = trackMat("#5b4330");
    const foliageMatA = trackMat("#2f7d5b");
    const foliageMatB = trackMat("#3f9468");
    const crownGeos = [0, 1, 2, 3].map((v) => {
      const g = new THREE.ConeGeometry(0.55 + v * 0.1, 1.4, 7);
      geometries.push(g);
      return g;
    });
    geometries.push(trunkGeo);

    for (let i = 0; i < 110; i++) {
      const x = -20 + i * 0.95;
      const z = i % 3 ? -6 - ((i * 7) % 9) : 6 + ((i * 5) % 8);
      if (z < 0 && (x < 15 || (x > 25 && x < 62))) continue;

      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.set(x, 0.3, z);
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      scene.add(trunk);

      const crown = new THREE.Mesh(
        crownGeos[i % 4],
        i % 2 ? foliageMatA : foliageMatB
      );
      crown.position.set(x, 1.3, z);
      crown.castShadow = true;
      crown.receiveShadow = true;
      scene.add(crown);
    }

    const addStopLabel = (text: string, x: number, y: number, z: number) => {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 96;
      const g = c.getContext("2d");
      if (g) {
        g.font = "600 52px system-ui, sans-serif";
        g.textAlign = "center";
        g.fillStyle = "#ffffff";
        g.fillText(text, 256, 66);
      }
      const tex = new THREE.CanvasTexture(c);
      textures.push(tex);
      const spriteMat = new THREE.SpriteMaterial({ map: tex, fog: false });
      materials.push(spriteMat);
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set(x, y, z);
      sprite.scale.set(4, 0.75, 1);
      scene.add(sprite);
    };

    const milestoneTopGeo = new THREE.CylinderGeometry(
      0.45,
      0.45,
      0.35,
      24,
      1,
      false,
      Math.PI / 2,
      Math.PI
    );
    geometries.push(milestoneTopGeo);
    const milestoneBaseGeo = new THREE.BoxGeometry(0.9, 0.9, 0.35);
    geometries.push(milestoneBaseGeo);
    const milestoneWhiteMat = trackMat("#f4f4ee");
    const milestoneYellowMat = trackMat("#f5b800");

    ROUTE_STOPS.forEach(([name, x]) => {
      const base = new THREE.Mesh(milestoneBaseGeo, milestoneWhiteMat);
      base.position.set(x + 1.8, 0.45, -3.6);
      base.castShadow = true;
      base.receiveShadow = true;
      scene.add(base);

      const top = new THREE.Mesh(milestoneTopGeo, milestoneYellowMat);
      top.position.set(x + 1.8, 0.9, -3.6);
      top.rotation.x = -Math.PI / 2;
      top.castShadow = true;
      top.receiveShadow = true;
      scene.add(top);

      addStopLabel(name, x + 1.8, 2.1, -3.6);
    });

    const createPerson = (shirtColor: string, parent: THREE.Object3D) => {
      const group = new THREE.Group();
      parent.add(group);
      addMesh(new THREE.CylinderGeometry(0.17, 0.23, 0.55, 12), shirtColor, 0, 0.28, 0, group);
      addMesh(new THREE.SphereGeometry(0.18, 16, 12), "#c98e68", 0, 0.74, 0, group);
      return group;
    };

    // Open-top convertible car so seats and rider handoff stay clearly visible
    const car = new THREE.Group();
    scene.add(car);

    const paint = new THREE.MeshStandardMaterial({
      color: "#e5484d",
      roughness: 0.25,
      metalness: 0.45,
    });
    materials.push(paint);

    const addSolid = (
      shape: THREE.Shape,
      depth: number,
      z: number,
      mat: THREE.Material
    ) => {
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelSize: 0.05,
        bevelThickness: 0.05,
        bevelSegments: 4,
        curveSegments: 24,
      });
      geometries.push(geo);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.z = z;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      car.add(mesh);
      return mesh;
    };

    const side = new THREE.Shape();
    side.moveTo(-1.7, 0.42);
    side.lineTo(-1.5, 0.38);
    side.absarc(-1.05, 0.38, 0.45, Math.PI, 0, true);
    side.lineTo(0.6, 0.38);
    side.absarc(1.05, 0.38, 0.45, Math.PI, 0, true);
    side.lineTo(1.72, 0.42);
    side.quadraticCurveTo(1.85, 0.75, 1.45, 0.86);
    side.quadraticCurveTo(1, 0.98, 0.65, 1);
    side.quadraticCurveTo(-0.3, 0.9, -1.2, 1.02);
    side.quadraticCurveTo(-1.75, 1.05, -1.72, 0.7);
    addSolid(side, 0.14, -0.82, paint);
    addSolid(side, 0.14, 0.68, paint);

    addBox(3, 0.14, 1.4, "#1b2233", 0, 0.45, 0, car);

    const addPanel = (draw: (p: THREE.Shape) => void) => {
      const p = new THREE.Shape();
      draw(p);
      addSolid(p, 1.36, -0.68, paint);
    };
    addPanel((p) => {
      p.moveTo(0.75, 0.5);
      p.lineTo(1.7, 0.5);
      p.quadraticCurveTo(1.8, 0.75, 1.4, 0.84);
      p.lineTo(0.75, 0.96);
    });
    addPanel((p) => {
      p.moveTo(-1.68, 0.5);
      p.lineTo(-1.15, 0.5);
      p.lineTo(-1.15, 0.98);
      p.quadraticCurveTo(-1.7, 1, -1.68, 0.5);
    });

    const glass = addBox(0.05, 0.48, 1.45, "#9fe0ff", 0.66, 1.22, 0, car, {
      transparent: true,
      opacity: 0.35,
    });
    glass.rotation.z = 0.4;

    [-0.75, 0.75].forEach((z) => {
      const pillar = addBox(0.07, 0.54, 0.07, "#1b2233", 0.66, 1.22, z, car);
      pillar.rotation.z = 0.4;
      addBox(0.2, 0.12, 0.16, "#e5484d", 0.72, 1.05, z * 1.3, car);
    });
    addBox(0.07, 0.07, 1.55, "#1b2233", 0.555, 1.47, 0, car);

    const steeringWheel = addMesh(
      new THREE.TorusGeometry(0.16, 0.03, 8, 24),
      "#10141f",
      0.55,
      1.05,
      0.38,
      car
    );
    steeringWheel.rotation.y = Math.PI / 2;

    const createGlowMat = (color: string) => {
      const m = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.3,
      });
      materials.push(m);
      return m;
    };

    const headMat = createGlowMat("#fff3b0");
    const tailMat = createGlowMat("#ff2d2d");
    const headGeo = new THREE.SphereGeometry(0.13, 16, 12);
    const tailGeo = new THREE.BoxGeometry(0.08, 0.12, 0.34);
    geometries.push(headGeo, tailGeo);

    [-0.5, 0.5].forEach((z) => {
      const h = new THREE.Mesh(headGeo, headMat);
      h.position.set(1.72, 0.68, z);
      h.scale.x = 0.5;
      car.add(h);

      const t = new THREE.Mesh(tailGeo, tailMat);
      t.position.set(-1.75, 0.75, z);
      car.add(t);
    });

    const beam = new THREE.SpotLight("#ffe9a8", 0, 14, 0.5, 0.6);
    beam.position.set(1.7, 0.9, 0);
    beam.target.position.set(7, 0, 0);
    car.add(beam, beam.target);

    const wheels: THREE.Group[] = [];
    (
      [
        [-1.05, -0.82],
        [-1.05, 0.82],
        [1.05, -0.82],
        [1.05, 0.82],
      ] as const
    ).forEach(([x, z]) => {
      const wheel = new THREE.Group();
      wheel.position.set(x, 0.38, z);
      car.add(wheel);
      wheels.push(wheel);
      addMesh(new THREE.TorusGeometry(0.27, 0.11, 12, 32), "#10141f", 0, 0, 0, wheel);
      const hub = addMesh(
        new THREE.CylinderGeometry(0.2, 0.2, 0.18, 24),
        "#cfd8e6",
        0,
        0,
        0,
        wheel
      );
      hub.rotation.x = Math.PI / 2;
      for (let k = 0; k < 3; k++) {
        const spoke = addBox(0.38, 0.05, 0.21, "#59657a", 0, 0, 0, wheel);
        spoke.rotation.z = (k * Math.PI) / 3;
      }
    });

    [...SEAT_POSITIONS, [0, 0.36] as const].forEach(([x, z]) => {
      addBox(0.16, 0.6, 0.5, "#f2e3c9", x - 0.28, 1, z, car);
      addBox(0.45, 0.14, 0.5, "#f2e3c9", x, 0.6, z, car);
    });

    const driver = createPerson("#3b4a6b", car);
    driver.position.set(0, 0.65, 0.36);

    // City skyline, streetlights, windmills, hills, temple, houses & sea
    const litMat = createGlowMat("#ffd27a");
    const addLamp = (w: number, h: number, d: number, x: number, y: number, z: number) => {
      const g = new THREE.BoxGeometry(w, h, d);
      geometries.push(g);
      const m = new THREE.Mesh(g, litMat);
      m.position.set(x, y, z);
      scene.add(m);
    };

    for (let i = 0; i < 14; i++) {
      const x = -12 + i * 1.9;
      const h = 2 + ((i * 7) % 5) * 0.7;
      const z = -7 - (i % 3) * 1.5;
      addBox(1.4, h, 1.4, ["#c9b8a6", "#9fb0c6", "#d9a07e"][i % 3], x, h / 2, z);
      for (let y = 0.6; y < h - 0.3; y += 0.7) {
        [-0.35, 0.35].forEach((offset) => addLamp(0.3, 0.3, 0.04, x + offset, y, z + 0.72));
      }
    }

    for (let x = -8; x < 72; x += 6) {
      addBox(0.09, 2, 0.09, "#8b96a8", x, 1, -2.6);
      addLamp(0.4, 0.12, 0.25, x, 2, -2.45);
    }

    const blades: THREE.Group[] = [];
    [27, 33, 39, 44].forEach((x, i) => {
      const z = -8 - (i % 2) * 2;
      addBox(0.18, 4, 0.18, "#e8ecf2", x, 2, z);
      const rotor = new THREE.Group();
      rotor.position.set(x, 4, z + 0.2);
      scene.add(rotor);
      blades.push(rotor);
      for (let k = 0; k < 3; k++) {
        const arm = new THREE.Group();
        arm.rotation.z = k * 2.094;
        rotor.add(arm);
        addBox(0.14, 1.6, 0.05, "#ffffff", 0, 0.8, 0, arm);
      }
    });

    (
      [
        [48, 4, 3],
        [53, 5, 4.5],
        [58, 4, 2.6],
      ] as const
    ).forEach(([x, r, h]) =>
      addMesh(new THREE.ConeGeometry(r, h, 7), "#8a7a55", x, h / 2, -13)
    );
    addBox(1, 0.8, 1, "#f4ecd8", 53, 4.5, -13);
    addMesh(new THREE.ConeGeometry(0.6, 1.2, 8), "#e8742c", 53, 5.5, -13);

    for (let i = 0; i < 7; i++) {
      const x = 59 + i * 2;
      const z = -7 - (i % 2) * 2;
      addBox(1.3, 1.1, 1.2, "#e9d8c3", x, 0.55, z);
      const roof = addMesh(
        new THREE.ConeGeometry(1.1, 0.8, 4),
        "#b5523b",
        x,
        1.5,
        z
      );
      roof.rotation.y = 0.785;
      addLamp(0.3, 0.4, 0.04, x, 0.55, z + 0.62);
    }

    addBox(30, 0.05, 9, "#3a8fc4", 70, -0.07, -15);

    // Oncoming truck
    const truck = new THREE.Group();
    scene.add(truck);
    addBox(2.2, 1, 1.1, "#f5a524", 0.5, 0.85, 0, truck);
    addBox(0.8, 0.8, 1.1, "#2f6fde", -1.1, 0.75, 0, truck);
    [-1.1, 0.1, 1.1].forEach((x) =>
      [-0.55, 0.55].forEach((z) => {
        const tw = addMesh(
          new THREE.CylinderGeometry(0.26, 0.26, 0.16, 16),
          "#10141f",
          x,
          0.26,
          z,
          truck
        );
        tw.rotation.x = Math.PI / 2;
      })
    );

    // Sun orb & dusk stars
    const orbGeo = new THREE.SphereGeometry(1.1, 24, 16);
    const orbMat = new THREE.MeshBasicMaterial({ color: "#fff1a8", fog: false });
    geometries.push(orbGeo);
    materials.push(orbMat);
    const orb = new THREE.Mesh(orbGeo, orbMat);
    scene.add(orb);

    const starGeo = new THREE.BufferGeometry();
    const starPositions: number[] = [];
    for (let i = 0; i < 220; i++) {
      starPositions.push(((i * 37) % 100) - 50, 4 + ((i * 53) % 23), -30 - (i % 9));
    }
    starGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(starPositions, 3)
    );
    const starMat = new THREE.PointsMaterial({
      color: "#ffffff",
      size: 0.14,
      transparent: true,
      fog: false,
    });
    geometries.push(starGeo);
    materials.push(starMat);
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const passengerA = createPerson("#f5b800", scene);
    const passengerB = createPerson("#2fce8a", scene);

    const placeRider = (
      rider: THREE.Group,
      stopX: number,
      seatIndex: number,
      k: number
    ) => {
      const e = ease(clamp01(k));
      const [sx, sz] = SEAT_POSITIONS[seatIndex];
      rider.position.set(
        THREE.MathUtils.lerp(stopX - seatIndex * 0.8, car.position.x - sx, e),
        THREE.MathUtils.lerp(0, 0.65, e) + Math.sin(e * Math.PI) * 0.7,
        THREE.MathUtils.lerp(3, car.position.z - sz, e)
      );
    };

    const warmSun = new THREE.Color("#ff8a4a");
    const warmOrb = new THREE.Color("#ff6a3d");
    let shownKey = "";

    const renderFrame = (timeSeconds: number) => {
      const tMod = ((timeSeconds % TOTAL_DURATION) + TOTAL_DURATION) % TOTAL_DURATION;
      let t = tMod;
      let i = 0;
      while (i < RIDE_PLAN.length - 1 && t > RIDE_PLAN[i][0]) {
        t -= RIDE_PLAN[i][0];
        i++;
      }

      const [duration, fromX, toX, caption] = RIDE_PLAN[i];
      const carX = THREE.MathUtils.lerp(fromX, toX, ease(t / duration));
      car.position.set(
        carX,
        fromX === toX ? 0 : Math.sin(timeSeconds * 14) * 0.012,
        0.95
      );
      car.rotation.y = Math.PI;
      wheels.forEach((w) => {
        w.rotation.z = carX / 0.36;
      });

      const kA = i < 2 ? 0 : i === 2 ? (t - 0.8) / 2 : i < 6 ? 1 : 1 - (t - 0.8) / 2;
      const kB = i < 4 ? 0 : i === 4 ? (t - 0.8) / 2 : i < 6 ? 1 : 1 - (t - 1.4) / 2;
      placeRider(passengerA, i < 6 ? 53.2 : 0, 0, kA);
      placeRider(passengerB, i < 6 ? 33.25 : 0, 1, kB);

      const seats: readonly [string, string, string] = [
        kA >= 1 ? "Passenger A" : "open",
        kB >= 1 ? "Passenger B" : "open",
        "open",
      ];

      const nextKey = `${caption}|${seats.join(",")}`;
      if (nextKey !== shownKey) {
        shownKey = nextKey;
        setHud({ caption, seats });
      }

      const p = clamp01(1 - carX / 60.9);
      const dusk = clamp01((p - 0.55) / 0.45);
      const sky = skyAt(p);
      if (scene.background instanceof THREE.Color) scene.background.copy(sky);
      if (scene.fog instanceof THREE.Fog) scene.fog.color.copy(sky);

      hemi.intensity = THREE.MathUtils.lerp(0.85, 0.35, dusk);
      sun.intensity = THREE.MathUtils.lerp(1, 0.2, dusk);
      sun.color.set("#fff1d6").lerp(warmSun, clamp01((p - 0.4) / 0.4));

      litMat.emissiveIntensity = headMat.emissiveIntensity = THREE.MathUtils.lerp(
        0.1,
        1.4,
        dusk
      );
      tailMat.emissiveIntensity = THREE.MathUtils.lerp(0.2, 1, dusk);
      beam.intensity = dusk * 3;
      starMat.opacity = clamp01((p - 0.82) / 0.18);

      orb.position.set(carX + 13 - p * 9, THREE.MathUtils.lerp(9, 0.5, p * p), -24);
      orbMat.color.set("#fff1a8").lerp(warmOrb, p);
      stars.position.x = carX;

      blades.forEach((rotor) => {
        rotor.rotation.z = -timeSeconds * 1.6;
      });
      truck.position.set(((timeSeconds * 7) % 95) - 15, 0, -0.95);
      truck.rotation.y = Math.PI;

      if (fadeRef.current) {
        const fadeOpacity = prefersReducedMotion
          ? 0
          : Math.max(
              clamp01(1 - tMod / 0.8),
              clamp01((tMod - TOTAL_DURATION + 0.8) / 0.8)
            );
        fadeRef.current.style.opacity = String(fadeOpacity);
      }

      const far = Math.max(1, 1.35 / Math.max(0.5, camera.aspect));
      camera.position.set(carX - 5 * far, 7 * far, 11 * far);
      camera.lookAt(carX - 0.6, 0.2, -0.6);
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.near = 24 * far;
        scene.fog.far = 48 * far;
      }
      sun.position.set(carX + 4, 10, 6);
      sun.target.position.set(carX, 0, 0);

      renderer.render(scene, camera);
    };

    frameFnRef.current = renderFrame;

    const handleResize = () => {
      const width = host.clientWidth || 640;
      const height = host.clientHeight || 460;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderFrame(prefersReducedMotion ? 5 : elapsedRef.current);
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
      renderer.setAnimationLoop(null);
      frameFnRef.current = null;
      rendererRef.current = null;

      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener("resize", handleResize);
      }

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      host.replaceChildren();
    };
  }, [prefersReducedMotion, webglUnavailable]);

  useEffect(() => {
    const renderer = rendererRef.current;
    const renderFrame = frameFnRef.current;
    if (!renderer || !renderFrame) return;

    if (prefersReducedMotion) {
      renderer.setAnimationLoop(null);
      renderFrame(5);
      return;
    }

    if (!isVisible) {
      renderer.setAnimationLoop(null);
      return;
    }

    let lastTimestamp = performance.now();
    renderer.setAnimationLoop((now) => {
      const delta = Math.min(0.1, Math.max(0, (now - lastTimestamp) / 1000));
      lastTimestamp = now;
      elapsedRef.current = (elapsedRef.current + delta) % TOTAL_DURATION;
      renderFrame(elapsedRef.current);
    });

    return () => {
      renderer.setAnimationLoop(null);
    };
  }, [isVisible, prefersReducedMotion, webglUnavailable]);

  if (webglUnavailable) {
    return (
      <div
        className="relative flex h-[400px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#081121] p-5 text-white sm:h-[460px] sm:p-6 lg:h-[520px]"
        aria-label="Segment-based carpooling corridor summary from Bhavnagar to Ahmedabad"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-md border border-white/15 bg-[#081121]/80 px-2.5 py-1 text-xs font-medium text-white/95">
            Bhavnagar → Sihor → Dholera → Ahmedabad
          </span>
          <span className="rounded-md border border-white/15 bg-[#081121]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#72C8FF]">
            Demo data
          </span>
        </div>
        <div className="space-y-2 text-center">
          <p className="text-base font-semibold text-white sm:text-lg">
            Passenger A (Bhavnagar → Sihor) &amp; Passenger B (Sihor → Ahmedabad)
          </p>
          <p className="text-xs text-[#94A3B8]">
            3D preview unavailable in this browser; Seat 1 is shared across
            non-overlapping segments while Seats 2 and 3 stay open.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span className="rounded-lg bg-[#16243f] px-3 py-1.5 text-xs font-medium text-[#ffd75e]">
            Seat 1: A → B handoff at Sihor
          </span>
          <span className="rounded-lg bg-[#16243f] px-3 py-1.5 text-xs font-medium text-[#6ee7a8]">
            Seat 2: open
          </span>
          <span className="rounded-lg bg-[#16243f] px-3 py-1.5 text-xs font-medium text-[#6ee7a8]">
            Seat 3: open
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={visibilityRef}
      className="relative h-[400px] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#081121] text-white sm:h-[460px] lg:h-[520px]"
      aria-label="3D animation of segment-based carpooling from Bhavnagar to Ahmedabad"
    >
      <div ref={canvasHostRef} className="h-full w-full" />

      {/* Loop fade overlay matching standalone animation */}
      <div
        ref={fadeRef}
        className="pointer-events-none absolute inset-0 bg-[#081121] opacity-0"
      />

      {/* Top corridor & demo badge */}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
        <span className="rounded-md border border-white/15 bg-[#081121]/80 px-2.5 py-1 text-xs font-medium text-white/95">
          Bhavnagar → Sihor → Dholera → Ahmedabad
        </span>
        <span className="rounded-md border border-white/15 bg-[#081121]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#72C8FF]">
          Demo data
        </span>
      </div>

      {/* Bottom live caption & seat pills */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 px-3 pb-3 pt-10 text-center sm:px-4 sm:pb-4"
        style={{ background: "linear-gradient(transparent, rgba(8,17,33,.85))" }}
      >
        <p
          aria-live="polite"
          className="mb-2.5 text-[15px] font-semibold text-white sm:text-lg"
        >
          {hud.caption}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {hud.seats.map((status, idx) => (
            <span
              key={idx}
              className={`rounded-lg bg-[#16243f] px-3 py-1.5 text-xs font-medium sm:text-[13px] ${
                status === "open" ? "text-[#6ee7a8]" : "text-[#ffd75e]"
              }`}
            >
              Seat {idx + 1}: {status}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
