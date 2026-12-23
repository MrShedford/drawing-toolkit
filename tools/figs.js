/* Draws every lesson picture. PICS[name] = () => canvas (1200x800). */
const W = 1200, H = 800, PAPER = '#f2f1ed', INK = '#17171b', RED = '#d8432b', BLUE = '#2f55a4', FAINT = '#a9a8a3';
const PIG = { l1: '#d9a441', l2: '#4b5f78', l3: '#b9684a', l4: '#7f5a72', l5: '#3f7470', l6: '#7d8c68' };
const BK = { l3: ['#b9684a', '#fff3e6', '#4e1c0e'], l5: ['#3f7470', '#f6fbf4', '#0f2b2a'], l6: ['#7d8c68', '#fffbee', '#27301b'], dark: ['#0d0d0f', '#f6f0e6', '#040405'] };
let seed = 7; const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * seed / 2147483647; };
const mk = (w = W, h = H, bg) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } g.lineCap = g.lineJoin = 'round'; c.g = g; return c; };
const lerp = (a, b, t) => a + (b - a) * t, mix = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
/* a pen stroke along points: tapers a little, optional wobble */
function stroke(g, pts, o = {}) {
  const { w = 5, c = INK, wob = 0, a = 1, dash } = o; let L = 0; const s = [0]; for (let i = 1; i < pts.length; i++) s.push(L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  if (dash) { g.save(); g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.restore(); return; }
  const f1 = rnd(.018, .03), f2 = rnd(.05, .08), p1 = rnd(0, 6), p2 = rnd(0, 6), n = Math.max(2, Math.ceil(L / 3)), q = []; let j = 0;
  for (let i = 0; i <= n; i++) { const d = L * i / n; while (j < s.length - 2 && s[j + 1] < d) j++; const t = (d - s[j]) / ((s[j + 1] - s[j]) || 1), P = mix(pts[j], pts[j + 1], t), dx = pts[j + 1][0] - pts[j][0], dy = pts[j + 1][1] - pts[j][1], m = Math.hypot(dx, dy) || 1, off = wob * (Math.sin(d * f1 + p1) + .55 * Math.sin(d * f2 + p2)); q.push([P[0] - dy / m * off, P[1] + dx / m * off, w * (.72 + .28 * Math.sin(Math.PI * Math.min(1, .12 + i / n * .95)))]); }
  const t = mk(g.canvas.width, g.canvas.height), G = a < 1 ? t.g : g; if (a < 1) G.setTransform(g.getTransform()); G.strokeStyle = c;
  for (let i = 1; i < q.length; i++) { G.lineWidth = q[i][2]; G.beginPath(); G.moveTo(q[i - 1][0], q[i - 1][1]); G.lineTo(q[i][0], q[i][1]); G.stroke(); }
  if (a < 1) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.drawImage(t, 0, 0); g.restore(); }
}
const line = (g, a, b, o) => stroke(g, [a, b], o);
const over = (a, b, e = 14) => { const m = Math.hypot(b[0] - a[0], b[1] - a[1]); return [mix(a, b, -e / m), mix(a, b, 1 + e / m)]; };
const bow = (a, b, k) => Array.from({ length: 41 }, (_, i) => { const t = i / 40, p = mix(a, b, t), m = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] - (b[1] - a[1]) / m * k * 4 * t * (1 - t), p[1] + (b[0] - a[0]) / m * k * 4 * t * (1 - t)]; });
function ell(g, x, y, rx, ry, rot = 0, o = {}) { const { turns = 2.15, drift = .025, st = rnd(0, 6), pt = 0 } = o, n = Math.ceil(turns * 90), P = [], d1 = rnd(-1, 1), d2 = rnd(-1, 1); for (let i = 0; i <= n; i++) { const a = st + i / 90 * 2 * Math.PI, k = 1 + drift * d1 * (i / n - .5), l = 1 + drift * d2 * (i / n - .5); let ex = Math.cos(a), ey = Math.sin(a); if (pt) ey *= 1 - pt * Math.abs(ex) ** 1.5; const u = rx * k * ex, v = ry * l * ey; P.push([x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)]); } stroke(g, P, { w: 4, ...o }); }
const dot = (g, p, r = 11, c = INK) => { g.fillStyle = c; g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fill(); };
const poly = (g, P, c, a = 1) => { g.save(); g.globalAlpha = a; g.fillStyle = c; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fill(); g.restore(); };
const arrow = (g, P, c = RED, w = 6) => { stroke(g, P, { c, w }); const b = P.at(-1), a = P.at(-6) || P[0], t = Math.atan2(b[1] - a[1], b[0] - a[0]); for (const s of [-1, 1]) line(g, b, [b[0] - 26 * Math.cos(t + s * .5), b[1] - 26 * Math.sin(t + s * .5)], { c, w }); };
const text = (g, t, x, y, o = {}) => { g.save(); g.font = `600 ${o.s || 42}px "Open Sans"`; g.textAlign = o.al || 'center'; g.textBaseline = 'middle'; g.fillStyle = o.c || INK; if (o.bg) { const w = g.measureText(t).width, h = (o.s || 42); g.fillStyle = o.bg; const x0 = o.al === 'left' ? x : o.al === 'right' ? x - w : x - w / 2; g.fillRect(x0 - 14, y - h * .66, w + 28, h * 1.3); g.fillStyle = o.c || INK; } g.fillText(t, x, y); g.restore(); };
const paper = f => { const c = mk(W, H, PAPER); f(c.g); return c; };
/* a whole sheet lying on the lesson colour */
const sheet = (l, f) => { const c = mk(W, H, PIG[l]), g = c.g, w = 1020, h = 720; g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect((W - w) / 2 + 9, (H - h) / 2 + 9, w, h); g.fillStyle = '#fbfaf6'; g.fillRect((W - w) / 2, (H - h) / 2, w, h); g.save(); g.translate((W - w) / 2, (H - h) / 2); g.beginPath(); g.rect(0, 0, w, h); g.clip(); f(g, w, h); g.restore(); return c; };

