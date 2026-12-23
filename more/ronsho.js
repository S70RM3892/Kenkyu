/* 式と論証（r11〜r15） */
{
  const { make, seg, poly, path, dot, txt, f, plot, curve, clip } = FIGS.kit;
  const num = (v, d = 2) => f(v, d);

  /* r11: 余り = 接線。a, b での余りの直線を 1 本に重ねる */
  FIGS.r11 = host => {
    const slope = (k, t) => 4 * t ** 3 - 12 * t * t + 2 * k * t, val = (k, t) => t ** 4 - 4 * t ** 3 + k * t * t;
    const line = (k, t) => [slope(k, t), val(k, t) - t * slope(k, t)];
    const show = ([m, n]) => `${num(m, 1)}x ${n < -.05 ? "−" : "+"} ${num(Math.abs(n), 1)}`;
    const hit = st => { if (st.k >= 6) return false; const e = Math.sqrt(3 - st.k / 2); return Math.abs(st.a + st.b - 2) < 1e-9 && Math.abs(Math.abs(st.a - st.b) / 2 - e) < 1e-9; };
    /* 重なる位置のすぐ近くに来たら、ぴったりの値に合わせる */
    const snap = st => { if (st.k >= 6) return; const e = Math.sqrt(3 - st.k / 2); if (Math.abs(st.a + st.b - 2) <= .06 && Math.abs(Math.abs(st.a - st.b) / 2 - e) <= .04) { const s = st.a < st.b ? 1 : -1; st.a = 1 - s * e; st.b = 1 + s * e; } };
    return make(host, { id: "r11", label: "4次関数のグラフと、x=a, x=b での余りを表す2本の直線", h: 330, state: { k: 4, a: -.4, b: 1.5 },
      controls: [{ id: "k", label: "k", min: 2, max: 8, step: .5, fmt: v => v.toFixed(1), on: snap }, { id: "a", label: "a", min: -1, max: 3, step: .01, fmt: v => num(v), on: snap }, { id: "b", label: "b", min: -1, max: 3, step: .01, fmt: v => num(v), on: snap }],
      draw(x, w, h, st, c) {
        const xr = [-1.4, 3.4], yr = [-12, 12], B = [34, 28, w - 50, h - 58], P = plot(B, xr, yr), ok = hit(st);
        x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B); seg(x, P(xr[0], 0), P(xr[1], 0), c.line, 1); seg(x, P(0, yr[0]), P(0, yr[1]), c.line, 1);
        [-1, 0, 1, 2, 3].forEach(v => txt(x, num(v, 0), [P(v, 0)[0], B[1] + B[3] + 14], c.sub, { a: "center", s: 12 })); [-10, 0, 10].forEach(v => txt(x, num(v, 0), [B[0] - 6, P(0, v)[1]], c.sub, { a: "right", s: 12 }));
        txt(x, "赤線：a での余り　点線：b での余り", [B[0], 13], c.sub, { s: 12 });
        clip(x, B, () => {
          path(x, curve(P, X => val(st.k, X), xr[0], xr[1], [-99, 99], 300), c.noki, 2.4);
          for (const [t, col, dash, W] of [[st.a, c.red, null, ok ? 4 : 2], [st.b, c.ink, [7, 5], 1.8]]) { const [m, n] = line(st.k, t); seg(x, P(xr[0], m * xr[0] + n), P(xr[1], m * xr[1] + n), col, W, dash); }
          [[st.a, "a"], [st.b, "b"]].forEach(([t, s], i) => { const p = P(t, val(st.k, t)); dot(x, p, 6, i ? c.ink : c.red, c.paper); txt(x, s, [p[0], p[1] - 17], c.ink, { a: "center", b: 1, s: 15, halo: c.paper }); });
        });
      },
      read(st) { return `a での余り ${show(line(st.k, st.a))}　／　b での余り ${show(line(st.k, st.b))}${Math.abs(st.a - st.b) < 1e-9 ? "　（a と b が同じ値です）" : hit(st) ? "　→ 等しい" : ""}`; } });
  };
  FIG_TASKS.r11 = ["k = 4 のまま a と b を動かし、2 本の直線を 1 本に重ねる", "k を大きくしていくと重ねられなくなる。そのときグラフの形はどう変わったか"];

  /* r12: 比 (a²+b²+c²+d²)/(ab+bc+cd) が通る範囲。通れないすき間が k の範囲になる */
  FIGS.r12 = host => {
    const N = 400, U = 40, Y0 = 114, top = v => v.reduce((s, q) => s + q * q, 0), bot = v => v[0] * v[1] + v[1] * v[2] + v[2] * v[3];
    const ratio = v => Math.abs(bot(v)) < 1e-9 ? null : top(v) / bot(v), bin = r => Math.floor((r + 4) / 8 * N);
    const rec = (st, old) => { const r = ratio(st.v); if (r === null) return; if (r > 0) st.mn = Math.min(st.mn, r); else st.mx = Math.max(st.mx, r); const o = old === null || old * r < 0 ? r : old; for (let i = Math.max(0, bin(Math.min(o, r))); i <= Math.min(N - 1, bin(Math.max(o, r))); i++) st.t[i] = 1; };
    const reset = st => { st.t = new Uint8Array(N); st.mn = Infinity; st.mx = -Infinity; rec(st, null); };
    const init = { v: [1, 1, 1, 1], g: -1 }; reset(init);
    return make(host, { id: "r12", label: "a,b,c,dを表す4本の棒と、2つの式の比が通った範囲を示す数直線", h: 300, state: init,
      drag(st, e) { const cw = e.w / 4; if (e.start) st.g = e.y < 208 ? Math.max(0, Math.min(3, Math.floor(e.x / cw))) : -1; if (st.g < 0) return; const old = ratio(st.v); st.v[st.g] = Math.round(Math.max(-2, Math.min(2, (Y0 - e.y) / U)) * 100) / 100; rec(st, old); },
      controls: [{ type: "button", label: "通った跡を消す", act: reset }],
      draw(x, w, h, st, c) {
        const cw = w / 4, bw = Math.min(46, cw * .5);
        for (let k = -2; k <= 2; k++) seg(x, [8, Y0 - k * U], [w - 8, Y0 - k * U], k ? c.line : c.sub, k ? .7 : 1.2);
        st.v.forEach((v, i) => { const X = cw * (i + .5), y = Y0 - v * U; x.fillStyle = c.fill; x.fillRect(X - bw / 2, Math.min(Y0, y), bw, Math.abs(v) * U); dot(x, [X, y], 9, c.noki, c.paper); txt(x, "abcd"[i] + " = " + num(v), [X, 14], c.ink, { a: "center", b: 1, s: 13 }); });
        const L = 16, W = w - 32, y = 258, X = r => L + (r + 4) / 8 * W; txt(x, "比 (a²+b²+c²+d²)/(ab+bc+cd) の通った跡", [w / 2, 222], c.sub, { a: "center", s: 12 });
        x.fillStyle = c.wash; x.fillRect(L, y - 9, W, 18); x.fillStyle = c.noki; for (let i = 0; i < N; i++) if (st.t[i]) x.fillRect(L + i * W / N, y - 9, W / N + .5, 18);
        for (let k = -4; k <= 4; k++) { seg(x, [X(k), y + 9], [X(k), y + 14], c.sub, 1); txt(x, num(k, 0), [X(k), y + 25], c.sub, { a: "center", s: 12 }); }
        const r = ratio(st.v); if (r !== null && Math.abs(r) <= 4) dot(x, [X(r), y], 7, c.red, c.paper);
      },
      read(st) { const r = ratio(st.v); return `いまの比 ${r === null ? "なし（分母が 0）" : num(r, 3)}　正での最小 ${Number.isFinite(st.mn) ? num(st.mn, 3) : "まだ"}　負での最大 ${Number.isFinite(st.mx) ? num(st.mx, 3) : "まだ"}`; } });
  };
  FIG_TASKS.r12 = ["4 つの丸を上下に動かし、正の比をできるだけ小さくする", "負の値も使って、比がどうしても通れない範囲を見つける。k とどう関係するか"];

  /* r13: √(a/3) のまわりを拡大し、分母 Q 以下の有理数だけを点で打つ */
  FIGS.r13 = host => {
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    const pts = st => { const e = Math.sqrt(3 * st.a) / 3, W = 1 / st.q, r = []; for (let q = 1; q <= st.q; q++) for (let p = Math.max(0, Math.ceil((e - W) * q - 1e-9)); p <= (e + W) * q + 1e-9; p++) if (gcd(p, q) === 1) { const X = p / q; r.push({ p, q, X, g: (X - e) ** 2 * (X + 2 * e) }); } return { e, W, r, best: r.reduce((m, o) => o.g < m.g ? o : m) }; };
    const small = v => v === 0 ? "0" : v.toFixed(Math.min(14, Math.max(2, 1 - Math.floor(Math.log10(v)))));
    return make(host, { id: "r13", label: "y=x^3-axの最小になる場所を拡大し、有理数の点だけを打ったグラフ", h: 300, state: { a: 4, q: 4 },
      controls: [{ id: "a", label: "a", min: 1, max: 30, step: 1 }, { id: "q", label: "分母の上限 Q", min: 1, max: 60, step: 1 }],
      draw(x, w, h, st, c) {
        const { e, W, r, best } = pts(st), g = X => (X - e) ** 2 * (X + 2 * e), T = g(e + W) * 1.08, B = [20, 34, w - 40, h - 84], P = plot(B, [e - W, e + W], [0, T]);
        txt(x, "y = x^3 − ax を √(a/3) の近くで拡大", [B[0], 14], c.sub, { s: 12 }); seg(x, [B[0], B[1] + B[3]], [B[0] + B[2], B[1] + B[3]], c.line, 1);
        seg(x, P(e, 0), P(e, T), c.sub, 1, [4, 4]); path(x, curve(P, g, Math.max(0, e - W), e + W, [0, T], 200), c.line, 2);
        r.forEach(o => dot(x, P(o.X, o.g), 3.6, c.noki)); const b = P(best.X, best.g); dot(x, b, 6.5, c.red, c.paper);
        txt(x, best.q === 1 ? String(best.p) : best.p + "/" + best.q, [Math.max(B[0] + 24, Math.min(B[0] + B[2] - 24, b[0])), b[1] - 20], c.red, { a: "center", b: 1, s: 15, halo: c.paper });
        const y = B[1] + B[3] + 16; txt(x, num(e - W, 3), [B[0], y], c.sub, { s: 12 }); txt(x, num(e + W, 3), [B[0] + B[2], y], c.sub, { s: 12, a: "right" }); txt(x, "√(a/3)", [P(e, 0)[0], y], c.ink, { a: "center", s: 13 });
        txt(x, "点は分母が Q 以下の有理数", [w / 2, y + 21], c.sub, { a: "center", s: 12 });
      },
      read(st) { const { best: b } = pts(st); return `いちばん低い点は x = ${b.q === 1 ? b.p : b.p + "/" + b.q}　グラフの底との差 ${small(b.g)}`; } });
  };
  FIG_TASKS.r13 = ["a = 4 のまま Q を増やす。いちばん低い点は、いつか底に届くか", "a を変えて、点が底に届く a を探す"];

  /* r14: 3 辺を解にもつ 3 次方程式のグラフと三角形 */
  FIGS.r14 = host => {
    const roots = q => { const m = 14 / 3, A = q - 196 / 3, C = -2 * m ** 3 + q * m - 72, D = -4 * A ** 3 - 27 * C * C; if (A >= 0 || D < -1e-6) return null; const r = 2 * Math.sqrt(-A / 3), t = Math.acos(Math.max(-1, Math.min(1, 3 * C / (A * r)))) / 3; return [0, 1, 2].map(k => m + r * Math.cos(t - 2 * Math.PI * k / 3)).sort((u, v) => v - u); };
    const closes = r => r && r[0] < r[1] + r[2] - 1e-9, area = q => Math.sqrt(Math.max(0, 7 * (7 * q - 415)));
    return make(host, { id: "r14", label: "3辺の長さを解にもつ3次関数のグラフと、その3辺で作った三角形", h: 340, state: { q: 58 },
      controls: [{ id: "q", label: "q = ab+bc+ca", min: 56, max: 61, step: .05, fmt: v => v.toFixed(2) }],
      draw(x, w, h, st, c) {
        const B = [34, 28, w - 50, 164], P = plot(B, [1, 9], [-24, 24]), r = roots(st.q);
        txt(x, "y = t^3 − 14t^2 + qt − 72　（3 辺は横軸との交点）", [B[0] - 20, 13], c.sub, { s: 12 }); x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B); seg(x, P(1, 0), P(9, 0), c.sub, 1.2);
        for (let v = 2; v <= 8; v++) txt(x, String(v), [P(v, 0)[0], B[1] + B[3] + 13], c.sub, { a: "center", s: 12 }); txt(x, "0", [B[0] - 7, P(1, 0)[1]], c.sub, { a: "right", s: 12 });
        clip(x, B, () => { path(x, curve(P, t => t ** 3 - 14 * t * t + st.q * t - 72, 1, 9, [-99, 99], 240), c.noki, 2.4); }); if (r) r.forEach(t => dot(x, P(t, 0), 6, c.red, c.paper));
        const by = h - 26; if (!r) { txt(x, "交点が 1 個だけで、3 辺がそろわない", [w / 2, by - 40], c.sub, { a: "center", s: 13 }); return; }
        const s = Math.min(34, (w - 40) / 8.4), x0 = (w - r[0] * s) / 2, x1 = x0 + r[0] * s;
        if (closes(r)) { const u = (r[0] ** 2 + r[1] ** 2 - r[2] ** 2) / (2 * r[0]), v = Math.sqrt(Math.max(0, r[1] ** 2 - u * u)); poly(x, [[x0, by], [x1, by], [x0 + u * s, by - v * s]], c.fill, c.noki, 2.2); }
        else { seg(x, [x0, by], [x1, by], c.noki, 2.4); seg(x, [x0, by - 14], [x0 + r[1] * s, by - 14], c.red, 2.4); seg(x, [x1, by - 14], [x1 - r[2] * s, by - 14], c.red, 2.4); txt(x, "短い 2 辺をつないでも届かない", [w / 2, by - 40], c.sub, { a: "center", s: 13 }); }
      },
      read(st) { const r = roots(st.q); return r ? `3 辺 ${r.map(v => num(v)).join("、 ")}　${closes(r) ? "面積 " + num(area(st.q), 3) : "三角形にならない"}` : "この q では、和が 14、積が 72 になる 3 つの実数がない"; } });
  };
  FIG_TASKS.r14 = ["q を大きくしていき、三角形ができ始めるところと消えるところを探す", "面積が最大のとき、グラフと横軸の交わり方はどうなっているか"];

  /* r15: y=f(x) と x=f(y) の共有点。直線 y=x の上にない点が反例 */
  FIGS.r15 = host => {
    const quad = (p, q) => { const D = p * p - 4 * q; return D < -1e-9 ? [] : D < 1e-9 ? [-p / 2] : [(-p - Math.sqrt(D)) / 2, (-p + Math.sqrt(D)) / 2]; };
    const sol = a => { const fix = quad(a - 1, 1), two = quad(a + 1, a + 2).filter(v => !fix.some(u => Math.abs(u - v) < 1e-6)); return { fix, two }; };
    const side = w => Math.min(w - 44, 330);
    return make(host, { id: "r15", label: "放物線y=f(x)とx=f(y)、直線y=x。共有点を示す", h: w => side(w) + 56, state: { a: 4 },
      controls: [{ id: "a", label: "a", min: -2.5, max: 5, step: .05, fmt: v => num(v) }],
      draw(x, w, h, st, c) {
        const S = side(w), B = [(w - S) / 2 + 8, 28, S, S], R = [-5.5, 4.5], P = plot(B, R, R), F = t => t * t + st.a * t + 1, { fix, two } = sol(st.a);
        txt(x, "太線 y = f(x)　細線 x = f(y)　点線 y = x", [w / 2, 13], c.sub, { a: "center", s: 12 }); x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B); seg(x, P(R[0], 0), P(R[1], 0), c.line, 1); seg(x, P(0, R[0]), P(0, R[1]), c.line, 1);
        [-4, -2, 0, 2, 4].forEach(v => { txt(x, num(v, 0), [P(v, 0)[0], B[1] + S + 14], c.sub, { a: "center", s: 12 }); txt(x, num(v, 0), [B[0] - 6, P(0, v)[1]], c.sub, { a: "right", s: 12 }); });
        clip(x, B, () => { seg(x, P(R[0], R[0]), P(R[1], R[1]), c.sub, 1.4, [5, 5]); const p = [], q = []; for (let i = 0; i <= 400; i++) { const t = -st.a / 2 - 4 + i / 50; p.push(P(t, F(t))); q.push(P(F(t), t)); } path(x, q, c.ink, 1.3); path(x, p, c.noki, 2.8);
          if (two.length === 2) seg(x, P(two[0], two[1]), P(two[1], two[0]), c.red, 1.4, [3, 4]); fix.forEach(t => dot(x, P(t, t), 6.5, c.noki, c.paper)); two.forEach(t => dot(x, P(t, F(t)), 6.5, c.red, c.paper)); });
      },
      read(st) { const { fix, two } = sol(st.a); return `f(f(x)) = x をみたす実数 x：${fix.length + two.length} 個　そのうち f(x) = x でないもの（赤）：${two.length} 個`; } });
  };
  FIG_TASKS.r15 = ["a を動かし、赤い点が出る範囲と出ない範囲を分ける", "共有点が 1 つもない a では、問題の命題は真か偽か"];

  PROBLEMS.push(
{ id: "r11", field: "式と論証", title: "余りが等しくなる 2 か所", scope: "文理共通", min: 25, lv: 2, fig: "r11",
  st: R`$k$ を実数の定数とし、$f(x)=x^4-4x^3+kx^2$ とする。整式 $f(x)$ を $(x-a)^2$ で割った余りと、$f(x)$ を $(x-b)^2$ で割った余りが等しくなるような、異なる 2 つの実数 $a,\ b$ が存在するとき、$k$ の値の範囲を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`共通の余りを $r(x)$ とおき、$f(x)-r(x)=(x-a)^2(x-b)^2$ と表して係数を比べる`, ok: 1, why: R`$f(x)-r(x)$ は両方の式で割り切れます。4 次で $x^4$ の係数が 1 なので、形が 1 つに決まります。` },
    { t: R`$f(x)$ を $(x-a)^2$ で割った余りを $a$ の式で求め、$a$ を $b$ に変えた式と比べる`, c: "fix", why: R`間違いではありませんが遠回りです。3 次式と 4 次式の連立方程式になり、$a-b$ で割ったあとの整理も長くなります。` },
    { t: R`余りが等しいから $f(a)=f(b)$ とし、これをみたす $a,b$ を調べる`, c: "trans", why: R`余りは 1 次以下の式で、定数とは限りません。余りを $r(x)$ とすると $f(a)=r(a),\ f(b)=r(b)$ で、この 2 つは等しいとは限りません。` },
    { t: R`$k=4$ のとき $f(x)=x^2(x-2)^2$ となり条件をみたすから、$k=4$ を答えとする`, c: "nec", why: R`$k=4$ が条件をみたすのは正しいです。ただし、これは余りが 0 になる場合だけです。0 でない余りが等しくなる場合もあります。` } ] },
  key: { q: R`$f(x)-(x-a)^2(x-b)^2$ が 1 次以下になる条件は？`, opts: [
    { t: R`$a+b=2,\ ab=\dfrac{k-4}2$`, ok: 1, why: R`$u=a+b,\ v=ab$ とすると $(x^2-ux+v)^2=x^4-2ux^3+(u^2+2v)x^2-\cdots$ です。$-2u=-4,\ u^2+2v=k$ となります。` },
    { t: R`$a+b=4,\ ab=\dfrac{k-16}2$`, c: "alg", why: R`$(x^2-ux+v)^2$ の $x^3$ の係数は $-2u$ です。2 倍を忘れています。` },
    { t: R`$a+b=2,\ ab=k-4$`, c: "alg", why: R`$x^2$ の係数は $u^2+2v$ です。$2v$ の 2 を忘れています。` },
    { t: R`$a+b=-2,\ ab=\dfrac{k-4}2$`, c: "alg", why: R`$(x-a)(x-b)=x^2-(a+b)x+ab$ です。$x$ の係数の符号を確かめましょう。` } ] },
  calc: [
    { q: R`$k=0$ のとき、条件をみたす $a,b\ (a<b)$ について、$b$ の値は？`, ans: "1+sqrt(3)", hint: R`$a+b=2,\ ab=-2$ です。`,
      traps: [["1-sqrt(3)", R`それは小さいほうの $a$ の値です。`, "trans"], ["1+sqrt(5)", R`$ab=-4$ としています。$x^2$ の係数は $(a+b)^2+2ab$ なので、$4+2ab=0$ です。`, "alg"], ["2+2*sqrt(3)", R`$a+b=4,\ ab=-8$ から出る値です。$x^3$ の係数は $-2(a+b)$ です。`, "alg"]], after: R`$a=1-\sqrt3,\ b=1+\sqrt3$ で、余りはどちらも $-8x-4$ になります。` },
    { q: R`求める範囲は $k<m$ の形になる。$m$ の値は？`, ans: "6", hint: R`$a,b$ は $t^2-2t+\frac{k-4}2=0$ の 2 つの解です。異なる実数になる条件を考えます。`,
      traps: [["12", R`$D$ と $\frac D4$ が混ざっています。$(a+b)^2-4ab>0$、つまり $4-2(k-4)>0$ です。`, "alg"], ["5", R`$ab=k-4$ としています。$ab=\frac{k-4}2$ です。`, "alg"], ["4", R`$ab<0$ としていませんか。$a,b$ が同符号でも、異なる実数なら条件をみたします。`, "case"]], after: R`$4-2(k-4)=12-2k>0$ より $k<6$ です。` } ],
  hole: { lines: [
    { t: R`共通の余りを $r(x)$ とすると、$r(x)$ は 1 次以下の整式（0 を含む）で、$f(x)-r(x)$ は $(x-a)^2$ でも $(x-b)^2$ でも割り切れる。`, why: "2 次式で割った余りなので 1 次以下です。割り算の意味を正しく式に直しています。" },
    { t: R`$a\ne b$ で、$f(x)-r(x)$ は $x^4$ の係数が 1 の 4 次式だから、$f(x)-r(x)=(x-a)^2(x-b)^2$ である。`, why: R`$a\ne b$ なので $(x-a)^2$ と $(x-b)^2$ に共通の因数はなく、積でも割り切れます。` },
    { t: R`$x^3,\ x^2$ の係数を比べて $-2(a+b)=-4,\ (a+b)^2+2ab=k$。よって $a+b=2,\ ab=\frac{k-4}2$。`, why: "展開も係数の比較も正しいです。" },
    { t: R`$a,b$ は $t$ の 2 次方程式 $t^2-2t+\frac{k-4}2=0$ の 2 つの解である。`, why: "和と積から 2 次方程式を作る、正しい変形です。" },
    { t: R`2 次方程式はつねに 2 つの解をもつから、どの $k$ に対しても $a,b$ が存在する。`, bad: 1 } ],
    c: "eq", fix: R`2 次方程式の解は、虚数や重解かもしれません。問題は「異なる 2 つの実数」の存在を求めているので、判別式が正という条件が要ります。$\frac D4=1-\frac{k-4}2>0$ より $k<6$ です。$k=6$ では $a=b=1$、$k>6$ では $a,b$ が虚数になります。` },
  model: [
    R`共通の余りを $r(x)$ とおく。$r(x)$ は 1 次以下の整式（0 を含む）で、$f(x)-r(x)$ は $(x-a)^2$ でも $(x-b)^2$ でも割り切れる。$a\ne b$ より $(x-a)^2$ と $(x-b)^2$ は共通の因数をもたないから、$f(x)-r(x)$ は $(x-a)^2(x-b)^2$ で割り切れる。$f(x)-r(x)$ は $x^4$ の係数が 1 の 4 次式だから、$f(x)-r(x)=(x-a)^2(x-b)^2$。`,
    R`逆に、異なる実数 $a,b$ に対して $f(x)-(x-a)^2(x-b)^2$ が 1 次以下の整式になるとき、これを $r(x)$ とおくと $f(x)=(x-a)^2(x-b)^2+r(x)$ である。よって $f(x)$ を $(x-a)^2,\ (x-b)^2$ で割った余りは、どちらも $r(x)$ で等しい。`,
    R`したがって、求める条件は、$f(x)-(x-a)^2(x-b)^2$ の $x^3$ と $x^2$ の係数がともに 0 となるような異なる実数 $a,b$ が存在することである。`,
    R`$u=a+b,\ v=ab$ とおくと $(x-a)^2(x-b)^2=(x^2-ux+v)^2=x^4-2ux^3+(u^2+2v)x^2-2uvx+v^2$。よって条件は $-2u=-4,\ u^2+2v=k$、すなわち $u=2,\ v=\dfrac{k-4}2$ である。`,
    R`このとき $a,b$ は $t$ の 2 次方程式 $t^2-2t+\dfrac{k-4}2=0$ の 2 つの解である。これらが異なる実数である条件は、判別式を $D$ として $\dfrac D4=1-\dfrac{k-4}2>0$、すなわち $k<6$。`,
    R`以上より、求める範囲は $k<6$。` ],
  note: R`$f(x)$ を $(x-a)^2$ で割った余りを $r(x)$ とすると、直線 $y=r(x)$ は曲線 $y=f(x)$ の $x=a$ における接線です。つまりこの問題は、4 次関数のグラフに異なる 2 点で接する直線があるかを聞いています。$k\ge6$ ではグラフ全体が下に凸になり、そのような直線は引けません。` },

{ id: "r13", field: "式と論証", title: "有理数だけで最小値をさがす", scope: "文理共通", min: 25, lv: 2, fig: "r13",
  st: R`$a$ を 100 以下の正の整数とする。$x$ が 0 以上の有理数全体を動くとき、関数 $f(x)=x^3-ax$ が最小値をもつような $a$ をすべて求めよ。ただし、異なる 2 つの実数の間に必ず有理数があることは、証明せずに用いてよい。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`0 以上の実数の範囲で $f(x)$ が最小になる $x$ を求め、それが有理数かどうかで分ける`, ok: 1, why: R`実数での増減がわかれば、有理数だけを動くときに何が変わるかが見えます。問題は、最小の位置に有理数が届くかどうかです。` },
    { t: R`微分して $x=\sqrt{\frac a3}$ で最小になるとわかるから、すべての $a$ を答えとする`, c: "dom", why: R`$x$ が動くのは有理数だけです。$\sqrt{\frac a3}$ が無理数なら、$x$ はその値をとれません。` },
    { t: R`$a$ が平方数なら $\sqrt a$ が有理数になるから、平方数を答えとする`, c: "ground", why: R`最小の位置は $\sqrt a$ ではありません。たとえば $a=4$ のとき最小の位置は $\frac2{\sqrt3}$ で、無理数です。` },
    { t: R`$x=\frac pq$ とおき、$\frac{p^3}{q^3}-\frac{ap}q$ を小さくする整数 $p,q$ を直接調べる`, c: "fix", why: "動く文字が 2 つになり、分母をいくらでも大きくできるので、調べ終わりません。先に実数で最小の位置を決めます。" } ] },
  key: { q: R`$\sqrt{\frac a3}$ が無理数であるとする。0 以上の有理数 $x_0$ をどのようにとっても言えることは？`, opts: [
    { t: R`$f(x_1)<f(x_0)$ となる 0 以上の有理数 $x_1$ がある`, ok: 1, why: R`$x_0$ と $\sqrt{\frac a3}$ の間に有理数 $x_1$ をとれば、$x_1$ のほうが値が小さくなります。` },
    { t: R`$x_0$ を $\sqrt{\frac a3}$ に十分近くとれば、$f(x_0)$ が最小値になる`, c: "lim", why: "どれだけ近くにとっても、その間にまだ有理数があります。いくらでも近づけることと、最小値をとることは別です。" },
    { t: R`$x_0$ のとり方に関係なく、最小値は $f\left(\sqrt{\frac a3}\right)$ である`, c: "eq", why: R`それは実数の範囲での最小値です。有理数 $x$ ではこの値をとれません。実現しない値は最小値とよべません。` },
    { t: R`$x_0<\sqrt{\frac a3}$ ならば、$f(x_0)$ は $f\left(\sqrt{\frac a3}\right)$ より小さい`, c: "alg", why: R`$0\le x\le\sqrt{\frac a3}$ では $f(x)$ は減少します。左側の値のほうが大きくなります。` } ] },
  calc: [
    { q: R`$a=12$ のとき、$f(x)$ の最小値は？`, ans: "-16", hint: R`$f'(x)=3x^2-12$ です。`,
      traps: [["2", R`それは最小になる $x$ の値です。$f(2)$ を計算します。`, "trans"], ["0", R`$x^2=a$ として $x=\sqrt{12}$ を代入しています。$f'(x)=3x^2-a$ の 3 を忘れています。`, "alg"], ["16", R`$x=4$ を代入した値です。$x^2=4$ なので $x=2$ です。`, "alg"]], after: R`$f(2)=8-24=-16$ です。$x=2$ は有理数なので、最小値がとれます。` },
    { q: R`条件をみたす $a$ をすべて答えよ。（コンマで区切る）`, ans: ["3", "12", "27", "48", "75"], hint: R`$\sqrt{\frac a3}=m$ が正の整数になる場合を調べます。`,
      traps: [[["1", "2", "3", "4", "5"], R`それは最小になる $x$ の値です。$a=3m^2$ に戻します。`, "trans"], [["1", "4", "9", "16", "25", "36", "49", "64", "81", "100"], R`$\sqrt a$ が有理数になる $a$ を集めています。最小の位置は $\sqrt{\frac a3}$ です。`, "alg"], [["3", "12", "27", "48"], R`$m=5$ のとき $a=75$ で、100 以下です。`, "case"]], after: R`$a=3m^2$ で、$m=1,2,3,4,5$ です。$m=6$ では $a=108$ となり、100 を超えます。` } ],
  hole: { lines: [
    { t: R`$c=\sqrt{\frac a3}$ とおく。$f'(x)=3(x^2-c^2)$ だから、実数の範囲では、$f(x)$ は $0\le x\le c$ で減少し、$x\ge c$ で増加する。`, why: R`$a=3c^2$ を使っています。増減は正しいです。` },
    { t: R`$c$ が有理数のとき、$f(x)$ は $x=c$ で最小値をとる。`, why: "実数の範囲で最小になる点が有理数なので、有理数の範囲でもそこで最小です。" },
    { t: R`$c$ が無理数のとき、$x$ は $c$ と等しくなれないから、$f(x)$ は最小値をもたない。`, bad: 1 },
    { t: R`$c$ が有理数ならば、$3c$ も有理数で $(3c)^2=3a$ は整数だから、$3c$ は既約分数で表すと分母が 1 になり、整数である。`, why: "2 乗すると整数になる有理数は整数です。既約分数で表すと、分母が 1 になることから言えます。" },
    { t: R`$(3c)^2$ が 3 の倍数だから $3c$ も 3 の倍数で、$c=m$（$m$ は正の整数）、$a=3m^2$ となる。逆に $a=3m^2$ ならば $c=m$ は有理数である。`, why: "3 が素数であることから言えます。逆の確認もできています。" },
    { t: R`$3m^2\le100$ より $m\le5$ だから、$a=3,\,12,\,27,\,48,\,75$。`, why: R`$3\cdot25=75,\ 3\cdot36=108$ です。` } ],
    c: "ground", fix: R`「$x=c$ がとれない」だけでは、ほかの場所で最小になる可能性が残ります。実際、$x$ が 0 以上の整数だけを動くなら、$a=4$ のとき $c=\frac2{\sqrt3}$ は整数ではありませんが、$f(1)=-3$ が最小値です。有理数の場合は、どの有理数 $x_0$ に対しても、$x_0$ と $c$ の間に有理数 $x_1$ があり、$f(x_1)<f(x_0)$ となることを書きます。` },
  model: [
    R`$c=\sqrt{\dfrac a3}$ とおくと $c>0,\ a=3c^2$ で、$f'(x)=3x^2-a=3(x+c)(x-c)$。よって実数の範囲では、$f(x)$ は $0\le x\le c$ で減少し、$x\ge c$ で増加する。`,
    R`**(i) $c$ が有理数のとき** 0 以上のすべての実数 $x$ で $f(x)\ge f(c)$ であり、$x=c$ は 0 以上の有理数だから、$f(x)$ は最小値 $f(c)$ をもつ。`,
    R`**(ii) $c$ が無理数のとき** 0 以上の有理数 $x_0$ を任意にとる。$x_0\ne c$ だから、$x_0$ と $c$ の間に有理数 $x_1$ があり、$x_1>0$ である。$x_0<x_1<c$ のときも $c<x_1<x_0$ のときも、増減から $f(x_1)<f(x_0)$。どの $x_0$ についても $f(x_0)$ は最小値でないから、$f(x)$ は最小値をもたない。`,
    R`よって、求める条件は $c$ が有理数であることである。`,
    R`$c$ が有理数であるとき、$3c$ も正の有理数だから、互いに素な正の整数 $p,q$ を用いて $3c=\dfrac pq$ と表せる。$(3c)^2=3a$ より $p^2=3aq^2$。$q>1$ とすると、$q$ の素因数は $p^2$ を割り切り、したがって $p$ も割り切るので、互いに素であることに反する。よって $q=1$ で、$p^2=3a$ となる。`,
    R`$p^2$ は 3 の倍数だから $p$ も 3 の倍数で、$p=3m$（$m$ は正の整数）とおくと $a=3m^2$。逆に $a=3m^2$ のとき $c=m$ は有理数である。`,
    R`$3m^2\le100$ をみたす正の整数 $m$ は $1,2,3,4,5$ だから、$a=3,\ 12,\ 27,\ 48,\ 75$。` ],
  note: R`「最小値をもたない」ことを示すには、どの値を持ってきても、それより小さい値があることを示します。これは「最大の整数は存在しない」の証明と同じ形です。$c$ が無理数のとき、$f(x)$ は $f(c)$ にいくらでも近づきますが、届きません。` },

