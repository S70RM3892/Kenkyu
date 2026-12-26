/* 覚えるカードの画面。oboeruPage(main, 組の id, 引数) を呼ぶと main に描く。引数は #oboeru-<組の id>- の後ろ：
   なし = 入口、kai = 10 枚の回、番号 = その 100 枚の一覧、単元の id = その単元の一覧（tani の組だけ）。
   カードは oboeru/<組の id>-<番号>.js（1 ファイル 100 枚）が OBOERU.add(組の id, 番号, [カード, …]) で渡す。
   入口は枚数と記録だけで描き、ファイルは読まない（tani の組だけは、単元ごとの数を出すので全部読む）。回は、出す 10 枚の入ったファイルだけを、一覧は、その 1 つだけを読む。
   カードの形： { w 見出し, p 品詞, m 意味, e 例文（見出しの語を * * で囲む）, t 訳, n ひとこと, r [[派生語, 品詞, 意味], …], k [京大で出た年の数, 共テで出た回の数]（数えた組だけ）, s 例文の出典（古文と漢文）, y 書き下し（漢文だけ） }
   問いに答える組（化学、数学、物理）は q: true。e が問い、m が答え、w はカードの名前
   app.js の $, h, tex, cleanup を使う（呼ばれるのは app.js を読んだ後）。部品の見た目は michi.css のもの。
   記録は localStorage の kyodai-oboeru だけに書く：
   { v: 1, <組の id>: { <見出し>: [次に出す日, 段, 言えた回数, まだの回数, カードのファイルの番号] } }
   日は 1970-01-01 からの日数で、その端末の夜中の 4 時に変わる。段（0〜6）は、言えると 1 つ上がり、言えないと 0 に戻る。0 は「まだ」。
   言えなかったカードを、その回の終わりで言えたときは、前の段の半分から出し直す（一度長く覚えていた物を、はじめから数え直さない）。
   ファイルの番号 0 は、いまのファイルにない語。記録は残し、出さない */
