/* 追加：微分法 d11〜d15 */
{ const { make, seg, poly, path, dot, txt, f, cam, orbit, plot, curve, clip } = FIGS.kit;
  /* 広いときは左右、狭いときは上下に 2 枚の枠を並べる */
  const H2 = w => w > 440 ? 320 : 540;
  const boxes = (w, h) => w > 440 ? [[34, 32, w / 2 - 48, h - 60], [w / 2 + 34, 32, w / 2 - 48, h - 60]] : [[34, 32, w - 48, h / 2 - 60], [34, h / 2 + 32, w - 48, h / 2 - 60]];
  const frame = (x, B, t, c) => { x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B); txt(x, t, [B[0], B[1] - 15], c.sub); };
  const xt = (x, B, P, y0, vs, c) => vs.forEach(v => txt(x, String(v).replace("-", "−"), [P(v, y0)[0], B[1] + B[3] + 13], c.sub, { a: "center", s: 12 }));
  const yt = (x, B, P, x0, vs, c) => vs.forEach(v => txt(x, String(v).replace("-", "−"), [B[0] - 6, P(x0, v)[1]], c.sub, { a: "right", s: 12 }));
  const bis = (g, l, r) => { const s = g(l) < 0; for (let i = 0; i < 80; i++) { const m = (l + r) / 2; (g(m) < 0) === s ? l = m : r = m; } return (l + r) / 2; };

  /* d11: 接線が 2 本になる点と、傾きの積 */
  const T11 = st => { const { a, k } = st, [t1, t2] = st.on ? [a, -a / 2] : [0, 1.5 * a]; return { t: [t1, t2], m: [3 * t1 * t1 - k, 3 * t2 * t2 - k], P: [a, (st.on ? a ** 3 : 0) - k * a] }; };
  const pr11 = (st, a) => { const m = T11({ ...st, a }).m; return m[0] * m[1]; };
  FIGS.d11 = host => make(host, { id: "d11", label: "3次曲線と、点Pを通る2本の接線。もう1枚は2本の傾きの積のグラフ", h: H2, state: { k: 1, a: .8, on: 1 },
    controls: [{ type: "choice", id: "on", label: "Pの場所", options: [[1, "P が曲線の上"], [0, "P が原点での接線の上"]] }, { id: "k", label: "k", min: .4, max: 1.6, step: .01, fmt: v => v.toFixed(2) }, { id: "a", label: "P の x 座標 a", min: -1.4, max: 1.4, step: .01, fmt: v => f(v, 2) }],
    draw(x, w, h, st, c) { const [B1, B2] = boxes(w, h), yr = 3 * B1[3] / B1[2], P = plot(B1, [-3, 3], [-yr, yr]), Q = plot(B2, [-1.4, 1.4], [-3, 3]), z = T11(st), one = Math.abs(st.a) < .005;
      frame(x, B1, "y = x^3 − kx と、P を通る接線", c); frame(x, B2, "横軸 a、縦軸は 2 本の傾きの積", c); xt(x, B1, P, 0, [-2, 0, 2], c); xt(x, B2, Q, 0, [-1, 0, 1], c); yt(x, B2, Q, -1.4, [-2, -1, 0, 1, 2], c);
      clip(x, B1, () => { seg(x, P(-3, 0), P(3, 0), c.line, 1); seg(x, P(0, -yr), P(0, yr), c.line, 1); if (!st.on) seg(x, P(-3, 3 * st.k), P(3, -3 * st.k), c.sub, 1.2, [5, 4]);
        path(x, curve(P, X => X ** 3 - st.k * X, -3, 3, [-99, 99]), c.noki, 2.4);
        z.t.forEach((t, i) => { if (one && i) return; const L = X => z.m[i] * (X - st.a) + z.P[1]; seg(x, P(-3, L(-3)), P(3, L(3)), c.red, 2); dot(x, P(t, t ** 3 - st.k * t), 4.5, c.red, c.paper); });
        if (!one && Math.abs(z.m[0] * z.m[1] + 1) < .03) { const o = P(...z.P), u = z.m.map(m => { const n = Math.hypot(1, m); return [13 / n, -13 * m / n]; }); path(x, [[o[0] + u[0][0], o[1] + u[0][1]], [o[0] + u[0][0] + u[1][0], o[1] + u[0][1] + u[1][1]], [o[0] + u[1][0], o[1] + u[1][1]]], c.ink, 1.8); }
        dot(x, P(...z.P), 6.5, c.ink, c.paper); txt(x, "P", [P(...z.P)[0] - 11, P(...z.P)[1] - 13], c.ink, { a: "right", b: 1, s: 15, halo: c.paper }); });
      clip(x, B2, () => { seg(x, Q(-1.4, 0), Q(1.4, 0), c.line, 1); path(x, curve(Q, X => pr11(st, X), -1.4, 1.4, [-99, 99]), c.noki, 2.4); seg(x, Q(-1.4, -1), Q(1.4, -1), c.red, 1.8); dot(x, Q(0, st.k ** 2), 4, c.paper, c.noki); if (!one) dot(x, Q(st.a, pr11(st, st.a)), 6, c.ink, c.paper); });
      txt(x, "赤：積 = −1（直交）", [B2[0] + B2[2] / 2, B2[1] + B2[3] - 12], c.red, { a: "center", s: 12, halo: c.paper }); },
    read(st) { if (Math.abs(st.a) < .005) return "a = 0 では、P を通る接線は 1 本だけです。"; const m = T11(st).m, p = m[0] * m[1]; return `傾き ${f(m[0], 2)} と ${f(m[1], 2)}　積 ${f(p, 2)}${Math.abs(p + 1) < .03 ? "　ほぼ直交" : ""}`; } });

  /* d12: 立方体の対角線を軸とする円柱 */
  const S2 = Math.SQRT2, S3 = Math.sqrt(3), S6 = Math.sqrt(6), rot = ([a, b, d]) => [(a - b) / S2, (a + b - 2 * d) / S6, (a + b + d) / S3 - S3 / 2], V12 = q => 1.5 * S3 * Math.PI * q * q * (1 - 2 * q);
  FIGS.d12 = host => make(host, { id: "d12", label: "立方体と、対角線を軸とする円柱。もう1枚は体積のグラフ", h: w => w > 440 ? 330 : 590, state: { q: .15, yaw: .72, pitch: .34 }, drag: orbit,
    controls: [{ id: "q", label: "底面の位置 u", min: .02, max: .48, step: .005, fmt: v => v.toFixed(3) }],
    draw(x, w, h, st, c) { const two = w > 440, s = two ? Math.min(w * .22, 150) : 148, P = cam(st.yaw, st.pitch, two ? w * .26 : w / 2, two ? h / 2 : 165, s), q = st.q, r = q * S6 / 2, z = S3 * (.5 - q);
      const V = [0, 1, 2, 3, 4, 5, 6, 7].map(i => P(rot([i & 1, i >> 1 & 1, i >> 2 & 1]))), ring = Z => Array.from({ length: 73 }, (_, i) => P([r * Math.cos(i * Math.PI / 36), r * Math.sin(i * Math.PI / 36), Z]));
      for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) seg(x, V[i], V[i | b], c.sub, 1.4);
      seg(x, V[0], V[7], c.sub, 1.2, [4, 4]);
      const A = [Math.cos(st.yaw) * r, -Math.sin(st.yaw) * r], a1 = P([A[0], A[1], -z]), a2 = P([A[0], A[1], z]), b1 = P([-A[0], -A[1], -z]), b2 = P([-A[0], -A[1], z]);
      x.globalAlpha = .55; poly(x, [a1, a2, b2, b1], c.fill); poly(x, ring(-z), c.fill); poly(x, ring(z), c.fill); x.globalAlpha = 1; seg(x, a1, a2, c.noki, 2); seg(x, b1, b2, c.noki, 2); path(x, ring(-z), c.noki, 2); path(x, ring(z), c.noki, 2);
      for (const [u, g] of [[q, -1], [1 - q, 1]]) for (let i = 0; i < 3; i++) dot(x, P(rot([0, 1, 2].map(j => u + g * r * (i === j ? 2 : -1) / S6))), 5, c.red, c.paper);
      const B = two ? [w * .58, 40, w * .42 - 14, h - 76] : [40, 376, w - 54, h - 412], Q = plot(B, [0, .5], [0, .34]); frame(x, B, "円柱の体積（横軸は u）", c); xt(x, B, Q, 0, [0, .1, .2, .3, .4, .5], c); yt(x, B, Q, 0, [.1, .2, .3], c);
      path(x, curve(Q, V12, 0, .5, [-1, 1]), c.noki, 2.4); seg(x, Q(q, 0), Q(q, V12(q)), c.red, 1.2, [4, 4]); dot(x, Q(q, V12(q)), 6, c.red, c.paper); },
    read(st) { const q = st.q; return `半径 ${f(q * S6 / 2, 3)}　高さ ${f(S3 * (1 - 2 * q), 3)}　体積 ${f(V12(q), 4)}`; } });

  /* d13: 共通接線と傾き */
  const ph = m => m > 0 ? 2 * m * (1 - Math.log(m)) : 0, rt = k => { if (k > 2 + 1e-9) return []; if (k > 2 - 1e-9) return [1]; const g = m => ph(m) - k, r = [bis(g, 1, 9)]; if (k > 1e-9) r.unshift(bis(g, 1e-12, 1)); return r; };
  FIGS.d13 = host => make(host, { id: "d13", label: "2曲線と共通接線。もう1枚は傾きmとkの関係のグラフと、それをm=1で折り返した曲線", h: H2, state: { k: 1 },
    controls: [{ id: "k", label: "k", min: -.6, max: 2.4, step: .05, fmt: v => f(v, 2) }],
    draw(x, w, h, st, c) { const [B1, B2] = boxes(w, h), P = plot(B1, [-3, 3], [-3, 4]), Q = plot(B2, [0, 3.4], [-.8, 2.4]), k = st.k, r = rt(k);
      frame(x, B1, "y = e^x と y = k − e^−^x", c); frame(x, B2, "横軸は接線の傾き m、赤は高さ k", c); xt(x, B1, P, 0, [-2, 0, 2], c); yt(x, B1, P, -3, [-2, 0, 2], c); xt(x, B2, Q, 0, [0, 1, 2, 3], c); yt(x, B2, Q, 0, [0, 1, 2], c);
      clip(x, B1, () => { seg(x, P(-3, 0), P(3, 0), c.line, 1); seg(x, P(0, -3), P(0, 4), c.line, 1); path(x, curve(P, Math.exp, -3, 3, [-99, 99]), c.noki, 2.4); path(x, curve(P, X => k - Math.exp(-X), -3, 3, [-99, 99]), c.noki, 2.4);
        r.forEach(m => { const b = m * (1 - Math.log(m)); seg(x, P(-3, b - 3 * m), P(3, b + 3 * m), c.red, 1.8); dot(x, P(Math.log(m), m), 4.5, c.red, c.paper); dot(x, P(-Math.log(m), k - m), 4.5, c.red, c.paper); }); });
      clip(x, B2, () => { seg(x, Q(0, 0), Q(3.4, 0), c.line, 1); seg(x, Q(1, -.8), Q(1, 2.4), c.line, 1); path(x, curve(Q, m => ph(2 - m), 1, 2, [-9, 9]), c.sub, 1.6, [5, 4]); path(x, curve(Q, ph, 0, 3.4, [-9, 9]), c.noki, 2.4); seg(x, Q(0, k), Q(3.4, k), c.red, 1.8);
        if (r.length === 2) dot(x, Q(2 - r[0], k), 5, c.paper, c.sub); r.forEach(m => dot(x, Q(m, k), 5.5, c.red, c.paper)); });
      txt(x, "点線：m = 1 で折り返した左側", [B2[0] + 6, B2[1] + B2[3] - 11], c.sub, { s: 12, halo: c.paper }); },
    read(st) { const r = rt(st.k); return `共通接線は ${r.length} 本` + (r.length ? `　傾き ${r.map(m => f(m, 3)).join(" と ")}` : "") + (r.length === 2 ? `　和 ${f(r[0] + r[1], 3)}` : ""); } });

  /* d14: sin と放物線 */
  FIGS.d14 = host => { const D = (cc, X) => Math.sin(X) - cc * X * (Math.PI - X), ext = cc => { let a = 0, b = 0; for (let i = 1; i < 2000; i++) { const v = D(cc, i * Math.PI / 2000); a = Math.min(a, v); b = Math.max(b, v); } return [a, b]; };
    return make(host, { id: "d14", label: "y=sin xと放物線y=cx(π−x)。もう1枚は差のグラフ", h: H2, state: { c: .36 },
      controls: [{ id: "c", label: "c", min: .26, max: .46, step: .001, fmt: v => v.toFixed(3) }],
      draw(x, w, h, st, c) { const [B1, B2] = boxes(w, h), xr = [0, Math.PI], P = plot(B1, xr, [0, 1.2]), Q = plot(B2, xr, [-.15, .38]), n = 360;
        frame(x, B1, "青 y = sin x、赤 y = cx(π−x)", c); frame(x, B2, "差 sin x − cx(π−x)", c); yt(x, B1, P, 0, [0, .5, 1], c); yt(x, B2, Q, 0, [-.1, 0, .1, .2, .3], c); for (const [B, S] of [[B1, P], [B2, Q]]) [["0", 0], ["π/2", Math.PI / 2], ["π", Math.PI]].forEach(([s, v]) => txt(x, s, [S(v, 0)[0], B[1] + B[3] + 13], c.sub, { a: "center", s: 12 }));
        clip(x, B1, () => { path(x, curve(P, Math.sin, ...xr, [-9, 9]), c.noki, 2.4); path(x, curve(P, X => st.c * X * (Math.PI - X), ...xr, [-9, 9]), c.red, 2); });
        clip(x, B2, () => { for (const [g, col] of [[Math.max, c.fill], [Math.min, c.redfill]]) poly(x, Array.from({ length: n + 1 }, (_, i) => Q(i * Math.PI / n, g(0, D(st.c, i * Math.PI / n)))), col); seg(x, Q(0, 0), Q(Math.PI, 0), c.sub, 1.2); path(x, curve(Q, X => D(st.c, X), ...xr, [-9, 9], 400), c.ink, 2); }); },
      read(st) { const [a, b] = ext(st.c), up = b > 1e-6, dn = a < -1e-6; return `差の最小 ${f(a, 4)}　最大 ${f(b, 4)}　` + (up && dn ? "場所によって大小が入れかわる" : up ? "つねに sin x が放物線以上" : "つねに sin x が放物線以下"); } }); };

  /* d15: a_{n+1} = a_n e^{1-a_n} のクモの巣図 */
  const g15 = X => X * Math.exp(1 - X), seq = (a, n) => { const r = [a]; for (let i = 1; i < n; i++) { const v = g15(r[i - 1]); if (!(v > -1e6)) break; r.push(v); } return r; };
  FIGS.d15 = host => make(host, { id: "d15", label: "y=xe^(1−x)とy=xの間を進む折れ線。もう1枚は各項の値", h: H2, state: { a: 3, n: 4 },
    controls: [{ id: "a", label: "初項 a", min: -.3, max: 4, step: .05, fmt: v => f(v, 2) }, { id: "n", label: "何項目まで", min: 1, max: 12, step: 1 }],
    draw(x, w, h, st, c) { const [B1, B2] = boxes(w, h), r = [-1.2, 4.2], P = plot(B1, r, [-1.6, 4.2]), Q = plot(B2, [.5, 12.5], [-1.6, 4.2]), s = seq(st.a, st.n), pts = [P(s[0], 0)];
      frame(x, B1, "青 y = xe^1^−^x、灰 y = x", c); frame(x, B2, "横軸 n、縦軸は第 n 項", c); xt(x, B1, P, 0, [-1, 0, 1, 2, 3, 4], c); xt(x, B2, Q, 0, [1, 3, 5, 7, 9, 11], c); yt(x, B1, P, -1.2, [-1, 0, 1, 2, 3, 4], c); yt(x, B2, Q, .5, [-1, 0, 1, 2, 3, 4], c);
      for (let i = 1; i < s.length; i++) pts.push(P(s[i - 1], s[i]), P(s[i], s[i]));
      clip(x, B1, () => { seg(x, P(-1.2, 0), P(4.2, 0), c.line, 1); seg(x, P(0, -1.6), P(0, 4.2), c.line, 1); seg(x, P(-1.2, -1.2), P(4.2, 4.2), c.sub, 1.6); path(x, curve(P, g15, ...r, [-99, 99]), c.noki, 2.4); path(x, pts, c.red, 1.8); dot(x, P(s[0], 0), 5.5, c.red, c.paper); });
      clip(x, B2, () => { seg(x, Q(.5, 0), Q(12.5, 0), c.line, 1); seg(x, Q(.5, 1), Q(12.5, 1), c.noki, 1.2, [5, 4]); path(x, s.map((v, i) => Q(i + 1, v)), c.red, 1.4); s.forEach((v, i) => dot(x, Q(i + 1, v), 4.5, c.red, c.paper)); }); },
    read(st) { const s = seq(st.a, st.n), v = s[s.length - 1]; return s.length < st.n || v < -999 ? "途中で −1000 より小さくなりました。" : `第 ${s.length} 項：${f(v, 5)}　1 との差：${f(Math.abs(1 - v), 5)}`; } });

  FIG_TASKS.d11 = ["「P が曲線の上」で k を大きくし、傾きの積のグラフが赤い線に初めて触れる k を探す", "「原点での接線の上」に切りかえて k を動かし、赤い線との交わり方がどう違うか見る"];
  FIG_TASKS.d12 = ["u を動かして、体積がいちばん大きくなる位置を探す", "そのとき底面の円は、立方体の 3 頂点を結ぶ三角形とどんな関係にあるか"];
  FIG_TASKS.d13 = ["k をいちばん小さい所から動かして、接線の本数が変わる k をすべて探す","白丸と右の赤丸では、いつもどちらが右にあるか"];
  FIG_TASKS.d14 = ["c を小さい方から動かし、赤い部分が最初に現れる場所を見る", "c を大きい方から動かすと、青い部分は最初にどこに現れるか"];
  FIG_TASKS.d15 = ["a = 0.05 と a = 4 で、2 項目からあとの動きを比べる", "a を 0 より少し小さくすると、折れ線はどちらへ進むか"];

  PROBLEMS.push(
{ id: "d12", field: "微分法", title: "立方体の対角線を軸とする円柱", scope: "文理共通", min: 25, lv: 2, fig: "d12",
  st: R`1 辺の長さが 1 の立方体と、その最も遠い 2 頂点を結ぶ対角線 $\ell$ がある。この立方体に含まれ、2 つの底面の中心がともに $\ell$ 上にある円柱の体積の最大値を求めよ。ただし、円柱は立方体の面に触れてもよく、円柱の母線は底面に垂直であるとする。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`立方体を座標に置き、$\ell$ 上の点を中心とする円板が立方体に入る条件を式にする`, ok: 1, why: "円柱は、同じ半径の円板を積み重ねたものです。円板 1 枚の条件がわかれば、半径と高さの関係が出ます。" },
    { t: R`$\ell$ と立方体の 1 辺を含む平面で切り、断面の長方形の中だけで考える`, c: "nec", why: "間違いではありません。実際、同じ関係式が出ます。ただし、別の向きで円柱がはみ出さないことを、あとから示す必要があります。" },
    { t: R`立方体の中央の、断面が正六角形になるところに底面を置く`, c: "fix", why: R`中央は円板の半径を最も大きくできる場所ですが、その半径の円板は中央にしか入らないので、高さが 0 になります。半径と高さの両方が動きます。` },
    { t: "円柱が立方体の 6 つの面すべてに触れるときが最大だとして、その円柱を求める", c: "ground", why: "6 つの面に触れる円柱は 1 つに決まらず、半径を変えると無数にあります。また、触れるときに限ってよい理由も必要です。" } ] },
  key: { q: R`$\ell$ の方向は $(1,1,1)$ である。これに垂直な単位ベクトル $\vec w=(w_1,w_2,w_3)$ について、$w_1$ の最大値は？`, opts: [
    { t: R`$\dfrac{\sqrt6}3$`, ok: 1, why: R`$w_2+w_3=-w_1$ より $1\ge w_1^2+\dfrac{(w_2+w_3)^2}2=\dfrac32w_1^2$ です。$w_1>0$ での等号は $\vec w=\dfrac1{\sqrt6}(2,-1,-1)$ で成り立ちます。` },
    { t: R`$1$`, c: "trans", why: R`$\vec w=(1,0,0)$ は $(1,1,1)$ に垂直ではありません。$w_1+w_2+w_3=0$ を使います。` },
    { t: R`$\dfrac{\sqrt2}2$`, c: "ground", why: R`$\vec w=\dfrac1{\sqrt2}(1,-1,0)$ のときの値です。成分の 1 つが 0 のときに最大になる、という根拠はありません。` },
    { t: R`$\dfrac{\sqrt3}3$`, c: "trans", why: R`それは $\ell$ と同じ向きの単位ベクトルの成分です。必要なのは $\ell$ に垂直なベクトルです。` } ] },
  calc: [
    { q: R`$\ell$ の端から距離 $\frac12$ の点を中心とし、$\ell$ に垂直な円板を立方体に入れる。半径の最大値は？`, ans: "sqrt(2)/4", hint: R`中心は $(u,u,u)$ で $\sqrt3u=\frac12$ です。円板上の点の $x$ 座標の最小値は $u-\frac{\sqrt6}3r$ です。`,
      traps: [["sqrt(2)/2", "断面の正三角形の外接円の半径です。円板は断面からはみ出せないので、内接円を考えます。", "case"], ["sqrt(3)/6", R`中心から立方体の面までの距離です。円板のある平面は面に垂直ではないので、円板の縁が面に届くまでの長さは、この距離より長くなります。`, "trans"]], after: R`$r=\dfrac{\sqrt6}2u$ です。端からの距離の $\dfrac1{\sqrt2}$ 倍と言っても同じです。` },
    { q: "円柱の体積の最大値は？", ans: "sqrt(3)*pi/18", hint: R`底面の中心を $(u,u,u)$ と $(1-u,1-u,1-u)$ にすると、体積は $\dfrac{3\sqrt3}2\pi u^2(1-2u)$ です。`,
      traps: [["2*sqrt(3)*pi/9", R`半径を外接円で計算しています。この円柱は立方体からはみ出します。`, "case"], ["sqrt(3)*pi/27", R`半径を、中心から面までの距離 $u$ で計算しています。$r=\frac{\sqrt6}2u$ です。`, "trans"], ["sqrt(3)/18", R`$\pi$ を忘れています。`, "alg"]], after: R`$u=\frac13$ のとき最大で、半径は $\frac{\sqrt6}6$、高さは $\frac{\sqrt3}3$ です。` } ],
  hole: { lines: [
    { t: R`立方体を $0\le x,y,z\le1$ とし、$\ell$ を原点と $(1,1,1)$ を結ぶ線分とする。$\ell$ に垂直な単位ベクトルの各成分は、最大値が $\frac{\sqrt6}3$、最小値が $-\frac{\sqrt6}3$ である。よって、$(u,u,u)$ を中心とし $\ell$ に垂直な半径 $r$ の円板が立方体に含まれる条件は、$q=\frac{\sqrt6}3r$ とおくと $q\le u\le1-q$ である。`, why: R`円板上の点の各座標は、$u-q$ から $u+q$ までのすべての値をとります。` },
    { t: R`立方体はその中心について対称だから、体積が最大の円柱も立方体の中心について対称である。`, bad: 1 },
    { t: R`立方体の中心について対称な円柱のうち、半径 $r$ のもので高さが最大なのは、底面の中心が $u=q$ と $u=1-q$ のときで、高さは $\sqrt3(1-2q)$ である。`, why: R`$\ell$ の長さは $\sqrt3$ なので、$u$ の差に $\sqrt3$ をかけると高さになります。` },
    { t: R`このとき体積は $\frac{3\sqrt3}2\pi q^2(1-2q)$ で、$0<q<\frac12$ では $q=\frac13$ のとき最大となり、値は $\frac{\sqrt3}{18}\pi$ である。`, why: R`$q^2-2q^3$ の導関数は $2q(1-3q)$ で、最大値は $\frac1{27}$ です。` } ],
    c: "ground", fix: R`立体が対称でも、最大のものが対称とは限りません。「対称だから」を使わずに、次のように書けます。底面の中心を $u=s,t\ (s<t)$ とすると、円板の条件から $s\ge q,\ t\le1-q$ です。よって、どの円柱でも高さは $\sqrt3(t-s)\le\sqrt3(1-2q)$ となります。` },
  model: [
    R`立方体を $0\le x\le1,\ 0\le y\le1,\ 0\le z\le1$ とし、$\ell$ を原点と $(1,1,1)$ を結ぶ線分とする。円柱の底面の中心を $(s,s,s),\ (t,t,t)\ (0\le s<t\le1)$、半径を $r\ (>0)$ とおく。`,
    R`$\ell$ に垂直な単位ベクトルを $\vec w=(w_1,w_2,w_3)$ とすると $w_1+w_2+w_3=0$、$w_1^2+w_2^2+w_3^2=1$。$w_2^2+w_3^2\ge\dfrac{(w_2+w_3)^2}2=\dfrac{w_1^2}2$ より $\dfrac32w_1^2\le1$、すなわち $|w_1|\le\dfrac{\sqrt6}3$。等号は $\vec w=\pm\dfrac1{\sqrt6}(2,-1,-1)$ で成り立つ。$w_2,w_3$ についても同様である。`,
    R`$(u,u,u)$ を中心とし $\ell$ に垂直な半径 $r$ の円板の点は $(u,u,u)+\rho\vec w\ (0\le\rho\le r)$ と表せる。$q=\dfrac{\sqrt6}3r$ とおくと、円板の上での各座標の最小値は $u-q$、最大値は $u+q$ だから、円板が立方体に含まれる条件は $q\le u\le1-q$ である。`,
    R`円柱は、$s\le u\le t$ をみたすすべての $u$ についての円板を合わせたものだから、円柱が立方体に含まれる条件は $q\le s$ かつ $t\le1-q$。とくに $s<t$ より $0<q<\frac12$ である。`,
    R`円柱の高さは $\sqrt3(t-s)$、また $r^2=\frac32q^2$ だから、体積 $V$ は $V=\pi r^2\cdot\sqrt3(t-s)\le\dfrac{3\sqrt3}2\pi q^2(1-2q)$。等号は $s=q,\ t=1-q$ のとき成り立つ。`,
    R`$h(q)=q^2-2q^3\ \left(0<q<\frac12\right)$ とおくと $h'(q)=2q(1-3q)$。$h$ は $0<q\le\frac13$ で増加、$\frac13\le q<\frac12$ で減少するから、最大値は $h\left(\frac13\right)=\dfrac1{27}$。`,
    R`よって $V\le\dfrac{3\sqrt3}2\pi\cdot\dfrac1{27}=\dfrac{\sqrt3}{18}\pi$ で、$s=q=\frac13,\ t=\frac23$（$r=\frac{\sqrt6}6$）のとき等号が成り立つ。求める最大値は $\dfrac{\sqrt3}{18}\pi$。` ],
  note: R`最大のとき、底面を含む平面は $x+y+z=1$ と $x+y+z=2$ です。どちらも立方体の 3 頂点を通り、断面は 1 辺 $\sqrt2$ の正三角形です。底面は、その内接円になっています。体積は立方体の約 30% です。採点で見るのは、円板がどの向きにも立方体からはみ出さない条件、底面の位置を対称と決めつけていないこと、最大になる理由の 3 つです。半径は、断面の三角形や六角形の辺までの距離から求めても正解です。最大は、$q\cdot q\cdot(1-2q)$ に相加平均と相乗平均の関係を使って出してもかまいません。` },