/* ---------- boxes in perspective ---------- */
const CAM = (o = {}) => ({ eye: 1.7, dist: 6, f: 1100, cx: 600, hy: 260, ...o });
const pr = (C, [x, y, z]) => { const d = Math.max(.12, C.dist - z); return [C.cx + C.f * x / d, C.hy + C.f * (C.eye - y) / d]; };
const FACES = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];
function bx(g, C, o, s, yaw, k = {}) {
  const Y = yaw * Math.PI / 180, T = (k.tilt || 0) * Math.PI / 180, rot = ([x, y, z]) => { [x, y] = [x * Math.cos(T) - y * Math.sin(T), x * Math.sin(T) + y * Math.cos(T)]; return [x * Math.cos(Y) + z * Math.sin(Y), y, -x * Math.sin(Y) + z * Math.cos(Y)]; };
  const L = p => { const r = rot(p); return [r[0] + o[0], r[1] + o[1], r[2] + o[2]]; }, P = p => pr(C, L(p)), V = [];
  for (const i of [-1, 1]) for (const j of [0, 1]) for (const z of [-1, 1]) V.push([i * s[0] / 2, j * s[1], z * s[2] / 2]);
  let q = V.map(P); if (k.warp) q = k.warp(q);
  const ar = c => c.reduce((a, i, n) => { const j = c[(n + 1) % 4]; return a + q[i][0] * q[j][1] - q[j][0] * q[i][1]; }, 0), front = FACES.filter(c => ar(c) < 0), seen = new Set(); front.forEach(c => c.forEach((i, n) => seen.add([i, c[(n + 1) % 4]].sort().join())));
  if (k.ghostOnly) return { P, q, front, L };
  if (k.ext) for (const [d, col, ed] of [[[1, 0, 0], RED, [[0, 4], [1, 5], [2, 6], [3, 7]]], [[0, 0, 1], BLUE, [[0, 1], [2, 3], [4, 5], [6, 7]]]]) { const u = rot(d), vp = [C.cx - C.f * u[0] / u[2], C.hy + C.f * u[1] / u[2]]; for (const [a, b] of ed) { if (k.ext === 'own' && !seen.has([a, b].sort().join())) continue; const far = Math.hypot(vp[0] - q[a][0], vp[1] - q[a][1]) < Math.hypot(vp[0] - q[b][0], vp[1] - q[b][1]) ? a : b, near = far === a ? b : a; if (k.ext === 'own') { const e = mix(q[near], q[far], k.reach || 3.2); line(g, q[far], e, { c: col, w: 3, a: .85 }); } else line(g, q[far], vp, { c: col, w: 3, a: .85 }); } if (k.ext !== 'own') dot(g, vp, 10, col); }
  if (k.fill) front.forEach(c => poly(g, c.map(i => q[i]), k.fill, k.fa ?? 1));
  for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b) && !(k.skip || []).includes(i + '-' + (i | b))) { const vis = seen.has([i, i | b].sort().join()); if (vis) line(g, q[i], q[i | b], { w: k.w || 5, c: k.c || INK, a: k.a ?? 1 }); else if (k.hid) line(g, q[i], q[i | b], { w: (k.w || 5) * .55, c: k.c || INK, a: .5 }); }
  return { P, q, front, L };
}
const hull = P => { P = [...P].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), h = L => { const r = []; for (const p of L) { while (r.length > 1 && cr(r.at(-2), r.at(-1), p) <= 0) r.pop(); r.push(p); } r.pop(); return r; }; return [...h(P), ...h([...P].reverse())]; };

