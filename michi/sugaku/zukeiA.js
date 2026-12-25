/* 数学A 図形の性質。問題と図はすべて自作。計算の確かめは review/michi-sugaku-zukeiA.md */
{
const R = String.raw, { make, seg, path, dot, txt, poly } = FIGS.kit, PI = Math.PI, RAD = PI / 180;
const num = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d || 0).replace("-", "−"), gcd = (a, b) => b ? gcd(b, a % b) : a;

/* 平面の計算（y は上向き） */
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], mid = (a, b) => mix(a, b, .5), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ix = (a, b, c, d) => { const u = [b[0] - a[0], b[1] - a[1]], v = [d[0] - c[0], d[1] - c[1]], t = ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]); return mix(a, b, t); };
const foot = (p, a, b) => { const u = [b[0] - a[0], b[1] - a[1]]; return mix(a, b, ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2)); };
const gaishin = (a, b, c) => { const m = mid(a, b), n = mid(b, c); return ix(m, [m[0] - (b[1] - a[1]), m[1] + (b[0] - a[0])], n, [n[0] - (c[1] - b[1]), n[1] + (c[0] - b[0])]); };
const at = (o, r, d) => [o[0] + r * Math.cos(d * RAD), o[1] + r * Math.sin(d * RAD)], sankaku = (a, b, c) => { const x = (a * a + c * c - b * b) / 2 / a; return [[x, Math.sqrt(c * c - x * x)], [0, 0], [a, 0]]; }, hako = (o, r) => [[o[0] - r, o[1] - r], [o[0] + r, o[1] + r]];
/* 点の集まりを、幅 w の図に収める。返す f が図の座標に直す */
const fit = (pts, w, p = [20, 22, 20, 22], top = 230) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), k = Math.min((w - p[0] - p[2]) / (x1 - x0), (top - p[1] - p[3]) / (y1 - y0)), ox = p[0] + (w - p[0] - p[2] - k * (x1 - x0)) / 2; return { k, h: Math.ceil(k * (y1 - y0) + p[1] + p[3]), f: q => [ox + k * (q[0] - x0), p[1] + k * (y1 - q[1])] }; };
/* 動かない図の道具（図の座標） */
const sen = (z, a, b, c = "bold") => z.line(a[0], a[1], b[0], b[1], c), ji = (z, p, t, dx, dy) => z.text(p[0] + dx, p[1] + dy, t), en = (z, o, r, c) => z.circle(o[0], o[1], r, c);
const na = (z, p, t, from, d = 13) => { const l = dist(p, from) || 1; return z.text(p[0] + (p[0] - from[0]) / l * d, p[1] + (p[1] - from[1]) / l * d + 5, t); };
const kaku = (z, o, p, q, r = 18, c = "thin") => { const g = t => Math.atan2(t[1] - o[1], t[0] - o[0]); let a = g(p), b = g(q); if (b - a > PI) b -= 2 * PI; if (a - b > PI) b += 2 * PI; return z.chain(Array.from({ length: 17 }, (_, i) => { const t = a + (b - a) * i / 16; return [o[0] + r * Math.cos(t), o[1] + r * Math.sin(t)]; }), c); };
const naka = (o, p, q, r) => { const u = mix(o, p, 1 / dist(o, p)), v = mix(o, q, 1 / dist(o, q)), m = mid(u, v), l = dist(o, m); return [o[0] + (m[0] - o[0]) / l * r, o[1] + (m[1] - o[1]) / l * r + 5]; };
const migi = (z, o, p, q, s = 9) => { const a = mix(o, p, s / dist(o, p)), b = mix(o, q, s / dist(o, q)); return z.chain([a, [a[0] + b[0] - o[0], a[1] + b[1] - o[1]], b], "thin"); };
const D = z => (...P) => P.map(p => z.dot(...p));

/* 節 2：R と Q を動かしても、比の積は 1 のまま */
FIGS.zukeiHi = host => {
  const fr = (a, b) => { const g = gcd(a, b); return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; }, look = st => { const a = (10 - st.p) * st.q, b = st.p * (10 - st.q); return { a, b, t: st.m ? (a === b ? null : a / (a - b)) : a / (a + b) }; };
  return make(host, { id: "zukeiHi", label: "三角形 ABC の辺 AB の上の点 R と辺 CA の上の点 Q。3 本の線が 1 点で交わる場合と、1 本の直線が横切る場合の点 P", h: 280, state: { p: 6, q: 3, m: 0 },
    controls: [{ type: "choice", id: "m", label: "線の引き方", options: [[0, "3 本が 1 点で交わる"], [1, "1 本の直線"]] }, { id: "p", label: "AB の上の R", min: 2, max: 8, step: 1, fmt: v => `${v}：${10 - v}` }, { id: "q", label: "AC の上の Q", min: 2, max: 8, step: 1, fmt: v => `${v}：${10 - v}` }],
    draw(x, w, h, st, c) {
      const { t } = look(st), out = t === null || t < -1.6 || t > 2.6, x0 = out ? -.7 : Math.min(0, t), x1 = out ? 1.7 : Math.max(1, t), k = Math.min((w - 56) / (x1 - x0), (h - 62) / .82), f = ([X, Y]) => [w / 2 + k * (X - (x0 + x1) / 2), h - 32 - k * Y];
      const A = [.38, .82], B = [0, 0], C = [1, 0], Rr = mix(A, B, st.p / 10), Q = mix(A, C, st.q / 10), [a, b, d, r, q] = [A, B, C, Rr, Q].map(f), name = (s, p, dx, dy, col = c.ink) => txt(x, s, [p[0] + dx, p[1] + dy], col, { a: "center", b: 1, s: 15, halo: c.paper });
      poly(x, [a, b, d], c.wash, c.ink, 2.6);
      if (!st.m) { const P = f([t, 0]), O = f(ix(B, Q, C, Rr)); seg(x, a, P, c.noki, 2.4); seg(x, b, q, c.noki, 2.4); seg(x, d, r, c.noki, 2.4); dot(x, O, 4.5, c.noki, c.paper); dot(x, P, 6, c.red, c.paper); Math.hypot(O[0] - q[0], O[1] - q[1]) < 34 ? name("O", O, -13, 12) : name("O", O, 14, -9); name("P", P, 0, 17, c.red); }
      else { const u = [q[0] - r[0], q[1] - r[1]], far = s => { const g = u[0] * s > 0 ? (w - 6 - r[0]) / u[0] : (6 - r[0]) / u[0]; return [r[0] + u[0] * g, r[1] + u[1] * g]; }; x.save(); x.beginPath(); x.rect(0, 0, w, h - 4); x.clip(); seg(x, [4, b[1]], [w - 4, b[1]], c.sub, 1.3, [4, 4]); seg(x, far(1), far(-1), c.noki, 2.4); x.restore();
        if (!out) { const P = f([t, 0]); dot(x, P, 6, c.red, c.paper); name("P", P, 0, 17, c.red); } else txt(x, t === null ? "RQ と BC は平行" : t > 0 ? "P は右の画面の外" : "P は左の画面の外", [w / 2, 18], c.red, { a: "center", s: 13, halo: c.paper }); }
      dot(x, r, 6, c.ink, c.paper); dot(x, q, 6, c.ink, c.paper); name("A", a, 0, -14); name("B", b, -4, 17); name("C", d, 4, 17); name("R", r, -15, -4); name("Q", q, 15, -4);
    },
    read(st) { const { a, b, t } = look(st); return t === null ? "AR/RB と AQ/QC が等しいので、RQ と BC は平行です。P はありません。" : `AR/RB＝${fr(st.p, 10 - st.p)}　BP/PC＝${fr(a, b)}　CQ/QA＝${fr(10 - st.q, st.q)}　積は 1`; } });
};
FIG_TASKS.zukeiHi = ["R と Q を動かし、3 つの分数を自分で掛けて、いつも 1 になることを確かめる", "R と Q を変えずに線の引き方だけを切りかえ、P の位置と BP/PC の値を比べる"];

/* 節 6：直線の向きを変えても PA·PB は変わらない */
FIGS.zukeiHouben = host => {
  const look = st => { const g = (st.d > 5 ? Math.asin(5 / st.d) : PI / 2) * st.s / 10, m = st.d * Math.cos(g), k = Math.sqrt(Math.max(0, 25 - (st.d * Math.sin(g)) ** 2)), e = k < 1e-6 ? 0 : k; return { g, a: m - e, b: m + e }; };
  return make(host, { id: "zukeiHouben", label: "半径 5 の円と点 P。P を通る直線が円と交わる点 A、B と、中心を通る直線が交わる点 C、D", h: w => Math.min(300, (w - 40) / 15 * 10 + 44), state: { d: 7, s: 5 },
    controls: [{ id: "d", label: "中心から P までの長さ", min: 0, max: 9, step: 1, fmt: v => num(v) }, { id: "s", label: "直線の傾き", min: 1, max: 10, step: 1, fmt: v => v === 10 ? "最大" : num(v) }],
    draw(x, w, h, st, c) {
      const u = Math.min((w - 40) / 15, (h - 44) / 10), O = [w / 2 - 2.2 * u, h / 2], f = ([X, Y]) => [O[0] + u * X, O[1] - u * Y], P = [st.d, 0], { g, a, b } = look(st), go = l => f([st.d - l * Math.cos(g), l * Math.sin(g)]), A = go(a), B = go(b), p = f(P), name = (s, q, dx, dy, col = c.ink) => txt(x, s, [q[0] + dx, q[1] + dy], col, { a: "center", b: 1, s: 15, halo: c.paper });
      x.strokeStyle = c.ink; x.lineWidth = 2; x.beginPath(); x.arc(O[0], O[1], 5 * u, 0, 7); x.stroke(); seg(x, f([-5, 0]), f([Math.max(5, st.d), 0]), c.sub, 1.4, [4, 4]); dot(x, O, 3, c.sub);
      seg(x, p, B, c.noki, 6); if (Math.abs(a) > 1e-6) seg(x, p, A, c.red, 2.6); if (a < 0) seg(x, p, A, c.red, 6);
      const one = Math.abs(a - b) < 1e-6; dot(x, B, 5, c.noki, c.paper); if (!one) dot(x, A, 5, c.red, c.paper); dot(x, p, 6, c.ink, c.paper);
      const L = (s, q, col) => { const l = Math.hypot(q[0] - O[0], q[1] - O[1]) || 1; name(s, q, (q[0] - O[0]) / l * 15, (q[1] - O[1]) / l * 15, col); }; if (one) L("T", B, c.noki); else { if (st.d > 5) name("A", A, 10, -13, c.red); else if (st.d < 5) L("A", A, c.red); L("B", B, c.noki); }
      L("D", f([-5, 0]), c.sub); if (st.d !== 5) name("C", f([5, 0]), st.d > 5 ? -11 : 14, st.d > 5 ? 14 : 0, c.sub); name("P", p, st.d > 5 ? 14 : 0, st.d > 5 ? 8 : 17);
    },
    read(st) { const { a, b } = look(st), v = Math.abs(st.d ** 2 - 25); return st.d === 5 ? "P は円の上にあります。A が P と重なるので、PA·PB＝0" : Math.abs(a - b) < 1e-6 ? `直線が T で接しました。PT＝${num(a)}　PT^2＝${v}　PC·PD＝${v}` : `PA＝${num(Math.abs(a))}　PB＝${num(b)}　PA·PB＝${v}　PC·PD＝${st.d > 5 ? st.d - 5 : 5 - st.d}×${st.d + 5}＝${v}`; } });
};
FIG_TASKS.zukeiHouben = ["直線の傾きを変え、PA と PB の片方が短くなると、もう片方が長くなることを見る", "P を円の外に置き、傾きを「最大」にして、直線が接したときの値を比べる"];

/* 節 0 */
const zuBun = z => { const X = v => 24 + 44 * v, y = 44; return z.svg(312, 86, z.line(8, y, 304, y, "thin"), z.line(X(0), y, X(4), y, "main"), [1, 2, 3, 4, 5, 6].map(v => z.line(X(v), y - 4, X(v), y + 4, "thin")), [[0, "A"], [4, "B"]].map(([v, t]) => [z.dot(X(v), y), z.text(X(v), y + 23, t)]), z.dot(X(3), y, true), z.dot(X(6), y, true), z.text(X(3), y - 14, "P"), z.text(X(6), y - 14, "Q"), z.text(X(3), y + 40, "3 : 1 に内分"), z.text(X(6) - 22, y + 40, "3 : 1 に外分")); };
const zuNibun = z => { const [A, B, C] = sankaku(5, 4, 6), E = [15, 0], K = mix(B, A, 1.45), { f, h } = fit([A, B, E, K], 318, [18, 10, 18, 24]), [a, b, c, d, e, k] = [A, B, C, [3, 0], E, K].map(f); return z.svg(318, h, z.poly([a, b, c], "area none"), sen(z, c, e, "thin"), sen(z, a, k, "thin"), z.chain([a, b, c, a], "bold"), sen(z, a, d, "main"), sen(z, a, e, "main"), kaku(z, a, b, d, 15), kaku(z, a, d, c, 19), kaku(z, a, c, e, 24), kaku(z, a, e, k, 20), D(z)(d, e), ji(z, a, "A", -12, -4), ji(z, b, "B", -8, 18), ji(z, c, "C", 2, 18), ji(z, d, "D", 0, 18), ji(z, e, "E", 0, 18), ji(z, mid(a, b), "6", -11, 0), ji(z, mix(a, c, .7), "4", 11, 4)); };

/* 節 1：外心と垂心を並べる */
const zuGosui = z => { const one = (cx, s, side) => { const O = [cx, 88], r = 62, P = d => [O[0] + r * Math.cos(d * RAD), O[1] - r * Math.sin(d * RAD)], A = P(110), B = P(208), C = P(332), T = [A, B, C], G = [0, 1].map(k => (A[k] + B[k] + C[k]) / 3), pr = [[B, C, A], [C, A, B], [A, B, C]];
  const H = ix(A, foot(A, B, C), B, foot(B, C, A)); return [side ? "" : en(z, O, r, "thin"), z.poly(T, "bold"), pr.map(([p, q, v]) => { const m = side ? foot(v, p, q) : mid(p, q); return [sen(z, side ? v : O, m, "main"), migi(z, m, side ? v : O, q, 8), side ? "" : z.dot(...m)]; }), z.dot(...(side ? H : O)), ji(z, side ? H : O, side ? "H" : "O", side ? 21 : 12, side ? 2 : 12), T.map((p, i) => na(z, p, "ABC"[i], O, 14)), z.text(cx, 178, s)]; }; return z.svg(322, 186, one(82, "外心は辺の中点から"), one(242, "垂心は頂点から", 1)); };

/* 節 2：チェバとメネラウス */
const cev = (r, q) => { const A = [2.1, 4], B = [0, 0], C = [6, 0], Rr = mix(A, B, r), Q = mix(A, C, q), O = ix(B, Q, C, Rr); return { A, B, C, R: Rr, Q, O, P: ix(A, O, B, C) }; };
const zuCheba = (z, on) => { const G = cev(2 / 5, 1 / 3), { f, h } = fit([G.A, G.B, G.C], 290, [22, 22, 22, 26], 210), g = Object.fromEntries(Object.entries(G).map(([k, p]) => [k, f(p)])), M = [0, 1].map(k => (g.A[k] + g.B[k] + g.C[k]) / 3);
  return z.svg(290, h, on ? z.poly([g.A, g.B, g.P], "area none") : "", z.poly([g.A, g.B, g.C], on ? "" : "bold"), sen(z, g.A, g.P, on ? "bold" : ""), sen(z, g.B, g.Q, ""), on ? [z.chain([g.A, g.B, g.P], "bold"), sen(z, g.R, g.C, "main")] : sen(z, g.R, g.C, ""), D(z)(g.R, g.Q, g.P, g.O), "ABC".split("").map(t => na(z, g[t], t, M)), ji(z, g.R, "R", -12, 0), ji(z, g.Q, "Q", 11, -5), ji(z, g.P, "P", 0, 18), ji(z, g.O, "O", 5, -11)); };

/* 節 3 */
const zuDaisho = z => { const [A, B, C] = sankaku(6, 4, 7), Dd = mix(A, B, 4 / 7), { f, h } = fit([A, B, C], 270, [22, 22, 22, 22], 210), [a, b, c, d] = [A, B, C, Dd].map(f); return z.svg(270, h, z.poly([a, d, c], "area none"), z.poly([a, b, c], "bold"), sen(z, d, c, "main"), kaku(z, d, a, c, 17), kaku(z, c, d, a, 21), kaku(z, b, d, c, 22), D(z)(d), ji(z, a, "A", 2, -8), ji(z, b, "B", -10, 10), ji(z, c, "C", 11, 10), ji(z, d, "D", -9, -7)); };
const zuOri = z => { const A = [0, 2], B = [8, 4], P = [8 / 3, 0], { f, h } = fit([[-1, 2], [9, 4], [8, -4]], 290, [14, 20, 14, 22], 236), [a, b, p, c, d, e, l, m] = [A, B, P, [0, 0], [8, 0], [8, -4], [-1, 0], [9, 0]].map(f); return z.svg(290, h, sen(z, l, m, ""), z.chain([a, p, b], "main"), sen(z, p, e, "main dash"), sen(z, a, c, "thin dash"), sen(z, b, e, "thin dash"), migi(z, c, a, m), migi(z, d, b, l), D(z)(a, b, p, e), ji(z, a, "A", -11, -4), ji(z, b, "B", 0, -9), ji(z, p, "P", -2, 19), ji(z, c, "C", 0, 18), ji(z, d, "D", 12, 18), ji(z, e, "B′", 0, 19), ji(z, mid(a, c), "2", -10, 5), ji(z, mid(b, d), "4", 11, 5), z.text(m[0] + 2, m[1] - 8, "*ℓ*")); };

