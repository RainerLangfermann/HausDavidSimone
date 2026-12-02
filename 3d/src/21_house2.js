'use strict';
/* ============ Garage, Obergeschoss, Dach, Treppe ============ */
function buildGarage() {
  const P0 = [-9, 7.99], P1 = [-6.5, -0.62], tg = 0.38, off = tg / 2;
  const dl = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), d = [(P1[0] - P0[0]) / dl, (P1[1] - P0[1]) / dl], nin = [-d[1], d[0]];
  const o0 = [P0[0] + nin[0] * off, P0[1] + nin[1] * off];
  const xAt = (z) => o0[0] + d[0] * ((z - o0[1]) / d[1]);
  const zt = -0.62 + off, zb = 7.99 - off, xTL = xAt(zt), xBL = xAt(zb);
  const base = { t: tg, y0: GAR_FLOOR, y1: 3.08, group: G.eg, topMat: M.zinc };
  // Ostwand (Gartenseite): 2 Fenster + Tür
  wall(Object.assign({ a: [xTL, zt], b: [0, zt], ext: [[0, -1]], extA: off, open: [
    { s0: -5.76 - xTL, s1: -4.5 - xTL, sill: 1.25, top: 2.19, kind: 'window' },
    { s0: -3.76 - xTL, s1: -2.5 - xTL, sill: 1.25, top: 2.19, kind: 'window' },
    { s0: -1.76 - xTL, s1: -0.75 - xTL, sill: GAR_FLOOR, top: 2.0, kind: 'door', hinge: 'b', swing: [0, 1] }] }, base));
  // Westwand (Straße): zwei Sektionaltore
  wall(Object.assign({ a: [xBL, zb], b: [0, zb], ext: [[0, 1]], extA: off, open: [
    { s0: -6.88 - xBL, s1: -4.12 - xBL, sill: GAR_FLOOR, top: GAR_FLOOR + 2.125, kind: 'gdoor' },
    { s0: -3.51 - xBL, s1: -0.75 - xBL, sill: GAR_FLOOR, top: GAR_FLOOR + 2.125, kind: 'gdoor' }] }, base));
  // Schrägwand
  wall(Object.assign({ a: [xBL, zb], b: [xTL, zt], ext: [[-nin[0], -nin[1]]], extA: off, extB: off }, base));
  // Decke / Flachdach / Boden
  const pts = [[-9, 7.99], [0, 7.99], [0, -0.62], [-6.5, -0.62]];
  slabPoly(G.roof, pts, 2.95, 0.04, [M.membrane, M.membrane]);
  slabPoly(G.roof, pts, 2.72, 0.02, [M.ceiling, M.ceiling]);
  slabPoly(G.eg, pts, GAR_FLOOR, 0.2, [M.concrete, M.concrete]);
  // Trennwände HZG / ABSTR
  const iwG = (a, b, t, open = []) => wall({ a, b, t, y0: GAR_FLOOR, y1: 2.72, open, group: G.eg, ext: [] });
  iwG([-4.06, -0.24], [-4.06, 1.96], 0.115, [{ s0: 0.61, s1: 1.51, sill: GAR_FLOOR, top: 1.95, kind: 'door', hinge: 'a', swing: [1, 0] }]);
  const xs = xAt(1.96) + 0.1;
  iwG([xs, 1.96], [0, 1.96], 0.2, [{ s0: -1.77 - xs, s1: -0.75 - xs, sill: GAR_FLOOR, top: 2.3, kind: 'none' }]);
  // Rücksprung an der Nordost-Ecke der Garage
  boxMM(G.eg, [M.brick, M.brick, M.zinc, M.brick, M.brick, M.brick], 0, 0.34, GAR_FLOOR, 3.08, -0.62, 0);
  addCollider(0.17, -0.31, 0.34, 0.62, 0, GAR_FLOOR, 3.08);
}

