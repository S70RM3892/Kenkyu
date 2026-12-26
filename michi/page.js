/* 単元の道の画面。michiPage(main, 教科の id, 引数) を呼ぶと main に描く。引数は #m-<教科id>- の後ろ：
   なし = 単元の地図、<単元id> = 単元の入口とまとめ、<単元id>-<段>（-番号）= その段。番号は 1 から（hajime-2 は 2 つ目の節、kyote-1 は 1 つ目の大問）、<通しのid>（-番号）= 共通テストの通し。
   データは MICHI.list（形は tools/BRIEF-michi.md）。app.js の $, h, mark, seeded, cleanup と expr.js を使う（呼ばれるのは app.js を読んだ後）。
   データの文字は、すべて文字のまま DOM に入れる。HTML として読むのは KaTeX が数式を描くときだけ。
   記録は localStorage の kyodai-michi だけに書く。ほかの教科の記録は、二次の問題の済み具合を見るために読むだけ：
   { v: 1, view: "h"（縦書きの本文を横書きで読む）, u: { "<教科>.<単元>": {
       t: 最後に触れた時刻,
       q: { <問の名前>: { h: 問の文の印, a: [答え, …], ok: 1 正解した, sk: 1 説明を見た } },   名前は h0（節の確かめ）, b0（基礎）, n0（橋）, k<大問id>.0（共テ形式を 1 問ずつ）
       ex: { <節>: 例題を何行まで開いたか }, b, n: { set: [この回に解く問], i: いま何番目か, r: 何回目か, fin: 1 度は最後まで解いた },
       k: { <大問id>: { h, st: "on" 解いている・"fin" 採点した, m: "all"・"each", a: { 設問: 答え }, ms: かかった時間, at: 時計が動いているときの最後の時刻, log: [{ t, ms, ok, n, m }] } } } } }
   問の文を直すと印 h が変わり、その問の古い答えは使わない */