/* 節 4 */
const zuEnshu = z => { const r = 62, O = [80, 82], o = [240, 82], P = (c, d) => [c[0] + r * Math.cos(d * RAD), c[1] - r * Math.sin(d * RAD)], A = P(O, 215), B = P(O, 325), p = P(O, 118), q = P(O, 58), [a, b, c, d] = [150, 235, 330, 60].map(t => P(o, t)), e = mix(b, c, 1.32); return z.svg(326, 176, en(z, O, r), z.chain([A, p, B], "main"), z.chain([A, q, B], "bold"), z.chain([A, O, B], "thin dash"), z.dot(...O), kaku(z, p, A, B, 16), kaku(z, q, A, B, 16), kaku(z, O, A, B, 13), [[A, "A"], [B, "B"], [p, "P"], [q, "Q"]].map(([v, t]) => na(z, v, t, O)), ji(z, O, "O", 0, 27), en(z, o, r), z.poly([a, b, c, d], "bold"), sen(z, c, e, "thin"), kaku(z, a, b, d, 17, "main"), kaku(z, c, e, d, 15, "main"), [[a, "A"], [b, "B"], [d, "D"]].map(([v, t]) => na(z, v, t, o)), ji(z, c, "C", 0, 20)); };
const suikei = (Bk, Ck) => { const A = at([0, 0], 1, 90 + (Ck - Bk)), B = at([0, 0], 1, 90 + (Ck - Bk) + 2 * Ck), C = at([0, 0], 1, 90 + (Ck - Bk) - 2 * Bk); return { A, B, C, D: foot(A, B, C), E: foot(B, C, A), F: foot(C, A, B), H: ix(A, foot(A, B, C), B, foot(B, C, A)) }; };
const zuSuikei = (z, all) => { const G = suikei(70, 60), { f, h } = fit([G.A, G.B, G.C], 270, [24, 22, 24, 26], 216), g = Object.fromEntries(Object.entries(G).map(([k, p]) => [k, f(p)])); return z.svg(270, h, z.poly([g.A, g.B, g.C], "bold"), all ? sen(z, g.A, g.D, "") : "", sen(z, g.B, g.E, ""), sen(z, g.C, g.F, ""), all ? "" : sen(z, g.F, g.E, "main"), migi(z, g.E, g.B, g.A, 8), migi(z, g.F, g.C, g.A, 8), all ? migi(z, g.D, g.A, g.C, 8) : "", D(z)(g.E, g.F, g.H, ...(all ? [g.D] : [])), ji(z, g.A, "A", 0, -8), ji(z, g.B, "B", -11, 9), ji(z, g.C, "C", 11, 9), ji(z, g.E, "E", 12, -2), ji(z, g.F, "F", -11, -2), ji(z, g.H, "H", all ? 13 : 8, all ? -3 : -8), all ? ji(z, g.D, "D", 0, 19) : ""); };

/* 節 5 */
const zuSetsugen = z => { const O = [118, 92], r = 68, P = d => [O[0] + r * Math.cos(d * RAD), O[1] - r * Math.sin(d * RAD)], A = P(270), B = P(350), Dd = P(90), C = P(135), T = [A[0] + 118, A[1]]; return z.svg(262, 188, en(z, O, r), sen(z, [A[0] - 96, A[1]], [T[0] + 14, T[1]], "bold"), z.poly([A, B, C], "main"), z.chain([A, Dd, B], "thin dash"), kaku(z, A, T, B, 26, "main"), kaku(z, C, A, B, 20, "main"), kaku(z, Dd, A, B, 20), migi(z, A, T, Dd, 9), z.dot(...A), z.dot(...T), ji(z, A, "A", 0, 19), ji(z, B, "B", 12, 4), ji(z, C, "C", -10, -4), ji(z, Dd, "D", 4, -8), ji(z, T, "T", 0, 19)); };
const zuSessen = z => { const O = [0, 0], B = at(O, 1, 180), A = at(O, 1, 30), C = at(O, 1, -50), T0 = [A[0] - A[1], A[1] + A[0]], T = ix(B, C, A, T0), K = mix(T, A, 1.35), { f, k, h } = fit([[-1, -1], [1, 1], T, K], 300, [22, 16, 22, 26], 236), [a, b, c, t, o, u] = [A, B, C, T, O, K].map(f); return z.svg(300, h, en(z, o, k), z.poly([a, b, c], "bold"), sen(z, c, t, "bold"), sen(z, u, t, "main"), kaku(z, b, c, a, 24), kaku(z, t, a, c, 22), z.dot(...a), z.dot(...t), ji(z, a, "A", 11, -6), ji(z, b, "B", -11, 5), ji(z, c, "C", -4, 19), ji(z, t, "T", 4, 19), z.text(...naka(b, c, a, 42), "40°"), z.text(...naka(t, a, c, 47), "35°")); };
const zuErabu = z => { const O = [132, 96], r = 72, P = d => [O[0] + r * Math.cos(d * RAD), O[1] - r * Math.sin(d * RAD)], [A, B, C, Dd] = [270, 350, 60, 150].map(P), T = [A[0] + 112, A[1]]; return z.svg(270, 194, en(z, O, r), sen(z, [A[0] - 108, A[1]], [T[0] + 14, T[1]], "main"), z.poly([A, B, C, Dd], "bold"), sen(z, A, C, ""), sen(z, B, Dd, ""), kaku(z, A, T, B, 26, "main"), z.dot(...T), z.dot(...A), ji(z, A, "A", 0, 19), ji(z, B, "B", 12, 6), ji(z, C, "C", 6, -7), ji(z, Dd, "D", -12, 0), ji(z, T, "T", 0, 19)); };

/* 節 6：PA=4, PB=9, PC=3, PD=12, PT=6 */
const hou = (g = 34) => { const P = [0, 0], p = (l, d) => [-l * Math.cos(d * RAD), l * Math.sin(d * RAD)], A = p(4, g), B = p(9, g), C = p(3, 0), Dd = p(12, 0), O = gaishin(A, B, C), r = dist(O, A), l = dist(O, P), m = r * r / l / l, s = Math.sqrt(r * r - (r * r / l) ** 2) / l, T = [O[0] * (1 - m) + O[1] * s, O[1] * (1 - m) - O[0] * s]; return { P, A, B, C, D: Dd, O, r, T }; };
const zuHoubeki = z => { const G = hou(), { f, k, h } = fit([...hako(G.O, G.r), G.P], 300, [24, 24, 24, 16], 252), g = Object.fromEntries(Object.entries(G).filter(e => e[0] !== "r").map(([n, p]) => [n, f(p)])), W = ([a, b], t, dx, dy) => ji(z, mid(a, b), t, dx, dy); return z.svg(300, h, en(z, g.O, k * G.r), sen(z, g.P, g.B, "bold"), sen(z, g.P, g.D, "bold"), sen(z, g.P, mix(g.P, g.T, 1.25), "main"), D(z)(g.P, g.A, g.B, g.C, g.D, g.T), ji(z, g.P, "P", 13, 5), ji(z, g.A, "A", -9, 17), na(z, g.B, "B", g.O), ji(z, g.C, "C", 9, 17), na(z, g.D, "D", g.O), ji(z, g.T, "T", 4, -10), W([g.P, g.A], "4", -4, 15), W([g.A, g.B], "5", 2, 17), W([g.P, g.C], "3", -2, 17)); };

/* 節 7 */
const zuIchi = z => { const k = 7.1, one = (cx, cy, d, s) => [en(z, [cx - k * d / 2, cy], 5 * k, "bold"), en(z, [cx + k * d / 2, cy], 2 * k, "main"), z.dot(cx - k * d / 2, cy), z.dot(cx + k * d / 2, cy), z.text(cx - k * d / 2 + (d < 3 ? 0 : k * (d - 3) / 2), cy + 57, s)]; return z.svg(326, 212, one(68, 42, 8, "*d* > 7"), one(181, 42, 7, "*d* = 7"), one(285.5, 42, 5.6, "3 < *d* < 7"), one(92, 142, 3, "*d* = 3"), one(222, 142, 1.5, "*d* < 3")); };
const zuKyotsu = z => { const k = 7.3, y = 118, O = [92, y], Q = [92 + 25 * k, y], one = (r2, sg, c) => { const co = (11 - sg * 4) / 25, si = Math.sqrt(1 - co * co), up = v => -v; const T = [O[0] + 11 * k * co, O[1] + up(11 * k * si)], S = [Q[0] + sg * 4 * k * co, Q[1] + sg * up(4 * k * si)]; return { T, S, c }; }, e = one(4, 1), i = one(4, -1), H = foot(Q, O, e.T); return z.svg(330, 206, en(z, O, 11 * k), en(z, Q, 4 * k), sen(z, O, Q, "thin"), sen(z, mix(e.T, e.S, -.12), mix(e.T, e.S, 1.1), "main"), sen(z, mix(i.T, i.S, -.12), mix(i.T, i.S, 1.15), "bold"), sen(z, O, e.T, ""), sen(z, Q, e.S, ""), sen(z, Q, H, "thin dash"), migi(z, H, Q, O, 8), migi(z, e.T, e.S, O, 8), D(z)(O, Q, e.T, e.S, i.T, i.S), ji(z, O, "O", -11, 6), ji(z, Q, "O′", 13, 14), ji(z, e.T, "A", -3, -9), ji(z, e.S, "B", 8, -8), ji(z, i.T, "C", -9, 15), ji(z, i.S, "D", -9, 15), ji(z, H, "H", -11, 0)); };

/* 節 8：斜めから見た立体。平行な線は平行のまま、比も変わらない */
const naname = (ox, oy, k) => ([x, y, w]) => [ox + k * (x + .5 * y), oy - k * (w + .36 * y)];
const zuSansui = z => { const f = naname(62, 172, 15), O = f([4, 4, 0]), P = f([4, 4, 6]), H = f([4, 0, 0]), A = f([10.5, 0, 0]), al = [[-2, -1.6, 0], [14, -1.6, 0], [14, 7, 0], [-2, 7, 0]].map(f); return z.svg(330, 206, z.poly(al, "thin"), sen(z, f([-1, 0, 0]), f([13, 0, 0]), "bold"), z.poly([P, O, H], "area none"), sen(z, P, O, "main"), sen(z, O, H, "main"), sen(z, P, H, "main"), sen(z, P, A, "dash"), migi(z, O, P, H, 9), migi(z, H, O, A, 9), D(z)(P, O, H, A), ji(z, P, "P", 0, -8), ji(z, O, "O", 12, 2), ji(z, H, "H", -4, 18), ji(z, A, "A", 2, 18), ji(z, f([13, 0, 0]), "*ℓ*", -2, -7), ji(z, f([14, 7, 0]), "*α*", -14, 17)); };
const rippou = (z, f, n, c = "bold") => { const v = [[0, 0, 0], [n, 0, 0], [n, n, 0], [0, n, 0], [0, 0, n], [n, 0, n], [n, n, n], [0, n, n]].map(f), [A, B, C, Dd, E, F, G, H] = v; return { v, s: [z.chain([A, B, F, E, A], c), z.chain([B, C, G, F], c), z.chain([E, H, G], c), sen(z, A, Dd, "thin dash"), sen(z, Dd, C, "thin dash"), sen(z, Dd, H, "thin dash")] }; };
const zuKadokiri = z => { const f = naname(20, 168, 58), { v, s } = rippou(z, f, 2, "thin"), m = (a, b) => mid(v[a], v[b]), [A, B, C, , E, F, G, H] = [0, 1, 2, 3, 4, 5, 6, 7], face = (...P) => z.poly(P, "bold"); return z.svg(216, 182, s, face(m(A, B), m(B, F), m(F, E), m(E, A)), face(m(B, C), m(C, G), m(G, F), m(F, B)), face(m(E, F), m(F, G), m(G, H), m(H, E)), z.poly([m(E, F), m(F, B), m(F, G)], "area none")); };

/* 基礎の図 */
const zuGai = p => z => { const X = v => 32 + 10.6 * v, y = 30; return z.svg(130, 58, z.line(3, y, 127, y, "thin"), z.line(X(0), y, X(4), y, "main"), [-2, -1, 1, 2, 3, 5, 6, 7, 8].map(v => z.line(X(v), y - 3, X(v), y + 3, "thin")), z.dot(X(0), y), z.dot(X(4), y), z.text(X(0), y + 21, "A"), z.text(X(4), y + 21, "B"), z.dot(X(p), y, true), z.text(X(p), y - 11, "P")); };
const zuMene = z => { const A = [1.6, 4.4], B = [0, 0], C = [6, 0], Dd = [9, 0], E = mix(A, B, 1 / 3), F = ix(E, Dd, A, C), { f, h } = fit([A, B, Dd], 300, [22, 22, 22, 24], 210), [a, b, c, d, e, g] = [A, B, C, Dd, E, F].map(f); return z.svg(300, h, z.poly([a, b, c], "bold"), sen(z, c, d, ""), sen(z, e, d, "main"), D(z)(d, e, g), ji(z, a, "A", 0, -8), ji(z, b, "B", -10, 10), ji(z, c, "C", 0, 19), ji(z, d, "D", 6, 19), ji(z, e, "E", -12, 2), ji(z, g, "F", 8, -8)); };
const zuKousa = () => { /* ∠A=55°, ∠E=30°, ∠F=40° */ const A = [0, 0], E = [5, 0], B = [2.75, 0], u = at(A, 1, 55), Dd = ix(A, u, E, at(E, 1, 150)), F = ix(A, u, B, at(B, 1, 95)); return { A, B, C: ix(E, Dd, B, F), D: Dd, E, F }; };
const zuShihen = z => { const G = zuKousa(), o = gaishin(G.A, G.B, G.C), r = dist(o, G.A), { f, k, h } = fit([G.A, G.E, G.F, ...hako(o, r)], 270, [18, 22, 22, 18], 300), g = Object.fromEntries("ABCDEF".split("").map(n => [n, f(G[n])])); return z.svg(270, h, en(z, f(o), k * r, "thin"), sen(z, g.A, g.E, ""), sen(z, g.A, g.F, ""), sen(z, g.D, g.E, ""), sen(z, g.B, g.F, ""), z.poly([g.A, g.B, g.C, g.D], "main"), ji(z, g.A, "A", -11, 8), ji(z, g.B, "B", 6, 19), ji(z, g.C, "C", 11, -5), ji(z, g.D, "D", -12, 0), ji(z, g.E, "E", 11, 10), ji(z, g.F, "F", 0, -7), kaku(z, g.E, g.A, g.D, 24), kaku(z, g.F, g.A, g.B, 24), z.text(...naka(g.E, g.A, g.D, 48), "30°"), z.text(...naka(g.F, g.A, g.B, 50), "40°")); };
/* 2 つの円の共通接線 CD=12、共通弦 AB=5、MA=4 */
const kyotsuGen = () => { const t = 1 / 4, l = Math.sqrt(1 + t * t), r = (13 * l + 3) / 2, q = (13 * l - 3) / 2, p = v => [t * v / l, -v / l]; return { C: [-6, 0], D: [6, 0], O: [-6, -r], Q: [6, -q], r, q, M: [0, 0], A: p(4), B: p(9) }; };
const zuGen = z => { const G = kyotsuGen(), { f, k, h } = fit([...hako(G.O, G.r), ...hako(G.Q, G.q), [9, .3]], 290, [12, 24, 12, 14], 250), g = Object.fromEntries("CDOQMAB".split("").map(n => [n, f(G[n])])); return z.svg(290, h, en(z, g.O, k * G.r), en(z, g.Q, k * G.q), sen(z, mix(g.C, g.D, -.3), mix(g.C, g.D, 1.3), "bold"), sen(z, g.M, mix(g.M, g.B, 1.12), "main"), D(z)(g.C, g.D, g.M, g.A, g.B), ji(z, g.C, "C", 0, -10), ji(z, g.D, "D", 0, -10), ji(z, g.M, "M", 0, -10), ji(z, g.A, "A", 13, 1), ji(z, g.B, "B", 14, 0)); };
const zuRippou = z => { const f = naname(26, 176, 58), { v, s } = rippou(z, f, 2), [A, B, C, Dd, E, F, G, H] = v; return z.svg(228, 200, s, sen(z, A, C, "main dash"), sen(z, B, G, "main"), ji(z, A, "A", -11, 12), ji(z, B, "B", 5, 18), ji(z, C, "C", 12, 6), ji(z, Dd, "D", -9, -4), ji(z, E, "E", -12, 3), ji(z, F, "F", -9, 17), ji(z, G, "G", 12, 0), ji(z, H, "H", 0, -7)); };

