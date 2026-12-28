// The toy school: everything you see in 3D. app.js tells it which chapter and what time it is.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const C = { ink: '#0a303a', flame: '#e74c25', red: '#e01f26', green: '#5dbb3f', grass: '#79cf52', lime: '#d5e04a', yellow: '#ffc933', blue: '#1c8fd0', sky: '#a9e2fb', orange: '#ff9440', white: '#fffdf7', wood: '#e9b97c', tan: '#f4d9ac', grey: '#59686d', pink: '#ff8fa3', purple: '#8d6be0' };
const SKIN = ['#f6cfae', '#e3a877', '#b87848', '#7c4a2b', '#5b3520', '#f1bd94'];
const rnd = (s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 1) >>> 0) / 4294967296)(77);
const pick = a => a[Math.floor(rnd() * a.length)];
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = t => t * t * (3 - 2 * t);

/* ---------- geometry with the colour baked in, so the whole school is one draw ---------- */
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E3 = new THREE.Euler();
function tint(geo, color, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  g.morphAttributes = {}; g.clearGroups();
  g.applyMatrix4(M4.compose(new THREE.Vector3(...p), Q.setFromEuler(E3.set(...r)), new THREE.Vector3(...s)));
  const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
const box = (w, h, d, r = 0.05) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
const cyl = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
const ball = (r, n = 18) => new THREE.SphereGeometry(r, n, Math.round(n * 0.7));
const paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0 });
const mesh = parts => { const m = new THREE.Mesh(mergeGeometries(parts), paint); m.castShadow = m.receiveShadow = true; return m; };

