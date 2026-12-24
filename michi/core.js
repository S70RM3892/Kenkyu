/* 単元の道（初学 → 基礎 → 共テ → 二次）の入れ物。各単元のファイルが MICHI.add({...}) を 1 回呼ぶ。形は tools/BRIEF-michi.md */
const MICHI = { list: [], add(u) { this.list.push(u); } };
/* 共通テスト形式の通しの入れ物。moshi/ の各ファイルが MOSHI.add({...}) を 1 回呼ぶ。形は tools/BRIEF-moshi.md。
   問の unit（戻る単元）は、数を入れる問の unit（答えの単位）と名前が重なる。通しのファイルでは単位を tani と書き、ここで modoru（戻る単元）と unit（単位）に分ける */
const MOSHI = { list: [], add(m) { for (const p of m.parts || []) for (const g of p.qs || []) { g.modoru = g.unit; delete g.unit; if (g.tani !== undefined) g.unit = g.tani; } this.list.push(m); } };

/* 動かない図。{ draw: z => z.svg(…) か z.graph(…), t: 図の説明 } の draw が SVG の文字列を返す。z が下の道具。
   MICHI.zu(draw) はその文字列を読んで { tag, a, k } の木にする。決めた部品と属性のほかは受けつけない（画面にも検査にも同じ物を使う）。
   色は書かず、線と面の種類を言葉で選ぶ（画面の明るさと教科の色に合わせて michi.css が塗る） */
