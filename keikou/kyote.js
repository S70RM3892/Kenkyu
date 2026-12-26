/* 共通テストの傾向の画面。keikouKyotePage(main, 科目の id) を呼ぶと main に描く。app.js の h, ph を使う。
   データは kyote-<科目>.js が KEIKOU_KYOTE に足す（tools/make-keikou-kyote.js が作る集計）。科目を増やすときは、そのファイルを読み込むだけでよい */
const KEIKOU_KYOTE = {};
/* 「京大 二次」と「共通テスト」の切りかえ。cur は共通テストの科目の id（二次の画面では渡さない） */
const keikouSwitch = (sub, cur) => {
  const list = Object.entries(KEIKOU_KYOTE).filter(([, d]) => d.sub === sub), niji = sub === "eigo" ? "#eigo-keikou" : typeof KEIKOU !== "undefined" && Object.hasOwn(KEIKOU, sub) ? "#keikou-" + sub : null; if (!list.length) return null;
  const nav = (label, cls, items) => h("nav", { class: cls, "aria-label": label }, items.map(([a, t, on]) => h("a", { href: a, "aria-current": on ? "page" : null }, t)));
  return h("div", { class: "kt-switch" }, niji && nav("試験の切りかえ", "kt-exam", [[niji, "京大 二次", !cur], ["#keikou-kyote-" + (cur || list[0][0]), "共通テスト", !!cur]]), cur && list.length > 1 && nav("科目の切りかえ", "kt-subj", list.map(([id, d]) => ["#keikou-kyote-" + id, d.name, id === cur])));
};
/* 並べ方は、京大の出題傾向（page.js）と同じ：大きな数字、分野ごとの表、答えの形、どう備えるか、数え方。
   見せるのは新課程の回だけ（データには旧課程の 2 回も残してある） */
