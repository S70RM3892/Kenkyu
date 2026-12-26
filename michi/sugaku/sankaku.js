/* 数学II 三角関数。問題と図はすべて自作。計算の確かめは review/michi-sugaku-sankaku.md */
{
const R = String.raw, { make, seg, path, dot, txt, plot, curve } = FIGS.kit, PI = Math.PI;
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const num = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d || 0).replace("-", "−");
/* n/d を約分した π の倍数の文字。0 は "0" */
const pai = (n, d) => { if (d % 1) { n *= 2; d *= 2; } if (!n) return "0"; const g = gcd(n, d); n /= g; d /= g; const a = Math.abs(n); return (n < 0 ? "−" : "") + (a === 1 ? "" : a) + "π" + (d === 1 ? "" : "/" + d); };
/* π/12 の k 倍の角の sin。きまった値は分数と根号で書く */
const atai = k => { const v = Math.sin(k * PI / 12), q = ((k % 12) + 12) % 12, t = { 0: "0", 2: "1/2", 3: "√2/2", 4: "√3/2", 6: "1", 8: "√3/2", 9: "√2/2", 10: "1/2" }[q]; return t ? (v < -1e-9 ? "−" : "") + t : "約 " + num(v); };

/* 節 2：単位円の点と、波のグラフを同じつまみで動かす */
FIGS.sankakuEn = host => {
  const K0 = -12, K1 = 36, geo = (w, h) => { const r = Math.min(84, w * .165, h / 2 - 34), cx = r + 24; return { r, cx, cy: h / 2, gx: cx + r + 26, gw: w - cx - r - 42 }; };
  return make(host, { id: "sankakuEn", label: "左に単位円と動く点 P、右に波のグラフ。角を変えると、P の高さか横の位置がグラフの点になる", h: 262, state: { k: 2, f: 0 },
    drag(st, e) { const { r, cx, cy, gx, gw } = geo(e.w, e.h); if (e.start) st.right = e.x > cx + r + 13; if (st.right) { st.k = lim(Math.round(K0 + (e.x - gx) / gw * (K1 - K0)), K0, K1); return; }
      const m = Math.atan2(cy - e.y, e.x - cx) / (PI / 12); let k = Math.round(m + 24 * Math.round((st.k - m) / 24)); if (k > K1) k -= 24; if (k < K0) k += 24; st.k = k; },
    controls: [{ type: "choice", id: "f", label: "グラフにする量", options: [[0, "sin（高さ y）"], [1, "cos（横の位置 x）"]] }, { id: "k", label: "角 θ", min: K0, max: K1, step: 1, fmt: k => pai(k, 12) }],
    draw(x, w, h, st, c) {
      const { r, cx, cy, gx, gw } = geo(w, h), t = st.k * PI / 12, p = [cx + r * Math.cos(t), cy - r * Math.sin(t)], F = st.f ? Math.cos : Math.sin, G = k => gx + (k - K0) / (K1 - K0) * gw;
      seg(x, [cx - r - 12, cy], [cx + r + 13, cy], c.sub, 1.2); seg(x, [cx, cy - r - 14], [cx, cy + r + 14], c.sub, 1.2);
      path(x, Array.from({ length: 97 }, (_, i) => [cx + r * Math.cos(i * PI / 48), cy - r * Math.sin(i * PI / 48)]), c.ink, 2);
      /* 回った量を、少しずつ広がる線で見せる */
      const n = Math.max(2, Math.abs(st.k) * 4), sp = i => { const a = t * i / n, q = r * (.2 + .09 * Math.abs(a) / PI); return [cx + q * Math.cos(a), cy - q * Math.sin(a)]; };
      if (st.k) path(x, Array.from({ length: n + 1 }, (_, i) => sp(i)), c.noki, 1.8); seg(x, [cx, cy], p, c.noki, 2.4);
      if (st.f) seg(x, [cx, cy], [p[0], cy], c.red, 5); else seg(x, [p[0], cy], p, c.red, 5); seg(x, st.f ? [p[0], cy] : [cx, p[1]], p, c.sub, 1, [3, 4]);
      txt(x, "1", [cx + r + 7, cy + 13], c.sub, { a: "center", s: 12, halo: c.paper }); txt(x, "1", [cx - 8, cy - r - 8], c.sub, { a: "center", s: 12, halo: c.paper });
      /* グラフ。1 の高さを円の半径とそろえる */
      for (let k = K0; k <= K1; k += 12) { seg(x, [G(k), cy - r], [G(k), cy + r], k ? c.line : c.sub, 1); txt(x, pai(k, 12), [G(k), cy + r + 17], c.sub, { a: "center", s: 12 }); }
      for (const v of [-1, 1]) seg(x, [gx, cy - v * r], [gx + gw, cy - v * r], c.line, 1); seg(x, [gx, cy], [gx + gw, cy], c.sub, 1.2);
      const pts = (a, b) => Array.from({ length: 121 }, (_, i) => { const k = a + (b - a) * i / 120; return [G(k), cy - r * F(k * PI / 12)]; }); path(x, pts(K0, K1), c.sub, 1.4, [4, 5]); if (st.k) path(x, pts(0, st.k), c.noki, 3);
      const q = [G(st.k), cy - r * F(t)]; if (!st.f) seg(x, p, q, c.red, 1, [2, 5]); seg(x, [q[0], cy], q, c.red, 5); dot(x, q, 6, c.red, c.paper); dot(x, p, 7, c.noki, c.paper);
      txt(x, "P", [p[0] + (Math.cos(t) < -.2 ? -13 : 13), p[1] + (Math.sin(t) < 0 ? 12 : -12)], c.noki, { a: "center", b: 1, s: 15, halo: c.paper }); txt(x, st.f ? "y＝cosθ" : "y＝sinθ", [gx + gw, 14], c.ink, { a: "right", b: 1 });
    },
    read(st) { return `θ＝${pai(st.k, 12)}（${num(st.k * 15)}°）　${st.f ? "cosθ" : "sinθ"}＝${atai(st.f ? st.k + 6 : st.k)}`; } });
};
FIG_TASKS.sankakuEn = ["sinθ が 1/2 になる角を、1 周めの中で 2 つ見つける。2π を足した角では、点とグラフがどうなるかも見る", "cos に切りかえて、グラフのいちばん高い所が、円のどの位置に当たるかを見る"];

/* 節 3：かっこの中の数と、ずれの量 */
FIGS.sankakuNami = host => {
  const X0 = -PI, X1 = 3 * PI, wave = (a, b, c) => { const s = `${a === 1 ? "" : num(a) + " "}sin`, B = b === 1 ? "" : num(b); return c ? `${s}(${B}x ${c > 0 ? "−" : "＋"} ${pai(Math.abs(c), 6)})` : `${s} ${B}x`; };
  return make(host, { id: "sankakuNami", label: "y＝a sin(bx−c) のグラフ。かっこの中の数を変えると、周期とずれる量が変わる", h: 286, state: { a: 1, b: 2, c: 2 },
    controls: [{ type: "choice", id: "b", label: "x にかける数 b", options: [[.5, "b＝0.5"], [1, "b＝1"], [2, "b＝2"], [3, "b＝3"]] }, { id: "c", label: "引く数 c", min: -6, max: 6, step: 1, fmt: v => pai(v, 6) }, { id: "a", label: "a（高さ）", min: .5, max: 2, step: .5, fmt: v => num(v) }],
    draw(x, w, h, st, c) {
      const { a, b } = st, C = st.c * PI / 6, box = [10, 30, w - 20, h - 62], P = plot(box, [X0, X1], [-2.2, 2.2]);
      for (let k = -2; k <= 6; k++) { seg(x, P(k * PI / 2, -2.2), P(k * PI / 2, 2.2), c.line, k % 2 ? .6 : 1.1); if (k % 2 === 0) txt(x, pai(k, 2), [lim(P(k * PI / 2, 0)[0], 16, w - 16), h - 14], c.sub, { a: "center", s: 12 }); }
      for (const v of [-2, -1, 1, 2]) seg(x, P(X0, v), P(X1, v), c.line, .8); seg(x, P(X0, 0), P(X1, 0), c.sub, 1.4); seg(x, P(0, -2.2), P(0, 2.2), c.sub, 1.4);
      for (const v of [1, -1]) txt(x, num(v), [P(0, 0)[0] - 6, P(0, v)[1] - 8], c.sub, { a: "right", s: 12, halo: c.paper });
      const g = (s, col, wd, dash) => path(x, curve(P, X => a * Math.sin(b * X - s), X0, X1, [-3, 3], 400), col, wd, dash);
      if (st.c) g(0, c.sub, 1.6, [4, 5]); g(C, c.noki, 3);
      /* ずれを、中心線を上向きに横切る所で見せる */
      const u = P(0, 0), v = P(lim(C / b, X0, X1), 0), far = C / b < X0; if (st.c) { seg(x, u, v, c.red, 5); dot(x, u, 5, c.sub, c.paper); }
      if (!far) dot(x, v, 6, c.red, c.paper); if (st.c) txt(x, pai(st.c, 6 * b), [lim((u[0] + v[0]) / 2, 24, w - 24), u[1] + 17], c.red, { a: "center", b: 1, s: 14, halo: c.paper });
      txt(x, st.c ? `点線は y＝${wave(a, b, 0)}` : "引く数が 0 なので、ずれていない", [10, 13], c.sub, { s: 12 });
    },
    read(st) { const { a, b, c } = st; return `y＝${wave(a, b, c)}　周期 ${pai(2, b)}　` + (c ? `${c > 0 ? "右" : "左"}へ ${pai(Math.abs(c), 6 * b)} ずれる` : "ずれはなし"); } });
};
FIG_TASKS.sankakuNami = ["c を π/3 にしたまま b を 1、2、3 と変え、ずれる量がどう変わるかを見る", "b を 2 にして、右へちょうど π/4 ずれる c の値をさがす"];

/* 節 7：係数の点 (a, b) と、足した波 */
FIGS.sankakuGousei = host => {
  const geo = (w, h) => w >= 520 ? { u: 21, ox: 112, oy: h / 2, box: [236, 30, w - 250, h - 62] } : { u: 18, ox: w / 2, oy: 98, box: [14, 220, w - 28, h - 252] }, sq = { 2: "√2", 5: "√5", 8: "2√2", 10: "√10", 13: "√13", 17: "√17", 18: "3√2", 20: "2√5", 32: "4√2" };
  const kei = (v, t, first) => v ? `${v < 0 ? "−" : first ? "" : "＋"}${Math.abs(v) === 1 ? "" : Math.abs(v)}${t}` : "";
  return make(host, { id: "sankakuGousei", label: "sin の係数 a と cos の係数 b を座標にした点と、足し合わせた波のグラフ", h: w => w >= 520 ? 262 : 410, state: { a: 3, b: 4 },
    drag(st, e) { const { u, ox, oy, box } = geo(e.w, e.h); if (e.start) st.on = box[0] > 100 ? e.x < box[0] - 10 : e.y < box[1] - 10; if (!st.on) return; const a = lim(Math.round((e.x - ox) / u), -4, 4), b = lim(Math.round((oy - e.y) / u), -4, 4); if (a || b) { st.a = a; st.b = b; } },
    controls: [{ id: "a", label: "sin の係数 a", min: -4, max: 4, step: 1, fmt: v => num(v), on: st => { if (!st.a && !st.b) st.b = 1; } }, { id: "b", label: "cos の係数 b", min: -4, max: 4, step: 1, fmt: v => num(v), on: st => { if (!st.a && !st.b) st.a = 1; } }],
    draw(x, w, h, st, c) {
      const { u, ox, oy, box } = geo(w, h), { a, b } = st, r = Math.hypot(a, b), al = Math.atan2(b, a), p = [ox + a * u, oy - b * u], show = b || a < 0;
      for (let i = -4; i <= 4; i++) { seg(x, [ox + i * u, oy - 4 * u], [ox + i * u, oy + 4 * u], c.line, .7); seg(x, [ox - 4 * u, oy - i * u], [ox + 4 * u, oy - i * u], c.line, .7); }
      seg(x, [ox - 4.4 * u, oy], [ox + 4.4 * u, oy], c.sub, 1.3); seg(x, [ox, oy - 4.4 * u], [ox, oy + 4.4 * u], c.sub, 1.3);
      seg(x, [ox, oy], [p[0], oy], c.noki, 4); seg(x, [p[0], oy], p, c.red, 4); seg(x, [ox, oy], p, c.ink, 2.6);
      if (show) { path(x, Array.from({ length: 31 }, (_, i) => [ox + 15 * Math.cos(al * i / 30), oy - 15 * Math.sin(al * i / 30)]), c.ink, 1.6); txt(x, "α", [ox + 27 * Math.cos(al / 2), oy - 27 * Math.sin(al / 2)], c.ink, { a: "center", b: 1, halo: c.paper }); }
      dot(x, p, 6, c.ink, c.paper); txt(x, `(${num(a)}, ${num(b)})`, [lim(p[0], 30, w - 30), p[1] + (b < 0 ? 15 : -15)], c.ink, { a: "center", b: 1, halo: c.paper });
      const P = plot(box, [0, 2 * PI], [-6.2, 6.2]), g = (F, col, wd) => path(x, curve(P, F, 0, 2 * PI, [-7, 7], 200), col, wd);
      for (let k = 0; k <= 4; k++) { seg(x, P(k * PI / 2, -6.2), P(k * PI / 2, 6.2), k ? c.line : c.sub, 1); txt(x, pai(k, 2), [P(k * PI / 2, 0)[0], box[1] + box[3] + 15], c.sub, { a: k === 0 ? "left" : k === 4 ? "right" : "center", s: 12 }); }
      seg(x, P(0, 0), P(2 * PI, 0), c.sub, 1.3); for (const s of [1, -1]) seg(x, P(0, s * r), P(2 * PI, s * r), c.ink, 1, [5, 5]);
      g(t => a * Math.sin(t), c.noki, 1.6); g(t => b * Math.cos(t), c.red, 1.6); g(t => a * Math.sin(t) + b * Math.cos(t), c.ink, 3.2); txt(x, "青 a sinθ　赤 b cosθ　黒は和", [box[0], box[1] - 13], c.sub, { s: 12 });
    },
    read(st) { const { a, b } = st, q = a * a + b * b, r = Math.sqrt(q), al = Math.atan2(b, a), k = al / (PI / 4), nice = Math.abs(k - Math.round(k)) < 1e-9, top = Number.isInteger(r) ? String(r) : sq[q], s = al < -1e-9 ? "−" : "＋", in_ = Math.abs(al) < 1e-9 ? " θ" : nice ? `(θ${s}${pai(Math.abs(Math.round(k)), 4)})` : "(θ＋α)";
      return `${kei(a, " sinθ", 1)}${kei(b, " cosθ", !a)}＝${top === "1" ? "" : top + " "}sin${in_}　最大 ${top}${nice ? "" : "　α は約 " + num(al)}`; } });
};
FIG_TASKS.sankakuGousei = ["a を −1、b を 1 にして、点が第何象限にあるか、α がいくつかを見る", "黒い波のいちばん高い所と、青と赤の波のいちばん高い所が、同じ θ かどうかを比べる"];

  /* 共テ形式の動かない図：0 から 2π までの波、傾けた本棚 */
  const nami = f => z => z.graph(130, 116, { x: [0, 2 * Math.PI], y: [-1.25, 1.35], name: ["*θ*", "*y*"], xt: [[Math.PI, "π"], [2 * Math.PI, ""]], yt: [[1, "1"], [-1, "−1"]] }, G => [G.f(f), G.text(2 * Math.PI, 0, "2π", 5, 16)]);
  const hondana = z => {
    const s = 8.4, q = 34 * Math.PI / 180, A = [66, 186], P = (l, a) => [A[0] + s * l[0] * Math.cos(a) - s * l[1] * Math.sin(a), A[1] - s * l[0] * Math.sin(a) - s * l[1] * Math.cos(a)];
    const B = P([24, 0], q), C = P([24, 7], q), D = P([0, 7], q), t = Array.from({ length: 13 }, (_, i) => [A[0] + 34 * Math.cos(q * i / 12), A[1] - 34 * Math.sin(q * i / 12)]);
    return z.svg(296, 224, z.wall(8, A[1], 288, A[1]), z.poly([A, B, C, D], "area"), z.poly([A, B, C, D], "main none"), z.chain([A, B, C, D, A], "main"), z.chain(t, "thin"), z.text(A[0] + 47, A[1] - 9, "*θ*"),
      z.line(D[0], D[1], D[0], 210, "thin dash"), z.line(B[0], B[1], B[0], 210, "thin dash"), z.span(D[0], 208, B[0], 208, "*w*", 0, -5), z.line(C[0], C[1], 270, C[1], "thin dash"), z.span(264, A[1], 264, C[1], "*h*", 12, 5),
      z.text(A[0] - 10, A[1] + 15, "A"), z.text(B[0] + 12, B[1] + 6, "B"), z.text(C[0] - 4, C[1] - 7, "C"), z.text(D[0] - 10, D[1] - 2, "D"), z.text((A[0] + B[0]) / 2 + 12, (A[1] + B[1]) / 2 + 14, "24"), z.text((A[0] + D[0]) / 2 + 13, (A[1] + D[1]) / 2 - 1, "7"));
  };

