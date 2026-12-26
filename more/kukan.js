/* 空間図形の追加問題 s11〜s15 */
{
const { make, seg, poly, path, dot, txt, f, cam, orbit, plot, TAU } = FIGS.kit;
const RAD = Math.PI / 180;
const add = (a, b, k = 1) => a.map((v, i) => v + k * b[i]), mulv = (a, k) => a.map(v => v * k), ip = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(...a), unit = a => mulv(a, 1 / len(a));
/* 視線の向き（見る人のいる側） */
const eye = st => [-Math.sin(st.yaw) * Math.cos(st.pitch), -Math.cos(st.yaw) * Math.cos(st.pitch), Math.sin(st.pitch)];
/* 凸多面体の辺を、見える辺と隠れる辺に分ける。faces は頂点番号の列 */
const edges = (V, faces, v) => { const g = mulv(V.reduce((a, p) => add(a, p), [0, 0, 0]), 1 / V.length), m = new Map();
  for (const F of faces) { let n = cross(add(V[F[1]], V[F[0]], -1), add(V[F[2]], V[F[0]], -1)); if (ip(n, add(V[F[0]], g, -1)) < 0) n = mulv(n, -1); const vis = ip(n, v) > 0;
    F.forEach((a, i) => { const b = F[(i + 1) % F.length], k = Math.min(a, b) + "-" + Math.max(a, b); m.set(k, m.get(k) || vis); }); }
  return [...m].map(([k, vis]) => [...k.split("-").map(Number), vis]); };
const BOX = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]], TETRA = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]];
const circ = (x, p, r, fill, col, w = 1.5) => { x.beginPath(); x.arc(p[0], p[1], r, 0, TAU); if (fill) { x.fillStyle = fill; x.fill(); } if (col) { x.strokeStyle = col; x.lineWidth = w; x.stroke(); } };
const tag = (x, s, p, dx, dy, c, col) => txt(x, s, [p[0] + dx, p[1] + dy], col || c.ink, { b: 1, s: 15, a: "center", halo: c.paper });

/* s11: 辺の中点と中心を通る平面で立方体を切る */
FIGS.s11 = host => {
  const V = []; for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) V.push([a, b, c]);
  const HEX = Math.atan(Math.SQRT2) / RAD;
  const area = d => { const t = d * RAD, k = Math.SQRT2 / Math.tan(t); return d < 1e-9 ? 4 : k >= 2 ? 4 / Math.cos(t) : (4 - k) * Math.sqrt(k * k + 2); };
  const section = d => { const t = d * RAD, n = [-Math.sin(t), Math.sin(t), Math.SQRT2 * Math.cos(t)], e = [Math.cos(t), -Math.cos(t), Math.SQRT2 * Math.sin(t)], u = [1, 1, 0], P = [], put = p => { if (!P.some(q => len(add(p, q, -1)) < 1e-6)) P.push(p); };
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const p = V[i], q = V[j]; if (len(add(p, q, -1)) > 2.01) continue; const a = ip(n, p), b = ip(n, q), A = Math.abs(a) < 1e-9, B = Math.abs(b) < 1e-9;
      if (A) put(p); if (B) put(q); if (!A && !B && a * b < 0) put(add(p, add(q, p, -1), a / (a - b))); }
    return P.sort((p, q) => Math.atan2(ip(p, e), ip(p, u)) - Math.atan2(ip(q, e), ip(q, u))); };
  const name = d => d < 1e-9 ? "正方形" : d > 89.99 ? "長方形" : Math.SQRT2 / Math.tan(d * RAD) >= 2 ? "ひし形" : Math.abs(d - HEX) < 1e-6 ? "正六角形" : "六角形";
  return make(host, { id: "s11", label: "立方体を、辺の中点Mと中心Oを通る平面で切った切り口と、傾きに対する面積のグラフ", h: w => w > 440 ? 310 : 560, state: { d: 25, yaw: 1.95, pitch: .4 }, drag: orbit,
    controls: [{ id: "d", label: "平面の傾き", min: 0, max: 90, step: 1, fmt: v => f(v, 0) + "°" }, { type: "button", label: "正六角形になる傾き", act: st => { st.d = HEX; } }],
    draw(x, w, h, st, c) { const two = w > 440, s = two ? Math.min(w * .125, 84) : 82, P = cam(st.yaw, st.pitch, two ? w * .25 : w / 2, two ? h / 2 : 160, s), q = V.map(P), E = edges(V, BOX, eye(st)), S = section(st.d).map(P);
      E.filter(e => !e[2]).forEach(([a, b]) => seg(x, q[a], q[b], c.sub, 1, [4, 4]));
      x.globalAlpha = .85; poly(x, S, c.redfill, c.red, 2.4); x.globalAlpha = 1;
      const M = P([1, 1, 0]), N = P([-1, -1, 0]); seg(x, M, N, c.red, 1.3, [5, 4]);
      E.filter(e => e[2]).forEach(([a, b]) => seg(x, q[a], q[b], c.ink, 1.7));
      dot(x, M, 4.5, c.red, c.paper); dot(x, P([0, 0, 0]), 4, c.ink, c.paper); tag(x, "M", M, M[0] >= N[0] ? 14 : -14, -10, c); tag(x, "O", P([0, 0, 0]), 0, -14, c);
      const B = two ? [w * .5 + 40, 36, w * .5 - 58, h - 80] : [40, 346, w - 58, 166], G = plot(B, [0, 90], [3.6, 6]);
      txt(x, "切り口の面積", [B[0], B[1] - 15], c.sub, { s: 12 }); [4, 5, 6].forEach(v => { seg(x, G(0, v), G(90, v), c.line, 1); txt(x, String(v), [B[0] - 8, G(0, v)[1]], c.sub, { a: "right", s: 12 }); });
      [0, 30, 60, 90].forEach(v => txt(x, v + "°", [G(v, 0)[0], B[1] + B[3] + 12], c.sub, { a: "center", s: 12 })); txt(x, "傾き", [G(45, 0)[0], B[1] + B[3] + 28], c.sub, { a: "center", s: 12 });
      const L = []; for (let i = 0; i <= 180; i++) L.push(G(i / 2, area(i / 2))); path(x, L, c.noki, 2.4); dot(x, G(st.d, area(st.d)), 6.5, c.red, c.paper); },
    read(st) { return `切り口は${name(st.d)}　面積 ${f(area(st.d), 3)}`; } }); };
FIG_TASKS.s11 = ["傾きを 0° から 90° まで動かし、面積の変わり方を見る", "正六角形になる瞬間、グラフはどうなっているか"];

/* s12: 6 辺の中点を通る球 */
FIGS.s12 = host => {
  const T = 22 * RAD, u = [Math.sin(T) * Math.cos(.5), Math.sin(T) * Math.sin(.5), Math.cos(T)];
  const get = st => { const a = st.th / 2 * RAD, U = [u, [Math.cos(a), Math.sin(a), 0], [Math.cos(a), -Math.sin(a), 0]];
    const X = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(s => s.reduce((p, k, i) => add(p, U[i], k), [0, 0, 0])), j = (st.k + 1) % 3, l = (st.k + 2) % 3;
    const O = mulv(unit(cross(U[j], U[l])), st.o), R = Math.sqrt(1 + st.o * st.o), mids = U.flatMap(p => [p, mulv(p, -1)]);
    return { U, X, j, l, O, R, mids, on: mids.map(m => Math.abs(len(add(m, O, -1)) - R) < 1e-6) }; };
  const PAIR = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]], NM = ["AB と CD", "AC と BD", "AD と BC"];
  return make(host, { id: "s12", label: "四面体と、辺の中点を通る球。球の中心をずらすと一部の中点が球面から外れる", h: 350, state: { th: 70, o: 0, k: 0, yaw: .5, pitch: .3 }, drag: orbit,
    controls: [{ type: "choice", id: "k", label: "見る辺の組", options: NM.map((t, i) => [i, t]) }, { id: "th", label: "四面体の形", min: 20, max: 160, step: 1, fmt: () => "" }, { id: "o", label: "球の中心のずれ", min: 0, max: .8, step: .05, fmt: v => v.toFixed(2) }],
    draw(x, w, h, st, c) { const g = get(st), s = Math.min(w / 6.2, 58), P = cam(st.yaw, st.pitch, w / 2, h / 2, s), X = g.X.map(P), O = P(g.O);
      circ(x, O, s * g.R, c.wash, c.sub, 1.3);
      const a = g.U[g.j], b = g.U[g.l]; x.globalAlpha = .75; poly(x, [a, b, mulv(a, -1), mulv(b, -1)].map(P), c.redfill, c.red, 1.6); x.globalAlpha = 1;
      const hot = PAIR[st.k].map(p => p.join("-"));
      edges(g.X, TETRA, eye(st)).sort((p, q) => p[2] - q[2]).forEach(([i, j, vis]) => { const H = hot.includes(i + "-" + j); seg(x, X[i], X[j], H ? c.noki : vis ? c.ink : c.sub, H ? 3.4 : vis ? 1.6 : 1.1, vis ? null : [5, 4]); });
      g.U.forEach(p => seg(x, P(p), P(mulv(p, -1)), c.red, 1.1, [3, 3]));
      g.mids.forEach((m, i) => dot(x, P(m), 5, g.on[i] ? c.red : c.paper, g.on[i] ? c.paper : c.red));
      if (st.o > 0) seg(x, P([0, 0, 0]), O, c.ink, 1.4); dot(x, O, 4.5, c.ink, c.paper);
      X.forEach((p, i) => { const X0 = p[0] - w / 2, Y0 = p[1] - h / 2, d = Math.hypot(X0, Y0) || 1; tag(x, "ABCD"[i], p, X0 / d * 14, Y0 / d * 14, c); }); },
    read(st) { const g = get(st), q = PAIR[st.k].map(([i, j]) => { const d = add(g.X[i], g.X[j], -1); return ip(d, d); }), t = NM[st.k].split(" と "); return `球面上の中点 ${g.on.filter(Boolean).length} 個　${t[0]}² = ${f(q[0], 2)}　${t[1]}² = ${f(q[1], 2)}　和 = ${f(q[0] + q[1], 2)}`; } }); };
