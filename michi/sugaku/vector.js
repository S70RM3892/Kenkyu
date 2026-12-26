/* 数学 ベクトル。問題と解説はすべて自作。計算と範囲の確かめは review/michi-sugaku-vector.md */
{
const { make, seg, poly, dot, txt, f, cam, orbit } = FIGS.kit;

/* 矢印と、上に小さな矢印の付いた名前 */
const yaji = (x, a, b, col, w = 2.6) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d < 3) return; const u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], n = Math.min(12, d * .5), q = [b[0] - u[0] * n, b[1] - u[1] * n];
  seg(x, a, [b[0] - u[0] * n * .7, b[1] - u[1] * n * .7], col, w); poly(x, [b, [q[0] - u[1] * n * .42, q[1] + u[0] * n * .42], [q[0] + u[1] * n * .42, q[1] - u[0] * n * .42]], col); };
const na = (x, s, p, col, c) => { txt(x, s, p, col, { a: "center", b: 1, s: 16, halo: c.paper }); const y = p[1] - 11; seg(x, [p[0] - 6, y], [p[0] + 6, y], col, 1.3); seg(x, [p[0] + 2.5, y - 3], [p[0] + 6, y], col, 1.3); };
const ten = (x, s, p, col, c) => txt(x, s, p, col, { a: "center", b: 1, s: 15, halo: c.paper });
const rnd = (v, d) => Math.round(v / d) * d + 0, lim = (v, a, b) => Math.max(a, Math.min(b, v));

/* 図 1：s a + t b で、平面のどこへでも行ける。印に重ねる */
FIGS.vecwa = host => {
  const A = [1.55, .3], B = [.45, 1.25], MARK = [[-1, 1.5], [1.5, -1], [-1.5, -1], [.5, 2], [2, -1.5], [-.5, 1]], xy = (s, t) => [s * A[0] + t * B[0], s * A[1] + t * B[1]];
  const scale = (w, h) => Math.min(w / 8.3, h / 6.6), at = (w, h) => { const u = scale(w, h); return (s, t) => { const p = xy(s, t); return [w / 2 + u * p[0], h / 2 - u * p[1]]; }; };
  return make(host, { id: "vecwa", label: "2 つのベクトル a と b の実数倍を足して点 P へ進む図。P を印に重ねる", h: w => Math.min(380, Math.max(290, w * .78)), state: { s: 1, t: 1, g: 0 },
    drag(st, e) { const u = scale(e.w, e.h), X = (e.x - e.w / 2) / u, Y = (e.h / 2 - e.y) / u, D = A[0] * B[1] - A[1] * B[0]; st.s = lim(rnd((X * B[1] - Y * B[0]) / D, .5), -2, 2); st.t = lim(rnd((A[0] * Y - A[1] * X) / D, .5), -2, 2); },
    controls: [{ id: "s", label: "a にかける s", min: -2, max: 2, step: .5, fmt: v => f(v, 1) }, { id: "t", label: "b にかける t", min: -2, max: 2, step: .5, fmt: v => f(v, 1) }, { type: "button", label: "別の印にする", act: st => { st.g = (st.g + 1) % MARK.length; } }],
    draw(x, w, h, st, c) { const P = at(w, h), O = P(0, 0), g = P(...MARK[st.g]);
      for (let i = -2; i <= 2; i++) { seg(x, P(i, -2), P(i, 2), c.line, i ? .8 : 1.6); seg(x, P(-2, i), P(2, i), c.line, i ? .8 : 1.6); }
      dot(x, g, 12, c.paper, c.red); txt(x, "印", g, c.red, { a: "center", b: 1, s: 12 });
      yaji(x, O, P(1, 0), c.sub, 5); yaji(x, O, P(0, 1), c.sub, 5); const m = P(st.s, 0), p = P(st.s, st.t);
      yaji(x, O, m, c.noki); yaji(x, m, p, c.red); seg(x, O, p, c.ink, 1.4, [5, 4]);
      na(x, "a", [P(1, 0)[0] - 4, P(1, 0)[1] + 20], c.ink, c); na(x, "b", [P(0, 1)[0] - 16, P(0, 1)[1] + 4], c.ink, c); ten(x, "O", [O[0] - 11, O[1] + 13], c.ink, c); dot(x, p, 6, c.ink, c.paper); ten(x, "P", [p[0] + 14, p[1] - 12], c.ink, c); },
    read(st) { const [s, t] = MARK[st.g]; return `s＝${f(st.s, 1)}　t＝${f(st.t, 1)}　` + (s === st.s && t === st.t ? "P が印に重なりました" : "P はまだ印に重なっていません"); } });
};
FIG_TASKS.vecwa = ["s と t を動かして、P を印に重ねる。重なる s と t の組は、ほかにもあるか", "s を −1 に変えると、a の向きと長さがどうなるかを見る"];

/* 図 2：OP = s a + t b で、s + t を決めると P は AB に平行な直線の上を動く */
FIGS.vecline = host => {
  const A = [3.1, .35], B = [.8, 2.6], xy = (s, t) => [s * A[0] + t * B[0], s * A[1] + t * B[1]], view = (w, h) => { const u = Math.min(w / 7.6, h / 4.9); return { u, o: [w / 2 - u * 2, h / 2 + u * 1.5] }; };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  return make(host, { id: "vecline", label: "点 P が s a ＋ t b で決まる図。s＋t の値を変えると、P の通る直線が AB に平行なまま動く", h: w => Math.min(380, Math.max(270, w * .74)), state: { k: .6, t: .3 },
    drag(st, e) { const { u, o } = view(e.w, e.h), X = (e.x - o[0]) / u, Y = (o[1] - e.y) / u, D = A[0] * B[1] - A[1] * B[0], s = (X * B[1] - Y * B[0]) / D, t = (A[0] * Y - A[1] * X) / D; st.t = lim(rnd(t, .1), -.2, 1.2); st.k = lim(rnd(s + t, .1), .5, 1.5); },
    controls: [{ id: "k", label: "s＋t の値", min: .5, max: 1.5, step: .1, fmt: v => f(v, 1) }, { id: "t", label: "t の値", min: -.2, max: 1.2, step: .1, fmt: v => f(v, 1) }],
    draw(x, w, h, st, c) { const { u, o } = view(w, h), P = (s, t) => { const q = xy(s, t); return [o[0] + u * q[0], o[1] - u * q[1]]; }, O = P(0, 0), a = P(1, 0), b = P(0, 1), s = st.k - st.t, p = P(s, st.t), on = Math.abs(st.k - 1) < .01;
      const line = (k, col, wd, dash) => seg(x, P(k + 1, -1), P(k - 1.4, 1.4), col, wd, dash); line(1, c.ink, 2); if (!on) line(st.k, c.red, 1.6, [6, 5]);
      poly(x, [O, P(s, 0), p, P(0, st.t)], c.fill, c.line, 1); yaji(x, O, a, c.sub); yaji(x, O, b, c.sub);
      if (!on) { const d = P(s / st.k, st.t / st.k); seg(x, O, st.k < 1 ? d : p, c.noki, 1.4, [3, 4]); dot(x, d, 5, c.paper, c.noki); ten(x, "D", [d[0] + 13, d[1] + (st.k < 1 ? -11 : 14)], c.noki, c); }
      yaji(x, O, p, c.noki); [[a, "A", 6, 17], [b, "B", -15, -8]].forEach(([q, n, dx, dy]) => { dot(x, q, 4, c.ink); ten(x, n, [q[0] + dx, q[1] + dy], c.ink, c); }); ten(x, "O", [O[0] - 9, O[1] + 14], c.ink, c);
      dot(x, p, 7, on ? c.red : c.noki, c.paper); ten(x, "P", st.k < .99 ? [p[0] - 14, p[1] + 13] : [p[0] + 14, p[1] - 12], on ? c.red : c.noki, c); },
    read(st) { const s = Math.round((st.k - st.t) * 10), t = Math.round(st.t * 10), g = gcd(Math.abs(s), Math.abs(t)) || 1; return `s＝${f(s / 10, 1)}　t＝${f(t / 10, 1)}　s＋t＝${f(st.k, 1)}　` + (s + t !== 10 ? `P は直線 AB の${s + t < 10 ? "手前（O の側）" : "向こう側"}` : s > 0 && t > 0 ? `P は線分 AB の上で、AP：PB＝${t / g}：${s / g}` : s === 0 || t === 0 ? `P は ${t ? "B" : "A"} と重なる` : "P は直線 AB の上（線分の外）"); } });
};
FIG_TASKS.vecline = ["s＋t を 1.0 に合わせてから t を動かし、P が線分 AB の上にある t の範囲を調べる", "s＋t を 0.6 や 1.4 に変えて t を動かし、P の通る線と直線 AB の関係を見る"];

/* 図 3：四面体 OABC と、係数の和が 1 になる平面 */
FIGS.vecmen = host => {
  const A = [2, -.35, 0], B = [.25, 2, 0], C = [.35, .45, 1.9], at = (s, t, u) => [0, 1, 2].map(i => s * A[i] + t * B[i] + u * C[i]);
  return make(host, { id: "vecmen", label: "四面体 OABC と点 P。3 つの係数の和が 1 になると、P が平面 ABC の上に乗る", h: w => Math.min(390, Math.max(310, w * .82)), state: { s: .2, t: .2, u: .2, yaw: .72, pitch: .34 }, drag: orbit,
    controls: [["s", "a の係数 s"], ["t", "b の係数 t"], ["u", "c の係数 u"]].map(([id, label]) => ({ id, label, min: 0, max: .8, step: .1, fmt: v => f(v, 1) })),
    draw(x, w, h, st, c) { const z = Math.min(w / 3.9, h / 3.6), mid = cam(st.yaw, st.pitch, 0, 0, z)(at(.3, .3, .3)), P = cam(st.yaw, st.pitch, w / 2 - mid[0], h * .53 - mid[1], z), q = (s, t, u) => P(at(s, t, u)), O = q(0, 0, 0), a = q(1, 0, 0), b = q(0, 1, 0), d = q(0, 0, 1);
      const k = Math.round((st.s + st.t + st.u) * 10) / 10, on = k === 1, p = q(st.s, st.t, st.u), r = k ? q(st.s / k, st.t / k, st.u / k) : null, col = on ? c.red : c.noki;
      [a, b, d].forEach(v => yaji(x, O, v, c.sub, 1.8)); x.globalAlpha = .72; poly(x, [a, b, d], on ? c.redfill : c.fill, c.ink, 2); x.globalAlpha = 1;
      seg(x, O, q(st.s, 0, 0), c.ink, 3); seg(x, q(st.s, 0, 0), q(st.s, st.t, 0), c.ink, 1.6, [4, 4]); seg(x, q(st.s, st.t, 0), p, c.ink, 1.6, [4, 4]);
      if (r) { seg(x, O, k < 1 ? r : p, col, 1.6, [6, 4]); if (!on) { dot(x, r, 5, c.paper, c.red); ten(x, "R", [r[0] + 14, r[1] - 9], c.red, c); } }
      dot(x, p, 7, col, c.paper); ten(x, "P", [p[0] - 14, p[1] - 10], col, c);
      [[O, "O"], [a, "A"], [b, "B"], [d, "C"]].forEach(([v, n]) => { const m = [(a[0] + b[0] + d[0] + O[0]) / 4, (a[1] + b[1] + d[1] + O[1]) / 4], l = Math.hypot(v[0] - m[0], v[1] - m[1]) || 1; ten(x, n, [v[0] + (v[0] - m[0]) / l * 15, v[1] + (v[1] - m[1]) / l * 15], c.ink, c); }); },
    read(st) { const k = Math.round((st.s + st.t + st.u) * 10); return `s＋t＋u＝${f(k / 10, 1)}　` + (!k ? "P は O と重なる" : k === 10 ? "P は平面 ABC の上" : k < 10 ? "P は平面 ABC の手前（O の側）。OP を延ばすと R で当たる" : "P は平面 ABC の向こう側。OP は R を通り抜けている"); } });
};
FIG_TASKS.vecmen = ["s、t、u を動かして P を平面 ABC の上に乗せる。3 通りの組を見つけて、係数の和を比べる", "図を回して平面 ABC を真横から見て、P が乗っているかを確かめる"];
}