/* 「はじめて」の動かない図 */
const yumi = (z, x, y, r, a, b, c = "thin") => z.chain(Array.from({ length: 31 }, (_, i) => { const t = (a + (b - a) * i / 30) * Math.PI / 180; return [x + r * Math.cos(t), y - r * Math.sin(t)]; }), c);
const zuIppan = z => { const c = [76, 88], P = Array.from({ length: 66 }, (_, i) => { const d = i * 6, t = d * Math.PI / 180, r = 17 + d / 26; return [c[0] + r * Math.cos(t), c[1] - r * Math.sin(t)]; }), e = P[65]; return z.svg(326, 176, z.line(76, 88, 146, 88, "bold"), z.line(76, 88, 137, 53, "main"), z.line(76, 88, 137, 123, "dash"), z.chain(P.slice(0, 64), "thin"), z.arrow(...P[62], ...e, "thin"), yumi(z, 76, 88, 46, 0, -26), z.arrow(76 + 46 * Math.cos(.38), 88 + 46 * Math.sin(.38), 76 + 46 * Math.cos(.52), 88 + 46 * Math.sin(.52), "thin"), z.text(60, 44, "390°"), z.text(127, 145, "−30°"), z.text(140, 47, "動径"), z.text(136, 104, "始線", "start"), z.arrow(176, 88, 316, 88, "thin"), z.arrow(246, 160, 246, 12, "thin"), z.text(319, 80, "*x*"), z.text(256, 16, "*y*"), z.line(246, 88, 212, 29, "main"), yumi(z, 246, 88, 16, 0, 120), z.text(258, 71, "120°", "start"), z.text(287, 48, "第1象限"), z.text(200, 70, "第2象限"), z.text(204, 128, "第3象限"), z.text(287, 128, "第4象限")); };
const zuKodo = z => { const q = 180 / Math.PI, c = Math.cos(1), s = Math.sin(1); return z.svg(230, 186, z.circle(88, 94, 80, "thin"), z.circle(88, 94, 40, "thin"), z.line(88, 94, 168, 94), z.line(88, 94, 88 + 80 * c, 94 - 80 * s), yumi(z, 88, 94, 80, 0, q, "main"), yumi(z, 88, 94, 40, 0, q, "main"), z.dot(88, 94), z.text(108, 111, "5 m"), z.text(103, 45, "10 m", "end"), z.text(166, 52, "弧 10 m", "start"), z.text(131, 86, "5 m", "start")); };
const zuTan = z => { const h = Math.PI / 2; return z.graph(310, 214, { x: [-3.1, 5.1], y: [-3.3, 3.4], name: ["*θ*", "*y*"], o: false }, G => [G.text(0, 0, "O", 10, 16), [-h, h, 3 * h].map(v => G.seg(v, -3.3, v, 3.4, "thin dash")), G.f(Math.tan, "main", [-1.35, 1.35]), G.f(Math.tan, "main", [2 * h - 1.35, 2 * h + 1.35]), G.text(-h, 0, "−π/2", -3, 17, "end"), G.text(h, 0, "π/2", 4, 17, "start"), G.text(2 * h, 0, "π", -9, -7), G.text(3 * h, 0, "3π/2", -4, 17, "end")]); };
const zuEnhan = z => { const one = (c, a, b) => [z.arrow(c - 66, 76, c + 72, 76, "thin"), z.arrow(c, 144, c, 8, "thin"), yumi(z, c, 76, 54, 0, 360, ""), yumi(z, c, 76, 54, a, b, "main")]; return z.svg(326, 168, one(82, 30, 150), z.line(20, 49, 146, 49, "dash"), z.dot(82 + 46.8, 49, true), z.dot(82 - 46.8, 49, true), z.text(136, 43, "π/6", "start"), z.text(35, 40, "5π/6", "end"), z.text(86, 66, "1/2", "start"), z.text(82, 163, "sin *θ* > 1/2"), one(246, -60, 60), z.line(273, 12, 273, 138, "dash"), z.dot(273, 29.2), z.dot(273, 122.8), z.text(280, 26, "π/3", "start"), z.text(280, 137, "5π/3", "start"), z.text(269, 92, "1/2", "end"), z.text(246, 163, "cos *θ* ≧ 1/2")); };
const zuKahou = z => { const at = (c, d) => [c + 56 * Math.cos(d * Math.PI / 180), 80 - 56 * Math.sin(d * Math.PI / 180)], one = (c, p, q) => [z.arrow(c - 66, 80, c + 70, 80, "thin"), z.arrow(c, 146, c, 10, "thin"), yumi(z, c, 80, 56, 0, 360, ""), z.line(c, 80, ...at(c, p)), z.line(c, 80, ...at(c, q)), z.line(...at(c, p), ...at(c, q), "main"), z.dot(...at(c, p)), z.dot(...at(c, q))]; return z.svg(326, 170, one(80, 115, 40), yumi(z, 80, 80, 14, 0, 115), yumi(z, 80, 80, 27, 0, 40), z.text(51, 22, "P"), z.text(130, 40, "Q", "start"), z.text(69, 60, "*α*", "end"), z.text(110, 73, "*β*", "start"), z.text(80, 164, "もとの図"), one(226, 75, 0), yumi(z, 226, 80, 16, 0, 75), z.text(246, 20, "P", "start"), z.text(289, 73, "Q", "start"), z.text(305, 97, "(1, 0)"), z.text(230, 97, "*α*−*β*", "start"), z.text(226, 164, "−*β* だけ回した図")); };
MICHI.add({
  sub: "sugaku", id: "sankaku", name: "三角関数", course: "数学II", order: 100, need: ["nijikansuu", "keiryou"],
  goal: "角を回った量としてとらえ、サイン、コサイン、タンジェントのグラフ、方程式、最大・最小を、単位円と加法定理から自分で組み立てて解けるようになる。",

  lesson: [
    { name: "回った量を角で表す",
      body: [
        R`観覧車が反時計回りに $30^\circ$ 進んだ所を考えます。そのままもう 1 周すると、ゴンドラは同じ場所に戻りますが、進んだ量は $390^\circ$ です。逆向きに $30^\circ$ 進めば、別の場所に着きます。回った量と向きを表せるように、角の範囲を広げます。`,
        R`反時計回りを正、時計回りを負と決めます。逆向きの $30^\circ$ は $-30^\circ$ です。はじめの位置の半直線を**始線**、回る半直線を**動径**といい、こうして広げた角を**一般角**といいます。`,
        R`動径が $30^\circ$ と同じ位置に来る角は、$390^\circ,\ 750^\circ,\ -330^\circ$ などたくさんあります。1 周するごとに同じ位置に戻るので、まとめて $30^\circ+360^\circ\times n$（$n$ は整数）と書きます。`,
        R`座標で考えるときは、原点を中心に、$x$ 軸の正の部分を始線にします。$x$ 軸と $y$ 軸で分けた 4 つの部分を、右上から反時計回りに、第 1 象限、第 2 象限、第 3 象限、第 4 象限といいます。$120^\circ$ の動径は第 2 象限にあります。`,
        { t: "左は、始線から反時計回りに 1 周と 30° 回った 390° の動径。時計回りの −30° は別の位置にある。右は、x 軸と y 軸で分けた 4 つの象限と、第 2 象限にある 120° の動径", draw: zuIppan },
        R`ここで三角比を思い出しておきます。直角三角形の 1 つの鋭角について、斜辺を 1 としたときの高さが $\sin$、底辺が $\cos$、高さ÷底辺が $\tan$ です。`,
        R`辺の比が $1:2:\sqrt3$ の三角形から、$\sin30^\circ=\dfrac12,\ \cos30^\circ=\dfrac{\sqrt3}2,\ \tan30^\circ=\dfrac1{\sqrt3}$ です。$60^\circ$ では高さと底辺が入れかわり、$\sin60^\circ=\dfrac{\sqrt3}2,\ \cos60^\circ=\dfrac12,\ \tan60^\circ=\sqrt3$ です。`,
        R`辺の比が $1:1:\sqrt2$ の三角形から、$\sin45^\circ=\cos45^\circ=\dfrac{\sqrt2}2,\ \tan45^\circ=1$ です。$120^\circ$ のような鈍角では、$\sin120^\circ=\sin60^\circ$、$\cos120^\circ=-\cos60^\circ$ でした。負になる理由は、3 つめの節で円を使って見直します。` ],
      ex: { q: R`$1000^\circ$ と $-500^\circ$ の動径は、それぞれ第何象限にあるか。`,
        steps: [
          [R`$1000^\circ=280^\circ+360^\circ\times2$`, R`$360^\circ$ を何回か引いて、$0^\circ$ 以上 $360^\circ$ 未満の角に直します。動径の位置は変わりません。`],
          [R`$270^\circ<280^\circ<360^\circ$`, R`$270^\circ$ が真下、$360^\circ$ が右です。その間なので、右下の第 4 象限です。`],
          [R`$-500^\circ=220^\circ+360^\circ\times(-2)$`, R`負の角には $360^\circ$ を足します。1 回では $-140^\circ$ でまだ負なので、2 回足します。`],
          [R`$180^\circ<220^\circ<270^\circ$`, R`$180^\circ$ が左、$270^\circ$ が真下です。その間なので、左下の第 3 象限です。`] ],
        a: R`$1000^\circ$ は第 4 象限、$-500^\circ$ は第 3 象限` },
      check: { type: "num", q: R`動径の位置が $-400^\circ$ と同じになる角を、$0^\circ$ 以上 $360^\circ$ 未満で答えよ。`, ans: 320, tol: 0, unit: "°", to: 0,
        traps: [[40, R`$400-360=40$ と、向きを考えずに計算しています。$-400^\circ$ は時計回りに 1 周と $40^\circ$ なので、反時計回りで測ると $360^\circ-40^\circ$ です。`], [-40, R`$360^\circ$ を 1 回足した所で止まっています。まだ負なので、もう 1 回足します。`]],
        after: R`$-400^\circ+360^\circ\times2=320^\circ$ です。動径は第 4 象限にあります。` } },

    { name: "弧の長さで角を測る",
      body: [
        "半径 10 m の円い池のふちを 10 m 歩きます。次に、半径 5 m の円い池のふちを 5 m 歩きます。歩いた道のりは違いますが、池の中心から見て回った角は同じです。どちらも「半径と同じ長さの弧」を進んだからです。",
        R`円はどれも同じ形なので、弧の長さが半径の何倍かを言えば、角の大きさが決まります。弧の長さ÷半径で角を表す方法を**弧度法**、その単位を**ラジアン**といいます。弧が半径と同じ長さのとき 1 ラジアンで、およそ $57.3^\circ$ です。`,
        { t: "中心が同じで、半径が 10 m と 5 m の 2 つの円。どちらも半径と同じ長さの弧を太くかいてあり、2 つの弧を見る角は同じ", draw: zuKodo },
        R`1 周の弧は $2\pi r$ なので、半径 $r$ の $2\pi$ 倍です。だから $360^\circ$ は $2\pi$ ラジアン、$180^\circ$ は $\pi$ ラジアンです。`,
        R`これを分けると $30^\circ=\dfrac\pi6,\ 45^\circ=\dfrac\pi4,\ 60^\circ=\dfrac\pi3,\ 90^\circ=\dfrac\pi2$ です。度からは $\dfrac\pi{180}$ 倍、ラジアンからは $\dfrac{180}\pi$ 倍で直せます。単位のラジアンは、ふつう書きません。`,
        R`半径 $r$、中心角 $\theta$（シータ）の扇形では、弧の長さが半径の $\theta$ 倍なので $l=r\theta$ です。面積は、円の面積 $\pi r^2$ の $\dfrac\theta{2\pi}$ 倍なので $S=\dfrac12r^2\theta$ です。`,
        R`$l=r\theta$ を使うと、面積は $S=\dfrac12lr$ とも書けます。三角形の「底辺×高さ÷2」と同じ形です。`,
        R`$l=r\theta$ と $S=\dfrac12r^2\theta$ の $\theta$ には、ラジアンの値を入れます。$60^\circ$ だからと 60 を入れると、弧が半径の 60 倍になってしまいます。` ],
      ex: { q: R`半径 6、中心角 $150^\circ$ の扇形の、弧の長さ、面積、周の長さを求めよ。`,
        steps: [
          [R`$150\times\dfrac\pi{180}=\dfrac{5\pi}6$`, "はじめに、角をラジアンに直します。"],
          [R`$l=6\times\dfrac{5\pi}6=5\pi$`, R`弧の長さは $r\theta$ です。`],
          [R`$S=\dfrac12\times6^2\times\dfrac{5\pi}6=15\pi$`, R`$\dfrac12r^2\theta$ に入れます。$\dfrac12lr=\dfrac12\times5\pi\times6$ でも同じ値になります。`],
          [R`周の長さ $=5\pi+6+6=5\pi+12$`, "扇形の周は、弧と 2 本の半径でできています。"] ],
        a: R`弧の長さ $5\pi$、面積 $15\pi$、周の長さ $5\pi+12$` },
      check: { type: "expr", q: "半径が 4 で、周の長さが 14 の扇形がある。中心角は何ラジアンか。", ans: "3/2", to: 1,
        traps: [["7/2", "周の長さをそのまま弧の長さとしています。扇形の周には、半径が 2 本ふくまれます。"], ["5/2", "半径を 1 本だけ引いています。まっすぐな辺は 2 本あります。"], ["3*pi/2", R`弧の長さ÷半径が、そのままラジアンの値です。$\pi$ をかける必要はありません。`]],
        after: R`弧の長さは $14-4\times2=6$ なので、中心角は $6\div4=\dfrac32$ ラジアンです。$\pi$ の付かないラジアンの値もあります。` } },

    { name: "単位円で値を決める", fig: "sankakuEn", figAt: 4,
      body: [
        R`直角三角形で決めた $\sin$ は、$210^\circ$ や $-30^\circ$ には使えません。そこで、原点を中心とする半径 1 の円を使います。これを**単位円**といいます。`,
        R`角 $\theta$ の動径と単位円の交点を P$(x,\ y)$ とします。$\cos\theta=x,\ \sin\theta=y,\ \tan\theta=\dfrac yx$ と決めます。鋭角なら、斜辺 1 の直角三角形の底辺と高さなので、三角比と同じ値です。`,
        R`$\theta=\dfrac{7\pi}6$ なら、P は左へ $\dfrac{\sqrt3}2$、下へ $\dfrac12$ の所です。$\sin\theta=-\dfrac12,\ \cos\theta=-\dfrac{\sqrt3}2,\ \tan\theta=\dfrac1{\sqrt3}$ です。`,
        R`P は円の上にあるので、$-1\le\sin\theta\le1,\ -1\le\cos\theta\le1$ です。$\tan\theta$ は原点と P を結ぶ直線の傾きで、どんな値もとります。P が真上か真下に来て $x=0$ になる角では、$\tan\theta$ はありません。`,
        R`P は $x^2+y^2=1$ をみたすので、$\sin^2\theta+\cos^2\theta=1$ です。$\sin^2\theta$ は $(\sin\theta)^2$ のことです。$\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ も成り立ち、1 つめの式を $\cos^2\theta$ で割ると $1+\tan^2\theta=\dfrac1{\cos^2\theta}$ となります。`,
        R`角を変えた式は、P の動きで読みます。$-\theta$ は $x$ 軸で折り返すので $\sin(-\theta)=-\sin\theta,\ \cos(-\theta)=\cos\theta$。$\pi-\theta$ は $y$ 軸で折り返すので $\sin(\pi-\theta)=\sin\theta,\ \cos(\pi-\theta)=-\cos\theta$。`,
        R`$\theta+\pi$ は原点の反対側なので $\sin(\theta+\pi)=-\sin\theta,\ \cos(\theta+\pi)=-\cos\theta$ で、$\tan$ は変わりません。$2\pi$ を足すと、どれも元の値に戻ります。`,
        R`$\dfrac\pi2-\theta$ は直線 $y=x$ で折り返すので、横と縦が入れかわり、$\sin\left(\dfrac\pi2-\theta\right)=\cos\theta,\ \cos\left(\dfrac\pi2-\theta\right)=\sin\theta$ です。$\theta$ を $-\theta$ に変えると、$\sin\left(\theta+\dfrac\pi2\right)=\cos\theta,\ \cos\left(\theta+\dfrac\pi2\right)=-\sin\theta$ です。` ],
      ex: { q: R`$\theta$ の動径が第 3 象限にあり、$\tan\theta=2$ である。$\cos\theta$ と $\sin\theta$ の値を求めよ。`,
        steps: [
          [R`$\dfrac1{\cos^2\theta}=1+2^2=5$`, R`$\tan$ だけがわかっているので、$1+\tan^2\theta=\dfrac1{\cos^2\theta}$ を使います。`],
          [R`$\cos^2\theta=\dfrac15$`, "両辺の逆数をとります。"],
          [R`$\cos\theta=-\dfrac1{\sqrt5}=-\dfrac{\sqrt5}5$`, "第 3 象限の点は左下にあるので、横の位置は負です。符号は、象限を見て決めます。"],
          [R`$\sin\theta=\tan\theta\cos\theta=-\dfrac{2\sqrt5}5$`, R`$\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ の分母を払いました。こちらも負で、第 3 象限と合います。`] ],
        a: R`$\cos\theta=-\dfrac{\sqrt5}5,\quad\sin\theta=-\dfrac{2\sqrt5}5$` },
      check: { type: "choice", q: R`$\theta$ の動径が第 4 象限にあり、$\cos\theta=\dfrac5{13}$ である。$\sin\theta$ と $\tan\theta$ の値の組はどれか。`, to: 2, opts: [
        { t: R`$\sin\theta=-\dfrac{12}{13},\ \tan\theta=-\dfrac{12}5$`, ok: true, why: R`$\sin^2\theta=1-\dfrac{25}{169}=\dfrac{144}{169}$ です。第 4 象限は右下なので、$\sin\theta$ は負です。$\tan\theta$ は $\sin\theta\div\cos\theta$ です。` },
        { t: R`$\sin\theta=\dfrac{12}{13},\ \tan\theta=\dfrac{12}5$`, why: R`2 乗から戻すときに、正の値だけを選んでいます。第 4 象限の点は $x$ 軸より下にあります。` },
        { t: R`$\sin\theta=-\dfrac{12}{13},\ \tan\theta=\dfrac{12}5$`, why: R`$\sin\theta$ は合っています。負の数を正の数で割るので、$\tan\theta$ は負です。` },
        { t: R`$\sin\theta=-\dfrac{12}{13},\ \tan\theta=-\dfrac5{12}$`, why: R`$\cos\theta\div\sin\theta$ を計算しています。$\tan\theta$ は縦÷横です。` } ] } },

    { name: "波の形、のび縮みと移動", fig: "sankakuNami",
      body: [
        R`前の節の図で、横に $\theta$、縦に P の高さをとると、$y=\sin\theta$ のグラフになりました。$-1$ と 1 の間を上下する波で、$2\pi$ 進むごとに同じ形をくり返します。この $2\pi$ を**周期**といいます。`,
        R`$\cos\theta=\sin\left(\theta+\dfrac\pi2\right)$ なので、$y=\cos\theta$ のグラフは、$\sin$ のグラフを左へ $\dfrac\pi2$ ずらしたものです。$\sin$ のグラフは原点について対称、$\cos$ のグラフは $y$ 軸について対称です。`,
        R`$y=\tan\theta$ は、$\pi$ 足すと同じ値に戻るので、周期は $\pi$ です。$\theta$ が左から $\dfrac\pi2$ に近づくと値は限りなく大きくなり、右から近づくと限りなく小さくなります。グラフは直線 $\theta=\dfrac\pi2$ に近づくだけで、届きません。このような直線を**漸近線**といいます。`,
        { t: "y＝tan θ のグラフ。θ が −π/2 から π/2 の間と、π/2 から 3π/2 の間に、同じ形の右上がりの曲線がある。縦の破線が漸近線", draw: zuTan },
        R`$y=2\sin\theta$ は、高さがどこも 2 倍です。値は $-2$ から 2 まで動き、周期は変わりません。`,
        R`$y=\sin2\theta$ は、$2\theta$ が $2\pi$ 進むと 1 つの波が終わります。$\theta$ は $\pi$ だけ進めばよいので、周期は半分の $\pi$ です。$k>0$ のとき、$\sin k\theta$ と $\cos k\theta$ の周期は $\dfrac{2\pi}k$、$\tan k\theta$ の周期は $\dfrac\pi k$ です。`,
        R`平行移動は、2 次関数と同じ考えです。$y=\sin(\theta-p)$ は、$y=\sin\theta$ を $\theta$ 軸の方向に $p$ だけ動かしたグラフです。`,
        R`2 つが重なると、間違えやすくなります。$y=\sin\left(2\theta-\dfrac\pi3\right)$ は、$y=\sin2\theta$ をいくら動かしたものでしょうか。かっこの中が 0 になるのは $\theta=\dfrac\pi6$ なので、波の始まりは $\dfrac\pi6$ です。$2\left(\theta-\dfrac\pi6\right)$ と、$\theta$ の係数でくくれば、動いた量が見えます。` ],
      ex: { q: R`関数 $y=2\sin\left(3\theta+\dfrac\pi2\right)+1$ の周期、最大値、最小値を求めよ。また、グラフは $y=2\sin3\theta$ のグラフをどのように平行移動したものか。`,
        steps: [
          [R`$y=2\sin3\left(\theta+\dfrac\pi6\right)+1$`, R`$\theta$ の係数 3 でくくります。$\dfrac\pi2\div3=\dfrac\pi6$ です。`],
          [R`$\theta$ 軸方向に $-\dfrac\pi6$、$y$ 軸方向に 1`, R`$\theta+\dfrac\pi6$ は $\theta-\left(-\dfrac\pi6\right)$ なので、左へ動きます。`],
          [R`周期 $\dfrac{2\pi}3$`, R`周期を決めるのは、$\theta$ の係数 3 だけです。平行移動では変わりません。`],
          [R`最大値 $2+1=3$、最小値 $-2+1=-1$`, R`$2\sin(\cdots)$ が $-2$ から 2 まで動き、それを 1 だけ上げます。`] ],
        a: R`周期 $\dfrac{2\pi}3$、最大値 3、最小値 $-1$。$\theta$ 軸方向に $-\dfrac\pi6$、$y$ 軸方向に 1 だけ平行移動したもの` },
      check: { type: "choice", q: R`$y=\cos\left(2\theta+\dfrac{2\pi}3\right)$ のグラフは、$y=\cos2\theta$ のグラフを $\theta$ 軸方向にいくら平行移動したものか。`, to: 3, opts: [
        { t: R`$-\dfrac\pi3$`, ok: true, why: R`$2\theta+\dfrac{2\pi}3=2\left(\theta+\dfrac\pi3\right)$ なので、左へ $\dfrac\pi3$ です。` },
        { t: R`$-\dfrac{2\pi}5$`, why: R`$\theta$ の係数 2 と分母の 3 を足しています。かっこの中を 2 でくくると、$\dfrac{2\pi}3$ は半分の $\dfrac\pi3$ になります。` },
        { t: R`$-\dfrac{2\pi}3$`, why: R`$\theta$ の係数 2 でくくらずに読んでいます。$\theta=-\dfrac{2\pi}3$ を入れると、かっこの中は 0 になりません。` },
        { t: R`$\dfrac\pi3$`, why: R`量は合っていますが、向きが逆です。かっこの中が 0 になるのは $\theta=-\dfrac\pi3$ なので、左へ動いています。` } ] } },

    { name: "方程式と不等式を円で解く",
      body: [
        R`$0\le\theta<2\pi$ で $\sin\theta=\dfrac12$ となる角を探します。$\sin$ は高さなので、単位円と直線 $y=\dfrac12$ の交点を見ます。交点は左右に 2 つあり、$\theta=\dfrac\pi6,\ \dfrac{5\pi}6$ です。`,
        R`$\cos\theta=\dfrac12$ なら横の位置なので、縦の直線 $x=\dfrac12$ との交点です。$\theta=\dfrac\pi3,\ \dfrac{5\pi}3$ となります。$\tan\theta=1$ なら傾きが 1 の直線との交点で、$\theta=\dfrac\pi4,\ \dfrac{5\pi}4$ です。角の範囲に決まりがないときは、$\dfrac\pi6+2n\pi$（$n$ は整数）のように書きます。`,
        R`不等式も同じ図で読めます。$\sin\theta>\dfrac12$ は、直線 $y=\dfrac12$ より上の弧なので $\dfrac\pi6<\theta<\dfrac{5\pi}6$ です。$\cos\theta\ge\dfrac12$ は右側の弧で、$0$ をまたぐので、$0\le\theta\le\dfrac\pi3,\ \dfrac{5\pi}3\le\theta<2\pi$ と 2 つに分けて書きます。`,
        { t: "単位円が 2 つ。左は横の直線 y＝1/2 と π/6、5π/6 の点で交わり、その上の弧が太い。右は縦の直線 x＝1/2 と π/3、5π/3 の点で交わり、その右の弧が太い", draw: zuEnhan },
        R`$\tan\theta>1$ では、$\dfrac\pi2$ と $\dfrac{3\pi}2$ に値がないことに気をつけます。$\dfrac\pi4<\theta<\dfrac\pi2,\ \dfrac{5\pi}4<\theta<\dfrac{3\pi}2$ です。`,
        R`式の中が $2\theta$ のときは、範囲も 2 倍にします。$0\le\theta<2\pi$ で $\sin2\theta=\dfrac{\sqrt3}2$ を解くなら、$t=2\theta$ とおくと $0\le t<4\pi$ で、2 周分です。$t=\dfrac\pi3,\ \dfrac{2\pi}3,\ \dfrac{7\pi}3,\ \dfrac{8\pi}3$ なので、$\theta=\dfrac\pi6,\ \dfrac\pi3,\ \dfrac{7\pi}6,\ \dfrac{4\pi}3$ の 4 つです。$t$ を 1 周で止めると、2 つ落とします。`,
        R`$\sin$ と $\cos$ が混ざった式は、$\sin^2\theta+\cos^2\theta=1$ で 1 種類にそろえます。$2\cos^2\theta+3\sin\theta-3=0$ なら、$2(1-\sin^2\theta)+3\sin\theta-3=0$ から $(2\sin\theta-1)(\sin\theta-1)=0$ となり、$\sin\theta$ の 2 次方程式として解けます。` ],
      ex: { q: R`$0\le\theta<2\pi$ のとき、不等式 $\sin\left(2\theta-\dfrac\pi6\right)\ge\dfrac12$ を解け。`,
        steps: [
          [R`$t=2\theta-\dfrac\pi6$ とおくと $-\dfrac\pi6\le t<4\pi-\dfrac\pi6$`, R`$0\le2\theta<4\pi$ の全体から $\dfrac\pi6$ を引きます。最初に $t$ の範囲を書くと、解を落とさずにすみます。`],
          [R`$\sin t\ge\dfrac12$ となるのは $\dfrac\pi6\le t\le\dfrac{5\pi}6,\ \dfrac{13\pi}6\le t\le\dfrac{17\pi}6$`, R`単位円で高さが $\dfrac12$ 以上の弧を、2 周分書きます。どちらも $t$ の範囲に入っています。`],
          [R`$\dfrac\pi3\le2\theta\le\pi,\quad\dfrac{7\pi}3\le2\theta\le3\pi$`, R`それぞれに $\dfrac\pi6$ を足します。`],
          [R`$\dfrac\pi6\le\theta\le\dfrac\pi2,\quad\dfrac{7\pi}6\le\theta\le\dfrac{3\pi}2$`, R`2 で割ります。周期が $\pi$ なので、2 つめは 1 つめに $\pi$ を足したものになります。`] ],
        a: R`$\dfrac\pi6\le\theta\le\dfrac\pi2,\quad\dfrac{7\pi}6\le\theta\le\dfrac{3\pi}2$` },
      check: { type: "choice", q: R`$0\le\theta<2\pi$ のとき、方程式 $2\sin^2\theta-\cos\theta-1=0$ の解をすべて挙げたものはどれか。`, to: 4, opts: [
        { t: R`$\theta=\dfrac\pi3,\ \pi,\ \dfrac{5\pi}3$`, ok: true, why: R`$2(1-\cos^2\theta)-\cos\theta-1=0$ から $(2\cos\theta-1)(\cos\theta+1)=0$ です。$\cos\theta=\dfrac12$ から 2 つ、$\cos\theta=-1$ から 1 つ出ます。` },
        { t: R`$\theta=\dfrac\pi3,\ \pi$`, why: R`$\cos\theta=\dfrac12$ の解を 1 つしか出していません。直線 $x=\dfrac12$ は、円と上下 2 か所で交わります。` },
        { t: R`$\theta=\dfrac\pi3,\ \dfrac{5\pi}3$`, why: R`$\cos\theta=-1$ の場合が抜けています。円の左の端なので、$\theta=\pi$ も解です。` },
        { t: R`$\theta=0,\ \dfrac{2\pi}3,\ \dfrac{4\pi}3$`, why: R`$\cos\theta$ の値の符号が逆です。$\theta=0$ を元の式に入れると $-2$ になり、0 になりません。` } ] } },

    { name: "角の足し算（加法定理）",
      body: [
        R`$\sin(30^\circ+60^\circ)$ は 1 ですが、$\sin30^\circ+\sin60^\circ$ は約 1.37 です。$\sin$ は、かっこの中の足し算で分けられません。正しい分け方を、単位円から作ります。`,
        R`単位円の上に、角 $\alpha$ の点 P$(\cos\alpha,\ \sin\alpha)$ と、角 $\beta$ の点 Q$(\cos\beta,\ \sin\beta)$ をとります。三平方の定理で式を作り、$\sin^2\alpha+\cos^2\alpha=1$ などを使うと、$\mathrm{PQ}^2=(\cos\alpha-\cos\beta)^2+(\sin\alpha-\sin\beta)^2=2-2(\cos\alpha\cos\beta+\sin\alpha\sin\beta)$ です。`,
        R`図の全体を $-\beta$ だけ回します。Q は $(1,\ 0)$、P は $(\cos(\alpha-\beta),\ \sin(\alpha-\beta))$ に移ります。回しても距離は変わらないので、同じように計算して $\mathrm{PQ}^2=2-2\cos(\alpha-\beta)$ です。`,
        { t: "左は、単位円の上に角 α の点 P と角 β の点 Q をとり、線分 PQ を結んだ図。右は、全体を −β だけ回した図で、Q は (1, 0)、P は角 α−β の所にあり、PQ の長さは変わらない", draw: zuKahou },
        R`2 つを比べると $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$ となります。$\beta$ を $-\beta$ に変えると、$\sin\beta$ の符号だけが変わるので、$\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$ です。`,
        R`$\sin$ は $\cos$ に直して作ります。$\sin(\alpha+\beta)=\cos\left\{\left(\dfrac\pi2-\alpha\right)-\beta\right\}$ に上の差の式を使います。$\cos\left(\dfrac\pi2-\alpha\right)=\sin\alpha$ などから、$\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$ です。$\beta$ を $-\beta$ に変えて、$\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$ です。これらを**加法定理**といいます。`,
        R`$\sin(\alpha+\beta)$ を $\cos(\alpha+\beta)$ で割り、分母と分子を $\cos\alpha\cos\beta$ で割ると、$\tan(\alpha+\beta)=\dfrac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}$ です。差のときは $\tan(\alpha-\beta)=\dfrac{\tan\alpha-\tan\beta}{1+\tan\alpha\tan\beta}$ です。$\tan$ は直線の傾きなので、2 直線のつくる角（なす角）もわかります。傾き 3 と $\dfrac12$ なら、$\left(3-\dfrac12\right)\div\left(1+\dfrac32\right)=1$ で、なす角は $\dfrac\pi4$ です。`,
        R`加法定理を 2 つ並べて足し引きすると、**積を和に直す式**ができます。$\sin(\alpha+\beta)$ と $\sin(\alpha-\beta)$ を足すと $\cos\alpha\sin\beta$ が消えて、$\sin\alpha\cos\beta=\dfrac12\{\sin(\alpha+\beta)+\sin(\alpha-\beta)\}$ です。$\cos$ の 2 つを足すと $\cos\alpha\cos\beta=\dfrac12\{\cos(\alpha+\beta)+\cos(\alpha-\beta)\}$、引くと $\sin\alpha\sin\beta=\dfrac12\{\cos(\alpha-\beta)-\cos(\alpha+\beta)\}$ です。`,
        R`逆向きに使えば、**和を積に直す式**です。$\alpha+\beta=A,\ \alpha-\beta=B$ とおくと $\alpha=\dfrac{A+B}2,\ \beta=\dfrac{A-B}2$ なので、$\sin A+\sin B=2\sin\dfrac{A+B}2\cos\dfrac{A-B}2$、$\cos A+\cos B=2\cos\dfrac{A+B}2\cos\dfrac{A-B}2$ です。引き算の式も同じです。$\sin4\theta+\sin2\theta=2\sin3\theta\cos\theta$ のように積になるので、「積が 0」の形にして方程式を解けます。` ],
      ex: { q: R`$\alpha$ は鋭角、$\beta$ は鈍角で、$\sin\alpha=\dfrac35,\ \cos\beta=-\dfrac5{13}$ である。$\sin(\alpha+\beta)$ の値を求めよ。`,
        steps: [
          [R`$\cos\alpha=\sqrt{1-\dfrac9{25}}=\dfrac45$`, R`加法定理には、4 つの値が要ります。$\alpha$ は鋭角なので、$\cos\alpha$ は正です。`],
          [R`$\sin\beta=\sqrt{1-\dfrac{25}{169}}=\dfrac{12}{13}$`, R`$\beta$ は鈍角で、動径は第 2 象限にあります。$\sin\beta$ は正です。`],
          [R`$\sin(\alpha+\beta)=\dfrac35\cdot\left(-\dfrac5{13}\right)+\dfrac45\cdot\dfrac{12}{13}$`, R`$\sin\alpha\cos\beta+\cos\alpha\sin\beta$ に入れます。$\cos\beta$ の負の符号を落とさないようにします。`],
          [R`$=\dfrac{-15+48}{65}=\dfrac{33}{65}$`, "1 以下の値になっているかも確かめます。"] ],
        a: R`$\dfrac{33}{65}$` },
      check: { type: "expr", q: R`$\cos\dfrac{7\pi}{12}$ の値を求めよ。`, ans: "(sqrt(2)-sqrt(6))/4", to: 5,
        traps: [["(sqrt(2)+sqrt(6))/4", R`$\cos(\alpha+\beta)$ の真ん中の符号を ＋ にしています。$\cos$ の足し算では − です。`], ["(1+sqrt(2))/2", R`$\cos\dfrac\pi3+\cos\dfrac\pi4$ と分けて足しています。1 を超えるので、$\cos$ の値にはなりません。`], ["(sqrt(6)-sqrt(2))/4", R`符号が逆です。$\dfrac{7\pi}{12}$ は $\dfrac\pi2$ より大きいので、$\cos$ は負になります。`]],
        after: R`$\dfrac{7\pi}{12}=\dfrac\pi3+\dfrac\pi4$ と分けます。$\cos\dfrac\pi3\cos\dfrac\pi4-\sin\dfrac\pi3\sin\dfrac\pi4=\dfrac{\sqrt2}4-\dfrac{\sqrt6}4$ です。$105^\circ$ は鈍角なので、負の値で合っています。` } },

    { name: "2 倍と 3 倍の角、半分の角",
      body: [
        R`加法定理で $\beta=\alpha$ とすると、$\sin2\alpha=\sin\alpha\cos\alpha+\cos\alpha\sin\alpha$ です。同じ項が 2 つなので、$\sin2\alpha=2\sin\alpha\cos\alpha$ となります。$2\sin\alpha$ とは違います。$\alpha=\dfrac\pi6$ なら、$\sin2\alpha=\dfrac{\sqrt3}2$、$2\sin\alpha=1$ です。`,
        R`$\cos$ では $\cos2\alpha=\cos^2\alpha-\sin^2\alpha$ です。$\sin^2\alpha+\cos^2\alpha=1$ で片方を消すと、$\cos2\alpha=2\cos^2\alpha-1=1-2\sin^2\alpha$ と、3 つの形で書けます。$\tan$ は $\tan2\alpha=\dfrac{2\tan\alpha}{1-\tan^2\alpha}$ です。これらを **2 倍角の公式**といいます。`,
        R`3 つの形は、残したいほうで選びます。式のほかの所に $\cos\alpha$ があれば $2\cos^2\alpha-1$、$\sin\alpha$ があれば $1-2\sin^2\alpha$ を使います。`,
        R`$3\alpha$ を $2\alpha+\alpha$ と分けると、**3 倍角の公式** $\sin3\alpha=3\sin\alpha-4\sin^3\alpha,\ \cos3\alpha=4\cos^3\alpha-3\cos\alpha$ も作れます。$\sin$ のほうの作り方は、下の例題で見ます。`,
        R`2 倍角の式を逆向きに解くと、$\cos^2\alpha=\dfrac{1+\cos2\alpha}2,\ \sin^2\alpha=\dfrac{1-\cos2\alpha}2$ です。左は 2 次、右は 1 次なので、次数を下げる式として使えます。$\sin\alpha\cos\alpha=\dfrac12\sin2\alpha$ も同じ使い方をします。`,
        R`$\alpha$ を $\dfrac\alpha2$ に変えると、$\cos^2\dfrac\alpha2=\dfrac{1+\cos\alpha}2,\ \sin^2\dfrac\alpha2=\dfrac{1-\cos\alpha}2$ です。これを**半角の公式**といいます。たとえば $\sin^2\dfrac\pi8=\dfrac12\left(1-\dfrac{\sqrt2}2\right)=\dfrac{2-\sqrt2}4$ で、$\dfrac\pi8$ は鋭角なので $\sin\dfrac\pi8=\dfrac{\sqrt{2-\sqrt2}}2$ です。2 乗から戻すときの符号は、$\dfrac\alpha2$ の動径がどの象限にあるかで決めます。` ],
      ex: { q: R`$\sin3\theta$ を $\sin\theta$ だけの式で表せ。また、$0\le\theta<2\pi$ のとき、方程式 $\sin3\theta=2\sin\theta$ を解け。`,
        steps: [
          [R`$\sin3\theta=\sin(2\theta+\theta)=\sin2\theta\cos\theta+\cos2\theta\sin\theta$`, R`$3\theta$ を $2\theta+\theta$ と分けて、加法定理を使います。`],
          [R`$=2\sin\theta\cos^2\theta+(1-2\sin^2\theta)\sin\theta$`, R`2 倍角の公式を入れます。$\sin\theta$ だけの式にしたいので、$\cos2\theta$ は $1-2\sin^2\theta$ の形を選びます。`],
          [R`$=2\sin\theta(1-\sin^2\theta)+\sin\theta-2\sin^3\theta=3\sin\theta-4\sin^3\theta$`, R`$\cos^2\theta=1-\sin^2\theta$ を使ってまとめます。$\theta=\dfrac\pi2$ を入れると $3-4=-1$ で、$\sin\dfrac{3\pi}2$ と合います。`],
          [R`$3\sin\theta-4\sin^3\theta=2\sin\theta$ より $\sin\theta(1-2\sin\theta)(1+2\sin\theta)=0$`, R`片方に集めて、$\sin\theta$ でくくります。$\sin\theta$ で割ると、$\sin\theta=0$ の解を落とします。`],
          [R`$\theta=0,\ \dfrac\pi6,\ \dfrac{5\pi}6,\ \pi,\ \dfrac{7\pi}6,\ \dfrac{11\pi}6$`, R`$\sin\theta=0,\ \dfrac12,\ -\dfrac12$ から、2 つずつ出ます。`] ],
        a: R`$\sin3\theta=3\sin\theta-4\sin^3\theta$、$\theta=0,\ \dfrac\pi6,\ \dfrac{5\pi}6,\ \pi,\ \dfrac{7\pi}6,\ \dfrac{11\pi}6$` },
      check: { type: "expr", q: R`$\pi<\alpha<\dfrac{3\pi}2,\ \cos\alpha=-\dfrac7{25}$ のとき、$\cos\dfrac\alpha2$ の値を求めよ。`, ans: "-3/5", to: 6,
        traps: [["3/5", R`大きさは合っています。$\dfrac\pi2<\dfrac\alpha2<\dfrac{3\pi}4$ なので動径は第 2 象限にあり、$\cos$ は負です。`], ["-4/5", R`$\dfrac{1-\cos\alpha}2$ を使っています。これは $\sin^2\dfrac\alpha2$ です。`], ["-7/50", R`$\cos\alpha$ を 2 で割っています。角が半分になっても、$\cos$ の値は半分になりません。`]],
        after: R`$\cos^2\dfrac\alpha2=\dfrac12\left(1-\dfrac7{25}\right)=\dfrac9{25}$ です。$\dfrac\alpha2$ の動径は第 2 象限にあるので、$\cos\dfrac\alpha2=-\dfrac35$ です。` } },

    { name: "サインとコサインを 1 つにまとめる", fig: "sankakuGousei", figAt: 4,
      body: [
        R`$\sin\theta+\cos\theta$ の値を順に見ると、$\theta=0$ で 1、$\dfrac\pi4$ で $\sqrt2$、$\dfrac\pi2$ で 1、$\dfrac{3\pi}4$ で 0 です。これは $\sin$ の波を $\sqrt2$ 倍して、左へ $\dfrac\pi4$ ずらした値と同じです。2 つの波の和が、1 つの波になっています。`,
        R`加法定理で $r\sin(\theta+\alpha)=r\cos\alpha\sin\theta+r\sin\alpha\cos\theta$ と広げます。これが $a\sin\theta+b\cos\theta$ と同じになるには、$a=r\cos\alpha,\ b=r\sin\alpha$ であればよいことになります。`,
        R`この 2 つの式は、点 $(a,\ b)$ が、原点からの距離 $r$、$x$ 軸の正の部分から測った角 $\alpha$ の所にあることを表しています。だから $r=\sqrt{a^2+b^2}$ で、$a\sin\theta+b\cos\theta=\sqrt{a^2+b^2}\sin(\theta+\alpha)$ です。この変形を**三角関数の合成**といいます。`,
        R`点の横の座標が $\sin$ の係数、縦の座標が $\cos$ の係数です。$\sqrt3\sin\theta-\cos\theta$ なら点 $(\sqrt3,\ -1)$ をとります。距離は 2、角は $-\dfrac\pi6$ なので、$2\sin\left(\theta-\dfrac\pi6\right)$ です。`,
        R`角は、必ず点の位置を見て決めます。$-\sin\theta+\cos\theta$ なら点 $(-1,\ 1)$ は第 2 象限にあり、$\alpha=\dfrac{3\pi}4$ です。縦÷横の $-1$ だけを見て $-\dfrac\pi4$ とすると、反対側の点になり、式全体の符号が逆になります。`,
        R`検算には $\theta=0$ が使えます。$-\sin0+\cos0=1$、$\sqrt2\sin\dfrac{3\pi}4=1$ で合っています。`,
        R`$3\sin\theta+4\cos\theta$ のように、$\alpha$ が知っている角にならないこともあります。このときは $5\sin(\theta+\alpha)$ と書き、$\cos\alpha=\dfrac35,\ \sin\alpha=\dfrac45$ と添えます。角の値がわからなくても、$\theta$ が自由に動けるなら、最大値は 5、最小値は $-5$ とわかります。` ],
      ex: { q: R`$0\le\theta<2\pi$ のとき、方程式 $\sin\theta-\sqrt3\cos\theta=1$ を解け。`,
        steps: [
          [R`点 $(1,\ -\sqrt3)$ の距離は 2、角は $-\dfrac\pi3$`, R`横が $\sin$ の係数、縦が $\cos$ の係数です。点は第 4 象限にあります。`],
          [R`$2\sin\left(\theta-\dfrac\pi3\right)=1$`, R`$\sin\left(\theta-\dfrac\pi3\right)=\dfrac12$ を解けばよいことになります。`],
          [R`$t=\theta-\dfrac\pi3$ とおくと $-\dfrac\pi3\le t<\dfrac{5\pi}3$`, R`範囲からも $\dfrac\pi3$ を引きます。`],
          [R`$t=\dfrac\pi6,\ \dfrac{5\pi}6$`, R`この範囲で $\sin t=\dfrac12$ となる角です。`],
          [R`$\theta=\dfrac\pi2,\ \dfrac{7\pi}6$`, R`$\dfrac\pi3$ を足して戻します。$\theta=\dfrac\pi2$ を元の式に入れると $1-0=1$ で合っています。`] ],
        a: R`$\theta=\dfrac\pi2,\ \dfrac{7\pi}6$` },
      check: { type: "choice", q: R`$-\sin\theta+\sqrt3\cos\theta$ を $r\sin(\theta+\alpha)$ の形にしたものはどれか。`, to: 7, opts: [
        { t: R`$2\sin\left(\theta+\dfrac{2\pi}3\right)$`, ok: true, why: R`点 $(-1,\ \sqrt3)$ は第 2 象限にあり、距離は 2、角は $\dfrac{2\pi}3$ です。$\theta=0$ を入れると、どちらも $\sqrt3$ になります。` },
        { t: R`$2\sin\left(\theta-\dfrac\pi3\right)$`, why: R`縦÷横の $-\sqrt3$ だけから角を決めています。$\theta=0$ を入れると $-\sqrt3$ になり、符号が逆です。` },
        { t: R`$2\sin\left(\theta-\dfrac\pi6\right)$`, why: R`点を $(\sqrt3,\ -1)$ と、横と縦を逆にとっています。横は $\sin$ の係数です。` },
        { t: R`$2\sin\left(\theta+\dfrac\pi3\right)$`, why: R`$\sin\theta$ の係数の負の符号を落としています。これは $\sin\theta+\sqrt3\cos\theta$ です。` },
        { t: R`$4\sin\left(\theta+\dfrac{2\pi}3\right)$`, why: R`$1^2+(\sqrt3)^2=4$ のままです。$r$ は平方根をとった 2 です。` } ] } },

    { name: "最大と最小を、動く範囲つきで求める",
      body: [
        R`$\sin\theta+\cos\theta$ の最大値を、$1+1=2$ とするのは誤りです。$\sin\theta=1$ のとき $\cos\theta=0$ で、同時に 1 にはなれません。$\theta$ が 2 か所に出る式は、まず 1 か所にまとめます。まとめ方は、おもに 4 つあります。`,
        R`**1 つの文字の 2 次関数にする。** $y=\cos^2\theta+\sin\theta$ なら、$x=\sin\theta$ とおいて $y=-x^2+x+1=-\left(x-\dfrac12\right)^2+\dfrac54$ です。$\theta$ が自由に動くとき $-1\le x\le1$ なので、最大値は $\dfrac54$、最小値は $x=-1$ のときの $-1$ です。`,
        R`**合成する。** $0\le\theta\le\pi$ で $y=\sqrt3\sin\theta+\cos\theta=2\sin\left(\theta+\dfrac\pi6\right)$ なら、かっこの中は $\dfrac\pi6$ から $\dfrac{7\pi}6$ までです。最大値は 2、最小値は $\theta=\pi$ のときの $-1$ です。範囲を見ないと、最小値を $-2$ と間違えます。`,
        R`**次数を下げてから合成する。** $\sin^2\theta,\ \sin\theta\cos\theta,\ \cos^2\theta$ が混ざった式は、$\cos2\theta$ と $\sin2\theta$ に直します。$2\sin^2\theta+2\sin\theta\cos\theta=1-\cos2\theta+\sin2\theta=\sqrt2\sin\left(2\theta-\dfrac\pi4\right)+1$ です。`,
        R`**$t=\sin\theta+\cos\theta$ とおく。** 両辺を 2 乗すると $t^2=1+2\sin\theta\cos\theta$ なので、$\sin\theta\cos\theta=\dfrac{t^2-1}2$ です。$\sin\theta+\cos\theta$ と $\sin\theta\cos\theta$ だけでできた式は、$t$ の式になります。`,
        R`文字を置いたら、その場で動く範囲を書きます。$t=\sqrt2\sin\left(\theta+\dfrac\pi4\right)$ と合成すると、$\theta$ が自由なら $-\sqrt2\le t\le\sqrt2$ です。$\theta$ に範囲があれば、$t$ の範囲も変わります。` ],
      ex: { q: R`$0\le\theta\le\pi$ のとき、$y=\sin2\theta+\sin\theta+\cos\theta$ の最大値と最小値を求めよ。`,
        steps: [
          [R`$t=\sin\theta+\cos\theta$ とおくと $\sin2\theta=2\sin\theta\cos\theta=t^2-1$`, R`$t^2=1+2\sin\theta\cos\theta$ から出ます。`],
          [R`$t=\sqrt2\sin\left(\theta+\dfrac\pi4\right),\quad\dfrac\pi4\le\theta+\dfrac\pi4\le\dfrac{5\pi}4$`, R`$t$ の範囲を知るために合成します。角の範囲も $\dfrac\pi4$ だけずらします。`],
          [R`$-1\le t\le\sqrt2$`, R`$\sin$ の値は $-\dfrac{\sqrt2}2$ から 1 までなので、$\sqrt2$ 倍します。$-\sqrt2$ にはなりません。`],
          [R`$y=t^2+t-1=\left(t+\dfrac12\right)^2-\dfrac54$`, R`$t$ の 2 次関数になりました。頂点の $t=-\dfrac12$ は範囲の中にあります。`],
          [R`$t=\sqrt2$ のとき $1+\sqrt2$、$t=-\dfrac12$ のとき $-\dfrac54$`, R`左の端 $t=-1$ では $y=-1$ なので、最大は右の端です。$t=\sqrt2$ となるのは $\theta=\dfrac\pi4$ のときです。`] ],
        a: R`最大値 $1+\sqrt2$、最小値 $-\dfrac54$` },
      check: { type: "choice", q: R`$0\le\theta\le\dfrac\pi2$ のとき、$y=\sqrt3\sin2\theta+2\cos^2\theta$ の最大値と最小値の組はどれか。`, to: 8, opts: [
        { t: "最大値 3、最小値 0", ok: true, why: R`$2\cos^2\theta=1+\cos2\theta$ なので $y=2\sin\left(2\theta+\dfrac\pi6\right)+1$ です。かっこの中は $\dfrac\pi6$ から $\dfrac{7\pi}6$ までで、$\sin$ は $-\dfrac12$ から 1 まで動きます。` },
        { t: R`最大値 3、最小値 $-1$`, why: R`$\sin$ が $-1$ まで動くとしています。$2\theta+\dfrac\pi6$ は $\dfrac{7\pi}6$ までなので、$\sin$ の最小値は $-\dfrac12$ です。` },
        { t: R`最大値 $2+\sqrt3$、最小値 0`, why: R`$\sqrt3\sin2\theta$ と $2\cos^2\theta$ を別々に最大にして足しています。2 つが同時に最大になる $\theta$ はありません。` },
        { t: "最大値 3、最小値 2", why: R`左の端 $\theta=0$ の値を最小としています。右の端 $\theta=\dfrac\pi2$ では $y=0$ で、もっと小さくなります。` } ] } }
  ],

  points: [
    [R`$180^\circ=\pi$。扇形の弧は $l=r\theta$、面積は $S=\dfrac12r^2\theta=\dfrac12lr$。`, R`弧や面積の式は、$\theta$ がラジアンのときだけ使えます。度で書かれた角は、先に $\dfrac\pi{180}$ 倍します。`],
    [R`単位円の点 P の横が $\cos\theta$、縦が $\sin\theta$、OP の傾きが $\tan\theta$。$\sin^2\theta+\cos^2\theta=1$。`, R`値の符号、$-\theta$ や $\pi-\theta$ の式、方程式や不等式の解は、どれも円の図から出せます。$\tan$ は、P が真上か真下の角では使えません。`],
    [R`$y=a\sin k(\theta-p)+q$ は、周期 $\dfrac{2\pi}k$、右へ $p$、上へ $q$。`, R`$k>0$ のときの式です。かっこの中を $\theta$ の係数でくくってから、$p$ を読みます。$\tan$ の周期は $\dfrac\pi k$ です。`],
    [R`かっこの中を $t$ とおいたら、$t$ の範囲をすぐ書く。`, R`方程式、不等式、最大・最小のどれでも使います。$2\theta$ なら範囲も 2 倍、$\theta+\alpha$ なら範囲も $\alpha$ だけずれます。`],
    [R`$\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$、$\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$。`, R`符号は、上どうし、下どうしで読みます。2 倍角、3 倍角、半角、合成は、ここから作れます。$2\sin\alpha\cos\beta=\sin(\alpha+\beta)+\sin(\alpha-\beta)$ のような式も、2 つ足せば出ます。$\tan$ は $\sin$÷$\cos$ で作ります。`],
    [R`$\cos2\alpha=2\cos^2\alpha-1=1-2\sin^2\alpha$、$\sin2\alpha=2\sin\alpha\cos\alpha$。`, R`左から右へ使うと、角がそろいます。右から左へ使うと、2 次の式が 1 次になります。`],
    [R`$a\sin\theta+b\cos\theta=\sqrt{a^2+b^2}\sin(\theta+\alpha)$。$\alpha$ は点 $(a,\ b)$ の角。`, R`角が同じ $\sin$ と $\cos$ の、1 次の和で使います。$\sin\theta+\cos2\theta$ のように角が違うと使えません。`],
    [R`$t=\sin\theta+\cos\theta$ とおくと $\sin\theta\cos\theta=\dfrac{t^2-1}2$。`, R`和と積だけでできた式で使います。$\theta$ が自由なら $-\sqrt2\le t\le\sqrt2$ で、$\theta$ に範囲があれば合成して調べ直します。`]
  ],

  basic: [
    { type: "expr", q: R`中心角が $\dfrac{3\pi}4$、面積が $6\pi$ の扇形の半径を求めよ。`, ans: "4", to: 1,
      traps: [["16", R`$r^2=16$ の値です。半径は、その正の平方根です。`], ["2*sqrt(2)", R`面積を $r^2\theta$ としています。$\dfrac12$ を落としています。`], ["8", R`弧の長さの式 $l=r\theta$ に、面積の値を入れています。`]],
      after: R`$\dfrac12r^2\cdot\dfrac{3\pi}4=6\pi$ から $r^2=16$、$r=4$ です。` },
    { type: "choice", q: R`$\sin1,\ \sin2,\ \sin3$ の大小を正しく表したものはどれか。角の単位はラジアンである。`, to: 2, opts: [
      { t: R`$\sin3<\sin1<\sin2$`, ok: true, why: R`$\pi$ は約 3.14 で、$\dfrac\pi2$ は約 1.57 です。0 から $\pi$ までの角では、$\dfrac\pi2$ に近いほど P が高くなります。$\dfrac\pi2$ との差は、2 が約 0.43、1 が約 0.57、3 が約 1.43 です。` },
      { t: R`$\sin1<\sin2<\sin3$`, why: R`角が大きいほど $\sin$ も大きいとしています。それは $\dfrac\pi2$ までの話で、2 と 3 は $\dfrac\pi2$ を過ぎています。` },
      { t: R`$\sin3<\sin2<\sin1$`, why: R`2 は $\dfrac\pi2$ を過ぎているので、1 より低いと考えています。$\sin2=\sin(\pi-2)$ で、$\pi-2$ は約 1.14 なので、$\sin1$ より大きくなります。` },
      { t: R`$\sin2<\sin3<\sin1$`, why: R`3 が $\pi$ に近いことを見落としています。3 の点は単位円の左の端に近く、3 つの中でいちばん低い所にあります。` } ] },
    { type: "expr", q: R`$\sin\theta+\cos\theta=\dfrac13$ のとき、$\sin\theta\cos\theta$ の値を求めよ。`, ans: "-4/9", to: 2,
      traps: [["-8/9", R`$2\sin\theta\cos\theta$ の値です。最後に 2 で割ります。`], ["4/9", R`移項の符号が逆です。$2\sin\theta\cos\theta=\dfrac19-1$ です。`], ["1/9", R`2 乗した値のままです。左辺を 2 乗すると、$\sin^2\theta+\cos^2\theta=1$ も出てきます。`]],
      after: R`両辺を 2 乗すると $1+2\sin\theta\cos\theta=\dfrac19$ です。$2\sin\theta\cos\theta=-\dfrac89$ なので、$\sin\theta\cos\theta=-\dfrac49$ です。負なので、動径は第 2 象限か第 4 象限にあります。` },
    { type: "choice", q: R`$\sin\left(\dfrac\pi2+\theta\right)+\cos(\pi-\theta)+\sin(\pi+\theta)$ を簡単にしたものはどれか。`, to: 2, opts: [
      { t: R`$-\sin\theta$`, ok: true, why: R`順に $\cos\theta,\ -\cos\theta,\ -\sin\theta$ です。$\cos\theta$ は消えます。` },
      { t: R`$\sin\theta$`, why: R`$\sin(\pi+\theta)$ の符号が逆です。$\pi$ を足した点は、原点の反対側に来ます。` },
      { t: R`$2\cos\theta-\sin\theta$`, why: R`$\cos(\pi-\theta)$ を $\cos\theta$ としています。$y$ 軸で折り返すので、横の位置の符号が変わります。` },
      { t: R`$-2\cos\theta-\sin\theta$`, why: R`$\sin\left(\dfrac\pi2+\theta\right)$ を $-\cos\theta$ としています。$\theta=0$ を入れると $\sin\dfrac\pi2=1$ なので、$\cos\theta$ です。` } ] },
    { type: "digits", q: R`関数 $y=4\sin\left(3x-\dfrac{3\pi}4\right)-1$ の周期は $\dfrac{[ア]}{[イ]}\pi$、最大値は $[ウ]$、最小値は $[エオ]$ である。グラフは、$y=4\sin3x$ のグラフを $x$ 軸方向に $\dfrac\pi{[カ]}$、$y$ 軸方向に $-1$ だけ平行移動したものである。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "2", "イ": "3", "ウ": "3", "エオ": "-5", "カ": "4" }, to: 3,
      traps: [["ウ", "4", R`$4\sin(\cdots)$ の最大値です。最後の $-1$ も加えます。`], ["エオ", "-4", R`$4\sin(\cdots)$ の最小値です。最後の $-1$ も加えます。`], ["カ", "3", R`$x$ の係数の 3 は、分母にそのまま残りません。$\dfrac{3\pi}4$ を 3 で割った値が、動いた量です。`]],
      after: R`周期は $2\pi\div3=\dfrac23\pi$ です。$4\sin(\cdots)$ は $-4$ から 4 まで動くので、1 を引いて $-5$ から 3 までです。$3x-\dfrac{3\pi}4=3\left(x-\dfrac\pi4\right)$ とくくると、右へ $\dfrac\pi4$ とわかります。` },
    { type: "choice", q: R`周期が $4\pi$、最大値が 5、最小値が 1 で、$x=0$ のときに最大となる関数はどれか。`, to: 3, opts: [
      { t: R`$y=2\cos\dfrac x2+3$`, ok: true, why: R`真ん中の高さは $\dfrac{5+1}2=3$、そこから上下に 2 ずつ動きます。周期は $2\pi\div\dfrac12=4\pi$ です。$\cos$ は $x=0$ で最大です。` },
      { t: R`$y=2\cos2x+3$`, why: R`周期が $\pi$ になります。周期を 2 倍にのばすには、$x$ の係数を $\dfrac12$ にします。` },
      { t: R`$y=4\cos\dfrac x2+1$`, why: R`最大と最小の差 4 を、そのまま係数にしています。この関数は $-3$ から 5 まで動きます。` },
      { t: R`$y=2\sin\dfrac x2+3$`, why: R`$x=0$ のときの値が 3 で、真ん中の高さになります。$\sin$ の波は、真ん中から始まります。` } ] },
    { type: "digits", q: R`$0\le\theta<2\pi$ のとき、方程式 $\sin\left(2\theta+\dfrac\pi3\right)=\dfrac{\sqrt3}2$ の解は全部で $[ア]$ 個あり、そのうち最も大きいものは $\dfrac{[イ]}{[ウ]}\pi$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "4", "イ": "7", "ウ": "6" }, to: 4,
      traps: [["ア", "2", R`かっこの中を 1 周分しか見ていません。$2\theta$ は $4\pi$ の手前まで動くので、2 周分あります。`], ["ア", "5", R`範囲の端の $\theta=2\pi$ も数えています。$\theta<2\pi$ なので入りません。`], ["イ", "1", R`かっこの中の 2 周目にある解を落としています。1 周目の解に $\pi$ を足した角も調べます。`], ["ウ", "3", R`かっこの中の値のままです。$\dfrac\pi3$ を引き、2 で割って $\theta$ に戻します。`]],
      after: R`$t=2\theta+\dfrac\pi3$ とおくと $\dfrac\pi3\le t<\dfrac{13\pi}3$ です。$\sin t=\dfrac{\sqrt3}2$ となるのは $t=\dfrac\pi3,\ \dfrac{2\pi}3,\ \dfrac{7\pi}3,\ \dfrac{8\pi}3$ で、$\dfrac{13\pi}3$ は範囲に入りません。$\theta=0,\ \dfrac\pi6,\ \pi,\ \dfrac{7\pi}6$ です。` },
    { type: "choice", q: R`$0\le\theta<2\pi$ のとき、不等式 $2\sin^2\theta+3\cos\theta-3\ge0$ の解はどれか。`, to: 4, opts: [
      { t: R`$0\le\theta\le\dfrac\pi3,\ \dfrac{5\pi}3\le\theta<2\pi$`, ok: true, why: R`$\cos\theta$ にそろえると $(2\cos\theta-1)(\cos\theta-1)\le0$、つまり $\dfrac12\le\cos\theta\le1$ です。単位円の右側の弧です。` },
      { t: R`$0\le\theta\le\dfrac\pi3$`, why: R`上半分しか見ていません。横の位置の条件なので、$x$ 軸の下にも同じ形の弧があります。` },
      { t: R`$\dfrac\pi3\le\theta\le\dfrac{5\pi}3$`, why: R`$\cos\theta$ の不等式の向きを逆に読んでいます。$\theta=\pi$ を元の式に入れると $-6$ で、成り立ちません。` },
      { t: R`$0<\theta\le\dfrac\pi3,\ \dfrac{5\pi}3\le\theta<2\pi$`, why: R`$\theta=0$ のとき、元の式の左辺は $0+3-3=0$ です。等号も入るので、0 は解です。` } ] },
    { type: "expr", q: R`$\alpha,\ \beta$ は鋭角で、$\tan\alpha=2,\ \tan\beta=3$ である。$\alpha+\beta$ の値を、ラジアンで求めよ。`, ans: "3*pi/4", to: 5,
      traps: [["-pi/4", R`$\tan$ の値だけで決めています。鋭角 2 つの和なので、$0<\alpha+\beta<\pi$ の中で選びます。`], ["pi/4", R`$\tan(\alpha+\beta)$ の分母は $1-2\times3=-5$ です。符号を落としています。`]],
      after: R`$\tan(\alpha+\beta)=\dfrac{2+3}{1-6}=-1$ です。$0<\alpha+\beta<\pi$ なので $\alpha+\beta=\dfrac{3\pi}4$ です。` },
    { type: "digits", q: R`和を積に直すと、$\sin3\theta+\sin\theta=[ア]\sin[イ]\theta\cos\theta$ である。これを使うと、$0\le\theta<2\pi$ のとき、方程式 $\sin3\theta+\sin\theta=\cos\theta$ の解は全部で $[ウ]$ 個あり、そのうち最も小さいものは $\dfrac\pi{[エオ]}$ である。`, ans: { "ア": "2", "イ": "2", "ウ": "6", "エオ": "12" }, to: 5,
      traps: [["ア", "1", R`$\sin(\alpha+\beta)+\sin(\alpha-\beta)=2\sin\alpha\cos\beta$ です。同じ項が 2 つ残ります。`], ["イ", "4", R`$3\theta$ と $\theta$ の和 $4\theta$ のままです。$\alpha$ は、その半分です。`], ["ウ", "4", R`両辺を $\cos\theta$ で割り、$\cos\theta=0$ の解を落としています。片方に集めて、$\cos\theta$ でくくります。`]],
      after: R`$\alpha=2\theta,\ \beta=\theta$ とすると $\sin3\theta+\sin\theta=2\sin2\theta\cos\theta$ です。方程式は $\cos\theta(2\sin2\theta-1)=0$ となります。$\cos\theta=0$ から $\dfrac\pi2,\ \dfrac{3\pi}2$、$\sin2\theta=\dfrac12$ から $\dfrac\pi{12},\ \dfrac{5\pi}{12},\ \dfrac{13\pi}{12},\ \dfrac{17\pi}{12}$ で、合わせて 6 個です。` },
    { type: "expr", q: R`$\dfrac\pi2<\alpha<\pi,\ \sin\alpha=\dfrac13$ のとき、$\sin2\alpha$ の値を求めよ。`, ans: "-4*sqrt(2)/9", to: 6,
      traps: [["4*sqrt(2)/9", R`$\cos\alpha$ を正としています。動径は第 2 象限にあるので、$\cos\alpha$ は負です。`], ["2/3", R`$2\sin\alpha$ を計算しています。$\sin2\alpha=2\sin\alpha\cos\alpha$ です。`], ["-2*sqrt(2)/9", R`$\sin\alpha\cos\alpha$ の値です。2 をかけ忘れています。`]],
      after: R`$\cos\alpha=-\sqrt{1-\dfrac19}=-\dfrac{2\sqrt2}3$ です。$\sin2\alpha=2\cdot\dfrac13\cdot\left(-\dfrac{2\sqrt2}3\right)=-\dfrac{4\sqrt2}9$ となります。` },
    { type: "choice", q: R`$0\le\theta<2\pi$ のとき、方程式 $\sin2\theta=\cos\theta$ の解をすべて挙げたものはどれか。`, to: 6, opts: [
      { t: R`$\theta=\dfrac\pi6,\ \dfrac\pi2,\ \dfrac{5\pi}6,\ \dfrac{3\pi}2$`, ok: true, why: R`$2\sin\theta\cos\theta-\cos\theta=\cos\theta(2\sin\theta-1)=0$ です。$\cos\theta=0$ と $\sin\theta=\dfrac12$ の、両方の解を合わせます。` },
      { t: R`$\theta=\dfrac\pi6,\ \dfrac{5\pi}6$`, why: R`両辺を $\cos\theta$ で割っています。$\cos\theta=0$ のときは割れません。そのときも両辺が 0 で等しいので、$\dfrac\pi2,\ \dfrac{3\pi}2$ も解です。` },
      { t: R`$\theta=\dfrac\pi2,\ \dfrac{3\pi}2$`, why: R`$2\sin\theta-1=0$ のほうの解を落としています。$\theta=\dfrac\pi6$ では、両辺とも $\dfrac{\sqrt3}2$ です。` },
      { t: R`$\theta=\dfrac\pi6,\ \dfrac\pi2$`, why: R`$\sin\theta=\dfrac12$ と $\cos\theta=0$ から、1 つずつしか解を出していません。範囲は 1 周分あるので、円の図で残りの点も探します。` } ] },
    { type: "choice", q: R`$0\le\theta\le\pi$ のとき、$y=\cos2\theta+2\sin\theta$ の最大値と最小値の組はどれか。`, to: 8, opts: [
      { t: R`最大値 $\dfrac32$、最小値 1`, ok: true, why: R`$x=\sin\theta$ とおくと $y=-2x^2+2x+1$ で、$0\le x\le1$ です。$x=\dfrac12$ で $\dfrac32$、両端の $x=0,\ 1$ で 1 です。` },
      { t: R`最大値 $\dfrac32$、最小値 $-3$`, why: R`$x=\sin\theta$ の範囲を $-1\le x\le1$ としています。$0\le\theta\le\pi$ では、$\sin\theta$ は 0 以上です。` },
      { t: "最大値 3、最小値 1", why: R`$\cos2\theta$ の最大 1 と $2\sin\theta$ の最大 2 を足しています。同時に最大にはなりません。` },
      { t: R`最大値 $\dfrac32$ で、最小値はない`, why: "両端の値を調べていません。範囲に端が入っているので、端での値 1 が最小値です。" } ] },
    { type: "order", q: R`$0\le\theta<2\pi$ のとき、不等式 $\sin\theta+\sqrt3\cos\theta>1$ を解く手順になるように並べよ。左辺の合成から始める。`, to: 7,
      items: [
        R`$2\sin\left(\theta+\dfrac\pi3\right)>1$ と変形する。`,
        R`$t=\theta+\dfrac\pi3$ とおき、$\dfrac\pi3\le t<\dfrac{7\pi}3$ を確かめる。`,
        R`この範囲で $\sin t>\dfrac12$ を解き、$\dfrac\pi3\le t<\dfrac{5\pi}6,\ \dfrac{13\pi}6<t<\dfrac{7\pi}3$ を得る。`,
        R`$\dfrac\pi3$ を引いて $0\le\theta<\dfrac\pi2,\ \dfrac{11\pi}6<\theta<2\pi$ を得る。` ],
      why: R`合成、範囲、$t$ の不等式、$\theta$ に戻す、の順です。$t$ が $\dfrac\pi3$ から始まるので、1 つめの弧も $\dfrac\pi6$ より先の $\dfrac\pi3$ から始まります。` }
  ],

  kyote: [
    { id: "ruijou", title: "累乗の和をサインとコサインの 1 次の式で表す", min: 12,
      lead: [
        R`関数 $f(\theta)=\sin^4\theta+\cos^4\theta$ と $g(\theta)=\sin^6\theta+\cos^6\theta$ を考える。`,
        R`どちらの式も、次数を下げて、1 つの三角関数だけの式に直すと、グラフの形がわかる。はじめに、2 次の式で方法を確かめる。` ],
      qs: [
        { type: "digits", q: R`(1)　2 倍角の公式から $\cos^2\theta=\dfrac12\,\Bigl(1+{}$[ア]$\Bigr)$ である。したがって、$0\le\theta\le2\pi$ における $y=\cos^2\theta$ のグラフは [イ] である。`, ans: { "ア": 1, "イ": 3 }, to: 6,
          sets: [
            { for: ["ア"], opts: [R`$\cos\theta$`, R`$\cos2\theta$`, R`$\cos4\theta$`, R`$\sin2\theta$`, R`$-\cos2\theta$`, R`$2\cos\theta$`] },
            { for: ["イ"], opts: [
              { t: "−1 と 1 の間を動き、θ＝0 で 1、π で 1、2π で 1 になる波のグラフ", draw: nami(v => Math.cos(2 * v)) },
              { t: "0 以上の値をとり、θ＝0 で 0、π/2 で 1、π で 0 になる、なめらかな波のグラフ", draw: nami(v => Math.sin(v) ** 2) },
              { t: "0 以上の値をとり、θ＝0 で 1、π で 0、2π で 1 になる、なめらかな波のグラフ", draw: nami(v => (1 + Math.cos(v)) / 2) },
              { t: "0 以上の値をとり、θ＝0 で 1、π/2 で 0、π で 1 になる、なめらかな波のグラフ", draw: nami(v => Math.cos(v) ** 2) },
              { t: "0 以上の値をとり、θ＝0 で 1、π/2 で 0、π で 1 になり、0 の所で折れてとがるグラフ", draw: nami(v => Math.abs(Math.cos(v))) },
              { t: "−1 と 1 の間を動き、θ＝0 で 1、π で −1、2π で 1 になる波のグラフ", draw: nami(Math.cos) } ] } ],
          traps: [["ア", 0, R`角が 2 倍になっていません。$\theta=\dfrac\pi2$ を入れると、左辺は 0、右辺は $\dfrac12$ です。`], ["ア", 4, R`$\sin^2\theta$ の式です。$\theta=0$ を入れると右辺は 0 になり、$\cos^20=1$ と合いません。`], ["ア", 2, R`角は 4 倍でなく 2 倍です。$\theta=\dfrac\pi2$ を入れると、右辺は 1 になります。`],
            ["イ", 4, R`$|\cos\theta|$ のグラフです。$\dfrac{1+\cos2\theta}2$ は、$\cos2\theta$ の波を縮めて上へ動かしたものなので、0 の所もなめらかです。`], ["イ", 1, R`$\sin^2\theta$ のグラフです。$\theta=0$ のとき $\cos^2\theta=1$ です。`], ["イ", 2, R`$\dfrac{1+\cos\theta}2$ のグラフで、周期が $2\pi$ です。$\cos2\theta$ の周期は $\pi$ です。`], ["イ", 0, R`$\cos2\theta$ のグラフです。$\cos^2\theta$ は負になりません。$\dfrac12$ 倍して、$\dfrac12$ だけ上げます。`], ["イ", 5, R`$\cos\theta$ のグラフです。2 乗した値は負になりません。`]],
          after: R`$\cos2\theta=2\cos^2\theta-1$ を $\cos^2\theta$ について解きます。グラフは、$y=\cos2\theta$ の高さを $\dfrac12$ 倍し、上へ $\dfrac12$ 動かした波です。値は 0 から 1 まで、周期は $\pi$ です。` },
        { type: "digits", q: R`(2)　$(\sin^2\theta+\cos^2\theta)^2=1$ の左辺を展開すると、$f(\theta)=1-[ア]\sin^2\theta\cos^2\theta$ とわかる。これは $f(\theta)=1-\dfrac12\times{}$[イ] と書けるので、$f(\theta)=\dfrac{[ウ]}4+\dfrac14\times{}$[エ] となる。`, ans: { "ア": "2", "イ": 2, "ウ": "3", "エ": 5 }, to: 6,
          sets: [{ for: ["イ", "エ"], rep: true, opts: [R`$\sin2\theta$`, R`$\cos2\theta$`, R`$\sin^22\theta$`, R`$\cos^22\theta$`, R`$\sin4\theta$`, R`$\cos4\theta$`, R`$\sin^24\theta$`, R`$\cos^24\theta$`] }],
          traps: [["イ", 0, R`$\sin\theta\cos\theta=\dfrac12\sin2\theta$ を 2 乗し忘れています。$\sin^2\theta\cos^2\theta=\dfrac14\sin^22\theta$ です。`], ["イ", 6, R`$\sin\theta\cos\theta$ の角は 2 倍になります。2 乗しても、角は $4\theta$ になりません。`], ["エ", 1, R`$\sin^2$ を $\cos$ に直すと、角が 2 倍になります。もとの角が $2\theta$ なので、$4\theta$ です。`], ["エ", 3, R`まだ 2 次の式です。$\sin^22\theta=\dfrac{1-\cos4\theta}2$ を使って、1 次に下げます。`], ["ア", "4", R`$(a+b)^2$ の真ん中の項は $2ab$ です。`]],
          after: R`$\sin^2\theta\cos^2\theta=\dfrac14\sin^22\theta$ なので $f(\theta)=1-\dfrac12\sin^22\theta$ です。$\sin^22\theta=\dfrac{1-\cos4\theta}2$ を入れて、$f(\theta)=\dfrac34+\dfrac14\cos4\theta$ となります。$\theta=0$ で 1 になり、もとの式と合います。` },
        { type: "digits", q: R`(2) の続き　$f(\theta)$ の正で最小の周期は [ア] であり、最小値は $\dfrac{[イ]}{[ウ]}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": 2, "イ": "1", "ウ": "2" }, to: 3,
          sets: [{ for: ["ア"], opts: [R`$\dfrac\pi8$`, R`$\dfrac\pi4$`, R`$\dfrac\pi2$`, R`$\pi$`, R`$2\pi$`, R`$8\pi$`] }],
          traps: [["ア", 4, R`$\sin\theta$ と $\cos\theta$ の周期は $2\pi$ ですが、$f(\theta)$ はもっと早く元の値に戻ります。$\cos4\theta$ の周期を見ます。`], ["ア", 5, R`$2\pi$ に 4 をかけています。角が 4 倍の速さで進むので、周期は $\dfrac14$ 倍です。`], ["ア", 1, R`$\cos4\theta$ は $\theta=\dfrac\pi4$ で $-1$ です。1 に戻るのは、その 2 倍だけ進んだ所です。`]],
          after: R`$f(\theta)=\dfrac34+\dfrac14\cos4\theta$ で考えます。$\cos4\theta$ の周期は $\dfrac{2\pi}4=\dfrac\pi2$ です。$-1\le\cos4\theta\le1$ なので、最小値は $\dfrac34-\dfrac14=\dfrac12$ です。$\theta=\dfrac\pi4$ のとき、$\sin^4\theta$ も $\cos^4\theta$ も $\dfrac14$ になり、和は $\dfrac12$ で合っています。` },
        { type: "digits", q: R`(3)　$a^3+b^3=(a+b)^3-3ab(a+b)$ で $a=\sin^2\theta,\ b=\cos^2\theta$ とすると、(2) と同じように考えて、$g(\theta)=1-[ア]\sin^2\theta\cos^2\theta$ となる。したがって、$g(\theta)$ の最小値は $\dfrac{[イ]}{[ウ]}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "3", "イ": "1", "ウ": "4" }, to: 6,
          traps: [["ア", "1", R`$3ab(a+b)$ の係数の 3 を落としています。$a+b=1$ なので、引く量は $3ab$ です。`], ["ウ", "2", R`$f(\theta)$ の最小値です。$g(\theta)$ では、$\sin^2\theta\cos^2\theta$ の係数が変わります。`]],
          after: R`$a+b=1$ なので $g(\theta)=1-3\sin^2\theta\cos^2\theta$ です。$\sin^2\theta\cos^2\theta=\dfrac14\sin^22\theta$ の最大値は $\dfrac14$ なので、$g(\theta)$ の最小値は $1-\dfrac34=\dfrac14$ です。$\theta=\dfrac\pi4$ のとき、$\sin^6\theta$ も $\cos^6\theta$ も $\dfrac18$ になり、和は $\dfrac14$ で合っています。` },
        { type: "digits", q: R`(3) の続き　$f(\theta)$ と $g(\theta)$ の大小について正しいものは [ア] である。また、$3f(\theta)-[イ]\,g(\theta)$ は、$\theta$ の値によらず 1 である。`, ans: { "ア": 3, "イ": "2" }, to: 2,
          sets: [{ for: ["ア"], opts: [
            R`どの $\theta$ でも $f(\theta)<g(\theta)$ である`, R`どの $\theta$ でも $f(\theta)\le g(\theta)$ で、等号が成り立つ $\theta$ がある`, R`どの $\theta$ でも $f(\theta)>g(\theta)$ である`, R`どの $\theta$ でも $f(\theta)\ge g(\theta)$ で、等号が成り立つ $\theta$ がある`, R`どの $\theta$ でも $f(\theta)=g(\theta)$ である`, R`$\theta$ の値によって、$f(\theta)$ と $g(\theta)$ の大小が入れかわる`] }],
          traps: [["ア", 2, R`$\theta=0$ のときは、$f(0)=g(0)=1$ で等しくなります。`], ["ア", 1, R`引く量は $g(\theta)$ のほうが大きいので、$g(\theta)$ のほうが小さくなります。`], ["ア", 0, R`$f(\theta)-g(\theta)=\sin^2\theta\cos^2\theta$ です。0 以上なので、向きが逆です。`], ["ア", 5, R`$f(\theta)-g(\theta)=\sin^2\theta\cos^2\theta$ は 2 乗の積なので、負になることはありません。`], ["イ", "3", R`$3f(\theta)-3g(\theta)=3\sin^2\theta\cos^2\theta$ となり、$\theta$ が残ります。$\sin^2\theta\cos^2\theta$ の係数が消えるように選びます。`]],
          after: R`$f(\theta)=1-2\sin^2\theta\cos^2\theta$ と $g(\theta)=1-3\sin^2\theta\cos^2\theta$ の差は、$f(\theta)-g(\theta)=\sin^2\theta\cos^2\theta\ge0$ です。$\theta=0,\ \dfrac\pi2$ などで等号が成り立ちます。$3f(\theta)$ では $-6\sin^2\theta\cos^2\theta$、$2g(\theta)$ でも $-6\sin^2\theta\cos^2\theta$ なので、引くと $3-2=1$ が残ります。` },
        { type: "digits", q: R`(4)　$f(\theta)$ の足し算を引き算に変えた $h(\theta)=\cos^4\theta-\sin^4\theta$ は [ア] に等しく、正で最小の周期は $f(\theta)$ の $[イ]$ 倍である。また、$0\le\theta<2\pi$ のとき、$f(\theta)=\dfrac58$ をみたす $\theta$ は全部で $[ウ]$ 個ある。`, ans: { "ア": 1, "イ": "2", "ウ": "8" }, to: 4,
          sets: [{ for: ["ア"], opts: ["1", R`$\cos2\theta$`, R`$-\cos2\theta$`, R`$\cos4\theta$`, R`$\cos^22\theta$`, R`$\sin2\theta$`] }],
          traps: [["ア", 5, R`$\theta=0$ を入れると 0 になり、$h(0)=1$ と合いません。$\sin2\theta$ は $2\sin\theta\cos\theta$ です。`], ["ア", 2, R`$\theta=0$ を入れると $h(0)=1$ です。引く順番が逆になっています。`], ["ア", 0, R`$\cos^2\theta+\sin^2\theta=1$ のほかに、$\cos^2\theta-\sin^2\theta$ が残ります。`], ["ウ", "4", R`$4\theta$ が動く範囲を、2 周分しか見ていません。$0\le4\theta<8\pi$ で 4 周分あります。`], ["ウ", "2", R`$4\theta$ を 1 周分しか見ていません。$0\le4\theta<8\pi$ です。`]],
          after: R`$h(\theta)=(\cos^2\theta+\sin^2\theta)(\cos^2\theta-\sin^2\theta)=\cos2\theta$ です。周期は $\pi$ で、$\dfrac\pi2$ の 2 倍です。$f(\theta)=\dfrac58$ は $\cos4\theta=-\dfrac12$ となります。$4\theta$ は $0$ から $8\pi$ まで 4 周し、1 周に 2 個ずつあるので、8 個です。` }
      ] },

    { id: "hondana", title: "本棚を起こすときの高さと幅", min: 12,
      lead: [
        R`床に寝かせた本棚を、床に着けた 1 つのかどを動かさずに、回して起こす。真横から見た本棚を、$\mathrm{AB}=24,\ \mathrm{AD}=7$ の長方形 ABCD とみなす（長さの単位は 10 cm）。`,
        R`点 A は床の上で動かず、辺 AB と床のなす角を $\theta$ とする。寝かせた状態が $\theta=0$、起こし終えた状態が $\theta=\dfrac\pi2$ で、$0\le\theta\le\dfrac\pi2$ の範囲を動く。`,
        { cap: "図　起こす途中の本棚", t: "床の上の点 A を下の角にして、長方形 ABCD が傾いている図。AB は右上へ、AD は左上へのびる。C の床からの高さが h、左の端 D から右の端 B までの横の幅が w", draw: hondana },
        R`点 C の床からの高さを $h(\theta)$、本棚の左の端から右の端までの、床に平行な幅を $w(\theta)$ とする。`,
        R`先生：天井に当たらないかを調べるには、高さの最大値が要りますね。まず、辺 AB と辺 AD の分に分けて考えましょう。` ],
      qs: [
        { type: "digits", q: R`(1)　$h(\theta)={}$[ア]、$w(\theta)={}$[イ] である。`, ans: { "ア": 2, "イ": 4 }, to: 2,
          sets: [{ for: ["ア", "イ"], opts: [R`$24\sin\theta$`, R`$24\sin\theta-7\cos\theta$`, R`$24\sin\theta+7\cos\theta$`, R`$24\cos\theta$`, R`$24\cos\theta+7\sin\theta$`, R`$24\cos\theta-7\sin\theta$`, R`$31\sin\theta$`, R`$7\sin\theta+7\cos\theta$`] }],
          traps: [["ア", 0, R`点 B の高さです。C は、B よりも辺 BC の分だけ高い所にあります。`], ["ア", 1, R`$\theta=0$ を入れると $-7$ になります。寝かせたときの高さは 7 です。`], ["ア", 4, R`$\theta=0$ を入れると 24 になります。寝かせたときの高さは 7 なので、これは幅の式です。`], ["イ", 5, R`点 C と点 A の横の差です。左の端は A より左にある D です。`], ["イ", 3, R`点 A から点 B までの幅です。D は A より左にあるので、その分も足します。`], ["イ", 2, R`$\theta=0$ を入れると 7 になります。寝かせたときの幅は 24 です。`]],
          after: R`B の高さは $24\sin\theta$ です。BC は AD と平行で、床に垂直な向きから $\theta$ だけ傾いているので、C は B より $7\cos\theta$ 高くなります。幅は、A から右へ $24\cos\theta$、左へ $7\sin\theta$ です。$\theta=0$ で $h=7,\ w=24$ となり、寝かせた状態と合います。` },
        { type: "digits", q: R`(1) の続き　三角関数の合成により、$h(\theta)=[アイ]\sin(\theta+\alpha)$ と書ける。ただし、$\alpha$ は $\cos\alpha={}$[ウ]、$\sin\alpha={}$[エ] をみたす鋭角である。`, ans: { "アイ": "25", "ウ": 1, "エ": 0 }, to: 7,
          sets: [{ for: ["ウ", "エ"], opts: [R`$\dfrac7{25}$`, R`$\dfrac{24}{25}$`, R`$\dfrac7{24}$`, R`$\dfrac{24}7$`, R`$\dfrac7{31}$`, R`$\dfrac{24}{31}$`] }],
          traps: [["アイ", "31", R`$24+7$ を計算しています。合成の係数は $\sqrt{24^2+7^2}$ です。`], ["ウ", 0, R`$\cos\alpha$ は、$\sin\theta$ の係数を 25 で割ったものです。点 $(24,\ 7)$ の横の座標が $\cos$ に当たります。`], ["ウ", 5, R`点 $(24,\ 7)$ と原点の距離は $\sqrt{24^2+7^2}$ で、31 ではありません。`], ["エ", 1, R`$\sin\alpha$ は、点 $(24,\ 7)$ の縦の座標 7 を 25 で割ったものです。`], ["エ", 2, R`$\dfrac7{24}$ は $\tan\alpha$ の値です。$\sin\alpha$ は、距離の 25 で割ります。`], ["エ", 4, R`点 $(24,\ 7)$ と原点の距離は $\sqrt{24^2+7^2}$ で、31 ではありません。`]],
          after: R`$24^2+7^2=576+49=625=25^2$ です。点 $(24,\ 7)$ の横が $25\cos\alpha$、縦が $25\sin\alpha$ なので、$\cos\alpha=\dfrac{24}{25},\ \sin\alpha=\dfrac7{25}$ です。` },
        { type: "digits", q: R`(2)　$\theta$ を 0 から $\dfrac\pi2$ まで大きくしていくと、$h(\theta)$ の値は [ア]。天井に触れるだけなら当たらないと考えると、天井に当たらずに起こせるのは、天井の高さが $[イウ]$ 以上のときである。高さが最大になるとき、対角線 AC は床と [エ]。`, ans: { "ア": 2, "イウ": "25", "エ": 1 }, to: 8,
          sets: [
            { for: ["ア"], opts: ["増え続ける", "減り続ける", "はじめは増え、途中から減る", "はじめは減り、途中から増える", "変わらない"] },
            { for: ["エ"], opts: ["平行である", "垂直である", R`$\dfrac\pi4$ の角をなす`, R`$\alpha$ の角をなす`] } ],
          traps: [["ア", 0, R`起こし終えたときの高さは 24 ですが、途中で $\theta+\alpha=\dfrac\pi2$ となり、25 に達します。そのあとは減ります。`], ["ア", 3, R`$\theta+\alpha$ は $\alpha$ から $\dfrac\pi2+\alpha$ まで動きます。$\sin$ は $\dfrac\pi2$ まで増え、そのあと減ります。`], ["イウ", "24", R`起こし終えたときの高さです。途中の $\theta=\dfrac\pi2-\alpha$ では 25 になります。`], ["イウ", "31", R`24 と 7 を足しています。2 つの辺が、同時に床に垂直になることはありません。`], ["エ", 2, R`最大になるのは $\theta+\alpha=\dfrac\pi2$ のときです。$\alpha$ が角 BAC に等しいことから考えます。`], ["エ", 0, R`AC が床と平行だと、C の高さは 0 になります。`]],
          after: R`$h(\theta)=25\sin(\theta+\alpha)$ で、$\theta+\alpha$ は $\alpha$ から $\dfrac\pi2+\alpha$ まで動きます。途中に $\dfrac\pi2$ があるので、$h$ は 25 まで増えてから、24 まで減ります。$\tan\angle\mathrm{BAC}=\dfrac7{24}$ から $\angle\mathrm{BAC}=\alpha$ で、$\theta+\alpha$ は対角線 AC と床のなす角です。最大のとき、AC は床に垂直で、25 は AC の長さです。` },
        { type: "digits", q: R`(2) の続き　起こし終えたときの高さ $h\left(\dfrac\pi2\right)$ と同じ高さになる傾きが、起こす途中にもう 1 つある。それは $\theta={}$[ア] のときである。`, ans: { "ア": 4 }, to: 4,
          sets: [{ for: ["ア"], opts: [R`$\alpha$`, R`$2\alpha$`, R`$\dfrac\pi4$`, R`$\dfrac\pi2-\alpha$`, R`$\dfrac\pi2-2\alpha$`, R`$\pi-2\alpha$`] }],
          traps: [["ア", 3, R`高さが 25 になる傾きです。24 になる 2 つの傾きは、この両側に同じだけ離れています。`], ["ア", 5, R`$\dfrac\pi2$ より大きいので、起こす途中の範囲に入りません。`], ["ア", 0, R`$\sin2\alpha=2\cdot\dfrac7{25}\cdot\dfrac{24}{25}$ となり、$\dfrac{24}{25}$ と等しくなりません。`]],
          after: R`$\sin(\theta+\alpha)=\sin\left(\dfrac\pi2+\alpha\right)$ となる角を探します。単位円で同じ高さの点は $y$ 軸について対称なので、$\theta+\alpha=\pi-\left(\dfrac\pi2+\alpha\right)=\dfrac\pi2-\alpha$、つまり $\theta=\dfrac\pi2-2\alpha$ です。この傾きから先は、立てたときより高い所を通ります。` },
        { type: "digits", q: R`(3)　本棚をちょうど囲む、高さ $h(\theta)$、幅 $w(\theta)$ の長方形の面積を $S(\theta)$ とする。$S(\theta)=[アイウ]+\dfrac{[エオカ]}2\sin2\theta$ となり、$S(\theta)$ は $\theta={}$[キ] のとき最大になる。`, ans: { "アイウ": "168", "エオカ": "625", "キ": 1 }, to: 6,
          sets: [{ for: ["キ"], opts: [R`$\dfrac\pi6$`, R`$\dfrac\pi4$`, R`$\dfrac\pi3$`, R`$\dfrac\pi2$`, R`$\alpha$`, R`$\dfrac\pi2-\alpha$`] }],
          traps: [["キ", 5, R`高さが最大になる傾きです。面積は、高さと幅の積なので、別に調べます。`], ["キ", 3, R`$\sin2\theta$ が最大になるのは $2\theta=\dfrac\pi2$ のときです。最後に 2 で割ります。`], ["エオカ", "576", R`$24^2\sin\theta\cos\theta$ のほかに、$7^2\sin\theta\cos\theta$ も出てきます。`]],
          after: R`$(24\sin\theta+7\cos\theta)(24\cos\theta+7\sin\theta)=168(\sin^2\theta+\cos^2\theta)+(24^2+7^2)\sin\theta\cos\theta=168+\dfrac{625}2\sin2\theta$ です。$0\le2\theta\le\pi$ なので、$2\theta=\dfrac\pi2$ のとき最大です。` },
        { type: "digits", q: R`(4)　本棚の寸法を $\mathrm{AB}=a,\ \mathrm{AD}=b$（$a>b>0$）に替えて、同じように起こす。ちょうど囲む長方形の面積の最大値は [ア]、周の長さ $2\{h(\theta)+w(\theta)\}$ の最大値は [イ] である。`, ans: { "ア": 3, "イ": 2 }, to: 8,
          sets: [
            { for: ["ア"], opts: [R`$ab$`, R`$a^2+b^2$`, R`$\dfrac{a^2+b^2}2$`, R`$\dfrac{(a+b)^2}2$`, R`$(a+b)^2$`, R`$ab+a^2+b^2$`] },
            { for: ["イ"], opts: [R`$2(a+b)$`, R`$4(a+b)$`, R`$2\sqrt2(a+b)$`, R`$2\sqrt{a^2+b^2}$`, R`$4\sqrt{a^2+b^2}$`, R`$\sqrt2(a+b)$`] } ],
          traps: [["ア", 5, R`$\sin\theta\cos\theta$ の最大値を 1 としています。$\sin\theta\cos\theta=\dfrac12\sin2\theta$ なので、最大値は $\dfrac12$ です。`], ["ア", 2, R`$ab$ の項を落としています。$ab(\sin^2\theta+\cos^2\theta)$ も残ります。`], ["ア", 4, R`$h$ も $w$ も、最大で $\sqrt{a^2+b^2}$ なので、$a+b$ には届きません。`], ["イ", 1, R`$\sin\theta+\cos\theta$ の最大値を 2 としています。合成すると、最大値は $\sqrt2$ です。`], ["イ", 4, R`$h$ の最大値と $w$ の最大値を足しています。2 つが最大になる $\theta$ は違います。`], ["イ", 5, R`$h+w$ の最大値です。周の長さは、その 2 倍です。`], ["イ", 0, R`$\theta=0$ のときの値です。途中でもっと大きくなります。`]],
          after: R`面積は $ab+\dfrac{a^2+b^2}2\sin2\theta$ なので、最大値は $ab+\dfrac{a^2+b^2}2=\dfrac{(a+b)^2}2$ です。$h+w=(a+b)(\sin\theta+\cos\theta)=\sqrt2(a+b)\sin\left(\theta+\dfrac\pi4\right)$ なので、周の長さの最大値は $2\sqrt2(a+b)$ です。どちらも $\theta=\dfrac\pi4$ のときで、囲む長方形は正方形になります。$a=24,\ b=7$ なら、面積は $\dfrac{31^2}2=480.5$ で、(3) の $168+312.5$ と合います。` }
      ] }
  ],

  niji: {
    note: R`共テの形では、角 $\theta$ がはじめから決まっていて、合成や 2 倍角を使う順番も示されます。二次では、どの角を $\theta$ と置くか、その角がどこからどこまで動くかを、自分で決めて書きます。京大の 2014〜2026 年度の数学（理系）では、三角形や円の面積や長さを三角関数で表し、範囲や最大・最小を求める題が、くり返し出ています。答案では、置きかえた文字の範囲も落とさずに書きます。「正接の和が 4 の三角形」は、単元「いろいろな式」を学んでから解いてください。`,
    ids: ["g11", "r262", "g22", "r121", "r191"],
    bridge: [
      { type: "expr", q: R`$\angle\mathrm A=\dfrac\pi2,\ \mathrm{BC}=2$ の直角三角形 ABC の外側に、辺 AB を 1 辺とする正方形をかく。三角形と正方形の面積の和の最大値を求めよ。`, ans: "2+sqrt(5)", to: 8,
        traps: [["5", R`正方形の面積が 4 に近づくのは、C が A に近づいて三角形がつぶれるときです。三角形の面積の最大値 1 と、同時にはなりません。`], ["1+sqrt(2)", R`$4\cos^2\theta$ を $1+\cos2\theta$ としています。$\cos^2\theta=\dfrac{1+\cos2\theta}2$ の 4 倍なので、$2+2\cos2\theta$ です。`], ["3", R`$\mathrm{AB}=\mathrm{AC}$ のときの値です。正方形があるので、AB を少し長くしたほうが、面積の和は大きくなります。`]],
        after: R`$\angle\mathrm{ABC}=\theta$ とおくと $0<\theta<\dfrac\pi2$ で、$\mathrm{AB}=2\cos\theta,\ \mathrm{AC}=2\sin\theta$ です。面積の和は $2\sin\theta\cos\theta+4\cos^2\theta=\sin2\theta+2\cos2\theta+2=\sqrt5\sin(2\theta+\alpha)+2$（$\alpha$ は点 $(1,\ 2)$ の角で、鋭角）です。$2\theta+\alpha$ は $\alpha$ から $\pi+\alpha$ まで動き、途中で $\dfrac\pi2$ になるので、最大値は $2+\sqrt5$ です。二次の答案では、$\theta$ の範囲と、最大になる $\theta$ がその中にあることも書きます。` },
      { type: "digits", q: R`$0\le\theta\le\pi$ のとき、$y=\sin2\theta+\sin\theta-\cos\theta$ の最大値は $\dfrac{[ア]}{[イ]}$、最小値は $[ウエ]$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "5", "イ": "4", "ウエ": "-1" }, to: 8,
        after: R`$t=\sin\theta-\cos\theta$ とおくと $t^2=1-2\sin\theta\cos\theta$ なので、$\sin2\theta=1-t^2$ です。$t=\sqrt2\sin\left(\theta-\dfrac\pi4\right)$ で、かっこの中は $-\dfrac\pi4$ から $\dfrac{3\pi}4$ までなので、$-1\le t\le\sqrt2$ です。$y=-t^2+t+1=-\left(t-\dfrac12\right)^2+\dfrac54$ から、最大値は $\dfrac54$ です。$t=-1$ で $-1$、$t=\sqrt2$ で $\sqrt2-1$ なので、最小値は $-1$ です。$t$ の範囲を $-\sqrt2$ からとすると、最小値を間違えます。` },
      { type: "expr", q: R`$\cos5\theta$ を $c=\cos\theta$ だけの式で表せ。$\cos5\theta+\cos\theta$ を積に直してから始めるとよい。`, ans: "16c^5-20c^3+5c", vars: ["c"], to: 6,
        traps: [["5c", R`角の 5 倍を、値の 5 倍にしています。$\theta=0$ を入れると 5 になり、$\cos0=1$ と合いません。`], ["16c^5-20c^3+6c", R`$\cos5\theta+\cos\theta$ の式です。最後に $\cos\theta=c$ を引きます。`], ["16c^5-20c^3+7c", R`移項の符号が逆です。$\cos\theta=c$ は、引くほうです。`]],
        after: R`$\cos5\theta+\cos\theta=2\cos3\theta\cos2\theta=2(4c^3-3c)(2c^2-1)=16c^5-20c^3+6c$ なので、$\cos5\theta=16c^5-20c^3+5c$ です。$c=1$ を入れると 1 で、$\cos0$ と合います。一般に $\cos(n+1)\theta=2\cos n\theta\cos\theta-\cos(n-1)\theta$ なので、$n$ がいくつでも、$\cos n\theta$ は $c$ の整数係数の式になります。「$\cos\theta$ が有理数か」のような問題では、この性質が鍵になります。` },
      { type: "expr", q: R`三角形 ABC で $A=\dfrac\pi3$ のとき、$\sin B\sin C$ の最大値を求めよ。`, ans: "3/4", to: 5,
        traps: [["1", R`$\sin B$ と $\sin C$ を、どちらも 1 にしています。$B=C=\dfrac\pi2$ では、3 つの角の和が $\pi$ を超えます。`], ["1/4", R`$-\cos(B+C)=-\cos\dfrac{2\pi}3$ の符号が逆です。$\cos\dfrac{2\pi}3=-\dfrac12$ なので、$+\dfrac12$ になります。`], ["3/2", R`$2\sin B\sin C$ の最大値です。最後に 2 で割ります。`]],
        after: R`$\cos(B-C)$ と $\cos(B+C)$ の加法定理を引くと、$2\sin B\sin C=\cos(B-C)-\cos(B+C)$ です。$B+C=\dfrac{2\pi}3$ なので、$2\sin B\sin C=\cos(B-C)+\dfrac12$ となり、$B=C=\dfrac\pi3$ のとき最大値 $\dfrac34$ です。2 つの角が動いても和が決まっていれば、積を和に直すと、動くものは差の $B-C$ 1 つになります。` },
      { type: "num", q: R`鋭角三角形 ABC で $\tan A=1,\ \tan B+\tan C=7$ のとき、$\tan B\tan C$ の値を求めよ。`, ans: 8, tol: 0, to: 5,
        traps: [[-6, R`$\tan(B+C)=1$ としています。$B+C=\pi-A$ なので、$\tan(B+C)=-\tan A=-1$ です。`], [6, R`$1-\tan B\tan C=-7$ の移項で、符号を間違えています。`], [7, R`和の $\tan B+\tan C$ の値です。積は、加法定理の分母の $1-\tan B\tan C$ から求めます。`]],
        after: R`$B+C=\pi-A$ なので $\tan(B+C)=-\tan A=-1$ です。加法定理から $\dfrac7{1-\tan B\tan C}=-1$ となり、$\tan B\tan C=8$ です。$\tan C=7-\tan B$ を積に入れると、$x=\tan B$ は $x^2-7x+8=0$ をみたします。正の解が 2 つあるので、このような三角形はあります。三角形では、$A+B+C=\pi$ を使って角を 1 つ減らすのが出発点です。` }
    ]
  },

  miss: [
    [R`扇形の式 $l=r\theta$ に、$60^\circ$ の 60 をそのまま入れる`, R`$\theta$ はラジアンです。$60^\circ=\dfrac\pi3$ に直してから入れます。`, 1],
    [R`$y=\sin\left(2\theta-\dfrac\pi3\right)$ を、$y=\sin2\theta$ を右へ $\dfrac\pi3$ 動かしたものと読む`, R`$2\left(\theta-\dfrac\pi6\right)$ とくくってから読みます。右へ $\dfrac\pi6$ です。かっこの中が 0 になる $\theta$ を求めても確かめられます。`, 3],
    [R`$0\le\theta<2\pi$ で $\sin2\theta=\dfrac{\sqrt3}2$ を解くとき、$2\theta=\dfrac\pi3,\ \dfrac{2\pi}3$ で止める`, R`$0\le2\theta<4\pi$ なので、2 周分を調べます。解は 4 つです。置きかえたら、最初に範囲を書きます。`, 4],
    [R`$\sin(\alpha+\beta)$ を $\sin\alpha+\sin\beta$ と分ける`, R`$\sin\alpha\cos\beta+\cos\alpha\sin\beta$ です。$30^\circ$ と $60^\circ$ で試すと、分けて足した値は 1 を超えてしまいます。`, 5],
    [R`$\sin2\theta=\cos\theta$ の両辺を $\cos\theta$ で割る`, R`$\cos\theta=0$ のときの解を落とします。片方に集めて、$\cos\theta$ でくくります。`, 6],
    [R`半角の公式で 2 乗から戻すとき、いつも正の値にする`, R`符号は、$\dfrac\alpha2$ の動径がある象限で決めます。先に $\dfrac\alpha2$ の範囲を書きます。`, 6],
    [R`合成の角を、$\tan\alpha=\dfrac ba$ だけで決める`, R`点 $(a,\ b)$ をかいて、第何象限かを見ます。最後に $\theta=0$ を入れ、値が $b$ になるかを確かめます。`, 7],
    [R`$0\le\theta\le\pi$ のとき、$2\sin\left(\theta+\dfrac\pi6\right)$ の最小値を $-2$ と答える`, R`かっこの中の角は $\dfrac\pi6$ から $\dfrac{7\pi}6$ までです。単位円の上で、その弧のいちばん低い点を探すと、最小値は $-1$ です。`, 8]
  ]
});
}
