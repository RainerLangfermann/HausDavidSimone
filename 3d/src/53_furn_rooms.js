'use strict';
/* ============ Spielzimmer, Diele, WC/Dusche, HWR, Garage, Terrasse ============ */
function kallax(cols, rows) {
  const g = new THREE.Group(), W = cols * 0.385 + 0.04, H = rows * 0.385 + 0.04, D = 0.39;
  Bx(g, M.white, 0.04, H, D, -W / 2 + 0.02, 0, 0); Bx(g, M.white, 0.04, H, D, W / 2 - 0.02, 0, 0); Bx(g, M.white, W, 0.04, D, 0, 0, 0); Bx(g, M.white, W, 0.04, D, 0, H - 0.04, 0);
  for (let c = 1; c < cols; c++) Bx(g, M.white, 0.03, H, D, -W / 2 + 0.02 + c * 0.385, 0, 0);
  for (let r = 1; r < rows; r++) Bx(g, M.white, W, 0.03, D, 0, r * 0.385 + 0.01, 0);
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) if (rnd() < 0.55) {
    const x = -W / 2 + 0.02 + (c + .5) * 0.385, y = 0.04 + r * 0.385;
    Bx(g, pick(M.toy.concat([M.fabric, M.rugGrey, M.blue])), 0.32, 0.31, 0.3, x, y, 0.04);
  }
  g.userData = { W, H, D }; return g;
}
function trofast() {
  const g = new THREE.Group(), W = 0.99, H = 0.94, D = 0.44;
  Bx(g, M.pine, 0.02, H, D, -W / 2 + 0.01, 0, 0); Bx(g, M.pine, 0.02, H, D, W / 2 - 0.01, 0, 0); Bx(g, M.pine, W, 0.02, D, 0, H - 0.02, 0); Bx(g, M.pine, W, 0.02, D, 0, 0.1, 0);
  Bx(g, M.pine, W, H - 0.1, 0.01, 0, 0.1, -D / 2 + 0.005);
  [0.1, 0.42, 0.74].forEach((y, r) => { if (r < 2) Bx(g, M.pine, W, 0.02, D, 0, y + 0.3, 0); });
  const cols = [M.toy[0], M.toy[1], M.toy[2], M.toy[3], M.toy[5], M.toy[0]];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) Bx(g, cols[(r * 2 + c) % cols.length], 0.44, 0.27, 0.4, -0.235 + c * 0.47, 0.12 + r * 0.32, D / 2 - 0.2 + 0.02);
  return g;
}
function kidsChair(m) { const g = new THREE.Group(); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => Bx(g, M.pine, 0.03, 0.26, 0.03, x * 0.11, 0, z * 0.11)); Bx(g, m, 0.28, 0.03, 0.28, 0, 0.26, 0); Bx(g, m, 0.28, 0.2, 0.025, 0, 0.29, -0.13); return g; }
function flisat() { const g = new THREE.Group(); Bx(g, M.pine, 0.83, 0.03, 0.58, 0, 0.47, 0); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => Bx(g, M.pine, 0.04, 0.47, 0.04, x * 0.37, 0, z * 0.24)); Bx(g, M.toy[2], 0.4, 0.04, 0.28, 0.1, 0.5, 0.0); return g; }
function tent() {
  const g = new THREE.Group(), mat = M.rug;
  const c = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.4, 4, 1, true), new THREE.MeshStandardMaterial({ color: 0xe9e1d0, roughness: 1, side: THREE.DoubleSide })); c.position.y = 0.7; c.rotation.y = Math.PI / 4; c.castShadow = true; g.add(c);
  [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].forEach(([x, z]) => { const p = Cy(g, M.pine, 0.012, 1.4, x * 0.45, 0, z * 0.45, 0.01, 6); p.rotation.set(z * 0.3, 0, -x * 0.3); });
  Bx(g, M.terracotta, 0.9, 0.03, 0.9, 0, 0.0, 0); void mat; return g;
}
function beanBag(m) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.4, 18, 12), m); b.scale.set(1, 0.7, 1); b.position.y = 0.28; b.castShadow = true; const g = new THREE.Group(); g.add(b); return g; }

