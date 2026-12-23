/* 共通テストの傾向の画面。keikouKyotePage(main, 科目の id) を呼ぶと main に描く。app.js の h, ph を使う。
   データは kyote-<科目>.js が KEIKOU_KYOTE に足す（tools/make-keikou-kyote.js が作る集計）。科目を増やすときは、そのファイルを読み込むだけでよい */
const KEIKOU_KYOTE = {};
/* 「京大 二次」と「共通テスト」の切りかえ。cur は共通テストの科目の id（二次の画面では渡さない） */
const keikouSwitch = (sub, cur) => {
  const list = Object.entries(KEIKOU_KYOTE).filter(([, d]) => d.sub === sub), niji = sub === "eigo" ? "#eigo-keikou" : typeof KEIKOU !== "undefined" && Object.hasOwn(KEIKOU, sub) ? "#keikou-" + sub : null; if (!list.length) return null;
  const nav = (label, cls, items) => h("nav", { class: cls, "aria-label": label }, items.map(([a, t, on]) => h("a", { href: a, "aria-current": on ? "page" : null }, t)));
  return h("div", { class: "kt-switch" }, niji && nav("試験の切りかえ", "kt-exam", [[niji, "京大 二次", !cur], ["#keikou-kyote-" + (cur || list[0][0]), "共通テスト", !!cur]]), cur && list.length > 1 && nav("科目の切りかえ", "kt-subj", list.map(([id, d]) => ["#keikou-kyote-" + id, d.name, id === cur])));
};
const keikouKyotePage = (main, id) => {
  const D = KEIKOU_KYOTE[id], add = (a, b) => a + b, sum = (a, ix) => ix.map(i => a[i]).reduce(add, 0), [N, O] = D.eras, sp = q => q.replace(/第(\d)問/, "第 $1 問").replace(/([AB])$/, " $1"), one = v => String(Math.round(v * 10) / 10), half = v => String(Math.round(v * 2) / 2), rng = ([a, b]) => a === b ? String(a) : `${a}〜${b}`;
  const exName = i => `令和 ${D.exams[i][0]} 年度 ${D.exams[i][1]}`, short = i => D.exams[i][1].slice(0, 1), eraName = e => `${e.label}（${e.years}、${e.exams.length} 回）`;
  document.title = `共通テスト ${D.name}の傾向 — 石段`; const box = h("div", { class: "kk kt" }), sec = (key, title, ...kids) => box.append(h("section", { "aria-labelledby": "kt-" + key }, h("h2", { id: "kt-" + key }, title), ...kids));
  const nq = new Set(N.variants[0].rows.map(r => r.q.slice(0, 3))).size, p4 = N.exams.map(i => D.pick[i]), mk = [Math.min(...p4.map(x => x[0])), Math.max(...p4.map(x => x[1]))], big = (a, b, t) => h("li", {}, h("b", {}, a, h("small", {}, " ／ " + b)), h("p", {}, t));
  box.append(h("header", { class: "kk-head" }, keikouSwitch(D.sub, id), ph("h1", `共通テスト |${D.name}の傾向`), h("p", { class: "lead" }, "令和 6 年度から 8 年度の本試験と追試験、6 回分を読んで数えました。新課程の 4 回と、旧課程の 2 回は分けて見せます。")),
    h("ul", { class: "kk-facts" }, big(`${N.min} 分`, `${N.full} 点`, N.min === O.min && N.full === O.full ? "新課程の時間と満点です。旧課程の令和 6 年度も同じでした。" : `新課程の時間と満点です。旧課程の令和 6 年度は ${O.min} 分、${O.full} 点でした。`), big(`大問 ${nq} つ`, N.pick ? `解くのは ${nq - N.pick[1] + N.pick[0]} つ` : "全部解く", D.fact), big(`${rng(mk)} 個`, "1 回", `新課程の 1 回で答える${D.ansName}の数です。${N.pick ? "選ぶ問題によって変わります。" : ""}${D.audio ? "" : `時間を等しく分けると、1 個に ${Math.round(N.min * 60 / mk[1])}${mk[0] === mk[1] ? "" : `〜${Math.round(N.min * 60 / mk[0])}`} 秒ほどです。`}`)));

  /* 大問の並び。棒の位置と長さが、配点どおりに分けた時間（リスニングは配点） */
  const order = e => h("div", { class: "kt-era" }, h("h3", {}, eraName(e)), e.name.replace(/（.*/, "") !== D.name && h("p", { class: "quiet" }, `科目：${e.name.replace(/（.*/, "")}`), e.variants.map(v => { let at = 0; const must = v.rows.filter(r => !r.opt).reduce((a, r) => a + r.pt, 0), rest = 100 * (e.full - must) / e.full;
    return h("div", {}, e.variants.length > 1 && h("p", { class: "kt-which" }, v.exams.map(exName).join("、")), h("ol", { class: "kt-order" }, v.rows.map(r => { const w = 100 * r.pt / e.full, L = r.opt ? 100 - rest : at; if (!r.opt) at += w;
      return h("li", { "data-q": r.q }, h("b", {}, sp(r.q)), h("span", { class: "kt-what" }, r.what, r.opt && h("em", {}, "選択")), h("span", { class: "kt-pt" }, h("b", {}, String(r.pt)), " 点"), h("span", { class: "kt-line", "aria-hidden": "true" }, h("i", { class: r.opt ? "kt-opt" : null, style: `left:${L.toFixed(2)}%;width:${(r.opt ? rest : w).toFixed(2)}%` })), h("span", { class: "kt-min" }, D.audio ? (/^第[12]問/.test(r.q) ? "2 回読み" : "1 回読み") : `約 ${half(r.pt * e.min / e.full)} 分`)); })),
      e.pick && h("p", { class: "quiet" }, `「選択」は ${e.pick[1]} つの大問から ${e.pick[0]} つを選びます。点線の枠は、選んだ ${e.pick[0]} つに使える時間（約 ${half(rest * e.min / 100)} 分）です。`)); }));
  sec("o", D.audio ? "大問の並びと読まれる回数" : "大問の並びと時間のめやす", h("p", { class: "quiet" }, D.audio ? "棒は、100 点の中での位置と大きさを表します。解答の時間は音声に合わせて進むので、時間のめやすは書いていません。" : "棒は、試験時間を配点どおりに分けたときの位置と長さです。実際にかかった時間の記録ではありません。"), h("div", { class: "kt-stack" }, order(N), order(O)));
  if (!D.audio || D.time.length) box.lastChild.append(h("h3", { class: "kt-h3" }, D.audio ? "時間の使い方" : "時間の使い方（分析した担当の案）"), h("dl", { class: "kt-notes" }, D.time.map(([t, d]) => h("div", {}, h("dt", {}, t), h("dd", {}, d)))));

  /* 新課程と旧課程を並べた棒。長さは両方で同じ目盛り。rows は [名前, 新の値, 旧の値, 新の字, 旧の字, 選択か] */
  const dual = (rows, key) => { const max = Math.max(...rows.flatMap(r => [r[1], r[2]])); return h("div", { class: "kt-dual", "data-fig": key }, [[N, 1], [O, 2]].map(([e, k]) => h("div", {}, h("h3", {}, eraName(e)), h("dl", { class: "kk-bars" }, rows.filter(r => r[k] > 0).map(r => h("div", { "data-name": r[0] }, h("dt", {}, r[0], r[5]?.[k - 1] && h("em", {}, "選択")), h("dd", {}, h("i", { class: r[5]?.[k - 1] ? "kt-opt" : null, style: `width:calc((100% - var(--num)) * ${(r[k] / max).toFixed(4)})`, "aria-hidden": "true" }), h("span", {}, h("b", {}, r[k + 2][0]), r[k + 2][1])))))))); };
  const avg = (f, e) => sum(f.pt, e.exams) / e.exams.length, lab = (f, e) => [one(avg(f, e)), ` 点（計 ${sum(f.pt, e.exams)}）`], isOpt = (f, e) => e.exams.some(i => f.opt.includes(i)), anyOpt = D.fields.some(f => f.opt.length);
  const cell = (v, o, cls) => h("td", { class: [v ? "on" : "", cls || ""].join(" ").trim() || null }, v ? (o ? `（${v}）` : String(v)) : h("span", { "aria-label": "0 点" }, "—")), cols = [N, O];
  const row = (f, sub) => h("tr", { class: sub ? "kt-sub" : null }, h("th", { scope: "row" }, f.name), cols.flatMap((e, k) => [...e.exams.map((i, j) => cell(f.pt[i], f.opt?.includes(i), k && !j ? "kt-gap" : "")), h("td", { class: "kt-sum" }, String(sum(f.pt, e.exams)))]));
  const head = [h("tr", {}, h("th", { rowspan: "2", scope: "col" }, D.fieldName), cols.map((e, k) => h("th", { colspan: String(e.exams.length + 1), scope: "colgroup", class: k ? "kt-gap" : null }, e.label))), h("tr", { class: "kt-h2" }, cols.flatMap((e, k) => [...e.exams.map((i, j) => h("th", { scope: "col", class: k && !j ? "kt-gap" : null }, h("abbr", { title: exName(i) }, `R${D.exams[i][0]} ${short(i)}`))), h("th", { scope: "col" }, `${e.exams.length} 回計`)]))];
  sec("f", D.fieldName + "ごとの配点", h("p", { class: "quiet" }, `棒は 1 回あたりの平均の点、「計」はその課程の全部の回を足した点です。${anyOpt ? "「選択」と書いた点線の棒は、選択問題を選んだ人だけが解く点です。" : ""}`), dual(D.fields.map(f => [f.name, avg(f, N), avg(f, O), lab(f, N), lab(f, O), [isOpt(f, N), isOpt(f, O)]]), "field"),
    h("h3", { class: "kt-h3" }, "年度ごとの点"), h("p", { class: "quiet" }, `R8 は令和 8 年度、「本」は本試験、「追」は追試験です。${anyOpt ? "かっこの数は選択問題の点です。" : ""}`, h("span", { class: "kt-scroll" }, "表は横に動かせます。旧課程は右にあります。")), h("div", { class: "kk-scroll", tabindex: "0", role: "region", "aria-label": D.fieldName + "と年度の配点の表" }, h("table", { class: "kt-table" }, h("caption", { class: "vh" }, `${D.name}の、${D.fieldName}ごと、回ごとの配点`), h("thead", {}, head), h("tbody", {}, D.fields.flatMap(f => [row(f), ...f.sub.map(s => row(s, 1))])))));

  const tot = e => sum(D.kinds.map(k => k.reduce(add)), e.exams), kn = (k, e) => sum(D.kinds.map(x => x[k]), e.exams), pc = (a, b) => a && a / b < .01 ? "1% 未満" : Math.round(100 * a / b) + "%";
  sec("a", "答え方の種類", h("p", { class: "quiet" }, `答える${D.ansName}を 1 つずつ数えた割合です。${D.choice ? "選択問題も全部数えました。1 マークは、記号 1 つ（マイナスも 1 つ）です。" : ""}`), dual(D.kindNames.map((n, k) => [n, kn(k, N) / tot(N), kn(k, O) / tot(O), [pc(kn(k, N), tot(N)), `（${kn(k, N)}）`], [pc(kn(k, O), tot(O)), `（${kn(k, O)}）`]]), "kind"),
    h("p", { class: "kt-total" }, `数えた${D.ansName}：新課程 `, h("b", { "data-total": "new" }, String(tot(N))), "、旧課程 ", h("b", { "data-total": "old" }, String(tot(O)))));
  const lp = (l, e) => sum(D.lv.map(x => x[l]), e.exams), lt = e => D.lv.flatMap((x, i) => e.exams.includes(i) ? x : []).reduce(add, 0);
  box.lastChild.append(h("h3", { class: "kt-h3" }, "難しさ（分析した担当の見立て）"), h("p", { class: "quiet" }, "大問や小問ごとに 3 段階で付け、配点の割合にしました。正答率ではありません。"), dual(["やさしい", "ふつう", "難しい"].map((n, l) => [n, lp(l, N) / lt(N), lp(l, O) / lt(O), [pc(lp(l, N), lt(N)), `（${lp(l, N)} 点）`], [pc(lp(l, O), lt(O)), `（${lp(l, O)} 点）`]]), "lv"));

  sec("p", "実物らしい形の特徴", h("ol", { class: "kk-points" }, D.points.map(([t, d]) => h("li", {}, h("h3", {}, t), h("p", {}, d)))));
  sec("d", "新課程で変わったこと", h("ul", { class: "kt-diff" }, D.diff.map(t => h("li", {}, t))));
  sec("t", "よくある落とし穴", h("p", { class: "quiet" }, "問題を分析した担当の見立てです。受験者の誤答を集めた統計ではありません。"), h("dl", { class: "kt-notes" }, D.traps.map(([t, d]) => h("div", {}, h("dt", {}, t), h("dd", {}, d)))));

  const live = u => typeof MICHI !== "undefined" && MICHI.list.some(m => m.sub === D.sub && m.id === u), anyLive = D.units.some(([, L]) => L.some(([u]) => live(u))), allLive = D.units.every(([, L]) => L.every(([u]) => live(u)));
  sec("u", "対応する単元", !allLive && h("p", { class: "quiet" }, anyLive ? "下線のある単元は、いま学べます。ほかは準備中です。" : "この科目の単元は準備中です。"), h("dl", { class: "kt-units" }, D.units.map(([n, L]) => h("div", {}, h("dt", {}, n), h("dd", {}, L.map(([u, t]) => live(u) ? h("a", { href: `#m-${D.sub}-${u}` }, t) : h("span", {}, t)))))));
  box.append(h("section", { class: "kk-about" }, h("h2", {}, "数え方"), h("p", {}, `令和 6・7・8 年度の本試験と追試験、合わせて 6 回分です。令和 6 年度の 2 回が旧課程、令和 7・8 年度の 4 回が新課程で、平均はそれぞれの中だけで出しています。大学入試センターが公開している「過去3年分の試験問題」の、問題と、正解・配点の表をもとにしました（`, h("a", { href: "https://www.dnc.ac.jp/kyotsu/kakomondai/", rel: "noopener" }, "公式サイト"), "）。"),
    h("p", {}, `配点は公式の表のとおりです。${D.fieldName}の割り当て、答え方の分け方、難しさは、解いた上でのこちらの判断で、正答率ではありません。${D.memo || ""}`), h("p", {}, "大学入試センターの発表ではなく、この問題集で数えた結果です。次の年度の出題を約束するものではありません。")));
  main.append(box);
};
