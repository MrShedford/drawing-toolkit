{
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const EX = {}, SEQ = [];                                                     // every exercise by id, and the reading order
SEQ.push({ id: 'start', t: 'Before you start' });
COURSE.forEach((l, i) => { l.no = i + 1; SEQ.push({ id: l.id, l, k: 'read', t: `Lesson ${l.no}: ${l.title}` }, { id: l.id + '-homework', l, k: 'hw', t: `Lesson ${l.no}: Homework` }); l.ex.forEach(e => { e.l = l; EX[e.id] = e; SEQ.push({ id: e.id, l, k: 'ex', e, t: e.name }); }); });
EX[CHALLENGE.id] = CHALLENGE; SEQ.push({ id: CHALLENGE.id, t: CHALLENGE.name });
const onc = h => { const v = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2] > .19 ? '#000' : '#fff'; };
const pages = n => n + (n === 1 ? ' page' : ' pages'), COVER = { lines: 'lanes-4', boxes: 'nine-page', forms: 'read-forms-2', figure: 'poses-3', head: 'read-head-2', light: 'shapes-3' };
const img = (n, alt, lazy = true) => `<img src="pic/${n}.webp" alt="${esc(alt)}" width="1200" height="800"${lazy ? ' loading="lazy"' : ''}>`;

