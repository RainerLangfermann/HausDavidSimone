'use strict';
/* ============ Geometrie-Helfer: Gruppen, Kollision, Wände, Fenster, Türen ============ */
const G = { eg: new THREE.Group(), dg: new THREE.Group(), slab: new THREE.Group(), roof: new THREE.Group(), out: new THREE.Group(), labels: new THREE.Group(), labelsDG: new THREE.Group() };
const colliders = [];   // Orientierte Rechtecke (Spieler-Kollision)
const doors = [];       // animierte Türen
const roomLights = [];  // Punktlichter
const SLAB_B = 2.68, SLAB_T = 2.93, WALL_TOP = 3.7, GROUND = -0.18, GAR_FLOOR = -0.16;

function addCollider(cx, cz, w, d, theta, y0, y1) {
  colliders.push({ cx, cz, hx: w / 2, hz: d / 2, c: Math.cos(theta), s: Math.sin(theta), y0, y1 });
}

/* Weltkoordinaten-UV (Meter) – dominante Achse der Flächennormalen */
function worldUV(geom) {
  const p = geom.attributes.position, n = geom.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let u, v;
    if (ay >= ax && ay >= az) { u = p.getX(i); v = p.getZ(i); }
    else if (ax >= az) { u = p.getZ(i); v = p.getY(i); }
    else { u = p.getX(i); v = p.getY(i); }
    uv[i * 2] = u; uv[i * 2 + 1] = v;
  }
  geom.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geom;
}

/* Box in Weltkoordinaten (Mittelpunkt cx,cy,cz; yaw um Y) mit Welt-UV */
function bakeBox(w, h, d, cx, cy, cz, yaw = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (yaw) g.rotateY(yaw);
  g.translate(cx, cy, cz);
  return worldUV(g);
}
function addMesh(group, geom, mat, cast = true, recv = true) {
  const m = new THREE.Mesh(geom, mat); m.castShadow = cast; m.receiveShadow = recv; group.add(m); return m;
}
/* Quader per Min/Max-Koordinaten */
function boxMM(group, mat, x0, x1, y0, y1, z0, z1, cast = true) {
  return addMesh(group, bakeBox(x1 - x0, y1 - y0, z1 - z0, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), mat, cast);
}

/* Extrudiertes Polygon in der XZ-Ebene (Oberkante yTop, Dicke d nach unten) */
function slabPoly(group, pts, yTop, d, mats) {
  const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
  g.rotateX(Math.PI / 2); g.translate(0, yTop, 0);
  worldUV(g);
  return addMesh(group, g, mats);
}

/* ---------- Wand-Frame ---------- */
function makeFrame(a, b, t) {
  const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), d = [dx / L, dz / L];
  const th = Math.atan2(-d[1], d[0]);
  return { a, b, t, L, d, th, nP: [Math.sin(th), Math.cos(th)], pos: (s) => [a[0] + d[0] * s, a[1] + d[1] * s] };
}
const dot2 = (u, v) => u[0] * v[0] + u[1] * v[1];

