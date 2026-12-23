/* The 3D practice tools: a head (or simple forms) you turn under a light you move.
   Studio(el, {kind:'head'|'form', compact:true|false}) builds one into el and returns {stop, set, snap}.
   Needs three.min.js (r160) loaded first. Head shapes are blended from the CC0 MakeHuman base mesh:
   heads/topology.json holds the shared triangles, heads/<id>.json one head each. */
{
const HEADS = [
  ['neutral', 'Neutral'], ['woman-a', 'Woman, full lips'], ['man-a', 'Man, broad nose'], ['woman-b', 'Woman, wide cheekbones'],
  ['man-b', 'Man, flat brow'], ['woman-c', 'Woman, narrow nose'], ['man-c', 'Man, square jaw'], ['old-woman', 'Older woman'],
  ['old-man', 'Older man'], ['child', 'Child'], ['full', 'Full face'], ['lean', 'Lean face']];
const FORMS = [['sphere', 'Sphere'], ['cube', 'Cube'], ['cylinder', 'Cylinder'], ['cone', 'Cone'], ['box', 'Long box'], ['egg', 'Egg'], ['pyramid', 'Pyramid'], ['wedge', 'Wedge'], ['capsule', 'Capsule'], ['ring', 'Ring'], ['bowl', 'Bowl'], ['steps', 'Steps'], ['arch', 'Arch'], ['still', 'Three forms'], ['tower', 'Stacked blocks'], ['group', 'Ball, cube and cone'], ['pots', 'Bowl and eggs']];
const VIEWS = { head: [['Front', 0, 0, 0], ['Three-quarter', -38, 4, 0], ['Side', -90, 0, 0], ['From below', -24, -30, 0], ['From above', -24, 32, 0], ['Tilted', -28, 8, 16]],
  form: [['Three-quarter', -35, 24, 0], ['Front', 0, 12, 0], ['High', -30, 52, 0], ['Low', -40, 6, 0]] };
/* light: angle from the viewer's eye line (0 = behind you, 90 = straight from the side, 180 = behind the subject), then compass direction */
const LIGHTS = [['Three-quarter', 52, 142], ['Rembrandt', 70, 134], ['Side', 90, 178], ['Overhead', 80, 90], ['Front', 14, 90], ['From below', 70, 270], ['Rim', 114, 155]];
const BACK = { sage: ['#7d8c68', '#fffbee', '#27301b'], clay: ['#b9684a', '#fff3e6', '#4e1c0e'], slate: ['#4b5f78', '#fbfaf5', '#141d2b'], grey: ['#8d8f92', '#f7f5f1', '#232326'], white: ['#ffffff', '#fbfaf7', '#4a4a50'], dark: ['#0d0d0f', '#f6f0e6', '#040405'] };
const RED = 0xf0472b, D2R = Math.PI / 180;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------- loading ---------- */
const files = {};
const get = u => files[u] ??= fetch(u).then(r => { if (!r.ok) throw r; return r.json(); }).catch(e => { delete files[u]; throw e; });
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const topology = async () => { const j = await get('heads/topology.json'); j.idx ??= new Uint16Array(bytes(j.t).buffer); return j; };
async function headMesh(id) {
  const [T, j] = await Promise.all([topology(), get(`heads/${id}.json`)]);
  if (j.geo) return j.geo;
  const un = s => { const a = new Int16Array(bytes(s).buffer), o = new Float32Array(a.length); for (let i = 0; i < a.length; i++) o[i] = a[i] / 10000; return o; };
  const P = un(j.p), F = un(j.f), ao = bytes(j.ao);
  const smooth = new THREE.BufferGeometry();
  smooth.setAttribute('position', new THREE.BufferAttribute(P, 3));
  smooth.setAttribute('ao', new THREE.BufferAttribute(ao, 1, true));
  smooth.setIndex(new THREE.BufferAttribute(T.idx, 1)); smooth.computeVertexNormals();
  // planes: each polygon is one flat facet with a single direction
  const pos = [], nor = [], lp = [], at = i => new THREE.Vector3(F[i * 3], F[i * 3 + 1], F[i * 3 + 2]);
  for (const q of T.polys) {
    const v = q.map(at), n = new THREE.Vector3(); v.forEach((a, i) => n.add(a.clone().cross(v[(i + 1) % v.length]))); n.normalize();
    for (let i = 1; i < v.length - 1; i++) for (const a of [v[0], v[i], v[i + 1]]) { pos.push(a.x, a.y, a.z); nor.push(n.x, n.y, n.z); }
    v.forEach((a, i) => { const b = v[(i + 1) % v.length]; if (q[i] < q[(i + 1) % v.length]) lp.push(a.x, a.y, a.z, b.x, b.y, b.z); });
  }
  const flat = new THREE.BufferGeometry(); flat.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); flat.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); withAo(flat);
  const edges = new THREE.BufferGeometry(); edges.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  return j.geo = { smooth, flat, edges, lm: j.lm };
}