FIG_TASKS.s12 = ["球の中心をずらしても、球面に残る中点（赤丸）はどの 4 つか", "形を変えながら、向かい合う辺の 2 乗の和を 3 組とも調べる"];

/* s13: 点 A を通る直線と、2 つの接点の中点 */
FIGS.s13 = host => {
  const A = [2, 0, 0], get = (a, b) => { const t = a * RAD, r = b * RAD, d = [-Math.cos(t), Math.sin(t) * Math.cos(r), Math.sin(t) * Math.sin(r)], H = add(A, d, -ip(A, d)), h2 = ip(H, H), M = mulv(H, 1 / h2), e = mulv(unit(cross(H, d)), Math.sqrt(1 - 1 / h2)); return { d, H, M, P: add(M, e), Q: add(M, e, -1) }; };
  const put = st => { st.tr.push(get(st.a, st.b).M); if (st.tr.length > 6000) st.tr.shift(); };
  return make(host, { id: "s13", label: "球の外の点Aを通る直線と、その直線を含む2つの接平面、2接点の中点Mの跡", h: 350, state: { a: 50, b: 50, tr: [], yaw: -.55, pitch: .3 }, drag: orbit,
    controls: [{ id: "a", label: "AO との角", min: 31, max: 90, step: 1, fmt: v => v + "°", on: put }, { id: "b", label: "AO のまわり", min: 0, max: 360, step: 3, fmt: v => v + "°", on: put },
      { type: "button", label: "いろいろな ℓ を試す", act: st => { for (const a of [90, 80, 70, 61, 54, 48, 43, 39, 36, 33.5, 31]) { st.tr.push(null); for (let b = 0; b <= 360; b += 5) st.tr.push(get(a, b).M); } st.tr.push(null); } }, { type: "button", label: "跡を消す", act: st => { st.tr.length = 0; } }],
    draw(x, w, h, st, c) { const s = Math.min(w / 4.3, 88), pc = cam(st.yaw, st.pitch, 0, 0, s)([.75, 0, 0]), P = cam(st.yaw, st.pitch, w / 2 - pc[0], h / 2 - pc[1], s), g = get(st.a, st.b), O = P([0, 0, 0]);
      const L = [add(g.H, g.d, -.95), add(g.H, g.d, .95)], la = [add(A, g.d, -.35), add(g.H, g.d, .9)];
      circ(x, O, s, c.wash, c.sub, 1.4); seg(x, O, P(A), c.sub, 1.2, [4, 4]);
      x.save(); x.globalAlpha = .5; for (const T of [g.P, g.Q]) { const k = add(T, add(T, g.H, -1), .25); poly(x, [L[0], L[1], add(k, g.d, .95), add(k, g.d, -.95)].map(P), c.fill, c.noki, 1); } x.restore();
      path(x, st.tr.map(p => p && P(p)), c.red, 1.4); seg(x, P(la[0]), P(la[1]), c.noki, 2.6);
      seg(x, O, P(g.H), c.ink, 1.4); seg(x, P(g.P), P(g.Q), c.red, 2.2); for (const T of [g.P, g.Q]) { seg(x, P(g.H), P(T), c.noki, 1.2, [4, 3]); dot(x, P(T), 4.5, c.noki, c.paper); }
      dot(x, O, 4, c.ink, c.paper); dot(x, P(A), 5, c.ink, c.paper); dot(x, P(g.H), 4, c.ink, c.paper); dot(x, P(g.M), 6, c.red, c.paper);
      tag(x, "O", O, -12, 10, c); tag(x, "A", P(A), 14, 8, c); tag(x, "M", P(g.M), -13, -10, c, c.red); if (st.a > 35 && st.a < 80) tag(x, "H", P(g.H), 13, -10, c); tag(x, "ℓ", P(la[1]), 11, 0, c, c.noki); },
    read(st) { const g = get(st.a, st.b); return `OH = ${f(len(g.H), 3)}　OM = ${f(len(g.M), 3)}　M (${g.M.map(v => f(v, 2)).join(", ")})`; } }); };
FIG_TASKS.s13 = ["2 つの角を動かして、M の跡がどんな面の上にあるか調べる", "横や正面に回して、跡の広がりの限界を見つける"];

/* s14: z 軸と xy 平面に触れる折れ線 */
FIGS.s14 = host => {
  const best = b => Math.max(0, (9 - 4 * b) / 7), qr = st => Math.abs(st.p) < 1e-9 ? 0 : 3 * Math.abs(st.p) / (Math.abs(st.p) + st.b), sum = st => Math.hypot(4, 3 - st.p) + Math.hypot(3, Math.abs(st.p) + st.b);
  return make(host, { id: "s14", label: "点Aからz軸上のP、xy平面上のQを通って点Bへ行く折れ線と、その展開図", h: w => w > 440 ? 340 : 668, state: { b: 1, p: 2.4, yaw: 3.95, pitch: .38 }, drag: orbit,
    controls: [{ id: "b", label: "B の高さ b", min: .5, max: 5, step: .25, fmt: v => v.toFixed(2) }, { id: "p", label: "P の高さ p", min: -1.5, max: 3, step: .05, fmt: v => f(v, 2) }, { type: "button", label: "和が最小の P", act: st => { st.p = best(st.b); } }],
    draw(x, w, h, st, c) { const two = w > 440, s = two ? Math.min(w * .05, 34) : 34, P = cam(st.yaw, st.pitch, two ? w * .25 : w / 2, two ? h * .62 : 205, s), A = [4, 0, 3], B = [0, 3, st.b], p = [0, 0, st.p], q = [0, qr(st), 0];
      txt(x, "空間の図", [8, 13], c.sub, { s: 12 });
      poly(x, [[-1.5, -1.5, 0], [4.5, -1.5, 0], [4.5, 3.6, 0], [-1.5, 3.6, 0]].map(P), c.wash, c.line, 1); seg(x, P([0, 0, -1.8]), P([0, 0, 0]), c.sub, 1.2, [4, 4]); seg(x, P([0, 0, 0]), P([0, 0, 4.6]), c.sub, 1.4); txt(x, "z", P([0, 0, 4.95]), c.sub, { a: "center" });
      seg(x, P([0, 0, 0]), P([4.5, 0, 0]), c.line, 1.4); seg(x, P([0, 0, 0]), P([0, 3.6, 0]), c.line, 1.4); seg(x, P(A), P([4, 0, 0]), c.sub, 1, [2, 4]); seg(x, P(B), P([0, 3, 0]), c.sub, 1, [2, 4]);
      path(x, [A, p, q, B].map(P), c.red, 2.6); dot(x, P(q), 5, c.paper, c.red); dot(x, P(p), 5, c.red, c.paper); dot(x, P(A), 5, c.noki, c.paper); dot(x, P(B), 5, c.noki, c.paper);
      tag(x, "A", P(A), 0, -15, c); tag(x, "B", P(B), 0, -15, c); tag(x, "P", P(p), -13, -6, c, c.red); tag(x, "Q", P(q), 5, 15, c, c.red);
      const bw = two ? w * .5 - 16 : w - 16, z = Math.min(bw / 9.4, 28), cx = two ? w * .75 : w / 2, cy = two ? h / 2 + 4 : 502, D = (X, Z) => [cx + z * (X + .5), cy - z * Z];
      txt(x, "展開図（z 軸で開く）", [two ? w * .5 + 8 : 8, two ? 13 : 340], c.sub, { s: 12 });
      seg(x, D(-4.6, 0), D(3.6, 0), c.sub, 1.4); txt(x, "xy 平面", [D(-4.6, 0)[0], D(0, 0)[1] + 12], c.sub, { s: 12 }); seg(x, D(0, 0), D(0, 5), c.sub, 1.4); seg(x, D(0, -5), D(0, 0), c.sub, 1.2, [4, 4]);
      const a = D(-4, 3), b = D(3, st.b), b2 = D(3, -st.b), pp = D(0, st.p), qq = D(qr(st), 0); seg(x, a, b2, c.noki, 1.4, [6, 4]);
      if (st.p >= 0) seg(x, qq, b2, c.red, 1.4, [3, 3]); path(x, [a, pp, qq, b], c.red, 2.6); dot(x, qq, 5, c.paper, c.red); dot(x, pp, 5, c.red, c.paper); [a, b].forEach(t => dot(x, t, 5, c.noki, c.paper)); dot(x, b2, 5, c.paper, c.noki);
      tag(x, "A", a, 0, -15, c); tag(x, "B", b, 14, -8, c); tag(x, "B'", b2, 15, 8, c); tag(x, "P", pp, -14, st.p > 0 ? -8 : 10, c, c.red); tag(x, "Q", qq, st.p > 0 ? -9 : 15, 14, c, c.red); },
    read(st) { return `AP + PQ + QB = ${f(sum(st), 4)}　（Q は、この P に対して最短の位置）`; } }); };