/* 共テ 1：AB=6, AC=8, AD:DB=2:1。問の値が図から読めないように、E は問に出ない 3:2 の位置。BC²=BD·BA+CE·CA=12+25.6 */
const maru = () => { const [A, B, C] = sankaku(Math.sqrt(37.6), 8, 6), Dd = mix(A, B, 2 / 3), E = mix(A, C, .6), F = ix(B, E, C, Dd); return { A, B, C, D: Dd, E, F, K: mix(B, C, 12 / 37.6) }; };
const zuMaru = (z, two) => { const G = maru(), os = two ? [gaishin(G.B, G.D, G.F), gaishin(G.C, G.E, G.F)] : [gaishin(G.A, G.D, G.E)], rs = os.map((o, i) => dist(o, two ? [G.B, G.C][i] : G.A)), { f, k, h } = fit([G.A, G.B, G.C, ...os.flatMap((o, i) => hako(o, rs[i]))], 300, [16, 20, 16, 22], 270), g = Object.fromEntries("ABCDEFK".split("").map(n => [n, f(G[n])]));
  return z.svg(300, h, os.map((o, i) => en(z, f(o), k * rs[i], two ? "" : "main")), z.poly([g.A, g.B, g.C], "bold"), sen(z, g.B, g.E, ""), sen(z, g.C, g.D, ""), two ? sen(z, g.F, g.K, "main") : "", D(z)(g.D, g.E, g.F, ...(two ? [g.K] : [])), ji(z, g.A, "A", two ? 0 : -6, -9), ji(z, g.B, "B", -7, 17), ji(z, g.C, "C", 8, 17), ji(z, g.D, "D", two ? -12 : -14, two ? -3 : 14), ji(z, g.E, "E", two ? 12 : 14, two ? -5 : 3), ji(z, g.F, "F", two ? 11 : 0, two ? 19 : -10), two ? ji(z, g.K, "K", 13, -5) : ""); };

/* 共テ 2：四面体と平面 PQR。平行に写しているので、線分の比は本物と同じ。問の値が図から読めないように、OQ:QB は問に出ない 4:1 */
const zuKiri = z => { const O = [140, 22], A = [22, 158], B = [118, 214], C = [262, 146], P = mid(O, A), Q = mix(O, B, .8), Rr = mid(B, C), S = mix(C, A, .2); return z.svg(284, 238, z.poly([P, Q, Rr, S], "area none"), z.chain([O, A, B, C, O], "bold"), sen(z, O, B, "bold"), sen(z, A, C, "thin dash"), sen(z, P, Q, "main"), sen(z, Q, Rr, "main"), sen(z, Rr, S, "main dash"), sen(z, S, P, "main dash"), D(z)(P, Q, Rr, S), ji(z, O, "O", 0, -8), ji(z, A, "A", -11, 6), ji(z, B, "B", -2, 19), ji(z, C, "C", 12, 6), ji(z, P, "P", -11, -3), ji(z, Q, "Q", -10, 14), ji(z, Rr, "R", 7, 17), ji(z, S, "S", 6, -8)); };

/* 橋 */
const zuTaishou = z => { const G = suikei(70, 60), k = 76, O = [116, 96], f = p => [O[0] + k * p[0], O[1] - k * p[1]], g = Object.fromEntries(Object.entries(G).map(([n, p]) => [n, f(p)])), K = mix(g.H, g.D, 2); return z.svg(232, 194, en(z, O, k), z.poly([g.A, g.B, g.C], "bold"), sen(z, g.A, K, "main"), sen(z, g.B, g.E, ""), sen(z, g.B, K, ""), migi(z, g.D, g.A, g.C, 8), migi(z, g.E, g.B, g.A, 8), D(z)(g.D, g.H, K), ji(z, g.A, "A", 0, -8), ji(z, g.B, "B", -11, 8), ji(z, g.C, "C", 12, 8), ji(z, g.D, "D", 14, 21), ji(z, g.H, "H", 12, -5), ji(z, K, "K", -4, 18)); };
const zuTyoku = z => { const f = naname(24, 126, 62), v = [[0, 0, 0], [3, 0, 0], [3, 2, 0], [0, 2, 0], [0, 0, 1], [3, 0, 1], [3, 2, 1], [0, 2, 1]].map(f), [A, B, C, Dd, E, F, G, H] = v; return z.svg(300, 150, z.chain([A, B, F, E, A], "bold"), z.chain([B, C, G, F], "bold"), z.chain([E, H, G], "bold"), sen(z, A, Dd, "thin dash"), sen(z, Dd, C, "thin dash"), sen(z, Dd, H, "thin dash"), z.dot(...A), z.dot(...G), ji(z, A, "A", -11, 10), ji(z, B, "B", 6, 18), ji(z, C, "C", 11, 8), ji(z, Dd, "D", 12, -5), ji(z, E, "E", -11, 0), ji(z, F, "F", -9, 15), ji(z, G, "G", 11, -2), ji(z, H, "H", -4, -7), ji(z, mid(A, B), "3", 0, 17), ji(z, mid(B, C), "2", 11, 9), ji(z, mid(A, E), "1", -9, 5)); };