/* 「はじめて」の動かない図 */
const yumi = (z, x, y, r, a, b, c = "thin") => z.chain(Array.from({ length: 31 }, (_, i) => { const t = (a + (b - a) * i / 30) * Math.PI / 180; return [x + r * Math.cos(t), y - r * Math.sin(t)]; }), c);
const migi = (z, p, a, b, s = 9) => { const u = q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l * s, (q[1] - p[1]) / l * s]; }, v = u(a), w = u(b); return z.chain([[p[0] + v[0], p[1] + v[1]], [p[0] + v[0] + w[0], p[1] + v[1] + w[1]], [p[0] + w[0], p[1] + w[1]]], "thin"); };
const yav = (z, x, y, t) => [z.text(x, y, `*${t}*`), z.line(x - 6, y - 12, x + 6, y - 12, "thin"), z.path(`M${x + 2.5} ${y - 14.5}L${x + 6} ${y - 12}L${x + 2.5} ${y - 9.5}`, "thin")];
const zuHitoshii = z => z.svg(230, 120, z.line(24, 96, 68, 26, "thin"), z.line(154, 96, 198, 26, "thin"), z.arrow(24, 96, 154, 96, "main"), z.arrow(68, 26, 198, 26, "main"), z.text(14, 106, "A"), z.text(165, 106, "B"), z.text(208, 24, "C"), z.text(57, 24, "D"));
const zuTsunagu = z => z.svg(230, 128, z.arrow(26, 104, 130, 104), z.arrow(130, 104, 196, 26), z.arrow(26, 104, 194, 24, "main"), z.text(15, 113, "A"), z.text(140, 117, "B"), z.text(208, 24, "C"));
const zuSa = z => z.svg(260, 144, z.arrow(30, 122, 206, 104), z.arrow(30, 122, 92, 26), z.arrow(206, 104, 92, 26, "main"), z.text(18, 132, "O"), z.text(218, 110, "A"), z.text(88, 18, "B"), yav(z, 122, 134, "a"), yav(z, 46, 72, "b"), yav(z, 160, 56, "b"), z.text(174, 56, "−"), yav(z, 188, 56, "a"));
const zuSeibun = z => z.graph(236, 176, { x: [0, 5], y: [0, 4], grid: [1, 1] }, G => [G.arrow(1, 1, 4, 3, "main"), G.seg(1, 1, 4, 1, "dash"), G.seg(4, 1, 4, 3, "dash"), G.text(2.5, 1, "3", 0, 17), G.text(4, 2, "2", 11, 5), yav(z, G.X(2.3), G.Y(2) - 8, "a")]);
const zuNaiseki = z => z.svg(280, 156, z.line(26, 116, 138, 116, "main"), z.arrow(26, 116, 236, 116), z.arrow(26, 116, 138, 28), z.line(138, 28, 138, 116, "dash"), migi(z, [138, 116], [236, 116], [138, 28]), yumi(z, 26, 116, 26, 0, 38), z.text(15, 122, "O"), z.text(62, 108, "*θ*"), yav(z, 72, 62, "a"), yav(z, 250, 121, "b"), z.span(26, 134, 138, 134, ""), z.text(68, 154, "|"), yav(z, 76, 154, "a"), z.text(84, 154, "| cos *θ*", "start"));
const zuIchi = z => { const O = [126, 152], A = [32, 48], B = [242, 66], P = [102, 54]; return z.svg(270, 176, z.line(...A, ...B, "bold"), z.arrow(...O, ...A), z.arrow(...O, ...B), z.arrow(...O, ...P, "main"), z.dot(...P), z.text(126, 170, "O"), z.text(22, 48, "A"), z.text(254, 70, "B"), z.text(102, 44, "P"), z.text(66, 41, "*m*"), z.text(176, 50, "*n*"), yav(z, 66, 112, "a"), yav(z, 127, 104, "p"), yav(z, 198, 124, "b")); };
const zuKouten = z => { const O = [28, 150], A = [250, 150], B = [104, 22], C = [102, 150], D = [66, 86], P = [102.8, 98.8 ]; return z.svg(276, 176, z.chain([O, A, B, O], "bold"), z.line(...A, ...D, "main"), z.line(...B, ...C, "main"), z.dot(...P), z.dot(...C), z.dot(...D), z.text(17, 160, "O"), z.text(262, 160, "A"), z.text(104, 14, "B"), z.text(102, 168, "C"), z.text(54, 86, "D"), z.text(114, 93, "P")); };
const zuKuukan = z => { const O = [100, 116], H = [172, 158], P = [172, 62]; return z.svg(270, 190, z.arrow(...O, 34, 182), z.arrow(...O, 246, 116), z.arrow(...O, 100, 18), z.text(24, 186, "*x*"), z.text(256, 121, "*y*"), z.text(90, 20, "*z*"), z.text(88, 114, "O"), z.poly([O, H, P], "area none"), z.chain([[58, 158], H, [214, 116]], "thin dash"), z.line(...O, ...H, "main"), z.line(...H, ...P, "main"), z.line(...O, ...P, "bold"), migi(z, H, O, P), z.dot(...P), z.text(180, 56, "P(*x*, *y*, *z*)", "start"), z.text(180, 104, "*z*", "start"), z.text(140, 177, "√(*x*^{2}+*y*^{2})")); };
MICHI.add({
sub: "sugaku", id: "vector", name: "ベクトル", course: "数学C", order: 160, need: ["keiryou", "zukeihouteishiki"],
goal: R`図形の点や辺をベクトルで表し、比、角、交点、平面との交わりを計算で求めて、そうなる理由を答案に書ける。`,

lesson: [
{ name: "向きと大きさを 1 本の矢印で表す", body: [
    R`「駅から 3 km の所に学校がある」と聞いても、場所は 1 つに決まりません。「駅から東へ 3 km」と、向きも聞けば決まります。移動、力、速度のように、大きさと向きの両方で決まる量があります。`,
    R`このような量を矢印でかきます。矢印の長さが大きさ、矢の先が向きを表します。A から B への矢印を $\overrightarrow{AB}$ と書き、A を**始点**、B を**終点**といいます。`,
    R`「東へ 3 km」という移動は、どこから始めても同じ移動です。そこで、矢印をかいた場所は気にせず、向きと大きさだけを考えたものを**ベクトル**といいます。平行四辺形 ABCD では、$\overrightarrow{AB}$ と $\overrightarrow{DC}$ は場所が違いますが、向きも長さも同じなので、$\overrightarrow{AB}=\overrightarrow{DC}$ です。1 つの文字で $\vec a$ とも書きます。`,
        { t: "平行四辺形 ABCD。下の辺の A から B への矢印と、上の辺の D から C への矢印は、向きも長さも同じ", draw: zuHitoshii },
    R`ベクトルの大きさを $|\overrightarrow{AB}|,\ |\vec a|$ と書きます。矢印の長さなので、0 以上の数です。大きさが 1 のベクトルを**単位ベクトル**といいます。`,
    R`A から B へ、続けて B から C へ移動すると、結果は A から C への移動と同じです。これを $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$ と書き、ベクトルの**和**といいます。前の終点と次の始点が同じ文字なら、しりとりのようにつながります。順番を入れかえた $\vec a+\vec b$ と $\vec b+\vec a$ は等しくなります。平行四辺形の 2 辺を、どちらから先に通っても、同じ頂点に着くからです。`,
        { t: "A から B への矢印の先に、B から C への矢印がつながっている。A から C へ直接向かう矢印が、2 つの和", draw: zuTsunagu },
    R`A から B へ行って戻ると、動かなかったのと同じです。これを $\overrightarrow{AB}+\overrightarrow{BA}=\vec 0$ と書き、$\vec 0$ を**{零|れい}ベクトル**といいます。大きさは 0 で、向きは考えません。$\overrightarrow{BA}$ は $\overrightarrow{AB}$ と大きさが同じで向きが逆のベクトルです。これを**逆ベクトル**といい、$-\overrightarrow{AB}$ と書きます。` ],
  ex: { q: R`平行四辺形 ABCD で、$\overrightarrow{AB}=\vec a,\ \overrightarrow{AD}=\vec b$ とする。$\overrightarrow{AC},\ \overrightarrow{CD},\ \overrightarrow{CA}$ を $\vec a,\ \vec b$ で表せ。`, steps: [
      [R`$\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{BC}$`, "A から C へ、B を通って行くと考えます。"],
      [R`$\overrightarrow{BC}=\overrightarrow{AD}=\vec b$ だから $\overrightarrow{AC}=\vec a+\vec b$`, "平行四辺形の向かい合う辺は、平行で長さが同じです。B から C と、A から D は向きも同じなので、等しいベクトルです。"],
      [R`$\overrightarrow{CD}=\overrightarrow{BA}=-\vec a$`, "C から D への向きは、A から B への向きと逆です。"],
      [R`$\overrightarrow{CA}=-\overrightarrow{AC}=-\vec a-\vec b$`, "行きと帰りは逆ベクトルです。C から D を通って A へ行くと考えても、同じ結果になります。"] ],
    a: R`$\overrightarrow{AC}=\vec a+\vec b,\ \overrightarrow{CD}=-\vec a,\ \overrightarrow{CA}=-\vec a-\vec b$` },
  check: { type: "choice", q: R`$\overrightarrow{PQ}+\overrightarrow{RP}$ を 1 つのベクトルで表したものはどれか。`, to: 0, opts: [
      { t: R`$\overrightarrow{RQ}$`, ok: true, why: R`足す順番は入れかえられます。$\overrightarrow{RP}+\overrightarrow{PQ}$ とすれば、R から P を通って Q へ行く移動になります。` },
      { t: R`$\overrightarrow{QR}$`, why: R`向きが逆です。P でつながるように並べると、出発が R、到着が Q になります。` },
      { t: R`$\overrightarrow{PR}$`, why: R`2 つの矢印の始点の文字を並べています。前の終点と次の始点が同じ文字になるように並べかえてから、両端を読みます。` },
      { t: R`$\vec 0$`, why: R`$\vec 0$ になるのは、行った道を戻るときです。P から Q へ行ったあと R から P へ行くと書かれていますが、Q と R が同じ点とは限りません。` } ] } },

{ name: "差と実数倍", fig: "vecwa", figAt: 6, body: [
    R`同じ移動 $\vec a$ を 2 回続けることを $2\vec a$ と書きます。向きはそのままで、大きさが 2 倍です。$-2\vec a$ は、向きが逆で大きさが 2 倍です。このように実数をかけることを**実数倍**といいます。$0\,\vec a=\vec 0$ です。`,
    R`足し算と実数倍は、文字式と同じように計算できます。たとえば $2(\vec a+\vec b)=2\vec a+2\vec b$、$3\vec a-5\vec a=-2\vec a$ です。`,
    R`引き算 $\vec a-\vec b$ は、$\vec a+(-\vec b)$ のことです。始点を O にそろえて $\overrightarrow{OA}=\vec a,\ \overrightarrow{OB}=\vec b$ とします。A から B へは、A から O へ戻り、O から B へ進めば着きます。だから $\overrightarrow{AB}=-\vec a+\vec b=\vec b-\vec a$ です。**「終点の矢印」から「始点の矢印」を引く**と覚えます。`,
        { t: "O から A への矢印 a と、O から B への矢印 b。A から B への矢印が b−a", draw: zuSa },
    R`$\vec 0$ でない 2 つのベクトルの向きが同じか逆のとき、**平行**であるといいます。$\vec a\parallel\vec b$ となるのは、$\vec b=k\vec a$ となる実数 $k$ があるときです。$k$ が正なら同じ向き、負なら逆の向きです。`,
    R`$\vec 0$ でなく、平行でもない 2 つのベクトル $\vec a,\ \vec b$ があると、平面上のどの点 P へも、$\vec a$ の方向と $\vec b$ の方向に進むだけで着けます。P を通って OB に平行な直線を引き、直線 OA と交わる点まで進んでから、向きを変えればよいからです。つまり $\overrightarrow{OP}=s\vec a+t\vec b$ と書けます。下の図で確かめてください。`,
    R`しかも、$s$ と $t$ の組は 1 通りしかありません。もし $s\vec a+t\vec b=s'\vec a+t'\vec b$ で $s\ne s'$ なら、$(s-s')\vec a=(t'-t)\vec b$ となり、$\vec a$ が $\vec b$ の実数倍になって、平行でないことに反します。$s=s'$ なら $(t'-t)\vec b=\vec 0$ が残り、$\vec b\ne\vec 0$ なので $t=t'$ です。だから、**$\vec 0$ でなく、平行でもない 2 つのベクトルでは、両辺の係数を比べてよい**のです。` ],
  ex: { q: R`正六角形 ABCDEF の中心を O とし、$\overrightarrow{AB}=\vec a,\ \overrightarrow{AF}=\vec b$ とする。$\overrightarrow{AO},\ \overrightarrow{BF},\ \overrightarrow{AD}$ を $\vec a,\ \vec b$ で表せ。`, steps: [
      [R`四角形 ABOF はひし形だから $\overrightarrow{AO}=\vec a+\vec b$`, "正六角形は、中心のまわりに 6 つの正三角形が並んだ形です。AB、BO、OF、FA は、どれも同じ長さです。対角線 AO は、2 辺の和になります。"],
      [R`$\overrightarrow{BF}=\overrightarrow{AF}-\overrightarrow{AB}=\vec b-\vec a$`, "始点を A にそろえて、終点 F の矢印から始点 B の矢印を引きます。"],
      [R`$\overrightarrow{AD}=2\overrightarrow{AO}=2\vec a+2\vec b$`, "O は対角線 AD の真ん中の点なので、A から D へは、A から O への 2 倍です。"] ],
    a: R`$\overrightarrow{AO}=\vec a+\vec b,\ \overrightarrow{BF}=\vec b-\vec a,\ \overrightarrow{AD}=2\vec a+2\vec b$` },
  check: { type: "choice", q: R`$\overrightarrow{OA}=\vec a,\ \overrightarrow{OB}=\vec b$ とし、$\overrightarrow{OC}=3\vec a,\ \overrightarrow{OD}=3\vec b$ となる点 C, D をとる。3 点 O, A, B は一直線上にない。$\overrightarrow{CD}$ について正しいものはどれか。`, to: 1, opts: [
      { t: R`$\overrightarrow{AB}$ と同じ向きで、大きさは 3 倍`, ok: true, why: R`$\overrightarrow{CD}=3\vec b-3\vec a=3(\vec b-\vec a)=3\overrightarrow{AB}$ です。CD は AB に平行で、長さは 3 倍です。` },
      { t: R`$\overrightarrow{AB}$ と逆の向きで、大きさは 3 倍`, why: R`$\overrightarrow{CD}$ を $3\vec a-3\vec b$ としています。終点 D の矢印から、始点 C の矢印を引きます。` },
      { t: R`$\overrightarrow{AB}$ と同じ向きで、大きさは 9 倍`, why: R`3 倍が 2 か所にあっても、かけ合わせません。$3\vec b-3\vec a$ を 3 でくくると $3(\vec b-\vec a)$ です。` },
      { t: R`$\overrightarrow{AB}$ と平行になるとは限らない`, why: R`差を計算して $\overrightarrow{AB}$ の実数倍になるかを見ます。$3\vec b-3\vec a=3\overrightarrow{AB}$ なので、いつでも平行です。` } ] } },

{ name: "成分で計算する", body: [
    R`座標平面では、矢印を「右へいくつ、上へいくつ」の 2 つの数で表せます。右へ 3、上へ 2 進むベクトルを $\vec a=(3,\ 2)$ と書きます。左や下へ進むときは負の数にします。3 を **$x$ 成分**、2 を **$y$ 成分**といいます。`,
        { t: "ます目の上の矢印 a。右へ 3、上へ 2 進んでいる", draw: zuSeibun },
    R`大きさは三平方の定理で出ます。$\vec a=(a_1,\ a_2)$ なら $|\vec a|=\sqrt{a_1^2+a_2^2}$ です。$(3,\ 2)$ の大きさは $\sqrt{9+4}=\sqrt{13}$ です。`,
    R`右への移動と上への移動は、別々に足せます。だから、和も差も実数倍も、成分ごとに計算します。$(3,\ 2)+(1,\ -4)=(4,\ -2)$、$2(3,\ 2)=(6,\ 4)$ です。`,
    R`原点 O から点 A への矢印 $\overrightarrow{OA}$ の成分は、A の座標と同じ数になります。A$(a_1,\ a_2)$、B$(b_1,\ b_2)$ なら、$\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}=(b_1-a_1,\ b_2-a_2)$ です。終点の座標から始点の座標を引きます。`,
    R`$\vec 0$ でない $\vec a=(a_1,\ a_2),\ \vec b=(b_1,\ b_2)$ が平行なのは、$b_1=ka_1,\ b_2=ka_2$ となる $k$ があるときです。$k$ を消すと $a_1b_2-a_2b_1=0$ となり、これで平行かどうかを調べられます。`,
    R`$\vec 0$ でない $\vec a$ を、自分の大きさ $|\vec a|$ で割ると、同じ向きの単位ベクトルになります。$(3,\ 4)$ の大きさは 5 なので、同じ向きの単位ベクトルは $\left(\dfrac35,\ \dfrac45\right)$ です。` ],
  ex: { q: R`2 点 A$(1,\ 2)$、B$(4,\ -2)$ について、$\overrightarrow{AB}$ の成分と大きさを求めよ。また、$\overrightarrow{AB}$ と逆の向きの単位ベクトルを求めよ。`, steps: [
      [R`$\overrightarrow{AB}=(4-1,\ -2-2)=(3,\ -4)$`, "終点 B の座標から、始点 A の座標を引きます。右へ 3、下へ 4 の移動です。"],
      [R`$|\overrightarrow{AB}|=\sqrt{3^2+(-4)^2}=5$`, "負の数も、2 乗すると正になります。"],
      [R`$-\dfrac15\overrightarrow{AB}=\left(-\dfrac35,\ \dfrac45\right)$`, R`大きさ 5 で割って長さを 1 にし、マイナスを付けて向きを逆にします。`] ],
    a: R`$\overrightarrow{AB}=(3,\ -4)$、大きさは 5、逆の向きの単位ベクトルは $\left(-\dfrac35,\ \dfrac45\right)$` },
  check: { type: "digits", q: R`3 点 A$(1,\ 1)$、B$(3,\ 2)$、C$(4,\ 6)$ がある。四角形 ABCD が平行四辺形になるとき、D の座標は $([ア],\ [イ])$ である。`, ans: { "ア": "2", "イ": "5" }, to: 2,
    after: R`平行四辺形 ABCD では $\overrightarrow{AB}=\overrightarrow{DC}$ です。D$(x,\ y)$ とすると $(2,\ 1)=(4-x,\ 6-y)$ なので、$x=2,\ y=5$ です。$(6,\ 7)$ になった人は、$\overrightarrow{AB}=\overrightarrow{CD}$ としています。それでは、頂点が A, B, D, C の順に並ぶ四角形になります。` } },

{ name: "内積で角をはかる", body: [
    R`そりにひもを付けて、斜め上に引く場面を考えます。そりを前へ進めるのに役立つのは、引く力のうち、進む向きの分だけです。引く力を $\vec a$、進む移動を $\vec b$、2 つの間の角を $\theta$ とすると、進む向きの分は $|\vec a|\cos\theta$ です。`,
    R`この「向きをそろえた分」に $|\vec b|$ をかけた数 $|\vec a||\vec b|\cos\theta$ を、$\vec a$ と $\vec b$ の**内積**といい、$\vec a\cdot\vec b$ と書きます。**内積は、ベクトルでなく 1 つの数です。** 角 $\theta$ は、2 つの矢印の始点をそろえてはかり、$0^\circ$ 以上 $180^\circ$ 以下とします。どちらかが $\vec 0$ なら、内積は 0 とします。`,
        { t: "O から出る矢印 a と b。a の先から b へ垂線を下ろすと、O から垂線の足までの長さが、a の大きさ × cos θ", draw: zuNaiseki },
    R`$\cos\theta$ の符号から、内積が正なら $\theta$ は $90^\circ$ より小さく、負なら $90^\circ$ より大きいと分かります。$\vec 0$ でない 2 つのベクトルでは、**垂直であることと、$\vec a\cdot\vec b=0$ が同じこと**です。同じベクトルどうしの内積は $\vec a\cdot\vec a=|\vec a|^2$ です。`,
    R`成分で書くと $\vec a\cdot\vec b=a_1b_1+a_2b_2$ となります。理由は余弦定理です。三角形 OAB で $|\vec b-\vec a|^2=|\vec a|^2+|\vec b|^2-2\,\vec a\cdot\vec b$ が成り立ちます。左辺を成分で書くと $(b_1-a_1)^2+(b_2-a_2)^2$ で、展開して右辺と比べると、残るのが $a_1b_1+a_2b_2$ です。`,
    R`角は $\cos\theta=\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$ から求めます。図をかかなくても、成分だけで角が分かります。`,
    R`内積は、文字式のかけ算と同じように展開できます。とくによく使うのが $|\vec a+\vec b|^2=|\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2$ です。大きさは、**2 乗してから内積で展開する**のが基本です。ただし、内積で割り算はできません。$\vec a\cdot\vec b=\vec a\cdot\vec c$ から $\vec b=\vec c$ とは言えません。`,
    R`三角形 OAB の面積は $\dfrac12|\vec a||\vec b|\sin\theta$ です。$\sin^2\theta=1-\cos^2\theta$ を使うと $\dfrac12\sqrt{|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2}$ となります。成分を入れて展開すると、根号の中が $(a_1b_2-a_2b_1)^2$ にまとまるので、$\dfrac12|a_1b_2-a_2b_1|$ とも書けます。` ],
  ex: { q: R`$\vec a=(3,\ 1),\ \vec b=(1,\ 2)$ のなす角 $\theta$ を求めよ。また、この 2 つのベクトルを 2 辺とする三角形の面積を求めよ。`, steps: [
      [R`$\vec a\cdot\vec b=3\cdot1+1\cdot2=5$`, R`$x$ 成分どうし、$y$ 成分どうしをかけて足します。`],
      [R`$|\vec a|=\sqrt{10},\ |\vec b|=\sqrt5$`, "角を出すには、2 つの大きさも要ります。"],
      [R`$\cos\theta=\dfrac5{\sqrt{10}\sqrt5}=\dfrac1{\sqrt2}$ より $\theta=45^\circ$`, R`$\sqrt{10}\sqrt5=5\sqrt2$ です。$0^\circ\le\theta\le180^\circ$ で、余弦がこの値になる角は 1 つだけです。`],
      [R`面積は $\dfrac12|3\cdot2-1\cdot1|=\dfrac52$`, R`$\dfrac12\sqrt{10}\sqrt5\sin45^\circ=\dfrac52$ と計算しても、同じ値になります。`] ],
    a: R`$\theta=45^\circ$、面積は $\dfrac52$` },
  check: { type: "digits", q: R`$|\vec a|=2,\ |\vec b|=3,\ \vec a\cdot\vec b=-1$ のとき、$|2\vec a+\vec b|=\sqrt{[アイ]}$ である。`, ans: { "アイ": "21" }, to: 3,
    after: R`$|2\vec a+\vec b|^2=4|\vec a|^2+4\,\vec a\cdot\vec b+|\vec b|^2=16-4+9=21$ です。$2\vec a$ の 2 が、2 乗の項では 4 になり、内積の項では $2\cdot2=4$ になります。` } },

{ name: "位置ベクトルと、線分を分ける点", body: [
    R`点の場所をベクトルで表します。基準の点 O を 1 つ決めると、点 P の場所は矢印 $\overrightarrow{OP}$ で決まります。これを P の**位置ベクトル**といい、P$(\vec p)$ と書きます。A$(\vec a)$、B$(\vec b)$ なら $\overrightarrow{AB}=\vec b-\vec a$ です。`,
    R`線分 AB の上に、AP：PB$=m:n$ となる点 P をとることを、$m:n$ に**内分**するといいます。A から B までの $\dfrac m{m+n}$ だけ進むので、$\vec p=\vec a+\dfrac m{m+n}(\vec b-\vec a)=\dfrac{n\vec a+m\vec b}{m+n}$ です。`,
        { t: "基準の点 O から A、P、B へ矢印 a、p、b が出ている。P は線分 AB の上にあり、AP と PB の比が m：n", draw: zuIchi },
    R`$\vec a$ に付くのが、遠いほうの比 $n$ であることに注意します。P が A に近いほど $m$ は小さく、$n$ の割合が大きくなります。**近い点の係数が大きい**と考えれば、逆にしません。真ん中の点（中点）は $\dfrac{\vec a+\vec b}2$ です。`,
    R`P が直線 AB の上の、線分 AB より外の所にあって、AP：PB$=m:n$（$m\ne n$）となるときは、$m:n$ に**外分**するといいます。たとえば $3:1$ に外分する点は、B の先にあります。A から B までの長さが 2 なら AP は 3 なので、$\vec p=\vec a+\dfrac32(\vec b-\vec a)=\dfrac{-\vec a+3\vec b}2$ です。一般に $\dfrac{-n\vec a+m\vec b}{m-n}$ で、内分の式の $n$ を $-n$ に変えた形です。`,
    R`三角形 ABC の頂点と、向かいの辺の中点を結ぶ 3 本の線は、1 点で交わります。この点が**重心** G です。BC の中点を M とすると AG：GM$=2:1$ なので、$\vec g=\dfrac{\vec a+2\vec m}3$ です。$\vec m=\dfrac{\vec b+\vec c}2$ を入れると $\vec g=\dfrac{\vec a+\vec b+\vec c}3$ になります。`,
    R`基準の点は、自分で選べます。三角形 ABC の問題では、頂点 A を基準にして $\overrightarrow{AB}=\vec b,\ \overrightarrow{AC}=\vec c$ とおくと、文字が 2 つで済みます。そのときの重心は $\overrightarrow{AG}=\dfrac{\vec b+\vec c}3$ です。` ],
  ex: { q: R`三角形 ABC の辺 BC を $3:2$ に内分する点を D、線分 AD を $5:1$ に内分する点を P とする。$\overrightarrow{AB}=\vec b,\ \overrightarrow{AC}=\vec c$ として、$\overrightarrow{AP}$ を表せ。`, steps: [
      [R`$\overrightarrow{AD}=\dfrac{2\vec b+3\vec c}5$`, R`BD：DC$=3:2$ なので、D は C に近く、$\vec c$ の係数が大きくなります。`],
      [R`$\overrightarrow{AP}=\dfrac56\overrightarrow{AD}$`, "A から D までを 6 等分した、5 つ目の所が P です。"],
      [R`$\overrightarrow{AP}=\dfrac56\cdot\dfrac{2\vec b+3\vec c}5=\dfrac13\vec b+\dfrac12\vec c$`, "5 が約分で消えます。係数を約分しておくと、後の計算が楽になります。"] ],
    a: R`$\overrightarrow{AP}=\dfrac13\vec b+\dfrac12\vec c$` },
  check: { type: "choice", q: R`2 点 A$(\vec a)$、B$(\vec b)$ を結ぶ線分 AB を $1:3$ に内分する点の位置ベクトルはどれか。`, to: 4, opts: [
      { t: R`$\dfrac{3\vec a+\vec b}4$`, ok: true, why: R`A から B までの $\dfrac14$ だけ進んだ点です。A に近いので、$\vec a$ の係数が大きくなります。` },
      { t: R`$\dfrac{\vec a+3\vec b}4$`, why: R`比の数をそのままの順に付けています。これは $3:1$ に内分する、B に近い点です。` },
      { t: R`$\dfrac{-3\vec a+\vec b}{-2}$`, why: R`$1:3$ に外分する点です。線分の外にあり、A の先に出ます。` },
      { t: R`$\dfrac{3\vec a+\vec b}3$`, why: R`分母は、比の和 $1+3=4$ です。係数の和が 1 になっているかを確かめると、気づけます。` } ] } },

{ name: "3 点が一直線上にある条件", fig: "vecline", figAt: 3, body: [
    R`3 点 A, B, P が一直線上にあるのは、$\overrightarrow{AP}$ が $\overrightarrow{AB}$ の実数倍になるときです。2 つの矢印は平行で、しかも同じ点 A から出ているからです。式では $\overrightarrow{AP}=t\,\overrightarrow{AB}$ です。`,
    R`基準の点を O として書き直すと、$\overrightarrow{OP}=\vec a+t(\vec b-\vec a)=(1-t)\vec a+t\vec b$ です。係数の $1-t$ と $t$ を足すと、いつも 1 になります。逆に、$\overrightarrow{OP}=s\vec a+t\vec b$ で $s+t=1$ なら、この形に戻せるので、P は直線 AB の上にあります。`,
    R`3 点 O, A, B が一直線上にないときは、$\vec a,\ \vec b$ が $\vec 0$ でなく平行でもないので、係数は 1 通りに決まります。だから、**P が直線 AB の上にあることと、$s+t=1$ が同じこと**になります。さらに $s\ge0,\ t\ge0$ なら、線分 AB の上にあります。下の図で、$s+t$ を変えて確かめてください。`,
    R`係数の和が 1 でなくても、和でくくれば使えます。$\dfrac13\vec b+\dfrac12\vec c$ は、和が $\dfrac56$ なので $\dfrac56\left(\dfrac25\vec b+\dfrac35\vec c\right)$ と書けます。かっこの中は和が 1 なので、BC を $3:2$ に内分する点を表します。前の節の例題で、D と P の関係を逆に読んだことになります。`,
    R`直線は、通る 1 点と向きでも決まります。点 A$(\vec a)$ を通り、$\vec 0$ でない $\vec d$ に平行な直線の上の点は、$\vec p=\vec a+t\vec d$ と書けます。これを直線の**ベクトル方程式**、$\vec d$ を**方向ベクトル**といいます。上の $\vec a+t(\vec b-\vec a)$ は、$\overrightarrow{AB}$ を方向ベクトルにした形です。` ],
  ex: { q: R`平行四辺形 ABCD で、対角線 BD を $1:2$ に内分する点を E、辺 BC の中点を M とする。3 点 A, E, M が一直線上にあることを示し、AE：EM を求めよ。`, steps: [
      [R`$\overrightarrow{AB}=\vec b,\ \overrightarrow{AD}=\vec d$ とおく`, "調べたい 3 点に A が入っているので、A を基準にします。"],
      [R`$\overrightarrow{AE}=\dfrac{2\vec b+\vec d}3$`, R`BD を $1:2$ に内分する点です。B に近いので、$\vec b$ の係数が大きくなります。`],
      [R`$\overrightarrow{AM}=\overrightarrow{AB}+\overrightarrow{BM}=\vec b+\dfrac12\vec d=\dfrac{2\vec b+\vec d}2$`, R`$\overrightarrow{BC}=\overrightarrow{AD}=\vec d$ で、BM はその半分です。`],
      [R`$\overrightarrow{AE}=\dfrac23\overrightarrow{AM}$`, R`どちらも $2\vec b+\vec d$ の実数倍なので、割り算のように比べられます。実数倍になったので、3 点は一直線上にあります。`] ],
    a: R`$\overrightarrow{AE}=\dfrac23\overrightarrow{AM}$ なので、3 点 A, E, M は一直線上にある。AE：EM$=2:1$` },
  check: { type: "digits", q: R`3 点 O, A, B は一直線上にない。$\overrightarrow{OP}=\dfrac35\overrightarrow{OA}+k\,\overrightarrow{OB}$ で表される点 P が直線 AB 上にあるとき、$k=\dfrac{[ア]}{[イ]}$ で、AP：PB$=[ウ]:[エ]$ である。分数は、それ以上約分できない形で答えよ。比は、最も簡単な整数の比で答えよ。`, ans: { "ア": "2", "イ": "5", "ウ": "2", "エ": "3" }, to: 5,
    after: R`係数の和が 1 なので $k=1-\dfrac35=\dfrac25$ です。$\overrightarrow{OP}=\dfrac{3\overrightarrow{OA}+2\overrightarrow{OB}}5$ となり、A の係数のほうが大きいので、P は A に近い側にあります。AP：PB$=2:3$ です。` } },

{ name: "交点を 2 通りに表す", body: [
    R`2 直線の交点は、どちらの直線の上にもある点です。だから、位置ベクトルを 2 通りに書けます。その 2 つが等しいことから、交点が決まります。`,
    R`手順は 4 つです。**手順 1** 基準の点と、平行でない 2 つのベクトルを決める。**手順 2** 交点が 1 本目の直線の上にあることを、文字 $s$ で表す。**手順 3** 2 本目の直線の上にあることを、文字 $t$ で表す。**手順 4** 係数を比べて、$s$ と $t$ を求める。`,
    R`係数を比べてよいのは、第 2 節で見たとおり、2 つのベクトルが $\vec 0$ でなく、平行でもないときだけです。答案には「$\vec a\ne\vec 0,\ \vec b\ne\vec 0,\ \vec a\not\parallel\vec b$ だから」と書きます。この 1 行がないと、比べてよい理由が示されません。`,
    R`直線の上にあることの表し方は、前の節の「係数の和が 1」です。直線 AD の上なら $(1-s)\overrightarrow{OA}+s\,\overrightarrow{OD}$ と書きます。そのあと $\overrightarrow{OD}$ を、手順 1 で決めた 2 つのベクトルに直します。`,
    R`交点が出たら、係数を見て確かめます。三角形の内部の点なら、$\overrightarrow{OP}=x\vec a+y\vec b$ で $x>0,\ y>0,\ x+y<1$ になっているはずです。` ],
  ex: { q: R`三角形 OAB で、辺 OA を $1:2$ に内分する点を C、辺 OB の中点を D とし、AD と BC の交点を P とする。$\overrightarrow{OA}=\vec a,\ \overrightarrow{OB}=\vec b$ として $\overrightarrow{OP}$ を表せ。また、直線 OP と辺 AB の交点を E とするとき、AE：EB を求めよ。`, fig: { t: "三角形 OAB。辺 OA の上に C、辺 OB の上に D があり、AD と BC が三角形の中の P で交わる", draw: zuKouten }, steps: [
      [R`$\overrightarrow{OC}=\dfrac13\vec a,\ \overrightarrow{OD}=\dfrac12\vec b$`, R`O を基準にし、$\vec a$ と $\vec b$ で表します。`],
      [R`$\overrightarrow{OP}=(1-s)\vec a+\dfrac s2\vec b$`, R`P は AD の上にあり、AP：PD$=s:(1-s)$ とおきました。$(1-s)\overrightarrow{OA}+s\,\overrightarrow{OD}$ です。`],
      [R`$\overrightarrow{OP}=\dfrac t3\vec a+(1-t)\vec b$`, R`P は BC の上にもあり、BP：PC$=t:(1-t)$ とおきました。$(1-t)\overrightarrow{OB}+t\,\overrightarrow{OC}$ です。`],
      [R`$1-s=\dfrac t3,\ \dfrac s2=1-t$`, R`$\vec a\ne\vec 0,\ \vec b\ne\vec 0,\ \vec a\not\parallel\vec b$ なので、係数を比べます。`],
      [R`$s=\dfrac45,\ t=\dfrac35$ より $\overrightarrow{OP}=\dfrac15\vec a+\dfrac25\vec b$`, R`2 つ目の式から $s=2-2t$ です。1 つ目に入れると $-1+2t=\dfrac t3$ となります。両方の表し方に入れて、同じになるかを確かめます。`],
      [R`$\overrightarrow{OP}=\dfrac35\left(\dfrac13\vec a+\dfrac23\vec b\right)$`, R`係数の和 $\dfrac35$ でくくると、かっこの中の和が 1 になります。かっこの中は、直線 OP の上にも直線 AB の上にもある点を表すので、$\overrightarrow{OE}$ です。A の係数が $\dfrac13$、B の係数が $\dfrac23$ なので、E は B に近い点です。`] ],
    a: R`$\overrightarrow{OP}=\dfrac15\vec a+\dfrac25\vec b$、AE：EB$=2:1$` },
  check: { type: "choice", q: R`$s\vec a+2\vec b=3\vec a+(t-1)\vec b$ から「$s=3,\ t=3$」と決めてよいのは、どんなときか。`, to: 6, opts: [
      { t: R`$\vec a,\ \vec b$ が $\vec 0$ でなく、平行でもないとき`, ok: true, why: R`このとき、$x\vec a+y\vec b$ の形の表し方は 1 通りだけです。だから両辺の係数がそれぞれ等しくなります。` },
      { t: R`どんな $\vec a,\ \vec b$ でもよい`, why: R`たとえば $\vec b=\vec a$ なら、$s+2=3+t-1$、つまり $s=t$ であればよく、$s=t=5$ なども条件に合います。` },
      { t: R`$\vec a$ と $\vec b$ が垂直なときに限る`, why: R`垂直なら比べてよいのですが、垂直でなくてもかまいません。必要なのは、平行でないことです。` },
      { t: R`$|\vec a|=|\vec b|$ のとき`, why: R`大きさは関係がありません。大きさが同じでも、平行なら係数は 1 通りに決まりません。` } ] } },

{ name: "空間の座標とベクトル", body: [
    R`部屋の隅に立つと、床と壁の境目が 2 本、柱の線が 1 本、互いに垂直に出ています。この 3 本を $x$ 軸、$y$ 軸、$z$ 軸とすると、空間の点は $(x,\ y,\ z)$ の 3 つの数で表せます。床にあたる平面を **$xy$ 平面**といい、$z=0$ の点の集まりです。$z=3$ の点を集めると、$xy$ 平面に平行な平面になります。`,
    R`原点 O と点 P$(x,\ y,\ z)$ の距離は $\sqrt{x^2+y^2+z^2}$ です。まず床の上で $\sqrt{x^2+y^2}$ を出し、それと高さ $z$ で、もう一度三平方の定理を使います。`,
        { t: "原点から出る x 軸、y 軸、z 軸と、点 P。P の真下の床の点までの距離が √(x²＋y²) で、そこから高さ z だけ上に P がある", draw: zuKuukan },
    R`空間でも、ベクトルの意味と計算の決まりは平面と同じで、成分が 3 つになるだけです。$\overrightarrow{AB}$ は、終点の座標から始点の座標を引きます。内積は $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$ で、垂直なら 0、角は $\cos\theta=\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$ です。内分点や重心の式も、そのまま使えます。`,
    R`違うのは、必要なベクトルの本数です。平面は 2 本で足りましたが、空間では 3 本要ります。4 点 O, A, B, C が同じ平面上にないとき、空間のどの点 P も $\overrightarrow{OP}=s\vec a+t\vec b+u\vec c$ と、1 通りに表せます。だから、このときも両辺の係数を比べられます。`,
    R`中心 C$(\vec c)$ からの距離が $r$ の点を集めると、座標平面では円、空間では**球面**です。式はどちらも $|\vec p-\vec c|=r$ です。球面の中心が $(a,\ b,\ c)$ なら、$(x-a)^2+(y-b)^2+(z-c)^2=r^2$ と書けます。円の式に、$z$ の項が増えた形です。`,
    R`座標平面で、点 A$(\vec a)$ を通り $\vec n$（$\vec n\ne\vec 0$）に垂直な直線は、$\overrightarrow{AP}$ と $\vec n$ の内積が 0 なので $\vec n\cdot(\vec p-\vec a)=0$ です。$\vec n=(2,\ 3)$、A$(1,\ 4)$ なら $2(x-1)+3(y-4)=0$、つまり $2x+3y-14=0$ で、$x,\ y$ の係数が $\vec n$ の成分です。空間では、同じ式が平面を表します。$\vec n$ を、その直線や平面の**法線ベクトル**といいます。` ],
  ex: { q: R`$\vec a=(2,\ 1,\ 0),\ \vec b=(0,\ 1,\ -1)$ の両方に垂直な単位ベクトルを求めよ。`, steps: [
      [R`求めるベクトルに平行なものを $\vec n=(x,\ y,\ z)$ とする`, "はじめに垂直なものを 1 つ見つけ、長さは最後に 1 にそろえます。"],
      [R`$2x+y=0,\ y-z=0$`, R`$\vec a\cdot\vec n=0,\ \vec b\cdot\vec n=0$ を成分で書きました。`],
      [R`$x=1$ とすると $\vec n=(1,\ -2,\ -2)$`, "文字が 3 つで式が 2 つなので、長さの分だけ自由があります。計算しやすい数を 1 つ選びます。"],
      [R`$|\vec n|=\sqrt{1+4+4}=3$`, "この長さで割ると、大きさが 1 になります。"],
      [R`$\pm\dfrac13(1,\ -2,\ -2)$`, "逆の向きのベクトルも、両方に垂直です。答えは 2 つあります。"] ],
    a: R`$\left(\dfrac13,\ -\dfrac23,\ -\dfrac23\right),\ \left(-\dfrac13,\ \dfrac23,\ \dfrac23\right)$` },
  check: { type: "num", q: R`2 点 A$(1,\ 2,\ 3)$、B$(3,\ -1,\ 9)$ の距離を求めよ。`, ans: 7, tol: 0, to: 7,
    traps: [[49, R`2 乗のままです。$|\overrightarrow{AB}|^2=49$ なので、平方根をとります。`], [5, R`成分 $2,\ -3,\ 6$ をそのまま足しています。2 乗してから足し、平方根をとります。`], [11, R`成分の絶対値を足しています。2 乗してから足し、平方根をとります。`]],
    after: R`$\overrightarrow{AB}=(2,\ -3,\ 6)$ なので、距離は $\sqrt{4+9+36}=\sqrt{49}=7$ です。` } },

{ name: "4 点が同じ平面上にある条件", fig: "vecmen", figAt: 4, body: [
    R`一直線上にない 3 点 A, B, C を通る平面は、1 つだけです。三脚が、がたつかずに立つのと同じです。$\overrightarrow{AB}$ と $\overrightarrow{AC}$ は平行でないので、この平面の上の点 P へは、A からこの 2 つの方向に進めば着けます（第 2 節）。だから $\overrightarrow{AP}=t\,\overrightarrow{AB}+u\,\overrightarrow{AC}$ と書けます。`,
    R`基準の点を O にして書き直すと、$\overrightarrow{OP}=\vec a+t(\vec b-\vec a)+u(\vec c-\vec a)=(1-t-u)\vec a+t\vec b+u\vec c$ です。3 つの係数を足すと 1 になります。`,
    R`逆に、$\overrightarrow{OP}=s\vec a+t\vec b+u\vec c$ で和が 1 なら、この形に戻せます。4 点 O, A, B, C が同じ平面上にないとき（四面体をつくるとき）は、係数が 1 通りに決まるので、**P が平面 ABC の上にあることと、$s+t+u=1$ が同じこと**になります。直線のときの「係数の和が 1」に、文字が 1 つ増えただけです。`,
    R`直線 OP と平面 ABC の交点 R は、$\overrightarrow{OR}=k\,\overrightarrow{OP}$ とおき、係数の和を 1 にして求めます。下の図で、P と R の関係を確かめてください。`,
    R`O から平面 ABC に垂線 OH を下ろすときは、平面の上の平行でない 2 本のベクトルに垂直という条件を使います。$\overrightarrow{OH}\cdot\overrightarrow{AB}=0,\ \overrightarrow{OH}\cdot\overrightarrow{AC}=0$ の 2 つです。1 本だけでは、平面に垂直とは言えません。`,
    R`たとえば A$(2,\ 0,\ 0)$、B$(0,\ 2,\ 0)$、C$(0,\ 0,\ 1)$ とし、$\overrightarrow{OH}=s\vec a+t\vec b+u\vec c=(2s,\ 2t,\ u)$ とおきます。2 つの垂直から $-4s+4t=0,\ -4s+u=0$ となり、$t=s,\ u=4s$ です。$s+t+u=1$ に入れると $6s=1$ なので、H$\left(\dfrac13,\ \dfrac13,\ \dfrac23\right)$ です。` ],
  ex: { q: R`四面体 OABC で、辺 OA を $2:1$ に内分する点を L、辺 BC を $1:2$ に内分する点を N、線分 LN の中点を P とする。直線 OP と平面 ABC の交点を R とするとき、$\overrightarrow{OR}$ を $\overrightarrow{OA}=\vec a,\ \overrightarrow{OB}=\vec b,\ \overrightarrow{OC}=\vec c$ で表せ。`, steps: [
      [R`$\overrightarrow{OL}=\dfrac23\vec a,\ \overrightarrow{ON}=\dfrac{2\vec b+\vec c}3$`, R`N は B に近いので、$\vec b$ の係数が大きくなります。`],
      [R`$\overrightarrow{OP}=\dfrac12(\overrightarrow{OL}+\overrightarrow{ON})=\dfrac13\vec a+\dfrac13\vec b+\dfrac16\vec c$`, "中点なので、2 つを足して 2 で割ります。"],
      [R`$\overrightarrow{OR}=k\,\overrightarrow{OP}=\dfrac k3\vec a+\dfrac k3\vec b+\dfrac k6\vec c$`, "R は直線 OP の上にあります。"],
      [R`$\dfrac k3+\dfrac k3+\dfrac k6=1$ より $k=\dfrac65$`, "R は平面 ABC の上にもあり、4 点 O, A, B, C は同じ平面上にないので、係数の和が 1 です。"],
      [R`$\overrightarrow{OR}=\dfrac25\vec a+\dfrac25\vec b+\dfrac15\vec c$`, "係数の和が 1 になっているかを、最後にもう一度確かめます。"] ],
    a: R`$\overrightarrow{OR}=\dfrac25\vec a+\dfrac25\vec b+\dfrac15\vec c$` },
  check: { type: "digits", q: R`四面体 OABC で、$\overrightarrow{OP}=\dfrac12\overrightarrow{OA}+\dfrac13\overrightarrow{OB}+k\,\overrightarrow{OC}$ で表される点 P が平面 ABC 上にあるとき、$k=\dfrac{[ア]}{[イ]}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "1", "イ": "6" }, to: 8,
    after: R`係数の和が 1 なので $k=1-\dfrac12-\dfrac13=\dfrac16$ です。3 つとも正なので、P は三角形 ABC の内部にあります。` } }
],

points: [
  [R`$\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}$（終点から始点を引く）`, "どの問題でも、始点を 1 つにそろえるときに使います。座標のときも、終点の座標から始点の座標を引きます。"],
  [R`$\vec a,\ \vec b$ が $\vec 0$ でなく平行でもなければ、$s\vec a+t\vec b=s'\vec a+t'\vec b$ から $s=s',\ t=t'$`, R`交点を求めるときに使います。$\vec 0$ や、平行な 2 つのベクトルでは使えません。空間では、同じ平面上にない 3 本で考えます。`],
  [R`$\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=a_1b_1+a_2b_2$`, "角、垂直、長さを調べるときに使います。角は、始点をそろえてはかります。空間では、z 成分どうしの積も足します。"],
  [R`$|\vec a+\vec b|^2=|\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2$`, R`大きさを計算するときに使います。2 乗しないままでは展開できません。$|\vec a+\vec b|$ は、ふつう $|\vec a|+|\vec b|$ になりません。`],
  [R`AB を $m:n$ に内分する点は $\dfrac{n\vec a+m\vec b}{m+n}$、三角形の重心は $\dfrac{\vec a+\vec b+\vec c}3$`, R`比から位置を出すときに使います。外分では $n$ を $-n$ に変えます。近い点の係数が大きくなっているかを確かめます。`],
  [R`$\overrightarrow{OP}=s\vec a+t\vec b$ で、P が直線 AB の上にあることと $s+t=1$ は同じ`, "3 点が一直線上にあることを使うときの式です。O が直線 AB の上にあるときは使えません。和が 1 でなければ、和でくくります。"],
  [R`$\overrightarrow{OP}=s\vec a+t\vec b+u\vec c$ で、P が平面 ABC の上にあることと $s+t+u=1$ は同じ`, "直線と平面の交点を求めるときに使います。O が平面 ABC の上にあるときは使えません。"],
  [R`平面 ABC に垂直なことと、$\overrightarrow{AB}$ と $\overrightarrow{AC}$ の両方に垂直なことは同じ`, "垂線を下ろすときと、平面までの距離を求めるときに使います。1 本に垂直なだけでは足りません。"]
],

basic: [
  { type: "choice", q: R`正六角形 ABCDEF で、$\overrightarrow{AB}=\vec a,\ \overrightarrow{AF}=\vec b$ とする。$\overrightarrow{AC}$ を表す式はどれか。`, to: 1, opts: [
    { t: R`$2\vec a+\vec b$`, ok: true, why: R`中心を O とすると $\overrightarrow{BC}=\overrightarrow{AO}=\vec a+\vec b$ です。$\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{BC}=\vec a+(\vec a+\vec b)$ となります。` },
    { t: R`$\vec a+\vec b$`, why: R`これは $\overrightarrow{AO}$ や $\overrightarrow{BC}$ です。A から B へ進む分の $\vec a$ が抜けています。` },
    { t: R`$\vec a+2\vec b$`, why: R`これは $\overrightarrow{AE}$ です。F を通って E へ行く道になっています。` },
    { t: R`$2\vec a+2\vec b$`, why: R`これは、中心を通って向かいの頂点へ行く $\overrightarrow{AD}$ です。` } ] },
  { type: "digits", q: R`$3(2\vec a-\vec b)-2(\vec a+2\vec b)=[ア]\vec a[イウ]\vec b$ である。`, ans: { "ア": "4", "イウ": "-7" }, to: 1,
    after: R`$6\vec a-3\vec b-2\vec a-4\vec b=4\vec a-7\vec b$ です。2 つ目のかっこでは、$-2$ を両方の項にかけます。` },
  { type: "digits", q: R`$\vec a=(2,\ -1),\ \vec b=(1,\ 3)$ のとき、$(8,\ 3)=[ア]\vec a+[イ]\vec b$ である。`, ans: { "ア": "3", "イ": "2" }, to: 2,
    after: R`$s\vec a+t\vec b=(2s+t,\ -s+3t)$ なので、$2s+t=8,\ -s+3t=3$ を解きます。$s=3,\ t=2$ です。$3(2,\ -1)+2(1,\ 3)=(8,\ 3)$ と確かめられます。` },
  { type: "digits", q: R`2 つのベクトル $\vec a=(2,\ x),\ \vec b=(x+1,\ 6)$ が平行になるのは、$x=[ア]$ と $x=[イウ]$ のときである。$x=[ア]$ のとき 2 つは同じ向き、$x=[イウ]$ のとき逆の向きである。`, ans: { "ア": "3", "イウ": "-4" }, to: 2,
    after: R`平行の条件は $2\cdot6-x(x+1)=0$、つまり $x^2+x-12=0$ で、$x=3,\ -4$ です。$x=3$ のとき $(2,\ 3)$ と $(4,\ 6)$ で同じ向き、$x=-4$ のとき $(2,\ -4)$ と $(-3,\ 6)$ で逆の向きになります。` },
  { type: "digits", q: R`$|\vec a|=3,\ |\vec b|=2$ で、$\vec a$ と $\vec b$ のなす角が $120^\circ$ のとき、$|\vec a+2\vec b|=\sqrt{[アイ]}$ である。`, ans: { "アイ": "13" }, to: 3,
    after: R`$\vec a\cdot\vec b=3\cdot2\cdot\left(-\dfrac12\right)=-3$ です。$|\vec a+2\vec b|^2=|\vec a|^2+4\,\vec a\cdot\vec b+4|\vec b|^2=9-12+16=13$ となります。` },
  { type: "digits", q: R`$\vec a=(-7,\ 4),\ \vec b=(2,\ 1)$ とする。実数 $t$ を動かすとき、$|\vec a+t\vec b|$ は $t=[ア]$ で最小値 $[イ]\sqrt{[ウ]}$ をとる。`, ans: { "ア": "2", "イ": "3", "ウ": "5" }, to: 3,
    after: R`$|\vec a+t\vec b|^2=|\vec b|^2t^2+2t\,\vec a\cdot\vec b+|\vec a|^2=5t^2-20t+65=5(t-2)^2+45$ です。$t=2$ で最小値 $\sqrt{45}=3\sqrt5$ をとります。このとき $\vec a+2\vec b=(-3,\ 6)$ は $\vec b$ と垂直です。いちばん短くなるのは、垂直になるときです。` },
  { type: "num", q: R`3 点 A$(1,\ 1)$、B$(5,\ 2)$、C$(3,\ 6)$ を頂点とする三角形の面積を求めよ。`, ans: 9, tol: 0, to: 3,
    traps: [[18, R`$\dfrac12$ をかけ忘れています。18 は、2 つのベクトルがつくる平行四辺形の面積です。`], [11, R`$a_1b_2$ と $a_2b_1$ を足しています。引き算にします。`], [12, R`$\overrightarrow{AB}$ を作らずに、B と C の座標をそのまま使っています。A を始点にした矢印に直してから計算します。`]],
    after: R`$\overrightarrow{AB}=(4,\ 1),\ \overrightarrow{AC}=(2,\ 5)$ なので、面積は $\dfrac12|4\cdot5-1\cdot2|=9$ です。` },
  { type: "digits", q: R`2 点 A$(-1,\ 4)$、B$(5,\ 1)$ を結ぶ線分 AB を $2:1$ に内分する点は $([ア],\ [イ])$、$2:1$ に外分する点は $([ウエ],\ [オカ])$ である。`, ans: { "ア": "3", "イ": "2", "ウエ": "11", "オカ": "-2" }, to: 4,
    after: R`内分する点は $\dfrac{\vec a+2\vec b}3=\dfrac13(9,\ 6)=(3,\ 2)$、外分する点は $\dfrac{-\vec a+2\vec b}{2-1}=(11,\ -2)$ です。外分する点は B の先にあり、B は A と $(11,\ -2)$ の真ん中になっています。` },
  { type: "num", q: R`3 点 O, A, B は一直線上にない。$\overrightarrow{OP}=(k-1)\overrightarrow{OA}+(2k+5)\overrightarrow{OB}$ で表される点 P が直線 AB 上にあるとき、$k$ の値を求めよ。`, ans: -1, tol: 0, to: 5,
    traps: [[-6, R`2 つの係数を等しいとおいています。それは、P が O と AB の中点を通る直線の上にある条件です。`], [-4 / 3, R`係数の和を 0 としています。直線 AB の上にあるのは、和が 1 のときです。`]],
    after: R`$(k-1)+(2k+5)=1$ から $3k=-3$、$k=-1$ です。$\overrightarrow{OP}=-2\overrightarrow{OA}+3\overrightarrow{OB}$ となり、係数に負の数があるので、P は線分 AB の外にあります。` },
  { type: "choice", q: R`平面上の異なる 2 点を A$(\vec a)$、B$(\vec b)$ とする。$(\vec p-\vec a)\cdot(\vec p-\vec b)=0$ をみたす点 P$(\vec p)$ の全体は、どんな図形か。`, to: 3, opts: [
    { t: "線分 AB を直径とする円", ok: true, why: R`式は $\overrightarrow{AP}\cdot\overrightarrow{BP}=0$ です。P が A, B と異なるなら $\angle APB=90^\circ$ なので、P は AB を直径とする円の上にあります。P が A や B と重なるときも式は成り立ち、A と B も円の上の点です。` },
    { t: "線分 AB の垂直二等分線", why: R`それは $|\vec p-\vec a|=|\vec p-\vec b|$ の図形です。ここでは 2 つの矢印の長さでなく、垂直かどうかを言っています。` },
    { t: "点 A を通り、AB に垂直な直線", why: R`それは $(\vec p-\vec a)\cdot(\vec b-\vec a)=0$ の図形です。問題の式では、2 つのかっこの両方で P が動きます。` },
    { t: "点 A を中心とし、点 B を通る円", why: R`それは $|\vec p-\vec a|=|\vec b-\vec a|$ の図形です。A からの距離が一定という条件は、問題の式にはありません。` } ] },
  { type: "digits", q: R`三角形 OAB で、辺 OA を $2:1$ に内分する点を C、辺 OB の中点を D とし、AD と BC の交点を P とする。$\overrightarrow{OP}=\dfrac{[ア]}{[イ]}\overrightarrow{OA}+\dfrac{[ウ]}{[エ]}\overrightarrow{OB}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "1", "イ": "2", "ウ": "1", "エ": "4" }, to: 6,
    after: R`$\overrightarrow{OP}=(1-s)\overrightarrow{OA}+\dfrac s2\overrightarrow{OB}$、$\overrightarrow{OP}=\dfrac{2t}3\overrightarrow{OA}+(1-t)\overrightarrow{OB}$ と 2 通りに表します。$\overrightarrow{OA}$ と $\overrightarrow{OB}$ は $\vec 0$ でなく平行でもないので、$1-s=\dfrac{2t}3,\ \dfrac s2=1-t$ です。$s=\dfrac12,\ t=\dfrac34$ となり、$\overrightarrow{OP}=\dfrac12\overrightarrow{OA}+\dfrac14\overrightarrow{OB}$ です。` },
  { type: "num", q: R`空間の 3 点 A$(1,\ -1,\ 2)$、B$(2,\ 1,\ 3)$、C$(3,\ 0,\ 1)$ について、$\angle BAC$ の大きさを求めよ。`, ans: 60, tol: 0, unit: "°", to: 7,
    traps: [[120, R`片方の矢印の向きが逆になっています。$\overrightarrow{AB}$ と $\overrightarrow{AC}$ のように、どちらも A を始点にします。`], [30, R`$\cos\theta=\dfrac12$ となる角です。$30^\circ$ の余弦は $\dfrac{\sqrt3}2$ です。`]],
    after: R`$\overrightarrow{AB}=(1,\ 2,\ 1),\ \overrightarrow{AC}=(2,\ 1,\ -1)$ で、内積は $2+2-1=3$、大きさはどちらも $\sqrt6$ です。$\cos\angle BAC=\dfrac36=\dfrac12$ なので $60^\circ$ です。` },
  { type: "num", q: R`球面 $x^2+y^2+z^2-2x+4y-6z-11=0$ が $xy$ 平面と交わってできる円の半径を求めよ。`, ans: 4, tol: 0, to: 7,
    traps: [[5, R`それは球面の半径です。中心が $xy$ 平面から 3 だけ離れているので、切り口の円はもっと小さくなります。`], [16, R`半径の 2 乗のままです。平方根をとります。`]],
    after: R`平方完成すると $(x-1)^2+(y+2)^2+(z-3)^2=25$ で、中心 $(1,\ -2,\ 3)$、半径 5 の球面です。$z=0$ を入れると $(x-1)^2+(y+2)^2=16$ となり、半径は 4 です。` },
  { type: "num", q: R`4 点 A$(1,\ 0,\ 1)$、B$(2,\ 1,\ 3)$、C$(0,\ 2,\ 2)$、P$(x,\ 4,\ 6)$ が同じ平面上にあるとき、$x$ の値を求めよ。`, ans: 2, tol: 0, to: 8,
    traps: [[1, R`$\overrightarrow{AP}$ の $x$ 成分です。A の $x$ 座標の 1 を足して、P の座標に戻します。`], [4, R`$\overrightarrow{AC}$ の $x$ 成分は $0-1=-1$ です。$+1$ とすると $x-1=t+u=3$ となり、この値になります。`]],
    after: R`$\overrightarrow{AB}=(1,\ 1,\ 2),\ \overrightarrow{AC}=(-1,\ 2,\ 1),\ \overrightarrow{AP}=(x-1,\ 4,\ 5)$ です。$\overrightarrow{AB}$ と $\overrightarrow{AC}$ は平行でないので、$\overrightarrow{AP}=t\,\overrightarrow{AB}+u\,\overrightarrow{AC}$ とおけます。$t+2u=4,\ 2t+u=5$ から $t=2,\ u=1$ です。$x-1=t-u=1$ なので $x=2$ です。` }
],

kyote: [
  { id: "kyoten", title: "3 つの集落と荷物の拠点", min: 13,
    lead: [
      R`ある地域に、3 つの集落 A, B, C がある。東を $x$ 軸の正の向き、北を $y$ 軸の正の向きとし、1 目もりを 1 km とすると、A$(0,\ 0)$、B$(8,\ 0)$、C$(3,\ 9)$ である。世帯数は、A が 100、B が 300、C が 200 である。`,
      R`美咲さんと陸さんは、3 つの集落に荷物を届けるための拠点 P を、どこに置けばよいかを考えている。`,
      R`美咲：拠点から遠い集落があると、配達の負担が急に大きくなるね。負担を「距離の 2 乗」で表して、世帯数をかけて足してみよう。`,
      R`陸：100 世帯を 1 と数えると、$S=PA^2+3PB^2+2PC^2$ だね。この $S$ がいちばん小さくなる点 P を探そう。`,
      R`美咲：まず、拠点を集落の中に置いた場合の $S$ を表にしてみるね。`,
      R`陸：集落の中でなくてもよいなら、もっと小さくできるかもしれない。A を始点にして、$\overrightarrow{AB}=\vec b,\ \overrightarrow{AC}=\vec c,\ \overrightarrow{AP}=\vec p$ とおいて計算しよう。` ],
    table: { cap: "拠点を集落に置いたときの S（この問題のために作ったデータ）", head: ["拠点の場所", "A", "B", "C"], rows: [["S の値", "372", "？", "408"]] },
    qs: [
      { type: "digits", q: R`表の「？」に当てはまる、拠点を B に置いたときの $S$ の値は $[アイウ]$ である。`, ans: { "アイウ": "276" }, to: 2,
        after: R`$PA^2=8^2=64$、$PB=0$、$\overrightarrow{BC}=(-5,\ 9)$ から $PC^2=25+81=106$ です。$S=64+0+2\cdot106=276$ となります。集落の中に置くなら、B がいちばん小さい値です。` },
      { type: "digits", q: R`$PB^2=|\vec p-\vec b|^2$ のように表して $\vec p$ について整理すると、$S=[ア]|\vec p|^2-2\,\vec p\cdot([イ]\vec b+[ウ]\vec c)+3|\vec b|^2+2|\vec c|^2$ となる。`, ans: { "ア": "6", "イ": "3", "ウ": "2" }, to: 3,
        after: R`$3|\vec p-\vec b|^2=3|\vec p|^2-6\,\vec p\cdot\vec b+3|\vec b|^2$、$2|\vec p-\vec c|^2=2|\vec p|^2-4\,\vec p\cdot\vec c+2|\vec c|^2$ です。$|\vec p|^2$ と合わせると、$S=6|\vec p|^2-2\,\vec p\cdot(3\vec b+2\vec c)+3|\vec b|^2+2|\vec c|^2$ となります。` },
      { type: "digits", q: R`数の 2 次式の平方完成と同じように変形すると、$S$ は点 P がある点 G に一致するときに最小になる。$\overrightarrow{AG}=\dfrac{[ア]}{[イ]}\vec b+\dfrac{[ウ]}{[エ]}\vec c$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "1", "イ": "2", "ウ": "1", "エ": "3" }, to: 3,
        after: R`$S=6\left|\vec p-\dfrac{3\vec b+2\vec c}6\right|^2+(\vec p\ \text{を含まない式})$ です。かっこの中が $\vec 0$ になるときに最小なので、$\overrightarrow{AG}=\dfrac{3\vec b+2\vec c}6=\dfrac12\vec b+\dfrac13\vec c$ です。世帯数の割合が、そのまま係数に出ています（A の係数は $\dfrac16$ です）。` },
      { type: "digits", q: R`G の座標は $([ア],\ [イ])$ であり、P が G に一致するときの $S$ の値は $[ウエオ]$ である。`, ans: { "ア": "5", "イ": "3", "ウエオ": "168" }, to: 2,
        after: R`$\overrightarrow{AG}=\dfrac12(8,\ 0)+\dfrac13(3,\ 9)=(5,\ 3)$ です。$GA^2=25+9=34$、$GB^2=9+9=18$、$GC^2=4+36=40$ なので、$S=34+3\cdot18+2\cdot40=168$ です。集落の中でいちばん小さかった 276 より、ずっと小さくなりました。` },
      { type: "choice", q: R`C に新しい住宅地ができて、C の世帯数だけが 200 から増えていくとする。$S$ が最小になる点は、はじめの点 G からどのように動くか。`, to: 5, opts: [
        { t: "線分 GC の上を、C に近づくように動く", ok: true, why: R`C の世帯数を 100 世帯の $w$ 倍とすると、最小になる点の位置ベクトルは $\dfrac{3\vec b+w\vec c}{4+w}$ です。E を $\overrightarrow{AE}=\dfrac34\vec b$ の点とすると、これは $\dfrac{4\overrightarrow{AE}+w\vec c}{4+w}$ と書け、線分 EC の上の点です。$w=2$ のときが G なので、$w$ が増えると、G から C に向かって進みます。` },
        { t: "辺 AC に平行に、北東へ動く", why: R`$\vec c$ の係数だけが増えると考えると、この答えになります。全体の世帯数も増えるので、$\vec b$ の係数は $\dfrac3{4+w}$ と小さくなり、西へもずれます。` },
        { t: "直線 AG の上を、A から遠ざかるように動く", why: R`$\vec b$ と $\vec c$ の係数の比が変わらなければ、直線 AG の上に残ります。C だけが増えるので、比 $3:w$ は変わります。` },
        { t: "辺 BC の上に移り、C に近づくように動く", why: R`A にも世帯があるので、A の係数 $\dfrac1{4+w}$ は 0 になりません。辺 BC の上に乗ることはありません。` } ] },
      { type: "digits", q: R`世帯数ははじめのままとする。検討の結果、拠点は、A から北東へまっすぐ延びる県道 $y=x$ の上に置くことになった。P が直線 $y=x$ の上を動くとき、$S$ は P$([ア],\ [イ])$ で最小値 $[ウエオ]$ をとる。`, ans: { "ア": "4", "イ": "4", "ウエオ": "180" }, to: 3,
        after: R`平方完成の式から $S=6\,GP^2+168$ なので、G$(5,\ 3)$ にいちばん近い点を選びます。GP が県道に垂直になる点です。県道の方向ベクトルは $(1,\ 1)$ なので、P$(t,\ t)$ とすると $(t-5)+(t-3)=0$ より $t=4$ です。$GP^2=1+1=2$ なので、$S=6\cdot2+168=180$ となります。3 つの距離を別々に考える代わりに、G からの距離 1 つだけを見ればよくなりました。G を使わずに、P$(t,\ t)$ をはじめの $S$ の式に入れて $S=12(t-4)^2+180$ としても求められます。` }
    ] },

  { id: "sumi", title: "部屋の隅に張った布と影", min: 15,
    lead: [
      R`文化祭の展示で、部屋の隅に三角形の布を張り、その布に影を映す。`,
      R`部屋の隅を O とし、O から出る床と壁の境目 2 本を $x$ 軸と $y$ 軸、柱の線を $z$ 軸とする。$z$ 軸は上向きで、1 目もりは 50 cm である。布の 3 つのかどを A$(6,\ 0,\ 0)$、B$(0,\ 3,\ 0)$、C$(0,\ 0,\ 3)$ に留めると、布は三角形 ABC の形にぴんと張られた。`,
      R`O に小さな電球を置き、電球と布の間に星の飾りをつるす。O と飾りを通る直線が布に当たる所に、飾りの影が映る。電球と飾りは大きさのない点と考え、布の厚みとたるみは考えない。`,
      R`$\overrightarrow{OA}=\vec a,\ \overrightarrow{OB}=\vec b,\ \overrightarrow{OC}=\vec c$ とする。` ],
    qs: [
      { type: "digits", q: R`布の大きさを調べる。$\overrightarrow{AB}\cdot\overrightarrow{AC}=[アイ]$ であり、1 目もりを長さ 1 とすると、三角形 ABC の面積は $\dfrac{[ウエ]}{[オ]}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "アイ": "36", "ウエ": "27", "オ": "2" }, to: 7,
        after: R`$\overrightarrow{AB}=(-6,\ 3,\ 0),\ \overrightarrow{AC}=(-6,\ 0,\ 3)$ なので、内積は $36+0+0=36$、大きさの 2 乗はどちらも 45 です。面積は $\dfrac12\sqrt{45\cdot45-36^2}=\dfrac12\sqrt{729}=\dfrac{27}2$ となります。` },
      { type: "choice", q: R`平面 ABC 上の点 X は、実数 $t,\ u$ を使って $\overrightarrow{CX}=t\,\overrightarrow{CA}+u\,\overrightarrow{CB}$ と表せる。$\overrightarrow{OX}$ を $\vec a,\ \vec b,\ \vec c$ で表した式はどれか。`, to: 8, opts: [
        { t: R`$t\vec a+u\vec b+(1-t-u)\vec c$`, ok: true, why: R`$\overrightarrow{OX}=\vec c+t(\vec a-\vec c)+u(\vec b-\vec c)$ を整理した式です。3 つの係数の和は、いつも 1 になります。` },
        { t: R`$t\vec a+u\vec b+\vec c$`, why: R`$\overrightarrow{CA}$ を $\vec a$、$\overrightarrow{CB}$ を $\vec b$ としています。$\overrightarrow{CA}=\vec a-\vec c$ なので、$\vec c$ の係数も変わります。` },
        { t: R`$t\vec a+u\vec b+(t+u-1)\vec c$`, why: R`$\overrightarrow{CX}=\overrightarrow{OX}-\overrightarrow{OC}$ です。$\vec c$ の符号が逆になっています。係数の和が 1 になりません。` },
        { t: R`$t\vec a+u\vec b-(t+u)\vec c$`, why: R`これは $\overrightarrow{CX}$ を書き直しただけの式です。O から出発するので、$\overrightarrow{OC}=\vec c$ を足します。` } ] },
      { type: "digits", q: R`飾りを点 P$\left(1,\ 1,\ \dfrac12\right)$ につるす。$\overrightarrow{OP}=\dfrac{[ア]}{[イ]}\vec a+\dfrac{[ウ]}{[エ]}\vec b+\dfrac{[オ]}{[カ]}\vec c$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "1", "イ": "6", "ウ": "1", "エ": "3", "オ": "1", "カ": "6" }, to: 7,
        after: R`$s\vec a+t\vec b+u\vec c=(6s,\ 3t,\ 3u)$ です。$6s=1,\ 3t=1,\ 3u=\dfrac12$ から $s=\dfrac16,\ t=\dfrac13,\ u=\dfrac16$ です。和は $\dfrac23$ で 1 より小さいので、飾りは布の手前（O の側）にあります。` },
      { type: "digits", q: R`点 P$\left(1,\ 1,\ \dfrac12\right)$ につるした飾りの影が、布の上の点 R に映る。$\overrightarrow{OR}=k\,\overrightarrow{OP}$ とおくと、$k=\dfrac{[ア]}{[イ]}$ であり、R の $z$ 座標は $\dfrac{[ウ]}{[エ]}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "3", "イ": "2", "ウ": "3", "エ": "4" }, to: 8,
        after: R`$\overrightarrow{OP}=\dfrac16\vec a+\dfrac13\vec b+\dfrac16\vec c$ の係数の和は $\dfrac23$ です。R は平面 ABC の上にあるので、$\dfrac23k=1$ から $k=\dfrac32$ です。R$\left(\dfrac32,\ \dfrac32,\ \dfrac34\right)$ となり、影の高さは $\dfrac34\times50=37.5$ cm です。` },
      { type: "digits", q: R`飾りを別の所へ移すと、影は $\overrightarrow{OT}=\dfrac38\vec a+\dfrac12\vec b+\dfrac18\vec c$ をみたす点 T に映った。布の上で A と T を結ぶ直線を延ばし、辺 BC と交わる点を D とする。BD：DC$=[ア]:[イ]$、AT：TD$=[ウ]:[エ]$ である。比は、最も簡単な整数の比で答えよ。`, ans: { "ア": "1", "イ": "4", "ウ": "5", "エ": "3" }, to: 5,
        after: R`$\vec b$ と $\vec c$ の部分をまとめると、係数の和が $\dfrac58$ なので、$\overrightarrow{OT}=\dfrac38\vec a+\dfrac58\cdot\dfrac{4\vec b+\vec c}5$ です。$\dfrac{4\vec b+\vec c}5$ は BC の上の点で、これが $\overrightarrow{OD}$ です。B の係数が大きいので B に近く、BD：DC$=1:4$ です。AD では A の係数が $\dfrac38$、D の係数が $\dfrac58$ なので、AT：TD$=5:3$ となります。` },
      { type: "digits", q: R`電球が布に近すぎないかを調べるため、O から平面 ABC に下ろした垂線の足 H を求める。H の座標は $\left(\dfrac{[ア]}{[イ]},\ \dfrac{[ウ]}{[エ]},\ \dfrac{[オ]}{[カ]}\right)$ で、OH の長さは $[キ]$ 目もりである。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "2", "イ": "3", "ウ": "4", "エ": "3", "オ": "4", "カ": "3", "キ": "2" }, to: 8,
        after: R`$\overrightarrow{OH}=(6s,\ 3t,\ 3u)$ とおきます。$\overrightarrow{OH}\cdot\overrightarrow{AB}=-36s+9t=0,\ \overrightarrow{OH}\cdot\overrightarrow{AC}=-36s+9u=0$ から $t=u=4s$ です。$s+t+u=1$ なので $s=\dfrac19,\ t=u=\dfrac49$ となり、H$\left(\dfrac23,\ \dfrac43,\ \dfrac43\right)$ です。$OH=\sqrt{\dfrac{4+16+16}9}=2$ で、実際の長さは 1 m です。` },
      { type: "choice", q: R`留める位置を変えて A$(p,\ 0,\ 0)$、B$(0,\ q,\ 0)$、C$(0,\ 0,\ r)$（$p,\ q,\ r$ は正の数）とする。O から平面 ABC に下ろした垂線の足 H の位置について、正しいものはどれか。`, to: 8, opts: [
        { t: "いつも三角形 ABC の内部にある", ok: true, why: R`$\overrightarrow{OH}=s\vec a+t\vec b+u\vec c$ とおくと、2 つの垂直から $sp^2=tq^2=ur^2$ です。$s+t+u=1$ なので、3 つの係数はどれも正で、H は三角形 ABC の内部にあります。留める位置をどう変えても、O にいちばん近い点は布の上にあります。` },
        { t: R`$p=q=r$ のときだけ、三角形 ABC の内部にある`, why: R`前の問いの $p=6,\ q=r=3$ でも、係数は $\dfrac19,\ \dfrac49,\ \dfrac49$ とすべて正で、内部にありました。$p=q=r$ は、H が重心に一致する条件です。` },
        { t: R`$p$ が $q,\ r$ よりずっと大きいと、三角形 ABC の外に出る`, why: R`$sp^2=tq^2=ur^2$ なので、$p$ を大きくすると $s$ は 0 に近づきますが、負にはなりません。H は辺 BC に近づくだけです。` },
        { t: "いつも三角形 ABC の重心と一致する", why: R`重心なら 3 つの係数が等しくなります。$sp^2=tq^2=ur^2$ なので、等しくなるのは $p=q=r$ のときだけです。` } ] }
    ] }
],

niji: {
  note: R`共テ形式では、基準の点や文字があらかじめ決められていて、空欄に沿って進みます。二次では、基準の点も文字のおき方も自分で選びます。答案には、係数を比べてよい理由や、点が本当に辺の上にあることまで書きます。京大の理系では、2014〜2026 年の 13 年のうち 12 年で、空間ベクトルを使える大問が出ています（この教材での分類）。「立方体の対角線を軸とする円柱」「3 つの角が直角の四面体」「辺の中点と中心を通る切り口」は、単元「微分の考え」を学んでから解いてください。`,
  ids: ["g21", "d12", "s81", "s11", "s14", "s13", "s12", "s21", "s101"],
  bridge: [
    { type: "expr", q: R`座標空間に 4 点 O$(0,\ 0,\ 0)$、A$(1,\ 1,\ 0)$、B$(0,\ 3,\ 3)$、C$(3,\ 4,\ 2)$ がある。点 P が線分 BC 上を動くとき、三角形 OAP の面積の最小値を求めよ。`, ans: "3/2", to: 3,
      traps: [["sqrt(3)/2", R`P が直線 BC の上を動くときの最小値です。それを与える点は、線分 BC の外にあります。`], ["3*sqrt(3)/2", R`P が B にあるときの値です。C に近づくと、もっと小さくなります。`], ["3", R`三角形の面積の $\dfrac12$ を落としています。`], ["9/4", R`面積の 2 乗の値です。平方根をとります。`]],
      after: R`$\overrightarrow{OP}=\overrightarrow{OB}+t\,\overrightarrow{BC}=(3t,\ 3+t,\ 3-t)$ とおくと、P は線分 BC の上にあるので $0\le t\le1$ です。$|\overrightarrow{OA}|^2=2,\ |\overrightarrow{OP}|^2=11t^2+18,\ \overrightarrow{OA}\cdot\overrightarrow{OP}=4t+3$ から、面積 $S$ は $4S^2=2(11t^2+18)-(4t+3)^2=6(t-2)^2+3$ となります。頂点の $t=2$ は範囲に入りません。$0\le t\le1$ では減少するので、$t=1$、つまり P が C にあるとき最小で、$4S^2=9$ より $S=\dfrac32$ です。動く点を 1 つの文字で表したら、文字の範囲を必ず書き、頂点が範囲に入るかを確かめます。` },
    { type: "digits", q: R`3 点 A$(1,\ 1,\ 1)$、B$(0,\ 1,\ 2)$、C$(2,\ 3,\ 1)$ を通る平面を $\alpha$ とする。$\alpha$ に垂直なベクトルの 1 つは $\vec n=(2,\ [アイ],\ [ウ])$ である。点 P$(5,\ 0,\ 1)$ から $\alpha$ に下ろした垂線の足 H の座標は $([エ],\ [オ],\ [カキ])$ である。`, ans: { "アイ": "-1", "ウ": "2", "エ": "3", "オ": "1", "カキ": "-1" }, to: 8,
      after: R`$\overrightarrow{AB}=(-1,\ 0,\ 1),\ \overrightarrow{AC}=(1,\ 2,\ 0)$ の両方に垂直なものは $\vec n=(2,\ -1,\ 2)$ です。$\overrightarrow{PH}=k\vec n$ とおくと H$(5+2k,\ -k,\ 1+2k)$ で、$\overrightarrow{AH}\cdot\vec n=2(4+2k)-(-k-1)+2\cdot2k=9+9k=0$ から $k=-1$、H$(3,\ 1,\ -1)$ です。$\overrightarrow{AH}\cdot\vec n=0$ は、H が $\alpha$ の上にあるという条件です。` },
    { type: "digits", q: R`四面体 OABC で、辺 OA を $1:2$ に内分する点を P、辺 AB を $3:1$ に内分する点を Q、辺 BC を $2:1$ に内分する点を R とし、辺 OC 上に点 S をとる。4 点 P, Q, R, S が同じ平面上にあるとき、OS：SC$=[ア]:[イ]$ である。比は、最も簡単な整数の比で答えよ。`, ans: { "ア": "3", "イ": "1" }, to: 8,
      after: R`$\overrightarrow{OA}=\vec a,\ \overrightarrow{OB}=\vec b,\ \overrightarrow{OC}=\vec c$ とすると $\overrightarrow{OP}=\dfrac13\vec a,\ \overrightarrow{OQ}=\dfrac{\vec a+3\vec b}4,\ \overrightarrow{OR}=\dfrac{\vec b+2\vec c}3,\ \overrightarrow{OS}=s\vec c$ です。S は平面 PQR の上にあるので、$\overrightarrow{OS}=x\,\overrightarrow{OP}+y\,\overrightarrow{OQ}+z\,\overrightarrow{OR}$ とおくと $x+y+z=1$ です。四面体では O, A, B, C が同じ平面上にないので、$\vec a,\ \vec b,\ \vec c$ の係数を比べられて、$\dfrac x3+\dfrac y4=0,\ \dfrac34y+\dfrac z3=0,\ \dfrac23z=s$ となります。$x=-\dfrac34y,\ z=-\dfrac94y$ を $x+y+z=1$ に入れると $y=-\dfrac12$ で、$z=\dfrac98$、$s=\dfrac34$ です。` },
    { type: "digits", q: R`三角形 OAB がある。0 でない実数 $x,\ y$ が $\dfrac1x+\dfrac2y=5$ をみたしながら動くとき、$\overrightarrow{OP}=x\,\overrightarrow{OA},\ \overrightarrow{OQ}=y\,\overrightarrow{OB}$ で決まる点 P, Q を通る直線 PQ は、つねに定点 F を通る。$\overrightarrow{OF}=\dfrac{[ア]}{[イ]}\overrightarrow{OA}+\dfrac{[ウ]}{[エ]}\overrightarrow{OB}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "1", "イ": "5", "ウ": "2", "エ": "5" }, to: 5,
      after: R`条件の両辺を 5 で割ると $\dfrac1{5x}+\dfrac2{5y}=1$ で、和が 1 の形になります。これを係数にした $\dfrac1{5x}\overrightarrow{OP}+\dfrac2{5y}\overrightarrow{OQ}$ は、直線 PQ の上の点を表します。計算すると $\dfrac15\overrightarrow{OA}+\dfrac25\overrightarrow{OB}$ となり、$x,\ y$ によりません。二次の答案では、このような点がほかにないことも示します。` },
    { type: "order", q: R`四面体 OABC で、$OA\perp BC,\ OB\perp CA$ とし、O から平面 ABC に下ろした垂線の足を H とする。H が三角形 ABC の垂心（各頂点から、向かい合う辺やその延長に下ろした 3 本の垂線の交点）であることと、$OC\perp AB$ であることの証明になるように並べよ。`, to: 8,
      items: [
        R`OH は平面 ABC に垂直だから、$\overrightarrow{OH}$ と、$\overrightarrow{BC},\ \overrightarrow{CA},\ \overrightarrow{AB}$ の内積は、どれも 0 である。`,
        R`これと仮定より、$\overrightarrow{AH}\cdot\overrightarrow{BC}=(\overrightarrow{OH}-\overrightarrow{OA})\cdot\overrightarrow{BC}=0$ である。同様に $\overrightarrow{BH}\cdot\overrightarrow{CA}=0$ である。`,
        R`H は平面 ABC の上にあるから、A を通り BC に垂直な直線と、B を通り CA に垂直な直線の交点である。つまり、H は三角形 ABC の垂心である。`,
        R`したがって、H は C を通り AB に垂直な直線の上にもあり、$\overrightarrow{CH}\cdot\overrightarrow{AB}=0$ である。`,
        R`よって $\overrightarrow{OC}\cdot\overrightarrow{AB}=(\overrightarrow{OH}-\overrightarrow{CH})\cdot\overrightarrow{AB}=0$ となり、$OC\perp AB$ である。` ],
      why: R`空間の垂直を内積で書く、平面 ABC の中の垂直に移す、垂心だと分かる、残りの垂線にも使う、空間に戻す、の順です。垂線の足 H を通ると、四面体の話を三角形の話に直せます。H が頂点に重なるときは $\overrightarrow{AH}=\vec 0$ などになりますが、内積は 0 で、証明はそのまま成り立ちます。` }
  ]
},

