/* 漢文の訓点を縦書きで組む部品。返り点は字の左下、送り仮名は右下。返り点から読む順番と書き下し文を計算する。
   単元の文字の中に ⟦…⟧ と書いた所を組む。ほかのファイルには頼らない（色と書体は app.css の変数）。

   ⟦ ⟧ の中の書き方（この順に付ける。要らないものは省く）
     字(よみ)オクリ/返り点:二度目    例 ⟦未(いま)ダ/レ:ず知ラ/レ生ヲ⟧
     (よみ)   右に出すふりがな。書き下し文は漢字のまま
     =よみ    書き下し文で平仮名にする字の読み。画面には出ない    例 ⟦不=ざル/レ為サ也=なり⟧ → 為さざるなり
     ×        読まない字（置き字）。画面には出ない                例 ⟦学ビテ而×時ニ習フ/レ之ヲ⟧
     オクリ   片仮名
     /返り点  レ 一 二 三 四 上 中 下 甲 乙 丙 丁 天 地 人 と、一レ 上レ 甲レ 天レ
     :二度目  再読文字を二度目に読むときの読み。字の左に出る。よみは平仮名、送り仮名は片仮名    例 :べシ
     A-B      二字をつないで一語に読む                            例 ⟦所-以(ゆゑん)/二⟧
     {Ａ:…}   傍線部。名前がいらないときは {:…}
     、。「」『』 はそのまま。」のすぐ後ろの片仮名（」ト）は、かぎの横の送り仮名。先頭に # を書くと読む順番の数字を出す
     字の代わりに □ も使える

   Kunten.word(文字列, 残りの文字の処理)   文字列の中の ⟦…⟧ を組んだ要素の列。page.js の bits から呼ぶ
   Kunten.plain(文字列)                    ⟦…⟧ を白文に直した文字列（題名や読み上げ用）
   Kunten.node(中身) / Kunten.yomi(中身)   組んだ要素 / 書き下し文
   Kunten.check(中身, 書き下し文)          まちがいの列。返り点の決まりと、書き下し文に合うかを調べる。空なら合格
   Kunten.scan(文字列)                     文字列の中のすべての ⟦…⟧ のまちがいの列
   Kunten.tadoru(host, [{ name, k, m }])   読む順に字を押してたどる図。FIGS.<id> から呼ぶ */
