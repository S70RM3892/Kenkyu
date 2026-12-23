/* 積分法の追加問題 i11〜i15 と、その図 */
{
const { make, seg, poly, path, dot, txt, f, plot, curve, clip } = FIGS.kit;
const frame = (x, B, c) => { x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B); };
/* 幅が広ければ左右、狭ければ上下に並べる */
const panels = (w, h, top) => w > 440
  ? [[30, 34, w / 2 - 44, h - 62], [w / 2 + 34, 34, w / 2 - 48, h - 62]]
  : [[30, 34, w - 44, top], [30, top + 92, w - 44, h - top - 120]];

/* i11: 直交する 2 直線と放物線 */
FIGS.i11 = host => { const A = m => (m * m + 2) ** 1.5 / 6, T = d => Math.tan(d * Math.PI / 180), F1 = d => A(T(d)), F2 = d => A(1 / T(d)), F = d => F1(d) + F2(d);
  return make(host, { id: "i11", label: "点Aを通り直交する2直線と放物線、2つの面積とその和のグラフ", h: w => w > 440 ? Math.min(360, w / 2 + 18) : w + 230, state: { d: 28 },
    controls: [{ id: "d", label: "青い直線の角度", min: 18, max: 72, step: 1, fmt: v => v + "°" }],
    draw(x, w, h, st, c) { const [G, K] = panels(w, h, w - 44), m = T(st.d), top = -.35 + 4.6 / G[2] * G[3], P = plot(G, [-2.3, 2.3], [-.35, top]);
      const reg = (k, fill) => { const r = Math.sqrt(k * k + 2), a = (k - r) / 2, p = []; for (let i = 0; i <= 80; i++) { const X = a + r * i / 80; p.push(P(X, X * X)); } poly(x, p, fill); };
      clip(x, G, () => { seg(x, P(-3, 0), P(3, 0), c.line, 1); seg(x, P(0, -1), P(0, top), c.line, 1); reg(m, c.fill); reg(-1 / m, c.redfill);
        path(x, curve(P, X => X * X, -2.4, 2.4, [-1, 99]), c.ink, 2); [[m, c.noki], [-1 / m, c.red]].forEach(([k, col]) => seg(x, P(-3, .5 - 3 * k), P(3, .5 + 3 * k), col, 2)); });
      const a0 = P(0, .5); dot(x, a0, 5, c.ink, c.paper); txt(x, "A", [a0[0], a0[1] + 17], c.ink, { a: "center", b: 1, halo: c.paper }); frame(x, G, c); txt(x, "y = x^2 と、A を通る 2 直線", [G[0], 16], c.sub);
      const Q = plot(K, [18, 72], [0, 5]); [1, 2, 3, 4].forEach(v => { seg(x, Q(18, v), Q(72, v), c.line, 1); txt(x, String(v), [K[0] - 7, Q(18, v)[1]], c.sub, { a: "right", s: 12 }); });
      clip(x, K, () => { path(x, curve(Q, F1, 18, 72, [0, 99]), c.noki, 1.6); path(x, curve(Q, F2, 18, 72, [0, 99]), c.red, 1.6); path(x, curve(Q, F, 18, 72, [0, 99]), c.ink, 2.6);
        seg(x, Q(st.d, 0), Q(st.d, 5), c.sub, 1, [4, 4]); [[F1, c.noki], [F2, c.red], [F, c.ink]].forEach(([g, col]) => { if (g(st.d) <= 5) dot(x, Q(st.d, g(st.d)), 5, col, c.paper); }); });
      frame(x, K, c); txt(x, "面積（黒は 2 つの和）", [K[0], K[1] - 18], c.sub); [30, 45, 60].forEach(d => txt(x, d + "°", [Q(d, 0)[0], K[1] + K[3] + 14], c.sub, { a: "center", s: 12 })); },
    read(st) { return `青の面積 ${f(F1(st.d))}　赤の面積 ${f(F2(st.d))}　和 ${f(F(st.d))}`; } }); };
FIG_TASKS.i11 = ["青の面積がいちばん小さい角度と、和が最小の角度を比べる", "青い直線を水平に近づけると、赤の面積はどうなるか"];

/* i12: 面積 1 の 2 次関数と重心の位置 */
FIGS.i12 = host => { const K = r => 1 / (1 / 3 - r + r * r), J = r => K(r) * (1 / 4 - 2 * r / 3 + r * r / 2), val = st => (1 - st.h) * J(st.r) + st.h / 2;
  return make(host, { id: "i12", label: "面積1の2次関数のグラフと、xf(x)の積分の値", h: w => w > 440 ? 330 : 520, state: { r: 0, h: .4 },
    controls: [{ id: "r", label: "頂点の x 座標 r", min: -1, max: 2, step: .01, fmt: v => v.toFixed(2).replace("-", "−") }, { id: "h", label: "底上げ", min: 0, max: 1, step: .05, fmt: v => v.toFixed(2) }],
    draw(x, w, h, st, c) { const [G, L] = panels(w, h, 210), P = plot(G, [0, 1], [0, 4.2]), g = X => (1 - st.h) * K(st.r) * (X - st.r) ** 2 + st.h, j = val(st), p = curve(P, g, 0, 1, [-1, 99]);
      [1, 2, 3, 4].forEach(v => { seg(x, P(0, v), P(1, v), c.line, 1); txt(x, String(v), [G[0] - 7, P(0, v)[1]], c.sub, { a: "right", s: 12 }); });
      poly(x, [...p, P(1, 0), P(0, 0)], c.fill); path(x, p, c.noki, 2.4); frame(x, G, c);
      const q = P(j, 0); seg(x, q, P(j, 4.2), c.red, 1.8, [5, 4]); poly(x, [[q[0], q[1] + 1], [q[0] - 7, q[1] + 13], [q[0] + 7, q[1] + 13]], c.red);
      txt(x, "y = f(x)（面積はいつも 1）", [G[0], 16], c.sub); [0, 1].forEach(v => txt(x, String(v), [P(v, 0)[0], G[1] + G[3] + 15], c.sub, { a: "center", s: 12 }));
      if (st.r >= 0 && st.r <= 1) dot(x, P(st.r, st.h), 4.5, c.paper, c.noki);
      const Q = plot(L, [-1, 2], [0, 1]); [0, .5, 1].forEach(v => { seg(x, Q(-1, v), Q(2, v), c.line, 1); txt(x, String(v), [L[0] - 6, Q(-1, v)[1]], c.sub, { a: "right", s: 12 }); }); [0, 1].forEach(v => seg(x, Q(v, 0), Q(v, 1), c.line, 1));
      path(x, curve(Q, J, -1, 2, [0, 1]), c.noki, 2.2); seg(x, Q(st.r, .5), Q(st.r, J(st.r)), c.sub, 1, [3, 3]); frame(x, L, c); dot(x, Q(st.r, j), 6, c.red, c.paper); txt(x, "J の値（曲線は底上げ 0）", [L[0], L[1] - 18], c.sub);
      [-1, 0, 1, 2].forEach(v => txt(x, String(v).replace("-", "−"), [Q(v, 0)[0], L[1] + L[3] + 14], c.sub, { a: "center", s: 12 })); txt(x, "r", [Q(.5, 0)[0], L[1] + L[3] + 14], c.sub, { a: "center" }); },
    read(st) { return `J = ∫ x f(x) dx = ${f(val(st), 4)}（赤い点線の位置）`; } }); };