{ id: "r14", field: "式と論証", title: "和と積が決まった三角形", scope: "文理共通", min: 30, lv: 3, fig: "r14",
  st: R`周の長さが 14 で、3 辺の長さの積が 72 である三角形の面積の最大値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`3 辺を $a,b,c$ とし、面積をヘロンの公式で $ab+bc+ca$ だけの式にして、そのとりうる最大の値を調べる`, ok: 1, why: R`$a+b+c$ と $abc$ は決まっているので、対称式で動けるのは $ab+bc+ca$ だけです。3 文字の問題が 1 つの量の問題になります。` },
    { t: R`周の長さが一定なら正三角形で面積が最大になるから、1 辺 $\frac{14}3$ の正三角形の面積を答える`, c: "eq", why: R`この正三角形では、3 辺の積が $\left(\frac{14}3\right)^3=101.6\cdots$ となり、72 になりません。条件をみたさない図形です。` },
    { t: R`二等辺三角形のときに最大になるはずだから、二等辺三角形だけを調べて答える`, c: "ground", why: "予想としては良い考えです。ただし、二等辺でない三角形の面積がそれより大きくならない理由を書かないと、答案になりません。" },
    { t: R`$S=\frac12ab\sin C$ とし、角 $C$ を動かして最大を調べる`, c: "fix", why: R`角を動かすと $a,b$ も条件によって変わります。動くものが多く、和と積の条件が使いにくくなります。` } ] },
  key: { q: R`1 辺の長さ $c$ を決めると、残りの 2 辺は $a+b=14-c,\ ab=\frac{72}c$ をみたす。$0<c<7$ のとき、$a,b$ が実数になる条件は？`, opts: [
    { t: R`$c\ge2$`, ok: 1, why: R`$(14-c)^2-\frac{288}c\ge0$ に $c$ をかけると、$(c-2)(c-8)(c-18)\ge0$ です。$0<c<7$ では $c-8,\ c-18$ がともに負なので、$c-2\ge0$ となります。` },
    { t: R`$c>0$ ならつねに実数になる`, c: "eq", why: R`$c=1$ とすると $a+b=13,\ ab=72$ で、判別式は $169-288<0$ です。このような実数 $a,b$ はありません。` },
    { t: R`$c\le2$`, c: "alg", why: R`$0<c<7$ では $c-8$ と $c-18$ がともに負で、その積は正です。残りの $c-2$ が 0 以上になります。` },
    { t: R`$c\ge3$`, c: "ground", why: R`$c=2$ のとき $a+b=12,\ ab=36$ で、$a=b=6$ という実数があります。二等辺の形 $3,3,8$ だけから判断していませんか。` } ] },
  calc: [
    { q: R`面積を $S$、$q=ab+bc+ca$ とすると、$S^2=7(7q-m)$ と書ける。$m$ の値は？`, ans: "415", hint: R`$S^2=7(7-a)(7-b)(7-c)$ を展開し、$a+b+c=14,\ abc=72$ を代入します。`,
      traps: [["271", R`$(7-a)(7-b)(7-c)$ の最後の項は $-abc$ です。$+72$ としています。`, "alg"], ["-415", R`$S^2=7(7q-m)$ と、引き算の形で書いています。$343-686-72=-415$ なので、$m$ は正です。`, "alg"]], after: R`$343-49\cdot14+7q-72=7q-415$ です。$q$ が大きいほど面積も大きくなります。` },
    { q: R`$q=ab+bc+ca$ の最大値は？`, ans: "60", hint: R`$q=\frac{72}c+c(14-c)$ です。$c=2$ のときの値と比べましょう。`,
      traps: [["196/3", R`$q\le\frac{(a+b+c)^2}3$ から出る値です。等号は $a=b=c$ のときで、積が 72 になりません。`, "eq"], ["57", R`$3,3,8$ のときの値です。これは三角形にならず、しかも正の数 $a,b,c$ でとれる $q$ の最小値です。`, "case"]], after: R`$60-q=\dfrac{(c-2)(c-6)^2}c$ で、$c\ge2$ なので 0 以上です。` },
    { q: "三角形の面積の最大値は？", ans: "sqrt(35)", hint: R`$S^2=7(7q-415)$ に $q$ の最大値を代入します。`,
      traps: [["35", R`それは $S^2$ の値です。`, "trans"], ["sqrt(5)", R`$S^2=7(7q-415)$ の、外側の 7 を忘れています。`, "alg"], ["49*sqrt(3)/9", R`1 辺 $\frac{14}3$ の正三角形の面積です。3 辺の積が 72 になりません。`, "eq"]], after: R`3 辺が $6,6,2$ のとき、底辺 2、高さ $\sqrt{35}$ で、面積はたしかに $\sqrt{35}$ です。` } ],
  hole: { lines: [
    { t: R`3 辺を $a,b,c$、面積を $S$、$q=ab+bc+ca$ とすると、ヘロンの公式より $S^2=7(7-a)(7-b)(7-c)=7(7q-415)$。`, why: R`周の半分は 7 です。展開も正しいです。` },
    { t: R`$a+b=14-c,\ ab=\frac{72}c$ だから、$q=ab+c(a+b)=\frac{72}c+c(14-c)$。`, why: "2 つの条件を使って、1 文字の式にできています。" },
    { t: R`よって $60-q=\frac{c^3-14c^2+60c-72}c=\frac{(c-2)(c-6)^2}c$。`, why: R`$(c-2)(c^2-12c+36)$ を展開すると、分子に戻ります。` },
    { t: R`$c>0,\ (c-6)^2\ge0$ だから、$60-q\ge0$ すなわち $q\le60$ である。`, bad: 1 },
    { t: R`$a=b=6,\ c=2$ は条件をみたす三角形で、$q=60$ となる。したがって、面積の最大値は $\sqrt{7(420-415)}=\sqrt{35}$。`, why: "等号が成り立つ三角形を実際に示しています。上の行が示されていれば、正しい結び方です。" } ],
    c: "dom", fix: R`$c-2$ の符号を確かめていません。$c<2$ なら $60-q$ は負になります。$a,b$ が実数であることから $(14-c)^2-\frac{288}c\ge0$、すなわち $(c-2)(c-8)(c-18)\ge0$ で、三角形の辺は $0<c<7$ だから $c\ge2$ です。この一行を加えて、初めて $q\le60$ と言えます。` },
  model: [
    R`3 辺の長さを $a,b,c$、面積を $S$ とし、$q=ab+bc+ca$ とおく。$a+b+c=14,\ abc=72$ である。`,
    R`ヘロンの公式より $S^2=7(7-a)(7-b)(7-c)=7(343-49\cdot14+7q-72)=7(7q-415)$ …① だから、$q$ が最大のとき $S$ も最大になる。`,
    R`三角形の辺だから $c<a+b=14-c$、よって $0<c<7$。また $a+b=14-c,\ ab=\dfrac{72}c$ で、$a,b$ は実数だから $(a+b)^2-4ab=(14-c)^2-\dfrac{288}c\ge0$。両辺に $c>0$ をかけて $c^3-28c^2+196c-288=(c-2)(c-8)(c-18)\ge0$。$c-8<0,\ c-18<0$ だから $c\ge2$。`,
    R`$q=ab+c(a+b)=\dfrac{72}c+c(14-c)$ より、$60-q=\dfrac{c^3-14c^2+60c-72}c=\dfrac{(c-2)(c-6)^2}c$。$c\ge2$ だから $60-q\ge0$、すなわち $q\le60$。`,
    R`$a=b=6,\ c=2$ とすると、$a+b+c=14,\ abc=72$ で、$6<6+2,\ 2<6+6$ だから三角形ができる。このとき $q=36+12+12=60$ となり、等号が成り立つ。`,
    R`したがって $q$ の最大値は 60 で、①より $S$ の最大値は $\sqrt{7(420-415)}=\sqrt{35}$。` ],
  note: R`別解：3 辺はどれも $t^3-14t^2+qt-72=0$ の解で、これは $(t-2)(t-6)^2=(60-q)t$ と書けます。もし $q>60$ なら、右辺が負なので 3 辺はすべて 2 より小さくなり、和が 14 であることに反します。背理法で $q\le60$ が示せました。図のグラフは、この 3 次式を表しています。` },

  );
}
