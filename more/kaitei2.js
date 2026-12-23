/* 差し替え問題 s21, g21, g22 */
{
const { make, seg, poly, path, dot, txt, f, cam, hull, TAU } = FIGS.kit;

/* s21: 立方体の 2 つの影（床と壁）。表紙でも使う（opt.hero） */
const mul3 = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const turnX = a => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]], turnZ = a => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
const CUBE = []; for (const a of [-.5, .5]) for (const b of [-.5, .5]) for (const d of [-.5, .5]) CUBE.push([a, b, d]);
const FACES = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]], NORMAL = [[0, -1], [0, 1], [1, -1], [1, 1], [2, -1], [2, 1]];
FIGS.s21 = (host, opt = {}) => {
  const YAW = -.64, PITCH = .42, G = .9, WALL = 1.5, UP = 1.12, TOP = 2.02;
  const FLOOR = [[-G, -G, 0], [G, -G, 0], [G, WALL, 0], [-G, WALL, 0]], BACK = [[-G, WALL, 0], [G, WALL, 0], [G, WALL, TOP], [-G, WALL, TOP]];
  const size = st => { const S = Math.abs(st.R[2][0]) + Math.abs(st.R[2][1]) + Math.abs(st.R[2][2]), T = Math.abs(st.R[1][0]) + Math.abs(st.R[1][1]) + Math.abs(st.R[1][2]); if (S + T > st.best) st.best = S + T; return [S, T]; };
  return make(host, { id: "s21" + (opt.hero ? "h" : ""), label: "つまんで回せる立方体と、床と壁に落ちる 2 つの影", h: w => Math.min(opt.hero ? 400 : 380, Math.max(340, w * .85)), state: { R: mul3(turnX(.5), turnZ(.35)), best: 0 },
    drag(st, e) { st.R = mul3(mul3(turnZ(-YAW), mul3(turnX(e.dy * .01), turnZ(YAW))), mul3(turnZ(e.dx * .01), st.R)); },
    controls: [{ type: "button", label: "記録を消す", act: st => { st.best = 0; } }],
    draw(x, w, h, st, c) {
      const z = [...FLOOR, ...BACK].map(cam(YAW, PITCH, 0, 0, 1)), lo = [0, 1].map(k => Math.min(...z.map(p => p[k]))), hi = [0, 1].map(k => Math.max(...z.map(p => p[k])));
      const s = Math.min((w - 12) / (hi[0] - lo[0]), (h - 34) / (hi[1] - lo[1])), P = cam(YAW, PITCH, w / 2 - s * (lo[0] + hi[0]) / 2, 6 - s * lo[1], s), V = CUBE.map(v => st.R.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]));
      poly(x, FLOOR.map(P), c.wash, c.line, 1); poly(x, BACK.map(P), c.wash, c.line, 1);
      /* 影：輪郭と、光の当たる 3 面の境目 */
      const cast = (put, flat, up, fill, col) => { const q = V.map(v => P(put(v))), H = hull(V.map(flat)); poly(x, H.map(i => q[i]), fill, col, 1.8);
        let k = 0; V.forEach((v, i) => { if (up(v) > up(V[k])) k = i; }); for (const b of [1, 2, 4]) seg(x, q[k], q[k ^ b], col, .9, [3, 3]); return H.map(i => [P([V[i][0], V[i][1], V[i][2] + UP]), q[i]]); };
      const rays = [...cast(v => [v[0], v[1], 0], v => [v[0], v[1]], v => v[2], c.fill, c.noki), ...cast(v => [v[0], WALL, v[2] + UP], v => [v[0], v[2]], v => -v[1], c.redfill, c.red)];
      rays.forEach(([a, b]) => seg(x, a, b, c.sub, .6, [2, 5]));
      /* 立方体 */
      const q = V.map(v => P([v[0], v[1], v[2] + UP])), eye = [-Math.sin(YAW) * Math.cos(PITCH), -Math.cos(YAW) * Math.cos(PITCH), Math.sin(PITCH)];
      const seen = NORMAL.map(([k, g]) => g * (st.R[0][k] * eye[0] + st.R[1][k] * eye[1] + st.R[2][k] * eye[2]) > 0), front = new Set();
      FACES.forEach((F, i) => { if (seen[i]) { x.globalAlpha = .8; poly(x, F.map(j => q[j]), c.paper); x.globalAlpha = 1; F.forEach((a, j) => { const b = F[(j + 1) % 4]; front.add(Math.min(a, b) + "-" + Math.max(a, b)); }); } });
      for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) { const on = front.has(i + "-" + (i | b)); seg(x, q[i], q[i | b], on ? c.ink : c.sub, on ? 2.2 : .9, on ? null : [3, 4]); }
      const a = P([G, -G, 0]), d = P([G, WALL, TOP]), e = P([-G, WALL, TOP]); txt(x, opt.hero ? "床の影" : "床 α の影 S", [a[0] - 4, a[1] + 14], c.noki, { b: 1, a: "center" }); txt(x, opt.hero ? "壁の影" : "壁 β の影 T", [d[0], e[1] + 5], c.red, { b: 1, a: "right" }); },
    read(st) { const [S, T] = size(st); return `床 ${f(S, 3)} ＋ 壁 ${f(T, 3)} ＝ ${f(S + T, 3)}　記録 ${f(st.best, 3)}`; } });
};
FIG_TASKS.s21 = ["回して、2 つの影の面積の和の最大記録を伸ばす", "床の影だけをいちばん大きくすると、和も最大になるか"];

