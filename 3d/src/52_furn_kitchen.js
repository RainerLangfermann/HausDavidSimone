'use strict';
/* ============ Küche: weiße IKEA Metod (Voxtorp matt weiß, Eichen-Arbeitsplatte, schwarze Griffe) ============ */
function kHandleH(g, x, y, w) { Bx(g, M.black, w, 0.012, 0.022, x, y, 0.625); Bx(g, M.black, 0.012, 0.012, 0.02, x - w / 2 + 0.02, y, 0.615); Bx(g, M.black, 0.012, 0.012, 0.02, x + w / 2 - 0.02, y, 0.615); }
function kHandleV(g, x, y, h) { Bx(g, M.black, 0.012, h, 0.022, x, y, 0.625); }
function kBaseUnit(g, x, w, kind) {
  Bx(g, M.blackMat, w - 0.01, 0.1, 0.5, x, 0, 0.27);               // Sockel
  Bx(g, M.white, w - 0.004, 0.76, 0.58, x, 0.1, 0.29);             // Korpus
  const fw = w - 0.006, fz = 0.6 - 0.009, F = (h, y) => Bx(g, M.paint, fw, h, 0.018, x, y, fz);
  if (kind === 'drawers') {
    F(0.22, 0.104); F(0.22, 0.328); F(0.3, 0.552);
    [0.104 + 0.22 - 0.05, 0.328 + 0.22 - 0.05, 0.552 + 0.3 - 0.05].forEach((y) => kHandleH(g, x, y, Math.min(0.3, w - 0.12)));
  } else if (kind === 'door') {
    if (w > 0.5) { F(0.756, 0.104); kHandleV(g, x + w / 2 - 0.045, 0.62, 0.22); }
    else { F(0.756, 0.104); kHandleV(g, x + w / 2 - 0.035, 0.62, 0.2); }
  } else if (kind === 'hob') {
    F(0.37, 0.104); F(0.37, 0.478); kHandleH(g, x, 0.44, 0.4); kHandleH(g, x, 0.81, 0.4);
    Bx(g, M.tv, 0.58, 0.008, 0.5, x, 0.9, 0.3);
    [[-0.14, 0.17], [0.14, 0.17], [-0.14, 0.43], [0.14, 0.43]].forEach(([dx, dz]) => { const r = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.066, 28), M.rugGrey); r.rotation.x = -Math.PI / 2; r.position.set(x + dx, 0.9085, dz); g.add(r); });
  } else if (kind === 'sink') {
    F(0.2, 0.66); F(0.54, 0.104); kHandleV(g, x + w / 2 - 0.045, 0.45, 0.2);
    Bx(g, M.steel, w - 0.1, 0.012, 0.44, x, 0.9, 0.3); Bx(g, M.black, w - 0.2, 0.004, 0.32, x, 0.912, 0.3);
    Cy(g, M.black, 0.014, 0.3, x, 0.9, 0.08); const arc = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 16, Math.PI), M.black); arc.position.set(x, 1.2, 0.18); arc.rotation.y = Math.PI / 2; g.add(arc); Cy(g, M.black, 0.012, 0.12, x, 1.08, 0.28);
  } else if (kind === 'dw') {
    F(0.756, 0.104); Bx(g, M.black, fw - 0.04, 0.05, 0.004, x, 0.78, fz + 0.011); Bx(g, M.steel, fw - 0.1, 0.012, 0.022, x, 0.74, 0.625);
  } else if (kind === 'end') { F(0.756, 0.104); kHandleV(g, x + w / 2 - 0.035, 0.6, 0.18); }
}
function kTall(g, x, w, kind) {
  if (kind === 'fridge') {
    Bx(g, M.steel, w - 0.004, 1.86, 0.62, x, 0.0, 0.31); Bx(g, M.black, w - 0.01, 0.014, 0.004, x, 0.62, 0.622);
    Bx(g, M.black, 0.014, 0.7, 0.03, x + w / 2 - 0.05, 1.05, 0.64); Bx(g, M.black, 0.014, 0.35, 0.03, x + w / 2 - 0.05, 0.14, 0.64);
    Bx(g, M.white, w - 0.004, 0.34, 0.58, x, 1.86, 0.29);
  } else {
    Bx(g, M.white, w - 0.004, 2.2, 0.58, x, 0.0, 0.29);
    const fw = w - 0.006, fz = 0.6 - 0.009;
    Bx(g, M.blackMat, w - 0.01, 0.1, 0.5, x, 0, 0.27);
    Bx(g, M.paint, fw, 0.24, 0.018, x, 0.104, fz); kHandleH(g, x, 0.31, 0.3);
    Bx(g, M.tv, fw - 0.04, 0.48, 0.02, x, 0.72, fz + 0.002); Bx(g, M.steel, fw - 0.08, 0.014, 0.03, x, 1.12, 0.64); Bx(g, M.black, 0.1, 0.03, 0.004, x, 1.15, fz + 0.012);
    Bx(g, M.tv, fw - 0.04, 0.3, 0.02, x, 1.28, fz + 0.002); Bx(g, M.steel, 0.012, 0.22, 0.03, x + 0.2, 1.32, 0.64);
    Bx(g, M.paint, fw, 0.6, 0.018, x, 1.6, fz);
    kHandleV(g, x + w / 2 - 0.045, 1.7, 0.2);
  }
}
function kRun(units, o = {}) {
  const g = new THREE.Group(), over = o.over || 0; let x = 0, cur = null; const segs = [];
  units.forEach((u) => {
    const tall = ['fridge', 'oven'].includes(u.k), cx = x + u.w / 2;
    if (tall) { kTall(g, cx, u.w, u.k); if (cur) { segs.push(cur); cur = null; } }
    else { kBaseUnit(g, cx, u.w, u.k); if (!cur) cur = { x0: x, x1: x + u.w }; else cur.x1 = x + u.w; }
    x += u.w;
  });
  if (cur) segs.push(cur);
  segs.forEach((s) => {
    Bx(g, M.oak, s.x1 - s.x0 + 0.004, 0.04, 0.63 + over, (s.x0 + s.x1) / 2, 0.86, 0.315 - over / 2);
    if (o.splash) Bx(g, M.tile, s.x1 - s.x0, 0.55, 0.012, (s.x0 + s.x1) / 2, 0.9, 0.006);
  });
  if (over) { const w = segs[0].x1 - segs[0].x0; Bx(g, M.paint, w, 0.76, 0.018, (segs[0].x0 + segs[0].x1) / 2, 0.1, -0.009); }
  g.userData.len = x;
  return g;
}
function kWall(w, doors = 1) {
  const g = new THREE.Group();
  Bx(g, M.white, w - 0.004, 0.7, 0.35, 0, 1.45, 0.175);
  for (let i = 0; i < doors; i++) { const dw = (w - 0.006) / doors; Bx(g, M.paint, dw - 0.004, 0.696, 0.018, -w / 2 + dw * (i + 0.5), 1.452, 0.359); Bx(g, M.black, 0.012, 0.16, 0.02, -w / 2 + dw * (i + 0.5) + (i % 2 ? -1 : 1) * (dw / 2 - 0.04), 1.52, 0.375); }
  return g;
}
function hoodUnit() {
  const g = new THREE.Group();
  Bx(g, M.steel, 0.78, 0.1, 0.46, 0, 1.52, 0.23); Bx(g, M.steel, 0.26, 0.9, 0.24, 0, 1.62, 0.13);
  return g;
}
function barStool() {
  const g = new THREE.Group();
  Cy(g, M.oakLight, 0.19, 0.04, 0, 0.64, 0, 0.19, 28);
  [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([sx, sz]) => { const l = Cy(g, M.black, 0.015, 0.66, sx * 0.1, 0, sz * 0.1, 0.012, 8); l.rotation.set(sz * 0.07, 0, -sx * 0.07); });
  const r = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.008, 6, 24), M.black); r.rotation.x = Math.PI / 2; r.position.y = 0.26; g.add(r);
  return g;
}
function furnishKitchen() {
  // Nordzeile an der Wand zum Wohnbereich (Wandfläche z = 4,6125)
  const north = kRun([{ w: 0.6, k: 'fridge' }, { w: 0.6, k: 'oven' }, { w: 0.6, k: 'drawers' }, { w: 0.8, k: 'hob' }, { w: 0.6, k: 'dw' }, { w: 0.3775, k: 'end' }], { splash: true });
  put(north, 8.1725, 4.6125, FACE.W, [[1.79, 0.3, 3.5775, 0.6, 2.2]]);
  const hd = hoodUnit(); put(hd, 10.3725, 4.6125, FACE.W);
  const wr = kWall(0.98, 2); put(wr, 11.2625, 4.6125, FACE.W);
  const wl2 = kWall(0.6, 1); put(wl2, 9.6725, 4.6125, FACE.W);
  // Zeile an der Westwand (Fenster über der Spüle), Blick nach Osten – von Ost (x = 11,75) nach West aufgebaut
  const bottom = kRun([{ w: 0.3775, k: 'end' }, { w: 0.6, k: 'drawers' }, { w: 0.6, k: 'drawers' }, { w: 0.8, k: 'sink' }, { w: 0.6, k: 'drawers' }, { w: 0.6, k: 'door' }], {});
  put(bottom, 11.75, 9.5, FACE.E, [[1.79, 0.3, 3.5775, 0.6, 0.9]]);
  // Kücheninsel mit Barhockern
  const isl = kRun([{ w: 0.8, k: 'drawers' }, { w: 0.8, k: 'door' }], { over: 0.38 });
  put(isl, 10.8, 7.25, FACE.E, [[0.8, 0.11, 1.6, 0.98, 0.9]]);
  [9.5, 10.0, 10.5].forEach((x) => put(barStool(), x, 7.95, FACE.E, [[0, 0, 0.36, 0.36, 0.7]]));
  [9.55, 10.45].forEach((x) => { const d = pendantDome(0.17, 0.85, M.white); d.position.set(x, 0, 7.0); G.eg.add(d); });
  // Accessoires
  const bw = bowl(0.15); bw.position.set(10.1, 0.905, 7.35); G.eg.add(bw);
  [[0, 0.07, 0], [0.07, 0.07, 0.04], [-0.05, 0.07, 0.05]].forEach(([dx, dy, dz], i) => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), i === 1 ? M.mustard : M.terracotta); f.position.set(10.1 + dx, 0.99 + dy, 7.35 + dz); G.eg.add(f); });
  Bx(G.eg, M.oakDark, 0.4, 0.02, 0.25, 9.55, 0.9, 5.0 - 0.0);
  Cy(G.eg, M.steel, 0.07, 0.18, 11.2, 0.9, 5.0, 0.06);
  put(plant(0.35, false), 10.3, 9.3, FACE.E, [], 0.9); put(plant(0.35, false), 10.95, 9.3, FACE.E, [], 0.9);
  // Deckenspots
  [[9.3, 5.6], [10.5, 5.6], [9.5, 8.2], [10.8, 8.2], [10.0, 7.0]].forEach(([x, z]) => { const s = Cy(G.eg, M.bulb, 0.05, 0.012, x, 2.665, z); s.castShadow = false; });
}
