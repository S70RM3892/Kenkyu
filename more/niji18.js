/* 図形と計量、式と曲線（s181, g181） */
{
  const { make, seg, path, poly, dot, txt, cam, orbit } = FIGS.kit;
  const num = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d || 0).toFixed(d).replace("-", "−");
  /* 図の下の 1 行。| で区切った所だけで折り返す */
  const nb = s => s.split("|").map(t => t.replace(/ /g, "\u00a0").replace(/([ぁ-ん一-龥])(?=[ぁ-ん一-龥])/g, "$1\u2060")).join("\u200b").replace(/）(?=は)/g, "）\u2060");
  const RAD = Math.PI / 180;

  /* s181: 平面 H と 30° をなす直線 ℓ と、45° を保って O のまわりを回る直線 m。小さい図は、2 直線をふくむ平面を正面から見たもの */
  FIGS.s181 = host => {
    const L = [Math.cos(30 * RAD), 0, .5], M = st => [Math.cos(45 * RAD) * Math.cos(st.d * RAD), Math.cos(45 * RAD) * Math.sin(st.d * RAD), Math.sin(45 * RAD)];
    const open = st => { const m = M(st); return Math.acos(L[0] * m[0] + L[2] * m[2]); }, wide = w => w >= 560;
    return make(host, { id: "s181", label: "平面 H と、H 上の点 O を通る 2 直線 ℓ, m。ℓ は動かず、m は H との角を保って O のまわりを回る。指で図を回せる。もう 1 つの図は、2 直線をふくむ平面を正面から見たもの", h: w => wide(w) ? 330 : 500, state: { d: 60, yaw: .7, pitch: .42, keep: [] }, drag: orbit,
      controls: [{ id: "d", label: "m の向き", min: 0, max: 360, step: 5, fmt: v => v + "°" }, { type: "button", label: "いまの開きを残す", act: st => { st.keep = [...st.keep, open(st)]; } }, { type: "button", label: "残した線を消す", act: st => { st.keep = []; } }],
      draw(x, w, h, st, c) {
        const big = wide(w), bw = big ? w * .62 : w, bh = big ? h : 320, s = Math.min(bw / 3.5, bh / 3.05), P = cam(st.yaw, st.pitch, bw / 2, bh / 2, s), k = 1.42, O = P([0, 0, 0]), m = M(st), up = (v, r) => v.map(t => t * r);
        const disc = Array.from({ length: 73 }, (_, i) => P([1.4 * Math.cos(i * 5 * RAD), 1.4 * Math.sin(i * 5 * RAD), 0]));
        const lines = [[L, c.noki, "ℓ"], [m, c.red, "m"]];
        for (const [v, col] of lines) seg(x, O, P(up(v, -k)), col, 2.4);
        x.globalAlpha = .82; poly(x, disc, c.fill, c.sub, 1); x.globalAlpha = 1;
        for (const [v, col] of lines) { seg(x, O, P(up(v, -k)), col, 1.2, [3, 5]); const f = [v[0], v[1], 0]; seg(x, P(up(f, -k)), P(up(f, k)), c.sub, 1, [2, 5]); }
        for (const [v, col] of lines) seg(x, O, P(up(v, k)), col, 3.2);
        dot(x, O, 4, c.ink, c.paper); txt(x, "O", [O[0] + 3, O[1] + 16], c.ink, { a: "center", b: 1, s: 15, halo: c.paper });
        const e = P([1.22 * Math.cos(-st.yaw - .3), 1.22 * Math.sin(-st.yaw - .3), 0]); txt(x, "H", e, c.sub, { a: "center", b: 1, s: 15, halo: c.paper });
        for (const [v, col, t] of lines) { const q = P(up(v, k + .13)); txt(x, t, [Math.max(9, Math.min(bw - 9, q[0])), Math.max(10, q[1])], col, { a: "center", b: 1, s: 17, halo: c.paper }); }
        const cx = big ? w * .81 : w / 2, cy = big ? h / 2 + 10 : 420, r = big ? Math.min(w * .17, 108) : 68, ray = (a, R) => [cx + R * Math.cos(a), cy - R * Math.sin(a)], a = open(st);
        txt(x, "2 直線を真正面から見た図", [cx, cy - r - 26], c.sub, { a: "center", s: 13, halo: c.paper });
        path(x, Array.from({ length: 73 }, (_, i) => ray(i * 5 * RAD, r)), c.line, 1);
        for (const t of st.keep) seg(x, ray(t + Math.PI, r), ray(t, r), c.sub, 1.4, [5, 5]);
        seg(x, ray(Math.PI, r), ray(0, r), c.noki, 3); seg(x, ray(a + Math.PI, r), ray(a, r), c.red, 3); dot(x, [cx, cy], 3.5, c.ink, c.paper);
        txt(x, "ℓ", ray(0, r + 13), c.noki, { a: "center", b: 1, s: 16, halo: c.paper }); txt(x, "m", ray(a, r + 13), c.red, { a: "center", b: 1, s: 16, halo: c.paper });
      },
      read(st) { return nb(`真上から見ると、|m の上がる側は、|ℓ の上がる側から|左まわりに ${st.d}°${st.keep.length ? `|　残した開き ${st.keep.length} 本` : ""}`); } });
  };
  FIG_TASKS.s181 = ["m を 1 周させる。小さい図で、2 直線の開きは、どの向きのときにいちばん小さくなり、どのように変わっていくか", "気に入った向きで「いまの開きを残す」を押し、もう一度 m を回す。ℓ と m のなす角が同じ大きさになる向きは、ほかにもあるか"];

  /* g181: 4 点のうち 2 点を焦点に選び、残りの 2 点を通る 2 つの楕円を重ねてかく */
  FIGS.g181 = host => {
    const U = w => Math.min(w, 600) / 12, H = w => U(w) * 10, to = (w, h) => { const u = U(w); return ([a, b]) => [w / 2 + a * u, h / 2 - b * u]; };
    const pts = st => ({ A: [-2, -1], B: [2, -1], C: [st.cx, st.cy], D: [st.dx, st.dy] }), len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const rest = f => [..."ABCD"].filter(k => !f.includes(k)), sum = (V, f, k) => len(V[k], V[f[0]]) + len(V[k], V[f[1]]);
    const cut = (v, a, b) => Math.max(a, Math.min(b, Math.round(v * 10) / 10)), sl = (id, label, m) => ({ id, label, min: -m, max: m, step: .1, fmt: v => num(v, 1) });
    return make(host, { id: "g181", label: "4 点 A, B, C, D。そのうち 2 点を焦点に選ぶと、残りの 2 点をそれぞれ通る 2 つの楕円がかかれる。C と D は動かせる", h: H, state: { f: "AB", cx: 2.8, cy: 1.2, dx: -1.2, dy: 3.4, on: "C" },
      controls: [{ type: "choice", id: "f", label: "焦点に選ぶ 2 点", options: ["AB", "CD", "AC", "BD", "AD", "BC"].map(k => [k, k[0] + " と " + k[1]]) }, sl("cx", "C の左右", 5), sl("cy", "C の上下", 4), sl("dx", "D の左右", 5), sl("dy", "D の上下", 4)],
      drag(st, e) { const u = U(e.w), p = [(e.x - e.w / 2) / u, (e.h / 2 - e.y) / u], V = pts(st); if (e.start) { st.on = len(p, V.C) <= len(p, V.D) ? "C" : "D"; if (len(p, V[st.on]) > 1.2) st.on = ""; return; } if (!st.on) return; const k = st.on.toLowerCase(); st[k + "x"] = cut(p[0], -5, 5); st[k + "y"] = cut(p[1], -4, 4); },
      draw(x, w, h, st, c) {
        const F = to(w, h), V = pts(st), [p, q] = [V[st.f[0]], V[st.f[1]]], z = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], g = len(p, q) / 2, t = Math.atan2(q[1] - p[1], q[0] - p[0]);
        rest(st.f).forEach((k, i) => { const a = sum(V, st.f, k) / 2, b = Math.sqrt(Math.max(0, a * a - g * g)); path(x, Array.from({ length: 145 }, (_, j) => { const s = j * 2.5 * RAD, X = a * Math.cos(s), Y = b * Math.sin(s); return F([z[0] + X * Math.cos(t) - Y * Math.sin(t), z[1] + X * Math.sin(t) + Y * Math.cos(t)]); }), i ? c.red : c.noki, i ? 2.2 : 3.4, i ? [8, 6] : null); });
        rest(st.f).forEach((k, i) => { for (const o of [p, q]) seg(x, F(V[k]), F(o), i ? c.red : c.noki, 1, [2, 4]); });
        for (const k of "ABCD") { const foc = st.f.includes(k), i = rest(st.f).indexOf(k), P = F(V[k]); dot(x, P, foc ? 6 : 5.5, foc ? c.ink : i ? c.red : c.noki, c.paper); if (foc) { x.strokeStyle = c.ink; x.lineWidth = 1.4; x.beginPath(); x.arc(P[0], P[1], 10, 0, 7); x.stroke(); } txt(x, k, [Math.max(10, Math.min(w - 10, P[0] + 15)), Math.max(10, Math.min(h - 10, P[1] + (V[k][1] < 0 ? 15 : -15)))], c.ink, { a: "center", b: 1, s: 15, halo: c.paper }); }
      },
      read(st) { const V = pts(st), [p, q] = rest(st.f); return nb(`焦点は ${st.f[0]} と ${st.f[1]}|　2 つの焦点からの距離の和：|${p}\u2060（実線）は ${num(sum(V, st.f, p))}、|${q}\u2060（点線）は ${num(sum(V, st.f, q))}`); } });
  };
  FIG_TASKS.g181 = ["焦点を A と B にし、D を動かして、実線と点線の楕円を重ねる。重なる D は 1 か所だけか", "重ねたまま、焦点を C と D に替える。こんども 2 つの楕円が重なるように、D の位置を選び直す"];

  PROBLEMS.push(
{ id: "s181", field: "空間図形", title: "かたむきの決まった直線の本数", scope: "文理共通", min: 20, lv: 2, fig: "s181",
  st: R`空間に平面 $H$ がある。$H$ 上の点 O を通り、$H$ と $30^\circ$ の角をなす直線 $\ell$ を 1 つ定める。$\varphi$ を $0^\circ<\varphi\le90^\circ$ をみたす角とするとき、O を通る直線 $m$ で、$H$ と $45^\circ$ の角をなし、$\ell$ と $\varphi$ の角をなすものは何本あるか。$\varphi$ の値で場合を分け、理由をつけて答えよ。ただし、2 直線のなす角は、$0^\circ$ 以上 $90^\circ$ 以下の角で表す。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`$\ell$ 上の点 P と $m$ 上の点 Q を、$H$ の同じ側で $H$ からの距離が等しくなるようにとり、三角形 OPQ を調べる`, ok: 1, why: R`OP と OQ の長さは、$m$ をどの向きにとっても変わりません。しかも、線分 PQ は $H$ と平行になるので、その長さを $H$ の上で調べられます。動くものが 1 つの長さだけになります。` },
    { t: R`$\ell$ をふくみ $H$ に垂直な平面の上に図をかき、その平面の上にある $m$ だけを調べる`, c: "case", why: R`$m$ は O のまわりのどの向きにもとれます。$H$ に垂直な 1 つの平面の上だけでは、とくべつな向きの $m$ しか調べられません。` },
    { t: R`$\ell$ 上に点 P をとり、P から $m$ に下ろした垂線の足を Q として、直角三角形 OPQ を調べる`, c: "fix", why: R`解けないわけではありませんが、遠回りです。OQ の長さは $\varphi$ によって変わり、Q の $H$ からの距離も一緒に変わります。PQ は $H$ に平行とは限らず、$H$ の上の長さに直せません。` },
    { t: R`$\varphi=30^\circ,\ 45^\circ,\ 60^\circ,\ 90^\circ$ のときの本数を求め、その間の $\varphi$ でも本数は変わらないとする`, c: "ground", why: R`いくつかの値で調べても、間の値で本数が変わらない理由にはなりません。どこで本数が変わるかは、$m$ を動かしたときの角の変わり方から決めます。` } ] },
  key: { q: R`$\ell$ 上の点 P と $m$ 上の点 Q を、$H$ の同じ側で、$H$ からの距離がどちらも 1 になるようにとる。$H$ との角を $45^\circ$ に保って $m$ を O のまわりに回すとき、正しいものは？`, opts: [
    { t: R`P と Q の間の距離が長くなるほど、$\angle\mathrm{POQ}$ は大きくなる`, ok: 1, why: R`$OP=2,\ OQ=\sqrt2$ は変わりません。余弦定理より、PQ が長いほど $\cos\angle\mathrm{POQ}$ は小さくなり、角は大きくなります。` },
    { t: R`$\angle\mathrm{POQ}$ は、$H$ に垂直な方向から見たときの 2 直線の開きと等しい`, c: "trans", why: R`真上から見た開きは、$H$ に下ろした影どうしの角です。影が重なる向きでも、$\ell$ と $m$ は重なりません。` },
    { t: R`$m$ を同じ速さで回すと、$\angle\mathrm{POQ}$ も同じ速さで変わる`, c: "ground", why: R`$m$ を回した角に比例するとは限りません。余弦定理で、2 つの角の関係を式にして確かめます。` },
    { t: R`P と Q の間の距離は、$m$ を回しても変わらない`, c: "fix", why: R`変わらないのは OP と OQ です。P は止まっていて、Q は O の真上を中心とする円の上を動くので、PQ は変わります。` } ] },
  calc: [
    { ren: 1, q: R`平面 $H$ 上の点 O を通り、どちらも $H$ と $60^\circ$ の角をなす 2 直線 $\ell,\ m$ がある。$H$ に垂直な方向から見ると、$\ell$ と $m$ は直角に交わって見える。$\ell$ と $m$ のなす角を $\varphi\ (0^\circ\le\varphi\le90^\circ)$ とするとき、$\cos\varphi$ の値は？`, ans: "3/4", hint: R`$H$ の同じ側で、$H$ からの距離が $\sqrt3$ の点 P, Q を、$\ell,\ m$ の上にとります。P, Q から $H$ に下ろした垂線の足と O は、どんな三角形をつくりますか。`,
      traps: [["0", R`見える角を、そのまま 2 直線のなす角としています。$H$ に垂直な方向から見た角は、影どうしの角です。`, "trans"], ["1/4", R`O から垂線の足までの長さと、垂線の長さを取り違えています。$H$ となす角が $60^\circ$ なので、O から足までの長さのほうが短くなります。`, "trans"]], after: R`P, Q から $H$ に下ろした垂線の足を P$'$, Q$'$ とすると、$PP'=QQ'=\sqrt3,\ OP'=OQ'=1,\ OP=OQ=2$ です。$\angle P'OQ'=90^\circ$ だから、$PQ^2=P'Q'^2=2$ で、$\cos\angle\mathrm{POQ}=\dfrac{4+4-2}{2\cdot2\cdot2}=\dfrac34$ です。` },
    { ren: 1, q: R`平面 $H$ 上の点 O を通り、$H$ と $30^\circ$ の角をなす直線 $\ell$ がある。O を通り $\ell$ に垂直な直線のうち、$H$ となす角が最も大きいものを考える。その角は何度か。（単位をつけずに、数だけを答える）`, ans: "60", hint: R`$\ell$ と、求める直線の上に、$H$ の同じ側で $H$ からの距離が 1 の点 P, Q をとります。$\angle\mathrm{POQ}=90^\circ$ を長さの式にして、OQ が最も短くなるときを考えます。`,
      traps: [["90", R`$H$ に垂直な直線を選んでいます。この直線と $\ell$ のなす角は $60^\circ$ なので、$\ell$ に垂直ではありません。`, "nec"], ["30", R`$\ell$ が $H$ となす角と同じになると考えています。2 つの角の和が $90^\circ$ になる向きがあります。`, "ground"]], after: R`求める直線が $H$ となす角を $\beta$ とします。垂線の足 P$'$, Q$'$ について、$OP=2,\ OP'=\sqrt3,\ OQ'=x$ とおくと、$OQ^2=x^2+1$ です。直角の条件は $P'Q'^2=PQ^2=4+(x^2+1)=x^2+5$ です。一方、$P'Q'\le OP'+OQ'=\sqrt3+x$ なので、$x^2+5\le x^2+2\sqrt3x+3$ より $x\ge\dfrac1{\sqrt3}$ です。$\tan\beta=\dfrac1x\le\sqrt3$ となり、O が線分 P$'$Q$'$ の上にあるとき、最大の $60^\circ$ になります。` },
    { ren: 1, q: R`平面 $H$ 上の点 O を通る異なる 3 直線が、どれも $H$ と $45^\circ$ の角をなし、どの 2 直線のなす角も $\varphi\ (0^\circ<\varphi\le90^\circ)$ に等しい。$\cos\varphi$ の値は？`, ans: "1/4", hint: R`3 直線の上に、$H$ の同じ側で $H$ からの距離が 1 の点をとります。$H$ に下ろした垂線の足は、O を中心とする半径 1 の円の上で、どのように並びますか。`,
      traps: [["1/2", R`3 つの点と O を結ぶ三角形が、正三角形になるとしています。O からの長さは $\sqrt2$ ですが、2 点の間の長さは $\sqrt3$ です。`, "ground"], ["-1/4", R`$PQ^2-OP^2-OQ^2$ を、$2\cdot OP\cdot OQ$ で割っています。余弦定理の引く順が逆です。`, "alg"]], after: R`3 点を P, Q, R、垂線の足を P$'$, Q$'$, R$'$ とします。$\angle P'OQ'=\omega$ とすると、$PQ^2=P'Q'^2=2-2\cos\omega$ で、$\cos\angle\mathrm{POQ}=\dfrac{2+2-PQ^2}{2\cdot\sqrt2\cdot\sqrt2}=\dfrac{1+\cos\omega}2$ です。この値は 0 以上なので、$\varphi=\angle\mathrm{POQ}$ です。$\varphi$ が等しければ $\omega$ も等しいので、3 つの足は円を 3 等分し、$\omega=120^\circ$、$\cos\varphi=\dfrac14$ です。` } ],
  hole: { lines: [
    { t: R`$\ell$ と $m$ の上に、$H$ の同じ側で $H$ からの距離が 1 の点 P, Q をとり、$H$ に下ろした垂線の足を P$'$, Q$'$ とする。$OP=2,\ OP'=\sqrt3,\ OQ=\sqrt2,\ OQ'=1$ である。PP$'$ と QQ$'$ は平行で長さが等しいから、$PQ=P'Q'$ である。`, why: R`直角三角形 OPP$'$ と OQQ$'$ の角は、それぞれ $30^\circ$ と $45^\circ$ です。$OP'\ne OQ'$ なので P$'$ と Q$'$ は異なり、四角形 PP$'$Q$'$Q は長方形です。` },
    { t: R`$\angle P'OQ'=\omega\ (0^\circ\le\omega\le180^\circ)$ とすると、$PQ^2=3+1-2\sqrt3\cos\omega$ である。Q$'$ は、O を中心とする $H$ 上の半径 1 の円の上にあり、$m$ と Q$'$ は 1 つずつ対応する。1 つの $\omega$ に対して、$0^\circ<\omega<180^\circ$ なら $m$ は 2 本、$\omega=0^\circ,\ 180^\circ$ なら 1 本ある。`, why: R`$\omega=0^\circ,\ 180^\circ$ のときも、$(\sqrt3\mp1)^2$ となって式が成り立ちます。Q$'$ は直線 OP$'$ について対称に 2 つとれます。` },
    { t: R`$\cos\angle\mathrm{POQ}=\dfrac{4+2-PQ^2}{4\sqrt2}=\dfrac{1+\sqrt3\cos\omega}{2\sqrt2}$ である。$\omega$ が大きくなるほど右辺は小さくなるから、$\angle\mathrm{POQ}$ は大きくなる。`, why: R`三角形 OPQ の余弦定理です。$0^\circ$ から $180^\circ$ までの角では、余弦が小さいほど角は大きくなります。` },
    { t: R`$\omega=0^\circ$ のとき $\angle\mathrm{POQ}=45^\circ-30^\circ=15^\circ$、$\omega=180^\circ$ のとき $\angle\mathrm{POQ}=180^\circ-30^\circ-45^\circ=105^\circ$ である。よって、$\angle\mathrm{POQ}$ が $15^\circ$ または $105^\circ$ になる $m$ は 1 本ずつ、その間の 1 つの角になる $m$ は 2 本ずつある。`, why: R`$\omega=0^\circ,\ 180^\circ$ のとき、P と Q は、$H$ に垂直な 1 つの平面の上にあります。間の角に対しては、上の式で $\cos\omega$ が $-1$ と 1 の間にちょうど 1 つ決まります。` },
    { t: R`2 直線のなす角が $\varphi$ であるのは、$\angle\mathrm{POQ}=\varphi$ または $\angle\mathrm{POQ}=180^\circ-\varphi$ のときである。$75^\circ<\varphi\le90^\circ$ のとき、$\varphi$ も $180^\circ-\varphi$ も $15^\circ$ と $105^\circ$ の間にあるから、$m$ は、それぞれの場合に 2 本ずつあり、合わせて 4 本である。`, bad: 1 },
    { t: R`$\varphi=75^\circ$ のとき、$\angle\mathrm{POQ}=75^\circ$ の $m$ が 2 本、$\angle\mathrm{POQ}=105^\circ$ の $m$ が 1 本で、合わせて 3 本である。`, why: R`$180^\circ-75^\circ=105^\circ$ は、$\omega=180^\circ$ のときの角です。このときの $m$ は 1 本だけです。` },
    { t: R`$\varphi<75^\circ$ のとき、$180^\circ-\varphi$ は $105^\circ$ より大きいから、$\angle\mathrm{POQ}=\varphi$ の場合だけを数える。$m$ は、$0^\circ<\varphi<15^\circ$ のとき 0 本、$\varphi=15^\circ$ のとき 1 本、$15^\circ<\varphi<75^\circ$ のとき 2 本である。`, why: R`$\angle\mathrm{POQ}$ がとる値は $15^\circ$ 以上 $105^\circ$ 以下だけです。` } ],
    c: "case", fix: R`$\varphi=90^\circ$ のときは、$\varphi$ と $180^\circ-\varphi$ が同じ角になります。$\angle\mathrm{POQ}=90^\circ$ の $m$ を 2 回数えているので、正しくは 2 本です。このとき $\cos\omega=-\dfrac1{\sqrt3}$ で、Q$'$ は 2 つだけです。4 本になるのは $75^\circ<\varphi<90^\circ$ のときです。` },
  model: [
    R`**記号** $H$ で分けられる空間の 2 つの部分のうち、一方を上側とよぶ。直線 $\ell$ は $H$ と $30^\circ$ の角をなすから、$\ell$ の上側の部分に、$H$ からの距離が 1 の点 P がただ 1 つある。O を通り $H$ と $45^\circ$ の角をなす直線 $m$ についても、同じように点 Q をとる。P, Q から $H$ に下ろした垂線の足を、それぞれ P$'$, Q$'$ とする。`,
    R`直角三角形 OPP$'$, OQQ$'$ より、$OP=2,\ OP'=\sqrt3,\ OQ=\sqrt2,\ OQ'=1$ である。Q$'$ は、$H$ 上で O を中心とする半径 1 の円 $C$ の上にある。逆に、$C$ 上の点 Q$'$ を 1 つとると、その真上に Q が決まり、直線 $m$ が 1 本決まる。よって、$m$ の本数は、$C$ 上の点 Q$'$ の個数と等しい。`,
    R`**PQ の長さ** $OP'\ne OQ'$ だから、P$'$ と Q$'$ は異なる。PP$'$ と QQ$'$ は、ともに $H$ に垂直で長さが 1 であり、$H$ の同じ側にあるから、四角形 PP$'$Q$'$Q は長方形で、$PQ=P'Q'$ である。$\angle P'OQ'=\omega\ (0^\circ\le\omega\le180^\circ)$ とおくと、余弦定理より $PQ^2=P'Q'^2=4-2\sqrt3\cos\omega$ である。これは、$\omega=0^\circ,\ 180^\circ$ のときも成り立つ。`,
    R`**∠POQ の変わり方** $\angle\mathrm{POQ}=\psi$ とおく。三角形 OPQ に余弦定理を用いると、$\cos\psi=\dfrac{4+2-PQ^2}{2\cdot2\cdot\sqrt2}=\dfrac{1+\sqrt3\cos\omega}{2\sqrt2}$ …① となる。$\omega$ が $0^\circ$ から $180^\circ$ まで大きくなると、$\cos\omega$ は小さくなり続けるから、$\cos\psi$ も小さくなり続け、$\psi$ は大きくなり続ける。`,
    R`$\omega=0^\circ$ のとき、P と Q は、$H$ に垂直な 1 つの平面の上で、O から見て同じ側にあるから、$\psi=45^\circ-30^\circ=15^\circ$ である。$\omega=180^\circ$ のとき、P と Q は、$H$ に垂直な 1 つの平面の上で、O をはさんで反対側にあるから、$\psi=180^\circ-30^\circ-45^\circ=105^\circ$ である。`,
    R`したがって、$\psi$ のとりうる値の範囲は $15^\circ\le\psi\le105^\circ$ である。また、$15^\circ<\psi<105^\circ$ をみたす 1 つの $\psi$ に対して、①をみたす $\cos\omega$ は $-1$ と 1 の間にただ 1 つあり、$\omega$ が 1 つ決まる。`,
    R`**∠POQ が決まった m の本数** $0^\circ<\omega<180^\circ$ のとき、$\angle P'OQ'=\omega$ となる $C$ 上の点 Q$'$ は、直線 OP$'$ について対称な 2 点である。$\omega=0^\circ,\ 180^\circ$ のときは、それぞれ 1 点である。よって、$\angle\mathrm{POQ}=\psi$ となる $m$ の本数を $N(\psi)$ とすると、$15^\circ<\psi<105^\circ$ のとき $N(\psi)=2$、$\psi=15^\circ,\ 105^\circ$ のとき $N(\psi)=1$、それ以外のとき $N(\psi)=0$ である。`,
    R`**なす角が φ の m の本数** $\ell$ と $m$ のなす角が $\varphi$ であるのは、$\psi=\varphi$ または $\psi=180^\circ-\varphi$ のときである。`,
    R`[1] $\varphi=90^\circ$ のとき、この 2 つは同じ条件 $\psi=90^\circ$ だから、$m$ は $N(90^\circ)=2$ 本である。`,
    R`[2] $0^\circ<\varphi<90^\circ$ のとき、2 つの条件は同時には成り立たないから、$m$ は $N(\varphi)+N(180^\circ-\varphi)$ 本である。$N(180^\circ-\varphi)$ は、$75^\circ<\varphi<90^\circ$ のとき 2、$\varphi=75^\circ$ のとき 1、$0^\circ<\varphi<75^\circ$ のとき 0 である。`,
    R`以上より、求める本数は、次のとおりである。`,
    R`**$0^\circ<\varphi<15^\circ$ のとき 0 本、$\varphi=15^\circ$ のとき 1 本、$15^\circ<\varphi<75^\circ$ のとき 2 本、$\varphi=75^\circ$ のとき 3 本、$75^\circ<\varphi<90^\circ$ のとき 4 本、$\varphi=90^\circ$ のとき 2 本。**` ],
  note: R`本数だけを並べた答案や、図から読んだだけの答案には、理由の点が入りません。答案では、次の 3 つを見ます。**角の範囲**：$\angle\mathrm{POQ}$ が $15^\circ$ から $105^\circ$ まで、とぎれず、くり返さずに変わること。**$90^\circ$ をこえた分**：なす角が $\varphi$ になるのは、$\angle\mathrm{POQ}$ が $\varphi$ のときと $180^\circ-\varphi$ のときで、その両方を数えること。**境目の本数**：$\varphi=15^\circ,\ 75^\circ,\ 90^\circ$ を別に調べ、1 本、3 本、2 本とすること。**2 つの道** 数学 I の余弦定理だけで書いた答案も、ベクトルの内積を使った答案も、どちらも満点です。内積なら、$H$ 上で P$'$ の向きから左まわりにはかった Q$'$ の向きを $\theta\ (0^\circ\le\theta<360^\circ)$ とすると、$\cos\varphi=\dfrac{|1+\sqrt3\cos\theta|}{2\sqrt2}$ です。$1+\sqrt3\cos\theta$ が両端の値 $1\pm\sqrt3$ になる $\theta$ は 1 つずつ、間の値になる $\theta$ は 2 つずつです。$\cos15^\circ=\dfrac{\sqrt6+\sqrt2}4,\ \cos75^\circ=\dfrac{\sqrt6-\sqrt2}4$ から、境目の角が決まります。絶対値を付け忘れると、$75^\circ\le\varphi<90^\circ$ の本数が足りなくなります。**角の意味** 直線と平面のなす角は、直線と、その直線を平面に垂直に下ろした影とのなす角です。$\ell$ と $m$ が、$H$ に垂直な 1 つの平面の上にあるとき、2 直線のなす角は $15^\circ$ か $75^\circ$ ですが、$75^\circ$ がなす角の最大ではありません。` },

{ id: "g181", field: "平面図形", title: "どの 2 点も焦点になる配置", scope: "理系", min: 20, lv: 2, fig: "g181",
  st: R`平面上に 4 点があり、どの 3 点も一直線上にない。この 4 点からどの 2 点を選んでも、その 2 点を焦点とし、残りの 2 点をともに通る楕円が存在するのは、4 点がどのような四角形の 4 つの頂点であるときか。すべて求め、その四角形ではいつでも成り立つことと、それ以外にはないことを示せ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`2 点の選び方ごとに、「2 つの焦点からの距離の和が等しい」を 4 点の間の距離の式で書き、式どうしを引いたり足したりする`, ok: 1, why: R`楕円を式で表さなくても、定義だけで条件を書けます。出てくるのは、4 点の間の 6 つの距離だけです。同じ距離が何度も現れるので、引くと消えます。` },
    { t: R`4 点の座標を文字で置き、6 つの楕円の方程式を作って連立する`, c: "fix", why: R`楕円の軸は、焦点の選び方ごとに違う向きになります。ななめの楕円の方程式が並び、計算が重くなります。必要なのは方程式ではなく、距離の和です。` },
    { t: R`正方形、ひし形、平行四辺形などを順に調べ、性質をもつものを答えとする`, c: "nec", why: R`見当をつける役には立ちます。しかし、名前のついた図形だけを調べても、「それ以外にない」ことは示せません。` },
    { t: R`4 点は 1 つの楕円の上にあるとして、その楕円の媒介変数で 4 点を表す`, c: "trans", why: R`焦点に選んだ 2 点は、その楕円の上にはありません。しかも、楕円は 2 点の選び方ごとに違います。` } ] },
  key: { q: R`4 点を A, B, C, D とする。A と B を焦点に選んだときの条件と、C と D を焦点に選んだときの条件の 2 つだけから、いつでも言えるものは？`, opts: [
    { t: R`$AD=BC$ かつ $AC=BD$`, ok: 1, why: R`条件は $AC+BC=AD+BD$ と $AC+AD=BC+BD$ です。引くと $BC-AD=AD-BC$ となり、$AD=BC$ です。これをもとの式に戻すと、$AC=BD$ も出ます。` },
    { t: R`$AB=CD$`, c: "ground", why: R`2 つの条件の式に、AB と CD は現れません。この 2 つの長さを比べるには、別の選び方の条件が必要です。` },
    { t: R`$AC=AD$ かつ $BC=BD$`, c: "nec", why: R`こうなれば、1 つ目の条件は成り立ちます。しかし、和が等しくても、1 つずつが等しいとは限りません。` },
    { t: R`$AC+BD=AD+BC$`, c: "alg", why: R`2 つの式の、足し引きをまちがえた形です。もとの 2 つの式を並べて書き、同じ距離に印を付けて比べます。` } ] },
  calc: [
    { ren: 1, q: R`$AB=5,\ BC=6,\ CA=7$ である三角形 ABC がある。2 点 A, B を焦点とし、点 C を通る楕円の短軸の長さは？`, ans: "12", hint: R`長軸の長さは、2 つの焦点から C までの距離の和です。焦点の間の距離と合わせて、短軸の長さを求めます。`,
      traps: [["6", R`短軸の半分の長さです。求めるのは、短軸の全体の長さです。`, "alg"], ["sqrt(194)", R`$13^2+5^2$ としています。長軸の半分は、短軸の半分と、中心から焦点までの距離を 2 辺とする直角三角形の斜辺です。`, "alg"]], after: R`長軸の長さは $CA+CB=13$、焦点の間の距離は 5 です。短軸の長さは $\sqrt{13^2-5^2}=\sqrt{144}=12$ です。` },
    { ren: 1, q: R`$AB=5,\ BC=6,\ CA=7$ である三角形 ABC がある。2 点 A, B を焦点とし C を通る楕円と、2 点 A, C を焦点とし B を通る楕円の共有点の 1 つを D とする。2 点 B, C を焦点とし、点 D を通る双曲線の、2 つの頂点の間の距離は？`, ans: "2", hint: R`D について、2 つの楕円の条件を距離の式で書きます。2 つの式を引くと、どの距離が消えますか。`,
      traps: [["6", R`焦点の間の距離 BC を答えています。頂点の間の距離は、双曲線の上の点から 2 つの焦点までの距離の差です。`, "trans"], ["1", R`頂点の間の距離の半分です。距離の差 $|DB-DC|$ が、頂点の間の距離と等しくなります。`, "alg"]], after: R`楕円の条件は $DA+DB=7+6=13$ と $DA+DC=5+6=11$ です。引くと DA が消えて、$DB-DC=2$ です。双曲線の頂点の間の距離は、焦点からの距離の差と等しいので、2 です。共有点は 2 つありますが、この計算はどちらでも同じなので、答えは D の選び方によりません。` },
    { ren: 1, q: R`平面上に 2 点 A, B があり、$AB=4$ である。点 C が $\angle\mathrm{ACB}=90^\circ$ をみたしながら動くとき、2 点 A, B を焦点とし C を通る楕円の短軸の長さの最大値は？`, ans: "4", hint: R`$CA=x,\ CB=y$ とおくと、$x^2+y^2=16$ です。短軸の長さの 2 乗を、$x$ と $y$ で表します。`,
      traps: [["4sqrt(2)", R`長軸の長さの最大値です。短軸の長さは、ここから焦点の間の距離を使って求めます。`, "trans"], ["2", R`短軸の半分の長さです。求めるのは、短軸の全体の長さです。`, "alg"]], after: R`$CA=x,\ CB=y$ とおきます。短軸の長さの 2 乗は $(x+y)^2-4^2=2xy$ です。$2xy\le x^2+y^2=16$ で、等号は $x=y=2\sqrt2$ のときに成り立ちます。よって、最大値は 4 です。` } ],
  hole: { lines: [
    { t: R`4 点を A, B, C, D とする。A と B を焦点に選んだ条件は $AC+BC=AD+BD$、C と D を焦点に選んだ条件は $AC+AD=BC+BD$ である。この 2 式を引いて $AD=BC$、もとの式に戻して $AC=BD$ を得る。A と C を焦点に選んだ条件 $AB+BC=AD+CD$ と $AD=BC$ より、$AB=CD$ である。`, why: R`楕円の上の 2 点は、2 つの焦点からの距離の和が等しくなります。6 通りの選び方のうち、3 通りの条件で、3 組の等しい長さがそろいます。` },
    { t: R`三角形 ABC と三角形 BAD は、$AB=BA,\ AC=BD,\ BC=AD$ より合同である。したがって、D は、線分 AB の中点について C と対称な点である。よって、四角形 ACBD は平行四辺形である。`, bad: 1 },
    { t: R`平行四辺形 ACBD の 2 本の対角線は、AB と CD である。$AB=CD$ だから、この平行四辺形は長方形である。`, why: R`上の行を認めれば正しい行です。対角線の長さが等しい平行四辺形は、長方形です。` },
    { t: R`逆に、4 点が長方形の 4 つの頂点であるとする。4 点を X, Y, Z, W とどのように名づけても、$XZ=YW,\ XW=YZ$ であるから、$ZX+ZY=WY+WX$ である。`, why: R`長方形では、向かい合う辺の長さが等しく、2 本の対角線の長さも等しくなります。4 点を 2 点ずつに分けると、どの分け方でも、2 本の線分の長さは等しくなります。` },
    { t: R`3 点 X, Y, Z は一直線上にないので、この和は XY より大きい。よって、X と Y を焦点とし、Z と W をともに通る楕円が存在する。以上より、4 点が性質をもつのは、長方形の 4 つの頂点であるときに限る。`, why: R`楕円になるには、距離の和が、焦点の間の距離より大きいことが必要です。上の行までを認めれば、結論も正しく出ています。` } ],
    c: "case", fix: R`三角形 ABC と BAD が合同でも、D の位置は 1 つに決まりません。直線 AB について C と同じ側に、線分 AB の垂直二等分線について C と対称な点もあります。たとえば、A$(0,\ 0)$、B$(4,\ 0)$、C$(4,\ 3)$、D$(0,\ 3)$ は 1 行目の 3 つの等式をみたしますが、D は AB の中点について C と対称ではありません。同じ側の場合には、CD は AB に平行で、$CD=AB$ より、四角形 ABCD または四角形 ABDC が平行四辺形になります。$AC=BD,\ AD=BC$ から、この平行四辺形も長方形だと分かり、結論は変わりません。答案には、この場合も書く必要があります。` },
  model: [
    R`**性質を距離の式にする** 異なる 2 点 X, Y を焦点とする楕円が 2 点 Z, W をともに通るとき、楕円の定義より、$ZX+ZY=WX+WY$ である。`,
    R`4 点を A, B, C, D とする。A, B を焦点に選ぶと $AC+BC=AD+BD$ …①、C, D を焦点に選ぶと $AC+AD=BC+BD$ …②、A, C を焦点に選ぶと $AB+BC=AD+CD$ …③ である。`,
    R`①から②を引くと $BC-AD=AD-BC$ となり、$AD=BC$ …④ である。④と①より $AC=BD$ …⑤、④と③より $AB=CD$ …⑥ である。`,
    R`**4 点の位置を決める** $\overrightarrow{AB}=\vec b,\ \overrightarrow{AC}=\vec c,\ \overrightarrow{AD}=\vec d$ とおき、$\vec p=\vec c+\vec d-\vec b,\ \vec q=\vec d+\vec b-\vec c,\ \vec r=\vec b+\vec c-\vec d$ とする。`,
    R`④より $|\vec d|^2=|\vec c-\vec b|^2$ だから、$\{\vec d+(\vec c-\vec b)\}\cdot\{\vec d-(\vec c-\vec b)\}=0$、つまり $\vec p\cdot\vec q=0$ である。⑤より $|\vec c|^2=|\vec d-\vec b|^2$ だから、同じように $\vec p\cdot\vec r=0$ である。⑥より $|\vec b|^2=|\vec d-\vec c|^2$ だから、$\vec q\cdot\vec r=0$ である。`,
    R`$\vec p,\ \vec q,\ \vec r$ がどれも $\vec0$ でないとする。4 点は 1 つの平面の上にあるから、$\vec p$ に垂直な 2 つのベクトル $\vec q,\ \vec r$ は平行である。すると $\vec q\cdot\vec r\ne0$ となり、矛盾する。よって、$\vec p,\ \vec q,\ \vec r$ の少なくとも 1 つは $\vec0$ である。`,
    R`[1] $\vec r=\vec0$ のとき、$\vec d=\vec b+\vec c$ だから、四角形 ABDC は平行四辺形である。このとき $\vec p=2\vec c,\ \vec q=2\vec b$ なので、$\vec p\cdot\vec q=0$ より $\vec b\cdot\vec c=0$ となる。$\vec b,\ \vec c$ は $\vec0$ でないから、$AB\perp AC$ で、四角形 ABDC は長方形である。`,
    R`[2] $\vec p=\vec0$ のとき、$\vec b=\vec c+\vec d$ である。$\vec q=2\vec d,\ \vec r=2\vec c$ と $\vec q\cdot\vec r=0$ より、[1] と同じように、四角形 ACBD は長方形である。[3] $\vec q=\vec0$ のとき、$\vec c=\vec b+\vec d$ である。$\vec p=2\vec d,\ \vec r=2\vec b$ と $\vec p\cdot\vec r=0$ より、四角形 ABCD は長方形である。`,
    R`どの場合も、4 点は長方形の 4 つの頂点である。`,
    R`**逆の確認** 4 点が長方形の 4 つの頂点であるとする。長方形では、向かい合う辺の長さが等しく、2 本の対角線の長さも等しい。したがって、4 点から選んだ 2 点を X, Y、残りの 2 点を Z, W とすると、$XZ=YW,\ XW=YZ$ が成り立ち、$ZX+ZY=WY+WX$ である。`,
    R`3 点 X, Y, Z は一直線上にないから、$ZX+ZY>XY$ である。よって、2 点 X, Y からの距離の和が $ZX+ZY$ である点の軌跡は、X, Y を焦点とする楕円で、Z と W をともに通る。X, Y の選び方によらないから、4 点は問題の性質をもつ。`,
    R`以上より、4 点が問題の性質をもつのは、**長方形（正方形をふくむ）の 4 つの頂点であるとき**であり、それ以外にはない。` ],
  note: R`「長方形」とだけ書いた答案は、答えが合っていても、ほとんど点になりません。答案では、次の 4 つを見ます。**3 組の等しい長さ**：距離の和の条件から、$AB=CD,\ AC=BD,\ AD=BC$ を正しく出していること。**平面上であること**：空間には、向かい合う辺の長さが 3 組とも等しい四面体があります。模範答案では、$\vec p,\ \vec q,\ \vec r$ のどれかが $\vec0$ だと言う所で使っています。**4 点の並び方**：1 点がほかの 3 点のつくる三角形の内部にある場合や、頂点の順が ABCD でない場合を落とさないこと。模範答案は、どの並び方もまとめて調べています。**逆の確かめ**：長方形なら、どの 2 点を選んでも距離の和が等しく、その和が焦点の間の距離より大きいこと。**ほかの道** 次の書き方でも満点です。合同な三角形なら、D が直線 AB について C と反対側にある場合と、同じ側にある場合の両方を調べます。座標なら、A$(-k,\ 0)$、B$(k,\ 0)$ とおき、$AC=BD,\ AD=BC$ から D の位置を 2 通りにしぼり、$AB=CD$ で決めます。四角形の性質なら、先に、D が三角形 ABC の内部にあると $AD+BD<AC+BC$ となって条件に合わないことを書きます。ほかの点でも同じです。へこみのない四角形と分かれば、頂点の順に名前を付け直し、向かい合う辺と対角線の長さから長方形と決まります。「正方形をふくむ」と書かなくても減点しません。` }
  );
}
