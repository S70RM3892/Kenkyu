/* 数値の答えを読み、判定する。NUM.judge(入力文字列, 段のデータ) → { ok, msg, c, kind }
   ok が null のときは聞き返し（誤答に数えない）。値は合っていて、けたや単位の書き方だけが足りない場合も null。
   段のデータ：ans（丸める前の値）, tol（許す相対誤差）, unit, sig（求める有効数字のけた数）, traps: [[値, why, 原因id], …], c（けた・単位の間違いにつける原因 id）。
   sig がなければ tol だけで比べる。unit がなければ単位を求めない。
   画面が入力欄の横に unit を出すので、数だけの答えは正解とする。段に needUnit: true を足すと、画面は unit を出さず、単位の付け忘れを聞き返す。msg には $…$ の数式が入ることがある。NUM.tex(値, sig, unit) は答えを表示するための TeX。
   unit が「×10³ Pa」のように 10 の累乗で始まるときは、全部まで入れた答え（14.2×10^3、14200）も受け取る。そう読んだときは、返り値の u に 10 の累乗を除いた単位を入れる。
   kind: ok / long（けたが多い）/ zeros（20000 のように、けた数がわからない。2 けたの答えの 30 は ok）/ round（途中の丸め）/ conv（別の単位で正しい）
         read / sig / nounit（ここまで聞き返し）/ trap / unit / pow / expsign / sign / none */
