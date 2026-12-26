/* いろいろな関数・空間図形（r37, g36） */
{
  const { make, seg, path, poly, dot, txt, TAU } = FIGS.kit;
  const num = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d || 0).replace("-", "−");
  /* 図の下の 1 行。| で区切った所だけで折り返す */
  const nb = s => s.split("|").map(t => t.replace(/ /g, "\u00a0").replace(/([ぁ-ん一-龥])(?=[ぁ-ん一-龥])/g, "$1\u2060")).join("\u200b");
  /* 模範答案が画面に出るまでは、答えを見せない */
  const shown = () => !!document.querySelector(".model"), answer = label => ({ type: "button", label, act: st => { const ok = shown(); st.msg = !ok; st.ans = ok && !st.ans; } });

  /* r37: 曲線 y=√(x−a)+a と、止めた縦線 x=X の交点。a は 0.05 きざみで、番号 k で持つ */
  FIGS.r37 = host => {
    const N = 70, L = -.55, R = 3.75, B = -.55, T = 4.05, geo = w => { const u = Math.min(w, 420) / (R - L), ox = w / 2 - (L + R) / 2 * u; return { u, H: Math.round((T - B) * u), P: (X, Y) => [ox + X * u, (T - Y) * u] }; };
    const y = (X, a) => Math.sqrt(Math.max(0, X - a)) + a, one = k => { const s = Array(N + 1).fill(0); s[k] = 1; return s; };
    const arc = (P, a, s) => Array.from({ length: 81 }, (_, i) => { const t = i / 80 * Math.sqrt(Math.max(0, R - a)); return P(a + t * t, a + s * t); });
    return make(host, { id: "r37", label: "関数 y＝√(x−a)＋a のグラフと、動かない縦の直線。a を動かすと、縦の直線との交点が上下に動いて跡を残す", h: w => geo(w).H, state: { k: 10, last: 10, j: 40, seen: one(10), ans: 0, msg: 0 },
      controls: [{ id: "k", label: "a", min: 0, max: N, step: 1, fmt: k => num(k / 20), on: st => { for (let i = Math.min(st.k, st.last); i <= Math.max(st.k, st.last); i++) st.seen[i] = 1; st.last = st.k; } },
        { id: "j", label: "縦線の x 座標", min: 1, max: N, step: 1, fmt: j => num(j / 20), on: st => { st.seen = one(st.k); } },
        { type: "button", label: "縦線の上の跡を消す", act: st => { st.seen = one(st.k); } }, answer("答えの範囲をぬる")],
      draw(x, w, h, st, c) {
        const { P, u } = geo(w), a = st.k / 20, X = st.j / 20, O = P(0, 0), tag = (s, p, dx, dy, col) => txt(x, s, [p[0] + dx, p[1] + dy], col, { a: "center", b: 1, s: 14, halo: c.paper });
        x.save(); x.beginPath(); x.rect(P(L, 0)[0], 0, (R - L) * u, h); x.clip();
        const root = (p, q) => Array.from({ length: 61 }, (_, i) => { const t = p + (q - p) * i / 60; return P(t * t, t); });
        if (st.ans) poly(x, [...root(0, .5), P(R, R + .25), ...root(1, Math.sqrt(R)).reverse(), P(1, 1)], c.fill);
        x.globalAlpha = .55; for (let i = 1; i <= 4; i++) { seg(x, P(i, B), P(i, T), c.line, .7); seg(x, P(L, i), P(R, i), c.line, .7); } x.globalAlpha = 1;
        seg(x, P(L, 0), P(R, 0), c.sub, 1.4); seg(x, P(0, B), P(0, T), c.sub, 1.4); seg(x, P(L, L), P(R, R), c.sub, 1.2, [6, 5]);
        if (st.ans) { path(x, root(0, .5), c.ink, 3.2); seg(x, P(.25, .5), P(R, R + .25), c.ink, 3.2); seg(x, P(0, 0), P(1, 1), c.ink, 3.2); path(x, root(1, Math.sqrt(R)), c.ink, 3.2); }
        seg(x, P(X, B), P(X, T), c.red, 1.5, [3, 4]);
        path(x, arc(P, a, -1), c.sub, 1.3, [4, 5]); path(x, arc(P, a, 1), c.noki, 3); dot(x, P(a, a), 5, c.noki, c.paper);
        st.seen.forEach((v, i) => { if (v && i <= st.j) dot(x, P(X, y(X, i / 20)), 3, c.red); });
        if (st.k <= st.j) dot(x, P(X, y(X, a)), 7, c.red, c.paper);
        for (let i = 1; i <= 3; i++) { txt(x, String(i), [P(i, 0)[0], O[1] + 13], c.sub, { a: "center", s: 12, halo: c.paper }); txt(x, String(i), [O[0] - 11, P(0, i)[1]], c.sub, { a: "center", s: 12, halo: c.paper }); }
        tag("O", O, -11, 13, c.sub); tag("x", P(R, 0), -10, 13, c.sub); tag("y", P(0, T), 12, 10, c.sub); if (a < 3.4) tag("(a, a)", P(a, a), a < .35 ? 44 : 30, 13, c.noki);
        x.restore();
      },
      read(st) { const a = st.k / 20, X = st.j / 20; return nb((st.k <= st.j ? `x = ${num(X)} の縦線との|交点は y = ${num(y(X, a))}` : `このグラフは|x = ${num(X)} の縦線と|交わらない`) + (st.msg && !shown() ? "|　答えの範囲は、|模範答案を開くと見られる" : st.ans ? "|　太い線もふくむ" : "")); } });
  };
  FIG_TASKS.r37 = ["縦線を x = 2 に止め、a を 0 から 2 まで動かす。赤い点は、上がり続けるか。いちばん高くなるときと、いちばん低くなるときの a を探す", "縦線の x 座標を変えて、同じことをする。赤い点の動き方は、どの x でも同じか"];

  /* g36: 平面 ABC を真上から見た図と、横から見た断面。球面の中心 P は H の真上、高さ h */
  FIGS.g36 = host => {
    const L = -15, R = 28, B = -19, T = 20, K = 2.1, A = [5, 12], Bp = [0, 0], C = [14, 0], S = [["AB", A, Bp], ["BC", Bp, C], ["CA", C, A]], CEN = [[6, 4, 4], [8, -12, 12], [21, 14, 14], [-7, 10.5, 10.5]];
    const geo = w => { const u = Math.min(w, 460) / (R - L), ox = w / 2 - (L + R) / 2 * u; return { u, H: Math.round((T - B) * u), P: (X, Y) => [ox + X * u, (T - Y) * u] }; };
    const foot = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return [a[0] + t * d[0], a[1] + t * d[1]]; };
    const get = st => { const q = [st.X, st.Y], F = S.map(s => foot(q, s[1], s[2])), D = F.map(p => Math.hypot(p[0] - q[0], p[1] - q[1])), g = st.r * st.r - st.h * st.h, cut = g < 0 ? -1 : Math.sqrt(g); return { F, D, cut, on: D.map(d => cut > 0 && Math.abs(d - cut) < .05) }; };
    const lim = (v, a, b) => Math.max(a, Math.min(b, Math.round(v * 2) / 2));
    return make(host, { id: "g36", label: "平面 ABC を真上から見た図。球面の切り口の円と、3 直線 AB、BC、CA。下は、横から見た球面と平面", h: w => geo(w).H + 126, state: { X: 10, Y: 3, h: 0, r: 5, ans: 0, msg: 0 },
      drag(st, e) { const g = geo(e.w), o = g.P(0, 0); st.X = lim((e.x - o[0]) / g.u, -13, 26); st.Y = lim((o[1] - e.y) / g.u, -17, 18); },
      controls: [{ id: "r", label: "球面の半径 r", min: 1, max: 18, step: .5, fmt: v => num(v) }, { id: "h", label: "中心の高さ PH", min: 0, max: 16, step: .5, fmt: v => num(v) }, answer("答えの H を示す")],
      draw(x, w, h, st, c) {
        const { P, u, H } = geo(w), { F, D, cut, on } = get(st), q = P(st.X, st.Y), tag = (s, p, dx, dy, col) => txt(x, s, [p[0] + dx, p[1] + dy], col, { a: "center", b: 1, s: 15, halo: c.paper }), ring = (p, r, col, wd, dash) => { x.setLineDash(dash || []); x.beginPath(); x.arc(p[0], p[1], r, 0, TAU); x.strokeStyle = col; x.lineWidth = wd; x.stroke(); x.setLineDash([]); };
        x.save(); x.beginPath(); x.rect(P(L, 0)[0], 0, (R - L) * u, H); x.clip();
        poly(x, [P(...A), P(...Bp), P(...C)], c.fill);
        S.forEach(([, a, b], i) => { const d = [b[0] - a[0], b[1] - a[1]], e = t => P(a[0] + t * d[0], a[1] + t * d[1]); seg(x, e(-4), e(5), on[i] ? c.red : c.ink, on[i] ? 3.6 : 1.6); });
        if (st.ans) for (const [a, b, r] of CEN) { ring(P(a, b), r * u, c.sub, 1.5, [5, 5]); dot(x, P(a, b), 5, c.paper, c.ink); }
        F.forEach((p, i) => { seg(x, q, P(...p), on[i] ? c.red : c.sub, 1.4, [4, 4]); dot(x, P(...p), 3, on[i] ? c.red : c.sub); });
        if (cut > 0) ring(q, cut * u, c.noki, 3);
        dot(x, q, 7, c.noki, c.paper); tag("H", q, 14, -11, c.noki); tag("A", P(...A), 15, -2, c.ink); tag("B", P(...Bp), -11, -11, c.ink); tag("C", P(...C), 13, -11, c.ink); x.restore();
        /* 横から見た断面 */
        const y0 = H + 78, cx = w / 2, W = Math.min(w, 460) / 2 - 8, p = [cx, y0 - K * st.h]; x.save(); x.beginPath(); x.rect(0, H + 4, w, 122); x.clip();
        ring(p, K * st.r, c.noki, 2); seg(x, [cx - W, y0], [cx + W, y0], c.ink, 1.6); if (cut > 0) seg(x, [cx - K * cut, y0], [cx + K * cut, y0], c.noki, 4.5); if (st.h) { seg(x, p, [cx, y0], c.sub, 1.4, [3, 3]); dot(x, [cx, y0], 3.5, c.noki); }
        dot(x, p, 4.5, c.noki, c.paper); tag(st.h ? "P" : "P＝H", p, st.h ? 14 : 28, st.h ? -8 : -11, c.noki); txt(x, "平面 ABC", [cx - W, y0 + 14], c.sub, { s: 12.5, halo: c.paper }); txt(x, "横から見た図", [cx - W, H + 16], c.sub, { s: 12.5, halo: c.paper }); x.restore();
      },
      read(st) { const { D, cut } = get(st); return nb(`H との距離：AB ${num(D[0])}、|BC ${num(D[1])}、|CA ${num(D[2])}|　${cut < 0 ? "球面は平面 ABC と|交わらない" : cut === 0 ? "球面は H で|平面 ABC に接する" : `切り口の円の半径 ${num(cut)}`}${st.msg && !shown() ? "|　答えの H は、|模範答案を開くと見られる" : ""}`); } });
  };
  FIG_TASKS.g36 = ["PH = 0 にし、H をつまんで動かしながら r も変えて、切り口の円が 3 直線すべてに触れる所を探す。触れた直線は赤くなる", "3 直線に触れた所から PH を大きくする。r をどう変えれば、触れたままにできるか"];

  PROBLEMS.push(
{ id: "r37", field: "式と論証", title: "斜めにすべる根号のグラフ", scope: "理系", min: 25, lv: 2, fig: "r37",
  st: R`$a$ が $a\ge0$ の範囲を動くとき、関数 $y=\sqrt{x-a}+a$ のグラフが通過する範囲を求め、図示せよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$x$ を 1 つ固定し、$\sqrt{x-a}$ を 1 つの文字とみて、$a$ が動くときの $y$ の値の範囲を調べる`, ok: 1, why: R`動く文字は $a$ だけになります。$t=\sqrt{x-a}$ とおくと、$a=x-t^2$ なので、$y$ は $t$ の 2 次関数です。根号の条件は、$t$ の範囲として残ります。` },
    { t: R`$y-a=\sqrt{x-a}$ の両辺を 2 乗し、できた $a$ の 2 次方程式が 0 以上の解をもつ条件を答えとする`, c: "nec", why: R`2 乗した式は、もとの式と同じ条件とは限りません。この道で進むなら、解が 0 以上であることのほかに、何を残すかを考えます。` },
    { t: R`$a$ を固定して値域 $y\ge a$ を求め、$a\ge0$ で合わせて、$y\ge0$ の部分を答えとする`, c: "trans", why: R`値域は、$y$ がとる値だけを集めたものです。求めるのは点 $(x,\ y)$ の範囲なので、どの $x$ でその $y$ になるかも要ります。` },
    { t: R`$a=0,\ 1,\ 2$ のグラフをかき、その間がすべてうまるとみて、2 曲線 $y=\sqrt x$ と $y=\sqrt{x-2}+2$ の間を答えとする`, c: "ground", why: R`形の見当はつきますが、$a$ は 2 より大きくもなります。また、どこまで上へ行けるかは、3 本の曲線だけではわかりません。境界になる理由を式で示します。` } ] },
  key: { q: R`0 以上の $x$ を 1 つ固定し、$t=\sqrt{x-a}$ とおく。$a$ が、グラフが $x$ で定義される範囲を動くとき、$t$ の範囲と $y$ の式は？`, opts: [
    { t: R`$0\le t\le\sqrt x,\ \ y=-t^2+t+x$`, ok: 1, why: R`$a=x-t^2$ を $y=t+a$ に入れます。$0\le a\le x$ なので、$t$ は $0$ から $\sqrt x$ まで動きます。` },
    { t: R`$t\ge0,\ \ y=-t^2+t+x$`, c: "dom", why: R`$t$ がいくらでも大きくなると、$a=x-t^2$ が負になります。$a\ge0$ から $t\le\sqrt x$ が出ます。` },
    { t: R`$-\sqrt x\le t\le\sqrt x,\ \ y=-t^2+t+x$`, c: "nec", why: R`$t^2\le x$ だけを見ています。$t$ は根号の値なので、0 以上です。` },
    { t: R`$0\le t\le\sqrt x,\ \ y=t^2+t+x$`, c: "alg", why: R`$t^2=x-a$ から $a=x-t^2$ です。移項で符号が変わります。` } ] },
  calc: [
    { ren: 1, q: R`$0\le u\le9$ のとき、$u+4\sqrt{9-u}$ の最大値は？`, ans: "13", hint: R`根号の部分を 1 つの文字とみて、その文字の範囲を先に求めます。`,
      traps: [["12", R`$u=0$ のときの値です。範囲の途中で、もっと大きくなります。`, "ground"], ["9", R`$u=9$ のときの値で、これは最小値です。`, "trans"], ["30", R`$s=\sqrt{9-u}$ とおくと $u=9-s^2$ です。$u=9+s^2$ としていませんか。`, "alg"]], after: R`$s=\sqrt{9-u}$ とおくと $0\le s\le3$ で、$9-s^2+4s=-(s-2)^2+13$ です。$s=2$、つまり $u=5$ のとき、最大値 13 をとります。` },
    { q: R`直線 $x=\dfrac19$ と直線 $x=9$ のそれぞれについて、求める範囲に入る部分の長さを答えよ。（2 つの値を答える。）`, ans: ["2/9", "25/4"], hint: R`それぞれの $x$ で、$t$ の動く範囲を先に決めてから、$y$ の最大値と最小値の差を求めます。`,
      traps: [[["1/4", "25/4"], R`$x=\dfrac19$ の最大値を、$t=\dfrac12$ のときの $\dfrac{13}{36}$ としていませんか。$t$ がその値になれるかを確かめます。`, "dom"], [["2/9", "6"], R`$x=9$ で、$t=0$ のときの 9 と $t=3$ のときの 3 だけを比べています。途中の $t$ で、9 より大きくなります。`, "ground"], [["2/9", "1/4"], R`$x=9$ の最小値を、$t=0$ のときの 9 としています。$t=3$ のときの値とも比べます。`, "case"]], after: R`$x=\dfrac19$ では $0\le t\le\dfrac13$ で、$y$ は増え続けます。最大値 $\dfrac13$、最小値 $\dfrac19$ で、差は $\dfrac29$ です。$x=9$ では $0\le t\le3$ で、最大値は $t=\dfrac12$ のときの $\dfrac{37}4$、最小値は $t=3$ のときの 3 です。差は $\dfrac{25}4$ です。` } ],
  hole: { lines: [
    { t: R`点 $(x,\ y)$ をグラフが通るのは、$y-a=\sqrt{x-a}$ をみたす $a\ge0$ があるときである。両辺を 2 乗すると $(y-a)^2=x-a$ だから、条件は、$a$ の方程式 $a^2-(2y-1)a+y^2-x=0$ …① が 0 以上の解をもつことである。`, bad: 1 },
    { t: R`①の左辺を $g(a)$ とおく。$a$ の関数 $g(a)$ のグラフは下に凸の放物線だから、$g(0)=y^2-x\le0$ のとき、①は 0 以上の解をもつ。`, why: R`$g(0)\le0$ なら、放物線は $a\ge0$ の部分で必ず横軸と出会います。①についての文としては正しい行です。` },
    { t: R`$g(0)=y^2-x>0$ のとき、①が 0 以上の解をもつのは、判別式が 0 以上で、軸 $a=\dfrac{2y-1}2$ が正のときである。判別式は $(2y-1)^2-4(y^2-x)=4x-4y+1$ だから、条件は $y\le x+\dfrac14,\ y>\dfrac12$ となる。`, why: R`$g(0)>0$ なので、実数解は 2 つとも正か、2 つとも負です。どちらになるかは、軸の位置で決まります。` },
    { t: R`よって、①が 0 以上の解をもつのは、「$y^2\le x$」または「$y^2>x,\ \dfrac12<y\le x+\dfrac14$」が成り立つときである。`, why: "上の 2 つの場合を合わせています。" },
    { t: R`したがって、求める範囲は、$y^2\le x$ の表す部分と、$y^2>x,\ \dfrac12<y\le x+\dfrac14$ の表す部分を合わせたものである。`, why: "上の行までを認めれば、これが答えになります。" } ],
    c: "nec", fix: R`2 乗した式は、$y-a=-\sqrt{x-a}$ のときにも成り立ちます。同じ条件にするには、$y\ge a$ も要ります。たとえば点 $(1,\ -1)$ では、①は $a^2+3a=0$ で、解 $a=0$ があります。しかし、点 $(1,\ -1)$ は $y=\sqrt x$ の上にはなく、$y=-\sqrt x$ の上の点です。正しくは、①が $0\le a\le y$ の範囲に解をもつ条件を調べます。` },
  model: [
    R`関数 $y=\sqrt{x-a}+a$ の定義域は $x\ge a$ である。$a\ge0$ だから、$x<0$ の部分をグラフが通ることはない。以下、$x\ge0$ とする。`,
    R`$x$ を 1 つ固定する。このとき、グラフがこの $x$ で定義されるのは、$0\le a\le x$ のときである。$a$ がこの範囲を動くときに $y$ がとる値の全体を求めればよい。`,
    R`$t=\sqrt{x-a}$ とおくと、$a=x-t^2$ である。$a$ が $0\le a\le x$ のすべての値をとるとき、$t$ は $0\le t\le\sqrt x$ のすべての値をとる。このとき $y=t+x-t^2=-\left(t-\dfrac12\right)^2+x+\dfrac14$ である。これを $h(t)$ とおくと、$h(0)=x,\ h(\sqrt x)=\sqrt x$ である。`,
    R`**(i) $0\le\sqrt x\le\dfrac12$、すなわち $0\le x\le\dfrac14$ のとき** $h(t)$ は $0\le t\le\sqrt x$ で増え続ける。よって、$y$ のとる値の範囲は $x\le y\le\sqrt x$ である。`,
    R`**(ii) $\sqrt x\ge\dfrac12$、すなわち $x\ge\dfrac14$ のとき** $t=\dfrac12$ が範囲に入るから、最大値は $x+\dfrac14$ である。最小値は、$h(0)=x$ と $h(\sqrt x)=\sqrt x$ のうち、大きくないほうである。$x-\sqrt x=\sqrt x(\sqrt x-1)$ だから、$\dfrac14\le x\le1$ のとき最小値は $x$、$x\ge1$ のとき最小値は $\sqrt x$ である。`,
    R`$h(t)$ のグラフは切れ目のない放物線の一部だから、$y$ は最小値と最大値の間の値をすべてとる。`,
    R`以上より、求める範囲は、$0\le x\le\dfrac14$ では $x\le y\le\sqrt x$、$\dfrac14\le x\le1$ では $x\le y\le x+\dfrac14$、$x\ge1$ では $\sqrt x\le y\le x+\dfrac14$ である。`,
    R`図示すると、上の境界は、曲線 $y=\sqrt x$ の原点から点 $\left(\dfrac14,\ \dfrac12\right)$ までと、直線 $y=x+\dfrac14$ の $x\ge\dfrac14$ の部分である。下の境界は、直線 $y=x$ の原点から点 $(1,\ 1)$ までと、曲線 $y=\sqrt x$ の $x\ge1$ の部分である。求める範囲は、上と下の境界にはさまれた部分で、境界をすべて含む。` ],
  note: R`採点で見るのは 3 つです。$t$ の範囲を $0\le t\le\sqrt x$ と決めたこと、最大値と最小値を $x$ の値で場合分けしたこと、間の値をすべてとり、境界もふくむと書いたことです。図には、境界の線が入れかわる点 $\left(\dfrac14,\ \dfrac12\right)$ と $(1,\ 1)$ をかきます。境界の 3 本は、グラフの左端の点 $(a,\ a)$ の跡 $y=x$、$a=0$ のグラフ $y=\sqrt x$、どのグラフも越えない直線 $y=x+\dfrac14$ です。両辺を 2 乗する道も満点です。その場合は、$a$ の方程式 $(y-a)^2=x-a$ が、$a\ge0$ だけでなく $0\le a\le y$ の範囲に解をもつ条件を調べます。$y$ を $a$ で微分して、増減を調べてもかまいません。` },

