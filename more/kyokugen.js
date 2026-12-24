/* 極限（l11, l12, l13） */
{
  const { make, seg, poly, dot, txt, plot, path, f } = FIGS.kit;

  /* l11: 0≦a_1 から始めた粗い評価 2^(n−1)≦a_n≦2^n を、漸化式に k 回入れたときの a_n−2^(n−1) の範囲 */
  FIGS.l11 = host => {
    const N = 9, step = (n, d) => { const p = 2 ** n, a = p / 2 + d; return a / (Math.sqrt(p * p + a) + p); };
    const range = (n, k) => { let j = Math.max(1, n - k), lo = 0, hi = k >= n ? 0 : 2 ** (j - 1); for (; j < n; j++) { lo = step(j, lo); hi = step(j, hi); } return [lo, hi]; };
    const real = n => range(n, n)[0];
    return make(host, { id: "l11", label: "横軸がn、縦軸がa_nから2のn−1乗を引いた差の図。不等式からわかる範囲を縦の帯で、実際の値を点で示す", h: 310, state: { k: 0 },
      controls: [{ id: "k", label: "漸化式に入れた回数", min: 0, max: 3, step: 1 }],
      draw(x, w, h, st, c) {
        const B = [40, 40, w - 60, h - 78], P = plot(B, [.4, N + .6], [0, 1.1]), bw = Math.min(26, B[2] / N * .5);
        txt(x, "第 n 項から 2^n^−^1 を引いた差", [6, 14], c.sub, { s: 13 });
        [0, .5, 1].forEach(v => { seg(x, P(.4, v), P(N + .6, v), c.line, 1); txt(x, String(v), [B[0] - 7, P(0, v)[1]], c.sub, { a: "right", s: 12 }); });
        for (let n = 1; n <= N; n++) { const [lo, hi] = range(n, st.k), X = P(n, 0)[0], y0 = P(0, lo)[1], out = hi > 1.1, y1 = P(0, Math.min(hi, 1.1))[1];
          x.fillStyle = c.fill; x.fillRect(X - bw / 2, y1, bw, y0 - y1); seg(x, [X - bw / 2, y0], [X + bw / 2, y0], c.noki, 2);
          if (out) poly(x, [[X - 5, y1 - 3], [X + 5, y1 - 3], [X, y1 - 11]], c.noki); else seg(x, [X - bw / 2, y1], [X + bw / 2, y1], c.noki, 2);
          dot(x, P(n, real(n)), 3.8, c.ink); txt(x, String(n), [X, B[1] + B[3] + 15], c.sub, { a: "center", s: 13 }); }
        seg(x, P(.4, .25), P(N + .6, .25), c.red, 1.4, [5, 4]); txt(x, "1/4", [B[0] - 7, P(0, .25)[1]], c.red, { a: "right", s: 12, b: 1 });
        txt(x, "n", [B[0] + B[2] + 8, B[1] + B[3] + 15], c.sub, { s: 13 });
      },
      read(st) { const [lo, hi] = range(N, st.k); return `n = ${N} のときの差の範囲：${st.k ? `約 ${f(lo, 4)} から約 ${f(hi, 4)}` : `${lo} から ${hi}`} まで`; } });
  };
  FIG_TASKS.l11 = ["回数を 0 から 1 に変えると、右のほうの帯の長さがどう変わるかを見る", "回数を 2 にし、n が大きい所の帯がどの高さに縮むかを確かめる"];

  /* l12: 1 辺 1 の正 n 角形の最長と 2 番目の対角線。右（下）に n×差の点を並べる */
  FIGS.l12 = host => {
    const LM = n => { const t = Math.PI / n, m = Math.floor(n / 2); return [Math.sin(m * t) / Math.sin(t), Math.sin((m - 1) * t) / Math.sin(t)]; }, nd = n => { const [L, M] = LM(n); return n * (L - M); };
    return make(host, { id: "l12", label: "正n角形と、1つの頂点から引いた最長の対角線と2番目に長い対角線。隣に、nと長さの差の積をnごとに並べた図", h: w => w > 480 ? 300 : 500, state: { n: 8 },
      controls: [{ id: "n", label: "n", min: 6, max: 30, step: 1 }],
      draw(x, w, h, st, c) {
        const wide = w > 480, n = st.n, m = Math.floor(n / 2), S = wide ? h : 250, cx = wide ? w * .23 : w / 2, cy = S / 2 + 12, r = Math.min(S / 2 - 26, wide ? w * .2 : 110);
        const V = k => [cx + r * Math.sin(2 * Math.PI * k / n), cy - r * Math.cos(2 * Math.PI * k / n)], pts = Array.from({ length: n }, (_, k) => V(k));
        x.strokeStyle = c.line; x.lineWidth = 1; x.setLineDash([3, 4]); x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.stroke(); x.setLineDash([]);
        poly(x, pts, c.fill, c.sub, 1.4); seg(x, V(0), V(m - 1), c.noki, 2.4); seg(x, V(0), V(m), c.red, 2.4); dot(x, [cx, cy], 3, c.ink); dot(x, V(0), 4, c.ink);
        txt(x, "最長", [6, 14], c.red, { b: 1 }); txt(x, "2 番目", [44, 14], c.noki, { b: 1 }); txt(x, "点は外接円の中心", [96, 14], c.sub, { s: 12 });
        const B = wide ? [w * .5 + 30, 44, w * .5 - 52, h - 82] : [38, S + 50, w - 62, h - S - 84], P = plot(B, [5, 31], [0, 4]);
        txt(x, "n ×（最長 − 2 番目）", [B[0] - 26, B[1] - 26], c.sub, { s: 13 });
        seg(x, P(5, 0), P(31, 0), c.sub, 1); [[Math.PI, "π"], [Math.PI / 2, "π/2"]].forEach(([v, t]) => { seg(x, P(5, v), P(31, v), c.line, 1.4, [5, 4]); txt(x, t, [B[0] - 6, P(0, v)[1]], c.ink, { a: "right", s: 13 }); });
        for (let k = 6; k <= 30; k++) { const on = k === n, p = P(k, nd(k)); if (on) seg(x, P(k, 0), p, c.red, 1.4); dot(x, p, on ? 5.5 : 3, on ? c.red : k % 2 ? c.ink : c.paper, on ? c.red : c.ink); }
        [6, 12, 18, 24, 30].forEach(k => txt(x, String(k), [P(k, 0)[0], B[1] + B[3] + 14], c.sub, { a: "center", s: 12 })); txt(x, "n", [B[0] + B[2] + 8, B[1] + B[3] + 14], c.sub, { a: "center", s: 13 });
      },
      read(st) { const [L, M] = LM(st.n); return `最長 ${f(L)}　2 番目 ${f(M)}　差×${st.n} = ${f(nd(st.n))}`; } });
  };
  FIG_TASKS.l12 = ["n を 1 ずつ増やし、最長の対角線が中心を通るときと通らないときを見分ける", "中の空いた丸（n が偶数）と塗った丸（n が奇数）が、それぞれどの高さに近づくかを見る"];

  /* l13: 0<S≦1 を (1/a, 1/(a−1)] に区切り、残りの和がどの区間に入るかで次の項を決める。和は p/7 */
  FIGS.l13 = host => {
    const run = (p, k) => { const as = []; for (let i = 0; i < k; i++) { const a = Math.floor(7 / p) + 1; as.push(a); p = a * p - 7; } return { as, p, a: Math.floor(7 / p) + 1 }; }, F = p => p === 7 ? "1" : p + "/7";
    return make(host, { id: "l13", label: "0から1までの数直線を、1/a から 1/(a−1) までの区間に分け、残りの和が入る区間を示した図", h: 250, state: { p: 5, k: 0 },
      controls: [{ id: "p", label: "はじめの和（7 分の）", min: 1, max: 7, step: 1 }, { id: "k", label: "決めた項の数", min: 0, max: 6, step: 1 }],
      draw(x, w, h, st, c) {
        const { as, p, a } = run(st.p, st.k), T = p / 7, L = 16, W = w - 32, X = v => L + v * W, y = 78, z = 184;
        txt(x, st.k ? `${st.k} 項を決めたあとの残りの和 ${F(p)}` : `はじめの和 ${F(p)}`, [8, 14], c.ink, { b: 1 });
        for (let k = 2; k <= 40; k++) { x.fillStyle = k === a ? c.redfill : k % 2 ? c.wash : c.fill; x.fillRect(X(1 / k), y - 18, X(1 / (k - 1)) - X(1 / k), 36); if (k <= 40) seg(x, [X(1 / k), y - 18], [X(1 / k), y + 18], c.sub, k < 12 ? 1 : .4); }
        x.strokeStyle = c.sub; x.lineWidth = 1; x.strokeRect(L, y - 18, W, 36);
        [2, 3, 4, 5].forEach(k => { const mid = (X(1 / k) + X(1 / (k - 1))) / 2; if (X(1 / (k - 1)) - X(1 / k) > 13) txt(x, String(k), [mid, y], k === a ? c.red : c.ink, { a: "center", s: 14, b: k === a }); });
        [[1, "1"], [1 / 2, "1/2"], [1 / 3, "1/3"], [0, "0"]].forEach(([v, t]) => txt(x, t, [X(v), y + 30], c.sub, { a: "center", s: 12 }));
        poly(x, [[X(T) - 6, y - 33], [X(T) + 6, y - 33], [X(T), y - 21]], c.red);
        const l = w * .2, r = w * .8, U = v => l + (v - 1 / a) / (1 / (a - 1) - 1 / a) * (r - l);
        txt(x, `次の項が ${a} になる区間（拡大）`, [w / 2, z - 36], c.sub, { a: "center", s: 13 }); x.fillStyle = c.redfill; x.fillRect(l, z - 13, r - l, 26); seg(x, [l, z], [r, z], c.sub, 1.4);
        dot(x, [l, z], 5, c.paper, c.sub); dot(x, [r, z], 5, c.sub); dot(x, [U(T), z], 6.5, c.red);
        txt(x, `1/${a}`, [l, z + 26], c.sub, { a: "center" }); txt(x, a === 2 ? "1" : `1/${a - 1}`, [r, z + 26], c.sub, { a: "center" }); txt(x, "中の空いた丸は含まない", [w / 2, z + 50], c.sub, { a: "center", s: 12 });
      },
      read(st) { const { as, p, a } = run(st.p, st.k); return `決めた項 ${as.length ? as.join(", ") : "なし"}　次の項 ${a}`; } });
  };
  FIG_TASKS.l13 = ["決めた項の数を 1 つずつ増やし、残りの和と次の項がどう変わるかを見る", "残りの和が 1/7 になったとき、赤い点が区間のどこにあるかを確かめる"];

  PROBLEMS.push(
{ id: "l11", field: "極限", title: "2 の累乗からのずれ", scope: "理系", min: 20, lv: 2, fig: "l11",
  st: R`数列 $\{a_n\}$ を $a_1=1,\ a_{n+1}=\sqrt{4^n+a_n}\ (n=1,2,3,\dots)$ で定める。極限 $\displaystyle\lim_{n\to\infty}(a_n-2^{n-1})$ を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$a_{n+1}-2^n$ を、分子の有理化で $\dfrac{a_n}{\sqrt{4^n+a_n}+2^n}$ と直し、$a_n$ と $2^n$ の比を調べる`, ok: 1, why: R`限りなく大きくなるものどうしの差が、比の形に直ります。分母はほぼ $2\cdot2^n$ なので、$\dfrac{a_n}{2^n}$ の行き先がわかれば決まります。` },
    { t: R`$a_n$ は $4^n$ に比べて小さいから $a_{n+1}=2^n$ とみなし、極限は 0 とする`, c: "lim", why: R`比 $\dfrac{a_{n+1}}{2^n}$ が 1 に近づくことと、差 $a_{n+1}-2^n$ が 0 に近づくことは別です。たとえば $\sqrt{4^n+2^n}-2^n$ は $\dfrac12$ に近づきます。` },
    { t: R`一般項 $a_n$ を $n$ の式で表す`, c: "recur", why: R`$a_3=\sqrt{16+\sqrt5}$ のように根号が重なり、簡単な式になりません。大きさの評価があれば、一般項はなくても極限は決まります。` },
    { t: R`$a_2,a_3,a_4,\dots$ を小数で計算し、差が近づいていく値を答えとする`, c: "ground", why: R`値の予想には役立ちます。ただし、有限個の計算は、その先も近づき続けることの証明になりません。` } ] },
  key: { q: R`$0<a_n\le2^n$ がすべての $n$ で成り立つことがわかった。ここから $\dfrac{a_n}{2^n}$ の極限を正しく決める方法は？`, opts: [
    { t: R`漸化式にもどし、$\dfrac{a_{n+1}}{2^n}=\sqrt{1+\dfrac{a_n}{4^n}}$ と $0<\dfrac{a_n}{4^n}\le\dfrac1{2^n}$ を使う`, ok: 1, why: R`粗い評価でも、$4^n$ で割ると 0 に近づきます。$\dfrac{a_{n+1}}{2^n}\to1$ となるので、$\dfrac{a_{n+1}}{2^{n+1}}\to\dfrac12$ です。` },
    { t: R`$0<\dfrac{a_n}{2^n}\le1$ だから、極限は 1 とする`, c: "eq", why: R`1 以下であることしか言えていません。1 に近づくとは限らず、実際の極限は $\dfrac12$ です。` },
    { t: R`$a_n\ge2^{n-1}$ と合わせて $\dfrac12\le\dfrac{a_n}{2^n}\le1$ とし、はさみうちの原理を使う`, c: "lim", why: R`不等式は正しいのですが、両端が $\dfrac12$ と 1 で違います。はさみうちの原理は、両端が同じ値に近づくときに使えます。` },
    { t: R`$\dfrac{a_n}{2^n}$ の極限を $\beta$ とおき、$\beta=\sqrt{1+\beta}$ を解く`, c: "alg", why: R`$b_n=\dfrac{a_n}{2^n}$ とおくと、漸化式は $b_{n+1}=\dfrac12\sqrt{1+\dfrac{b_n}{2^n}}$ です。$\beta=\sqrt{1+\beta}$ にはなりません。収束することも、まだ示していません。` } ] },
  calc: [
    { q: R`$\displaystyle\lim_{n\to\infty}\frac{a_n}{2^n}$ の値は？`, ans: "1/2", hint: R`$\dfrac{a_{n+1}}{2^n}=\sqrt{1+\dfrac{a_n}{4^n}}$ の極限を先に求めます。左辺の分母は $2^{n+1}$ ではありません。`,
      traps: [["1", R`それは $\dfrac{a_{n+1}}{2^n}$ の極限です。番号をそろえて $\dfrac{a_{n+1}}{2^{n+1}}$ にすると、半分になります。`, "init"], ["0", R`それは $\dfrac{a_n}{4^n}$ の極限です。$2^n$ で割ったときは 0 になりません。`, "lim"]], after: R`$a_n$ の大きさは、ほぼ $2^{n-1}$ です。` },
    { q: R`$\displaystyle\lim_{n\to\infty}(a_n-2^{n-1})$ の値は？`, ans: "1/4", hint: R`$a_{n+1}-2^n=\dfrac{a_n}{\sqrt{4^n+a_n}+2^n}$ の分母と分子を $2^n$ で割ります。`,
      traps: [["1/2", R`$\dfrac{a_n}{2^n}$ を 1 に近づくとした値です。$a_n$ はほぼ $2^{n-1}$ なので、この比は $\dfrac12$ に近づきます。`, "init"], ["0", R`比 $\dfrac{a_n}{2^{n-1}}$ が 1 に近づいても、差が 0 に近づくとは限りません。有理化して確かめます。`, "lim"]], after: R`分子が $\dfrac12$、分母が $1+1$ に近づきます。$a_6-2^5=0.2530\cdots$ と、早くから近い値になります。` } ],
  hole: { lines: [
    { t: R`すべての $n$ で $a_n>0$ だから $a_{n+1}=\sqrt{4^n+a_n}>2^n$ であり、$a_1=1$ と合わせて $a_n\ge2^{n-1}$ である。`, why: R`$n\ge2$ では $a_n>2^{n-1}$、$n=1$ では等号です。` },
    { t: R`また $a_n\le2^n$ である。$a_1=1\le2$ であり、$a_n\le2^n$ ならば $a_{n+1}\le\sqrt{4^n+2^n}\le\sqrt{2\cdot4^n}<2^{n+1}$ となるからである。`, why: R`数学的帰納法です。$\sqrt2\cdot2^n<2\cdot2^n$ を使っています。` },
    { t: R`$b_n=\dfrac{a_n}{2^n}$ とおくと $\dfrac12\le b_n\le1$ であり、漸化式は $b_{n+1}=\dfrac12\sqrt{1+\dfrac{b_n}{2^n}}$ となる。`, why: R`漸化式の両辺を $2^{n+1}$ で割り、$\dfrac{a_n}{4^n}=\dfrac{b_n}{2^n}$ を使っています。` },
    { t: R`$b_n$ はつねに $\dfrac12$ 以上 1 以下だから、ある値 $\beta$ に収束する。$n\to\infty$ として $\beta=\dfrac12$ である。`, bad: 1 },
    { t: R`$a_{n+1}-2^n=\dfrac{a_n}{\sqrt{4^n+a_n}+2^n}=\dfrac{b_n}{2b_{n+1}+1}$ である。`, why: R`分母と分子を $2^n$ で割ると、$\dfrac{\sqrt{4^n+a_n}}{2^n}=\dfrac{a_{n+1}}{2^n}=2b_{n+1}$ です。` } ],
    c: "lim", fix: R`決まった範囲に入っているだけでは、収束するとは言えません。たとえば $\dfrac34+\dfrac{(-1)^n}4$ は、$\dfrac12$ と 1 を行き来します。ここでは収束を仮定する必要がありません。$0<b_n\le1$ から $0<\dfrac{b_n}{2^n}\le\dfrac1{2^n}$ なので、はさみうちの原理より $\dfrac{b_n}{2^n}\to0$ です。これを漸化式に入れると $b_{n+1}\to\dfrac12$ が出て、収束することも同時に示せます。` },
  model: [
    R`$a_1=1>0$ であり、$a_n>0$ ならば $a_{n+1}=\sqrt{4^n+a_n}>0$ だから、すべての正の整数 $n$ で $a_n>0$ である。`,
    R`すべての正の整数 $n$ で $a_n\le2^n$ …① が成り立つことを、数学的帰納法で示す。$n=1$ のとき $a_1=1\le2$ で成り立つ。ある $n$ で $a_n\le2^n$ とすると、$2^n\le4^n$ だから $a_{n+1}=\sqrt{4^n+a_n}\le\sqrt{4^n+4^n}=\sqrt2\cdot2^n<2^{n+1}$ となり、$n+1$ でも成り立つ。`,
    R`①より $0<\dfrac{a_n}{4^n}\le\dfrac1{2^n}$ で、$\dfrac1{2^n}\to0$ だから、はさみうちの原理より $\displaystyle\lim_{n\to\infty}\frac{a_n}{4^n}=0$ …②。`,
    R`漸化式の両辺を $2^n$ で割ると $\dfrac{a_{n+1}}{2^n}=\sqrt{1+\dfrac{a_n}{4^n}}$ だから、②より $\displaystyle\lim_{n\to\infty}\frac{a_{n+1}}{2^n}=1$ …③。よって $\displaystyle\lim_{n\to\infty}\frac{a_{n+1}}{2^{n+1}}=\frac12$、すなわち $\displaystyle\lim_{n\to\infty}\frac{a_n}{2^n}=\frac12$ …④。`,
    R`$a_{n+1}{}^2-(2^n)^2=a_n$ だから、$a_{n+1}-2^n=\dfrac{a_n}{a_{n+1}+2^n}=\dfrac{\dfrac{a_n}{2^n}}{\dfrac{a_{n+1}}{2^n}+1}$。③、④より、$n\to\infty$ のとき右辺は $\dfrac{\frac12}{1+1}=\dfrac14$ に収束する。`,
    R`したがって $\displaystyle\lim_{n\to\infty}(a_n-2^{n-1})=\lim_{n\to\infty}(a_{n+1}-2^n)=\frac14$。` ],
  note: R`粗い評価 $a_n\le2^n$ を漸化式に入れると、$a_{n+1}\le\sqrt{4^n+2^n}<2^n+\dfrac12$ という、ずっと細かい評価が手に入ります。$a_n$ の見積もりの誤差は、$a_{n+1}$ ではおよそ $2\cdot2^n$ で割られるからです。初項を別の正の数にしても極限は $\dfrac14$ のままで、はじめのずれも同じしくみで消えます。` },