/* g21: 正方形のまわりをこすって、内積の積が負になる所を塗り出す */
FIGS.g21 = host => {
  const MID = [[0, -.5], [.5, 0], [0, .5], [-.5, 0]], VERT = [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]], BRUSH = .15;
  const signs = p => MID.map(m => (p[0] - m[0]) ** 2 + (p[1] - m[1]) ** 2 - .25);
  const add = (st, p) => st.seen.set(Math.round(p[0] / .05) + "," + Math.round(p[1] / .05), p);
  const init = { p: [.86, .62], seen: new Map(), all: false }; add(init, init.p);
  return make(host, { id: "g21", label: "正方形ABCDと動く点P。4つの内積の符号と、積が負になる範囲", h: 340, state: init,
    drag(st, e) { const u = Math.min(e.w, e.h) / 2.3, X = e.w / 2 / u - .08, q = [Math.max(-X, Math.min(X, (e.x - e.w / 2) / u)), Math.max(-1.08, Math.min(1.08, (e.h / 2 - e.y) / u))], o = e.start ? q : st.p, n = Math.ceil(Math.hypot(q[0] - o[0], q[1] - o[1]) / .05) || 1; for (let i = 1; i <= n; i++) add(st, [o[0] + (q[0] - o[0]) * i / n, o[1] + (q[1] - o[1]) * i / n]); st.p = q; },
    controls: [{ type: "button", label: "跡を消す", act: st => { st.seen.clear(); st.all = false; add(st, st.p); } }, { type: "button", label: "残りも塗る", act: st => { st.all = true; } }],
    draw(x, w, h, st, c) {
      const u = Math.min(w, h) / 2.3, P = ([X, Y]) => [w / 2 + u * X, h / 2 - u * Y];
      x.save(); if (!st.all) { x.beginPath(); for (const p of st.seen.values()) { const q = P(p); x.moveTo(q[0] + u * BRUSH, q[1]); x.arc(...q, u * BRUSH, 0, TAU); } x.clip(); }
      x.fillStyle = c.wash; x.fillRect(0, 0, w, h); x.beginPath(); for (const m of MID) { const q = P(m); x.moveTo(q[0] + u / 2, q[1]); x.arc(...q, u / 2, 0, TAU); } x.globalAlpha = .5; x.fillStyle = c.red; x.fill("evenodd"); x.restore();
      const V = VERT.map(P), p = P(st.p), g = signs(st.p); poly(x, V, null, c.ink, 2); V.forEach(v => seg(x, p, v, c.sub, 1.1, [4, 4]));
      MID.forEach((m, i) => { const q = P(m), n = g[i] < 0; dot(x, q, 11, n ? c.red : c.paper, n ? c.red : c.sub); txt(x, n ? "−" : "＋", [q[0], q[1] + 1], n ? c.paper : c.ink, { a: "center", b: 1, s: 14 }); });
      V.forEach((v, i) => txt(x, "ABCD"[i], [v[0] + (i % 3 ? 13 : -13), v[1] + (i < 2 ? 12 : -12)], c.ink, { a: "center", b: 1, s: 16, halo: c.paper }));
      dot(x, p, 7, c.noki, c.paper); txt(x, "P", [p[0] + (p[0] > w - 26 ? -15 : 15), p[1] + (p[1] < 20 ? 12 : -12)], c.noki, { a: "center", b: 1, s: 16, halo: c.paper }); },
    read(st) { const n = signs(st.p).filter(v => v < 0).length; return `辺の印は両端への内積の符号　負は ${n} 個 → 積は${n % 2 ? "負" : "正"}`; } });
};
FIG_TASKS.g21 = ["P で平面をこすり、積が負になる所（赤）を塗り出す", "赤い所の境目は、どんな線でできているか"];

/* g22: 正接の和が 4 のまま動く三角形と外接円 */
FIGS.g22 = host => {
  const at = X => { const y = 4 * X * (1 - X), k = (X * X - X + y * y) / (2 * y); return { y, k, R: Math.hypot(.5, k) }; };
  const go = (st, v) => { v = Math.max(.03, Math.min(.97, v)); const a = Math.round(Math.min(st.x, v) * 100), b = Math.round(Math.max(st.x, v) * 100); for (let i = a; i <= b; i++) { st.seen[i] = 1; const R = at(i / 100).R; st.mn = Math.min(st.mn, R); st.mx = Math.max(st.mx, R); } st.x = v; };
  const init = { x: .3, seen: Array(101).fill(0), mn: 9, mx: 0 }; go(init, .3);
  return make(host, { id: "g22", label: "正接の和が4の三角形ABCと、その外接円", h: 340, state: init,
    drag(st, e) { const s = Math.min(e.w / 1.36, e.h / 1.9); go(st, (e.x - e.w / 2) / s + .5); },
    controls: [{ id: "x", label: "A を動かす", min: .03, max: .97, step: .01, fmt: () => "", on: st => { const v = st.x; st.x = st.last ?? v; go(st, v); st.last = v; } }, { type: "button", label: "記録を消す", act: st => { st.seen.fill(0); st.mn = 9; st.mx = 0; go(st, st.x); } }],
    draw(x, w, h, st, c) { st.last = st.x;
      const s = Math.min(w / 1.36, h / 1.9), P = (X, Y) => [w / 2 + s * (X - .5), h * .61 - s * Y], { y, k, R } = at(st.x), A = P(st.x, y), B = P(0, 0), C = P(1, 0), O = P(.5, k);
      path(x, st.seen.map((v, i) => v && i > 1 && i < 99 ? P(i / 100, at(i / 100).y) : null), c.red, 2, [2, 5]);
      dot(x, O, s * R, c.fill); x.beginPath(); x.arc(...O, s * R, 0, TAU); x.strokeStyle = c.noki; x.lineWidth = 2; x.stroke();
      poly(x, [A, B, C], c.wash, c.ink, 2.2); seg(x, O, B, c.noki, 1.5, [5, 4]); const m = [(O[0] + B[0]) / 2, (O[1] + B[1]) / 2]; txt(x, "R", [m[0] + 4, m[1] + (k > .1 ? -11 : k < -.02 ? 13 : -11)], c.noki, { a: "center", b: 1, s: 15, halo: c.wash });
      ["R の記録", "最小 " + f(st.mn, 3), "最大 " + f(st.mx, 3)].forEach((t, i) => txt(x, t, [2, 12 + 19 * i], i ? c.ink : c.sub));
      dot(x, O, 4, c.noki, c.paper); dot(x, A, 8, c.red, c.paper); [B, C].forEach(p => dot(x, p, 4, c.ink));
      txt(x, "B", [B[0] - 14, B[1] + 13], c.ink, { a: "center", b: 1, s: 16, halo: c.paper }); txt(x, "C", [C[0] + 14, C[1] + 13], c.ink, { a: "center", b: 1, s: 16, halo: c.paper }); txt(x, "A", [A[0] + (st.x < .5 ? -14 : 14), A[1] - 13], c.ink, { a: "center", b: 1, s: 16, halo: c.paper }); },
    read(st) { return `tan B = ${f(4 * (1 - st.x), 2)}　tan C = ${f(4 * st.x, 2)}　R = ${f(at(st.x).R, 3)}`; } });
};
FIG_TASKS.g22 = ["A を左右に動かし、R の最小と最大の記録を作る", "R が最小のとき、円の中心は三角形のどこにあるか"];