/* ---------- Fenster / Türen ---------- */
function bar(group, mat, w, h, d, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; group.add(m); return m;
}
/* Fensterrahmen mit Kämpfer: Ursprung = Mitte unten */
function buildWindow(w, h, st) {
  const g = new THREE.Group(), f = 0.06, dp = 0.075;
  bar(g, M.frame, w, f, dp, 0, f / 2, 0); bar(g, M.frame, w, f, dp, 0, h - f / 2, 0);
  bar(g, M.frame, f, h, dp, -w / 2 + f / 2, h / 2, 0); bar(g, M.frame, f, h, dp, w / 2 - f / 2, h / 2, 0);
  const uh = st.upper || 0, n = st.cols || 2, m = st.upCols || n * 2;
  if (uh > 0) bar(g, M.frame, w - 2 * f, 0.05, dp * .8, 0, h - f - uh, 0);
  for (let i = 1; i < n; i++) bar(g, M.frame, 0.05, h - 2 * f - uh, dp * .8, -w / 2 + f + (w - 2 * f) * i / n, (h - uh) / 2, 0);
  if (uh > 0) for (let i = 1; i < m; i++) bar(g, M.frame, 0.03, uh - 0.05, dp * .8, -w / 2 + f + (w - 2 * f) * i / m, h - f - uh / 2 + .0, 0);
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * f, h - 2 * f), M.glass); gl.position.set(0, h / 2, 0); g.add(gl);
  return g;
}
/* Türflügel: Ursprung = Scharnierkante unten, erstreckt sich in +x */
function buildLeaf(w, h, kind, st = {}) {
  const g = new THREE.Group(), dp = 0.05;
  if (kind === 'plain') {
    bar(g, M.paint, w, h, 0.04, w / 2, h / 2, 0);
    bar(g, M.white, w - .3, h - .5, 0.044, w / 2, h / 2, 0).castShadow = false;
    [-1, 1].forEach((sd) => { bar(g, M.steel, 0.12, 0.02, 0.03, w - .08, 1.0, sd * .05); bar(g, M.steel, 0.03, 0.03, 0.1, w - .035, 1.0, 0); });
  } else if (kind === 'front') {
    const f = 0.07;
    bar(g, M.white, w, h * .5, 0.06, w / 2, h * .25, 0);
    bar(g, M.white, w - .36, h * .5 - .4, 0.066, w / 2, h * .25, 0).castShadow = false;
    bar(g, M.frame, w, f, 0.06, w / 2, h - f / 2, 0); bar(g, M.frame, f, h * .5, 0.06, f / 2, h * .75, 0); bar(g, M.frame, f, h * .5, 0.06, w - f / 2, h * .75, 0);
    bar(g, M.frame, w, 0.05, 0.05, w / 2, h * .5, 0); bar(g, M.frame, w, 0.04, 0.05, w / 2, h - .35, 0); bar(g, M.frame, 0.04, .31, 0.05, w / 2, h - .175, 0);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * f, h * .5 - .1), M.glass); gl.position.set(w / 2, h * .75, 0); g.add(gl);
    bar(g, M.steel, 0.025, 0.9, 0.03, w - .12, h * .45, 0.07); bar(g, M.steel, 0.025, 0.9, 0.03, w - .12, h * .45, -0.07);
  } else { // glazed (Balkon-/Terrassentür-Flügel)
    const f = 0.065, uh = st.upper || 0.36;
    bar(g, M.frame, w, f * 1.6, dp, w / 2, f * .8, 0); bar(g, M.frame, w, f, dp, w / 2, h - f / 2, 0);
    bar(g, M.frame, f, h, dp, f / 2, h / 2, 0); bar(g, M.frame, f, h, dp, w - f / 2, h / 2, 0);
    bar(g, M.frame, w, 0.05, dp * .8, w / 2, h - f - uh, 0); bar(g, M.frame, 0.03, uh - .05, dp * .8, w / 2, h - f - uh / 2, 0);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * f, h - 2.6 * f), M.glass); gl.position.set(w / 2, h / 2 + f * .3, 0); g.add(gl);
    bar(g, M.steel, 0.02, 0.1, 0.03, w - .1, h * .45, 0.04);
  }
  return g;
}

