/* 英語 語順が動く文：強調、倒置、省略、同格。英文、設問、解説、図はすべて自作。語法の確かめと答えは review/michi-eigo-goku.md */
{
const { make } = FIGS.kit;
const cl = v => Math.max(0, Math.min(1, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k), PAD = 6, GAP = 4;
const pen = (x, c) => { const base = x.font, font = (n, b) => { x.font = (b ? "bold " : "") + base.replace(/^[^\d]*[\d.]+px/, n + "px"); };
  return { font, end() { x.font = base; x.textAlign = "left"; x.globalAlpha = 1; }, W(s, z) { font(z, true); return x.measureText(s).width + PAD * 2; },
    note(s, X, Y, col = c.sub, n = 13) { font(n); x.textAlign = "left"; x.fillStyle = col; x.fillText(s, X, Y); },
    box(s, X, Y, w, z, on, a = 1) { const H = z + 15; x.globalAlpha = a; x.beginPath(); x.roundRect(X, Y - H / 2, w, H, 6); x.fillStyle = on ? c.redfill : c.paper; x.fill(); x.strokeStyle = on ? c.red : c.line; x.lineWidth = on ? 2 : 1.2; x.stroke(); font(z, true); x.fillStyle = c.ink; x.textAlign = "center"; x.fillText(s, X + w / 2, Y + 1); x.globalAlpha = 1; } }; };

/* 図 1：文の中の 1 つを It was と that ではさむ。もとの場所は点線で残し、戻すときの行き先にする */
FIGS.gokuhasamu = host => {
  const T = ["Ken", "lost", "the key", "in the park."], EX = { s: [0, "Ken", "公園でかぎをなくしたのは、ケンだった。"], o: [2, "the key", "ケンが公園でなくしたのは、かぎだった。"], p: [3, "in the park", "ケンがかぎをなくしたのは、公園でだった。"] };
  const rest = i => T.filter((_, j) => j !== i).join(" ").replace(/\.?$/, ".");
  return make(host, { id: "gokuhasamu", label: "英文の 1 つの部分を抜き出し、It was と that ではさむまでの動き", h: 172, state: { p: "p", t: 0 },
    controls: [{ type: "choice", id: "p", label: "目立たせる語句", options: [["s", "だれが"], ["o", "何を"], ["p", "どこで"]] }, { id: "t", label: "はさむ", min: 0, max: 1, step: .02, fmt: v => v < .02 ? "ふつうの文" : v > .98 ? "強調の文" : "途中" }],
    draw(x, w, h, st, c) {
      const P = pen(x, c), [i, s] = EX[st.p], k = ease(cl(st.t * 1.4)), f = cl(st.t * 1.8 - .8); let z = 17; const sum = () => T.reduce((a, t) => a + P.W(t, z) + GAP, 0); while (z > 12 && sum() > w - 8) z -= .5;
      const A = 40, B = 122, C = T.map(t => P.W(t, z)), at = C.map((_, j) => 4 + C.slice(0, j).reduce((a, v) => a + v + GAP, 0)), iw = P.W("It was", z), sw = P.W(s, z);
      P.note("It was と that の間に入れる", 4, 11); P.note(k > .05 ? "残りの語" : "ふつうの文", 4, B - 30);
      T.forEach((t, j) => { if (j !== i) P.box(j === 2 && i === 3 && k > .5 ? t + "." : t, at[j], B, C[j], z, false); });
      if (k > .05) { x.setLineDash([3, 3]); x.beginPath(); x.roundRect(at[i], B - (z + 15) / 2, C[i], z + 15, 6); x.strokeStyle = c.red; x.lineWidth = 1.5; x.stroke(); x.setLineDash([]); }
      if (f > 0) { P.box("It was", 4, A, iw, z, false, f); P.box("that", 4 + iw + GAP + sw + GAP, A, P.W("that", z), z, false, f); }
      P.box(k > .5 ? s : T[i], mix(at[i], 4 + iw + GAP, k), mix(B, A, k), mix(C[i], sw, k), z, true);
      if (k > .95) P.note("点線は、もとの場所", 4, B + 36, c.red); P.end();
    },
    read(st) { const [i, s, ja] = EX[st.p]; return st.t < .02 ? "Ken lost the key in the park.（ケンは公園でかぎをなくした）" : st.t > .98 ? `It was ${s} that ${rest(i)}（${ja}）` : "選んだ語句だけが上へ動きます。残りの語の順は変わりません。"; } });
};
FIG_TASKS.gokuhasamu = ["「だれが」「何を」「どこで」を切りかえ、「はさむ」を右の端まで動かして、that の後ろに残る語を見比べる", "「はさむ」を左へ戻し、目立たせた語句が点線の場所に帰ることを確かめる"];

/* 図 2・3：先頭に出た語句を、ふつうの語順に戻す。a は動いた文、b は戻した文の語。in は、その番号の語の中へ入る（隠れた do） */
const modosu = (id, label, labels, EX) => host => make(host, { id, label, h: 158, state: { e: labels[0][0], t: 0 },
  controls: [{ type: "choice", id: "e", label: "文", options: labels }, { id: "t", label: "戻す", min: 0, max: 1, step: .02, fmt: v => v < .02 ? "動いた文" : v > .98 ? "ふつうの語順" : "途中" }],
  draw(x, w, h, st, c) {
    const P = pen(x, c), E = EX[st.e], N = E.tiles, k = ease(st.t), order = [...N.keys()].filter(i => N[i].in === undefined).sort((p, q) => N[p].to - N[q].to); let z = 17;
    const lay = z => { const a = [], b = []; let X = 4, Y = 4; N.forEach((n, i) => { a[i] = [X, P.W(n.a, z)]; X += a[i][1] + GAP; }); for (const i of order) { b[i] = [Y, P.W(N[i].b, z)]; Y += b[i][1] + GAP; } N.forEach((n, i) => { if (n.in !== undefined) b[i] = [b[n.in][0], a[i][1]]; }); return { a, b, w: Math.max(X, Y) }; };
    while (z > 12 && lay(z).w > w - 4) z -= .5;
    const L = lay(z), Y = 84; P.note(E.en, 4, 14, c.ink, 14);
    [...N.keys()].sort((p, q) => !!N[p].arc - !!N[q].arc).forEach(i => { const n = N[i], X = mix(L.a[i][0], L.b[i][0], k), W = mix(L.a[i][1], L.b[i][1], k), y = Y + (n.arc || 0) * Math.sin(Math.PI * k) * 36, a = n.in !== undefined ? cl((1 - k) * 6) : 1; if (!a) return;
      P.box(k >= (n.late ? .9 : .5) ? n.b || n.a : n.a, X, y, W, z, !!n.arc || !!n.late && k >= .9, a);
      if (n.r) { P.font(13, true); x.textAlign = "center"; x.fillStyle = c.noki; x.globalAlpha = cl(1 - Math.sin(Math.PI * k) * 1.5); x.fillText(n.r, Math.max(15, X + W / 2), Y + 32); x.globalAlpha = 1; } });
    P.note(k > .98 ? "ふつうの語順に戻った" : "赤い枠の語が動く", 4, 146, k > .98 ? c.noki : c.sub); P.end();
  },
  read(st) { const E = EX[st.e]; return st.t < .02 ? E.find : st.t > .98 ? E.back : E.mid; } });

FIGS.gokuhitei = modosu("gokuhitei", "否定の語で始まる文を、ふつうの語順に戻す動き", [["d", "隠れた do"], ["h", "have"]], {
  d: { en: "Rarely does he leave home.", tiles: [{ a: "Rarely", b: "rarely", to: 1, arc: -1 }, { a: "does", in: 3, arc: 1 }, { a: "he", b: "He", to: 0, r: "主語" }, { a: "leave", b: "leaves", to: 2, r: "動詞", late: true }, { a: "home.", b: "home.", to: 3 }],
    find: "見つける：否定の語 Rarely の後ろが does he で、疑問文と同じ順です。", mid: "does は動詞の leave の中へ帰り、Rarely は主語の後ろへ帰ります。", back: "戻す：He rarely leaves home.（彼はめったに家を出ない）" },
  h: { en: "Never have I felt so cold.", tiles: [{ a: "Never", b: "never", to: 2, arc: -1 }, { a: "have", b: "have", to: 1, arc: 1 }, { a: "I", b: "I", to: 0, r: "主語" }, { a: "felt", b: "felt", to: 3, r: "動詞" }, { a: "so cold.", b: "so cold.", to: 4 }],
    find: "見つける：否定の語 Never の後ろが have I で、疑問文と同じ順です。", mid: "have は主語の後ろへ帰り、Never はその次に入ります。", back: "戻す：I have never felt so cold.（これほど寒いと感じたことはない）" } });
FIG_TASKS.gokuhitei = ["「隠れた do」をゆっくり戻し、does が入ったとき leave がどう変わるかを見る", "「have」と比べ、戻したときに消える語があるのはどちらかを確かめる"];
FIGS.gokumae = modosu("gokumae", "場所、補語、目的語が前に出た文を、ふつうの語順に戻す動き", [["p", "場所"], ["c", "補語"], ["o", "目的語"]], {
  p: { en: "In the hall stood a clock.", tiles: [{ a: "In the hall", b: "in the hall.", to: 2, arc: -1 }, { a: "stood", b: "stood", to: 1, r: "動詞" }, { a: "a clock.", b: "A clock", to: 0, arc: 1, r: "主語" }],
    find: "見つける：場所の語句の後ろが、すぐ動詞の stood です。", mid: "場所の語句と主語が入れかわります。動詞は真ん中のままです。", back: "戻す：A clock stood in the hall.（玄関の広間に時計が立っていた）" },
  c: { en: "More important is the place.", tiles: [{ a: "More important", b: "more important.", to: 2, arc: -1 }, { a: "is", b: "is", to: 1, r: "動詞" }, { a: "the place.", b: "The place", to: 0, arc: 1, r: "主語" }],
    find: "見つける：形容詞で始まり、すぐ後ろが is です。", mid: "補語と主語が入れかわります。動詞は真ん中のままです。", back: "戻す：The place is more important.（場所のほうが大切だ）" },
  o: { en: "That story I know well.", tiles: [{ a: "That story", b: "that story", to: 2, arc: -1 }, { a: "I", b: "I", to: 0, r: "主語" }, { a: "know", b: "know", to: 1, r: "動詞" }, { a: "well.", b: "well.", to: 3 }],
    find: "見つける：名詞の後ろに、別の主語と動詞があり、know の「何を」が空いています。", mid: "動くのは目的語だけです。主語と動詞の順は変わりません。", back: "戻す：I know that story well.（その話なら、よく知っている）" } });
FIG_TASKS.gokumae = ["3 つの文を順に戻し、主語と動詞の順が入れかわらないものを 1 つ見つける", "「場所」と「補語」で、主語が動詞のどちら側にあったかを確かめる"];

MICHI.add({
  sub: "eigo", id: "goku", name: "語順が動く文", course: "英文法", order: 95, need: ["bunkei", "kankei", "hikaku", "katei", "setsuzoku"],
  goal: "強調、倒置、省略、同格の目印を見つけ、ふつうの語順に戻してから、英文を正しく訳せるようになる。",

  lesson: [
    { name: "場所をうめる it",
      body: [
        "It is dangerous to walk on the ice.（氷の上を歩くのは危ない）の本当の主語は to walk on the ice です。長いので後ろに回し、空いた先頭には It を置いて、主語の場所をうめています。場所をうめるだけのこの It を**形式主語**といいます。",
        "英語は語順で意味が決まるので、語順が動いた文は、もとの順に戻すと読めます。この単元では、どの節でも同じ 3 つの手順を使います。",
        "**見つける** ふつうと違う目印を見つける。**戻す** ふつうの語順に戻す。**訳す** 戻した文で意味を取り、日本語にする。上の文なら、It と、後ろの to walk を見つけ、To walk on the ice is dangerous. に戻してから訳します。",
        "後ろに回るのは、to do のほか、that や whether の節、who や what などの節です。It doesn't matter who wins. は Who wins doesn't matter. に戻り、「だれが勝ってもかまわない」です。",
        "目的語の場所を it でうめることもあります。I found it hard to sleep in the tent.（テントで眠るのは難しいとわかった）です。found の「何を」の場所にある it が**形式目的語**で、中身は後ろの to sleep です。found [to sleep in the tent] hard と戻して意味を取ります。この順は読むときだけのもので、英文としては使いません。",
        "it には、前に出た物や文の内容を指す働きと、天気、時、距離を言う働きもあります。It is five kilometers to the lake. は距離です。迷ったら、後ろの to do や節を it の場所に入れて読み、意味が通れば形式主語か形式目的語です。" ],
      ex: { q: "it の働きを答えて、日本語にしなさい。 The heavy snow made it impossible to open the door.",
        steps: [
          ["見つける：made it impossible to open", "made の目的語の場所に it があり、後ろに形容詞と to do が続いています。前に、it で受ける物も見当たりません。"],
          ["戻す：made [to open the door] impossible", "it の場所に to open the door を入れて考えます。it は形式目的語です。"],
          ["訳す：「ドアを開けることを不可能にした」", "主語が物なので、「大雪のせいで」と訳すと自然になります。"] ],
        a: "形式目的語で、中身は to open the door。「大雪のせいで、ドアを開けることができなかった」" },
      check: { type: "choice", q: "下線の It が、後ろの to do や節の代わりをしているものはどれですか。", to: 0, opts: [
        { t: "__It__ was careless of you to leave the window open.", ok: true, why: "to leave the window open を It の場所に入れると、「窓を開けたままにしたことは、不注意だった」と意味が通ります。形式主語です。" },
        { t: "Your key? __It__ is on the desk that my father made.", why: "It は前に出た Your key です。that my father made は the desk を説明する関係詞の節です。" },
        { t: "__It__ was so cold this morning that we stayed home.", why: "天気を言う It です。that の節は so と組になって「とても寒かったので」とつながります。It の場所には入りません。" },
        { t: "__It__ is about two kilometers from here to the station.", why: "距離を言う It です。to the station は「駅まで」で、to の後ろは動詞ではありません。" } ] } },

    { name: "It is … that で強める",
      body: [
        "「公園でかぎをなくしたのは、（ほかの人でなく）ケンだ」と言いたいときは、Ken lost the key in the park. の Ken を It was と that ではさみ、It was Ken that lost the key in the park. とします。この形を**強調構文**といいます。人なら that の代わりに who も使います。",
        "はさめるのは、主語、目的語、時や場所の語句、because の節などです。文の動詞は、この形でははさめません。",
        "**見つける** It is（was）… that。**戻す** It is と that を外し、はさまれた語句をもとの場所に入れる。**訳す**「〜なのは…だ」。It was in the park that Ken lost the key. なら「ケンがかぎをなくしたのは、公園でだった」です。",
        "形式主語も It is … that の形になります。It is true that Ken lost the key. から It is と that を外すと、true の入る場所がありません。こちらは、that の節を It の場所に入れます。**外して文になれば強調構文、節を It の場所に入れて通れば形式主語**です。",
        "“What's in this box?” “It is a watch that my uncle gave me.” の It は、箱の中の物です。that の節は a watch の説明なので、「おじがくれた時計だよ」となります。It が指す物が前にないかを、先に確かめます。",
        "It was not until last week that we heard the news. は、We did not hear the news until last week. に戻ります。「先週まで、その知らせを聞かなかった」、つまり「先週になってはじめて聞いた」です。" ],
      fig: "gokuhasamu",
      ex: { q: "It was と that の働きを決めて、日本語にしなさい。 (1) It was a letter from an old student that changed her mind. (2) It was lucky that the shop was still open.",
        steps: [
          ["見つける：どちらも It was … that", "形は同じなので、It was と that を外して確かめます。"],
          ["戻す：(1) A letter from an old student changed her mind.", "外した残りが文になりました。強調構文で、主語を目立たせています。"],
          ["戻す：(2) That the shop was still open was lucky.", "外すと lucky の入る場所がありません。that の節を It の場所に入れると通るので、形式主語です。"],
          ["訳す：(1)「変えたのは、手紙だった」　(2)「開いていたのは、幸運だった」", "(1) は、目立たせた語句を後ろに置きます。(2) は、「何が、どんなだ」と訳します。"] ],
        a: "(1)「彼女の考えを変えたのは、昔の教え子からの手紙だった」　(2)「店がまだ開いていたのは、幸運だった」" },
      check: { type: "choice", q: "強調構文はどれですか。", to: 1, opts: [
        { t: "It was on the last day of the trip that we lost the map.", ok: true, why: "It was と that を外し、We lost the map on the last day of the trip. に戻せます。「地図をなくしたのは、旅行の最後の日だった」です。" },
        { t: "It was clear to all of us that we had lost the map in the snow.", why: "外すと、clear の入る場所がありません。that の節が It の場所に入る形式主語です。" },
        { t: "It was so dark that we could not read the map.", why: "明るさを言う It と、so … that（とても〜なので）の組です。外すと so dark が残り、入る場所がありません。" },
        { t: "It was strange that nobody had a map.", why: "that の節を It の場所に入れると、「だれも地図を持っていないことは、奇妙だった」と通ります。形式主語です。" } ] } },

    { name: "否定の語が前に出る",
      body: [
        "先に、動詞を強める形を見ます。I locked the door. を強めると I did lock the door.（確かに、かぎはかけた）です。do、does、did を動詞の前に置き、動詞はもとの形にします。ふだんは動詞の中に隠れている do が、外に出てきたと考えます。疑問文の Did you lock 〜? に出てくるのも、この do です。",
        "He rarely leaves home.（彼はめったに家を出ない）の rarely を先頭に出すと、Rarely does he leave home. となります。never、rarely、little、not only、not until 〜、no sooner など、**否定の意味の語句が先頭に出ると、主語の前に助動詞か be 動詞、または do が来ます。**並びは疑問文と同じでも、文の終わりは「?」でなくピリオドです。",
        "「〜だけ」「〜してはじめて」と限る only も、時や場合の語句に付いて先頭に出ると、同じ順になります。Only when the music stopped did we hear the rain.（音楽がやんではじめて、雨の音が聞こえた）です。入れかわるのは、主節の did we hear のほうです。",
        "**見つける** 先頭の否定の語や only と、「助動詞、be 動詞、do ＋主語」。**戻す** 助動詞と be 動詞は主語の後ろへ、do は動詞の中へ、先頭の語句は動詞の前や文の終わりへ。**訳す**「めったに〜ない」「〜してはじめて」。",
        "No one knew. や Only Ken knew. は、否定の語や only が主語に付いています。もともと主語が先頭なので、順は変わりません。not long ago（少し前に）のように、文全体を打ち消さない語句が先頭に出たときも、順はそのままです。",
        "この倒置は、書き言葉や、あらたまった話で使います。ふだんの会話なら、He rarely leaves home. と言います。" ],
      fig: "gokuhitei",
      ex: { q: "ふつうの語順に戻してから、日本語にしなさい。 Only after he moved away did I realize how kind he was.",
        steps: [
          ["見つける：Only after he moved away ＋ did I realize", "先頭に only の付いた節があり、その後ろが「did ＋主語」です。he moved は節の中なので、ふつうの順です。"],
          ["戻す：I realized how kind he was only after he moved away.", "did を realize の中に入れて realized にします。only after の節は、文の終わりに置きます。"],
          ["訳す：「〜してはじめて、…」", "「引っ越した後にだけ気づいた」を、自然な日本語にします。"] ],
        a: "「彼が引っ越していってはじめて、私は、彼がどれほど親切だったかに気づいた」" },
      check: { type: "word", q: "「彼女が約束を忘れることは、めったにない」 （　）に do を正しい形にして、1 語で入れなさい。 Rarely (　) she forget a promise.", ans: ["does"], to: 2,
        traps: [["do", "主語は she です。She forgets の s が、do のほうに付きます。"], ["did", "日本文は、いつものことを言っています。過去の「めったになかった」なら did です。"], ["is", "後ろに動詞のもとの形 forget があるので、be 動詞は使えません。"], ["doesn't", "Rarely がもう「めったに〜ない」と否定しています。not を足すと、否定が重なります。"]],
        after: "She rarely forgets a promise. がもとの文です。forgets の中の does が主語の前に出て、動詞は forget になります。" } },

    { name: "場所が前に出る",
      body: [
        "部屋の様子を書く場面で、In the corner of the room stood an old piano. とします。もとの順は An old piano stood in the corner of the room. です。読む人の目を部屋のすみに向けてから、新しく出す物を最後に見せています。",
        "否定の語のときと違い、do は出ません。**動詞がそのまま、主語の前に来ます。**この形になりやすいのは、be、stand、lie、hang、live、come のように、「ある、いる、現れる」と言う動詞です。",
        "先頭は in や on で始まるまとまりなので、その中の名詞は主語になりません。動詞の形は、後ろの主語に合わせます。Behind the house are two tall trees. は、two tall trees が主語なので are です。",
        "**見つける** 先頭の場所の語句と、すぐ後ろの動詞。**戻す** 動詞の後ろの名詞を先頭に置き、場所を文の終わりに回す。**訳す** 英語の順のまま「〜には、…がある」とすると、書き手の見せ方が残ります。",
        "場所が先頭にあっても、必ず倒置になるわけではありません。新しい物を最後に見せたいときに、書き手が選ぶ形です。In this room my father wrote his books. は、主語が動詞の前にある、ふつうの順です。wrote のように「何を」が続く動詞では、ふつう、この倒置をしません。",
        "この倒置は、物語や説明の文でよく使います。会話でも、来るものを見て Here comes the bus!（バスが来たよ）と言います。主語が it や he のような代名詞なら、Here it comes! と、主語が動詞の前に残ります。" ],
      ex: { q: "ふつうの語順に戻してから、日本語にしなさい。 On the wall above the desk hang three photographs of a lighthouse that no longer exists.",
        steps: [
          ["見つける：On the wall above the desk ＋ hang", "場所の語句のすぐ後ろに動詞があります。the wall も the desk も、前置詞の後ろの名詞なので、主語ではありません。"],
          ["戻す：Three photographs of a lighthouse … hang on the wall above the desk.", "hang に s がないので、主語は複数の three photographs です。that no longer exists は a lighthouse の説明です。"],
          ["訳す：「壁には、写真が 3 枚掛かっている」", "英語の順にそって、場所を先に訳します。"] ],
        a: "「机の上の壁には、今はもうない灯台の写真が 3 枚掛かっている」" },
      check: { type: "choice", q: "At the top of the stairs stood the girl's father with a lamp in his hand. 階段の上に立っていたのは、だれですか。", to: 3, opts: [
        { t: "女の子の父親", ok: true, why: "The girl's father stood at the top of the stairs … に戻ります。動詞の後ろの the girl's father が主語です。" },
        { t: "女の子", why: "the girl's は「女の子の」と father を説明する語です。主語の中心は father です。" },
        { t: "女の子と父親の 2 人", why: "the girl's の 's は「〜の」です。2 人なら the girl and her father とします。" },
        { t: "だれもいない。ランプが置いてあった", why: "with a lamp in his hand は「手にランプを持って」と、父親の様子を足しています。" } ] } },

    { name: "補語や目的語が前に出る",
      body: [
        "The date is important, but more important is the place.（日付は大切だが、もっと大切なのは場所だ）の後半は、The place is more important. がもとの順です。前の文の important とつながる補語を先に言い、新しい話の the place を最後に置いています。",
        "**このように補語が先頭に出ると、ふつう、be 動詞が主語の前に来ます。**So strong was the wind that we could not stand. は、The wind was so strong that we could not stand.（風がとても強く、立っていられなかった）の so strong が前に出た形です。どれも、書き言葉で使います。",
        "過去分詞でも同じです。Hidden behind the clock was a small key. は「時計の裏に隠してあったのは、小さなかぎだった」となります。",
        "先頭の形容詞の次が as なら、別の形です。Young as he was, he ran the shop alone.（若かったが、1 人で店を切り回した）の前半は、Though he was young と同じ意味です。he was の「どんなだ」が空いているので、先頭の Young をそこへ戻します。**この as は、ふつう「〜だけれども」です。**Hard as she tried, …（懸命にやってみたが）のように、副詞が前に出ることもあります。",
        "目的語が先頭に出ただけなら、主語と動詞の順は変わりません。That story I know well.（その話なら、よく知っている）は、I know that story well. がもとの順です。know の「何を」が空いていることが目印です。ただし、目的語に否定の語が付いていれば、否定の語のときと同じ順になり、Not a word did he say.（彼はひと言も言わなかった）とします。",
        "**見つける** 先頭が形容詞か過去分詞で、次が be 動詞。形容詞か副詞で、次が as。または、名詞の後ろに別の「主語＋動詞」。**戻す** 補語は be 動詞の後ろへ、目的語は動詞の後ろへ。**訳す** 前の文とのつながりが残るように、先頭の語句から訳せないかを考える。" ],
      fig: "gokumae",
      ex: { q: "ふつうの語順に戻してから、日本語にしなさい。 Why she left the town nobody knows, but her house still stands by the river.",
        steps: [
          ["見つける：Why she left the town ＋ nobody knows", "節の後ろに、別の主語 nobody と動詞 knows があります。knows の「何を」が空いています。"],
          ["戻す：Nobody knows why she left the town.", "why の節を knows の後ろに置きます。目的語が前に出ていました。"],
          ["訳す：「なぜ町を出たのかは、だれも知らない」", "先頭の節から訳しても、日本語になります。but の後ろは、ふつうの順です。"] ],
        a: "「彼女がなぜ町を出たのかは、だれも知らないが、家は今も川のそばに立っている」" },
      check: { type: "choice", q: "The price of the car surprised us, but even more surprising was the age of the driver. の後半を、ふつうの語順に戻したものはどれですか。", to: 4, opts: [
        { t: "The age of the driver was even more surprising.", ok: true, why: "even more surprising は補語、was の後ろの the age of the driver が主語です。「車の値段にも驚いたが、もっと驚いたのは、運転手の年だった」となります。" },
        { t: "The driver was even more surprising than his age.", why: "than はありません。the driver は of の後ろの名詞なので、主語ではありません。" },
        { t: "It was the age that surprised the driver even more.", why: "the driver は驚いた人ではなく、年を言われている人です。surprising は「（人を）驚かせるような」という形容詞です。" },
        { t: "The price of the car was even more surprising.", why: "but の後ろに、別の主語があります。もっと驚くのは、but の後ろの the age です。" } ] } },

    { name: "so と neither、than と as",
      body: [
        "“I like tea.” “So do I.” の So do I. は「私も」です。I like tea, too. と同じことを、so（同じように）を先頭に出して言っています。like tea のくり返しは do で代え、その do が主語の前に来ます。",
        "代わりの語は、前の文に合わせます。be 動詞なら So am I.、助動詞なら So can I. です。My sister works at a hospital, and so does her husband.（夫もそうだ）では、works の代わりが does です。",
        "**前の文が否定なら、so でなく neither か nor を使います。**“I can't swim.” “Neither can I.”（私も泳げない）です。neither に否定が入っているので、not は足しません。どれも、ふだんの会話でよく使います。語順を変えない I do, too. や I can't, either. も、同じ意味です。",
        "than や as の後ろでも、主語が後ろに回ることがあります。City people walk faster than do people in small towns. の than の後ろは、than people in small towns do に戻ります。He became a doctor, as did both of his sisters. は、as both of his sisters did に戻り、「2 人の姉（妹）と同じように、彼も医者になった」です。主語が長いときなどに使う書き言葉です。",
        "so は、文の初めの just as と組になることもあります。**Just as A, so B は「A であるのと同じように、B も…」です。**Just as a plant needs light, so a child needs time to play. は「植物に光が要るのと同じように、子どもには遊ぶ時間が要る」となります。この so は「だから」ではありません。あらたまった書き言葉です。so の後ろは、ふつうの語順のまま書けますが、so too does … のように、do や be 動詞が主語の前に出ることもあります。",
        "**見つける** so、neither、than、as の後ろの「do や be ＋名詞」。**戻す** 主語を前に置き、do が代わりをしている動詞を前の文から写す。**訳す**「〜も」「〜と同じように」。",
        "than の後ろでは、主語と be 動詞が消えることもあります。The repair cost more than expected. は「直すのに、思ったよりお金がかかった」です。" ],
      ex: { q: "ふつうの語順に戻してから、日本語にしなさい。 My grandfather got up before sunrise every day, as did most of the fishermen on the island.",
        steps: [
          ["見つける：as ＋ did most of the fishermen", "as の後ろに did があり、その後ろに名詞が続いています。"],
          ["戻す：as most of the fishermen on the island did", "did は got up before sunrise every day の代わりです。漁師たちも、日の出前に起きていました。"],
          ["訳す：「島の漁師のほとんどと同じように」", "as の節は「〜と同じように」と、前から付けると自然です。"] ],
        a: "「祖父は、島の漁師のほとんどと同じように、毎日、日の出前に起きていた」" },
      check: { type: "choice", q: "B の（　）に入る文はどれですか。 A: I didn't understand the last question.　B: (　) Let's ask the teacher.", to: 5, opts: [
        { t: "Neither did I.", ok: true, why: "A の文は didn't と否定です。「私もわからなかった」は、Neither の後ろに did、主語の順に置きます。" },
        { t: "So did I.", why: "so は、肯定の文に「私も」と続けるときに使います。前の文が否定なので合いません。" },
        { t: "Neither was I.", why: "代わりをする語は、前の文に合わせます。didn't understand なので、was でなく did です。" },
        { t: "Neither I did.", why: "neither が先頭に出たら、did は主語の前に来ます。" } ] } },

    { name: "省かれた語を戻す",
      body: [
        "Ken ordered coffee, and Emi tea. の Emi と tea の間には、動詞がありません。ordered が 2 度目なので、省かれています。前の文の Ken と coffee に、Emi と tea を重ねると、間に ordered が入ることがわかります。",
        "反対に、後ろの語句を前の動詞にも使うことがあります。We asked for, but never received, an answer. の asked for の「何を」は、最後の an answer です。We asked for an answer, but we never received it. と戻し、「返事を求めたが、受け取れなかった」となります。",
        "when、while、if、though などの後ろでは、**「主語＋be 動詞」が消える**ことがあります。When traveling alone, she always carries a map. は When (she is) traveling alone に戻ります。消えるのは、ふつう、主節と同じ主語です。if possible（できれば）では if (it is) possible と、it is を補います。",
        "to や助動詞で文が切れるときは、その後ろの動詞が消えています。You can stay if you want to. は want to (stay) です。",
        "**見つける** 動詞のないまとまりや、急に切れた所。**戻す** 残った語が前の文のどの場所に当たるかを決め、足りない語を写す。**訳す** なくても日本語が通じるなら、戻した語は訳に出さなくてもよい。" ],
      ex: { q: "省かれた語を戻してから、日本語にしなさい。 Once opened, this milk must be kept cold and used within three days.",
        steps: [
          ["見つける：Once opened と、and used", "接続詞の Once（いったん〜したら）のすぐ後ろが過去分詞です。used の前にも、be 動詞がありません。"],
          ["戻す：Once (it is) opened, … and (must be) used", "it は主節の主語 this milk です。used は kept と並ぶので、must be がどちらにもかかります。"],
          ["訳す：「開けたら」「使い切らなければならない」", "it is は訳に出しません。"] ],
        a: "「この牛乳は、いったん開けたら、冷やしておき、3 日以内に使い切らなければならない」" },
      check: { type: "word", q: "the second の後ろに省かれている動詞を、文の中から 1 語で抜き出しなさい。 The first bus was full, and the second nearly empty.", ans: ["was"], to: 6,
        traps: [["full", "full は形容詞です。後ろの文では、同じ場所に empty があります。"], ["is", "文の中にある語を写します。時も、前の文と同じ過去です。"], ["were", "文の中にない語です。主語の the second (bus) も 1 台です。"], ["bus", "bus も省かれていますが、動詞ではありません。"]],
        after: "The first bus と the second (bus)、full と nearly empty が並びます。間の was を写し、「1 台目のバスは満員で、2 台目はほとんど空だった」と読みます。" } },

    { name: "挿入と同格",
      body: [
        "The answer, I believe, is in this photograph. の I believe は、文の途中に割り込んでいます。これを**挿入**といいます。I believe the answer is in this photograph. と先頭に戻すと、「答えは、この写真の中にあると思う」と読めます。",
        "**見つける** コンマやダッシュ（—）にはさまれた語句。**戻す** 外して骨組みを読み、割り込みは文の先頭か終わりに置く。**訳す**「〜によれば」「〜と思う」などを、日本語の自然な場所に入れる。",
        "if を使った、決まった挿入があります。There are few, if any, mistakes in this book. は、if there are any（たとえあるとしても）を縮めた形で、「間違いは、あるとしてもごくわずかだ」です。回数なら if ever を使います。He rarely, if ever, laughs. は「笑うことは、あったとしてもめったにない」です。",
        "名詞の中身を、別の語句で言いかえるのが**同格**です。形は 3 つあります。**(1) 名詞とコンマ** Mr. Lee, our neighbor, is a pilot.（隣人のリーさんは）、**(2) that の節** the news that she won（彼女が勝ったという知らせ）、**(3) of** the habit of getting up early（早起きという習慣）です。",
        "of には「〜の」と「〜という」があります。the door of the house は「家のドア」です。the habit と getting up early のように、**2 つを「＝」でつないで通れば、「〜という」**と訳します。",
        "that の節が、名詞から離れて後ろに置かれることもあります。A rumor spread that the school would close. は、A rumor that the school would close spread. に戻り、「学校がなくなるといううわさが広まった」です。" ],
      ex: { q: "ふつうの語順に戻してから、日本語にしなさい。 A rumor spread that the town hospital, the only one on the island, was going to move.",
        steps: [
          ["見つける：spread の後ろの that と、コンマにはさまれた the only one", "spread（広まった）に「何を」は要りません。that の節は、離れた A rumor の中身です。the only one は the town hospital の言いかえです。"],
          ["戻す：A rumor that the town hospital was going to move spread.", "that の節を A rumor の後ろに置きます。The town hospital ＝ the only one on the island です。"],
          ["訳す：「島にただ 1 つの町の病院が移るといううわさ」", "言いかえは、名詞の前に入れます。one は hospital の代わりです。"] ],
        a: "「島にただ 1 つしかない町の病院が移転するといううわさが広まった」" },
      check: { type: "choice", q: "of を「〜という」と訳すものはどれですか。", to: 7, opts: [
        { t: "the idea of living without a car", ok: true, why: "the idea ＝ living without a car とつなげます。「車なしで暮らすという考え」で、of は同格です。" },
        { t: "the color of the car in the garage", why: "色と車は「＝」でつながりません。「車庫にある車の色」です。" },
        { t: "a member of the old car club", why: "1 人の会員と会は、同じものではありません。「古い車のクラブの会員」です。" },
        { t: "the sound of a car outside", why: "音と車は「＝」でつながりません。「外の車の音」です。" } ] } },

    { name: "名詞を動詞に戻す",
      body: [
        "His sudden decision to leave surprised us. を「彼の突然の去る決定」と訳すと、日本語になりません。decision は decide（決める）からできた名詞です。He suddenly decided to leave. と動詞に戻せば、「彼が急に去ると決めたので、私たちは驚いた」と訳せます。",
        "このように、「だれが何をした」という内容を名詞にまとめた言い方を、**名詞構文**といいます。",
        "**見つける** 動詞や形容詞からできた名詞。decision（decide）、description（describe、どんなかを話す）、knowledge（know）、failure（fail）、kindness（kind）など。**戻す** 名詞を動詞や形容詞に、前の形容詞を副詞にする。sudden は suddenly です。**訳す** 短い文として訳す。",
        "**'s や of の付いた名詞は、「だれが」か「何を」になります。**the teacher's knowledge of the forest は、The teacher knows the forest. です。's が「だれが」、of が「何を」に当たります。",
        "of が「だれが」になることもあります。the kindness of the nurses は The nurses were kind. です。どちらになるかは、戻した文の意味で決めます。",
        "人を表す名詞も戻せます。She is a careful reader. は She reads carefully. に戻し、「彼女は注意深く読む」と訳せます。" ],
      ex: { q: "名詞を動詞に戻してから、日本語にしなさい。 The guard's failure to lock the gate led to the escape of two monkeys.",
        steps: [
          ["見つける：failure と escape", "どちらも、することを言う名詞です。failure は fail（しそこなう）から来ています。escape は、動詞も同じ形です。"],
          ["戻す：The guard failed to lock the gate. ／ Two monkeys escaped.", "'s の付いた the guard が「だれが」です。of の後ろの two monkeys も、逃げた側なので「だれが」です。"],
          ["訳す：「かけなかったために、逃げてしまった」", "lead to は「〜につながる」です。前が原因、後ろが結果なので、「〜ために」でつなぎます。"] ],
        a: "「警備員が門のかぎをかけなかったために、サルが 2 匹逃げてしまった」" },
      check: { type: "choice", q: "The doctor's description of the man helped the police. の意味はどれですか。", to: 8, opts: [
        { t: "その男がどんな人かを医者が話したので、警察は助かった。", ok: true, why: "The doctor described the man. に戻ります。's が「だれが」、of が「何を」です。" },
        { t: "その医者がどんな人かを男が話したので、警察は助かった。", why: "「だれが」と「何を」が逆です。話したのは、's の付いた医者です。" },
        { t: "その男がどんな人かを、医者は警察から教わって助かった。", why: "話したのは医者です。helped の目的語が the police なので、助かったのが警察です。" },
        { t: "医者がその男を助けたと、警察が人々に話した。", why: "helped の主語は The doctor's description です。医者が助けたのは、男でなく警察です。" } ] } }
  ],

  points: [
    ["見つける、戻す、訳す。語順が動いた文は、ふつうの語順に戻してから訳す。", "先頭が主語に見えない文、動詞のないまとまり、コンマにはさまれた語句に出会ったら使います。"],
    ["It is … that は、外して文になれば強調構文。節を It の場所に入れて通れば形式主語。", "先に、It が前の物を指していないかを確かめます。It is と that の間が形容詞なら、ふつう形式主語です。"],
    ["否定の語句や、「〜だけ」の only が先頭に出ると、助動詞、be 動詞、do のどれかが主語の前に来る。", "書き言葉の形です。戻すときは、do を動詞の中に入れます。No one や Only Ken のように主語に付くときは、順は変わりません。"],
    ["場所が先頭に出ると、「ある、いる、来る」の動詞が、do なしで主語の前に来ることがある。", "そのときの主語は、動詞の後ろの名詞です。主語が代名詞なら、ふつう入れかわりません。"],
    ["先頭が形容詞か過去分詞で、次が be 動詞なら、主語は後ろ。形容詞か副詞の次が as なら、ふつう「〜だけれども」。目的語が前に出ただけなら、主語と動詞の順は変わらない。", "動詞の「何を」が空いていれば、先頭の名詞を目的語として戻します。"],
    ["「私も」は、前の文が肯定なら So do I.、否定なら Neither do I. と言える。", "do、be、助動詞は、前の文に合わせます。than と as の後ろでも、書き言葉では do や did が主語の前に来ることがあります。文の初めに just as があれば、後ろの so は「同じように」です。"],
    ["省かれた語は、残った語が並ぶ相手を前の文から見つけて戻す。", "when や though の後ろで主語がなければ、「主語＋be 動詞」を補います。to や助動詞で切れていれば、動詞を補います。"],
    ["「＝」でつなげば同格。名詞は動詞に戻し、「だれが何をした」と訳す。", "同格には、名詞とコンマ、that の節、of の 3 つの形があります。's と of は、戻した文の「だれが」か「何を」です。"]
  ],

  basic: [
    { type: "choice", q: "「このアプリのおかげで、新しい単語を覚えるのが簡単になる」 （　）に入る語はどれですか。 This app makes (　) easy to learn new words.", to: 0, opts: [
      { t: "it", ok: true, why: "makes の目的語の場所を it でうめ、中身の to learn new words を後ろに回しています。形式目的語です。" },
      { t: "that", why: "後ろの to do の代わりに、目的語の場所をうめられるのは it だけです。" },
      { t: "them", why: "them は、前に出た複数の物を指す語です。new words は後ろにあり、簡単になるのは「覚えること」です。" },
      { t: "is", why: "makes がもう文の動詞です。makes A easy（A を簡単にする）の A に当たる語が要ります。" } ] },
    { type: "choice", q: "The road was closed, so it took us three hours to get home. の it の中身はどれですか。", to: 0, opts: [
      { t: "to get home", ok: true, why: "it の場所に入れると、To get home took us three hours.（家に着くのに 3 時間かかった）と通ります。it は形式主語です。" },
      { t: "The road", why: "前に出た名詞ですが、かかった時間を言っているのは「道」でなく「家に着くこと」です。" },
      { t: "three hours", why: "three hours は、かかった時間です。took の後ろにあり、it の中身ではありません。" },
      { t: "The road was closed", why: "前の文の内容を入れると、後ろの to get home の行き場がありません。後ろの to do を入れて通るかを試します。" } ] },
    { type: "order", q: "「試合を変えたのは、最後の 5 分間だった」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 1,
      items: ["It was", "the last", "five minutes", "that changed", "the game."],
      why: "It was the last five minutes that changed the game. もとの文 The last five minutes changed the game. の主語を、It was と that ではさんでいます。" },
    { type: "choice", q: "It was not until he spoke that I recognized him. を、ふつうの文に戻したものはどれですか。recognize は「だれだかわかる」です。", to: 1, opts: [
      { t: "I did not recognize him until he spoke.", ok: true, why: "It was と that を外し、not は動詞に付けて戻します。「彼が話すまで、だれだかわからなかった」、つまり「話してはじめてわかった」です。" },
      { t: "I recognized him until he spoke.", why: "not を戻し忘れています。これでは、話すまでわかっていたことになります。" },
      { t: "He did not speak until I recognized him.", why: "話すことと、だれだかわかることの順が逆です。until の後ろは he spoke です。" },
      { t: "I did not recognize him even after he spoke.", why: "until は「〜するまで」です。話した後は、だれだかわかっています。" } ] },
    { type: "word", q: "「信じないかもしれないけれど、宿題は確かにやったんだ」 （　）に do を正しい形にして、1 語で入れなさい。 You may not believe me, but I (　) finish my homework last night.", ans: ["did"], to: 2,
      traps: [["do", "last night があるので、過去の形にします。"], ["done", "主語のすぐ後ろで、動詞のもとの形 finish の前に置く形です。過去分詞は使えません。"], ["does", "主語は I で、last night のことです。does は使えません。"], ["didn't", "「やっていない」という否定になります。強めるときに not は要りません。"]],
      after: "I finished my homework. を強めた形です。finished の中に隠れていた did が外に出て、動詞は finish に戻ります。" },
    { type: "choice", q: "Little did she know that the man was her uncle. の意味はどれですか。", to: 2, opts: [
      { t: "彼女は、その男の人が自分のおじだとは、少しも知らなかった。", ok: true, why: "Little が先頭に出て、did が主語の前に来ています。この little は「少しも〜ない」です。" },
      { t: "彼女は、その男の人が自分のおじだということを、少しは知っていた。", why: "little を a little と読んでいます。a がないので、否定の意味です。" },
      { t: "幼いころ、彼女は、その男の人が自分のおじだと知った。", why: "Little を「幼い」と読んでいます。did が主語の前にあるので、先頭にあるのは否定の意味の語です。" },
      { t: "彼女は、その男の人が自分のおじだと知っていたのだろうか。", why: "did she know を疑問文と読んでいます。「?」がなく、先頭に Little があります。" } ] },
    { type: "order", q: "「彼女は、コンサートの後ではじめて、私に名前を教えてくれた」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 2,
      items: ["Only after", "the concert", "did", "she", "tell me", "her name."],
      why: "Only after the concert did she tell me her name. only の付いた時の語句が先頭にあるので、did が主語の前に来ます。戻すと She told me her name only after the concert. です。" },
    { type: "choice", q: "（　）に入る語句はどれですか。 Beside the old church (　) two tall pine trees.", to: 3, opts: [
      { t: "stand", ok: true, why: "主語は、後ろの two tall pine trees です。複数なので s は付きません。「古い教会のそばに、背の高い松の木が 2 本立っている」です。" },
      { t: "stands", why: "すぐ前の church に合わせた形です。church は Beside の後ろの名詞なので、主語ではありません。" },
      { t: "standing", why: "ing の形だけでは、文の動詞になりません。" },
      { t: "do they stand", why: "場所が先頭に出たときは、do を使いません。they を入れると、主語も 2 つになります。" } ] },
    { type: "choice", q: "That part of the story my grandfather never told us. の意味はどれですか。", to: 4, opts: [
      { t: "話のその部分を、祖父は一度も私たちに話してくれなかった。", ok: true, why: "told us の「何を」が空いています。My grandfather never told us that part of the story. に戻ります。" },
      { t: "話のその部分は、祖父のことを一度も私たちに教えてくれなかった。", why: "先頭の名詞を主語にしています。動詞 told の前に、主語 my grandfather があります。" },
      { t: "祖父が話してくれた話の、その部分だけは聞きのがしていた。", why: "「聞きのがす」に当たる語はなく、never は told に付いています。祖父は、その部分を話していません。" },
      { t: "祖父が一度も話してくれなかったのは、話のほかの部分だった。", why: "That part は「その部分」です。ほかの部分のことは、書かれていません。" } ] },
    { type: "choice", q: "Cold as the water was, the children did not want to come out. の意味はどれですか。", to: 4, opts: [
      { t: "水は冷たかったが、子どもたちは上がりたがらなかった。", ok: true, why: "was の「どんなだ」が空いているので、先頭の Cold をそこへ戻します。Though the water was cold と同じ意味です。" },
      { t: "水が冷たかったので、子どもたちは上がりたがらなかった。", why: "as を「〜なので」と読んでいます。形容詞が as の前に出たら、ふつう「〜だけれども」です。冷たければ、上がりたくなるはずです。" },
      { t: "冷たい水がきらいな子どもたちは、上がりたがらなかった。", why: "「きらいな」に当たる語はありません。Cold は the water の様子を言う補語です。" },
      { t: "水と同じくらい体が冷えても、子どもたちは上がりたがらなかった。", why: "as cold as と読んでいます。as は 1 つだけで、体の話は出てきません。" } ] },
    { type: "choice", q: "Just as our legs grow weak when we do not walk, so a language grows weak when nobody speaks it. の意味はどれですか。", to: 5, opts: [
      { t: "歩かないと足が弱るのと同じように、ことばも、話す人がいないと弱っていく。", ok: true, why: "Just as と so が組になり、似た 2 つのことを並べています。2 つの when の節も、同じ形で並んでいます。" },
      { t: "歩かないと足が弱るので、ことばも、話す人がいないと弱っていく。", why: "so を「だから」と読んでいます。足が弱ることは、ことばが弱る原因ではありません。前の just as と組にします。" },
      { t: "歩かないで足が弱ったちょうどそのときに、ことばも、話す人がいなくなって弱った。", why: "just as を「ちょうど〜したときに」と読んでいます。同じ時に起きた 2 つの出来事でなく、いつも成り立つことを比べています。" },
      { t: "歩かないと足はとても弱るが、ことばは、話す人がいなくても弱らない。", why: "so は「同じように」で、違いを言う語ではありません。so weak（とても弱い）の so とも違います。" } ] },
    { type: "choice", q: "Though の後ろに省かれている語句はどれですか。 Though born in Canada, Emi speaks Japanese better than her parents.", to: 6, opts: [
      { t: "she was", ok: true, why: "主節の主語 Emi を she で受け、be 動詞を補います。Though she was born in Canada です。" },
      { t: "her parents were", why: "消える主語は、ふつう、主節の主語と同じです。her parents は than の後ろの語です。" },
      { t: "it was", why: "it is を補うのは、if possible のような決まった言い方です。生まれたのは人なので、合いません。" },
      { t: "she has", why: "born は「生まれた」という過去分詞で、be 動詞といっしょに使います。" } ] },
    { type: "choice", q: "My uncle seldom, if ever, talks about his work. の意味はどれですか。", to: 7, opts: [
      { t: "おじが仕事の話をすることは、あったとしても、めったにない。", ok: true, why: "if ever は if he ever does（たとえすることがあるとしても）を縮めた挿入です。seldom の「めったに〜ない」を強めています。" },
      { t: "おじは、いつか機会があれば、仕事の話をするつもりだ。", why: "if ever を「いつか〜なら」とだけ読み、seldom の否定を落としています。" },
      { t: "おじは、だれかにきかれたときだけ、ときどき仕事の話をする。", why: "「きかれたら」に当たる語はありません。seldom は「ときどき」より少ない、「めったに〜ない」です。" },
      { t: "おじが仕事の話をしなかったことは、これまでに一度もない。", why: "否定を 2 つにしています。否定の意味の語は seldom の 1 つだけです。" } ] },
    { type: "choice", q: "Mika's careful choice of words を、動詞に戻した文はどれですか。", to: 8, opts: [
      { t: "Mika chose her words carefully.", ok: true, why: "choice を choose に、careful を carefully に戻します。Mika's が「だれが」、of words が「何を」です。" },
      { t: "Mika's words were careful.", why: "careful が説明しているのは choice です。注意深かったのは、言葉でなく、選び方です。" },
      { t: "Someone chose Mika carefully.", why: "'s の付いた Mika は、ここでは選ぶ側です。選ばれたのは、of の後ろの words です。" },
      { t: "Mika was careful not to choose words.", why: "否定の語はありません。careful は「注意深く」と、選び方を説明しています。" } ] }
  ],

  kyote: [
    { id: "aoifune", title: "青い舟の話", min: 10,
      lead: [
        "令和 6〜8 年度の共通テストの英語リーディングに、文法だけを聞く問はありませんでした。ここでも、語順の動いた文を読み、話の内容を答えます。",
        "Your English club is going to act out a short story. Read the story to learn what each person does and when.",
        "**The Blue Boat**",
        "Every August I visit my grandmother on a small island. Behind her house is an old shed where she keeps her tools, and among the tools lies a little blue boat. “It belongs to Teo,” she told me on my first evening there, “a man who can't swim.” She said nothing more.",
        "Not until the storm came did I hear the rest. On the third night, so loud was the sea that neither of us could sleep. Grandma made tea and began to talk.",
        "Forty years before, Teo, the baker's son, had spent a whole winter building that boat. He was fifteen. Seldom did he go near the water, and the other boys laughed at him. Then, one evening in May, my grandfather went fishing alone and did not come back. There was a festival on the next island, and every other boat was there. Only Teo's was left, and he pushed it into the sea. Just before dark, he found my grandfather near some rocks, unable to start his engine. He tied the two boats together and turned for home.",
        "“So Teo saved Grandpa,” I said. “That's what the newspaper wrote,” said Grandma. “But halfway home, a big wave hit them, and one of the two fell into the sea. It was your grandfather who jumped in, and it was Teo that he pulled out.”",
        "In the morning the wind was gone, and at the gate stood an old man with a can of blue paint. Teo comes every summer, paints the boat, has a cup of tea, and goes home. Never since that night has he taken it out to sea. I asked him, “Did you save my grandfather, or did he save you?”",
        "Teo laughed. “Your grandfather asked me the same thing every year,” he said. “As long as we couldn't agree, we had to meet again.”" ],
      qs: [
        { type: "choice", q: "When did the writer learn what happened on that evening in May?", to: 2, opts: [
          { t: "On the third night of the visit", ok: true, why: "Not until the storm came did I hear the rest. は、I did not hear the rest until the storm came. に戻ります。海が荒れた 3 日目の夜に、はじめて残りの話を聞きました。" },
          { t: "On the first evening of the visit", why: "最初の晩に聞いたのは、舟の持ち主が泳げない人だということだけです。She said nothing more. とあります。" },
          { t: "On the morning after the storm", why: "嵐の次の朝は、Teo に会ったときです。5 月の晩の話は、その前の夜に祖母から聞いています。" },
          { t: "On the day the newspaper came out", why: "新聞が書いたのは、40 年前の出来事のころです。書き手が新聞を読んだとは書かれていません。" } ] },
        { type: "choice", q: "Choose four of the five events and put them in the order they happened.\n① Someone fell into the sea.\n② The grandfather's engine stopped working.\n③ Teo built a boat.\n④ Teo went out to sea to go fishing.\n⑤ Two boats were tied together.", to: 2, opts: [
          { t: "③ → ② → ⑤ → ①", ok: true, why: "冬に舟を作り、5 月に祖父のエンジンが動かなくなり、見つけた Teo が 2 そうをつなぎ、帰る途中で 1 人が海に落ちました。" },
          { t: "② → ③ → ⑤ → ①", why: "舟ができたのは、祖父が帰らなかった 5 月の晩より前です。had spent a whole winter とあります。" },
          { t: "③ → ② → ① → ⑤", why: "halfway home（帰る途中）に波が来ました。舟をつないだのは、帰り始める前です。" },
          { t: "③ → ② → ⑤ → ④", why: "④ は起きていません。Teo が海に出たのは祖父をさがすためです。Never since that night has he taken it out to sea. なので、その後も出ていません。" },
          { t: "④ → ③ → ② → ⑤", why: "④ は起きていません。Seldom did he go near the water. は「水のそばには、めったに行かなかった」です。" } ] },
        { type: "choice", q: "What happened on the way home?", to: 1, opts: [
          { t: "Teo fell into the sea, and the writer's grandfather pulled him out.", ok: true, why: "it was Teo that he pulled out は、he pulled out Teo に戻ります。he は、前の your grandfather です。飛びこんで引き上げたのが祖父、引き上げられたのが Teo です。" },
          { t: "The writer's grandfather fell into the sea, and Teo pulled him out.", why: "it was Teo that he pulled out の Teo を、引き上げた人と読んでいます。that の後ろに主語 he があるので、Teo は目的語です。" },
          { t: "Teo jumped into the sea to save the writer's grandfather.", why: "It was your grandfather who jumped in とあります。飛びこんだのは祖父です。" },
          { t: "The writer's grandfather jumped into the sea to save the blue boat.", why: "飛びこんだ人は合っています。助けたのは、舟でなく Teo です。" } ] },
        { type: "choice", q: "What does Teo mean by his last words?", to: 4, opts: [
          { t: "The question gave the two men a reason to see each other every year.", ok: true, why: "「意見が合わないうちは、また会わなければならなかった」と言っています。同じことを毎年きき合うのが、会う理由になっていました。" },
          { t: "The two men stopped being friends because they could not agree about it.", why: "逆です。we had to meet again とあり、毎年会っていました。" },
          { t: "The writer's grandfather could not remember what had happened.", why: "忘れたとは書かれていません。asked me the same thing every year は、答えを決めないまま会い続けたという話です。" },
          { t: "The newspaper was right, so there was nothing to talk about.", why: "新聞は Teo が救ったと書きましたが、2 人は、どちらが救ったのかを毎年話していました。" } ] }
      ] },

    { id: "kaimono", title: "人が足を止める展示", min: 10,
      lead: [
        "Your class is going to show old things from your town at the school festival. You have to choose one thing to put by the door of your classroom. For ideas, you are reading a report by students in another town.",
        "**What Do Visitors Really Look At?**",
        "In the middle of our town museum stands its most famous treasure, a gold cup from a king. One Saturday in June, one hundred people visited the museum. We watched four objects all day, counted the visitors who stopped at each, and measured how long they stayed.",
        "Almost everyone stopped at the gold cup. Rarely, however, did anyone stay for long. People took a picture and walked on.",
        "It was not the cup but a small piece of paper in the corner that kept people the longest. It is a shopping list, written in 1931 by a mother of five. “Eggs, if cheap,” it says. “Soap. Blue thread. Nothing for me.” Visitors read it, called their friends, and read it again.",
        "The old bicycle did well, too. So low was the rope around it that children could touch the wheels, and their parents had to wait for them.",
        "The map was a surprise. Only when a guide stood next to it and asked, “Where is your house?” did people stop. When no guide was there, not one visitor did.",
        "What makes people stay, we believe, is not the price of an object but a person they can imagine behind it.",
        "**A comment from the museum**",
        "Thank you for your report. Let me add one thing. We think the list is very important, and the corner is the best place for it. Strong light makes old paper weak, and in no other part of the room is it so dark. (Ms. Hart)",
        "**Your notes: the place by our classroom door**",
        "The sun shines on it all day. All of us will be busy inside, so no one can stand there." ],
      table: { cap: "The four objects on that Saturday（この問題のために作った表）", head: ["Object", "Visitors who stopped", "Average time"],
        rows: [["Gold cup", "94", "12 seconds"], ["Shopping list", "41", "95 seconds"], ["Bicycle", "52", "70 seconds"], ["Map", "27", "40 seconds"]] },
      qs: [
        { type: "choice", q: "According to the report and the table, which is true about the gold cup?", to: 2, opts: [
          { t: "Many people stopped at it, but they soon walked away.", ok: true, why: "Rarely, however, did anyone stay for long. は「しかし、長くいる人は、めったにいなかった」です。表でも、94 人が止まり、平均は 12 秒だけです。" },
          { t: "Few people stopped at it, but they stayed for a long time.", why: "人数も時間も逆です。94 人は 4 つの中でいちばん多く、12 秒はいちばん短い時間です。" },
          { t: "People stayed at it longer than at the map.", why: "金の杯は 12 秒、地図は 40 秒です。止まった人の数と取り違えています。" },
          { t: "People often came back with their friends.", why: "友人を呼んで読み直したのは、買い物のメモの話です。" } ] },
        { type: "choice", q: "One opinion in the students' report is that ＿＿.", to: 7, opts: [
          { t: "people stay when they can picture someone behind an object", ok: true, why: "What makes people stay, we believe, is … とあります。we believe は挿入で、生徒たちの考えだという印です。" },
          { t: "a woman with five children wrote the shopping list", why: "本文にありますが、だれが書いたかという事実です。考えを述べた文ではありません。" },
          { t: "one hundred people visited the museum on a Saturday", why: "本文にありますが、数えた結果なので、事実です。" },
          { t: "a museum should buy more expensive objects", why: "そのような意見はありません。人を引き止めるのは、値段ではないと言っています。" } ] },
        { type: "choice", q: "A classmate wrote four notes about the report. Which one is wrong?", to: 6, opts: [
          { t: "The mother wanted eggs even if they cost a lot.", ok: true, why: "Eggs, if cheap は Eggs, if (they are) cheap です。「安ければ、卵」なので、高ければ買わないつもりでした。" },
          { t: "No object kept people longer than the shopping list.", why: "本文と合います。It was と that を外すと、紙切れ（買い物のメモ）が人をいちばん長く引き止めた、という文に戻ります。表でも、95 秒がいちばん長い時間です。" },
          { t: "The mother planned to buy nothing for herself.", why: "本文と合います。Nothing for me. は「私の物は、なし」です。" },
          { t: "Children could reach the wheels of the bicycle.", why: "本文と合います。The rope around it was so low that … に戻ります。" } ] },
        { type: "choice", q: "Which is the best thing to put by your classroom door?", to: 2, opts: [
          { t: "A metal lunch box with a picture that a schoolgirl cut into its lid", ok: true, why: "持ち主の女の子を思いえがけます。金属なので古い紙のように光で弱くならず、そばに立つ人も要りません。" },
          { t: "A letter that a boy wrote to his sister on thin paper in 1950", why: "書いた人は思いえがけます。しかし、ドアのそばは 1 日じゅう日が当たります。in no other part of the room is it so dark は「部屋の中で、これほど暗い所はほかにない」です。古い紙は強い光で弱くなるので、博物館はメモをいちばん暗い所に置いています。" },
          { t: "A large map of every house in the town in 1920", why: "Only when a guide stood next to it … did people stop. は「案内の人がそばに立ったときだけ、人は止まった」です。ドアのそばには、だれも立てません。" },
          { t: "The most expensive silver cup in the town", why: "値段の高い杯は、すぐに通りすぎられました。人を引き止めるのは値段ではない、というのが報告の考えです。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、語順の動いた文を手がかりに、合う内容を選びます。二次の和訳では、戻した文の意味を、自分の訳で見せます。倒置や強調は、「〜してはじめて」「…なのは〜だ」のように、目立たせた所が伝わる訳にします。省かれた語と、同格の「〜という」は、読み手にわかるように補います。下の小問で練習してから、下の題に進んでください。どれも下線部の和訳です。「冬を越す技」では Not until の倒置とコンマの挿入、「真ん中の青い点」では so の付いた補語が前に出る倒置とコンマの同格、「舞台の袖で待つ人」では否定の付いた目的語が前に出る倒置と、has not の後ろの省略、「軽くなれない円柱」では It is 〜 that の強調が、読み取りの決め手になります。",
    ids: ["fuyu", "chizu", "sode", "kiro"],
    bridge: [
      { type: "choice", q: "正しい訳はどれですか。 It is not what a family album shows but what it leaves out that tells us who kept it, and for whom.（leave out：入れずにおく）", to: 1, opts: [
        { t: "家族のアルバムを、だれが、だれのために作っていたのかを教えてくれるのは、そこにある写真でなく、そこに入れられなかったもののほうだ。", ok: true, why: "It is と that を外すと、not A but B の全体が tells us の主語だとわかります。強調構文です。for whom の後ろには、he or she kept it（その人が作っていた）が省かれています。" },
        { t: "家族のアルバムを、だれが、だれのために作っていたのかを教えてくれるのは、そこに入れられなかったものでなく、そこにある写真のほうだ。", why: "not A but B の A と B が逆です。打ち消されているのは what … shows のほうです。" },
        { t: "家族のアルバムを、だれが、だれのために作っていたのかは、そこにある写真を見ても、そこに入れられなかったものを考えても、わからない。", why: "not A but B を「A でも B でもない」と読んでいます。but の後ろの what it leaves out は、教えてくれるものです。" },
        { t: "家族のアルバムに入れられなかったものは、だれが、だれのためにそれを作っていたのかを知っている人にしか、見せてもらえない。", why: "tells us の主語は what it leaves out です。「知っている人にしか」に当たる語はありません。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 When told that the valley would soon lie under water, she stayed calm, as did her whole village; harder to explain is her refusal, even years later, to speak of that day.（calm：落ち着いた）", to: 4, opts: [
        { t: "谷がまもなく水の底に沈むと告げられたとき、彼女は、村じゅうの人と同じように落ち着いていた。それより説明しにくいのは、何年たっても、彼女がその日のことを話そうとしなかったことだ。", ok: true, why: "3 か所を戻します。When (she was) told は「告げられたとき」、as did her whole village は as her whole village did で「村じゅうの人と同じように」です。最後は Her refusal … to speak of that day is harder to explain. に戻り、refusal は refuse（ことわる）なので「話そうとしなかったこと」となります。" },
        { t: "谷がまもなく水の底に沈むと告げられたとき、彼女は落ち着いていたが、村じゅうの人はそうではなかった。それより説明しにくいのは、何年たっても、彼女がその日のことを話そうとしなかったことだ。", why: "as は「〜と同じように」です。did は stayed calm の代わりなので、村の人も落ち着いていました。" },
        { t: "谷がまもなく水の底に沈むと村の人に告げたとき、彼女は、村じゅうの人と同じように落ち着いていた。それより説明しにくいのは、何年たっても、彼女がその日のことを話そうとしなかったことだ。", why: "When の後ろに省かれているのは she was です。told は過去分詞で、彼女は告げられた側です。" },
        { t: "谷がまもなく水の底に沈むと告げられたとき、彼女は、村じゅうの人と同じように落ち着いていた。それより難しいのは、何年もたってから、その日のことを彼女に説明することだ。", why: "harder to explain は補語で、主語は is の後ろの her refusal です。説明しにくいのは、彼女が話そうとしなかったことです。" } ] },
      { type: "choice", q: "省かれた語を戻して、正しい訳を選びなさい。 Some of the neighbors thought him proud, others merely shy; few, if any, guessed that he was losing his hearing.", to: 6, opts: [
        { t: "近所には、彼を高慢だと思う人もいれば、ただ内気なだけだと思う人もいた。耳が聞こえなくなってきているのだと気づいた人は、いたとしても、ごくわずかだった。", ok: true, why: "others (thought him) merely shy と戻します。few の後ろは neighbors で、if any は if there were any（たとえいたとしても）です。" },
        { t: "近所には、彼を高慢だと思う人もいれば、本人が内気なだけの人もいた。耳が聞こえなくなってきているのだと気づいた人は、いたとしても、ごくわずかだった。", why: "others の後ろに were を補っています。Some … と並ぶので、写すのは thought him です。内気だと思われたのは彼です。" },
        { t: "近所には、彼を高慢だと思う人もいれば、ただ内気なだけだと思う人もいた。もしだれかがいれば、耳が聞こえなくなってきているのだと、少しは気づいてくれただろう。", why: "if any を、仮定の節として読んでいます。主節に would はありません。few は「ほとんどいない」です。" },
        { t: "近所には、彼を高慢だと思う人もいれば、ただ内気なだけだと思う人もいた。何人かは、耳が聞こえなくなってきているのだと、早くから気づいていた。", why: "few を a few と読んでいます。a がないので「ほとんどいない」で、if any がその少なさを強めています。" } ] },
      { type: "choice", q: "名詞を動詞に戻して、正しい訳を選びなさい。 The old man's silent acceptance of help he did not need was, I came to see, a form of kindness toward those who offered it.", to: 8, opts: [
        { t: "老人が、要りもしない手助けを黙って受けていたのは、手助けを申し出た人たちへの、一種の思いやりだったのだと、私はやがて気づいた。", ok: true, why: "acceptance を accept に戻すと、The old man silently accepted help です。he did not need は help の説明、I came to see は挿入です。it は help を受けています。" },
        { t: "老人が、要りもしない手助けを黙って受けていたのを、私は見に行ったのだが、それは、手助けを申し出た人たちへの、一種の思いやりだった。", why: "came to see は「見に来た」でなく、「わかるようになった」です。コンマにはさまれた割り込みなので、外して骨組みを読みます。" },
        { t: "老人が、自分に必要な手助けを黙って断っていたのは、手助けを申し出た人たちへの、一種の思いやりだったのだと、私はやがて気づいた。", why: "acceptance は「受け入れること」です。断る意味はなく、not が付いているのは need のほうです。" },
        { t: "老人が、要りもしない手助けを黙って受けていたのは、それを申し出た人たちの、一種の思いやりのおかげだったのだと、私はやがて気づいた。", why: "toward those は「その人たちに対する」です。思いやりを見せたのは老人のほうです。" } ] },
      { type: "choice", q: "「彼が黙っていたわけを私が知ったのは、ずっと後になってからのことだった。」を表す正しい英文はどれですか。", to: 1, opts: [
        { t: "It was not until much later that I learned why he had kept silent.", ok: true, why: "I did not learn why … until much later. を、It was not until … that の形にしています。「ずっと後になってはじめて知った」です。" },
        { t: "It was until much later that I learned why he had kept silent.", why: "not がありません。until は「〜まで（ずっと）」なので、「知る」という 1 度のことには合いません。" },
        { t: "Not until much later I learned why he had kept silent.", why: "not until の語句が先頭に出たら、主節は did I learn の順になります。" },
        { t: "It was not until much later that I did not learn why he had kept silent.", why: "not は until の前にもうあります。that の後ろにも付けると、否定が重なります。" } ] }
    ]
  },

  miss: [
    ["It is … that を見ると、いつも強調構文だと思う", "It is と that を外して、文になるかを試します。形容詞が余れば、ふつう形式主語です。It が前の物を指していることもあります。", 1],
    ["It was Mika that he helped. を「助けたのはミカだ」と、ミカが助けた話に取る", "that の後ろに主語 he があるので、Mika は目的語です。もとの場所に戻し、He helped Mika. と読みます。「彼が助けたのは、ミカだった」です。", 1],
    ["Never I have seen … と、否定の語を前に出すだけにする", "否定の語が先頭に出たら、助動詞も主語の前に出します。Never have I seen … です。一般の動詞だけなら do、does、did を足します。", 2],
    ["Behind the house are two trees. の主語を the house にする", "the house は、behind が連れている名詞です。主語は動詞の後ろの two trees で、are もそれに合っています。", 3],
    ["That story I know well. を「その話は私を知っている」と読む", "名詞の後ろに別の「主語＋動詞」があり、「何を」が空いていれば、先頭の名詞は目的語です。", 4],
    ["“I don't like it.” に So do I. と答える", "前の文が否定なら Neither do I. です。so は、肯定の文に続けます。", 5],
    ["Ken ordered coffee, and Emi tea. を「ケンはコーヒーとエミの紅茶を注文した」と訳す", "動詞のない所には、並んでいる前の文の動詞を写します。Emi (ordered) tea です。", 6],
    ["the doctor's description of the man を「その男の医者の説明」と訳す", "description を describe に戻し、だれが何をしたかを決めます。「医者が、その男がどんな人かを話したこと」です。", 8]
  ]
});
}