function furnishPlay() {
  put(kallax(2, 4), 0.49 + 0.195, 1.3, FACE.S, [[0, 0, 0.77, 0.39, 1.6]]);
  put(kallax(2, 4), 0.49 + 0.195, 2.1, FACE.S, [[0, 0, 0.77, 0.39, 1.6]]);
  put(kallax(4, 2), 0.49 + 0.195, 3.3, FACE.S, [[0, 0, 1.55, 0.39, 0.8]]);
  put(trofast(), 4.0975 - 0.22, 1.8, FACE.N, [[0, 0, 0.99, 0.44, 0.94]]);
  put(trofast(), 4.0975 - 0.22, 2.85, FACE.N, [[0, 0, 0.99, 0.44, 0.94]]);
  put(flatRug(2.2, 2.2, M.blue, M.rug), 2.2, 2.55, FACE.W);
  put(flisat(), 2.0, 2.4, FACE.W, [[0, 0, 0.83, 0.58, 0.5]]);
  put(kidsChair(M.toy[0]), 1.55, 2.4, FACE.S, [[0, 0, 0.3, 0.3, 0.5]]); put(kidsChair(M.toy[3]), 2.45, 2.4, FACE.N, [[0, 0, 0.3, 0.3, 0.5]]);
  put(tent(), 1.55, 3.7, FACE.W, [[0, 0, 1.0, 1.0, 1.4]]);
  put(beanBag(M.terracotta), 3.1, 3.0, FACE.W, [[0, 0, 0.8, 0.8, 0.5]]);
  put(beanBag(M.mustard), 3.5, 0.95, FACE.W, [[0, 0, 0.8, 0.8, 0.5]]);
  put(plant(1.2, true), 0.85, 0.85, FACE.W, [[0, 0, 0.4, 0.4, 1.2]]);
  for (let i = 0; i < 7; i++) { const c = Bx(G.eg, M.toy[i % 6], 0.08, 0.08, 0.08, 2.7 + (rnd() - .5) * .6, 0.012, 2.9 + (rnd() - .5) * .5, rnd() * 3); c.castShadow = false; }
  Bx(G.eg, M.toy[1], 0.08, 0.08, 0.08, 2.75, 0.092, 2.95, 0.4);
  const poster = (z, i) => { const f = frameArt(0.4, 0.55, i + 4, false); f.position.set(0.49 + 0.02, 1.7, z); f.rotation.y = Math.PI / 2; G.eg.add(f); };
  poster(2.0, 0); poster(2.6, 1); poster(3.9, 2);
  const d = pendantDome(0.25, 0.55, M.terracotta); d.position.set(2.3, 0, 2.5); G.eg.add(d);
  [[1.2, 1.2], [3.3, 1.2], [1.2, 3.6], [3.3, 3.6]].forEach(([x, z]) => { const s = Cy(G.eg, M.bulb, 0.05, 0.012, x, 2.665, z); s.castShadow = false; });
}