FIG_TASKS.s14 = ["b = 1 で P を動かし、和が最小になる位置を展開図で確かめる", "b を大きくすると、A と B' を結ぶ点線は z 軸のどこを通るようになるか"];

/* s15: 直方体に埋め込んだ四面体と 2 つの球 */
FIGS.s15 = host => {
  const Y = X => Math.sqrt(36 - X * X), rr = X => { const s = X * Y(X); return 2 * s / Math.sqrt(s * s + 576); };
  return make(host, { id: "s15", label: "直方体に埋め込んだ四面体と、その外接球と内接球", h: w => w > 440 ? 320 : 540, state: { x: 2.4, yaw: .3, pitch: .36 }, drag: orbit,
    controls: [{ id: "x", label: "直方体の辺 x", min: .3, max: 5.95, step: .05, fmt: v => v.toFixed(2) }],
    draw(x, w, h, st, c) { const two = w > 440, X = st.x, y = Y(X), s = two ? Math.min(w * .062, 40) : 41, P = cam(st.yaw, st.pitch, two ? w * .26 : w / 2, two ? h / 2 : 160, s), V = [];
      for (const a of [-1, 1]) for (const b of [-1, 1]) for (const d of [-1, 1]) V.push([a * X / 2, b * y / 2, d * 2]); const q = V.map(P), v = eye(st), O = P([0, 0, 0]);
      circ(x, O, s * Math.sqrt(13), null, c.sub, 1.2); edges(V, BOX, v).forEach(([a, b, vis]) => seg(x, q[a], q[b], vis ? c.sub : c.line, 1, vis ? null : [3, 4]));
      const T = [0, 6, 3, 5].map(i => V[i]), t = T.map(P); circ(x, O, s * rr(X), c.redfill, c.red, 1.8);
      edges(T, TETRA, v).sort((a, b) => a[2] - b[2]).forEach(([a, b, vis]) => { const H = (a === 0 && b === 1) || (a === 2 && b === 3); seg(x, t[a], t[b], H ? c.noki : vis ? c.ink : c.sub, H ? 3.2 : vis ? 1.8 : 1.1, vis ? null : [5, 4]); });
      t.forEach((p, i) => { const d = Math.hypot(p[0] - O[0], p[1] - O[1]) || 1, k = d > s * 3.2 ? -14 : 14; dot(x, p, 3.5, c.ink); tag(x, "ABCD"[i], p, (p[0] - O[0]) / d * k, (p[1] - O[1]) / d * k, c); });
      const B = two ? [w * .54 + 34, 40, w * .46 - 52, h - 88] : [38, 350, w - 56, 142], G = plot(B, [0, 6], [0, 1.4]); txt(x, "内接球の半径", [B[0], B[1] - 16], c.sub, { s: 12 });
      [0, .5, 1].forEach(k => { seg(x, G(0, k), G(6, k), c.line, 1); txt(x, String(k), [B[0] - 7, G(0, k)[1]], c.sub, { a: "right", s: 12 }); }); [0, 2, 4, 6].forEach(k => txt(x, String(k), [G(k, 0)[0], B[1] + B[3] + 13], c.sub, { a: "center", s: 12 })); txt(x, "x", [G(5, 0)[0], B[1] + B[3] + 13], c.sub, { a: "center" });
      const L = []; for (let i = 0; i <= 200; i++) L.push(G(i * .03, rr(Math.min(6, i * .03)))); path(x, L, c.noki, 2.4); dot(x, G(X, rr(X)), 6.5, c.red, c.paper); },
    read(st) { const X = st.x, y = Y(X); return `直方体 ${f(X, 2)} × ${f(y, 2)} × 4　AC = ${f(Math.hypot(y, 4), 2)}　AD = ${f(Math.hypot(X, 4), 2)}　内接球の半径 ${f(rr(X), 4)}`; } }); };
FIG_TASKS.s15 = ["x を動かして、内接球がいちばん大きくなるところを探す", "そのとき、四面体の 6 辺はすべて同じ長さになっているか"];

PROBLEMS.push(
{ id: "s11", field: "空間図形", title: "辺の中点と中心を通る切り口", scope: "文理共通", min: 30, lv: 2, fig: "s11",
  st: R`1 辺の長さが 2 の立方体がある。その 1 つの辺の中点を M、立方体の中心を O とする。2 点 M, O を通る平面でこの立方体を切るとき、切り口の面積の最大値と最小値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`直線 MO を含む平面の傾きを 1 文字で表し、切り口を $xy$ 平面に垂直にうつした影（正射影）を使って面積を求める`, ok: 1, why: "平面は直線 MO のまわりに回るだけなので、動くものは 1 つです。正射影は正方形を帯で切った図形になり、面積がすぐ出ます。" },
    { t: "切り口が正六角形になるときが最大だと考え、その面積を答えにする", c: "ground", why: R`正六角形の面積は $3\sqrt3=5.19\cdots$ です。長方形になる切り方の $4\sqrt2=5.65\cdots$ のほうが大きく、見た目の対称性は根拠になりません。` },
    { t: "切り口の頂点をすべて座標で表し、三角形に分けて面積を足す", c: "fix", why: "間違いではありませんが、六角形を空間の三角形に分けるので計算が長くなります。平面の上に影を落とすと、直角三角形を 2 つ引くだけで済みます。" },
    { t: "切り口はいつも四角形なので、2 本の対角線の長さだけを調べる", c: "case", why: "平面の傾きによっては、切り口は六角形になります。四角形だけでは全部を調べたことになりません。" } ] },
  key: { q: R`立方体を $|x|\le1,\ |y|\le1,\ |z|\le1$、平面を $z=\dfrac{x-y}k\ (k>0)$ とする。切り口を $xy$ 平面に正射影した図形は？`, opts: [
    { t: R`正方形 $|x|\le1,\ |y|\le1$ のうち $|x-y|\le k$ の部分`, ok: 1, why: R`切り口の点は $|z|\le1$ もみたします。$z=\frac{x-y}k$ なので $|x-y|\le k$ です。` },
    { t: R`正方形 $|x|\le1,\ |y|\le1$ の全体`, c: "case", why: R`$k<2$ のとき、$(1,-1)$ の真上では $z=\frac2k>1$ となり、立方体からはみ出します。上下の面で切られる場合があります。` },
    { t: R`正方形のうち $0\le x-y\le k$ の部分`, c: "case", why: R`$z$ は $-1$ から 1 まで動きます。$z$ が負になる側が抜けています。` },
    { t: R`正方形のうち $|x-y|\le1$ の部分`, c: "trans", why: R`$|z|\le1$ に $z=\frac{x-y}k$ を入れると、右辺に $k$ が残ります。$k=1$ のときだけ正しい式です。` } ] },
  calc: [
    { ren: 1, q: R`立方体 $|x|\le1,\ |y|\le1,\ |z|\le1$ を平面 $x+2y-2z=0$ で切った切り口の面積は？`, ans: "21/4", hint: R`$|z|\le1$ から、$xy$ 平面への正射影は、正方形のうち $|x+2y|\le2$ の部分です。平面と $xy$ 平面のなす角の余弦は、法線ベクトル $(1,2,-2)$ から求めます。`,
      traps: [["7/2", "それは正射影の面積です。もとの切り口の面積に直します。", "trans"], ["6", R`正射影を正方形全体としています。$z=\frac{x+2y}2$ は、正方形の角の近くで 1 をこえます。`, "case"], ["7/3", R`正射影の面積に余弦をかけています。正射影のほうが小さいので、余弦で割ります。`, "alg"], ["45/8", "正方形から除く直角三角形は 2 つあります。", "case"]], after: R`正射影の面積は $4-2\cdot\frac14=\frac72$、余弦は $\frac23$ なので、$\frac72\div\frac23=\frac{21}4$ です。` },
    { q: "切り口の面積の最大値は？", ans: "4*sqrt(2)", hint: R`$0<k\le2$ では面積は $S=(4-k)\sqrt{k^2+2}$ です。$S^2$ の増減を調べ、平面 $x=y$ の場合とも比べます。`,
      traps: [["3*sqrt(3)", R`$k=1$（正六角形）では $S^2$ の導関数が 0 になりますが、前後で符号が変わりません。最大でも最小でもありません。`, "nec"], ["2*sqrt(6)", R`それは $k=2$ のときの値です。$k$ を 0 に近づけると、もっと大きくなります。`, "case"], ["4*sqrt(3)", R`長方形の長い辺を、体対角線の $2\sqrt3$ としています。長い辺は面の対角線 $2\sqrt2$ です。`, "trans"]], after: R`平面 $x=y$ で切ったときの、2 辺が $2\sqrt2$ と 2 の長方形です。` },
    { q: "切り口の面積の最小値は？", ans: "4", hint: R`$k\ge2$ では $S=4\sqrt{1+\dfrac2{k^2}}$ です。$xy$ 平面での切り口も忘れずに調べます。`,
      traps: [["2*sqrt(6)", R`$k\le2$ の範囲だけで比べています。$k>2$ では、平面がもっと水平に近づいて、切り口は小さくなります。`, "case"], ["3*sqrt(3)", "正六角形のときは、最大でも最小でもありません。", "nec"]], after: R`$xy$ 平面で切ったときの、1 辺が 2 の正方形です。` } ],
  hole: { lines: [
    { t: R`立方体を $|x|\le1,\ |y|\le1,\ |z|\le1$、$M(1,1,0)$ とする。平面 $z=0$ の切り口は面積 4 の正方形、平面 $x=y$ の切り口は面積 $4\sqrt2$ の長方形である。`, why: R`どちらも M, O を通る平面で、長方形の 2 辺は $2\sqrt2$ と 2 です。` },
    { t: R`それ以外の平面は、$z=0$ についての対称性から $z=\frac{x-y}k\ (k>0)$ としてよい。$k\ge2$ のとき $S=4\sqrt{1+\frac2{k^2}}$ で、$4<S\le2\sqrt6$ である。`, why: R`$k\ge2$ では正射影が正方形全体になります。$S$ は $k$ について減少し、$k=2$ で $2\sqrt6$ です。` },
    { t: R`$0<k\le2$ のとき $S=(4-k)\sqrt{k^2+2}$ である。$g(k)=S^2$ とおくと $g'(k)=4(k-4)(k-1)^2$ となる。`, why: R`$g(k)=k^4-8k^3+18k^2-16k+32$ を微分すると $4k^3-24k^2+36k-16=4(k-4)(k-1)^2$ で、計算は正しいです。` },
    { t: R`$0<k<2$ で $g'(k)=0$ となるのは $k=1$ だけだから、$S$ は $k=1$ で極値 $3\sqrt3$ をとる。`, bad: 1 },
    { t: R`$k\to+0$ のとき $S\to4\sqrt2$ で、これは平面 $x=y$ の切り口の面積と一致する。`, why: R`$k$ を 0 に近づけると平面 $x=y$ に近づきます。値も合っています。` } ],
    c: "nec", fix: R`$g'(1)=0$ は、極値をとるための必要条件にすぎません。$g'(k)=4(k-4)(k-1)^2$ は $k=1$ の前後でどちらも負なので、ここで極値はとらず、$g$ は $0<k\le2$ で減少し続けます。だから、この範囲で $2\sqrt6\le S<4\sqrt2$ とわかります。` },
  model: [
    R`立方体を $|x|\le1,\ |y|\le1,\ |z|\le1$ で表し、$M(1,1,0)$、$O(0,0,0)$ とする。M, O を通る平面は $a(x-y)+bz=0\ ((a,b)\ne(0,0))$ と表せる。切り口の面積を $S$ とする。`,
    R`**(i) $a=0$ のとき** 平面 $z=0$ で、切り口は 1 辺 2 の正方形だから $S=4$。**(ii) $b=0$ のとき** 平面 $x=y$ で、切り口は 2 辺が $2\sqrt2,\ 2$ の長方形だから $S=4\sqrt2$。`,
    R`**(iii) $ab\ne0$ のとき** 平面は $z=\dfrac{x-y}k\ (k\ne0)$ と書ける。立方体と 2 点 M, O は平面 $z=0$ について対称だから、$k>0$ としてよい。法線ベクトル $(1,-1,-k)$ と $(0,0,1)$ から、この平面と $xy$ 平面のなす鋭角 $\varphi$ は $\cos\varphi=\dfrac k{\sqrt{k^2+2}}$ をみたす。切り口の $xy$ 平面への正射影の面積を $S_0$ とすると $S=\dfrac{S_0}{\cos\varphi}$ である。`,
    R`$|z|\le1$ より、正射影は正方形 $|x|\le1,\ |y|\le1$ のうち $|x-y|\le k$ をみたす部分である。`,
    R`$k\ge2$ のとき、正方形の中ではつねに $|x-y|\le2\le k$ だから $S_0=4$。よって $S=4\sqrt{1+\dfrac2{k^2}}>4$ であり、また $S\le4\sqrt{1+\dfrac24}=2\sqrt6<4\sqrt2$。`,
    R`$0<k\le2$ のとき、正方形から直角をはさむ 2 辺が $2-k$ の直角二等辺三角形を 2 つ除くので $S_0=4-(2-k)^2=k(4-k)$、$S=(4-k)\sqrt{k^2+2}$。$g(k)=S^2=(k-4)^2(k^2+2)=k^4-8k^3+18k^2-16k+32$ とおくと $g'(k)=4k^3-24k^2+36k-16=4(k-4)(k-1)^2$。$0\le k\le2$ で $g'(k)\le0$ であり、等号は $k=1$ だけだから、$g(k)$ はこの範囲で減少する。よって $24=g(2)\le S^2<g(0)=32$、すなわち $2\sqrt6\le S<4\sqrt2$。`,
    R`(iii) ではつねに $4<S<4\sqrt2$ だから、(i)(ii) と合わせて、最大値 $4\sqrt2$、最小値 $4$。` ],
  note: R`$k=1$ のとき切り口は正六角形です。導関数はそこで 0 になりますが、符号が変わらないので、$k$ を横軸にしたグラフは一瞬だけ水平になって下り続けます。「いちばん整った形が最大」という予想が外れる例です。採点で見るのは、平面をもれなく分けたか（$z=0$ と $x=y$ も）、切り口の面積を求めた式、$S$ が減少し続ける理由の 3 つです。平面の傾きの角や $\frac1k$ を変数にしても、六角形の面積を直接求めても正解です。` },