/* ---------- renders ---------- */
const host = document.createElement('div'); host.style.cssText = 'position:absolute;left:0;top:0;background:#000'; document.body.append(host);
const st = {};
async function R(kind, state, w = W, h = H) {
  const base = kind === 'head' ? { id: 'neutral', yaw: -30, pitch: 2, roll: 0, la: 62, lc: 136, soft: .1, refl: .24, planes: false, guide: false, steps: 0, back: BK.l6, lens: 24, zoom: 1, fx: 0, fy: 0 } : { id: 'sphere', yaw: -35, pitch: 20, roll: 0, la: 62, lc: 138, soft: .15, refl: .3, steps: 0, back: BK.l3, lens: 24, zoom: 1, fx: 0, fy: 0, table: true, through: false, extend: false };
  if (!st[kind]) { const d = document.createElement('div'); host.append(d); st[kind] = { d }; d.className = 'rh'; }
  const o = st[kind]; o.d.style.width = w + 'px'; o.d.style.height = h + 'px'; o.d.style.display = 'block';
  if (!o.s) o.s = Studio(o.d, { kind, compact: true, keep: true, state: { ...base, ...state } }); else o.s.set({ ...base, ...state });
  for (let i = 0; i < 400 && !o.s.ready(); i++) await new Promise(r => setTimeout(r, 25)); for (let i = 0; i < 6; i++) await new Promise(r => setTimeout(r, 8));
  o.s.now(); const c = mk(w, h); c.g.drawImage(o.s.canvas, 0, 0, w, h); return c;
}
/* a render turned into a pen drawing: outline + shadow shape */
async function trace(kind, state, k = {}) {
  const w = k.w || W, h = k.h || H, raw = { ...state, back: ['#00ff00', '#ff0000', '#0000ff'], steps: 2, soft: 0, refl: 0, guide: false };
  const cls = (cv, f) => { const d = cv.g.getImageData(0, 0, w, h).data, a = new Uint8ClampedArray(w * h * 4); for (let i = 0; i < d.length; i += 4) { a[i] = a[i + 1] = a[i + 2] = f(d[i], d[i + 1], d[i + 2]) ? 255 : 0; a[i + 3] = 255; } const m = mk(w, h); m.g.putImageData(new ImageData(a, w, h), 0, 0); const b = mk(w, h); b.g.filter = `blur(${k.blur || 3.2}px)`; b.g.drawImage(m, 0, 0); const e = b.g.getImageData(0, 0, w, h).data, o = new Float32Array(w * h); for (let i = 0; i < o.length; i++) o[i] = e[i * 4] / 255; return o; };
  const A = await R(kind, raw, w, h), dark = cls(A, (r, g, b) => b > r && b > g), sil = cls(kind === 'head' ? A : await R(kind, { ...raw, table: false }, w, h), (r, g, b) => !(g > r && g > b));
  const out = mk(w, h, k.bg || PAPER), I = out.g.getImageData(0, 0, w, h), D = I.data, rgb = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)), ink = rgb(k.c || INK), fc = rgb(k.fc || INK), lw = k.lw || 2.6;
  const con = (m, i) => { const gx = (m[i + 1] - m[i - 1]) / 2, gy = (m[i + w] - m[i - w]) / 2, gm = Math.hypot(gx, gy); return gm < .004 ? 0 : Math.max(0, Math.min(1, lw + .5 - Math.abs(m[i] - .5) / gm)); };
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, j = i * 4; const f = k.fill ? Math.max(0, Math.min(1, (dark[i] - .5) * 6 + .5)) * (k.fa ?? .86) : 0; const e = Math.max(k.noSil ? 0 : con(sil, i), k.noShadow ? 0 : con(dark, i) * (k.sa ?? 1)); for (let n = 0; n < 3; n++) { let v = D[j + n]; v = lerp(v, fc[n], f); D[j + n] = lerp(v, ink[n], e); } }
  out.g.putImageData(I, 0, 0); return out;
}
const put = (g, c, x, y, w, h) => g.drawImage(c, x, y, w || c.width, h || c.height);
/* several cells side by side */
async function row(cells, cols, bg, labels, lc) { const c = mk(W, H, bg), rows = Math.ceil(cells.length / cols), w = Math.floor(W / cols), h = Math.floor(H / rows); for (let i = 0; i < cells.length; i++) { const k = await cells[i](w, h); put(c.g, k, i % cols * w, Math.floor(i / cols) * h, w, h); if (labels?.[i]) text(c.g, labels[i], (i % cols + .5) * w, Math.floor(i / cols) * h + h - 38, { c: lc || INK, s: 38 }); } return c; }

