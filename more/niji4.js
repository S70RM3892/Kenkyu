/* 図形の性質・数と式（g35, r36） */
{
  const { make, seg, path, poly, dot, txt, f } = FIGS.kit;
  const RAD = Math.PI / 180;
  /* 図の下の 1 行。| で区切った所だけで折り返す */
  const nb = s => s.split("|").map(t => t.replace(/ /g, "\u00a0").replace(/([ぁ-ん一-龥])(?=[ぁ-ん一-龥])/g, "$1\u2060")).join("\u200b");

  /* g35: 直径 10 の半円の上を、長さ 6 の弦 CD がすべる。t は OD と OB のなす角 */
  FIGS.g35 = host => {
    const G = 2 * Math.asin(.6), ix = (a, b, c, d) => { const u = [b[0] - a[0], b[1] - a[1]], v = [d[0] - c[0], d[1] - c[1]], s = ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]); return [a[0] + s * u[0], a[1] + s * u[1]]; };
    const get = st => { const t = st.t * RAD, on = q => [5 * Math.cos(q), 5 * Math.sin(q)], A = [-5, 0], B = [5, 0], C = on(t + G), D = on(t), P = ix(A, D, B, C), Q = ix(A, C, B, D); return { A, B, C, D, P, Q, K: [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2] }; };
    const len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), unit = w => Math.min((w - 20) / 17.6, 30);
    return make(host, { id: "g35", label: "ABを直径とする半円と、その上をすべる長さ一定の弦CD。ADとBCの交点P、三角形PCDの外接円とその中心K", h: w => Math.round(10.2 * unit(w) + 44), state: { t: 30, m: 0 },
      controls: [{ id: "t", label: "弦 CD の位置", min: 8, max: 98, step: 1, fmt: v => v + "°" }, { type: "choice", id: "m", label: "かく線", options: [[0, "もとの図"], [1, "AC と BD を延ばす"]] }],
      draw(x, w, h, st, c) {
        const u = unit(w), T = p => [w / 2 + u * p[0], h - 26 - u * p[1]], g = get(st), q = Object.fromEntries(Object.entries(g).map(([k, p]) => [k, T(p)])), H = T([g.P[0], 0]);
        const arc = []; for (let i = 0; i <= 90; i++) arc.push(T([5 * Math.cos(2 * i * RAD), 5 * Math.sin(2 * i * RAD)]));
        path(x, arc, c.ink, 2); seg(x, q.A, q.B, c.ink, 2);
        x.beginPath(); x.arc(q.K[0], q.K[1], u * len(g.K, g.P), 0, 7); x.strokeStyle = c.red; x.lineWidth = 2.4; x.stroke();
        if (st.m) { seg(x, q.A, q.Q, c.sub, 1.8); seg(x, q.B, q.Q, c.sub, 1.8); }
        seg(x, q.A, q.D, c.noki, 2); seg(x, q.B, q.C, c.noki, 2); seg(x, q.C, q.D, c.ink, 3.4);
        seg(x, st.m ? q.Q : q.K, H, c.red, 1.6, [5, 4]);
        const name = (s, p, dx, dy, col = c.ink) => txt(x, s, [p[0] + dx, p[1] + dy], col, { a: "center", b: 1, s: 15, halo: c.paper });
        for (const k of ["C", "D", "P", "K"].concat(st.m ? ["Q"] : [])) dot(x, q[k], 4.5, k === "K" || k === "Q" ? c.red : c.ink, c.paper);
        name("A", q.A, -4, 14); name("B", q.B, 4, 14); { const low = u * g.P[1] < 24, e = g.P[0] > 0 ? -1 : 1; name("P", q.P, low ? 15 * e : 0, low ? -2 : 17); } name("K", q.K, 14, -3, c.red); if (st.m) name("Q", q.Q, 14, -4, c.red);
        name("C", q.C, -14, st.t + 73.7 > 90 ? -2 : -11); name("D", q.D, 14, st.t < 90 ? -2 : -11);
      },
      read(st) { const g = get(st); return nb(`PC = ${f(len(g.P, g.C), 2)}、|PD = ${f(len(g.P, g.D), 2)}`); } });
  };
  FIG_TASKS.g35 = ["弦 CD を端から端まで動かす。PC と PD は変わる。大きさが変わらないように見えるものは、どれか", "「AC と BD を延ばす」に切りかえ、直角になる角を 2 か所探す。赤い円の直径は、どの線分か"];

  /* r36: a を決めると、残りの 2 数が決まる。正の数と負の数の絶対値を、横に並べて比べる */
  FIGS.r36 = host => {
    const get = st => { const a = Math.round(st.a * 20) / 20, r = Math.sqrt(12 - 3 * a * a), v = [a, (r - a) / 2, (-r - a) / 2]; return { v, same: Math.abs(Math.abs(a) - 1) < 1e-9 || Math.abs(Math.abs(a) - 2) < 1e-9 }; };
    const N = ["a", "b", "c"];
    return make(host, { id: "r36", label: "数直線の上の3つの数a, b, cと、正の数の絶対値、負の数の絶対値をそれぞれつないだ帯", h: 222, state: { a: .5 },
      controls: [{ id: "a", label: "a", min: -2, max: 2, step: .05, fmt: v => f(v, 2) }],
      draw(x, w, h, st, c) {
        const { v } = get(st), U = Math.min((w - 48) / 4.2, 130), X = t => w / 2 + U * t, y = 62, col = [c.red, c.noki, c.ink];
        seg(x, [X(-2.1), y], [X(2.1), y], c.sub, 1.5);
        for (let n = -2; n <= 2; n++) { seg(x, [X(n), y - 5], [X(n), y + 5], c.sub, 1); txt(x, String(n).replace("-", "−"), [X(n), y + 18], c.sub, { a: "center", s: 12 }); }
        v.forEach((t, i) => { const up = v.some((s, j) => j < i && Math.abs(s - t) * U < 16); dot(x, [X(t), y], 6, col[i], c.paper); txt(x, N[i], [X(t), y - (up ? 36 : 18)], col[i], { a: "center", b: 1, s: 15, halo: c.paper }); });
        const L = X(-2.1) + 4, V = Math.min((w - 48) / 2.2, 230), row = (s, ok, yy) => { txt(x, s, [L, yy - 22], c.sub, { s: 12.5 }); let p = L; v.forEach((t, i) => { if (!ok(t) || Math.abs(t) < 1e-9) return; const e = p + V * Math.abs(t); seg(x, [p + 1, yy], [e - 1, yy], col[i], 10); if (e - p > 26) txt(x, `|${N[i]}|`, [(p + e) / 2, yy + 16], col[i], { a: "center", b: 1, s: 13 }); p = e; }); };
        x.lineCap = "butt"; row("正の数の絶対値", t => t > 0, 130); row("負の数の絶対値", t => t < 0, 194); x.lineCap = "round";
      },
      read(st) { const { v, same } = get(st), s = v.map((t, i) => `${N[i]} = ${f(t)}`).join("、|"); return nb(same ? `${s}|　同じ数があるので、条件をみたさない` : `${s}|　|絶対値の和 ${f(v.reduce((p, t) => p + Math.abs(t), 0))}`); } });
  };
  FIG_TASKS.r36 = ["a を −2 から 2 まで動かす。a, b, c が左から並ぶ順は、いつも同じか", "絶対値の和が 3.6 より小さくなる a と、3.9 より大きくなる a を探す。3 つの数の散らばり方は、どう違うか"];

  PROBLEMS.push(
{ id: "g35", field: "平面図形", title: "半円をすべる弦と円の大きさ", scope: "文理共通", min: 25, lv: 2, fig: "g35",
  st: R`長さ 10 の線分 AB を直径とする半円がある。長さ 6 の弦 CD の両端が、弧の上を、A, C, D, B の順を保って動く（C は A と、D は B と異なる）。線分 AD と BC の交点を P、三角形 PCD の外接円の中心を K とする。　(1)　この外接円の半径は一定であることを示し、その値を求めよ。　(2)　直線 KP は、つねに直線 AB に垂直であることを示せ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`直線 AC と直線 BD の交点 Q をとり、直径 AB から出る 2 つの直角を使って、C, D, P, Q を通る円を考える`, ok: 1, why: R`直径があるので、$\angle ACB=\angle ADB=90^\circ$ です。AC と BD を延ばすと、$\angle QCP$ と $\angle QDP$ も直角になり、三角形 PCD の外接円の直径が PQ だとわかります。(1) にも (2) にも使えます。` },
    { t: R`AB の中点を原点とする座標をとり、C と D を角で表して、P と K の座標を計算する`, c: "fix", why: R`間違いではありませんが、遠回りです。P は 2 直線の交点、K は 2 本の垂直二等分線の交点なので、式が長くなります。直径から出る直角を先に使うと、計算はほとんど要りません。` },
    { t: R`弦 CD が AB に平行なときの半径を求め、その値を答えとする`, c: "ground", why: R`値の見当はつきます。しかし、ほかの位置でも同じ値になることが、示すべき内容です。1 つの位置の計算は、その理由になりません。` },
    { t: R`三角形 PCD と三角形 PAB が相似で、相似比が $6:10$ で一定だから、外接円の半径も一定であると結論する`, c: "ground", why: R`相似であることと、相似比が一定であることは正しい。しかし、三角形 PAB の形も動くので、その外接円の半径が一定であることを、別に示す必要があります。` } ] },
  key: { q: R`AB の中点を O とし、直線 AC と直線 BD の交点を Q とする。$\angle COD=2\delta$ とおくと、$\angle CKD$ は？`, opts: [
    { t: R`$180^\circ-2\delta$`, ok: 1, why: R`$\angle CAD=\dfrac12\angle COD=\delta$ なので、直角三角形 QAD で $\angle CQD=90^\circ-\delta$ です。K は C, D, Q を通る円の中心なので、$\angle CKD$ はその 2 倍です。` },
    { t: R`$2\delta$`, c: "trans", why: R`どちらも弦 CD を見こむ中心角ですが、円が違います。半径が違えば、同じ長さの弦でも中心角は変わります。` },
    { t: R`$90^\circ-\delta$`, c: "trans", why: R`それは円周角 $\angle CQD$ の大きさです。中心角 $\angle CKD$ は、その 2 倍です。` },
    { t: R`$180^\circ-\delta$`, c: "alg", why: R`$2(90^\circ-\delta)$ のかっこを外すとき、2 は $\delta$ にもかけます。` } ] },
  calc: [
    { ren: 1, q: R`四角形 EFGH で、$\angle EFG=\angle EHG=90^\circ,\ \angle FEH=60^\circ,\ FH=6$ である。対角線 EG の長さは？`, ans: "4*sqrt(3)", hint: R`4 点 E, F, G, H は 1 つの円の上にあります。EG はその円のどんな線分で、FH はその円の何ですか。`,
      traps: [["2*sqrt(3)", R`それは円の半径です。EG は直径です。`, "trans"], ["12", R`$\dfrac6{\cos60^\circ}$ としていませんか。三角形 EFH の外接円の直径は $\dfrac{FH}{\sin\angle FEH}$ です。`, "alg"], ["6", R`$EG=FH$ となるのは、FH も直径のときです。$\angle FEH$ は直角ではないので、FH は直径ではありません。`, "ground"]], after: R`EG を直径とする円の上に F と H があります。弦 FH を見こむ円周角が $60^\circ$ なので、直径は $\dfrac6{\sin60^\circ}=4\sqrt3$ です。` },
    { q: R`三角形 PCD の外接円の半径は？`, ans: "15/4", hint: R`弦 CD の中点を M とします。直角三角形 COM と直角三角形 KCM は相似です。`,
      traps: [["15/2", R`それは直径 PQ の長さです。半径はその半分です。`, "trans"], ["5", R`$\angle CKD=\angle COD$ としていませんか。円が違うので、中心角も違います。$\angle CKD=180^\circ-\angle COD$ です。`, "trans"], ["3", R`CD を直径と見ています。$\angle CPD$ は直角ではないので、CD は直径ではありません。直角なのは $\angle QCP$ と $\angle QDP$ です。`, "ground"]], after: R`$CM=3,\ OC=5$ より $OM=4$ です。$KC:CO=CM:OM=3:4$ なので、$KC=5\times\dfrac34=\dfrac{15}4$ です。` } ],
  hole: { lines: [
    { t: R`AB は直径だから、$\angle ACB=\angle ADB=90^\circ$ である。$\angle CBD$ は直角三角形 PBD の鋭角だから、BC に垂直な直線 AC と、直線 BD は平行でない。この 2 直線の交点を Q とすると、$\angle QCP=\angle QDP=90^\circ$ である。よって、C, D は線分 PQ を直径とする円の上にあり、この円が三角形 PCD の外接円である。`, why: R`直角を見こむ点は、その線分を直径とする円の上にあります。K は PQ の中点です。` },
    { t: R`AB の中点を O とする。$\angle CAD=\dfrac12\angle COD$ だから、直角三角形 QAD で、$\angle CQD=90^\circ-\dfrac12\angle COD$ である。`, why: R`弧 CD に対する円周角と中心角の関係です。$\angle ADQ=90^\circ$ なので、三角形 QAD の残りの 2 つの角の和は $90^\circ$ です。` },
    { t: R`三角形 OCD の 3 辺の長さは 5, 5, 6 で、弦 CD の位置によらない。よって、$\angle COD$ は一定で、$\angle CQD$ も一定である。`, why: R`3 辺の長さが決まれば、三角形の角はすべて決まります。` },
    { t: R`$CD=6$ と $\angle CQD$ が一定だから、三角形 QCD は、弦 CD の位置によらず、すべて合同である。よって、この三角形の外接円の直径 PQ の長さも一定である。`, bad: 1 },
    { t: R`そこで、CD と AB が平行なときの PQ を求める。CD と AB の距離は $\sqrt{5^2-3^2}=4$、$CD:AB=3:5$ だから、直線 AB から Q までの距離は 10、P までの距離は $\dfrac52$ である。よって、$PQ=10-\dfrac52=\dfrac{15}2$ で、求める半径は $\dfrac{15}4$ である。`, why: R`PQ が一定だとわかっていれば、計算しやすい位置で求めてかまいません。平行なときは図が左右対称で、Q も P も、AB の垂直二等分線の上にあります。` },
    { t: R`また、三角形 QAB で、$AD\perp QB,\ BC\perp QA$ だから、AD と BC の交点 P はこの三角形の垂心である。よって、$QP\perp AB$ である。K は線分 PQ の中点だから、直線 KP は AB に垂直である。`, why: R`三角形の 3 本の垂線は 1 点で交わります。2 本の交点が P なので、Q から AB に下ろした垂線も P を通ります。` } ],
    c: "ground", fix: R`1 つの辺と、それに向かい合う角が等しいだけでは、三角形は合同になりません。Q は円の上を動き、QC と QD の長さは変わります。変わらないのは、C, D, Q を通る円の大きさです。理由は中心 K で書きます。$KC=KD,$ $CD=6$ で、$\angle CKD=2\angle CQD$ は一定です。二等辺三角形 KCD は、底辺と頂角が決まるので、すべて合同です。だから、半径 KC は一定です。` },
  model: [
    R`AB の中点を O、弦 CD の中点を M とする。$OC=OD=5,\ CM=3$ だから、$OM\perp CD,$ $OM=\sqrt{5^2-3^2}=4$ である。$\angle COM=\angle DOM=\delta$ とおくと、$\angle COD=2\delta$ である。`,
    R`**点 Q をとる** AB は直径だから、$\angle ACB=\angle ADB=90^\circ$ …① である。直角三角形 ABC, ABD で、$\angle CAB$ と $\angle DBA$ は鋭角である。また、円周角と中心角の関係より $\angle CAB+\angle DBA=\dfrac12\angle COB+\dfrac12\angle DOA=\dfrac12(180^\circ+2\delta)=90^\circ+\delta$ である。`,
    R`$0^\circ<\delta<90^\circ$ より、この和は $180^\circ$ より小さい。よって、半直線 AC と半直線 BD は 1 点で交わる。この点を Q とすると、$\angle AQB=180^\circ-(90^\circ+\delta)=90^\circ-\delta$ …② である。三角形 QAB は鋭角三角形で、①より C, D は B, A から向かい合う辺に下ろした垂線の足だから、それぞれ辺 QA, QB の両端でない点である。`,
    R`**(1)** P は線分 BC, AD の上にあるから、①より $\angle QCP=\angle QDP=90^\circ$ である。よって、C と D は線分 PQ を直径とする円の上にある。この円は P, C, D を通るから、三角形 PCD の外接円であり、K は線分 PQ の中点である。`,
    R`②の $\angle CQD=\angle AQB=90^\circ-\delta$ は、この円の弧 CD に対する円周角で、鋭角である。よって $\angle CKD=2\angle CQD=180^\circ-2\delta$ である。$KC=KD$ で M は CD の中点だから、$KM\perp CD,$ $\angle CKM=90^\circ-\delta$ である。`,
    R`直角三角形 COM で、$\angle OCM=90^\circ-\delta$ である。したがって、$\angle KMC=\angle CMO=90^\circ,$ $\angle CKM=\angle OCM$ だから、三角形 KCM と三角形 COM は相似である。よって $KC:CO=CM:OM=3:4$ となり、$KC=5\times\dfrac34=\dfrac{15}4$ である。`,
    R`これは弦 CD の位置によらない。ゆえに、三角形 PCD の外接円の半径は一定で、その値は $\dfrac{15}4$ である。`,
    R`**(2)** ①より、三角形 QAB で $AD\perp QB,\ BC\perp QA$ である。AD と BC の交点 P は三角形 QAB の垂心だから、直線 QP は AB に垂直である。(1) より K は線分 PQ の中点だから、直線 KP は直線 QP と一致する。よって、直線 KP は、弦 CD の位置によらず、直線 AB に垂直である。` ],
  note: R`採点で見るのは 3 つです。(1) で、弦がどこにあっても半径が同じになる理由、(2) で、K が線分 PQ の中点である理由と、$QP\perp AB$ の理由です。弦が AB に平行なときの値を求めただけでは、(1) を示したことになりません。(1) は、Q を使わない道も満点です。$\angle PDB=90^\circ$ で、$\angle PBD=\angle CBD=\dfrac12\angle COD=\delta$ なので、三角形 PBD の外角 $\angle CPD$ は $90^\circ+\delta$ で一定です。正弦定理から、半径は $\dfrac6{2\sin(90^\circ+\delta)}=\dfrac3{\cos\delta}=\dfrac{15}4$ となります。(2) は、座標をとって P と K の $x$ 座標が等しいことを計算で示しても満点です。その場合は、弦の位置を文字でおいて計算します。` },

{ id: "r36", field: "式と論証", title: "どの組でも同じ値になる数", scope: "文理共通", min: 25, lv: 2, fig: "r36",
  st: R`どの 2 つも異なる 3 つの実数 $a,\ b,\ c$ が、$\mathord{a^2+ab+b^2=3},$ $\mathord{b^2+bc+c^2=3},$ $\mathord{c^2+ca+a^2=3}$ をみたしながら動く。　(1)　$\mathord{a+b+c}$ の値を求めよ。　(2)　$|a|+|b|+|c|$ のとりうる値の範囲を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`2 つの等式の差をとり、因数分解する`, ok: 1, why: R`差をとると定数の 3 が消えます。左辺は 1 つの文字で整理すると積の形になり、「どの 2 つも異なる」という条件が使えます。` },
    { t: R`$a^2+ab+b^2=3$ を $a$ について解き、$a$ を $b$ で表す`, c: "fix", why: R`根号と $\pm$ が出て、残りの式に入れると長くなります。3 つの式は同じ形なので、その形を生かすほうが先です。` },
    { t: R`3 つの等式をすべて足し、$2(a^2+b^2+c^2)+(ab+bc+ca)=9$ だけを使って進める`, c: "nec", why: R`正しい式ですが、3 つの条件が 1 つに減っています。この式だけでは、$a+b+c$ の値は決まりません。「どの 2 つも異なる」も使えていません。` },
    { t: R`条件をみたす $a,\ b,\ c$ を 1 組見つけ、その値から (1) と (2) に答える`, c: "ground", why: R`見当をつける助けにはなります。しかし、ほかの組でも $a+b+c$ が同じ値になる理由が要ります。(2) は範囲を問うので、1 組では答えられません。` } ] },
  key: { q: R`(1) から $a+b+c=0$ である。このとき、$|a|+|b|+|c|$ について、つねに言えることは？`, opts: [
    { t: R`$|a|,\ |b|,\ |c|$ のうち最も大きいものの 2 倍に等しい`, ok: 1, why: R`正の数の和と、負の数の絶対値の和は等しくなります。3 つの数なので、どちらかの側には数が 1 つだけあり、その絶対値が最も大きくなります。` },
    { t: R`$a,\ b,\ c$ のうち最も大きい数の 2 倍に等しい`, c: "case", why: R`正の数が 1 つだけなら正しい。正の数が 2 つ、負の数が 1 つのときは、負の数の絶対値がいちばん大きくなります。` },
    { t: R`$|a+b+c|$ に等しいので、0 である`, c: "alg", why: R`$|a|+|b|+|c|$ と $|a+b+c|$ が等しくなるのは、符号が異なる数がまざっていないときです。3 つの数がすべて 0 でなければ、$|a|+|b|+|c|$ は正です。` },
    { t: R`$\sqrt{a^2+b^2+c^2}$ に等しい`, c: "alg", why: R`2 乗すると、$(|a|+|b|+|c|)^2$ には $2|ab|+2|bc|+2|ca|$ も出ます。2 乗の和の平方根とは、一般に違う数です。` } ] },
  calc: [
    { ren: 1, q: R`実数 $x,\ y,\ z$ が $x+y+z=0$ をみたし、どれも 5 以下であるとき、$|x|+|y|+|z|$ の最大値は？`, ans: "20", hint: R`和が 0 なので、$|x|+|y|+|z|$ は、絶対値が最も大きい数の絶対値の 2 倍です。その絶対値は、どこまで大きくなれますか。`,
      traps: [["10", R`絶対値も 5 以下と決めています。5 以下なのは数そのものなので、負の数の絶対値は 5 をこえられます。`, "case"], ["15", R`3 つの絶対値をどれも 5 としていませんか。5 と $-5$ だけでは、3 つの数の和が 0 になりません。`, "eq"]], after: R`$x\le5,\ y\le5$ より $z=-(x+y)\ge-10$ で、ほかの数も同じです。よって、どの数の絶対値も 10 以下で、和は 20 以下です。$x=y=5,\ z=-10$ のとき、20 になります。` },
    { q: R`$a=\sqrt2$ のとき、$|a|+|b|+|c|$ の値は？`, ans: "sqrt(2)+sqrt(6)", hint: R`$b$ と $c$ は、どちらも $t^2+\sqrt2\,t+2=3$ をみたす数 $t$ です。`,
      traps: [["0", R`$a+b+c$ の値です。$b$ と $c$ の一方は負なので、絶対値をつけて足します。`, "trans"], ["sqrt(6)", R`それは $|b|+|c|$ の値です。$|a|=\sqrt2$ も足します。`, "trans"], ["2*sqrt(2)", R`$a$ の絶対値が最も大きいと決めています。残りの 2 つを求めると、$\dfrac{-\sqrt2-\sqrt6}2$ の絶対値のほうが大きくなります。`, "case"]], after: R`$t^2+\sqrt2\,t-1=0$ より、残りの 2 つは $\dfrac{-\sqrt2+\sqrt6}2$ と $\dfrac{-\sqrt2-\sqrt6}2$ です。絶対値が最も大きいのは後のほうで、和はその絶対値の 2 倍の $\sqrt2+\sqrt6$ です。` },
    { q: R`(2) で求める範囲の、両端の値を 2 つとも答えよ。（端が範囲に入るかどうかは、紙の答案に書く。）`, ans: ["2*sqrt(3)", "4"], hint: R`絶対値が最も大きい数を $c$ とし、$c^2=(a+b)^2$ を $a^2+ab+b^2=3$ と見比べます。$ab$ の符号と、$a\ne b$ を使います。`,
      traps: [[["sqrt(3)", "2"], R`それは、絶対値が最も大きい数の絶対値の範囲の両端です。3 つの絶対値の和は、その 2 倍です。`, "trans"], [["2*sqrt(3)", "3*sqrt(2)"], R`$a^2+b^2+c^2=6$ と $(|a|+|b|+|c|)^2\le3(a^2+b^2+c^2)$ から出る値でしょうか。等号は $|a|=|b|=|c|$ のときで、和が 0 の 3 つの数では成り立ちません。`, "eq"], [["0", "4"], R`$c^2<4$ だけを使っていませんか。$|c|$ が最も大きいことから、$c^2$ には下からの制限もつきます。`, "case"]], after: R`$c^2=3+ab$ です。$|c|$ が最も大きいとき $a$ と $b$ は異符号でないので、$c^2\ge3$ です。$a\ne b$ からは $c^2<4$ が出ます。和は $2|c|$ なので、両端は $2\sqrt3$ と $4$ です。端が入るかどうかは、その値になる $a,\ b,\ c$ があるかで決めます。` } ],
  hole: { lines: [
    { t: R`はじめの 2 つの等式の差をとると、$a^2-c^2+ab-bc=0$、すなわち $(a-c)(a+b+c)=0$ となる。$a\ne c$ だから、$a+b+c=0$ である。`, why: R`$b$ で整理すると $(a-c)b+(a+c)(a-c)$ で、共通因数 $a-c$ が出ます。` },
    { t: R`和が 0 で、どの 2 つも異なるから、$a,\ b,\ c$ には正の数も負の数もある。残りの 1 つは、0 以上か 0 以下である。名前を入れかえても、全体の符号を変えても、条件と $|a|+|b|+|c|$ は変わらないから、$a\ge0,\ b\ge0,\ c<0$ としてよい。このとき $|a|+|b|+|c|=a+b-c=-2c$ である。`, why: R`残りの 1 つが 0 以下のときは、3 つの数の符号をすべて変えると、この形になります。` },
    { t: R`$c=-(a+b)$ だから、$c^2=a^2+2ab+b^2=3+ab$ …① である。$ab\ge0$ より、$c^2\ge3$ …② である。`, why: R`$a^2+ab+b^2=3$ を使って、$c^2$ を $ab$ だけの式にしています。` },
    { t: R`$a\ne b$ だから、$(a+b)^2-4ab=(a-b)^2>0$ である。①より $c^2>4ab=4(c^2-3)$ となるから、$c^2<4$ である。`, why: R`$ab=c^2-3$ を入れると、$c^2$ だけの 1 次不等式になります。` },
    { t: R`②で等号が成り立つとすると、$ab=0$ である。$a=0$ ならば、$b^2=3$ と $c^2=3$ から $b=c$ となり、$b$ と $c$ が異なることに反する。$b=0$ のときも同じである。よって、$c^2>3$ である。`, bad: 1 },
    { t: R`以上より $\sqrt3<-c<2$ である。逆に、$\sqrt3<s<2$ をみたす $s$ に対して、$a,\ b$ を $\dfrac{s\pm\sqrt{12-3s^2}}2$、$c=-s$ とすると、条件をみたし、$|a|+|b|+|c|=2s$ となる。よって、求める範囲は $2\sqrt3<|a|+|b|+|c|<4$ である。`, why: R`$a+b=s,\ ab=s^2-3$ となるので、$a^2+ab+b^2=s^2-(s^2-3)=3$ です。逆の確かめ方は正しく、前の行で外した端の値が、そのまま残っています。` } ],
    c: "case", fix: R`$b^2=c^2$ から言えるのは、$b=c$ または $b=-c$ です。$a=0,\ b=\sqrt3,\ c=-\sqrt3$ はどの 2 つも異なり、3 つの等式もみたします。このとき②の等号が成り立ち、$|a|+|b|+|c|=2\sqrt3$ です。正しい範囲は $2\sqrt3\le|a|+|b|+|c|<4$ です。` },
  model: [
    R`**(1)** $a^2+ab+b^2=b^2+bc+c^2$ より、$a^2-c^2+b(a-c)=0$、すなわち $(a-c)(a+b+c)=0$ である。$a\ne c$ だから、$a+b+c=0$ である。`,
    R`**(2)** $S=|a|+|b|+|c|$ とおく。$a,\ b,\ c$ がすべて 0 以上、またはすべて 0 以下だとすると、和が 0 だから $a=b=c=0$ となり、どの 2 つも異なることに反する。よって、$a,\ b,\ c$ には正の数も負の数もある。`,
    R`残りの 1 つは、0 以上か 0 以下である。$a,\ b,\ c$ をそれぞれ $-a,\ -b,\ -c$ にかえても、また、$a,\ b,\ c$ の名前を入れかえても、条件と $S$ は変わらない。よって、$a\ge0,\ b\ge0,\ c<0$ としてよい。このとき、$a+b=-c$ だから、$S=a+b-c=-2c$ …① である。`,
    R`$c=-(a+b)$ と $a^2+ab+b^2=3$ から、$c^2=a^2+2ab+b^2=3+ab$ …② となる。$ab\ge0$ だから、$c^2\ge3$ である。`,
    R`また、$a\ne b$ だから、$(a+b)^2-4ab=(a-b)^2>0$ である。$(a+b)^2=c^2$ と、②から出る $ab=c^2-3$ を入れると、$c^2-4(c^2-3)>0$ となり、$c^2<4$ である。`,
    R`$c<0$ だから、$\sqrt3\le-c<2$ である。①より、$2\sqrt3\le S<4$ …③ となる。`,
    R`**逆の確認** ③の範囲のどの値も、実際にとることを示す。$k$ を $2\sqrt3\le k<4$ をみたす実数とし、$s=\dfrac k2$ とおく。$3\le s^2<4$ だから、$12-3s^2>0$ である。そこで、$a=\dfrac{s+\sqrt{12-3s^2}}2,$ $\ b=\dfrac{s-\sqrt{12-3s^2}}2,$ $\ c=-s$ とおく。$a,\ b$ は、和が $s$、差 $a-b$ が $\sqrt{12-3s^2}$ となる 2 数である。`,
    R`$a>b,\ a>0$ である。また、$a+b=s,$ $\ ab=\dfrac{s^2-(12-3s^2)}4=s^2-3\ge0$ だから、$b\ge0$ である。$c<0$ と合わせて、どの 2 つも異なる。`,
    R`$a^2+ab+b^2=(a+b)^2-ab=s^2-(s^2-3)=3$ である。$c=-(a+b)$ だから、$b^2+bc+c^2=b^2-b(a+b)+(a+b)^2=a^2+ab+b^2=3$ であり、同じように $c^2+ca+a^2=3$ である。よって条件をみたし、$S=a+b-c=2s=k$ となる。`,
    R`したがって、③の範囲のすべての値をとる。求める範囲は $2\sqrt3\le|a|+|b|+|c|<4$ である。` ],
  note: R`採点で見るのは 3 つです。(1) で $a\ne c$ を使って割ったこと、(2) で両端の扱い（$2\sqrt3$ は入り、4 は入らない）とその理由、間の値をすべてとることの確認です。端は、等号が成り立つときの 3 数を書いて決めます。$c^2=3$ なら $0,\ \sqrt3,\ -\sqrt3$ で条件に合い、$c^2=4$ なら $1,\ 1,\ -2$ で同じ数が出ます。3 次方程式を使う道も満点です。$a+b+c=0$ から $ab+bc+ca=-3$ となるので、$a,\ b,\ c$ は、$k=abc$ とすると $t^3-3t=k$ の異なる 3 つの実数解です。$y=t^3-3t$ のグラフと直線 $y=k$ が 3 点で交わるのは $-2<k<2$ のときで、絶対値が最も大きい解の絶対値は $\sqrt3$ 以上 2 未満の値をすべてとります。逆に、この 3 解が条件をみたすことも書きます。` }
  );
}
