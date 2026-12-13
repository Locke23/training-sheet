// App: calendário em ciclos (4 semanas + semana leve), treino com 3D e trocas, e aba de alimentação.
import './style.css';
import program from './data/program.json';
import lib from './data/exercises.json';
import { createViewer, Exercise, Viewer } from './engine/viewer';
import { initFood } from './ui/food';

const $ = <E extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as E;
const P: any = program, EXS: Record<string, Exercise> = {};
for (const [id, e] of Object.entries((lib as any).list)) EXS[id] = { id, ...(e as any) };
const GROUPS: Record<string, string> = (lib as any).groups;
const COL: Record<string, string> = { push: '#d6402f', pull: '#2d6cdf', legs: '#e0a61c', full: '#2f9e5b', cardio: '#ef7d22' }, ONC: Record<string, string> = { legs: '#1b1b1b' };
const MN: Record<string, string> = { peito: 'Peitoral', ombroF: 'Deltoide anterior', ombroL: 'Deltoide lateral', ombroP: 'Deltoide posterior', triceps: 'Tríceps', biceps: 'Bíceps', antebraco: 'Antebraço',
  dorsal: 'Dorsal', trapezio: 'Trapézio e romboides', abdomen: 'Abdômen', lombar: 'Lombar', gluteo: 'Glúteos', quadriceps: 'Quadríceps', posterior: 'Posterior de coxa', panturrilha: 'Panturrilha' };
const mlist = (s?: string) => s ? s.split(' ') : [];
const DAY = 864e5, CYC = P.weeks.length;

