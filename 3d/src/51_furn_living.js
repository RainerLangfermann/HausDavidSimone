'use strict';
/* ============ Wohnzimmer / Essbereich: Kivik, Ekedalen, Besta, Billy … ============ */
function kivik() {
  const g = new THREE.Group(), W = 2.75, D = 0.95, CD = 1.65, Cw = 0.95;
  [[-W / 2 + .12, -D / 2 + .12], [W / 2 - .12, -D / 2 + .12], [-W / 2 + .12, D / 2 - .12], [W / 2 - Cw + .12, D / 2 - .12], [W / 2 - .12, -D / 2 + CD - .12], [W / 2 - Cw + .12, -D / 2 + CD - .12]]
    .forEach(([x, z]) => Cy(g, M.oakLight, 0.026, 0.1, x, 0, z, 0.02));
  RB(g, M.fabricDark, W, 0.26, D, 0, 0.09, 0, 0.05, 0.02);
  RB(g, M.fabricDark, Cw, 0.26, CD - D, W / 2 - Cw / 2, 0.09, D / 2 + (CD - D) / 2 - 0.02, 0.05, 0.02);
  RB(g, M.fabric, 0.22, 0.58, D, -W / 2 + 0.11, 0.09, 0, 0.09, 0.025);                     // Armlehne
  RB(g, M.fabricDark, W, 0.52, 0.16, 0, 0.31, -D / 2 + 0.08, 0.05, 0.02);                // Rückenrahmen
  const sx = [-0.74, 0.09, 0.93];
  sx.forEach((x, i) => {
    if (i < 2) RB(g, M.fabric, 0.82, 0.17, 0.78, x, 0.34, 0.09, 0.05, 0.03);
    else RB(g, M.fabric, 0.84, 0.17, 1.46, x, 0.34, 0.455, 0.05, 0.03);
    RB(g, M.fabric, 0.8, 0.40, 0.2, x, 0.46, -D / 2 + 0.24, 0.07, 0.04, -0.2, 0);          // Rückenkissen
  });
  RB(g, M.mustard, 0.46, 0.46, 0.14, -0.88, 0.5, 0.02, 0.1, 0.05, -0.55, 0.12);
  RB(g, M.blue, 0.44, 0.44, 0.14, 0.15, 0.5, 0.02, 0.1, 0.05, -0.55, -0.1);
  RB(g, M.rug, 0.5, 0.07, 0.38, 0.95, 0.5, 0.75, 0.03, 0.025, 0, 0.05);                  // Decke
  return g;
}
function coffeeTable() {
  const g = new THREE.Group();
  Cy(g, M.oakLight, 0.45, 0.035, 0, 0.41, 0, 0.45, 40); Cy(g, M.white, 0.31, 0.02, 0, 0.13, 0, 0.31, 36);
  [0, 2.1, 4.2].forEach((a) => { const x = Math.cos(a) * 0.3, z = Math.sin(a) * 0.3; Cy(g, M.black, 0.014, 0.41, x, 0, z, 0.014, 8); });
  const bw = bowl(0.12); bw.position.set(0.05, 0.445, 0.05); g.add(bw);
  Bx(g, M.books[0], 0.24, 0.025, 0.18, -0.15, 0.445, -0.1, 0.4); Bx(g, M.books[2], 0.22, 0.022, 0.16, -0.15, 0.47, -0.1, 0.2);
  const v = Cy(g, M.white, 0.04, 0.17, -0.12, 0.445, 0.14, 0.025); void v;
  return g;
}
function tvBench() {
  const g = new THREE.Group(), W = 1.8, D = 0.42;
  [[-W / 2 + .07, -D / 2 + .06], [W / 2 - .07, -D / 2 + .06], [-W / 2 + .07, D / 2 - .06], [W / 2 - .07, D / 2 - .06]].forEach(([x, z]) => Cy(g, M.oakLight, 0.022, 0.12, x, 0, z, 0.018));
  Bx(g, M.white, W, 0.36, D, 0, 0.12, 0);
  for (let i = 1; i < 4; i++) Bx(g, M.fabricGrey, 0.006, 0.34, 0.004, -W / 2 + i * W / 4, 0.13, D / 2 + 0.001);
  Bx(g, M.oakLight, W + 0.01, 0.025, D + 0.012, 0, 0.48, 0);
  RB(g, M.tv, 1.25, 0.72, 0.045, 0, 0.95, -D / 2 + 0.03, 0.01, 0.01);                        // TV an der Wand
  Bx(g, M.black, 0.8, 0.06, 0.1, 0, 0.505, 0.06);                                          // Soundbar
  const p = plant(0.6, false); p.position.set(-W / 2 + 0.15, 0.505, 0); g.add(p);
  Bx(g, M.books[3], 0.2, 0.03, 0.15, 0.7, 0.505, 0); Bx(g, M.books[1], 0.18, 0.025, 0.14, 0.7, 0.535, 0);
  Cy(g, M.white, 0.05, 0.16, 0.65, 0.56, 0, 0.035);
  return g;
}
function billy(w = 0.8, filled = true) {
  const g = new THREE.Group(), H = 2.02, D = 0.28;
  Bx(g, M.white, 0.02, H, D, -w / 2 + 0.01, 0, 0); Bx(g, M.white, 0.02, H, D, w / 2 - 0.01, 0, 0);
  Bx(g, M.white, w, 0.02, D, 0, H - 0.02, 0); Bx(g, M.white, w, 0.02, D, 0, 0.0, 0); Bx(g, M.fabricDark, w - .04, H - .04, 0.006, 0, 0.02, -D / 2 + 0.005);
  const sy = [0.3, 0.62, 0.94, 1.26, 1.58, 1.82];
  sy.forEach((y, i) => {
    Bx(g, M.white, w - 0.04, 0.018, D - 0.02, 0, y - 0.009, 0.0);
    if (!filled) return;
    const top = y + 0.009;
    if (i % 3 === 2) { Bx(g, pick(M.books), 0.2, 0.24, 0.2, -w / 4, top, 0); Cy(g, M.white, 0.04, 0.2, w / 6, top, 0, 0.03); }
    else bookRow(g, -w / 2 + 0.03, w / 2 - 0.03 - (i % 2 ? 0.12 : 0), top, 0, 0.26);
  });
  bookRow(g, -w / 2 + 0.03, w / 2 - 0.03, 0.02, 0, 0.26);
  return g;
}
function strandmon() {
  const g = new THREE.Group(), m = M.mustard;
  [[-.3, -.32], [.3, -.32], [-.3, .3], [.3, .3]].forEach(([x, z]) => Cy(g, M.oakLight, 0.03, 0.17, x, 0, z, 0.022));
  RB(g, m, 0.82, 0.2, 0.9, 0, 0.15, 0, 0.05, 0.03);
  RB(g, M.mustard, 0.6, 0.13, 0.62, 0, 0.35, 0.06, 0.05, 0.03);
  RB(g, m, 0.8, 0.78, 0.2, 0, 0.33, -0.36, 0.1, 0.04, -0.14, 0);
  RB(g, m, 0.14, 0.34, 0.8, -0.34, 0.33, 0.04, 0.05, 0.03); RB(g, m, 0.14, 0.34, 0.8, 0.34, 0.33, 0.04, 0.05, 0.03);
  RB(g, m, 0.2, 0.36, 0.28, -0.32, 0.6, -0.33, 0.06, 0.03, -0.1, 0.18); RB(g, m, 0.2, 0.36, 0.28, 0.32, 0.6, -0.33, 0.06, 0.03, -0.1, -0.18);
  return g;
}
/* Ekedalen Ausziehtisch 180 x 90 (Eiche hell) */
function ekedalenTable() {
  const g = new THREE.Group(), L = 1.8, Wd = 0.9, H = 0.75;
  RB(g, M.oakLight, Wd, 0.035, L, 0, H - 0.035, 0, 0.0, 0.012, 0, 0).rotation.set(0, 0, 0);
  Bx(g, M.oak, Wd - 0.1, 0.07, L - 0.12, 0, H - 0.105, 0);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const l = Cy(g, M.oakLight, 0.038, H - 0.105, sx * (Wd / 2 - 0.09), 0, sz * (L / 2 - 0.12), 0.026, 4); l.rotation.y = Math.PI / 4; });
  Bx(g, M.oakDark, Wd - 0.01, 0.002, 0.004, 0, H + 0.001, -L / 6); Bx(g, M.oakDark, Wd - 0.01, 0.002, 0.004, 0, H + 0.001, L / 6);
  return g;
}
function ekedalenChair() {
  const g = new THREE.Group(), m = M.oakLight;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => Bx(g, m, 0.04, 0.44, 0.04, sx * 0.19, 0, sz * 0.19));
  Bx(g, m, 0.42, 0.035, 0.42, 0, 0.43, 0); RB(g, M.rugGrey, 0.38, 0.04, 0.38, 0, 0.465, 0.0, 0.03, 0.015);
  [-0.19, 0.19].forEach((x) => Bx(g, m, 0.035, 0.5, 0.035, x, 0.44, -0.19));
  Bx(g, m, 0.42, 0.08, 0.03, 0, 0.84, -0.19); Bx(g, m, 0.4, 0.04, 0.025, 0, 0.64, -0.19);
  [-0.1, 0, 0.1].forEach((x) => Bx(g, m, 0.025, 0.2, 0.02, x, 0.64, -0.19));
  return g;
}
function sideboard(w = 1.6) {
  const g = new THREE.Group(), D = 0.42;
  [[-w / 2 + .08, -D / 2 + .06], [w / 2 - .08, -D / 2 + .06], [-w / 2 + .08, D / 2 - .06], [w / 2 - .08, D / 2 - .06]].forEach(([x, z]) => Cy(g, M.oakLight, 0.022, 0.18, x, 0, z, 0.016));
  Bx(g, M.white, w, 0.55, D, 0, 0.18, 0);
  for (let i = 1; i < 3; i++) Bx(g, M.fabricGrey, 0.006, 0.53, 0.004, -w / 2 + i * w / 3, 0.19, D / 2 + 0.001);
  [-1, 0, 1].forEach((k) => Bx(g, M.black, 0.012, 0.16, 0.016, k * w / 3 + 0.14, 0.52, D / 2 + 0.012));
  Bx(g, M.oakLight, w + 0.01, 0.025, D + 0.012, 0, 0.73, 0);
  const v = Cy(g, M.ceramic, 0.07, 0.26, -w / 2 + 0.25, 0.755, 0, 0.04); void v;
  Cy(g, M.white, 0.035, 0.12, -w / 2 + 0.5, 0.755, 0.02, 0.035); Cy(g, M.white, 0.035, 0.16, -w / 2 + 0.58, 0.755, 0.0, 0.035);
  const p = plant(0.55, false); p.position.set(w / 2 - 0.25, 0.755, 0); g.add(p);
  return g;
}
function longPendant() {
  const g = new THREE.Group();
  [-0.55, 0, 0.55].forEach((z) => { const d = pendantDome(0.2, 0.75, M.white); d.position.z = z; g.add(d); });
  return g;
}