{ id: "s12", field: "空間図形", title: "6 つの中点を通る球", scope: "文理共通", min: 35, lv: 3, fig: "s12",
  st: R`四面体 ABCD の 6 つの辺の中点が、すべて半径 1 の 1 つの球面上にある。このとき、6 つの辺の長さの 2 乗の和を求めよ。また、辺 AB の長さのとりうる値の範囲を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: "向かい合う辺の中点を結ぶ 3 本の線分に注目し、球の中心を始点とするベクトルで表す", ok: 1, why: "3 本の線分は、どれも同じ点を中点にもちます。6 つの条件が「同じ中点をもつ 3 本の弦」という 1 つの形にまとまります。" },
    { t: "条件が対称なので、正四面体として計算する", c: "ground", why: "2 乗の和の値は合いますが、ほかの四面体でも同じ値になる理由がありません。AB の範囲も求められません。" },
    { t: "A, B, C, D の座標を 12 個の文字でおき、6 つの条件を連立する", c: "fix", why: "間違いではありませんが、文字が多すぎて見通しが立ちません。中点の組をまとめて、使う文字を 4 つのベクトルに減らします。" },
    { t: "6 辺の長さを文字でおき、中点どうしの距離を中点連結定理で表す", c: "trans", why: "中点どうしの距離だけでは、「球の中心からの距離がどれも 1」という条件が式に入りません。中点を結ぶ平行四辺形が円に内接するから長方形、と進めば解けますが、その道でも、球の中心がどこにあるかを示します。" } ] },
  key: { q: R`球の中心を始点とする。向かい合う 1 組の辺の中点を $\vec g+\vec u,\ \vec g-\vec u$ と表すとき、2 点がどちらも球面上にあることからわかるのは？`, opts: [
    { t: R`$\vec g\cdot\vec u=0$`, ok: 1, why: R`$|\vec g+\vec u|^2=|\vec g-\vec u|^2$ を展開すると、$4\vec g\cdot\vec u=0$ です。弦の中点と中心を結ぶ線は、弦に垂直だということです。` },
    { t: R`$\vec g=\vec0$`, c: "ground", why: R`1 本の弦の中点は、球の中心とは限りません。$\vec g=\vec0$ は、3 本の弦をすべて使って初めて言えます。` },
    { t: R`$|\vec u|=1$`, c: "ground", why: R`それは弦が直径のときだけです。一般には $|\vec g|^2+|\vec u|^2=1$ です。` },
    { t: R`$|\vec g|=|\vec u|$`, c: "alg", why: R`$|\vec g+\vec u|^2=|\vec g-\vec u|^2$ を展開すると、$|\vec g|^2$ と $|\vec u|^2$ は両辺で消えます。残るのは内積です。` } ] },
  calc: [
    { ren: 1, q: R`中心 O、半径 3 の球面上に 2 点 K, L があり、線分 KL の中点を N とすると $ON=1$ である。KL の長さは？`, ans: "4*sqrt(2)", hint: R`$\overrightarrow{OK}=\vec g+\vec u,\ \overrightarrow{OL}=\vec g-\vec u$ とおくと、$|\vec g|=1$ です。$\vec g\cdot\vec u=0$ を使います。`,
      traps: [["2*sqrt(2)", R`それは $|\vec u|$、つまり弦の半分の長さです。`, "trans"], ["4", R`$|\vec g|+|\vec u|=3$ としています。2 つのベクトルは垂直なので、足せるのは大きさの 2 乗です。`, "alg"], ["2*sqrt(10)", R`$|\vec u|^2=9+1$ としています。$|\vec g|^2+|\vec u|^2=9$ です。`, "alg"]], after: R`$|\vec u|^2=9-1=8$ なので、$KL=2|\vec u|=4\sqrt2$ です。` },
    { q: "四面体 ABCD の 6 つの辺の長さの 2 乗の和は？", ans: "48", hint: R`辺 AC, BC, BD, AD の中点を順に結ぶと、2 辺が $\frac{AB}2,\ \frac{CD}2$ の長方形ができます。対角線の長さを調べます。向かい合う辺の組は 3 つあります。`,
      traps: [["16", "それは向かい合う 1 組だけの和です。", "case"], ["96", "16 は 2 辺分の和で、組は 3 つです。辺の数の 6 をかけています。", "trans"], ["12", R`それは中点を結んだ線分 $\frac{AB}2$ などの 2 乗の和です。もとの辺に戻します。`, "alg"]], after: R`$AB^2+CD^2=16$ で、ほかの 2 組も同じです。1 辺 $2\sqrt2$ の正四面体なら $6\times8=48$ で、合っています。` },
    { q: R`AB の長さは $0<AB<L$ の範囲のすべての値をとる。$L$ は？`, ans: "4", hint: R`$AB^2=16-CD^2$ で、CD はいくらでも 0 に近づけます。`,
      traps: [["2*sqrt(2)", "正四面体のときの値です。AB をもっと長く、CD を短くできます。", "ground"], ["2", R`$\frac{AB}2$ の範囲です。中点を結ぶ線分は、もとの辺の半分です。`, "trans"], ["16", R`$AB^2$ の範囲です。平方根をとります。`, "alg"]], after: R`$CD=0$ では四面体にならないので、$L$ 自身はとれません。` } ],
  hole: { lines: [
    { t: R`球の中心を始点とし、A, B, C, D の位置ベクトルを $\vec a,\vec b,\vec c,\vec d$ とする。向かい合う辺の中点を結ぶ 3 本の線分は、どれも $\vec g=\frac{\vec a+\vec b+\vec c+\vec d}4$ の点 G を中点にもつ。`, why: R`たとえば AB の中点と CD の中点の、さらに中点は $\frac12\left(\frac{\vec a+\vec b}2+\frac{\vec c+\vec d}2\right)$ です。` },
    { t: "3 本の線分は球の弦である。球の弦が互いに中点で交わるのは直径のときだけだから、G は球の中心である。", bad: 1 },
    { t: "よって 3 本の線分の長さは 2 である。AC, BC, BD, AD の中点を順に結ぶと、対角線の長さがどちらも 2 の平行四辺形、つまり長方形になる。", why: "対角線が互いに中点で交わり、長さも等しいので、長方形です。" },
    { t: R`中点連結定理より、この長方形の 2 辺は $\frac{AB}2,\ \frac{CD}2$ だから $AB^2+CD^2=16$。ほかの 2 組も同様で、6 辺の 2 乗の和は 48 である。`, why: R`$\frac{AB^2}4+\frac{CD^2}4=2^2$ です。` },
    { t: R`また、$AB^2=16-CD^2<16$ より、$0<AB<4$ が必要である。`, why: "「必要である」と書いているので正しい行です。この範囲の値をすべてとることは、このあとに別に示します。" } ],
    c: "ground", fix: R`球の中心を通らない平面で球を切ると、切り口の円の直径どうしは互いに中点で交わりますが、球の直径ではありません。2 本の弦だけでは足りないのです。G が中心でないなら、中心と G を結ぶ直線は 3 本の弦のすべてに垂直になります。3 本は同じ平面上にないので、これは起こりません。この理由を書きます。` },
  model: [
    R`球の中心を O とし、O を始点とする A, B, C, D の位置ベクトルを $\vec a,\vec b,\vec c,\vec d$ とする。$\vec g=\dfrac{\vec a+\vec b+\vec c+\vec d}4,\ \vec u=\dfrac{\vec a+\vec b-\vec c-\vec d}4,\ \vec v=\dfrac{\vec a-\vec b+\vec c-\vec d}4,\ \vec w=\dfrac{\vec a-\vec b-\vec c+\vec d}4$ とおくと、辺 AB, CD の中点は $\vec g\pm\vec u$、AC, BD の中点は $\vec g\pm\vec v$、AD, BC の中点は $\vec g\pm\vec w$ である。`,
    R`これらの大きさはすべて 1 だから、$|\vec g+\vec u|^2=|\vec g-\vec u|^2$ より $\vec g\cdot\vec u=0$。同様に $\vec g\cdot\vec v=\vec g\cdot\vec w=0$。`,
    R`$\overrightarrow{AB}=-2(\vec v+\vec w),\ \overrightarrow{AC}=-2(\vec u+\vec w),\ \overrightarrow{AD}=-2(\vec u+\vec v)$ だから、$\vec g$ はこの 3 つのベクトルのすべてと内積が 0 である。ABCD は四面体なので、$\vec g=p\overrightarrow{AB}+q\overrightarrow{AC}+r\overrightarrow{AD}$ と表せる。両辺と $\vec g$ の内積をとって $|\vec g|^2=0$、よって $\vec g=\vec0$。したがって $|\vec u|=|\vec v|=|\vec w|=1$。`,
    R`$\overrightarrow{CD}=2(\vec w-\vec v)$ だから $AB^2+CD^2=4|\vec v+\vec w|^2+4|\vec w-\vec v|^2=8(|\vec v|^2+|\vec w|^2)=16$。同様に $AC^2+BD^2=16,\ AD^2+BC^2=16$。よって 6 辺の長さの 2 乗の和は $48$。`,
    R`**AB の範囲** $CD>0$ より $AB^2=16-CD^2<16$ だから、$0<AB<4$ が必要である。`,
    R`逆に $0<L<4$ とする。$\cos\dfrac\theta2=\dfrac L4$ となる $\theta\ (0^\circ<\theta<180^\circ)$ をとり、なす角が $\theta$ の単位ベクトル $\vec v,\vec w$ と、その両方に垂直な単位ベクトル $\vec u$ をとる。O を始点として $\vec a=\vec u+\vec v+\vec w,\ \vec b=\vec u-\vec v-\vec w,\ \vec c=-\vec u+\vec v-\vec w,\ \vec d=-\vec u-\vec v+\vec w$ とする。`,
    R`$\vec u,\vec v,\vec w$ は 1 次独立（始点をそろえたとき同じ平面上にない）だから、$\vec v+\vec w,\ \vec u+\vec w,\ \vec u+\vec v$ も 1 次独立で、A, B, C, D は四面体をつくる。その 6 辺の中点は $\pm\vec u,\pm\vec v,\pm\vec w$ で、すべて O を中心とする半径 1 の球面上にある。また $AB=2|\vec v+\vec w|=4\cos\dfrac\theta2=L$ である。`,
    R`以上より、2 乗の和は $48$、AB の範囲は $0<AB<4$。` ],
  note: R`$\overrightarrow{AB}\cdot\overrightarrow{CD}=-4(\vec v+\vec w)\cdot(\vec w-\vec v)=4(|\vec v|^2-|\vec w|^2)=0$ なので、この四面体では向かい合う辺が 3 組とも垂直です。逆に、向かい合う辺が 3 組とも垂直な四面体では、6 辺の中点が 1 つの球面上にあります。採点で見るのは、3 本の線分の中点が球の中心と一致する理由、向かい合う辺の 2 乗の和、AB が範囲のすべての値をとる例の 3 つです。4 つの中点がつくる平行四辺形が円に内接するから長方形、と図形で進めても正解です。そのときも、2 つの長方形を使って、球の中心が対角線の交点にあることを示します。` },

{ id: "s13", field: "空間図形", title: "2 つの接点の中点", scope: "文理共通", min: 35, lv: 3, fig: "s13",
  st: R`座標空間に、原点 O を中心とする半径 1 の球面 $S$ と点 $A(2,0,0)$ がある。A を通り、$S$ と共有点をもたない直線 $\ell$ に対して、$\ell$ を含み $S$ に接する平面は 2 つある。その 2 つの接点を結ぶ線分の中点を M とする。$\ell$ がこの条件をみたしながら動くとき、点 M 全体がつくる図形を求め、その面積を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`O から $\ell$ に垂線 OH を下ろし、M を H だけで表す`, ok: 1, why: R`H を通り $\ell$ に垂直な平面で切ると、円とその外の点 H から引いた 2 本の接線の図になります。平面図形の問題に直せます。` },
    { t: R`$\ell$ の方向ベクトルを成分でおき、2 つの接平面の方程式を求めて接点の座標を出す`, c: "fix", why: "間違いではありませんが、根号を含む座標が 2 組出てきます。接点を別々に求めずに、中点だけを表す方法を探します。" },
    { t: R`A から $S$ に引いた接線の接点は 1 つの円をつくるので、M もその円の上を動くと考える`, c: "trans", why: R`$\ell$ は $S$ に接していません。M は球面上の 2 点を結ぶ線分の中点なので、球の内部にあります。その円は、M の動く範囲の境目として出てきます。` },
    { t: "M はいつも球の内部にあるので、球の内部全体を答えとする", c: "nec", why: R`球の内部にあることは必要条件の 1 つです。$\ell$ が A を通るという条件をまだ使っていません。` } ] },
  key: { q: R`$OH=h\ (h>1)$ とする。OM の長さは？`, opts: [
    { t: R`$\dfrac1h$`, ok: 1, why: R`接点の 1 つを P とすると、三角形 OPH は P で直角で、PM は OH に垂直です。相似から $OM\cdot OH=OP^2=1$ です。` },
    { t: R`$\dfrac h2$`, c: "ground", why: R`M は OH の中点とは限りません。たとえば $h=2$ なら $OM=\frac12$ で、OH の半分の 1 とは違います。` },
    { t: R`$\sqrt{1-\dfrac1{h^2}}$`, c: "trans", why: "それは PM の長さ、つまり 2 つの接点の距離の半分です。" },
    { t: R`$\sqrt{h^2-1}$`, c: "trans", why: "それは H から接点までの長さです。" } ] },
  calc: [
    { ren: 1, q: R`半径 2 の球の中心から、直線 $m$ までの距離は 3 である。$m$ を含んで球に接する 2 つの平面の、2 つの接点の距離は？`, ans: "4*sqrt(5)/3", hint: R`球の中心を O、O から $m$ に下ろした垂線の足を H、接点を P とすると、三角形 OPH は P で直角です。P から OH に下ろした垂線の長さの 2 倍を求めます。`,
      traps: [["2*sqrt(5)/3", "P から OH に下ろした垂線の長さです。2 つの接点の距離は、その 2 倍です。", "trans"], ["2*sqrt(5)", R`H から接点までの長さ $\sqrt5$ を 2 倍しています。2 つの接点と H は、一直線上にありません。`, "trans"], ["2*sqrt(35)/3", R`O から中点までの距離を $\frac13$ としています。半径が 2 なので、相似から出る積は $OP^2=4$ です。`, "trans"]], after: R`O から 2 接点の中点までの距離は $\frac43$ なので、求める距離は $2\sqrt{4-\frac{16}9}=\frac{4\sqrt5}3$ です。` },
    { q: "問題の点 M 全体がつくる図形の面積は？", ans: "3*pi/4", hint: R`$\overrightarrow{OM}=\dfrac{\overrightarrow{OH}}{OH^2}$ と $\overrightarrow{OH}\cdot\overrightarrow{OA}=OH^2$ から、$\overrightarrow{OM}\cdot\overrightarrow{OA}$ を求めます。$OH>1$ も使います。`,
      traps: [["pi", R`$OM<1$ から半径 1 の円としていませんか。M がある平面は O を通らないので、球を切った円の半径は 1 より小さくなります。`, "trans"], ["3*pi", R`半径を $\sqrt3$ としています。それは A から $S$ に引いた接線の長さです。`, "trans"], ["5*pi/4", R`$y^2+z^2<1-\frac14$ です。$\frac14$ を足しています。`, "alg"], ["15*pi/16", R`M の $x$ 座標を $\frac14$ としています。$\ell\perp OA$ のとき $OH=2$ で、$OM=\frac1{OH}=\frac12$ です。`, "alg"]], after: R`平面 $x=\frac12$ 上の、半径 $\frac{\sqrt3}2$ の円の内部です。円周は含みませんが、面積は変わりません。` } ],
  hole: { lines: [
    { t: R`O から $\ell$ に下ろした垂線の足を H とする。$\ell$ は $S$ と共有点をもたないから $OH>1$ である。`, why: "直線と球面の位置関係を、中心からの距離に直しています。" },
    { t: R`2 つの接点を P, Q とすると、O, H, P, Q は H を通り $\ell$ に垂直な平面上にある。この平面で HP, HQ は円の接線だから、M は線分 OH 上にあり、$\angle OPH=90^\circ,\ PM\perp OH$ より $OM\cdot OH=OP^2=1$。よって $\overrightarrow{OM}=\dfrac{\overrightarrow{OH}}{OH^2}$ である。`, why: R`接平面は $\ell$ を含むので、OP は $\ell$ に垂直です。H を通り $\ell$ に垂直な平面は O を通るので、P もその上にあります。` },
    { t: R`$\overrightarrow{OH}\cdot\overrightarrow{AH}=0$ より $\overrightarrow{OH}\cdot\overrightarrow{OA}=OH^2$。よって $\overrightarrow{OM}\cdot\overrightarrow{OA}=1$ となり、M は平面 $x=\frac12$ 上にある。`, why: R`H が A と一致するときも $\overrightarrow{AH}=\vec0$ なので成り立ちます。` },
    { t: R`また $OM=\dfrac1{OH}<1$ だから、M は平面 $x=\frac12$ 上の円の内部 $y^2+z^2<\frac34$ にある。`, why: R`$\frac14+y^2+z^2<1$ です。` },
    { t: R`したがって、M 全体がつくる図形はこの円の内部で、面積は $\frac34\pi$ である。`, bad: 1 } ],
    c: "nec", fix: R`ここまでで示したのは「M は円の内部にある」ことだけです。円の内部の一部しか通らないなら、面積は小さくなります。円の内部の点 M を任意に 1 つとり、$\overrightarrow{OH}=\frac{\overrightarrow{OM}}{OM^2}$ で H を決めると、直線 HA（H が A と一致するなら、A を通り OA に垂直な直線）が条件をみたす $\ell$ になることを書きます。` },
  model: [
    R`O から $\ell$ に下ろした垂線の足を H、$\ell$ の方向ベクトルを $\vec d$ とする。$\ell$ が $S$ と共有点をもたない条件は $OH>1$ である。`,
    R`**M を H で表す** $S$ 上の点 P における接平面は、$\overrightarrow{OP}\cdot\overrightarrow{OX}=1$ をみたす点 X の全体である。これが $\ell$ を含む条件は、$\overrightarrow{OP}\cdot\overrightarrow{OH}=1$ かつ $\overrightarrow{OP}\cdot\vec d=0$。$\overrightarrow{OH}$ と $\vec d$ の両方に垂直な単位ベクトルを $\vec e$ とすると、$\overrightarrow{OH}\perp\vec d$ と後の式から $\overrightarrow{OP}=s\overrightarrow{OH}+t\vec e$ と書ける。前の式と $|\overrightarrow{OP}|=1$ から $s=\dfrac1{OH^2},\ t=\pm\sqrt{1-\dfrac1{OH^2}}$。`,
    R`$OH>1$ だから接点はちょうど 2 つあり、その中点は $\overrightarrow{OM}=\dfrac{\overrightarrow{OH}}{OH^2}$ …①。`,
    R`**必要条件** A は $\ell$ 上にあるから $\overrightarrow{OH}\cdot\overrightarrow{HA}=0$、すなわち $\overrightarrow{OH}\cdot\overrightarrow{OA}=OH^2$。①より $\overrightarrow{OM}\cdot\overrightarrow{OA}=1$ で、$A(2,0,0)$ だから M の $x$ 座標は $\dfrac12$。また $OM=\dfrac1{OH}<1$ だから、$M\left(\dfrac12,y,z\right)$ とおくと $y^2+z^2<\dfrac34$ …②。`,
    R`**十分条件** 逆に、②をみたす $M\left(\dfrac12,y,z\right)$ を任意にとる。$\dfrac12\le OM<1$ である。$\overrightarrow{OH}=\dfrac{\overrightarrow{OM}}{OM^2}$ で点 H を定めると $OH=\dfrac1{OM}>1$。また $\overrightarrow{OM}\cdot\overrightarrow{OA}=1$ より $\overrightarrow{OH}\cdot\overrightarrow{OA}=\dfrac1{OM^2}=OH^2$ だから、$\overrightarrow{OH}\cdot\overrightarrow{HA}=0$。`,
    R`H が A と異なるときは直線 HA を、一致するときは A を通り OA に垂直な直線の 1 つを $\ell$ とする。どちらの場合も $\ell$ は A を通り、O から $\ell$ に下ろした垂線の足は H で、$OH>1$ だから $S$ と共有点をもたない。①より、この $\ell$ に対する中点の位置ベクトルは $\dfrac{\overrightarrow{OH}}{OH^2}=\overrightarrow{OM}$ となり、はじめにとった M と一致する。`,
    R`したがって、M 全体がつくる図形は、平面 $x=\dfrac12$ 上の円 $y^2+z^2=\dfrac34$ の内部（円周は含まない）である。その面積は $\dfrac34\pi$。` ],
  note: R`平面で、円の外の点から引いた 2 本の接線の接点を結ぶ直線（極線）を考えると、同じ式 $\overrightarrow{OM}\cdot\overrightarrow{OA}=1$ が出てきます。A から $S$ に引いた接線の接点がつくる円は、ちょうどこの図形の境目 $y^2+z^2=\frac34$ です。採点で見るのは、M を H で表した式、平面 $x=\frac12$ と $OM<1$ の両方、円の内部のどの点にも $\ell$ があることの 3 つです。図形は「$x=\frac12,\ y^2+z^2<\frac34$」と式で書いても、2 つの接点の座標を求めてから中点をとっても正解です。円周を含まないことも書きます。` },

