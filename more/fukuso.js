/* 追加問題：複素数平面（c11〜c15） */
{
  const { make, seg, poly, path, dot, txt, f, clip, TAU } = FIGS.kit;
  const circle = (x, p, r, col, w = 1.5, dash) => { x.strokeStyle = col; x.lineWidth = w; x.setLineDash(dash || []); x.beginPath(); x.arc(p[0], p[1], r, 0, TAU); x.stroke(); x.setLineDash([]); };
  const fc = (z, d = 2) => { const s = f(z[1], d), neg = s.startsWith("−"); return `${f(z[0], d)} ${neg ? "−" : "+"} ${neg ? s.slice(1) : s}i`; };
  const sqrtC = ([a, b]) => { const r = Math.hypot(a, b), p = Math.sqrt(Math.max(0, (r + a) / 2)), q = Math.sqrt(Math.max(0, (r - a) / 2)); return [p, b < 0 ? -q : q]; };

  /* c11: 正方形の頂点までの距離の積 */
  FIGS.c11 = host => {
    const V = [[1, 0], [0, 1], [-1, 0], [0, -1]], prod = p => V.reduce((s, v) => s * Math.hypot(p[0] - v[0], p[1] - v[1]), 1);
    const lay = w => w > 440 ? { O: [w * .25, 152], s: Math.min(w * .19, 112), B: [w * .56, 44, w * .4, 190] } : { O: [w / 2, 140], s: 108, B: [40, 312, w - 60, 150] };
    const note = st => { const v = prod(st.p); if (v > st.best) { st.best = v; st.bp = st.p; } }, init = { p: [.42, .16], best: 0, bp: [0, 0], on: true }; note(init);
    return make(host, { id: "c11", label: "正方形の中を動く点Pと4頂点を結ぶ線分、および中心から周までの積のグラフ", h: w => w > 440 ? 300 : 510, state: init,
      drag(st, e) { const { O, s } = lay(e.w); let p = [(e.x - O[0]) / s, (O[1] - e.y) / s]; const m = Math.abs(p[0]) + Math.abs(p[1]); if (e.start) st.on = m < 1.5; if (!st.on) return; if (m > 1) p = p.map(v => v / m); st.p = p; note(st); },
      controls: [{ type: "button", label: "記録を消す", act: st => { st.best = 0; note(st); } }],
      draw(x, w, h, st, c) { const { O, s, B } = lay(w), P = p => [O[0] + s * p[0], O[1] - s * p[1]], p = st.p, m = Math.abs(p[0]) + Math.abs(p[1]);
        poly(x, V.map(P), c.wash, c.ink, 1.6);
        const q = m > .02 ? p.map(v => v / m) : [1, 0]; seg(x, P([0, 0]), P(q), c.red, 1.4, [5, 4]);
        V.forEach((v, i) => { seg(x, P(p), P(v), c.noki, 1.8); dot(x, P(v), 3.5, c.ink); txt(x, "ABCD"[i], [P(v)[0] + v[0] * 16, P(v)[1] - v[1] * 16], c.ink, { a: "center", b: 1, s: 15 }); });
        dot(x, P([0, 0]), 3, c.sub); txt(x, "O", [O[0] - 11, O[1] + 11], c.sub, { a: "center", halo: c.wash }); dot(x, P(st.bp), 5, c.paper, c.noki); dot(x, P(p), 8, c.red, c.paper); const e = p[0] > .75 ? [-4, 20] : p[1] > .75 ? [18, 6] : [12, -12]; txt(x, "P", [P(p)[0] + e[0], P(p)[1] + e[1]], c.red, { b: 1, s: 15, halo: c.wash });
        const R = Math.hypot(...q), top = 1.4, G = (a, v) => [B[0] + B[2] * a, B[1] + B[3] * (1 - v / top)];
        txt(x, "O から周まで、この向きに進むときの積", [B[0] - 26, B[1] - 20], c.sub, { s: 12 }); x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B);
        [0, .5, 1].forEach(v => txt(x, String(v), [B[0] - 7, G(0, v)[1]], c.sub, { a: "right", s: 12 })); seg(x, G(0, 1), G(1, 1), c.sub, 1, [3, 4]);
        path(x, Array.from({ length: 101 }, (_, i) => G(i / 100, prod(q.map(v => v * i / 100)))), c.noki, 2.4); dot(x, G(0, 1), 4.5, c.noki); dot(x, G(1, prod(q)), 4.5, c.noki);
        txt(x, "O", [B[0], B[1] + B[3] + 14], c.sub, { a: "center", s: 12 }); txt(x, "周", [B[0] + B[2], B[1] + B[3] + 14], c.sub, { a: "center", s: 12 }); dot(x, G(Math.hypot(...p) / R, prod(p)), 7, c.red, c.paper); },
      read(st) { return `積 PA・PB・PC・PD ＝ ${f(prod(st.p), 3)}　これまでの最大 ${f(st.best, 3)}`; } }); };
  FIG_TASKS.c11 = ["P を動かして、積の最大の記録を中心での値 1 より大きくする", "点線の向きを変えて、積のグラフの形をくらべる"];

  /* c12: 円板の像 */
  FIGS.c12 = host => {
    const U = z => { const a = 1 - z[0], b = -z[1], d = a * a + b * b; return [a / d, -b / d]; }, sq = u => [u[0] * u[0] - u[1] * u[1], 2 * u[0] * u[1]];
    const lay = w => w > 440 ? { O: [w * .23, 165], s: Math.min(w * .185, 112), B: [w * .47, 34, w * .51, 258] } : { O: [w / 2, 140], s: 96, B: [6, 290, w - 12, 232] };
    return make(host, { id: "c12", label: "単位円の内部を動く点zと、そのうつり先。zと同じ絶対値の円の像も描く", h: w => w > 440 ? 306 : 536, state: { p: [.1, .55], k: "w", on: true },
      drag(st, e) { const { O, s } = lay(e.w); let p = [(e.x - O[0]) / s, (O[1] - e.y) / s]; const r = Math.hypot(...p); if (e.start) st.on = r < 1.3; if (!st.on) return; if (r > .985) p = p.map(v => v * .985 / r); st.p = p; },
      controls: [{ type: "choice", id: "k", label: "うつり先として表示する平面", options: [["u", "u = 1/(1−z)"], ["w", "w = u²"]] }],
      draw(x, w, h, st, c) { const { O, s, B } = lay(w), P = z => [O[0] + s * z[0], O[1] - s * z[1]], isU = st.k === "u", F = z => isU ? U(z) : sq(U(z)), r = Math.hypot(...st.p);
        const [xl, xw, yw] = isU ? [-.7, 5, 4] : [-3.3, 8, 5.6], k = Math.min(B[2] / xw, B[3] / yw), Q = v => [B[0] + (B[2] - k * xw) / 2 + k * (v[0] - xl), B[1] + B[3] / 2 - k * v[1]];
        txt(x, "z の平面", [O[0], O[1] - s - 24], c.sub, { a: "center" }); txt(x, isU ? "u の平面" : "w の平面", [B[0] + B[2] / 2, B[1] - 16], c.sub, { a: "center" });
        dot(x, O, s, c.wash); seg(x, P([-1.15, 0]), P([1.15, 0]), c.line, 1); seg(x, P([0, -1.15]), P([0, 1.15]), c.line, 1); circle(x, O, s, c.sub, 1.4, [5, 4]);
        const ring = a => Array.from({ length: 721 }, (_, i) => { const t = TAU * i / 720, e = Math.sign(Math.PI - t) * Math.PI, g = e === 0 ? Math.PI : e > 0 ? t * t / Math.PI : TAU - (TAU - t) ** 2 / Math.PI; return [a * Math.cos(g), a * Math.sin(g)]; });
        [.25, .5, .75, .9].forEach(a => circle(x, O, s * a, c.line, 1)); circle(x, O, s * r, c.noki, 2);
        x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B);
        clip(x, B, () => { seg(x, [B[0], Q([0, 0])[1]], [B[0] + B[2], Q([0, 0])[1]], c.line, 1); seg(x, [Q([0, 0])[0], B[1]], [Q([0, 0])[0], B[1] + B[3]], c.line, 1);
          [.25, .5, .75, .9].forEach(a => path(x, ring(a).map(z => Q(F(z))), c.line, 1.2)); path(x, ring(r).map(z => Q(F(z))), c.noki, 2.2); dot(x, Q([1, 0]), 2.5, c.sub); dot(x, Q([0, 0]), 2.5, c.sub); });
        const o = Q([0, 0]), one = Q([1, 0]); txt(x, "O", [o[0] - 10, o[1] + 11], c.sub, { a: "center", s: 12, halo: c.paper }); txt(x, "1", [one[0], one[1] + 13], c.sub, { a: "center", s: 12, halo: c.paper }); txt(x, "1", [P([1, 0])[0] + 9, O[1] + 11], c.sub, { a: "center", s: 12 }); txt(x, "O", [O[0] - 10, O[1] + 11], c.sub, { a: "center", s: 12 });
        clip(x, B, () => { const q = Q(F(st.p)); dot(x, q, 7, c.red, c.paper); txt(x, st.k, [q[0] + 12, q[1] - 11], c.red, { b: 1, s: 15, halo: c.paper }); });
        dot(x, P(st.p), 8, c.red, c.paper); txt(x, "z", [P(st.p)[0] + 12, P(st.p)[1] - 11], c.red, { b: 1, s: 15, halo: c.wash }); },
      read(st) { const u = U(st.p), w = sq(u); return `|z| = ${f(Math.hypot(...st.p), 2)}　u = ${fc(u)}　w = ${fc(w)}`; } }); };
  FIG_TASKS.c12 = ["z を円のふちに近づけて、青い曲線がどんな線に近づくか、u と w の両方で見る", "z をどう動かしても w が入れない場所はどこか"];

  /* c14: 4 つの解がすべて単位円にのる係数 */
  FIGS.c14 = host => {
    const ts = (a, b) => { const D = a * a - 4 * (b - 2); return D >= -1e-9 ? [1, -1].map(s => [(-a + s * Math.sqrt(Math.max(0, D))) / 2, 0]) : [1, -1].map(s => [-a / 2, s * Math.sqrt(-D) / 2]); };
    const unit = t => t[1] === 0 && Math.abs(t[0]) <= 2 + 1e-9, all = (a, b) => ts(a, b).every(unit);
    const zs = t => { const d = sqrtC([t[0] * t[0] - t[1] * t[1] - 4, 2 * t[0] * t[1]]); return [1, -1].map(s => [(t[0] + s * d[0]) / 2, (t[1] + s * d[1]) / 2]); };
    const A0 = -6, B0 = -4, NA = 48, NB = 52, G = .25, brush = st => { for (let i = Math.floor((st.a - .5 - A0) / G); i <= (st.a + .5 - A0) / G; i++) for (let j = Math.floor((st.b - .5 - B0) / G); j <= (st.b + .5 - B0) / G; j++) if (i >= 0 && i < NA && j >= 0 && j < NB && Math.hypot(A0 + (i + .5) * G - st.a, B0 + (j + .5) * G - st.b) < .5) st.seen[i * NB + j] = 1; };
    const lay = w => w > 440 ? { k: Math.min((w * .5 - 34) / 12, 22), O: [26, 16], C: [w * .76, 172], R: Math.min(w * .1, 62), title: 30 } : { k: Math.min((w - 40) / 12, 22), O: [28, 16], C: [w / 2, 462], R: 52, title: 334 };
    const init = { a: 1, b: 4, seen: {}, on: true }; brush(init);
    return make(host, { id: "c14", label: "左は点(a,b)の平面、右は方程式の4つの解と単位円", h: w => w > 440 ? 332 : 600, state: init,
      drag(st, e) { const { k, O } = lay(e.w), a = A0 + (e.x - O[0]) / k, b = 9 - (e.y - O[1]) / k; if (e.start) st.on = a > -6.6 && a < 6.6 && b > -4.6 && b < 9.6; if (!st.on) return; const a1 = Math.round(Math.max(-6, Math.min(6, a)) * 10) / 10, b1 = Math.round(Math.max(-4, Math.min(9, b)) * 10) / 10, a0 = st.a, b0 = st.b, n = e.start ? 1 : Math.ceil(Math.hypot(a1 - a0, b1 - b0) / .3) || 1; for (let i = 1; i <= n; i++) { st.a = a0 + (a1 - a0) * i / n; st.b = b0 + (b1 - b0) * i / n; if (!e.start || i === n) brush(st); } st.a = a1; st.b = b1; },
      controls: [{ type: "button", label: "塗りを消す", act: st => { st.seen = {}; brush(st); } }],
      draw(x, w, h, st, c) { const { k, O, C, R, title } = lay(w), P = (a, b) => [O[0] + k * (a - A0), O[1] + k * (9 - b)];
        for (const key in st.seen) { const i = Math.floor(key / NB), j = key % NB, a = A0 + (i + .5) * G, b = B0 + (j + .5) * G, p = P(a - G / 2, b + G / 2); x.fillStyle = all(a, b) ? c.noki : c.redfill; x.globalAlpha = all(a, b) ? .45 : 1; x.fillRect(p[0], p[1], k * G + .3, k * G + .3); x.globalAlpha = 1; }
        for (let a = -6; a <= 6; a += 2) seg(x, P(a, -4), P(a, 9), a ? c.line : c.sub, a ? .8 : 1.2); for (let b = -4; b <= 8; b += 2) seg(x, P(-6, b), P(6, b), b ? c.line : c.sub, b ? .8 : 1.2);
        [-4, -2, 2, 4].forEach(a => txt(x, f(a, 0), [P(a, 0)[0], P(a, 0)[1] + 11], c.sub, { a: "center", s: 11, halo: c.paper })); [-2, 2, 4, 6, 8].forEach(b => txt(x, f(b, 0), [P(0, b)[0] - 6, P(0, b)[1]], c.sub, { a: "right", s: 11, halo: c.paper }));
        txt(x, "a", [P(6, 0)[0] - 4, P(6, 0)[1] - 11], c.ink, { a: "center", b: 1 }); txt(x, "b", [P(0, 9)[0] + 11, P(0, 9)[1] + 5], c.ink, { a: "center", b: 1 }); dot(x, P(st.a, st.b), 8, all(st.a, st.b) ? c.noki : c.red, c.paper);
        txt(x, "4 つの解と単位円", [C[0], title], c.sub, { a: "center" }); const m = 2.05, bx = [C[0] - R * m, C[1] - R * m, 2 * R * m, 2 * R * m]; x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...bx);
        clip(x, bx, () => { seg(x, [bx[0], C[1]], [bx[0] + bx[2], C[1]], c.line, 1); seg(x, [C[0], bx[1]], [C[0], bx[1] + bx[3]], c.line, 1); circle(x, C, R, c.sub, 1.6);
          ts(st.a, st.b).forEach(t => { const z = zs(t).map(v => [C[0] + R * v[0], C[1] - R * v[1]]), u = unit(t); if (u) seg(x, z[0], z[1], c.noki, 1.2, [4, 4]); z.forEach(p => dot(x, p, 6.5, u ? c.noki : c.red, c.paper)); }); }); },
      read(st) { const t = ts(st.a, st.b), im = t[0][1] !== 0, k = t.filter(unit).length * 2; return `a = ${f(st.a, 1)}, b = ${f(st.b, 1)}　t = ${im ? "虚数" : t.map(v => f(v[0], 2)).join(" と ")}　絶対値 1 の解は ${k} 個`; } }); };
  FIG_TASKS.c14 = ["点 (a, b) を動かして、4 つの解が全部円にのる範囲を青く塗る", "青い範囲から上へ出るときと下へ出るとき、解の動き方はどう違うか"];

  /* c15: z と 1/z の距離 */
  FIGS.c15 = host => {
    const inv = z => { const d = z[0] * z[0] + z[1] * z[1]; return [z[0] / d, -z[1] / d]; }, dist = z => { const v = inv(z); return Math.hypot(z[0] - v[0], z[1] - v[1]); };
    const G = .1, NX = 56, NY = 40, brush = st => { const [a, b] = st.p; for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) if (Math.hypot((i + .5) * G - 2.8 - a, (j + .5) * G - 2 - b) < .2) st.seen[i * NY + j] = 1; };
    const lay = w => { const k = Math.min(w / 5.6, 92); return { k, O: [w / 2, 2 * k + 2] }; }, init = { p: [1.6, .7], seen: {} }; brush(init);
    return make(host, { id: "c15", label: "点zと点1/z、2点を結ぶ線分。zが条件をみたす場所を塗る", h: w => 4 * Math.min(w / 5.6, 92) + 4, state: init,
      drag(st, e) { const { k, O } = lay(e.w); let p = [Math.max(-2.75, Math.min(2.75, (e.x - O[0]) / k)), Math.max(-1.95, Math.min(1.95, (O[1] - e.y) / k))]; const r = Math.hypot(...p); if (r < .06) p = [.06, 0]; const o = st.p, n = e.start ? 1 : Math.ceil(Math.hypot(p[0] - o[0], p[1] - o[1]) / .12) || 1; for (let i = 1; i <= n; i++) { st.p = [o[0] + (p[0] - o[0]) * i / n, o[1] + (p[1] - o[1]) * i / n]; if (!e.start || i === n) brush(st); } st.p = p; },
      controls: [{ type: "button", label: "塗りを消す", act: st => { st.seen = {}; brush(st); } }],
      draw(x, w, h, st, c) { const { k, O } = lay(w), P = z => [O[0] + k * z[0], O[1] - k * z[1]], v = inv(st.p), ok = dist(st.p) <= 2;
        clip(x, [0, 0, w, h], () => {
          for (const key in st.seen) { const i = Math.floor(key / NY), j = key % NY, z = [(i + .5) * G - 2.8, (j + .5) * G - 2], p = P([z[0] - G / 2, z[1] + G / 2]), o = dist(z) <= 2; x.fillStyle = o ? c.noki : c.redfill; x.globalAlpha = o ? .4 : 1; x.fillRect(p[0], p[1], k * G + .3, k * G + .3); x.globalAlpha = 1; }
          seg(x, P([-2.8, 0]), P([2.8, 0]), c.line, 1); seg(x, P([0, -2]), P([0, 2]), c.line, 1); circle(x, O, k, c.sub, 1.2, [4, 4]);
          [[1, 0, "1", 9, 11], [-1, 0, "−1", -11, 11], [0, 1, "i", 9, -10], [0, -1, "−i", 12, 11], [0, 0, "O", -10, 11]].forEach(([a, b, t, dx, dy]) => { const p = P([a, b]); dot(x, p, 2.5, c.sub); txt(x, t, [p[0] + dx, p[1] + dy], c.sub, { a: "center", s: 12, halo: c.paper }); });
          const p = P(st.p), q = P(v); seg(x, p, q, ok ? c.noki : c.red, 2.6); dot(x, q, 6, c.paper, c.ink); dot(x, p, 8, ok ? c.noki : c.red, c.paper);
          const lab = (s, a, b, o) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; txt(x, s, [Math.max(14, Math.min(w - 14, a[0] + (a[0] - b[0]) / d * 19)), Math.max(12, Math.min(h - 12, a[1] + (a[1] - b[1]) / d * 19))], c.ink, { a: "center", b: 1, s: 15, halo: c.paper }); }; lab("z", p, q); if (q[0] > 0 && q[0] < w && q[1] > 0 && q[1] < h) lab("1/z", q, p); }); },
      read(st) { const d = dist(st.p); return `z = ${fc(st.p)}　z と 1/z の距離 ${f(d, 2)}（${d <= 2 ? "2 以下" : "2 より大きい"}）`; } }); };
  FIG_TASKS.c15 = ["z を動かし、z と 1/z の距離が 2 以下になる範囲を青く塗る", "青くならない点をいくつか選び、そこでの z と 1/z の位置をくらべる"];

  PROBLEMS.push(
/* ───────── 複素数平面 ───────── */
{ id: "c11", field: "複素数平面", title: "正方形の 4 頂点までの距離の積", scope: "理系", min: 30, lv: 3, fig: "c11",
  st: R`対角線の長さが 2 の正方形 ABCD がある。点 P がこの正方形の周および内部を動くとき、4 つの線分の長さの積 $PA\cdot PB\cdot PC\cdot PD$ の最大値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`4 頂点を $1,\,i,\,-1,\,-i$ とし、積を $|z^4-1|$ にまとめる`, ok: 1, why: R`4 頂点は $z^4=1$ の解です。$z^4-1=(z-1)(z-i)(z+1)(z+i)$ なので、4 つの長さの積が 1 つの絶対値になります。` },
    { t: R`P の座標を $(x,y)$ とし、4 つの平方根の積を $x$ と $y$ で順に微分する`, c: "fix", why: R`間違いではありませんが、2 変数の 8 次式の平方根を扱うことになります。先に 1 つの量にまとめると、動かし方が見えます。` },
    { t: "対称性から、P が正方形の中心にあるとき最大と考える", c: "ground", why: "中心での積は 1 です。辺の中点では 1 を超えます。対称な点は候補の一つで、最大の根拠にはなりません。" },
    { t: R`相加・相乗平均の関係から $PA\cdot PB\cdot PC\cdot PD\le\left(\frac{PA+PB+PC+PD}4\right)^4$ とする`, c: "eq", why: "和が一定なら使えますが、4 つの長さの和は P とともに変わります。等号が成り立つ中心で最大とは言えません。" } ] },
  key: { q: R`P を表す複素数を $z=r(\cos\theta+i\sin\theta)$ とする。$|z^4-1|^2$ は？`, opts: [
    { t: R`$r^8-2r^4\cos4\theta+1$`, ok: 1, why: R`$z^4=r^4(\cos4\theta+i\sin4\theta)$ なので、$(r^4\cos4\theta-1)^2+(r^4\sin4\theta)^2$ を展開します。` },
    { t: R`$r^8+1$`, c: "alg", why: R`$|\alpha-1|^2=|\alpha|^2-(\alpha+\overline{\alpha})+1$ です。真ん中の項が抜けています。` },
    { t: R`$(r^4-1)^2$`, c: "trans", why: R`$|z^4-1|$ と $\bigl||z|^4-1\bigr|$ は別のものです。等しくなるのは $z^4$ が 0 以上の実数のときだけです。` },
    { t: R`$r^8-2r^4\cos\theta+1$`, c: "alg", why: R`4 乗すると、偏角も 4 倍になります（ド・モアブルの定理）。` } ] },
  calc: [
    { ren: 1, q: R`0 以上の実数 $x,y$ が $x+y=4$ をみたすとき、$(x^2+1)(y^2+1)$ の最小値は？`, ans: "16", hint: R`$xy$ を 1 つの文字でおき、とりうる値の範囲を調べます。$x^2+y^2$ も $xy$ で表せます。`,
      traps: [["25", R`$x=y=2$ のときの値です。式が対称でも、$x=y$ で最小になるとは限りません。`, "ground"], ["17", R`$x=0,\ y=4$ のときの値です。端のほかに、範囲の途中も調べます。`, "dom"]], after: R`$t=xy$ とおくと $0\le t\le4$ で、式は $t^2+(16-2t)+1=(t-1)^2+16$ です。$t=1$ となるのは $x=2\pm\sqrt3$ のときです。` },
    { q: "求める最大値は？", ans: "5/4", hint: R`中心での値は 1 です。周の上は、辺 AB の上の点を $z=x+yi$ とおき、$x+y=1$ を使って調べます。`,
      traps: [["1", R`中心での値です。辺の中点 $z=\frac{1+i}2$ でも計算してみましょう。`, "ground"], ["2", R`$|z^4-1|\le|z|^4+1\le2$ から出る値です。等号には $z^4=-1$ が必要で、その点は正方形の外にあります。`, "eq"], ["25/16", R`積の 2 乗の値です。平方根をとります。`, "alg"], ["3/4", R`$\left(\frac{1+i}2\right)^4=-\frac14$ です。符号を確かめましょう。`, "alg"]], after: R`$z^4=-\frac14$ なので $|z^4-1|=\frac54$ です。中心での値 1 より大きくなります。` } ],
  hole: { lines: [
    { t: R`A, B, C, D を表す複素数を $1,i,-1,-i$、P を表す複素数を $z$ とすると、$PA\cdot PB\cdot PC\cdot PD=|z^4-1|$ である。`, why: R`対角線の長さが 2 なので、中心から頂点までの距離は 1 です。正しく置けています。` },
    { t: R`P が辺 AB 上にあるとき、$z=x+yi$（$x+y=1$、$x\ge0$、$y\ge0$）、$k=xy$ とおくと、積の 2 乗は $16\{k^2(1-k)^2+k^2\}$ である。`, why: R`$PA\cdot PB=2xy=2k$、$PC^2\cdot PD^2=4\{(1-k)^2+1\}$ から出ます。` },
    { t: R`$0\le k\le\frac14$ で $k$ と $k(1-k)$ はともに 0 以上で増加するから、これも増加する。よって、辺 AB 上の最大値は、$k=\frac14$ すなわち中点での $\frac54$ である。$z$ を $iz$ に替えても $|z^4-1|$ は変わらないから、ほかの辺でも同じである。`, why: R`0 以上で増加するものを 2 乗して足しているので、増加します。90° の回転で値が変わらないことも確かです。` },
    { t: R`P が内部にあるときは、もっとも対称な中心での値が 1 で $\frac54$ より小さいから、内部で $\frac54$ を超えることはない。`, bad: 1 },
    { t: R`以上より、最大値は $\frac54$ である。`, why: "周と内部の両方が示されていれば、この結び方で正しいです。" } ],
    c: "ground", fix: R`中心の 1 点を調べただけで、内部のほかの点については何も言えていません。偏角 $\theta$ を固定して $s=r^4$ とおくと、$|z^4-1|^2=s^2-2s\cos4\theta+1$ は $s$ の下に凸な 2 次関数です。最大は区間の端、つまり中心か周の上で起こる、と書けば内部がすべて片づきます。` },
  model: [
    R`正方形の中心を原点とし、A, B, C, D を表す複素数がそれぞれ $1,\,i,\,-1,\,-i$ となるように複素数平面をとる。P を表す複素数を $z$ とすると、$PA\cdot PB\cdot PC\cdot PD=|(z-1)(z-i)(z+1)(z+i)|=|z^4-1|$。`,
    R`**(i) 周上に帰着させること** $z=r(\cos\theta+i\sin\theta)$ とし、$\theta$ を固定する。中心から偏角 $\theta$ の向きに進んで周に達するときの $r$ の値を $r_0$ とすると、$0\le r\le r_0$。$s=r^4$ とおくと $|z^4-1|^2=(s\cos4\theta-1)^2+(s\sin4\theta)^2=s^2-2s\cos4\theta+1$。これは $s$ の 2 次関数で、グラフは下に凸だから、$0\le s\le r_0^4$ における最大値は両端の値の大きい方である。$s=0$（中心）での値は 1 だから、P が正方形の周および内部を動くときの $|z^4-1|$ の最大値は、1 と「周上での最大値」の大きい方である。`,
    R`**(ii) 周上での最大** $(iz)^4=z^4$ より、$|z^4-1|$ は原点のまわりの $90^\circ$ の回転で変わらないから、P が辺 AB 上にあるときを調べればよい。$z=x+yi$（$x+y=1,\ x\ge0,\ y\ge0$）、$k=xy$ とおくと、$x^2+y^2=1-2k$ で、$k=x(1-x)=\frac14-\left(x-\frac12\right)^2$ より $0\le k\le\frac14$。`,
    R`$PA^2=(x-1)^2+y^2=2y^2,\quad PB^2=x^2+(y-1)^2=2x^2$ より $PA^2\cdot PB^2=4k^2$。`,
    R`$PC^2=(x+1)^2+y^2=2(1-k+x),\quad PD^2=x^2+(y+1)^2=2(1-k+y)$ より $PC^2\cdot PD^2=4\{(1-k)^2+(1-k)(x+y)+xy\}=4\{(1-k)^2+1\}$。`,
    R`よって $|z^4-1|^2=16\left[\{k(1-k)\}^2+k^2\right]$。$0\le k\le\frac14$ において $k$ と $k(1-k)$ はともに 0 以上で増加するから、これは $k=\frac14$ のとき最大となり、最大値は $16\left(\frac9{256}+\frac1{16}\right)=\frac{25}{16}$。したがって、周上での $|z^4-1|$ の最大値は $\frac54$ で、P が辺の中点のときにとる。`,
    R`$\frac54>1$ だから、(i) より、求める最大値は $\dfrac54$（P が正方形の各辺の中点のとき）。` ],
  note: R`辺の中点で $\frac54$ になることは、試せば見つかります。値だけの答案には、点の多くが入りません。採点では、次の 3 つを見ます。**内部の扱い**：中心でも周でもない点では最大にならない理由。**辺の上での最大**：$k=xy$ の範囲と、$k$ について増加する理由。**中心との比較**：中心での値 1 と比べていること。**ほかの道** 複素数を使わず、P の座標を $(x,y)$、$q=x^2+y^2+1$ とし、積の 2 乗を $(q^2-4x^2)(q^2-4y^2)$ と表して進めても満点です。増加することは、微分で示してもかまいません。` },

{ id: "c12", field: "複素数平面", title: "円の内部のうつり先", scope: "理系", min: 30, lv: 3, fig: "c12",
  st: R`複素数 $z$ が $|z|<1$ の範囲を動くとき、$w=\dfrac1{(1-z)^2}$ で表される点 $w$ が動く範囲を複素数平面上に図示せよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$u=\dfrac1{1-z}$ とおき、$u$ の動く範囲を求めてから $w=u^2$ を調べる`, ok: 1, why: R`$z$ を $u$ で表せば、$|z|<1$ が $u$ の条件に直ります。難しい変換を、やさしい変換 2 つに分けています。` },
    { t: R`$z=x+yi$ とおき、$w$ の実部と虚部を $x,y$ で表して $x,y$ を消去する`, c: "fix", why: R`間違いではありませんが、分母に $\{(1-x)^2+y^2\}^2$ が出て、消去が重くなります。途中の $u$ をはさむと軽くなります。` },
    { t: R`$0<|1-z|<2$ から $|w|>\frac14$ とし、これを答えとする`, c: "nec", why: R`$|w|>\frac14$ は必要条件です。たとえば $w=-1$ は $|w|>\frac14$ をみたしますが、$1-z=\pm i$ となり、$|z|=\sqrt2$ です。` },
    { t: R`円は円か直線にうつるので、境界 $|z|=1$ のうつり先を 3 点から決める`, c: "ground", why: R`その性質が使えるのは $\dfrac{az+b}{cz+d}$ の形の変換です。ここでは 2 乗が入るので、円や直線になるとは限りません。` } ] },
  key: { q: R`$u=\dfrac1{1-z}$ とする。$|z|<1$ に対応する $u$ の範囲は？`, opts: [
    { t: R`$u$ の実部が $\frac12$ より大きい`, ok: 1, why: R`$z=\dfrac{u-1}u$ なので $|u-1|<|u|$ です。0 より 1 に近い点の集まりになります。` },
    { t: R`$u$ の実部が $\frac12$ より小さい`, c: "alg", why: R`$z=0$ のとき $u=1$ です。この点が入っていないので、不等号の向きが逆です。` },
    { t: R`$|u|>\frac12$`, c: "nec", why: R`$|1-z|<2$ だけを使った必要条件です。$u=-1$ なら $z=2$ となり、$|z|<1$ をみたしません。` },
    { t: R`$|u-1|<1$`, c: "alg", why: R`$|z|=\dfrac{|u-1|}{|u|}$ です。分母の $|u|$ を 1 とみなしています。` } ] },
  calc: [
    { ren: 1, q: R`実部が 1 より大きい複素数 $z$ のうち、$z^2$ の虚部が 4 であるものをすべて考える。このとき、$z^2$ の実部がとる値の範囲は $X>m$ となる。$m$ の値は？`, ans: "-3", hint: R`$z=p+qi$ とおくと、$z^2$ の虚部は $2pq$、実部は $p^2-q^2$ です。$q$ を $p$ で表します。`,
      traps: [["1", R`$q^2$ を引いていません。$p$ が 1 に近づくとき、$q$ は 2 に近づきます。`, "alg"], ["-15", R`虚部は $pq$ ではなく $2pq$ です。`, "alg"], ["5", R`$i^2=-1$ なので、実部は $p^2-q^2$ です。`, "alg"]], after: R`$q=\dfrac2p$ なので、実部は $p^2-\dfrac4{p^2}$ です。$p>1$ で増加し、$p\to1$ で $-3$ に近づきます。` },
    { q: R`$w$ の動く範囲に入らない実数のうち、最大のものは？`, ans: "1/4", hint: R`$w$ が実数になるのは、$u=\dfrac1{1-z}$ がどんな数のときでしょうか。`,
      traps: [["1/2", R`$\frac12$ は $u$ についての境目です。$w=u^2$ に直します。`, "trans"], ["0", R`正の実数なら何でも $w$ になるわけではありません。$u$ の実部は $\frac12$ より大きい範囲に限られます。`, "dom"]], after: R`実軸の上では $w>\frac14$ です。` },
    { q: R`虚軸の上で、$w$ の動く範囲に入らない点は線分をつくる。その長さは？`, ans: "1", hint: R`$w=X+Yi$ とし、範囲を $X$ と $Y$ の不等式で表してから、$X=0$ を入れます。`,
      traps: [["1/2", R`$-\frac12\le Y\le\frac12$ です。負の側も数えます。`, "case"], ["1/4", R`$Y^2\le\frac14$ の右辺をそのまま答えていませんか。$|Y|\le\frac12$ なので、$-\frac12$ から $\frac12$ までの長さです。`, "alg"]], after: R`境界の放物線は、虚軸と $\pm\frac i2$ で交わります。` } ],
  hole: { lines: [
    { t: R`$u=\dfrac1{1-z}$ とおくと $u\ne0,\ z=\dfrac{u-1}u$ で、$|z|<1$ は $|u-1|<|u|$、すなわち「$u$ の実部が $\frac12$ より大きい」と同値である。`, why: R`点 $u$ が 0 より 1 に近いという条件です。このとき $u\ne0$ も自動的に成り立ちます。` },
    { t: R`$u=p+qi$（$p>\frac12$）、$w=X+Yi$ とおくと、$w=u^2$ より $X=p^2-q^2,\ Y=2pq$ である。`, why: "2 乗を展開して、実部と虚部を比べています。" },
    { t: R`$p>\frac12$ より $p^2>\frac14$、また $q^2=\dfrac{Y^2}{4p^2}\le Y^2$ だから、$X=p^2-q^2>\frac14-Y^2$ である。`, why: R`$4p^2>1$ を使っています。$Y=0$ のときも $q^2=0$ なので成り立ちます。` },
    { t: R`よって、$w$ の動く範囲は、不等式 $X>\frac14-Y^2$ の表す領域全体である。`, bad: 1 },
    { t: R`放物線 $X=\frac14-Y^2$ の上の点は、この範囲に含まれない。`, why: "3 行目で等号のつかない不等式を示しているので、正しいです。" } ],
    c: "nec", fix: R`3 行目までで示したのは「$w$ はこの領域の中にある」ことだけです。領域のどの点にも $w$ がなれることを示す必要があります。$Y$ を固定すると $X=p^2-\dfrac{Y^2}{4p^2}$ は $p>\frac12$ で連続で増加し、$p\to\frac12$ で $\frac14-Y^2$ に近づき、$p\to\infty$ で限りなく大きくなります。だから $\frac14-Y^2$ より大きい値をすべてとる、と書けば完成します。` },
  model: [
    R`$|z|<1$ より $z\ne1$ だから、$u=\dfrac1{1-z}$ とおける。このとき $u\ne0$ で、$z=1-\dfrac1u=\dfrac{u-1}u$。逆に、0 でない $u$ に対して $z$ はこの式でただ 1 つ定まる。`,
    R`よって $u\ne0$ のもとで $|z|<1\iff|u-1|<|u|$。これは、点 $u$ が点 0 より点 1 に近いこと、すなわち $u$ の実部が $\frac12$ より大きいことと同値である（このとき $u\ne0$ は成り立つ）。したがって、$u$ は実部が $\frac12$ より大きい範囲の全体を動く。`,
    R`$w=u^2$ であり、$u=p+qi,\ w=X+Yi$（$p,q,X,Y$ は実数）とおくと $X=p^2-q^2,\ Y=2pq$。点 $X+Yi$ が求める範囲に入るための条件は、これらをみたす実数 $p,q$ で $p>\frac12$ となるものが存在することである。`,
    R`$p>\frac12$ のとき $Y=2pq$ は $q=\dfrac Y{2p}$ と同値だから、この条件は「$X=p^2-\dfrac{Y^2}{4p^2}$ をみたす $p>\frac12$ が存在する」と言いかえられる。`,
    R`$Y$ を固定し $g(p)=p^2-\dfrac{Y^2}{4p^2}$ とおく。$p>\frac12$ において $g(p)$ は連続で、$p^2$ は増加し、$\dfrac{Y^2}{4p^2}$ は増加しないから、$g(p)$ は増加する。また $\displaystyle\lim_{p\to\frac12+0}g(p)=\frac14-Y^2,\ \lim_{p\to\infty}g(p)=\infty$。よって、$p>\frac12$ で $g(p)$ がとる値の範囲は $g(p)>\frac14-Y^2$ である。`,
    R`したがって、求める範囲は $X>\dfrac14-Y^2$ をみたす点 $X+Yi$ の全体である。図示すると、点 $\frac14$ を頂点とし、虚軸と $\pm\frac i2$ で交わる放物線 $X=\frac14-Y^2$ の右側の部分になる。境界は含まない。` ],
  note: R`採点では、次の 3 つを見ます。**$u$ の範囲**：$|z|<1$ と「$u$ の実部が $\frac12$ より大きい」が同値であること。**逆の確認**：範囲の中のどの点にも、$w$ が実際になれること。**図**：頂点 $\frac14$、虚軸との交点 $\pm\frac i2$、境界を含まないことがかいてあること。**答えの別の形** 「$|w|$ と $w$ の実部の和が $\frac12$ より大きい」と書いても、「原点を焦点、直線 $X=\frac12$ を準線とする放物線の右側」と書いても正解です。**ほかの道** $c>\frac12$ とし、直線 $p=c$ のうつり先の放物線 $X=c^2-\dfrac{Y^2}{4c^2}$ を求め、$c$ を動かして通る範囲を調べても満点です。` },

{ id: "c14", field: "複素数平面", title: "4 つの解がすべて単位円にのる条件", scope: "理系", min: 25, lv: 2, fig: "c14",
  st: R`$a,b$ を実数とする。$z$ についての方程式 $z^4+az^3+bz^2+az+1=0$ のすべての解の絶対値が 1 となるような点 $(a,b)$ の範囲を、$ab$ 平面上に図示せよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`両辺を $z^2$ で割り、$t=z+\dfrac1z$ の 2 次方程式に直す`, ok: 1, why: R`係数が左右対称なので、$t$ の 2 次方程式になります。しかも $|z|=1$ のとき $t=z+\overline z$ は実数で、条件が $t$ の範囲に直ります。` },
    { t: R`解の 1 つを $\cos\theta+i\sin\theta$ とおいて代入し、実部と虚部を比べる`, c: "fix", why: R`間違いではありません。整理すると $2\cos2\theta+2a\cos\theta+b=0$ となり、$\cos\theta$ の 2 次方程式に戻ります。$t$ とおく方が早く、「すべての解」の条件も扱いやすくなります。` },
    { t: "解と係数の関係から 4 つの解の積は 1 なので、絶対値はいつも 1 とする", c: "nec", why: R`積が 1 なのは必要条件です。$2,\ \frac12,\ 1,\ 1$ のような組も積は 1 です。` },
    { t: R`解と係数の関係と三角不等式から $|a|\le4,\ |b|\le6$ とし、これを答えとする`, c: "eq", why: R`範囲の点がすべて実現するとは限りません。$(a,b)=(0,6)$ は 2 つの不等式をみたしますが、$z^4+6z^2+1=0$ の解の絶対値は $\sqrt2\pm1$ です。` } ] },
  key: { q: R`$t=z+\dfrac1z$ とおくと $t^2+at+b-2=0$ になる。この 2 次方程式の解がみたすべき条件は？（重解は 2 つと数える）`, opts: [
    { t: R`2 つの解がともに $-2\le t\le2$ の実数`, ok: 1, why: R`$z^2-tz+1=0$ の 2 解の絶対値がともに 1 になるのは、$t$ が実数で $-2\le t\le2$ のときです。` },
    { t: "2 つの解がともに実数", c: "dom", why: R`$t=3$ なら $z=\dfrac{3\pm\sqrt5}2$ で、絶対値は 1 ではありません。` },
    { t: R`少なくとも 1 つの解が $-2\le t\le2$ の実数`, c: "trans", why: R`$z$ の「すべての解」についての条件です。$t$ の 2 つの解の両方に条件がつきます。` },
    { t: "2 つの解の絶対値がともに 2 以下", c: "dom", why: R`虚数の $t$ が入ってしまいます。$t=i$ なら $z=\dfrac{1\pm\sqrt5}2i$ で、絶対値は 1 ではありません。` } ] },
  calc: [
    { q: R`$a=2,\ b=-1$ の場合を考える。方程式 $z^4+2z^3-z^2+2z+1=0$ の 4 つの解のうち、絶対値が 1 のものは何個か。`, ans: "2", hint: R`$t=z+\dfrac1z$ の 2 次方程式に直して $t$ を求め、その値ごとに $z$ を調べます。`,
      traps: [["4", R`4 つの解の積は 1 ですが、それぞれの絶対値が 1 とは限りません。`, "nec"], ["1", R`$t$ の値を数えていませんか。1 つの $t$ に、$z$ は 2 つ対応します。`, "trans"]], after: R`$t^2+2t-3=0$ から $t=1,-3$ です。$t=1$ なら $z=\dfrac{1\pm\sqrt3i}2$ で絶対値は 1、$t=-3$ なら $z=\dfrac{-3\pm\sqrt5}2$ で絶対値は 1 ではありません。` },
    { q: R`$a=2$ のとき、$b$ の最小値は？`, ans: "2", hint: R`$f(t)=t^2+2t+b-2$ として、$f(2)\ge0$ と $f(-2)\ge0$ の両方を見ます。`,
      traps: [["-6", R`$f(2)\ge0$ だけを使っています。$f(-2)\ge0$ も必要です。`, "case"], ["0", R`$t^2=z^2+2+\dfrac1{z^2}$ なので、定数項は $b-2$ です。`, "alg"]], after: R`$f(-2)=b-2\ge0$ から決まります。$b=2$ のとき $t=0,-2$ です。` },
    { q: R`$a=2$ のとき、$b$ の最大値は？`, ans: "3", hint: R`$t$ が実数であるための条件を使います。`,
      traps: [["1", R`定数項は $b$ ではなく $b-2$ です。`, "alg"], ["6", R`三角不等式から出る $|b|\le6$ の端です。$a=2$ では実現しません。`, "eq"]], after: R`判別式から $b\le\dfrac{a^2}4+2$ です。$b=3$ のとき $t=-1$ が重解になります。` } ],
  hole: { lines: [
    { t: R`$z=0$ は解でないから、両辺を $z^2$ で割って $t=z+\dfrac1z$ とおくと、$t^2+at+b-2=0$ ……① となる。`, why: R`$z^2+\dfrac1{z^2}=t^2-2$ を使っています。0 で割っていないことも確かめています。` },
    { t: R`$|z|=1$ ならば、$t=z+\overline z$ は $-2\le t\le2$ の実数である。逆に $t$ がこの範囲の実数ならば、$z^2-tz+1=0$ の 2 解の絶対値は 1 である。`, why: R`判別式 $t^2-4$ が 0 以下なので、2 解は共役な複素数（または重解）で、積が 1 です。` },
    { t: R`よって、①の 2 つの解がともに $-2\le t\le2$ の実数となる条件を求めればよい。`, why: "「すべての解」を、①の両方の解の条件に直せています。" },
    { t: R`その条件は、$f(t)=t^2+at+b-2$ について $a^2-4(b-2)\ge0,\ f(2)\ge0,\ f(-2)\ge0$ が成り立つことである。`, bad: 1 },
    { t: R`放物線 $b=\dfrac{a^2}4+2$ は、点 $(4,6)$ で直線 $b=2a-2$ に、点 $(-4,6)$ で直線 $b=-2a-2$ に接する。`, why: R`$\dfrac{a^2}4+2-(2a-2)=\dfrac{(a-4)^2}4$ から確かめられます。` } ],
    c: "trans", fix: R`軸 $t=-\dfrac a2$ の条件 $-2\le-\dfrac a2\le2$ が抜けています。たとえば $(a,b)=(-6,11)$ は 3 つの不等式をすべてみたしますが、$f(t)=(t-3)^2$ となり、$t=3$ は範囲の外です。$-4\le a\le4$ を加えます。` },
  model: [
    R`$z=0$ は解でないから、方程式の両辺を $z^2$ で割って $z^2+\dfrac1{z^2}+a\left(z+\dfrac1z\right)+b=0$。$t=z+\dfrac1z$ とおくと $z^2+\dfrac1{z^2}=t^2-2$ だから、$t^2+at+b-2=0$ ……①。`,
    R`①の 2 つの解（重解の場合は同じもの 2 つ）を $t_1,t_2$ とすると、もとの方程式の解の全体は、$z^2-t_1z+1=0$ と $z^2-t_2z+1=0$ の解の全体である。`,
    R`ここで「$z^2-tz+1=0$ の 2 解の絶対値がともに 1」$\iff$「$t$ は実数で $-2\le t\le2$」を示す。解 $z$ が $|z|=1$ をみたすとき、$\dfrac1z=\overline z$ より $t=z+\overline z$ で、これは $z$ の実部の 2 倍だから実数で、$-2\le t\le2$。逆に、$t$ が実数で $-2\le t\le2$ のとき、判別式 $t^2-4\le0$ より 2 解は $\alpha,\overline\alpha$ と表せて（重解の場合を含む）、解と係数の関係より $|\alpha|^2=\alpha\overline\alpha=1$。よって示された。`,
    R`したがって、求める条件は、①の 2 つの解がともに $-2\le t\le2$ をみたす実数であることである。$f(t)=t^2+at+b-2$ とおくと、これは次の 4 つがすべて成り立つことと同値である。判別式 $a^2-4(b-2)\ge0$、軸 $-2\le-\dfrac a2\le2$、$f(2)=2a+b+2\ge0$、$f(-2)=-2a+b+2\ge0$。`,
    R`整理して $-4\le a\le4,\quad b\le\dfrac{a^2}4+2,\quad b\ge-2a-2,\quad b\ge2a-2$。`,
    R`$\dfrac{a^2}4+2-(2a-2)=\dfrac{(a-4)^2}4,\ \dfrac{a^2}4+2-(-2a-2)=\dfrac{(a+4)^2}4$ だから、放物線 $b=\dfrac{a^2}4+2$ は点 $(4,6)$ で直線 $b=2a-2$ に、点 $(-4,6)$ で直線 $b=-2a-2$ に接する。`,
    R`よって、求める範囲は、放物線 $b=\dfrac{a^2}4+2$（$-4\le a\le4$）と、2 点 $(-4,6),(0,-2)$ を結ぶ線分、2 点 $(0,-2),(4,6)$ を結ぶ線分で囲まれた部分である。境界はすべて含む。` ],
  note: R`採点では、次の 3 つを見ます。**$t$ の条件**：$|z|=1$ と「$t$ は実数で $-2\le t\le2$」が同値であることを、両向きに示していること。**軸の範囲**：$-4\le a\le4$ がないと、余分な部分が残ります。**図**：3 点 $(\pm4,6),(0,-2)$、放物線と直線が接すること、境界を含むことがかいてあること。**答えの別の形** 「$|a|\le4$ かつ $2|a|-2\le b\le\dfrac{a^2}4+2$」でも正解です。**ほかの道** $|a|\le4$ は、4 つの解の和の絶対値が 4 以下であることから出してもかまいません。とがった 3 点は $(z+1)^4$、$(z-1)^4$、$(z^2-1)^2$ の係数に当たり、図の検算に使えます。` },

