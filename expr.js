/* 入力された数式を値にする小さな計算機。17π/54, √3/4, e^(1/e), (1+2(-1/2)^n)/6 などを読む */
const Expr = (() => {
  /* 上つきの字を ^ の形に直す。NFKC にかけると ² が 2 になってしまうので、必ずその前に通す */
  const flat = s => String(s).replace(/[⁰¹²³⁴-⁹⁺⁻⁽⁾ⁿˣᵃᵇᵏᵐᵖᵗ]+/g, t => { const u = t.normalize("NFKC").replace(/−/g, "-"); return u.length > 1 ? "^(" + u + ")" : "^" + u; });
  function tokens(src, vars) {
    if (/\d\s+[\d.]/.test(src)) throw new Error("数と数のあいだに記号がありません");
    let s = flat(src).normalize("NFKC").replace(/[−–—ー]/g, "-").replace(/[×・]/g, "*").replace(/÷/g, "/")
      .replace(/[{[]/g, "(").replace(/[}\]]/g, ")").replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/\s+/g, "").replace(/\*\*/g, "^")
      .replace(/^[a-z](_?\d)?=/i, "").replace(/([\d)])(個|通り|回|本|人|枚|組|倍|つ)$/, "$1"); /* 「a=3」の頭と、「5個」「12通り」の終わりは読み飛ばす */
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
  return { parse, same, match, looseDenominator, flat };
})();
if (typeof module !== "undefined") module.exports = Expr;
