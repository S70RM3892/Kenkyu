/* 表紙の大きな図と、教科の棚の線画。図の形は s21（立方体の 2 つの影）と同じで、画面いっぱいに描く */
const heroFig = (host, out) => {
  const { seg, poly, cam, hull } = FIGS.kit, mul3 = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
  const turnX = a => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]], turnZ = a => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
  const CUBE = []; for (const a of [-.5, .5]) for (const b of [-.5, .5]) for (const d of [-.5, .5]) CUBE.push([a, b, d]);
  const FACES = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]], NORMAL = [[0, -1], [0, 1], [1, -1], [1, 1], [2, -1], [2, 1]];
  const YAW = -.52, PITCH = .36, WALL = 1.55, UP = 1.08, cv = document.createElement("canvas"), x = cv.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let R = mul3(turnX(.5), turnZ(.35)), best = 0, W = 0, H = 0, raf = 0, last = null, t0 = 0, held = false, seen = true;
  cv.className = "hero-canvas"; cv.tabIndex = 0; cv.setAttribute("role", "application"); cv.setAttribute("aria-label", "つまんで回せる立方体と、床と壁に落ちる 2 つの影。矢印キーで回せます。"); host.prepend(cv);
  const spin = (dx, dy) => { R = mul3(mul3(turnZ(-YAW), mul3(turnX(dy * .01), turnZ(YAW))), mul3(turnZ(dx * .01), R)); };
  const mix = (a, b, t) => "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",") + ")";
  const LIGHT = (v => v.map(k => k / Math.hypot(...v)))([-.55, -.5, .9]);
  function draw() {
    const w = cv.clientWidth, hh = cv.clientHeight; if (!w || !hh) return; const d = Math.min(2, devicePixelRatio || 1);
    if (W !== w || H !== hh) { W = w; H = hh; cv.width = Math.round(w * d); cv.height = Math.round(hh * d); }
    x.setTransform(d, 0, 0, d, 0, 0); x.lineJoin = x.lineCap = "round"; x.textBaseline = "middle";
    const wide = w >= 860, s = wide ? Math.min(w * .163, hh * .335) : Math.min(w * .335, 190), P = cam(YAW, PITCH, wide ? w * .705 : w * (w < 520 ? .43 : .5), wide ? hh * .80 : hh - s * .9, s);
    const css = getComputedStyle(cv), C = n => css.getPropertyValue(n).trim(), big = 40;
    x.fillStyle = C("--wall"); x.fillRect(0, 0, w, hh);
    poly(x, [[-big, WALL, 0], [big, WALL, 0], [big, -big, 0], [-big, -big, 0]].map(P), C("--floor"));
    const g = C("--grid"); for (let k = -14; k <= 14; k++) { seg(x, P([k, WALL, 0]), P([k, -8, 0]), g, 1); seg(x, P([k, WALL, 0]), P([k, WALL, 9]), g, 1); if (k > 0 && k < 9) seg(x, P([-14, WALL, k]), P([14, WALL, k]), g, 1); if (k > 0 && k < 9) seg(x, P([-14, WALL - k, 0]), P([14, WALL - k, 0]), g, 1); }
    seg(x, P([-14, WALL, 0]), P([14, WALL, 0]), C("--edge"), 1.5);
    const V = CUBE.map(v => R.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2])), A = R[2].reduce((a, v) => a + Math.abs(v), 0), B = R[1].reduce((a, v) => a + Math.abs(v), 0);
    const cast = (put, flat, up, fill) => { const q = V.map(v => P(put(v))), hl = hull(V.map(flat)); poly(x, hl.map(i => q[i]), fill); let k = 0; V.forEach((v, i) => { if (up(v) > up(V[k])) k = i; }); for (const b of [1, 2, 4]) seg(x, q[k], q[k ^ b], "rgba(255,255,255,.34)", 1.2); return hl.map(i => [P([V[i][0], V[i][1], V[i][2] + UP]), q[i]]); };
    const rays = [...cast(v => [v[0], v[1], 0], v => [v[0], v[1]], v => v[2], C("--shade")), ...cast(v => [v[0], WALL, v[2] + UP], v => [v[0], v[2]], v => -v[1], C("--mark"))];
    rays.forEach(([a, b]) => seg(x, a, b, "rgba(255,255,255,.30)", 1, [2, 6]));
    const q = V.map(v => P([v[0], v[1], v[2] + UP])), eye = [-Math.sin(YAW) * Math.cos(PITCH), -Math.cos(YAW) * Math.cos(PITCH), Math.sin(PITCH)];
    FACES.forEach((F, i) => { const [k, sg] = NORMAL[i], n = [R[0][k] * sg, R[1][k] * sg, R[2][k] * sg]; if (n[0] * eye[0] + n[1] * eye[1] + n[2] * eye[2] <= 0) return;
      const l = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]), c = mix([134, 163, 226], [255, 255, 255], Math.min(1, .12 + l * 1.02)); poly(x, F.map(j => q[j]), c, c, 1); });
    /* 値は影のそばに置く */
    const fs = wide ? 17 : 14, tag = (name, v, p, al) => { x.textAlign = al; x.fillStyle = "#fff"; x.font = `700 ${fs}px "Zen Kaku Gothic New", "Hiragino Sans", sans-serif`; x.fillText(name, p[0], p[1]); x.font = `900 ${Math.round(fs * 1.75)}px "Zen Kaku Gothic New", "Hiragino Sans", sans-serif`; x.fillText(v.toFixed(2), p[0], p[1] + fs * 1.65); };
    tag("壁の影", B, P([.87, WALL, UP + .87 + fs * 2.9 / s]), "right"); tag("床の影", A, wide ? P([-1.1, -.25, 0]) : [w - 20, hh - fs * 3.1], "right"); x.textAlign = "left";
    if (A + B > best) best = A + B; out(A + B, best);
  }
  const paint = () => { if (!raf) raf = requestAnimationFrame(now => { raf = 0; if (!held && !calm && seen) { t0 ||= now; const t = (now - t0) / 1000; if (t < 5) { const v = Math.min(1, (5 - t) / 1.6); spin(.9 * v, .34 * v); paint(); } } draw(); }); };
  const pos = e => [e.clientX, e.clientY];
  cv.onpointerdown = e => { held = true; last = pos(e); cv.setPointerCapture(e.pointerId); cv.classList.add("on"); };
  cv.onpointermove = e => { if (!last) return; const p = pos(e); spin(p[0] - last[0], p[1] - last[1]); last = p; paint(); };
  cv.onpointerup = cv.onpointercancel = () => { last = null; cv.classList.remove("on"); };
  cv.onkeydown = e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!m || e.ctrlKey || e.altKey || e.metaKey) return; e.preventDefault(); held = true; const n = e.shiftKey ? 2 : 9; spin(m[0] * n, m[1] * n); paint(); };
  const ro = new ResizeObserver(paint), io = new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; if (seen) paint(); }), mo = new MutationObserver(paint), mq = matchMedia("(prefers-color-scheme: dark)");
  ro.observe(cv); io.observe(cv); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }); mq.addEventListener("change", paint); document.fonts?.ready.then(paint); paint();
  return () => { ro.disconnect(); io.disconnect(); mo.disconnect(); mq.removeEventListener("change", paint); cancelAnimationFrame(raf); raf = 1; };
};

