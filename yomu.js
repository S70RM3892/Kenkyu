/* 題のファイルは、開いた教科の分だけ読む。教科ごとのファイルは、index.html の <template data-kumi="教科"> に読む順で並べてある。
   このファイルは、その template の後、ほかのファイルの前に読む。開いた番地の教科は、ここですぐに取りにいく（実行は、共通のファイルが終わってから） */
const YOMU = (() => {
  const T = Object.fromEntries([...document.querySelectorAll("template[data-kumi]")].map(t => [t.dataset.kumi, [...t.content.querySelectorAll("script")].map(s => s.getAttribute("src"))])), F = {}, K = {}, sumi = new Set();
  /* 番地の教科。表紙と、知らない番地は null */
  const KUMI = { jukugo: "eigo", kobun: "kokugo", kanbun: "kokugo" }, KYOTE = { su1: "sugaku", su2: "sugaku", read: "eigo", list: "eigo", butsu: "butsuri", kaga: "kagaku", koku: "kokugo" };
  const sub = id => { if (/^(?:p-|c-|own$|basics$|exam$|exam-\d|sugaku$)/.test(id)) return "sugaku"; const [, a, b, c] = /^(?:(m|exam|oboeru|keikou-kyote|keikou)-)?([a-z]+\d?)(-|$)/.exec(id) || [], k = a === "oboeru" ? KUMI[b] || b : a === "keikou-kyote" ? KYOTE[b] : b; return ["sugaku", "eigo", "butsuri", "kagaku", "kokugo"].includes(k) ? k : null; };
  const file = src => F[src] ||= new Promise((ok, ng) => { const s = document.createElement("script"); s.src = src; s.async = false; s.onload = () => ok(); s.onerror = () => ng(Error(src)); document.head.append(s); });
  const load = k => K[k] ||= Promise.all((T[k] || []).map(file)).then(() => { sumi.add(k); });
  for (const src of T[sub(decodeURIComponent(location.hash.slice(1)))] || []) { const l = document.createElement("link"); l.rel = "preload"; l.as = "script"; l.href = src; document.head.append(l); }
  return { sub, load, ok: k => !T[k] || sumi.has(k) };
})();