MICHI.add({
  sub: "sugaku", id: "zukeiA", name: "図形の性質", course: "数学A", order: 80, need: ["keiryou"],
  goal: "図の中から使う三角形と円を見つけ、比、角、長さの定理を選んで、平面と空間の図形の問題を解ける。",

  lesson: [
    { name: "比で決まる点",
      body: [
        R`三角形 ABC の辺 AB, AC の上に点 D, E があり、DE と BC が平行だとします。中学で学んだように、三角形 ADE と ABC は相似で、$\mathrm{AD}:\mathrm{DB}=\mathrm{AE}:\mathrm{EC}$ です。平行線は、1 つの直線の上の比を、別の直線へ写します。`,
        R`線分 AB の上の点 P が $\mathrm{AP}:\mathrm{PB}=m:n$ をみたすとき、P は線分 AB を $m:n$ に**内分**するといいます。直線 AB の上で、線分 AB の外側にある点 Q が $\mathrm{AQ}:\mathrm{QB}=m:n$ をみたすときは、$m:n$ に**外分**するといいます。`,
        { cap: "線分 AB を 3 : 1 に内分する点 P と、外分する点 Q", t: "等間隔の目盛りがある直線。A が目盛り 0、B が目盛り 4。P は目盛り 3 で線分 AB の上、Q は目盛り 6 で B を越えた所にある", draw: zuBun },
        R`外分でも、比べるのは Q から両端までの長さです。図では $\mathrm{AQ}:\mathrm{QB}=6:2=3:1$ です。外分点は、比の数が小さいほうの端の外側にあります。$m=n$ となる外分点はありません。`,
        R`三角形 ABC で、角 A の二等分線と辺 BC の交点を D とします。C を通り AD に平行な直線と、辺 BA の A を越える延長との交点を K とします。平行線の同位角と錯角から、$\angle\mathrm{AKC}=\angle\mathrm{BAD}=\angle\mathrm{DAC}=\angle\mathrm{ACK}$ です。だから $\mathrm{AK}=\mathrm{AC}$ で、$\mathrm{BD}:\mathrm{DC}=\mathrm{BA}:\mathrm{AK}=\mathrm{AB}:\mathrm{AC}$ となります。`,
        R`辺 BA を A のほうへ延長すると、角 A の外角ができます。$\mathrm{AB}\ne\mathrm{AC}$ なら、外角の二等分線は直線 BC と交わり、その点は線分 BC を $\mathrm{AB}:\mathrm{AC}$ に外分します。$\mathrm{AB}=\mathrm{AC}$ なら、BC と平行です。` ],
      ex: { q: R`三角形 ABC で、$\mathrm{AB}=6,\ \mathrm{BC}=5,\ \mathrm{CA}=4$ である。角 A の二等分線と辺 BC の交点を D、角 A の外角の二等分線と直線 BC の交点を E とする。BD と DE の長さを求めよ。`,
        fig: { t: "三角形 ABC と、角 A の二等分線 AD、外角の二等分線 AE。D は辺 BC の上、E は辺 BC の C を越える延長の上にある", draw: zuNibun },
        steps: [
          [R`$\mathrm{BD}:\mathrm{DC}=6:4=3:2$`, R`D は、BC を $\mathrm{AB}:\mathrm{AC}$ に内分します。`],
          [R`$\mathrm{BD}=5\times\dfrac35=3,\ \mathrm{DC}=2$`, "BC は 5 つ分の長さです。"],
          [R`$\mathrm{BE}:\mathrm{EC}=3:2$`, "E は同じ比に外分します。比の数が小さいのは C のほうなので、E は C を越えた側です。"],
          [R`$\mathrm{BC}=\mathrm{BE}-\mathrm{EC}$ は 1 つ分なので、$\mathrm{EC}=5\times2=10$`, "外分では、2 つの長さの差が BC になります。"],
          [R`$\mathrm{DE}=\mathrm{DC}+\mathrm{CE}=2+10=12$`, "D, C, E の順に並んでいます。"] ],
        a: R`$\mathrm{BD}=3,\ \mathrm{DE}=12$` },
      check: { type: "digits", q: R`三角形 ABC で、$\mathrm{AB}=4,\ \mathrm{BC}=6,\ \mathrm{CA}=8$ である。角 A の二等分線と辺 BC の交点を D とすると、$\mathrm{BD}=[ア]$ である。角 A の外角の二等分線と直線 BC の交点 E は [イ] にあり、$\mathrm{BE}=[ウ]$ である。`, ans: { "ア": "2", "イ": 2, "ウ": "6" }, to: 0,
        sets: [{ for: ["イ"], opts: ["線分 BC の上", "辺 BC の C を越える延長の上", "辺 BC の B を越える延長の上"] }],
        traps: [["ア", "3", "BC の中点をとっています。二等分されるのは角で、辺 BC は AB : AC に分かれます。"], ["ア", "4", "DC の長さです。AB のほうが短いので、BD のほうが短くなります。"], ["イ", 1, R`$\mathrm{BE}:\mathrm{EC}=1:2$ です。比の数が小さいのは B なので、E は B の外側にあります。`], ["イ", 0, "線分 BC の上にあるのは、内角の二等分線との交点 D です。"], ["ウ", "2", "BC を 3 つに分けています。外分では、BE と EC の差が BC です。"]],
        after: R`$\mathrm{BD}:\mathrm{DC}=4:8=1:2$ なので $\mathrm{BD}=2$ です。E は BC を $1:2$ に外分し、$\mathrm{EC}-\mathrm{BE}=6$ が 1 つ分にあたるので、$\mathrm{BE}=6$ です。` } },

    { name: "三角形の五心",
      body: [
        R`三角形には、3 本の線が 1 点で交わる組がいくつかあります。どの線を引いたかで、点の名前と性質が決まります。`,
        R`**重心** G は、3 本の**中線**（頂点と、向かい合う辺の中点を結ぶ線分）の交点です。辺 CA, AB の中点を M, N とすると、中点連結定理から NM は BC に平行で、長さは半分です。だから中線 BM と CN の交点は、BM を $2:1$ に分けます。中線 AL も BM を同じ $2:1$ に分けるので、3 本は 1 点で交わります。`,
        R`**外心** O は、3 辺の垂直二等分線の交点です。AB の垂直二等分線の上では $\mathrm{OA}=\mathrm{OB}$、BC の垂直二等分線の上では $\mathrm{OB}=\mathrm{OC}$ です。交点では $\mathrm{OA}=\mathrm{OC}$ にもなり、3 本目も通ります。外接円の中心です。`,
        R`**内心** I は、3 つの内角の二等分線の交点です。3 辺までの距離が等しく、内接円の中心です。1 つの内角と、残り 2 つの外角の二等分線が交わる点は**傍心**といい、三角形の外側に 3 つあります。`,
        R`**垂心** H は、各頂点から、向かい合う辺やその延長に下ろした 3 本の垂線の交点です。A, B, C を通り、向かい合う辺に平行な直線を 3 本引くと、大きな三角形ができます。A, B, C はその 3 辺の中点になるので、3 本の垂線は大きな三角形の垂直二等分線です。だから 1 点で交わります。`,
        { cap: "同じ三角形の外心 O と垂心 H", t: "同じ形の鋭角三角形 ABC が 2 つ。左は、3 辺の中点から垂直に引いた線が O で交わり、O を中心に 3 頂点を通る円がある。右は、3 頂点から向かい合う辺に下ろした垂線が H で交わる", draw: zuGosui },
        R`鋭角三角形では、O も H も内部にあります。直角三角形では、O は斜辺の中点、H は直角の頂点です。鈍角三角形では、どちらも外部に出ます。重心と内心は、いつも内部です。` ],
      ex: { q: R`鋭角三角形 ABC で、$\angle\mathrm A=70^\circ$ である。外心を O、内心を I、垂心を H とする。$\angle\mathrm{BOC},\ \angle\mathrm{BIC},\ \angle\mathrm{BHC}$ の大きさを求めよ。`,
        steps: [
          [R`$\angle\mathrm{BOC}=2\times70^\circ=140^\circ$`, "O は外接円の中心です。中心角は、同じ弧に対する円周角の 2 倍です。"],
          [R`$\angle\mathrm{IBC}+\angle\mathrm{ICB}=\dfrac{180^\circ-70^\circ}2=55^\circ$`, "I を通るのは、角の二等分線です。"],
          [R`$\angle\mathrm{BIC}=180^\circ-55^\circ=125^\circ$`, "三角形 IBC の残りの角です。"],
          [R`B, C から下ろした垂線の足を E, F とすると、四角形 AFHE で $\angle\mathrm{FHE}=360^\circ-90^\circ-90^\circ-70^\circ=110^\circ$`, "垂線の**足**とは、垂線が辺に当たる点です。H を通るのは、頂点からの垂線です。"],
          [R`$\angle\mathrm{BHC}=\angle\mathrm{FHE}=110^\circ$`, "対頂角です。"] ],
        a: R`$\angle\mathrm{BOC}=140^\circ$, $\angle\mathrm{BIC}=125^\circ$, $\angle\mathrm{BHC}=110^\circ$` },
      check: { type: "digits", q: R`鋭角三角形 ABC の辺 AB, AC の中点を、それぞれ M, N とする。直線 BN と CM の交点は [ア] である。M を通り AB に垂直な直線と、N を通り AC に垂直な直線の交点は [イ] である。B を通り AC に垂直な直線と、C を通り AB に垂直な直線の交点は [ウ] である。角 A の二等分線と、頂点 B, C での外角の二等分線の交点は [エ] である。`, ans: { "ア": 3, "イ": 0, "ウ": 2, "エ": 4 }, to: 1,
        sets: [{ for: ["ア", "イ", "ウ", "エ"], opts: ["外心", "内心", "垂心", "重心", "傍心"] }],
        traps: [["ア", 0, "外心を通るのは、中点から辺に垂直に引いた線です。頂点と中点を結ぶ線は、中線です。"], ["イ", 2, "垂心を通る垂線は、頂点から引きます。この問では、辺の中点から引いています。"], ["イ", 3, "中点を通っていますが、頂点とは結んでいません。辺に垂直な線です。"], ["ウ", 0, "外心を通る垂線は、辺の中点から引きます。この問では、頂点から引いています。"], ["エ", 1, "内心は、3 つの内角の二等分線の交点です。この問では、B と C で外角のほうを二等分しています。"]],
        after: "中線は重心、辺の垂直二等分線は外心、頂点から対辺への垂線は垂心を通ります。1 つの内角と、残り 2 つの外角の二等分線が交わる点は傍心です。" } },

    { name: "チェバとメネラウス", fig: "zukeiHi",
      body: [
        R`三角形 ABC の辺 AB の上に点 R、辺 CA の上に点 Q をとり、BQ と CR の交点を O、直線 AO と辺 BC の交点を P とします。このとき、$\dfrac{\mathrm{AR}}{\mathrm{RB}}\cdot\dfrac{\mathrm{BP}}{\mathrm{PC}}\cdot\dfrac{\mathrm{CQ}}{\mathrm{QA}}=1$ です。これが**チェバの定理**です。図で R と Q を動かして、確かめてください。`,
        R`三角形 OAB の面積を $\triangle\mathrm{OAB}$ と書きます。共通の辺 OA を底辺とみると、$ {\dfrac{\mathrm{BP}}{\mathrm{PC}}=\dfrac{\triangle\mathrm{OAB}}{\triangle\mathrm{OCA}}}$ です。同じように $ {\dfrac{\mathrm{AR}}{\mathrm{RB}}=\dfrac{\triangle\mathrm{OCA}}{\triangle\mathrm{OBC}}}$, $ {\dfrac{\mathrm{CQ}}{\mathrm{QA}}=\dfrac{\triangle\mathrm{OBC}}{\triangle\mathrm{OAB}}}$ なので、掛けると 1 になります。`,
        R`図を「1 本の直線」に切りかえると、P は直線 RQ と、辺 BC の延長の交点になります。このときも同じ式が成り立ちます。頂点を通らない直線が、三角形の 3 辺かその延長と交わるときの、**メネラウスの定理**です。`,
        R`C を通り RQ に平行な直線と、直線 AB の交点を D とすると、$ {\dfrac{\mathrm{BP}}{\mathrm{PC}}=\dfrac{\mathrm{BR}}{\mathrm{RD}}}$, $ {\dfrac{\mathrm{CQ}}{\mathrm{QA}}=\dfrac{\mathrm{DR}}{\mathrm{RA}}}$ です。$\dfrac{\mathrm{AR}}{\mathrm{RB}}$ に掛けると、約分されて 1 になります。`,
        R`式は、A→R→B→P→C→Q→A と、頂点と交点を交互に通って一周します。P が延長の上にあっても、B から P へ、P から C へ進みます。`,
        R`**使い分け**　3 頂点から出た線が 1 点で交わり、辺の比を知りたいならチェバです。$\mathrm{AO}:\mathrm{OP}$ のような途中の比なら、メネラウスです。三角形を 1 つと、その 3 辺を横切る直線を 1 本選びます。`,
        R`逆も成り立ちます。3 辺の上の点 R, P, Q で積が 1 なら、AP, BQ, CR は 1 点で交わります。3 点のうち 1 つだけが延長の上にあって積が 1 なら、3 点は一直線に並びます。` ],
      ex: { q: R`三角形 ABC の辺 AB を $2:3$ に内分する点を R、辺 AC を $1:2$ に内分する点を Q とし、線分 BQ と CR の交点を O、直線 AO と辺 BC の交点を P とする。$\mathrm{BP}:\mathrm{PC}$ と $\mathrm{AO}:\mathrm{OP}$ を求めよ。`,
        fig: { t: "三角形 ABC と、1 点 O で交わる 3 本の線 AP、BQ、CR。三角形 ABP に色が付き、直線 RC が太い", draw: z => zuCheba(z, 1) },
        steps: [
          [R`$\dfrac23\cdot\dfrac{\mathrm{BP}}{\mathrm{PC}}\cdot\dfrac21=1$ より $\mathrm{BP}:\mathrm{PC}=3:4$`, R`辺の比だけなので、チェバの定理です。$\dfrac{\mathrm{CQ}}{\mathrm{QA}}$ は $\dfrac21$ です。`],
          ["三角形 ABP と直線 RC を選ぶ", "知りたい AO : OP は、AP の上の比です。AP を 1 辺にもつ三角形 ABP を、直線 RC が横切っています。"],
          [R`$\dfrac{\mathrm{AR}}{\mathrm{RB}}\cdot\dfrac{\mathrm{BC}}{\mathrm{CP}}\cdot\dfrac{\mathrm{PO}}{\mathrm{OA}}=1$`, "A→R→B→C→P→O→A と一周します。C は、辺 BP の延長の上の交点です。"],
          [R`$\dfrac23\cdot\dfrac74\cdot\dfrac{\mathrm{PO}}{\mathrm{OA}}=1$ より $\dfrac{\mathrm{PO}}{\mathrm{OA}}=\dfrac67$`, "BC は 3＋4＝7、CP は 4 です。"],
          [R`$\mathrm{AO}:\mathrm{OP}=7:6$`, "聞かれた順に直します。"] ],
        a: R`$\mathrm{BP}:\mathrm{PC}=3:4$, $\mathrm{AO}:\mathrm{OP}=7:6$` },
      check: { type: "choice", q: R`三角形 ABC の辺 AB, BC, CA の上に、それぞれ点 R, P, Q があり、線分 AP, BQ, CR が 1 点 O で交わっている。$\mathrm{AR}:\mathrm{RB}$ と $\mathrm{CQ}:\mathrm{QA}$ だけがわかっているとき、メネラウスの定理を 1 回使って $\mathrm{CO}:\mathrm{OR}$ を求めたい。使う三角形と直線の組はどれか。`, to: 2,
        fig: { t: "三角形 ABC と、1 点 O で交わる線分 AP、BQ、CR。R は辺 AB、P は辺 BC、Q は辺 CA の上にある", draw: z => zuCheba(z, 0) }, opts: [
          { t: "三角形 ARC と直線 BQ", ok: true, why: R`RC の上に O があり、直線 BQ は、辺 AR の延長と B で、辺 CA と Q で交わります。$\dfrac{\mathrm{AB}}{\mathrm{BR}}\cdot\dfrac{\mathrm{RO}}{\mathrm{OC}}\cdot\dfrac{\mathrm{CQ}}{\mathrm{QA}}=1$ で、わからない比は 1 つです。` },
          { t: "三角形 ABQ と直線 CR", why: "O があるのは、辺 BQ の上です。この組で出るのは BO : OQ です。" },
          { t: "三角形 ABC と直線 BQ", why: "直線 BQ は頂点 B を通ります。メネラウスの直線は、三角形の頂点を通りません。" },
          { t: "三角形 BCR と直線 AP", why: "O は CR の上にありますが、式に BP : PC が入ります。この比はまだわかっていません。" } ] } },

    { name: "辺と角の大小",
      body: [
        R`2 点を結ぶいちばん短い線は、線分です。だから、三角形の 2 辺の和は、残りの 1 辺より長くなります。$\mathrm{AB}=7,\ \mathrm{AC}=4$ なら、$7-4<\mathrm{BC}<7+4$ です。1 辺は、残りの 2 辺の差より長く、和より短くなります。`,
        R`辺の長さの順と、向かい合う角の大きさの順は、いつも同じです。たとえば $\mathrm{AB}>\mathrm{AC}$ なら、$\angle\mathrm C>\angle\mathrm B$ です。`,
        { cap: "辺 AB の上に AD＝AC となる点 D をとる", t: "三角形 ABC の辺 AB は辺 AC より長い。AB の上に点 D があり、三角形 ADC は AD と AC が等しい二等辺三角形で、色が付いている", draw: zuDaisho },
        R`図のように、AB の上に $\mathrm{AD}=\mathrm{AC}$ となる点 D をとります。$\angle\mathrm C$ は $\angle\mathrm{ACD}$ より大きく、$\angle\mathrm{ACD}=\angle\mathrm{ADC}$ です。$\angle\mathrm{ADC}$ は三角形 DBC の外角なので、$\angle\mathrm B$ より大きくなります。つなげると $\angle\mathrm C>\angle\mathrm B$ です。逆に、$\angle\mathrm C>\angle\mathrm B$ なら $\mathrm{AB}>\mathrm{AC}$ です。`,
        R`直角三角形では、直角がいちばん大きい角なので、斜辺がいちばん長い辺です。だから、1 点から直線へ引いた線分の中で、いちばん短いのは垂線です。`,
        R`折れ線の長さの最小値は、**折り返し**で求めます。点 P が直線 $\ell$ の上を動くとき、$\ell$ について B と対称な点を $\mathrm{B'}$ とすると、$\mathrm{PB}=\mathrm{PB'}$ です。$\mathrm{AP}+\mathrm{PB}=\mathrm{AP}+\mathrm{PB'}$ なので、A, P, $\mathrm{B'}$ が一直線に並ぶときに最小です。` ],
      ex: { q: R`直線 $\ell$ の同じ側に 2 点 A, B がある。A, B から $\ell$ に下ろした垂線の足を C, D とすると、$\mathrm{AC}=2,\ \mathrm{BD}=4,\ \mathrm{CD}=8$ である。点 P が $\ell$ の上を動くとき、$\mathrm{AP}+\mathrm{PB}$ の最小値と、そのときの CP の長さを求めよ。`,
        fig: { t: "水平な直線 ℓ の上側に、高さ 2 の点 A と高さ 4 の点 B。ℓ について B と対称な点 B′ が下側にあり、A と B′ を結ぶ線分が ℓ と P で交わる", draw: zuOri },
        steps: [
          [R`$\ell$ について B と対称な点 $\mathrm{B'}$ をとると $\mathrm{AP}+\mathrm{PB}=\mathrm{AP}+\mathrm{PB'}\ge\mathrm{AB'}$`, "折れ線は、両端を結ぶ線分より短くなりません。"],
          [R`$\mathrm{AB'}=\sqrt{8^2+(2+4)^2}=10$`, R`$\ell$ に沿った差が 8、$\ell$ に垂直な向きの差が $2+4$ の直角三角形です。`],
          [R`等号は、P が線分 $\mathrm{AB'}$ と $\ell$ の交点のとき`, R`A と $\mathrm{B'}$ は反対側にあるので、交点があります。最小値を本当にとる P があることの確認です。`],
          [R`$\mathrm{CP}:\mathrm{PD}=2:4=1:2$ より $\mathrm{CP}=\dfrac83$`, R`三角形 ACP と $\mathrm{B'DP}$ が相似です。`] ],
        a: R`最小値 10、$\mathrm{CP}=\dfrac83$` },
      check: { type: "choice", q: R`三角形 ABC で、$\angle\mathrm B=50^\circ,\ \angle\mathrm C=60^\circ$ である。角 A の二等分線と辺 BC の交点を D とするとき、AB, AD, BD の長さの大小として正しいものはどれか。`, to: 3, opts: [
        { t: R`$\mathrm{BD}<\mathrm{AD}<\mathrm{AB}$`, ok: true, why: R`三角形 ABD の角は、$\angle\mathrm{BAD}=35^\circ,\ \angle\mathrm B=50^\circ,\ \angle\mathrm{ADB}=95^\circ$ です。向かい合う辺は、順に BD, AD, AB です。` },
        { t: R`$\mathrm{AD}<\mathrm{BD}<\mathrm{AB}$`, why: R`$35^\circ$ と $50^\circ$ に向かい合う辺を取り違えています。$\angle\mathrm B$ に向かい合うのは AD です。` },
        { t: R`$\mathrm{BD}<\mathrm{AB}<\mathrm{AD}$`, why: R`$\angle\mathrm{ADB}=95^\circ$ がいちばん大きい角です。向かい合うのは AB です。` },
        { t: R`$\mathrm{AB}<\mathrm{AD}<\mathrm{BD}$`, why: "順番が逆です。大きい角には、長い辺が向かい合います。" } ] } },

    { name: "円周角と内接四角形",
      body: [
        R`中学で学んだ**円周角の定理**から始めます。弧 AB を 1 つ決めると、その弧の外にある円周上のどの点 P から見ても、$\angle\mathrm{APB}$ は同じ大きさで、中心角の半分です。弧 AB が半円なら $90^\circ$ です。`,
        { cap: "同じ弧に対する円周角と、内接四角形の外角", t: "左は、円周上の 2 点 P、Q から弦 AB の両端を見た角に印がある。右は、円に内接する四角形 ABCD で、角 A と、頂点 C の外角に印がある", draw: zuEnshu },
        R`右の図のように四角形 ABCD が円に内接するとき、向かい合う角の和は $180^\circ$ です。$\angle\mathrm A$ と $\angle\mathrm C$ に対する 2 つの弧を合わせると、1 周になるからです。だから、C の外角は、向かい合う $\angle\mathrm A$ に等しくなります。`,
        R`逆向きに使うと、4 点が 1 つの円の上にあることを示せます。次のどれかをさがします。`,
        R`(1) C, D が直線 AB の同じ側にあり、$\angle\mathrm{ACB}=\angle\mathrm{ADB}$ である。(2) 四角形の向かい合う角の和が $180^\circ$ である。(3) 四角形の外角が、向かい合う内角に等しい。`,
        R`(1) の「同じ側」は落とせません。C, D が AB の反対側にあるときは、和が $180^\circ$ かどうかを見ます。`,
        R`直角が 2 つ見えたら、この形を考えます。$\angle\mathrm{ACB}=\angle\mathrm{ADB}=90^\circ$ なら、同じ側でも反対側でも、4 点は AB を直径とする円の上にあります。円が見つかると、離れた所の角が等しいとわかります。` ],
      ex: { q: R`鋭角三角形 ABC で、$\angle\mathrm A=50^\circ,\ \angle\mathrm B=70^\circ$ である。B から辺 CA に下ろした垂線の足を E、C から辺 AB に下ろした垂線の足を F とし、BE と CF の交点を H とする。$\angle\mathrm{AFE}$ と $\angle\mathrm{EFC}$ の大きさを求めよ。`,
        fig: { t: "鋭角三角形 ABC。B から CA への垂線の足 E、C から AB への垂線の足 F があり、BE と CF は H で交わる。E と F が結ばれている", draw: z => zuSuikei(z, 0) },
        steps: [
          [R`$\angle\mathrm{BEC}=\angle\mathrm{BFC}=90^\circ$ なので、B, C, E, F は 1 つの円の上にある`, "直角が 2 つあります。BC がその円の直径です。"],
          [R`$\angle\mathrm{AFE}=\angle\mathrm{BCE}=60^\circ$`, R`四角形 BCEF の頂点 F の外角です。向かい合う内角は $\angle\mathrm C=180^\circ-50^\circ-70^\circ$ です。`],
          [R`$\angle\mathrm{EFC}=\angle\mathrm{EBC}$`, "B と F は直線 CE の同じ側にあり、どちらも弧 CE に対する円周角です。"],
          [R`$\angle\mathrm{EBC}=90^\circ-60^\circ=30^\circ$`, R`直角三角形 BCE の角です。$\angle\mathrm{AFE}+\angle\mathrm{EFC}=90^\circ$ とも合います。`] ],
        a: R`$\angle\mathrm{AFE}=60^\circ$, $\angle\mathrm{EFC}=30^\circ$` },
      check: { type: "multi", q: "平面上の 4 点 A, B, C, D は、どの 3 点も一直線上にない。次の条件のうち、4 点が必ず 1 つの円の上にあると言えるものをすべて選べ。四角形 ABCD は、へこみのない四角形とする。", to: 4, opts: [
        { t: R`C と D が直線 AB の同じ側にあり、$\angle\mathrm{ACB}=\angle\mathrm{ADB}=40^\circ$ である。`, ok: true, why: "同じ側にあって角が等しいので、円周角の定理の逆が使えます。" },
        { t: R`C と D が直線 AB の反対側にあり、$\angle\mathrm{ACB}=\angle\mathrm{ADB}=40^\circ$ である。`, why: R`反対側にあるときは、和が $180^\circ$ でなければなりません。この条件では $80^\circ$ です。` },
        { t: R`C と D が直線 AB の反対側にあり、$\angle\mathrm{ACB}=\angle\mathrm{ADB}=90^\circ$ である。`, ok: true, why: R`向かい合う角の和が $180^\circ$ です。AB を直径とする円の上にあります。` },
        { t: R`四角形 ABCD で、$\angle\mathrm A=70^\circ,\ \angle\mathrm B=110^\circ$ である。`, why: R`$\angle\mathrm A$ と $\angle\mathrm B$ はとなり合う角です。和が $180^\circ$ なら、AD と BC が平行だとわかるだけです。` },
        { t: R`四角形 ABCD で、$\angle\mathrm B=85^\circ,\ \angle\mathrm D=95^\circ$ である。`, ok: true, why: R`$\angle\mathrm B$ と $\angle\mathrm D$ は向かい合う角で、和が $180^\circ$ です。` } ] } },

    { name: "接線と弦の角",
      body: [
        R`円の接線は、接点を通る半径に垂直です。円の外の点 P から 2 本の接線を引き、接点を S, T とします。直角三角形 OPS と OPT は、斜辺 OP が共通で $\mathrm{OS}=\mathrm{OT}$ なので合同です。だから $\mathrm{PS}=\mathrm{PT}$ です。`,
        R`次に、接点 A から弦 AB を引きます。接線と弦のつくる角は、その角の内側にある弧に対する円周角に等しくなります。図では $\angle\mathrm{TAB}=\angle\mathrm{ACB}$ です。これを、この単元では**接弦定理**と呼びます。`,
        { cap: "接線 AT と弦 AB。弧 AB に対する円周角が等しい", t: "円に点 A で接する水平な直線の上に T がある。円に内接する三角形 ABC と、A を通る直径 AD。角 TAB と角 ACB に太い印がある", draw: zuSetsugen },
        R`$\angle\mathrm{TAB}$ が鋭角のとき、直径 AD を引くと $\angle\mathrm{ABD}=90^\circ$ なので、$\angle\mathrm{ADB}=90^\circ-\angle\mathrm{DAB}$ です。AT は AD に垂直なので、$\angle\mathrm{TAB}=90^\circ-\angle\mathrm{DAB}$ です。等しい 2 つの角が見つかり、円周角の定理から $\angle\mathrm{ACB}=\angle\mathrm{ADB}$ です。鈍角のときは、A の反対側の角を調べると同じ結論になります。直角のときは AB が直径で、円周角も直角です。`,
        R`取り違えないために、順に見ます。接点はどこか。角の内側にある弧はどれか。その弧の外の円周上の点から、弧の両端を見た角はどれか。頂点が接点にない角には使えません。`,
        R`逆も成り立ちます。円に内接する三角形 ABC があり、直線 AB について C と反対側の点 T が $\angle\mathrm{TAB}=\angle\mathrm{ACB}$ をみたすなら、直線 AT はこの円の接線です。` ],
      ex: { q: R`円に内接する三角形 ABC がある。A における円の接線と、辺 BC の C を越える延長が点 T で交わり、$\angle\mathrm{ABC}=40^\circ,\ \angle\mathrm{ATC}=35^\circ$ である。$\angle\mathrm{BAC}$ の大きさを求めよ。`,
        fig: { t: "円に内接する三角形 ABC。A で円に接する直線と、辺 BC の C を越える延長が T で交わる。角 B は 40°、角 T は 35°", draw: zuSessen },
        steps: [
          [R`$\angle\mathrm{TAC}=\angle\mathrm{ABC}=40^\circ$`, "接線 AT と弦 AC のつくる角です。内側にあるのは弧 AC なので、弧 AC に対する円周角をさがします。"],
          [R`$\angle\mathrm{ACB}=40^\circ+35^\circ=75^\circ$`, "三角形 ACT の、頂点 C の外角です。"],
          [R`$\angle\mathrm{BAC}=180^\circ-40^\circ-75^\circ=65^\circ$`, "三角形 ABC の角の和です。"] ],
        a: R`$\angle\mathrm{BAC}=65^\circ$` },
      check: { type: "multi", q: R`円に内接する四角形 ABCD がある。A における円の接線の上に、直線 AB について C, D と反対側にある点 T をとる。$\angle\mathrm{TAB}$ と必ず等しい角をすべて選べ。`, to: 5,
        fig: { t: "円に内接する四角形 ABCD と、対角線 AC、BD。A で円に接する水平な直線の上に点 T があり、角 TAB に印がある", draw: zuErabu }, opts: [
          { t: R`$\angle\mathrm{ACB}$`, ok: true, why: R`$\angle\mathrm{TAB}$ の内側にあるのは弧 AB です。C はその弧の外にあるので、$\angle\mathrm{ACB}$ は弧 AB に対する円周角です。` },
          { t: R`$\angle\mathrm{ADB}$`, ok: true, why: R`D も弧 AB の外にあります。$\angle\mathrm{ACB}$ と同じ、弧 AB に対する円周角です。` },
          { t: R`$\angle\mathrm{ABD}$`, why: "弧 AD に対する円周角です。A の反対側で、接線と弦 AD がつくる角に等しくなります。" },
          { t: R`$\angle\mathrm{BAC}$`, why: "弧 BC に対する円周角です。接線の角と頂点が同じ A で、となりにあるだけです。" },
          { t: R`$\angle\mathrm{ABC}$`, why: "頂点が弦 AB の端の B にあります。弧 AB の両端を見る角ではありません。" } ] } },

    { name: "方べきの定理", fig: "zukeiHouben",
      body: [
        R`点 P を通る 2 本の直線が、円と、それぞれ 2 点 A, B と 2 点 C, D で交わるとします。このとき $\mathrm{PA}\cdot\mathrm{PB}=\mathrm{PC}\cdot\mathrm{PD}$ です。これが**方べきの定理**です。P は、円の内部でも外部でもかまいません。`,
        R`理由は相似です。P が内部にあるときは、対頂角と、同じ弧 BC に対する円周角 $\angle\mathrm{PAC}=\angle\mathrm{PDB}$ が等しいので、三角形 PAC と PDB は相似です。$\mathrm{PA}:\mathrm{PD}=\mathrm{PC}:\mathrm{PB}$ から、上の式が出ます。P が外部にあるときも、内接四角形の外角から、同じ 2 つの三角形が相似になります。`,
        R`P が外部にあり、片方の直線が点 T で接するときは、$\mathrm{PT}^2=\mathrm{PC}\cdot\mathrm{PD}$ です。接弦定理から、三角形 PTC と PDT が相似になるからです。`,
        R`長さは、4 つとも P から測ります。PA に掛ける相手は、同じ直線の上の PB です。弦の長さ AB や、別の直線の PC は掛けません。`,
        R`図で直線の傾きを変えても、$\mathrm{PA}\cdot\mathrm{PB}$ は変わりません。半径を $r$ として中心 O を通る直線で計算すると、この値は、P が内部なら $r^2-\mathrm{OP}^2$、外部なら $\mathrm{OP}^2-r^2$ です。`,
        R`逆も成り立ちます。線分 AB と CD が点 P で交わるか、AB と CD の延長どうしが点 P で交わり、$\mathrm{PA}\cdot\mathrm{PB}=\mathrm{PC}\cdot\mathrm{PD}$ なら、4 点 A, B, C, D は 1 つの円の上にあります。P が線分 AB の上、線分 CD の延長の上にあるときは、積が等しくても、1 つの円にはのりません。1 点 P が、円の内部と外部の両方にあることになるからです。` ],
      ex: { q: R`円の外部の点 P を通る直線が、円と 2 点 A, B で交わり、P, A, B の順に並ぶ。P を通る別の直線が、円と 2 点 C, D で交わり、P, C, D の順に並ぶ。$\mathrm{PA}=4,\ \mathrm{AB}=5,\ \mathrm{PC}=3$ である。CD の長さを求めよ。また、P から円に引いた接線の接点を T とするとき、PT の長さを求めよ。`,
        fig: { t: "円の外の点 P から引いた 2 本の直線と 1 本の接線。1 本は A、B、もう 1 本は C、D で円と交わり、接線は T で接する。PA が 4、AB が 5、PC が 3", draw: zuHoubeki },
        steps: [
          [R`$\mathrm{PB}=4+5=9$`, "P から測った長さに直します。"],
          [R`$4\cdot9=3\cdot\mathrm{PD}$ より $\mathrm{PD}=12$`, R`$\mathrm{PA}\cdot\mathrm{PB}=\mathrm{PC}\cdot\mathrm{PD}$ です。`],
          [R`$\mathrm{CD}=12-3=9$`, "弦の長さに戻します。"],
          [R`$\mathrm{PT}^2=36$ より $\mathrm{PT}=6$`, "接線では、同じ長さを 2 回掛けます。"] ],
        a: R`$\mathrm{CD}=9,\ \mathrm{PT}=6$` },
      check: { type: "num", q: R`円の弦 AB と弦 CD が、円の内部の点 P で交わっている。$\mathrm{PA}=3,\ \mathrm{PB}=8,\ \mathrm{PC}=4$ のとき、CD の長さを求めよ。`, ans: 10, tol: 0, to: 6,
        traps: [[6, "PD の長さです。P は円の内部にあるので、CD は PC と PD の和です。"], [2, "PD から PC を引いています。引くのは、P が円の外部にあるときです。"], [5.5, R`$\mathrm{PA}\cdot\mathrm{PC}=\mathrm{PB}\cdot\mathrm{PD}$ としています。掛けるのは、同じ直線の上の 2 つです。`]],
        after: R`$3\cdot8=4\cdot\mathrm{PD}$ より $\mathrm{PD}=6$ なので、$\mathrm{CD}=4+6=10$ です。` } },

    { name: "2 つの円と作図",
      body: [
        R`半径 5 の円と半径 2 の円の位置関係は、中心の間の距離 $d$ を、半径の和 7 と差 3 に比べて決めます。`,
        { cap: "半径 5 と 2 の円の位置関係", t: "大小 2 つの円の図が 5 つ。離れている図、外側で 1 点だけ触れる図、2 点で交わる図、内側で 1 点だけ触れる図、大きい円が小さい円をふくむ図", draw: zuIchi },
        R`順に、離れている、**外接**する、2 点で交わる、**内接**する、大きい円が小さい円をふくむ、の 5 つです。接する 2 つの円の接点は、2 つの中心を通る直線の上にあります。`,
        R`2 つの円の両方に接する直線を**共通接線**といいます。本数は、順に 4, 3, 2, 1, 0 です。2 つの円が接線の同じ側にあれば**共通外接線**、反対側にあれば**共通内接線**です。`,
        R`接点の間の長さは、直角三角形で求めます。接点を通る半径は、どちらも接線に垂直です。だから、一方の中心から、もう一方の半径かその延長に垂線を下ろすと、長方形と直角三角形ができます。`,
        R`**作図**では、定規で直線を引くことと、コンパスで円をかくことだけを使います。線分を $2:1$ に分ける点は、別の直線に等しい長さを 3 回とり、平行線で写して作ります。`,
        R`長さ 1 と $a$ から $\sqrt a$ も作れます。$\mathrm{AB}=1,\ \mathrm{BC}=a$ となる点 A, B, C をこの順に一直線に並べ、AC を直径とする円をかきます。B を通り AC に垂直な弦は、B で二等分されます。その半分を $h$ とすると、方べきの定理から $h^2=1\cdot a$、つまり $h=\sqrt a$ です。` ],
      ex: { q: R`半径 11 の円 O と半径 4 の円 $\mathrm{O'}$ があり、中心の間の距離は 25 である。共通外接線の 1 つと円 O, $\mathrm{O'}$ の接点を A, B、共通内接線の 1 つと円 O, $\mathrm{O'}$ の接点を C, D とする。AB と CD の長さを求めよ。`,
        fig: { t: "大きい円 O と小さい円 O′。2 つの円の上側で接する共通外接線の接点が A、B。2 つの円の間を通る共通内接線の接点が C、D。O′ から半径 OA に垂線 O′H が引いてある", draw: zuKyotsu },
        steps: [
          [R`$\mathrm{O'}$ から半径 OA に垂線 $\mathrm{O'H}$ を下ろすと $\mathrm{OH}=11-4=7$`, R`四角形 $\mathrm{AHO'B}$ は長方形で、$\mathrm{AH}=\mathrm{O'B}=4$ です。`],
          [R`$\mathrm{AB}=\mathrm{HO'}=\sqrt{25^2-7^2}=24$`, R`直角三角形 $\mathrm{OHO'}$ の斜辺は、中心の間の距離です。`],
          [R`共通内接線では、半径 OC の C を越える延長に垂線を下ろすので、1 辺が $11+4=15$ になる`, "2 つの円が接線の反対側にあるので、差が和に変わります。"],
          [R`$\mathrm{CD}=\sqrt{25^2-15^2}=20$`, "斜辺は、同じ 25 です。"] ],
        a: R`$\mathrm{AB}=24,\ \mathrm{CD}=20$` },
      check: { type: "digits", q: R`半径 5 の円と半径 3 の円があり、中心の間の距離を $d$ とする。共通接線がちょうど 2 本引けるのは $[ア]<d<[イ]$ のときである。$d=10$ のとき、共通内接線の接点の間の長さは $[ウ]$ である。また、長さ $\sqrt6$ の線分を作図するには、$\mathrm{AB}=2,\ \mathrm{BC}=[エ]$ となる点 A, B, C をこの順に一直線に並べ、AC を直径とする円をかき、B を通り AC に垂直な弦の半分をとればよい。`, ans: { "ア": "2", "イ": "8", "ウ": "6", "エ": "3" }, to: 7,
        traps: [["ア", "0", "2 つの円が 2 点で交わる範囲です。中心が近すぎると、大きい円が小さい円をふくみます。"], ["ウ", "9", R`$\sqrt{10^2-(5-3)^2}$ は約 9.8 で、共通外接線のほうの長さです。共通内接線では、半径の和を使います。`], ["エ", "6", R`弦の半分を $h$ とすると、$h^2=\mathrm{AB}\cdot\mathrm{BC}$ です。AB が 1 のときの作り方を、そのまま使っています。`], ["エ", "4", "AC の長さを 6 にしています。足して 6 でなく、AB と BC を掛けて 6 にします。"]],
        after: R`2 点で交わるのは、$5-3<d<5+3$ のときです。$d=10$ のとき、共通内接線の接点の間は $\sqrt{10^2-(5+3)^2}=6$ です。弦の半分を $h$ とすると、方べきの定理から $h^2=\mathrm{AB}\cdot\mathrm{BC}$ です。$h=\sqrt6$ にするので、$\mathrm{BC}=3$ です。` } },

    { name: "空間の図形",
      body: [
        R`空間の 2 直線は、交わるか、平行か、**ねじれの位置**（同じ平面の上にない）のどれかです。ねじれの位置の 2 直線のつくる角は、一方を平行に動かして交わらせ、そこで測ります。`,
        R`直線が、平面 $\alpha$ の上のすべての直線に垂直なとき、その直線は $\alpha$ に垂直だといいます。$\alpha$ の上の平行でない 2 直線に垂直なら、それだけで $\alpha$ に垂直です。`,
        { cap: "P から平面 α と直線 ℓ へ引いた垂線", t: "平面 α の上に直線 ℓ。α の外の点 P から α に下ろした垂線の足 O、O から ℓ に下ろした垂線の足 H、ℓ の上の点 A。三角形 POH に色が付いている", draw: zuSansui },
        R`平面 $\alpha$ の外の点 P から $\alpha$ に垂線 PO を、O から $\alpha$ の上の直線 $\ell$ に垂線 OH を下ろします。$\ell$ は OH と PO の両方に垂直なので、平面 POH に垂直です。だから PH も $\ell$ に垂直です。これを**三垂線の定理**といいます。`,
        R`2 つの平面のつくる角は、交わりの直線に垂直な直線を、それぞれの平面の上に引いて測ります。図の $\angle\mathrm{PHO}$ は、$\alpha$ と、P と $\ell$ をふくむ平面のつくる角です。`,
        R`平面だけで囲まれた立体を**多面体**といいます。へこみのない多面体では、頂点の数を $v$、辺の数を $e$、面の数を $f$ とすると、$v-e+f=2$ です。これを**オイラーの多面体定理**といいます。1 本の辺は 2 つの面に共有されるので、辺の数は、面ごとの辺の数の合計を 2 で割って数えます。`,
        R`どの面も合同な正多角形で、どの頂点にも同じ数の面が集まる、へこみのない多面体を**正多面体**といいます。正四面体、正六面体（立方体）、正八面体、正十二面体、正二十面体の 5 種類だけです。` ],
      ex: { q: R`平面 $\alpha$ の上に直線 $\ell$ があり、$\alpha$ の外の点 P から $\alpha$ に下ろした垂線の足を O、O から $\ell$ に下ろした垂線の足を H とする。$\ell$ の上に点 A をとると、$\mathrm{PO}=4,\ \mathrm{OH}=3,\ \mathrm{AH}=12$ である。PA の長さを求めよ。`,
        steps: [
          [R`$\mathrm{PH}=\sqrt{4^2+3^2}=5$`, R`PO は $\alpha$ に垂直なので、$\alpha$ の上の OH とも垂直です。三角形 POH は直角三角形です。`],
          [R`$\mathrm{PO}\perp\alpha,\ \mathrm{OH}\perp\ell$ より $\mathrm{PH}\perp\ell$`, "三垂線の定理です。本文の図の形です。"],
          [R`$\mathrm{PA}=\sqrt{5^2+12^2}=13$`, "直角三角形 PHA で、三平方の定理を使います。"] ],
        a: R`$\mathrm{PA}=13$` },
      check: { type: "digits", q: R`立方体の 8 つの角を、どの角でも、1 つの頂点に集まる 3 本の辺の中点を通る平面で切り落とす。残った立体の面は $[アイ]$ 個、辺は $[ウエ]$ 本、頂点は $[オカ]$ 個である。`, ans: { "アイ": "14", "ウエ": "24", "オカ": "12" }, to: 8,
        fig: { t: "細い線の立方体の中に、辺の中点を結んだ立体。もとの正方形の面には小さい正方形が、切り落とした角には三角形ができている", draw: zuKadokiri },
        traps: [["ウエ", "48", "面ごとの辺の数を合計しただけです。1 本の辺を 2 回ずつ数えています。"], ["オカ", "24", "切り口の三角形 8 つの頂点を、別々に数えています。1 つの点を、となり合う 2 つの三角形が共有します。"], ["アイ", "12", "立方体のもとの面は 6 つです。そこに、角の数だけ新しい面がふえます。"]],
        after: R`面は、もとの面に残る正方形 6 個と、切り口の正三角形 8 個で 14 個です。辺は $(4\cdot6+3\cdot8)\div2=24$ 本です。頂点は、立方体の 12 本の辺の中点で 12 個です。$12-24+14=2$ で、オイラーの多面体定理と合います。` } }
  ],

  points: [
    [R`角 A の二等分線は BC を $\mathrm{AB}:\mathrm{AC}$ に内分し、外角の二等分線は $\mathrm{AB}:\mathrm{AC}$ に外分する`, R`角の二等分線や内心が見えたら使います。外角のほうは、$\mathrm{AB}=\mathrm{AC}$ のとき交点がありません。`],
    ["重心は中線、外心は辺の垂直二等分線、内心は角の二等分線、垂心は頂点からの垂線の交点", "点の名前が出たら、まずその線を引きます。外心と垂心は、三角形の外部に出ることがあります。"],
    [R`$\dfrac{\mathrm{AR}}{\mathrm{RB}}\cdot\dfrac{\mathrm{BP}}{\mathrm{PC}}\cdot\dfrac{\mathrm{CQ}}{\mathrm{QA}}=1$（チェバ、メネラウス）`, "3 頂点からの線が 1 点で交わればチェバ、頂点を通らない 1 本の直線が横切ればメネラウスです。頂点と交点を交互にたどります。"],
    ["1 辺は、残りの 2 辺の差より長く、和より短い。長い辺には、大きい角が向かい合う", "長さの範囲や、最短の道のりで使います。角の大小から辺の大小がわかるのは、同じ三角形の中だけです。"],
    [R`4 点が 1 つの円の上にある条件：同じ側で角が等しい、向かい合う角の和が $180^\circ$、外角が向かい合う内角に等しい`, "直角が 2 つあるとき、離れた所の角を移したいときに使います。角が等しいだけでは足りず、「同じ側」が必要です。"],
    ["接線と弦のつくる角は、その角の内側の弧に対する円周角に等しい（接弦定理）", "接線と、接点から引いた弦が見えたら使います。頂点が接点にない角には使えません。"],
    [R`$\mathrm{PA}\cdot\mathrm{PB}=\mathrm{PC}\cdot\mathrm{PD}$、接線なら $\mathrm{PT}^2=\mathrm{PC}\cdot\mathrm{PD}$（方べき）`, "1 点から円へ 2 本の直線が見えて、長さを求めるときに使います。長さは、いつも P から測ります。"],
    ["平面に垂直な直線は、平面の上のどの直線とも垂直。平行でない 2 直線に垂直なら、平面に垂直", "空間の図で直角三角形を見つけるときに使います。1 本の直線だけに垂直でも、平面に垂直とは言えません。"]
  ],

  basic: [
    { type: "choice", q: R`線分 AB を $1:3$ に外分する点 P の位置を、正しく表しているのはどれか。どの図でも、直線の目盛りは等間隔である。`, to: 0, opts: [
      { t: "P は A の左側で、A から目盛り 2 つ分、B から目盛り 6 つ分", draw: zuGai(-2), ok: true, why: R`$\mathrm{AP}:\mathrm{PB}=2:6=1:3$ です。比の数が小さい A の外側にあります。` },
      { t: "P は B の右側で、B から目盛り 2 つ分、A から目盛り 6 つ分", draw: zuGai(6), why: R`$\mathrm{AP}:\mathrm{PB}=6:2=3:1$ です。A からの距離と B からの距離が逆です。` },
      { t: "P は A と B の間で、A から目盛り 1 つ分、B から目盛り 3 つ分", draw: zuGai(1), why: R`$1:3$ に内分する点です。外分点は、線分 AB の外側にあります。` },
      { t: "P は B の右側で、B から目盛り 4 つ分、A から目盛り 8 つ分", draw: zuGai(8), why: R`$\mathrm{AP}:\mathrm{PB}=8:4=2:1$ です。P から両端までの長さを比べます。` } ] },
    { type: "digits", q: R`三角形 ABC で、$\mathrm{AB}=12,\ \mathrm{BC}=10,\ \mathrm{CA}=8$ である。内心を I、直線 AI と辺 BC の交点を D とすると、$\mathrm{BD}=[ア]$ であり、$\mathrm{AI}:\mathrm{ID}=[イ]:[ウ]$ である。比は、最も簡単な整数の比で答えよ。`, ans: { "ア": "6", "イ": "2", "ウ": "1" }, to: 1,
      traps: [["ア", "5", "BC の中点をとっています。AI は角 A の二等分線で、中線ではありません。"], ["ア", "4", "DC の長さです。"], ["イ", "3", R`$\mathrm{AB}:\mathrm{AC}$ を答えています。AI と ID の比は、三角形 ABD で、角 B の二等分線 BI を見て求めます。`]],
      after: R`$\mathrm{BD}:\mathrm{DC}=12:8=3:2$ なので $\mathrm{BD}=6$ です。三角形 ABD で、BI は角 B の二等分線です。$\mathrm{AI}:\mathrm{ID}=\mathrm{AB}:\mathrm{BD}=12:6=2:1$ です。` },
    { type: "digits", q: R`$\angle\mathrm A=90^\circ$ で、$\mathrm{AB}\ne\mathrm{AC}$ の直角三角形 ABC がある。外心は [ア]、垂心は [イ]、重心は [ウ]、内心は [エ] にある。`, ans: { "ア": 2, "イ": 0, "ウ": 3, "エ": 3 }, to: 1,
      sets: [{ for: ["ア", "イ", "ウ", "エ"], rep: true, opts: ["頂点 A", "辺 BC の上で、中点とは異なる点", "辺 BC の中点", "三角形の内部"] }],
      traps: [["ア", 0, "垂心の位置です。頂点 A から B, C までの距離は等しくありません。"], ["ア", 3, "外心が内部にあるのは、鋭角三角形のときです。"], ["イ", 2, "外心の位置です。BC の中点は、3 頂点から等しい距離にあります。"], ["イ", 1, "A から BC に下ろした垂線の足です。残りの 2 本の垂線は、辺 BA と辺 CA そのものです。"], ["イ", 3, "垂心が内部にあるのは、鋭角三角形のときです。"], ["ウ", 2, "BC の中点は、中線の端です。重心は、中線を頂点のほうから 2 : 1 に分けます。"], ["エ", 1, "角 A の二等分線と BC の交点です。内心は 3 辺から等しい距離にあり、内部です。"]],
      after: R`斜辺 BC は外接円の直径なので、外心は BC の中点です。B から AC への垂線は BA、C から AB への垂線は CA なので、垂心は A です。重心と内心は、いつも内部です。` },
    { type: "digits", q: R`三角形 ABC の辺 AB を $1:2$ に内分する点を R、辺 CA を $3:2$ に内分する点を Q とし、線分 BQ と CR の交点を O、直線 AO と辺 BC の交点を P とする。$\mathrm{BP}:\mathrm{PC}=[ア]:[イ]$、$\mathrm{CO}:\mathrm{OR}=[ウ]:[エ]$ である。比は、最も簡単な整数の比で答えよ。`, ans: { "ア": "4", "イ": "3", "ウ": "9", "エ": "4" }, to: 2,
      traps: [["ア", "3", R`比が逆になっています。$\dfrac{\mathrm{AR}}{\mathrm{RB}}\cdot\dfrac{\mathrm{CQ}}{\mathrm{QA}}=\dfrac34$ の逆数が $\dfrac{\mathrm{BP}}{\mathrm{PC}}$ です。`], ["ウ", "4", R`$\dfrac{\mathrm{RO}}{\mathrm{OC}}=\dfrac49$ を、そのままの順で書いています。聞かれているのは $\mathrm{CO}:\mathrm{OR}$ です。`], ["ウ", "3", R`メネラウスの式に $\dfrac{\mathrm{AR}}{\mathrm{RB}}$ を入れています。三角形 ARC の辺 AR の延長の上の交点は B なので、$\dfrac{\mathrm{AB}}{\mathrm{BR}}=\dfrac32$ を使います。`]],
      after: R`チェバの定理から $\dfrac12\cdot\dfrac{\mathrm{BP}}{\mathrm{PC}}\cdot\dfrac32=1$ で、$\mathrm{BP}:\mathrm{PC}=4:3$ です。三角形 ARC と直線 BQ でメネラウスの定理を使うと、$\dfrac32\cdot\dfrac{\mathrm{RO}}{\mathrm{OC}}\cdot\dfrac32=1$ で、$\mathrm{CO}:\mathrm{OR}=9:4$ です。` },
    { type: "digits", q: R`三角形 ABC の辺 BC の C を越える延長の上に、$\mathrm{BC}:\mathrm{CD}=2:1$ となる点 D をとる。辺 AB を $1:2$ に内分する点を E とし、線分 DE と辺 AC の交点を F とする。$\mathrm{AF}:\mathrm{FC}=[ア]:[イ]$、$\mathrm{EF}:\mathrm{FD}=[ウ]:[エ]$ である。比は、最も簡単な整数の比で答えよ。`, ans: { "ア": "3", "イ": "2", "ウ": "2", "エ": "3" }, to: 2,
      fig: { t: "三角形 ABC の辺 BC を C の側へ延長した先に D。辺 AB の上に E があり、線分 DE が辺 AC と F で交わる", draw: zuMene },
      traps: [["ア", "1", R`$\dfrac{\mathrm{BD}}{\mathrm{DC}}$ の所に、$\dfrac{\mathrm{BC}}{\mathrm{CD}}=2$ を入れています。B から D まで進み、D から C へ戻ります。$\dfrac{\mathrm{BD}}{\mathrm{DC}}=3$ です。`], ["ア", "2", "比が逆です。式の最後は、C から F、F から A の順です。"], ["ウ", "3", R`$\mathrm{DF}:\mathrm{FE}=3:2$ を、そのままの順で書いています。`]],
      after: R`三角形 ABC と直線 DE で、$\dfrac{\mathrm{AE}}{\mathrm{EB}}\cdot\dfrac{\mathrm{BD}}{\mathrm{DC}}\cdot\dfrac{\mathrm{CF}}{\mathrm{FA}}=\dfrac12\cdot3\cdot\dfrac{\mathrm{CF}}{\mathrm{FA}}=1$ より $\mathrm{AF}:\mathrm{FC}=3:2$ です。三角形 BDE と直線 AC で、$\dfrac{\mathrm{BC}}{\mathrm{CD}}\cdot\dfrac{\mathrm{DF}}{\mathrm{FE}}\cdot\dfrac{\mathrm{EA}}{\mathrm{AB}}=2\cdot\dfrac{\mathrm{DF}}{\mathrm{FE}}\cdot\dfrac13=1$ より $\mathrm{EF}:\mathrm{FD}=2:3$ です。` },
    { type: "digits", q: R`三角形 ABC で、$\mathrm{AB}=9,\ \mathrm{AC}=5$ とし、辺 BC の中点を M とする。BC の長さを変えるとき、AM のとりうる値の範囲は $[ア]<\mathrm{AM}<[イ]$ である。`, ans: { "ア": "2", "イ": "7" }, to: 3,
      traps: [["ア", "4", R`$9-5$ と $9+5$ は、AM の 2 倍の範囲です。AM を 2 倍に延長した三角形で考えます。`]],
      after: R`AM の M を越える延長の上に、$\mathrm{MN}=\mathrm{AM}$ となる点 N をとります。対角線が互いに他を二等分するので、四角形 ABNC は平行四辺形で、$\mathrm{BN}=\mathrm{AC}=5$ です。三角形 ABN で $9-5<\mathrm{AN}<9+5$ なので、$2<\mathrm{AM}<7$ です。` },
    { type: "multi", q: "鋭角三角形 ABC で、A, B, C から向かい合う辺に下ろした垂線の足を、それぞれ D, E, F とし、垂心を H とする。必ず 1 つの円の上にある 4 点の組をすべて選べ。", to: 4,
      fig: { t: "鋭角三角形 ABC の 3 頂点から向かい合う辺へ下ろした垂線 AD、BE、CF が、H で交わる。D、E、F には直角の印がある", draw: z => zuSuikei(z, 1) }, opts: [
        { t: "A, F, H, E", ok: true, why: R`$\angle\mathrm{AFH}=\angle\mathrm{AEH}=90^\circ$ で、向かい合う角の和が $180^\circ$ です。AH が直径です。` },
        { t: "B, C, E, F", ok: true, why: R`$\angle\mathrm{BEC}=\angle\mathrm{BFC}=90^\circ$ です。BC が直径です。` },
        { t: "A, B, D, E", ok: true, why: R`$\angle\mathrm{ADB}=\angle\mathrm{AEB}=90^\circ$ です。AB が直径です。` },
        { t: "A, B, H, C", why: R`A と H は BC の同じ側にあるので、$\angle\mathrm{BAC}=\angle\mathrm{BHC}$ でなければなりません。実際は、鋭角と鈍角です。` },
        { t: "D, E, F, H", why: "H は、三角形 DEF の内部にあります。3 点 D, E, F を通る円の周上にはありません。" } ] },
    { type: "num", q: R`円に内接する四角形 ABCD がある。辺 AB の B を越える延長と、辺 DC の C を越える延長が点 E で交わり、辺 AD の D を越える延長と、辺 BC の C を越える延長が点 F で交わる。$\angle\mathrm{AED}=30^\circ,\ \angle\mathrm{AFB}=40^\circ$ のとき、$\angle\mathrm{BAD}$ の大きさを求めよ。`, ans: 55, tol: 0, unit: "°", to: 4,
      fig: { t: "円に内接する四角形 ABCD。AB と DC の延長が E で、AD と BC の延長が F で交わる。角 E が 30°、角 F が 40°", draw: zuShihen },
      traps: [[110, R`$180^\circ-30^\circ-40^\circ$ は、$\angle\mathrm{BAD}$ の 2 倍です。`], [125, R`$\angle\mathrm{BCD}$ の大きさです。向かい合う角の和は $180^\circ$ です。`], [70, R`$30^\circ$ と $40^\circ$ を足しただけです。三角形 ADE と ABF の角の和を使います。`]],
      after: R`$\angle\mathrm{BAD}=x$ とおきます。三角形 ADE から $\angle\mathrm{ADC}=150^\circ-x$、三角形 ABF から $\angle\mathrm{ABC}=140^\circ-x$ です。この 2 つは向かい合う角なので、和は $180^\circ$ です。$290^\circ-2x=180^\circ$ より $x=55^\circ$ です。` },
    { type: "choice", q: R`円の外部の点 P からこの円に引いた 2 本の接線の接点を A, B とすると、$\angle\mathrm{APB}=50^\circ$ である。この円の周上に、A, B と異なる点 C をとる。$\angle\mathrm{ACB}$ の大きさとして考えられるものを、すべて挙げているのはどれか。`, to: 5, opts: [
      { t: R`$65^\circ$ と $115^\circ$`, ok: true, why: R`$\mathrm{PA}=\mathrm{PB}$ なので $\angle\mathrm{PAB}=65^\circ$ です。C が、AB について P と反対側にあれば、接弦定理から $65^\circ$ です。P と同じ側にあれば、$180^\circ-65^\circ=115^\circ$ です。` },
      { t: R`$65^\circ$ だけ`, why: "C が、AB について P と同じ側にある場合を落としています。" },
      { t: R`$50^\circ$ と $130^\circ$`, why: R`円の中心を O とすると、$130^\circ$ は中心角 $\angle\mathrm{AOB}$ です。円周角は、その半分です。` },
      { t: R`$40^\circ$ と $140^\circ$`, why: R`$90^\circ-50^\circ$ としています。二等辺三角形 PAB の等しい角は $\dfrac{180^\circ-50^\circ}2$ です。` } ] },
    { type: "num", q: R`三角形 ABC で、$\mathrm{AB}=9,\ \mathrm{BC}=10,\ \mathrm{CA}=7$ である。内接円と辺 BC の接点を D とするとき、BD の長さを求めよ。`, ans: 6, tol: 0, to: 5,
      traps: [[5, "接点を BC の中点としています。中点になるのは、AB＝AC のときです。"], [4, "CD の長さです。"], [5.625, "角 A の二等分線と BC の交点までの長さです。その点は、内接円の接点とは一般に違います。"]],
      after: R`1 点から引いた 2 本の接線の長さは等しいので、内接円と辺 CA, AB の接点を E, F とし、$\mathrm{BD}=\mathrm{BF}=x$ とおきます。$\mathrm{CD}=\mathrm{CE}=10-x,\ \mathrm{AF}=\mathrm{AE}=9-x$ です。$\mathrm{CA}=(9-x)+(10-x)=7$ より $x=6$ です。` },
    { type: "multi", q: R`異なる 2 直線 AB, CD が点 P で交わっている。P は A, B, C, D のどれとも異なる。次のうち、4 点 A, B, C, D が 1 つの円の上にあると言えるものをすべて選べ。`, to: 6, opts: [
        { t: R`P は線分 AB の上にも線分 CD の上にもあり、$\mathrm{PA}=2$, $\mathrm{PB}=9$, $\mathrm{PC}=3$, $\mathrm{PD}=6$ である。`, ok: true, why: R`$2\cdot9=3\cdot6$ で、P はどちらの線分の上にもあります。方べきの定理の逆が使えます。` },
        { t: R`P, A, B と P, C, D が、それぞれこの順に並び、$\mathrm{PA}=3$, $\mathrm{AB}=5$, $\mathrm{PC}=4$, $\mathrm{CD}=2$ である。`, ok: true, why: R`$\mathrm{PB}=8$, $\mathrm{PD}=6$ なので $3\cdot8=4\cdot6$ です。P はどちらの線分でも延長の上にあり、逆が使えます。` },
        { t: R`P, A, B と P, C, D が、それぞれこの順に並び、$\mathrm{PA}=3$, $\mathrm{AB}=8$, $\mathrm{PC}=4$, $\mathrm{CD}=6$ である。`, why: R`$3\cdot8=4\cdot6$ は、弦の長さを掛けた式です。P から測ると $3\cdot11=33,\ 4\cdot10=40$ で、等しくありません。` },
        { t: R`P は線分 AB の上にあり、P, C, D はこの順に並び、$\mathrm{PA}=2$, $\mathrm{PB}=9$, $\mathrm{PC}=3$, $\mathrm{PD}=6$ である。`, why: "積は等しくても、P は線分 AB の上、線分 CD の延長の上です。A, B を通る円では P は内部、C, D を通る円では P は外部なので、4 点は 1 つの円にのりません。" } ] },
    { type: "digits", q: R`2 つの円が 2 点 A, B で交わっている。2 つの円の共通接線の 1 つが、それぞれの円と点 C, D で接している。直線 AB と線分 CD の交点を M とすると、M, A, B の順に並び、$\mathrm{CD}=12,\ \mathrm{AB}=5$ である。このとき、$\mathrm{MC}=[ア],\ \mathrm{MA}=[イ]$ である。`, ans: { "ア": "6", "イ": "4" }, to: 6,
      fig: { t: "2 点 A、B で交わる大小 2 つの円。上側の共通接線が C と D で接し、直線 AB の延長が線分 CD と M で交わる", draw: zuGen },
      traps: [["イ", "9", "MB の長さです。M に近いほうが A です。"]],
      after: R`M から、2 つの円の両方に方べきの定理を使うと、$\mathrm{MC}^2=\mathrm{MA}\cdot\mathrm{MB}=\mathrm{MD}^2$ です。だから M は CD の中点で、$\mathrm{MC}=6$ です。$\mathrm{MA}=x$ とおくと $x(x+5)=36$ で、$(x-4)(x+9)=0$ より $x=4$ です。` },
    { type: "choice", q: R`空間の異なる 2 直線 $m,\ n$ について、次の (a), (b) の正誤は、(a) が [ア]、(b) が [イ] である。正しい組み合わせを 1 つ選べ。
(a)　$m$ と $n$ がどちらも平面 $\alpha$ に垂直ならば、$m$ と $n$ は平行である。
(b)　$m$ と $n$ がどちらも直線 $\ell$ に垂直ならば、$m$ と $n$ は平行である。`, cols: ["ア", "イ"], to: 8, opts: [
      { t: ["正", "誤"], ok: true, why: "(a) は正しい文です。(b) は、立方体の 1 つの頂点に集まる 3 本の辺を考えます。1 本に垂直な残りの 2 本は、平行でなく、垂直に交わっています。" },
      { t: ["正", "正"] }, { t: ["誤", "正"] }, { t: ["誤", "誤"] } ],
      traps: [["ア", "誤", "(a) は、机にまっすぐ立てた 2 本の鉛筆の関係です。同じ平面に垂直な 2 直線は平行です。"], ["イ", "正", "(b) は、平面の上だけなら正しい文です。空間では、交わることも、ねじれの位置になることもあります。"]] },
    { type: "num", q: R`立方体 ABCD-EFGH で、ねじれの位置にある 2 直線 AC と BG のつくる角の大きさを求めよ。$0^\circ$ 以上 $90^\circ$ 以下で答えよ。`, ans: 60, tol: 0, unit: "°", to: 8,
      fig: { t: "立方体 ABCD-EFGH。下の面が ABCD、上の面が EFGH で、E は A の真上にある。下の面の対角線 AC と、右の面の対角線 BG が太い", draw: zuRippou },
      traps: [[90, "交わらないことと、垂直なことは別です。一方を平行に動かして、交わらせて測ります。"], [45, "BG と辺 BC のつくる角です。AC を平行に動かした直線と比べます。"]],
      after: R`AC は EG に平行なので、$\angle\mathrm{BGE}$ を求めます。BG, GE, EB は、どれも立方体の面の対角線で長さが等しいので、三角形 BGE は正三角形です。角は $60^\circ$ です。` }
  ],

  kyote: [
    { id: "maru", title: "1 つの円にのる 4 点", min: 14,
      lead: [
        R`三角形 ABC で、$\mathrm{AB}=6,\ \mathrm{AC}=8$ とする。辺 AB を $2:1$ に内分する点を D とし、辺 AC の上に、両端と異なる点 E をとる。線分 BE と線分 CD の交点を F とする。`,
        "辺 BC の長さは、次の**仮定**が成り立つように決める。",
        "**仮定**　4 点 A, D, F, E は、1 つの円の上にある。",
        { cap: "図 1　参考図", t: "三角形 ABC の辺 AB の上に D、辺 AC の上に E があり、BE と CD が F で交わる。A、D、F、E を通る円がかいてある", draw: z => zuMaru(z) } ],
      qs: [
        { type: "digits", q: R`(1)　$\mathrm{AE}:\mathrm{EC}=1:1$ とする。三角形 ADC と [ア] にメネラウスの定理を用いると、$\mathrm{CF}:\mathrm{FD}=[イ]:1$ である。同様に考えると、$\mathrm{BF}:\mathrm{FE}=[ウ]:1$ である。`, ans: { "ア": 2, "イ": "3", "ウ": "1" }, to: 2,
          sets: [{ for: ["ア"], opts: ["直線 AB", "直線 AF", "直線 BE", "直線 BC"] }],
          traps: [["ア", 0, "直線 AB は、三角形 ADC の頂点 A と D を通ります。頂点を通る直線は使えません。"], ["ア", 1, "直線 AF は、頂点 A を通ります。"], ["ア", 3, "直線 BC は、頂点 C を通ります。CD の上の F も通りません。"], ["イ", "2", R`$\dfrac{\mathrm{AB}}{\mathrm{BD}}$ の所に、$\dfrac{\mathrm{AD}}{\mathrm{DB}}=2$ を入れています。`]],
          after: R`三角形 ADC と直線 BE で、$\dfrac{\mathrm{AB}}{\mathrm{BD}}\cdot\dfrac{\mathrm{DF}}{\mathrm{FC}}\cdot\dfrac{\mathrm{CE}}{\mathrm{EA}}=3\cdot\dfrac{\mathrm{DF}}{\mathrm{FC}}\cdot1=1$ より $\mathrm{CF}:\mathrm{FD}=3:1$ です。三角形 ABE と直線 CD で、$\dfrac{\mathrm{AD}}{\mathrm{DB}}\cdot\dfrac{\mathrm{BF}}{\mathrm{FE}}\cdot\dfrac{\mathrm{EC}}{\mathrm{CA}}=2\cdot\dfrac{\mathrm{BF}}{\mathrm{FE}}\cdot\dfrac12=1$ より $\mathrm{BF}:\mathrm{FE}=1:1$ です。` },
        { type: "digits", q: R`(1) の続き　仮定の円に、点 B から方べきの定理を用いると、$\mathrm{BD}\cdot\mathrm{BA}=\mathrm{BF}\cdot{}$[ア] である。したがって、$\mathrm{BE}=[イ]\sqrt{[ウ]}$ である。根号の中は、最も小さい自然数にして答えよ。`, ans: { "ア": 1, "イ": "2", "ウ": "6" }, to: 6,
          sets: [{ for: ["ア"], opts: [R`$\mathrm{FE}$`, R`$\mathrm{BE}$`, R`$\mathrm{BC}$`, R`$\mathrm{CD}$`] }],
          traps: [["ア", 0, "FE は弦の長さです。もう一方の交点 E までを、B から測ります。"], ["ア", 2, "C は、仮定の円の上の点ではありません。"], ["ア", 3, "CD は、B を通らない直線の上の長さです。"], ["イ", "4", R`BD に、AD の長さ 4 を入れています。$\mathrm{BD}=2$ です。`]],
          after: R`$\mathrm{BD}=2,\ \mathrm{BA}=6$ なので、左辺は 12 です。(1) から $\mathrm{BF}=\dfrac12\mathrm{BE}$ なので、$\dfrac12\mathrm{BE}^2=12$、$\mathrm{BE}=2\sqrt6$ です。` },
        { type: "digits", q: R`(2)　3 点 B, D, F を通る円と辺 BC の交点のうち、B と異なるものを K とする。四角形 BKFD は円に内接するので、$\angle\mathrm{BKF}={}$[ア] である。また、仮定から [ア] は [イ] に等しいので、4 点 C, E, F, K は 1 つの円の上にある。`, ans: { "ア": 3, "イ": 0 }, to: 4,
          fig: { cap: "図 2　参考図", t: "図 1 と同じ三角形 ABC と点 D、E、F。B、D、F を通る円と辺 BC の交点が K。もう 1 つ、C、E、F、K を通る円がかいてある", draw: z => zuMaru(z, 1) },
          sets: [{ for: ["ア", "イ"], opts: [R`$\angle\mathrm{FEC}$`, R`$\angle\mathrm{AEF}$`, R`$\angle\mathrm{BDF}$`, R`$\angle\mathrm{ADF}$`, R`$\angle\mathrm{DFE}$`] }],
          traps: [["ア", 2, R`$\angle\mathrm{BKF}$ と $\angle\mathrm{BDF}$ は、四角形 BKFD の向かい合う角です。等しいのでなく、和が $180^\circ$ です。`], ["イ", 1, R`$\angle\mathrm{ADF}$ と $\angle\mathrm{AEF}$ は、四角形 ADFE の向かい合う角です。和が $180^\circ$ です。`], ["イ", 4, R`四角形 ADFE で、$\angle\mathrm{DFE}$ は $\angle\mathrm A$ と向かい合う角です。`]],
          after: R`四角形 BKFD は円に内接するので、頂点 D の外角 $\angle\mathrm{ADF}$ は、向かい合う $\angle\mathrm{BKF}$ に等しくなります。四角形 ADFE でも同じように、頂点 E の外角 $\angle\mathrm{FEC}$ が $\angle\mathrm{ADF}$ に等しくなります。四角形 CEFK で、頂点 K の外角 $\angle\mathrm{BKF}$ が、向かい合う $\angle\mathrm{FEC}$ に等しいので、4 点は 1 つの円の上にあります。` },
        { type: "digits", q: R`(2) の続き　点 B と点 C で、図 2 の 2 つの円に方べきの定理を用いて、得られた式の両辺を足すと、$\mathrm{BC}^2={}$[ア] となる。したがって、$\mathrm{AE}:\mathrm{EC}=1:1$ のとき、$\mathrm{BC}=[イ]\sqrt{[ウエ]}$ である。根号の中は、最も小さい自然数にして答えよ。`, ans: { "ア": 2, "イ": "2", "ウエ": "11" }, to: 6,
          sets: [{ for: ["ア"], opts: [R`$\mathrm{BF}^2+\mathrm{CF}^2$`, R`$\mathrm{BF}\cdot\mathrm{FE}+\mathrm{CF}\cdot\mathrm{FD}$`, R`$\mathrm{BF}\cdot\mathrm{BE}+\mathrm{CF}\cdot\mathrm{CD}$`, R`$\mathrm{BE}^2+\mathrm{CD}^2$`] }],
          traps: [["ア", 0, "三平方の定理の形です。∠BFC は直角とは限りません。"], ["ア", 1, "FE と FD は、F から測った長さです。方べきの定理では、B や C から測ります。"]],
          after: R`C, E, F, K を通る円から $\mathrm{BF}\cdot\mathrm{BE}=\mathrm{BK}\cdot\mathrm{BC}$、B, D, F, K を通る円から $\mathrm{CF}\cdot\mathrm{CD}=\mathrm{CK}\cdot\mathrm{CB}$ です。足すと、右辺は $(\mathrm{BK}+\mathrm{CK})\cdot\mathrm{BC}=\mathrm{BC}^2$ です。左辺は、仮定の円に点 B, C から方べきの定理を使うと、$\mathrm{BD}\cdot\mathrm{BA}+\mathrm{CE}\cdot\mathrm{CA}=2\cdot6+4\cdot8=44$ なので、$\mathrm{BC}=2\sqrt{11}$ です。` },
        { type: "digits", q: R`(3)　AB, AC の長さと点 D は変えずに、$\mathrm{AE}:\mathrm{EC}=3:1$ とする。仮定が成り立つように辺 BC の長さを決め直すと、$\mathrm{BC}=[ア]\sqrt{[イ]}$ である。根号の中は、最も小さい自然数にして答えよ。`, ans: { "ア": "2", "イ": "7" }, to: 6,
          traps: [["イ", "3", R`$\mathrm{BC}^2=\mathrm{BD}\cdot\mathrm{BA}=12$ としています。点 C から見た $\mathrm{CE}\cdot\mathrm{CA}$ も足します。`]],
          after: R`(2) の式は、E の位置が変わっても成り立ちます。$\mathrm{BF}\cdot\mathrm{BE}=\mathrm{BD}\cdot\mathrm{BA}=12$ はそのままで、$\mathrm{CF}\cdot\mathrm{CD}=\mathrm{CE}\cdot\mathrm{CA}=2\cdot8=16$ に変わります。$\mathrm{BC}^2=28$ より $\mathrm{BC}=2\sqrt7$ です。比を求め直す必要はありません。` },
        { type: "choice", q: R`(4)　辺の長さを決めない三角形 ABC で、辺 AB, AC の上に、両端と異なる点 D, E をとり、BE と CD の交点を F とする。次の (a), (b) の正誤は、(a) が [ア]、(b) が [イ] である。正しい組み合わせを 1 つ選べ。
(a)　D, E が辺 AB, AC の中点で、4 点 A, D, F, E が 1 つの円の上にあるならば、$\mathrm{AB}^2+\mathrm{AC}^2=2\mathrm{BC}^2$ である。
(b)　4 点 A, D, F, E が 1 つの円の上にあるならば、F は三角形 ABC の垂心である。`, cols: ["ア", "イ"], to: 4,
          opts: [ { t: ["正", "誤"], ok: true, why: R`(a) は、$\mathrm{BC}^2=\mathrm{BD}\cdot\mathrm{BA}+\mathrm{CE}\cdot\mathrm{CA}=\dfrac12\mathrm{AB}^2+\dfrac12\mathrm{AC}^2$ です。(b) は、この問題の (1) が反例です。E は AC の中点なので、F が垂心なら BE は AC の垂直二等分線になり、$\mathrm{BA}=\mathrm{BC}$ のはずです。$6\ne2\sqrt{11}$ なので、垂心ではありません。` }, { t: ["正", "正"] }, { t: ["誤", "正"] }, { t: ["誤", "誤"] } ],
          traps: [["ア", "誤", R`(a) は、(2) で得た式に $\mathrm{BD}=\dfrac12\mathrm{AB},\ \mathrm{CE}=\dfrac12\mathrm{AC}$ を入れると成り立ちます。`], ["イ", "正", "(b) は、逆にした文なら正しくなります。F が垂心なら直角が 2 つできて、4 点は 1 つの円の上にあります。直角でなくても、向かい合う角の和が 180° なら円の上にあります。"]] }
      ] },

    { id: "kiri", title: "四面体を切る 1 つの平面", min: 14,
      lead: [
        R`四面体 OABC の辺 OA の中点を P、辺 BC の中点を R とし、辺 OB の上に、両端と異なる点 Q をとる。3 点 P, Q, R を通る平面を $\alpha$ とし、$\alpha$ と辺 CA の交点を S とする。`,
        R`平面 $\alpha$ で四面体を切ると、2 つの立体に分かれる。そのうち、頂点 A をふくむほうを $K$ とする。四面体 OABC の体積を $V$ とする。`,
        { cap: "図　参考図", t: "四面体 OABC。辺 OA、OB、BC、CA の上に、それぞれ点 P、Q、R、S があり、四角形 PQRS に色が付いている", draw: zuKiri },
        "**構想**　1 つの平面の上にある点と直線だけを取り出して考える。" ],
      qs: [
        { type: "digits", q: R`(1)　$\mathrm{OQ}:\mathrm{QB}=2:1$ とする。直線 PQ と直線 AB は、どちらも平面 OAB の上にあり、平行でないので、1 点で交わる。この交点を T とすると、T は [ア] にあり、$\mathrm{AT}:\mathrm{TB}=[イ]:1$ である。`, ans: { "ア": 2, "イ": "2" }, to: 2,
          sets: [{ for: ["ア"], opts: ["線分 AB の上", "辺 AB の A を越える延長の上", "辺 AB の B を越える延長の上"] }],
          traps: [["ア", 0, "三角形 OAB の辺 OA, OB とは、辺の上で交わっています。3 つ目の交点は、辺 AB の延長の上です。"], ["ア", 1, R`$\mathrm{AT}:\mathrm{TB}$ の比の数が小さいほうの端の外側にあります。`], ["イ", "4", R`$\dfrac{\mathrm{AP}}{\mathrm{PO}}$ を $\dfrac12$ としています。P は OA の中点なので 1 です。`]],
          after: R`三角形 OAB と直線 PQ で、$\dfrac{\mathrm{AP}}{\mathrm{PO}}\cdot\dfrac{\mathrm{OQ}}{\mathrm{QB}}\cdot\dfrac{\mathrm{BT}}{\mathrm{TA}}=1\cdot2\cdot\dfrac{\mathrm{BT}}{\mathrm{TA}}=1$ より $\mathrm{AT}:\mathrm{TB}=2:1$ です。T は、B の側の外側にあります。` },
        { type: "digits", q: R`(1) の続き　3 点 T, R, S は、平面 $\alpha$ と平面 [ア] の両方の上にあるので、一直線に並ぶ。三角形 ABC と直線 TR にメネラウスの定理を用いると、$\mathrm{CS}:\mathrm{SA}=1:[イ]$ である。`, ans: { "ア": 0, "イ": "2" }, to: 2,
          sets: [{ for: ["ア"], opts: ["ABC", "OAB", "OBC", "OCA"] }],
          traps: [["ア", 1, "R と S は、平面 OAB の上にありません。"], ["ア", 2, "T と S は、平面 OBC の上にありません。"], ["ア", 3, "T と R は、平面 OCA の上にありません。"], ["イ", "1", "R は中点ですが、S も中点とは限りません。"]],
          after: R`異なる 2 平面が交わる所は、1 本の直線です。$\dfrac{\mathrm{AT}}{\mathrm{TB}}\cdot\dfrac{\mathrm{BR}}{\mathrm{RC}}\cdot\dfrac{\mathrm{CS}}{\mathrm{SA}}=2\cdot1\cdot\dfrac{\mathrm{CS}}{\mathrm{SA}}=1$ より $\mathrm{CS}:\mathrm{SA}=1:2$ です。` },
        { type: "digits", q: R`(1) の続き　$K$ は、T を頂点の 1 つとする大きい四面体から、T を頂点の 1 つとする小さい四面体を除いた立体である。大きい四面体の体積は $\dfrac{[ア]}{[イ]}V$、小さい四面体の体積は $\dfrac{[ウ]}{[エ]}V$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "2", "イ": "3", "ウ": "1", "エ": "6" }, to: 8,
          traps: [["ア", "4", "底面の三角形の面積の比だけです。高さも、P は OA の中点なので半分になります。"], ["エ", "2", R`底面の三角形の面積の比だけです。Q の高さは、O の高さの $\dfrac13$ です。`]],
          after: R`大きいほうは四面体 PATS、小さいほうは四面体 QBTR です。どちらも、平面 ABC の上の三角形を底面とみます。三角形 ATS の面積は、三角形 ABC の $\dfrac{\mathrm{AT}}{\mathrm{AB}}\cdot\dfrac{\mathrm{AS}}{\mathrm{AC}}=2\cdot\dfrac23=\dfrac43$ 倍で、高さは $\dfrac{\mathrm{AP}}{\mathrm{AO}}=\dfrac12$ 倍なので、体積は $\dfrac23V$ です。三角形 BTR の面積は $\dfrac{\mathrm{BT}}{\mathrm{BA}}\cdot\dfrac{\mathrm{BR}}{\mathrm{BC}}=1\cdot\dfrac12$ 倍、高さは $\dfrac{\mathrm{BQ}}{\mathrm{BO}}=\dfrac13$ 倍なので、$\dfrac16V$ です。$K$ の体積は $\dfrac12V$ です。` },
        { type: "digits", q: R`(2)　点 Q だけを動かし、$\mathrm{OQ}:\mathrm{QB}=3:1$ とする。(1) と同様に考えると、$\mathrm{CS}:\mathrm{SA}=1:[ア]$ であり、$K$ の体積は $\dfrac{[イ]}{[ウ]}V$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "3", "イ": "1", "ウ": "2" }, to: 2,
          traps: [["ア", "2", R`(1) の比のままです。$\dfrac{\mathrm{OQ}}{\mathrm{QB}}=3$ に替えて、T の位置から求め直します。`]],
          after: R`$\mathrm{AT}:\mathrm{TB}=3:1$ となり、$\mathrm{CS}:\mathrm{SA}=1:3$ です。四面体 PATS は $\dfrac32\cdot\dfrac34\cdot\dfrac12=\dfrac9{16}$ 倍、四面体 QBTR は $\dfrac12\cdot\dfrac12\cdot\dfrac14=\dfrac1{16}$ 倍なので、$K$ は $\dfrac8{16}=\dfrac12$ 倍です。` },
        { type: "digits", q: R`(3)　$t>1$ とし、$\mathrm{OQ}:\mathrm{QB}=t:1$ とする。$\mathrm{CS}:\mathrm{SA}={}$[ア] である。$t$ を大きくしていくと、$K$ の体積は [イ]。`, ans: { "ア": 1, "イ": 2 }, to: 2,
          sets: [{ for: ["ア"], opts: [R`$t:1$`, R`$1:t$`, R`$1:(t+1)$`, R`$(t-1):1$`] }, { for: ["イ"], opts: ["増え続ける", "減り続ける", "変わらない"] }],
          traps: [["ア", 0, R`比の順が逆です。$t=2,\ 3$ の結果と比べてください。`], ["ア", 2, R`$\mathrm{CS}:\mathrm{CA}$ の比です。`], ["ア", 3, R`$\mathrm{AB}:\mathrm{BT}$ の比です。`], ["イ", 0, "S が動く分も入れます。(1) と (2) の結果を比べてください。"], ["イ", 1, "Q が動く分も入れます。(1) と (2) の結果を比べてください。"]],
          after: R`$\mathrm{AT}:\mathrm{TB}=t:1$ から $\mathrm{CS}:\mathrm{SA}=1:t$ です。$\mathrm{AB}:\mathrm{BT}=(t-1):1$ なので、四面体 PATS は $\dfrac t{t-1}\cdot\dfrac t{t+1}\cdot\dfrac12$ 倍、四面体 QBTR は $\dfrac1{t-1}\cdot\dfrac12\cdot\dfrac1{t+1}$ 倍です。差は $\dfrac{t^2-1}{2(t-1)(t+1)}=\dfrac12$ で、$t$ によりません。` },
        { type: "digits", q: R`(4)　$\mathrm{OQ}:\mathrm{QB}=1:1$ とする。直線 PQ と直線 AB は平行なので、(1) の T はとれない。平面 $\alpha$ と平面 ABC の交わりの直線 RS は、直線 AB と [ア]。このとき、切り口の四角形 PQRS は [イ]。`, ans: { "ア": 1, "イ": 0 }, to: 8,
          sets: [{ for: ["ア"], opts: ["1 点で交わる", "平行である", "ねじれの位置にある"] }, { for: ["イ"], opts: ["平行四辺形であるが、長方形とは限らない", "いつも長方形である", "1 組の対辺だけが平行である"] }],
          traps: [["ア", 0, R`RS と AB が交わるなら、その点は $\alpha$ と平面 OAB の両方の上にあるので、PQ の上にもあるはずです。`], ["ア", 2, "RS と AB は、どちらも平面 ABC の上にあります。"], ["イ", 1, "PQ は AB に、QR は OC に平行です。AB と OC が垂直とは限りません。"], ["イ", 2, "S も中点になるので、PQ と SR は、どちらも AB の半分の長さです。"]],
          after: R`中点連結定理から PQ と AB は平行です。RS が AB と交わるなら、その点は $\alpha$ と平面 OAB の交わりの直線 PQ の上にもあることになり、PQ と AB が平行であることに反します。よって RS と AB も平行で、S は CA の中点です。PQ と SR は、どちらも AB に平行で長さが半分なので、PQRS は平行四辺形です。` },
        { type: "choice", q: R`(5)　次の (a), (b) の正誤は、(a) が [ア]、(b) が [イ] である。正しい組み合わせを 1 つ選べ。
(a)　P, R が辺 OA, BC の中点ならば、Q を辺 OB の上の両端以外のどこにとっても、2 つの立体の体積は等しい。
(b)　P, Q が辺 OA, OB の中点ならば、R を辺 BC の上の両端以外のどこにとっても、2 つの立体の体積は等しい。`, cols: ["ア", "イ"], to: 8,
          opts: [ { t: ["正", "誤"], ok: true, why: R`(a) で Q が O に近いときは、O と B、A と C の名前を入れかえると、(3) の形になります。中点のときは、切り口が AB と OC に平行で、やはり半分です。(b) では、R を B に近づけると S も A に近づき、$K$ はいくらでも小さくなります。` }, { t: ["正", "正"] }, { t: ["誤", "正"] }, { t: ["誤", "誤"] } ],
          traps: [["ア", "誤", R`(a) は、$\mathrm{OQ}:\mathrm{QB}=t:1$ で $t<1$ のときも調べます。O と B、A と C の名前を入れかえると、$t>1$ の場合に直せます。`], ["イ", "正", "(b) は、R を B のすぐ近くにとって確かめてください。S は A のすぐ近くに来ます。"]] }
      ] }
  ],

  niji: {
    note: R`共テの形では、使う三角形や円の名前が示されています。二次では、自分で選び、使える理由も書きます。「4 点が 1 つの円の上にある」なら、どの角が等しいかと、同じ側にあることを書きます。立体では、どの平面を取り出すかを先に書きます。下の自作問題のうち、「半円をすべる弦と円の大きさ」では、直径から出る直角を 2 つ見つけ、弦が動いても変わらない角から、円の大きさが変わらないことを示します。「向かい合う辺が等しい四面体と 2 つの球」では、四面体を直方体に入れ、内接球の中心で四面体を 4 つに分けます。途中の $xy\le\dfrac{x^2+y^2}2$ は、$(x-y)^2\ge0$ から出ます。「3 つの積が等しい点と円の中心」は平面の題で、長さの積の条件から、点の位置を決めます。「どの辺も直角以上に見える点」では、点の位置で場合を分け、4 つの角の和を使います。「折り返した弧と直径」では、折り目に関して対称な点をとって、折った弧の位置を調べます。`,
    ids: ["g35", "g191", "g131", "s15", "g32"],
    bridge: [
      { type: "order", q: R`次のことの証明を、筋の通る順に並べよ。「鋭角三角形 ABC の垂心を H とし、A から辺 BC に下ろした垂線の足を D、直線 AD と外接円の交点のうち A と異なるものを K とする。このとき、$\mathrm{HD}=\mathrm{KD}$ である。」`, to: 4,
        fig: { t: "円に内接する鋭角三角形 ABC。A から BC への垂線が、垂心 H、足 D を通り、円と K で交わる。B から CA への垂線も H を通る。B と K が結ばれている", draw: zuTaishou }, items: [
          R`まず、同じ弧 CK に対する円周角だから、$\angle\mathrm{KBC}=\angle\mathrm{KAC}$ である。`,
          R`この等しい角の右辺は、直角三角形 ADC の角だから $90^\circ-\angle\mathrm C$ で、$\angle\mathrm{KBC}=90^\circ-\angle\mathrm C$ である。`,
          R`一方、BH の延長は CA に垂直だから、$\angle\mathrm{HBC}$ も $90^\circ-\angle\mathrm C$ である。`,
          R`これらの 2 つの結果から、$\angle\mathrm{KBD}=\angle\mathrm{HBD}$ である。`,
          R`この等しい角と、共通の辺 BD、$\angle\mathrm{BDK}=\angle\mathrm{BDH}=90^\circ$ から、三角形 BDK と三角形 BDH は合同である。`,
          R`合同な三角形の対応する辺だから、$\mathrm{HD}=\mathrm{KD}$ である。` ],
        why: "垂線から直角三角形の角を、円から円周角を取り出し、同じ角に行き着くことを示します。等しい長さは、最後に三角形の合同で言います。角が等しい理由を、弧の名前や直角三角形の名前といっしょに書くのが、二次の答案の形です。" },
      { type: "digits", q: R`長さ $4\sqrt2$ の線分 AB を直径とする円があり、その周上で、直線 AB の上側に点 P をとる。三角形 PAB の内心を I、下側の半円の弧の中点を M とする。P が上側のどこにあっても、$\angle\mathrm{AIB}=[アイウ]^\circ,\ \mathrm{MI}=[エ]$ である。`, ans: { "アイウ": "135", "エ": "4" }, to: 1,
        traps: [["エ", "8", R`MA の長さを $4\sqrt2\times\sqrt2$ としています。AB は、直角二等辺三角形 MAB の斜辺です。`], ["エ", "2", R`$\mathrm{MA}^2+\mathrm{MB}^2=\mathrm{AB}^2=32$ なので、$\mathrm{MA}^2=16$ です。`]],
        after: R`$\angle\mathrm{APB}=90^\circ$ なので、三角形 PAB の残り 2 つの角の和は $90^\circ$、その半分は $45^\circ$ で、$\angle\mathrm{AIB}=180^\circ-45^\circ=135^\circ$ です。PI は $\angle\mathrm{APB}$ を二等分するので、直線 PI は弧 AB の中点 M を通ります。$\angle\mathrm{IAB}=\angle\mathrm{IAP}=x$ とおくと、$\angle\mathrm{MAI}=\angle\mathrm{MAB}+x=45^\circ+x$ です。三角形 PAI の外角から $\angle\mathrm{MIA}=\angle\mathrm{IPA}+\angle\mathrm{IAP}=45^\circ+x$ です。2 つの角が等しいので $\mathrm{MI}=\mathrm{MA}=4$ です。P が動いても、I は M を中心とする半径 4 の円の上にあります。` },
      { type: "expr", q: R`直方体 ABCD-EFGH で、$\mathrm{AB}=3,\ \mathrm{AD}=2,\ \mathrm{AE}=1$ である。頂点 A から出発し、直方体の表面だけを通って頂点 G まで行く。通る道のりの最小値を求めよ。`, ans: "3*sqrt(2)", to: 3,
        fig: { t: "直方体 ABCD-EFGH。AB が 3、BC が 2、AE が 1。頂点 A と、向かい合う頂点 G に印がある", draw: zuTyoku },
        traps: [["sqrt(14)", "直方体の内部を通る対角線 AG の長さです。通れるのは表面だけです。"], ["2*sqrt(5)", R`$\sqrt{(3+1)^2+2^2}$ の開き方です。ほかの開き方とも比べます。`], ["sqrt(26)", R`$\sqrt{(3+2)^2+1^2}$ の開き方です。ほかの開き方とも比べます。`], ["6", "辺だけを通る道のりです。面の上をななめに通ると短くなります。"]],
        after: R`A から G まで、となり合う 2 つの面を通るとします。その 2 面を 1 枚に開くと、最短の道は線分です。開き方は 3 種類で、長さは $\sqrt{(3+2)^2+1^2}=\sqrt{26},\ \sqrt{(3+1)^2+2^2}=\sqrt{20},\ \sqrt{(2+1)^2+3^2}=\sqrt{18}$ です。面を 3 つ以上通る開き方もすべて計算で比べると、これより短い道はありません。最小値は $3\sqrt2$ です。答案では、比べた開き方を全部書きます。` },
      { type: "digits", q: R`四面体 OABC で、OA, OB, OC は互いに垂直で、$\mathrm{OA}=\mathrm{OB}=2,\ \mathrm{OC}=4$ である。三角形 ABC の面積は $[ア]$ であり、この四面体の 4 つの面すべてに接する球（**内接球**）の半径は $\dfrac{[イ]}{[ウ]}$ である。分数は、それ以上約分できない形で答えよ。`, ans: { "ア": "6", "イ": "1", "ウ": "2" }, to: 8,
        traps: [["ア", "4", "三角形 OBC の面積です。三角形 ABC の高さは、AB の中点 M をとって、CM で求めます。"], ["ウ", "6", R`$\dfrac13$ を、もとの四面体の体積にだけ付けています。分けた 4 つの四面体の体積にも $\dfrac13$ が付きます。`]],
        after: R`AB の中点を M とすると、OC は平面 OAB に垂直で、OM は AB に垂直なので、三垂線の定理から CM も AB に垂直です。$\mathrm{AB}=2\sqrt2,\ \mathrm{OM}=\sqrt2,\ \mathrm{CM}=\sqrt{2+16}=3\sqrt2$ で、面積は 6 です。内接球の中心と 4 つの頂点を結ぶと、半径 $r$ を高さとする 4 つの四面体に分かれます。体積から $\dfrac13(2+4+4+6)r=\dfrac13\cdot2\cdot4$ で、$r=\dfrac12$ です。内接円の半径を面積から出すのと、同じ考えです。` }
    ]
  },

  miss: [
    [R`線分 AB を $1:3$ に外分する点を、B の外側にとる`, "外分点は、比の数が小さいほうの端の外側にあります。点から両端までの長さを書き、比を確かめます。", 0],
    ["外心と垂心を取り違える", "外心は辺の中点から引いた垂線、垂心は頂点から引いた垂線の交点です。どこから引いた垂線かを見ます。", 1],
    [R`メネラウスの式で、$\dfrac{\mathrm{BP}}{\mathrm{PC}}$ の代わりに $\dfrac{\mathrm{BC}}{\mathrm{CP}}$ と書く`, "頂点から交点へ、交点から次の頂点へと進みます。P が延長の上にあるときも、B から P まで行き、C へ戻ります。", 2],
    ["2 つの角が等しいことだけから、4 点が 1 つの円の上にあると書く", "2 つの角の頂点が、同じ側にあるかを確かめます。反対側なら、和が 180° かどうかを見ます。", 4],
    ["接線と弦の角を、となりにある三角形の角と等しいとする", "まず、角の内側にある弧に印を付けます。その弧の両端を、弧の外の円周上の点から見た角が、等しい角です。", 5],
    [R`方べきの定理で、$\mathrm{PA}\cdot\mathrm{AB}$ と書く`, "掛ける 2 つの長さは、どちらも P から測ります。弦の長さがわかっているときは、先に P からの長さに直します。", 6],
    ["共通内接線の長さを、半径の差で計算する", "2 つの円が接線の同じ側にあれば差、反対側にあれば和を使います。接点を通る半径と直角三角形をかいて確かめます。", 7],
    ["空間で、同じ直線に垂直な 2 直線は平行だとする", "平面の上でだけ成り立つ性質です。立方体の辺で反例をさがします。同じ平面に垂直な 2 直線なら平行です。", 8]
  ]
});
}
