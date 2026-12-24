/* 動く図。FIGS[id](host) が canvas と操作部を作り、片付け用の関数を返す */
const FIGS = (() => {
  /* 色は図を置いた場所の変数から取る。教科の色の上でも合う */
  /* 暗い配色では --ink の線が白くなる。図の中の「黒：」という色の名前も、描くときに「白：」に替える */
  let ura = false;
  const theme = el => { const cs = getComputedStyle(el), css = n => cs.getPropertyValue(n).trim(); ura = /^#[89a-f]/i.test(css("--ink")); return { ink: css("--ink"), sub: css("--sub"), line: css("--line"), noki: css("--noki"), red: css("--red"), wash: css("--wash"), paper: css("--sheet"), fill: css("--fill"), redfill: css("--redfill") }; };
  const FONT = '"Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", sans-serif';
  const TAU = Math.PI * 2;

  function make(host, o) {
    const st = { ...o.state };
    const cv = document.createElement("canvas");
    cv.className = "fig-canvas"; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", o.label);
    if (o.drag) { cv.style.touchAction = "none"; cv.style.cursor = "grab"; }
    const read = document.createElement("div"); read.className = "fig-read"; read.setAttribute("aria-live", "off");
    const ctl = document.createElement("div"); ctl.className = "fig-ctl";
    const outs = [];
    for (const c of o.controls || []) {
      if (c.type === "button") {
        const b = document.createElement("button"); b.type = "button"; b.className = "btn small"; b.textContent = c.label;
        b.onclick = () => { c.act(st); sync(); paint(); }; ctl.append(b);
      } else if (c.type === "choice") {
        const g = document.createElement("div"); g.className = "seg"; g.setAttribute("role", "group"); g.setAttribute("aria-label", c.label);
        for (const [v, t] of c.options) { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = () => { st[c.id] = v; sync(); paint(); }; g.append(b); outs.push(() => b.setAttribute("aria-pressed", st[c.id] === v)); }
        ctl.append(g);
      } else {
        const l = document.createElement("label"); l.className = "slider";
        const s = document.createElement("span"), i = document.createElement("input"), v = document.createElement("output");
        s.textContent = c.label; i.type = "range"; i.min = c.min; i.max = c.max; i.step = c.step; i.id = "fig-" + o.id + "-" + c.id; l.htmlFor = i.id;
        i.oninput = () => { st[c.id] = +i.value; if (c.on) c.on(st); sync(); paint(); };
        l.append(s, i, v); ctl.append(l);
        outs.push(() => { i.value = st[c.id]; v.textContent = c.fmt ? c.fmt(st[c.id]) : st[c.id]; if (c.when) l.style.display = c.when(st) ? "" : "none"; });
      }
    }
    host.append(cv, read, ctl);
    const sync = () => outs.forEach(f => f());
    let raf = 0, W = 0, H = 0, kb = null;
    const paint = () => { if (!raf) raf = requestAnimationFrame(() => {
      raf = 0; const w = cv.clientWidth; if (!w) return;
      const h = typeof o.h === "function" ? o.h(w) : o.h, d = Math.min(3, devicePixelRatio || 1);
      if (W !== w || H !== h || cv.width !== Math.round(w * d)) { W = w; H = h; cv.style.height = h + "px"; cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
      const x = cv.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); x.lineJoin = x.lineCap = "round"; x.font = "13px " + FONT; x.textBaseline = "middle";
      o.draw(x, w, h, st, theme(cv)); if (kb?.on) { const c = theme(cv); x.setLineDash([]); x.beginPath(); x.arc(kb.x, kb.y, kb.held ? 9 : 13, 0, 7); x.lineWidth = kb.held ? 4 : 2.5; x.strokeStyle = c.red; x.stroke(); } const r = o.read ? o.read(st) : ""; if (read.dataset.r !== r) { read.dataset.r = r; read.replaceChildren(...r.split(/\^(.)/).map((t, i) => { if (!(i % 2)) return t; const u = document.createElement("sup"); u.textContent = t; return u; })); }
    }); };
    if (o.drag) {
      let last = null;
      const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
      cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); last = pos(e); cv.style.cursor = "grabbing"; o.drag(st, { ...last, dx: 0, dy: 0, w: W, h: H, start: true }); paint(); };
      cv.onpointermove = e => { if (!last) return; const p = pos(e); o.drag(st, { ...p, dx: p.x - last.x, dy: p.y - last.y, w: W, h: H }); last = p; sync(); paint(); };
      cv.onpointerup = cv.onpointercancel = () => { last = null; cv.style.cursor = "grab"; };
      /* キーボード。位置を使わない図（回すだけ）は矢印でそのまま回す。ほかは印を動かし、Enter でつかむ・放す。
         説明の行は、一度出したら図から離れても残す。消すと下のボタンが動き、押した所からずれるため */
      const turn = !/\be\.(x|y|start)\b/.test(String(o.drag)), step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }, hint = document.createElement("p");
      const say = () => { hint.textContent = turn ? "矢印キーで回せます。" : kb.held ? "つかんでいます。矢印キーで動かし、Enter で放します。" : "矢印キーで丸い印を動かし、Enter でつかみます。Shift を押すと細かく動きます。"; };
      hint.className = "fig-hint"; hint.id = "fig-hint-" + o.id; hint.hidden = true; hint.setAttribute("role", "status"); cv.after(hint);
      cv.tabIndex = 0; cv.setAttribute("role", "application"); cv.setAttribute("aria-describedby", hint.id);
      cv.onfocus = () => { if (!cv.matches(":focus-visible")) return; hint.style.minHeight = ""; kb = kb || { x: W / 2, y: H / 2 }; kb.on = !turn; kb.held = false; hint.hidden = false; say(); read.setAttribute("aria-live", "polite"); paint(); };
      cv.onblur = () => { if (kb) kb.on = kb.held = false; if (!hint.hidden) { hint.style.minHeight = hint.offsetHeight + "px"; say(); } read.setAttribute("aria-live", "off"); paint(); };
      cv.onkeydown = e => {
        const d = step[e.key], go = e.key === "Enter" || e.key === " "; if (!(d || (go && !turn)) || e.ctrlKey || e.altKey || e.metaKey) return;
        e.preventDefault(); if (!kb || hint.hidden) { kb = kb || { x: W / 2, y: H / 2 }; hint.hidden = false; } kb.on = !turn;
        if (go) { kb.held = !kb.held; if (kb.held) o.drag(st, { x: kb.x, y: kb.y, dx: 0, dy: 0, w: W, h: H, start: true }); }
        else { const n = e.shiftKey ? 2 : 10, x = turn ? kb.x : Math.max(0, Math.min(W, kb.x + d[0] * n)), y = turn ? kb.y : Math.max(0, Math.min(H, kb.y + d[1] * n)), m = { x, y, dx: turn ? d[0] * n : x - kb.x, dy: turn ? d[1] * n : y - kb.y, w: W, h: H }; kb.x = x; kb.y = y; if (turn || kb.held) o.drag(st, m); }
        say(); sync(); paint();
      };
    }
    const ro = new ResizeObserver(paint); ro.observe(cv);
    const mo = new MutationObserver(paint); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = matchMedia("(prefers-color-scheme: dark)"); mq.addEventListener("change", paint);
    if (document.fonts) document.fonts.ready.then(paint);
    sync(); paint();
    return () => { ro.disconnect(); mo.disconnect(); mq.removeEventListener("change", paint); cancelAnimationFrame(raf); raf = 1; };
  }

  /* 描画の小道具 */
  const seg = (x, a, b, col, w = 1.5, dash) => { x.strokeStyle = col; x.lineWidth = w; x.setLineDash(dash || []); x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke(); x.setLineDash([]); };
  const poly = (x, pts, fill, col, w = 1.5) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.closePath(); if (fill) { x.fillStyle = fill; x.fill(); } if (col) { x.strokeStyle = col; x.lineWidth = w; x.stroke(); } };
  const path = (x, pts, col, w = 2, dash) => { x.strokeStyle = col; x.lineWidth = w; x.setLineDash(dash || []); x.beginPath(); let on = false; for (const p of pts) { if (!p) { on = false; continue; } on ? x.lineTo(...p) : x.moveTo(...p); on = true; } x.stroke(); x.setLineDash([]); };
  const dot = (x, p, r, fill, col) => { x.beginPath(); x.arc(p[0], p[1], r, 0, TAU); x.fillStyle = fill; x.fill(); if (col) { x.strokeStyle = col; x.lineWidth = 1.5; x.stroke(); } };
  const txt = (x, s, p, col, o = {}) => { x.save(); x.fillStyle = col; x.font = (o.b ? "bold " : "") + (o.s || 13) + "px " + FONT; x.textAlign = o.a || "left"; const z = o.s || 13, small = x.font.replace(z + "px", Math.round(z * .78) + "px"), full = x.font, parts = (ura ? String(s).replace(/黒(?=[：はの])/g, "白") : String(s)).split(/\^(.)/).map((t, i) => { x.font = i % 2 ? small : full; return { t, up: i % 2, w: x.measureText(t).width }; });
    const W = parts.reduce((a, q) => a + q.w, 0); let X = p[0] - (o.a === "center" ? W / 2 : o.a === "right" ? W : 0); x.textAlign = "left";
    for (const q of parts) { x.font = q.up ? small : full; const y = p[1] - (q.up ? z * .42 : 0); if (o.halo) { x.strokeStyle = o.halo; x.lineWidth = 4; x.strokeText(q.t, X, y); } x.fillText(q.t, X, y); X += q.w; } x.restore(); };
  const f = (v, d = 3) => { const s = (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d); return s.replace("-", "−"); };
  /* z を上にした平行投影 */
  const cam = (yaw, pitch, cx, cy, s) => ([X, Y, Z]) => { const a = X * Math.cos(yaw) - Y * Math.sin(yaw), b = X * Math.sin(yaw) + Y * Math.cos(yaw); return [cx + s * a, cy - s * (Z * Math.cos(pitch) + b * Math.sin(pitch))]; };
  const orbit = (st, e) => { st.yaw += e.dx * .01; st.pitch = Math.max(.05, Math.min(1.45, st.pitch + e.dy * .008)); };
  const plot = (box, xr, yr) => (X, Y) => [box[0] + (X - xr[0]) / (xr[1] - xr[0]) * box[2], box[1] + box[3] - (Y - yr[0]) / (yr[1] - yr[0]) * box[3]];
  const curve = (P, fn, a, b, yr, n = 240) => { const r = []; for (let i = 0; i <= n; i++) { const X = a + (b - a) * i / n, Y = fn(X); r.push(Number.isFinite(Y) && Y >= yr[0] && Y <= yr[1] ? P(X, Y) : null); } return r; };
  const clip = (x, b, fn) => { x.save(); x.beginPath(); x.rect(...b); x.clip(); fn(); x.restore(); };
  const powmod = (b, e, m) => { let r = 1 % m; while (e--) r = r * b % m; return r; };

  const F = {};

  /* 整数1: 余りの表 */
  F.mod = host => make(host, { id: "mod", label: "2のn乗、nの2乗、その和を、選んだ数で割った余りの表", h: 176, state: { q: 4 },
    controls: [{ id: "q", label: "割る数", min: 2, max: 8, step: 1 }],
    draw(x, w, h, st, c) {
      const N = 18, L = 46, cw = (w - L) / N, rows = [["n", n => n], ["2^n", n => powmod(2, n, st.q)], ["n²", n => n * n % st.q], ["和", n => (powmod(2, n, st.q) + n * n) % st.q]];
      const fs = cw < 22 ? 11 : 14;
      rows.forEach(([lab, fn], r) => { const y = 24 + r * 42; txt(x, lab, [2, y], r ? c.ink : c.sub, { s: 14 });
        for (let n = 1; n <= N; n++) { const X = L + (n - 1) * cw, v = fn(n);
          if (r === 3) { x.fillStyle = v === 0 ? c.noki : c.wash; x.fillRect(X + 1, y - 16, cw - 2, 32); }
          txt(x, String(v), [X + cw / 2, y], r === 0 ? c.sub : r === 3 && v === 0 ? c.paper : c.ink, { a: "center", s: fs, b: r === 3 && v === 0 }); } });
    },
    read(st) { const z = []; for (let n = 1; n <= 18; n++) if ((powmod(2, n, st.q) + n * n) % st.q === 0) z.push(n); return `和が ${st.q} で割り切れる n：${z.length ? z.join(", ") : "なし"}`; } });

  /* 整数2: 平方数の余りと 2^m+65 の余り */
  F.sq = host => { const sets = st => { const s = new Set(), t = new Set(); for (let i = 0; i < st.q; i++) s.add(i * i % st.q); for (let m = st.par ? 1 : 2; m < 60; m += 2) t.add((powmod(2, m, st.q) + 65) % st.q); return [s, t]; };
    return make(host, { id: "sq", label: "平方数の余りと、2のm乗+65の余りを円の上に並べた図", h: 300, state: { q: 3, par: 1 },
      controls: [{ id: "q", label: "割る数", min: 3, max: 11, step: 1 }, { type: "choice", id: "par", label: "mの偶奇", options: [[1, "m が奇数"], [0, "m が偶数"]] }],
      draw(x, w, h, st, c) { const [s, t] = sets(st), R = 98, cx = w / 2, cy = h / 2 - 12;
        x.strokeStyle = c.line; x.lineWidth = 1; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.stroke();
        for (let i = 0; i < st.q; i++) { const a = TAU * i / st.q - Math.PI / 2, p = [cx + R * Math.cos(a), cy + R * Math.sin(a)];
          dot(x, p, 17, s.has(i) ? c.noki : c.paper, c.line); txt(x, String(i), p, s.has(i) ? c.paper : c.ink, { a: "center", s: 15, b: 1 });
          if (t.has(i)) { x.strokeStyle = c.red; x.lineWidth = 3; x.beginPath(); x.arc(p[0], p[1], 22, 0, TAU); x.stroke(); } }
        const y = h - 14, k = Math.min(120, w / 4 + 10); dot(x, [cx - k - 8, y], 7, c.noki); txt(x, "平方数の余り", [cx - k + 5, y], c.ink); x.strokeStyle = c.red; x.lineWidth = 2.5; x.beginPath(); x.arc(cx + 28, y, 7, 0, TAU); x.stroke(); txt(x, "2^m+65 の余り", [cx + 42, y], c.ink); },
      read(st) { const [s, t] = sets(st), m = [...t].filter(v => s.has(v)).sort((a, b) => a - b); return m.length ? `重なる余り：${m.join(", ")}。この法では矛盾が出ません。` : "重なりがありません。この場合の 2^m+65 は平方数になりません。"; } }); };

  /* 確率1: 正八面体 */
  F.octa = host => { const V = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]];
    const dist = n => { let p = [1, 0, 0, 0, 0, 0]; while (n--) p = p.map((_, v) => p.reduce((s, q, u) => s + (u !== v && u !== (v ^ 1) ? q / 4 : 0), 0)); return p; };
    return make(host, { id: "octa", label: "正八面体の各頂点にいる確率を円の大きさで表した図", h: 320, state: { n: 0, yaw: .5, pitch: .35 }, drag: orbit,
      controls: [{ id: "n", label: "時刻 n（秒後）", min: 0, max: 10, step: 1 }],
      draw(x, w, h, st, c) { const P = cam(st.yaw, st.pitch, w / 2, h / 2, 112), p = dist(st.n), q = V.map(P);
        const depth = v => v[0] * Math.sin(st.yaw) + v[1] * Math.cos(st.yaw);
        for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (j !== (i ^ 1)) seg(x, q[i], q[j], c.sub, 1.2);
        V.map((v, i) => i).sort((a, b) => depth(V[b]) - depth(V[a])).forEach(i => { const r = 5 + 44 * Math.sqrt(p[i]) * .8; x.globalAlpha = .88; dot(x, q[i], r, i === 0 ? c.red : c.noki, c.paper); x.globalAlpha = 1;
          const lab = i === 0 ? "A " : i === 1 ? "向かい " : ""; txt(x, lab + f(p[i], 3), [q[i][0] + r + 4, q[i][1]], c.ink, { halo: c.paper }); }); },
      read(st) { const p = dist(st.n); return `A：${f(p[0], 4)}　向かい：${f(p[1], 4)}　残り4つの合計：${f(p[2] * 4, 4)}`; } }); };

  /* 確率2: 表の連 */
  F.runs = host => { const cache = {}; const toss = st => { st.c = Array.from({ length: 30 }, () => Math.random()); };
    const count = (n, p) => { let r = 0, b = 0; for (let i = 0; i < n; i++) { const k = Math.random() < p; if (k && !b) r++; b = k; } return r; };
    const sim = n => cache[n] ||= Array.from({ length: 21 }, (_, i) => { let s = 0; for (let k = 0; k < 3000; k++) s += count(n, i / 20); return s / 3000; });
    const init = { n: 7, p: .5 }; toss(init); const now = st => { let r = 0, b = 0; for (let i = 0; i < st.n; i++) { const k = st.c[i] < st.p; if (k && !b) r++; b = k; } return r; };
    return make(host, { id: "runs", label: "コイン投げの結果と、表の連の平均個数のグラフ", h: 330, state: init,
      controls: [{ id: "n", label: "回数 n", min: 2, max: 20, step: 1 }, { id: "p", label: "表の確率 p", min: 0, max: 1, step: .05, fmt: v => v.toFixed(2) }, { type: "button", label: "もう一度投げる", act: toss }],
      draw(x, w, h, st, c) { const g = Math.min(40, (w - 16) / st.n), r = g * .4, x0 = (w - g * st.n) / 2 + g / 2, y = 34;
        for (let i = 0; i < st.n; i++) if (st.c[i] < st.p) { let j = i; while (j + 1 < st.n && st.c[j + 1] < st.p) j++; x.fillStyle = c.redfill; x.beginPath(); x.roundRect(x0 + i * g - g * .48, y - g * .52, (j - i) * g + g * .96, g * 1.04, g * .5); x.fill(); i = j; }
        for (let i = 0; i < st.n; i++) { const H = st.c[i] < st.p; dot(x, [x0 + i * g, y], r, H ? c.red : c.paper, H ? c.red : c.sub); if (g > 24) txt(x, H ? "表" : "裏", [x0 + i * g, y], H ? c.paper : c.sub, { a: "center", s: 12 }); }
        const d = sim(st.n), top = Math.ceil(Math.max(...d) * 1.1), B = [34, 92, w - 48, h - 128], P = plot(B, [0, 1], [0, top]);
        for (let k = 0; k <= top; k++) { seg(x, P(0, k), P(1, k), c.line, 1); txt(x, String(k), [B[0] - 8, P(0, k)[1]], c.sub, { a: "right", s: 12 }); }
        [0, .5, 1].forEach(v => txt(x, String(v), [P(v, 0)[0], P(0, 0)[1] + 14], c.sub, { a: "center", s: 12 })); txt(x, "p", [B[0] + B[2] * .75, P(0, 0)[1] + 14], c.sub, { a: "center" }); txt(x, "連の個数の平均", [B[0], B[1] - 16], c.sub, { s: 12 });
        path(x, d.map((v, i) => P(i / 20, v)), c.noki, 1.5); d.forEach((v, i) => dot(x, P(i / 20, v), 2.5, c.noki)); const i = Math.round(st.p * 20); dot(x, P(st.p, d[i]), 7, c.red, c.paper); },
      read(st) { return `今回の表の連：${now(st)} 個　／　3000 回投げた平均：${f(sim(st.n)[Math.round(st.p * 20)], 2)} 個`; } }); };

  /* 空間1: 正四面体の影 */
  const TET = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(c => c / (2 * Math.SQRT2)));
  const mul = (A, v) => A.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
  const mm = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
  const rx = a => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]], ry = a => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]], rz = a => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
  function hull(P) { const id = P.map((_, i) => i).sort((a, b) => P[a][0] - P[b][0] || P[a][1] - P[b][1]); const cr = (o, a, b) => (P[a][0] - P[o][0]) * (P[b][1] - P[o][1]) - (P[a][1] - P[o][1]) * (P[b][0] - P[o][0]);
    const half = L => { const r = []; for (const i of L) { while (r.length > 1 && cr(r[r.length - 2], r[r.length - 1], i) <= 1e-9) r.pop(); r.push(i); } r.pop(); return r; }; return [...half(id), ...half(id.slice().reverse())]; }
  const area = (P, H) => Math.abs(H.reduce((s, i, k) => { const j = H[(k + 1) % H.length]; return s + P[i][0] * P[j][1] - P[j][0] * P[i][1]; }, 0)) / 2;
  F.shadow = (host, opt = {}) => { const get = st => { const v = TET.map(p => mul(st.R, p)), H = hull(v), A = area(v, H); if (A > st.best) st.best = A; return { v, H, A }; };
    return make(host, { id: "shadow" + (opt.hero ? "h" : ""), label: "回転できる正四面体と、床に落ちるその影", h: w => Math.min(opt.hero ? 390 : 370, Math.max(310, w * .85)), state: { R: mm(rx(.55), mm(ry(.3), rz(.4))), best: 0 },
      drag(st, e) { st.R = mm(mm(rz(e.dx * .006), ry(e.dx * .006)), mm(rx(-e.dy * .01), st.R)); },
      controls: [{ type: "button", label: "記録を消す", act: st => { st.best = 0; } }],
      draw(x, w, h, st, c) { const { v, H } = get(st), s = Math.min(w * .5, h * .46), P = cam(.45, .5, w / 2, h * .73, s), up = 1.0;
        const G = .82; poly(x, [[-G, -G, 0], [G, -G, 0], [G, G, 0], [-G, G, 0]].map(P), c.wash, c.line, 1);
        for (let k = -.5; k <= .5; k += .5) { seg(x, P([k, -G, 0]), P([k, G, 0]), c.line, .7); seg(x, P([-G, k, 0]), P([G, k, 0]), c.line, .7); }
        const S = v.map(p => P([p[0], p[1], 0])), T = v.map(p => P([p[0], p[1], p[2] + up]));
        poly(x, H.map(i => S[i]), c.fill, c.noki, 1.5); if (H.length === 4) { seg(x, S[H[0]], S[H[2]], c.red, 1.5, [5, 4]); seg(x, S[H[1]], S[H[3]], c.red, 1.5, [5, 4]); }
        v.forEach((_, i) => seg(x, T[i], S[i], c.sub, .8, [2, 4]));
        const cen = [0, 1, 2].map(k => v.reduce((a, p) => a + p[k], 0) / 4), view = [Math.sin(.45) * Math.cos(.5) * -1, -Math.cos(.45) * Math.cos(.5), Math.sin(.5)];
        for (let o = 0; o < 4; o++) { const t = [0, 1, 2, 3].filter(i => i !== o); const [a, b, d] = t.map(i => v[i]), u = b.map((q, k) => q - a[k]), r = d.map((q, k) => q - a[k]); let n = [u[1] * r[2] - u[2] * r[1], u[2] * r[0] - u[0] * r[2], u[0] * r[1] - u[1] * r[0]]; if (n[0] * (a[0] - cen[0]) + n[1] * (a[1] - cen[1]) + n[2] * (a[2] - cen[2]) < 0) n = n.map(q => -q);
          if (n[0] * view[0] + n[1] * view[1] + n[2] * view[2] > 0) { x.globalAlpha = .55; poly(x, t.map(i => T[i]), c.wash); x.globalAlpha = 1; } }
        for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const k = H.length === 4 && ((H.indexOf(i) + 2) % 4 === H.indexOf(j)); seg(x, T[i], T[j], k ? c.red : c.ink, k ? 2.6 : 1.8); }
        T.forEach(p => dot(x, p, 3.5, c.ink)); },
      read(st) { const { H, A } = get(st); return `影は${H.length === 4 ? "四角形" : "三角形"}　面積 ${f(A, 4)}　これまでの最大 ${f(st.best, 4)}`; } }); };

  /* 空間2: 中点の軌跡 */
  F.locus = host => { const k = Math.sqrt(3); const g = t => { const X = 3 * Math.cos(t), Y = Math.sin(t), p = X / k + Y, q = X / k - Y; return { P: [k * p, p, 0], Q: [k * q, -q, 2], M: [X, Y, 1], p, q }; };
    return make(host, { id: "locus", label: "ねじれの位置にある2直線と、その上を動く長さ4の線分の中点", h: 330, state: { t: 40, seen: Array(73).fill(0), yaw: .12, pitch: .62 }, drag: orbit,
      controls: [{ id: "t", label: "動かす", min: 0, max: 360, step: 5, fmt: () => "", on: st => { const i = Math.round(st.t / 5); for (let j = Math.min(i, st.i ?? i); j <= Math.max(i, st.i ?? i); j++) st.seen[j] = 1; st.i = i; } }, { type: "button", label: "跡を消す", act: st => st.seen.fill(0) }],
      draw(x, w, h, st, c) { const P = cam(st.yaw, st.pitch, w / 2, h / 2 + 26, Math.min(w / 10, 46)), q = g(st.t * Math.PI / 180), L = 4.2;
        poly(x, [[-3.6, -1.7, 1], [3.6, -1.7, 1], [3.6, 1.7, 1], [-3.6, 1.7, 1]].map(P), c.wash, c.line, 1); txt(x, "z = 1", P([3.6, -1.7, 1]), c.sub, { s: 12 });
        const u = [k / 2, .5]; seg(x, P([-L * u[0], -L * u[1], 0]), P([L * u[0], L * u[1], 0]), c.noki, 2); txt(x, "ℓ", P([L * u[0] + .2, L * u[1] + .1, 0]), c.noki, { b: 1, s: 15 });
        seg(x, P([-L * u[0], L * u[1], 2]), P([L * u[0], -L * u[1], 2]), c.noki, 2); txt(x, "m", P([L * u[0] + .2, -L * u[1] - .1, 2]), c.noki, { b: 1, s: 15 });
        const tr = []; for (let i = 0; i <= 72; i++) tr.push(st.seen[i] ? P(g(i * 5 * Math.PI / 180).M) : null); path(x, tr, c.red, 2.5);
        seg(x, P(q.P), P(q.Q), c.ink, 2.5); dot(x, P(q.P), 5, c.noki, c.paper); dot(x, P(q.Q), 5, c.noki, c.paper); dot(x, P(q.M), 6, c.red, c.paper);
        txt(x, "P", [P(q.P)[0] + 9, P(q.P)[1] + 9], c.ink, { b: 1, halo: c.paper }); txt(x, "Q", [P(q.Q)[0] + 9, P(q.Q)[1] - 9], c.ink, { b: 1, halo: c.paper }); txt(x, "M", [P(q.M)[0] + 10, P(q.M)[1]], c.red, { b: 1, halo: c.paper }); },
      read(st) { const q = g(st.t * Math.PI / 180); return `M (${f(q.M[0], 2)}, ${f(q.M[1], 2)}, 1)　PQ = 4`; } }); };

  /* 微分1: a^x = x */
  F.axx = host => { const roots = a => { const L = Math.log(a), g = x => Math.log(x) / x - L, bis = (l, r) => { const s = g(l) < 0; for (let i = 0; i < 200; i++) { const m = (l + r) / 2; (g(m) < 0) === s ? l = m : r = m; } return (l + r) / 2; };
      if (Math.abs(L - 1 / Math.E) < 1e-9) return [Math.E]; if (L > 1 / Math.E) return []; const r = [bis(1e-9, Math.E)]; if (L > 1e-12) { let R = 4; while (g(R) > 0 && R < 1e12) R *= 2; r.push(bis(Math.E, R)); } return r; };
    return make(host, { id: "axx", label: "上はy=a^xとy=x、下はy=log x/xと水平線", h: w => w > 440 ? 270 : 440, state: { a: 1.3 },
      controls: [{ id: "a", label: "a", min: .3, max: 1.8, step: .01, fmt: v => v.toFixed(2) }, { type: "button", label: "接するところ（a = e^(1/e)）", act: st => { st.a = Math.exp(1 / Math.E); } }],
      draw(x, w, h, st, c) { const two = w > 440, bw = two ? w / 2 - 44 : w - 48, bh = two ? h - 56 : h / 2 - 52, B1 = [32, 30, bw, bh], B2 = two ? [w / 2 + 34, 30, bw, bh] : [32, h / 2 + 30, bw, bh], xr = [0, 9], rs = roots(st.a);
        const P = plot(B1, xr, [0, 9]), yr = [-1, .6], Q = plot(B2, xr, yr);
        for (const [B, T] of [[B1, "y = a^x と y = x"], [B2, "y = (log x)/x と y = log a"]]) { x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B); txt(x, T, [B[0], B[1] - 14], c.sub); }
        seg(x, Q(0, 0), Q(9, 0), c.line, 1); [2, 4, 6, 8].forEach(v => { txt(x, String(v), [P(v, 0)[0], B1[1] + bh + 12], c.sub, { a: "center", s: 12 }); txt(x, String(v), [Q(v, 0)[0], B2[1] + bh + 12], c.sub, { a: "center", s: 12 }); }); txt(x, "0", [B2[0] - 8, Q(0, 0)[1]], c.sub, { a: "right", s: 12 });
        clip(x, B1, () => { path(x, [P(0, 0), P(9, 9)], c.sub, 1.8); path(x, curve(P, X => st.a ** X, 0, 9, [-1, 40]), c.noki, 2.4); });
        clip(x, B2, () => { path(x, curve(Q, X => Math.log(X) / X, .01, 9, [-9, 9], 500), c.noki, 2.4); path(x, [Q(0, Math.log(st.a)), Q(9, Math.log(st.a))], c.red, 2); });
        rs.filter(r => r <= 9).forEach(r => { dot(x, P(r, r), 5.5, c.red, c.paper); dot(x, Q(r, Math.log(st.a)), 5.5, c.red, c.paper); }); },
      read(st) { const r = roots(st.a); return `解は ${r.length} 個` + (r.length ? `：x ≈ ${r.map(v => v > 9 ? f(v, 1) + "（図の外）" : f(v, 2)).join("、 ")}` : ""); } }); };

  /* 微分2: x^a と e^x */
  F.xae = host => make(host, { id: "xae", label: "y=e^xとy=x^aのグラフ。x^aが上回る部分を赤で示す", h: 330, state: { a: 2 },
    controls: [{ id: "a", label: "a", min: -2, max: 5, step: .1, fmt: v => v.toFixed(1).replace("-", "−") }],
    draw(x, w, h, st, c) { const zoom = st.a <= 0, xr = zoom ? [0, 2] : [0, 7], yr = zoom ? [0, 8] : [-4, 7], B = [36, 28, w - 52, h - 58], P = plot(B, xr, yr), E = zoom ? Math.exp : X => X, A = zoom ? X => X ** st.a : X => st.a * Math.log(X);
      x.strokeStyle = c.line; x.lineWidth = 1; x.strokeRect(...B); txt(x, zoom ? "y = e^x と y = x^a" : "対数で比べる： y = x と y = a log x", [B[0], 13], c.sub); if (!zoom) seg(x, P(0, 0), P(7, 0), c.line, 1);
      for (let v = 0; v <= xr[1]; v += zoom ? .5 : 1) txt(x, String(v), [P(v, 0)[0], B[1] + B[3] + 13], c.sub, { a: "center", s: 12 });
      clip(x, B, () => { x.fillStyle = c.redfill; const n = 400; for (let i = 0; i < n; i++) { const X = xr[0] + (xr[1] - xr[0]) * (i + .5) / n; if (A(X) > E(X)) { const a = P(X, Math.min(A(X), yr[1])), b = P(X, E(X)); x.fillRect(a[0] - B[2] / n / 2, a[1], B[2] / n + .6, b[1] - a[1]); } }
        path(x, curve(P, E, xr[0], xr[1], [-99, 999], 300), c.noki, 2.4); path(x, curve(P, A, .001, xr[1], [-99, 999], 900), c.red, 2.4);
        if (st.a > 0) { seg(x, P(st.a, -4), P(st.a, 7), c.sub, 1, [4, 4]); } });
      if (st.a > 0) txt(x, "x = a", [Math.min(P(st.a, 0)[0] + 6, w - 50), B[1] + B[3] - 12], c.sub, { s: 12, halo: c.paper }); },
    read(st) { if (st.a < 0) return "x を 0 に近づけると x^a はいくらでも大きくなり、e^x を上回ります。"; if (st.a === 0) return "x^a = 1 なので、つねに e^x より小さくなります。"; const m = st.a * Math.log(st.a) - st.a; return `a log x − x の最大値 ${f(m, 3)}（x = a のとき）→ ${m <= 0 ? "つねに成り立つ" : "赤い部分で成り立たない"}`; } });

  /* 積分1: 三角形の回転 */
  F.rot = host => make(host, { id: "rot", label: "三角形とz軸、高さtの切り口を回した円環", h: w => w > 440 ? 310 : 560, state: { t: .25, yaw: .7, pitch: .42 }, drag: orbit,
    controls: [{ id: "t", label: "切る高さ t", min: 0, max: 1, step: .01, fmt: v => v.toFixed(2) }],
    draw(x, w, h, st, c) { const two = w > 440, t = st.t, a = -t, b = 1 - 2 * t, far = Math.max(Math.abs(a), Math.abs(b)), near = a <= 0 && b >= 0 ? 0 : Math.min(Math.abs(a), Math.abs(b)), R1 = Math.hypot(1, far), R2 = Math.hypot(1, near);
      const P = two ? cam(st.yaw, st.pitch, w * .27, h * .62, w * .15) : cam(st.yaw, st.pitch, w / 2, 190, Math.min(w * .27, 92));
      const ring = (r, z) => Array.from({ length: 73 }, (_, i) => P([r * Math.cos(i * TAU / 72), r * Math.sin(i * TAU / 72), z]));
      for (let k = 0; k <= 10; k++) { const s = k / 10; path(x, ring(Math.hypot(1, Math.max(s, Math.abs(1 - 2 * s))), s), c.line, 1); }
      x.beginPath(); ring(R1, t).forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); ring(R2, t).reverse().forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.fillStyle = c.fill; x.fill();
      path(x, ring(R1, t), c.noki, 1.8); path(x, ring(R2, t), c.noki, 1.8); seg(x, P([0, 0, -.25]), P([0, 0, 1.6]), c.sub, 1.4); txt(x, "z", P([0, 0, 1.7]), c.sub, { a: "center" });
      const T = [[1, 0, 0], [1, 1, 0], [1, -1, 1]]; x.globalAlpha = .8; poly(x, T.map(P), c.redfill, c.red, 1.8); x.globalAlpha = 1; seg(x, P([1, a, t]), P([1, b, t]), c.red, 4);
      ["A", "B", "C"].forEach((s, i) => { const p = P(T[i]); txt(x, s, [p[0] + 8, p[1] + (i < 2 ? 10 : -10)], c.ink, { b: 1, halo: c.paper }); });
      const cx = two ? w * .77 : w / 2, cy = two ? h / 2 + 12 : 420, s = two ? Math.min(w * .15, 92) : Math.min(w * .27, 92), q = (X, Y) => [cx + s * X, cy - s * Y]; txt(x, "真上から見た切り口", [cx, cy - s * 1.45 - 14], c.sub, { a: "center" });
      x.beginPath(); x.arc(cx, cy, s * R1, 0, TAU); x.arc(cx, cy, s * R2, 0, TAU, true); x.fillStyle = c.fill; x.fill(); [R1, R2].forEach(r => { x.beginPath(); x.arc(cx, cy, s * r, 0, TAU); x.strokeStyle = c.noki; x.lineWidth = 1.5; x.stroke(); });
      seg(x, q(1, -1.45), q(1, 1.45), c.line, 1, [3, 4]); const fy = Math.abs(a) >= Math.abs(b) ? a : b, ny = near === 0 ? 0 : (Math.abs(a) < Math.abs(b) ? a : b); seg(x, q(0, 0), q(1, fy), c.sub, 1.3); seg(x, q(0, 0), q(1, ny), c.sub, 1.3, [4, 3]); seg(x, q(1, a), q(1, b), c.red, 4); dot(x, q(0, 0), 3.5, c.ink); txt(x, "O", [cx - 12, cy + 10], c.ink); dot(x, q(1, fy), 4.5, c.red, c.paper); dot(x, q(1, ny), 4.5, c.paper, c.red); },
    read(st) { const t = st.t, b = 1 - 2 * t, F2 = 1 + Math.max(t * t, b * b), N2 = b >= 0 ? 1 : 1 + Math.min(t * t, b * b); return `最も遠い点まで² = ${f(F2, 3)}　最も近い点まで² = ${f(N2, 3)}　切り口の面積 = ${f(F2 - N2, 3)}π`; } });

  /* 積分2: 端に集まる面積 */
  F.conc = host => { const y = (n, x) => n * x ** n / (1 + x * x), I = (n, a, b) => { const N = 4000, h = (b - a) / N; let s = y(n, a) + y(n, b); for (let i = 1; i < N; i++) s += y(n, a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
    return make(host, { id: "conc", label: "y = n x^n/(1+x^2) のグラフと面積", h: 310, state: { n: 3 }, controls: [{ id: "n", label: "n", min: 1, max: 80, step: 1 }],
      draw(x, w, h, st, c) { const n = st.n, top = Math.max(1, n / 2 * 1.08), B = [40, 30, w - 58, h - 62], P = plot(B, [0, 1], [0, top]); x.strokeStyle = c.line; x.strokeRect(...B); const p = []; for (let i = 0; i <= 600; i++) p.push(P(i / 600, y(n, i / 600)));
        poly(x, [...p, P(1, 0), P(0, 0)], c.fill); path(x, p, c.noki, 2.4); seg(x, P(.9, 0), P(.9, top), c.red, 1.2, [4, 4]); txt(x, "0.9", [P(.9, 0)[0], B[1] + B[3] + 13], c.red, { a: "center", s: 12 }); txt(x, "0", [P(0, 0)[0], B[1] + B[3] + 13], c.sub, { a: "center", s: 12 }); txt(x, "1", [P(1, 0)[0], B[1] + B[3] + 13], c.sub, { a: "center", s: 12 });
        txt(x, f(n / 2, 1), [B[0] - 6, P(0, n / 2)[1]], c.sub, { a: "right", s: 12 }); txt(x, "y = n x^n / (1+x²)　縦の目盛りは n に合わせて縮みます", [B[0], 14], c.sub, { s: 12 }); },
      read(st) { return `面積 ${f(I(st.n, 0, 1), 4)}　そのうち 0.9 より左の分 ${f(I(st.n, 0, .9), 4)}`; } }); };

  /* 平面1: 円周上の3点 */
  F.dot = host => { const val = st => { const [a, b, c] = st.p.map(t => [Math.cos(t), Math.sin(t)]); return (b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1]); }; const upd = st => { const v = val(st); st.mn = Math.min(st.mn, v); st.mx = Math.max(st.mx, v); };
    const init = { p: [1.9, 4.0, 5.7], k: 0, mn: 9, mx: -9 }; upd(init);
    return make(host, { id: "dot", label: "単位円の上の3点A,B,C。点をつまんで動かせる", h: 330, state: init,
      drag(st, e) { const R = 118, cx = e.w / 2, cy = e.h / 2; if (e.start) { let m = 1e9; st.p.forEach((t, i) => { const d = Math.hypot(e.x - cx - R * Math.cos(t), e.y - cy + R * Math.sin(t)); if (d < m) { m = d; st.k = i; } }); if (m > 60) st.k = -1; } if (st.k >= 0) { st.p[st.k] = Math.atan2(cy - e.y, e.x - cx); upd(st); } },
      controls: [{ type: "button", label: "記録を消す", act: st => { st.mn = 9; st.mx = -9; upd(st); } }],
      draw(x, w, h, st, c) { const R = 118, O = [w / 2, h / 2], q = st.p.map(t => [O[0] + R * Math.cos(t), O[1] - R * Math.sin(t)]); x.strokeStyle = c.sub; x.lineWidth = 1.5; x.beginPath(); x.arc(...O, R, 0, TAU); x.stroke();
        q.forEach(p => seg(x, O, p, c.line, 1.2)); dot(x, O, 3, c.sub); txt(x, "O", [O[0] + 8, O[1] + 11], c.sub); const arrow = (a, b, col) => { const t = Math.atan2(b[1] - a[1], b[0] - a[0]); if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 14) return; const e = [b[0] - 9 * Math.cos(t), b[1] - 9 * Math.sin(t)]; seg(x, a, e, col, 2.6); poly(x, [e, [e[0] - 11 * Math.cos(t - .4), e[1] - 11 * Math.sin(t - .4)], [e[0] - 11 * Math.cos(t + .4), e[1] - 11 * Math.sin(t + .4)]], col); }; arrow(q[0], q[1], c.noki); arrow(q[0], q[2], c.noki);
        ["A", "B", "C"].forEach((s, i) => { dot(x, q[i], 9, i ? c.noki : c.red, c.paper); txt(x, s, [O[0] + (R + 24) * Math.cos(st.p[i]), O[1] - (R + 24) * Math.sin(st.p[i])], c.ink, { a: "center", b: 1, s: 16 }); }); },
      read(st) { return `内積 ${f(val(st), 3)}　これまでの最小 ${f(st.mn, 3)}　最大 ${f(st.mx, 3)}`; } }); };

  /* 平面2: 正接 */
  F.tan = host => { const ang = v => v.map((p, i) => { const a = v[(i + 1) % 3], b = v[(i + 2) % 3]; return Math.acos(Math.max(-1, Math.min(1, ((a[0] - p[0]) * (b[0] - p[0]) + (a[1] - p[1]) * (b[1] - p[1])) / (Math.hypot(a[0] - p[0], a[1] - p[1]) * Math.hypot(b[0] - p[0], b[1] - p[1]) || 1)))); });
    return make(host, { id: "tan", label: "頂点を動かせる三角形と、3つの角の正接", h: 330, state: { v: [[.2, .8], [.82, .8], [.52, .22]], k: 0 },
      drag(st, e) { if (e.start) { let m = 1e9; st.v.forEach((p, i) => { const d = Math.hypot(e.x - p[0] * e.w, e.y - p[1] * e.h); if (d < m) { m = d; st.k = i; } }); if (m > 60) st.k = -1; } if (st.k >= 0) { st.v[st.k] = [Math.max(.06, Math.min(.94, e.x / e.w)), Math.max(.08, Math.min(.92, e.y / e.h))]; } st.w = e.w; st.h = e.h; },
      draw(x, w, h, st, c) { st.w = w; st.h = h; const v = st.v.map(p => [p[0] * w, p[1] * h]), a = ang(v), g = [0, 1].map(k => (v[0][k] + v[1][k] + v[2][k]) / 3); poly(x, v, c.wash, c.noki, 2.2);
        v.forEach((p, i) => { const t = Math.tan(a[i]), n = Math.abs(t - Math.round(t)) < .06 && Math.round(t) !== 0 && Math.abs(t) < 40; dot(x, p, 9, n ? c.red : c.noki, c.paper); const d = [g[0] - p[0], g[1] - p[1]], L = Math.hypot(...d) || 1, r = Math.min(46, L * .55), q = [p[0] + d[0] / L * r, p[1] + d[1] / L * r]; txt(x, "ABC"[i], [Math.max(10, Math.min(w - 10, p[0] - d[0] / L * 20)), Math.max(10, Math.min(h - 10, p[1] - d[1] / L * 20))], c.ink, { a: "center", b: 1, s: 16 }); txt(x, Math.abs(t) > 40 ? "—" : f(t, 2), q, n ? c.red : c.ink, { a: "center", b: n, s: 15, halo: c.wash }); }); },
      read(st) { if (!st.w) return " "; const a = ang(st.v.map(p => [p[0] * st.w, p[1] * st.h])); return `角 A ${f(a[0] * 180 / Math.PI, 1)}°　B ${f(a[1] * 180 / Math.PI, 1)}°　C ${f(a[2] * 180 / Math.PI, 1)}°　数字は正接。整数に近いと赤くなります。`; } }); };
  /* 追加の問題ファイル(more/*.js)から使う部品 */
  F.kit = { make, seg, poly, path, dot, txt, f, cam, orbit, plot, curve, clip, hull, TAU };
  return F;
})();

