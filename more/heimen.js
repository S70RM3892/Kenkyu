/* 追加問題: 平面図形 g11〜g15 */
{
const { make, seg, poly, path, dot, txt, f, plot, curve, clip, TAU } = FIGS.kit;
const RAD = Math.PI / 180;
const ring = (x, p, r, col, w = 1.5) => { x.beginPath(); x.arc(p[0], p[1], r, 0, TAU); x.strokeStyle = col; x.lineWidth = w; x.stroke(); };

/* g11: 円に内接し、AB・AC が一定の三角形と、面積のグラフ */
FIGS.g11 = host => {
  const tri = st => { const A = st.a * RAD, q = st.k / 2 - Math.cos(A); if (q > 1 + 1e-9) return null; const D = Math.acos(Math.min(1, q)); return { A, B: (Math.PI - A + D) / 2, C: (Math.PI - A - D) / 2 }; };
  return make(host, { id: "g11", label: "半径1の円に内接しAB・ACがkの三角形と、角Aに対する面積のグラフ", h: w => w > 440 ? 290 : 510, state: { k: 1, a: 60 },
    controls: [{ id: "k", label: "k = AB・AC", min: .5, max: 3.5, step: .1, fmt: v => v.toFixed(1) }, { id: "a", label: "角 A", min: 10, max: 150, step: 1, fmt: v => v + "°" }],
    draw(x, w, h, st, c) {
      const two = w > 440, R = two ? Math.min(105, w * .19) : 100, O = two ? [w * .25, h / 2] : [w / 2, 130], t = tri(st);
      ring(x, O, R, c.sub); dot(x, O, 2.5, c.sub);
      if (t) { const at = (g, r) => [O[0] + r * Math.cos(g), O[1] - r * Math.sin(g)], g0 = 1.5 * Math.PI, G = [g0 + t.A + 2 * t.B, g0 - t.A, g0 + t.A], V = G.map(g => at(g, R));
        poly(x, V, c.fill, c.noki, 2.2); V.forEach((p, i) => { dot(x, p, 4.5, i ? c.noki : c.red, c.paper); txt(x, "ABC"[i], at(G[i], R + 16), c.ink, { a: "center", b: 1, s: 15 }); }); }
      else txt(x, "この角 A では作れません", [O[0], O[1] - 18], c.red, { a: "center", s: 13 });
      const B = two ? [w * .5 + 34, 34, w * .5 - 50, h - 72] : [36, 292, w - 54, h - 330], P = plot(B, [0, 180], [0, 1.8]), S = d => st.k / 2 * Math.sin(d * RAD), lim = Math.acos(Math.max(-1, st.k / 2 - 1)) / RAD;
      x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B); txt(x, "三角形 ABC の面積", [B[0], B[1] - 14], c.sub, { s: 12 });
      [0, 90, 180].forEach(v => txt(x, v + "°", [P(v, 0)[0], B[1] + B[3] + 13], c.sub, { a: "center", s: 12 })); txt(x, "角 A", [P(45, 0)[0], B[1] + B[3] + 13], c.sub, { a: "center", s: 12 });
      [0, .5, 1, 1.5].forEach(v => txt(x, String(v), [B[0] - 6, P(0, v)[1]], c.sub, { a: "right", s: 11 }));
      seg(x, P(90, 0), P(90, 1.8), c.line, 1, [4, 4]); path(x, curve(P, S, 0, 180, [0, 2]), c.sub, 1.2, [3, 5]); path(x, curve(P, S, 0, lim, [0, 2]), c.noki, 3);
      dot(x, P(st.a, S(st.a)), 6, t ? c.red : c.paper, t ? c.paper : c.red); },
    read(st) { const t = tri(st); return t ? `AB = ${f(2 * Math.sin(t.C), 2)}　AC = ${f(2 * Math.sin(t.B), 2)}　面積 = ${f(st.k / 2 * Math.sin(t.A), 3)}` : "点線の部分です。条件をみたす三角形がありません。"; } }); };
FIG_TASKS.g11 = ["k = 1 で、面積が最大になる三角形は二等辺三角形か確かめる", "k をいろいろ変えて、面積が最大になる角 A がどこにあるか調べる"];

/* g12: 2点(0,1),(0,-1)を通る円の通過範囲 */
FIGS.g12 = host => { const N = 50, scale = w => Math.min((w - 20) / 3.9, 104), init = { p: .5, i: 25, seen: Array(N + 1).fill(0) }; init.seen[25] = 1;
  return make(host, { id: "g12", label: "中心がx軸上を0から1まで動き、点(0,1)を通る円の通った跡", h: w => Math.round(scale(w) * 3.1 + 10), state: init,
    controls: [{ id: "p", label: "中心の x 座標 p", min: 0, max: 1, step: .02, fmt: v => v.toFixed(2), on: st => { const i = Math.round(st.p * N); for (let j = Math.min(i, st.i); j <= Math.max(i, st.i); j++) st.seen[j] = 1; st.i = i; } },
      { type: "button", label: "跡を消す", act: st => { st.seen.fill(0); st.seen[st.i] = 1; } }],
    draw(x, w, h, st, c) { const s = scale(w), ox = (w - 3.9 * s) / 2 + 1.3 * s, oy = h / 2, circ = (p, col, lw) => ring(x, [ox + p * s, oy], s * Math.hypot(1, p), col, lw);
      const all = col => st.seen.forEach((v, i) => { if (v) circ(i / N, col, 2.4); });
      x.globalAlpha = .45; clip(x, [0, 0, ox, h], () => all(c.red)); clip(x, [ox, 0, w - ox, h], () => all(c.noki)); x.globalAlpha = 1;
      seg(x, [0, oy], [w, oy], c.line, 1); seg(x, [ox, 0], [ox, h], c.line, 1); seg(x, [ox, oy], [ox + s, oy], c.ink, 3);
      circ(st.p, c.ink, 2); [[1, -1], [-1, 1]].forEach(([y, k]) => { dot(x, [ox, oy - y * s], 4, c.ink); txt(x, y > 0 ? "(0, 1)" : "(0, −1)", [ox - 6, oy - y * s + k * 13], c.ink, { a: "right", s: 12, halo: c.paper }); });
      txt(x, "O", [ox - 8, oy + 12], c.sub, { a: "right" }); txt(x, "1", [ox + s, oy + 17], c.sub, { a: "center", halo: c.paper }); dot(x, [ox + st.p * s, oy], 6, c.red, c.paper); txt(x, "P", [ox + st.p * s, oy - 16], c.ink, { a: "center", b: 1, halo: c.paper }); },
    read(st) { return `P (${f(st.p, 2)}, 0)　半径 ${f(Math.hypot(1, st.p), 3)}`; } }); };
FIG_TASKS.g12 = ["p を 0 から 1 まで動かし、円が通った跡を塗る", "p を大きくしていくと、円はどこで外へ広がり、どこで内へ縮むか見る"];

/* g13: 正三角形の3直線までの距離の和 */
FIGS.g13 = host => { const q3 = Math.sqrt(3), H = q3 / 2, n = [[0, 1], [-H, -.5], [H, -.5]], dist = ([X, Y]) => [Y, (H - q3 * X - Y) / 2, (H + q3 * X - Y) / 2], sum = p => dist(p).reduce((a, d) => a + Math.abs(d), 0);
  const T = (w, h) => { const s = Math.min(w / 2.9, h / 2.6); return { s, to: ([X, Y]) => [w / 2 + s * X, h / 2 - s * (Y - .43)], back: (a, b) => [(a - w / 2) / s, (h / 2 - b) / s + .43] }; };
  return make(host, { id: "g13", label: "正三角形の3辺を延長した直線と、動かせる点Pから3直線への垂線", h: w => w < 420 ? 300 : 380, state: { p: [.78, .36], tr: [] },
    drag(st, e) { if (!e.w) return; const p = T(e.w, e.h).back(Math.max(8, Math.min(e.w - 8, e.x)), Math.max(8, Math.min(e.h - 8, e.y))); st.p = p; st.tr.push(p); if (st.tr.length > 1500) st.tr.shift(); },
    controls: [{ type: "button", label: "跡を消す", act: st => { st.tr = []; } }],
    draw(x, w, h, st, c) { const { to } = T(w, h), V = [[0, H], [-.5, 0], [.5, 0]], p = to(st.p), d = dist(st.p);
      x.globalAlpha = .4; st.tr.forEach(q => { const k = sum(q) <= q3; dot(x, to(q), k ? 5 : 2.5, k ? c.noki : c.sub); }); x.globalAlpha = 1;
      [[1, 2], [2, 0], [0, 1]].forEach(([i, j]) => { const a = V[i], b = V[j], u = [b[0] - a[0], b[1] - a[1]]; seg(x, to([a[0] - 4 * u[0], a[1] - 4 * u[1]]), to([b[0] + 4 * u[0], b[1] + 4 * u[1]]), c.sub, 1); });
      poly(x, V.map(to), null, c.ink, 2.2);
      d.forEach((v, i) => { const g = to([st.p[0] - v * n[i][0], st.p[1] - v * n[i][1]]); seg(x, p, g, v < -1e-9 ? c.red : c.noki, 2.6); dot(x, g, 3, v < -1e-9 ? c.red : c.noki); });
      [["A", 0, 0, -18], ["B", 1, 0, 17], ["C", 2, 0, 17]].forEach(([s, i, a, b]) => { const g = to(V[i]); txt(x, s, [g[0] + a, g[1] + b], c.ink, { a: "center", b: 1, s: 15, halo: c.paper }); });
      dot(x, p, 7, sum(st.p) <= q3 ? c.noki : c.paper, sum(st.p) <= q3 ? c.paper : c.sub); txt(x, "P", [p[0] + (p[0] > w - 26 ? -13 : 13), p[1] + (p[1] < 20 ? 12 : -12)], c.ink, { a: "center", b: 1, halo: c.paper }); },
    read(st) { const s = sum(st.p), k = dist(st.p).filter(v => v < -1e-9).length; return `距離の和 ${f(s, 3)} ${s <= q3 ? "≦" : "＞"} √3　赤い垂線 ${k} 本`; } }); };