/* ---------- armazenamento local ---------- */
const store = { get(k: string, d: any) { try { const v = localStorage.getItem('ts-' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k: string, v: any) { try { localStorage.setItem('ts-' + k, JSON.stringify(v)); } catch { /* sem storage */ } } };

/* ---------- datas ---------- */
const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const iso = (t: Date) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
const dm = (t: Date) => `${String(t.getDate()).padStart(2, '0')}/${String(t.getMonth() + 1).padStart(2, '0')}`;
const monday = (t: Date) => new Date(t.getFullYear(), t.getMonth(), t.getDate() - (t.getDay() + 6) % 7);
let start = monday(parse(store.get('start', P.start)));
const dateOf = (c: number, w: number, d: number) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + (c * CYC + w) * 7 + d);
function todayPos() { const t = new Date(), td = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  const g = Math.max(0, Math.floor(Math.round((td.getTime() - start.getTime()) / DAY) / 7)); return { c: Math.floor(g / CYC), w: g % CYC, d: (td.getDay() + 6) % 7 }; }

/* ---------- estado ---------- */
let st = { ...todayPos(), i: 0, tab: 'treino' as 'treino' | 'comida' };
const saved = store.get('pos', null); if (saved && saved.day === iso(new Date())) st = { ...st, ...saved.st };
st.tab = location.hash === '#alimentacao' ? 'comida' : (st.tab || 'treino');
let swaps: Record<string, string> = store.get('swaps', {});
const save = () => store.set('pos', { day: iso(new Date()), st });

/* ---------- plano do dia ---------- */
interface Item { id: string; base: string; key: string; p?: any; rx?: string }
function day(c: number, w: number, d: number) {
  const W = P.weeks[w], D = P.days[d], first = c === 0 && w === 0;
  const tread = (incl: number, min: number, k: number) => ({ id: 'esteira', p: { incl, tread: 1 }, rx: `${min} min · 5,5 km/h · inclinação ${incl} · ~${k} kcal` });
  let cardio: any;
  switch (D.cardio) {
    case 'walk': cardio = { id: 'caminhada', p: { incl: 0 }, rx: `${W.steps} mil passos no dia · ~${W.ks} kcal` }; break;
    case 'tread': cardio = tread(W.incl, W.min, W.kq); break;
    case 'bike': cardio = { id: 'bike', rx: `${W.bk} min leve · ~${W.kb} kcal` }; break;
    case 'sat': cardio = W.sat.t === 'hiit' ? { id: 'hiit', rx: `30 s forte / 90 s leve × ${W.sat.x} (${W.sat.min} min) · ~${W.sat.k} kcal` } : tread(W.sat.incl, W.sat.min, W.sat.k); break;
    default: { const X = W.dom; cardio = tread(X.incl, X.min, X.k); if (X.alt) { cardio.rx = `${X.min} min · 5,5 km/h · inclinação 9 e 12, alternando a cada 5 min · ~${X.k} kcal`; cardio.p = { incl: 12, alt: 1, tread: 1 }; } }
  }
  const items: Item[] = D.items.map((id: string, i: number) => { const key = `${d}:${i}`; return { id: swaps[key] || id, base: id, key }; });
  const ck = `${d}:c`, cItem: Item = { ...cardio, base: cardio.id, key: ck };
  if (swaps[ck]) { cItem.id = swaps[ck]; if (swaps[ck] !== 'esteira') cItem.p = {}; }
  const hiit = D.cardio === 'sat' && W.sat.t === 'hiit';
  return { t: D.cardio === 'sat' && !hiit ? D.tFirst : D.t, s: D.cardio === 'sat' && !hiit ? D.sFirst : D.s, g: D.g, note: D.note, items, cardio: [cItem],
    weekNote: first ? W.noteFirst : W.note, tag: first ? W.tagFirst : W.tag, deload: !!W.deload };
}

/* ---------- 3D ---------- */
let viewer: Viewer | null = null;
try { viewer = createViewer($('#fig'), s => { $('#phase').textContent = s; }); }
catch { $('#phase').textContent = 'Não foi possível carregar o 3D'; }
let solo: string | null = null, showM = true, cur: Item | null = null;

/* ---------- alimentação ---------- */
const food = initFood({ day: () => st.d, date: () => dateOf(st.c, st.w, st.d), iso, dm, dayName: (i: number) => P.dayNames[i], train: (i: number) => day(st.c, st.w, i) });

/* ---------- UI ---------- */
function ui() {
  const F = st.tab === 'comida';
  document.querySelectorAll<HTMLButtonElement>('#tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === st.tab)));
  $('#treino').hidden = F; $('#food').hidden = !F; viewer?.setActive(!F);
  $('#h1').textContent = F ? 'Alimentação' : 'Guia de execução';
  $('#sub').textContent = F ? 'Cardápio de ~2.000 kcal e 160 g de proteína · toque num prato pra ver o preparo' : 'Ciclos de 4 semanas + 1 semana leve · toque num exercício pra ver a execução em 3D';
  $('#clabel').textContent = `Ciclo ${st.c + 1} · ${dm(dateOf(st.c, 0, 0))}–${dm(dateOf(st.c, CYC - 1, 6))}`;
  ($('#cprev') as HTMLButtonElement).disabled = st.c === 0;
  ($('#start') as HTMLInputElement).value = iso(start);
  $('#weeks').innerHTML = P.weeks.map((W: any, k: number) => { const D = day(st.c, k, 0); const name = W.deload ? 'Semana leve' : `Semana ${k + 1}${D.tag ? ' · ' + D.tag : ''}`;
    return `<button class="${W.deload ? 'dl' : ''}" aria-pressed="${k === st.w}" data-w="${k}">${name} <span style="font-weight:400;opacity:.75">${dm(dateOf(st.c, k, 0))}</span></button>`; }).join('');
  $('#days').innerHTML = P.dayNames.map((n: string, i: number) => { const D = day(st.c, st.w, i);
    return `<button style="--c:${COL[D.g]}" aria-pressed="${i === st.d}" data-d="${i}"><i></i><b>${n} ${dm(dateOf(st.c, st.w, i))}</b><span>${F ? food.dayKcal(i).toLocaleString('pt-BR') + ' kcal' : D.t}</span></button>`; }).join('');
  if (F) { food.render(); save(); return; }
  const D = day(st.c, st.w, st.d), all = [...D.items, ...D.cardio]; if (st.i >= all.length) st.i = 0;
  document.documentElement.style.setProperty('--acc', COL[D.g]); document.documentElement.style.setProperty('--on', ONC[D.g] || '#fff');
  const dt = dateOf(st.c, st.w, st.d), nt = [D.weekNote, D.note, P.notes[iso(dt)]].filter(Boolean);
  $('#dayhead').innerHTML = `<h3>${P.dayNames[st.d]} ${dm(dt)} · ${D.t}</h3><p>${D.s}</p>${nt.map(x => `<p>${x}</p>`).join('')}`;
  let h = ''; if (D.items.length) h += '<h4>Musculação</h4>' + D.items.map((it, k) => row(it, k, String(k + 1))).join('');
  h += `<h4>${D.items.length ? 'Cardio depois do treino' : 'Cardio'}</h4>` + D.cardio.map((it, k) => row(it, D.items.length + k, '♥')).join('');
  $('#list').innerHTML = h;
  const it = all[st.i], E = EXS[it.id]; cur = it;
  $('#exn').textContent = E.n; $('#exrx').textContent = (it.rx || (E as any).rx || '') + (D.deload && !it.rx ? ' · semana leve: 2 séries a menos, ~60% da carga' : '');
  $('#cues').innerHTML = (E as any).c.map((x: string) => `<li>${x}</li>`).join('');
  $('#exnote').textContent = (E.k || 'lift') === 'lift' && E.lab ? 'Ritmo mostrado: ' + E.lab.join(' / ') + '.' : '';
  swapUI(it, false); solo = null; musUI(); viewer?.show(E, it.p || {}); save();
}
function row(it: Item, k: number, n: string) {
  const E = EXS[it.id], s = (it.rx || (E as any).rx || '').split(' · ')[0], pm = mlist(E.m[0]).map(m => MN[m]).join(', ');
  return `<button aria-pressed="${k === st.i}" data-i="${k}"><span class="n">${n}</span><span class="t">${E.n}${it.id !== it.base ? '<i>trocado</i>' : ''}<em>${pm}</em></span><span class="s">${s}</span></button>`;
}
function swapUI(it: Item, open: boolean) {
  const E = EXS[it.id], alts = Object.values(EXS).filter(x => x.g === E.g && x.id !== it.id);
  if (!alts.length) { $('#swap').innerHTML = ''; return; }
  const base = EXS[it.base];
  $('#swap').innerHTML = `<button id="swapbtn" aria-expanded="${open}">Trocar exercício (${alts.length} opções) ${open ? '▴' : '▾'}</button>` + (open ? `<div class="alts">${
    alts.map(x => `<button data-x="${x.id}">${x.n}${x.id === it.base ? ' · original' : ''}</button>`).join('')}</div>
    <small>${GROUPS[E.g]}. A troca vale às ${['segundas', 'terças', 'quartas', 'quintas', 'sextas', 'sábados', 'domingos'][st.d]} em todas as semanas.${it.id !== it.base ? ` Original: ${base.n}.` : ''}</small>` : '');
}
function musUI() {
  const E = cur ? EXS[cur.id] : null; if (!E) return; const [p, s, note] = E.m;
  const ch = (l: string, c: string) => mlist(l).map(m => `<button class="chip" style="--mc:${c}" data-m="${m}" aria-pressed="${solo === m}">${MN[m]}</button>`).join('');
  $('#mus').innerHTML = `<dt>Principal</dt><dd>${ch(p, '#e0402a')}</dd>${s ? `<dt>Secundário</dt><dd>${ch(s, '#e8904a')}</dd>` : ''}<small>${note ? note + ' ' : ''}A cor vai do verde (leve) ao vermelho (esforço máximo) durante o movimento; o secundário aparece mais claro. Toque num músculo pra destacar só ele.</small>`;
  viewer?.setMuscles(mlist(p), mlist(s), showM, solo);
}

/* ---------- eventos ---------- */
$('#weeks').addEventListener('click', e => { const b = (e.target as HTMLElement).closest('button'); if (b) { st.w = +b.dataset.w!; st.i = 0; ui(); } });
$('#days').addEventListener('click', e => { const b = (e.target as HTMLElement).closest('button'); if (b) { st.d = +b.dataset.d!; st.i = 0; ui(); } });
$('#list').addEventListener('click', e => { const b = (e.target as HTMLElement).closest('button'); if (b) { st.i = +b.dataset.i!; ui(); if (innerWidth < 760) $('#fig').scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
$('#cprev').addEventListener('click', () => { if (st.c > 0) { st.c--; ui(); } });
$('#cnext').addEventListener('click', () => { st.c++; ui(); });
$('#today').addEventListener('click', () => { st = { ...st, ...todayPos(), i: 0 }; ui(); });
$('#start').addEventListener('change', e => { const v = (e.target as HTMLInputElement).value; if (!v) return; start = monday(parse(v)); store.set('start', iso(start)); st = { ...st, ...todayPos(), i: 0 }; ui(); });
$('#swap').addEventListener('click', e => { const b = (e.target as HTMLElement).closest('button'); if (!b || !cur) return;
  if (b.id === 'swapbtn') { swapUI(cur, b.getAttribute('aria-expanded') !== 'true'); return; }
  const x = b.dataset.x!; if (x === cur.base) delete swaps[cur.key]; else swaps[cur.key] = x; store.set('swaps', swaps); ui(); });
$('#mus').addEventListener('click', e => { const b = (e.target as HTMLElement).closest('.chip') as HTMLElement; if (!b) return; solo = solo === b.dataset.m ? null : b.dataset.m!;
  if (solo && !showM) { showM = true; syncM(); } musUI(); if (solo) viewer?.face(solo); });
const syncM = () => { $('#mtog').setAttribute('aria-pressed', String(showM)); $('#key').style.display = showM ? '' : 'none'; };
$('#mtog').addEventListener('click', () => { showM = !showM; if (!showM) solo = null; syncM(); musUI(); });
const pb = $('#play'), syncPlay = () => { const p = viewer?.playing; pb.textContent = p ? 'Pausar' : 'Animar'; pb.setAttribute('aria-pressed', String(!p)); };
pb.addEventListener('click', () => { viewer?.toggle(); syncPlay(); });
$('#slow').addEventListener('click', e => { const s = viewer?.slow(); (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(!!s)); });
document.querySelectorAll<HTMLButtonElement>('[data-v]').forEach(b => b.addEventListener('click', () => viewer?.view(b.dataset.v!)));
document.querySelectorAll<HTMLButtonElement>('#tabs button').forEach(b => b.addEventListener('click', () => { st.tab = b.dataset.tab as any; history.replaceState(null, '', '#' + (st.tab === 'comida' ? 'alimentacao' : 'treino')); ui(); }));
addEventListener('hashchange', () => { st.tab = location.hash === '#alimentacao' ? 'comida' : 'treino'; ui(); });
syncPlay(); ui();

/* ---------- testes (Playwright) ---------- */
(window as any).__app = { ids: Object.keys(EXS), show(id: string) { cur = { id, base: id, key: 'test' }; viewer?.show(EXS[id], EXS[id].p || {}); musUI(); }, viewer };
