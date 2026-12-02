'use strict';
/* ============ Möbel-Helfer & Lichtpunkte ============ */
const LIGHTS = [
  { x: 6.6, z: 2.6, i: 3.2, d: 9 }, { x: 10.0, z: 2.6, i: 3.2, d: 9 }, { x: 10.0, z: 7.0, i: 3.2, d: 9 }, { x: 2.3, z: 2.5, i: 3.0, d: 8 },
  { x: 5.4, z: 6.8, i: 3.0, d: 9 }, { x: 6.0, z: 9.3, i: 2.0, d: 6 }, { x: 3.2, z: 8.8, i: 1.4, d: 4 }, { x: 1.7, z: 6.4, i: 2.4, d: 6 },
  { x: -4.5, z: 4.5, i: 3.0, d: 12 }, { x: -3.0, z: 0.8, i: 1.6, d: 5 },
  { x: 6.1, z: 2.4, y: 5.1, i: 2.4, d: 8, lvl: 1 }, { x: 2.3, z: 2.5, y: 5.1, i: 2.4, d: 8, lvl: 1 }, { x: 9.9, z: 2.5, y: 5.1, i: 2.4, d: 8, lvl: 1 }, { x: 5.8, z: 6.0, y: 5.1, i: 2.6, d: 9, lvl: 1 }, { x: 1.7, z: 7.0, y: 5.1, i: 2.2, d: 7, lvl: 1 }, { x: 10.4, z: 6.8, y: 5.1, i: 2.2, d: 7, lvl: 1 }
];

function Bx(g, mat, w, h, d, x, y, z, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y + h / 2, z); if (ry) m.rotation.y = ry;
  m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
}
function Cy(g, mat, r, h, x, y, z, rTop, seg = 20) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop === undefined ? r : rTop, r, h, seg), mat); m.position.set(x, y + h / 2, z);
  m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
}
/* abgerundeter Quader (Sofa-Polster etc.), y = Unterkante */
function RB(g, mat, w, h, d, x, y, z, r = 0.05, bev = 0.015, rx = 0, rz = 0) {
  const bw = Math.max(0.002, w - 2 * bev), bh = Math.max(0.002, h - 2 * bev), rad = Math.min(r, bw / 2 - 0.001, bh / 2 - 0.001);
  const hx = bw / 2, hy = bh / 2, s = new THREE.Shape();
  s.moveTo(-hx + rad, -hy); s.lineTo(hx - rad, -hy); s.quadraticCurveTo(hx, -hy, hx, -hy + rad); s.lineTo(hx, hy - rad); s.quadraticCurveTo(hx, hy, hx - rad, hy);
  s.lineTo(-hx + rad, hy); s.quadraticCurveTo(-hx, hy, -hx, hy - rad); s.lineTo(-hx, -hy + rad); s.quadraticCurveTo(-hx, -hy, -hx + rad, -hy);
  const dd = Math.max(0.002, d - 2 * bev);
  const geo = new THREE.ExtrudeGeometry(s, { depth: dd, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 5 });
  geo.translate(0, 0, -dd / 2);
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y + h / 2, z); m.rotation.set(rx, 0, rz); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
}
/* Gruppe platzieren: Vorderseite zeigt in Richtung face=[dx,dz]; colls = [[lx,lz,w,d,h],...] lokal */
function put(g, x, z, face, colls, y = 0, parent) {
  const th = Math.atan2(face[0], face[1]);
  g.position.set(x, y, z); g.rotation.y = th; (parent || (y > 2 ? G.dg : G.eg)).add(g);
  const c = Math.cos(th), s = Math.sin(th);
  (colls || []).forEach(([lx, lz, w, d, h]) => addCollider(x + lx * c + lz * s, z - lx * s + lz * c, w, d, th, y, y + (h || 1)));
  return g;
}
const FACE = { W: [0, 1], E: [0, -1], S: [1, 0], N: [-1, 0] };   // Blickrichtungen (West = Straße)

