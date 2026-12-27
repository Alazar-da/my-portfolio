import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/**
 * A working model of a software stack: four machined plates (interface, API,
 * data, cloud) with light travelling between them. Drag to turn it, click a
 * plate to slide it out.
 */
export interface StackScene {
  select(layer: number): void;
  dispose(): void;
}

interface Options {
  still: boolean;
  onSelect(layer: number): void;
}

const W = 4.4;
const D = 3.2;
const BLUE = new THREE.Color(0x3a63b8);
const GOLD = new THREE.Color(0xe0a83c);

function gearShape(teeth: number, radius: number, hole: number) {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const points: [number, number][] = [
      [a, radius * 0.86],
      [a + step * 0.28, radius * 0.86],
      [a + step * 0.38, radius * 1.06],
      [a + step * 0.62, radius * 1.06],
      [a + step * 0.72, radius * 0.86],
    ];
    points.forEach(([t, r], j) => {
      const x = Math.cos(t) * r;
      const y = Math.sin(t) * r;
      if (i === 0 && j === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
  }
  shape.closePath();
  shape.holes.push(new THREE.Path().absarc(0, 0, hole, 0, Math.PI * 2, true));
  return shape;
}

export function createStack(canvas: HTMLCanvasElement, { still, onSelect }: Options): StackScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  let sharpness = Math.min(devicePixelRatio, 1.75);
  renderer.setPixelRatio(sharpness);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.42;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);

  const key = new THREE.DirectionalLight(0xdce8ff, 2.6);
  key.position.set(5, 9, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = key.shadow.camera.bottom = -5;
  key.shadow.camera.right = key.shadow.camera.top = 5;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  const rim = new THREE.PointLight(BLUE, 45, 16);
  rim.position.set(-5, 1, -3);
  scene.add(key, rim);

  const body = new THREE.MeshPhysicalMaterial({ color: 0x0b1f52, metalness: 0.3, roughness: 0.36, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8d9dbf, metalness: 0.9, roughness: 0.24 });
  const inset = new THREE.MeshStandardMaterial({ color: 0x060b18, metalness: 0.5, roughness: 0.5 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xc9973a, metalness: 0.95, roughness: 0.28 });
  // One glow material per plate, so the chosen plate can light up.
  const glows = Array.from({ length: 4 }, () => new THREE.MeshStandardMaterial({ color: 0x0a1326, emissive: BLUE, emissiveIntensity: 0.9, roughness: 0.4 }));

  const model = new THREE.Group();
  scene.add(model);
  const plates: THREE.Group[] = [];

  const add = (g: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    g.add(m);
    return m;
  };
  const box = (w: number, h: number, d: number, r = 0.04) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, h / 2.1));

  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group();
    g.userData.layer = i;
    add(g, box(W, 0.26, D, 0.1), body, 0, 0, 0);
    // light line around the front and side edges
    add(g, box(W * 0.9, 0.035, 0.03, 0.01), glows[i], 0, 0, D / 2);
    add(g, box(0.03, 0.035, D * 0.88, 0.01), glows[i], W / 2, 0, 0);
    for (const x of [-1, 1]) for (const z of [-1, 1])
      add(g, new THREE.CylinderGeometry(0.09, 0.09, 0.05, 20), steel, x * (W / 2 - 0.2), 0.15, z * (D / 2 - 0.2));
    plates.push(g);
    model.add(g);
  }

  // Interface: a raised screen layout with a live bar chart
  const bars: THREE.Mesh[] = [];
  {
    const g = plates[0];
    add(g, box(3.7, 0.06, 2.4, 0.03), inset, 0, 0.15, 0);
    add(g, box(3.4, 0.07, 0.24), steel, 0, 0.2, -0.95);
    add(g, box(0.72, 0.07, 1.65), body, -1.34, 0.2, 0.15);
    for (let k = 0; k < 4; k++) add(g, box(0.48, 0.05, 0.12), k === 0 ? glows[0] : steel, -1.34, 0.25, -0.45 + k * 0.3);
    add(g, box(1.22, 0.07, 0.62), body, -0.24, 0.2, -0.38);
    add(g, box(1.22, 0.07, 0.62), body, 1.09, 0.2, -0.38);
    add(g, new THREE.TorusGeometry(0.17, 0.05, 12, 32), steel, 1.09, 0.27, -0.38).rotation.x = Math.PI / 2;
    add(g, box(2.55, 0.07, 0.86), body, 0.42, 0.2, 0.52);
    for (let k = 0; k < 8; k++) {
      const geo = box(0.17, 1, 0.17, 0.02);
      geo.translate(0, 0.5, 0);
      bars.push(add(g, geo, k % 3 === 1 ? steel : glows[0], -0.62 + k * 0.3, 0.23, 0.56));
    }
  }

  // API: a meshing gear train
  const gears: { mesh: THREE.Mesh; speed: number }[] = [];
  {
    const g = plates[1];
    const gear = (teeth: number, x: number, z: number, speed: number, phase: number, mat: THREE.Material) => {
      const r = teeth * 0.05;
      const geo = new THREE.ExtrudeGeometry(gearShape(teeth, r, r * 0.3), { depth: 0.14, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 24 });
      const mesh = add(g, geo, mat, x, 0.17, z);
      mesh.rotation.set(-Math.PI / 2, 0, phase);
      add(g, new THREE.CylinderGeometry(r * 0.2, r * 0.2, 0.3, 24), glows[1], x, 0.24, z);
      gears.push({ mesh, speed });
    };
    gear(18, -0.95, 0.05, 0.36, 0, steel);
    gear(12, 0.55, 0.05, -0.54, Math.PI / 12, brass);
    gear(9, 1.42, -0.55, 0.72, 0.25, steel);
  }

  // Data: storage cylinders
  {
    const g = plates[2];
    for (let k = 0; k < 6; k++) {
      const x = -1.25 + (k % 3) * 1.25;
      const z = k < 3 ? -0.62 : 0.62;
      const discs = [3, 2, 3, 2, 3, 2][k];
      for (let d = 0; d < discs; d++) {
        add(g, new THREE.CylinderGeometry(0.44, 0.44, 0.13, 40), k % 2 ? body : steel, x, 0.21 + d * 0.18, z);
        add(g, new THREE.CylinderGeometry(0.4, 0.4, 0.05, 40), glows[2], x, 0.3 + d * 0.18, z);
      }
    }
  }

  // Cloud: cooling fins and server blades
  const lamps: THREE.Mesh[] = [];
  {
    const g = plates[3];
    for (let k = 0; k < 9; k++) add(g, box(0.07, 0.4, 2.3, 0.02), steel, -1.65 + k * 0.17, 0.32, 0);
    for (let k = 0; k < 3; k++) {
      add(g, box(1.65, 0.34, 0.62), body, 0.95, 0.3, -0.78 + k * 0.78);
      for (let j = 0; j < 5; j++)
        lamps.push(add(g, new THREE.SphereGeometry(0.035, 12, 8), glows[3], 0.4 + j * 0.16, 0.48, -0.78 + k * 0.78));
    }
  }

  // Requests travelling between the layers
  const packetGeo = new THREE.CapsuleGeometry(0.035, 0.16, 4, 10);
  const packetMat = new THREE.MeshBasicMaterial({ color: GOLD });
  const packets = Array.from({ length: 6 }, (_, k) => {
    const m = new THREE.Mesh(packetGeo, packetMat);
    m.position.x = (k % 2 ? 1 : -1) * (W / 2 - 0.42 - (k % 3) * 0.12);
    m.position.z = (k % 4 < 2 ? 1 : -1) * (D / 2 - 0.2);
    model.add(m);
    return { m, at: k / 6, up: k % 2 ? 1 : -1 };
  });

  let chosen = 0;
  const lift = [0, 0, 0, 0];
  let turn = -0.62;
  let turnTo = turn;
  let tilt = 0;
  let tiltTo = 0;
  let spread = still ? 1 : 0.25;
  let frame = 0;
  let visible = true;
  let last = performance.now();
  let time = 0;

  let slow = 0;

  function draw() {
    const now = performance.now();
    // On a slower machine, draw fewer pixels to keep the motion smooth.
    slow = now - last > 24 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 45 && sharpness > 1) {
      slow = 0;
      sharpness = Math.max(1, sharpness - 0.35);
      renderer.setPixelRatio(sharpness);
    }
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!still) time += dt;
    const ease = still ? 1 : 1 - Math.exp(-dt * 5);

    const scrolled = Math.min(1, scrollY / innerHeight);
    spread += (1 + scrolled * 0.4 - spread) * (still ? 1 : 1 - Math.exp(-dt * 2.4));
    turn += (turnTo + scrolled * 0.9 + Math.sin(time * 0.35) * 0.1 - turn) * ease;
    tilt += (tiltTo - tilt) * ease;
    model.rotation.set(tilt, turn, 0);
    model.position.y = Math.sin(time * 0.8) * 0.05;

    plates.forEach((p, i) => {
      const on = i === chosen;
      // Plates above the chosen one rise and those below sink, so it can be seen.
      const gap = i < chosen ? 0.62 : i > chosen ? -0.3 : 0;
      lift[i] += (gap - lift[i]) * ease;
      const slide = camera.aspect < 1 ? 0.45 : 0.8;
      p.position.y = (1.5 - i) * 1.12 * spread + lift[i];
      p.position.x += ((on ? slide : 0) - p.position.x) * ease;
      p.position.z += ((on ? 1 : 0) - p.position.z) * ease;
      glows[i].emissiveIntensity += ((on ? 1 : 0.6) - glows[i].emissiveIntensity) * ease;
      glows[i].emissive.lerp(on ? GOLD : BLUE, ease);
    });
    bars.forEach((b, i) => { b.scale.y = 0.22 + 0.2 * (1 + Math.sin(time * 0.7 + i * 0.9)); });
    gears.forEach((g) => { g.mesh.rotation.z += still ? 0 : g.speed * 0.55 * dt; });
    lamps.forEach((l, i) => l.scale.setScalar(Math.sin(time * 1.6 + i * 1.7) > -0.3 ? 1 : 0.4));
    packets.forEach((p) => {
      const t = (p.at + time * 0.13) % 1;
      p.m.position.y = p.up * (t - 0.5) * 4 * spread;
      p.m.scale.setScalar(Math.sin(t * Math.PI));
    });
    renderer.render(scene, camera);
  }

  function loop() {
    frame = 0;
    if (!visible || document.hidden) return;
    draw();
    if (!still) frame = requestAnimationFrame(loop);
  }
  const wake = () => {
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
  };

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the whole model in view in both wide and tall frames.
    const dist = Math.max(14.6, 14 / camera.aspect);
    camera.position.set(0, dist * 0.5, dist * 0.87);
    camera.lookAt(0, -0.15, 0);
    camera.updateProjectionMatrix();
    wake();
  }
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
  sight.observe(canvas);

  let from: { x: number; turn: number; moved: boolean } | null = null;
  const ray = new THREE.Raycaster();
  const hit = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
    const o = ray.intersectObjects(plates, true)[0]?.object.parent;
    return o ? (o.userData.layer as number) : -1;
  };
  const down = (e: PointerEvent) => { from = { x: e.clientX, turn: turnTo, moved: false }; };
  const move = (e: PointerEvent) => {
    if (from) {
      const dx = e.clientX - from.x;
      if (Math.abs(dx) > 5) from.moved = true;
      turnTo = from.turn + dx * 0.008;
    } else if (e.pointerType === 'mouse') {
      tiltTo = ((e.clientY / innerHeight) - 0.5) * 0.22;
      if (e.target === canvas) canvas.style.cursor = hit(e) >= 0 ? 'pointer' : 'grab';
    }
    if (still) wake();
  };
  const up = (e: PointerEvent) => {
    if (from && !from.moved && e.target === canvas) {
      const layer = hit(e);
      if (layer >= 0) onSelect(layer);
    }
    from = null;
  };
  const cancel = () => { from = null; };
  canvas.addEventListener('pointerdown', down);
  addEventListener('pointermove', move, { passive: true });
  addEventListener('pointerup', up);
  addEventListener('pointercancel', cancel);
  document.addEventListener('visibilitychange', wake);

  return {
    select(layer) { chosen = layer; wake(); },
    dispose() {
      cancelAnimationFrame(frame);
      visible = false;
      sizes.disconnect();
      sight.disconnect();
      canvas.removeEventListener('pointerdown', down);
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', cancel);
      document.removeEventListener('visibilitychange', wake);
      scene.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
      [body, steel, brass, inset, packetMat, ...glows].forEach((m) => m.dispose());
      room.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