{ id: "d13", field: "微分法", title: "2 本の共通接線の傾き", scope: "理系", min: 35, lv: 3, fig: "d13",
  st: R`$k$ を実数とし、2 曲線 $C_1:y=e^x$、$C_2:y=k-e^{-x}$ を考える。$C_1$ と $C_2$ の両方に接する直線がちょうど 2 本存在するような $k$ の値の範囲を求めよ。また、このとき、2 本の直線の傾きの和は 2 より大きいことを示せ。ただし、必要なら $\displaystyle\lim_{x\to\infty}\frac x{e^x}=0$ を用いてよい。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`傾き $m$ を文字にとり、$C_1$、$C_2$ の傾き $m$ の接線が一致する条件を $k$ と $m$ の式にする`, ok: 1, why: R`どちらの曲線にも、傾き $m>0$ の接線は 1 本ずつあります。直線の本数が $m$ の個数になり、後半の「傾きの和」もそのまま扱えます。` },
    { t: R`接点の $x$ 座標を $s,t$ とおき、傾きが等しくなる条件 $e^s=e^{-t}$ をみたす組の個数を数える`, c: "nec", why: R`傾きが等しいだけでは、2 本の接線は平行です。同じ直線になるには、$y$ 切片も等しいことが必要です。両方の条件を使うなら、接点を文字においても解けます。` },
    { t: R`2 曲線が共有点で互いに接する条件を求める`, c: "trans", why: "それでは、接点が同じ場所にある場合しか拾えません。共通接線では、2 つの接点が別の場所にあってもかまいません。" },
    { t: "2 曲線が共有点をもたないときに 2 本引ける、と図から判断する", c: "ground", why: R`共有点がないのは $k<2$ のときです。しかし $k\le0$ では 1 本しか引けません。図の印象だけでは、この違いに気づけません。` } ] },
  key: { q: R`傾き $m\ (>0)$ の直線が両方の曲線に接するとき、$k$ を $m$ で表すと？`, opts: [
    { t: R`$k=2m(1-\log m)$`, ok: 1, why: R`$y$ 切片は、$C_1$ の接線が $m-m\log m$、$C_2$ の接線が $m\log m+k-m$ です。これを等しいとおきます。` },
    { t: R`$k=2m$`, c: "trans", why: R`両方の接点を $x=\log m$ としています。$C_2$ では $y'=e^{-x}=m$ なので、接点は $x=-\log m$ です。` },
    { t: R`$k=2m(1+\log m)$`, c: "alg", why: R`接線の式の $x-(\text{接点})$ の符号が逆です。$C_1$ の接線は $y=m(x-\log m)+m$ です。` },
    { t: R`$k=m(1-\log m)$`, c: "trans", why: R`$C_2$ の接線の $y$ 切片を $k$ としています。接点は $(-\log m,\ k-m)$ で、切片は $m\log m+k-m$ です。` } ] },
  calc: [
    { q: R`共通接線がちょうど 2 本になる $k$ の範囲の端になる値を、すべて答えよ。（コンマで区切る）`, ans: ["0", "2"], hint: R`$\varphi(m)=2m(1-\log m)\ (m>0)$ の増減を調べ、直線 $y=k$ との共有点を数えます。$m\to+0$ と $m\to\infty$ のときの動きも調べます。`,
      traps: [[["2"], R`最大値だけを見ています。$m\to+0$ のとき、$\varphi(m)$ はどんな値に近づきますか。`, "lim"], [["0", "1"], R`$m=1$ は最大になる場所です。$k$ の値は $\varphi(1)$ です。`, "trans"], [["0", "e"], R`$\varphi(m)>0$ となる $m$ の範囲の端です。傾き $m$ と $k$ を区別します。`, "trans"]], after: R`範囲は $0<k<2$ です。$k=0$ のときは $y=ex$ の 1 本、$k=2$ のときは $y=x+1$ の 1 本になるので、両端はふくみません。` } ],
  hole: { lines: [
    { t: R`どちらの曲線でも接線の傾きは正で、傾き $m$ の接線が両方の曲線に共通となる条件は $k=\varphi(m)=2m(1-\log m)$ である。`, why: R`$e^x$ も $e^{-x}$ も、正の値をちょうど 1 回ずつとります。傾き $m$ の接線は、どちらの曲線にも 1 本ずつです。` },
    { t: R`$\varphi'(m)=-2\log m$ より、$\varphi$ は $0<m\le1$ で増加、$m\ge1$ で減少し、最大値は 2 である。また、$m=e^{-x}$ とおくと $m\log m=-\frac x{e^x}$ だから $m\to+0$ で $\varphi(m)\to0$ であり、$m\to\infty$ で $\varphi(m)\to-\infty$ である。`, why: "増減も両端の極限も正しいです。" },
    { t: R`よって、共通接線がちょうど 2 本になるのは $0<k<2$ のときで、このとき傾き $m_1,m_2\ (m_1<m_2)$ は $0<m_1<1<m_2$ をみたす。`, why: R`$0<m<1$ では $\varphi$ は 0 と 2 の間の値だけをとるので、$k\le0$ では 1 本になります。` },
    { t: R`$\varphi$ のグラフは、$m=1$ の左側では急で、右側ではゆるやかである。したがって $1-m_1<m_2-1$ である。`, bad: 1 },
    { t: R`以上より、$m_1+m_2>2$ である。`, why: "上の不等式を移項しただけで、正しい変形です。" } ],
    c: "ground", fix: R`見た目の説明で終わっています。「急」「ゆるやか」を比べる式が必要です。$D(x)=\varphi(1+x)-\varphi(1-x)$ とおくと $D(0)=0$、$0<x<1$ で $D'(x)=-2\log(1-x^2)>0$ なので、$\varphi(1+x)>\varphi(1-x)$ です。$x=1-m_1$ として $\varphi(2-m_1)>\varphi(m_1)=\varphi(m_2)$ とし、$m\ge1$ で $\varphi$ が減少することから $2-m_1<m_2$ を導きます。` },
  model: [
    R`$C_1$ では $y'=e^x$、$C_2$ では $y'=e^{-x}$ だから、接線の傾き $m$ は正である。$m>0$ を 1 つ決めると、傾き $m$ の接線は、$C_1$ では接点 $(\log m,\ m)$ で $y=mx+m-m\log m$、$C_2$ では接点 $(-\log m,\ k-m)$ で $y=mx+m\log m+k-m$ と、それぞれ 1 本に決まる。`,
    R`よって、傾き $m$ の共通接線が存在する条件は、$m-m\log m=m\log m+k-m$、すなわち $k=2m(1-\log m)$。傾きの異なる直線は異なるから、共通接線の本数は、この式をみたす正の数 $m$ の個数に等しい。`,
    R`$\varphi(m)=2m(1-\log m)\ (m>0)$ とおくと $\varphi'(m)=-2\log m$。$\varphi$ は $0<m\le1$ で増加、$m\ge1$ で減少し、$\varphi(1)=2$ が最大値である。$m=e^{-x}$ とおくと $m\log m=-\dfrac x{e^x}$ だから、$\displaystyle\lim_{m\to+0}\varphi(m)=0$。また $\displaystyle\lim_{m\to\infty}\varphi(m)=-\infty$。`,
    R`したがって、方程式 $\varphi(m)=k$ は、$0<m<1$ には $0<k<2$ のときだけ解を 1 個もち、$m>1$ には $k<2$ のときだけ解を 1 個もつ。$m=1$ が解になるのは $k=2$ のときだけである。よって、共通接線がちょうど 2 本存在する $k$ の範囲は $0<k<2$。`,
    R`**後半** $0<k<2$ のとき、2 本の傾きを $m_1,m_2\ (0<m_1<1<m_2)$ とおく。$\varphi(m_1)=\varphi(m_2)=k$ である。$0\le x<1$ で $D(x)=\varphi(1+x)-\varphi(1-x)$ とおくと、$D'(x)=\varphi'(1+x)+\varphi'(1-x)=-2\log(1+x)-2\log(1-x)=-2\log(1-x^2)$。`,
    R`$0<x<1$ では $0<1-x^2<1$ だから $D'(x)>0$。$D(0)=0$ と合わせて、$0<x<1$ で $D(x)>0$、すなわち $\varphi(1+x)>\varphi(1-x)$。`,
    R`$0<1-m_1<1$ だから $x=1-m_1$ とすると、$\varphi(2-m_1)>\varphi(m_1)=\varphi(m_2)$。$2-m_1>1,\ m_2>1$ で、$\varphi$ は $m\ge1$ で減少するから、$2-m_1<m_2$。よって $m_1+m_2>2$。（証明終）` ],
  note: R`答案では、次の 3 つを見ます。**本数の数え方**：傾きが違えば直線も違うので、本数が $m$ の個数に等しいこと。**左の端**：$m\to+0$ で $\varphi(m)\to0$ となること。**後半**：$m_1$ と $m_2$ の位置を、式で比べていること。**ほかの道** $C_1$ の接点の $x$ 座標 $s$ を使い、$k=2(1-s)e^s$ の解を数えても正解です。また、$C_1$ と $C_2$ は点 $\left(0,\frac k2\right)$ について対称で、共通接線はどれもこの点を通ります。このことを示して、$\left(0,\frac k2\right)$ から $C_1$ に引く接線の本数を数えても正解です。` },

