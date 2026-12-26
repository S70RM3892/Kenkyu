/* 化学（理論化学）。形は tools/BRIEF-kyoka.md。計算の段の sig は求める有効数字のけた数、ans は丸める前の値、c はけたと単位の間違いにつける原因。
   先に kyoka/core.js、figs.js と、R（String.raw）を読む。数値の判定は kyoka/num.js */
{ const { make, seg, path, dot, txt, f, plot } = FIGS.kit, bis = (fn, a, b) => { const s = fn(a) > 0; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (fn(m) > 0 === s) a = m; else b = m; } return (a + b) / 2; };
  /* 1.8×10^-5 の形。^ は 1 文字ずつ上付きになる */
  const sci = v => { const [m, e] = v.toExponential(1).split("e"); return m + "×10" + String(+e).replace("-", "−").replace(/./g, "^$&"); };
  /* 図の下の値。1 つの項目の途中（「水蒸気」の中や、値と単位の間）では改行させない */
  const row = (...a) => a.map(t => t.replace(/ /g, "\u00a0").replace(/([ぁ-ヿ一-鿿])(?=[ぁ-ヿ一-鿿])/g, "$1\u2060")).join("　");
  /* 図を置く紙の色と、容器の中の色。色のついた枠（.panel）に置かれたら入れかえる */
  const tone = (x, c) => x.canvas.closest(".panel") ? [c.wash, c.paper] : [c.paper, c.wash];
  /* 0〜1 に散らばった点の並び。粒の位置に使う */
  const spot = i => [(.5 + i * .754877666) % 1, (.5 + i * .569840291) % 1];

  /* 図 h1：塩化カルシウムとアンモニアの固体と気体が入った容器。固体を加えていき、圧力の線を加えた所までかく */
  /* 答えが出ないように、はじめの量と容積を問題と変えてある（CaCl₂·8NH₃ 0.12 mol、8.3 L） */
  { const U = 3e5, G1 = .26, G2 = .15, ZM = .3, NAME = { 8: "CaCl₂·8NH₃", 4: "CaCl₂·4NH₃", 2: "CaCl₂·2NH₃" };
    const at = (k, z) => { const ca = .12 + z, all = .96 + k * z, g = all - G1 >= 4 * ca - 1e-9 ? G1 : Math.max(G2, all - 4 * ca), d = all - g - 4 * ca, n8 = Math.max(0, d / 4), n2 = Math.max(0, -d / 2); return { g, p: g * U, 8: n8, 2: n2, 4: ca - n8 - n2 }; };
    FIGS.h1 = host => make(host, { id: "h1", label: "アンモニアと 3 種類の固体が入った容器、それぞれの物質量、加えた固体の量と圧力のグラフ", h: 372, state: { z: 0, k: 2 },
      controls: [{ id: "z", label: "加える量", min: 0, max: ZM, step: .01, fmt: v => v.toFixed(2) + " mol" }, { type: "choice", id: "k", label: "加える固体", options: [[2, NAME[2]], [4, NAME[4]]] }],
      draw(x, w, h, st, c) { const q = at(st.k, st.z), [G, I] = tone(x, c), top = 30, H = 142, bot = top + H, W = Math.max(104, Math.min(210, w * .32)), L = 8, FILL = { 8: c.noki, 4: c.sub, 2: c.red };
        x.fillStyle = I; x.fillRect(L, top, W, H); let y = bot; for (const k of [4, 8, 2]) { const d = q[k] * 130; if (d < .05) continue; x.fillStyle = FILL[k]; x.fillRect(L, y - d, W, d); y -= d; } x.strokeStyle = c.ink; x.lineWidth = 2; x.strokeRect(L, top, W, H);
        for (let i = 0; i < Math.round(q.g / .01); i++) { const [a, b] = spot(i); dot(x, [L + 8 + a * (W - 16), top + 8 + b * (H - 72)], 3, I, c.noki); } txt(x, `圧力 ${sci(q.p)} Pa`, [L, 14], c.ink, { b: 1 }); txt(x, "1 粒 0.01 mol", [w - 6, 14], c.sub, { s: 12, a: "right" });
        const X = L + W + 14, B = w - X - 8, bar = (i, name, v, fill, col) => { const Y = top + 6 + i * 36, len = v / .4 * B; txt(x, name, [X, Y], v > 1e-6 ? c.ink : c.sub, { s: 12 }); txt(x, v > 1e-6 ? f(v, 3) + " mol" : "なし", [w - 6, Y], v > 1e-6 ? c.ink : c.sub, { s: 12, b: v > 1e-6, a: "right" }); x.fillStyle = c.line; x.fillRect(X, Y + 10, B, 1); if (v > 1e-6) { x.fillStyle = fill; x.fillRect(X, Y + 10, len, 9); if (col) { x.strokeStyle = col; x.lineWidth = 1.5; x.strokeRect(X + .75, Y + 10.75, len - 1.5, 7.5); } } };
        [8, 4, 2].forEach((k, i) => bar(i, NAME[k], q[k], FILL[k])); bar(3, "気体の NH₃", q.g, G, c.noki);
        const A = [34, bot + 42, w - 48, h - bot - 42 - 40], P = plot(A, [0, ZM], [0, 9]); for (const v of [0, 2, 4, 6, 8]) { seg(x, P(0, v), P(ZM, v), c.line, .8); txt(x, String(v), [26, P(0, v)[1]], c.sub, { s: 12, a: "right" }); } for (const v of [0, .1, .2, .3]) { const p = P(v, 0); seg(x, p, [p[0], p[1] + 4], c.sub, 1); txt(x, v ? v.toFixed(1) : "0", [p[0], p[1] + 14], c.sub, { s: 12, a: "center" }); }
        txt(x, "圧力（10^4 Pa）", [6, A[1] - 14], c.sub, { s: 12 }); txt(x, "加えた固体（mol）", [w - 8, h - 9], c.sub, { s: 12, a: "right" });
        for (const [v, s] of [[7.8, "①の平衡"], [4.5, "②の平衡"]]) { seg(x, P(0, v), P(ZM, v), c.sub, 1.2, [3, 4]); txt(x, s, [P(ZM, v)[0] - 2, P(0, v)[1] - 9], c.sub, { s: 12, a: "right", halo: G }); }
        const n = Math.max(1, Math.round(st.z / .005)); path(x, Array.from({ length: n + 1 }, (_, i) => P(st.z * i / n, at(st.k, st.z * i / n).p / 1e4)), c.ink, 2.6); dot(x, P(st.z, q.p / 1e4), 6, c.red, G); },
      read(st) { const q = at(st.k, st.z), on = [8, 4, 2].filter(k => q[k] > 1e-6); return row(`固体は ${on.map(k => NAME[k]).join(" と ")}${on.length < 2 ? " だけ" : ""}`); } });
    FIG_TASKS.h1 = ["CaCl₂·2NH₃ を少しずつ増やし、圧力の変わり方と、残っている固体の種類を見る（はじめの量と容積は、問題とは違う）", "加える固体を CaCl₂·4NH₃ に変えて、同じように増やす。圧力と気体の NH₃ の量がどうなるか見る"]; }

  /* 図 h2：酢酸銀の溶解平衡。陽イオンと陰イオンの電荷を棒の高さで比べる。電荷のつり合いを [H+] について解く。溶解度積と硝酸のはじめの量は問題と変えてある（図の値から答えが出ないように） */
  { const Ks = 1e-3, Ka = 1.8e-5, Kw = 1e-14, TOP = .172;
    const solve = (T, a, b) => { const st = h => { const r = Ka / (Ka + h), s = Math.min(T, Math.sqrt(Ks / r)); return { h, ag: s, ac: s * r, ha: s * (1 - r), solid: Math.max(0, T - s) }; }; return st(10 ** bis(l => { const h = 10 ** l, q = st(h); return q.ag + h + b - q.ac - a - Kw / h; }, -10, 0)); }, A0 = .05, T2 = solve(.17, A0, 0).ag, now = st => solve(st.e === 1 ? .17 : T2, st.a, st.b);
    FIGS.h2 = host => make(host, { id: "h2", label: "酢酸銀の固体と溶液、溶液の中の電荷と酢酸の量を表す棒", h: 320, state: { e: 1, a: A0, b: 0 },
      controls: [{ id: "a", label: "硝酸", min: .01, max: .12, step: .005, fmt: v => v.toFixed(3) + " mol", on: st => { st.b = Math.min(st.b, st.a - .005); } }, { id: "b", label: "水酸化ナトリウム", min: 0, max: .06, step: .005, fmt: v => v.toFixed(3) + " mol", on: st => { st.a = Math.max(st.a, st.b + .005); } }, { type: "choice", id: "e", label: "実験", options: [[1, "実験 1（飽和）"], [2, "実験 2（ろ液）"]] }],
      draw(x, w, h, st, c) { const q = now(st), solid = q.solid > 2e-4, bw = Math.min(150, w * .27), bx = 10, by = h - 30, bh = 200, y0 = h - 34, H = y0 - 34, Y = v => v / TOP * H, S = solid ? Math.max(2, Math.min(1, q.solid / .14) * 60) : 0, [G, I] = tone(x, c);
        x.fillStyle = I; x.fillRect(bx, by - bh + 26, bw, bh - 26); if (solid) { x.fillStyle = c.noki; x.fillRect(bx, by - S, bw, S); } path(x, [[bx, by - bh], [bx, by], [bx + bw, by], [bx + bw, by - bh]], c.ink, 2);
        txt(x, solid ? "酢酸銀の固体" : "固体はない", [bx + bw / 2, by - S - 28], c.ink, { a: "center", s: 12 }); if (solid) txt(x, f(q.solid, 3) + " mol", [bx + bw / 2, by - S - 12], c.ink, { a: "center", s: 12, b: 1 }); txt(x, "1.0 L", [bx + bw / 2, by + 14], c.sub, { a: "center", s: 12 });
        const gx = bx + bw + 9, gw = w - gx - 3, cw = gw / 3; seg(x, [gx, y0], [w - 3, y0], c.sub, 1.5);
        const bar = (i, name, parts) => { const X = gx + cw * i + cw * .03, W = cw * .94; let y = y0; for (const [s, v, fill, ink] of parts) { const d = Y(v); if (v < 1e-9) continue; if (d < 1.5) seg(x, [X, y - d], [X + W, y - d], c.red, 2); else { x.fillStyle = fill; x.fillRect(X, y - d, W, d); x.strokeStyle = G; x.lineWidth = 1; x.strokeRect(X, y - d, W, d); } if (d > 30) { txt(x, s, [X + W / 2, y - d / 2 - 7], ink, { a: "center", s: 12 }); txt(x, f(v, 3), [X + W / 2, y - d / 2 + 8], ink, { a: "center", s: 12, b: 1 }); } else if (d > 17) txt(x, s, [X + W / 2, y - d / 2], ink, { a: "center", s: 12 }); y -= d; } txt(x, name, [X + W / 2, y0 + 15], c.ink, { a: "center", s: 12, b: 1 }); return [X, y, W]; };
        const p = bar(0, "＋の電荷", [["Ag^+", q.ag, c.noki, c.paper], ["Na^+", st.b, c.line, c.ink], ["H^+", q.h, c.red, c.paper]]), m = bar(1, "−の電荷", [["CH₃COO^−", q.ac, c.ink, c.paper], ["NO₃^−", st.a, c.line, c.ink]]); bar(2, "電荷なし", [["CH₃COOH", q.ha, c.fill, c.ink]]);
        seg(x, [p[0] + p[2], p[1]], [m[0] + m[2] + 3, p[1]], c.sub, 1.4, [4, 3]); txt(x, "H^+", [p[0], p[1] - 11], c.red, { s: 12, b: 1 }); txt(x, "同じ高さ", [m[0] + m[2] / 2, p[1] - 11], c.sub, { a: "center", s: 12 }); txt(x, "溶液の中の濃度（mol/L）", [w - 6, 12], c.sub, { a: "right", s: 12 }); },
      read(st) { const q = now(st); return row(`[Ag^+] ${f(q.ag, 3)}`, `[CH₃COO^−] ${f(q.ac, 3)}`, `[CH₃COOH] ${f(q.ha, 3)}`, `[H^+] ${sci(q.h)} mol/L`, `[Ag^+]×[CH₃COO^−] ＝ ${sci(q.ag * q.ac)}`); } });
    FIG_TASKS.h2 = ["実験 1 で硝酸を増やし、増えた分がどの棒に現れるか見る。H⁺ は＋の棒のいちばん上の赤い線で、厚みが見えないほど少ない（図の溶解度積と硝酸の量は、問題とは違う）", "実験 2 で水酸化ナトリウムを増やして固体を作り、次に硝酸を増やしていく。固体が減る間に、どの棒が伸び、どの棒が縮むか見る"]; }

  /* 図 h3：閉じた容器につないだ燃料電池。電気量から物質量を出し、水を水蒸気と液体に分ける */
  { const F = 9.65e4, I = 2, V = 8.3, SAT = { 70: 3.1e4, 80: 4.7e4 }, TM = 30000;
    const at = (T, t) => { const k = 8.3e3 * (T + 273) / V, n0 = 1e5 / k, end = 2 * n0 * F / I, e = I * Math.min(t, end) / F, w = e / 2, g = Math.min(w, SAT[T] / k); return { k, h2: n0 - e / 2, o2: n0 - e / 4, g, l: w - g, tot: (n0 - e / 4 + g) * k, stop: t >= end }; }, val = (T, t, k) => { const q = at(T, t); return (k === "tot" ? q.tot : q[k] * q.k) / 1e5; };
    FIGS.h3 = host => make(host, { id: "h3", label: "燃料電池につないだ水素の容器と酸素の容器、酸素の容器の圧力のグラフ", h: 384, state: { t: 0, T: 70 },
      controls: [{ type: "choice", id: "T", label: "温度", options: [[70, "70 ℃"], [80, "80 ℃"]] }, { id: "t", label: "時間", min: 0, max: TM, step: 100, fmt: v => (v / 1e3).toFixed(1) + "×10³ s" }],
      draw(x, w, h, st, c) { const q = at(st.T, st.t), g = 46, W = (w - g - 20) / 2, top = 26, H = 104, bot = top + H, ax = 10, bx = 10 + W + g, [G, I] = tone(x, c);
        const box = (X, name) => { x.fillStyle = I; x.fillRect(X, top, W, H); x.strokeStyle = c.ink; x.lineWidth = 2; x.strokeRect(X, top, W, H); txt(x, name, [X + 2, 13], c.ink, { b: 1 }); }; box(ax, "A（水素）"); box(bx, "B（酸素）");
        const put = (X, n, from, r, fill, col) => { for (let i = 0; i < Math.round(n / .01); i++) { const [a, b] = spot(i + from); dot(x, [X + 8 + a * (W - 16), top + 8 + b * (H - 50)], r, fill, col); } }; put(ax, q.h2, 0, 3, I, c.noki); put(bx, q.o2, 0, 3.6, c.noki); put(bx, q.g, 50, 3, I, c.sub);
        if (q.l > 1e-6) { const d = 2 + q.l * 62; x.fillStyle = c.sub; x.fillRect(bx + 1, bot - d, W - 2, d); txt(x, q.l * 18 < .05 ? "水滴がつき始めた" : `液体の水 ${f(q.l * 18, 1)} g`, [bx + W / 2, bot - d - 9], c.ink, { a: "center", s: 12, halo: I }); }
        const mx = ax + W, my = top + H / 2; x.fillStyle = c.line; x.fillRect(mx + g / 2 - 6, top + 10, 12, H - 20); seg(x, [mx + 2, my], [mx + g - 2, my], c.sub, 1.2); txt(x, "H^+", [mx + g / 2, my + 14], c.ink, { a: "center", s: 12, halo: c.line }); txt(x, q.stop ? "停止" : "→", [mx + g / 2, my - 12], q.stop ? c.red : c.ink, { a: "center", s: 12, b: 1, halo: c.line });
        let kx = 10; const ky = bot + 16; for (const [s, a, b, r] of [["水素", c.paper, c.noki, 3], ["酸素", c.noki, 0, 3.6], ["水蒸気", c.paper, c.sub, 3]]) { dot(x, [kx + 4, ky], r, a, b); txt(x, s, [kx + 12, ky], c.ink, { s: 12 }); kx += s.length * 12 + 24; } txt(x, "1 粒 0.01 mol", [w - 8, ky], c.sub, { s: 12, a: "right" });
        const B = [40, bot + 56, w - 52, h - bot - 56 - 38], P = plot(B, [0, TM], [0, 1.4]); for (const v of [0, .5, 1]) { seg(x, P(0, v), P(TM, v), c.line, .8); txt(x, v.toFixed(1), [31, P(0, v)[1]], c.sub, { s: 12, a: "right" }); } for (const v of [0, 10, 20, 30]) txt(x, String(v), [P(v * 1e3, 0)[0], B[1] + B[3] + 13], c.sub, { s: 12, a: "center" });
        txt(x, "B の圧力（10^5 Pa）", [6, B[1] - 14], c.sub, { s: 12 }); txt(x, "時間（10^3 s）", [w - 8, h - 8], c.sub, { s: 12, a: "right" });
        const line = (k, col, W2, dash) => path(x, Array.from({ length: 301 }, (_, i) => P(TM * i / 300, val(st.T, TM * i / 300, k))), col, W2, dash); line("o2", c.noki, 1.6, [6, 4]); line("g", c.sub, 1.6, [2, 4]); line("tot", c.ink, 2.6); const s = P(st.t, 0); seg(x, s, [s[0], B[1]], c.sub, 1, [3, 4]); dot(x, P(st.t, q.tot / 1e5), 6, c.red, G);
        const lab = (s, t, k, col, dy) => { const p = P(t, val(st.T, t, k)); txt(x, s, [p[0], p[1] + dy], col, { s: 12, b: 1, halo: G, a: "center" }); }; lab("全圧", 21000, "tot", c.ink, -14); lab("酸素", st.T === 70 ? 14000 : 9000, "o2", c.noki, 14); lab("水蒸気", 26000, "g", c.sub, 13); },
      read(st) { const q = at(st.T, st.t); return row(`B の全圧 ${sci(q.tot)} Pa`, `酸素 ${sci(q.o2 * q.k)} Pa`, `水蒸気 ${q.g ? sci(q.g * q.k) : "0"} Pa`, q.stop ? "水素がなくなって停止" : q.l > 1e-6 ? "水滴がついている" : q.g ? "水はすべて水蒸気" : "水はまだない"); } });
    FIG_TASKS.h3 = ["時間を進めて、B の全圧と、B の中のようすを見くらべる（図の温度は、問題とは違う）", "80 ℃ に変えて、全圧の変わり方を 70 ℃ のときと比べる。飽和蒸気圧は 70 ℃ で 3.1×10⁴ Pa、80 ℃ で 4.7×10⁴ Pa としている"]; }
}

