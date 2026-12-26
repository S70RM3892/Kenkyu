/* 図形の性質、図形と計量（g251, s251） */
{
  const { make, seg, path, poly, dot, txt, cam, orbit } = FIGS.kit;
  const RAD = Math.PI / 180;
  /* 図の下の 1 行。| で区切った所だけで折り返す */
  const nb = s => s.split("|").map(t => t.replace(/ /g, "\u00a0").replace(/＝/g, "\u2060＝\u2060").replace(/([ぁ-ん一-龥])(?=[ぁ-ん一-龥])/g, "$1\u2060")).join("\u200b");

  /* g251: 円の内部の点 P を通る弦。PA の長さを決めると、弦の向きが決まる */
  const RS = [6, 8, 11];
  FIGS.g251 = host => {
    const len = v => Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? String(Math.round(v * 100) / 100) : "約 " + v.toFixed(2), pb = st => (2 * RS[st.i] - 1) / st.a;
    return make(host, { id: "g251", label: "円と、その内部の点 P を通る弦 AB。PA の長さと、A を直線 OP のどちら側にとるかを選べる", h: w => Math.min(w - 10, 360), state: { i: 1, a: 6.5, s: 1 },
      controls: [{ id: "i", label: "半径 r", min: 0, max: 2, step: 1, fmt: v => String(RS[v]), on: st => { st.a = Math.min(st.a, 2 * RS[st.i] - 1); } }, { id: "a", label: "PA の長さ", min: 1, max: 21, step: .5, fmt: v => String(v), on: st => { st.a = Math.min(st.a, 2 * RS[st.i] - 1); } }, { type: "choice", id: "s", label: "A をとる側", options: [[1, "A を上側にとる"], [-1, "A を下側にとる"]] }],
      draw(x, w, h, st, c) {
        const r = RS[st.i], q = r - 1, u = (h / 2 - 24) / r, O = [w / 2, h / 2], f = ([X, Y]) => [O[0] + u * X, O[1] - u * Y];
        const X = Math.max(-r, Math.min(r, (r * r + q * q - st.a * st.a) / (2 * q))), A = [X, st.s * Math.sqrt(r * r - X * X)], k = pb(st) / st.a, B = [q + (q - A[0]) * k, -A[1] * k], a = f(A), b = f(B), p = f([q, 0]);
        const name = (t, v, col) => { const l = Math.hypot(v[0], v[1]); txt(x, t, [O[0] + (v[0] / l) * (u * r + 14), O[1] - (v[1] / l) * (u * r + 14)], col, { a: "center", b: 1, s: 16, halo: c.paper }); };
        x.strokeStyle = c.ink; x.lineWidth = 2; x.beginPath(); x.arc(O[0], O[1], u * r, 0, 7); x.stroke();
        seg(x, O, p, c.sub, 1.4, [4, 4]); seg(x, p, a, c.noki, 3); seg(x, p, b, c.red, 3);
        dot(x, O, 3.5, c.sub); dot(x, a, 5, c.noki, c.paper); dot(x, b, 5, c.red, c.paper); dot(x, p, 5, c.ink, c.paper);
        txt(x, "O", [O[0] - 12, O[1] + 12], c.sub, { a: "center", b: 1, s: 15, halo: c.paper }); name("A", A, c.noki); name("B", B, c.red);
        const e = A[0] > q ? -1 : 1; txt(x, "P", [p[0] - 15, p[1] + 14 * st.s * e], c.ink, { a: "center", b: 1, s: 16, halo: c.paper });
      },
      read(st) { return nb(`r＝${RS[st.i]}、|OP＝${RS[st.i] - 1}　|PA＝${st.a}、|PB＝${len(pb(st))}`); } });
  };
  FIG_TASKS.g251 = ["r を 8 にし、PA の長さと A の側をいろいろに変えて、PA も PB も整数になる弦をさがす。同じ弦を 2 回数えていないかも確かめる", "r を 6 と 11 に変えて、同じようにさがす。見つけた本数の違いは、何の違いから来ているか"];

  /* s251: ∠ABC＝∠BCD を保ったまま、AB, CD の長さと、面 ABC と面 BCD の開きを変える。BC＝5 */
  FIGS.s251 = host => {
    const L = 5, pts = st => { const q = st.q * RAD, p = st.p * RAD; return [[st.a * Math.cos(q), st.a * Math.sin(q), 0], [0, 0, 0], [L, 0, 0], [L - st.c * Math.cos(q), st.c * Math.sin(q) * Math.cos(p), st.c * Math.sin(q) * Math.sin(p)]]; };
    const sub = (a, b) => a.map((v, i) => v - b[i]), n = v => Math.hypot(...v), dir = v => v.map(t => t / n(v)), kaku = (a, o, b) => { const u = dir(sub(a, o)), v = dir(sub(b, o)); return Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1] + u[2] * v[2]))) / RAD; }, d1 = v => v.toFixed(1);
    return make(host, { id: "s251", label: "四面体 ABCD。角 ABC と角 BCD は等しいまま、AB と CD の長さ、面 ABC と面 BCD の開きを変えられる。指で図を回せる", h: w => w < 480 ? 290 : 340, state: { q: 70, a: 6, c: 4, p: 80, yaw: .35, pitch: .5 }, drag: orbit,
      controls: [{ id: "q", label: "∠ABC と ∠BCD", min: 40, max: 100, step: 10, fmt: v => v + "°" }, { id: "a", label: "AB の長さ", min: 2, max: 7, step: 1 }, { id: "c", label: "CD の長さ", min: 2, max: 7, step: 1 }, { id: "p", label: "2 つの面の開き", min: 20, max: 160, step: 10, fmt: v => v + "°" }],
      draw(x, w, h, st, c) {
        const V = pts(st), g = [0, 1, 2].map(i => V.reduce((s, v) => s + v[i], 0) / 4), R = Math.max(...V.map(v => n(sub(v, g)))), s = (Math.min(w, h) / 2 - 26) / R, P = cam(st.yaw, st.pitch, w / 2, h / 2, s), f = v => P(sub(v, g)), [A, B, C, D] = V.map(f);
        poly(x, [A, B, C], c.wash); x.globalAlpha = .6; poly(x, [B, C, D], c.wash); x.globalAlpha = 1;
        seg(x, A, C, c.sub, 1.4, [5, 5]); seg(x, B, D, c.sub, 1.4, [5, 5]); path(x, [A, B, C, D, A], c.ink, 2.6);
        const arc = (i, j, k, col) => { const o = V[j], u = dir(sub(V[i], o)), v = dir(sub(V[k], o)), m = Math.min(.8, 26 / s); path(x, Array.from({ length: 13 }, (_, t) => { const e = dir(u.map((z, y) => z + (v[y] - z) * t / 12)); return f(o.map((z, y) => z + m * e[y])); }), col, 2.6); };
        arc(0, 1, 2, c.noki); arc(1, 2, 3, c.noki); arc(2, 3, 0, c.red); arc(3, 0, 1, c.red);
        [A, B, C, D].forEach((v, i) => { dot(x, v, 4.5, c.ink, c.paper); const l = Math.hypot(v[0] - w / 2, v[1] - h / 2) || 1; txt(x, "ABCD"[i], [v[0] + (v[0] - w / 2) / l * 15, v[1] + (v[1] - h / 2) / l * 15], c.ink, { a: "center", b: 1, s: 16, halo: c.paper }); });
      },
      read(st) { const [A, B, C, D] = pts(st); return nb(`∠CDA＝${d1(kaku(C, D, A))}°、|∠DAB＝${d1(kaku(D, A, B))}°　|AC＝${n(sub(A, C)).toFixed(2)}、|BD＝${n(sub(B, D)).toFixed(2)}`); } });
  };
  FIG_TASKS.s251 = ["AB と CD を違う長さにして、赤い印の 2 つの角 ∠CDA と ∠DAB の大きさを比べる。面 ABC と面 BCD の開きを変えると、2 つの角の差はどう変わるか", "赤い印の 2 つの角が等しくなる形を作る。その形のまま 2 つの面の開きを変え、AC と BD の長さを比べる"];

  PROBLEMS.push(
{ id: "g251", field: "平面図形", title: "整数の長さに分かれる弦", scope: "文理共通", min: 25, lv: 2, fig: "g251",
  st: R`$r$ を 2 以上の整数とする。半径 $r$ の円の内部に点 P があり、円の中心と P との距離は $r-1$ である。P を通る弦 AB のうち、PA と PB の長さがともに整数であるものの本数を $N$ とする。$N=8$ となる $r$ のうち、最小のものを求めよ。ただし、A と B の名前を入れかえただけの弦は、同じ弦とみなす。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`P を通るどの弦にも共通する PA と PB の関係を $r$ の式で表し、PA がとれる整数を調べる`, ok: 1, why: R`方べきの定理から、$\mathrm{PA}\cdot\mathrm{PB}$ は弦の向きによりません。長さの条件が整数の条件に変わるので、あとは、その長さの弦が何本あるかを調べます。` },
    { t: R`弦 AB の長さがとる値の範囲を求め、その範囲にある整数の個数から本数を出す`, c: "nec", why: R`AB が整数であることは必要ですが、十分ではありません。$r=6$ では、AB が 7 の弦がありますが、PA と PB は整数になりません。このとき、PA と PB は、足して 7、掛けて 11 になる 2 つの数だからです。` },
    { t: R`$r=2,\ 3,\ 4,\ \cdots$ の順に、条件をみたす弦をかいて数え、はじめて 8 本になる $r$ を見つける`, c: "ground", why: R`小さい $r$ で数えると、規則の見当はつきます。しかし、8 本になるのは $r$ がかなり大きいときです。図をかいて順に数えるのは現実的でなく、もれがないことも別に示す必要があります。` },
    { t: R`P を通る直線の傾きを $m$ とおき、円との交点の座標から PA を $m$ で表して、PA が整数になる $m$ を求める`, c: "fix", why: R`間違いではありませんが、PA を表す式に根号が残り、整数になる $m$ を直接さがすのは大変です。PA と PB を掛けて $m$ が消えることに気づけば、正解の道と同じになります。` } ] },
  key: { q: R`$a$ を $1<a<2r-1$ をみたす数とする。円周上の点 A で、$\mathrm{PA}=a$ となるものについて、いつでも言えることは？`, opts: [
    { t: R`ちょうど 2 個あり、その 2 個は、直線 OP に関して対称である（O は円の中心）`, ok: 1, why: R`P を中心とする半径 $a$ の円と、もとの円の共有点を数えます。中心の間の距離は $r-1$ で、半径の差 $|r-a|$ より大きく、半径の和 $r+a$ より小さいので、2 つの円は 2 点で交わります。2 つの円は、どちらも直線 OP に関して対称です。` },
    { t: "ちょうど 1 個ある", c: "case", why: R`1 個になるのは、2 つの円が接するとき、つまり $a=1$ と $a=2r-1$ のときです。$1<a<2r-1$ なら、直線 OP の両側に 1 個ずつあります。` },
    { t: R`$a$ の値によって、2 個のことも、1 個もないこともある`, c: "ground", why: R`P から円周上の点までの距離は、最小が $r-(r-1)=1$、最大が $r+(r-1)=2r-1$ です。円周の半分をたどる間に、距離は 1 から $2r-1$ まで増え続け、間の値を必ずとります。` },
    { t: R`ちょうど 2 個あり、その 2 個は、円の中心に関して対称である`, c: "trans", why: R`中心に関して対称な 2 点は、直径の両端です。P は中心と違う点なので、直径の両端が P から等しい距離にあるのは、その直径が OP に垂直なときだけです。` } ] },
  calc: [
    { ren: 1, q: R`半径 7 の円の外部に、中心からの距離が 11 である点 P がある。P を通る直線が円と異なる 2 点 A, B で交わり、PA と PB がともに整数であるとき、AB の長さとして考えられる値は何通りあるか。`, ans: "3", hint: R`$\mathrm{PA}\cdot\mathrm{PB}$ の値を求め、積がその値になる 2 つの整数を書き出します。PA は、どんなに小さい値でもとれるでしょうか。`,
      traps: [["6", R`積が 72 になる正の整数の組を、すべて数えています。P から円周上の点までの距離は $11-7=4$ 以上なので、使えない組があります。`, "dom"], ["5", R`直線の本数です。AB の長さの値を聞いています。中心を通らない直線は 2 本ずつ同じ長さになります。`, "trans"]], after: R`$\mathrm{PA}\cdot\mathrm{PB}=11^2-7^2=72$ です。$\mathrm{PA}<\mathrm{PB}$ とすると、P から円周上の点までの距離は 4 以上 18 以下なので、$(\mathrm{PA},\ \mathrm{PB})=(4,\ 18),\ (6,\ 12),\ (8,\ 9)$ です。AB の長さは 14, 6, 1 の 3 通りです。` },
    { ren: 1, q: R`半径 5 の円の内部に、中心からの距離が 3 である点 P がある。円周上の点 A のうち、PA の長さが整数であるものは何個あるか。`, ans: "12", hint: R`PA の最小の値と最大の値を求めます。その間の整数 1 つごとに、点 A の個数を数えます。`,
      traps: [["14", R`最小の値と最大の値でも、点 A を 2 個ずつ数えています。その 2 つの値では、点 A は直線 OP の上（O は円の中心）の 1 個だけです。`, "case"], ["7", R`PA の長さとしてありうる整数の個数です。聞いているのは点 A の個数で、同じ長さになる点が 2 個あることもあります。`, "trans"]], after: R`PA は $5-3=2$ 以上、$5+3=8$ 以下です。$\mathrm{PA}=2$ と $\mathrm{PA}=8$ となる点は 1 個ずつ、$\mathrm{PA}=3,\ 4,\ 5,\ 6,\ 7$ となる点は 2 個ずつあるので、$1+1+2\times5=12$（個）です。` } ],
  hole: { lines: [
    { t: R`直線 OP と円の 2 つの交点は、P から 1 と $2r-1$ の距離にある（O は円の中心）。方べきの定理より、P を通るどの弦 AB でも $\mathrm{PA}\cdot\mathrm{PB}=2r-1$ である。`, why: R`P から近いほうの交点までは $r-(r-1)=1$、遠いほうの交点までは $r+(r-1)=2r-1$ です。直径も P を通る弦の 1 つなので、積はこの 2 つの長さの積に等しくなります。` },
    { t: R`PA, PB がともに整数なら、PA は $2r-1$ の正の約数である。逆に、PA が $2r-1$ の正の約数なら、PB も整数になる。また、$1\le\mathrm{PA}\le2r-1$ で、$1<a<2r-1$ なら、$\mathrm{PA}=a$ となる円周上の点 A は、直線 OP の両側に 1 個ずつある。`, why: R`積が決まっているので、一方が約数なら、もう一方も整数です。点 A の個数は、P を中心とする半径 $a$ の円と、もとの円が 2 点で交わることからわかります。` },
    { t: R`そこで、積が $2r-1$ となる正の整数の組 $(a,\ b)$ で $a\le b$ であるものを考え、$\mathrm{PA}=a,\ \mathrm{PB}=b$ となる弦を、組ごとに数える。$a=1$ の組では、弦は直径の 1 本だけである。`, why: R`弦の両端のうち、P に近いほうを A とよぶ数え方です。$\mathrm{PA}=1$ となる点 A は、直線 OP の上の 1 個だけです。` },
    { t: R`$a>1$ である組 $(a,\ b)$ では、どの組でも、$\mathrm{PA}=a$ となる点 A が 2 個ある。よって、$\mathrm{PA}=a,\ \mathrm{PB}=b$ となる弦も、どの組でも 2 本ある。`, bad: 1 },
    { t: R`組の個数を $m$ とすると、本数の合計は $N=1+2(m-1)=2m-1$ である。したがって、$N$ はいつも奇数である。`, why: R`直径の 1 本と、残りの $m-1$ 組の 2 本ずつを足しています。上の行を認めれば、正しい計算です。` },
    { t: R`8 は偶数だから、$N=8$ となる $r$ は存在しない。`, why: R`$N$ がいつも奇数であることを認めれば、正しい結論です。` } ],
    c: "case", fix: R`$a=b$ の組では、2 個の点 A が、P を中点とする 1 本の弦の両端になります。弦は 1 本です。たとえば $r=5$ では $2r-1=9$ で、組は $(1,\ 9)$ と $(3,\ 3)$ です。弦は、直径と、OP に垂直な長さ 6 の弦の 2 本です。$2r-1$ が平方数のとき、$N=2m-2$ は偶数になります。$N=8$ なら $m=5$ で、$2r-1$ は、正の約数がちょうど 9 個の平方数です。` },
  model: [
    R`円の中心を O とし、$n=2r-1$ とおく。$r\ge2$ より、$n$ は 3 以上の奇数である。`,
    R`**PA と PB の関係** 直線 OP と円の 2 つの交点は、P からの距離が $r-(r-1)=1$ と $r+(r-1)=n$ である。方べきの定理より、P を通るすべての弦 AB について、$\mathrm{PA}\cdot\mathrm{PB}=n$ …① である。`,
    R`**弦の本数を、端の点の個数に直す** PA, PB がともに整数ならば、①より、PA も PB も $n$ の正の約数である。逆に、円周上の点 A について PA が $n$ の正の約数ならば、直線 AP と円のもう 1 つの交点を B とすると、①より PB も整数である。よって、条件をみたす弦の両端の点の全体は、P からの距離が $n$ の正の約数である円周上の点の全体と一致する。`,
    R`P を通る異なる 2 本の弦は、P 以外に共有点をもたない。P は円周上にないから、両端の点は弦ごとにすべて異なる。したがって、P からの距離が $n$ の正の約数である円周上の点は、全部で $2N$ 個ある。`,
    R`**端の点を数える** $n$ の正の約数 $d$ に対し、$\mathrm{PA}=d$ となる円周上の点 A は、P を中心とする半径 $d$ の円と、もとの円の共有点である。2 つの円の中心の間の距離は $r-1$ である。`,
    R`$d=1$ と $d=n$ のとき、半径の差 $|r-d|$ が $r-1$ に等しいから、2 つの円は内接し、共有点は 1 個である。$1<d<n$ のとき、$|r-d|<r-1<r+d$ だから、2 つの円は 2 点で交わる。`,
    R`$n$ の正の約数の個数を $k$ とする。$n\ge3$ より $k\ge2$ で、上の結果から $2N=1+1+2(k-2)=2(k-1)$、すなわち $N=k-1$ である。`,
    R`**r の最小値** $N=8$ となるのは、$n$ の正の約数がちょうど 9 個のときである。$9=9\times1=3\times3$ だから、$n$ は、素数 $p$ を用いて $p^8$ と表されるか、異なる素数 $p,\ q$ を用いて $p^2q^2$ と表される。`,
    R`$n$ は奇数だから、$p,\ q$ は 3 以上である。$p^8\ge3^8=6561$、$p^2q^2\ge(3\cdot5)^2=225$ だから、このような $n$ の最小値は 225 である。$r=\dfrac{n+1}2$ は、$n$ が小さいほど小さいから、求める $r$ は $\dfrac{225+1}2$、すなわち **$r=113$** である。` ],
  note: R`113 だけを書いた答案や、小さい $r$ の図から規則を決めた答案には、点の多くが入りません。$r=53$ は直径も 2 本と数えた値、$r=473$ はどの組も 1 本と数えた値です。採点では、次の 3 つを見ます。**整数の条件**：積が $2r-1$ で一定であることと、PA が約数なら必ず条件をみたすこと（逆）を書いていること。**弦が実際にある本数**：1 と $2r-1$ の間のどの約数にも点 A が 2 個あることと、同じ弦を 2 回数えない理由があること。**最小**：約数が 9 個になる 2 つの形を両方調べていること。**ほかの道** 組 $(a,\ b)$ ごとに弦を数えても満点です。このときは、$a=b$ の組を分けます。点 A が 2 個ある理由は、「円周の半分をたどると、P からの距離が 1 から $2r-1$ まで増え続ける」でも認めます。` },

{ id: "s251", field: "空間図形", title: "となりどうしの角が等しい四面体", scope: "文理共通", min: 25, lv: 2, fig: "s251",
  st: R`四面体 ABCD は、$\angle\mathrm{ABC}=\angle\mathrm{BCD},\ \angle\mathrm{CDA}=\angle\mathrm{DAB}$ をみたす。このとき、$\mathrm{AB}=\mathrm{CD}$ かつ $\mathrm{AC}=\mathrm{BD}$ であることを証明せよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`4 辺 AB, BC, CD, DA の長さを文字で置き、$\mathrm{AC}^2-\mathrm{BD}^2$ を、余弦定理で 2 通りに表す`, ok: 1, why: R`AC と BD は、BC をふくむ 2 つの面からも、DA をふくむ 2 つの面からも計算できます。2 通りの式を等しいとおくと、2 組の角の条件が 1 つの等式にまとまります。` },
    { t: R`BC が共通で $\angle\mathrm{ABC}=\angle\mathrm{BCD}$ だから、三角形 ABC と三角形 DCB は合同であるとして、結論を導く`, c: "ground", why: R`等しいとわかっているのは、1 辺と 1 つの角だけです。合同というには、$\mathrm{AB}=\mathrm{CD}$ か、もう 1 つの角が必要です。$\mathrm{AB}=\mathrm{CD}$ は、これから示すことです。` },
    { t: R`底角が 2 組等しいから、四角形 ABCD は等脚台形であるとして、結論を導く`, c: "trans", why: R`4 点 A, B, C, D は、1 つの平面の上にありません。等脚台形の性質は、平面の四角形のものです。4 つの角の和が $360^\circ$ になることも使えません。` },
    { t: R`$\mathrm{AB}=\mathrm{CD},\ \mathrm{AC}=\mathrm{BD}$ とおいて、2 組の角がそれぞれ等しくなることを確かめる`, c: "nec", why: R`それは逆の証明です。求められているのは、角の条件から長さの関係を導くことです。` } ] },
  key: { q: R`直線 AB を、B の目もりが 0、A の目もりが AB の長さになる数直線とみる。C, D から直線 AB に下ろした垂線の足を $\mathrm{C}'$, $\mathrm{D}'$ とする。その目もりについて、正しいものは？`, opts: [
    { t: R`$\mathrm{C}'$ は $\mathrm{BC}\cos\angle\mathrm{ABC}$、$\mathrm{D}'$ は $\mathrm{AB}-\mathrm{AD}\cos\angle\mathrm{DAB}$`, ok: 1, why: R`$\mathrm{D}'$ は、A から B の向きに $\mathrm{AD}\cos\angle\mathrm{DAB}$ だけ進んだ点です。角が鈍角なら余弦が負になり、反対の向きに進むので、式はそのままで正しくなります。` },
    { t: R`$\mathrm{C}'$ は $\mathrm{BC}\cos\angle\mathrm{ABC}$、$\mathrm{D}'$ は $\mathrm{AD}\cos\angle\mathrm{DAB}$`, c: "trans", why: R`$\mathrm{AD}\cos\angle\mathrm{DAB}$ は、A から測った長さです。目もりは B から測るので、AB から引きます。` },
    { t: R`$\mathrm{C}'$ は $\mathrm{BC}\cos\angle\mathrm{ABC}$、$\mathrm{D}'$ は $\mathrm{AB}-\mathrm{AD}\cos\angle\mathrm{DAB}$。ただし、どちらの角も鋭角のときに限る`, c: "case", why: R`鈍角のときも正しい式です。$\angle\mathrm{ABC}$ が鈍角なら、$\mathrm{C}'$ は B から見て A と反対側にあり、目もりは負になります。$\cos\angle\mathrm{ABC}$ も負なので、符号が合います。` },
    { t: R`$\mathrm{C}'$ は $\mathrm{BC}\sin\angle\mathrm{ABC}$、$\mathrm{D}'$ は $\mathrm{AB}-\mathrm{AD}\sin\angle\mathrm{DAB}$`, c: "alg", why: R`$\mathrm{BC}\sin\angle\mathrm{ABC}$ は、垂線 C$\mathrm{C}'$ の長さです。B から $\mathrm{C}'$ までの長さを決めるのは余弦です。` } ] },
  calc: [
    { ren: 1, q: R`四面体 ABCD で、$\mathrm{AB}=10,\ \mathrm{BC}=6,\ \mathrm{AD}=4,\ \cos\angle\mathrm{ABC}=\dfrac23,\ \angle\mathrm{DAB}=120^\circ$ である。C, D から直線 AB に下ろした垂線の足を $\mathrm{C}'$, $\mathrm{D}'$ とするとき、$\mathrm{C}'\mathrm{D}'$ の長さは？`, ans: "8", hint: R`直線 AB の上に、B, A, $\mathrm{C}'$, $\mathrm{D}'$ の位置をかきこみます。$\angle\mathrm{DAB}$ は鈍角なので、$\mathrm{D}'$ は辺 AB の外側に来ます。`,
      traps: [["4", R`$\mathrm{D}'$ を、A から B の側へ 2 だけ進んだ点としています。$\angle\mathrm{DAB}$ が鈍角なので、$\mathrm{D}'$ は A を越えた側にあります。`, "case"], ["6", R`$\mathrm{C}'$ から A までの長さです。A から $\mathrm{D}'$ までの 2 を足します。`, "alg"]], after: R`$\mathrm{BC}'=6\times\dfrac23=4$ です。$4\cos120^\circ=-2$ なので、$\mathrm{D}'$ は、A を越えて 2 だけ外側にあり、$\mathrm{BD}'=12$ です。よって、$\mathrm{C}'\mathrm{D}'=12-4=8$ です。` },
    { ren: 1, q: R`四面体 ABCD で、$\mathrm{AB}=\mathrm{CD}=5,\ \mathrm{AC}=\mathrm{BD}=7,\ \mathrm{BC}=\mathrm{AD}=6$ である。BC の中点を M とするとき、$\cos\angle\mathrm{AMD}$ の値は？`, ans: "5/14", hint: R`三角形 AMD の 3 辺がわかれば求められます。AM は三角形 ABC で、DM は三角形 BCD で、それぞれ余弦定理から出します。`,
      traps: [["-1/8", R`$\mathrm{AM}^2=5^2-3^2=16$ と、AM が BC に垂直であるとして計算しています。$\mathrm{AB}\ne\mathrm{AC}$ なので、垂直ではありません。`, "ground"], ["-5/14", R`余弦定理の分子の符号が逆です。$\mathrm{AD}^2=36$ のほうを引きます。`, "alg"]], after: R`三角形 ABC で $\cos\angle\mathrm{ABC}=\dfrac{25+36-49}{2\cdot5\cdot6}=\dfrac15$ なので、$\mathrm{AM}^2=25+9-2\cdot5\cdot3\cdot\dfrac15=28$ です。三角形 DCB は三角形 ABC と 3 辺が等しいので、$\mathrm{DM}^2=28$ です。$\cos\angle\mathrm{AMD}=\dfrac{28+28-36}{2\cdot28}=\dfrac5{14}$ です。` } ],
  hole: { lines: [
    { t: R`$\mathrm{AB}=a,\ \mathrm{BC}=b,\ \mathrm{CD}=c,\ \mathrm{DA}=d$、$\angle\mathrm{ABC}=\angle\mathrm{BCD}=\alpha,\ \angle\mathrm{CDA}=\angle\mathrm{DAB}=\beta$ とおく。三角形 ABC と三角形 BCD に余弦定理を用いると、$\mathrm{AC}^2-\mathrm{BD}^2=a^2-c^2-2ab\cos\alpha+2bc\cos\alpha=(a-c)(a+c-2b\cos\alpha)$ である。`, why: R`$\mathrm{AC}^2=a^2+b^2-2ab\cos\alpha,\ \mathrm{BD}^2=b^2+c^2-2bc\cos\alpha$ の差です。$b^2$ は消えます。` },
    { t: R`三角形 CDA と三角形 DAB に余弦定理を用いると、$\mathrm{AC}^2-\mathrm{BD}^2=c^2-a^2-2cd\cos\beta+2ad\cos\beta=-(a-c)(a+c-2d\cos\beta)$ である。`, why: R`$\mathrm{AC}^2=c^2+d^2-2cd\cos\beta,\ \mathrm{BD}^2=a^2+d^2-2ad\cos\beta$ の差です。` },
    { t: R`2 つの式は等しいから、$(a-c)(a+c-b\cos\alpha-d\cos\beta)=0$ である。`, why: R`1 行目の右辺から 2 行目の右辺を引くと $2(a-c)(a+c-b\cos\alpha-d\cos\beta)$ で、これが 0 です。` },
    { t: R`C, D から直線 AB に下ろした垂線の足を $\mathrm{C}'$, $\mathrm{D}'$ とする。直線 AB を、B の目もりが 0、A の目もりが $a$ の数直線とみると、$\mathrm{C}'$, $\mathrm{D}'$ の目もりは $b\cos\alpha,\ a-d\cos\beta$ である。よって、$\mathrm{C}'\mathrm{D}'=|b\cos\alpha+d\cos\beta-a|$ である。`, why: R`目もりの差の絶対値が、2 点の間の長さです。この式は、$\alpha,\ \beta$ が鈍角でも成り立ちます。` },
    { t: R`垂線の足の間の長さは、もとの線分の長さをこえないから、$\mathrm{C}'\mathrm{D}'\le\mathrm{CD}=c$ である。よって $b\cos\alpha+d\cos\beta-a\le c$、すなわち $a+c-b\cos\alpha-d\cos\beta\ge0$ である。したがって、この値は 0 にならない。`, bad: 1 },
    { t: R`3 行目より $a-c=0$ だから、$\mathrm{AB}=\mathrm{CD}$ である。これを 1 行目の式に代入すると $\mathrm{AC}^2-\mathrm{BD}^2=0$ となり、$\mathrm{AC}=\mathrm{BD}$ である。`, why: R`上の行の「0 にならない」を認めれば、正しい行です。$\mathrm{AC},\ \mathrm{BD}$ は正なので、2 乗が等しければ長さも等しくなります。` } ],
    c: "eq", fix: R`「0 以上」からは、「0 でない」は出ません。等号の場合を調べる必要があります。実際、4 点が 1 つの平面の上にあると、等号が成り立つことがあります。座標平面の A$(1,\ 0)$、B$(0,\ 0)$、C$(2,\ 1)$、D$(0,\ 1)$ では、2 組の角がそれぞれ等しいのに、$\mathrm{AB}=1,\ \mathrm{CD}=2$ です。直すには、四面体であることを使います。$\mathrm{C}'\mathrm{D}'=\mathrm{CD}$ となるのは、CD が AB に平行なときだけです。このとき 4 点は 1 つの平面の上に並び、四面体になりません。だから $\mathrm{C}'\mathrm{D}'<c$ で、値は正です。` },
  model: [
    R`$\mathrm{AB}=a,\ \mathrm{BC}=b,\ \mathrm{CD}=c,\ \mathrm{DA}=d$、$\angle\mathrm{ABC}=\angle\mathrm{BCD}=\alpha,\ \angle\mathrm{CDA}=\angle\mathrm{DAB}=\beta$ とおく。`,
    R`**AC と BD の 2 乗の差を 2 通りに表す** 三角形 ABC, BCD に余弦定理を用いると、$\mathrm{AC}^2=a^2+b^2-2ab\cos\alpha,\ \mathrm{BD}^2=b^2+c^2-2bc\cos\alpha$ だから、$\mathrm{AC}^2-\mathrm{BD}^2=(a-c)(a+c-2b\cos\alpha)$ …① である。`,
    R`三角形 CDA, DAB に余弦定理を用いると、$\mathrm{AC}^2=c^2+d^2-2cd\cos\beta,\ \mathrm{BD}^2=a^2+d^2-2ad\cos\beta$ だから、$\mathrm{AC}^2-\mathrm{BD}^2=-(a-c)(a+c-2d\cos\beta)$ …② である。`,
    R`①、②の右辺は等しいから、$(a-c)(a+c-b\cos\alpha-d\cos\beta)=0$ …③ である。`,
    R`**$a+c-b\cos\alpha-d\cos\beta>0$ であること** C, D から直線 AB に下ろした垂線の足を、それぞれ $\mathrm{C}'$, $\mathrm{D}'$ とする（C, D は直線 AB 上にない）。直線 AB を、B の目もりが 0、A の目もりが $a$ の数直線とみると、$\alpha,\ \beta$ が鋭角、直角、鈍角のどれであっても、$\mathrm{C}'$ の目もりは $b\cos\alpha$、$\mathrm{D}'$ の目もりは $a-d\cos\beta$ である（余弦定理を導くときの、頂点の位置の表し方と同じ）。よって、$\mathrm{C}'\mathrm{D}'=|b\cos\alpha+d\cos\beta-a|$ …④ である。`,
    R`ここで、$\mathrm{C}'\mathrm{D}'<\mathrm{CD}$ を示す。$\mathrm{C}'$ と $\mathrm{D}'$ が一致するときは、$\mathrm{C}'\mathrm{D}'=0<\mathrm{CD}$ である。`,
    R`一致しないとき、$\mathrm{C}'$, $\mathrm{D}'$ を通り直線 AB に垂直な平面を、それぞれ $\pi,\ \pi'$ とする。$\mathrm{CC}'\perp\mathrm{AB},\ \mathrm{DD}'\perp\mathrm{AB}$ だから、C は $\pi$ 上に、D は $\pi'$ 上にある。$\pi$ と $\pi'$ は、同じ直線 AB に垂直だから平行で、その間の距離は $\mathrm{C}'\mathrm{D}'$ である（ここで使ったのは、中学で習う、直線と平面の垂直と平行の性質である）。`,
    R`C から $\pi'$ に下ろした垂線の足を H とすると、$\mathrm{CH}=\mathrm{C}'\mathrm{D}'$ である。H が D に一致すれば、CD は $\pi'$ に垂直だから AB に平行で、4 点 A, B, C, D は 1 つの平面上にある。これは、ABCD が四面体であることに反する。よって、H と D は異なり、三角形 CHD は $\angle\mathrm{CHD}=90^\circ$ の直角三角形だから、$\mathrm{CD}>\mathrm{CH}=\mathrm{C}'\mathrm{D}'$ である。`,
    R`これと④より、$b\cos\alpha+d\cos\beta-a\le\mathrm{C}'\mathrm{D}'<c$ だから、$a+c-b\cos\alpha-d\cos\beta>0$ である。`,
    R`**結論** ③より $a-c=0$、すなわち $\mathrm{AB}=\mathrm{CD}$ である。このとき、①より $\mathrm{AC}^2=\mathrm{BD}^2$ で、AC, BD は正だから、$\mathrm{AC}=\mathrm{BD}$ である。　（証明終）` ],
  note: R`因数分解した式から、すぐに $a=c$ とした答案は、いちばん大事な所が抜けています。採点では、次の 3 つを見ます。**2 通りの式**：2 組の角の条件を、余弦定理で正しく使っていること。**残りの因数**：0 にならない理由を書いていること。**四面体であること**：等号の場合を、4 点が 1 つの平面の上にないことを使って除いていること。**ほかの道** ベクトルの内積だけで示しても満点です。$k=b\cos\alpha+d\cos\beta$ とし、$\overrightarrow{\mathrm{AB}}$ と $\overrightarrow{\mathrm{DC}}$ のなす角を $\theta$ とすると、内積から $a-k=c\cos\theta,\ c-k=a\cos\theta$ が出ます。引くと $(a-c)(1+\cos\theta)=0$ です。このときも、$\cos\theta=-1$ を、4 点が 1 つの平面上にないことから除きます。$\mathrm{AB}=\mathrm{CD}$ を示した後は、三角形 ABC と DCB の合同から $\mathrm{AC}=\mathrm{BD}$ としても正解です。` }
  );
}
