'use strict';
/* ============ Rundgang um und durchs Haus: automatische Kamerafahrt ============ */
const TOUR = { built: false, playing: true, t: 0, total: 0, times: [], kf: [], P: null, L: null, snap: true };
const TOUR_EYE = 1.65;

function tourKeys() {
  const kf = [];
  const add = (x, z, h, l, v, dg) => kf.push({ x, z, h, l, v, dg: !!dg });
  // Eingänge: E = Erdgeschoss, U = Obergeschoss (l = Blickziel x, z, y; null = in Laufrichtung)
  const E = (x, z, lx, lz, ly = 1.25) => ({ x, z, h: TOUR_EYE, l: lx === undefined ? null : [lx, ly, lz], v: 1.7, dg: false });
  const U = (x, z, lx, lz, ly = 4.1) => ({ x, z, h: TOUR_EYE, l: lx === undefined ? null : [lx, ly, lz], v: 1.7, dg: true });
  const trip = (a) => a.concat(a.slice(0, -1).reverse().map((k) => Object.assign({}, k, { l: null })));

  // 1) Rund um das Haus (Vogelperspektive)
  for (let i = 0; i <= 8; i++) { const a = i * Math.PI / 4; add(1.5 + 18 * Math.sin(a), 5 + 18 * Math.cos(a), 9.5, [2.5, 3.2, 5.0], 5.0); }
  add(4.2, 18.0, 5.0, [6.12, 1.8, 10.7], 3.0); add(6.12, 14.6, 2.6, [6.12, 1.5, 10.7], 2.6);
  // 2) Eingang und Diele
  kf.push(E(6.12, 12.3, 6.12, 8.0, 1.5), E(6.12, 10.9, 6.0, 6.0), E(6.0, 9.7, 5.6, 6.0), E(5.6, 8.1, 7.6, 9.6, 1.0), E(5.7, 6.7, 6.2, 4.0));
  // 3) Wohnen / Essen
  trip([E(6.2, 5.6, 6.3, 3.5), E(6.25, 4.7, 6.8, 2.6), E(7.1, 4.55, 6.6, 2.4), E(8.4, 3.9, 6.0, 2.0), E(8.4, 2.8, 5.0, 2.8), E(8.4, 1.5, 9.9, 2.8), E(9.9, 1.2, 9.9, 3.2), E(11.1, 1.5, 9.9, 2.8), E(11.15, 2.9, 5.0, 2.8)]).forEach((k) => kf.push(k));
  // 4) Küche (Runde)
  [E(7.2, 5.98, 9.5, 6.0), E(8.1, 5.95, 10.2, 6.0), E(9.1, 5.95, 10.5, 5.0), E(10.3, 5.95, 10.0, 7.1), E(11.15, 6.5, 9.5, 7.1), E(11.2, 7.4, 10.0, 9.2), E(11.0, 8.3, 9.0, 9.0),
    E(10.2, 8.5, 9.0, 9.3), E(8.95, 8.4, 8.8, 5.9), E(8.75, 7.2, 9.0, 5.8), E(8.85, 6.2, 7.0, 6.0), E(8.1, 5.95, 6.5, 6.0), E(7.0, 6.0, 5.8, 6.0)].forEach((k) => kf.push(k));
  // 5) Spielen, Hauswirtschaftsraum
  trip([E(5.2, 5.9, 3.9, 4.5), E(4.3, 5.75, 3.6, 4.0), E(3.9, 5.5, 3.5, 4.4), E(3.65, 4.95, 3.5, 4.2), E(3.55, 4.45, 3.4, 3.0), E(3.5, 3.95, 1.2, 2.4), E(3.4, 3.85, 1.0, 1.0), E(3.45, 3.9, 3.9, 1.8)]).forEach((k) => kf.push(k));
  trip([E(4.6, 6.15, 2.9, 6.15), E(3.5, 6.15, 1.5, 6.15), E(2.6, 6.15, 1.2, 5.5), E(1.8, 6.2, 1.0, 5.0), E(1.4, 6.8, 1.0, 8.8), E(1.5, 7.4, 1.0, 8.5)]).forEach((k) => kf.push(k));
  // 6) Treppe ins Obergeschoss
  [E(5.5, 9.4, 7.5, 9.9, 1.4), E(6.4, 9.9, 7.6, 9.2, 1.4), E(7.15, 9.8, 7.7, 8.4, 2.0), E(7.65, 9.4, 7.6, 7.5, 2.8), E(7.6, 8.95, 7.5, 6.5, 3.6), E(7.5, 8.2, 7.5, 5.5, 4.2), E(7.5, 7.3, 7.5, 5.0, 4.4)].forEach((k) => { k.v = 1.1; kf.push(k); });
  kf.push(U(7.5, 6.7, 6.0, 5.8, 4.2));
  // 7) Obergeschoss
  trip([U(8.4, 5.95, 10.5, 6.0), U(9.2, 5.95, 10.5, 6.0), U(10.0, 6.0, 10.5, 4.7), U(10.1, 6.9, 11.5, 7.1, 3.9), U(9.7, 7.5, 10.0, 8.6, 3.7)]).forEach((k) => kf.push(k));
  trip([U(8.5, 5.6, 9.5, 2.5), U(8.5, 4.6, 9.8, 2.4), U(8.75, 3.98, 9.6, 2.4, 3.7), U(9.35, 3.52, 9.5, 2.4), U(10.3, 3.5, 8.2, 2.4), U(10.9, 3.5, 11.75, 2.9)]).forEach((k) => kf.push(k));
  trip([U(5.85, 5.5, 6.0, 2.0, 3.8), U(5.85, 4.3, 6.0, 1.0), U(5.9, 3.1, 6.1, 0.4, 4.3), U(6.0, 2.0, 6.1, 0.7, 3.7), U(6.0, 2.6, 7.3, 4.3), U(5.8, 3.3, 4.7, 3.9, 3.8)]).forEach((k) => kf.push(k));
  trip([U(3.7, 5.7, 3.4, 4.4, 3.9), U(3.4, 4.9, 3.0, 3.4), U(3.4, 4.3, 1.0, 3.0), U(3.0, 3.6, 0.9, 2.6, 3.9), U(2.6, 2.9, 1.0, 1.2, 3.7), U(2.5, 2.1, 1.0, 1.0, 3.6)]).forEach((k) => kf.push(k));
  trip([U(4.0, 6.15, 2.6, 6.15), U(3.2, 6.15, 1.2, 6.2), U(2.4, 6.2, 0.9, 8.4, 3.7), U(2.1, 6.5, 0.9, 8.3, 3.7), U(2.2, 7.35, 1.0, 8.6, 3.7), U(2.8, 7.8, 1.0, 8.6, 3.7)]).forEach((k) => kf.push(k));
  trip([U(6.4, 6.1, 5.4, 9.8, 3.9), U(5.9, 7.2, 5.5, 10.3, 3.9), U(5.5, 8.3, 5.5, 10.4, 3.9), U(5.35, 9.2, 4.25, 8.4, 4.3)]).forEach((k) => kf.push(k));
  kf.push(U(6.5, 6.1, 5.5, 10.2, 3.9));
  return kf;
}