const Kunten = (() => {
  const KJ = "[\\p{Script=Han}々〇□○]", MARK = "[一二三四上中下甲乙丙丁天地人]レ?|レ";
  const UNIT = new RegExp(`(${KJ}(?:-${KJ})*)(?:\\(([ぁ-ん]+)\\))?(?:=([ぁ-ん]+))?(×)?([ァ-ヶー]*)(?:/(${MARK}))?(?::([ぁ-ん]*)([ァ-ヶー]*))?`, "uy");
  const TOK = /⟦([^⟦⟧]+)⟧/g, SER = ["一二三四", "上中下", "甲乙丙丁", "天地人"];
  const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));

  /* 文字の列を、字 1 つずつの部品 U にする。{ w 字, k ふりがな, r 書き下しの仮名, x 読まない, o 送り仮名, m 返り点, lk・lo 二度目, pre・post かぎや句読点, line 傍線 } */
  function parse(src) {
    const s = String(src), U = [], bad = [], num = s[0] === "#"; let i = num ? 1 : 0, pre = "", line = null, name = "";
    while (i < s.length) {
      const c = s[i], rest = s.slice(i);
      if (/[「『（]/.test(c)) { pre += c; i++; continue; }
      if (/[、。」』）？]/.test(c)) { const m = rest.match(/^(?:[」』][ァ-ヶー]*|[、。）？])/)[0]; if (U.length) U.at(-1).post.push([m[0], m.slice(1)]); else bad.push("先頭に " + c); i += m.length; continue; }
      if (/[　 ]/.test(c)) { i++; continue; }
      if (c === "{") { const m = rest.match(/^\{([^:{}]*):/); if (!m || line !== null) { bad.push("傍線の書き方 " + rest.slice(0, 8)); break; } line = name = m[1]; i += m[0].length; continue; }
      if (c === "}") { if (line === null) bad.push("} が余る"); line = null; i++; continue; }
      UNIT.lastIndex = i; const m = UNIT.exec(s); if (!m) { bad.push("読めない所 " + rest.slice(0, 8)); break; }
      const [all, w, k = "", r = "", x, o = "", mk = "", lk = "", lo = ""] = m;
      U.push({ w: w.split("-"), k, r, x: !!x, o, m: mk, lk, lo, two: !!(lk || lo), pre, post: [], line: line !== null, name }); pre = name = ""; i += all.length;
    }
    if (line !== null) bad.push("傍線が閉じていない"); if (pre) bad.push("かぎが余る"); return { U, bad, num };
  }

  const head = m => m && SER.some(s => s[0] === m), base = m => m.replace("レ", ""), series = m => SER.findIndex(s => base(m) && s.includes(base(m)));
  /* 読む順番。S = [{ i 字の番号, t 1 度目か 2 度目, from 返ってきた元の字, by 使った返り点 }] */
  function order(U) {
    const S = [], done = U.map(() => false), bad = [], G = [], ji = i => U[i].w.join("");
    const wait = u => u.m && !head(u.m);
    function next(i) {
      const m = U[i].m, q = m ? series(m) : -1;
      if (q >= 0) {
        const at = SER[q].indexOf(base(m)), want = q === 1 && at === 0 ? "中下" : SER[q][at + 1];
        for (let j = i - 1; j >= 0; j--) { const b = done[j] ? "" : base(U[j].m); if (!b || !SER[q].includes(b)) continue; if (want && want.includes(b)) return { j, by: b + "点" }; break; }
        if (at === 0) bad.push(`「${ji(i)}」の${m[0]}点に、返る先がない`);
      }
      return i > 0 && !done[i - 1] && U[i - 1].m.endsWith("レ") ? { j: i - 1, by: "レ点" } : null;
    }
    U.forEach((u, i) => {
      if (u.x) { done[i] = true; if (u.o || u.m) bad.push(`読まない字「${ji(i)}」に訓点がある`); if (i && !done[i - 1] && U[i - 1].m.endsWith("レ")) bad.push(`レ点の下が、読まない字「${ji(i)}」`); return; }
      if (u.two) { if (!wait(u)) bad.push(`再読文字「${ji(i)}」に返り点がない`); S.push({ i, t: 1 }); }
      if (wait(u)) return;
      for (let j = i, from = -1, by = "", g = null; ;) { S.push({ i: j, t: u.two || U[j].two ? 2 : 1, from, by }); done[j] = true; const n = next(j); if (!n) break; if (n.by !== "レ点") { if (!g) G.push(g = [n.j, j, series(U[j].m), []]); g[0] = n.j; g[3].push(n.j); } else g = null; from = j; by = n.by; j = n.j; }
    });
    done.forEach((d, i) => { if (!d) bad.push(`「${ji(i)}」に返ってこない`); });
    /* 返り点の使い分けの決まり */
    for (const [a, b, q, mid] of G) {
      const has = k => U.some((u, j) => j > a && j < b && !mid.includes(j) && u.m && series(u.m) === k);
      if (mid[0] === b - 1 && !U[b].m.endsWith("レ")) bad.push(`「${ji(b - 1)}」と「${ji(b)}」は続いているので、レ点を使う`);
      if (has(q)) bad.push(`「${ji(a)}」から「${ji(b)}」の間に、同じ種類の返り点がある`);
      if (q === 1 && !has(0)) bad.push("上下点の中に、一二点がない"); if (q === 2 && !has(1)) bad.push("甲乙点の中に、上下点がない");
    }
    return { S, bad };
  }

  /* 書き下し文。送り仮名と助詞・助動詞は平仮名、読まない字は書かない */
  const say = (u, t) => u.two && t === 2 ? hira(u.lk + u.lo) : (u.r || u.w.join("")) + hira(u.o);
  function write(U, S, upto = S.length) {
    const left = U.map(u => u.x ? 0 : u.two ? 2 : 1), pre = U.map(() => false); let p = 0, out = "";
    const pass = () => { const a = p; while (p < U.length && !left[p]) p++; for (let j = a; j < p; j++) for (const [c, o] of U[j].post) if (c !== "、" || j === p - 1) out += c + hira(o); };
    pass();
    for (const { i, t } of S.slice(0, upto)) { if (p < U.length && !pre[p]) { pre[p] = true; out += U[p].pre; } out += say(U[i], t); left[i]--; pass(); }
    return out;
  }
  const yomi = src => { const { U } = parse(src); return write(U, order(U).S); };
  const clean = s => String(s).replace(/\{([^{}|]+)\|[^{}|]+\}/g, "$1").replace(/[\s　]|\*\*|__/g, "");
  function check(src, want) {
    const { U, bad } = parse(src); if (!U.length && !bad.length) bad.push("字がない"); const o = order(U); bad.push(...o.bad);
    if (want !== undefined && !bad.length) { const got = write(U, o.S); if (got !== clean(want)) bad.push(`書き下し文が合わない。計算は「${got}」、書いてあるのは「${clean(want)}」`); }
    return bad;
  }
  const scan = t => [...String(t).matchAll(TOK)].flatMap(m => { const p = parse(m[1]); return [...p.bad, ...order(p.U).bad].map(b => `${b}（${m[1].slice(0, 24)}）`); });
  const plain = t => String(t ?? "").replace(TOK, (_, s) => parse(s).U.map(u => u.pre + u.w.join("") + u.post.map(p => p[0]).join("")).join(""));

  /* ── 組む ── 長さの単位は em。字 1 つの箱は、左に返り点と二度目の読み、真ん中に字、右にふりがなと送り仮名 */
  const CSS = `
.kt { writing-mode: vertical-rl; text-orientation: mixed; display: inline-block; vertical-align: top; max-height: min(17em, 74vh); max-width: 100%; overflow: auto hidden; scrollbar-width: thin; font: 400 1.42em/1 var(--display, serif); text-indent: 0; text-align: start; letter-spacing: 0; padding: .1em .22em .45em 0; margin: 0 .1em; color: inherit; }
.kt-u { position: relative; display: inline-block; vertical-align: middle; inline-size: calc(var(--h) * 1em); block-size: 2.24em; text-indent: 0; line-height: 1; }
.kt-u > * { position: absolute; white-space: nowrap; line-height: 1; } .kt-b { left: .62em; width: 1em; height: 1em; text-align: center; }
.kt-r { left: 3.3em; font-size: .5em; } .kt-l { right: 3.3em; font-size: .5em; } .kt-r i { font-style: normal; } .kt-u u { left: 1.09em; width: 1.2px; background: currentColor; }
.kt-n { writing-mode: horizontal-tb; right: 4.81em; width: max-content; min-width: 1.7em; padding: 0 .15em; box-sizing: border-box; font: 700 .47em/1.7 var(--body, sans-serif) !important; text-align: center; font-variant-numeric: tabular-nums; border-radius: 9em; background: var(--noki, #333); color: var(--noki-ink, #fff); } .kt.kt-num { padding-left: .4em; } .kt.kt-num .kt-u { block-size: 3.26em; border-left: 1.02em solid transparent; box-sizing: border-box; }
.kt-u.kt-li::after { content: ""; position: absolute; right: 0; top: 0; bottom: 0; width: 1.5px; background: currentColor; } .kt-u.kt-li.kt-l0:not(.kt-nm)::after { top: .06em; } .kt-u.kt-li.kt-l1::after { bottom: .1em; } .kt-u.kt-nm::after { top: .62em; } .kt-a { right: -.42em; top: .05em; font: 700 .5em/1 var(--body, sans-serif) !important; }
.opt .kt { vertical-align: middle; } .tate .kt { line-height: 2.6; display: inline; max-height: none; max-width: none; overflow: visible; font-size: 1.18em; padding: 0; margin: 0; }
.kt-fig { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 14px 22px; justify-items: start; align-items: start; } .kt-fig > .seg { grid-column: 1 / -1; } .kt-side { display: grid; gap: 14px; } .kt-fig .kt { font-size: clamp(27px, 7.4vw, 34px); max-height: 18em; padding: 4px 2px; } .kt-fig .kt-u { border: 0 solid transparent; border-left-width: 1.02em; background-clip: padding-box !important; background: none; color: inherit; font: inherit; line-height: 1; padding: 0; margin: 0; cursor: pointer; border-radius: 6px; touch-action: manipulation; } .kt-fig .kt-u:hover { background: var(--fill, #0002); } .kt-fig .kt-u.kt-on { background: var(--fill, #0002); } .kt-fig .kt-u.kt-now { background: var(--noki, #333); color: var(--noki-ink, #fff); } .kt-fig .kt-u.kt-now .kt-n { background: var(--noki-ink, #fff); color: var(--noki, #333); } .kt-fig .kt-u:focus-visible { outline-offset: -2px; }
.kt-out { font: 400 19px/1.9 var(--display, serif); min-height: 1.9em; } .kt-msg { font-size: 15px; line-height: 1.7; min-height: 6.8em; } .kt-fig .seg { flex-wrap: wrap; }
@media (max-width: 680px) { .kt { font-size: 1.34em; } }`;
  let styled = false; const style = () => { if (styled) return; styled = true; const s = document.createElement("style"); s.textContent = CSS; document.head.append(s); };
  const mk = (tag, cls, t) => { const e = document.createElement(tag); if (cls) e.className = cls; if (t != null) e.textContent = t; return e; };
  const at = (e, top) => { e.style.top = top + "em"; return e; };
  /* 1 字の箱。o.tag は箱の要素、o.no は読む順番の数字 */
  function box(u, o = {}) {
    const e = mk(o.tag || "span", "kt-u" + (u.line ? " kt-li" : "")), n = u.w.length; let y = 0;
    for (const c of u.pre) { e.append(at(mk("span", "kt-b", c), y - .12)); y += .72; }
    const y0 = y; u.w.forEach((c, j) => { e.append(at(mk("span", "kt-b", c), y)); y += 1; if (j < n - 1) { const h = at(mk("u"), y + .06); h.style.height = ".34em"; e.append(h); y += .46; } });
    let r = y0, l = y0 + .56 + (n > 1 ? .5 : 0);
    if (u.k) { const e1 = at(mk("span", "kt-r", u.k), 2 * (y0 + Math.max(0, (y - y0 - u.k.length * .5) / 2))); e.append(e1); r = Math.max(y0 + .5, y0 + Math.max(0, (y - y0 - u.k.length * .5) / 2) + u.k.length * .5); } else r = Math.max(y0 + .5, y - .5);
    if (u.o) { e.append(at(mk("span", "kt-r", u.o), 2 * r)); r += u.o.length * .5; }
    if (u.two) { const t = u.lk + u.lo; e.append(at(mk("span", "kt-l", t), 2 * (y0 + (t.length === 1 ? .18 : 0)))); l = y0 + Math.max(.62, t.length * .5 + (t.length === 1 ? .18 : .06)); }
    if (u.m) { const m = mk("span", "kt-l kt-m", u.m); e.append(at(m, 2 * l)); if (u.m.length > 1) { m.style.letterSpacing = "-.12em"; } l += u.m.length * .46 + .04; }
    let h = Math.max(y + .16, r + .06 - (u.post.length ? 0 : o.slack || 0), u.m || u.two ? l + .02 : 0);
    for (const [c, ok] of u.post) { const q = c === "。" || c === "、"; if (!q) h = Math.max(y, h - .1); e.append(at(mk("span", "kt-b", c), q ? h - .1 : h - .02)); if (ok) e.append(at(mk("span", "kt-r", ok), 2 * (h + .3))); h += q ? .5 : Math.max(.62, ok ? .3 + ok.length * .5 : 0); y = h; }
    if (o.no) { const b = mk("span", "kt-n", o.no); b.style.top = (y0 + .12) / .47 + "em"; e.append(b); }
    if (u.name) { e.classList.add("kt-nm"); e.append(mk("span", "kt-a", u.name)); } e.style.setProperty("--h", h.toFixed(2)); return e;
  }
  /* 次の字の右上があいていれば、送り仮名をそこまで伸ばす */
  const slack = (U, i) => U[i + 1] && !U[i + 1].k && !U[i + 1].pre && !U[i + 1].name ? .42 : 0;
  const spoken = U => U.map(u => u.pre + u.w.join("") + u.o + (u.m ? `（${[...u.m].map(c => c === "レ" ? "レ点" : c + "点").join("")}）` : "") + u.post.map(p => p.join("")).join("")).join("");
  const numbers = S => { const n = []; S.forEach((s, k) => { n[s.i] = n[s.i] ? n[s.i] + "・" + (k + 1) : String(k + 1); }); return n; };
  function node(src) {
    style(); const { U, bad, num } = parse(src); if (bad.length) return mk("span", "", src);
    const e = mk("span", "kt" + (num ? " kt-num" : "")), N = num ? numbers(order(U).S) : []; e.setAttribute("role", "img"); e.setAttribute("aria-label", "漢文。" + spoken(U));
    U.forEach((u, i) => { const b = box(u, { no: N[i], slack: slack(U, i) }); if (u.line) { if (!U[i - 1]?.line || u.name) b.classList.add("kt-l0"); if (!U[i + 1]?.line || U[i + 1].name) b.classList.add("kt-l1"); } e.append(b); }); return e;
  }
  function word(text, next) {
    const out = [], rest = t => { if (t) out.push(...(next ? next(t) : [t])); }; let i = 0;
    for (const m of String(text).matchAll(TOK)) { rest(text.slice(i, m.index)); out.push(node(m[1])); i = m.index + m[0].length; } rest(text.slice(i)); return out;
  }

  /* ── 図：読む順に字を押す ── */
  function tadoru(host, list) {
    style(); const root = mk("div", "kt-fig"), seg = mk("div", "seg"), stage = mk("div"), msg = mk("p", "kt-msg"), out = mk("p", "kt-out"), ctl = mk("div", "fig-ctl"), side = mk("div", "kt-side"); msg.setAttribute("role", "status");
    seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "文を選ぶ"); let L, U, S, k, B;
    const hint = mk("button", "btn small", "次の字を教えて"), again = mk("button", "btn small", "はじめから"); hint.type = again.type = "button"; hint.onclick = () => go(S[k].i, true); again.onclick = () => start(L);
    const ji = i => `「${U[i].w.join("")}」`, isDone = i => S.slice(0, k).filter(s => s.i === i).length;
    const why = i => {
      const u = U[i], m = u.m; if (u.x) return `${ji(i)}は、ここでは読まない字です。`; if (isDone(i) === (u.two ? 2 : 1)) return `${ji(i)}は、もう読みました。`;
      if (m && !head(m) && !(u.two && !isDone(i))) { const b = base(m), q = series(m); let j = q < 0 ? 0 : SER[q].indexOf(b) - 1; while (j > 0 && !U.some(x => x.m && base(x.m) === SER[q][j])) j--; /* 上下点のように中点のない文では、上点と言う */ return m.endsWith("レ") ? `${ji(i)}にはレ点があります。すぐ下の${ji(i + 1)}を読んでから返ります。` : `${ji(i)}には${b}点があります。${SER[q][j]}点の付いた字を読んでから返ります。`; }
      return "まだです。上から見て、まだ読んでいない字を探します。返り点の付いた字を読んだら、返る番の字がないかも見ます。";
    };
    function go(i, told) {
      if (k >= S.length) return; if (S[k].i !== i) { msg.textContent = why(i); return; }
      const s = S[k++], u = U[i]; paint(i); const end = k === S.length;
      msg.textContent = (s.by ? `${ji(s.from)}を読んだので、${s.by}の付いた${ji(i)}へ返りました。${u.two ? "二度目の読み方です。" : ""}` : u.two ? `${ji(i)}は再読文字です。返り点に関係なく、一度目を読みます。` : told ? `次は${ji(i)}です。` : `${ji(i)}を読みました。`) + (end ? "これで読み終わりです。" + (L.m ? `意味は、${L.m}` : "") : "");
      hint.disabled = end;
    }
    function paint(now) { const N = numbers(S.slice(0, k)); B.forEach((b, i) => { b.querySelector(".kt-n")?.remove(); if (N[i]) { const n = mk("span", "kt-n", N[i]); n.style.top = b.dataset.y; b.append(n); } b.classList.toggle("kt-on", !!N[i]); b.classList.toggle("kt-now", i === now); }); out.textContent = write(U, S, k) || "　"; }
    function start(x) {
      L = x; U = parse(x.k).U; S = order(U).S; k = 0; const e = mk("div", "kt kt-num"); e.setAttribute("role", "group"); e.setAttribute("aria-label", "漢文。読む順に押す");
      B = U.map((u, i) => { const b = box(u, { tag: "button", no: "0", slack: slack(U, i) }), n = b.querySelector(".kt-n"); b.dataset.y = n.style.top; n.remove(); b.type = "button"; b.setAttribute("aria-label", spoken([u])); b.onclick = () => go(i); e.append(b); return b; });
      stage.replaceChildren(e); hint.disabled = false; paint(-1); msg.textContent = "読む順に、字を押してください。"; [...seg.children].forEach((b, j) => b.setAttribute("aria-pressed", String(list[j] === x)));
    }
    list.forEach(x => { const b = mk("button", "", x.name); b.type = "button"; b.onclick = () => start(x); seg.append(b); }); ctl.append(hint, again); side.append(msg, out, ctl); root.append(...(list.length > 1 ? [seg] : []), stage, side); host.append(root); start(list[0]);
  }
  return { parse, order: src => order(parse(src).U).S, yomi, check, scan, plain, node, word, tadoru };
})();
if (typeof module !== "undefined") module.exports = Kunten;