const OBOERU = { cards: {}, add(id, n, list) { (this.cards[id] ||= {})[n] = list.filter(c => c && c.w && c.m && c.e).map(c => ({ ...c, f: n })); } };
const oboeruPage = (() => {
  /* 組。カードを足したら mai（全部の枚数）を直す。ファイルの数と、最後のファイルの枚数は、ここから決まる。hi は 1 日の枚数（なければ 10 枚。1,500 語を 1 日 10 枚で出し直しながら進むと、1 年で 300 語ほどしか出会えない）。tan は、はじめのほうのカードがその単元で習う語になっている単元（そこにだけ入口を出す）。tex は $数式$ を使う組だけ true。tani は、カードの p が単元の名前になっている組。一覧を単元で分け、新しいカードは、手をつけた単元の物から出す */
  const KUMI = {
    eigo: { name: "英単語", sub: "eigo", subName: "英語", mai: 1500, hi: 30, lang: "en", how: "線の語の意味を、頭の中で言ってみましょう。", k: ["京大の 20 年のうち", "年", "共通テストの 6 回のうち", "回"] },
    jukugo: { name: "英熟語", sub: "eigo", subName: "英語", mai: 300, lang: "en", how: "線の熟語の意味を、頭の中で言ってみましょう。", k: ["京大の 20 年のうち", "年", "共通テストの 6 回のうち", "回"], go: "熟語", r: "似た言い方" },
    kobun: { name: "古文単語", sub: "kokugo", subName: "国語", mai: 300, tan: "kogo", how: "線の語の意味を、頭の中で言ってみましょう。" },
    kanbun: { name: "漢文の句と字", sub: "kokugo", subName: "国語", mai: 100, how: "線の所の読みと意味を、頭の中で言ってみましょう。", go: "句や字" },
    kagaku: { name: "化学の暗記", sub: "kagaku", subName: "化学", mai: 200, tex: true, q: true, card: "化学の暗記カード", how: "答えを、頭の中で言ってみましょう。" },
    sugaku: { name: "数学の式", sub: "sugaku", subName: "数学", mai: 200, tani: true, tex: true, q: true, card: "数学の式のカード", how: "答えを、頭の中で言ってみましょう。" },
    butsuri: { name: "物理の式", sub: "butsuri", subName: "物理", mai: 170, tani: true, tex: true, q: true, card: "物理の式のカード", how: "答えを、頭の中で言ってみましょう。" },
  };
  const KEY = "kyodai-oboeru", SITE = " — 石段", HAKO = 100, MAI = 10, MA = [1, 3, 7, 16, 35, 80], HIN = { 動: "動詞", 名: "名詞", 形: "形容詞", 副: "副詞", 前: "前置詞", 接: "接続詞", 句: "句", 構: "構文" };
  const own = Object.hasOwn, obj = x => x && typeof x === "object" && !Array.isArray(x) ? x : {}, later = f => cleanup.push(f), calm = matchMedia("(prefers-reduced-motion: reduce)");
  const at = (id, x) => "#oboeru-" + id + (x ? "-" + x : "");

  /* ── 記録 ── */
  let mem = {}, stored = true;
  const good = e => Array.isArray(e) && e.length === 5 && e.every(n => Number.isInteger(n) && n >= 0) && e[1] <= MA.length;
  const today = () => { const d = new Date(); if (d.getHours() < 4) d.setDate(d.getDate() - 1); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; };
  function read() {
    let o; try { o = obj(JSON.parse(localStorage.getItem(KEY) || "null")); } catch { o = mem; /* 読めない記録は使わない */ }
    /* 保存に失敗したあとは、この画面の記録と、別のタブが保存した記録の、答えた回数が多いほうを語ごとに使う */
    if (!stored && o !== mem) for (const id in KUMI) { const a = o[id] = obj(o[id]), b = obj(mem[id]); for (const w in b) if (!good(a[w]) || a[w][2] + a[w][3] < b[w][2] + b[w][3]) a[w] = b[w]; }
    return o;
  }
  function edit(id, fn) { const o = read(); o.v = 1; fn(o[id] = obj(o[id])); mem = o; try { localStorage.setItem(KEY, JSON.stringify(o)); stored = true; } catch { stored = false; } }
  /* 1 語の記録。なければ null。端末の時計が狂っていたときなどの、ありえないほど先の日は、今日に直す */
  const rec = (R, w, d = today()) => own(R, w) && good(R[w]) ? [R[w][0] > d + 90 ? d : R[w][0], ...R[w].slice(1)] : null;
  const recs = id => obj(read()[id]);
  /* 答えを記録する。毎回読み直してから、その語だけを書きかえる（別のタブの記録を消さない）。
     はじめの「まだ」は今日のまま残し、回の終わりの 2 度目で、あしたにする。別のタブで先に答えて、まだ番が来ていない語は、段を進めない。mae は、はじめの「まだ」の前の段 */
  const answer = (id, { w, f }, ok, again, mae) => edit(id, R => {
    const d = today(); let [due, s, a, b] = rec(R, w, d) || [0, 0, 0, 0];
    if (!ok) { b++; s = 0; due = again ? d + 1 : d; } else { a++; if (due <= d) { s = again && mae > 1 ? mae >> 1 : Math.min(s + 1, MA.length); due = d + MA[s - 1]; } }
    R[w] = [due, s, a, b, f];
  });
  /* 入口に要る数。カードを読まずに、記録と枚数だけから出す。due は番が来た語 [見出し, 記録]。古い日、同じ日ならファイルの順（読むファイルが少なくて済む） */
  const nums = id => Array.from({ length: Math.ceil(KUMI[id].mai / HAKO) }, (_, i) => i + 1), size = (id, n) => Math.min(HAKO, KUMI[id].mai - (n - 1) * HAKO);
  function tally(id) {
    const R = recs(id), d = today(), last = nums(id).length, all = Object.keys(R).map(w => [w, rec(R, w, d)]).filter(([, r]) => r && r[4] >= 1 && r[4] <= last), due = all.filter(([, r]) => r[0] <= d).sort(([, a], [, b]) => a[0] - b[0] || a[4] - b[4] || a[1] - b[1]);
    const box = nums(id).map(n => { const L = all.filter(([, r]) => r[4] === n), ok = L.filter(([, r]) => r[1]).length; return { n, ok, yet: L.length - ok, rest: Math.max(0, size(id, n) - L.length) }; });
    /* did は今日済んだ枚数、H は 1 日の枚数。届くまでは、残りだけを出す（途中でやめた人が、また 10 枚のはじめに戻らないように）。n は今日の残り、max は次の回の枚数 */
    const did = all.filter(([, r]) => r[1] ? r[0] - MA[r[1] - 1] === d : r[0] === d + 1).length, H = KUMI[id].hi || MAI, max = did < H ? MAI - did % MAI : MAI, nokori = did < H ? H - did : MAI, old = Math.min(nokori, due.length), fresh = Math.min(nokori - old, box.reduce((a, b) => a + b.rest, 0));
    return { due, box, did, max, old, fresh, n: old + fresh, any: all.length > 0, next: Math.min(...all.map(([, r]) => r[0])) - d, call: did >= H ? "もう" : did ? "今日の残り" : "今日の", sumi: did >= H, fin: did >= H && !due.length };
  }

  /* ── カード ── */
  const have = (id, n) => obj(OBOERU.cards[id])[n];
  /* tani の組の単元 [{ id, name }] を習う順に。te は、そのうち手をつけた単元の名前 */
  const tan = id => KUMI[id].tani ? MICHI.list.filter(u => u.sub === KUMI[id].sub).sort((a, b) => a.order - b.order) : [], te = id => KUMI[id].tani ? michiPage.te(KUMI[id].sub) : [];
  const zenbu = id => nums(id).flatMap(n => have(id, n) || []);
  /* 足りないファイルだけを読む。読めなかった番号の列を返す */
  const load = (id, N) => Promise.all([...new Set(N)].filter(n => !have(id, n)).map(n => new Promise(end => {
    const s = document.createElement("script"), fin = () => { clearTimeout(t); s.remove(); end(have(id, n) ? 0 : n); }, t = setTimeout(fin, 20000);
    s.src = `oboeru/${id}-${n}.js`; s.onload = s.onerror = fin; document.head.append(s);
  }))).then(L => { tidy(id); return L.filter(Boolean); });
  /* 語が別のファイルへ移ったり、なくなったりしたときに、読んだファイルに合わせて記録の番号を直す */
  function tidy(id) {
    const at = {}, last = nums(id).length; for (const n of nums(id)) for (const c of have(id, n) || []) at[c.w] ??= n;
    const off = R => Object.keys(R).filter(w => good(R[w]) && (R[w][4] >= 1 && R[w][4] <= last ? have(id, R[w][4]) && !have(id, R[w][4]).some(c => c.w === w) : own(at, w)));
    if (off(recs(id)).length) edit(id, R => { for (const w of off(R)) R[w][4] = own(at, w) ? at[w] : 0; });
  }
  /* 次の 10 枚（途中でやめた日は、その残り）を、要るファイルだけ読んでそろえる。番が来たカードが先、残りを新しいカード。{ cards, bad: 読めなかった番号 } */
  async function pick(id) {
    const bad = new Set(), get = async N => { for (const n of await load(id, N.filter(n => !bad.has(n)))) bad.add(n); }; tidy(id); const { max } = tally(id);
    let old; for (;;) { old = tally(id).due.filter(([, r]) => !bad.has(r[4])).slice(0, max); const N = old.map(([, r]) => r[4]).filter(n => !have(id, n)); if (!N.length) break; await get(N); }
    const cards = old.map(([w, r]) => have(id, r[4]).find(c => c.w === w));
    const T = te(id); if (T.length && cards.length < max && tally(id).box.some(b => b.rest)) { await get(nums(id)); const R = recs(id); cards.push(...zenbu(id).filter(c => T.includes(c.p) && !rec(R, c.w)).slice(0, max - cards.length)); }
    for (const { n, rest } of tally(id).box) { if (cards.length >= max) break; if (!rest) continue; await get([n]); const R = recs(id); cards.push(...(have(id, n) || []).filter(c => !rec(R, c.w) && !cards.some(x => x.w === c.w)).slice(0, max - cards.length)); }
    return { cards, bad: [...bad] };
  }
  const when = n => "次は" + (n <= 1 ? "あした" : ` ${n} 日後`);

  /* ── 部品 ── */
  function band(main, cls, ...kids) { const b = $(":scope > .band", main); b.className = "band full mi-band " + cls; $(".in", b).replaceChildren(...kids.flat().filter(Boolean)); }
  const crumb = (id, home) => h("nav", { class: "crumb", "aria-label": "いまの場所" }, h("a", { href: "#m-" + KUMI[id].sub }, KUMI[id].subName + "の単元"), home && h("a", { href: at(id) }, KUMI[id].name));
  const part = (cls, side, ...kids) => h("section", { class: "mi-part " + cls }, h("div", { class: "mi-side" }, side), h("div", { class: "mi-main" }, kids));
  const btn = (t, f, cls = "") => h("button", { type: "button", class: "btn" + cls, onclick: f }, t);
  const noStore = () => !stored && h("p", { class: "msg" }, "この環境では記録を保存できません。ページを閉じると、覚えた記録は消えます。");
  const cards = id => KUMI[id].card || KUMI[id].name + "のカード", what = id => KUMI[id].q ? "答え" : "意味"; /* 組の呼び名と、かくす物の呼び名 */
  const T = (id, e) => KUMI[id].tex ? tex(e) : e, lang = id => KUMI[id].lang;
  const line = (id, t) => t.split(/\*([^*]+)\*/).map((x, i) => i % 2 ? h("u", { class: "mi-u" }, x) : x);
  /* 語と意味の一覧。L = [[カード, 右に出す言葉], …]。hide なら、意味は押すまで出さない */
  const table = (id, L, hide) => h("ul", { class: "ob-list" }, L.map(([c, s]) => {
    const m = h("span", { class: "ob-m", tabindex: hide ? "-1" : null }), show = () => { m.textContent = c.m; T(id, m); };
    if (hide) m.append(h("button", { type: "button", class: "link", "aria-label": `${c.w} の${what(id)}を見る`, onclick: () => { show(); m.focus(); } }, what(id) + "を見る")); else show();
    return h("li", {}, T(id, h("b", { lang: lang(id) }, c.w)), m, h("span", { class: "me" }, s));
  }));
  /* job（読む仕事。読めなかった番号を bad で返す）を待ってから then を呼ぶ。then が false を返したら、もう一度読むボタンを出す */
  function ready(main, box, job, then) {
    let on = true; later(() => { on = false; }); const held = () => box.contains(document.activeElement);
    const go = async () => {
      const w = h("p", { class: "wait", role: "status", tabindex: "-1" }, "カードを読み込んでいます。"), f = held(); box.replaceChildren(w); if (f) w.focus({ preventScroll: true });
      const r = await job(); if (!on) return; const g = held(); box.replaceChildren();
      if (then(r, g) === false) { box.append(h("div", { class: "ob-err" }, h("p", { class: "msg", role: "alert" }, "カードを読み込めませんでした。通信を確かめて、もう一度読み込んでください。"), btn("もう一度読み込む", go))); if (g) $("h1", main).focus({ preventScroll: true }); }
    };
    go();
  }

  /* ── 入口 ── */
  function home(main, box, id) {
    const K = KUMI[id], t = tally(id), tana = h("div"), lead = t.fin ? "今日は済みました。" : !t.n ? `いま出すカードはありません。${when(t.next)}です。` : !t.any ? (t.n > MAI ? `1 日 ${t.n} 枚を、${MAI} 枚ずつ。` : "") + "忘れたころに、もう一度出します。" : [t.old && `出し直すカード ${t.old} 枚`, t.fresh && `新しいカード ${t.fresh} 枚`].filter(Boolean).join("、"); document.title = K.name + SITE;
    band(main, "mi-door ob-door", crumb(id), h("h1", { class: "xl", tabindex: "-1" }, K.name), h("p", { class: "band-lead" }, lead), t.n > 0 && h("div", { class: "row" }, h("a", { class: t.fin ? "link" : "btn primary", href: at(id, "kai") }, `${t.call} ${t.n} 枚`)));
    box.append(...[noStore(), K.tani ? tana : sec("100 枚ごと", tsugiMade(t.box).map(({ n, ...x }) => gyo(at(id, n), range(id, n), x)))].filter(Boolean));
    if (K.tani) ready(main, tana, () => load(id, nums(id)), bad => { if (bad.length) return false; const R = recs(id), C = zenbu(id); tana.append(sec("単元ごと", tsugiMade(tan(id).flatMap(u => { const L = C.filter(c => c.p === u.name).map(c => rec(R, c.w)), ok = L.filter(r => r?.[1]).length, yet = L.filter(Boolean).length - ok; return L.length ? [{ u, ok, yet, rest: L.length - ok - yet }] : []; }), te(id)).map(({ u, ...x }) => gyo(at(id, u.id), u.name, x)))); });
  }
  /* まだ 1 枚も見ていない行は、次の 1 つだけにする。手をつけた単元（T）があれば、カードが出るのと同じく、そちらが先 */
  const tsugiMade = (L, T = []) => { const mada = L.filter(x => !x.ok && !x.yet), nx = mada.find(x => T.includes(x.u?.name)) || mada[0]; return L.filter(x => x.ok || x.yet || x === nx); };
  const sec = (t, L) => h("section", { class: "mi-course", "aria-labelledby": "ob-h" }, h("h2", { id: "ob-h" }, t), h("div", { class: "mi-units" }, L));
  function gyo(href, name, { ok, yet, rest }) {
      const w = x => `width:${100 * x / (ok + yet + rest)}%`;
      return h("a", { class: "mi-unit", href }, h("span", { class: "mi-name" }, h("b", {}, name)), ok + yet > 0 && h("span", { class: "ob-now" }, h("span", { class: "bar ob-bar", "aria-hidden": "true" }, h("i", { style: w(ok) }), h("i", { class: "yet", style: w(yet) })), h("span", { class: "me" }, [["言えた", ok], ["言えなかった", yet], ["まだ見ていない", rest]].filter(x => x[1]).map(([t, x]) => h("span", {}, `${t} ${x}`)))));
  }
  const range = (id, n) => `${(n - 1) * HAKO + 1}〜${(n - 1) * HAKO + size(id, n)}`;

  /* ── 100 枚か、1 単元の一覧 ── */
  function list(main, box, id, n, u) {
    const K = KUMI[id]; document.title = `${K.name}の一覧` + SITE; band(main, "mi-in", crumb(id, true), h("h1", { tabindex: "-1" }, `${K.name} ${u ? u.name : range(id, n)}`));
    ready(main, box, () => load(id, u ? nums(id) : [n]), (bad, held) => {
      if (bad.length) return false; const C = u ? zenbu(id).filter(c => c.p === u.name) : have(id, n), R = recs(id), body = h("div");
      const draw = hide => body.replaceChildren(table(id, C.map(c => { const r = rec(R, c.w); return [c, r ? r[1] ? "言えた" : "言えなかった" : ""]; }), hide));
      const seg = h("div", { class: "seg", role: "group", "aria-label": what(id) }, [[false, what(id) + "を見せる"], [true, what(id) + "をかくす"]].map(([v, t]) => h("button", { type: "button", "aria-pressed": String(!v), onclick: e => { seg.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b === e.currentTarget))); draw(v); } }, t)));
      draw(false); box.append(h("div", { class: "ob-all" }, seg, body)); if (held) $("h1", main).focus({ preventScroll: true });
    });
  }

  /* ── 10 枚の回 ── */
  function kai(main, box, id) {
    const K = KUMI[id], h1 = h("h1", { tabindex: "-1" }, K.name); let steps = h("ol", { class: "steps mi-steps" }), key = null; document.title = cards(id) + SITE; band(main, "mi-in", crumb(id, true), h1, steps);
    const f = e => { if (key && !e.ctrlKey && !e.altKey && !e.metaKey && !e.repeat && (e.key === "1" || e.key === "2")) { e.preventDefault(); key(e.key === "1"); } }; document.addEventListener("keydown", f); later(() => document.removeEventListener("keydown", f));
    const start = () => { key = null; ready(main, box, () => pick(id), begin); };
    const begin = ({ cards, bad }, held) => {
      const t = tally(id), Q = cards.map(c => ({ c })), L = [...Q]; let i = 0; if (!Q.length && bad.length) return false; const zen = t.did + t.n; h1.textContent = !t.sumi && zen > MAI ? `今日の ${zen} 枚：${t.did + 1}〜${t.did + Q.length} 枚目` : `${t.call} ${Q.length} 枚`;
      if (!Q.length) { h1.textContent = K.name; steps.replaceWith(steps = h("ol", { hidden: true })); box.replaceChildren(h("p", { class: "lead" }, `いま出すカードはありません。${when(t.next)}です。`), h("div", { class: "row" }, h("a", { class: "btn primary", href: at(id) }, K.name + "へ戻る"))); return; }
      const dots = () => { const t = h("ol", { class: "steps mi-steps", "aria-label": "進み具合" }, Q.map((x, j) => { const c = L[i] === x ? "cur" : x.ok == null ? "" : x.ok ? "ok" : "ng"; return h("li", { class: c || null, "aria-current": c === "cur" ? "step" : null }, String(j + 1), h("span", { class: "vh" }, `枚目：${{ cur: "いまここ", ok: "言えた", ng: "まだ" }[c] || "これから"}`)); })); steps.replaceWith(t); steps = t; };
      /* 見出しに焦点を移す。カードの頭が画面の外か、下のほうにあるときだけ送る */
      const top = e => { e.focus({ preventScroll: true }); const y = box.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .5) scrollBy(0, y - 24); };
      const draw = focus => {
        key = null; dots(); if (i === L.length) return end(); const x = L[i], c = x.c, again = i >= Q.length;
        const head = h("h2", { class: "vh", tabindex: "-1" }, again ? `もう一度 ${i - Q.length + 1} / ${L.length - Q.length}` : `カード ${i + 1} / ${Q.length}`);
        const word = [...c.e.matchAll(/\*([^*]+)\*/g)].map(m => m[1]).join(" … "), q = T(id, h("p", { class: "mi-q", lang: lang(id) }, line(id, c.e))), panel = h("div", { class: "mi-panel" }, (again || (!i && !t.any)) && h("p", { class: "mi-how" }, again ? "もう一度" : K.how), q, word && !K.q && h("p", { class: "vh" }, `線の${K.go || "語"}は `, h("span", { lang: lang(id) }, word))), foot = h("div", { class: "row mi-foot ob-foot" });
        const say = ok => { key = null; if (!again) x.mae = rec(recs(id), c.w)?.[1] || 0; answer(id, c, ok, again, x.mae); if (!again) { x.ok = ok; if (!ok) L.push(x); } i++; draw(true); };
        foot.append(btn("答えを見る", () => { const a = back(c); panel.append(a); foot.replaceChildren(btn("言えた", () => say(true)), btn("まだ", () => say(false))); key = say; $("h3", a).focus({ preventScroll: true }); show(foot, panel); }, " primary"));
        box.replaceChildren(...[noStore(), h("section", { class: "mi-main" }, head, panel, foot)].filter(Boolean)); if (focus) top(head);
      };
      /* 答え。語と意味が見出し */
      const back = c => { const [ky, kt] = c.k || [], n = [ky > 0 && `${K.k[0]} ${ky} ${K.k[1]}`, kt > 0 && `${K.k[2]} ${kt} ${K.k[3]}`].filter(Boolean);
        return T(id, h("div", { class: K.q ? "ob-back ob-kotae" : "ob-back" }, h("h3", { tabindex: "-1" }, h("span", { lang: lang(id) }, c.w), h("small", {}, HIN[c.p] || c.p), h("span", { class: "ob-m" }, c.m)), c.y && h("p", {}, c.y), h("p", {}, c.t), c.s && h("p", { class: "quiet" }, c.s), c.n && h("p", {}, c.n),
          c.r?.length > 0 && h("p", {}, h("span", { class: "mi-k" }, K.r || "派生語"), c.r.map(([w, p, m]) => h("span", { class: "ob-r" }, h("span", { lang: lang(id) }, w), `（${HIN[p] || p}）${m}`))), n.length > 0 && h("p", { class: "quiet" }, `${n.join("、")}に出た${K.go || "語"}`))); };
      /* 答えが画面の下にはみ出すときだけ、押す所が見える所まで送る。例文は画面の上に残す */
      const show = (foot, panel) => { const d = foot.getBoundingClientRect().bottom - innerHeight + 16, m = panel.getBoundingClientRect().top - 8; if (d > 0 && m > 0) scrollBy({ top: Math.min(d, m), behavior: calm.matches ? "auto" : "smooth" }); };
      const end = () => {
        const R = recs(id), d = today(), days = Q.map(x => rec(R, x.c.w)[0] - d), one = days.every(n => n === days[0]), row = x => [x.c, one ? "" : when(rec(R, x.c.w)[0] - d)], /* 次の日がどれも同じなら、1 行で言う */ yet = Q.filter(x => !x.ok), ok = Q.filter(x => x.ok), nx = tally(id), head = h("h2", { tabindex: "-1" }, `${Q.length} 枚終わり・言えた ${ok.length} 枚`);
        /* 並べるのは、まだの語だけ。言えた語は、一覧にある */
        box.replaceChildren(...[noStore(), part("mi-end", head, /* 今日の分が残っているときは、続きを濃くする */ nx.n > 0 && !nx.sumi ? h("div", { class: "row mi-foot" }, btn(`${nx.call} ${nx.n} 枚`, start, " primary"), h("a", { class: "link", href: at(id) }, "終わる"))
          : h("div", { class: "row mi-foot" }, h("a", { class: "btn primary", href: at(id) }, "終わる"), nx.n > 0 && h("button", { type: "button", class: "link", onclick: start }, `${nx.call} ${nx.n} 枚`)), one && h("p", {}, `${Q.length > 1 ? "どれも" : ""}${when(days[0])}。`), yet.length > 0 && h("div", {}, h("h3", {}, "まだ"), table(id, yet.map(row))))].filter(Boolean)); top(head);
      };
      draw(held);
    };
    start();
  }

  /* ── 入口の部品と、画面の切りかえ ── */
  let moved = false; addEventListener("hashchange", () => { moved = true; });
  const page = (main, id, arg) => {
    const box = h("div", { class: "mi ob" }), n = +arg, u = tan(id).find(u => u.id === arg); main.append(box);
    if (arg === "kai") kai(main, box, id); else if (nums(id).includes(n)) list(main, box, id, n); else if (u) list(main, box, id, 0, u); else home(main, box, id);
    if (moved && (document.activeElement === document.body || !document.activeElement)) $("h1", main).focus({ preventScroll: true });
  };
  const much = id => tally(id).due.length ? "出し直すカードあり" : "";
  return Object.assign(page, {
    /* app.js の route() が使う。その組の教科。組がなければ undefined */
    sub: id => own(KUMI, id) ? KUMI[id].sub : undefined,
    /* 表紙の「今日のカード」。期限の来たカードがある組、新しいカードだけの組、今日の 10 枚が済んだ組の順に、3 組まで。枚数は、押すと始まる回の枚数。済んだ組と、出すカードがない組は、入口へ。どの組も記録がなければ null */
    omote() { const mada = t => t.sumi || !t.n ? 0 : t.due.length ? 2 : 1, L = Object.keys(KUMI).map(id => [id, tally(id)]).filter(([, t]) => t.any).sort(([, a], [, b]) => mada(b) - mada(a)).slice(0, 3); return L.length ? h("p", { class: "ob-omote" }, "今日のカード", L.map(([id, t]) => { const go = mada(t) > 0; return h("a", { href: at(id, go && "kai") }, `${KUMI[id].name} ${go ? t.n + " 枚" : t.sumi ? "今日は済み" : when(t.next)}`); })) : null; },
    /* 単元の地図の、その教科の組ごとの 1 行 */
    row(sub) { return Object.keys(KUMI).filter(id => KUMI[id].sub === sub).map(id => h("a", { class: "mi-unit", href: at(id) }, h("span", { class: "mi-name" }, h("b", {}, cards(id))), h("span", { class: "mi-was" }, much(id)))); },
    /* 単元の入口の 1 段 */
    unit(u) { return Object.keys(KUMI).filter(id => KUMI[id].sub === u.sub && KUMI[id].tan === u.id).map(id => part("mi-toc", h("h2", {}, cards(id)), h("p", {}, "1 回 10 枚。忘れたころに、もう一度出します。"), h("div", { class: "row" }, h("a", { class: "btn", href: at(id) }, "カードを開く"), h("span", { class: "quiet" }, much(id))))); }
  });
})();
