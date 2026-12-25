import * as THREE from "three";

export interface BuildContext {
  geometries: THREE.BufferGeometry[];
  materials: THREE.Material[];
  textures: THREE.Texture[];
}

export function detectWebGLSupport(): boolean {
  if (typeof document === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function trackGeo<T extends THREE.BufferGeometry>(
  ctx: BuildContext,
  geo: T
): T {
  ctx.geometries.push(geo);
  return geo;
}

export function trackMat<T extends THREE.Material>(
  ctx: BuildContext,
  mat: T
): T {
  ctx.materials.push(mat);
  return mat;
}

export function disposeBuildContext(ctx: BuildContext) {
  ctx.geometries.forEach((g) => g.dispose());
  ctx.materials.forEach((m) => m.dispose());
  ctx.textures.forEach((t) => t.dispose());
}

export function createContactShadow(
  ctx: BuildContext,
  width: number,
  depth: number,
  opacity = 0.3
): THREE.Mesh {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const g = canvas.getContext("2d");
  if (g) {
    const grad = g.createRadialGradient(128, 128, 12, 128, 128, 122);
    grad.addColorStop(0, `rgba(16, 24, 40, ${opacity})`);
    grad.addColorStop(0.55, `rgba(16, 24, 40, ${opacity * 0.45})`);
    grad.addColorStop(1, "rgba(16, 24, 40, 0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  ctx.textures.push(tex);
  const mat = trackMat(
    ctx,
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
    })
  );
  const plane = new THREE.Mesh(
    trackGeo(ctx, new THREE.PlaneGeometry(width, depth)),
    mat
  );
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = 0.005;
  return plane;
}

export function createAlloyWheel(
  ctx: BuildContext,
  radius: number,
  width: number
): THREE.Group {
  const wheel = new THREE.Group();

  const rubberMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({
      color: "#11161f",
      roughness: 0.78,
      metalness: 0.06,
    })
  );
  const rimMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({
      color: "#e2e8f0",
      metalness: 0.9,
      roughness: 0.18,
    })
  );
  const darkHubMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({
      color: "#1e2532",
      metalness: 0.72,
      roughness: 0.3,
    })
  );

  const tireBody = new THREE.Mesh(
    trackGeo(ctx, new THREE.CylinderGeometry(radius, radius, width * 0.86, 32)),
    rubberMat
  );
  tireBody.rotation.x = Math.PI / 2;
  wheel.add(tireBody);

  const sidewall = new THREE.Mesh(
    trackGeo(ctx, new THREE.TorusGeometry(radius * 0.76, radius * 0.24, 14, 32)),
    rubberMat
  );
  wheel.add(sidewall);

  const barrel = new THREE.Mesh(
    trackGeo(
      ctx,
      new THREE.CylinderGeometry(radius * 0.63, radius * 0.63, width * 0.92, 28)
    ),
    darkHubMat
  );
  barrel.rotation.x = Math.PI / 2;
  wheel.add(barrel);

  const spokeGeo = trackGeo(
    ctx,
    new THREE.BoxGeometry(radius * 1.16, radius * 0.095, width * 0.96)
  );
  for (let i = 0; i < 5; i++) {
    const spoke = new THREE.Mesh(spokeGeo, rimMat);
    spoke.rotation.z = (i * Math.PI) / 5;
    wheel.add(spoke);
  }

  const centerCap = new THREE.Mesh(
    trackGeo(
      ctx,
      new THREE.CylinderGeometry(radius * 0.16, radius * 0.16, width * 1.0, 18)
    ),
    rimMat
  );
  centerCap.rotation.x = Math.PI / 2;
  wheel.add(centerCap);

  return wheel;
}

export interface RealisticCarOptions {
  bodyColor: string;
  roofColor?: string;
  bodyRoughness?: number;
  bodyMetalness?: number;
  fastbackRoof?: boolean;
  taxiBeacon?: boolean;
  scale?: number;
}

export interface RealisticCarBuild {
  group: THREE.Group;
  wheels: THREE.Group[];
}

