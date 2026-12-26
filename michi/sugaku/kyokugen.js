/* 数学III 極限。問題と図はすべて自作。計算の確かめは review/michi-sugaku-kyokugen.md */
{
const R = String.raw, { make, seg, path, poly, dot, txt } = FIGS.kit;
const num = (v, d = 4) => String(Math.round(v * 10 ** d) / 10 ** d || 0).replace("-", "−");

/* 節 4：正方形を塗っていき、部分和が近づく先を見る */
FIGS.kyokugenWa = host => {
  const S = st => st.t === "h" ? [2 ** st.n - 1, 2 ** st.n] : [(4 ** st.n - 1) / 3, 4 ** st.n], goal = st => st.t === "h" ? 1 : 1 / 3, val = (st, n) => { const [p, q] = S({ ...st, n }); return p / q; };
  return make(host, { id: "kyokugenWa", label: "面積 1 の正方形を順に塗っていく図と、塗った面積の合計を表す数直線", h: 336, state: { t: "h", n: 3 },
    controls: [{ type: "choice", id: "t", label: "塗り方", options: [["h", "残りの半分を塗る"], ["q", "4 等分して 1 つ塗る"]] }, { id: "n", label: "塗った回数 n", min: 1, max: 8, step: 1 }],
    draw(x, w, h, st, c) {
      const s = 224, X = (w - s) / 2, Y = 12, box = (a, b, p, q, col, al = 1) => { x.globalAlpha = al; x.fillStyle = col; x.fillRect(a + .8, b + .8, Math.max(.8, p - 1.6), Math.max(.8, q - 1.6)); x.globalAlpha = 1; };
      let a = X, b = Y, p = s, q = s;
      for (let k = 1; k <= st.n; k++) {
        const col = k === st.n ? c.red : c.noki;
        if (st.t === "h") {
          if (k % 2) { box(a, b, p / 2, q, col); if (k < 5) txt(x, "1/" + 2 ** k, [a + p / 4, b + q / 2], c.paper, { a: "center", b: 1, s: 14 }); a += p / 2; p /= 2; }
          else { box(a, b, p, q / 2, col); if (k < 5) txt(x, "1/" + 2 ** k, [a + p / 2, b + q / 4], c.paper, { a: "center", b: 1, s: 14 }); b += q / 2; q /= 2; }
        } else { p /= 2; q /= 2; box(a, b, p, q, col); if (k < 4) txt(x, "1/" + 4 ** k, [a + p / 2, b + q / 2], c.paper, { a: "center", b: 1, s: k < 3 ? 14 : 12 }); box(a + p, b, p, q, c.sub, .16); box(a, b + q, p, q, c.sub, .16); a += p; b += q; }
      }
      poly(x, [[X, Y], [X + s, Y], [X + s, Y + s], [X, Y + s]], null, c.ink, 2);
      const L = 24, W = w - 48, y = h - 50, P = v => L + v * W, g = goal(st); seg(x, [L, y], [L + W, y], c.sub, 1.5);
      for (const [v, t] of st.t === "h" ? [[0, "0"], [.5, "1/2"], [1, "1"]] : [[0, "0"], [1 / 3, "1/3"], [1, "1"]]) { const on = Math.abs(v - g) < 1e-9; seg(x, [P(v), y - (on ? 16 : 6)], [P(v), y + 6], on ? c.ink : c.sub, on ? 2.4 : 1.2); txt(x, t, [P(v), y + 19], on ? c.ink : c.sub, { a: "center", b: on, s: 14 }); }
      for (let k = 1; k <= st.n; k++) dot(x, [P(val(st, k)), y], k === st.n ? 6 : 4, k === st.n ? c.red : c.noki, c.paper);
      txt(x, "点は、1 回目から n 回目までの合計 S", [L, h - 10], c.sub, { s: 12 });
    },
    read(st) { const [p, q] = S(st), r = st.t === "h" ? 2 : 4, t = Array.from({ length: st.n }, (_, i) => "1/" + r ** (i + 1)), l = st.n > 4 ? `${t[0]}＋${t[1]}＋…＋${t.at(-1)}` : t.join("＋"); return `S＝${st.n > 1 ? l + "＝" : ""}${p}/${q}　${st.t === "h" ? "1" : "1/3"} との差は 1/${st.t === "h" ? q : 3 * q}`; } });
};
FIG_TASKS.kyokugenWa = ["「残りの半分を塗る」で n を増やし、最後に塗った面積と、まだ塗っていない面積を比べる", "「4 等分して 1 つ塗る」に変え、赤と青の面積の合計と、うすい色の面積の合計を比べる"];

/* 節 8：三角形、扇形、三角形の面積の大小 */
FIGS.kyokugenSin = host => make(host, { id: "kyokugenSin", label: "半径 1 の扇形 OAB と、その内側の三角形 OAB、外側の三角形 OAT。下の数直線は cos x、sin x ÷ x、1 の位置", h: 398, state: { x: .8, f: 1 },
  controls: [{ type: "choice", id: "f", label: "塗る図形", options: [[0, "三角形 OAB"], [1, "扇形 OAB"], [2, "三角形 OAT"]] }, { id: "x", label: "角 x（ラジアン）", min: .1, max: 1, step: .1, fmt: v => v.toFixed(1) }],
  draw(g, w, h, st, c) {
    const r = Math.min(176, w - 70), ox = (w - r) / 2 - 6, oy = 292, t = st.x, O = [ox, oy], A = [ox + r, oy], B = [ox + r * Math.cos(t), oy - r * Math.sin(t)], T = [ox + r, oy - r * Math.tan(t)], arc = (a, q, m = 40) => Array.from({ length: m + 1 }, (_, i) => [ox + q * Math.cos(a * i / m), oy - q * Math.sin(a * i / m)]);
    poly(g, st.f === 0 ? [O, A, B] : st.f === 1 ? [O, ...arc(t, r)] : [O, A, T], c.fill, null);
    path(g, arc(1.25, r).slice(Math.round(t / 1.25 * 40)), c.line, 1.5, [4, 5]); seg(g, O, A, c.ink, 2); seg(g, O, T, c.ink, 2); seg(g, A, T, c.sub, 2); seg(g, A, B, c.noki, 2); path(g, arc(t, r), c.red, 3); path(g, arc(t, 26), c.sub, 1.4);
    if (t > .35) txt(g, "x", [ox + 38 * Math.cos(t / 2), oy - 38 * Math.sin(t / 2)], c.ink, { a: "center", b: 1 }); dot(g, B, 4, c.ink, c.paper);
    txt(g, "O", [ox - 12, oy], c.ink, { a: "center", b: 1 }); txt(g, "A", [A[0] + 13, oy + 2], c.ink, { a: "center", b: 1 }); if (t > .15) txt(g, "B", [B[0] - 8, B[1] - 14], c.ink, { a: "center", b: 1, halo: c.paper }); txt(g, "T", [T[0] + 13, T[1] - 4], c.ink, { a: "center", b: 1 });
    const L = 26, W = w - 62, y = h - 50, P = v => L + (v - .5) / .5 * W, a = Math.cos(t), m = Math.sin(t) / t; seg(g, [L, y], [L + W, y], c.sub, 1.5);
    for (const v of [.5, .6, .7, .8, .9]) seg(g, [P(v), y - 4], [P(v), y + 4], c.sub, 1); txt(g, "0.5", [L, y + 18], c.sub, { a: "center", s: 12 }); seg(g, [P(1), y - 14], [P(1), y + 8], c.ink, 2.4); txt(g, "1", [P(1) + 12, y], c.ink, { a: "center", b: 1 });
    dot(g, [P(a), y], 6, c.noki, c.paper); dot(g, [P(m), y], 6, c.red, c.paper); txt(g, "cos x", [Math.max(L + 40, Math.min(P(a), P(1) - 20)), y + 18], c.noki, { a: "center", b: 1 }); txt(g, "sin x ÷ x", [Math.min(P(m), P(1) - 40), y - 18], c.red, { a: "center", b: 1 });
  },
  read(st) { const t = st.x; return `面積：三角形 OAB ${num(Math.sin(t) / 2)}＜扇形 ${num(t / 2)}＜三角形 OAT ${num(Math.tan(t) / 2)}　sin x÷x＝${num(Math.sin(t) / t)}　cos x＝${num(Math.cos(t))}`; } });
FIG_TASKS.kyokugenSin = ["塗る図形を順に切りかえ、3 つの面積の大小を確かめる", "x を 0.1 まで小さくし、数直線の 3 つの印の間がどうなるかを見る"];

/* 動かない図 */
const mittsu = z => {
  const one = (ox, name, f, aim) => { const X = n => ox + 8 + n * 10.5, Y = v => 112 - v * 62; return [z.arrow(ox, Y(0), ox + 98, Y(0), "thin"), z.arrow(ox + 4, 130, ox + 4, 32, "thin"), aim === undefined ? "" : z.line(ox + 4, Y(aim), ox + 94, Y(aim), "thin dash"), Array.from({ length: 8 }, (_, i) => z.dot(X(i + 1), Y(f(i + 1)))), z.text(ox + 48, 18, name)]; };
  return z.svg(326, 136, one(4, "収束", n => .8 + .5 * (-.6) ** (n - 1), .8), one(114, "∞ に発散", n => n * n / 52), one(224, "振動", n => n % 2 ? .25 : .95));
};
const narabi = z => { const u = 29, p = []; let x = 16, a = 3; for (let k = 0; k < 7; k++) { p.push(z.rect(x, 104 - a * u, a * u, a * u, k ? "area" : "area main")); if (k < 3) p.push(z.text(x + a * u / 2, 122, ["3", "2", "4/3"][k])); x += a * u; a *= 2 / 3; } return z.svg(300, 130, z.line(8, 104, 292, 104, "thin"), p, z.text(x + 12, 98, "…")); };
const tobi = z => z.graph(250, 210, { x: [-2, 3.2], y: [-3.4, 4], yt: [[2, "2"], [-2, "−2"]] }, G => [G.f(x => -(x + 1), "main", [-2, 1]), G.f(x => x + 1, "main", [1, 3]), G.seg(0, 2, 1, 2, "thin dash"), G.seg(0, -2, 1, -2, "thin dash"), G.seg(1, 2, 1, -2, "thin dash"), G.text(1, 0, "1", 10, 16), G.dot(1, 2, true), G.dot(1, -2, true)]);
const rasen = z => {
  const q = Math.PI / 6, u = 150, C = [90, 134], P = n => { const r = u * Math.cos(q) ** n; return [C[0] + r * Math.cos(n * q), C[1] - r * Math.sin(n * q)]; }, N = 5, name = [[14, 5], [15, 0], [10, -8], [0, -10], [-6, -9], [-13, -3]], k = 9;
  const kaku = n => { const p = P(n), e = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l * k, (b[1] - a[1]) / l * k]; }, a = e(p, C), b = e(p, P(n - 1)); return z.chain([[p[0] + a[0], p[1] + a[1]], [p[0] + a[0] + b[0], p[1] + a[1] + b[1]], [p[0] + b[0], p[1] + b[1]]], "thin"); };
  return z.svg(276, 158, z.poly([C, P(0), P(1)], "area"), Array.from({ length: N + 1 }, (_, n) => z.line(...C, ...P(n), n ? "" : "bold")), z.chain(Array.from({ length: N + 1 }, (_, n) => P(n)), "main"), Array.from({ length: N }, (_, n) => kaku(n + 1)), z.chain(Array.from({ length: 9 }, (_, i) => [C[0] + 40 * Math.cos(q * i / 8), C[1] - 40 * Math.sin(q * i / 8)]), "thin"), z.text(C[0] + 53, C[1] - 9, "*θ*"),
    z.text(C[0] - 4, C[1] + 17, "O"), Array.from({ length: N + 1 }, (_, n) => z.text(P(n)[0] + name[n][0], P(n)[1] + name[n][1], `P_{${n}}`)));
};