/* ---------- pages ticked off: how many per exercise, kept in this browser ---------- */
const KEY = 'drawing-lessons-1'; let done = {};
try { done = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch {}
const say = t => { $('note').textContent = t; $('note').hidden = !t; };
const count = e => Math.max(0, Math.min(e.n, done[e.id] | 0)), full = e => count(e) >= e.n;
function save() { try { localStorage.setItem(KEY, JSON.stringify(done)); say(''); } catch { say('Your browser is blocking storage, so ticks won’t be kept after you close this page.'); } }
addEventListener('storage', e => { if (e.key === KEY) { try { done = JSON.parse(e.newValue || '{}') || {}; } catch {} paint(); } });   // keep other open tabs in step

/* ---------- pieces ---------- */
const ticks = e => `<div class="tk" data-ex="${e.id}">${Array.from({ length: e.n }, (_, i) => `<label><input type="checkbox" data-i="${i}"${i < count(e) ? ' checked' : ''}>Page ${i + 1}</label>`).join('')}</div>`;
const state = e => `<span data-st="${e.id}"${full(e) ? ' class="all"' : ''}>${full(e) ? 'Done' : count(e) ? `${count(e)} of ${pages(e.n)}` : pages(e.n)}</span>`;
function paint() {                                                           // update ticks in place, wherever they show
  document.querySelectorAll('.tk').forEach(t => { const n = count(EX[t.dataset.ex]); t.querySelectorAll('input').forEach((x, i) => { x.checked = i < n; }); });
  document.querySelectorAll('[data-st]').forEach(s => { s.outerHTML = state(EX[s.dataset.st]); }); warm(); cont();
}
const toolLink = (t, from) => t ? `<a class="btn lt" href="#${t[0]}?${new URLSearchParams({ ...t[1], from })}">Open this in ${t[0] === 'faces' ? 'Faces' : 'Objects'}</a>` : '';
const block = (pic, h, html, t, from, i) => `<section class="b">${img(pic, h, i > 0)}<div class="tx"><h2>${h}</h2><div>${html}</div>${toolLink(t, from)}</div></section>`;
const toc = (l, id) => `<details class="toc" ${matchMedia('(min-width:941px)').matches ? 'open' : ''}><summary>Lesson ${l.no}: ${l.title}</summary><ul>${[[l.id, 'Read this first', ''], [l.id + '-homework', 'Homework', ''], ...l.ex.map(e => [e.id, e.name, state(e)])].map(([i, t, s]) => `<li><a href="#${i}"${i === id ? ' aria-current="page"' : ''}>${t}${s}</a></li>`).join('')}</ul></details>`;
const nav = id => { const i = SEQ.findIndex(s => s.id === id), a = SEQ[i - 1], b = SEQ[i + 1]; return `<nav class="nx" aria-label="Previous and next">${a ? `<a href="#${a.id}">Back: ${a.t}</a>` : ''}${b ? `<a href="#${b.id}">Next: ${b.t}</a>` : '<a href="#">All lessons</a>'}</nav>`; };
const frame = (s, body) => `<div class="wrap">${s.l ? toc(s.l, s.id) : '<div></div>'}<article class="art">${body}${nav(s.id)}</article></div>`;

/* ---------- pages ---------- */
const V = {
  home: () => `<section class="hello"><h1 tabindex="-1">Drawing Fundamentals</h1><p>Six lessons done with pen and paper, and two practice tools to draw from. Each lesson sets a fixed number of pages. Fill them, tick them off and move on.</p><a class="btn" id="cont" href="#start"></a></section>
   <div class="tools"><a href="#faces" style="--c:#7d8c68;--on:#000">${img('shapes-1', 'A plaster head lit from one side', false)}<div><h2>Faces</h2><p>Twelve heads to turn, light and simplify.</p></div></a><a href="#objects" style="--c:#b9684a;--on:#000">${img('two-1', 'A block, a cylinder and a ball on a table', false)}<div><h2>Objects</h2><p>Spheres, cubes, cones and small set-ups, under the same movable light.</p></div></a></div>
   <section class="warm" id="warm" hidden></section>
   <section class="sec"><h2>Lessons</h2><ol class="les">${COURSE.map(l => `<li><a href="#${l.id}" tabindex="-1" aria-hidden="true">${img(COVER[l.id], '')}</a><h3><a href="#${l.id}">${l.no}. ${l.title}</a></h3><p>${l.blurb}</p><ul>${l.ex.map(e => `<li><a href="#${e.id}">${e.name}</a>${state(e)}</li>`).join('')}</ul></li>`).join('')}</ol></section>
   <section class="sec"><h2>Then, 50 heads</h2><p style="max-width:34em">${CHALLENGE.sum} Start it once Lesson 6 is done. <a href="#fifty">See the challenge</a></p></section>
   <p class="foot">Ticks are kept in this browser. Laid out the way <a href="https://drawabox.com/lessons" target="_blank" rel="noopener">Drawabox</a> lays out its lessons, with different exercises, writing and pictures. Heads are based on the public-domain MakeHuman model.</p>`,
  start: s => `<article class="art" style="max-width:1060px;margin:auto;padding:clamp(12px,3vw,40px) var(--gut) 0"><h1 tabindex="-1">Before you start</h1><p class="lead">How each lesson works, and four rules that make it worth doing. The rules are borrowed from Drawabox.</p>
   <section class="p"><h2>How a lesson runs</h2><ol><li>Read the opening page. It’s short, and it’s the only theory.</li><li>Look at the homework page to see what’s set.</li><li>Open each exercise, follow the steps, and fill the pages on paper.</li><li>Tick pages off as you fill them. When they’re all ticked, go to the next lesson.</li></ol></section>
   <section class="p"><h2>Do the pages that are set, then stop</h2><p>Two pages means two. Repeating an exercise until it’s perfect mostly teaches you to dread it. It’ll come round again in warm-ups, and it’ll be better by then.</p></section>
   <section class="p"><h2>Take your time over each one</h2><p>Finished doesn’t mean mastered. It means you understood what the exercise wanted and gave each mark your best go. There’s no deadline.</p></section>
   <section class="p"><h2>Warm up with old exercises</h2><p>Start each sitting with 10 to 15 minutes of two or three exercises you’ve already finished. You don’t need a full page. Once you’ve ticked some off, the Lessons page picks them for you.</p></section>
   <section class="p"><h2>Spend half your time drawing for fun</h2><p>For every hour of exercises, spend an hour drawing whatever you like, however badly it goes. This isn’t a reward for later. It’s half the course.</p></section>${nav(s.id)}</article>`,
  read: s => frame(s, `<h1 tabindex="-1">${s.l.title}</h1><p class="lead">${s.l.blurb} You’ll need ${s.l.tool}.</p>${s.l.read.map(([h, t, tl], i) => block(`read-${s.l.id}-${i + 1}`, h, t, tl, s.id, i)).join('')}`),
  hw: s => frame(s, `<h1 tabindex="-1">Homework</h1><p class="lead">${pages(s.l.ex.reduce((a, e) => a + e.n, 0)).replace(/^./, c => c)} in all, in this order. Each exercise has its own instructions.</p><ol class="hwl">${s.l.ex.map(e => `<li><div><h2><a href="#${e.id}">${e.name}</a></h2><p>${e.sum}</p></div>${ticks(e)}</li>`).join('')}</ol>
   <section class="p"><h2>Before you begin</h2><ul><li>Read an exercise all the way through before you draw anything.</li><li>Do the set number of pages, then stop, even if you’re not happy with them.</li><li>Spread it over several sittings. A tired page doesn’t teach you much.</li></ul></section>`),
  ex: s => { const e = s.e; return frame(s, `<h1 tabindex="-1">${e.name}</h1><p class="lead">${e.lead}</p>
   ${e.steps.map(([h, t, tl], i) => block(`${e.id}-${i + 1}`, `Step ${i + 1}: ${h}`, t, tl, e.id, i)).join('')}
   <section class="p"><h2>Why do this</h2>${e.why}</section><section class="p"><h2>What to aim for, in this order</h2><ol>${e.aims.map(a => `<li>${a}</li>`).join('')}</ol></section>
   <section class="part"><h2>Common mistakes</h2>${e.wrong.map(([h, t], i) => block(`${e.id}-m${i + 1}`, h, t, null, e.id, 1)).join('')}</section>
   <section class="part"><h2>What a page looks like</h2><figure class="eg">${img(e.id + '-page', 'Example page for ' + e.name)}<figcaption>${e.page}</figcaption></figure></section>
   <section class="hw"><h2>Homework: ${pages(e.n)}</h2><p>Tick each page when it’s full.</p>${ticks(e)}</section>${e.more.length ? `<section class="p"><h2>Go further</h2><ul>${e.more.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul></section>` : ''}`); },
  fifty: s => `<article class="art" style="max-width:1060px;margin:auto;padding:clamp(12px,3vw,40px) var(--gut) 0"><h1 tabindex="-1">50 heads</h1><p class="lead">Ten pages of five heads, two values only, about ten minutes a head. Spread it over weeks and do it alongside other things.</p>
   <section class="p"><h2>For each head</h2><ol><li>Open Faces and press <b>Random setup</b>. Take what you’re given, awkward angles included.</li><li>Build the ball, jaw and centre line lightly.</li><li>Draw the border of the shadow and fill it flat.</li><li>Press <b>Two values</b> and compare. Write down the one thing that’s furthest out, then go on to the next head.</li></ol><p><a class="btn" href="#faces">Open Faces</a></p></section>
   <section class="p"><h2>Why fifty</h2><p>Around the twentieth you stop thinking about the steps and start seeing the shapes. Keep the first page, and put it next to the last one when you finish.</p></section>
   <section class="part"><h2>What a page looks like</h2><figure class="eg">${img('fifty-page', 'Example page of five heads')}</figure></section>
   <section class="hw"><h2>Ten pages</h2><p>Tick each page when it has five heads on it.</p>${ticks(CHALLENGE)}</section>${nav(s.id)}</article>` };
function warm() { const w = $('warm'); if (!w) return; const d = Object.values(EX).filter(e => e.l && full(e)); w.hidden = !d.length; if (!d.length) return; if (!w.pick || w.pick.some(e => !full(e)) || w.pick.length < Math.min(3, d.length)) w.pick = [...d].sort(() => Math.random() - .5).slice(0, 3);
  w.innerHTML = `<h2>Warm up first, 10 to 15 minutes</h2><ul>${w.pick.map(e => `<li><a href="#${e.id}">${e.name}</a></li>`).join('')}</ul>${d.length > 3 ? '<div><button type="button" class="btn" id="again">Pick others</button></div>' : ''}`; if ($('again')) $('again').onclick = () => { w.pick = null; warm(); $('again')?.focus(); }; }
function cont() { const a = $('cont'); if (!a) return; const all = COURSE.flatMap(l => l.ex), any = all.some(count), n = all.find(e => !full(e)) || (full(CHALLENGE) ? null : CHALLENGE); a.href = '#' + (!any ? 'start' : n ? n.id : 'fifty'); a.textContent = !any ? 'Before you start' : n ? 'Continue: ' + n.name : 'All done'; }

/* ---------- practice tools ---------- */
let live = null, last = {}; try { last = JSON.parse(localStorage.getItem(KEY + '-tools') || '{}') || {}; } catch {}
function openTool(id, qs) {
  const kind = id === 'faces' ? 'head' : 'form', q = Object.fromEntries(new URLSearchParams(qs || '')), from = SEQ.find(s => s.id === q.from); delete q.from; const asked = Object.keys(q).length;
  const st = {}, ok = ['id', 'yaw', 'pitch', 'roll', 'la', 'lc', 'soft', 'refl', 'planes', 'guide', 'steps', 'lens', 'zoom', 'fx', 'fy', 'table', 'through', 'extend']; for (const k of ok) if (k in q) st[k] = q[k] === 'true' ? true : q[k] === 'false' ? false : k === 'id' ? q[k] : +q[k] || 0;
  if (!Studio[kind === 'head' ? 'HEADS' : 'FORMS'].some(x => x[0] === (st.id || 'neutral')) && kind === 'head') delete st.id; if (kind === 'form' && !Studio.FORMS.some(x => x[0] === st.id)) delete st.id;
  $('tool').innerHTML = `<h1 tabindex="-1" style="position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden">${id === 'faces' ? 'Faces' : 'Objects'}</h1><div style="height:100%"></div>`;
  const box = $('tool').lastChild; if (!self.THREE) { box.innerHTML = '<p style="padding:40px var(--gut)">The 3D library didn’t load. Reload the page to try again.</p>'; return; }
  live = Studio(box, { kind, state: asked ? st : last[id] || {}, onchange: s => { if (s.fx || s.fy) { s.fx = s.fy = 0; } last[id] = { ...s }; try { localStorage.setItem(KEY + '-tools', JSON.stringify(last)); } catch {} } });
  if (from) box.querySelector('.stage').insertAdjacentHTML('beforeend', `<a class="backto" href="#${from.id}">Back to ${esc(from.t)}</a>`);
}

/* ---------- moving about ---------- */
let first = true;
function route() {
  const [id, qs] = location.hash.slice(1).split('?'), tool = id === 'faces' || id === 'objects', s = SEQ.find(x => x.id === id), r = document.documentElement.style, c = s?.l?.c || s?.id === 'fifty' && '#7d8c68' || '#7d8c68';
  live?.stop(); live = null; r.setProperty('--c', c); r.setProperty('--on', onc(c)); $('tool').hidden = !tool; $('page').hidden = tool; $('tool').replaceChildren();
  if (tool) openTool(id, qs); else { $('page').innerHTML = s ? V[s.k || s.id](s) : V.home(); warm(); cont(); }
  document.querySelectorAll('.top nav a').forEach(a => { (tool ? a.dataset.n === id : a.dataset.n === '') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  document.title = (tool ? (id === 'faces' ? 'Faces' : 'Objects') + ' – ' : s ? s.t + ' – ' : '') + 'Drawing Fundamentals';
  if (!first) { scrollTo(0, 0); document.querySelector('main:not([hidden]) h1')?.focus({ preventScroll: true }); } first = false;
}
addEventListener('hashchange', route);
document.addEventListener('change', e => { const t = e.target.closest?.('.tk'); if (!t) return; const id = t.dataset.ex, i = +e.target.dataset.i; done[id] = e.target.checked ? i + 1 : i; save(); paint(); });
route();
}