FIG_TASKS.g13 = ["P を三角形の中で動かし、距離の和がどう変わるか見る", "P を三角形の外へ動かし、距離の和が √3 以下になる所を青い跡で塗る"];

/* g14: 内接円の接点三角形と、辺の長さの比較 */
FIGS.g14 = host => { const cmp = (fn, a) => { const v = a.map(d => fn(d / 2 * RAD)).sort((p, q) => q - p); return { v, ok: v[0] < v[1] + v[2] - 1e-12 }; }, ang = st => [st.A, st.B, 180 - st.A - st.B];
  return make(host, { id: "g14", label: "三角形ABCの内接円の接点を結ぶ三角形と、最長の辺と残り2辺の和を比べる棒", h: 366, state: { A: 70, B: 60 },
    controls: [{ id: "A", label: "角 A", min: 10, max: 160, step: 1, fmt: v => v + "°", on: st => { st.B = Math.min(st.B, 170 - st.A); } }, { id: "B", label: "角 B", min: 10, max: 160, step: 1, fmt: v => v + "°", on: st => { st.A = Math.min(st.A, 170 - st.B); } }],
    draw(x, w, h, st, c) { const r = 62, O = [w / 2, 150], a = ang(st), gD = 270, gE = gD + 180 - a[2], gF = gE + 180 - a[0], at = (g, R) => [O[0] + R * Math.cos(g * RAD), O[1] - R * Math.sin(g * RAD)], K = [gD, gE, gF], box = [0, 0, w, 238];
      clip(x, box, () => { K.forEach(g => { const p = at(g, r), u = [Math.sin(g * RAD), Math.cos(g * RAD)]; seg(x, [p[0] - 900 * u[0], p[1] - 900 * u[1]], [p[0] + 900 * u[0], p[1] + 900 * u[1]], c.sub, 1.3); });
        [[(gE + gF) / 2, a[0], "A"], [(gF + gD + 360) / 2, a[1], "B"], [(gD + gE) / 2, a[2], "C"]].forEach(([g, d, s]) => { const R = r / Math.sin(d / 2 * RAD), p = at(g, R), o = at(g, R + 14), q = o[0] > 9 && o[0] < w - 9 && o[1] > 9 && o[1] < 231 ? o : at(g, R - 24); if (p[0] > 4 && p[0] < w - 4 && p[1] > 4) txt(x, s, q, c.ink, { a: "center", b: 1, s: 15, halo: c.paper }); }); });
      ring(x, O, r, c.line, 1.5); poly(x, K.map(g => at(g, r)), c.fill, c.noki, 2.4); K.forEach(g => dot(x, at(g, r), 4, c.noki, c.paper));
      const u = (w - 24) / 2; [["(P) cos", Math.cos, 252], ["(Q) sin", Math.sin, 316]].forEach(([s, fn, y]) => { const { v, ok } = cmp(fn, a), col = ok ? c.noki : c.red;
        txt(x, `${s}：最長 ${f(v[0], 2)}、残り 2 辺の和 ${f(v[1] + v[2], 2)}`, [12, y], c.ink, { s: 13 }); x.fillStyle = col; x.fillRect(12, y + 13, u * v[0], 9); x.fillStyle = c.sub; x.fillRect(12, y + 26, u * v[1] - 1, 9); x.fillRect(12 + u * v[1] + 1, y + 26, u * v[2] - 1, 9); }); },
    read(st) { const a = ang(st), t = fn => cmp(fn, a).ok ? "作れる" : "作れない"; return `C = ${a[2]}°　(P) ${t(Math.cos)}　(Q) ${t(Math.sin)}`; } }); };
FIG_TASKS.g14 = ["角 A, B をいろいろ変えて、(P) と (Q) の三角形がいつも作れるか調べる","円の中の青い三角形の角は、A, B, C とどんな関係か調べる"];

/* g15: P, Q, R から三角形 ABC をもどす。直角二等辺三角形が外側か内側か、面積はいくらか */
FIGS.g15 = host => {
  const calc = st => { const u = st.t / Math.SQRT2, d = st.d, A = [d * u, 1 - u], B = [1 - d * u, u], C = [u, d * u - 1]; return { u, A, B, C, P: [0, 0], Q: [1, 0], R: [u, d * u], S: ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) / 2 }; };
  const mark = st => { const k = Math.round(st.t * 100); for (let i = Math.min(k, st.last); i <= Math.max(k, st.last); i++) st.seen[st.d][i] = 1; st.last = k; };
  return make(host, { id: "g15", label: "PQ=1、角QPR=45度の三角形PQRからもどした三角形ABCと、PRに対する面積のグラフ", h: w => w > 520 ? 330 : 470, state: { t: 1, d: 1, last: 100, seen: { "1": [], "-1": [] } },
    controls: [{ id: "t", label: "PR の長さ", min: .5, max: 1.6, step: .01, fmt: v => v.toFixed(2), on: mark }, { type: "choice", id: "d", label: "R のある側", options: [[1, "R は PQ の上側"], [-1, "R は PQ の下側"]] }, { type: "button", label: "跡を消す", act: st => { st.seen[1] = []; st.seen[-1] = []; } }],
    draw(x, w, h, st, c) { mark(st);
      const g = calc(st), up = st.d > 0, ok = g.S > 1e-9, two = w > 520, W = two ? w * .5 : w, H = two ? h : 300, [x0, x1, y0, y1] = up ? [-.14, 1.14, -.65, 1.14] : [-1.14, 2.14, -2.14, 1.14], s = Math.min((W - 52) / (x1 - x0), (H - 48) / (y1 - y0)), T = p => [W / 2 + s * (p[0] - (x0 + x1) / 2), H / 2 - s * (p[1] - (y0 + y1) / 2)], q = {};
      for (const k of "ABCPQR") q[k] = T(g[k]);
      poly(x, [q.A, q.B, q.C], c.wash); x.globalAlpha = ok ? 1 : .6; for (const [a, m, b] of ["BPC", "CQA", "ARB"]) poly(x, [q[a], q[m], q[b]], ok ? c.fill : c.redfill, ok ? c.noki : c.red, 1.4); x.globalAlpha = 1;
      for (const [a, m, b] of ["BPC", "CQA", "ARB"]) { const L = Math.hypot(q[a][0] - q[m][0], q[a][1] - q[m][1]); if (L > 24) { const e = k => [(q[k][0] - q[m][0]) / L * 8, (q[k][1] - q[m][1]) / L * 8], i = e(a), j = e(b); path(x, [[q[m][0] + i[0], q[m][1] + i[1]], [q[m][0] + i[0] + j[0], q[m][1] + i[1] + j[1]], [q[m][0] + j[0], q[m][1] + j[1]]], ok ? c.noki : c.red, 1); } }
      seg(x, q.P, q.Q, c.sub, 1.4, [5, 4]); seg(x, q.P, q.R, c.sub, 1.4, [5, 4]); x.beginPath(); x.arc(...q.P, 20, up ? -Math.PI / 4 : 0, up ? 0 : Math.PI / 4); x.strokeStyle = c.sub; x.lineWidth = 1.4; x.stroke(); txt(x, "45°", [q.P[0] + 37, q.P[1] + (up ? -14 : 14)], c.sub, { a: "center", s: 12 });
      poly(x, [q.A, q.B, q.C], null, c.ink, 2.6);
      const off = up ? { A: g.u < .5 ? [-14, -4] : g.u > 1 ? [14, 7] : [14, -5], B: g.u < .5 ? [14, 0] : [-14, -4], C: g.u > 1 ? [14, -5] : [-4, 15], P: [-12, 11], Q: g.u > 1 ? [-9, 13] : [13, 11], R: g.u < .5 ? [-12, 11] : [3, -15] } : { A: [-14, -4], B: [14, -4], C: [0, 15], P: [-12, 11], Q: [13, 11], R: [14, 4] };
      for (const k of "PQRABC") dot(x, q[k], "ABC".includes(k) ? 4.5 : 5.5, "ABC".includes(k) ? c.ink : c.noki, c.paper); for (const k in off) txt(x, k, [q[k][0] + off[k][0], q[k][1] + off[k][1]], "ABC".includes(k) ? c.ink : c.noki, { a: "center", b: 1, s: 15, halo: c.paper });
      const B = two ? [W + 46, 44, w - W - 62, h - 86] : [46, 338, w - 62, h - 380], P = plot(B, [.5, 1.6], [0, .14]), base = B[1] + B[3], seen = st.seen[st.d], val = i => calc({ t: i / 100, d: st.d }).S;
      txt(x, "三角形 ABC の面積（赤は内側にできる所）", [two ? W + 12 : 10, B[1] - 20], c.sub, { s: 12 }); [0, .05, .1].forEach(v => { seg(x, P(.5, v), P(1.6, v), v ? c.line : c.sub, 1); txt(x, v ? v.toFixed(2) : "0", [B[0] - 7, P(0, v)[1]], c.sub, { a: "right", s: 12 }); });
      [.6, .8, 1, 1.2, 1.4, 1.6].forEach(v => txt(x, v.toFixed(1), [P(v, 0)[0], base + 15], c.sub, { a: "center", s: 12 })); txt(x, "PR", [P(.5, 0)[0], base + 15], c.sub, { a: "center", s: 12 });
      seen.forEach((_, i) => { if (val(i) <= 1e-9) seg(x, P(Math.max(.5, (i - .5) / 100), 0), P(Math.min(1.6, (i + .5) / 100), 0), c.red, 4); }); path(x, Array.from({ length: 161 }, (_, i) => seen[i] && val(i) > 1e-9 ? P(i / 100, val(i)) : null), c.noki, 2.4);
      const z = P(st.t, ok ? g.S : 0); if (ok) seg(x, z, [z[0], base], c.sub, 1, [3, 3]); dot(x, z, 6, ok ? c.noki : c.red, c.paper); },
    read(st) { return calc(st).S > 1e-9 ? "直角二等辺三角形は、外側にできている" : "直角二等辺三角形が内側にできるので、不適"; } }); };