/* 「はじめて」の動かない図 */
const zuHasamu = z => z.graph(310, 210, { x: [0, 21], y: [-1.12, 1.12], name: ["*n*", ""], yt: [[1, "1"], [-1, "−1"]] }, G => [G.f(x => 1 / x, "thin", [.93, 21]), G.f(x => -1 / x, "thin", [.93, 21]), Array.from({ length: 20 }, (_, i) => G.dot(i + 1, Math.sin(i + 1) / (i + 1))), G.text(9, .5, "点は (sin *n*)/*n*", 0, 0, "start"), G.text(3, .33, "1/*n*", 4, -12, "start"), G.text(3, -.33, "−1/*n*", 4, 22, "start")]);
const zuAna = z => z.graph(220, 200, { x: [-1.4, 4], y: [-.7, 6.2], xt: [[2, "2", 4]], yt: [[4, "4", 2]] }, G => [G.f(x => x + 2, "main"), G.dot(2, 4, true)]);
MICHI.add({
  sub: "sugaku", id: "kyokugen", name: "極限", course: "数学III", order: 170, need: ["suuretsu", "sankaku", "shisuu", "bibun2", "kansuu3"],
  goal: "限りなく大きくしたときや、ある値に限りなく近づけたときの行き先を、式の変形とはさみうちで求め、なぜそうなるかを答案に書けるようになる。",

  lesson: [
    { name: "どこに近づいていくか",
      body: [
        R`$1,\ \dfrac12,\ \dfrac13,\ \dfrac14,\ \cdots$ と続く数列 $\left\{\dfrac1n\right\}$ を考えます。第 100 項は 0.01、第 10000 項は 0.0001 です。0 になる項はありませんが、$n$ を大きくすれば、0 との差をいくらでも小さくできます。`,
        R`$n$ を限りなく大きくすることを $n\to\infty$ と書きます。$\infty$ は「無限大」と読む記号で、数を表すものではありません。$\{a_n\}$ の項が一定の値 $\alpha$ に限りなく近づくとき、数列は $\alpha$ に**収束**するといい、$\displaystyle\lim_{n\to\infty}a_n=\alpha$ と書きます。$\alpha$ を**極限値**といいます。上の例は $\displaystyle\lim_{n\to\infty}\frac1n=0$ です。`,
        R`収束しない数列は**発散**するといいます。$n^2$ のように限りなく大きくなれば「正の無限大に発散する」、$5-2n$ のように負の側へ限りなく離れていけば「負の無限大に発散する」といい、$\displaystyle\lim_{n\to\infty}n^2=\infty,\ \lim_{n\to\infty}(5-2n)=-\infty$ と書きます。$(-1)^n$ は $-1$ と 1 をくり返し、どこにも近づきません。このように、収束せず、正の無限大にも負の無限大にも発散しない数列は、**振動**するといいます。`,
        { draw: mittsu, t: "横に番号、縦に項の値をとった 3 つの図。左は点が横の破線の上下に交互に並びながら破線に近づく。中央は点がどんどん高くなる。右は 2 つの高さを交互にくり返す" },
        R`符号が交互に変わっても、振動とは限りません。$\dfrac{(-1)^n}n$ は $-1,\ \dfrac12,\ -\dfrac13,\ \cdots$ と符号が変わりますが、0 との差をいくらでも小さくできるので、0 に収束します。1, 1, 1, … のように同じ値が続く数列も、その値に収束するといいます。`,
        R`$\displaystyle\lim_{n\to\infty}a_n=\alpha,\ \lim_{n\to\infty}b_n=\beta$ のとき、和、差、積の極限は $\alpha+\beta,\ \alpha-\beta,\ \alpha\beta$ です。$\beta\ne0$ なら、商 $\dfrac{a_n}{b_n}$ の極限は $\dfrac\alpha\beta$ です。この計算ができるのは、**2 つとも収束するとき**です。` ],
      ex: { q: R`一般項が次の式で表される数列の極限を調べよ。(1) $\dfrac{3n+(-1)^n}n$　(2) $(-1)^n\cdot n$　(3) $4-n^2$`,
        steps: [
          [R`(1)　$\dfrac{3n+(-1)^n}n=3+\dfrac{(-1)^n}n$`, R`$n$ が大きくなっても変わらない部分と、小さくなっていく部分に分けます。`],
          [R`$\displaystyle\lim_{n\to\infty}\left\{3+\frac{(-1)^n}n\right\}=3+0=3$`, "2 つとも収束するので、別々に極限を求めて足せます。"],
          [R`(2)　$-1,\ 2,\ -3,\ 4,\ \cdots$`, "正の側と負の側に、交互に遠く離れていきます。正の無限大とも負の無限大とも言えないので、振動です。"],
          [R`(3)　$n^2\to\infty$ だから $4-n^2\to-\infty$`, "はじめの項は 3 で正ですが、極限を決めるのは先のほうの項です。"] ],
        a: "(1) 3 に収束する　(2) 振動する　(3) 負の無限大に発散する" },
      check: { type: "choice", q: "次の一般項で表される数列のうち、収束するものはどれか。", to: 0, opts: [
        { t: R`$\dfrac{(-1)^n}{\sqrt n}$`, ok: true, why: R`符号は交互に変わりますが、0 との差 $\dfrac1{\sqrt n}$ がいくらでも小さくなるので、0 に収束します。` },
        { t: R`$\sqrt n$`, why: R`増え方がゆっくりなので、止まると考えています。$n=10000$ で 100、$n=1000000$ で 1000 となり、限りなく大きくなります。` },
        { t: R`$\dfrac{1+(-1)^n}2$`, why: "値が 0 と 1 の 2 つしかないので、収束とみています。0, 1, 0, 1, … をくり返し、1 つの値には近づきません。" },
        { t: R`$100-\dfrac n{100}$`, why: R`はじめのうちは 100 に近い値ですが、$n=10000$ で 0 になり、その先は負の無限大に発散します。` } ] } },

    { name: "∞ どうしの計算を直す",
      body: [
        R`$\dfrac n{n^2},\ \dfrac{3n}n,\ \dfrac{n^2}n$ は、どれも分母と分子が限りなく大きくなります。約分すると $\dfrac1n,\ 3,\ n$ なので、極限は順に 0、3、$\infty$ です。$\dfrac\infty\infty$ という形だけでは、答えが決まりません。`,
        R`このように、形だけでは極限が決まらないものを**不定形**といいます。$\dfrac\infty\infty,\ \infty-\infty,\ 0\times\infty,\ \dfrac00$ がそうです。不定形になったら、答えが決まる形に式を直します。`,
        R`**分数は、分母でいちばん次数の高い項で割る。** $\dfrac{2n^2+n}{n^2+3}$ の分母と分子を $n^2$ で割ると、$\dfrac{2+\frac1n}{1+\frac3{n^2}}$ です。$\dfrac1n$ と $\dfrac3{n^2}$ は 0 に近づくので、極限は 2 です。`,
        R`**整式は、いちばん次数の高い項でくくる。** $n^2-5n=n^2\left(1-\dfrac5n\right)$ です。かっこの中は 1 に近づき、前の $n^2$ は限りなく大きくなるので、極限は $\infty$ です。`,
        R`**根号の差は、有理化する。** $\sqrt{n^2+4n}-n$ は $n\left(\sqrt{1+\dfrac4n}-1\right)$ とくくっても、$\infty\times0$ の不定形のままです。そこで分母を 1 とみて、$\sqrt{n^2+4n}+n$ を分母と分子にかけます。`,
        R`分子は $(n^2+4n)-n^2=4n$ となり、$\dfrac{4n}{\sqrt{n^2+4n}+n}$ です。分母と分子を $n$ で割ると、$\dfrac4{\sqrt{1+\frac4n}+1}\to\dfrac4{1+1}=2$ です。根号の中に入れるときは、$\dfrac{\sqrt{n^2+4n}}n=\sqrt{\dfrac{n^2+4n}{n^2}}$ と、$n$ を 2 乗して割ります。`,
        R`「$4n$ は $n^2$ よりずっと小さいから無視して、$\sqrt{n^2}-n=0$」とすると間違えます。式の一部だけを先に極限へ進めずに、全体を直してから極限を考えます。` ],
      ex: { q: R`$\displaystyle\lim_{n\to\infty}\left(\sqrt{4n^2+3n}-2n\right)$ を求めよ。`,
        steps: [
          [R`$\dfrac{(4n^2+3n)-(2n)^2}{\sqrt{4n^2+3n}+2n}$`, R`$\infty-\infty$ なので有理化します。分母と分子に $\sqrt{4n^2+3n}+2n$ をかけました。`],
          [R`$=\dfrac{3n}{\sqrt{4n^2+3n}+2n}$`, R`分子の $4n^2$ が消えて、1 次式になります。`],
          [R`$=\dfrac3{\sqrt{4+\frac3n}+2}$`, R`分母と分子を $n$ で割ります。根号の中は $n^2$ で割ります。`],
          [R`$\to\dfrac3{2+2}=\dfrac34$`, R`$\dfrac3n\to0$ です。$n=100$ で計算すると 0.748… で、合っています。`] ],
        a: R`$\dfrac34$` },
      check: { type: "num", q: R`$\displaystyle\lim_{n\to\infty}\sqrt n\left(\sqrt{n+3}-\sqrt{n-1}\right)$ を求めよ。`, ans: 2, tol: 0, to: 1,
        traps: [[0, R`かっこの中が 0 に近づくことだけを見ています。前の $\sqrt n$ が限りなく大きくなるので、$\infty\times0$ の不定形です。`], [1, R`分子を $3-1=2$ と計算しています。$(n+3)-(n-1)=4$ です。`], [4, R`分母の $\sqrt{n+3}+\sqrt{n-1}$ を $\sqrt n$ 1 つ分とみています。$\sqrt n$ で割ると、分母は $1+1$ に近づきます。`]],
        after: R`有理化すると $\dfrac{4\sqrt n}{\sqrt{n+3}+\sqrt{n-1}}$ です。分母と分子を $\sqrt n$ で割ると $\dfrac4{\sqrt{1+\frac3n}+\sqrt{1-\frac1n}}$ となり、$\dfrac4{1+1}=2$ に近づきます。` } },

    { name: "同じ数をかけ続ける",
      body: [
        R`0.5 をかけ続けると 0.5, 0.25, 0.125, … と 0 に近づきます。1.1 をかけ続けると、はじめは 1.1, 1.21, 1.331, … とゆっくりですが、50 乗では約 117 です。`,
        R`$r>1$ なら $r^n$ が限りなく大きくなる理由を確かめます。$r=1+h$（$h>0$）と書き、$(1+h)^n$ を展開します。$n$ 個のかっこの全部から 1 を選ぶと 1、1 つからだけ $h$ を選ぶと、合わせて $nh$ です。残りの項も 0 以上です。だから $r^n\ge1+nh$ です。$1+nh$ が限りなく大きくなるので、それ以上の $r^n$ も限りなく大きくなります。`,
        R`$0<r<1$ なら $\dfrac1r>1$ なので、$\left(\dfrac1r\right)^n\to\infty$ です。$r^n$ はその逆数なので、0 に近づきます。$-1<r<0$ でも、0 からの距離 $|r|^n$ が 0 に近づくので、$r^n\to0$ です。$r=0$ なら、すべての項が 0 です。$r\le-1$ なら、符号が交互に変わり、0 からの距離は 1 以上のままなので、振動します。`,
        R`まとめると、$\{r^n\}$ の極限は次の 4 通りです。$r>1$ なら $\infty$、$r=1$ なら 1、$-1<r<1$ なら 0、$r\le-1$ なら振動します。収束するのは **$-1<r\le1$** のときです。1 は入り、$-1$ は入りません。`,
        R`いろいろな数の $n$ 乗が混ざった分数は、分母の中で底の絶対値がいちばん大きいもので割ります。$\dfrac{3^n-2^n}{3^n+1}$ は $3^n$ で割って $\dfrac{1-\left(\frac23\right)^n}{1+\left(\frac13\right)^n}\to1$ です。`,
        R`底が文字のときは、$|r|$ と 1 の大小で割るものが変わるので、場合を分けます。**$r=1$ と $r=-1$ は、必ず別に確かめます。**` ],
      ex: { q: R`$r$ を実数とする。$\displaystyle\lim_{n\to\infty}\frac{r^{2n}-1}{r^{2n}+1}$ を、$r$ の値で場合を分けて求めよ。`,
        steps: [
          [R`$r^{2n}=(r^2)^n$`, R`$r^2\ge0$ なので、$r^2$ と 1 の大小だけで分けられます。分母は 1 以上で、0 になりません。`],
          [R`$|r|<1$ のとき、$r^{2n}\to0$ より極限は $\dfrac{0-1}{0+1}=-1$`, R`$0\le r^2<1$ のときです。`],
          [R`$r=\pm1$ のとき、$r^{2n}=1$ より極限は $\dfrac{1-1}{1+1}=0$`, R`$r^2=1$ のときです。すべての項が 0 になります。`],
          [R`$|r|>1$ のとき、$\dfrac{1-\left(\frac1{r^2}\right)^n}{1+\left(\frac1{r^2}\right)^n}\to1$`, R`$r^{2n}\to\infty$ で $\dfrac\infty\infty$ になるので、分母と分子を $r^{2n}$ で割ります。`] ],
        a: R`$|r|<1$ のとき $-1$、$r=\pm1$ のとき 0、$|r|>1$ のとき 1` },
      check: { type: "choice", q: R`数列 $\{(2x-3)^n\}$ が収束するような実数 $x$ の値の範囲はどれか。`, to: 2, opts: [
        { t: R`$1<x\le2$`, ok: true, why: R`$-1<2x-3\le1$ を解きます。$x=2$ のとき、数列は 1, 1, 1, … で、1 に収束します。` },
        { t: R`$1<x<2$`, why: R`公比が 1 の場合を落としています。$x=2$ なら、すべての項が 1 です。` },
        { t: R`$1\le x\le2$`, why: R`$x=1$ のとき公比は $-1$ で、$-1,\ 1,\ -1,\ \cdots$ と振動します。` },
        { t: R`$x\le2$`, why: R`$2x-3\le1$ だけを考えています。公比が $-1$ 以下のときも、数列は収束しません。` } ] } },

    { name: "両側からはさむ",
      body: [
        R`$\dfrac{\sin n}n$ の極限を考えます。$\sin1,\ \sin2,\ \sin3,\ \cdots$ の値は不規則に動きますが、いつも $-1$ 以上 1 以下です。だから $-\dfrac1n\le\dfrac{\sin n}n\le\dfrac1n$ です。左右の式がどちらも 0 に近づくので、間にある $\dfrac{\sin n}n$ も 0 に近づきます。`,
        { t: "横が番号 n、縦が値の図。sin n÷n の点が上下に不規則に動きながら、1/n と −1/n の 2 本の曲線の間にはさまれて、0 に近づく", draw: zuHasamu },
        R`すべての $n$ で $a_n\le c_n\le b_n$ が成り立ち、$\displaystyle\lim_{n\to\infty}a_n=\lim_{n\to\infty}b_n=\alpha$ なら、$\displaystyle\lim_{n\to\infty}c_n=\alpha$ です。これを**はさみうちの原理**といいます。不等式は、ある番号から先で成り立っていれば足り、$\le$ が $<$ でも同じように使えます。ただし、$0<\dfrac1n$ でも極限は 0 で等しくなるように、極限どうしを比べるときは等号が入ります。`,
        R`**両端の極限が同じ値であることが必要です。** $1-\dfrac1n\le c_n\le2+\dfrac1n$ だけでは、$c_n$ の極限はわかりません。1 と 2 の間で振動しているかもしれないからです。このときは、もっと狭くはさめる不等式を探します。`,
        R`近づく先 $\alpha$ の見当がついているときは、差をはさみます。$0\le|c_n-\alpha|\le b_n$ で $b_n\to0$ なら、$c_n\to\alpha$ です。`,
        R`片側だけで足りるのは、無限大に発散するときです。$a_n\le c_n$ で $a_n\to\infty$ なら、$c_n\to\infty$ です。前の節で $1+nh\le r^n$ から $r^n\to\infty$ としたのが、この使い方です。`,
        R`個数や切り捨ても、はさんで扱えます。$x$ を超えない最大の整数を $[x]$ と書くと、$x-1<[x]\le x$ です。たとえば $\sqrt2n-1<[\sqrt2n]\le\sqrt2n$ を $n$ で割ると、$\sqrt2-\dfrac1n<\dfrac{[\sqrt2n]}n\le\sqrt2$ となり、$\dfrac{[\sqrt2n]}n\to\sqrt2$ です。` ],
      ex: { q: R`$n\ge2$ のとき $2^n>\dfrac{n(n-1)}2$ であることを使って、$\displaystyle\lim_{n\to\infty}\frac n{2^n}$ を求めよ。`,
        steps: [
          [R`$2^n=(1+1)^n\ge1+n+\dfrac{n(n-1)}2>\dfrac{n(n-1)}2$`, R`使う不等式の理由です。$n$ 個のかっこから、後ろの 1 を選ぶ個数で項を分けます。0 個が 1 通り、1 個が $n$ 通り、2 個が $\dfrac{n(n-1)}2$ 通りで、残りの項も 0 以上です。`],
          [R`$0<\dfrac n{2^n}<n\cdot\dfrac2{n(n-1)}=\dfrac2{n-1}$`, "分母を小さい数に置きかえると、分数は大きくなります。左側は、正の数であることから 0 です。"],
          [R`$\displaystyle\lim_{n\to\infty}\frac2{n-1}=0$`, "左端も右端も、同じ 0 に近づくことを確かめます。"],
          [R`はさみうちの原理より $\displaystyle\lim_{n\to\infty}\frac n{2^n}=0$`, R`分母も分子も限りなく大きくなりますが、$2^n$ のほうがずっと速く大きくなります。`] ],
        a: "0" },
      check: { type: "choice", q: R`すべての自然数 $n$ で $a_n\le c_n\le b_n$ が成り立つ。$a_n$ と $b_n$ が次の式のとき、数列 $\{c_n\}$ が必ず収束すると言えるのはどれか。`, to: 3, opts: [
        { t: R`$a_n=2-\dfrac1n,\ b_n=2+\left(\dfrac12\right)^n$`, ok: true, why: R`どちらも 2 に収束するので、はさみうちの原理より $c_n\to2$ です。` },
        { t: R`$a_n=2-\dfrac1n,\ b_n=3+\dfrac1n$`, why: R`両端の極限が 2 と 3 で違います。$c_n$ が 2 と 3 を交互にとることもできるので、収束するとは言えません。` },
        { t: R`$a_n=(-1)^n-\dfrac1n,\ b_n=(-1)^n+\dfrac1n$`, why: R`両端の差が 0 に近づくことだけを見ています。両端がどちらも振動するので、間の $c_n$ も振動します。` },
        { t: R`$a_n=-n,\ b_n=n$`, why: R`$-n$ と $n$ の真ん中が 0 なので、0 に近づくとみています。間は限りなく広がるので、$c_n$ については何もわかりません。` } ] } },

    { name: "終わりのない足し算", fig: "kyokugenWa", figAt: 2,
      body: [
        R`長さ 1 m のテープを、残りの半分ずつ切り取っていきます。切り取った長さは $\dfrac12+\dfrac14+\dfrac18+\cdots$ です。1 回目までで $\dfrac12$、2 回目までで $\dfrac34$、$n$ 回目までで $1-\left(\dfrac12\right)^n$ m となり、合計は 1 m に近づきます。`,
        R`$a_1+a_2+a_3+\cdots$ と限りなく足す式を**無限級数**といい、$\displaystyle\sum_{n=1}^\infty a_n$ と書きます。第 $n$ 項までの和 $S_n$ を**部分和**といいます。$S_n$ が $S$ に収束するとき、無限級数は収束するといい、$S$ をその**和**といいます。計算は、いつも「部分和を求める → 極限をとる」の順です。`,
        R`$\displaystyle\sum_{n=1}^\infty\frac1{n(n+1)}$ なら、途中が消えて $S_n=1-\dfrac1{n+1}$ なので、和は 1 です。`,
        R`収束する無限級数では、$a_n=S_n-S_{n-1}\to S-S=0$ です。だから、**項が 0 に近づかない無限級数は発散します。** 一方で、**項が 0 に近づいても、収束するとは限りません。** $\displaystyle\sum_{n=1}^\infty\frac1{\sqrt{n+1}+\sqrt n}$ は、項が 0 に近づきますが、$S_n=\sqrt{n+1}-1\to\infty$ です。`,
        R`初項 $a$、公比 $r$ の等比数列を限りなく足す**無限等比級数** $a+ar+ar^2+\cdots$ を調べます。$a\ne0$ とします。$r=1$ なら $S_n=na$ で発散します。$r\ne1$ なら $S_n=\dfrac{a(1-r^n)}{1-r}$ で、$|r|<1$ のとき $r^n\to0$ なので、和は $\dfrac a{1-r}$ です。`,
        R`$r=-1$ なら部分和は $a,\ 0,\ a,\ 0,\ \cdots$ と振動し、$|r|>1$ でも発散します。まとめると、無限等比級数が収束するのは「$a=0$ または $|r|<1$」のときです。数列 $\{r^n\}$ は $r=1$ でも収束しますが、足していく級数は、$a\ne0$ なら $r=1$ で発散します。`,
        R`図形が一定の割合で小さくなっていくときも、無限等比級数が現れます。1 辺が $k$ 倍になると、**長さの公比は $k$、面積の公比は $k^2$** です。` ],
      ex: { q: R`1 辺の長さが 3 の正方形の右に、1 辺を $\dfrac23$ 倍にした正方形をすき間なく並べる。これを限りなくくり返すとき、全体の横幅と、正方形の面積の和を求めよ。`, fig: { draw: narabi, t: "1 辺 3、2、4/3、… の正方形が、下の辺をそろえて左から右へ順に並び、だんだん小さくなる図" },
        steps: [
          [R`横幅は $3+3\cdot\dfrac23+3\cdot\left(\dfrac23\right)^2+\cdots$`, R`1 辺の長さを足します。初項 3、公比 $\dfrac23$ の無限等比級数です。`],
          [R`$\left|\dfrac23\right|<1$ より収束し、和は $\dfrac3{1-\frac23}=9$`, "公比の絶対値が 1 より小さいことを書いてから、和の式を使います。"],
          [R`面積の初項は $3^2=9$、公比は $\left(\dfrac23\right)^2=\dfrac49$`, R`2 つ目の正方形の面積は $2^2=4$ で、1 つ目の $\dfrac49$ 倍です。長さの公比の $\dfrac23$ は使えません。`],
          [R`$\dfrac9{1-\frac49}=\dfrac{81}5$`, "横幅 9、高さ 3 の長方形の面積 27 より小さく、無理のない値です。"] ],
        a: R`横幅は 9、面積の和は $\dfrac{81}5$` },
      check: { type: "choice", q: "次の無限級数のうち、収束するものはどれか。", to: 4, opts: [
        { t: R`$\displaystyle\sum_{n=1}^\infty\left(-\frac23\right)^{n-1}$`, ok: true, why: R`初項 1、公比 $-\dfrac23$ の無限等比級数です。$\left|-\dfrac23\right|<1$ なので収束し、和は $\dfrac1{1+\frac23}=\dfrac35$ です。` },
        { t: R`$\displaystyle\sum_{n=1}^\infty(-1)^{n-1}$`, why: R`1 と $-1$ が消し合って、和が 0 になるとみています。部分和は 1, 0, 1, 0, … で、振動します。` },
        { t: R`$\displaystyle\sum_{n=1}^\infty\log_{10}\left(1+\frac1n\right)$`, why: R`項が 0 に近づくことだけで判断しています。$\log_{10}\dfrac{n+1}n=\log_{10}(n+1)-\log_{10}n$ なので、部分和は $\log_{10}(n+1)$ で、限りなく大きくなります。` },
        { t: R`$\displaystyle\sum_{n=1}^\infty\frac n{2n+1}$`, why: R`項の極限の $\dfrac12$ を、和とみています。項が 0 に近づかないので、足し続けると限りなく大きくなります。` } ] } },

    { name: "漸化式で決まる数列の行き先",
      body: [
        R`$a_1=4,\ a_{n+1}=\dfrac12a_n+1$ の一般項は $a_n=2\left(\dfrac12\right)^{n-1}+2$ なので、$a_n\to2$ です。行き先は、$\alpha=\dfrac12\alpha+1$ を解いた「変わらない値」の 2 です。このように一般項が出るときは、一般項から極限を求めます。`,
        R`$a_1=1,\ a_{n+1}=\sqrt{a_n+2}$ のように、一般項を簡単に出せない漸化式もあります。順に計算すると 1, 1.732, 1.932, 1.983, … で、2 に近づいていくようです。`,
        R`行き先の候補は、次のように見つけます。もし $a_n\to\alpha$ なら $a_{n+1}\to\alpha$ でもあるので、$\alpha=\sqrt{\alpha+2}$ です。2 乗して解くと $\alpha=2,\ -1$ で、$\alpha\ge0$ なので 2 です。わかったのは「収束するなら行き先は 2」ということだけです。$a_1=4,\ a_{n+1}=2a_n-3$ にも候補の 3 がありますが、項は 4, 5, 7, 11, … と離れていきます。`,
        R`そこで、候補からのずれが小さくなることを、不等式で示します。有理化すると $a_{n+1}-2=\sqrt{a_n+2}-2=\dfrac{a_n-2}{\sqrt{a_n+2}+2}$ です。分母は 2 以上なので、$|a_{n+1}-2|\le\dfrac12|a_n-2|$ となります。`,
        R`1 回進むごとに、ずれは $\dfrac12$ 倍以下になります。$n-1$ 回くり返すと $0\le|a_n-2|\le\left(\dfrac12\right)^{n-1}|a_1-2|$ です。右端が 0 に近づくので、はさみうちの原理より $a_n\to2$ です。`,
        R`大事なのは、ずれが $n$ によらない定数 $r$（$0\le r<1$）倍以下になることです。「ずれが毎回小さくなる」だけでは足りません。$1+\dfrac1n$ は、0 からのずれが毎回小さくなりますが、近づく先は 1 です。` ],
      ex: { q: R`$a_1=3,\ a_{n+1}=3+\dfrac4{a_n}$ で定まる数列の極限を求めよ。`,
        steps: [
          [R`$\alpha=3+\dfrac4\alpha$ より $\alpha^2-3\alpha-4=0,\ \alpha=4,\ -1$`, R`候補を探します。項はすべて正なので、4 を目標にします。ここは見当をつける計算です。`],
          [R`すべての $n$ で $a_n\ge3$`, R`$a_1=3$ で、$a_n>0$ なら $a_{n+1}=3+\dfrac4{a_n}>3$ だからです。`],
          [R`$a_{n+1}-4=\dfrac4{a_n}-1=-\dfrac{a_n-4}{a_n}$`, R`漸化式から 4 を引き、$a_n-4$ が出る形にします。`],
          [R`$|a_{n+1}-4|=\dfrac{|a_n-4|}{a_n}\le\dfrac13|a_n-4|$`, R`$a_n\ge3$ なので、割り算の結果は $\dfrac13$ 倍以下です。`],
          [R`$0\le|a_n-4|\le\left(\dfrac13\right)^{n-1}|a_1-4|=\left(\dfrac13\right)^{n-1}$`, R`$n-1$ 回くり返します。$|a_1-4|=1$ です。`],
          [R`はさみうちの原理より $\displaystyle\lim_{n\to\infty}a_n=4$`, R`$\left(\dfrac13\right)^{n-1}\to0$ です。項は 3, 4.33…, 3.92…, 4.01…, … と進みます。`] ],
        a: "4" },
      check: { type: "choice", q: R`$a_1=1,\ a_{n+1}=3a_n-4$ で定まる数列の極限について、正しいものはどれか。`, to: 5, opts: [
        { t: "負の無限大に発散する", ok: true, why: R`$a_{n+1}-2=3(a_n-2)$、$a_1-2=-1$ なので、$a_n=2-3^{n-1}$ です。項は 1, −1, −7, … と進みます。` },
        { t: "2 に収束する", why: R`$\alpha=3\alpha-4$ の解を、そのまま極限にしています。ずれは毎回 3 倍になるので、2 から離れていきます。` },
        { t: "正の無限大に発散する", why: R`3 倍になることだけを見ています。はじめのずれ $a_1-2=-1$ が負なので、負の側へ離れていきます。` },
        { t: "振動する", why: R`ずれの符号が毎回変わるのは、かける数が負のときです。ここでは 3 をかけるので、ずれはいつも負です。` } ] } },

    { name: "関数の極限",
      body: [
        R`$f(x)=\dfrac{x^2-4}{x-2}$ は、$x=2$ のとき分母が 0 になり、値がありません。でも $x\ne2$ なら $f(x)=x+2$ なので、$x$ を 2 に限りなく近づけると、値は 4 に近づきます。$x$ が **2 と異なる値をとりながら** 2 に近づくときの行き先を $\displaystyle\lim_{x\to2}f(x)=4$ と書きます。`,
        { t: "直線 y＝x＋2 の、x＝2 の点だけが白丸で抜けているグラフ。白丸の高さは 4", draw: zuAna },
        R`$x\to a$ で $\dfrac00$ になる式も不定形です。因数分解して約分するか、根号があれば有理化します。$\dfrac{\sqrt{x+1}-2}{x-3}=\dfrac{x-3}{(x-3)(\sqrt{x+1}+2)}=\dfrac1{\sqrt{x+1}+2}$ なので、$x\to3$ のとき $\dfrac14$ に近づきます。`,
        R`$\dfrac1{x^2}$ は、$x\to0$ のとき限りなく大きくなるので、$\displaystyle\lim_{x\to0}\frac1{x^2}=\infty$ と書きます。分母が 0 に近づくのに、分数が決まった値に収束するなら、**分子も 0 に近づきます**。分子は「分数×分母」なので、（決まった値）×0 に近づくからです。式の中の定数を決めるときに使います。`,
        R`$x\to\infty$ のときは、数列と同じように、分母でいちばん次数の高い項で割ります。指数関数は、$a>1$ なら $a^x\to\infty$、$0<a<1$ なら $a^x\to0$ です。はさみうちの原理も、関数で同じように使えます。`,
        R`$x$ を負の側へ限りなく離していくことは、$x\to-\infty$ と書きます。ここでは根号に気をつけます。$x=-3$ のとき $\sqrt{x^2}=\sqrt9=3$ で、これは $-x$ の値です。$x<0$ なら $\sqrt{x^2}=-x$ です。`,
        R`間違いを減らすには、$x=-t$ と置きます。$x\to-\infty$ のとき $t\to\infty$ で、$t>0$ なので $\sqrt{t^2}=t$ がそのまま使えます。` ],
      ex: { q: R`$\displaystyle\lim_{x\to-\infty}\left(\sqrt{9x^2+6x}+3x\right)$ を求めよ。`,
        steps: [
          [R`$x=-t$ とおくと $\sqrt{9t^2-6t}-3t$ で、$t\to\infty$`, R`$x\to-\infty$ のとき $3x\to-\infty$ なので、もとの式は $\infty-\infty$ の形です。$x$ を $-t$ に変えると、$6x$ は $-6t$ になります。`],
          [R`$=\dfrac{(9t^2-6t)-9t^2}{\sqrt{9t^2-6t}+3t}=\dfrac{-6t}{\sqrt{9t^2-6t}+3t}$`, "有理化します。"],
          [R`$=\dfrac{-6}{\sqrt{9-\frac6t}+3}$`, R`分母と分子を $t$ で割ります。$t>0$ なので、根号の中は $t^2$ で割れます。`],
          [R`$\to\dfrac{-6}{3+3}=-1$`, R`$x=-1000$ を入れると $-1.0001\cdots$ で、合っています。`] ],
        a: R`$-1$` },
      check: { type: "digits", q: R`$\displaystyle\lim_{x\to1}\frac{\sqrt{x+a}-b}{x-1}=\frac16$ が成り立つとき、$a=[ア]$、$b=[イ]$ である。`, ans: { "ア": "8", "イ": "3" }, to: 6,
        traps: [["ア", "9", R`$\sqrt{x+a}\to3$ から $a=9$ としています。$x\to1$ なので、$\sqrt{1+a}=3$ です。`], ["ア", "2", R`$b=3$ を $1+a=3$ に使っています。根号があるので、$\sqrt{1+a}=3$ です。`], ["イ", "6", R`有理化した後の分母を $b$ だけとしています。分母は $\sqrt{x+a}+b$ で、$2b$ に近づきます。`]],
        after: R`分母が 0 に近づくので、分子も 0 に近づき、$b=\sqrt{1+a}$ です。このとき $\dfrac{(x+a)-(1+a)}{(x-1)(\sqrt{x+a}+b)}=\dfrac1{\sqrt{x+a}+b}\to\dfrac1{2b}$ です。$\dfrac1{2b}=\dfrac16$ から $b=3$、$a=8$ となります。` } },

    { name: "右から、左から、つながっている",
      body: [
        R`$\dfrac1x$ で $x$ を 0 に近づけます。$x$ が 0.1, 0.01 と正の側から近づくと 10, 100 と大きくなり、$-0.1,\ -0.01$ と負の側から近づくと $-10,\ -100$ となります。近づく向きで、行き先が違います。`,
        R`$x$ が $a$ より大きい側から近づくことを $x\to a+0$、小さい側から近づくことを $x\to a-0$ と書き、行き先をそれぞれ**右側極限**、**左側極限**といいます。$a=0$ のときは $x\to+0,\ x\to-0$ と書きます。$\displaystyle\lim_{x\to+0}\frac1x=\infty,\ \lim_{x\to-0}\frac1x=-\infty$ です。`,
        R`**2 つが一致するときだけ**、$\displaystyle\lim_{x\to a}f(x)$ があります。$f(x)=\dfrac{x^2-1}{|x-1|}$ は、$x>1$ なら $x+1$、$x<1$ なら $-(x+1)$ です。右側極限は 2、左側極限は $-2$ で、$x\to1$ のときの極限はありません。`,
        { draw: tobi, t: "x が 1 より小さい所では右下がりの半直線が、点 (1, −2) の手前まで続き、x が 1 より大きい所では右上がりの半直線が、点 (1, 2) の先から始まるグラフ。2 つの点は白丸", cap: R`$y=\dfrac{x^2-1}{|x-1|}$ のグラフ` },
        R`$\displaystyle\lim_{x\to a}f(x)=f(a)$ が成り立つとき、$f(x)$ は $x=a$ で**連続**であるといいます。グラフが、その点でつながっているという意味です。確かめるのは、極限があることと、それが $f(a)$ と同じことの 2 つです。`,
        R`整式、分数関数、無理関数、$\sin x$、$\cos x$、指数関数、対数関数などは、値が決まっている所で連続です。だから、$x=a$ で値が決まっていれば、代入した値が極限です。$a\le x\le b$ だけで考えるときは、両端では内側から近づけた極限を使います。`,
        R`$a\le x\le b$ で連続な関数は、その範囲で最大値と最小値をもちます。また、$f(a)\ne f(b)$ なら、$f(a)$ と $f(b)$ の間のどんな値 $k$ に対しても、$f(c)=k$ となる $c$ が $a<c<b$ に少なくとも 1 つあります。つながったグラフは、途中の高さを飛ばせないからです。これを**中間値の定理**といいます。`,
        R`特に、$a\le x\le b$ で連続で、$f(a)$ と $f(b)$ の符号が違えば、$f(x)=0$ は $a<x<b$ に実数解をもちます。連続でなければ使えません。$\dfrac1x$ は $x=-1$ で負、$x=1$ で正ですが、0 になる所はありません。` ],
      ex: { q: R`方程式 $2^x=5-x$ は、$1<x<2$ の範囲にただ 1 つの実数解をもつことを示せ。`,
        steps: [
          [R`$f(x)=2^x+x-5$ とおく。`, R`すべてを片側に集め、$f(x)=0$ の解を考えます。`],
          [R`$f(x)$ は $1\le x\le2$ で連続である。`, "中間値の定理を使う条件です。答案に必ず書きます。"],
          [R`$f(1)=-2<0,\quad f(2)=1>0$`, "両端の値を計算し、符号が違うことを確かめます。"],
          [R`よって $1<x<2$ に、少なくとも 1 つの実数解がある。`, "中間値の定理で言えるのはここまでです。解の個数はわかりません。"],
          [R`$2^x$ も $x$ も増加するので、$f(x)$ は増加する。だから解は 1 つだけである。`, "増え続ける関数が、同じ値 0 を 2 度とることはありません。"] ],
        a: "上のとおり示された。（証明終わり）" },
      check: { type: "digits", q: R`$f(x)=\dfrac{x^2-x-2}{|x-2|}$（$x\ne2$）について、$\displaystyle\lim_{x\to2+0}f(x)=[ア]$、$\displaystyle\lim_{x\to2-0}f(x)=[イウ]$ である。$f(2)$ の値の決め方については、[エ]。`, ans: { "ア": "3", "イウ": "-3", "エ": 3 }, to: 7,
        sets: [{ for: ["エ"], opts: [R`$f(2)=0$ とすれば $x=2$ で連続になる`, R`$f(2)=3$ とすれば $x=2$ で連続になる`, R`$f(2)=-3$ とすれば $x=2$ で連続になる`, R`どう決めても $x=2$ で連続にならない`] }],
        traps: [["エ", 0, "右側極限と左側極限の真ん中の値です。どちらの側から近づいても、0 には近づきません。"], ["エ", 1, "右側だけを見ています。左側から近づくと、別の値に近づきます。"], ["エ", 2, "左側だけを見ています。右側から近づくと、別の値に近づきます。"]],
        after: R`$x^2-x-2=(x-2)(x+1)$ です。$x>2$ なら $f(x)=x+1\to3$、$x<2$ なら $|x-2|=-(x-2)$ なので $f(x)=-(x+1)\to-3$ です。2 つが違うので $x\to2$ の極限がなく、$f(2)$ をどう決めても連続になりません。` } },

    { name: "sin x ÷ x と、数 e", fig: "kyokugenSin", figAt: 2,
      body: [
        R`$x$ をラジアンで測った角とします。$\dfrac{\sin x}x$ は $x=0$ で値がなく、$\dfrac00$ の不定形です。$x=0.5,\ 0.1,\ 0.01$ を入れると 0.9588…, 0.9983…, 0.99998… で、1 に近づいていくようです。約分も有理化もできないので、面積ではさみます。`,
        R`半径 1、中心角 $x$（$0<x<\dfrac\pi2$）の扇形 OAB と、A を通り OA に垂直な直線が OB の延長と交わる点 T を考えます。図の重なり方から、三角形 OAB ＜ 扇形 OAB ＜ 三角形 OAT です。面積は順に $\dfrac12\sin x,\ \dfrac12x,\ \dfrac12\tan x$ です。`,
        R`$\sin x<x<\tan x$ を正の数 $\sin x$ で割ると、$1<\dfrac x{\sin x}<\dfrac1{\cos x}$ です。どれも正なので、逆数をとると大小が入れかわり、$\cos x<\dfrac{\sin x}x<1$ となります。$x\to+0$ のとき $\cos x\to1$ なので、はさみうちで 1 に近づきます。$x<0$ のときは、$-x>0$ で $\dfrac{\sin x}x=\dfrac{\sin(-x)}{-x}$ なので、$x\to-0$ でも 1 に近づきます。よって $\displaystyle\lim_{x\to0}\frac{\sin x}x=1$ です。`,
        R`使うときは、$\sin$ の中と分母をそろえます。$\dfrac{\sin3x}x=3\cdot\dfrac{\sin3x}{3x}\to3$ です。**$\sin$ の中が 0 に近づくとき**の式なので、$x\to\pi$ や $x\to\infty$ では使えません。$x\to\infty$ なら、$-\dfrac1x\le\dfrac{\sin x}x\le\dfrac1x$ から 0 です。`,
        R`もう 1 つ、よく使う極限があります。$\left(1+\dfrac1n\right)^n$ は、$n=1,\ 10,\ 100,\ 1000$ で 2、2.593…、2.704…、2.716… です。かっこの中が 1 に近づいても、かける回数が増えるので、極限が 1 とは言えません。2.71828… という無理数に収束することが知られていて、この数を $e$ と書きます。`,
        R`$\dfrac1n$ のところを、0 に近づく実数 $h$ に置きかえても、同じ $e$ に近づくことが知られています。$\displaystyle\lim_{h\to0}(1+h)^{\frac1h}=e$ で、$h$ は正の側からでも負の側からでもかまいません。$e$ を底とする対数を**自然対数**といい、微分法の単元で使います。` ],
      ex: { q: R`次の極限を求めよ。(1) $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$　(2) $\displaystyle\lim_{n\to\infty}\left(1+\frac2n\right)^n$`,
        steps: [
          [R`(1)　$\dfrac{1-\cos x}{x^2}=\dfrac{(1-\cos x)(1+\cos x)}{x^2(1+\cos x)}=\dfrac{\sin^2x}{x^2(1+\cos x)}$`, R`$1-\cos x$ は、$1+\cos x$ をかけると $1-\cos^2x=\sin^2x$ に直せます。`],
          [R`$=\left(\dfrac{\sin x}x\right)^2\cdot\dfrac1{1+\cos x}\to1^2\cdot\dfrac1{1+1}=\dfrac12$`, R`$\dfrac{\sin x}x$ の形を作り、残りには $x=0$ を代入した値を使います。`],
          [R`(2)　$\dfrac2n=h$ とおくと $n=\dfrac2h$ で、$n\to\infty$ のとき $h\to+0$`, R`かっこの中を $1+h$ の形にします。`],
          [R`$\left(1+\dfrac2n\right)^n=(1+h)^{\frac2h}=\left\{(1+h)^{\frac1h}\right\}^2\to e^2$`, R`指数を $\dfrac1h$ にそろえ、余った 2 を外に出します。`] ],
        a: R`(1) $\dfrac12$　(2) $e^2$` },
      check: { type: "expr", q: R`$\displaystyle\lim_{x\to0}\frac{\sin3x}{\tan5x}$ を求めよ。`, ans: "3/5", to: 8,
        traps: [["1", R`$\sin3x$ と $\tan5x$ を、同じ速さで 0 に近づくとみています。中の $3x$ と $5x$ の比が残ります。`], ["5/3", R`比が逆です。分子から 3、分母から 5 が出ます。`], ["15", R`$\tan5x$ から出る 5 は分母にあります。かけずに割ります。`], ["0", R`分子が 0 に近づくことだけを見ています。分母も 0 に近づく不定形です。`]],
        after: R`$\tan5x=\dfrac{\sin5x}{\cos5x}$ なので、$\dfrac{\sin3x}{3x}\cdot\dfrac{5x}{\sin5x}\cdot\cos5x\cdot\dfrac35$ と直せます。前の 3 つはどれも 1 に近づくので、極限は $\dfrac35$ です。` } }
  ],

  points: [
    [R`$\dfrac\infty\infty,\ \infty-\infty,\ 0\times\infty,\ \dfrac00$ は、式を直してから極限をとる。`, R`分数は分母の最高次で割る、整式は最高次でくくる、根号の差は有理化する、$\dfrac00$ は約分する、が基本です。収束する式どうしなら、直さずに計算できます。`],
    [R`$\{r^n\}$ が収束するのは $-1<r\le1$。極限は $|r|<1$ なら 0、$r=1$ なら 1。`, R`文字の累乗を含む式で使います。$|r|<1,\ r=1,\ r=-1,\ |r|>1$ の 4 つに分けると、落としません。`],
    [R`$a_n\le c_n\le b_n$ で、両端が同じ値 $\alpha$ に収束すれば $c_n\to\alpha$。`, R`$\sin n$、切り捨て、個数、一般項の出ない数列で使います。両端の極限が違うときは使えません。`],
    [R`無限級数は、部分和 $S_n$ を求めてから極限をとる。項が 0 に近づかなければ発散する。`, "項が 0 に近づくことだけからは、収束するとは言えません。"],
    [R`無限等比級数は、$|r|<1$ なら収束し、和は $\dfrac a{1-r}$。$a=0$ なら和は 0。ほかは発散する。`, R`数列 $\{r^n\}$ の条件と違い、$r=1$ が入りません。図形では、長さの公比が $k$ なら、面積の公比は $k^2$ です。`],
    [R`$|a_{n+1}-\alpha|\le r|a_n-\alpha|$（$0\le r<1$）なら、$|a_n-\alpha|\le r^{n-1}|a_1-\alpha|\to0$。`, R`一般項の出ない漸化式で使います。$r$ は、$n$ によらない定数でなければいけません。`],
    [R`$f(x)$ が $a\le x\le b$ で連続で、$f(a)$ と $f(b)$ の符号が違えば、その間に $f(x)=0$ の実数解がある。`, "解があることを示すときに使います。個数まで言うには、増減も調べます。"],
    [R`$\displaystyle\lim_{x\to0}\frac{\sin x}x=1,\quad\lim_{h\to0}(1+h)^{\frac1h}=e$。`, R`角はラジアンです。$\sin$ の中や $h$ が 0 に近づくときだけ使えます。$\dfrac{\sin\square}\square$、$(1+\square)^{\frac1\square}$ と、同じものをそろえます。`]
  ],

  basic: [
    { type: "choice", q: R`$\displaystyle\lim_{n\to\infty}\frac{4n^2-n^3}{n^2+1}$ について、正しいものはどれか。`, to: 1, opts: [
      { t: R`$-\infty$`, ok: true, why: R`分母と分子を $n^2$ で割ると $\dfrac{4-n}{1+\frac1{n^2}}$ です。分母は 1 に近づき、分子は負の無限大に発散します。` },
      { t: "4", why: R`$n^2$ の係数だけを比べています。分子でいちばん次数が高いのは $-n^3$ です。` },
      { t: "0", why: R`分子を $\infty-\infty=0$ と計算しています。$4n^2-n^3=n^3\left(\dfrac4n-1\right)$ とくくると、負の無限大に発散するとわかります。` },
      { t: R`$-1$`, why: R`分子と分母の、いちばん次数の高い項の係数を比べています。それができるのは、次数が同じときです。ここでは 3 次と 2 次です。` } ] },
    { type: "expr", q: R`$\displaystyle\lim_{n\to\infty}n\left(\sqrt{n^2+3}-n\right)$ を求めよ。`, ans: "3/2", to: 1,
      traps: [["0", R`かっこの中が 0 に近づくことだけを見ています。前の $n$ と合わせると $\infty\times0$ で、まだ決まりません。`], ["3", R`有理化した後の分母を $n$ で割ると、$\sqrt{1+\dfrac3{n^2}}+1$ です。1 だけにはなりません。`]],
      after: R`有理化すると $\dfrac{3n}{\sqrt{n^2+3}+n}=\dfrac3{\sqrt{1+\frac3{n^2}}+1}$ で、$\dfrac32$ に近づきます。` },
    { type: "expr", q: R`$\displaystyle\lim_{n\to\infty}\frac{2\cdot5^n+3^n}{5^{n+1}-4^n}$ を求めよ。`, ans: "2/5", to: 2,
      traps: [["2", R`$5^{n+1}=5\cdot5^n$ です。$5^n$ で割ると、分母に 5 が残ります。`], ["1", R`$\dfrac\infty\infty$ を 1 としています。形だけでは決まりません。`]],
      after: R`分母と分子を $5^n$ で割ると $\dfrac{2+\left(\frac35\right)^n}{5-\left(\frac45\right)^n}$ です。$\left(\dfrac35\right)^n$ と $\left(\dfrac45\right)^n$ は 0 に近づくので、$\dfrac25$ です。` },
    { type: "digits", q: R`$r$ を実数とする。$\displaystyle\lim_{n\to\infty}\frac{r^{2n+1}+1}{r^{2n}+1}$ は、$|r|<1$ のとき [ア]、$r=-1$ のとき [イ]、$|r|>1$ のとき [ウ] である。`, ans: { "ア": 3, "イ": 1, "ウ": 4 }, to: 2,
      sets: [{ for: ["ア", "イ", "ウ"], rep: true, opts: [R`$-1$`, "0", R`$\dfrac12$`, "1", R`$r$`, R`$r^2$`] }],
      traps: [["ア", 1, R`$r^{2n+1}$ と $r^{2n}$ が 0 に近づいた後に、分母と分子に 1 が残ります。`], ["イ", 3, R`$r=1$ のときの値です。$(-1)^{2n+1}=-1$ なので、分子は 0 です。`], ["イ", 2, R`$(-1)^{2n+1}$ を 0 としています。指数は奇数なので、$-1$ です。`], ["イ", 0, R`$|r|>1$ のときの式に $r=-1$ を入れています。$r=-1$ は、もとの式に入れて別に計算します。`], ["ウ", 3, R`$\dfrac\infty\infty$ を 1 としています。分母と分子を $r^{2n}$ で割ると、分子に $r$ が残ります。`], ["ウ", 5, R`$r^{2n+1}=r\cdot r^{2n}$ です。$r^{2n}$ で割ると、残るのは $r$ が 1 つです。`]],
      after: R`$|r|<1$ なら $\dfrac{0+1}{0+1}=1$、$r=-1$ なら $\dfrac{-1+1}{1+1}=0$、$|r|>1$ なら $\dfrac{r+\frac1{r^{2n}}}{1+\frac1{r^{2n}}}\to r$ です。$r=1$ なら $\dfrac22=1$ です。` },
    { type: "choice", q: R`すべての自然数 $n$ で $n<a_n<n+1$ が成り立つ。この条件だけから言えることとして、正しいものはどれか。`, to: 3, opts: [
      { t: R`$\dfrac{a_n}n$ は 1 に収束するが、$a_n-n$ は収束するとは限らない`, ok: true, why: R`$1<\dfrac{a_n}n<1+\dfrac1n$ は、両端が 1 に近づきます。$0<a_n-n<1$ は、両端が 0 と 1 で違うので、0.3 と 0.7 をくり返すこともできます。` },
      { t: R`$\dfrac{a_n}n$ は 1 に、$a_n-n$ は 0 に収束する`, why: R`$\dfrac{a_n}n\to1$ だから、$a_n$ と $n$ の差も 0 に近づくと考えています。$a_n=n+\dfrac12$ なら、比は 1 に近づきますが、差はいつも $\dfrac12$ です。` },
      { t: R`$\dfrac{a_n}n$ は 1 に、$a_n-n$ は $\dfrac12$ に収束する`, why: "0 と 1 の真ん中をとっています。両端の極限が違うとき、はさみうちの原理は使えません。" },
      { t: R`$\dfrac{a_n}n$ も $a_n-n$ も、収束するとは限らない`, why: R`$n<a_n<n+1$ を $n$ で割ると、両端がどちらも 1 に近づきます。比のほうは決まります。` } ] },
    { type: "expr", q: R`無限級数 $\displaystyle\sum_{n=1}^\infty\frac1{4n^2-1}$ の和を求めよ。`, ans: "1/2", to: 4,
      traps: [["1", R`$\dfrac1{2n-1}-\dfrac1{2n+1}=\dfrac2{4n^2-1}$ なので、$\dfrac12$ をかけます。`], ["0", R`項の極限です。求めるのは、部分和の極限です。`], ["1/3", R`初項だけの値です。`]],
      after: R`$\dfrac1{(2n-1)(2n+1)}=\dfrac12\left(\dfrac1{2n-1}-\dfrac1{2n+1}\right)$ なので、部分和は $\dfrac12\left(1-\dfrac1{2n+1}\right)$ です。$n\to\infty$ とすると $\dfrac12$ です。` },
    { type: "expr", q: R`無限級数 $\displaystyle\sum_{n=1}^\infty\frac{2^n+(-1)^n}{3^n}$ の和を求めよ。`, ans: "7/4", to: 4,
      traps: [["9/4", R`$\displaystyle\sum_{n=1}^\infty\left(-\frac13\right)^n$ の初項は $-\dfrac13$ です。符号を落としています。`], ["15/4", R`2 つとも、初項を 1 としています。$n=1$ から始まるので、初項は $\dfrac23$ と $-\dfrac13$ です。`], ["5/2", R`$(-1)^n$ を 1 とみています。公比は $-\dfrac13$ です。`]],
      after: R`2 つの無限等比級数に分けます。公比は $\dfrac23$ と $-\dfrac13$ で、どちらも絶対値が 1 より小さいので収束します。和は $\dfrac{\frac23}{1-\frac23}+\dfrac{-\frac13}{1+\frac13}=2-\dfrac14=\dfrac74$ です。分けて足せるのは、2 つとも収束するときです。` },
    { type: "choice", q: R`無限等比級数 $x+x(1-x)+x(1-x)^2+\cdots$ が収束するような実数 $x$ の値の範囲はどれか。`, to: 4, opts: [
      { t: R`$0\le x<2$`, ok: true, why: R`$x=0$ なら、すべての項が 0 で、和は 0 です。$x\ne0$ なら $|1-x|<1$、つまり $0<x<2$ です。2 つを合わせます。` },
      { t: R`$0<x<2$`, why: R`$|1-x|<1$ だけを解いています。初項が 0 になる $x=0$ のときも、和は 0 に収束します。` },
      { t: R`$0\le x\le2$`, why: R`$x=2$ のとき、級数は $2-2+2-2+\cdots$ です。部分和は 2, 0, 2, 0, … と振動します。` },
      { t: R`$x<2$`, why: R`公比 $1-x>-1$ だけを考えています。$x<0$ なら公比が 1 より大きくなり、発散します。` } ] },
    { type: "expr", q: R`1 辺の長さが 2 の正方形 $S_1$ に内接する円を $C_1$、$C_1$ に内接する正方形を $S_2$、$S_2$ に内接する円を $C_2$ とする。これを限りなくくり返すとき、円 $C_1,\ C_2,\ C_3,\ \cdots$ の面積の総和を求めよ。`, ans: "2*pi", to: 4,
      traps: [["pi*(2+sqrt(2))", R`公比を $\dfrac1{\sqrt2}$ としています。これは長さの比です。面積の公比は、その 2 乗の $\dfrac12$ です。`], ["8", R`正方形の面積の総和です。求めるのは円の面積です。`], ["4*pi/3", R`$S_2$ の 1 辺を、$S_1$ の半分の 1 としています。$S_2$ の対角線が $C_1$ の直径の 2 なので、1 辺は $\sqrt2$ です。`]],
      after: R`$C_1$ の半径は 1 で、面積は $\pi$ です。$S_2$ の対角線の長さは 2 なので、1 辺は $\sqrt2$ です。1 辺は毎回 $\dfrac1{\sqrt2}$ 倍、面積は $\dfrac12$ 倍になるので、総和は $\dfrac\pi{1-\frac12}=2\pi$ です。` },
    { type: "order", q: R`$a_1=1,\ a_{n+1}=\sqrt{2a_n+3}$ で定まる数列が 3 に収束することの証明になるように並べよ。漸化式の変形から始める。`, to: 5,
      items: [
        R`$a_{n+1}-3=\sqrt{2a_n+3}-3=\dfrac{2(a_n-3)}{\sqrt{2a_n+3}+3}$ と変形する。`,
        R`分母は 3 以上だから、$|a_{n+1}-3|\le\dfrac23|a_n-3|$ である。`,
        R`くり返し用いて、$0\le|a_n-3|\le\left(\dfrac23\right)^{n-1}|a_1-3|$ を得る。`,
        R`$\left(\dfrac23\right)^{n-1}\to0$ だから、はさみうちの原理より $|a_n-3|\to0$ である。`,
        R`したがって、$\displaystyle\lim_{n\to\infty}a_n=3$ である。` ],
      why: R`ずれの式を作る、ずれを一定の割合で押さえる、くり返す、はさむ、の順です。目標の 3 は、$\alpha=\sqrt{2\alpha+3}$ を解いて見つけます。` },
    { type: "expr", q: R`$\displaystyle\lim_{x\to-\infty}\frac{3x+1}{\sqrt{4x^2+x}}$ を求めよ。`, ans: "-3/2", to: 6,
      traps: [["3/2", R`$\sqrt{x^2}=x$ としています。$x<0$ なので $\sqrt{x^2}=-x$ です。分子は負、分母は正なので、極限が正になることはありません。`], ["-3/4", R`根号の中の 4 を、そのまま外に出しています。$\sqrt4=2$ です。`]],
      after: R`$x=-t$ とおくと $\dfrac{-3t+1}{\sqrt{4t^2-t}}=\dfrac{-3+\frac1t}{\sqrt{4-\frac1t}}$ で、$t\to\infty$ のとき $-\dfrac32$ に近づきます。` },
    { type: "choice", q: R`$1\le x\le2$ で考えた次の関数のうち、両端の値と中間値の定理から、$f(x)=0$ が $1<x<2$ に実数解をもつと言えるものはどれか。`, to: 7, opts: [
      { t: R`$f(x)=x^3-x-3$`, ok: true, why: R`整式なので連続です。$f(1)=-3,\ f(2)=3$ と符号が違うので、間に解があります。` },
      { t: R`$f(x)=\dfrac1{2x-3}$`, why: R`$f(1)=-1,\ f(2)=1$ ですが、$x=\dfrac32$ で値がなく、連続ではありません。実際、この関数は 0 になりません。` },
      { t: R`$f(x)=2^x-x$`, why: R`$f(1)=1,\ f(2)=2$ で、両端の符号が同じです。中間値の定理から、0 になるとは言えません。` },
      { t: R`$f(x)=\log_2x+1$`, why: R`$f(1)=1,\ f(2)=2$ で、どちらも正です。$\log_21=0$ だけを見て符号が変わるとしていませんか。1 を足した値で調べます。` } ] },
    { type: "choice", q: "次の極限のうち、値が 1 になるものはどれか。", to: 8, opts: [
      { t: R`$\displaystyle\lim_{x\to\infty}x\sin\frac1x$`, ok: true, why: R`$\dfrac1x=t$ とおくと $\dfrac{\sin t}t$ で、$t\to+0$ です。$\sin$ の中が 0 に近づくので、1 になります。` },
      { t: R`$\displaystyle\lim_{x\to\infty}\frac{\sin x}x$`, why: R`式の形だけを見ています。$x$ が 0 に近づかないので、公式は使えません。$-1\le\sin x\le1$ ではさむと 0 です。` },
      { t: R`$\displaystyle\lim_{x\to\pi}\frac{\sin x}x$`, why: R`$x\to\pi$ では不定形になりません。そのまま入れて $\dfrac0\pi=0$ です。` },
      { t: R`$\displaystyle\lim_{x\to\pi}\frac{\sin x}{x-\pi}$`, why: R`$x-\pi=t$ とおくと $\sin x=\sin(t+\pi)=-\sin t$ です。符号が変わるので、極限は $-1$ です。` } ] },
    { type: "expr", q: R`$\displaystyle\lim_{n\to\infty}\left(\frac n{n+1}\right)^n$ を求めよ。自然対数の底は e と書け。`, ans: "1/e", to: 8,
      traps: [["1", R`かっこの中が 1 に近づくことだけを見ています。かける回数 $n$ も限りなく増えるので、1 になるとは言えません。`], ["e", R`$\dfrac{n+1}n=1+\dfrac1n$ の $n$ 乗が $e$ に近づきます。この式は、その逆数です。`], ["-e", R`逆数にすることと、符号を変えることを取り違えています。正の数の $n$ 乗は正です。`]],
      after: R`$\left(\dfrac n{n+1}\right)^n=\dfrac1{\left(1+\frac1n\right)^n}$ で、分母が $e$ に近づくので $\dfrac1e$ です。$n=100$ で約 0.370、$\dfrac1e$ は約 0.368 です。` }
  ],

  kyote: [
    { id: "rasen", title: "回しながら縮める直角三角形", min: 15,
      lead: [
        "数学 III は共通テストの範囲にないので、ここでは誘導つきの標準問題で練習する。",
        R`$0<\theta<\dfrac\pi2$ とする。点 O を端とする半直線 $\ell_0$ があり、これを O を中心に反時計回りに $\theta,\ 2\theta,\ 3\theta,\ \cdots$ だけ回した半直線を $\ell_1,\ \ell_2,\ \ell_3,\ \cdots$ とする。`,
        R`$\ell_0$ の上に $\mathrm{OP}_0=1$ となる点 $\mathrm P_0$ をとる。$\mathrm P_0$ から $\ell_1$ に垂線 $\mathrm P_0\mathrm P_1$ を下ろし、$\mathrm P_1$ から $\ell_2$ に垂線 $\mathrm P_1\mathrm P_2$ を下ろす。これを限りなくくり返して、点 $\mathrm P_1,\ \mathrm P_2,\ \mathrm P_3,\ \cdots$ を定める。`,
        { draw: rasen, t: "O を中心に角 θ ずつ回した半直線の上に、P0 から P5 までの点が並ぶ図。となり合う点を結ぶ折れ線は、内側へ入りながら O のまわりを回る。三角形 O P0 P1 は塗ってあり、P1 から P5 までの各点に直角の印がある", cap: R`図　$\theta=\dfrac\pi6$ のときの $\mathrm P_0$ から $\mathrm P_5$ まで` },
        R`折れ線の長さの和 $\mathrm P_0\mathrm P_1+\mathrm P_1\mathrm P_2+\mathrm P_2\mathrm P_3+\cdots$ を $L(\theta)$、三角形 $\mathrm{OP}_0\mathrm P_1,\ \mathrm{OP}_1\mathrm P_2,\ \mathrm{OP}_2\mathrm P_3,\ \cdots$ の面積の和を $S(\theta)$ とする。三角形が重なっても、面積はそれぞれ数えて足す。` ],
      qs: [
        { type: "digits", q: R`(1)　$\theta=\dfrac\pi6$ のとき、$\mathrm{OP}_1=\dfrac{\sqrt{[ア]}}{[イ]}$ である。また、三角形 $\mathrm{OP}_1\mathrm P_2$ の面積は、三角形 $\mathrm{OP}_0\mathrm P_1$ の面積の $\dfrac{[ウ]}{[エ]}$ 倍である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "3", "イ": "2", "ウ": "3", "エ": "4" }, to: 4,
          after: R`三角形 $\mathrm{OP}_0\mathrm P_1$ は $\mathrm P_1$ が直角で、$\mathrm{OP}_1=\cos\dfrac\pi6=\dfrac{\sqrt3}2$ です。次の三角形はこれと相似で、斜辺が $\mathrm{OP}_0=1$ から $\mathrm{OP}_1=\dfrac{\sqrt3}2$ に変わります。長さの比が $\dfrac{\sqrt3}2$ なので、面積の比は 2 乗の $\dfrac34$ です。` },
        { type: "digits", q: R`(1) の続き　$L\left(\dfrac\pi6\right)=[ア]+\sqrt{[イ]}$、$S\left(\dfrac\pi6\right)=\dfrac{\sqrt{[ウ]}}{[エ]}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "2", "イ": "3", "ウ": "3", "エ": "2" }, to: 4,
          after: R`長さは、初項 $\mathrm P_0\mathrm P_1=\sin\dfrac\pi6=\dfrac12$、公比 $\dfrac{\sqrt3}2$ の無限等比級数なので、$\dfrac{\frac12}{1-\frac{\sqrt3}2}=\dfrac1{2-\sqrt3}=2+\sqrt3$ です。面積は、初項 $\dfrac12\cdot\dfrac{\sqrt3}2\cdot\dfrac12=\dfrac{\sqrt3}8$、公比 $\dfrac34$ なので、$\dfrac{\sqrt3}8\div\dfrac14=\dfrac{\sqrt3}2$ です。どちらも、公比の絶対値が 1 より小さいので収束します。` },
        { type: "digits", q: R`(2)　$0<\theta<\dfrac\pi2$ のとき、$L(\theta)={}$[ア]、$S(\theta)={}$[イ] である。`, ans: { "ア": 2, "イ": 5 }, to: 4,
          sets: [{ for: ["ア", "イ"], opts: [R`$\dfrac{\sin\theta}{1+\cos\theta}$`, R`$\dfrac1{\sin\theta}$`, R`$\dfrac{\sin\theta}{1-\cos\theta}$`, R`$\dfrac{\cos\theta}{1-\sin\theta}$`, R`$\dfrac{\sin\theta\cos\theta}{2(1-\cos\theta)}$`, R`$\dfrac{\cos\theta}{2\sin\theta}$`, R`$\dfrac1{2\sin\theta\cos\theta}$`] }],
          traps: [["ア", 1, R`公比を $\cos^2\theta$ としています。これは面積の公比です。長さの公比は $\cos\theta$ です。`], ["ア", 0, R`和の式 $\dfrac a{1-r}$ の分母の符号が逆です。`], ["ア", 3, R`$\sin$ と $\cos$ が入れかわっています。O の角が $\theta$ で、$\mathrm P_0\mathrm P_1$ はその向かいの辺なので $\sin\theta$ です。`], ["イ", 4, R`面積の公比を $\cos\theta$ としています。長さが $\cos\theta$ 倍になると、面積は $\cos^2\theta$ 倍です。`]],
          after: R`$\mathrm{OP}_n=\cos^n\theta$ です。長さは初項 $\sin\theta$、公比 $\cos\theta$ で、$0<\cos\theta<1$ なので $L(\theta)=\dfrac{\sin\theta}{1-\cos\theta}$ です。面積は初項 $\dfrac12\sin\theta\cos\theta$、公比 $\cos^2\theta$ なので、$S(\theta)=\dfrac{\sin\theta\cos\theta}{2(1-\cos^2\theta)}=\dfrac{\cos\theta}{2\sin\theta}$ です。$\theta=\dfrac\pi6$ を入れると、(1) の値と合います。` },
        { type: "digits", q: R`(3)　$\displaystyle\lim_{\theta\to+0}\theta L(\theta)=[ア]$、$\displaystyle\lim_{\theta\to+0}\theta S(\theta)=\frac{[イ]}{[ウ]}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "2", "イ": "1", "ウ": "2" }, to: 8,
          traps: [["ア", "1", R`$\dfrac{1-\cos\theta}{\theta^2}$ の極限を 1 としています。$1+\cos\theta$ をかけて直すと、$\dfrac12$ です。`], ["ア", "0", R`$\theta\to0$ だけを見ています。$L(\theta)$ が限りなく大きくなるので、$0\times\infty$ の不定形です。`]],
          after: R`$\theta L(\theta)=\dfrac{\theta\sin\theta(1+\cos\theta)}{(1-\cos\theta)(1+\cos\theta)}=\dfrac\theta{\sin\theta}(1+\cos\theta)\to2$ です。$\theta S(\theta)=\dfrac\theta{\sin\theta}\cdot\dfrac{\cos\theta}2\to\dfrac12$ です。角を小さくすると縮み方もゆるやかになり、何周も回るので、和が大きくなります。` },
        { type: "digits", q: R`(4)　$n$ を 5 以上の整数とし、$\theta=\dfrac{2\pi}n$ とする。このとき、$\mathrm P_n$ はちょうど 1 周して $\ell_0$ の上に戻る。$0\le t\le1$ のとき $(1-t)^n\ge1-nt$ が成り立つことを使ってよい。$\displaystyle\lim_{n\to\infty}n\left(1-\cos\frac{2\pi}n\right)=[ア]$ だから、$\displaystyle\lim_{n\to\infty}\mathrm{OP}_n=[イ]$ である。`, ans: { "ア": "0", "イ": "1" }, to: 3,
          traps: [["イ", "0", R`公比 $\cos\dfrac{2\pi}n$ が 1 より小さいので、$n$ 乗は 0 に近づくと考えています。公比も $n$ とともに 1 に近づくので、$r^n\to0$ は使えません。`]],
          after: R`$n\left(1-\cos\dfrac{2\pi}n\right)=2\pi\cdot\dfrac{1-\cos\theta}{\theta^2}\cdot\theta\to2\pi\cdot\dfrac12\cdot0=0$ です。$t=1-\cos\dfrac{2\pi}n$ とすると、$1-nt\le\mathrm{OP}_n=\cos^n\dfrac{2\pi}n<1$ となり、両端が 1 に近づくので $\mathrm{OP}_n\to1$ です。$\cos\dfrac{2\pi}n\to1$ だけを理由にして $1^n=1$ とするのは、正しい説明になりません。$\left(1+\dfrac1n\right)^n$ のように、1 に近づく数の $n$ 乗が 1 に近づかないことがあるからです。` },
        { type: "digits", q: R`(4) の続き　1 周分の折れ線の長さ $\mathrm P_0\mathrm P_1+\mathrm P_1\mathrm P_2+\cdots+\mathrm P_{n-1}\mathrm P_n$ を、[ア] 以上 [イ] 以下とはさむ。両端が同じ値に近づくように [ア] と [イ] を選ぶと、$n\to\infty$ のとき、この長さは $[ウ]\pi$ に近づくことがわかる。`, ans: { "ア": 3, "イ": 1, "ウ": "2" }, to: 3,
          sets: [{ for: ["ア", "イ"], opts: [R`$\sin\dfrac{2\pi}n$`, R`$n\sin\dfrac{2\pi}n$`, R`$n\cos\dfrac{2\pi}n$`, R`$n\sin\dfrac{2\pi}n\cos^n\dfrac{2\pi}n$`, R`$\sin\dfrac{2\pi}n\cos^n\dfrac{2\pi}n$`, R`$n\cos^n\dfrac{2\pi}n$`] }],
          traps: [["ア", 4, R`辺 1 本より短い値なので、長さの和はこれ以上です。しかし 0 に近づくので、右端と同じ値になりません。辺は $n$ 本あります。`], ["ア", 0, R`いちばん長い辺 1 本の長さなので、長さの和はこれ以上です。しかし 0 に近づくので、右端と同じ値になりません。`], ["ア", 5, R`$\cos^n$ は O からの距離 $\mathrm{OP}_n$ です。辺の長さには、さらに $\sin$ がかかります。`], ["イ", 0, R`いちばん長い辺 1 本の長さです。辺は $n$ 本あります。`], ["イ", 2, R`$\cos$ を使うのは O からの距離です。1 本目の辺は $\sin\dfrac{2\pi}n$ です。`], ["ウ", "1", R`$n\sin\dfrac{2\pi}n=2\pi\cdot\dfrac{\sin\theta}\theta$ です。2 を落としています。`]],
          after: R`$k$ 本目の辺は $\cos^{k-1}\theta\sin\theta$ で、$\cos^n\theta\sin\theta$ 以上 $\sin\theta$ 以下です。$n$ 本足すと、$n\sin\dfrac{2\pi}n\cos^n\dfrac{2\pi}n$ 以上 $n\sin\dfrac{2\pi}n$ 以下です。$n\sin\dfrac{2\pi}n\to2\pi$、$\cos^n\dfrac{2\pi}n\to1$ なので、はさみうちの原理より $2\pi$ に近づきます。$n$ を大きくすると、1 周分の折れ線は半径 1 の円に近づいていきます。` }
      ] },

    { id: "gyakusuu", title: "逆数にすると見えてくる速さ", min: 15,
      lead: [
        "数学 III は共通テストの範囲にないので、ここでは誘導つきの標準問題で練習する。",
        R`数列 $\{a_n\}$ を $a_1=1,\ a_{n+1}=\dfrac{a_n}{(1+a_n)^2}\ (n=1,2,3,\cdots)$ で定める。すべての $n$ で $a_n>0$ である。`,
        R`この数列の一般項は、簡単な式で書けない。そこで $b_n=\dfrac1{a_n}$ とおき、$a_n$ がどこに近づくか、どのくらいの速さで近づくかを調べる。` ],
      qs: [
        { type: "digits", q: R`(1)　$a_2=\dfrac1{[ア]}$、$a_3=\dfrac{[イ]}{[ウエ]}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "4", "イ": "4", "ウエ": "25" }, to: 5,
          after: R`$a_2=\dfrac1{(1+1)^2}=\dfrac14$、$a_3=\dfrac14\div\left(\dfrac54\right)^2=\dfrac14\cdot\dfrac{16}{25}=\dfrac4{25}$ です。` },
        { type: "digits", q: R`(2)　すべての自然数 $n$ で $b_{n+1}=b_n+[ア]+{}$[イ] が成り立つ。`, ans: { "ア": "2", "イ": 0 }, to: 5,
          sets: [{ for: ["イ"], opts: [R`$a_n$`, R`$2a_n$`, R`$a_n^2$`, R`$b_n$`, R`$\dfrac1{1+a_n}$`] }],
          traps: [["イ", 2, R`$(1+a_n)^2=1+2a_n+a_n^2$ を $a_n$ で割るので、$a_n^2$ は $a_n$ になります。`], ["イ", 1, R`$2a_n$ を $a_n$ で割ると 2 です。これは [ア] のほうに入ります。`], ["イ", 3, R`$\dfrac1{a_n}$ は、はじめの $b_n$ として出ています。残りは $\dfrac{a_n^2}{a_n}$ です。`], ["ア", "1", R`$(1+a_n)^2$ の真ん中の項は $2a_n$ です。`]],
          after: R`$b_{n+1}=\dfrac{(1+a_n)^2}{a_n}=\dfrac1{a_n}+2+a_n=b_n+2+a_n$ です。$b_1=1,\ b_2=4$ で確かめると、$1+2+1=4$ と合います。` },
        { type: "digits", q: R`(3)　解答群の式のうち、すべての自然数 $n$ で「$b_n$ は [ア] 以上」が成り立ち、しかも $n\ge2$ で値がいちばん大きいものを [ア] に入れよ。これより、$\displaystyle\lim_{n\to\infty}a_n=[イ]$ である。`, ans: { "ア": 1, "イ": "0" }, to: 3,
          sets: [{ for: ["ア"], opts: [R`$n$`, R`$2n-1$`, R`$2n$`, R`$2n+1$`, R`$n^2$`, "1"] }],
          traps: [["ア", 0, R`成り立ちますが、もっと大きい式で押さえられます。1 回進むごとに、$b_n$ は 2 より大きく増えます。`], ["ア", 2, R`$n=1$ のとき $b_1=1$ なので、2 以上になりません。増えるのは $n-1$ 回です。`], ["ア", 3, R`$n=1$ のとき 3 で、$b_1=1$ より大きくなります。`], ["ア", 4, R`$n=1,2$ では成り立ちますが、$b_3=\dfrac{25}4$ は 9 より小さい値です。`], ["ア", 5, R`成り立ちますが、これでは $a_n\le1$ しかわからず、極限が決まりません。`]],
          after: R`$a_n>0$ なので $b_{n+1}>b_n+2$ です。$b_1=1$ から $n-1$ 回進むと $b_n\ge1+2(n-1)=2n-1$（等号は $n=1$ のとき）です。よって $0<a_n\le\dfrac1{2n-1}$ となり、はさみうちの原理より $a_n\to0$ です。` },
        { type: "digits", q: R`(4)　すべての自然数 $k$ で $\dfrac1{\sqrt k}\le[ア]\left(\sqrt k-\sqrt{k-1}\right)$ が成り立つような、最も小さい自然数を [ア] に入れよ。これを $k=1$ から $n$ まで足すと、$\displaystyle\lim_{n\to\infty}\frac1n\sum_{k=1}^n\frac1{\sqrt k}=[イ]$ であることがわかる。`, ans: { "ア": "2", "イ": "0" }, to: 4,
          traps: [["ア", "1", R`$k=2$ で確かめると、左辺は 0.70…、$\sqrt2-1$ は 0.41… で、成り立ちません。`], ["イ", "2", R`$n$ の代わりに $\sqrt n$ で割っています。和は $2\sqrt n$ 以下なので、$n$ で割ると $\dfrac2{\sqrt n}$ 以下です。`]],
          after: R`有理化すると $\sqrt k-\sqrt{k-1}=\dfrac1{\sqrt k+\sqrt{k-1}}\ge\dfrac1{2\sqrt k}$ なので、2 で成り立ちます。1 では、$k=2$ のとき成り立ちません。足すと途中が消えて $\displaystyle\sum_{k=1}^n\frac1{\sqrt k}\le2\sqrt n$ です。$0<\dfrac1n\displaystyle\sum_{k=1}^n\frac1{\sqrt k}\le\frac2{\sqrt n}$ から、はさみうちで 0 です。` },
        { type: "digits", q: R`(5)　(3) から、すべての自然数 $k$ で $a_k\le\dfrac1{\sqrt k}$ も成り立つ。(2) の式をくり返し使って $b_n$ を $a_1,\ a_2,\ \cdots,\ a_{n-1}$ で表し、(4) を使うと、$\displaystyle\lim_{n\to\infty}\frac{b_n}n=[ア]$、$\displaystyle\lim_{n\to\infty}na_n=\frac{[イ]}{[ウ]}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "2", "イ": "1", "ウ": "2" }, to: 5,
          traps: [["ア", "1", R`$b_1=1$ の値です。1 回進むごとに、$b_n$ は 2 と少しずつ増えます。`], ["ア", "3", R`毎回足される $a_n$ を、いつも 1 とみています。$a_n$ は 0 に近づくので、$n$ で割った平均も 0 に近づきます。`]],
          after: R`(2) をくり返すと $n\ge2$ で $b_n=1+2(n-1)+\displaystyle\sum_{k=1}^{n-1}a_k$ です。$0<\dfrac1n\displaystyle\sum_{k=1}^{n-1}a_k\le\frac1n\sum_{k=1}^n\frac1{\sqrt k}\to0$ なので、$\dfrac{b_n}n\to2$ です。$na_n=\dfrac n{b_n}$ はその逆数で、$\dfrac12$ に近づきます。$n$ が大きいとき、$a_n$ はおよそ $\dfrac1{2n}$ です。` }
      ] }
  ],

  niji: {
    note: "ここまでの問では、何ではさむかが示されていました。二次では、はさむ不等式を自分で作り、答案に書きます。京大の 2014〜2026 年度の数学（理系）では、数列の極限のほかに、無限級数の和や、確率の極限も出ています。答案では、不等式が成り立つ理由と、両端が同じ値に近づくことを書きます。下の小問で、不等式の立て方を練習します。微分法や積分法もいっしょに使う極限の題は、その 2 つの単元を学んでから解きます。「円の内部のうつり先」は、単元「複素数平面」を学んでから解いてください。",
    ids: ["l11", "l131", "l12", "l201", "c12", "l13"],
    bridge: [
      { type: "expr", q: R`$a_1=\dfrac12$ で、すべての自然数 $n$ について $0\le a_{n+1}\le\dfrac12a_n+\left(\dfrac12\right)^{n+1}$ をみたす数列 $\{a_n\}$ を考える。この条件をみたすどの数列でも $a_n\le M_n$ となるような最小の $M_n$ を、$n$ の式で表せ。`, ans: "n/2^n", vars: ["n"], to: 5,
        traps: [["1/2^n", R`$\left(\dfrac12\right)^{n+1}$ を足すのを落とし、毎回 $\dfrac12$ 倍になるとしています。$n=2$ では $\dfrac14+\dfrac14=\dfrac12$ まで許されます。`], ["(n+1)/2^n", R`$n=1$ を入れると 1 になり、$a_1=\dfrac12$ と合いません。1 ずつ増えるのは $n-1$ 回です。`], ["n", R`$2^na_n$ を押さえた式です。最後に $2^n$ で割って戻します。`]],
        after: R`両辺に $2^{n+1}$ をかけると $2^{n+1}a_{n+1}\le2^na_n+1$ です。$2a_1=1$ から $n-1$ 回くり返して $2^na_n\le n$、つまり $a_n\le\dfrac n{2^n}$ です。いつも等号が成り立つ数列があるので、これが最小です。$0\le a_n\le\dfrac n{2^n}$ で、例題で見たとおり $\dfrac n{2^n}\to0$ なので、$a_n\to0$ と言えます。余分な項がついた不等式も、漸化式と同じ変形で解けます。` },
      { type: "expr", q: R`$0<\theta<\dfrac\pi3$ とする。$\mathrm{AB}=1,\ \angle\mathrm A=\theta,\ \angle\mathrm B=2\theta$ である三角形 ABC の面積を $S(\theta)$ とするとき、$\displaystyle\lim_{\theta\to+0}\frac{S(\theta)}\theta$ を求めよ。`, ans: "1/3", to: 8,
        traps: [["2/3", R`辺 AC の長さの極限です。面積は $\dfrac12\mathrm{AB}\cdot\mathrm{AC}\sin\theta$ なので、$\dfrac12$ をかけます。`], ["1", R`$\sin3\theta$ と $\sin\theta$ を、同じ速さで 0 に近づくとみています。$\dfrac{\sin\theta}{\sin3\theta}\to\dfrac13$ です。`], ["0", R`面積が 0 に近づくことだけを見ています。$\theta$ で割るので、$\dfrac00$ の不定形です。`]],
        after: R`$\angle\mathrm C=\pi-3\theta$ なので、正弦定理より $\mathrm{AC}=\dfrac{\sin2\theta}{\sin3\theta}$ です。$S(\theta)=\dfrac12\cdot\dfrac{\sin2\theta}{\sin3\theta}\cdot\sin\theta$ から、$\dfrac{S(\theta)}\theta=\dfrac12\cdot\dfrac{\sin2\theta}{\sin3\theta}\cdot\dfrac{\sin\theta}\theta\to\dfrac12\cdot\dfrac23\cdot1=\dfrac13$ です。三角形がつぶれても、C が近づく先は決まっています。$\mathrm{AC}\to\dfrac23$ なので、AB を $2:1$ に分ける点です。まず 1 つの角で長さを表すのが、図形の極限の第一歩です。` },
      { type: "expr", q: R`$n$ を 3 以上の整数とする。1 から $n$ までの整数が 1 つずつ書かれた $n$ 枚のカードから、同時に 2 枚を引く。書かれた 2 つの数の積が 3 の倍数である確率を $p_n$ とするとき、$\displaystyle\lim_{n\to\infty}p_n$ を求めよ。`, ans: "5/9", to: 3,
        traps: [["1/9", R`2 枚とも 3 の倍数である確率の極限です。積が 3 の倍数になるのは、少なくとも 1 枚が 3 の倍数のときです。`], ["4/9", R`どちらも 3 の倍数でない確率の極限です。1 から引きます。`], ["2/3", R`$\dfrac13+\dfrac13$ と足しています。2 枚とも 3 の倍数の場合を、2 回数えています。`]],
        after: R`3 の倍数の枚数を $m$ とすると、$\dfrac n3-1<m\le\dfrac n3$ なので、はさみうちで $\dfrac mn\to\dfrac13$ です。3 の倍数でないカードは $n-m$ 枚だから、$p_n=1-\dfrac{(n-m)(n-m-1)}{n(n-1)}$ です。分母と分子を $n^2$ で割ると、$p_n=1-\dfrac{\left(1-\frac mn\right)\left(1-\frac mn-\frac1n\right)}{1-\frac1n}\to1-\left(\dfrac23\right)^2=\dfrac59$ となります。$n$ を 3 で割った余りで分けなくても、個数を不等式ではさめば、極限が出ます。` },
      { type: "expr", q: R`$n$ を自然数とする。$1\le x\le2n$ かつ $1\le y\le\dfrac{x^2}n$ をみたす整数の組 $(x,\ y)$ の個数を $N_n$ とするとき、$\displaystyle\lim_{n\to\infty}\frac{N_n}{n^2}$ を求めよ。`, ans: "8/3", to: 3,
        traps: [["1/3", R`$x$ を $n$ まで足しています。$x$ は $2n$ まで動きます。`], ["8", R`$y$ の上限を、いつも $x=2n$ のときの $4n$ としています。上限は $x$ ごとに変わります。`], ["4/3", R`$\displaystyle\sum_{k=1}^{2n}k^2=\frac{2n(2n+1)(4n+1)}6$ です。かけ合わせる 3 つの式のどこかで、2 を落としています。`]],
        after: R`$x=k$ のとき、$y$ の個数は $\left[\dfrac{k^2}n\right]$ で、$\dfrac{k^2}n-1<\left[\dfrac{k^2}n\right]\le\dfrac{k^2}n$ です。$T_n=\displaystyle\frac1n\sum_{k=1}^{2n}k^2=\frac{(2n+1)(4n+1)}3$ とおくと、$k=1$ から $2n$ まで足して $T_n-2n<N_n\le T_n$ です。$n^2$ で割ると、両端がどちらも $\dfrac83$ に近づきます。誤差は 1 列に 1 未満で、$2n$ 列分を合わせても $2n$ 未満です。$n^2$ で割るので、誤差の合計も 0 に近づきます。` },
      { type: "choice", q: R`$a_1=\dfrac12,\ a_{n+1}=a_n(2-a_n)$ で定まる数列が 1 に収束することを示したい。答案として正しいものはどれか。`, to: 5, opts: [
        { t: R`$1-a_{n+1}=(1-a_n)^2$ をくり返し用いると $1-a_n=\left(\dfrac12\right)^{2^{n-1}}$ となり、右辺は 0 に収束するから、$a_n\to1$ である`, ok: true, why: R`1 からのずれを式で表し、それが 0 に近づくことを示しています。ずれは毎回 2 乗になるので、とても速く小さくなります。` },
        { t: R`$0<a_n<1$ で、$a_{n+1}-a_n=a_n(1-a_n)>0$ だから、$\{a_n\}$ は増加し、しかも 1 を超えない。よって、近づく先は 1 であり、$a_n\to1$ である`, why: R`増加して 1 を超えないことだけでは、近づく先が 1 とは決まりません。$\dfrac12-\dfrac1{2n}$ も増加して 1 を超えませんが、極限は $\dfrac12$ です。` },
        { t: R`$\alpha=\alpha(2-\alpha)$ を解くと $\alpha=0,\ 1$ で、$a_n\ge\dfrac12$ だから 0 には近づかない。よって $a_n\to1$ である`, why: R`収束することを、はじめから認めています。わかったのは「収束するなら 1」ということだけです。` },
        { t: R`$a_2=\dfrac34,\ a_3=\dfrac{15}{16},\ a_4=\dfrac{255}{256}$ と計算でき、1 との差がどんどん小さくなっているから、$a_n\to1$ である`, why: "はじめの数項の様子からは、予想しかできません。その先でも差が 0 に近づくことを、式で示します。" } ] }
    ]
  },

  miss: [
    [R`$\infty-\infty=0$、$\dfrac\infty\infty=1$ と計算する`, R`$\infty$ は数ではないので、計算できません。最高次でくくる、割る、有理化するなどで、決まる形に直します。`, 1],
    [R`$r^n$ の極限を、$|r|<1$ と $|r|>1$ の 2 つだけに分ける`, R`$r=1$ なら 1、$r=-1$ なら振動です。この 2 つは、もとの式に値を入れて別に確かめます。`, 2],
    ["両端の極限が違うのに、はさみうちの原理を使う", R`はさむ式を作ったら、両端の極限をそれぞれ計算し、同じ値になることを書きます。違えば、もっと狭くはさみます。`, 3],
    ["項が 0 に近づくから、無限級数は収束するとする", R`逆は言えません。$\displaystyle\sum_{n=1}^\infty\frac1{\sqrt{n+1}+\sqrt n}$ は、項が 0 に近づいても発散します。部分和を求めて判断します。`, 4],
    [R`図形の無限級数で、面積の公比に長さの比を使う`, R`1 辺が $k$ 倍なら、面積は $k^2$ 倍です。2 つ目の図形の面積を実際に計算して、公比を確かめます。`, 4],
    [R`漸化式で $\alpha$ の方程式を解き、それをそのまま極限と答える`, R`それは「収束するなら」の候補です。ずれ $|a_n-\alpha|$ が 0 に近づくことを示して、初めて極限と言えます。`, 5],
    [R`$x\to-\infty$ のとき、$\sqrt{x^2}$ を $x$ とする`, R`$x<0$ なので $\sqrt{x^2}=-x$ です。$x=-t$ と置き、$t\to\infty$ に直すと間違えにくくなります。`, 6],
    [R`$\displaystyle\lim_{x\to\infty}\frac{\sin x}x$ や $\displaystyle\lim_{x\to\pi}\frac{\sin x}x$ を 1 とする`, R`1 になるのは、$\sin$ の中と分母が同じで、それが 0 に近づくときだけです。$x$ がどこに近づくかを先に見ます。`, 8]
  ]
});
}