KYOKA.add({
  id: "kagaku", name: "化学", lead: "京大の理論化学では、長い状況の説明から、何が反応し何が残るかを読み取り、自分で式を立てて数値まで出す力が問われます。",
  axes: { read: "状況の読み取り", form: "立式", calc: "計算", logic: "論証" },
  causes: {
    nokori: { name: "何が残るかを先に決める", lead: "反応が終わったあと、容器に何がどれだけあるかを書き出す。",
      body: [
        R`計算に入る前に、**なくなるもの**と**残るもの**を分けます。一方に進みきる反応では、先になくなるほうが生成物の量を決めます。弱酸の陰イオンが十分にあれば、強酸の $\mathrm{H^+}$ はほとんど残りません。`,
        R`固体を含む平衡では、固体が**残っているか**を確かめます。溶解度積や、固体を含む反応の平衡定数の式は、固体と平衡にあるときに成り立ちます。固体がなくなったあとは、その式を使わずに、物質量の保存などから量を決めます。`,
        R`迷ったら「残っている」と仮定して計算します。固体の量が負になったら、その仮定が誤りです。`,
        R`物質を加え続け、一部を出し続ける装置では、**1 回に加わる量と、1 回に出ていく量**を比べます。加わるほうが多い間はたまり続け、2 つが等しくなると、量は一定になります。出ていく道のない物質は、たまり続けます。` ],
      ex: { ng: R`（水 1.0 L に塩化銀を $1.0\times10^{-6}$ mol 加えた）$[\mathrm{Ag^+}][\mathrm{Cl^-}]=1.8\times10^{-10}$ より、$[\mathrm{Ag^+}]=1.3\times10^{-5}$ mol/L である。`, ok: R`すべて溶けたとすると $[\mathrm{Ag^+}][\mathrm{Cl^-}]=1.0\times10^{-12}$ で、溶解度積 $1.8\times10^{-10}$ より小さい。よって固体は残らず、$[\mathrm{Ag^+}]=1.0\times10^{-6}$ mol/L である。`, why: "加えた量より多くの銀イオンができることはありません。固体が残っていないので、溶解度積の式は使えません。" },
      drills: [
        { q: R`酢酸ナトリウム 0.100 mol を含む水溶液に、塩化水素 0.040 mol を溶かした。このあと溶液に多く含まれるものの組は？（ナトリウムイオンと塩化物イオンは除く）`, opts: [
          { t: "酢酸 0.040 mol と酢酸イオン 0.060 mol", ok: true, why: R`$\mathrm{H^+}$ はほぼすべて酢酸イオンと結びつきます。先になくなるのは $\mathrm{H^+}$ です。` },
          { t: "酢酸イオン 0.100 mol と水素イオン 0.040 mol", why: "酢酸は弱酸なので、酢酸イオンは水素イオンと結びついて酢酸になります。この 2 つが両方とも多く残ることはありません。" },
          { t: "酢酸 0.100 mol と水素イオン 0.040 mol", why: "酢酸になるのは、加えた水素イオンと同じ 0.040 mol までです。" } ] },
        { q: R`炭酸カルシウムが $\mathrm{CaCO_3\rightleftarrows CaO+CO_2}$ の平衡にあり、2 つの固体が残っている。温度を保って体積を大きくしていくと、二酸化炭素の圧力は？`, opts: [
          { t: "炭酸カルシウムがなくなるまで一定で、そのあと下がる", ok: true, why: "固体が残っている間は、圧力が温度だけで決まる値に保たれます。なくなると二酸化炭素の物質量が増えないので、圧力は体積に反比例して下がります。" },
          { t: "平衡定数が一定なので、どこまでも一定", why: "炭酸カルシウムがなくなったあとは、平衡の式が成り立ちません。" },
          { t: "体積を大きくし始めたときから、体積に反比例して下がる", why: "固体が残っている間は、分解して二酸化炭素が補われます。" } ] } ] },

    hyou: { name: "係数どおりの量の表", lead: "はじめ・変化・あとの 3 行を、反応式の係数の比で埋める。",
      body: [
        "反応の前、変化、後を、表に書きます。放射性の原子の半減期も、同じように書けます。はじめを 1 として、1 回で $\\frac12$、2 回で $\\frac14$、3 回で $\\frac18$ と、残りを順に書きます。",
        R`平衡の計算は、表を作ってから始めます。変化の行は、反応式の係数の比になります。$\mathrm{N_2O_4\rightleftarrows2NO_2}$ で $\mathrm{N_2O_4}$ が $x$ mol 減れば、$\mathrm{NO_2}$ は $2x$ mol 増えます。`,
        "平衡定数の式に入れるのは、**平衡のときの値**です。はじめの値や、減った量を入れないようにします。どの行の数字かを、表で確かめます。式は、右辺の物質を分子、左辺の物質を分母に置き、係数が 2 なら 2 乗します。2 つの反応式を足すと平衡定数はかけ算になり、向きを逆にすると逆数になります。",
        "平衡のときの量の比は、できる速さの比では決まりません。1 つの可逆反応なら、平衡のときの濃度を使って、2 つの向きの速さを等しいとおきます。",
        R`電池と電気分解では、電子も表に入れます。$\mathrm{O_2+4H^++4e^-\longrightarrow2H_2O}$ なら、電子 4 mol につき、酸素が 1 mol 減り、水が 2 mol 生じます。電子 1 mol の電気量は $9.65\times10^4$ C です。`,
        "割合を使うときは、**何に対する割合か**を先に書きます。同じ「20 %」でも、はじめの量に対する割合と、その回に入る量に対する割合では、変化の行に入る数が違います。" ],
      ex: { ng: R`$\mathrm{N_2O_4}$ 1.0 mol のうち $x$ mol が反応したから、気体は全部で $(1.0-x)+x=1.0$ mol である。`, ok: R`$\mathrm{NO_2}$ は $2x$ mol できるから、気体は全部で $(1.0-x)+2x=1.0+x$ mol である。`, why: R`$\mathrm{NO_2}$ の係数 2 が抜けています。気体の物質量が変わるので、体積と温度が一定なら全圧も変わります。` },
      drills: [
        { q: R`容器に $\mathrm{N_2O_4}$ を 1.00 mol 入れると、一部が $\mathrm{NO_2}$ に変わり、$\mathrm{NO_2}$ が 0.40 mol できて平衡になった。残っている $\mathrm{N_2O_4}$ は？`, opts: [
          { t: "0.80 mol", ok: true, why: R`$\mathrm{NO_2}$ が 0.40 mol できるとき、$\mathrm{N_2O_4}$ は 0.20 mol 減ります。` },
          { t: "0.60 mol", why: R`減った量を $\mathrm{NO_2}$ と同じ 0.40 mol としています。係数の比は 1：2 です。` },
          { t: "0.20 mol", why: "それは減った量です。残っているのは、はじめの量から引いた値です。" } ] },
        { q: R`硫酸銅(II)水溶液を白金電極で電気分解したところ、陰極では銅の析出だけが起こり、その量は 0.10 mol だった。陽極で $\mathrm{2H_2O\longrightarrow O_2+4H^++4e^-}$ だけが起こるとき、発生した酸素は？`, opts: [
          { t: "0.050 mol", ok: true, why: R`銅 0.10 mol の析出には電子 0.20 mol が要ります。酸素 1 mol には電子 4 mol なので、$0.20\div4=0.050$ mol です。` },
          { t: "0.10 mol", why: "銅と酸素を 1：1 で結んでいます。間に電子の物質量を入れて数えます。" },
          { t: "0.20 mol", why: "それは流れた電子の物質量です。" } ] } ] },

    noudo: { name: "物質量と濃度の区別", lead: "足し引きするのは物質量、平衡の式に入れるのは濃度。",
      body: [
        "数と割合は、別の量です。原子が 400 個でも、それが 800 万個の中の 400 個なら、100 万個あたりでは 50 個です。濃度も、1 L あたりに直した割合です。",
        "溶液を混ぜると体積が変わるので、濃度のまま足したり引いたりはできません。まず濃度と体積をかけて物質量にし、反応させてから、混ぜたあとの体積で割ります。",
        "体積が 1.0 L のときは、物質量と濃度の数値が同じになります。この場合に慣れると、100 mL の問題で 10 倍違う答えを出してしまいます。",
        "答えを書く前に、聞かれているのが mol、mol/L、g のどれかを確かめます。沈殿の量を質量で聞かれたら、最後に式量をかけます。" ],
      ex: { ng: "0.10 mol/L の塩酸 50 mL と 0.10 mol/L の食塩水 50 mL を混ぜると、塩化物イオンの濃度は 0.20 mol/L になる。", ok: R`塩化物イオンは合わせて $0.0050+0.0050=0.010$ mol で、体積は 0.100 L だから、濃度は 0.10 mol/L である。`, why: "濃度をそのまま足しています。混ぜると体積も 2 倍になります。" },
      drills: [
        { q: "0.30 mol/L の塩化カルシウム水溶液 100 mL に水を加えて 300 mL にした。塩化物イオンの濃度は？", opts: [
          { t: "0.20 mol/L", ok: true, why: "塩化カルシウムは 0.030 mol、塩化物イオンは 0.060 mol です。0.300 L で割ります。" },
          { t: "0.10 mol/L", why: "塩化カルシウムとしての濃度です。塩化カルシウム 1 mol から、塩化物イオンが 2 mol できます。" },
          { t: "0.60 mol/L", why: "うすめる前の濃度です。体積は 3 倍になっています。" } ] },
        { q: "0.20 mol/L の酢酸 100 mL に、0.10 mol/L の水酸化ナトリウム水溶液 100 mL を混ぜた。酢酸イオンの濃度は、およそいくらか。", opts: [
          { t: "0.050 mol/L", ok: true, why: "水酸化ナトリウム 0.010 mol がすべて反応し、酢酸イオンが 0.010 mol できます。体積は 0.200 L です。" },
          { t: "0.010 mol/L", why: "0.010 は酢酸イオンの物質量（mol）です。体積で割ると濃度になります。" },
          { t: "0.10 mol/L", why: "水酸化ナトリウム水溶液の濃度のままです。混ぜると体積が 2 倍になります。" } ] } ] },

    denka: { name: "電荷のつり合い", lead: "溶液の中では、正の電荷の和と負の電荷の和が等しい。",
      body: [
        R`どんな水溶液でも、陽イオンの（価数×濃度）の和と、陰イオンの（価数×濃度）の和は等しくなります。$\mathrm{Na^+}$ や $\mathrm{NO_3^-}$ のように反応しないイオンも、忘れずに入れます。電荷のない分子は入れません。`,
        "平衡定数の式だけでは、求めたい濃度の数に式が足りないことがあります。そのとき、電荷のつり合いが最後の 1 本になります。",
        "計算が終わったあとの検算にも使えます。求めた濃度を入れて左右が合わなければ、どこかで量を数え落としています。",
        "電気分解で膜を使うときは、膜を通ったイオンの電荷の合計が、流れた電子の電荷に等しくなります。電子の量とできた物質の量が合わないときは、どのイオンが通ったかを数えます。",
        "イオンの結晶でも、全体の正と負の電荷はつり合います。層の 1 枚ずつに分けたときは、正の層か、負の層か、どちらでもない層かを、並んでいるイオンの数と価数で確かめます。" ],
      ex: { ng: R`（硝酸に酢酸銀を溶かした飽和溶液で）酢酸銀は 1：1 で電離するから、$[\mathrm{Ag^+}]=[\mathrm{CH_3COO^-}]$ である。`, ok: R`$[\mathrm{Ag^+}]+[\mathrm{H^+}]=[\mathrm{CH_3COO^-}]+[\mathrm{NO_3^-}]$ である。（$[\mathrm{OH^-}]$ は無視した）`, why: "2 つが等しいとみなせるのは、純水に溶かしたときです。硝酸があると、酢酸イオンの一部が酢酸に変わり、その分だけ酢酸イオンが少なくなります。" },
      drills: [
        { q: "酢酸と酢酸ナトリウムを溶かした水溶液で、いつでも成り立つ式は？", opts: [
          { t: R`$[\mathrm{Na^+}]+[\mathrm{H^+}]=[\mathrm{CH_3COO^-}]+[\mathrm{OH^-}]$`, ok: true, why: "陽イオン 2 種類と陰イオン 2 種類の電荷がつり合っています。" },
          { t: R`$[\mathrm{Na^+}]=[\mathrm{CH_3COO^-}]+[\mathrm{CH_3COOH}]$`, why: "酢酸を別に溶かしているので、右辺のほうが大きくなります。電荷のつり合いなら、電荷のない酢酸は入りません。" },
          { t: R`$[\mathrm{H^+}]=[\mathrm{CH_3COO^-}]+[\mathrm{OH^-}]$`, why: "ナトリウムイオンを忘れています。反応しないイオンも電荷をもっています。" } ] },
        { q: R`塩化カルシウムと硝酸ナトリウムを溶かした水溶液で成り立つ式は？（$\mathrm{H^+}$ と $\mathrm{OH^-}$ は無視する）`, opts: [
          { t: R`$2[\mathrm{Ca^{2+}}]+[\mathrm{Na^+}]=[\mathrm{Cl^-}]+[\mathrm{NO_3^-}]$`, ok: true, why: R`$\mathrm{Ca^{2+}}$ は 1 個で 2 個分の正の電荷をもつので、濃度を 2 倍します。` },
          { t: R`$[\mathrm{Ca^{2+}}]+[\mathrm{Na^+}]=[\mathrm{Cl^-}]+[\mathrm{NO_3^-}]$`, why: "イオンの数を等しいとしています。つり合うのは電荷です。" },
          { t: R`$[\mathrm{Ca^{2+}}]+[\mathrm{Na^+}]=2[\mathrm{Cl^-}]+[\mathrm{NO_3^-}]$`, why: R`2 をかける場所が逆です。価数が 2 なのは $\mathrm{Ca^{2+}}$ です。` } ] } ] },

    kitai: { name: "気体の体積と分圧", lead: "分圧は、その気体の物質量と、全体の体積と温度で決まる。",
      body: [
        R`混合気体では、気体ごとに $p=\dfrac{nRT}{V}$ が成り立ちます。$V$ は容器全体の体積で、ほかの気体が入っていても同じ値を使います。`,
        "体積を保って反応しない気体を加えても、ほかの気体の分圧は変わらず、平衡は動きません。全圧を保って加えると体積が増えるので、もとの気体の分圧が下がり、気体の分子が増える向きに平衡が動きます。ただし、気体の係数の和が左右で等しい反応では動きません。",
        "温度を保って体積を変えたとき、一定なのは平衡定数です。反応式の左右どちらにも気体がある平衡では、それぞれの分圧は変わります。分圧が一定だと決めつけないようにします。一方、気体が 1 種類だけで、ほかがすべて固体の平衡では、固体が全部そろっている間、その気体の圧力は一定です。体積も圧力も変わらなければ、気体の物質量も変わりません。" ],
      ex: { ng: R`全圧を保ってアルゴンを加えたのだから、$\mathrm{N_2O_4}$ と $\mathrm{NO_2}$ の分圧の和は変わらない。`, ok: R`全圧が同じでも、アルゴンの分圧の分だけ、$\mathrm{N_2O_4}$ と $\mathrm{NO_2}$ の分圧の和は小さくなる。`, why: "全圧は、加えたアルゴンの分圧も含めた和です。" },
      drills: [
        { q: R`$\mathrm{N_2O_4\rightleftarrows2NO_2}$ が平衡にある容器に、温度と体積を保ってアルゴンを加えた。平衡は？`, opts: [
          { t: "どちらにも動かない", ok: true, why: R`$\mathrm{N_2O_4}$ と $\mathrm{NO_2}$ の物質量も、容器の体積も変わらないので、分圧が変わりません。` },
          { t: R`$\mathrm{N_2O_4}$ が増える向きに動く`, why: "全圧が上がったことだけを見ています。平衡に関係するのは、反応する気体の分圧です。" },
          { t: R`$\mathrm{NO_2}$ が増える向きに動く`, why: "これは、全圧を保って加え、体積が大きくなった場合です。" } ] },
        { q: R`$\mathrm{N_2O_4\rightleftarrows2NO_2}$ が平衡にある容器の体積を、温度を保って 2 倍にした。新しい平衡での $\mathrm{NO_2}$ の分圧は、はじめと比べて？`, opts: [
          { t: "半分より大きく、はじめより小さい", ok: true, why: R`体積が 2 倍になって半分に下がったあと、$\mathrm{NO_2}$ が増える向きに動きます。ただし、はじめの値までは戻りません。` },
          { t: "平衡定数が同じなので、はじめと同じ", why: "一定なのは平衡定数です。分圧は、平衡定数の値が同じになるように決まり直します。" },
          { t: "体積に反比例して、ちょうど半分", why: R`物質量が変わらないとしています。圧力が下がると、$\mathrm{N_2O_4}$ の一部が $\mathrm{NO_2}$ に変わります。` } ] } ] },

    jouki: { name: "蒸気だけか、液体もあるか", lead: "すべて気体だとした圧力を、飽和蒸気圧と比べる。",
      body: [
        R`水やアセトンのように液体になる物質が、すべて気体だとして、$p=\dfrac{nRT}{V}$ を計算します。飽和蒸気圧以下なら、すべて気体です。超えたら液体があり、蒸気の分圧は飽和蒸気圧に等しくなります。`,
        "液体があるとき、蒸気の物質量は、その物質が全部でどれだけあるかに関係なく、飽和蒸気圧と気体の体積と温度で決まります。液体の量は、全体から蒸気の分を引いて求めます。",
        "飽和蒸気圧と比べるのは、**その物質の分圧**です。全圧と比べるのは、沸騰するかどうかを調べるときです。飽和蒸気圧は物質と温度だけで決まり、ほかの気体を加えても変わりません。" ],
      ex: { ng: "60 ℃ では水は沸騰しないから、反応で生じた水はすべて液体になる。", ok: "水蒸気の分圧が 60 ℃ の飽和蒸気圧になるまでは、生じた水はすべて水蒸気になる。それを超えた分が液体になる。", why: "沸騰しない温度でも、水は蒸発します。液体が現れるかどうかは、水蒸気の分圧と飽和蒸気圧を比べて決めます。" },
      drills: [
        { q: R`27 ℃ の飽和蒸気圧は $3.6\times10^3$ Pa である。密閉容器の水がすべて水蒸気だとすると $5.0\times10^3$ Pa になる。27 ℃ での実際の水蒸気の圧力は？`, opts: [
          { t: R`$3.6\times10^3$ Pa`, ok: true, why: "すべて気体だとした圧力が飽和蒸気圧を超えるので、一部が液体になり、水蒸気の圧力は飽和蒸気圧になります。" },
          { t: R`$5.0\times10^3$ Pa`, why: "液体と平衡にある水蒸気の圧力は、飽和蒸気圧より大きくはなりません。" },
          { t: R`$1.4\times10^3$ Pa`, why: "液体になった分にあたる圧力です。残っているのは飽和蒸気圧の分です。" } ] },
        { q: "容器に窒素と水蒸気と、少しの液体の水がある。温度を保って体積を半分にした。水蒸気の分圧は？", opts: [
          { t: "変わらない", ok: true, why: "液体の水があるので、分圧は飽和蒸気圧のままです。水蒸気の一部が液体になります。" },
          { t: "2 倍になる", why: "2 倍になるのは窒素の分圧です。水蒸気は、飽和蒸気圧を超える分が液体になります。" },
          { t: "半分になる", why: "水蒸気の物質量は半分になりますが、体積も半分なので、分圧は同じです。" } ] } ] },

    kinji: { name: "近似してよいかを確かめる", lead: "小さいとして省いた量を、最後にもとの量と比べる。",
      body: [
        R`弱酸の計算では、電離した量は小さいとして $[\mathrm{CH_3COOH}]\fallingdotseq c$（$c$ は溶かした酸の濃度）とすることがあります。答えが出たら、省いた量が $c$ の数 % 以下かを確かめ、そのことを答案に一言書きます。`,
        R`省いてよいのは、**足し算と引き算の中**の小さい量です。量のつり合いでは $[\mathrm{H^+}]$ を省けても、電離定数の式の $[\mathrm{H^+}]$ はかけ算の中にあるので、省けません。`,
        R`$[\mathrm{H^+}]=\sqrt{cK_a}$ は、弱酸だけを溶かした水溶液の式です。塩や強酸が一緒に入っているとき、とてもうすいときには使えません。` ],
      ex: { ng: R`$1.0\times10^{-4}$ mol/L の酢酸で、$[\mathrm{H^+}]=\sqrt{1.0\times10^{-4}\times1.8\times10^{-5}}=4.2\times10^{-5}$ mol/L である。`, ok: R`$\dfrac{x^2}{1.0\times10^{-4}-x}=1.8\times10^{-5}$ を解いて、$[\mathrm{H^+}]=x=3.4\times10^{-5}$ mol/L である。`, why: R`$4.2\times10^{-5}$ は、もとの濃度の 4 割にもなります。電離した量が小さいとは言えないので、2 次方程式を解きます。` },
      drills: [
        { q: R`0.10 mol/L の酢酸で $[\mathrm{CH_3COOH}]\fallingdotseq0.10$ として計算し、$[\mathrm{H^+}]=1.3\times10^{-3}$ mol/L となった。この近似は？`, opts: [
          { t: "使ってよい。電離した量は、もとの濃度の約 1 % である", ok: true, why: R`$1.3\times10^{-3}\div0.10=0.013$ です。有効数字 2 けたの答えには、ほとんど影響しません。` },
          { t: "使ってよい。弱酸なら、濃度に関係なくいつでも使える", why: "うすくなるほど電離する割合が大きくなり、近似が合わなくなります。" },
          { t: R`使えない。$[\mathrm{H^+}]$ は 0 ではない`, why: "0 でなくても、もとの濃度に比べて十分に小さければ省けます。" } ] },
        { q: R`酢酸と酢酸ナトリウムを 0.10 mol/L ずつ含む水溶液で、$[\mathrm{CH_3COO^-}]=0.10+[\mathrm{H^+}]$、$K_a=\dfrac{[\mathrm{H^+}][\mathrm{CH_3COO^-}]}{[\mathrm{CH_3COOH}]}$ とした。省いてよいのは？`, opts: [
          { t: R`1 つ目の式の $[\mathrm{H^+}]$`, ok: true, why: R`0.10 に足す $10^{-5}$ くらいの量なので、省いても 0.10 のままです。` },
          { t: R`2 つ目の式の $[\mathrm{H^+}]$`, why: "かけ算の中の量を 0 にすると、右辺が 0 になってしまいます。" },
          { t: R`両方の式の $[\mathrm{H^+}]$`, why: "足し算の中では省けますが、かけ算の中では省けません。" } ] } ] },

    keta: { name: "有効数字・単位・10 の累乗", lead: "数の部分、10 の累乗、単位を、分けて確かめる。",
      body: [
        "かけ算と割り算では、数の部分を先に計算し、10 の指数は別に足し引きします。最後に数の部分を 1 以上 10 未満に直します。",
        "有効数字 2 けたで答えるなら、途中は 3 けたで残し、最後に 1 回だけ四捨五入します。0.50 や 0.050 の終わりの 0 は、2 けた目を表す数字なので省きません。",
        R`気体定数が $8.3\times10^3$ Pa·L/(K·mol) なら、圧力は Pa、体積は L、温度は K で入れます。mL は L に、℃ は K に直してから計算します。` ],
      ex: { ng: R`27 ℃、$1.0\times10^5$ Pa で 500 mL の気体の物質量は、$\dfrac{1.0\times10^5\times500}{8.3\times10^3\times27}=2.2\times10^2$ mol である。`, ok: R`$\dfrac{1.0\times10^5\times0.500}{8.3\times10^3\times300}=0.020$ mol である。`, why: "500 mL を 0.500 L に、27 ℃ を 300 K に直していません。500 mL の気体が 200 mol を超えるのは、見た目にもおかしな値です。" },
      drills: [
        { q: R`$\dfrac{0.0030\times2.0\times10^{-4}}{6.0\times10^2}$ の値は？`, opts: [
          { t: R`$1.0\times10^{-9}$`, ok: true, why: R`分子は $6.0\times10^{-7}$ です。$6.0\times10^2$ で割ると、指数は $-7-2=-9$ になります。` },
          { t: R`$1.0\times10^{-5}$`, why: R`指数を $-7+2$ としています。割り算では引きます。` },
          { t: R`$1.0\times10^{-8}$`, why: R`0.0030 を $3.0\times10^{-2}$ と読んでいます。正しくは $3.0\times10^{-3}$ です。` } ] },
        { q: "計算の結果が 0.0504 mol になった。有効数字 2 けたで答えると？", opts: [
          { t: "0.050 mol", ok: true, why: "はじめの 0 は、けた数に数えません。5 と、その次の 0 で 2 けたです。" },
          { t: "0.05 mol", why: "有効数字 1 けたになっています。終わりの 0 を省かずに書きます。" },
          { t: "0.0504 mol", why: "有効数字 3 けたです。最後の 4 を四捨五入します。" } ] } ] }
  },

  problems: [
    /* ───────── 化学平衡 ───────── */
    { id: "h1", title: "固体を加えて圧力を下げる", topic: "化学平衡", min: 25, lv: 3, fig: "h1",
      st: [
        R`塩化カルシウムはアンモニアと結びつくので、アンモニアの乾燥には使えない。結びついてできる固体のうち、$\mathrm{CaCl_2\cdot8NH_3}$、$\mathrm{CaCl_2\cdot4NH_3}$、$\mathrm{CaCl_2\cdot2NH_3}$ の間には、次の平衡がある。`,
        R`$\mathrm{CaCl_2\cdot8NH_3\ \rightleftarrows\ CaCl_2\cdot4NH_3+4NH_3}$　……①`,
        R`$\mathrm{CaCl_2\cdot4NH_3\ \rightleftarrows\ CaCl_2\cdot2NH_3+2NH_3}$　……②`,
        R`27 ℃（300 K）で①が平衡にあるとき、アンモニアの圧力は $7.8\times10^4$ Pa である。②が平衡にあるときは $4.5\times10^4$ Pa である。どちらの値も、固体の量によらない。この温度では、$\mathrm{CaCl_2\cdot2NH_3}$ はアンモニアを放さないとしてよい。`,
        R`真空にした容積 16.6 L の容器に $\mathrm{CaCl_2\cdot8NH_3}$ を 0.20 mol 入れて 27 ℃ に保つと、一部が分解し、①が平衡になった。この状態を状態 I とする。`,
        R`このあとの操作でも、容器の容積と温度は変えず、空気は入らないようにする。圧力や物質量は、どれも変化が止まったあとの値とする。気体は理想気体とし、固体の体積は無視する。気体定数は $8.3\times10^3$ Pa·L/(K·mol) とし、数値は有効数字 2 けたで答えよ。`,
        R`(1) 状態 I で残っている $\mathrm{CaCl_2\cdot8NH_3}$ の物質量を求めよ。`,
        R`(2) 状態 I の容器に、固体の $\mathrm{CaCl_2\cdot2NH_3}$ を 0.20 mol 加えた。アンモニアの圧力を求めよ。`,
        R`(3) 状態 I の容器に $\mathrm{CaCl_2\cdot2NH_3}$ を加えて、アンモニアの圧力を $4.5\times10^4$ Pa まで下げたい。加える量は、少なくとも何 mol か。`,
        R`(4) (3) のあと、$\mathrm{CaCl_2\cdot2NH_3}$ をさらに加えても、アンモニアの圧力は $4.5\times10^4$ Pa のまま変わらない。その理由を、容器の中の固体と気体がどうなるかにふれて説明せよ。` ],
      stages: [
        { type: "choice", ax: "form", name: "分解した量を式にする", q: R`(1) で、状態 I に残っている $\mathrm{CaCl_2\cdot8NH_3}$ を $a$ [mol] とする。$a$ を決める式は？`, opts: [
          { t: R`$8(0.20-a)=0.52$`, c: "nokori", why: R`アンモニアを 8 個とも放すとした式です。アンモニアの圧力は $7.8\times10^4$ Pa で、②が平衡になる $4.5\times10^4$ Pa より高いので、できた $\mathrm{CaCl_2\cdot4NH_3}$ はそれ以上分解しません。` },
          { t: R`$4(0.20-a)=0.52$`, ok: true, why: R`圧力 $7.8\times10^4$ Pa から、気体のアンモニアは $\dfrac{7.8\times10^4\times16.6}{8.3\times10^3\times300}=0.52$ mol です。$\mathrm{CaCl_2\cdot8NH_3}$ が 1 mol 減るごとにアンモニアが 4 mol 出るので、減った $0.20-a$ [mol] の 4 倍が 0.52 mol です。$a=0.070$ mol になります。` },
          { t: R`$4a=0.52$`, c: "hyou", why: R`$a$ は残っている量です。4 倍するとアンモニアの量になるのは、分解して減った $0.20-a$ [mol] のほうです。` },
          { t: R`$0.20-a=0.52$`, c: "hyou", why: R`①の係数 4 が抜けています。この式では $a$ が負になるので、立て直しが要ると気づけます。` } ] },
        { type: "multi", ax: "read", name: "固体が足りるかを読む", q: R`状態 I には、$\mathrm{CaCl_2\cdot8NH_3}$ が 0.070 mol、$\mathrm{CaCl_2\cdot4NH_3}$ が 0.13 mol ある。状態 I の容器に次の操作をして変化が止まったとき、アンモニアの圧力が $7.8\times10^4$ Pa になるものをすべて選ぶ。`, opts: [
          { t: "アンモニアを 0.20 mol 取り出す", ok: true, why: R`$\mathrm{CaCl_2\cdot8NH_3}$ が 0.050 mol 分解して、取り出した分を補います。まだ 0.020 mol 残るので、①の平衡が保たれます。` },
          { t: "アンモニアを 0.45 mol 取り出す", c: "nokori", why: R`$\mathrm{CaCl_2\cdot8NH_3}$ 0.070 mol がすべて分解しても、出るアンモニアは 0.28 mol です。補いきれずに $\mathrm{CaCl_2\cdot8NH_3}$ がなくなり、圧力は下がります。` },
          { t: "アンモニアを 0.20 mol 加える", ok: true, why: R`$\mathrm{CaCl_2\cdot4NH_3}$ が 0.050 mol だけ $\mathrm{CaCl_2\cdot8NH_3}$ になって、加えた分を吸います。2 つの固体がどちらも残るので、圧力は同じ値に戻ります。` },
          { t: "アンモニアを 0.60 mol 加える", c: "nokori", why: R`$\mathrm{CaCl_2\cdot4NH_3}$ 0.13 mol がすべて $\mathrm{CaCl_2\cdot8NH_3}$ になっても、吸えるのは 0.52 mol です。残りの分だけ気体が増えて、圧力は $9.0\times10^4$ Pa になります。` },
          { t: R`$\mathrm{CaCl_2\cdot4NH_3}$ を 0.10 mol 加える`, ok: true, why: R`①はもう平衡にあり、その圧力は固体の量によりません。加えた固体はそのまま残り、気体の量も変わりません。` } ] },
        { type: "num", ax: "calc", name: "(2) の圧力", q: "(2) アンモニアの圧力は何 Pa か。有効数字 2 けたで答える。", ans: 6.0e4, tol: .01, sig: 2, unit: "Pa", c: "keta", traps: [
          [4.5e4, R`②が平衡になっているとした値です。そのとき気体は 0.30 mol なので、全部で 2.00 mol あるアンモニアのうち、1.70 mol が固体に含まれます。0.40 mol の固体がすべて $\mathrm{CaCl_2\cdot4NH_3}$ でも 1.60 mol なので、$\mathrm{CaCl_2\cdot2NH_3}$ の量が負になってしまいます。`, "nokori"],
          [7.8e4, R`①の平衡が続いているとした値です。加えた $\mathrm{CaCl_2\cdot2NH_3}$ が吸えるアンモニアは 0.40 mol で、$\mathrm{CaCl_2\cdot8NH_3}$ 0.070 mol が放す 0.28 mol より多くなっています。$\mathrm{CaCl_2\cdot8NH_3}$ は残りません。`, "nokori"],
          [1.8e4, R`加えた固体が吸う 0.40 mol を、気体の 0.52 mol だけから引いています。状態 I に残っていた $\mathrm{CaCl_2\cdot8NH_3}$ も分解して、アンモニアを放します。`, "nokori"],
          [9.0e4, R`$\mathrm{CaCl_2\cdot2NH_3}$ 1 mol が吸うアンモニアを 1 mol としています。②の係数は 2 です。`, "hyou"],
          [5.4e3, "温度に 27 を入れています。気体の状態方程式には、絶対温度の 300 K を入れます。", "keta"] ],
          after: R`アンモニアは固体の分も合わせて $8\times0.20+2\times0.20=2.00$ mol あり、$\mathrm{CaCl_2}$ は 0.40 mol です。①と②のどちらが平衡だとしても、固体の量が負になります。固体は $\mathrm{CaCl_2\cdot4NH_3}$ だけで、気体は $2.00-4\times0.40=0.40$ mol、圧力は $6.0\times10^4$ Pa です。` },
        { type: "num", ax: "calc", name: "(3) の加える量", q: R`(3) 加える $\mathrm{CaCl_2\cdot2NH_3}$ は、少なくとも何 mol か。有効数字 2 けたで答える。`, ans: .25, tol: .02, sig: 2, unit: "mol", c: "keta", traps: [
          [.14, R`$\mathrm{CaCl_2\cdot8NH_3}$ がちょうどなくなるときの量です。このとき気体はまだ 0.52 mol で、圧力は $7.8\times10^4$ Pa です。圧力が下がるのは、ここから先です。`, "nokori"],
          [.11, R`気体が 0.52 mol から 0.30 mol に減る分だけを吸わせています。$\mathrm{CaCl_2\cdot8NH_3}$ 0.070 mol が分解して放す 0.28 mol も、吸わせなければなりません。`, "nokori"],
          [.4, R`気体のアンモニアを、すべて吸わせています。圧力が $4.5\times10^4$ Pa のとき、気体は 0.30 mol 残っています。`, "kitai"],
          [.5, R`吸わせるアンモニアの物質量です。$\mathrm{CaCl_2\cdot2NH_3}$ 1 mol は、アンモニアを 2 mol 吸います。`, "hyou"],
          [.0833, R`加えた固体が $\mathrm{CaCl_2\cdot8NH_3}$ になるまで吸うとしています。圧力が $7.8\times10^4$ Pa より低くなると、$\mathrm{CaCl_2\cdot4NH_3}$ までしか吸えません。`, "nokori"] ],
          after: R`圧力が $4.5\times10^4$ Pa に下がった瞬間、気体は 0.30 mol で、固体はすべて $\mathrm{CaCl_2\cdot4NH_3}$ です。加えた量を $z$ [mol] とすると、アンモニアの全量から $1.60+2z=4(0.20+z)+0.30$ となり、$z=0.25$ mol です。` },
        { type: "lines", ax: "logic", name: "(4) の答案の穴", q: "次は (4) の答案です。結論は正しいのですが、誤ったことを書いた行が 1 つあります。その行を選んでください。", c: "nokori", lines: [
          { t: R`(3) の量を加えたとき、固体は $\mathrm{CaCl_2\cdot4NH_3}$ だけで、アンモニアの圧力は $4.5\times10^4$ Pa、気体のアンモニアは 0.30 mol である。`, why: "圧力がちょうど②の平衡の値まで下がった瞬間です。物質量は、圧力と容積と温度から出せます。" },
          { t: R`ここに $\mathrm{CaCl_2\cdot2NH_3}$ をさらに加えると、②の両辺の固体がそろい、圧力も②の平衡の値に等しいから、②は平衡にある。`, why: "平衡の値と圧力が等しいことと、必要な固体がそろっていることの、両方を確かめています。" },
          { t: R`②が平衡にあるから、加えた $\mathrm{CaCl_2\cdot2NH_3}$ はそのまま残り、気体のアンモニアも 0.30 mol のまま変わらない。`, why: "②がどちらの向きにも進まないので、固体の量も気体の量も、加えた分のほかは変わりません。" },
          { t: R`②の平衡の圧力は、固体の量によらない。だから、$\mathrm{CaCl_2\cdot4NH_3}$ と $\mathrm{CaCl_2\cdot2NH_3}$ のどちらか一方が残っていれば、圧力は $4.5\times10^4$ Pa に保たれる。`, bad: true, why: R`量によらないのは、両方の固体があるときです。(2) では、固体が $\mathrm{CaCl_2\cdot4NH_3}$ だけで、圧力は $6.0\times10^4$ Pa でした。` },
          { t: R`よって、$\mathrm{CaCl_2\cdot2NH_3}$ をさらに加えても、アンモニアの圧力は $4.5\times10^4$ Pa のまま変わらない。`, why: "気体の物質量、容積、温度がどれも変わらないので、圧力も変わりません。" } ],
          right: R`圧力が $4.5\times10^4$ Pa に保たれるのは、$\mathrm{CaCl_2\cdot4NH_3}$ と $\mathrm{CaCl_2\cdot2NH_3}$ の両方があって、②が平衡にあるときである。ここでは、$\mathrm{CaCl_2\cdot4NH_3}$ が 0.45 mol と、さらに加えた分の $\mathrm{CaCl_2\cdot2NH_3}$ があるから、両方の固体がそろっている。` } ],
      model: [
        R`$\dfrac{RT}V=\dfrac{8.3\times10^3\times300}{16.6}=1.5\times10^5$ Pa/mol だから、気体のアンモニアは、圧力が $7.8\times10^4$ Pa のとき 0.52 mol、$4.5\times10^4$ Pa のとき 0.30 mol である。`,
        R`**(1)** 状態 I の圧力は $7.8\times10^4$ Pa で、②が平衡になる圧力より高いから、$\mathrm{CaCl_2\cdot4NH_3}$ は分解しない。①の係数より、分解した $\mathrm{CaCl_2\cdot8NH_3}$ は $\dfrac{0.52}4=0.13$ mol だから、残りは $0.20-0.13=\mathbf{0.070}$ **mol**。`,
        R`**(2)** 加えたあと、容器の中には $\mathrm{CaCl_2}$ が全部で 0.40 mol、$\mathrm{NH_3}$ が固体の分も合わせて $8\times0.20+2\times0.20=2.00$ mol ある。`,
        R`①が平衡にあるとすると、気体は 0.52 mol、固体に含まれる $\mathrm{NH_3}$ は 1.48 mol である。固体が $\mathrm{CaCl_2\cdot8NH_3}$ と $\mathrm{CaCl_2\cdot4NH_3}$ なら $4\times0.40=1.60$ mol 以上になるはずだから、合わない。②が平衡にあるとすると、固体に含まれる $\mathrm{NH_3}$ は $2.00-0.30=1.70$ mol である。固体が $\mathrm{CaCl_2\cdot4NH_3}$ と $\mathrm{CaCl_2\cdot2NH_3}$ なら 1.60 mol 以下になるはずだから、これも合わない。`,
        R`そこで、固体が $\mathrm{CaCl_2\cdot4NH_3}$ だけだとすると、気体は $2.00-1.60=0.40$ mol で、圧力は $0.40\times1.5\times10^5=6.0\times10^4$ Pa である。これは $4.5\times10^4$ Pa より高く $7.8\times10^4$ Pa より低いから、$\mathrm{CaCl_2\cdot4NH_3}$ はアンモニアを放しも吸いもせず、この状態で変化が止まる。よって $\mathbf{6.0\times10^4}$ **Pa**。`,
        R`**(3)** 圧力が $4.5\times10^4$ Pa まで下がった瞬間を考える。$7.8\times10^4$ Pa より低いから、$\mathrm{CaCl_2\cdot8NH_3}$ は残っていない。また、そこまでの圧力は②が平衡になる値より高いから、加えた $\mathrm{CaCl_2\cdot2NH_3}$ はすべて $\mathrm{CaCl_2\cdot4NH_3}$ になっている。よって固体は $\mathrm{CaCl_2\cdot4NH_3}$ だけで、気体は 0.30 mol である。加えた量を $z$ [mol] とすると、$\mathrm{NH_3}$ の全量について $1.60+2z=4(0.20+z)+0.30$ が成り立ち、$z=\mathbf{0.25}$ **mol**。`,
        R`**(4)** (3) のときの圧力は、②が平衡になる値に等しい。ここに $\mathrm{CaCl_2\cdot2NH_3}$ を加えると、$\mathrm{CaCl_2\cdot4NH_3}$ と $\mathrm{CaCl_2\cdot2NH_3}$ の両方がある状態で②が平衡になるから、②はどちらの向きにも進まない。加えた固体はそのまま残り、気体のアンモニアは 0.30 mol のまま変わらない。容積と温度も一定だから、圧力は $4.5\times10^4$ Pa のまま変わらない。` ],
      parts: [
        ["気体のアンモニアの物質量", R`圧力と容積から、0.52 mol と 0.30 mol を出しているか。`, "kitai"],
        ["(1) の、分解した量と残った量", "0.52 mol を係数の 4 で割って分解した量を出し、0.20 mol から引いているか。", "hyou"],
        [R`(2) で、固体が $\mathrm{CaCl_2\cdot4NH_3}$ だけになる根拠`, R`①と②のどちらの平衡も合わないことか、出した圧力が $4.5\times10^4$ Pa と $7.8\times10^4$ Pa の間にあることの、どちらかが書けているか。`, "nokori"],
        ["(2) の気体の量", R`平衡の圧力を使わずに、$\mathrm{NH_3}$ の全量から固体に含まれる分を引いているか。`, "nokori"],
        ["(3) の量のつり合い", R`$\mathrm{CaCl_2\cdot8NH_3}$ が放す分、気体が減る分、加えた固体が吸う分を、どれも数えているか。`, "hyou"],
        ["(4) の 2 つの要素", "②の両辺の固体がそろって平衡にあることと、加えた固体がアンモニアを吸わず、気体の量が変わらないことの、両方に触れているか。", "kitai"] ],
      note: R`状態 I の $\mathrm{CaCl_2\cdot8NH_3}$ と、加えた $\mathrm{CaCl_2\cdot2NH_3}$ は、固体どうしが触れ合わなくても、気体のアンモニアを受け渡して、どちらも $\mathrm{CaCl_2\cdot4NH_3}$ になります。まとめると $\mathrm{CaCl_2\cdot8NH_3}+2\,\mathrm{CaCl_2\cdot2NH_3}\longrightarrow3\,\mathrm{CaCl_2\cdot4NH_3}$ です。圧力が下がり始めるのは、この反応で $\mathrm{CaCl_2\cdot8NH_3}$ がなくなる 0.14 mol からです。なお、実際の固体では、アンモニアを吸うときと放すときで、圧力が少し違うことがあります。` },

    /* ───────── 溶解平衡と緩衝液 ───────── */
    { id: "h2", title: "溶かした酢酸銀を、もう一度沈める", topic: "溶解平衡と緩衝液", min: 25, lv: 3, fig: "h2",
      st: [
        R`酢酸銀 $\mathrm{CH_3COOAg}$（式量 167）は水に少しだけ溶け、溶けた分はすべて $\mathrm{Ag^+}$ と $\mathrm{CH_3COO^-}$ に分かれるとする。酢酸銀の固体と水溶液が平衡にあるとき、$[\mathrm{Ag^+}][\mathrm{CH_3COO^-}]=4.0\times10^{-3}\ (\mathrm{mol/L})^2$ が成り立つ。酢酸の電離定数は $K_a=1.8\times10^{-5}$ mol/L である。`,
        R`温度は 20 ℃ で一定とし、固体を溶かしたり、水酸化ナトリウムや硝酸を加えたりしたことによる溶液の体積の変化は無視する。どの溶液も酸性で、$[\mathrm{OH^-}]$ は無視してよい。沈殿するのは酢酸銀だけである。数値は有効数字 2 けたで答えよ。`,
        "**実験 1** 0.060 mol/L の硝酸 1.0 L に、酢酸銀の固体を十分に加えてよくかき混ぜた。固体の一部が溶けずに残り、平衡になった。このときの溶液を A とする。",
        R`(1) 溶液 A の $[\mathrm{Ag^+}]$ を求めよ。`,
        R`(2) 溶液 A の $[\mathrm{H^+}]$ を求めよ。`,
        "**実験 2** 溶けずに残った固体をろ過して除き、溶液 A 1.0 L に水酸化ナトリウム 0.030 mol を加えてよくかき混ぜると、沈殿が生じて平衡になった。",
        "(3) 生じた沈殿の質量を求めよ。",
        "(4) 続けて、沈殿を除かずに硝酸を少しずつ加えた。沈殿がちょうどすべて溶けるまでに加えた硝酸の物質量を求めよ。" ],
      stages: [
        { type: "multi", ax: "read", name: "溶液に残るものを読む", q: "溶液 A 1.0 L の中に、0.010 mol 以上含まれているものをすべて選ぶ。", opts: [
          { t: R`$\mathrm{Ag^+}$`, ok: true, why: "純水に溶かしただけでも 0.06 mol ほど溶けます。硝酸があると、もっと溶けます。" },
          { t: R`$\mathrm{H^+}$`, c: "nokori", why: R`硝酸の $\mathrm{H^+}$ は、酢酸銀から溶け出した酢酸イオンと結びつきます。酢酸イオンは次々に溶けて出てくるので、$\mathrm{H^+}$ はごくわずかしか残りません。` },
          { t: R`$\mathrm{CH_3COO^-}$`, ok: true, why: R`もし 0.010 mol/L より少ないとすると、固体が残っているので $[\mathrm{Ag^+}]$ は 0.40 mol/L を超えます。酢酸に変わるのは 0.060 mol/L までなので、酢酸イオンが 0.34 mol/L 以上残ることになり、合いません。` },
          { t: R`$\mathrm{CH_3COOH}$`, ok: true, why: R`硝酸の $\mathrm{H^+}$ 0.060 mol が、ほぼすべて酢酸になります。` },
          { t: R`$\mathrm{NO_3^-}$`, ok: true, why: "反応しないので、0.060 mol がそのまま残ります。電荷のつり合いを考えるときに必要です。" },
          { t: R`イオンに分かれずに溶けている $\mathrm{CH_3COOAg}$`, c: "nokori", why: "問題文に、溶けた分はすべてイオンに分かれるとあります。" } ] },
        { type: "choice", ax: "form", name: "銀イオンの濃度を式にする", q: R`溶液 A の $[\mathrm{Ag^+}]$ を $s$ [mol/L] とする。$s$ を決める式は？`, opts: [
          { t: R`$s^2=4.0\times10^{-3}$`, c: "chinden", why: R`$[\mathrm{Ag^+}]=[\mathrm{CH_3COO^-}]$ とみなせるのは、純水に溶かしたときです。硝酸があると、溶け出した酢酸イオンの一部が酢酸に変わります。` },
          { t: R`$s(s-0.060)=4.0\times10^{-3}$`, ok: true, why: R`酢酸銀は $s$ [mol/L] 溶け、出てきた酢酸イオンのうち 0.060 mol/L が酢酸になります。電荷のつり合い $[\mathrm{Ag^+}]+[\mathrm{H^+}]=[\mathrm{CH_3COO^-}]+[\mathrm{NO_3^-}]$ で、小さい $[\mathrm{H^+}]$ を省いても同じ式になります。` },
          { t: R`$s(s+0.060)=4.0\times10^{-3}$`, c: "denka", why: R`酢酸イオンが銀イオンより多いとした式です。負の電荷の一部は $\mathrm{NO_3^-}$ が受け持つので、酢酸イオンは銀イオンより 0.060 mol/L だけ少なくなります。` },
          { t: R`$0.060s=4.0\times10^{-3}$`, c: "chinden", why: "0.060 mol/L は、酢酸になった量です。溶解度積の式に入れるのは、酢酸イオンのまま残っている量です。" } ] },
        { type: "num", ax: "calc", name: "(2) の水素イオン濃度", q: R`(2) 溶液 A の $[\mathrm{H^+}]$ は何 mol/L か。有効数字 2 けたで答える。`, ans: 2.7e-5, tol: .01, sig: 2, unit: "mol/L", c: "keta", traps: [
          [1.08e-5, R`$[\mathrm{CH_3COO^-}]$ に、$[\mathrm{Ag^+}]$ と同じ 0.10 mol/L を入れています。酢酸になった 0.060 mol/L を引きましょう。`, "denka"],
          [1.2e-5, R`酢酸と酢酸イオンの濃度の比が逆になっています。$K_a=\dfrac{[\mathrm{H^+}][\mathrm{CH_3COO^-}]}{[\mathrm{CH_3COOH}]}$ から変形し直しましょう。`, "hyou"],
          [1.039e-3, R`$\sqrt{cK_a}$ は、酢酸だけを溶かした水溶液の式です。溶液 A には酢酸イオンが多くあり、酢酸の電離はずっと抑えられています。`, "kinji"],
          [.06, R`硝酸の $\mathrm{H^+}$ がそのまま残るとしています。溶け出した酢酸イオンと結びついて、ほとんどが酢酸になります。`, "nokori"] ],
          after: R`(1) は $s^2-0.060s-4.0\times10^{-3}=0$ より $s=0.10$ mol/L です。$[\mathrm{CH_3COO^-}]=0.040$、$[\mathrm{CH_3COOH}]=0.060$ なので、$[\mathrm{H^+}]=1.8\times10^{-5}\times\dfrac{0.060}{0.040}=2.7\times10^{-5}$ mol/L です。0.040 や 0.060 の 0.1 % より小さいので、量のつり合いで $[\mathrm{H^+}]$ を省いてよかったことも確かめられます。` },
        { type: "num", ax: "calc", name: "(3) の沈殿の質量", q: "(3) 生じた沈殿は何 g か。有効数字 2 けたで答える。", ans: 3.34, tol: .015, sig: 2, unit: "g", c: "keta", traps: [
          [5.01, R`沈殿を 0.030 mol としています。加えた水酸化ナトリウムと同じ量が沈むとするか、$[\mathrm{Ag^+}]$ が 0.10 mol/L のまま変わらないとすると、この値になります。沈むと $[\mathrm{Ag^+}]$ も $[\mathrm{CH_3COO^-}]$ も減ります。`, "hyou"],
          [6.138, "酢酸がすべて中和されたとしています。加えた水酸化ナトリウムは 0.030 mol なので、酢酸 0.060 mol のうち半分は残ります。", "nokori"],
          [7.157, R`$[\mathrm{CH_3COO^-}]$ を 0.070 mol/L のままにしています。沈殿すると、銀イオンと一緒に酢酸イオンも減ります。`, "hyou"],
          [25.05, "2 次方程式のもう 1 つの解 0.15 mol を使っています。溶液にある銀イオンは 0.10 mol なので、それより多くは沈みません。", "nokori"],
          [.02, "それは沈殿の物質量です。式量 167 をかけて質量に直します。", "noudo"] ],
          after: R`水酸化ナトリウムは酢酸 0.030 mol と反応し、$\mathrm{CH_3COO^-}$ は 0.070 mol、$\mathrm{CH_3COOH}$ は 0.030 mol になります。沈殿を $y$ mol とすると $(0.10-y)(0.070-y)=4.0\times10^{-3}$ で、$y=0.020$、質量は $0.020\times167=3.3$ g です。` },
        { type: "lines", ax: "logic", name: "(4) の答案の穴", q: "次は (4) の答案です。答えの値は正しいのですが、誤ったことを書いた行が 1 つあります。その行を選んでください。", c: "chinden", lines: [
          { t: R`沈殿がちょうどすべて溶けたとき、溶液 1.0 L の中には、$\mathrm{Ag^+}$ が 0.10 mol、$\mathrm{CH_3COO^-}$ と $\mathrm{CH_3COOH}$ が合わせて 0.10 mol ある。`, why: "溶液 A に溶けていた量です。水酸化ナトリウムや硝酸を加えても、銀の量も、酢酸と酢酸イオンの合計も変わりません。" },
          { t: R`この瞬間には溶解平衡の式がまだ成り立つから、$[\mathrm{CH_3COO^-}]=\dfrac{4.0\times10^{-3}}{0.10}=0.040$ mol/L である。`, why: "固体がちょうどなくなる瞬間は、平衡の式が使える最後の点です。" },
          { t: R`よって $\mathrm{CH_3COOH}$ は $0.10-0.040=0.060$ mol である。硝酸を加える前は 0.030 mol だったから、0.030 mol 増えた。`, why: "実験 2 のあとの酢酸は、もとの 0.060 mol から、水酸化ナトリウムと反応した 0.030 mol を引いた量です。" },
          { t: R`沈殿が残っている間は溶解平衡が成り立ち、$[\mathrm{CH_3COO^-}]$ は変わらない。だから、加えた $\mathrm{H^+}$ と結びついたのは、沈殿から溶け出した $\mathrm{CH_3COO^-}$ だけである。`, bad: true, why: R`溶解平衡で一定なのは、$[\mathrm{Ag^+}]$ と $[\mathrm{CH_3COO^-}]$ の積です。沈殿が溶けると $[\mathrm{Ag^+}]$ が増えるので、$[\mathrm{CH_3COO^-}]$ は減ります。` },
          { t: R`溶液に残る $\mathrm{H^+}$ はごくわずかだから、加えた硝酸の物質量は $\mathrm{CH_3COOH}$ の増えた量に等しく、0.030 mol である。`, why: R`このときの $[\mathrm{H^+}]$ は $2.7\times10^{-5}$ mol/L で、0.030 に比べて無視できます。` } ],
          right: R`$[\mathrm{Ag^+}]$ は 0.080 から 0.10 mol/L に増え、$[\mathrm{CH_3COO^-}]$ は 0.050 から 0.040 mol/L に減る。加えた $\mathrm{H^+}$ 0.030 mol と結びついたのは、沈殿から溶け出した酢酸イオン 0.020 mol と、もとから溶液にあった酢酸イオン 0.010 mol である。` } ],
      model: [
        R`**(1)** $[\mathrm{Ag^+}]=s$ [mol/L] とおく。溶液 A では正と負の電荷がつり合うから、$[\mathrm{Ag^+}]+[\mathrm{H^+}]=[\mathrm{CH_3COO^-}]+[\mathrm{NO_3^-}]$ である。$[\mathrm{H^+}]$ はほかの濃度に比べて十分に小さいとみなす（(2) で確かめる）と、$[\mathrm{CH_3COO^-}]=s-0.060$ となる。`,
        R`固体が残っているから $s(s-0.060)=4.0\times10^{-3}$、すなわち $(s-0.10)(s+0.040)=0$。$s>0$ より $s=0.10$、よって $[\mathrm{Ag^+}]=\mathbf{0.10}$ **mol/L**。`,
        R`**(2)** $[\mathrm{CH_3COO^-}]=0.10-0.060=0.040$ mol/L である。溶けた酢酸銀は 0.10 mol/L だから、$[\mathrm{CH_3COOH}]=0.10-0.040=0.060$ mol/L である。よって $[\mathrm{H^+}]=K_a\dfrac{[\mathrm{CH_3COOH}]}{[\mathrm{CH_3COO^-}]}=1.8\times10^{-5}\times\dfrac{0.060}{0.040}=\mathbf{2.7\times10^{-5}}$ **mol/L**。この値は 0.040 に比べて十分に小さく、(1) の近似は正しい。`,
        R`**(3)** 加えた $\mathrm{OH^-}$ 0.030 mol は、$\mathrm{CH_3COOH+OH^-\longrightarrow CH_3COO^-+H_2O}$ と反応する。沈殿が生じる前の量は、$\mathrm{Ag^+}$ が 0.10 mol、$\mathrm{CH_3COO^-}$ が 0.070 mol、$\mathrm{CH_3COOH}$ が 0.030 mol とみなせる。`,
        R`酢酸銀が $y$ mol 沈殿して平衡になったとすると、体積は 1.0 L だから $(0.10-y)(0.070-y)=4.0\times10^{-3}$、すなわち $(y-0.020)(y-0.15)=0$。$0<y<0.070$ より $y=0.020$。沈殿の質量は $0.020\times167=3.34$、よって **3.3 g**。このとき $[\mathrm{CH_3COOH}]=0.030$ mol/L、$[\mathrm{CH_3COO^-}]=0.050$ mol/L で、$[\mathrm{H^+}]$ は $1.1\times10^{-5}$ mol/L と小さいから、無視してよい。`,
        R`**(4)** 沈殿がちょうどすべて溶けたとき、$\mathrm{Ag^+}$ は 0.10 mol、$\mathrm{CH_3COO^-}$ と $\mathrm{CH_3COOH}$ の和は 0.10 mol である。この瞬間には溶解平衡の式が成り立つから、$[\mathrm{CH_3COO^-}]=\dfrac{4.0\times10^{-3}}{0.10}=0.040$ mol/L で、$\mathrm{CH_3COOH}$ は 0.060 mol である。硝酸を加える前の $\mathrm{CH_3COOH}$ は 0.030 mol で、加えた $\mathrm{H^+}$ はほぼすべて $\mathrm{CH_3COOH}$ になるから、加えた硝酸は $0.060-0.030=\mathbf{0.030}$ **mol**。` ],
      parts: [
        [R`$[\mathrm{CH_3COO^-}]=[\mathrm{Ag^+}]-0.060$ の理由`, R`電荷のつり合いか、「$\mathrm{H^+}$ が酢酸イオンと結びついて酢酸になる」ことのどちらかが書けているか。`, "denka"],
        [R`$[\mathrm{H^+}]$ を省いてよいことの確認`, R`$2.7\times10^{-5}$ が 0.040 や 0.060 よりずっと小さいことに触れているか。`, "kinji"],
        ["水酸化ナトリウムが何と反応するか", "酢酸 0.030 mol と反応し、酢酸が 0.030 mol 残ることが書けているか。", "nokori"],
        ["沈殿による銀イオンと酢酸イオンの減り方", R`両方から同じ $y$ を引いた式になっているか。`, "hyou"],
        ["2 次方程式の解の選び方", R`$y=0.15$ を捨てる理由（はじめにある量より多くは沈まない）が書けているか。`, "nokori"],
        ["(3) の答えの単位", "物質量 0.020 mol に式量をかけて、g で答えているか。", "noudo"] ],
      note: "0.020 mol の沈殿を溶かすのに、硝酸は 0.030 mol 要ります。溶け出した分を酢酸に変えるだけでは足りず、溶液の酢酸イオンも減らさなければならないからです。加えた硝酸は、実験 2 の水酸化ナトリウムとちょうど同じ量で、銀イオンや酢酸の濃度は溶液 A と同じ値に戻っています。溶液 A は飽和していたので、これを理由にして (4) を答えても正解です。なお、実際の濃い溶液ではイオンどうしが影響し合うので、濃度の積はぴったり一定にはなりません。" },

    /* ───────── 電池と蒸気圧 ───────── */
    { id: "h3", title: "閉じた燃料電池の圧力計", topic: "電池と蒸気圧", min: 20, lv: 2, fig: "h3",
      st: [
        R`固体高分子形の燃料電池の水素極に容器 A を、酸素極に容器 B をつないだ。A と B の容積はどちらも 8.3 L で、全体を 60 ℃（333 K）に保つ。はじめ、A には水素だけ、B には酸素だけが、それぞれ $1.0\times10^5$ Pa で入っている。電流を流すと、次の反応が起こる。`,
        R`水素極：$\mathrm{H_2\longrightarrow2H^++2e^-}$`,
        R`酸素極：$\mathrm{O_2+4H^++4e^-\longrightarrow2H_2O}$`,
        R`生じた水はすべて B に出る。気体は電解質の膜を通り抜けない。膜に含まれる水は蒸発せず、その量は変わらない。気体はすべて理想気体とし、液体の水の体積と、水に溶ける気体の量は無視する。60 ℃ での水の飽和蒸気圧を $2.0\times10^4$ Pa、水の分子量を 18、気体定数を $8.3\times10^3$ Pa·L/(K·mol)、ファラデー定数を $9.65\times10^4$ C/mol とし、数値は有効数字 2 けたで答えよ。`,
        "この燃料電池から 2.0 A の一定の電流を、水素がなくなって電流が止まるまで流し続けた。",
        "(1) B の内側に水滴がつき始めるのは、電流を流し始めてから何秒後か。",
        "(2) B の全圧の最大値を求めよ。",
        R`(3) B の全圧が $9.0\times10^4$ Pa になったとき、B にある液体の水の質量を求めよ。`,
        "(4) 電流が止まったときの、B の全圧を求めよ。" ],
      stages: [
        { type: "multi", ax: "read", name: "止まったときに残るもの", q: "電流が止まったとき、容器の中にあるものをすべて選ぶ。", opts: [
          { t: "B の酸素", ok: true, why: "はじめの水素と酸素の物質量は同じです。水素 2 mol に対して酸素は 1 mol しか減らないので、酸素は半分残ります。" },
          { t: "B の水蒸気", ok: true, why: "液体の水があっても、飽和蒸気圧になるまでの分は水蒸気として残ります。" },
          { t: "B の液体の水", ok: true, why: R`水は、はじめの水素と同じ物質量だけできます。すべて水蒸気なら $1.0\times10^5$ Pa になるはずで、飽和蒸気圧を超えるので、一部は液体になります。` },
          { t: "A の水素", c: "nokori", why: "問題文に、水素がなくなって電流が止まるとあります。はじめの物質量が同じなら、先になくなるのは、2 倍の速さで減る水素です。" },
          { t: "A の液体の水", c: "hyou", why: "水ができるのは酸素極です。水素極の反応式には、水が出てきません。" },
          { t: "B の水素", c: "hyou", why: R`膜を通るのは $\mathrm{H^+}$ です。酸素極に着くと、酸素と電子を受け取って水になります。` } ] },
        { type: "choice", ax: "form", name: "水滴がつくまでを式にする", q: R`(1) の時間を $t$ [s] とする。$t$ を決める式は？`, opts: [
          { t: R`$2.0\,t=4n\times9.65\times10^4,\quad n=\dfrac{2.0\times10^4\times8.3}{8.3\times10^3\times333}$`, c: "hyou", why: "電子 4 mol で生じる水は 2 mol なので、水 1 mol あたりの電子は 2 mol です。4 は、酸素 1 mol あたりの電子の量です。" },
          { t: R`$2.0\,t=2n\times9.65\times10^4,\quad n=\dfrac{1.0\times10^5\times8.3}{8.3\times10^3\times333}$`, c: "jouki", why: "水蒸気の分圧が、はじめの全圧と同じになるまで待っています。水滴がつくのは、水蒸気の分圧が飽和蒸気圧になったときです。" },
          { t: R`$t=2.0\times2n\times9.65\times10^4,\quad n=\dfrac{2.0\times10^4\times8.3}{8.3\times10^3\times333}$`, c: "keta", why: "電気量に電流をかけています。電気量（C）は、電流（A）と時間（s）の積です。" },
          { t: R`$2.0\,t=2n\times9.65\times10^4,\quad n=\dfrac{2.0\times10^4\times8.3}{8.3\times10^3\times333}$`, ok: true, why: R`$n$ は、水蒸気の分圧が飽和蒸気圧になったときの、水蒸気の物質量です。水 1 mol には電子 2 mol が要ります。計算すると $t=5.8\times10^3$ s です。` } ] },
        { type: "num", ax: "calc", name: "(3) の液体の水", q: R`(3) B の全圧が $9.0\times10^4$ Pa になったとき、液体の水は何 g か。有効数字 2 けたで答える。`, ans: 2.162, tol: .02, sig: 2, unit: "g", c: "keta", traps: [
          [3.243, "生じた水の全部の質量です。水蒸気になっている 0.060 mol を引きます。", "jouki"],
          [1.081, R`B の全圧 $9.0\times10^4$ Pa を、そのまま酸素の分圧とみています。全圧から水蒸気の分圧 $2.0\times10^4$ Pa を引くと、酸素の分圧になります。水蒸気になっている水も、引かなければなりません。`, "jouki"],
          [.5405, "酸素 1 mol から水が 1 mol できるとしています。反応式の係数は 1：2 です。", "hyou"],
          [1.622, "酸素 1 mol から水が 1 mol できるとし、水蒸気になっている分も引いていません。反応式の係数は 1：2 です。", "hyou"],
          [.1201, "それは液体の水の物質量です。分子量 18 をかけて質量に直します。", "noudo"] ],
          after: R`酸素の分圧は $9.0\times10^4-2.0\times10^4=7.0\times10^4$ Pa で、はじめより $3.0\times10^4$ Pa 下がっています。減った酸素は 0.0901 mol、生じた水は 0.180 mol です。水蒸気の 0.0601 mol を引くと、液体は 0.120 mol、質量は 2.2 g になります。` },
        { type: "num", ax: "calc", name: "(4) の全圧", q: "(4) 電流が止まったときの B の全圧は何 Pa か。有効数字 2 けたで答える。", ans: 7.0e4, tol: .01, sig: 2, unit: "Pa", c: "keta", traps: [
          [5.0e4, "酸素の分圧だけです。液体の水があるので、水蒸気の分圧は飽和蒸気圧に等しく、それも足します。", "jouki"],
          [1.5e5, "生じた水がすべて水蒸気だとしています。水蒸気の分圧は、飽和蒸気圧より大きくはなりません。", "jouki"],
          [2.0e4, "酸素も全部なくなったとしています。水素 2 mol に対して、減る酸素は 1 mol です。", "nokori"] ],
          after: R`水素がすべて反応すると、酸素は水素の半分の物質量だけ減るので、分圧は $5.0\times10^4$ Pa になります。水蒸気の $2.0\times10^4$ Pa を足して、$7.0\times10^4$ Pa です。` },
        { type: "lines", ax: "logic", name: "(2) の答案の穴", q: "次は (2) の答案です。答えの値は正しいのですが、誤ったことを書いた行が 1 つあります。その行を選んでください。", c: "jouki", lines: [
          { t: "電子が 4 mol 流れるごとに、B では酸素が 1 mol 減り、水が 2 mol 生じる。", why: "酸素極の反応式の係数のとおりです。" },
          { t: "生じた水がすべて水蒸気になっている間は、B の気体は電子 4 mol ごとに 1 mol ずつ増えるから、全圧は上がっていく。", why: "減る酸素 1 mol と増える水蒸気 2 mol の差です。体積と温度が一定なので、気体の物質量が増えれば全圧も上がります。" },
          { t: R`水蒸気の分圧が $2.0\times10^4$ Pa になるまでに、酸素の分圧は $1.0\times10^4$ Pa 下がって $9.0\times10^4$ Pa になる。このときの全圧は $1.1\times10^5$ Pa である。`, why: "体積と温度が一定なので、分圧の変化の比は、物質量の変化の比 1：2 と同じです。" },
          { t: "そのあとに生じる水は液体になる。液体の水が増えるにつれて、B の水蒸気は減っていくから、全圧は下がっていく。", bad: true, why: "全圧が下がることは合っています。しかし、液体の水があるかぎり、水蒸気の分圧は飽和蒸気圧のまま変わりません。減っていくのは酸素です。" },
          { t: R`以上より、B の全圧の最大値は $1.1\times10^5$ Pa である。`, why: "最大になるのは、水滴がつき始めるときです。" } ],
          right: R`そのあとに生じる水はすべて液体になり、水蒸気の分圧は $2.0\times10^4$ Pa のまま変わらない。一方、酸素は減り続けるので、全圧は下がっていく。` } ],
      model: [
        "体積と温度が一定だから、分圧の変化は物質量の変化に比例する。酸素極の反応式より、電子が 4 mol 流れるごとに、B では酸素が 1 mol 減り、水が 2 mol 生じる。",
        R`**(1)** 水滴がつき始めるのは、水蒸気の分圧が $2.0\times10^4$ Pa になるときである。このとき水蒸気は $\dfrac{2.0\times10^4\times8.3}{8.3\times10^3\times333}=0.0601$ mol で、流れた電子は $0.0601\times2=0.120$ mol である。求める時間は $\dfrac{0.120\times9.65\times10^4}{2.0}=5.79\times10^3$ より、$\mathbf{5.8\times10^3}$ **秒後**。`,
        "**(2)** 水滴がつくまでは、電子 4 mol ごとに気体が 1 mol 増えるから、全圧は上がる。水滴がついたあとは、水蒸気の分圧が一定で酸素が減り続けるから、全圧は下がる。よって全圧は、水滴がつき始めるときに最大になる。",
        R`このとき水蒸気の分圧は $2.0\times10^4$ Pa、酸素の分圧は $1.0\times10^5-\dfrac12\times2.0\times10^4=9.0\times10^4$ Pa だから、最大値は $\mathbf{1.1\times10^5}$ **Pa**。`,
        R`**(3)** 全圧がはじめの $1.0\times10^5$ Pa より低いから、最大になったあとで、B には液体の水がある。水蒸気の分圧は $2.0\times10^4$ Pa、酸素の分圧は $9.0\times10^4-2.0\times10^4=7.0\times10^4$ Pa である。酸素の分圧ははじめより $3.0\times10^4$ Pa 下がったから、減った酸素は $\dfrac{3.0\times10^4\times8.3}{8.3\times10^3\times333}=0.0901$ mol、生じた水はその 2 倍の 0.180 mol である。`,
        R`このうち 0.0601 mol は水蒸気だから、液体の水は $0.180-0.0601=0.120$ mol で、質量は $0.120\times18=2.16$、よって **2.2 g**。`,
        R`**(4)** はじめの水素と酸素の物質量は等しい。水素がすべて反応すると、その半分の物質量の酸素が減るから、酸素の分圧は $1.0\times10^5\times\dfrac12=5.0\times10^4$ Pa になる。生じた水は、すべて水蒸気なら $1.0\times10^5$ Pa になる量で、飽和蒸気圧を超えるから、液体の水があり、水蒸気の分圧は $2.0\times10^4$ Pa である。よって全圧は $\mathbf{7.0\times10^4}$ **Pa**。` ],
      parts: [
        ["電子・酸素・水の比", "4：1：2 を、反応式から出しているか。", "hyou"],
        ["水滴がつき始める条件", "水蒸気の分圧が飽和蒸気圧に等しくなるとき、と書けているか。", "jouki"],
        ["(2) で最大になる理由", "水滴がつく前は上がり、ついたあとは下がることの、両方に触れているか。", "jouki"],
        ["(3) の酸素の分圧", "全圧から水蒸気の分圧を引いて、酸素の分圧を出しているか。", "kitai"],
        ["(4) で酸素が残る理由", "はじめの物質量が等しく、酸素の減り方が水素の半分であることを書いているか。", "nokori"],
        ["(4) で液体の水があることの確認", "水蒸気の分圧を飽和蒸気圧としてよい理由が、一言でも書けているか。", "jouki"] ],
      note: R`全圧の上がる速さと下がる速さは同じです。水滴がつく前は電子 4 mol ごとに気体が 1 mol 増え、ついたあとは 1 mol 減るからです。そのため、最大になるまでの 2 倍の時間がたつと、全圧ははじめの $1.0\times10^5$ Pa に戻ります。圧力計は流し始める前と同じ値を指しますが、B の中には液体の水が 1.1 g たまっています。` } ]
});
