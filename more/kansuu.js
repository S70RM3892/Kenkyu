/* いろいろな関数・平面上の曲線・図形の性質（r32, g31, g32） */
{
  const { make, seg, path, poly, dot, txt, f, plot, curve, clip, TAU } = FIGS.kit;
  const mi = v => String(v).replace("-", "−");
  const RAD = Math.PI / 180;
  /* 図の下の 1 行。| で区切った所だけで折り返す */
  const nb = s => s.split("|").map(t => t.replace(/ /g, "\u00a0").replace(/([ぁ-ん一-龥])(?=[ぁ-ん一-龥])/g, "$1\u2060").replace(/・/g, "\u2060・\u2060")).join("\u200b");

  /* r32: y=√(a−x) と逆関数のグラフの間を、x, f(x), f(f(x)), … と階段でたどる。値は整数のまま計算する */
  FIGS.r32 = host => {
    /* v: 整数でたどれた値の列、end: 止まったわけ */
    const walk = (a, x) => { const v = [x]; for (;;) { const t = v[v.length - 1]; if (t > a) return { v, end: "定まらない" }; const r = Math.round(Math.sqrt(a - t)); if (r * r !== a - t) return { v, end: `√${a - t}（整数でない）`, last: Math.sqrt(a - t) }; v.push(r); if (v.indexOf(r) < v.length - 1) return { v, loop: 1 }; } };
    return make(host, { id: "r32", label: "y=√(a−x)とその逆関数のグラフ、直線y=xと、xからfをくり返しほどこす階段の線", h: w => Math.min(w, 400) + 4, state: { a: 7, x: 3 },
      controls: [{ id: "a", label: "a", min: 1, max: 12, step: 1 }, { id: "x", label: "はじめの x", min: -3, max: 12, step: 1, fmt: mi }],
      draw(x, w, h, st, c) {
        const { a } = st, hi = Math.max(2.4, a + 1), lo = Math.min(-1, st.x - .6), S = Math.min(w - 40, h - 38), B = [(w - S) / 2 + 8, 14, S, S], P = plot(B, [lo, hi], [lo, hi]), W = walk(a, st.x), stp = hi - lo > 11 ? 2 : 1;
        for (let n = Math.ceil(lo); n <= hi; n++) { seg(x, P(n, lo), P(n, hi), c.line, n ? .6 : 1.6); seg(x, P(lo, n), P(hi, n), c.line, n ? .6 : 1.6); if (n % stp === 0) { txt(x, mi(n), [P(n, lo)[0], B[1] + S + 12], c.sub, { a: "center", s: 12 }); txt(x, mi(n), [B[0] - 7, P(lo, n)[1]], c.sub, { a: "right", s: 12 }); } }
        clip(x, [B[0] - 8, B[1] - 8, S + 16, S + 16], () => {
          seg(x, P(lo, lo), P(hi, hi), c.sub, 1.2, [5, 5]);
          const F = [], G = []; for (let i = 0; i <= 240; i++) { const t = Math.sqrt(a - lo) * i / 240; F.push(P(a - t * t, t)); G.push(P(t, a - t * t)); }
          path(x, G, c.sub, 2); path(x, F, c.noki, 2.6);
          const v = W.v.concat(W.last === undefined ? [] : [W.last]); let q = P(v[0], v[0]);
          for (let i = 1; i < v.length; i++) { const m = P(v[i - 1], v[i]), n = P(v[i], v[i]); seg(x, q, m, c.red, 2); seg(x, m, n, c.red, 2); dot(x, m, 4.5, c.red); q = n; }
          dot(x, P(v[0], v[0]), 5, c.paper, c.red); });
        txt(x, "y = f(x)", [B[0] + 8, P(0, Math.sqrt(a - lo))[1] - 14], c.noki, { b: 1, s: 13, halo: c.paper });
        { const X = P(Math.sqrt(a - lo - (hi - lo) * .07), 0)[0], L = X + 52 > w; txt(x, "逆関数", [X + (L ? -8 : 8), P(0, lo + (hi - lo) * .07)[1]], c.sub, { a: L ? "right" : "left", b: 1, s: 13, halo: c.paper }); }
      },
      read(st) { const W = walk(st.a, st.x), s = W.v.map(mi).join(" → "); return `a = ${st.a}　${s} → ${W.loop ? "…　整数が続く" : W.end}`; } });
  };
  FIG_TASKS.r32 = ["a = 1 で x を −3 から順に動かし、整数が続く x を探す。そのとき階段の線は、2 つのグラフの共有点のどれを通るか", "a = 6 と a = 12 で x を −3 から順に動かし、整数が続く x を探す。何個あるか"];

  /* g31: 焦点から 120° ずつ離れた 3 本の線分と、長さの和のグラフ */
  FIGS.g31 = host => {
    const r = t => 3 / (2 + Math.cos(t * RAD)), S = t => r(t) + r(t + 120) + r(t + 240);
    return make(host, { id: "g31", label: "楕円の焦点Fから120度ずつ離れた3本の線分と、長さの和のグラフ", h: w => Math.min(w - 20, 380) * .87 + 192, state: { t: 20 },
      controls: [{ id: "t", label: "θ", min: 0, max: 360, step: 1, fmt: v => v + "°" }],
      draw(x, w, h, st, c) {
        const H = h - 192, s = H / 3.7, O = [w / 2, H / 2 + 14], P = (X, Y) => [O[0] + s * X, O[1] - s * Y], F = P(1, 0), E = []; for (let i = 0; i <= 120; i++) E.push(P(2 * Math.cos(TAU * i / 120), Math.sqrt(3) * Math.sin(TAU * i / 120)));
        poly(x, E, c.fill, c.ink, 1.8); seg(x, P(-2.15, 0), P(2.15, 0), c.line, 1.2);
        ["P", "Q", "R"].forEach((n, i) => { const t = st.t + 120 * i, u = [Math.cos(t * RAD), Math.sin(t * RAD)], q = P(1 + r(t) * u[0], r(t) * u[1]), k = i ? c.noki : c.red; seg(x, F, q, k, 2.6); dot(x, q, 5, k, c.paper); txt(x, n, [q[0] + 13 * u[0], q[1] - 13 * u[1]], k, { a: "center", b: 1, s: 15, halo: c.paper }); });
        dot(x, F, 4.5, c.ink); { const g = (st.t + 60) * RAD; txt(x, "F", [F[0] + 15 * Math.cos(g), F[1] - 15 * Math.sin(g)], c.ink, { a: "center", b: 1, s: 14, halo: c.paper }); }
        const B = [40, H + 62, w - 56, 96], G = plot(B, [0, 360], [4.35, 5.55]);
        txt(x, "FP + FQ + FR", [B[0] - 28, B[1] - 16], c.sub, { s: 13 });
        [[5, "5"], [5.5, "5.5"], [4.5, "4.5"]].forEach(([v, l], i) => { seg(x, G(0, v), G(360, v), i === 2 ? c.sub : c.line, 1, i === 2 ? [5, 5] : []); txt(x, l, [B[0] - 6, G(0, v)[1]], c.sub, { a: "right", s: 12 }); });
        [0, 60, 120, 180, 240, 300, 360].forEach(t => { seg(x, G(t, 4.35), G(t, 4.41), c.sub, 1); txt(x, t + "°", [G(t, 0)[0], B[1] + B[3] + 13], c.sub, { a: "center", s: 12 }); });
        path(x, curve(G, S, 0, 360, [4, 6]), c.ink, 2); dot(x, G(st.t, S(st.t)), 5.5, c.red, c.paper);
      },
      read(st) { const v = [0, 120, 240].map(k => r(st.t + k)); return nb(`FP = ${f(v[0])}、|FQ = ${f(v[1])}、|FR = ${f(v[2])}`); } });
  };
  FIG_TASKS.g31 = ["θ を動かし、和がいちばん大きい向きと小さい向きを探す。そのとき、長さが等しい線分は何本あるか", "和のグラフが、点線の 4.5 まで下がらないことを見る。3 本の長さがすべて等しくなる θ はあるか"];

  /* g32: 円に内接する三角形。P をドラッグし、3 つの積を比べる。P は重心座標で持つ */
  FIGS.g32 = host => {
    const geo = st => { const C = 180 - st.A - st.B, pt = d => [Math.cos(d * RAD), Math.sin(d * RAD)], s = -90 - st.A, b = pt(s), c = pt(s + 2 * st.A), a = pt(s + 2 * st.A + 2 * st.B), V = [a, b, c];
      const T = [st.A, st.B, C].map(d => Math.tan(d * RAD)), sum = T[0] + T[1] + T[2], m = st.orth ? T.map(t => t / sum) : st.m, comb = q => [0, 1].map(i => q[0] * a[i] + q[1] * b[i] + q[2] * c[i]);
      const p = comb(m), ft = [0, 1, 2].map(i => { const q = m.map((v, j) => j === i ? 0 : v / (1 - m[i])); return comb(q); }), L = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]);
      return { V, p, ft, C, k: [0, 1, 2].map(i => L(V[i], p) * L(p, ft[i])), op: L(p, [0, 0]) }; };
    const lay = (w, h) => { const R = Math.min((w - 60) / 2, 150); return { R, O: [w / 2, h / 2] }; };
    const cc = (a, b, c) => { const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])), q = v => v[0] * v[0] + v[1] * v[1], o = [(q(a) * (b[1] - c[1]) + q(b) * (c[1] - a[1]) + q(c) * (a[1] - b[1])) / d, (q(a) * (c[0] - b[0]) + q(b) * (a[0] - c[0]) + q(c) * (b[0] - a[0])) / d]; return [o, Math.hypot(a[0] - o[0], a[1] - o[1])]; };
    return make(host, { id: "g32", label: "半径1の円に内接する三角形と内部の点P。3頂点からPを通る線分を引き、3つの積を比べる", h: w => 2 * Math.min((w - 60) / 2, 150) + 56, state: { A: 54, B: 58, m: [.42, .22, .36], orth: 0 },
      controls: [{ id: "A", label: "角 A", min: 50, max: 75, step: 1, fmt: v => v + "°" }, { id: "B", label: "角 B", min: 50, max: 75, step: 1, fmt: v => v + "°" }, { type: "button", label: "3 つの積をそろえる", act: st => { st.orth = 1; } }],
      drag(st, e) { const { R, O } = lay(e.w, e.h), g = geo(st), [a, b, c] = g.V, X = (e.x - O[0]) / R, Y = (O[1] - e.y) / R, D = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]), n = ((X - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y - a[1])) / D, l = ((b[0] - a[0]) * (Y - a[1]) - (X - a[0]) * (b[1] - a[1])) / D;
        const q = [1 - n - l, n, l].map(v => Math.max(.04, v)), s = q[0] + q[1] + q[2]; st.m = q.map(v => v / s); st.orth = 0; },
      draw(x, w, h, st, c) {
        const { R, O } = lay(w, h), g = geo(st), T = p => [O[0] + R * p[0], O[1] - R * p[1]], V = g.V.map(T), D = g.ft.map(T), p = T(g.p);
        const ring = (o, r, col, lw, dash) => { x.setLineDash(dash || []); x.beginPath(); x.arc(o[0], o[1], r, 0, TAU); x.strokeStyle = col; x.lineWidth = lw; x.stroke(); x.setLineDash([]); };
        poly(x, V, c.fill); ring(O, R, c.sub, 1.4);
        { const [o, r] = cc(g.V[0], g.V[1], g.ft[0]); clip(x, [0, 0, w, h], () => ring(T(o), r * R, c.noki, 1.4, [5, 5])); }
        poly(x, V, null, c.ink, 2); V.forEach((v, i) => seg(x, v, D[i], c.noki, 1.8)); seg(x, O, p, c.red, 2.4);
        const out = (q, s, col, d, z) => { const l = Math.hypot(q[0] - O[0], q[1] - O[1]) || 1; txt(x, s, [q[0] + d * (q[0] - O[0]) / l, q[1] + d * (q[1] - O[1]) / l], col, { a: "center", b: 1, s: z, halo: c.paper }); };
        V.forEach((v, i) => out(v, "ABC"[i], c.ink, 14, 15)); D.forEach((d, i) => { dot(x, d, 3.6, c.noki); out(d, "DEF"[i], c.noki, 13, 13); });
        dot(x, O, 3.6, c.ink); dot(x, p, 6, c.red, c.paper); const up = p[1] <= O[1]; txt(x, "P", [p[0] + 12, p[1] + (up ? -11 : 12)], c.red, { a: "center", b: 1, s: 15, halo: c.paper }); txt(x, "O", [O[0] - 11, O[1] + (up ? 11 : -11)], c.ink, { a: "center", b: 1, s: 14, halo: c.paper });
      },
      read(st) { const g = geo(st), [i, j, k] = g.k; return Math.max(i, j, k) - Math.min(i, j, k) < 1e-9 ? nb(`3 つの積はどれも k = ${f(i)}|　OP = ${f(g.op)}`) : nb(`AP・PD = ${f(i)}、|BP・PE = ${f(j)}、|CP・PF = ${f(k)}|　OP = ${f(g.op)}`); } });
  };
  FIG_TASKS.g32 = ["P を指で動かし、3 つの積がそろう位置を探す。点線は 3 点 A, B, D を通る円。E がこの円にのるのは、どの 2 つの積が等しいときか", "ボタンで 3 つの積をそろえてから、角 A, B を動かす。P はどんな点に見えるか。k が大きくなると、OP はどう変わるか"];

  PROBLEMS.push(
{ id: "r32", field: "式と論証", title: "何回ほどこしても整数になる関数", scope: "理系", min: 30, lv: 3, fig: "r32",
  st: R`$a$ を正の整数とし、関数 $f(x)=\sqrt{a-x}\ (x\le a)$ を考える。実数 $x$ に対し、$f_1(x)=f(x),$ $f_{n+1}(x)=f(f_n(x))$ $(n=1,2,3,\dots)$ と定める。すべての正の整数 $n$ に対して $f_n(x)$ の値が定まり、それが整数となるような $a,\ x$ の組 $(a,\ x)$ をすべて求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$f$ を 2 回続けると増加関数になることに注目し、1 つおきの値 $x,$ $f_2(x),$ $f_4(x),$ $\cdots$ の大小を追う`, ok: 1, why: R`1 つおきの値は、増え続けるか、減り続けるか、ずっと同じかのどれかです。どの値も整数で、しかも範囲が限られているので、初めの 2 つは起こりません。` },
    { t: R`$f(x)=x$ なら値はずっと変わらないので、この方程式が整数の解をもつ $a$ を求め、その解を $x$ として答える`, c: "case", why: R`たしかに条件をみたす組です。ただし、値が変わりながら整数であり続ける場合が残ります。$a=1,\ x=0$ では、値は $1,0,1,0,\cdots$ となります。` },
    { t: R`$n\to\infty$ のときの $f_n(x)$ の極限値 $\alpha$ を $\alpha=\sqrt{a-\alpha}$ から求め、$\alpha$ が整数になる $a$ を答える`, c: "lim", why: R`極限値があることを、まだ示していません。$a=1,\ x=0$ では $1,0,1,0,\cdots$ と振動し、極限はありません。` },
    { t: R`$f_2(x),$ $f_3(x),$ $\cdots$ を $x$ の式で書き、いちばん外の根号の中が平方数になる条件を、$n$ ごとに順に調べる`, c: "recur", why: R`根号が重なっていくので、式は書けても条件をまとめられません。次の値は、いまの値だけで決まります。そこで、となりの値との関係だけを使います。` } ] },
  key: { q: R`$x_0=x,\ x_n=f_n(x)$ とおく。$x_0<x_2$ であるとき、続く値の大小として正しいものは？`, opts: [
    { t: R`$x_1>x_3$ かつ $x_2<x_4$`, ok: 1, why: R`$f$ は減少関数なので、1 回ほどこすたびに不等号の向きが変わります。2 回で元の向きに戻ります。` },
    { t: R`$x_1<x_3$ かつ $x_2<x_4$`, c: "alg", why: R`$x_0<x_2$ なら $a-x_0>a-x_2$ です。根号をとっても向きは同じなので、$x_1>x_3$ です。` },
    { t: R`$x_1>x_3$ かつ $x_2>x_4$`, c: "alg", why: R`$x_1>x_3$ までは正しい。もう一度 $f$ をほどこすと、向きがまた変わって $x_2<x_4$ です。` },
    { t: R`$x_1<x_3$ かつ $x_2>x_4$`, c: "trans", why: R`2 つとも逆です。$f(x)=\sqrt{a-x}$ は、$x$ が大きいほど値が小さくなります。` } ] },
  calc: [
    { q: R`$a=30$ のとき、条件をみたす $x$ の値は？`, ans: "5", hint: R`$a\ge2$ では、$f(x)=x$ をみたす整数 $x$ だけが残ります。$x\ge0$ に注意しましょう。`,
      traps: [["-6", R`$x^2+x=30$ の負の解です。$f(x)\ge0$ なので、$f(x)=x$ の解にはなりません。$f(-6)=6,\ f(6)=\sqrt{24}$ です。`, "dom"], [["5", "-6"], R`$-6$ は、両辺を 2 乗したときに入った値です。$f(-6)=6$ で、次の $f(6)=\sqrt{24}$ は整数ではありません。`, "dom"], ["6", R`$x^2-x=30$ としていませんか。$x=\sqrt{30-x}$ を 2 乗すると $x^2=30-x$ です。`, "alg"], ["29", R`$f(29)=1$ は整数ですが、その次は $f(1)=\sqrt{29}$ です。すべての $n$ で整数になる必要があります。`, "nec"]], after: R`$x^2+x-30=(x-5)(x+6)$ です。$f(5)=\sqrt{25}=5$ で、値はずっと 5 です。` },
    { q: R`$a=1$ のとき、条件をみたす $x$ の値をすべて答えよ。`, ans: ["0", "1"], hint: R`$f(x)=\sqrt{1-x}$ に、整数をいくつか入れて、値を追ってみましょう。`,
      traps: [["0", R`$f(1)=0,\ f(0)=1$ なので、$x=1$ から始めても整数が続きます。`, "case"], ["1", R`$f(0)=1,\ f(1)=0$ なので、$x=0$ から始めても整数が続きます。`, "case"], [["-3", "0", "1"], R`$f(-3)=2$ は整数ですが、$2>a$ なので $f(2)$ は定まりません。`, "dom"], ["(sqrt(5)-1)/2", R`$f(x)=x$ の解です。値は変わりませんが、整数ではありません。`, "trans"]], after: R`$0\to1\to0\to1\to\cdots$ と、2 つの値を行き来します。` },
    { q: R`$1\le a\le1000$ の範囲で、条件をみたす組 $(a,\ x)$ は全部で何組か。`, ans: "33", hint: R`$a=m(m+1),\ x=m$ の形の組と、$a=1$ の組を合わせます。`,
      traps: [["31", R`$m(m+1)\le1000$ をみたす正の整数 $m$ の個数です。$a=1$ の組が落ちています。`, "case"], ["32", R`$a=1$ の組を 1 つだけ数えていませんか。$x=0$ と $x=1$ の 2 組があります。`, "case"], ["34", R`$m=0$ を入れていませんか。そのとき $a=0$ で、$a$ が正の整数であることに合いません。`, "init"]], after: R`$31\cdot32=992,\ 32\cdot33=1056$ なので、$m=1,2,\cdots,31$ の 31 組です。これに $(1,\ 0)$ と $(1,\ 1)$ を加えて 33 組です。` } ],
  hole: { lines: [
    { t: R`$x_0=x,\ x_n=f_n(x)$ とおく。$n\ge1$ のとき、$x_n$ は 0 以上の整数である。また $x_1^2=a-x_0$ だから、$x_0=a-x_1^2$ も整数である。すべての $n$ で $f(x_n)$ が定まるから、$x_n\le a$ である。`, why: R`根号の値は 0 以上です。$x$ は実数としか書かれていませんが、$x_1$ が整数であることから整数とわかります。` },
    { t: R`$f$ は減少関数だから、$x_0<x_2$ ならば $x_1>x_3$、さらに $x_2<x_4$ となる。これをくり返すと、$x_0<x_2<x_4<\cdots$ となる。`, why: "減少関数を 1 回ほどこすごとに、大小が入れかわります。2 回で元の向きに戻ります。" },
    { t: R`$a$ 以下の整数が限りなく増え続けることはないから、$x_0<x_2$ ではない。同じように、$x_0>x_2$ とすると、$x_2>x_4>x_6>\cdots$ という 0 以上の整数の列が限りなく続くことになり、これも起こらない。よって $x_2=x_0$ である。`, why: R`減るほうの列では、$x_0$ が負かもしれないので、0 以上とわかっている $x_2$ から先を見ています。` },
    { t: R`$f(x_0)=x_1,\ f(x_1)=x_2=x_0$ であり、あとの式は $x_1=f^{-1}(x_0)$ を表す。したがって、点 $(x_0,\ x_1)$ は、$y=f(x)$ のグラフと $y=f^{-1}(x)$ のグラフの共有点である。`, why: R`減少関数なので逆関数があります。$f(p)=q$ と $f^{-1}(q)=p$ は同じことを表します。` },
    { t: R`$y=f(x)$ のグラフと $y=f^{-1}(x)$ のグラフは、直線 $y=x$ に関して対称である。だから、2 つのグラフの共有点は直線 $y=x$ の上にあり、$x_1=x_0$ である。`, bad: 1 },
    { t: R`$x_1=x_0=m$ とおくと、$m$ は 0 以上の整数で、$m^2=a-m$ より $a=m(m+1)$ である。$a>0$ だから $m\ge1$ である。逆に、$a=m(m+1)$ のとき $f(m)=\sqrt{m^2}=m$ だから、$x=m$ は条件をみたす。`, why: R`$m\ge0$ なので $\sqrt{m^2}=m$ です。値がずっと $m$ のままなので、すべての $n$ で整数です。` } ],
    c: "ground", fix: R`対称な 2 つのグラフは、$y=x$ の上にない共有点を、対でもつことがあります。$a=1$ では、点 $(0,\ 1)$ と点 $(1,\ 0)$ がそうです。$f$ が増加関数なら共有点は $y=x$ の上だけですが、この $f$ は減少関数です。$x_1^2=a-x_0$ と $x_0^2=a-x_1$ の差をとり、$(x_1-x_0)(x_1+x_0-1)=0$ とします。すると、$x_1+x_0=1$ の場合から $(a,\ x)=(1,\ 0),$ $(1,\ 1)$ が出ます。` },
  model: [
    R`$(a,\ x)$ が条件をみたすとし、$x_0=x,\ x_n=f_n(x)\ (n\ge1)$ とおく。$x_{n+1}=\sqrt{a-x_n}$ だから、$x_{n+1}^2=a-x_n$ …① が $n\ge0$ で成り立つ。$n\ge1$ のとき $x_n$ は 0 以上の整数であり、①より $x_0=a-x_1^2$ も整数である。また、$f(x_n)$ が定まるから $x_n\le a\ (n\ge0)$ である。`,
    R`**$x_2=x_0$ であること** $f(x)=\sqrt{a-x}$ は $x\le a$ で減少するから、$x_n<x_{n+2}$ ならば $x_{n+1}>x_{n+3}$ であり、さらに $x_{n+2}<x_{n+4}$ である。不等号の向きをすべて逆にしても、同じことがいえる。`,
    R`$x_0<x_2$ とすると、これをくり返して $x_0<x_2<x_4<\cdots$ となる。しかし、これらはすべて $a$ 以下の整数だから、限りなく増え続けることはできず、矛盾する。$x_0>x_2$ とすると、$x_2>x_4>x_6>\cdots$ となる。しかし、これらはすべて 0 以上の整数だから、限りなく減り続けることはできず、矛盾する。よって $x_2=x_0$ である。`,
    R`このとき $x_0=x_2\ge0$ で、①より $x_1^2=a-x_0$ …②、$x_0^2=x_2^2=a-x_1$ …③。②から③を引くと $x_1^2-x_0^2=x_1-x_0$、すなわち $(x_1-x_0)(x_1+x_0-1)=0$ である。`,
    R`**(i) $x_1=x_0$ のとき** $x_0=m$ とおくと $m$ は 0 以上の整数で、②より $a=m^2+m=m(m+1)$。$a>0$ より $m\ge1$ である。`,
    R`**(ii) $x_1+x_0=1$ のとき** $x_0,\ x_1$ は 0 以上の整数だから、$(x_0,\ x_1)=(0,\ 1),\ (1,\ 0)$ である。②より、どちらの場合も $a=x_1^2+x_0=1$ である。`,
    R`**逆の確認** $m$ を正の整数とし、$a=m(m+1),\ x=m$ とすると、$f(m)=\sqrt{m^2}=m$ だから、すべての $n$ で $f_n(x)=m$ となり、条件をみたす。$a=1$ のとき、$f(0)=1,\ f(1)=0$ だから、$x=0$ でも $x=1$ でも $f_n(x)$ は 0 と 1 を交互にとり、条件をみたす。`,
    R`以上より、求める組は $(a,\ x)=(1,\ 0),\ (1,\ 1)$ および $(m(m+1),\ m)$（$m$ は正の整数）である。` ],
  note: R`別解：①から $|x_n-x_{n+1}|=|x_{n+1}-x_{n+2}|\,(x_{n+1}+x_{n+2})$ が出ます。$a>0$ なので $x_{n+1}$ と $x_{n+2}$ がともに 0 になることはなく、かっこの中は 1 以上です。よって、となりの差の絶対値は増えない整数の列で、いつかは一定になります。その値が 0 なら、さかのぼって $x_0=x_1$ です。0 でなければ、そこから先は $x_{n+1}+x_{n+2}=1$ で、$a=1$ となります。` },

