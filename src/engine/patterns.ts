// Padrões de movimento: cada exercício = padrão + parâmetros (src/data/exercises.json).
// at(u) devolve a pose em u ∈ [0,1] (0 = posição inicial A, 1 = posição B).
import * as T from 'three';
import { V, Vec, lerp, clamp, sm, lv, mid, rxv, dirA, keys, torso, fromTop, shoulderZ, plant, legFK, both, stand, seatLegs, hang, bump, sinD, cosD, front, down, up, d2r, LegSpec, ArmSpec, L2A } from './kin';
import { box, cyl, slab, bench, seat, tower, pullupBar, EQ, PAD, CH } from './props';

export interface Hands { L: ArmSpec; R: ArmSpec; bar?: Vec }
export interface Spec { root: Vec; pp: number; th: number; th2?: number; head?: number; scap?: number[]; scapR?: number[]; hands: (S: any) => Hands; legs: { L: LegSpec; R: LegSpec }; top?: Vec; al?: number; [k: string]: any }
export type Add = (o: T.Object3D) => void;
export interface Ctx { root: Vec; top: Vec; anchor?: Vec; wp: (k: 'L' | 'R', j: string) => Vec; sp: Spec }
export interface Motion {
  cam: { t: number[]; d: number; az: number; el: number };
  at(u: number): Spec;
  ef(u: number, sp: Spec): number; con: 1 | -1; efR?: (u: number) => number;
  track?: string | null;               // ponto cuja trajetória vira a linha tracejada
  bar?: 'bar' | 'ez' | 'floor' | 'short';  // barra nas mãos (posição = Hands.bar)
  db?: { axis: 'x' | 'z' | 'y' | 'fa'; side?: 'L' | 'R' | 'both' | 'mid' };
  kb?: boolean; anchor?: Vec; handle?: 'rope' | 'bar' | 'v' | 'line';
  setup?(add: Add, c: Ctx): void;
  dyn?(add: Add, c: Ctx): ((sp: Spec, H: Hands, wp: Ctx['wp']) => void) | void;
}
const cam = (t: number[], d: number, az: number, el: number) => ({ t, d, az, el });
const sc2 = (a: number[], b: number[], u: number) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

