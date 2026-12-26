/* 数学I 図形と計量。問題と図はすべて自作。計算の確かめは review/michi-sugaku-keiryou.md */
{
const R = String.raw, { make, seg, path, dot, txt, poly } = FIGS.kit, PI = Math.PI, RAD = PI / 180;
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), num = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d || 0).replace("-", "−");
const arc = (o, r, a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * RAD; return [o[0] + r * Math.cos(t), o[1] - r * Math.sin(t)]; });

/* 節 0：大きさ、角、向きを変えられる直角三角形。比は角だけで決まる */
FIGS.keiryouHi = host => make(host, { id: "keiryouHi", label: "角 A と大きさと向きを変えられる直角三角形。3 つの辺の長さの比", h: 300, state: { a: 35, s: 7, r: 0 },
  controls: [{ id: "a", label: "角 A", min: 15, max: 75, step: 5, fmt: v => v + "°" }, { id: "s", label: "斜辺の長さ", min: 4, max: 10, step: 1, fmt: v => num(v) }, { id: "r", label: "三角形の向き", min: 0, max: 330, step: 30, fmt: v => v + "°" }],
  draw(x, w, h, st, c) {
    const u = Math.min(w - 90, h - 70) / 10, L = st.s * u, a = st.a * RAD, q = [[0, 0], [L * Math.cos(a), 0], [L * Math.cos(a), L * Math.sin(a)]], mx = L * Math.cos(a) / 2, my = L * Math.sin(a) / 2, t = st.r * RAD;
    const P = q.map(([X, Y]) => { X -= mx; Y -= my; return [w / 2 + X * Math.cos(t) - Y * Math.sin(t), h / 2 - X * Math.sin(t) - Y * Math.cos(t)]; }), [A, C, B] = P, G = [0, 1].map(k => (A[k] + B[k] + C[k]) / 3);
    poly(x, P, c.wash); const n = (p, q) => { const d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d) || 1; return [d[0] / l, d[1] / l]; }, e = n(C, A), f = n(C, B);
    path(x, [[C[0] + 10 * e[0], C[1] + 10 * e[1]], [C[0] + 10 * (e[0] + f[0]), C[1] + 10 * (e[1] + f[1])], [C[0] + 10 * f[0], C[1] + 10 * f[1]]], c.sub, 1.3);
    path(x, arc(A, 22, st.r, st.r + st.a), c.ink, 1.6);
    seg(x, A, C, c.noki, 4); seg(x, C, B, c.red, 4); seg(x, A, B, c.ink, 3);
    const side = (p, q, s, col) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d = n(p, q); let v = [-d[1], d[0]]; if (v[0] * (m[0] - G[0]) + v[1] * (m[1] - G[1]) < 0) v = [-v[0], -v[1]]; const k = 14 + 10 * Math.abs(v[0]) + (Math.hypot(q[0] - p[0], q[1] - p[1]) < 64 ? 16 : 0); txt(x, s, [m[0] + v[0] * k, m[1] + v[1] * k], col, { a: "center", b: 1, s: 14, halo: c.paper }); };
    side(A, C, "底辺", c.noki); side(C, B, "高さ", c.red); side(A, B, "斜辺", c.ink);
    [["A", A], ["B", B], ["C", C]].forEach(([s, p]) => { const d = n(G, p); txt(x, s, [p[0] + d[0] * 14, p[1] + d[1] * 14], c.ink, { a: "center", b: 1, s: 15, halo: c.paper }); });
  },
  read(st) { const a = st.a * RAD; return `高さ÷斜辺＝${num(Math.sin(a), 3)}　底辺÷斜辺＝${num(Math.cos(a), 3)}　高さ÷底辺＝${num(Math.tan(a), 3)}`; } });
FIG_TASKS.keiryouHi = ["斜辺の長さと向きだけを変え、3 つの比が変わらないことを見る", "角 A を大きくすると、3 つの比はそれぞれ大きくなるか、小さくなるか"];

/* 節 1：半径 1 の円の上半分で角を動かす */
FIGS.keiryouEn = host => {
  const geo = (w, h) => { const r = Math.min(w / 2 - 34, h - 66); return { r, cx: w / 2, cy: h - 34 }; }, T = { 0: ["0", "1", "0"], 30: ["1/2", "√3/2", "1/√3"], 45: ["1/√2", "1/√2", "1"], 60: ["√3/2", "1/2", "√3"], 90: ["1", "0", "なし"] };
  const val = d => { const m = d > 90 ? 180 - d : d, k = T[m], s = d > 90 ? "−" : "", g = d * RAD; return k ? [k[0], k[1] === "0" ? "0" : s + k[1], k[2] === "0" || k[2] === "なし" ? k[2] : s + k[2]] : ["約 " + num(Math.sin(g), 3), "約 " + num(Math.cos(g), 3), "約 " + num(Math.tan(g), 2)]; };
  return make(host, { id: "keiryouEn", label: "半径 1 の円の上半分と動く点 P。角 θ を変えると、P の横の位置が cos、高さが sin になる", h: w => Math.min(330, w / 2 + 40), state: { d: 120, m: 0 },
    drag(st, e) { const { cx, cy } = geo(e.w, e.h); let d = Math.atan2(cy - e.y, e.x - cx) / RAD; if (d < -90) d = 180; st.d = lim(Math.round(d / 5) * 5, 0, 180); },
    controls: [{ id: "d", label: "角 θ", min: 0, max: 180, step: 5, fmt: v => v + "°" }, { type: "choice", id: "m", label: "いっしょに見る点", options: [[0, "P だけ"], [1, "180°−θ の点も見る"]] }],
    draw(x, w, h, st, c) {
      const { r, cx, cy } = geo(w, h), g = st.d * RAD, p = [cx + r * Math.cos(g), cy - r * Math.sin(g)], neg = st.d > 90, far = Math.abs(p[0] - cx) > 60;
      seg(x, [cx - r - 22, cy], [cx + r + 22, cy], c.sub, 1.3); seg(x, [cx, cy + 8], [cx, cy - r - 24], c.sub, 1.3); path(x, arc([cx, cy], r, 0, 180, 90), c.ink, 2);
      txt(x, "x", [cx + r + 24, cy + 14], c.sub, { a: "center" }); txt(x, "y", [cx + 11, cy - r - 20], c.sub, { a: "center" }); txt(x, "1", [cx + r, cy + 15], c.sub, { a: "center" }); txt(x, "−1", [cx - r, cy + 15], c.sub, { a: "center" }); txt(x, "O", [cx, cy + 17], c.sub, { a: "center" });
      if (st.m && st.d !== 90) { const q = [2 * cx - p[0], p[1]]; seg(x, [cx, cy], q, c.sub, 1.6, [5, 4]); if (st.d % 180) { seg(x, p, q, c.sub, 1, [2, 4]); seg(x, [q[0], cy], q, c.sub, 1.6, [5, 4]); } dot(x, q, 6, c.paper, c.sub); txt(x, 180 - st.d + "°", [q[0] + (q[0] - cx) / r * 18, q[1] - 14 - 6 * Math.sin(g)], c.sub, { a: "center", b: 1, s: 14, halo: c.paper }); }
      if (st.d) path(x, arc([cx, cy], 26, 0, st.d), c.ink, 1.6); seg(x, [cx, cy], p, c.ink, 2.6);
      if (st.d !== 90) seg(x, [cx, cy], [p[0], cy], c.noki, 6); if (st.d % 180) seg(x, [p[0], cy], p, c.red, 5);
      if (Math.abs(p[0] - cx) > 40) txt(x, "cos", [(cx + p[0]) / 2 + (neg ? -8 : 8), cy + 16], c.noki, { a: "center", b: 1, s: 14, halo: c.paper });
      if (cy - p[1] > 32) txt(x, "sin", far && cy - p[1] < 64 ? [cx + (neg ? -1 : 1) * (r + 17), (cy + p[1]) / 2 + 3] : [p[0] + (neg ? 18 : -18) * (far ? 1 : -1), (cy + p[1]) / 2 + (far ? 14 : 0)], c.red, { a: "center", b: 1, s: 14, halo: c.paper });
      dot(x, p, 7, c.noki, c.paper); txt(x, "P", [p[0] + 17 * Math.cos(g) + (st.d === 90 ? -14 : 0), p[1] - 17 * Math.sin(g) - (st.d % 180 ? 0 : 14)], c.ink, { a: "center", b: 1, s: 15, halo: c.paper });
    },
    read(st) { const [s, k, t] = val(st.d); return `θ＝${st.d}°　sinθ＝${s}　cosθ＝${k}　tanθ＝${t}`; } });
};
FIG_TASKS.keiryouEn = ["θ を 90° より大きくし、sin、cos、tan のうち、負になるものを見つける", "180°−θ の点も見て、2 つの点の高さと横の位置を比べる"];

/* 節 6：2 辺と 1 角を決めたときの三角形の数 */
FIGS.keiryouKosuu = host => {
  const look = st => { const g = st.A * RAD, H = 6 * Math.sin(g), m = 6 * Math.cos(g), D = st.a * st.a - H * H, xs = D < -1e-9 ? [] : Math.abs(D) < 1e-9 ? [m] : [m - Math.sqrt(D), m + Math.sqrt(D)]; return { H, m, xs: xs.filter(v => v > 1e-9) }; };
  return make(host, { id: "keiryouKosuu", label: "AB と角 A を決め、B を中心に半径 BC の円をかく。円が A から右へのびる半直線と交わる点が C になる", h: w => Math.min(320, (w - 24) / 19.5 * 6 + 90), state: { A: 30, a: 4 },
    controls: [{ id: "A", label: "角 A", min: 30, max: 150, step: 15, fmt: v => v + "°" }, { id: "a", label: "BC の長さ", min: 2, max: 9, step: .5, fmt: v => num(v) }],
    draw(x, w, h, st, c) {
      const u = Math.min((w - 24) / 19.5, (h - 74) / 6), A = [12 + 5.6 * u, h - 36], { H, m, xs } = look(st), P = X => [A[0] + X * u, A[1]], B = [A[0] + m * u, A[1] - H * u], n = xs.length, foot = n === 1 && Math.abs(xs[0] - m) < 1e-6;
      x.save(); x.beginPath(); x.rect(0, 0, w, h); x.clip(); path(x, arc(B, st.a * u, 0, 360, 120), c.sub, 1.6, [5, 5]); x.restore();
      if (m < -1e-9) seg(x, [B[0] - 8, A[1]], A, c.line, 1.4, [3, 4]); seg(x, A, [w - 6, A[1]], c.sub, 1.6);
      xs.forEach((v, i) => { const C = P(v), two = n > 1 && !i, col = two ? c.red : c.noki; x.globalAlpha = .55; poly(x, [A, B, C], two ? c.redfill : c.fill); x.globalAlpha = 1; seg(x, B, C, col, 3); });
      if (st.A !== 90) { if (!foot) seg(x, B, [B[0], A[1]], c.sub, 1.3, [3, 4]); txt(x, "H", [B[0] + (foot ? -9 : 0), A[1] + 16], c.sub, { a: "center", halo: c.paper }); }
      seg(x, A, B, c.ink, 3); if (n) seg(x, A, P(Math.max(...xs)), c.ink, 3); path(x, arc(A, 20, 0, st.A), c.ink, 1.6);
      xs.forEach((v, i) => { const C = P(v), col = n > 1 && !i ? c.red : c.noki; dot(x, C, 6, col, c.paper); txt(x, n > 1 ? "C" + "₁₂"[i] : "C", [C[0] + (foot ? 9 : 0), C[1] + 17], col, { a: "center", b: 1, s: 15, halo: c.paper }); });
      txt(x, "A", [A[0] - (m < -1e-9 ? 0 : 11), A[1] + 16], c.ink, { a: "center", b: 1, s: 15, halo: c.paper }); dot(x, B, 5, c.ink, c.paper); txt(x, "B", [B[0], B[1] - 15], c.ink, { a: "center", b: 1, s: 15, halo: c.paper });
      txt(x, "6", [(A[0] + B[0]) / 2 - 13 * H / 6, (A[1] + B[1]) / 2 - 13 * m / 6], c.ink, { a: "center", b: 1, s: 14, halo: c.paper });
    },
    read(st) { const { H, xs } = look(st), n = xs.length, s = v => Math.abs(v - Math.round(v)) < 1e-9 ? num(v) : "約 " + num(v); return `AB＝6　BC＝${num(st.a)}　${st.A === 90 ? "" : `BH＝${s(H)}　`}三角形は ${n} 個${n ? `　AC＝${xs.map(s).join("、")}` : ""}`; } });
};
FIG_TASKS.keiryouKosuu = ["角 A を 30° にし、BC を 2 から 9 まで変えて、三角形の数が変わる長さをさがす", "角 A を鈍角にして、三角形が 2 個できることがあるかを調べる"];

/* 動かない図の道具 */
const deg = (a, b) => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const kaku = (z, o, p, q, r = 18) => { let a = deg(o, p), b = deg(o, q); if (b - a > 180) b -= 360; if (a - b > 180) b += 360; return z.chain(arc(o, r, a, b, 16), "thin"); };
const migi = (z, o, p, q, s = 9) => { const f = t => { const l = Math.hypot(t[0] - o[0], t[1] - o[1]); return [(t[0] - o[0]) / l * s, (t[1] - o[1]) / l * s]; }, a = f(p), b = f(q); return z.chain([[o[0] + a[0], o[1] + a[1]], [o[0] + a[0] + b[0], o[1] + a[1] + b[1]], [o[0] + b[0], o[1] + b[1]]], "thin"); };
const sen = (z, a, b, c = "bold") => z.line(a[0], a[1], b[0], b[1], c), ji = (z, p, t, dx, dy) => z.text(p[0] + dx, p[1] + dy, t);

