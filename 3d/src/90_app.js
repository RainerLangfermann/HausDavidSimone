'use strict';
/* ============ Anwendung: Renderer, Licht, Steuerung (Begehen / Rundgang / Draufsicht) ============ */
const ST = { mode: 'walk', cut: 0, labels: false, time: 15.5, run: false };
const player = { x: 6.12, z: 15.5, y: GROUND, yaw: 0, pitch: -0.04, inDG: false };
const keys = {};
const EYE = 1.65, RADIUS = 0.26;
let renderer, scene, camP, camO, sun, hemi, skyMat, canvas;
let orbit = { az: 0.6, pol: 1.12, r: 28, tx: 0.5, ty: 2.0, tz: 5.2 };
let topV = { cx: 1.5, cz: 4.9, h: 25 };
let lockHeld = false, dragging = false, lastX = 0, lastY = 0, dragBtn = 0;

const GARAGE_PTS = [[-9, 7.99], [0, 7.99], [0, -0.62], [-6.5, -0.62]];
function inPoly(x, z, pts) { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, zi] = pts[i], [xj, zj] = pts[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; }

function init() {
  canvas = document.getElementById('c');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.localClippingEnabled = true;
  initMaterials(renderer.capabilities.getMaxAnisotropy());
  scene = new THREE.Scene();
  setupSky();
  build();
  if (typeof furnish === 'function') furnish();
  buildLabels();
  [G.eg, G.dg, G.slab, G.roof, G.out, G.labels, G.labelsDG].forEach((g) => scene.add(g));
  setupLights();
  camP = new THREE.PerspectiveCamera(72, 1, 0.05, 700); camP.rotation.order = 'YXZ';
  camO = new THREE.OrthographicCamera(-10, 10, 10, -10, 1, 200);
  bindUI(); resize(); setMode('walk', true); setTime(ST.time);
  window.addEventListener('resize', resize);
  let last = performance.now();
  const loop = (now) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; update(dt); render(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  document.getElementById('loading').style.display = 'none';
}

function setupSky() {
  skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(0x5b9be0) }, hor: { value: new THREE.Color(0xd3e4f1) }, bot: { value: new THREE.Color(0xb9c8c2) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 bot; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h>0.0 ? mix(hor, top, pow(h,0.55)) : mix(hor, bot, pow(-h,0.5)); gl_FragColor = vec4(c,1.0); }'
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), skyMat); sky.renderOrder = -10;
  scene.add(sky);
  const pm = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene(); envScene.add(new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), skyMat));
  scene.environment = pm.fromScene(envScene, 0.02).texture;
  Object.values(M).forEach((m) => { if (m && m.isMeshStandardMaterial) m.envMapIntensity = m === M.steel ? 1.0 : 0.22; });
  scene.fog = new THREE.Fog(0xd3e4f1, 120, 420);
}
function setupLights() {
  hemi = new THREE.HemisphereLight(0xdbe8ff, 0x8d8272, 0.35); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xfff1dc, 1.2);
  sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096);
  const c = sun.shadow.camera; c.left = -24; c.right = 24; c.top = 24; c.bottom = -24; c.near = 1; c.far = 220;
  sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.035;
  sun.target.position.set(1.5, 0, 4.5); scene.add(sun, sun.target);
  (typeof LIGHTS !== 'undefined' ? LIGHTS : []).forEach((l) => {
    const p = new THREE.PointLight(0xffe2bd, l.i || 5, l.d || 9, 2); p.position.set(l.x, l.y || 2.4, l.z); p.userData.base = l.i || 5; p.userData.lvl = l.lvl || 0; scene.add(p); roomLights.push(p);
  });
}
function setTime(t) {
  ST.time = t;
  const th = (t - 12) / 6 * Math.PI / 2, el = Math.sin(Math.PI * (t - 5.5) / 16) * 0.95 + 0.0;
  const elv = Math.max(el, -0.2), hx = Math.cos(th), hz = Math.sin(th), ce = Math.cos(Math.asin(Math.min(1, Math.abs(elv))));
  sun.position.set(sun.target.position.x + hx * ce * 90, sun.target.position.y + Math.max(0.05, elv) * 90, sun.target.position.z + hz * ce * 90);
  const day = THREE.MathUtils.clamp(el * 2.2, 0, 1), dusk = THREE.MathUtils.clamp(1 - Math.abs(el - 0.12) * 5, 0, 1) * (el < 0.4 ? 1 : 0);
  sun.intensity = 1.25 * day; sun.color.setRGB(1, 0.93 - 0.25 * dusk, 0.85 - 0.45 * dusk);
  hemi.intensity = 0.08 + 0.3 * day;
  const col = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k);
  skyMat.uniforms.top.value.copy(col(0x0b1030, 0x5b9be0, day)); skyMat.uniforms.hor.value.copy(col(col(0x1b2146, 0xd3e4f1, day), 0xf4a56a, dusk * .7)); skyMat.uniforms.bot.value.copy(col(0x10131f, 0xb9c8c2, day));
  scene.fog.color.copy(skyMat.uniforms.hor.value);
  const night = 1 - day; roomLights.forEach((p) => { p.intensity = p.userData.base * (0.12 + 1.2 * night); });
  renderer.toneMappingExposure = 0.8 + 0.15 * day;
  const lbl = document.getElementById('timeVal'); if (lbl) lbl.textContent = String(Math.floor(t)).padStart(2, '0') + ':' + String(Math.round((t % 1) * 60)).padStart(2, '0');
}