MICHI.zu = (() => {
  const LOOK = "main bold thin dash grid area solid none it sub".split(" "), ATTR = "class viewBox x y x1 y1 x2 y2 cx cy r rx ry width height d points transform text-anchor font-size dy".split(" "), TAGS = "svg g path line polyline polygon circle ellipse rect text tspan".split(" ");
  const n = v => { if (typeof v !== "number" || !Number.isFinite(v)) throw Error("図の座標が数でない：" + v); return String(+v.toFixed(2)); }, esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const tag = (name, a, c, kids) => `<${name}${Object.entries(a).map(([k, v]) => ` ${k}="${typeof v === "number" ? n(v) : esc(v)}"`).join("")}${c ? ` class="${esc(c)}"` : ""}${kids === undefined ? "/>" : `>${kids}</${name}>`}`;
  const bare = t => String(t).replace(/[_^]\{([^{}]*)\}/g, "$1").replace(/\*/g, ""), wide = (t, size = 14) => [...bare(t)].reduce((a, c) => a + (/[\u0000-\u024f]/.test(c) ? .56 : 1), 0) * size;
  const line = (x1, y1, x2, y2, c) => tag("line", { x1, y1, x2, y2 }, c), path = (d, c) => tag("path", { d }, c), join = P => P.map(p => p.map(n).join(",")).join(" "), chain = (P, c) => tag("polyline", { points: join(P) }, c), poly = (P, c) => tag("polygon", { points: join(P) }, c);
  const circle = (cx, cy, r, c) => tag("circle", { cx, cy, r }, c), rect = (x, y, width, height, c) => tag("rect", { x, y, width, height }, c), dot = (x, y, open) => circle(x, y, 3.4, open ? "hole" : "solid"), group = (transform, ...kids) => tag("g", { transform }, "", kids.flat(9).join(""));
  /* 文字。*x* は斜体の変数、_{0} は下つき、^{2} は上つき。at は start・middle・end */
  function text(x, y, t, at = "middle", size = 14) {
    let shift = 0; const kids = String(t).split(/(\*[^*]+\*|[_^]\{[^{}]*\})/).filter(Boolean).map(s => { const m = s.match(/^([_^])\{(.*)\}$/), to = m ? (m[1] === "_" ? 4 : -6) : 0, dy = to - shift, a = dy ? { dy } : {}; shift = to; return m ? tag("tspan", { ...a, "font-size": size * .78 }, "sub", esc(m[2])) : s.length > 2 && s[0] === "*" ? tag("tspan", a, "it", esc(s.slice(1, -1))) : dy ? tag("tspan", a, "", esc(s)) : esc(s); });
    return tag("text", { x, y, "text-anchor": at, ...(size === 14 ? {} : { "font-size": size }) }, "", kids.join(""));
  }
  const head = (x1, y1, x2, y2, c, s = 8) => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => [x2 - s * Math.cos(a + d), y2 - s * Math.sin(a + d)]; return poly([[x2, y2], p(.38), p(-.38)], "solid" + (/main/.test(c) ? " main" : "")); };
  const back = (x1, y1, x2, y2, s) => { const l = Math.hypot(x2 - x1, y2 - y1) || 1, k = Math.min(s, l) / l; return [x2 - (x2 - x1) * k, y2 - (y2 - y1) * k]; };
  const arrow = (x1, y1, x2, y2, c = "") => line(x1, y1, ...back(x1, y1, x2, y2, 6), c) + head(x1, y1, x2, y2, c);
  /* 寸法。両はしに矢じりのある線と、まん中の文字 */
  const span = (x1, y1, x2, y2, t, dx = 0, dy = -6) => { const a = back(x2, y2, x1, y1, 6), b = back(x1, y1, x2, y2, 6); return line(...a, ...b, "thin") + head(x2, y2, x1, y1, "", 7) + head(x1, y1, x2, y2, "", 7) + (t ? text((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, t) : ""); };
  /* 床や壁。線の左手側（進む向きに対して右下）に短い斜線を付ける */
  const wall = (x1, y1, x2, y2) => { const l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, N = Math.floor(l / 8); return line(x1, y1, x2, y2) + path(Array.from({ length: N }, (_, i) => { const x = x1 + ux * (8 * i + 7), y = y1 + uy * (8 * i + 7); return `M${n(x)} ${n(y)}L${n(x - ux * 5 - uy * 6)} ${n(y - uy * 5 + ux * 6)}`; }).join(""), "thin"); };
  const spring = (x1, y1, x2, y2, turns = 6, r = 6) => { const l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, e = Math.min(8, l * .12), at = (d, s) => [x1 + ux * d - uy * s, y1 + uy * d + ux * s], k = (l - 2 * e) / (turns * 2); return chain([[x1, y1], at(e, 0), ...Array.from({ length: turns * 2 }, (_, i) => at(e + k * (i + .5), i % 2 ? -r : r)), at(l - e, 0), [x2, y2]]); };
  const svg = (w, h, ...kids) => `<svg viewBox="0 0 ${n(w)} ${n(h)}">${kids.flat(9).filter(x => typeof x === "string").join("")}</svg>`;
  /* グラフ。o = { x: [左, 右], y: [下, 上], name: [横軸の名前, 縦軸の名前], xt: [[値, 文字, 破線を引く高さ]], yt: [[値, 文字, 破線を引く位置]], grid: [横の間, 縦の間], o: false なら原点の O を書かない }。
     f(G) が部品を返す。G の道具は、グラフの座標で書ける */
  function graph(w, h, o, f) {
    const [xa, xb] = o.x, [ya, yb] = o.y, [nx, ny] = o.name || ["*x*", "*y*"], xt = o.xt || [], yt = o.yt || [], x0 = Math.min(xb, Math.max(xa, 0)), y0 = Math.min(yb, Math.max(ya, 0)), short = wide(nx) <= 30;
    const L = x0 === xa ? 8 + Math.max(o.o === false ? 0 : 12, ...yt.map(t => wide(t[1]) + 4)) : 6, R = short ? 14 + wide(nx) : Math.max(12, ...xt.map(t => wide(t[1]) / 2 + 3)), T = 26, B = (y0 === ya ? (xt.length || o.o !== false ? 20 : 6) : 6) + (short ? 0 : 18), X = v => L + (v - xa) / (xb - xa) * (w - L - R), Y = v => h - B - (v - ya) / (yb - ya) * (h - T - B), P = a => a.map(([x, y]) => [X(x), Y(y)]);
    /* 式のグラフ。枠の外へ出る所は、枠のふちで切る */
    const plot = (g, c = "main", [a, b] = [xa, xb]) => { const N = 240, out = []; let run = [], p = null; const cut = (p, q) => { const e = q[1] > yb || p[1] > yb ? yb : ya, k = (e - p[1]) / (q[1] - p[1]); return [p[0] + (q[0] - p[0]) * k, e]; }, inn = p => p && p[1] >= ya - 1e-9 && p[1] <= yb + 1e-9;
      for (let i = 0; i <= N; i++) { const x = a + (b - a) * i / N, y = g(x), q = Number.isFinite(y) ? [x, y] : null; if (inn(q)) { if (p && !inn(p) && !run.length) run.push(cut(p, q)); run.push(q); } else if (run.length) { if (q) run.push(cut(p, q)); out.push(run); run = []; } p = q; } if (run.length) out.push(run); if (!out.some(r => r.length > 1)) throw Error("グラフが枠の中に入っていない"); return out.filter(r => r.length > 1).map(r => chain(P(r), c)).join(""); };
    const G = { X, Y, f: plot, seg: (x1, y1, x2, y2, c) => line(X(x1), Y(y1), X(x2), Y(y2), c), arrow: (x1, y1, x2, y2, c) => arrow(X(x1), Y(y1), X(x2), Y(y2), c), chain: (p, c = "main") => chain(P(p), c), poly: (p, c = "area") => poly(P(p), c), dot: (x, y, open) => dot(X(x), Y(y), open), circle: (x, y, r, c) => tag("ellipse", { cx: X(x), cy: Y(y), rx: X(r) - X(0), ry: Y(0) - Y(r) }, c), text: (x, y, t, dx = 0, dy = 0, at) => text(X(x) + dx, Y(y) + dy, t, at) };
    const lines = (d, a, b) => { const out = []; for (let i = Math.ceil(a / d - 1e-9); i * d <= b + 1e-9; i++) out.push(i * d); return out; }, grid = o.grid ? [...lines(o.grid[0], xa, xb).map(v => line(X(v), Y(ya), X(v), Y(yb), "grid")), ...lines(o.grid[1], ya, yb).map(v => line(X(xa), Y(v), X(xb), Y(v), "grid"))] : [];
    const body = [f(G)].flat(9), areas = body.filter(s => typeof s === "string" && / class="[^"]*\barea\b/.test(s)), rest = body.filter(s => !areas.includes(s)), yw = wide(ny);
    return svg(w, h, grid, areas, xt.filter(t => t[2] !== undefined).map(t => line(X(t[0]), Y(y0), X(t[0]), Y(t[2]), "thin dash")), yt.filter(t => t[2] !== undefined).map(t => line(X(x0), Y(t[0]), X(t[2]), Y(t[0]), "thin dash")), arrow(X(xa), Y(y0), X(xb) + 8, Y(y0)), arrow(X(x0), Y(ya), X(x0), Y(yb) - 8),
      short ? text(X(xb) + 11, Y(y0) + 5, nx, "start") : text(w - 2, h - 4, nx, "end"), text(Math.min(w - yw - 2, Math.max(2, X(x0) - yw / 2)), /\^\{/.test(ny) ? 15 : 12, ny, "start"), o.o === false ? "" : text(X(x0) - 4, Y(y0) + 14, "O", "end"),
      xt.map(t => (t[0] === x0 ? "" : line(X(t[0]), Y(y0) - 3, X(t[0]), Y(y0) + 3)) + text(X(t[0]), Y(y0) + 16, t[1])), yt.map(t => (t[0] === y0 ? "" : line(X(x0) - 3, Y(t[0]), X(x0) + 3, Y(t[0]))) + text(X(x0) - 6, Y(t[0]) + 5, t[1], "end")), rest);
  }
  /* 構造式。書き方は kyoka/kouzou.js。(x, y) は、いちばん長い鎖の線の高さ。at は start・middle・end */
  const kouzou = (x, y, src, at = "middle", k = .9) => {
    const p = KOUZOU.picture(src); if (!p) throw Error("構造式が読めない：" + src); const l = x - { start: 0, middle: p.w / 2, end: p.w }[at] * k, t = y - p.mid * k;
    return rect(l, t, p.w * k, p.h * k, "none") + tag("g", { transform: `translate(${n(l)} ${n(t)}) scale(${k})` }, "", p.kids.map(([name, a, s]) => name === "path" ? tag("path", { d: a.d }, a.stroke ? "" : "solid") : tag("text", { x: a.x, y: a.y, "font-size": a["font-size"], "text-anchor": "middle" }, a["font-size"] < 12 ? "sub" : "", esc(s))).join(""));
  };
  const z = { svg, graph, line, path, chain, poly, circle, dot, rect, text, arrow, span, wall, spring, group, kouzou };

  function read(draw) {
    const s = draw(z); if (typeof s !== "string") throw Error("draw が SVG の文字列を返していない"); if (/NaN(?!O)|undefined|Infinity|url\(|null/.test(s)) throw Error("図の中に壊れた値がある");
    const root = { tag: "", a: {}, k: [] }, st = [root], RE = /<(\/?)([a-z]+)((?:\s+[a-zA-Z0-9-]+="[^"<>]*")*)\s*(\/?)>|([^<>]+)/gy, un = t => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&"); let m, end = 0;
    while ((m = RE.exec(s))) {
      end = RE.lastIndex; const top = st.at(-1);
      if (m[5] !== undefined) { if (/^(?:text|tspan)$/.test(top.tag)) top.k.push(un(m[5])); else if (m[5].trim()) throw Error("文字は text の中に書く：" + m[5].trim().slice(0, 20)); continue; }
      if (m[1]) { if (top.tag !== m[2]) throw Error("閉じ方が合わない：" + m[2]); st.pop(); continue; }
      if (!TAGS.includes(m[2])) throw Error("使えない部品：" + m[2]); const a = Object.fromEntries([...m[3].matchAll(/([a-zA-Z0-9-]+)="([^"]*)"/g)].map(x => [x[1], un(x[2])]));
      for (const k in a) if (!ATTR.includes(k)) throw Error(`使えない属性：${k}${/fill|stroke|style/.test(k) ? "（色と線は class で選ぶ）" : ""}`); for (const c of (a.class || "").split(" ").filter(Boolean)) if (!LOOK.includes(c) && c !== "hole") throw Error("使えない線の種類：" + c);
      const e = { tag: m[2], a, k: [] }; top.k.push(e); if (!m[4]) st.push(e);
    }
    const e = root.k[0], v = String(e?.a.viewBox).match(/^0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)$/); if (end !== s.length || st.length > 1 || root.k.length !== 1 || e.tag !== "svg" || !v) throw Error("SVG として読めない：" + s.slice(end, end + 30)); return { ...e, w: +v[1], h: +v[2] };
  }
  read.wide = wide; return read;
})();
