/* 入力された数式を値にする小さな計算機。17π/54, √3/4, e^(1/e), (1+2(-1/2)^n)/6 などを読む */
const Expr = (() => {
  /* 上つきの字を ^ の形に直す。NFKC にかけると ² が 2 になってしまうので、必ずその前に通す */
  const flat = s => String(s).replace(/[⁰¹²³⁴-⁹⁺⁻⁽⁾ⁿˣᵃᵇᵏᵐᵖᵗ]+/g, t => { const u = t.normalize("NFKC").replace(/−/g, "-"); return u.length > 1 ? "^(" + u + ")" : "^" + u; });
  const TIMES = /[×✕·⋅∙•∗・]/g, dots = (s, vars = []) => vars.includes("x") ? s : s.replace(/(\d)\s*x\s*(?=\d)/gi, "$1*"); /* 掛け算の記号。文字の x を使わない問では、数と数の間の x も掛け算と読む */
  /* 打った文字を、計算機が読む形にそろえる。画面に出す式（michi/page.js の texOf）も、これを通す */
  const norm = (src, vars) => dots(flat(src).normalize("NFKC").replace(/[−–—ー]/g, "-").replace(TIMES, "*"), vars).replace(/÷/g, "/")
    .replace(/[{[]/g, "(").replace(/[}\]]/g, ")").replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/\s+/g, "").replace(/\*\*/g, "^")
    .replace(/^[a-z](_?\d)?=/i, "").replace(/([\d)])(個|通り|回|本|人|枚|組|倍|つ)$/, "$1"); /* 「a=3」の頭と、「5個」「12通り」の終わりは読み飛ばす */
  function tokens(src, vars) {
    if (/\d\s+[\d.]/.test(src)) throw new Error("数と数のあいだに記号がありません");
    let s = norm(src, vars);
    const out = [];
    while (s) {
      let m;
      if ((m = s.match(/^\d+(\.\d+)?/))) out.push({ n: parseFloat(m[0]) });
      else if ((m = s.match(/^(sqrt|pi)/))) out.push({ id: m[0] });
      else if ((m = s.match(/^[a-z]/i))) {
        const v = m[0];
        if (v !== "e" && !vars.includes(v)) throw new Error("文字 " + v + " は使えません");
        out.push({ id: v });
      }
      else if ((m = s.match(/^[-+*/^()]/))) out.push({ op: m[0] });
      else throw new Error("「" + s[0] + "」は読めません");
      s = s.slice(m[0].length);
    }
    return out;
  }
  function parse(src, vars = []) {
    const t = tokens(src, vars); let i = 0;
    const op = c => t[i] && t[i].op === c;
    const starts = () => t[i] && (t[i].n !== undefined || t[i].id || t[i].op === "(");
    function sum() { let a = prod(); while (op("+") || op("-")) { const o = t[i++].op, x = a, b = prod(); a = o === "+" ? v => x(v) + b(v) : v => x(v) - b(v); } return a; }
    function prod() {
      let a = unary();
      for (;;) {
        const x = a;
        if (op("*")) { i++; const b = unary(); a = v => x(v) * b(v); }
        else if (op("/")) { i++; const b = unary(); a = v => x(v) / b(v); }
        else if (starts()) { const b = pow(); a = v => x(v) * b(v); }
        else return a;
      }
    }
    function unary() { if (op("-")) { i++; const a = unary(); return v => -a(v); } if (op("+")) { i++; return unary(); } return pow(); }
    function pow() { const a = atom(); if (op("^")) { i++; const b = unary(); return v => Math.pow(a(v), b(v)); } return a; }
    function atom() {
      const k = t[i++];
      if (!k) throw new Error("式が途中で終わっています");
      if (k.n !== undefined) return () => k.n;
      if (k.id === "pi") return () => Math.PI;
      if (k.id === "e") return () => Math.E;
      if (k.id === "sqrt") { const a = atom(); return v => Math.sqrt(a(v)); }
      if (k.id) return v => v[k.id];
      if (k.op === "(") { const a = sum(); if (!op(")")) throw new Error("かっこが閉じていません"); i++; return a; }
      throw new Error("式の形を確かめてください");
    }
    if (!t.length) throw new Error("答えを入力してください");
    const f = sum(); if (i < t.length) throw new Error("式の形を確かめてください");
    return f;
  }
  const PTS = [{ n: 2, p: .3 }, { n: 3, p: .7 }, { n: 5, p: .45 }, { n: 8, p: .9 }];
  const near = (a, b) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
  function same(a, b, vars = []) {
    const f = parse(a, vars), g = parse(b, vars);
    if (vars.every(x => x === "n" || x === "p")) return (vars.length ? PTS : [{}]).every(v => near(f(v), g(v)));
    /* x や a などの文字は、ばらばらの正の値で比べる。根号の中が負になるなど、答えの値が決まらない点は飛ばす */
    const pts = [.37, .81, 1.43, 2.29, 3.71, 5.17].map((s, i) => Object.fromEntries(vars.map((x, j) => [x, s * (1 + j * (i % 2 ? .618 : -.271))]))).filter(v => Number.isFinite(g(v)));
    return pts.length > 1 && pts.every(v => near(f(v), g(v)));
  }
  /* 答えが配列なら、順序を問わない値の集合として比べる */
  function match(input, ans, vars = []) {
    if (!Array.isArray(ans)) {
      const one = flat(input).normalize("NFKC").replace(/(^|[^\d.,])(\d{1,3}(?:,\d{3})+)(?![\d,])/g, (_, h, n) => h + n.replace(/,/g, "")); /* 「2,240」は、けたの区切り */
      if (/[,、]/.test(one)) return false; return same(one, ans, vars);
    }
    const parts = input.split(/[,、，\s]+/).map(s => s.replace(/^[a-z]=/i, "")).filter(Boolean);
    const vals = [...new Set(parts.map(x => parse(x, vars)({})))].sort((a, b) => a - b);
    const want = ans.map(x => parse(x, vars)({})).sort((a, b) => a - b);
    return vals.length === want.length && vals.every((v, i) => near(v, want[i]));
  }
  /* 「n^2/4(n-1)」のように、分母のかっこを省いた入力かどうか */
  function looseDenominator(input, ans, vars = []) {
    if (Array.isArray(ans)) return false;
    const fixed = flat(input).normalize("NFKC").replace(/\s+/g, "").replace(/\/(\d+)(\([^()]*\)|[a-zπ√])/g, "/($1$2)");
    try { return fixed !== input && match(fixed, ans, vars); } catch { return false; }
  }
  /* 「9x2」のように、文字のすぐ後ろに打った数字を指数と読み直す。fits（読み直した式が正解かを返す関数）が真なら、打ち方の案内を返す。合わなければ空の文字 */
  function powerHint(input, fits) {
    const src = flat(input).normalize("NFKC"), ok = s => { try { return fits(s); } catch { return false; } };
    /* 「sin2θ」は sin(2θ) と読む。数字を 2 乗などと読み直すのは、それで正解になるときだけ */
    const letters = s => { let say = ""; s = s.replace(/^\s*[a-z]_?\d?\s*=|sqrt|sin|cos|tan|exp|log|pi|([a-zα-ω])(\d+)/gi, (t, v, n) => { if (!v) return t; say ||= `${v} の ${n} 乗は ${v}^${n} と打ちます。`; return `${v}^${n}`; }); return [s, say]; };
    const waves = s => { let say = ""; s = s.replace(/(sin|cos|tan|log)([2-9])(?![\d.°])(\s*)(\([^()]*\)|[θφϕαβ](?:_?\d|')?|(?:(?!sin|cos|tan|log|sqrt|exp)[a-zα-ωΑ-Ω](?:_\d|')?)+)/gi, (t, f, n, _, a) => { say ||= `${f}${a[0] === "(" ? "" : " "}${a} の ${n} 乗は ${f}^${n}${a} と打ちます。`; return `${f}^${n}${a}`; }); return [s, say]; };
    const A = letters(src), B = waves(src), C = waves(A[0]); for (const [s, say] of [A, B, [C[0], C[1] && A[1] + C[1]]]) if (say && ok(s)) return say; return "";
  }
  /* 打った式を、1 行の文字のまま見やすくする。√ と π に直し、省いても読みちがえない * だけを省く */
  function pretty(src) {
    const T = dots(String(src).replace(/\*\*/g, "^").replace(TIMES, "*"), ["x"]).replace(/(\d)\s*x\s*(?=10\^)/gi, "$1*").match(/\d+(?:\.\d+)?|sqrt|pi|\s+|[\s\S]/g) || [], S = { pi: "π", sqrt: "√" }, bare = /[/^√]/; let out = "";
    /* 左の部分のすぐ前が /、^、√ なら、省くと「1/(2n)」「√(2n)」とも読めるので、記号を残す */
    const before = i => { if (T[i] !== ")") return T[i - 1]; let d = 0; for (; i >= 0; i--) { d += T[i] === ")" ? 1 : T[i] === "(" ? -1 : 0; if (!d) break; } return T[i - 1]; };
    T.forEach((t, i) => {
      if (t === "sqrt" && T[i + 1] === "(" && T[i + 3] === ")" && /^(\d|[a-z]$|pi$)/i.test(T[i + 2])) { out += "√" + (S[T[i + 2]] || T[i + 2]); T[i + 1] = T[i + 2] = T[i + 3] = ""; T[i] = "√" + "1"; return; }
      if (t !== "*") { out += S[t] || t; return; }
      const a = T.slice(0, i).findLastIndex(x => x.trim()), r = T.slice(i + 1).find(x => x.trim()) || "", l = T[a] || "", prev = before(a) || "";
      if (/^\d/.test(r)) out += /\./.test(l + r) || r === "10" && T.slice(i + 1).join("").trim().startsWith("10^") ? "×" : "·";
      else out += /^√/.test(l) && !/^(sqrt|\()/.test(r) || bare.test(S[prev] || prev) || !/^(sqrt|pi|[(√πa-z])/i.test(r) ? "·" : "";
    });
    return out;
  }
  return { parse, same, match, looseDenominator, powerHint, flat, norm, pretty };
})();
if (typeof module !== "undefined") module.exports = Expr;
