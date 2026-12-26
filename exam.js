/* 数学の模試と、教科に共通の部品（ほかの教科は exam-kyoka.js）。1 組を選んで時間を計り、終わったら自己採点する。
   記録は localStorage の kyodai-exam だけに置く。診断の履歴（Store）は、解いたことがあるかを見るために読むだけで、書き込まない。
   1 回分の形：{ t: 開始, end: 終了時刻, fin: 終えた時刻, kind, ids: [問題 id], ev: [[時刻, 問題 id, 印]], m: { 問題 id: { 観点: 点 } } }
   印は 0 = なし、1 = 手をつけた（戻ったときも）、2 = 書けた。残り時間は end から、題ごとの時間は ev から計算する */
const EXAM = (() => {
  const MIN = 6e4, FULL = 5, SITE = " — 石段", AX = Object.keys(AXES);
  const KINDS = {
    sci: { name: "理系", n: 6, min: 150, from: "すべての題から選びます。", ok: () => true },
    hum: { name: "文系", n: 5, min: 120, from: "文理共通の題だけから選びます。", ok: p => p.scope === "文理共通" } };

  /* ── 記録 ── */
  const has = id => Object.hasOwn(PB, id);
  /* 記録の置き場。ROOT は画面の番地（"exam" など）、own は題がいまの問題集にあるか */
  function book(KEY, ROOT, KINDS, own) {
  let mem = null, stored = true;
  const sound = x => !!x && x.t > 0 && x.end > x.t && Object.hasOwn(KINDS, x.kind) && Array.isArray(x.ids) && x.ids.length > 0 && Array.isArray(x.ev) && !!x.m && typeof x.m === "object";
  function load() {
    let o = mem; if (stored) try { o = JSON.parse(localStorage.getItem(KEY) || "null"); } catch { /* 読めない記録は使わない */ }
    const s = { v: 1, cur: sound(o?.cur) ? o.cur : null, past: (Array.isArray(o?.past) ? o.past : []).filter(x => sound(x) && x.fin >= x.t) };
    if (s.cur) { s.cur.ids = s.cur.ids.filter(own); if (!s.cur.ids.length) s.cur = null; } // 問題集からなくなった題は外す
    return s;
  }
  function save(s) { mem = s; try { localStorage.setItem(KEY, JSON.stringify(s)); stored = true; } catch { stored = false; } }
  /* 進行中の 1 回を書きかえる。ほかのタブで終わっていたら、いまの状態を表示し直す */
  function edit(x, fn) { const s = load(), c = s.cur; if (!c || c.t !== x.t || !!c.fin !== !!x.fin) { show(); return null; } fn(c, s); save(s); return c; }
  addEventListener("storage", e => { if (e.key === KEY && view.name === "exam" && view.id.replace(/-\d+$/, "") === ROOT) route(); });
  const unsaved = () => !stored && h("p", { class: "msg" }, "この環境では記録を保存できません。ページを閉じると、模試の内容は消えます。");
  const drop = (x, text) => h("button", { class: "btn small", type: "button", onclick: () => { if (edit(x, (_, s) => { s.cur = null; })) show(); } }, text);
  return { load, save, edit, unsaved, drop };
  }
  const bk = book("kyodai-exam", "exam", KINDS, has), { load, save, edit, unsaved, drop } = bk;

  /* ── 出題 ── */
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function lastSeen(s) { const o = {}, see = (id, t) => { o[id] = Math.max(o[id] || 0, t); }; for (const e of Store.S.log) see(e.p, e.t); for (const x of s.past) x.ids.forEach(id => see(id, x.t)); return o; }
  function plan(kind, s) {
    const K = KINDS[kind], pool = PROBLEMS.filter(K.ok), seen = lastSeen(s), n = Math.min(K.n, pool.length);
    return { K, pool, seen, n, min: Math.round(K.min / K.n * n), fields: new Set(pool.map(p => p.field)).size, fresh: pool.filter(p => !seen[p.id]).length };
  }
  /* まだ出していない分野を先に、その中ではまだ解いていない題、解いてから長くたった題の順に選ぶ */
  function pick({ pool, seen, n }) {
    const left = shuffle([...pool]).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0)), used = {}, out = [];
    while (out.length < n) { const few = Math.min(...left.map(p => used[p.field] || 0)), [p] = left.splice(left.findIndex(p => (used[p.field] || 0) === few), 1); used[p.field] = few + 1; out.push(p.id); }
    return shuffle(out);
  }

  /* ── 計算 ── */
  /* 印と印のあいだの時間を、そのとき取り組んでいた題に足す。「手をつけた」を押し忘れて「書けた」だけ押した題にも、直前の印からの時間を足す */
  function tally(x, now) {
    const ms = {}, st = {}; let at = x.t, on = null, idle = 0;
    const flow = (t, id) => { const d = Math.max(0, Math.min(t, x.end) - at); at += d; if (id) ms[id] = (ms[id] || 0) + d; else idle += d; };
    for (const [t, id, k] of x.ev) { flow(t, on || (k === 2 ? id : null)); st[id] = k; on = k === 1 ? id : on === id ? null : on; }
    flow(now, on); return { ms, st, on, idle };
  }
  const got = (x, id) => AX.reduce((s, k) => s + (x.m[id]?.[k] || 0), 0), total = x => x.ids.reduce((s, id) => s + got(x, id), 0), per = FULL * AX.length;
  const marked = (x, id) => AX.every(k => x.m[id]?.[k] != null);
  const clock = ms => { const s = Math.ceil(Math.max(0, ms) / 1000), z = v => String(v).padStart(2, "0"); return `${Math.floor(s / 3600)}:${z(Math.floor(s / 60) % 60)}:${z(s % 60)}`; };
  const mins = ms => ms < MIN / 2 ? "1 分未満" : Math.round(ms / MIN) + " 分";
  const when = (t, o) => new Date(t).toLocaleString("ja-JP", o), HM = { hour: "numeric", minute: "2-digit" }, DHM = { month: "numeric", day: "numeric", ...HM };
  const titleOf = id => has(id) ? h("a", { href: "#p-" + id }, PB[id].title) : "いまの問題集にない題";

  /* ── 部品 ── */
  const put = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  const add = (e, ...kids) => e.append(...kids.flat().filter(Boolean));
  function show() { route(); scrollTo(0, 0); const t = $("h1", main); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } }
  /* 取り消せない操作の前に、その場で確かめる */
  function askBox(opener, text, acts) {
    const shut = () => { box.hidden = true; opener.setAttribute("aria-expanded", "false"); opener.focus(); };
    const box = h("div", { class: "ex-ask", hidden: true, role: "group", "aria-label": "確認", onkeydown: e => { if (e.key === "Escape") shut(); else if (e.repeat && e.key !== "Tab") e.preventDefault(); } }, h("p", {}, text), h("div", { class: "row" }, h("button", { class: "btn small", type: "button", onclick: shut }, "続ける"), acts));
    opener.setAttribute("aria-expanded", "false"); box.open = () => { box.hidden = false; opener.setAttribute("aria-expanded", "true"); $("button", box).focus(); }; return box;
  }

  /* ── 始める前 ── 共通テストの通し（michi/page.js）と二次の模試を並べる。どの教科も同じ形 */
  const toshi = sub => typeof michiPage === "function" && michiPage.toshi(sub);
  const niji = (...kids) => h("section", { class: "mi-course", "aria-labelledby": "h-niji" }, h("h2", { id: "h-niji" }, "二次の模試"), h("div", { class: "ex-niji" }, h("p", {}, "時間を計って 1 組を解きます。答案は紙に書き、終わったら模範答案と見比べて自分で採点します。"), kids));
  function lobby(box, s) {
    document.title = "数学の模試" + SITE;
    const card = kind => {
      const q = plan(kind, s), { K, n } = q, notes = [];
      if (n && n < K.n) notes.push(`いま出せるのは ${n} 題です。時間も ${q.min} 分に縮めます。`);
      if (q.fields < n) notes.push(`いまは ${q.fields} 分野なので、同じ分野の題が重なります。`);
      if (q.fresh < n) notes.push(q.fresh ? `まだ解いていない題は ${q.fresh} 題です。残りは、前に解いた題から出します。` : "どの題も一度は解いています。解いてから長くたった題を先に出します。");
      if (!n) notes.push("いま出せる題がありません。");
      const go = () => { const now = load(); if (!now.cur) { const f = plan(kind, now), t = Date.now(); now.cur = { t, end: t + f.min * MIN, kind, ids: pick(f), ev: [], m: {} }; save(now); } show(); };
      return h("section", { class: "sheet ex-card" }, h("h3", {}, K.name), h("p", { class: "ex-size" }, `${n ? q.min : K.min} 分・${n || K.n} 題`), h("p", {}, K.from), notes.map(t => h("p", { class: "quiet" }, t)),
        h("button", { class: "btn primary", type: "button", disabled: !n, onclick: go }, K.name + "の模試を始める"));
    };
    add(box, h("h1", {}, "数学の模試"), unsaved(), toshi("sugaku"), niji(
      h("div", { class: "ex-cards" }, Object.keys(KINDS).map(card)),
      h("p", { class: "quiet" }, "二次の模試は、始めると時計が止まりません。ページを閉じても、開き直せば続きから解けます。")));
    const past = [...s.past].sort((a, b) => b.t - a.t);
    if (past.length) add(box, h("section", { class: "mi-course", "aria-labelledby": "h-past" }, h("h2", { id: "h-past" }, "二次の結果"), h("table", { class: "ex-table" },
      h("caption", {}, "観点の数字は得点率（%）です。"), h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "開始"), AX.map(k => h("th", { scope: "col" }, AXES[k].name)), h("th", { scope: "col" }, "合計"))),
      h("tbody", {}, past.map(x => h("tr", {}, h("th", { scope: "row" }, h("a", { href: "#exam-" + x.t }, `${when(x.t, DHM)} ${KINDS[x.kind].name}`)), AX.map(k => h("td", {}, String(Math.round(100 * x.ids.reduce((v, id) => v + (x.m[id]?.[k] || 0), 0) / (FULL * x.ids.length))))), h("td", {}, h("b", {}, String(total(x))), h("small", {}, ` / ${per * x.ids.length}`))))))));
  }

  /* ── 模試中 ── */
  /* 1 題分の印。push(id, 印) で記録する */
  function marker(id, i, push, over) {
    const set = k => push(id, k);
    const a = h("button", { class: "ex-mark", type: "button", onclick: () => set(now ? 0 : 1) }, "手をつけた"), b = h("button", { class: "ex-mark", type: "button", onclick: () => set(now === 2 ? 1 : 2) }, "書けた"), info = h("span", { class: "clock" }), back = h("button", { class: "link", type: "button", onclick: () => { set(1); b.focus(); } }, "この題に戻る");
    let now = 0;
    return { id, paint(r) { now = r.st[id] || 0; const here = r.on === id, ms = r.ms[id] || 0; a.setAttribute("aria-pressed", String(now > 0)); b.setAttribute("aria-pressed", String(now === 2)); back.hidden = now !== 1 || here || over();
        put(info, !now ? "" : now === 2 && !ms ? "時間の記録なし" : (here ? "取り組み中・" : now === 1 ? "中断・" : "") + mins(ms)); },
      el: h("div", { class: "watch", role: "group", "aria-label": `${i + 1} 番の印` }, a, b, info, back) };
  }
  /* make(印の部品の列) は { el: 題を並べた要素, row: 帯に足す行, paint: 毎秒の描き直し } を返す（row と paint は省ける） */
  function sit(box, x, { edit, unsaved, drop }, title, make) {
    const n = x.ids.length, time = h("b", { class: "ex-time", role: "timer" }), prog = h("span", { class: "quiet" }), say = h("p", { class: "ex-say", role: "status" }), stop = h("button", { class: "btn", type: "button" }), over = () => Date.now() >= x.end;
    const finish = () => { if (edit(x, c => { c.fin = Math.max(c.t, Math.min(Date.now(), c.end)); })) show(); };
    const ask = askBox(stop, "終えると、問題へは戻れません。模範答案が開いて採点に進みます。", [h("button", { class: "btn small primary", type: "button", onclick: finish }, "終えて採点へ進む"), drop(x, "記録せずにやめる")]);
    stop.onclick = () => over() ? finish() : ask.open();
    const push = (id, k) => { const c = edit(x, c => { c.ev.push([Date.now(), id, k]); }); if (c) { x = c; paint(); } };
    const cards = x.ids.map((id, i) => marker(id, i, push, over)), body = make(cards);
    function paint() {
      const now = Date.now(), left = x.end - now, r = tally(x, now); cards.forEach(c => c.paint(r)); body.paint?.(r); put(time, clock(left));
      put(prog, `書けた ${x.ids.filter(id => r.st[id] === 2).length} / ${n} 題`); put(stop, left > 0 ? "終了する" : "採点へ進む"); stop.classList.toggle("primary", left <= 0); if (left <= 0 && !ask.hidden) { ask.hidden = true; stop.focus(); }
      put(say, left <= 0 ? "時間です。鉛筆を置いて、採点へ進んでください。印はいまからでも直せます。" : left <= 10 * MIN ? "残り 10 分を切りました。書きかけの答案をまとめましょう。" : "");
      document.title = (left > 0 ? "模試" : "時間です") + SITE;
    }
    add(box, h("div", { class: "sheet ex-bar" }, h("div", { class: "ex-row" }, h("span", { class: "ex-left" }, h("span", { class: "quiet" }, "残り "), time), h("span", { class: "quiet ex-until" }, when(x.end, HM) + " まで"), prog, stop), body.row, say, ask),
      h("h1", {}, title), h("p", { class: "quiet" }, "題を始めるときに「手をつけた」、答案ができたら「書けた」を押すと、題ごとの時間を計ります。"), unsaved(), body.el);
    paint(); const timer = setInterval(paint, 1000); cleanup.push(() => clearInterval(timer));
  }
  const papers = cards => ({ el: h("div", { class: "ex-qs" }, cards.map((c, i) => h("article", { class: "sheet exam ex-q", "aria-label": `${i + 1} 番` }, h("div", { class: "ex-body" }, h("span", { class: "boxno", "aria-hidden": "true" }, String(i + 1)), h("div", {}, rich("p", "stmt", PB[c.id].st), srcLine(PB[c.id]))), c.el))) });

  /* ── 自己採点 ── */
  const STATE = ["手をつけた印なし", "途中まで", "書けた"]; /* 模試中に付けた印の呼び名 */
  function grade(box, x) {
    document.title = "模試の自己採点" + SITE;
    const n = x.ids.length, r = tally(x, x.fin), prog = h("span", {}), sum = h("b", { class: "ex-time" }), all = h("span", { class: "ex-left ex-red" }, h("span", { class: "quiet" }, "合計 "), sum, h("small", {}, ` / ${per * n}`)), /* 合計は、全部に点をつけるまで出さない */ msg = h("p", { class: "msg", role: "alert" }), paints = [];
    const paint = () => { put(prog, `採点 ${x.ids.filter(id => marked(x, id)).length} / ${n} 題`); put(sum, String(total(x))); all.hidden = !x.ids.every(id => marked(x, id)); paints.forEach(f => f()); };
    const set = (id, o) => { const c = edit(x, c => { c.m[id] = { ...c.m[id], ...o }; }); if (c) { x = c; msg.textContent = ""; paint(); } };
    const one = (id, i) => {
      const p = PB[id], st = r.st[id] || 0, bad = p.hole.lines.find(l => l.bad), pts = h("b", {}), name = (k, v) => `ex-${i}-${k}-${v}`;
      const rows = AX.map(k => h("fieldset", { class: "ex-ax" }, h("legend", {}, h("b", {}, AXES[k].name), " ", h("span", { class: "quiet" }, AXES[k].desc)),
        h("div", { class: "ex-pts" }, [...Array(FULL + 1).keys()].map(v => h("label", {}, h("input", { type: "radio", name: `ex-${i}-${k}`, id: name(k, v), value: v, checked: x.m[id]?.[k] === v, onchange: () => set(id, { [k]: v }) }), h("span", {}, String(v)))))));
      const blank = st !== 2 && h("button", { class: "btn small", type: "button", onclick: () => { set(id, Object.fromEntries(AX.map(k => [k, 0]))); AX.forEach(k => { $("#" + name(k, 0), box).checked = true; }); } }, "白紙なので 0 点にする");
      paints.push(() => put(pts, String(got(x, id))));
      return h("section", { class: "ex-one", "aria-labelledby": `h-ex-${i}` },
        h("div", { class: "ex-read" }, h("article", { class: "sheet exam" }, h("header", {}, h("span", { class: "boxno" }, String(i + 1)), h("h2", { id: `h-ex-${i}` }, p.title)), rich("p", "stmt", p.st), srcLine(p), h("p", { class: "quiet" }, h("b", {}, STATE[st]), `・${p.field}・目安 ${p.min} 分${st && r.ms[id] ? `・かかった時間 ${mins(r.ms[id])}` : ""}`)),
          h("section", { class: "sheet model" }, h("h3", {}, "模範答案"), p.model.map(l => rich("p", "", l)), h("div", { class: "note ex-note" }, h("h3", {}, "採点の要点"), bad && h("p", { class: "quiet" }, "次の行には論理の穴があります。自分の答案と見比べてください。"), bad && rich("p", "ex-bad", bad.t), rich("p", "", p.hole.fix), rich("p", "", p.note)))),
        h("div", { class: "sheet ex-score" }, h("p", { class: "ex-sum" }, h("span", {}, `${i + 1} 番の点`), h("span", { class: "ex-red" }, pts, h("small", {}, ` / ${per}`))), rows, blank));
    };
    const done = () => {
      const lack = x.ids.flatMap((id, i) => AX.filter(k => x.m[id]?.[k] == null).map(k => ({ i, k })));
      if (lack.length) { msg.textContent = `まだ点をつけていない所が ${lack.length} か所あります。${lack[0].i + 1} 番の「${AXES[lack[0].k].name}」から続けてください。`; $(`#ex-${lack[0].i}-${lack[0].k}-0`, box).focus(); return; }
      if (!edit(x, (c, s) => { s.past.push(c); s.cur = null; })) return; const to = "#exam-" + x.t; if (location.hash === to) show(); else location.hash = to;
    };
    const quit = h("button", { class: "link", type: "button" }, "採点せずに、この模試を消す"), ask = askBox(quit, "この模試の印と点は残りません。", [drop(x, "消す")]); quit.onclick = ask.open;
    add(box, h("div", { class: "sheet ex-bar" }, h("div", { class: "ex-row" }, prog, all)),
      h("h1", {}, "自己採点"), h("p", {}, `自分の答案を模範答案と見比べて、観点ごとに 0〜${FULL} 点をつけます。直す所がなければ ${FULL} 点、大筋が合っていれば 3 点、書いていなければ 0 点が目安です。解き方がちがっても、筋が通っていれば点をつけてください。`), unsaved(),
      x.ids.map(one), msg, h("div", { class: "row" }, h("button", { class: "btn primary", type: "button", onclick: done }, "結果を見る")), quit, ask);
    paint();
  }

  /* ── 結果 ── */
  /* 題ごとの時間の棒。手をつけた題だけ。goal(id) は目安の分（なければ 0） */
  function bars(x, r, goal) {
    const st = id => r.st[id] || 0, spent = id => st(id) ? r.ms[id] || 0 : 0, wide = Math.max(MIN, ...x.ids.filter(st).map(id => Math.max(spent(id), goal(id) * MIN)));
    return h("div", {}, x.ids.map((id, i) => st(id) > 0 && h("div", { class: "axis" }, h("span", { class: "axis-n" }, `${i + 1} 番`), h("span", { class: "bar ex-bar-t" }, h("i", { style: `width:${100 * spent(id) / wide}%` }), goal(id) > 0 && h("span", { style: `left:${100 * goal(id) * MIN / wide}%` })), h("span", { class: "axis-v" }, spent(id) ? mins(spent(id)) : "—"),
      h("span", { class: "axis-d" }, [goal(id) > 0 && `目安 ${goal(id)} 分`, STATE[st(id)]].filter(Boolean).join("・")))), h("p", { class: "quiet" }, "縦線が目安です。時間は、模試中に押した印から計算しています。"));
  }
  function result(box, x, busy) {
    const K = KINDS[x.kind], n = x.ids.length, r = tally(x, x.fin), no = id => `${x.ids.indexOf(id) + 1} 番`, nos = a => a.map(id => x.ids.indexOf(id) + 1).join("、") + " 番", st = id => r.st[id] || 0, spent = id => st(id) ? r.ms[id] || 0 : 0;
    document.title = `${K.name}の模試の結果` + SITE;
    const sums = Object.fromEntries(AX.map(k => [k, x.ids.reduce((s, id) => s + (x.m[id]?.[k] || 0), 0)])), min = Math.min(...Object.values(sums)), top = FULL * n, low = min === top ? [] : AX.filter(k => sums[k] === min), flat = low.length === AX.length;
    const low_ = x.ids.filter(id => has(id) && got(x, id) < per), hand = low_.filter(id => st(id) || got(x, id)), worst = (hand.length ? hand : low_).sort((a, b) => got(x, a) - got(x, b))[0]; /* 白紙の題は、手をつけた題に直す所がないときだけすすめる */

    const weak = min === top ? h("p", {}, "すべての観点が満点です。") : flat ? h("p", {}, `どの観点も ${top} 点中 ${min} 点でした。点の低い題から解き直してください。`) : low.map(k => h("div", { class: "ex-weak" }, h("p", {}, "いちばん低いのは「", h("b", {}, AXES[k].name), `」で、${top} 点中 ${min} 点でした。${AXES[k].desc}です。`),
      h("h3", {}, "この観点で点を落とした題"), h("ul", { class: "links" }, x.ids.filter(id => got(x, id) && (x.m[id]?.[k] || 0) < FULL).sort((a, b) => (x.m[a]?.[k] || 0) - (x.m[b]?.[k] || 0)).slice(0, 3).map(id => h("li", {}, titleOf(id), h("span", {}, `${no(id)}・${x.m[id]?.[k] || 0} / ${FULL}`))))));
    /* 戻るとよい原因。いちばん低い観点で点を落とした題の、その観点の段に付いた原因を、落とした点の多い順に 3 つまで */
    const dan = { plan: p => p.plan.opts.map(o => o.c), form: p => p.key.opts.map(o => o.c), calc: p => p.calc.flatMap(q => q.traps.map(t => t[2])), logic: p => [p.hole.c] }, omo = {};
    if (!flat) for (const k of low) for (const id of x.ids) if (has(id) && got(x, id)) { const v = FULL - (x.m[id]?.[k] || 0); if (v > 0) for (const c of new Set(dan[k](PB[id]))) if (Object.hasOwn(CAUSES, c ?? "")) omo[c] = (omo[c] || 0) + v; }
    const back = Object.keys(omo).sort((a, b) => omo[b] - omo[a]).slice(0, 3);

    /* 時間配分 */
    const used = x.ids.some(st), lost = r.idle + x.ids.reduce((s, id) => s + (st(id) ? 0 : r.ms[id] || 0), 0), goal = id => has(id) ? PB[id].min * MIN : 0, says = [];
    if (used) {
      const over = x.ids.filter(id => goal(id) && spent(id) > goal(id) * 1.3).sort((a, b) => spent(b) - goal(b) - spent(a) + goal(a))[0], none = x.ids.filter(id => !st(id) && !got(x, id)), rest = x.end - x.fin;
      if (over) says.push(got(x, over) < per / 2 ? `${no(over)}に ${mins(spent(over))}かけて、${per} 点中 ${got(x, over)} 点でした。手が止まったら一度ほかの題へ移り、残り時間で戻るほうが点になりやすくなります。` : `${no(over)}は目安より ${mins(spent(over) - goal(over))}長くかかりました。模範答案と比べて、短くできる計算を探してください。`);
      if (none.length) says.push(`${nos(none)}は手をつけていません。はじめに全題を読み、解けそうな題から始めると、点の取りこぼしが減ります。`);
      if (lost > 10 * MIN) says.push(`どの題にも印のない時間が ${mins(lost)}ありました。題を選ぶ時間が長くなかったか、思い出してみてください。`);
      if (rest > 10 * MIN && total(x) < per * n) says.push(`${mins(rest)}残して終えています。残った時間は、場合分けと範囲の見直しに使えます。`);
      if (!says.length) says.push("どの題も、目安から大きく外れていません。");
    } else says.push("印がないので、題ごとの時間は出せません。次の模試では、題を始めるときに「手をつけた」を押してください。");

    add(box, h("nav", { class: "crumb" }, h("a", { href: "#exam" }, "模試")), h("h1", {}, `${K.name}の模試の結果`),
      h("div", { class: "ex-total" }, h("p", { class: "ex-red" }, h("b", {}, String(total(x))), h("small", {}, ` / ${per * n} 点`)), h("p", { class: "quiet" }, `${when(x.t, DHM)} 開始・${Math.round((x.end - x.t) / MIN)} 分のうち ${mins(x.fin - x.t)}使用`), h("p", {}, "この点数は、自分でつけた学習用の目安です。京大の配点や採点基準とは関係ありません。")),
      h("div", { class: "row" }, worst && h("a", { class: "btn primary", href: "#p-" + worst }, "診断で解き直す：" + PB[worst].title), h("a", { class: "btn", href: "#exam" }, busy ? "進行中の模試へ戻る" : "模試の一覧へ")),
      h("div", { class: "ex-two" },
        h("section", { "aria-labelledby": "h-pts" }, h("h2", { id: "h-pts" }, "題ごとの点"), h("table", { class: "ex-table" }, h("caption", {}, "題名から診断問題へ移れます。"), h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "題"), AX.map(k => h("th", { scope: "col" }, AXES[k].name)), h("th", { scope: "col" }, "計"))),
          h("tbody", {}, x.ids.map((id, i) => h("tr", {}, h("th", { scope: "row" }, h("span", { class: "no" }, String(i + 1)), " ", titleOf(id)), AX.map(k => h("td", {}, String(x.m[id]?.[k] || 0))), h("td", {}, h("b", {}, String(got(x, id))))))),
          h("tfoot", {}, h("tr", {}, h("th", { scope: "row" }, "合計"), AX.map(k => h("td", { class: !flat && low.includes(k) ? "ex-low" : "" }, String(sums[k]))), h("td", {}, h("b", {}, String(total(x)))))))),
        h("section", { "aria-labelledby": "h-weak" }, h("h2", { id: "h-weak" }, "弱い観点"), weak, back.length > 0 && [h("h3", {}, "戻るとよい原因"), h("p", { class: "chips" }, back.map(causeLink))])),
      h("section", { "aria-labelledby": "h-time" }, h("h2", { id: "h-time" }, "時間配分"), h("div", { class: "ex-two" },
        used && bars(x, r, id => has(id) ? PB[id].min : 0),
        h("ul", { class: "tasks" }, says.map(t => h("li", {}, t))))));
  }

  /* #exam は進み具合に合った画面、#exam-<開始時刻> はその回の結果 */
  function page(t) {
    const s = load(), box = h("div", { class: "ex" }), old = t && s.past.find(x => x.t === +t); main.append(box);
    if (old) result(box, old, !!s.cur); else if (s.cur) s.cur.fin ? (grade(box, s.cur), add(box, toshi("sugaku"))) : sit(box, s.cur, bk, `${KINDS[s.cur.kind].name}の模試`, papers); else lobby(box, s);
  }
  return { page, load, STATE, MIN, HM, DHM, book, shuffle, tally, clock, mins, when, put, add, show, askBox, sit, bars, toshi, niji };
})();