const michiPage = (() => {
  const KEY = "kyodai-michi", SITE = " — 石段", NAMES = { sugaku: "数学", eigo: "英語", butsuri: "物理", kagaku: "化学", kokugo: "国語" };
  const DAN = { hajime: "はじめて", kiso: "基礎", kyote: "共テ形式", niji: "二次" }, DANS = Object.keys(DAN), dans = u => DANS.filter(d => d !== "niji" || u.niji), /* niji のない単元は、二次の段なしの 3 段 */ KANA = [..."アイウエオカキク"];
  const own = (o, k) => typeof k === "string" && o != null && Object.hasOwn(o, k), obj = x => x && typeof x === "object" && !Array.isArray(x) ? x : {}, arr = x => Array.isArray(x) ? x : [], str = x => typeof x === "string" ? x : "";
  const all = (...k) => k.flat(Infinity).filter(x => x != null && x !== false && x !== ""), el = (tag, a, ...kids) => h(tag, typeof a === "string" ? { class: a || null } : a, all(kids));
  const later = f => { if (typeof cleanup !== "undefined") cleanup.push(f); }, nk = s => String(s).normalize("NFKC"), calm = matchMedia("(prefers-reduced-motion: reduce)"), narrow = matchMedia("(max-width: 960px)");
  const units = sub => arr(typeof MICHI === "undefined" ? [] : MICHI.list).filter(u => u && u.sub === sub && u.id && arr(u.lesson).length && arr(u.basic).length).sort((a, b) => a.order - b.order);

  /* ── 記録 ── */
  let mem = null, stored = true;
  function read() {
    let o = mem; if (stored) try { o = JSON.parse(localStorage.getItem(KEY) || "null"); } catch { /* 読めない記録は使わない */ }
    o = obj(o); return { v: 1, view: o.view === "h" ? "h" : "v", u: { ...obj(o.u) } };
  }
  const write = s => { mem = s; try { localStorage.setItem(KEY, JSON.stringify(s)); stored = true; } catch { stored = false; } };
  const rec = (s, u) => { const r = obj(s.u[u.sub + "." + u.id]); return { t: r.t > 0 ? r.t : 0, q: { ...obj(r.q) }, ex: { ...obj(r.ex) }, b: { ...obj(r.b) }, n: { ...obj(r.n) }, k: { ...obj(r.k) } }; };
  let naosu = false; /* まちがい直しで節を開いている間。最後に触れた時刻を進めず、「続き」に数えない */
  const look = u => rec(read(), u), edit = (u, fn) => { const s = read(), r = rec(s, u); fn(r); if (!naosu) r.t = Date.now(); s.u[u.sub + "." + u.id] = r; write(s); return r; };

  /* 問の文の印と、1 問の記録 */
  const hash = s => { let x = 7; for (const c of s) x = (x * 31 + c.codePointAt(0)) >>> 0; return x.toString(36); }, SIG = new WeakMap();
  const sig = g => { if (!SIG.has(g)) SIG.set(g, hash(JSON.stringify([g.type, g.q, g.ans, arr(g.opts).map(o => [o.t, !!o.ok]), g.items, ...(g.sets ? [arr(g.sets).map(s => [s.for, arr(s.opts).map(o => o?.draw ? o.t : o)])] : [])]))); return SIG.get(g); };
  const valid = (g, a) => { try { return own(KIND, g.type) && KIND[g.type].valid(g, a); } catch { return false; } };
  const one = (r, k, g) => { const x = obj(r.q[k]); return x.h === sig(g) ? { a: arr(x.a).filter(v => valid(g, v)), ok: !!x.ok, sk: !!x.sk } : { a: [], ok: false, sk: false }; };
  const fin = z => z.ok || z.sk, clean = z => z.ok && !z.sk && z.a.length < 2;
  const store = (u, k, g) => ({
    get: () => one(look(u), k, g), clear: () => edit(u, r => { delete r.q[k]; }), skip: () => edit(u, r => { const z = one(r, k, g); r.q[k] = { h: sig(g), a: z.a, sk: 1 }; }),
    put: (a, ok) => edit(u, r => { const z = one(r, k, g); r.q[k] = { h: sig(g), a: [...z.a, a].slice(-12), ...(ok ? { ok: 1 } : {}), ...(z.sk ? { sk: 1 } : {}) }; })
  });

  /* 共テ形式の大問の記録 */
  const bigSig = k => hash(arr(k.qs).map(sig).join()), big = (r, k) => { const x = obj(r.k[k.id]), ok = x.h === bigSig(k); return { h: bigSig(k), st: ok && (x.st === "on" || x.st === "fin") ? x.st : "", m: x.m === "each" ? "each" : "all", a: ok ? { ...obj(x.a) } : {}, ms: ok && x.ms > 0 ? x.ms : 0, at: ok && x.at > 0 ? x.at : 0, off: ok && !!x.off, run: x.run > 0 ? x.run : 0, log: ok ? arr(x.log).filter(e => e && e.t > 0) : [] }; };

  /* ── 二次の問題へのつながり ── この版にない問題は出さない。済み具合は 0 まだ・1 途中・2 解き終えた。答案を書いて模範と見比べた題（mita）も 2 に数える */
  /* 題の並び。一覧の分け方と同じ */
  const rows = sub => (sub === "sugaku" ? [typeof PROBLEMS === "undefined" ? [] : PROBLEMS] : sub === "eigo" ? (typeof EIGO === "undefined" ? [] : [arr(EIGO.wayaku), [...arr(EIGO.waei), ...arr(EIGO.jiyu)], arr(EIGO.setsumei)]) : sub === "butsuri" ? [typeof PPROBLEMS === "undefined" ? [] : arr(PPROBLEMS)] : arr(typeof KYOKA === "undefined" ? [] : KYOKA.list).filter(k => k.id === sub).map(k => arr(k.problems)));
  /* t は最後に触れた時刻、on はいまの回が途中か */
  function probs(u, ids = arr(u.niji?.ids)) {
    const LV = ["", "基本", "標準", "やや難"], meta = (...x) => all(x).join("・");
    if (u.sub === "sugaku") return ids.flatMap(id => {
      if (typeof PB === "undefined" || !own(PB, id)) return []; const p = PB[id]; let st = 0, on = false, t = 0, mita = false;
      try { const c = mitaAt(p), z = finished(id) || Store.run(id) > 0; mita = c > 0 && !z; on = !finished(id) && !mita && stagesOf(p).some(s => evs(id, s).length); st = z || mita ? 2 : on ? 1 : 0; t = Math.max(0, c, ...Store.S.log.filter(e => e.p === id).map(e => e.t)); } catch { /* 記録が読めなければ、まだとして出す */ }
      return [{ id, href: "#p-" + id, title: p.title, meta: meta(p.field, p.min && p.min + " 分", LV[p.lv]), st, on, t, mita }];
    });
    const P = rows(u.sub).flat();
    let s = {}; try { s = obj(JSON.parse(localStorage.getItem("kyodai-" + u.sub) || "null")); } catch { /* 記録が読めなければ、まだとして出す */ }
    return ids.flatMap(id => {
      const p = P.find(p => p.id === id); if (!p) return []; const log = arr(s.log).filter(e => e && e.p === id), run = obj(s.runs)[id] > 0 ? obj(s.runs)[id] : 0;
      const keys = p.stages ? p.stages.map((_, i) => "s" + i) : p.paras ? [...arr(p.blanks), ...arr(p.qs)].map((_, i) => "s" + i) : p.calc && p.hole ? [...["plan", "force", "key"].filter(k => p[k]), ...p.calc.map((_, i) => "c" + i), "hole"] : arr(EIGO_STEPS[p.kind] || (u.sub === "eigo" && EIGO_STEPS.wayaku));
      const done = keys.length ? keys.every(k => log.some(e => e.r === run && String(e.s).startsWith(k) && (e.ok || e.a === "skip"))) : own(obj(s.self), id);
      const x = obj(obj(s.self)[id]), c = u.sub === "butsuri" ? +obj(s.draft)["m-" + id] || 0 : x.r === run && Object.keys(obj(x.v)).length ? +x.t || 1 : 0, mita = c > 0 && !done && !run;
      const t = Math.max(0, c, ...log.map(e => +e.t || 0), ...[id, ...arr(p.qs).map(q => id + "-" + q.k)].map(k => +obj(obj(s.self)[k]).t || 0));
      return [{ id, href: `#${u.sub}-${id}`, title: p.title, meta: meta(p.topic || p.field, p.min && p.min + " 分", LV[p.lv]), st: run > 0 || done || mita ? 2 : log.length ? 1 : 0, on: !done && !mita && log.some(e => e.r === run), t, mita }];
    });
  }
  const EIGO_STEPS = { wayaku: ["bone", "link", "mean", "slip"], waei: ["sv", "iikae", "err"], jiyu: ["suji", "tsunagi", "weak"] };

  /* ── 進み具合 ── */
  function state(u, r = look(u)) {
    const sec = u.lesson.map((s, i) => one(r, "h" + i, s.check)), bas = u.basic.map((g, i) => one(r, "b" + i, g)), big_ = arr(u.kyote).map(k => big(r, k)), br = arr(u.niji?.bridge).map((g, i) => one(r, "n" + i, g)), ps = probs(u);
    const hd = sec.filter(fin).length, bd = r.b.fin ? bas.length : bas.filter(fin).length, kd = big_.filter(k => k.log.length).length, nd = r.n.fin ? br.length : br.filter(fin).length, pd = ps.filter(p => p.st === 2).length;
    const miss = bas.flatMap((z, i) => (r.b.fin || fin(z)) && !clean(z) ? [i] : []);
    const S = { hajime: [hd, sec.length], kiso: [bd, bas.length], kyote: [kd, big_.length], niji: [nd + pd, br.length + ps.length] };
    /* 「はじめて」は、第 1 節から見た人と、節の半分を終えた人だけを、始めたと数える。まちがい直しで先の節を開いただけなら、数えない */
    const live = { hajime: r.t > 0 && (fin(sec[0]) || sec[0].a.length > 0 || own(r.ex, "0") || hd * 2 >= sec.length), kiso: bas.some(z => z.a.length), kyote: big_.some(k => k.st), niji: br.some(z => z.a.length) || ps.some(p => p.st) };
    return { r, sec, bas, big: big_, br, ps, miss, dan: Object.fromEntries(DANS.map(d => [d, { d: S[d][0], n: S[d][1], p: S[d][1] ? S[d][0] / S[d][1] : 0, done: S[d][1] > 0 && S[d][0] >= S[d][1], on: live[d] }])), any: sec.some(z => z.a.length) || Object.keys(r.ex).length > 0 || DANS.some(d => live[d] || S[d][0] > 0), /* 二次の題だけでなく、この単元の画面で何かした */ here: live.hajime || ["kiso", "kyote"].some(d => live[d] || S[d][0] > 0) || br.some(z => fin(z) || z.a.length), bridge: nd >= br.length, pd };
  }
  const at = (u, ...x) => "#" + ["m", u.sub, u.id, ...x].join("-");
  /* その単元で次にやること。先の段だけに記録があれば（共テ形式から始めた人など）、手つかずの前の段は後に回す。二次は、小問とつながる問題 1 題までを通ったら次の単元へ進む */
  const step = (u, s = state(u)) => ahead(u, s) || next_(u, s, () => false);
  function ahead(u, s) { const on = d => d === "niji" ? s.br.some(z => fin(z) || z.a.length) : s.dan[d].on || d !== "hajime" && s.dan[d].d > 0, far = DANS.findLastIndex(on); return next_(u, s, d => !on(d) && DANS.indexOf(d) < far); }
  function next_(u, s, off) {
    const D = s.dan, h_ = off("hajime") ? -1 : s.sec.findIndex(z => !fin(z)), b = s.bas.findIndex(z => !fin(z)), un = s.big.filter(k => !k.log.length), k = off("kyote") ? -1 : s.big.indexOf(un.find(k => k.st === "on") || un[0]), p = s.ps.find(p => p.st === 1) || s.ps.find(p => !p.st);
    /* 基礎を終えて共テ形式に入った人には、確かめを残した節より、共テ形式の残りを先に出す */
    if (h_ >= 0 && !(k >= 0 && D.kiso.done && (D.kyote.on || D.kyote.d > 0))) return { dan: "hajime", href: at(u, "hajime", h_ + 1), t: `第 ${h_ + 1} 節　${plain(u.lesson[h_].name)}`, go: D.hajime.on || h_ ? "続ける" : "はじめる" };
    if (!D.kiso.done && !off("kiso")) return { dan: "kiso", href: at(u, "kiso"), t: D.kiso.on ? `基礎の問 ${b + 1}` : `基礎の ${u.basic.length} 問`, go: D.kiso.on ? "続ける" : "基礎を解く" };
    if (k >= 0) return { dan: "kyote", href: at(u, "kyote", k + 1), t: `共テ形式　${plain(u.kyote[k].title)}`, go: s.big[k].st === "on" ? "続きを解く" : `共テ形式の第 ${k + 1} 問を解く` };
    if (!s.bridge) return { dan: "niji", href: at(u, "niji"), t: "二次の前の小問", go: D.niji.on ? "小問を続ける" : "小問を解く" };
    if (p && !s.pd) return { dan: "niji", href: p.href, t: `二次の問題　${plain(p.title)}`, go: p.st ? "続きを解く" : "二次の問題を解く" };
    return null;
  }
  /* はじめての節にまだ手を付けず、二次の題や共テ形式から始めた人に、すすめる物。最後に触れた物が途中ならその続き、終えていれば同じ並びの次の題。
     { u: その題の単元（なければ undefined）, k: 見出し, st: step と同じ形, name: 単元がないときの題名 }。当てはまらない人には null */
  function sakini(sub, U, S) {
    if (U.some(u => S.get(u).dan.hajime.on)) return null;
    const u = U.filter(u => S.get(u).here).sort((a, b) => S.get(b).r.t - S.get(a).r.t)[0], R = rows(sub).map(L => probs({ sub }, jun(sub, L).map(p => p.id))), q = R.flat().filter(p => p.t).sort((a, b) => b.t - a.t)[0], wa = (L, x) => { const i = L.indexOf(x); return [...L.slice(i + 1), ...L.slice(0, i)]; };
    if (u && (!q || S.get(u).r.t >= q.t)) {
      const st = ahead(u, S.get(u)), v = !st && wa(U, u).find(v => S.get(v).big.some(k => !k.log.length)); if (st) return { u, k: "続き", st };
      if (v) return { u: v, k: "次の問題", st: next_(v, S.get(v), d => d !== "kyote") };
    }
    const p = q && (q.on ? q : wa(R.find(L => L.includes(q)), q).find(p => p.st < 2)); if (!p) return null;
    const v = U.findLast(u => arr(u.niji?.ids).includes(p.id)); return { u: v, k: p.on ? "続き" : "次の問題", name: p.title, st: { dan: "niji", href: p.href, t: v ? `二次の問題　${plain(p.title)}` : "二次の問題", go: p.on ? "続きを解く" : "二次の問題を解く" } };
  }
  /* 次にすすめる単元。共テ形式にも二次にもまだ手をつけていない人には、基礎まで終えた単元（ato）より、次の単元を先にすすめる */
  function yotei(sub) {
    const U = units(sub), S = new Map(U.map(u => [u, state(u)])), N = new Map(U.map(u => [u, step(u, S.get(u))])), all = U.filter(u => N.get(u)), mada = !U.some(u => { const D = S.get(u).dan; return D.kyote.on || D.kyote.d || D.niji.on || D.niji.d; }), kiso = u => mada && passed(u, S.get(u));
    const saki = [...all].some(u => !kiso(u)) ? all.filter(u => !kiso(u)) : all, now = L => L.filter(u => S.get(u).here).sort((a, b) => S.get(b).r.t - S.get(a).r.t)[0];
    return { U, S, N, last: now(saki), ready: saki.find(u => needs(u).every(x => passed(x, S.get(x)))) || saki[0], ato: saki.length < all.length ? now(all.filter(kiso)) : undefined };
  }
  const passed = (u, s = state(u)) => s.dan.hajime.done && s.dan.kiso.done, needs = u => arr(u.need).map(id => units(u.sub).find(x => x.id === id)).filter(Boolean);

  /* ── 文字の飾り ── $数式$、**太字**、__傍線__、{漢字|かんじ}、[ア]（空欄）、[[構造式]]（書き方は kyoka/kouzou.js）、改行。o.blank(名前) は空欄の中身、o.word は飾りのない部分の差しかえ */
  const TOKEN = /\$([^$]+)\$|\*\*([\s\S]+?)\*\*|__([\s\S]+?)__|\{([^{}|]+)\|([^{}|]+)\}|\[([ア-ン]+)\]|\[\[([^\[\]]+)\]\]|\n/g;
  const KZ = typeof KOUZOU !== "undefined" ? KOUZOU : null, bare_ = t => KZ ? KZ.plain(t) : String(t ?? "");
  const cell = (n, o) => o.blank ? o.blank(n) : { v: [...n], c: "" };
  /* 選ぶ欄に入れた言葉（b.t）を、空欄の中に書けるか。長い文と図は、解答群の番号で出す */
  const NO = [..."⓪①②③④⑤⑥⑦⑧⑨"], brief = t => typeof t === "string" && width(t) <= 12, mono = t => t.match(/^\$([^$]+)\$$/)?.[1], num_ = b => NO[b.i] ?? b.v.join(""), texIn = b => b.t === undefined ? null : brief(b.t) && mono(b.t) || `\\vphantom{\\text{ア}}\\text{${brief(b.t) && !/[\\{}$&#^_%~|*]/.test(b.t) ? b.t : num_(b)}}`;
  function math(t, o = {}) {
    const e = h("span", { class: "mi-math" + (width(t) <= 13 ? " mi-nb" : "") }), s = t.replace(/\[([ア-ン]+)\]/g, (_, n) => { const b = cell(n, o); return `\\htmlClass{mi-bl ${b.c}}{\\boxed{${texIn(b) ?? b.v.map(c => /\d/.test(c) ? c : c === "-" ? "{-}" : `\\text{${c}}`).join("")}}}`; });
    try { katex.render(s, e, { throwOnError: false, strict: "ignore", trust: s !== t }); } catch { e.textContent = t; } return e;
  }
  function bits(text, o = {}) {
    const s = String(text ?? ""), word = typeof Kunten === "undefined" ? o.word || (x => [x]) : x => Kunten.word(x, o.word), out = []; let i = 0;
    for (const m of s.matchAll(TOKEN)) {
      if (m.index > i) out.push(...word(s.slice(i, m.index))); i = m.index + m[0].length;
      if (m[1]) out.push(math(m[1], o)); else if (m[2]) out.push(h("b", {}, ...bits(m[2], o))); else if (m[3]) out.push(h("u", { class: "mi-u" }, ...bits(m[3], o)));
      else if (m[4]) out.push(h("ruby", {}, word(m[4]), h("rp", {}, "（"), h("rt", {}, m[5]), h("rp", {}, "）")));
      else if (m[6]) { const b = cell(m[6], o); out.push(h("span", { class: "mi-bl " + b.c }, ...(b.t === undefined ? [b.v.join("").replace("-", "−")] : brief(b.t) || b.i === undefined ? bits(b.t) : [num_(b)]))); }
      else if (m[7]) out.push(KZ ? h("span", { class: "mi-nb mi-kz" }, KZ.node(m[7])) : m[7]); else out.push(h("br"));
    }
    if (i < s.length) out.push(...word(s.slice(i))); return glue(out);
  }
  /* 折れない箱の前後ではどこでも行が折れるので、続く「、」「。」と、前の「（」を箱と一緒に包む */
  const SHUT = /^[、。，．）」』】？！：；)]+/, OPEN = /[（「『【(]+$/;
  function glue(L) {
    L.forEach((e, i) => {
      if (!e.matches?.(".mi-nb") && !(e.matches?.(".mi-bl") && width(e.textContent) <= 12)) return;
      const at = (j, re) => { const m = typeof L[j] === "string" && L[j].match(re)?.[0] || ""; if (m) L[j] = re === OPEN ? L[j].slice(0, -m.length) : L[j].slice(m.length); return m; };
      const a = at(i - 1, OPEN), z = at(i + 1, SHUT); if (a || z) L[i] = h("span", { class: "mi-nw" }, a, e, z);
    });
    return L;
  }
  const isEn = t => { const s = String(t ?? "").replace(/\$[^$]*\$|\[\[[^\[\]]*\]\]|[\s*_]/g, ""); return s.length > 3 && (s.match(/[A-Za-z]/g) || []).length > s.length * .7; };
  const tx = (tag, cls, t, o) => h(tag, { class: cls || null, lang: o?.en || isEn(t) ? "en" : null }, bits(t, o));
  /* 問いの中の (1) (2) … と、A: B: の会話は、行を分ける。文の途中に出てくる (1) は分けない */
  const PART = /([。．.?？!！」”"])\s*(?=(?:\(\d\)|（\d）))/g, TALK = /\s+(?=[A-D]: )/g;
  const wake = q => { let s = String(q ?? ""); if (/(?:^|[。．.?？!！」”"])\s*(?:\(1\)|（1）)/.test(s) && /(?:\(2\)|（2）)/.test(s)) s = s.replace(PART, "$1\n"); if (/(?:^|\s)A: /.test(s) && /\sB: /.test(s)) s = s.replace(TALK, "\n"); return s.replace(/^\n/, ""); };
  /* 選ぶ言葉がどれも英語なら、短い語も英語の書体にそろえる */
  const enAll = L => ({ en: L.some(isEn) && L.every(t => /^[^\u0080-\uffff$]*[A-Za-z][^\u0080-\uffff$]*$/.test(t)) });
  const plain = t => bare_(t).replace(/\\(?:mathrm|text)\{([^{}]*)\}/g, "$1").replace(/\\times/g, "×").replace(/\{([^{}|]+)\|([^{}|]+)\}/g, "$1").replace(/\*\*|__/g, "").replace(/\$([^$]*)\$/g, "$1");
  /* 表示したときのおおよその文字数。短い選択肢を 2 列に並べるのに使う */
  const width = t => [...String(t).replace(/\[\[([^\[\]]+)\]\]/g, (_, s) => "　".repeat(Math.ceil((KZ?.picture(s)?.w ?? 96) / 16))).replace(/\\(?:d?frac|sqrt|left|right|text|mathrm|,|;)/g, "").replace(/\\[a-z]+/gi, "x").replace(/[{}$^_*]/g, "")].reduce((a, c) => a + (/[\u0000-\u024f]/.test(c) ? .55 : 1), 0);

  /* ── 入力の読み取り ── */
  /* expr.js の書き方の式を TeX にする。計算の順番の決まりは Expr と同じ。先に Expr.parse で読めたものだけに使う */
  function texOf(src, vars = []) {
    const T = Expr.norm(src, vars).match(/\d+(?:\.\d+)?|sqrt|pi|[a-z]|[-+*/^()]/gi) || []; let i = 0;
    const bare = n => n.in ?? n.t, starts = () => T[i] && !/^[-+*/^)]$/.test(T[i]);
    /* 掛け算の記号。数の前では省かない（2.4×10^3 を 2.410^3 にしない）。neg は、記号のすぐ後ろに来る負の数 */
    const times = (l, r) => !/^\{*\d/.test(r) ? " " : /^\{+10\}\^|^\{*\d+\.\d/.test(r) || /\d\.\d+$/.test(l) ? "\\times " : "\\cdot ", neg = t => t[0] === "-" ? `\\left(${t}\\right)` : t;
    const sum = () => { let a = prod(); while (T[i] === "+" || T[i] === "-") { const o = T[i++]; a = { t: a.t + o + neg(prod().t) }; } return a; };
    const prod = () => { let a = unary(); for (;;) { if (T[i] === "*") { i++; const b = unary(); a = { t: a.t + times(a.t, b.t) + neg(b.t) }; } else if (T[i] === "/") { i++; const b = unary(); a = { t: `\\dfrac{${bare(a)}}{${bare(b)}}` }; } else if (starts()) { const b = pow(); a = { t: a.t + times(a.t, b.t) + b.t }; } else return a; } };
    const unary = () => T[i] === "-" ? (i++, { t: "-" + unary().t }) : T[i] === "+" ? (i++, unary()) : pow();
    const pow = () => { const a = atom(); if (T[i] === "^") { i++; const r = /^\\sqrt/.test(a.t) ? `\\left(${a.t}\\right)` : a.t; return { t: `{${r}}^{${bare(unary())}}` }; } return a; };
    const atom = () => { const k = T[i++]; if (k === "sqrt") return { t: `\\sqrt{${bare(atom())}}` }; if (k === "pi") return { t: "\\pi" }; if (k === "(") { const a = sum(); i++; return { t: `\\left(${a.t}\\right)`, in: a.t }; } return { t: k ?? "" }; };
    return sum().t;
  }
  const readable = (v, V) => { try { Expr.parse(v, V); return true; } catch { return false; } };
  const show = (v, V) => readable(String(v), V) ? math(texOf(String(v), V)) : String(v);
  const unitKey = t => nk(Expr.flat(t || "")).replace(/−/g, "-").replace(/[$\s\\{}^()]|mathrm|text|cdot|・|·/g, "").toLowerCase();
  /* 単位が「×10²³ 個」のように 10 の累乗で始まるとき、[指数, 残りの単位]。ほかは null */
  const tenOf = unit => { const m = nk(Expr.flat(unit || "")).match(/^×\s*10\^\(?(-?\d+)\)?\s*(.+)$/); return m && [+m[1], unit.replace(/^×\s*10[⁻⁰¹²³⁴-⁹]+\s*/, "")]; };
  const UNIT = "単位は右に付いています。数だけを入力してください。";
  /* 数の入力。{ v, t: 単位を除いた式, whole: 10 の累乗を除いた単位まで書いたか } か { err } を返す */
  function num(src, unit) {
    let t = nk(Expr.flat(src)).replace(/[−–—‐ー]/g, "-").replace(/,(?=\d{3}(?!\d))/g, "").replace(/[×✕·⋅∙•∗・*x]\s*10\s*\^/gi, "*10^").trim(); const U = unitKey(unit), T = tenOf(unit), w = T && t.match(/^([-+]?[\d.]+(?:\s*\*10\^(?:\([-+]?\d+\)|[-+]?\d+)|e[-+]?\d+)?)\s*(\D.*)$/i), whole = !!w && unitKey(w[2]) === unitKey(T[1]);
    if (whole) t = w[1]; else if (U) { const m = t.match(/^([-+\d.*^()/ ]*?\d\)?)\s*([^\d\s.*^()/+-].*)$/); if (m && unitKey(m[2]) === U) t = m[1]; else if (m && !/^(sqrt|√|pi|π|e[-+]?\d)/i.test(m[2])) return { err: UNIT }; }
    t = t.replace(/(\d)e([-+]?\d+)$/i, "$1*10^($2)"); try { const v = Expr.parse(t, [])({}); if (Number.isFinite(v)) return { v, t, whole }; } catch { /* 下で書き方を案内する */ }
    return { err: "数として読めませんでした。12、-3、5/2、1.8×10^-5 のように入力してください。" };
  }
  const near = (a, b, tol) => Math.abs(a - b) <= (tol || 0) * Math.abs(b) + 1e-9 * (Math.abs(b) || 1);
  /* 数の答えの判定 → { ok, why, full } か { err }。書いたままの値が正解にも誤答にも当たらないときは、単位の 10 の累乗まで入れた答えとして見る（full） */
  function judgeNum(g, a) {
    const r = num(a, g.unit); if (r.err) return r; const T = tenOf(g.unit), w = T && r.v / 10 ** T[0], fit = v => near(v, g.ans, g.tol), trap = v => (g.traps || []).find(t => near(v, t[0], g.tol)), no = (t, full) => ({ ok: false, why: t && String(t[1]), full });
    if (r.whole && !fit(w) && !/\^/.test(r.t)) return { err: UNIT }; if (!r.whole) { if (fit(r.v)) return { ok: true }; const t = trap(r.v); if (t || !T) return no(t); }
    if (fit(w)) return { ok: true, full: true }; const t = w ? trap(w) : null; return no(t?.[0] ? t : undefined, r.whole || !!t?.[0]);
  }
  /* 化学と物理の数の問で、答えと 10 の累乗だけちがうときの言葉。問の文と答えの単位から、直し忘れやすい組だけを挙げる。数えた数の問には出さない */
  const FAM = ["mL cm³ L", "mg g kg", "nm μm mm cm m km", "J kJ", "Pa hPa kPa", "mmol mol", "mA A", "pF μF F", "μC C", "mH H", "ms s", "mV V kV", "Ω kΩ", "W kW", "eV MeV"].map(s => s.split(" "));
  function keta(g, sub, a) {
    if (g.type !== "num" || !/^(kagaku|butsuri)$/.test(sub) || /^(個|種類|組|通り|本|人|枚|回)$/.test(g.unit)) return "";
    const r = num(a, g.unit), k = Math.round(Math.log10(r.v / g.ans)); if (!Number.isFinite(k) || !k || !near(r.v / 10 ** k, g.ans, g.tol)) return "";
    const units = s => nk(Expr.flat(s || "").replace(/\$[^$]*\$/g, m => (m.match(/\\mathrm\{(?:[^{}]|\{[^{}]*\})*\}/g) || []).join(" "))).replace(/cm\^\{?3\}?/g, "cm³").split(/[^A-Za-zμΩ%³]+/), all = units(g.q + " " + (g.unit || "")), vol = all.includes("L") || all.includes("mL"), cm = L => L.map(u => u === "cm³" && !vol ? "cm" : u), U = cm(units(g.unit)), Q = cm(all), kg = sub === "butsuri" && !/(^|[^k])g\/|\/\s*\(?g/.test(g.q);
    const L = FAM.map(F => { const on = F.filter(u => Q.includes(u)), b = F[1] === "g" ? (kg ? "kg" : "g") : F.find(u => u.length === 1 || /^(Pa|mol|eV)$/.test(u)); return on.length > 1 ? `${on[0]} と ${on.at(-1)}` : on.length && ![b, "kg"].includes(on[0]) && !U.includes(on[0]) ? `${on[0]} と ${b}` : ""; }).filter(Boolean); if (Q.includes("%")) L.push("％");
    return `数字の並びは合っています。桁${L.length ? `か単位（${L.join("、")}）` : ""}を見直しましょう。`;
  }
  /* 数を式の文字にする。問の文 q に「有効数字 3 けた」「小数第 2 位まで」とあれば、そのけた数で、終わりの 0 まで出す */
  const figure = (n, q = "") => {
    const s = q.match(/有効数字\s*([1-9])\s*(?:けた|桁)/)?.[1], d = q.match(/小数第\s*([1-9])\s*位まで/)?.[1], fit = (v, t) => !t ? String(v) : /e/.test(t) ? String(+t) : t, a = Math.abs(n);
    if (!a || (a >= 1e-3 && a < 1e6)) { const v = +n.toPrecision(8); return fit(v, s ? v.toPrecision(s) : d && v.toFixed(d)); }
    const [m, e] = n.toExponential().split("e"), v = +(+m).toPrecision(6); return `${fit(v, s && v.toPrecision(s))}\\times10^{${+e}}`;
  };
  const same = s => nk(s).replace(/[‘’´`]/g, "'").replace(/[“”]/g, '"').trim().toLowerCase().replace(/\s+/g, " ").replace(/\s*[.。]$/, "");

  /* 選ぶ欄の解答群。数字の欄なら undefined */
  const setOf = (g, n) => arr(g.sets).find(s => arr(s.for).includes(n));
  /* 分子と分母の両方が空欄の分数があるか。約分できる分数を答えにした問では、約分の案内を出さない */
  function cut(g) {
    const s = String(g.q), arg = i => { let d = 0, j = i; do { d += s[j] === "{" ? 1 : s[j] === "}" ? -1 : 0; j++; } while (d && j < s.length); return [s.slice(i + 1, j - 1), j]; }, gcd = (a, b) => b ? gcd(b, a % b) : a, val = t => { const m = t.match(/^-?\[([ア-ン]+)\]$/); return m && own(g.ans, m[1]) ? Math.abs(+g.ans[m[1]]) : 0; };
    const F = [...s.matchAll(/\\[dt]?frac(?=\{)/g)].map(m => { const [a, j] = arg(m.index + m[0].length); return [a, s[j] === "{" ? arg(j)[0] : ""]; }).filter(f => f.every(t => [...t.matchAll(/\[([ア-ン]+)\]/g)].some(m => !setOf(g, m[1]))));
    return F.length > 0 && F.every(([a, b]) => !val(a) || !val(b) || gcd(val(a), val(b)) === 1);
  }

  /* ── 動かない図 ── { draw, t: 図の説明, cap }。MICHI.zu が読んだ木を、部品ごとに組み立てる（core.js） */
  function still(o) {
    const make = n => { if (typeof n === "string") return n; const e = document.createElementNS("http://www.w3.org/2000/svg", n.tag); for (const k in n.a) e.setAttribute(k, k === "class" ? n.a[k].split(" ").map(c => "z-" + c).join(" ") : n.a[k]); e.append(...n.k.map(make)); return e; };
    try { const n = MICHI.zu(o.draw), e = make(n); e.setAttribute("class", "mi-svg"); e.setAttribute("role", "img"); e.setAttribute("aria-label", plain(o.t)); e.style.setProperty("--w", n.w); return e; } catch { return h("span", { class: "quiet" }, "図を表示できませんでした。"); }
  }
  /* ── 音声 ── { koe: [[話す人, 英文], …], n: 本番で読まれる回数 }。図と同じ所に置ける。端末の読み上げ（Web Speech API）で、1 文ずつ読む */
  const TTS = window.speechSynthesis, sentences = t => plain(t).replace(/\b(Mr|Mrs|Ms|Dr|St)\.\s/g, "$1 ").replace(/([.!?]["”’]?)\s+(?=["“]?[A-Z])/g, "$1\n").split("\n");
  function voices() {
    const L = TTS ? TTS.getVoices().filter(v => /^en\b/i.test(v.lang)) : [], us = L.filter(v => /US|GB/i.test(v.lang)), A = us.length ? us : L, by = r => A.find(v => r.test(v.name));
    const W = by(/zira|jenny|aria|samantha|female|karen|moira|susan|hazel/i) || A[0], M = by(/david|mark|guy|daniel|\bmale|alex|fred|george/i) || A.find(v => v !== W) || W; return W ? { W, M } : null;
  }
  /* 声の高さ。決まった名前は、どの会話でも同じ高さにする（0 = 基準、1 = 2 番目）。ほかの名前は、出てくる順 */
  const KOE = { W: 0, W1: 0, Wendy: 0, W2: 1, Whitney: 1, M: 0, M1: 0, Mark: 0, M2: 1 };
  /* 鳴るのは、いつも 1 つだけ。話す人が替わるときと、問い（Q）の前には間を置く */
  let hush = null, yet = false; /* yet：通しを解いている間。採点が済むまで「英文を見る」を出さない */
  function voice(o) {
    let on = 0, heard = 0, slow = false, gap = 0, dog = 0, cut = false; const who = [...new Set(o.koe.map(l => l[0]))], go = h("button", { type: "button", class: "btn small" }), note = h("span", { class: "mi-heard", role: "status" }), none = h("p", { class: "quiet", hidden: "" }, "この端末には英語の音声が入っていません。「英文を見る」を開き、声に出して読んでから答えてください。");
    const rest = h("details", { class: "mi-rest" }, h("summary", {}, "英文を見る"), el("div", "mi-script", o.koe.map(([w, t]) => h("p", { lang: "en" }, w && who.length > 1 && h("b", {}, w), h("span", {}, bits(t, { en: true })))))), miss = () => { none.hidden = rest.hidden = false; }; rest.hidden = yet;
    const paint = () => { go.textContent = on ? "止める" : heard ? "もう一度聞く" : "音声を聞く"; note.textContent = cut ? "音声が途中で止まりました。もう一度押すと、はじめから聞けます。" : [heard ? `聞いた回数 ${heard}` : "", o.n ? `本番は ${o.n} 回` : ""].filter(Boolean).join("　"); };
    const stop = () => { if (!on) return; on = 0; clearTimeout(gap); clearTimeout(dog); if (hush === stop) hush = null; TTS.cancel(); paint(); };
    const man = w => /^M/.test(w) || (!/^W/.test(w) && who.length > 1 && who.indexOf(w) % 2 === 1);
    const play = () => {
      const V = voices(); if (!V) { miss(); return; } none.hidden = true; cut = false; hush?.(); hush = stop; const run = on = performance.now() || 1; paint();
      const S = o.koe.flatMap(([w, t]) => sentences(t).map((x, k) => { const y = new SpeechSynthesisUtterance(x.trim()), m = man(w), nth = own(KOE, w) ? KOE[w] : who.filter(z => man(z) === m).indexOf(w); y.voice = m ? V.M : V.W; y.lang = y.voice.lang; y.rate = slow ? .75 : .95; y.pitch = (V.M === V.W && m ? .7 : 1) + [0, .25, -.2][nth % 3]; return [y, k ? 60 : /^Q/.test(w) ? 1200 : 450]; }));
      const next = n => {
        clearTimeout(dog); if (on !== run) return; if (n === S.length) { on = 0; heard++; hush = null; paint(); return; }
        const [y, wait] = S[n]; y.onend = () => next(n + 1); y.onerror = e => { if (on === run && !/interrupted|canceled/.test(e.error)) { stop(); miss(); } };
        /* 終わりの合図が来ない端末がある。その文にかかるはずの時間（1 字 0.1 秒ほど）の 3 倍に 8 秒を足しても来なければ、止まったと知らせる */
        const say = () => { TTS.speak(y); dog = setTimeout(() => { if (on === run) { cut = true; stop(); } }, 8000 + y.text.length * 300 / y.rate); };
        if (n) gap = setTimeout(() => { if (on === run) say(); }, wait); else say();
      }; next(0);
    };
    go.onclick = () => on ? stop() : play(); later(stop); paint(); if (TTS) TTS.getVoices();
    const seg = h("div", { class: "seg", role: "group", "aria-label": "読む速さ" }, [[false, "ふつう"], [true, "ゆっくり"]].map(([k, t]) => h("button", { type: "button", "aria-pressed": String(k === slow), onclick: e => { slow = k; [...seg.children].forEach(b => b.setAttribute("aria-pressed", String(b === e.currentTarget))); if (on) play(); } }, t)));
    return el("div", "mi-koe", el("div", "mi-kbar", go, seg, note), none, rest);
  }
  const pic = o => typeof o?.draw === "function" || Array.isArray(o?.koe), zu = o => o.koe ? voice(o) : el("figure", "mi-zu", still(o), o.cap && tx("figcaption", "", o.cap)), zus = f => [f].flat().filter(pic).map(zu), sizeOf = os => Math.max(...os.map(o => { try { return MICHI.zu(o.draw).w; } catch { return 130; } }));

  /* ── 問の部品 ── */
  const fb = (ok, t, x, end) => h("div", { class: "fb " + (ok ? "ok" : "ng") }, el("div", "", [t].flat().filter(Boolean).map(t => tx("p", "", t)), end && x?.back?.()));
  const msgLine = () => h("p", { class: "msg", role: "alert" });
  /* 「もう一度押すと」の断りを出すボタン。読む前の押し（ダブルクリック、キーの押し続け）は数えない。warn() は、同じ断りを 0.7 秒より前に出していれば true */
  const once = e => { if (e.repeat && (e.key === "Enter" || e.key === " ")) e.preventDefault(); }, twice = () => { let was = "", at = 0; const f = w => { if (was === w && performance.now() - at > 700) return true; if (was !== w) at = performance.now(); was = w; return false; }; f.off = () => { was = ""; }; return f; };
  const go = f => h("button", { type: "button", class: "btn primary mi-go", onclick: f }, "答え合わせ");
  const rest = os => os.length > 0 && h("details", { class: "mi-rest" }, h("summary", {}, "ほかの選択肢がちがう理由"), h("ul", {}, os.map(o => h("li", { class: o.draw ? "mi-withzu" : null }, o.draw ? still(o) : tx("p", "mi-o", o.t), tx("p", "", o.why)))));

  /* 選択肢 1 つの中身。言葉、図、空欄の組（1 行ぶん）のどれか */
  const inner = (g, o, E) => o.draw ? still(o) : Array.isArray(o.t) ? el("span", "mi-cols", o.t.map((t, j) => el("span", "", h("span", { class: "vh" }, g.cols[j] + " "), bits(t)))) : tx("span", "", o.t, E);
  /* 答案の行を選ぶ問など、選択肢に ① や「1 行目」の番号が付いているときは、混ぜずに番号の順に出す */
  const lined = g => { const N = g.opts.map(o => typeof o?.t === "string" ? /^[*_]*(?:([①-⑨])|[(（]([ア-コ1-9])[)）]|([1-9]) ?行目)/.exec(o.t)?.slice(1).find(Boolean) : null); return N.every(Boolean) && new Set(N).size === N.length ? N.map((n, i) => [n, i]).sort((p, q) => p[0] < q[0] ? -1 : 1).map(p => p[1]) : null; };
  /* 並べる順。ふつうは混ぜる。組の表は、列ごとに語の順を決めてから並べるので、いつも同じ語が続く。数の列は大きさの順（書いた順）をくずさず、向きだけを変える */
  function order_(g, seed) {
    if (!arr(g.cols).length) return lined(g) || seeded(g.opts.length, seed); const V = g.cols.map((_, j) => { const v = [...new Set(g.opts.map(o => o.t[j]))]; return v.every(t => /^\$?[-−]?\d/.test(t)) ? (seeded(2, seed + "/" + j)[0] ? v.reverse() : v) : seeded(v.length, seed + "/" + j).map(i => v[i]); });
    return g.opts.map((_, i) => i).sort((a, b) => { for (let j = 0; j < V.length; j++) { const d = V[j].indexOf(g.opts[a].t[j]) - V[j].indexOf(g.opts[b].t[j]); if (d) return d; } return a - b; });
  }
  /* 空欄ごとの誤答の理由。g.traps の [空欄, 入れた答え, 理由] */
  const trap = (g, n, v) => str(arr(g.traps).find(t => t[0] === n && String(t[1]) === String(v))?.[2]), kept = (L, to, end) => `${L.join("、")} は合っています。${to.length ? `${to.join("、")} ${end ? "はちがいます" : "を直しましょう"}。` : ""}`; /* end：答えが出ていて、もう直せない */
  /* 因数分解の空欄（$もとの式=(…)(…)$）をまちがえたとき、展開して比べる所を 1 つだけ言う。ほかの形なら空の文字 */
  function tenkai(g, a) {
    const m = String(g.q).match(/\$([-+\d^a-z]+)=((?:\([^()$=,]*\)){2,})\$/), V = m && [...new Set(m[1].match(/[a-z]/g))]; if (!m || V.length !== 1 || !/\[/.test(m[2])) return "";
    try {
      const x = V[0], [p, q] = [m[1], m[2].replace(/\[([ア-ン]+)\]/g, (_, n) => `(${a[n].trim()})`)].map(s => { const f = Expr.parse(s, V); return v => f({ [x]: v }); }), d = v => p(v) - q(v), e = 1e-3;
      return `右辺を展開して、もとの式の${Math.abs(d(e) - d(-e)) > e ? ` $${x}$ の係数` : Math.abs(d(0)) > .5 ? "、文字の付かない数" : "係数"}と比べましょう。`;
    } catch { return ""; }
  }
  /* 反応式の係数を入れる問か */
  const keisu = g => !g.sets && /係数を答えよ/.test(g.q) && /\\longrightarrow/.test(g.q);
  /* 係数の比だけが合っているか。係数の書いてある項（省いた 1 も）が式にあれば、何倍かにすると式が合わなくなるので、いつも偽 */
  function hirei(g, a) {
    const E = (String(g.q).match(/\$[^$]*\$/g) || []).filter(s => /\[[ア-ン]+\]|longrightarrow/.test(s)).join(""), N = Object.keys(g.ans), k = n => +a[n] / +g.ans[n];
    return !/(^|[^\]])\\mathrm/.test(E) && k(N[0]) > 0 && k(N[0]) !== 1 && N.every(n => Math.abs(k(n) - k(N[0])) < 1e-9);
  }
  /* 組の表の 1 行がちがう理由。その行に why があれば、それを使う */
  const whyRow = (g, o, end) => { if (!Array.isArray(o.t) || o.ok) return o.why; const R = g.opts.find(o => o.ok).t, bad = g.cols.filter((_, j) => o.t[j] !== R[j]), good = g.cols.filter(c => !bad.includes(c)); return [good.length > 0 && kept(good, bad, end), ...(o.why ? [o.why] : bad.map(c => trap(g, c, o.t[g.cols.indexOf(c)])))].filter(Boolean); };
  /* 選択肢の置き方。図は枚数と大きさ、組の表は列の幅で決める */
  function shelf(g) {
    if (g.opts.some(o => o.draw)) return h("div", { class: "opts mi-figs" + (g.opts.length === 4 ? " mi-four" : ""), style: `--w:${sizeOf(g.opts.filter(o => o.draw))}` });
    if (arr(g.cols).length) { const fr = g.cols.map((_, j) => `minmax(0, ${Math.max(3, ...g.opts.map(o => width(o.t[j]))).toFixed(1)}fr)`).join(" "); return h("div", { class: "opts mi-kumi", style: `--cols:${fr}` }, h("div", { class: "mi-khead", "aria-hidden": "true" }, h("span", { class: "mi-cols" }, ...g.cols.map(c => h("span", {}, c))))); }
    const wide = Math.max(...g.opts.map(o => width(o.t))); return h("div", { class: "opts" + (wide <= 15 ? " mi-two" : "") + (wide > 8 ? " mi-long" : "") });
  }
  /* 入力欄。x.put（その場で答え合わせ）か x.set（あとでまとめて採点）のどちらかで動く */
  function field(g, x, o) {
    const id = "mi-in-" + x.id, msg = msgLine(), see = h("p", { class: "mi-see", "aria-live": "off" }), last = x.tries.at(-1); msg.id = id + "-m";
    const inp = h("input", { id, type: "text", inputmode: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", placeholder: o.hint, lang: o.lang, "aria-describedby": msg.id }); inp.value = x.set ? str(x.value) : str(last);
    const preview = () => { const v = o.read?.(inp.value.trim()), on = v && /[^\d.\s-]/.test(v) && readable(v, o.vars); see.replaceChildren(...(on ? ["読み取り", math(texOf(v, o.vars))] : [])); };
    const type = t => { const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a; inp.setRangeText(t, a, b, "end"); inp.focus(); inp.oninput(); };
    inp.oninput = () => { msg.textContent = ""; preview(); x.set?.(inp.value.trim().slice(0, 80) || undefined); };
    if (x.set) inp.onchange = () => { const v = inp.value.trim(), r = v && KIND[g.type].judge(g, v); if (r && r.err) msg.textContent = r.err; };
    const send = e => { e.preventDefault(); const v = inp.value.trim().slice(0, 80); const r = v ? x.put(v) : { err: "答えを入力してください。" }; if (r?.err) { msg.textContent = r.err; inp.focus(); } };
    const keys = o.keys && el("div", { class: "mi-keys", role: "group", "aria-label": "記号を入れる" }, o.keys.map(([t, n]) => h("button", { type: "button", "aria-label": n, onclick: () => type(t) }, t))), unit = g.unit && tx("span", "mi-tani", g.unit), row = [h("label", { for: id }, "答え"), el("span", "mi-field", inp, unit)]; preview();
    return [x.set ? el("div", "ans", row) : h("form", { class: "ans", onsubmit: send }, ...row, h("button", { class: "btn primary", type: "submit" }, "答え合わせ")), keys, see, msg];
  }
  /* 入力した誤答と、その理由。理由のない誤答の案内は、いま直している 1 つにだけ付ける。途中の式の話は、式を立てて答える問だけ（英語の数の問は、数える問と聞き取り） */
  const missLine = (g, x, a, shown, why, end) => h("div", { class: "miss" + (end && x.fresh ? " fresh" : "") }, el("p", "ansline", el("span", "mi-was", shown), mark(false)), (why || end) && fb(false, why || keta(g, x.sub, a) || "この答えになる、よくある間違い方は見つかりませんでした。" + (g.type !== "word" && x.sub !== "eigo" ? "途中の式を 1 行ずつ確かめましょう。" : ""), x, end));
  const ansLine = (x, shown, good) => el("p", "ansline" + (x.fresh ? " fresh" : ""), h("span", { class: "mi-k" }, "答え"), el("b", "", shown), good && mark(true));
  /* 入力の問（num, expr, word）に共通の並べ方 */
  const typed = (g, x, o) => { /* 同じ答えと、同じ理由の誤答は、最後の 1 つだけを出す */ const J = a => KIND[g.type].judge(g, a), key = a => J(a).why || same(a), bad = x.tries.filter((a, i) => !J(a).ok && !x.tries.slice(i + 1).some(b => !J(b).ok && key(b) === key(a))), good = x.tries.find(a => J(a).ok), out = bad.map((a, i) => missLine(g, x, a, o.shown(a), J(a).why || J(a).err, !x.fin && i === bad.length - 1 || x.review && i === bad.length - 1));
    return x.fin ? [out, ansLine(x, good !== undefined ? o.shown(good) : o.right, good !== undefined), h("div", { class: "mi-flat" }, fb(true, g.after))] : [out, field(g, x, o)]; };

  /* 種類ごとに、記録の答えの形（valid）、判定（judge → ok, why, err）、画面（view）を持つ。
     x = { id, seed, tries: これまでの答え, fin: 終わったか, review: 採点後か, fresh: いま答えたばかりか, put(a), set(a), value, back() } */
  const KIND = {
    choice: {
      valid: (g, a) => Number.isInteger(a) && a >= 0 && a < g.opts.length, judge: (g, a) => ({ ok: !!g.opts[a].ok }),
      view(g, x) {
        const last = x.review ? x.tries.filter(i => !g.opts[i].ok).at(-1) : x.tries.at(-1), box = shelf(g), B = [], E = g.opts.every(o => typeof o.t === "string") ? enAll(g.opts.map(o => o.t)) : {}, C = arr(g.cols), R = g.opts.find(o => o.ok), won = x.tries.some(i => g.opts[i].ok);
        if (C.length && x.fin) x.q.replaceChildren(...bits(g.q, { word: x.word, blank: n => C.includes(n) ? { v: [...n], t: R.t[C.indexOf(n)], c: won || x.sk ? "ok" : "ng" } : { v: [...n], c: "" } }));
        order_(g, x.seed).forEach((i, j) => {
          const o = g.opts[i], t = x.tries.includes(i), on = t || (x.fin && o.ok), b = h("button", { type: "button", class: "opt" + (on ? (o.ok ? " ok" : " ng") : "") + (x.fresh && i === last ? " fresh" : ""), disabled: x.fin || t, "data-i": i, ...(x.set ? { "aria-pressed": String(x.value === i) } : {}) }, inner(g, o, E), on && shirube(!!o.ok, t));
          b.onclick = () => { if (!x.set) return x.put(i); const off = b.getAttribute("aria-pressed") === "true"; B.forEach(c => c.setAttribute("aria-pressed", String(c === b && !off))); x.set(off ? undefined : i); };
          B.push(b); const f = on && fb(!!o.ok, whyRow(g, o, x.fin), x, !o.ok && !o.soto && i === last); if (f && j % 2) f.classList.add("mi-r"); box.append(...all(b, f));
        });
        const T = C.length ? arr(g.traps).filter(t => !x.tries.some(i => g.opts[i].t[C.indexOf(t[0])] === t[1])).map(t => ({ t: `${t[0]}　${t[1]}`, why: t[2] })) : [];
        return [box, x.fin && rest([...T, ...g.opts.filter((o, i) => !o.ok && !x.tries.includes(i) && (!C.length || o.why)).map(o => C.length ? { t: C.map((c, j) => `${c}　${o.t[j]}`).join("、"), why: o.why } : o)])];
      }
    },

    multi: {
      valid: (g, a) => Array.isArray(a) && a.every(i => Number.isInteger(i) && i >= 0 && i < g.opts.length),
      judge: (g, a) => a.length ? { ok: g.opts.every((o, i) => !!o.ok === a.includes(i)) } : { err: "当てはまるものを選んでください。" },
      view(g, x) {
        const last = arr(x.tries.at(-1)), seen = new Set(x.tries.flat().filter(i => !g.opts[i].ok)), kept = last.filter(i => g.opts[i].ok), pick = new Set(x.set ? arr(x.value) : kept), msg = msgLine(), left = g.opts.filter(o => o.ok).length - kept.length;
        const box = g.opts.some(o => o.draw) ? shelf(g) : el("div", "opts"), E = enAll(g.opts.map(o => o.t)); box.append(...all((lined(g) || seeded(g.opts.length, x.seed)).map(i => {
          const o = g.opts[i], hit = !x.set && kept.includes(i), on = seen.has(i) || hit || (x.fin && o.ok), b = h("button", { type: "button", class: "opt mi-check" + (on ? (o.ok ? " ok" : " ng") : "") + (x.fresh && last.includes(i) ? " fresh" : ""), disabled: x.fin || on, "data-i": i, "aria-pressed": String(pick.has(i)) }, h("i", { class: "mi-box", "aria-hidden": "true" }), inner(g, o, E), on && shirube(!!o.ok, kept.includes(i)));
          b.onclick = () => { pick.delete(i) || pick.add(i); b.setAttribute("aria-pressed", String(pick.has(i))); msg.textContent = ""; x.set?.(pick.size ? [...pick].sort((a, b) => a - b) : undefined); };
          return [b, on && (x.fin || !o.ok) && fb(!!o.ok, o.why, x, !o.ok && !o.soto && (x.review ? i === [...seen].at(-1) : last.includes(i)))];
        })));
        const send = () => { const r = pick.size > kept.length || !x.tries.length || !left ? x.put([...pick].sort((a, b) => a - b)) : { err: "もう一度選んでから、答え合わせをしてください。" }; if (r?.err) msg.textContent = r.err; };
        return [!/すべて|[2-9] つ選|Choose (all|two|three)/.test(g.q) && h("p", { class: "mi-how" }, "当てはまるものをすべて選びます。"), box, !x.fin && x.tries.length > 0 && el("div", "mi-more", left > 0 ? `正しいものが、あと ${left} つあります。` : "正しいものはそろっています。このまま答え合わせをしてください。", left > 0 && !last.some(i => !g.opts[i].ok) && x.back?.()), x.put && !x.fin && go(send), msg, x.fin && rest(g.opts.filter((o, i) => !o.ok && !seen.has(i)))];
      }
    },

    order: {
      valid: (g, a) => Array.isArray(a) && a.length === g.items.length && a.every(i => i === null || (Number.isInteger(i) && i >= 0 && i < g.items.length)) && new Set(a.filter(i => i !== null)).size === a.filter(i => i !== null).length,
      judge: (g, a) => a.includes(null) ? { err: `あと ${a.filter(i => i === null).length} つ並べてください。` } : { ok: a.every((v, i) => v === i) },
      view(g, x) {
        const n = g.items.length, E = enAll(g.items), short = g.items.every(t => width(t) <= 11); let mix = seeded(n, x.seed); if (mix.every((v, i) => v === i)) mix = [...mix.slice(1), mix[0]];
        const name = i => KANA[mix.indexOf(i)], chip = i => h("span", { class: "mi-kana" }, name(i)), cls = short ? " mi-short" : "", bad = x.tries.filter(a => a.some((v, i) => v !== i)), last = bad.at(-1), k = last ? last.findIndex((v, i) => v !== i) : 0, keep = x.set ? 0 : k;
        /* 前の答えは、記号でなく語句で見せる。長い文は、はじめの 10 字ほど */
        const short_ = i => { if (i === null) return "（空き）"; const t = String(g.items[i]); if (width(t) <= 12) return t; let s = ""; for (const m of t.replace(/\*\*|__/g, "").matchAll(/\$[^$]*\$|\{[^{}|]+\|[^{}]+\}|\[\[[^\[\]]+\]\]|⟦[^⟧]*⟧|[A-Za-z0-9'’-]+[\s,.]*|[\s\S]/g)) { if (s && width(s + m[0]) > 11) break; s += m[0]; } return s.trimEnd() + "…"; };
        const seq = a => a.flatMap((i, j) => [j > 0 && " → ", tx("span", "", short_(i), E)]).filter(Boolean);
        /* 問の説明を、まちがいのわけに使う。説明にある正しい並びの全文は、まだ見せない */
        const why = str(g.why).replace(new RegExp("「?" + g.items.map(t => String(t).trim().replace(/[。、]$/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("[\\s。、]*") + "」?[。\\s]*"), "");
        const row = (j, i, end) => all(h("span", { class: "mi-sn" }, String(j + 1)), chip(i), tx("span", "mi-t", g.items[i], E), end);
        const was = last && !x.set && h("div", { class: "miss" + (x.fresh && !x.fin ? " fresh" : "") }, el("p", "ansline mi-seq", el("span", "", seq(last)), mark(false)), !(x.fin && !x.review) && fb(false, [k ? `${k} 番目までは合っています。${k + 1} 番目からがちがいます。` : "1 番目からちがいます。", !x.fin && (str(g.hint) || why)], x, true));
        if (x.fin) return [was, h("ol", { class: "mi-slots" + cls }, g.items.map((_, i) => h("li", {}, h("div", { class: "mi-slot ok" }, row(i, i))))), el("p", "mi-done" + (x.fresh ? " fresh" : ""), "正しい順番です。", x.tries.some(a => a.every((v, i) => v === i)) && mark(true)), h("div", { class: "mi-flat" }, fb(true, g.why))];
        const start = x.set ? arr(x.value) : [], slots = g.items.map((_, i) => x.set ? start[i] ?? null : i < keep ? i : null), msg = msgLine(), say = h("p", { class: "vh", role: "status" }), list = h("ol", { class: "mi-slots" + cls, "aria-label": "並べた順" }), pool = h("div", { class: "opts mi-pool" + cls, role: "group", "aria-label": "まだ並べていないもの" }), ok = x.put && go(() => { const r = x.put([...slots]); if (r?.err) msg.textContent = r.err; });
        const set = (t, f) => { msg.textContent = ""; paint(); x.set?.(slots.every(i => i === null) ? undefined : [...slots]); say.textContent = t; f()?.focus({ preventScroll: true }); }, slot = j => $(`[data-j="${j}"]`, list);
        const put = i => { const j = slots.indexOf(null), q = mix.filter(v => !slots.includes(v)).indexOf(i); slots[j] = i; set(`${j + 1} 番目に${name(i)}を入れました。`, () => pool.children[Math.min(q, pool.children.length - 1)] || ok || slot(j)); };
        const off = j => { const i = slots[j]; slots[j] = null; set(`${name(i)}を戻しました。`, () => $(`[data-i="${i}"]`, pool)); };
        const move = (j, d) => { const q = j + d; if (q < keep || q >= n) return;[slots[j], slots[q]] = [slots[q], slots[j]]; set(`${name(slots[q])}を ${q + 1} 番目に動かしました。`, () => slot(q)); };
        function paint() {
          list.replaceChildren(...slots.map((i, j) => h("li", {}, i === null ? el("div", "mi-slot no", h("span", { class: "mi-sn" }, String(j + 1))) : j < keep ? h("div", { class: "mi-slot ok" }, row(j, i, mark(true)))
            : h("button", { type: "button", class: "mi-slot", "data-j": j, title: "押すと戻ります。矢印キーで入れかえられます", onclick: () => off(j), onkeydown: e => { const d = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); move(j, d); } else if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); off(j); } } }, row(j, i, h("span", { class: "mi-x", "aria-hidden": "true" }))))));
          pool.replaceChildren(...mix.filter(i => !slots.includes(i)).map(i => h("button", { type: "button", class: "opt mi-card", "data-i": i, onclick: () => put(i) }, chip(i), tx("span", "", g.items[i], E)))); pool.hidden = !pool.children.length;
        }
        paint(); return [h("p", { class: "mi-how" }, "先に来るものから順に押します。並べたものを押すと戻ります。"), was, el("div", short ? "mi-lay" : "mi-lay mi-side2", list, pool), ok, msg, say];
      }
    },

    num: {
      valid: (g, a) => typeof a === "string",
      judge: judgeNum,
      view: (g, x) => typed(g, x, { hint: "例：12、-3、5/2", vars: [], read: v => num(v, g.unit).t, shown: a => { const t = num(a, g.unit).t, calc = t && /[\^/√π*]|sqrt|pi/i.test(t), T = tenOf(g.unit), U = !T ? g.unit : judgeNum(g, a).full ? T[1] : /10\^/.test(t) ? "" : g.unit; /* 10 の累乗を 2 度重ねない */ return [calc ? show(t, []) : a.replace(/^-/, "−"), !unitKey(U) || !calc && unitKey(a).endsWith(unitKey(U)) ? null : tx("span", "mi-tani", U)]; }, right: [math(figure(g.ans, str(g.q))), g.unit && tx("span", "mi-tani", g.unit)] })
    },

    expr: {
      valid: (g, a) => typeof a === "string",
      judge(g, a) {
        const V = arr(g.vars); let ok; if (/[,、，]/.test(a) && !Array.isArray(g.ans)) return { err: "答えは 1 つの式で入力してください。" };
        try { ok = Expr.match(a, g.ans, V); } catch (e) { return { err: `${e.message}。${V.length ? "2x^2+3x、(x+1)/2" : "3√2/4、-5/3、π/6"} のように入力してください。` }; } if (ok) return { ok };
        const power = Expr.powerHint(a, s => Expr.match(s, g.ans, V)); if (power) return { err: power };
        if (Expr.looseDenominator(a, g.ans, V)) return { err: "分母がどこまでか読み取れません。1/(2(x+1)) のように、分母全体をかっこで囲んでください。" };
        for (const [v, y] of arr(g.traps)) try { if (Expr.match(a, v, V)) return { ok, why: str(y) }; } catch { /* 形がちがう誤答は照合しない */ } return { ok };
      },
      view: (g, x) => typed(g, x, { hint: arr(g.vars).length ? `${g.vars.join("、")} の式` : "例：3√2/4、-5/3", vars: arr(g.vars), read: v => v, keys: [["√", "ルート"], ["π", "パイ"], ["^", "累乗"], ["/", "分数"], ["(", "かっこを開く"], [")", "かっこを閉じる"]], shown: a => show(a, arr(g.vars)), right: [g.ans].flat().flatMap((a, i) => [i > 0 && "、", show(a, arr(g.vars))]) })
    },

    word: {
      valid: (g, a) => typeof a === "string",
      judge(g, a) {
        const v = same(a), A = arr(g.ans).map(same); if (A.includes(v)) return { ok: true }; const t = arr(g.traps).find(t => same(t[0]) === v); if (t) return { ok: false, why: str(t[1]) };
        if (A.every(x => /^[\x20-\x7e]*$/.test(x)) && /[^\x20-\x7e]/.test(v)) return { err: "英語のつづりで入力してください。" }; if (A.every(x => /[ぁ-ん一-龠]/.test(x)) && /^[\x20-\x7e]*$/.test(v)) return { err: "日本語で入力してください。" }; return { ok: false };
      },
      view(g, x) { const en = arr(g.ans).some(isEn) || arr(g.ans).every(a => /^[\x20-\x7e]*$/.test(a)); return typed(g, x, { hint: null, lang: en ? "en" : null, shown: a => h("span", { lang: en ? "en" : null, class: "mi-w" }, a), right: h("span", { lang: en ? "en" : null, class: "mi-w" }, String(arr(g.ans)[0])) }); }
    },

    /* 空欄を埋める問。数字の欄は 1 文字に 1 けた、選ぶ欄（g.sets の for にある名前）は解答群の番号。記録はどちらも文字列 */
    digits: {
      names: g => [...new Set([...String(g.q).matchAll(/\[([ア-ン]+)\]/g)].map(m => m[1]))].filter(n => own(g.ans, n)),
      valid: (g, a) => a && typeof a === "object" && !Array.isArray(a) && Object.entries(a).every(([k, v]) => own(g.ans, k) && typeof v === "string" && (setOf(g, k) ? v === "" || /^\d$/.test(v) && +v < setOf(g, k).opts.length : /^[-0-9 ]*$/.test(v) && v.length <= k.length)),
      judge: (g, a) => { const N = KIND.digits.names(g), left = N.filter(n => str(a[n]).replace(/ /g, "").length < n.length), bad = N.filter(n => a[n] !== String(g.ans[n])); return left.length ? { err: `空欄 ${left.join("、")} が埋まっていません。` } : { ok: !bad.length, bad }; },
      view(g, x) {
        const names = KIND.digits.names(g), sel = n => setOf(g, n), N = names.filter(n => !sel(n)), J = a => KIND.digits.judge(g, a), last = x.tries.at(-1), good = x.fin ? !!last && !J(last).err && J(last).ok : false, want = n => String(g.ans[n]), coef = keisu(g), /* 係数は組で決まるので、1 つずつの正誤は出さず、入れた数を残して直してもらう */ right = n => last && (coef ? J(last).ok : last[n] === want(n)), now = Object.fromEntries(names.map(n => [n, [...n].map((_, i) => { const v = x.fin ? want(n) : x.set ? str(obj(x.value)[n]) : right(n) ? want(n) : coef && last ? str(last[n]) : ""; return v[i] && v[i] !== " " ? v[i] : ""; })])), msg = msgLine(), first = {};
        /* 問の文の空欄。同じ名前が 2 度目に出たら細い枠にする（前の答えをここで使う、という印） */
        const paint = () => { const seen = new Set(); x.q.replaceChildren(...bits(g.q, { word: x.word, blank: n => { const S = sel(n), i = S && own(now, n) && now[n][0] ? +now[n][0] : -1, c = (S ? "sel " : "") + (seen.has(n) ? "re " : ""); seen.add(n); return own(now, n) ? { v: [...n].map((c, i) => S ? c : now[n][i] || c), c: c + (x.fin ? (x.sk || right(n) ? "ok" : "ng") : now[n].every(Boolean) ? "on" : ""), ...(i >= 0 ? { t: S.opts[i]?.draw ? NO[i] : S.opts[i], i } : {}) } : { v: [...n], c }; } })); }; paint();
        const put = (n, v) => sel(n) ? v.trim() ? mk(+v) : "空き" : v.replace("-", "−").trim() || "空き", said = (v, m) => names.map(n => el("span", "", h("small", {}, n), " ", put(n, str(v(n))), m && m(n))), hit = names.filter(right), miss = names.filter(n => !right(n)), why = last && !good ? miss.map(n => [n, trap(g, n, last[n])]).filter(w => w[1]).map(([n, t]) => miss.length > 1 || hit.length ? `${n}：${t}` : t) : [];
        const was = last && !x.set && !good && el("div", "miss" + (x.fresh ? " fresh" : ""), el("p", "ansline mi-dig", said(n => last[n], !coef && (n => mark(right(n)))), coef && mark(false)), !x.fin ? fb(false, coef && hirei(g, last) ? "比は合っています。いちばん簡単な整数の比にしましょう。" : [hit.length ? kept(hit, miss) : !why.length && (tenkai(g, last) || "入れた答えを空欄に戻して、問の文に合うか確かめましょう。"), ...why], x, true) : x.review && (why.length ? fb(false, why, x, true) : x.back?.()));
        if (x.fin) return [was, el("p", "ansline mi-dig" + (good && x.fresh ? " fresh" : ""), h("span", { class: "mi-k" }, "答え"), said(want), good && mark(true)), arr(g.sets).map(s => bank(s, i => arr(s.for).filter(n => want(n) === String(i)))), h("div", { class: "mi-flat" }, fb(true, g.after))];
        const cells = [], sent = () => Object.fromEntries(names.map(n => [n, now[n].map(c => c || " ").join("").trimEnd()])), changed = () => { msg.textContent = ""; paint(); const v = sent(); x.set?.(names.some(n => v[n]) ? v : undefined); };
        const fillFrom = (j, t) => { const s = nk(t).replace(/[−–—‐ー]/g, "-").replace(/[^-0-9]/g, ""); if (!s) return false; [...s].forEach((c, i) => { const q = cells[j + i]; if (q) { q.inp.value = c; now[q.n][q.i] = c; } }); changed(); (cells[j + s.length]?.inp || cells.at(-1).inp).focus(); return true; };
        let at_ = 0; const box = N.length > 0 && el("div", { class: "mi-cells", role: "group", "aria-label": "空欄に入れる数字" }, N.map(n => h("div", { class: "mi-cellset", role: "group", "aria-label": "空欄 " + n }, h("span", { class: "mi-cn", "aria-hidden": "true" }, n), h("span", { class: "mi-cr" }, [...n].map((_, i) => {
          const j = cells.length, inp = h("input", { type: "text", inputmode: "numeric", autocomplete: "off", class: "mi-cell" + (now[n][i] && !x.set && !coef ? " ok" : ""), "aria-label": `${n} の ${i + 1} けた目` }); inp.value = now[n][i]; cells.push({ inp, n, i });
          inp.onfocus = () => { at_ = j; inp.select(); }; const took = () => { if (!inp.value) { now[n][i] = ""; changed(); return; } if (!fillFrom(j, inp.value)) { inp.value = now[n][i]; msg.textContent = "0 から 9 の数字か、マイナス（-）を入れてください。"; } };
          inp.oninput = e => { if (!e.isComposing) took(); }; inp.addEventListener("compositionend", took);
          inp.onkeydown = e => { const to = d => { e.preventDefault(); cells[j + d]?.inp.focus(); }; if (e.key === "ArrowLeft") to(-1); else if (e.key === "ArrowRight") to(1); else if (e.key === "Backspace" && !inp.value && j) { to(-1); const q = cells[j - 1]; q.inp.value = now[q.n][q.i] = ""; changed(); } else if (e.key === "Enter" && x.put) { e.preventDefault(); send(); } };
          return inp;
        })))), h("button", { type: "button", class: "mi-minus", "aria-label": "マイナスを入れる", onclick: () => fillFrom(at_, "-") }, "−"));
        /* 解答群。使う欄が 1 つなら言葉を直に押す。いくつもあるなら、マークシートのように欄ごとに番号を選ぶ。まちがえた番号は押せなくして残す */
        const tried = (n, i) => !x.set && !right(n) && x.tries.some(a => a[n] === String(i)), sets = arr(g.sets).map((s, k) => {
          const F = arr(s.for).filter(n => names.includes(n)), on = (n, i) => now[n][0] === String(i); if (F.length > 1) { const B = bank(s); B.append(el("div", "mi-rows", F.map(n => { const done = !x.set && right(n); return h("div", { class: "mi-marks", role: "radiogroup", "aria-label": "空欄 " + n }, h("span", { class: "mi-cn", "aria-hidden": "true" }, n), h("span", { class: "mi-mrow" }, s.opts.map((o, i) => { const bad = tried(n, i), inp = h("input", { type: "radio", name: `mi-${x.id}-${n}`, value: i, "data-n": n, "data-i": i, checked: on(n, i), disabled: done || bad, "aria-label": `${i} ${plain(o?.draw ? o.t : o)}`, onchange: () => { now[n][0] = String(i); changed(); } }); if (!done && !bad) first[n] ??= inp; return h("label", { class: "mi-mb" + (done && on(n, i) ? " ok" : bad ? " ng" : "") }, inp, mk(i)); }))); }))); return B; }
          const n = F[0], done = !x.set && right(n), L = shelfSet(s), B = s.opts.map((o, i) => { const bad = tried(n, i), b = h("button", { type: "button", class: "opt" + (done && on(n, i) ? " ok" : bad ? " ng" : ""), disabled: done || bad, "data-n": n, "data-i": i, "aria-pressed": String(on(n, i)) }, mk(i), inner(g, o?.draw ? o : { t: o }, setEn(s)), done && on(n, i) && mark(true)); b.onclick = () => { const off = on(n, i); now[n][0] = off ? "" : String(i); B.forEach((c, j) => c.setAttribute("aria-pressed", String(j === i && !off))); changed(); }; if (!done && !bad) first[n] ??= b; return b; });
          L.classList.add("opts", "mi-set"); L.append(...B); return h("div", { class: "mi-bankbox", role: "group", "aria-label": `${n} の解答群` }, setName(s, F), L);
        });
        const send = () => { const r = x.put(sent()); if (r?.err) { msg.textContent = r.err; const n = names.find(n => now[n].some(c => !c)); (first[n] || cells.find(q => q.n === n && !now[n][q.i])?.inp)?.focus(); } };
        return [!x.told && !/約分/.test(g.q) && cut(g) && h("p", { class: "mi-how" }, "分数は、それ以上約分できない形で答えます。"), was, box, sets, x.put && go(send), msg];
      }
    }
  };
  /* 解答群の見せ方。mk はマークの丸、bank は押さない一覧（who(i) は、その番号が正解の空欄） */
  const mk = i => h("span", { class: "mi-mk" }, String(i)), setEn = s => enAll(s.opts.map(o => o?.draw ? "" : o)), setName = (s, F) => h("p", { class: "mi-sname" }, h("b", {}, F.join("、")), " の解答群", s.rep && F.length > 1 && h("small", {}, "同じものを繰り返し選んでもよい"));
  const roomy = t => width(t) * (/\$/.test(t) ? 1.5 : 1.05); /* 数式は、記号のまわりの空きのぶん広い */
  const shelfSet = (s, more = 0) => { const Z = s.opts.filter(o => o?.draw); return Z.length ? h("div", { class: "mi-figs" + (s.opts.length === 4 ? " mi-four" : ""), style: `--w:${sizeOf(Z)}` }) : h("div", { class: "mi-bank", style: `--o:${(Math.max(...s.opts.map(roomy)) + more).toFixed(1)}` }); };
  function bank(s, who) { const L = shelfSet(s, who ? 2.4 : 0); L.setAttribute("role", "list"); L.append(...s.opts.map((o, i) => { const w = who ? who(i) : []; return h("div", { class: "mi-item" + (w.length ? " ok" : ""), role: "listitem" }, mk(i), o?.draw ? still(o) : tx("span", "", o, setEn(s)), w.length > 0 && h("b", { class: "mi-who" }, w.join("、"))); })); return h("div", { class: "mi-bankbox" }, setName(s, arr(s.for)), L); }

  /* 問 1 つ：問い、答える所、解説 */
  function ask(g, x) {
    const q = tx("div", "mi-q", wake(g.q), { word: x.word }); if (!own(KIND, g.type)) return [q, h("p", { class: "msg" }, "この問は表示できません。")];
    return all(q, zus(g.fig), KIND[g.type].view(g, { ...x, q }));
  }

  /* 帰り道。問や結果から節へ行くリンクは、どれも leave で出発点を覚える：{ key 単元, href 画面, t 呼び名, q その画面の中の位置, up ひとつ前の帰り道 }。
     節の側は「t に戻る」を出し、元の画面に着いたら（ブラウザの「戻る」でも）q まで送って、その帰り道を消す */
  let ret = null;
  const leave = (u, t, q) => () => { ret = { key: u.sub + u.id, href: location.hash, t, q, up: ret }; };
  const land = q => { const go = () => { const e = $(q), y = e?.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .5) scrollBy({ top: y - ($(".mi-clock")?.offsetHeight || 0) - 16, behavior: "instant" }); return e; }; requestAnimationFrame(() => { const e = go(); if (!e) return; e.tabIndex = -1; e.focus({ preventScroll: true }); let n = 12; const again = () => { go(); if (--n) requestAnimationFrame(again); }; again(); /* 問題文の欄がたたまれて位置がずれる分を、数こまのあいだ直す */ }); };
  /* 戻る節へのリンク。いまいる節なら出さない */
  const back = (u, to, from, q, far) => () => { const s = u.lesson[to], href = at(u, "hajime", to + 1); return !!s && href !== location.hash && h("p", { class: "mi-back" }, h("a", { href, onclick: leave(u, from, q) }, ...(far ? bits(u.name + "　") : []), `第 ${to + 1} 節「`, ...bits(s.name), "」に戻る")); };

  /* 漢字 1 字の意味や、漢字の書き取りを問う設問 [単元, 大問, 問]。合う節がないので、戻る節を出さず、弱い節にも数えない（字の意味は、答えの説明にある） */
  const JI = [["kanbun1", 0, 1], ["kanbun1", 1, 0], ["kanbun1", 1, 1], ["kanbun2", 0, 0], ["kanbun2", 0, 1], ["kanbun2", 1, 0], ["gendai1", 1, 0], ["gendai1", 1, 1]], jiimi = (u, g) => u.sub === "kokugo" && JI.some(([id, j, i]) => u.id === id && u.kyote[j]?.qs[i] === g);
  /* 選んだ誤答のわけが、設問に決めてある節の話ではないか（読み取りの誤りなど。選択肢の soto）。A は答えの列。戻る節を出さず、弱い節にも戻る単元にも数えない */
  const soto = (g, A) => { const a = arr(A).at(-1), W = (Array.isArray(a) ? a : [a]).filter(i => g.opts?.[i] && !g.opts[i].ok); return W.length > 0 && W.every(i => g.opts[i].soto); };
  const kaeri = (u, g, from, q) => jiimi(u, g) ? () => false : back(u, g.to, from, q);

  /* その場で答え合わせをする問。o = { id, seed, store, from: 問の呼び名, q: 帰ってくる位置, say, next: 終わった後に焦点を移す先を返す, changed(z) } */
  function live(u, g, o) {
    const box = h("div", { class: "mi-live" });
    const draw = fresh => {
      const z = o.store.get(), done = fin(z);
      box.replaceChildren(...all(ask(g, { id: o.id, seed: o.seed, sub: u.sub, told: o.told, word: o.word, tries: z.a, fin: done, sk: z.sk, fresh, back: kaeri(u, g, o.from, o.q), put: a => {
        const r = KIND[g.type].judge(g, a); if (r.err) return r; o.store.put(a, r.ok); after(r.ok ? "正解です。" : "ちがいます。理由を出しました。もう一度解けます。");
      } }), !done && h("button", { class: "link", type: "button", onclick: () => { o.store.skip(); after("説明を開きました。"); } }, "わからないので説明を見る")));
    };
    const after = t => { const y = box.getBoundingClientRect().top; draw(true); o.say(t); const z = o.store.get(); o.changed?.(z); const f = fin(z) ? o.next?.() : $("input:not(.ok, :disabled), .opt:not(:disabled), button.mi-slot", box); f?.focus({ preventScroll: true }); const d = box.getBoundingClientRect().top - y; if (Math.abs(d) > 1) scrollBy(0, d); if (f) reveal(f); };
    draw(false); return box;
  }
  /* 焦点を移した先が画面の下に隠れているときだけ、見える所まで送る */
  const reveal = f => { const b = f.getBoundingClientRect(); if (b.bottom > innerHeight - 16) scrollBy({ top: Math.min(b.bottom - innerHeight + 40, b.top - 120), behavior: calm.matches ? "auto" : "smooth" }); };
  /* 1 問だけの画面では、数字か英字のキーで選択肢を選べる */
  function hotkeys(box) {
    const f = e => { if (e.ctrlKey || e.altKey || e.metaKey || e.isComposing || e.target.closest?.("input, textarea, select, [role=application]")) return; const k = e.key.toLowerCase(), i = /^[1-9]$/.test(k) ? k - 1 : /^[a-j]$/.test(k) ? k.charCodeAt(0) - 97 : -1, b = i >= 0 && box.querySelectorAll(".mi-live .opts:not(.mi-pool, .mi-set) .opt")[i]; if (b && !b.disabled) { e.preventDefault(); b.click(); } };
    document.addEventListener("keydown", f); later(() => document.removeEventListener("keydown", f));
  }

  /* 図。なければ何も出さない */
  function figBox(id) {
    if (typeof FIGS === "undefined" || !own(FIGS, id) || typeof FIGS[id] !== "function") return null;
    const f = h("div", { class: "fig panel" }), t = typeof FIG_TASKS !== "undefined" && own(FIG_TASKS, id) ? arr(FIG_TASKS[id]) : [], box = h("section", { class: "figbox mi-fig", "aria-label": "動く図" }, f, t.length > 0 && h("ul", { class: "tasks" }, t.map(x => tx("li", "", x))));
    try { const end = FIGS[id](f); if (typeof end === "function") later(end); } catch { return h("p", { class: "quiet" }, "図を表示できませんでした。"); } return box;
  }
  function table(t) {
    const rows = arr(t.rows), n = arr(t.head).map((_, j) => rows.every(r => /^\s*(?:\$?[-−+]?[\d０-９]|[-–—―ー]\s*$|[（(［[][ア-ン]+[）)］\]]\s*$)/.test(String(r?.[j] ?? ""))));
    const c = (tag, x, j, a = {}) => h(tag, { ...a, class: n[j] ? "n" : null }, bits(x));
    return h("div", { class: "mi-wide", tabindex: "0", role: "region", "aria-label": plain(t.cap) || "表" }, h("table", { class: "mi-table" + (arr(t.head).length > 5 ? " mi-many" : "") }, t.cap && h("caption", {}, bits(t.cap)), h("thead", {}, h("tr", {}, arr(t.head).map((x, j) => c("th", x, j, { scope: "col" })))), h("tbody", {}, rows.map(r => h("tr", {}, arr(r).map((x, j) => c(j ? "td" : "th", x, j, j ? {} : { scope: "row" })))))));
  }

  /* ── 本文 ── 縦書きは右から左へ送る。縦中横は、2 けたまでの数字と !?。3 けたからは 1 字ずつ積む。アドレスの中は分けない */
  const tate = s => s.split(/(https?:[^\s、。）]+|\(\d{1,2}\)|\d+|[!?]{2})/).flatMap((x, i) => !x ? [] : !(i % 2) || /^http/.test(x) ? [x] : [h("span", { class: /^\d{3,}$/.test(x) ? "mi-up" : "mi-tcy" }, x)]);
  /* 本文を送る箱。引き出しの中、広い画面の欄の中、なければページ。edge はその上の端（ページなら時計の下） */
  const port = e => e.closest(".mi-pane.up") ? e.closest(".mi-lead") : narrow.matches ? null : e.closest(".mi-paper"), edge = p => p ? p.getBoundingClientRect().top : Math.max(0, $(".mi-clock")?.getBoundingClientRect().bottom || 0), roll = (p, d, how = "instant") => (p || window).scrollBy({ top: d, behavior: how });
  /* 広い画面で、欄の下が画面の外にあるとき、欄の全体が見えるまでページを送る */
  const level = (e, how, max = 1e4) => { const p = !narrow.matches && port(e)?.getBoundingClientRect(), d = p ? Math.min(p.bottom + 24 - innerHeight, p.top - 92, max) : 0; if (d > 1) roll(null, d, how); return d > 1; };
  /* 記号の付いた傍線。[{ k 記号, els 傍線の要素 }]。記号は、傍線のすぐ前の「Ａ　」「（ア）」「(1)」か、漢文の傍線の名前 */
  const lines = root => [...root.querySelectorAll(".mi-u, .kt-nm")].map(e => {
    if (e.matches(".kt-nm")) { const els = [e]; for (let x = e; !x.matches(".kt-l1") && (x = x.nextElementSibling);) els.push(x); return { k: nk($(".kt-a", e).textContent), els }; }
    let s = ""; for (let p = e.previousSibling; p && s.length < 8; p = p.previousSibling) s = p.textContent + s; const m = s.match(/(?:[（(]([^（()）]{1,2})[）)]|([Ａ-Ｚ]))[\s　]*$/); return { k: m && nk(m[1] || m[2]), els: [e] };
  }).filter(m => m.k);
  /* 出典は、解いている間は出さない（src が false） */
  function reader(t, src = true) {
    let v = t.v === true && read().view !== "h", sc, bar, kept = null, due = 0, P = 36; /* P は縦書きの 1 行の幅。箱の幅も送る量も、この倍数にして、両端の行が字の途中で切れないようにする */ const box = h("section", { class: "mi-text", "aria-label": "本文" });
    /* 読んでいる所は、端に見えている字の番号 i と、見えている傍線 u で覚える（kept）。箱の大きさや向きが変わったら、そこを出し直す。near は読み始めの端（縦書きは右、横書きは上） */
    const near = () => v ? sc.getBoundingClientRect().right : edge(port(box)) + bar.offsetHeight, ahead = r => v ? near() - r.right : r.top - near(), size = () => v ? sc.clientWidth : (port(box)?.getBoundingClientRect().bottom ?? innerHeight) - near();
    const pos = () => v ? sc.scrollLeft : port(box)?.scrollTop ?? scrollY, snap = (x, how = "instant") => sc.scrollTo({ left: -Math.round(x / P) * P, behavior: how }), move = d => v ? snap(d - sc.scrollLeft) : roll(port(box), d);
    const chars = () => { const w = document.createTreeWalker(sc, NodeFilter.SHOW_TEXT), L = []; let n = 0; while (w.nextNode()) { const x = w.currentNode; if (x.length && !x.parentNode.closest("rt, rp")) { L.push([x, n]); n += x.length; } } return { n, rect: i => { const [x, a] = L.findLast(e => e[1] <= i), g = document.createRange(); g.setStart(x, i - a); g.setEnd(x, i - a + 1); return g.getBoundingClientRect(); } }; };
    const head = () => { const c = chars(); let a = 0, b = c.n - 1; while (a < b) { const m = (a + b) >> 1, q = c.rect(m); if (ahead(q) + (v ? q.width : q.height) / 2 > 0) b = m; else a = m + 1; } return a; };
    const span = m => { const a = ahead(m.els[0].getClientRects()[0]), z = [...m.els.at(-1).getClientRects()].at(-1); return [a, v ? near() - z.left : z.bottom - near()]; }, seen = m => { const [a, z] = span(m); return a > -2 && z < size() + 2; };
    const aim = m => { const [a, z] = span(m), w = size(); move(a - Math.max(9, Math.min(w / 4, w - (z - a) - 9))); }, note = () => Object.assign(kept, { x: pos(), w: sc.clientWidth, h: sc.clientHeight });
    const mark = () => { if (!sc.clientWidth || kept && Math.abs(pos() - kept.x) < 1) return kept; const L = lines(sc), mid = m => Math.abs(span(m)[0] - size() / 2), S = L.filter(seen), i = head(); kept = { i, u: L.indexOf(S.find(m => m.els[0].matches(".mi-ima")) || i && S.sort((a, b) => mid(a) - mid(b))[0]) }; return note(); };
    const back = () => { if (kept.i || v) move(ahead(chars().rect(kept.i)) - 9); const m = lines(sc)[kept.u]; if (m && !seen(m)) aim(m); note(); };
    const fit = () => { if (!v || !kept) return; if (!sc.clientWidth) kept.w = 0; else if (kept.w !== sc.clientWidth || kept.h !== sc.clientHeight) back(); };
    const align = how => { const p = port(box), d = box.getBoundingClientRect().top - edge(p) - 4; if (Math.abs(d) > 1) roll(p, d, how); level(box, how); };
    function draw() {
      const o = v ? { word: tate } : {}, body = el("div", "mi-body", arr(t.body).map(p => tx("p", /^[　「『（]/.test(p) || isEn(p) ? "" : "in", p, o)), arr(t.notes).length > 0 && el("div", "mi-notes", arr(t.notes).map(([w, n]) => h("p", {}, h("b", {}, ...bits(w, o)), "　", ...bits(n, o)))), src && t.src && el("p", "mi-src", bits(moto(t.src), o)));
      sc = h("div", { class: "mi-roll" + (v ? " tate" : ""), tabindex: "0", role: "region", "aria-label": v ? "本文。縦書き。左右の矢印キーで送れます" : "本文" }, body);
      const page = d => snap((Math.round(-sc.scrollLeft / P) + d * Math.max(1, Math.floor(sc.clientWidth / P) - 1)) * P, calm.matches ? "auto" : "smooth"), next = h("button", { type: "button", class: "btn small", onclick: () => page(1) }, "← 続き"), prev = h("button", { type: "button", class: "btn small", onclick: () => page(-1) }, "前へ →");
      const haji = v && h("i", { class: "mi-nozoki", "aria-hidden": "true" }), last = [...body.children].filter(e => e.matches("p:not(.mi-src)")).at(-1);
      const haba = () => { if (!v || !box.clientWidth) return; P = parseFloat(getComputedStyle(body).lineHeight) || 36; const w = Math.floor((box.clientWidth - 2) / P) * P + 2; if (w > P && sc.clientWidth !== w) { sc.style.width = w + "px"; box.style.setProperty("--haba", w + "px"); } };
      const nav = el("div", "mi-turn", next, prev), where = () => { if (haji) haji.hidden = !last || last.getBoundingClientRect().left > sc.getBoundingClientRect().left - 1; const m = sc.scrollWidth - sc.clientWidth; nav.hidden = !v || m < 4; prev.setAttribute("aria-disabled", String(sc.scrollLeft > -4)); next.setAttribute("aria-disabled", String(-sc.scrollLeft > m - 4)); };
      /* 読み始めたら、前書きを上に送って、箱を欄いっぱいに見せる */
      sc.onscroll = () => { where(); if (!v || Math.abs(pos() - (kept?.x ?? 0)) < 1) return; if (port(box)) align(calm.matches ? "instant" : "smooth"); clearTimeout(due); due = setTimeout(mark, 150); };
      sc.onkeydown = e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (!v || !d || e.target !== sc || e.ctrlKey || e.altKey || e.metaKey) return; e.preventDefault(); snap((Math.round(-sc.scrollLeft / P) + d) * P); };
      sc.addEventListener("wheel", e => { if (!v || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; const p = port(box); if (p && e.deltaY > 0) { const d = Math.min(sc.getBoundingClientRect().bottom - p.getBoundingClientRect().bottom, p.scrollHeight - p.clientHeight - p.scrollTop, e.deltaY); if (d > 1) roll(p, d); if (d > 1 || level(box, "instant", e.deltaY)) return e.preventDefault(); } const a = sc.scrollLeft; sc.scrollLeft -= e.deltaY; if (sc.scrollLeft !== a) e.preventDefault(); }, { passive: false });
      const turn = k => { if (k === v) return; mark(); const ima = lines(sc).findIndex(m => m.els[0].matches(".mi-ima")); v = k; const s = read(); s.view = v ? "v" : "h"; write(s); draw(); lines(sc)[ima]?.els.forEach(e => e.classList.add("mi-ima")); $(`.seg button[aria-pressed="true"]`, box).focus({ preventScroll: true }); box.onturn?.(); if (kept.i) { if (v) align(); back(); } else kept = null; };
      const seg = t.v === true && h("div", { class: "seg", role: "group", "aria-label": "本文の向き" }, [[true, "縦書き"], [false, "横書き"]].map(([k, n]) => h("button", { type: "button", "aria-pressed": String(k === v), onclick: () => turn(k) }, n)));
      bar = el("div", "mi-tbar", seg, nav); box.replaceChildren(...all(bar, sc, haji)); ro.disconnect(); ro.observe(sc); ro.observe(box); box.where = () => { haba(); where(); fit(); box.style.setProperty("--tokei", ($(".mi-clock")?.offsetHeight || 0) + "px"); }; haba(); where();
    }
    const ro = new ResizeObserver(() => box.where?.()); later(() => { ro.disconnect(); clearTimeout(due); }); document.fonts?.ready.then(() => box.where?.()); draw();
    return Object.assign(box, { mark, fit, align, show: m => { if (v) align(); else level(box); if (!seen(m)) aim(m); kept = null; mark(); } });
  }
  /* 問題文の段落。「太郎：」のような発言が 2 つ以上あれば、話す人をそろえて並べる */
  function lead(ps) {
    const T = /^((?:\*\*)?[^\s：:「」。、$*]{1,8}(?:\*\*)?)[：:]\s*([\s\S]+)$/, P = ps.map(p => String(p).match(T)).filter(Boolean), talk = P.length > 1, n = Math.max(...P.map(m => plain(m[1]).length));
    return ps.map(p => { if (pic(p)) return zu(p); const m = talk && String(p).match(T); return m ? h("p", { class: "mi-say", style: "--n:" + n }, h("b", {}, plain(m[1])), tx("span", "", m[2])) : tx("p", "", p); });
  }

  /* ── 画面の骨組み ── */
  /* 教科の色の帯。app.js が置いた帯があれば、中身をこの画面のものに替える */
  function band(main, cls, ...kids) { let b = $(":scope > .band > .in", main); if (!b) { b = h("div", { class: "in" }); main.prepend(h("header", { class: "band full" }, b)); } b.parentElement.className = "band full mi-band " + cls; b.parentElement.querySelectorAll(":scope > .art").forEach(x => x.remove()); b.replaceChildren(...all(kids)); return b.parentElement; }
  const crumb = (...x) => el("nav", { class: "crumb", "aria-label": "いまの場所" }, x), title = (t, max = 9) => { const n = width(t); return h("h1", { tabindex: "-1", class: n <= max ? "xl" : n <= 14 ? "l" : null }, bits(t)); };
  const list = u => h("a", { href: "#m-" + u.sub }, NAMES[u.sub] + "の単元"), home = u => h("a", { href: at(u) }, ...bits(u.name));
  /* 進みの線。S = [状態, 読み上げる名前] の列 */
  const dots = (S, name) => h("ol", { class: "steps mi-steps", "aria-label": "進み具合" }, S.map(([c, t], i) => h("li", { class: c || null, "aria-current": c === "cur" ? "step" : null }, String(i + 1), h("span", { class: "vh" }, `${name(i)}${{ ok: "：一度で正解", ng: "：直した", cur: "：いまここ" }[c] || t || "：まだ"}`))));
  const colour = z => fin(z) ? (clean(z) ? "ok" : "ng") : "";
  /* 左に見出し、右に中身を置く 1 段 */
  const part = (cls, side, ...kids) => el("section", "mi-part " + cls, el("div", "mi-side", side), el("div", "mi-main", kids));
  const pill = (href, t, primary, onclick) => h("a", { class: "btn" + (primary ? " primary" : ""), href, ...(onclick ? { onclick } : {}) }, t);

  /* 段の階段。進んだ分だけ、段の上の線が左から白くなる */
  function stairs(u, s, st) {
    const say = { hajime: `${u.lesson.length} 節`, kiso: `${u.basic.length} 問`, kyote: `大問 ${arr(u.kyote).length} つ`, niji: s.ps.length ? `小問 ${s.br.length} つと|問題 ${s.ps.length} 題` : `小問 ${s.br.length} つ` }, fold = t => t.replace(/ /g, "\u00a0").split("|").flatMap((x, i) => i ? [h("wbr"), x] : [x]);
    return h("ol", { class: "mi-stairs" }, dans(u).map((d, i) => { const D = s.dan[d], cur = st?.dan === d; return h("li", { style: `--i:${i};--p:${D.p}`, class: (D.done ? "done" : cur ? "cur" : "") + (i && s.dan[DANS[i - 1]].done ? " up" : "") },
      h("a", { href: d === "hajime" || d === "kyote" ? (cur ? st.href : at(u, d)) : at(u, d) }, h("b", {}, DAN[d]), (D.done || !D.d) && h("span", {}, ...fold(say[d])), h("em", {}, D.done ? "済み" : D.d ? `${D.d} / ${D.n}` : cur ? "ここから" : ""))); }));
  }

  /* ── 単元の地図 ── */
  function map(main, box, sub) {
    const U = units(sub), nm = NAMES[sub]; document.title = nm + "の単元" + SITE;
    if (!U.length) { band(main, "", h("h1", { class: "band-name", tabindex: "-1" }, nm + "の単元")); box.append(h("p", { class: "lead" }, "この教科の単元は、まだ用意できていません。")); return; }
    const { S, N, last, ready, ato } = yotei(sub), saki = sakini(sub, U, S), next = saki ? saki.u : last || ready, any = U.some(u => S.get(u).here), sumi = u => !N.get(u) || dans(u).every(d => d === "niji" || S.get(u).dan[d].done), /* 「はじめて」から「共テ形式」まで済んだ単元。一覧では 1 行にする */ end = U.filter(sumi).length, redo = !next && !saki && U.filter(u => S.get(u).miss.length).sort((a, b) => S.get(b).miss.length - S.get(a).miss.length)[0], st = saki ? saki.st : next && N.get(next), name = next?.name || saki?.name;
    const mt = typeof moshiTsuzuki === "function" && moshiTsuzuki(sub);
    /* 単元にも二次にも手をつけず、通しだけ採点した人には、「はじめの単元」の代わりに、いちばん新しい回の結果へ */
    const ma = !mt && !any && !saki && moshis(sub).map(m => [m, mRec(m)]).filter(([m, x]) => x.st === "fin" && x.log.length && mModoru(m, x).length).sort(([, a], [, b]) => b.log.at(-1).t - a.log.at(-1).t)[0];
    const rv = sub === "sugaku" && typeof reviews === "function" ? reviews().filter(x => x.due <= Date.now()) : [], fuku = rv.length > 0 && h("a", { class: "mi-rev", href: "#p-" + rv[0].p.id }, `復習の日が来た二次の題「${rv[0].p.title}」${rv.length > 1 ? `ほか ${rv.length - 1} 題` : ""}`);
    const nav = $(":scope > .band .sub", main) || crumb(own(NAMES, sub) && h("a", { href: "#" + sub }, nm + "の問題")); /* 教科のメニューがあれば、そのまま残す */
    band(main, "mi-top", h("h1", { class: "mi-h", tabindex: "-1" }, nm + "の単元", end > 0 && h("span", {}, `${U.length} 単元のうち ${end} 単元を通過`)), nav,
      mt ? el("div", "mi-next", h("h2", { class: width(mt.name) <= 9 ? "l" : null }, bits(mt.name)), tx("p", "band-lead", mt.t), pill(mt.href, "模試の続き", true))
        : ma ? el("div", "mi-next", h("h2", { class: width(ma[0].name) <= 9 ? "l" : null }, bits(ma[0].name)), tx("p", "band-lead", `${ma[1].log.at(-1).lim ?? ma[1].log.at(-1).pt} / ${ma[0].full} 点`), pill(at(ma[0]), "戻る単元を見る", true))
        : st ? [el("div", "mi-next", (saki ? saki.k !== "続き" : !last) && h("p", { class: "mi-k" }, saki ? saki.k : any ? "次の単元" : "はじめの単元"), h("h2", { class: width(name) <= 5 ? "xl" : width(name) <= 9 ? "l" : null }, bits(name)), tx("p", "band-lead", st.t), pill(st.href, st.go, true), !saki && ato && pill(N.get(ato).href, `「${plain(ato.name)}」の共テ形式を解く`), fuku), next && stairs(next, S.get(next), st)]
        : el("div", "mi-next", h("h2", { class: "l" }, "すべての単元を通過しました"), redo ? pill(at(redo, "kiso"), `「${plain(redo.name)}」で落とした問を解き直す`, true) : pill("#" + sub, nm + "の問題へ", true), fuku));
    if (!stored) box.append(noStore());
    const courses = [...new Set(U.map(u => u.course))];
    if (typeof oboeruPage === "function") { const L = oboeruPage.row(sub); if (L.length) box.append(h("section", { class: "mi-course", "aria-labelledby": "mi-ck" }, h("h2", { id: "mi-ck" }, "カード"), el("div", "mi-units", L))); }
    box.append(...courses.map((c, ci) => { const us = U.filter(u => u.course === c); return h("section", { class: "mi-course", "aria-labelledby": "mi-c" + ci }, h("h2", { id: "mi-c" + ci }, bits(c)), el("div", "mi-units", us.map(u => {
      const s = S.get(u), n = N.get(u), lack = needs(u).filter(x => !passed(x, S.get(x)));
      const zumi = sumi(u), note = zumi ? ["通過", n && s.dan.niji.on && "二次の途中", s.miss.length > 0 && `落とした問 ${s.miss.length}`].filter(Boolean).join("・") : s.any ? [!s.here ? "" : n.dan === "hajime" ? `第 ${s.sec.findIndex(z => !fin(z)) + 1} 節から` : DAN[n.dan] + (s.dan[n.dan].on ? "の続きから" : "へ"), s.miss.length > 0 && `落とした問 ${s.miss.length}`].filter(Boolean).join("・") : lack.length ? `先に ${lack.map(x => plain(x.name)).join("、")}` : "";
      return h("a", { class: "mi-unit" + (u === next ? " mi-now" : "") + (zumi ? " mi-zumi" : ""), href: at(u) }, h("span", { class: "mi-name" }, h("b", {}, bits(u.name)), note && h("small", {}, note)), s.any && !zumi && h("span", { class: "mi-low" }, dans(u).map((d, i) => h("span", { "aria-hidden": "true" }, h("small", {}, DAN[d]), h("i", { style: `--i:${i};--p:${s.dan[d].p}` }))), h("span", { class: "vh" }, dans(u).map(d => `${DAN[d]}：${s.dan[d].done ? "済み" : s.dan[d].d ? `${s.dan[d].n} のうち ${s.dan[d].d}` : "まだ"}`).join("、"))));
    }))); }));
  }
  const noStore = () => h("p", { class: "msg" }, "この環境では記録を保存できません。ページを閉じると、進み具合は消えます。");

  /* ── 単元の入口とまとめ ── */
  function entry(main, box, u) {
    /* まとめと間違いの例は、習い終えるまで閉じておく。先の段から始めた人には開いておく */
    const s = state(u), osame = e => ["kiso", "kyote", "niji"].some(d => s.dan[d].on || s.dan[d].d) || s.dan.hajime.done ? e : h("details", { class: "mi-zen" }, h("summary", {}, "まとめと、よくある間違い"), e), st = step(u, s), need = needs(u), again = arr(s.r.b.set).some(i => s.bas[i] && !fin(s.bas[i])); document.title = plain(u.name) + SITE;
    band(main, "mi-door", crumb(list(u), h("span", {}, bits(u.course))), title(u.name), tx("p", "band-lead", u.goal), need.length > 0 && el("p", "mi-need", "先にやるとよい単元　", need.flatMap((x, i) => [i > 0 && "、", h("a", { href: at(x) }, ...bits(x.name)), passed(x) && "（済み）"])), stairs(u, s, st));
    if (!stored) box.append(noStore());
    box.append(...all(part("mi-toc", h("h2", {}, `${u.lesson.length} つの節`), h("ol", {}, u.lesson.map((x, i) => h("li", {}, h("a", { href: at(u, "hajime", i + 1) }, h("span", { class: "no" }, String(i + 1)), tx("span", "ti", x.name), fin(s.sec[i]) && h("span", { class: "me" }, "済み")))))),
      /* 基礎を終えるまでは結果がないので、落とした問をじかに開く。r.b.i は、いま開いている問の番号 */
      s.miss.length > 0 && part("mi-toc", h("h2", {}, "落とした問"), s.dan.kiso.done && h("p", {}, `基礎で、一度で正解できなかった問が ${s.miss.length} 問あります。`), el("div", "row", s.dan.kiso.done ? pill(at(u, "kiso"), again ? "解き直しを続ける" : "基礎の結果を見る", false, () => edit(u, r => { r.b.i = u.basic.length; })) : s.miss.map(i => pill(at(u, "kiso"), `問 ${i + 1}`, false, () => edit(u, r => { r.b.i = i; }))))),
      typeof oboeruPage === "function" && oboeruPage.unit(u),
      osame(el("article", "mi-sheet", h("p", { class: "mi-only" }, `${NAMES[u.sub]}　${plain(u.course)}　${plain(u.name)}`),
        part("mi-points", [h("h2", {}, "まとめ"), h("button", { type: "button", class: "link", onclick: () => print() }, "印刷する")], h("dl", {}, arr(u.points).map(([a, b]) => h("div", {}, tx("dt", "", a), tx("dd", "", b))))),
        part("mi-miss", h("h2", {}, "よくある間違い"), h("ul", {}, arr(u.miss).map(([a, b, to]) => h("li", {}, mark(false), el("div", "", tx("p", "mi-bad", a), tx("p", "", b), u.lesson[to] && h("a", { href: at(u, "hajime", to + 1) }, `第 ${to + 1} 節 `, ...bits(u.lesson[to].name)))))))))));
  }

  /* ── はじめて ── 1 画面に 1 節 */
  function lesson(main, box, u, n) {
    const s = state(u), first = s.sec.findIndex(z => !fin(z)), i = n ? Math.min(n, u.lesson.length) - 1 : Math.max(0, first), x = u.lesson[i], K = "h" + i, last = i === u.lesson.length - 1, say = h("p", { class: "vh", role: "status" }), dai = yori(), from = ret && ret.key === u.sub + u.id ? ret : dai ? { href: dai.from, t: `「${dai.name}」` } : null; naosu = !!from;
    document.title = `${plain(x.name)}（${plain(u.name)}）` + SITE; if (!n) try { history.replaceState(history.state, "", at(u, "hajime", i + 1)); } catch { /* 番号のない URL のまま続ける */ }
    const home_ = () => from && pill(from.href, from.t + "に戻る", !$(".btn.primary", chk)); /* 答え合わせのボタンがある間は、そちらを濃くする */
    const steps = () => dots(u.lesson.map((_, j) => { const z = one(look(u), "h" + j, u.lesson[j].check); return [j === i ? "cur" : colour(z)]; }), j => `第 ${j + 1} 節 ${plain(u.lesson[j].name)}`);
    let S = steps(); band(main, "mi-in", crumb(list(u), home(u), from && h("a", { href: from.href }, from.t + "に戻る")), title(x.name, 0), S);
    box.append(say); const fig = x.fig && figBox(x.fig);
    const toc = h("nav", { class: "mi-nav", "aria-label": "節" }, h("ol", {}, u.lesson.map((y, j) => h("li", {}, h("a", { href: at(u, "hajime", j + 1), "aria-current": j === i ? "page" : null }, h("span", { class: "no" }, String(j + 1)), tx("span", "", y.name))))));
    /* 図は文のあと。x.figAt があれば、その数の段落のすぐあとに置く（広い画面では、どちらも右の列） */
    const prose = L => el("div", "mi-prose", L.map(t => pic(t) ? zu(t) : t?.rows ? table(t) : tx("p", "", t))), B = arr(x.body), cutAt = fig && x.figAt < B.length ? x.figAt : B.length;
    const read_ = el("div", "mi-read" + (fig ? " two" : "") + (cutAt < B.length ? " mi-wari" : ""), prose(B.slice(0, cutAt)), fig, cutAt < B.length && prose(B.slice(cutAt)));

    /* 例題。開いた行の数を記録しておき、続きから開く */
    let ex = null; if (x.ex) {
      const N = arr(x.ex.steps), lines = h("ol", { class: "mi-lines" }), tail = el("div", "mi-tail"); let k = Math.min(N.length, Math.max(1, +look(u).ex[i] || 0));
      const save = () => edit(u, r => { r.ex[i] = k; });
      const paint = (a, fresh) => { lines.append(...N.slice(a, k).map(([t, y]) => h("li", { class: fresh ? "new" : null }, tx("p", "mi-line", t), tx("p", "mi-why", y))));
        tail.replaceChildren(...all(k < N.length ? [more, h("button", { type: "button", class: "link", onclick: () => open(N.length) }, `残りの ${N.length - k} 行をすべて開く`)] : h("p", { class: "mi-ans", tabindex: "-1" }, h("span", { class: "mi-k" }, "答え"), tx("span", "", x.ex.a)))); };
      const open = to => { const a = k; k = to; paint(a, true); save(); const end = k === N.length; say.textContent = N.slice(a, k).map(l => `${plain(l[0])}。${plain(l[1])}`).join("。") + (end ? `。答え、${plain(x.ex.a)}` : ""); (end ? $(".mi-ans", tail) : more).focus({ preventScroll: true }); reveal(end ? tail : more); };
      const more = h("button", { type: "button", class: "btn", onclick: () => open(k + 1) }, "次の行"); paint(0);
      ex = el("section", "mi-ex", h("h2", {}, "例題"), tx("p", "mi-exq", wake(x.ex.q)), zus(x.ex.fig), lines, tail);
    }

    /* 確かめの 1 問と、次へ進む所 */
    const foot = h("div", { class: "row mi-foot" }), z = store(u, K, x.check), nextHref = last ? at(u, "kiso") : at(u, "hajime", i + 2), nextT = last ? "基礎へ進む" : `次は、${plain(u.lesson[i + 1].name)}`;
    const feet = () => { const done = fin(z.get()); foot.replaceChildren(...all(home_(), /* 結果から戻って来て、まだ確かめていない人には、次の節をすすめない */ (done || !from) && pill(nextHref, done || last ? nextT : "あとで確かめて次の節へ", done && !from, done || from ? null : () => edit(u, r => { r.ex[i] = +r.ex[i] || 1; }) /* 確かめを後にしても、見た節として残す */), i > 0 && !done && pill(at(u, "hajime", i), "前の節"), done && h("button", { type: "button", class: "link", onclick: () => { z.clear(); chk.replaceWith(chk = quiz()); feet(); redraw(); $("input, .opt", chk)?.focus(); } }, "確かめをもう一度解く"))); };
    const redraw = () => { const t = steps(); S.replaceWith(t); S = t; };
    const quiz = () => live(u, x.check, { id: K, seed: u.id + K, store: z, from: `第 ${i + 1} 節`, q: ".mi-panel", say: t => { say.textContent = t; }, changed: () => { feet(); redraw(); }, next: () => $("a", foot) });
    let chk = quiz(); feet(); hotkeys(box);
    box.append(el("div", "mi-lesson", el("div", "mi-side", toc), el("div", "mi-main", read_, ex, el("section", "mi-panel", h("h2", {}, "確かめ"), chk), foot)));
  }

  /* ── 1 問ずつ解く ── 基礎（b）と二次への橋（n）。o = { key, qs, from(i), end(state) } */
  function runner(u, o) {
    const Q = o.qs, box = h("div", { class: "mi-run" }), say = h("p", { class: "vh", role: "status" }), P = r => { const x = r[o.key], set = arr(x.set).filter(i => Number.isInteger(i) && i >= 0 && i < Q.length); return { set: set.length ? [...new Set(set)] : Q.map((_, i) => i), i: Number.isInteger(x.i) && x.i >= 0 ? x.i : null, r: x.r > 0 ? x.r : 0, fin: !!x.fin }; };
    const z = (r, i) => one(r, o.key + i, Q[i]);
    /* 解き直し。set の問の答えを消して、もう 1 回りする */
    const again = set => { edit(u, r => { set.forEach(i => { delete r.q[o.key + i]; }); r[o.key] = { ...r[o.key], set, i: 0, r: P(r).r + 1 }; }); draw(true); };
    const move = i => { edit(u, r => { r[o.key].i = i; }); draw(true); };
    function draw(focus) {
      const r = look(u), p = P(r), left = p.set.findIndex(i => !fin(z(r, i))), j = left >= 0 && (p.i === null || p.i >= p.set.length) ? left : Math.min(p.i ?? 0, p.set.length); o.steps?.(p, r, j);
      if (left < 0 && j >= p.set.length) { if (!p.fin) edit(u, r => { r[o.key].fin = 1; }); box.replaceChildren(...all(o.end({ again, all: Q.map((_, i) => i), miss: Q.flatMap((_, i) => clean(z(r, i)) ? [] : [i]), set: p.set, round: p.r, z: i => z(r, i) }))); if (focus) { const t = $("h2", box); t.tabIndex = -1; t.focus({ preventScroll: true }); scrollTo({ top: Math.min(scrollY, Math.max(0, box.getBoundingClientRect().top + scrollY - 260)) }); say.textContent = "すべて解き終えました。"; } return; }
      const q = Math.min(j, p.set.length - 1), i = p.set[q], g = Q[i], foot = h("div", { class: "row mi-foot" });
      const feet = () => { const R = look(u), done = fin(z(R, i)), open = p.set.findIndex((v, k) => k > q && !fin(z(R, v))), wrap = p.set.findIndex(v => !fin(z(R, v))), to = open >= 0 ? open : wrap >= 0 ? wrap : p.set.length;
        foot.replaceChildren(...all(done && h("button", { type: "button", class: "btn primary mi-nx", onclick: () => move(to) }, to < p.set.length ? "次の問" : "結果を見る"), q > 0 && h("button", { type: "button", class: "btn", onclick: () => move(q - 1) }, "前の問"))); };
      const quiz = live(u, g, { id: o.key + i, seed: u.id + o.key + i + p.r, store: store(u, o.key + i, g), from: o.from(i), q: ".mi-no", say: t => { say.textContent = t; }, changed: () => { feet(); o.steps?.(P(look(u)), look(u), q); }, next: () => $(".mi-nx", foot) });
      const head = h("h2", { class: "mi-no", tabindex: "-1" }, h("small", {}, "問"), String(i + 1), h("span", {}, p.set.length < Q.length ? `解き直し ${q + 1} / ${p.set.length}` : `/ ${Q.length}`));
      feet(); box.replaceChildren(part("mi-one", head, el("div", "mi-panel", quiz), foot)); if (focus) { head.focus({ preventScroll: true }); const y = box.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .5) scrollBy(0, y - 24); }
    }
    draw(false); hotkeys(box); return el("div", "mi-runbox", say, box);
  }
  /* 弱い節。間違えた問の戻る節を数える */
  const weak = (u, gs) => { const n = {}; gs.forEach(g => { if (u.lesson[g.to] && !jiimi(u, g)) n[g.to] = (n[g.to] || 0) + 1; }); return Object.entries(n).map(([k, v]) => [+k, v]).sort((a, b) => b[1] - a[1] || a[0] - b[0]); };
  const weakList = (u, w, from, q) => h("ul", { class: "mi-weak" }, w.map(([i, n]) => h("li", {}, h("a", { href: at(u, "hajime", i + 1), onclick: leave(u, from, q(i)) }, h("span", { class: "no" }, String(i + 1)), tx("span", "ti", u.lesson[i].name)), h("span", { class: "me" }, `${n} 問`))));
  /* 大きな点。満点なら朱の丸で囲む */
  const score = (ok, n, unit) => h("p", { class: "mi-score" + (ok === n ? " full fresh" : "") }, h("b", {}, String(ok)), h("span", {}, `/ ${n} ${unit}`), ok === n && mark(true, true));

  function kiso(main, box, u) {
    const name = plain(u.name) + "の基礎"; document.title = name + SITE; let S = h("ol"); band(main, "mi-in", crumb(list(u), home(u)), h("h1", { tabindex: "-1" }, bits(u.name), "の基礎"), S);
    box.append(runner(u, { key: "b", qs: u.basic, from: i => `基礎の問 ${i + 1}`,
      steps: (p, r, j) => { const t = dots(u.basic.map((g, i) => [p.set[j] === i ? "cur" : colour(one(r, "b" + i, g))]), i => `問 ${i + 1}`); S.replaceWith(t); S = t; },
      end: e => { const n = u.basic.length, m = e.miss, w = weak(u, m.map(i => u.basic[i])), Y = yotei(u.sub), nx = Y.ato && passed(u) && (Y.last || Y.ready), mae = nx && !Y.last && nx.order < u.order, /* 並びで前の単元なら、すすめない */
        go = nx && !mae && pill(Y.N.get(nx).href, `${Y.last ? "途中の" : "次の"}単元「${plain(nx.name)}」へ進む`, !m.length), on = [go, pill(at(u, "kyote"), "共テ形式へ進む", !m.length && !go)];
        return part("mi-end", h("h2", {}, e.round && e.set.length < n ? "解き直しの結果" : "基礎の結果"), score(n - m.length, n, "問を一度で正解"),
          w.length > 0 && el("div", "", h("h3", {}, "弱い節"), weakList(u, w, "基礎の結果", () => ".mi-end")),
          el("div", "row", m.length > 0 && h("button", { type: "button", class: "btn primary", onclick: () => e.again(m) }, `落とした ${m.length} 問を解き直す`), on, h("button", { type: "button", class: "link", onclick: () => e.again(e.all) }, "はじめから解き直す"))); } }));
  }

  /* ── 二次 ── */
  function niji(main, box, u) {
    const N = obj(u.niji), ps = probs(u), ST = ["", "途中", "解き終えた"], pre = tx("p", "lead mi-note", String(N.note || "").replace(/下の(?=(はじめの|最後の)?小問)/g, ps.length ? "" : "$&")), dai2 = ps.length > 0 && part("mi-probs", h("h2", {}, "二次の問題"), pre, h("ul", {}, ps.map(p => h("li", {}, h("a", { href: p.href }, tx("span", "ti", p.title), h("span", { class: "me" }, p.meta), p.st > 0 && h("span", { class: "mi-st" + (p.st === 2 ? " ok" : "") }, p.mita ? "見比べた" : ST[p.st])))))); document.title = plain(u.name) + "の二次" + SITE; band(main, "mi-in", crumb(list(u), home(u)), h("h1", { tabindex: "-1" }, bits(u.name), "の二次"));
    /* 前書きは、二次の問題の見出しの次に置く。開いたら、すぐ問 1 が見えるように */
    if (!dai2) box.append(pre);
    if (arr(N.bridge).length) box.append(runner(u, { key: "n", qs: N.bridge, from: i => `二次の小問 ${i + 1}`, end: e => { const n = N.bridge.length, m = e.miss, w = weak(u, m.map(i => N.bridge[i]));
      return part("mi-end", h("h2", {}, "小問の結果"), score(n - m.length, n, "問を一度で正解"), w.length > 0 && el("div", "", h("h3", {}, "弱い節"), weakList(u, w, "小問の結果", () => ".mi-end")), el("div", "row", m.length > 0 && h("button", { type: "button", class: "btn", onclick: () => e.again(m) }, `落とした ${m.length} 問を解き直す`), h("button", { type: "button", class: "link", onclick: () => e.again(e.all) }, "はじめから解き直す"))); } }));
    if (dai2) box.append(dai2);
    box.append(el("div", "row", pill(at(u), "この単元のまとめを見る")));
  }

  /* ── 共テ形式と通しに共通の部品 ── */
  const clock = ms => `${Math.floor(ms / 6e4)}:${String(Math.floor(ms / 1e3) % 60).padStart(2, "0")}`, spent = x => x.ms + (x.at ? Math.min(Math.max(0, Date.now() - x.at), 12e4) : 0);
  /* 時計。5 秒ごとに書きとめ、2 分より長く途切れたら（閉じていた、端末が眠っていた）そこで止める。
     o = { now, save: 記録の読み書き, face(ms): 出す時間, goal: 添える文字, say, ends: 片づけの列, again: 閉じる前に動いていたら、開いたときに続きから動かす, tick(記録, ms) } */
  function timer(o) {
    const { now, save, say } = o, time = h("p", { class: "mi-time" }), toggle = h("button", { type: "button", class: "btn small" });
    const paint = () => { const y = now(), run = !!y.at; time.hidden = toggle.hidden = !!y.off; /* 計らずに始めた回では、時計を出さない */ time.replaceChildren(o.face(spent(y)), h("small", {}, o.goal)); toggle.textContent = run ? "止める" : !y.ms ? "計り始める" : "再開する"; toggle.setAttribute("aria-pressed", String(run)); o.tick?.(y, spent(y)); };
    const beat = force => { const y = now(); if (!y.at) return; const d = Date.now() - y.at; if (d > 12e4) { save(z => { z.at = 0; }); say.textContent = "時計を止めました。"; } else if (force || d >= 5e3) save(z => { z.ms += d; z.at = Date.now(); }); };
    toggle.onclick = () => { const y = now(); if (y.at) { save(z => { z.ms = spent(z); z.at = 0; }); say.textContent = "時計を止めました。"; } else { save(z => { z.at = Date.now(); z.off = false; }); say.textContent = "時計を動かしました。"; } paint(); };
    const at_ = now().at; if (at_ && Date.now() - at_ > 3e4) save(z => { z.at = o.again ? Date.now() : 0; }); const id = setInterval(() => { beat(false); paint(); }, 1000); o.ends.push(() => clearInterval(id)); paint(); return { time, toggle, beat };
  }
  /* あとでまとめて採点する答案。a は { 設問: 答え }。書きかえたら少し待って put(答案) で記録する */
  const blank = (g, a) => a === undefined || !!KIND[g.type]?.judge(g, a).err;
  function answers(Q, a, put) {
    const ans = { ...a }; let dirty = 0; Object.keys(ans).forEach(i => { if (!Q[i] || !valid(Q[i], ans[i])) delete ans[i]; });
    const flush = () => { clearTimeout(dirty); if (dirty) { dirty = 0; put({ ...ans }); } };
    return { ans, flush, empty: i => blank(Q[i], ans[i]), item: (i, x, upd) => h("div", { class: "mi-live" }, ...ask(Q[i], { ...x, id: "k" + i, tries: [], value: ans[i], set: v => { if (v === undefined) delete ans[i]; else ans[i] = v; clearTimeout(dirty); dirty = setTimeout(flush, 250); upd(); } })) };
  }
  const judged = (Q, A) => Q.map((g, i) => { const a = valid(g, A[i]) ? A[i] : undefined; return { ok: a !== undefined && !!KIND[g.type].judge(g, a).ok, a: a === undefined ? [] : [a], none: a === undefined }; });
  const qhead = (i, end, no) => h("h3", { class: "mi-qh", id: "mi-q" + (i + 1), tabindex: "-1" }, no || `問 ${i + 1}`, end);
  /* 通しの設問。どの文も「(1)」か「(1) の続き」で始まる大問では、それを見出しに移し、「問 1」は出さない。[見出し, 文から番号を外した問] の列 */
  const mQs = p => { const M = p.qs.map(g => String(g.q).match(/^(\(\d\)(?: の続き)?)[\s　]*([\s\S]+)$/)); return p.qs.map((g, i) => M.every(Boolean) ? [M[i][1], { ...g, q: M[i][2] }] : ["", g]); };
  const verdict = z => z.none ? h("small", {}, "答えていません") : mark(z.ok);
  /* 採点のあとの、設問ごとの正誤と解説。back_(g, i) は戻る節へのリンクを作る関数を返す */
  const marked = (P, Q, res, run, back_, end = i => verdict(res[i]), no = []) => h("ol", { class: "mi-qs" }, Q.map((g, i) => h("li", {}, qhead(i, end(i), no[i]), h("div", { class: "mi-live" }, ...ask(g, { id: "k" + i, seed: run + i, tries: res[i].a, fin: true, review: true, word: P.word(g), sk: res[i].z?.sk, back: back_(g, i) }), res[i].none && back_(g, i)()))));
  /* 問題文の欄。k は大問、ends は片づけの列。広い画面では左に残り、狭い画面では下から引き出せる。shut_ なら、狭い画面でははじめから閉じておく（採点のあと） */
  /* 解き方を指示するだけの短い前置きか。どの問いも独立している大問と、どの問いにも自分の音声がある大問。原子量や定数など、見返す数があれば短くても残す */
  const maeoki = k => !k.text && !k.table && !k.fig && arr(k.lead).every(t => typeof t === "string") && (arr(k.qs).every(g => [g.fig].flat().some(f => f?.koe)) || /独立|互いに関係しない/.test(arr(k.lead).join()) && !/\d/.test(arr(k.lead).join("").split("。").filter(t => !/問/.test(t)).join()));
  /* 題の大きさを本番と比べる前置き。これも解く人には要らない */
  const ookisa = t => typeof t === "string" && /^(【題の大きさ】|(この)?本文は約 ?\d+ 字)|実物の本文は約/.test(t);
  /* 字数の断り書きと、漢文の原文を確かめた先のアドレスは、解く人には要らないので出さない（教材には残す） */
  const jisu = t => typeof t === "string" ? t.replace(/（[^（）]*(?:実物は|実際の共通テストは)[^（）]*字[^（）]*）/g, "") : t, moto = t => typeof t === "string" ? t.replace(/原文は、[^。]*https?:[^。]*。/g, "") : t;
  function pane(k, ends, shut_) {
    const no = maeoki(k); if (no) shut_ = false; const shut = h("button", { type: "button", class: "btn small", onclick: () => close(true) }, "閉じる"), fig = k.fig && figBox(k.fig), book = k.text && reader(k.text, !!shut_),
      /* 訳は採点のあとだけ。zen = [[見出し, 段落, …], …]。引き出しでは、帯のボタン yaku で本文と切りかえる（本文の続きに置くと、引き出しの外に出て見えない） */
      zen = shut_ && k.zen && h("details", { class: "mi-zen" }, h("summary", {}, "本文全体の訳"), k.zen.flatMap(([t, ...p]) => [h("h3", {}, t), ...lead(p)])), yaku = zen && h("button", { type: "button", class: "btn small", onclick: () => { zen.open = !zen.open; if (zen.open) text.scrollTop = 0; else if (book) book.align("instant"); } }, "訳を見る"),
      inner = el("div", "mi-paper", el("div", "mi-pbar", h("b", {}, "問題文"), yaku, shut), el("div", "mi-lead", zen, lead(arr(k.lead).filter(t => !ookisa(t)).map(jisu)), book, k.table && table(k.table), fig));
    if (zen) zen.ontoggle = () => { yaku.textContent = zen.open ? "本文を見る" : "訳を見る"; };
    const peek = h("button", { type: "button", class: "btn primary mi-peek", onclick: () => open() }, shut_ && k.zen ? "問題文と訳を見る" : shut_ && [k.fig, k.lead].flat().some(f => f?.koe) ? "音声と英文を見る" : "問題文を見る"), wrap = h("section", { class: "mi-pane" + (shut_ ? " mi-shut" : ""), "aria-label": "問題文" }, ...all(inner, !no && peek)); inner.tabIndex = -1;
    /* 引き出し。前に見ていた所（top）か、本文の頭から開く。本文を読み進めていたら、その所を出す。閉じたら、開いたボタンに戻る */
    let from = peek, top = null, last, trip = null; const text = $(".mi-lead", inner), open = (by = peek) => { from = by; if (wrap.classList.contains("up")) return; const now = book?.mark(); wrap.style.minHeight = wrap.offsetHeight + "px"; wrap.classList.add("up"); book?.fit(); if (book && (top === null || now !== last)) book.align(); else text.scrollTop = top; inner.focus({ preventScroll: true }); };
    const close = f => { if (!wrap.classList.contains("up")) return; last = book?.mark(); top = text.scrollTop; wrap.classList.remove("up"); wrap.style.minHeight = ""; book?.fit(); if (trip && Math.abs(scrollY - trip[1]) < 2) roll(null, trip[0] - scrollY); trip = null; if (f) { (from.isConnected ? from : peek).focus({ preventScroll: true }); if (document.activeElement === document.body) inner.focus({ preventScroll: true }); } };
    /* 押した設問が引き出しに隠れるときは、引き出しの上に出す。閉じたら元の所（trip）に戻す */
    const lift = by => { const e = edge(null), room = innerHeight - inner.offsetHeight - e, b = by.getBoundingClientRect(), q = by.closest(".mi-q").getBoundingClientRect(); if (b.top > e && b.bottom < e + room) return; const y = scrollY; roll(null, (b.bottom - q.top < room - 24 ? q.top : b.top) - e - 12); trip = [trip ? trip[0] : y, scrollY]; };
    /* 設問の文の中の「傍線部Ａ」を、本文のその傍線を見せるボタンにする。本文に同じ記号の傍線があるときだけ */
    const show = (k, by) => { const m = lines(text).find(m => m.k === k); if (!m) return; text.querySelectorAll(".mi-ima").forEach(e => e.classList.remove("mi-ima")); m.els.forEach(e => e.classList.add("mi-ima")); if (narrow.matches) { open(by); lift(by); } if (book?.contains(m.els[0])) return book.show(m); level(text); const p = port(text), b = p.getBoundingClientRect(), r = m.els[0].getBoundingClientRect(); if (r.top < b.top || r.bottom > b.bottom) roll(p, r.top - b.top - p.clientHeight / 4); };
    const names = new Set(lines(text).map(m => m.k)), JA = /(?:二重)?[傍波下]線部?\s*(?:[（(]([^（()）]{1,2})[）)]|([Ａ-Ｚ]))|[（(]([^（()）]{1,2})[）)]|([Ａ-Ｚ])(?=[「『、〜～・と])/g, EN = /(comment )?\((\d)\)/g; /* 後読み（?<= の形）は iOS 16.3 までの Safari で読めず、ファイルごと止まる。前の字は下で見る */
    const sen = (m, s, en) => en ? !m[1] && m[2] : m[1] || m[2] || (/[、〜～・と]/.test(s[m.index - 1] || "") || m[3] && m.index === 0 && s[m[0].length] === "「") && (m[3] || m[4]);
    wrap.word = g => { const en = isEn(g.q); if (!names.size || !en && !/[傍波下]線|^[（(][^（()）]{1,2}[）)]「/.test(g.q)) return; return s => { const out = []; let i = 0; for (const m of s.matchAll(en ? EN : JA)) { const g = sen(m, s, en), k = g && nk(g); if (!k || !names.has(k)) continue; const b = h("button", { type: "button", class: "mi-sen", "aria-label": m[0] + "を本文で見る", onclick: () => show(k, b) }, m[0]); out.push(s.slice(i, m.index), b); i = m.index + m[0].length; } return [...out, s.slice(i)].filter(x => x !== ""); }; };
    wrap.onkeydown = e => { if (e.key === "Escape") close(true); }; const io = new IntersectionObserver(es => { const e = es.at(-1), b = e.boundingClientRect; wrap.classList.toggle("past", !no && !e.isIntersecting && b.bottom < 90); if (e.isIntersecting && b.bottom > 200) close(false); }, { rootMargin: "-80px 0px 0px 0px", threshold: [0, .02] }); io.observe(wrap);
    /* 広い画面で少しだけはみ出すときは、字と行をつめて、中を送らずに読めるようにする。つめても収まらない長い文は、そのままの大きさで送る */
    const over = () => inner.scrollHeight > inner.clientHeight + 1, fit = () => {
      /* 箱の 3 つぶんより長い縦書きの本文は、箱を欄いっぱいに高くして、前書きは上に送る。ほかで欄からはみ出すときは、まず字を詰める。まだ出るなら縦書きの箱を残りの高さにする。残りが 320px より低いときは、どちらもせずに欄の中を送る */
      const y = inner.scrollTop, tall = n => n >= 320 && !inner.style.setProperty("--nokori", n + "px"); inner.classList.remove("mi-tight"); inner.style.removeProperty("--nokori"); if (narrow.matches) return;
      const roll = $(".mi-roll.tate", inner); if (roll && roll.scrollWidth > roll.clientWidth * 3 && tall(Math.min(800, inner.clientHeight - 4 - book.offsetHeight + roll.offsetHeight))) { inner.scrollTop = y; return; }
      if (!over()) return; inner.classList.add("mi-tight"); if (!over()) return; if (!roll || !tall(Math.floor(inner.clientHeight - inner.scrollHeight + roll.offsetHeight))) inner.classList.remove("mi-tight"); inner.scrollTop = y;
    };
    let due = 0; const soon = () => { cancelAnimationFrame(due); due = requestAnimationFrame(fit); }, ro = new ResizeObserver(soon); ro.observe(text); addEventListener("resize", soon); ends.push(() => { cancelAnimationFrame(due); ro.disconnect(); removeEventListener("resize", soon); });
    if (book) book.onturn = fit; const wide = () => { if (!narrow.matches) close(false); }; narrow.addEventListener("change", wide); ends.push(() => { io.disconnect(); narrow.removeEventListener("change", wide); }); return wrap;
  }

  /* ── 共テ形式 ── 大問ごと */
  function kyote(main, box, u, n) {
    const L = arr(u.kyote), s0 = state(u); if (!L.length) { box.append(h("p", { class: "lead" }, "この単元の共テ形式は、まだ用意できていません。")); return; }
    const on = s0.big.findIndex(k => k.st === "on"), un = s0.big.findIndex(k => !k.log.length), idx = n ? Math.min(n, L.length) - 1 : on >= 0 ? on : Math.max(0, un), k = L[idx], Q = arr(k.qs), key = i => `k${k.id}.${i}`, now = () => big(look(u), k), save = fn => edit(u, r => { const x = big(r, k); fn(x, r); r.k[k.id] = x; });
    document.title = `${plain(k.title)}（${plain(u.name)}）` + SITE; if (!n) try { history.replaceState(history.state, "", at(u, "kyote", idx + 1)); } catch { /* 番号のない URL のまま続ける */ }
    band(main, "mi-in", crumb(list(u), home(u), h("span", {}, "共テ形式")), title(k.title, 0), h("nav", { class: "sub", "aria-label": "共テ形式の大問" }, L.map((x, i) => h("a", { href: at(u, "kyote", i + 1), "aria-current": i === idx ? "page" : null }, `第 ${i + 1} 問`, s0.big[i].log.length > 0 && h("span", { class: "vh" }, "（済み）")))));
    const say = h("p", { class: "vh", role: "status" }), body = h("div", { class: "mi-kyote" }); box.append(say, body); const ends = [], stop = () => ends.splice(0).forEach(f => f()); later(stop);
    const draw = focus => { stop(); const x = now(); body.replaceChildren(...all(x.st === "on" ? solve(x) : x.st === "fin" ? review(x) : cover(x))); if (focus) { const t = $("h2, .mi-time:not([hidden]), .mi-count, legend", body); t.tabIndex = -1; t.focus({ preventScroll: true }); if (body.getBoundingClientRect().top < 0) scrollBy(0, body.getBoundingClientRect().top - 24); } };

    /* はじめる前。解き方と、時間を計るかを決める */
    function cover(x) {
      const best = x.log.at(-1); let m = x.m; const pick = [["all", "全部答えてから採点する", "本番と同じ進め方"], ["each", "1 問ずつ確かめる", "解説を読みながら進む"]];
      const start = timed => { save((y, r) => { Q.forEach((_, i) => { delete r.q[key(i)]; }); Object.assign(y, { st: "on", m, a: {}, ms: 0, at: timed ? Date.now() : 0, off: !timed, run: y.run + 1 }); }); draw(true); };
      return part("mi-cover", [h("p", { class: "mi-big" }, String(k.min), h("small", {}, "分")), !(/小問|漢字/.test(k.title) && new RegExp(`${Q.length} ?[つ問題]`).test(k.title)) && h("p", { class: "quiet" }, `設問 ${Q.length} つ`)], /* 題の名が「小問 5 つ」なら、同じ数を 2 度言わない */
        h("fieldset", { class: "mi-mode" }, h("legend", {}, "解き方"), pick.map(([v, a, b]) => h("label", {}, h("input", { type: "radio", name: "mi-mode", value: v, checked: m === v, onchange: () => { m = v; } }), h("span", {}, h("b", {}, a), h("small", {}, b))))),
        el("div", "row", h("button", { type: "button", class: "btn primary", onclick: () => start(true) }, "時間を計って始める"), h("button", { type: "button", class: "btn", onclick: () => start(false) }, "計らずに始める")),
        best && h("p", { class: "quiet" }, `前回は ${best.n} 問のうち ${best.ok} 問正解${best.ms ? `、${clock(best.ms)}` : ""}`));
    }

    function solve(x0) {
      const each = x0.m === "each", told = /約分/.test(arr(k.lead).join()), { flush, empty, item } = answers(Q, x0.a, a => save(z => { z.a = a; })), run = u.id + k.id + x0.run, count = h("p", { class: "mi-count" }), msg = msgLine(); const warned = twice();
      const { time, toggle, beat } = timer({ now, save, say, ends, face: clock, goal: `めやす ${k.min} 分` });
      const hide = () => { flush(); beat(true); }; addEventListener("pagehide", hide); ends.push(() => { flush(); removeEventListener("pagehide", hide); });
      const Z = i => one(look(u), key(i), Q[i]), tally = () => { const d = Q.filter((_, i) => each ? fin(Z(i)) : !empty(i)).length; count.textContent = `${d} / ${Q.length} 問`; return d; };
      const finish = () => { flush(); save((z, r) => { z.ms = spent(z); z.at = 0; z.st = "fin"; const ok = Q.filter((g, i) => each ? clean(one(r, key(i), g)) : z.a[i] !== undefined && KIND[g.type].judge(g, z.a[i]).ok).length; z.log = [...z.log, { t: Date.now(), ms: Math.round(z.ms), ok, n: Q.length, m: z.m }].slice(-10); }); draw(true); say.textContent = "採点しました。"; };
      const end = h("button", { type: "button", class: "btn primary", onkeydown: once, onclick: () => { if (each) return finish(); const e = Q.flatMap((_, i) => empty(i) ? [i] : []), w = e.join(); if (e.length && !warned(w)) { msg.replaceChildren(...e.flatMap((i, j) => [j > 0 && "、", h("a", { href: "#mi-q" + (i + 1), onclick: ev => { ev.preventDefault(); const t = $("#mi-q" + (i + 1), body); t.scrollIntoView({ block: "center" }); t.focus({ preventScroll: true }); } }, `問 ${i + 1}`)]).filter(Boolean), "がまだ答えられていません。もう一度押すと、このまま採点します。"); return; } finish(); } }, each ? "結果を見る" : "採点する");
      const P = pane(k, ends), foot = h("div", { class: "mi-foot" }, end, msg), upd = () => { const d = tally(); foot.hidden = each && d < Q.length; if (!each) msg.textContent = ""; warned.off(); }; upd();
      const qs = h("ol", { class: "mi-qs" }, Q.map((g, i) => h("li", {}, qhead(i), each ? live(u, g, { id: "k" + i, seed: run + i, told, word: P.word(g), store: store(u, key(i), g), from: `共テ形式 第 ${idx + 1} 問`, q: "#mi-q" + (i + 1), say: t => { say.textContent = t; }, changed: upd, next: () => fin(Z(i)) && $(`#mi-q${i + 2}`, body) || end })
        : item(i, { seed: run + i, told, word: P.word(g) }, upd))));
      return [el("div", "mi-clock", time, toggle, count), el("div", "mi-desk", P, el("div", "", qs, foot))];
    }

    /* 採点のあと。設問ごとの正誤と解説 */
    function review(x) {
      const r = look(u), run = u.id + k.id + x.run, res = x.m === "each" ? Q.map((g, i) => { const z = one(r, key(i), g); return { ok: clean(z), a: z.a, z }; }) : judged(Q, x.a);
      const ok = res.filter(z => z.ok).length, P = pane(k, ends, true), w = weak(u, Q.filter((g, i) => !res[i].ok && !soto(g, x.m === "each" ? res[i].a.filter(a => !KIND[g.type].judge(g, a).ok) : res[i].a))), prev = x.log.at(-2), from = `共テ形式 第 ${idx + 1} 問`, spot = to => "#mi-q" + (Q.findIndex((g, i) => !res[i].ok && g.to === to) + 1);
      const on = (href, t) => pill(href, t, true);
      return [part("mi-end", [h("h2", {}, "採点の結果")], el("div", "mi-sums", score(ok, Q.length, "問 正解"), x.ms > 0 && h("p", { class: "mi-score" }, h("b", {}, clock(x.ms)), h("span", {}, `めやす ${k.min} 分`))), prev && h("p", { class: "quiet" }, `前の回は ${prev.ok} 問正解${prev.ms ? `、${clock(prev.ms)}` : ""}`),
        w.length > 0 && el("div", "", h("h3", {}, "弱い節"), weakList(u, w, from, spot)), el("div", "row", idx + 1 < L.length ? on(at(u, "kyote", idx + 2), `第 ${idx + 2} 問へ進む`) : u.niji ? on(at(u, "niji"), "二次へ進む") : on(at(u), "この単元のまとめを見る"), h("button", { type: "button", class: "btn", onclick: () => { save(y => { y.st = ""; }); draw(true); } }, "もう一度解く"))),
        el("div", "mi-desk", P, marked(P, Q, res, run, (g, i) => kaeri(u, g, from, "#mi-q" + (i + 1))))];
    }
    draw(false);
  }

  /* ── 共通テストの通し ── 1 科目を本番の時間で解く。データは MOSHI.list（形は tools/BRIEF-moshi.md）。アドレスは #m-<教科>-<通しのid>（-大問の番号）
     記録は localStorage の kyodai-moshi だけに書く：
     { v: 1, m: { "<教科>.<id>": { h: 問の文の印, st: "on" 解いている・"fin" 採点した, a: { "<大問id>.<設問>": 答え }, pk: [選んだ大問], i: いま開いている大問,
         ms, at, t: 最後に触れた時刻, off: 計っていない, lim: 時間が来たときの答案, run: 何回目か, log: [{ t, ms, pt, full, lim: 時間内の点（時間のあとも解いた回だけ） }]（10 回まで） } } } */
  const MKEY = "kyodai-moshi"; let mMem = null, mStored = true;
  const moshis = sub => arr(typeof MOSHI === "undefined" ? [] : MOSHI.list).filter(m => m && m.sub === sub && m.id && arr(m.parts).length).sort((a, b) => a.order - b.order);
  const mAll = () => { let o = mMem; if (mStored) try { o = JSON.parse(localStorage.getItem(MKEY) || "null"); } catch { /* 読めない記録は使わない */ } return { v: 1, m: { ...obj(obj(o).m) } }; };
  const mFrom = m => arr(m.pick?.from), mIn = (m, x, j) => !mFrom(m).includes(j) || x.pk.includes(j), mKey = (p, i) => p.id + "." + i;
  function mRec(m, s = mAll()) {
    const x = obj(s.m[m.sub + "." + m.id]), H = hash(m.parts.map(p => p.id + bigSig(p)).join()), ok = x.h === H, F = mFrom(m);
    return { h: H, st: ok && (x.st === "on" || x.st === "fin") ? x.st : "", a: ok ? { ...obj(x.a) } : {}, pk: Array.isArray(x.pk) ? F.filter(j => x.pk.includes(j)).slice(0, m.pick?.n) : F.slice(0, m.pick?.n), i: Number.isInteger(x.i) && x.i >= 0 && x.i < m.parts.length ? x.i : 0,
      ms: ok && x.ms > 0 ? x.ms : 0, at: ok && x.at > 0 ? x.at : 0, t: ok && x.t > 0 ? x.t : 0, off: ok && !!x.off, lim: ok && x.lim && typeof x.lim === "object" ? obj(x.lim) : null, run: x.run > 0 ? x.run : 0, log: arr(x.log).filter(e => e && e.t > 0 && e.pt >= 0 && e.full > 0) };
  }
  const mEdit = (m, fn) => { const s = mAll(), x = mRec(m, s); fn(x); x.t = Date.now(); s.m[m.sub + "." + m.id] = x; mMem = s; try { localStorage.setItem(MKEY, JSON.stringify(s)); mStored = true; } catch { mStored = false; } };
  const mPart = (p, a) => Object.fromEntries(arr(p.qs).map((_, i) => [i, a[mKey(p, i)]]).filter(e => e[1] !== undefined));
  /* 大問ごとの正誤と点、選んだ分の合計 */
  const mScore = (m, x, a = x.a) => { const P = m.parts.map(p => { const res = judged(p.qs, mPart(p, a)); return { res, pt: p.qs.reduce((s, g, i) => s + (res[i].ok ? g.pt : 0), 0) }; }); return { P, pt: P.reduce((s, z, j) => s + (mIn(m, x, j) ? z.pt : 0), 0) }; };
  /* 大問 1 つの、答えていない問の数。続きから開く大問は、最後に開いていた大問か、そこに答え終えていれば次の答え終えていない大問。どれも終えていれば -1 */
  const mNokori = (p, a) => p.qs.filter((g, i) => { const v = a[mKey(p, i)]; return !valid(g, v) || blank(g, v); }).length;
  const mTsugi = (m, x) => { const L = m.parts.flatMap((p, j) => mIn(m, x, j) && mNokori(p, x.a) ? [j] : []); return L.includes(x.i) ? x.i : L.find(j => j > x.i) ?? L[0] ?? -1; };
  const mDoko = (m, x) => { const p = m.parts[mTsugi(m, x)]; return !p ? "あとは採点" : p.no + (mNokori(p, x.a) < p.qs.length ? "の途中" : "から"); };
  /* 1 回の点。時間のあとも解いた回は、時間内の点 lim を先に言う */
  const mLast = e => `${e.lim >= 0 ? e.lim : e.pt} / ${e.full} 点${e.lim >= 0 && e.lim !== e.pt ? `（時間のあとも解いて ${e.pt} 点）` : ""}${e.ms ? `、${clock(e.ms)}` : ""}`;
  const mUnit = (m, g) => units(m.sub).find(u => u.id === g.modoru && u.lesson[g.to]);
  /* 採点した通しから戻る単元。落とした点の大きい順。1 問も手をつけなかった大問は、ほかに解いた大問があれば外す */
  const mModoru = (m, x, S = mScore(m, x)) => { const W = new Map(), te = S.P.map((s, j) => mIn(m, x, j) && s.res.some(r => !r.none)); m.parts.forEach((p, j) => { if (mIn(m, x, j) && (te[j] || !te.some(Boolean))) p.qs.forEach((g, i) => { const r = S.P[j].res[i], u = !r.ok && !soto(g, r.a) && mUnit(m, g), k = u && u.id + "." + g.to; if (u) W.set(k, { u, to: g.to, pt: (W.get(k)?.pt || 0) + g.pt }); }); }); return [...W.values()].sort((a, b) => b.pt - a.pt || a.u.order - b.u.order || a.to - b.to); };
  /* 「模試」の頁（exam.js、exam-kyoka.js）の上に出す、科目ごとの 1 行。やりかけの通しを先に出す */
  const mRows = sub => { const M = moshis(sub).map(m => [m, mRec(m)]).sort(([, a], [, b]) => (b.st === "on") - (a.st === "on")); return M.length > 0 && h("section", { class: "mi-course", "aria-labelledby": "mi-ct" }, h("h2", { id: "mi-ct" }, "共通テストの通し"), el("div", "mi-units", M.map(([m, x]) => { const e = x.log.at(-1); return h("a", { class: "mi-unit" + (x.st === "on" ? " mi-now" : ""), href: at(m) }, h("span", { class: "mi-name" }, tx("b", "", m.name), h("small", {}, `${m.min} 分`)), h("span", { class: "mi-was" }, x.st === "on" ? `続き　${mDoko(m, x)}` : e ? `前回 ${mLast(e)}` : "")); }))); };
  const lobby = m => h("a", { href: m.sub === "sugaku" ? "#exam" : "#exam-" + m.sub }, NAMES[m.sub] + "の模試");

  function moshi(main, box, m, n) {
    const P = m.parts, now = () => mRec(m), save = fn => mEdit(m, fn), name = plain(m.name), many = m.pick?.n, ends = [], stop = () => ends.splice(0).forEach(f => f()); later(stop);
    const url = (...x) => { try { history.replaceState(history.state, "", at(m, ...x)); } catch { /* いまの URL のまま続ける */ } }, note = p => `${p.pt} 点　めやす ${p.min} 分`, head = p => title(`${p.no}　${p.title}`, 0);
    const draw = focus => { stop(); box.replaceChildren(); const x = now(), k = mTsugi(m, x), j = Math.min(n || (k < 0 ? x.i : k) + 1, P.length) - 1; if (!mStored) box.append(noStore()); yet = x.st === "on"; if (yet) solve(x, j); else if (x.st !== "fin") cover(x); else if (n) explain(x, j); else result(x); if (focus) { $("h1", main).focus({ preventScroll: true }); scrollTo(0, 0); } };
    /* 大問を選ぶ印。決まった数より多くは選べない */
    const picker = (msg, done) => j => { const b = h("input", { type: "checkbox", checked: now().pk.includes(j), onchange: () => { const pk = now().pk.filter(i => i !== j); msg.textContent = ""; if (b.checked && pk.length >= many) { b.checked = false; msg.textContent = `選べるのは ${many} つまでです。先に 1 つ外してください。`; return; } save(x => { x.pk = b.checked ? [...pk, j].sort((a, b) => a - b) : pk; }); done?.(); } }); return b; };
    /* 大問の切りかえ。say(j) は下に添える文字 */
    const tabs = (j, say) => { const A = P.map((p, i) => h("a", { href: at(m, i + 1), "aria-current": i === j ? "page" : null }, h("b", {}, p.no), h("small", {}))), nav = h("nav", { class: "mi-tabs", "aria-label": "大問" }, A), paint = () => A.forEach((a, i) => { a.lastChild.textContent = say(i); }); paint(); return { nav, paint, show: () => { nav.scrollLeft = A[j].offsetLeft - nav.offsetLeft - (nav.clientWidth - A[j].offsetWidth) / 2; } }; };

    /* はじめる前 */
    function cover(x) {
      if (n) url(); document.title = name + "の通し" + SITE; band(main, "mi-in", crumb(lobby(m)), title(m.name, 0), m.note && tx("p", "band-lead", m.note));
      const msg = msgLine(), box_ = picker(msg), last = x.log.at(-1), row = p => [h("b", {}, p.no), tx("span", "ti", p.title), h("span", { class: "me" }, `${p.pt} 点`)];
      const start = timed => { const left = many - now().pk.length; if (left > 0) { msg.textContent = `大問を、あと ${left} つ選んでください。`; return; } save(y => Object.assign(y, { st: "on", a: {}, i: 0, ms: 0, at: timed ? Date.now() : 0, off: !timed, lim: null, run: y.run + 1 })); location.hash = at(m, 1); };
      box.append(part("mi-cover", [h("p", { class: "mi-big" }, String(m.min), h("small", {}, "分")), h("p", { class: "quiet" }, `${m.full} 点満点`)],
        many && h("p", {}, `${mFrom(m).map(j => P[j].no).join("、")}から ${many} つ選びます。始めたあとでも替えられます。`),
        h("ul", { class: "mi-plist" + (many ? " mi-sel" : "") }, P.map((p, j) => h("li", {}, mFrom(m).includes(j) ? h("label", {}, box_(j), row(p)) : h("div", {}, row(p))))), msg,
        el("div", "row", h("button", { type: "button", class: "btn primary", onclick: () => start(true) }, "時間を計って始める"), h("button", { type: "button", class: "btn", onclick: () => start(false) }, "計らずに始める")), h("p", { class: "quiet" }, "閉じると、時計は止まります。"), last && h("p", { class: "quiet" }, `前回は ${mLast(last)}`)));
    }

    /* 解く。1 度に大問 1 つ */
    function solve(x0, j) {
      const p = P[j], N = mQs(p), Q = N.map(x => x[1]), limit = m.min * 6e4, run = m.id + p.id + x0.run, told = P.some(p => /約分/.test(arr(p.lead).join())), say = h("p", { class: "vh", role: "status" }), over = msgLine(), msg = msgLine(); const warned = twice();
      if (!n) url(j + 1); if (x0.i !== j) save(y => { y.i = j; }); document.title = `${p.no}（${name}）` + SITE; band(main, "mi-in", crumb(lobby(m), h("span", {}, bits(m.name))), head(p), h("p", {}, note(p)));
      const A = answers(Q, mPart(p, x0.a), a => save(y => { Q.forEach((_, i) => { if (a[i] === undefined) delete y.a[mKey(p, i)]; else y.a[mKey(p, i)] = a[i]; }); }));
      const left = P.map((p, k) => k === j ? 0 : mNokori(p, x0.a)), count = () => { left[j] = Q.filter((_, i) => A.empty(i)).length; }; count();
      const T = tabs(j, i => !mIn(m, now(), i) ? "選ばない" : left[i] ? `残り ${left[i]} 問` : "済み"), upd = () => { count(); T.paint(); msg.textContent = over.textContent = ""; warned.off(); };
      const C = timer({ now, save, say, ends, again: true, goal: `全 ${m.min} 分`, face: t => t < limit ? `残り ${clock(Math.ceil((limit - t) / 1e3) * 1e3)}` : `時間のあと ${clock(t - limit)}`,
        tick: (y, t) => { if (y.off || t < limit || y.lim) return; A.flush(); save(z => { z.lim = { ...z.a }; }); over.textContent = `${m.min} 分になりました。このまま続けて解けます。`; } });
      const hide = () => { A.flush(); C.beat(true); }; addEventListener("pagehide", hide); ends.push(() => { hide(); removeEventListener("pagehide", hide); });
      const finish = () => { A.flush(); save(z => { z.ms = spent(z); z.at = 0; z.st = "fin"; z.log = [...z.log, { t: Date.now(), ms: Math.round(z.ms), pt: mScore(m, z).pt, full: m.full, ...(z.lim ? { lim: mScore(m, z, z.lim).pt } : {}) }].slice(-10); }); location.hash = at(m); };
      const next = P.findIndex((_, i) => i > j && mIn(m, now(), i)), prev = P.findLastIndex((_, i) => i < j && mIn(m, now(), i));
      const end = h("button", { type: "button", class: "btn" + (next < 0 ? " primary" : ""), onkeydown: once, onclick: () => {
        const y = now(), lack = (many || 0) - y.pk.length, E = P.flatMap((_, i) => mIn(m, y, i) && left[i] ? [i] : []), w = lack + "/" + E.map(i => i + ":" + left[i]).join(); if ((!E.length && lack <= 0) || warned(w)) return finish();
        msg.replaceChildren(...all(lack > 0 && `選ぶ大問が、あと ${lack} つ足りません。`, E.length > 0 && [E.map((i, k) => [k > 0 && "、", h("a", { href: at(m, i + 1) }, P[i].no)]), "に、答えていない問があります。"], "もう一度押すと、このまま採点します。"));
      } }, "採点する");
      const pick = mFrom(m).includes(j) && (() => { const e = msgLine(), b = picker(e, upd); return el("div", "", h("fieldset", { class: "mi-pick" }, h("legend", {}, `選ぶ大問（${many} つ）`), mFrom(m).map(i => h("label", {}, b(i), P[i].no))), e); })();
      const D = pane(p, ends); box.append(h("div", { class: "mi-kyote" }, say, el("div", "mi-clock mi-long2", C.time, C.toggle, T.nav, over), el("div", "mi-desk", D, el("div", "", pick, h("ol", { class: "mi-qs" }, Q.map((g, i) => h("li", {}, qhead(i, h("span", { class: "mi-pt" }, `${g.pt} 点`), N[i][0]), A.item(i, { seed: run + i, told, word: D.word(g) }, upd)))),
        el("div", "mi-foot", el("div", "row", next >= 0 && pill(at(m, next + 1), `${P[next].no}へ進む`, true), prev >= 0 && pill(at(m, prev + 1), `${P[prev].no}に戻る`), end), msg))))); T.show();
    }

    /* 採点の結果 */
    const unitOf = g => mUnit(m, g);
    function result(x) {
      const S = mScore(m, x), prev = x.log.at(-2), w = mModoru(m, x, S); document.title = name + "の結果" + SITE; band(main, "mi-in", crumb(lobby(m)), title(m.name + "の結果", 0));
      const rows = L => h("ul", { class: "mi-weak mi-modoru" }, L.map(({ u, to, pt }) => h("li", {}, h("a", { href: at(u, "hajime", to + 1), onclick: leave(u, name + "の結果", ".mi-modoru") }, tx("b", "", u.name), h("span", { class: "ti" }, `第 ${to + 1} 節　`, bits(u.lesson[to].name))), h("span", { class: "me" }, `−${pt} 点`))));
      /* 解き直すと答えと解説は消えるので、その場で確かめる */
      const redo = h("button", { type: "button", class: "btn mi-go", "aria-expanded": "false", onclick: () => turn(true) }, "もう一度解く"), shut = h("button", { type: "button", class: "btn small", onclick: () => turn(false) }, "やめる"), turn = on => { ask.hidden = !on; redo.setAttribute("aria-expanded", String(on)); (on ? shut : redo).focus(); };
      const ask = h("div", { class: "ex-ask", hidden: true, role: "group", "aria-label": "確認", onkeydown: e => { if (e.key === "Escape") turn(false); } }, h("p", {}, "前の結果は点だけが残ります。"), el("div", "row", h("button", { type: "button", class: "btn small", onclick: () => { save(y => { y.st = ""; }); draw(true); } }, "解き直しへ進む"), shut));
      box.append(...all(part("mi-end", null, el("div", "mi-sums", score(S.pt, m.full, "点"), x.ms > 0 && h("p", { class: "mi-score" }, h("b", {}, clock(x.ms)), h("span", {}, `/ ${m.min} 分`))), x.lim && h("p", {}, `${m.min} 分の時点では ${mScore(m, x, x.lim).pt} 点でした。`), prev && h("p", { class: "quiet" }, `前の回は ${mLast(prev)}`)),
        part("", h("h2", {}, "大問ごとの点と解説"), h("ul", { class: "mi-plist" }, P.map((p, j) => h("li", {}, h("a", { href: at(m, j + 1) }, h("b", {}, p.no), tx("span", "ti", p.title), h("span", { class: "me" }, mIn(m, x, j) ? `${S.P[j].pt} / ${p.pt} 点` : "選んでいない")))))),
        w.length > 0 && part("", h("h2", {}, "戻る単元"), el("div", "", rows(w.slice(0, 8)), w.length > 8 && h("details", { class: "mi-rest" }, h("summary", {}, `ほかの ${w.length - 8} 節`), rows(w.slice(8))))), part("", null, redo, ask)));
    }

    /* 大問 1 つの解説 */
    function explain(x, j) {
      const p = P[j], N = mQs(p), S = mScore(m, x), res = S.P[j].res, late = i => { const k = mKey(p, i); return x.lim && !res[i].none && JSON.stringify(x.a[k]) !== JSON.stringify(x.lim[k]); }, T = tabs(j, i => mIn(m, x, i) ? `${S.P[i].pt} / ${P[i].pt} 点` : "選んでいない"), nx = j + 1 < P.length;
      document.title = `${p.no}の解説（${name}）` + SITE; band(main, "mi-in", crumb(lobby(m), h("a", { href: at(m) }, name + "の結果")), head(p), h("p", {}, note(p)));
      const back_ = (g, i) => () => { const u = unitOf(g); return u && back(u, g.to, p.no + "の解説", "#mi-q" + (i + 1), true)(); };
      const D = pane(p, ends, true); box.append(h("div", { class: "mi-kyote" }, T.nav, el("div", "mi-desk", D, el("div", "", marked(D, N.map(x => x[1]), res, m.id + p.id + x.run, back_, i => all(verdict(res[i]), h("span", { class: "mi-pt" }, `${res[i].ok ? p.qs[i].pt : 0} / ${p.qs[i].pt} 点`), late(i) && h("span", { class: "mi-pt" }, "時間のあと")), N.map(x => x[0])),
        el("div", "row", nx && pill(at(m, j + 2), `${P[j + 1].no}の解説へ`, true), pill(at(m), "結果に戻る", !nx)))))); T.show();
    }
    draw(false);
  }

  /* ── 入口 ── */
  let seen = false;
  const page = (main, sub, arg = "") => {
    const [id, dan, no] = String(arg || "").split("-"), box = h("div", { class: "mi" }); main.append(box);
    yet = naosu = false; let r = ret; while (r && r.href !== location.hash) r = r.up; if (r) ret = r.up; if (dan !== "hajime") ret = null; const u = id && units(sub).find(u => u.id === id), m = id && !u && moshis(sub).find(m => m.id === id), n = /^[1-9]\d*$/.test(no || "") ? +no : 0;
    if (m) moshi(main, box, m, /^[1-9]\d*$/.test(dan || "") ? +dan : 0);
    else if (id && !u) { document.title = "準備中" + SITE; band(main, "mi-in", crumb(h("a", { href: "#m-" + sub }, (NAMES[sub] || "") + "の単元")), h("h1", { tabindex: "-1" }, "この単元は準備中です")); box.append(h("p", { class: "lead" }, "単元の地図から、いま学べる単元を選んでください。"), el("div", "row", pill("#m-" + sub, "単元の地図へ", true))); }
    else if (!u) map(main, box, sub); else ({ hajime: lesson, kiso, kyote, niji: u.niji && niji }[dan] || entry)(main, box, u, n);
    if (seen && (document.activeElement === document.body || !document.activeElement)) $("h1", main)?.focus({ preventScroll: true }); seen = true; if (r) land(r.q);
  };
  /* app.js の route() が、この教科の画面を出せるかを確かめるのに使う */
  page.has = sub => own(NAMES, sub); page.count = sub => units(sub).length; /* 手をつけた単元の名前（カードを出す順に使う） */ page.te = sub => units(sub).filter(u => state(u).here).map(u => plain(u.name)); page.toshi = mRows;
  /* 途中の通し { href, name, t }。最後に触れてから 1 日のあいだだけ（やめた通しに、入口をふさがせない）。なければ undefined */
  page.tochu = sub => moshis(sub).map(m => [m, mRec(m)]).filter(([, x]) => x.st === "on" && Date.now() - x.t < 864e5).sort(([, a], [, b]) => b.t - a.t).map(([m, x]) => ({ href: at(m), name: m.name, t: mDoko(m, x) }))[0]; return page;
})();
