/* The flat figures: a perspective scene and a gesture mannequin, drawn on a canvas.
   Each takes (el, state, hooks) and returns {state, draw(), stop()} like Studio does, so the page can drive them all the same way. */
{
const D = Math.PI / 180, lerp = (a, b, t) => a + (b - a) * t;
function board(el, S, paint, ontouch, drag) {
  el.innerHTML = '<div class="stage"><canvas class="gl" tabindex="0" role="img"></canvas></div>';
  const cv = el.querySelector('canvas'), g = cv.getContext('2d'); let raf = 0, dead = false;
  const now = () => { raf = 0; if (dead) return; const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(devicePixelRatio || 1, 2); if (!w) return;
    if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
    g.setTransform(r, 0, 0, r, 0, 0); g.fillStyle = S.back[0]; g.fillRect(0, 0, w, h); g.lineCap = g.lineJoin = 'round'; paint(g, w, h, S); };
  const draw = () => { raf ||= requestAnimationFrame(now); }, ro = new ResizeObserver(draw); ro.observe(cv);
  let x, y, on = false;
  cv.addEventListener('pointerdown', e => { if (e.button) return; on = true; x = e.clientX; y = e.clientY; cv.setPointerCapture(e.pointerId); ontouch(); });
  cv.addEventListener('pointermove', e => { if (!on) return; drag(e.clientX - x, e.clientY - y, S); x = e.clientX; y = e.clientY; draw(); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { on = false; });
  cv.addEventListener('keydown', e => { const k = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (k) { e.preventDefault(); ontouch(); drag(...k, S); draw(); } });
  return { state: S, draw, now, canvas: cv, stop() { dead = true; ro.disconnect(); cancelAnimationFrame(raf); el.replaceChildren(); } };
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------- perspective: one viewer, a few boxes on a floor ---------- */
window.Perspective = function (el, S, ontouch) {
  const paint = (g, w, h) => {
    const ink = S.back[1], red = S.back[2], blue = S.back[3], big = Math.min(w, h * 1.15) * .30 * S.size, f = big * S.dist, cx = w / 2, mid = h * .5;
    const eyeY = mid - (S.eye - S.cy) * big;                       // the horizon on the page
    const P = ([x, y, z]) => { const d = Math.max(.15, S.dist - z); return [cx + f * x / d, eyeY + f * (S.eye - y) / d]; };
    const ln = (a, b, c, lw = 2, dash, al = 1) => { if (al <= .01) return; g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = lw; g.setLineDash(dash || []); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; };
    const box = (o, s, yaw, tilt = 0, main) => {
      const Y = yaw * D, T = tilt * D, rot = ([x, y, z]) => { [y, z] = [y * Math.cos(T) - z * Math.sin(T), y * Math.sin(T) + z * Math.cos(T)]; return [x * Math.cos(Y) + z * Math.sin(Y), y, -x * Math.sin(Y) + z * Math.cos(Y)]; };
      const lift = (Math.abs(Math.cos(T)) * s[1] + Math.abs(Math.sin(T)) * s[2]) / 2;
      const v = []; for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) { const p = rot([i * s[0] / 2, j * s[1] / 2, k * s[2] / 2]); v.push([p[0] + o[0], p[1] + o[1] + lift, p[2] + o[2]]); }
      const F = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]], q = v.map(P), seen = new Set();
      if (v.some(p => S.dist - p[2] < .3)) return;
      const area = c => c.reduce((a, i, n) => { const j = c[(n + 1) % 4]; return a + q[i][0] * q[j][1] - q[j][0] * q[i][1]; }, 0);
      const front = F.filter(c => area(c) < 0);
      if (main && S.ext > .01) for (const [d, col, ed] of [[[1, 0, 0], red, [[0, 4], [1, 5], [2, 6], [3, 7]]], [[0, 0, 1], blue, [[0, 1], [2, 3], [4, 5], [6, 7]]]]) {
        const u = rot(d), far = 1e4; let vp = Math.abs(u[2]) > .004 ? [cx - f * u[0] / u[2], eyeY + f * u[1] / u[2]] : null;
        for (const [a, b] of ed) { if (vp) { const e = Math.hypot(vp[0] - q[a][0], vp[1] - q[a][1]) < Math.hypot(vp[0] - q[b][0], vp[1] - q[b][1]) ? b : a; ln(q[e], vp, col, 1.6, [], S.ext * .9); } else { const dx = q[b][0] - q[a][0], dy = q[b][1] - q[a][1]; ln([q[a][0] - dx * far, q[a][1] - dy * far], [q[a][0] + dx * far, q[a][1] + dy * far], col, 1.6, [], S.ext * .9); } }
        if (vp) { g.globalAlpha = S.ext; g.fillStyle = col; g.beginPath(); g.arc(vp[0], vp[1], 7, 0, 7); g.fill(); g.globalAlpha = 1; }
      }
      for (const c of front) { g.beginPath(); c.forEach((i, n) => n ? g.lineTo(...q[i]) : g.moveTo(...q[i])); g.closePath(); g.fillStyle = S.back[0]; g.globalAlpha = main ? .9 : 1; g.fill(); g.globalAlpha = 1; c.forEach((i, n) => seen.add([i, c[(n + 1) % 4]].sort().join())); }
      for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) { const k = [i, i | b].sort().join(); if (seen.has(k)) ln(q[i], q[i | b], ink, main ? 3.4 : 2.4); else if (main) ln(q[i], q[i | b], ink, 1.4, [4, 6], .55); }
      if (main && S.diag > .01) for (const c of front) if (Math.abs(rot([0, 1, 0])[1]) > .9 && !(c.includes(2) && c.includes(3) && c.includes(6)) && !(c.includes(0) && c.includes(1) && c.includes(4))) {      // walls only
        const A = i => q[c[i]], M = (() => { const [a, b, cc, d] = [A(0), A(1), A(2), A(3)], k = (a[0] - cc[0]) * (b[1] - d[1]) - (a[1] - cc[1]) * (b[0] - d[0]), t = ((a[0] - b[0]) * (b[1] - d[1]) - (a[1] - b[1]) * (b[0] - d[0])) / k; return [a[0] + t * (cc[0] - a[0]), a[1] + t * (cc[1] - a[1])]; })();
        ln(A(0), A(2), red, 1.8, [], S.diag); ln(A(1), A(3), red, 1.8, [], S.diag);
        const ys = c.map(i => q[i][1]), slope = (a, b) => (x) => a[1] + (b[1] - a[1]) * (x - a[0]) / ((b[0] - a[0]) || 1e-6), s0 = [...c].sort((a, b) => q[a][0] - q[b][0]), l = s0.slice(0, 2).sort((a, b) => q[a][1] - q[b][1]), r = s0.slice(2).sort((a, b) => q[a][1] - q[b][1]);
        ln([M[0], slope(q[l[0]], q[r[0]])(M[0])], [M[0], slope(q[l[1]], q[r[1]])(M[0])], blue, 3, [], S.diag);
      }
    };
    /* floor */
    g.save(); g.beginPath(); g.rect(0, eyeY, w, h); g.clip(); for (let i = -9; i <= 9; i++) { const n = S.dist - .5; ln(P([i, 0, n]), P([i, 0, -60]), ink, 1, [], .16); } for (let z = -30; z < S.dist - .5; z += z < -8 ? 4 : 1) ln(P([-40, 0, z]), P([40, 0, z]), ink, 1, [], .16); g.restore();
    ln([0, eyeY], [w, eyeY], red, 2.4);
    if (S.others > .01) { g.globalAlpha = 1; const all = [[[-2.0, 0, -2.4], [1, .8, 1.2], S.turn * .4 + 20], [[2.1, 0, -3.2], [.9, 2.7, .9], S.turn * .6 - 28], [[1.55, 0, .1], [.55, .4, .55], S.turn + 52]]; for (const [o, s, y] of all) box(o, s, y); }
    if (S.stack > .01) for (const y of [1.65, 3.3]) box([0, y * S.stack, 0], [1.5, 1, 1.1], S.turn, 0, false);
    box([0, 0, 0], [1.5, 1, 1.1], S.turn, S.tilt, true);
    g.fillStyle = red; g.font = '600 15px "Open Sans", system-ui, sans-serif'; g.textBaseline = 'bottom'; if (eyeY > 24 && eyeY < h - 10) g.fillText('Your eye level', 18, eyeY - 7);
  };
  return board(el, S, paint, ontouch, (dx, dy) => { S.turn = ((S.turn + dx * .4 + 540) % 360) - 180; S.eye = clamp(S.eye + dy * .012, .06, 4.4); });
};