{ id: "l12", field: "極限", title: "最も長い対角線と 2 番目の差", scope: "理系", min: 25, lv: 2, fig: "l12",
  st: R`$n$ を 6 以上の整数とする。1 辺の長さが 1 の正 $n$ 角形の対角線の長さのうち、最も大きい値を $L_n$、2 番目に大きい値を $M_n$ とする。ただし、長さの等しい対角線は、まとめて 1 つの値と数える。数列 $\{n(L_n-M_n)\}\ (n=6,7,8,\dots)$ が収束するかどうかを調べ、収束するならばその極限値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`外接円の半径と $\sin$ で対角線の長さを表し、$n$ の偶奇で分けて $L_n,\ M_n$ を求める`, ok: 1, why: R`対角線は外接円の弦なので、中心角だけで長さが決まります。中心を通る対角線があるのは $n$ が偶数のときだけなので、式が 2 通りになります。` },
    { t: R`$n$ が大きいと正 $n$ 角形は円に近いので、$L_n-M_n$ を 0 とみなし、極限は 0 とする`, c: "lim", why: R`差が 0 に近づいても、限りなく大きくなる $n$ をかけています。どのくらいの速さで 0 に近づくかを調べないと決まりません。` },
    { t: R`頂点の座標をすべておき、2 点間の距離の 2 乗を比べる`, c: "fix", why: R`間違いではありませんが、遠回りです。円周上の 2 点の距離は、中心角を使えば $\sin$ 1 つで書けます。` },
    { t: R`$n=2m$ とおいて $L_n-M_n$ を求め、$m\to\infty$ としたものを答えとする`, c: "case", why: R`偶数の $n$ だけを調べたことになります。$n$ が奇数のときは中心を通る対角線がなく、別の式になります。` } ] },
  key: { q: R`$\theta=\dfrac\pi n$ とおく。$n$ が奇数のとき、$L_n-M_n$ を整理した式は？`, opts: [
    { t: R`$2\sin\dfrac\theta2$`, ok: 1, why: R`$L_n=\dfrac{\cos\frac\theta2}{\sin\theta},\ M_n=\dfrac{\cos\frac{3\theta}2}{\sin\theta}$ で、分子の差は $2\sin\theta\sin\dfrac\theta2$ です。` },
    { t: R`$\tan\dfrac\theta2$`, c: "case", why: R`$n$ が偶数のときの式です。このときは $L_n=\dfrac1{\sin\theta},\ M_n=\dfrac{\cos\theta}{\sin\theta}$ となります。` },
    { t: R`$2\sin\theta\sin\dfrac\theta2$`, c: "alg", why: R`分子の差だけの式です。外接円の直径 $\dfrac1{\sin\theta}$ をかけるので、$\sin\theta$ は約分で消えます。` },
    { t: R`$\sin\dfrac\theta2$`, c: "alg", why: R`$\cos A-\cos B=-2\sin\dfrac{A+B}2\sin\dfrac{A-B}2$ の係数 2 が落ちています。` } ] },
  calc: [
    { q: R`$n$ が偶数のとき、$n$ を限りなく大きくすると、$n(L_n-M_n)$ はどんな値に近づくか。`, ans: "pi/2", hint: R`$L_n-M_n=\dfrac{1-\cos\theta}{\sin\theta}=\tan\dfrac\theta2$、$\theta=\dfrac\pi n$ です。`,
      traps: [["pi/4", R`外接円の半径を、最も長い対角線としていませんか。$n$ が偶数のとき、$L_n$ は直径です。`, "trans"], ["pi", R`$1-\cos\theta$ を $\theta^2$ と同じ大きさとした値です。$\dfrac{1-\cos\theta}{\theta^2}$ は $\dfrac12$ に近づきます。`, "alg"], ["0", R`$L_n-M_n$ だけの極限です。$n$ をかけてから極限をとります。`, "lim"]], after: R`$n\tan\dfrac\pi{2n}=\dfrac\pi2\cdot\dfrac{\tan\frac\pi{2n}}{\frac\pi{2n}}$ です。` },
    { q: R`$n$ が奇数のとき、$n$ を限りなく大きくすると、$n(L_n-M_n)$ はどんな値に近づくか。`, ans: "pi", hint: R`$n=2m+1$ とおきます。最も長い対角線の中心角の半分は $\dfrac{m\pi}n=\dfrac\pi2-\dfrac\pi{2n}$ です。`,
      traps: [["pi/2", R`$n$ が偶数のときの値です。奇数のときは、最も長い対角線も中心を通りません。`, "case"], ["pi/8", R`最も長い対角線を直径としていませんか。$n$ が奇数のとき、$L_n$ は直径より少し短くなります。`, "ground"]], after: R`偶数のときの 2 倍です。2 つの値が違うので、数列全体としては収束しません。` } ],
  hole: { lines: [
    { t: R`$\theta=\dfrac\pi n$ とおく。外接円の半径を $R$ とすると、1 辺の長さが 1 だから $2R\sin\theta=1$ である。`, why: R`1 辺の中心角は $2\theta$ なので、弦の長さは $2R\sin\theta$ です。` },
    { t: R`対角線の長さは $2R\sin k\theta$（$k$ は $2\le k\le\dfrac n2$ をみたす整数）で表され、$k$ が大きいほど長い。`, why: R`中心角 $2k\theta$ が $\pi$ 以下になる側で測っています。$0<k\theta\le\dfrac\pi2$ なので、$\sin k\theta$ は増加します。` },
    { t: R`$k\theta=\dfrac\pi2$ のとき最も長く、その 1 つ手前が 2 番目だから、$L_n=2R,\ M_n=2R\sin\left(\dfrac\pi2-\theta\right)=2R\cos\theta$ である。`, bad: 1 },
    { t: R`$\dfrac{1-\cos\theta}{\sin\theta}=\dfrac{2\sin^2\frac\theta2}{2\sin\frac\theta2\cos\frac\theta2}=\tan\dfrac\theta2$ である。`, why: R`半角の公式と 2 倍角の公式で、$0<\theta<\pi$ で成り立つ等式です。` },
    { t: R`$\displaystyle\lim_{n\to\infty}n\tan\frac\pi{2n}=\lim_{n\to\infty}\frac\pi2\cdot\frac{\tan\frac\pi{2n}}{\frac\pi{2n}}=\frac\pi2$ である。`, why: R`$x\to0$ のとき $\dfrac{\tan x}x\to1$ です。この極限の計算は正しいです。` } ],
    c: "case", fix: R`$k\theta=\dfrac\pi2$ となる整数 $k$ は $k=\dfrac n2$ なので、$n$ が偶数のときしかありません。$n$ が奇数のときは $k=\dfrac{n-1}2$ が最大で、$k\theta=\dfrac\pi2-\dfrac\theta2$ です。よって $L_n=2R\cos\dfrac\theta2,\ M_n=2R\cos\dfrac{3\theta}2$ となり、$n(L_n-M_n)$ は $\pi$ に近づきます。偶数だけを見て「$\dfrac\pi2$ に収束する」とすると、結論が変わります。` },
  model: [
    R`$\theta=\dfrac\pi n$ とおき、正 $n$ 角形の外接円の半径を $R$ とする。1 辺に対する中心角は $2\theta$ だから、$2R\sin\theta=1$、すなわち $2R=\dfrac1{\sin\theta}$ である。`,
    R`1 つの対角線の両端を結ぶ 2 つの弧のうち、長くないほうに含まれる辺の本数を $k$ とすると、$k$ は $2\le k\le\dfrac n2$ をみたす整数で、この範囲のすべての値をとる。その対角線に対する中心角は $2k\theta$ だから、長さは $2R\sin k\theta=\dfrac{\sin k\theta}{\sin\theta}$ である。$0<k\theta\le\dfrac\pi2$ だから、長さは $k$ が大きいほど大きい。$n\ge6$ より、$k$ のとりうる値は 2 個以上ある。`,
    R`**(i) $n$ が偶数のとき** $k$ の最大値は $\dfrac n2$、その次は $\dfrac n2-1$ で、$k\theta$ はそれぞれ $\dfrac\pi2,\ \dfrac\pi2-\theta$ である。よって $L_n-M_n=\dfrac{1-\cos\theta}{\sin\theta}=\dfrac{2\sin^2\frac\theta2}{2\sin\frac\theta2\cos\frac\theta2}=\tan\dfrac\theta2$ であり、$n(L_n-M_n)=n\tan\dfrac\pi{2n}=\dfrac\pi2\cdot\dfrac{\tan\frac\pi{2n}}{\frac\pi{2n}}$。`,
    R`$n$ が偶数の値をとりながら限りなく大きくなるとき、$\dfrac\pi{2n}\to0$ だから、$n(L_n-M_n)$ は $\dfrac\pi2$ に近づく。`,
    R`**(ii) $n$ が奇数のとき** $k$ の最大値は $\dfrac{n-1}2$、その次は $\dfrac{n-3}2$ で、$k\theta$ はそれぞれ $\dfrac\pi2-\dfrac\theta2,\ \dfrac\pi2-\dfrac{3\theta}2$ である。よって $L_n-M_n=\dfrac{\cos\frac\theta2-\cos\frac{3\theta}2}{\sin\theta}=\dfrac{2\sin\theta\sin\frac\theta2}{\sin\theta}=2\sin\dfrac\theta2$ であり、$n(L_n-M_n)=2n\sin\dfrac\pi{2n}=\pi\cdot\dfrac{\sin\frac\pi{2n}}{\frac\pi{2n}}$。`,
    R`$n$ が奇数の値をとりながら限りなく大きくなるとき、$n(L_n-M_n)$ は $\pi$ に近づく。`,
    R`数列 $\{n(L_n-M_n)\}$ が $\alpha$ に収束するとすれば、偶数番目だけをとっても奇数番目だけをとっても $\alpha$ に近づくから、$\alpha=\dfrac\pi2$ かつ $\alpha=\pi$ となり、矛盾する。したがって、この数列は**収束しない**。` ],
  note: R`$k\theta=\dfrac\pi2$ となる対角線が直径です。偶数のとき、2 本の対角線の $k\theta$ は $\dfrac\pi2$ から $0$ と $\theta$ だけずれ、奇数のときは $\dfrac\theta2$ と $\dfrac{3\theta}2$ だけずれます。$\sin$ は $\dfrac\pi2$ の近くで、ずれの 2 乗にほぼ比例して小さくなるので、差は $\theta^2-0$ と $\dfrac94\theta^2-\dfrac14\theta^2=2\theta^2$ の比、つまり $1:2$ になります。` },

{ id: "l13", field: "極限", title: "和から数列を 1 項ずつ決める", scope: "理系", min: 30, lv: 3, fig: "l13",
  st: R`正の整数からなる数列 $\{a_n\}$ は $a_1\le a_2\le a_3\le\cdots$ をみたし、無限級数 $\dfrac1{a_1}+\dfrac1{a_1a_2}+\dfrac1{a_1a_2a_3}+\cdots+\dfrac1{a_1a_2\cdots a_n}+\cdots$ は収束して、その和は $\dfrac57$ である。このような数列 $\{a_n\}$ をすべて求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`和を $a_1$ だけの式ではさんで $a_1$ を決める。残りも同じ形の級数なので、これをくり返す`, ok: 1, why: R`$a_n\ge a_1$ なので、和は公比 $\dfrac1{a_1}$ の無限等比級数の和をこえません。先頭から 1 項ずつ、整数がしぼれます。` },
    { t: R`$\dfrac57$ を、分子が 1 の分数の和に分ける方法をすべてさがす`, c: "fix", why: R`項の数が限りなくあるので、分け方をすべて調べることはできません。大きさで $a_1$ をしぼるのが先です。` },
    { t: R`$a_n=n+1$ とすると和が $\dfrac57$ に近いので、これを答えとする`, c: "ground", why: R`$\dfrac12+\dfrac16+\dfrac1{24}+\dfrac1{120}=\dfrac{43}{60}$ で、第 4 項までの和がもう $\dfrac57$ をこえます。近いだけで、等しくありません。` },
    { t: R`$a_n$ がすべて等しいとし、無限等比級数の和が $\dfrac57$ になる公比を求める`, c: "case", why: R`$\dfrac1{a-1}=\dfrac57$ とすると $a=\dfrac{12}5$ で、整数になりません。すべて等しいという条件は、問題にはありません。` } ] },
  key: { q: R`$a_1\ge2$ のとき、級数の和を $S$ とする。$S$ と $a_1$ の関係として正しいものは？`, opts: [
    { t: R`$\dfrac1{a_1}<S\le\dfrac1{a_1-1}$`, ok: 1, why: R`項はすべて正なので、$S$ は第 1 項より大きくなります。上は、$a_n$ がすべて $a_1$ に等しいときに等号が成り立ちます。` },
    { t: R`$\dfrac1{a_1}<S<\dfrac1{a_1-1}$`, c: "eq", why: R`$a_n$ がすべて等しいとき、$S=\dfrac1{a_1-1}$ です。等号を落とすと、この場合が抜けます。` },
    { t: R`$\dfrac1{a_1+1}<S\le\dfrac1{a_1}$`, c: "alg", why: R`第 1 項がすでに $\dfrac1{a_1}$ で、そのあとも正の数を足します。$S$ は $\dfrac1{a_1}$ より大きくなります。` },
    { t: R`$S\ge\dfrac1{a_1-1}$`, c: "alg", why: R`$a_n\ge a_1$ なら $\dfrac1{a_n}\le\dfrac1{a_1}$ です。逆数にすると、不等号の向きが変わります。` } ] },
  calc: [
    { q: R`$a_1$ が決まったあと、残りの級数 $\dfrac1{a_2}+\dfrac1{a_2a_3}+\dfrac1{a_2a_3a_4}+\cdots$ の和は？`, ans: "3/7", hint: R`$\dfrac1{a_1}<\dfrac57\le\dfrac1{a_1-1}$ で $a_1$ を決めます。残りの和を $T$ とすると $\dfrac57=\dfrac1{a_1}(1+T)$ です。`,
      traps: [["3/14", R`$\dfrac57-\dfrac12$ の値です。第 2 項から先には $\dfrac1{a_1}$ がかかっているので、$a_1$ 倍します。`, "alg"], ["10/7", R`$a_1$ 倍しただけの値です。第 1 項の分の 1 を引きます。`, "alg"]], after: R`$T=2\cdot\dfrac57-1=\dfrac37$ です。残りの数列も、$a_2\le a_3\le\cdots$ をみたす正の整数の列なので、同じ方法が使えます。` },
    { q: R`正の整数の列 $b_1\le b_2\le b_3\le\cdots$ から同じ形の級数をつくり、その和が $\dfrac17$ になるとき、$b_1$ の値は？`, ans: "8", hint: R`$\dfrac1{b_1}<\dfrac17\le\dfrac1{b_1-1}$ です。等号に気をつけます。`,
      traps: [["7", R`第 1 項だけで $\dfrac17$ になり、残りの正の数を足せません。和は第 1 項より大きくなります。`, "eq"], ["14", R`$\dfrac1{14}(1+T)=\dfrac17$ とすると $T=1$ で、$b_2=2$ になります。$b_1\le b_2$ に反します。`, "trans"]], after: R`$b_1=8$ なら残りの和は $8\cdot\dfrac17-1=\dfrac17$ で、もとと同じ値にもどります。` },
    { q: R`条件をみたす数列で、$a_1a_2a_3a_4$ の値は？`, ans: "192", hint: R`残りの和は、$\dfrac57,\ \dfrac37,\ \dfrac27,\ \dfrac17$ と変わります。`,
      traps: [["120", R`$2,3,4$ の次を 5 としていませんか。3 項を決めたあとの残りの和は $\dfrac17$ です。`, "ground"], ["168", R`4 番目を 7 とした値です。$a_4=7$ なら、そこで和が $\dfrac57$ になり、続きの正の項を足すとこえてしまいます。`, "eq"]], after: R`$2\cdot3\cdot4\cdot8=192$ です。` } ],
  hole: { lines: [
    { t: R`$a_1=1$ とすると和は 1 より大きくなり、$\dfrac57$ にならない。よって $a_1\ge2$ である。和を $S$ とすると、項はすべて正だから $S>\dfrac1{a_1}$ である。`, why: R`第 2 項も正なので、$S$ は第 1 項に等しくならず、それより大きくなります。` },
    { t: R`$a_n\ge a_1$ だから、第 $n$ 項は $\left(\dfrac1{a_1}\right)^n$ 以下である。無限級数は和に近づくだけで届かないから、$S<\dfrac1{a_1-1}$ である。`, bad: 1 },
    { t: R`$\dfrac12<\dfrac57<1$ だから $a_1=2$ である。$\dfrac57=\dfrac12(1+T)$ とおくと、$T=\dfrac1{a_2}+\dfrac1{a_2a_3}+\cdots=\dfrac37$ である。`, why: R`$\dfrac1{a_1}<\dfrac57\le\dfrac1{a_1-1}$ をみたす整数は 2 だけです。` },
    { t: R`残りも $a_2\le a_3\le\cdots$ をみたす正の整数の列だから、同じようにして、$\dfrac13<\dfrac37<\dfrac12$ より $a_2=3$ で、残りの和は $\dfrac27$。$\dfrac14<\dfrac27<\dfrac13$ より $a_3=4$ で、残りの和は $\dfrac17$ である。`, why: R`残りの和は、$3\cdot\dfrac37-1=\dfrac27$、$4\cdot\dfrac27-1=\dfrac17$ です。` } ],
    c: "eq", fix: R`無限級数の和は、部分和が近づいていく極限の値そのものです。$a_n$ がすべて $a_1$ に等しいときは、和がちょうど $\dfrac1{a_1-1}$ になります。正しくは $S\le\dfrac1{a_1-1}$ です。等号を落とすと、残りの和が $\dfrac17$ になった所で $\dfrac1{a_4}<\dfrac17<\dfrac1{a_4-1}$ をみたす整数が見つからず、「数列は存在しない」という誤った結論になります。` },
  model: [
    R`正の整数からなる数列 $\{b_n\}$ が $b_1\le b_2\le b_3\le\cdots$ をみたし、$\dfrac1{b_1}+\dfrac1{b_1b_2}+\dfrac1{b_1b_2b_3}+\cdots$ が収束して、その和 $S$ が $S<1$ をみたすとする。このとき、$b_1$ が $S$ から 1 通りに決まることを示す。`,
    R`$b_1=1$ ならば、第 1 項が 1 で項はすべて正だから $S>1$ となり、不適。よって $b_1\ge2$ である。項はすべて正だから $S>\dfrac1{b_1}$。また、$b_n\ge b_1$ より第 $n$ 項は $\left(\dfrac1{b_1}\right)^n$ 以下である。$0<\dfrac1{b_1}\le\dfrac12$ より、これを公比とする無限等比級数は収束するから、$S\le\displaystyle\sum_{n=1}^\infty\left(\frac1{b_1}\right)^n=\frac1{b_1-1}$。`,
    R`$S>0$ だから、$\dfrac1{b_1}<S\le\dfrac1{b_1-1}$ より $\dfrac1S<b_1\le\dfrac1S+1$ …①。①をみたす整数はただ 1 つである。`,
    R`さらに、第 1 項を除いた数列 $b_2,b_3,b_4,\cdots$ も、$b_2\le b_3\le b_4\le\cdots$ をみたす正の整数の列である。もとの級数の第 $n+1$ 項までの和を $S_{n+1}$ とすると、$\dfrac1{b_2}+\dfrac1{b_2b_3}+\cdots+\dfrac1{b_2b_3\cdots b_{n+1}}=b_1S_{n+1}-1$ だから、この数列からつくった級数も収束し、その和は $b_1S-1$ …② である。`,
    R`条件をみたす $\{a_n\}$ に①、②をくり返し使う。和 $\dfrac57$ について、$\dfrac75<a_1\le\dfrac{12}5$ より $a_1=2$。残りの和は $2\cdot\dfrac57-1=\dfrac37$ で、$\dfrac73<a_2\le\dfrac{10}3$ より $a_2=3$。残りの和は $3\cdot\dfrac37-1=\dfrac27$ で、$\dfrac72<a_3\le\dfrac92$ より $a_3=4$。残りの和は $4\cdot\dfrac27-1=\dfrac17$ である。`,
    R`和が $\dfrac17$ のとき、①は $7<b_1\le8$ となるから $b_1=8$ で、②より残りの和は $8\cdot\dfrac17-1=\dfrac17$ となり、もとと同じ値である。よって、$a_4$ から先はすべて 8 である。`,
    R`逆に、$a_1=2,\ a_2=3,\ a_3=4,\ a_n=8\ (n\ge4)$ とすると、$a_1\le a_2\le a_3\le\cdots$ をみたし、級数の第 4 項から先は、初項 $\dfrac1{24}\cdot\dfrac18$、公比 $\dfrac18$ の無限等比級数だから収束する。和は $\dfrac12+\dfrac16+\dfrac1{24}+\dfrac1{24}\cdot\dfrac{\frac18}{1-\frac18}=\dfrac{17}{24}+\dfrac1{168}=\dfrac{120}{168}=\dfrac57$ となり、条件をみたす。`,
    R`したがって、求める数列は $a_1=2,\ a_2=3,\ a_3=4,\ a_n=8\ (n\ge4)$ の 1 つだけである。` ],
  note: R`分母を 7 のままで書くと、残りの和の分子は $5,3,2,1,1,\cdots$ と進みます。和が $\dfrac pq$（$p<q$）のとき、次の和は $\dfrac{a_1p-q}q$ で、$a_1\le\dfrac qp+1$ から $a_1p-q\le p$ となるので、分子が増えることはありません。分子は正の整数なので、いつか一定になり、そこから先の $a_n$ も一定になります。和が 1 より小さい正の有理数なら、どれでも同じことが起こります。` }
  );
}