/* ---------- Obergeschoss: Trennwände, Decken, Gaube ---------- */
function buildUpperFloor() {
  const y0 = SLAB_T, TOP = 5.6;
  const under = (z) => (z <= RIDGE_Z ? WALL_TOP + z : WALL_TOP + (ZD - z));
  const topFn = (z) => Math.min(TOP, under(z));
  const dr = (s0, s1, hinge, swing) => ({ s0, s1, sill: y0, top: y0 + 2.05, kind: 'door', hinge, swing });
  const hw = (a, b, t, open = []) => wall({ a, b, t, y0, y1: TOP, open, group: G.dg, ext: [] });
  const zw = (x, z0, z1, t, open = [], bps = [1.9, 8.09]) => profileWallZ({ x, z0, z1, t, y0, topFn, group: G.dg, open, bps });
  hw([T, 4.55], [XW - T, 4.55], 0.115, [dr(2.46, 3.36, 'b', [0, -1]), dr(4.91, 5.81, 'a', [0, -1]), dr(7.71, 8.61, 'b', [0, -1])]);
  hw([2.85, 7.3], [4.15, 7.3], 0.115); hw([8.0875, 7.3], [9.18, 7.3], 0.115);
  zw(4.07, T, 4.55, 0.175); zw(8.08, T, 4.55, 0.175);
  zw(2.85, 4.55, 7.3, 0.115, [dr(1.15, 2.05, 'a', [-1, 0])]);
  zw(9.18, 4.55, 7.3, 0.115, [dr(0.95, 1.85, 'a', [1, 0])]);
  zw(4.15, 7.3, 9.5, 0.175); zw(8.0875, 7.3, 9.5, 0.175);
  // Decken
  boxMM(G.roof, M.ceiling, T, XW - T, TOP, TOP + 0.04, 1.9, 8.09, false);
  boxMM(G.roof, M.ceiling, BAY.x0 + T, BAY.x1 - T, TOP, TOP + 0.04, 8.09, 10.25, false);
  // Unsichtbare Begrenzungen unter den Dachschrägen (Kopffreiheit)
  const inv = (cx, cz, w, d) => addCollider(cx, cz, w, d, 0, SLAB_T, SLAB_T + 3);
  inv(2.8, 0.63, 5.6, 0.6); inv(9.7, 0.63, 5.5, 0.6);
  inv(2.1, 9.36, 4.2, 0.6); inv(10.1, 9.36, 4.4, 0.6);
  inv(6.12, 0.17, 1.8, 0.35); inv(5.21, 0.64, 0.115, 0.6); inv(7.03, 0.64, 0.115, 0.6);
  // Brüstung am Treppenloch
  const rail = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 0.12), th = Math.atan2(-(z1 - z0), x1 - x0);
    const g = new THREE.Group(); g.position.set((x0 + x1) / 2, y0, (z0 + z1) / 2); g.rotation.y = th; G.dg.add(g);
    bar(g, M.oak, L, 0.05, 0.07, 0, 1.0, 0); bar(g, M.paint, L, 0.03, 0.03, 0, 0.12, 0);
    for (let i = 0; i <= n; i++) bar(g, M.paint, 0.022, 0.95, 0.022, -L / 2 + (L * i) / n, 0.55, 0);
    [-L / 2, L / 2].forEach((x) => bar(g, M.paint, 0.06, 1.0, 0.06, x, 0.5, 0));
  };
  rail(7.0, 6.64, 7.0, 9.99); rail(7.0, 9.99, 8.0, 9.99);
  addCollider(7.0, 8.3, 0.1, 3.35, 0, y0, y0 + 1.2); addCollider(7.5, 9.99, 1.0, 0.1, 0, y0, y0 + 1.2);
  buildDormer();
}