const zuHi = z => { const f = (X, Y) => [28 + 72 * X, 138 - 72 * Y], Q = f(0, 0), S = f(3, 0), P = f(5 / 3, 2 * Math.sqrt(5) / 3); return z.svg(272, 166, z.poly([P, Q, S], "area none"), z.chain([P, Q, S, P], "bold"), migi(z, P, Q, S), ji(z, P, "P", 0, -8), ji(z, Q, "Q", -12, 8), ji(z, S, "R", 13, 8), ji(z, mid(P, Q), "√5", -14, -4), ji(z, mid(P, S), "2", 13, -2), ji(z, mid(Q, S), "3", 0, 18)); };
const zuShikaku = z => { const r0 = 35 * Math.sqrt(6) / 24, k = 23, O = [130, 106], S = [5, 6, 4, 5]; let t = 168; const V = S.map(s => { const p = [O[0] + k * r0 * Math.cos(t * RAD), O[1] - k * r0 * Math.sin(t * RAD)], q = t; t += 2 * Math.asin(s / 2 / r0) / RAD; return [p, q]; }), P = V.map(v => v[0]), m = i => { const M = mid(P[i], P[(i + 1) % 4]), d = Math.hypot(M[0] - O[0], M[1] - O[1]); return [M[0] - (M[0] - O[0]) / d * 13, M[1] - (M[1] - O[1]) / d * 13 + 5]; };
  return z.svg(260, 212, z.circle(O[0], O[1], k * r0), z.chain([...P, P[0]], "bold"), sen(z, P[0], P[2], "thin dash"), V.map(([p, q], i) => z.text(p[0] + 14 * Math.cos(q * RAD), p[1] - 14 * Math.sin(q * RAD) + 5, "ABCD"[i])), S.map((s, i) => z.text(...m(i), String(s)))); };
const zuHako = z => { const f = (b, d, e) => [44 + 62 * b + 40 * d, 196 - 50 * e - 26 * d], [A, B, C, D, E, F, G, H] = [[0, 0, 0], [2, 0, 0], [2, 1, 0], [0, 1, 0], [0, 0, 3], [2, 0, 3], [2, 1, 3], [0, 1, 3]].map(v => f(...v));
  return z.svg(236, 222, z.poly([B, D, E], "area none"), z.chain([A, B, F, E, A]), z.chain([B, C, G, F]), z.chain([E, H, G]), sen(z, A, D, "thin dash"), sen(z, D, C, "thin dash"), sen(z, D, H, "thin dash"), sen(z, B, E, "main"), sen(z, B, D, "main dash"), sen(z, D, E, "main dash"), ji(z, A, "A", -11, 12), ji(z, B, "B", 6, 17), ji(z, C, "C", 13, 6), ji(z, D, "D", 13, -4), ji(z, E, "E", -12, 4), ji(z, F, "F", -11, 16), ji(z, G, "G", 13, 2), ji(z, H, "H", -3, -7), ji(z, mid(A, B), "2", 0, 17), ji(z, mid(B, C), "1", 12, 10), ji(z, mid(A, E), "3", -12, 5)); };
const zuTou = z => { const H = [150, 122], A = [46, 172], B = [284, 188], P = [150, 24]; return z.svg(312, 218, z.poly([A, H, B], "area none"), sen(z, A, B), sen(z, A, H, "thin dash"), sen(z, B, H, "thin dash"), sen(z, P, H, "main"), sen(z, P, A), sen(z, P, B), migi(z, H, P, B, 9), kaku(z, A, H, P, 26), kaku(z, B, P, H, 34), kaku(z, H, A, B, 13), ji(z, P, "P", 0, -8), ji(z, H, "H", -11, -3), ji(z, A, "A", -11, 8), ji(z, B, "B", 11, 10), ji(z, A, "45°", 47, -35), ji(z, B, "30°", -58, -43), ji(z, H, "150°", -2, 31), ji(z, mid(A, B), "70 m", 0, 24)); };
const zuUde = z => { const A = [34, 150], k = 17, B = [A[0] + k * 8 * Math.cos(48 * RAD), A[1] - k * 8 * Math.sin(48 * RAD)], C = [B[0] + k * 7 * Math.cos(-28 * RAD), B[1] - k * 7 * Math.sin(-28 * RAD)]; return z.svg(270, 178, sen(z, A, C, "thin dash"), sen(z, A, B, "main"), sen(z, B, C, "main"), kaku(z, B, A, C, 20), z.dot(...A), z.dot(...B, true), z.dot(...C), ji(z, A, "A", -13, 10), ji(z, B, "B", 0, -10), ji(z, C, "C", 13, 12), ji(z, mid(A, B), "8", -12, -4), ji(z, mid(B, C), "7", 10, -8)); };
const zuRail = z => { const A = [34, 156], k = 17, B = [A[0] + k * 4, A[1] - k * 8 * Math.sin(60 * RAD)], C = [A[0] + k * 5, A[1]]; return z.svg(270, 186, z.line(A[0], A[1], 246, A[1], "thin"), sen(z, A, B, "main"), sen(z, B, C, "main"), kaku(z, A, C, B, 20), z.dot(...A), z.dot(...B, true), z.dot(...C), ji(z, A, "A", -13, 10), ji(z, B, "B", 0, -10), ji(z, C, "C", 6, 19), z.text(252, A[1] + 5, "*ℓ*", "start"), ji(z, A, "*α*", 31, -10), ji(z, mid(A, B), "8", -13, -2), ji(z, mid(B, C), "7", 15, 0)); };
const zuD = z => { const k = 32, f = (X, Y) => [26 + k * X, 142 - k * Y], B = f(0, 0), C = f(6, 0), A = f(7, Math.sqrt(15)), D = f(3.4, 0); return z.svg(282, 168, z.poly([A, B, C], "area none"), z.chain([A, B, C, A], "bold"), sen(z, A, D, "main"), ji(z, A, "A", 4, -6), ji(z, B, "B", -11, 9), ji(z, C, "C", 11, 11), ji(z, D, "D", 0, 18), ji(z, mid(A, B), "8", -6, -9), ji(z, mid(A, C), "4", 13, 8)); };

/* 正弦定理の証明：同じ弧に対する角。左は A が鋭角、右は鈍角 */
const zuSeigen = z => { const r = 60, one = (cx, a, s) => { const O = [cx, 84], at = d => [O[0] + r * Math.cos(d * RAD), O[1] - r * Math.sin(d * RAD)], B = at(215), C = at(325), D = at(35), A = at(a), up = a < 180; return [z.circle(O[0], O[1], r), z.poly([B, C, D], "area none"), z.chain([B, A, C]), sen(z, B, C), sen(z, B, D, "main"), sen(z, D, C, "main"), migi(z, C, B, D), kaku(z, A, B, C, 13), kaku(z, D, B, C, 17), z.dot(...O), ji(z, A, "A", up ? -4 : 0, up ? -7 : 18), ji(z, B, "B", -11, 9), ji(z, C, "C", 11, 9), ji(z, D, "D", 12, 0), ji(z, mid(B, C), "*a*", 0, up ? 16 : -6), z.text(cx, 182, s)]; }; return z.svg(326, 190, one(80, 112, "A が鋭角"), one(244, 270, "A が鈍角")); };
/* 空間図形の例題：O から底面に垂線をひいた四面体 */
const zuShimen = z => { const f = (X, Y, Z) => [30 + 43 * X - 26 * Y, 126 - 20 * Y - 38 * Z], A = f(0, 0, 0), B = f(2, -2 * Math.sqrt(3), 0), C = f(5, 0, 0), h = [2.5, -Math.sqrt(3) / 2], H = f(...h, 0), O = f(...h, 3); return z.svg(272, 222, z.poly([A, H, O], "area none"), sen(z, A, C, "thin dash"), z.chain([A, B, C, O, A], "bold"), sen(z, O, B), sen(z, O, H, "main dash"), sen(z, A, H, "main dash"), migi(z, H, O, A, 9), ji(z, O, "O", 0, -8), ji(z, A, "A", -11, 6), ji(z, B, "B", 2, 19), ji(z, C, "C", 12, 6), ji(z, H, "H", 0, 18), ji(z, mid(O, A), "4", -11, -3), ji(z, mid(A, B), "4", -9, 11), ji(z, f(4.25, 0, 0), "5", 0, -5)); };

