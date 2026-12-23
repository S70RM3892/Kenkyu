/* 力学 3 題（m11〜m13）。data.js, figs.js, butsuri/expr.js, butsuri/causes.js の後に読む。
   数学の問題と違うところ：
   st のあとに asks（小問）が続く。答えは文字式で、使える文字と次元は syms、文字の範囲は when。
   plan は「場面 × 成り立つ法則」の表。rows[i].ok[j] が 1 なら、場面 i で cols[j] が成り立つ。
   force は「はたらく力をすべて選ぶ」。ok のものを全部選び、ほかを選ばなければ正解。
   calc の limits は極端な場合の確認。採点は PExpr.judge(入力, calc の 1 つ, 問題)。
   hole の「正しい行」には、穴の行を認めれば正しい計算も含む。穴は、最初に誤りが入る行。 */
{
  const { make, seg, poly, path, dot, txt, f, plot, TAU } = FIGS.kit;

  /* ── 時刻のスライダーと再生ボタンのついた図 ── */
  const player = (host, o) => {
    let raf = 0, last = 0, now = 0, inp = null, btn = null;
    const halt = () => { cancelAnimationFrame(raf); raf = 0; btn.textContent = "再生"; };
    const tick = ms => { now = Math.min(o.T, now + Math.max(0, Math.min(.05, (ms - last) / 1e3)) * o.rate); last = ms; inp.value = now; inp.dispatchEvent(new Event("input")); if (now >= o.T) halt(); else raf = requestAnimationFrame(tick); };
    const off = make(host, { ...o, controls: [{ id: "t", label: "時刻", min: 0, max: o.T, step: .01, fmt: v => v.toFixed(2) },
      { type: "button", label: "再生", act(st) { if (raf) return halt(); now = st.t >= o.T - .005 ? 0 : st.t; last = performance.now(); btn.textContent = "止める"; raf = requestAnimationFrame(tick); } }, ...o.controls] });
    inp = host.querySelector("#fig-" + o.id + "-t"); btn = host.querySelector(".fig-ctl .btn"); inp.addEventListener("input", e => { if (e.isTrusted && raf) halt(); });
    return () => { halt(); off(); };
  };
  /* a から v だけのびる矢印。名前は先端の外側に書く */
  const arrow = (x, a, v, col, name, c, w) => { const L = Math.hypot(v[0], v[1]); if (L < 2) return; const u = [v[0] / L, v[1] / L], k = Math.min(9, L * .7), e = [a[0] + v[0], a[1] + v[1]], b = [e[0] - u[0] * k, e[1] - u[1] * k];
    seg(x, a, b, col, 2.6); poly(x, [e, [b[0] - u[1] * k * .5, b[1] + u[0] * k * .5], [b[0] + u[1] * k * .5, b[1] - u[0] * k * .5]], col);
    if (name) { const s = name.length * 12, side = Math.abs(u[0]) > .6; let X = e[0] + (side ? u[0] * 6 : 7), al = side && u[0] < 0 ? "right" : "left"; if (al === "left" && X + s > w - 2) { X = side ? w - 2 : e[0] - 7; al = "right"; } if (al === "right" && X - s < 2) { X = 2; al = "left"; } txt(x, name, [X, e[1] + (side ? 0 : u[1] * 5)], col, { s: 12, a: al, halo: c.paper }); } };
  const memo = fn => { let k, v; return (...a) => { const q = a.join(); if (q !== k) { k = q; v = fn(...a); } return v; }; };
  /* 2 階の微分方程式 q'' = acc(q, q') を 1 刻み進める */
  const rk = (q, p, acc, d) => { const a = acc(q, p), b = acc(q + p * d / 2, p + a * d / 2), c = acc(q + (p + a * d / 2) * d / 2, p + b * d / 2), e = acc(q + (p + b * d / 2) * d, p + c * d); return [q + d * (p + (a + b + c) * d / 6), p + d * (a + 2 * b + 2 * c + e) / 6]; };

  /* 図 m11：台の上の小物体。h = g = m = 1、ℓ = 1.5、μ' = 0.5。曲面は放物線 (1 - s/ℓ)^2 とする */
  { const l = 1.5, mu = .5, T = 5, D = .002, y = s => s < l ? (1 - s / l) ** 2 : 0, y1 = s => s < l ? -2 * (1 - s / l) / l : 0, y2 = 2 / l / l;
    const sim = memo((R, wall) => { const out = []; let s = 0, p = 0, X = 0, V = 0, fin = false;
      for (let i = 0; i <= T / D + 1; i++) { const on = s < l; let N = 1, F = 0; const acc = (q, w) => { const d = y1(q); return -d * (1 + y2 * w * w) / (1 + d * d - (wall ? 0 : 1 / (1 + R))); };
        if (on) N = 1 + y2 * p * p + y1(s) * acc(s, p); else if (!fin) F = mu; // N は面が押す力の鉛直成分、水平成分は -y'N
        out.push({ s, p, X, V, N, F, on, fin });
        if (on) { const [a, b] = rk(s, p, acc, D); if (a < l) { [s, p] = [a, b]; if (!wall) { V = -p / (1 + R); X = -s / (1 + R); } } else { s = l; p = wall ? Math.SQRT2 : Math.sqrt(2 * (1 + R) / R); if (!wall) { V = -p / (1 + R); X = -s / (1 + R); } } }
        else if (!fin) { const A = mu * (1 + 1 / R), d = Math.min(D, p / A); s += p * d - A * d * d / 2; X += V * d + mu / R * d * d / 2; p -= A * d; V += mu / R * d; if (p < 1e-9) { p = 0; fin = true; if (!wall) V = 0; } X += V * (D - d); }
        else X += V * D; }
      return out; });
    FIGS.m11 = host => player(host, { id: "m11", label: "床の上の台と、その曲面をすべり降りる小物体", T, rate: 1, h: w => Math.max(224, Math.min(306, w * .43)), state: { t: 0, R: 2, ex: 1, ar: "none" },
      controls: [{ type: "choice", id: "ex", label: "実験", options: [[1, "実験 1（壁あり）"], [2, "実験 2（壁なし）"]] }, { type: "choice", id: "ar", label: "矢印", options: [["none", "矢印なし"], ["obj", "小物体の力"], ["base", "台の力"], ["vel", "速度"]] }, { id: "R", label: "台の質量 M ÷ m", min: 1, max: 3, step: .5, fmt: v => v.toFixed(1) }],
      draw(x, w, h, st, c) { const wall = st.ex === 1, q = sim(st.R, wall)[Math.round(st.t / D)], k = w / 6.1, x0 = wall ? .3 : 1.95, Y0 = h - 62, b = .42, end = l + 2.35, P = (X, Y) => [(x0 + X) * k, Y0 - Y * k];
        seg(x, [0, Y0], [w, Y0], c.sub, 1.5); for (let i = -2; i < 7; i++) seg(x, P(i, 0), [P(i, 0)[0] - 5, Y0 + 7], c.line, 1.2);
        const shape = X => [P(X, 0), P(X, b + 1), ...Array.from({ length: 25 }, (_, i) => P(X + l * i / 24, b + y(l * i / 24))), P(X + end, b), P(X + end, 0)];
        if (Math.abs(q.X) > .02) path(x, [...shape(0), P(0, 0)], c.sub, 1, [3, 4]);
        if (wall) { const a = P(0, 0), z = P(0, 1.75); x.fillStyle = c.line; x.fillRect(0, z[1], a[0], a[1] - z[1]); seg(x, a, z, c.ink, 2); txt(x, "壁", [a[0] / 2, z[1] - 9], c.sub, { a: "center", s: 12 }); }
        poly(x, shape(q.X), c.wash, c.noki, 1.8); const Q = P(q.X + l, b), pp = P(q.X, b + 1); seg(x, Q, P(q.X + end, b), c.noki, 4); if (st.ar === "none") { txt(x, "Q", [Q[0], Q[1] + 13], c.noki, { a: "center", b: 1 }); txt(x, "P", [pp[0] + 5, pp[1] + 31], c.noki, { b: 1 }); }
        const d = y1(q.s), n = Math.hypot(1, d), C = P(q.X + q.s, b + y(q.s)), O = [C[0] - d / n * 7, C[1] - 7 / n]; dot(x, O, 7, c.red, c.paper);
        txt(x, q.on ? "曲面をすべっている" : q.fin ? "台に対して止まった" : "粗い水平面をすべっている", [w - 6, 14], c.ink, { a: "right", b: 1 });
        if (st.ar === "obj") { const u = 40; arrow(x, O, [0, u], c.ink, "重力", c, w); arrow(x, O, [-d * q.N * u, -q.N * u], c.noki, "垂直抗力", c, w); arrow(x, O, [-q.F * u, 0], c.red, "動摩擦力", c, w); }
        if (st.ar === "base") { const u = w < 700 ? 20 : 24; arrow(x, P(q.X + 3.1, b / 2), [0, st.R * u], c.ink, "重力", c, w); arrow(x, P(q.X + 3.6, 0), [0, -(st.R + q.N) * u], c.noki, "床の垂直抗力", c, w); arrow(x, C, [d * q.N * u, q.N * u], c.red, "", c, w); const wide = O[0] + 98 > w; txt(x, "小物体が押す力", [O[0] + (wide ? -11 : 11), O[1] - 9], c.red, { s: 12, a: wide ? "right" : "left", halo: c.paper }); arrow(x, [C[0] + 8, C[1]], [q.F * u, 0], c.red, "動摩擦力", c, w); if (wall && q.on) arrow(x, P(0, b / 2), [-d * q.N * u, 0], c.noki, "壁が押す力", c, w); }
        if (st.ar === "vel") { const u = 40, vx = q.V + q.p; arrow(x, O, [vx * u, -d * q.p * u], c.red, "", c, w); txt(x, "小物体", [O[0] + 9, O[1] - 13], c.red, { s: 12, halo: c.paper }); arrow(x, P(q.X + (q.V > 0 ? 2.3 : 3.3), b / 2), [q.V * u, 0], c.ink, "台", c, w); }
        txt(x, "速さは √(gh)、距離は h を 1 とした値", [w - 6, 33], c.sub, { s: 12, a: "right" }); },
      read(st) { const q = sim(st.R, st.ex === 1)[Math.round(st.t / D)]; return `床から見た速度の水平成分（右が正）：小物体 ${f(q.V + q.p, 2)}、台 ${f(q.V, 2)}　水平面をすべった距離 ${f(Math.max(0, q.s - l), 2)}　台が動いた距離 ${f(Math.abs(q.X), 2)}`; } });
    FIG_TASKS.m11 = ["実験 1 で「台の力」にして、壁が押す力がなくなる瞬間を探す", "実験 2 で台の質量を変え、すべった距離と台が動いた距離のどちらが変わるか見る"]; }

  /* 図 m12：加速する台車の中のばね。x は ma/k、時間は周期を 1 とする */
  { const T = 3, at = (t, t1) => { const p = TAU * Math.min(t, t1), X = -(1 - Math.cos(p)), U = -Math.sin(p); if (t <= t1) return { x: X, u: U, V: p }; const q = TAU * (t - t1); return { x: X * Math.cos(q) + U * Math.sin(q), u: U * Math.cos(q) - X * Math.sin(q), V: p }; };
    FIGS.m12 = host => player(host, { id: "m12", label: "加速する台車の中で、ばねにつながれた小物体と、位置の時間変化のグラフ", T, rate: .55, h: 330, state: { t: 0, t1: .6, ar: "none" },
      controls: [{ id: "t1", label: "加速する時間", min: .1, max: 2, step: .05, fmt: v => v.toFixed(2) }, { type: "choice", id: "ar", label: "水平方向の力", options: [["none", "矢印なし"], ["car", "力：台車から"], ["gnd", "力：地面から"]] }],
      draw(x, w, h, st, c) { const q = at(st.t, st.t1), acc = st.t < st.t1, cw = Math.min(w - 24, 460), L = (w - cw) / 2, u = cw * .155, fl = 116, X0 = L + cw * .5, X = X0 + q.x * u;
        const run = (acc ? q.V * q.V / 2 : (TAU * st.t1) ** 2 / 2 + q.V * TAU * (st.t - st.t1)) * u * .1; seg(x, [0, fl + 24], [w, fl + 24], c.sub, 1.5); for (let i = -1; i < w / 34 + 1; i++) { const a = i * 34 - run % 34; seg(x, [a, fl + 24], [a - 5, fl + 31], c.line, 1.2); }
        poly(x, [[L, 34], [L + 7, 34], [L + 7, fl], [L + cw - 7, fl], [L + cw - 7, 34], [L + cw, 34], [L + cw, fl + 8], [L, fl + 8]], c.wash, c.noki, 1.8); [.2, .8].forEach(r => dot(x, [L + cw * r, fl + 16], 8, c.paper, c.noki));
        seg(x, [X0, fl - 46], [X0, fl], c.line, 1.3, [3, 3]); txt(x, "自然の長さ", [X0, fl - 54], c.sub, { a: "center", s: 12 });
        const a = L + 7, b = X - 15, n = 9, z = [[a, fl - 15], [a + 8, fl - 15]]; for (let i = 0; i < n * 2; i++) z.push([a + 8 + (b - a - 16) * (i + .5) / (n * 2), fl - 15 + (i % 2 ? 5 : -5)]); z.push([b - 8, fl - 15], [b, fl - 15]); path(x, z, c.ink, 1.6);
        x.fillStyle = c.red; x.fillRect(X - 15, fl - 30, 30, 30);
        if (st.ar !== "none") { const F = -q.x * 38, side = Math.sign(F) * 15; if (Math.abs(F) > 3) { arrow(x, [X + side, fl - 15], [F, 0], c.noki, "", c, w); txt(x, "ばねの力", [X + side + F / 2 + Math.sign(F) * 8, fl - 29], c.noki, { s: 12, a: F > 0 ? "left" : "right", halo: c.paper }); } if (st.ar === "car" && acc) { arrow(x, [X - 15, fl - 25], [-38, 0], c.ink, "", c, w); txt(x, "慣性力", [X - 4, fl - 39], c.ink, { s: 12, a: "center", halo: c.paper }); } }
        const cap = acc ? "右へ加速中" : "等速"; txt(x, cap, [L + 12, 18], c.ink, { b: 1 }); if (acc) arrow(x, [L + 88, 18], [34, 0], c.ink, "", c, w);
        const B = [34, 176, w - 48, h - 176 - 40], P = plot(B, [0, T], [-2.15, 2.15]); x.fillStyle = c.wash; x.fillRect(B[0], B[1], P(st.t1, 0)[0] - B[0], B[3]); x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B);
        for (const v of [-2, -1, 0, 1, 2]) { seg(x, P(0, v), P(T, v), c.line, .8); txt(x, f(v, 0), [B[0] - 6, P(0, v)[1]], c.sub, { a: "right", s: 12 }); } for (const v of [0, 1, 2, 3]) txt(x, String(v), [P(v, 0)[0], B[1] + B[3] + 12], c.sub, { a: "center", s: 12 });
        const cv = (a, b) => Array.from({ length: 301 }, (_, i) => { const s = a + (b - a) * i / 300; return P(s, at(s, st.t1).x); }); path(x, cv(0, T), c.line, 1.5); path(x, cv(0, st.t), c.red, 2.4);
        const m0 = P(0, -1), m1 = P(st.t1, -1), m2 = P(st.t1, 0), m3 = P(T, 0); seg(x, m0, m1, c.noki, 2, [6, 4]); seg(x, m2, m3, c.noki, 2, [6, 4]); txt(x, "振動の中心", [m3[0] - 4, m3[1] - 9], c.noki, { a: "right", s: 12, halo: c.paper }); dot(x, P(st.t, q.x), 6, c.red, c.paper);
        txt(x, "x", [B[0] - 6, B[1] - 8], c.sub, { a: "right" }); txt(x, "加速する時間", [B[0] + 3, B[1] - 9], c.sub, { s: 12 }); txt(x, "時刻は周期、x は ma/k を 1 とする。地面の動きは縮小", [6, h - 9], c.sub, { s: w < 360 ? 11 : 12 }); },
      read(st) { const q = at(st.t, st.t1); return `x = ${f(q.x, 2)}　地面から見た速さ（a√(m/k) を 1 とした値）　台車 ${f(q.V, 2)}　小物体 ${f(q.V + q.u, 2)}`; } });
    FIG_TASKS.m12 = ["加速する時間を変えて、そのあと揺れが残らない場合を探す", "揺れが最も大きく残るのは、小物体がどこにいるときに加速をやめた場合か"]; }

  /* 図 m13：振り子の衝突と、半円柱の面をすべる物体。r = g = m = 1、糸の長さ 1.35 */
  { const l = 1.35, T = 5.6, D = .004;
    const sim = memo((h, e) => { const out = []; let p = -Math.acos(1 - h / l), v = 0, q = 0, w = 0, X = 0, Y = 1, vx = 0, vy = 0, ph = 0, off = null;
      for (let i = 0; i <= T / D + 1; i++) { const N = ph === 1 ? Math.cos(q) - w * w : ph === 0 ? 1 : 0; if (ph === 1 && N < 0) { ph = 2; off = [Math.sin(q), Math.cos(q)]; [X, Y] = off; vx = w * Math.cos(q); vy = -w * Math.sin(q); }
        if (ph === 1) { X = Math.sin(q); Y = Math.cos(q); vx = w * Y; vy = -w * X; }
        out.push({ p, v: v * l, ten: Math.cos(p) + v * v * l, X, Y, vx, vy, N: Math.max(0, N), ph, off });
        if (ph === 0) { const [a, b] = rk(p, v, a => -Math.sin(a) / l, D); if (a < 0) [p, v] = [a, b]; else { p = v = 0; w = e * Math.sqrt(2 * h); ph = 1; } }
        else if (ph === 1) [q, w] = rk(q, w, a => Math.sin(a), D);
        else if (ph === 2) { X += vx * D; Y += vy * D - D * D / 2; vy -= D; if (Y <= 0) { Y = 0; ph = 3; } } }
      return out; });
    const K = w => Math.min(w / 3.85, 112);
    FIGS.m13 = host => player(host, { id: "m13", label: "振り子の小球が、半円柱の頂上に置かれた小物体に衝突する図", T, rate: 1, h: w => Math.round(2.42 * K(w) + 56), state: { t: 0, h: .5, e: .8, ar: "none" },
      controls: [{ id: "h", label: "放す高さ h ÷ r", min: .1, max: 1.2, step: .05, fmt: v => v.toFixed(2) }, { id: "e", label: "反発係数 e", min: .4, max: .95, step: .05, fmt: v => v.toFixed(2) }, { type: "choice", id: "ar", label: "矢印", options: [["none", "矢印なし"], ["force", "力"], ["vel", "速度"]] }],
      draw(x, w, h, st, c) { const S = sim(st.h, st.e), i = Math.round(st.t / D), q = S[i], k = K(w), x0 = w / 2 - .34 * k, Y0 = h - 28, P = (X, Y) => [x0 + X * k, Y0 - Y * k], lift = 7;
        x.beginPath(); x.arc(x0, Y0, k, Math.PI, TAU); x.closePath(); x.fillStyle = c.wash; x.fill(); x.strokeStyle = c.noki; x.lineWidth = 1.8; x.stroke(); seg(x, [0, Y0], [w, Y0], c.sub, 1.5); dot(x, [x0, Y0], 2.5, c.sub); txt(x, "O", [x0 - 9, Y0 - 9], c.sub, { a: "right" }); txt(x, "T", [x0, Y0 - k + 14], c.noki, { a: "center", b: 1 });
        const pv = [x0 - lift * 2, Y0 - (1 + l) * k - lift], A = [pv[0] + l * k * Math.sin(q.p), pv[1] + l * k * Math.cos(q.p)]; seg(x, [pv[0] - 16, pv[1]], [pv[0] + 16, pv[1]], c.sub, 3); seg(x, pv, A, c.ink, 1.4);
        const a0 = -Math.acos(1 - st.h / l), hy = pv[1] + l * k; if (q.ph === 0) { const s = [pv[0] + l * k * Math.sin(a0), pv[1] + l * k * Math.cos(a0)], hx = Math.max(10, s[0] - 4); seg(x, [hx, s[1]], [hx, hy], c.sub, 1, [3, 3]); seg(x, [hx - 5, hy], [A[0], hy], c.sub, 1, [3, 3]); if (st.ar === "none") txt(x, "h", [hx + 6, (s[1] + hy) / 2 + (st.h < .3 ? 14 : 0)], c.sub, { b: 1, halo: c.paper }); }
        const n = Math.hypot(q.X, q.Y) || 1, up = (X, Y, z) => { const b = P(X, Y); return [b[0] + X / z * lift, b[1] - Math.max(Y / z, Y < .07 ? 1 : 0) * lift]; }, B = up(q.X, q.Y, n);
        const tr = S.slice(0, i + 1).filter((s, j) => s.ph > 0 && j % 8 === 0).map(s => up(s.X, s.Y, Math.hypot(s.X, s.Y))); if (tr.length > 1) path(x, tr, c.red, 1.2, [2, 4]);
        if (q.off) { const o = P(...q.off), s = [o[0] + q.off[0] * 20 + 4, o[1] - q.off[1] * 22]; dot(x, o, 4, c.paper, c.red); if (st.ar === "none") txt(x, "離れた点", s, c.red, { s: 12, halo: c.paper }); }
        dot(x, A, 7, c.ink, c.paper); dot(x, B, 7, c.red, c.paper); txt(x, "A", A[0] < 26 ? [A[0], A[1] - 16] : [A[0] - 12, A[1] - (q.ph ? 12 : 0)], c.ink, { a: A[0] < 26 ? "center" : "right", b: 1, halo: c.paper }); const low = q.ph === 1 && st.ar !== "none"; txt(x, "B", q.ph > 1 ? [B[0], B[1] - 17] : low ? [B[0] - 9, B[1] - 11] : [B[0] + 12, B[1] - (q.ph ? 0 : 8)], c.red, { a: q.ph > 1 ? "center" : low ? "right" : "left", b: 1, halo: c.paper });
        const u = 34; if (st.ar === "force") { if (q.ph < 1) { arrow(x, A, [0, u], c.ink, "重力", c, w); arrow(x, A, [-Math.sin(q.p) * q.ten * u, -Math.cos(q.p) * q.ten * u], c.noki, "張力", c, w); } if (q.ph === 1 || q.ph === 2) arrow(x, B, [0, u], c.ink, "重力", c, w); if (q.ph === 1) arrow(x, B, [q.X * q.N * u, -q.Y * q.N * u], c.noki, "垂直抗力", c, w); }
        if (st.ar === "vel") { const z = 21; arrow(x, A, [q.v * Math.cos(q.p) * z, -q.v * Math.sin(q.p) * z], c.ink, "", c, w); if (q.ph === 1 || q.ph === 2) arrow(x, B, [q.vx * z, -q.vy * z], c.red, "", c, w); }
        txt(x, ["振り子が振れている", "B が面をすべっている", "B は面から離れた", "B は床に着いた"][q.ph], [w - 6, 14], c.ink, { a: "right", b: 1 }); txt(x, st.ar === "force" ? "力の長さは、それぞれの重力との比" : "", [6, h - 9], c.sub, { s: 12 }); },
      read(st) { const q = sim(st.h, st.e)[Math.round(st.t / D)]; return q.ph === 0 ? `A の速さ ${f(Math.abs(q.v), 2)}（√(gr) を 1 とした値）` : q.ph === 1 ? `B の垂直抗力は重力の ${f(q.N, 2)} 倍　床からの高さ ${f(q.Y, 2)} r` : `離れた点の高さ ${f(q.off[1], 2)} r　今の高さ ${f(q.Y, 2)} r`; } });
    FIG_TASKS.m13 = ["「力」にして、垂直抗力の矢印が消える瞬間に B がどこにいるか見る", "h を少しずつ大きくして、B が頂上ですぐに面から離れるようになる h を探す"]; }

  PPROBLEMS.push(
/* ───────── 動く台 ───────── */
{ id: "m11", field: "力学", title: "壁につけた台、放した台", scope: "理系", min: 25, lv: 2, fig: "m11",
  syms: { m: "質量", M: "質量", g: "加速度", h: "長さ", "ℓ": "長さ", "μ'": "数" },
  st: R`水平でなめらかな床の上に、質量 $M$ の台が静止している。台の上面は、なめらかな曲面と粗い水平面がなめらかにつながったもので、その境目を Q とする。Q より左の曲面上に点 P があり、P は水平面より $h$ だけ高く、P と Q の水平方向の距離は $\ell$ である。曲面は P から Q まで下がり続けている。質量 $m$ の小物体を P に置いて静かに放すと、小物体は曲面をすべり降り、Q を通って水平面の上を右へすべる。小物体と水平面の間の動摩擦係数を $\mu'$、重力加速度の大きさを $g$ とする。小物体は台の面から離れず、台は傾かない。水平面は十分に長い。運動はすべて 1 つの鉛直面内で起こり、空気の抵抗は考えない。`,
  asks: [
    R`**実験 1** 台の左の側面を、床に固定された壁に接触させておき、小物体を P で放した。台と壁はつながっていない。`,
    R`(1) 小物体が、台に対して止まるまでに水平面の上をすべった距離 $d_1$ を求めよ。`,
    R`**実験 2** 壁を取り除き、台と小物体が静止した状態から、小物体を P で放した。`,
    R`(2) 小物体が Q に達したときの、台から見た小物体の速さ $u$ を求めよ。`,
    R`(3) 小物体が、台に対して止まるまでに水平面の上をすべった距離 $d_2$ を求めよ。`,
    R`(4) 小物体を放してから台に対して止まるまでに、台が床に対して動いた距離 $X$ を求めよ。` ],
  plan: { q: "小物体と台を合わせて考える。それぞれの場面で、保存するものをすべて選ぶ。", cols: ["水平方向の運動量の和", "力学的エネルギーの和"], rows: [
    { t: "実験 1：P から Q まで", ok: [0, 1], c: "cons", why: ["小物体に押された台を、壁が右向きに押し返します。水平方向に外からの力がはたらくので、保存しません。", "壁は動かないので、壁の力は仕事をしません。曲面もなめらかなので、保存します。"] },
    { t: "実験 1：Q から、台に対して止まるまで", ok: [1, 0], c: "cons", why: ["小物体が台に及ぼす動摩擦力は右向きなので、台は壁から離れます。残る水平方向の力は内力だけなので、保存します。", "動摩擦力の仕事の和は負です。面の上ですべった分だけ減ります。"] },
    { t: "実験 2：P から Q まで", ok: [1, 1], c: "cons", why: ["床はなめらかで、壁もありません。水平方向に外からの力がはたらかないので、保存します。", "台も動くので、垂直抗力は小物体にも台にも仕事をします。その和は 0 なので、2 つを合わせれば保存します。"] },
    { t: "実験 2：Q から、台に対して止まるまで", ok: [1, 0], c: "cons", why: ["動摩擦力は小物体と台の間の内力なので、運動量の和は変わりません。", "実験 1 と同じで、面の上ですべった分だけ減ります。"] } ] },
  force: { q: "実験 2 で、小物体が曲面をすべっている。床から見て、**台**にはたらく力をすべて選ぶ。", opts: [
    { t: "台の重力", ok: 1, why: R`大きさは $Mg$ です。` },
    { t: "小物体が台の面を押す力", ok: 1, why: "小物体が受ける垂直抗力の反作用です。左下を向いていて、この水平成分が台を左へ動かします。" },
    { t: "床が台を押す力", ok: 1, why: "台に触れているのは、小物体と床です。床はなめらかなので、この力は上を向きます。" },
    { t: "小物体の重力", c: "fbd", why: R`小物体の重力は、小物体にはたらく力です。台が受けるのは「小物体が面を押す力」で、大きさも $mg$ とは限りません。` },
    { t: "台が動く向きの、左向きの力", c: "fbd", why: "動く向きの力を別に加えてはいけません。台を左へ加速させるのは、小物体が押す力の水平成分です。" },
    { t: "右向きの慣性力", c: "rel", why: "慣性力を加えるのは、加速する物体から見るときだけです。ここでは床から見ています。" } ] },
  key: { q: R`実験 1 で、小物体が Q を通るときの速さを $v_1$、台に対して止まったときの共通の速さを $w$ とする。$d_1$ を決める式の組として正しいのは？`, opts: [
    { t: R`$mv_1=(m+M)w,\quad \dfrac12mv_1^2-\dfrac12(m+M)w^2=\mu'mgd_1$`, ok: 1, why: R`Q を通ったあとは運動量の和が保存し、力学的エネルギーは「動摩擦力の大きさ×すべった距離」だけ減ります。` },
    { t: R`$w=0,\quad \dfrac12mv_1^2=\mu'mgd_1$`, c: "cons", why: R`台に対して止まっても、床に対しては台と一緒に動いています。運動量 $mv_1$ は消えません。` },
    { t: R`$mv_1=(m+M)w,\quad \dfrac12mv_1^2-\dfrac12mw^2=\mu'mgd_1$`, c: "rel", why: R`小物体だけの式なら、右辺の距離は床に対して動いた距離です。$d_1$ は台の上ですべった距離なので、台の運動エネルギーも合わせて考えます。` },
    { t: R`$\dfrac12mv_1^2=\dfrac12(m+M)w^2,\quad mv_1-(m+M)w=\mu'mgd_1$`, c: "cons", why: "エネルギーと運動量の役割が入れかわっています。第 2 式は、左辺が運動量、右辺がエネルギーで、単位も合いません。" } ] },
  calc: [
    { q: R`(1) $d_1$ は？`, ans: "M*h/(μ'*(m+M))", hint: R`$v_1=\sqrt{2gh}$ と $w=\dfrac m{m+M}v_1$ を、エネルギーの式に入れます。`,
      traps: [["h/μ'", R`はじめの力学的エネルギー $mgh$ が、すべて摩擦で失われたとしています。止まったあとも、小物体と台は一緒に動いていて、運動エネルギーが残っています。`, "cons"], ["m*h/(μ'*(m+M))", R`残っている運動エネルギー $\frac12(m+M)w^2$ のほうを $\mu'mgd_1$ と等しくしています。摩擦で失われたのは、減った分です。`, "cons"], ["M*(M+2*m)*h/(μ'*(m+M)^2)", R`小物体だけについて「運動エネルギーの変化＝摩擦力の仕事」としています。それで出るのは、小物体が床に対して動いた距離です。台が動いた距離を引く必要があります。`, "rel"]],
      limits: [{ to: { M: "∞" }, want: "h/μ'", say: "台がとても重いときは、固定した面の上をすべるのと同じ距離になるはずです。" }, { to: { M: "0" }, want: "0", say: "台がとても軽いときは、台がすぐに小物体と同じ速度になるので、すべる距離は 0 に近づくはずです。" }], after: R`$\mu'mgd_1=mgh-\dfrac{m}{m+M}mgh=\dfrac M{m+M}mgh$ です。` },
    { q: R`(2) 台から見た小物体の速さ $u$ は？`, ans: "sqrt(2*g*h*(m+M)/M)", hint: R`床に対する小物体の速さを $v$、台の速さを $V$ とすると、$mv=MV$ です。逆向きに動くので $u=v+V$ となります。`,
      traps: [["sqrt(2*g*h)", R`台が動かないとした値です。実験 2 では、台も左へ動いて運動エネルギーをもちます。`, "cons"], ["sqrt(2*M*g*h/(m+M))", R`それは床に対する小物体の速さ $v$ です。台は逆向きに動いているので、台から見るともっと速く見えます。`, "rel"], ["sqrt(2*m^2*g*h/(M*(m+M)))", R`それは床に対する台の速さ $V$ です。`, "rel"], ["(M-m)*sqrt(2*g*h/(M*(m+M)))", R`$v-V$ を計算しています。小物体は右、台は左へ動くので、相対速度の大きさは $v+V$ です。`, "sgn"]],
      limits: [{ to: { M: "∞" }, want: "sqrt(2*g*h)", say: "台がとても重いときは、固定した台の上をすべり降りたときの速さになるはずです。" }], after: R`$v=\sqrt{\dfrac{2Mgh}{m+M}},\ V=\dfrac mMv$ で、$u=\left(1+\dfrac mM\right)v$ です。` },
    { q: R`(3) $d_2$ は？`, ans: "h/μ'", hint: "放す前も、台に対して止まったあとも、運動量の和は 0 です。止まったあと、小物体と台は床に対してどう動いているでしょう。",
      traps: [["M*h/(μ'*(m+M))", R`実験 1 の $d_1$ と同じ値です。実験 2 では運動量の和が 0 なので、最後は小物体も台も床に対して止まり、運動エネルギーは残りません。$\dfrac{v^2}{2\mu'g}$ から求めた場合もこの値になりますが、それは小物体が Q から床に対して進んだ距離です。`, "scene"], ["(m+M)*h/(M*μ')", R`$\dfrac{u^2}{2\mu'g}$ と計算しています。台も摩擦力の反作用で加速しているので、台から見た小物体の加速度の大きさは $\mu'g$ より大きくなります。`, "rel"]],
      limits: [{ to: { M: "∞" }, want: "h/μ'", say: "台がとても重いときは、固定した面の上をすべるのと同じ距離になるはずです。" }], after: R`$mgh=\mu'mgd_2$ です。台の質量によりません。$d_1$ より長くなるのは、実験 1 と違って、最後に運動エネルギーが残らないからです。` },
    { q: R`(4) 台が床に対して動いた距離 $X$ は？`, ans: "m*(ℓ+h/μ')/(m+M)", hint: R`小物体と台の重心は、水平方向に動きません。台が左へ $X$ 動く間に、小物体は床に対して右へどれだけ動くでしょう。`,
      traps: [["m*ℓ/(m+M)", "小物体が Q に達するまでの分です。そのあと水平面をすべる間も、台は減速しながら左へ動き続けます。", "scene"], ["m*(ℓ+h/μ')/M", R`小物体が動いた距離を $\ell+d_2$ としています。それは台から見た距離です。床に対しては、台が左へ動いた分だけ短く、$\ell+d_2-X$ です。`, "rel"], ["M*(ℓ+h/μ')/(m+M)", "それは小物体が床に対して動いた距離です。", "rel"], ["m*(ℓ+M*h/(μ'*(m+M)))/(m+M)", R`$d_2$ の代わりに、実験 1 の $d_1$ を使っています。`, "scene"]],
      limits: [{ to: { M: "∞" }, want: "0", say: "台がとても重いときは、台はほとんど動かないはずです。" }, { to: { m: "∞" }, want: "ℓ+h/μ'", say: "小物体がとても重いときは、小物体は床に対してほとんど動かず、台のほうが下を動いていくはずです。" }], after: R`$m(\ell+d_2-X)=MX$ を解きます。` } ],
  hole: { q: R`次は、実験 2 の $d_2$ と $X$ を求めた答案です。最初に誤りが入る行を選んでください。`, lines: [
    { t: R`小物体と台には、水平方向に外から力がはたらかない。はじめ静止していたから、水平方向の運動量の和はつねに 0 で、重心は水平方向に動かない。`, why: "床がなめらかで壁もないので、正しいです。" },
    { t: R`Q での小物体の速さを $v$、台の速さを $V$ とすると、$mv=MV,\ mgh=\frac12mv^2+\frac12MV^2$ より、$v+V=\sqrt{\frac{2(m+M)gh}M}$ である。`, why: "2 つの保存則を使ってよい場面で、計算も正しいです。" },
    { t: R`水平面の上で、小物体は左向きに大きさ $\mu'mg$ の動摩擦力を受けるから、小物体の床に対する加速度は、左向きに大きさ $\mu'g$ である。`, why: "床から見た運動方程式として正しいです。" },
    { t: R`台から見ると、小物体は速さ $v+V$ で Q を通り、大きさ $\mu'g$ の加速度で減速するから、$d_2=\frac{(v+V)^2}{2\mu'g}=\frac{(m+M)h}{\mu'M}$ である。`, bad: 1 },
    { t: R`台が左へ $X$ 動く間に、小物体は床に対して右へ $\ell+d_2-X$ 動く。重心が動かないから $m(\ell+d_2-X)=MX$ で、$X=\frac{m(\ell+d_2)}{m+M}$ となる。`, why: R`$d_2$ が正しければ、この関係は正しいです。` } ],
    c: "rel", fix: R`$\mu'g$ は**床に対する**加速度です。小物体は台に右向きの動摩擦力を及ぼすので、台も床に対して右向きに $\dfrac{\mu'mg}M$ の加速度をもちます。台から見た小物体の加速度の大きさは $\mu'g+\dfrac{\mu'mg}M=\dfrac{m+M}M\mu'g$ で、$d_2=\dfrac{(v+V)^2}{2\mu'g}\cdot\dfrac M{m+M}=\dfrac h{\mu'}$ となります。エネルギーから求めた値と一致します。` },
  model: [
    R`右向きを正とする。小物体と台が及ぼし合う力は内力なので、2 つを合わせて考える。`,
    R`**(1)** P から Q までの間、曲面は右下がりだから、小物体が台を押す力の水平成分は左向きである。台は壁に押しつけられ、静止したままである。曲面はなめらかだから力学的エネルギーは保存し、Q での小物体の速さを $v_1$ とすると $mgh=\dfrac12mv_1^2$、よって $v_1=\sqrt{2gh}$。`,
    R`Q を通ると、小物体は台から左向きに、台は小物体から右向きに、大きさ $\mu'mg$ の動摩擦力を受ける。台は壁から離れ、水平方向の外力はなくなるから、運動量の和が保存する。台に対して止まったときの共通の速度を $w$ とすると $mv_1=(m+M)w$。`,
    R`この間、動摩擦力が小物体と台にする仕事の和は $-\mu'mgd_1$ だから、$\dfrac12(m+M)w^2-\dfrac12mv_1^2=-\mu'mgd_1$。$w=\dfrac{m}{m+M}\sqrt{2gh}$ を代入して $\mu'mgd_1=mgh\left(1-\dfrac m{m+M}\right)$、よって $d_1=\dfrac{Mh}{\mu'(m+M)}$。`,
    R`**(2)** 実験 2 では水平方向の外力がなく、はじめ静止していたから、水平方向の運動量の和はつねに 0 である。Q で小物体が右へ速さ $v$、台が左へ速さ $V$ で動いているとすると $mv-MV=0$。また、P から Q までは力学的エネルギーの和が保存するから $mgh=\dfrac12mv^2+\dfrac12MV^2$。`,
    R`$V=\dfrac mMv$ を代入して $v=\sqrt{\dfrac{2Mgh}{m+M}}$。よって $u=v+V=\dfrac{m+M}Mv=\sqrt{\dfrac{2(m+M)gh}M}$。`,
    R`**(3)** 台に対して止まったとき、小物体と台の速度は等しく、運動量の和は 0 だから、ともに床に対して静止している。放してからここまでに失われた力学的エネルギー $mgh$ が、水平面の上で摩擦によって失われた $\mu'mgd_2$ に等しいから、$d_2=\dfrac h{\mu'}$。`,
    R`**(4)** 台が左へ $X$ 動くとき、小物体は床に対して右へ $\ell+d_2-X$ 動く。水平方向の運動量の和がつねに 0 だから重心は水平方向に動かず、$m(\ell+d_2-X)-MX=0$。よって $X=\dfrac{m}{m+M}\left(\ell+\dfrac h{\mu'}\right)$。` ],
  note: R`壁の有無で違うのは、最後に運動エネルギーが残るかどうかです。実験 1 では、小物体が降りる間に壁が台を押し、右向きの運動量 $m\sqrt{2gh}$ を与えました。だから台は止まらずに動き続け、その分だけ、摩擦で失われるエネルギーが少なくなります。` },

/* ───────── 単振動 ───────── */
{ id: "m12", field: "力学", title: "揺れを残さない加速", scope: "理系", min: 25, lv: 3, fig: "m12",
  syms: { m: "質量", k: "ばね定数", a: "加速度", t_1: "時間", v_0: "速さ" },
  st: R`水平でまっすぐなレールの上を、台車が動く。台車の床は水平でなめらかである。台車の左の壁に、ばね定数 $k$ の軽いばねの一端を固定し、他端に質量 $m$ の小物体をつけて床に置いた。ばねと小物体は、レールと同じ方向にだけ動く。はじめ、台車も小物体も静止し、ばねは自然の長さであった。時刻 $t=0$ から、台車を右向きに一定の大きさ $a$ の加速度で走らせ、時刻 $t=t_1$ に加速をやめて、そのあとは台車を一定の速度で走らせる。台車の動きは、小物体の運動の影響を受けない。台車から見た小物体の位置を $x$ で表し、ばねが自然の長さになる位置を $x=0$、右向きを正とする。小物体は台車の壁にぶつからず、空気の抵抗は考えない。`,
  asks: [
    R`まず、加速が長く続く場合を考える。`,
    R`(1) 加速している間の、ばねの縮みの最大値を $m,k,a$ で表せ。`,
    R`(2) ばねの縮みがはじめて最大になった瞬間の、地面に対する小物体の速さを $m,k,a$ で表せ。`,
    R`次に、小物体の単振動の 1 周期がたつ前の時刻 $t_1$ に、加速をやめた。`,
    R`(3) 加速をやめたあとの、台車から見た小物体の振動の振幅 $A$ を $m,k,a,t_1$ で表せ。`,
    R`最後に、台車の速さが $v_0$ になった瞬間に加速をやめることにした。`,
    R`(4) 加速をやめたあと、小物体が台車に対して静止し続けるような $a$ のうち、最大のものを $m,k,v_0$ で表せ。` ],
  plan: { q: "台車から見た小物体の運動を考える。それぞれの場面で、成り立つものをすべて選ぶ。", cols: [R`振動の中心は $x=0$`, R`周期は $2\pi\sqrt{\dfrac mk}$`, R`$\dfrac12mu^2+\dfrac12kx^2$ が一定（$u$ は台車から見た速度）`], rows: [
    { t: "加速している間", ok: [0, 1, 0], c: "shm", why: ["台車から見ると、左向きの慣性力が加わります。力の和が 0 になる位置は、左にずれます。", "一定の力が加わっても、ばね定数と質量は同じなので、周期は変わりません。", "慣性力も仕事をするので、この 2 つの和だけでは一定になりません。"] },
    { t: "加速をやめたあと", ok: [1, 1, 1], c: "shm", why: ["台車の速度が一定なので、慣性力はなくなります。中心は自然の長さの位置に戻ります。", "ばね定数と質量が同じなので、同じ周期です。", "仕事をするのは、ばねの力だけになります。"] } ] },
  force: { q: "加速している間で、ばねが縮んでいるときを、**台車から見て**考える。小物体にはたらく**水平方向**の力を、慣性力も含めてすべて選ぶ。", opts: [
    { t: "ばねが小物体を右へ押す力", ok: 1, why: R`縮んだばねは、小物体を自然の長さの位置へ押し戻します。$x<0$ なので、$-kx$ は正（右向き）です。` },
    { t: "左向きの慣性力", ok: 1, why: R`台車の加速度は右向きなので、慣性力は左向きに大きさ $ma$ です。` },
    { t: "右向きの慣性力", c: "rel", why: "慣性力は、台車の加速度と逆の向きです。電車が右へ加速すると、体は左へ押されるように感じます。" },
    { t: "台車の床が小物体を右へ引く摩擦力", c: "fbd", why: "床はなめらかなので、摩擦力はありません。小物体を右へ加速させているのは、ばねです。" },
    { t: "小物体が動いている向きの力", c: "fbd", why: "動く向きの力というものはありません。力は、ばねのように相手のある力と、慣性力だけです。" } ] },
  key: { q: R`加速している間、台車から見た小物体の加速度を $\alpha$ とする。運動方程式は？`, opts: [
    { t: R`$m\alpha=-kx-ma$`, ok: 1, why: R`$m\alpha=-k\left(x+\dfrac{ma}k\right)$ と直すと、中心と周期が読み取れます。` },
    { t: R`$m\alpha=-kx+ma$`, c: "sgn", why: "慣性力の向きが逆です。右向きが正で、台車は右へ加速しているので、慣性力は負の向きです。" },
    { t: R`$m\alpha=-kx$`, c: "rel", why: "地面から見た加速度なら、力はばねの力だけです。台車から見た加速度を使うときは、慣性力を加えます。" },
    { t: R`$0=-kx-ma$`, c: "bal", why: "つり合いの式です。小物体は台車の中で振動していて、台車に対する加速度は 0 ではありません。" } ] },
  calc: [
    { q: "(1) ばねの縮みの最大値は？", ans: "2*m*a/k", hint: R`小物体は、$x=0$ で台車に対して静止した状態から動き始めます。$x=0$ は、振動の中心でしょうか、端でしょうか。`,
      traps: [["m*a/k", R`それは振動の中心での縮みです。小物体はそこを最も速く通り過ぎて、反対側の端まで進みます。`, "shm"], ["-2*m*a/k", R`それは位置 $x$ の値です。縮みは長さなので、正の値で答えます。`, "sgn"]],
      limits: [{ to: { k: "∞" }, want: "0", say: "ばねがとても硬いときは、ばねはほとんど縮まないはずです。" }], after: R`中心は $x=-\dfrac{ma}k$、端は $x=0$ と $x=-\dfrac{2ma}k$ です。` },
    { q: "(2) そのとき、地面に対する小物体の速さは？", ans: "pi*a*sqrt(m/k)", hint: "ばねの縮みが最大のとき、小物体の台車に対する速度は 0 です。そこまでに半周期かかります。",
      traps: [["0", "それは台車に対する速さです。台車は地面に対して動いています。", "rel"], ["2*pi*a*sqrt(m/k)", "1 周期がたったときの速さです。端から反対の端までは、半周期です。", "shm"], ["pi/2*a*sqrt(m/k)", R`$\dfrac14$ 周期がたったときの台車の速さです。そのとき小物体は、端ではなく中心にいます。`, "shm"], ["a*sqrt(m/k)", R`それは、中心を通るときの台車に対する速さ $\dfrac{ma}k\omega$ です。`, "shm"]],
      limits: [{ to: { k: "∞" }, want: "0", say: "ばねがとても硬いときは周期が短く、縮みはすぐに最大になります。そのときの台車はまだ遅いはずです。" }], after: R`時刻 $\pi\sqrt{\dfrac mk}$ の台車の速さと同じです。` },
    { q: R`(3) 振幅 $A$ は？`, ans: "2*m*a/k*sin(t_1/2*sqrt(k/m))", when: ["2*pi*sqrt(m/k)-t_1"], hint: R`$\omega=\sqrt{\dfrac km}$ とします。加速をやめる瞬間の位置 $x_1=-\dfrac{ma}k(1-\cos\omega t_1)$ と、台車に対する速度 $u_1=-\dfrac{ma}k\omega\sin\omega t_1$ から $A^2=x_1^2+\dfrac{u_1^2}{\omega^2}$ を求めます。`,
      traps: [["2*m*a/k", "ばねの縮みが最大のときに加速をやめた場合の値です。やめる時刻によって、振幅は変わります。", "shm"], ["m*a/k", "加速している間の振幅のままとしています。加速をやめると中心が動くので、振幅は決め直しです。", "shm"], ["m*a/k*(1-cos(t_1*sqrt(k/m)))", R`加速をやめた瞬間の、中心からのずれだけです。そのとき速度もあるので、もっと先まで動きます。`, "shm"], ["m*a/k*sin(t_1*sqrt(k/m))", R`加速をやめた瞬間の速度だけを使っています。そのとき新しい中心 $x=0$ からずれているので、その分も加えます。`, "shm"]],
      limits: [{ to: { t_1: "0" }, want: "0", say: "加速する時間がとても短いときは、揺れもほとんど残らないはずです。" }, { to: { t_1: "pi*sqrt(m/k)" }, want: "2*m*a/k", say: "ちょうど半周期でやめると、縮みが最大で、台車に対する速さが 0 です。振幅は (1) の値と同じになるはずです。" }], after: R`$A=\dfrac{ma}k\sqrt{2(1-\cos\omega t_1)}=\dfrac{2ma}k\sin\dfrac{\omega t_1}2$ です。$\sqrt{\ }$ の形で答えても正解です。` },
    { q: R`(4) 最大の $a$ は？`, ans: "v_0/(2*pi)*sqrt(k/m)", hint: R`加速をやめる瞬間に、小物体が $x=0$ にいて、台車に対する速度も 0 なら、揺れは残りません。はじめてそうなるのはいつでしょう。加速する時間は $\dfrac{v_0}a$ です。`,
      traps: [["v_0/pi*sqrt(k/m)", "半周期でやめています。そのときは縮みが最大なので、揺れが最も大きく残ります。", "shm"], ["v_0*sqrt(k/m)", R`$t_1=\sqrt{\dfrac mk}$ としています。周期は $2\pi\sqrt{\dfrac mk}$ です。`, "shm"], ["v_0/(4*pi)*sqrt(k/m)", "2 周期かけて加速しています。揺れは残りませんが、もっと大きな加速度でも実現できます。", "shm"]],
      limits: [{ to: { k: "∞" }, want: "∞", say: "ばねがとても硬いときは周期が短いので、短い時間で強く加速しても、揺れを残さずに済むはずです。" }], after: R`$\dfrac{v_0}a=2\pi\sqrt{\dfrac mk}$ です。` } ],
  hole: { q: "次は、(4) の答案です。結論は正しいのですが、理由が誤っている行が 1 つあります。その行を選んでください。", lines: [
    { t: R`加速している間の運動方程式は $m\alpha=-k\left(x+\frac{ma}k\right)$ だから、小物体は $x=-\frac{ma}k$ を中心とし、周期 $2\pi\sqrt{\frac mk}$ の単振動をする。`, why: "中心も周期も、正しく読み取れています。" },
    { t: R`$t=0$ に $x=0$ で台車に対して静止していたから、小物体は $x=-\frac{2ma}k$ と $x=0$ の間を往復する。`, why: R`$x=0$ は振動の端なので、正しいです。` },
    { t: R`加速をやめたあと、小物体が台車に対して静止し続けるには、やめる瞬間に $x=0$ でなければならない。$x=0$ に戻るのは 1 周期ごとで、最も早いのは $t_1=2\pi\sqrt{\frac mk}$ のときである。`, why: R`$x\ne0$ ならばねの力がはたらくので、静止し続けません。必要な条件として正しいです。` },
    { t: R`$x=0$ では、ばねの力は 0 である。加速をやめたあとは慣性力もないから、小物体には水平方向の力がはたらかず、台車に対して静止し続ける。`, bad: 1 },
    { t: R`加速する時間は $\frac{v_0}a$ だから、短いほど $a$ は大きい。よって最大の $a$ は、$\frac{v_0}a=2\pi\sqrt{\frac mk}$ より $a=\frac{v_0}{2\pi}\sqrt{\frac km}$ である。`, why: "時間と加速度の関係も計算も、正しいです。" } ],
    c: "shm", fix: R`力が 0 でも、速度があれば小物体は動き続けます。加速をやめたあとの $x=0$ は振動の中心なので、そこを速度をもって通れば、揺れが残ります。ここで静止し続けるのは、加速している間の振動で $x=0$ が**端**にあたり、台車に対する速度も 0 だからです。「$x=0$ は端だから、このとき台車に対する速度は 0」の一言が要ります。` },
  model: [
    R`台車から見た小物体の速度を $u$、加速度を $\alpha$ とし、$\omega=\sqrt{\dfrac km}$ とおく。`,
    R`**(1)** 加速している間、台車から見ると、小物体にはばねの力 $-kx$ と慣性力 $-ma$ がはたらくから、$m\alpha=-kx-ma=-k\left(x+\dfrac{ma}k\right)$。よって小物体は、$x=-\dfrac{ma}k$ を中心とする角振動数 $\omega$ の単振動をする。`,
    R`$t=0$ で $x=0,\ u=0$ だから、$x=0$ が一方の端で、振幅は $\dfrac{ma}k$ である。もう一方の端は $x=-\dfrac{2ma}k$ だから、縮みの最大値は $\dfrac{2ma}k$。`,
    R`**(2)** 縮みがはじめて最大になるのは半周期後の $t=\dfrac\pi\omega$ で、このとき $u=0$ だから、地面に対する小物体の速度は台車の速度に等しい。よって速さは $a\cdot\dfrac\pi\omega=\pi a\sqrt{\dfrac mk}$。`,
    R`**(3)** (1) より $x=-\dfrac{ma}k(1-\cos\omega t),\ u=-\dfrac{ma}k\omega\sin\omega t$。加速をやめる瞬間、台車の速度も小物体の速度も急には変わらないから、そのあとの運動は、$t=t_1$ でのこの $x,u$ の値から始まる。`,
    R`加速をやめたあとは慣性力がなく、$m\alpha=-kx$ だから、$x=0$ を中心とする角振動数 $\omega$ の単振動になる。$\dfrac12kA^2=\dfrac12kx^2+\dfrac12mu^2$ より $A^2=x^2+\dfrac{u^2}{\omega^2}=\left(\dfrac{ma}k\right)^2\left\{(1-\cos\omega t_1)^2+\sin^2\omega t_1\right\}=\left(\dfrac{ma}k\right)^2\cdot2(1-\cos\omega t_1)=\left(\dfrac{2ma}k\right)^2\sin^2\dfrac{\omega t_1}2$。`,
    R`$0<\omega t_1<2\pi$ より $\sin\dfrac{\omega t_1}2>0$ だから、$A=\dfrac{2ma}k\sin\left(\dfrac{t_1}2\sqrt{\dfrac km}\right)$。`,
    R`**(4)** 加速をやめたあとは $x=0$ を中心とする単振動だから、台車に対して静止し続けるのは、やめる瞬間に $x=0$ かつ $u=0$ のときである。加速している間に $x=0$ となるのは $\cos\omega t=1$、すなわち $\omega t=2n\pi$（$n$ は正の整数）のときで、このとき $u=0$ もみたされる。`,
    R`加速する時間は $\dfrac{v_0}a$ だから $a=\dfrac{\omega v_0}{2n\pi}$。最大のものは $n=1$ のときで、$a=\dfrac{v_0}{2\pi}\sqrt{\dfrac km}$。` ],
  note: R`加速する時間が周期の整数倍でなくても、揺れを残さない方法があります。はじめの半周期だけ加速度を $\dfrac a2$ にすると、その終わりに小物体は縮み $\dfrac{ma}k$ の端にいて、台車に対する速度は 0 です。そこで加速度を $a$ に上げると、その位置が新しい中心になるので、小物体は台車に対して止まったままになります。加速をやめるときも、最後の半周期を $\dfrac a2$ にすれば、小物体は自然の長さの位置で止まります。` },

/* ───────── 衝突と円運動 ───────── */
{ id: "m13", field: "力学", title: "振り子がはじき出す", scope: "理系", min: 25, lv: 2, fig: "m13",
  syms: { m: "質量", g: "加速度", h: "長さ", r: "長さ", e: "数" }, when: ["1-e", "r-2*e^2*h"],
  st: R`半径 $r$ のなめらかな半円柱が、平らな面を下にして水平な床に固定されている。円柱の軸に垂直な断面の半円の中心を O、最も高い点を T とする。T の真上にある固定点から、質量 $m$ の小球 A を軽くて伸びない糸でつるす。A の最下点は T に一致し、T には小物体 B が置かれて静止している。糸を張ったまま、この断面を含む鉛直面内で A を左へ動かし、T より $h$ だけ高い位置で静かに放した。A は T で B に水平に衝突し、衝突の直後に A は静止して、B は右へ動き出した。A と B の間の反発係数を $e\ (0<e<1)$、重力加速度の大きさを $g$ とする。糸の長さは $h$ より長い。A と B の大きさと、空気の抵抗は考えない。`,
  asks: [
    R`(1) B の質量を求めよ。`,
    R`(2) 衝突によって失われた力学的エネルギーを求めよ。`,
    R`(3) B が、T ですぐに離れることなく、面に沿ってすべり出すための条件は $h<h_0$ と表される。$h_0$ を求めよ。`,
    R`(4) $h<h_0$ のとき、B が面から離れる点の、床からの高さ $y$ を求めよ。` ],
  plan: { q: "それぞれの場面で、（　）の中の物体について、保存するものをすべて選ぶ。", cols: ["水平方向の運動量（の和）", "力学的エネルギー（の和）"], rows: [
    { t: "放してから、衝突の直前まで（A）", ok: [0, 1], c: "cons", why: ["糸の張力に水平成分があるので、A の水平方向の運動量は変わります。", "張力は A の動く向きに垂直なので、仕事をしません。"] },
    { t: "衝突の直前から直後まで（A と B）", ok: [1, 0], c: "cons", why: ["T では、糸の張力も重力も面の垂直抗力も鉛直方向を向きます。水平方向の力は、A と B が押し合う内力だけです。", R`$e<1$ なので、一部が失われます。`] },
    { t: "面に沿ってすべっている間（B）", ok: [0, 1], c: "cons", why: ["垂直抗力に水平成分があるので、保存しません。", "面はなめらかで動かないので、垂直抗力は仕事をしません。"] },
    { t: "面を離れてから、床に着く直前まで（B）", ok: [1, 1], c: "cons", why: ["はたらく力は重力だけです。水平方向には力がありません。", "仕事をするのは重力だけです。"] } ] },
  force: { q: "B が、頂上の右側で面に沿ってすべっている。床から見て、B にはたらく力をすべて選ぶ。", opts: [
    { t: "重力", ok: 1, why: "いつでもはたらきます。" },
    { t: "面が B を押す垂直抗力", ok: 1, why: "B に触れているのは面だけです。なめらかなので、向きは面に垂直で、O から遠ざかる向きです。" },
    { t: "O に向かう向心力", c: "fbd", why: "向心力は、重力と垂直抗力を合わせた力の、中心へ向かう成分の呼び名です。3 つ目の力として加えてはいけません。" },
    { t: "O から遠ざかる遠心力", c: "rel", why: "遠心力は、B と一緒に回る立場から見るときに加える慣性力です。床から見るときは加えません。" },
    { t: "A に押された右向きの力", c: "fbd", why: "A が押すのは衝突の間だけです。離れたあとは触れていないので、力もありません。残っているのは速度です。" } ] },
  key: { q: R`B の質量を $M$ とする。鉛直線 OT から角 $\theta$ だけ離れた面上の位置を B が速さ $w$ で通るとき、垂直抗力の大きさを $N$ とする。O に向かう向きの運動方程式は？`, opts: [
    { t: R`$M\dfrac{w^2}r=Mg\cos\theta-N$`, ok: 1, why: R`中心に向かうのは重力の成分 $Mg\cos\theta$ で、垂直抗力は中心から遠ざかる向きです。` },
    { t: R`$M\dfrac{w^2}r=N-Mg\cos\theta$`, c: "sgn", why: "円の内側の面に沿って、低い所を通るときの式です。ここでは面の外側にいるので、垂直抗力は中心から遠ざかる向きです。" },
    { t: R`$M\dfrac{w^2}r=Mg-N$`, c: "fbd", why: R`重力の全部が中心を向くのは、頂上だけです。中心に向かう成分は $Mg\cos\theta$ です。` },
    { t: R`$N=Mg\cos\theta$`, c: "bal", why: "面に垂直な方向のつり合いの式です。平らな斜面なら正しいのですが、B は円運動をしていて、中心へ向かう加速度があります。" } ] },
  calc: [
    { q: "(1) B の質量は？", ans: "m/e", hint: R`衝突直前の A の速さを $v_0$、直後の B の速さを $V$ とすると、$mv_0=MV$ と $V=ev_0$ が成り立ちます。`,
      traps: [["e*m", R`反発係数の式を $v_0=eV$ としています。$e$ は（離れる速さ）÷（近づく速さ）で、近づく速さが $v_0$ です。`, "rel"], ["m", "衝突の前後で力学的エネルギーも保存するとした値です。それが成り立つのは反発係数が 1 のときだけです。", "cons"]],
      limits: [{ to: { e: "1" }, want: "m", say: "反発係数が 1 なら、質量の等しい物体どうしの弾性衝突で速度が入れかわり、A が止まるはずです。" }, { to: { e: "0" }, want: "∞", say: "反発係数がとても小さいのに A が止まるのは、B が動かない壁のように重いときのはずです。" }], after: R`$M=\dfrac{mv_0}V=\dfrac me$ です。B は A より重くなります。` },
    { q: "(2) 失われた力学的エネルギーは？", ans: "(1-e)*m*g*h", hint: R`衝突の直後、運動しているのは B だけです。B の質量は $\dfrac me$、速さは $e\sqrt{2gh}$ です。`,
      traps: [["(1-e^2)*m*g*h", R`B の質量を $m$ のままにして $\frac12m(ev_0)^2$ を計算しています。固定された壁や床ではね返る場合の式と同じ形ですが、ここでは動くのは B で、質量は $\dfrac me$ です。`, "cons"], ["e*m*g*h", "それは衝突の直後に B がもっている運動エネルギーです。失われた分は、はじめとの差です。", "cons"], ["m*g*h", "A が失ったエネルギーです。そのうちの一部は B に渡っています。", "scene"]],
      limits: [{ to: { e: "1" }, want: "0", say: "反発係数が 1 なら、力学的エネルギーは失われないはずです。" }], after: R`$mgh-\dfrac12\cdot\dfrac me\cdot e^2\cdot2gh=(1-e)mgh$ です。` },
    { q: R`(3) $h_0$ は？`, ans: "r/(2*e^2)", when: ["1-e"], hint: R`T での垂直抗力を $N$ とすると $M\dfrac{V^2}r=Mg-N$ です。すべり出すには $N>0$ が必要です。`,
      traps: [["r/2", R`衝突前の A の速さ $\sqrt{2gh}$ をそのまま使っています。B が動き出す速さは、その $e$ 倍です。`, "scene"], ["r/e^2", R`$V^2=e^2gh$ としています。$v_0^2=2gh$ の 2 が抜けています。`, "ext"], ["5*r/(2*e^2)", R`円の**内側**の面を一周するための条件 $V^2=5gr$ を使っています。B は外側の面にいるので、条件も向きも違います。`, "bind"]],
      limits: [{ to: { e: "1" }, want: "r/2", say: "反発係数が 1 なら、B は衝突前の A と同じ速さで動き出します。その場合の条件に一致するはずです。" }], after: R`$V^2=2e^2gh<gr$ です。速すぎると、重力だけでは円に沿って曲げきれず、すぐに離れます。` },
    { q: R`(4) 高さ $y$ は？`, ans: "2*(r+e^2*h)/3", hint: R`離れる瞬間は $N=0$ です。$\dfrac{w^2}r=g\cos\theta$、$y=r\cos\theta$ と、T からの力学的エネルギーの保存を組み合わせます。`,
      traps: [["2*r/3", R`B が T から静かにすべり出したとした値です。B ははじめから速さ $V$ をもっています。`, "scene"], ["2*(r+h)/3", R`衝突を通して力学的エネルギーが保存するとしています。B の初めの速さは $e\sqrt{2gh}$ です。`, "cons"], ["r/2+e^2*h", R`離れる瞬間の式を $\dfrac{Mw^2}r=Mg$ としています。中心に向かうのは重力の一部で、$Mg\cos\theta$ です。`, "fbd"], ["(r-2*e^2*h)/3", "それは T から下がった距離です。床からの高さに直します。", "sgn"], ["2*(r-e^2*h)", R`エネルギーの式の符号が逆で、下がるほど遅くなることになっています。$w^2=V^2+2g(r-y)$ です。`, "sgn"]],
      limits: [{ to: { h: "0" }, want: "2*r/3", say: R`$h$ がとても小さいときは、B が頂上から静かにすべり出したときの、離れる高さに近づくはずです。` }, { to: { h: "r/(2*e^2)" }, want: "r", say: R`$h=h_0$ なら B は T ですぐに離れるので、高さは $r$ になるはずです。` }], after: R`$\cos\theta=\dfrac23\left(1+\dfrac{e^2h}r\right)$ です。速く動き出すほど、高い位置で離れます。` } ],
  hole: { q: "次は、(1) と (4) の答案です。結論は正しいのですが、途中に誤っている行が 1 つあります。その行を選んでください。", lines: [
    { t: R`糸の張力は A の動く向きに垂直で、仕事をしない。よって A の力学的エネルギーは保存し、衝突直前の A の速さは $v_0=\sqrt{2gh}$ である。`, why: "張力が仕事をしない理由も書けています。" },
    { t: R`衝突の直前と直後で水平方向の運動量の和は保存するから、B の質量を $M$、直後の速さを $V$ として $mv_0=MV$。反発係数の式 $V=ev_0$ と合わせて $M=\frac me$ である。`, why: "A が静止することも、反発係数の向きも、正しく使えています。" },
    { t: R`$h<\frac r{2e^2}$ とする。T では B にはたらく重力と垂直抗力がつり合い、$N=Mg>0$ となるから、B は面に接したまますべり出す。`, bad: 1 },
    { t: R`鉛直線 OT から角 $\theta$ の位置での速さを $w$ とすると、$\frac12Mw^2=\frac12MV^2+Mgr(1-\cos\theta)$、$M\frac{w^2}r=Mg\cos\theta-N$ である。`, why: "力学的エネルギーの保存も、中心に向かう向きの運動方程式も正しいです。" },
    { t: R`2 式から $N=Mg\left(3\cos\theta-2-\frac{2e^2h}r\right)$ で、$N$ は $\theta$ とともに減る。$N=0$ となる $\cos\theta=\frac23\left(1+\frac{e^2h}r\right)$ の点で B は面を離れ、その高さは $r\cos\theta=\frac23(r+e^2h)$ である。`, why: R`$h<\frac r{2e^2}$ なら $\cos\theta<1$ なので、このような点は面の上にあります。` } ],
    c: "bal", fix: R`B は T でも速さ $V$ で円運動をしているので、下向きに $\dfrac{V^2}r$ の加速度があります。力はつり合っていません。正しくは $M\dfrac{V^2}r=Mg-N$ より $N=Mg\left(1-\dfrac{2e^2h}r\right)$ で、$h<\dfrac r{2e^2}$ だから $N>0$ です。つり合いを理由にすると、$h$ がどんなに大きくても離れないことになってしまいます。` },
  model: [
    R`**(1)** 衝突直前の A の速さを $v_0$ とする。糸の張力は A の動く向きに垂直で仕事をしないから、$mgh=\dfrac12mv_0^2$、よって $v_0=\sqrt{2gh}$。`,
    R`B の質量を $M$、衝突直後の速さを $V$ とする。衝突の間、水平方向には A と B が及ぼし合う力だけがはたらくから、運動量の和が保存し $mv_0=MV$。反発係数の式は $V-0=e(v_0-0)$、よって $V=ev_0$。この 2 式から $M=\dfrac me$。`,
    R`**(2)** 失われた力学的エネルギーは $\dfrac12mv_0^2-\dfrac12MV^2=mgh-\dfrac12\cdot\dfrac me\cdot e^2\cdot2gh=(1-e)mgh$。`,
    R`**(3)** B が面上にあり、鉛直線 OT から角 $\theta$ の位置を速さ $w$ で通るとき、垂直抗力の大きさを $N$ とすると、O に向かう向きの運動方程式は $M\dfrac{w^2}r=Mg\cos\theta-N$。面はなめらかだから、力学的エネルギーの保存より $\dfrac12Mw^2=\dfrac12MV^2+Mgr(1-\cos\theta)$。`,
    R`$V^2=2e^2gh$ を用いて $w$ を消去すると $N=Mg\left(3\cos\theta-2-\dfrac{2e^2h}r\right)$。$N$ は $\theta$ が大きくなるにつれて減るから、B が面に沿ってすべり出すための条件は、$\theta=0$ で $N>0$ となること、すなわち $1-\dfrac{2e^2h}r>0$。よって $h_0=\dfrac r{2e^2}$。`,
    R`**(4)** B が面から離れるのは $N=0$ となるときで、$\cos\theta=\dfrac23\left(1+\dfrac{e^2h}r\right)$。$h<h_0$ より、右辺は $\dfrac23$ より大きく 1 より小さいから、このような $\theta$ が $0<\theta<\dfrac\pi2$ にある。`,
    R`床からの高さは $y=r\cos\theta=\dfrac23(r+e^2h)$。` ],
  note: R`B が床に着く直前の速さは、離れる位置を使わずに求められます。衝突のあとは最後まで力学的エネルギーが保存するので、$\dfrac12Mv^2=\dfrac12MV^2+Mgr$ より $v=\sqrt{2g(r+e^2h)}$ です。途中の道すじが変わっても使えるところが、保存則の強みです。` }
  );
}
