'use strict';
/* ============ Obergeschoss: Kind 1, Eltern, Bad, Kind 2, Ankleide, Flur ============ */
const DGY = SLAB_T, DG_CEIL = 5.6;

function tableLamp() {
  const g = new THREE.Group();
  Cy(g, M.white, 0.06, 0.025, 0, 0, 0); Cy(g, M.white, 0.01, 0.2, 0, 0.02, 0);
  Cy(g, M.fabric, 0.11, 0.17, 0, 0.2, 0, 0.075, 20);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), M.bulb); b.position.y = 0.27; g.add(b);
  return g;
}
/* Bett: Kopfende bei -z, Fußende bei +z */
function bedIkea(w, l, linen) {
  const g = new THREE.Group(), fr = M.oakLight;
  Bx(g, fr, w, 0.2, l, 0, 0.1, 0);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => Bx(g, fr, 0.06, 0.1, 0.06, x * (w / 2 - 0.05), 0, z * (l / 2 - 0.05)));
  Bx(g, fr, w, 0.95, 0.05, 0, 0.1, -l / 2 + 0.025);
  Bx(g, fr, w, 0.45, 0.04, 0, 0.1, l / 2 - 0.02);
  RB(g, M.white, w - 0.1, 0.22, l - 0.14, 0, 0.3, 0, 0.06, 0.03);
  RB(g, linen, w - 0.04, 0.12, l - 0.5, 0, 0.44, 0.2, 0.05, 0.03);
  const n = w > 1.2 ? 2 : 1, pw = n === 2 ? w / 2 - 0.1 : w - 0.3;
  for (let i = 0; i < n; i++) RB(g, M.rug, pw, 0.14, 0.38, n === 2 ? (i ? 1 : -1) * (w / 4) : 0, 0.52, -l / 2 + 0.32, 0.06, 0.04, -0.18, 0);
  RB(g, M.mustard === linen ? M.rugGrey : M.mustard, w - 0.02, 0.035, 0.36, 0, 0.56, l / 2 - 0.4, 0.015, 0.012);
  return g;
}
function nightstand() {
  const g = new THREE.Group();
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => Cy(g, M.oakLight, 0.02, 0.1, x * 0.2, 0, z * 0.15, 0.016));
  Bx(g, M.white, 0.46, 0.4, 0.36, 0, 0.1, 0);
  Bx(g, M.paint, 0.42, 0.17, 0.018, 0, 0.12, 0.18); Bx(g, M.paint, 0.42, 0.17, 0.018, 0, 0.32, 0.18);
  Cy(g, M.black, 0.014, 0.02, 0, 0.2, 0.2, 0.014, 10).rotation.x = Math.PI / 2; Cy(g, M.black, 0.014, 0.02, 0, 0.4, 0.2, 0.014, 10).rotation.x = Math.PI / 2;
  Bx(g, M.oakLight, 0.5, 0.025, 0.4, 0, 0.5, 0);
  const l = tableLamp(); l.position.set(0, 0.525, -0.04); g.add(l);
  return g;
}
function pax(w = 1.0, h = 2.01) {
  const g = new THREE.Group(), D = 0.58, n = w > 0.9 ? 2 : 1, dw = w / n;
  Bx(g, M.white, w, h, D, 0, 0, 0);
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + dw * (i + 0.5);
    Bx(g, M.paint, dw - 0.008, h - 0.05, 0.018, x, 0.025, D / 2 + 0.009);
    Bx(g, M.black, 0.012, 0.45, 0.022, n === 2 ? (i ? x - dw / 2 + 0.05 : x + dw / 2 - 0.05) : x + dw / 2 - 0.05, h / 2 - 0.1, D / 2 + 0.028);
  }
  return g;
}
function dresser(w, h, rows, mat) {
  const g = new THREE.Group(), D = 0.48, cols = w > 1.1 ? 2 : 1, dh = (h - 0.14) / rows, m = mat || M.white;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => Bx(g, M.black, 0.04, 0.08, 0.04, x * (w / 2 - 0.04), 0, z * (D / 2 - 0.04)));
  Bx(g, m, w, h - 0.08, D, 0, 0.08, 0);
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
    const x = -w / 2 + (w / cols) * (c + 0.5), y = 0.1 + r * dh;
    Bx(g, M.paint, w / cols - 0.03, dh - 0.015, 0.018, x, y, D / 2 + 0.009);
    Bx(g, M.black, 0.16, 0.012, 0.02, x, y + dh * 0.7, D / 2 + 0.028);
  }
  return g;
}
function deskIkea(w = 1.05, d = 0.5) {
  const g = new THREE.Group();
  Bx(g, M.white, w, 0.03, d, 0, 0.72, 0);
  [[-1, -1], [-1, 1]].forEach(([x, z]) => Bx(g, M.white, 0.04, 0.72, 0.04, x * (w / 2 - 0.03), 0, z * (d / 2 - 0.03)));
  Bx(g, M.white, 0.34, 0.6, d - 0.03, w / 2 - 0.19, 0.12, 0); Bx(g, M.paint, 0.32, 0.26, 0.018, w / 2 - 0.19, 0.4, d / 2 - 0.005); Bx(g, M.paint, 0.32, 0.26, 0.018, w / 2 - 0.19, 0.14, d / 2 - 0.005);
  Bx(g, M.steel, 0.3, 0.012, 0.21, -0.12, 0.75, 0.04);
  const sc = Bx(g, M.tv, 0.3, 0.2, 0.01, -0.12, 0.76, -0.07); sc.rotation.x = -0.25;
  const l = tableLamp(); l.position.set(-w / 2 + 0.1, 0.75, -0.14); l.scale.setScalar(0.85); g.add(l);
  return g;
}
function deskChair() {
  const g = new THREE.Group();
  Cy(g, M.black, 0.26, 0.03, 0, 0.03, 0, 0.26, 5); Cy(g, M.black, 0.025, 0.4, 0, 0.06, 0, 0.025);
  RB(g, M.fabricGrey, 0.44, 0.08, 0.44, 0, 0.44, 0, 0.04, 0.03); RB(g, M.fabricGrey, 0.4, 0.38, 0.06, 0, 0.54, -0.2, 0.05, 0.025);
  return g;
}
function bathtub(L = 1.7, W = 0.75) {
  const g = new THREE.Group(), t = 0.07, H = 0.56;
  Bx(g, M.ceramic, L, 0.1, W, 0, 0, 0);
  Bx(g, M.ceramic, L, H, t, 0, 0, -W / 2 + t / 2); Bx(g, M.ceramic, L, H, t, 0, 0, W / 2 - t / 2);
  Bx(g, M.ceramic, t, H, W, -L / 2 + t / 2, 0, 0); Bx(g, M.ceramic, t, H, W, L / 2 - t / 2, 0, 0);
  Cy(g, M.steel, 0.016, 0.22, L / 2 - 0.035, H, 0, 0.016, 10); Bx(g, M.steel, 0.12, 0.022, 0.022, L / 2 - 0.095, H + 0.2, 0);
  return g;
}
function vanity(w = 1.4) {
  const g = new THREE.Group(), D = 0.47, n = Math.round(w / 0.7);
  Bx(g, M.oakLight, w, 0.5, D, 0, 0.35, 0);
  Bx(g, M.ceramic, w, 0.08, D + 0.02, 0, 0.85, 0.01);
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + (w / n) * (i + 0.5);
    Bx(g, M.white, w / n - 0.03, 0.44, 0.018, x, 0.38, D / 2 + 0.009); Bx(g, M.black, 0.2, 0.012, 0.02, x, 0.78, D / 2 + 0.028);
    Cy(g, new THREE.MeshStandardMaterial({ color: 0xdfe4e6, roughness: 0.2, envMapIntensity: 0.2 }), 0.17, 0.004, x, 0.931, 0.04, 0.17, 32).castShadow = false;
    Cy(g, M.steel, 0.012, 0.16, x, 0.93, -0.17, 0.012, 10); Bx(g, M.steel, 0.014, 0.014, 0.1, x, 1.06, -0.12);
  }
  const mp = mirrorPanel(w - 0.1, 0.85); mp.position.set(0, 1.2, -D / 2 + 0.012); g.add(mp);
  Bx(g, M.bulb, w * 0.5, 0.03, 0.05, 0, 2.1, -D / 2 + 0.04).castShadow = false;
  return g;
}
function showerCabin() {
  const g = new THREE.Group(), glass = (w, h, x, z, ry) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M.glass); p.position.set(x, h / 2 + 0.04, z); p.rotation.y = ry; g.add(p); };
  Bx(g, M.ceramic, 1.04, 0.04, 1.04, 0, 0, 0); Cy(g, M.steel, 0.04, 0.006, 0.15, 0.04, 0.15, 0.04, 16);
  glass(1.04, 2.0, 0.52, 0, Math.PI / 2); glass(0.55, 2.0, -0.25, -0.52, 0);
  Bx(g, M.steel, 0.025, 2.04, 0.025, 0.52, 0, 0.52); Bx(g, M.steel, 0.025, 2.04, 0.025, 0.52, 0, -0.52); Bx(g, M.steel, 0.025, 2.04, 0.025, 0.0, 0, -0.52);
  Bx(g, M.steel, 0.025, 0.025, 1.06, 0.52, 2.04, 0); Bx(g, M.steel, 0.55, 0.025, 0.025, -0.25, 2.04, -0.52);
  Cy(g, M.steel, 0.012, 1.2, -0.3, 0.9, 0.5, 0.012, 8); Bx(g, M.steel, 0.02, 0.02, 0.3, -0.3, 2.08, 0.36); Cy(g, M.steel, 0.12, 0.012, -0.3, 2.04, 0.22, 0.12, 24);
  Bx(g, M.steel, 0.1, 0.1, 0.03, -0.3, 1.0, 0.5);
  return g;
}
function radiator() {
  const g = new THREE.Group();
  [-0.24, 0.24].forEach((x) => Bx(g, M.white, 0.025, 1.2, 0.04, x, 0, 0));
  for (let i = 0; i < 9; i++) Bx(g, M.white, 0.5, 0.022, 0.03, 0, 0.06 + i * 0.135, 0);
  RB(g, M.blue, 0.42, 0.62, 0.05, 0, 0.5, 0.04, 0.02, 0.012);
  return g;
}
function spotDG(x, z) { const s = Cy(G.dg, M.bulb, 0.05, 0.012, x, DG_CEIL - 0.014, z); s.castShadow = false; }
function wallArtDG(x, z, face, y, w, h, i, oak) { put(frameArt(w, h, i, oak !== false), x, z, face, null, DGY + y); }
function pendantDG(x, z, r, hang, mat) { const d = pendantDome(r, hang, mat); d.position.set(x, DGY, z); G.dg.add(d); }