{ id: "c15", field: "複素数平面", title: "z と 1/z の距離", scope: "理系", min: 25, lv: 2, fig: "c15",
  st: R`0 でない複素数 $z$ が $\left|z-\dfrac1z\right|\le2$ をみたすとき、点 $z$ の存在する範囲を複素数平面上に図示し、その面積を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`両辺に $|z|$ をかけて 2 乗し、$|z^2-1|^2\le4|z|^2$ を $z\overline z$ と $z+\overline z$ で整理する`, ok: 1, why: R`分母が消え、$|\alpha|^2=\alpha\overline\alpha$ が使える形になります。平方の差が現れて、因数分解までたどり着けます。` },
    { t: R`三角不等式 $\left|z-\frac1z\right|\le|z|+\frac1{|z|}$ を使い、$|z|+\frac1{|z|}\le2$ を解く`, c: "nec", why: R`$|z|+\frac1{|z|}\le2$ は十分条件です。解くと $|z|=1$ だけになりますが、$z=2$ でも $\left|2-\frac12\right|=\frac32\le2$ です。` },
    { t: R`$w=z-\dfrac1z$ とおいて $z$ を $w$ で表し、$|w|\le2$ の範囲で $w$ を動かす`, c: "fix", why: R`$z^2-wz-1=0$ を解くと、$w^2+4$ の平方根が出ます。$w$ が複素数なので、ここから $z$ の動く範囲を読み取るのは難しくなります。` },
    { t: R`実軸の上で解くと $\sqrt2-1\le|z|\le\sqrt2+1$ なので、この円環を答えとする`, c: "ground", why: R`偏角が変わると条件も変わります。虚軸の上で条件をみたすのは $z=\pm i$ だけです。` } ] },
  key: { q: R`$|z^2-1|^2\le4|z|^2$ を整理した式は？`, opts: [
    { t: R`$(|z|^2-1)^2\le(z+\overline z)^2$`, ok: 1, why: R`左辺は $|z|^4-(z^2+\overline z^2)+1$ で、$z^2+\overline z^2=(z+\overline z)^2-2|z|^2$ です。` },
    { t: R`$(|z|^2-1)^2\le4|z|^2$`, c: "alg", why: R`$|z^2-1|$ を $|z|^2-1$ と取り違えています。$z=i$ なら $|z^2-1|=2$、$|z|^2-1=0$ です。` },
    { t: R`$|z|^4-4|z|^2+1\le(z+\overline z)^2$`, c: "alg", why: R`$z^2+\overline z^2$ は $(z+\overline z)^2$ と等しくありません。$2z\overline z=2|z|^2$ を引きます。` },
    { t: R`$(|z|^2+1)^2\le(z+\overline z)^2$`, c: "alg", why: R`左辺は正しく変形できていますが、右辺の $4|z|^2$ が消えています。` } ] },
  calc: [
    { ren: 1, q: R`半径 2 の円を、中心からの距離が 1 の直線で 2 つに切る。小さいほうの部分の面積は？`, ans: "4pi/3-sqrt(3)", hint: R`中心と、直線が円と交わる 2 点を結びます。扇形から三角形を引きます。`,
      traps: [["4pi/3", R`扇形の面積です。三角形を引き忘れています。`, "alg"], ["2pi/3-sqrt(3)/2", R`中心から直線に下ろした垂線で分けた、片側だけの面積です。`, "case"], ["8pi/3+sqrt(3)", R`大きいほうの部分の面積です。`, "trans"]], after: R`扇形の中心角は $120^\circ$ です。面積 $\dfrac{4\pi}3$ の扇形から、面積 $\sqrt3$ の三角形を引きます。` },
    { q: "求める面積は？", ans: "2pi+4", hint: R`$z=x+yi$ とおき、平方の差を因数分解して図をかきます。かいた範囲の点を 1 つ選び、もとの不等式で確かめます。`,
      traps: [["3pi+2", R`2 つの円板を合わせた面積です。両方に入る部分では条件が成り立ちません。`, "trans"], ["4pi", R`共通部分を引いていません。`, "case"], ["pi-2", R`共通部分の面積です。$z=\frac14$ は共通部分にありますが、$\left|\frac14-4\right|>2$ です。`, "trans"], ["4sqrt(2)pi", R`円環 $\sqrt2-1\le|z|\le\sqrt2+1$ の面積です。実軸以外の偏角も調べましょう。`, "ground"]], after: R`$2\{2\pi-(\pi-2)\}=2\pi+4$ です。` } ],
  hole: { lines: [
    { t: R`両辺に $|z|\ (>0)$ をかけると $|z^2-1|\le2|z|$。両辺は 0 以上だから、$|z^2-1|^2\le4|z|^2$ と同値である。`, why: "正の数をかけ、0 以上どうしを 2 乗しているので、同値のまま進んでいます。" },
    { t: R`$|z^2-1|^2=|z|^4-(z^2+\overline z^2)+1=|z|^4+2|z|^2+1-(z+\overline z)^2$ だから、$(|z|^2-1)^2\le(z+\overline z)^2$ となる。`, why: R`$4|z|^2$ を移項すると、左辺が $(|z|^2-1)^2$ にまとまります。` },
    { t: R`$z=x+yi$ とおくと $(x^2+y^2-1)^2-(2x)^2\le0$、すなわち $\{(x-1)^2+y^2-2\}\{(x+1)^2+y^2-2\}\le0$ である。`, why: "平方の差の因数分解と平方完成です。正しいです。" },
    { t: R`よって、求める範囲は、2 つの円板 $|z-1|\le\sqrt2$ と $|z+1|\le\sqrt2$ の少なくとも一方に入る点の全体である。`, bad: 1 },
    { t: R`2 つの円 $|z-1|=\sqrt2$ と $|z+1|=\sqrt2$ は点 $\pm i$ で交わり、その内部の共通部分の面積は $\pi-2$ である。`, why: R`弓形 $\frac\pi2-1$ が 2 つ分です。` } ],
    c: "trans", fix: R`2 つの式の積が 0 以下になるのは、一方が 0 以上で他方が 0 以下のときです。両方の円の内部にある点では、どちらの式も負で、積は正になります。たとえば $z=\frac14$ は両方の円の内部にありますが、$\left|z-\frac1z\right|=\frac{15}4>2$ です。共通部分の内側を除きます。` },
  model: [
    R`$z\ne0$ より $|z|>0$ だから、条件は $|z^2-1|\le2|z|$、両辺が 0 以上なので $|z^2-1|^2\le4|z|^2$ ……① と同値である。`,
    R`$|z^2-1|^2=(z^2-1)(\overline z^2-1)=|z|^4-(z^2+\overline z^2)+1=|z|^4+2|z|^2+1-(z+\overline z)^2$ だから、①$\iff|z|^4-2|z|^2+1\le(z+\overline z)^2\iff(|z|^2-1)^2\le(z+\overline z)^2$。`,
    R`$z=x+yi$（$x,y$ は実数）とおくと $(x^2+y^2-1)^2-(2x)^2\le0$。左辺を因数分解して $(x^2+y^2-1-2x)(x^2+y^2-1+2x)\le0$、すなわち $\{(x-1)^2+y^2-2\}\{(x+1)^2+y^2-2\}\le0$ ……②。`,
    R`②は、2 つの因数の一方が 0 以上で、他方が 0 以下であることと同値である。点 1 を中心とする半径 $\sqrt2$ の円を $C_1$、点 $-1$ を中心とする半径 $\sqrt2$ の円を $C_2$ とすると、求める範囲は、「$C_1$ の周または内部にあり、$C_2$ の周または外部にある」点と、「$C_2$ の周または内部にあり、$C_1$ の周または外部にある」点の全体である。境界の 2 つの円周はすべて含む。$z=0$ は②をみたさないから、この範囲に含まれない。`,
    R`**図示** $C_1,C_2$ は点 $i,\,-i$ で交わる。実軸との交点は、$C_1$ が $1\pm\sqrt2$、$C_2$ が $-1\pm\sqrt2$ である。範囲は、2 つの円の内部を合わせたものから共通部分の内側を除いた、左右 2 つの三日月形である。`,
    R`**面積** 点 1 と点 $\pm i$ を結ぶ 2 つの線分は、傾きが $\mp1$ だから直交する。よって、$C_1$ の内部のうち虚軸の左側にある弓形の面積は $\frac14\cdot\pi(\sqrt2)^2-\frac12(\sqrt2)^2=\frac\pi2-1$。共通部分は虚軸について対称だから、その面積は $2\left(\frac\pi2-1\right)=\pi-2$。`,
    R`したがって、求める面積は $2\{2\pi-(\pi-2)\}=2\pi+4$。` ],
  note: R`採点では、次の 3 つを見ます。**同値な変形**：$|z|$ をかけることと 2 乗することで、条件が変わらない理由。**範囲の選び方**：積が 0 以下であることから、2 つの円の一方だけの内部だと読み取っていること。**図と境界**：交点 $\pm i$ と、境界を含むことがかいてあること。**答えの別の形** 範囲は「$|x^2+y^2-1|\le2|x|$」と書き、面積は $2(\pi+2)$ と書いても正解です。**ほかの道** $z=r(\cos\theta+i\sin\theta)$ とおき、$\left|r-\dfrac1r\right|\le2|\cos\theta|$ から $x,y$ の式に直しても、面積を積分で求めても満点です。` }
  );
}
