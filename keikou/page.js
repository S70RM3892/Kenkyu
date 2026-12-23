/* 出題傾向の画面。keikouPage(main, 教科の id) を呼ぶと main に描く。データは KEIKOU（tools/make-keikou.js が作る集計）。app.js の $, h, units を使う */
const keikouPage = (() => {
  const SHOW = 16;
  return (main, id) => {
    const D = KEIKOU[id], Y = Array.from({ length: D.to - D.from + 1 }, (_, i) => D.from + i), last = Y.slice(-5), yy = y => "’" + String(y).slice(2), short = D.name.replace(/（.*/, ""), R = D.row || "単元";
    document.title = `京大${short}の出題傾向 — 石段`; const box = h("div", { class: "kk" });
    const qs = s => [...s].join("・");
    box.append(h("header", { class: "kk-head" }, typeof keikouSwitch === "function" && keikouSwitch(id), ph("h1", `京大${short}、|${Y.length} 年で|何が出たか`), h("p", { class: "lead" }, `${D.from} 年度から ${D.to} 年度の${D.name}を読んで数えました。`)),
      h("ul", { class: "kk-facts" }, D.facts.map(([n, t]) => h("li", {}, h("b", {}, n.split(" ／ ")[0], h("small", {}, " ／ " + n.split(" ／ ")[1])), h("p", {}, t)))));

    /* 単元 × 年度の表。塗られたますの数字は大問の番号 */
    const row = t => h("tr", {}, h("th", { scope: "row" }, t.name), Y.map(y => { const v = t.y[y]; return h("td", { class: v ? "on" : null, title: v ? `${t.name}：${y} 年度 第 ${qs(v)} 問` : null }, v ? h("span", { class: v.length > 2 ? "w" : null, "aria-label": `第 ${qs(v)} 問` }, qs(v)) : ""); }), h("td", { class: "kk-n" }, String(t.n)), h("td", { class: "kk-n" }, String(t.r)));
    const more = D.topics.slice(SHOW), rest = h("tbody", { hidden: true }, more.map(row)), btn = more.length > 0 && h("button", { type: "button", class: "btn", "aria-expanded": "false", onclick: () => { rest.hidden = !rest.hidden; btn.setAttribute("aria-expanded", String(!rest.hidden)); btn.textContent = rest.hidden ? `残りの ${more.length} 件も見る` : `多い${R}だけにする`; } }, `残りの ${more.length} 件も見る`);
    const scroll = h("div", { class: "kk-scroll", tabindex: "0", role: "region", "aria-label": `${R}と年度の表` }, h("table", {}, h("caption", { class: "vh" }, `${D.name}で、どの${R}がどの年度の第何問に出たか`),
      h("thead", {}, h("tr", {}, h("th", { scope: "col" }, R), Y.map(y => h("th", { scope: "col" }, h("abbr", { title: y + " 年度" }, yy(y)))), h("th", { scope: "col", class: "kk-n" }, "出た年"), h("th", { scope: "col", class: "kk-n" }, "直近 5 年"))),
      h("tbody", {}, D.topics.slice(0, SHOW).map(row)), rest));
    box.append(h("section", { "aria-labelledby": "kk-t" }, h("h2", { id: "kk-t" }, `${R}ごとの出た年`), h("p", { class: "quiet" }, D.rowNote || "ますの数字は、第何問に出たかです。1 つの大問に単元が重なるときは、それぞれに数えています。"), scroll, btn && h("div", { class: "row" }, btn)));

    /* 答えの形。長さは割合、右に数 */
    [[D.asksName, D.asks, D.asksUnit, D.asksN], ...(D.bars || [])].forEach(([name, asks, unit, N], i) => { const max = asks[0][1]; box.append(h("section", { "aria-labelledby": "kk-a" + i }, h("h2", { id: "kk-a" + i }, name), h("dl", { class: "kk-bars" }, asks.map(([k, v]) => h("div", {}, h("dt", {}, k), h("dd", {}, h("i", { style: `width:calc((100% - 9em) * ${(v / max).toFixed(4)})`, "aria-hidden": "true" }), h("span", {}, h("b", {}, String(v)), ` ${unit}（${Math.round(100 * v / N)}%）`))))))); });

    const live = href => { const m = href.match(/^#m-(\w+)/); return !m || units(m[1]) > 0; };
    box.append(h("section", { "aria-labelledby": "kk-p" }, h("h2", { id: "kk-p" }, "どう備えるか"), h("ol", { class: "kk-points" }, D.points.map(([t, d, links]) => h("li", {}, h("h3", {}, t), h("p", {}, d), links.some(l => live(l[0])) && h("p", { class: "kk-links" }, links.filter(l => live(l[0])).map(([a, s]) => h("a", { href: a }, s))))))));
    box.append(h("section", { class: "kk-about" }, h("h2", {}, "数え方"), h("p", {}, D.note + " 大学の発表ではなく、この問題集で数えた結果です。来年度の出題を約束するものではありません。")));
    main.append(box); scroll.scrollLeft = scroll.scrollWidth;
  };
})();