/* 棚の線画。どれも 300×300 で、文字は飾りなので読み上げない */
const ART = (() => {
  const wrap = s => `<svg viewBox="0 0 300 300" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`, r1 = v => Math.round(v * 10) / 10;
  /* 数学：y = √x 型の曲線を回した立体 */
  const horn = (() => { const X = i => 34 + i * 27, Rr = i => 118 * Math.sqrt((i + .25) / 9), cy = 172, up = [], dn = []; for (let i = 0; i <= 9; i += .25) { up.push(`${r1(X(i))} ${r1(cy - Rr(i))}`); dn.push(`${r1(X(i))} ${r1(cy + Rr(i))}`); }
    return `<path d="M${up.join("L")}"/><path d="M${dn.join("L")}"/>` + [...Array(10).keys()].map(i => `<ellipse cx="${r1(X(i))}" cy="${cy}" rx="${r1(Rr(i) * .26)}" ry="${r1(Rr(i))}" ${i === 9 ? 'fill="currentColor" fill-opacity=".2"' : `stroke-opacity="${r1(.35 + i * .05)}"`}/>`).join("") + `<path d="M0 ${cy}H300" stroke-dasharray="3 9" stroke-opacity=".7"/>`; })();
  /* 英語：下線を引いた文と、訳すための区切り */
  const line = (y, t, o = 1) => `<text x="18" y="${y}" font-family="Georgia, 'Times New Roman', serif" font-size="43" fill="currentColor" fill-opacity="${o}" stroke="none">${t}</text>`;
  const eng = line(92, "What we call", .5) + line(148, "a mistake is", 1) + line(204, "often only", 1) + line(260, "a first draft.", .5) + '<path d="M18 161H246M18 217H206" stroke-width="4"/>';
  /* 物理：振り子の多重写真 */
  const swing = (() => { let s = '<path d="M60 26H240" stroke-width="5"/>'; for (let i = 0; i <= 8; i++) { const a = -.72 + i * .18, px = 150 + 206 * Math.sin(a), py = 28 + 206 * Math.cos(a), o = r1(.2 + i * .1); s += `<path d="M150 28L${r1(px)} ${r1(py)}" stroke-opacity="${o}"/><circle cx="${r1(px)}" cy="${r1(py)}" r="17" fill="currentColor" fill-opacity="${i === 8 ? 1 : r1(o * .45)}" stroke-opacity="${o}"/>`; } return s; })();
  /* 化学：三角フラスコと、ビュレットの先の 1 滴 */
  const flask = '<path d="M139 0V48L146 66H154L161 48V0"/><path d="M150 78c7 11 10 15 10 20a10 10 0 0 1-20 0c0-5 3-9 10-20z" fill="currentColor"/><path d="M120 122H180M127 122V172L62 278Q55 292 72 292H228Q245 292 238 278L173 172V122"/><path d="M98 219Q124 209 150 219T202 219L236 276Q243 290 226 290H74Q57 290 64 276Z" fill="currentColor" fill-opacity=".34" stroke="none"/><path d="M98 219Q124 209 150 219T202 219"/><circle cx="128" cy="252" r="7"/><circle cx="168" cy="243" r="5"/><circle cx="152" cy="270" r="9"/>';
  /* 国語：縦書きの本文と傍線 */
  const col = (cx, t, o) => [...t].map((c, i) => `<text x="${cx + (c === "。" || c === "、" ? 23 : 0)}" y="${46 + i * 45 - (c === "。" || c === "、" ? 23 : 0)}" text-anchor="middle" font-family="'Zen Old Mincho', 'Hiragino Mincho ProN', 'Yu Mincho', serif" font-size="39" fill="currentColor" fill-opacity="${o}" stroke="none">${c}</text>`).join("");
  const tate = col(246, "春はあけぼの。", 1) + col(178, "やうやう白く", 1) + col(110, "なりゆく山ぎ", .55) + col(42, "は、すこしあ", .55) + '<path d="M204 12V282" stroke-width="4"/>';
  return Object.fromEntries(Object.entries({ sugaku: horn, eigo: eng, butsuri: swing, kagaku: flask, kokugo: tate }).map(([k, s]) => [k, wrap(s)]));
})();