/* ---------- one material that shades like a value study ---------- */
function material(U) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao;varying float vAo;varying vec3 vP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAo=ao;vP=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vAo;varying vec3 vP;uniform vec3 uLit,uDark,uL;uniform float uRefl,uSoft,uGuide,uSteps,uFloor;uniform vec4 uY;uniform vec2 uY2;
float ln(float d,float w){return 1.-smoothstep(.6,1.6,abs(d)/max(fwidth(d),1e-5)/w);}`)
      .replace('#include <dithering_fragment>', `
float k=reflectedLight.directDiffuse.r;if(uFloor>.5)k=clamp(k/max(uL.y*.0+abs(dot(normalize(normal),uL)),.02),0.,1.);                      // light that arrives, 0 to 1, shadows included
vec3 nn=normalize(normal);
float key=smoothstep(0.,mix(.62,1.,uSoft),k+.0)*.55+k*.45;
float bounce=uRefl*(.30+.70*clamp(dot(nn,-uL)*.5+.5,0.,1.))*mix(.25,1.,vAo)*mix(1.,.3,smoothstep(.1,-.5,uL.z));
float val=clamp(key*mix(.8,1.,vAo)+bounce*(1.-key*.8),0.,1.);
if(uSteps>2.5)val=k<.10?.10:(k<.62?.55:.97); else if(uSteps>1.5)val=k<.10?.12:.95;
if(uFloor>.5){float bz=smoothstep(.1,.9,k);val=max(bz,uSteps>1.5?0.:uRefl*.55);}
vec3 col=mix(uDark,uLit,val);
if(uGuide>.5){float g=0.;
 g=max(g,ln(vP.x,1.4)*step(-.35,vP.z)*step(uY.w-.02,vP.y));
 float f=step(.0,vP.z)*step(uY.w-.12,vP.y);
 g=max(g,ln(vP.y-uY.x,1.2)*f);g=max(g,ln(vP.y-uY.y,1.2)*f);g=max(g,ln(vP.y-uY.z,1.2)*f);g=max(g,ln(vP.y-uY2.x,1.)*f*.65);g=max(g,ln(vP.y-uY2.y,1.)*f*.65);
 col=mix(col,vec3(.94,.24,.13),g);}
