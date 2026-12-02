'use strict';
/* ============ Haus: Hülle, Wände, Decken, Garage (Maße aus den Plänen, Ursprung = Ost-Nord-Ecke des Hauptbaus) ============ */
const T = 0.49;             // Außenwand
const XW = 12.24, ZD = 9.99; // Hauptbau Breite (Nord-Süd) / Tiefe (Ost-West)
const BAY = { x0: 3.75, x1: 8.49, z1: 10.74 }; // Eingangs-Zwerchgiebel
const RIDGE_Y = 9.2, RIDGE_Z = ZD / 2;

function build() {
  buildTerrain();
  buildFloorsAndSlabs();
  buildExteriorWalls();
  buildInteriorWallsEG();
  buildGarage();
  buildUpperFloor();
  buildRoof();
  buildStairs();
}

/* ---------- Gelände, Straße, Wege ---------- */
function buildTerrain() {
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), M.grass);
  gr.geometry.rotateX(-Math.PI / 2); worldUVFlat(gr.geometry); gr.position.y = GROUND - 0.01; gr.receiveShadow = true; G.out.add(gr);
  const flat = (mat, x0, x1, z0, z1, y) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, y, (z0 + z1) / 2); worldUVFlat(g); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; G.out.add(m); };
  flat(M.asphalt, -60, 70, 27, 34, GROUND + 0.003);
  flat(M.pavers, -60, 70, 24, 27, GROUND + 0.004);
  flat(M.pavers, -9.3, -0.4, 7.99, 24, GROUND + 0.006);      // Einfahrt
  flat(M.pavers, 5.1, 7.2, 10.74, 24, GROUND + 0.006);        // Weg zur Haustür
  flat(M.pavers, 12.24, 16.5, 0.2, 9.8, GROUND + 0.006);       // Terrasse Süd
  flat(M.pavers, 10.5, 12.24, 10.0, 12.0, GROUND + 0.006);
  // Eingangspodest
  boxMM(G.out, M.stone, 5.0, 7.3, GROUND, -0.06, 10.74, 11.5);
  // Wärmepumpe
  const wp = new THREE.Group(); wp.position.set(-5.15, GROUND, -1.25); G.out.add(wp);
  bar(wp, M.white, 1.0, 0.8, 0.4, 0, 0.4, 0); const fan = new THREE.Mesh(new THREE.CircleGeometry(0.27, 24), M.blackMat); fan.position.set(0, 0.42, -0.201); fan.rotation.y = Math.PI; wp.add(fan);
  addCollider(-5.15, -1.25, 1.0, 0.4, 0, 0, 1);
  // Bäume & Hecken
  const tree = (x, z, s) => { const g = new THREE.Group(); g.position.set(x, GROUND, z); bar(g, M.trunk, 0.22 * s, 2.2 * s, 0.22 * s, 0, 1.1 * s, 0); for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry((1.2 + rnd() * .5) * s, 1), i % 2 ? M.leaf : M.leaf2); b.position.set((rnd() - .5) * 1.4 * s, (3 + rnd() * 1.2) * s, (rnd() - .5) * 1.4 * s); b.castShadow = true; g.add(b); } G.out.add(g); addCollider(x, z, .5, .5, 0, 0, 3); };
  tree(18, -6, 1.3); tree(-16, -8, 1.1); tree(20, 14, 1.4); tree(-14, 16, 1.2); tree(24, 4, 1.0); tree(-22, 2, 1.5); tree(2, -14, 1.2); tree(14, 20, 1.0);
  const hedge = (x0, x1, z0, z1) => boxMM(G.out, M.hedge, x0, x1, GROUND, 1.2, z0, z1);
  hedge(-30, -9.8, 22.6, 23.4); hedge(8.0, 40, 22.6, 23.4); hedge(-30, 40, -10.5, -9.7); hedge(24, 24.8, -10, 22);
  [[-30, -9.8, 22.6, 23.4], [8.0, 40, 22.6, 23.4], [-30, 40, -10.5, -9.7], [24, 24.8, -10, 22]].forEach((h) => addCollider((h[0] + h[1]) / 2, (h[2] + h[3]) / 2, h[1] - h[0], h[3] - h[2], 0, 0, 1.2));
}
function worldUVFlat(g) { // Gelände: UV = XZ-Meter
  const p = g.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i); uv[i * 2 + 1] = p.getZ(i); }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

/* ---------- Bodenplatte, Geschossdecke (mit Treppenloch) ---------- */
function buildFloorsAndSlabs() {
  const floorMats = [M.plaster, M.plaster, M.wood, M.plaster, M.plaster, M.plaster];
  boxMM(G.eg, floorMats, 0, XW, GROUND, 0, 0, ZD, false);
  boxMM(G.eg, floorMats, BAY.x0, BAY.x1, GROUND, 0, ZD, BAY.z1, false);
  const sl = [M.plaster, M.plaster, M.wood, M.ceiling, M.plaster, M.plaster];
  const S = (x0, x1, z0, z1) => boxMM(G.slab, sl, x0, x1, SLAB_B, SLAB_T, z0, z1);
  S(T, XW - T, T, 6.64); S(T, 7.0, 6.64, ZD - T); S(8.0, XW - T, 6.64, ZD - T); S(BAY.x0 + T, BAY.x1 - T, ZD - T, BAY.z1 - T);
}