/* ---------- Ansichten ---------- */
function applyCut() {
  G.roof.visible = ST.cut === 0; G.dg.visible = ST.cut < 2; G.slab.visible = ST.cut < 2;
  G.labels.visible = ST.labels && ST.cut === 2; G.labelsDG.visible = ST.labels && ST.cut < 2;
  sun.shadow.needsUpdate = true;
  ['cut0', 'cut1', 'cut2'].forEach((id, i) => document.getElementById(id).classList.toggle('on', ST.cut === i));
  document.getElementById('lab').classList.toggle('on', ST.labels);
}
function setMode(m, silent) {
  if (ST.mode === 'tour' && m !== 'tour') leaveTour();
  ST.mode = m;
  if (document.pointerLockElement) document.exitPointerLock();
  if (m === 'top') { ST.cut = 2; ST.labels = true; } else if (!silent) { ST.cut = 0; ST.labels = false; }
  document.body.dataset.mode = m;
  ['walk', 'orbit', 'top', 'tour'].forEach((k) => document.getElementById('m_' + k).classList.toggle('on', m === k));
  if (m === 'tour') startTour();
  applyCut(); resize();
}
function teleport(x, z, yaw, dg) {
  player.x = x; player.z = z; player.yaw = yaw || 0; player.pitch = -0.02; player.inDG = !!dg; player.y = dg ? SLAB_T : (inPoly(x, z, GARAGE_PTS) ? GAR_FLOOR : (x > 0 && x < XW && z > 0 && z < ZD + 0.7 ? 0 : GROUND));
  setMode('walk');
}
function resize() {
  const w = window.innerWidth, h = window.innerHeight; renderer.setSize(w, h, false);
  camP.aspect = w / h; camP.updateProjectionMatrix();
  const a = w / h; camO.left = -topV.h * a / 2; camO.right = topV.h * a / 2; camO.top = topV.h / 2; camO.bottom = -topV.h / 2; camO.updateProjectionMatrix();
}