function plant(h = 1.2, big = true) {
  const g = new THREE.Group();
  Cy(g, M.pot, 0.2 * (h > .8 ? 1 : .6), 0.36 * (h > .8 ? 1 : .6), 0, 0, 0, 0.16 * (h > .8 ? 1 : .6));
  Cy(g, M.soil, 0.17 * (h > .8 ? 1 : .6), 0.02, 0, 0.36 * (h > .8 ? 1 : .6), 0);
  const base = 0.36 * (h > .8 ? 1 : .6);
  const n = big ? 16 : 7;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4, rr_ = 0.05 + (i % 5) * 0.045, yy = base + (h - base) * (0.25 + 0.75 * (i / n));
    const l = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), i % 2 ? M.leaf : M.leaf2);
    l.scale.set(0.16 * (big ? 1 : .55), 0.03, 0.34 * (big ? 1 : .6)); l.position.set(Math.cos(a) * rr_, yy, Math.sin(a) * rr_);
    l.rotation.set(0.5, -a, 0.2); l.castShadow = true; g.add(l);
  }
  Cy(g, M.trunk, 0.012, h - base, 0, base, 0);
  return g;
}
function frameArt(w, h, matIdx, oak = true) {
  const g = new THREE.Group();
  Bx(g, oak ? M.oak : M.black, w, h, 0.03, 0, 0, 0);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), M.art[matIdx % M.art.length]); p.position.set(0, h / 2, 0.0161); g.add(p);
  return g;
}
function flatRug(w, d, mat, mat2) {
  const g = new THREE.Group();
  Bx(g, mat, w, 0.012, d, 0, 0, 0);
  if (mat2) { Bx(g, mat2, w - 0.16, 0.0135, 0.025, 0, 0, d / 2 - 0.08); Bx(g, mat2, w - 0.16, 0.0135, 0.025, 0, 0, -d / 2 + 0.08); Bx(g, mat2, 0.025, 0.0135, d - 0.16, w / 2 - 0.08, 0, 0); Bx(g, mat2, 0.025, 0.0135, d - 0.16, -w / 2 + 0.08, 0, 0); }
  g.children.forEach((c) => { c.castShadow = false; });
  return g;
}
function pendantDome(r = 0.22, hang = 0.6, mat) {
  const g = new THREE.Group();
  Cy(g, M.black, 0.006, hang, 0, 2.68 - hang, 0);
  const sh = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat || M.white); sh.position.y = 2.68 - hang; sh.castShadow = true; g.add(sh);
  const b = new THREE.Mesh(new THREE.SphereGeometry(r * .35, 12, 8), M.bulb); b.position.y = 2.68 - hang + 0.02; g.add(b);
  return g;
}
function floorLamp(h = 1.55) {
  const g = new THREE.Group();
  Cy(g, M.black, 0.12, 0.012, 0, 0, 0); Cy(g, M.black, 0.008, h - 0.2, 0, 0.01, 0);
  const sh = Cy(g, M.paint, 0.17, 0.28, 0, h - 0.22, 0, 0.12, 24); sh.material = M.white;
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), M.bulb); b.position.y = h - 0.1; g.add(b);
  return g;
}
function bookRow(g, x0, x1, y, z, hMax = 0.28) {
  let x = x0;
  while (x < x1 - 0.03) {
    const w = 0.02 + rnd() * 0.035, h = hMax * (0.65 + rnd() * 0.35), m = pick(M.books);
    if (x + w > x1) break; Bx(g, m, w, h, 0.2, x + w / 2, y, z); x += w + 0.002;
    if (rnd() < 0.06) x += 0.06;
  }
}

const BOWL_MAT = (() => { const m = new THREE.MeshStandardMaterial({ color: 0xf4f3ee, roughness: 0.3, side: THREE.DoubleSide }); return m; })();
function bowl(r = 0.15) {
  const pts = []; for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; pts.push(new THREE.Vector2(Math.sin(a) * r, r - Math.cos(a) * r)); }
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), BOWL_MAT); m.castShadow = true; return m;
}