/* ---------- Dach ---------- */
function holePlanes(x0, x1, y0, y1, z0, z1) {
  return [new THREE.Plane(new THREE.Vector3(1, 0, 0), -x1), new THREE.Plane(new THREE.Vector3(-1, 0, 0), x0),
    new THREE.Plane(new THREE.Vector3(0, 1, 0), -y1), new THREE.Plane(new THREE.Vector3(0, -1, 0), y0),
    new THREE.Plane(new THREE.Vector3(0, 0, 1), -z1), new THREE.Plane(new THREE.Vector3(0, 0, -1), z0)];
}
function roofMats(planes) {
  const c = (m) => { if (!planes) return m; const k = m.clone(); k.clippingPlanes = planes; k.clipIntersection = true; k.side = THREE.FrontSide; return k; };
  return [M.roofSide, M.roofSide, c(M.roof), c(M.ceiling), M.roofSide, M.roofSide];
}
function swapUV(g) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) { const u = uv.getX(i); uv.setXY(i, uv.getY(i), u); } return g; }
function slabBox(w, th, len, c, rx, rz, mats, swap) {
  const g = new THREE.BoxGeometry(w, th, len); worldUV(g); if (swap) swapUV(g);
  const m = new THREE.Mesh(g, mats); m.position.set(c[0], c[1], c[2]); m.rotation.set(rx, 0, rz); m.castShadow = true; m.receiveShadow = true; G.roof.add(m); return m;
}
function buildRoof() {
  const w = XW + 0.6, th = 0.35, half = ZD / 2 + 0.57, len = half * Math.SQRT2, xc = XW / 2;
  const eY = RIDGE_Y - half, mid = [(RIDGE_Z + (ZD + 0.57)) / 2, (RIDGE_Y + eY) / 2];
  const k = th / 2 * Math.SQRT1_2;
  slabBox(w, th, len, [xc, mid[1] - k, mid[0] - k], Math.PI / 4, 0, roofMats(holePlanes(4.24, 8.0, 0, 20, 8.09, 11.5)));
  const midE = [(RIDGE_Z - 0.57) / 2, mid[1]];
  slabBox(w, th, len, [xc, mid[1] - k, midE[0] + k], -Math.PI / 4, 0, roofMats(holePlanes(5.265, 6.975, 0, 20, 0.25, 1.63)));
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, w, 14), M.blackMat); ridge.rotation.z = Math.PI / 2; ridge.position.set(xc, RIDGE_Y + 0.02, RIDGE_Z); ridge.castShadow = true; G.roof.add(ridge);
  // Dachrinnen
  [[-0.57 - 0.05, 1], [ZD + 0.57 + 0.05, 1]].forEach(([z]) => { const g = new THREE.Mesh(new THREE.BoxGeometry(w, 0.11, 0.12), M.zinc); g.position.set(xc, eY - 0.1, z); G.roof.add(g); });
  // Zwerchgiebel-Dach über dem Eingang
  gableRoof(xc, 8.46, 2.72, 5.5, 11.1);
  // Gaube (Ost)
  gableRoof(xc, 7.3, 1.17, -0.25, 2.55);
}
function gableRoof(xc, yR, half, z0, z1) {
  const th = 0.35, len = half * Math.SQRT2, zl = z1 - z0, zc = (z0 + z1) / 2, k = th / 2 * Math.SQRT1_2;
  const mx = half / 2, my = yR - half / 2, mats = roofMats(null);
  slabBox(len, th, zl, [xc + mx - k, my - k, zc], 0, -Math.PI / 4, mats, true);
  slabBox(len, th, zl, [xc - mx + k, my - k, zc], 0, Math.PI / 4, mats, true);
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, zl, 12), M.blackMat); r.rotation.x = Math.PI / 2; r.position.set(xc, yR + 0.02, zc); r.castShadow = true; G.roof.add(r);
}

