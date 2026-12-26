import {
  NeutralToneMapping,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  LatheGeometry,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* One unit is 225 mm, so a full-size plate has radius 1. */
const HALF_SHAFT = 2.91;
const PLATES = [
  { kg: 25, r: 1.0, t: 0.27, color: '#c8171f', ink: '#ffffff' },
  { kg: 20, r: 0.9, t: 0.24, color: '#1238b0', ink: '#ffffff' },
  { kg: 15, r: 0.79, t: 0.21, color: '#f2ae00', ink: '#15130f' },
  { kg: 10, r: 0.66, t: 0.18, color: '#08703a', ink: '#ffffff' },
  { kg: 5, r: 0.5, t: 0.14, color: '#eceee8', ink: '#15130f' },
];
const AWAY = 9;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Shot = { pos: [number, number, number]; look: [number, number, number]; x: number; y: number };

/* Camera per section: hero, five plates, lift. x/y move the subject on screen. */
const WIDE: Shot[] = [
  { pos: [11.2, 1.0, 4.5], look: [4.7, 0, 0], x: 0.2, y: 0.18 },
  { pos: [8.9, 1.0, 1.9], look: [3.2, 0, 0], x: 0.24, y: 0.02 },
  // Negative z looks from the other side, so the far end leaves to the right, clear of the text.
  { pos: [7.9, 0.8, -4.2], look: [3.4, 0, 0], x: 0.24, y: 0.02 },
  { pos: [8.6, 1.7, 2.4], look: [3.5, 0, 0], x: 0.24, y: 0.02 },
  { pos: [8.2, 1.5, -3.1], look: [3.7, 0, 0], x: 0.24, y: 0.02 },
  { pos: [9.3, 0.35, 1.1], look: [3.8, 0, 0], x: 0.24, y: 0.02 },
  { pos: [0, 0.75, 17.5], look: [0, 0.95, 0], x: 0, y: 0.1 },
];
const TALL: Shot[] = [
  { pos: [12.6, 2.4, 6.4], look: [4.7, 0, 0], x: 0.04, y: 0.24 },
  { pos: [9.9, 1.3, 5.6], look: [3.2, 0, 0], x: 0, y: -0.2 },
  { pos: [10.4, 1.0, -4.6], look: [3.4, 0, 0], x: 0, y: -0.2 },
  { pos: [11, 2, 2.9], look: [3.5, 0, 0], x: 0, y: -0.2 },
  { pos: [10.2, 1.6, -4.0], look: [3.7, 0, 0], x: 0, y: -0.2 },
  { pos: [11.5, 0.4, 1.3], look: [3.8, 0, 0], x: 0, y: -0.2 },
  { pos: [19, 2.6, 28], look: [0, 0.9, 0], x: -0.03, y: 0.02 },
];

/** Raised rim, dished face and hub, turned on a lathe like the real thing. */
function plateGeometry(r: number, t: number) {
  const h = t / 2;
  const half: [number, number][] = [
    [0.12, h * 0.96],
    [0.21, h * 0.96],
    [0.23, h * 0.84],
    [0.25, h * 0.58],
    [r * 0.8, h * 0.58],
    [r * 0.835, h * 0.66],
    [r * 0.86, h * 0.95],
    [r * 0.875, h],
    [r * 0.965, h],
    [r * 0.99, h * 0.9],
    [r, h * 0.7],
  ];
  const points = [
    ...half.map(([x, y]) => new Vector2(x, -y)),
    ...half.map(([x, y]) => new Vector2(x, y)).reverse(),
    new Vector2(0.12, -h * 0.96),
  ];
  const g = new LatheGeometry(points, 96);
  g.rotateZ(-Math.PI / 2);
  return g;
}

/** Lettering for a plate face, drawn on canvas in the site's display face. */
function faceTexture(kg: number, r: number, ink: string) {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d')!;
  x.translate(size / 2, size / 2);
  x.fillStyle = ink;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  const unit = size / 2;
  const inner = 0.25 / r;
  const mid = (inner + 0.8) / 2;
  const band = 0.8 - inner;

  const arc = (text: string, radius: number, px: number, centre: number, flip: boolean) => {
    x.font = `900 ${px}px "Anybody Variable", sans-serif`;
    const widths = [...text].map((ch) => x.measureText(ch).width + px * 0.05);
    const total = widths.reduce((a, b) => a + b, 0) / radius;
    let a = -total / 2;
    [...text].forEach((ch, i) => {
      const w = widths[i] / radius;
      const at = centre + (flip ? -1 : 1) * (a + w / 2);
      x.save();
      x.rotate(at);
      x.translate(0, -radius);
      if (flip) x.rotate(Math.PI);
      x.fillText(ch, 0, 0);
      x.restore();
      a += w;
    });
  };
  const big = unit * band * 0.62;
  arc('SANDHU', unit * mid, big, 0, false);
  arc(`${kg} KG`, unit * mid, big, Math.PI, true);

  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export interface Barbell {
  setProgress(s: number): void;
  setLift(p: number, strain: number): void;
  resize(): void;
  render(now: number): void;
  onLoad(cb: (kg: number) => void): void;
}

export async function createBarbell(canvas: HTMLCanvasElement, calm: boolean): Promise<Barbell> {
  await document.fonts.load('900 100px "Anybody Variable"').catch(() => {});

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.62;
  pmrem.dispose();

  const key = new DirectionalLight('#fff6e6', 2.6);
  key.position.set(7, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 5;
  Object.assign(key.shadow.camera, { left: -7, right: 7, top: 5, bottom: -5, near: 1, far: 26 });
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  scene.add(key);

  const floor = new Mesh(new PlaneGeometry(60, 60), new ShadowMaterial({ opacity: 0.26 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.01;
  floor.receiveShadow = true;
  scene.add(floor);

  const steel = new MeshStandardMaterial({ color: '#c9ccd0', metalness: 1, roughness: 0.24 });
  const dark = new MeshStandardMaterial({ color: '#33363a', metalness: 1, roughness: 0.34 });

  const bar = new Group();
  scene.add(bar);

  const shaftGeo = new CylinderGeometry(0.066, 0.066, HALF_SHAFT * 2, 20, 60);
  shaftGeo.rotateZ(Math.PI / 2);
  const shaftRest = Float32Array.from(shaftGeo.attributes.position.array);
  const shaft = new Mesh(shaftGeo, steel);
  shaft.castShadow = true;
  bar.add(shaft);

  const turned = (r: number, len: number, x: number, mat: MeshStandardMaterial) => {
    const g = new CylinderGeometry(r, r, len, 40);
    g.rotateZ(Math.PI / 2);
    const m = new Mesh(g, mat);
    m.position.x = x + len / 2;
    m.castShadow = m.receiveShadow = true;
    return m;
  };

  const loads = PLATES.map((p) => {
    const geo = plateGeometry(p.r, p.t);
    const mat = new MeshPhysicalMaterial({
      color: new Color(p.color),
      roughness: 0.42,
      clearcoat: 0.55,
      clearcoatRoughness: 0.32,
    });
    const faceGeo = new PlaneGeometry(p.r * 2, p.r * 2);
    faceGeo.rotateY(Math.PI / 2);
    const faceMat = new MeshStandardMaterial({
      map: faceTexture(p.kg, p.r, p.ink),
      transparent: true,
      roughness: 0.5,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    return { ...p, geo, mat, faceGeo, faceMat };
  });

  const ends = [1, -1].map((side) => {
    const end = new Group();
    if (side < 0) end.rotation.y = Math.PI;
    end.add(turned(0.17, 0.13, -0.13, steel), turned(0.112, 1.84, 0, steel), turned(0.085, 0.012, 1.84, dark));
    let x = 0.02;
    const plates = loads.map((l) => {
      const g = new Group();
      const body = new Mesh(l.geo, l.mat);
      body.castShadow = body.receiveShadow = true;
      const face = new Mesh(l.faceGeo, l.faceMat);
      face.position.x = l.t * 0.29 + 0.004;
      face.receiveShadow = true;
      g.add(body, face);
      const rest = x + l.t / 2;
      x += l.t + 0.012;
      end.add(g);
      return { g, rest };
    });
    bar.add(end);
    return { end, side, plates };
  });

  const camera = new PerspectiveCamera(30, 1, 0.1, 80);
  const look = new Vector3();
  let shots = WIDE;
  let w = 1;
  let h = 1;
  let s = 0;
  let lift = 0;
  let strain = 0;
  let lastKg = -1;
  let report: (kg: number) => void = () => {};

  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    shots = w / h < 0.9 ? TALL : WIDE;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.75 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
  }

  function bend(k: number) {
    const pos = shaftGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = shaftRest[i * 3];
      pos.setY(i, shaftRest[i * 3 + 1] - k * x * x);
    }
    pos.needsUpdate = true;
    for (const e of ends) {
      e.end.position.set(e.side * HALF_SHAFT, -k * HALF_SHAFT * HALF_SHAFT, 0);
      // Yaw first, then droop: Euler order YZX keeps both ends symmetrical.
      e.end.rotation.order = 'YZX';
      e.end.rotation.z = -Math.atan(2 * k * HALF_SHAFT);
    }
  }

  function render(now: number) {
    const i = Math.min(Math.floor(s), shots.length - 2);
    const f = smooth(clamp((s - i - 0.12) / 0.76));
    const a = shots[i];
    const b = shots[i + 1];
    camera.position.set(lerp(a.pos[0], b.pos[0], f), lerp(a.pos[1], b.pos[1], f), lerp(a.pos[2], b.pos[2], f));
    look.set(lerp(a.look[0], b.look[0], f), lerp(a.look[1], b.look[1], f), lerp(a.look[2], b.look[2], f));

    // Ultra-wide and narrow windows: back the camera off so the bar still fits.
    const fit = shots === WIDE ? Math.max(1, 1.45 / camera.aspect) : Math.max(1, 0.46 / camera.aspect);
    camera.position.sub(look).multiplyScalar(fit).add(look);
    camera.lookAt(look);
    camera.setViewOffset(w, h, -lerp(a.x, b.x, f) * w, -lerp(a.y, b.y, f) * h, w, h);

    const spin = calm ? 0 : now * 0.00016;
    let kg = 20;
    let knock = 0;
    PLATES.forEach((p, n) => {
      const leave = smooth(clamp((s - 0.05) / 0.45));
      const t = clamp((s - (n + 0.5)) / 0.42);
      const arrive = 1 - Math.pow(1 - t, 3);
      const burst = 0.12 + n * 0.46;
      const off = s < n + 0.5 ? lerp(burst, AWAY, leave) : lerp(AWAY, 0, arrive);
      if (t > 0.8) kg += p.kg * 2;
      if (t > 0.8 && t < 1) knock = Math.sin(((t - 0.8) / 0.2) * Math.PI) * 0.012;
      for (const e of ends) {
        const pl = e.plates[n];
        pl.g.position.x = pl.rest + off;
        pl.g.visible = off < AWAY - 0.05;
        pl.g.rotation.x = -0.24 + n * 0.12 + (off > 0.02 ? spin * (n % 2 ? -1 : 1) + off * 0.5 : 0);
      }
    });
    if (kg !== lastKg) report((lastKg = kg));

    const shake = calm ? 0 : strain;
    bar.position.set(
      Math.sin(now * 0.041) * 0.018 * shake,
      lift * 2.05 + knock + Math.sin(now * 0.053) * 0.022 * shake,
      0,
    );
    bar.rotation.z = Math.sin(now * 0.017) * 0.012 * shake;
    bend(clamp(lift * 6) * 0.012 + strain * 0.02);
    renderer.render(scene, camera);
  }

  resize();
  return {
    setProgress: (v) => (s = v),
    setLift: (p, st) => {
      lift = p;
      strain = st;
    },
    resize,
    render,
    onLoad: (cb) => (report = cb),
  };
}
