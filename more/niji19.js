/* 三角関数、図形の性質（r191, g191） */
{
  const { make, seg, path, dot, txt, poly, plot, curve } = FIGS.kit;
  const num = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d || 0).toFixed(d).replace("-", "−");
  /* 図の下の 1 行。| で区切った所だけで折り返す */
  const nb = s => s.split("|").map(t => t.replace(/ /g, "\u00a0").replace(/([ぁ-ん一-龥])(?=[ぁ-ん一-龥])/g, "$1\u2060")).join("\u200b");

  /* r191: 3 つの正弦の絶対値と、その和のグラフ。いちばん低い所の値は、図の中に書かない */
  FIGS.r191 = host => {
    const RAD = Math.PI / 180, g = (t, s) => Math.abs(Math.sin((t - s) * RAD)), F = (t, st) => g(t, 0) + g(t, st.a) + g(t, st.b);
    return make(host, { id: "r191", label: "横に θ、縦に値をとったグラフ。細い 3 本の線は、足す前の 3 つの項、太い線は和の f(θ)", h: 300, state: { a: 35, b: 80, t: 130 },
      controls: [{ id: "a", label: "α", min: 0, max: 175, step: 5, fmt: v => v + "°", on: st => { if (st.b < st.a) st.b = st.a; } }, { id: "b", label: "β", min: 0, max: 175, step: 5, fmt: v => v + "°", on: st => { if (st.a > st.b) st.a = st.b; } }, { id: "t", label: "θ", min: 0, max: 180, step: 1, fmt: v => v + "°" }],
      draw(x, w, h, st, c) {
        const W = Math.min(w, 660), L = (w - W) / 2 + 28, box = [L, 36, W - 48, h - 70], P = plot(box, [0, 180], [0, 3]);
        for (let v = 0; v <= 3; v++) { seg(x, P(0, v), P(180, v), v ? c.line : c.sub, 1); txt(x, String(v), [L - 10, P(0, v)[1]], c.sub, { a: "center", s: 12 }); }
        for (const [v, s] of [[0, "0"], [90, "π/2"], [180, "π"]]) { seg(x, P(v, 0), P(v, 3), c.line, 1); txt(x, s, [P(v, 0)[0], h - 18], c.sub, { a: "center", s: 12 }); }
        const line = (fn, col, wd, dash) => path(x, curve(P, fn, 0, 180, [-1, 4], 360), col, wd, dash);
        line(t => g(t, 0), c.sub, 1.5); line(t => g(t, st.a), c.noki, 1.5); line(t => g(t, st.b), c.noki, 1.5, [5, 4]); line(t => F(t, st), c.ink, 3.2);
        const q = P(st.t, F(st.t, st)); seg(x, P(st.t, 0), q, c.red, 1.4, [3, 4]); dot(x, q, 6, c.red, c.paper);
        txt(x, "太い線が f(θ)。細い線は、足す前の 3 つの項", [L - 12, 14], c.sub, { s: 12 });
      },
      read(st) { return nb(`α = ${st.a}°、β = ${st.b}°|　θ = ${st.t}° のとき、|f(θ) は約 ${num(F(st.t, st), 1)}`); } });
  };
  FIG_TASKS.r191 = ["α と β を決めて θ を動かし、f(θ) がいちばん小さくなる所を探す", "β を変えずに α だけを動かし、グラフのいちばん低い所が、どこで上がり、どこで下がるかを見る"];

  /* g191: 円形の紙を弦で折る。M は弦の中点 */
  FIGS.g191 = host => {
    const U = w => (Math.min(w, 420) - 52) / 2, H = w => 2 * U(w) + 28;
    const fix = st => { let r = Math.hypot(st.x, st.y); if (r < .03) { st.x = 0; st.y = .03; r = .03; } if (r > .98) { st.x *= .98 / r; st.y *= .98 / r; } };
    /* AB の点のうち O' に最も近い点までの距離が 1 以下か（M の側で見ると、その半分） */
    const hit = st => Math.hypot(Math.max(Math.abs(st.x) - .5, 0), st.y) <= .5 + 1e-9;
    return make(host, { id: "g191", label: "円形の紙と、もとの位置の直径 AB。M を中点とする弦で折ると、短いほうの弧が紙の内側に移る。M を動かせる", h: H, state: { x: .42, y: .62, pts: [] },
      controls: [{ id: "x", label: "M の左右の位置", min: -.98, max: .98, step: .01, fmt: v => num(v), on: fix }, { id: "y", label: "M の上下の位置", min: -.98, max: .98, step: .01, fmt: v => num(v), on: fix },
        { type: "button", label: "M の位置に印を残す", act: st => { st.pts = [...st.pts, [st.x, st.y]]; } }, { type: "button", label: "印を消す", act: st => { st.pts = []; } }],
      drag(st, e) { const u = U(e.w), k = v => Math.round(v * 100) / 100; st.x = k((e.x - e.w / 2) / u); st.y = k((e.h / 2 - e.y) / u); fix(st); },
      draw(x, w, h, st, c) {
        const u = U(w), f = ([a, b]) => [w / 2 + a * u, h / 2 - b * u], r = Math.hypot(st.x, st.y), d = Math.acos(r), n = [st.x / r, st.y / r], z = Math.atan2(st.y, st.x);
        const arc = (a, b, N = 90) => Array.from({ length: N + 1 }, (_, i) => { const t = a + (b - a) * i / N; return [Math.cos(t), Math.sin(t)]; });
        const small = arc(z - d, z + d), big = arc(z + d, z + 2 * Math.PI - d, 140), moved = small.map(([a, b]) => { const k = 2 * (a * n[0] + b * n[1] - r); return [a - k * n[0], b - k * n[1]]; });
        poly(x, big.map(f), c.paper); poly(x, moved.map(f), c.redfill);
        path(x, small.map(f), c.sub, 1.4, [4, 5]); path(x, big.map(f), c.ink, 2.2); seg(x, f([-1, 0]), f([1, 0]), c.ink, 2.2);
        for (const p of st.pts) dot(x, f(p), 4, c.red);
        seg(x, f(small[0]), f(small[90]), c.red, 2.2); path(x, moved.map(f), c.noki, 3.4);
        for (const [p, s, dx, dy] of [[[-1, 0], "A", -14, 0], [[1, 0], "B", 14, 0], [[0, 0], "O", -10, 14]]) { dot(x, f(p), 3.2, c.ink); txt(x, s, [f(p)[0] + dx, f(p)[1] + dy], c.ink, { a: "center", b: 1, s: 15, halo: c.paper }); }
        const m = f([st.x, st.y]); dot(x, m, 6.5, c.red, c.paper); txt(x, "M", [m[0] + 14, m[1] + (st.y < 0 ? 14 : -14)], c.red, { a: "center", b: 1, s: 15, halo: c.paper });
      },
      read(st) { return nb(`OM = ${num(Math.hypot(st.x, st.y))}|　移った弧と AB は、共有点を${hit(st) ? "もつ" : "もたない"}`); } });
  };
  FIG_TASKS.g191 = ["M を動かして折り目を変え、移った弧が AB と共有点をもつ所で「M の位置に印を残す」を押していく", "移った弧が AB に接する折り目を作る。接したまま M を動かすと、OM の長さは変わるか"];

  PROBLEMS.push(
{ id: "r191", field: "式と論証", title: "正弦の和の谷をいちばん高く", scope: "文理共通", min: 25, lv: 2, fig: "r191",
  st: R`$\alpha,\ \beta$ は $0\le\alpha\le\beta<\pi$ をみたす定数とし、すべての実数 $\theta$ に対して $f(\theta)=|\sin\theta|+|\sin(\theta-\alpha)|+|\sin(\theta-\beta)|$ とする。$\theta$ がすべての実数を動くときの $f(\theta)$ の最小値を $m$ とする。$\alpha,\ \beta$ が $0\le\alpha\le\beta<\pi$ の範囲を動くとき、$m$ の最大値と、そのときの $\alpha,\ \beta$ の値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`3 つの項のどれかが 0 になる $\theta$ で $f(\theta)$ の値を調べ、$m$ がこえられない値を見つける`, ok: 1, why: R`$m$ は、どの $\theta$ での値よりも大きくなりません。項が 1 つ消える $\theta$ では、$f$ の値が小さくなりやすく、式も簡単です。` },
    { t: R`$0\le\theta\le\pi$ を分けて絶対値をすべて外し、区間ごとに $r\sin(\theta+\delta)$ の形に合成して、$r$ と $\delta$ を $\alpha,\ \beta$ の式で表す`, c: "fix", why: R`間違いではありませんが、遠回りです。$r$ と $\delta$ の式は、区間ごとに変わります。$m$ を上からおさえるのに要るのは、$r$ や $\delta$ の式ではなく、項が 1 つ消える $\theta$ での値だけです。` },
    { t: R`3 つの項は同じ形なので、形が対称になる $\alpha,\ \beta$ が答えだと決め、その 1 組だけで最小値を計算する`, c: "ground", why: R`見当をつけるのには役立ちます。しかし、ほかの $\alpha,\ \beta$ で $m$ がもっと大きくならないことは、別に示します。` },
    { t: R`どの項も 1 以下だから $m\le3$ とし、$m$ が 3 に近くなる $\alpha,\ \beta$ を探す`, c: "eq", why: R`$m\le3$ は正しい式です。しかし、$m$ は最小値なので、3 には届きません。「以下である」と言えても、最大値が決まったことにはなりません。` } ] },
  key: { q: R`$\alpha,\ \beta$ を 1 組決めて考える。定数 $k$ について、「$m\le k$」と同じ意味であるものは？`, opts: [
    { t: R`$f(\theta)\le k$ となる実数 $\theta$ が、少なくとも 1 つある`, ok: 1, why: R`最小値が $k$ 以下であることと、$k$ 以下の値を 1 回でもとることは同じです。だから、うまく選んだ 1 つの $\theta$ を調べるだけで、$m\le k$ が示せます。` },
    { t: R`すべての実数 $\theta$ で、$f(\theta)\le k$ である`, c: "nec", why: R`これは「最大値が $k$ 以下」と同じ意味です。$m\le k$ よりも、ずっと強い条件です。` },
    { t: R`すべての実数 $\theta$ で、$f(\theta)\ge k$ である`, c: "trans", why: R`これは「$m\ge k$」と同じ意味です。向きが逆です。` },
    { t: R`$f(\theta)=k$ となる実数 $\theta$ が、少なくとも 1 つある`, c: "case", why: R`$k$ が $f(\theta)$ の最大値より大きいときは、$m\le k$ なのに、$f(\theta)=k$ となる $\theta$ はありません。` } ] },
  calc: [
    { ren: 1, q: R`$\theta$ がすべての実数を動くとき、$g(\theta)=3|\sin\theta|+2|\cos\theta|$ の最大値から最小値を引いた値は？`, ans: "sqrt(13)-2", hint: R`$g(\theta)$ は、$\theta$ を $-\theta$ や $\pi-\theta$ に替えても変わりません。$0\le\theta\le\dfrac\pi2$ で合成し、角の動く範囲を書きます。`,
      traps: [["sqrt(13)-3", R`$\theta=\dfrac\pi2$ での値の 3 を最小値としています。もう一方の端の $\theta=0$ も調べます。`, "case"], ["2sqrt(13)", R`最小値を $-\sqrt{13}$ としています。絶対値がついているので、$g(\theta)$ は負になりません。`, "dom"]], after: R`$0\le\theta\le\dfrac\pi2$ では $g(\theta)=3\sin\theta+2\cos\theta=\sqrt{13}\sin(\theta+\delta)$ です。$\delta$ は点 $(3,\ 2)$ の角で、鋭角です。$\theta+\delta$ は $\delta$ から $\dfrac\pi2+\delta$ まで動き、途中で $\dfrac\pi2$ になるので、最大値は $\sqrt{13}$ です。最小になるのは範囲の端で、$g(0)=2,\ g\left(\dfrac\pi2\right)=3$ だから、最小値は 2 です。` },
    { q: R`$\alpha=\dfrac\pi4,\ \beta=\dfrac\pi2$ とする。$\theta$ がすべての実数を動くとき、$f(\theta)=|\sin\theta|+|\sin(\theta-\alpha)|+|\sin(\theta-\beta)|$ の最大値は？`, ans: "1+sqrt(2)", hint: R`$0\le\theta\le\pi$ を、項の符号が変わる所で区切ります。区間ごとに絶対値を外して合成し、正弦の山の頂上がその区間の中にあるかを調べます。`,
      traps: [["sqrt(3)", R`$0\le\theta\le\dfrac\pi2$ での最大値です。$\dfrac\pi2\le\theta\le\pi$ では符号の組み合わせが変わるので、別に調べます。`, "case"], ["1+sqrt(2)/2", R`$\theta=0$ や $\theta=\dfrac\pi2$ での値です。区間の途中で、もっと大きくなることがあります。`, "nec"], ["3", R`3 つの項が同時に 1 になる $\theta$ はありません。`, "eq"]], after: R`$\dfrac\pi2\le\theta\le\pi$ では、$f(\theta)=\sin\theta+\sin\left(\theta-\dfrac\pi4\right)-\cos\theta$ です。$\sin\theta-\cos\theta=\sqrt2\sin\left(\theta-\dfrac\pi4\right)$ だから、$f(\theta)=(1+\sqrt2)\sin\left(\theta-\dfrac\pi4\right)$ となり、$\theta=\dfrac{3\pi}4$ で最大値 $1+\sqrt2$ をとります。$0\le\theta\le\dfrac\pi2$ では、$\sin\theta+\cos\theta=\sqrt2\cos\left(\theta-\dfrac\pi4\right)$ です。$\varphi=\left|\theta-\dfrac\pi4\right|$ とおくと、$f(\theta)=\sqrt2\cos\varphi+\sin\varphi\le\sqrt3$ で、$1+\sqrt2$ より小さくなります。$f(\theta)$ は $\pi$ ごとに同じ値をくり返すので、最大値は $1+\sqrt2$ です。` },
    { ren: 1, q: R`$0<\alpha<\dfrac\pi2$ とし、項を 2 つに減らした $h(\theta)=|\sin\theta|+|\sin(\theta-\alpha)|$ を考える。$\theta$ がすべての実数を動くとき、$h(\theta)$ の最大値が最小値のちょうど 3 倍になった。$\cos\alpha$ の値は？`, ans: "7/9", hint: R`$0\le\theta\le\alpha$ と $\alpha\le\theta\le\pi$ に分け、和を積に直します。どちらの区間に最大値がありますか。`,
      traps: [["-7/9", R`最大値を $2\sin\dfrac\alpha2$ としています。$0<\alpha<\dfrac\pi2$ では、$2\cos\dfrac\alpha2$ のほうが大きくなります。`, "case"], ["sqrt(5)/3", R`最大値を 2 としています。$\alpha$ が 0 でないので、2 つの項は同時に 1 になりません。`, "eq"]], after: R`$0\le\theta\le\alpha$ では $h(\theta)=2\sin\dfrac\alpha2\cos\left(\theta-\dfrac\alpha2\right)$、$\alpha\le\theta\le\pi$ では $h(\theta)=2\cos\dfrac\alpha2\sin\left(\theta-\dfrac\alpha2\right)$ です。最大値は $2\cos\dfrac\alpha2$、最小値は $h(0)=h(\alpha)=\sin\alpha$ です。$2\cos\dfrac\alpha2=3\cdot2\sin\dfrac\alpha2\cos\dfrac\alpha2$ から $\sin\dfrac\alpha2=\dfrac13$ となり、$\cos\alpha=1-2\cdot\dfrac19=\dfrac79$ です。` } ],
  hole: { lines: [
    { t: R`$a=\alpha,\ b=\beta-\alpha,\ c=\pi-\beta$ とおくと、$a,\ b,\ c$ はどれも 0 以上で、$a+b+c=\pi$ である。`, why: R`$0\le\alpha\le\beta<\pi$ から、3 つとも 0 以上です。足すと $\alpha,\ \beta$ が消えて、$\pi$ が残ります。` },
    { t: R`$\sin\beta=\sin(\pi-\beta)=\sin c$ だから、$f(0)=\sin a+\sin c,$ $f(\alpha)=\sin a+\sin b,$ $f(\beta)=\sin b+\sin c$ である。`, why: R`たとえば $f(\alpha)=|\sin\alpha|+0+|\sin(\alpha-\beta)|$ です。$a,\ b,\ c$ は 0 以上 $\pi$ 以下なので、正弦は 0 以上で、絶対値はそのまま外れます。` },
    { t: R`$m$ は $f(\theta)$ の最小値だから、$m$ は、2 行目の 3 つの値のどれと比べても、それ以下である。`, why: R`最小値は、どの $\theta$ での値もこえません。$\theta=0,\ \alpha,\ \beta$ を選んだだけです。` },
    { t: R`$a+b+c=\pi$ だから、$a,\ b,\ c$ のうち最も大きいものは $\dfrac\pi3$ 以上で、ほかの 2 つは、どちらも $\dfrac\pi3$ 以下である。`, bad: 1 },
    { t: R`そのほかの 2 つを $u,\ v$ とすると、$\sin u+\sin v$ は 2 行目の 3 つの値の 1 つである。$0\le u\le\dfrac\pi3,\ 0\le v\le\dfrac\pi3$ だから、$m\le\sin u+\sin v\le\dfrac{\sqrt3}2+\dfrac{\sqrt3}2=\sqrt3$ となる。$m=\sqrt3$ となるのは $u=v=\dfrac\pi3$、つまり $\alpha=\dfrac\pi3,\ \beta=\dfrac{2\pi}3$ のときに限る。`, why: R`2 行目の 3 つの値は、$a,\ b,\ c$ から 2 つを選ぶ選び方の全部です。$0\le x\le\dfrac\pi3$ で $\sin x$ は増えるので、上の行を認めれば正しい計算です。` },
    { t: R`逆に $\alpha=\dfrac\pi3,\ \beta=\dfrac{2\pi}3$ のとき、$\left|\sin\left(\theta+\dfrac\pi3\right)\right|=\left|\sin\left(\theta-\dfrac{2\pi}3\right)\right|$ だから、$f\left(\theta+\dfrac\pi3\right)=f(\theta)$ である。$0\le\theta\le\dfrac\pi3$ では $f(\theta)=\sin\theta+\sqrt3\cos\theta=2\sin\left(\theta+\dfrac\pi3\right)$ で、最小値は $\sqrt3$ である。`, why: R`$\sin\left(\dfrac\pi3-\theta\right)+\sin\left(\dfrac{2\pi}3-\theta\right)=\sqrt3\cos\theta$ です。$\theta+\dfrac\pi3$ は $\dfrac\pi3$ から $\dfrac{2\pi}3$ まで動くので、正弦の最小値は $\dfrac{\sqrt3}2$ です。` },
    { t: R`以上より、$m$ の最大値は $\sqrt3$ で、そのとき $\alpha=\dfrac\pi3,\ \beta=\dfrac{2\pi}3$ である。`, why: R`$m\le\sqrt3$ と、$m=\sqrt3$ となる例がそろえば、最大値が決まります。上の行を認めれば、正しい結論です。` } ],
    c: "ground", fix: R`最も大きいものが $\dfrac\pi3$ 以上であることは、正しく言えます。しかし、ほかの 2 つが、どちらも $\dfrac\pi3$ 以下とは限りません。たとえば $\alpha=\dfrac{5\pi}{12},\ \beta=\dfrac\pi2$ のとき、$a=\dfrac{5\pi}{12},\ b=\dfrac\pi{12},\ c=\dfrac\pi2$ で、2 番目に大きい $a$ は $\dfrac\pi3$ をこえます。言えるのは、ほかの 2 つの**和**が $\dfrac{2\pi}3$ 以下であることだけです。そこで、和を積に直して $\sin u+\sin v=2\sin\dfrac{u+v}2\cos\dfrac{u-v}2\le2\sin\dfrac{u+v}2\le2\sin\dfrac\pi3=\sqrt3$ とします。最後の答えは同じですが、4 行目のままでは証明になりません。` },
  model: [
    R`**すき間をおく** $a=\alpha,\ b=\beta-\alpha,\ c=\pi-\beta$ とおく。$0\le\alpha\le\beta<\pi$ より、$a,\ b,\ c$ は 0 以上 $\pi$ 以下で、$a+b+c=\pi$ …① である。このとき $\sin a,\ \sin b,\ \sin c$ はどれも 0 以上である。`,
    R`**$\theta=0,\ \alpha,\ \beta$ での値** $\sin\beta=\sin(\pi-\beta)=\sin c$ だから、$f(0)=\sin\alpha+\sin\beta=\sin a+\sin c,$ $f(\alpha)=\sin\alpha+\sin(\beta-\alpha)=\sin a+\sin b,$ $f(\beta)=\sin\beta+\sin(\beta-\alpha)=\sin c+\sin b$ である。$m$ は $f(\theta)$ の最小値だから、この 3 つの値のどれと比べても、それ以下である。`,
    R`**$m\le\sqrt3$ であること** $a,\ b,\ c$ のうち最も大きいもの（2 つ以上あるときは、その 1 つ）を $t$、残りの 2 つを $u,\ v$ とする。①より $t\ge\dfrac\pi3$ だから、$0\le\dfrac{u+v}2=\dfrac{\pi-t}2\le\dfrac\pi3$ …② である。`,
    R`$\sin u+\sin v$ は、上の 3 つの値の 1 つだから、$m\le\sin u+\sin v=2\sin\dfrac{u+v}2\cos\dfrac{u-v}2$ である。②より $\sin\dfrac{u+v}2\ge0$ で、$\cos\dfrac{u-v}2\le1$ だから、この値は $2\sin\dfrac{u+v}2$ 以下である。さらに、$0\le x\le\dfrac\pi2$ で $\sin x$ は増加するから、②より $2\sin\dfrac{u+v}2\le2\sin\dfrac\pi3=\sqrt3$ である。よって $m\le\sqrt3$ …③ となる。`,
    R`**等号が成り立つための条件** ③で等号が成り立つなら、途中の等号もすべて成り立つから、$\dfrac{u+v}2=\dfrac\pi3$ かつ $\cos\dfrac{u-v}2=1$ である。$\left|\dfrac{u-v}2\right|\le\dfrac\pi2$ だから $u=v=\dfrac\pi3$ で、①より $t=\dfrac\pi3$ である。よって $a=b=c=\dfrac\pi3$、つまり $\alpha=\dfrac\pi3,\ \beta=\dfrac{2\pi}3$ でなければならない。`,
    R`**このとき $m=\sqrt3$ であること** $\alpha=\dfrac\pi3,\ \beta=\dfrac{2\pi}3$ とする。$f\left(\theta+\dfrac\pi3\right)=\left|\sin\left(\theta+\dfrac\pi3\right)\right|+|\sin\theta|+\left|\sin\left(\theta-\dfrac\pi3\right)\right|$ で、$\left|\sin\left(\theta+\dfrac\pi3\right)\right|=\left|\sin\left(\theta-\dfrac{2\pi}3\right)\right|$ だから、$f\left(\theta+\dfrac\pi3\right)=f(\theta)$ である。よって、$0\le\theta\le\dfrac\pi3$ の範囲で調べればよい。`,
    R`この範囲では $\sin\theta\ge0,$ $\sin\left(\theta-\dfrac\pi3\right)\le0,$ $\sin\left(\theta-\dfrac{2\pi}3\right)\le0$ だから、$f(\theta)=\sin\theta+\sin\left(\dfrac\pi3-\theta\right)+\sin\left(\dfrac{2\pi}3-\theta\right)$ である。$\sin\left(\dfrac{2\pi}3-\theta\right)=\sin\left(\dfrac\pi3+\theta\right)$ より、後の 2 つの和は $2\sin\dfrac\pi3\cos\theta=\sqrt3\cos\theta$ となり、$f(\theta)=\sin\theta+\sqrt3\cos\theta=2\sin\left(\theta+\dfrac\pi3\right)$ である。`,
    R`$\dfrac\pi3\le\theta+\dfrac\pi3\le\dfrac{2\pi}3$ だから、$f(\theta)$ の最小値は $2\cdot\dfrac{\sqrt3}2=\sqrt3$ で、$m=\sqrt3$ となる。`,
    R`以上より、$m$ の最大値は **$\sqrt3$** で、そのとき **$\alpha=\dfrac\pi3,\ \beta=\dfrac{2\pi}3$** である。` ],
  note: R`答えの値は、形の対称さから見当がつきます。だから、**値が合っているだけでは、答案は完成していません**。次の 3 つを確かめます。**ア　最小値を上からおさえる理由**：どんな $\alpha,\ \beta$ でも、$m$ が $f(0),\ f(\alpha),\ f(\beta)$ のどれをもこえないと書いている。**イ　$\sqrt3$ をこえない証明**：$a+b+c=\pi$ を使い、この 3 つの値のうち少なくとも 1 つが $\sqrt3$ 以下になることを示している。**ウ　等号の場合**：$m=\sqrt3$ となる $\alpha,\ \beta$ が 1 組だけである理由と、その 1 組で最小値が本当に $\sqrt3$ になる確かめが、両方ある。アには、道が 2 つあり、どちらも正解です。1 つは模範答案の道で、$\theta$ を選んで値を出すだけなので、どこで最小になるかを調べる必要はありません。もう 1 つは、$m$ が $f(0),\ f(\alpha),\ f(\beta)$ のうち最も小さい値であると、先に示す道です。$0,\ \alpha,\ \beta,\ \pi$ で区切ると、どの区間でも $f(\theta)=r\sin(\theta+\delta)$（$r>0$）の形で、値は 0 以上です。正弦の 1 つの山の一部なので、最も小さいのは区間の端です。この理由も答案に書きます。この道では、$\alpha=\dfrac\pi3,\ \beta=\dfrac{2\pi}3$ のとき 3 つの値がどれも $\sqrt3$ だから、それだけで $m=\sqrt3$ と言えます。イは、3 つの値の平均 $\dfrac23(\sin a+\sin b+\sin c)$ が $\sqrt3$ 以下だと示しても正解です。$\sin a+\sin b+\sin c\le\dfrac{3\sqrt3}2$ の証明も書きます。` },

{ id: "g191", field: "平面図形", title: "折り返した弧と直径", scope: "文理共通", min: 25, lv: 2, fig: "g191",
  st: R`中心 O、半径 1 の円形の紙があり、線分 AB はその直径である。O を通らない弦を 1 本選び、それを折り目として、短いほうの弧の側を折り返す。すると、短いほうの弧は紙の内側に移る。この移った弧（両端をふくむ）が、もとの位置の線分 AB（両端をふくむ）と共有点をもつとき、折り目にした弦の中点を M とする。このような点 M 全体がつくる図形の面積を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`折り目に関して O と対称な点 O$'$ をとり、移った弧を、O$'$ を中心とする円の一部とみる`, ok: 1, why: R`折っても、弧の形と大きさは変わりません。弧がどこにあるかは、中心 O$'$ の位置だけで決まります。M と O$'$ の位置の関係も簡単です。` },
    { t: R`折り目の両端の座標を文字でおき、移った弧の上の点の座標を、その文字で表す`, c: "fix", why: R`間違いではありませんが、遠回りです。弧の上の点を 1 つずつ追うので、文字が増えます。弧をまとめて決めるものを探します。` },
    { t: R`移った弧が AB に接する場合だけを調べ、そのときの M がえがく線で囲まれた部分の面積を求める`, c: "nec", why: R`接するのは、共有点をもつ場合の一部です。接する場合の線だけで、求める図形のまわりが全部できるとは、まだ言えません。` },
    { t: R`円も AB も左右対称だから、折り目が AB に平行な場合と垂直な場合だけを調べる`, c: "ground", why: R`全体の図形が対称であることは言えます。しかし、1 本 1 本の折り目は、ななめでもかまいません。ななめの場合を別に調べます。` } ] },
  key: { q: R`折り目に関して O と対称な点を O$'$ とする。折る前の紙があった所の点 X（$OX\le1$）が、移った弧（両端をふくむ）の上にあるための必要十分条件は？`, opts: [
    { t: R`$O'X=1$`, ok: 1, why: R`X を折り目に関して対称に移した点を X$'$ とすると、$OX'=O'X=1$ です。また、$OX\le1=O'X$ だから、X は折り目について O の側か、折り目の上にあります。だから X$'$ は、短いほうの弧の上にあります。逆も成り立ちます。` },
    { t: R`$O'X\le1$`, c: "trans", why: R`これをみたすのは、2 つの円が重なる部分の全体です。弧だけでなく、内側の点も入ります。` },
    { t: R`$OX=1$ かつ $O'X=1$`, c: "trans", why: R`両方をみたすのは、折り目の両端の 2 点だけです。` },
    { t: R`$MX=OM$（M は折り目の弦の中点）`, c: "ground", why: R`これは、M を中心として O と O$'$ を通る円です。移った弧の中心は M ではありません。` } ] },
  calc: [
    { ren: 1, q: R`半径 5 の円形の紙があり、中心 O からの距離が 3 の点 P に印がある。O を通らない弦を折り目として、短いほうの弧の側を折り返すと、移った弧が P を通った。折り目の弦の長さの最大値は？`, ans: "4sqrt(6)", hint: R`折り目に関して O と対称な点 O$'$ は、P を中心とする半径 5 の円の上にあります。折り目が長いのは、O から近いときです。`,
      traps: [["6", R`折り目が O から最も遠いときの長さで、最小値です。`, "trans"], ["2sqrt(21)", R`O から折り目までの距離を、$OO'$ の最小値の 2 としています。折り目は $OO'$ の真ん中を通るので、その半分です。`, "alg"]], after: R`$O'P=5,\ OP=3$ より、$OO'$ の最小値は $5-3=2$ です。O から折り目までの距離は $OO'$ の半分なので、最小値は 1 です。弦の長さの最大値は $2\sqrt{5^2-1^2}=4\sqrt6$ となります。` },
    { q: R`中心 O、半径 1 の円形の紙と、その直径 AB がある。O を通らない弦を折り目として、短いほうの弧の側を折り返すと、移った弧が、もとの位置の線分 AB に接した。接点と O の距離が $\dfrac12$ のとき、折り目の弦の長さは？`, ans: "sqrt(11)/2", hint: R`接点を T、折り目に関して O と対称な点を O$'$ とします。三角形 O$'$TO は、どの角が直角ですか。`,
      traps: [["sqrt(3)", R`$OO'=1$ としています。1 になるのは $O'T$ で、$OO'$ は直角三角形の斜辺です。`, "trans"], ["sqrt(13)/2", R`$OO'^2=1-\dfrac14$ としています。直角は T にあるので、$OO'$ が斜辺です。`, "alg"]], after: R`$O'T=1$ で、$O'T\perp AB$ だから、$OO'^2=1+\dfrac14=\dfrac54$ です。O から折り目までの距離は $\dfrac12OO'$ で、その 2 乗は $\dfrac5{16}$ です。弦の長さは $2\sqrt{1-\dfrac5{16}}=\dfrac{\sqrt{11}}2$ となります。` },
    { q: R`中心 O、半径 1 の円形の紙がある。O を通らない弦を折り目として、短いほうの弧の側を折り返すと、移った弧が O を通った。紙が二重に重なっている部分の面積は？`, ans: "pi/3-sqrt(3)/4", hint: R`二重に重なる部分は、折り返した弓形です。O から折り目までの距離を求め、扇形から三角形を引きます。`,
      traps: [["2pi/3-sqrt(3)/2", R`2 つの円が重なる部分の全体の面積です。折り目の向こう側には、もう紙がありません。`, "trans"], ["pi/6-sqrt(3)/4", R`弓形の中心角を $60^\circ$ としています。O から折り目までの距離が $\dfrac12$ なので、半分の角が $60^\circ$ です。`, "alg"]], after: R`$OO'=1$ なので、O から折り目までの距離は $\dfrac12$ です。折り目の両端と O を結ぶと、中心角は $120^\circ$ です。弓形の面積は、扇形の $\dfrac\pi3$ から三角形の $\dfrac12\sin120^\circ=\dfrac{\sqrt3}4$ を引いて、$\dfrac\pi3-\dfrac{\sqrt3}4$ です。` } ],
  hole: { lines: [
    { t: R`折り目に関して O と対称な点を O$'$ とすると、M は線分 OO$'$ の中点で、$0<OM<1$ である。移った弧は、O$'$ を中心とする半径 1 の円のうち、折り目について O の側（折り目の上をふくむ）にある部分である。よって、$OX\le1$ をみたす点 X が移った弧の上にあることは、$O'X=1$ と同じである。`, why: R`O から弦に下ろした垂線の足が、弦の中点 M です。$OX\le1$ で $O'X=1$ なら、X は O$'$ よりも O に近いか、同じ距離にあります。だから X は、折り目について O の側か、折り目の上にあります。` },
    { t: R`もとの位置の線分 AB 上の点 X は、すべて $OX\le1$ をみたす。よって、移った弧が線分 AB と共有点をもつことは、$O'X=1$ となる点 X が線分 AB 上にあることと同じである。`, why: R`1 行目の「$OX\le1$ をみたす点 X」を、線分 AB 上の点に限って使っています。` },
    { t: R`$O'X=1$ となる点 X が線分 AB 上にあることは、O$'$ から直線 AB に下ろした垂線の長さが 1 以下であることと同じである。`, bad: 1 },
    { t: R`M は OO$'$ の中点で、O は直線 AB 上にあるから、M と直線 AB の距離は、O$'$ と直線 AB の距離の半分である。よって、求める図形は、円の内部にあって O と異なる点のうち、直線 AB からの距離が $\dfrac12$ 以下のもの全体である。`, why: R`上の行を認めれば、正しい言いかえです。円の内部にあって O と異なる点 M を決めると、M を中点とする弦が 1 本に決まります。` },
    { t: R`円から、直線 AB との距離が $\dfrac12$ より大きい部分を除く。この部分は、中心角 $120^\circ$ の弓形 2 つで、1 つの面積は $\dfrac\pi3-\dfrac{\sqrt3}4$ である。点 O や円周を除いても面積は変わらないから、求める面積は $\pi-2\left(\dfrac\pi3-\dfrac{\sqrt3}4\right)=\dfrac\pi3+\dfrac{\sqrt3}2$ である。`, why: R`上の行を認めれば、正しい計算です。中心からの距離が $\dfrac12$ の弦の中心角は、$120^\circ$ です。` } ],
    c: "case", fix: R`垂線の長さが 1 以下なら、O$'$ を中心とする半径 1 の円は、**直線** AB と共有点をもちます。しかし、その共有点が**線分** AB の外にしかないことがあります。O を原点、A$(-1,\ 0)$、B$(1,\ 0)$ として、O$'(1.7,\ 0.9)$ とすると、$OO'^2=3.7<4$ で、直線 AB との距離は 0.9 です。ところが、線分 AB の点のうち O$'$ に最も近い B までの距離の 2 乗は $0.7^2+0.9^2=1.3$ で、1 より大きくなります。正しくは、O$'$ から**線分** AB までの距離、つまり、線分 AB の点のうち最も近いものまでの距離が 1 以下であることです。M の側で見ると、線分 AB を O を中心に $\dfrac12$ 倍に縮めた線分からの距離が $\dfrac12$ 以下となります。面積は $1+\dfrac\pi4$ です。` },
  model: [
    R`折り目の弦を含む直線を $\ell$ とし、$\ell$ に関して O と対称な点を O$'$ とする。O から弦に下ろした垂線の足は、弦の中点 M だから、M は線分 OO$'$ の中点である。弦は O を通らないから $0<OM<1$ である。逆に、$0<OM<1$ をみたす点 M をとると、M を中点とし、O を通らない弦が、ちょうど 1 本決まる。`,
    R`**移った弧の上の点の条件** $OX\le1$ をみたす点 X が移った弧の上にあることは、$O'X=1$ と同値であることを示す。X が移った弧の上にあれば、X と $\ell$ に関して対称な点 X$'$ はもとの円周上にあるから、$O'X=OX'=1$ である。`,
    R`逆に、$O'X=1$ とする。$OX\le1=O'X$ だから、X は、$\ell$ について O と同じ側にあるか、$\ell$ 上にある。よって X$'$ は、$\ell$ について O と反対側にあるか、$\ell$ 上にあり、$OX'=O'X=1$ をみたす。したがって X$'$ は、短いほうの弧（両端をふくむ）の上にあり、X は移った弧の上にある。`,
    R`**線分 AB と共有点をもつ条件** もとの位置の線分 AB 上の点 X は、すべて $OX\le1$ をみたす。よって、求める条件は、$O'X=1$ となる点 X が線分 AB 上にあることである。線分 AB の点のうち、O$'$ に最も近いものを N とする。`,
    R`$O'N>1$ のとき、線分 AB 上のどの点 X でも $O'X>1$ だから、条件は成り立たない。`,
    R`$O'N\le1$ とする。$\angle O'OA+\angle O'OB=180^\circ$ だから、A, B の一方を C として、$\angle O'OC\ge90^\circ$ とできる（O$'$ が直線 AB 上にあるときは、O について O$'$ と反対側にあるほうを C とする）。このとき $O'C^2\ge O'O^2+OC^2>1$ だから、$O'C>1$ である。点 X が線分 AB の上を N から C まで動くと、$O'X$ は 1 以下の値から 1 より大きい値まで連続に変わるので、途中で $O'X=1$ となる。よって、条件が成り立つ。`,
    R`以上より、求める条件は $O'N\le1$、つまり「O$'$ から線分 AB までの距離が 1 以下」である。`,
    R`**M の条件に直す** M は OO$'$ の中点だから、O$'$ を、O を中心に $\dfrac12$ 倍に縮めた点が M である。線分 OA, OB の中点をそれぞれ A$_1$, B$_1$ とすると、線分 AB は線分 A$_1$B$_1$ に移り、距離はすべて $\dfrac12$ 倍になる。よって、条件は「M から線分 A$_1$B$_1$ までの距離が $\dfrac12$ 以下」となる。`,
    R`この条件をみたす点全体を $D$ とする。$D$ は、A$_1$B$_1$ を真ん中の線とする 1 辺の長さが 1 の正方形と、その両側に付く、A$_1$, B$_1$ を中心とする半径 $\dfrac12$ の半円 2 つを合わせた図形である。`,
    R`M が $D$ の点のとき、線分 A$_1$B$_1$ の点で M に最も近いものを N$_1$ とすると、$OM\le ON_1+N_1M\le\dfrac12+\dfrac12=1$ である。$OM=1$ となるのは、$ON_1=N_1M=\dfrac12$ で、O, N$_1$, M がこの順に一直線上に並ぶとき、つまり M が A か B のときだけである。$0<OM<1$ だから、求める図形は、$D$ から 3 点 O, A, B を除いたものである。`,
    R`3 点を除いても面積は変わらないから、求める面積は $1\cdot1+2\cdot\dfrac12\pi\left(\dfrac12\right)^2=$ **$1+\dfrac\pi4$** である。` ],
  note: R`答案では、次の 3 つを見ます。移った弧を、O$'$ を中心とする半径 1 の円の一部とみていること、共有点が**線分** AB の上にあるための条件を、O$'$ が AB の真横にあるときと、端の外側にあるときに分けて（または、線分までの距離として）書いていること、そして、$O'N\le1$ なら本当に共有点がある理由です。線分 AB の点が全部 O$'$ から 1 より近くにあれば、弧は AB に届きません。そのようなことが起こらないことを、一言でよいので書きます。座標を使って、O$'(p,\ q)$ とおき、$|p|\le1$ のときは $|q|\le1$、$|p|>1$ のときは $(|p|-1)^2+q^2\le1$ と分ける答案も正解です。線分 AB 上の点を $(t,\ 0)$ とおき、$O'X=1$ を $t$ の 2 次方程式とみて、$-1\le t\le1$ に解をもつ条件を求める答案も正解です。解が 2 つとも入る場合を落とさないようにします。なお、M がつくる図形は 3 点 O, A, B をふくみません。O が中点になるのは O を通る弦だけで、A や B を中点とする弦はないからです。点を 3 つ除いても面積は変わらないので、答案でこのことに触れていなくても、面積の値は同じです。` }
  );
}
