/* 教科の線画 */
const ART = (() => {
  const wrap = s => `<svg viewBox="0 0 300 300" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`, r1 = v => Math.round(v * 10) / 10;
  /* 数学：y = √x 型の曲線を回した立体 */
  const horn = (() => { const X = i => 34 + i * 27, Rr = i => 118 * Math.sqrt((i + .25) / 9), cy = 172, up = [], dn = []; for (let i = 0; i <= 9; i += .25) { up.push(`${r1(X(i))} ${r1(cy - Rr(i))}`); dn.push(`${r1(X(i))} ${r1(cy + Rr(i))}`); }
    return `<path d="M${up.join("L")}"/><path d="M${dn.join("L")}"/>` + [...Array(10).keys()].map(i => `<ellipse cx="${r1(X(i))}" cy="${cy}" rx="${r1(Rr(i) * .26)}" ry="${r1(Rr(i))}" ${i === 9 ? 'fill="currentColor" fill-opacity=".2"' : `stroke-opacity="${r1(.35 + i * .05)}"`}/>`).join("") + `<path d="M0 ${cy}H300" stroke-dasharray="3 9" stroke-opacity=".7"/>`; })();
  /* 英語：下線を引いた文と、訳すための区切り */
  const line = (y, t, o = 1) => `<text x="18" y="${y}" font-family="Georgia, 'Times New Roman', serif" font-size="43" fill="currentColor" fill-opacity="${o}" stroke="none">${t}</text>`;
  const eng = line(92, "What we call", .5) + line(148, "a mistake is", 1) + line(204, "often only", 1) + line(260, "a first draft.", .5) + '<path d="M18 161H246M18 217H206" stroke-width="4"/>';
  /* 物理：振り子の多重写真 */
  const swing = (() => { let s = '<path d="M60 26H240" stroke-width="5"/>'; for (let i = 0; i <= 8; i++) { const a = -.72 + i * .18, px = 150 + 206 * Math.sin(a), py = 28 + 206 * Math.cos(a), o = r1(.2 + i * .1); s += `<path d="M150 28L${r1(px)} ${r1(py)}" stroke-opacity="${o}"/><circle cx="${r1(px)}" cy="${r1(py)}" r="17" fill="currentColor" fill-opacity="${i === 8 ? 1 : r1(o * .45)}" stroke-opacity="${o}"/>`; } return s; })();
  /* 化学：三角フラスコと、ビュレットの先の 1 滴 */
  const flask = '<path d="M139 0V48L146 66H154L161 48V0"/><path d="M150 78c7 11 10 15 10 20a10 10 0 0 1-20 0c0-5 3-9 10-20z" fill="currentColor"/><path d="M120 122H180M127 122V172L62 278Q55 292 72 292H228Q245 292 238 278L173 172V122"/><path d="M98 219Q124 209 150 219T202 219L236 276Q243 290 226 290H74Q57 290 64 276Z" fill="currentColor" fill-opacity=".34" stroke="none"/><path d="M98 219Q124 209 150 219T202 219"/><circle cx="128" cy="252" r="7"/><circle cx="168" cy="243" r="5"/><circle cx="152" cy="270" r="9"/>';
  /* 国語：縦書きの本文と傍線 */
  const col = (cx, t, o) => [...t].map((c, i) => `<text x="${cx + (c === "。" || c === "、" ? 23 : 0)}" y="${46 + i * 45 - (c === "。" || c === "、" ? 23 : 0)}" text-anchor="middle" font-family="'Zen Old Mincho', 'Hiragino Mincho ProN', 'Yu Mincho', serif" font-size="39" fill="currentColor" fill-opacity="${o}" stroke="none">${c}</text>`).join("");
  const tate = col(246, "春はあけぼの。", 1) + col(178, "やうやう白く", 1) + col(110, "なりゆく山ぎ", .55) + col(42, "は、すこしあ", .55) + '<path d="M204 12V282" stroke-width="4"/>';
  return Object.fromEntries(Object.entries({ sugaku: horn, eigo: eng, butsuri: swing, kagaku: flask, kokugo: tate }).map(([k, s]) => [k, wrap(s)]));
})();