/* 図ごとの「試してみること」。答えは書かない */
const FIG_TASKS = {
  mod: ["割る数を 2 から順に動かし、0 が規則正しく並ぶ数を探す", "その数で、0 にならずに残る n はどれか"],
  sq: ["m が奇数のとき、赤い輪と青い丸が重ならない数を探す", "m が偶数だと、どの数でも重なるのはなぜか"],
  octa: ["n を 1 つずつ進め、A の確率がどう揺れるか見る", "「残り 4 つ」がいつも同じ大きさなのはなぜか"],
  runs: ["p = 0.5 で本当に最大か、n = 3 や 4 で確かめる", "p を 1 にすると連が 1 個になる理由を説明する"],
  shadow: ["回して、影の面積の最大記録を伸ばす", "記録が最大のとき、赤い 2 辺は床とどんな関係か"],
  locus: ["端から端まで動かして、M の跡を一周させる", "真上から見る向きに回して、曲線の形を確かめる"],
  axx: ["a を 1 のすぐ右にして、2 つ目の解がどこにあるか見る", "a を 1 より小さくすると、下の図で何が変わるか"],
  xae: ["赤い部分が消えるぎりぎりの a を探す", "a を負にすると、どこで成り立たなくなるか"],
  rot: ["t を動かし、最も近い点（白丸）が端に移る瞬間を探す", "最も遠い点が入れかわる瞬間とは、同じ高さか"],
  conc: ["n を増やして、0.9 より左の面積がどうなるか見る", "それでも全体の面積が 0 にならないのはなぜか"],
  dot: ["A, B, C を動かして、内積の最小の記録を作る", "最小のとき、O, B, A, C はどんな図形になるか"],
  tan: ["3 つの角を、全部同時に赤くする", "いちばん小さい角の正接はどこまで大きくできるか"]
};