/* ---------- Eingabe ---------- */
function bindUI() {
  const $ = (id) => document.getElementById(id);
  $('m_walk').onclick = () => setMode('walk'); $('m_orbit').onclick = () => setMode('orbit'); $('m_top').onclick = () => setMode('top'); $('m_tour').onclick = () => setMode('tour');
  bindTourUI();
  $('cut0').onclick = () => { ST.cut = 0; applyCut(); }; $('cut1').onclick = () => { ST.cut = 1; applyCut(); }; $('cut2').onclick = () => { ST.cut = 2; applyCut(); };
  $('lab').onclick = () => { ST.labels = !ST.labels; applyCut(); };
  $('time').oninput = (e) => setTime(parseFloat(e.target.value));
  const tp = $('tp'); [['Eingang (außen)', 6.12, 15.5, 0, 0], ['Diele', 5.5, 8.6, Math.PI, 0], ['Wohnen / Essen', 5.0, 4.0, -Math.PI / 2 - 0.5, 0], ['Küche', 9.0, 5.6, -Math.PI / 2 + 0.2, 0], ['Spielen', 1.2, 4.0, -0.1, 0], ['Hauswirtschaftsraum', 1.6, 5.2, Math.PI / 2 + 0.3, 0], ['Gäste-WC', 3.3, 9.0, 0, 0], ['Garage', -3, 6.0, 0.1, 0], ['Obergeschoss – Flur', 6.0, 5.8, Math.PI / 2, 1]]
    .forEach(([n, x, z, y, dg]) => { const o = document.createElement('option'); o.textContent = n; o.value = [x, z, y, dg].join(','); tp.appendChild(o); });
  tp.onchange = () => { if (!tp.value) return; const [x, z, y, dg] = tp.value.split(',').map(Number); teleport(x, z, y, dg); tp.selectedIndex = 0; canvas.focus(); };
  $('help').onclick = () => $('helpbox').classList.toggle('show');
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
    keys[e.code] = true;
    if (ST.mode === 'tour' && tourKey(e)) return;
    if (e.code === 'Digit1') setMode('walk'); if (e.code === 'Digit2') setMode('orbit'); if (e.code === 'Digit3') setMode('top'); if (e.code === 'Digit4') setMode('tour');
    if (e.code === 'KeyR') { ST.cut = ST.cut === 0 ? 1 : 0; applyCut(); } if (e.code === 'KeyV') { ST.cut = (ST.cut + 1) % 3; applyCut(); } if (e.code === 'KeyL') { ST.labels = !ST.labels; applyCut(); }
    if (e.code === 'KeyH') $('helpbox').classList.toggle('show');
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('mousedown', (e) => {
    dragging = true; dragBtn = e.button; lastX = e.clientX; lastY = e.clientY;
    if (ST.mode === 'walk' && canvas.requestPointerLock && e.button === 0) { try { canvas.requestPointerLock(); } catch (_) { } }
  });
  window.addEventListener('mouseup', () => { dragging = false; });
  document.addEventListener('pointerlockchange', () => { lockHeld = document.pointerLockElement === canvas; document.body.classList.toggle('locked', lockHeld); });
  window.addEventListener('mousemove', (e) => {
    const dx = lockHeld ? e.movementX : (dragging ? e.clientX - lastX : 0), dy = lockHeld ? e.movementY : (dragging ? e.clientY - lastY : 0);
    lastX = e.clientX; lastY = e.clientY;
    if (!dx && !dy) return;
    if (ST.mode === 'walk') { player.yaw -= dx * 0.0024; player.pitch = THREE.MathUtils.clamp(player.pitch - dy * 0.0024, -1.45, 1.45); }
    else if (ST.mode === 'orbit') {
      if (dragBtn === 2 || e.shiftKey) {
        const s = orbit.r * 0.0016, rx = Math.cos(orbit.az), rz = -Math.sin(orbit.az), fx = -Math.sin(orbit.az), fz = -Math.cos(orbit.az);
        orbit.tx += (-dx * rx + dy * fx) * s; orbit.tz += (-dx * rz + dy * fz) * s;
      }
      else { orbit.az -= dx * 0.005; orbit.pol = THREE.MathUtils.clamp(orbit.pol - dy * 0.005, 0.12, 1.52); }
    } else if (ST.mode === 'top') {
      const s = topV.h / canvas.clientHeight; topV.cx -= dx * s; topV.cz -= dy * s;
    }
  });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (ST.mode === 'orbit') orbit.r = THREE.MathUtils.clamp(orbit.r * (1 + e.deltaY * 0.001), 6, 140);
    else if (ST.mode === 'top') { topV.h = THREE.MathUtils.clamp(topV.h * (1 + e.deltaY * 0.001), 4, 80); resize(); }
    else camP.fov = THREE.MathUtils.clamp(camP.fov + e.deltaY * 0.02, 40, 95), camP.updateProjectionMatrix();
  }, { passive: false });
  canvas.addEventListener('dblclick', () => { if (ST.mode === 'top') { topV.cx = 1.5; topV.cz = 4.9; topV.h = 25; resize(); } if (ST.mode === 'orbit') orbit = { az: 0.6, pol: 1.12, r: 28, tx: 0.5, ty: 2.0, tz: 5.2 }; });
}