/* ---------- empurrar ---------- */
function bench_(p: any): Motion {
  const inc = p.angle || 0, flat = !inc, th = flat ? -90 : -88 + inc, pp = th + 6, db = p.tool === 'db';
  const root = flat ? V(0, .56, .12) : V(0, .56, .04), fr = front(th), dn = down(th);
  return {
    cam: flat ? cam([0, .7, -.25], 3.3, 52, 30) : cam([0, .9, -.15], 3.2, 60, 18), track: db ? 'L' : 'bar', bar: db ? undefined : 'bar', db: db ? { axis: 'x' } : undefined,
    ef: u => .3 + .7 * u ** 1.4, con: -1,
    at: u => ({ root, pp, th, th2: flat ? -6 : 0, head: flat ? 6 : 8, scap: [-.01, -.035],
      hands: S => {
        const pole = (s: number) => V(.6 * s, 0, 0).addScaledVector(dn, .65).addScaledVector(fr, -.55);
        if (db) return both((k, s) => {
          const top = V(.11 * s, S[k].y + .56, S[k].z + .03), bot = S[k].clone().add(V(.14 * s, 0, 0)).addScaledVector(fr, flat ? .06 : .05).addScaledVector(dn, flat ? .11 : .15);
          return { h: lv(top, bot, u), pole: pole(s) };
        });
        const top = V(0, S.m.y + .555, S.m.z + .025), bot = S.m.clone().addScaledVector(fr, .135).addScaledVector(dn, flat ? .11 : .06), b = lv(top, bot, u);
        return { bar: b, ...both((k, s) => ({ h: b.clone().setX(.41 * s), pole: pole(s) })) };
      },
      legs: flat ? { L: plant(.27, 0, .66, { yaw: 12, pole: V(.25, 1, .2) }), R: plant(-.27, 0, .66, { yaw: 12, pole: V(-.25, 1, .2) }) } : seatLegs(.52) }),
    setup(add, c) {
      if (flat) { bench(add, -.98, .32, .44); if (!db) for (const s of [1, -1]) { add(box(.06, 1.15, .06, EQ, .56 * s, .575, -.5)); add(box(.08, .03, .12, CH, .56 * s, 1.05, -.46)); } }
      else { add(box(.34, .06, .42, PAD, 0, .45, .08)); add(box(.06, .42, .06, EQ, 0, .21, .08));
        const b = c.root.clone().addScaledVector(up(th), .42).addScaledVector(fr, -.155); add(slab(b, th, .9)); add(box(.06, b.y, .06, EQ, 0, b.y / 2, b.z - .1)); add(box(.5, .03, .6, EQ, 0, .015, -.15)); }
    }
  };
}
function fly(): Motion {
  const m = bench_({ tool: 'db', angle: 0 }), at0 = m.at(0);
  return { ...m, db: { axis: 'z' }, track: 'L', ef: u => .25 + .75 * u ** 1.2,
    at: u => ({ ...at0, hands: S => both((k, s) => { const a = lerp(4, 78, u); return { h: V(S[k].x + s * .57 * sinD(a), S[k].y + .57 * cosD(a), S[k].z + .03), pole: lv(V(s, -.2, .1), V(.2 * s, -1, .2), u) }; }) }) };
}
function chestMachine(): Motion {
  const root = V(0, .55, 0), th = -10;
  return { cam: cam([0, 1, .2], 3.3, 62, 16), track: 'L', ef: u => .3 + .7 * u ** 1.3, con: -1,
    at: u => ({ root, pp: -6, th, head: 0, scap: sc2([0, .03], [0, -.04], u),
      hands: S => both((k, s) => ({ h: lv(V(.2 * s, S[k].y - .04, S[k].z + .55), V(.26 * s, S[k].y - .04, S[k].z + .07), u), pole: V(.9 * s, -.5, -.3) })), legs: seatLegs(.48) }),
    setup(add, c) { seat(add, .45, .08, { pitch: th, at: c.root.clone().addScaledVector(up(th), .38).addScaledVector(front(th), -.15) });
      for (const s of [1, -1]) { add(box(.07, 1.45, .07, EQ, .48 * s, .725, -.4)); } add(box(1.03, .07, .07, EQ, 0, 1.45, -.4)); },
    dyn(add) { const g = [cyl(.018, .16, CH), cyl(.018, .16, CH)], lv_ = [box(.05, .05, .05, EQ), box(.05, .05, .05, EQ)]; g.forEach(add); lv_.forEach(add);
      return (_sp, _H, wp) => (['L', 'R'] as const).forEach((k, i) => { const h = wp(k, 'H'); g[i].position.copy(h); const piv = V(.48 * (i ? -1 : 1), 1.3, -.4);
        const d = h.clone().sub(piv); lv_[i].position.copy(mid(h, piv)); lv_[i].scale.set(1, 1, d.length() / .05); lv_[i].lookAt(h); }); } };
}
function pushup(): Motion {
  return { cam: cam([0, .35, 0], 3.1, 72, 18), track: 'top', ef: u => .3 + .7 * u ** 1.3, con: -1,
    at: u => { const hS = lerp(.6, .17, u), T0 = V(0, hS, lerp(.34, .39, u)), phi = Math.asin(clamp((hS - .095) / 1.37, -1, 1)) / d2r, th = 90 - phi, root = fromTop(T0, th, th);
      return { root, pp: th, th, head: -10, top: T0, hands: S => both((k, s) => ({ h: V(.27 * s, .045, .34), pole: V(.6 * s, .4, -1) })),
        legs: { L: legFK(root, 1, -th, 0, { abd: 2 }), R: legFK(root, -1, -th, 0, { abd: 2 }) } }; },
    setup(add) { add(box(.8, .012, 1.9, PAD, 0, .006, -.3)); } };
}
function dips(): Motion {
  return { cam: cam([0, 1.05, 0], 3.8, 72, 10), track: 'top', ef: u => .3 + .7 * u ** 1.3, con: -1,
    at: u => { const th = lerp(10, 26, u), top = lv(V(0, 1.13 + .605, -.03), V(0, 1.13 + .34, .11), u), root = fromTop(top, th, th);
      return { root, pp: th, th, head: 0, top, scap: sc2([-.02, 0], [.03, .02], u), hands: () => both((k, s) => ({ h: V(.265 * s, 1.13, .02), pole: V(.25 * s, 0, -1) })),
        legs: { L: legFK(root, 1, 18, 85, { pl: 10 }), R: legFK(root, -1, 18, 85, { pl: 10 }) } }; },
    setup(add) { for (const s of [1, -1]) { add(box(.05, .05, .95, CH, .265 * s, 1.085, 0)); add(box(.06, 1.08, .06, EQ, .265 * s, .54, .44)); add(box(.06, 1.08, .06, EQ, .265 * s, .54, -.44)); } } };
}
function ohp(p: any): Motion {
  if (p.tool === 'bar') return { cam: cam([0, 1.15, 0], 3.4, 40, 10), track: 'bar', bar: 'bar', ef: u => .35 + .65 * bump(u, .2, .35), con: 1,
    at: u => ({ root: V(0, .925, -.01), pp: 2, th: 3, head: lerp(-6, 0, u), scap: [lerp(0, .03, u), 0],
      hands: S => { const b = V(0, lerp(S.m.y + .05, S.m.y + .58, u), S.m.z + lerp(.11, 0, u) + .05 * Math.sin(Math.PI * u)); return { bar: b, ...both((k, s) => ({ h: b.clone().setX(.27 * s), pole: V(.5 * s, -1, .45) })) }; },
      legs: stand(.15, 10) }) };
  const mach = p.tool === 'machine';
  return { cam: cam([0, 1.1, 0], 3.2, 32, 12), track: 'L', db: mach ? undefined : { axis: 'x' }, ef: u => .35 + .65 * bump(u, .2, .35), con: 1,
    at: u => ({ root: V(0, .55, 0), pp: -4, th: -6, head: 0, scap: [lerp(0, .03, u), 0],
      hands: S => both((k, s) => ({ h: lv(V(.31 * s, S[k].y + .07, S[k].z + .06), V(.13 * s, S[k].y + .565, S[k].z + .03), u), pole: V(s, -1, .3) })), legs: seatLegs(.5) }),
    setup(add) { add(box(.36, .06, .42, PAD, 0, .44, .08)); add(box(.06, .42, .06, EQ, 0, .21, .08)); add(slab(V(0, .86, -.16), -6, .72)); add(box(.06, .86, .06, EQ, 0, .43, -.24)); add(box(.5, .03, .5, EQ, 0, .015, -.05));
      if (mach) { for (const s of [1, -1]) add(box(.07, 1.9, .07, EQ, .55 * s, .95, -.2)); add(box(1.17, .07, .07, EQ, 0, 1.9, -.2)); } },
    dyn: mach ? (add => { const g = [cyl(.02, .17, CH, 'x'), cyl(.02, .17, CH, 'x')], l = [box(.05, .05, .05, EQ), box(.05, .05, .05, EQ)]; g.forEach(add); l.forEach(add);
      return (_sp, _H, wp) => (['L', 'R'] as const).forEach((k, i) => { const h = wp(k, 'H'); g[i].position.copy(h); const piv = V(.55 * (i ? -1 : 1), 1.2, -.2), d = h.clone().sub(piv);
        l[i].position.copy(mid(h, piv)); l[i].scale.set(1, 1, d.length() / .05); l[i].lookAt(h); }); }) : undefined };
}
/* ---------- ombro isolado ---------- */
function raise(p: any): Motion {
  if (p.dir === 'rear') return { cam: cam([0, .95, 0], 3.2, 160, 34), track: 'L', db: { axis: 'z' }, ef: u => .2 + .8 * sinD(lerp(6, 78, u)), con: 1,
    at: u => { const th = 66, pp = 62, root = V(0, .87, .03 - shoulderZ(pp, th)), A = lerp(6, 78, u);
      return { root, pp, th, head: -th * .4, scap: [0, lerp(.03, -.04, u)], hands: S => both((k, s) => ({ h: S[k].clone().addScaledVector(V(s * sinD(A), -cosD(A), 0), .6), pole: V(.1 * s, 1, -.3) })), legs: stand(.13, 8) }; } };
  if (p.dir === 'front') return { cam: cam([0, 1.1, 0], 3.2, 70, 10), track: 'L', db: { axis: 'x' }, ef: u => .2 + .8 * sinD(lerp(8, 90, u)), con: 1,
    at: u => { const A = lerp(8, 90, u); return { root: V(0, .925, -.02), pp: 4, th: 3, hands: S => both((k, s) => ({ h: S[k].clone().addScaledVector(V(-.06 * s, -cosD(A), sinD(A)).normalize(), .61), pole: V(s, -.3, 0) })), legs: stand(.12) }; } };
  return { cam: cam([0, 1.1, 0], 3.2, 18, 10), track: 'L', db: { axis: 'z' }, ef: u => .2 + .8 * sinD(lerp(12, 86, u)), con: 1,
    at: u => { const A = lerp(12, 86, u), c = cosD(25), sn = sinD(25);
      return { root: V(0, .925, -.02), pp: 8, th: 9, scap: [lerp(0, .015, u), 0], hands: S => both((k, s) => ({ h: S[k].clone().addScaledVector(V(s * sinD(A) * c, -cosD(A), sinD(A) * sn), .61), pole: lv(V(.4 * s, .1, -1), V(.15 * s, 1, -.25), u) })), legs: stand(.12) }; } };
}
function facepull(): Motion {
  const anchor = V(0, 1.58, 1);
  return { cam: cam([0, 1.3, .3], 3.3, 145, 16), track: 'L', anchor, handle: 'rope', ef: u => .3 + .7 * u, con: 1,
    at: u => ({ root: V(0, .93, -.02), pp: -3, th: -4, scap: sc2([0, .03], [.01, -.05], u),
      hands: S => both((k, s) => ({ h: lv(V(.07 * s, S[k].y + .02, S[k].z + .52), V(.21 * s, S[k].y + .17, S[k].z + .02), u), pole: lv(V(.6 * s, -.6, -.4), V(s, -.15, -.4), u) })),
      legs: { L: plant(.15, 0, .06, { yaw: 8 }), R: plant(-.15, 0, -.06, { yaw: 8 }) } }),
    setup(add) { tower(add, anchor); } };
}
/* ---------- puxar ---------- */
function pulldown(p: any): Motion {
  const close = p.grip === 'close', anchor = V(0, 2.45, .12);
  return { cam: cam([0, 1.25, 0], 3.5, 150, 14), track: 'bar', anchor, handle: close ? 'v' : 'bar', ef: u => .35 + .65 * u, con: 1,
    at: u => ({ root: V(0, .55, 0), pp: lerp(-4, -14, u), th: lerp(-8, -22, u), head: lerp(10, 4, u), scap: sc2([.045, .03], [-.03, -.04], u),
      hands: S => { const top = V(0, S.m.y + (close ? .58 : .53), S.m.z + (close ? .08 : .05)), bot = close ? V(0, S.m.y - .06, S.m.z + .18) : V(0, S.m.y + .03, S.m.z + .15), b = lv(top, bot, u);
        return { bar: b, ...both((k, s) => ({ h: b.clone().setX((close ? .065 : .41) * s), pole: close ? V(.35 * s, -1, -.5) : V(s, -1, -.35) })) }; },
      legs: seatLegs(.46, .16) }),
    setup(add) { add(box(.36, .06, .42, PAD, 0, .44, .06)); add(box(.06, .42, .06, EQ, 0, .21, .06)); add(box(.38, .08, .1, PAD, 0, .75, .3));
      add(box(.14, anchor.y + .1, .14, EQ, 0, (anchor.y + .1) / 2, .78)); add(box(.1, .08, .72, EQ, 0, anchor.y + .06, .42)); add(box(.6, .03, .6, EQ, 0, .015, .78));
      const pl = cyl(.05, .04, CH, 'x'); pl.position.copy(anchor); add(pl); } };
}
function pullup(): Motion {
  return { cam: cam([0, 1.5, 0], 3.8, 150, 10), track: 'top', ef: u => .5 + .5 * u, con: 1,
    at: u => { const th = lerp(-4, -14, u), top = V(0, lerp(2.15 - .58, 2.15 - .1, u), lerp(-.02, -.05, u)), root = fromTop(top, th, th);
      return { root, pp: th, th, head: lerp(0, 12, u), top, scap: sc2([.05, .02], [-.03, -.03], u), hands: () => both((k, s) => ({ h: V(.4 * s, 2.15, 0), pole: V(s, -1, -.4) })),
        legs: { L: legFK(root, 1, lerp(5, 15, u), lerp(40, 60, u), { pl: 20 }), R: legFK(root, -1, lerp(5, 15, u), lerp(40, 60, u), { pl: 20 }) } }; },
    setup(add) { pullupBar(add); } };
}
function row(p: any): Motion {
  if (p.style === 'one') return { cam: cam([0, .8, .1], 3.1, -120, 30), track: 'R', db: { axis: 'z', side: 'R' }, ef: () => .25, efR: u => .3 + .7 * u, con: 1,
    at: u => { const root = V(.02, .9, 0), pp = 78, th = 82;
      return { root, pp, th, head: -30, scapR: sc2([0, .04], [.01, -.05], u),
        hands: S => ({ L: { h: V(S.L.x + .01, .455, S.L.z + .03), pole: V(.3, 0, -1) }, R: { h: lv(S.R.clone().add(V(-.02, -.6, .03)), S.R.clone().add(V(-.04, -.17, -.27)), u), pole: lv(V(-.3, 0, -1), V(-.45, .6, -1), u) } }),
        legs: { L: legFK(root, 1, -3, 90, { abd: 4, pl: 20 }), R: plant(-.25, 0, .1, { yaw: 12 }) } }; },
    setup(add, c) { const kn = c.wp('L', 'K'), hd = c.wp('L', 'H'), top = Math.min(kn.y - .055, hd.y - .045);
      bench(add, Math.min(kn.z, hd.z) - .52, Math.max(kn.z, hd.z) + .16, top, (kn.x + hd.x) / 2); } };
  if (p.style === 'bent') return { cam: cam([0, .9, 0], 3.2, 112, 14), track: 'bar', bar: 'bar', ef: u => .3 + .7 * u, con: 1,
    at: u => { const th = 48, root = V(0, .87, .04 - shoulderZ(th, th));
      return { root, pp: th, th, head: -th * .45, scap: sc2([0, .04], [.01, -.05], u),
        hands: S => { const H = both((k, s) => ({ h: lv(V(.25 * s, S[k].y - .6, S[k].z), V(.25 * s, S[k].y - .27, S[k].z - .1), u), pole: V(.3 * s, .3, -1) })) as Hands; H.bar = mid(H.L.h, H.R.h); return H; },
        legs: stand(.13, 8) }; } };
  if (p.style === 'cable') { const anchor = V(0, .42, 1.05);
    return { cam: cam([0, .7, .3], 3.4, 75, 18), track: 'bar', anchor, handle: 'v', ef: u => .3 + .7 * u, con: 1,
      at: u => { const th = lerp(14, -6, u);
        return { root: V(0, .47, 0), pp: th - 4, th, head: -th * .3, scap: sc2([0, .05], [0, -.05], u),
          hands: S => { const H = both((k, s) => ({ h: lv(V(.07 * s, S[k].y - .04, S[k].z + .52), V(.09 * s, S[k].y - .24, S[k].z + .08), u), pole: V(.3 * s, -.2, -1) })) as Hands; H.bar = mid(H.L.h, H.R.h); return H; },
          legs: { L: plant(.13, .12, .68, { pitch: -38, pole: V(0, .8, 1) }), R: plant(-.13, .12, .68, { pitch: -38, pole: V(0, .8, 1) }) } }; },
      setup(add) { add(box(.32, .06, 1.25, PAD, 0, .41, -.12)); add(box(.5, .38, .1, EQ, 0, .19, -.5)); add(box(.5, .38, .1, EQ, 0, .19, .4));
        add(slab(V(0, .17, .76), 52, .3, .5, .04, EQ)); add(box(.18, .9, .18, EQ, 0, .45, 1.2)); add(box(.6, .03, 2.3, EQ, 0, .015, .3)); const pl = cyl(.05, .04, CH, 'x'); pl.position.copy(anchor); add(pl); } }; }
  return { cam: cam([0, .9, .15], 3.1, 125, 28), track: 'R', db: { axis: 'z' }, ef: u => .3 + .7 * u, con: 1,
    at: u => ({ root: V(0, .86, -.1), pp: 38, th: 46, head: -8, scap: sc2([-.01, .045], [.01, -.045], u),
      hands: S => both((k, s) => ({ h: lv(S[k].clone().add(V(.02 * s, -.6, .03)), S[k].clone().add(V(.07 * s, -.2, -.24)), u), pole: lv(V(.3 * s, 0, -1), V(.45 * s, .5, -1), u) })),
      legs: stand(.14, 6, -.13) }),
    setup(add, c) { const th = 46, p0 = c.top.clone().addScaledVector(up(th), -.2).addScaledVector(front(th), .155);
      add(slab(p0, th, .72, .34, .07)); add(box(.06, p0.y, .06, EQ, 0, p0.y / 2, p0.z + .08)); add(box(.5, .03, .55, EQ, 0, .015, p0.z + .1)); } };
}
/* ---------- braços ---------- */
function curl(p: any): Motion {
  const ez = p.tool === 'ez';
  return { cam: cam([0, 1.05, 0], 3, 62, 10), track: ez ? 'bar' : 'L', bar: ez ? 'ez' : undefined, db: ez ? undefined : { axis: p.tool === 'hammer' ? 'fa' : 'x' },
    ef: u => .2 + .8 * sinD(lerp(12, 138, u)), con: 1,
    at: u => { const ph = lerp(12, 138, u);
      return { root: V(0, .925, -.01), pp: 2, th: 2,
        hands: S => { const H = both((k, s) => { const E = S[k].clone().add(V(-.02 * s, -.285, lerp(.03, .06, u))); const h = E.add(V(0, -L2A * cosD(ph), L2A * sinD(ph))); h.x = (ez ? .15 : .19) * s; return { h, pole: V(.1 * s, -.2, -1) }; }) as Hands; H.bar = mid(H.L.h, H.R.h); return H; },
        legs: stand(.13) }; } };
}
function pushdown(p: any): Motion {
  const anchor = V(0, 2.05, .4), rope = !!p.rope;
  return { cam: cam([0, 1.1, .15], 3.2, 72, 12), track: 'L', anchor, handle: rope ? 'rope' : 'bar', ef: u => .35 + .6 * u, con: 1,
    at: u => { const ph = lerp(100, 2, u), sp = rope ? lerp(.02, .1, u) : 0;
      return { root: V(0, .915, -.04), pp: 14, th: 14,
        hands: S => { const H = both((k, s) => { const E = S[k].clone().add(V(-.03 * s, -.285, .06)); const h = E.add(V(sp * s, -L2A * cosD(ph), L2A * sinD(ph))); if (!rope) h.x = .13 * s; return { h, pole: V(.1 * s, -.3, -1) }; }) as Hands; H.bar = mid(H.L.h, H.R.h); return H; },
        legs: stand(.13, 6) }; },
    setup(add) { tower(add, anchor); } };
}
function overheadExt(): Motion {
  return { cam: cam([0, 1.3, 0], 3.2, 70, 10), track: 'L', db: { axis: 'y', side: 'mid' }, ef: u => .35 + .65 * (1 - u) ** 1.2, con: 1,
    at: u => { const ph = lerp(150, 8, u);
      return { root: V(0, .925, 0), pp: 2, th: 2, head: 6, scap: [.03, 0],
        hands: S => { const H = both((k, s) => { const E = S[k].clone().add(V(-.07 * s, .275, .03)); const h = E.add(V(0, L2A * cosD(ph), -L2A * sinD(ph))); h.x = .035 * s; return { h, pole: V(.2 * s, 1, .5) }; }) as Hands; H.bar = mid(H.L.h, H.R.h); return H; },
        legs: stand(.14) }; } };
}
function skull(): Motion {
  const b = bench_({ tool: 'bar', angle: 0 }), a0 = b.at(0);
  return { ...b, bar: 'ez', track: 'bar', ef: u => .3 + .7 * u, con: -1, setup: (add) => bench(add, -.98, .32, .44),
    at: u => { const ph = lerp(5, 115, u); return { ...a0, hands: S => { const H = both((k, s) => { const E = S[k].clone().add(V(-.04 * s, .27, -.07)); const h = E.add(V(0, L2A * cosD(ph), -L2A * sinD(ph))); h.x = .12 * s; return { h, pole: V(0, 1, .6) }; }) as Hands; H.bar = mid(H.L.h, H.R.h); return H; } }; } };
}
/* ---------- pernas ---------- */
function squat(p: any): Motion {
  const tool = p.tool || 'bar', gob = tool === 'goblet', smith = tool === 'smith', fz = smith ? .1 : 0;
  return { cam: cam([0, .95, 0], 3.3, 62, 12), track: 'bar', bar: gob ? undefined : 'bar', db: gob ? { axis: 'y', side: 'mid' } : undefined, ef: u => .25 + .75 * u ** 1.3, con: -1,
    at: u => { const th = keys(u, [[0, gob ? 3 : 5], [1, gob ? 24 : smith ? 30 : 42]]), pp = th * .85, hy = keys(u, [[0, .925], [1, .47]]);
      const bo = gob ? rxv(V(0, -.16, .2), th) : rxv(V(0, .03, -.075), th);
      const root = V(0, hy, -(rxv(V(0, .06, 0), pp).z + rxv(V(0, .44, 0), th).z + bo.z) + (gob ? .02 : 0)), bar = torso(root, pp, th).top.add(bo);
      return { root, pp, th, head: -th * .5, scap: [-.01, gob ? .02 : -.02],
        hands: () => ({ bar, ...both((k, s) => gob ? { h: bar.clone().add(V(.05 * s, .06, -.03)), pole: V(.6 * s, -1, .2) } : { h: bar.clone().setX(.44 * s), pole: V(.3 * s, -1, -.45) }) }),
        legs: { L: plant(gob ? .19 : .17, 0, fz, { yaw: gob ? 25 : 22 }), R: plant(gob ? -.19 : -.17, 0, fz, { yaw: gob ? 25 : 22 }) } }; },
    setup: smith ? (add => { for (const s of [1, -1]) { add(box(.08, 2.2, .08, EQ, .62 * s, 1.1, 0)); add(box(.1, .03, .5, EQ, .62 * s, .015, 0)); } add(box(1.32, .08, .08, EQ, 0, 2.2, 0)); }) : undefined };
}
function legpress(): Motion {
  const root = V(0, .55, 0), th = -58, dir = V(0, .707, .707);
  const P = (u: number) => root.clone().add(V(0, .06, 0)).addScaledVector(dir, lerp(.76, .4, u));
  return { cam: cam([0, .75, .4], 3.4, 75, 15), track: 'ankle', ef: u => .3 + .7 * u, con: -1,
    at: u => { const c = P(u);
      return { root, pp: -40, th, head: 20, hands: () => both((k, s) => ({ h: V(.3 * s, root.y + .02, root.z + .1), pole: V(s, 0, -1) })),
        legs: { L: plant(.13, c.y, c.z, { pitch: -135, pole: V(0, 1, -.4) }), R: plant(-.13, c.y, c.z, { pitch: -135, pole: V(0, 1, -.4) }) } }; },
    setup(add, c) { add(box(.4, .4, .5, EQ, 0, .25, 0)); add(box(.38, .06, .44, PAD, 0, .48, .02));
      add(slab(c.root.clone().addScaledVector(up(th), .38).addScaledVector(front(th), -.15), th, .8));
      for (const s of [1, -1]) { const r = box(.06, .06, 1.6, CH); r.position.set(.38 * s, .55 + .5, .62 + .4); r.rotation.x = -45 * d2r; add(r); }
      add(box(1, .03, 2, EQ, 0, .015, .6)); },
    dyn(add) { const pl = box(.6, .6, .04, EQ); pl.rotation.x = -45 * d2r; add(pl); return sp => { const a = sp.legs.L.a; pl.position.copy(V(0, a.y, a.z).addScaledVector(dir, .1)); }; } };
}
function lunge(p: any): Motion {
  const bn = p.rear === 'bench';
  return { cam: cam([0, .8, 0], 3.3, 82, 12), track: 'root', db: { axis: 'z' }, ef: u => .25 + .75 * u ** 1.2, con: -1,
    at: u => { const root = bn ? V(0, keys(u, [[0, .82], [1, .5]]), -.08) : V(0, keys(u, [[0, .86], [1, .53]]), lerp(-.03, 0, u));
      return { root, pp: 3, th: 5, hands: S => both((k, s) => hang(S, k, s, .01, .05)),
        legs: bn ? { L: plant(.11, 0, .28, { yaw: 4, pole: V(0, .1, 1) }), R: plant(-.11, .44, -.66, { at: 'toe', pitch: lerp(55, 68, u), pole: V(0, -.3, 1) }) }
          : { L: plant(.11, 0, .37, { yaw: 4, pole: V(0, .1, 1) }), R: plant(-.11, 0, -.42, { at: 'toe', pitch: lerp(42, 62, u), pole: V(0, -.3, 1) }) } }; },
    setup: bn ? (add => bench(add, -.98, -.5, .44, -.08)) : undefined };
}
function machineSeat(add: Add, c: Ctx) { add(box(.4, .06, .48, PAD, 0, .49, .12)); add(box(.08, .46, .08, EQ, 0, .23, .12)); add(slab(V(0, .92, -.2), -12, .7, .36));
  add(box(.6, .03, .7, EQ, 0, .015, .15)); for (const s of [1, -1]) { const h = cyl(.018, .16, CH, 'z'); h.position.set(.27 * s, .52, .12); add(h); } }
