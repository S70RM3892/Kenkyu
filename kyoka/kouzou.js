/* 構造式の部品。書き方の文字列から、図（SVG）、1 行の文字、分子式と価標の検査を作る。外部のものは使わない。画面の部品（app.js など）にも依存しない。
   文の中では [[…]] と書く（kyoka/page.js が図に替える）。ほかの画面からは、下の関数を直接呼ぶ。

   ■ 鎖　- 単結合、= 二重結合、# 三重結合。原子団は教科書どおりに続けて書く
     [[CH3-CH2-OH]]　[[CH3CH2OH]]　[[HOOC-(CH2)4-COOH]]　[[(CH3)2CH-CHO]]　[[C17H35-COONa]]　[[CH2=CH-CN]]
   ■ 枝　原子のすぐ後ろのかっこ。(…) は下、(^…) は上、(=O) は上に二重線。数字を付けると、線を引かずに並べて書く
     [[CH3-CH(OH)-CH3]]　[[CH3-C(=O)-O-CH3]]　[[CH3-C(^CH3)(OH)-CH3]]　[[CH(CH3)2-OH]]
   ■ 不斉炭素　C の後ろに *　　[[CH3-C*H(OH)-COOH]]
   ■ シス・トランス　{左上,左下}C=C{右上,右下}　　[[{H,HOOC}C=C{H,COOH}]]（シス形）
   ■ ベンゼン環 Ph　鎖の中では左右（パラの位置）につながる。ほかの位置は、図の番号で (番号:基, …)。番号は左の角が 1 で、右回り（2 左上、3 右上、4 右、5 右下、6 左下）。命名の番号とは別
     [[CH3-Ph-COOH]]　[[Ph(3:OH)-COOH]]　[[CH3-Ph(3:NO2)-CO-NH-Ph]]
   ■ そのほかの環 Cy3〜Cy6　角は炭素で、H は書かない。=n は n と n+1 の間が二重結合、nO や nNH は角の原子。手前に出る線は ^、奥に向かう線は _
     [[Cy6(=5,2:^COOH,3:_COOH)]]　[[Cy5(=1,3:=O,4O,5:=O)]]（無水マレイン酸）
     番号は、六員環がベンゼン環と同じ、四員環は左上から右回り。三員環と五員環は、左に角を向けた図の左の角から右回り（右に鎖をつなぐときは、右の角が 1）。1 つの角に 2 つつけるときは、左回りの側から書く
     環の左側につく鎖は、環につく原子を右の端に書く（COOH、CH3 など 1 つの原子団は、どちら向きに書いてもよい）
   横の長さは 18 文字分までを目安にする（それより長いと、スマホで縮んで小さくなる）

   ■ 関数
     KOUZOU.node("CH3-CH2-OH")   … 画面に入れる SVG の要素（ブラウザの中だけ）。書き方に誤りがあれば、1 行の文字を入れた span
     KOUZOU.svg("…")             … SVG の文字列
     KOUZOU.text("…")            … 1 行の文字。CH3-CH(OH)-CH3 など。環とシス・トランスは言葉で書く。C* の上下の基は (上COOH)(下H) と書く
     KOUZOU.plain(文)            … 文の中の [[…]] を、すべて 1 行の文字に替える
     KOUZOU.find(文)             … 文の中の [[…]] の中身の一覧
     KOUZOU.check("…", "C3H8O")  … { ok, formula, errors, atoms, bonds }。原子ごとに価標の数（C は 4 本）を数え、図の重なりも調べる。2 つ目は、分かっている分子式（省ける）
     check の atoms は { el, h: 図に書いた H の数, imp: 環の角で省いた H の数, q: 電荷, x, y, star }、bonds は { a, b, o: 何重か, s: "^" 手前 "_" 奥 } */