export async function createWorld(canvas, { mobile, calm, onTap, onSun }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 0.5, 240);
  const hemi = new THREE.HemisphereLight('#ffffff', '#e6e6cf', 1.9); scene.add(hemi);
  const sunL = new THREE.DirectionalLight('#fff3dc', 2.4); sunL.castShadow = true;
  sunL.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  Object.assign(sunL.shadow.camera, { left: -16, right: 16, top: 16, bottom: -14, near: 1, far: 70 }); sunL.shadow.bias = -0.0006; sunL.shadow.normalBias = 0.05; sunL.shadow.radius = 5;
  scene.add(sunL, sunL.target);
  const fill = new THREE.DirectionalLight('#ffffff', 0.75); fill.position.set(2, 5, 20); scene.add(fill);
  const lamps = [[-2.25, 2.2], [2.25, 2.2], [-2.25, 5.1], [2.25, 5.1]].map(([x, y]) => { const l = new THREE.PointLight('#ffd08a', 0, 9, 1.4); l.position.set(x, y, 0.7); scene.add(l); return l; });

  /* ---------- the school ---------- */
  const S = [], G = [];
  const put = (g, c, p, r, s) => S.push(tint(g, c, p, r, s));
  const Y0 = 0.15, Y1 = 3.09, H = 2.76;
  // island and road
  put(cyl(15.5, 15.1, 0.9, 72), C.grass, [0, -0.45, 0]); put(cyl(15.15, 13.6, 0.8, 72), '#c98f52', [0, -1.25, 0]); put(cyl(13.6, 9, 1.2, 72), '#a87240', [0, -2.2, 0]);
  put(box(26.4, 0.06, 2.7, 0.03), C.grey, [0, 0.02, 8.7]);
  for (let x = -12; x <= 12; x += 1.7) put(box(0.85, 0.03, 0.13, 0.01), C.white, [x, 0.06, 8.7]);
  put(box(11, 0.05, 1.1, 0.02), C.tan, [-1.5, 0.02, 6.4]); put(box(1.6, 0.05, 4.4, 0.02), C.tan, [-6.3, 0.03, 4.4]);
  // shell
  for (const y of [0.075, 3.015, 5.93]) put(box(9.5, 0.15, 4.1, 0.04), y > 5 ? C.white : C.tan, [0, y, 0]);
  for (const x of [-4.65, 4.65]) put(box(0.18, 5.95, 4.1, 0.05), C.white, [x, 2.98, 0]);
  put(box(9.5, 5.95, 0.12, 0.04), C.white, [0, 2.98, -2.02]);
  put(box(0.14, 5.85, 3.9, 0.04), C.white, [0, 2.98, -0.05]);
  const walls = [[-2.31, Y0, C.lime], [2.31, Y0, C.yellow], [-2.31, Y1, C.orange], [2.31, Y1, C.blue]];
  for (const [x, y, c] of walls) {
    put(box(4.46, H, 0.06, 0.01), c, [x, y + H / 2, -1.93]);
    put(box(0.04, H, 3.85, 0.01), c, [x + (x < 0 ? -2.2 : 2.2), y + H / 2, 0]);
    put(box(0.04, H, 3.85, 0.01), c, [x + (x < 0 ? 2.2 : -2.2), y + H / 2, 0]);
    put(box(4.4, 0.16, 0.05, 0.01), C.white, [x, y + 0.08, -1.88]);
  }
  const win = (x, y, w = 1, h = 0.9) => { put(box(w + 0.18, h + 0.18, 0.08, 0.03), C.white, [x, y, -1.88]); G.push(tint(box(w, h, 0.06, 0.02), '#ffffff', [x, y, -1.84])); put(box(0.06, h, 0.05, 0.01), C.white, [x, y, -1.8]); put(box(w, 0.06, 0.05, 0.01), C.white, [x, y, -1.8]); };
  win(-3.4, 1.9); win(1.1, 1.95, 0.9); win(3.6, 1.95, 0.9); win(-3.6, 4.95, 0.9); win(-1.1, 4.95, 0.9); win(0.95, 5.0, 0.8, 0.75);
  // roof
  const tri = new THREE.Shape(); tri.moveTo(-5.2, 0); tri.lineTo(5.2, 0); tri.lineTo(0, 3); tri.closePath();
  put(new THREE.ExtrudeGeometry(tri, { depth: 4.1, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 }), C.flame, [0, 6.04, -2.05]);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6; put(box(1.08, 0.1, 4.6, 0.04), i % 2 ? '#c73a17' : '#f2643f', [s * lerp(5.3, 0.25, t), 6.1 + lerp(0, 3, t), 0], [0, 0, -s * Math.atan2(3, 5.2)]); }
  put(box(0.62, 1.5, 0.62, 0.05), C.white, [3.1, 8.2, -0.7]); put(box(0.78, 0.18, 0.78, 0.04), C.ink, [3.1, 8.95, -0.7]);
  // baby room: cribs, mats, activity arch
  for (const x of [-3.75, -2.15]) {
    put(box(1.25, 0.12, 0.72, 0.03), C.white, [x, 0.55, -1.38]); put(box(1.15, 0.14, 0.62, 0.05), C.sky, [x, 0.66, -1.38]);
    for (const dx of [-0.6, 0.6]) for (const dz of [-0.34, 0.34]) put(cyl(0.035, 0.035, 1.05, 8), C.white, [x + dx, 0.67, -1.38 + dz]);
    for (const dz of [-0.34, 0.34]) { put(box(1.24, 0.06, 0.06, 0.02), C.white, [x, 1.17, -1.38 + dz]); for (let k = -4; k <= 4; k++) put(cyl(0.016, 0.016, 0.6, 6), C.white, [x + k * 0.125, 0.87, -1.38 + dz]); }
  }
  put(box(3.1, 0.07, 1.7, 0.03), '#2aa198', [-2.6, 0.19, 0.5]); put(box(1, 0.08, 1.7, 0.03), '#ffd84a', [-1.4, 0.2, 0.5]);
  put(new THREE.TorusGeometry(0.62, 0.05, 10, 24, Math.PI), C.red, [-3.35, 0.2, 0.55]); [[-0.3, C.blue], [0, C.yellow], [0.3, C.green]].forEach(([d, c]) => { put(cyl(0.008, 0.008, 0.24, 5), C.ink, [-3.35 + d, 0.66, 0.55]); put(ball(0.075, 10), c, [-3.35 + d, 0.52, 0.55]); });
  put(box(0.6, 1.1, 0.4, 0.04), C.wood, [-0.55, 0.7, -1.6]); [[0.95, C.red], [0.65, C.blue]].forEach(([y, c]) => put(ball(0.12, 10), c, [-0.55, y, -1.38]));
  // toddler room: paint table, sand table, easel
  put(cyl(0.85, 0.85, 0.09, 32), C.wood, [1.75, 0.62, 0.35]); put(cyl(0.12, 0.2, 0.5, 12), C.white, [1.75, 0.37, 0.35]);
  [[0, C.red], [2.1, C.blue], [4.2, C.green]].forEach(([a, c]) => { const x = 1.75 + Math.cos(a) * 0.42, z = 0.35 + Math.sin(a) * 0.42; put(cyl(0.15, 0.1, 0.09, 16), C.white, [x, 0.71, z]); put(cyl(0.125, 0.125, 0.03, 16), c, [x, 0.75, z]); });
  put(box(1.35, 0.32, 0.85, 0.08), C.red, [3.55, 0.6, 0.15]); put(box(1.18, 0.06, 0.68, 0.03), '#f5e0b0', [3.55, 0.75, 0.15]); for (const dx of [-0.5, 0.5]) for (const dz of [-0.28, 0.28]) put(cyl(0.05, 0.05, 0.4, 8), C.red, [3.55 + dx, 0.32, 0.15 + dz]);
  put(new THREE.ConeGeometry(0.13, 0.17, 16), '#ecd193', [3.3, 0.85, 0.1]); put(cyl(0.09, 0.06, 0.13, 12), C.yellow, [3.8, 0.84, 0.25], [0, 0, 0.5]);
  put(box(0.8, 0.85, 0.05, 0.02), C.white, [2.35, 1.25, -1.5], [-0.15, 0, 0]); for (const d of [-0.34, 0.34]) put(cyl(0.03, 0.03, 1.4, 8), C.wood, [2.35 + d, 0.82, -1.52], [-0.15, 0, 0]);
  [[-0.18, 0.12, C.red], [0.12, 0.18, C.blue], [0.02, -0.14, C.green], [0.22, -0.1, C.yellow]].forEach(([x, y, c]) => put(cyl(0.11, 0.11, 0.02, 14), c, [2.35 + x, 1.27 + y, -1.455], [Math.PI / 2 - 0.15, 0, 0]));
  // preschool: United States rug, ring sorter, block city, shelf
  put(box(3.2, 0.05, 1.9, 0.02), '#12468f', [-2.35, 3.12, 0.4]);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) if (!((i < 1 && j > 2) || (i > 6 && j < 1) || (i > 7 && j > 2))) put(box(0.27, 0.03, 0.3, 0.02), pick([C.red, C.yellow, C.green, C.orange, C.purple, C.lime, C.pink]), [-3.55 + i * 0.3, 3.155, -0.12 + j * 0.34]);
  put(box(1.5, 0.42, 0.6, 0.05), '#2459c4', [-1.1, 3.3, -1.35]); [C.red, C.yellow, C.green, C.purple].forEach((c, i) => { put(cyl(0.025, 0.025, 0.4, 8), C.wood, [-1.6 + i * 0.33, 3.68, -1.3]); for (let k = 0; k <= i; k++) put(new THREE.TorusGeometry(0.09, 0.037, 8, 18), c, [-1.6 + i * 0.33, 3.55 + k * 0.075, -1.3], [Math.PI / 2, 0, 0]); });
  [[0, 0, C.red], [0.32, 0, C.blue], [0.16, 0.3, C.yellow], [0.16, 0.6, C.green]].forEach(([x, y, c]) => put(box(0.29, 0.29, 0.29, 0.04), c, [-2.5 + x, 3.3 + y, 0.25]));
  put(new THREE.ConeGeometry(0.2, 0.28, 4), C.flame, [-2.34, 4.18, 0.25], [0, Math.PI / 4, 0]);
  put(box(0.95, 1.3, 0.42, 0.04), C.wood, [-3.6, 3.75, -1.6]); [C.blue, C.red, C.yellow, C.green, C.purple, C.orange].forEach((c, i) => put(box(0.09, 0.32, 0.26, 0.01), c, [-3.93 + i * 0.13, 4.02, -1.42]));
  // kindergarten: the red shape cabinet, letters, story chair
  put(box(1.7, 1.5, 0.45, 0.05), C.red, [3.25, 3.85, -1.62]);
  const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.07 : 0.16, a = i * Math.PI / 5 + Math.PI / 2; star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  [[C.sky, new THREE.PlaneGeometry(0.25, 0.25)], [C.lime, new THREE.CircleGeometry(0.16, 3)], [C.yellow, new THREE.CircleGeometry(0.15, 24)], [C.pink, new THREE.ShapeGeometry(star)], [C.white, new THREE.CircleGeometry(0.15, 5)], [C.sky, new THREE.CircleGeometry(0.15, 4)], [C.lime, new THREE.CircleGeometry(0.15, 8)], [C.yellow, new THREE.CircleGeometry(0.15, 6)]].forEach(([c, g], i) => { const x = 2.67 + (i % 4) * 0.385, y = 4.2 - Math.floor(i / 4) * 0.55; put(box(0.34, 0.46, 0.03, 0.02), '#fff1f1', [x, y, -1.38]); put(g, i % 3 ? C.ink : C.blue, [x, y, -1.355], [0, 0, i === 1 ? Math.PI / 2 : 0]); });
  [C.red, C.yellow, C.green, C.white, C.orange, C.pink, C.lime, C.sky, C.yellow, C.red].forEach((c, i) => put(box(0.28, 0.32, 0.02, 0.01), c, [1.75 + i * 0.33, 5.42 - (i % 2) * 0.05, -1.87]));
  put(cyl(1.15, 1.15, 0.05, 40), '#0d5f96', [2.35, 3.12, 0.35]); put(cyl(0.85, 0.85, 0.055, 40), C.yellow, [2.35, 3.125, 0.35]); put(cyl(0.5, 0.5, 0.06, 40), C.red, [2.35, 3.13, 0.35]);
  put(box(0.7, 0.12, 0.6, 0.04), C.yellow, [0.9, 3.5, -0.75]); put(box(0.7, 0.75, 0.1, 0.04), C.yellow, [0.9, 3.85, -1.05]); for (const d of [-0.28, 0.28]) put(cyl(0.035, 0.035, 0.4, 8), C.ink, [0.9 + d, 3.28, -0.6]);
  // playground: tower with red steps, slide, swing, sandbox
  const px = 8.6; for (const dx of [-0.75, 0.75]) for (const dz of [-0.75, 0.75]) put(cyl(0.09, 0.09, 3.3, 12), C.yellow, [px + dx, 1.65, -1.2 + dz]);
  put(box(1.75, 0.14, 1.75, 0.04), C.red, [px, 1.55, -1.2]); put(new THREE.ConeGeometry(1.45, 0.95, 4), C.blue, [px, 3.75, -1.2], [0, Math.PI / 4, 0]);
  for (let i = 0; i < 5; i++) put(box(1.2, 0.13, 0.42, 0.04), i % 2 ? '#c8161d' : C.red, [px, 0.22 + i * 0.29, 1.3 - i * 0.4]);
  for (const d of [-0.66, 0.66]) put(cyl(0.05, 0.05, 2.35, 8), C.yellow, [px + d, 1.25, 0.45], [-0.95, 0, 0]);
  put(box(0.85, 0.1, 3, 0.05), C.green, [px + 1.95, 0.88, -1.2], [0, Math.PI / 2, 0].map((v, i) => i === 1 ? v : 0), [1, 1, 1]); S.pop();
  { const g = box(2.9, 0.1, 0.85, 0.05); put(g, C.green, [px + 2, 0.86, -1.2], [0, 0, -0.52]); for (const d of [-0.45, 0.45]) put(box(2.9, 0.28, 0.07, 0.03), '#3f9a27', [px + 2.05, 0.98, -1.2 + d], [0, 0, -0.52]); }
  for (const x of [6.1, 7.5]) for (const s of [-1, 1]) put(cyl(0.06, 0.06, 2.5, 10), C.blue, [x, 1.2, 3.4 + s * 0.42], [s * -0.34, 0, 0]); put(cyl(0.06, 0.06, 1.6, 10), C.blue, [6.8, 2.36, 3.4], [0, 0, Math.PI / 2]);
  put(cyl(1, 1.05, 0.2, 6), C.wood, [10.3, 0.1, 2.6]); put(cyl(0.86, 0.86, 0.22, 6), '#f5e0b0', [10.3, 0.12, 2.6]); put(new THREE.ConeGeometry(0.3, 0.4, 14), '#ecd193', [10.1, 0.4, 2.4]);
  // gate
  for (const x of [-7.1, -5.5]) { put(cyl(0.1, 0.1, 2, 12), C.blue, [x, 1, 5.3]); put(ball(0.17, 14), C.yellow, [x, 2.08, 5.3]); } put(new THREE.TorusGeometry(0.8, 0.09, 10, 28, Math.PI), C.red, [-6.3, 1.95, 5.3]);
  for (let x = -12.6; x < 12.8; x += 0.55) if (Math.abs(x + 6.3) > 1 && x * x + 30 < 190) { put(box(0.15, 0.62, 0.08, 0.03), C.white, [x, 0.32, 5.5 + (Math.abs(x) < 4.2 ? 1.6 : 0) * 0]); }
  S.push(tint(box(4.4, 0.07, 0.05, 0.02), C.white, [-10, 0.42, 5.5]), tint(box(17.4, 0.07, 0.05, 0.02), C.white, [3.7, 0.42, 5.5]));
  // trees, flowers
  for (const [x, z, s] of [[-3.6, -9.8, 1.3],  [0.5, -9.5, 1.5], [6, -8.6, 1.3], [11.4, -5.6, 1.15], [-12.2, 3.4, 0.7], [12.8, 1.4, 0.8]]) { put(cyl(0.15, 0.22, 1.5, 10), '#9a6235', [x, 0.7 * s, z], [0, 0, 0], [s, s, s]); for (const [dx, dy, dz, r] of [[0, 2, 0, 0.95], [0.55, 1.6, 0.25, 0.65], [-0.55, 1.65, 0.1, 0.7]]) put(ball(r, 16), pick(['#3f9f3a', '#4fb046', '#2f8a3c']), [x + dx * s, dy * s, z + dz * s], [0, 0, 0], [s, s, s]); }
  for (let i = 0; i < 90; i++) { const a = rnd() * 6.28, r = 6.5 + rnd() * 8.2, x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 4.4 || (x > 5.4 && z > -3)) continue; put(ball(0.07, 6), pick([C.white, C.yellow, C.pink, C.white]), [x, 0.08, z]); }
  // US 1 sign
  put(cyl(0.05, 0.05, 1.9, 8), C.grey, [10.6, 0.95, 6.75]);
  const school = mesh(S); scene.add(school);
  const paneMat = new THREE.MeshBasicMaterial({ color: '#c8efff' }); const panes = new THREE.Mesh(mergeGeometries(G), paneMat); scene.add(panes);

  /* ---------- painted signs ---------- */
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const logo = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = 'img/logo.png'; });
  const sign = new THREE.Mesh(box(4.3, 1.62, 0.16, 0.08), [0, 1, 2, 3, 4, 5].map(i => i === 4 ? new THREE.MeshStandardMaterial({ roughness: 0.5, map: tex(1024, 384, (x, w, h) => { x.fillStyle = '#fffdf7'; x.fillRect(0, 0, w, h); if (logo) { const s = Math.min(w * 0.88 / logo.width, h * 0.86 / logo.height); x.drawImage(logo, (w - logo.width * s) / 2, (h - logo.height * s) / 2, logo.width * s, logo.height * s); } }) }) : new THREE.MeshStandardMaterial({ color: C.ink })));
  sign.position.set(0, 7.02, 2.25); sign.castShadow = true; scene.add(sign);
  const us1 = new THREE.Mesh(new THREE.CircleGeometry(0.55, 32), new THREE.MeshStandardMaterial({ side: 2, map: tex(256, 256, (x, w) => { x.fillStyle = '#101010'; x.fillRect(0, 0, w, w); x.fillStyle = '#fff'; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.fill(); x.fillStyle = '#101010'; x.font = '170px "Bagel Fat One"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('1', 128, 138); }) }));
  us1.position.set(10.6, 2.05, 6.8); scene.add(us1);

  /* ---------- people ---------- */
  const peg = new THREE.LatheGeometry([[0, 0], [0.25, 0], [0.275, 0.04], [0.27, 0.2], [0.225, 0.42], [0.155, 0.6], [0, 0.64]].map(p => new THREE.Vector2(...p)), 22);
  function person(o) {
    const root = new THREE.Group(), inner = new THREE.Group(), skin = o.skin, B = [tint(peg, o.shirt)];
    { const p = B[0].attributes.position, c = B[0].attributes.color, k = new THREE.Color(o.pants || C.ink); for (let i = 0; i < p.count; i++) if (p.getY(i) < 0.17) c.setXYZ(i, k.r, k.g, k.b); }
    for (const s of [-1, 1]) { B.push(tint(new THREE.CapsuleGeometry(0.052, 0.2, 4, 8), o.shirt, [s * 0.235, 0.4, 0.05], [-0.35, 0, s * 0.55])); B.push(tint(ball(0.06, 8), skin, [s * 0.315, 0.29, 0.1])); }
    if (o.smiley) { B.push(tint(new THREE.CircleGeometry(0.075, 20), C.white, [0, 0.4, 0.236], [-0.32, 0, 0])); for (let i = 0; i < 5; i++) B.push(tint(ball(0.028, 6), C.red, [(i - 2) * 0.034, 0.465 - Math.abs(i - 2) * 0.012, 0.215])); }
    if (o.book) { B.push(tint(box(0.3, 0.36, 0.03, 0.01), C.yellow, [0.42, 0.5, 0.24], [0, 0.4, 0]), tint(box(0.3, 0.36, 0.03, 0.01), C.blue, [0.68, 0.5, 0.24], [0, -0.4, 0]), tint(box(0.24, 0.28, 0.02, 0.01), C.white, [0.42, 0.5, 0.262], [0, 0.4, 0]), tint(box(0.24, 0.28, 0.02, 0.01), C.white, [0.68, 0.5, 0.262], [0, -0.4, 0])); }
    const Hd = [tint(ball(0.245, 26), skin)], hc = o.hair;
    if (o.style === 'curls') for (let i = 0; i < 22; i++) { const a = i * 2.4, y = 0.09 + (i / 22) * 0.18, r = Math.sqrt(Math.max(0, 0.27 * 0.27 - y * y)); Hd.push(tint(ball(0.085, 8), hc, [Math.cos(a) * r, y, Math.sin(a) * r - 0.02])); }
    else Hd.push(tint(new THREE.SphereGeometry(0.262, 24, 12, 0, 6.29, 0, 1.45), hc, [0, 0.012, -0.018], [-0.42, 0, 0]));
    if (o.style === 'puffs') for (const s of [-1, 1]) Hd.push(tint(ball(0.12, 12), hc, [s * 0.23, 0.16, -0.04]));
    if (o.style === 'bun') Hd.push(tint(ball(0.115, 12), hc, [0, 0.27, -0.1]));
    if (o.style === 'long') Hd.push(tint(new THREE.CapsuleGeometry(0.17, 0.2, 6, 14), hc, [0, -0.1, -0.13], [0, 0, 0], [1.25, 1, 0.7]));
    for (const s of [-1, 1]) { Hd.push(tint(ball(0.03, 10), '#1c1210', [s * 0.09, 0.015, 0.226])); Hd.push(tint(ball(0.042, 8), C.pink, [s * 0.15, -0.055, 0.186], [0, 0, 0], [1, 0.7, 0.4])); }
    if (o.glasses) for (const s of [-1, 1]) Hd.push(tint(new THREE.TorusGeometry(0.06, 0.01, 6, 18), C.ink, [s * 0.09, 0.015, 0.243]));
    Hd.push(tint(new THREE.TorusGeometry(0.068, 0.014, 8, 16, Math.PI), '#7a1f1f', [0, -0.05, 0.229], [0.15, 0, Math.PI]));
    const body = mesh(B), head = mesh(Hd); head.position.y = 0.81; inner.add(body, head); root.add(inner); scene.add(root);
    const size = o.size || 1; root.scale.setScalar(size);
    const P = { root, inner, head, body, size, seed: rnd() * 9, vy: 0, hop: 0, spin: 0, lie: 0, say: o.say, room: o.room, kind: 'person', name: o.name, spots: o.spots, from: null, to: null, t: 1, delay: rnd() * 0.5, face: 0, state: '' };
    body.userData.p = head.userData.p = P; return P;
  }
  const people = [];
  // room spots, outside spots, gate spots, wave line
  const kid = (room, x, z, face, out, o) => { const y = room === 'infant' ? 0.23 : room === 'toddler' ? 0.15 : 3.15, i = people.length; const p = person({ room, size: room === 'infant' ? 0.62 : room === 'toddler' ? 0.78 : 0.92, pants: pick([C.ink, '#2459c4', '#7a4b2a', C.purple]), ...o, spots: { room: [x, y, z, face], out: [...out], gate: [-7.6 + (i % 5) * 0.62, 0.05, 6.35 + Math.floor(i / 5) * 0.001 + (i % 2) * 0.35, -0.4], wave: null } }); people.push(p); return p; };
  kid('infant', -3.35, 0.35, 0.1, [-3.35, 0.23, 0.35, 0.1], { skin: SKIN[2], hair: '#2a1a12', style: 'puffs', shirt: C.pink, say: 'Ba ba ba!' });
  kid('infant', -2.35, 0.75, -0.3, [-2.35, 0.23, 0.75, -0.3], { skin: SKIN[0], hair: '#e8c27a', shirt: C.sky, say: 'I can roll over!' });
  kid('infant', -1.4, 0.35, -0.5, [-1.4, 0.23, 0.35, -0.5], { skin: SKIN[3], hair: '#1d120c', style: 'short', shirt: C.green, say: 'I can sit up!' });
  kid('toddler', 0.75, 0.55, 1.2, [px, 0.35, 1.75, 2.8], { skin: SKIN[0], hair: '#f0d08a', style: 'bun', shirt: '#2d3ea8', say: 'I can make purple!' });
  kid('toddler', 1.75, -0.7, 0, [px + 2.9, 0.12, -1.1, 0.8], { skin: SKIN[4], hair: '#140d09', style: 'curls', shirt: C.flame, say: 'I can do it myself!' });
  kid('toddler', 3.0, -0.75, 0.3, [10.3, 0.25, 2.5, 0], { skin: SKIN[2], hair: '#1d120c', style: 'puffs', shirt: C.purple, say: 'I can dig!' });
  kid('toddler', 4.05, -0.6, -0.2, [9.6, 0.1, 3.6, 0.3], { skin: SKIN[5], hair: '#7b4524', shirt: C.green, say: 'I can say NO!' });
  kid('preschool', -3.2, 0.9, 0.5, [px, 1.64, -1.1, 0.2], { skin: SKIN[3], hair: '#140d09', style: 'curls', shirt: C.red, say: 'I can find New Jersey!' });
  kid('preschool', -1.55, 0.5, -0.7, [6.8, 0.6, 3.4, 0], { skin: SKIN[1], hair: '#2a1a12', style: 'long', shirt: C.yellow, say: 'I can swing high!' });
  kid('preschool', -1.2, -0.65, 0.2, [9.9, 0.1, 0.8, -0.5], { skin: SKIN[4], hair: '#140d09', style: 'bun', shirt: '#ff5a7a', say: 'I can sort the rings!' });
  kid('kinder', 1.9, 0.95, -1.75, [7.3, 0.1, 0.7, 0.8], { skin: SKIN[1], hair: '#2a1a12', shirt: C.red, glasses: 1, say: 'I can read this page!' });
  kid('kinder', 2.75, 0.6, -1.3, [6, 0.1, 1.6, 0.6], { skin: SKIN[5], hair: '#c9692e', style: 'long', shirt: C.lime, say: 'I can count by tens!' });
  kid('kinder', 3.3, -0.05, -0.9, [8, 0.1, 4.2, -0.1], { skin: SKIN[3], hair: '#140d09', shirt: C.ink, pants: C.grey, say: 'I can spell my name!' });
  people.forEach((p, i) => { const n = people.length, x = lerp(-5.6, 5.6, i / (n - 1)); p.spots.wave = [x, 0.08, 7.05 - 0.55 * Math.cos(x / 4), -x * 0.03]; });
  const adult = (x, y, z, f, o) => { const p = person({ size: 1.42, shirt: '#15181a', smiley: 1, pants: '#3b4b63', ...o }); p.root.position.set(x, y, z); p.face = f; p.root.rotation.y = f; p.fixed = true; people.push(p); };
  adult(-0.7, 0.15, 0.1, -0.7, { skin: SKIN[1], hair: '#4a2a18', style: 'bun', say: 'You go, you can do it!' });
  adult(0.72, 0.15, -0.95, 0.5, { skin: SKIN[4], hair: '#140d09', style: 'curls', say: 'Smocks on, everybody!' });
  adult(-2.35, 3.09, -0.95, 0.2, { skin: SKIN[0], hair: '#3a2015', style: 'bun', glasses: 1, say: 'Which state is that?' });
  adult(0.95, 3.12, -0.35, 0.75, { skin: SKIN[0], hair: '#e5c07b', style: 'curls', glasses: 1, book: 1, say: 'And then what happened?' });
  adult(7.2, 0.05, -0.6, 0.6, { skin: SKIN[2], hair: '#1d120c', style: 'long', say: 'One more time down the slide!' });
  // the red-haired kid from the logo
  const mascot = person({ size: 1.15, skin: '#ffe1cf', hair: C.red, style: 'curls', shirt: C.green, pants: C.ink, say: 'I can!' }); mascot.fixed = true; mascot.mascot = true; people.push(mascot);
  for (const p of people) if (!p.fixed) {
    p.mat = mesh([tint(box(0.62, 0.07, 1.25, 0.04), pick([C.blue, C.red, C.purple]), [0, 0.035, 0])]); p.root.add(p.mat); p.mat.scale.setScalar(0.001);
    p.apple = mesh([tint(cyl(0.2, 0.16, 0.03, 18), C.white, [0, 0, 0]), tint(ball(0.1, 12), C.red, [0, 0.1, 0]), tint(cyl(0.01, 0.01, 0.09, 5), '#6a4022', [0, 0.22, 0])]); p.apple.position.set(0, 0.38, 0.42); p.apple.scale.setScalar(0.001); p.root.add(p.apple);
    const s = p.spots.room; p.root.position.set(s[0], s[1], s[2]); p.face = s[3]; p.state = 'room';
  }

  /* ---------- cars and the bus ---------- */
  const wheels = (L, r = 0.2) => [-1, 1].flatMap(a => [-1, 1].map(b => tint(cyl(r, r, 0.14, 16), '#1b1b1b', [a * L, r, b * 0.42], [Math.PI / 2, 0, 0])));
  const car = c => mesh([tint(box(1.7, 0.42, 0.86, 0.14), c, [0, 0.42, 0]), tint(box(0.95, 0.4, 0.74, 0.14), c, [-0.05, 0.78, 0]), tint(box(0.8, 0.25, 0.77, 0.06), '#d9f5ff', [-0.05, 0.8, 0]), tint(ball(0.07, 8), C.yellow, [0.84, 0.45, 0.26]), tint(ball(0.07, 8), C.yellow, [0.84, 0.45, -0.26]), ...wheels(0.52)]);
  const bus = mesh([tint(box(3, 1.05, 1, 0.16), '#ffb81c', [-0.15, 0.85, 0]), tint(box(0.7, 0.6, 0.94, 0.14), '#ffb81c', [1.55, 0.62, 0]), tint(box(2.9, 0.07, 1.03, 0.02), '#151515', [-0.15, 0.72, 0]), ...[0, 1, 2, 3, 4].flatMap(i => [-1, 1].map(s => tint(box(0.4, 0.36, 0.04, 0.03), '#d9f5ff', [-1.3 + i * 0.52, 1.08, s * 0.5]))), tint(ball(0.08, 8), C.red, [1.2, 1.42, 0.3]), tint(ball(0.08, 8), C.red, [1.2, 1.42, -0.3]), ...wheels(1, 0.25)]);
  const traffic = [[bus, 2.1, 0, 1], [car(C.red), 2.1, 13, 1], [car(C.white), 2.8, 4, -1], [car('#2f7fd6'), 2.8, 17, -1]].map(([m, v, o, d]) => { scene.add(m); m.position.z = 8.7 + d * 0.74; m.rotation.y = d > 0 ? 0 : Math.PI; m.userData.v = { honk: true, m, h: 0 }; return { m, v, o, d }; });

  /* ---------- sky ---------- */
  const clouds = [[-9, 12, -8, 1.3], [8, 13.5, -10, 1.6], [15, 10, -5, 1], [-17, 9.5, -6, 1.05]].map(([x, y, z, s]) => { const m = new THREE.Mesh(mergeGeometries([[0, 0, 0, 1], [1, -0.1, 0.1, 0.75], [-1, -0.15, 0, 0.7], [0.35, 0.45, -0.1, 0.7]].map(([a, b, c, r]) => tint(ball(r, 18), '#ffffff', [a, b, c]))), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.25 })); m.position.set(x, y, z); m.scale.setScalar(s); scene.add(m); return m; });
  const sunMat = new THREE.MeshBasicMaterial({ color: '#ffd23e' }), sun = new THREE.Group();
  const sunBall = new THREE.Mesh(ball(1.25, 32), sunMat); sun.add(sunBall);
  const rays = new THREE.Mesh(mergeGeometries(Array.from({ length: 12 }, (_, i) => tint(new THREE.CapsuleGeometry(0.13, 0.42, 4, 8), '#ffffff', [Math.sin(i * Math.PI / 6) * 1.85, Math.cos(i * Math.PI / 6) * 1.85, 0], [0, 0, -i * Math.PI / 6]))), sunMat); sun.add(rays);
  const dark = new THREE.MeshBasicMaterial({ color: '#7a3b00' }); for (const s of [-1, 1]) { const e = new THREE.Mesh(ball(0.11, 10), dark); e.position.set(s * 0.38, 0.16, 1.18); sun.add(e); } { const m = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 8, 20, Math.PI), dark); m.rotation.z = Math.PI; m.position.set(0, -0.08, 1.19); sun.add(m); } scene.add(sun);
  const bubbles = Array.from({ length: 9 }, () => { const m = new THREE.Mesh(ball(0.17, 14), new THREE.MeshStandardMaterial({ color: '#dff6ff', transparent: true, opacity: 0.5, roughness: 0.05 })); m.userData.v = { bubble: true, m, x: 6.5 + rnd() * 5, z: 1 + rnd() * 3.6, o: rnd() * 6, s: 0.6 + rnd() * 0.9, pop: 0 }; scene.add(m); return m; });
  const confetti = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.16, 0.03), new THREE.MeshStandardMaterial({ roughness: 0.6 }), 220); confetti.visible = false; confetti.frustumCulled = false; const CF = Array.from({ length: 220 }, () => ({})); CF.forEach((_, i) => confetti.setColorAt(i, new THREE.Color(pick([C.red, C.yellow, C.green, C.blue, C.flame, C.pink])))); scene.add(confetti); let cfT = 99;

  /* ---------- alphabet blocks ---------- */
  let blocks = [], word = '', blocksOut = true; const FACES = [C.red, C.green, C.blue, C.yellow, C.flame, C.purple];
  const faceTex = {}; const letter = (ch, c) => faceTex[ch + c] ||= tex(256, 256, (x, w) => { x.fillStyle = '#fff4dc'; x.fillRect(0, 0, w, w); x.strokeStyle = c; x.lineWidth = 20; x.beginPath(); x.roundRect(22, 22, w - 44, w - 44, 26); x.stroke(); x.fillStyle = c; x.font = '178px "Bagel Fat One"'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; const m = x.measureText(ch); x.fillText(ch, w / 2, w / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); });
  const blockGeo = new RoundedBoxGeometry(1, 1, 1, 3, 0.09);
  const bench = mesh([tint(box(1, 1, 1, 0.02), C.wood, [0, 0, 0])]); bench.visible = false; scene.add(bench);
  function lineUp(total, s) { const h = s * 0.95 - 0.45, z = 4.9 - s / 2 - 0.62, half = Math.max(3.4, total * s / 2 - 0.5); bench.scale.set(half * 2 + 1.1, h, 0.95); bench.position.set(0, h / 2, z); const line = people.filter(p => !p.fixed && p.spots?.wave), n = line.length; line.forEach((p, i) => { p.spots.wave = [lerp(-half, half, i / (n - 1)), h, z + (i % 2) * 0.18, 0.12]; if (p.state === 'wave') p.state = ''; }); }
  function spell(name) {
    const w = name || 'I'; if (w === word) return; word = w;
    for (const b of blocks) { scene.remove(b.m); b.m.material.forEach(m => m.dispose()); } blocks = [];
    const letters = [...w, ' ', ...'CAN'], total = w.length + 3.55, s = Math.min(1.75, 11 / total); let x = -total * s / 2 + s / 2; lineUp(total, s);
    letters.forEach((ch, i) => { if (ch === ' ') { x += 0.55 * s; return; } const c = FACES[i % 6], c2 = FACES[(i + 2) % 6]; const plain = k => new THREE.MeshStandardMaterial({ color: k, roughness: 0.5 }), L = new THREE.MeshStandardMaterial({ map: letter(ch, c), roughness: 0.5 }); const m = new THREE.Mesh(blockGeo, [plain(c2), plain(c2), plain(c), plain(c), L, L]); m.castShadow = m.receiveShadow = true; m.scale.setScalar(s * 0.95); scene.add(m); const b = { m, x, s, y: calm ? 0 : 13 + i * 1.7, vy: 0, r: (rnd() - 0.5) * 3, yaw: (rnd() - 0.5) * 0.22, on: 1, i, block: true }; m.userData.v = b; blocks.push(b); x += s; });
  }

  /* ---------- where the camera goes ---------- */
  const STOPS = {
    gate: { at: [-4.6, 2.5, 5], dir: [0.1, 0.17, 1], w: 9.5, h: 7.5 },
    hero: { at: [0, 4.1, 2], dir: [-0.3, 0.2, 1], w: 19, h: 15.5 }, infant: { at: [-2.4, 1.35, 0], dir: [0.16, 0.16, 1], w: 4.7, h: 3.3 }, toddler: { at: [2.4, 1.35, 0], dir: [-0.16, 0.16, 1], w: 4.7, h: 3.3 },
    preschool: { at: [-2.4, 4.3, 0], dir: [0.16, 0.14, 1], w: 4.7, h: 3.3 }, kinder: { at: [2.4, 4.3, 0], dir: [-0.14, 0.14, 1], w: 4.7, h: 3.3 }, school: { at: [8.4, 1.7, 3], dir: [0.22, 0.32, 1], w: 9.5, h: 6.6 },
    day: { at: [1.5, 5.2, 0], dir: [0.12, 0.2, 1], w: 26, h: 19 }, tour: { at: [0, 4, 3], dir: [0.26, 0.15, 1], w: 17, h: 13.5 }
  };
  let W = 1, Hh = 1, view = { a: 'hero', b: 'hero', f: 0 }, time = 500, shownTime = 500, mode = 'mix', running = true;
  const rectFor = k => mobile ? (k === 'hero' ? [0, 0.335, 1, 0.685] : k === 'tour' ? [0, 0.08, 1, 0.42] : k === 'day' ? [0, 0.09, 1, 0.5] : [0, 0.12, 1, 0.45]) : k === 'day' ? [0.36, 0.06, 1, 0.98] : [0.42, 0.05, 1, 0.98];
  const cur = { p: new THREE.Vector3(), t: new THREE.Vector3(), ox: 0, oy: 0, init: false };
  const orbit = { x: 0, y: 0, tx: 0, ty: 0 }, ptr = { x: 0, y: 0 };
  function solve(k) {
    const s = STOPS[k], [x0, y0, x1, y1] = rectFor(k), tan = Math.tan(cam.fov * Math.PI / 360), asp = W / Hh;
    const d = Math.max(s.h / (2 * tan * (y1 - y0)), s.w / (2 * tan * asp * (x1 - x0)));
    return { t: new THREE.Vector3(...s.at), dir: new THREE.Vector3(...s.dir).normalize(), d, ox: (0.5 - (x0 + x1) / 2) * W, oy: (0.5 - (y0 + y1) / 2) * Hh };
  }
  let ratio = Math.min(devicePixelRatio, mobile ? 1.75 : 1.8);
  function resize() { W = canvas.clientWidth || innerWidth; Hh = canvas.clientHeight || innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(W, Hh, false); cam.aspect = W / Hh; }
  resize(); addEventListener('resize', resize);

  /* ---------- light through the day ---------- */
  const KEYS = [[390, '#86c3f3', '#ffd7b0', '#ffc58f', 2.1, 1.5], [470, '#6fcdf5', '#d9f5ff', '#fff0d2', 2.3, 1.6], [720, '#3fbcf2', '#c9f0ff', '#fffaf0', 2.5, 1.75], [930, '#5cc5f0', '#e6f7ea', '#fff0cc', 2.35, 1.65], [1030, '#86b6f0', '#ffd9a0', '#ffc27d', 2.05, 1.45], [1078, '#7c7fdc', '#ffae8c', '#ffab70', 1.5, 1.2], [1110, '#33407f', '#f08a78', '#ff9a6e', 0.9, 0.95]].map(k => [k[0], ...k.slice(1, 4).map(c => new THREE.Color(c)), k[4], k[5]]);
  const cA = new THREE.Color(), cB = new THREE.Color();
  function light(t) {
    let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1][0] < t) i++; const a = KEYS[i], b = KEYS[i + 1], f = clamp((t - a[0]) / (b[0] - a[0]));
    cA.lerpColors(a[1], b[1], f); cB.lerpColors(a[2], b[2], f); canvas.style.background = `linear-gradient(#${cA.getHexString()}, #${cB.getHexString()} 78%)`;
    sunL.color.lerpColors(a[3], b[3], f); sunL.intensity = lerp(a[4], b[4], f); hemi.intensity = lerp(a[5], b[5], f);
    const u = (t - 390) / 720, ang = lerp(Math.PI * 0.93, Math.PI * 0.07, u);
    sun.position.set(1.5 + Math.cos(ang) * 13.5, 2.2 + Math.sin(ang) * 11.2, -7);
    sunL.position.set(Math.cos(ang) * 13, 7 + Math.sin(ang) * 11, 14); const eve = clamp((t - 980) / 110); const hush = clamp((t - 735) / 30) * clamp((885 - t) / 30); lamps.forEach(l => { l.intensity = lerp(4.2, 11, eve) * (1 - hush * 0.92); l.color.setRGB(1, lerp(0.95, 0.72, eve), lerp(0.86, 0.38, eve)); });
    fill.intensity = lerp(0.75, 0.35, eve) * (1 - hush * 0.6); paneMat.color.lerpColors(cB, new THREE.Color('#ffe08a'), eve); sunMat.color.set(eve > 0.5 ? '#ff8f4a' : '#ffd23e');
  }
  let stateOf = () => 'room', snap = false; // snap: a scene that was out of sight appears already settled
  function send(p, st) {
    if (p.state === st) return; const a = p.root.position, key = st === 'rest' || st === 'meal' ? 'room' : st, s = p.spots[key];
    const same = Math.hypot(a.x - s[0], a.y - s[1], a.z - s[2]) < 0.05; p.state = st;
    if (same) { p.t = 1; p.from = null; return; } p.from = a.clone(); p.to = new THREE.Vector3(s[0], s[1], s[2]); p.t = st === 'rest' ? 0.45 : -p.delay; p.face2 = s[3]; p.hopN = 5;
  }
  const v = new THREE.Vector3(), v2 = new THREE.Vector3();
  function movePeople(dt, now) {
    for (const p of people) {
      if (!p.fixed) {
        send(p, mode === 'day' ? stateOf(p.room, shownTime) : mode === 'tour' ? 'wave' : mode === 'mix' ? (p.room === 'preschool' || p.room === 'toddler' ? 'out' : 'room') : mode === 'school' ? (p.room === 'infant' ? 'room' : 'out') : 'room');
        if (p.from) { p.t = calm || snap ? 1 : p.t + dt / 1.7; const t = smooth(clamp(p.t)), far = Math.abs(p.from.y - p.to.y) > 1 || Math.abs(p.from.x - p.to.x) > 3; v.lerpVectors(p.from, p.to, t); if (far) { v.z += Math.sin(t * Math.PI) * 3.2; v.y += Math.sin(t * Math.PI) * 1.1; } v.y += Math.abs(Math.sin(t * Math.PI * p.hopN)) * 0.32 * (t < 1 ? 1 : 0); const dx = v.x - p.root.position.x, dz = v.z - p.root.position.z; if (Math.hypot(dx, dz) > 0.004) p.face = Math.atan2(dx, dz); p.root.position.copy(v); if (p.t >= 1) { p.from = null; p.face = p.face2; } }
        const lie = p.state === 'rest' && !p.from ? 1 : 0, k = 1 - Math.exp(-dt * 7); p.lie = lerp(p.lie, lie, k);
        const ms = Math.max(0.001, p.lie); p.mat.scale.setScalar(ms); p.mat.position.z = -0.35 * p.lie; const am = p.state === 'meal' && !p.from ? 1 : 0.001; p.apple.scale.setScalar(lerp(p.apple.scale.x, am, k));
        if (p.room === 'preschool' && p.spots.out[0] === 6.8 && p.state === 'out' && !p.from) { const a = calm ? 0 : Math.sin(now * 2.1) * 0.62; p.root.position.set(6.8, 2.36 - Math.cos(a) * 1.78, 3.4 + Math.sin(a) * 1.78); p.inner.rotation.x = -a; seat.visible = true; seat.position.set(6.8, 2.36, 3.4); seat.rotation.x = -a; } else if (p.spots.out[0] === 6.8) { const a = calm ? 0 : Math.sin(now * 1.2) * 0.1; seat.rotation.x = a; }
      }
      p.vy -= 17 * dt; p.hop = Math.max(0, p.hop + p.vy * dt); if (p.hop === 0) p.vy = 0; p.spin = lerp(p.spin, 0, 1 - Math.exp(-dt * 4));
      const idle = calm ? 0 : Math.sin(now * 2.4 + p.seed) * 0.5 + 0.5, wave = mode === 'tour' && !p.fixed && !p.from && !calm ? Math.abs(Math.sin(now * 4 + p.seed * 2)) * 0.16 : 0;
      p.inner.position.y = p.hop + wave + p.lie * 0.3; p.inner.position.z = -0.75 * p.lie * 0.9 + (p.lie ? 0.35 * p.lie : 0); p.inner.scale.set(1 + idle * 0.012, 1 - idle * 0.022, 1 + idle * 0.012);
      if (!(p.spots && p.spots.out[0] === 6.8 && p.state === 'out' && !p.from)) p.inner.rotation.x = -Math.PI / 2 * p.lie * 0.98; p.inner.rotation.z = calm ? 0 : Math.sin(now * 1.7 + p.seed) * 0.035 * (1 - p.lie);
      let d = p.face - p.root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); p.root.rotation.y += d * (1 - Math.exp(-dt * 8)); p.inner.rotation.y = p.spin;
      const yaw = clamp(ptr.x * 0.7 - Math.sin(p.root.rotation.y) * 0.6 + (calm ? 0 : Math.sin(now * 0.6 + p.seed * 3) * 0.25), -0.8, 0.8) * (1 - p.lie); p.head.rotation.y = lerp(p.head.rotation.y, yaw, 0.08); p.head.rotation.x = lerp(p.head.rotation.x, clamp(-ptr.y * 0.3, -0.25, 0.25) * (1 - p.lie), 0.08);
    }
    const top = blocks[blocks.length - 1]; // the logo kid stands on the last block, or sits on the roof
    if (top && blocksOut) { mascot.root.position.set(top.x, top.s * 0.95 + Math.max(0, top.y), 5.05); mascot.face = -0.1; } else { mascot.root.position.set(0, 9.05, 0.6); mascot.face = 0; }
  }
  const seat = mesh([tint(box(0.6, 0.07, 0.34, 0.03), C.red, [0, -1.8, 0]), tint(cyl(0.014, 0.014, 1.8, 6), C.ink, [-0.27, -0.9, 0]), tint(cyl(0.014, 0.014, 1.8, 6), C.ink, [0.27, -0.9, 0])]); seat.position.set(6.8, 2.36, 3.4); scene.add(seat);

  const o3 = new THREE.Object3D();
  function moveThings(dt, now) {
    bench.visible = mode === 'tour' && blocksOut;
    for (const b of blocks) {
      const want = blocksOut ? 1 : 0; b.on = lerp(b.on, want, 1 - Math.exp(-dt * 6)); if (b.y > 0 || b.vy > 0) { b.vy -= 34 * dt; b.y += b.vy * dt; if (b.y <= 0) { b.y = 0; if (b.vy < -2.5) { b.vy *= -0.42; b.r *= 0.5; } else { b.vy = 0; } } } if (b.y === 0) b.r = lerp(b.r, 0, 1 - Math.exp(-dt * 10));
      b.m.position.set(b.x, b.s * 0.475 + b.y, 4.9); b.m.rotation.set(0, b.yaw + b.r * (b.spin ? 1 : 0.6), b.y > 0 && !b.spin ? b.r * Math.min(1, b.y / 3) * 0.6 : 0); b.m.scale.setScalar(Math.max(0.001, b.s * 0.95 * b.on)); b.m.visible = b.on > 0.02;
    }
    for (const c of traffic) { const L = 13, x = ((now * c.v + c.o) % (L * 2 + 3)) - L; const px2 = c.d * x; c.m.position.x = px2; const e = clamp((L - Math.abs(x)) / 1.1, 0.001, 1); const h = c.m.userData.v; h.h = Math.max(0, h.h - dt * 2.2); c.m.scale.setScalar(e); c.m.position.y = 0.05 + Math.sin(h.h * Math.PI) * 0.5 + (calm ? 0 : Math.abs(Math.sin(now * 9 + c.o)) * 0.015); c.m.visible = !calm || c.o === 0; }
    clouds.forEach((c, i) => { c.position.x += calm ? 0 : dt * (0.18 + i * 0.05); if (c.position.x > 24) c.position.x = -24; });
    rays.rotation.z = calm ? 0 : now * 0.18;
    for (const m of bubbles) { const u = m.userData.v; if (u.pop > 0) { u.pop -= dt; m.scale.setScalar(Math.max(0.001, u.pop > 1.4 ? 1.6 : 0.001)); if (u.pop <= 0) u.o = -now * u.s; continue; } const h = (now * u.s + u.o) % 6; m.position.set(u.x + Math.sin(now + u.o) * 0.3, h + 0.3, u.z); m.scale.setScalar(clamp(h * 2, 0.001, 1) * clamp((6 - h) * 2, 0.001, 1)); }
    if (cfT < 4.5) { cfT += dt; confetti.visible = true; CF.forEach((c, i) => { c.vy -= 7 * dt; c.vy *= 0.985; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; o3.position.set(c.x, Math.max(0.05, c.y), c.z); o3.rotation.set(c.a + cfT * c.w, cfT * c.w, 0); o3.scale.setScalar(cfT > 3.8 ? Math.max(0.001, (4.5 - cfT) / 0.7) : 1); o3.updateMatrix(); confetti.setMatrixAt(i, o3.matrix); }); confetti.instanceMatrix.needsUpdate = true; } else confetti.visible = false;
  }
  function moveCamera(dt) {
    const a = solve(view.a), b = solve(view.b), f = smooth(clamp(view.f)), k = !cur.init || calm || snap ? 1 : 1 - Math.exp(-dt * 5);
    orbit.x = lerp(orbit.x, orbit.tx, 1 - Math.exp(-dt * 8)); orbit.y = lerp(orbit.y, orbit.ty, 1 - Math.exp(-dt * 8));
    const t = v.lerpVectors(a.t, b.t, f), dir = v2.lerpVectors(a.dir, b.dir, f).normalize(), sway = calm || mobile ? 0 : 1;
    const d = lerp(a.d, b.d, f) + (view.a !== view.b && a.d < 14 && b.d < 14 ? Math.sin(f * Math.PI) * 3.5 : 0), yaw = Math.atan2(dir.x, dir.z) + orbit.x + ptr.x * 0.05 * sway, pit = clamp(Math.asin(dir.y) + orbit.y - ptr.y * 0.02 * sway, 0.04, 0.8);
    const px3 = t.x + Math.sin(yaw) * Math.cos(pit) * d, py = t.y + Math.sin(pit) * d, pz = t.z + Math.cos(yaw) * Math.cos(pit) * d;
    cur.p.lerp(o3.position.set(px3, py, pz), k); cur.t.lerp(t, k); cur.ox = lerp(cur.ox, lerp(a.ox, b.ox, f), k); cur.oy = lerp(cur.oy, lerp(a.oy, b.oy, f), k); cur.init = true;
    cam.position.copy(cur.p); cam.setViewOffset(W, Hh, cur.ox, cur.oy, W, Hh); cam.lookAt(cur.t);
  }

  /* ---------- touch ---------- */
  const ray = new THREE.Raycaster(), nd = new THREE.Vector2(); let down = null, dragSun = false;
  const hit = e => { const r = canvas.getBoundingClientRect(); nd.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(nd, cam); return ray.intersectObjects([...people.flatMap(p => [p.head, p.body]), ...blocks.map(b => b.m), ...bubbles, ...traffic.map(t => t.m), sunBall, school], false)[0]; };
  const poke = p => { p.vy = 5.6; p.hop = 0.01; p.spin = Math.PI * 2; };
  canvas.addEventListener('pointerdown', e => { const h = hit(e); down = { x: e.clientX, y: e.clientY, ox: orbit.tx, oy: orbit.ty, h, moved: false }; if (h && onSun && h.object === sunBall && mode === 'day') { dragSun = true; canvas.setPointerCapture(e.pointerId); } });
  addEventListener('pointermove', e => {
    ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1;
    if (dragSun) { const r = canvas.getBoundingClientRect(); nd.set((e.clientX - r.left) / r.width * 2 - 1, 0); ray.setFromCamera(nd, cam); const t = (-7 - ray.ray.origin.z) / ray.ray.direction.z, x = ray.ray.origin.x + ray.ray.direction.x * t, ang = Math.acos(clamp((x - 1.5) / 13.5, -0.976, 0.976)); onSun(clamp(390 + 720 * (Math.PI * 0.93 - ang) / (Math.PI * 0.86), 390, 1110)); return; }
    if (down) { const dx = e.clientX - down.x, dy = e.clientY - down.y; if (Math.hypot(dx, dy) > 6) down.moved = true; if (down.moved) { orbit.tx = clamp(down.ox - dx * 0.0045, -0.75, 0.75); if (e.pointerType === 'mouse') orbit.ty = clamp(down.oy + dy * 0.003, -0.12, 0.45); } }
    else if (e.pointerType === 'mouse' && e.target === canvas) { const h = hit(e); canvas.style.cursor = h && h.object !== school ? 'pointer' : 'grab'; }
  });
  addEventListener('pointerup', e => {
    if (down && !down.moved && !dragSun && down.h) { const o = down.h.object, u = o.userData; if (u.p) { poke(u.p); talk = { p: u.p, until: performance.now() + 2600 }; onTap({ say: u.p.say, note: people.indexOf(u.p) }); } else if (u.v?.block) { u.v.vy = 9; u.v.y = 0.01; u.v.spin = true; u.v.r = Math.PI * 2; onTap({ note: u.v.i }); } else if (u.v?.bubble) { u.v.pop = 1.5; onTap({ pop: true }); } else if (u.v?.honk) { u.v.h = 1; onTap({ honk: true }); } }
    down = null; dragSun = false;
  });
  addEventListener('pointercancel', () => { down = null; dragSun = false; });

  let talk = null; const api = {
    set(o) { if (o.view) { if (o.view.a !== view.a) { orbit.tx = orbit.ty = 0; } view = o.view; } if (o.mode) mode = o.mode; if (o.time !== undefined) time = o.time; if (o.blocks !== undefined) blocksOut = o.blocks; if (o.stateOf) stateOf = o.stateOf; if (o.running !== undefined) { if (o.running && !running) snap = true; running = o.running; } },
    spell, party() { cfT = 0; CF.forEach(c => Object.assign(c, { x: (Math.random() - 0.5) * 7, y: 1, z: 5, vx: (Math.random() - 0.5) * 7, vy: 7 + Math.random() * 8, vz: (Math.random() - 0.3) * 4, a: Math.random() * 6, w: 2 + Math.random() * 7 })); people.forEach((p, i) => setTimeout(() => poke(p), i * 60)); },
    cheer(room) { people.filter(p => p.room === room).forEach((p, i) => setTimeout(() => poke(p), 200 + i * 130)); },
    bubble() { if (!talk || performance.now() > talk.until) return null; talk.p.head.getWorldPosition(v); v.y += 0.42 * talk.p.size; v.project(cam); return { x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * Hh }; },
    sayFrom(i, ms = 2600) { const p = people[i]; if (p) { talk = { p, until: performance.now() + ms }; poke(p); return p.say; } }, mascot: people.indexOf(mascot),
    info: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, fps: Math.round(fps), ratio, states: people.filter(p => !p.fixed).map(p => p.state).join() }), sunAt() { sunBall.getWorldPosition(v).project(cam); return { x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * Hh }; }
  };
  let last = performance.now(), fps = 60, slow = 0;
  function frame(ts) {
    requestAnimationFrame(frame); if (!running || document.hidden) { last = ts; return; }
    const raw = (ts - last) / 1000; last = ts; const dt = Math.min(0.05, Math.max(0.001, raw)), now = ts / 1000; if (raw > 0) fps = lerp(fps, 1 / raw, 0.05); if (raw < 0.2 && (slow = fps < 42 ? slow + raw : Math.max(0, slow - raw)) > 2.5 && ratio > 1) { ratio = Math.max(1, ratio - 0.3); slow = 0; renderer.setPixelRatio(ratio); renderer.setSize(W, Hh, false); }
    shownTime = calm || snap || Math.abs(shownTime - time) < 1 ? time : lerp(shownTime, time, 1 - Math.exp(-dt * 7));
    light(shownTime); moveThings(dt, now); movePeople(dt, now); moveCamera(dt); snap = false; renderer.render(scene, cam); api.onframe?.();
  }
  requestAnimationFrame(frame); return api;
}
