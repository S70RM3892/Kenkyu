/* 数学 III の極限と積分法（l71, i71） */
{
  const { make, seg, path, poly, dot, txt, cam, orbit } = FIGS.kit;
  const num = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d || 0).replace("-", "−");
  /* 図の下の 1 行。| で区切った所だけで折り返す */
  const nb = s => s.split("|").map(t => t.replace(/ /g, "\u00a0").replace(/([ぁ-ん一-龥])(?=[ぁ-ん一-龥])/g, "$1\u2060")).join("\u200b");

  /* l71: 上は y=e^(x^n) と、0 から a_n までの面積 c。下は点 (n, a_n) の列 */
  FIGS.l71 = host => {
    const N = 40, D = .0005, memo = {};
    const solve = (n, c) => { let s = 0, x = 0, f = 1; for (;;) { const g = Math.exp((x + D) ** n), m = Math.exp((x + D / 2) ** n), ds = (f + 4 * m + g) * D / 6; if (s + ds >= c) return x + D * (c - s) / ds; s += ds; x += D; f = g; } };
    const all = k => memo[k] || (memo[k] = Array.from({ length: N }, (_, i) => solve(i + 1, k / 10)));
    const T = 262, X1 = 1.72, Y1 = 6.6;
    return make(host, { id: "l71", label: "上は y＝e の x^n 乗のグラフと、x＝0 から a_n までの面積。下は、n を横軸、a_n を縦軸にとった点の列", h: 452, state: { n: 3, k: 5 },
      controls: [{ id: "n", label: "n", min: 1, max: N, step: 1 }, { id: "k", label: "面積 c", min: 2, max: 30, step: 1, fmt: k => num(k / 10) }],
      draw(x, w, h, st, c) {
        const W = Math.min(w, 520), L = (w - W) / 2 + 30, R = (w + W) / 2 - 12, a = all(st.k), an = a[st.n - 1], f = X => Math.exp(X ** st.n);
        const P = (X, Y) => [L + (R - L) * X / X1, T - 24 - (T - 40) * Y / Y1], pts = (p, q, m) => Array.from({ length: m + 1 }, (_, i) => { const X = p + (q - p) * i / m; return P(X, Math.min(f(X), Y1 + 3)); });
        x.save(); x.beginPath(); x.rect(0, 0, w, T - 23); x.clip();
        poly(x, [P(0, 0), ...pts(0, an, 300), P(an, 0)], c.fill);
        seg(x, P(1, 0), P(1, Y1), c.sub, 1.1, [4, 4]); seg(x, P(0, 1), P(X1, 1), c.line, 1);
        path(x, pts(0, X1, 500), c.noki, 2.6); x.restore();
        seg(x, P(0, 0), P(X1, 0), c.ink, 1.3); seg(x, P(0, 0), P(0, Y1), c.ink, 1.3); seg(x, P(an, 0), P(an, Math.min(f(an), Y1)), c.red, 2.2); dot(x, P(an, 0), 5, c.red, c.paper);
        txt(x, "O", [L - 11, T - 13], c.sub, { a: "center", s: 12.5 }); txt(x, "1", [P(1, 0)[0], T - 11], c.sub, { a: "center", s: 13 }); txt(x, "1", [L - 11, P(0, 1)[1]], c.sub, { a: "center", s: 13 }); txt(x, "x", [R, T - 11], c.sub, { a: "center", s: 13 }); txt(x, "y", [L - 11, 18], c.sub, { a: "center", s: 13 });
        if (Math.abs(an - 1) > .13) txt(x, "aₙ", [P(an, 0)[0], T - 11], c.red, { a: "center", b: 1, s: 14 });
        txt(x, "面積 c", [P(Math.min(an, 1) / 2, 0)[0], P(0, .5)[1]], c.ink, { a: "center", s: 13, halo: c.paper });
        /* 下の点の列。動かした n までを出し、先の値は見せない */
        const Q = (n, v) => [L + (R - L) * n / (N + 1), h - 24 - (h - T - 50) * v / 1.5];
        seg(x, Q(0, 0), Q(N + 1, 0), c.ink, 1.3); seg(x, Q(0, 0), Q(0, 1.5), c.ink, 1.3); seg(x, Q(0, 1), Q(N + 1, 1), c.sub, 1.1, [4, 4]);
        a.slice(0, st.n).forEach((v, i) => dot(x, Q(i + 1, v), i + 1 === st.n ? 5.5 : 2.6, i + 1 === st.n ? c.red : c.noki, i + 1 === st.n ? c.paper : null));
        txt(x, "1", [L - 11, Q(0, 1)[1]], c.sub, { a: "center", s: 13 }); txt(x, "aₙ の値", [L + 6, Q(0, 1.5)[1] - 4], c.sub, { s: 12.5, halo: c.paper }); for (const n of [10, 20, 30, 40]) txt(x, String(n), [Q(n, 0)[0], h - 11], c.sub, { a: "center", s: 12 }); txt(x, "n", [L + 8, h - 11], c.sub, { a: "center", s: 12.5 });
      },
      read(st) { const v = all(st.k)[st.n - 1]; return nb(`n = ${st.n}、|c = ${num(st.k / 10)} のとき|　aₙ は約 ${num(v, 3)}`); } });
  };
  FIG_TASKS.l71 = ["c = 0.5 のまま n を 1 から 40 まで動かす。面積を表す部分の形は、どんな図形に近づくか", "c = 3 にして、同じことをする。n が大きいとき、面積の残りは、どこで増えているか"];

  /* i71: 立方体を平面 z=t で切った切り口。左は真上から見た図、右は立方体の中の位置 */
  FIGS.i71 = host => {
    const cut = t => [[0, 0], [1, t], ...(t > 0 ? Array.from({ length: 41 }, (_, i) => { const X = t ** (i / 40); return [X, t / X]; }) : []), [t, 1]];
    const E = [[[0, 0], [1, 0]], [[1, 0], [1, 1]], [[1, 1], [0, 1]], [[0, 1], [0, 0]]];
    const side = w => Math.min(w - 112, 220), cube = w => Math.min(w * .42, 148);
    return make(host, { id: "i71", label: "立方体を高さ z の平面で切った切り口。条件からはずれる部分を塗ってある。もう 1 つの図は、立方体の中での切り口の位置", h: w => w > 480 ? 300 : Math.round(86 + side(w) + 1.86 * cube(w)), state: { t: 50, show: "0", yaw: .55, pitch: .42 },
      drag: orbit,
      controls: [{ type: "choice", id: "show", label: "塗る部分", options: [["0", "なし"], ["a", "xy > z"], ["b", "yz > x"], ["c", "zx > y"], ["all", "3 つとも"]] }, { id: "t", label: "切る高さ z", min: 0, max: 100, step: 5, fmt: t => num(t / 100) }],
      draw(x, w, h, st, c) {
        const two = w > 480, t = st.t / 100, s = two ? 216 : side(w), ox = two ? w * .27 - s / 2 - 8 : w / 2 - s / 2 - 10, oy = 42 + s, F = (X, Y) => [ox + s * X, oy - s * Y], on = k => st.show === k || st.show === "all";
        if (on("a")) poly(x, [...cut(t).slice(2, -1).map(p => F(...p)), F(1, 1)], c.redfill, c.red, 1.6);
        if (on("b")) poly(x, [F(0, 0), F(t, 1), F(0, 1)], c.fill, c.noki, 1.6);
        if (on("c")) { x.globalAlpha = .3; poly(x, [F(0, 0), F(1, t), F(1, 0)], c.sub); x.globalAlpha = 1; }
        E.forEach(([a, b]) => seg(x, F(...a), F(...b), c.ink, 1.4));
        const lab = (k, q, p, a, col) => txt(x, q, p, on(k) ? col : c.sub, { a, s: 12.5, b: on(k) });
        path(x, cut(t).slice(2, -1).map(p => F(...p)), c.red, 2.2); seg(x, F(0, 0), F(t, 1), c.noki, 2.2); seg(x, F(0, 0), F(1, t), c.sub, 2.2);
        lab("b", "yz > x", [ox - 2, oy - s - 13], "left", c.noki); lab("a", "xy > z", [ox + s + 2, oy - s - 13], "right", c.red); lab("c", "zx > y", [ox + s + 7, oy - 12], "left", c.ink);
        txt(x, "x", F(1, 0).map((v, i) => v + (i ? 13 : -2)), c.sub, { a: "center" }); txt(x, "y", [ox - 11, oy - s + 6], c.sub, { a: "center" }); txt(x, "O", [ox - 9, oy + 11], c.sub, { a: "center" }); txt(x, "真上から見た切り口", [ox + s / 2, oy + 14], c.sub, { a: "center", s: 12 });
        /* 立方体の中の位置 */
        const k = two ? Math.min(w * .22, 150) : cube(w), C = cam(st.yaw, st.pitch, two ? w * .76 : w / 2, two ? 150 : oy + 26 + .93 * k, k), G = (X, Y, Z) => C([X - .5, Y - .5, Z - .5]);
        for (const Z of [0, 1]) E.forEach(([a, b]) => seg(x, G(...a, Z), G(...b, Z), c.line, 1.3)); E.forEach(([a]) => seg(x, G(...a, 0), G(...a, 1), c.line, 1.3));
        const zs = []; for (let i = 0; i <= 20; i++) zs.push(i / 20);
        for (const z of zs) { const q = cut(z).map(p => G(...p, z)); if (Math.abs(z - t) < .001) { E.forEach(([a, b]) => seg(x, G(...a, z), G(...b, z), c.sub, 1.1, [4, 4])); poly(x, q, c.fill, c.ink, 2.4); } else if (!(Math.round(z * 20) % 2)) poly(x, q, null, c.sub, .8); }
        for (const [p, n] of [[[1.1, 0, 0], "x"], [[0, 1.1, 0], "y"], [[0, 0, 1.1], "z"], [[-.06, -.06, -.04], "O"]]) txt(x, n, G(...p), c.sub, { a: "center", halo: c.paper });
      },
      read(st) { const t = st.t / 100, A = t ? -t * Math.log(t) : 0; return nb(`高さ z = ${num(t)} の切り口のうち、|3 つの条件をみたす部分の|面積は約 ${num(A, 3)}`); } });
  };
  FIG_TASKS.i71 = ["「3 つとも」を選んで、切る高さ z を 0 から 1 まで動かす。塗られた 3 つの部分は、どこかで重なるか", "「xy > z」だけを塗り、z を 0 から 1 まで動かす。塗られた部分の点の z 座標は、x 座標や y 座標と比べて大きいか、小さいか"];

  PROBLEMS.push(
{ id: "l71", field: "極限", title: "面積を一定にする右端の行き先", scope: "理系", min: 30, lv: 3, fig: "l71",
  st: R`$c$ を正の実数とし、正の実数からなる数列 $\{a_n\}$ を $\displaystyle\int_0^{a_n}e^{x^n}\,dx=c\ (n=1,2,3,\dots)$ で定める。極限 $\displaystyle\lim_{n\to\infty}a_n$ を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$e^{x^n}$ を積分できる式で上と下からおさえ、$a_n$ についての不等式を作る`, ok: 1, why: R`$e^{x^n}$ の原始関数は、知っている関数では書けません。$1$ や $x^n$ を使った式でおさえれば積分でき、$c$ と $a_n$ の不等式になります。` },
    { t: R`$n\to\infty$ のとき $x^n\to0$ だから、$e^{x^n}$ を 1 に置きかえて $a_n\to c$ とする`, c: "lim", why: R`$x^n\to0$ となるのは $0\le x<1$ のときだけです。$a_n$ が 1 より大きければ、積分する範囲に $x>1$ の部分が入ります。` },
    { t: R`$a_1,\ a_2$ を計算し、値の変わり方から極限を予想して答えとする`, c: "ground", why: R`$a_1=\log(1+c)$ は求められますが、$a_2$ はもう式で書けません。予想は手がかりになりますが、極限の証明にはなりません。` },
    { t: R`$\displaystyle\lim_{n\to\infty}a_n=\alpha$ とおき、等式の両辺で $n\to\infty$ として、$\alpha$ の方程式を作る`, c: "eq", why: R`極限があることを、まだ示していません。また、右端の $a_n$ と中の $x^n$ がいっしょに動くので、左辺の極限も簡単には決まりません。` } ] },
  key: { q: R`$c>1$ とする。$n$ が大きいとき、$a_n$ を上からいちばん強くおさえる式は、次のどれから出るか。`, opts: [
    { t: R`$x\ge0$ で $e^{x^n}\ge x^n$ だから、$a_n^{\,n+1}\le(n+1)c$`, ok: 1, why: R`左辺は $n+1$ 乗、右辺は $n$ の 1 次式です。$a_n$ が 1 より一定以上大きいままだと、左辺が右辺を追いこしてしまいます。` },
    { t: R`$x\ge0$ で $e^{x^n}\ge1$ だから、$a_n\le c$`, c: "nec", why: R`正しい不等式ですが、右辺は $n$ を大きくしても $c$ のままです。$x>1$ で $e^{x^n}$ が急に大きくなることを使っていません。` },
    { t: R`$0\le x\le1$ で $e^{x^n}\le1+(e-1)x^n$ だから、$a_n\le c-\dfrac{e-1}{n+1}$`, c: "alg", why: R`不等号の向きが逆です。被積分関数を大きいほうに変えると $c\le a_n+\dfrac{e-1}{n+1}$ となり、$a_n$ は下からおさえられます。これは $a_n\le1$ のときの式です。` },
    { t: R`$x^n\to0$ だから、$n$ が大きいとき $a_n=c$`, c: "lim", why: R`$x\ge1$ では $x^n\to0$ になりません。$c>1$ なら、$x\ge1$ の部分を調べる必要があります。` } ] },
  calc: [
    { q: R`極限 $\displaystyle\lim_{n\to\infty}\int_0^1e^{x^n}\,dx$ の値は？`, ans: "1", hint: R`$0\le u\le1$ で $1\le e^u\le1+(e-1)u$ が成り立ちます。`,
      traps: [["e", R`$x=1$ での値 $e$ を、全体の値とみています。$e^{x^n}$ が 1 より目立って大きいのは、$x=1$ のすぐ近くだけです。`, "lim"], ["0", R`$x^n\to0$ なのは指数です。$e^{x^n}$ は 0 ではなく、$e^0=1$ に近づきます。`, "alg"]], after: R`$1\le\displaystyle\int_0^1e^{x^n}dx\le1+\dfrac{e-1}{n+1}$ なので、はさみうちの原理より 1 です。` },
    { q: R`$n=3,\ c=4$ とする。$x\ge0$ で成り立つ $e^{x^3}\ge x^3$ の両辺を、$0$ から $a_3$ まで積分すると、$a_3\le M$ の形の不等式が出る。この $M$ の値は？`, ans: "2", hint: R`$\displaystyle\int_0^{a_3}x^3\,dx\le4$ を $a_3$ について解きます。`,
      traps: [["sqrt(2)", R`$a_3^{\,4}\le4$ を解いています。$\displaystyle\int_0^{a_3}x^3dx$ は $\dfrac{a_3^{\,4}}4$ です。`, "alg"], ["4", R`$e^{x^3}\ge1$ から出る上限です。ここで使うのは $e^{x^3}\ge x^3$ です。`, "nec"]], after: R`$\dfrac{a_3^{\,4}}4\le4$ より $a_3^{\,4}\le16$、よって $a_3\le2$ です。` },
    { q: R`$c=\dfrac13$ のときの $\displaystyle\lim_{n\to\infty}a_n$ を $\alpha$、$c=3$ のときの $\displaystyle\lim_{n\to\infty}a_n$ を $\beta$ とする。$\alpha+\beta$ の値は？`, ans: "4/3", hint: R`$c$ が 1 より小さいか大きいかで、積分する範囲が 1 をこえるかどうかが変わります。`,
      traps: [["10/3", R`$\beta=3$ としています。$a_n$ が 3 に近いと、$1\le x\le a_n$ の部分の積分が、$n$ とともに限りなく大きくなります。`, "lim"], ["2", R`$\alpha=1$ としています。$a_n\le c$ なので、$c=\dfrac13$ のとき $a_n$ は $\dfrac13$ をこえません。`, "case"]], after: R`$c=\dfrac13$ では $\alpha=\dfrac13$、$c=3$ では $\beta=1$ です。和は $\dfrac43$ です。` } ],
  hole: { lines: [
    { t: R`$x\ge0$ で $e^{x^n}\ge1$ だから、$c=\displaystyle\int_0^{a_n}e^{x^n}dx\ge a_n$ である。よって、すべての $n$ で $0<a_n\le c$ である。`, why: R`$x\ge0$ なら $x^n\ge0$ です。$c$ の値によらず成り立ちます。` },
    { t: R`$0<c<1$ のとき、$0\le x\le a_n$ では $x\le c$ だから $e^{x^n}\le e^{c^n}$ である。よって $c\le a_ne^{c^n}$、すなわち $ce^{-c^n}\le a_n\le c$ である。`, why: R`1 行目の $a_n\le c$ を使っています。$e^{x^n}$ は $x\ge0$ で増加します。` },
    { t: R`$0<c<1$ のとき $c^n\to0$ だから、$ce^{-c^n}\to c$ である。はさみうちの原理より、$\displaystyle\lim_{n\to\infty}a_n=c$ である。`, why: R`$c$ は $n$ によらない 1 より小さい数なので、$c^n\to0$ です。` },
    { t: R`$c\ge1$ のとき、$a_n>1$ と仮定する。$x>1$ では $x^n\to\infty$ だから、$\displaystyle\int_1^{a_n}e^{x^n}dx$ は $n\to\infty$ のとき限りなく大きくなり、値が $c$ であることに反する。よって $a_n\le1$ である。`, bad: 1 },
    { t: R`$0\le x\le1$ では $e^{x^n}\le1+(e-1)x^n$ である。$a_n\le1$ だから、$c\le a_n+(e-1)\displaystyle\int_0^1x^n\,dx=a_n+\dfrac{e-1}{n+1}$ である。`, why: R`曲線 $y=e^u$ は下に凸なので、$0\le u\le1$ では、2 点 $(0,\ 1),\ (1,\ e)$ を結ぶ線分より上に出ません。上の行の $a_n\le1$ を認めれば、正しい式です。` },
    { t: R`$c\ge1$ だから、$1-\dfrac{e-1}{n+1}\le a_n\le1$ である。はさみうちの原理より、$\displaystyle\lim_{n\to\infty}a_n=1$ である。`, why: "上の 2 行を認めれば、はさみうちの原理が使えます。" } ],
    c: "lim", fix: R`$a_n$ は $n$ といっしょに動くので、1 より大きいまま 1 に近づくことができます。そのとき、$\displaystyle\int_1^{a_n}e^{x^n}dx$ が限りなく大きくなるとは言えません。実際、$c=3$ なら $\displaystyle\int_0^1e^{x^n}dx\le e<3$ なので、すべての $n$ で $a_n>1$ です。正しくは、$a_n=1+h$ とおいて、$h$ が 0 に近づくことを不等式で示します。または、$n$ によらない正の数 $\delta$ をとります。$a_n\ge1+\delta$ となる $n$ では $c\ge\dfrac{\delta}2e^{(1+\delta/2)^n}$ ですが、右辺は限りなく大きくなるので、十分大きい $n$ では $a_n<1+\delta$ です。` },
  model: [
    R`$n$ を固定する。$F(a)=\displaystyle\int_0^ae^{x^n}dx\ (a\ge0)$ とおくと、$F'(a)=e^{a^n}>0$ だから $F(a)$ は連続で増加する。$F(0)=0$ であり、$e^{x^n}\ge1$ より $F(a)\ge a$ だから、$a\to\infty$ のとき $F(a)\to\infty$ である。よって、$F(a_n)=c$ をみたす正の実数 $a_n$ はただ 1 つ定まる。また、$c=F(a_n)\ge a_n$ …① である。`,
    R`**下からの評価** $0\le u\le1$ において $e^u\le1+(e-1)u$ …② が成り立つ。実際、$g(u)=1+(e-1)u-e^u$ とおくと、$g''(u)=-e^u<0$ だから $y=g(u)$ のグラフは上に凸で、$g(0)=g(1)=0$ より、$0\le u\le1$ で $g(u)\ge0$ である。`,
    R`$a_n<1$ であるとき、$0\le x\le a_n$ で $0\le x^n\le1$ だから、②より $c\le\displaystyle\int_0^{a_n}\{1+(e-1)x^n\}dx=a_n+\dfrac{(e-1)a_n^{\,n+1}}{n+1}\le a_n+\dfrac{e-1}{n+1}$ である。よって $a_n\ge c-\dfrac{e-1}{n+1}$ …③ である。`,
    R`**(i) $0<c<1$ のとき** ①より、すべての $n$ で $a_n\le c<1$ である。よって③が使えて、$c-\dfrac{e-1}{n+1}\le a_n\le c$ である。$n\to\infty$ のとき左辺は $c$ に収束するから、はさみうちの原理より $\displaystyle\lim_{n\to\infty}a_n=c$ である。`,
    R`**(ii) $c\ge1$ のとき** $a_n<1$ となる $n$ では、③より $a_n\ge1-\dfrac{e-1}{n+1}$ である。$a_n\ge1$ となる $n$ でも、この不等式は成り立つ。よって、すべての $n$ で $a_n\ge1-\dfrac{e-1}{n+1}$ …④ である。`,
    R`次に、$a_n>1$ となる $n$ について、$a_n=1+h\ (h>0)$ とおく。$x\ge0$ で $e^{x^n}\ge x^n$ だから、$c\ge\displaystyle\int_0^{a_n}x^n\,dx=\dfrac{(1+h)^{n+1}}{n+1}$ である。二項定理より $(1+h)^{n+1}\ge{}_{n+1}\mathrm C_2h^2=\dfrac{n(n+1)}2h^2$ だから、$c\ge\dfrac n2h^2$、すなわち $h\le\sqrt{\dfrac{2c}n}$ である。`,
    R`したがって、$a_n\le1+\sqrt{\dfrac{2c}n}$ …⑤ である。$a_n\le1$ となる $n$ でも、⑤は成り立つ。`,
    R`④、⑤より、すべての $n$ で $1-\dfrac{e-1}{n+1}\le a_n\le1+\sqrt{\dfrac{2c}n}$ である。$n\to\infty$ のとき両端は 1 に収束するから、はさみうちの原理より $\displaystyle\lim_{n\to\infty}a_n=1$ である。`,
    R`以上より、$0<c<1$ のとき $\displaystyle\lim_{n\to\infty}a_n=c$、$c\ge1$ のとき $\displaystyle\lim_{n\to\infty}a_n=1$ である。` ],
  note: R`$n$ が大きいとき、$y=e^{x^n}$ のグラフは、$0\le x<1$ では高さ 1 の水平な線に近く、$x=1$ をこえると壁のように立ち上がります。面積 $c$ が 1 より小さければ、横の長さ $c$ の長方形に近い形で足ります。1 以上なら、残りの面積は、壁の所の細い部分がまかないます。だから、$c$ をどれだけ大きくしても、右端は 1 に近づきます。極限を求めるときは、値を直接求めようとせず、右端が大きすぎる場合と小さすぎる場合に何が起こるかを調べると、不等式の作り方が見えます。` },