const NUM = (() => {
  /* ── 単位。[kg, m, s, A, K, mol, ℃, %] の指数と、基本単位に直す倍率で表す ── */
  const BASE = { g: ["M", 1e-3], m: ["L", 1], s: ["T", 1], A: ["I", 1], K: ["K", 1], mol: ["N", 1], L: ["L3", 1e-3], Pa: ["M L-1 T-2", 1], N: ["M L T-2", 1], J: ["M L2 T-2", 1], W: ["M L2 T-3", 1], C: ["I T", 1], V: ["M L2 T-3 I-1", 1], "Ω": ["M L2 T-3 I-2", 1], Hz: ["T-1", 1], M: ["N L-3", 1e3], min: ["T", 60], h: ["T", 3600], atm: ["M L-1 T-2", 101325], bar: ["M L-1 T-2", 1e5], t: ["M", 1e3], ha: ["L2", 1e4], "°C": ["D", 1], "%": ["", .01] };
  const PRE = { n: 1e-9, "μ": 1e-6, m: 1e-3, c: 1e-2, d: .1, h: 100, k: 1e3, M: 1e6, G: 1e9 }, PREOK = ["g", "m", "s", "A", "mol", "L", "Pa", "N", "J", "W", "C", "V", "Ω", "Hz", "M", "K"], ORDER = "MLTIKND";
  /* 大文字と小文字の書き間違い、日本語の単位。mpa は mPa とも MPa とも読めるので入れない */
  const ALIAS = { pa: "Pa", PA: "Pa", kpa: "kPa", KPa: "kPa", Kpa: "kPa", KPA: "kPa", hpa: "hPa", HPa: "hPa", Mpa: "MPa", MPA: "MPa", l: "L", ml: "mL", ML: "mL", Ml: "mL", Mol: "mol", MOL: "mol", mole: "mol", moles: "mol", mmoL: "mmol", G: "g", Kg: "kg", KG: "kg", Mg: "mg", MG: "mg", S: "s", sec: "s", "秒": "s", "分": "min", "時間": "h", hr: "h", c: "C", KC: "kC", kc: "kC", j: "J", kj: "kJ", Kj: "kJ", KJ: "kJ", k: "K", "℃": "°C", "度": "°C", cc: "mL", "モル": "mol", "グラム": "g", "リットル": "L", "パスカル": "Pa", "クーロン": "C", "パーセント": "%" };
  const NAMES = [["M L-1 T-2", "圧力"], ["L3", "体積"], ["N", "物質量"], ["M", "質量"], ["T", "時間"], ["I T", "電気量"], ["N L-3", "モル濃度"], ["N2 L-6", "モル濃度の 2 乗"], ["L", "長さ"], ["L2", "面積"], ["M L2 T-2", "エネルギー"], ["K", "絶対温度"], ["D", "セルシウス温度"], ["M L2 T-3 I-1", "電圧"], ["I", "電流"], ["M N-1", "モル質量"], ["M L-3", "密度"], ["L T-1", "速さ"], ["M L T-2", "力"], ["M L2 T-3", "電力"]];
  const vec = s => { const d = Array(7).fill(0); for (const w of s.split(" ").filter(Boolean)) { const m = w.match(/^([MLTIKND])(-?\d+)?$/); d[ORDER.indexOf(m[1])] += +(m[2] || 1); } return d; };
  const eqd = (a, b) => a.every((x, i) => x === b[i]), nameOf = d => (NAMES.find(([v]) => eqd(vec(v), d)) || [])[1] || "";
  function base(w) { // 1 つの単位の名前
    if (Object.hasOwn(ALIAS, w)) w = ALIAS[w]; if (Object.hasOwn(BASE, w)) return { d: vec(BASE[w][0]), k: BASE[w][1] };
    const p = w[0], r = w.slice(1).replace(/^l$/, "L"); return Object.hasOwn(PRE, p) && PREOK.includes(r) ? { d: vec(BASE[r][0]), k: PRE[p] * BASE[r][1] } : null;
  }
  function unit(src) { // 読めなければ null
    const t = tidy(src).replace(/\s*([/^()])\s*/g, "$1").replace(/\s+|\*|×/g, "·"); let i = 0;
    const word = () => { const m = t.slice(i).match(/^(?:°C|[^\d\s·/^()+\-.]+)/); if (!m) return null; i += m[0].length; return base(m[0]); };
    const power = u => { const m = t.slice(i).match(/^\^?(?:\((-?\d)\)|(-?\d))/); if (!u || !m) return u; i += m[0].length; const n = +(m[1] ?? m[2]); return { d: u.d.map(x => x * n), k: u.k ** n }; };
    const atom = () => { if (t[i] !== "(") return power(word()); i++; const u = prod(); if (t[i] !== ")") return null; i++; return power(u); };
    const join = (a, b, s) => a && b && { d: a.d.map((x, j) => x + s * b.d[j]), k: a.k * b.k ** s };
    const prod = () => { let u = atom(); while (u && i < t.length && t[i] !== ")") { const o = t[i]; if (o === "/" || o === "·") i++; u = join(u, atom(), o === "/" ? -1 : 1); } return u; };
    const u = t ? prod() : null; return u && i === t.length ? u : null;
  }

  /* ── 文字の揺れをそろえる ── */
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", sup = s => [...s].map(c => c === "⁻" ? "-" : c === "⁺" ? "" : SUP.indexOf(c)).join("");
  const tidy = s => String(s ?? "").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, m => `^(${sup(m)})`).normalize("NFKC").replace(/[−–—‐‑‒―]|ー(?=\s*\d)/g, "-").replace(/[✕✖╳]/g, "×").replace(/[・⋅∙•]/g, "·").replace(/[＾ˆ]/g, "^").replace(/µ/g, "μ").replace(/Ω/g, "Ω").replace(/[{〔【\[]/g, "(").replace(/[}〕】\]]/g, ")").replace(/\\(?:times|cdot)/g, "×").replace(/[$\\]/g, "").trim();

  /* ── 数を読む。{ v, min, max, rest } か { ask }。min, max は有効数字のけた数。整数の終わりの 0 は、あいまいなので幅をもたせる ── */
  const ASK = { empty: "答えを入力してください。", num: "数が読み取れません。37 や 1.8×10^-5 の形で入力してください。", pow: "10 の何乗か読み取れません。1.8×10^-5 のように、^ をつけて入力してください。", int: "10 の指数は整数で入力してください。", comma: "コンマの使い方が読み取れません。小数点は . で入力してください。", frac: "分数や計算式は読めません。計算して、小数か 1.8×10^-5 の形で入力してください。", man: "「万」や「千」は使わずに、1.2×10^4 のように入力してください。", many: "答えは 1 つだけ入力してください。", unit: "単位が読み取れません。", ten: "10e5 は 10×10^5 と読みます。10 の 5 乗は 10^5 か 1e5 と入力してください。" };
  const digits = s => { const t = s.replace(/^[+-]/, "").replace(/^[0.]+/, ""), n = t.replace(".", "").length; return s.includes(".") ? [n, n] : [t.replace(/0+$/, "").length, n]; };
  function read(input) {
    let s = tidy(input); if (!s) return { ask: ASK.empty };
    s = s.split(/[=≒≈≃]/).pop().replace(/^(?:答え?は?|約|およそ|ほぼ)\s*[::]?\s*/, "").trim(); if (!s) return { ask: ASK.num };
    if (s[0] === "(") { let d = 0, i = 0; do d += s[i] === "(" ? 1 : s[i] === ")" ? -1 : 0; while (d && ++i < s.length); if (!d) s = (s.slice(1, i) + s.slice(i + 1)).trim(); } // 全体や数だけを囲むかっこ
    if (/[、;]|\d\s*(?:か|または|or)\s*\d/.test(s)) return { ask: ASK.many }; if (/^[+-]?[\d.,]+\s*[万千億]/.test(s)) return { ask: ASK.man };
    const EXP = /^\s*(?:\^|\*\*)\s*(?:\(\s*([+-]?\d+)\s*\)|([+-]?\d+))(?!\d|\.\d)/; let m, v, min, max;
    if ((m = s.match(/^([+-]?)\s*10(?=\s*(?:\^|\*\*))/))) { const e = s.slice(m[0].length).match(EXP); if (!e) return { ask: ASK.int }; v = (m[1] === "-" ? -1 : 1) * 10 ** +(e[1] ?? e[2]); min = 1; max = 99; s = s.slice(m[0].length + e[0].length); } // 10^-5 だけ
    else {
      m = s.match(/^([+-]?)\s*(\d{1,3}(?:[ ,]\d{3})+(?![\d])(?:\.\d+)?|\d+(?:\.\d*)?|\.\d+)/); if (!m) return { ask: ASK.num }; const w = m[2].replace(/[ ,]/g, ""); s = s.slice(m[0].length);
      if (/^,\s*\d/.test(s)) return { ask: ASK.comma }; if (/^\s*[/÷+\-]\s*\d/.test(s)) return { ask: ASK.frac }; if (/^[\d.]/.test(s.trim())) return { ask: ASK.num };
      v = +w; [min, max] = digits(w); if (m[1] === "-") v = -v; let e;
      if ((e = s.match(/^\s*[eE]\s*([+-]?\d+)(\.\d)?/))) { if (e[2]) return { ask: ASK.int }; v = +(v + "e" + +e[1]); s = s.slice(e[0].length); }
      else if ((e = s.match(/^\s*[×xX*·]\s*(?=\d)/))) {
        s = s.slice(e[0].length); if (!/^10(?!\.)/.test(s)) return { ask: ASK.frac }; s = s.slice(2);
        if (/^[eE]/.test(s)) return { ask: ASK.ten }; const p = s.match(EXP);
        if (p) { v = +(v + "e" + +(p[1] ?? p[2])); s = s.slice(p[0].length); } else if (/^\s*(?:\^|\*\*)/.test(s)) return { ask: ASK.int }; else if (/^\s*[+-]?\s*\d/.test(s)) return { ask: ASK.pow }; else v *= 10; // 「3.7×10 L」は 10^1
      } else if (/^\s*(?:\^|\*\*)/.test(s)) return { ask: ASK.pow };
      if (/^\s*[×xX*·^/+\-]\s*\(?[+-]?\d/.test(s) || /^\s*[eE]\s*[+-]?\d/.test(s)) return { ask: ASK.pow };
    }
    s = s.trim().replace(/^\((.*)\)$/, (a, b) => /^[^()]*$/.test(b) ? b.trim() : a).replace(/です$|[.。]$/, "").trim(); if (/^\d/.test(s)) return { ask: ASK.num };
    return Number.isFinite(v) ? { v, min, max, rest: s } : { ask: ASK.num };
  }

  /* ── 値を比べる ── */
  const cut = (x, n) => x ? +x.toPrecision(n) : 0, same = (a, b) => Math.abs(a - b) <= 1e-9 * Math.abs(b);
  /* 入力 r（けた数つき）が E と合うか。返り値は ok / long / zeros / round / sig / "" */
  function fit(v, r, E, sig, tol) {
    if (!E) return v === 0 ? "ok" : ""; const near = Math.abs(v - E) <= tol * Math.abs(E) * (1 + 1e-9); if (!sig) return near ? "ok" : "";
    const R = cut(E, sig), ulp = 10 ** (Math.floor(Math.log10(Math.abs(R)) + 1e-12) - sig + 1);
    if (r.max >= sig) { if (same(v, R)) return r.min >= sig || r.max === sig && ulp === 1 ? "ok" : "zeros"; if (r.max > sig && Math.abs(v - E) <= ulp * .5 * (1 + 1e-9)) return "long"; if (near) return "round"; }
    if (r.min < sig) for (let n = Math.max(1, r.min); n < sig && n <= r.max; n++) if (same(v, cut(E, n))) return "sig"; return "";
  }
  const HIT = new Set(["ok", "long", "zeros", "round"]);

  /* ── 答えの表示 ── */
  const tex = (v, sig = 3, u = "") => { const n = cut(v, sig), e = n ? Math.floor(Math.log10(Math.abs(n)) + 1e-12) : 0, plain = e >= -2 && e < sig, s = plain ? n.toFixed(Math.max(0, sig - 1 - e)) : (n / 10 ** e).toFixed(sig - 1) + `\\times10^{${e}}`; return s + (u ? `\\ \\mathrm{${u.replace("%", "\\%").replace(/\s+/g, "\\,").replace(/·/g, "\\cdot ")}}` : ""); };

  /* 単位の 10 の累乗。[指数, 残りの単位] か null */
  const ten = u => { const m = tidy(u).match(/^×\s*10\^\(?(-?\d+)\)?\s*(.+)$/); return m && [+m[1], m[2]]; };
  /* 書いてあるままの値を先に見る。合わず、書かれた誤答にも当たらないときだけ、全部まで入れた答えとして見る */
  function judge(input, g) {
    const a = judge1(input, g), T = ten(g.unit); if (!T || a.ok || ["trap", "sig"].includes(a.kind)) return a;
    const k = 10 ** T[0], b = judge1(input, { ...g, unit: T[1], ans: g.ans * k, traps: (g.traps || []).map(t => [t[0] * k, ...t.slice(1)]) }), wrote = /10\s*(?:\^|\*\*)|\d\s*[eE]\s*[-+]?\d/.test(tidy(input));
    return b.ok || ["trap", "sig"].includes(b.kind) || a.kind === "read" && b.kind !== "read" && wrote ? { ...b, u: T[1] } : a;
  }
  function judge1(input, g) {
    const tol = g.tol ?? .02, sig = g.sig || 0, c = g.c ?? null, out = (ok, kind, msg = "", k = null) => ({ ok, msg, c: ok === false ? k : null, kind }), r = read(input); if (r.ask) return out(null, "read", r.ask);
    const want = g.unit ? unit(g.unit) : null, U = tidy(r.rest).replace(/\s+/g, ""), got = r.rest ? unit(r.rest) : null, show = "$" + tex(g.ans, sig || 3) + "$", need = sig ? `有効数字 ${sig} けた` : "";
    /* 単位：none（なし）/ same（同じ種類）/ other（種類が違う）/ odd（読めない） */
    let st = "none", k = 1; if (r.rest && g.unit) { if (U === tidy(g.unit).replace(/\s+/g, "")) st = "same"; else if (!got || !want) st = "odd"; else if (eqd(got.d, want.d)) { st = "same"; k = got.k / want.k; } else st = "other"; }
    if (st === "odd") return out(null, "read", ASK.unit + (/^mpa$/.test(U) ? "mPa と MPa は大文字と小文字で区別します。" : `${g.unit} を使って入力してください。`));
    if (!g.unit && r.rest && !got) return out(null, "read", "数のあとの「" + r.rest.slice(0, 12) + "」が読み取れません。数だけを入力してください。");
    const v = same(k, 1) ? r.v : r.v * k, f = fit(v, r, g.ans, sig, tol), bare = fit(r.v, r, g.ans, sig, tol);
    if (st === "other") {
      const t = trap(r.v, r, g, sig, tol), a = nameOf(got.d), b = nameOf(want.d), say = a && b ? `${r.rest} は${a}の単位です。ここで答えるのは${b}（${g.unit}）です。` : `単位が違います。答えの単位は ${g.unit} です。`;
      return t && !HIT.has(bare) ? out(false, "trap", t[1], t[2] ?? null) : out(false, "unit", (HIT.has(bare) ? "数は合っていますが、単位が違います。" : "") + say, c);
    }
    if (HIT.has(f)) {
      if (st === "none" && g.unit && g.needUnit) return out(null, "nounit", `数は合っています。単位（${g.unit}）をつけて答えましょう。`);
      if (!same(k, 1)) return out(true, "conv", `正しい値です。${g.unit} に直すと ${show} です。`);
      return out(true, f, { ok: "", long: `正しい値です。${need}にそろえると ${show} です。`, zeros: `正しい値です。${need}だとわかるように、${show} と書きます。`, round: `${show} との差は、途中の丸めによるものです。途中の計算は、求めるけたより 1 けた多く残しましょう。` }[f]);
    }
    if (f === "sig") return out(null, "sig", `値はほぼ合っています。${need}で答えましょう。${st === "none" && g.unit && g.needUnit ? `単位（${g.unit}）もつけます。` : ""}`);
    if (st === "same" && !same(k, 1) && (HIT.has(bare) || bare === "sig")) { const p = Math.round(Math.log10(k)); return out(false, "unit", `数は合っていますが、単位が違います。1 ${r.rest} は ${same(k, 10 ** p) ? `$10^{${p}}$` : +k.toPrecision(3)} ${g.unit} です。`, c); }
    const t = trap(v, r, g, sig, tol); if (t) return out(false, "trap", t[1], t[2] ?? null);
    if (fit(-v, r, g.ans, sig, tol)) return out(false, "sign", "大きさは合っていますが、符号が逆です。増えた量か減った量か、向きを確かめましょう。", c);
    if (v && g.ans && v / g.ans > 0) {
      const p = Math.round(Math.log10(v / g.ans)), e = Math.floor(Math.log10(Math.abs(cut(g.ans, sig || 3))) + 1e-12);
      if (p && Math.abs(p) <= 40 && fit(v / 10 ** p, r, g.ans, sig, tol)) {
        if (Math.abs(e) > 1 && p === -2 * e) return out(false, "expsign", "数字の並びは合っていますが、10 の指数の符号が逆です。$10^{-5}$ は $0.00001$、$10^5$ は $100000$ です。", c);
        const how = p > 0 ? "大きい" : "小さい"; return out(false, "pow", Math.abs(p) === 1 ? `数字の並びは合っていますが、けたが 1 つ違います（10 倍${how}）。10 の累乗のかけ算と割り算を確かめましょう。` : `数字の並びは合っていますが、けたが ${Math.abs(p)} つ違います（$10^{${Math.abs(p)}}$ 倍${how}）。${Math.abs(p) === 3 ? "L と mL、kPa と Pa のような単位の直し忘れがないか確かめましょう。" : "10 の累乗の計算を確かめましょう。"}`, c);
      }
    }
    return out(false, "none");
  }
  /* 誤答のうち、入力にいちばん近いもの */
  function trap(v, r, g, sig, tol) { const L = (g.traps || []).filter(t => fit(v, r, t[0], sig, tol)); return L.sort((a, b) => Math.abs(v - a[0]) - Math.abs(v - b[0]))[0] || null; }
  return { judge, read, unit, tex };
})();
if (typeof module !== "undefined") module.exports = NUM;