FIG_TASKS.g15 = ["R のある側と PR の長さを変えて、直角二等辺三角形が外側にできるのはどんなときか調べる","面積が最大になるのは、PR が PQ と同じ 1 のときか"];

PROBLEMS.push(
{ id: "g11", field: "平面図形", title: "2 辺の積が一定の三角形", scope: "文理共通", min: 25, lv: 2, fig: "g11",
  st: R`$k$ を $0<k<4$ をみたす定数とする。半径 1 の円に内接する三角形 ABC が、$AB\cdot AC=k$ をみたしながら動く。三角形 ABC の面積の最大値を $k$ を用いて表せ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`面積を $\frac k2\sin A$ と表し、条件をみたす三角形で角 $A$ が動ける範囲を調べる`, ok: 1, why: R`積 $AB\cdot AC$ が決まっているので、面積を決めるのは $\sin A$ だけです。残る仕事は $A$ の範囲を求めることです。` },
    { t: R`$\sin A\le1$ だから、最大値は $\frac k2$ とする`, c: "eq", why: R`$A=90^\circ$ の三角形が条件をみたすとは限りません。直角なら $AB^2+AC^2=4$ なので、$AB\cdot AC$ は 2 以下です。` },
    { t: R`$B$ と $C$ は対等だから、$AB=AC$ のときに最大になるとする`, c: "ground", why: R`$k=1$ のとき、$AB=AC$ の三角形の面積は $\frac{\sqrt3}4$ ですが、直角三角形なら $\frac12$ になります。対称な形が最大とは限りません。` },
    { t: R`$AB=x,\ AC=\frac kx$ とおき、$BC$ も $x$ で表して面積を $x$ の関数にする`, c: "fix", why: R`間違いではありませんが、余弦定理と外接円の条件を組み合わせると根号の入った式になります。面積が $\sin A$ だけで決まることを使うと避けられます。` } ] },
  key: { q: R`条件をみたす三角形が作れるための、角 $A$ についての条件は？`, opts: [
    { t: R`$\cos A\ge\frac k2-1$`, ok: 1, why: R`$4\sin B\sin C=k$ を積和の公式で直すと $\cos(B-C)+\cos A=\frac k2$ です。$\cos(B-C)\le1$ からこの条件が出ます。` },
    { t: R`$\cos A\le\frac k2-1$`, c: "alg", why: R`$\cos A=\frac k2-\cos(B-C)$ で、引く量が 1 以下です。だから $\cos A$ は $\frac k2-1$ 以上になります。` },
    { t: R`$\cos A=\frac k2-1$`, c: "case", why: R`これは $B=C$ のときだけの式です。$B\ne C$ の三角形も条件をみたします。` },
    { t: R`条件はなく、$0^\circ<A<180^\circ$ のすべてで作れる`, c: "dom", why: R`$k=3$ で $A=90^\circ$ とすると $AB\cdot AC\le2$ となり、作れません。$A$ には制限があります。` } ] },
  calc: [
    { ren: 1, q: R`$A=120^\circ$ の三角形 ABC で、$\sin B\sin C$ の最大値は？`, ans: "1/4", hint: R`積和の公式で $2\sin B\sin C=\cos(B-C)-\cos(B+C)$ と直します。$B+C=60^\circ$ です。`,
      traps: [["3/4", R`$\cos(B-C)+\cos(B+C)$ としていませんか。それは $2\cos B\cos C$ です。`, "alg"], ["1/2", R`それは $2\sin B\sin C$ の最大値です。2 で割ります。`, "alg"]], after: R`$2\sin B\sin C=\cos(B-C)-\frac12\le\frac12$ です。$B=C=30^\circ$ のとき $\sin^230^\circ=\frac14$ となり、合っています。` },
    { q: R`$k=1$ のときと、$k=3$ のときの、面積の最大値は？（この順に、コンマで区切る）`, ans: ["1/2", "3*sqrt(3)/4"], hint: R`面積は $\frac k2\sin A$ で、$\cos A\ge\frac k2-1$ です。それぞれの $k$ で、$A$ の範囲を出します。`,
      traps: [[["1/2", "3/2"], R`どちらも $A=90^\circ$ としています。$k=3$ では $\cos A\ge\frac12$ なので、$A\le60^\circ$ です。`, "dom"], [["sqrt(3)/4", "3*sqrt(3)/4"], R`どちらも $AB=AC$ としています。$k=1$ では、$A=90^\circ$ の三角形のほうが大きくなります。`, "ground"], [["1", "3*sqrt(3)/2"], R`面積の公式の $\frac12$ を忘れています。`, "alg"]], after: R`$k=1$ では $\cos A\ge-\frac12$ なので、$A=90^\circ$ がとれます。$k=3$ では $A\le60^\circ$ なので、最大は $A=60^\circ,\ AB=AC=\sqrt3$ の正三角形のときです。` } ],
  hole: { lines: [
    { t: R`正弦定理より $AB=2\sin C,\ AC=2\sin B$ で、三角形 ABC の面積は $S=\frac k2\sin A$ である。`, why: R`外接円の半径が 1 なので、辺の長さは正弦の 2 倍です。面積の式も正しいです。` },
    { t: R`$4\sin B\sin C=k$ と $B+C=180^\circ-A$ より $\cos(B-C)+\cos A=\frac k2$ である。`, why: R`$2\sin B\sin C=\cos(B-C)-\cos(B+C)$ で、$\cos(B+C)=-\cos A$ です。` },
    { t: R`$\cos(B-C)\le1$ より、$\cos A\ge\frac k2-1$ である。`, why: "必要条件として正しいです。" },
    { t: R`$\sin A$ は $A=90^\circ$ のとき最大値 1 をとるから、$S$ の最大値は $\frac k2$ である。`, bad: 1 },
    { t: R`たとえば $k=1$ のとき、この値は $\frac12$ で、$AB=AC$ の三角形の面積 $\frac{\sqrt3}4$ より大きい。`, why: R`$k=1$ で $AB=AC$ なら $A=120^\circ$、面積は $\frac12\sin120^\circ=\frac{\sqrt3}4$ です。比べ方は正しいです。` } ],
    c: "dom", fix: R`$A=90^\circ$ が前の行の範囲に入るのは $0\ge\frac k2-1$、つまり $k\le2$ のときだけです。$k>2$ では $A$ は鋭角に限られ、$\cos A=\frac k2-1$ のときに最大になります。$k\le2$ の場合も、$A=90^\circ$ の三角形が実際に作れることを書く必要があります。` },
  model: [
    R`外接円の半径が 1 だから、正弦定理より $AB=2\sin C,\ AC=2\sin B$。よって条件は $4\sin B\sin C=k$ と同値である。また、三角形 ABC の面積を $S$ とすると $S=\dfrac12AB\cdot AC\sin A=\dfrac k2\sin A$。`,
    R`$2\sin B\sin C=\cos(B-C)-\cos(B+C)=\cos(B-C)+\cos A$ だから、条件は $\cos(B-C)+\cos A=\dfrac k2$ …① と書ける。`,
    R`**$A$ の範囲** ①と $\cos(B-C)\le1$ より $\cos A\ge\dfrac k2-1$ …② が必要である。逆に、$0^\circ<A<180^\circ$ が②をみたすとする。$k>0$ だから $-\cos A<\dfrac k2-\cos A\le1$ であり、$-\cos A=\cos(180^\circ-A)$ だから、$\cos\delta=\dfrac k2-\cos A,\ 0^\circ\le\delta<180^\circ-A$ をみたす $\delta$ がある。`,
    R`$B=\dfrac{180^\circ-A+\delta}2,\ C=\dfrac{180^\circ-A-\delta}2$ とすると、$B>0^\circ,\ C>0^\circ,\ A+B+C=180^\circ$ で①が成り立つ。3 つの角が $A,B,C$ で半径 1 の円に内接する三角形は、条件をみたす。したがって、$A$ のとりうる範囲は②である。`,
    R`**(i) $0<k\le2$ のとき** $\dfrac k2-1\le0$ だから、$A=90^\circ$ は②をみたす。$\sin A\le1$ だから、$S$ は $A=90^\circ$ のとき最大値 $\dfrac k2$ をとる。`,
    R`**(ii) $2<k<4$ のとき** $0<\dfrac k2-1<1$ だから、②をみたす $A$ は鋭角である。このとき $\sin A=\sqrt{1-\cos^2A}$ は $\cos A$ が最小のとき最大で、最大値は $\sqrt{1-\left(\dfrac k2-1\right)^2}=\dfrac{\sqrt{k(4-k)}}2$。よって $S$ の最大値は $\dfrac{k\sqrt{k(4-k)}}4$。`,
    R`以上より、最大値は $0<k\le2$ のとき $\dfrac k2$、$2<k<4$ のとき $\dfrac{k\sqrt{k(4-k)}}4$。` ],
  note: R`答案では、次の 3 つを見ます。$A$ の範囲 $\cos A\ge\frac k2-1$ を理由をつけて出していること、$90^\circ$ がこの範囲に入るかどうかで場合を分けていること、最大になる三角形が実際に作れると書いていることです。最大になる $B,\ C$ を 1 組示せば、模範のように $A$ の範囲全体で逆を確かめなくても正解です。$A$ の範囲は、$BC=2\sin A$ と余弦定理、$AB^2+AC^2\ge2AB\cdot AC$ から出しても正解です。$k=2$ は、どちらの場合に入れてもかまいません。2 つの式は $k=2$ でどちらも 1 になります。場合分けの境目で値が一致するかは、すぐにできる検算です。` },

{ id: "g12", field: "平面図形", title: "2 点を通りながら動く円", scope: "文理共通", min: 25, lv: 2, fig: "g12",
  st: R`座標平面上で、点 P が 2 点 $(0,0),\ (1,0)$ を結ぶ線分上（両端を含む）を動く。P を中心とし、点 $(0,1)$ を通る円の円周が通過する範囲を求め、その面積を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`P$(p,0)$ とし、円の方程式を $p$ の方程式と見て、$0\le p\le1$ に解をもつ条件を求める`, ok: 1, why: R`「点 $(x,y)$ を通る円がある」を「$p$ が存在する」と言いかえます。$p^2$ が消えて $p$ の 1 次方程式になるので、計算も軽くなります。` },
    { t: R`いちばん大きい円といちばん小さい円の間だから、面積は $2\pi-\pi$ とする`, c: "ground", why: R`大きい円が小さい円を含んでいれば正しい考えです。この 2 つの円は 2 点で交わっていて、小さい円の一部は大きい円の外にあります。` },
    { t: R`$p=\dfrac{x^2+y^2-1}{2x}$ として、$0\le p\le1$ から $0\le x^2+y^2-1\le2x$ とする`, c: "case", why: R`$p$ について解く方針は良いのですが、分母を払うところで $x$ の符号を見ていません。$x<0$ では不等号の向きが逆になり、$x=0$ では割れません。` },
    { t: R`$p=0,\ \frac12,\ 1$ の円を描き、間を埋めた形を答えとする`, c: "ground", why: "予想を立てるには良い方法です。ただし、間の円がその範囲からはみ出さないことと、範囲を埋めつくすことの説明が要ります。" } ] },
  key: { q: R`円の方程式は $x^2+y^2-1=2px$ となる。$x<0$ の点 $(x,y)$ を通る円が $0\le p\le1$ にあるための条件は？`, opts: [
    { t: R`$2x\le x^2+y^2-1\le0$`, ok: 1, why: R`$x<0$ のとき、$p$ が 0 から 1 まで動くと $2px$ は 0 から $2x$ まで減ります。` },
    { t: R`$0\le x^2+y^2-1\le2x$`, c: "case", why: R`$x<0$ なら $2x<0$ なので、これをみたす点はありません。負の数をかけると不等号の向きが変わります。` },
    { t: R`$x^2+y^2-1\le0$`, c: "nec", why: R`$p\ge0$ だけを使った条件です。$p\le1$ からもう 1 つ不等式が出ます。` },
    { t: R`$x<0$ の点は通らない`, c: "ground", why: R`$p=0$ の円は単位円で、$x<0$ の部分も通ります。中心が右に動いても、円の左側は残ります。` } ] },
  calc: [
    { ren: 1, q: R`半径 2 の円を、長さ 2 の弦で 2 つに分ける。小さいほうの部分（弓形）の面積は？`, ans: "2*pi/3-sqrt(3)", hint: R`弦の両端と円の中心を結ぶと、正三角形ができます。`,
      traps: [["2*pi/3", R`それは、中心角 $60^\circ$ の扇形の面積です。正三角形の部分を引きます。`, "trans"], ["4*pi/3-sqrt(3)", R`扇形の面積を $r^2\theta$ としていませんか。$\frac12r^2\theta$ です。`, "alg"], ["10*pi/3+sqrt(3)", "それは、大きいほうの部分の面積です。", "trans"]], after: R`扇形 $\frac16\cdot4\pi$ から、1 辺 2 の正三角形 $\sqrt3$ を引きます。` },
    { q: "通過範囲全体の面積は？", ans: "pi+2", hint: R`円 $(x-1)^2+y^2=2$ の $x<0$ の部分は、中心角 $90^\circ$ の弓形です。$y$ 軸の右と左で、2 つの円のどちらが外側にあるかを確かめます。`,
      traps: [["pi+1", R`$x<0$ の部分が抜けています。`, "case"], ["pi", R`円の面積の差 $2\pi-\pi$ です。小さい円の一部は、大きい円の外にはみ出しています。`, "ground"], ["3*pi/2+2", R`$x>0$ の部分から、単位円の右半分を除くのを忘れています。$p\ge0$ の条件です。`, "nec"]], after: R`弓形は $\frac\pi2-1$ です。$x>0$ の部分は $2\pi-\left(\frac\pi2-1\right)-\frac\pi2=\pi+1$、$x<0$ の部分は $\frac\pi2-\left(\frac\pi2-1\right)=1$ です。` } ],
  hole: { lines: [
    { t: R`P$(p,0)\ (0\le p\le1)$ とすると、円の方程式は $(x-p)^2+y^2=p^2+1$、すなわち $x^2+y^2-1=2px$ …① である。`, why: R`半径の 2 乗は、P と $(0,1)$ の距離の 2 乗 $p^2+1$ です。` },
    { t: R`点 $(x,y)$ が求める範囲に含まれる条件は、①をみたす $p$ が $0\le p\le1$ に存在することである。`, why: "通過範囲を、存在する条件に言いかえています。" },
    { t: R`$x=0$ のとき、①は $p$ によらず $y^2=1$ だから、範囲に含まれるのは $(0,1),\ (0,-1)$ だけである。`, why: R`$x=0$ を別に調べています。どの円もこの 2 点を通ります。` },
    { t: R`$x\ne0$ のとき、$p=\frac{x^2+y^2-1}{2x}$ だから、$0\le p\le1$ より $0\le x^2+y^2-1\le2x$ である。`, bad: 1 },
    { t: R`よって、求める範囲は円 $x^2+y^2=1$ の周と外部、かつ円 $(x-1)^2+y^2=2$ の周と内部で、面積は $\pi+1$ である。`, why: "上の行を認めれば、範囲の読みかえも面積の計算も正しいです。" } ],
    c: "case", fix: R`$2x$ をかけるとき、$x<0$ なら不等号の向きが変わり、$2x\le x^2+y^2-1\le0$ となります。これは単位円の内部で円 $(x-1)^2+y^2=2$ の外部という三日月形で、面積は 1 です。正しい面積は $\pi+2$ です。` },
  model: [
    R`P$(p,0)\ (0\le p\le1)$ とする。円の半径の 2 乗は $p^2+1$ だから、円の方程式は $(x-p)^2+y^2=p^2+1$、すなわち $x^2+y^2-1=2px$ …①。点 $(x,y)$ が求める範囲に含まれるための必要十分条件は、①をみたす $p$ が $0\le p\le1$ に存在することである。`,
    R`**(i) $x=0$ のとき** ①は $y^2=1$ となるから、含まれる点は $(0,1),\ (0,-1)$ である。`,
    R`**(ii) $x>0$ のとき** $2px$ は 0 から $2x$ までのすべての値をとるから、条件は $0\le x^2+y^2-1\le2x$、すなわち $x^2+y^2\ge1$ かつ $(x-1)^2+y^2\le2$。`,
    R`**(iii) $x<0$ のとき** $2px$ は $2x$ から 0 までのすべての値をとるから、条件は $2x\le x^2+y^2-1\le0$、すなわち $x^2+y^2\le1$ かつ $(x-1)^2+y^2\ge2$。`,
    R`$C_1:x^2+y^2=1$、$C_2:(x-1)^2+y^2=2$ とおくと、2 円はともに $(0,1),\ (0,-1)$ を通る。求める範囲は、$x\ge0$ では $C_1$ の周と外部かつ $C_2$ の周と内部、$x\le0$ では $C_1$ の周と内部かつ $C_2$ の周と外部である（境界はすべて含む）。`,
    R`**面積** $C_2$ の中心 $(1,0)$ から 2 点 $(0,1),\ (0,-1)$ を見る角は $90^\circ$ だから、$C_2$ の内部で $x<0$ の部分は弓形で、その面積は $\dfrac14\cdot2\pi-\dfrac12(\sqrt2)^2=\dfrac\pi2-1$。`,
    R`$x>0$ では $x^2+y^2\le1$ なら $x^2+y^2\le1+2x$ だから、$C_1$ の内部は $C_2$ の内部に含まれる。よって面積は $\left\{2\pi-\left(\dfrac\pi2-1\right)\right\}-\dfrac\pi2=\pi+1$。$x<0$ では同様に $C_2$ の内部が $C_1$ の内部に含まれるから、面積は $\dfrac\pi2-\left(\dfrac\pi2-1\right)=1$。`,
    R`したがって、求める面積は $(\pi+1)+1=\pi+2$。` ],
  note: R`答案では、次の 3 つを見ます。「①をみたす $p$ が $0\le p\le1$ にある」と言いかえていること、$x$ の符号で場合を分け、$x=0$ も別に調べていること、面積で $x<0$ の部分も足していることです。範囲は、不等式でも、図と「境界をふくむ」の一言でも正解です。場合を分けず、$(x^2+y^2-1)(x^2+y^2-1-2x)\le0$ の 1 つにまとめた答案も正解です。左側の三日月形の面積は、3 点 $(1,0),\ (0,1),\ (0,-1)$ を頂点とする直角二等辺三角形の面積 1 と等しくなっています。これは「ヒポクラテスの月形」とよばれる図形です。` },

