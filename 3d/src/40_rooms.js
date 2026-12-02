'use strict';
/* ============ Räume, Beschriftungen ============ */
const ROOMS = [
  { n: 'WC', lvl: 0, r: [[1.96, 4.16, 8.28, 9.5]], lab: [3.05, 8.9], a: '3,95 m²' },
  { n: 'Dusche', lvl: 0, r: [[2.88, 4.16, 7.13, 8.28]], lab: null },
  { n: 'Hauswirtschaftsraum', lvl: 0, r: [[0.49, 2.88, 4.6, 8.28], [0.49, 1.96, 8.28, 9.5]], lab: [1.6, 6.9], a: '10,33 m²', t: 'HWR' },
  { n: 'Spielen', lvl: 0, r: [[0.49, 4.1, 0.49, 4.5]], lab: [2.3, 2.5], a: '14,58 m²' },
  { n: 'Wohnen / Essen', lvl: 0, r: [[4.27, 11.75, 0.49, 5.1]], lab: [8.0, 2.4], a: '32,00 m²' },
  { n: 'Küche', lvl: 0, r: [[8.17, 11.75, 4.6, 9.5]], lab: [10.0, 8.2], a: '17,46 m²' },
  { n: 'Abstellraum', lvl: 0, r: [[6.9, 8.09, 5.15, 6.5]], lab: null },
  { n: 'Diele', lvl: 0, r: [[2.88, 8.2, 4.5, 10.8], [0, 12.24, 9.5, 10.8]], lab: [5.2, 6.2], a: '17,74 m²' },
  { n: 'Heizung (HZG)', lvl: 0, r: [[-9, -4.06, -0.7, 1.96]], lab: [-5.9, 0.9], a: '5,18 m²', t: 'HZG' },
  { n: 'Abstellraum (Garage)', lvl: 0, r: [[-4.06, 0.4, -0.7, 1.96]], lab: [-2.1, 0.9], a: '8,53 m²', t: 'Abstellraum' },
  { n: 'Doppelgarage', lvl: 0, r: [[-9.2, 0.3, 1.96, 8.1]], lab: [-4.5, 4.6], a: '42,51 m²' },
  { n: 'Bad', lvl: 1, r: [[4.15, 8.0, 0.1, 4.55]], lab: [6.1, 2.8], a: '13,64 m²' },
  { n: 'Kind 1', lvl: 1, r: [[0.49, 4.07, 0.49, 4.55]], lab: [2.2, 2.5], a: '13,01 m²' },
  { n: 'Eltern', lvl: 1, r: [[8.08, 11.75, 0.49, 4.55]], lab: [9.9, 2.5], a: '12,80 m²' },
  { n: 'Kind 2', lvl: 1, r: [[0.49, 2.85, 4.55, 7.3], [0.49, 4.15, 7.3, 9.5]], lab: [1.7, 6.0], a: '13,65 m²' },
  { n: 'Ankleide', lvl: 1, r: [[9.18, 11.75, 4.55, 7.3], [8.09, 11.75, 7.3, 9.5]], lab: [10.4, 6.6], a: '15,44 m²' },
  { n: 'Flur', lvl: 1, r: [[2.85, 9.18, 4.55, 7.3], [4.15, 8.09, 7.3, 10.7]], lab: [5.6, 6.0], a: '18,39 m²' }
];
function roomAt(x, z, lvl) {
  for (const rm of ROOMS) if (rm.lvl === lvl) for (const q of rm.r) if (x >= q[0] && x <= q[1] && z >= q[2] && z <= q[3]) return rm.n;
  return null;
}
function labelTexture(title, sub) {
  const c = mkCanvas(512, 256, (g) => {
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '600 64px "Segoe UI", Arial, sans-serif'; g.lineWidth = 12; g.strokeStyle = 'rgba(255,255,255,.92)'; g.fillStyle = '#1c2b36';
    g.strokeText(title, 256, 100); g.fillText(title, 256, 100);
    if (sub) { g.font = '400 46px "Segoe UI", Arial, sans-serif'; g.strokeText(sub, 256, 178); g.fillText(sub, 256, 178); }
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function buildLabels() {
  ROOMS.forEach((rm) => {
    if (!rm.lab) return;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), new THREE.MeshBasicMaterial({ map: labelTexture(rm.t || rm.n, rm.a), transparent: true, depthTest: false, depthWrite: false, fog: false }));
    m.geometry.rotateX(-Math.PI / 2); m.position.set(rm.lab[0], rm.lvl ? 5.7 : 2.75, rm.lab[1]); m.renderOrder = 20;
    (rm.lvl ? G.labelsDG : G.labels).add(m);
  });
}