/* Fixtures einer Öffnung setzen */
function placeFixture(fr, o, y0, ext, grp) {
  const es = ext && ext.some((e) => dot2(fr.nP, e) > .5) ? 1 : (ext && ext.some((e) => dot2(fr.nP, e) < -.5) ? -1 : 1);
  const sm = (o.s0 + o.s1) / 2, w = o.s1 - o.s0, p = fr.pos(sm);
  const fx = new THREE.Group(); fx.position.set(p[0], o.sill, p[1]); fx.rotation.y = fr.th; grp.add(fx);
  const h = o.top - o.sill, k = o.kind, t = fr.t;
  const isExt = ext && ext.length;
  if (k === 'window') {
    const win = buildWindow(w, h, o.style || { cols: w > 1.25 ? 3 : 2, upper: Math.min(.34, h * .3) });
    win.position.z = isExt ? es * (t / 2 - 0.13) : 0; fx.add(win);
    if (isExt) {
      bar(fx, M.stone, w + .12, 0.035, 0.1 + 0.02, 0, -0.012, es * (t / 2 + 0.01 + 0.03));
      bar(fx, M.white, w + .1, 0.03, 0.2, 0, 0.0, -es * (t / 2 - 0.06));
    } else bar(fx, M.white, w + .1, 0.03, 0.2, 0, 0.0, 0);
  } else if (k === 'glass') {
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M.glass); gl.position.set(0, h / 2, 0); fx.add(gl);
    bar(fx, M.steel, w, 0.02, 0.03, 0, h, 0);
  } else if (k === 'gdoor') {
    const n = 6, ph = h / n, zc = es * (t / 2 - 0.1);
    for (let i = 0; i < n; i++) bar(fx, M.anthracite, w - .04, ph - .012, 0.05, 0, ph * (i + .5), zc);
    bar(fx, M.frame, 0.06, h, 0.08, -w / 2, h / 2, zc); bar(fx, M.frame, 0.06, h, 0.08, w / 2, h / 2, zc); bar(fx, M.frame, w, 0.06, 0.08, 0, h, zc);
  } else if (k === 'door' || k === 'fdoor' || k === 'front') {
    const zc = isExt ? es * (t / 2 - 0.13) : 0;
    if (k === 'door') {
      const c = 0.07;
      bar(fx, M.paint, c, h, t + .02, -w / 2 - c / 2, h / 2, 0); bar(fx, M.paint, c, h, t + .02, w / 2 + c / 2, h / 2, 0); bar(fx, M.paint, w + 2 * c, c, t + .02, 0, h + c / 2, 0);
    } else {
      const f = 0.07;
      bar(fx, M.frame, f, h, 0.1, -w / 2 + f / 2, h / 2, zc); bar(fx, M.frame, f, h, 0.1, w / 2 - f / 2, h / 2, zc); bar(fx, M.frame, w, f, 0.1, 0, h - f / 2, zc);
      bar(fx, M.stone, w + .1, 0.04, 0.16, 0, -0.01, es * (t / 2 + 0.02));
    }
    const sw = o.swing || [-es * fr.nP[0], -es * fr.nP[1]];
    const zsw = dot2(fr.nP, sw) >= 0 ? 1 : -1;
    const mk = (hingeAtA, lw, kindLeaf, hx) => {
      const piv = new THREE.Group(); piv.position.set(hx, 0, zc); fx.add(piv);
      const leaf = buildLeaf(lw, h - 0.02, kindLeaf, o.style);
      if (hingeAtA) { piv.add(leaf); } else { leaf.scale.x = -1; piv.add(leaf); }
      const ang = (hingeAtA ? -zsw : zsw) * (k === 'door' ? 1.65 : 1.75);
      const wp = fr.pos(sm);
      doors.push({ piv, ang, cur: 0, x: wp[0], z: wp[1], y: o.sill, r: (k === 'door' ? 1.6 : 2.0) });
    };
    if (k === 'fdoor') { mk(true, w / 2 - 0.04, 'glazed', -w / 2 + 0.04); mk(false, w / 2 - 0.04, 'glazed', w / 2 - 0.04); }
    else if (k === 'front') mk(o.hinge !== 'b', w - 0.1, 'front', o.hinge === 'b' ? w / 2 - 0.05 : -w / 2 + 0.05);
    else mk(o.hinge !== 'b', w - 0.03, 'plain', o.hinge === 'b' ? w / 2 - 0.015 : -w / 2 + 0.015);
  }
}