PROBLEMS.push(
{ id: "s21", field: "空間図形", title: "立方体の 2 つの影", scope: "文理共通", min: 35, lv: 3, fig: "s21",
  st: R`互いに垂直な 2 つの平面 $\alpha,\ \beta$ と、1 辺の長さが 1 の立方体がある。立方体の $\alpha$ への正射影（$\alpha$ に垂直な光による影）の面積を $S$、$\beta$ への正射影の面積を $T$ とする。立方体の向きを自由に変えるとき、$S+T$ の最大値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`立方体の辺を座標軸に合わせて固定し、2 つの光の向きを単位ベクトルの成分で表す`, ok: 1, why: R`立方体を回すかわりに、互いに垂直な 2 つの光を動かします。影の面積は、光の向きの成分だけで書けます。` },
    { t: R`$S$ の最大値と $T$ の最大値を別々に求めて足す`, c: "eq", why: R`$S$ が最大になる向きと $T$ が最大になる向きが、同時に実現するとは限りません。2 つの光は互いに垂直、という条件でつながっています。` },
    { t: R`立方体の回転を 3 つの角で表し、$S+T$ を 3 変数の関数として調べる`, c: "fix", why: R`間違いではありませんが、絶対値のついた三角関数が 6 つ並び、増減を調べきれません。変数を増やさない表し方を先に探します。` },
    { t: R`1 つの辺を $\alpha$ と $\beta$ の両方に平行に置き、$45^\circ$ 傾けた形が最大だと考える`, c: "ground", why: R`左右対称な、整った置き方です。しかし、対称であることは最大である理由になりません。このときの和は $2\sqrt2=2.82\cdots$ で、もっと大きくできます。` } ] },
  key: { q: R`立方体の 3 方向の辺に平行に座標軸をとり、$\alpha$ に垂直な単位ベクトルを $\vec u=(a_1,a_2,a_3)$ とする。$S$ を表す式は？`, opts: [
    { t: R`$|a_1|+|a_2|+|a_3|$`, ok: 1, why: R`光が当たるのは、向かい合う面の組それぞれから 1 面ずつです。面積 1 の面の影は、法線と光のなす角の余弦の絶対値だけの面積になります。` },
    { t: R`$2(|a_1|+|a_2|+|a_3|)$`, c: "trans", why: R`6 つの面の影をすべて足しています。光の当たる側の 3 面だけで影全体が一度ずつ覆われ、裏側の 3 面の影はそれに重なります。` },
    { t: R`$a_1+a_2+a_3$`, c: "case", why: R`成分は負にもなります。$\vec u=\left(\frac1{\sqrt2},-\frac1{\sqrt2},0\right)$ を入れると 0 になり、影の面積に合いません。` },
    { t: R`$\sqrt{1-a_1^2}+\sqrt{1-a_2^2}+\sqrt{1-a_3^2}$`, c: "trans", why: R`これは、3 方向の辺の影の長さの和です。求めるのは面の影の面積なので、面の法線と光のなす角を使います。` } ] },
  calc: [
    { q: R`$S$ だけを考えたとき、その最大値は？`, ans: "sqrt(3)", hint: R`$a_1^2+a_2^2+a_3^2=1$ のもとで、$|a_1|+|a_2|+|a_3|$ を大きくします。`,
      traps: [["3", R`3 つの成分が同時に 1 になることはありません。2 乗の和は 1 です。`, "eq"], ["sqrt(2)", R`$a_3=0$ の場合だけを見ています。3 つの成分を全部使うと、もっと大きくなります。`, "case"]], after: R`$|a_1|=|a_2|=|a_3|=\frac1{\sqrt3}$、つまり光が立方体の対角線に平行なときです。$T$ も同時にこうなれるかが、次の問題です。` },
    { q: R`立方体の 3 方向の辺に平行な座標軸で、$\alpha,\ \beta$ に垂直な単位ベクトルを $\vec u=(a_1,a_2,a_3),\ \vec v=(b_1,b_2,b_3)$ とする。$a_1b_1\ge0,\ a_2b_2\ge0,\ a_3b_3\le0$ の場合、$|a_1|+|b_1|+|a_2|+|b_2|$ の最大値は？`, ans: "2", hint: R`符号がそろっているので $|a_1+b_1|+|a_2+b_2|$ と書けます。$\vec u\perp\vec v$ から $|\vec u+\vec v|^2=2$ です。`,
      traps: [["sqrt(2)", R`$|\vec u+\vec v|=\sqrt2$ をそのまま答えていませんか。2 つの成分の絶対値の和は、ベクトルの長さより大きくなれます。`, "alg"], ["2*sqrt(2)", R`$|\vec u+\vec v|\le|\vec u|+|\vec v|=2$ と見積もっています。$\vec u\perp\vec v$ を使うと $|\vec u+\vec v|=\sqrt2$ と決まります。`, "trans"], ["4", R`4 つの成分が同時に 1 になることはありません。`, "eq"]], after: R`$(|a_1+b_1|+|a_2+b_2|)^2\le2\{(a_1+b_1)^2+(a_2+b_2)^2\}\le2\cdot2=4$ です。` },
    { q: R`$S+T$ の最大値は？`, ans: "2+sqrt(2)", hint: R`残りは $|a_3|+|b_3|=|a_3-b_3|$ です。$|\vec u-\vec v|^2$ も 2 になります。`,
      traps: [["2*sqrt(3)", R`$S$ と $T$ がどちらも $\sqrt3$ になるには、立方体の 2 本の対角線が垂直でなければなりません。実際には垂直ではありません。`, "eq"], ["sqrt(6)", R`3 つの成分すべてで $|a_i|+|b_i|=|a_i+b_i|$ としています。$\vec u\cdot\vec v=0$ なので、符号が食い違う成分があります。`, "case"], ["2*sqrt(2)", R`1 辺を $\alpha,\beta$ の両方に平行にして、$45^\circ$ 傾けたときの値です。もっと大きくできます。`, "ground"]], after: R`$2+\sqrt2=3.414\cdots$ です。別々の最大値を足した $2\sqrt3=3.464\cdots$ には届きません。` } ],
  hole: { lines: [
    { t: R`立方体の 3 方向の辺に平行に座標軸をとり、$\alpha,\ \beta$ に垂直な単位ベクトルを $\vec u=(a_1,a_2,a_3),\ \vec v=(b_1,b_2,b_3)$ とする。$\alpha\perp\beta$ より $\vec u\cdot\vec v=0$ である。`, why: "立方体を固定して光の向きを動かす設定です。2 つの平面が垂直という条件も式にできています。" },
    { t: R`立方体は凸だから、光の当たる側の面（向かい合う面の各組から 1 つずつ。光に平行な面の影は面積 0 なので、どちらを数えてもよい）の影は、影全体を重なりなく覆う。面積 1 の面の影の面積は、面の法線と光のなす角の余弦の絶対値だから、$S=|a_1|+|a_2|+|a_3|,\ T=|b_1|+|b_2|+|b_3|$ である。`, why: "光に平行な面は影の面積が 0 なので、この式に含めても値は変わりません。" },
    { t: R`座標軸の向きを逆にしても $S,\ T$ は変わらないから、$a_1,a_2,a_3,b_1,b_2,b_3$ はすべて 0 以上としてよい。`, bad: 1 },
    { t: R`このとき $S+T=(a_1+b_1)+(a_2+b_2)+(a_3+b_3)\le\sqrt3\,|\vec u+\vec v|=\sqrt3\cdot\sqrt2=\sqrt6$ である。`, why: R`成分がすべて 0 以上であれば、この変形とコーシー・シュワルツの不等式の使い方は正しいです。穴はもっと前にあります。` } ],
    c: "case", fix: R`軸の向きを逆にすると、$\vec u$ と $\vec v$ の同じ番号の成分の符号が同時に変わります。$\vec u$ の成分をすべて 0 以上にはできますが、$\vec v$ の符号までは選べません。$a_1b_1+a_2b_2+a_3b_3=0$ なので、3 つの積がすべて 0 でない限り、負の積が必ずあります。実際、$\vec u=\left(\frac1{\sqrt2},\frac1{\sqrt2},0\right),\ \vec v=\left(\frac1{\sqrt2},-\frac1{\sqrt2},0\right)$ のとき $S+T=2\sqrt2$ で、$\sqrt6$ を超えます。符号が食い違う成分では $|a_i|+|b_i|=|a_i-b_i|$ を使います。` },
  model: [
    R`立方体を固定し、$\alpha,\ \beta$ のほうを動かして考える。立方体の 3 方向の辺に平行に $x,y,z$ 軸をとり、$\alpha,\ \beta$ に垂直な単位ベクトルをそれぞれ $\vec u=(a_1,a_2,a_3),\ \vec v=(b_1,b_2,b_3)$ とする。立方体の向きを自由に変えることは、$|\vec u|=|\vec v|=1,\ \vec u\cdot\vec v=0$ をみたす $\vec u,\vec v$ を自由に選ぶことと同じである。`,
    R`**影の面積** 立方体は凸だから、立方体の内部を通って $\alpha$ に垂直に進む光線は、辺や頂点に当たるものを除くと、光の当たる側の面のうちちょうど 1 つを通って立方体に入る。光の当たる側の面は、$x$ 軸、$y$ 軸、$z$ 軸に垂直な面の組からそれぞれ 1 つずつである（光に平行な面の影は面積 0 なので、どちらを数えてもよい）。辺や頂点に当たる光線がつくる影の面積は 0 だから、影の面積はこの 3 つの面の影の面積の和である。面積 1 の面の影の面積は、面の法線と光のなす角の余弦の絶対値に等しく、順に $|a_1|,|a_2|,|a_3|$ である。よって $S=|a_1|+|a_2|+|a_3|$。同様に $T=|b_1|+|b_2|+|b_3|$。`,
    R`**符号の整理** $a_1b_1+a_2b_2+a_3b_3=0$ である。3 つの積の中には、0 以上のものが 2 つ以上あるか、0 以下のものが 2 つ以上ある。$\vec v$ を $-\vec v$ にかえても条件と $T$ は変わらず、積の符号はすべて逆になるから、0 以上のものが 2 つ以上あるとしてよい。軸の番号をつけかえて $a_1b_1\ge0,\ a_2b_2\ge0$ とすると、$a_3b_3=-(a_1b_1+a_2b_2)\le0$ である。`,
    R`$ab\ge0$ のとき $|a|+|b|=|a+b|$、$ab\le0$ のとき $|a|+|b|=|a-b|$ だから、$S+T=|a_1+b_1|+|a_2+b_2|+|a_3-b_3|$。`,
    R`**上からの評価** $\vec u\cdot\vec v=0$ より $|\vec u+\vec v|^2=|\vec u-\vec v|^2=1+1=2$。実数 $p,q$ について $(p+q)^2\le2(p^2+q^2)$ だから、$(|a_1+b_1|+|a_2+b_2|)^2\le2\{(a_1+b_1)^2+(a_2+b_2)^2\}\le2|\vec u+\vec v|^2=4$。また $|a_3-b_3|\le|\vec u-\vec v|=\sqrt2$。よって $S+T\le2+\sqrt2$。`,
    R`**等号の成立** $\vec u=\left(\dfrac12,\dfrac12,\dfrac{\sqrt2}2\right),\ \vec v=\left(\dfrac12,\dfrac12,-\dfrac{\sqrt2}2\right)$ とすると、$|\vec u|^2=|\vec v|^2=\dfrac14+\dfrac14+\dfrac12=1,\ \vec u\cdot\vec v=\dfrac14+\dfrac14-\dfrac12=0$ をみたし、$S=T=1+\dfrac{\sqrt2}2$ だから $S+T=2+\sqrt2$ となる。`,
    R`したがって、$S+T$ の最大値は $2+\sqrt2$。` ],
  note: R`最大のとき、2 つの影の面積はどちらも $1+\frac{\sqrt2}2=1.707\cdots$ で、1 つだけなら出せる最大値 $\sqrt3=1.732\cdots$ より少し小さくなります。片方を $\sqrt3$ にすると、もう片方は $\frac{2\sqrt6}3=1.632\cdots$ までしか大きくできず、和は $3.365\cdots$ にとどまります。最大のとき、立方体の 1 方向の辺は $\alpha,\ \beta$ のどちらとも $45^\circ$ をなし、$\alpha$ と $\beta$ の交線は面の対角線に平行です。` },

{ id: "g21", field: "平面図形", title: "4 つの内積の積が負になる点", scope: "文理共通", min: 20, lv: 2, fig: "g21",
  st: R`1 辺の長さが 1 の正方形 ABCD がある。この正方形を含む平面上の点 P のうち、4 つの内積 $\overrightarrow{PA}\cdot\overrightarrow{PB},\ \overrightarrow{PB}\cdot\overrightarrow{PC},\ \overrightarrow{PC}\cdot\overrightarrow{PD},\ \overrightarrow{PD}\cdot\overrightarrow{PA}$ の積が負となるもの全体がつくる図形の面積を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: "内積 1 つずつについて負になる範囲を求め、負の個数が奇数になる所を調べる", ok: 1, why: "積の符号は、負の因数の個数だけで決まります。内積 1 つの符号なら、図形として読めます。" },
    { t: R`$P(x,y)$ とおいて 4 つの内積を $x,y$ で表し、積を展開して符号を調べる`, c: "fix", why: "座標でおくのは間違いではありません。ただし展開すると 8 次式になり、符号が読めなくなります。掛ける前に、因数の符号を 1 つずつ調べます。" },
    { t: "積が負だから、4 つの内積がすべて負になる範囲を求める", c: "case", why: "負の数を 4 つ掛けると正になります。積が負になるのは、負の個数が奇数のときです。" },
    { t: "P は正方形の内部にあるとして、角 APB などの大きさを調べる", c: "case", why: "P は平面全体を動きます。正方形の外にも、内積が負になる点があります。" } ] },
  key: { q: R`$\overrightarrow{PA}\cdot\overrightarrow{PB}<0$ となるのは、P がどこにあるとき？`, opts: [
    { t: "辺 AB を直径とする円の内部", ok: 1, why: R`AB の中点を M とすると、$\overrightarrow{PA}\cdot\overrightarrow{PB}=|\overrightarrow{PM}|^2-\frac14$ です。負になるのは $PM<\frac12$ のときです。` },
    { t: "辺 AB を直径とする円の内部のうち、正方形の側の半分", c: "case", why: R`直線 AB のどちら側でも、$PM<\frac12$ なら内積は負です。P は正方形の外にも動けます。` },
    { t: "辺 AB の中点を中心とする半径 1 の円の内部", c: "alg", why: R`$|\overrightarrow{PM}|^2<|\overrightarrow{MA}|^2=\frac14$ なので、半径は $\frac12$ です。` },
    { t: "辺 AB を直径とする円の外部", c: "trans", why: "円の外部では角 APB が鋭角になるか、P が直線 AB 上で A, B の外側にあるので、内積は正です。" } ] },
  calc: [
    { q: R`$\overrightarrow{PA}\cdot\overrightarrow{PB}<0$ をみたす点 P 全体がつくる図形の面積は？`, ans: "pi/4", hint: "辺 AB を直径とする円の内部です。直径が 1 です。",
      traps: [["pi", R`半径を 1 としています。AB は直径なので、半径は $\frac12$ です。`, "alg"], ["pi/8", "正方形の側の半円だけを数えています。正方形の外側の半円も条件をみたします。", "case"]], after: "ほかの 3 つの内積についても、対応する辺を直径とする、同じ大きさの円の内部になります。" },
    { q: "辺 AB を直径とする円と、辺 BC を直径とする円の共通部分の面積は？", ans: "pi/8-1/4", hint: R`2 つの円は、頂点 B と正方形の中心で交わります。共通部分は、半径 $\frac12$、中心角 $90^\circ$ の弓形 2 つに分かれます。`,
      traps: [["pi/16-1/8", "弓形 1 つ分の面積です。共通部分は、弦の両側に弓形が 1 つずつあります。", "case"], ["pi/8-1/8", "直角二等辺三角形を 1 つしか引いていません。扇形 2 つから、三角形 2 つを引きます。", "alg"], ["pi/2-1", R`半径を 1 として計算しています。半径は $\frac12$ です。`, "alg"]], after: R`$2\left(\dfrac14\cdot\pi\cdot\dfrac14-\dfrac12\cdot\dfrac14\right)=\dfrac\pi8-\dfrac14$ です。この部分では内積が 2 つ負になり、積は正です。` },
    { q: "求める面積は？", ans: "2", hint: "円 1 つの内部から、両どなりの円との共通部分 2 つを除き、4 倍します。",
      traps: [["pi/2+1", "負の内積が 1 つ以上ある範囲（4 つの円を合わせた図形）の面積です。負が 2 つの所では、積は正になります。", "case"], ["pi", "4 つの円の面積をそのまま足しています。重なった部分では積が正になるので、除きます。", "case"], ["2-pi/2", "正方形の内部だけの面積です。正方形の外側にも条件をみたす点があります。", "case"]], after: R`$4\left\{\dfrac\pi4-2\left(\dfrac\pi8-\dfrac14\right)\right\}=2$ です。$\pi$ が消えます。` } ],
  hole: { lines: [
    { t: R`辺 AB, BC, CD, DA の中点を順に $M_1,M_2,M_3,M_4$ とし、$M_i$ を中心とする半径 $\frac12$ の円の内部を $D_i$ とする。$\overrightarrow{PA}\cdot\overrightarrow{PB}=(\overrightarrow{PM_1}+\overrightarrow{M_1A})\cdot(\overrightarrow{PM_1}-\overrightarrow{M_1A})=|\overrightarrow{PM_1}|^2-\frac14$ だから、これが負となるのは P が $D_1$ に属するときである。ほかの 3 つの内積と $D_2,D_3,D_4$ についても同様である。`, why: R`$\overrightarrow{M_1B}=-\overrightarrow{M_1A}$ を使った、正しい変形です。` },
    { t: R`4 つの内積の積が負となるのは、負の内積が 1 つだけのときだから、P が $D_1,D_2,D_3,D_4$ のうち 1 つだけに属し、どの円周上にもないときである。`, bad: 1 },
    { t: R`$D_1$ と $D_2$ の境界の円は、B と正方形の中心 O で交わる。$M_1BM_2O$ は 1 辺 $\frac12$ の正方形だから、弦 BO の中心角はどちらの円でも $90^\circ$ であり、$D_1$ と $D_2$ の共通部分の面積は $2\left(\frac\pi{16}-\frac18\right)=\frac\pi8-\frac14$ である。となり合うほかの 3 組も同じである。`, why: "扇形から直角二等辺三角形を引いた弓形が 2 つです。計算も正しいです。" },
    { t: R`$M_1M_3=M_2M_4=1$ は半径の和に等しいから、$D_1$ と $D_3$、$D_2$ と $D_4$ は共通の点をもたない。よって $D_1$ だけに属する部分の面積は $\frac\pi4-2\left(\frac\pi8-\frac14\right)=\frac12$ である。`, why: "向かい合う円は外接します。除く 2 つの共通部分が重ならないことも、ここから言えます。" },
    { t: R`$D_2,D_3,D_4$ についても同じで、円周の面積は 0 だから、求める面積は $4\cdot\frac12=2$ である。`, why: "正方形の対称性から、4 つの部分は合同です。" } ],
    c: "case", fix: R`積が負になるのは、負の内積が 1 つのときと 3 つのときです。この行は、3 つの場合に触れずに消しています。$D_1,D_2,D_3,D_4$ から 3 つを選ぶと、向かい合う組 $D_1,D_3$ か $D_2,D_4$ が必ず入ります。向かい合う 2 つは共通の点をもたないので、負が 3 つになることはない、と書いて初めて 1 つの場合だけに絞れます。` },
  model: [
    R`辺 AB, BC, CD, DA の中点を順に $M_1,M_2,M_3,M_4$ とし、$M_i$ を中心とする半径 $\dfrac12$ の円の内部を $D_i$ とする。$\overrightarrow{M_1B}=-\overrightarrow{M_1A}$ だから、$\overrightarrow{PA}\cdot\overrightarrow{PB}=(\overrightarrow{PM_1}+\overrightarrow{M_1A})\cdot(\overrightarrow{PM_1}-\overrightarrow{M_1A})=|\overrightarrow{PM_1}|^2-\dfrac14$。`,
    R`よって $\overrightarrow{PA}\cdot\overrightarrow{PB}$ は、P が $D_1$ に属するとき負、その円周上で 0、円の外部で正である。同様に、$\overrightarrow{PB}\cdot\overrightarrow{PC},\ \overrightarrow{PC}\cdot\overrightarrow{PD},\ \overrightarrow{PD}\cdot\overrightarrow{PA}$ が負となるのは、それぞれ P が $D_2,D_3,D_4$ に属するときである。`,
    R`**負の内積の個数** 積が負となるのは、どの内積も 0 でなく、負の内積が 1 つまたは 3 つのときである。$M_1M_3=M_2M_4=1$ は半径の和 $\dfrac12+\dfrac12$ に等しいから、$D_1$ と $D_3$、$D_2$ と $D_4$ はそれぞれ共通の点をもたない。$D_1,D_2,D_3,D_4$ から 3 つを選ぶと、このどちらかの組が必ず含まれるので、負の内積が 3 つになることはない。`,
    R`したがって求める図形は、$D_1,D_2,D_3,D_4$ のうちちょうど 1 つに属し、どの円周上にもない点の全体である。円周の面積は 0 だから、面積を求めるときには円周を考えなくてよい。`,
    R`**となり合う円の共通部分** 正方形の中心を O とすると $M_1B=M_1O=M_2B=M_2O=\dfrac12$ だから、$D_1,D_2$ の境界の円は B と O で交わる。$M_1BM_2O$ は 1 辺 $\dfrac12$ の正方形なので、弦 BO に対する中心角はどちらの円でも $90^\circ$ である。共通部分は弦 BO で 2 つの合同な弓形に分かれ、面積は $2\left(\dfrac14\cdot\dfrac\pi4-\dfrac12\cdot\dfrac14\right)=\dfrac\pi8-\dfrac14$。となり合うほかの 3 組も同じである。`,
    R`**面積** $D_1$ のうち $D_2$ にも $D_4$ にも属さない部分を考える。$D_2$ と $D_4$ は共通の点をもたないから、除く 2 つの共通部分は重ならず、面積は $\dfrac\pi4-2\left(\dfrac\pi8-\dfrac14\right)=\dfrac12$。$D_2,D_3,D_4$ についても同じだから、求める面積は $4\cdot\dfrac12=2$。` ],
  note: R`正方形の中心を原点、辺を座標軸に平行にとり、$r^2=x^2+y^2$ とすると、4 つの内積は $r^2+y,\ r^2-x,\ r^2-y,\ r^2+x$ です。積は $(r^4-x^2)(r^4-y^2)$ とまとまり、負になる条件は「$r^2$ が $|x|$ と $|y|$ の間にある」と読めます。展開せずに 2 つずつ組にすれば、座標でも解けます。` },