miss: [
  [R`$\overrightarrow{AB}=\vec a-\vec b$ と書く`, R`A から B へは、O に戻ってから B へ進むので $-\vec a+\vec b$ です。終点 B の矢印から、始点 A の矢印を引きます。`, 1],
  [R`$|\vec a+\vec b|=|\vec a|+|\vec b|$ と計算する`, R`向きが違えば、まっすぐ進むほうが短くなります。$|\vec a+\vec b|^2$ を内積で展開し、最後に平方根をとります。`, 3],
  [R`三角形 ABC の $\angle B$ を $\overrightarrow{AB}\cdot\overrightarrow{BC}$ から求める`, R`2 つの矢印の始点がそろっていないので、外側の角 $180^\circ-B$ が出ます。始点を B にそろえて、$\overrightarrow{BA}\cdot\overrightarrow{BC}$ を使います。`, 3],
  [R`$m:n$ に内分する点を $\dfrac{m\vec a+n\vec b}{m+n}$ とする`, R`$\vec a$ に付くのは $n$ です。A に近い点なら $\vec a$ の係数が大きくなる、と確かめれば気づけます。`, 4],
  ["交点の問題で、理由を書かずに係数を比べる", R`平行なベクトルでは、係数は 1 通りに決まりません。「$\vec a\ne\vec 0,\ \vec b\ne\vec 0,\ \vec a\not\parallel\vec b$ だから」と書いてから比べます。`, 6],
  [R`$\overrightarrow{AP}=s\,\overrightarrow{AB}+t\,\overrightarrow{AC}$ で、P が平面 ABC 上にあるから $s+t=1$ とする`, R`この形なら、P はいつでも平面 ABC の上にあります。$s+t=1$ は、P が直線 BC の上にある条件です。「係数の和が 1」は、始点が平面の外にあるときの、3 つの係数の条件です。`, 8],
  [R`$\overrightarrow{OH}\perp\overrightarrow{AB}$ だけで、OH は平面 ABC に垂直だとする`, R`AB に垂直なまま傾いた直線もあります。平行でない 2 本、たとえば $\overrightarrow{AB}$ と $\overrightarrow{AC}$ の両方に垂直なことを使います。`, 8]
]
});
