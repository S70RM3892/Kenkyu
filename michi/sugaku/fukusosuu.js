/* 数学II・数学C 複素数平面（虚数単位と四則をふくむ）。問題と図はすべて自作。計算の確かめは review/michi-sugaku-fukusosuu.md */
{
const R = String.raw, { make, seg, poly, path, dot, txt } = FIGS.kit, TAU = 2 * Math.PI, PI = Math.PI;
const num = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d || 0).replace("-", "−");
/* 複素数 [実部, 虚部] の計算と、文字への直し方 */
const mul = (p, q) => [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]], div = (p, q) => { const d = q[0] ** 2 + q[1] ** 2; return [(p[0] * q[0] + p[1] * q[1]) / d, (p[1] * q[0] - p[0] * q[1]) / d]; }, abs = p => Math.hypot(...p), pol = (r, t) => [r * Math.cos(t), r * Math.sin(t)];
const cx = p => { const a = num(p[0]), b = num(Math.abs(p[1])), I = b === "1" ? "i" : b + "i"; return b === "0" ? a : a === "0" ? (p[1] < 0 ? "−" : "") + I : `${a}${p[1] < 0 ? "−" : "＋"}${I}`; };
/* 縦と横の 1 目盛りが同じ長さの平面。box = [左, 右, 下, 上] が必ず入る大きさにする */
const field = (w, h, [l, r, b, t]) => { const u = Math.min(w / (r - l), h / (t - b)), ox = w / 2 - (l + r) / 2 * u, oy = h / 2 + (b + t) / 2 * u; return { u, P: ([x, y]) => [ox + x * u, oy - y * u], at: e => [(e.x - ox) / u, (oy - e.y) / u], L: -ox / u, R: (w - ox) / u, B: (oy - h) / u, T: oy / u }; };
const axes = (x, F, w, h, c) => {
  const [ox, oy] = F.P([0, 0]); x.globalAlpha = .55; for (let i = Math.ceil(F.L); i <= F.R; i++) seg(x, [F.P([i, 0])[0], 0], [F.P([i, 0])[0], h], c.line, .7); for (let j = Math.ceil(F.B); j <= F.T; j++) seg(x, [0, F.P([0, j])[1]], [w, F.P([0, j])[1]], c.line, .7); x.globalAlpha = 1;
  seg(x, [0, oy], [w, oy], c.sub, 1.3); seg(x, [ox, 0], [ox, h], c.sub, 1.3); txt(x, "実軸", [w - 4, oy - 17], c.sub, { a: "right", s: 12, halo: c.paper }); txt(x, "虚軸", [ox - 6, 10], c.sub, { a: "right", s: 12, halo: c.paper }); txt(x, "O", [ox - 11, oy + 12], c.sub, { a: "center", halo: c.paper });
};
const ring = (x, F, a, r, col, wd = 2, dash) => path(x, Array.from({ length: 121 }, (_, i) => F.P([a[0] + r * Math.cos(TAU * i / 120), a[1] + r * Math.sin(TAU * i / 120)])), col, wd, dash);
/* 点の名前。原点から見て外側に置く。上下の端で切れるときは、点の右に置く */
const na = (x, F, p, s, col, c, d = 16) => { const q = F.P(p), l = abs(p) || 1, y = q[1] - p[1] / l * d, cut = y < 10 ? 8 : y > (F.T - F.B) * F.u - 10 ? -8 : 0; txt(x, s, cut ? [q[0] + 26, q[1] + cut] : [q[0] + p[0] / l * d, y], col, { a: "center", b: 1, s: 15, halo: c.paper }); };

/* 節 5：z と α をつまんで、積と商を三角形の形で見る */
FIGS.fukusoSeki = host => {
  const BOX = [-4.4, 4.4, -3.9, 3.9], LIM = { z: [.75, 2.5], a: [.7, 1.6] }, snap = v => Math.round(v * 4) / 4, deg = p => Math.atan2(p[1], p[0]) * 180 / PI;
  return make(host, { id: "fukusoSeki", label: "複素数平面の上の点 z と α、その積か商の点。2 つの三角形はいつも同じ形になる", h: w => Math.min(380, w * .9), state: { k: "x", z: [2, 1], a: [0, 1], who: "z" },
    drag(st, e) {
      const F = field(e.w, e.h, BOX), p = F.at(e), D = q => Math.hypot(q[0] - p[0], q[1] - p[1]); if (e.start) st.who = D(st.a) < D(st.z) ? "a" : "z";
      const [lo, hi] = LIM[st.who], r = abs(p); if (r < .05) return; const k = Math.max(lo + .06, Math.min(hi - .06, r)) / r, q = [snap(p[0] * k), snap(p[1] * k)]; if (abs(q) >= lo - 1e-9 && abs(q) <= hi + 1e-9) st[st.who] = q;
    },
    controls: [{ type: "choice", id: "k", label: "作る点", options: [["x", "積 αz"], ["d", "商 z/α"]] }, { type: "button", label: "α を i にする", act: st => { st.a = [0, 1]; } }],
    draw(x, w, h, st, c) {
      const F = field(w, h, BOX), O = [0, 0], E = [1, 0], X = st.k === "x", W = X ? mul(st.a, st.z) : div(st.z, st.a), big = X ? [O, st.z, W] : [O, W, st.z], P = a => a.map(F.P);
      axes(x, F, w, h, c); ring(x, F, O, 1, c.sub, 1, [3, 4]); poly(x, P(big), c.redfill, c.red, 2); poly(x, P([O, E, st.a]), c.fill, c.noki, 2);
      dot(x, F.P(E), 4.5, c.ink); { const q = F.P(E); txt(x, "1", [q[0] + 4, q[1] + 14], c.ink, { a: "center", b: 1, halo: c.paper }); }
      dot(x, F.P(st.z), 7, c.ink, c.paper); dot(x, F.P(st.a), 7, c.noki, c.paper); dot(x, F.P(W), 7, c.red, c.paper); na(x, F, st.z, "z", c.ink, c); na(x, F, st.a, "α", c.noki, c); na(x, F, W, X ? "αz" : "z/α", c.red, c, 20);
    },
    read(st) { const X = st.k === "x", W = X ? mul(st.a, st.z) : div(st.z, st.a), s = X ? "×" : "÷", A = deg(st.a), Z = deg(st.z), T = X ? Z + A : Z - A; return `z＝${cx(st.z)}、α＝${cx(st.a)}　${X ? "αz" : "z/α"}＝${cx(W)}　絶対値 ${num(abs(st.z))}${s}${num(abs(st.a))}＝${num(abs(W))}　偏角 ${num(Z, 0)}°${X ? "＋" : "−"}${A < 0 ? `(${num(A, 0)}°)` : num(A, 0) + "°"}＝${num(num(Z, 0).replace("−", "-") - (X ? -1 : 1) * num(A, 0).replace("−", "-"), 0)}°`; } });
};
FIG_TASKS.fukusoSeki = ["α を i にしたまま z を動かし、z と積の点が O から見てどんな位置にあるかを見る", "α を動かして、青い三角形と赤い三角形の形を比べる。商に切りかえると、向きがどう変わるかも見る"];

/* 節 7：z、z²、…、zⁿ を並べ、zⁿ が 1 に重なる z を集める。角は 3° きざみで、360 の約数だけを使う */
FIGS.fukusoKon = host => {
  const hit = st => st.r === 1 && st.t * st.n % 360 === 0, mark = st => { if (hit(st)) st.got[st.t] = 1; }, zero = st => { st.got = {}; mark(st); };
  return make(host, { id: "fukusoKon", label: "点 z と、z の 2 乗から n 乗までの点。n 乗が 1 に重なった z の場所に印が残る", h: w => Math.min(370, w * .95), state: { n: 3, was: 3, r: 1, t: 45, got: {} },
    drag(st, e) { const p = field(e.w, e.h, [-2.15, 2.15, -2.15, 2.15]).at(e); if (abs(p) < .1) return; st.t = (Math.round(Math.atan2(p[1], p[0]) * 180 / PI / 3) * 3 + 360) % 360; mark(st); },
    controls: [{ type: "choice", id: "n", label: "何乗するか", options: [[3, "n＝3"], [4, "n＝4"], [5, "n＝5"], [6, "n＝6"]] }, { id: "t", label: "z の偏角", min: 0, max: 357, step: 3, fmt: v => v + "°", on: mark }, { id: "r", label: "z の絶対値", min: .9, max: 1.1, step: .05, fmt: v => num(v), on: st => { st.r = Math.round(st.r * 20) / 20; mark(st); } }],
    draw(x, w, h, st, c) {
      if (st.n !== st.was) { st.was = st.n; zero(st); }
      const F = field(w, h, [-2.15, 2.15, -2.15, 2.15]), a = st.t * PI / 180, Z = Array.from({ length: st.n }, (_, i) => pol(st.r ** (i + 1), a * (i + 1))), G = Object.keys(st.got).map(Number).sort((p, q) => p - q).map(t => pol(1, t * PI / 180));
      axes(x, F, w, h, c); ring(x, F, [0, 0], 1, c.sub, 1.6); if (G.length === st.n) poly(x, G.map(F.P), c.redfill, c.red, 2.2); G.forEach(p => dot(x, F.P(p), 9, c.paper, c.red));
      path(x, [[1, 0], ...Z].map(F.P), c.noki, 1.4, [4, 4]); dot(x, F.P([1, 0]), 5, c.ink); { const q = F.P([1, 0]); txt(x, "1", [q[0] + 12, q[1] + 13], c.ink, { a: "center", b: 1, halo: c.paper }); }
      Z.forEach((p, i) => { const last = i === st.n - 1; dot(x, F.P(p), i && !last ? 4.5 : 6.5, last ? c.red : c.noki, c.paper); if (!i || last && !hit(st)) na(x, F, p, i ? "z^" + st.n : "z", last ? c.red : c.noki, c, 18); });
    },
    read(st) { const k = Object.keys(st.got).length; return `z^${st.n} の絶対値 ${num(st.r ** st.n)}、偏角 ${st.t}°×${st.n}＝${st.t * st.n}°　${hit(st) ? "1 に重なった" : "1 に重ならない"}　見つけた z は ${k} 個`; } });
};
FIG_TASKS.fukusoKon = ["n＝3 のまま z の偏角を動かし、n 乗が 1 に重なる z を全部見つける。見つけた点はどんな形に並ぶか", "z の絶対値を 1.1 や 0.9 に変えて、n 乗が 1 に重ならなくなる理由を見る"];

/* 節 9：z を動かしたときの w の跡。a は本文 1 つめ、b は 1/z、c は (1+z)/(1−z) */
FIGS.fukusoW = host => {
  const N = 72, M = {
    a: { box: [-3.2, 3.2, -1.8, 3.6], z: i => pol(1, TAU * i / N), w: z => [2 * z[0], 2 * z[1] + 1], base: (x, F, col) => ring(x, F, [0, 0], 1, col, 1.6) },
    b: { box: [-2.4, 3.4, -2.6, 2.6], z: i => i === N / 2 ? [0, 0] : [1 + Math.cos(TAU * i / N), Math.sin(TAU * i / N)], w: z => abs(z) < 1e-9 ? null : div([1, 0], z), base: (x, F, col) => ring(x, F, [1, 0], 1, col, 1.6) },
    c: { box: [-2.8, 2.8, -2.6, 2.6], z: i => [0, Math.tan((i - N / 2) / N * PI * .944)], w: z => div([1, z[1]], [1, -z[1]]), base: (x, F, col) => seg(x, F.P([0, F.B]), F.P([0, F.T]), col, 3) } };
  const init = () => { const s = Array(N + 1).fill(0); s[6] = 1; return s; }, visit = (st, j) => { for (let i = Math.min(j, st.i); i <= Math.max(j, st.i); i++) st.seen[i] = 1; st.i = j; };
  return make(host, { id: "fukusoW", label: "青い図形の上を動く点 z と、それにつれて動く点 w。w の通った跡が赤く残る", h: w => Math.min(360, w * .95), state: { m: "a", was: "a", u: 6, i: 6, seen: init() },
    controls: [{ type: "choice", id: "m", label: "w の式", options: [["a", "2z＋i"], ["b", "1/z"], ["c", "(1＋z)/(1−z)"]] }, { id: "u", label: "z を動かす", min: 0, max: N, step: 1, fmt: v => Math.round(v / N * 100) + "%", on: st => visit(st, st.u) },
      { type: "button", label: "最後までえがく", act: st => { st.seen.fill(1); } }, { type: "button", label: "跡を消す", act: st => { st.seen.fill(0); st.seen[st.i] = 1; } }],
    draw(x, w, h, st, c) {
      if (st.m !== st.was) { st.was = st.m; st.seen.fill(0); st.seen[st.i] = 1; }
      const g = M[st.m], F = field(w, h, g.box), z = g.z(st.i), W = g.w(z), all = st.seen.every(Boolean); axes(x, F, w, h, c); g.base(x, F, c.noki);
      for (let i = 1; i <= N; i++) { const p = g.w(g.z(i - 1)), q = g.w(g.z(i)); if (st.seen[i] && st.seen[i - 1] && p && q) seg(x, F.P(p), F.P(q), c.red, 3); }
      if (st.m === "b" && all) dot(x, F.P([0, 0]), 5, c.paper, c.noki); if (st.m === "c" && all) dot(x, F.P([-1, 0]), 5.5, c.paper, c.red);
      const T = (p, s, col, d) => { const q = F.P(p); dot(x, q, 6.5, col, c.paper); if (q[1] > 0 && q[1] < h) txt(x, s, [q[0] + d, q[1] - 12], col, { a: "center", b: 1, s: 15, halo: c.paper }); }; T(z, "z", c.noki, -12); if (W) T(W, "w", c.red, 13);
    },
    read(st) { const z = M[st.m].z(st.i), W = M[st.m].w(z); return W ? `z＝${cx(z)}　w＝${cx(W)}` : "z＝0 では w がない。z の円からこの点を除く"; } });
};
FIG_TASKS.fukusoW = ["「1/z」で最後までえがき、z の円が w では何になるかを見る。z が O に近づくと w はどうなるか", "「(1＋z)/(1−z)」で最後までえがき、w が届かない点を見つける"];

