/* 物理・化学・国語・英語の模試。#exam-<教科id> は進み具合に合った画面、#exam-<教科id>-<開始時刻> はその回の結果。
   時計、印、記録の置き場は exam.js（数学）の部品を使う。題のデータは読むだけで、題が増えれば、そのまま選ぶ候補に入る。
   先に exam.js と各教科の page.js を読む。app.js の部品を使う（呼ばれるのは app.js を読んだ後）。
   記録は教科ごとに localStorage の kyodai-exam-<教科id> だけに置く。診断の記録は、解いたことがあるかを見るために読むだけ。
   1 回分の形は数学と同じで、kind は "niji"、at は開いている題の番号、m は { 題: { 項目の番号: 0 できた・1 あいまい・2 できていない } } */
const EXAM2 = (() => {
  const { STATE, MIN, HM, DHM, book, shuffle, tally, mins, when, put, add, show, askBox, sit, bars, toshi, niji } = EXAM, SITE = " — 石段", KINDS = { niji: {} }, SHORT = .8, OVER = 10;
  const arr = x => Array.isArray(x) ? x : [], own = (o, k) => typeof k === "string" && Object.hasOwn(o, k), ky = id => (typeof KYOKA === "undefined" ? [] : KYOKA.list).find(s => s.id === id);

  /* ── 教科ごとの決まり ── min は制限時間、slots は大問の並び [名前, その欄に入る題か]。
     化学と国語の欄は、題の topic の言葉で決める。どの言葉にも当たらない題は、「物質と量」「論理的な文章」に入る */
  const KOU = /糖|アミノ|ペプチド|たんぱく|タンパク|重合|高分子|樹脂|ゴム|繊維|核酸|酵素/, YUU = /構造決定|異性体|エステル|芳香|有機|アルコール|アルケン|アルカン|カルボン|油脂/, HEI = /平衡|緩衝|電離|溶解度|定常|速さ|速度|pH/, ZUI = /随筆|小説|物語|体験|日記/;
  const chem = p => KOU.test(p.topic) ? 3 : YUU.test(p.topic) ? 2 : HEI.test(p.topic) ? 1 : 0, prose = p => /^古文/.test(p.topic) ? 2 : /^漢文/.test(p.topic) ? -1 : ZUI.test(p.topic) ? 1 : 0;
  const kindOf = p => p.paras ? "yomu" : p.u ? "wayaku" : p.ja ? "waei" : "jiyu", eng = k => p => kindOf(p) === k;
  const SUB = {
    butsuri: { name: "物理", min: 90, list: () => typeof PPROBLEMS === "undefined" ? [] : PPROBLEMS, causes: () => PCAUSES, load: () => butsuriPage.ui.load(),
      slots: [["力学", p => p.field === "力学"], ["電磁気", p => p.field === "電磁気"], ["熱・波・原子", p => !["力学", "電磁気"].includes(p.field)]] },
    kagaku: { name: "化学", min: 90, list: () => ky("kagaku")?.problems || [], causes: () => ky("kagaku").causes, load: () => kyokaPage.ui.book("kagaku").load(),
      slots: [["物質と量", p => chem(p) === 0], ["平衡と速さ", p => chem(p) === 1], ["有機", p => chem(p) === 2], ["高分子", p => chem(p) === 3]] },
    kokugo: { name: "国語", min: 90, list: () => ky("kokugo")?.problems || [], causes: () => ky("kokugo").causes, load: () => kyokaPage.ui.book("kokugo").load(),
      slots: [["論理的な文章", p => prose(p) === 0], ["随筆・小説", p => prose(p) === 1], ["古文", p => prose(p) === 2]] },
    eigo: { name: "英語", min: 120, list: () => typeof EIGO === "undefined" ? [] : ["setsumei", "wayaku", "waei", "jiyu"].flatMap(k => arr(EIGO[k])), causes: () => EIGO.causes, load: () => EIGO.ui.load(),
      slots: [["長文", eng("yomu")], ["和訳", eng("wayaku")], ["和訳", eng("wayaku")], ["和文英訳", eng("waei")], ["英作文", eng("jiyu")]] } };
  for (const [id, d] of Object.entries(SUB)) Object.assign(d, { id, root: "#exam-" + id, find: x => d.list().find(p => p.id === x), book: book("kyodai-exam-" + id, "exam-" + id, KINDS, x => !!d.find(x)) });

  /* ── 出題 ── */
  /* 題を最後に解いた時刻。診断の記録と、これまでの模試から */
  function lastSeen(d, s) {
    const o = {}, see = (id, t) => { if (t > 0) o[id] = Math.max(o[id] || 0, t); }, r = d.load(); for (const e of r.log) see(e.p, e.t); for (const x of s.past) x.ids.forEach(id => see(id, x.t));
    for (const [k, v] of Object.entries(r.self || {})) see(d.list().find(p => k === p.id || (p.qs && k.startsWith(p.id + "-")))?.id, v?.t); return o;
  }
  /* 大問の欄ごとに 1 題ずつ選ぶ。目安時間の合計が制限時間の 8 割から 10 分超までに入り、解いたことのある題が少なく、解いてから長くたった組を選ぶ。欄がうまらなければ null */
  function pick(d, seen) {
    const at = p => seen[p.id] || 0, pools = d.slots.map(([, ok]) => shuffle(d.list().filter(ok)).sort((a, b) => at(a) - at(b)).slice(0, 12)); let best = null, low = Infinity;
    (function go(i, ids, min, cost) {
      if (cost >= low) return;
      if (i === pools.length) { cost += 1e6 * Math.max(0, d.min * SHORT - min, min - d.min - OVER); if (cost < low) { low = cost; best = ids; } return; }
      pools[i].forEach((p, k) => { if (!ids.includes(p.id)) go(i + 1, [...ids, p.id], min + p.min, cost + (at(p) ? 1000 + k : 0)); });
    })(0, [], 0, 0);
    return best;
  }
  const ready = id => Object.hasOwn(SUB, id) && !!pick(SUB[id], {});

  /* ── 題の種類ごとの見せ方 ── view は模試中と採点の両方で使う { side: 本文, main: 設問 }。答えにあたるものは入れない。
     model は模範答案、items は採点の項目 [見出し, 見分け方, 原因の id の列]、state は項目に付ける印 */
  const en = t => EIGO.ui.en(t), sheet = (...x) => h("article", { class: "sheet exam" }, h("h2", { class: "vh" }, "問題"), x.flat(9)), gloss = p => arr(p.gloss).length > 0 && h("p", { class: "eg-gloss" }, p.gloss.map(([a, b]) => h("span", {}, en(a), " ", b)));
  const T = {
    butsuri: { state: ["合っている", "途中まで", "できていない"], tag: "間違えやすい所：", view: p => ({ main: sheet(butsuriPage.ui.paper(p)) }), model: p => p.model.map(t => rich("p", "", t)),
      items: p => p.calc.map((q, i) => { const { show, symsOf } = butsuriPage.ui; return [q.q.match(/^\(\d+\)/)?.[0] ?? `計算 ${i + 1}`, h("span", { class: "mo-ans" }, "答え ", [].concat(q.ans).flatMap((a, k) => [k ? "、" : "", show(a, symsOf(p, q))])), arr(q.traps).map(t => t[2])]; }) },
    kyoka: { state: () => kyokaPage.ui.STATE, model: p => kyokaPage.ui.answer(p), items: p => { const { bits } = kyokaPage.ui; return p.parts.map(([e, t, c]) => [bits(e), h("span", {}, bits(t)), [c]]); },
      view(p, no, d) { const U = kyokaPage.ui, text = p.text ? U.reader(U.book(d.id), p.text, `ky-u${no}-`) : null; return { side: text && h("div", { class: "ky-side" }, text.el), main: U.paper(p, text, "sheet exam") }; } },
    wayaku: { state: () => EIGO.ui.STATE, view: p => ({ main: sheet(h("p", {}, "下線部を日本語に訳しなさい。"), h("p", { class: "eg-text", lang: "en" }, EIGO.ui.passage(p, false)), gloss(p)) }), model: p => h("p", { class: "eg-ja" }, p.model), items: p => p.parts.map(([e, t, c]) => [en(e), t, [c]]) },
    waei: { state: () => EIGO.ui.STATE, view: p => ({ main: sheet(h("p", {}, "次の文を英語に訳しなさい。"), h("p", { class: "stmt" }, p.ja)) }), model: p => models(p), items: p => p.parts.map(([e, t, c]) => [e, t, [c]]) },
    jiyu: { state: ["できている", "足りない", "書いていない"], model: p => models(p), items: p => p.parts.map(([e, t, c]) => [e, t, [c]]),
      view: p => ({ main: sheet(h("p", {}, p.task), p.talk ? p.talk.map(([who, t]) => h("p", { class: "eg-text", lang: "en" }, h("b", {}, who + ":"), " ", typeof t === "number" ? h("b", {}, `( ${t} )`) : t)) : h("p", { class: "eg-text", lang: "en" }, p.ask), p.fields.length > 1 && h("p", { class: "quiet" }, p.fields.map(f => `${f[1]}：${f[2]}〜${f[3]} 語`).join("、")), p.note && h("p", { class: "eg-gloss" }, p.note)) }) },
    yomu: { state: () => EIGO.ui.STATE, view: long, model: p => p.qs.flatMap(q => [h("h3", {}, `(${q.k})`), h("p", { class: "eg-ja" }, q.model)]),
      items: p => [...p.blanks.map(b => [[`( ${b.k} ) `, en(b.ok)], rich("span", "", b.yes), []]), ...p.qs.flatMap(q => q.parts.map(([e, t, c]) => [[`(${q.k}) `, q.kind === "wayaku" ? en(e) : e], t, [c]]))] } };
  const models = p => p.models.flatMap(([t, e]) => [h("h3", {}, t), h("p", { class: "eg-text", lang: "en" }, e)]);
  const type = (d, p) => T[{ butsuri: "butsuri", eigo: "" }[d.id] ?? "kyoka"] || T[kindOf(p)], states = (d, p) => { const s = type(d, p).state; return typeof s === "function" ? s() : s; }, items = (d, p) => type(d, p).items(p);
  const title = (d, p) => ky(d.id) ? kyokaPage.ui.plain(p.title) : p.title, field = p => p.field || (p.kind || p.paras || p.u ? { yomu: "長文・", wayaku: "和訳・" }[kindOf(p)] || "" : "") + p.topic, href = (d, id) => `#${d.id}-${id}`;
  /* 長文。本文の記号を押すと設問へ、設問の記号を押すと本文へ行く */
  function long(p) {
    const at = {}, qs = {}, go = e => { e.focus({ preventScroll: true }); e.scrollIntoView({ block: "center" }); };
    const spot = (k, t, name) => at[k] = h("button", { class: "ky-ref", type: "button", lang: "ja", "aria-label": name + "。設問へ", onclick: () => go(qs[k]) }, t), see = (k, t) => h("button", { class: "ky-ref", type: "button", title: "本文を見る", onclick: () => go(at[k]) }, t);
    const body = p.paras.map(t => h("p", { class: "eg-text", lang: "en" }, t.split(/(\[[ア-ン]\]|\{\w\|[^}]+\})/).flatMap(x => x[0] === "[" ? [spot(x[1], `(\u00a0${x[1]}\u00a0)`, `空所 ${x[1]}`)] : x[0] === "{" ? [spot(x[1], `(${x[1]})`, `下線部 ${x[1]}`), "\u00a0", h("u", { class: "eg-u" }, x.slice(3, -1))] : [x])));
    const ask = (k, ...x) => qs[k] = h("div", { class: "mo-ask", tabindex: "-1" }, x), first = ask("blank", h("p", {}, "空所 ", p.blanks.flatMap(b => [see(b.k, `( ${b.k} )`), " "]), "に入る語を、次から選びなさい。同じ語は 1 度しか使いません。"), h("p", { class: "eg-text", lang: "en" }, seeded(p.pool.length, p.id).map(i => p.pool[i]).join(" / ")));
    /* 問いの中の「(A)」を、本文へ行くボタンにする */
    const refs = q => { const t = `(${q.k})`, i = q.q.indexOf(t); return i < 0 ? [see(q.k, t), " ", q.q] : [q.q.slice(0, i), see(q.k, t), q.q.slice(i + t.length)]; };
    p.blanks.forEach(b => { qs[b.k] = first; });
    return { side: h("div", { class: "left" }, h("article", { class: "sheet exam" }, h("h2", { class: "vh" }, "本文"), body, gloss(p))), main: h("article", { class: "sheet exam" }, h("h2", {}, "設問"), first, p.qs.map(q => ask(q.k, h("p", {}, refs(q), q.len && h("span", { class: "quiet" }, `（目安 ${q.len[0]}〜${q.len[1]} 字）`))))) };
  }

  /* ── 計算 ── 採点の割合は、付けた印だけから出す（あとで項目が変わっても、終えた回の結果は変わらない） */
  const marks = (x, id) => Object.values(x.m[id] || {}), rate = (x, id) => { const v = marks(x, id); return v.length ? Math.round(100 * v.reduce((s, k) => s + (2 - k) / 2, 0) / v.length) : 0; }, whole = x => Math.round(x.ids.reduce((s, id) => s + rate(x, id), 0) / x.ids.length);
  const full = (x, d, id) => items(d, d.find(id)).every((_, i) => x.m[id]?.[i] != null);

  /* 1 題ずつ見せる。from は初めに開く題。番号を押すと題が替わり、読んでいた所は題ごとに覚えておく。name(i) は [読み上げる言葉, 済んだか] を返す */
  function pager(d, x, secs, name, from = x.at || 0) {
    let at = Math.min(from, secs.length - 1); const seen = {}, bar = () => $(".ex-bar", main), inner = e => [...e.querySelectorAll(".ky-scroll, .left")];
    const btns = secs.map((_, i) => h("button", { type: "button", onclick: () => go(i) }, String(i + 1))), row = h("div", { class: "seg mo-no", role: "group", "aria-label": "題を選ぶ" }, btns);
    const draw = () => { secs.forEach((e, i) => { e.hidden = i !== at; }); btns.forEach((b, i) => { const [t, ok] = name(i), a = `${i + 1} 番${t && "、" + t}`; b.setAttribute("aria-pressed", String(i === at)); b.classList.toggle("ok", ok); if (b.getAttribute("aria-label") !== a) b.setAttribute("aria-label", a); }); };
    function go(i) {
      if (i === at) return; seen[at] = [scrollY, inner(secs[at]).map(e => [e.scrollLeft, e.scrollTop])]; if (!d.book.edit(x, c => { c.at = i; })) return; at = i; draw();
      const [y, in_] = seen[i] || [Math.min(scrollY, secs[i].getBoundingClientRect().top + scrollY - bar().offsetHeight - 16), []]; scrollTo(0, y);
      requestAnimationFrame(() => requestAnimationFrame(() => inner(secs[i]).forEach((e, k) => { if (in_[k]) e.scrollTo(...in_[k]); }))); // 幅を測り直した後に戻す
    }
    return { row, draw, go };
  }
  /* 帯の高さ。本文を帯の下に止めるために使う */
  function measure(box) { const e = $(".ex-bar", box), ro = new ResizeObserver(() => box.style.setProperty("--bar", e.offsetHeight + "px")); ro.observe(e); cleanup.push(() => ro.disconnect()); }

  /* ── 始める前 ── */
  function lobby(box, s, d) {
    document.title = d.name + "の模試" + SITE; const seen = lastSeen(d, s), n = d.slots.length, old = pick(d, seen)?.filter(id => seen[id]).length;
    const go = () => { const now = d.book.load(); if (!now.cur) { const ids = pick(d, lastSeen(d, now)), t = Date.now(); now.cur = { t, end: t + d.min * MIN, kind: "niji", ids, ev: [], m: {} }; d.book.save(now); } show(); };
    add(box, h("h1", {}, d.name + "の模試"), d.book.unsaved(), toshi(d.id),
      niji(h("div", { class: "ex-cards" }, h("section", { class: "sheet ex-card" }, h("p", { class: "ex-size" }, `${d.min} 分・${n} 題`), h("p", {}, d.slots.map(x => x[0]).join("、")),
        old == null ? h("p", { class: "quiet" }, "いま出せる題がありません。") : old > 0 && h("p", { class: "quiet" }, old < n ? `${old} 題は、前に解いた題から出します。` : "どの題も一度は解いています。解いてから長くたった題を先に出します。"),
        h("button", { class: "btn primary", type: "button", disabled: old == null, onclick: go }, "模試を始める"), h("p", { class: "quiet" }, "二次の模試は、始めると時計が止まりません。ページを閉じても、開き直せば続きから解けます。")))));
    const past = [...s.past].sort((a, b) => b.t - a.t);
    if (past.length) add(box, h("section", { class: "mi-course", "aria-labelledby": "h-past" }, h("h2", { id: "h-past" }, "二次の結果"), h("table", { class: "ex-table" }, h("caption", {}, "数字は、題ごとのできた割合（%）です。"), h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "開始"), d.slots.map((x, i) => h("th", { scope: "col" }, `${i + 1} 番`)), h("th", { scope: "col" }, "平均"))),
      h("tbody", {}, past.map(x => h("tr", {}, h("th", { scope: "row" }, h("a", { href: `${d.root}-${x.t}` }, when(x.t, DHM))), d.slots.map((_, i) => h("td", {}, x.ids[i] ? String(rate(x, x.ids[i])) : "—")), h("td", {}, h("b", {}, String(whole(x))))))))));
  }

  /* ── 模試中 ── */
  function desk(box, x, d) {
    sit(box, x, d.book, d.name + "の模試", cards => {
      let r = tally(x, Date.now()); const secs = cards.map((c, i) => { const p = d.find(c.id), v = type(d, p).view(p, i + 1, d); return h("section", { class: "mo-q", "aria-label": `${i + 1} 番` }, h("div", { class: "mo-head" }, h("span", { class: "boxno", "aria-hidden": "true" }, String(i + 1)), c.el), v.side ? h("div", { class: "work" + (p.text ? " ky-work" : "") }, v.side, h("div", { class: "ky-main" }, v.main)) : v.main); });
      const pg = pager(d, x, secs, i => { const k = r.st[cards[i].id] || 0; return [["", r.on === cards[i].id ? "取り組み中" : "中断", "書けた"][k], k === 2]; });
      return { row: pg.row, el: secs, paint: now => { r = now; pg.draw(); } };
    });
    measure(box);
  }

  /* ── 自己採点 ── */
  function grade(box, x, d) {
    document.title = "模試の自己採点" + SITE; const C = d.causes(), n = x.ids.length, r = tally(x, x.fin), prog = h("span", {}), sum = h("b", { class: "ex-time" }), mean = h("span", { class: "ex-left ex-red" }, h("span", { class: "quiet" }, "平均 "), sum, h("small", {}, " %")), /* 平均は、全部に印を付けるまで出さない */ msg = h("p", { class: "msg", role: "alert" }), paints = [];
    const set = (id, o) => { const c = d.book.edit(x, c => { c.m[id] = { ...c.m[id], ...o }; }); if (c) { x = c; msg.textContent = ""; paint(); } };
    const secs = x.ids.map((id, i) => {
      const p = d.find(id), t = type(d, p), S = states(d, p), its = items(d, p), v = t.view(p, i + 1, d), st = r.st[id] || 0, pts = h("b", {}), name = (j, k) => `mo-${i}-${j}-${k}`;
      paints.push(() => put(pts, String(rate(x, id))));
      const all = st !== 2 && h("button", { class: "btn small", type: "button", onclick: () => { set(id, Object.fromEntries(its.map((_, j) => [j, 2]))); its.forEach((_, j) => { $("#" + name(j, 2), box).checked = true; }); } }, `白紙なので、すべて「${S[2]}」`);
      const check = h("section", { class: "sheet mo-check" }, h("h3", {}, "確認表"), h("ol", { class: "ky-parts" }, its.map(([a, b, cs], j) => { const link = [...new Set(cs)].filter(c => own(C, c)), gen = link.length > 0 && h("small", {}, t.tag || "原因：", link.flatMap((c, k) => [k ? "、" : "", cause(d, c)]));
        if (gen) paints.push(() => { gen.hidden = !(x.m[id]?.[j] > 0); }); /* 原因は、できていない印を付けた行にだけ出す */ return h("li", {}, h("fieldset", {}, h("legend", {}, a), h("p", {}, b),
        h("div", { class: "ky-pick" }, S.map((s, k) => h("label", {}, h("input", { type: "radio", name: `mo-${i}-${j}`, id: name(j, k), value: k, checked: x.m[id]?.[j] === k, onchange: () => set(id, { [j]: k }) }), h("span", {}, s)))), gen)); })), h("p", { class: "ex-sum" }, h("span", {}, `${i + 1} 番のできた割合`), h("span", { class: "ex-red" }, pts, h("small", {}, " %"))), all);
      const head = h("div", { class: "mo-head" }, h("span", { class: "boxno", "aria-hidden": "true" }, String(i + 1)), h("div", {}, h("h2", {}, title(d, p)), h("p", { class: "quiet" }, h("b", {}, STATE[st]), `・${field(p)}・目安 ${p.min} 分${st && r.ms[id] ? `・かかった時間 ${mins(r.ms[id])}` : ""}`)));
      const model = h("section", { class: "sheet model" }, h("h3", {}, { yomu: "解答例", wayaku: "訳例", waei: "英訳例", jiyu: "答案例" }[d.id === "eigo" && kindOf(p)] || "模範答案"), t.model(p), p.note && !p.talk && h("div", { class: "note" }, h("h3", {}, "ひとこと"), ky(d.id) ? kyokaPage.ui.tx("p", "", p.note) : rich("p", "", p.note)));
      return h("section", { class: "mo-q", "aria-label": `${i + 1} 番` }, head, h("div", { class: "work" + (p.text ? " ky-work" : "") }, v.side || h("div", { class: "left" }, v.main), h("div", { class: "ky-main" }, v.side && v.main, model, check)));
    });
    const pg = pager(d, x, secs, i => { const ok = full(x, d, x.ids[i]); return [ok ? "採点ずみ" : "", ok]; }, Math.max(0, x.ids.findIndex(id => !full(x, d, id)))), paint = () => { put(prog, `採点 ${x.ids.filter(id => full(x, d, id)).length} / ${n} 題`); put(sum, String(whole(x))); mean.hidden = !x.ids.every(id => full(x, d, id)); paints.forEach(f => f()); pg.draw(); };
    const done = () => {
      const i = x.ids.findIndex(id => !full(x, d, id));
      if (i >= 0) { const its = items(d, d.find(x.ids[i])), j = its.findIndex((_, j) => x.m[x.ids[i]]?.[j] == null); pg.go(i); msg.textContent = `まだ印を付けていない項目があります。${i + 1} 番の ${j + 1} つ目から続けてください。`; $(`#mo-${i}-${j}-0`, box).focus(); return; }
      if (!d.book.edit(x, (c, s) => { s.past.push(c); s.cur = null; })) return; const to = `${d.root}-${x.t}`; if (location.hash === to) show(); else location.hash = to;
    };
    const quit = h("button", { class: "link", type: "button" }, "採点せずに、この模試を消す"), ask = askBox(quit, "この模試の印と採点は残りません。", [d.book.drop(x, "消す")]); quit.onclick = ask.open;
    add(box, h("div", { class: "sheet ex-bar" }, h("div", { class: "ex-row" }, prog, mean), pg.row),
      h("h1", {}, "自己採点"), h("p", {}, "自分の答案を模範答案と見比べて、項目ごとに印を付けます。言い方や解き方がちがっても、中身が合っていれば「" + states(d, d.find(x.ids[0]))[0] + "」にしてください。"), d.book.unsaved(), secs, msg, h("div", { class: "row" }, h("button", { class: "btn primary", type: "button", onclick: done }, "結果を見る")), quit, ask);
    paint(); measure(box);
  }
  const cause = (d, c) => h("a", { class: "cause", href: `#${d.id}-c-${c}` }, d.causes()[c].name);

  /* ── 結果 ── */
  function result(box, x, d, busy) {
    document.title = d.name + "の模試の結果" + SITE;
    const C = d.causes(), r = tally(x, x.fin), st = id => r.st[id] || 0, spent = id => st(id) ? r.ms[id] || 0 : 0, goal = id => d.find(id)?.min || 0, no = id => `${x.ids.indexOf(id) + 1} 番`, low = x.ids.filter(id => d.find(id) && rate(x, id) < 100).sort((a, b) => rate(x, a) - rate(x, b));
    /* 手をつけた題が 1 つでもあれば、直す所はその中から出す。白紙の題は、手をつけた題が全部そろったときだけ、ボタンですすめる */
    const hand = id => st(id) > 0 || rate(x, id) > 0, some = x.ids.some(hand), miss = some ? low.filter(hand) : low, worst = miss[0] || low[0];
    const w = {}; for (const id of miss) items(d, d.find(id)).forEach(([, , cs], j) => { if (x.m[id][j] > 0) for (const c of new Set(cs)) if (own(C, c)) w[c] = (w[c] || 0) + x.m[id][j]; });
    const weak = Object.keys(w).sort((a, b) => w[b] - w[a]).slice(0, 3), units = (typeof MICHI === "undefined" ? [] : MICHI.list).filter(u => u.sub === d.id && miss.some(id => arr(u.niji?.ids).includes(id))).slice(0, 4);
    const says = [], used = x.ids.some(st), over = x.ids.filter(id => goal(id) && spent(id) > goal(id) * MIN * 1.3).sort((a, b) => spent(b) - goal(b) * MIN - spent(a) + goal(a) * MIN)[0], none = x.ids.filter(id => !st(id) && !rate(x, id));
    if (!used) says.push("印がないので、題ごとの時間は出せません。次の模試では、題を始めるときに「手をつけた」を押してください。");
    if (over) says.push(`${no(over)}は目安より ${mins(spent(over) - goal(over) * MIN)}長くかかりました。手が止まったら一度ほかの題へ移り、残り時間で戻るほうが点になりやすくなります。`);
    if (used && none.length) says.push(`${none.map(id => x.ids.indexOf(id) + 1).join("、")} 番は手をつけていません。はじめに全題を読み、解けそうな題から始めると、点の取りこぼしが減ります。`);
    if (!says.length) says.push("どの題も、目安から大きく外れていません。");
    add(box, h("nav", { class: "crumb" }, h("a", { href: d.root }, "模試")), h("h1", {}, d.name + "の模試の結果"),
      h("div", { class: "ex-total" }, h("p", { class: "ex-red" }, h("b", {}, String(whole(x))), h("small", {}, " %")), h("p", { class: "quiet" }, `${when(x.t, DHM)} 開始・${Math.round((x.end - x.t) / MIN)} 分のうち ${mins(x.fin - x.t)}使用`), h("p", {}, "自分で付けた印から出した、できた割合です。京大の配点や採点基準とは関係ありません。")),
      h("div", { class: "row" }, worst && h("a", { class: "btn primary", href: href(d, worst) }, "段階の問いで直す：" + title(d, d.find(worst))), h("a", { class: "btn", href: d.root }, busy ? "進行中の模試へ戻る" : "模試の一覧へ")),
      h("div", { class: "ex-two" },
        h("section", { "aria-labelledby": "h-pts" }, h("h2", { id: "h-pts" }, "題ごとの結果"), h("table", { class: "ex-table" }, h("thead", {}, h("tr", {}, ["題", "そろった項目", "割合"].map(t => h("th", { scope: "col" }, t)))),
          h("tbody", {}, x.ids.map((id, i) => { const p = d.find(id), v = marks(x, id); return h("tr", {}, h("th", { scope: "row" }, h("span", { class: "no" }, String(i + 1)), " ", p ? h("a", { href: href(d, id) }, title(d, p)) : "いまの問題集にない題"), h("td", {}, `${v.filter(k => !k).length} / ${v.length}`), h("td", {}, h("b", {}, String(rate(x, id))), h("small", {}, " %"))); })))),
        h("section", { "aria-labelledby": "h-weak" }, h("h2", { id: "h-weak" }, "戻る所"), !miss.length && h("p", {}, low.length ? "手をつけた題は、すべての項目がそろいました。" : "すべての項目がそろいました。"),
          weak.length > 0 && [h("h3", {}, "崩れる原因"), h("ul", { class: "weak" }, weak.map(c => h("li", {}, cause(d, c), rich("span", "", C[c].lead))))], units.length > 0 && [h("h3", {}, "単元"), h("ul", { class: "links" }, units.map(u => h("li", {}, h("a", { href: `#m-${d.id}-${u.id}` }, u.name))))],
          miss.length > 0 && !weak.length && !units.length && h("p", {}, "割合の低い題から、段階の問いで直してください。"))),
      h("section", { "aria-labelledby": "h-time" }, h("h2", { id: "h-time" }, "時間配分"), h("div", { class: "ex-two" }, used && bars(x, r, goal), h("ul", { class: "tasks" }, says.map(t => h("li", {}, t))))));
  }

  function page(id, t) {
    const d = SUB[id], s = d.book.load(), box = h("div", { class: "ex mo" + ({ eigo: " eg", butsuri: "" }[id] ?? " ky") }), old = t && s.past.find(x => x.t === +t); main.append(box);
    if (old) result(box, old, d, !!s.cur); else if (s.cur) { (s.cur.fin ? grade : desk)(box, s.cur, d); if (s.cur.fin) add(box, toshi(id)); } else lobby(box, s, d);
  }
  return { page, ready, SUB, pick };
})();