/* 「はじめて」の動かない図 */
const yumi = (z, x, y, r, a, b, c = "thin") => z.chain(Array.from({ length: 31 }, (_, i) => { const t = (a + (b - a) * i / 30) * Math.PI / 180; return [x + r * Math.cos(t), y - r * Math.sin(t)]; }), c);
const zuHanbun = z => z.svg(316, 158, z.poly([[20, 136], [90, 136], [90, 14.8]], "area none"), z.line(90, 14.8, 160, 136, "thin dash"), z.line(90, 136, 160, 136, "thin dash"), z.chain([[20, 136], [90, 136], [90, 14.8], [20, 136]], "bold"), migi(z, [90, 136], [20, 136], [90, 14.8]), z.text(43, 82, "2", "end"), z.text(55, 153, "1"), z.text(97, 92, "√3", "start"), z.text(45, 130, "60°"), z.text(78, 74, "30°"), z.poly([[208, 136], [292, 136], [292, 52]], "area none"), z.chain([[208, 136], [208, 52], [292, 52]], "thin dash"), z.chain([[208, 136], [292, 136], [292, 52], [208, 136]], "bold"), migi(z, [292, 136], [208, 136], [292, 52]), z.text(240, 87, "√2", "end"), z.text(250, 153, "1"), z.text(300, 99, "1", "start"), z.text(241, 130, "45°"));
const zuHanen = z => { const one = (c, a, b) => [z.arrow(c - 68, 96, c + 72, 96, "thin"), z.line(c, 96, c, 28, "thin"), yumi(z, c, 96, 56, 0, 180, ""), yumi(z, c, 96, 56, a, b, "main")]; return z.svg(326, 134, one(82, 30, 150), z.line(20, 68, 146, 68, "dash"), z.dot(82 + 48.5, 68, true), z.dot(82 - 48.5, 68, true), z.text(137, 62, "30°", "start"), z.text(29, 62, "150°", "end"), z.text(86, 84, "1/2", "start"), z.text(82, 130, "sin *θ* > 1/2"), one(246, 0, 60), z.line(274, 104, 274, 26, "dash"), z.dot(274, 47.5, true), z.dot(302, 96), z.text(282, 44, "60°", "start"), z.text(316, 114, "0°"), z.text(270, 114, "1/2"), z.text(222, 130, "cos *θ* > 1/2")); };
const zuYogen = z => { const A = [38, 148], B = [218, 148], C = [112, 42], H = [112, 148]; return z.svg(280, 174, z.arrow(18, 148, 262, 148, "thin"), z.arrow(38, 166, 38, 18, "thin"), z.text(268, 153, "*x*", "start"), z.text(38, 12, "*y*"), z.poly([A, B, C], "area none"), z.chain([A, B, C, A], "bold"), z.line(...C, ...H, "thin dash"), migi(z, H, B, C), yumi(z, 38, 148, 22, 0, 55), z.dot(...C), z.text(29, 163, "A"), z.text(218, 166, "B(*c*, 0)"), z.text(112, 32, "C(*b* cos *A*, *b* sin *A*)", "start"), z.text(67, 90, "*b*", "end"), z.text(173, 90, "*a*", "start"), z.text(134, 166, "*c*")); };
const zuNaisetsu = z => { const A = [100, 22], B = [28, 160], C = [262, 160], d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), a = d(B, C), b = d(C, A), c = d(A, B), I = [0, 1].map(i => (a * A[i] + b * B[i] + c * C[i]) / (a + b + c)), r = 160 - I[1]; return z.svg(290, 184, z.poly([I, B, C], "area none"), z.circle(...I, r, "main"), z.chain([A, B, C, A], "bold"), [A, B, C].map(p => z.line(...I, ...p)), z.line(...I, I[0], 160, "main"), migi(z, [I[0], 160], C, I), z.dot(...I), z.text(100, 15, "A"), z.text(16, 168, "B"), z.text(274, 168, "C"), z.text(145, 179, "*a*"), z.text(192, 86, "*b*", "start"), z.text(56, 88, "*c*", "end"), z.text(I[0] + 7, 140, "*r*", "start")); };
const zuToridasu = z => { const A = [84, 20], B = [16, 118], C = [96, 160], D = [154, 108], M = [125, 134], a = [208, 128], b = [296, 128], m = [252, 66]; return z.svg(316, 180, z.poly([A, B, M], "area none"), z.chain([A, B, C, D, A, C], "bold"), z.line(...B, ...D, "thin dash"), z.line(...A, ...M, "main"), z.line(...B, ...M, "main dash"), z.dot(...M), z.text(84, 14, "A"), z.text(8, 126, "B"), z.text(96, 175, "C"), z.text(164, 113, "D"), z.text(131, 150, "M", "start"), z.poly([a, b, m], "area none"), z.chain([a, m, b], "main"), z.line(...a, ...b, "bold"), z.text(200, 142, "A"), z.text(304, 142, "B"), z.text(252, 58, "M"), z.text(224, 94, "√3", "end"), z.text(281, 94, "√3", "start"), z.text(252, 145, "2")); };
MICHI.add({
  sub: "sugaku", id: "keiryou", name: "図形と計量", course: "数学I", order: 40, need: ["suushiki", "nijikansuu"],
  goal: "三角比を鈍角まで使い、正弦定理と余弦定理を選んで、平面や空間の図形の長さ、角、面積、体積を求められる。",

  lesson: [
    { name: "角から長さの比が決まる", fig: "keiryouHi", figAt: 4,
      body: [
        R`木の根もとから 10 m 離れて立ち、木のてっぺんを見上げると、水平から $35^\circ$ の向きに見えました。木に登らずに、高さを求めてみます。`,
        R`1 つの角が $35^\circ$ の直角三角形は、どれも残りの角が $55^\circ$ になり、同じ形（相似）です。だから、大きさが違っても、辺の長さの比は変わりません。角を決めると、比が決まります。図の三角形で確かめてください。`,
        R`$\angle\mathrm C=90^\circ$ の直角三角形 ABC で、角 A の大きさを $\theta$（シータ）とします。直角に向かい合う辺 AB が**斜辺**です。角 A に向かい合う辺 BC をここでは**高さ**、角 A と直角にはさまれた辺 AC を**底辺**と呼びます。三角形が傾いていても、どの角から見るかで決めます。`,
        R`高さ÷斜辺を $\sin\theta$（サイン、**正弦**）、底辺÷斜辺を $\cos\theta$（コサイン、**余弦**）、高さ÷底辺を $\tan\theta$（タンジェント、**正接**）といいます。まとめて**三角比**といいます。`,
        R`1 辺が 2 の正三角形を、頂点から向かいの辺に下ろした垂線で半分に切ります。できる直角三角形は、斜辺が 2、短い辺が 1 です。残りの辺は、三平方の定理で $\sqrt{2^2-1^2}=\sqrt3$ です。だから $\sin30^\circ=\dfrac12,\ \cos30^\circ=\dfrac{\sqrt3}2,\ \tan30^\circ=\dfrac1{\sqrt3}$ です。$60^\circ$ から見ると高さと底辺が入れかわり、$\sin60^\circ=\dfrac{\sqrt3}2,\ \cos60^\circ=\dfrac12,\ \tan60^\circ=\sqrt3$ です。`,
        R`1 辺が 1 の正方形を対角線で切ると、角が $45^\circ$、斜辺が $\sqrt{1^2+1^2}=\sqrt2$ の直角三角形になります。だから $\sin45^\circ=\cos45^\circ=\dfrac1{\sqrt2},\ \tan45^\circ=1$ です。ほかの角の値は、三角比の表で調べます。`,
        { t: "左は 1 辺 2 の正三角形を半分にした直角三角形。角は 60° と 30°、辺は 2、1、√3。右は 1 辺 1 の正方形を対角線で切った直角三角形。角は 45°、斜辺は √2", draw: zuHanbun },
        R`比の式は、長さを求める式に直して使います。高さ＝斜辺 $\times\sin\theta$、底辺＝斜辺 $\times\cos\theta$、高さ＝底辺 $\times\tan\theta$ です。木の高さは、目の高さから上が $10\times\tan35^\circ=10\times0.7002=7.002$、つまり約 7.0 m です。これに目の高さを足します。` ],
      ex: { q: R`$\angle\mathrm C=90^\circ$ の直角三角形 ABC で、$\mathrm{AB}=5,\ \mathrm{BC}=3$ である。$\sin A,\ \cos A,\ \tan A$ の値を求めよ。`,
        steps: [
          [R`$\mathrm{AC}=\sqrt{5^2-3^2}=4$`, "中学で習った三平方の定理（斜辺の 2 乗は、残りの 2 辺の 2 乗の和）で、残りの辺を出します。"],
          ["斜辺は 5、高さは 3、底辺は 4", "角 A から見ます。向かい合う BC が高さ、直角とのあいだの AC が底辺です。"],
          [R`$\sin A=\dfrac35,\ \cos A=\dfrac45,\ \tan A=\dfrac34$`, R`$\sin A$ は、角 A の大きさの正弦という意味です。`] ],
        a: R`$\sin A=\dfrac35,\ \cos A=\dfrac45,\ \tan A=\dfrac34$` },
      check: { type: "num", q: R`水平面と $20^\circ$ の角をなす、まっすぐな坂道がある。坂道に沿って 50 m 登ると、何 m 高くなるか。$\sin20^\circ=0.3420,\ \cos20^\circ=0.9397,\ \tan20^\circ=0.3640$ とし、四捨五入して小数第 1 位まで求めよ。`, ans: 17.1, tol: .002, unit: "m", to: 0,
        traps: [[18.2, R`$\tan20^\circ$ をかけています。50 m は坂道に沿った長さなので斜辺です。底辺ではありません。`], [47.0, R`$\cos20^\circ$ をかけています。これは、水平に進んだ長さです。`]],
        after: R`50 m は斜辺、求めるのは高さなので、$50\times\sin20^\circ=50\times0.3420=17.1$ です。` } },

    { name: "鈍角まで広げる", fig: "keiryouEn", figAt: 4,
      body: [
        R`三角形には $120^\circ$ のような**鈍角**（$90^\circ$ より大きく $180^\circ$ より小さい角）もあります。直角三角形の中に鈍角は作れないので、座標を使って決め直します。`,
        R`原点 O を中心とする半径 1 の円の、上半分をかきます。$x$ 軸の正の向きから反時計回りに角 $\theta$ をとり、円の上の点を P$(x,\ y)$ とします。$\cos\theta=x,\ \sin\theta=y,\ \tan\theta=\dfrac yx$ と決めます。`,
        R`**鋭角**（$90^\circ$ より小さい角）なら、斜辺が 1 の直角三角形の底辺と高さなので、前の節の値と同じです。鈍角では P が左側に来るので、$\cos\theta$ と $\tan\theta$ が負になり、$\sin\theta$ は正のままです。`,
        R`$\theta=120^\circ$ なら、P は $60^\circ$ の点を $y$ 軸で折り返した $\left(-\dfrac12,\ \dfrac{\sqrt3}2\right)$ です。$\sin120^\circ=\dfrac{\sqrt3}2,\ \cos120^\circ=-\dfrac12,\ \tan120^\circ=-\sqrt3$ となります。`,
        R`同じ折り返しで、$\sin(180^\circ-\theta)=\sin\theta,\ \cos(180^\circ-\theta)=-\cos\theta$ です。$\theta\ne90^\circ$ なら $\tan(180^\circ-\theta)=-\tan\theta$ です。`,
        R`P が端に来る角の値は、座標を読みます。$\sin0^\circ=0,\ \cos0^\circ=1$、$\sin90^\circ=1,\ \cos90^\circ=0$、$\sin180^\circ=0,\ \cos180^\circ=-1$ です。$\theta=90^\circ$ では $x=0$ なので、$\tan90^\circ$ はありません。`,
        R`直角三角形の 2 つの鋭角は $\theta$ と $90^\circ-\theta$ です。どちらから見るかで底辺と高さが入れかわるので、$\sin(90^\circ-\theta)=\cos\theta,\ \cos(90^\circ-\theta)=\sin\theta$ です。$\tan(90^\circ-\theta)=\dfrac1{\tan\theta}$ も成り立ちます。` ],
      ex: { q: R`$\sin155^\circ,\ \cos155^\circ,\ \cos115^\circ$ を、それぞれ $45^\circ$ 以下の角の三角比で表せ。`,
        steps: [
          [R`$\sin155^\circ=\sin(180^\circ-25^\circ)=\sin25^\circ$`, R`$y$ 軸で折り返しても、高さは同じです。`],
          [R`$\cos155^\circ=-\cos25^\circ$`, R`横の位置は、符号が変わります。$155^\circ$ は鈍角なので、負になることとも合います。`],
          [R`$\cos115^\circ=-\cos65^\circ$`, R`まず鋭角に直します。$65^\circ$ はまだ $45^\circ$ より大きい角です。`],
          [R`$\cos65^\circ=\cos(90^\circ-25^\circ)=\sin25^\circ$`, R`$90^\circ-\theta$ の式で、$\cos$ が $\sin$ に変わります。`],
          [R`$\cos115^\circ=-\sin25^\circ$`, "前の 2 行をつなげます。"] ],
        a: R`$\sin155^\circ=\sin25^\circ,\ \cos155^\circ=-\cos25^\circ,\ \cos115^\circ=-\sin25^\circ$` },
      check: { type: "num", q: R`$\sin150^\circ+\cos120^\circ+\tan135^\circ$ の値を求めよ。`, ans: -1, tol: 0, to: 1,
        traps: [[2, R`$\cos120^\circ$ と $\tan135^\circ$ を正の値にしています。鈍角では P が左側にあるので、$\cos$ と $\tan$ は負です。`], [0, R`$\cos120^\circ$ を $\dfrac12$ としています。鈍角では P が左側にあるので、$\cos$ は負です。`], [1, R`$\tan135^\circ$ を 1 としています。鈍角では $\dfrac yx$ の $x$ が負なので、$\tan$ は負です。`], [-2, R`$\sin150^\circ$ まで負にしています。鈍角でも P は $x$ 軸より上にあるので、$\sin$ は正です。`]],
        after: R`$\sin150^\circ=\sin30^\circ=\dfrac12,\ \cos120^\circ=-\cos60^\circ=-\dfrac12,\ \tan135^\circ=-\tan45^\circ=-1$ なので、和は $-1$ です。` } },

    { name: "1 つの値から残りを出す",
      body: [
        R`P$(\cos\theta,\ \sin\theta)$ は、原点からの距離が 1 の点です。三平方の定理から $\sin^2\theta+\cos^2\theta=1$ となります。$\sin^2\theta$ は $(\sin\theta)^2$ のことです。`,
        R`$\tan\theta=\dfrac yx$ なので、$\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ です。$\theta\ne90^\circ$ のとき、1 つめの式の両辺を $\cos^2\theta$ で割ると、$1+\tan^2\theta=\dfrac1{\cos^2\theta}$ となります。この 3 つを、三角比の**相互関係**といいます。`,
        R`3 つの式があれば、1 つの値から残りの 2 つを出せます。ただし、2 乗から戻すときに、正と負の候補が出ます。どちらになるかは、角が鋭角か鈍角かで決めます。`,
        R`$\sin\theta=\dfrac13$ なら $\cos^2\theta=1-\dfrac19=\dfrac89$ です。$\theta$ が鋭角なら $\cos\theta=\dfrac{2\sqrt2}3$、鈍角なら $\cos\theta=-\dfrac{2\sqrt2}3$ です。$\sin$ の値だけでは、どちらか決まりません。`,
        R`$\cos\theta$ や $\tan\theta$ がわかっているときは、その符号で鋭角か鈍角かがわかります。$0^\circ\le\theta\le180^\circ$ なら $\sin\theta$ は 0 以上なので、$\cos\theta$ から $\sin\theta$ は 1 つに決まります。`,
        R`$\sin\theta+\cos\theta$ の値がわかるときは、2 乗します。$(\sin\theta+\cos\theta)^2=1+2\sin\theta\cos\theta$ から、積 $\sin\theta\cos\theta$ が出ます。` ],
      ex: { q: R`$0^\circ\le\theta\le180^\circ$ で、$\tan\theta=-2$ である。$\cos\theta$ と $\sin\theta$ の値を求めよ。`,
        steps: [
          [R`$\dfrac1{\cos^2\theta}=1+(-2)^2=5$`, R`$\tan$ と $\cos$ だけの式 $1+\tan^2\theta=\dfrac1{\cos^2\theta}$ を使います。`],
          [R`$\cos^2\theta=\dfrac15$`, "両辺の逆数をとります。"],
          [R`$\cos\theta=-\dfrac1{\sqrt5}=-\dfrac{\sqrt5}5$`, R`$\tan\theta<0$ なので $\theta$ は鈍角です。だから $\cos\theta$ は負です。`],
          [R`$\sin\theta=\tan\theta\cos\theta=\dfrac{2\sqrt5}5$`, R`$\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ の分母を払った式です。正になったので、鈍角の $\sin$ と合います。`] ],
        a: R`$\cos\theta=-\dfrac{\sqrt5}5,\ \sin\theta=\dfrac{2\sqrt5}5$` },
      check: { type: "choice", q: R`$0^\circ\le\theta\le180^\circ$ で、$\sin\theta=\dfrac45$ である。$\cos\theta$ の値について正しいものはどれか。`, to: 2, opts: [
        { t: R`$\dfrac35$ または $-\dfrac35$`, ok: true, why: R`$\cos^2\theta=1-\dfrac{16}{25}=\dfrac9{25}$ です。高さが $\dfrac45$ の点は、円の右側と左側に 1 つずつあります。` },
        { t: R`$\dfrac35$ だけ`, why: R`$\theta$ が鈍角の場合を落としています。角の範囲は $180^\circ$ までです。` },
        { t: R`$-\dfrac35$ だけ`, why: R`$\theta$ が鋭角の場合を落としています。$\sin\theta$ は、鋭角でも鈍角でも正です。` },
        { t: R`$\dfrac15$ だけ`, why: R`$\cos\theta$ を $1-\sin\theta$ で計算しています。足して 1 になるのは、2 乗どうしです。` } ] } },

    { name: "三角比の方程式と不等式",
      body: [
        R`$0^\circ\le\theta\le180^\circ$ で $\sin\theta=\dfrac12$ となる角を探します。$\sin$ は円の上の点の高さなので、半円の上で高さが $\dfrac12$ の点を見ます。左右に 2 つあり、$\theta=30^\circ,\ 150^\circ$ です。`,
        R`$\cos\theta=-\dfrac{\sqrt3}2$ なら、横の位置が $-\dfrac{\sqrt3}2$ の点です。上半分には 1 つしかないので、$\theta=150^\circ$ だけです。この範囲では、$\cos$ の値を決めると角が 1 つに決まります。`,
        R`$\tan\theta$ は原点と P を結ぶ直線の傾きです。$\tan\theta=-1$ なら、傾きが $-1$ の直線と半円の交点を見て、$\theta=135^\circ$ です。`,
        R`不等式も同じ図で読みます。$\sin\theta>\dfrac12$ は、高さが $\dfrac12$ より上の部分なので $30^\circ<\theta<150^\circ$ です。`,
        R`$\cos$ の不等式は、向きに注意します。$\cos\theta>\dfrac12$ は、横の位置が $\dfrac12$ より右の部分です。角が大きいほど P は左にあって $\cos$ は小さいので、答えは $0^\circ\le\theta<60^\circ$ です。`,
        { t: "半径 1 の半円が 2 つ。左は高さ 1/2 の横線が 30° と 150° の点で半円と交わり、その上の弧が太い。右は横の位置 1/2 の縦線が 60° の点で交わり、その右の弧が太い", draw: zuHanen },
        R`$\sin^2\theta$ と $\cos\theta$ が混ざった式は、$\sin^2\theta=1-\cos^2\theta$ で $\cos\theta$ だけにそろえます。$\cos\theta=t$ とおくと、2 次方程式や 2 次不等式になります。P は半円の上にあるので、$-1\le\cos\theta\le1,\ 0\le\sin\theta\le1$ です。この範囲に入らない $t$ は捨てます。` ],
      ex: { q: R`$0^\circ\le\theta\le180^\circ$ のとき、方程式 $2\sin^2\theta=3\cos\theta$ を解け。`,
        steps: [
          [R`$2(1-\cos^2\theta)=3\cos\theta$`, R`$\cos\theta$ は 2 乗になっていないので、そのまま残します。2 乗のほうの $\sin^2\theta$ を書きかえます。`],
          [R`$2t^2+3t-2=0\ \ (t=\cos\theta)$`, R`移項して整理します。$-1\le t\le1$ です。`],
          [R`$(2t-1)(t+2)=0$ より $t=\dfrac12,\ -2$`, "因数分解します。"],
          [R`$t=\dfrac12$`, R`$t=-2$ は $-1\le t\le1$ に入らないので捨てます。`],
          [R`$\theta=60^\circ$`, R`半円で、横の位置が $\dfrac12$ の点です。$2\sin^260^\circ=\dfrac32,\ 3\cos60^\circ=\dfrac32$ で合っています。`] ],
        a: R`$\theta=60^\circ$` },
      check: { type: "choice", q: R`$0^\circ\le\theta\le180^\circ$ のとき、不等式 $\sin\theta<\dfrac12$ の解はどれか。`, to: 3, opts: [
        { t: R`$0^\circ\le\theta<30^\circ,\ 150^\circ<\theta\le180^\circ$`, ok: true, why: R`高さが $\dfrac12$ より低い部分は、半円の右の端と左の端の 2 か所です。` },
        { t: R`$0^\circ\le\theta<30^\circ$`, why: R`左の端の部分を落としています。$\theta=170^\circ$ でも $\sin\theta=\sin10^\circ$ で、$\dfrac12$ より小さくなります。` },
        { t: R`$30^\circ<\theta<150^\circ$`, why: R`高さが $\dfrac12$ より高い部分です。不等号の向きが逆です。` },
        { t: R`$150^\circ<\theta\le180^\circ$`, why: R`右の端の部分を落としています。$\theta=0^\circ$ のとき $\sin\theta=0$ で、不等式をみたします。` } ] } },

    { name: "正弦定理",
      body: [
        R`三角形 ABC で、角 A, B, C の大きさを $A,\ B,\ C$、向かい合う辺 BC, CA, AB の長さを $a,\ b,\ c$ と書きます。3 つの頂点を通る円を**外接円**といい、その半径を $R$ とします。`,
        { t: "同じ大きさの外接円が 2 つ並んでいる。どちらも、下のほうに辺 BC、B から中心を通って円の反対側の D まで直径 BD があり、三角形 BCD は C が直角。左は A が円の上のほうにあって角 A が鋭角。右は A が辺 BC の下の弧の上にあって角 A が鈍角", cap: "外接円と直径 BD", draw: zuSeigen },
        R`左の図のように $A$ が鋭角のとき、外接円に直径 BD をひきます。中学で習った円周角の定理を使います。A と D は辺 BC の同じ側にあるので、同じ弧 BC に対する円周角が等しく、$\angle\mathrm{BDC}=A$ です。直径に対する円周角は $90^\circ$ なので、三角形 BCD は斜辺が $2R$ の直角三角形です。だから $a=2R\sin A$ です。`,
        R`右の図のように $A$ が鈍角のときは、A と D が辺 BC の反対側に来ます。**円に内接する四角形**（4 つの頂点がみな円の上にある四角形）では、向かい合う角の和が $180^\circ$ です。2 つの角に対する中心角を合わせると 1 周の $360^\circ$ で、円周角は中心角の半分だからです。`,
        R`すると $\angle\mathrm{BDC}=180^\circ-A$ です。$\sin(180^\circ-A)=\sin A$ なので、やはり $a=2R\sin A$ です。$A=90^\circ$ なら $a$ が直径で、$\sin90^\circ=1$ と合います。`,
        R`$b$ と $c$ でも同じなので、$\dfrac a{\sin A}=\dfrac b{\sin B}=\dfrac c{\sin C}=2R$ となります。これが**正弦定理**です。右端は半径でなく直径です。`,
        R`使うのは、向かい合う辺と角の組が 1 つわかっているときです。もう 1 つの角がわかれば辺が、もう 1 つの辺がわかればその向かいの $\sin$ が出ます。$a:b:c=\sin A:\sin B:\sin C$ という形でも使います。`,
        R`注意が要るのは、$\sin$ から角を出すときです。$\sin B=\dfrac12$ なら、$B=30^\circ$ と $150^\circ$ の 2 つが候補です。$A+B$ が $180^\circ$ より小さいかを見て、残せるものだけを残します。` ],
      ex: { q: R`三角形 ABC で、$a=2,\ A=45^\circ,\ B=60^\circ$ である。$b$ と、外接円の半径 $R$ を求めよ。`,
        steps: [
          [R`$\dfrac2{\sin45^\circ}=\dfrac b{\sin60^\circ}$`, R`$a$ と $A$ の組がわかっているので、正弦定理を使います。`],
          [R`$b=2\times\dfrac{\sqrt3}2\div\dfrac1{\sqrt2}=\sqrt6$`, R`両辺に $\sin60^\circ$ をかけます。`],
          [R`$2R=\dfrac2{\sin45^\circ}=2\sqrt2$`, R`正弦定理の値は、直径 $2R$ です。`],
          [R`$R=\sqrt2$`, R`最後に 2 で割ります。$b=\sqrt6$ は約 2.45 で $a=2$ より長く、$B>A$ と合います。`] ],
        a: R`$b=\sqrt6,\ R=\sqrt2$` },
      check: { type: "choice", q: R`半径 6 の円に内接する三角形 ABC で、$\mathrm{BC}=6$ である。$\angle\mathrm A$ の大きさとして考えられるものをすべて挙げているのはどれか。`, to: 4, opts: [
        { t: R`$30^\circ$ と $150^\circ$`, ok: true, why: R`$\dfrac6{\sin A}=12$ より $\sin A=\dfrac12$ です。A が BC から見て円の中心と同じ側にあれば $30^\circ$、反対側にあれば $150^\circ$ です。` },
        { t: R`$30^\circ$ だけ`, why: R`$\sin A=\dfrac12$ から、鋭角だけを選んでいます。A が短いほうの弧の上にあると、鈍角になります。` },
        { t: R`$60^\circ$ と $120^\circ$`, why: R`円の中心と B, C が作る正三角形の角 $60^\circ$ を使っています。円周角は、中心角の半分です。` },
        { t: R`$90^\circ$ だけ`, why: R`正弦定理の右端を $R$ として、$\sin A=1$ としています。右端は $2R$ です。` } ] } },

    { name: "余弦定理",
      body: [
        R`2 辺が 5 と 8 で、そのあいだの角が $60^\circ$ の三角形があります。残りの辺の長さは決まるはずですが、向かい合う辺と角の組がないので、正弦定理は使えません。`,
        R`そこで座標に置きます。A を原点、B を $(c,\ 0)$ とすると、C は A から距離 $b$、角 $A$ の向きにあるので $(b\cos A,\ b\sin A)$ です。$A$ が鈍角でも、この書き方のままで C は左側に来ます。`,
        { t: "A を原点、B を x 軸の上の (c, 0) に置いた三角形 ABC。C は A から距離 b の所にあり、座標は (b cos A, b sin A)。辺 BC の長さが a", draw: zuYogen },
        R`B と C の距離の 2 乗を三平方の定理で出すと、$a^2=(b\cos A-c)^2+(b\sin A)^2$ です。展開して $\sin^2A+\cos^2A=1$ を使うと、$a^2=b^2+c^2-2bc\cos A$ となります。これが**余弦定理**です。$b^2,\ c^2$ についても、文字を入れかえた式が成り立ちます。`,
        R`はじめの例では、$25+64-2\cdot5\cdot8\cdot\dfrac12=49$ なので、残りの辺は 7 です。`,
        R`$A=90^\circ$ なら $\cos A=0$ で、三平方の定理になります。$-2bc\cos A$ は、直角からのずれを直す項です。$A$ が鈍角なら $\cos A$ が負なので、この項は足し算になり、$a$ は長くなります。`,
        R`3 辺がわかっているときは、角について解いた $\cos A=\dfrac{b^2+c^2-a^2}{2bc}$ を使います。引くのは、求める角に向かい合う辺の 2 乗です。`,
        R`分母は正なので、$\cos A$ の符号は $b^2+c^2-a^2$ で決まります。$a^2<b^2+c^2$ なら $A$ は鋭角、$a^2=b^2+c^2$ なら直角、$a^2>b^2+c^2$ なら鈍角です。`,
        R`3 つの角がみな鋭角の三角形を**鋭角三角形**、鈍角がある三角形を**鈍角三角形**といいます。いちばん長い辺に向かい合う角がいちばん大きいので、その角だけを調べればわかります。` ],
      ex: { q: R`三角形 ABC で、$a=7,\ b=3,\ c=5$ である。$A$ を求めよ。また、$b=3,\ c=5$ のまま $A=60^\circ$ に変えたときの $a$ を求めよ。`,
        steps: [
          [R`$\cos A=\dfrac{3^2+5^2-7^2}{2\cdot3\cdot5}=\dfrac{-15}{30}=-\dfrac12$`, R`3 辺から角を出す形です。引くのは、角 A に向かい合う $a=7$ の 2 乗です。`],
          [R`$A=120^\circ$`, R`$\cos$ の値からは、角が 1 つに決まります。`],
          [R`$a^2=3^2+5^2-2\cdot3\cdot5\cos60^\circ=19$`, R`2 辺と、そのあいだの角がわかっている形です。$34-15=19$ と計算します。`],
          [R`$a=\sqrt{19}$`, R`長さなので正の値です。$A$ が小さくなり、$a$ は 7 より短くなりました。`] ],
        a: R`$A=120^\circ$。$A=60^\circ$ のとき $a=\sqrt{19}$` },
      check: { type: "expr", q: R`三角形 ABC で、$\mathrm{AB}=2,\ \mathrm{AC}=\sqrt3,\ \angle\mathrm A=150^\circ$ である。BC の長さを求めよ。`, ans: "sqrt(13)", to: 5,
        traps: [["1", R`$\cos150^\circ$ を $+\dfrac{\sqrt3}2$ としています。鈍角の余弦は負なので、最後の項は足し算になります。`], ["13", R`$\mathrm{BC}^2$ の値です。長さは、その正の平方根です。`], ["sqrt(10)", R`最後の項の 2 を落としています。引くのは $2bc\cos A$ です。`]],
        after: R`$\mathrm{BC}^2=4+3-2\cdot2\cdot\sqrt3\cdot\left(-\dfrac{\sqrt3}2\right)=7+6=13$ です。` } },

    { name: "三角形がいくつできるか", fig: "keiryouKosuu", figAt: 3,
      body: [
        R`3 辺を決めたときは、いちばん長い辺が、残りの 2 辺の和より短くなければ三角形になりません。2, 3, 6 では、2 と 3 の辺が届きません。長さに文字が入るときは、この条件を先に調べます。`,
        R`2 辺と、あいだに**ない** 1 つの角を決めたときは、三角形が 1 つに決まるとは限りません。図では、AB と角 A を決め、B を中心に半径 BC の円をかいています。円が、A から右へのびる半直線と交わる所が C です。`,
        R`B から直線 AC に下ろした垂線を BH とします。$A$ が鋭角のとき、BC が $\mathrm{BH}=\mathrm{AB}\sin A$ より短いと届かず 0 個、等しいと 1 個です。BH より長く AB より短いと 2 個、AB 以上なら 1 個です。$A$ が直角か鈍角なら、BC が AB より長いときに 1 個、それ以外は 0 個です。`,
        R`計算では、残りの辺を $x$ とおいて余弦定理を書くと、$x$ の 2 次方程式になります。異なる正の解の個数が、三角形の個数です。`,
        R`辺と角の混ざった式から三角形の形を調べるときは、$\sin A=\dfrac a{2R},\ \cos C=\dfrac{a^2+b^2-c^2}{2ab}$ などを使って、辺だけの式に直します。`,
        R`たとえば $b=2a\cos C$ なら、$b=\dfrac{a^2+b^2-c^2}b$ です。分母を払うと $a^2=c^2$ となり、$a=c$ の二等辺三角形とわかります。途中で $(a^2-b^2)\times\cdots=0$ の形になったら、$a^2-b^2$ で割らずに、0 になる場合も答えに残します。` ],
      ex: { q: R`三角形 ABC で、$\mathrm{AB}=2\sqrt3,\ \mathrm{BC}=2,\ \angle\mathrm A=30^\circ$ である。CA の長さと、$\angle\mathrm C$ の大きさを求めよ。`,
        steps: [
          [R`$2^2=(2\sqrt3)^2+x^2-2\cdot2\sqrt3\cdot x\cos30^\circ$`, R`$\mathrm{CA}=x$ とおき、角 A を使って余弦定理を書きます。左辺は、角 A に向かい合う BC の 2 乗です。`],
          [R`$x^2-6x+8=0$ より $x=2,\ 4$`, R`どちらも正なので、三角形は 2 つできます。$\mathrm{BH}=2\sqrt3\sin30^\circ=\sqrt3$ で、$\sqrt3<2<2\sqrt3$ とも合います。`],
          [R`$x=2$ のとき $\cos C=\dfrac{4+4-12}{2\cdot2\cdot2}=-\dfrac12$`, R`角 C をはさむのは CA と BC です。向かい合う AB の 2 乗を引きます。`],
          [R`$x=4$ のとき $\cos C=\dfrac{16+4-12}{2\cdot4\cdot2}=\dfrac12$`, R`同じ計算を $x=4$ で行います。`],
          [R`$x=2$ のとき $C=120^\circ$、$x=4$ のとき $C=60^\circ$`, R`正弦定理から $\sin C=\dfrac{\sqrt3}2$ を出し、2 つの角を考えても同じ結果になります。`] ],
        a: R`$\mathrm{CA}=2,\ \angle\mathrm C=120^\circ$ または $\mathrm{CA}=4,\ \angle\mathrm C=60^\circ$` },
      check: { type: "choice", q: R`$\mathrm{AB}=8,\ \mathrm{BC}=5,\ \angle\mathrm A=30^\circ$ をみたす三角形 ABC は何個できるか。合同なものは 1 個と数える。`, to: 6, opts: [
        { t: "2 個", ok: true, why: R`B から直線 AC までの距離は $8\sin30^\circ=4$ です。$4<5<8$ なので 2 個できます。` },
        { t: "1 個", why: R`正弦定理から $\sin C=\dfrac45$ です。角 C は鋭角と鈍角の 2 つあり、どちらも $A$ との和が $180^\circ$ より小さいので残ります。` },
        { t: "0 個", why: R`B から直線 AC までの距離は 4 です。BC はそれより長いので、届きます。` } ] } },

    { name: "面積、内接円、円に内接する四角形",
      body: [
        R`三角形 ABC で AB を底辺とみると、高さは余弦定理の節で置いた C の $y$ 座標、$b\sin A$ です。だから面積は $S=\dfrac12bc\sin A$ です。$A$ が鈍角でも、このまま使えます。`,
        R`3 辺だけがわかっているときは、余弦定理で $\cos A$、相互関係で $\sin A$、面積の順に出します。三角形の角の $\sin$ はいつも正なので、符号には迷いません。`,
        R`3 つの辺に接する円を**内接円**、その中心を**内心**といいます。内心と 3 つの頂点を結ぶと、内接円の半径 $r$ を高さとする 3 つの三角形に分かれます。だから $S=\dfrac12r(a+b+c)$ で、面積から $r$ が出ます。`,
        { t: "三角形 ABC と内接円。内心と 3 つの頂点を結ぶ線で 3 つの三角形に分かれ、内心から辺 BC に下ろした半径 r が、下の三角形の高さになっている", draw: zuNaisetsu },
        R`角 A の二等分線と BC の交点を D とすると、$\mathrm{BD}:\mathrm{DC}=\mathrm{AB}:\mathrm{AC}$ です。理由は「図形の性質」の単元で示します。AD の長さは、三角形 ABD と ACD の面積の和が、全体の面積になることから求めます。式は $\dfrac12bc\sin A=\dfrac12(b+c)\cdot\mathrm{AD}\sin\dfrac A2$ です。`,
        R`円に内接する四角形 ABCD では、対角線 AC をひいて 2 つの三角形に分けます。$B+D=180^\circ$ なので $\cos D=-\cos B,\ \sin D=\sin B$ です。$\mathrm{AC}^2$ を 2 通りに書くと、わからないものは $\cos B$ だけになります。` ],
      ex: { q: R`円に内接する四角形 ABCD で、$\mathrm{AB}=2,\ \mathrm{BC}=4,\ \mathrm{CD}=3,\ \mathrm{DA}=2$ である。AC の長さと、四角形の面積 $S$ を求めよ。`,
        steps: [
          [R`$\mathrm{AC}^2=2^2+4^2-2\cdot2\cdot4\cos B=20-16\cos B$`, "三角形 ABC で余弦定理を使います。"],
          [R`$\mathrm{AC}^2=3^2+2^2-2\cdot3\cdot2\cos D=13+12\cos B$`, R`三角形 ACD で使います。$\cos D=-\cos B$ なので、符号が変わります。`],
          [R`$20-16\cos B=13+12\cos B$ より $\cos B=\dfrac14$`, R`同じ $\mathrm{AC}^2$ を表す 2 つの式を等しいとおきます。`],
          [R`$\mathrm{AC}^2=20-16\cdot\dfrac14=16$ より $\mathrm{AC}=4$`, R`もう一方の式でも $13+3=16$ となり、合っています。`],
          [R`$\sin B=\sqrt{1-\dfrac1{16}}=\dfrac{\sqrt{15}}4$`, R`$\sin D$ も同じ値です。`],
          [R`$S=\dfrac12(2\cdot4+3\cdot2)\cdot\dfrac{\sqrt{15}}4=\dfrac{7\sqrt{15}}4$`, "2 つの三角形の面積を足します。"] ],
        a: R`$\mathrm{AC}=4,\ S=\dfrac{7\sqrt{15}}4$` },
      check: { type: "num", q: R`三角形 ABC で、$\mathrm{AB}=3,\ \mathrm{AC}=6,\ \angle\mathrm A=120^\circ$ である。$\angle\mathrm A$ の二等分線と辺 BC の交点を D とするとき、AD の長さを求めよ。`, ans: 2, tol: 0, to: 7,
        traps: [[4.5, "AB と AC の平均をとっています。AD は、2 つの三角形の面積の和が全体の面積になることから求めます。"], [4, R`全体の面積の $\dfrac12$ を落としています。$\dfrac12\cdot3\cdot6\sin120^\circ$ です。`], [1, R`分けた 2 つの三角形の面積の $\dfrac12$ を落としています。`]],
        after: R`$\mathrm{AD}=x$ とおくと、$\dfrac12\cdot3\cdot6\sin120^\circ=\dfrac12\cdot3x\sin60^\circ+\dfrac12\cdot6x\sin60^\circ$ です。$\sin120^\circ=\sin60^\circ$ なので $18=9x$、$x=2$ です。` } },

    { name: "空間図形から三角形を取り出す",
      body: [
        R`空間図形の長さや角も、三角形で求めます。まず、求めたいものをふくむ三角形を 1 つ選び、それだけを平らな紙にかき直します。1 度の余弦定理に入れてよいのは、1 つの三角形の辺と角だけです。`,
        R`1 辺が 2 の正四面体 ABCD（4 つの面が正三角形の立体）で、CD の中点を M とし、$\angle\mathrm{AMB}$ を調べます。取り出すのは三角形 ABM です。$\mathrm{AM}=\mathrm{BM}=\sqrt3$ は面の正三角形の高さ、$\mathrm{AB}=2$ なので、$\cos\angle\mathrm{AMB}=\dfrac{3+3-4}{2\cdot\sqrt3\cdot\sqrt3}=\dfrac13$ です。`,
        { t: "左は正四面体 ABCD。CD の中点 M と A、B を結んだ三角形 ABM に色が付いている。右は、その三角形だけを平らにかき直した図で、AM と BM が √3、AB が 2", draw: zuToridasu },
        R`AM は面 ACD の上、BM は面 BCD の上にあります。違う面の線でも、端がつながって 1 つの三角形になれば使えます。反対に、AM, BC, CD のように 1 つの三角形にならない 3 本は、同じ余弦定理に入れられません。`,
        R`体積には高さが要ります。頂点 O から平面 ABC に垂線 OH を下ろすと、OH は、平面 ABC の上のどの直線とも垂直です。だから、OH と、H から平面 ABC の上の点へひいた線は、直角三角形を作ります。`,
        R`とくに $\mathrm{OA}=\mathrm{OB}=\mathrm{OC}$ なら、$\mathrm{HA}^2=\mathrm{OA}^2-\mathrm{OH}^2$ などから $\mathrm{HA}=\mathrm{HB}=\mathrm{HC}$ となります。H は、三角形 ABC の外接円の中心です。HA は外接円の半径なので、正弦定理で出ます。`,
        R`四面体の体積は $\dfrac13\times$ 底面積 $\times$ 高さです。どの面を底面にしても同じ値になるので、体積を先に出し、別の面を底面とみて高さを逆に求めることもできます。` ],
      ex: { q: R`四面体 OABC で、$\mathrm{OA}=\mathrm{OB}=\mathrm{OC}=4,\ \mathrm{AB}=4,\ \mathrm{AC}=5,\ \angle\mathrm{BAC}=60^\circ$ である。体積 $V$ を求めよ。`,
        fig: { t: "三角形 ABC を底面とし、O を上の頂点とする四面体。OA が 4、AB が 4、AC が 5。O から底面に下ろした垂線 OH と、線分 AH が破線でかいてある", draw: zuShimen },
        steps: [
          [R`三角形 ABC の面積は $\dfrac12\cdot4\cdot5\sin60^\circ=5\sqrt3$`, "2 辺とそのあいだの角がわかる三角形 ABC を底面にします。"],
          [R`$\mathrm{BC}^2=16+25-2\cdot4\cdot5\cdot\dfrac12=21$`, "外接円の半径を出す準備です。角 A に向かい合う BC を、余弦定理で求めます。"],
          [R`$2R=\dfrac{\sqrt{21}}{\sin60^\circ}=2\sqrt7$ より $R=\sqrt7$`, R`正弦定理です。$\sqrt{21}\times\dfrac2{\sqrt3}=2\sqrt7$ と計算します。`],
          [R`O から平面 ABC に垂線 OH を下ろすと $\mathrm{AH}=R=\sqrt7$`, R`$\mathrm{OA}=\mathrm{OB}=\mathrm{OC}$ なので、H は三角形 ABC の外接円の中心です。`],
          [R`$\mathrm{OH}=\sqrt{4^2-7}=3$`, "取り出すのは、直角三角形 OAH です。"],
          [R`$V=\dfrac13\cdot5\sqrt3\cdot3=5\sqrt3$`, "底面積と高さがそろいました。"] ],
        a: R`$V=5\sqrt3$` },
      check: { type: "digits", q: R`直方体 ABCD-EFGH で、$\mathrm{AB}=2,\ \mathrm{AD}=1,\ \mathrm{AE}=3$ である。三角形 BDE について、$\cos\angle\mathrm{BDE}=\dfrac{\sqrt{[ア]}}{[イウ]}$ であり、面積は $\dfrac{[エ]}{[オ]}$ である。分数は、それ以上約分できない形で、根号の中は最も小さい自然数にして答えよ。`, ans: { "ア": "2", "イウ": "10", "エ": "7", "オ": "2" }, to: 8,
        fig: { draw: zuHako, t: "直方体 ABCD-EFGH。AB が 2、AD が 1、AE が 3。頂点 B、D、E を結んだ三角形に色が付いている" },
        after: R`3 辺は、それぞれ直方体の面の対角線です。$\mathrm{BD}^2=4+1=5,\ \mathrm{DE}^2=1+9=10,\ \mathrm{BE}^2=4+9=13$ なので、$\cos\angle\mathrm{BDE}=\dfrac{5+10-13}{2\sqrt5\sqrt{10}}=\dfrac1{5\sqrt2}=\dfrac{\sqrt2}{10}$ です。$\sin\angle\mathrm{BDE}=\sqrt{1-\dfrac2{100}}=\dfrac{7\sqrt2}{10}$ で、面積は $\dfrac12\cdot5\sqrt2\cdot\dfrac{7\sqrt2}{10}=\dfrac72$ です。` } }
  ],

  points: [
    [R`半径 1 の円の上半分で、角 $\theta$ の点の座標が $(\cos\theta,\ \sin\theta)$`, R`$0^\circ$ から $180^\circ$ までの値と符号を決めるときに使います。鈍角では $\cos$ と $\tan$ が負、$\sin$ は正です。$\tan90^\circ$ はありません。`],
    [R`$\sin(180^\circ-\theta)=\sin\theta,\ \cos(180^\circ-\theta)=-\cos\theta$。$\sin(90^\circ-\theta)=\cos\theta,\ \cos(90^\circ-\theta)=\sin\theta$`, R`鈍角を鋭角に直すときや、円に内接する四角形で使います。$\sin$ と $\cos$ が入れかわるのは、$90^\circ$ から引くときだけです。`],
    [R`$\sin^2\theta+\cos^2\theta=1,\ \tan\theta=\dfrac{\sin\theta}{\cos\theta},\ 1+\tan^2\theta=\dfrac1{\cos^2\theta}$`, R`1 つの値から残りを出すときに使います。$\sin\theta$ だけがわかっているときは、$\cos\theta$ の符号が決まりません。鋭角か鈍角かを、ほかの条件で調べます。`],
    [R`正弦定理 $\dfrac a{\sin A}=\dfrac b{\sin B}=\dfrac c{\sin C}=2R$`, "向かい合う辺と角の組がわかるときと、外接円の半径を扱うときに使います。角を求めるときは、鋭角と鈍角の 2 つを調べます。"],
    [R`余弦定理 $a^2=b^2+c^2-2bc\cos A$、$\cos A=\dfrac{b^2+c^2-a^2}{2bc}$`, R`2 辺とあいだの角、または 3 辺がわかるときに使います。$A$ は、$b$ と $c$ のあいだの角でなければなりません。`],
    [R`AB と鋭角 A を決めたとき、三角形が 2 個できるのは $\mathrm{AB}\sin A<\mathrm{BC}<\mathrm{AB}$ のとき`, "2 辺と、あいだにない角を決めたときに調べます。3 辺を決めたときは、いちばん長い辺が残りの 2 辺の和より短いことを確かめます。"],
    [R`$S=\dfrac12bc\sin A=\dfrac12r(a+b+c)$`, R`面積、内接円の半径 $r$、角の二等分線の長さを求めるときに使います。円に内接する四角形は、対角線で 2 つの三角形に分けます。`],
    [R`$\mathrm{OA}=\mathrm{OB}=\mathrm{OC}$ のとき、O から平面 ABC に下ろした垂線の足は、三角形 ABC の外接円の中心`, "四面体の高さを出すときに使います。3 つの長さが等しくないときは使えません。"]
  ],

  basic: [
    { type: "choice", q: R`図の三角形 PQR で、$\angle\mathrm P=90^\circ,\ \mathrm{PQ}=\sqrt5,\ \mathrm{PR}=2,\ \mathrm{QR}=3$ である。$\sin Q$ の値は [ア]、$\tan R$ の値は [イ] である。[ア] と [イ] に入る値の組み合わせとして正しいものを 1 つ選べ。`, cols: ["ア", "イ"], to: 0,
      fig: { draw: zuHi, t: "辺 QR を下にした直角三角形 PQR。上の頂点 P が直角で、PQ が√5、PR が 2、QR が 3" },
      opts: [
        { t: [R`$\dfrac23$`, R`$\dfrac{\sqrt5}2$`], ok: true, why: R`斜辺は、直角に向かい合う QR です。角 Q に向かい合うのは PR なので $\sin Q=\dfrac23$、角 R に向かい合うのは PQ なので $\tan R=\dfrac{\sqrt5}2$ です。` },
        { t: [R`$\dfrac23$`, R`$\dfrac2{\sqrt5}$`] }, { t: [R`$\dfrac{\sqrt5}3$`, R`$\dfrac{\sqrt5}2$`] }, { t: [R`$\dfrac{\sqrt5}3$`, R`$\dfrac2{\sqrt5}$`] } ],
      traps: [["ア", R`$\dfrac{\sqrt5}3$`, R`$\cos Q$ の値です。$\sin Q$ の分子は、角 Q に向かい合う辺 PR です。`], ["イ", R`$\dfrac2{\sqrt5}$`, R`$\tan Q$ の値です。角 R から見ると、向かい合う PQ が分子になります。`]] },
    { type: "multi", q: R`$\cos140^\circ$ に等しいものをすべて選べ。`, to: 1, opts: [
      { t: R`$-\cos40^\circ$`, ok: true, why: R`$\cos(180^\circ-40^\circ)=-\cos40^\circ$ です。` },
      { t: R`$-\sin50^\circ$`, ok: true, why: R`$\cos40^\circ=\cos(90^\circ-50^\circ)=\sin50^\circ$ なので、$-\cos40^\circ=-\sin50^\circ$ です。` },
      { t: R`$\cos40^\circ$`, why: R`正の値です。$140^\circ$ は鈍角なので、$\cos140^\circ$ は負です。` },
      { t: R`$-\sin40^\circ$`, why: R`$180^\circ$ から引くとき、$\cos$ は $\cos$ のままです。$\sin$ に変わるのは $90^\circ$ から引くときです。` },
      { t: R`$\sin140^\circ$`, why: R`$\sin140^\circ=\sin40^\circ$ で、正の値です。` } ] },
    { type: "expr", q: R`$0^\circ\le\theta\le180^\circ$ で、$\tan\theta=-\sqrt2$ である。$\cos\theta$ の値を求めよ。`, ans: "-sqrt(3)/3", to: 2,
      traps: [["sqrt(3)/3", R`2 乗から戻すときに、正の値を選んでいます。$\tan\theta$ が負なので、$\theta$ は鈍角です。`], ["-sqrt(3)", R`$\dfrac1{\cos^2\theta}=3$ の逆数をとり忘れています。$\cos\theta$ は $-1$ より小さくなりません。`], ["1/3", R`$\cos^2\theta$ の値です。平方根をとり、符号を決めます。`]],
      after: R`$\dfrac1{\cos^2\theta}=1+(-\sqrt2)^2=3$ より $\cos^2\theta=\dfrac13$ です。$\theta$ は鈍角なので $\cos\theta=-\dfrac1{\sqrt3}=-\dfrac{\sqrt3}3$ です。` },
    { type: "expr", q: R`$0^\circ\le\theta\le180^\circ$ で、$\sin\theta+\cos\theta=\dfrac12$ である。$\sin\theta-\cos\theta$ の値を求めよ。`, ans: "sqrt(7)/2", to: 2,
      traps: [["-sqrt(7)/2", R`符号が逆です。$\sin\theta\cos\theta$ が負で $\sin\theta\ge0$ なので、$\cos\theta<0$ です。$\sin\theta-\cos\theta$ は正になります。`], ["7/4", R`$(\sin\theta-\cos\theta)^2$ の値です。平方根をとります。`], ["1/2", R`$(\sin\theta-\cos\theta)^2=1-2\sin\theta\cos\theta$ の引き算を、足し算にしています。`]],
      after: R`両辺を 2 乗すると $1+2\sin\theta\cos\theta=\dfrac14$ で、$2\sin\theta\cos\theta=-\dfrac34$ です。$(\sin\theta-\cos\theta)^2=1+\dfrac34=\dfrac74$ となります。積が負で $\sin\theta\ge0$ なので $\cos\theta<0$ です。よって $\sin\theta-\cos\theta=\dfrac{\sqrt7}2$ です。` },
    { type: "choice", q: R`$0^\circ\le\theta\le180^\circ$ のとき、不等式 $2\sin^2\theta-\cos\theta-1\ge0$ の解はどれか。`, to: 3, opts: [
      { t: R`$60^\circ\le\theta\le180^\circ$`, ok: true, why: R`$t=\cos\theta$ とおくと $2t^2+t-1\le0$、つまり $(2t-1)(t+1)\le0$ です。$-1\le t\le\dfrac12$ なので、横の位置が $\dfrac12$ 以下の部分です。` },
      { t: R`$0^\circ\le\theta\le60^\circ$`, why: R`$\cos\theta\le\dfrac12$ を、角の不等号も同じ向きで読んでいます。角が大きいほど $\cos\theta$ は小さくなります。` },
      { t: R`$0^\circ\le\theta\le120^\circ$`, why: R`$2t^2+t-1$ の因数分解で符号を間違え、$-\dfrac12\le t\le1$ としています。$\theta=0^\circ$ を入れると左辺は $-2$ で、成り立ちません。` },
      { t: R`$60^\circ\le\theta<180^\circ$`, why: R`$\theta=180^\circ$ では $\cos\theta=-1$ で、左辺は $0+1-1=0$ です。不等号が $\ge$ なので、ふくみます。` } ] },
    { type: "digits", q: R`三角形 ABC で、$\mathrm{BC}=3\sqrt2,\ \angle\mathrm A=60^\circ,\ \angle\mathrm B=75^\circ$ である。外接円の半径は $\sqrt{[ア]}$、$\mathrm{AB}=[イ]\sqrt{[ウ]}$ である。根号の中は、最も小さい自然数にして答えよ。`, ans: { "ア": "6", "イ": "2", "ウ": "3" }, to: 4,
      traps: [["ウ", "6", R`外接円の直径 $2\sqrt6$ の値で止まっています。AB は $2R\sin C$ です。`]],
      after: R`$2R=\dfrac{3\sqrt2}{\sin60^\circ}=2\sqrt6$ なので $R=\sqrt6$ です。AB に向かい合うのは角 C で、$C=180^\circ-60^\circ-75^\circ=45^\circ$ です。$\mathrm{AB}=2\sqrt6\sin45^\circ=2\sqrt3$ となります。` },
    { type: "num", q: R`三角形 ABC で $\sin A:\sin B:\sin C=1:\sqrt2:\sqrt5$ のとき、いちばん大きい角の大きさを求めよ。`, ans: 135, tol: 0, unit: "°", to: 5,
      traps: [[45, R`$\cos C=-\dfrac1{\sqrt2}$ の符号を落としています。$\cos C$ が負なので、$C$ は鈍角です。`], [90, R`$\sqrt5$ を 2 乗すると 5 で、$1+2=3$ と等しくありません。直角三角形ではありません。`]],
      after: R`正弦定理から $a:b:c=1:\sqrt2:\sqrt5$ です。いちばん長い辺は $c$ なので、向かい合う $C$ が最大の角です。$\cos C=\dfrac{1+2-5}{2\cdot1\cdot\sqrt2}=-\dfrac1{\sqrt2}$ より $C=135^\circ$ です。$1+\sqrt2>\sqrt5$ なので、三角形はできます。` },
    { type: "choice", q: R`三角形 ABC で、$\mathrm{BC}=2,\ \mathrm{CA}=\sqrt6,\ \angle\mathrm A=45^\circ$ である。$\angle\mathrm C$ の大きさとして考えられるものをすべて挙げているのはどれか。`, to: 6, opts: [
      { t: R`$15^\circ$ と $75^\circ$`, ok: true, why: R`$\sin B=\dfrac{\sqrt6\sin45^\circ}2=\dfrac{\sqrt3}2$ より $B=60^\circ,\ 120^\circ$ です。どちらも $A$ との和が $180^\circ$ より小さく、$C$ は $75^\circ$ と $15^\circ$ です。` },
      { t: R`$75^\circ$ だけ`, why: R`$\sin B=\dfrac{\sqrt3}2$ から $B=60^\circ$ だけを選んでいます。$B=120^\circ$ でも、$45^\circ+120^\circ<180^\circ$ なので三角形ができます。` },
      { t: R`$60^\circ$ と $120^\circ$`, why: R`$\angle\mathrm B$ の大きさです。聞かれているのは $\angle\mathrm C$ なので、$180^\circ$ から $A$ と $B$ を引きます。` },
      { t: R`$15^\circ$ だけ`, why: R`$B=120^\circ$ の場合だけです。$B=60^\circ$ の場合もあります。` } ] },
    { type: "choice", q: R`3 辺の長さが $3,\ 5,\ x$ である三角形が、鋭角三角形になるような $x$ の値の範囲はどれか。`, to: 5, opts: [
      { t: R`$4<x<\sqrt{34}$`, ok: true, why: R`5 に向かい合う角が鋭角の条件は $25<9+x^2$、$x$ に向かい合う角が鋭角の条件は $x^2<9+25$ です。この範囲は、三角形ができる条件 $2<x<8$ にふくまれます。` },
      { t: R`$2<x<8$`, why: R`三角形ができる条件だけです。$x=7$ では $49>9+25$ となり、鈍角があります。` },
      { t: R`$2<x<\sqrt{34}$`, why: R`$x$ がいちばん長い場合しか調べていません。$x=3$ では、5 に向かい合う角が鈍角です（$25>9+9$）。` },
      { t: R`$4<x<8$`, why: R`5 に向かい合う角しか調べていません。$x=7$ では、$x$ に向かい合う角が鈍角です。` } ] },
    { type: "choice", q: R`三角形 ABC で $\mathrm{BC}=a,\ \mathrm{CA}=b,\ \mathrm{AB}=c$ とする。$a\cos A=b\cos B$ が成り立つとき、三角形 ABC はどのような三角形か。`, to: 6, opts: [
      { t: R`$a=b$ の二等辺三角形、または $C=90^\circ$ の直角三角形`, ok: true, why: R`余弦定理を入れて分母を払うと、$a^2(b^2+c^2-a^2)=b^2(c^2+a^2-b^2)$、移項すると $(a^2-b^2)(a^2+b^2-c^2)=0$ です。どちらが 0 でも成り立ちます。` },
      { t: R`$a=b$ の二等辺三角形だけ`, why: R`途中で $a^2+b^2-c^2$ のほうを 0 でないと決めて割っています。$a=3,\ b=4,\ c=5$ の直角三角形でも、$3\cdot\dfrac45=4\cdot\dfrac35$ が成り立ちます。` },
      { t: R`$C=90^\circ$ の直角三角形だけ`, why: R`両辺を $a^2-b^2$ で割っています。$a=b$ なら $A=B$ なので、もとの式は必ず成り立ちます。` },
      { t: R`$a=b$ かつ $C=90^\circ$ の直角二等辺三角形だけ`, why: R`「または」を「かつ」と読んでいます。積が 0 になるのは、少なくとも 1 つが 0 のときです。` } ] },
    { type: "digits", q: R`3 辺の長さが 5, 6, 9 の三角形で、いちばん大きい角の余弦は $-\dfrac{[ア]}{[イ]}$、面積は $[ウエ]\sqrt{[オ]}$、内接円の半径は $\sqrt{[カ]}$ である。分数は、それ以上約分できない形で、根号の中は最も小さい自然数にして答えよ。`, ans: { "ア": "1", "イ": "3", "ウエ": "10", "オ": "2", "カ": "2" }, to: 7,
      traps: [["ウエ", "20", R`面積の式の $\dfrac12$ を忘れています。`], ["カ", "8", R`面積を $20\sqrt2$ としたときの値です。面積の式の $\dfrac12$ を確かめてください。`]],
      after: R`9 に向かい合う角の余弦は $\dfrac{25+36-81}{2\cdot5\cdot6}=-\dfrac13$、正弦は $\sqrt{1-\dfrac19}=\dfrac{2\sqrt2}3$ です。面積は $\dfrac12\cdot5\cdot6\cdot\dfrac{2\sqrt2}3=10\sqrt2$ です。周の長さは 20 なので $10\sqrt2=\dfrac12r\cdot20$、$r=\sqrt2$ です。` },
    { type: "digits", q: R`円に内接する四角形 ABCD で、$\mathrm{AB}=5,\ \mathrm{BC}=6,\ \mathrm{CD}=4,\ \mathrm{DA}=5$ である。$\cos B=\dfrac{[ア]}{[イ]}$、$\mathrm{AC}=[ウ]$ で、四角形の面積は $[エオ]\sqrt{[カ]}$ である。分数は、それ以上約分できない形で、根号の中は最も小さい自然数にして答えよ。`, ans: { "ア": "1", "イ": "5", "ウ": "7", "エオ": "10", "カ": "6" }, to: 7,
      fig: { draw: zuShikaku, t: "円に内接する四角形 ABCD と対角線 AC。AB が 5、BC が 6、CD が 4、DA が 5" },
      traps: [["エオ", "20", R`三角形の面積の $\dfrac12$ を忘れています。`]],
      after: R`$\cos D=-\cos B$ なので、$\mathrm{AC}^2=61-60\cos B=41+40\cos B$ です。$\cos B=\dfrac15,\ \mathrm{AC}^2=49$ となります。$\sin B=\sin D=\dfrac{2\sqrt6}5$ なので、面積は $\dfrac12(5\cdot6+4\cdot5)\cdot\dfrac{2\sqrt6}5=10\sqrt6$ です。` },
    { type: "expr", q: R`四面体 ABCD で、AB, AC, AD はどの 2 つも垂直で、$\mathrm{AB}=\mathrm{AC}=2,\ \mathrm{AD}=1$ である。頂点 A から平面 BCD に下ろした垂線の長さを求めよ。`, ans: "sqrt(6)/3", to: 8,
      traps: [["2/3", "四面体の体積の値です。三角形 BCD を底面とみて、もう 1 度体積の式を使います。"], ["sqrt(3)", "D から BC に下ろした垂線の長さです。求めるのは、A から平面 BCD までの長さです。"], ["sqrt(6)/9", R`体積の式の $\dfrac13$ を忘れています。$\dfrac23=\dfrac13\cdot\sqrt6\cdot h$ です。`]],
      after: R`体積は、三角形 ABC を底面とみて $\dfrac13\cdot2\cdot1=\dfrac23$ です。$\mathrm{BC}=2\sqrt2,\ \mathrm{BD}=\mathrm{CD}=\sqrt5$ なので、三角形 BCD は BC を底辺とすると高さ $\sqrt{5-2}=\sqrt3$ で、面積は $\sqrt6$ です。垂線の長さを $h$ とすると $\dfrac23=\dfrac13\cdot\sqrt6\cdot h$ より $h=\dfrac2{\sqrt6}=\dfrac{\sqrt6}3$ です。` },
    { type: "expr", q: R`水平な地面に、塔 PH がまっすぐ立っている。P は塔の先、H は根もとである。地面の 2 地点 A, B から P を見上げた角は、それぞれ $45^\circ,\ 30^\circ$ で、$\angle\mathrm{AHB}=150^\circ,\ \mathrm{AB}=70$ m である。塔の高さ PH は何 m か。目の高さは考えず、根号のついた形で答えよ。`, ans: "10*sqrt(7)", to: 8,
      fig: { draw: zuTou, t: "地面の三角形 AHB と、H に立つ塔 PH。角 PAH が 45°、角 PBH が 30°、角 AHB が 150°、AB が 70 m" },
      traps: [["70", R`$\cos150^\circ$ を正の値にしています。鈍角の余弦は負なので、余弦定理の最後の項は足し算になります。`], ["35", R`$\mathrm{AB}^2=\mathrm{AH}^2+\mathrm{BH}^2$ としています。角 AHB は直角ではありません。`], ["10*sqrt(21)", R`$\mathrm{BH}=\dfrac h{\sqrt3}$ としています。$\tan30^\circ=\dfrac h{\mathrm{BH}}$ なので、$\mathrm{BH}=\sqrt3h$ です。`]],
      after: R`$\mathrm{PH}=h$ とおきます。縦の三角形 PAH, PBH から $\mathrm{AH}=h,\ \mathrm{BH}=\sqrt3h$ です。地面の三角形 AHB で、$70^2=h^2+3h^2-2\cdot h\cdot\sqrt3h\cdot\left(-\dfrac{\sqrt3}2\right)=7h^2$ となり、$h=\dfrac{70}{\sqrt7}=10\sqrt7$ です。約 26.5 m です。` }
  ],

  kyote: [
    { id: "arm", title: "2 本のアームで部品をつかむ", min: 14,
      lead: [
        R`平らな机の上で動く、2 本のアームをつないだ機械がある。真上から見た形を、線分 AB と線分 BC で表す。点 A は机に固定され、アームは点 A と点 B で向きを変えられる。先端の点 C で部品をつかむ。`,
        { cap: "図 1　真上から見たアーム", t: "点 A から右上へのびる長さ 8 の線分 AB と、点 B から右下へのびる長さ 7 の線分 BC。A と C は破線で結ばれている", draw: zuUde },
        R`はじめ、$\mathrm{AB}=8,\ \mathrm{BC}=7$ とする（長さの単位は 10 cm）。アームの太さは考えず、$0^\circ<\angle\mathrm{ABC}<180^\circ$ とする。必要なら、次の三角比の表を使ってよい。` ],
      table: { cap: "三角比の表（一部）", head: ["角", "正弦", "余弦", "正接"], rows: [["58°", "0.8480", "0.5299", "1.6003"], ["59°", "0.8572", "0.5150", "1.6643"], ["60°", "0.8660", "0.5000", "1.7321"], ["61°", "0.8746", "0.4848", "1.8040"], ["62°", "0.8829", "0.4695", "1.8807"], ["63°", "0.8910", "0.4540", "1.9626"]] },
      qs: [
        { type: "digits", q: R`(1)　$\angle\mathrm{ABC}=120^\circ$ のとき $\mathrm{AC}=[アイ]$ である。$\angle\mathrm{ABC}$ を $0^\circ$ から $180^\circ$ の間で大きくしていくと、AC の長さは [ウ]。AC がとりうる値の範囲は $[エ]<\mathrm{AC}<[オカ]$ である。`, ans: { "アイ": "13", "ウ": 0, "エ": "1", "オカ": "15" }, to: 5,
          sets: [{ for: ["ウ"], opts: ["増え続ける", "減り続ける", "増えてから減る", "減ってから増える"] }],
          traps: [["アイ", "15", R`2 本のアームの長さを足しています。まっすぐにのびるのは $180^\circ$ のときです。`], ["ウ", 1, R`$\cos$ が小さくなると、$113-112\cos\angle\mathrm{ABC}$ で引く量が減ります。AC は長くなります。`], ["ウ", 2, R`増えてから減るのは $\sin$ です。余弦定理に入るのは $\cos$ で、角が大きくなると減り続けます。`], ["エ", "0", R`AB と BC の長さが違うので、折りたたんでも C は A に重なりません。差の分だけ離れます。`]],
          after: R`余弦定理から $\mathrm{AC}^2=64+49-112\cos\angle\mathrm{ABC}=113-112\cos\angle\mathrm{ABC}$ です。$120^\circ$ では $113+56=169=13^2$ です。角が大きくなると $\cos$ は 1 から $-1$ へ減り続けるので、$\mathrm{AC}^2$ は 1 から 225 へ増え続けます。端の値は、折りたたんだときの $8-7=1$ と、のばしたときの $8+7=15$ です。これは三角形ができる条件と同じです。` },
        { type: "digits", q: R`(2)　点 A を端とするまっすぐなレール $\ell$ を机に置き、点 C をレールの上に置く。$\angle\mathrm{BAC}=\alpha$ とする。$\alpha=60^\circ$ のとき、$\mathrm{AC}=x$ とおいて余弦定理を使うと、$x$ の 2 次方程式ができる。これを解くと、$x=[ア]$ または $x=[イ]$ である。ただし、$[ア]<[イ]$ とする。`, ans: { "ア": "3", "イ": "5" }, to: 6,
          fig: { cap: "図 2　先端 C をレールの上に置いた例", t: "右へのびるレール ℓ の左の端が A。A から斜め上へ長さ 8 の線分 AB、B からレールの上の C へ長さ 7 の線分 BC。角 BAC が α", draw: zuRail },
          after: R`角 A を使った余弦定理は $7^2=8^2+x^2-2\cdot8\cdot x\cos60^\circ$ です。整理すると $x^2-8x+15=0$、つまり $(x-3)(x-5)=0$ です。どちらも正なので、C を置ける場所は 2 か所あります。` },
        { type: "digits", q: R`(2) の続き　$\alpha=60^\circ$ のとき、$\sin\angle\mathrm{ACB}=\dfrac{[ア]\sqrt3}7$ である。C を置ける 2 か所でできる 2 つの三角形 ABC を比べると、$\cos\angle\mathrm{ACB}$ の値は [イ]。また、外接円の半径は [ウ]。`, ans: { "ア": "4", "イ": 1, "ウ": 0 }, to: 4,
          sets: [{ for: ["イ", "ウ"], rep: true, opts: ["等しい", "符号だけが違う", "絶対値が違う"] }],
          traps: [["ア", "8", R`$\sin60^\circ=\dfrac{\sqrt3}2$ の分母の 2 を落としています。`], ["イ", 0, R`$\cos$ が等しいと角も等しくなり、2 つの三角形は合同になってしまいます。片方は鋭角、もう片方は鈍角です。`], ["イ", 2, R`$\sin\angle\mathrm{ACB}$ が等しい 2 つの角は、足して $180^\circ$ です。$\cos(180^\circ-\theta)=-\cos\theta$ を使います。`], ["ウ", 2, R`$2R=\dfrac{\mathrm{BC}}{\sin\alpha}$ の BC と $\alpha$ は、2 つの三角形で同じです。`], ["ウ", 1, "半径は長さなので、負にはなりません。"]],
          after: R`正弦定理から $\sin\angle\mathrm{ACB}=\dfrac{8\sin60^\circ}7=\dfrac{4\sqrt3}7$ で、2 つの三角形に共通です。角は $\theta$ と $180^\circ-\theta$ になり、$\cos$ は符号だけが違います。余弦定理で出すと $-\dfrac17$ と $\dfrac17$ です。外接円の直径は、どちらも $\dfrac7{\sin60^\circ}$ です。` },
        { type: "digits", q: R`(3)　$\alpha$ を $60^\circ$ から少しずつ大きくする。$\alpha$ が鋭角のとき、点 B から直線 $\ell$ までの距離は [ア] である。角度を整数で表すとき、C をレールの上に置ける $\alpha$ の最大の値は $[イウ]^\circ$ で、このとき C を置ける場所は $[エ]$ か所である。`, ans: { "ア": 2, "イウ": "61", "エ": "2" }, to: 6,
          sets: [{ for: ["ア"], opts: [R`$7\sin\alpha$`, R`$7\cos\alpha$`, R`$8\sin\alpha$`, R`$8\cos\alpha$`, R`$8\tan\alpha$`] }],
          traps: [["ア", 3, R`点 A から、B より $\ell$ に下ろした垂線の足までの長さです。距離は、角 $\alpha$ に向かい合う辺です。`], ["ア", 0, "直角三角形の斜辺は AB で、長さは 8 です。"], ["イウ", "62", R`$\sin62^\circ=0.8829$ は $\dfrac78=0.875$ をこえます。B から $\ell$ までの距離が 7 より長くなります。`], ["イウ", "60", R`$\sin61^\circ=0.8746$ は、まだ $\dfrac78=0.875$ より小さい値です。`], ["エ", "1", R`1 か所になるのは $8\sin\alpha=7$ とちょうど等しいときです。$\sin61^\circ$ は $\dfrac78$ より少し小さい値です。`]],
          after: R`B から $\ell$ までの距離は $8\sin\alpha$ で、これが BC の長さ 7 をこえると届きません。$8\sin\alpha\le7$ より $\sin\alpha\le0.875$ で、表から $\alpha=61^\circ$ までです。$61^\circ$ では距離が 7 より少し短いので、垂線の足をはさんで 2 か所に置けます。$62^\circ$ から $90^\circ$ までは $\sin\alpha$ が大きくなるので届かず、$\alpha$ が鈍角のときも $\mathrm{BC}<\mathrm{AB}$ なので置けません。` },
        { type: "digits", q: R`(4)　2 本のアームを入れかえて、$\mathrm{AB}=7,\ \mathrm{BC}=8$ とする。$0^\circ<\alpha<180^\circ$ とし、$\mathrm{AC}=x$ とおくと $x^2-[アイ]x\cos\alpha-[ウエ]=0$ が成り立つ。この 2 次方程式の正の解は、$\alpha$ の値によらず $[オ]$ 個である。`, ans: { "アイ": "14", "ウエ": "15", "オ": "1" }, to: 6,
          traps: [["アイ", "16", R`余弦定理の $2\cdot\mathrm{AB}\cdot x\cos\alpha$ で、入れかえる前の $\mathrm{AB}=8$ を使っています。`], ["オ", "2", R`左辺を $x$ の 2 次関数とみると、グラフは $x=0$ で $x$ 軸より下にあります。$x$ 軸とは、正の側と負の側で 1 回ずつ交わります。`]],
          after: R`$8^2=7^2+x^2-2\cdot7\cdot x\cos\alpha$ より $x^2-14x\cos\alpha-15=0$ です。左辺の 2 次関数は $x=0$ で $-15<0$ なので、正の解と負の解を 1 つずつもちます。C を置ける場所は、いつも 1 か所です。` },
        { type: "choice", q: R`(5)　$m,\ n$ を正の数とし、$\mathrm{AB}=m,\ \mathrm{BC}=n$ とする。$0^\circ<\alpha<180^\circ$ とし、C は A と異なる点とする。次の (a), (b) の正誤は、(a) が [ア]、(b) が [イ] である。正しい組み合わせを 1 つ選べ。
(a)　$m<n$ ならば、$\alpha$ の値によらず、C を置ける場所はちょうど 1 か所である。
(b)　$m=n$ ならば、$\alpha$ の値によらず、C を置ける場所はちょうど 1 か所である。`, cols: ["ア", "イ"], to: 6,
          opts: [ { t: ["正", "誤"], ok: true, why: R`余弦定理から $x^2-2mx\cos\alpha+m^2-n^2=0$ です。$m<n$ なら定数項が負なので、正の解は 1 つです。$m=n$ なら $x=0,\ 2m\cos\alpha$ で、$\alpha\ge90^\circ$ のときは正の解がなく、置けません。` }, { t: ["正", "正"] }, { t: ["誤", "正"] }, { t: ["誤", "誤"] } ],
          traps: [["ア", "誤", R`(a) は、(4) と同じように調べます。$x^2-2mx\cos\alpha+m^2-n^2=0$ の定数項が負なので、正の解は 1 つです。`], ["イ", "正", R`(b) では $x=2m\cos\alpha$ となります。$\alpha$ が直角や鈍角のとき、この値は正になりません。`]] }
      ] },

    { id: "ten", title: "辺の上の点までの長さ", min: 14,
      lead: [
        R`三角形 ABC で、$\mathrm{AB}=8,\ \mathrm{BC}=6,\ \mathrm{CA}=4$ とする。辺 BC の上に、両端と異なる点 D をとり、AD の長さを調べる。`,
        { cap: "図　三角形 ABC と点 D", t: "B を左、C を右にした三角形 ABC。A は C より右の上にある。AB が 8、AC が 4。辺 BC の上の点 D と A が結ばれている", draw: zuD },
        "太郎：三角形 ABD だけを見て余弦定理を使えば、AD が求められそうだね。",
        R`花子：三角形 ABD と三角形 ACD の両方で余弦定理を使う方法もあるよ。$\angle\mathrm{ADB}$ と $\angle\mathrm{ADC}$ を足すと $180^\circ$ になるから。` ],
      qs: [
        { type: "digits", q: R`(1)　$\cos\angle\mathrm{ABC}=\dfrac{[ア]}{[イ]}$ であり、$\angle\mathrm{ACB}$ は [ウ] である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "7", "イ": "8", "ウ": 2 }, to: 5,
          sets: [{ for: ["ウ"], opts: ["鋭角", "直角", "鈍角"] }],
          traps: [["ウ", 0, R`$\angle\mathrm{ACB}$ に向かい合うのは AB です。$8^2$ と $6^2+4^2$ を比べます。`], ["ウ", 1, R`$8^2=64$ と $6^2+4^2=52$ は等しくありません。`]],
          after: R`$\cos\angle\mathrm{ABC}=\dfrac{64+36-16}{2\cdot8\cdot6}=\dfrac{84}{96}=\dfrac78$ です。$8^2>6^2+4^2$ なので、$\angle\mathrm{ACB}$ は鈍角です。` },
        { type: "digits", q: R`(2)　太郎さんの方法で調べる。$\mathrm{BD}=x\ (0<x<6)$ とすると、$\mathrm{AD}^2=x^2-[アイ]x+[ウエ]$ である。点 D が B の近くから C の近くまで動くとき、AD の長さは [オ]。`, ans: { "アイ": "14", "ウエ": "64", "オ": 1 }, to: 5,
          sets: [{ for: ["オ"], opts: ["増え続ける", "減り続ける", "増えてから減る", "減ってから増える"] }],
          traps: [["オ", 3, R`$x$ の 2 次関数とみたときの軸の位置を調べてください。軸は $0<x<6$ の中にありません。`], ["オ", 0, R`$x$ が 0 に近いときの AD は 8 に近く、6 に近いときは 4 に近くなります。`], ["アイ", "16", R`$2\cdot\mathrm{AB}\cdot\mathrm{BD}\cos\angle\mathrm{ABC}$ の $\cos\angle\mathrm{ABC}=\dfrac78$ をかけ忘れています。`]],
          after: R`三角形 ABD の余弦定理から $\mathrm{AD}^2=64+x^2-2\cdot8\cdot x\cdot\dfrac78=x^2-14x+64=(x-7)^2+15$ です。軸 $x=7$ は範囲の右の外にあるので、$0<x<6$ では減り続けます。` },
        { type: "digits", q: R`(3)　花子さんの方法を、辺の長さを決めない三角形 ABC で考える。$\mathrm{BD}=p,\ \mathrm{DC}=q,\ \mathrm{AD}=d,\ \angle\mathrm{ADB}=\theta$ とすると、$\mathrm{AB}^2=p^2+d^2+{}$[ア]、$\mathrm{AC}^2=q^2+d^2+{}$[イ] である。`, ans: { "ア": 1, "イ": 2 }, to: 5,
          sets: [{ for: ["ア", "イ"], rep: true, opts: [R`$2pd\cos\theta$`, R`$(-2pd\cos\theta)$`, R`$2qd\cos\theta$`, R`$(-2qd\cos\theta)$`, R`$(-2pq\cos\theta)$`] }],
          traps: [["ア", 0, R`三角形 ABD では、角 $\theta$ がそのまま使えます。余弦定理の最後の項は、引き算です。`], ["ア", 4, R`$\theta$ をはさむ 2 辺は、BD と AD です。`], ["イ", 3, R`三角形 ACD の角は $\angle\mathrm{ADC}=180^\circ-\theta$ です。$\cos(180^\circ-\theta)=-\cos\theta$ なので、符号が変わります。`], ["イ", 4, R`$\angle\mathrm{ADC}$ をはさむ 2 辺は、DC と AD です。`]],
          after: R`三角形 ACD では、角が $180^\circ-\theta$ になるので、$-2qd\cos(180^\circ-\theta)=2qd\cos\theta$ です。2 つの式で、最後の項の符号が逆になります。` },
        { type: "digits", q: R`(3) の続き　$\mathrm{AB}^2$ の式の両辺を [ア] 倍し、$\mathrm{AC}^2$ の式の両辺を [イ] 倍して足すと、$\cos\theta$ をふくむ項が消える。整理すると、$d^2={}$[ウ]$\,{}-pq$ となる。`, ans: { "ア": 1, "イ": 0, "ウ": 3 }, to: 5,
          sets: [{ for: ["ア", "イ"], opts: [R`$p$`, R`$q$`, R`$d$`, R`$p+q$`] },
            { for: ["ウ"], opts: [R`$\dfrac{\mathrm{AB}^2+\mathrm{AC}^2}2$`, R`$\dfrac{\mathrm{AB}^2+\mathrm{AC}^2}{p+q}$`, R`$\dfrac{p\,\mathrm{AB}^2+q\,\mathrm{AC}^2}{p+q}$`, R`$\dfrac{q\,\mathrm{AB}^2+p\,\mathrm{AC}^2}{p+q}$`] }],
          traps: [["ア", 0, R`$p$ 倍すると、項は $-2p^2d\cos\theta$ になります。もう一方の $q$ をふくむ項と打ち消せる数を選びます。`], ["イ", 1, R`$q$ 倍すると、項は $2q^2d\cos\theta$ になります。もう一方の $p$ をふくむ項と打ち消せる数を選びます。`], ["ウ", 2, R`$p$ と $q$ が逆です。$\mathrm{AB}^2$ の側の $p$ は、$\mathrm{AC}^2$ にかかります。`], ["ウ", 0, R`D が BC の中点のとき（$p=q$）だけの式です。`]],
          after: R`$q\,\mathrm{AB}^2+p\,\mathrm{AC}^2=qp^2+pq^2+(p+q)d^2=(p+q)(d^2+pq)$ です。両辺を $p+q$ で割って、$pq$ を移項します。はじめの三角形で $x=4$ とすると、$\dfrac{2\cdot64+4\cdot16}6-8=24$ で、(2) の式の $16-56+64=24$ と合います。` },
        { type: "digits", q: R`(4)　AD が $\angle\mathrm{BAC}$ の二等分線のとき、(3) の結果は $d^2={}$[ア]$\,{}-pq$ となる。これを使うと、$\mathrm{AB}=10,\ \mathrm{AC}=5,\ \mathrm{BC}=12$ の三角形では、$\mathrm{AD}=[イ]\sqrt{[ウ]}$ である。根号の中は、最も小さい自然数にして答えよ。`, ans: { "ア": 2, "イ": "3", "ウ": "2" }, to: 7,
          sets: [{ for: ["ア"], opts: [R`$\mathrm{AB}^2-\mathrm{AC}^2$`, R`$(\mathrm{AB}+\mathrm{AC})^2$`, R`$\mathrm{AB}\cdot\mathrm{AC}$`, R`$\dfrac{\mathrm{AB}\cdot\mathrm{AC}}2$`, R`$2\,\mathrm{AB}\cdot\mathrm{AC}$`] }],
          traps: [["ア", 1, R`$p:q=\mathrm{AB}:\mathrm{AC}$ を使い、$p=k\mathrm{AB},\ q=k\mathrm{AC}$ とおいて計算します。分母の $\mathrm{AB}+\mathrm{AC}$ が約分されます。`], ["ア", 3, R`$\mathrm{AB}=\mathrm{AC}$ の二等辺三角形で確かめてください。このとき $d^2=\mathrm{AB}^2-p^2$ です。`], ["ア", 4, R`$\mathrm{AB}=\mathrm{AC}$ の二等辺三角形で確かめてください。このとき $d^2=\mathrm{AB}^2-p^2$ です。`]],
          after: R`二等分線の性質から $p:q=\mathrm{AB}:\mathrm{AC}$ です。$p=k\mathrm{AB},\ q=k\mathrm{AC}$ とおくと、$\dfrac{k\mathrm{AC}\cdot\mathrm{AB}^2+k\mathrm{AB}\cdot\mathrm{AC}^2}{k(\mathrm{AB}+\mathrm{AC})}=\mathrm{AB}\cdot\mathrm{AC}$ です。12 を $10:5=2:1$ に分けて $p=8,\ q=4$ なので、$d^2=50-32=18$、$d=3\sqrt2$ です。` },
        { type: "choice", q: R`(5)　三角形 ABC の辺 BC の上に、両端と異なる点 D をとる。次の (a), (b) の正誤は、(a) が [ア]、(b) が [イ] である。正しい組み合わせを 1 つ選べ。
(a)　(4) で得た、$d^2$ を表す等式が成り立つならば、AD は $\angle\mathrm{BAC}$ の二等分線である。
(b)　D が BC の中点ならば、$\mathrm{AB}^2+\mathrm{AC}^2=2(\mathrm{AD}^2+\mathrm{BD}^2)$ が成り立つ。`, cols: ["ア", "イ"], to: 6,
          opts: [ { t: ["誤", "正"], ok: true, why: R`(a) は、$\mathrm{AB}=\mathrm{AC}=b$ のとき、(3) の結果が $d^2=b^2-pq$ となり、D が BC のどこにあっても等式が成り立ちます。D が中点でなければ、AD は二等分線ではありません。(b) は (3) で $p=q$ とした式です。` }, { t: ["誤", "誤"] }, { t: ["正", "正"] }, { t: ["正", "誤"] } ],
          traps: [["イ", "誤", R`(b) は、(3) の結果で $p=q$ とおくと $d^2=\dfrac{\mathrm{AB}^2+\mathrm{AC}^2}2-p^2$ となり、成り立ちます。`], ["ア", "正", R`(a) は、(4) の向きを逆にした文です。$\mathrm{AB}=\mathrm{AC}$ の三角形で、D を中点からずらして確かめてください。`]] }
      ] }
  ],

  niji: {
    note: R`二次では、使う三角形と、文字で置く長さを自分で決めます。答案には、文字の範囲と、その値が実際にとれることまで書きます。「半角の余弦と正弦でつくる三角形」の $4\sin^215^\circ=2-\sqrt3$ は、2 辺が 1、あいだの角が $30^\circ$ の三角形に余弦定理を使うと出ます（残りの辺が $2\sin15^\circ$）。`,
    ids: ["g14", "p304", "g33", "s251", "s181"],
    bridge: [
      { type: "choice", q: R`三角形 ABC が、$\angle\mathrm A=60^\circ,\ \mathrm{AB}+\mathrm{AC}=4$ をみたしながら動く。BC の長さのとりうる値の範囲はどれか。`, to: 5, opts: [
        { t: R`$2\le\mathrm{BC}<4$`, ok: true, why: R`$\mathrm{AB}=x$ とおくと $\mathrm{AC}=4-x$ で、$0<x<4$ です。余弦定理から $\mathrm{BC}^2=x^2+(4-x)^2-x(4-x)=3(x-2)^2+4$ となり、$4\le\mathrm{BC}^2<16$ です。長さを 1 つの文字で表し、その文字の範囲を先に書くのが、二次の答案の始め方です。` },
        { t: R`$\mathrm{BC}\ge2$`, why: R`$x$ の範囲を調べていません。AC も正の長さなので $x<4$ で、BC は 4 より短くなります。` },
        { t: R`$2\le\mathrm{BC}\le4$`, why: R`$\mathrm{BC}=4$ になるのは $x=0,\ 4$ のときで、三角形がつぶれます。端はふくみません。` },
        { t: R`$0<\mathrm{BC}<4$`, why: R`2 辺の和が残りの 1 辺より長い、という条件だけを使っています。$\angle\mathrm A=60^\circ$ も使うと、2 より短くはなりません。` } ] },
      { type: "digits", q: R`四面体 ABCD で、$\mathrm{BC}=2,\ \mathrm{AB}=\mathrm{AC}=\mathrm{DB}=\mathrm{DC}=3,\ \mathrm{AD}=x$ とする。このような四面体があるような $x$ の値の範囲は $0<x<[ア]\sqrt{[イ]}$ である。体積は、$x=[ウ]$ のとき最大値 $\dfrac{[エ]}{[オ]}$ をとる。分数は、それ以上約分できない形で、根号の中は最も小さい自然数にして答えよ。`, ans: { "ア": "4", "イ": "2", "ウ": "4", "エ": "8", "オ": "3" }, to: 8,
        traps: [["エ", "4", R`BC の中点を M とすると、平面 AMD は四面体を 2 つに分けます。片方だけの体積になっています。`]],
        after: R`BC の中点を M とすると、二等辺三角形の性質から $\mathrm{AM}\perp\mathrm{BC},\ \mathrm{DM}\perp\mathrm{BC}$ です。だから BC は平面 AMD に垂直です。取り出す三角形は AMD で、$\mathrm{AM}=\mathrm{DM}=\sqrt{9-1}=2\sqrt2$ なので、できる条件は $0<x<4\sqrt2$ です。面積は $\dfrac12(2\sqrt2)^2\sin\angle\mathrm{AMD}=4\sin\angle\mathrm{AMD}$ です。体積は、これを底面とする 2 つの四面体の和で、$\dfrac13\cdot4\sin\angle\mathrm{AMD}\cdot2$ です。$\angle\mathrm{AMD}=90^\circ$、つまり $x=4$ のとき、最大値 $\dfrac83$ をとります。` },
      { type: "num", q: R`三角形 ABC で、$\angle\mathrm A=60^\circ,\ \mathrm{BC}=7$ であり、AB と AC の長さは自然数で、$\mathrm{AB}\ge\mathrm{AC}$ である。このような (AB, AC) の組は何個あるか。先に AC の長さの範囲をしぼり、1 つずつ調べるとよい。`, ans: 3, tol: 0, unit: "個", to: 5,
        traps: [[2, R`3 辺がすべて 7 の正三角形を落としています。$\mathrm{AB}\ge\mathrm{AC}$ なので、等しい場合もふくみます。`], [5, R`AB と AC を入れかえたものも数えています。$\mathrm{AB}\ge\mathrm{AC}$ です。`], [1, R`正三角形のほかにも、$x^2-xy+y^2=49$ をみたす自然数の組があります。`]],
        after: R`$\mathrm{AB}=x,\ \mathrm{AC}=y$ とおくと、余弦定理が角の条件を式に変えて、$x^2-xy+y^2=49$ となります。$\left(x-\dfrac y2\right)^2=49-\dfrac34y^2\ge0$ なので、$y\le8$ です。$y=1,\ 2,\ \cdots,\ 8$ を順に入れ、$x\ge y$ の自然数になるものを探すと、$(8,\ 3),\ (8,\ 5),\ (7,\ 7)$ の 3 個です。先に範囲をしぼるので、もれなく調べたと言えます。` },
      { type: "order", q: R`次のことの証明を、筋の通る順に並べよ。「四面体 OABC で $\mathrm{OA}=\mathrm{OB}=\mathrm{OC}$ ならば、O から平面 ABC に下ろした垂線の足 H は、三角形 ABC の外接円の中心である。」`, to: 8, items: [
        R`OH は平面 ABC に垂直だから、この平面上の直線 HA, HB, HC のどれとも垂直である。`,
        R`この垂直と三平方の定理より、$\mathrm{HA}^2=\mathrm{OA}^2-\mathrm{OH}^2,\ \mathrm{HB}^2=\mathrm{OB}^2-\mathrm{OH}^2,\ \mathrm{HC}^2=\mathrm{OC}^2-\mathrm{OH}^2$ である。`,
        R`ここで $\mathrm{OA}=\mathrm{OB}=\mathrm{OC}$ だから、これらの 3 つの式の右辺は等しい。`,
        R`したがって左辺も等しく、$\mathrm{HA}=\mathrm{HB}=\mathrm{HC}$ である。`,
        "平面 ABC 上の点 H が 3 頂点から等しい距離にあるから、H は三角形 ABC の外接円の中心である。" ],
        why: "垂直を言ってから三平方の定理を使い、長さの式を並べ、仮定を入れて、距離が等しいことを結論にします。二次の答案では、垂線の足が外接円の中心であることを使う前に、この理由を短く書きます。" }
    ]
  },

  miss: [
    [R`$\sin\theta=\dfrac35$ で $\theta$ が鈍角なのに、$\cos\theta=\dfrac45$ とする`, R`2 乗から戻すときは、候補が正と負の 2 つあります。鈍角の点は円の左側にあるので、$\cos\theta=-\dfrac45$ です。`, 2],
    [R`$\sin B=\dfrac12$ から $B=30^\circ$ と決める`, R`$150^\circ$ も候補です。わかっている角との和が $180^\circ$ より小さいかを調べ、残るものをすべて答えます。`, 4],
    [R`正弦定理の値を、外接円の半径とする`, R`$\dfrac a{\sin A}$ は直径の $2R$ です。直角三角形で、斜辺が外接円の直径になることを思い出して確かめます。`, 4],
    [R`$A=120^\circ$ のとき $a^2=b^2+c^2-bc$ とする`, R`$\cos120^\circ=-\dfrac12$ なので、$-2bc\cos A=+bc$ です。角が鈍角なら、$a^2$ は $b^2+c^2$ より大きくなります。`, 5],
    ["辺の長さに文字が入るのに、三角形ができる条件を調べない", "いちばん長い辺が、残りの 2 辺の和より短いことを確かめます。鈍角三角形の範囲を求めるときに、とくに落としやすい条件です。", 6],
    [R`$(a^2-b^2)(a^2+b^2-c^2)=0$ の両辺を $a^2-b^2$ で割る`, R`$a=b$ のときは 0 で割ることになります。割らずに、少なくとも一方が 0 と読み、「二等辺三角形、または直角三角形」と答えます。`, 6],
    [R`円に内接する四角形 ABCD で、$\cos D=\cos B$ とする`, R`$B+D=180^\circ$ なので $\cos D=-\cos B$ です。等しいのは $\sin$ のほうです。`, 7],
    ["空間図形で、1 つの三角形にならない 3 本の辺を余弦定理に入れる", "使う三角形の 3 つの頂点を先に決め、その三角形だけを平らにかき直してから、長さを書きこみます。", 8]
  ]
});
}