/* 動かない図。平面の図は、横が実軸、縦が虚軸 */
const HM = ["実軸", "虚軸"], zuTen = z => z.graph(300, 268, { x: [-1.2, 4.6], y: [-2.8, 3], name: HM, xt: [[3, "3", 2]], yt: [[2, "2", 3], [-2, "−2", 3]] }, G => [G.seg(0, 0, 3, 2, "main"), G.seg(3, 0, 3, -2, "thin dash"), G.dot(3, 2), G.dot(3, -2), G.text(3, 2, "3+2*i*", 26, -4), G.text(3, -2, "3−2*i*", 26, 12), G.text(1.4, 1, "√13", -12, -8)]);
const zuWa = z => z.graph(310, 238, { x: [-.8, 5], y: [-.8, 3.8], name: HM }, G => [G.poly([[0, 0], [3, 1], [4, 3], [1, 2]]), G.arrow(0, 0, 3, 1, "bold"), G.arrow(0, 0, 1, 2, "bold"), G.arrow(0, 0, 4, 3, "main"), G.seg(3, 1, 4, 3), G.seg(1, 2, 4, 3), G.text(3, 1, "*α*", 10, 12), G.text(1, 2, "*β*", -9, -5), G.text(4, 3, "*α*+*β*", 8, -8)]);
const zuKyoku = z => z.graph(290, 246, { x: [-.8, 2.4], y: [-.6, 2.3], name: HM, xt: [[1, "1", 1.732]] }, G => [G.seg(0, 0, 1, 1.732, "main"), G.chain(Array.from({ length: 21 }, (_, i) => pol(.42, PI / 3 * i / 20)), "bold"), G.dot(1, 1.732), G.text(1, 1.732, "1+√3 *i*", 34, -3), G.text(.5, .87, "2", -11, -4), G.text(.42, .24, "*θ*=π/3", 28, -3)]);
const zuKaiten = z => z.graph(310, 262, { x: [-.9, 5], y: [-.7, 4.6], name: HM, grid: [1, 1] }, G => { const A = [1, 1], v = [3, 1], n = Math.hypot(3, 1), k = .38 / n; return [G.seg(...A, 4, 2, "bold"), G.seg(...A, 0, 4, "main"), G.chain([[1 + 3 * k, 1 + k], [1 + 2 * k, 1 + 4 * k], [1 - k, 1 + 3 * k]], "thin"), G.chain(Array.from({ length: 23 }, (_, i) => { const p = pol(1.7, Math.atan2(1, 3) + PI / 2 * (i + .5) / 23); return [1 + p[0], 1 + p[1]]; }), "thin dash"), G.dot(...A), G.dot(4, 2), G.dot(0, 4), G.text(...A, "*α*", -4, 16), G.text(4, 2, "*β*", 12, 4), G.text(0, 4, "*γ*", 14, -3)]; });

/* 共テ 1 の旗。fl は 4 点（棒の下、棒の上、旗の先、旗の下） */
const HATA = [[3, 1], [3, 3], [4, 2.5], [3, 2]], hata = f => z => { const p = HATA.map(f); return z.graph(130, 130, { x: [-3.5, 5.3], y: [-3.4, 4.4], name: ["", ""], grid: [1, 1], xt: [[2, "2"]] }, G => [G.poly(p.slice(1), "area"), G.chain(p.slice(1), "main"), G.seg(...p[0], ...p[1], "main"), G.seg(...p[1], ...p[3], "main")]); };
const zuHata = z => z.graph(270, 230, { x: [-2.4, 5.4], y: [-1.4, 4.4], name: HM, grid: [1, 1], xt: [[2, "2"]], yt: [[1, "1"], [3, "3"]] }, G => [G.poly(HATA.slice(1), "area"), G.chain(HATA.slice(1), "main"), G.seg(3, 1, 3, 3, "main"), G.dot(2, 0), G.text(3.2, 2.5, "*F*", 34, -4)]);
/* 共テ 2 の図。円か直線と、除く点 */
const en = (a, r, hole) => z => z.graph(130, 134, { x: [-2.5, 2.7], y: [-2.3, 2.5], name: ["", ""], xt: [[1, ""]], o: false }, G => [G.text(1, 0, "1", 9, 16), r ? G.circle(a, 0, r, "main") : G.seg(a, -2.3, a, 2.5, "main"), hole === undefined ? "" : G.dot(hole, 0, true)]);

