// Materiais e equipamentos (formas simples, sem texturas externas).
import * as T from 'three';
import { V, Vec } from './kin';

const M = (color: number, roughness: number, metalness = 0) => new T.MeshStandardMaterial({ color, roughness, metalness });
export const SK = M(0xd9d3c9, .55), JM = M(0xc2baae, .6), EQ = M(0x34373c, .55, .2), PAD = M(0x232528, .8), CH = M(0xaab0b8, .3, .8), ACC = M(0x2a2d32, .75);

export const sh = <X extends T.Object3D>(m: X) => { m.castShadow = true; m.receiveShadow = true; return m; };
export const G = () => new T.Group();
export const ball = (r: number, m: T.Material = JM) => sh(new T.Mesh(new T.SphereGeometry(r, 18, 14), m));
export const box = (w: number, h: number, d: number, m: T.Material = EQ, x = 0, y = 0, z = 0) => { const b = sh(new T.Mesh(new T.BoxGeometry(w, h, d), m)); b.position.set(x, y, z); return b; };
export const cyl = (r: number, l: number, m: T.Material = EQ, ax?: 'x' | 'z') => {
  const c = sh(new T.Mesh(new T.CylinderGeometry(r, r, l, 24), m));
  if (ax === 'x') c.rotation.z = Math.PI / 2; if (ax === 'z') c.rotation.x = Math.PI / 2; return c;
};
/** placa inclinada (encosto, apoio) ao longo do tronco */
export function slab(center: Vec, pitchDeg: number, len: number, w = .34, t = .06, m: T.Material = PAD) {
  const b = box(w, len, t, m); b.position.copy(center); b.rotation.x = pitchDeg * Math.PI / 180; return b;
}
export function barbell(len = 2, pr = .225, plates = true) {
  const g = G(); g.add(cyl(.015, len, CH, 'x'));
  if (plates) for (const s of [1, -1]) {
    const p = cyl(pr, .07, ACC, 'x'); p.position.x = s * (len / 2 - .22); g.add(p);
    const p2 = cyl(pr * .8, .05, ACC, 'x'); p2.position.x = s * (len / 2 - .29); g.add(p2);
    const c = cyl(.03, .05, CH, 'x'); c.position.x = s * (len / 2 - .34); g.add(c);
  }
  return g;
}
export function dumbbell() {
  const g = G(); g.add(cyl(.016, .14, CH, 'x'));
  for (const s of [1, -1]) { const h = cyl(.055, .075, ACC, 'x'); h.position.x = s * .105; g.add(h); }
  return g;
}
export function kettlebell() {
  const k = G(); const bl = ball(.1, ACC); bl.position.y = -.13; k.add(bl);
  const hd = sh(new T.Mesh(new T.TorusGeometry(.055, .012, 8, 20), CH)); hd.position.y = -.03; k.add(hd); return k;
}
export function tower(add: (o: T.Object3D) => void, a: Vec, back = .12) {
  add(box(.14, a.y + .15, .14, EQ, a.x, (a.y + .15) / 2, a.z + back));
  const p = cyl(.05, .04, CH, 'x'); p.position.copy(a); add(p);
  add(box(.5, .03, .4, EQ, a.x, .015, a.z + back));
}
export function bench(add: (o: T.Object3D) => void, z0: number, z1: number, top = .44, x = 0, w = .3) {
  add(box(w, .07, z1 - z0, PAD, x, top - .035, (z0 + z1) / 2));
  for (const z of [z0 + .15, z1 - .15]) { add(box(.06, top - .07, .06, EQ, x, (top - .07) / 2, z)); add(box(.45, .03, .08, EQ, x, .015, z)); }
}
export function seat(add: (o: T.Object3D) => void, top = .45, z = .08, back?: { pitch: number; at: Vec }) {
  add(box(.36, .06, .42, PAD, 0, top - .03, z)); add(box(.06, top - .06, .06, EQ, 0, (top - .06) / 2, z));
  add(box(.5, .03, .5, EQ, 0, .015, z));
  if (back) { add(slab(back.at, back.pitch, .78)); add(box(.06, back.at.y, .06, EQ, 0, back.at.y / 2, back.at.z - .08)); }
}
export function pullupBar(add: (o: T.Object3D) => void, y = 2.15) {
  const b = cyl(.02, 1.3, CH, 'x'); b.position.set(0, y, 0); add(b);
  for (const s of [1, -1]) { add(box(.07, y + .05, .07, EQ, .65 * s, (y + .05) / 2, 0)); add(box(.08, .03, .6, EQ, .65 * s, .015, 0)); }
}
export function cableLine(add: (o: T.Object3D) => void, segs: number) {
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(segs * 6), 3));
  const l = new T.LineSegments(g, new T.LineBasicMaterial({ color: 0x8a8f96 })); l.frustumCulled = false; add(l);
  return (pts: Vec[]) => { const a = g.attributes.position.array as Float32Array; pts.forEach((q, i) => { a[i * 3] = q.x; a[i * 3 + 1] = q.y; a[i * 3 + 2] = q.z; }); g.attributes.position.needsUpdate = true; };
}
export function stripeTex(dash: boolean) {
  const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d')!;
  x.fillStyle = dash ? '#8d8a84' : '#1d1f22'; x.fillRect(0, 0, 64, 256); x.fillStyle = dash ? '#f2efe8' : '#34373c';
  if (dash) x.fillRect(28, 0, 8, 128); else for (let i = 0; i < 256; i += 32) x.fillRect(0, i, 64, 6);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}
export { V };
