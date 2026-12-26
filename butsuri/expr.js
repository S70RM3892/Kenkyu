/* 物理の答え（文字式）を読み、比べ、次元を調べる。parse, same, match, looseDenominator の使い方は Expr と同じ。
   syms は文字と次元の表： { m: "質量", g: "加速度", v_0: "速さ", "μ'": "数" }。次元を調べないなら ["m", "g"] でもよい。
   n 回目の n のように整数だけをとる文字は { n: "整数" } とする。
   e は syms に書いたときだけ読む。{ e: "数" } は反発係数など、{ e: "電荷" } は電気素量、{ e: "底" } は自然対数の底。exp(…) はいつでも底。
   opt.when は文字の条件。["1-e", "r-2*e^2*h"] のように、正になる式を並べる。比べるときの値はこの範囲から選ぶ。 */
const PExpr = (() => {
  /* ── 次元。[質量, 長さ, 時間, 電流, 温度] の指数で表す ── */
  const BASE = "MLTIK", UNIT = ["kg", "m", "s", "A", "K"];
  const NAMED = { "数": "1", "長さ": "L", "時間": "T", "質量": "M", "速さ": "L T^-1", "加速度": "L T^-2", "力": "M L T^-2", "エネルギー": "M L^2 T^-2", "運動量": "M L T^-1", "振動数や角振動数": "T^-1", "角振動数": "T^-1", "ばね定数": "M T^-2", "面積": "L^2", "体積": "L^3", "密度": "M L^-3", "圧力": "M L^-1 T^-2", "仕事率": "M L^2 T^-3",
    "温度": "K", "電流": "I", "電荷": "I T", "電圧": "M L^2 T^-3 I^-1", "電場": "M L T^-3 I^-1", "抵抗": "M L^2 T^-3 I^-2", "電気容量": "M^-1 L^-2 T^4 I^2", "磁束密度": "M T^-2 I^-1", "インダクタンス": "M L^2 T^-2 I^-2" };
  function vec(s) {
    const d = [0, 0, 0, 0, 0];
    for (const w of (Object.hasOwn(NAMED, s) ? NAMED[s] : s).split(/\s+/)) { if (w === "1") continue; const m = w.match(/^([MLTIK])(?:\^(-?\d+))?$/); if (!m) throw new Error("次元の書き方を確かめてください：" + s); d[BASE.indexOf(m[1])] += +(m[2] || 1); }
    return d;
  }
  const eqd = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9), none = d => d.every(x => Math.abs(x) < 1e-9);
  const unitText = d => { const w = (x, i) => UNIT[i] + (x === 1 ? "" : x === 2 ? "²" : x === 3 ? "³" : Number.isInteger(x) ? "^" + x : "^(" + 2 * x + "/2)"), up = d.map((x, i) => x > 1e-9 && w(x, i)).filter(Boolean).join("·"), dn = d.map((x, i) => x < -1e-9 && w(-x, i)).filter(Boolean); return (up || "1") + (dn.length ? "/" + (dn.length > 1 ? "(" + dn.join("·") + ")" : dn[0]) : ""); };
  const nameOf = d => { const k = Object.keys(NAMED).find(n => eqd(vec(NAMED[n]), d)); return k || `「単位が ${unitText(d)} の量」`; };

  /* ── 文字の表 ── */
  const LATIN = { α: "alpha", β: "beta", γ: "gamma", δ: "delta", ε: "epsilon", η: "eta", θ: "theta", κ: "kappa", λ: "lambda", μ: "mu", ν: "nu", ρ: "rho", σ: "sigma", τ: "tau", φ: "varphi", ω: "omega", Δ: "Delta", Φ: "Phi", Ω: "Omega" };
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const clean = s => s.replace(/[′’‘´`＇ʹ]/g, "'").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁻⁺]+/g, t => { const u = [...t].map(c => c === "⁻" ? "-" : c === "⁺" ? "+" : c === "ⁿ" ? "n" : SUP.indexOf(c)).join(""); return u.length > 1 ? "^(" + u + ")" : "^" + u; })
    .replace(/[¼-¾⅐-⅞]/g, c => "(" + c.normalize("NFKC") + ")").normalize("NFKC").replace(/⁄/g, "/")
    .replace(/[−–—ー‐―]/g, "-").replace(/[×✕・⋅∙·•∗]/g, "*").replace(/÷/g, "/").replace(/\*\*/g, "^");
  const canon = s => clean(s).replace(/[_{}\s]/g, "");
  function table(syms = []) {
    if (syms.list) return syms;
    const o = Array.isArray(syms) ? Object.fromEntries(syms.map(k => [k, null])) : syms, tb = { list: [], napier: false }, esc = s => [...s].map(c => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("_?");
    for (const [key, d] of Object.entries(o)) { if (d === "底") { tb.napier = true; continue; } tb.list.push({ key, id: canon(key), int: d === "整数", dim: d == null ? null : vec(d === "整数" ? "1" : d) }); }
    const ids = new Set(tb.list.map(s => s.id)); tb.splits = w => [...w].every(c => ids.has(c));
    for (const s of tb.list) { const a = LATIN[s.id[0]], alt = [esc(s.id)]; if (a && !(a.length <= 3 && tb.splits(a))) alt.push(a + (s.id.length > 1 ? "_?" + esc(s.id.slice(1)) : "")); s.re = new RegExp("^(?:" + alt.join("|") + ")"); }
    tb.names = tb.list.map(s => s.key).join(", "); return tb;
  }

  /* ── 字句 ── */
  function tokens(src, tb) {
    let s = clean(String(src)); if (/\d\s+[\d.]/.test(s)) throw new Error("数と数のあいだに記号がありません");
    s = s.replace(/\s+/g, "").replace(/_[({[]([^(){}[\]]*)[)}\]]/g, "_$1").replace(/[{[]/g, "(").replace(/[}\]]/g, ")");
    if (!tb.list.some(x => /^x/i.test(x.id))) s = s.replace(/(\d)x(?=\d)/gi, "$1*"); /* 文字の x を使わない問では、数と数の間の x は掛け算 */
    const q = s.split("="); if (q.length > 2) throw new Error("「=」は 1 つまでにしてください"); if (q.length === 2) s = q[1];
    const out = [], use = tb.list.length ? "。使える文字は " + tb.names + " です" : "";
    const put = (n, tk, stuck) => { const w = s.slice(0, n); s = s.slice(n); if (stuck && s[0] === "_") throw new Error(`文字 ${w}${s.match(/^_.?/)[0]} は使えません${use}`); if (stuck && /^[\d.]/.test(s)) throw new Error(`「${w}${s[0]}」は読めません。掛け算なら数を前に、累乗なら ${w}^${s[0]} と書いてください${use}`); out.push(tk); };
    while (s) {
      let m;
      if ((m = s.match(/^(\d+(\.\d+)?|\.\d+)/))) { put(m[0].length, { k: "num", v: parseFloat(m[0]), t: m[0] }); continue; }
      if ((m = s.match(/^(√|[sS]qrt|[sS]in|[cC]os|[tT]an|exp(?=\()|log|ln)/)) && !(/^([A-Z]|ln)/.test(m[0]) && tb.splits(m[0]))) { const f = m[0] === "√" ? "sqrt" : m[0].toLowerCase(); put(m[0].length, { k: "fn", f: f === "ln" ? "log" : f }); continue; }
      if ((m = s.match(/^(π|pi)/)) && !(m[0] === "pi" && tb.splits("pi"))) { put(m[0].length, { k: "pi" }, 1); continue; }
      let best = null, len = 0; for (const x of tb.list) { m = s.match(x.re); if (m && m[0].length > len) { best = x; len = m[0].length; } }
      if (best) { put(len, { k: "sym", s: best }, 1); continue; }
      if (s[0] === "e") { if (tb.napier) { put(1, { k: "num", v: Math.E, e: 1 }, 1); continue; } throw new Error("e はこの問題の文字ではありません。自然対数の底のつもりなら exp(…) と書いてください"); }
      if ((m = s.match(/^[-+*/^()|°]/))) { put(1, { k: "op", v: m[0] }, m[0] === ")" || m[0] === "°"); continue; }
      if ((m = s.match(/^\p{L}(_?\d+)?'*/u))) throw new Error(`文字 ${m[0]} は使えません${use}`);
      throw new Error("「" + s[0] + "」は読めません");
    }
    return out;
  }

  /* ── 構文。g は「かっこの省き方」の別の読み方（den: 分母（2 は √ や sin やかっこの手前まで）, root: √, arg: sin の中身, pow: 指数）。loose でだけ使う ── */
  const TRIG = { sin: 1, cos: 1, tan: 1 };
  const some = (n, test) => !!n && (test(n) || some(n.a, test) || some(n.b, test));
  function parse(src, syms = [], g = {}) {
    const tb = table(syms), t = tokens(src, tb); let i = 0, bars = 0;
    const op = c => t[i] && t[i].k === "op" && t[i].v === c, bin = (k, a, b) => ({ k, a, b });
    const starts = () => t[i] && (t[i].k !== "op" || t[i].v === "(" || (t[i].v === "|" && !bars));
    const group = () => { i++; const keep = bars; bars = 0; const a = sum(); if (!op(")")) throw new Error("かっこが閉じていません"); i++; bars = keep; return a; };
    function sum() { let a = prod(); while (op("+") || op("-")) { const o = t[i++].v; a = bin(o, a, prod()); } return a; }
    function prod() { let a = unary(); for (;;) { if (op("*")) { i++; a = bin("*", a, unary()); } else if (op("/")) { i++; a = bin("/", a, g.den ? run(g.den > 1) : unary()); } else if (starts()) a = bin("*", a, pow()); else return a; } }
    function run(short) { let a = unary(); while (starts() && !(short && (t[i].k === "fn" || op("(")))) a = bin("*", a, pow()); return a; }
    function unary() { if (op("-")) { i++; return { k: "neg", a: unary() }; } if (op("+")) { i++; return unary(); } return pow(); }
    function pow() { const a = deg(); if (!op("^")) return a; i++; let b = unary(); if (g.pow && b.k === "num" && op("/") && t[i + 1]?.k === "num") { i++; b = bin("/", b, atom()); } return bin("^", a, b); }
    function deg() { const a = atom(); if (op("°")) { i++; return { k: "deg", a }; } return a; }
    function atom() {
      const k = t[i];
      if (!k) throw new Error("式が途中で終わっています");
      if (k.k === "fn") { i++; return k.f === "sqrt" ? root() : TRIG[k.f] ? trig(k.f) : fn(k.f); }
      if (k.k !== "op") { i++; return k; }
      if (k.v === "(") return group();
      if (k.v === "|" && !bars) { i++; bars = 1; const a = sum(); if (!op("|")) throw new Error("絶対値の記号 | が閉じていません"); i++; bars = 0; return { k: "fn", f: "abs", a }; }
      throw new Error("式の形を確かめてください");
    }
    function root() { if (op("(") || !g.root) return { k: "fn", f: "sqrt", a: atom() }; let a = run(); if (g.root > 1 && op("/")) { i++; a = bin("/", a, run()); } return { k: "fn", f: "sqrt", a }; }
    function fn(f) { if (!op("(")) throw new Error(`${f} の中身はかっこで囲んでください`); return { k: "fn", f, a: group() }; }
    /* sin2θ, sinωt, sin^2θ, sinθcosθ を読む。どこまでが中身か決まらないときは、推測せずに聞き返す */
    function trig(f) {
      let n = null, a; if (op("^")) { i++; n = atom(); if (n.k !== "num" || !Number.isInteger(n.v)) throw new Error(`${f} の指数は (${f}θ)^2 の形で書いてください`); }
      if (op("(")) a = group();
      else {
        const ends = []; let p = null;
        while (starts() && !op("(") && !op("|") && !(t[i].k === "fn" && TRIG[t[i].f])) { const q = deg(); if (op("^")) throw new Error(`${f} の中身か全体か、累乗のかかる所が読み取れません。(${f}θ)^2 か ${f}(θ^2) の形で書いてください`); p = p ? bin("*", p, q) : q; ends.push({ i, a: p }); }
        if (!p) throw new Error(`${f} の中身がありません`);
        const ok = ends.filter(e => { if (!some(e.a, x => x.k === "sym")) return false; try { const d = dims(e.a); return !d || none(d); } catch { return false; } });
        if (tb.list.every(s => s.dim) && ok.length > 1) throw new Error(`${f} の中身がどこまでか読み取れません。${f}(…) とかっこで囲んでください`);
        const e = tb.list.every(s => s.dim) && ok[0] || ends[ends.length - 1]; i = e.i; a = e.a;
        if (g.arg && op("/")) { i++; a = bin("/", a, unary()); }
      }
      if (!some(a, x => x.k === "sym" || x.k === "pi" || x.k === "deg") && value(a, {})[0] !== 0) throw new Error(`${f} の中身の数が角度なら、30° のように ° をつけてください`);
      const r = { k: "fn", f, a }; return n ? bin("^", r, n) : r;
    }
    if (!t.length) throw new Error("答えを入力してください");
    const ast = sum(); if (i < t.length) throw new Error("式の形を確かめてください");
    const at = v => { const w = {}; for (const s of tb.list) w[s.id] = v[s.key] ?? v[s.id]; return value(ast, w); };
    return Object.assign(v => at(v || {})[0], { at, ast, tb });
  }

  /* ── 値。[値, 丸めの誤差の見積もり（計算機イプシロンの何倍か）] を返す。引き算の桁落ちで正答を落とさないため ── */
  function value(n, v) {
    const A = Math.abs, out = (x, s) => [x, s + A(x)];
    if (n.k === "num") return [n.v, A(n.v)]; if (n.k === "pi") return [Math.PI, Math.PI]; if (n.k === "sym") return [v[n.s.id], 0];
    const [a, p] = value(n.a, v), [b, q] = n.b ? value(n.b, v) : [];
    switch (n.k) {
      case "+": return out(a + b, p + q); case "-": return out(a - b, p + q); case "neg": return [-a, p]; case "deg": return out(a * Math.PI / 180, p * Math.PI / 180);
      case "*": return out(a * b, A(a) * q + A(b) * p); case "/": return out(a / b, (p + A(a / b) * q) / A(b));
      case "^": { const x = Math.pow(a, b); return out(x, a ? A(x) * (A(b / a) * p + A(Math.log(A(a))) * q) : 0); }
    }
    switch (n.f) {
      case "sqrt": { const x = Math.sqrt(a); return out(x, x ? p / (2 * x) : 0); } case "abs": return [A(a), p];
      case "sin": return out(Math.sin(a), A(Math.cos(a)) * p); case "cos": return out(Math.cos(a), A(Math.sin(a)) * p); case "tan": return out(Math.tan(a), p / Math.cos(a) ** 2);
      case "exp": return out(Math.exp(a), Math.exp(a) * p); default: return out(Math.log(a), p / A(a));
    }
  }
  const near = ([a, p], [b, q]) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 1e-10 * Math.max(Math.abs(a), Math.abs(b)) + 64 * Number.EPSILON * (p + q);

  /* 比べるための値の組。きりのよい値は 2 と 4 = 2^2 のような偶然の一致を生むので、決まった乱数列から作る */
  function points(tb, when = [], n = 12) {
    let z = 20261223; const rnd = () => { z = (z + 0x6D2B79F5) | 0; let x = Math.imul(z ^ (z >>> 15), 1 | z); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
    const cs = when.map(w => parse(w, tb)), out = [];
    for (let k = 0; out.length < n && k < 40000; k++) { const v = {}; for (const s of tb.list) v[s.id] = s.int ? 1 + Math.floor(12 * rnd()) : Math.exp(-1.4 + 3.2 * rnd()); if (cs.every(c => c(v) > 0)) out.push(v); }
    if (out.length < n) throw new Error("when をみたす値が見つかりません"); return out;
  }
  function same(a, b, syms = [], opt = {}) {
    const tb = table(syms), f = parse(a, tb, opt.g), g = parse(b, tb), ps = points(tb, opt.when).filter(v => Number.isFinite(g(v)));
    if (ps.length < 8) throw new Error("正答の式が、条件の範囲で値をもちません"); return ps.every(v => near(f.at(v), g.at(v)));
  }
  /* 答えが配列なら、順序を問わない組として比べる */
  function match(input, ans, syms = [], opt = {}) {
    if (!Array.isArray(ans)) return /[,、，]/.test(input) ? false : same(input, ans, syms, opt);
    const tb = table(syms), ps = points(tb, opt.when), up = (x, y) => x[0] - y[0], got = input.split(/[,、，]/).filter(x => x.trim()).map(x => parse(x, tb, opt.g)), want = ans.map(x => parse(x, tb));
    const uniq = got.filter((f, i) => !got.slice(0, i).some(h => ps.every(v => near(f.at(v), h.at(v)))));
    return uniq.length === want.length && ps.every(v => { const p = uniq.map(f => f.at(v)).sort(up), q = want.map(f => f.at(v)).sort(up); return p.every((x, i) => near(x, q[i])); });
  }

  /* ── かっこの省略。「n/2k」「√2gh」「sinωt/2」のように、別の読み方なら正答になる入力 ── */
  const quiet = fn => { try { return fn(); } catch { return false; } };
  const looseDenominator = (input, ans, syms = [], opt = {}) => !Array.isArray(ans) && !quiet(() => match(input, ans, syms, opt)) && [1, 2].some(den => quiet(() => match(input, ans, syms, { ...opt, g: { den } })));
  const loose = (input, ans, syms = [], opt = {}) => quiet(() => match(input, ans, syms, opt)) ? "" : reread(g => match(input, ans, syms, { ...opt, g }));
  /* 別の読み方のうち test をみたすものがあれば、聞き返す文を返す */
  function reread(test) {
    const say = { den: "分母がどこまでか読み取れません。a/(2b) のように、分母全体をかっこで囲んでください。", root: "√ がどこまでかかるか読み取れません。√(2ab) のように、√ の中身をかっこで囲んでください。", arg: "sin や cos の中身がどこまでか読み取れません。sin(a/2) のように、中身をかっこで囲んでください。", pow: "指数がどこまでか読み取れません。a^(1/2) のように、指数をかっこで囲んでください。" };
    const gs = []; for (const den of [0, 1, 2]) for (const root of [0, 1, 2]) for (const arg of [0, 1]) for (const pow of [0, 1]) gs.push({ den, root, arg, pow }); const count = g => Object.values(g).filter(Boolean).length;
    for (const g of gs.filter(count).sort((a, b) => count(a) - count(b))) if (quiet(() => test(g))) return Object.keys(say).filter(k => g[k]).map(k => say[k]).join("");
    return "";
  }

  /* ── 次元 ── */
  class DimError extends Error {}
  function dims(n) { // 0 はどの次元にもなれるので null を返す
    if (n.k === "num") return n.v === 0 ? null : vec("1"); if (n.k === "pi" || n.k === "deg") return vec("1");
    if (n.k === "sym") { if (!n.s.dim) throw new Error(`文字 ${n.s.key} の次元が渡されていません`); return n.s.dim; }
    const a = dims(n.a), b = n.b ? dims(n.b) : null;
    if (n.k === "+" || n.k === "-") { if (a && b && !eqd(a, b)) throw new DimError(`${nameOf(a)}と${nameOf(b)}を${n.k === "+" ? "足して" : "引き算して"}います。足したり引いたりできるのは、同じ次元の量どうしだけです。`); return a || b; }
    if (n.k === "neg" || n.f === "abs") return a;
    if (n.k === "*") return a && b && a.map((x, i) => x + b[i]);
    if (n.k === "/") return a && a.map((x, i) => x - (b ? b[i] : 0));
    if (n.k === "^") { if (b && !none(b)) throw new DimError(`指数が${nameOf(b)}の次元になっています。指数は次元のない数にします。`); if (!a || none(a)) return a; if (some(n.b, x => x.k === "sym")) throw new DimError("次元のある量の指数に文字が入っています。"); const p = value(n.b, {})[0]; return a.map(x => x * p); }
    if (n.f === "sqrt") return a && a.map(x => x / 2);
    if (a && !none(a)) throw new DimError(`${n.f} の中身が${nameOf(a)}の次元になっています。中身は次元のない数${TRIG[n.f] ? "（角）" : ""}にします。`); return vec("1");
  }
  /* want は "長さ" か "M L T^-2" の形。返り値 { ok, name, text }。text は、合わないときの説明 */
  function dim(src, syms, want) {
    let d; try { d = dims(parse(src, syms).ast); } catch (e) { if (e instanceof DimError) return { ok: false, name: null, text: e.message }; throw e; }
    const name = d ? nameOf(d) : null; if (!want || !d) return { ok: true, name, text: "" };
    const w = Array.isArray(want) ? want : vec(want); if (eqd(d, w)) return { ok: true, name, text: "" };
    const tip = !none(w) && eqd(d, w.map(x => 2 * x)) ? "√ をつけ忘れていませんか。" : !none(d) && eqd(d.map(x => 2 * x), w) ? "√ が余分ではありませんか。" : "";
    return { ok: false, name, text: `${nameOf(w)}の答えなのに、入力した式は${name}の次元になっています。${tip}` };
  }
  const dimOf = (src, syms) => dims(parse(src, syms).ast);

  /* ── 極端な場合。lim = { to: { M: "∞" }, want: "sqrt(2*g*h)", say: "…" }。to の値は "∞", "0" か式、want は式か "∞" ── */
  function limit(input, lim, syms, opt = {}) {
    const tb = table(syms), f = parse(input, tb), w = lim.want === "∞" ? null : parse(lim.want, tb), A = Math.abs; let how = "";
    for (const v of points(tb, opt.when, 6)) {
      const u = { ...v }; for (const [k, x] of Object.entries(lim.to)) u[canon(k)] = x === "∞" ? v[canon(k)] * 1e10 : x === "0" ? v[canon(k)] * 1e-10 : parse(x, tb)(v);
      const a = f(u), a0 = f(v), b = w ? w(u) : Infinity, big = A(a) > 1e3 * A(a0) || !Number.isFinite(a), small = A(a) <= 1e-3 * A(a0);
      if (w ? (b === 0 ? small : A(a - b) <= 1e-3 * A(b)) : big) continue;
      how = big ? "限りなく大きくなります" : small ? "0 に近づきます" : "そうなりません"; break;
    }
    return { ok: !how, text: how ? `${lim.say}ところが、入力した式はこの場合に${how}。` : "" };
  }

  /* ── 入力 1 つの判定をまとめて行う。q = { ans, traps, limits, when, syms }（なければ問題 p の syms, when を使う）
     kind: ok / loose（読み取れないので聞き返す。誤答に数えない） / trap / dim / limit / none ── */
  function judge(input, q, p = {}) {
    const syms = table(q.syms || p.syms), opt = { when: q.when || p.when || [] };
    if (match(input, q.ans, syms, opt)) return { ok: true, kind: "ok", text: "" };
    if (!Array.isArray(q.ans)) { const l = loose(input, q.ans, syms, opt); if (l) return { ok: null, kind: "loose", text: l }; }
    for (const [v, text, c] of q.traps || []) if (quiet(() => match(input, v, syms, opt))) return { ok: false, kind: "trap", text, c };
    // かっこを補えば誤答の 1 つになる入力や、次元が合う入力も、決めつけずに聞き返す
    for (const [v] of q.traps || []) { const l = loose(input, v, syms, opt); if (l) return { ok: null, kind: "loose", text: l }; }
    if (!Array.isArray(q.ans) && !/[,、，]/.test(input)) {
      if (syms.list.every(s => s.dim)) {
        const want = dimOf(q.ans, syms), d = dim(input, syms, want);
        if (!d.ok) { const l = reread(g => { const x = dims(parse(input, syms, g).ast); return x && eqd(x, want); }); return l ? { ok: null, kind: "loose", text: l } : { ok: false, kind: "dim", text: d.text, c: "unit" }; }
      }
      for (const l of q.limits || []) { const r = limit(input, l, syms, opt); if (!r.ok) return { ok: false, kind: "limit", text: r.text, c: "ext" }; }
    }
    return { ok: false, kind: "none", text: "", c: null };
  }

  /* ── 式を TeX にする。答えの表示と、「入力をこう読みました」の表示に使う ── */
  function tex(src, syms) {
    const sym = s => { const [a, b] = [s.id[0], s.id.slice(1)], q = b.replace(/'/g, ""); return (LATIN[a] ? "\\" + LATIN[a] + " " : a === "l" ? "\\ell " : a) + (q ? "_{" + q + "}" : "") + b.replace(/[^']/g, ""); };
    const par = s => "\\left(" + s + "\\right)", head = n => n.k === "*" || n.k === "^" || n.k === "deg" ? head(n.a) : n;
    /* 掛け算の記号。省くと別の式に読めるときだけ出す：数の前（2·3、2.4×10^3）、数の分数の前（2·1/3 は 2 と 3 分の 1 に見える）、sinθ や logx の後（sinθ·t は sin(θt) に見える） */
    const tail = n => n.k === "*" ? tail(n.b) : n, open = n => (n = n.k === "^" && n.a.k === "fn" ? n.a : n).k === "fn" && !["sqrt", "abs"].includes(n.f) && ["sym", "pi", "deg"].includes(n.a.k), plain = n => !some(n, x => x.k === "sym" || x.k === "pi" || x.k === "fn");
    const times = (a, b) => { const l = tail(a), r = head(b), first = b.k === "*" ? (function f(n) { return n.k === "*" ? f(n.a) : n; })(b) : b; if (r.k === "num" && !r.e) return first.k === "^" && first.a.v === 10 || [l, r].some(n => n.k === "num" && !n.e && !Number.isInteger(n.v)) ? "\\times " : "\\cdot "; return r.k === "/" && plain(r) && l.k === "num" || open(l) && !(r.k === "fn" && !["sqrt", "abs"].includes(r.f)) ? "\\cdot " : ""; };
    const T = (n, p) => {
      switch (n.k) {
        case "num": return n.e ? "e" : /e/.test(String(n.v)) ? n.t : String(n.v); case "pi": return "\\pi "; case "sym": return sym(n.s); case "deg": return T(n.a, 2) + "^\\circ ";
        case "+": case "-": { const s = T(n.a, 0) + n.k + T(n.b, 1); return p ? par(s) : s; } case "neg": { const s = "-" + T(n.a, 1); return p ? par(s) : s; }
        case "*": { const s = T(n.a, 1) + times(n.a, n.b) + T(n.b, 1); return p > 1 ? par(s) : s; }
        case "/": { const s = `\\dfrac{${T(n.a, 0)}}{${T(n.b, 0)}}`; return p > 1 ? par(s) : s; }
        case "^": { /* 指数の分数は小さくて読めないので、t/T と横に書く */ const ex = m => m.k === "neg" ? "-" + (/^([-+]|neg)$/.test(m.a.k) ? T(m.a, 1) : ex(m.a)) : m.k === "/" ? `${T(m.a, 1)}/${T(m.b, 2)}` : T(m, 0), s = n.a.k === "fn" && TRIG[n.a.f] && n.b.k === "num" ? `\\${n.a.f}^{${T(n.b, 0)}}${arg(n.a.a)}` : (n.a.k === "fn" && n.a.f !== "abs" ? par(T(n.a, 0)) : T(n.a, 2)) + `^{${ex(n.b)}}`; return p > 1 ? par(s) : s; }
      }
      return n.f === "sqrt" ? `\\sqrt{${T(n.a, 0)}}` : n.f === "abs" ? `\\left|${T(n.a, 0)}\\right|` : `\\${n.f}${arg(n.a)}`;
    };
    const arg = a => ["sym", "pi", "deg"].includes(a.k) ? " " + T(a, 2) : par(T(a, 0));
    return T(parse(src, syms).ast, 0);
  }
  return { parse, same, match, looseDenominator, loose, dim, limit, judge, tex };
})();
if (typeof module !== "undefined") module.exports = PExpr;