/* ---------- Gaube (Bad, Ostseite) ---------- */
function buildDormer() {
  const x0 = 5.15, x1 = 7.09, xc = 6.12, hw = (x1 - x0) / 2, ye = 5.835, ya = 6.805;
  const sh = new THREE.Shape([new THREE.Vector2(x0, WALL_TOP), new THREE.Vector2(x1, WALL_TOP), new THREE.Vector2(x1, ye), new THREE.Vector2(xc, ya), new THREE.Vector2(x0, ye)]);
  const hole = new THREE.Path(); [[5.265, 4.65], [6.975, 4.65], [6.975, 5.7], [5.265, 5.7]].forEach((p, i) => (i ? hole.lineTo(p[0], p[1]) : hole.moveTo(p[0], p[1]))); hole.closePath(); sh.holes.push(hole);
  const body = new THREE.ExtrudeGeometry(sh, { depth: 0.23, bevelEnabled: false }); body.translate(0, 0, 0.02); worldUV(body); addMesh(G.dg, body, [M.plaster, M.plaster]);
  const shell = new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }); worldUV(shell); addMesh(G.dg, shell, [M.brick, M.brick]);
  const fr = makeFrame([x0, 0.125], [x1, 0.125], 0.25);
  placeFixture(fr, { s0: 0.115, s1: 1.825, sill: 4.65, top: 5.7, kind: 'window', style: { cols: 2, upper: .3, upCols: 4 } }, 0, [[0, -1]], G.dg);
  // Wangen
  [x0, x1 - 0.115].forEach((xs) => {
    const tri = new THREE.Shape([new THREE.Vector2(0.25, WALL_TOP + 0.25), new THREE.Vector2(0.25, ye), new THREE.Vector2(2.13, ye)]);
    const g = new THREE.ExtrudeGeometry(tri, { depth: 0.115, bevelEnabled: false }); g.rotateY(-Math.PI / 2); g.translate(xs + 0.115, 0, 0); worldUV(g); addMesh(G.dg, g, [M.paint, M.paint]);
  });
}

/* ---------- Treppe (16 Steigungen, 18,31 cm, Wendelung unten) ---------- */
const STAIR = { rise: SLAB_T / 16, pivot: [7.0, 8.98], x0: 7.0, x1: 8.0, zTop: 6.64, zWin: 10.05, tread: 0.26 };
function buildStairs() {
  const S = STAIR, oakTop = [M.white, M.white, M.oak, M.white, M.white, M.white];
  for (let k = 7; k <= 15; k++) {
    const z0 = S.zTop + (15 - k) * S.tread, z1 = z0 + S.tread;
    boxMM(G.eg, oakTop, S.x0, S.x1, 0, k * S.rise, z0, z1);
  }
  for (let k = 1; k <= 6; k++) {
    const pa = 90 - (k - 1) * 15, pb = 90 - k * 15;
    const hit = (deg) => {
      const r = deg * Math.PI / 180, cx = Math.cos(r), sz = Math.sin(r);
      const tx = cx > 1e-6 ? (S.x1 - S.pivot[0]) / cx : 1e9, tz = sz > 1e-6 ? (S.zWin - S.pivot[1]) / sz : 1e9;
      const t = Math.min(tx, tz); return { p: [S.pivot[0] + cx * t, S.pivot[1] + sz * t], onZ: tz <= tx };
    };
    const A = hit(pa), B = hit(pb), pts = [S.pivot, A.p];
    if (A.onZ && !B.onZ) pts.push([S.x1, S.zWin]);
    pts.push(B.p);
    const top = k * S.rise;
    slabPoly(G.eg, pts, top, top, [M.oak, M.white]);
  }
  // Handlauf an der Küchenwand (steigend)
  const a = [7.96, 8.98, 7 * S.rise + 0.95], b = [7.96, S.zTop, 16 * S.rise + 0.95];
  const L = Math.hypot(b[1] - a[1], b[2] - a[2]), g = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, L), M.oak);
  g.position.set(a[0], (a[2] + b[2]) / 2, (a[1] + b[1]) / 2); g.rotation.x = Math.atan2(b[2] - a[2], a[1] - b[1]); g.castShadow = true; G.eg.add(g);
}
/* Stufenhöhe an (x,z) im Treppenbereich; null = außerhalb */
function stairHeight(x, z) {
  const S = STAIR;
  if (x < S.x0 || x > S.x1) return null;
  if (z >= S.zTop && z <= S.pivot[1]) return S.rise * (16 - (z - S.zTop) / S.tread);
  if (z > S.pivot[1] && z <= S.zWin) { const deg = Math.atan2(z - S.pivot[1], x - S.pivot[0]) * 180 / Math.PI; return S.rise * (1 + (90 - deg) / 15); }
  return null;
}