{ id: "g36", field: "空間図形", title: "直線に触れる球面を数える", scope: "文理共通", min: 30, lv: 2, fig: "g36",
  st: R`$AB=13,\ BC=14,\ CA=15$ である三角形 ABC と、正の数 $r$ がある。空間において、3 直線 AB, BC, CA のすべてに接する半径 $r$ の球面の個数を、$r$ の値で場合を分けて求めよ。ただし、直線が球面に接するとは、直線と球面の共有点がちょうど 1 個であることをいう。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`球面の中心 P から平面 ABC に垂線 PH を下ろし、3 直線に接する条件を、平面の上の点 H の条件に直す`, ok: 1, why: R`3 直線は 1 つの平面の上にあります。三平方の定理で、P と直線の距離を、PH と、H と直線の距離に分けられます。あとは、平面の上の点 H を探す問題です。` },
    { t: R`$r=5,\ 10,\ 15$ などで球面の個数を調べ、個数が変わる $r$ の値を見当で決めて答えとする`, c: "ground", why: R`見当をつける助けにはなります。しかし、個数がちょうどどこで変わるかと、球面をすべて数えたことは、別に示す必要があります。` },
    { t: R`三角形 ABC の内接円をふくむ球面だけを考え、その個数を答えとする`, c: "case", why: R`その球面は条件をみたします。しかし、ほかに条件をみたす球面がないとは、まだ言えません。問題文は「辺」でなく「直線」です。` },
    { t: R`中心 P から 3 点 A, B, C までの距離がすべて $r$ であるとして、H が外接円の中心であることを使う`, c: "trans", why: R`それは、球面が 3 つの頂点を通る条件です。直線に接する条件は、P と直線の距離で書きます。` } ] },
  key: { q: R`球面の中心 P から平面 ABC に下ろした垂線の足を H とする（P が平面の上にあるときは H を P とする）。平面 ABC の上の直線 $\ell$ と H の距離を $d$ とするとき、半径 $r$ の球面が $\ell$ に接する条件は？`, opts: [
    { t: R`$PH^2+d^2=r^2$`, ok: 1, why: R`$\ell$ の上の点 X に対し、$PX^2=PH^2+HX^2$ です。HX の最小値が $d$ なので、P と $\ell$ の距離の 2 乗は $PH^2+d^2$ です。これが $r^2$ に等しいときに接します。` },
    { t: R`$d=r$`, c: "case", why: R`P が平面 ABC の上にあるときだけの条件です。中心が平面から離れている球面も数えます。` },
    { t: R`$PH=r$`, c: "trans", why: R`それは、球面が平面 ABC に接する条件です。このとき、共有点は H だけです。` },
    { t: R`$PH^2+d^2\le r^2$`, c: "eq", why: R`$PH^2+d^2<r^2$ なら、$\ell$ は球面と 2 点で交わります。接するのは、等号が成り立つときだけです。` } ] },
  calc: [
    { ren: 1, q: R`1 辺の長さが 6 の正方形の 4 つの辺すべてに、半径 5 の球面が接している。球面の中心と、正方形をふくむ平面の距離は？`, ans: "4", hint: R`球面の中心から平面に下ろした垂線の足は、正方形の中心です。足と各辺の距離を先に求めます。`,
      traps: [["sqrt(7)", R`垂線の足から頂点までの距離 $3\sqrt2$ を使っていませんか。使うのは、足から辺までの距離です。`, "trans"], ["2", R`$5-3$ を計算しています。直角三角形の 3 辺の関係なので、2 乗してから引きます。`, "alg"], ["sqrt(34)", R`$5^2+3^2$ を計算しています。半径の 5 が斜辺です。`, "alg"]], after: R`垂線の足と各辺の距離は 3 なので、求める距離は $\sqrt{5^2-3^2}=4$ です。` },
    { q: R`条件をみたす球面の個数が奇数になる $r$ の値を、すべて答えよ。`, ans: ["4", "21/2", "12", "14"], hint: R`3 直線から等しい距離 $\rho$ にある平面 ABC の上の点 H をすべて求め、H ごとに、$PH^2=r^2-\rho^2$ となる P を数えます。`,
      traps: [["4", R`H が三角形の内側にある場合だけを数えています。接するのは、辺でなく直線です。`, "case"], [["2", "21/4", "6", "7"], R`三角形 HAB などの面積を、底辺×高さで計算していませんか。$\dfrac12$ が付くので、値はどれも 2 倍になります。`, "alg"], [["4", "12", "14"], R`直線 AB について C と反対の側にある H が抜けています。`, "case"]], after: R`3 直線から等しい距離にある点 H は 4 つあり、距離は $4,\ \dfrac{21}2,\ 12,\ 14$ です。H ごとの P は、$r<\rho$ で 0 個、$r=\rho$ で 1 個、$r>\rho$ で 2 個です。だから、個数が奇数になるのは、$r$ がこの 4 つの値のどれかに等しいときだけです。` } ],
  hole: { lines: [
    { t: R`球面の中心を P、P から平面 ABC に下ろした垂線の足を H とする（P が平面 ABC の上にあるときは H を P とする）。平面 ABC の上の直線 $\ell$ の上に点 X をとると、$PX^2=PH^2+HX^2$ である。よって、P と $\ell$ の距離の 2 乗は、$PH^2$ と、H と $\ell$ の距離の 2 乗との和である。`, why: R`PH は平面 ABC の上のどの直線とも垂直です。PH は X によらないので、PX が最小になるのは HX が最小のときです。` },
    { t: R`球面が $\ell$ に接するのは、P と $\ell$ の距離が $r$ のときである。したがって、球面が 3 直線すべてに接するのは、H から 3 直線までの距離がすべて等しく、その値を $\rho$ とすると $PH^2=r^2-\rho^2$ となるときである。`, why: "上の行を 3 直線のそれぞれに使っています。PH は共通なので、H からの距離も 3 つとも等しくなります。" },
    { t: R`余弦定理より $\cos B=\dfrac{13^2+14^2-15^2}{2\cdot13\cdot14}=\dfrac5{13}$、$\sin B=\dfrac{12}{13}$ だから、三角形 ABC の面積は $\dfrac12\cdot13\cdot14\cdot\dfrac{12}{13}=84$ である。よって、内接円の半径は $\dfrac{2\cdot84}{13+14+15}=4$ である。`, why: R`面積を、内接円の中心と 3 つの頂点を結んでできる 3 つの三角形に分けて求めています。` },
    { t: R`平面 ABC の上で、2 直線から等しい距離にある点は、その 2 直線がつくる角の二等分線の上にある。よって、3 直線から等しい距離にある点は、三角形 ABC の 3 つの角の二等分線の交点だけである。すなわち、H は内接円の中心で、$\rho=4$ である。`, bad: 1 },
    { t: R`したがって $PH^2=r^2-16$ である。これをみたす点 P は、$r>4$ なら平面 ABC の両側に 1 つずつ、$r=4$ なら H だけで、$r<4$ なら存在しない。`, why: R`H と $\rho$ が 1 通りなら、P の数え方はこのとおりです。` },
    { t: R`以上より、球面の個数は、$0<r<4$ のとき 0 個、$r=4$ のとき 1 個、$r>4$ のとき 2 個である。`, why: "上の行までを認めれば、この答えになります。" } ],
    c: "case", fix: R`2 直線がつくる角には、三角形の角と、その外側の角があります。だから、2 直線から等しい距離にある点は、垂直に交わる 2 本の二等分線の上にあります。A と B のそれぞれで 2 本から 1 本を選ぶので、3 直線から等しい距離にある点は 4 つです。三角形の外側の 3 点では、$\rho$ は 12, 14, $\dfrac{21}2$ になります。` },
  model: [
    R`平面 ABC を $\alpha$、球面の中心を P、P から $\alpha$ に下ろした垂線の足を H とする。P が $\alpha$ の上にあるときは H を P とし、$PH=0$ とする。`,
    R`**接する条件を H で表す** $\alpha$ の上の直線 $\ell$ と H の距離を $d$ とする。$\ell$ の上の点 X に対し、$PX^2=PH^2+HX^2$ だから、PX は HX が最小のときに最小となり、P と $\ell$ の距離の 2 乗は $PH^2+d^2$ である。球面が $\ell$ に接するのは、P と $\ell$ の距離が $r$ に等しいときだから、その条件は $PH^2+d^2=r^2$ である。`,
    R`よって、球面が 3 直線 AB, BC, CA のすべてに接する条件は、「H から 3 直線までの距離がすべて等しく、その値を $\rho$ とすると $PH^2=r^2-\rho^2$」…① である。`,
    R`**3 直線から等しい距離にある点** $\alpha$ の上に座標をとり、B$(0,\ 0)$, C$(14,\ 0)$, A$(5,\ 12)$ とする。$AB=\sqrt{5^2+12^2}=13,$ $CA=\sqrt{9^2+12^2}=15$ だから、条件に合う。直線 BC, AB, CA の方程式は、順に $y=0,$ $12x-5y=0,$ $4x+3y-56=0$ である。`,
    R`H$(x,\ y)$ と 3 直線の距離は、順に $|y|,$ $\dfrac{|12x-5y|}{13},$ $\dfrac{|4x+3y-56|}5$ である。これらがすべて等しい条件は、「$12x-5y=13y$ または $12x-5y=-13y$」かつ「$4x+3y-56=5y$ または $4x+3y-56=-5y$」、すなわち「$x=\dfrac32y$ または $x=-\dfrac23y$」かつ「$4x=2y+56$ または $4x=-8y+56$」である。`,
    R`$x=\dfrac32y$ のとき、$6y=2y+56$ または $6y=-8y+56$ より、$y=14,\ 4$ である。$x=-\dfrac23y$ のとき、$-\dfrac83y=2y+56$ または $-\dfrac83y=-8y+56$ より、$y=-12,\ \dfrac{21}2$ である。よって、3 直線から等しい距離にある点は、$(21,\ 14),$ $(6,\ 4),$ $(8,\ -12),$ $\left(-7,\ \dfrac{21}2\right)$ のちょうど 4 つである。$\rho=|y|$ だから、$\rho$ の値は順に $14,\ 4,\ 12,\ \dfrac{21}2$ である。`,
    R`**球面を数える** H を 1 つ決める。①をみたす P は、$r<\rho$ のとき存在せず、$r=\rho$ のとき $P=H$ の 1 つ、$r>\rho$ のとき $\alpha$ の両側に 1 つずつの 2 つである。H が異なれば P も異なるから、4 つの H について個数を足せばよい。`,
    R`以上より、球面の個数は、$0<r<4$ のとき 0 個、$r=4$ のとき 1 個、$4<r<\dfrac{21}2$ のとき 2 個、$r=\dfrac{21}2$ のとき 3 個、$\dfrac{21}2<r<12$ のとき 4 個、$r=12$ のとき 5 個、$12<r<14$ のとき 6 個、$r=14$ のとき 7 個、$r>14$ のとき 8 個である。` ],
  note: R`採点で見るのは 3 つです。球面が直線に接する条件を、H と直線の距離で書いた理由、3 直線から等しい距離にある点が 4 つで全部である理由、$r=\rho$ のとき 1 個と数えたことです。答えの表は、9 つの場合がわかれば、書き方は自由です。座標を使わず、角の二等分線と面積で求める道も満点です。2 直線から等しい距離にある点は、垂直に交わる 2 本の二等分線の上にあり、A と B で 1 本ずつ選ぶと、交点が 4 つできます。三角形 ABC の面積は 84 なので、内接円の半径は $\dfrac{2\cdot84}{13+14+15}=4$、三角形の外側で 3 直線に接する円（**傍接円**）の半径は、辺 BC, CA, AB の側の順に $\dfrac{2\cdot84}{13+15-14}=12,$ $\dfrac{2\cdot84}{13+14-15}=14,$ $\dfrac{2\cdot84}{14+15-13}=\dfrac{21}2$ です。` }
  );
}