export function createRealisticCarWithWheels(
  ctx: BuildContext,
  opts: RealisticCarOptions
): RealisticCarBuild {
  const car = new THREE.Group();
  const wheels: THREE.Group[] = [];

  const paintMat = trackMat(
    ctx,
    new THREE.MeshPhysicalMaterial({
      color: opts.bodyColor,
      metalness: opts.bodyMetalness ?? 0.38,
      roughness: opts.bodyRoughness ?? 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.3,
    })
  );

  const glassMat = trackMat(
    ctx,
    new THREE.MeshPhysicalMaterial({
      color: "#0b1322",
      metalness: 0.2,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.8,
    })
  );

  const trimMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({
      color: "#141a24",
      roughness: 0.52,
      metalness: 0.3,
    })
  );

  const chromeMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({
      color: "#cbd5e1",
      metalness: 0.92,
      roughness: 0.16,
    })
  );

  const headMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({
      color: "#ffffff",
      emissive: "#bae6fd",
      emissiveIntensity: 0.95,
      roughness: 0.08,
    })
  );

  const tailMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({
      color: "#ef4444",
      emissive: "#dc2626",
      emissiveIntensity: 0.7,
      roughness: 0.2,
    })
  );

  const hull = new THREE.Shape();
  hull.moveTo(-1.82, 0.34);
  hull.lineTo(-1.5, 0.32);
  hull.absarc(-1.14, 0.34, 0.41, Math.PI, 0, true);
  hull.lineTo(0.74, 0.32);
  hull.absarc(1.16, 0.34, 0.41, Math.PI, 0, true);
  hull.lineTo(1.88, 0.36);
  hull.quadraticCurveTo(1.98, 0.62, 1.84, 0.8);
  hull.quadraticCurveTo(1.36, 0.94, 0.84, 0.96);
  hull.lineTo(-1.54, 0.98);
  hull.quadraticCurveTo(-1.86, 0.94, -1.86, 0.68);
  hull.closePath();

  const hullWidth = 1.44;
  const hullGeo = trackGeo(
    ctx,
    new THREE.ExtrudeGeometry(hull, {
      depth: hullWidth,
      bevelEnabled: true,
      bevelSize: 0.07,
      bevelThickness: 0.07,
      bevelSegments: 5,
      curveSegments: 32,
    })
  );
  hullGeo.translate(0, 0, -hullWidth / 2);
  car.add(new THREE.Mesh(hullGeo, paintMat));

  const cabin = new THREE.Shape();
  cabin.moveTo(-1.42, 0.94);
  if (opts.fastbackRoof) {
    cabin.quadraticCurveTo(-0.84, 1.38, -0.06, 1.4);
    cabin.quadraticCurveTo(0.46, 1.38, 0.86, 0.94);
  } else {
    cabin.quadraticCurveTo(-0.96, 1.44, -0.08, 1.46);
    cabin.quadraticCurveTo(0.48, 1.44, 0.86, 0.94);
  }
  cabin.closePath();

  const cabinWidth = 1.28;
  const cabinGeo = trackGeo(
    ctx,
    new THREE.ExtrudeGeometry(cabin, {
      depth: cabinWidth,
      bevelEnabled: true,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      bevelSegments: 4,
      curveSegments: 28,
    })
  );
  cabinGeo.translate(0, 0, -cabinWidth / 2);
  car.add(new THREE.Mesh(cabinGeo, glassMat));

  const underbody = new THREE.Mesh(
    trackGeo(ctx, new THREE.BoxGeometry(3.52, 0.14, 1.42)),
    trimMat
  );
  underbody.position.set(0.02, 0.27, 0);
  car.add(underbody);

  const grille = new THREE.Mesh(
    trackGeo(ctx, new THREE.BoxGeometry(0.14, 0.22, 0.96)),
    trimMat
  );
  grille.position.set(1.94, 0.52, 0);
  car.add(grille);

  const grilleBar = new THREE.Mesh(
    trackGeo(ctx, new THREE.BoxGeometry(0.16, 0.035, 0.9)),
    chromeMat
  );
  grilleBar.position.set(1.95, 0.56, 0);
  car.add(grilleBar);

  const splitter = new THREE.Mesh(
    trackGeo(ctx, new THREE.BoxGeometry(0.22, 0.055, 1.44)),
    trimMat
  );
  splitter.position.set(1.91, 0.34, 0);
  car.add(splitter);

  [-0.54, 0.54].forEach((z) => {
    const headlight = new THREE.Mesh(
      trackGeo(ctx, new THREE.BoxGeometry(0.14, 0.085, 0.34)),
      headMat
    );
    headlight.position.set(1.91, 0.72, z);
    headlight.rotation.y = z > 0 ? -0.2 : 0.2;
    car.add(headlight);

    const taillight = new THREE.Mesh(
      trackGeo(ctx, new THREE.BoxGeometry(0.12, 0.085, 0.38)),
      tailMat
    );
    taillight.position.set(-1.9, 0.82, z);
    car.add(taillight);
  });

  [-0.84, 0.84].forEach((z) => {
    const mirror = new THREE.Mesh(
      trackGeo(ctx, new THREE.BoxGeometry(0.18, 0.09, 0.16)),
      paintMat
    );
    mirror.position.set(0.64, 0.98, z);
    car.add(mirror);
  });

  (
    [
      [-1.14, -0.76],
      [-1.14, 0.76],
      [1.16, -0.76],
      [1.16, 0.76],
    ] as const
  ).forEach(([x, z]) => {
    const wheel = createAlloyWheel(ctx, 0.34, 0.22);
    wheel.position.set(x, 0.34, z);
    wheels.push(wheel);
    car.add(wheel);
  });

  if (opts.taxiBeacon) {
    const base = new THREE.Mesh(
      trackGeo(ctx, new THREE.BoxGeometry(0.28, 0.04, 0.52)),
      trimMat
    );
    base.position.set(-0.1, 1.44, 0);
    car.add(base);

    const beacon = new THREE.Mesh(
      trackGeo(ctx, new THREE.BoxGeometry(0.22, 0.09, 0.44)),
      trackMat(
        ctx,
        new THREE.MeshStandardMaterial({
          color: "#f59e0b",
          emissive: "#f59e0b",
          emissiveIntensity: 0.55,
          roughness: 0.18,
        })
      )
    );
    beacon.position.set(-0.1, 1.5, 0);
    car.add(beacon);
  }

  if (opts.scale) {
    car.scale.setScalar(opts.scale);
  }

  return { group: car, wheels };
}

