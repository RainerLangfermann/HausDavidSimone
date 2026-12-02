'use strict';
/* ============ Kern: Zufall, Canvas-Texturen, Materialien ============ */
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd = mulberry32(20261110);
const rr = (a, b) => a + (b - a) * rnd();
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];

function mkCanvas(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; }
function mkTex(canvas, sizeM, srgb = true) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / sizeM, 1 / sizeM);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ---------- Antikes rotes Ziegelmauerwerk (Kachel = 2 m x 2 m) ---------- */
function brickCanvas(bump) {
  const S = 2048, bw = 256, bh = 64, j = 10;
  const pal = ['#8c3a2d', '#7d3327', '#933e2e', '#6f2c23', '#9a4833', '#7a3026', '#a24f38', '#652620', '#85352a', '#8f4331', '#76301f', '#99402e'];
  return mkCanvas(S, S, (g) => {
    g.fillStyle = bump ? '#161616' : '#aaa496'; g.fillRect(0, 0, S, S);
    if (!bump) { for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '90,84,74' : '230,224,212'},${rr(.05, .18)})`; g.fillRect(rnd() * S, rnd() * S, rr(2, 6), rr(2, 5)); } }
    for (let r = 0; r < S / bh; r++) {
      const off = (r % 2) * (bw / 2);
      for (let c = -1; c <= S / bw; c++) {
        const x0 = c * bw + off + j / 2, y0 = r * bh + j / 2, w = bw - j, h = bh - j;
        let col = pick(pal); const q = rnd();
        if (q < .08) col = '#46261f'; else if (q < .13) col = '#b57a58';
        const jit = () => rr(-2.2, 2.2);
        g.beginPath();
        g.moveTo(x0 + 4 + jit(), y0 + jit()); g.lineTo(x0 + w - 4 + jit(), y0 + jit());
        g.lineTo(x0 + w + jit(), y0 + 4 + jit()); g.lineTo(x0 + w + jit(), y0 + h - 4 + jit());
        g.lineTo(x0 + w - 4 + jit(), y0 + h + jit()); g.lineTo(x0 + 4 + jit(), y0 + h + jit());
        g.lineTo(x0 + jit(), y0 + h - 4 + jit()); g.lineTo(x0 + jit(), y0 + 4 + jit()); g.closePath();
        if (bump) { const v = Math.floor(rr(170, 235)); g.fillStyle = `rgb(${v},${v},${v})`; g.fill(); }
        else {
          g.fillStyle = col; g.fill();
          g.save(); g.clip();
          for (let n = 0; n < 70; n++) {
            g.fillStyle = rnd() < .5 ? `rgba(20,5,0,${rr(.05, .22)})` : `rgba(255,210,170,${rr(.04, .16)})`;
            g.fillRect(x0 + rnd() * w, y0 + rnd() * h, rr(1.5, 7), rr(1.5, 5));
          }
          const sh = g.createLinearGradient(0, y0, 0, y0 + h);
          sh.addColorStop(0, 'rgba(255,230,200,.10)'); sh.addColorStop(.5, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.18)');
          g.fillStyle = sh; g.fillRect(x0, y0, w, h); g.restore();
        }
      }
    }
  });
}

/* ---------- Schwarze Dachziegel (Kachel = 1 m) ---------- */
function roofCanvas() {
  const S = 1000, cols = 5, rows = 3, tw = S / cols, th = S / rows;
  return mkCanvas(S, S, (g) => {
    g.fillStyle = '#0c0d0f'; g.fillRect(0, 0, S, S);
    for (let r = -1; r <= rows; r++) {
      const off = (r % 2 + 2) % 2 ? tw / 2 : 0;
      for (let c = -1; c <= cols; c++) {
        const x = c * tw + off, y = r * th;
        const l = Math.floor(rr(14, 26)); g.fillStyle = `rgb(${l},${l + 1},${l + 4})`; g.fillRect(x, y, tw, th);
        const gr = g.createLinearGradient(x, 0, x + tw, 0);
        gr.addColorStop(0, 'rgba(0,0,0,.45)'); gr.addColorStop(.18, 'rgba(255,255,255,.10)'); gr.addColorStop(.45, 'rgba(255,255,255,.02)');
        gr.addColorStop(.75, 'rgba(0,0,0,.28)'); gr.addColorStop(1, 'rgba(0,0,0,.55)');
        g.fillStyle = gr; g.fillRect(x, y, tw, th);
        const gy = g.createLinearGradient(0, y, 0, y + th);
        gy.addColorStop(0, 'rgba(255,255,255,.07)'); gy.addColorStop(.12, 'rgba(0,0,0,0)'); gy.addColorStop(.82, 'rgba(0,0,0,0)'); gy.addColorStop(1, 'rgba(0,0,0,.65)');
        g.fillStyle = gy; g.fillRect(x, y, tw, th);
        g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(x, y, 3, th);
      }
    }
  });
}

/* ---------- Helles Holz-Imitat (Kachel 2,4 m) ---------- */
function woodFloorCanvas(bump) {
  const S = 2040, rows = 12, ph = S / rows, pl = S / 2;
  const pal = ['#dcc59f', '#d7bc92', '#e1caa8', '#d3b98c', '#dfc69d', '#d9c29a'];
  return mkCanvas(S, S, (g) => {
    g.fillStyle = bump ? '#202020' : '#a38b66'; g.fillRect(0, 0, S, S);
    for (let r = 0; r < rows; r++) {
      const off = Math.floor(rnd() * 8) * (pl / 4);
      for (let k = -1; k <= 2; k++) {
        const x = k * pl + off, y = r * ph;
        if (bump) { const v = Math.floor(rr(190, 240)); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x + 2, y + 2, pl - 4, ph - 4); continue; }
        g.fillStyle = pick(pal); g.fillRect(x + 2, y + 2, pl - 4, ph - 4);
        g.save(); g.beginPath(); g.rect(x + 2, y + 2, pl - 4, ph - 4); g.clip();
        for (let n = 0; n < 70; n++) {
          const yy = y + rnd() * ph, amp = rr(.5, 3);
          g.strokeStyle = `rgba(${rnd() < .8 ? '150,110,66' : '255,240,215'},${rr(.05, .17)})`; g.lineWidth = rr(.6, 2.2);
          g.beginPath(); g.moveTo(x, yy);
          for (let t = 0; t <= pl; t += 60) g.lineTo(x + t, yy + Math.sin(t * .01 + n) * amp);
          g.stroke();
        }
        if (rnd() < .35) { g.fillStyle = 'rgba(130,92,52,.28)'; g.beginPath(); g.ellipse(x + rr(100, pl - 100), y + rr(30, ph - 30), rr(10, 20), rr(5, 9), 0, 0, 7); g.fill(); }
        g.restore();
        g.strokeStyle = 'rgba(255,248,235,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 3, y + 3); g.lineTo(x + pl - 3, y + 3); g.stroke();
      }
    }
  });
}

/* ---------- Eichen-Furnier (Kachel 0,8 m) ---------- */
function oakCanvas(base) {
  const S = 512;
  return mkCanvas(S, S, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, S, S);
    for (let n = 0; n < 160; n++) {
      const y = rnd() * S, a = rr(1, 6);
      g.strokeStyle = `rgba(${rnd() < .85 ? '120,80,40' : '255,235,205'},${rr(.04, .15)})`; g.lineWidth = rr(.6, 2);
      g.beginPath(); g.moveTo(0, y);
      for (let x = 0; x <= S; x += 32) g.lineTo(x, y + Math.sin(x * .02 + n * 1.7) * a);
      g.stroke();
    }
  });
}

function noiseCanvas(base, dots, lo, hi, S = 512) {
  return mkCanvas(S, S, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, S, S);
    for (let i = 0; i < dots; i++) { const v = rnd() < .5 ? lo : hi; g.fillStyle = `rgba(${v},${v},${v},${rr(.03, .09)})`; g.fillRect(rnd() * S, rnd() * S, rr(1, 4), rr(1, 4)); }
  });
}

function paverCanvas() {
  const S = 512;
  return mkCanvas(S, S, (g) => {
    g.fillStyle = '#5b5956'; g.fillRect(0, 0, S, S);
    const ph = S / 10, pw = S / 5;
    for (let r = 0; r < 10; r++) {
      const off = (r % 2) * pw / 2;
      for (let c = -1; c <= 5; c++) {
        const v = Math.floor(rr(118, 150)); g.fillStyle = `rgb(${v},${v - 1},${v - 3})`;
        g.fillRect(c * pw + off + 2, r * ph + 2, pw - 4, ph - 4);
      }
    }
  });
}

function posterCanvas(seed) {
  const r = mulberry32(seed);
  const pal = ['#d9c3a5', '#c8553d', '#2f4858', '#e0b04c', '#7a9e9f', '#f2efe9', '#a3b18a', '#3a5a40', '#cdb4db', '#1d3557'];
  return mkCanvas(256, 340, (g) => {
    g.fillStyle = pal[Math.floor(r() * pal.length)]; g.fillRect(0, 0, 256, 340);
    for (let i = 0; i < 6; i++) {
      g.fillStyle = pal[Math.floor(r() * pal.length)]; g.globalAlpha = .9;
      const t = r();
      if (t < .4) { g.beginPath(); g.arc(r() * 256, r() * 340, 30 + r() * 80, 0, 7); g.fill(); }
      else if (t < .7) g.fillRect(r() * 200, r() * 280, 30 + r() * 120, 20 + r() * 150);
      else { g.beginPath(); g.arc(128, 340, 60 + r() * 120, Math.PI, 0); g.fill(); }
    }
    g.globalAlpha = 1;
  });
}

/* ---------- Materialbibliothek ---------- */
const M = {};
function initMaterials(maxAniso) {
  const std = (o) => new THREE.MeshStandardMaterial(o);
  M.brick = std({ map: mkTex(brickCanvas(false), 2), bumpMap: mkTex(brickCanvas(true), 2, false), bumpScale: 1.2, roughness: .95 });
  M.plaster = std({ map: mkTex(noiseCanvas('#f3f1ec', 5000, 60, 255), 2), roughness: .95 });
  M.ceiling = std({ map: mkTex(noiseCanvas('#f6f5f1', 3000, 90, 255), 2), roughness: 1 });
  M.wood = std({ map: mkTex(woodFloorCanvas(false), 2.4), bumpMap: mkTex(woodFloorCanvas(true), 2.4, false), bumpScale: .6, roughness: .55 });
  M.roof = std({ map: mkTex(roofCanvas(), 1), roughness: .42, metalness: .15 });
  M.roofSide = std({ color: 0x15171a, roughness: .7 });
  M.membrane = std({ color: 0x2a2c2f, roughness: .95 });
  M.zinc = std({ color: 0x6d7378, roughness: .45, metalness: .8 });
  M.concrete = std({ map: mkTex(noiseCanvas('#8f908d', 9000, 40, 220), 2), roughness: .95 });
  M.grass = std({ map: mkTex(noiseCanvas('#5d8a3a', 14000, 20, 200, 1024), 4), roughness: 1 });
  M.pavers = std({ map: mkTex(paverCanvas(), 1.2), roughness: .9 });
  M.asphalt = std({ map: mkTex(noiseCanvas('#3a3b3d', 9000, 20, 160), 3), roughness: 1 });
  M.stone = std({ map: mkTex(noiseCanvas('#b8b4aa', 6000, 60, 230), 1.5), roughness: .9 });
  M.white = std({ color: 0xf4f4f1, roughness: .55 });
  M.paint = std({ color: 0xf3f2ee, roughness: .7 });
  M.frame = std({ color: 0xf6f6f3, roughness: .45 });
  M.glass = new THREE.MeshPhysicalMaterial({ color: 0xcfe3ee, roughness: .04, metalness: 0, transparent: true, opacity: .24, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.2 });
  M.black = std({ color: 0x202224, roughness: .5, metalness: .5 });
  M.blackMat = std({ color: 0x1b1c1e, roughness: .85 });
  M.steel = std({ color: 0xc7cacd, roughness: .32, metalness: .9 });
  M.anthracite = std({ color: 0x45494d, roughness: .6, metalness: .3 });
  M.oak = std({ map: mkTex(oakCanvas('#d8b887'), .8), roughness: .6 });
  M.oakLight = std({ map: mkTex(oakCanvas('#e6cfa8'), .8), roughness: .6 });
  M.oakDark = std({ map: mkTex(oakCanvas('#8a5f3a'), .8), roughness: .6 });
  M.pine = std({ map: mkTex(oakCanvas('#e2bd7e'), .6), roughness: .7 });
  M.fabric = std({ color: 0xb7b1a5, roughness: 1 });
  M.fabricDark = std({ color: 0x9c968b, roughness: 1 });
  M.fabricGrey = std({ color: 0x7e8284, roughness: 1 });
  M.mustard = std({ color: 0xc99a3a, roughness: 1 });
  M.blue = std({ color: 0x6d8b9c, roughness: 1 });
  M.terracotta = std({ color: 0xc0714f, roughness: 1 });
  M.rug = std({ color: 0xe9e3d6, roughness: 1 });
  M.rugGrey = std({ color: 0xa7a8a3, roughness: 1 });
  M.ceramic = std({ color: 0xfbfbfb, roughness: .15 });
  M.tile = std({ color: 0xf1f2f2, roughness: .25 });
  M.leaf = std({ color: 0x4d7a3c, roughness: .8 });
  M.leaf2 = std({ color: 0x356a35, roughness: .8 });
  M.soil = std({ color: 0x3b2b20, roughness: 1 });
  M.pot = std({ color: 0xf0eee9, roughness: .6 });
  M.bulb = new THREE.MeshStandardMaterial({ color: 0xfff1d6, emissive: 0xffe2b0, emissiveIntensity: 1.6 });
  M.tv = std({ color: 0x0a0b0c, roughness: .15, metalness: .4 });
  M.hedge = std({ color: 0x3f6b32, roughness: 1 });
  M.trunk = std({ color: 0x5a4331, roughness: 1 });
  M.warm = std({ color: 0xcfa86a, roughness: .7 });
  M.toy = [0xd9534f, 0xf0ad4e, 0x5bc0de, 0x5cb85c, 0xf2e2a0, 0x8c7ae6].map((c) => std({ color: c, roughness: .6 }));
  M.books = [0xb5483a, 0xd6c3a0, 0x3d5a73, 0x6b8e7f, 0xe0b04c, 0x2c2c2c, 0xf0ede6, 0x8a6a4f, 0x9bb0c1].map((c) => std({ color: c, roughness: .8 }));
  M.art = [11, 23, 37, 41, 53, 67, 79, 83].map((s) => { const t = new THREE.CanvasTexture(posterCanvas(s)); t.colorSpace = THREE.SRGBColorSpace; return std({ map: t, roughness: .9 }); });
  Object.values(M).forEach((m) => { if (m && m.map) m.map.anisotropy = maxAniso; });
}