const keikouKyotePage = (main, id) => {
  const D = KEIKOU_KYOTE[id], N = D.eras[0], C = N.exams.length, name = D.name.replace(/・/g, "\u2060・\u2060"), sum = a => N.exams.reduce((t, i) => t + a[i], 0), avg = f => sum(f.pt) / C, one = v => String(Math.round(v * 10) / 10), half = v => String(Math.round(v * 2) / 2), sp = q => q.replace(/第(\d)問/, "第 $1 問").replace(/([AB])$/, " $1");
  document.title = `共通テスト ${D.name}の出題傾向 — 石段`; const box = h("div", { class: "kk kt" }), sec = (key, title, ...kids) => box.append(h("section", { "aria-labelledby": "kt-" + key }, h("h2", { id: "kt-" + key }, title), ...kids));
  const nq = new Set(N.variants[0].rows.map(r => r.q.slice(0, 3))).size, p4 = N.exams.map(i => D.pick[i]), lo = Math.min(...p4.map(x => x[0])), hi = Math.max(...p4.map(x => x[1])), big = (a, b, t) => h("li", {}, h("b", {}, a, h("small", {}, " ／ " + b)), h("p", {}, t));
  box.append(h("header", { class: "kk-head" }, keikouSwitch(D.sub, id), ph("h1", `共通テスト|${name}、|${C}\u00a0回で|何が出たか`), h("p", { class: "lead" }, "令和 7・8 年度の本試験と追試験を読んで数えました。")),
    h("ul", { class: "kk-facts" }, big(`${N.min} 分`, `${N.full} 点`, D.audio ? "解答の時間は、音声に合わせて進みます。" : `配点どおりに分けると、10 点に約 ${half(10 * N.min / N.full)} 分です。`), big(`大問 ${nq} つ`, N.pick ? `解くのは ${nq - N.pick[1] + N.pick[0]} つ` : "全部解く", D.fact), big(`${lo === hi ? lo : `${lo}〜${hi}`} 個`, "1 回", `1 回で答える${D.ansName}の数です。${N.pick ? "選ぶ問題によって変わります。" : ""}${D.audio ? "" : `時間を等しく分けると、1 個に ${[hi, lo].map(n => Math.round(N.min * 60 / n)).filter((v, i, a) => a.indexOf(v) === i).join("〜")} 秒ほどです。`}`)));

  /* 単元と、その節への入口。名前は、いま読み込んでいる単元から取る。まだない単元は出さない */
  const unit = ref => { const [u, dan, n] = ref.split("-"), m = typeof MICHI !== "undefined" && MICHI.list.find(x => x.sub === D.sub && x.id === u); return m && { href: `#m-${D.sub}-${ref}`, t: (dan ? m.lesson[n - 1].name : m.name).replace(/\*\*/g, "") }; };
  const link = (x, t = x.t) => h("a", { href: x.href }, t);

  /* 分野ごとの配点。点の大きい順。分野と同じ名の単元があるときと、単元が 1 つのときは、名前がそのまま入口になる */
  const rows = D.fields.filter(f => sum(f.pt) > 0).sort((a, b) => sum(b.pt) - sum(a.pt)), top = avg(rows[0]), opt = f => N.exams.some(i => f.opt.includes(i));
  const field = f => {
    const refs = D.saki?.[f.name] || D.units.find(u => u[0] === f.name)?.[1].map(u => u[0]) || [], L = refs.map(unit).filter(Boolean), self = D.sub !== "eigo" && (L[0]?.t === f.name || L.length === 1) ? L[0] : null, rest = L.filter(x => x !== self);
    const subs = f.sub.map(s => [s.name, avg(s)]).filter(s => s[1]).sort((a, b) => b[1] - a[1]), ask = D.ask?.[f.name] || (subs.length > 0 && subs.slice(0, 3).map(([n, v]) => `${n} ${one(v)} 点`).join("、") + (subs.length > 3 ? " など" : ""));
    return h("li", { "data-name": f.name }, h("h3", {}, self ? link(self, f.name) : f.name, opt(f) && h("em", {}, "選択")), h("p", { class: "kt-pt" }, h("b", {}, one(avg(f))), " 点"), h("span", { class: "kt-bar", "aria-hidden": "true" }, h("i", { class: opt(f) ? "kt-opt" : null, style: `width:${(100 * avg(f) / top).toFixed(2)}%` })), ask && h("p", { class: "kt-ask" }, ask), rest.length > 0 && h("p", { class: "kt-links" }, rest.map(x => link(x))));
  };
  sec("f", D.fieldName + "ごとの配点", h("p", { class: "quiet" }, `1 回あたりの平均の点です。下線のある名前を押すと、その${D.sub === "eigo" ? "練習" : "単元"}へ進みます。${rows.some(opt) ? "「選択」は、選んだ人だけが解く問題です。" : ""}`), h("ol", { class: "kt-fields", "data-fig": "field" }, rows.map(field)));

  /* 大問の並び */
  const V = N.variants[0], rest = N.pick && V.rows.filter(r => r.opt).slice(0, N.pick[0]).reduce((a, r) => a + r.pt, 0);
  sec("o", D.audio ? "大問の並びと読まれる回数" : "大問の並びと時間のめやす", !D.audio && h("p", { class: "quiet" }, "時間は、試験時間を配点どおりに分けためやすです。"), h("ol", { class: "kt-order", style: V.rows.some(r => /〔|[AB]$/.test(r.q)) ? "--no:5.4em" : null }, V.rows.map(r => h("li", { "data-q": r.q }, h("b", {}, sp(r.q)), h("span", { class: "kt-what" }, r.what, r.opt && h("em", {}, "選択")), h("span", { class: "kt-pt" }, h("b", {}, String(r.pt)), " 点"), h("span", { class: "kt-min" }, D.audio ? (/^第[12]問/.test(r.q) ? "2 回読み" : "1 回読み") : `約 ${half(r.pt * N.min / N.full)} 分`)))),
    N.pick && h("p", { class: "quiet" }, `「選択」は ${N.pick[1]} つの大問から ${N.pick[0]} つを選びます。選んだ ${N.pick[0]} つに使える時間は、合わせて約 ${half(rest * N.min / N.full)} 分です。`));

  /* 答え方。長さは割合、右に数 */
  const kinds = D.kindNames.map((n, k) => [n, N.exams.reduce((t, i) => t + D.kinds[i][k], 0)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]), all = kinds.reduce((t, x) => t + x[1], 0), pc = v => v / all < .01 ? "1% 未満" : Math.round(100 * v / all) + "%", notes = L => h("dl", { class: "kt-notes" }, L.map(([t, d]) => h("div", {}, h("dt", {}, t), h("dd", {}, d))));
  sec("a", "答え方", h("dl", { class: "kk-bars", "data-fig": "kind" }, kinds.map(([n, v]) => h("div", { "data-name": n }, h("dt", {}, n), h("dd", {}, h("i", { style: `width:calc((100% - 9em) * ${(v / kinds[0][1]).toFixed(4)})`, "aria-hidden": "true" }), h("span", {}, h("b", {}, String(v)), ` 個（${pc(v)}）`))))), h("h3", { class: "kt-h3" }, "問題の形"), notes(D.points));

  const go = typeof MOSHI !== "undefined" && MOSHI.list.find(m => m.id === D.toshi), bun = D.units.find(u => u[0] === "文法")?.[1].map(u => unit(u[0])).filter(Boolean) || [], todo = [go && ["時間を計って、1 回分を解く", "結果の頁に、戻る単元が並びます。落とした点の大きい物から直します。", [{ href: `#m-${D.sub}-${go.id}`, t: go.name.replace(/\*\*/g, "") }]], ...D.time, bun.length > 0 && ["意味を取りちがえた文は、文法に戻る", "どの語がどの語を説明しているかを、短い文で確かめます。", bun]].filter(Boolean);
  sec("p", "どう備えるか", h("ol", { class: "kk-points" }, todo.map(([t, d, L]) => h("li", {}, h("h3", {}, t), h("p", {}, d), L && h("p", { class: "kk-links" }, L.map(x => link(x)))))), h("h3", { class: "kt-h3" }, "まちがえやすい所"), notes(D.traps));
  box.append(h("section", { class: "kk-about" }, h("h2", {}, "数え方"), h("p", {}, "大学入試センターが公開している問題と、正解・配点の表をもとにしました（", h("a", { href: "https://www.dnc.ac.jp/kyotsu/kakomondai/", rel: "noopener" }, "公式サイト"), `）。配点は公式の表のとおりです。${D.fieldName}と答え方は、解いてから分けました。${D.memo}時間の使い方とまちがえやすい所は学習のめやすで、受験者の答案を集めた統計ではありません。大学入試センターの発表ではなく、この問題集で数えた結果です。次の年度の出題を約束するものではありません。`)));
  main.append(box);
};
