// Cena 3D: boneco com IK, equipamentos, animação e cor de esforço dos músculos.
import * as T from 'three';
import { V, Vec, d2r, L1A, L2A, L1L, L2L, SHW, HW, ANK, FOOT, clamp, lerp, sm, lv, mid, plant, dirA, both, footQ, torso, LegSpec, ArmSpec } from './kin';
import { SK, JM, EQ, PAD, CH, ACC, G, sh, ball, box, cyl, barbell, dumbbell, kettlebell, cableLine, stripeTex } from './props';
import { PATTERNS, Motion, Spec, Hands, Ctx } from './patterns';

export interface Exercise { id: string; n: string; g: string; pat?: string; p?: any; k?: string; lab?: string[]; tm?: number[]; h?: number[]; m: string[]; cam?: any }
const BACK = ['dorsal', 'trapezio', 'lombar', 'gluteo', 'posterior', 'panturrilha', 'triceps', 'ombroP'];

T.ColorManagement.enabled = false;

export function createViewer(fig: HTMLElement, onPhase: (s: string) => void) {
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, .05, 60);
  const ren = new T.WebGLRenderer({ antialias: true, alpha: true });
  ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.setClearColor(0, 0);
  ren.outputColorSpace = T.LinearSRGBColorSpace;
  fig.prepend(ren.domElement);
  scene.add(new T.HemisphereLight(0xffffff, 0x6b6b6b, .75 * Math.PI));
  const sun = new T.DirectionalLight(0xffffff, .85 * Math.PI); sun.position.set(2.2, 5, 3.2); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -2.6, right: 2.6, top: 3, bottom: -2.2, near: 1, far: 14 }); sun.shadow.bias = -.0005; scene.add(sun);
  const fill = new T.DirectionalLight(0xffffff, .3 * Math.PI); fill.position.set(-3, 2, -2); scene.add(fill);
  const floorM = new T.MeshStandardMaterial({ color: 0x999999, roughness: 1 });
  const floor = new T.Mesh(new T.CircleGeometry(3.4, 56), floorM); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const theme = () => { floorM.color.set(getComputedStyle(fig).color); dirty = true; };
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'style'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', theme);

  /* boneco */
  const SPH = new T.SphereGeometry(1, 18, 12), MUS: Record<string, T.Mesh[]> = {};
  const mu = (par: T.Object3D, k: string, x: number, y: number, z: number, sx: number, sy: number, sz: number, rz = 0) => {
    const m = sh(new T.Mesh(SPH, SK)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.z = rz; par.add(m); (MUS[k] = MUS[k] || []).push(m); };
  const limb = (len: number, r1: number, r2: number, upw = false) => { const g = new T.CylinderGeometry(r1, r2, len, 18); g.translate(0, upw ? len / 2 : -len / 2, 0); return sh(new T.Mesh(g, SK)); };
  const lathe = (pts: number[][], sz: number) => { const m = sh(new T.Mesh(new T.LatheGeometry(pts.map(([r, y]) => new T.Vector2(r, y)), 28), SK)); m.scale.z = sz; return m; };
  const R: any = {};
  R.root = G();
  R.root.add(lathe([[0, -.09], [.12, -.07], [.15, -.01], [.14, .05], [.125, .09], [0, .1]], .7));
  R.sp1 = G(); R.sp1.position.y = .06; R.root.add(R.sp1); R.sp1.add(lathe([[.125, 0], [.12, .08], [.125, .16], [.135, .23]], .66));
  R.sp2 = G(); R.sp2.position.y = .22; R.sp1.add(R.sp2); R.sp2.add(lathe([[.135, -.01], [.15, .06], [.165, .14], [.16, .2], [.13, .245], [.06, .27]], .62));
  const nk = limb(.09, .048, .052, true); nk.position.y = .24; R.sp2.add(nk);
  R.head = G(); R.head.position.y = .31; R.sp2.add(R.head);
  const hd = ball(.102, SK); hd.scale.set(.88, 1.1, 1); hd.position.set(0, .085, .005); R.head.add(hd);
  const jaw = ball(.07, SK); jaw.scale.set(.95, .8, 1); jaw.position.set(0, .03, .03); R.head.add(jaw); R.head.add(box(.028, .038, .03, SK, 0, .075, .1));
  for (const [s, k] of [[1, 'L'], [-1, 'R']] as const) {
    const S = G(); S.position.set(SHW * s, .22, 0); R.sp2.add(S); S.add(ball(.058));
    const U = G(); S.add(U); U.add(limb(L1A, .052, .042));
    const F = G(); F.position.y = -L1A; U.add(F); F.add(ball(.043)); F.add(limb(.26, .041, .032));
    const H = G(); H.position.y = -L2A; F.add(H); H.add(box(.078, .1, .04, SK, 0, .01, 0)); const tb = box(.024, .05, .024, SK, .035 * s, .035, .03); tb.rotation.z = .4 * s; H.add(tb);
    const P = G(); P.position.set(HW * s, 0, 0); R.root.add(P); P.add(ball(.075)); P.add(limb(L1L, .078, .053));
    const K = G(); K.position.y = -L1L; P.add(K); K.add(ball(.054)); K.add(limb(L2L, .052, .037));
    const A = G(); A.position.y = -L2L; K.add(A); A.add(ball(.038)); A.add(box(.092, .06, .2, SK, 0, -.045, .055)); const toe = ball(.046, SK); toe.scale.set(1, .65, 1); toe.position.set(0, -.052, .15); A.add(toe);
    R[k] = { S, U, F, H, P, K, A };
    mu(U, 'biceps', 0, -.15, .03, .037, .095, .032); mu(U, 'triceps', 0, -.14, -.03, .039, .105, .034); mu(F, 'antebraco', 0, -.09, .006, .043, .095, .04);
    mu(P, 'quadriceps', 0, -.2, .038, .072, .18, .05); mu(P, 'posterior', 0, -.22, -.038, .066, .17, .047); mu(K, 'panturrilha', 0, -.13, -.028, .05, .105, .044);
    mu(R.sp2, 'ombroF', SHW * s, .2, .05, .055, .07, .04); mu(R.sp2, 'ombroL', (SHW + .04) * s, .2, 0, .04, .075, .055); mu(R.sp2, 'ombroP', SHW * s, .2, -.05, .055, .07, .04);
    mu(R.sp2, 'peito', .075 * s, .16, .085, .08, .06, .036); mu(R.sp2, 'dorsal', .12 * s, .09, -.04, .052, .125, .062, .25 * s);
    mu(R.sp1, 'lombar', .045 * s, .12, -.072, .038, .1, .03); mu(R.root, 'gluteo', .068 * s, -.035, -.085, .078, .085, .058);
  }
  mu(R.sp1, 'abdomen', 0, .12, .075, .082, .12, .034); mu(R.sp2, 'trapezio', 0, .19, -.075, .125, .075, .038); mu(R.sp2, 'trapezio', 0, .25, -.035, .08, .048, .042);
  const stage = G(); scene.add(stage); stage.add(R.root); R.root.updateMatrixWorld(true);
  for (const k in MUS) for (const o of MUS[k]) { const x = o.getWorldPosition(V()).x; o.userData.sd = x > .03 ? 'L' : x < -.03 ? 'R' : 'C'; }

  /* cor de esforço: verde (leve) → vermelho (máximo) */
  const EMAT: Record<string, T.MeshStandardMaterial> = {};
  for (const r of ['P', 'S']) for (const sd of ['L', 'R', 'C']) EMAT[r + sd] = new T.MeshStandardMaterial({ color: 0x3aa64a, roughness: .45 });
  const _c = new T.Color(), _sk = new T.Color(0xd9d3c9), grad = (e: number) => _c.setHSL((1 - clamp(e)) * .33, .78, .5);
  const eff = { L: .3, R: .3 };
  const applyEffort = () => { for (const sd of ['L', 'R', 'C']) { const e = sd === 'C' ? (eff.L + eff.R) / 2 : (eff as any)[sd];
    EMAT['P' + sd].color.copy(grad(e)); EMAT['P' + sd].emissive.copy(_c).multiplyScalar(.08 + .22 * e);
    EMAT['S' + sd].color.copy(grad(e * .75)).lerp(_sk, .4); EMAT['S' + sd].emissive.copy(_c).multiplyScalar(.05 * e); } };
  let mus = { P: [] as string[], S: [] as string[], show: true, solo: null as string | null };
  const paint = () => { for (const k in MUS) { const r = !mus.show ? null : mus.solo ? (k === mus.solo ? 'P' : null) : mus.P.includes(k) ? 'P' : mus.S.includes(k) ? 'S' : null;
    for (const o of MUS[k]) o.material = r ? EMAT[r + o.userData.sd] : SK; } dirty = true; };

  /* IK */
  const _m = new T.Matrix4(), _q = new T.Quaternion(), _qp = new T.Quaternion();
  const wpos = (o: T.Object3D) => o.getWorldPosition(V());
  function orient(g: T.Object3D, bone: Vec, frontV: Vec) {
    const y = bone.clone().normalize().negate(); let z = frontV.clone().sub(y.clone().multiplyScalar(frontV.dot(y)));
    if (z.lengthSq() < 1e-6) z = Math.abs(y.z) < .9 ? V(0, 0, 1) : V(0, 1, 0); z.normalize();
    const x = V().crossVectors(y, z).normalize(); z.crossVectors(x, y);
    _m.makeBasis(x, y, z); _q.setFromRotationMatrix(_m); g.parent!.getWorldQuaternion(_qp); g.quaternion.copy(_qp.invert().multiply(_q)); g.updateMatrixWorld(true);
  }
  function ik(A: Vec, Tg: Vec, l1: number, l2: number, pole: Vec): [Vec, Vec] {
    const d = Tg.clone().sub(A); let D = d.length(); const dir = d.normalize(); D = clamp(D, Math.abs(l1 - l2) + .01, l1 + l2 - .0004);
    const a = (l1 * l1 - l2 * l2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    let p = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))); if (p.lengthSq() < 1e-8) p = V(0, 1, 0); p.normalize();
    return [A.clone().addScaledVector(dir, a).addScaledVector(p, h), A.clone().addScaledVector(dir, D)];
  }
  function solveArm(k: 'L' | 'R', s: ArmSpec) { const g = R[k], A = wpos(g.S), [E, H] = ik(A, s.h, L1A, L2A, s.pole), fa = H.clone().sub(E), ua = E.clone().sub(A);
    const np = s.pole.clone().normalize().multiplyScalar(-.08); orient(g.U, ua, fa.clone().normalize().add(np)); orient(g.F, fa, A.clone().sub(E).normalize().add(np)); }
  function solveLeg(k: 'L' | 'R', s: LegSpec) { const g = R[k], A = wpos(g.P), [E, An] = ik(A, s.a, L1L, L2L, s.pole);
    orient(g.P, E.clone().sub(A), s.pole); orient(g.K, An.clone().sub(E), s.pole);
    g.A.parent.getWorldQuaternion(_qp); g.A.quaternion.copy(_qp.invert().multiply(footQ(s.yaw, s.pitch))); g.A.updateMatrixWorld(true); }
  function pose(sp: Spec): { S: any; H: Hands } {
    R.root.position.copy(sp.root); R.root.rotation.set(sp.pp * d2r, 0, 0); R.sp1.rotation.x = (sp.th - sp.pp) * d2r; R.sp2.rotation.x = (sp.th2 || 0) * d2r;
    const sc = sp.scap || [0, 0], sr = sp.scapR || sc; R.L.S.position.set(SHW, .22 + sc[0], sc[1]); R.R.S.position.set(-SHW, .22 + sr[0], sr[1]);
    R.head.rotation.x = (sp.head ?? clamp(-sp.th * .4, -28, 28)) * d2r; R.root.updateMatrixWorld(true);
    const S: any = { L: wpos(R.L.S), R: wpos(R.R.S) }; S.m = mid(S.L, S.R);
    const H = sp.hands(S); solveArm('L', H.L); solveArm('R', H.R); solveLeg('L', sp.legs.L); solveLeg('R', sp.legs.R); R.root.updateMatrixWorld(true);
    return { S, H };
  }
  const wp: Ctx['wp'] = (k, j) => wpos(R[k][j]);

  /* cardio */
  let belt0 = 0;
  function gait(p: number, x: number, g: (z: number) => number): LegSpec {
    const st = .62, SL = .7;
    const at = (q: number) => { const s = q / st; let pitch: number, a: string;
      if (s < .12) { pitch = lerp(-14, 0, s / .12); a = 'heel'; } else if (s < .66) { pitch = 0; a = 'mid'; } else { pitch = lerp(0, 34, (s - .66) / .34); a = 'ball'; }
      const zc = .13 + SL / 2 - SL * s + (FOOT[a] - FOOT.mid); return plant(x, g(zc), zc, { at: a, pitch }); };
    if (p < st) return at(p);
    const w = (p - st) / (1 - st), a0 = at(st - 1e-4), a1 = at(0), a = lv(a0.a, a1.a, sm(w)); a.y += .1 * Math.sin(Math.PI * Math.min(1, w * 1.15));
    return { a, yaw: 0, pitch: lerp(34, -14, sm(Math.min(1, w * 1.3))), pole: V(0, .1, 1) };
  }
  function walkSpec(p: number, incl: number): Spec {
    const al = Math.atan(incl / 100) * 1.5, ta = Math.tan(al), base = belt0 + .005, g = (z: number) => base + ta * z, th = 3 + al / d2r * .7;
    const root = V(0, g(.13) + .905 + .02 * Math.cos(4 * Math.PI * p), .15);
    return { root, pp: th - 2, th, head: -th * .5, hands: S => both((k, s) => { const sw = -20 * Math.cos(2 * Math.PI * (k === 'L' ? p : p + .5));
      return { h: S[k].clone().addScaledVector(dirA(sw, .06 * s), L1A).addScaledVector(dirA(sw + 38, .03 * s), L2A), pole: V(.1 * s, 0, -1) }; }),
      legs: { L: gait(p % 1, .1, g), R: gait((p + .5) % 1, -.1, g) } };
  }
  function bikeSpec(c: number): Spec {
    const C = V(0, .33, .24), r = .17, ped = (x: number, a: number) => plant(x, C.y + r * Math.cos(a) + .012, C.z + r * Math.sin(a), { at: 'ball', pitch: 8 + 12 * Math.cos(a) });
    return { root: V(0, .93, -.06), pp: 26, th: 36, head: -22, hands: () => both((k, s) => ({ h: V(.21 * s, 1.02, .52), pole: V(.4 * s, -.4, -1) })), legs: { L: ped(.13, c), R: ped(-.13, c + Math.PI) } };
  }
  const FLY = V(0, .45, 1.05);
  function rowerSpec(p: number): Spec {
    const c = (a: number, b: number) => sm(clamp((p - a) / b));
    const legs = p < .35 ? c(0, .17) : 1 - c(.55, .45), body = p < .35 ? c(.1, .17) : 1 - c(.42, .18), arms = p < .35 ? c(.2, .15) : 1 - c(.35, .12);
    const th = lerp(22, -22, body), root = V(0, .43, lerp(.02, -.5, legs));
    return { root, pp: th - 6, th, head: -th * .3, arms, scap: [0, lerp(.04, -.04, arms)],
      hands: S => { const hs = S.m.clone().addScaledVector(FLY.clone().sub(S.m).normalize(), .58), hf = S.m.clone().add(V(0, -.3, .14)), h = lv(hs, hf, arms);
        return { bar: h, ...both((k, s) => ({ h: h.clone().setX(.12 * s), pole: V(.4 * s, -.3, -1) })) }; },
      legs: { L: plant(.13, .2, .66, { pitch: -40, pole: V(0, 1, .3) }), R: plant(-.13, .2, .66, { pitch: -40, pole: V(0, 1, .3) }) } };
  }

  /* estado */
  let cur: any = null, clock = 0, ph = 0, crank = 0, playing = !matchMedia('(prefers-reduced-motion: reduce)').matches, speed = 1, dirty = true, lastLab = '';
  let view = { az: 60, el: 14, d: 3, t: V(0, 1, 0) };
  let dyn: ((sp: Spec, H: Hands) => void)[] = [], att: [T.Object3D, T.Object3D][] = [], tex: T.Texture | null = null, cranks: T.Group | null = null;
  const add = (o: T.Object3D) => { stage.add(o); };
  function clearStage() { for (const c of [...stage.children]) if (c !== R.root) stage.remove(c); for (const [o, c] of att) o.remove(c); att = []; dyn = []; tex = null; cranks = null; }

  function propsFor(M: Motion) {
    if (M.bar) { const ez = M.bar === 'ez', b = barbell(ez ? 1.25 : M.bar === 'short' ? .5 : 2, ez ? .12 : .225, M.bar !== 'short'); add(b);
      dyn.push((_sp, H) => { const p = H.bar || mid(H.L.h, H.R.h); b.position.copy(p); if (M.bar === 'floor') b.position.y = Math.max(b.position.y, .225); }); }
    if (M.db) { const side = M.db.side || 'both', ax = M.db.axis, ks = side === 'both' ? ['L', 'R'] : side === 'mid' ? ['M'] : [side];
      for (const k of ks) { const d = G(), inner = dumbbell(); d.add(inner); if (ax === 'z') inner.rotation.y = Math.PI / 2; if (ax === 'y') inner.rotation.z = Math.PI / 2; add(d);
        dyn.push((_sp, H) => { if (k === 'M') { d.position.copy(H.bar || mid(wp('L', 'H'), wp('R', 'H'))); return; }
          d.position.copy(wp(k as any, 'H')); if (ax === 'fa') { const f = wp(k as any, 'H').sub(wp(k as any, 'F')).normalize(), hdir = V(0, -f.z, f.y); if (hdir.z < 0) hdir.negate(); d.quaternion.setFromUnitVectors(V(1, 0, 0), hdir.normalize()); } }); } }
    if (M.kb) { const k = kettlebell(); add(k); dyn.push(sp => { k.position.copy(mid(wp('L', 'H'), wp('R', 'H'))); k.rotation.x = (sp.al || 0) * d2r; }); }
    if (M.anchor) { const a = M.anchor, rope = M.handle === 'rope', set = cableLine(add, rope ? 3 : 1); let hb: T.Object3D | null = null;
      if (M.handle === 'bar') { hb = barbell(M.bar ? 1.2 : 1.2, 0, false); if (!(M.handle === 'bar' && (M as any).grip === 'close')) add(hb); }
      if (M.handle === 'v') { hb = cyl(.016, .2, CH, 'x'); add(hb); }
      dyn.push((_sp, H) => { const hl = wp('L', 'H'), hr = wp('R', 'H'), m = mid(hl, hr); const end = H.bar || m; if (hb) hb.position.copy(end);
        const kn = m.clone().add(V(0, .06, 0)).lerp(a, .06); set(rope ? [a, kn, kn, hl, kn, hr] : [a, end]); }); }
  }
  function trackPt(M: Motion, H: Hands, sp: Spec): Vec | null {
    switch (M.track) { case 'bar': return (H.bar || mid(H.L.h, H.R.h)).clone(); case 'L': case 'R': return wp(M.track as any, 'H');
      case 'kb': return mid(wp('L', 'H'), wp('R', 'H')).addScaledVector(dirA(sp.al || 0), .13); case 'top': return sp.top ? sp.top.clone() : null;
      case 'root': return sp.root.clone(); case 'ankle': return wp('L', 'A'); case 'heel': return wp('L', 'A').add(V(0, -ANK, -.055)); }
    return null;
  }

  function show(ex: Exercise, params: any = {}) {
    clearStage(); clock = 0; ph = 0; crank = 0; belt0 = 0; const k = ex.k || 'lift';
    cur = { ex, k, p: { ...ex.p, ...params } };
    let camD: any;
    if (k === 'lift') {
      const M = PATTERNS[ex.pat!](ex.p || {}); cur.M = M; camD = ex.cam || M.cam;
      const sp = M.at(0), r = pose(sp); const ctx: Ctx = { root: sp.root, top: sp.top || torso(sp.root, sp.pp, sp.th).top, anchor: M.anchor, wp, sp };
      M.setup?.(add, ctx); propsFor(M); const d = M.dyn?.(add, ctx); if (d) dyn.push((s, H) => d(s, H, wp));
      if (M.track) { const pts: Vec[] = []; for (let i = 0; i <= 36; i++) { const s = M.at(i / 36), q = pose(s), t = trackPt(M, q.H, s); if (t) pts.push(t); }
        const g = new T.BufferGeometry().setFromPoints(pts), l = new T.Line(g, new T.LineDashedMaterial({ color: 0x2f8f4e, dashSize: .03, gapSize: .02, transparent: true, opacity: .9 })); l.computeLineDistances(); add(l); }
      for (const f of dyn) f(sp, pose(sp).H);
    } else if (k === 'walk') {
      const inc = cur.p.incl || 0, al = Math.atan(inc / 100) * 1.5;
      if (cur.p.tread) { const g = G(); g.position.set(0, 0, -.85); g.rotation.x = -al; add(g); const gi = G(); gi.position.z = .85; g.add(gi);
        gi.add(box(.78, .12, 1.8, EQ, 0, .07, 0)); tex = stripeTex(false); tex.repeat.set(1, 6);
        const belt = sh(new T.Mesh(new T.PlaneGeometry(.52, 1.7), new T.MeshStandardMaterial({ map: tex, roughness: .9 }))); belt.rotation.x = -Math.PI / 2; belt.position.y = .132; gi.add(belt);
        for (const s of [1, -1]) { gi.add(box(.05, 1.15, .05, EQ, .37 * s, .67, .82)); gi.add(box(.04, .04, .6, CH, .37 * s, 1.02, .55)); }
        gi.add(box(.8, .12, .28, EQ, 0, 1.25, .86)); belt0 = .132 + Math.tan(al) * .85; }
      else { tex = stripeTex(true); tex.repeat.set(1, 4); const s = new T.Mesh(new T.PlaneGeometry(1.1, 6), new T.MeshStandardMaterial({ map: tex, roughness: 1 })); s.rotation.x = -Math.PI / 2; s.position.y = .002; s.receiveShadow = true; add(s); }
      camD = { t: [0, 1, 0], d: 3.6, az: 68, el: 14 }; pose(walkSpec(0, inc));
    } else if (k === 'bike') {
      add(box(.24, .06, .3, PAD, 0, .83, -.08)); add(box(.05, .5, .05, EQ, 0, .57, -.06)); add(box(.08, .08, .8, EQ, 0, .36, .16));
      const fw = cyl(.24, .06, ACC, 'x'); fw.position.set(0, .42, .66); add(fw); add(box(.06, .95, .06, EQ, 0, .6, .62)); add(box(.6, .04, .12, EQ, 0, .02, .66)); add(box(.6, .04, .12, EQ, 0, .02, -.2));
      cranks = G(); cranks.position.set(0, .33, .24); add(cranks); for (const s of [1, -1]) { cranks.add(box(.03, .17, .03, CH, .09 * s, s * .085, 0)); cranks.add(box(.1, .025, .09, EQ, .13 * s, s * .17, 0)); }
      const hb = cyl(.018, .5, CH, 'x'); hb.position.set(0, 1.0, .54); add(hb); add(box(.05, .4, .05, EQ, 0, .8, .58));
      camD = { t: [0, .85, .15], d: 3, az: 75, el: 12 }; pose(bikeSpec(0));
    } else if (k === 'rower') {
      add(box(.14, .06, 1.9, EQ, 0, .3, .05)); add(box(.3, .3, .3, ACC, 0, .45, 1.05)); add(box(.5, .03, .14, EQ, 0, .015, -.85)); add(box(.5, .03, .14, EQ, 0, .015, .95));
      for (const s of [1, -1]) { const f = box(.14, .26, .03, EQ, .13 * s, .25, .72); f.rotation.x = -50 * d2r; add(f); }
      const st = box(.3, .05, .3, PAD); add(st); const set = cableLine(add, 1), hdl = cyl(.016, .34, CH, 'x'); add(hdl);
      dyn.push((sp, H) => { st.position.set(0, .37, sp.root.z - .02); hdl.position.copy(H.bar!); set([FLY, H.bar!]); });
      camD = { t: [0, .6, .1], d: 3.6, az: 75, el: 14 }; const sp = rowerSpec(0); const r = pose(sp); for (const f of dyn) f(sp, r.H);
    }
    view = { az: camD.az, el: camD.el, d: camD.d * 1.12, t: V(...(camD.t as [number, number, number])) }; setCam(); dirty = true; lastLab = ''; onPhase(''); paint();
  }

  const ease = (x: number) => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
  function liftU(): [number, string, number] {
    if (cur.fu != null) return [cur.fu, '', 0];
    const ex = cur.ex, [a, b] = ex.tm || [1.5, 1.5], [h1, h2] = ex.h || [.35, .25], lab = ex.lab || ['', ''], TT = h1 + a + h2 + b, x = clock % TT;
    if (x < h1) return [0, lab[1], 0]; if (x < h1 + a) return [ease((x - h1) / a), lab[0], 1];
    if (x < h1 + a + h2) return [1, lab[0], 0]; return [1 - ease((x - h1 - a - h2) / b), lab[1], -1];
  }
  function step(dt: number) {
    let lab = '', sp: Spec, r: { S: any; H: Hands };
    if (cur.k === 'lift') { const [u, l, dir] = liftU(); lab = l; sp = cur.M.at(u); r = pose(sp); const M: Motion = cur.M, e = M.ef(u, sp), f = dir === 0 ? .92 : dir === M.con ? 1 : .82;
      eff.L = eff.R = e * f; if (M.efR) eff.R = M.efR(u) * f; }
    else if (cur.k === 'walk') { const inc = cur.p.incl || 0; ph += dt * .95; sp = walkSpec(ph, inc); r = pose(sp);
      if (tex) tex.offset.y -= dt * (cur.p.tread ? .7 / (.62 / .95) / 1.7 * 6 : .7 / (.62 / .95) / 6 * 4);
      const kk = .55 + Math.min(.45, inc / 27), le = (q: number) => { q %= 1; return q < .62 ? .25 + .75 * Math.sin(Math.PI * q / .62) ** .7 : .15; }; eff.L = le(ph) * kk; eff.R = le(ph + .5) * kk;
      const shown = cur.p.alt ? ((clock % 10) < 5 ? 9 : 12) : inc; lab = cur.p.tread ? `5,5 km/h · inclinação ${shown}${cur.p.alt ? ' (alterna a cada 5 min)' : ''}` : 'Passo rápido'; }
    else if (cur.k === 'bike') { let f = 1.15; lab = 'Giro solto · ~80 rpm'; if (cur.p.hiit) { const x = clock % 9; if (x < 3) { f = 1.8; lab = 'Forte · 30 s'; } else { f = .9; lab = 'Leve · 90 s'; } }
      crank += 2 * Math.PI * f * dt; if (cranks) cranks.rotation.x = crank; sp = bikeSpec(crank); r = pose(sp);
      const kk = cur.p.hiit ? (f > 1.5 ? 1 : .5) : .6, be = (a: number) => .2 + .8 * Math.max(0, Math.sin(a)); eff.L = be(crank) * kk; eff.R = be(crank + Math.PI) * kk; }
    else { ph += dt / 2.3; const p = ph % 1; sp = rowerSpec(p); r = pose(sp); lab = p < .35 ? 'Puxada: pernas → tronco → braços' : 'Volta: braços → tronco → pernas';
      eff.L = eff.R = p < .35 ? .3 + .7 * Math.sin(Math.PI * p / .35) : .2; }
    for (const f of dyn) f(sp!, r!.H); applyEffort(); return lab;
  }
  function setCam() { const a = view.az * d2r, e = view.el * d2r; cam.position.set(view.t.x + view.d * Math.sin(a) * Math.cos(e), view.t.y + view.d * Math.sin(e), view.t.z + view.d * Math.cos(a) * Math.cos(e)); cam.lookAt(view.t); dirty = true; }
  function size() { const w = fig.clientWidth, h = fig.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1 ? 48 : 38; cam.updateProjectionMatrix(); dirty = true; }
  new ResizeObserver(size).observe(fig);
  let last = performance.now(), active = true;
  function frame(now: number) { const dt = Math.min(.05, (now - last) / 1000) * speed; last = now;
    if (active && cur && (playing || dirty)) { const t = playing ? dt : 0; clock += t; const lab = step(t); if (lab !== lastLab) { onPhase(lab); lastLab = lab; } ren.render(scene, cam); dirty = false; }
    requestAnimationFrame(frame); }
  requestAnimationFrame(frame); theme();

  let drag: any = null;
  fig.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, az: view.az, el: view.el }; fig.setPointerCapture(e.pointerId); fig.style.cursor = 'grabbing'; });
  fig.addEventListener('pointermove', e => { if (!drag) return; view.az = drag.az - (e.clientX - drag.x) * .45; view.el = Math.max(2, Math.min(65, drag.el + (e.clientY - drag.y) * .3)); setCam(); });
  const end = () => { drag = null; fig.style.cursor = ''; }; fig.addEventListener('pointerup', end); fig.addEventListener('pointercancel', end);
  fig.addEventListener('wheel', e => { e.preventDefault(); view.d = Math.max(1.6, Math.min(6, view.d * (1 + Math.sign(e.deltaY) * .08))); setCam(); }, { passive: false });

  return {
    show,
    setMuscles(P: string[], S: string[], showM: boolean, solo: string | null) { mus = { P, S, show: showM, solo }; paint(); },
    face(k: string) { if (!cur?.M) return; const b = BACK.includes(k), lying = ['bench', 'fly', 'skull', 'crunch', 'legExt', 'legCurl', 'plank', 'pushup', 'legpress'].includes(cur.ex.pat);
      if (lying && b) return; const sg = (cur.ex.cam || cur.M.cam).az < 0 ? -1 : 1; view.az = (b ? 150 : k === 'ombroL' ? 60 : k === 'antebraco' || cur.ex.pat === 'pulldown' ? 62 : 22) * sg; view.el = Math.max(view.el, 14); setCam(); },
    view(name: string) { const s = cur && (cur.ex.cam || cur.M?.cam)?.az < 0 ? -1 : 1, VZ: any = { lado: 90, frente: 12, tres: 50 }; view.az = VZ[name] * s; view.el = name === 'frente' ? 8 : 14; setCam(); },
    orbit(az: number, el: number) { view.az = az; view.el = el; setCam(); },
    toggle() { playing = !playing; dirty = true; return playing; }, get playing() { return playing; },
    slow() { speed = speed === 1 ? .5 : 1; return speed !== 1; },
    setActive(a: boolean) { active = a; if (a) { size(); dirty = true; } },
    /** testes: congela a pose em u */
    setU(u: number) { cur.fu = u; dirty = true; step(0); ren.render(scene, cam); },
    render() { ren.render(scene, cam); }
  };
}
export type Viewer = ReturnType<typeof createViewer>;