export function createRealisticCar(
  ctx: BuildContext,
  opts: RealisticCarOptions
): THREE.Group {
  return createRealisticCarWithWheels(ctx, opts).group;
}

export function createRealisticBike(ctx: BuildContext): THREE.Group {
  const bike = new THREE.Group();

  const tankMat = trackMat(
    ctx,
    new THREE.MeshPhysicalMaterial({
      color: "#236BFE",
      metalness: 0.55,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    })
  );
  const frameMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({
      color: "#1e293b",
      metalness: 0.7,
      roughness: 0.34,
    })
  );
  const chromeMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({
      color: "#e2e8f0",
      metalness: 0.92,
      roughness: 0.14,
    })
  );
  const seatMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({
      color: "#111827",
      roughness: 0.8,
      metalness: 0.08,
    })
  );
  const lampMat = trackMat(
    ctx,
    new THREE.MeshStandardMaterial({
      color: "#ffffff",
      emissive: "#dbeafe",
      emissiveIntensity: 0.8,
    })
  );

  const frontWheel = createAlloyWheel(ctx, 0.31, 0.14);
  frontWheel.position.set(0.68, 0.31, 0);
  bike.add(frontWheel);

  const rearWheel = createAlloyWheel(ctx, 0.31, 0.17);
  rearWheel.position.set(-0.66, 0.31, 0);
  bike.add(rearWheel);

  const engine = new THREE.Mesh(
    trackGeo(ctx, new THREE.BoxGeometry(0.46, 0.34, 0.24)),
    frameMat
  );
  engine.position.set(0.02, 0.42, 0);
  bike.add(engine);

  const swingarm = new THREE.Mesh(
    trackGeo(ctx, new THREE.BoxGeometry(0.62, 0.08, 0.2)),
    frameMat
  );
  swingarm.position.set(-0.36, 0.34, 0);
  bike.add(swingarm);

  const tankShape = new THREE.Shape();
  tankShape.moveTo(-0.22, 0.62);
  tankShape.quadraticCurveTo(0.08, 0.92, 0.38, 0.84);
  tankShape.quadraticCurveTo(0.48, 0.72, 0.36, 0.58);
  tankShape.lineTo(-0.18, 0.56);
  tankShape.closePath();

  const tankGeo = trackGeo(
    ctx,
    new THREE.ExtrudeGeometry(tankShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      bevelSegments: 4,
    })
  );
  tankGeo.translate(0, 0, -0.14);
  bike.add(new THREE.Mesh(tankGeo, tankMat));

  const cowl = new THREE.Mesh(
    trackGeo(ctx, new THREE.BoxGeometry(0.32, 0.24, 0.24)),
    tankMat
  );
  cowl.position.set(0.54, 0.78, 0);
  cowl.rotation.z = -0.35;
  bike.add(cowl);

  const headlight = new THREE.Mesh(
    trackGeo(ctx, new THREE.SphereGeometry(0.08, 16, 12)),
    lampMat
  );
  headlight.position.set(0.68, 0.74, 0);
  headlight.scale.x = 0.6;
  bike.add(headlight);

  [-0.08, 0.08].forEach((z) => {
    const fork = new THREE.Mesh(
      trackGeo(ctx, new THREE.CylinderGeometry(0.032, 0.028, 0.68, 12)),
      chromeMat
    );
    fork.position.set(0.55, 0.58, z);
    fork.rotation.z = 0.36;
    bike.add(fork);
  });

  const bar = new THREE.Mesh(
    trackGeo(ctx, new THREE.CylinderGeometry(0.022, 0.022, 0.48, 10)),
    frameMat
  );
  bar.rotation.x = Math.PI / 2;
  bar.position.set(0.42, 0.9, 0);
  bike.add(bar);

  const saddle = new THREE.Mesh(
    trackGeo(ctx, new THREE.BoxGeometry(0.52, 0.1, 0.22)),
    seatMat
  );
  saddle.position.set(-0.34, 0.68, 0);
  saddle.rotation.z = 0.12;
  bike.add(saddle);

  const tailCowl = new THREE.Mesh(
    trackGeo(ctx, new THREE.BoxGeometry(0.34, 0.1, 0.2)),
    tankMat
  );
  tailCowl.position.set(-0.62, 0.74, 0);
  tailCowl.rotation.z = 0.24;
  bike.add(tailCowl);

  const exhaust = new THREE.Mesh(
    trackGeo(ctx, new THREE.CylinderGeometry(0.045, 0.055, 0.58, 14)),
    chromeMat
  );
  exhaust.rotation.z = 1.35;
  exhaust.position.set(-0.46, 0.34, 0.14);
  bike.add(exhaust);

  return bike;
}
