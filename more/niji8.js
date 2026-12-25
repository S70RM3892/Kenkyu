/* 空間図形・複素数平面（s81, c81） */
{
  const { make, seg, path, poly, dot, txt, cam, orbit, clip, TAU } = FIGS.kit;
  const num = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d || 0).toFixed(d).replace("-", "−");
  /* 図の下の 1 行。| で区切った所だけで折り返す */
  const nb = s => s.split("|").map(t => t.replace(/ /g, "\u00a0").replace(/([ぁ-ん一-龥])(?=[ぁ-ん一-龥])/g, "$1\u2060")).join("\u200b");

  /* 点の名前の置き場所。外向きを基本に、ほかの点、線、円、名前と重ならず、枠からはみ出さない向きを選ぶ
     L: [{ p, t, o（外向き） }], D: 点, S: [端, 端, 重み], C: [中心, 半径], box: [左, 上, 右, 下] */
  const place = (L, D, S, C, box) => {
    const N = 24, wide = t => 8.5 * [...t.replace("^", "")].reduce((n, k) => n + (k === "＝" ? 2 : 1), 0) + 2, at = (l, i) => { const a = Math.atan2(l.o[1], l.o[0]) + i * TAU / N, u = Math.cos(a), v = Math.sin(a), hw = wide(l.t) / 2, t = Math.min((hw + 8) / Math.max(Math.abs(u), 1e-6), 17 / Math.max(Math.abs(v), 1e-6)); return { x: l.p[0] + u * t, y: l.p[1] + v * t, hw, hh: 9 }; };
    const cost = (l, i) => { const q = at(l, i), inn = (p, m) => Math.abs(p[0] - q.x) < q.hw + m && Math.abs(p[1] - q.y) < q.hh + m; let k = 8 * (1 - Math.cos(i * TAU / N));
      if (q.x - q.hw < box[0] + 2 || q.x + q.hw > box[2] - 2 || q.y - q.hh < box[1] + 2 || q.y + q.hh > box[3] - 2) k += 2000;
      for (const m of L) if (m !== l && m.q && Math.abs(m.q.x - q.x) < m.q.hw + q.hw + 2 && Math.abs(m.q.y - q.y) < m.q.hh + q.hh) k += 1000;
      for (const p of D) if (inn(p, 5)) k += 300;
      for (const [a, b, g] of S) for (let n = 0; n <= 40; n++) if (inn([a[0] + (b[0] - a[0]) * n / 40, a[1] + (b[1] - a[1]) * n / 40], 0)) { k += g; break; }
      for (const [c, r] of C) { const e = [-1, 1].flatMap(a => [-1, 1].map(b => Math.hypot(q.x + a * q.hw - c[0], q.y + b * q.hh - c[1]) < r)); if (e.some(v => v !== e[0])) k += 12; }
      return k; };
    for (let n = 0; n < 3; n++) for (const l of L) { let b = 0, m = Infinity; for (let i = 0; i < N; i++) { const k = cost(l, i); if (k < m - 1e-9) { m = k; b = i; } } l.q = at(l, b); }
    return L;
  };

  /* s81: E を原点、BC を縦にとる。x=AE, y=BE=CD, z=BC で x^2+y^2+z^2=1 */
  FIGS.s81 = host => {
    const get = st => { const z = st.z, ab = Math.sqrt(1 - z * z), y = ab * st.k, x = Math.sqrt(ab * ab - y * y); return { x, y, z, V: x * y * z / 6 }; };
    const note = st => { st.best = Math.max(st.best, get(st).V); }, init = { z: .3, k: .4, e: 0, best: 0, yaw: .75, pitch: .38 }; note(init);
    return make(host, { id: "s81", label: "角 ABC、BCD、CDA が直角で、AC の長さが 1 の四面体 ABCD。指で回せる", h: 330, state: init, drag: orbit,
      controls: [{ id: "z", label: "BC の長さ", min: .1, max: .9, step: .01, fmt: v => num(v), on: note }, { id: "k", label: "CD ÷ AB の値", min: .1, max: .99, step: .01, fmt: v => num(v), on: note },
        { type: "button", label: "BC の方向から見る", act: st => { st.yaw = 0; st.pitch = Math.PI / 2; } }, { type: "button", label: "ななめから見る", act: st => { st.yaw = .75; st.pitch = .38; } },
        { type: "choice", id: "e", label: "垂線の足 E", options: [[0, "E をかくす"], [1, "E を見せる"]] }],
      draw(x, w, h, st, c) {
        const g = get(st), s = Math.min(w - 70, 300), P0 = cam(st.yaw, st.pitch, 0, 0, s), m = P0([g.x / 2, g.y / 2, g.z / 2]), P = cam(st.yaw, st.pitch, w / 2 - m[0], h / 2 - m[1], s);
        const V = { E: [0, 0, 0], A: [g.x, 0, 0], B: [0, g.y, 0], C: [0, g.y, g.z], D: [0, 0, g.z] }, q = Object.fromEntries(Object.entries(V).map(([k, v]) => [k, P(v)]));
        const sq = (o, a, b, col) => { const u = (p, r) => { const d = V[r].map((v, i) => v - V[p][i]), l = Math.hypot(...d); return d.map(v => v / l * Math.min(.055, l / 2)); }, i = u(o, a), j = u(o, b), at = (m, n) => P(V[o].map((v, t) => v + m * i[t] + n * j[t])); path(x, [at(1, 0), at(1, 1), at(0, 1)], col, 1.3); };
        poly(x, [q.A, q.B, q.C], c.fill); poly(x, [q.A, q.C, q.D], c.wash);
        if (st.e) { poly(x, [q.A, q.B, q.E], c.redfill); seg(x, q.A, q.E, c.red, 1.8, [5, 4]); seg(x, q.B, q.E, c.red, 1.8, [5, 4]); seg(x, q.D, q.E, c.red, 1.8, [5, 4]); }
        for (const [a, b] of ["AB", "CD", "DA", "BD"]) seg(x, q[a], q[b], c.ink, 1.8); seg(x, q.A, q.C, c.sub, 1.5, [2, 4]); seg(x, q.B, q.C, c.noki, 4);
        sq("B", "A", "C", c.ink); sq("C", "B", "D", c.ink); sq("D", "C", "A", c.ink);
        const M = [w / 2, h / 2], G = [], S = ["AB", "CD", "DA", "BD", "AC", "BC", ...(st.e ? ["AE", "BE", "DE"] : [])].map(k => [q[k[0]], q[k[1]], 30]);
        for (const k of st.e ? "ABCDE" : "ABCD") { dot(x, q[k], 4, k === "E" ? c.red : c.ink, c.paper); const m = G.find(m => Math.hypot(m.p[0] - q[k][0], m.p[1] - q[k][1]) < 4); m ? m.t += ", " + k : G.push({ p: q[k], t: k, o: [q[k][0] - M[0], q[k][1] - M[1]] }); }
        for (const l of place(G, G.map(m => m.p), S, [], [0, 0, w, h])) txt(x, l.t, [l.q.x, l.q.y], l.t.includes("E") ? c.red : c.ink, { a: "center", b: 1, s: 15, halo: c.paper });
      },
      read(st) { const g = get(st); return nb(`AC = 1、|AB = ${num(Math.hypot(g.x, g.y))}、|BC = ${num(g.z)}、|CD = ${num(g.y)}|　体積 ${num(g.V, 4)}|（これまでの最大 ${num(st.best, 4)}）`); } });
  };
  FIG_TASKS.s81 = ["「BC の方向から見る」を押し、2 つのスライダーを動かす。見えている三角形で、いつも変わらないことは何か", "体積の最大の記録を大きくする。そのとき、AB、BC、CD の長さは等しいか"];

  /* c81: 0, 1, 1+z, 1+z+z^2 と、はじめの 3 点を通る円、あとの 3 点を通る円 */
  FIGS.c81 = host => {
    const L = -2.1, R = 4.1, B = -1.75, T = 2.95, geo = w => { const u = Math.min(w, 560) / (R - L), ox = w / 2 - (L + R) / 2 * u; return { u, H: Math.round((T - B) * u), P: p => [ox + p[0] * u, (T - p[1]) * u] }; };
    const get = st => { const t = st.th * Math.PI / 180, z = [st.r * Math.cos(t), st.r * Math.sin(t)], mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], F = p => { const q = mul(z, p); return [q[0] + 1, q[1]]; };
      const p = [[0, 0]]; for (let i = 0; i < 3; i++) p.push(F(p[i])); const real = st.th % 180 === 0, q = p[2], c = real ? null : [.5, (q[0] * q[0] + q[1] * q[1] - q[0]) / (2 * q[1])], r = real ? 0 : Math.hypot(...c); return { p, real, c, r, c2: real ? null : F(c), r2: st.r * r, same: !real && st.r === 1, back: Math.hypot(...p[3]) < 1e-9 }; };
    return make(host, { id: "c81", label: "点 0、1、1+z、1+z+z² を結ぶ折れ線と、はじめの 3 点を通る円、あとの 3 点を通る円", h: w => geo(w).H + 44, state: { r: 1.15, th: 70 },
      controls: [{ id: "r", label: "z の絶対値", min: .6, max: 1.3, step: .05, fmt: v => num(v) }, { id: "th", label: "z の偏角", min: 5, max: 180, step: 5, fmt: v => v + "°" }, { type: "button", label: "z の絶対値を 1 にする", act: st => { st.r = 1; } }],
      draw(x, w, h, st, c) {
        const { P, u, H } = geo(w), g = get(st), ring = (p, r, col, wd, dash) => { x.setLineDash(dash || []); x.beginPath(); x.arc(p[0], p[1], r, 0, TAU); x.strokeStyle = col; x.lineWidth = wd; x.stroke(); x.setLineDash([]); };
        const x0 = P([L, 0])[0]; clip(x, [x0, 0, (R - L) * u, H], () => {
          seg(x, P([L, 0]), P([R, 0]), c.line, 1); seg(x, P([0, B]), P([0, T]), c.line, 1);
          if (!g.real) { ring(P(g.c), g.r * u, c.noki, 3); ring(P(g.c2), g.r2 * u, c.red, 1.8, [6, 5]); dot(x, P(g.c), 4, c.noki); dot(x, P(g.c2), 2.5, c.red); }
          path(x, g.p.map(P), c.ink, 2.2);
          const cen = P([g.p.reduce((s, p) => s + p[0], 0) / 4, g.p.reduce((s, p) => s + p[1], 0) / 4]), Q = g.p.map(P), name = ["0", "1", "1+z", "1+z+z^2"], G = [];
          Q.forEach((p, i) => dot(x, p, 5, i === 3 ? c.red : c.ink, c.paper));
          Q.forEach((p, i) => { const m = G.find(m => Math.hypot(m.p[0] - p[0], m.p[1] - p[1]) < 1); m ? (m.t += "＝" + name[i], m.red = i === 3) : G.push({ p, t: name[i], red: i === 3, o: [p[0] - cen[0], p[1] - cen[1]] }); });
          const S = [...Q.slice(1).map((p, i) => [Q[i], p, 30]), [P([L, 0]), P([R, 0]), 3], [P([0, B]), P([0, T]), 3]], C = g.real ? [] : [[P(g.c), g.r * u], [P(g.c2), g.r2 * u]];
          for (const l of place(G, Q, S, C, [x0, 0, x0 + (R - L) * u, H])) txt(x, l.t, [l.q.x, l.q.y], l.red ? c.red : c.ink, { a: "center", b: 1, s: 14, halo: c.paper });
        });
        const a = Math.max(4, w / 2 - 150); seg(x, [a, H + 13], [a + 26, H + 13], c.noki, 3); txt(x, "0, 1, 1+z を通る円", [a + 34, H + 13], c.ink); seg(x, [a, H + 33], [a + 26, H + 33], c.red, 1.8, [6, 5]); txt(x, "1, 1+z, 1+z+z^2 を通る円", [a + 34, H + 33], c.ink);
      },
      read(st) { const g = get(st); return nb(g.real ? (st.r === 1 ? "点 1+z は点 0 に、|点 1+z+z^2 は点 1 に|重なっている" : "4 点が実軸の上に並び、|円は決まらない") : `青い円の半径 ${num(g.r, 3)}、|赤い円の半径 ${num(g.r2, 3)}|　${g.same ? "2 つの円は重なる" : "2 つの円は別の円"}${g.back ? "|　点 1+z+z^2 が|点 0 に重なっている" : ""}`); } });
  };
  FIG_TASKS.c81 = ["z の絶対値と偏角を動かし、2 つの円が重なるのはどんなときかを調べる。青い円の上の点は、z をかけて 1 を足すと、どこへうつるか", "z の絶対値を 1 にして、偏角を 5° から 180° まで動かす。円の半径はどう変わるか。4 点のうち 2 点が重なるのは、偏角がいくつのときか"];

  PROBLEMS.push(
{ id: "s81", field: "空間図形", title: "3 つの角が直角の四面体", scope: "文理共通", min: 20, lv: 2, fig: "s81",
  st: R`四面体 ABCD は、$\angle ABC=\angle BCD=\angle CDA=90^\circ,\ AC=1$ をみたす。この四面体の体積の最大値を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`BC が AB とも CD とも垂直なことに注目し、BC に垂直な平面の上へ図をうつして考える`, ok: 1, why: R`BC は、3 つの直角のうち 2 つに出てきます。BC の方向から眺めると、C は B に重なり、残る直角 $\angle CDA$ も、平面の上の直角になって見えます。` },
    { t: R`長さのわかる AC を $x$ 軸にのせて A, C の座標を決め、B と D の座標を文字でおく`, c: "fix", why: R`間違いではありませんが、遠回りです。B に 2 文字、D に 3 文字が要り、3 つの直角の条件で減らすことになります。AC は、直角の条件のどれにも辺として出てきません。` },
    { t: R`B と D は AC を直径とする球面の上にあるので、AC からそれぞれ最も遠い位置に置く`, c: "nec", why: R`球面の上にあることは、$\angle ABC$ と $\angle CDA$ だけから出ます。$\angle BCD=90^\circ$ が残っているので、B と D を別々に動かすことはできません。` },
    { t: R`条件の形が整っているので、$AB=BC=CD$ のときに最大になると見当をつけ、その体積を答えとする`, c: "ground", why: R`$AC^2=AB^2+BC^2=CD^2+DA^2$ なので、$AB=BC=CD$ なら $DA$ も等しくなります。このとき 4 点は正方形の頂点になり、1 つの平面の上に並ぶので、四面体ができません。` } ] },
  key: { q: R`B を通り BC に垂直な平面を $\pi$ とし、D から $\pi$ に下ろした垂線の足を E とする。$\pi$ の上の三角形 ABE について、いつも成り立つのは？`, opts: [
    { t: R`$\angle AEB=90^\circ$`, ok: 1, why: R`四角形 BCDE は長方形なので、$\overrightarrow{DC}=\overrightarrow{EB}$ です。DC は DA とも DE とも垂直なので、平面 ADE に垂直で、EA とも垂直です。` },
    { t: R`$\angle ABE=90^\circ$`, c: "trans", why: R`それは AB と CD が垂直という条件です。CD と垂直なのは、AB でなく BC と DA です。` },
    { t: R`$\angle BAE=90^\circ$`, c: "trans", why: R`それは AB と AE が垂直という条件です。うつした三角形のどの角が $\angle CDA$ にあたるかは、D が E に、C が B にうつることから決まります。` },
    { t: "直角になる角は、いつも同じとは限らない", c: "case", why: R`$\angle ABC$ と $\angle BCD$ だけなら、そのとおりです。残る条件 $\angle CDA=90^\circ$ を、まだ使っていません。` } ] },
  calc: [
    { q: R`$\angle ABC=\angle BCD=\angle CDA=90^\circ$ をみたす別の四面体 ABCD（$AC=1$ とはかぎらない）で、$AB=3,\ BC=2,\ CD=1$ のとき、体積は？`, ans: "2sqrt(2)/3", hint: R`$BE=CD=1$ です。直角三角形 ABE の残りの辺を求めます。DE は平面 ABC に平行です。`,
      traps: [["1", R`$\dfrac16\cdot3\cdot2\cdot1$ を計算しています。CD は BC に垂直ですが、AB には垂直でないので、平面 ABC からの高さになりません。`, "trans"], ["2sqrt(3)/3", R`AE の代わりに $DA=2\sqrt3$ を使っています。底面は三角形 ABE です。`, "trans"], ["2sqrt(2)", R`底面積 $\sqrt2$ に高さ 2 をかけています。四面体なので、さらに $\dfrac13$ をかけます。`, "alg"]], after: R`$AE=\sqrt{3^2-1^2}=2\sqrt2$ なので、三角形 ABE の面積は $\sqrt2$ です。体積は四面体 ABCE と等しく、$\dfrac13\cdot\sqrt2\cdot2=\dfrac{2\sqrt2}3$ です。` },
    { q: R`もとの四面体（$AC=1$）で、$BC=\dfrac12$ のとき、体積の最大値は？`, ans: "1/32", hint: R`$AB^2=1-\dfrac14$ です。斜辺が決まった直角三角形の面積が最大になるときを考えます。`,
      traps: [["1/24", R`$AE^2+BE^2=1$ としています。この和は $AB^2$ で、$1-BC^2=\dfrac34$ です。`, "trans"], ["1/16", R`$xy\le x^2+y^2$ から出る値ですが、等号が成り立ちません。$xy\le\dfrac{x^2+y^2}2$ を使います。`, "eq"]], after: R`$AE=x,\ BE=y$ とすると $x^2+y^2=\dfrac34$ で、$xy\le\dfrac38$ です。体積は $\dfrac16\cdot\dfrac12\,xy\le\dfrac1{32}$ です。` },
    { q: "求める最大値は？", ans: "sqrt(3)/54", hint: R`$BC=z$ とすると、体積の最大値は $\dfrac{z(1-z^2)}{12}$ です。次に $z$ を動かします。`,
      traps: [["sqrt(2)/48", R`$z^2=1-z^2$ のときの値です。和が一定の $z^2$ と $1-z^2$ をかけた形ではないので、ここで最大になるとは言えません。`, "eq"], ["sqrt(3)/18", R`三角形 ABE の面積と BC の積です。四面体なので、さらに $\dfrac13$ をかけます。`, "alg"]], after: R`$z-z^3$ は $z=\dfrac1{\sqrt3}$ で最大値 $\dfrac2{3\sqrt3}$ をとるので、体積の最大値は $\dfrac1{12}\cdot\dfrac{2\sqrt3}9=\dfrac{\sqrt3}{54}$ です。` } ],
  hole: { lines: [
    { t: R`B を通り BC に垂直な平面を $\pi$ とする。$\angle ABC=90^\circ$ だから、A は $\pi$ の上にある。D から $\pi$ に下ろした垂線の足を E とすると、DE は BC に平行で、$\angle BCD=90^\circ$ だから、四角形 BCDE は長方形である。`, why: R`BC も DE も $\pi$ に垂直なので、平行です。だから 4 点 B, C, D, E は 1 つの平面の上にあり、B, C, E の角が直角です。` },
    { t: R`E が A に一致すると 4 点が 1 つの平面の上に並ぶから、$E\ne A$ である。CD は、DA とも DE とも垂直だから、平面 ADE に垂直で、AE と垂直である。BE は CD に平行だから、$\angle AEB=90^\circ$ である。`, why: "平面の上の平行でない 2 直線に垂直な直線は、その平面の上のどの直線とも垂直です。" },
    { t: R`$AE=x,\ BE=y,\ BC=z$ とおくと、$x^2+y^2+z^2=AB^2+BC^2=AC^2=1$ である。DE は平面 ABC に平行だから、体積は四面体 ABCE と等しく、$V=\dfrac13\cdot\dfrac{xy}2\cdot z=\dfrac{xyz}6$ である。`, why: "D を E に動かしても、平面 ABC からの距離は変わりません。" },
    { t: R`$xy\le\dfrac{x^2+y^2}2=\dfrac{1-z^2}2$ だから、$V\le\dfrac{z(1-z^2)}{12}$ である。等号は $x=y$ のとき成り立つ。`, why: R`$(x-y)^2\ge0$ から出ます。$z$ を止めて、$x$ と $y$ を動かしています。` },
    { t: R`$z^2$ と $1-z^2$ はどちらも正で、和は 1 で一定である。だから、$z(1-z^2)$ は $z^2=1-z^2$、すなわち $z=\dfrac1{\sqrt2}$ のとき最大となる。`, bad: 1 },
    { t: R`このとき $x=y=\dfrac12$ で、$V$ の最大値は $\dfrac1{12}\cdot\dfrac1{\sqrt2}\cdot\dfrac12=\dfrac{\sqrt2}{48}$ である。`, why: "上の行までを認めれば、この値になります。" } ],
    c: "eq", fix: R`和が一定の 2 数の積が最大になるのは、2 数が等しいときです。しかし、ここにあるのは $z^2(1-z^2)$ でなく $z(1-z^2)$ です。$g(z)=z-z^3$ を微分すると $g'(z)=1-3z^2$ なので、最大は $z=\dfrac1{\sqrt3}$ のときです。このとき $V=\dfrac{\sqrt3}{54}=0.0320\cdots$ で、$\dfrac{\sqrt2}{48}=0.0294\cdots$ より大きくなります。` },
  model: [
    R`**図を平面にうつす** B を通り BC に垂直な平面を $\pi$ とする。$\angle ABC=90^\circ$ だから、A は $\pi$ の上にある。D から $\pi$ に下ろした垂線の足を E とする。`,
    R`$\angle BCD=90^\circ$ だから、D は、C を通り BC に垂直な平面の上にある。この平面は $\pi$ に平行だから、$\overrightarrow{ED}=\overrightarrow{BC}$ である。よって $\overrightarrow{EB}=\overrightarrow{DC}$ で、四角形 BCDE は長方形である。とくに $E\ne B$ である。また、$E=A$ なら 4 点 A, B, C, D が 1 つの平面の上に並び、四面体にならないから、$E\ne A$ である。`,
    R`$\angle CDA=90^\circ$ より $\overrightarrow{DC}\cdot\overrightarrow{DA}=0$ である。$\overrightarrow{DA}=\overrightarrow{DE}+\overrightarrow{EA}$ で、$\overrightarrow{DC}\cdot\overrightarrow{DE}=0$ だから、$\overrightarrow{DC}\cdot\overrightarrow{EA}=0$、すなわち $\overrightarrow{EB}\cdot\overrightarrow{EA}=0$ である。よって $\angle AEB=90^\circ$ である。`,
    R`**体積を表す** $AE=x,\ BE=y,\ BC=z$ とおく。$x,\ y,\ z$ は正で、$x^2+y^2=AB^2,\ AB^2+BC^2=AC^2=1$ だから、$x^2+y^2+z^2=1$ …① である。`,
    R`DE は BC に平行だから、直線 DE は平面 ABC に平行で、D と E は平面 ABC から等しい距離にある。よって、四面体 ABCD の体積 $V$ は、四面体 ABCE の体積に等しい。三角形 ABE を底面とすると高さは BC だから、$V=\dfrac13\cdot\dfrac12xy\cdot z=\dfrac{xyz}6$ である。`,
    R`**最大値** $(x-y)^2\ge0$ と①より $xy\le\dfrac{x^2+y^2}2=\dfrac{1-z^2}2$ だから、$V\le\dfrac{z-z^3}{12}$ …② である。`,
    R`$g(z)=z-z^3\ (0<z<1)$ とおくと、$g'(z)=1-3z^2$ である。$g(z)$ は $0<z\le\dfrac1{\sqrt3}$ で増加し、$\dfrac1{\sqrt3}\le z<1$ で減少するから、$g(z)\le g\left(\dfrac1{\sqrt3}\right)=\dfrac{2\sqrt3}9$ である。よって $V\le\dfrac{\sqrt3}{54}$ である。`,
    R`**等号が成り立つこと** $k=\dfrac1{\sqrt3}$ とし、座標空間に A$(k,\ 0,\ 0)$、B$(0,\ k,\ 0)$、C$(0,\ k,\ k)$、D$(0,\ 0,\ k)$ をとる。$\overrightarrow{BA}=(k,\,-k,\,0),\ \overrightarrow{BC}=(0,\,0,\,k),$ $\overrightarrow{CD}=(0,\,-k,\,0),\ \overrightarrow{DA}=(k,\,0,\,-k)$ だから、$\overrightarrow{BA}\cdot\overrightarrow{BC}=\overrightarrow{BC}\cdot\overrightarrow{CD}=\overrightarrow{CD}\cdot\overrightarrow{DA}=0$ で、3 つの角は $90^\circ$ である。また、$AC=\sqrt3\,k=1$ である。E は原点で、$x=y=z=k$ だから、$V=\dfrac{k^3}6=\dfrac{\sqrt3}{54}$ となる。`,
    R`以上より、求める最大値は $\dfrac{\sqrt3}{54}$ である。` ],
  note: R`手間を決めるのは、どこを基準にとるかです。長さのわかる AC を軸にすると、B に 2 文字、D に 3 文字が要り、条件が 3 本並びます。直角の条件に 2 回ずつ出てくるのは BC と CD で、この 2 辺は C で直角に交わります。そこで、C を原点とし、$b,\ d$ を正の数として B$(b,\ 0,\ 0)$、D$(0,\ d,\ 0)$、A$(p,\ q,\ r)$ とおくと、$\angle ABC=90^\circ$ から $p=b$、$\angle CDA=90^\circ$ から $q=d$ がすぐに出ます。$AC=1$ は $b^2+d^2+r^2=1$ となり、三角形 BCD を底面とみて $V=\dfrac{bd|r|}6$ です。座標で書くなら、これが模範答案より短い解き方です。最後の最大値は、3 つの正の数の相加平均と相乗平均の大小関係を使い、$b^2d^2r^2\le\left(\dfrac{b^2+d^2+r^2}3\right)^3=\dfrac1{27}$ から求めてもかまいません。その場合も、等号が成り立つ $b=d=|r|=\dfrac1{\sqrt3}$ のときに、条件をみたす四面体があることを書きます。先に「条件に何度も出てくる辺」を探し、それから道具を選びます。なお、A, B, C, D は、3 辺が $b,\ d,\ |r|$ の直方体の頂点で、AC はその対角線です。` },

{ id: "c81", field: "複素数平面", title: "4 点がのる円の大きさ", scope: "理系", min: 30, lv: 3, fig: "c81",
  st: R`$z$ を複素数とする。複素数平面上の 4 点 $0,\ 1,\ 1+z,\ 1+z+z^2$ がすべて異なり、1 つの円周上にあるとき、その円の半径のとりうる値の範囲を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`点 $p$ を点 $zp+1$ にうつす移動を考え、4 点が順に次の点へうつることを使う`, ok: 1, why: R`$0\to1\to1+z\to1+z+z^2$ と、同じ移動で 1 つずつ進みます。$z$ をかけて 1 を足す移動は、円を円にうつします。4 点がのる円がどこへうつるかを見ると、計算がほとんど要りません。` },
    { t: R`円の中心を $c$ とおき、$|c|=|c-1|=|c-1-z|=|c-1-z-z^2|$ を、$z=x+yi$ とおいて計算する`, c: "fix", why: R`間違いではありませんが、遠回りです。$c$ の実部は $\frac12$ とわかりますが、残りの 2 つの等式から $c$ の虚部を消すと、$x,\ y$ の 4 次の式が残り、それを因数分解することになります。` },
    { t: R`$z$ が実数でなければ 4 点は 1 つの直線の上に並ばないので、$z$ が虚数であることを条件とする`, c: "nec", why: R`虚数であることは必要ですが、足りません。$0,\ 1,\ 1+z$ の 3 点で円が決まるので、4 点目がその円にのるという条件が残ります。` },
    { t: R`$|z|=1$ なら 4 点が 1 つの円にのることを確かめ、$|z|=1$ の場合だけを調べる`, c: "ground", why: R`$|z|=1$ のときにのることは言えますが、$|z|\ne1$ のときにのらないことは、まだ示していません。渦巻きの形に並ぶ 4 点でも、のらない理由が要ります。` } ] },
  key: { q: R`4 点を通る円を $K$、その中心を $c$、半径を $r$ とし、$f(p)=zp+1$ とおく。$K$ を $f$ でうつした図形について、正しいのは？`, opts: [
    { t: R`$K$ と一致する。だから $zc+1=c,\ |z|r=r$ である`, ok: 1, why: R`うつした図形は、$1,\ 1+z,\ 1+z+z^2$ を通る円です。この 3 点は $K$ の上にもあり、異なる 3 点を通る円は 1 つだけです。` },
    { t: R`中心が $c+1$、半径が $r$ の円である`, c: "alg", why: R`1 を足す平行移動だけを見ています。その前に $z$ をかけているので、中心は $zc+1$、半径は $|z|r$ です。` },
    { t: R`$K$ と中心が同じで、半径が $|z|$ 倍の円である。$|z|$ の値は、これだけでは決まらない`, c: "trans", why: R`半径が $|z|$ 倍になるのは正しいです。しかし、うつした円も $1$ を通るので、中心が同じなら半径も同じです。` },
    { t: R`$K$ と 2 点 $1,\ 1+z$ だけで交わる円である`, c: "nec", why: R`点 $1+z$ のうつり先の $1+z+z^2$ も、$K$ の上にあります。共有点は、少なくとも 3 つあります。` } ] },
  calc: [
    { q: R`$z=\dfrac{3+4i}5$ のとき、4 点は 1 つの円周上にある。その円の半径は？`, ans: "sqrt(5)/2", hint: R`中心 $c$ は、$c=zc+1$ をみたします。円は点 0 を通るので、半径は $|c|$ です。`,
      traps: [["2sqrt(5)/5", R`$|1-z|$ の値です。$c=\dfrac1{1-z}$ なので、半径はその逆数です。`, "alg"], ["sqrt(5)/4", R`$c=\dfrac1{1+z}$ としています。$c-zc=1$ なので、分母は $1-z$ です。`, "alg"]], after: R`$1-z=\dfrac{2-4i}5$ で、$|1-z|=\dfrac{2\sqrt5}5$ です。半径は $\dfrac1{|1-z|}=\dfrac{\sqrt5}2$ です。` },
    { q: R`円の半径が $\sqrt3$ のとき、$z$ の実部は？`, ans: "5/6", hint: R`$|1-z|^2=\dfrac13$ を、$|z|=1$ を使って展開します。`,
      traps: [["1/3", R`$|1-z|^2=1-2x+|z|^2$ です（$x$ は $z$ の実部）。最後の $|z|^2=1$ が抜けています。`, "alg"], ["-1/2", R`$|1-z|=\sqrt3$ としています。半径は $|1-z|$ の逆数です。`, "trans"]], after: R`$2-2x=\dfrac13$ から $x=\dfrac56$ です。` },
    { q: R`$\dfrac12$ より大きい数のうち、円の半径になれないものが 1 つある。その値は？`, ans: "sqrt(3)/3", hint: R`$|z|=1$ のとき、4 点のうち 2 点が一致してしまうのは、$z$ がどんな値のときですか。`,
      traps: [["sqrt(2)/2", R`$z=\pm i$ のときの半径です。4 点は正方形の 4 頂点で、すべて異なります。もとに戻るのは、もう 1 つ先の点です。`, "init"], ["1", R`$z=\dfrac{1\pm\sqrt3i}2$ のときの半径です。4 点は、正六角形の頂点のうちの 4 つで、すべて異なります。`, "init"]], after: R`$1+z+z^2=0$ のとき、点 $1+z+z^2$ が点 0 に重なります。このとき $z=\dfrac{-1\pm\sqrt3i}2,\ |1-z|=\sqrt3$ で、半径は $\dfrac1{\sqrt3}$ です。` } ],
  hole: { lines: [
    { t: R`$f(p)=zp+1$ とおくと、$f(0)=1,\ f(1)=1+z,$ $f(1+z)=1+z+z^2$ である。$1\ne1+z$ より $z\ne0$ だから、$f$ は、原点を中心とする回転と $|z|$ 倍の拡大・縮小をしてから、1 だけ平行移動する移動である。`, why: R`$z$ をかけることは、偏角だけ回して $|z|$ 倍することです。$z=0$ のときは 1 点につぶれるので、先に除いています。` },
    { t: R`隣り合う点の距離は、順に $1,\ |z|,\ |z|^2$ である。また、1 つおきの点の距離は、順に $|1+z|,\ |z||1+z|$ である。よって、4 点がすべて異なるための条件は、$z\ne0$ かつ $z\ne-1$ である。`, bad: 1 },
    { t: R`4 点を通る円を $K$ とし、中心を $c$、半径を $r$ とする。$K$ を $f$ でうつすと、$1,\ 1+z,\ 1+z+z^2$ を通る円になる。この 3 点は異なり、どれも $K$ の上にあるから、うつした円は $K$ と一致する。`, why: "異なる 3 点を通る円は 1 つだけです。" },
    { t: R`よって $|z|r=r,\ zc+1=c$ である。これより $|z|=1,\ z\ne1$ で、$c=\dfrac1{1-z}$ である。円は点 0 を通るから、$r=|c|=\dfrac1{|1-z|}$ である。`, why: R`$z=1$ なら $c+1=c$ となって矛盾するので、$z\ne1$ も出ます。` },
    { t: R`逆に、$|z|=1,\ z\ne1$ なら、$f$ は点 $\dfrac1{1-z}$ を中心とする回転だから、4 点はこの点から等しい距離にある。2 行目と合わせて、$z$ は、絶対値が 1 の複素数のうち $1,\ -1$ を除くすべての値をとる。`, why: "2 行目の条件を認めれば、正しい結論です。回転であることの説明にも、誤りはありません。" },
    { t: R`このとき、$|1-z|$ は $0<|1-z|<2$ の値をすべてとるから、求める範囲は $r>\dfrac12$ である。`, why: R`$|1-z|$ は、単位円の上の点 $z$ と点 1 の距離です。上の行までを認めれば、この答えになります。` } ],
    c: "case", fix: R`4 点から 2 点を選ぶ組は 6 つあります。2 行目で調べたのは 5 つで、最初の点 $0$ と最後の点 $1+z+z^2$ の組が抜けています。$1+z+z^2=0$、すなわち $z=\dfrac{-1\pm\sqrt3i}2$ のとき、この 2 点は一致します。このとき $|1-z|=\sqrt3$ なので、$r=\dfrac1{\sqrt3}$ を除きます。` },
  model: [
    R`$f(p)=zp+1$ とおくと、$f(0)=1,\ f(1)=1+z,$ $f(1+z)=1+z+z^2$ である。`,
    R`**必要条件** 4 点がすべて異なり、中心 $c$、半径 $r$ の円 $K$ の上にあるとする。$1\ne1+z$ より $z\ne0$ である。$f(p)-f(c)=z(p-c)$ より $|f(p)-f(c)|=|z||p-c|$ だから、$f$ は、$K$ の上の点を、中心 $f(c)$、半径 $|z|r$ の円の上の点にうつす。この円を $K'$ とする。`,
    R`3 点 $0,\ 1,\ 1+z$ は $K$ の上にあるから、これらをうつした 3 点 $1,\ 1+z,\ 1+z+z^2$ は $K'$ の上にある。一方、この 3 点は $K$ の上の異なる 3 点でもある。異なる 3 点を通る円は 1 つしかないから、$K'$ は $K$ と一致する。`,
    R`よって、半径と中心を比べて $|z|r=r,\ zc+1=c$ である。$r>0$ より $|z|=1$ …① である。また、$z=1$ とすると $c+1=c$ となり不合理だから、$z\ne1$ である。したがって $c=\dfrac1{1-z}$ で、$K$ は点 0 を通るから、$r=|c|=\dfrac1{|1-z|}$ …② である。`,
    R`**十分条件** 逆に、$|z|=1,\ z\ne1$ とし、$c=\dfrac1{1-z}$ とおく。$c=zc+1$ だから、すべての $p$ について $f(p)-c=z(p-c)$ で、$|f(p)-c|=|p-c|$ である。よって $0,\ 1,\ 1+z,\ 1+z+z^2$ は、どれも $c$ から距離 $|c|$ の所にあり、1 つの円周上にある。`,
    R`**4 点がすべて異なる条件** $|z|=1$ のもとで調べる。0 と 1 は異なる。1 と $1+z$、$1+z$ と $1+z+z^2$ は、$z\ne0$ だから異なる。$0$ と $1+z$、$1$ と $1+z+z^2$ は、差が $1+z,\ z(1+z)$ だから、一致するのは $z=-1$ のときである。$0$ と $1+z+z^2$ が一致するのは、$z^2+z+1=0$、すなわち $z=\dfrac{-1\pm\sqrt3i}2$ のときである。`,
    R`以上より、4 点がすべて異なり 1 つの円周上にあるのは、$|z|=1$ で、$z$ が $1,\ -1,\ \dfrac{-1\pm\sqrt3i}2$ のどれでもないときである。`,
    R`**半径の範囲** $z=\cos\theta+i\sin\theta$ とおくと、$|1-z|^2=2-2\cos\theta$ である。$z$ が絶対値 1 の複素数全体を動くとき、$|1-z|$ は 0 以上 2 以下のすべての値をとる。また、$|1-z|=0$ となるのは $z=1$ のとき、$|1-z|=2$ となるのは $z=-1$ のときだけである。$|1-z|=\sqrt3$ となるのは、$\cos\theta=-\dfrac12$、すなわち $z=\dfrac{-1\pm\sqrt3i}2$ のときだけである。`,
    R`よって、$|1-z|$ のとりうる値の範囲は、$0<|1-z|<2,\ |1-z|\ne\sqrt3$ である。②より、求める半径 $r$ の範囲は $r>\dfrac12,\ r\ne\dfrac1{\sqrt3}$ である。` ],
  note: R`座標で計算を始める前に、「4 点は、同じ移動を 3 回くり返してできた点だ」と読むのが要点です。$|z|=1$ のとき、4 点を結ぶ 3 本の線分は、半径 $r$ の円の、長さ 1 の弦です。弦をつないで進み、2 本でもとに戻るのが直径 1 の円、3 本でもとに戻るのが、1 辺 1 の正三角形の外接円です。この 2 つの場合に、点が重なります。$\dfrac12<r<\dfrac1{\sqrt3}$ のときは、3 本の弦が円を 1 周より多く回り、1 本目と 3 本目が交わりますが、4 点は異なるので、条件をみたします。同じ読み方で、異なる 4 点 $1,\ z,\ z^2,\ z^3$ が 1 つの円周上にあれば $|z|=1$ であることも示せます。このときの移動は $p\to zp$ です。` }
  );
}