FIG_TASKS.i12 = ["底上げを 0 にして r を動かし、赤い点線がいちばん右に来る形を探す", "そこで底上げを 0 から 1 まで増やすと、赤い点線はどこまで動くか"];

/* i13: 接線上の長さ 1 の線分が通る部分。g は根元を 1 点に集める割合 */
FIGS.i13 = host => { const pq = (t, g) => { const n = Math.hypot(1, t), a = [t * (1 - g), t * t / 2 * (1 - g)]; return [a, [a[0] + 1 / n, a[1] + t / n]]; };
  const area = (T, g) => { const N = 400, p = [], q = []; for (let i = 0; i <= N; i++) { const [a, b] = pq(T * i / N, g); p.push(a); q.push(b); } const v = [...p, ...q.reverse()]; return Math.abs(v.reduce((s, a, i) => { const b = v[(i + 1) % v.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2; };
  return make(host, { id: "i13", label: "放物線の接線上の長さ1の線分PQが通る部分", h: w => Math.min(460, (w - 40) * .74 + 40), state: { t: .6, g: 0 },
    controls: [{ id: "t", label: "P の x 座標", min: 0, max: 1, step: .01, fmt: v => v.toFixed(2) }, { id: "g", label: "根元を O に集める", min: 0, max: 1, step: .01, fmt: v => v.toFixed(2) }],
    draw(x, w, h, st, c) { const u = Math.min((w - 40) / 1.95, (h - 40) / 1.42), ox = (w - u * 1.95) / 2 + u * .08, oy = h - 26, P = ([X, Y]) => [ox + u * X, oy - u * Y], g = st.g, N = 120, a = [], b = [];
      seg(x, P([-.08, 0]), P([1.87, 0]), c.line, 1.2); seg(x, P([0, -.04]), P([0, 1.36]), c.line, 1.2); txt(x, "1", [P([1, 0])[0], oy + 14], c.sub, { a: "center", s: 12 }); txt(x, "1", [ox - 9, P([0, 1])[1]], c.sub, { a: "center", s: 12 }); txt(x, "O", [ox - 9, oy + 13], c.sub, { a: "center" });
      if (g === 0) seg(x, P([1, 0]), P([1, 1.36]), c.line, 1.2, [4, 4]);
      for (let i = 0; i <= N; i++) { const s = pq(st.t * i / N, g); a.push(P(s[0])); b.push(P(s[1])); }
      if (st.t > 0) poly(x, [...a, ...b.slice().reverse()], c.fill);
      for (let t = 0; t <= st.t + 1e-9; t += .1) { const s = pq(t, g); seg(x, P(s[0]), P(s[1]), c.noki, 1); }
      const C = [], D = []; for (let i = 0; i <= 130; i++) C.push(P([i / 100 * (1 - g), (i / 100) ** 2 / 2 * (1 - g)])); path(x, C, c.ink, 2); for (let i = 0; i <= N; i++) D.push(P(pq(i / N, g)[1])); path(x, D, c.sub, 1.2, [3, 4]);
      const [p, q] = pq(st.t, g).map(P); seg(x, p, q, c.red, 3.5); dot(x, p, 5.5, c.red, c.paper); dot(x, q, 5.5, c.paper, c.red); if (g < .9) txt(x, "P", [p[0] - 9, p[1] - 14], c.ink, { b: 1, a: "center", halo: c.paper }); txt(x, "Q", [q[0] + 15, q[1] - 5], c.ink, { b: 1, a: "center", halo: c.paper }); },
    read(st) { return `線分が通った部分の面積 ≈ ${f(area(st.t, st.g), 4)}`; } }); };
FIG_TASKS.i13 = ["P を 1 まで動かし、x = 1（縦の点線）の右で上の境界が何になるか見る", "P を止めて「根元を O に集める」を動かす。面積の値は変わるか"];

/* i14: 三角形を貫く回転軸。軸の片側に折り重ねて、回す部分を示す */
FIGS.i14 = host => { const V = a => a < 0 ? 1 / 3 - a : a <= .5 ? a ** 3 + a * a - a + 1 / 3 : a <= 1 ? a * a - a ** 3 / 3 : a - 1 / 3;
  return make(host, { id: "i14", label: "三角形と回転軸y=a、軸の片側に折り重ねた図、体積のグラフ", h: w => w > 440 ? Math.min(380, w * .5 + 50) : w * .9 + 260, state: { a: .4 },
    controls: [{ id: "a", label: "軸の高さ a", min: -.2, max: 1.2, step: .01, fmt: v => v.toFixed(2).replace("-", "−") }],
    draw(x, w, h, st, c) { const [G, L] = panels(w, h, w * .9), a = st.a, u = Math.min(G[2] / 1.36, G[3] / 1.58), ox = G[0] + (G[2] - u) / 2, oy = G[1] + G[3] - u * .3, P = (X, Y) => [ox + u * X, oy - u * Y], d = a < .5 ? 1 : -1;
      const far = s => Math.max(Math.abs(s - a), Math.abs(a)), near = s => a >= 0 && a <= s ? 0 : Math.min(Math.abs(s - a), Math.abs(a)), up = [], lo = []; for (let i = 0; i <= 200; i++) { const s = i / 200; up.push(P(s, a + d * far(s))); lo.push(P(s, a + d * near(s))); }
      poly(x, [P(0, 0), P(1, 0), P(1, 1)], c.fill, c.noki, 2.2); poly(x, [...up, ...lo.reverse()], c.redfill); path(x, up, c.red, 1.8);
      if (a > 0 && a < .5) { path(x, [P(0, 2 * a), P(1, 2 * a)], c.noki, 1.5, [5, 4]); seg(x, P(2 * a, a), P(2 * a, 2 * a), c.sub, 1.2, [3, 3]); } else if (a >= .5 && a < 1) path(x, [P(a, a), P(1, 2 * a - 1)], c.noki, 1.5, [5, 4]);
      seg(x, P(-.14, a), P(1.14, a), c.red, 2.4); txt(x, "回転軸と、回す部分（赤）", [G[0], 16], c.sub); const q = P(-.14, a); txt(x, "y = a", [q[0], q[1] + (a < 0 ? 13 : -12)], c.red, { s: 13, halo: c.paper });
      const A = P(1, 0), B = P(1, 1), O = P(0, 0); txt(x, "O", [O[0] - 10, O[1] + (a < 0 ? -10 : 12)], c.ink, { a: "center", b: 1, halo: c.paper }); txt(x, "A", [A[0] + 12, A[1] + (a < 0 ? -10 : 12)], c.ink, { a: "center", b: 1, halo: c.paper }); txt(x, "B", [B[0] + 12, B[1] - 8], c.ink, { a: "center", b: 1, halo: c.paper });
      const Q = plot(L, [-.2, 1.2], [0, .9]); [0, .2, .4, .6, .8].forEach(v => { seg(x, Q(-.2, v), Q(1.2, v), c.line, 1); txt(x, v ? v.toFixed(1) : "0", [L[0] - 6, Q(0, v)[1]], c.sub, { a: "right", s: 12 }); }); [0, .5, 1].forEach(v => { seg(x, Q(v, 0), Q(v, .9), c.line, 1, [3, 4]); txt(x, String(v), [Q(v, 0)[0], L[1] + L[3] + 14], c.sub, { a: "center", s: 12 }); });
      path(x, curve(Q, V, -.2, 1.2, [0, 1]), c.noki, 2.4); frame(x, L, c); dot(x, Q(a, V(a)), 6, c.red, c.paper); txt(x, "V(a) ÷ π", [L[0], L[1] - 18], c.sub); txt(x, "a", [Q(.75, 0)[0], L[1] + L[3] + 14], c.sub, { a: "center" }); },
    read(st) { const a = st.a; return `V(a) = ${f(V(a), 4)}π。${a < 0 || a > 1 ? "軸は三角形の外にあります。" : a === 0 ? "軸は x 軸と重なっています。" : a < .5 ? `x = ${f(2 * a, 2)} より右では、軸の上側のほうが遠くまで届きます。` : "軸をまたぐ所では、軸の下側が上側以上に遠くまで届きます。"}`; } }); };
FIG_TASKS.i14 = ["a を 0 から増やし、青い点線（下側の折り返し）が辺 OB と交わる所を見る", "その交点が三角形の外に出るのは、a がいくつのときか"];

/* i15: 曲線の下の格子点 */
FIGS.i15 = host => { const rows = n => { const r = []; for (let k = 1; k <= n * n; k++) r.push(Math.floor((n - Math.sqrt(k)) ** 2)); return r; };
  return make(host, { id: "i15", label: "曲線√x+√y=nの下に並ぶ格子点を正方形で表した図", h: w => Math.min(w, 420), state: { n: 3 }, controls: [{ id: "n", label: "n", min: 1, max: 30, step: 1 }],
    draw(x, w, h, st, c) { const s = Math.min(w - 60, h - 62), B = [(w - s) / 2 + 8, 32, s, s], P = plot(B, [0, 1], [0, 1]), n = st.n, m = n * n, r = rows(n), p = [P(0, 0)];
      r.forEach((v, i) => p.push(P(v / m, i / m), P(v / m, (i + 1) / m))); poly(x, p, c.fill);
      if (n <= 4) { for (let i = 0; i <= m; i++) { seg(x, P(i / m, 0), P(i / m, 1), c.line, 1); seg(x, P(0, i / m), P(1, i / m), c.line, 1); } r.forEach((v, i) => { for (let k = 1; k <= v; k++) dot(x, P(k / m, (i + 1) / m), n < 4 ? 5 : 4, c.noki, c.paper); }); }
      path(x, Array.from({ length: 201 }, (_, i) => { const t = i / 200; return P(t * t, (1 - t) ** 2); }), c.red, 2.4); frame(x, B, c); txt(x, "√x + √y = n（赤）と、その下の格子点", [Math.max(4, B[0] - 14), 14], c.sub, { s: 13 });
      txt(x, "0", [B[0], B[1] + s + 15], c.sub, { a: "center", s: 12 }); txt(x, "n^2", [B[0] + s, B[1] + s + 15], c.sub, { a: "center", s: 12 }); txt(x, "n^2", [B[0] - 7, B[1] + 6], c.sub, { a: "right", s: 12 }); },
    read(st) { const v = rows(st.n).reduce((a, b) => a + b, 0); return `格子点は ${v} 個　n^4 で割ると ${f(v / st.n ** 4, 4)}`; } }); };
FIG_TASKS.i15 = ["n = 3 で点を数え、点 1 つが正方形 1 つに対応することを確かめる", "n を増やすと、赤い曲線と階段のすき間はどうなるか"];

PROBLEMS.push(
{ id: "i11", field: "積分法", title: "直交する 2 直線が切り取る面積", scope: "文理共通", min: 25, lv: 2, fig: "i11",
  st: R`座標平面上の点 $A\left(0,\dfrac12\right)$ を通り、互いに直交する 2 直線 $\ell_1,\ \ell_2$ が、どちらも放物線 $C:\ y=x^2$ と異なる 2 点で交わっている。$\ell_1$ と $C$ で囲まれた部分の面積を $S_1$、$\ell_2$ と $C$ で囲まれた部分の面積を $S_2$ とする。$S_1+S_2$ の最小値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`2 直線の傾きを $m,\ -\dfrac1m$ とおき、$S_1,S_2$ をどちらも $m$ の式で表す`, ok: 1, why: R`直交の条件は「傾きの積が $-1$」で使い切れて、動く文字が 1 つになります。面積は $\dfrac{(\beta-\alpha)^3}6$ で出せます。` },
    { t: R`$S_1$ の最小値と $S_2$ の最小値を別々に求めて足す`, c: "eq", why: R`$S_1$ が小さくなるのは $\ell_1$ が水平に近いときで、そのとき $\ell_2$ は垂直に近く、$S_2$ はとても大きくなります。2 つは同時に最小に近づけません。` },
    { t: R`2 直線は対等だから、傾きが $1$ と $-1$ のときに最小になるとして計算する`, c: "ground", why: "予想としては良い見方です。ただし、対等であることは、そこで最小になる理由にはなりません。対等な位置で最大になる問題もあります。" },
    { t: R`4 つの交点の $x$ 座標を 4 つの文字でおき、A を通る条件と直交の条件を連立する`, c: "fix", why: "間違いではありませんが、遠回りです。文字が 4 つ、条件が 3 つになります。傾きを使えば最初から 1 文字で済みます。" } ] },
  key: { q: R`$\ell_1$ の傾きを $m$ とする。$S_1$ を $m$ で表した式は？`, opts: [
    { t: R`$\dfrac{(\sqrt{m^2+2})^3}6$`, ok: 1, why: R`交点の $x$ 座標は $x^2-mx-\frac12=0$ の 2 解なので、差は $\sqrt{m^2-4\cdot\left(-\frac12\right)}=\sqrt{m^2+2}$ です。` },
    { t: R`$\dfrac{(\sqrt{m^2-2})^3}6$`, c: "alg", why: R`2 解の積は $-\frac12$ です。$(\beta-\alpha)^2=(\alpha+\beta)^2-4\alpha\beta=m^2+2$ となります。` },
    { t: R`$\dfrac{(m^2+2)^3}6$`, c: "alg", why: R`$m^2+2$ は 2 解の差の 2 乗です。差そのものは $\sqrt{m^2+2}$ です。` },
    { t: R`$\dfrac{m^2+2}6$`, c: "alg", why: R`公式は差の **3 乗** を 6 で割ります。これは差の 2 乗を 6 で割った式です。` } ] },
  calc: [
    { q: R`$m\ne0$ のとき、$(m^2+2)\left(\dfrac1{m^2}+2\right)$ の最小値は？`, ans: "9", hint: R`展開すると $5+2\left(m^2+\dfrac1{m^2}\right)$ です。`,
      traps: [["4", R`$m^2+2\ge2$ と $\frac1{m^2}+2\ge2$ を別々に使っています。片方が 2 に近づくと、もう片方は限りなく大きくなります。`, "eq"], ["8", R`2 つのかっこに別々に相加・相乗平均を使っています。等号の条件 $m^2=2$ と $m^2=\frac12$ は両立しません。`, "eq"], ["7", R`$m^2+\frac1{m^2}\ge2$ を使うとき、前についている係数 2 をかけ忘れています。`, "alg"]], after: R`等号は $m^2=\dfrac1{m^2}$、すなわち $m=\pm1$ のときに成り立ちます。` },
    { q: R`$S_1+S_2$ の最小値は？`, ans: "sqrt(3)", hint: R`相加・相乗平均から $S_1+S_2\ge2\sqrt{S_1S_2}$ です。等号が成り立つ $m$ も確かめます。`,
      traps: [["2*sqrt(2)/3", R`$S_1,S_2$ のそれぞれを $\frac{2\sqrt2}6$ 以上と評価して足しています。2 つの等号は同時に成り立ちません。`, "eq"], ["1", R`$\frac{(\beta-\alpha)^2}6$ で計算していませんか。公式は 3 乗です。`, "alg"], ["sqrt(3)/2", R`それは $m=1$ のときの $S_1$ だけの値です。$S_2$ も足します。`, "trans"]], after: R`$2\sqrt{S_1S_2}=\dfrac13\left\{(m^2+2)\left(\dfrac1{m^2}+2\right)\right\}^{\frac34}\ge\dfrac13\cdot9^{\frac34}=\sqrt3$ です。` } ],
  hole: { lines: [
    { t: R`$\ell_1$ の傾きを $m$ とすると、$\ell_1\perp\ell_2$ だから、$\ell_1:\ y=mx+\frac12,\ \ \ell_2:\ y=-\frac1mx+\frac12$ とおける。`, bad: 1 },
    { t: R`$\ell_1$ と $C$ の交点の $x$ 座標を $\alpha<\beta$ とすると、$\alpha+\beta=m,\ \alpha\beta=-\frac12$ より $\beta-\alpha=\sqrt{m^2+2}$。よって $S_1=\frac16(m^2+2)^{\frac32}$。同様に $S_2=\frac16\left(\frac1{m^2}+2\right)^{\frac32}$。`, why: R`$m$ を $-\frac1m$ にとりかえれば $S_2$ になります。計算は正しいです。` },
    { t: R`相加平均と相乗平均の大小関係より $S_1+S_2\ge2\sqrt{S_1S_2}=\frac13\left\{(m^2+2)\left(\frac1{m^2}+2\right)\right\}^{\frac34}$。`, why: R`$S_1,S_2$ はどちらも正なので使えます。$2\cdot\frac16=\frac13$、指数は $\frac32$ の半分で $\frac34$ です。` },
    { t: R`$(m^2+2)\left(\frac1{m^2}+2\right)=5+2\left(m^2+\frac1{m^2}\right)\ge9$ だから、$S_1+S_2\ge\frac13\cdot9^{\frac34}=\sqrt3$。`, why: R`$m^2>0$ なので相加・相乗平均が使えます。$9^{\frac34}=3\sqrt3$ です。` },
    { t: R`$m=\pm1$ のとき、2 つの不等式の等号がともに成り立つから、最小値は $\sqrt3$ である。`, why: R`$m^2=1$ なら $S_1=S_2$ も成り立ちます。2 回使った不等式の等号が両立することまで見ています。` } ],
    c: "case", fix: R`傾き $m$ でおけるのは、$\ell_1$ が $y$ 軸に平行でないときです。$-\frac1m$ と書くには $m\ne0$ も要ります。どちらの例外でも一方の直線が $y$ 軸になり、$C$ と 1 点でしか交わらないので、問題の条件に反します。この一言を書いて除いてから文字をおきます。「異なる 2 点で交わっている」という条件は、ここで使います。` },
  model: [
    R`$y$ 軸に平行な直線は $C$ と 1 点でしか交わらないから、$\ell_1,\ell_2$ はどちらも $y$ 軸に平行でない。一方の傾きが 0 なら、他方は $y$ 軸に平行になるから、傾きが 0 の直線もない。よって $\ell_1$ の傾きを $m\ (m\ne0)$ とおくと、$\ell_1:\ y=mx+\dfrac12,\ \ell_2:\ y=-\dfrac1mx+\dfrac12$ である。`,
    R`$\ell_1$ と $C$ の交点の $x$ 座標は $x^2-mx-\dfrac12=0$ の解である。判別式は $m^2+2>0$ だから、異なる 2 つの実数解 $\alpha,\beta\ (\alpha<\beta)$ をもち、$\beta-\alpha=\sqrt{m^2+2}$。したがって $S_1=\displaystyle\int_\alpha^\beta\left(mx+\frac12-x^2\right)dx=-\int_\alpha^\beta(x-\alpha)(x-\beta)dx=\frac{(\beta-\alpha)^3}6=\frac16(m^2+2)^{\frac32}$。`,
    R`$m$ を $-\dfrac1m$ にとりかえて $S_2=\dfrac16\left(\dfrac1{m^2}+2\right)^{\frac32}$。`,
    R`$S_1>0,\ S_2>0$ だから、相加平均と相乗平均の大小関係より $S_1+S_2\ge2\sqrt{S_1S_2}=\dfrac13\left\{(m^2+2)\left(\dfrac1{m^2}+2\right)\right\}^{\frac34}$ …①`,
    R`また $(m^2+2)\left(\dfrac1{m^2}+2\right)=5+2\left(m^2+\dfrac1{m^2}\right)\ge5+2\cdot2=9$ …② だから、$S_1+S_2\ge\dfrac13\cdot9^{\frac34}=\sqrt3$。`,
    R`②の等号は $m^2=\dfrac1{m^2}$、すなわち $m=\pm1$ のとき成り立つ。このとき $S_1=S_2$ だから、①の等号も成り立つ。また、このとき 2 直線はどちらも $C$ と異なる 2 点で交わる。`,
    R`したがって、$S_1+S_2$ の最小値は $\sqrt3$ である。` ],
  note: R`点 A を $(0,c)\ (c>0)$ にとりかえても、同じ計算で最小になるのは $m=\pm1$ のときで、最小値は $\dfrac{(1+4c)^{\frac32}}3$ です。指数の $\frac32$ を微分しなくても、積をとると $m^2+\frac1{m^2}$ だけが残るので、数学 II の範囲で解けます。` },

{ id: "i12", field: "積分法", title: "面積 1 の関数のかたより", scope: "文理共通", min: 35, lv: 3, fig: "i12",
  st: R`次数が 2 以下の整式 $f(x)$ が、$0\le x\le1$ においてつねに $f(x)\ge0$ であり、かつ $\displaystyle\int_0^1f(x)\,dx=1$ をみたすとする。このとき、$\displaystyle\int_0^1xf(x)\,dx$ のとりうる値の範囲を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$f(x)=ax^2+bx+c$ とおいて $c$ を消し、求める積分を $a,b$ で表す。次に、特定の $x$ での $f(x)\ge0$ から範囲をしぼる`, ok: 1, why: R`積分の条件は 1 次の等式なので、文字が 1 つ減ります。残りは「どの $x$ での不等式を使うか」という問題になります。` },
    { t: R`$0\le xf(x)\le f(x)$ を積分して、$0$ 以上 $1$ 以下を答えとする`, c: "eq", why: R`不等式は正しいのですが、値が 1 に近づくには $f$ が $x=1$ の近くだけに集まる必要があります。2 次以下の整式ではそこまで集まれません。` },
    { t: R`$0\le x\le1$ で $f(x)\ge0$ となる条件を、$a$ の符号と軸の位置で場合分けし、$(a,b)$ の範囲を図示する`, c: "fix", why: "間違いではありませんが、遠回りです。境界に曲線が現れます。必要な向きの不等式だけを取り出すほうが早く終わります。" },
    { t: R`右に寄せるには $f(0)=0$ がよいと考え、$f(x)=3x^2$ のときを最大とする`, c: "ground", why: R`$f(x)=3x^2$ での値は $\frac34=0.75$ です。$x=0.2$ で軸に接する 2 次関数で計算すると $0.788\cdots$ になり、こちらのほうが大きくなります。` } ] },
  key: { q: R`$c$ を消すと、求める積分は $J=\dfrac12+\dfrac{a+b}{12}$、また $f(t)=\left(t^2-\dfrac13\right)a+\left(t-\dfrac12\right)b+1$ となる。$f(t)\ge0$ から $a+b$ の範囲を出すには、$t$ をどう選ぶ？`, opts: [
    { t: R`$t^2-\dfrac13=t-\dfrac12$ となる $t$`, ok: 1, why: R`$a$ と $b$ の係数がそろい、$f(t)\ge0$ がそのまま $a+b$ についての不等式になります。` },
    { t: R`両端の $t=0$ と $t=1$`, c: "nec", why: R`得られるのは $\frac a3+\frac b2\le1$ と $\frac{2a}3+\frac b2\ge-1$ です。この 2 つだけでは $a+b$ はいくらでも大きくなれるので、範囲が決まりません。` },
    { t: R`真ん中の $t=\dfrac12$`, c: "fix", why: R`$b$ の係数が 0 になり、$a\le12$ しか出ません。$b$ について何もわからないので、$a+b$ は押さえられません。` },
    { t: R`$t=\dfrac1{\sqrt3}$`, c: "fix", why: R`$a$ の係数が 0 になり、$b$ だけの不等式になります。$a+b$ は押さえられません。` } ] },
  calc: [
    { q: R`$t^2-\dfrac13=t-\dfrac12$ をみたす $t$ は 2 つある。そのうち小さいほうは？`, ans: "(3-sqrt(3))/6", hint: R`整理すると $t^2-t+\dfrac16=0$ です。`,
      traps: [["(3+sqrt(3))/6", "それは大きいほうの解です。", "trans"], ["(3-sqrt(15))/6", R`定数項の符号が逆です。$-\frac13+\frac12=+\frac16$ です。負の値になると $0\le t\le1$ に入らないので、そこでも気づけます。`, "alg"]], after: R`$t=0.211\cdots$ で、もう 1 つは $0.788\cdots$ です。どちらも $0\le t\le1$ に入っているので、$f(t)\ge0$ が使えます。` },
    { q: R`$\displaystyle\int_0^1xf(x)\,dx$ の最大値は？`, ans: "(3+sqrt(3))/6", hint: R`小さいほうの $t$ では $t-\dfrac12=-\dfrac{\sqrt3}6$ なので、$f(t)\ge0$ は $a+b\le2\sqrt3$ となります。`,
      traps: [["3/4", R`$f(x)=3x^2$ のときの値です。軸に接する場所を少し右にずらすと、もっと大きくなります。`, "ground"], ["2/3", R`$f(x)=2x$ のときの値です。1 次以下の整式だけなら最大ですが、2 次の場合が残っています。`, "case"], ["1", R`$xf(x)\le f(x)$ から出る上限ですが、等号になる $f(x)$ はありません。`, "eq"], ["2*sqrt(3)", R`それは $a+b$ の最大値です。$\frac12+\frac{a+b}{12}$ に代入します。`, "trans"]], after: R`$f(x)=6\left(x-\dfrac{3-\sqrt3}6\right)^2$ のときに実現します。` } ],
  hole: { lines: [
    { t: R`$f(x)=ax^2+bx+c$ とおくと、$\int_0^1f(x)dx=1$ より $c=1-\frac a3-\frac b2$。よって $J=\int_0^1xf(x)dx=\frac a4+\frac b3+\frac c2=\frac12+\frac{a+b}{12}$。`, why: R`$\frac14-\frac16=\frac1{12}$、$\frac13-\frac14=\frac1{12}$ で、正しいです。$a=0$ の場合も含んでいます。` },
    { t: R`$p=\frac{3-\sqrt3}6,\ q=\frac{3+\sqrt3}6$ とすると、$f(p)=1-\frac{\sqrt3}6(a+b),\ f(q)=1+\frac{\sqrt3}6(a+b)$ となる。`, why: R`$p,q$ は $t^2-\frac13=t-\frac12$ の 2 解で、$p-\frac12=-\frac{\sqrt3}6,\ q-\frac12=\frac{\sqrt3}6$ です。` },
    { t: R`$0<p<q<1$ だから $f(p)\ge0,\ f(q)\ge0$。よって $-2\sqrt3\le a+b\le2\sqrt3$ となり、$\frac12-\frac{\sqrt3}6\le J\le\frac12+\frac{\sqrt3}6$。`, why: R`$\frac6{\sqrt3}=2\sqrt3$、$\frac{2\sqrt3}{12}=\frac{\sqrt3}6$ です。$p,q$ が区間に入ることも書けています。` },
    { t: R`$f(x)=6(x-p)^2$ は条件をみたし $J=\frac12+\frac{\sqrt3}6$、$f(x)=6(x-q)^2$ は条件をみたし $J=\frac12-\frac{\sqrt3}6$ となる。よって、これらは $J$ の最大値と最小値である。`, why: "等号が成り立つ例を挙げているので、最大値と最小値は確定しています。" },
    { t: R`最大値と最小値が求まったから、$J$ のとりうる値の範囲は $\frac12-\frac{\sqrt3}6\le J\le\frac12+\frac{\sqrt3}6$ である。`, bad: 1 } ],
    c: "eq", fix: R`最大値と最小値がわかっても、その間の値をすべてとるかは別の話です。$0\le s\le1$ に対して $f_s(x)=(1-s)\cdot6(x-q)^2+s\cdot6(x-p)^2$ とすると、これも条件をみたし、$J$ は $s$ の 1 次式になって最小値から最大値まですべて動きます。「とりうる値の範囲」を聞かれたら、途中の値も確かめます。` },
  model: [
    R`$f(x)=ax^2+bx+c$（$a,b,c$ は実数で、0 でもよい）とおく。$\displaystyle\int_0^1f(x)dx=\frac a3+\frac b2+c=1$ より $c=1-\dfrac a3-\dfrac b2$ …①`,
    R`$J=\displaystyle\int_0^1xf(x)dx$ とおくと、①より $J=\dfrac a4+\dfrac b3+\dfrac12\left(1-\dfrac a3-\dfrac b2\right)=\dfrac12+\dfrac{a+b}{12}$ …②`,
    R`$p=\dfrac{3-\sqrt3}6,\ q=\dfrac{3+\sqrt3}6$ とおく。これらは $t^2-t+\dfrac16=0$ の解だから、$t=p,q$ のとき $t^2-\dfrac13=t-\dfrac12$ が成り立つ。①より $f(t)=\left(t^2-\dfrac13\right)a+\left(t-\dfrac12\right)b+1$ だから、$f(p)=1-\dfrac{\sqrt3}6(a+b),\ f(q)=1+\dfrac{\sqrt3}6(a+b)$。`,
    R`$0<p<q<1$ だから、条件より $f(p)\ge0,\ f(q)\ge0$。よって $-2\sqrt3\le a+b\le2\sqrt3$ となり、②より $\dfrac{3-\sqrt3}6\le J\le\dfrac{3+\sqrt3}6$ …③ が必要である。`,
    R`逆に、③の範囲のすべての値をとることを示す。$g(x)=6(x-p)^2,\ h(x)=6(x-q)^2$ とおく。つねに $g(x)\ge0$ であり、$p^2-p=-\dfrac16$ より $\displaystyle\int_0^1g(x)dx=6\left(\frac13-p+p^2\right)=1$ だから、$g$ は条件をみたす。また②で $a=6,\ b=-12p$ として、$g$ に対する $J$ の値は $\dfrac12+\dfrac{6-12p}{12}=1-p=\dfrac{3+\sqrt3}6$。同様に $h$ も条件をみたし、$h$ に対する $J$ の値は $1-q=\dfrac{3-\sqrt3}6$。`,
    R`$0\le s\le1$ に対して $f_s(x)=(1-s)h(x)+s\,g(x)$ とおくと、$f_s(x)$ は次数が 2 以下の整式で、つねに $f_s(x)\ge0$ であり、$\displaystyle\int_0^1f_s(x)dx=(1-s)+s=1$ だから条件をみたす。このとき $J=(1-s)\dfrac{3-\sqrt3}6+s\cdot\dfrac{3+\sqrt3}6$ で、$s$ が 0 から 1 まで動くと、$J$ は③の範囲のすべての値をとる。`,
    R`したがって、求める範囲は $\dfrac{3-\sqrt3}6\le\displaystyle\int_0^1xf(x)dx\le\dfrac{3+\sqrt3}6$。` ],
  note: R`最大値 $\frac{3+\sqrt3}6$ は $q$ そのものです。3 次以下の整式 $F(x)$ について $\displaystyle\int_0^1F(x)dx=\frac{F(p)+F(q)}2$ が成り立つので、$J=\dfrac{pf(p)+qf(q)}2$ と書けます。$\dfrac{f(p)+f(q)}2=1$ と合わせると、$J$ は $p$ 以上 $q$ 以下であることが一目でわかります。` },

{ id: "i14", field: "積分法", title: "回転軸を上下に動かす", scope: "理系", min: 30, lv: 2, fig: "i14",
  st: R`座標平面上の 3 点 $O(0,0),\ A(1,0),\ B(1,1)$ を頂点とする三角形（周および内部）を、直線 $y=a$ のまわりに 1 回転させてできる立体の体積を $V(a)$ とする。$a$ がすべての実数を動くとき、$V(a)$ の最小値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`三角形を直線 $x=s$ で切り、切り口の線分と軸 $y=a$ の位置関係で場合を分ける`, ok: 1, why: "軸に垂直に切ると、断面は円か円環です。軸が線分をまたぐか、どちらの端が遠いかで式が変わるので、そこを先に整理します。" },
    { t: R`軸より上の部分と下の部分を別々に回転させ、2 つの体積を足す`, c: "slice", why: "上の部分が作る立体と、下の部分が作る立体は重なります。足すと、重なりを 2 回数えます。" },
    { t: R`「体積 = 面積 × 重心が動く距離」を使う`, c: "slice", why: "この公式（パップス・ギュルダンの定理）は、軸が図形の内部を通らないときのものです。軸が重心を通ると、体積が 0 という結果になってしまいます。" },
    { t: R`三角形の辺に沿う $a=0$ のときが最小で、円錐の体積 $\frac\pi3$ が答えとする`, c: "ground", why: R`軸が三角形の中に入ると、折り返して重なる分だけ体積は小さくできます。$a=0$ が最小という根拠がありません。` } ] },
  key: { q: R`$0<a<\dfrac12$ とする。直線 $x=s\ (a\le s\le1)$ での切り口の線分 $0\le y\le s$ は、軸 $y=a$ と交わる。回転させてできる円の半径は？`, opts: [
    { t: R`$a$ と $s-a$ のうち、小さくないほう`, ok: 1, why: R`線分の下端までの距離が $a$、上端までの距離が $s-a$ です。軸と交わるので穴はなく、遠いほうの端が円周を描きます。` },
    { t: R`つねに $s-a$`, c: "case", why: R`$a\le s<2a$ では $s-a<a$ なので、下端のほうが遠くにあります。` },
    { t: R`つねに $a$`, c: "case", why: R`$s>2a$ では $s-a>a$ なので、上端のほうが遠くにあります。$a<\frac12$ なら、そうなる $s$ があります。` },
    { t: R`つねに $s$`, c: "trans", why: R`それは $x$ 軸のまわりに回したときの半径です。軸は $y=a$ です。` } ] },
  calc: [
    { q: R`$V\left(\dfrac12\right)$ の値は？`, ans: "5*pi/24", hint: R`$s\le\dfrac12$ では穴があり、断面積は $\pi\left\{\left(\dfrac12\right)^2-\left(\dfrac12-s\right)^2\right\}$ です。$s\ge\dfrac12$ では半径 $\dfrac12$ の円です。`,
      traps: [["pi/4", R`軸の上と下の体積を足して重なりを 2 回数えたか、$s<\frac12$ のときの穴を引き忘れています。どちらの場合もこの値になります。`, "slice"], ["pi/8", R`$s\ge\frac12$ での半径を $s-\frac12$ としています。下端までの距離 $\frac12$ のほうが遠くにあります。`, "case"], ["5/24", R`$\pi$ を忘れています。`, "alg"]], after: R`$\pi\left(\dfrac1{12}+\dfrac18\right)=\dfrac5{24}\pi$ です。$V(0)=\dfrac\pi3$ より小さくなりました。` },
    { q: R`$V(a)$ の最小値は？`, ans: "4*pi/27", hint: R`$0\le a\le\dfrac12$ では、$0\le s\le a,\ a\le s\le2a,\ 2a\le s\le1$ の 3 つに分けて積分すると、$V(a)=\pi\left(a^3+a^2-a+\dfrac13\right)$ です。`,
      traps: [["(2-4*sqrt(2)/3)*pi", R`軸と交わるとき、半径をつねに $s-a$ としています。$a\le s<2a$ では下端のほうが遠くにあります。`, "case"], ["pi/3", R`$a=0$ のときの値です。軸が三角形の中を通ると、もっと小さくなります。`, "ground"], ["1/3", R`それは最小にする $a$ の値です。$V(a)$ に代入します。`, "trans"], ["5*pi/24", R`$a=\frac12$ のときの値です。$0<a<\frac12$ の中に、もっと小さくなる $a$ があります。`, "case"]], after: R`$3a^2+2a-1=(3a-1)(a+1)$ なので、$a=\dfrac13$ で最小です。` } ],
  hole: { lines: [
    { t: R`三角形を直線 $x=s\ (0\le s\le1)$ で切ると、切り口は線分 $0\le y\le s$ である。$y=a$ のまわりに回転させた立体の、軸に垂直な断面は、この線分を回転させた図形になる。`, why: R`直線 $x=s$ は軸 $y=a$ に垂直なので、正しい切り方です。` },
    { t: R`$0\le a\le\frac12$ のとき、$\frac{V(a)}\pi=\int_0^a\{a^2-(a-s)^2\}ds+\int_a^{2a}a^2ds+\int_{2a}^1(s-a)^2ds$ である。`, why: R`順に、線分が軸の下側だけにある所、軸と交わって下端が遠い所、軸と交わって上端が遠い所です。もれなく分けています。` },
    { t: R`計算すると $\frac{V(a)}\pi=a^3+a^2-a+\frac13$ で、微分すると $(3a-1)(a+1)$。よって $0\le a\le\frac12$ では $a=\frac13$ のとき最小値 $\frac4{27}\pi$ をとる。`, why: R`$\frac1{27}+\frac19-\frac13+\frac13=\frac4{27}$ で、正しいです。` },
    { t: R`$a<0$ や $a>\frac12$ では、軸が三角形の中心から遠ざかるので、明らかに $V(a)>\frac4{27}\pi$ である。`, bad: 1 },
    { t: R`以上より、$V(a)$ の最小値は $\frac4{27}\pi$ である。`, why: "上の行までが示されていれば、正しい結び方です。" } ],
    c: "ground", fix: R`結論は正しいのですが、「遠ざかるから大きい」は感覚で、理由になっていません。式で示します。$a<0$ では $\frac{V(a)}\pi=\frac13-a>\frac13$、$\frac12<a\le1$ では $\frac{V(a)}\pi=a^2-\frac{a^3}3$ が増加するので $\frac5{24}$ より大きく、$a>1$ では $\frac{V(a)}\pi=a-\frac13>\frac23$ です。どれも $\frac4{27}$ より大きいとわかります。` },
  model: [
    R`三角形を直線 $x=s\ (0\le s\le1)$ で切ると、切り口は線分 $0\le y\le s$ である。これを直線 $y=a$ のまわりに回転させた図形の面積を $\pi T(s)$ とすると、$V(a)=\pi\displaystyle\int_0^1T(s)ds$。軸から線分の下端、上端までの距離は、それぞれ $|a|,\ |s-a|$ である。`,
    R`**(i) $a\le0$ のとき** 線分は軸の上側（軸上を含む）にあり、上端のほうが遠いから $T(s)=(s-a)^2-a^2=s^2-2as$。よって $\dfrac{V(a)}\pi=\dfrac13-a\ge\dfrac13$。`,
    R`**(ii) $0\le a\le\dfrac12$ のとき** $0\le s\le a$ では、線分は軸の下側（軸上を含む）にあるから $T(s)=a^2-(a-s)^2=2as-s^2$。$a\le s\le1$ では、線分は軸と交わるから、$T(s)$ は $a^2$ と $(s-a)^2$ のうち小さくないほうで、$a\le s\le2a$ では $a^2$、$2a\le s\le1$ では $(s-a)^2$ である。`,
    R`よって $\dfrac{V(a)}\pi=\displaystyle\int_0^a(2as-s^2)ds+\int_a^{2a}a^2ds+\int_{2a}^1(s-a)^2ds=\frac23a^3+a^3+\frac{(1-a)^3-a^3}3=a^3+a^2-a+\frac13$。`,
    R`これを $g(a)$ とおくと $g'(a)=(3a-1)(a+1)$ だから、$g(a)$ は $0\le a\le\dfrac13$ で減少、$\dfrac13\le a\le\dfrac12$ で増加し、この範囲での最小値は $g\left(\dfrac13\right)=\dfrac4{27}$。`,
    R`**(iii) $\dfrac12\le a\le1$ のとき** $0\le s\le a$ では (ii) と同じく $T(s)=2as-s^2$。$a\le s\le1$ では $0\le s-a\le1-a\le a$ だから $T(s)=a^2$。よって $\dfrac{V(a)}\pi=\dfrac23a^3+a^2(1-a)=a^2-\dfrac{a^3}3$。導関数 $2a-a^2$ は正だから増加し、$\dfrac{V(a)}\pi\ge\dfrac14-\dfrac1{24}=\dfrac5{24}$。`,
    R`**(iv) $a\ge1$ のとき** すべての $s$ で $T(s)=a^2-(a-s)^2=2as-s^2$ だから、$\dfrac{V(a)}\pi=a-\dfrac13\ge\dfrac23$。`,
    R`$\dfrac4{27}<\dfrac5{24}<\dfrac13<\dfrac23$ だから、$V(a)$ は $a=\dfrac13$ のとき最小値 $\dfrac4{27}\pi$ をとる。` ],
  note: R`最小になる高さ $\frac13$ は、この三角形の重心の高さと同じです。ただし、これは一般の図形では成り立ちません。たとえば $0\le y\le x^2,\ 0\le x\le1$ の部分では、重心の高さは $0.3$ ですが、体積が最小になるのは $a$ が約 $0.29$ のときです。「重心を通るから最小」と書くと、根拠のない一行になります。` },

{ id: "i15", field: "積分法", title: "曲線の下の格子点", scope: "理系", min: 25, lv: 2, fig: "i15",
  st: R`$n$ を正の整数とする。$\sqrt x+\sqrt y\le n$ をみたす正の整数の組 $(x,y)$ の個数を $N_n$ とする。極限 $\displaystyle\lim_{n\to\infty}\frac{N_n}{n^4}$ を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$y=k$ を固定して $x$ の個数を数え、不等式ではさんでから $k$ について足す`, ok: 1, why: "1 列ごとの個数は「ある実数以下の正の整数の個数」なので、誤差 1 未満で評価できます。足すと区分求積の形になります。" },
    { t: R`$\sqrt x,\sqrt y$ がともに整数になる組を数える`, c: "case", why: R`$\sqrt x$ が整数でなくても、和が $n$ 以下ならよいので、多くの組が抜けます。たとえば $n=3$ のとき $(2,1)$ も条件をみたします。` },
    { t: R`格子点の個数は領域の面積に等しいとして、面積を $n^4$ で割る`, c: "ground", why: R`極限の値の予想には役立ちます。ただし個数と面積は等しくありません。差が $n^4$ に比べて小さいことを示す必要があります。` },
    { t: R`$N_1,N_2,N_3$ を数えて、$N_n$ を $n$ の式で推測する`, c: "ground", why: "整数部分が関わるので、簡単な式は期待できません。極限だけなら、個数を正確に求める必要もありません。" } ] },
  key: { q: R`$k$ を $1\le k\le n^2$ の整数とする。$y=k$ のとき、条件をみたす正の整数 $x$ の個数 $a_k$ について、つねに正しいのは？`, opts: [
    { t: R`$(n-\sqrt k)^2-1<a_k\le(n-\sqrt k)^2$`, ok: 1, why: R`$\sqrt x\le n-\sqrt k$ の両辺は 0 以上なので、$x\le(n-\sqrt k)^2$ と同値です。$a_k$ はその整数部分です。` },
    { t: R`$a_k=(n-\sqrt k)^2$`, c: "ground", why: R`右辺は整数とは限りません。$n=3,\ k=2$ なら $2.51\cdots$ で、個数は 2 です。` },
    { t: R`$(n-\sqrt k)^2\le a_k<(n-\sqrt k)^2+1$`, c: "alg", why: R`$x$ は $(n-\sqrt k)^2$ **以下** の整数なので、個数がこの値を超えることはありません。端数は切り捨てます。` },
    { t: R`$n^2-k-1<a_k\le n^2-k$`, c: "alg", why: R`$(n-\sqrt k)^2=n^2-2n\sqrt k+k$ です。項ごとに 2 乗してはいけません。` } ] },
  calc: [
    { q: R`$n=3$ のとき、$N_3$ の値は？`, ans: "8", hint: R`$y=1,2,3,\dots$ の順に、$(3-\sqrt y)^2$ 以下の正の整数を数えます。`,
      traps: [["27", R`$x=0$ や $y=0$ の組も数えています。問題は「正の整数」の組です。`, "trans"], ["3", R`$(1,1),(1,4),(4,1)$ だけを数えています。$\sqrt x$ が整数でなくてもかまいません。`, "case"]], after: R`$y=1,2,3,4$ に対して $4,2,1,1$ 個で、合わせて 8 個です。$y\ge5$ では 0 個です。` },
    { q: R`求める極限値は？`, ans: "1/6", hint: R`$m=n^2$ とおくと、$\dfrac1{n^4}\displaystyle\sum_{k=1}^{n^2}(n-\sqrt k)^2=\frac1m\sum_{k=1}^m\left(1-\sqrt{\frac km}\right)^2$ です。`,
      traps: [["1/2", R`$(1-\sqrt x)^2$ を $1-x$ としていませんか。真ん中の $-2\sqrt x$ が抜け、$x$ の符号も逆です。`, "alg"], ["1/3", R`$(1-\sqrt x)^2$ の積分を $\frac{(1-\sqrt x)^3}3$ の形で処理していませんか。中身が 1 次式でないので、展開してから積分します。`, "alg"], ["0", R`1 つ 1 つの項は 0 に近づきますが、項が $n^2$ 個あります。和は 0 に近づきません。`, "lim"]], after: R`$\displaystyle\int_0^1(1-2\sqrt x+x)dx=1-\frac43+\frac12=\frac16$ です。` } ],
  hole: { lines: [
    { t: R`$x\ge1$ より $\sqrt y<n$ だから、$y$ は $1\le y\le n^2$ の範囲にある。$y=k$ のときの $x$ の個数を $a_k$ とすると、$N_n=\sum_{k=1}^{n^2}a_k$。`, why: R`$k=n^2$ のときは $a_k=0$ なので、和に含めても問題ありません。` },
    { t: R`$n-\sqrt k\ge0$ だから、条件は $x\le(n-\sqrt k)^2$ と同値である。よって $a_k$ は $(n-\sqrt k)^2$ の整数部分で、$(n-\sqrt k)^2-1<a_k\le(n-\sqrt k)^2$。`, why: R`$\sqrt x\le n-\sqrt k$ の両辺が 0 以上なので、2 乗しても同値です。` },
    { t: R`各 $k$ について $\frac{(n-\sqrt k)^2}{n^4}$ と $\frac{a_k}{n^4}$ の差は $\frac1{n^4}$ より小さく、0 に近づくから、極限を求めるときは $a_k$ を $(n-\sqrt k)^2$ に置きかえてよい。`, bad: 1 },
    { t: R`$\frac1{n^4}\sum_{k=1}^{n^2}(n-\sqrt k)^2=\frac1{n^2}\sum_{k=1}^{n^2}\left(1-\sqrt{\frac k{n^2}}\right)^2$ で、$n\to\infty$ のとき、これは $\int_0^1(1-\sqrt x)^2dx=\frac16$ に収束する。`, why: R`区間 $0\le x\le1$ を $n^2$ 等分した区分求積です。$n^2\to\infty$ なので使えます。` },
    { t: R`よって、求める極限は $\frac16$ である。`, why: "置きかえの根拠が示されていれば、正しい結び方です。" } ],
    c: "lim", fix: R`1 項ごとの差が 0 に近づいても、項の個数 $n^2$ も増えていくので、差の合計が 0 に近づくとは限りません。たとえば $\frac1n$ は 0 に近づきますが、$n$ 個足すとつねに 1 です。ここでは差の合計が $n^2\cdot\frac1{n^4}=\frac1{n^2}$ より小さいことを書けば、合計も 0 に近づくと言えます。` },
  model: [
    R`$x\ge1$ より $\sqrt y\le n-\sqrt x<n$ だから、$y<n^2$ である。よって、$1\le k\le n^2$ をみたす整数 $k$ に対し、$y=k$ のとき条件をみたす正の整数 $x$ の個数を $a_k$ とすると、$N_n=\displaystyle\sum_{k=1}^{n^2}a_k$。`,
    R`$n-\sqrt k\ge0$ だから、$\sqrt x+\sqrt k\le n\iff x\le(n-\sqrt k)^2$。よって $a_k$ は $(n-\sqrt k)^2$ の整数部分に等しく、$(n-\sqrt k)^2-1<a_k\le(n-\sqrt k)^2$。`,
    R`$k=1,2,\dots,n^2$ について辺々を加え、$T_n=\displaystyle\sum_{k=1}^{n^2}(n-\sqrt k)^2$ とおくと、$T_n-n^2<N_n\le T_n$。$n^4$ で割って $\dfrac{T_n}{n^4}-\dfrac1{n^2}<\dfrac{N_n}{n^4}\le\dfrac{T_n}{n^4}$ …①`,
    R`$\dfrac{T_n}{n^4}=\dfrac1{n^2}\displaystyle\sum_{k=1}^{n^2}\left(1-\sqrt{\frac k{n^2}}\right)^2$ で、$n\to\infty$ のとき $n^2\to\infty$ だから、区分求積法より $\displaystyle\lim_{n\to\infty}\frac{T_n}{n^4}=\int_0^1(1-\sqrt x)^2dx=\int_0^1(1-2\sqrt x+x)dx=1-\frac43+\frac12=\frac16$。`,
    R`$\dfrac1{n^2}\to0$ だから、①の左辺と右辺はともに $\dfrac16$ に収束する。はさみうちの原理より $\displaystyle\lim_{n\to\infty}\frac{N_n}{n^4}=\frac16$。` ],
  note: R`$\frac16$ は、曲線 $\sqrt x+\sqrt y=1$ と両座標軸で囲まれた部分の面積です。実際に数えると $N_{10}=1583$ で、$n^4$ で割ると $0.1583$ になります。格子点の個数の極限は、「面積で値を予想し、答案では個数を不等式ではさむ」という順に進めます。` }
);
}