const KOUZOU = (() => {
  const EM = 16, HALF = 6, GAP = 1.8, BOND = 13, ROW = 25.5, SIDE = 17, REACH = 22.5, PAD = 1.5;
  const WIDTH = { C: .72, H: .75, O: .74, N: .73, S: .66, P: .67, F: .6, I: .38, B: .68, K: .68, R: .68, l: .27, r: .42, a: .5, "*": .4, "(": .36, ")": .36 }, HANDS = { C: 4, N: 3, O: 2, S: 2, H: 1, F: 1, Cl: 1, Br: 1, I: 1, Na: 1, K: 1 };
  const fail = t => { throw new Error(t); }, round = x => Math.round(x * 100) / 100;

  /* ── 読み取り ── */
  /* s を、かっこの外にある区切りの文字で分ける。[[部分, 直前の区切り], …] */
  function cut(s, marks) {
    const out = []; let deep = 0, at = 0, mark = "";
    for (let i = 0; i <= s.length; i++) { const c = s[i]; if (c === "(" || c === "{") deep++; else if (c === ")" || c === "}") { if (--deep < 0) fail("かっこの数が合わない"); } else if (i === s.length || (!deep && marks.includes(c))) { out.push([s.slice(at, i), mark]); mark = c; at = i + 1; } }
    if (deep) fail("かっこの数が合わない"); return out;
  }
  const close = (s, i) => { let d = 0; for (let k = i; k < s.length; k++) { if (s[k] === "(") d++; else if (s[k] === ")" && !--d) return k; } return fail("かっこの数が合わない"); };

  function read(src) {
    const G = { atoms: [], bonds: [] };
    const atom = (el, h = 0, more) => G.atoms.push({ el, h, imp: 0, q: 0, ...more }) - 1, bond = (a, b, o = 1, s = "") => { G.bonds.push({ a, b, o, s }); }, hands = i => { const a = G.atoms[i]; return a.v ?? (a.el === "N" && a.q > 0 ? 4 : a.el === "O" && a.q < 0 ? 1 : a.el === "Cl" && a.q < 0 ? 0 : HANDS[a.el]); };
    const used = i => G.bonds.reduce((n, b) => n + (b.a === i || b.b === i ? b.o : 0), G.atoms[i].h), free = i => G.atoms[i].group ? 1 : hands(i) - used(i);

    /* 原子団。f と r は、左から書いた形と、右から書いた形（OH と HO など）。文字は [字, 原子の番号, 小さい数字か] */
    const num = n => [...String(n)].map(c => [c, null, 1]), hs = n => n ? [["H", null], ...(n > 1 ? num(n) : [])] : [];
    const PART = [
      [/^SO3(H|Na)/, m => { const s = atom("S", 0, { v: 6 }), a = atom("O"), b = atom("O"), c = atom("O", m[1] === "H" ? 1 : 0), e = m[1] === "H" ? [["H", null]] : [["N", null], ["a", null]]; bond(s, a, 2); bond(s, b, 2); bond(s, c); if (m[1] === "Na") bond(c, atom("Na")); return { in: s, f: [["S", s], ["O", a], ...num(3), ...e], r: m[1] === "H" ? [["H", null], ["O", a], ...num(3), ["S", s]] : null }; }],
      [/^NO2/, () => { const n = atom("N", 0, { q: 1 }), a = atom("O"), b = atom("O", 0, { q: -1 }); bond(n, a, 2); bond(n, b); return { in: n, f: [["N", n], ["O", a], ...num(2)], r: [["O", a], ...num(2), ["N", n]] }; }],
      [/^N2Cl/, () => { const n = atom("N", 0, { q: 1 }), m = atom("N"), x = atom("Cl", 0, { q: -1 }); bond(n, m, 3); return { in: n, f: [["N", n], ...num(2), ["C", x], ["l", null]], r: [["C", x], ["l", null], ["N", n], ...num(2)] }; }],
      [/^NH3Cl/, () => { const n = atom("N", 3, { q: 1 }), x = atom("Cl", 0, { q: -1 }); return { in: n, f: [["N", n], ...hs(3), ["C", x], ["l", null]], r: [["C", x], ["l", null], ...hs(3), ["N", n]] }; }],
      [/^C(\d+)H(\d+)/, m => { const g = atom(m[0], 0, { group: { C: +m[1], H: +m[2] } }), f = [["C", g], ...num(m[1]), ["H", null], ...num(m[2])]; return { in: g, f, r: f }; }],
      [/^CHO(?![A-Za-z(])/, () => { const c = atom("C", 1), o = atom("O"); bond(c, o, 2); return { in: c, f: [["C", c], ["H", null], ["O", o]], r: [["O", o], ["H", null], ["C", c]] }; }],
      [/^CO(?!H?[a-z])/, () => { const c = atom("C"), o = atom("O"); bond(c, o, 2); return { in: c, co: 1, f: [["C", c], ["O", o]], r: [["O", o], ["C", c]] }; }],
      [/^CN(?![A-Za-z])/, () => { const c = atom("C"), n = atom("N"); bond(c, n, 3); return { in: c, f: [["C", c], ["N", n]], r: [["N", n], ["C", c]] }; }],
      [/^(Cl|Br|Na)/, m => { const x = atom(m[1]), f = [[m[1][0], x], [m[1][1], null]]; return { in: x, f, r: f }; }],
      [/^C(\*?)(?:H([23]?))?/, m => { const n = m[0].includes("H") ? +(m[2] || 1) : 0, c = atom("C", n, m[1] ? { star: 1 } : {}), s = m[1] ? [["*", null, 2]] : []; return { in: c, ch: 1, f: [["C", c], ...s, ...hs(n)], r: [...hs(n), ["C", c], ...s] }; }],
      [/^(N|O|S)(?:H(2?))?/, m => { const n = m[0].includes("H") ? +(m[2] || 1) : 0, x = atom(m[1], n); return { in: x, o: m[1] === "O", ch: m[1] === "N" && n === 1, f: [[m[1], x], ...hs(n)], r: [...hs(n), [m[1], x]] }; }],
      [/^([FIKHR])/, m => { const x = atom(m[1], 0, m[1] === "R" ? { group: { R: 1 } } : {}); return { in: x, f: [[m[1], x]], r: [[m[1], x]] }; }]
    ];
    /* 右から書いた形で始まるもの。[見つけ方, 左から書いた形] */
    const BACK = [[/^OHC(?![A-Za-z])/, "CHO"], [/^HO3S/, "SO3H"], [/^O2N/, "NO2"], [/^H3C/, "CH3"], [/^H2C/, "CH2"], [/^H2N/, "NH2"], [/^HO/, "OH"], [/^HN/, "NH"], [/^HS/, "SH"], [/^HC(?![a-z])/, "CH"], [/^NC$/, "CN"]];
    const part = (s, turned) => { for (const [re, make] of PART) { const m = s.match(re); if (m) { const p = make(m); if (turned) p.turned = 1; return [p, m[0].length]; } } return fail("読めない原子団 " + s); };

    /* 線を引かずに続けて書いた 1 まとまり。parts は左から順。kids は枝、head と tail は左右の線がつく原子 */
    function word(s) {
      const parts = [], kids = []; let i = 0, wait = null;
      const add = p => { const last = parts.at(-1); if (last) bond(last.out ?? last.in, p.in); parts.push(p); if (wait) { wait(p.in); wait = null; } };
      while (i < s.length) {
        if (s[i] === "(") {
          const j = close(s, i), n = +(s.slice(j + 1).match(/^\d+/)?.[0] || 0), body = s.slice(i + 1, j); i = j + 1 + (n ? String(n).length : 0);
          if (!n) { if (!parts.length) fail("枝のつく原子がない"); const m = body.match(/^([\^_]?)([=#]?)(.+)$/) || fail("枝が読めない " + body), to = parts.at(-1).in, c = chain(m[3]), o = " =#".indexOf(m[2] || " ") + 1; bond(to, c.end().at, o); kids.push({ to, up: m[1] ? m[1] === "^" : o > 1, o, chain: c }); continue; }
          const many = Array.from({ length: n }, () => word(body)), show = [["(", null], ...many[0].parts.flatMap(p => p.f), [")", null], ...num(n)]; if (many[0].kids.length) fail("くり返しの中に枝は書けない");
          if (parts.length) { const p = parts.at(-1); many.forEach(w => bond(p.in, end(w).at)); p.f = [...p.f, ...show]; p.r = null; }
          else if (free(many[0].head) + (many[0].head === many[0].tail ? 0 : free(many[0].tail)) > 1) { many.forEach((w, k) => k && bond(many[k - 1].tail, w.head)); parts.push({ in: many[0].head, out: many.at(-1).tail, f: show, r: null }); }
          else { const ends = many.map(w => end(w).at), before = show; wait = to => { ends.forEach(e => bond(e, to)); const p = parts.at(-1); p.f = [...before, ...p.f]; p.r = null; }; }
          continue;
        }
        const back = !parts.length && !wait && BACK.find(([re]) => re.test(s.slice(i))), last = parts.at(-1);
        if (back) { add(part(back[1], 1)[0]); i += s.slice(i).match(back[0])[0].length; }
        else if (last?.o && /^OC(?!O?H?[a-z])/.test(s.slice(i)) && !last.used) { add(part("CO", 1)[0]); i += 2; }
        else { const [p, n] = part(s.slice(i)); add(p); i += n; }
      }
      if (!parts.length || wait) fail("原子団がない"); return { kind: "word", parts, kids, head: parts[0].in, tail: parts.at(-1).out ?? parts.at(-1).in };
    }
    /* 枝や置換基として見たとき、つながる手があいている端 */
    const end = w => { const a = w.kind === "ring" ? w.head : free(w.head) > 0 ? w.head : null, b = w.kind === "ring" ? null : free(w.tail) > 0 ? w.tail : null; if (a == null && b == null) fail("つなぐ手があいていない"); return a != null ? { at: a, first: true } : { at: b, first: false }; };

    const RING = /^(Ph|Cy([3-6]))(?:\((.*)\))?$/, PAIR = /^\{([^{}]*)\}(C\*?)=(C\*?)\{([^{}]*)\}$/;
    function ring(m, left, right) {
      const n = m[2] ? +m[2] : 6, two = new Set(m[2] ? [] : [1, 3, 5]), el = {}, subs = [];
      for (const [t] of m[3] ? cut(m[3], ",") : []) { let x; if ((x = t.match(/^=(\d)$/)) && m[2]) two.add(+x[1] - 1); else if ((x = t.match(/^(\d)(O|N|NH|S)$/)) && m[2]) el[+x[1] - 1] = x[2]; else if ((x = t.match(/^(\d):([\^_]?)([=#]?)(.+)$/))) subs.push({ v: +x[1] - 1, s: x[2], o: " =#".indexOf(x[3] || " ") + 1, src: x[4] }); else fail("環の書き方 " + t); }
      if ([...two, ...Object.keys(el), ...subs.map(s => s.v)].some(v => !(v >= 0 && v < n))) fail("環の番号");
      if (left && right && n !== 6 || (left || right) && n === 4) fail("この環は鎖の途中に置けない。(番号:基) で書く");
      const at = Array.from({ length: n }, (_, i) => atom(el[i]?.[0] || "C", el[i] === "NH" ? 1 : 0, { ring: 1 })); at.forEach((a, i) => bond(a, at[(i + 1) % n], two.has(i) ? 2 : 1));
      for (const s of subs) { s.chain = chain(s.src); bond(at[s.v], s.chain.end().at, s.o, s.s); }
      return { kind: "ring", n, two, el, subs, at, head: at[0], tail: at[n === 6 ? 3 : 0], turn: right && n !== 6 };
    }
    function pair(m) {
      const c = [m[2], m[3]].map(x => atom("C", 0, x.includes("*") ? { star: 1 } : {})); bond(c[0], c[1], 2);
      const subs = [m[1], m[4]].flatMap((t, k) => { const x = t.split(","); if (x.length !== 2) fail("{上,下} の形で書く"); return x.map((s, i) => { const q = chain(s); bond(c[k], q.end().at); return { k, up: !i, chain: q }; }); });
      return { kind: "pair", at: c, subs, head: c[0], tail: c[1] };
    }
    function chain(s) {
      const m = s.match(PAIR), bits = m ? [[s, ""]] : cut(s, "-=#"), units = bits.map(([t], i) => { if (!t) fail("結合の両側に原子がない"); const p = t.match(PAIR), r = t.match(RING); return p ? pair(p) : r ? ring(r, i > 0, i < bits.length - 1) : word(t); });
      units.forEach((u, i) => { if (i) bond(units[i - 1].tail, u.head, " =#".indexOf(bits[i][1] === "-" ? " " : bits[i][1]) + 1); });
      const C = { units, links: bits.slice(1).map(b => "-=#".indexOf(b[1]) + 1), end: () => { if (units.length === 1) return end(units[0]); const a = units[0], b = units.at(-1); return a.kind === "ring" || free(a.head) > 0 ? { at: a.head, first: true } : b.kind === "ring" || free(b.tail) > 0 ? { at: b.tail, first: false } : fail("つなぐ手があいていない"); } }; return C;
    }
    const top = chain(src.replace(/\s/g, "")); G.atoms.forEach((a, i) => { if (a.ring && a.el === "C") a.imp = Math.max(0, free(i)); }); return { ...G, top, hands, used };
  }

  /* ── 組む ── 真ん中の高さが 0、下が正。draw は線と字、box は字のある所、pos は原子の位置 */
  const move = (L, dx, dy) => ({ draw: L.draw.map(d => ({ ...d, p: d.p.map(([x, y]) => [x + dx, y + dy]) })), box: L.box.map(b => [b[0] + dx, b[1] + dy, b[2] + dx, b[3] + dy, b[4]]), pos: Object.fromEntries(Object.entries(L.pos).map(([k, [x, y]]) => [k, [x + dx, y + dy]])), left: L.left + dx, right: L.right + dx, bareL: L.bareL, bareR: L.bareR });
  const join = (A, B) => { A.draw.push(...B.draw); A.box.push(...B.box); Object.assign(A.pos, B.pos); }, line = (a, b, more) => ({ t: "line", p: [a, b], ...more });
  /* 何重かの線。side があれば、2 本目を環の内側に短く引く */
  function rule(a, b, o, side) {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, n = [-dy / L, dx / L], at = (d, k = 0) => line([a[0] + n[0] * d + dx * k, a[1] + n[1] * d + dy * k], [b[0] + n[0] * d - dx * k, b[1] + n[1] * d - dy * k]);
    return o === 1 ? [at(0)] : o === 2 ? (side ? [at(0), at(3.4 * side, .14)] : [at(-1.9), at(1.9)]) : [at(-3), at(0), at(3)];
  }
  function glyphs(list) {
    let x = 0; const draw = [], pos = {};
    for (const [c, a, small] of list) { const w = (WIDTH[c] ?? .58) * EM * (small === 1 ? .7 : small ? .95 : 1); draw.push({ t: "char", c, small, p: [[x + w / 2, small === 1 ? 3 : small ? -2.2 : 0]] }); if (a != null) pos[a] = [x + w / 2, 0]; x += w; }
    return { draw, box: [[0, -HALF, x, HALF + (list.some(g => g[2] === 1) ? 2 : 0)]], pos, left: 0, right: x };
  }
  /* 1 つにまとまった原子団を、つながる原子（at）が端に来る向きで並べる。左へのびるときは HOOC、CH3OOC、H3C の形にする。並べかえられなければ null */
  function turn(w, { at, toLeft }) {
    const ps = w.parts[0].in === at ? w.parts : [...w.parts].reverse(), one = ps.length === 1; if (w.kids.length || ps.some(p => p.out != null && p.out !== p.in)) return null;
    const list = toLeft ? [...ps].reverse().map((p, i, a) => (p.ch ? one : p.co ? a[i - 1]?.o : true) ? p.r : p.f) : ps.map(p => p.f); return list.includes(null) ? null : list.flat();
  }
  function layWord(w, side) {
    const list = side && turn(w, side), L = glyphs(list || w.parts.flatMap(p => p.turned && p.r ? p.r : p.f)), seen = {};
    for (const k of w.kids) { const [x] = L.pos[k.to], d = k.up ? -1 : 1, e = k.chain.end0; if (seen[k.to + "/" + d]) fail("同じ向きの枝が 2 つある"); seen[k.to + "/" + d] = 1; let S = lay(k.chain, { at: e, toLeft: false }); const [sx, sy] = S.pos[e]; S = move(S, x - sx, d * ROW - sy); L.draw.push(...rule([x, d * (HALF + GAP + 1)], [x, d * (ROW - HALF - GAP - .6)], k.o)); join(L, S); }
    return L;
  }
  function layRing(r, inn, out, side) {
    const n = r.n, R = SIDE / (2 * Math.sin(Math.PI / n)), a0 = n === 4 ? 135 : r.turn || side?.toLeft ? 0 : 180, ang = i => (a0 - 360 / n * i) * Math.PI / 180, V = r.at.map((_, i) => [R * Math.cos(ang(i)), -R * Math.sin(ang(i))]), L = { draw: [], box: [], pos: {}, left: Math.min(...V.map(v => v[0])), right: Math.max(...V.map(v => v[0])), bareL: true, bareR: true };
    const near = (p, q, d) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * d / l, p[1] + (q[1] - p[1]) * d / l]; };
    V.forEach((v, i) => { L.pos[r.at[i]] = v; const j = (i + 1) % n, a = r.el[i] ? near(v, V[j], 8) : v, b = r.el[j] ? near(V[j], v, 8) : V[j]; L.draw.push(...rule(a, b, r.two.has(i) ? 2 : 1, 1)); });
    L.box.push([L.left + 3, -R * .8, L.right - 3, R * .8]);
    for (const i in r.el) { const e = r.el[i], left = V[i][0] < -1 && e.length > 1, g = glyphs([...(left ? [...e].reverse() : e)].map(c => [c, null])), S = move(g, V[i][0] - g.draw[left ? 1 : 0].p[0][0], V[i][1]); L.draw.push(...S.draw); L.box.push(...S.box.map(b => [...b.slice(0, 4), 1])); }
    r.at.forEach((_, i) => {
      const mine = r.subs.filter(s => s.v === i), busy = inn && i === 0 || out && r.at[i] === r.tail;
      mine.forEach((s, k) => { const c0 = busy ? ang(i) + (k ? -1 : 1) * Math.PI / 3 : ang(i) + (mine.length > 1 ? (k ? -1 : 1) * Math.PI / 6 : 0), dir = [Math.cos(c0), -Math.sin(c0)], v = V[i], q = [v[0] + dir[0] * REACH, v[1] + dir[1] * REACH], e = s.chain.end0, toLeft = dir[0] < -.2; let S = lay(s.chain, { at: e, toLeft });
        const [x, y] = S.pos[e]; S = move(S, q[0] - x, q[1] - y); const bare = s.chain.units[0].kind === "ring", tip = bare ? q : [q[0] - dir[0] * 8.2, q[1] - dir[1] * 8.2], from = r.el[i] ? [v[0] + dir[0] * 8, v[1] + dir[1] * 8] : v;
        L.draw.push(...(s.s ? [{ t: s.s === "^" ? "wedge" : "dash", p: [from, tip] }] : rule(from, tip, s.o))); join(L, S); });
    });
    if (inn) L.left = V[0][0]; if (out) L.right = L.pos[r.tail][0]; return L;
  }
  function layPair(u) {
    const D = 30, L = { draw: [], box: [], pos: {}, left: 0, right: 0 }; u.at.forEach((a, k) => { const g = glyphs([["C", a]]); join(L, move(g, k * D - g.pos[a][0], 0)); }); L.draw.push(...rule([8, 0], [D - 8, 0], 2));
    for (const s of u.subs) { const t = (s.k ? 1 : -1), dir = [t * .6, s.up ? -.8 : .8], q = [s.k * D + dir[0] * 24, dir[1] * 24], e = s.chain.end0; let S = lay(s.chain, { at: e, toLeft: !s.k }); const [x, y] = S.pos[e]; S = move(S, q[0] - x, q[1] - y); L.draw.push(line([s.k * D + dir[0] * 8.6, dir[1] * 8.6], [q[0] - dir[0] * 8.6, q[1] - dir[1] * 8.6])); join(L, S); }
    L.left = Math.min(...L.box.map(b => b[0])); L.right = Math.max(...L.box.map(b => b[2])); return L;
  }
  const hit = (a, b, m) => a[1] < b[3] && b[1] < a[3] && a[0] < b[2] + m && b[0] < a[2] + m;
  function lay(c, side) {
    let L = null;
    c.units.forEach((u, i) => {
      const one = c.units.length === 1, U = u.kind === "ring" ? layRing(u, i > 0 || !!side, i < c.units.length - 1, one ? side : null) : u.kind === "pair" ? layPair(u) : layWord(u, one ? side : null); if (!L) { L = U; return; }
      const o = c.links[i - 1], g1 = L.bareR ? 0 : GAP, g2 = U.bareL ? 0 : GAP; let dx = L.right + g1 + BOND + g2 - U.left;
      /* 上下の枝が前の枝とぶつかるときは、線をのばして右へずらす */
      for (let k = 0; k < 40; k++) { const over = U.box.flatMap(b => L.box.filter(p => hit(p, [b[0] + dx, b[1], b[2] + dx, b[3]], 4)).map(p => p[2] + 4.01 - b[0] - dx)); if (!over.length) break; dx += Math.max(...over); }
      const S = move(U, dx, 0); L.draw.push(...rule([L.right + g1, 0], [S.left - g2, 0], o)); join(L, S); L.right = S.right; L.bareR = S.bareR;
    });
    return L;
  }
  /* 枝がどの原子でつながっているかを、結合の表から戻して書きとめる（組むときには、つなぐ手はもう埋まっている） */
  function mark(g) {
    const inside = c => c.units.flatMap(u => u.kind === "word" ? [...u.parts.flatMap(p => [p.in, p.out ?? p.in]), ...u.kids.flatMap(k => inside(k.chain))] : [...u.at, ...u.subs.flatMap(s => inside(s.chain))]);
    const set = (host, c) => { const own = new Set(inside(c)), b = g.bonds.find(b => b.a === host && own.has(b.b)); c.end0 = b.b; walk(c); }, walk = c => c.units.forEach(u => u.kind === "word" ? u.kids.forEach(k => set(k.to, k.chain)) : u.subs.forEach(s => set(u.at[u.kind === "ring" ? s.v : s.k], s.chain))); walk(g.top);
  }

  const cache = new Map();
  function build(src) {
    if (cache.has(src)) return cache.get(src); let out;
    try { const g = read(src); mark(g); const L = lay(g.top); g.atoms.forEach((a, i) => { const p = L.pos[i]; if (p) { a.x = round(p[0]); a.y = round(p[1]); } }); out = { g, L }; } catch (e) { out = { error: e.message }; }
    cache.set(src, out); return out;
  }

  /* ── 図 ── [要素の名前, 属性, 中の文字] の一覧にしてから、文字列か DOM にする */
  function picture(src) {
    const { L, error } = build(src); if (error) return null; const xs = [], ys = []; L.draw.forEach(d => d.p.forEach(([x, y]) => { const r = d.t === "char" ? [(WIDTH[d.c] ?? .58) * EM / 2 * (d.small ? .7 : 1), d.small ? 5 : 6.5] : [1, 1]; xs.push(x - r[0], x + r[0]); ys.push(y - r[1], y + r[1]); }));
    const x0 = Math.min(...xs) - PAD, y0 = Math.min(...ys) - PAD, W = Math.max(...xs) + PAD - x0, H = Math.max(...ys) + PAD - y0, X = x => round(x - x0), Y = y => round(y - y0), kids = [], base = 5.8;
    const lines = L.draw.filter(d => d.t === "line").map(({ p: [a, b] }) => `M${X(a[0])} ${Y(a[1])}L${X(b[0])} ${Y(b[1])}`), solid = [];
    for (const d of L.draw) if (d.t === "wedge" || d.t === "dash") { const [a, b] = d.p, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), n = [-dy / l, dx / l], w = 3; if (d.t === "wedge") solid.push(`M${X(a[0])} ${Y(a[1])}L${X(b[0] + n[0] * w)} ${Y(b[1] + n[1] * w)}L${X(b[0] - n[0] * w)} ${Y(b[1] - n[1] * w)}Z`); else for (let k = 1; k <= 6; k++) { const t = k / 6, e = .5 + w * t; lines.push(`M${X(a[0] + dx * t + n[0] * e)} ${Y(a[1] + dy * t + n[1] * e)}L${X(a[0] + dx * t - n[0] * e)} ${Y(a[1] + dy * t - n[1] * e)}`); } }
    if (lines.length) kids.push(["path", { d: lines.join(""), fill: "none", stroke: "currentColor", "stroke-width": 1.25, "stroke-linecap": "round" }]); if (solid.length) kids.push(["path", { d: solid.join(""), fill: "currentColor" }]);
    /* 1 字ずつ真ん中の位置を決めるので、書体が替わっても線とずれない */
    for (const [small, size] of [[undefined, EM], [1, EM * .7], [2, EM * .95]]) { const rows = {}; L.draw.filter(d => d.t === "char" && (d.small || undefined) === small).forEach(d => { (rows[round(d.p[0][1])] ||= []).push(d); }); for (const y in rows) kids.push(["text", { x: rows[y].map(d => X(d.p[0][0])).join(" "), y: Y(+y + (small === 1 ? base * .72 + .6 : base)), "font-size": round(size), "text-anchor": "middle", fill: "currentColor" }, rows[y].map(d => d.c).join("")]); }
    const em = v => round(v / EM) + "em", w = round(W / EM);
    return { attrs: { xmlns: "http://www.w3.org/2000/svg", class: "kouzou", viewBox: `0 0 ${round(W)} ${round(H)}`, role: "img", "aria-label": "構造式 " + text(src), style: `display:inline-block;width:${w}em;max-width:100%;min-width:${Math.min(w, 8)}em;height:auto;vertical-align:${em(-(H + y0 - base))};letter-spacing:0;font-feature-settings:normal;text-indent:0;overflow:visible` }, kids, w: round(W), h: round(H), mid: round(-y0) };
  }
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"), tag = ([n, a, t]) => `<${n}${Object.entries(a).map(([k, v]) => ` ${k}="${esc(v)}"`).join("")}>${esc(t || "")}</${n}>`;
  const svg = src => { const p = picture(src); return p ? `<svg${Object.entries(p.attrs).map(([k, v]) => ` ${k}="${esc(v)}"`).join("")}>${p.kids.map(tag).join("")}</svg>` : ""; };
  function node(src) {
    const p = picture(src), NS = "http://www.w3.org/2000/svg", make = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) if (k !== "xmlns") e.setAttribute(k, a[k]); return e; };
    if (!p) { const s = document.createElement("span"); s.textContent = text(src); return s; }
    const e = make("svg", p.attrs); for (const [n, a, t] of p.kids) { const k = make(n, a); if (t) k.textContent = t; e.append(k); } return e;
  }

  /* ── 1 行の文字 ── */
  const NAME = { 3: "三", 4: "四", 5: "五", 6: "六" };
  function text(src) {
    try {
      const s = src.replace(/\s/g, ""), m = s.match(/^\{([^{}]*)\}(C\*?)=(C\*?)\{([^{}]*)\}$/), say = t => text(t.replace(/^[\^_]?=?/, ""));
      if (m) { const [a, b] = [m[1], m[4]].map(x => x.split(",")), i = a[0] === "H" ? 1 : 0, j = b[0] === "H" ? 1 : 0; return a.filter(x => x === "H").length === 1 && b.filter(x => x === "H").length === 1 ? `${say(a[i])}-CH=CH-${say(b[j])}（${i === j ? "シス" : "トランス"}形）` : `(${say(a[0])})(${say(a[1])})C=C(${say(b[0])})(${say(b[1])})（${say(a[0])} と ${say(b[0])} が同じ側）`; }
      return cut(s, "-=#").map(([t, mark], i, all) => {
        const r = t.match(/^(Ph|Cy([3-6]))(?:\((.*)\))?$/); let x = t.replace(/C\*\(\^([^()]+)\)\(([^()^_=#]+)\)/g, "C*(上$1)(下$2)").replace(/\(([\^_])/g, "(");
        if (r) {
          const inn = i > 0, out = i < all.length - 1, n = r[2] || 6, it = r[3] ? cut(r[3], ",").map(z => z[0]) : [];
          if (!r[2] && !it.length) x = inn && out ? "(p-C6H4)" : "C6H5";
          else x = `[${r[2] ? NAME[n] + "員環" : "ベンゼン環"}（${[inn && "1位が左の基", out && `${n === 6 || n === "6" ? 4 : 1}位が右の基`, ...it.map(z => { const d = z.match(/^=(\d)$/), e = z.match(/^(\d)(O|N|NH|S)$/), q = z.match(/^(\d):([\^_]?)([=#]?)(.+)$/); return d ? `${d[1]}位と${d[1] % n + 1}位の間が二重結合` : e ? `${e[1]}位が${e[2]}` : q ? `${q[1]}位に${q[2] ? (q[2] === "^" ? "手前向きの" : "奥向きの") : ""}${q[3]}${say(q[4])}` : z; })].filter(Boolean).join("、")}）]`;
        } return (mark === "#" ? "≡" : mark) + x;
      }).join("");
    } catch { return src; }
  }
  const RE = /\[\[([\s\S]+?)\]\]/g, plain = t => String(t ?? "").replace(RE, (_, s) => text(s)), find = t => [...String(t ?? "").matchAll(RE)].map(m => m[1]);

  /* ── 検査 ── */
  function check(src, want) {
    const { g, L, error } = build(src); if (error) return { ok: false, formula: "", errors: [error], atoms: [], bonds: [] }; const n = {}, errors = [], put = (e, k) => { n[e] = (n[e] || 0) + k; };
    g.atoms.forEach((a, i) => {
      if (a.group) { Object.entries(a.group).forEach(([e, k]) => put(e, k)); if (a.group.C && (a.group.H + g.used(i)) % 2) errors.push(`${a.el} の H の数`); return; }
      put(a.el, 1); if (a.h + a.imp) put("H", a.h + a.imp); const u = g.used(i) + a.imp, v = g.hands(i); if (u !== v) errors.push(`${a.el}${a.h ? "H" + (a.h > 1 ? a.h : "") : ""} の価標が ${u} 本（${v} 本のはず）`);
      if (a.star) { const k = g.bonds.filter(b => b.a === i || b.b === i); if (k.length + a.h + a.imp !== 4 || a.h + a.imp > 1) errors.push("* の炭素に、4 つの異なる基がつかない"); }
    });
    const letters = L.box.filter(b => !b[4]); for (let i = 0; i < letters.length; i++) for (let j = 0; j < i; j++) if (hit(letters[i], letters[j], -1)) errors.push("図の中で字が重なる");
    const keys = Object.keys(n).sort((a, b) => a === "C" ? -1 : b === "C" ? 1 : a === "H" ? -1 : b === "H" ? 1 : a < b ? -1 : 1), formula = keys.map(k => k + (n[k] > 1 ? n[k] : "")).join(""); if (want && want !== formula) errors.push(`分子式が ${formula}（${want} のはず）`);
    return { ok: !errors.length, formula, errors: [...new Set(errors)], atoms: g.atoms.map(({ el, h, imp, q, x, y, star }) => ({ el, h, imp, q, x, y, star: !!star })), bonds: g.bonds.map(({ a, b, o, s }) => ({ a, b, o, s })) };
  }
  return { node, svg, text, plain, find, check, picture };
})();
if (typeof module !== "undefined") module.exports = KOUZOU;
