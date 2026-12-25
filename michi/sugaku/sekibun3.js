/* 数学III 積分法。問題と図はすべて自作。計算の確かめは review/michi-sugaku-sekibun3.md */
{
const R = String.raw, { make, seg, poly, path, dot, txt, plot, curve, clip } = FIGS.kit;
const num = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d || 0).replace("-", "−");
/* 数値積分（シンプソンの公式）と、グラフと横軸の間のぬりつぶし */
const area = (f, a, b, n = 200) => { let s = f(a) + f(b); const h = (b - a) / n; for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const under = (x, P, f, a, b, col) => { const n = 80, at = k => a + (b - a) * k / n; poly(x, [P(a, 0), ...Array.from({ length: n + 1 }, (_, k) => P(at(k), f(at(k)))), P(b, 0)], col); };

/* 節 1：x の範囲と t の範囲、帯の幅と高さ */
FIGS.sekibun3Utsuru = host => {
  const H = Math.PI / 2, F = {
    a: { g: x => x * x + 1, f: x => 2 * x / (x * x + 1), k: t => 1 / t, X: 2, Y: 1.15, T: 5, K: 1.15, up: "y＝2x/(x²＋1)", low: "t＝x²＋1 とおいた y＝1/t", xs: [1, 2], ts: [1, 2, 3, 4, 5] },
    b: { g: x => 1 - x, f: x => x * Math.sqrt(Math.max(0, 1 - x)), k: t => (1 - t) * Math.sqrt(Math.max(0, t)), X: 1, Y: .46, T: 1, K: .46, up: "y＝x√(1−x)", low: "t＝1−x とおいた y＝(1−t)√t", xs: [.5, 1], ts: [.5, 1] },
    c: { g: Math.sin, f: x => Math.cos(x) * Math.sin(x) ** 2, k: t => t * t, X: H, Y: .46, T: 1, K: 1.1, up: "y＝sin²x cos x", low: "t＝sin x とおいた y＝t²", xs: [[H / 2, "π/4"], [H, "π/2"]], ts: [.5, 1] } };
  return make(host, { id: "sekibun3Utsuru", label: "上は x のグラフ、下は t に置きかえたグラフ。x を 0 から右へ動かすと、下のグラフの対応する範囲に色がつき、2 つの面積は等しい", h: 400, state: { t: "a", p: 6 },
    controls: [{ type: "choice", id: "t", label: "置きかえ", options: [["a", "t＝x²＋1"], ["b", "t＝1−x"], ["c", "t＝sin x"]] }, { id: "p", label: "x を進める", min: 1, max: 20, step: 1, fmt: v => v * 5 + "%" }],
    draw(x, w, h, st, c) {
      const o = F[st.t], B1 = [22, 26, w - 44, 142], B2 = [22, 224, w - 44, h - 250], P = plot(B1, [0, o.X], [0, o.Y]), Q = plot(B2, [0, o.T], [0, o.K]), v = o.X * st.p / 20, u = v - o.X / 20;
      txt(x, o.up, [8, 12], c.noki, { b: 1 }); txt(x, o.low, [8, 208], c.noki, { b: 1 });
      under(x, P, o.f, 0, v, c.fill); under(x, P, o.f, u, v, c.red); const [l, r] = [o.g(0), o.g(v)].sort((a, b) => a - b), [l2, r2] = [o.g(u), o.g(v)].sort((a, b) => a - b); under(x, Q, o.k, l, r, c.fill); under(x, Q, o.k, l2, r2, c.red);
      const jiku = (A, B, E, tk) => { seg(x, A(0, 0), A(E, 0), c.sub, 1.3); seg(x, A(0, 0), [A(0, 0)[0], B[1] - 4], c.sub, 1.3); for (const k of [0, ...tk]) { const [a, s] = Array.isArray(k) ? k : [k, num(k)]; seg(x, [A(a, 0)[0], A(a, 0)[1] - 3], [A(a, 0)[0], A(a, 0)[1] + 3], c.sub, 1.3); txt(x, s, [A(a, 0)[0], A(a, 0)[1] + 14], c.sub, { a: "center", s: 12 }); } };
      jiku(P, B1, o.X, o.xs); jiku(Q, B2, o.T, o.ts); path(x, curve(P, o.f, 0, o.X, [-1, 9], 240), c.ink, 2.4); clip(x, [B2[0], B2[1] - 4, B2[2] + 2, B2[3] + 6], () => path(x, curve(Q, o.k, st.t === "a" ? .8 : 0, o.T, [-1, 9], 240), c.ink, 2.4));
      dot(x, P(v, 0), 6, c.red, c.paper); dot(x, Q(o.g(v), 0), 6, c.red, c.paper); dot(x, Q(o.g(0), 0), 5, c.ink, c.paper);
    },
    read(st) { const o = F[st.t], v = o.X * st.p / 20, t = o.g(v), s = Math.abs(area(o.k, o.g(0), t)); return `x：0 → ${num(v)}　t：${num(o.g(0))} → ${num(t)}　面積　上 ${num(area(o.f, 0, v), 3)}　下 ${num(s, 3)}`; } });
};
FIG_TASKS.sekibun3Utsuru = ["t＝x²＋1 で x を動かし、同じ幅の赤い帯が、下のグラフではどこで広く、どこで狭くなるかを見る", "t＝1−x に切りかえ、x が右へ進むとき、t がどちらへ動くかを見る"];

/* 節 6：細い長方形の和 */
FIGS.sekibun3Naga = host => {
  const F = { a: [x => x * x, 1 / 3], b: [Math.sqrt, 2 / 3], c: [x => 1 / (1 + x), Math.log(2)] }, sum = st => { const f = F[st.t][0], n = st.n; let s = 0; for (let k = 0; k < n; k++) s += f((k + st.e) / n); return s / n; };
  return make(host, { id: "sekibun3Naga", label: "0 から 1 までのグラフの下を、幅 1/n の長方形 n 本でおおった図。長方形の高さは、右の端か左の端での関数の値", h: 300, state: { t: "a", n: 5, e: 1 },
    controls: [{ type: "choice", id: "t", label: "関数", options: [["a", "x²"], ["b", "√x"], ["c", "1/(1＋x)"]] }, { type: "choice", id: "e", label: "高さをとる所", options: [[1, "右の端"], [0, "左の端"]] }, { id: "n", label: "本数 n", min: 1, max: 60, step: 1 }],
    draw(x, w, h, st, c) {
      const f = F[st.t][0], B = [26, 16, w - 44, h - 46], P = plot(B, [0, 1], [0, 1.08]), n = st.n;
      for (let k = 0; k < n; k++) { const y = f((k + st.e) / n); poly(x, [P(k / n, 0), P(k / n, y), P((k + 1) / n, y), P((k + 1) / n, 0)], c.fill, c.noki, n > 30 ? .6 : 1.2); }
      seg(x, P(0, 0), P(1.03, 0), c.sub, 1.3); seg(x, P(0, 0), [P(0, 0)[0], B[1] - 6], c.sub, 1.3); for (const v of [0, .5, 1]) txt(x, num(v), [P(v, 0)[0], P(v, 0)[1] + 14], c.sub, { a: "center", s: 12 }); txt(x, "1", [P(0, 1)[0] - 6, P(0, 1)[1]], c.sub, { a: "right", s: 12 });
      path(x, curve(P, f, 0, 1, [-1, 2], 200), c.red, 2.8);
    },
    read(st) { const s = sum(st), I = F[st.t][1]; return `長方形の和 ${num(s, 4)}　定積分 ${num(I, 4)}　差 ${num(s - I, 4)}`; } });
};
FIG_TASKS.sekibun3Naga = ["x² で n を増やし、右の端と左の端のどちらでも、和が同じ値に近づくかを見る", "1/(1＋x) に切りかえ、右の端でとった和が、定積分より大きいか小さいかを見る"];

/* 節 8：回転体と、その切り口 */
FIGS.sekibun3Mawasu = host => {
  const F = { a: { f: Math.sqrt, g: x => x / 2, X: 4, M: 2.1 }, b: { f: x => x, g: x => x * x - 2 * x, X: 3, M: 3.1 } }, at = st => F[st.t].X * st.p / 20, hankei = (o, v) => { const a = o.f(v), b = o.g(v); return [Math.max(Math.abs(a), Math.abs(b)), a * b < 0 ? 0 : Math.min(Math.abs(a), Math.abs(b))]; }, D = w => Math.min(w * .44, 220);
  return make(host, { id: "sekibun3Mawasu", label: "左は 2 つのグラフで囲まれた部分と、それを x 軸のまわりに回した立体の輪郭。右は、選んだ位置での立体の切り口", h: w => D(w) + 40, state: { t: "a", p: 8 },
    controls: [{ type: "choice", id: "t", label: "囲む 2 つの式", options: [["a", "√x と x/2"], ["b", "x と x²−2x"]] }, { id: "p", label: "切る位置", min: 1, max: 19, step: 1, fmt: v => v * 5 + "%" }],
    draw(x, w, h, st, c) {
      const o = F[st.t], d = D(w), B = [10, 30, w - d - 34, d], P = plot(B, [0, o.X], [-o.M, o.M]), v = at(st), [Ro, Ri] = hankei(o, v), C = [w - d / 2 - 6, 30 + d / 2], u = d / 2 / o.M, n = 90, X = Array.from({ length: n + 1 }, (_, i) => o.X * i / n);
      txt(x, "横から見た図", [B[0], 12], c.sub); txt(x, "切り口", [C[0], 12], c.sub, { a: "center" });
      poly(x, [...X.map(t => P(t, o.f(t))), ...X.slice().reverse().map(t => P(t, o.g(t)))], c.fill, c.noki, 2.2);
      for (const s of [1, -1]) path(x, X.map(t => P(t, s * hankei(o, t)[0])), c.sub, 1.3, [4, 4]);
      seg(x, P(0, 0), [B[0] + B[2] + 6, P(0, 0)[1]], c.ink, 1.5); txt(x, "x", [B[0] + B[2] + 10, P(0, 0)[1]], c.ink, { s: 14 });
      seg(x, P(v, o.f(v)), P(v, o.g(v)), c.red, 4);
      x.beginPath(); x.arc(...C, Ro * u, 0, 7); x.moveTo(C[0] + Ri * u, C[1]); x.arc(...C, Ri * u, 0, 7); x.fillStyle = c.redfill; x.fill("evenodd"); x.setLineDash([]); x.strokeStyle = c.red; x.lineWidth = 2; for (const r of [Ro, Ri]) if (r * u > .5) { x.beginPath(); x.arc(...C, r * u, 0, 7); x.stroke(); }
      seg(x, [C[0], C[1] - o.f(v) * u], [C[0], C[1] - o.g(v) * u], c.red, 4); dot(x, C, 3.5, c.ink);
    },
    read(st) { const o = F[st.t], v = at(st), [a, b] = hankei(o, v); return `x＝${num(v)}　外の半径 ${num(a)}　内の半径 ${num(b)}　切り口の面積 π×${num(a * a - b * b)}`; } });
};
FIG_TASKS.sekibun3Mawasu = ["√x と x/2 で切る位置を動かし、切り口の面積が、赤い線の長さだけで決まるかどうかを確かめる", "x と x²−2x に切りかえ、切り口の穴がある所とない所の境目を探す"];

/* 動かない図 */
const ougi = z => z.graph(230, 218, { x: [0, 2.35], y: [0, 2.35], xt: [[1, "1"], [2, "2"]], yt: [[2, "2"]] }, G => { const s = Math.sqrt(3), arc = (a, b) => Array.from({ length: 41 }, (_, i) => { const t = a + (b - a) * i / 40; return [2 * Math.cos(t), 2 * Math.sin(t)]; }); return [G.poly([[0, 0], [1, 0], ...arc(Math.PI / 3, Math.PI / 2)]), G.chain(arc(0, Math.PI / 2)), G.seg(0, 0, 1, s), G.seg(1, 0, 1, s), G.text(.32, 1.3, "扇形"), G.text(.69, .34, "三角形"), G.dot(1, s), G.text(1, s, "(1, √3)", 8, -6, "start")]; });
const kai = z => z.graph(300, 170, { x: [0, 5.4], y: [0, 1.15], xt: [1, 2, 3, 4, 5].map(k => [k, String(k)]), yt: [[1, "1"]] }, G => [[1, 2, 3, 4].map(k => G.poly([[k, 0], [k, 1 / (k + 1)], [k + 1, 1 / (k + 1)], [k + 1, 0]])), [1, 2, 3, 4].map(k => [G.chain([[k, 0], [k, 1 / k], [k + 1, 1 / k], [k + 1, 0]], "thin"), G.seg(k, 1 / (k + 1), k + 1, 1 / (k + 1), "thin")]), G.f(x => 1 / x, "main", [.88, 5.3]), G.text(2.3, .62, "*y*＝1/*x*", 0, 0, "start")]);
const kizami = z => { const f = x => 62 + .0062 * (x - 30) ** 2 - .0000145 * (x - 30) ** 3, Y = x => 180 - f(x) * .72, a = 130, b = 210; return z.svg(290, 160, z.chain(Array.from({ length: 61 }, (_, i) => { const x = 20 + i * 4; return [x, Y(x)]; }), "main"), z.line(a, Y(a), b, Y(a)), z.line(b, Y(a), b, Y(b)), z.line(a, Y(a), b, Y(b), "bold"), z.dot(a, Y(a)), z.dot(b, Y(b)), z.text(170, Y(a) + 17, "Δ*x*"), z.text(b + 8, (Y(a) + Y(b)) / 2 + 5, "Δ*y*", "start"), z.text(b - 8, Y(b) - 12, "*t*＋Δ*t*", "end"), z.text(a - 4, Y(a) - 10, "*t*", "end")); };
const tsutsu = z => z.graph(250, 190, { x: [0, 3.5], y: [0, 2.5], xt: [[3, "*a*"], [1.5, "*x*"]], yt: [] }, G => { const f = x => 2.1 * Math.cos(x * Math.PI / 6), P = Array.from({ length: 41 }, (_, i) => [i * 3 / 40, f(i * 3 / 40)]); return [G.poly([[0, 0], ...P]), G.chain(P), G.seg(0, f(1.5), 1.5, f(1.5), "bold"), G.seg(1.5, 0, 1.5, f(1.5), "thin dash"), G.dot(1.5, f(1.5)), G.text(.75, .7, "*D*"), G.text(1.9, 1.75, "*y*＝*f*(*x*)", 2, 0, "start")]; });
const obi = z => z.graph(250, 190, { x: [0, 4], y: [0, 3.3], xt: [[1.1, "*a*"], [2.9, "*a*＋*h*"]], yt: [], o: false }, G => { const f = x => .55 + .27 * x * x, P = Array.from({ length: 41 }, (_, i) => { const x = 1.1 + i * 1.8 / 40; return [x, f(x)]; }); return [G.poly([[1.1, f(2.9)], ...P]), G.chain([[1.1, 0], [1.1, f(2.9)], [2.9, f(2.9)], [2.9, 0]], "bold"), G.f(f, "main", [0, 3.15]), G.text(1.62, 2.05, "*E*")]; });
const matagu = z => z.graph(260, 230, { x: [-2.6, 1.8], y: [-3.4, 1.6], xt: [], o: false }, G => { const T = Array.from({ length: 61 }, (_, i) => -2 + i / 20); return [G.poly(T.map(x => [x, 1 - x * x])), G.f(x => 1 - x * x, "main", [-2.12, 1.5]), G.seg(-2.4, -3.4, 1.6, .6, "bold"), G.text(-2, 0, "−2", 0, -8), G.seg(-2, 0, -2, -3, "thin dash"), G.text(1, 0, "1", 3, -15), G.text(.35, -1.7, "*y*＝*x*−1", 0, 0, "start"), G.text(-.75, .95, "*y*＝1−*x*^{2}", 0, 0, "end"), G.text(0, 0, "O", 6, 16, "start")]; });

MICHI.add({
  sub: "sugaku", id: "sekibun3", name: "積分法", course: "数学III", order: 180, need: ["bibun3", "sekibun2"],
  goal: "分数、根号、三角関数、指数・対数をふくむ式の形を見て積分の方法を選び、面積、体積、曲線の長さ、和の極限を求められるようになる。",

  lesson: [
    { name: "基本の不定積分",
      body: [
        R`積分は、微分の逆です。微分法の単元で増えた公式を逆向きに読むと、積分できる関数も増えます。`,
        R`$(x^{p+1})'=(p+1)x^p$ は、指数が分数や負の数でも使えました。だから $p\ne-1$ のとき **$\displaystyle\int x^p\,dx=\dfrac{x^{p+1}}{p+1}+C$** です。$\sqrt x=x^{\frac12}$ なら $\dfrac23x^{\frac32}+C$ となります。$C$ は積分定数です。`,
        R`$p=-1$ だけは、分母が 0 になって使えません。代わりに $(\log|x|)'=\dfrac1x$ があるので、**$\displaystyle\int\dfrac1x\,dx=\log|x|+C$** です。$x<0$ でも使えるように、絶対値を付けます。$\displaystyle\int_{-3}^{-2}\dfrac1x\,dx=\log2-\log3$ です。$-1$ から 1 までのように、範囲が 0 をまたぐときは使えません。`,
        R`三角関数は $\displaystyle\int\cos x\,dx=\sin x+C,\ \int\sin x\,dx=-\cos x+C$ です。$\sin x$ のほうに「−」が付きます。$\displaystyle\int\dfrac{dx}{\cos^2x}=\tan x+C,\ \int\dfrac{dx}{\sin^2x}=-\dfrac1{\tan x}+C$ も、右辺を微分して確かめられます。$\dfrac{dx}{\cos^2x}$ は $\dfrac1{\cos^2x}\,dx$ のことです。`,
        R`指数関数は $\displaystyle\int e^x\,dx=e^x+C$ です。底が $a$ のときは、$(a^x)'=a^x\log a$ なので $\displaystyle\int a^x\,dx=\dfrac{a^x}{\log a}+C$ です。`,
        R`中身が 1 次式の $\cos3x$ はどうでしょう。$(\sin3x)'=3\cos3x$ なので、3 で割って $\displaystyle\int\cos3x\,dx=\dfrac13\sin3x+C$ です。一般に、$F'(x)=f(x)$ のとき **$\displaystyle\int f(ax+b)\,dx=\dfrac1aF(ax+b)+C$**（$a\ne0$）です。`,
        R`**割って直せるのは、中身が 1 次式のときだけ**です。$\cos(x^2)$ の積分を $\dfrac{\sin(x^2)}{2x}$ としても、微分するとき分母の $2x$ も変わるので、元に戻りません。` ],
      ex: { q: R`定積分 $\displaystyle\int_1^4\dfrac{(x-1)^2}{x\sqrt x}\,dx$ を求めよ。`,
        steps: [
          [R`$\dfrac{x^2-2x+1}{x^{\frac32}}=x^{\frac12}-2x^{-\frac12}+x^{-\frac32}$`, R`展開してから、$x\sqrt x=x^{\frac32}$ で項ごとに割ります。$x^p$ の和になれば、積分できます。`],
          [R`$\left[\dfrac23x^{\frac32}-4x^{\frac12}-2x^{-\frac12}\right]_1^4$`, R`指数に 1 を足し、その数で割ります。$-\dfrac32+1=-\dfrac12$ なので、最後の項は $-2$ 倍です。`],
          [R`$=\left(\dfrac{16}3-8-1\right)-\left(\dfrac23-4-2\right)$`, R`$4^{\frac32}=8,\ 4^{-\frac12}=\dfrac12$ です。`],
          [R`$=-\dfrac{11}3+\dfrac{16}3=\dfrac53$`, R`$1\le x\le4$ で中の式は 0 以上なので、値が正であることも合っています。`] ],
        a: R`$\dfrac53$` },
      check: { type: "choice", q: R`$x\ne\dfrac12$ のすべての $x$ で使える不定積分 $\displaystyle\int\dfrac{dx}{1-2x}$ はどれか。$C$ は積分定数とする。`, to: 0, opts: [
        { t: R`$-\dfrac12\log|1-2x|+C$`, ok: true, why: R`微分すると $-\dfrac12\cdot\dfrac{-2}{1-2x}=\dfrac1{1-2x}$ に戻ります。` },
        { t: R`$\log|1-2x|+C$`, why: R`$x$ の係数 $-2$ で割っていません。微分すると $\dfrac{-2}{1-2x}$ になります。` },
        { t: R`$-\dfrac12\log(1-2x)+C$`, why: R`$x>\dfrac12$ では $1-2x<0$ なので、対数が決まりません。絶対値を付けます。` },
        { t: R`$\dfrac2{(1-2x)^2}+C$`, why: R`微分しています。$\dfrac1{1-2x}$ の指数は $-1$ なので、積分すると対数が出ます。` } ] } },

    { name: "置換積分", fig: "sekibun3Utsuru",
      body: [
        R`$2x(x^2+1)^3$ を積分します。$(x^2+1)^4$ を微分すると $4(x^2+1)^3\cdot2x$ なので、答えは $\dfrac14(x^2+1)^4+C$ です。うまくいくのは、**中身 $x^2+1$ の微分 $2x$ が、外にかかっている**からです。`,
        R`中身を $t=g(x)$ とおきます。$F'(t)=f(t)$ のとき、合成関数の微分から $\{F(g(x))\}'=f(g(x))g'(x)$ です。逆に読むと $\displaystyle\int f(g(x))g'(x)\,dx=\int f(t)\,dt$ となります。これを**置換積分**といいます。`,
        R`計算では、$\dfrac{dt}{dx}=2x$ を $dt=2x\,dx$ と書き、$2x\,dx$ をまとめて $dt$ に置きかえます。`,
        R`**定積分では、範囲も $t$ に直します。**$\displaystyle\int_0^12x(x^2+1)^3\,dx$ なら、$x$ が 0 から 1 まで動くとき $t$ は 1 から 2 まで動くので、$\displaystyle\int_1^2t^3\,dt=\dfrac{15}4$ です。$x$ に戻す必要はありません。`,
        R`$x\sqrt{1-x}$ では $t=1-x$ とおきます。$x=1-t,\ dx=-dt$ で、$x$ が 0 から 1 まで動くと $t$ は 1 から 0 へ動きます。$\displaystyle\int_1^0(1-t)\sqrt t\,(-dt)=\int_0^1(1-t)\sqrt t\,dt$ となり、「−」は上端と下端の入れかえで消えます。`,
        R`分子が分母の微分なら、$t$ を分母にして $\displaystyle\int\dfrac{g'(x)}{g(x)}\,dx=\log|g(x)|+C$ です。$\tan x=-\dfrac{(\cos x)'}{\cos x}$ なので、$\displaystyle\int\tan x\,dx=-\log|\cos x|+C$ です。`,
        R`置換が使えるのは、$dx$ もふくめて、残りを全部 $t$ で書けるときです。書けなければ、おき方を変えます。` ],
      ex: { q: R`定積分 $\displaystyle\int_0^3\dfrac x{\sqrt{x+1}}\,dx$ を求めよ。`,
        steps: [
          [R`$t=\sqrt{x+1}$ とおくと $x=t^2-1$`, R`根号ごと $t$ とおくと、根号が消えます。`],
          [R`$dx=2t\,dt$`, R`$x=t^2-1$ を $t$ で微分しました。$dx$ をそのまま $dt$ と書き直してはいけません。`],
          [R`$x$ が 0 から 3 まで動くとき、$t$ は 1 から 2 まで動く`, R`範囲の両端を、$t=\sqrt{x+1}$ に入れます。`],
          [R`$\displaystyle\int_1^2\dfrac{t^2-1}t\cdot2t\,dt=2\int_1^2(t^2-1)\,dt$`, R`分母の $t$ が約分され、整式になりました。`],
          [R`$=2\left[\dfrac{t^3}3-t\right]_1^2=2\left\{\dfrac23-\left(-\dfrac23\right)\right\}=\dfrac83$`, R`$x$ に戻さず、$t$ の値を入れます。`] ],
        a: R`$\dfrac83$` },
      check: { type: "expr", q: R`定積分 $\displaystyle\int_1^2x(x^2-1)^3\,dx$ の値を求めよ。`, ans: "81/8", to: 1,
        traps: [["15/8", R`$t=x^2-1$ とおいたのに、範囲を $x$ の 1 から 2 のままにしています。$t$ は 0 から 3 まで動きます。`], ["81/4", R`$dt=2x\,dx$ なので、$x\,dx=\dfrac12dt$ です。$\dfrac12$ を落としています。`], ["81/2", R`$\dfrac12$ をかける所で、2 をかけています。`], ["27/2", R`$t^3$ を積分せずに、$t=3$ を入れています。`]],
        after: R`$t=x^2-1$ とおくと $x\,dx=\dfrac12dt$ で、$t$ は 0 から 3 まで動きます。$\dfrac12\displaystyle\int_0^3t^3\,dt=\dfrac12\cdot\dfrac{81}4=\dfrac{81}8$ です。` } },

    { name: "部分積分",
      body: [
        R`$x\cos x$ は、中身の微分が外にかかった形ではありません。種類の違う関数の積には、積の微分を逆に使います。$\{f(x)g(x)\}'=f'(x)g(x)+f(x)g'(x)$ から、次の式が出ます。`,
        R`**$\displaystyle\int f(x)g'(x)\,dx=f(x)g(x)-\int f'(x)g(x)\,dx$**　これを**部分積分**といいます。積の片方を積分し、もう片方を微分して、別の積分に取りかえる方法です。`,
        R`$x\cos x$ で $x$ を微分する側、$\cos x$ を積分する側にすると、$x\sin x-\displaystyle\int\sin x\,dx=x\sin x+\cos x+C$ です。逆にすると $\dfrac{x^2}2\sin x$ が残り、前より難しくなります。**微分すると簡単になるほうを、微分する側**にします。`,
        R`$x$ や $x^2$ に、$e^x,\ \sin x,\ \cos x$ がかかっていれば、$x$ のほうを微分します。$\log x$ があれば、$\log x$ を微分します。$\log x$ だけのときは $1\cdot\log x$ とみて、$x\log x-\displaystyle\int x\cdot\dfrac1x\,dx=x\log x-x+C$ です。`,
        R`定積分では $\displaystyle\int_a^bf(x)g'(x)\,dx=\Big[f(x)g(x)\Big]_a^b-\int_a^bf'(x)g(x)\,dx$ です。後ろの項の「−」と、$\sin x$ を積分して出る「−」が重なりやすいので、かっこを付けて 1 行ずつ書きます。`,
        R`$e^x\sin x$ は、2 回くり返すと元の積分が出てきます。$I=\displaystyle\int_0^\pi e^x\sin x\,dx$ とおくと、$I=\Big[e^x\sin x\Big]_0^\pi-\displaystyle\int_0^\pi e^x\cos x\,dx=0-\left(\Big[e^x\cos x\Big]_0^\pi+I\right)=e^\pi+1-I$ です。$I$ の方程式とみて、$I=\dfrac{e^\pi+1}2$ となります。` ],
      ex: { q: R`定積分 $\displaystyle\int_0^1x^2e^{2x}\,dx$ を求めよ。`,
        steps: [
          [R`$\left[x^2\cdot\dfrac{e^{2x}}2\right]_0^1-\displaystyle\int_0^12x\cdot\dfrac{e^{2x}}2\,dx=\dfrac{e^2}2-\int_0^1xe^{2x}\,dx$`, R`$x^2$ を微分、$e^{2x}$ を積分します。$e^{2x}$ の積分は $\dfrac{e^{2x}}2$ です。`],
          [R`$\displaystyle\int_0^1xe^{2x}\,dx=\left[x\cdot\dfrac{e^{2x}}2\right]_0^1-\int_0^1\dfrac{e^{2x}}2\,dx$`, R`$x$ が残っているので、もう 1 回行います。微分する側と積分する側は、入れかえません。`],
          [R`$=\dfrac{e^2}2-\left[\dfrac{e^{2x}}4\right]_0^1=\dfrac{e^2}2-\dfrac{e^2-1}4$`, R`下端の値も引きます。$e^0=1$ です。`],
          [R`$\dfrac{e^2}2-\left(\dfrac{e^2}2-\dfrac{e^2-1}4\right)=\dfrac{e^2-1}4$`, R`かっこを付けて引くと、符号を間違えにくくなります。`] ],
        a: R`$\dfrac{e^2-1}4$` },
      check: { type: "expr", q: R`定積分 $\displaystyle\int_1^ex^2\log x\,dx$ の値を求めよ。自然対数の底は e と書け。`, ans: "(2e^3+1)/9", to: 2,
        traps: [["(4e^3-1)/9", R`部分積分の後ろの項を、足しています。引き算です。`], ["(2e^3-1)/9", R`$-\left[\dfrac{x^3}9\right]_1^e$ の、下端の符号を取り違えています。$-\dfrac{e^3-1}9$ です。`], ["(e^3-1)/3", R`$x^2$ と $\log x$ を別々に積分して、かけています。$\displaystyle\int_1^e\log x\,dx=1$ です。`], ["2e^3/9", R`後ろの項で、下端の 1 を入れた値を引き忘れています。`]],
        after: R`$\log x$ を微分する側にします。$\left[\dfrac{x^3}3\log x\right]_1^e-\displaystyle\int_1^e\dfrac{x^3}3\cdot\dfrac1x\,dx=\dfrac{e^3}3-\dfrac{e^3-1}9=\dfrac{2e^3+1}9$ です。` } },

    { name: "和に直す",
      body: [
        R`積や商のままでは積分できなくても、足し算と引き算に直せば、項ごとに積分できます。分数式と三角関数で、この直し方をよく使います。`,
        R`**分子の次数が分母以上なら、先に割ります。**$\dfrac{x^2}{x+1}=x-1+\dfrac1{x+1}$ なので、積分は $\dfrac{x^2}2-x+\log|x+1|+C$ です。`,
        R`**分母が因数分解できれば、部分分数に分けます。**$\dfrac{5x+1}{(x-1)(x+2)}=\dfrac a{x-1}+\dfrac b{x+2}$ とおいて分母を払うと、$5x+1=a(x+2)+b(x-1)$ です。両辺は整式なので、$x=1$ や $x=-2$ を入れても成り立ちます。$x=1$ で $a=2$、$x=-2$ で $b=3$ です。`,
        R`分母に $(x-1)^2$ のような 2 乗の因数があれば、$\dfrac a{x-1}+\dfrac b{(x-1)^2}$ と、2 つの項を用意します。`,
        R`**三角関数の 2 乗は、次数を下げます。**2 倍角の公式から $\sin^2x=\dfrac{1-\cos2x}2,\ \cos^2x=\dfrac{1+\cos2x}2$ です。`,
        R`**角の違う積は、和に直します。**加法定理の $\sin(\alpha+\beta)$ と $\sin(\alpha-\beta)$ の式を足して 2 で割ると $\sin\alpha\cos\beta=\dfrac12\{\sin(\alpha+\beta)+\sin(\alpha-\beta)\}$ です。$\cos$ の式からは $\cos\alpha\cos\beta=\dfrac12\{\cos(\alpha+\beta)+\cos(\alpha-\beta)\}$ と $\sin\alpha\sin\beta=\dfrac12\{\cos(\alpha-\beta)-\cos(\alpha+\beta)\}$ が出ます。`,
        R`3 乗のような**奇数乗は、1 つはずして置換**します。$\sin^3x=(1-\cos^2x)\sin x$ なので、$t=\cos x$ とおけば整式の積分です。`,
        R`**$\dfrac1{\cos x}$ も、$\cos x$ を 1 つ作って置換**します。分母と分子に $\cos x$ をかけると $\dfrac{\cos x}{1-\sin^2x}$ なので、$t=\sin x$ とおけば $\displaystyle\int\dfrac{dt}{1-t^2}$ です。$\dfrac1{1-t^2}=\dfrac12\left(\dfrac1{1+t}+\dfrac1{1-t}\right)$ と分けて、$\displaystyle\int\dfrac{dx}{\cos x}=\dfrac12\log\dfrac{1+\sin x}{1-\sin x}+C$ となります。$\dfrac1{1-t}$ の積分は $-\log|1-t|$ で、「−」が付きます。` ],
      ex: { q: R`定積分 $\displaystyle\int_2^4\dfrac{x^2+3}{x^2-1}\,dx$ を求めよ。`,
        steps: [
          [R`$\dfrac{x^2+3}{x^2-1}=1+\dfrac4{x^2-1}$`, R`分子と分母の次数が同じなので、先に割ります。`],
          [R`$\dfrac4{(x-1)(x+1)}=\dfrac2{x-1}-\dfrac2{x+1}$`, R`$4=a(x+1)+b(x-1)$ に $x=1,\ -1$ を入れて、$a=2,\ b=-2$ です。`],
          [R`$\Big[x+2\log|x-1|-2\log|x+1|\Big]_2^4$`, R`項ごとに積分します。$x=\pm1$ が範囲に入っていないことも確かめます。`],
          [R`$=(4+2\log3-2\log5)-(2-2\log3)=2+4\log3-2\log5$`, R`$\log1=0$ です。`] ],
        a: R`$2+4\log3-2\log5$（$2+2\log\dfrac95$ と書いてもよい）` },
      check: { type: "expr", q: R`定積分 $\displaystyle\int_0^{\frac\pi4}\sin3x\sin x\,dx$ の値を求めよ。`, ans: "1/4", to: 3,
        traps: [["-1/4", R`$\cos(\alpha-\beta)$ と $\cos(\alpha+\beta)$ の順が逆です。加法定理で $\cos(\alpha-\beta)$ のほうに $+\sin\alpha\sin\beta$ が付きます。`], ["1/2", R`和に直すときの $\dfrac12$ か、$\cos2x$ を積分するときの $\dfrac12$ の、どちらかを落としています。`], ["1", R`和に直すときの $\dfrac12$ と、$\cos2x$ を積分するときの $\dfrac12$ を、両方とも落としています。`]],
        after: R`$\sin3x\sin x=\dfrac12(\cos2x-\cos4x)$ です。$\dfrac12\left[\dfrac{\sin2x}2-\dfrac{\sin4x}4\right]_0^{\frac\pi4}=\dfrac12\cdot\dfrac12=\dfrac14$ となります。` } },

    { name: "道を選ぶ",
      body: [
        R`$\displaystyle\int_0^1\sqrt{4-x^2}\,dx$ では、中身の微分 $-2x$ が外にないので、$t=4-x^2$ とおいても進みません。$4-4\sin^2\theta=4\cos^2\theta$ を使うと、根号がはずせます。`,
        R`$x=2\sin\theta$ とおくと $dx=2\cos\theta\,d\theta$ で、$\theta$ は 0 から $\dfrac\pi6$ まで動きます。ここでは $\cos\theta>0$ なので $\sqrt{4\cos^2\theta}=2\cos\theta$ です。値は $\displaystyle\int_0^{\frac\pi6}4\cos^2\theta\,d\theta=\Big[2\theta+\sin2\theta\Big]_0^{\frac\pi6}=\dfrac\pi3+\dfrac{\sqrt3}2$ で、図の扇形と三角形の面積の和に合います。`,
        { draw: ougi, t: "原点を中心とする半径 2 の円の、右上の 4 分の 1。横が 0 から 1 までの部分が塗ってあり、原点と円の上の点 (1, √3) を結ぶ線で、扇形と三角形に分かれている" },
        R`$a>0$ のとき、**$\sqrt{a^2-x^2}$ には $x=a\sin\theta$、$\dfrac1{x^2+a^2}$ には $x=a\tan\theta$** を考えます。$1+\tan^2\theta=\dfrac1{\cos^2\theta}$ が、$dx=\dfrac a{\cos^2\theta}\,d\theta$ と打ち消し合います。`,
        R`**$\sqrt{\sin^2x}$ は $|\sin x|$** です。$\sin x<0$ の所があれば、そこで区切って符号を変えます。根号の中が $1\pm\cos x$ のときは、**半角の式 $1+\cos x=2\cos^2\dfrac x2,\ 1-\cos x=2\sin^2\dfrac x2$** で、2 乗の形にします。$0\le x\le\dfrac\pi2$ では $\cos\dfrac x2>0$ なので、$\displaystyle\int_0^{\frac\pi2}\sqrt{1+\cos x}\,dx=\sqrt2\int_0^{\frac\pi2}\cos\dfrac x2\,dx=2$ です。`,
        R`範囲が $-a$ から $a$ までで、その全体で連続なら、先に対称を見ます。$f(-x)=f(x)$ の関数を**偶関数**、$f(-x)=-f(x)$ の関数を**奇関数**といいます。定積分は、偶関数なら 0 から $a$ までの 2 倍、奇関数なら 0 です。$\cos x$ は偶関数、$\sin x,\ \tan x$ は奇関数です。`,
        R`式を見たら、次の順に試します。(1) 展開、約分で基本の形になるか。(2) 中身の微分が外にあるか（置換）。(3) 分数か（割る、分ける）。(4) $\sin x,\ \cos x$ だけの式か（和に直す、1 つはずす）。(5) 種類の違う関数の積か（部分積分）。(6) $a^2-x^2$ の根号や、$x^2+a^2$ で割る形か（$\sin\theta,\ \tan\theta$）。` ],
      ex: { q: R`定積分 $\displaystyle\int_{-3}^3\dfrac{x^3+1}{x^2+9}\,dx$ を求めよ。`,
        steps: [
          [R`$\dfrac{x^3}{x^2+9}$ は奇関数、$\dfrac1{x^2+9}$ は偶関数`, R`範囲が $-3$ から 3 までなので、項ごとに対称を調べます。`],
          [R`与式 $=2\displaystyle\int_0^3\dfrac{dx}{x^2+9}$`, R`奇関数の部分は 0 です。割り算をする必要はありません。`],
          [R`$x=3\tan\theta$ とおくと $dx=\dfrac3{\cos^2\theta}\,d\theta$、$\theta$ は 0 から $\dfrac\pi4$ まで`, R`$x=3$ のとき $\tan\theta=1$ です。`],
          [R`$2\displaystyle\int_0^{\frac\pi4}\dfrac{\cos^2\theta}9\cdot\dfrac3{\cos^2\theta}\,d\theta=2\int_0^{\frac\pi4}\dfrac13\,d\theta$`, R`$x^2+9=9(1+\tan^2\theta)=\dfrac9{\cos^2\theta}$ です。`],
          [R`$=2\cdot\dfrac13\cdot\dfrac\pi4=\dfrac\pi6$`, R`残ったのは、定数の積分だけです。`] ],
        a: R`$\dfrac\pi6$` },
      check: { type: "digits", q: R`次の 4 つの不定積分を求めるときの、最初の一手を選べ。同じ番号は 2 度使わず、4 つとも求められるようにすること。$\displaystyle\int e^{\sin x}\cos x\,dx$ は [ア]。$\displaystyle\int x^2\cos x\,dx$ は [イ]。$\displaystyle\int\sqrt{9-x^2}\,dx$ は [ウ]。$\displaystyle\int\sin3x\cos5x\,dx$ は [エ]。`, ans: { "ア": 3, "イ": 0, "ウ": 4, "エ": 1 }, to: 4,
        sets: [{ for: ["ア", "イ", "ウ", "エ"], opts: ["部分積分をする", "積を和に直す", "部分分数に分ける", R`中身を $t$ とおく`, R`$x$ を $\sin\theta$ で表す`] }],
        traps: [["ア", 0, R`種類の違う関数の積ですが、$\sin x$ の微分 $\cos x$ が外にあります。先に置換を考えます。`], ["イ", 1, R`$x^2$ と $\cos x$ の積には、加法定理が使えません。$x^2$ は 2 回微分すると定数になります。`], ["ウ", 3, R`$t=9-x^2$ とおくと、$dt=-2x\,dx$ の $x$ が外にありません。`], ["ウ", 0, R`部分積分から始めても求められますが、途中で $\dfrac1{\sqrt{9-x^2}}$ の積分が出て、結局 $\sin\theta$ を使います。部分積分は、ほかに使う所があります。`], ["エ", 0, R`部分積分でも 2 回くり返せば求められますが、和に直せば、すぐに項ごとに積分できます。部分積分は、ほかに使う所があります。`], ["エ", 3, R`$3x$ や $5x$ を $t$ とおいても、もう片方の三角関数が残ります。`]],
        after: R`順に、$t=\sin x$ とおいて $\displaystyle\int e^t\,dt$、$x^2$ を微分する側にして部分積分を 2 回、$x=3\sin\theta$ とおいて $\cos^2\theta$ の積分、$\dfrac12(\sin8x-\sin2x)$ の積分になります。` } },

    { name: "文字をふくむ積分",
      body: [
        R`$I_n=\displaystyle\int_0^{\frac\pi2}\sin^nx\,dx$ のように、整数 $n$ が入った定積分は、$n$ の小さいものとの関係を作ります。$\sin^nx=\sin^{n-1}x\cdot\sin x$ とみて、$\sin x$ のほうを積分します。$n\ge2$ のとき`,
        R`$I_n=\Big[-\sin^{n-1}x\cos x\Big]_0^{\frac\pi2}+(n-1)\displaystyle\int_0^{\frac\pi2}\sin^{n-2}x\cos^2x\,dx$ です。[ ] は 0 で、$\cos^2x=1-\sin^2x$ なので、$I_n=(n-1)(I_{n-2}-I_n)$ となります。`,
        R`解くと、**漸化式** $I_n=\dfrac{n-1}nI_{n-2}$ です。$I_0=\dfrac\pi2,\ I_1=1$ から、$I_4=\dfrac34\cdot\dfrac12\cdot\dfrac\pi2=\dfrac{3\pi}{16}$ のように、積分をしなくても順に求められます。`,
        R`次は、変数 $x$ が入った定積分です。$\dfrac d{dx}\displaystyle\int_a^xf(t)\,dt=f(x)$（$a$ は定数）は、どの連続な関数でも使えます。`,
        R`$\displaystyle\int_0^x(x-t)f(t)\,dt$ は、このままでは微分できません。$t$ で積分する間、$x$ は定数なので、**$x$ を外に出します**。$x\displaystyle\int_0^xf(t)\,dt-\int_0^xtf(t)\,dt$ としてから、前の項に積の微分を使います。`,
        R`端が $x$ の式なら、$F'(t)=f(t)$ を使って書きます。$\displaystyle\int_x^{x^2}f(t)\,dt=F(x^2)-F(x)$ なので、微分すると $f(x^2)\cdot2x-f(x)$ です。上端の $x^2$ の微分 $2x$ をかけ忘れないようにします。` ],
      ex: { q: R`連続な関数 $f(x)$ が、すべての実数 $x$ で $\displaystyle\int_0^x(x-t)f(t)\,dt=x\sin x$ をみたす。$f(x)$ を求めよ。`,
        steps: [
          [R`$x\displaystyle\int_0^xf(t)\,dt-\int_0^xtf(t)\,dt=x\sin x$`, R`$x$ は、$t$ の積分では定数です。外に出します。`],
          [R`$\displaystyle\int_0^xf(t)\,dt+xf(x)-xf(x)=\sin x+x\cos x$`, R`両辺を $x$ で微分します。左辺の第 1 項は積の微分です。$xf(x)$ が消えます。`],
          [R`$\displaystyle\int_0^xf(t)\,dt=\sin x+x\cos x$`, R`まだ積分が残っているので、もう 1 回微分します。`],
          [R`$f(x)=\cos x+\cos x-x\sin x=2\cos x-x\sin x$`, R`$x\cos x$ の微分は $\cos x-x\sin x$ です。`],
          [R`もとの式と 3 行目は、$x=0$ で両辺とも 0`, R`微分した式が等しく、$x=0$ での値も等しいので、逆にたどれます。求めた $f(x)$ は条件をみたします。`] ],
        a: R`$f(x)=2\cos x-x\sin x$` },
      check: { type: "expr", q: R`$F(x)=\displaystyle\int_x^{2x}e^{t^2}\,dt$ の導関数 $F'(x)$ を求めよ。自然対数の底は e と書け。`, ans: "2e^(4x^2)-e^(x^2)", vars: ["x"], to: 5,
        traps: [["e^(4x^2)-e^(x^2)", R`上端 $2x$ の微分の 2 を、かけ忘れています。`], ["2e^(2x^2)-e^(x^2)", R`$t=2x$ を入れると、$t^2=4x^2$ です。`], ["2e^(4x^2)", R`下端にも $x$ があります。下端の分を引きます。`], ["2e^(4x^2)+e^(x^2)", R`下端の分は引きます。$F(x)$ は、上端の値から下端の値を引いたものです。`]],
        after: R`$G'(t)=e^{t^2}$ となる $G(t)$ を使うと、$F(x)=G(2x)-G(x)$ です。$F'(x)=2e^{(2x)^2}-e^{x^2}=2e^{4x^2}-e^{x^2}$ となります。$e^{t^2}$ の不定積分は、求めなくてかまいません。` } },

    { name: "長方形の和", fig: "sekibun3Naga",
      body: [
        R`$y=x^2$ のグラフの下を、$0\le x\le1$ で $n$ 等分します。右の端で高さをとった長方形の面積の和は $\dfrac1n\displaystyle\sum_{k=1}^n\left(\dfrac kn\right)^2=\dfrac{(n+1)(2n+1)}{6n^2}$ で、$n\to\infty$ のとき $\dfrac13$ に近づきます。これは $\displaystyle\int_0^1x^2\,dx$ の値です。`,
        R`一般に、連続な関数 $f(x)$ で **$\displaystyle\lim_{n\to\infty}\dfrac1n\sum_{k=1}^nf\left(\dfrac kn\right)=\int_0^1f(x)\,dx$** です。左の端でとって、$k=0$ から $n-1$ まで足しても同じ値に近づきます。この考え方を**区分求積法**といいます。`,
        R`和の極限では、**$\dfrac1n$ をくくり出し、残りを $\dfrac kn$ だけの式に**直します。$\dfrac kn$ を $x$、$\dfrac1n$ を $dx$ に読みかえます。$k$ が 1 から $2n$ までなら、$\dfrac kn$ は 2 まで進むので、範囲は 0 から 2 までです。$k$ が $n+1$ から $2n$ までなら、範囲は 1 から 2 までです。`,
        R`定積分は、大小の比較にも使えます。$a\le x\le b$ で連続な 2 つの関数に $f(x)\le g(x)$ が成り立てば、$\displaystyle\int_a^bf(x)\,dx\le\int_a^bg(x)\,dx$ です。等号は、範囲の全体で $f(x)=g(x)$ のときだけ成り立ちます。`,
        { draw: kai, t: "y＝1/x のグラフと、1 から 5 までの幅 1 の長方形。グラフの下に収まる低い長方形は塗ってあり、グラフの上に出る高い長方形は枠だけが描いてある" },
        R`$k\le x\le k+1$ では $\dfrac1{k+1}\le\dfrac1x\le\dfrac1k$ なので、積分して $\dfrac1{k+1}<\displaystyle\int_k^{k+1}\dfrac{dx}x<\dfrac1k$ です。右の不等式を $k=1$ から $n$ まで足すと、$\log(n+1)<1+\dfrac12+\cdots+\dfrac1n$ です。$\log(n+1)\to\infty$ なので、この和も限りなく大きくなります。` ],
      ex: { q: R`極限 $\displaystyle\lim_{n\to\infty}\sum_{k=1}^n\dfrac1{\sqrt{n^2+kn}}$ を求めよ。`,
        steps: [
          [R`$\dfrac1{\sqrt{n^2+kn}}=\dfrac1n\cdot\dfrac1{\sqrt{1+\frac kn}}$`, R`根号から $n$ を出し、$\dfrac1n$ と、$\dfrac kn$ だけの式に分けます。`],
          [R`$\displaystyle\lim_{n\to\infty}\dfrac1n\sum_{k=1}^n\dfrac1{\sqrt{1+\frac kn}}=\int_0^1\dfrac{dx}{\sqrt{1+x}}$`, R`$k$ は 1 から $n$ までなので、範囲は 0 から 1 までです。`],
          [R`$=\Big[2\sqrt{1+x}\Big]_0^1=2\sqrt2-2$`, R`約 0.83 です。各項は $\dfrac1{\sqrt2n}$ から $\dfrac1n$ までの間なので、和は 0.71 と 1 の間にあり、合っています。`] ],
        a: R`$2\sqrt2-2$` },
      check: { type: "expr", q: R`極限 $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{2n}\dfrac n{(n+k)^2}$ を求めよ。`, ans: "2/3", to: 6,
        traps: [["1/2", R`範囲を 0 から 1 までにしています。$k$ が $2n$ まで進むので、$\dfrac kn$ は 2 まで動きます。`], ["1/3", R`長方形の幅を $\dfrac1{2n}$ とみています。$\dfrac kn$ は $\dfrac1n$ ずつ進みます。`], ["0", R`1 つの項が 0 に近づくことだけを見ています。項の数も増えます。`]],
        after: R`$\dfrac n{(n+k)^2}=\dfrac1n\cdot\dfrac1{\left(1+\frac kn\right)^2}$ なので、$\displaystyle\int_0^2\dfrac{dx}{(1+x)^2}=\left[-\dfrac1{1+x}\right]_0^2=\dfrac23$ です。` } },

    { name: "面積と長さ",
      body: [
        R`2 つのグラフの間の面積は、どんな関数でも「上 − 下」の積分です。$y$ について解いた式が扱いにくいときは、**横に切る**こともできます。曲線 $x=g(y)$（$g(y)\ge0$）と $y$ 軸の間の、$c\le y\le d$ の部分の面積は $\displaystyle\int_c^dg(y)\,dy$ です。`,
        R`たとえば、曲線 $y=\log x$ と $x$ 軸、$y$ 軸、直線 $y=1$ で囲まれた部分は、$x=e^y$ とみて $\displaystyle\int_0^1e^y\,dy=e-1$ です。`,
        R`**媒介変数の曲線では、面積の式を立ててから、$t$ に置換します。**微分法の単元で見た、円が転がる曲線 $x=t-\sin t,\ y=1-\cos t$（$0\le t\le2\pi$）と $x$ 軸で囲まれた面積は、$\displaystyle\int_0^{2\pi}y\,dx=\int_0^{2\pi}(1-\cos t)(1-\cos t)\,dt=3\pi$ です。左の $dx$ の範囲は $x$ が 0 から $2\pi$ まで、右の範囲は $t$ です。$x$ が減る向きに $t$ が進む曲線では、範囲の順に気をつけます。`,
        { draw: kizami, t: "曲線の上の、近い 2 点を結ぶ短い線分と、その横の幅 Δx、縦の幅 Δy がつくる直角三角形" },
        R`曲線の長さは、短い線分の長さ $\sqrt{(\Delta x)^2+(\Delta y)^2}$ を足して考えます。$\Delta t$ で割って極限をとると、$a\le t\le b$ の長さは **$\displaystyle\int_a^b\sqrt{\left(\dfrac{dx}{dt}\right)^2+\left(\dfrac{dy}{dt}\right)^2}\,dt$** です。$y=f(x)$ なら $\displaystyle\int_a^b\sqrt{1+\{f'(x)\}^2}\,dx$ です。`,
        R`$t$ が時刻なら、$\dfrac{dx}{dt}$ は横向き、$\dfrac{dy}{dt}$ は縦向きの速度です。$\Delta t$ の間に進む長さを $\Delta t$ で割り、$\Delta t\to0$ とすると、三平方の定理から、上の積分の中の根号の式になります。これが点の**速さ**です。速さを時刻で積分すると、点が動いた**道のり**が出ます。`,
        R`数直線の上を動く点では、速度 $v$ の符号が動く向きを、$|v|$ が速さを表します。位置の変化は $\displaystyle\int_a^bv\,dt$、道のりは $\displaystyle\int_a^b|v|\,dt$ です。` ],
      ex: { q: R`曲線 $x=3t^2,\ y=3t-t^3$（$0\le t\le\sqrt3$）を $C$ とする。$C$ と $x$ 軸で囲まれた部分の面積 $S$ と、$C$ の長さ $L$ を求めよ。`,
        steps: [
          [R`$0\le t\le\sqrt3$ で $y=t(3-t^2)\ge0$、$x$ は 0 から 9 まで増加`, R`$x$ 軸より上にあることと、$x$ が進む向きを確かめます。`],
          [R`$S=\displaystyle\int_0^9y\,dx=\int_0^{\sqrt3}(3t-t^3)\cdot6t\,dt$`, R`$dx=6t\,dt$ です。範囲も $t$ に直します。`],
          [R`$=\left[6t^3-\dfrac65t^5\right]_0^{\sqrt3}=18\sqrt3-\dfrac{54\sqrt3}5=\dfrac{36\sqrt3}5$`, R`$(\sqrt3)^3=3\sqrt3,\ (\sqrt3)^5=9\sqrt3$ です。`],
          [R`$(6t)^2+(3-3t^2)^2=9(1+t^2)^2$`, R`長さの根号の中です。$36t^2+9-18t^2+9t^4$ をまとめます。`],
          [R`$L=\displaystyle\int_0^{\sqrt3}3(1+t^2)\,dt=\Big[3t+t^3\Big]_0^{\sqrt3}=6\sqrt3$`, R`$1+t^2>0$ なので、根号はそのままはずせます。`] ],
        a: R`$S=\dfrac{36\sqrt3}5,\ L=6\sqrt3$` },
      check: { type: "expr", q: R`曲線 $y=\dfrac{x^2}4-\dfrac12\log x$（$1\le x\le e$）の長さを求めよ。自然対数の底は e と書け。`, ans: "(e^2+1)/4", to: 7,
        traps: [["(e^2-3)/4", R`$y'$ をそのまま積分しています。これは $y$ の値の差です。$\sqrt{1+(y')^2}$ を積分します。`], ["(e^2-1)/4", R`$\dfrac1{2x}$ の積分 $\dfrac12\log x$ から出る $\dfrac12$ を落としています。`], ["e-1", R`$x$ の範囲の幅です。傾いた分だけ、曲線は長くなります。`]],
        after: R`$y'=\dfrac x2-\dfrac1{2x}$ なので、$1+(y')^2=\left(\dfrac x2+\dfrac1{2x}\right)^2$ です。$x>0$ なので、長さは $\left[\dfrac{x^2}4+\dfrac12\log x\right]_1^e=\dfrac{e^2}4+\dfrac12-\dfrac14=\dfrac{e^2+1}4$ です。` } },

    { name: "体積", fig: "sekibun3Mawasu",
      body: [
        R`底面積が $A$、高さが $h$ の角錐を、頂点から $x$ の所で底面に平行に切ります。切り口は底面と相似なので、面積は $A\left(\dfrac xh\right)^2$ です。薄い板を重ねたとみて足すと、体積は $\displaystyle\int_0^hA\left(\dfrac xh\right)^2dx=\dfrac13Ah$ です。`,
        R`一般に、$x$ 軸に垂直な切り口の面積が $S(x)$ なら、$a\le x\le b$ の部分の体積は **$V=\displaystyle\int_a^bS(x)\,dx$** です。はじめに求めるのは、いつも切り口の面積です。`,
        R`$y=f(x)$ のグラフと $x$ 軸の間を、$x$ 軸のまわりに 1 回転させると、切り口は半径 $|f(x)|$ の円です。だから $V=\pi\displaystyle\int_a^b\{f(x)\}^2\,dx$ です。`,
        R`2 つのグラフの間を回すと、切り口は穴のあいた輪です。外の半径が $f(x)$、内の半径が $g(x)$ なら、面積は $\pi\{f(x)\}^2-\pi\{g(x)\}^2$ です。**差を 2 乗した $\pi\{f(x)-g(x)\}^2$ とは違います。**`,
        R`輪になるのは、2 つのグラフが軸の同じ側にあるときです。**切り口の線分が軸をまたぐと、穴はなくなり、軸から遠いほうの端を半径とする円**になります。上と下の部分を別々に回して足すと、重なりを 2 回数えます。遠いほうの端が入れかわる所で、範囲を分けます。`,
        R`曲線と $y$ 軸の間を $y$ 軸のまわりに回すときは、$y$ 軸に垂直に切ります。半径は $x$ なので $V=\pi\displaystyle\int_c^dx^2\,dy$ です。$x^2$ を $y$ で表すか、$y=f(x)$ と置換して $x$ の積分に直します。` ],
      ex: { q: R`曲線 $y=\sqrt x$ と直線 $y=\dfrac x2$ で囲まれた部分を $D$ とする。$D$ を $x$ 軸のまわりに 1 回転させてできる立体の体積 $V_1$ と、$y$ 軸のまわりに 1 回転させてできる立体の体積 $V_2$ を求めよ。`,
        steps: [
          [R`交点は $(0,\ 0)$ と $(4,\ 2)$。$0\le x\le4$ で $\sqrt x\ge\dfrac x2\ge0$`, R`どちらが軸から遠いかを確かめます。どちらも $x$ 軸をまたぎません。`],
          [R`$V_1=\pi\displaystyle\int_0^4\left\{(\sqrt x)^2-\left(\dfrac x2\right)^2\right\}dx=\pi\int_0^4\left(x-\dfrac{x^2}4\right)dx$`, R`それぞれを 2 乗してから引きます。`],
          [R`$=\pi\left(8-\dfrac{16}3\right)=\dfrac83\pi$`, R`$\left[\dfrac{x^2}2-\dfrac{x^3}{12}\right]_0^4$ です。`],
          [R`$0\le y\le2$ で、$y$ 軸から遠いのは $x=2y$、近いのは $x=y^2$`, R`$y$ 軸のまわりでは、横に切ります。$y=1$ のとき、$x$ は 2 と 1 です。`],
          [R`$V_2=\pi\displaystyle\int_0^2(4y^2-y^4)\,dy=\pi\left(\dfrac{32}3-\dfrac{32}5\right)=\dfrac{64}{15}\pi$`, R`範囲は $y$ の 0 から 2 までです。`] ],
        a: R`$V_1=\dfrac83\pi,\ V_2=\dfrac{64}{15}\pi$` },
      check: { type: "expr", q: R`2 つの放物線 $y=x^2+1$ と $y=3-x^2$ で囲まれた部分を、$x$ 軸のまわりに 1 回転させてできる立体の体積を求めよ。`, ans: "32*pi/3", to: 8,
        traps: [["64*pi/15", R`差を先にとって $\pi(2-2x^2)^2$ を積分しています。それぞれを 2 乗してから引きます。`], ["16*pi/3", R`$x=0$ から 1 までの分だけです。交点は $x=\pm1$ です。`], ["8*pi/3", R`面積の $\displaystyle\int_{-1}^1(2-2x^2)\,dx=\dfrac83$ に $\pi$ をかけています。2 乗が抜けています。`], ["32/3", R`$\pi$ を忘れています。`]],
        after: R`$-1\le x\le1$ で、外の半径は $3-x^2$、内の半径は $x^2+1$ です。$(3-x^2)^2-(x^2+1)^2=8-8x^2$ なので、体積は $2\pi\displaystyle\int_0^1(8-8x^2)\,dx=\dfrac{32}3\pi$ です。` } }
  ],

  points: [
    [R`$\displaystyle\int x^p\,dx=\dfrac{x^{p+1}}{p+1}+C$（$p\ne-1$）、$\displaystyle\int\dfrac1x\,dx=\log|x|+C$、$\displaystyle\int\sin x\,dx=-\cos x+C$。`, R`中身が 1 次式 $ax+b$ なら、$a$ で割ります。中身が 1 次式でないときは使えません。`],
    [R`$\displaystyle\int f(g(x))g'(x)\,dx=\int f(t)\,dt$。`, R`中身の微分が外にかかっている形で使います。$dx$ と範囲も $t$ に直します。`],
    [R`$\displaystyle\int f(x)g'(x)\,dx=f(x)g(x)-\int f'(x)g(x)\,dx$。`, R`種類の違う関数の積で使います。微分すると簡単になるほう（$x^n$ や $\log x$）を、微分する側にします。`],
    [R`積と商は、和に直す。分数は割ってから部分分数、三角関数は 2 倍角と加法定理。`, R`$\sin^3x$ のような奇数乗は、1 つはずして置換します。$\dfrac1{\cos x}$ は、分母と分子に $\cos x$ をかけます。`],
    [R`$\sqrt{a^2-x^2}$ は $x=a\sin\theta$、$\dfrac1{x^2+a^2}$ は $x=a\tan\theta$。$\sqrt{A^2}=|A|$。`, R`中身の微分が外にあれば、先にふつうの置換を考えます。$\sqrt{1\pm\cos x}$ は、半角の式で根号の中を 2 乗にします。範囲が $-a$ から $a$ までなら、偶関数か奇関数かを見ます。`],
    [R`$\displaystyle\lim_{n\to\infty}\dfrac1n\sum_{k=1}^nf\left(\dfrac kn\right)=\int_0^1f(x)\,dx$。`, R`$\dfrac1n$ をくくり出し、残りを $\dfrac kn$ の式にします。$k$ の終わりが $2n$ なら、範囲は 2 までです。`],
    [R`長さは $\displaystyle\int_a^b\sqrt{\left(\dfrac{dx}{dt}\right)^2+\left(\dfrac{dy}{dt}\right)^2}\,dt$。媒介変数の面積は $\displaystyle\int y\,dx$ を $t$ に置換。`, R`根号をはずすときは、中の符号を確かめます。面積では、$x$ が進む向きと、$t$ の範囲の順を確かめます。`],
    [R`体積は、軸に垂直な切り口の面積 $S(x)$ を積分する。回転体の輪は $\pi(\text{外}^2-\text{内}^2)$。`, R`切り口の線分が軸をまたぐ所では、穴がなく、遠いほうの端だけを使います。`]
  ],

  basic: [
    { type: "choice", q: R`定積分 $\displaystyle\int_{-4}^{-1}\dfrac1x\,dx$ の値はどれか。`, to: 0, opts: [
      { t: R`$-2\log2$`, ok: true, why: R`$\Big[\log|x|\Big]_{-4}^{-1}=\log1-\log4=-2\log2$ です。範囲の中で $\dfrac1x<0$ なので、値が負になることも合っています。` },
      { t: R`$2\log2$`, why: R`符号が逆です。上端の $x=-1$ を入れた $\log1$ から、下端の $\log4$ を引きます。` },
      { t: "負の数の対数はないので、求められない", why: R`不定積分は $\log|x|$ です。絶対値が付いているので、$x<0$ でも値が決まります。` },
      { t: R`$-\dfrac{15}{16}$`, why: R`$\dfrac1x$ を微分した $-\dfrac1{x^2}$ に、上端と下端を入れています。` } ] },
    { type: "choice", q: R`$x^2=t$ とおくと、すぐに基本の公式だけで求められる不定積分はどれか。`, to: 1, opts: [
      { t: R`$\displaystyle\int xe^{x^2}\,dx$`, ok: true, why: R`$x\,dx=\dfrac12dt$ なので $\dfrac12\displaystyle\int e^t\,dt$ となり、$\dfrac12e^{x^2}+C$ です。` },
      { t: R`$\displaystyle\int e^{x^2}\,dx$`, why: R`$dt=2x\,dx$ の $x$ が、外にありません。中身が 1 次式でないので、割って直すこともできません。` },
      { t: R`$\displaystyle\int xe^x\,dx$`, why: R`$e^x$ が $e^{\sqrt t}$ や $e^{-\sqrt t}$ になり、簡単になりません。$x$ を微分する側にして、部分積分をします。` },
      { t: R`$\displaystyle\int x^2e^{x^2}\,dx$`, why: R`$x\,dx$ を $\dfrac12dt$ に置きかえても、$x$ が 1 つ残ります。` } ] },
    { type: "expr", q: R`定積分 $\displaystyle\int_0^{\frac\pi2}x\sin2x\,dx$ の値を求めよ。`, ans: "pi/4", to: 2,
      traps: [["-pi/4", R`$\sin2x$ の積分 $-\dfrac12\cos2x$ の「−」を落としています。`], ["pi/2", R`$\sin2x$ を積分するときの $\dfrac12$ を落としています。`], ["pi^2/8", R`$x$ と $\sin2x$ を別々に積分して、かけています。`]],
      after: R`$\left[-\dfrac x2\cos2x\right]_0^{\frac\pi2}+\displaystyle\int_0^{\frac\pi2}\dfrac12\cos2x\,dx=\dfrac\pi4+\left[\dfrac14\sin2x\right]_0^{\frac\pi2}=\dfrac\pi4$ です。` },
    { type: "digits", q: R`$\displaystyle\int_0^{\frac\pi6}\dfrac{dx}{\cos x}=\dfrac12\log[ア]$ である。`, ans: { "ア": "3" }, to: 3,
      traps: [["ア", "9", R`部分分数に分けるときの $\dfrac12$ を落としています。答えの前の $\dfrac12$ が、その分です。`]],
      after: R`分母と分子に $\cos x$ をかけて $\dfrac{\cos x}{1-\sin^2x}$ とし、$t=\sin x$ とおくと、$t$ は 0 から $\dfrac12$ まで動きます。$\displaystyle\int_0^{\frac12}\dfrac{dt}{1-t^2}=\dfrac12\int_0^{\frac12}\left(\dfrac1{1+t}+\dfrac1{1-t}\right)dt=\dfrac12\Big[\log(1+t)-\log(1-t)\Big]_0^{\frac12}=\dfrac12\left(\log\dfrac32-\log\dfrac12\right)=\dfrac12\log3$ です。` },
    { type: "expr", q: R`定積分 $\displaystyle\int_0^{\frac\pi2}\sin^3x\cos^2x\,dx$ の値を求めよ。`, ans: "2/15", to: 3,
      traps: [["-2/15", R`$t=\cos x$ とおくと $dt=-\sin x\,dx$ で、範囲は 1 から 0 までです。「−」と範囲の逆転が打ち消し合います。`], ["1/3", R`$\sin^3x$ を $\sin x$ として計算しています。残りの $\sin^2x=1-t^2$ もかけます。`], ["8/15", R`$(1-t^2)t^2$ の引き算を、足し算にしています。`]],
      after: R`$\sin^3x=(1-\cos^2x)\sin x$ とし、$t=\cos x$ とおきます。$\displaystyle\int_0^1(1-t^2)t^2\,dt=\dfrac13-\dfrac15=\dfrac2{15}$ です。` },
    { type: "digits", q: R`次の 4 つの定積分を求めるときの、最初の一手を選べ。同じ番号は 2 度使わず、4 つとも求められるようにすること。$\displaystyle\int_0^1\dfrac x{x^2+1}\,dx$ は [ア]。$\displaystyle\int_0^1\dfrac1{x^2+1}\,dx$ は [イ]。$\displaystyle\int_0^1\dfrac{x^2}{x^2+1}\,dx$ は [ウ]。$\displaystyle\int_2^3\dfrac1{x^2-1}\,dx$ は [エ]。`, ans: { "ア": 2, "イ": 0, "ウ": 4, "エ": 1 }, to: 4,
      sets: [{ for: ["ア", "イ", "ウ", "エ"], opts: [R`$x=\tan\theta$ とおく`, "部分分数に分ける", R`分母を $t$ とおく`, R`$x=\sin\theta$ とおく`, "割り算をして、整式と分数の和にする"] }],
      traps: [["ア", 0, R`$x=\tan\theta$ でも進められますが、分母の微分 $2x$ の形が分子にあります。分母を $t$ とおくほうが短く済み、$x=\tan\theta$ は、それでしか求められない積分に残せます。`], ["イ", 2, R`分母の微分 $2x$ が、分子にありません。`], ["イ", 1, R`$x^2+1$ は、実数の範囲で因数分解できません。`], ["ウ", 2, R`$t=x^2+1$ とおくと、$x^2\,dx$ に $x$ が 1 つ残ります。`], ["ウ", 0, R`$x=\tan\theta$ でも求められますが、それでしか求められない積分に残します。分子と分母の次数が同じなので、先に割ります。`], ["エ", 0, R`$\tan\theta$ を使うのは、$x^2+1$ のように足し算のときです。$x^2-1$ は因数分解できます。`]],
      after: R`答えは順に $\dfrac12\log2$、$\dfrac\pi4$、$1-\dfrac\pi4$、$\dfrac12\log\dfrac32$ です。3 つ目は $1-\dfrac1{x^2+1}$ と直します。見た目が似ていても、分子に何があるか、分母が因数分解できるかで、道が変わります。` },
    { type: "expr", q: R`定積分 $\displaystyle\int_0^{\sqrt2}\dfrac{x^2}{\sqrt{4-x^2}}\,dx$ の値を求めよ。`, ans: "pi/2-1", to: 4,
      traps: [["pi/2+1", R`$\sin^2\theta=\dfrac{1-\cos2\theta}2$ の「−」を「+」にしています。`], ["pi", R`範囲を $\dfrac\pi2$ までにしています。$x=\sqrt2$ のとき $\sin\theta=\dfrac{\sqrt2}2$ です。`], ["pi/4-1/2", R`$\displaystyle\int_0^{\frac\pi4}2\sin^2\theta\,d\theta$ の値です。$x^2=4\sin^2\theta$ の 4 を確かめます。`]],
      after: R`$x=2\sin\theta$ とおくと、$\theta$ は 0 から $\dfrac\pi4$ まで動きます。$\cos\theta>0$ なので、$\displaystyle\int_0^{\frac\pi4}\dfrac{4\sin^2\theta}{2\cos\theta}\cdot2\cos\theta\,d\theta=\int_0^{\frac\pi4}2(1-\cos2\theta)\,d\theta=\dfrac\pi2-1$ です。` },
    { type: "expr", q: R`時刻 $t$ における点 P の座標が $x=t+\dfrac12\sin2t,\ y=\dfrac12\cos2t$ である。$t=0$ から $t=\pi$ までに P が動く道のりを求めよ。`, ans: "4", to: 7,
      traps: [["0", R`$\sqrt{\cos^2t}$ を $\cos t$ としています。$\dfrac\pi2<t<\pi$ では $\cos t<0$ なので、符号を変えます。`], ["2", R`$0\le t\le\dfrac\pi2$ の分だけです。`], ["pi", R`はじめと終わりの位置の間の距離です。道のりは、速さを積分します。`]],
      after: R`$\dfrac{dx}{dt}=1+\cos2t,\ \dfrac{dy}{dt}=-\sin2t$ です。2 乗して足すと $2+2\cos2t=4\cos^2t$ なので、速さは $2|\cos t|$ です。道のりは $\displaystyle\int_0^\pi2|\cos t|\,dt=2(1+1)=4$ となります。` },
    { type: "expr", q: R`定積分 $\displaystyle\int_{-\pi}^\pi\left(x^3\cos x+\sqrt{1-\cos x}\right)dx$ の値を求めよ。`, ans: "4*sqrt(2)", to: 4,
      traps: [["0", R`$\sqrt{\sin^2\dfrac x2}$ を $\sin\dfrac x2$ として、全体を奇関数とみています。$x<0$ では $\sin\dfrac x2<0$ なので、絶対値が要ります。`], ["2*sqrt(2)", R`0 から $\pi$ までの分だけか、$\sin\dfrac x2$ を積分するときに出る 2 を落としています。`], ["4", R`$1-\cos x=2\sin^2\dfrac x2$ の 2 を落としています。根号をはずすと $\sqrt2$ が出ます。`]],
      after: R`$x^3\cos x$ は奇関数で 0 です。$\sqrt{1-\cos x}=\sqrt{2\sin^2\dfrac x2}=\sqrt2\left|\sin\dfrac x2\right|$ は偶関数なので、$2\sqrt2\displaystyle\int_0^\pi\sin\dfrac x2\,dx=2\sqrt2\left[-2\cos\dfrac x2\right]_0^\pi=4\sqrt2$ です。` },
    { type: "expr", q: R`$I_n=\displaystyle\int_1^e(\log x)^n\,dx$（$n=0,1,2,\cdots$）とする。部分積分で $I_n$ と $I_{n-1}$ の関係を作り、$I_3$ の値を求めよ。自然対数の底は e と書け。`, ans: "6-2e", to: 5,
      traps: [["16e-6", R`関係式の符号が逆です。$I_n=e-nI_{n-1}$ で、足し算にはなりません。`], ["2e-6", R`符号が逆です。$1\le x\le e$ で $(\log x)^3\ge0$ なので、値は正になります。`], ["3e-6", R`$3I_2=3e-6$ の値です。$e$ から引きます。`]],
      after: R`$(\log x)^n=1\cdot(\log x)^n$ とみて、$I_n=\Big[x(\log x)^n\Big]_1^e-\displaystyle\int_1^ex\cdot n(\log x)^{n-1}\cdot\dfrac1x\,dx=e-nI_{n-1}$（$n\ge1$）です。$I_0=e-1$ から $I_1=1,\ I_2=e-2,\ I_3=e-3(e-2)=6-2e$ となります。約 0.56 で、正の値です。` },
    { type: "expr", q: R`$f(x)=e^x+\displaystyle\int_0^1tf(t)\,dt$ をみたす関数 $f(x)$ を求めよ。自然対数の底は e と書け。`, ans: "e^x+2", vars: ["x"], to: 5,
      traps: [["e^x+1", R`$\displaystyle\int_0^1te^t\,dt=1$ だけを足しています。$k$ とおいた定数の分も、積分の中に入ります。`], ["e^x+4e-2", R`$\displaystyle\int_0^1te^t\,dt$ の部分積分で、後ろの項を足しています。$e-(e-1)=1$ です。`]],
      after: R`上端も下端も数なので、$k=\displaystyle\int_0^1tf(t)\,dt$ とおくと $f(x)=e^x+k$ です。$k=\displaystyle\int_0^1(te^t+kt)\,dt=1+\dfrac k2$ より $k=2$ です。$\displaystyle\int_0^1te^t\,dt=1$ は、部分積分で出ます。` },
    { type: "expr", q: R`極限 $\displaystyle\lim_{n\to\infty}\dfrac1{n^3}\sum_{k=1}^nk\sqrt{n^2-k^2}$ を求めよ。`, ans: "1/3", to: 6,
      traps: [["pi/4", R`$\displaystyle\int_0^1\sqrt{1-x^2}\,dx$ の値です。前にかかる $k$ から、$x$ も出ます。`], ["2/3", R`$x\,dx=-\dfrac12dt$ の $\dfrac12$ を落としています。`], ["0", R`$\dfrac1{n^3}\to0$ だけを見ています。和のほうは限りなく大きくなります。`]],
      after: R`$\dfrac1{n^3}k\sqrt{n^2-k^2}=\dfrac1n\cdot\dfrac kn\sqrt{1-\left(\dfrac kn\right)^2}$ なので、$\displaystyle\int_0^1x\sqrt{1-x^2}\,dx$ です。$t=1-x^2$ とおいて $\dfrac12\displaystyle\int_0^1\sqrt t\,dt=\dfrac13$ となります。` },
    { type: "expr", q: R`曲線 $x=2\cos t,\ y=\sin2t$（$0\le t\le\dfrac\pi2$）と $x$ 軸で囲まれた部分の面積を求めよ。`, ans: "4/3", to: 7,
      traps: [["-4/3", R`$x$ の 0 から 2 までを、$t$ の 0 から $\dfrac\pi2$ までにしています。$x=0$ となるのは $t=\dfrac\pi2$ です。`], ["1", R`$y$ をそのまま $t$ で積分しています。$dx=-2\sin t\,dt$ に置きかえます。`], ["2/3", R`$dx$ の 2 か、$\sin2t=2\sin t\cos t$ の 2 の、どちらかを落としています。`]],
      after: R`$0\le t\le\dfrac\pi2$ で $y\ge0$、$x$ は 2 から 0 まで減ります。面積は $\displaystyle\int_0^2y\,dx=\int_{\frac\pi2}^0\sin2t(-2\sin t)\,dt=\int_0^{\frac\pi2}4\sin^2t\cos t\,dt=\dfrac43$ です。` },
    { type: "expr", q: R`曲線 $y=\sin x$（$0\le x\le\pi$）と $x$ 軸で囲まれた部分を底面とする立体がある。この立体を $x$ 軸に垂直な平面で切ると、切り口はいつも、底面にふくまれる線分を 1 辺とする正三角形である。この立体の体積を求めよ。`, ans: "sqrt(3)*pi/8", to: 8,
      traps: [["pi/2", R`切り口を正方形として計算しています。1 辺が $a$ の正三角形の面積は $\dfrac{\sqrt3}4a^2$ です。`], ["pi^2/2", R`$x$ 軸のまわりに回した立体の体積です。切り口は円ではありません。`], ["sqrt(3)/2", R`1 辺の長さを 2 乗していません。`]],
      after: R`切り口の面積は $\dfrac{\sqrt3}4\sin^2x$ です。$\dfrac{\sqrt3}4\displaystyle\int_0^\pi\dfrac{1-\cos2x}2\,dx=\dfrac{\sqrt3}4\cdot\dfrac\pi2=\dfrac{\sqrt3}8\pi$ となります。` }
  ],

  kyote: [
    { id: "tsutsu", title: "y 軸のまわりの体積を x で求める", min: 15,
      lead: [
        "数学 III は共通テストの範囲にないので、ここでは誘導つきの標準問題で練習する。",
        R`$a>0$ とし、$0\le x\le a$ で $f(x)\ge0$ とする。曲線 $y=f(x)$ と $x$ 軸、$y$ 軸、および直線 $x=a$ で囲まれた部分を $D$ とし、$D$ を $y$ 軸のまわりに 1 回転させてできる立体の体積を $V$ とする。`,
        { draw: tsutsu, t: "縦の軸から右へ下がり、横の軸の a の所に着く曲線と、その下の塗られた部分 D。曲線の上の点から縦の軸まで、水平な線分が引いてある", cap: R`図　$f(x)$ が減少し、$f(a)=0$ のとき` },
        R`$y$ 軸に垂直に切ると、切り口の半径は $x$ である。$x$ を $y$ の式で表さずに $V$ を求める方法を調べる。` ],
      qs: [
        { type: "digits", q: R`(1)　$f(x)=\cos x,\ a=\dfrac\pi2$ とする。$V=\pi\displaystyle\int_0^1x^2\,dy$ であり、$y=\cos x$ とおいて $x$ の積分に直すと、$V=\pi\displaystyle\int_0^{\frac\pi2}g(x)\,dx$ となる。$g(x)={}$[ア] である。`, ans: { "ア": 2 }, to: 8,
          sets: [{ for: ["ア"], opts: [R`$x^2$`, R`$-x^2\sin x$`, R`$x^2\sin x$`, R`$x^2\cos x$`, R`$\cos^2x$`] }],
          traps: [["ア", 1, R`$dy=-\sin x\,dx$ ですが、$y$ が 0 から 1 まで動くとき、$x$ は $\dfrac\pi2$ から 0 へ動きます。範囲を 0 から $\dfrac\pi2$ に直すと、「−」が消えます。`], ["ア", 0, R`$dy$ を $dx$ と書き直しただけです。$dy=-\sin x\,dx$ を使います。`], ["ア", 3, R`$y=\cos x$ を微分せずにかけています。`], ["ア", 4, R`$x$ 軸のまわりに回したときの、半径の 2 乗です。`]],
          after: R`$dy=-\sin x\,dx$ なので、$\displaystyle\int_0^1x^2\,dy=\int_{\frac\pi2}^0x^2(-\sin x)\,dx=\int_0^{\frac\pi2}x^2\sin x\,dx$ です。` },
        { type: "digits", q: R`(2)　(1) の定積分を計算すると、$V=\pi(\pi-[ア])$ である。`, ans: { "ア": "2" }, to: 2,
          traps: [["ア", "1", R`$\displaystyle\int_0^{\frac\pi2}x\cos x\,dx=\dfrac\pi2-1$ の前にある 2 を、1 のほうにもかけます。`]],
          after: R`$\displaystyle\int_0^{\frac\pi2}x^2\sin x\,dx=\Big[-x^2\cos x\Big]_0^{\frac\pi2}+2\int_0^{\frac\pi2}x\cos x\,dx=0+2\left(\dfrac\pi2-1\right)=\pi-2$ です。` },
        { type: "digits", q: R`(3)　$f'(x)$ が連続で、$f(x)$ が減少し、$f(a)=0$ のとき、(1)、(2) と同じように置換と部分積分を 1 回ずつ行うと、$V={}$[ア]$\displaystyle\int_0^a$[イ]$\,dx$ となる。`, ans: { "ア": 3, "イ": 1 }, to: 2,
          sets: [{ for: ["ア"], opts: [R`$\pi$`, R`$-\pi$`, R`$\dfrac\pi2$`, R`$2\pi$`, R`$-2\pi$`] }, { for: ["イ"], opts: [R`$f(x)$`, R`$xf(x)$`, R`$x^2f(x)$`, R`$xf'(x)$`, R`$\{f(x)\}^2$`] }],
          traps: [["ア", 0, R`$x^2$ を微分して出る 2 を落としています。`], ["ア", 4, R`置換の「−」と、部分積分の「−」が打ち消し合います。`], ["イ", 2, R`部分積分では、$x^2$ を微分する側にします。`], ["イ", 3, R`部分積分では、$f'(x)$ を積分する側にします。$f(x)$ に戻ります。`], ["イ", 4, R`$x$ 軸のまわりに回したときの式です。`]],
          after: R`$V=\pi\displaystyle\int_a^0x^2f'(x)\,dx=-\pi\int_0^ax^2f'(x)\,dx=-\pi\Big[x^2f(x)\Big]_0^a+2\pi\int_0^axf(x)\,dx$ です。$f(a)=0$ なので [ ] は 0 で、$V=2\pi\displaystyle\int_0^axf(x)\,dx$ となります。(2) では $f(x)=\cos x$ でした。` },
        { type: "digits", q: R`(4)　(3) の式は、縦に細い帯を $y$ 軸のまわりに回した、薄い筒の体積の和とみることができる。このように考えると、$f(x)$ が増加する所があっても、$f(a)\ne0$ でも、(3) の式は成り立つ。以下では、このことを証明せずに使ってよい。$f(x)=x(2-x)^2,\ a=2$ のとき、$V=\dfrac{[アイ]}{[ウエ]}\pi$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "アイ": "32", "ウエ": "15" }, to: 8,
          traps: [["アイ", "16", R`$\displaystyle\int_0^2x^2(2-x)^2\,dx=\dfrac{16}{15}$ の値です。(3) で求めた、積分の前の係数をかけます。`]],
          after: R`$2\pi\displaystyle\int_0^2x\cdot x(2-x)^2\,dx=2\pi\int_0^2(x^4-4x^3+4x^2)\,dx=2\pi\left(\dfrac{32}5-16+\dfrac{32}3\right)=\dfrac{32}{15}\pi$ です。横の位置が $x$、幅が $\Delta x$ の帯を回すと、周の長さ $2\pi x$、高さ $f(x)$、厚さ $\Delta x$ の筒になります。切り開いて板とみると、体積はおよそ $2\pi xf(x)\Delta x$ です。この曲線は $x$ を $y$ で表しにくいので、筒の考えが役に立ちます。二次の答案で使うときは、式だけでなく、この筒の説明も書きます。` },
        { type: "digits", q: R`(5)　$f(x)=e^{-x^2}$ のとき、$V={}$[ア] である。$a$ を限りなく大きくすると、$V$ は [イ]。`, ans: { "ア": 1, "イ": 2 }, to: 1,
          sets: [{ for: ["ア"], opts: [R`$\pi e^{-a^2}$`, R`$\pi(1-e^{-a^2})$`, R`$2\pi(1-e^{-a^2})$`, R`$\pi(e^{-a^2}-1)$`, R`$\dfrac\pi2(1-e^{-a^2})$`] }, { for: ["イ"], opts: ["0 に近づく", R`$\dfrac\pi2$ に近づく`, R`$\pi$ に近づく`, R`$2\pi$ に近づく`, "限りなく大きくなる"] }],
          traps: [["ア", 0, R`下端の $x=0$ を入れた値を落としています。`], ["ア", 2, R`$t=x^2$ とおくと $2x\,dx=dt$ です。前の 2 は、ここで使われます。`], ["ア", 3, R`体積が負になっています。$e^{-t}$ の積分は $-e^{-t}$ です。`], ["イ", 4, R`横に限りなく広がっても、高さが速く 0 に近づくので、体積はある値を超えません。`], ["イ", 0, R`0 に近づくのは $e^{-a^2}$ です。$V$ は $a$ とともに増えます。`]],
          after: R`$t=x^2$ とおくと、$2\pi\displaystyle\int_0^axe^{-x^2}\,dx=\pi\int_0^{a^2}e^{-t}\,dt=\pi(1-e^{-a^2})$ です。$a\to\infty$ のとき $\pi$ に近づきます。$e^{-x^2}$ だけの不定積分は、習った関数では書けません。前に $x$ がかかるので、置換ができます。` },
        { type: "digits", q: R`(6)　曲線 $y=x(2-x)^2$ と直線 $y=x$ で囲まれた 2 つの部分のうち、$0\le x\le1$ の範囲にあるものを $y$ 軸のまわりに 1 回転させてできる立体の体積は、$\dfrac{[ア]}{[イ]}\pi$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "2", "イ": "5" }, to: 8,
          traps: [["ア", "1", R`$\displaystyle\int_0^1(x^4-4x^3+3x^2)\,dx=\dfrac15$ の値です。前の係数をかけます。`]],
          after: R`$x(2-x)^2-x=x(x-1)(x-3)$ なので、$0\le x\le1$ では曲線が上です。帯の高さは $x(2-x)^2-x$ となり、$2\pi\displaystyle\int_0^1x\{x(2-x)^2-x\}\,dx=2\pi\int_0^1(x^4-4x^3+3x^2)\,dx=\dfrac25\pi$ です。筒の体積は高さに比例するので、このときは「上 − 下」をそのまま使えます。半径を 2 乗してから引く、輪の切り口とは違います。` }
      ] },

    { id: "gosa", title: "長方形の和と定積分の差", min: 15,
      lead: [
        "数学 III は共通テストの範囲にないので、ここでは誘導つきの標準問題で練習する。",
        R`$f(x)$ は $0\le x\le1$ で微分可能で、$f'(x)$ は連続であるとする。$S_n=\dfrac1n\displaystyle\sum_{k=1}^nf\left(\dfrac kn\right),\ I=\int_0^1f(x)\,dx$ とおく。`,
        R`区分求積法より、$n\to\infty$ のとき $S_n-I\to0$ である。ここでは、$S_n-I$ がどのくらいの速さで 0 に近づくかを、$n(S_n-I)$ の極限で調べる。` ],
      qs: [
        { type: "digits", q: R`(1)　$f(x)=x^2$ のとき、$S_n-I=\dfrac1{[ア]n}+\dfrac1{[イ]n^2}$ である。よって、$\displaystyle\lim_{n\to\infty}n(S_n-I)=\dfrac1{[ウ]}$ である。`, ans: { "ア": "2", "イ": "6", "ウ": "2" }, to: 6,
          traps: [["ア", "3", R`$\dfrac13$ は $I$ の値で、引き算で消えます。$\dfrac1n$ の項の係数を見直します。`]],
          after: R`$S_n=\dfrac{(n+1)(2n+1)}{6n^2}=\dfrac13+\dfrac1{2n}+\dfrac1{6n^2}$ で、$I=\dfrac13$ です。$n(S_n-I)=\dfrac12+\dfrac1{6n}\to\dfrac12$ となります。` },
        { type: "digits", q: R`(2)　$f(x)$ が増加するとき、左の端で高さをとった和を $T_n=\dfrac1n\displaystyle\sum_{k=0}^{n-1}f\left(\dfrac kn\right)$ とすると、$T_n<I<S_n$ である。$S_n-T_n={}$[ア] なので、$0<S_n-I<{}$[ア] となる。`, ans: { "ア": 3 }, to: 6,
          sets: [{ for: ["ア"], opts: [R`$\dfrac{f(1)}n$`, R`$f(1)-f(0)$`, R`$\dfrac{f(1)+f(0)}n$`, R`$\dfrac{f(1)-f(0)}n$`, R`$\dfrac1n$`] }],
          traps: [["ア", 1, R`前にかかる $\dfrac1n$ を落としています。`], ["ア", 0, R`$T_n$ には $k=0$ の $f(0)$ が入っています。その分も引きます。`], ["ア", 2, R`$f(0)$ は、引く側の $T_n$ にだけあります。`]],
          after: R`$S_n$ は $k=1$ から $n$ まで、$T_n$ は $k=0$ から $n-1$ までの和なので、共通の項が消えて、$\dfrac{f(1)-f(0)}n$ が残ります。` },
        { type: "digits", q: R`(3)　長方形 1 本を考える。$0\le a<a+h\le1$ とし、$E=hf(a+h)-\displaystyle\int_a^{a+h}f(x)\,dx$ とおく。$\displaystyle\int_a^{a+h}f(x)\,dx$ を、$1=(x-a)'$ とみて部分積分すると、$E={}$[ア] となる。`, fig: { draw: obi, t: "右上がりの曲線と、横が a から a＋h までの長方形。長方形の上の辺は、右の端での曲線の高さにあり、曲線より上の余った部分が塗られて E と書いてある", cap: R`図　$f(x)$ が増加するときの $E$` }, ans: { "ア": 0 }, to: 2,
          sets: [{ for: ["ア"], opts: [R`$\displaystyle\int_a^{a+h}(x-a)f'(x)\,dx$`, R`$-\displaystyle\int_a^{a+h}(x-a)f'(x)\,dx$`, R`$\displaystyle\int_a^{a+h}(a+h-x)f'(x)\,dx$`, R`$h\displaystyle\int_a^{a+h}f'(x)\,dx$`, R`$\displaystyle\int_a^{a+h}xf'(x)\,dx$`] }],
          traps: [["ア", 1, R`部分積分の「−」と、$E$ の定義の「−」が重なって、「+」になります。`], ["ア", 2, R`左の端で高さをとったときに、足りない部分を表す式です。$1=(x-a)'$ を使うと、$x-a$ が残ります。`], ["ア", 3, R`$h\{f(a+h)-f(a)\}$ のことで、右の端と左の端の長方形の差です。`], ["ア", 4, R`$1=x'$ とみた式に近い形ですが、そのときは [ ] の値も変わります。$(x-a)'$ を使います。`]],
          after: R`$\displaystyle\int_a^{a+h}(x-a)'f(x)\,dx=\Big[(x-a)f(x)\Big]_a^{a+h}-\int_a^{a+h}(x-a)f'(x)\,dx=hf(a+h)-\int_a^{a+h}(x-a)f'(x)\,dx$ です。$hf(a+h)$ から引くと、$E=\displaystyle\int_a^{a+h}(x-a)f'(x)\,dx$ が残ります。` },
        { type: "digits", q: R`(4)　$a\le x\le a+h$ で $m\le f'(x)\le M$ ならば、[ア]$\,m\le E\le{}$[ア]$\,M$ である。`, ans: { "ア": 2 }, to: 6,
          sets: [{ for: ["ア"], opts: [R`$h$`, R`$h^2$`, R`$\dfrac{h^2}2$`, R`$\dfrac h2$`, R`$\dfrac{h^3}3$`] }],
          traps: [["ア", 1, R`$x-a$ を、いちばん大きい値の $h$ で置きかえています。$x-a$ のまま積分します。`], ["ア", 0, R`$f'(x)$ だけを積分しています。前に $x-a$ がかかっています。`], ["ア", 3, R`幅 $h$ の範囲で積分するので、もう 1 つ $h$ がかかります。`]],
          after: R`$x-a\ge0$ なので、$m(x-a)\le(x-a)f'(x)\le M(x-a)$ です。$\displaystyle\int_a^{a+h}(x-a)\,dx=\dfrac{h^2}2$ から、$\dfrac{h^2}2m\le E\le\dfrac{h^2}2M$ となります。` },
        { type: "digits", q: R`(5)　$f'(x)$ が増加するとき、$k$ 本目の長方形では $m=f'\left(\dfrac{k-1}n\right),\ M=f'\left(\dfrac kn\right)$ とできる。(4) の不等式を $n$ 本分足して $n$ をかけ、区分求積法を使うと、$\displaystyle\lim_{n\to\infty}n(S_n-I)={}$[ア] となる。`, ans: { "ア": 4 }, to: 6,
          sets: [{ for: ["ア"], opts: [R`$f(1)-f(0)$`, R`$\dfrac{f(1)}2$`, R`$\dfrac{f'(1)-f'(0)}4$`, R`$\dfrac12\displaystyle\int_0^1f(x)\,dx$`, R`$\dfrac{f(1)-f(0)}2$`] }],
          traps: [["ア", 0, R`(4) の係数を見直します。(1) の $f(x)=x^2$ でも、値が合いません。`], ["ア", 1, R`$\displaystyle\int_0^1f'(x)\,dx$ の下端の値を引いていません。(1) では $f(0)=0$ なので、違いが出ません。`], ["ア", 2, R`和の中にあるのは $f'$ なので、極限は $\displaystyle\int_0^1f'(x)\,dx$ の形で、$f$ の値で書けます。(1) の例では、たまたま同じ値になります。`], ["ア", 3, R`和の中にあるのは $f$ でなく、$f'$ です。`]],
          after: R`$h=\dfrac1n$ なので、$\dfrac12\cdot\dfrac1n\displaystyle\sum_{k=1}^nf'\left(\dfrac{k-1}n\right)\le n(S_n-I)\le\dfrac12\cdot\dfrac1n\sum_{k=1}^nf'\left(\dfrac kn\right)$ です。両端は、どちらも $\dfrac12\displaystyle\int_0^1f'(x)\,dx=\dfrac{f(1)-f(0)}2$ に近づきます。` },
        { type: "digits", q: R`(6)　$f(x)=\dfrac1{1+x}$ とすると、$f'(x)$ は増加し、$I=\log2$ である。(5) の結果から、$\displaystyle\lim_{n\to\infty}n\left(\log2-\sum_{k=1}^n\dfrac1{n+k}\right)=\dfrac{[ア]}{[イ]}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "1", "イ": "4" }, to: 6,
          traps: [["イ", "2", R`$f(1)-f(0)=-\dfrac12$ に、(5) で求めた係数をかけます。`]],
          after: R`$\displaystyle\sum_{k=1}^n\dfrac1{n+k}=\dfrac1n\sum_{k=1}^n\dfrac1{1+\frac kn}=S_n$ です。$n(S_n-I)\to\dfrac12\left(\dfrac12-1\right)=-\dfrac14$ なので、符号を変えて $\dfrac14$ です。$n=100$ なら、和は $\log2$ より約 0.0025 小さくなります。$f(x)$ が減少するので、右の端でとった長方形は、曲線の下に収まります。` }
      ] }
  ],

  niji: {
    note: "京大の 2014〜2026 年度の数学（理系）83 問を手元の記録で数えると、積分法を使う題は 15 題でした。体積が 5 題、面積が 4 題、定積分の値だけを求める題が 3 題、曲線の長さが 2 題、面積の大小の証明が 1 題です。二次では、切る向き、場合の分け目、置換のしかたを自分で決め、根号や絶対値をはずす根拠も書きます。下の小問では、その決め方を練習します。その後の題では、定積分の極限、面積を一定にしたときの右端の極限、個数を面積に結びつける極限、不等式だけで決まる立体の体積、回転軸を動かしたときの体積の最小、空間の図形を回した立体の体積、動く円板がおおう部分の面積を扱います。「指数を変えたときの曲線の長さ」では、値を求められない曲線の長さを、積分する式の大小から比べます。",
    ids: ["i2", "l71", "i15", "i14", "i71", "i91", "i1", "i21"],
    bridge: [
      { type: "expr", q: R`定積分 $\displaystyle\int_{-3}^3\dfrac{dx}{(x^2+3)(1+e^x)}$ の値を求めよ。`, ans: "sqrt(3)*pi/9", to: 4,
        traps: [["0", R`奇関数とみています。$x$ を $-x$ に変えると、$1+e^x$ が $1+e^{-x}$ になり、符号だけの違いになりません。`], ["2*sqrt(3)*pi/9", R`$\displaystyle\int_{-3}^3\dfrac{dx}{x^2+3}$ の値です。求める積分は、その半分になります。`], ["pi/3", R`$x=\sqrt3\tan\theta$ とおいたあと、前に残る $\dfrac{\sqrt3}3$ を落としています。`]],
        after: R`求める値を $J$ とし、$x=-t$ とおくと $J=\displaystyle\int_{-3}^3\dfrac{dt}{(t^2+3)(1+e^{-t})}=\int_{-3}^3\dfrac{e^t}{(t^2+3)(1+e^t)}\,dt$ です。もとの式と足すと、$1+e^x$ が約分されて $2J=\displaystyle\int_{-3}^3\dfrac{dx}{x^2+3}=2\int_0^3\dfrac{dx}{x^2+3}$ となります。$x=\sqrt3\tan\theta$ とおくと、$\theta$ は 0 から $\dfrac\pi3$ までで、$J=\displaystyle\int_0^{\frac\pi3}\dfrac{\sqrt3}3\,d\theta=\dfrac{\sqrt3}9\pi$ です。偶関数でも奇関数でもないときも、範囲が $-a$ から $a$ までなら、$x=-t$ と置いた式と足してみます。` },
      { type: "expr", q: R`$a$ が $1\le a\le e$ の範囲を動くとき、$\displaystyle\int_0^1|e^x-a|\,dx$ の最小値を求めよ。自然対数の底は e と書け。`, ans: "e-2sqrt(e)+1", to: 4,
        traps: [["sqrt(e)", R`最小になるときの $a$ の値です。積分の式に入れます。`], ["0", R`絶対値を付けずに積分した $e-1-a$ が、0 になる所を考えています。`], ["e-2", R`$a=1$ のときの値です。$a$ を少し大きくすると、もっと小さくなります。`]],
        after: R`$e^x=a$ となるのは $x=\log a$ で、範囲の中にあります。$\displaystyle\int_0^{\log a}(a-e^x)\,dx+\int_{\log a}^1(e^x-a)\,dx=2a\log a-3a+e+1$ です。$a$ で微分すると $2\log a-1$ で、$a=\sqrt e$ の前後で負から正に変わるので、ここで最小となり、値は $\sqrt e-3\sqrt e+e+1=e-2\sqrt e+1$ です。積分する文字 $x$ と、動かす文字 $a$ を区別し、分け目が範囲に入る根拠を書きます。` },
      { type: "expr", q: R`放物線 $y=1-x^2$ と直線 $y=x-1$ で囲まれた部分を、$x$ 軸のまわりに 1 回転させてできる立体の体積を求めよ。`, fig: { draw: matagu, t: "上に凸の放物線 y＝1−x² と、右上がりの直線 y＝x−1。x が −2 から 1 までの、2 つにはさまれた部分が塗ってあり、x 軸をまたいでいる" }, ans: "20*pi/3", to: 8,
        traps: [["81*pi/10", R`差の 2 乗 $\pi\{(1-x^2)-(x-1)\}^2$ を積分しています。切り口は、軸からの距離で考えます。`], ["9*pi", R`いつも直線のほうが軸から遠いとし、穴も引いていません。$0<x<1$ では放物線のほうが遠く、$-2<x<-1$ では穴があります。`], ["97*pi/15", R`穴は引けていますが、$0<x<1$ でも直線の端を半径にしています。そこでは $1-x^2>1-x$ です。`], ["46*pi/5", R`遠いほうの端は選べていますが、$-2<x<-1$ の穴を引いていません。`]],
        after: R`軸からの距離は $|1-x^2|$ と $1-x$ です。$-2\le x\le-1$ では、どちらのグラフも $x$ 軸より下なので輪になり、$(1-x)^2-(x^2-1)^2$ です。$-1\le x\le1$ では軸をまたぐので円で、半径は $-1\le x\le0$ で $1-x$、$0\le x\le1$ で $1-x^2$ です。$\displaystyle\int_{-2}^0(1-x)^2\,dx=\dfrac{26}3$ から穴の $\displaystyle\int_{-2}^{-1}(x^2-1)^2\,dx=\dfrac{38}{15}$ を引き、$\displaystyle\int_0^1(1-x^2)^2\,dx=\dfrac8{15}$ を足して、$\pi$ をかけると $\dfrac{20}3\pi$ です。$x$ 軸より下の部分を上に折り返して描くと、外と内がわかります。` },
      { type: "expr", q: R`座標空間で、点 P は円板 $x^2+y^2\le1,\ z=0$ の上を、点 Q は 2 点 $(-1,\ 0,\ 1),\ (1,\ 0,\ 1)$ を結ぶ線分の上を、それぞれ自由に動く。このとき、線分 PQ が通過する部分の体積を求めよ。`, ans: "pi/3+2/3", to: 8,
        traps: [["pi/2", R`切り口を、横の半径が 1、縦の半径が $1-t$ の楕円とみています。円板を横に動かした跡なので、間は長方形、両端は半円です。`], ["pi/3", R`Q を $(0,\ 0,\ 1)$ に止めた円錐の体積です。Q も動くので、切り口は横に広がります。`], ["2", R`切り口を、横 2、縦 $2(1-t)$ の長方形とみています。両端は半円です。`], ["2/3", R`切り口の間の長方形だけを足しています。両端の半円の分も足します。`]],
        after: R`平面 $z=t$（$0\le t\le1$）で切ります。まず Q$(q,\ 0,\ 1)$ を止めて、P だけを動かします。線分 PQ を平面が切る点は、P を $1-t$ 倍に縮め、$x$ 軸の向きに $tq$ だけずらした位置にあるので、中心 $(tq,\ 0,\ t)$、半径 $1-t$ の円板ができます。次に $q$ を $-1$ から 1 まで動かすと、円板の中心は横に $-t$ から $t$ まで動きます。通った跡は、半円 2 つと、横 $2t$、縦 $2(1-t)$ の長方形です。切り口の面積は $\pi(1-t)^2+4t(1-t)$ で、体積は $\displaystyle\int_0^1\{\pi(1-t)^2+4t(1-t)\}\,dt=\dfrac\pi3+\dfrac23$ となります。動く点が 2 つあるときは、1 つを止めて考えます。立体の形を思い描けなくても、切り口がわかれば体積は出ます。` },
      { type: "expr", q: R`曲線 $x=2\cos t+\cos2t,\ y=2\sin t-\sin2t$（$0\le t\le2\pi$）の長さを求めよ。`, ans: "16", to: 7,
        traps: [["16/3", R`$\sqrt{\sin^2\dfrac{3t}2}$ を、そのまま $\sin\dfrac{3t}2$ としています。$\dfrac{2\pi}3<t<\dfrac{4\pi}3$ では負なので、符号を変えます。`], ["8", R`速さは $4\left|\sin\dfrac{3t}2\right|$ です。前の係数を確かめます。`], ["4", R`$\displaystyle\int_0^{2\pi}\left|\sin\dfrac{3t}2\right|dt$ の値です。前の係数 4 をかけます。`]],
        after: R`$\left(\dfrac{dx}{dt}\right)^2+\left(\dfrac{dy}{dt}\right)^2=4(\sin t+\sin2t)^2+4(\cos t-\cos2t)^2=8-8\cos3t=16\sin^2\dfrac{3t}2$ です。$\cos t\cos2t-\sin t\sin2t=\cos3t$ を使いました。長さは $\displaystyle\int_0^{2\pi}4\left|\sin\dfrac{3t}2\right|dt$ で、$\sin\dfrac{3t}2$ の符号は $t=\dfrac{2\pi}3,\ \dfrac{4\pi}3$ で変わります。3 つの部分の値はどれも $\dfrac{16}3$ なので、合わせて 16 です。` }
    ]
  },

  miss: [
    [R`不定積分で $C$ を落とす。$\displaystyle\int\dfrac1x\,dx$ を $\log x+C$ と書く`, R`微分して同じ式になる関数は、定数の分だけたくさんあります。$x$ が負になりうるときは、$\log|x|$ と絶対値も付けます。`, 0],
    [R`$\displaystyle\int\cos(x^2)\,dx=\dfrac{\sin(x^2)}{2x}+C$ とする`, R`中身の微分で割れるのは、中身が 1 次式のときだけです。答えを微分して、もとの式に戻るかを確かめます。`, 0],
    [R`置換で、$dx$ をそのまま $dt$ と書く。または、範囲を直さない`, R`$t$ を決めたら、$dx$ と $dt$ の関係、$t$ の範囲の 2 つを、続けて書きます。書き終わるまで、積分の式を変えません。`, 1],
    [R`部分積分の後ろの項の符号を間違える`, R`$fg-\displaystyle\int f'g\,dx$ の後ろを、かっこに入れて計算します。2 回くり返すときは、1 回目の結果をまとめてから進みます。`, 2],
    [R`$\sqrt{\sin^2x}=\sin x$ とする`, R`$|\sin x|$ です。範囲の中で符号が変わる所を探し、区切ってからはずします。変わらないときも、$\sin x\ge0$ だからと書きます。`, 4],
    [R`和の極限で、いつも 0 から 1 までの積分にする`, R`$\dfrac kn$ の始まりと終わりを調べます。$k$ が $2n$ まで進むなら、範囲は 0 から 2 までです。`, 6],
    [R`2 つのグラフの間を回した体積を、$\pi\displaystyle\int\{f(x)-g(x)\}^2\,dx$ とする`, R`切り口は輪で、面積は外の円から内の円を引いたものです。$\pi\displaystyle\int\left[\{f(x)\}^2-\{g(x)\}^2\right]dx$ とします。`, 8],
    [R`回す部分が軸をまたぐのに、内側の円を引く`, R`切り口の線分が軸と交わる所には、穴がありません。軸から遠いほうの端だけで、半径を決めます。`, 8]
  ]
});
}