/* ---------- lines drawn round a head (near-parallel projection, same angles as the render) ---------- */
function HP(S, w = W, h = H) { const D2 = Math.PI / 180, e = new THREE.Euler(S.pitch * D2, S.yaw * D2, -(S.roll || 0) * D2, 'ZXY'), t = Math.tan(4 * D2), D = 1.38 / t + .4; return { p: ([x, y, z]) => { const v = new THREE.Vector3(x, y, z).applyEuler(e); v.x -= S.fx || 0; v.y += .02 - (S.fy || 0); const k = h / 2 / (t * (D - v.z)) * (S.zoom || 1); return [w / 2 + v.x * k, h / 2 - v.y * k]; }, f: n => new THREE.Vector3(...n).applyEuler(e).z }; }
const B = { r: .84, y: .17, z: -.1, cut: .63 };
function around(g, P, f, n, o) { let run = [], vis = null; const flush = () => { if (run.length > 1) stroke(g, run, vis ? o : { ...o, w: (o.w || 5) * .5, a: .28 }); }; for (let i = 0; i <= n; i++) { const [p, nn] = f(i / n), v = P.f(nn) > -.02; if (vis !== null && v !== vis) { flush(); run = run.slice(-1); } vis = v; run.push(P.p(p)); } flush(); }
function ballHead(g, S, step, o = {}) {
  const P = HP(S, o.w || W, o.h || H), c = o.c || INK, w = o.lw || 6, T = 2 * Math.PI, m = o.mark || RED;
  const cen = P.p([0, B.y, B.z]), ed = P.p([0, B.y + B.r, B.z]), hh = o.h || H, rad = B.r * hh / 2 / (1.38 + .4 * .07) * (S.zoom || 1);
  ell(g, ...cen, rad, rad, 0, { turns: 1.02, w, c, drift: .004 });
  if (step > 0) for (const s of [-1, 1]) { const r = Math.sqrt(B.r ** 2 - B.cut ** 2); around(g, P, t => [[s * B.cut, B.y + r * Math.sin(t * T), B.z + r * Math.cos(t * T)], [s, 0, 0]], 80, { c: step === 1 ? m : c, w }); }
  if (step > 1) { const mm = step === 2 ? m : c; around(g, P, t => [[B.r * Math.sin(t * T), B.y, B.z + B.r * Math.cos(t * T)], [Math.sin(t * T), 0, Math.cos(t * T)]], 90, { c: mm, w }); around(g, P, t => [[0, B.y + B.r * Math.sin(t * T), B.z + B.r * Math.cos(t * T)], [0, Math.sin(t * T), Math.cos(t * T)]], 90, { c: mm, w }); }
  if (step > 2) { const mm = step === 3 ? m : c, F = (a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => a.map((v, j) => lerp(v, b[j], i / n))), fz = y => y > B.y ? B.z + Math.sqrt(Math.max(0, B.r ** 2 - (y - B.y) ** 2)) : lerp(.74, .80, Math.min(1, (B.y - y) / .5)) - Math.max(0, -.6 - y) * .1;
    stroke(g, [...F([0, B.y, .74], [0, -.42, .8]), ...F([0, -.42, .8], [0, -1, .74])].map(P.p), { c: mm, w });
    for (const y of [.77, -.42, -1]) { const hw = y === -1 ? .2 : y > .5 ? .34 : .4, z = y > .5 ? fz(y) : y === -1 ? .74 : .8; const arc = Array.from({ length: 21 }, (_, i) => { const u = i / 10 - 1; return P.p([u * hw, y, z - (y === -1 ? .06 : .16) * u * u]); }); stroke(g, arc, { c: mm, w }); }
    for (const s of [-1, 1]) { if (P.f([s, 0, .45]) < -.05) continue; const J = [[s * B.cut, -.12, .04], [s * .56, -.55, .0], [s * .52, -.66, .06], [s * .2, -1, .68]]; stroke(g, J.map(P.p), { c: mm, w }); }
    if (Math.abs(S.yaw) > 15) { const s = S.yaw < 0 ? 1 : -1; around(g, P, t => [[s * (B.cut + .02), -.12 + .27 * Math.sin(t * T), -.08 + .14 * Math.cos(t * T)], [s, 0, 0]], 40, { c: mm, w: w * .8 }); } }
}

/* ---------- figures ---------- */
const GB = [PAPER, INK, RED, BLUE], G0 = { push: .85, sh: 8, hip: -8, st: 3, plumb: 0, back: GB };
async function GS(state, w = W, h = H, bg) { const d = document.createElement('div'); d.className = 'rh'; d.style.width = w + 'px'; d.style.height = h + 'px'; host.append(d); const x = Gesture(d, { ...G0, ...state, back: bg ? [bg, INK, RED, BLUE] : GB }, () => {}); x.now(); const c = mk(w, h); c.g.drawImage(x.canvas, 0, 0, w, h); x.stop(); d.remove(); return c; }