/* ---------- Spieler ---------- */
function collide(px, pz, py) {
  for (let it = 0; it < 3; it++) {
    for (const c of colliders) {
      if (py >= c.y1 - 0.28 || py + 1.75 <= c.y0) continue;
      const dx = px - c.cx, dz = pz - c.cz, lx = dx * c.c - dz * c.s, lz = dx * c.s + dz * c.c;
      const qx = Math.max(-c.hx, Math.min(c.hx, lx)), qz = Math.max(-c.hz, Math.min(c.hz, lz));
      const ex = lx - qx, ez = lz - qz, d2 = ex * ex + ez * ez;
      if (d2 >= RADIUS * RADIUS) continue;
      let nx, nz, pen;
      if (d2 > 1e-9) { const d = Math.sqrt(d2); nx = ex / d; nz = ez / d; pen = RADIUS - d; }
      else { const a = c.hx - Math.abs(lx), b = c.hz - Math.abs(lz); if (a < b) { nx = Math.sign(lx) || 1; nz = 0; pen = a + RADIUS; } else { nx = 0; nz = Math.sign(lz) || 1; pen = b + RADIUS; } }
      px += (nx * c.c + nz * c.s) * pen; pz += (-nx * c.s + nz * c.c) * pen;
    }
  }
  return [px, pz];
}
function groundAt(x, z) {
  const sh = stairHeight(x, z); if (sh !== null) return sh;
  if (player.inDG && x > 0.2 && x < XW - 0.2 && z > 0.2 && z < BAY.z1 - 0.2) return SLAB_T;
  if (inPoly(x, z, GARAGE_PTS)) return GAR_FLOOR;
  if (x >= 0 && x <= XW && z >= 0 && z <= ZD) return 0;
  if (x >= BAY.x0 && x <= BAY.x1 && z > ZD && z <= BAY.z1) return 0;
  if (x >= 5.0 && x <= 7.3 && z > BAY.z1 && z < 11.5) return -0.06;
  return GROUND;
}
function update(dt) {
  if (ST.mode === 'walk') {
    const sp = (keys.ShiftLeft || keys.ShiftRight ? 4.4 : 1.9) * dt;
    const f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0), r = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
    if (keys.ArrowLeft) player.yaw += 1.6 * dt; if (keys.ArrowRight) player.yaw -= 1.6 * dt;
    if (f || r) {
      const n = Math.hypot(f, r) || 1, fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw), rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
      let nx = player.x + (fx * f + rx * r) / n * sp, nz = player.z + (fz * f + rz * r) / n * sp;
      [nx, nz] = collide(nx, nz, player.y);
      player.x = nx; player.z = nz;
    }
    const inStairs = stairHeight(player.x, player.z) !== null;
    const gy = groundAt(player.x, player.z);
    if (inStairs) player.inDG = gy > 2.2;
    player.y += (gy - player.y) * Math.min(1, dt * 14);
    camP.position.set(player.x, player.y + EYE, player.z);
    camP.rotation.set(player.pitch, player.yaw, 0);
    const lvl = player.inDG ? 1 : 0, rn = roomAt(player.x, player.z, lvl) || (player.z > 11 || player.x < -9.5 || player.x > 12.5 ? 'Außenbereich' : '');
    const hdg = ['Osten', 'Norden', 'Westen', 'Süden'][((Math.round(player.yaw / (Math.PI / 2)) % 4) + 4) % 4];
    document.getElementById('hud').textContent = (rn ? rn + '  ·  ' : '') + 'Blick nach ' + hdg;
  } else if (ST.mode === 'orbit') {
    orbit.ty = 2.0;
    camP.position.set(orbit.tx + orbit.r * Math.sin(orbit.pol) * Math.sin(orbit.az), orbit.ty + orbit.r * Math.cos(orbit.pol), orbit.tz + orbit.r * Math.sin(orbit.pol) * Math.cos(orbit.az));
    camP.lookAt(orbit.tx, orbit.ty, orbit.tz);
    document.getElementById('hud').textContent = 'Rundgang außen – Ziehen = drehen, Rechtsklick/Shift = verschieben, Mausrad = Zoom';
  } else if (ST.mode === 'tour') {
    updateTour(dt);
  } else {
    camO.position.set(topV.cx, 80, topV.cz); camO.up.set(0, 0, -1); camO.lookAt(topV.cx, 0, topV.cz);
    document.getElementById('hud').textContent = 'Draufsicht – oben = Osten, links = Norden · Ziehen = verschieben, Mausrad = Zoom, Doppelklick = zurücksetzen';
  }
  // Türen
  const lvlY = player.y;
  for (const d of doors) {
    const near = (ST.mode === 'walk' || ST.mode === 'tour') && Math.hypot(player.x - d.x, player.z - d.z) < d.r && Math.abs(lvlY - d.y) < 1.6;
    const tgt = near ? d.ang : 0; d.cur += (tgt - d.cur) * Math.min(1, dt * 5); d.piv.rotation.y = d.cur;
  }
}
function render() { renderer.render(scene, ST.mode === 'top' ? camO : camP); }

window.addEventListener('load', () => { setTimeout(() => { try { init(); } catch (e) { document.getElementById('loading').textContent = 'Fehler: ' + e.message; console.error(e); } }, 30); });

