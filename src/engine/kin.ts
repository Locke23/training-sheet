// Cinemática: medidas do boneco, vetores e helpers de pose (graus; +x = esquerda do boneco, +z = frente).
import * as T from 'three';

export const d2r = Math.PI / 180;
export const L1A = .29, L2A = .33, L1L = .44, L2L = .43, SHW = .18, HW = .09, ANK = .075;
export const FOOT: Record<string, number> = { heel: -.055, mid: .05, ball: .135, toe: .195 };

export type Vec = T.Vector3;
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const sm = (t: number) => t * t * (3 - 2 * t);
export const lv = (a: Vec, b: Vec, t: number) => a.clone().lerp(b, t);
export const mid = (a: Vec, b: Vec) => a.clone().add(b).multiplyScalar(.5);
export const sinD = (d: number) => Math.sin(d * d2r), cosD = (d: number) => Math.cos(d * d2r);
/** gira v em torno de x; ângulo positivo inclina pra frente */
export const rxv = (v: Vec, deg: number) => { const c = cosD(deg), s = sinD(deg); return V(v.x, v.y * c - v.z * s, v.y * s + v.z * c); };
/** direção a partir de "pra baixo"; positivo gira pra frente */
export const dirA = (deg: number, x = 0) => V(x, -cosD(deg), sinD(deg));
export const keys = (u: number, ks: [number, number][]) => {
  if (u <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (u <= ks[i][0]) { const [a, va] = ks[i - 1], [b, vb] = ks[i]; return lerp(va, vb, sm((u - a) / (b - a))); }
  return ks[ks.length - 1][1];
};
export const up = (th: number) => rxv(V(0, 1, 0), th), front = (th: number) => rxv(V(0, 0, 1), th), down = (th: number) => rxv(V(0, -1, 0), th);

/** ombros a partir do quadril: top = linha dos ombros, L/R = articulações */
export function torso(root: Vec, pp: number, th: number, sc: number[] = [0, 0]) {
  const top = root.clone().add(rxv(V(0, .06, 0), pp)).add(rxv(V(0, .44, 0), th));
  return { top, L: top.clone().add(rxv(V(SHW, sc[0], sc[1]), th)), R: top.clone().add(rxv(V(-SHW, sc[0], sc[1]), th)) };
}
export const fromTop = (top: Vec, pp: number, th: number) => top.clone().sub(rxv(V(0, .44, 0), th)).sub(rxv(V(0, .06, 0), pp));
/** z da articulação do ombro em relação ao quadril */
export const shoulderZ = (pp: number, th: number) => rxv(V(0, .06, 0), pp).z + rxv(V(0, .44, 0), th).z;

const qy = new T.Quaternion(), qx = new T.Quaternion(), AX = V(1, 0, 0), AY = V(0, 1, 0);
export function footQ(yaw: number, pitch: number) { qy.setFromAxisAngle(AY, yaw * d2r); qx.setFromAxisAngle(AX, pitch * d2r); return qy.clone().multiply(qx); }

export interface LegSpec { a: Vec; yaw: number; pitch: number; pole: Vec }
export interface ArmSpec { h: Vec; pole: Vec }
/** pé apoiado: ponto de contato da sola (at) em x,y,z */
export function plant(x: number, y: number, z: number, o: { yaw?: number; pitch?: number; at?: string; pole?: Vec } = {}): LegSpec {
  const s = Math.sign(x) || 1, yaw = (o.yaw || 0) * s, pitch = o.pitch || 0, q = footQ(yaw, pitch);
  const off = V(0, -ANK, FOOT[o.at || 'mid']).applyQuaternion(q);
  return { a: V(x, y, z).sub(off), yaw, pitch, pole: o.pole || V(sinD(yaw), .1, cosD(yaw)) };
}
/** perna livre: coxa e canela em ângulos do mundo */
export function legFK(root: Vec, side: number, thighW: number, knee: number, o: { abd?: number; pl?: number } = {}): LegSpec {
  const hip = root.clone().add(V(HW * side, 0, 0));
  const kn = hip.clone().addScaledVector(dirA(thighW, sinD(o.abd || 0) * side).normalize(), L1L);
  const sw = thighW - knee, a = kn.clone().addScaledVector(dirA(sw, sinD(o.abd || 0) * side * .3).normalize(), L2L);
  return { a, yaw: 0, pitch: -sw + (o.pl || 0), pole: dirA(thighW + 90) };
}
export const both = <X>(f: (k: 'L' | 'R', s: number) => X) => ({ L: f('L', 1), R: f('R', -1) });
export const stand = (x = .12, yaw = 8, z = 0) => ({ L: plant(x, 0, z, { yaw }), R: plant(-x, 0, z, { yaw }) });
export const seatLegs = (z = .5, x = .2) => ({ L: plant(x, 0, z, { yaw: 6, pole: V(0, .6, 1) }), R: plant(-x, 0, z, { yaw: 6, pole: V(0, .6, 1) }) });
export const hang = (S: any, k: 'L' | 'R', s: number, dz = 0, dx = .04): ArmSpec => ({ h: S[k].clone().add(V(dx * s, -.6, dz)), pole: V(.2 * s, 0, -1) });
export const bump = (u: number, c: number, w: number) => Math.exp(-(((u - c) / w) ** 2));