gl_FragColor=vec4(col,1.);`);
  };
  return m;
}

/* ---------- forms ---------- */
const withAo = g => { g.setAttribute('ao', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count).fill(255), 1, true)); return g; };
const ring = (r, y, n = 64) => Array.from({ length: n + 1 }, (_, i) => [r * Math.cos(i / n * 2 * Math.PI), y, r * Math.sin(i / n * 2 * Math.PI)]);
/* sharp edges of a solid, each tagged with the axis it runs along (3 = slanted) */
function edgesOf(g) {
  const p = new THREE.EdgesGeometry(g, 25).attributes.position, L = [];
  for (let i = 0; i < p.count; i += 2) { const a = [p.getX(i), p.getY(i), p.getZ(i)], b = [p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1)], d = a.map((v, j) => Math.abs(b[j] - v)), n = Math.hypot(...d); if (n < .02) continue; L.push([d.findIndex(v => v / n > .999) < 0 ? 3 : d.findIndex(v => v / n > .999), a, b]); }
  return L;
}
function formParts(id) {
  const part = (g, pos, lines, h) => ({ g: withAo(g), pos, lines, h });
  const flat = (g, pos, h) => { const n = g.index ? g.toNonIndexed() : g; n.computeVertexNormals(); return part(n, pos, { edges: edgesOf(n) }, h); };
  const box = (w, h, d, pos) => flat(new THREE.BoxGeometry(w, h, d), pos, h);
  const cyl = (r, h, pos) => part(new THREE.CylinderGeometry(r, r, h, 72), pos, { rings: [ring(r, h / 2), ring(r, -h / 2), ring(r, 0)], axis: h }, h);
  const cone = (r, h, pos) => part(new THREE.ConeGeometry(r, h, 96), pos, { rings: [ring(r, -h / 2), ring(r / 2, 0)], axis: h }, h);
  const sph = (r, pos, sy = 1) => { const g = new THREE.SphereGeometry(r, 72, 48); if (sy !== 1) g.scale(1, sy, 1); return part(g, pos, { rings: [ring(r, 0)], axis: r * 2 * sy }, r * 2 * sy); };
  const egg = (r, pos) => { const g = new THREE.SphereGeometry(r, 72, 48), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / r, k = 1 - .16 * y; p.setXYZ(i, p.getX(i) * k, p.getY(i) * 1.3, p.getZ(i) * k); } g.computeVertexNormals(); return part(g, pos, { rings: [ring(r, 0)], axis: r * 2.6 }, r * 2.6); };
  const prism = (pts, d, pos, h) => { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))), g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return flat(g, pos, h); };
  const arch = (w, h, d, r, pos) => { const s = new THREE.Shape(); s.moveTo(-w / 2, -h / 2); s.lineTo(-r, -h / 2); s.lineTo(-r, h * .02); s.absarc(0, h * .02, r, Math.PI, 0, true); s.lineTo(r, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2, h / 2); s.lineTo(-w / 2, h / 2); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 48 }); g.translate(0, 0, -d / 2); return part(g, pos, { edges: edgesOf(g) }, h); };
  const bowl = (r, h, pos) => { const o = []; for (let i = 0; i <= 28; i++) { const t = i / 28 * Math.PI / 2; o.push(new THREE.Vector2(Math.max(.001, r * (.34 + .66 * Math.sin(t))) * (i ? 1 : 0) + (i ? 0 : .001), -h / 2 + h * (1 - Math.cos(t)))); } for (let i = 28; i >= 0; i--) { const t = i / 28 * Math.PI / 2; o.push(new THREE.Vector2(Math.max(.001, (r - .07) * Math.sin(t)), -h / 2 + .07 + (h - .07) * (1 - Math.cos(t)))); } return part(new THREE.LatheGeometry(o, 96), pos, { rings: [ring(r, h / 2), ring(r - .07, h / 2)], axis: h }, h); };
  const pyr = (r, h, pos) => { const g = new THREE.ConeGeometry(r, h, 4); g.rotateY(Math.PI / 4); return flat(g, pos, h); };
  return { box: () => [box(1.7, 1, 1, [0, 0, 0])], cube: () => [box(1.25, 1.25, 1.25, [0, 0, 0])], cylinder: () => [cyl(.62, 1.6, [0, 0, 0])], sphere: () => [sph(.85, [0, 0, 0])], cone: () => [cone(.78, 1.7, [0, 0, 0])], egg: () => [egg(.68, [0, 0, 0])],
    pyramid: () => [pyr(1.05, 1.45, [0, 0, 0])], wedge: () => [prism([[-.85, -.5], [.85, -.5], [-.85, .5]], 1.1, [0, 0, 0], 1)], capsule: () => { const g = new THREE.CapsuleGeometry(.48, 1, 24, 72); g.rotateZ(Math.PI / 2); return [part(g, [0, 0, 0], { rings: [] }, .96)]; },
    ring: () => { const g = new THREE.TorusGeometry(.66, .27, 48, 96); g.rotateX(Math.PI / 2); return [part(g, [0, 0, 0], { rings: [ring(.93, 0), ring(.39, 0)] }, .54)]; }, bowl: () => [bowl(.95, .85, [0, 0, 0])],
    steps: () => [prism([[-.85, -.6], [.85, -.6], [.85, -.2], [.28, -.2], [.28, .2], [-.28, .2], [-.28, .6], [-.85, .6]], 1.2, [0, 0, 0], 1.2)], arch: () => [arch(1.8, 1.5, .7, .5, [0, 0, 0])],
    still: () => [box(.95, 1.25, .8, [-.55, 0, -.25]), cyl(.3, .85, [.38, -.2, -.3]), sph(.36, [.3, -.265, .55])],
    tower: () => [box(1.5, .5, 1, [0, -.5, 0]), box(.85, .5, .8, [-.2, 0, 0]), cyl(.27, .6, [-.2, .55, 0])],
    group: () => [box(.8, .8, .8, [-.6, -.1, -.2]), cone(.42, 1.1, [.5, .05, -.45]), sph(.36, [.25, -.14, .5])],
    pots: () => [bowl(.62, .55, [-.35, 0, -.2]), sph(.27, [.55, -.005, .3]), sph(.27, [.62, -.005, -.5])] }[id]();
}

/* ---------- the studio ---------- */
window.Studio = function (root, opt = {}) {
  const kind = opt.kind || 'head', full = !opt.compact, uid = 'st' + Math.random().toString(36).slice(2, 7);
  const S = Object.assign({ id: kind === 'head' ? 'neutral' : 'sphere', yaw: -32, pitch: kind === 'head' ? 3 : 24, roll: 0, la: 58, lc: 138, soft: .25, refl: .3, planes: false, guide: false, steps: 0, back: kind === 'head' ? 'sage' : 'clay', lens: 24, zoom: 1, table: true, through: false, extend: false }, opt.state);
  const opts = (rows, cur, act) => rows.map(([v, l]) => `<button type="button" data-${act}="${v}" aria-pressed="${v === cur}">${esc(l)}</button>`).join('');
  root.classList.add('studio'); root.classList.toggle('compact', !full);
  const list = kind === 'head' ? HEADS : FORMS, what = kind === 'head' ? 'Faces' : 'Objects';
  root.innerHTML = `${full ? `<fieldset class="list"><legend>${what}</legend><div class="lst">${list.map(([id, l]) => `<button type="button" data-id="${id}"><img src="img/${id}.webp" alt="" width="200" height="200"><span>${l}</span></button>`).join('')}</div></fieldset>` : ''}<div class="stage"><canvas class="gl" tabindex="0" role="img" aria-label="${kind === 'head' ? 'Head' : 'Object'} you can turn. Drag, or use the arrow keys."></canvas>
   <p class="wait" role="status">Loading the 3D model…</p>
   <div class="pad"><canvas width="184" height="184" tabindex="0" role="slider" aria-label="Light position. Drag, or use the arrow keys." aria-valuemin="0" aria-valuemax="180"></canvas><span>Move the light</span></div>${full ? '<button type="button" class="btn rand" data-rand="1">Random setup</button>' : ''}</div>
  ${full ? `<div class="ctl">
   <fieldset><legend>Turn</legend><div class="seg">${VIEWS[kind].map(([l], i) => `<button type="button" data-view="${i}">${l}</button>`).join('')}</div>
    ${kind === 'head' ? `<label for="${uid}t">Tilt<input type="range" id="${uid}t" data-r="roll" min="-30" max="30" value="${S.roll}"></label>` : ''}<label for="${uid}z">Zoom<input type="range" id="${uid}z" data-r="zoom" min=".7" max="2.6" step=".01" value="1"></label><label for="${uid}l">Perspective<input type="range" id="${uid}l" data-r="lens" min="8" max="75" value="${S.lens}"></label></fieldset>
   <fieldset><legend>Light</legend><div class="seg">${LIGHTS.map(([l], i) => `<button type="button" data-light="${i}">${l}</button>`).join('')}</div>
    <label for="${uid}s">Softness<input type="range" id="${uid}s" data-r="soft" min="0" max="1" step=".01" value="${S.soft}"></label><label for="${uid}r">Reflected light<input type="range" id="${uid}r" data-r="refl" min="0" max=".7" step=".01" value="${S.refl}"></label></fieldset>
   <fieldset><legend>Simplify</legend><div class="seg">${opts([['0', 'All values'], ['3', 'Three values'], ['2', 'Two values']], String(S.steps), 'steps')}</div>
    <div class="seg">${kind === 'head' ? `<button type="button" data-t="planes">Planes</button><button type="button" data-t="guide">Guide lines</button>` : `<button type="button" data-t="through">See through</button><button type="button" data-t="extend">Extend edges</button><button type="button" data-t="table">Table</button>`}</div></fieldset>
   <fieldset><legend>Background</legend><div class="seg">${opts(Object.keys(BACK).map(k => [k, k[0].toUpperCase() + k.slice(1)]), S.back, 'back')}</div></fieldset>
  </div>` : ''}`;
  const q = s => root.querySelector(s), cv = q('.gl'), pad = q('.pad canvas'), wait = q('.wait');

  let gl;
  try { gl = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: !!opt.keep }); }
  catch { wait.textContent = 'This browser can’t show 3D right now. Try another browser, or turn hardware acceleration on.'; return { stop() {}, set() {}, state: S }; }
  gl.outputColorSpace = THREE.LinearSRGBColorSpace; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, .4, 300), world = new THREE.Group(); scene.add(world);
  const sun = new THREE.DirectionalLight(0xffffff, Math.PI); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .022; sun.shadow.bias = -.0006;
  const R = kind === 'head' ? 1.75 : 3; Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: .5, far: 14 }); scene.add(sun, sun.target);
  const col = h => new THREE.Color().setStyle(h, THREE.LinearSRGBColorSpace);
  const U = { uLit: { value: col('#fff') }, uDark: { value: col('#000') }, uL: { value: new THREE.Vector3() }, uRefl: { value: .3 }, uSoft: { value: .2 }, uGuide: { value: 0 }, uSteps: { value: 0 }, uFloor: { value: 0 }, uY: { value: new THREE.Vector4() }, uY2: { value: new THREE.Vector2() } };
  const mat = material(U);
  const UF = { ...U, uLit: { value: col('#fff') }, uDark: { value: col('#000') }, uGuide: { value: 0 }, uFloor: { value: 1 } }, matF = material(UF);
  const lineM = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: .28 });
  let dead = false, asked = 0, ready = false, extra = [], pend = 0;

  /* light direction from the pad: S.la away from the viewer, S.lc round the clock */
  const dir = () => { const a = S.la * D2R, c = S.lc * D2R; return new THREE.Vector3(Math.sin(a) * Math.cos(c), Math.sin(a) * Math.sin(c), Math.cos(a)); };
  function lightWord() {
    const d = dir(), o = [];
    o.push(d.z > .8 ? 'in front' : d.z < -.25 ? 'behind' : ''); if (d.y > .35) o.push('above'); if (d.y < -.35) o.push('below'); if (d.x < -.3) o.push('left'); if (d.x > .3) o.push('right');
    return 'Light from ' + (o.filter(Boolean).join(', ') || 'the side');
  }
  function drawPad() {
    const g = pad.getContext('2d'), n = pad.width, R = n * .36, c = n / 2, im = g.createImageData(n, n), L = dir(), [bg, lit, dk] = (Array.isArray(S.back) ? S.back : BACK[S.back]).map(h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)));
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const u = (x + .5 - c) / R, v = (c - y - .5) / R, r = Math.hypot(u, v), i = (y * n + x) * 4; if (r > 1.02) continue;
      const w = Math.sqrt(Math.max(0, 1 - r * r)), k = clamp((u * L.x + v * L.y + w * L.z), 0, 1), t = Math.min(1, k * 1.15 + .06);
      for (let j = 0; j < 3; j++) im.data[i + j] = dk[j] + (lit[j] - dk[j]) * t; im.data[i + 3] = 255 * clamp((1.02 - r) * R / 2, 0, 1);
    }
    g.putImageData(im, 0, 0);
    const p = S.la / 150 * n * .45, a = S.lc * D2R, x = c + p * Math.cos(a), y = c - p * Math.sin(a);
    g.lineWidth = 5; g.strokeStyle = '#f0472b'; g.fillStyle = S.la > 90 ? 'transparent' : '#ffe14d'; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); g.stroke();
    pad.setAttribute('aria-valuenow', Math.round(S.la)); pad.setAttribute('aria-valuetext', lightWord());
  }

  /* ---------- subject ---------- */
  const clear = () => { extra.forEach(o => { o.geometry?.dispose?.(); }); extra = []; world.clear(); };
  const mesh = (g, m = mat) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  const seg = (pts, color, dashed, over) => {
    const g = new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(...p)));
    const m = dashed ? new THREE.LineDashedMaterial({ color, dashSize: .05, gapSize: .035, transparent: true, opacity: .8, depthFunc: THREE.GreaterDepth, depthWrite: false }) : new THREE.LineBasicMaterial({ color, transparent: true, opacity: over ? .75 : .9, depthTest: !over });
    const l = new THREE.Line(g, m); if (dashed) l.computeLineDistances(); l.renderOrder = 3; extra.push(l); return l;
  };
  async function build() {
    const mine = ++asked;
    if (kind === 'head') {
      let g; try { g = await headMesh(S.id); } catch { wait.hidden = false; wait.innerHTML = 'The head didn’t load. <button type="button" class="btn">Try again</button>'; wait.querySelector('button').onclick = build; return; }
      if (mine !== asked || dead) return;
      clear(); world.add(mesh(S.planes ? g.flat : g.smooth));
      if (S.planes) world.add(new THREE.LineSegments(g.edges, lineM));
      const l = g.lm; U.uY.value.set(l.brow, l.nose, l.hair, l.chin); U.uY2.value.set(l.eye, l.mouth);
    } else {
      clear();
      const parts = formParts(S.id), low = Math.min(...parts.map(p => p.pos[1] - p.h / 2));
      for (const p of parts) {
        const o = new THREE.Group(); o.position.set(...p.pos); o.add(mesh(p.g)); world.add(o); extra.push({ geometry: p.g });
        const inkc = 0x1d1d22, tri = [0xf0472b, 0x1f3fd1, 0x0b8a4b];
        for (const [ax, a, b] of p.lines.edges || []) {
          if (S.extend && ax < 3) { const d = a.map((v, i) => b[i] - v), n = Math.hypot(...d), u = d.map(v => v / n); o.add(seg([a.map((v, i) => v - u[i] * 90), b.map((v, i) => v + u[i] * 90)], tri[ax], false, true)); }
          o.add(seg([a, b], inkc)); if (S.through) o.add(seg([a, b], inkc, true));
        }
        for (const r of p.lines.rings || []) { if (S.through) { o.add(seg(r, inkc)); o.add(seg(r, inkc, true)); } }
        if (p.lines.axis && (S.extend || S.through)) o.add(seg([[0, -p.lines.axis * .85, 0], [0, p.lines.axis * .85, 0]], RED, false, true));
      }
      if (S.table) { const f = withAo(new THREE.CircleGeometry(9, 64)); f.rotateX(-Math.PI / 2); const o = mesh(f, matF); o.position.y = low - .002; o.castShadow = false; world.add(o); extra.push({ geometry: f }); }
    }
    ready = true; wait.hidden = true; draw();
  }

  /* ---------- drawing ---------- */
  function size() {
    const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(devicePixelRatio || 1, 2); if (!w || !h) return;
    if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { gl.setPixelRatio(r); gl.setSize(w, h, false); }
    cam.aspect = w / h; cam.fov = S.lens;
    const need = kind === 'head' ? 1.38 : ['still', 'group', 'tower', 'pots'].includes(S.id) ? 1.3 : 1.32, t = Math.tan(S.lens * D2R / 2), wide = opt.wide || 1;
    cam.position.set(0, 0, Math.max(need / t, need * .86 / t / cam.aspect) + .4); cam.lookAt(0, 0, 0);
    if (opt.shift) cam.setViewOffset(w, h, -w * opt.shift(w), 0, w, h); cam.zoom = S.zoom || 1; cam.updateProjectionMatrix();
  }
  function paintNow() {
    pend = 0; if (dead || !ready) return; size();
    const [bg, lit, dk] = Array.isArray(S.back) ? S.back : BACK[S.back], L = dir();
    scene.background = col(bg); U.uLit.value = col(lit); U.uDark.value = col(dk);
    UF.uLit.value = col(bg); UF.uDark.value = col(bg).lerp(col(dk), .8);
    world.rotation.set(S.pitch * D2R, S.yaw * D2R, -S.roll * D2R, 'ZXY');
    world.position.set(-(S.fx || 0), (kind === 'head' ? .02 : 0) - (S.fy || 0), 0);
    sun.position.copy(L).multiplyScalar(7); sun.shadow.radius = 1 + S.soft * 7; U.uL.value.copy(L); U.uSoft.value = S.soft; U.uRefl.value = S.refl;
    U.uSteps.value = +S.steps; U.uGuide.value = S.guide ? 1 : 0;
    gl.render(scene, cam); drawPad();
  }
  const draw = () => { pend ||= requestAnimationFrame(paintNow); };
  const ro = new ResizeObserver(draw); ro.observe(cv);

  function random() {
    const r = (a, b) => a + Math.random() * (b - a);
    S.yaw = r(-75, 75); S.pitch = kind === 'head' ? r(-22, 24) : r(12, 50); S.roll = kind === 'head' ? r(-12, 12) : 0; S.la = r(38, 105); S.lc = r(25, 155);
    S.id = list[Math.floor(Math.random() * list.length)][0];
  }

  /* ---------- controls ---------- */
  function sync() {
    if (!full) return;
    root.querySelectorAll('[data-id]').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === S.id));
    root.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', !!S[b.dataset.t]));
    root.querySelectorAll('[data-steps]').forEach(b => b.setAttribute('aria-pressed', b.dataset.steps === String(S.steps)));
    root.querySelectorAll('[data-back]').forEach(b => b.setAttribute('aria-pressed', b.dataset.back === S.back));
    root.querySelectorAll('[data-view]').forEach(b => { const v = VIEWS[kind][b.dataset.view]; b.setAttribute('aria-pressed', Math.abs(v[1] - S.yaw) + Math.abs(v[2] - S.pitch) + Math.abs(v[3] - S.roll) < 2); });
    root.querySelectorAll('[data-light]').forEach(b => { const v = LIGHTS[b.dataset.light]; b.setAttribute('aria-pressed', Math.abs(v[1] - S.la) + Math.abs(v[2] - S.lc) < 2); });
    root.querySelectorAll('[data-r]').forEach(i => { i.value = S[i.dataset.r]; });
    { const c = (Array.isArray(S.back) ? S.back : BACK[S.back])[0], v = [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)); root.style.setProperty('--stage', c); root.style.setProperty('--on', v[0] * .3 + v[1] * .59 + v[2] * .11 > 118 ? '#000' : '#fff'); }
  }
  const change = (rebuild) => { sync(); rebuild ? build() : draw(); opt.onchange?.(S); };
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.id) { S.id = d.id; change(true); }
    else if (d.view) { [, S.yaw, S.pitch, S.roll] = VIEWS[kind][d.view]; change(); }
    else if (d.light) { [, S.la, S.lc] = LIGHTS[d.light]; change(); }
    else if (d.steps) { S.steps = +d.steps; change(); }
    else if (d.back) { S.back = d.back; change(); }
    else if (d.t) { S[d.t] = !S[d.t]; change(d.t !== 'guide'); }
    else if (d.rand) { random(); change(true); }
  });
  root.addEventListener('input', e => { const i = e.target; if (i.dataset.r) { S[i.dataset.r] = +i.value; draw(); opt.onchange?.(S); } });
  const drag = (el, move, start) => { el.addEventListener('pointerdown', e => { if (e.button) return; el.setPointerCapture(e.pointerId); el.dataset.on = 1; start?.(e); opt.ontouch?.(); }); el.addEventListener('pointermove', e => { if (el.dataset.on) move(e); }); for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => { delete el.dataset.on; }); };
  let px, py;
  const turn = (dx, dy) => { opt.ontouch?.(); S.yaw = ((S.yaw + dx + 540) % 360) - 180; S.pitch = kind === 'form' && S.table ? clamp(S.pitch + dy, 3, 85) : clamp(S.pitch + dy, -80, 80); sync(); draw(); };
  drag(cv, e => { turn((e.clientX - px) * .45, (e.clientY - py) * .4); px = e.clientX; py = e.clientY; }, e => { px = e.clientX; py = e.clientY; });
  cv.addEventListener('keydown', e => { const k = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key]; if (k) { e.preventDefault(); turn(...k); } });
  const aim = e => { const r = pad.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = .5 - (e.clientY - r.top) / r.height; S.la = clamp(Math.hypot(x, y) / .45 * 150, 0, 150); S.lc = (Math.atan2(y, x) / D2R + 360) % 360; sync(); draw(); };
  drag(pad, aim, aim);
  pad.addEventListener('keydown', e => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!k) return; e.preventDefault(); const a = S.lc * D2R, x = S.la * Math.cos(a) + k[0] * 7, y = S.la * Math.sin(a) + k[1] * 7; S.la = clamp(Math.hypot(x, y), 0, 150); S.lc = (Math.atan2(y, x) / D2R + 360) % 360; sync(); draw(); });
  sync(); build();
  return { state: S, draw, build, set(n) { Object.assign(S, n); sync(); build(); }, now() { cancelAnimationFrame(pend); paintNow(); }, ready: () => ready, canvas: cv,
    stop() { dead = true; ro.disconnect(); cancelAnimationFrame(pend); clear(); mat.dispose(); matF.dispose(); gl.dispose(); gl.forceContextLoss(); root.replaceChildren(); } };
};
window.Studio.HEADS = HEADS; window.Studio.FORMS = FORMS;
}