function furnishUpper() {
  const D = DGY;
  // ---- Kind 1 (Nord-Ost) ----
  put(bedIkea(0.9, 2.0, M.blue), 1.49, 1.1, FACE.S, [[0, 0, 0.9, 2.0, 0.6]], D);
  put(deskIkea(), 0.74, 2.9, FACE.S, [[0, 0, 1.05, 0.5, 0.8]], D); put(deskChair(), 1.35, 2.95, FACE.N, [[0, 0, 0.5, 0.5, 0.9]], D);
  put(pax(1.0), 3.69, 2.45, FACE.N, [[0, 0, 1.0, 0.58, 2.0]], D); put(pax(0.5), 3.69, 3.2, FACE.N, [[0, 0, 0.5, 0.58, 2.0]], D);
  put(billy(0.8, true), 1.5, 4.35, FACE.E, [[0, 0, 0.8, 0.28, 2.02]], D); put(billy(0.8, true), 2.3, 4.35, FACE.E, [[0, 0, 0.8, 0.28, 2.02]], D);
  put(plant(0.9, false), 0.8, 4.2, FACE.W, [[0, 0, 0.3, 0.3, 0.9]], D);
  put(flatRug(1.8, 1.6, M.mustard, M.rug), 2.4, 2.7, FACE.W, null, D);
  put(beanBag(M.terracotta), 3.25, 1.2, FACE.W, [[0, 0, 0.8, 0.8, 0.5]], D);
  wallArtDG(0.506, 0.9, FACE.S, 1.25, 0.4, 0.5, 4, false); wallArtDG(0.506, 1.4, FACE.S, 1.25, 0.4, 0.5, 6, false);
  pendantDG(2.3, 2.5, 0.22, 0.5, M.mustard);
  [[1.2, 3.6], [3.0, 3.6], [3.0, 2.2], [1.6, 2.3]].forEach(([x, z]) => spotDG(x, z));

  // ---- Eltern (Süd-Ost) ----
  put(bedIkea(1.6, 2.0, M.rugGrey), 8.1675 + 1.0, 2.4, FACE.S, [[0, 0, 1.6, 2.0, 0.6]], D);
  put(nightstand(), 8.1675 + 0.19, 1.37, FACE.S, [[0, 0, 0.5, 0.4, 0.55]], D); put(nightstand(), 8.1675 + 0.19, 3.47, FACE.S, [[0, 0, 0.5, 0.4, 0.55]], D);
  wallArtDG(8.1675 + 0.016, 2.4, FACE.S, 1.35, 0.9, 0.6, 1, true);
  put(flatRug(2.4, 2.0, M.rug, M.rugGrey), 9.7, 2.4, FACE.W, null, D);
  put(dresser(1.6, 0.78, 3, M.oakLight), 10.4, 4.4925 - 0.24, FACE.E, [[0, 0, 1.6, 0.48, 0.8]], D);
  put(mirrorPanel(0.9, 0.8), 10.4, 4.4925 - 0.012, FACE.E, null, D + 1.1);
  put(strandmon(), 11.15, 1.3, FACE.N, [[0, 0, 0.85, 0.9, 0.9]], D);
  put(floorLamp(1.5), 11.5, 2.0, FACE.W, [[0, 0, 0.3, 0.3, 1.5]], D);
  put(plant(1.5, true), 11.4, 4.0, FACE.W, [[0, 0, 0.4, 0.4, 1.5]], D);
  pendantDG(9.9, 2.4, 0.24, 0.5, M.white);
  [[9.0, 2.3], [10.8, 2.3], [9.0, 3.7], [10.8, 3.7]].forEach(([x, z]) => spotDG(x, z));

  // ---- Bad (mit Gaube) ----
  const tile = new THREE.Group(); Bx(tile, new THREE.MeshStandardMaterial({ color: 0xcfd3d4, roughness: 0.6, envMapIntensity: 0.12 }), 3.835, 0.012, 4.0, 0, 0, 0); tile.children[0].castShadow = false;
  put(tile, 6.075, 2.4925, FACE.W, null, D);
  put(bathtub(1.7, 0.75), 6.12, 0.9, FACE.W, [[0, 0, 1.7, 0.75, 0.6]], D);
  put(showerCabin(), 4.68, 3.97, FACE.W, [[0.52, 0, 0.04, 1.04, 2.0], [-0.25, -0.52, 0.55, 0.04, 2.0]], D);
  put(vanity(1.4), 7.1, 4.4925 - 0.235, FACE.E, [[0, 0, 1.4, 0.47, 0.95]], D);
  put(toilet(), 7.62, 3.1, FACE.N, [[0, 0.1, 0.4, 0.8, 0.8]], D);
  put(radiator(), 7.9925 - 0.03, 1.9, FACE.N, null, D + 0.5);
  put(hemnesCabinet(0.5, 1.6), 4.1575 + 0.15, 1.5, FACE.S, [[0, 0, 0.5, 0.3, 1.6]], D);
  put(plant(1.0, true), 7.6, 1.2, FACE.W, [[0, 0, 0.35, 0.35, 1.0]], D);
  wallArtDG(7.9925 - 0.016, 3.1, FACE.N, 1.35, 0.45, 0.6, 3, false);
  [[5.0, 2.5], [6.9, 2.5], [5.4, 3.7], [7.0, 3.6]].forEach(([x, z]) => spotDG(x, z));

  // ---- Kind 2 (Nord-West) ----
  put(bedIkea(0.9, 2.0, M.fabricGrey), 1.49, 8.6, FACE.S, [[0, 0, 0.9, 2.0, 0.6]], D);
  put(nightstand(), 0.49 + 0.19, 7.72, FACE.S, [[0, 0, 0.5, 0.4, 0.55]], D);
  put(deskIkea(), 0.74, 6.9, FACE.S, [[0, 0, 1.05, 0.5, 0.8]], D); put(deskChair(), 1.35, 6.95, FACE.N, [[0, 0, 0.5, 0.5, 0.9]], D);
  put(pax(1.0), 2.5, 5.12, FACE.N, [[0, 0, 1.0, 0.58, 2.0]], D);
  put(billy(0.8, true), 3.92, 8.0, FACE.N, [[0, 0, 0.8, 0.28, 2.02]], D);
  put(kallax(2, 2), 4.0625 - 0.195, 8.8, FACE.N, [[0, 0, 0.81, 0.39, 0.8]], D);
  put(flatRug(1.6, 2.0, M.terracotta, M.rug), 1.5, 5.9, FACE.W, null, D);
  put(beanBag(M.mustard), 1.2, 5.3, FACE.W, [[0, 0, 0.8, 0.8, 0.5]], D);
  put(plant(1.1, true), 3.5, 7.65, FACE.W, [[0, 0, 0.35, 0.35, 1.1]], D);
  wallArtDG(0.506, 8.6, FACE.S, 1.2, 0.5, 0.7, 5, true);
  pendantDG(1.8, 6.2, 0.22, 0.5, M.terracotta);
  [[1.5, 5.0], [1.8, 7.6], [3.4, 6.6], [3.2, 8.0]].forEach(([x, z]) => spotDG(x, z));

  // ---- Ankleide (Süd-West) ----
  [[9.75, 1.0], [10.75, 1.0], [11.5, 0.5]].forEach(([x, w]) => put(pax(w), x, 4.6075 + 0.29, FACE.W, [[0, 0, w, 0.58, 2.0]], D));
  put(pax(1.0), 8.175 + 0.29, 7.9, FACE.S, [[0, 0, 1.0, 0.58, 2.0]], D);
  put(dresser(0.9, 0.9, 3, M.white), 8.175 + 0.24, 8.95, FACE.S, [[0, 0, 0.9, 0.48, 0.9]], D);
  put(deskIkea(), 11.5, 7.1, FACE.N, [[0, 0, 1.05, 0.5, 0.8]], D); put(deskChair(), 10.9, 7.1, FACE.S, [[0, 0, 0.5, 0.5, 0.9]], D);
  put(bench(), 10.0, 8.6, FACE.W, [[0, 0, 1.1, 0.35, 0.55]], D);
  put(flatRug(2.0, 1.4, M.rugGrey, M.rug), 10.1, 6.2, FACE.W, null, D);
  put(mirrorPanel(0.5, 1.5), 9.2375 + 0.012, 7.0, FACE.S, null, D + 0.35);
  [[9.7, 6.0], [10.9, 5.9], [9.7, 7.6], [10.9, 7.8]].forEach(([x, z]) => spotDG(x, z));

  // ---- Flur / Galerie ----
  put(flatRug(3.0, 0.9, M.rugGrey, M.rug), 5.7, 5.6, FACE.W, null, D);
  put(billy(0.8, true), 4.55, 4.6075 + 0.14, FACE.W, [[0, 0, 0.8, 0.28, 2.02]], D);
  put(hemnesCabinet(0.89, 1.05), 7.2, 4.6075 + 0.15, FACE.W, [[0, 0, 0.89, 0.3, 1.05]], D);
  put(mirrorPanel(0.6, 0.9), 7.2, 4.6075 + 0.012, FACE.W, null, D + 1.3);
  put(tableLamp(), 7.45, 4.76, FACE.W, null, D + 1.075);
  put(plant(1.6, true), 3.3, 6.85, FACE.W, [[0, 0, 0.4, 0.4, 1.6]], D);
  put(plant(1.3, true), 5.15, 4.85, FACE.W, [[0, 0, 0.4, 0.4, 1.3]], D);
  put(strandmon(), 6.1, 9.75, FACE.W, [[0, 0, 0.85, 0.9, 0.9]], D);
  const side = new THREE.Group(); Bx(side, M.white, 0.45, 0.45, 0.45, 0, 0, 0); Bx(side, M.books[2], 0.22, 0.03, 0.16, 0, 0.45, 0, 0.3); Cy(side, M.white, 0.04, 0.16, 0.1, 0.45, 0.08, 0.025);
  put(side, 5.3, 9.9, FACE.W, [[0, 0, 0.45, 0.45, 0.5]], D);
  put(plant(1.5, true), 4.65, 10.1, FACE.W, [[0, 0, 0.4, 0.4, 1.5]], D);
  wallArtDG(4.2375 + 0.016, 8.0, FACE.S, 1.3, 0.5, 0.7, 0, true); wallArtDG(4.2375 + 0.016, 8.8, FACE.S, 1.3, 0.5, 0.7, 7, true);
  [[4.2, 5.2], [5.8, 5.2], [7.8, 5.4], [5.5, 8.0], [5.5, 9.5]].forEach(([x, z]) => spotDG(x, z));
  pendantDG(5.8, 6.4, 0.24, 0.45, M.white);
}