function hemnesCabinet(w = 0.89, h = 1.05) {
  const g = new THREE.Group(), D = 0.3;
  Bx(g, M.white, w, h - 0.1, D, 0, 0.1, 0); Bx(g, M.blackMat, w - 0.03, 0.1, D - 0.04, 0, 0, 0);
  Bx(g, M.paint, w - 0.02, (h - 0.12) / 2 - 0.01, 0.02, 0, 0.11, D / 2 + 0.008); Bx(g, M.paint, w - 0.02, (h - 0.12) / 2 - 0.01, 0.02, 0, 0.11 + (h - 0.12) / 2, D / 2 + 0.008);
  Cy(g, M.black, 0.018, 0.025, -0.0, 0.3, D / 2 + 0.02, 0.018).rotation.x = Math.PI / 2; Cy(g, M.black, 0.018, 0.025, 0.0, 0.8, D / 2 + 0.02, 0.018).rotation.x = Math.PI / 2;
  Bx(g, M.paint, w + 0.02, 0.025, D + 0.02, 0, h, 0);
  return g;
}
function coatRack() {
  const g = new THREE.Group();
  Bx(g, M.white, 1.1, 0.2, 0.025, 0, 1.55, 0); Bx(g, M.white, 1.1, 0.03, 0.12, 0, 1.78, 0.05);
  const cols = [M.fabricGrey, M.mustard, M.blue, M.terracotta, M.fabricDark];
  for (let i = 0; i < 5; i++) {
    const x = -0.44 + i * 0.22; Cy(g, M.black, 0.01, 0.05, x, 1.58, 0.04, 0.01).rotation.x = Math.PI / 2;
    if (i !== 2) { const j = RB(g, cols[i], 0.3, 0.75, 0.07, x, 0.82, 0.07, 0.08, 0.03); void j; }
  }
  return g;
}
function bench() {
  const g = new THREE.Group();
  Bx(g, M.oakLight, 1.1, 0.04, 0.35, 0, 0.45, 0); Bx(g, M.white, 1.06, 0.03, 0.3, 0, 0.2, 0); [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([x, z]) => Bx(g, M.white, 0.04, 0.45, 0.04, x * 0.52, 0, z * 0.15));
  RB(g, M.rugGrey, 0.9, 0.05, 0.3, 0, 0.49, 0, 0.02, 0.015);
  Bx(g, M.blue, 0.3, 0.12, 0.2, -0.3, 0.2, 0, 0).rotation.y = 0; Bx(g, M.fabric, 0.3, 0.12, 0.2, 0.1, 0.23, 0, 0);
  return g;
}
function mirrorPanel(w, h) {
  const g = new THREE.Group();
  Bx(g, M.oakLight, w + 0.05, h + 0.05, 0.02, 0, 0, 0).position.y = h / 2;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ color: 0xdfe6ea, metalness: 1, roughness: 0.04 })); m.position.set(0, h / 2, 0.011); g.add(m);
  return g;
}
function ivar(w = 0.83, h = 1.74, D = 0.3) {
  const g = new THREE.Group(), p = M.pine;
  [-w / 2 + 0.02, w / 2 - 0.02].forEach((x) => Bx(g, p, 0.04, h, D, x, 0, 0));
  [0.1, 0.5, 0.9, 1.3, h - 0.03].forEach((y, i) => { Bx(g, p, w - 0.04, 0.025, D, 0, y, 0); if (i < 4) { const c = pick([M.white, M.fabric, M.blue, M.terracotta]); Bx(g, c, w * 0.38, 0.28, D * 0.8, -w * 0.2 + (rnd() < .5 ? 0 : 0.0), y + 0.025, 0); Bx(g, pick([M.fabricDark, M.rugGrey, M.white]), w * 0.3, 0.22, D * 0.75, w * 0.22, y + 0.025, 0); } });
  return g;
}
function washer(h = 0.85) {
  const g = new THREE.Group();
  Bx(g, M.white, 0.6, h, 0.6, 0, 0, 0); Bx(g, M.rugGrey, 0.5, 0.06, 0.005, 0, h - 0.09, 0.302);
  const r = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.025, 10, 28), M.steel); r.position.set(0, h * 0.45, 0.305); g.add(r);
  const dsk = new THREE.Mesh(new THREE.CircleGeometry(0.17, 24), M.tv); dsk.position.set(0, h * 0.45, 0.31); g.add(dsk);
  return g;
}
function toilet() {
  const g = new THREE.Group();
  Bx(g, M.ceramic, 0.38, 0.36, 0.52, 0, 0.0, 0.0).position.y = 0.18; const bowlMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.17, 0.4, 16), M.ceramic); bowlMesh.scale.set(1, 1, 1.25); bowlMesh.position.set(0, 0.2, 0.1); g.add(bowlMesh);
  Bx(g, M.ceramic, 0.4, 0.04, 0.5, 0, 0.4, 0.05); Bx(g, M.ceramic, 0.38, 0.8, 0.2, 0, 0.0, -0.3).position.y = 0.4;
  Bx(g, M.steel, 0.2, 0.12, 0.01, 0, 0.85, -0.19);
  return g;
}
function furnishHall() {
  put(hemnesCabinet(0.8, 1.05), 4.2375 + 0.16, 9.85, FACE.S, [[0, 0, 0.8, 0.3, 1.05]]);
  const mp = mirrorPanel(0.5, 1.2); mp.position.set(4.2375 + 0.012, 1.15, 9.85); mp.rotation.y = Math.PI / 2; G.eg.add(mp);
  put(coatRack(), 6.75 - 0.0, 8.25, FACE.N, [], 0);
  put(bench(), 6.75 - 0.2, 8.25, FACE.N, [[0, 0, 1.1, 0.35, 0.55]]);
  put(flatRug(0.9, 3.8, M.rugGrey, M.rug), 5.5, 8.2, FACE.W);
  put(flatRug(1.2, 1.9, M.rug, M.rugGrey), 6.1, 6.0, FACE.W);
  put(hemnesCabinet(1.1, 0.95), 3.55, 7.0725 - 0.17, FACE.E, [[0, 0, 1.1, 0.3, 0.95]]);
  const lamp = Cy(G.eg, M.white, 0.1, 0.22, 3.2, 0.96, 6.9, 0.07); void lamp; plant(0.5, false);
  const pl = plant(1.6, true); put(pl, 3.25, 5.55, FACE.W, [[0, 0, 0.4, 0.4, 1.5]]);
  [0, 1].forEach((i) => { const f = frameArt(0.4, 0.55, i + 5, i === 0); f.position.set(3.35 + i * 0.5, 1.5, 7.0725 - 0.01); f.rotation.y = Math.PI; G.eg.add(f); });
  put(ivar(0.83, 1.74, 0.3), 7.45, 5.19 + 0.17, FACE.W, [[0, 0, 0.83, 0.3, 1.74]]);
  const d1 = pendantDome(0.24, 0.5, M.white); d1.position.set(5.2, 0, 6.6); G.eg.add(d1);
  const d2 = pendantDome(0.2, 0.4, M.white); d2.position.set(5.5, 0, 9.3); G.eg.add(d2);
  [[3.6, 5.8], [5.0, 5.2], [5.5, 7.6], [6.0, 8.6], [7.4, 5.8]].forEach(([x, z]) => { const s = Cy(G.eg, M.bulb, 0.05, 0.012, x, 2.665, z); s.castShadow = false; });
}
function furnishWet() {
  // WC
  put(toilet(), 3.55, 9.5 - 0.3, FACE.E, [[0, 0.1, 0.4, 0.8, 0.8]]);
  const sinkBase = new THREE.Group(); Bx(sinkBase, M.white, 0.4, 0.5, 0.55, 0, 0.35, 0); Bx(sinkBase, M.ceramic, 0.4, 0.14, 0.5, 0, 0.82, 0); Cy(sinkBase, M.steel, 0.012, 0.18, 0.0, 0.96, -0.2, 0.012);
  put(sinkBase, 2.0175 + 0.2, 8.85, FACE.S, [[0, 0, 0.4, 0.55, 0.9]]);
  const mp = mirrorPanel(0.45, 0.7); mp.position.set(2.0175 + 0.012, 1.2, 8.85); mp.rotation.y = Math.PI / 2; G.eg.add(mp);
  // Dusche
  Bx(G.eg, M.ceramic, 1.1, 0.04, 1.0, 3.52, 0.0, 7.7); Cy(G.eg, M.steel, 0.02, 0.05, 3.2, 0.04, 7.7, 0.02);
  Cy(G.eg, M.steel, 0.012, 0.35, 3.5, 2.2, 7.4, 0.012); const rain = Cy(G.eg, M.steel, 0.12, 0.012, 3.5, 2.2, 7.5, 0.12); void rain;
  Bx(G.eg, M.steel, 0.12, 0.12, 0.03, 3.5, 1.1, 7.2); Cy(G.eg, M.steel, 0.01, 0.8, 3.9, 1.0, 7.2, 0.01);
  [[2.5, 8.6], [3.5, 9.0], [3.5, 7.7]].forEach(([x, z]) => { const s = Cy(G.eg, M.bulb, 0.05, 0.012, x, 2.665, z); s.castShadow = false; });
  // Hauswirtschaftsraum
  const w1 = washer(); put(w1, 0.8, 4.6025 + 0.3, FACE.W, [[0, 0, 0.6, 0.6, 0.85]]);
  const w2 = washer(); put(w2, 1.41, 4.6025 + 0.3, FACE.W, [[0, 0, 0.6, 0.6, 0.85]]);
  const util = kRun([{ w: 0.8, k: 'door' }], {}); put(util, 1.72, 4.6025, FACE.W, [[0.4, 0.3, 0.8, 0.6, 0.9]]);
  Bx(G.eg, M.steel, 0.6, 0.012, 0.4, 2.12, 0.9, 4.6025 + 0.3); Cy(G.eg, M.steel, 0.012, 0.25, 2.12, 0.9, 4.75, 0.012);
  put(ivar(0.83, 1.74, 0.3), 0.49 + 0.15, 7.85, FACE.S, [[0, 0, 0.83, 0.3, 1.74]]);
  const rack = new THREE.Group(); Bx(rack, M.steel, 0.02, 1.7, 0.02, -0.4, 0, 0); Bx(rack, M.steel, 0.02, 1.7, 0.02, 0.4, 0, 0); Bx(rack, M.steel, 0.82, 0.02, 0.02, 0, 1.68, 0);
  for (let i = 0; i < 5; i++) { Bx(rack, [M.fabricGrey, M.blue, M.rug, M.mustard, M.fabric][i], 0.12, 0.7, 0.02, -0.3 + i * 0.15, 0.98, 0); }
  put(rack, 1.2, 8.85, FACE.W, [[0, 0, 0.85, 0.12, 1.7]]);
  const basket = Cy(G.eg, M.warm, 0.2, 0.4, 1.7, 0, 8.9, 0.22); void basket; addCollider(1.7, 8.9, 0.42, 0.42, 0, 0, 0.4);
  [[1.5, 6.0], [1.6, 8.0]].forEach(([x, z]) => { const s = Cy(G.eg, M.bulb, 0.05, 0.012, x, 2.665, z); s.castShadow = false; });
}
function car() {
  const g = new THREE.Group(), body = new THREE.MeshStandardMaterial({ color: 0x2f3a45, roughness: 0.25, metalness: 0.7 });
  RB(g, body, 1.85, 0.6, 4.6, 0, 0.3, 0, 0.18, 0.08);
  RB(g, body, 1.7, 0.55, 2.5, 0, 0.8, -0.2, 0.2, 0.08);
  [[0.9, 1.4], [-0.9, 1.4], [0.9, -1.4], [-0.9, -1.4]].forEach(([x, z]) => { const w = Cy(g, M.blackMat, 0.34, 0.24, x, 0.0, z, 0.34, 20); w.rotation.z = Math.PI / 2; w.position.y = 0.34; });
  const gl = new THREE.MeshStandardMaterial({ color: 0x0d1318, roughness: 0.05, metalness: 0.6 });
  Bx(g, gl, 1.72, 0.42, 2.2, 0, 0.84, -0.2); Bx(g, M.white, 1.5, 0.12, 0.02, 0, 0.5, 2.3); [-0.6, 0.6].forEach((x) => Bx(g, M.bulb, 0.3, 0.06, 0.02, x, 0.55, 2.3));
  return g;
}
function bicycle() {
  const g = new THREE.Group();
  [0.45, -0.45].forEach((z) => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.015, 6, 24), M.black); w.rotation.y = Math.PI / 2; w.position.set(0, 0.36, z); w.castShadow = true; g.add(w); });
  const fr = (a, b, c, d) => { const L = Math.hypot(c - a, d - b), m = Bx(g, M.terracotta, 0.025, 0.025, L, 0, 0, 0); m.position.set(0, (b + d) / 2, (a + c) / 2); m.rotation.x = Math.atan2(-(d - b), c - a); };
  fr(-0.45, 0.36, 0, 0.36); fr(0, 0.36, 0.1, 0.75); fr(0.1, 0.75, 0.45, 0.75); fr(0.45, 0.75, 0.45, 0.36);
  Bx(g, M.black, 0.04, 0.03, 0.2, 0, 0.9, -0.1); Bx(g, M.black, 0.3, 0.03, 0.03, 0, 0.82, 0.45);
  return g;
}
function furnishGarage() {
  put(car(), -5.5, 5.0, FACE.E, [[0, 0, 1.9, 4.6, 1.5]]);
  put(bicycle(), -1.0, 6.8, FACE.N, [[0, 0, 0.3, 1.8, 1.0]]); put(bicycle(), -1.0, 5.9, FACE.N, [[0, 0, 0.3, 1.8, 1.0]]);
  put(ivar(0.83, 1.74, 0.3), -3.55, 1.86 - 0.17, FACE.E, [[0, 0, 0.83, 0.3, 1.74]], GAR_FLOOR); put(ivar(0.83, 1.74, 0.3), -2.7, 1.86 - 0.17, FACE.E, [[0, 0, 0.83, 0.3, 1.74]], GAR_FLOOR);
  // Hausanschlussraum / Heizung
  const boiler = new THREE.Group(); Cy(boiler, M.white, 0.32, 1.75, 0, 0, 0, 0.32, 24); Cy(boiler, M.steel, 0.28, 0.05, 0, 1.75, 0, 0.28); [0.1, 0.25].forEach((dx) => Cy(boiler, M.zinc, 0.025, 0.4, dx - 0.2, 1.8, 0.0, 0.025));
  put(boiler, -5.7, 0.9, FACE.E, [[0, 0, 0.64, 0.64, 2.0]], GAR_FLOOR);
  const cab = new THREE.Group(); Bx(cab, M.white, 0.7, 0.9, 0.2, 0, 1.0, 0); Bx(cab, M.anthracite, 0.66, 0.86, 0.02, 0, 1.02, 0.1);
  put(cab, -4.6, -0.24 + 0.1, FACE.W, [], GAR_FLOOR);
  [[-5.5, 4.0], [-4.5, 1.0], [-3.0, 6.5], [-2.0, 0.8], [-3.0, 2.5]].forEach(([x, z]) => { const s = Cy(G.eg, M.bulb, 0.06, 0.012, x, 2.705, z); s.castShadow = false; });
}
function furnishTerrace() {
  const t = new THREE.Group(); Cy(t, M.oakLight, 0.6, 0.04, 0, 0.72, 0, 0.6, 32); Cy(t, M.black, 0.04, 0.72, 0, 0, 0, 0.04, 8);
  put(t, 14.2, 3.0, FACE.W, [[0, 0, 1.2, 1.2, 0.8]], -0.18, G.out);
  [0, 1.57, 3.14, 4.71].forEach((a) => { const c = new THREE.Group(); RB(c, M.rugGrey, 0.46, 0.05, 0.46, 0, 0.43, 0, 0.04, 0.02); Bx(c, M.black, 0.46, 0.45, 0.03, 0, 0.45, -0.22); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => Bx(c, M.black, 0.03, 0.44, 0.03, x * 0.2, 0, z * 0.2)); put(c, 14.2 + Math.sin(a) * 0.85, 3.0 + Math.cos(a) * 0.85, [-Math.sin(a), -Math.cos(a)], [[0, 0, 0.5, 0.5, 0.9]], -0.18, G.out); });
  const pot = plant(1.4, true); put(pot, 12.9, 1.2, FACE.W, [], -0.18, G.out); const pot2 = plant(1.2, true); put(pot2, 12.9, 8.7, FACE.W, [], -0.18, G.out);
}
function furnish() {
  furnishLiving(); furnishKitchen(); furnishPlay(); furnishHall(); furnishWet(); furnishGarage(); furnishTerrace();
  if (typeof furnishUpper === 'function') furnishUpper();
}