MICHI.add({
  sub: "sugaku", id: "fukusosuu", name: "複素数平面", course: "数学II・数学C", order: 165, need: ["sankaku", "zukeihouteishiki"],
  goal: "複素数を平面の点とみて、かけ算を回転と拡大、絶対値を距離として読み、図形の形、n 乗根、動く点の軌跡を計算で求められるようになる。",

  lesson: [
    { name: "2 乗すると −1 になる数",
      body: [
        R`$x^2=4$ の解は $\pm2$、$x^2=2$ の解は $\pm\sqrt2$ です。では $x^2=-1$ はどうでしょう。実数は 2 乗すると 0 以上になるので、実数の中に解はありません。`,
        R`そこで、2 乗すると $-1$ になる新しい数を 1 つ考え、$i$ と書きます。この $i$ を**虚数単位**といいます。$i^2=-1$ です。`,
        R`$3+2i$ のように、実数 $a,\ b$ で $a+bi$ と表す数を**複素数**といいます。$a$ を**実部**、$b$ を**虚部**といいます。$3+2i$ の虚部は $2i$ ではなく 2 です。`,
        R`$b=0$ なら $a+bi$ は実数です。$b\ne0$ のものを**虚数**といい、その中で $4i$ のように実部が 0 のものを**純虚数**といいます。0 は実数なので、純虚数ではありません。虚数には大小や正負を考えません。`,
        R`2 つの複素数が等しいのは、**実部どうし、虚部どうしがともに等しい**ときです。とくに、実数 $a,\ b$ で $a+bi=0$ となるのは、$a=b=0$ のときだけです。`,
        R`足し算、引き算、かけ算では、$i$ を文字と同じように扱い、$i^2$ が出たら $-1$ に置きかえます。$(3+2i)(1-4i)=3-12i+2i-8i^2=11-10i$ です。`,
        R`割り算では、$(a+bi)(a-bi)=a^2+b^2$ が実数になることを使います。分母が 0 でない $a+bi$ なら、分母と分子の両方に $a-bi$ をかけます。`,
        R`$i$ を使うと、$x^2=-3$ の解も $x=\pm\sqrt3\,i$ と書けます。$(\sqrt3\,i)^2=3i^2=-3$ だからです。` ],
      ex: { q: R`$\dfrac{4-7i}{2-i}$ を計算し、$a+bi$（$a,\ b$ は実数）の形で表せ。`,
        steps: [
          [R`分母と分子に $2+i$ をかける`, R`分母 $2-i$ の、$i$ の前の符号を変えた数です。分母だけにかけると、値が変わってしまいます。`],
          [R`分母は $(2-i)(2+i)=2^2+1^2=5$`, R`$4-i^2$ で、$i^2=-1$ なので $4+1$ です。`],
          [R`分子は $(4-7i)(2+i)=8+4i-14i-7i^2=15-10i$`, R`$-7i^2=+7$ なので、実部は $8+7=15$ です。`],
          [R`$\dfrac{15-10i}5=3-2i$`, R`実部と虚部の両方を 5 で割ります。$(3-2i)(2-i)=4-7i$ と、かけて戻せば確かめられます。`] ],
        a: R`$3-2i$` },
      check: { type: "choice", q: R`$\dfrac{-4+7i}{1+2i}$ を計算した値はどれか。`, to: 0, opts: [
        { t: R`$2+3i$`, ok: true, why: R`分母と分子に $1-2i$ をかけます。分子は $-4+8i+7i-14i^2=10+15i$、分母は 5 です。` },
        { t: R`$-\dfrac{18}5+3i$`, why: R`分子の $-14i^2$ を $-14$ としています。$i^2=-1$ なので $+14$ です。` },
        { t: R`$10+15i$`, why: R`分子だけの値です。分母の $(1+2i)(1-2i)=5$ で割ります。` },
        { t: R`$-4+\dfrac72i$`, why: R`実部どうし、虚部どうしで割っています。割り算は、そのように分けられません。` } ] } },

    { name: "平面の点、共役、絶対値",
      body: [
        R`複素数 $3+2i$ を、座標平面の点 $(3,\ 2)$ で表します。同じように $a+bi$ を点 $(a,\ b)$ で表した平面を**複素数平面**といい、横の軸を**実軸**、縦の軸を**虚軸**といいます。複素数 $z$ を表す点を、点 $z$ と呼びます。`,
        { draw: zuTen, t: "複素数平面の上の 2 点 3+2i と 3−2i。2 点は実軸をはさんで上下に対称な位置にある。原点から 3+2i までの線分の長さは √13" },
        R`$z=a+bi$ に対して、$a-bi$ を $z$ と**共役な複素数**といい、$\overline z$ と書きます。点 $z$ と点 $\overline z$ は、実軸に関して対称です。`,
        R`原点から点 $z$ までの距離を $z$ の**絶対値**といい、$|z|$ と書きます。$|a+bi|=\sqrt{a^2+b^2}$ です。前の節の $(a+bi)(a-bi)=a^2+b^2$ と比べると、**$|z|^2=z\overline z$** です。`,
        R`$|z|^2$ と $z^2$ は別のものです。$z=i$ なら $|z|^2=1$、$z^2=-1$ です。$z$ が虚数のとき、$|z|^2$ を $z^2$ に置きかえることはできません。`,
        R`共役は、足し算、引き算、かけ算、割り算のそれぞれの数に取れます。$\overline{z+w}=\overline z+\overline w$、$\overline{zw}=\overline z\,\overline w$ です。積のほうは、$i$ を $-i$ に変えても、$i^2=-1$ の計算が同じだからです。式全体の共役では、$z$ だけでなく係数の共役も取ります。$\overline{2iz+1}=-2i\,\overline z+1$ です。`,
        R`$|zw|^2=zw\cdot\overline z\,\overline w=|z|^2|w|^2$ なので、$|zw|=|z||w|$ です。同じように $\left|\dfrac zw\right|=\dfrac{|z|}{|w|}$ です。`,
        R`$z=a+bi$ なら $z+\overline z=2a$、$z-\overline z=2bi$ です。だから、$z$ が**実数**であることは $\overline z=z$ と同じです。$\overline z=-z$ は $a=0$ と同じですが、$z=0$ もこれをみたします。$z$ が**純虚数**であることは、$\overline z=-z$ **かつ** $z\ne0$ と同じです。` ],
      ex: { q: R`複素数 $z,\ w$ が $|z|=2,\ |w|=3,\ |z+w|=4$ をみたすとき、$z\overline w+\overline zw$ と $|z-w|$ の値を求めよ。`,
        steps: [
          [R`$|z+w|^2=(z+w)(\overline z+\overline w)$`, R`絶対値は、2 乗して $z\overline z$ の形に直すと展開できます。共役は $z$ と $w$ の両方に取ります。`],
          [R`$|z+w|^2=|z|^2+z\overline w+\overline zw+|w|^2$`, R`$z\overline z=|z|^2$、$w\overline w=|w|^2$ です。`],
          [R`$16=4+(z\overline w+\overline zw)+9$ より $z\overline w+\overline zw=3$`, R`わかっている 3 つの絶対値を入れます。`],
          [R`$|z-w|^2=|z|^2-(z\overline w+\overline zw)+|w|^2=4-3+9=10$`, R`同じ展開で、間の 2 つの項の符号だけが変わります。`],
          [R`$|z-w|=\sqrt{10}$`, R`絶対値は 0 以上なので、正の平方根をとります。`] ],
        a: R`$z\overline w+\overline zw=3,\quad|z-w|=\sqrt{10}$` },
      check: { type: "num", q: R`$a$ を実数とする。$(a^2-4)+(a-2)i$ が純虚数となるとき、$a$ の値を求めよ。`, ans: -2, tol: 0, to: 1,
        traps: [[2, R`$a=2$ のとき、虚部も 0 になり、値は 0 です。0 は純虚数ではありません。`]],
        after: R`実部が 0 なので $a=\pm2$ です。虚部 $a-2$ は 0 でないので $a\ne2$、よって $a=-2$ です。このとき値は $-4i$ です。` } },

    { name: "和、差、実数倍を図で見る",
      body: [
        R`$z=x+yi$ に $\alpha=3+i$ を足すと $(x+3)+(y+1)i$ です。点は右へ 3、上へ 1 動きます。**複素数を足すことは、平行移動**です。`,
        { draw: zuWa, t: "原点から点 α と点 β へ矢印がのびている。原点、α、α+β、β を順に結ぶと平行四辺形になり、原点から α+β への矢印はその対角線" },
        R`だから、原点、$\alpha$、$\beta$ が一直線上にないとき、4 点 $0,\ \alpha,\ \alpha+\beta,\ \beta$ は平行四辺形の頂点になります。`,
        R`差 $\beta-\alpha$ は、点 $\alpha$ から点 $\beta$ までの動きを表します。その長さが 2 点の距離なので、**2 点 $\alpha,\ \beta$ の距離は $|\beta-\alpha|$** です。$1-i$ と $4+3i$ の距離は $|3+4i|=5$ です。`,
        R`実数 $k$ をかけた $k\alpha$（$\alpha\ne0$）は、原点と $\alpha$ を通る直線の上にあります。$k<0$ なら原点の反対側です。$\alpha\ne0$ のとき、3 点 $0,\ \alpha,\ \beta$ が一直線上にあることは、$\beta=k\alpha$ となる実数 $k$ があることと同じです。`,
        R`線分を分ける点の式は、座標のときと同じ形です。$\alpha,\ \beta$ を結ぶ線分を $m:n$ に内分する点は $\dfrac{n\alpha+m\beta}{m+n}$、三角形の重心は $\dfrac{\alpha+\beta+\gamma}3$ です。`,
        R`図の三角形で、2 辺の長さの和は残りの 1 辺より長いので、$|\alpha+\beta|\le|\alpha|+|\beta|$ です。$\alpha=3,\ \beta=4i$ なら左辺は 5、右辺は 7 です。等しくなるのは、2 点が原点から見て同じ向きにあるときと、どちらかが 0 のときだけです。`,
        R`2 点が原点から見て反対の向きにあると、和の絶対値はいちばん小さくなります。まとめると $\bigl||\alpha|-|\beta|\bigr|\le|\alpha+\beta|\le|\alpha|+|\beta|$ です。` ],
      ex: { q: R`3 点 A$(-1+2i)$、B$(3-i)$、C$(4+3i)$ がある。辺 AB の長さと、四角形 ABCD が平行四辺形になるような点 D を表す複素数を求めよ。`,
        steps: [
          [R`$(3-i)-(-1+2i)=4-3i$`, R`A から B までの動きです。B から A を引きます。`],
          [R`$AB=|4-3i|=\sqrt{16+9}=5$`, R`差の絶対値が距離です。虚部は $-3$ で、$i$ は 2 乗しません。`],
          [R`D を $\delta$ とすると $(4+3i)-\delta=4-3i$`, R`平行四辺形 ABCD では、A から B への動きと、D から C への動きが同じです。`],
          [R`$\delta=6i$`, R`D は虚軸の上にあります。`] ],
        a: R`$AB=5$、D は $6i$` },
      check: { type: "choice", q: R`複素数 $\alpha,\ \beta$ が $|\alpha|=3,\ |\beta|=5$ をみたしながら自由に動くとき、$|\alpha+\beta|$ のとりうる値の範囲はどれか。`, to: 2, opts: [
        { t: R`2 以上 8 以下`, ok: true, why: R`同じ向きのとき $3+5=8$、反対の向きのとき $5-3=2$ です。その間の値も、向きを少しずつ変えるとすべてとります。` },
        { t: R`8 だけ`, why: R`$|\alpha+\beta|=|\alpha|+|\beta|$ としています。これは 2 点が同じ向きにあるときだけです。` },
        { t: R`0 以上 8 以下`, why: R`0 になるのは $\beta=-\alpha$ のときで、$|\alpha|=|\beta|$ が必要です。3 と 5 では打ち消せません。` },
        { t: R`$\sqrt{34}$ だけ`, why: R`三平方の定理を使っています。これは 2 つの向きが垂直なときの値です。` } ] } },

    { name: "極形式",
      body: [
        R`点 $1+\sqrt3\,i$ の場所は、「右へ 1、上へ $\sqrt3$」のほかに、「原点からの距離が 2 で、実軸の正の向きから $\dfrac\pi3$ 回った所」とも言えます。`,
        { draw: zuKyoku, t: "点 1+√3 i と原点を結ぶ長さ 2 の線分。実軸の正の部分から線分までの角 θ は π/3" },
        R`0 でない複素数 $z=a+bi$ について、$r=|z|$ とし、実軸の正の部分から半直線 $0z$ まで回る角を $\theta$ とします。$a=r\cos\theta,\ b=r\sin\theta$ なので、$z=r(\cos\theta+i\sin\theta)$ と書けます。これを**極形式**といいます。$\theta$ を $z$ の**偏角**といい、$\arg z$ と書きます。0 には偏角がありません。`,
        R`角に $2\pi$ を足しても、同じ点です。だから $\arg(1+\sqrt3\,i)=\dfrac\pi3+2n\pi$（$n$ は整数）と、偏角はたくさんあります。「$0\le\theta<2\pi$ で」のように範囲が決まっていれば、1 つに決まります。`,
        R`極形式に直すときは、$r$ を出してくくり、点の場所を図で見ます。$-1+i=\sqrt2\left(-\dfrac1{\sqrt2}+\dfrac1{\sqrt2}i\right)$ は左上の点なので、偏角は $\dfrac{3\pi}4$ です。$\dfrac ba=-1$ だけを見ると、反対側の $-\dfrac\pi4$ と間違えます。`,
        R`極形式と呼べるのは、**$r>0$ で、かっこの中が $\cos\theta+i\sin\theta$** のものだけです。$\cos\theta-i\sin\theta$ なら $\cos(-\theta)+i\sin(-\theta)$ に直します。これは共役なので、実軸で折り返して角の符号が変わったものです。`,
        R`前に負の数が付いているときは、$-1$ をかけると原点の反対側へ移ることを使います。$-2(\cos\theta+i\sin\theta)=2\{\cos(\theta+\pi)+i\sin(\theta+\pi)\}$ です。` ],
      ex: { q: R`次の複素数を極形式で表せ。偏角 $\theta$ は $0\le\theta<2\pi$ とする。　(1) $-\sqrt3+i$　(2) $-2\left(\cos\dfrac\pi5-i\sin\dfrac\pi5\right)$`,
        steps: [
          [R`(1) $r=\sqrt{3+1}=2$`, R`はじめに絶対値を出します。`],
          [R`$2\left(-\dfrac{\sqrt3}2+\dfrac12i\right)=2\left(\cos\dfrac{5\pi}6+i\sin\dfrac{5\pi}6\right)$`, R`2 でくくります。左上の点で、余弦が $-\dfrac{\sqrt3}2$、正弦が $\dfrac12$ の角です。`],
          [R`(2) $2\left(-\cos\dfrac\pi5+i\sin\dfrac\pi5\right)$`, R`前の負の符号をかっこの中へ入れると、かっこの中の 2 つの符号が変わります。`],
          [R`$2\left(\cos\dfrac{4\pi}5+i\sin\dfrac{4\pi}5\right)$`, R`$\cos(\pi-\theta)=-\cos\theta,\ \sin(\pi-\theta)=\sin\theta$ を使い、$+$ の形にそろえます。`] ],
        a: R`(1) $2\left(\cos\dfrac{5\pi}6+i\sin\dfrac{5\pi}6\right)$　(2) $2\left(\cos\dfrac{4\pi}5+i\sin\dfrac{4\pi}5\right)$` },
      check: { type: "choice", q: R`$1-\sqrt3\,i$ を、偏角 $\theta$ の範囲を $0\le\theta<2\pi$ として極形式で表したものはどれか。`, to: 3, opts: [
        { t: R`$2\left(\cos\dfrac{5\pi}3+i\sin\dfrac{5\pi}3\right)$`, ok: true, why: R`絶対値は 2 で、右下の点です。余弦が $\dfrac12$、正弦が $-\dfrac{\sqrt3}2$ となる角は $\dfrac{5\pi}3$ です。` },
        { t: R`$2\left(\cos\dfrac\pi3-i\sin\dfrac\pi3\right)$`, why: R`値は合っていますが、極形式ではありません。かっこの中を $\cos\theta+i\sin\theta$ の形にします。` },
        { t: R`$-2\left(\cos\dfrac{2\pi}3+i\sin\dfrac{2\pi}3\right)$`, why: R`値は合っていますが、前の数が負です。$r$ は絶対値なので、正の数にします。` },
        { t: R`$2\left(\cos\dfrac{11\pi}6+i\sin\dfrac{11\pi}6\right)$`, why: R`$\sqrt3-i$ を表しています。実部と虚部の大きさを取り違えています。` } ] } },

    { name: "積と商は、回転と拡大", fig: "fukusoSeki",
      body: [
        R`$3+2i$ に $i$ をかけると $-2+3i$ です。点 $(3,\ 2)$ が点 $(-2,\ 3)$ へ、原点を中心に $\dfrac\pi2$ だけ回りました。かけ算が回転になる理由を、極形式で調べます。`,
        R`偏角が $\theta_1$ と $\theta_2$ で、絶対値が 1 の 2 つの数をかけます。$(\cos\theta_1+i\sin\theta_1)(\cos\theta_2+i\sin\theta_2)$ の実部は $\cos\theta_1\cos\theta_2-\sin\theta_1\sin\theta_2$、虚部は $\sin\theta_1\cos\theta_2+\cos\theta_1\sin\theta_2$ です。三角関数の加法定理から、積は $\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)$ になります。`,
        R`だから、0 でない $z,\ w$ の積では**絶対値はかけ、偏角は足します**。$|zw|=|z||w|$、$\arg zw=\arg z+\arg w$ です。偏角の等式は、$2\pi$ の整数倍の違いを除いて成り立つものと約束します。`,
        R`図形で言うと、点 $\alpha z$ は、点 $z$ を**原点を中心に $\arg\alpha$ だけ回転し、原点からの距離を $|\alpha|$ 倍した点**です。$i$ をかけるのは $\dfrac\pi2$ の回転です。$1+i$ をかけると、$\dfrac\pi4$ 回って $\sqrt2$ 倍になります。`,
        R`回転だけをさせたいときは、絶対値が 1 の $\cos\theta+i\sin\theta$ をかけます。`,
        R`割り算はその逆です。$\left|\dfrac zw\right|=\dfrac{|z|}{|w|}$、$\arg\dfrac zw=\arg z-\arg w$ で、絶対値は割り、偏角は引きます。`,
        R`偏角の範囲が決まっているときは、計算の後で直します。$\dfrac{3\pi}2$ と $\pi$ を足すと $\dfrac{5\pi}2$ ですが、$0\le\theta<2\pi$ なら $\dfrac\pi2$ と答えます。` ],
      ex: { q: R`点 $z=4+2i$ を、原点を中心に $\dfrac\pi3$ だけ回転した点を表す複素数 $w$ を求めよ。`,
        steps: [
          [R`$w=\left(\cos\dfrac\pi3+i\sin\dfrac\pi3\right)z$`, R`回転だけなので、絶対値が 1 で偏角が $\dfrac\pi3$ の数をかけます。`],
          [R`$w=\left(\dfrac12+\dfrac{\sqrt3}2i\right)(4+2i)$`, R`$z$ の偏角はきれいな角ではありません。$z$ は極形式に直さず、$a+bi$ の形のままかけます。`],
          [R`$w=2+i+2\sqrt3\,i+\sqrt3\,i^2$`, R`順に展開します。`],
          [R`$w=(2-\sqrt3)+(1+2\sqrt3)i$`, R`$|w|^2=(2-\sqrt3)^2+(1+2\sqrt3)^2=20$ で、$|z|^2=20$ と同じです。回転で距離が変わらないことの確かめになります。`] ],
        a: R`$w=(2-\sqrt3)+(1+2\sqrt3)i$` },
      check: { type: "choice", q: R`$|\alpha|=6$、$\arg\alpha=\dfrac\pi6$、$|\beta|=2$、$\arg\beta=\dfrac{2\pi}3$ のとき、$\dfrac\alpha\beta$ の値はどれか。`, to: 4, opts: [
        { t: R`$-3i$`, ok: true, why: R`絶対値は $6\div2=3$、偏角は $\dfrac\pi6-\dfrac{2\pi}3=-\dfrac\pi2$ です。原点から真下へ 3 の点です。` },
        { t: R`$3i$`, why: R`偏角を $\dfrac{2\pi}3-\dfrac\pi6$ と、逆に引いています。分子の偏角から分母の偏角を引きます。` },
        { t: R`$-4i$`, why: R`絶対値を $6-2$ と引いています。引くのは偏角で、絶対値は割ります。` },
        { t: R`$-6\sqrt3+6i$`, why: R`積 $\alpha\beta$ の値です。絶対値が 12、偏角が $\dfrac{5\pi}6$ になっています。` } ] } },

    { name: "回転と、商で読む図形",
      body: [
        R`点 $\beta=4+2i$ を、点 $\alpha=1+i$ を中心に $\dfrac\pi2$ だけ回転します。原点中心の回転しか知らないので、まず全体を動かして、$\alpha$ を原点に重ねます。`,
        { draw: zuKaiten, t: "点 α(1, 1) を中心に、点 β(4, 2) を反時計回りに直角だけ回した点が γ(0, 4)。α と β、α と γ を結ぶ線分は長さが同じで、直角をはさむ" },
        R`**引いて、回して、戻す**の 3 段です。$\beta-\alpha=3+i$、$i$ をかけて $-1+3i$、$\alpha$ を足して $\gamma=4i$ です。差を取らずに $i\beta=-2+4i$ とすると、原点を中心に回した別の点になります。`,
        R`式では、点 $\beta$ を点 $\alpha$ を中心に $\theta$ だけ回転した点 $\gamma$ は、$\gamma-\alpha=(\cos\theta+i\sin\theta)(\beta-\alpha)$ をみたします。`,
        R`この式を逆に使うと、図形の形が読めます。異なる 3 点 A$(\alpha)$、B$(\beta)$、C$(\gamma)$ について商 $w=\dfrac{\gamma-\alpha}{\beta-\alpha}$ を計算すると、**$|w|=\dfrac{AC}{AB}$、$\arg w$ は半直線 AB から半直線 AC へ回る角**です。2 辺の比とその間の角がわかるので、三角形の形が決まります。`,
        R`$w=\dfrac12+\dfrac{\sqrt3}2i$ なら、辺の比が 1 で角が $\dfrac\pi3$ なので正三角形です。$\arg w$ が負なら時計回りですが、角の大きさ $\angle BAC$ は、向きを考えない 0 以上 $\pi$ 以下の値です。`,
        R`$w$ が**実数**なら、角は 0 か $\pi$ なので、3 点 A、B、C は一直線上にあります。$w$ が**純虚数**なら、角は $\pm\dfrac\pi2$ なので、AB と AC は垂直です。` ],
      ex: { q: R`3 点 A$(1)$、B$(3+i)$、C$(2+3i)$ を頂点とする三角形 ABC は、どのような三角形か。`,
        steps: [
          [R`$\beta-\alpha=2+i,\quad\gamma-\alpha=1+3i$`, R`A を基準にするので、B と C から A を引きます。`],
          [R`$\dfrac{\gamma-\alpha}{\beta-\alpha}=\dfrac{(1+3i)(2-i)}{(2+i)(2-i)}=\dfrac{5+5i}5=1+i$`, R`分子は $2-i+6i-3i^2=5+5i$ です。`],
          [R`$1+i=\sqrt2\left(\cos\dfrac\pi4+i\sin\dfrac\pi4\right)$`, R`比と角を読むために、極形式に直します。`],
          [R`$AC=\sqrt2\,AB,\quad\angle BAC=\dfrac\pi4$`, R`絶対値が辺の比、偏角が A の角です。`],
          [R`B が直角で、$AB=BC$`, R`斜辺が他の辺の $\sqrt2$ 倍で、その間の角が $45^\circ$ の三角形は、1 つの形に決まります。`] ],
        a: R`$AB=BC$、$\angle B=\dfrac\pi2$ の直角二等辺三角形` },
      check: { type: "choice", q: R`点 $3+2i$ を、点 $1-i$ を中心に $\dfrac\pi2$ だけ回転した点はどれか。`, to: 5, opts: [
        { t: R`$-2+i$`, ok: true, why: R`差は $2+3i$、$i$ をかけて $-3+2i$、中心 $1-i$ を足して $-2+i$ です。` },
        { t: R`$-2+3i$`, why: R`差を取らずに $i$ をかけています。これは原点を中心に回した点です。` },
        { t: R`$-3+2i$`, why: R`差に $i$ をかけた所で止まっています。最後に中心 $1-i$ を足して戻します。` },
        { t: R`$4-3i$`, why: R`$-i$ をかけています。これは $-\dfrac\pi2$、つまり時計回りの回転です。` } ] } },

    { name: "n 乗と n 乗根", fig: "fukusoKon",
      body: [
        R`同じ数を何度もかけると、絶対値はその回数だけかけられ、偏角はその回数だけ足されます。だから $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ です。これを**ド・モアブルの定理**といいます。逆数の偏角は $-\theta$ なので、$n$ が負の整数でも成り立ちます。`,
        R`絶対値が 1 でなければ、$r^n$ も付きます。$1+i=\sqrt2\left(\cos\dfrac\pi4+i\sin\dfrac\pi4\right)$ なので、$(1+i)^8=(\sqrt2)^8(\cos2\pi+i\sin2\pi)=16$ です。8 回かけなくても出せます。`,
        R`次は逆に、$z^3=1$ となる $z$ を探します。$z=r(\cos\theta+i\sin\theta)$ とおくと、左辺の絶対値は $r^3$、偏角は $3\theta$ です。1 の絶対値は 1、偏角は $2k\pi$（$k$ は整数）なので、$r=1$、$\theta=\dfrac{2k\pi}3$ です。`,
        R`$k=0,\ 1,\ 2$ から、3 つの解 $1,\ \dfrac{-1\pm\sqrt3\,i}2$ が出ます。$k=3$ は $\theta=2\pi$ で、1 に戻ります。偏角を $3\theta=0$ だけにすると、1 しか見つかりません。**$2k\pi$ を付けてから割る**のが大切です。`,
        R`一般に $z^n=1$ の解を **1 の $n$ 乗根**といい、$\cos\dfrac{2k\pi}n+i\sin\dfrac{2k\pi}n$（$k=0,\ 1,\ \dots,\ n-1$）の $n$ 個です。$n\ge3$ なら、**単位円に内接する正 $n$ 角形**の頂点で、1 つが点 1 です。`,
        R`0 でない $\alpha$ について、$z^n=\alpha$ の解も $n$ 個あります。絶対値は $|\alpha|$ の $n$ 乗根、偏角は $\dfrac{\arg\alpha+2k\pi}n$ です。角の間隔は、やはり $\dfrac{2\pi}n$ です。`,
        R`$\omega$（オメガ）を、1 でない 1 の $n$ 乗根とします。$\omega^n-1=(\omega-1)(1+\omega+\omega^2+\cdots+\omega^{n-1})=0$ で、$\omega\ne1$ なので $1+\omega+\omega^2+\cdots+\omega^{n-1}=0$ です。$\omega=\cos\dfrac{2\pi}n+i\sin\dfrac{2\pi}n$ なら、左辺は正 $n$ 角形の頂点の和です。` ],
      ex: { q: R`方程式 $z^3=8i$ を解け。`,
        steps: [
          [R`$8i=8\left(\cos\dfrac\pi2+i\sin\dfrac\pi2\right)$`, R`右辺を極形式に直します。`],
          [R`$z=r(\cos\theta+i\sin\theta)$ とおくと $r^3=8,\ 3\theta=\dfrac\pi2+2k\pi$（$k$ は整数）`, R`左辺は、ド・モアブルの定理で絶対値 $r^3$、偏角 $3\theta$ です。$2k\pi$ を忘れずに付けます。`],
          [R`$r=2,\quad\theta=\dfrac\pi6+\dfrac{2k\pi}3$`, R`$r$ は正の実数なので 2 だけです。`],
          [R`$k=0,\ 1,\ 2$ として $\theta=\dfrac\pi6,\ \dfrac{5\pi}6,\ \dfrac{3\pi}2$`, R`$k=3$ からは同じ点のくり返しです。`],
          [R`$z=\sqrt3+i,\ -\sqrt3+i,\ -2i$`, R`$2(\cos\theta+i\sin\theta)$ に入れます。$(-2i)^3=-8i^3=8i$ で確かめられます。`] ],
        a: R`$z=\pm\sqrt3+i,\ -2i$` },
      check: { type: "choice", q: R`方程式 $z^4=-16$ の解をすべてあげたものはどれか。`, to: 6, opts: [
        { t: R`$\sqrt2\pm\sqrt2\,i,\ -\sqrt2\pm\sqrt2\,i$`, ok: true, why: R`$r^4=16$ より $r=2$、$4\theta=\pi+2k\pi$ より $\theta=\dfrac\pi4,\ \dfrac{3\pi}4,\ \dfrac{5\pi}4,\ \dfrac{7\pi}4$ です。` },
        { t: R`$\sqrt2+\sqrt2\,i$ だけ`, why: R`$4\theta=\pi$ だけを解いています。$2k\pi$ を付けると、4 つの角が出ます。` },
        { t: R`$\pm2,\ \pm2i$`, why: R`$z^4=16$ の解です。$-16$ の偏角は 0 ではなく $\pi$ です。` },
        { t: R`$2\sqrt2\pm2\sqrt2\,i,\ -2\sqrt2\pm2\sqrt2\,i$`, why: R`$r=16\div4=4$ としています。$r^4=16$ なので $r=2$ です。4 で割るのは偏角のほうです。` } ] } },

    { name: "絶対値の式が表す円と直線",
      body: [
        R`$|z-\alpha|$ は、点 $z$ と点 $\alpha$ の距離でした。だから $|z-\alpha|=r$（$r>0$）をみたす点 $z$ の全体は、**点 $\alpha$ を中心とする半径 $r$ の円**です。$|z+2-i|=3$ は $|z-(-2+i)|=3$ なので、中心は $-2+i$ です。`,
        R`$|z-\alpha|=|z-\beta|$（$\alpha\ne\beta$）は、2 点から等しい距離にある点の集まりなので、線分 $\alpha\beta$ の**垂直二等分線**です。`,
        R`距離の比が 1 でないときは、計算して調べます。$|z|=2|z-3|$ では、両辺が 0 以上なので、2 乗しても同じ条件です。$|z|^2=z\overline z$ を使うと、$z\overline z=4(z-3)(\overline z-3)$ となります。右の $z-3$ の共役を取るのを忘れないようにします。`,
        R`展開して整理すると $z\overline z-4z-4\overline z+12=0$ です。左辺を $(z-4)(\overline z-4)$ の形にまとめると $(z-4)(\overline z-4)=4$、つまり $|z-4|^2=4$ です。答えは、点 4 を中心とする半径 2 の円です。`,
        R`このまとめ方は平方完成と同じ役目です。$z\overline z$ の係数を 1 にしてから使います。$z\overline z-\overline\alpha z-\alpha\overline z=(z-\alpha)(\overline z-\overline\alpha)-|\alpha|^2$ なので、**$\overline z$ の係数の符号を変えたものが中心**です。`,
        R`$z=x+yi$ とおいて、$x,\ y$ の式に直しても解けます。$|z|$ と $z,\ \overline z$ だけの式なら共役のまま、実部や虚部の条件が混ざっているなら $x,\ y$ に直す、と選びます。` ],
      ex: { q: R`$|z-3i|=2|z|$ をみたす点 $z$ の全体は、どのような図形か。`,
        steps: [
          [R`$(z-3i)(\overline z+3i)=4z\overline z$`, R`両辺を 2 乗しました。$\overline{z-3i}=\overline z+3i$ で、$-3i$ の共役は $+3i$ です。`],
          [R`$z\overline z+3iz-3i\overline z+9=4z\overline z$`, R`$-3i\cdot3i=-9i^2=9$ です。`],
          [R`$z\overline z-iz+i\overline z=3$`, R`移項して、両辺を 3 で割ります。`],
          [R`$(z+i)(\overline z-i)=4$`, R`左辺を展開すると $z\overline z-iz+i\overline z+1$ なので、両辺に 1 を足しました。`],
          [R`$|z+i|^2=4$、つまり $|z+i|=2$`, R`$\overline{z+i}=\overline z-i$ なので、積は絶対値の 2 乗です。$z=i$ を入れると、もとの式の両辺が 2 になり、合います。`] ],
        a: R`点 $-i$ を中心とする半径 2 の円` },
      check: { type: "choice", q: R`$z\overline z-(1+2i)z-(1-2i)\overline z=4$ をみたす点 $z$ の全体はどれか。`, to: 7, opts: [
        { t: R`点 $1-2i$ を中心とする半径 3 の円`, ok: true, why: R`$\{z-(1-2i)\}\{\overline z-(1+2i)\}=4+5=9$ です。中心は、$\overline z$ の係数の符号を変えた $1-2i$ です。` },
        { t: R`点 $1+2i$ を中心とする半径 3 の円`, why: R`$z$ の係数から中心を読んでいます。$z$ の係数に出るのは、中心の共役です。` },
        { t: R`点 $1-2i$ を中心とする半径 2 の円`, why: R`まとめたときに出る $|1-2i|^2=5$ を、右辺に足し忘れています。` },
        { t: R`点 $1-2i$ を中心とする半径 9 の円`, why: R`9 は半径の 2 乗です。` } ] } },

    { name: "z につれて動く w", fig: "fukusoW",
      body: [
        R`点 $z$ が円 $|z|=1$ の上を動くとき、$w=2z+i$ で決まる点 $w$ はどう動くでしょう。知りたいのは $w$ の条件なので、**$z$ を $w$ で表して、$z$ の条件に入れます**。$z=\dfrac{w-i}2$ から $\left|\dfrac{w-i}2\right|=1$、つまり $|w-i|=2$ です。$w$ は、点 $i$ を中心とする半径 2 の円をえがきます。`,
        R`逆に、この円の上のどの $w$ にも、$z=\dfrac{w-i}2$ という、もとの点があります。軌跡の問題と同じく、この**逆**も確かめます。`,
        R`次は $w=\dfrac1z$ です。$z$ は円 $|z-1|=1$ の上を、0 を除いて動くとします。$z=\dfrac1w$ を入れると $\left|\dfrac1w-1\right|=1$、分母を払うと $|1-w|=|w|$ です。これは 2 点 $0,\ 1$ を結ぶ線分の垂直二等分線で、円が直線に変わりました。`,
        R`分母にも分子にも $z$ があるときは、分母を払ってから $z$ について解きます。点 $z$ が虚軸の全体を動くとき、$w=\dfrac{1+z}{1-z}$ を調べます。$w(1-z)=1+z$ から $z(w+1)=w-1$ です。$w=-1$ とすると $0=-2$ となって成り立たないので、$w\ne-1$ で、$z=\dfrac{w-1}{w+1}$ です。`,
        R`$z$ が虚軸の上にある条件は $z+\overline z=0$ です。代入して分母を払うと $(w-1)(\overline w+1)+(\overline w-1)(w+1)=0$、整理すると $|w|=1$ です。答えは、単位円から点 $-1$ を除いたものです。逆に、残りのどの点 $w$ にも、虚軸の上の $z$ があります。`,
        R`まとめると、**z を w で表す → 条件に入れる → z で使えない値と w がとれない値を調べる → 逆を確かめる**、の順です。` ],
      ex: { q: R`点 $z$ が、点 2 を除いて円 $|z|=2$ の上を動くとき、$w=\dfrac{z+2i}{z-2}$ で表される点 $w$ はどのような図形をえがくか。`,
        steps: [
          [R`$w(z-2)=z+2i$ より $z(w-1)=2w+2i$`, R`分母を払い、$z$ をふくむ項を左に集めます。`],
          [R`$w\ne1$ なので $z=\dfrac{2(w+i)}{w-1}$`, R`$w=1$ なら、左辺は 0、右辺は $2+2i$ となって合いません。割る前に確かめます。`],
          [R`$|z|=2$ より $\dfrac{2|w+i|}{|w-1|}=2$`, R`積と商の絶対値は、分けて計算できます。`],
          [R`$|w+i|=|w-1|$`, R`2 点 $-i$ と 1 から等しい距離にある点の集まりです。点 1 は、この式をみたしません。`],
          [R`逆に、この直線の上の $w$ から決めた $z$ は $|z|=2$ で、$z\ne2$`, R`$z=2$ とすると $w+i=w-1$ となり、成り立ちません。だから、直線から除く点はありません。`] ],
        a: R`2 点 $-i,\ 1$ を結ぶ線分の垂直二等分線` },
      check: { type: "choice", q: R`点 $z$ が、点 $-1$ を除いて円 $|z|=1$ の上を動くとき、$w=\dfrac1{z+1}$ で表される点 $w$ はどのような図形をえがくか。`, to: 8, opts: [
        { t: R`点 $\dfrac12$ を通り、虚軸に平行な直線`, ok: true, why: R`$z=\dfrac{1-w}w$ を $|z|=1$ に入れると $|1-w|=|w|$ で、0 と 1 から等しい距離の点です。` },
        { t: R`点 $\dfrac12$ を通り、虚軸に平行な直線から、点 $\dfrac12$ を除いたもの`, why: R`$z=1$ のとき $w=\dfrac12$ です。実際にとる点なので、除きません。` },
        { t: R`点 $1$ を中心とする半径 1 の円`, why: R`$z+1$ のえがく円です。その逆数を取った後の図形を求めます。` },
        { t: R`点 $1$ を中心とする半径 1 の円から、点 $0$ を除いたもの`, why: R`分母の $z+1$ のえがく図形です。$w$ はその逆数なので、$z=1$ のとき 2 ではなく $\dfrac12$ になります。` } ] } }
  ],

  points: [
    [R`$|z|^2=z\overline z$、$|zw|=|z||w|$。$|z\pm w|^2$ は $(z\pm w)(\overline z\pm\overline w)$ として展開する。`, R`絶対値をふくむ条件を計算するときに使います。$|z|^2=z^2$ となるのは $z$ が実数のときだけです。$|z+w|$ は $|z|+|w|$ に分けられません。`],
    [R`$z$ が実数 $\iff\overline z=z$。$z$ が純虚数 $\iff\overline z=-z$ かつ $z\ne0$。`, R`商や分数の式が実数・純虚数になる条件に使います。共役は、係数の $i$ もふくめて、式の全体に取ります。`],
    [R`2 点の距離は $|\beta-\alpha|$。$\bigl||\alpha|-|\beta|\bigr|\le|\alpha+\beta|\le|\alpha|+|\beta|$。`, R`絶対値の最大・最小に使います。等号が成り立つ点が、動ける範囲にあるかを確かめます。`],
    [R`極形式は $z=r(\cos\theta+i\sin\theta)$、$r>0$。`, R`積、商、累乗の計算に使います。和や差には使えません。偏角には $2\pi$ の整数倍の自由があり、範囲が決まっていれば直します。`],
    [R`積は絶対値をかけて偏角を足し、商は絶対値を割って偏角を引く。$\alpha$ をかけると、原点を中心に $\arg\alpha$ 回転して $|\alpha|$ 倍。`, R`回転だけなら $\cos\theta+i\sin\theta$ をかけます。中心が原点でないときは、次の形を使います。`],
    [R`点 $\alpha$ を中心とする回転は $\gamma-\alpha=(\cos\theta+i\sin\theta)(\beta-\alpha)$。商 $\dfrac{\gamma-\alpha}{\beta-\alpha}$ の絶対値は $\dfrac{AC}{AB}$、偏角は AB から AC へ回る角。`, R`三角形の形、一直線（商が実数）、垂直（商が純虚数）を調べます。基準の点 A をそろえて引きます。`],
    [R`$\{r(\cos\theta+i\sin\theta)\}^n=r^n(\cos n\theta+i\sin n\theta)$。$z^n=\alpha$（$\alpha\ne0$）の解は $n$ 個で、偏角は $\dfrac{\arg\alpha+2k\pi}n$。`, R`1 の $n$ 乗根は、$n\ge3$ なら単位円に内接する正 $n$ 角形の頂点で、全部の和は 0（$n\ge2$）です。`],
    [R`$|z-\alpha|=r$ は円、$|z-\alpha|=|z-\beta|$ は垂直二等分線。$w$ の軌跡は、$z$ を $w$ で表して $z$ の条件に入れる。`, R`$z$ で使えない値、$w$ がとれない値、逆を調べて、除く点を答えに書きます。`]
  ],

  basic: [
    { type: "digits", q: R`実数 $x,\ y$ が $(1+2i)x+(3-i)y=9+4i$ をみたすとき、$x=[ア],\ y=[イ]$ である。`, ans: { "ア": "3", "イ": "2" }, to: 0,
      after: R`左辺は $(x+3y)+(2x-y)i$ です。実部と虚部を比べて $x+3y=9,\ 2x-y=4$、これを解いて $x=3,\ y=2$ です。` },
    { type: "choice", q: R`$\overline{(2+i)\overline z-3i}$ に等しいものはどれか。`, to: 1, opts: [
      { t: R`$(2-i)z+3i$`, ok: true, why: R`$\overline{2+i}=2-i$、$\overline z$ の共役は $z$、$\overline{-3i}=3i$ です。` },
      { t: R`$(2+i)z-3i$`, why: R`$\overline z$ だけの共役を取っています。係数 $2+i$ と $-3i$ の共役も取ります。` },
      { t: R`$(2-i)z-3i$`, why: R`最後の $-3i$ の共役を取り忘れています。式の全体に取ります。` },
      { t: R`$(2-i)\overline z+3i$`, why: R`$\overline z$ の共役は $z$ に戻ります。$\overline z$ のまま残りません。` } ] },
    { type: "num", q: R`$|z|=3,\ |z-1|=3$ のとき、$|z+1|^2$ の値を求めよ。`, ans: 11, tol: 0, to: 1,
      traps: [[16, R`$|z+1|=|z|+1$ と、絶対値を分けています。$|z+1|^2=(z+1)(\overline z+1)$ として展開します。`], [9, R`$|z-1|^2=|z|^2-(z+\overline z)$ としています。展開の最後の $+1$ が抜けています。`], [10, R`$|z|^2+1$ の値です。間の $z+\overline z$ が残ります。$|z-1|=3$ から求めます。`]],
      after: R`$|z-1|^2=|z|^2-(z+\overline z)+1$ なので、$9=9-(z+\overline z)+1$ より $z+\overline z=1$ です。$|z+1|^2=|z|^2+(z+\overline z)+1=9+1+1=11$ です。` },
    { type: "digits", q: R`点 $z$ が $|z|=2$ をみたしながら動くとき、$|z-3+4i|$ の最大値は $[ア]$、最小値は $[イ]$ である。`, ans: { "ア": "7", "イ": "3" }, to: 2,
      after: R`$|z-(3-4i)|$ は、点 $z$ と点 $3-4i$ の距離です。原点と点 $3-4i$ の距離は 5 で、円の半径は 2 なので、最大値は $5+2$、最小値は $5-2$ です。どちらも、原点と点 $3-4i$ を通る直線と円の交点でとります。` },
    { type: "digits", q: R`$-\sqrt6+\sqrt2\,i$ を極形式で表すと、$[ア]\sqrt{[イ]}\left(\cos\dfrac{[ウ]}{[エ]}\pi+i\sin\dfrac{[ウ]}{[エ]}\pi\right)$ である。ただし、偏角は 0 以上 $2\pi$ 未満とし、根号の中は最も小さい自然数、分数はそれ以上約分できない形で答えよ。`, ans: { "ア": "2", "イ": "2", "ウ": "5", "エ": "6" }, to: 3,
      after: R`絶対値は $\sqrt{6+2}=2\sqrt2$ です。くくると、余弦は $-\dfrac{\sqrt6}{2\sqrt2}=-\dfrac{\sqrt3}2$、正弦は $\dfrac{\sqrt2}{2\sqrt2}=\dfrac12$ です。左上の点なので、偏角は $\dfrac56\pi$ です。` },
    { type: "expr", q: R`$\arg\alpha=\dfrac{5\pi}4,\ \arg\beta=\dfrac{7\pi}6$ のとき、$\alpha\beta$ の偏角を、0 以上 $2\pi$ 未満の範囲で答えよ。`, ans: "5pi/12", to: 4,
      traps: [["29pi/12", R`足した値のままです。$2\pi$ 以上なので、$2\pi$ を引いて範囲に入れます。`], ["pi/12", R`偏角を引いています。引くのは商 $\dfrac\alpha\beta$ のときです。`]],
      after: R`$\dfrac{5\pi}4+\dfrac{7\pi}6=\dfrac{29\pi}{12}$ です。$2\pi$ を引いて $\dfrac{5\pi}{12}$ です。` },
    { type: "digits", q: R`$z=(\sqrt3+i)(1+i)$ とおく。$z$ の絶対値は $[ア]\sqrt{[イ]}$、偏角は $\dfrac{[ウ]}{[エオ]}\pi$ である。$z$ を展開した式と比べると、$\cos\dfrac{[ウ]}{[エオ]}\pi=\dfrac{\sqrt{[カ]}-\sqrt{[キ]}}{[ク]}$ とわかる。偏角は 0 以上 $2\pi$ 未満とし、根号の中は最も小さい自然数、分数はそれ以上約分できない形で答えよ。`, ans: { "ア": "2", "イ": "2", "ウ": "5", "エオ": "12", "カ": "6", "キ": "2", "ク": "4" }, to: 4,
      after: R`$\sqrt3+i$ は絶対値 2、偏角 $\dfrac\pi6$、$1+i$ は絶対値 $\sqrt2$、偏角 $\dfrac\pi4$ です。積の絶対値は $2\sqrt2$、偏角は $\dfrac5{12}\pi$ です。展開すると $z=(\sqrt3-1)+(\sqrt3+1)i$ なので、$\cos\dfrac5{12}\pi=\dfrac{\sqrt3-1}{2\sqrt2}=\dfrac{\sqrt6-\sqrt2}4$ です。` },
    { type: "digits", q: R`2 点 A$(2)$、B$(4+2i)$ と点 C$(\gamma)$ を頂点とする三角形 ABC が正三角形で、A、B、C はこの順に反時計回りに並んでいる。このとき $\gamma=([ア]-\sqrt{[イ]})+([ウ]+\sqrt{[エ]})i$ である。`, ans: { "ア": "3", "イ": "3", "ウ": "1", "エ": "3" }, to: 5,
      traps: [["ア", "1", R`$2+2i$ を回転した $(1-\sqrt3)+(1+\sqrt3)i$ の所で止まっています。最後に A の 2 を足します。`]],
      after: R`C は、B を A を中心に $\dfrac\pi3$ だけ回転した点です。$\gamma-2=\left(\dfrac12+\dfrac{\sqrt3}2i\right)(2+2i)=(1-\sqrt3)+(1+\sqrt3)i$ なので、$\gamma=(3-\sqrt3)+(1+\sqrt3)i$ です。` },
    { type: "choice", q: R`異なる 3 点 A$(\alpha)$、B$(\beta)$、C$(\gamma)$ が $\gamma=(1-\sqrt3\,i)\alpha+\sqrt3\,i\beta$ をみたすとき、$\angle BAC=[ア]$、$\angle ABC=[イ]$ である。ア、イに入る角の組み合わせはどれか。`, cols: ["ア", "イ"], to: 5,
      opts: [{ t: [R`$90^\circ$`, R`$60^\circ$`], ok: true, why: R`$\gamma-\alpha=\sqrt3\,i(\beta-\alpha)$ と直せます。商が $\sqrt3\,i$ なので、A は直角で $AC=\sqrt3\,AB$ です。直角三角形の辺の比から、B の角は $60^\circ$ です。` },
        { t: [R`$90^\circ$`, R`$30^\circ$`] }, { t: [R`$90^\circ$`, R`$45^\circ$`] }, { t: [R`$60^\circ$`, R`$60^\circ$`] }, { t: [R`$60^\circ$`, R`$90^\circ$`] }],
      traps: [["ア", R`$60^\circ$`, R`係数の $1-\sqrt3\,i$ の偏角を読んでいます。$\alpha$ を移項して、$\gamma-\alpha$ と $\beta-\alpha$ の比に直してから読みます。`], ["イ", R`$30^\circ$`, R`$AC=\sqrt3\,AB$ で、長いほうの AC の向かいにあるのが B の角です。$30^\circ$ は C の角です。`], ["イ", R`$45^\circ$`, R`AB と AC の長さが等しいときの角です。商の絶対値は $\sqrt3$ です。`], ["イ", R`$90^\circ$`, R`直角になるのは、商を作る基準にした A です。`]] },
    { type: "digits", q: R`$k$ を実数とする。3 点 A$(1+i)$、B$(3+2i)$、C$(k+5i)$ が一直線上にあるのは $k=[ア]$ のとき、AB と AC が垂直になるのは $k=[イウ]$ のときである。`, ans: { "ア": "9", "イウ": "-1" }, to: 5,
      after: R`$\dfrac{(k-1)+4i}{2+i}=\dfrac{\{(k-1)+4i\}(2-i)}5=\dfrac{(2k+2)+(9-k)i}5$ です。一直線上なら虚部が 0 で $k=9$、垂直なら実部が 0 で $k=-1$ です。$k=-1$ のとき、商は $2i$ で 0 ではないので、たしかに純虚数です。` },
    { type: "digits", q: R`$\left(\dfrac{\sqrt3+i}{1+i}\right)^n$ が実数になるような最小の自然数 $n$ は $[アイ]$ で、そのときの値は $[ウエオ]$ である。`, ans: { "アイ": "12", "ウエオ": "-64" }, to: 6,
      after: R`かっこの中の絶対値は $\dfrac2{\sqrt2}=\sqrt2$、偏角は $\dfrac\pi6-\dfrac\pi4=-\dfrac\pi{12}$ です。$n$ 乗の偏角 $-\dfrac{n\pi}{12}$ が $\pi$ の整数倍になる最小の $n$ は 12 です。このとき、絶対値は $(\sqrt2)^{12}=64$、偏角は $-\pi$ なので、値は $-64$ です。` },
    { type: "digits", q: R`方程式 $z^4=-8+8\sqrt3\,i$ の解は全部で $[ア]$ 個ある。そのうち、実部と虚部がともに正のものは $\sqrt{[イ]}+i$ である。すべての解を表す点を頂点とする多角形の面積は $[ウ]$ である。`, ans: { "ア": "4", "イ": "3", "ウ": "8" }, to: 6,
      traps: [["ア", "1", R`偏角を $\dfrac{2\pi}3\div4$ だけにしています。$2k\pi$ を足してから 4 で割ると、4 つ出ます。`], ["ウ", "4", R`1 辺を 2 としています。2 は原点から頂点までの距離です。正方形の対角線の長さが 4 です。`]],
      after: R`右辺は絶対値 16、偏角 $\dfrac{2\pi}3$ です。$r=2$、$\theta=\dfrac\pi6+\dfrac{k\pi}2$ なので、解は $\pm(\sqrt3+i),\ \pm(-1+\sqrt3\,i)$ の 4 個です。4 点は対角線の長さが 4 の正方形の頂点で、面積は $\dfrac12\cdot4\cdot4=8$ です。` },
    { type: "digits", q: R`$|z+4|=3|z|$ をみたす点 $z$ の全体は、点 $\dfrac{[ア]}{[イ]}$ を中心とする半径 $\dfrac{[ウ]}{[エ]}$ の円である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "1", "イ": "2", "ウ": "3", "エ": "2" }, to: 7,
      after: R`2 乗して $(z+4)(\overline z+4)=9z\overline z$、整理すると $z\overline z-\dfrac12z-\dfrac12\overline z=2$ です。$\left(z-\dfrac12\right)\left(\overline z-\dfrac12\right)=\dfrac94$ なので、中心は $\dfrac12$、半径は $\dfrac32$ です。実軸の上の $z=2$ と $z=-1$ で確かめられます。` },
    { type: "digits", q: R`点 $z$ が円 $|z|=1$ の上を動くとき、$w=\dfrac{z+1}{z-2}$ で表される点 $w$ は、点 $[アイ]$ を中心とする半径 $[ウ]$ の円をえがく。`, ans: { "アイ": "-1", "ウ": "1" }, to: 8,
      after: R`$z=\dfrac{2w+1}{w-1}$ を $|z|=1$ に入れて $|2w+1|=|w-1|$ です。2 乗すると $4|w|^2+2(w+\overline w)+1=|w|^2-(w+\overline w)+1$、整理すると $|w|^2+w+\overline w=0$、つまり $|w+1|^2=1$ です。点 1 はこの円の上にないので、円の上のどの $w$ にも $z$ があります。` }
  ],

  kyote: [
    { id: "kaiten", title: "2 つの回転を続ける", min: 12,
      lead: [
        R`複素数平面上の点を動かす 2 つの移動を考える。移動 $f$ は、点を原点を中心に $\dfrac\pi2$ だけ回転する。移動 $g$ は、点を点 2 を中心に $\dfrac\pi2$ だけ回転する。回転の角は、反時計回りを正とする。`,
        { draw: zuHata, cap: "図 1", t: "複素数平面の上の旗の形の図形 F。棒は 3+i から 3+3i まで。棒の上半分に、右へ出た三角形の旗が付いている" } ],
      qs: [
        { type: "digits", q: R`(1)(i) 点 $z$ が移動 $f$ で移る点は $iz$ である。また、点 $z$ が移動 $g$ で移る点は $iz+[ア]-[イ]i$ である。`, ans: { "ア": "2", "イ": "2" }, to: 5,
          after: R`$z$ から中心の 2 を引いて $i$ をかけ、2 を足します。$i(z-2)+2=iz+2-2i$ です。` },
        { type: "digits", q: R`(1)(ii) 図 1 の図形 $F$ を移動 $g$ で移した図形は $[ウ]$ である。どの図も、横の軸が実軸、縦の軸が虚軸である。`, ans: { "ウ": 3 }, to: 5,
          sets: [{ for: ["ウ"], opts: [
            { draw: hata(([a, b]) => [-b, a]), t: "棒は −1+3i から −3+3i まで。旗は棒の上側に出ている" },
            { draw: hata(([a, b]) => [2 + b, 2 - a]), t: "棒は 3−i から 5−i まで。旗は棒の下側に出ている" },
            { draw: hata(([a, b]) => [2 - b, 4 - a]), t: "棒は 1+i から −1+i まで。旗は棒の下側に出ている" },
            { draw: hata(([a, b]) => [2 - b, a - 2]), t: "棒は 1+i から −1+i まで。旗は棒の上側に出ている" },
            { draw: hata(([a, b]) => [4 - a, -b]), t: "棒は 1−i から 1−3i まで。旗は棒の左側に出ている" },
            { draw: hata(([a, b]) => [2 - b, a]), t: "棒は 1+3i から −1+3i まで。旗は棒の上側に出ている" } ] }],
          traps: [["ウ", 0, R`原点を中心に回した図形です。点 2 を中心に回します。`], ["ウ", 1, R`時計回りに回しています。角 $\dfrac\pi2$ は正なので、反時計回りです。`], ["ウ", 2, R`棒の位置は合っていますが、旗が裏返っています。旗の先 $4+\dfrac52i$ を (i) の式に入れると $-\dfrac12+2i$ で、棒より上です。`], ["ウ", 4, R`$\pi$ だけ回した図形です。`], ["ウ", 5, R`最後に 2 を足していますが、はじめに 2 を引いていません。$iz+2$ になっています。`]],
          after: R`棒の下の端 $3+i$ は $i(3+i)+2-2i=1+i$ に、上の端 $3+3i$ は $-1+i$ に、旗の先 $4+\dfrac52i$ は $-\dfrac12+2i$ に移ります。` },
        { type: "digits", q: R`(2) $f$ を行ってから $g$ を行う移動は、点 $[エ]$ を中心とする角 $[オ]$ の回転である。また、順を入れかえて $g$ を行ってから $f$ を行う移動は、点 $[カ]$ を中心とする角 $[オ]$ の回転である。`, ans: { "エ": 3, "カ": 2, "オ": 3 }, to: 5,
          sets: [{ for: ["エ", "カ"], opts: [R`$1$`, R`$i$`, R`$1+i$`, R`$1-i$`, R`$-1+i$`, R`$2-2i$`, R`$2+2i$`] }, { for: ["オ"], opts: [R`$\dfrac\pi4$`, R`$\dfrac\pi2$`, R`$\dfrac{3\pi}4$`, R`$\pi$`, R`$\dfrac{3\pi}2$`] }],
          traps: [["エ", 0, R`2 つの中心の真ん中の点です。点 1 は $f$ で $i$ に、続けて $g$ で $1-2i$ に移るので、動いてしまいます。`], ["エ", 5, R`続けた移動の式 $-z+2-2i$ の定数項です。中心は動かない点なので、$z=-z+2-2i$ を解きます。`], ["エ", 2, R`順を入れかえたほうの中心です。`], ["カ", 6, R`続けた移動の式 $-z+2+2i$ の定数項です。中心は動かない点なので、$z=-z+2+2i$ を解きます。`], ["カ", 3, R`$f$ を先に行ったほうの中心です。$g$ が先なら $i(iz+2-2i)$ を計算します。`], ["オ", 1, R`1 回分の角です。$\dfrac\pi2$ の回転を 2 回続けています。`]],
          after: R`$f$ で $iz$ に移した点を、$g$ の式に入れます。$i(iz)+2-2i=-z+2-2i$ です。$z$ の係数 $-1$ の偏角から、角は $\pi$ です。回転の中心は、移動しても動かない点です。$z=-z+2-2i$ を解いて $z=1-i$ です。順を入れかえると $i(iz+2-2i)=-z+2+2i$ となり、動かない点は $1+i$ です。順を変えると、中心が変わります。` },
        { type: "digits", q: R`(3)(i) 点を、原点を中心に $\dfrac\pi3$ だけ回転し、続けて点 2 を中心に $\dfrac{2\pi}3$ だけ回転する移動は、点 $\dfrac{[キ]}{[ク]}-\dfrac{\sqrt{[ケ]}}{[コ]}i$ を中心とする回転である。分数は、それ以上約分できない形で答えよ。`, ans: { "キ": "3", "ク": "2", "ケ": "3", "コ": "2" }, to: 5,
          after: R`$a=\cos\dfrac\pi3+i\sin\dfrac\pi3,\ b=\cos\dfrac{2\pi}3+i\sin\dfrac{2\pi}3$ とすると、$z$ は $b(az-2)+2=abz+2(1-b)$ に移ります。角の和が $\pi$ なので $ab=-1$ です。$z=-z+2(1-b)$ を解いて $z=1-b=\dfrac32-\dfrac{\sqrt3}2i$ です。` },
        { type: "digits", q: R`(3)(ii) $0<\theta<2\pi$ とする。点を、原点を中心に $\theta$ だけ回転し、続けて点 2 を中心に $-\theta$ だけ回転する移動は $[サ]$ である。この移動で、どの点も $[シ]$ だけ離れた点に移る。`, ans: { "サ": 1, "シ": 4 }, to: 5,
          sets: [{ for: ["サ"], opts: ["ある点を中心とする回転", "平行移動", "ある直線に関する対称移動", "どの点も動かさない移動"] }, { for: ["シ"], opts: [R`$2$`, R`$2\sin\theta$`, R`$4\sin\theta$`, R`$2\sin\dfrac\theta2$`, R`$4\sin\dfrac\theta2$`, R`$4\cos\dfrac\theta2$`] }],
          traps: [["サ", 0, R`動かない点があるかを調べます。$z$ は $z+2(1-b)$ に移り、$b\ne1$ なので、動かない点はありません。`], ["サ", 3, R`角は打ち消し合いますが、中心が違うので元の場所には戻りません。原点は、はじめの回転では動かず、次の回転で動きます。`], ["サ", 2, R`$z$ の係数が 1 で、$\overline z$ も出てきません。すべての点が同じ向きに同じだけ動きます。`], ["シ", 0, R`2 つの中心の距離です。$\theta=\pi$ のとき、原点は点 4 に移り、4 だけ動きます。`], ["シ", 2, R`$\theta=\pi$ を入れると 0 になります。このとき原点は点 4 に移り、4 だけ動きます。`], ["シ", 3, R`$|1-b|$ の値です。移動の量は $|2(1-b)|$ です。`]],
          after: R`$b=\cos\theta-i\sin\theta$ とすると、$z$ は $z+2(1-b)$ に移ります。加える数が $z$ によらないので、平行移動です。$|1-b|^2=(1-\cos\theta)^2+\sin^2\theta=2-2\cos\theta=4\sin^2\dfrac\theta2$ で、$0<\dfrac\theta2<\pi$ なので $|2(1-b)|=4\sin\dfrac\theta2$ です。` },
        { type: "choice", q: R`(4) 異なる 2 点 $p,\ q$ をとる。点 $p$ を中心とする角 $\alpha$ の回転と、点 $q$ を中心とする角 $\beta$ の回転について、次の (a)、(b) の正誤の組として正しいものはどれか。ただし、$0<\alpha<2\pi,\ 0<\beta<2\pi$ とする。(a) $\alpha+\beta$ が $2\pi$ の整数倍でなければ、2 つの回転を続けた移動は、ある 1 点を中心とする回転である。……[ス]　(b) 2 つの回転を行う順を入れかえても、続けた結果はいつも同じ移動になる。……[セ]`, cols: ["ス", "セ"], to: 5,
          opts: [{ t: ["正", "正"] }, { t: ["正", "誤"], ok: true, why: R`続けた移動では、$z$ の係数は $\cos(\alpha+\beta)+i\sin(\alpha+\beta)$ で、(a) の条件のとき 1 ではありません。だから動かない点が 1 つ決まり、そこを中心とする回転になります。(b) は、(2) で順を変えると中心が変わったので、誤りです。` }, { t: ["誤", "正"] }, { t: ["誤", "誤"] }],
          traps: [["ス", "誤", R`$z$ の係数を $c$、定数項を $d$ とすると、動かない点は $z=cz+d$ の解です。$c\ne1$ なら、いつも 1 つに決まります。`], ["セ", "正", R`(2) が反例です。順を変えると、中心は $1-i$ から $1+i$ に変わりました。`]] }
      ] },

    { id: "gyakusuu", title: "共役の逆数がえがく図形", min: 12,
      lead: [
        R`0 でない複素数 $z$ に対して、$w=\dfrac1{\overline z}$ とおく。点 $z$ がいろいろな図形の上を動くときの、点 $w$ のえがく図形を調べる。` ],
      qs: [
        { type: "digits", q: R`(1) $z=1+2i$ のとき、$w=\dfrac{[ア]}{[イ]}+\dfrac{[ウ]}{[エ]}i$ である。一般に、$\arg w=[オ]$、$|w|=[カ]$ が成り立つ。ただし、偏角の等式は $2\pi$ の整数倍の違いを除いて考える。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "1", "イ": "5", "ウ": "2", "エ": "5", "オ": 1, "カ": 3 }, to: 4,
          sets: [{ for: ["オ"], opts: [R`$-\arg z$`, R`$\arg z$`, R`$\arg z+\pi$`, R`$\pi-\arg z$`, R`$2\arg z$`] }, { for: ["カ"], opts: [R`$|z|$`, R`$1$`, R`$|z|^2$`, R`$\dfrac1{|z|}$`, R`$\dfrac1{|z|^2}$`] }],
          traps: [["オ", 0, R`$\dfrac1z$ の偏角です。$\overline z$ の偏角が $-\arg z$ で、その逆数なので、もう一度符号が変わります。`], ["オ", 2, R`$z=1+2i$ のとき、$w$ は原点から見て $z$ と同じ側にあります。`], ["カ", 0, R`共役の絶対値は $|z|$ ですが、$w$ はその逆数です。`], ["カ", 4, R`$z=1+2i$ のとき $|z|^2=5$、$|w|^2=\dfrac15$ です。$|w|$ は、その平方根です。`]],
          after: R`$\dfrac1{1-2i}=\dfrac{1+2i}5$ です。共役を取ると偏角の符号が変わり、逆数を取るともう一度変わるので、$w$ の偏角は $z$ と同じです。絶対値は $\dfrac1{|\overline z|}=\dfrac1{|z|}$ です。` },
        { type: "digits", q: R`(2)(i) 点 $z$ が、点 $\dfrac12$ を通り虚軸に平行な直線の上を動くとする。この条件は $z+\overline z=[キ]$ と表せる。$z=\dfrac1{\overline w}$ を代入すると、$w+\overline w=[ク]$ となる。`, ans: { "キ": "1", "ク": 2 }, to: 1,
          sets: [{ for: ["ク"], opts: [R`$1$`, R`$|w|$`, R`$|w|^2$`, R`$2|w|^2$`, R`$w^2$`, R`$\dfrac1{|w|^2}$`] }],
          traps: [["ク", 0, R`$\dfrac1{\overline w}+\dfrac1w=1$ の分母を払います。右辺にも $w\overline w$ がかかります。`], ["ク", 1, R`右辺に残るのは $w\overline w$ です。これは $|w|$ の 2 乗です。`], ["ク", 4, R`$w\overline w$ は $|w|^2$ で、$w^2$ とは別のものです。`], ["ク", 5, R`$\dfrac1{\overline w}+\dfrac1w=\dfrac{w+\overline w}{|w|^2}$ です。これが 1 なので、分母を払うと $|w|^2$ が右辺にかかります。`]],
          after: R`$z$ の実部が $\dfrac12$ なので、$z+\overline z=2\cdot\dfrac12=1$ です。$\dfrac1{\overline w}+\dfrac1w=1$ の両辺に $w\overline w$ をかけると、$w+\overline w=w\overline w=|w|^2$ です。` },
        { type: "digits", q: R`(2)(ii) このとき、点 $w$ のえがく図形は $[ケ]$ である。どの図も、横の軸が実軸、縦の軸が虚軸で、白丸の点は図形にふくまれない。`, ans: { "ケ": 4 }, to: 8,
          sets: [{ for: ["ケ"], opts: [
            { draw: en(1, 1, 2), t: "点 1 を中心とし、原点を通る円。原点の反対側の点 2 が白丸" },
            { draw: en(.5), t: "点 1/2 を通り、虚軸に平行な直線" },
            { draw: en(.5, .5, 0), t: "点 1/2 を中心とし、原点を通る小さい円。原点が白丸" },
            { draw: en(1, 1), t: "点 1 を中心とし、原点を通る円。白丸はない" },
            { draw: en(1, 1, 0), t: "点 1 を中心とし、原点を通る円。原点が白丸" },
            { draw: en(-1, 1, 0), t: "点 −1 を中心とし、原点を通る円。原点が白丸" } ] }],
          traps: [["ケ", 0, R`$z=\dfrac12$ のとき $w=2$ です。点 2 は、実際にとる点です。`], ["ケ", 1, R`$z$ の動く直線です。$z=\dfrac12$ のとき、$w$ は 2 になります。`], ["ケ", 2, R`$z=\dfrac12$ のとき $w=2$ ですが、この円は点 2 を通りません。`], ["ケ", 3, R`$w=\dfrac1{\overline z}$ は 0 になりません。原点は除きます。`], ["ケ", 5, R`$z$ の実部は正で、$w$ は $z$ と同じ偏角なので、$w$ の実部も正です。`]],
          after: R`$|w|^2-w-\overline w=0$ から $(w-1)(\overline w-1)=1$、つまり $|w-1|=1$ です。$w\ne0$ なので、原点を除きます。逆に、この円の上の $w\ne0$ には $z=\dfrac1{\overline w}$ があり、$z$ の実部は $\dfrac12$ です。` },
        { type: "digits", q: R`(3)(i) 点 $z$ が円 $|z-2|=1$ の上を動くとき、点 $w$ は、点 $\dfrac{[コ]}{[サ]}$ を中心とする半径 $\dfrac{[シ]}{[ス]}$ の円をえがく。分数は、それ以上約分できない形で答えよ。`, ans: { "コ": "2", "サ": "3", "シ": "1", "ス": "3" }, to: 8,
          traps: [["コ", "1", R`中心 2 の逆数を取っています。円の中心は、$w$ の円の中心には移りません。両端の $z=1,\ 3$ を入れて確かめます。`]],
          after: R`$\left|\dfrac1{\overline w}-2\right|=1$ の分母を払うと $|1-2\overline w|=|\overline w|$、共役を取っても絶対値は同じなので $|1-2w|=|w|$ です。2 乗して整理すると $|w|^2-\dfrac23w-\dfrac23\overline w+\dfrac13=0$、つまり $\left|w-\dfrac23\right|^2=\dfrac19$ です。$z=1,\ 3$ のとき $w=1,\ \dfrac13$ で、この円の直径の両端になります。` },
        { type: "digits", q: R`(3)(ii) 点 $z$ が、円 $|z-2|=2$ から原点を除いた部分を動くとき、点 $w$ のえがく図形は $[セ]$ である。`, ans: { "セ": 5 }, to: 8,
          sets: [{ for: ["セ"], opts: [R`点 $\dfrac14$ を中心とする半径 $\dfrac14$ の円から、原点を除いたもの`, R`点 $\dfrac12$ を中心とする半径 $\dfrac12$ の円から、原点を除いたもの`, R`点 $\dfrac12$ を通り、虚軸に平行な直線`, R`点 $4$ を通り、虚軸に平行な直線`, R`点 $\dfrac14$ を通り、虚軸に平行な直線から、点 $\dfrac14$ を除いたもの`, R`点 $\dfrac14$ を通り、虚軸に平行な直線`] }],
          traps: [["セ", 0, R`(2) では直線が円になりました。ここでは、原点を通る円が直線になります。$z$ が 0 に近づくと、$|w|$ はいくらでも大きくなります。`], ["セ", 1, R`$z$ が 0 に近づくと、$|w|$ はいくらでも大きくなります。円の中には収まりません。`], ["セ", 2, R`$z=4$ のとき $w=\dfrac14$ です。`], ["セ", 3, R`$z=4$ のとき $w=\dfrac14$ です。逆数を取り忘れています。`], ["セ", 4, R`点 $\dfrac14$ は、$z=4$ のときに実際にとる点です。`]],
          after: R`$|1-2w|=2|w|$ の両辺を 2 で割ると $\left|w-\dfrac12\right|=|w|$ です。2 点 $0,\ \dfrac12$ から等しい距離の点なので、点 $\dfrac14$ を通り虚軸に平行な直線です。この直線は原点を通らないので、どの $w$ にも $z=\dfrac1{\overline w}$ があります。` },
        { type: "digits", q: R`(4) $u=\dfrac1z$ とおく。点 $z$ が (3)(i) の円の上を動くとき、点 $u$ のえがく図形は、点 $w$ のえがく図形 $[ソ]$。点 $z$ が円 $|z-2i|=1$ の上を動くとき、点 $u$ のえがく図形は、点 $w$ のえがく図形 $[タ]$。`, ans: { "ソ": 2, "タ": 0 }, to: 1,
          sets: [{ for: ["ソ", "タ"], rep: true, opts: ["を実軸に関して折り返した、別の図形である", "を虚軸に関して折り返した、別の図形である", "と同じ図形である", R`を原点を中心に $\dfrac\pi2$ だけ回転した、別の図形である`] }],
          traps: [["ソ", 0, R`折り返すことは正しいですが、(3)(i) の図形は実軸に関して対称です。折り返しても、同じ図形になります。`], ["ソ", 1, R`$u=\overline w$ なので、折り返すのは実軸に関してです。`], ["タ", 2, R`$w$ のえがく円の中心は虚軸の上にあり、実軸に関して対称ではありません。折り返すと、別の円になります。`], ["タ", 1, R`$u=\overline w$ なので、折り返すのは実軸に関してです。`], ["タ", 3, R`$u=\overline w$ です。共役を取ることは、回転ではなく折り返しです。`]],
          after: R`$u=\dfrac1z=\overline w$ なので、$u$ の図形は、$w$ の図形を実軸に関して折り返したものです。(3)(i) の円は中心 $\dfrac23$ が実軸の上にあるので、折り返しても同じ円です。円 $|z-2i|=1$ のとき、$w$ の円の中心は $\dfrac23i$ で、$u$ の円の中心は $-\dfrac23i$ です。計算をやり直す必要はありません。` }
      ] }
  ],

  niji: {
    note: R`共テの形では、どの文字でおき、どの式に入れるかが文の中で示されています。二次では、共役を使うか、極形式を使うか、$x+yi$ とおくかを、自分で選びます。京大の 2014〜2026 年度の理系数学では、複素数平面の考えを使う題が、13 年のうち 8 年に 1 題ずつありました（2016〜2021、2024、2025 年度）。そのうち 3 題は、式が割り切れる条件、確率、無限級数の題で、1 の累乗根や極形式を道具として使うものです。答案で書き落としやすいのは、割った式が 0 になる場合、等号が成り立つ点、逆と除く点です。橋の 5 問では、条件を共役の式に直す、商で角と比を読む、$n$ 乗根の和を使う、動ける範囲を絞る、同値な条件でつなぐ、の順に練習します。`,
    ids: ["c13", "c15", "c11", "g15"],
    bridge: [
      { type: "choice", q: R`$z+\dfrac3{z-1}$ が実数となるような点 $z$ の全体はどれか。`, to: 1, opts: [
        { t: R`実軸と円 $|z-1|=\sqrt3$ を合わせた図形から、点 1 を除いたもの`, ok: true, why: R`共役と等しい条件は $(z-\overline z)\left(1-\dfrac3{|z-1|^2}\right)=0$ とまとまります。$z=\overline z$ または $|z-1|^2=3$ で、分母が 0 になる $z=1$ を除きます。` },
        { t: R`円 $|z-1|=\sqrt3$`, why: R`両辺を $z-\overline z$ で割っています。$z=\overline z$ の場合、つまり実軸が落ちています。割らずに積の形にします。` },
        { t: R`実軸と円 $|z-1|=\sqrt3$ を合わせた図形`, why: R`$z=1$ では分母が 0 になり、式の値がありません。実軸から点 1 を除きます。` },
        { t: R`実軸と円 $|z|=\sqrt3$ を合わせた図形から、点 1 を除いたもの`, why: R`$(z-1)(\overline z-1)$ は $|z-1|^2$ です。$|z|^2$ ではありません。` },
        { t: R`実軸から、点 1 を除いたもの`, why: R`$z$ が虚数でも、実数になることがあります。$z=1+\sqrt3\,i$ なら $\dfrac3{\sqrt3\,i}=-\sqrt3\,i$ で、和は 1 です。` } ] },
      { type: "digits", q: R`異なる 3 点 A$(\alpha)$、B$(\beta)$、C$(\gamma)$ が $3\alpha^2+\beta^2+\gamma^2-3\alpha\beta+\beta\gamma-3\gamma\alpha=0$ をみたす。左辺を $\beta-\alpha$ と $\gamma-\alpha$ の式に直して考えると、$\angle BAC=[アイウ]^\circ$、$BC=\sqrt{[エ]}\,AB$ とわかる。`, ans: { "アイウ": "120", "エ": "3" }, to: 5,
        traps: [["エ", "1", R`$BC=AB$ としています。等しいのは AB と AC です。`]],
        after: R`左辺は $(\beta-\alpha)^2+(\beta-\alpha)(\gamma-\alpha)+(\gamma-\alpha)^2$ と直せます。$\beta\ne\alpha$ なので、$w=\dfrac{\gamma-\alpha}{\beta-\alpha}$ とおいて割ると $w^2+w+1=0$ です。両辺に $w-1$ をかけると $w^3=1$ で、$w=1$ は $w^2+w+1=0$ をみたしません。だから $w$ は、1 でない 1 の 3 乗根です。$|w|=1$ から $AB=AC$、偏角が $\pm\dfrac{2\pi}3$ なので $\angle BAC=120^\circ$、この二等辺三角形では $BC=\sqrt3\,AB$ です。` },
      { type: "expr", q: R`$n$ を 3 以上の整数とする。原点 O を中心とする半径 1 の円に内接する正 $n$ 角形の頂点を P$_1$, P$_2$, …, P$_n$ とする。平面上の点 Q について $OQ=r$ とするとき、$QP_1{}^2+QP_2{}^2+\cdots+QP_n{}^2$ を $n$ と $r$ の式で表せ。`, ans: "n*(r^2+1)", vars: ["n", "r"], to: 6,
        traps: [["n*r^2", R`各頂点の絶対値の 2 乗 1 を、$n$ 個分足し忘れています。`], ["r^2+1", R`1 つ分の平均の値です。$n$ 個を足します。`], ["n*(r-1)^2", R`$|z-w|=|z|-|w|$ と、絶対値を分けています。2 乗して展開し、頂点の和が 0 になることを使います。`]],
        after: R`O を原点とし、頂点の 1 つが点 1 になるように複素数平面をとります。頂点は $1,\ \omega,\ \dots,\ \omega^{n-1}$（$\omega=\cos\dfrac{2\pi}n+i\sin\dfrac{2\pi}n$）です。Q を $z$ とすると $|z-\omega^k|^2=|z|^2-z\overline{\omega^k}-\overline z\omega^k+1$ です。$k$ について足すと、頂点の和とその共役の和が 0 なので、間の 2 項は消えます。残りは $n|z|^2+n=n(r^2+1)$ です。Q の向きによりません。` },
      { type: "choice", q: R`点 $z$ が、円 $|z|=1$ の、実部が正の部分を動くとき、$w=\dfrac{z+i}{z-i}$ で表される点 $w$ の全体はどれか。`, to: 8, opts: [
        { t: R`虚軸の、虚部が正の部分`, ok: true, why: R`$w+\overline w$ の分子は $2|z|^2-2=0$ なので、$w$ の実部は 0 です。虚部を計算すると $\dfrac{z+\overline z}{|z-i|^2}$ で、$z$ の実部が正なので正です。逆に $w=ti\ (t>0)$ には、条件に合う $z$ があります。` },
        { t: R`虚軸の全体`, why: R`円 $|z|=1$ の条件だけを使っています。実部が正という条件から、$w$ の虚部の符号が決まります。` },
        { t: R`虚軸から、原点を除いた部分`, why: R`$z\ne-i$ から $w\ne0$ は出ますが、半円だけを動くことをまだ使っていません。` },
        { t: R`虚軸の、虚部が負の部分`, why: R`$z=1$ を入れると $\dfrac{1+i}{1-i}=i$ で、虚部は正です。` },
        { t: R`実軸の、正の部分`, why: R`$z=1$ を入れると $w=i$ です。直径の両端 $i,\ -i$ を見る角が直角なので、$w$ は純虚数です。` } ] },
      { type: "order", q: R`次の問題の答案を、筋の通る順に並べよ。「0 でない複素数 $\alpha,\ \beta$ について、$|\alpha+\beta|=|\alpha|+|\beta|$ が成り立つための必要十分条件は、$\dfrac\beta\alpha$ が正の実数であることである。これを証明せよ。」`, to: 2,
        items: [
          R`$\alpha\ne0$ なので、$w=\dfrac\beta\alpha$ とおくと、$\beta=\alpha w$ である。`,
          R`これを代入し、両辺を $|\alpha|>0$ で割ると、もとの等式は $|1+w|=1+|w|$ と同値である。`,
          R`この両辺は 0 以上なので、2 乗した $1+w+\overline w+|w|^2=1+2|w|+|w|^2$ と同値である。`,
          R`整理すると $w+\overline w=2|w|$ となる。ここで $w=x+yi$（$x,\ y$ は実数）とおくと、$x=\sqrt{x^2+y^2}$ である。`,
          R`$x=\sqrt{x^2+y^2}$ は、「$y=0$ かつ $x\ge0$」と同値である。`,
          R`$\beta\ne0$ より $w\ne0$ なので、これは $w$ が正の実数であることと同値である。` ],
        why: R`2 文字の条件を、商 $w$ だけの条件に直してから計算します。2 乗しても同値なのは、両辺が 0 以上だからです。必要十分条件の証明なので、どの行も「同値」でつなぎます。最後に、除いておいた 0 の場合を使って、$x\ge0$ を $x>0$ に直します。前半は共役のまま、後半は実部と虚部に分けて計算しています。` }
    ]
  },

  miss: [
    [R`$|z|^2$ を $z^2$ に置きかえる`, R`$|z|^2=z\overline z$ です。$z=i$ なら $|z|^2=1$、$z^2=-1$ です。`, 1],
    [R`共役を $z$ だけに取り、係数の $i$ をそのままにする`, R`式の全体に取ります。$\overline{(2+i)z-3i}=(2-i)\overline z+3i$ です。`, 1],
    [R`純虚数の条件を $\overline z=-z$ だけにする`, R`$z=0$ もこの式をみたします。$z\ne0$ を付けます。`, 1],
    [R`$|z+w|=|z|+|w|$ とする`, R`等しくなるのは、2 点が原点から見て同じ向きにあるときと、どちらかが 0 のときだけです。ふつうは 2 乗して展開します。`, 2],
    [R`$-2(\cos\theta+i\sin\theta)$ や $\cos\theta-i\sin\theta$ を極形式とする`, R`前の数は正、かっこの中は $\cos\theta+i\sin\theta$ にそろえます。負なら $\pi$ を足し、$-i$ なら角の符号を変えます。`, 3],
    [R`原点以外の点を中心とする回転で、差を取らずにかける`, R`中心を引く、かける、中心を足す、の順です。中心の点を式に入れて、動かないことを確かめます。`, 5],
    [R`偏角の $2k\pi$ を付けずに、$n$ 乗根を 1 つだけ答える`, R`$n\theta=\arg\alpha+2k\pi$ としてから $n$ で割り、$k=0,\ 1,\ \dots,\ n-1$ の $n$ 個を書きます。`, 6],
    [R`$w$ の式を出して、除く点と逆を調べない`, R`$z$ の分母が 0 になる点、$w$ がとれない値、図形の上のどの $w$ にも $z$ があるかを確かめます。`, 8]
  ]
});
}
