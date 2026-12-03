/**
 * System Map: a solid, lit 3D walk-in cold room (Three.js), loaded only when the
 * map scrolls near the screen.
 *   cutaway room (insulated panels, glass side) with evaporator, storage racks and a ULT freezer
 *   outside: compressor, condensing unit with a spinning fan, controller, solar supply
 *   refrigerant glows through the pipes, coloured by state:
 *     rose = hot vapour, amber = liquid, teal = cold mix / cold vapour
 *   in front: two floating screens (fault detector, explainable AI)
 * HTML markers (kept accessible) are moved onto their parts every frame; the
 * selected part glows and a ring marks it on the floor. Drag to turn; it sways
 * when idle. Pauses off-screen; one still frame for reduced motion.
 */
import {
  ACESFilmicToneMapping, AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CurvePath,
  CylinderGeometry, DirectionalLight, DoubleSide, Group, HemisphereLight, InstancedMesh, LineCurve3, Material, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, Object3D, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator,
  Points, PointsMaterial, RingGeometry, Scene, ShadowMaterial, SphereGeometry, Sprite, SpriteMaterial, SRGBColorSpace, TorusGeometry, TubeGeometry,
  Vector3, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

type State = 'hot' | 'liq' | 'cold';
type Kind = 'panel' | 'trim' | 'slab' | 'pad' | 'metal' | 'dark' | 'white' | 'glass' | 'carton' | 'solar';
const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
const cssVar = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const isLight = () => document.documentElement.dataset.theme === 'light';

// surface colours per theme
const PALETTE: Record<Kind, [string, string, number, number]> = {
  //        light      dark      roughness metalness
  panel: ['#dfe6ee', '#9aa7b6', 0.55, 0.05],
  trim: ['#8e9aa8', '#5d6a7a', 0.4, 0.3],
  slab: ['#aeb8c4', '#2b333e', 0.9, 0],
  pad: ['#b4bdc8', '#252c36', 0.95, 0],
  metal: ['#aab4c0', '#8f9baa', 0.35, 0.6],
  dark: ['#3b4552', '#1d242d', 0.55, 0.4],
  white: ['#ffffff', '#c9d2dc', 0.3, 0.1],
  glass: ['#9fd8d2', '#7fe7dc', 0.05, 0],
  carton: ['#e4c095', '#8a7356', 0.85, 0],
  solar: ['#1e3a5f', '#1b3150', 0.25, 0.5],
};

// ---------------- layout (metres; y up). Room on the left, plant outside on the right ----------------
const ROOM = { x0: -4, x1: 0.6, z0: -2, z1: 2, h: 2.6 };
const CIRCUIT: [Vector3, State][] = [
  [v(2.0, 0.95, 0.9), 'hot'], // compressor discharge
  [v(2.0, 1.4, 0.9), 'hot'],
  [v(2.35, 1.4, 0.9), 'hot'],
  [v(2.35, 1.4, 0.55), 'hot'],
  ...Array.from({ length: 9 }, (_, k) => [v(2.35 + k * 0.19, k % 2 ? 0.35 : 1.0, 0.55), k < 4 ? 'hot' : 'liq'] as [Vector3, State]), // condenser coil
  [v(4.25, 1.0, 0.55), 'liq'],
  [v(4.25, 1.0, -1.25), 'liq'],
  [v(4.25, 2.4, -1.25), 'liq'],
  [v(0.05, 2.4, -1.25), 'cold'], // expansion valve: the liquid flashes cold
  [v(-0.75, 2.27, -1.38), 'cold'],
  [v(-2.65, 2.27, -1.38), 'cold'], // evaporator coil
  [v(-2.65, 2.02, -1.38), 'cold'],
  [v(-0.75, 2.02, -1.38), 'cold'],
  [v(1.15, 2.02, -1.38), 'cold'], // suction line back to the compressor
  [v(1.15, 0.5, -1.38), 'cold'],
  [v(1.15, 0.5, 0.9), 'cold'],
  [v(1.66, 0.5, 0.9), 'hot'], // compression
];
const ANCHORS: Record<string, Vector3> = {
  compressor: v(2.0, 1.2, 0.9),
  condenser: v(3.15, 1.6, -0.2),
  valve: v(0.05, 2.7, -1.25),
  evaporator: v(-1.7, 2.62, -1.6),
  detector: v(-2.8, 2.3, 2.62),
  xai: v(-0.9, 2.3, 2.62),
  mpc: v(0.78, 1.85, 1.1),
  power: v(5.3, 1.45, 1.5),
};

export function mountColdRoom(canvas: HTMLCanvasElement, stage: HTMLElement, spots: Map<string, HTMLElement>) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    stage.dataset.fallback = 'true';
    return;
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  const target = v(0.6, 1.05, 0.15);

  // ---------- materials: every mesh gets its own, so a part can glow on its own ----------
  const surfaces: [MeshStandardMaterial, Kind][] = [];
  const mat = (k: Kind) => {
    const [, , r, m] = PALETTE[k];
    const s = new MeshStandardMaterial({ roughness: r, metalness: m });
    if (k === 'glass') Object.assign(s, { transparent: true, opacity: 0.1, depthWrite: false, side: DoubleSide });
    surfaces.push([s, k]);
    return s;
  };
  const accents: [{ color: Color }, string][] = [];
  const accent = (n: string, opacity = 1) => {
    const m = new MeshBasicMaterial({ color: new Color(cssVar(n)), transparent: opacity < 1, opacity, toneMapped: false });
    accents.push([m, n]);
    return m;
  };
  const stateVar = (s: State) => (s === 'hot' ? '--s4' : s === 'liq' ? '--s2' : '--s1');
  const pipeMats: [MeshStandardMaterial, State][] = [];

  const add = (parent: Object3D, geo: BufferGeometry, material: Material, x: number, y: number, z: number, cast = true) => {
    const m = new Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = cast; m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = (parent: Object3D, w: number, h: number, d: number, k: Kind | Material, x: number, y: number, z: number, cast = true) =>
    add(parent, new BoxGeometry(w, h, d), typeof k === 'string' ? mat(k) : k, x, y, z, cast);
  const parts: Record<string, Group> = {};
  const part = (key: string) => { const g = new Group(); scene.add(g); parts[key] = g; return g; };

  // ---------- lights ----------
  const hemi = new HemisphereLight(0xffffff, 0x445566, 0.8);
  scene.add(hemi);
  const sun = new DirectionalLight(0xffffff, 2.2);
  sun.position.set(5, 10, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 });
  sun.shadow.bias = -0.0004;
  sun.shadow.radius = 4;
  scene.add(sun);
  const shadowMat = new ShadowMaterial({ opacity: 0.4 });
  const ground = new Mesh(new PlaneGeometry(30, 30), shadowMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // ---------- the cold room (cutaway: back + left walls, glass side, open front and roof) ----------
  const room = new Group();
  scene.add(room);
  box(room, ROOM.x1 - ROOM.x0 + 0.2, 0.14, ROOM.z1 - ROOM.z0 + 0.2, 'slab', (ROOM.x0 + ROOM.x1) / 2, 0.07, 0, false);
  const WT = 0.12, PW = 1.12; // wall thickness, panel width
  for (let x = ROOM.x0; x < ROOM.x1 - 0.01; x += PW) { const w = Math.min(PW, ROOM.x1 - x) - 0.02; box(room, w, ROOM.h, WT, 'panel', x + w / 2 + 0.01, ROOM.h / 2 + 0.14, ROOM.z0); }
  for (let z = ROOM.z0; z < ROOM.z1 - 0.01; z += PW) { const d = Math.min(PW, ROOM.z1 - z) - 0.02; box(room, WT, ROOM.h, d, 'panel', ROOM.x0, ROOM.h / 2 + 0.14, z + d / 2 + 0.01); }
  box(room, ROOM.x1 - ROOM.x0 + WT, 0.08, WT + 0.04, 'trim', (ROOM.x0 + ROOM.x1) / 2, ROOM.h + 0.18, ROOM.z0);
  box(room, WT + 0.04, 0.08, ROOM.z1 - ROOM.z0, 'trim', ROOM.x0, ROOM.h + 0.18, 0);
  box(room, WT + 0.04, ROOM.h + 0.08, WT + 0.04, 'trim', ROOM.x0, ROOM.h / 2 + 0.14, ROOM.z1);
  add(room, new PlaneGeometry(ROOM.z1 - ROOM.z0, ROOM.h), mat('glass'), ROOM.x1, ROOM.h / 2 + 0.14, 0, false).rotation.y = Math.PI / 2;
  box(room, 0.06, 0.08, ROOM.z1 - ROOM.z0, 'trim', ROOM.x1, 0.18, 0);
  box(room, 0.06, 0.08, ROOM.z1 - ROOM.z0, 'trim', ROOM.x1, ROOM.h + 0.14, 0);
  box(room, 0.06, ROOM.h, 0.06, 'trim', ROOM.x1, ROOM.h / 2 + 0.14, ROOM.z1);
  box(room, 0.06, 2.1, 0.06, 'trim', ROOM.x1, 1.19, 0.3);
  box(room, 0.06, 2.1, 0.06, 'trim', ROOM.x1, 1.19, 1.4);
  box(room, 0.06, 0.06, 1.1, 'trim', ROOM.x1, 2.24, 0.85);
  const rack = (x: number, z: number) => {
    for (const [dx, dz] of [[-0.55, -0.25], [0.55, -0.25], [-0.55, 0.25], [0.55, 0.25]]) box(room, 0.04, 1.7, 0.04, 'metal', x + dx, 0.99, z + dz);
    for (const y of [0.45, 1.0, 1.55]) {
      box(room, 1.14, 0.03, 0.54, 'metal', x, y, z);
      for (let i = 0; i < 3; i++) if ((i + Math.round(y * 10)) % 4) box(room, 0.32, 0.26, 0.4, 'carton', x - 0.38 + i * 0.38, y + 0.15, z);
    }
  };
  rack(-1.6, 0.9);
  rack(-1.6, -0.2);

  // ---------- evaporator ----------
  const evap = part('evaporator');
  box(evap, 1.95, 0.5, 0.5, 'white', -1.7, 2.15, -1.68);
  box(evap, 1.85, 0.36, 0.02, 'dark', -1.7, 2.15, -1.42, false);
  const evapFans: Group[] = [];
  for (const fx of [-2.25, -1.15]) {
    const f = new Group(); f.position.set(fx, 2.15, -1.405); evap.add(f);
    add(f, new TorusGeometry(0.15, 0.012, 8, 32), mat('metal'), 0, 0, 0, false);
    const blades = new Group(); f.add(blades); evapFans.push(blades);
    for (let b = 0; b < 4; b++) {
      const m = add(blades, new BoxGeometry(0.05, 0.13, 0.01), mat('metal'), 0, 0, 0, false);
      m.position.set(Math.sin((b * Math.PI) / 2) * 0.065, Math.cos((b * Math.PI) / 2) * 0.065, 0); m.rotation.z = (-b * Math.PI) / 2;
    }
  }

  // ---------- ULT freezer with twin probes ----------
  const det = part('detector');
  box(det, 0.95, 2.0, 0.85, 'white', -3.25, 1.14, -0.95);
  box(det, 0.88, 0.012, 0.012, 'trim', -3.25, 1.45, -0.52, false);
  box(det, 0.04, 0.5, 0.05, 'metal', -2.88, 1.2, -0.5);
  add(det, new PlaneGeometry(0.22, 0.12), accent('--s1'), -3.42, 1.9, -0.519, false);
  const probes = [0.95, 0.72].map((y) => add(det, new SphereGeometry(0.045, 16, 12), accent('--s1'), -3.5, y, -0.5, false));

  // ---------- outside: pad, condensing unit, compressor ----------
  box(scene, 3.4, 0.1, 3.0, 'pad', 3.0, 0.05, 0, false);
  const cond = part('condenser');
  box(cond, 2.0, 1.2, 1.3, 'metal', 3.15, 0.7, -0.2);
  for (let i = 0; i < 9; i++) box(cond, 1.8, 0.03, 0.02, 'dark', 3.15, 0.25 + i * 0.105, 0.455, false);
  add(cond, new CylinderGeometry(0.46, 0.46, 0.04, 40), mat('dark'), 3.15, 1.31, -0.2, false);
  add(cond, new TorusGeometry(0.47, 0.025, 10, 48), mat('metal'), 3.15, 1.34, -0.2).rotation.x = Math.PI / 2;
  const condFan = new Group(); condFan.position.set(3.15, 1.35, -0.2); cond.add(condFan);
  for (let b = 0; b < 3; b++) {
    const a = (b / 3) * Math.PI * 2;
    const m = add(condFan, new BoxGeometry(0.4, 0.015, 0.13), mat('metal'), Math.cos(a) * 0.2, 0, -Math.sin(a) * 0.2, false);
    m.rotation.y = a;
  }
  add(condFan, new CylinderGeometry(0.06, 0.06, 0.05, 16), mat('dark'), 0, 0, 0, false);

  const comp = part('compressor');
  add(comp, new CylinderGeometry(0.3, 0.32, 0.7, 32), mat('dark'), 2.0, 0.45, 0.9);
  add(comp, new SphereGeometry(0.3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat('dark'), 2.0, 0.8, 0.9);
  box(comp, 0.16, 0.12, 0.1, 'metal', 2.0, 0.55, 1.24);
  const humMat = accent('--s4', 0.6);
  const humRing = add(comp, new TorusGeometry(0.34, 0.012, 8, 40), humMat, 2.0, 0.6, 0.9, false);
  humRing.rotation.x = Math.PI / 2;

  // ---------- expansion valve ----------
  const valve = part('valve');
  add(valve, new SphereGeometry(0.09, 20, 14), mat('metal'), 0.05, 2.4, -1.25);
  add(valve, new CylinderGeometry(0.025, 0.025, 0.18, 12), mat('metal'), 0.05, 2.52, -1.25);
  add(valve, new CylinderGeometry(0.07, 0.07, 0.03, 20), accent('--s2'), 0.05, 2.62, -1.25, false);

  // ---------- controller (ANN-MPC) on the outside wall ----------
  const mpc = part('mpc');
  box(mpc, 0.1, 0.5, 0.42, 'white', 0.72, 1.5, 1.1);
  const ledMat = accent('--s3', 0.99);
  add(mpc, new SphereGeometry(0.03, 12, 10), ledMat, 0.78, 1.65, 1.0, false);
  add(mpc, new PlaneGeometry(0.22, 0.14), accent('--s3', 0.85), 0.771, 1.45, 1.12, false).rotation.y = Math.PI / 2;

  // ---------- energy: solar panel + meter ----------
  const power = part('power');
  add(power, new CylinderGeometry(0.04, 0.04, 0.9, 12), mat('metal'), 5.3, 0.45, 1.5);
  // tilted up towards the sun (front right), so its face is seen
  const solar = new Group(); solar.position.set(5.3, 0.95, 1.5); solar.rotation.x = 0.55; power.add(solar);
  box(solar, 1.5, 0.05, 0.95, 'solar', 0, 0, 0);
  const cellMat = accent('--s2', 0.5);
  for (let i = 1; i < 5; i++) box(solar, 0.012, 0.055, 0.93, cellMat, -0.75 + i * 0.3, 0, 0, false);
  box(solar, 1.48, 0.055, 0.012, cellMat, 0, 0, 0, false);
  // the panel face lights up as the sunlight lands on it
  const sheenMat = new MeshBasicMaterial({ transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, toneMapped: false });
  accents.push([sheenMat, '--s2']);
  add(solar, new PlaneGeometry(1.48, 0.93), sheenMat, 0, 0.03, 0, false).rotation.x = -Math.PI / 2;

  // ---------- the sun: a glowing disc with a soft halo, rays and light "photons" falling on the panel ----------
  const SUN = v(4.6, 3.75, 1.2);
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d')!, r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,0.55)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    return new CanvasTexture(c);
  })();
  const sunCore = new Mesh(new SphereGeometry(0.26, 32, 16), new MeshBasicMaterial({ color: '#fff3c4', toneMapped: false }));
  sunCore.position.copy(SUN); scene.add(sunCore);
  const halo = (size: number, opacity: number) => {
    const m = new SpriteMaterial({ map: glowTex, transparent: true, opacity, blending: AdditiveBlending, depthWrite: false, toneMapped: false });
    accents.push([m, '--s2']);
    const s = new Sprite(m); s.position.copy(SUN); s.scale.setScalar(size); scene.add(s);
    return s;
  };
  const halos = [halo(1.6, 0.9), halo(3.2, 0.35)];
  // corona: thin spikes turning slowly round the disc, kept facing the camera
  const corona = new Group(); corona.position.copy(SUN); scene.add(corona);
  const spikeMat = new MeshBasicMaterial({ transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false, toneMapped: false, side: DoubleSide });
  accents.push([spikeMat, '--s2']);
  const spikes = new Group(); corona.add(spikes);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, len = i % 2 ? 0.28 : 0.45;
    const m = new Mesh(new PlaneGeometry(0.035, len), spikeMat);
    m.position.set(Math.cos(a) * (0.36 + len / 2), Math.sin(a) * (0.36 + len / 2), 0); m.rotation.z = a - Math.PI / 2;
    spikes.add(m);
  }
  // rays from the sun to points spread over the panel face
  scene.updateMatrixWorld(true);
  const hits = [[-0.55, -0.3], [0.55, -0.3], [0, 0], [-0.55, 0.3], [0.55, 0.3]].map(([x, z]) => solar.localToWorld(v(x, 0.04, z)));
  const rayMat = new MeshBasicMaterial({ transparent: true, opacity: 0.16, blending: AdditiveBlending, depthWrite: false, toneMapped: false });
  accents.push([rayMat, '--s2']);
  for (const h of hits) {
    const path = new CurvePath<Vector3>(); path.add(new LineCurve3(SUN, h));
    const beam = new Mesh(new TubeGeometry(path, 1, 0.022, 6), rayMat); scene.add(beam);
  }
  const PH = 4; // photons per ray
  const photonMat = new MeshBasicMaterial({ color: '#fff3c4', transparent: true, blending: AdditiveBlending, depthWrite: false, toneMapped: false });
  const photons = new InstancedMesh(new SphereGeometry(0.045, 10, 8), photonMat, hits.length * PH); scene.add(photons);
  box(power, 0.3, 0.42, 0.18, 'white', 4.55, 0.35, 1.2);
  add(power, new PlaneGeometry(0.16, 0.1), accent('--s2'), 4.55, 0.42, 1.291, false);

  // ---------- refrigerant pipes: translucent, tinted by state ----------
  const pts = CIRCUIT.map(([p]) => p);
  for (let i = 0; i < CIRCUIT.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], s = CIRCUIT[i][1];
    const m = new MeshStandardMaterial({ transparent: true, opacity: 0.42, roughness: 0.3, metalness: 0.2, emissiveIntensity: 0.3 });
    pipeMats.push([m, s]);
    const path = new CurvePath<Vector3>(); path.add(new LineCurve3(a, b));
    add(scene, new TubeGeometry(path, 2, 0.05, 10, false), m, 0, 0, 0);
    add(scene, new SphereGeometry(0.05, 10, 8), m, a.x, a.y, a.z, false);
  }
  const segLen = pts.map((p, i) => p.distanceTo(pts[(i + 1) % pts.length]));
  const total = segLen.reduce((x, y) => x + y, 0);
  const along = (s: number, out: Vector3): State => {
    s = ((s % total) + total) % total;
    for (let i = 0; i < pts.length; i++) {
      if (s <= segLen[i]) { out.lerpVectors(pts[i], pts[(i + 1) % pts.length], s / segLen[i]); return CIRCUIT[i][1]; }
      s -= segLen[i];
    }
    out.copy(pts[0]); return 'hot';
  };
  const N = 110;
  const slugGeo = new SphereGeometry(0.064, 12, 10);
  const slugs = (['hot', 'liq', 'cold'] as State[]).map((s) => {
    const im = new InstancedMesh(slugGeo, accent(stateVar(s)), N); im.count = 0; scene.add(im);
    return { s, im };
  });

  // signal and power pulses
  type Line = { pts: Vector3[]; col: string; speed: number; n: number; im: InstancedMesh; len: number[]; total: number };
  const pulseGeo = new SphereGeometry(0.036, 10, 8);
  const lines: Line[] = ([
    [[v(-3.5, 0.84, -0.48), v(-3.5, 0.84, 1.9), v(-2.8, 1.2, 2.6)], '--s1', 0.7, 6], // probes -> detector screen
    [[v(-1.95, 1.65, 2.6), v(-1.75, 1.65, 2.6)], '--s3', 0.3, 2], // detector -> XAI
    [[v(0.78, 1.5, 1.32), v(1.7, 1.5, 1.32), v(2.0, 1.0, 1.1)], '--s3', 0.6, 4], // MPC -> compressor
    [[v(5.3, 0.13, 1.5), v(4.7, 0.13, 1.2)], '--s2', 0.5, 3], // solar -> meter
    [[v(4.55, 0.13, 1.2), v(4.15, 0.13, 0.45)], '--s2', 0.5, 3], // meter -> unit
  ] as [Vector3[], string, number, number][]).map(([p, col, speed, n]) => {
    const len = p.slice(1).map((q, i) => q.distanceTo(p[i]));
    for (let i = 0; i < p.length - 1; i++) {
      const path = new CurvePath<Vector3>(); path.add(new LineCurve3(p[i], p[i + 1]));
      add(scene, new TubeGeometry(path, 1, 0.012, 6), accent(col, 0.35), 0, 0, 0, false);
    }
    const im = new InstancedMesh(pulseGeo, accent(col), n); scene.add(im);
    return { pts: p, col, speed, n, im, len, total: len.reduce((a, b) => a + b, 0) };
  });

  // cold air out of the evaporator fans, heat above the condenser
  const cloud = (n: number, size: number, cssName: string) => {
    const pos = new Float32Array(n * 3), seed = Float32Array.from({ length: n }, () => Math.random());
    const geo = new BufferGeometry(); geo.setAttribute('position', new BufferAttribute(pos, 3));
    const m = new PointsMaterial({ size, transparent: true, opacity: 0.55, depthWrite: false, blending: AdditiveBlending, color: new Color(cssVar(cssName)) });
    scene.add(new Points(geo, m));
    return { pos, seed, geo, m, cssName };
  };
  const air = cloud(160, 0.05, '--s1'), heat = cloud(40, 0.06, '--s4');

  // ---------- floating screens ----------
  const makeTex = () => { const c = document.createElement('canvas'); c.width = 512; c.height = 300; const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return { c, t, g: c.getContext('2d')! }; };
  const detTex = makeTex(), xaiTex = makeTex();
  const screen = (g: Group, tex: CanvasTexture, x: number, border: string) => {
    add(g, new PlaneGeometry(1.7, 1.0), new MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, side: DoubleSide }), x, 1.65, 2.62, false);
    add(g, new BoxGeometry(1.76, 1.06, 0.02), accent(border, 0.4), x, 1.65, 2.6, false);
  };
  screen(det, detTex.t, -2.8, '--s1');
  const xai = part('xai');
  screen(xai, xaiTex.t, -0.9, '--s3');
  const drawScreens = (t: number) => {
    const L = isLight(), bg = L ? 'rgba(255,255,255,0.94)' : 'rgba(10,14,19,0.9)', fg = L ? '#475569' : '#94a3b8';
    const acc = cssVar('--s1'), hot = cssVar('--s4'), vio = cssVar('--s3'), amb = cssVar('--s2');
    {
      const { g, c } = detTex;
      g.clearRect(0, 0, c.width, c.height); g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
      g.font = '600 22px ui-monospace, monospace'; g.fillStyle = fg; g.fillText('CHAMBER TEMP · FORECAST', 24, 40);
      const y = (u: number) => 175 + Math.sin(u * 14 + t * 0.9) * 24 + Math.sin(u * 5 + t * 0.4) * 14;
      g.beginPath();
      for (let i = 0; i <= 60; i++) g.lineTo(24 + (i / 60) * 464, y(i / 60) - 32);
      for (let i = 60; i >= 0; i--) g.lineTo(24 + (i / 60) * 464, y(i / 60) + 32);
      g.globalAlpha = 0.2; g.fillStyle = acc; g.fill(); g.globalAlpha = 1;
      g.beginPath();
      for (let i = 0; i <= 60; i++) { const u = i / 60; g.lineTo(24 + u * 464, y(u) - (u > 0.8 ? (u - 0.8) * 260 : 0)); }
      g.strokeStyle = acc; g.lineWidth = 4; g.stroke();
      if (Math.sin(t * 1.6) > -0.2) { g.fillStyle = hot; g.beginPath(); g.arc(470, 70, 11, 0, Math.PI * 2); g.fill(); g.font = '700 20px ui-monospace, monospace'; g.fillText('WARN', 392, 77); }
      detTex.t.needsUpdate = true;
    }
    {
      const { g, c } = xaiTex;
      g.clearRect(0, 0, c.width, c.height); g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
      g.font = '600 22px ui-monospace, monospace'; g.fillStyle = fg; g.fillText('WHY DID IT FLAG?', 24, 40);
      [0.9, 0.62, 0.42, 0.24].forEach((val, i) => {
        const grow = Math.min(1, ((t * 0.35 + i * 0.12) % 1.6) * 1.8);
        g.fillStyle = [vio, acc, amb, fg][i]; g.fillRect(24, 72 + i * 52, 440 * val * grow, 30);
      });
      xaiTex.t.needsUpdate = true;
    }
  };

  // ---------- selection: the part glows, a ring marks it on the floor ----------
  const ringMat = accent('--s1', 0.9);
  const ring = new Mesh(new RingGeometry(0.55, 0.63, 48), ringMat);
  ring.rotation.x = -Math.PI / 2; ring.visible = false; scene.add(ring);
  const glowMats = new Map<string, MeshStandardMaterial[]>();
  for (const [key, g] of Object.entries(parts)) {
    const list: MeshStandardMaterial[] = [];
    g.traverse((o) => { const m = (o as Mesh).material; if (m instanceof MeshStandardMaterial) list.push(m); });
    glowMats.set(key, list);
  }

  const applyTheme = () => {
    const L = isLight();
    for (const [m, k] of surfaces) m.color.set(PALETTE[k][L ? 0 : 1]);
    for (const [m, n] of accents) m.color.set(cssVar(n));
    for (const [m, s] of pipeMats) { const c = cssVar(stateVar(s)); m.color.set(c); m.emissive.set(c); }
    air.m.color.set(cssVar('--s1')); heat.m.color.set(cssVar('--s4'));
    shadowMat.opacity = L ? 0.28 : 0.45;
    hemi.intensity = L ? 0.85 : 0.75;
    renderer.toneMappingExposure = L ? 0.9 : 1.05;
    scene.environmentIntensity = L ? 0.4 : 0.8;
    sun.intensity = L ? 1.5 : 2.2;
    // on a light page the additive glow barely shows, so the disc itself carries the colour
    (sunCore.material as MeshBasicMaterial).color.set(L ? cssVar('--s2') : '#fff3c4');
    photonMat.color.set(L ? cssVar('--s2') : '#fff3c4');
    rayMat.opacity = L ? 0.35 : 0.16;
  };

  // ---------- camera rig ----------
  const BASE_YAW = -0.55;
  let yaw = BASE_YAW, pitch = 0.42, drift = 0, dragging = false, lastX = 0, lastY = 0, t = 0.6;
  const placeCamera = () => {
    const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
    // fit ~11.4 m of width and ~6.4 m of height into the view
    const tf = Math.tan((camera.fov * Math.PI) / 360);
    const dist = Math.max(5.7 / (tf * aspect), 3.2 / tf);
    camera.position.set(target.x + Math.sin(yaw) * Math.cos(pitch) * dist, target.y + Math.sin(pitch) * dist, target.z + Math.cos(yaw) * Math.cos(pitch) * dist);
    camera.lookAt(target);
  };
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };

  const tmp = new Vector3(), dummy = new Object3D();
  let frameNo = 0;
  const frame = () => {
    frameNo++;
    const sel = stage.dataset.sel;
    const counts: Record<State, number> = { hot: 0, liq: 0, cold: 0 };
    for (let i = 0; i < N; i++) {
      const s = along((i / N) * total + t * 0.55, tmp);
      const im = slugs.find((x) => x.s === s)!.im;
      dummy.position.copy(tmp); dummy.updateMatrix();
      im.setMatrixAt(counts[s]++, dummy.matrix);
    }
    for (const { s, im } of slugs) { im.count = counts[s]; im.instanceMatrix.needsUpdate = true; }
    for (const L of lines) {
      for (let i = 0; i < L.n; i++) {
        let d = ((i / L.n + (t * L.speed) / L.total) % 1) * L.total, k = 0;
        while (k < L.len.length - 1 && d > L.len[k]) { d -= L.len[k]; k++; }
        tmp.lerpVectors(L.pts[k], L.pts[k + 1], Math.min(1, d / L.len[k]));
        dummy.position.copy(tmp); dummy.updateMatrix(); L.im.setMatrixAt(i, dummy.matrix);
      }
      L.im.instanceMatrix.needsUpdate = true;
    }
    for (let i = 0; i < air.seed.length; i++) {
      const ph = (air.seed[i] + t * 0.12) % 1;
      air.pos[i * 3] = -2.55 + ((air.seed[i] * 977) % 1) * 1.7;
      air.pos[i * 3 + 1] = 2.05 - ph * 1.85;
      air.pos[i * 3 + 2] = -1.35 + ph * 2.9 + Math.sin(ph * 6 + i) * 0.1;
    }
    air.geo.attributes.position.needsUpdate = true;
    for (let i = 0; i < heat.seed.length; i++) {
      const ph = (heat.seed[i] + t * 0.25) % 1, a = heat.seed[i] * 40;
      heat.pos[i * 3] = 3.15 + Math.cos(a) * 0.35 * (1 - ph * 0.3);
      heat.pos[i * 3 + 1] = 1.4 + ph * 1.3;
      heat.pos[i * 3 + 2] = -0.2 + Math.sin(a) * 0.35 * (1 - ph * 0.3);
    }
    heat.geo.attributes.position.needsUpdate = true;
    condFan.rotation.y = -t * 6;
    evapFans.forEach((f, i) => (f.rotation.z = t * (5 + i)));
    const hum = (t * 1.2) % 1; humRing.scale.setScalar(1 + hum * 0.5); humMat.opacity = (1 - hum) * 0.6;
    ledMat.opacity = Math.sin(t * 6) > 0 ? 1 : 0.25;
    // sun: breathing halo, slowly turning corona, photons streaming down each ray
    halos[0].scale.setScalar(1.6 * (1 + 0.07 * Math.sin(t * 2.1)));
    halos[1].scale.setScalar(3.2 * (1 + 0.1 * Math.sin(t * 1.3 + 1)));
    spikes.rotation.z = t * 0.15;
    for (let r = 0; r < hits.length; r++) for (let k = 0; k < PH; k++) {
      const u = (t * 0.42 + k / PH + r * 0.17) % 1;
      dummy.position.lerpVectors(SUN, hits[r], u);
      dummy.scale.setScalar(u > 0.92 ? 1 + (u - 0.92) * 14 : 1); // a small flash as it lands
      dummy.updateMatrix(); photons.setMatrixAt(r * PH + k, dummy.matrix);
    }
    dummy.scale.setScalar(1);
    photons.instanceMatrix.needsUpdate = true;
    const charge = 0.5 + 0.5 * Math.sin(t * 2.6);
    sheenMat.opacity = 0.1 + 0.16 * charge;
    cellMat.opacity = 0.45 + 0.45 * charge;
    probes.forEach((p, i) => p.scale.setScalar(1 + 0.25 * Math.sin(t * 3 + i * 1.6)));
    if (frameNo % 3 === 1) drawScreens(t);
    const pulse = 0.22 + 0.14 * Math.sin(t * 4), glowCol = cssVar('--s1');
    for (const [key, list] of glowMats) for (const m of list) { const on = sel === key; m.emissive.set(on ? glowCol : '#000000'); m.emissiveIntensity = on ? pulse : 0; }
    if (sel && ANCHORS[sel]) {
      ring.visible = true;
      ringMat.color.set(cssVar(['detector', 'xai', 'mpc', 'power'].includes(sel) ? '--s3' : '--s1'));
      ring.position.set(ANCHORS[sel].x, 0.16, ANCHORS[sel].z);
      ring.scale.setScalar(1 + 0.08 * Math.sin(t * 3));
    } else ring.visible = false;

    placeCamera();
    corona.quaternion.copy(camera.quaternion);
    renderer.render(scene, camera);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    for (const [key, el] of spots) {
      const a = ANCHORS[key]; if (!a) continue;
      tmp.copy(a).project(camera);
      el.style.setProperty('--x', `${(((tmp.x + 1) / 2) * w).toFixed(1)}px`);
      el.style.setProperty('--y', `${(((1 - tmp.y) / 2) * h).toFixed(1)}px`);
    }
  };

  let raf = 0, visible = false, last = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
    t += dt;
    if (!dragging) yaw += (BASE_YAW + Math.sin(t * 0.18) * 0.3 + drift - yaw) * 0.03;
    frame();
  };
  const play = () => { if (!raf && visible && !reduce) { last = 0; raf = requestAnimationFrame(loop); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const still = () => { if (!raf) frame(); };

  applyTheme(); resize(); drawScreens(t); frame();
  stage.dataset.ready = 'true';
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? play() : stop(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  window.addEventListener('themechange', () => { applyTheme(); drawScreens(t); still(); });
  new ResizeObserver(() => { resize(); still(); }).observe(canvas);
  new MutationObserver(still).observe(stage, { attributes: true, attributeFilter: ['data-sel'] });

  // drag to turn; on touch only sideways drags turn it, so the page still scrolls
  canvas.style.cursor = 'grab';
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    yaw = Math.max(-1.35, Math.min(0.55, yaw - (e.clientX - lastX) * 0.006));
    if (e.pointerType === 'mouse') pitch = Math.max(0.18, Math.min(0.85, pitch + (e.clientY - lastY) * 0.004));
    lastX = e.clientX; lastY = e.clientY;
    drift = yaw - (BASE_YAW + Math.sin(t * 0.18) * 0.3);
    still();
  });
  const end = () => { dragging = false; canvas.style.cursor = 'grab'; };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
}