{ id: "g31", field: "平面図形", title: "焦点から 120° ずつ引いた 3 本の線分", scope: "理系", min: 25, lv: 2, fig: "g31",
  st: R`楕円 $\dfrac{x^2}4+\dfrac{y^2}3=1$ の焦点の 1 つを F とする。この楕円の上の 3 点 P, Q, R が、$\angle PFQ=\angle QFR=\angle RFP=120^\circ$ をみたしながら動くとき、$FP+FQ+FR$ の最大値と最小値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`F を極とする極座標をとり、3 つの長さを、F から見た P の向き $\theta$ だけで表す`, ok: 1, why: R`条件の角は F のまわりの角です。F を極にとると、Q と R の向きは $\theta$ に $120^\circ,\ 240^\circ$ を足すだけになります。` },
    { t: R`P を $(2\cos t,\ \sqrt3\sin t)$ とおき、Q と R は $t$ を $120^\circ$ ずつずらした点とする`, c: "trans", why: R`$t$ は F から見た角ではありません。$t$ を $120^\circ$ ずつずらしても、$\angle PFQ$ は $120^\circ$ になりません。` },
    { t: R`3 つの長さの逆数の和が一定であることを使い、3 つの長さが等しいときを最小とする`, c: "eq", why: R`逆数の和が一定なのは正しい。しかし、F から等しい距離にある楕円上の点は 2 個までなので、3 つの長さは等しくなれません。` },
    { t: R`図形の対称性から、P が長軸の上にあるときの 2 つの値を、最大値と最小値とする`, c: "ground", why: R`候補の見つけ方としてはよく、値も合います。ただし、ほかの向きで和がもっと大きく、または小さくならないことを示す必要があります。` } ] },
  key: { q: R`F を $(1,\ 0)$ とし、F から P へ向かう半直線が $x$ 軸の正の向きとなす角を $\theta$ とする。$FP$ は？`, opts: [
    { t: R`$\dfrac3{2+\cos\theta}$`, ok: 1, why: R`P の $x$ 座標を $x$ とすると $FP=2-\dfrac x2$ で、$x=1+FP\cos\theta$ です。$\theta=0^\circ$ で 1、$180^\circ$ で 3 となり、図と合います。` },
    { t: R`$\dfrac3{2-\cos\theta}$`, c: "alg", why: R`$\theta=0^\circ$ のとき P は $(2,\ 0)$ で、$FP=1$ のはずです。この式では 3 になります。もう 1 つの焦点 $(-1,\ 0)$ から測ったときの式です。` },
    { t: R`$\dfrac3{1+\cos\theta}$`, c: "alg", why: R`$\theta=180^\circ$ で分母が 0 になります。$FP\left(1+\dfrac{\cos\theta}2\right)=\dfrac32$ の両辺を 2 倍するとき、かっこの中の 1 も 2 倍します。` },
    { t: R`$2-\dfrac{\cos\theta}2$`, c: "trans", why: R`$FP=2-\dfrac x2$ の $x$ に $\cos\theta$ を入れた式です。P の $x$ 座標は $\cos\theta$ ではなく、$1+FP\cos\theta$ です。` } ] },
  calc: [
    { q: R`F から見た P の向き $\theta$ がどうであっても、$\dfrac1{FP}+\dfrac1{FQ}+\dfrac1{FR}$ の値は一定である。その値は？`, ans: "2", hint: R`$\dfrac1{FP}=\dfrac{2+\cos\theta}3$ です。3 つの向きの余弦の和を考えます。`,
      traps: [["3", R`$\theta=0^\circ$ のときの $\dfrac1{FP}=1$ を 3 倍していませんか。Q, R の向きでは $\cos120^\circ=-\dfrac12$ です。`, "trans"], ["2/3", R`それは $\dfrac{2+\cos\theta}3$ のうち、$\theta$ によらない部分の 1 つ分です。3 本分を足します。`, "alg"], ["6", R`分母の 3 で割り忘れています。$\dfrac{2+2+2}3$ です。`, "alg"]], after: R`$120^\circ$ ずつ離れた 3 つの向きの余弦の和は 0 なので、$\dfrac{6+0}3=2$ です。` },
    { q: R`$\cos\theta$ と $\cos(\theta+120^\circ)$ と $\cos(\theta+240^\circ)$ の積は、$k\cos3\theta$ と表される。$k$ の値は？`, ans: "1/4", hint: R`あとの 2 つの積は $\cos^2\theta-\dfrac34$ です。3 倍角の公式と比べます。`,
      traps: [["-1/4", R`$\theta=0^\circ$ のとき、積は $1\cdot\left(-\dfrac12\right)\cdot\left(-\dfrac12\right)=\dfrac14$ で、正です。`, "alg"], ["4", R`$\cos3\theta=4\cos^3\theta-3\cos\theta$ なので、積のほうが $\cos3\theta$ の 4 分の 1 です。`, "alg"], ["1/2", R`積を和に直すときの $\dfrac12$ は、2 回出てきます。`, "alg"]], after: R`$\cos\theta\left(\cos^2\theta-\dfrac34\right)=\dfrac14(4\cos^3\theta-3\cos\theta)=\dfrac14\cos3\theta$ です。` },
    { q: R`$FP+FQ+FR$ の最小値と最大値を、小さい順に答えよ。`, ans: ["5", "27/5"], hint: R`通分すると、分子は一定で、分母だけが $\cos3\theta$ をふくみます。`,
      traps: [[["9/2", "27/5"], R`$\dfrac92$ は、3 つの長さがすべて等しいとしたときの値です。逆数の和が 2 でも、この楕円では 3 つは等しくなれません。`, "eq"], [["51/13", "153/37"], R`3 つの余弦から 2 つずつとった積の和を $+\dfrac34$ としていませんか。正しくは $-\dfrac34$ です。`, "alg"], ["6", R`楕円の媒介変数 $t$ を $120^\circ$ ずつずらした計算です。$FP=2-\cos t$ の和はいつも 6 ですが、F から見た角が $120^\circ$ になっていません。`, "trans"]], after: R`$\dfrac{135}{26+\cos3\theta}$ で、$\cos3\theta=1$ のとき 5、$\cos3\theta=-1$ のとき $\dfrac{27}5$ です。` } ],
  hole: { lines: [
    { t: R`楕円は $y$ 軸に関して対称だから、F を $(1,\ 0)$ としてよい。P$(x,\ y)$ について、$FP^2=(x-1)^2+3-\dfrac{3x^2}4=\left(2-\dfrac x2\right)^2$ であり、$x\le2$ だから $FP=2-\dfrac x2$ である。`, why: R`$4-3=1$ なので、焦点は $(\pm1,\ 0)$ です。$2-\dfrac x2>0$ を確かめてから、2 乗をはずしています。` },
    { t: R`F から見た P の向きを $\theta$ とすると、$x=1+FP\cos\theta$ だから、$FP=\dfrac3{2+\cos\theta}$ である。Q と R の向きは $\theta+120^\circ$ と $\theta+240^\circ$ としてよい。`, why: "Q と R は、逆の順に並んでいても、名前を入れかえれば同じです。和は変わりません。" },
    { t: R`$FP+FQ+FR$ を $S(\theta)$ とおく。3 つの向きは、$\theta$ を $120^\circ$ 増やすと入れかわるだけだから、$S(\theta+120^\circ)=S(\theta)$ である。また、楕円は $x$ 軸に関して対称だから、$S(-\theta)=S(\theta)$ である。`, why: R`$S(-\theta)$ は、図を $x$ 軸で折り返したときの和です。式で $\cos(-\theta)=\cos\theta$ を使っても確かめられます。` },
    { t: R`この 2 つの式から、$S(\theta)$ は $0^\circ\le\theta\le60^\circ$ の範囲で調べればよい。`, why: R`$S(120^\circ-\theta)=S(-\theta)=S(\theta)$ なので、$60^\circ$ から $120^\circ$ までは、$0^\circ$ から $60^\circ$ までを折り返したものです。` },
    { t: R`$S(\theta)$ は、$\theta=0^\circ$ と $\theta=60^\circ$ のどちらの向きについても対称である。だから、$S(\theta)$ は、この 2 つの向きで最大値と最小値をとる。`, bad: 1 },
    { t: R`$S(0^\circ)=1+2+2=5$ であり、$S(60^\circ)=\dfrac65+3+\dfrac65=\dfrac{27}5$ である。`, why: R`$\theta=0^\circ$ では向きが $0^\circ,120^\circ,240^\circ$、$\theta=60^\circ$ では $60^\circ,180^\circ,300^\circ$ です。$\dfrac3{2+\cos\theta}$ に入れた値です。` } ],
    c: "ground", fix: R`対称であることから分かるのは、$0^\circ$ と $60^\circ$ のまわりで左右の値が同じになることだけです。その間に、もっと大きい値や小さい値がないとは言えません。通分して $S(\theta)=\dfrac{135}{26+\cos3\theta}$ と直すと、$-1\le\cos3\theta\le1$ から、最小値 5 と最大値 $\dfrac{27}5$ が確かに言えます。` },
  model: [
    R`$4-3=1$ より、焦点は $(1,\ 0),\ (-1,\ 0)$ である。楕円は $y$ 軸に関して対称だから、F$(1,\ 0)$ としてよい。`,
    R`P$(x,\ y)$ とすると、$y^2=3-\dfrac34x^2$ より $FP^2=(x-1)^2+y^2=\dfrac{x^2}4-2x+4=\left(2-\dfrac x2\right)^2$。$x\le2$ だから $FP=2-\dfrac x2$ …① である。`,
    R`半直線 FP が $x$ 軸の正の向きとなす角を $\theta$ とすると、$x=1+FP\cos\theta$。①に代入して $FP=\dfrac32-\dfrac{\cos\theta}2FP$、すなわち $FP=\dfrac3{2+\cos\theta}$ である。`,
    R`条件より、半直線 FQ, FR の向きは $\theta+120^\circ,\ \theta+240^\circ$ のどちらか一方ずつである。どちらがどちらでも和は同じである。F は楕円の内部にあるから、どの向きにも楕円上の点がただ 1 つあり、$\theta$ はすべての値をとる。`,
    R`$c_1=\cos\theta,$ $c_2=\cos(\theta+120^\circ),$ $c_3=\cos(\theta+240^\circ)$ とおく。$c_3=\cos(\theta-120^\circ)$ と見て、加法定理より $c_2+c_3=2\cos\theta\cos120^\circ=-\cos\theta$、$c_2c_3=\dfrac14\cos^2\theta-\dfrac34\sin^2\theta=\cos^2\theta-\dfrac34$ である。`,
    R`よって $c_1+c_2+c_3=0$、$c_1c_2+c_2c_3+c_3c_1=c_1(c_2+c_3)+c_2c_3=-\dfrac34$、$c_1c_2c_3=\cos^3\theta-\dfrac34\cos\theta=\dfrac14\cos3\theta$ である。`,
    R`$FP+FQ+FR$ を通分する。分子は、$(2+c_1)(2+c_2)$ などの 3 つの積の和の 3 倍で、$3\left(12+4\cdot0-\dfrac34\right)=\dfrac{135}4$ である。分母は $(2+c_1)(2+c_2)(2+c_3)=8+4\cdot0+2\left(-\dfrac34\right)+\dfrac14\cos3\theta=\dfrac{26+\cos3\theta}4$ である。`,
    R`したがって $FP+FQ+FR=\dfrac{135}{26+\cos3\theta}$。$\theta$ がすべての値をとるとき、$\cos3\theta$ は $-1$ 以上 $1$ 以下のすべての値をとる。よって、$\cos3\theta=-1$（たとえば $\theta=180^\circ$）のとき最大値 $\dfrac{135}{25}=\dfrac{27}5$、$\cos3\theta=1$（たとえば $\theta=0^\circ$）のとき最小値 $\dfrac{135}{27}=5$ をとる。` ],
  note: R`逆数の和が 2 で一定なので、相加平均と調和平均の関係から $FP+FQ+FR\ge\dfrac92$ が出ます。正しい不等式ですが、等号は 3 つの長さが等しいときだけ成り立ちます。$FP=2-\dfrac x2$ なので、長さが等しい点は $x$ 座標も等しく、楕円上には 2 個までしかありません。だから $\dfrac92$ は最小値になりません。` },

{ id: "g32", field: "平面図形", title: "3 つの積が等しい点と円の中心", scope: "文理共通", min: 30, lv: 3, fig: "g32",
  st: R`点 O を中心とする半径 1 の円に内接する三角形 ABC がある。三角形 ABC の内部の点 P に対し、直線 AP と辺 BC の交点を D、直線 BP と辺 CA の交点を E、直線 CP と辺 AB の交点を F とすると、$AP\cdot PD=BP\cdot PE=CP\cdot PF=k$ が成り立った。線分 OP の長さを $k$ を用いて表せ。ただし、P と O が一致するときは $OP=0$ とする。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`等しい積の条件を角の条件に直し、等しい角をたどって、P がどんな点かを決める`, ok: 1, why: R`線分どうしが P で交わっていて、積が等しい。この形は、方べきの定理の逆が使える形です。円が見つかれば、長さの条件が角の条件に変わります。` },
    { t: R`正三角形と、ある二等辺三角形で $k$ と $OP$ の値を計算し、両方に合う式を答えとする`, c: "ground", why: R`式を予想する助けにはなります。しかし、合う式はいくつも作れるので、すべての三角形で成り立つことの証明が要ります。` },
    { t: R`D, E, F を各辺の中点と見て、P を重心とし、$OP$ を 3 辺の長さで表してから $k$ に直す`, c: "ground", why: R`重心では、3 つの積はそれぞれの中線の長さの 2 乗の $\dfrac29$ 倍です。3 つが等しくなるのは、正三角形のときだけです。` },
    { t: R`O を原点とし、A, B, C, P の座標を文字でおいて、3 つの積を座標で表した連立方程式を解く`, c: "fix", why: "間違いではありませんが、D, E, F の座標が複雑な分数になり、遠回りです。まず条件を図形の言葉に直しましょう。" } ] },
  key: { q: R`条件 $AP\cdot PD=BP\cdot PE$ から、つねに言えることは？`, opts: [
    { t: "4 点 A, B, D, E は同じ円の上にある", ok: 1, why: R`線分 AD と BE が P で交わり、$AP\cdot PD=BP\cdot PE$ なので、方べきの定理の逆が使えます。ほかの 2 組の積からも、同じように円が見つかります。` },
    { t: "4 点 A, B, D, P は同じ円の上にある", c: "trans", why: "3 点 A, P, D は一直線の上にあるので、この 3 点を通る円はありません。円の上にあるのは、P で交わる 2 本の線分の両端です。" },
    { t: "直線 AB と直線 DE は平行である", c: "alg", why: R`平行になるのは、比について $AP:PD=BP:PE$ が成り立つときです。いま等しいのは積です。` },
    { t: "三角形 PAB と三角形 PDE の面積は等しい", c: "alg", why: R`面積の比は $AP\cdot BP$ と $PD\cdot PE$ の比です。いま等しいのは $AP\cdot PD$ と $BP\cdot PE$ で、組み合わせが違います。` } ] },
  calc: [
    { q: R`条件をみたす三角形で $\angle BAC=70^\circ$ のとき、$\angle BPC$ は何度か。`, ans: "110", hint: R`$\angle ADB,\ \angle AEB,\ \angle CFA$ が何度になるかを、先に決めましょう。`,
      traps: [["140", R`それは P が O と一致するときの値です。中心角は円周角の 2 倍ですが、P が中心とは限りません。`, "ground"], ["125", R`それは P が内心のときの値 $90^\circ+\dfrac{70^\circ}2$ です。P が角の二等分線の上にあるとは言えません。`, "ground"]], after: R`$\angle AFP=\angle AEP=90^\circ$ なので、四角形 AFPE の残りの角は $\angle FPE=180^\circ-70^\circ$ です。$\angle BPC$ はその対頂角です。` },
    { q: R`$OP=\dfrac12$ のとき、$k$ の値は？`, ans: "3/8", hint: R`P は垂心です。直線 AP と円の、A と異なる交点を K とすると、$PK=2PD$ です。O と P を通る直径でも、方べきの定理を使います。`,
      traps: [["3/4", R`それは $AP\cdot PK$ の値です。$k=AP\cdot PD$ は、その半分です。`, "trans"], ["1/4", R`$1-OP$ を 2 で割っていませんか。直径の 2 つの部分は $1-OP$ と $1+OP$ なので、積は $1-OP^2$ です。`, "alg"]], after: R`$2k=\left(1-\dfrac12\right)\left(1+\dfrac12\right)=\dfrac34$ です。` },
    { q: R`条件をみたす三角形が $AB=AC,\ \cos\angle BAC=\dfrac13$ であるとき、$OP$ の長さは？`, ans: "1/3", hint: R`$\angle BAC=A$ とすると、垂心 P について $AP=2\cos A$ です。O は直線 AP の上にあります。`,
      traps: [["2/3", R`それは AP の長さです。$AO=1$ なので、$OP=1-\dfrac23$ です。`, "trans"], ["sqrt(5)/3", R`$k=\dfrac49$ は合っていますが、$OP^2=1-k$ としていませんか。$AP\cdot PK=2k$ です。`, "trans"], ["1/9", R`それは $OP^2=1-2k$ の値です。平方根をとります。`, "alg"]], after: R`$\angle BAC=A,$ $\angle ACB=C$ とします。直角三角形 AEP で $\angle PAE=90^\circ-C$ なので、$AP=\dfrac{AE}{\sin C}=\dfrac{AB\cos A}{\sin C}$ です。正弦定理の $AB=2\sin C$ から、$AP=2\cos A=\dfrac23$ となります。$AD=1+\cos A=\dfrac43$ なので、$PD=\dfrac23$、$k=\dfrac49$ です。$\sqrt{1-\dfrac89}=\dfrac13$ と一致します。` } ],
  hole: { lines: [
    { t: R`線分 AD と線分 BE は P で交わり、$AP\cdot PD=BP\cdot PE$ だから、方べきの定理の逆により、4 点 A, B, D, E は同じ円の上にある。同じように、B, C, E, F も、C, A, F, D も、それぞれ同じ円の上にある。`, why: "P は三角形の内部の点なので、D, E, F は辺の途中にあり、線分どうしが P で交わります。" },
    { t: R`$\angle ADB=\theta$ とおく。円周角の定理より $\angle AEB=\theta,$ $\angle BFC=\angle BEC=180^\circ-\theta$ である。よって $\angle CFA=180^\circ-\angle BFC=\theta$ である。`, why: "D と E は直線 AB の同じ側、E と F は直線 BC の同じ側にあるので、円周角の定理が使えます。" },
    { t: R`四角形 AFPE で、向かい合う角は $\angle AFP=\angle CFA=\theta$ と $\angle AEP=\angle AEB=\theta$ である。向かい合う角の和は $180^\circ$ だから、$\theta=90^\circ$ である。`, bad: 1 },
    { t: R`よって $\angle ADB=\angle AEB=\angle CFA=90^\circ$ で、P は三角形 ABC の垂心である。直線 AP と円の、A と異なる交点を K とすると、$\angle KBD=\angle KAC=90^\circ-\angle ACB=\angle PBD$ だから、直角三角形 BDK と BDP は合同で、$PK=2PD$ である。`, why: R`弧 KC の円周角が等しいことと、直角三角形 ADC, BEC の角を使っています。P の、辺 BC についての折り返しが K です。` },
    { t: R`したがって $AP\cdot PK=2AP\cdot PD=2k$ である。`, why: R`$PK=2PD$ を代入しています。` },
    { t: R`P と O が異なるとき、O と P を通る直径は P で $1-OP$ と $1+OP$ に分けられるから、方べきの定理より $2k=1-OP^2$ である。P と O が一致するときも、$AP\cdot PK=1$ となり、この式は成り立つ。よって $OP=\sqrt{1-2k}$ である。`, why: "円の内部の点を通る 2 本の弦について、方べきの定理を使っています。一致する場合も別に確かめています。" } ],
    c: "ground", fix: R`向かい合う角の和が $180^\circ$ になるのは、四角形 AFPE が円に内接するときです。ここまでに、それは示されていません。まだ使っていない組 C, A, F, D を使います。弧 CA の円周角で $\angle CDA=\angle CFA=\theta$ です。一方、D は辺 BC の上にあるので $\angle CDA=180^\circ-\theta$ です。よって $\theta=180^\circ-\theta$ となり、$\theta=90^\circ$ が出ます。` },
  model: [
    R`P は三角形 ABC の内部にあるから、D, E, F はそれぞれ辺 BC, CA, AB の両端でない点で、線分 AD, BE, CF は P で交わる。`,
    R`**P が垂心であること** $AP\cdot PD=BP\cdot PE$ だから、方べきの定理の逆により、4 点 A, B, D, E は同じ円の上にある。同じように、$BP\cdot PE=CP\cdot PF$ から 4 点 B, C, E, F が、$CP\cdot PF=AP\cdot PD$ から 4 点 C, A, F, D が、それぞれ同じ円の上にある。`,
    R`$\angle ADB=\theta$ とおく。D と E は直線 AB の同じ側にあるから、$\angle AEB=\angle ADB=\theta$ で、$\angle BEC=180^\circ-\theta$。E と F は直線 BC の同じ側にあるから、$\angle BFC=\angle BEC=180^\circ-\theta$ で、$\angle CFA=\theta$。F と D は直線 CA の同じ側にあるから、$\angle CDA=\angle CFA=\theta$ である。`,
    R`一方、D は辺 BC の上にあるから $\angle CDA=180^\circ-\angle ADB=180^\circ-\theta$。よって $\theta=180^\circ-\theta$ となり、$\theta=90^\circ$ である。したがって $AD\perp BC,$ $BE\perp CA,$ $CF\perp AB$ で、P は三角形 ABC の垂心である。`,
    R`**円との関係** 直線 AP と円の交点のうち、A と異なるものを K とする。K は直線 BC について A と反対側にある。弧 KC の円周角より $\angle KBD=\angle KBC=\angle KAC$。直角三角形 ADC で $\angle KAC=90^\circ-\angle ACB$、直角三角形 BEC で $\angle PBD=\angle EBC=90^\circ-\angle ACB$ だから、$\angle KBD=\angle PBD$ である。`,
    R`三角形 BDK と三角形 BDP は、BD が共通で、$\angle BDK=\angle BDP=90^\circ$ でもあるから合同で、$DK=DP$ である。よって $PK=2PD$ であり、$AP\cdot PK=2AP\cdot PD=2k$ …① となる。`,
    R`P は円の内部にある。P と O が異なるとき、直線 OP と円の 2 つの交点から P までの距離は $1-OP$ と $1+OP$ だから、方べきの定理より $AP\cdot PK=(1-OP)(1+OP)=1-OP^2$ …② である。P と O が一致するときは $AP=PK=1$ だから、$OP=0$ として②が成り立つ。`,
    R`①、②より $2k=1-OP^2$。$OP\ge0$ だから $OP=\sqrt{1-2k}$ である。` ],
  note: R`P が垂心であることが分かれば、ベクトルでも確かめられます。O を始点とすると $\overrightarrow{OP}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$ で、大きさの 2 乗は $1-8\cos A\cos B\cos C$ です。また、$AP=2\cos A,$ $PD=2\cos B\cos C$ なので、$k=4\cos A\cos B\cos C$ です。$OP^2\ge0$ から $k\le\dfrac12$ も分かり、等号は正三角形のときに成り立ちます。` },
  );
}