{ id: "g13", field: "平面図形", title: "3 直線までの距離の和", scope: "文理共通", min: 25, lv: 2, fig: "g13",
  st: R`1 辺の長さが 1 の正三角形 ABC がある。この三角形を含む平面上の点 P に対し、P から 3 直線 BC, CA, AB までの距離の和を $s$ とする。$s\le\sqrt3$ をみたす点 P 全体がつくる図形の面積を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: "距離に符号をつけ（三角形のある側を正とする）、符号つきの和が一定であることを使って場合を分ける", ok: 1, why: "符号つきの距離の和は、P がどこにあっても三角形の高さに等しくなります。すると、直線を越えた分だけが和を増やすとわかります。" },
    { t: R`正三角形では 3 辺までの距離の和は高さに等しいから、$s$ はつねに $\frac{\sqrt3}2$ とする`, c: "ground", why: "その性質が使えるのは、P が三角形の周か内部にあるときです。外部では和が高さより大きくなります。" },
    { t: "座標を入れて絶対値を 3 つ含む不等式を作り、絶対値を外して領域を 1 つずつ図示する", c: "fix", why: "間違いではなく、最後まで進めば同じ答えになります。ただし 7 つの領域ごとに直線の式が出ます。符号つきの和が一定であることと対称性を使うと、3 種類で済みます。" },
    { t: "3 直線について対称だから、図形は三角形の中心を中心とする円だと考える", c: "ground", why: R`$120^\circ$ の回転で重なる図形は、円に限りません。距離は座標の 1 次式の絶対値なので、境界は線分の集まりになります。` } ] },
  key: { q: R`三角形の高さを $h$ とし、P から直線 BC までの符号つき距離を $x$ とする。P が直線 BC だけを越えて $x<0$ であるとき、$s$ は？`, opts: [
    { t: R`$h-2x$`, ok: 1, why: R`残りの 2 つの距離の和は $h-x$ で、BC までの距離は $-x$ です。足すと $h-2x$ になります。` },
    { t: R`$h$`, c: "ground", why: R`一定なのは符号つきの和です。$x<0$ のとき、実際の距離は $-x$ です。` },
    { t: R`$h-x$`, c: "case", why: R`それは CA と AB までの距離の和です。BC までの距離 $-x$ も足します。` },
    { t: R`$h+2x$`, c: "alg", why: R`$x<0$ なので、これでは高さ $h$ より小さくなります。符号の外し方を見直しましょう。` } ] },
  calc: [
    { ren: 1, q: R`高さが 6 の正三角形 ABC がある。直線 BC について A と反対側にある点 P から、直線 CA, AB までの距離は 5 と 4 である。P は、直線 CA については B と、直線 AB については C と同じ側にある。P から直線 BC までの距離は？`, ans: "3", hint: "三角形のある側を正として、3 つの距離に符号をつけます。符号つきの和は、高さに等しくなります。",
      traps: [["15", R`BC までの距離を $d$ とすると、符号つきの値は $-d$ です。$d-5-4=6$ としていませんか。`, "alg"], ["-3", "それは符号をつけた値です。距離は 0 以上の数で答えます。", "trans"]], after: R`$-3+5+4=6$ です。` },
    { q: "求める図形の面積は？", ans: "11*sqrt(3)/8", hint: R`符号つきの距離のうち、負のものがいくつあるかで場合を分けます。どの場合も、条件は「負のものの絶対値の和が $\frac{\sqrt3}4$ 以下」になります。`,
      traps: [["19*sqrt(3)/16", "2 直線を越えた側、つまり頂点の先の 3 つの部分が抜けています。", "case"], ["25*sqrt(3)/16", R`1 辺 $\frac52$ の正三角形の全体を答えています。2 直線を越えた側にも条件があり、3 つの角が切り落とされます。`, "case"], ["13*sqrt(3)/4", R`P が BC だけを越えて $d$ だけ離れたとき、$s=\frac{\sqrt3}2+d$ としていませんか。残りの 2 つの距離の和も $d$ だけ増えるので、$s=\frac{\sqrt3}2+2d$ です。`, "alg"], ["sqrt(3)/4", "三角形 ABC の周と内部だけを数えています。", "case"]], after: R`三角形 ABC が $\frac{\sqrt3}4$、1 直線だけを越えた台形が $\frac{5\sqrt3}{16}$ ずつ、頂点の先の正三角形が $\frac{\sqrt3}{16}$ ずつです。$\frac{\sqrt3}4+3\cdot\frac{5\sqrt3}{16}+3\cdot\frac{\sqrt3}{16}=\frac{22\sqrt3}{16}$ で、図形は六角形になります。` } ],
  hole: { lines: [
    { t: R`$A\left(0,\frac{\sqrt3}2\right)$、$B\left(-\frac12,0\right)$、$C\left(\frac12,0\right)$ と座標をとる。P$(X,Y)$ と直線 BC の距離に、A と同じ側なら正、反対側なら負の符号をつけたものを $x$ とし、CA, AB についても同様に $y,z$ を定める。$x=Y,\ y=\frac{\sqrt3-2\sqrt3X-2Y}4,\ z=\frac{\sqrt3+2\sqrt3X-2Y}4$ だから、$x+y+z$ はつねに三角形の高さ $\frac{\sqrt3}2$ に等しい。`, why: R`符号つきの距離を座標の 1 次式で表しています。足すと $X,Y$ が消えて、一定になります。` },
    { t: R`P が三角形の周または内部にあるとき、$s=x+y+z=\frac{\sqrt3}2\le\sqrt3$ だから、すべて条件をみたす。`, why: "符号がすべて 0 以上なので、和がそのまま距離の和です。" },
    { t: R`P が三角形の外部にあるとき、$x,y,z$ のうち 1 つだけが負である。たとえば $x<0$ なら $s=\frac{\sqrt3}2-2x$ だから、条件は $-x\le\frac{\sqrt3}4$ となる。`, bad: 1 },
    { t: R`$x<0,\ y\ge0,\ z\ge0$ でこの条件をみたす部分は、平行な 2 辺が $1,\ \frac32$、高さが $\frac{\sqrt3}4$ の台形で、面積は $\frac{5\sqrt3}{16}$ である。`, why: R`直線 AB, AC の延長にはさまれた部分なので、A からの高さの比 $1:\frac32$ が辺の比になります。` },
    { t: R`3 つの辺について同様だから、面積は $\frac{\sqrt3}4+3\cdot\frac{5\sqrt3}{16}=\frac{19\sqrt3}{16}$ である。`, why: "上の行までを認めれば、足し算は正しいです。" } ],
    c: "case", fix: R`頂点の先では、2 つが同時に負になります。たとえば $x<0,\ y<0$ のとき $s=-x-y+z=2z-\frac{\sqrt3}2$ で、条件は $z\le\frac{3\sqrt3}4$ です。この部分は 1 辺 $\frac12$ の正三角形で、面積 $\frac{\sqrt3}{16}$ が 3 つ加わります。` },
  model: [
    R`$h=\dfrac{\sqrt3}2$ とし、$A(0,h),\ B\left(-\dfrac12,0\right),\ C\left(\dfrac12,0\right)$ と座標をとる。P$(X,Y)$ に対し $x=Y,\ y=\dfrac{h-\sqrt3X-Y}2,\ z=\dfrac{h+\sqrt3X-Y}2$ とおくと、P から直線 BC, CA, AB までの距離は、それぞれ $|x|,\ |y|,\ |z|$ である。符号は、P が直線について三角形と同じ側にあるとき正、反対側にあるとき負である。`,
    R`このとき $x+y+z=h$ …① が、P の位置によらず成り立つ。①より、$x,y,z$ がすべて負になることはない。条件は $|x|+|y|+|z|\le\sqrt3=2h$ である。もとの三角形の面積を $T=\dfrac{\sqrt3}4$ とする。`,
    R`**(i) $x,y,z$ がすべて 0 以上のとき** P は三角形 ABC の周または内部にあり、$s=h\le2h$ だからすべて条件をみたす。面積は $T$。`,
    R`**(ii) 1 つだけが負のとき** $x<0$ とすると $s=-x+y+z=h-2x$ だから、条件は $x\ge-\dfrac h2$。P の範囲は、直線 AB, AC と、BC に平行で A からの距離が $\dfrac32h$ の直線で囲まれた正三角形から、三角形 ABC を除いた部分である。面積は $\left(\dfrac94-1\right)T=\dfrac54T$。`,
    R`$y<0$ のとき、$z<0$ のときも同じ形になるから、(ii) の面積の和は $\dfrac{15}4T$。`,
    R`**(iii) 2 つが負のとき** $x<0,\ y<0$ とすると $s=-x-y+z=2z-h$ だから、条件は $z\le\dfrac32h$。C は $z=h$ の点だから、P の範囲は、直線 BC, CA と、AB に平行で C から $\dfrac h2$ だけ離れた直線で囲まれた正三角形である。三角形 ABC との相似比は $\dfrac12$ だから、面積は $\dfrac14T$。ほかの 2 つの頂点でも同様だから、和は $\dfrac34T$。`,
    R`境界の線分の面積は 0 だから、求める面積は $T+\dfrac{15}4T+\dfrac34T=\dfrac{11}2T=\dfrac{11\sqrt3}8$。` ],
  note: R`答案では、次の 3 つを見ます。符号つきの和が一定である理由（座標の式か、面積の足し引き）、1 つだけが負の場合と 2 つが負の場合をどちらも調べていること、それぞれの条件から図形を正しく決めていることです。「周と内部では一定」だけを示し、外部でも使った答案は、理由が足りません。座標の絶対値を外して領域を 1 つずつ図示した答案も、1 辺 $\frac52$ の正三角形から 3 つの角を切り落とした答案も正解です。場合分けを減らす方法もあります。$|x|+|y|+|z|$ は、$\pm x\pm y\pm z$ の 8 通りの値のうち最大のものです。①を使うと、条件は、$x,y,z$ がすべて $-\frac h2$ 以上 $\frac32h$ 以下、とまとまります。` },

{ id: "g14", field: "平面図形", title: "半角の余弦と正弦でつくる三角形", scope: "文理共通", min: 20, lv: 2, fig: "g14",
  st: R`三角形 ABC の 3 つの内角の大きさを $A,B,C$ とする。次の (P), (Q) は、それぞれ、どのような三角形 ABC に対しても成り立つか。理由をつけて答えよ。(P) 3 辺の長さが $\cos\dfrac A2,\ \cos\dfrac B2,\ \cos\dfrac C2$ である三角形が存在する。(Q) 3 辺の長さが $\sin\dfrac A2,\ \sin\dfrac B2,\ \sin\dfrac C2$ である三角形が存在する。`,
  plan: { q: "(P) について、いちばん見込みがある考え方は？", opts: [
    { t: R`$\cos\frac A2=\sin\left(90^\circ-\frac A2\right)$ と直し、正弦定理から 3 つの角を読みとる`, ok: 1, why: R`正弦定理から、3 辺の比は 3 つの角の正弦の比です。$90^\circ-\frac A2$ などの和が $180^\circ$ になるので、三角形の形が直接わかります。` },
    { t: "正三角形、直角二等辺三角形など、代表的な三角形で確かめて結論を出す", c: "ground", why: R`「どのような三角形に対しても」という主張は、例を調べても証明できません。例だけで済むのは、成り立たないことを示すときです。` },
    { t: R`$A$ を最大の角とし、$\cos\frac A2<\cos\frac B2+\cos\frac C2$ だけを示す`, c: "case", why: R`余弦は角が大きいほど小さくなるので、$\cos\frac A2$ は 3 辺のうち最も短い辺です。いちばん大切な不等式が残っています。` },
    { t: "3 つの長さはどれも正だから、三角形はいつも作れるとする", c: "nec", why: "正であることは必要ですが、それだけでは足りません。長さが 1, 1, 3 のとき、2 辺の和が残りの 1 辺より短く、三角形は作れません。" } ] },
  key: { q: R`(P) の三角形が存在するなら、長さ $\cos\frac A2$ の辺に向かい合う角の大きさは？`, opts: [
    { t: R`$90^\circ-\frac A2$`, ok: 1, why: R`3 つの角 $90^\circ-\frac A2,\ 90^\circ-\frac B2,\ 90^\circ-\frac C2$ の和は $270^\circ-90^\circ=180^\circ$ です。正弦は $\cos\frac A2$ などになります。` },
    { t: R`$\frac A2$`, c: "alg", why: R`$\sin\frac A2$ と $\cos\frac A2$ を取り違えています。$\frac A2,\frac B2,\frac C2$ の和は $90^\circ$ なので、三角形の角にもなりません。` },
    { t: R`$180^\circ-A$`, c: "trans", why: R`$180^\circ-A$ などの和は $360^\circ$ になり、三角形の角になりません。` },
    { t: R`$A$`, c: "ground", why: R`もとの三角形と相似だとすると、辺の比は $\sin A:\sin B:\sin C$ です。$\cos\frac A2:\cos\frac B2:\cos\frac C2$ とは、一般に違います。` } ] },
  calc: [
    { ren: 1, q: R`3 辺の長さが $3\sin35^\circ,\ 3\sin65^\circ,\ 3\sin80^\circ$ である三角形の、外接円の半径は？`, ans: "3/2", hint: R`$35^\circ+65^\circ+80^\circ=180^\circ$ です。3 つの内角がこの大きさの三角形で、正弦定理を考えます。`,
      traps: [["3", "それは外接円の直径です。", "alg"], ["1/2", R`それは、3 辺が $\sin35^\circ,\ \sin65^\circ,\ \sin80^\circ$ のときの値です。辺が 3 倍なら、半径も 3 倍です。`, "trans"]], after: R`3 つの内角が $35^\circ,\ 65^\circ,\ 80^\circ$ で、外接円の直径が 3 の三角形をとると、3 辺がちょうどこの長さになります。` },
    { q: "どのような三角形 ABC に対しても成り立つのは、(P), (Q) のどれか。次から選び、番号を入力せよ。　1：(P) と (Q) の両方　2：(P) だけ　3：(Q) だけ　4：どちらもちがう", ans: "2", hint: R`成り立つと思うほうは、三角形を実際に作ってみます。成り立たないと思うほうは、角の 1 つが大きい三角形で調べます。`,
      traps: [["1", R`(Q) は、$A$ が $180^\circ$ に近いときも調べましょう。$\sin\frac A2$ は 1 に近く、残りの 2 つは 0 に近くなります。`, "ground"], ["3", R`(P) と (Q) が逆です。$A$ が $180^\circ$ に近いとき、$\sin\frac B2$ と $\sin\frac C2$ はどちらも 0 に近くなります。`, "trans"], ["4", R`(P) は成り立ちます。角 $90^\circ-\frac A2,\ 90^\circ-\frac B2,\ 90^\circ-\frac C2$ の和は $180^\circ$ です。`, "ground"]], after: R`(Q) は、$A=120^\circ,\ B=C=30^\circ$ のとき成り立ちません。$(2\sin15^\circ)^2=2-\sqrt3$ は、$\sin^260^\circ=\frac34$ より小さい値です。` } ],
  hole: { lines: [
    { t: R`$0^\circ<\frac A2,\frac B2,\frac C2<90^\circ$ だから、$\cos\frac A2,\cos\frac B2,\cos\frac C2$ はすべて正である。`, why: "辺の長さになるための、最初の確認です。" },
    { t: R`(P) の条件は $A,B,C$ の入れ替えで変わらないから、$A\ge B\ge C$ としてよい。`, why: "条件が対称なので、大小を仮定できます。" },
    { t: R`このとき最も長い辺は $\cos\frac A2$ だから、$\cos\frac A2<\cos\frac B2+\cos\frac C2$ を示せば、三角形の存在がわかる。`, bad: 1 },
    { t: R`$\frac A2=90^\circ-\frac{B+C}2$ だから $\cos\frac A2=\sin\frac{B+C}2=\sin\frac B2\cos\frac C2+\cos\frac B2\sin\frac C2$ である。`, why: R`$A+B+C=180^\circ$ と加法定理から出る、正しい式です。` },
    { t: R`$0<\sin\frac B2<1,\ 0<\sin\frac C2<1$ だから、$\cos\frac A2<\cos\frac C2+\cos\frac B2$ が成り立つ。`, why: "不等式そのものは正しく示せています。穴は、これだけで十分だとした行にあります。" } ],
    c: "ground", fix: R`$0^\circ$ から $90^\circ$ では、角が大きいほど余弦は小さくなります。$A\ge B\ge C$ なら最も長い辺は $\cos\frac C2$ で、必要なのは $\cos\frac C2<\cos\frac A2+\cos\frac B2$ です。最後の 2 行の計算は大小の仮定を使っていないので、文字を入れ替えれば残りの不等式も示せます。それを書けば完成します。` },
  model: [
    R`**(P) はどのような三角形 ABC に対しても成り立つ。** $\alpha=90^\circ-\dfrac A2,\ \beta=90^\circ-\dfrac B2,\ \gamma=90^\circ-\dfrac C2$ とおく。$0^\circ<A,B,C<180^\circ$ より $\alpha,\beta,\gamma$ はすべて $0^\circ$ より大きく $90^\circ$ より小さい。また $\alpha+\beta+\gamma=270^\circ-\dfrac{A+B+C}2=180^\circ$。`,
    R`よって、3 つの内角が $\alpha,\beta,\gamma$ の三角形が存在する。これを拡大または縮小して、外接円の半径が $\dfrac12$ の三角形をとる。`,
    R`正弦定理より、その 3 辺の長さは $2\cdot\dfrac12\sin\alpha=\sin\left(90^\circ-\dfrac A2\right)=\cos\dfrac A2$、同様に $\cos\dfrac B2,\ \cos\dfrac C2$ である。したがって、(P) の三角形は存在する。`,
    R`**(Q) は成り立つとは限らない。** 反例として $A=120^\circ,\ B=C=30^\circ$ の三角形 ABC をとる。3 つの長さは $\sin60^\circ,\ \sin15^\circ,\ \sin15^\circ$ となる。`,
    R`$(\sin15^\circ+\sin15^\circ)^2=4\sin^215^\circ=2(1-\cos30^\circ)=2-\sqrt3$。一方 $\sin^260^\circ=\dfrac34$ で、$\sqrt3>\dfrac54$ より $2-\sqrt3<\dfrac34$。`,
    R`どちらも正の数の 2 乗だから $\sin15^\circ+\sin15^\circ<\sin60^\circ$ となり、2 辺の和が残りの 1 辺より小さい。よって、このとき (Q) の三角形は存在しない。` ],
  note: R`(P) では、3 つの角の和が $180^\circ$ であることと、比だけでなく長さまで合わせていることを見ます。(Q) では、反例を 1 つあげ、三角形にならないことを計算で示しているかを見ます。成り立つ、成り立たない、の結論だけでは足りません。(P) は、三角形の成立条件の不等式を示しても正解です。穴さがしの最後の 2 行の計算は、3 つの長さのどれについても使えます。(Q) の反例は、ほかの三角形でもかまいません。$\sin15^\circ<0.26$ のような近似値で比べても正解です。図形でも説明できます。内接円の半径が $\frac12$ になるように三角形 ABC を拡大または縮小し、内接円と 3 辺の接点を結ぶと、(P) の三角形になります。動く図の円の中にあるのが、この形の三角形です。` },

{ id: "g15", field: "平面図形", title: "外側にできる 3 つの直角二等辺三角形", scope: "理系", min: 30, lv: 3, fig: "g15",
  st: R`平面上に三角形 ABC がある。辺 BC, CA, AB をそれぞれ斜辺とする直角二等辺三角形 PBC, QCA, RAB を、三角形 ABC の外側につくったところ、$PQ=1,\ \angle QPR=45^\circ$ となった。このとき、線分 PR の長さのとりうる値の範囲を求めよ。また、三角形 ABC の面積の最大値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`P, Q, R を先に置き、$90^\circ$ の回転の式を連立して、A, B, C を表す複素数を R の位置で表す`, ok: 1, why: R`長さと角の条件は、P, Q, R の側についています。$90^\circ$ の回転は $i$ のかけ算なので、A, B, C についての 1 次の連立方程式になります。` },
    { t: R`どんな P, Q, R に対しても A, B, C が 1 組決まるから、PR はすべての正の値をとるとする`, c: "nec", why: R`回転の式から A, B, C が 1 組決まるのは正しいです。ただし、決まった三角形の内側に直角二等辺三角形ができる場合や、2 点が重なる場合があります。` },
    { t: R`$PQ=PR$ のときに図形が対称になるから、そのときの面積を最大値とする`, c: "ground", why: R`$PR=1$ のときの面積は $\frac{3\sqrt2-4}2=0.121\cdots$ です。$PR$ をもう少し長くすると、面積はこれより大きくなります。` },
    { t: R`$BC=a,\ CA=b,\ AB=c$ とおき、余弦定理で $PQ=1$ と $\angle QPR=45^\circ$ を $a,b,c$ の式に直す`, c: "fix", why: R`間違いではありませんが、$PQ^2=\frac{a^2+b^2}2+ab\sin C$ のように角が残り、文字が多くなります。回転の式なら、A, B, C が R の位置だけで決まります。` } ] },
  key: { q: R`三角形 ABC の頂点 A, B, C がこの順に反時計回りに並ぶとする。A, B, R を表す複素数を $\alpha,\beta,\rho$ とするとき、成り立つ式は？`, opts: [
    { t: R`$\alpha-\rho=i(\beta-\rho)$`, ok: 1, why: R`R は直線 AB について C と反対側にあります。このとき、R のまわりに B を $90^\circ$ 回転すると A に重なります。` },
    { t: R`$\beta-\rho=i(\alpha-\rho)$`, c: "trans", why: R`R のまわりに A を $90^\circ$ 回転して B に重なるのは、R が C と同じ側、つまり内側にあるときです。` },
    { t: R`$\rho-\alpha=i(\beta-\alpha)$`, c: "trans", why: R`A のまわりの $90^\circ$ の回転を表す式です。これでは直角の頂点が A になります。直角の頂点は R です。` },
    { t: R`$\alpha=i\beta$`, c: "trans", why: R`原点のまわりの $90^\circ$ の回転を表す式です。R が原点にあるとき以外は、$\rho$ を引いてから $i$ をかけます。` } ] },
  calc: [
    { ren: 1, q: R`複素数平面上で、A は $0$、B は $4+2i$ を表す点である。点 R のまわりに B を $90^\circ$ 回転すると、A に重なる。R を表す複素数の、実部と虚部は？（コンマで区切る）`, ans: ["3", "-1"], hint: R`R を表す複素数を $\rho$ とすると、$0-\rho=i(4+2i-\rho)$ です。`,
      traps: [[["1", "3"], R`R のまわりに A を $90^\circ$ 回転して、B に重ねています。動かすのは B です。`, "trans"], [["-2", "4"], R`それは $i(4+2i)$、つまり原点のまわりに B を回転した点です。R のまわりの回転では、$\rho$ を引いてから $i$ をかけます。`, "trans"]], after: R`$(i-1)\rho=i(4+2i)$ より $\rho=3-i$ です。$RA=RB=\sqrt{10}$ となり、合っています。` },
    { q: R`PR のとりうる値の範囲の、両端の値は？（小さい順に、コンマで区切る。端をふくむかどうかは、答案に書く）`, ans: ["sqrt(2)/2", "sqrt(2)"], hint: R`P を $0$、Q を $1$ とし、$PR=\sqrt2u\ (u>0)$ とおきます。A, B, C が反時計回りに並ぶ $u$ の範囲を調べます。`,
      traps: [[["1/2", "1"], R`それは $u$ の範囲です。$PR=\sqrt2u$ に直します。`, "trans"], [["0", "sqrt(2)"], R`R が $u(1+i)$ で $u<\frac12$ のとき、A, B, C は時計回りに並びます。直角二等辺三角形は内側にできます。`, "case"]], after: R`$PR=\frac{\sqrt2}2$ では A と B が、$PR=\sqrt2$ では A と C が重なります。どちらの端も範囲に入りません。` },
    { q: "三角形 ABC の面積の最大値は？", ans: "1/8", hint: R`R を $u(1+i)$ とおくと、$AB=\sqrt2(2u-1),\ AC=2(1-u),\ \angle BAC=135^\circ$ です。`,
      traps: [["(3*sqrt(2)-4)/2", R`$PR=PQ=1$ のときの面積です。対称な形で最大になるとは限りません。`, "ground"], ["1/4", R`面積の公式の $\frac12$ を忘れています。`, "alg"], ["sqrt(2)/8", R`$\frac12AB\cdot AC$ の最大値です。$\sin135^\circ$ をかけ忘れています。`, "alg"]], after: R`面積は $(2u-1)(1-u)$ で、$u=\frac34$、つまり $PR=\frac{3\sqrt2}4$ のときに最大です。` } ],
  hole: { lines: [
    { t: R`三角形 ABC を裏返しても、P, Q, R の間の長さと角、三角形 ABC の面積は変わらない。だから、A, B, C は反時計回りに並ぶとしてよい。P を原点、Q を点 1 とし、A, B, C, R を表す複素数を $\alpha,\beta,\gamma,\rho$ とする。`, why: R`裏返して向きをそろえるのは正しいです。$PQ=1$ なので、P と Q をこの位置に置けます。` },
    { t: R`直角二等辺三角形はどれも外側にあるから、R, P, Q のまわりの $90^\circ$ の回転で、それぞれ B が A に、C が B に、A が C に移る。よって $\alpha-\rho=i(\beta-\rho),\ \beta=i\gamma,\ \gamma-1=i(\alpha-1)$ で、これを解くと $\alpha=i(1-\rho),\ \beta=1+i\rho,\ \gamma=\rho-i$ となる。`, why: "代入すると、3 つの式が成り立つことを確かめられます。解はこの 1 組だけです。" },
    { t: R`$\angle QPR=45^\circ$ であり、裏返しても条件は変わらないから、$\rho=u(1+i)\ (u>0)$ とおいてよい。`, bad: 1 },
    { t: R`このとき $\beta-\alpha=(2u-1)(-1+i),\ \gamma-\alpha=-2(1-u)i$ である。$u=\frac12$ では A と B が、$u=1$ では A と C が重なる。それ以外の $u$ では $\frac{\gamma-\alpha}{\beta-\alpha}=\frac{1-u}{2u-1}(-1+i)$ だから、A, B, C が反時計回りに並ぶのは $\frac{1-u}{2u-1}>0$、つまり $\frac12<u<1$ のときである。`, why: R`反時計回りに並ぶのは、$\frac{\gamma-\alpha}{\beta-\alpha}$ の虚部が正のときです。$u=\frac12,\,1$ を先に分けているので、0 で割ることもありません。` },
    { t: R`この範囲のどの $u$ でも、回転の式と向きの条件がともに成り立つから、条件をみたす三角形 ABC ができる。$PR=\sqrt2u$ だから $\frac{\sqrt2}2<PR<\sqrt2$ である。また $AB=\sqrt2(2u-1),\ AC=2(1-u),\ \angle BAC=135^\circ$ だから、面積は $(2u-1)(1-u)=-2\left(u-\frac34\right)^2+\frac18$ で、最大値は $\frac18$ である。`, why: R`逆の確認も書けています。$-1+i$ の偏角が $135^\circ$ で、$u=\frac34$ は範囲に入っています。` } ],
    c: "case", fix: R`答えは合っています。ただし、裏返せることは、A, B, C を反時計回りにそろえるときに使い終わっています。もう一度裏返すと、A, B, C は時計回りになってしまいます。だから、$\rho=u(1-i)$ の場合も調べる必要があります。このときは $\beta-\alpha=(1+2u)+(2u-1)i,\ \gamma-\alpha=2u-2i$ となり、A, B, C はどの $u>0$ でも時計回りに並びます。したがって、この場合は条件をみたしません。` },
  model: [
    R`三角形 ABC を裏返しても、P, Q, R の間の長さと角、三角形 ABC の面積は変わらないから、A, B, C はこの順に反時計回りに並ぶとしてよい。$PQ=1$ だから、P, Q を表す複素数がそれぞれ $0,1$ となるように複素数平面をとり、A, B, C, R を表す複素数を $\alpha,\beta,\gamma,\rho$ とする。`,
    R`**回転の式** R は直線 AB について C と反対側にあり、$RA=RB,\ \angle ARB=90^\circ$ だから、R のまわりに B を $90^\circ$ 回転した点が A である。同様に、P のまわりに C を $90^\circ$ 回転した点が B、Q のまわりに A を $90^\circ$ 回転した点が C である。よって $\alpha-\rho=i(\beta-\rho),\ \beta=i\gamma,\ \gamma-1=i(\alpha-1)$ …①。逆に、反時計回りに並ぶ三角形 ABC が①をみたせば、P, Q, R は条件のとおり外側につくった直角二等辺三角形の頂点である。`,
    R`①の第 3 式より $\gamma=i\alpha+1-i$、第 2 式より $\beta=-\alpha+1+i$。第 1 式に代入して $(1+i)\alpha=(1-i)(\rho-1)$、すなわち $\alpha=-i(\rho-1)$。よって①は $\alpha=i(1-\rho),\ \beta=1+i\rho,\ \gamma=\rho-i$ …② と同値である。`,
    R`$PR=\sqrt2u\ (u>0)$ とおくと、$\angle QPR=45^\circ$ より $\rho=u(1+i)$ または $\rho=u(1-i)$ である。したがって、②で定まる A, B, C が反時計回りに並ぶ三角形をつくるような $u$ の範囲を求めればよい。`,
    R`$w=(\gamma-\alpha)\overline{(\beta-\alpha)}$ とおく。$\alpha,\beta$ が異なり、$\alpha,\gamma$ も異なるとき、$|w|=AB\cdot AC$ で、$w$ の偏角は半直線 AB から半直線 AC へ反時計回りに測った角である。よって、A, B, C が反時計回りに並ぶ三角形をつくるための条件は、$w$ の虚部が正であることである。`,
    R`**(i) $\rho=u(1+i)$ のとき** ②より $\alpha=u+(1-u)i,\ \beta=(1-u)+ui,\ \gamma=u-(1-u)i$ だから、$\beta-\alpha=(2u-1)(-1+i),\ \gamma-\alpha=-2(1-u)i$。よって $w=2(1-u)(2u-1)(-1+i)$ となり、虚部が正である条件は $(1-u)(2u-1)>0$、すなわち $\dfrac12<u<1$。`,
    R`**(ii) $\rho=u(1-i)$ のとき** ②より $\alpha=-u+(1-u)i,\ \beta=(1+u)+ui,\ \gamma=u-(1+u)i$ だから、$\beta-\alpha=(1+2u)+(2u-1)i,\ \gamma-\alpha=2u-2i$。$w$ の虚部は $-2(1+2u)-2u(2u-1)=-(4u^2+2u+2)<0$ となり、条件をみたす $u$ はない。`,
    R`(i), (ii) より、$u$ のとりうる値の範囲は $\dfrac12<u<1$ である。$PR=\sqrt2u$ だから、求める範囲は $\dfrac{\sqrt2}2<PR<\sqrt2$。`,
    R`三角形 ABC の面積を $S$ とすると、$S=\dfrac12AB\cdot AC\sin\angle BAC$ は $w$ の虚部の $\dfrac12$ 倍だから、$S=(1-u)(2u-1)=-2\left(u-\dfrac34\right)^2+\dfrac18$。$u=\dfrac34$ は $\dfrac12<u<1$ をみたすから、$S$ の最大値は $\dfrac18$（$PR=\dfrac{3\sqrt2}4$ のとき）である。` ],
  note: R`答案では、次の 3 つを見ます。「外側」を回転の向きとして正しく式にしていること、R が PQ のどちら側にある場合も調べていること、範囲のどの値でも三角形ができ、両端では 2 点が重なってできないと書いていることです。値が合っていても、R を一方の側だけに置いた答案は、理由が足りません。複素数を使わず、座標やベクトルで回転を表した答案も正解です。(i) の $w$ の偏角から、$\angle BAC$ はいつも $135^\circ$ とわかります。この問題の条件は「$\angle BAC=135^\circ$ かつ $AC+\frac{AB}{\sqrt2}=1$」と同じです。これを図形の性質から示して、範囲と面積を求めても正解です。` }
);
}