function buildTour() {
  const kf = tourKeys();
  kf.forEach((k, i) => {
    if (i > 0 && Math.hypot(k.x - kf[i - 1].x, k.z - kf[i - 1].z) < 0.03) { k.x += 0.03; k.z += 0.03; }
  });
  kf.forEach((k) => { if (k.dg && k.l && k.l[1] < 4.2) k.l[1] = 4.2; });
  kf.forEach((k, i) => {
    if (k.l) return;
    let j = i + 1; while (j < kf.length - 1 && Math.hypot(kf[j].x - k.x, kf[j].z - k.z) < 0.5) j++;
    const n = kf[Math.min(j, kf.length - 1)]; k.l = [n.x, (n.dg ? SLAB_T : 0) + 1.25, n.z];
  });
  const yaw = (k) => Math.atan2(k.l[0] - k.x, k.l[2] - k.z);
  const times = [0];
  for (let i = 1; i < kf.length; i++) {
    const a = kf[i - 1], b = kf[i], d = Math.hypot(b.x - a.x, b.z - a.z, (b.h - a.h) * 0.5);
    let dy = Math.abs(yaw(b) - yaw(a)); dy = Math.min(dy, Math.PI * 2 - dy);
    times.push(times[i - 1] + Math.max(d / b.v, dy / (70 * Math.PI / 180), 0.35));
  }
  TOUR.kf = kf; TOUR.times = times; TOUR.total = times[times.length - 1];
  TOUR.P = new THREE.CatmullRomCurve3(kf.map((k) => new THREE.Vector3(k.x, k.h, k.z)), false, 'centripetal');
  TOUR.L = new THREE.CatmullRomCurve3(kf.map((k) => new THREE.Vector3(k.l[0], k.l[1], k.l[2])), false, 'centripetal');
  TOUR.built = true;
}
/* Zeit → Kurvenparameter (stückweise linear zwischen den Schlüsselpunkten) */
function tourParam(t) {
  const T = TOUR.times; let lo = 0, hi = T.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m] <= t) lo = m; else hi = m; }
  const s = (t - T[lo]) / Math.max(1e-6, T[hi] - T[lo]);
  return { u: (lo + Math.min(1, s)) / (T.length - 1), i: s > 0.5 ? hi : lo };
}
function startTour() {
  if (!TOUR.built) buildTour();
  TOUR.t = 0; TOUR.playing = true; TOUR.snap = true; player.inDG = false; player.y = GROUND;
  ST.cut = 0; ST.labels = false; camP.fov = 70; camP.updateProjectionMatrix();
  syncTourUI();
}
function leaveTour() {
  player.yaw = camP.rotation.y; player.pitch = THREE.MathUtils.clamp(camP.rotation.x, -1.2, 1.2);
  camP.fov = 72; camP.updateProjectionMatrix();
}
const _tp = new THREE.Vector3(), _tl = new THREE.Vector3();
function updateTour(dt) {
  if (TOUR.playing) TOUR.t += dt;
  if (TOUR.t >= TOUR.total) { TOUR.t = TOUR.total; setMode('walk'); return; }
  const { u, i } = tourParam(TOUR.t);
  TOUR.P.getPoint(u, _tp); TOUR.L.getPoint(u, _tl);
  player.x = _tp.x; player.z = _tp.z; player.inDG = TOUR.kf[i].dg;
  const sh = stairHeight(player.x, player.z), gy = groundAt(player.x, player.z);
  if (sh !== null) player.inDG = gy > 2.2;
  player.y = TOUR.snap ? gy : player.y + (gy - player.y) * Math.min(1, dt * 10); TOUR.snap = false;
  camP.position.set(_tp.x, player.y + _tp.y, _tp.z); camP.lookAt(_tl);
  const outside = _tp.y > 3 || player.z > 10.9 || player.x < -0.2 || player.x > XW + 0.2 || player.z < -0.2;
  const rn = outside ? 'Außenansicht' : (roomAt(player.x, player.z, player.inDG ? 1 : 0) || (player.inDG ? 'Obergeschoss' : 'Erdgeschoss'));
  document.getElementById('hud').textContent = 'Rundgang  ·  ' + rn;
  document.getElementById('tourfill').style.width = (TOUR.t / TOUR.total * 100).toFixed(1) + '%';
}
function tourSeek(t) { TOUR.t = THREE.MathUtils.clamp(t, 0, TOUR.total - 0.05); TOUR.snap = true; }
function syncTourUI() { const b = document.getElementById('tour_play'); if (b) b.textContent = TOUR.playing ? '⏸ Pause' : '▶ Weiter'; }
function tourKey(e) {
  if (e.code === 'Space') { TOUR.playing = !TOUR.playing; syncTourUI(); e.preventDefault(); return true; }
  if (e.code === 'ArrowRight') { tourSeek(TOUR.t + 10); return true; }
  if (e.code === 'ArrowLeft') { tourSeek(TOUR.t - 10); return true; }
  if (e.code === 'Escape') { setMode('walk'); return true; }
  return false;
}
function bindTourUI() {
  const $ = (id) => document.getElementById(id);
  $('tour_play').onclick = () => { TOUR.playing = !TOUR.playing; syncTourUI(); };
  $('tour_back').onclick = () => tourSeek(TOUR.t - 10);
  $('tour_fwd').onclick = () => tourSeek(TOUR.t + 10);
  $('tour_end').onclick = () => setMode('walk');
  $('tourbar').onclick = (e) => { const r = e.currentTarget.getBoundingClientRect(); tourSeek((e.clientX - r.left) / r.width * TOUR.total); };
}