/* ---------- Wandbauer (Boxen, beliebige Richtung, Öffnungen, Kollision) ---------- */
function wall(c) {
  const fr = makeFrame(c.a, c.b, c.t), t = c.t, ext = c.ext || [], open = (c.open || []).slice().sort((p, q) => p.s0 - q.s0);
  const faceMat = (n) => (ext.some((e) => dot2(n, e) > .5) ? M.brick : M.plaster);
  const mats = [M.plaster, M.plaster, c.topMat || M.plaster, M.plaster, faceMat(fr.nP), faceMat([-fr.nP[0], -fr.nP[1]])];
  const gLo = c.group, gHi = c.groupUp || c.group, exA = c.extA || 0, exB = c.extB || 0;
  const piece = (sa, sb, ya, yb, skirt) => {
    if (sb - sa < 1e-4 || yb - ya < 1e-4) return;
    const parts = [];
    if (c.groupUp && ya < SLAB_T - 1e-6 && yb > SLAB_T + 1e-6) { parts.push([ya, SLAB_T, gLo]); parts.push([SLAB_T, yb, gHi]); }
    else parts.push([ya, yb, (c.groupUp && ya >= SLAB_T - 1e-6) ? gHi : gLo]);
    parts.forEach(([y1, y2, grp]) => {
      const m = fr.pos((sa + sb) / 2);
      const eA = sa <= 0 ? exA : 0, eB = sb >= fr.L ? exB : 0, sh = (eB - eA) / 2;
      const g = bakeBox(sb - sa + eA + eB, y2 - y1, t, m[0] + fr.d[0] * sh, (y1 + y2) / 2, m[1] + fr.d[1] * sh, fr.th);
      addMesh(grp, g, mats);
    });
    if (skirt && c.skirt && ya <= c.y0 + 1e-6) {
      const m = fr.pos((sa + sb) / 2);
      [1, -1].forEach((sd) => {
        const n = sd > 0 ? fr.nP : [-fr.nP[0], -fr.nP[1]];
        if (ext.some((e) => dot2(n, e) > .5)) return;
        const off = t / 2 + 0.006;
        addMesh(gLo, bakeBox(sb - sa, 0.09, 0.012, m[0] + n[0] * off, (c.skirtY !== undefined ? c.skirtY : ya) + 0.045, m[1] + n[1] * off, fr.th), M.white, false);
      });
    }
  };
  let cur = 0;
  const solids = [];
  open.forEach((o) => {
    piece(cur, o.s0, c.y0, c.y1, true); solids.push([cur, o.s0]);
    if (o.sill > c.y0) piece(o.s0, o.s1, c.y0, o.sill, false);
    if (o.top < c.y1) piece(o.s0, o.s1, o.top, c.y1, false);
    if (!['door', 'fdoor', 'front', 'none'].includes(o.kind)) solids.push([o.s0, o.s1]);
    placeFixture(fr, o, c.y0, ext, (c.groupUp && o.sill >= SLAB_T - 1e-6) ? gHi : gLo);
    cur = o.s1;
  });
  piece(cur, fr.L, c.y0, c.y1, true); solids.push([cur, fr.L]);
  if (!c.noCollide) {
    // aneinandergrenzende Feste zusammenfassen
    const merged = [];
    solids.sort((p, q) => p[0] - q[0]).forEach((s) => { const l = merged[merged.length - 1]; if (l && s[0] <= l[1] + 1e-6) l[1] = Math.max(l[1], s[1]); else merged.push(s.slice()); });
    merged.forEach(([sa, sb]) => { if (sb - sa > 1e-3) { const m = fr.pos((sa + sb) / 2); addCollider(m[0], m[1], sb - sa, t, fr.th, c.y0, c.y1); } });
  }
  return fr;
}

/* Wand in z-Richtung (konstantes x) mit Profil-Oberkante (Dachschräge) – für OG-Trennwände */
function profileWallZ(c) {
  const t = c.t, z0 = c.z0, z1 = c.z1, y0 = c.y0, topFn = c.topFn;
  const pts = [], doorsL = (c.open || []).slice().sort((p, q) => p.s0 - q.s0);
  pts.push([z0, y0]);
  doorsL.forEach((o) => { const a = z0 + o.s0, b = z0 + o.s1; pts.push([a, y0], [a, o.top], [b, o.top], [b, y0]); });
  pts.push([z1, y0]);
  const bps = (c.bps || []).filter((z) => z > z0 + 1e-3 && z < z1 - 1e-3).sort((p, q) => q - p);
  pts.push([z1, topFn(z1)]);
  bps.forEach((z) => pts.push([z, topFn(z)]));
  pts.push([z0, topFn(z0)]);
  const shape = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(shape, { depth: t, bevelEnabled: false });
  g.rotateY(-Math.PI / 2); g.translate(c.x + t / 2, 0, 0); worldUV(g);
  addMesh(c.group, g, [M.plaster, M.plaster]);
  const fr = makeFrame([c.x, z0], [c.x, z1], t);
  doorsL.forEach((o) => placeFixture(fr, o, y0, [], c.group));
  // Kollision (Türöffnungen ausgespart)
  let cur = 0; const segs = [];
  doorsL.forEach((o) => { segs.push([cur, o.s0]); cur = o.s1; }); segs.push([cur, z1 - z0]);
  segs.forEach(([a, b]) => { if (b - a > 1e-3) addCollider(c.x, z0 + (a + b) / 2, t, b - a, 0, y0, y0 + 2.6); });
}