/* ---------- gesture: a figure hung on one curve ---------- */
window.Gesture = function (el, S, ontouch) {
  const paint = (g, w, h) => {
    const ink = S.back[1], red = S.back[2], blue = S.back[3], H = Math.min(h * .80, w * 1.12), X = w / 2, Y = (h - H) * .46, k = S.push;
    const at = t => [X + H * k * (.155 * Math.sin(Math.PI * t) + .055 * Math.sin(2 * Math.PI * t)), Y + H * t], tan = t => { const a = at(t - .01), b = at(t + .01); return Math.atan2(b[0] - a[0], b[1] - a[1]); };
    const loc = (c, a, x, y) => [c[0] + H * (x * Math.cos(a) + y * Math.sin(a)), c[1] + H * (-x * Math.sin(a) + y * Math.cos(a))];
    const curve = (p, col, lw, al = 1) => { g.globalAlpha = al; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(...p[0]); p.length === 3 ? g.quadraticCurveTo(...p[1], ...p[2]) : p.length === 4 ? g.bezierCurveTo(...p[1], ...p[2], ...p[3]) : p.slice(1).forEach(q => g.lineTo(...q)); g.stroke(); g.globalAlpha = 1; };
    const tube = (p, t, al) => { if (al <= .01) return; g.globalAlpha = al; g.lineCap = 'round'; for (const [c, lw] of [[ink, t * H + 5], [S.back[0], t * H]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(...p[0]); g.quadraticCurveTo(...p[1], ...p[2]); g.stroke(); } g.globalAlpha = 1; };
    const egg = (c, a, rx, ry, al) => { if (al <= .01) return; g.save(); g.translate(...c); g.rotate(-a); g.beginPath(); g.ellipse(0, 0, rx * H, ry * H, 0, 0, 7); g.globalAlpha = al; g.fillStyle = S.back[0]; g.fill(); g.strokeStyle = ink; g.lineWidth = 3.4; g.stroke(); g.beginPath(); g.ellipse(0, 0, rx * H * .28, ry * H, 0, -Math.PI / 2, Math.PI / 2, k < 0); g.lineWidth = 1.5; g.globalAlpha = al * .6; g.stroke(); g.restore(); };
    const m = clamp(S.st, 0, 1), lines = clamp(S.st - 1, 0, 1), limb = clamp(S.st - 2, 0, 1);
    const rib = at(.265), pel = at(.485), side = clamp(k * 4, -1, 1), ra = tan(.27) * .3 - S.sh * D * side, pa = tan(.485) * .3 - S.hip * D * side, sL = loc(rib, ra, -.098, -.062), sR = loc(rib, ra, .098, -.062), hL = loc(pel, pa, -.052, .02), hR = loc(pel, pa, .052, .02), foot = at(1);
    const kk = clamp(Math.abs(k), 0, 1.6), dir = k < 0 ? -1 : 1, W = dir > 0 ? [hR, hL] : [hL, hR];                  // standing leg first
    const mix = (a, b) => [a[0] + (b[0] - a[0]) / 2, a[1] + (b[1] - a[1]) / 2];
    const free = [X + dir * -H * (.09 + .15 * kk), Y + H * (.995 - .03 * kk)], kneeF = mix(W[1], free); kneeF[0] -= dir * H * .05 * kk; kneeF[1] -= H * .02;
    const kneeW = mix(W[0], foot); kneeW[0] += dir * H * .045 * kk;
    const A = dir > 0 ? [sL, sR] : [sR, sL], up = [A[0][0] - dir * H * (.03 + .16 * kk), A[0][1] + H * (.34 - .40 * kk)], elbU = [A[0][0] - dir * H * (.04 + .10 * kk), A[0][1] + H * .15], low = [A[1][0] + dir * H * (.02 + .10 * kk), A[1][1] + H * (.36 - .08 * kk)], elbL = [A[1][0] + dir * H * (.03 + .09 * kk), A[1][1] + H * .16];
    tube([W[1], kneeF, free], .052, limb); tube([W[0], kneeW, foot], .056, limb); tube([A[0], elbU, up], .036, limb);
    const wedge = (c, s) => { if (limb <= .01) return; g.globalAlpha = limb; g.beginPath(); g.moveTo(c[0] - s * H * .012, c[1] - H * .022); g.lineTo(c[0] + s * H * .075, c[1] + H * .03); g.lineTo(c[0] - s * H * .026, c[1] + H * .03); g.closePath(); g.fillStyle = S.back[0]; g.fill(); g.strokeStyle = ink; g.lineWidth = 3; g.stroke(); g.globalAlpha = 1; };
    wedge(foot, dir); wedge(free, -dir);
    if (limb > .01) { curve([at(.13), at(.17), at(.21)], ink, H * .045 + 5, limb); curve([at(.13), at(.17), at(.21)], S.back[0], H * .045, limb); }
    egg(rib, ra, .092, .112, m); egg(pel, pa, .078, .060, m); tube([A[1], elbL, low], .036, limb); for (const c of [up, low]) egg(c, 0, .021, .024, limb);
    egg(at(.062), tan(.08), .046, .062, m);
    const pts = []; for (let t = 0; t <= 1.001; t += .02) pts.push(at(t)); curve(pts.length === 3 ? pts : [...pts, pts.at(-1)], red, 5 - 1.5 * m, 1 - .35 * limb);
    if (lines > .01) for (const [a, b] of [[sL, sR], [hL, hR]]) { const x = (b[0] - a[0]), y = b[1] - a[1], e = a === sL ? .35 : .9; curve([[a[0] - x * e, a[1] - y * e], [b[0] + x * e, b[1] + y * e]], blue, 4, lines); }
    if (S.plumb > .01) { g.setLineDash([5, 7]); curve([[foot[0], Y - 6], [foot[0], Y + H]], blue, 1.8, S.plumb); g.setLineDash([]); }
  };
  return board(el, S, paint, ontouch, (dx, dy) => { S.push = clamp(S.push + dx * .006, -1.6, 1.6); S.sh = clamp(S.sh + dy * .12, -28, 28); });
};
}