{ id: "s14", field: "空間図形", title: "軸と平面に立ち寄る最短経路", scope: "文理共通", min: 30, lv: 3, fig: "s14",
  st: R`$b$ を正の定数とし、座標空間に 2 点 $A(4,0,3),\ B(0,3,b)$ をとる。点 P は $z$ 軸上を、点 Q は $xy$ 平面上を、それぞれ自由に動く（P と Q は一致してもよい）。$AP+PQ+QB$ の最小値を $b$ を用いて表せ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: "P を固定して Q だけを動かし、最小値を P の高さの式で表してから P を動かす", ok: 1, why: "Q についての最小は、平面での折り返しで求まります。残る変数は P の高さだけになります。" },
    { t: R`B を $xy$ 平面で折り返した点を $B'$ とし、線分 $AB'$ の長さを答えにする`, c: "eq", why: R`$AP+PQ+QB\ge AB'$ は正しい式ですが、線分 $AB'$ は $z$ 軸と交わりません。等号が成り立たないので、最小値になりません。` },
    { t: "P と Q の座標を 3 文字でおき、3 つの根号の和をそのまま調べる", c: "fix", why: "間違いではありませんが、3 文字を同時に動かすのは大変です。先に Q だけを動かして、文字を 1 つに減らします。" },
    { t: "P と Q がどちらも原点にあるときが最短だと考え、OA+OB を答えにする", c: "ground", why: R`$b$ が大きいときは正しいのですが、$b=1$ では P を高さ $\frac57$ に置くほうが短くなります。$b$ によって事情が変わります。` } ] },
  key: { q: R`$P(0,0,p)\ (p>0)$ を固定し、Q を $xy$ 平面上で動かす。$PQ+QB$ の最小値は？`, opts: [
    { t: R`$\sqrt{9+(p+b)^2}$`, ok: 1, why: R`B を折り返した $B'(0,3,-b)$ と P の距離です。$z$ 座標の差は $p+b$ です。` },
    { t: R`$\sqrt{9+(p-b)^2}$`, c: "trans", why: R`それは P と B の直線距離です。線分 PB は $xy$ 平面を通らないので、Q に立ち寄れません。` },
    { t: R`$p+\sqrt{9+b^2}$`, c: "eq", why: R`それは Q を原点に置いたときの値です。もっと短い Q があります。` },
    { t: R`$\sqrt{9+p^2+b^2}$`, c: "alg", why: R`$z$ 座標の差 $p+b$ をまとめて 2 乗します。$2pb$ が抜けています。` } ] },
  calc: [
    { ren: 1, q: R`点 R が $z$ 軸上を動くとき、2 点 $C(1,0,2),\ D(0,3,5)$ について、$CR+RD$ の最小値は？`, ans: "5", hint: R`$R(0,0,r)$ とおくと $CR=\sqrt{1+(r-2)^2},\ RD=\sqrt{9+(r-5)^2}$ です。これを、平面上の 2 本の線分の長さとみます。`,
      traps: [["sqrt(19)", R`線分 CD の長さです。線分 CD は $z$ 軸と交わらないので、R に立ち寄れません。`, "eq"], ["sqrt(13)", R`平面に置くとき、C と D を縦軸の同じ側に置いています。反対側に置かないと、折れ線を一直線にできません。`, "trans"], ["(sqrt(13)+3*sqrt(5))/2", "R を、C と D のちょうど中間の高さに置いた値です。軸までの距離が 1 と 3 で違うので、最小になる高さは中間からずれます。", "ground"]], after: R`平面上の 2 点 $(-1,2)$ と $(3,5)$ の距離 $\sqrt{4^2+3^2}$ です。R の高さは $2+3\cdot\frac14=\frac{11}4$ です。` },
    { q: R`$b=1$ のとき、$AP+PQ+QB$ の最小値は？`, ans: "sqrt(65)", hint: R`鍵の式で残った P の高さ $p$ の関数を、平面上の折れ線の長さとみます。一直線になるときの $p$ も求めます。`,
      traps: [["5+sqrt(10)", R`P も Q も原点に置いた値です。$b=1$ では一直線にできるので、もっと短くなります。`, "ground"], ["sqrt(41)", R`線分 $AB'$ の長さです。この線分は $z$ 軸を通りません。$z$ 軸のまわりに開いてから結びます。`, "eq"], ["sqrt(53)", R`B を $xy$ 平面で折り返すのを忘れています。縦の差は $3+1=4$ です。`, "trans"]], after: R`$\sqrt{7^2+4^2}=8.06\cdots$ です。$5+\sqrt{10}=8.16\cdots$ より少し短くなります。` },
    { q: R`$b=4$ のとき、$AP+PQ+QB$ の最小値は？`, ans: "10", hint: R`$b=1$ と同じように一直線に結ぶと、P はどの高さに来るでしょうか。鍵の式は、P の高さが 0 以上のときの式です。`,
      traps: [["7*sqrt(2)", R`$\sqrt{7^2+7^2}$ ですね。$b=4$ では、直線が縦軸を高さ $-1$ で通ります。$p\ge0$ として作った式なので、この P は使えません。`, "dom"], ["sqrt(74)", R`線分 $AB'$ の長さです。この線分は $z$ 軸を通りません。`, "eq"]], after: R`P も Q も原点のとき、$OA+OB=5+5$ です。$7\sqrt2=9.89\cdots$ は実現しません。` } ],
  hole: { lines: [
    { t: R`$P(0,0,p)$ とおく。$p<0$ のとき、P を $(0,0,-p)$ に替えると PQ は変わらず AP は短くなるから、$p\ge0$ としてよい。`, why: R`$p<0$ のとき $|p-3|>|-p-3|$ です。変数の範囲を先に絞っています。` },
    { t: R`$B'(0,3,-b)$ とすると $PQ+QB=PQ+QB'\ge PB'=\sqrt{9+(p+b)^2}$ で、線分 $PB'$ と $xy$ 平面の交点に Q をとると等号が成り立つ。`, why: R`P の高さは 0 以上、$B'$ の高さは負なので、線分 $PB'$ は $xy$ 平面と交わります。` },
    { t: R`座標平面上に $A_1(-4,3)$、$P_1(0,p)$、$B_1(3,-b)$ をとると、$AP+PB'=A_1P_1+P_1B_1\ge A_1B_1=\sqrt{49+(b+3)^2}$。`, why: R`$AP=\sqrt{16+(p-3)^2}$ なので、長さが一致しています。不等式としては、いつでも正しい式です。` },
    { t: R`等号は、$P_1$ が線分 $A_1B_1$ と縦軸の交点のとき成り立つから、最小値は $\sqrt{49+(b+3)^2}$ である。`, bad: 1 } ],
    c: "dom", fix: R`交点の高さは $\frac{9-4b}7$ で、$b>\frac94$ のとき負になります。1 行目で $p\ge0$ と決めたので、この $P_1$ はとれません。$b>\frac94$ では等号が成り立たず、最小値は $p=0$ のときの $5+\sqrt{b^2+9}$ です。` },
  model: [
    R`$P(0,0,p)$ とおく。$p<0$ のとき、P を $P'(0,0,-p)$ に替えると、$xy$ 平面上のどの点 Q に対しても $P'Q=PQ$ であり、$AP'=\sqrt{16+(p+3)^2}<\sqrt{16+(p-3)^2}=AP$ となる。よって、最小値を求めるには $p\ge0$ としてよい。`,
    R`$B'(0,3,-b)$ とすると、$xy$ 平面上の点 Q に対して $QB=QB'$ だから $PQ+QB\ge PB'=\sqrt{9+(p+b)^2}$。$p\ge0>-b$ より線分 $PB'$ は $xy$ 平面と交わり、その交点を Q とすると等号が成り立つ。したがって、$p\ge0$ における $f(p)=\sqrt{16+(p-3)^2}+\sqrt{9+(p+b)^2}$ の最小値を求めればよい。`,
    R`座標平面上に $A_1(-4,3),\ B_1(3,-b),\ P_1(0,p)$ をとると $f(p)=A_1P_1+P_1B_1$ である。直線 $A_1B_1$ と縦軸の交点の縦座標は $3-\dfrac47(b+3)=\dfrac{9-4b}7$。`,
    R`**(i) $0<b\le\dfrac94$ のとき** $f(p)\ge A_1B_1=\sqrt{49+(b+3)^2}$ で、$p=\dfrac{9-4b}7\ (\ge0)$ のとき等号が成り立つ。よって最小値は $\sqrt{b^2+6b+58}$。`,
    R`**(ii) $b>\dfrac94$ のとき** $c=\sqrt{b^2+9}$ とおく。コーシー・シュワルツの不等式より、$p\ge0$ のとき $5\sqrt{4^2+(3-p)^2}\ge4\cdot4+3(3-p)=25-3p$、$c\sqrt{3^2+(b+p)^2}\ge3\cdot3+b(b+p)=c^2+bp$。`,
    R`よって $f(p)\ge\left(5-\dfrac35p\right)+\left(c+\dfrac bcp\right)=5+c+\left(\dfrac bc-\dfrac35\right)p$。$b>\dfrac94$ より $25b^2-9(b^2+9)=16b^2-81>0$、すなわち $\dfrac bc>\dfrac35$ だから、$f(p)\ge5+c$。$p=0$（P も Q も原点）のとき $f(0)=5+c$ となるから、最小値は $5+\sqrt{b^2+9}$。`,
    R`以上より、最小値は $0<b\le\dfrac94$ のとき $\sqrt{b^2+6b+58}$、$b>\dfrac94$ のとき $5+\sqrt{b^2+9}$。` ],
  note: R`$b=\frac94$ では、2 つの式はどちらも $\frac{35}4$ になり、つながっています。(ii) は図でも説明できます。$b>\frac94,\ p>0$ のとき原点は三角形 $A_1P_1B_1$ の内部にあるので、2 辺の和 $A_1P_1+P_1B_1$ は、内側の折れ線 $A_1O+OB_1$ より長くなります。採点で見るのは、$p<0$ を除いてよい理由、等号が成り立つ P と Q が本当にとれるか、$b$ による場合分けの 3 つです。境目の $b=\frac94$ は、どちらの場合に入れても、答えを $\sqrt{49+(b+3)^2}$ の形のまま書いても正解です。(ii) は、微分して増加することを示してもかまいません。` },