{ id: "d14", field: "微分法", title: "正弦を放物線ではさむ", scope: "理系", min: 25, lv: 2, fig: "d14",
  st: R`実数 $a,b$ は、$0\le x\le\pi$ をみたすすべての実数 $x$ に対して $ax(\pi-x)\le\sin x\le bx(\pi-x)$ が成り立つような定数とする。$a$ の最大値と $b$ の最小値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$x\to+0$ と $x=\frac\pi2$ を調べて $a,b$ の候補を決め、そのあと差の関数で不等式を証明する`, ok: 1, why: "必要条件で候補を先に決めると、証明する不等式から文字定数が消えます。あとは差を微分するだけです。" },
    { t: R`$F(x)=\dfrac{\sin x}{x(\pi-x)}$ とおき、$F'(x)=0$ となる $x$ での $F$ の値を $a,b$ の答えとする`, c: "case", why: R`$0<x<\pi$ で $F'(x)=0$ となるのは $x=\frac\pi2$ だけなので、$b$ の $\frac4{\pi^2}$ しか出てきません。$a$ は、$F$ が値としてとらない、端での極限 $\frac1\pi$ から決まります。$F$ の増減と端での極限まで調べるなら、正しい解き方です。` },
    { t: R`$0\le x\le\frac\pi2$ で $\sin x\ge\frac2\pi x$ が成り立つことを使って $a$ を決める`, c: "nec", why: R`この不等式からは $a=\frac2{\pi^2}$ なら成り立つ、とわかるだけです。もっと大きい $a$ がないことは言えません。` },
    { t: R`$x=\frac\pi2$ を代入して $a\le\frac4{\pi^2}\le b$ とし、$a,b$ とも $\frac4{\pi^2}$ と答える`, c: "nec", why: R`$b$ の必要条件としては役に立ちます。しかし $a=\frac4{\pi^2}$ とすると、$x$ が 0 に近いところで左の不等式が成り立ちません。` } ] },
  key: { q: R`$h(x)=\sin x-\dfrac{x(\pi-x)}\pi$ とする。$0\le x\le\frac\pi2$ での $h'(x)$ について正しいのは？`, opts: [
    { t: R`$h'(0)=h'\left(\frac\pi2\right)=0$ で、その間では $h'(x)>0$`, ok: 1, why: R`$h''(x)=\frac2\pi-\sin x$ は正から負に 1 回だけ変わります。$h'$ は 0 から増えて、また 0 まで減ります。` },
    { t: R`$h''(x)>0$ なので、$h'(x)$ は増加し続ける`, c: "alg", why: R`$h''\left(\frac\pi2\right)=\frac2\pi-1<0$ です。$h''$ の符号は途中で変わります。` },
    { t: R`$h'(0)>0$ で、途中から $h'(x)<0$ になる`, c: "alg", why: R`$h'(x)=\cos x-1+\frac{2x}\pi$ なので、$h'(0)=0$ です。` },
    { t: R`$h'(x)$ の符号は計算では決まらないので、グラフで判断する`, c: "ground", why: R`$h'$ の式のままで符号が見えないときは、もう一度微分します。$h''$ なら符号がわかります。` } ] },
  calc: [
    { q: R`$a$ の最大値と $b$ の最小値を、2 つとも答えよ。（コンマで区切る。順はどちらでもよい）`, ans: ["1/pi", "4/pi^2"], hint: R`$0<x<\pi$ で $\dfrac{\sin x}{x(\pi-x)}$ がどんな値をとるかを、$x$ が 0 に近い所と $x=\frac\pi2$ で調べます。`,
      traps: [[["4/pi^2"], R`$x=\frac\pi2$ だけで両方を決めています。$x$ が 0 に近いとき、比はもっと小さくなります。`, "case"], [["1/pi"], R`$x\to+0$ だけで両方を決めています。$b=\frac1\pi$ とすると、$x=\frac\pi2$ で $\frac1\pi\cdot\frac{\pi^2}4=\frac\pi4<1$ となり、成り立ちません。`, "case"], [["2/pi^2", "4/pi^2"], R`$\frac2{\pi^2}$ は、$\sin x\ge\frac2\pi x$ から決めた値です。$a=\frac2{\pi^2}$ でも不等式は成り立ちますが、$a$ はもっと大きくできます。`, "nec"], [["1/pi", "pi^2/4"], R`$1\le b\cdot\frac{\pi^2}4$ を $b$ について解くと、逆数になります。`, "alg"]], after: R`$a$ の最大値は $\frac1\pi$ で、このとき放物線は両端 $x=0,\pi$ で $y=\sin x$ と同じ接線をもちます。$b$ の最小値は $\frac4{\pi^2}$ で、このとき放物線は頂点 $\left(\frac\pi2,1\right)$ で $y=\sin x$ に接します。` } ],
  hole: { lines: [
    { t: R`$x=0,\pi$ では、3 つの式がすべて 0 で成り立つ。また、$x$ を $\pi-x$ にかえてもどの式も変わらないから、$0<x\le\frac\pi2$ で考えればよい。`, why: R`$\sin(\pi-x)=\sin x$ なので、正しいです。` },
    { t: R`$F(x)=\frac{\sin x}{x(\pi-x)}$ とおくと、条件は「$0<x\le\frac\pi2$ のすべての $x$ で $a\le F(x)\le b$」と同値である。`, why: R`$x(\pi-x)>0$ で割っているので、向きは変わりません。` },
    { t: R`$\displaystyle\lim_{x\to+0}F(x)=\frac1\pi$、$F\left(\frac\pi2\right)=\frac4{\pi^2}$ である。`, why: R`$\frac{\sin x}x\to1$、$\pi-x\to\pi$ から出ます。` },
    { t: R`$F'\left(\frac\pi2\right)=0$ であり、$\frac1\pi<\frac4{\pi^2}$ だから、$F$ は $0<x\le\frac\pi2$ で増加する。`, bad: 1 },
    { t: R`よって $\frac1\pi<F(x)\le\frac4{\pi^2}$ となり、$a$ の最大値は $\frac1\pi$、$b$ の最小値は $\frac4{\pi^2}$ である。`, why: R`上の行を認めれば、正しい結論です。$F(x)$ は $\frac1\pi$ という値をとりませんが、いくらでも近づくので、$a\le F(x)$ がつねに成り立つ最大の $a$ は $\frac1\pi$ です。` } ],
    c: "ground", fix: R`両端の値と、1 点での微分係数だけでは、途中で上下していないことがわかりません。$F'(x)>0$ を途中の $x$ でも示すか、$\sin x-\frac{x(\pi-x)}\pi\ge0$ と $\frac{4x(\pi-x)}{\pi^2}-\sin x\ge0$ を、差の関数の増減で別々に証明します。` },
  model: [
    R`$x=0,\pi$ では、$a,b$ によらず不等式が成り立つ。また $\sin(\pi-x)=\sin x$ より、$x$ を $\pi-x$ にかえても不等式は変わらない。よって $0<x\le\frac\pi2$ で考えればよい。`,
    R`**必要条件** $0<x\le\frac\pi2$ で $a(\pi-x)\le\dfrac{\sin x}x$ が成り立つから、$x\to+0$ として $a\pi\le1$、すなわち $a\le\dfrac1\pi$。また $x=\frac\pi2$ として $1\le\dfrac{\pi^2}4b$、すなわち $b\ge\dfrac4{\pi^2}$。`,
    R`**$a=\frac1\pi$ で成り立つこと** $h(x)=\sin x-\dfrac{x(\pi-x)}\pi$ とおくと、$h'(x)=\cos x-1+\dfrac{2x}\pi$、$h''(x)=\dfrac2\pi-\sin x$。$0<\frac2\pi<1$ だから、$\sin\alpha=\frac2\pi$ となる $\alpha$ が $0<\alpha<\frac\pi2$ にただ 1 つあり、$h'$ は $0\le x\le\alpha$ で増加、$\alpha\le x\le\frac\pi2$ で減少する。`,
    R`$h'(0)=h'\left(\frac\pi2\right)=0$ だから、$0\le x\le\frac\pi2$ で $h'(x)\ge0$。よって $h(x)\ge h(0)=0$、すなわち $\dfrac1\pi x(\pi-x)\le\sin x$。`,
    R`**$b=\frac4{\pi^2}$ で成り立つこと** $g(x)=\dfrac{4x(\pi-x)}{\pi^2}-\sin x$ とおくと、$g'(x)=\dfrac4\pi-\dfrac{8x}{\pi^2}-\cos x$、$g''(x)=\sin x-\dfrac8{\pi^2}$。$0<\frac8{\pi^2}<1$ だから、$\sin\beta=\frac8{\pi^2}$ となる $\beta$ が $0<\beta<\frac\pi2$ にただ 1 つあり、$g'$ は $0\le x\le\beta$ で減少、$\beta\le x\le\frac\pi2$ で増加する。`,
    R`$g'(0)=\frac4\pi-1>0$、$g'\left(\frac\pi2\right)=0$ だから $g'(\beta)<0$。よって、ある $\gamma\ (0<\gamma<\beta)$ があって、$g'$ は $0\le x<\gamma$ で正、$\gamma<x<\frac\pi2$ で負となる。$g$ は $0\le x\le\gamma$ で増加、$\gamma\le x\le\frac\pi2$ で減少し、$g(0)=g\left(\frac\pi2\right)=0$ だから、$g(x)\ge0$、すなわち $\sin x\le\dfrac4{\pi^2}x(\pi-x)$。`,
    R`以上より、$a$ の最大値は $\dfrac1\pi$、$b$ の最小値は $\dfrac4{\pi^2}$。` ],
  note: R`答案では、次の 2 つを見ます。**候補の理由**：$x\to+0$ と $x=\frac\pi2$ から、$a\le\frac1\pi$、$b\ge\frac4{\pi^2}$ が必要だと書いていること。**証明**：$0<x<\frac\pi2$ の途中でも不等式が成り立つことを、増減で示していること。**ほかの道** $F(x)=\dfrac{\sin x}{x(\pi-x)}$ の増減で解いても正解です。$0<x<\frac\pi2$ での $F'(x)$ の符号は $G(x)=x(\pi-x)\cos x-(\pi-2x)\sin x$ の符号と同じです。$G'(x)=\{2-x(\pi-x)\}\sin x$ と $G(0)=G\left(\frac\pi2\right)=0$ から、$G(x)>0$ がわかります。このときは、$F$ が $\frac1\pi$ という値をとらなくても、$a$ の最大値が $\frac1\pi$ になる理由を書きます。` },

