/* 差し替え（r21, r22, d22, i21） */
{
  const { make, seg, path, dot, txt, f, plot, curve, clip, TAU } = FIGS.kit;

  /* r21: 円に並べた数。となりどうしの和を線の太さで見せ、比の最小の記録を残す */
  FIGS.r21 = host => {
    const S = v => v.reduce((a, q, i) => a + Math.abs(q + v[(i + 1) % v.length]), 0), T = v => v.reduce((a, q) => a + Math.abs(q), 0);
    const ratio = v => T(v) < .05 ? null : S(v) / T(v), now = st => st.v.slice(0, st.n);
    const rec = st => { const r = ratio(now(st)); if (r !== null) st.mn = Math.min(st.mn, r); }, reset = st => { st.mn = Infinity; rec(st); };
    const geo = (w, h, n) => { const R = Math.min(116, w / 2 - 34); return Array.from({ length: n }, (_, i) => { const a = TAU * i / n - Math.PI / 2; return [w / 2 + R * Math.cos(a), h / 2 + R * Math.sin(a)]; }); };
    const init = { n: 5, v: [1, 1, 1, 1, 1, 1, 1, 1], k: -1, raw: 0 }; reset(init);
    return make(host, { id: "r21", label: "円の上に並べたn個の数と、となりどうしの和の大きさ", h: 316, state: init,
      drag(st, e) {
        if (e.start) { let m = 40; st.k = -1; geo(e.w, e.h, st.n).forEach((p, i) => { const d = Math.hypot(e.x - p[0], e.y - p[1]); if (d < m) { m = d; st.k = i; } }); if (st.k >= 0) st.raw = st.v[st.k]; return; }
        if (st.k < 0) return; st.raw = Math.max(-2, Math.min(2, st.raw - e.dy / 40)); st.v[st.k] = Math.round(st.raw * 10) / 10; rec(st);
      },
      controls: [{ id: "n", label: "個数 n", min: 3, max: 8, step: 1, on: reset }, { type: "button", label: "記録を消す", act: reset }],
      draw(x, w, h, st, c) {
        const v = now(st), P = geo(w, h, st.n), r = ratio(v);
        P.forEach((p, i) => { const q = P[(i + 1) % st.n], s = Math.abs(v[i] + v[(i + 1) % st.n]); seg(x, p, q, s < .05 ? c.line : c.ink, 1 + s * 2, s < .05 ? [3, 5] : null); });
        P.forEach((p, i) => { const q = P[(i + 1) % st.n], s = Math.abs(v[i] + v[(i + 1) % st.n]), X = (p[0] + q[0]) / 2, Y = (p[1] + q[1]) / 2; x.fillStyle = c.paper; x.fillRect(X - 14, Y - 9, 28, 18); txt(x, f(s, 1), [X, Y], s < .05 ? c.sub : c.ink, { a: "center", s: 13, b: 1 }); });
        P.forEach((p, i) => { const z = Math.abs(v[i]) < .05; dot(x, p, 20, z ? c.paper : v[i] > 0 ? c.noki : c.red, c.line); txt(x, f(v[i], 1), p, z ? c.ink : c.paper, { a: "center", s: 13, b: 1 }); });
        txt(x, "比", [w / 2, h / 2 - 13], c.sub, { a: "center", s: 12 }); txt(x, r === null ? "—" : f(r, 3), [w / 2, h / 2 + 7], c.ink, { a: "center", s: 18, b: 1 });
      },
      read(st) { const v = now(st), r = ratio(v); return `線の数字の合計 ${f(S(v), 1)}　丸の数の絶対値の合計 ${f(T(v), 1)}　比 ${r === null ? "なし" : f(r, 3)}　これまでの最小 ${Number.isFinite(st.mn) ? f(st.mn, 3) : "まだ"}`; } });
  };
  FIG_TASKS.r21 = ["n = 5 で、丸を上下に動かして数を変え、比をできるだけ小さくする", "n を 1 つ増やして同じことをする。比はどこまで下げられるか"];

  PROBLEMS.push(
{ id: "r21", field: "式と論証", title: "となりどうしの和で全体をおさえる", scope: "文理共通", min: 25, lv: 3, fig: "r21",
  st: R`$n$ を 3 以上の整数とする。すべての実数 $x_1,\ x_2,\ \dots,\ x_n$ に対して、不等式 $|x_1+x_2|+|x_2+x_3|+\cdots+|x_{n-1}+x_n|+|x_n+x_1|\ge k\left(|x_1|+|x_2|+\cdots+|x_n|\right)$ が成り立つような実数 $k$ の最大値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`左辺がなるべく小さくなるように、$1,-1,1,-1,\dots$ と符号を交互にした値を代入してみる`, ok: 1, why: R`となりどうしの和がほとんど 0 になります。最後の $x_n+x_1$ だけは $n$ の偶奇で変わるので、場合分けの必要もここで見えます。` },
    { t: R`$x_1=x_2=\cdots=x_n=1$ を代入して $k\le2$ を得て、最大値を 2 とする`, c: "nec", why: R`$k\le2$ は必要条件としては正しいです。ただし符号の違う数をまぜると、もっと厳しい条件が出ます。` },
    { t: R`$|x_i+x_{i+1}|\le|x_i|+|x_{i+1}|$ を $n$ 個足す`, c: "trans", why: R`足すと「左辺 $\le2(|x_1|+\cdots+|x_n|)$」となり、左辺を上からおさえる式です。ほしいのは左辺を下からおさえる式です。` },
    { t: R`$x_1,\dots,x_n$ と、となりどうしの和の符号で場合を分け、絶対値をすべて外す`, c: "fix", why: R`間違いではありませんが遠回りです。場合の数が $n$ とともに急に増え、一般の $n$ で書き切るのは大変です。` } ] },
  key: { q: R`$s_1=x_1+x_2,\ s_2=x_2+x_3,\ \dots,\ s_{n-1}=x_{n-1}+x_n,\ s_n=x_n+x_1$ とおく。$n$ が奇数のとき、$2x_1$ を表す式は？`, opts: [
    { t: R`$s_1-s_2+s_3-\cdots+s_n$`, ok: 1, why: R`$x_2,\dots,x_n$ は、となり合う 2 つの $s$ に 1 回ずつ、逆の符号で出て消えます。残るのは $s_1$ と $s_n$ の中の $x_1$ です。` },
    { t: R`$s_1+s_2+s_3+\cdots+s_n$`, c: "alg", why: R`これは $2(x_1+x_2+\cdots+x_n)$ です。$x_1$ 以外を消すには、符号を交互にします。` },
    { t: R`$s_1-s_2+s_3-\cdots-s_n$（$s_{n-1}$ までの符号は交互）`, c: "init", why: R`$n$ が奇数なので、交互にすると $s_n$ の符号は $+$ です。$-s_n$ にすると、右辺は $(x_1-x_n)-(x_n+x_1)=-2x_n$ になります。` },
    { t: R`$s_1-s_n$`, c: "alg", why: R`$(x_1+x_2)-(x_n+x_1)=x_2-x_n$ で、$x_1$ が消えてしまいます。` } ] },
  calc: [
    { q: R`$n=3$ のとき、$k$ の最大値は？`, ans: "2/3", hint: R`符号の違う数をまぜて代入してみましょう。下からの評価には $2x_1=(x_1+x_2)-(x_2+x_3)+(x_3+x_1)$ が使えます。`,
      traps: [["2", R`3 つとも等しいときの比です。$(1,1,-1)$ を代入すると、左辺は 2、右辺は $3k$ です。`, "nec"], ["1", R`$(1,-1,0)$ のときの比です。0 を $1$ に変えて $(1,-1,1)$ にすると、左辺は 2 のままで、右辺は $3k$ に増えます。`, "ground"], ["1/3", R`左辺を $S$ として $|x_1|\le S$ から出る値です。$2|x_1|\le S$ まで言えるので、まだ大きくできます。`, "eq"]], after: R`$(1,-1,1)$ で左辺 2、右辺 $3k$ となり、$k\le\frac23$ です。` },
    { q: R`$n$ が奇数のとき、$k$ の最大値は？`, vars: ["n"], ans: "2/n", hint: R`$2|x_i|\le S$（$S$ は左辺）を $i=1,2,\dots,n$ について足します。`,
      traps: [["1/n", R`$|x_i|\le S$ を足した値です。係数の 2 が落ちています。`, "eq"], ["2/(n-1)", R`最後の数を 0 にした $1,-1,\dots,1,-1,0$ の比です。最後を 1 にしても左辺は 2 のままで、右辺の和は $n$ に増えます。`, "ground"], ["2", R`すべて等しいときの比で、最小ではありません。`, "nec"]], after: R`$1,-1,1,\dots,-1,1$ のとき、左辺は 2、絶対値の和は $n$ です。` },
    { q: R`$n=100$ のとき、$k$ の最大値は？`, ans: "0", hint: R`$1,-1,1,-1,\dots$ と 100 個並べると、最後の数と最初の数の和はいくつでしょう。`,
      traps: [["1/50", R`奇数のときの式 $\frac2n$ を使っています。$n$ が偶数だと、符号を交互にしたとき $x_n+x_1$ も 0 になります。`, "case"], ["2", R`すべて等しいときの比で、最小ではありません。`, "nec"]], after: R`$1,-1,\dots,1,-1$ で左辺が 0、右辺が $100k$ となるので $k\le0$ です。$k=0$ なら必ず成り立ちます。` } ],
  hole: { lines: [
    { t: R`$n$ を奇数とし、左辺を $S$ とおく。$n$ が奇数だから $2x_1=(x_1+x_2)-(x_2+x_3)+\cdots-(x_{n-1}+x_n)+(x_n+x_1)$ と書ける。`, why: R`かっこは $n$ 個で、符号は交互です。$n$ が奇数なので最後の符号は $+$ になり、$x_2,\dots,x_n$ はすべて消えます。` },
    { t: R`三角不等式より $2|x_1|\le|x_1+x_2|+|x_2+x_3|+\cdots+|x_n+x_1|=S$ である。`, why: "和の絶対値は、絶対値の和以下です。引く項も絶対値にすれば同じ形になります。" },
    { t: R`$x_1,x_2,\dots,x_n$ を $x_i,x_{i+1},\dots,x_n,x_1,\dots,x_{i-1}$ と順にずらしても $S$ は変わらない。よって、どの $i$ についても $2|x_i|\le S$ である。`, why: R`$S$ は、輪の形に並べたときのとなりどうしの和からできています。どこから数え始めても同じ $n$ 個の和が出てきます。` },
    { t: R`$i=1,2,\dots,n$ について足すと $2(|x_1|+\cdots+|x_n|)\le nS$ となる。よって $k=\frac2n$ のとき、不等式はつねに成り立つ。`, why: R`両辺を $n$ で割ると $S\ge\frac2n(|x_1|+\cdots+|x_n|)$ です。` },
    { t: R`つねに成り立つ $k$ の値が得られたから、$k$ の最大値は $\frac2n$ である。`, bad: 1 } ],
    c: "eq", fix: R`示せたのは、最大値が $\frac2n$ 以上であることだけです。$|x_i|\le S$ から始めても「$k=\frac1n$ でつねに成り立つ」と正しく言えますが、$\frac1n$ は最大ではありません。$\frac2n$ より大きくできないことは、例で示します。$1,-1,1,\dots,-1,1$ を代入すると $S=2$、絶対値の和は $n$ なので、$2\ge kn$ つまり $k\le\frac2n$ が必要です。` },
  model: [
    R`左辺を $S$、$T=|x_1|+|x_2|+\cdots+|x_n|$ とおく。すべての実数 $x_1,\dots,x_n$ で $S\ge kT$ となる $k$ の最大値を求める。`,
    R`**$n$ が偶数のとき。** $i$ が奇数なら $x_i=1$、偶数なら $x_i=-1$ とする。$x_i+x_{i+1}=0\ (1\le i\le n-1)$ であり、$n$ が偶数だから $x_n+x_1=-1+1=0$ である。よって $S=0,\ T=n$ となり、$0\ge kn$ から $k\le0$ が必要である。逆に $k=0$ のとき、$S\ge0$ はつねに成り立つ。したがって最大値は 0 である。`,
    R`**$n$ が奇数のとき。** 同じように $i$ が奇数なら $x_i=1$、偶数なら $x_i=-1$ とすると、$x_i+x_{i+1}=0\ (1\le i\le n-1),\ x_n+x_1=2$ である。よって $S=2,\ T=n$ となり、$2\ge kn$ から $k\le\dfrac2n$ が必要である。`,
    R`逆に $k=\dfrac2n$ のとき、つねに $S\ge kT$ であることを示す。$1\le j\le n$ に対して $x_{n+j}=x_j$ と定め、$s_i=x_i+x_{i+1}$ とおく。どの $i\ (1\le i\le n)$ についても、$s_i,s_{i+1},\dots,s_{i+n-1}$ の $n$ 個は、順序を除いて $s_1,s_2,\dots,s_n$ と一致する。`,
    R`$n$ は奇数だから、$s_i-s_{i+1}+s_{i+2}-\cdots+s_{i+n-1}=x_i+x_{i+n}=2x_i$ である。したがって $2|x_i|\le|s_i|+|s_{i+1}|+\cdots+|s_{i+n-1}|=S$。これを $i=1,2,\dots,n$ について足して $2T\le nS$、すなわち $S\ge\dfrac2nT$ を得る。`,
    R`以上より、$k$ の最大値は、$n$ が奇数のとき $\dfrac2n$、$n$ が偶数のとき 0 である。` ],
  note: R`となりどうしの和 $s_1,\dots,s_n$ から、もとの $x_1,\dots,x_n$ を求められるかどうかが分かれ目です。$n$ が奇数なら $2x_1=s_1-s_2+\cdots+s_n$ のように 1 つに決まります。$n$ が偶数だと、$1,-1,1,-1,\dots$ を足しても和が変わらないので決まりません。和がすべて 0 なのに、もとの数が 0 でないことがあるため、$k$ は 0 までしか取れません。` }
  );

  /* r22: 正方形の中を A の勝ち・B の勝ちで塗る。先の人が線を選び、後の人がその線の上の点を選ぶ */
  FIGS.r22 = host => {
    const F = (p, q) => p * p - 4 * p * q + 2 * q * q + p, side = w => Math.min(300, Math.floor((w - 60) / 50) * 50), box = w => { const S = side(w); return [Math.round((w - S) / 2) + 8, 40, S, S]; };
    /* x を決めたとき F<k となる y の範囲。F = 2(y−x)²−x²+x を使う */
    const low = (p, k) => { const D = (p * p - p + k) / 2; if (D <= 0) return null; const r = Math.sqrt(D), a = Math.max(0, p - r), b = Math.min(1, p + r); return a < b ? [a, b] : null; };
    return make(host, { id: "r22", label: "xとyの正方形を、Aの勝ちとBの勝ちに塗り分けた図。点をつまんで動かせる", h: w => side(w) + 72, state: { x: .2, y: .7, k: .1, o: "A" },
      drag(st, e) { const B = box(e.w), r = v => Math.round(Math.max(0, Math.min(1, v)) * 100) / 100; st.x = r((e.x - B[0]) / B[2]); st.y = r((B[1] + B[3] - e.y) / B[3]); },
      controls: [{ type: "choice", id: "o", label: "先に選ぶ人", options: [["A", "A が先"], ["B", "B が先"]] }, { id: "k", label: "k", min: -.1, max: .8, step: .01, fmt: v => f(v, 2) }],
      draw(x, w, h, st, c) {
        const B = box(w), P = plot(B, [0, 1], [0, 1]), S = B[2], n = S / 2;
        for (let i = 0; i < n; i++) { const r = low((i + .5) / n, st.k), X = B[0] + i * 2, g = (a, b, col) => { if (b > a) { x.fillStyle = col; x.fillRect(X, B[1] + S * (1 - b), 2, S * (b - a)); } }; if (!r) g(0, 1, c.fill); else { g(0, r[0], c.fill); g(r[0], r[1], c.redfill); g(r[1], 1, c.fill); } }
        x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B);
        x.fillStyle = c.fill; x.fillRect(B[0], 12, 16, 16); x.strokeRect(B[0], 12, 16, 16); txt(x, "A の勝ち", [B[0] + 22, 20], c.ink); x.fillStyle = c.redfill; x.fillRect(B[0] + 104, 12, 16, 16); x.strokeRect(B[0] + 104, 12, 16, 16); txt(x, "B の勝ち", [B[0] + 126, 20], c.ink);
        [0, .5, 1].forEach(v => { txt(x, String(v), [P(v, 0)[0], B[1] + S + 14], c.sub, { a: "center", s: 12 }); txt(x, String(v), [B[0] - 7, P(0, v)[1]], c.sub, { a: "right", s: 12 }); }); txt(x, "x", [P(.75, 0)[0], B[1] + S + 14], c.sub, { a: "center" }); txt(x, "y", [B[0] - 9, P(0, .75)[1]], c.sub, { a: "right" });
        if (st.o === "A") { seg(x, P(st.x, 0), P(st.x, 1), c.ink, 1.5); const r = low(st.x, st.k); if (r) seg(x, P(st.x, r[0]), P(st.x, r[1]), c.red, 5); }
        else { seg(x, P(0, st.y), P(1, st.y), c.ink, 1.5); const pts = []; for (let i = 0; i <= 300; i++) pts.push(F(i / 300, st.y) >= st.k - 1e-12 ? P(i / 300, st.y) : null); path(x, pts, c.noki, 5); }
        dot(x, P(st.x, st.y), 8, F(st.x, st.y) >= st.k - 1e-12 ? c.noki : c.red, c.paper);
      },
      read(st) { const v = F(st.x, st.y), a = st.o === "A" ? `A が x = ${f(st.x, 2)} を選ぶと、B が勝てる y は${st.x - st.x * st.x < st.k - 1e-12 ? "ある" : "ない"}` : `B が y = ${f(st.y, 2)} を選ぶと、A が勝てる x は${Math.max(2 * st.y ** 2, 2 * (1 - st.y) ** 2) >= st.k - 1e-12 ? "ある" : "ない"}`; return `${a}　（いまの式の値 ${f(v, 3)}）`; } });
  };
  FIG_TASKS.r22 = ["「A が先」で k を動かし、縦の線をどこに置いても B の色に触れるような k を探す", "「B が先」で k を動かし、横の線をどこに置いても A の色に触れるような k を探す"];

  PROBLEMS.push(
{ id: "r22", field: "式と論証", title: "あとから選ぶ人が勝つ k", scope: "文理共通", min: 25, lv: 2, fig: "r22",
  st: R`$k$ を実数の定数とする。A は $0\le x\le1$ をみたす実数 $x$ を、B は $0\le y\le1$ をみたす実数 $y$ を 1 つずつ選び、$x^2-4xy+2y^2+x\ge k$ ならば A の勝ち、$x^2-4xy+2y^2+x<k$ ならば B の勝ちとする。あとから選ぶ人は、先の人が選んだ数を知ってから自分の数を選ぶ。A が先に選ぶ場合も、B が先に選ぶ場合も、あとから選ぶ人が、先の人の数に応じてうまく選べば必ず勝てるような $k$ の値の範囲を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`先の人の数を固定し、あとの人だけが動くときの式の最小値（B があと）、最大値（A があと）を求める`, ok: 1, why: R`あとの人は、固定された数に対していちばん有利な数を選べます。先に 1 文字の最小・最大を求め、そのあとで先の人の数を動かします。` },
    { t: R`$x,y$ を同時に動かして式の最大値 2 と最小値 0 を求め、$k$ と比べる`, c: "trans", why: R`それでわかるのは、A が勝つ組 $(x,y)$ や B が勝つ組が 1 つでもあるかどうかです。相手がどの数を選んでも勝てるかどうかは、わかりません。` },
    { t: R`あとの人は先の人と同じ数を選ぶと決め、$y=x$ を代入した $-x^2+x$ を調べる`, c: "ground", why: R`B があとのときは $y=x$ が最善です。A があとのときの最善は $x=0$ か $x=1$ で、同じ数を選ぶことではありません。` },
    { t: R`$k$ の値ごとに曲線 $x^2-4xy+2y^2+x=k$ を $xy$ 平面にかき、縦や横の直線との交わり方を調べる`, c: "fix", why: R`間違いではありませんが遠回りです。曲線の形が $k$ によって変わるので、1 文字を固定して 2 次関数として見るほうが速く進みます。` } ] },
  key: { q: R`$F=x^2-4xy+2y^2+x$ とおく。A が先に選ぶとき、「B が必ず勝てる」を正しく言いかえたものは？`, opts: [
    { t: R`$0\le x\le1$ のすべての $x$ に対して、$F<k$ となる $y$ が $0\le y\le1$ の中にある`, ok: 1, why: R`B は $x$ を知ってから $y$ を選びます。したがって、$y$ は $x$ ごとに変えてかまいません。` },
    { t: R`$0\le y\le1$ の中のある $y$ が、$0\le x\le1$ のすべての $x$ に対して $F<k$ をみたす`, c: "trans", why: R`1 つの $y$ をすべての $x$ に使う条件で、B が先に選ぶときの話になっています。「すべての」と「ある」の順序が逆です。` },
    { t: R`$0\le x\le1,\ 0\le y\le1$ のすべての $x,y$ に対して $F<k$ である`, c: "nec", why: R`これなら B は何を選んでも勝てますが、強すぎる条件です。B は $y$ をうまく選んでよいので、ここまでは要りません。` },
    { t: R`$0\le x\le1$ のある $x$ に対して、$F<k$ となる $y$ が $0\le y\le1$ の中にある`, c: "trans", why: R`これは、A が B に都合のよい $x$ を選んだときに勝てるという条件です。必ず勝つには、すべての $x$ で勝てなければいけません。` } ] },
  calc: [
    { q: R`A が先に $x$ を選んだあと、B が式の値をできるだけ小さくしたときの値を $m(x)$ とする。$0\le x\le1$ での $m(x)$ の最大値は？`, ans: "1/4", hint: R`$y$ について平方完成すると $2(y-x)^2-x^2+x$ です。$y=x$ は $0\le y\le1$ に入っています。`,
      traps: [["0", R`$m(x)=x-x^2$ の最小値です。B が必ず勝つには、いちばん手ごわい $x$ を選ばれても勝てなければいけません。`, "trans"], ["1", R`$2y^2-4xy=2(y-x)^2-2x^2$ です。最後の項を $-x^2$ とすると $m(x)=x$ となり、この値が出ます。`, "alg"], ["2", R`$x,y$ をどちらも自由に動かしたときの最大値です。B は値が小さくなる $y$ を選べます。`, "trans"]], after: R`$m(x)=x-x^2$ は $x=\frac12$ で最大です。B が必ず勝てる条件は $k>\frac14$ です。` },
    { q: R`B が先に $y$ を選んだあと、A が式の値をできるだけ大きくしたときの値を $M(y)$ とする。$0\le y\le1$ での $M(y)$ の最小値は？`, ans: "1/2", hint: R`$x$ の 2 次関数として下に凸なので、最大になるのは $x=0$ か $x=1$ です。`,
      traps: [["0", R`$x=0$ のときの値 $2y^2$ だけを見ています。$y=0$ なら、A は $x=1$ を選んで値を 2 にできます。`, "case"], ["-1/4", R`$x$ について平方完成したときの頂点での値 $-2y^2+2y-\frac14$ の最小値です。下に凸な 2 次関数の頂点は、最大ではなく最小を与えます。`, "dom"], ["2", R`$M(y)$ の最大値です。B は、A にとっていちばん不利な $y$ を選んできます。`, "trans"]], after: R`$x=0$ で $2y^2$、$x=1$ で $2(1-y)^2$ となり、大きいほうは $y=\frac12$ で最小の $\frac12$ になります。` } ],
  hole: { lines: [
    { t: R`$F=x^2-4xy+2y^2+x$ とおくと、$F=2(y-x)^2-x^2+x$ である。`, why: R`展開すると $2y^2-4xy+2x^2-x^2+x$ で、もとの式に戻ります。` },
    { t: R`A が先のとき、B は $0\le y\le1$ の範囲で $y=x$ を選べるので、$F$ の最小値は $x-x^2$ である。B が勝てるのは $x-x^2<k$ のときである。`, why: R`最小値を実際に取れるので、「$F<k$ となる $y$ がある」ことと「最小値が $k$ より小さい」ことは同じです。` },
    { t: R`どの $x$ を選ばれても B が勝てる条件は、$0\le x\le1$ で $x-x^2$ の最大値 $\frac14$ が $k$ より小さいこと、つまり $k>\frac14$ である。`, why: R`$x-x^2=\frac14-\left(x-\frac12\right)^2$ なので、最大値は $x=\frac12$ のときの $\frac14$ です。` },
    { t: R`B が先のとき、$F$ は $x$ の 2 次関数として下に凸だから、最大値は $x=0$ のときの $2y^2$ か、$x=1$ のときの $2(1-y)^2$ である。A が勝てるのは「$2y^2\ge k$ または $2(1-y)^2\ge k$」のときである。`, why: R`下に凸な 2 次関数の、区間での最大値は端でとります。$x=1$ のとき $F=1-4y+2y^2+1=2(1-y)^2$ です。` },
    { t: R`どの $y$ を選ばれても A が勝てる条件は、「すべての $y$ で $2y^2\ge k$」または「すべての $y$ で $2(1-y)^2\ge k$」であるから、$k\le0$ である。`, bad: 1 } ],
    c: "trans", fix: R`「すべての $y$ で（P または Q）」を、「すべての $y$ で P、またはすべての $y$ で Q」に変えています。A は $y$ を知ってから選ぶので、$y$ によって $x=0$ と $x=1$ を使い分けられます。正しくは、$2y^2$ と $2(1-y)^2$ の大きいほうが、すべての $y$ で $k$ 以上という条件です。大きいほうの最小値は $y=\frac12$ のときの $\frac12$ なので、$k\le\frac12$ となります。` },
  model: [
    R`$F(x,y)=x^2-4xy+2y^2+x$ とおく。以下、$x,y$ は 0 以上 1 以下の範囲で考える。`,
    R`**A が先に選ぶ場合。** $F(x,y)=2(y-x)^2-x^2+x$ である。A が選んだ $x$ に対して $0\le x\le1$ だから、B は $y=x$ を選ぶことができ、このとき $F$ は最小値 $x-x^2$ をとる。よって、この $x$ に対して B が勝てる条件は $x-x^2<k$ である。`,
    R`B が必ず勝てるのは、すべての $x$ で $x-x^2<k$ が成り立つときである。$x-x^2=\dfrac14-\left(x-\dfrac12\right)^2$ の最大値は $x=\dfrac12$ のときの $\dfrac14$ だから、条件は $k>\dfrac14\ \cdots$①。`,
    R`**B が先に選ぶ場合。** $y$ を固定すると、$F(x,y)$ は $x$ の 2 次関数で $x^2$ の係数が正だから、$0\le x\le1$ における最大値 $M(y)$ は $F(0,y)=2y^2$ と $F(1,y)=2-4y+2y^2=2(1-y)^2$ のうち小さくないほうである。A が勝てる条件は $M(y)\ge k$ である。`,
    R`A が必ず勝てるのは、すべての $y$ で $M(y)\ge k$ が成り立つときである。$0\le y\le\dfrac12$ では $1-y\ge y\ge0$ より $M(y)=2(1-y)^2\ge\dfrac12$、$\dfrac12\le y\le1$ では $y\ge1-y\ge0$ より $M(y)=2y^2\ge\dfrac12$ である。どちらも $y=\dfrac12$ で等号が成り立つから、$M(y)$ の最小値は $\dfrac12$ である。よって、条件は $k\le\dfrac12\ \cdots$②。`,
    R`①と②をともにみたす $k$ の値の範囲は $\dfrac14<k\le\dfrac12$ である。` ],
  note: R`$k\le\frac14$ なら A は先でも $x=\frac12$ を選んで勝て、$k>\frac12$ なら B は先でも $y=\frac12$ を選んで勝てます。その間の $k$ では、相手の数を見てから選べる人が勝ちます。「すべての $x$ に対してある $y$ が」と「ある $y$ がすべての $x$ に対して」の違いが、この $k$ の幅になって現れています。` }
  );

  /* d22: 左は正方形の枠とグラフ、右は「区間での最大値 M」を a の関数として見たもの */
  FIGS.d22 = host => {
    const F = (p, t) => p * t - t ** 3, M = (p, a) => { if (p <= 0) return a ** 3 - p * a; const m = Math.sqrt(p / 3); return a <= m ? p * a - a ** 3 : a <= 2 * m ? 2 * m ** 3 : a ** 3 - p * a; };
    const boxes = w => { if (w > 440) { const s = Math.min(w / 2 - 46, 270); return [[30, 32, s, s], [w / 2 + 34, 32, s, s], s + 62]; } const s = Math.min(w - 64, 270), L = (w - s) / 2 + 8; return [[L, 32, s, s], [L, s + 92, s, s], 2 * s + 122]; };
    return make(host, { id: "d22", label: "左は曲線と1辺2aの正方形の枠、右は区間での最大値Mと直線y=aのグラフ", h: w => boxes(w)[2], state: { p: 2, a: 1.4 },
      controls: [{ id: "p", label: "p", min: -1.5, max: 4, step: .05, fmt: v => f(v, 2) }, { id: "a", label: "a", min: .05, max: 2.6, step: .01, fmt: v => f(v, 2) }],
      draw(x, w, h, st, c) {
        const [B1, B2] = boxes(w), P = plot(B1, [-3, 3], [-3, 3]), Q = plot(B2, [0, 3], [0, 3]), g = M(st.p, st.a), a = st.a;
        txt(x, "y = px − x^3 と、枠 |x| ≦ a, |y| ≦ a", [B1[0], 14], c.sub, { s: 12 }); txt(x, "太線 y = M（最大値）　細線 y = a", [B2[0], B2[1] - 18], c.sub, { s: 12 });
        for (const B of [B1, B2]) { x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B); }
        seg(x, P(-3, 0), P(3, 0), c.line, 1); seg(x, P(0, -3), P(0, 3), c.line, 1);
        [-2, 0, 2].forEach(v => { txt(x, f(v, 0), [P(v, 0)[0], B1[1] + B1[3] + 13], c.sub, { a: "center", s: 12 }); txt(x, f(v, 0), [B1[0] - 6, P(0, v)[1]], c.sub, { a: "right", s: 12 }); });
        [0, 1, 2, 3].forEach(v => { txt(x, String(v), [Q(v, 0)[0], B2[1] + B2[3] + 13], c.sub, { a: "center", s: 12 }); if (v) txt(x, String(v), [B2[0] - 6, Q(0, v)[1]], c.sub, { a: "right", s: 12 }); }); txt(x, "a", [Q(2.5, 0)[0], B2[1] + B2[3] + 13], c.ink, { a: "center", s: 13 });
        clip(x, B1, () => {
          const [u, v] = [P(-a, a), P(a, -a)]; x.fillStyle = c.wash; x.fillRect(u[0], u[1], v[0] - u[0], v[1] - u[1]); x.strokeStyle = c.ink; x.lineWidth = 1.4; x.strokeRect(u[0], u[1], v[0] - u[0], v[1] - u[1]);
          path(x, curve(P, t => F(st.p, t), -3, 3, [-30, 30], 300), c.line, 2); path(x, curve(P, t => F(st.p, t), -a, a, [-30, 30], 300), c.noki, 3);
          for (const s of [1, -1]) seg(x, P(-a, s * g), P(a, s * g), c.red, 1.8, [6, 4]);
        });
        clip(x, B2, () => { seg(x, Q(0, 0), Q(3, 3), c.ink, 1.3); path(x, curve(Q, t => M(st.p, t), 0, 3, [-1, 60], 400), c.noki, 3); seg(x, Q(a, 0), Q(a, 3), c.sub, 1, [4, 4]); dot(x, Q(a, g), 6, c.red, c.paper); });
      },
      read(st) { const g = M(st.p, st.a); return `−${f(st.a, 2)} ≦ x ≦ ${f(st.a, 2)} での値域は −${f(g, 2)} ≦ y ≦ ${f(g, 2)}`; } });
  };
  FIG_TASKS.d22 = ["p = 2 のまま a を動かし、赤い点線が枠の上下の辺にちょうど重なる a を 2 か所で見つける", "p を 1 から 3 をこえるまで大きくし、右の図の 2 本の線の交点の数がどう変わるか見る"];

  PROBLEMS.push(
{ id: "d22", field: "微分法", title: "定義域と値域がぴったり重なる区間", scope: "文理共通", min: 35, lv: 3, fig: "d22",
  st: R`$p$ を実数の定数とし、$f(x)=px-x^3$ とする。関数 $f(x)$ の $-a\le x\le a$ における値域が、ちょうど $-a\le y\le a$ となるような正の数 $a$ が 2 つだけ存在するとき、$p$ の値の範囲を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$-a\le x\le a$ における $f(x)$ の最大値 $M$ を $a$ の関数として求め、$M=a$ となる $a$ を数える`, ok: 1, why: R`$f(x)$ は奇関数なので、値域は $-M\le y\le M$ です。条件は $M=a$ の 1 つになります。` },
    { t: R`端で $f(a)=a$ または $f(a)=-a$ となればよいと考え、$a=\sqrt{p-1},\ \sqrt{p+1}$ とする`, c: "case", why: R`最大値を端でとるとは限りません。区間の途中の極値で最大になることもあります。` },
    { t: R`方程式 $f(x)=x$ が異なる 3 つの実数解をもつ条件を求める`, c: "trans", why: R`それは曲線と直線 $y=x$ の共有点が 3 個になる条件です。値域が区間と一致することとは別の条件です。` },
    { t: R`極大値が $a$ に等しくなる場合だけを考え、$a=2\left(\frac p3\right)^{\frac32}$ とする`, c: "case", why: R`極大値が最大値になるのは、$a$ がある範囲にあるときだけです。端で最大になる場合もあります。` } ] },
  key: { q: R`$p>0$ とし、$m=\sqrt{\frac p3}$ とおく。$-a\le x\le a$ における $f(x)$ の最大値 $M$ を正しく表したものは？`, opts: [
    { t: R`$0<a\le m$ で $pa-a^3$、$m\le a\le2m$ で $2m^3$、$2m\le a$ で $a^3-pa$`, ok: 1, why: R`極大値は $f(m)=2m^3$ です。$f(-2m)=8m^3-6m^3=2m^3$ なので、$a$ が $2m$ をこえると左端の値のほうが大きくなります。` },
    { t: R`$0<a\le m$ で $pa-a^3$、$m\le a$ で $2m^3$`, c: "case", why: R`$x$ が負で絶対値が大きいとき、$f(x)=px-x^3$ はいくらでも大きくなります。左端の値を見落としています。` },
    { t: R`$0<a\le m$ で $pa-a^3$、$m\le a\le\sqrt3m$ で $2m^3$、$\sqrt3m\le a$ で $a^3-pa$`, c: "dom", why: R`$\sqrt3m=\sqrt p$ は $f(x)=0$ となる $x$ です。境目は、左端の値 $a^3-pa$ が極大値 $2m^3$ に追いつくところです。` },
    { t: R`$0<a\le m$ で $pa-a^3$、$m\le a$ で $a^3-pa$`, c: "case", why: R`$a=m$ で $pa-a^3=2m^3$、$a^3-pa=-2m^3$ となり、つながりません。極大値が最大値になる区間が抜けています。` } ] },
  calc: [
    { q: R`$p=2$ のとき、条件をみたす 2 つの $a$ のうち小さいほうの値は？`, ans: "4*sqrt(6)/9", hint: R`$m=\sqrt{\frac23}=\frac{\sqrt6}3$ で、極大値は $2m^3$ です。$m\le a\le2m$ に入ることも確かめましょう。`,
      traps: [["1", R`$pa-a^3=a$ の解です。$1$ は $m=0.816\cdots$ より大きいので、区間の中に極値があり、最大値は $f(1)=1$ ではなく $1.088\cdots$ です。`, "dom"], ["sqrt(3)", R`それは大きいほうの値です。$a^3-2a=a$ から出ます。`, "trans"], ["sqrt(6)/3", R`極大になる $x$ の値 $m$ です。$a$ と等しくするのは極大値 $f(m)$ です。`, "trans"]], after: R`$a=2\left(\frac23\right)^{\frac32}=\frac{4\sqrt6}9=1.088\cdots$ で、もう 1 つは $\sqrt3$ です。` },
    { q: R`求める範囲は $\alpha<p<\beta$ の形になる。$\alpha$ の値は？`, ans: "1", hint: R`$0<a\le m$ の範囲で $pa-a^3=a$ となる $a$ がある条件も調べます。`,
      traps: [["3/2", R`極大値で決まる場合の下限です。$1<p\le\frac32$ では、$a=\sqrt{p-1}$ が $0<a\le m$ に入ります。`, "case"], ["-1", R`$a=\sqrt{p+1}$ が正になる条件だけを見ています。$-1<p\le1$ のとき、条件をみたす $a$ はこの 1 つだけです。`, "case"], ["0", R`極値をもつ条件 $p>0$ は、必要ですが十分ではありません。$0<p\le1$ のとき、条件をみたす $a$ は 1 つだけです。`, "nec"]], after: R`$a^2=p-1>0$ から $p>1$ です。` },
    { q: R`$\beta$ の値は？`, ans: "3", hint: R`$m\le2m^3\le2m$ と、$\sqrt{p+1}\ge2m$ を調べます。`,
      traps: [["3/2", R`$0<a\le m$ で $a=\sqrt{p-1}$ となる場合の上限です。$p$ がこれをこえると、極大値で決まる $a$ が代わりに現れます。`, "case"], ["3*sqrt(3)/2", R`極大値が最大値になる範囲を $m\le a\le\sqrt3m$ としています。右の境目は $2m$ です。`, "dom"]], after: R`$p=3$ のとき、$m=1$ で $2m^3=2m=\sqrt{p+1}=2$ となり、2 つの $a$ が 1 つに重なります。` } ],
  hole: { lines: [
    { t: R`$f(x)$ は奇関数だから、$-a\le x\le a$ での最大値を $M$ とすると最小値は $-M$ である。グラフは途切れないから値域は $-M\le y\le M$ で、条件は $M=a$ である。`, why: R`$f(-x)=-f(x)$ なので、最大値と最小値は符号だけが違います。整式の関数は連続なので、間の値もすべてとります。` },
    { t: R`$p\le0$ のとき、$f(x)$ はつねに減少するから $M=f(-a)=a^3-pa$ である。$M=a$ から $a^2=p+1$ となり、正の $a$ は多くても 1 つである。`, why: R`$f'(x)=p-3x^2\le0$ です。0 になるのは多くても $x=0$ だけなので、つねに減少します。` },
    { t: R`$p>0$ のとき、$m=\sqrt{\frac p3}$ とすると、$f(x)$ は $-m\le x\le m$ で増加し、その外側で減少する。また $f(m)=f(-2m)=2m^3$ である。よって $M$ は、$0<a\le m$ で $f(a)=pa-a^3$、$m\le a\le2m$ で $f(m)=2m^3$、$2m\le a$ で $f(-a)=a^3-pa$ である。`, why: R`$a\ge m$ のとき、最大値の候補は極大値 $f(m)$ と左端の値 $f(-a)$ です。$f(x)$ は $x\le-m$ で減少するので、$f(-a)$ は $a$ とともに増え、$a=2m$ でちょうど $f(m)$ に追いつきます。` },
    { t: R`$0<a\le m$ では $a^2=p-1$ で、$0<p-1\le\frac p3$ より $1<p\le\frac32$ のとき 1 つある。$m\le a\le2m$ では $a=2m^3$ で、$m\le2m^3\le2m$ より $\frac32\le p\le3$ のとき 1 つある。$p=\frac32$ では、この 2 つは同じ値である。`, why: R`$m\le2m^3\le2m$ は $\frac12\le m^2\le1$ と同じで、$m^2=\frac p3$ です。$p=\frac32$ では、どちらも $a=m=\frac1{\sqrt2}$ です。` },
    { t: R`$2m\le a$ では $a^3-pa=a$ より $a=\sqrt{p+1}$ である。$p>0$ ならば $p+1>0$ だから、この $a$ はつねに 1 つある。`, bad: 1 } ],
    c: "dom", fix: R`$a=\sqrt{p+1}$ が、場合分けの条件 $2m\le a$ をみたすかどうかを確かめていません。$p+1\ge\frac{4p}3$ より $p\le3$ が必要です。たとえば $p=4$ では $a=\sqrt5=2.23\cdots$ ですが、$2m=2.30\cdots$ より小さく、このときの最大値は極大値 $3.07\cdots$ で $a$ と一致しません。` },
  model: [
    R`$f(-x)=-f(x)$ だから、$-a\le x\le a$ における $f(x)$ の最大値を $M(a)$ とすると、最小値は $-M(a)$ である。$f(x)$ は連続だから値域は $-M(a)\le y\le M(a)$ となる。よって、条件は $M(a)=a$ である。`,
    R`$f'(x)=p-3x^2$ である。**$p\le0$ のとき。** $f'(x)\le0$ で、$f'(x)=0$ となるのは多くても $x=0$ だけだから、$f(x)$ は減少し、$M(a)=f(-a)=a^3-pa$。$a>0$ のとき $a^3-pa=a\iff a^2=p+1$ だから、条件をみたす正の数 $a$ は多くても 1 つであり、不適である。`,
    R`**$p>0$ のとき。** $m=\sqrt{\dfrac p3}$ とおくと $p=3m^2$ で、$f(x)$ は $x\le-m$ で減少、$-m\le x\le m$ で増加、$m\le x$ で減少する。$f(m)=3m^3-m^3=2m^3$ である。`,
    R`$0<a\le m$ のとき、$-a\le x\le a$ で $f(x)$ は増加するから $M(a)=f(a)=pa-a^3$。$a\ge m$ のとき、$M(a)$ は $f(-a)=a^3-pa$ と $f(m)=2m^3$ のうち小さくないほうである。$a^3-pa-2m^3=a^3-3m^2a-2m^3=(a-2m)(a+m)^2$ だから、$m\le a\le2m$ では $M(a)=2m^3$、$a\ge2m$ では $M(a)=a^3-pa$ となる。`,
    R`(i) $0<a\le m$ のとき、$pa-a^3=a\iff a^2=p-1$。これが $0<a^2\le m^2$ をみたす条件は $0<p-1\le\dfrac p3$、すなわち $1<p\le\dfrac32$ であり、このとき $a=\sqrt{p-1}$ の 1 つである。`,
    R`(ii) $m\le a\le2m$ のとき、$a=2m^3$。これが $m\le2m^3\le2m$ をみたす条件は $\dfrac12\le m^2\le1$、すなわち $\dfrac32\le p\le3$ であり、このとき $a=2m^3$ の 1 つである。`,
    R`(iii) $a\ge2m$ のとき、$a^3-pa=a\iff a^2=p+1$。これが $a^2\ge4m^2$ をみたす条件は $p+1\ge\dfrac{4p}3$、すなわち $p\le3$ であり、このとき $a=\sqrt{p+1}$ の 1 つである。`,
    R`(i) と (ii) の $a$ が一致するのは $a=m$ のとき、つまり $p=\dfrac32$ のときだけであり、(ii) と (iii) の $a$ が一致するのは $a=2m$ のとき、つまり $p=3$ のときだけである。(i) と (iii) の $a$ は、$m<2m$ より一致しない。`,
    R`したがって、条件をみたす正の数 $a$ の個数は、$0<p\le1$ のとき 1、$1<p<3$ のとき 2、$p=3$ のとき 1、$p>3$ のとき 0 である。$p\le0$ の場合と合わせて、求める範囲は $1<p<3$。` ],
  note: R`$M(a)$ を $a$ の関数と見ると、グラフは「のぼる、平らになる、またのぼる」の 3 つの部分からできています（$p>0$ のとき）。直線 $y=a$ との $a>0$ での交点は、$p$ を 0 から大きくしていくと、1 個、2 個、1 個、0 個と変わります。$p=3$ は $-2\le x\le2$ で値域が $-2\le y\le2$ となる場合で、端の値と極大値が同時に 2 になります。` }
  );

  /* i21: 動く円板と点 X。X を動かすと、含まれる時間が半分以上かどうかで色を変えて跡が残る */
  FIGS.i21 = host => {
    const PI = Math.PI, scale = w => Math.min((w - 20) / 4.2, 88), org = w => [w / 2, 12 + 2.15 * scale(w)];
    /* X が円板に含まれる時刻の区間。cos α = r/2 */
    const span = (X, Y) => { const r = Math.hypot(X, Y); if (r < 1e-9) return [0, PI]; if (r > 2) return null; const u = Math.acos(r / 2); let q = Math.atan2(Y, X); if (q < -PI / 2) q += 2 * PI; const a = Math.max(0, q - u), b = Math.min(PI, q + u); return b >= a ? [a, b] : null; };
    const half = s => s && s[1] - s[0] >= PI / 2 - 1e-9;
    const mark = (st, X, Y) => { const i = Math.round(X / .06), j = Math.round(Y / .06); st.tr[i + "," + j] = [i * .06, j * .06, half(span(i * .06, j * .06)) ? 1 : 0]; };
    const init = { t: .25, X: .6, Y: 1.1, tr: {} }; mark(init, init.X, init.Y);
    return make(host, { id: "i21", label: "中心が半円の上を動く円板と点X。下の帯はXが円板に含まれる時刻", h: w => 3.4 * scale(w) + 82, state: init,
      drag(st, e) { const s = scale(e.w), o = org(e.w), X = Math.max(-2, Math.min(2, (e.x - o[0]) / s)), Y = Math.max(-1.1, Math.min(2, (o[1] - e.y) / s)), n = e.start ? 0 : Math.ceil(Math.hypot(X - st.X, Y - st.Y) / .05); for (let i = 1; i <= n; i++) mark(st, st.X + (X - st.X) * i / n, st.Y + (Y - st.Y) * i / n); st.X = X; st.Y = Y; mark(st, X, Y); },
      controls: [{ id: "t", label: "時刻 t", min: 0, max: 1, step: .01, fmt: v => f(v, 2) + "π" }, { type: "button", label: "跡を消す", act: st => { st.tr = {}; } }],
      draw(x, w, h, st, c) {
        const s = scale(w), o = org(w), P = (X, Y) => [o[0] + s * X, o[1] - s * Y], t = st.t * PI, C = P(Math.cos(t), Math.sin(t)), p = P(st.X, st.Y), sp = span(st.X, st.Y);
        seg(x, P(-2.05, 0), P(2.05, 0), c.line, 1); seg(x, P(0, -1.1), P(0, 2.1), c.line, 1); txt(x, "O", [o[0] - 11, o[1] + 11], c.sub, { s: 12 });
        x.beginPath(); x.arc(C[0], C[1], s, 0, TAU); x.fillStyle = c.fill; x.fill(); x.strokeStyle = c.noki; x.lineWidth = 1.6; x.stroke();
        for (const k in st.tr) { const [X, Y, ok] = st.tr[k]; dot(x, P(X, Y), 2.6, ok ? c.red : c.sub); }
        path(x, Array.from({ length: 61 }, (_, i) => P(Math.cos(i * PI / 60), Math.sin(i * PI / 60))), c.noki, 1.3, [5, 4]); dot(x, C, 4, c.noki); dot(x, p, 7, half(sp) ? c.red : c.ink, c.paper); txt(x, "X", [p[0] + (st.X > 1.7 ? -15 : 11), p[1] - 11], c.ink, { b: 1, s: 15, halo: c.paper });
        const y = h - 34, L = 24, W = w - 48; txt(x, "X が円板に含まれる時刻", [L, y - 18], c.sub, { s: 12 }); x.fillStyle = c.wash; x.fillRect(L, y - 7, W, 14); if (sp) { x.fillStyle = half(sp) ? c.red : c.sub; x.fillRect(L + W * sp[0] / PI, y - 7, Math.max(1.5, W * (sp[1] - sp[0]) / PI), 14); }
        [[0, "0"], [.5, "π/2"], [1, "π"]].forEach(([v, q]) => { seg(x, [L + W * v, y + 7], [L + W * v, y + 12], c.sub, 1); txt(x, q, [L + W * v, y + 22], c.sub, { a: "center", s: 12 }); }); seg(x, [L + W * st.t, y - 11], [L + W * st.t, y + 11], c.ink, 2);
      },
      read(st) { const sp = span(st.X, st.Y), v = sp ? (sp[1] - sp[0]) / PI : 0; return `X が含まれる時間の合計：${f(v, 2)}π　→ ${half(sp) ? "π/2 以上（赤い跡）" : "π/2 より短い（灰色の跡）"}`; } });
  };
  FIG_TASKS.i21 = ["点 X をつまんで動かし、赤い跡と灰色の跡の境目をひと回りさぐる", "境目の上の X で、下の帯の端がどこにあるか、場所を変えて見比べる"];

  PROBLEMS.push(
{ id: "i21", field: "積分法", title: "半分以上の時間おおわれる点", scope: "理系", min: 35, lv: 3, fig: "i21",
  st: R`座標平面上に半径 1 の円板（周および内部）$D$ がある。$D$ は、時刻 $t$ における中心の座標が $(\cos t,\ \sin t)$ となるように、$t=0$ から $t=\pi$ まで動く。この間に $D$ に含まれている時間の合計が $\dfrac\pi2$ 以上であるような点全体がつくる図形の面積を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`点 X を 1 つ固定し、X が $D$ に含まれるような時刻 $t$ の範囲を、X の位置で表す`, ok: 1, why: R`条件は「時間の長さ」についてのものです。$t$ の範囲がわかれば、その長さが $\frac\pi2$ 以上という不等式になります。` },
    { t: R`$D$ が通過する範囲の面積を求め、時間が半分なので 2 で割る`, c: "trans", why: R`通過する範囲は、一度でも含まれる点の集まりです。含まれる時間は点ごとに違うので、面積を半分にしても条件とは結びつきません。` },
    { t: R`ちょうど中央の時刻 $t=\frac\pi2$ の円板を答えとする`, c: "nec", why: R`条件をみたす点がこの円板に入ることは正しいです。ただし、この円板の点がすべて条件をみたすとは限りません。たとえば $(0,2)$ は一瞬しか含まれません。` },
    { t: R`時刻 $s$ の円板と時刻 $s+\frac\pi2$ の円板の共通部分を考え、$0\le s\le\frac\pi2$ で動かしたときの通過範囲を求める`, c: "fix", why: R`含まれる時刻がひと続きになることを示せば正しい方法ですが、遠回りです。動く共通部分の通過範囲を、改めて求めることになります。` } ] },
  key: { q: R`$\mathrm X(r\cos\theta,\ r\sin\theta)$（$0<r\le2$, $-\frac\pi2\le\theta<\frac{3\pi}2$） とし、$\cos\alpha=\frac r2\ \left(0\le\alpha<\frac\pi2\right)$ とおく。X が $D$ に含まれる時刻は、$\theta-\alpha\le t\le\theta+\alpha$ と $0\le t\le\pi$ の共通部分である。その長さが $\frac\pi2$ 以上になる条件は？`, opts: [
    { t: R`$2\alpha\ge\frac\pi2,\ \theta+\alpha\ge\frac\pi2,\ \pi-(\theta-\alpha)\ge\frac\pi2$ がすべて成り立つ`, ok: 1, why: R`共通部分の左端は $0$ と $\theta-\alpha$ の大きいほう、右端は $\pi$ と $\theta+\alpha$ の小さいほうです。どの組み合わせでも差が $\frac\pi2$ 以上になればよいので、この 3 つになります。` },
    { t: R`$2\alpha\ge\frac\pi2$`, c: "dom", why: R`動くのは $0\le t\le\pi$ の間だけです。$\theta-\alpha<0$ や $\theta+\alpha>\pi$ のときは、はみ出した分が時間に入りません。` },
    { t: R`$\theta-\alpha\ge0,\ \theta+\alpha\le\pi,\ 2\alpha\ge\frac\pi2$ がすべて成り立つ`, c: "case", why: R`端ではみ出していても、残りの長さが $\frac\pi2$ 以上なら条件をみたします。はみ出す場合を捨てすぎています。` },
    { t: R`$2\alpha\ge\frac\pi2,\ \theta+\alpha\ge\frac\pi2,\ \pi-(\theta-\alpha)\ge\frac\pi2$ の少なくとも 1 つが成り立つ`, c: "trans", why: R`右端のほうが小さい、左端のほうが大きい、という制限は同時にかかります。1 つだけでは足りません。` } ] },
  calc: [
    { q: R`点 $(0,1)$ が $D$ に含まれている時間の長さは？`, ans: "2*pi/3", hint: R`$(\cos t,\sin t)$ と $(0,1)$ の距離が 1 以下になる $t$ を求めます。`,
      traps: [["pi/3", R`$\cos\alpha=\frac12$ の $\alpha$ だけを答えています。$\frac\pi2-\alpha\le t\le\frac\pi2+\alpha$ なので、長さは $2\alpha$ です。`, "alg"], ["5*pi/6", R`含まれなくなる時刻です。含まれ始めるのは $t=\frac\pi6$ なので、その分を引きます。`, "trans"]], after: R`距離の 2 乗は $2-2\sin t$ です。$\sin t\ge\frac12$ から $\frac\pi6\le t\le\frac{5\pi}6$ となります。` },
    { q: R`求める図形のうち、$y\ge1$ の部分の面積は？`, ans: "pi/2-1", hint: R`この部分は、円 $x^2+y^2=2$ と直線 $y=1$ で囲まれています。$\int_1^{\sqrt2}2\sqrt{2-y^2}\,dy$ です。`,
      traps: [["pi/2", R`中心角 $\frac\pi2$、半径 $\sqrt2$ の扇形の面積です。原点と 2 点 $(\pm1,1)$ がつくる三角形の面積 1 を引きます。`, "alg"], ["pi/4-1/2", R`$x\ge0$ の側だけの面積です。左右を合わせて 2 倍します。`, "alg"]], after: R`$y=\sqrt2\sin u$ とおくと $\int_{\frac\pi4}^{\frac\pi2}4\cos^2u\,du=\frac\pi2-1$ です。` },
    { q: "求める面積は？", ans: "pi-1", hint: R`求める図形は、2 つの円板 $x^2+y^2\le2$ と $x^2+(y-1)^2\le1$ の共通部分です。`,
      traps: [["2*pi", R`$r\le\sqrt2$ しか使っていません。たとえば $(0,-1)$ は、$D$ に一度も含まれません。始まりと終わりで切れる分を考えます。`, "dom"], ["pi", R`時刻 $\frac\pi2$ の円板全体の面積です。この円板のうち $r>\sqrt2$ の部分は、含まれる時間が $\frac\pi2$ より短くなります。`, "nec"], ["3*pi", R`一度でも $D$ に含まれる点全体の面積です。半径 2 の半円と、半径 1 の半円 2 つを合わせた値になります。`, "trans"]], after: R`$y\le1$ の部分は半径 1 の半円で $\frac\pi2$、$y\ge1$ の部分は $\frac\pi2-1$ です。` } ],
  hole: { lines: [
    { t: R`原点 O から時刻 $t$ の中心までの距離は 1 だから、O はつねに $D$ に含まれる。O 以外の点を $\mathrm X(r\cos\theta,\ r\sin\theta)\ (r>0)$ とすると、時刻 $t$ に X が $D$ に含まれる条件は $r\le2\cos(t-\theta)$ である。`, why: R`中心との距離の 2 乗は $r^2-2r\cos(t-\theta)+1$ です。これが 1 以下という式を整理し、$r>0$ で割っています。` },
    { t: R`$\cos(t-\theta)\ge\frac r2>0$ となる $t$ の範囲は、あるとすれば、両端を含み、幅が $\pi$ より小さい区間が、$2\pi$ ごとに並んだものである。区間と区間の間は $\pi$ より大きく空くから、$0\le t\le\pi$ のうち X が $D$ に含まれる $t$ の全体は、空でなければ、両端を含む 1 つの区間（1 点だけの場合もある）である。`, why: R`$0<r\le2$ のとき、$\cos\alpha=\frac r2\ \left(0\le\alpha<\frac\pi2\right)$ とおくと、区間の幅は $2\alpha<\pi$、間は $2\pi-2\alpha>\pi$ です。長さ $\pi$ の範囲 $0\le t\le\pi$ が 2 つの区間にかかることはありません。` },
    { t: R`この区間の長さが $\frac\pi2$ 以上ならば、区間は $t=\frac\pi2$ を含む。含まないとすると、$0\le t<\frac\pi2$ か $\frac\pi2<t\le\pi$ のどちらかに収まり、長さが $\frac\pi2$ より短くなるからである。`, why: R`区間は両端を含むので、端の時刻も $\frac\pi2$ には届きません。したがって、長さは $\frac\pi2$ ちょうどにもなりません。` },
    { t: R`したがって、条件をみたす点は時刻 $\frac\pi2$ の円板に含まれる。すなわち $x^2+(y-1)^2\le1$ が必要である。`, why: R`時刻 $\frac\pi2$ の中心は $(0,1)$ です。必要条件として正しい結論です。` },
    { t: R`この円板は時刻 $\frac\pi2$ の $D$ そのもので、含まれる時間が最も長い位置にあるから、求める図形はこの円板であり、面積は $\pi$ である。`, bad: 1 } ],
    c: "nec", fix: R`必要条件を求めただけで、円板の点がすべて条件をみたすかどうかを確かめていません。点 $(0,2)$ はこの円板の周上にありますが、$D$ に含まれるのは $t=\frac\pi2$ の一瞬だけです。$\cos\alpha=\frac r2$ とおくと含まれる時間は $2\alpha$ 以下なので、$2\alpha\ge\frac\pi2$、つまり $r\le\sqrt2$ も必要です。求める図形は 2 つの円板の共通部分で、面積は $\pi-1$ になります。` },
  model: [
    R`時刻 $t$ の $D$ の中心を $\mathrm C(\cos t,\ \sin t)$ とする。原点 O は $\mathrm{OC}=1$ よりつねに $D$ に含まれるので、条件をみたす。O 以外の点を $\mathrm X(r\cos\theta,\ r\sin\theta)$（$r>0$, $-\dfrac\pi2\le\theta<\dfrac{3\pi}2$） とおく。`,
    R`X が時刻 $t$ に $D$ に含まれる条件は $\mathrm{CX}^2=r^2-2r\cos(t-\theta)+1\le1$、すなわち $\cos(t-\theta)\ge\dfrac r2\ \cdots$①。$r>2$ のとき①をみたす $t$ はなく、X は条件をみたさない。以下 $0<r\le2$ とし、$\cos\alpha=\dfrac r2,\ 0\le\alpha<\dfrac\pi2$ とおく。`,
    R`$0\le t\le\pi$ のとき $-\dfrac{3\pi}2<t-\theta\le\dfrac{3\pi}2$ である。この範囲で余弦が正になるのは $-\dfrac\pi2<t-\theta<\dfrac\pi2$ のときだけだから、①は $-\alpha\le t-\theta\le\alpha$ と同値である。よって、X が $D$ に含まれる時刻 $t$ の全体は、$\theta-\alpha\le t\le\theta+\alpha$ と $0\le t\le\pi$ の共通部分である。`,
    R`この共通部分は、左端が $0$ と $\theta-\alpha$ の小さくないほう、右端が $\pi$ と $\theta+\alpha$ の大きくないほうの区間（または空集合）である。その長さが $\dfrac\pi2$ 以上である条件は、右端の候補 $\pi,\ \theta+\alpha$ のどちらから左端の候補 $0,\ \theta-\alpha$ のどちらを引いても $\dfrac\pi2$ 以上になること、すなわち $\theta+\alpha\ge\dfrac\pi2,\ \pi-(\theta-\alpha)\ge\dfrac\pi2,\ 2\alpha\ge\dfrac\pi2$ である（$\pi-0\ge\dfrac\pi2$ はつねに成り立つ）。これは $\alpha\ge\left|\theta-\dfrac\pi2\right|$ かつ $\alpha\ge\dfrac\pi4$ と同値である。`,
    R`$\left|\theta-\dfrac\pi2\right|\le\pi$ であり、余弦は 0 から $\pi$ までの範囲で減少するから、この条件は $\cos\alpha\le\cos\left(\theta-\dfrac\pi2\right)=\sin\theta$ かつ $\cos\alpha\le\dfrac1{\sqrt2}$、すなわち $r\le2\sin\theta$ かつ $r\le\sqrt2$ と同値である。$r>0$ だから、第 1 式は $r^2\le2r\sin\theta$ と同値である。`,
    R`$\mathrm X(x,y)$ とすると、条件は $x^2+y^2\le2y$ かつ $x^2+y^2\le2$ である。これは $r\le2$ をみたし、原点 O もこの 2 式をみたす。よって、求める図形は 2 つの円板 $x^2+(y-1)^2\le1$ と $x^2+y^2\le2$ の共通部分である。`,
    R`$y\le1$ のとき $2y\le2$ だから、条件は $x^2+(y-1)^2\le1$ だけになり、この部分は半径 1 の半円で、面積は $\dfrac\pi2$ である。$y\ge1$ のとき $2y\ge2$ だから、条件は $x^2+y^2\le2$ だけになり、この部分の面積は $\displaystyle\int_1^{\sqrt2}2\sqrt{2-y^2}\,dy$ である。`,
    R`$y=\sqrt2\sin u$ とおくと $\displaystyle\int_1^{\sqrt2}2\sqrt{2-y^2}\,dy=\int_{\frac\pi4}^{\frac\pi2}4\cos^2u\,du=\Bigl[2u+\sin2u\Bigr]_{\frac\pi4}^{\frac\pi2}=\dfrac\pi2-1$。したがって、求める面積は $\dfrac\pi2+\left(\dfrac\pi2-1\right)=\pi-1$ である。` ],
  note: R`2 つの条件には、それぞれ意味があります。$x^2+(y-1)^2\le1$ は、ちょうど中央の時刻に含まれているという条件です。$x^2+y^2\le2$ は、始まりや終わりで切れなかったとしても時間が足りるという条件です。$y\ge1$ の部分の面積は、中心角 $\frac\pi2$、半径 $\sqrt2$ の扇形から三角形を引いても求められます。` }
  );
}