/* ---------- Außenwände Hauptbau + Erker ---------- */
function ew(c) {
  return wall(Object.assign({ t: T, y0: GROUND, y1: WALL_TOP, group: G.eg, groupUp: G.dg, skirt: true, skirtY: 0 }, c));
}
function buildExteriorWalls() {
  const D = 2.1, FD = 2.3;
  // Ost (Straßen-abgewandt, Gartenseite): drei Terrassentüren
  ew({ a: [0, T / 2], b: [XW, T / 2], ext: [[0, -1]], open: [1.62, 5.43, 9.24].map((x) => ({ s0: x, s1: x + 1.76, sill: 0, top: FD, kind: 'fdoor', swing: [0, 1] })) });
  // Süd: zwei Terrassentüren
  ew({ a: [XW - T / 2, T], b: [XW - T / 2, 9.5], ext: [[1, 0]], open: [[1.72, 3.25], [6.74, 8.25]].map(([z0, z1]) => ({ s0: z0 - T, s1: z1 - T, sill: 0, top: FD, kind: 'fdoor', swing: [-1, 0] })) });
  // Nord (Garagenseite)
  ew({ a: [T / 2, T], b: [T / 2, 9.5], ext: [[-1, 0]], open: [{ s0: 6.36 - T, s1: 7.36 - T, sill: 0, top: D, kind: 'door', hinge: 'a', swing: [1, 0] }] });
  // West (Straße): zwei Wandteile links/rechts des Erkers
  const zw = ZD - T / 2;
  ew({ a: [0, zw], b: [BAY.x0, zw], ext: [[0, 1]], open: [[0.72, 1.67], [2.07, 3.02]].map(([x0, x1]) => ({ s0: x0, s1: x1, sill: 1.16, top: 2.36, kind: 'window' })) });
  ew({ a: [BAY.x1, zw], b: [XW, zw], ext: [[0, 1]], open: [[9.18, 10.13], [10.56, 11.5]].map(([x0, x1]) => ({ s0: x0 - BAY.x1, s1: x1 - BAY.x1, sill: 1.16, top: 2.36, kind: 'window' })) });
  // Erker (Zwerchgiebel) – Seitenwände und Front
  const bt = 5.59;
  ew({ a: [BAY.x0 + T / 2, 9.5], b: [BAY.x0 + T / 2, BAY.z1], ext: [[-1, 0]], y1: bt });
  ew({ a: [BAY.x1 - T / 2, 9.5], b: [BAY.x1 - T / 2, BAY.z1], ext: [[1, 0]], y1: bt });
  const xa = BAY.x0 + T, fz = BAY.z1 - T / 2;
  ew({
    a: [xa, fz], b: [BAY.x1 - T, fz], ext: [[0, 1]], y1: bt,
    open: [
      { s0: 4.38 - xa, s1: 4.97 - xa, sill: 1.55, top: 2.4, kind: 'window', style: { cols: 1, upper: .3, upCols: 2 } },
      { s0: 5.63 - xa, s1: 6.61 - xa, sill: 0, top: 2.25, kind: 'front', hinge: 'a', swing: [0, -1] },
      { s0: 7.3 - xa, s1: 7.87 - xa, sill: 1.55, top: 2.4, kind: 'window', style: { cols: 1, upper: .3, upCols: 2 } },
      { s0: 4.74 - xa, s1: 5.61 - xa, sill: 3.83, top: 5.2, kind: 'window' },
      { s0: 6.6 - xa, s1: 7.48 - xa, sill: 3.83, top: 5.2, kind: 'window' }]
  });
  // Giebelwände Nord/Süd über Traufhöhe
  gableWall(T / 2, [-1, 0]); gableWall(XW - T / 2, [1, 0]);
  // Giebel des Erkers (Front) – Fünfeck
  const hw = (BAY.x1 - BAY.x0) / 2, xc = (BAY.x0 + BAY.x1) / 2, apex = bt + hw - 0.0;
  const sh = new THREE.Shape([new THREE.Vector2(BAY.x0, bt), new THREE.Vector2(BAY.x1, bt), new THREE.Vector2(xc, apex), new THREE.Vector2(BAY.x0, bt)]);
  const body = new THREE.ExtrudeGeometry(sh, { depth: T - 0.02, bevelEnabled: false }); body.translate(0, 0, BAY.z1 - T); worldUV(body);
  addMesh(G.dg, body, [M.plaster, M.plaster]);
  const shell = new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }); shell.translate(0, 0, BAY.z1 - 0.02); worldUV(shell);
  addMesh(G.dg, shell, [M.brick, M.brick]);
  // Dachrinnen-Fallrohre
  [[-0.05, ZD + 0.08], [XW + 0.05, ZD + 0.08], [XW + 0.05, -0.08]].forEach(([x, z]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.5, 12), M.zinc); c.position.set(x, 1.55, z); c.castShadow = true; G.eg.add(c); });
}
/* Giebel (Nord/Süd) oberhalb 3,70 m, mit DG-Fenstern */
function gableWall(xc, outward) {
  const sh = new THREE.Shape([new THREE.Vector2(0, WALL_TOP), new THREE.Vector2(ZD, WALL_TOP), new THREE.Vector2(RIDGE_Z, WALL_TOP + RIDGE_Z)]);
  const rect = (z0, z1, y0, y1) => { const p = new THREE.Path(); p.moveTo(z0, y0); p.lineTo(z0, y1); p.lineTo(z1, y1); p.lineTo(z1, y0); p.closePath(); return p; };
  const wins = [[2.15, 3.65, 3.84, 5.14], [6.35, 7.85, 3.84, 5.14], [4.7, 5.3, 7.2, 8.0]];
  wins.forEach((w) => sh.holes.push(rect(...w)));
  const mkG = (depth, off) => { const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); g.rotateY(-Math.PI / 2); g.translate(off, 0, 0); worldUV(g); return g; };
  const s = outward[0];
  addMesh(G.dg, mkG(T - 0.02, s < 0 ? xc + T / 2 : xc + T / 2 - 0.02), [M.plaster, M.plaster]);
  addMesh(G.dg, mkG(0.02, s < 0 ? xc - T / 2 + 0.02 : xc + T / 2), [M.brick, M.brick]);
  const fr = makeFrame([xc, 0], [xc, ZD], T);
  [[2.15, 3.65, 3.84, 5.14], [6.35, 7.85, 3.84, 5.14]].forEach((w) => placeFixture(fr, { s0: w[0], s1: w[1], sill: w[2], top: w[3], kind: 'window' }, WALL_TOP, [outward], G.dg));
  placeFixture(fr, { s0: 4.7, s1: 5.3, sill: 7.2, top: 8.0, kind: 'window', style: { cols: 2, upper: 0 } }, WALL_TOP, [outward], G.dg);
}