{ id: "s15", field: "空間図形", title: "向かい合う辺が等しい四面体と 2 つの球", scope: "文理共通", min: 30, lv: 2, fig: "s15",
  st: R`四面体 ABCD は $AB=CD=6,\ AC=BD,\ AD=BC$ をみたし、半径 $\sqrt{13}$ の球に内接している。この四面体に内接する球の半径の最大値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: "四面体を直方体に埋め込み、直方体の 3 辺の長さで条件を表す", ok: 1, why: "向かい合う辺がそれぞれ等しいので、6 本の辺は直方体の 6 つの面の対角線になります。外接球の直径は、直方体の対角線です。" },
    { t: R`正四面体のときに最大になると考え、外接球の半径の $\frac13$ を答えにする`, c: "eq", why: R`半径 $\sqrt{13}$ の球に内接する正四面体の 1 辺は $5.88\cdots$ で、$AB=6$ と合いません。この条件では正四面体になれません。` },
    { t: R`$AC=p,\ AD=q$ とおき、余弦定理で底面積と高さを求めて体積を出す`, c: "fix", why: "間違いではありませんが、高さの計算が重くなります。向かい合う辺が等しい形なら、直方体から 4 つの角を切り落とすと体積が出ます。" },
    { t: "体積が最大の四面体を探し、そのときの内接球の半径を答えにする", c: "ground", why: R`内接球の半径は、体積 $V$ のほかに表面積 $F$ でも決まります（$V=\frac13rF$）。体積が最大のときに半径も最大になるとは、調べるまで言えません。` } ] },
  key: { q: R`直方体の 3 辺を $x,y,z$ とし、AB, CD を 2 辺が $x,y$ の面の対角線とする。条件を表す式は？`, opts: [
    { t: R`$x^2+y^2=36,\quad x^2+y^2+z^2=52$`, ok: 1, why: R`外接球の直径 $2\sqrt{13}$ が直方体の対角線なので、2 乗は 52 です。` },
    { t: R`$x^2+y^2=36,\quad x^2+y^2+z^2=13$`, c: "trans", why: "直方体の対角線は外接球の直径です。半径のまま使っています。" },
    { t: R`$x^2+y^2=36,\quad x^2+y^2+z^2=26$`, c: "alg", why: R`直径 $2\sqrt{13}$ の 2 乗は $4\cdot13$ です。` },
    { t: R`$x=6,\quad x^2+y^2+z^2=52$`, c: "trans", why: "四面体の辺 AB は、直方体の面の対角線です。直方体の辺と取り違えています。" } ] },
  calc: [
    { ren: 1, q: R`3 辺の長さが 1, 2, 3 の直方体の 8 個の頂点から、どの 2 つも直方体の辺で結ばれていない 4 つを選び、四面体をつくる。この四面体に内接する球の半径は？`, ans: "3/7", hint: R`体積は、直方体から角の三角錐を 4 つ除いて求めます。4 つの面は、3 辺が $\sqrt5,\sqrt{10},\sqrt{13}$ の合同な三角形です。$(\text{体積})=\frac13\times(\text{半径})\times(\text{表面積})$ を使います。`,
      traps: [["1/7", R`体積を表面積で割っただけです。$\frac13$ の分だけ小さくなっています。`, "alg"], ["12/7", "表面積を面 1 つ分だけで計算しています。面は 4 つあります。", "case"], ["9/7", "四面体の体積を、直方体の体積の 6 としています。角の三角錐を 4 つ除きます。", "trans"]], after: R`体積は $6-4\cdot1=2$、1 つの面の面積は $\frac72$ なので、半径は $\frac{3\cdot2}{14}=\frac37$ です。` },
    { q: "問題の四面体 ABCD の、内接球の半径の最大値は？", ans: "6/5", hint: R`鍵の式の $x,y,z$（直方体の 3 辺）を使います。$z$ は 1 つの値に決まり、1 つの面の面積は $\frac12\sqrt{x^2y^2+y^2z^2+z^2x^2}$ です。半径を $xy$ で表します。`,
      traps: [["sqrt(13)/3", R`$x=y=z$（正四面体）でなければ実現しない値です。$x^2+y^2=36,\ z=4$ とは両立しません。`, "eq"], ["2/5", R`$V=\frac13r\times(\text{表面積})$ の $\frac13$ を忘れています。`, "alg"], ["24/5", "表面積を面 1 つ分だけで計算しています。面は 4 つあります。", "case"]], after: R`$x=y=3\sqrt2,\ z=4$ のとき、体積 24、表面積 60 で、$\dfrac{3\cdot24}{60}=\dfrac65$ です。$\dfrac{\sqrt{13}}3=1.2018\cdots$ とは、わずかに違います。` } ],
  hole: { lines: [
    { t: R`向かい合う 2 辺の一方を含み他方に平行な平面を、3 組の辺について 2 つずつとると、四面体の 6 辺を面の対角線とする平行六面体ができる。$AB=CD,\ AC=BD,\ AD=BC$ より、どの面も 2 本の対角線の長さが等しいから長方形で、これは直方体である。3 辺を $x,y,z$ とし、AB, CD を 2 辺が $x,y$ の面の対角線とする。`, why: "AB を含む面のもう 1 本の対角線は、向かいの面の対角線 CD に平行で長さも等しくなります。ほかの面も同じなので、直方体に埋め込めます。" },
    { t: R`$x^2+y^2=36$ であり、外接球の直径が直方体の対角線だから $x^2+y^2+z^2=52$、よって $z=4$ である。`, why: R`$(2\sqrt{13})^2=52$ です。` },
    { t: R`体積は $\frac13xyz$、4 つの面の面積はどれも $\frac12\sqrt{x^2y^2+y^2z^2+z^2x^2}$ だから、内接球の半径を $r$ とすると $\dfrac1{4r^2}=\dfrac1{x^2}+\dfrac1{y^2}+\dfrac1{z^2}$。`, why: R`$r=\dfrac{xyz}{2\sqrt{x^2y^2+y^2z^2+z^2x^2}}$ を変形した式です。` },
    { t: R`$(x^2+y^2+z^2)\left(\dfrac1{x^2}+\dfrac1{y^2}+\dfrac1{z^2}\right)\ge9$ だから $\dfrac1{4r^2}\ge\dfrac9{52}$、すなわち $r\le\dfrac{\sqrt{13}}3$。`, why: "不等式としては正しい式です。" },
    { t: R`よって、$r$ の最大値は $\dfrac{\sqrt{13}}3$ である。`, bad: 1 } ],
    c: "eq", fix: R`等号が成り立つのは $x=y=z$ のときですが、$x^2+y^2=36$ で $x=y$ とすると $x=y=3\sqrt2$ となり、$z=4$ と等しくなりません。$r$ は $\frac{\sqrt{13}}3$ に届かないのです。$z=4$ を代入して、$x,y$ の 2 つだけで評価し直すと $\frac65$ が出ます。` },
  model: [
    R`**直方体への埋め込み** 向かい合う 2 辺の一方を含み他方に平行な平面を、3 組の辺について 2 つずつ、合わせて 6 つとる。これらは平行六面体を囲み、四面体の 6 辺はその 6 つの面の対角線になる。AB を含む面のもう 1 本の対角線は、向かいの面の対角線 CD に平行で長さが等しい。$AB=CD$ だから、この平行四辺形は 2 本の対角線の長さが等しく、長方形である。ほかの面も $AC=BD,\ AD=BC$ から同様に長方形なので、平行六面体は直方体である。`,
    R`直方体の 3 辺の長さを $x,y,z$ とし、AB, CD を 2 辺が $x,y$ の面の対角線とすると $x^2+y^2=36$。直方体の 8 頂点を通る球は A, B, C, D を通るから、四面体の外接球と一致する。直径は $2\sqrt{13}$ だから $x^2+y^2+z^2=52$。よって $z=4$。`,
    R`**体積** 直方体から、角にある体積 $\dfrac16xyz$ の三角錐を 4 つ除いたものが四面体だから、$V=\dfrac13xyz=\dfrac43xy$。`,
    R`**表面積** 4 つの面は、3 辺の 2 乗が $x^2+y^2,\ y^2+z^2,\ z^2+x^2$ の合同な三角形である。長さの 2 乗が $x^2+y^2$ と $y^2+z^2$ の 2 辺にはさまれる角を $\theta$ とすると、余弦定理より $\sqrt{(x^2+y^2)(y^2+z^2)}\cos\theta=y^2$。よって 1 つの面の面積は $T=\dfrac12\sqrt{(x^2+y^2)(y^2+z^2)-y^4}=\dfrac12\sqrt{x^2y^2+y^2z^2+z^2x^2}$。$z=4,\ x^2+y^2=36$ より $T=\dfrac12\sqrt{(xy)^2+576}$。`,
    R`内接球の半径を $r$ とすると $V=\dfrac13r\cdot4T$ だから、$t=xy\ (>0)$ とおいて $r=\dfrac{3V}{4T}=\dfrac{2t}{\sqrt{t^2+576}}=\dfrac2{\sqrt{1+\dfrac{576}{t^2}}}$。これは $t>0$ で増加する。`,
    R`相加平均と相乗平均の関係より $t=xy\le\dfrac{x^2+y^2}2=18$ で、等号は $x=y=3\sqrt2$ のとき成り立つ。このとき $r=\dfrac{36}{\sqrt{324+576}}=\dfrac65$。`,
    R`逆に、3 辺が $3\sqrt2,\,3\sqrt2,\,4$ の直方体の頂点を 1 つおきに 4 つとり、1 辺 $3\sqrt2$ の正方形の面の対角線が AB, CD になるように名前をつけると、$AB=CD=6,\ AC=BD,\ AD=BC$ で外接球の半径が $\sqrt{13}$ の四面体になる。よって最大値は $\dfrac65$。` ],
  note: R`最大のときの 6 辺は、6 が 2 本、$\sqrt{34}=5.83\cdots$ が 4 本です。正四面体にとても近い形ですが、正四面体になってはいません。「外接球の半径は内接球の半径の 3 倍以上」という有名な不等式は正しいのですが、条件つきの最大値を求めるときは、等号が条件と両立するかを必ず確かめます。採点で見るのは、直方体に入れてよい理由、半径を 1 つの量で表した式、最大になる四面体が実際にあることの 3 つです。直方体を使わず、AB と CD の中点を結ぶ線分が両方に垂直で長さ 4 になることから、AB と CD のなす角で半径を表しても正解です。` }
);
}