{ id: "i71", field: "積分法", title: "2 数の積が残りの数をこえない立体", scope: "理系", min: 25, lv: 2, fig: "i71",
  st: R`座標空間において、6 つの不等式 $0\le x\le1,\ 0\le y\le1,\ 0\le z\le1,\ xy\le z,\ yz\le x,\ zx\le y$ をすべてみたす点 $(x,\ y,\ z)$ の全体がつくる立体の体積を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`条件からはずれる部分 $xy>z,\ yz>x,\ zx>y$ の体積と重なり方を調べ、立方体から引く`, ok: 1, why: R`はずれる部分は、条件が 1 つずつなので形が簡単です。重なり方がわかれば、引き算で体積が求められます。` },
    { t: R`3 つの不等式を辺々かけて $(xyz)^2\le xyz$ とし、この式をみたす部分の体積を求める`, c: "nec", why: R`$0\le xyz\le1$ なので、$(xyz)^2\le xyz$ は立方体のすべての点で成り立ちます。かけ合わせた式から、もとの 3 つの不等式には戻れません。` },
    { t: R`平面 $z=t$ で切り、直線 2 本と曲線 $xy=t$ で囲まれた切り口の面積を求めて積分する`, c: "fix", why: R`間違いではありませんが、遠回りです。$t\log t$ をふくむ面積が出て、$t=0$ の近くの扱いも要ります。先に、簡単に求まる部分がないかを探します。` },
    { t: R`$xy\le z$ をみたす部分の体積の割合を求め、対称だからそれを 3 乗する`, c: "ground", why: R`3 つの条件は、たがいに関係があります。割合をかけてよい理由がありません。` } ] },
  key: { q: R`立方体の点のうち、$xy>z$ をみたす部分を $A$、$yz>x$ をみたす部分を $B$、$zx>y$ をみたす部分を $C$ とする。重なり方について正しいものは？`, opts: [
    { t: R`どの 2 つにも、共通の点はない`, ok: 1, why: R`$x,\ y$ は 0 以上 1 以下なので、$A$ では $z<xy\le x$、$z<xy\le y$ です。つまり $A$ では $z$ だけが最小です。同じように、$B$ では $x$ だけ、$C$ では $y$ だけが最小です。` },
    { t: R`3 つに共通の点はないが、$A$ と $B$ のように、2 つに共通の点はある`, c: "case", why: R`$A$ と $B$ に共通の点があれば、$z<xy\le x$ と $x<yz\le z$ が同時に成り立ちます。これは起こりません。` },
    { t: R`$x,\ y,\ z$ を入れかえても条件は同じ形だから、$A,\ B,\ C$ は同じ部分である`, c: "trans", why: R`入れかえで $A$ が $B$ や $C$ に移るので、体積は等しくなります。しかし、立方体の中での場所は違います。` },
    { t: R`3 つとも、点 $(1,\ 1,\ 1)$ の近くで重なる`, c: "ground", why: R`3 つの部分の境界は、どれも点 $(1,\ 1,\ 1)$ を通ります。境界の点が共通でも、部分どうしが重なるとは限りません。たとえば点 $(0.9,\ 0.9,\ 0.8)$ は $A$ だけに入ります。` } ] },
  calc: [
    { q: R`点 $\left(\dfrac12,\ k,\ \dfrac13\right)$ がこの立体に含まれるような $k$ の範囲は $m\le k\le M$ となる。$m$ と $M$ の値は？（コンマで区切る）`, ans: ["1/6", "2/3"], hint: R`3 つの不等式と $0\le k\le1$ に、$x=\dfrac12,\ y=k,\ z=\dfrac13$ を入れます。`,
      traps: [[["1/6", "1"], R`$xy\le z$、つまり $\dfrac k2\le\dfrac13$ が抜けています。たとえば $k=1$ では $xy=\dfrac12$ となり、$z=\dfrac13$ をこえます。`, "trans"], [["1/6", "3/2"], R`$yz\le x$ から出る $k\le\dfrac32$ だけを、上の条件にしています。$k\le1$ と $\dfrac k2\le\dfrac13$ もみたす必要があります。`, "dom"]], after: R`$\dfrac k2\le\dfrac13,\ \dfrac k3\le\dfrac12,\ \dfrac16\le k,\ 0\le k\le1$ をすべてみたすのは $\dfrac16\le k\le\dfrac23$ です。` },
    { q: R`立方体 $0\le x\le1,\ 0\le y\le1,\ 0\le z\le1$ のうち、$xy>z$ をみたす部分の体積は？`, ans: "1/4", hint: R`平面 $x=t$ で切ると、切り口は $0\le y\le1,\ 0\le z<ty$ です。`,
      traps: [["1/2", R`平面 $x=1$ で切った切り口の面積です。切り口の面積は $x=t$ によって変わり、$\dfrac t2$ です。`, "slice"], ["1/6", R`切り口の三角形の 2 辺を、どちらも $t$ としています。$y$ は 0 から 1 まで動くので、2 辺の長さは 1 と $t$ です。`, "dom"]], after: R`切り口は、直角をはさむ 2 辺が 1 と $t$ の直角三角形です。体積は $\displaystyle\int_0^1\dfrac t2\,dt=\dfrac14$ です。` },
    { q: R`立方体のうち、3 つの不等式 $xy>z,\ yz>x,\ zx>y$ の少なくとも 1 つをみたす部分の体積は？`, ans: "3/4", hint: R`3 つの部分の体積は等しくなります。重なりがあるかどうかも調べます。`,
      traps: [["37/64", R`$1-\left(\dfrac34\right)^3$ の値です。3 つの条件が無関係に成り立つとみていますが、実際には、2 つが同時に成り立つことはありません。`, "ground"], ["1/4", R`$xy>z$ をみたす部分だけの体積です。残りの 2 つも加えます。`, "case"]], after: R`3 つの部分は重ならず、体積はどれも $\dfrac14$ です。合わせて $\dfrac34$ です。` } ],
  hole: { lines: [
    { t: R`立体のうち、$z\le x$ かつ $z\le y$ をみたす部分を $K_1$ とする。条件は $x,\ y,\ z$ を入れかえても変わらない。最小の数が 2 つ以上ある点の集まりは体積をもたないから、立体の体積は $K_1$ の体積の 3 倍である。`, why: R`最小の数が $x,\ y,\ z$ のどれかで 3 つに分けています。最小の数が 2 つ以上ある点は、平面 $x=y,\ y=z,\ z=x$ のどれかの上にあります。` },
    { t: R`$K_1$ では、$y\le1$ より $yz\le z\le x$、$x\le1$ より $zx\le z\le y$ である。よって、$yz\le x$ と $zx\le y$ は、$z\le x,\ z\le y$ から自動的に成り立つ。`, why: R`$z\ge0$ なので、$y\le1$ の両辺に $z$ をかけて $yz\le z$ です。` },
    { t: R`したがって、$K_1$ は、$0\le z\le x\le1,\ z\le y\le1,\ xy\le z$ をみたす点の全体である。`, why: "上の行で、2 つの条件をはぶけることがわかりました。残りの条件を並べています。" },
    { t: R`$0<t<1$ として、$K_1$ を平面 $z=t$ で切る。切り口は、$t\le x\le1,\ t\le y\le1,\ xy\le t$ をみたす部分である。`, why: R`上の行の条件に $z=t$ を入れています。` },
    { t: R`曲線 $xy=t$ は、点 $(t,\ 1)$ と点 $(1,\ t)$ を通る。$t\le x\le1$ のとき、$t\le\dfrac tx\le1$ である。`, why: R`$x=t$ のとき $y=1$、$x=1$ のとき $y=t$ です。` },
    { t: R`切り口は、$t\le x\le1$ の範囲で、曲線 $y=\dfrac tx$ の下側にある部分だから、その面積は $\displaystyle\int_t^1\dfrac tx\,dx=-t\log t$ である。`, bad: 1 },
    { t: R`$\varepsilon\to+0$ のとき $\varepsilon^2\log\varepsilon\to0$ だから、$K_1$ の体積は $\displaystyle\lim_{\varepsilon\to+0}\int_\varepsilon^1(-t\log t)\,dt=\lim_{\varepsilon\to+0}\left[-\dfrac{t^2}2\log t+\dfrac{t^2}4\right]_\varepsilon^1=\dfrac14$ である。`, why: R`上の行の面積を認めれば、部分積分の計算は合っています。$\log t$ は $t=0$ で決まらないので、下端を $\varepsilon$ にして極限をとっています。` },
    { t: R`よって、求める体積は $3\cdot\dfrac14=\dfrac34$ である。`, why: "上の行までを認めれば、1 行目からこの値になります。" } ],
    c: "trans", fix: R`4 行目の条件には $y\ge t$ もあります。切り口は、曲線 $y=\dfrac tx$ の下側で、直線 $y=t$ の上側の部分です。面積は $\displaystyle\int_t^1\left(\dfrac tx-t\right)dx=-t\log t-t(1-t)$ となり、$K_1$ の体積は $\dfrac14-\dfrac16=\dfrac1{12}$、求める体積は $3\cdot\dfrac1{12}=\dfrac14$ です。` },
  model: [
    R`立方体 $0\le x\le1,\ 0\le y\le1,\ 0\le z\le1$ を $Q$ とし、$Q$ の点のうち、$xy>z$ をみたすものの全体を $A$、$yz>x$ をみたすものの全体を $B$、$zx>y$ をみたすものの全体を $C$ とする。求める立体は、$Q$ から $A,\ B,\ C$ を除いたものである。`,
    R`**重なりがないこと** $A$ の点では、$0\le x\le1,\ 0\le y\le1$ より $xy\le x,\ xy\le y$ だから、$z<x,\ z<y$ である。同じように、$B$ の点では $x<y,\ x<z$、$C$ の点では $y<z,\ y<x$ である。`,
    R`$A$ と $B$ に共通の点があれば $z<x$ かつ $x<z$、$B$ と $C$ なら $x<y$ かつ $y<x$、$C$ と $A$ なら $y<z$ かつ $z<y$ となり、どれも起こらない。よって、$A,\ B,\ C$ のどの 2 つにも共通の点はない。`,
    R`**$A$ の体積** $0<t\le1$ として、$A$ を平面 $x=t$ で切ると、切り口は $0\le y\le1,\ 0\le z<ty$ をみたす部分である。これは、直角をはさむ 2 辺の長さが 1 と $t$ の直角三角形（斜辺の上の点を除く）で、面積は $\dfrac t2$ である。$x=0$ の点は $A$ にない。よって、$A$ の体積は $\displaystyle\int_0^1\dfrac t2\,dt=\dfrac14$ である。`,
    R`$Q$ は $x,\ y,\ z$ を入れかえても変わらない。$x$ と $z$ を入れかえると $A$ は $B$ に、$y$ と $z$ を入れかえると $A$ は $C$ に移るから、$B,\ C$ の体積も $\dfrac14$ である。`,
    R`$A,\ B,\ C$ は重ならないから、求める体積は $1-3\cdot\dfrac14=\dfrac14$ である。` ],
  note: R`立体を平面 $z=t$ で切ると、切り口は、2 直線 $y=tx,\ x=ty$ と曲線 $xy=t$ で囲まれた図形になります。$0<t<1$ のとき、面積は、正方形から、重ならない 3 つの部分を引いて $1-\dfrac t2-\dfrac t2-(1-t+t\log t)=-t\log t$ です。$t\to+0$ のとき $t\log t\to0$ であることに注意して 0 から 1 まで積分すると、やはり $\dfrac14$ になります。同じ体積でも、求める立体を直接切るか、はずれる部分を切るかで、計算の量が大きく違います。はずれる部分が重ならない理由は、$z<xy$ なら $z$ だけが最小になることです。0 以上 1 以下の数をかけると大きくならない、という性質が、ここで効いています。` }
  );
}