{ id: "d15", field: "微分法", title: "初項で行き先が変わる数列", scope: "理系", min: 30, lv: 2, fig: "d15",
  st: R`$a$ を実数とし、数列 $\{a_n\}$ を $a_1=a,\ a_{n+1}=a_ne^{1-a_n}\ (n=1,2,3,\dots)$ で定める。数列 $\{a_n\}$ の極限を、$a$ の値によって分類して調べよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$x=xe^{1-x}$ から行き先の候補 0 と 1 を見つけ、$a$ の符号で分けて、1 との差を不等式で追う`, ok: 1, why: "候補がわかれば、あとは差が 0 に近づくことを示すだけです。項の符号は途中で変わらないので、最初に分けておけます。" },
    { t: R`極限値を $\alpha$ とおき、$\alpha=\alpha e^{1-\alpha}$ を解いた $\alpha=0,1$ を答えとする`, c: "lim", why: R`収束すると決めてしまっています。$a<0$ では収束しません。また、$a$ がどんなときに 0 と 1 のどちらになるかもわかりません。` },
    { t: R`一般項 $a_n$ を $n$ と $a$ の式で表す`, c: "recur", why: R`$a_2=ae^{1-a}$、$a_3=ae^{1-a}e^{1-ae^{1-a}}$ と複雑になり、扱いやすい式にはなりません。求めなくても、大きさの評価で極限は決まります。` },
    { t: R`平均値の定理を使い、すべての $n$ で $|a_{n+1}-1|\le r|a_n-1|$ となる定数 $r<1$ を、$f(x)=xe^{1-x}$ の導関数の最大値からとる`, c: "dom", why: R`$f'(x)=(1-x)e^{1-x}$ は、$x$ が 0 に近いと 1 を超えます（$f'(0)=e$）。導関数の最大値からは $r<1$ がとれません。` } ] },
  key: { q: R`$a>0$ とし、$b_n=1-a_n$ とおく。$n\ge2$ でつねに成り立つのは？`, opts: [
    { t: R`$0\le b_{n+1}\le b_n^2$`, ok: 1, why: R`$e^t\ge1+t$ で $t=1-a_n$ とすると $e^{1-a_n}\ge2-a_n$ です。よって $b_{n+1}\le1-a_n(2-a_n)=(1-a_n)^2$ です。` },
    { t: R`$b_{n+1}=b_n^2$`, c: "eq", why: R`$e^t=1+t$ が成り立つのは $t=0$ のときだけです。ふつうは等号になりません。` },
    { t: R`$0\le b_{n+1}\le\frac1eb_n$`, c: "ground", why: R`$a_n=0.01$ のとき、$b_n=0.99$、$b_{n+1}=0.973\cdots$ で、ほとんど減りません。0 の近くでは動きがゆっくりです。` },
    { t: R`$b_{n+1}\ge b_n\ge0$`, c: "alg", why: R`$0<a_n\le1$ なら $e^{1-a_n}\ge1$ なので、$a_{n+1}\ge a_n$ です。差 $b_n$ は増えません。` } ] },
  calc: [
    { q: R`数列 $\{c_n\}$ は $c_1=\frac12$ と $0\le c_{n+1}\le c_n^3\ (n=1,2,3,\dots)$ をみたす。この不等式をくり返し使うと $c_n\le\left(\frac12\right)^m$ が得られる。$m$ を $n$ の式で表すと？`, ans: "3^(n-1)", vars: ["n"], hint: R`$c_1=\frac12,\ c_2\le\left(\frac12\right)^3,\ c_3\le\left(\frac12\right)^9$ です。`,
      traps: [["3^n", R`$n=1$ で $m=3$ になります。始まりは $c_1=\frac12$ なので、$n=1$ で $m=1$ です。`, "init"], ["3(n-1)", R`$n=1$ で $m=0$ になり、$c_1=\frac12$ と合いません。3 乗するたびに、指数は 3 倍になります。`, "alg"], ["n+2", R`$n=2$ で $m=4$ になり、$c_2\le\left(\frac12\right)^3$ と合いません。3 乗するたびに、指数は 3 倍になります。`, "alg"], ["2n-1", R`$n=1,2$ では合いますが、$n=3$ で 5 になります。$\left(\frac12\right)^3$ の 3 乗は $\left(\frac12\right)^9$ です。指数は、2 ずつ増えるのでなく 3 倍になります。`, "alg"]], after: R`$n=5$ で、もう $\left(\frac12\right)^{81}$ 以下です。$n\to\infty$ で $3^{n-1}\to\infty$ なので、はさみうちの原理から $c_n\to0$ と言えます。` },
    { q: R`$a=\frac1{100}$ のとき、$\displaystyle\lim_{n\to\infty}a_n$ は？`, ans: "1", hint: R`$a_n$ が 0 に近いとき、$e^{1-a_n}$ はおよそ $e$ です。次の項は、大きくなりますか、小さくなりますか。`,
      traps: [["0", R`始まりが 0 に近くても、毎回およそ $e$ 倍になるので、0 から離れていきます。`, "ground"], ["1/100", R`$a_{n+1}=a_n$ となるのは、$a_n=0$ か $a_n=1$ のときだけです。$\frac1{100}$ のままにはなりません。`, "alg"]], after: R`$a>0$ なら、どんなに小さくても、どんなに大きくても、極限は 1 です。` } ],
  hole: { lines: [
    { t: R`$a=0$ のとき、すべての $n$ で $a_n=0$ だから、極限は 0 である。$a<0$ のとき、すべての $n$ で $a_n<0$ であり、$e^{1-a_n}>e$ より $a_{n+1}<ea_n$ である。くり返し用いて $a_n\le e^{n-1}a$ となるから、$a_n\to-\infty$ である。`, why: R`$a_n<0$ に $e$ より大きい数をかけるので、$ea_n$ より小さくなります。$a<0$ なので $e^{n-1}a\to-\infty$ です。` },
    { t: R`$a>0$ のとき、すべての $n$ で $a_n>0$ である。$f(x)=xe^{1-x}$ の $x>0$ での最大値は $f(1)=1$ だから、$n\ge2$ で $0<a_n\le1$ である。`, why: R`$f'(x)=(1-x)e^{1-x}$ なので、$x=1$ で最大です。` },
    { t: R`$n\ge2$ のとき、$e^{1-a_n}\ge1$ だから $a_{n+1}\ge a_n$ である。`, why: R`$a_n\le1$ と $a_n>0$ を使っていて、正しいです。` },
    { t: R`$\{a_n\}$ は 2 項目から減ることがなく、1 を超えないから、1 に収束する。`, bad: 1 } ],
    c: "lim", fix: R`「増えていって 1 を超えない」だけでは、1 に近づくとは言えません。たとえば $\frac12-\frac1n$ も、増加して 1 を超えませんが、極限は $\frac12$ です。1 との差が 0 に近づくことを示します。$e^{1-a_n}\ge2-a_n$ から $0\le1-a_{n+1}\le(1-a_n)^2$ となり、これをくり返し使うと、はさみうちで極限が 1 と決まります。` },
  model: [
    R`**準備** $\psi(t)=e^t-1-t$ とおくと $\psi'(t)=e^t-1$ で、$\psi$ は $t=0$ で最小値 0 をとる。よって、すべての実数 $t$ で $e^t\ge1+t$ …①。`,
    R`**(i) $a=0$ のとき** すべての $n$ で $a_n=0$ だから、$\displaystyle\lim_{n\to\infty}a_n=0$。`,
    R`**(ii) $a<0$ のとき** $e^{1-a_n}>0$ だから、帰納的にすべての $n$ で $a_n<0$。このとき $e^{1-a_n}>e$ だから $a_{n+1}<ea_n$。くり返し用いて $a_n\le e^{n-1}a$。$a<0$ より右辺は $-\infty$ に発散するから、$\displaystyle\lim_{n\to\infty}a_n=-\infty$。`,
    R`**(iii) $a>0$ のとき** $e^{1-a_n}>0$ だから、帰納的にすべての $n$ で $a_n>0$。$f(x)=xe^{1-x}\ (x>0)$ とおくと $f'(x)=(1-x)e^{1-x}$ で、$f$ は $0<x\le1$ で増加、$x\ge1$ で減少するから、$0<f(x)\le f(1)=1$。よって $n\ge2$ で $0<a_n\le1$。`,
    R`$b_n=1-a_n$ とおくと、$n\ge2$ で $0\le b_n<1$。①で $t=1-a_n$ として $e^{1-a_n}\ge2-a_n$。両辺に $a_n>0$ をかけて $a_{n+1}\ge a_n(2-a_n)$。よって $0\le b_{n+1}\le1-a_n(2-a_n)=(1-a_n)^2=b_n^2\ (n\ge2)$。`,
    R`これをくり返し用いて $0\le b_n\le b_2^{\,2^{n-2}}\ (n\ge2)$。$0\le b_2<1$ で、$n\to\infty$ のとき $2^{n-2}\to\infty$ だから、右辺は 0 に収束する。はさみうちの原理より $\displaystyle\lim_{n\to\infty}b_n=0$、すなわち $\displaystyle\lim_{n\to\infty}a_n=1$。`,
    R`以上より、$a>0$ のとき極限は **1**、$a=0$ のとき極限は **0**、$a<0$ のとき数列は**負の無限大に発散**する。` ],
  note: R`答案では、次の 3 つを見ます。**$a<0$**：負の無限大に発散する理由を、不等式で書いていること。**2 項目から**：$a>1$ でも、$n\ge2$ では $0<a_n\le1$ に入ること。**1 への収束**：1 との差が 0 に近づく理由があること。**ほかの道**「増加して、ある値をこえない数列は収束する」という定理を使っても正解です。$n\ge2$ で $a_n\le a_{n+1}\le1$ なので収束し、極限値 $\alpha$ は $0<\alpha\le1$ と $\alpha=\alpha e^{1-\alpha}$ をみたします。ここから $\alpha=1$ を出す所まで書きます。` }
  ); }