function furnishLiving() {
  // ---- Wohnbereich (Wand zum Spielzimmer = Nordwand des Raumes) ----
  put(tvBench(), 4.49, 2.45, FACE.S, [[0, 0, 1.8, 0.42, 0.5]]);
  put(billy(0.8), 4.2725 + 0.14, 1.0, FACE.S, [[0, 0, 0.8, 0.28, 2.0]]);
  put(billy(0.8), 4.2725 + 0.14, 4.25, FACE.S, [[0, 0, 0.8, 0.28, 2.0]]);
  put(billy(0.4), 4.2725 + 0.14, 4.85, FACE.S, [[0, 0, 0.4, 0.28, 2.0]]);
  put(flatRug(2.1, 3.0, M.rug, M.rugGrey), 5.75, 2.5, FACE.S);
  put(kivik(), 7.275, 2.4, FACE.N, [[0, 0, 2.75, 0.95, 0.85], [0.9, 0.82, 0.95, 0.7, 0.5]]);
  put(coffeeTable(), 5.45, 2.2, FACE.S, [[0, 0, 0.9, 0.9, 0.45]]);
  put(strandmon(), 5.15, 4.35, [0.35, -0.94], [[0, 0, 0.85, 0.9, 0.9]]);
  put(floorLamp(1.6), 7.95, 1.3, FACE.S, [[0, 0, 0.3, 0.3, 1.6]]);
  put(plant(1.7, true), 4.95, 0.8, FACE.S, [[0, 0, 0.4, 0.4, 1.5]]);
  put(plant(1.45, true), 11.45, 0.8, FACE.S, [[0, 0, 0.4, 0.4, 1.5]]);
  put(plant(1.3, true), 11.45, 4.2, FACE.S, [[0, 0, 0.4, 0.4, 1.4]]);
  // ---- Essbereich ----
  put(ekedalenTable(), 9.9, 2.8, FACE.S, [[0, 0, 0.9, 1.8, 0.75]]);
  [-0.6, 0, 0.6].forEach((dz) => {
    put(ekedalenChair(), 9.9 - 0.64, 2.8 + dz, FACE.S, [[0, 0, 0.45, 0.45, 0.9]]);
    put(ekedalenChair(), 9.9 + 0.64, 2.8 + dz, FACE.N, [[0, 0, 0.45, 0.45, 0.9]]);
  });
  put(longPendant(), 9.9, 2.8, FACE.W);
  Bx(G.eg, M.oakLight, 0.4, 0.012, 0.28, 9.9, 0.752, 2.8);
  put(sideboard(1.6), 10.0, 4.4975 - 0.21 - 0.01, FACE.E, [[0, 0, 1.6, 0.42, 0.78]]);
  [[9.45, 0], [10.0, 1], [10.55, 2]].forEach(([x, i]) => { const f = frameArt(0.4, 0.55, i + 2, i !== 1); f.position.set(x, 1.1, 4.4975 - 0.02); f.rotation.y = Math.PI; G.eg.add(f); });
  // Bilder an der Spielzimmerwand
  const f2 = frameArt(0.5, 0.7, 1, false); f2.position.set(4.2725 + 0.02, 1.15, 2.45); f2.rotation.y = Math.PI / 2; G.eg.add(f2);
  // Deckenspots Wohnzimmer
  [[5.7, 1.9], [5.7, 3.7], [7.6, 1.9], [7.6, 3.7], [9.9, 1.2], [9.9, 4.2]].forEach(([x, z]) => { const s = Cy(G.eg, M.bulb, 0.05, 0.012, x, 2.665, z); s.castShadow = false; });
}