function shinPad(add: Add, back: boolean) { const p = cyl(.05, .36, PAD, 'x'); add(p);
  return (_sp: Spec, _H: Hands, wp: Ctx['wp']) => { const a = wp('L', 'A'), k = wp('L', 'K'), d = a.clone().sub(k).normalize(); let f = V(0, -d.z, d.y); if (f.z < 0) f.negate(); if (back) f.negate();
    p.position.copy(a).addScaledVector(d, -.05).addScaledVector(f, .075); p.position.x = 0; }; }
function legExt(): Motion {
  return { cam: cam([0, .75, .15], 2.9, 75, 14), track: 'ankle', ef: u => .3 + .7 * u, con: 1,
    at: u => { const root = V(0, .58, 0), kn = keys(u, [[0, 88], [1, 4]]);
      return { root, pp: -12, th: -12, head: 0, hands: () => both((k, s) => ({ h: V(.27 * s, .52, .12), pole: V(.6 * s, 0, -1) })), legs: { L: legFK(root, 1, 90, kn, { abd: 3 }), R: legFK(root, -1, 90, kn, { abd: 3 }) } }; },
    setup(add, c) { machineSeat(add, c); const pv = cyl(.04, .06, CH, 'x'); pv.position.set(.26, .58, .44); add(pv); add(box(.08, .58, .08, EQ, .3, .29, .44)); },
    dyn: add => shinPad(add, false) };
}
function legCurl(): Motion {
  return { ...legExt(), ef: u => .3 + .7 * u, con: 1,
    at: u => { const root = V(0, .58, 0), kn = keys(u, [[0, 6], [1, 96]]);
      return { root, pp: -12, th: -12, head: 0, hands: () => both((k, s) => ({ h: V(.27 * s, .52, .12), pole: V(.6 * s, 0, -1) })), legs: { L: legFK(root, 1, 90, kn, { abd: 3 }), R: legFK(root, -1, 90, kn, { abd: 3 }) } }; },
    setup(add, c) { machineSeat(add, c); add(box(.38, .07, .12, PAD, 0, .66, .34)); const pv = cyl(.04, .06, CH, 'x'); pv.position.set(.26, .58, .44); add(pv); add(box(.08, .58, .08, EQ, .3, .29, .44)); },
    dyn: add => shinPad(add, true) };
}
function abduction(): Motion {
  return { cam: cam([0, .7, .1], 3, 40, 24), track: 'ankle', ef: u => .3 + .7 * u, con: 1,
    at: u => { const root = V(0, .55, 0), ab = lerp(6, 36, u);
      return { root, pp: -12, th: -12, head: 0, hands: () => both((k, s) => ({ h: V(.27 * s, .5, .12), pole: V(.6 * s, 0, -1) })), legs: { L: legFK(root, 1, 88, 90, { abd: ab }), R: legFK(root, -1, 88, 90, { abd: ab }) } }; },
    setup: machineSeat,
    dyn(add) { const p = [box(.06, .2, .3, PAD), box(.06, .2, .3, PAD)]; p.forEach(add);
      return (_sp, _H, wp) => (['L', 'R'] as const).forEach((k, i) => { const kn = wp(k, 'K'); p[i].position.copy(kn).add(V((i ? -1 : 1) * .09, 0, -.08)); }); } };
}
/* ---------- quadril ---------- */
function hinge(p: any): Motion {
  if (p.style === 'deadlift') return { cam: cam([0, .75, 0], 3.3, 112, 14), track: 'bar', bar: 'floor', ef: u => .35 + .65 * (1 - u) ** .8, con: 1,
    at: u => { const th = keys(u, [[0, 64], [.55, 48], [1, 1]]), hy = keys(u, [[0, .64], [.55, .79], [1, .93]]), root = V(0, hy, .02 - shoulderZ(th, th));
      return { root, pp: th, th, head: -th * .45, scap: [0, keys(u, [[0, .03], [.6, .02], [1, -.02]])],
        hands: S => { const H = both((k, s) => ({ h: V(.25 * s, Math.max(.225, S[k].y - .62), S[k].z), pole: V(.2 * s, 0, -1) })) as Hands; H.bar = mid(H.L.h, H.R.h); return H; }, legs: stand(.13, 8) }; } };
  const db = p.tool === 'db';
  return { cam: cam([0, .85, 0], 3.2, 115, 14), track: db ? 'L' : 'bar', bar: db ? undefined : 'bar', db: db ? { axis: 'x' } : undefined, ef: (_u, sp) => .2 + .8 * sinD(sp.th), con: -1,
    at: u => { const th = keys(u, [[0, 3], [1, db ? 70 : 74]]), pp = th * .95, root = V(0, keys(u, [[0, .925], [1, .87]]), .03 - shoulderZ(pp, th));
      return { root, pp, th, head: -th * .4, scap: [0, lerp(0, .025, u)],
        hands: S => { const H = both((k, s) => ({ h: V((db ? .19 : .23) * s, S[k].y - .615, S[k].z + .005), pole: V(.2 * s, 0, -1) })) as Hands; H.bar = mid(H.L.h, H.R.h); return H; }, legs: stand(.12, 6) }; } };
}
function hipThrust(): Motion {
  const T0 = V(0, .5, -.42);
  return { cam: cam([0, .45, 0], 3.2, 78, 18), track: 'bar', bar: 'bar', ef: u => .3 + .7 * u, con: 1,
    at: u => { const hy = lerp(.24, .53, u), th = -Math.acos(clamp((T0.y - hy) / .5, -1, 1)) / d2r, root = fromTop(T0, th, th), bar = root.clone().addScaledVector(front(th), .14).addScaledVector(up(th), .02);
      return { root, pp: th, th, head: 22, top: T0, hands: () => ({ bar, ...both((k, s) => ({ h: bar.clone().setX(.32 * s), pole: V(s, .3, 0) })) }),
        legs: { L: plant(.15, 0, .56, { yaw: 8, pole: V(.1, 1, .3) }), R: plant(-.15, 0, .56, { yaw: 8, pole: V(-.1, 1, .3) }) } }; },
    setup(add) { bench(add, -.98, -.32, .43); } };
}
function swing(): Motion {
  return { cam: cam([0, .9, 0], 3.2, 108, 12), track: 'kb', kb: true, ef: u => .25 + .75 * bump(u, .3, .25), con: 1,
    at: u => { const uh = sm(clamp(u / .62)), ua = sm(clamp((u - .12) / .88)), th = lerp(58, -3, uh), al = lerp(-30, 88, ua), root = V(0, lerp(.8, .932, uh), lerp(-.2, 0, uh));
      return { root, pp: th, th, head: -th * .35, al, hands: S => both((k, s) => { const h = S[k].clone().addScaledVector(dirA(al), .615); h.x = .045 * s; return { h, pole: V(.3 * s, 0, -1) }; }),
        legs: { L: plant(.2, 0, 0, { yaw: 16 }), R: plant(-.2, 0, 0, { yaw: 16 }) } }; } };
}
function calf(p: any): Motion {
  if (p.mode === 'seated') return { cam: cam([0, .45, .2], 2.7, 75, 10), track: 'heel', ef: u => .3 + .7 * u, con: 1,
    at: u => { const pitch = lerp(-14, 30, u);
      return { root: V(0, .5, 0), pp: -4, th: -4, head: 0, hands: () => both((k, s) => ({ h: V(.13 * s, .6, .38), pole: V(s, 0, -1) })),
        legs: { L: plant(.11, .06, .46, { at: 'ball', pitch, pole: V(0, 1, .4) }), R: plant(-.11, .06, .46, { at: 'ball', pitch, pole: V(0, 1, .4) }) } }; },
    setup(add) { add(box(.36, .06, .4, PAD, 0, .42, 0)); add(box(.06, .4, .06, EQ, 0, .2, 0)); add(box(.5, .06, .22, EQ, 0, .03, .5)); add(box(.08, .7, .08, EQ, .3, .35, .45)); },
    dyn(add) { const pad = box(.42, .08, .14, PAD); add(pad); return (_sp, _H, wp) => { pad.position.copy(mid(wp('L', 'K'), wp('R', 'K'))).add(V(0, .085, -.04)); }; } };
  return { cam: cam([0, .6, 0], 2.6, 70, 6), track: 'heel', db: { axis: 'z' }, ef: u => .3 + .7 * u, con: 1,
    at: u => { const pitch = lerp(-16, 32, u), L = plant(.11, .1, 0, { at: 'ball', pitch }), R = plant(-.11, .1, 0, { at: 'ball', pitch });
      return { root: V(0, L.a.y + .864, L.a.z - .01), pp: 2, th: 2, hands: S => both((k, s) => hang(S, k, s, 0, .05)), legs: { L, R } }; },
    setup(add) { add(box(.6, .1, .34, EQ, 0, .05, .13)); } };
}
/* ---------- core ---------- */
function plank(): Motion {
  return { cam: cam([0, .3, 0], 2.9, 90, 16), track: null, ef: () => .72, con: 1,
    at: u => { const th = 83 + u * 1.2, top = V(0, .355, .45), root = fromTop(top, th, th);
      return { root, pp: th, th, head: -8, hands: S => both((k, s) => ({ h: V(.12 * s, .045, S[k].z + .31), pole: V(.1 * s, -1, -.1) })), legs: { L: legFK(root, 1, -th, 0, { abd: 2 }), R: legFK(root, -1, -th, 0, { abd: 2 }) } }; },
    setup(add) { add(box(.7, .012, 1.8, PAD, 0, .006, -.2)); } };
}
function crunch(): Motion {
  return { cam: cam([0, .25, 0], 2.8, 75, 20), track: null, ef: u => .3 + .7 * u, con: 1,
    at: u => ({ root: V(0, .12, 0), pp: -92, th: lerp(-91, -84, u), th2: lerp(0, 32, u), head: lerp(0, 26, u),
      hands: S => ({ L: { h: S.R.clone().add(V(0, .1, .06)), pole: V(.6, -.2, .5) }, R: { h: S.L.clone().add(V(0, .12, .08)), pole: V(-.6, -.2, .5) } }),
      legs: { L: plant(.12, 0, .42, { yaw: 6, pole: V(.1, 1, .2) }), R: plant(-.12, 0, .42, { yaw: 6, pole: V(-.1, 1, .2) }) } }),
    setup(add) { add(box(.7, .012, 1.8, PAD, 0, .006, -.3)); } };
}
function kneeRaise(): Motion {
  return { cam: cam([0, 1.3, 0], 3.7, 125, 8), track: 'ankle', ef: u => .3 + .7 * u, con: 1,
    at: u => { const th = lerp(-2, -10, u), top = V(0, 2.15 - .58, -.02), root = fromTop(top, th, th);
      return { root, pp: th, th, head: 0, top, hands: () => both((k, s) => ({ h: V(.3 * s, 2.15, 0), pole: V(s, -1, -.3) })),
        legs: { L: legFK(root, 1, lerp(4, 100, u), lerp(8, 95, u), { pl: 10 }), R: legFK(root, -1, lerp(4, 100, u), lerp(8, 95, u), { pl: 10 }) } }; },
    setup(add) { pullupBar(add); } };
}

export const PATTERNS: Record<string, (p: any) => Motion> = {
  bench: bench_, fly, chestMachine, pushup, dips, ohp, raise, facepull, pulldown, pullup, row, curl, pushdown, overheadExt, skull,
  squat, legpress, lunge, legExt, legCurl, abduction, hinge, hipThrust, swing, calf, plank, crunch, kneeRaise
};
export { mid, lv, V };