/* ---------- Innenwände Erdgeschoss ---------- */
function buildInteriorWallsEG() {
  const iw = (a, b, t, open = []) => wall({ a, b, t, y0: 0, y1: SLAB_B, open, group: G.eg, skirt: true, ext: [] });
  const dr = (s0, s1, hinge, swing) => ({ s0, s1, sill: 0, top: 2.05, kind: 'door', hinge, swing });
  iw([4.185, T], [4.185, 5.135], 0.175);                                          // Spielen | Wohnen
  iw([T, 4.545], [4.185, 4.545], 0.115, [dr(2.49, 3.49, 'b', [0, -1])]);           // Spielen Süd (Tür zur Diele)
  iw([4.185, 5.135], [8.0, 5.135], 0.115, [dr(1.485, 2.515, 'a', [0, -1])]);       // Wohnen Süd (Tür zur Diele)
  iw([8.0, 4.555], [XW - T, 4.555], 0.115);                                       // Küche Nord
  iw([8.085, 4.4975], [8.085, 9.5], 0.175, [dr(0.8625, 1.9025, 'a', [1, 0])]);     // Küche West (Tür)
  iw([6.875, 6.5], [6.875, 9.23], 0.25);                                          // Treppenwand
  iw([2.88, 4.6], [2.88, 8.28], 0.115, [dr(0.88, 1.9, 'a', [-1, 0])]);             // HWR | Diele (Tür zum HWR)
  iw([2.88, 7.13], [4.16, 7.13], 0.115);                                          // DU oben
  iw([1.96, 8.28], [2.88, 8.28], 0.115);                                          // HWR | WC
  iw([1.96, 8.28], [1.96, 9.5], 0.115);                                           // WC links
  iw([4.16, 7.13], [4.16, 9.5], 0.115, [dr(1.21, 2.24, 'a', [1, 0])]);             // DU/WC | Diele (WC-Tür)
  // Duschtrennwand aus Glas
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.95), M.glass); gl.position.set(3.25, 1.0, 8.28); G.eg.add(gl);
  bar(G.eg, M.steel, 0.62, 0.025, 0.025, 3.25, 1.98, 8.28); bar(G.eg, M.steel, 0.025, 1.98, 0.025, 2.94, 0.99, 8.28); bar(G.eg, M.steel, 0.025, 1.98, 0.025, 3.56, 0.99, 8.28);
  addCollider(3.25, 8.28, 0.62, 0.06, 0, 0, 2);
}