{ id: "g22", field: "平面図形", title: "正接の和が 4 の三角形", scope: "文理共通", min: 25, lv: 2, fig: "g22",
  st: R`三角形 ABC が、$BC=1,\ \tan B+\tan C=4$ をみたしながら動く。この三角形の外接円の半径 $R$ のとりうる値の範囲を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$R$ を $\sin A$ で表し、$\sin A$ を $\tan B\tan C$ だけの式に直して、その値の範囲を調べる`, ok: 1, why: R`正弦定理から $R$ は $\sin A$ だけで決まります。$\tan B$ と $\tan C$ は和が一定なので、動くものは積 1 つにまとまります。` },
    { t: R`$\tan B=p,\ \tan C=4-p$ とおき、$R$ を $p$ で表して微分する`, c: "fix", why: R`間違いではありませんが、根号の中が $p$ の 4 次式になります。$p(4-p)$ をひとまとまりと見れば、2 次式で済みます。` },
    { t: R`$R=\dfrac1{2\sin A}$ で、$A$ を $180^\circ$ に近づけると $\sin A$ は 0 に近づくから、$R$ はいくらでも大きくなると考える`, c: "dom", why: R`$A$ が $180^\circ$ に近づくと、$B$ も $C$ も $0^\circ$ に近づき、$\tan B+\tan C=4$ をみたせません。$A$ が動ける範囲を先に調べます。` },
    { t: R`条件が $B$ と $C$ について対称だから、$B=C$ のとき $R$ が最小になると考える`, c: "ground", why: R`対称な条件でも、$B=C$ で最小になるとは限りません。最大になることも、どちらでもないこともあります。` } ] },
  key: { q: R`$t=\tan B\tan C$ とおく。$\dfrac{\cos A}{\sin A}$ を $t$ で表すと？`, opts: [
    { t: R`$\dfrac{t-1}4$`, ok: 1, why: R`$\sin A=\sin(B+C)=4\cos B\cos C$、$\cos A=-\cos(B+C)=(t-1)\cos B\cos C$ です。$A=90^\circ$ のときも使えます。` },
    { t: R`$\dfrac{1-t}4$`, c: "alg", why: R`$\cos A=\cos\{180^\circ-(B+C)\}=-\cos(B+C)$ のマイナスを落としています。` },
    { t: R`$-\dfrac{t+1}4$`, c: "alg", why: R`$\cos(B+C)=\cos B\cos C-\sin B\sin C$ です。加法定理の符号が逆になっています。` },
    { t: R`$\dfrac4{t-1}$`, c: "trans", why: R`それは $\tan A$ です。分母と分子が逆で、$t=1$、つまり $A=90^\circ$ のときに使えません。` } ] },
  calc: [
    { q: R`$t=\tan B\tan C$ の最大値は？`, ans: "4", hint: R`$\tan B$ と $\tan C$ はどちらも正で、和が 4 です。`,
      traps: [["2", R`それは $t$ が最大になるときの $\tan B$ と $\tan C$ の値です。$t$ は 2 つの積です。`, "trans"], ["16", R`$\tan B\tan C\le(\tan B+\tan C)^2$ と見積もっています。相加・相乗平均では、和を 2 で割ってから 2 乗します。`, "alg"]], after: R`$0<t\le4$ で、この範囲のすべての値をとります。` },
    { q: R`$R$ の最小値は？`, ans: "1/2", hint: R`$\sin A=\dfrac4{\sqrt{16+(t-1)^2}}$ なので、$R=\dfrac{\sqrt{16+(t-1)^2}}8$ です。`,
      traps: [["sqrt(17)/8", R`$t=0$ を入れた値です。$(t-1)^2$ が最小になるのは $t=1$ のときで、これは $0<t\le4$ に入っています。`, "dom"], ["5/8", R`$B=C$ のときの値です。二等辺三角形のとき最小になる、とは限りません。`, "ground"], ["1", R`正弦定理は $\dfrac{BC}{\sin A}=2R$ です。2 を忘れています。`, "alg"]], after: R`$t=1$、つまり $A=90^\circ$ のときです。このとき BC が外接円の直径になります。` },
    { q: R`$R$ の最大値は？`, ans: "5/8", hint: R`$0<t\le4$ のとき、$(t-1)^2$ の最大値を求めます。`,
      traps: [["sqrt(17)/8", R`$t$ を 0 に近づけたときの値です。反対側の端 $t=4$ のほうが、$(t-1)^2$ は大きくなります。`, "case"], ["5/4", R`それは $2R$ の値です。`, "alg"]], after: R`$t=4$、つまり $\tan B=\tan C=2$ の二等辺三角形のときです。$\sqrt{16+9}=5$ となります。` } ],
  hole: { lines: [
    { t: R`$\tan B+\tan C=4>0$ だから、$\tan B>0,\ \tan C>0$ である。`, bad: 1 },
    { t: R`$t=\tan B\tan C$ とおくと、相加・相乗平均の関係より $0<t\le\left(\frac{\tan B+\tan C}2\right)^2=4$。逆に $0<t\le4$ のとき、$X^2-4X+t=0$ は判別式が $16-4t\ge0$ で、解の和 4、積 $t$ がともに正だから、正の解だけをもつ（重解を含む）。その 2 つの解を正接とする鋭角 $B,\ C$ をとれば、$B+C<180^\circ$ だから、条件をみたす三角形ができる。よって $t$ は $0<t\le4$ の値をすべてとる。`, why: R`$t$ の範囲を出すだけでなく、範囲のどの値でも実際に三角形ができることまで確かめています。` },
    { t: R`$\sin A=\sin(B+C)=4\cos B\cos C,\ \cos A=-\cos(B+C)=(t-1)\cos B\cos C$ である。$\sin^2A+\cos^2A=1$ と $\sin A>0$ より、$\sin A=\frac4{\sqrt{16+(t-1)^2}}$ である。`, why: R`$\sin^2A+\cos^2A=1$ から $\cos^2B\cos^2C=\frac1{16+(t-1)^2}$ が出ます。` },
    { t: R`正弦定理より $R=\frac1{2\sin A}=\frac{\sqrt{16+(t-1)^2}}8$ である。$0<t\le4$ のとき $(t-1)^2$ のとりうる値の範囲は $0\le(t-1)^2\le9$ だから、$\frac12\le R\le\frac58$ である。`, why: R`$t=1$ で 0、$t=4$ で 9 です。$t$ が 1 から 4 まで動くと、その間の値もすべてとります。` } ],
    c: "ground", fix: R`和が正というだけでは、両方が正とは言えません。$5+(-1)=4$ のように、一方が負でも和は 4 になれます。結論は正しいのですが、三角形の内角であることを使う必要があります。もし $C$ が鈍角なら $0^\circ<B<180^\circ-C<90^\circ$ なので、$\tan B<\tan(180^\circ-C)=-\tan C$ となり、$\tan B+\tan C<0$ で矛盾します。$B$ が鈍角の場合も同じです。` },
  model: [
    R`**B, C は鋭角** $\tan B,\tan C$ が定まるから $B\ne90^\circ,\ C\ne90^\circ$ である。$C$ が鈍角とすると、$0^\circ<B<180^\circ-C<90^\circ$ より $\tan B<\tan(180^\circ-C)=-\tan C$ となり、$\tan B+\tan C<0$ で条件に反する。$B$ が鈍角の場合も同様である。よって $B,\ C$ は鋭角で、$\tan B>0,\ \tan C>0$。`,
    R`**積の範囲** $t=\tan B\tan C$ とおく。$t>0$ であり、相加・相乗平均の関係より $t\le\left(\dfrac{\tan B+\tan C}2\right)^2=4$。逆に $0<t\le4$ のとき、$X^2-4X+t=0$ は判別式が $16-4t\ge0$ で、解の和 4、積 $t$ がともに正だから、正の解だけをもつ（重解を含む）。その 2 つの解を正接とする鋭角 $B,\ C$ をとると $B+C<180^\circ$ だから、$BC=1$ として条件をみたす三角形ができる。よって $t$ のとりうる値の範囲は $0<t\le4$。`,
    R`**$\sin A$ を $t$ で表す** $A=180^\circ-(B+C)$ より、$\sin A=\sin(B+C)=\cos B\cos C(\tan B+\tan C)=4\cos B\cos C$、$\cos A=-\cos(B+C)=\cos B\cos C(\tan B\tan C-1)=(t-1)\cos B\cos C$。$\sin^2A+\cos^2A=1$ より $\cos^2B\cos^2C\{16+(t-1)^2\}=1$ で、$\cos B\cos C>0$ だから $\sin A=\dfrac4{\sqrt{16+(t-1)^2}}$。`,
    R`**$R$ の範囲** 正弦定理より $2R=\dfrac{BC}{\sin A}=\dfrac1{\sin A}$ だから、$R=\dfrac{\sqrt{16+(t-1)^2}}8$。$0<t\le4$ のとき $-1<t-1\le3$ だから、$(t-1)^2$ のとりうる値の範囲は $0\le(t-1)^2\le9$ である。`,
    R`したがって $\dfrac12\le R\le\dfrac58$。左の等号は $t=1$（$A=90^\circ$）、右の等号は $t=4$（$\tan B=\tan C=2$）のとき成り立つ。` ],
  note: R`別解：$B(0,0),\ C(1,0),\ A(x,y)\ (y>0)$ とおくと、条件は $\frac yx+\frac y{1-x}=4$、つまり $y=4x(1-x)\ (0<x<1)$ となり、A は放物線の上を動きます。外心を $\left(\frac12,k\right)$ とすると $k=2x(1-x)-\frac18$ なので、$-\frac18<k\le\frac38$ と $R^2=\frac14+k^2$ から同じ範囲が出ます。` }
);
}
