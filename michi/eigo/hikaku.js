/* 英語 比較。英文、設問、解説はすべて自作。語法の確かめは review/michi-eigo-hikaku.md */
{
const { make, seg } = FIGS.kit;

/* 2 つの文を重ね、同じ語を消し、残った語を than で後ろにつなぐまで。もとの文が違っても、でき上がりは同じになる */
FIGS.hikakukasane = host => {
  const TOP = ["I", "know", "Ann", "well"], EX = { s: { low: ["Bob", "knows", "Ann", "well"], keep: 0 }, o: { low: ["I", "know", "Bob", "well"], keep: 2 } };
  const cl = v => Math.max(0, Math.min(1, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k), stage = t => t < .5 ? 0 : t < 1.5 ? 1 : t < 3 ? 2 : 3;
  return make(host, { id: "hikakukasane", label: "2 つの英文を重ね、同じ語を消して、than でつなぐまでの動き", h: 176, state: { ex: "s", t: 0 },
    controls: [
      { type: "choice", id: "ex", label: "下の文", options: [["s", "Bob knows Ann well."], ["o", "I know Bob well."]] },
      { id: "t", label: "進める", min: 0, max: 3, step: .05, fmt: v => ["もとの 2 文", "同じ語を消した", "than でつなぐ", "1 つの文"][stage(v)] }],
    draw(x, w, h, st, c) {
      const E = EX[st.ex], base = x.font, PAD = 6, GAP = 4; let z = 17;
      const font = (n, b) => { x.font = (b ? "bold " : "") + base.replace(/^[^\d]*[\d.]+px/, n + "px"); }, W = s => { font(z, true); return x.measureText(s).width + PAD * 2; };
      const cols = () => TOP.map((s, i) => Math.max(W(s), W(E.low[i]), i === 3 ? W("better") : 0)), sum = () => cols().reduce((a, v) => a + v + GAP, 0);
      while (z > 10 && sum() + W("than") + GAP + W("Bob") > w - 8) z -= .5;
      const C = cols(), X0 = 4, H = z + 15, A = 40, B = 132, M = (A + B) / 2, at = C.map((_, i) => X0 + C.slice(0, i).reduce((a, v) => a + v + GAP, 0));
      const k1 = cl(st.t), k2 = ease(cl(st.t - 1)), k3 = cl(st.t - 2), side = ease(cl(k3 * 2)), rise = ease(cl(k3 * 2 - 1));
      const box = (s, bx, by, ww, on, a = 1) => { x.globalAlpha = a; x.beginPath(); x.roundRect(bx, by - H / 2, ww, H, 6); x.fillStyle = on ? c.redfill : c.paper; x.fill(); x.strokeStyle = on ? c.red : c.line; x.lineWidth = on ? 2 : 1.2; x.stroke(); font(z, on); x.fillStyle = c.ink; x.textAlign = "center"; x.fillText(s, bx + ww / 2, by + 1); x.globalAlpha = 1; };
      const note = (s, y) => { font(12); x.textAlign = "left"; x.fillStyle = c.sub; x.fillText(s, X0, y); };
      note(rise === 1 ? "1 つになった文" : "上の文", A - H / 2 - 10); note(k1 < 1 ? "下の文" : "下の文（線を引いた語が消える）", B + H / 2 + 13);
      TOP.forEach((s, i) => box(i === 3 && k2 >= .5 ? "better" : s, at[i], A, C[i], i === 3 && k2 >= .5));
      E.low.forEach((s, i) => { if (i === E.keep) return; box(s, at[i], B, C[i], false, 1 - .5 * k1); if (k1 > 0) seg(x, [at[i] + 3, B], [at[i] + 3 + (C[i] - 6) * k1, B], c.red, 1.8); });
      const T = W("than"), bw = W("Bob"), mid = Math.max(at[E.keep], X0 + T + GAP), end = X0 + C.reduce((a, v) => a + v + GAP, 0) + T + GAP;
      const bx = mix(mix(at[E.keep], mid, cl(k2 / .6)), end, side), by = mix(mix(B, M, k2), A, rise);
      if (k2 > .6) box("than", bx - T - GAP, by, T, true, cl((k2 - .6) / .4)); box("Bob", bx, by, mix(C[E.keep], bw, k2), true);
      x.font = base; x.textAlign = "left";
    },
    read(st) { const s = st.ex === "s", n = stage(st.t);
      return [s ? "上は「私はアンをよく知っている」、下は「ボブはアンをよく知っている」です。" : "上は「私はアンをよく知っている」、下は「私はボブをよく知っている」です。",
        s ? "違うのは主語だけです。Bob が残りました。" : "違うのは目的語だけです。Bob が残りました。",
        "well を better に変え、残った Bob の前に than を置きます。",
        s ? "I know Ann better than Bob. 「ボブがアンを知っているよりも、私のほうがアンをよく知っている」" : "I know Ann better than Bob. 「私は、ボブのことよりも、アンのことをよく知っている」"][n]; } });
};
FIG_TASKS.hikakukasane = ["2 つの例をどちらも最後まで進め、でき上がった文の形を比べる", "「同じ語を消した」で止め、残った Bob が、もとの文で主語と目的語のどちらだったかを見る"];

MICHI.add({
  sub: "eigo", id: "hikaku", name: "比較", course: "英文法", order: 70, need: ["bunkei", "kankei"],
  goal: "than や as の後ろで消えた語を戻して、何と何を比べているかをつかみ、否定と重なった比較の文も正しい向きで訳せるようになる。",

  lesson: [
    { name: "2 つの文を重ねる",
      body: [
        "トムもケンも背が高くて、トムのほうが高いとします。英語では Tom is taller than Ken. と言います。この文は、Tom is tall. と Ken is tall. の 2 つを重ね、同じ所を消したものです。",
        "than の後ろを文に戻すと、than Ken is となります。比べている性質の tall は、than の後ろではかならず消します。than Ken is tall とは言いません。is は、残しても消してもかまいません。",
        "一般動詞の文も同じです。Ann runs faster than Bob does. の does は、runs の代わりをしています。than Bob だけでも通じます。",
        "消えた語を戻すと、何と何を比べているかがわかります。I know Ann better than Bob. は、2 通りに読めます。better は well（よく）の、差を付けた形です。than Bob knows Ann なら「ボブがアンを知っているよりも」、than I know Bob なら「私がボブを知っているよりも」です。どちらかは、前後の話で決めます。",
        "比べる相手は、人や物だけではありません。This street is quieter than it was ten years ago. は「この通りは、10 年前よりも静かだ」です。同じ通りの、今と 10 年前を比べています。it was を消して than ten years ago とも言います。",
        "消えた語を戻す手順です。**手順 1** than の後ろに残っている語が、主語、目的語、時、場所のどれに当たるかを決める。**手順 2** 足りない主語と動詞を、前の文から写す。**手順 3** 比べている性質（tall や quiet）は、英文には書かずに、意味の中で補う。" ],
      fig: "hikakukasane",
      ex: { q: "than の後ろを、主語と動詞のある形に戻してから、日本語にしなさい。 My grandmother gets up earlier in summer than in winter.",
        steps: [
          ["残っているのは in winter", "時を表す語です。前の文の in summer と並ぶので、夏と冬を比べています。"],
          ["than she gets up in winter", "足りない主語と動詞を、前の文から写します。My grandmother は she にします。"],
          ["「早く」は意味の中で補う", "「冬に起きるよりも、夏に起きるほうが早い」となります。than の後ろに early は書きません。"] ],
        a: "than she gets up in winter「祖母は、冬よりも夏のほうが早く起きる」（gets up の代わりに does を使い、than she does in winter としてもよい）" },
      check: { type: "choice", q: "He spends more time with his dog than his wife does. の意味はどれですか。", to: 0, opts: [
        { t: "彼が犬と過ごす時間は、妻が犬と過ごす時間よりも長い。", ok: true, why: "does は spends の代わりです。than his wife spends time with his dog と戻せます。his wife は主語なので、比べているのは「彼」と「妻」です。" },
        { t: "彼が犬と過ごす時間は、彼が妻と過ごす時間よりも長い。", why: "than he does with his wife と読んでいます。his wife の後ろに does があるので、his wife は主語です。" },
        { t: "妻が犬と過ごす時間は、彼が犬と過ごす時間よりも長い。", why: "長いのは、than の前にいる He のほうです。" },
        { t: "彼が犬と過ごす時間は、妻が彼と過ごす時間よりも長い。", why: "消えた語は、前の文の同じ場所から写します。前の文にあるのは with his dog なので、「彼と」にはなりません。" } ] } },

    { name: "as 〜 as で「同じくらい」",
      body: [
        "程度が同じことは as 〜 as で表します。This box is as heavy as that one. は「この箱は、あの箱と同じくらい重い」です。1 つ目の as が「同じくらい」、2 つ目の as が「〜と比べて」に当たります。2 つ目の as の後ろは、than の後ろと同じように、消えた語を戻して読みます。as that one is となります。",
        "2 つの as の間には、er や more の付かない、もとの形を置きます。これを**原級**といいます。",
        "数や量を比べるときは、名詞まで間に入れます。I have as many books as my brother. は「兄と同じくらい多くの本を持っている」です。as many as books とは並べません。",
        "「2 倍」「3 倍」「半分」は、1 つ目の as の前に置きます。This room is twice as large as mine.（私の部屋の 2 倍の広さだ）、three times as large as mine（3 倍）、half as large as mine（半分）です。「同じくらい」というまとまりの前に「何倍か」を付ける、と考えると順番を忘れません。almost（ほとんど）や just（ちょうど）も同じ場所です。",
        "否定の This box is not as heavy as that one. は「この箱は、あの箱ほど重くない」です。not は「同じ程度に届いていない」と言っています。あの箱のほうが重いのです。「同じくらい重くない」と訳すと、2 つとも軽いという話に変わってしまいます。not so heavy as という形もあります。",
        "Come as early as you can. は「できるだけ早く来てください」です。as early as possible とも言います。" ],
      ex: { q: "「この川は、あの川の 3 倍の長さだ」を英語にしなさい。",
        steps: [
          ["This river is long. ／ That river is long.", "比べる 2 つの文を考えます。"],
          ["This river is as long as that one.", "まず「同じくらい長い」を作ります。river のくり返しを避けて one にします。"],
          ["This river is three times as long as that one.", "1 つ目の as の前に three times を置きます。"] ],
        a: "This river is three times as long as that one." },
      check: { type: "choice", q: "「彼は、私の 2 倍の本を持っている」を表す正しい英文はどれですか。", to: 1, opts: [
        { t: "He has twice as many books as I do.", ok: true, why: "as many books as I do（私と同じ数の本）の前に、twice を置いています。do は have の代わりです。" },
        { t: "He has as twice many books as I do.", why: "twice は、1 つ目の as の前に置きます。as と many の間には入りません。" },
        { t: "He has twice as books many as I do.", why: "many は books のすぐ前に置きます。as many books をひとまとまりにします。" },
        { t: "He has books twice many as I do.", why: "1 つ目の as がなく、「同じくらい」の形になっていません。" } ] } },

    { name: "比較級と、差の表し方",
      body: [
        "程度に差があるときは、**比較級**と than を使います。短い語には er を付け（tall → taller、big → bigger、easy → easier）、長い語には more を前に置きます（beautiful → more beautiful）。good と well は better、bad は worse、many と much は more、little は less です。more taller と 2 つ重ねることはしません。",
        "「〜ほど…でない」と、程度の低いほうを主語にするときは less も使えます。This question is less difficult than the last one. は「この問題は、前の問題ほど難しくない」です。",
        "than の後ろに、文が続くこともあります。The test was easier than I expected. は「試験は、思っていたより易しかった」です。「どのくらい易しいと」思ったのかに当たる所が、I expected の後ろで消えています。than usual（いつもより）、than before（前より）は、短い決まった形です。",
        "差の大きさは、比較級のすぐ前に置きます。much、far、a lot なら「ずっと」、a little、a bit なら「少し」です。much heavier（ずっと重い）となります。very は、比較級の前には置けません。even heavier は「（それも重いが）さらに重い」です。",
        "数字の差も同じ場所に置きます。Ken is three years older than Ann. は「ケンはアンより 3 歳年上だ」です。by を使って後ろに回し、Ken is older than Ann by three years. とも言えます。",
        "「ずっと多くの〜」は、数えられない名詞なら much more water、数えられる名詞なら many more books です。",
        "「私より」は、than I am と動詞まで書けます。than me も、ふだんの英語でよく使います。" ],
      ex: { q: "「この道は、あの道より 2 キロ長い」を英語にしなさい。",
        steps: [
          ["This road is longer than that one.", "まず、差の大きさのない文を作ります。long は短い語なので longer です。"],
          ["This road is two kilometers longer than that one.", "差の 2 キロを、比較級のすぐ前に置きます。"],
          ["This road is longer than that one by two kilometers.", "by を使えば、差を後ろに回せます。"] ],
        a: "This road is two kilometers longer than that one. または This road is longer than that one by two kilometers." },
      check: { type: "choice", q: "（　）に入れることができない語はどれですか。 This bag is (　) heavier than mine.", to: 2, opts: [
        { t: "very", ok: true, why: "very は heavy のような原級に付ける語です。比較級の前には置けません。「ずっと重い」は much heavier や far heavier とします。" },
        { t: "much", why: "much heavier で「ずっと重い」です。入れることができます。" },
        { t: "even", why: "even heavier で「（私のも重いが）さらに重い」です。入れることができます。" },
        { t: "slightly", why: "slightly は「わずかに」です。slightly heavier と、差の小ささを表せます。" } ] } },

    { name: "比べる相手をそろえる",
      body: [
        "日本語では「大阪の人口は京都より多い」と言えます。英語でこのまま The population of Osaka is larger than Kyoto. と書くと、「人口」と「京都という町」を比べる文になり、相手がそろいません。",
        "比べたいのは the population of Osaka と the population of Kyoto です。くり返しを避けて、2 つ目の the population を that に変えます。The population of Osaka is larger than that of Kyoto. となります。",
        "前の名詞が複数なら those です。The rooms in this hotel are larger than those in that hotel. の those は the rooms の代わりです。that や those は、of や in などの説明が後ろに続くときに使います。it や they は、後ろに of の説明を付けられないので、ここでは使えません。",
        "持ち主を比べるときは、My bag is heavier than yours. や Ann's hair is longer than her sister's. とします。yours は your bag、her sister's は her sister's hair です。",
        "数えられる名詞の「1 つ」を受けるときは one を使います。The new camera is smaller than the one I used before. は「新しいカメラは、前に使っていたのより小さい」です。",
        "場所や時を比べるときは、前置詞もそろえます。It is colder in Sapporo than in Tokyo. と書けば、2 つの場所の寒さを比べているとわかります。動作を比べるときも、Learning to swim is easier than learning to ski. のように形をそろえます。",
        "書いた後で、than や as の前と後ろに、同じ種類のものが並んでいるかを確かめます。" ],
      ex: { q: "比べる相手がそろうように直しなさい。 The winters in my town are longer than Tokyo.",
        steps: [
          ["The winters in my town ／ Tokyo", "比べる 2 つを並べると、「冬」と「町」です。種類が違います。"],
          ["the winters in Tokyo", "比べたいのは「東京の冬」です。"],
          ["those in Tokyo", "くり返しになる the winters を、複数なので those に変えます。"] ],
        a: "The winters in my town are longer than those in Tokyo.「私の町の冬は、東京の冬より長い」" },
      check: { type: "word", q: "「この島の気候は、本土の気候より穏やかだ」 （　）に 1 語を入れなさい。ただし、climate は使わないこと。 The climate of this island is milder than (　) of the mainland.", ans: ["that"], to: 3,
        traps: [["those", "climate は単数なので、複数を受ける those は合いません。"], ["it", "it の後ろに、of the mainland という説明は付けられません。"], ["one", "one は、数えられる名詞の 1 つを受ける語です。「本土の気候」は 1 つに決まるので、the climate の代わりをする語を入れます。"], ["this", "前の名詞のくり返しを避けて、後ろに of の説明を付けるときは、this でなく、もう 1 つの語を使います。"]],
        after: "that は the climate の代わりです。than the climate of the mainland と戻して確かめます。" } },

    { name: "「いちばん〜」の言い方",
      body: [
        "3 つ以上の中で「いちばん〜」と言うときは、**最上級**を使います。短い語には est を付け、長い語には most を前に置き、ふつう the を付けます。Ken is the tallest of the five.（5 人の中でいちばん背が高い）のように、仲間の数や複数の名詞なら of、Ken is the tallest in his class.（クラスでいちばん）のように、場所や集まりなら in を使います。",
        "「最も〜な…の 1 つ」は one of the oldest temples と、名詞を複数にします。「2 番目に長い川」は the second longest river です。「とび抜けていちばん」と強めるときは by far the longest river とします。",
        "2 つのうちで「〜なほう」と言うときは、the ＋比較級です。This is the longer of the two roads. は「2 本の道のうち、こちらが長いほうだ」です。どちらを指すかが 1 つに決まるので、the が付きます。",
        "「いちばん」の意味は、最上級を使わなくても表せます。「ケンはクラスでいちばん背が高い」は、Ken is taller than any other student in his class.（ほかのどの生徒よりも高い）とも言えます。any other の後ろは単数の名詞です。other がないと、ケン自身も相手に入ってしまいます。",
        "否定の語を主語にする形もあります。No other student in the class is as tall as Ken. は「ケンほど背の高い生徒は、クラスにほかにいない」です。as tall as の所は taller than にもできます。どちらも、ふつう「ケンがいちばん高い」という意味で使います。",
        "Nothing is more important than sleep. は「睡眠より大切なものはない」、つまり「睡眠がいちばん大切だ」です。Nothing is as important as sleep. とも言えます。" ],
      ex: { q: "This clock tower is the oldest building in the town. を、(1) No other で始まる文と、(2) than any other を使う文に書きかえなさい。",
        steps: [
          ["(1) No other building in the town is", "「町のほかのどの建物も〜ない」と始めます。No other の後ろは単数の名詞です。"],
          ["(1) as old as this clock tower", "「この時計台ほど古くは」と続けます。older than this clock tower でもかまいません。"],
          ["(2) This clock tower is older than any other building in the town.", "「町のほかのどの建物よりも古い」です。any other の後ろも単数です。"] ],
        a: "(1) No other building in the town is as old as this clock tower.　(2) This clock tower is older than any other building in the town.「この時計台は、町でいちばん古い建物だ」" },
      check: { type: "choice", q: "No other student in the club practices as hard as Mika. と、ほぼ同じ意味の文はどれですか。", to: 4, opts: [
        { t: "Mika practices the hardest of all the students in the club.", ok: true, why: "「ミカほど熱心に練習する部員は、ほかにいない」なので、ミカがいちばん熱心です。" },
        { t: "Mika does not practice as hard as the other students in the club.", why: "「ミカは、ほかの部員ほど熱心に練習しない」となり、向きが逆です。否定が付いているのは、ほかの部員のほうです。" },
        { t: "All the students in the club practice as hard as Mika.", why: "「全員がミカと同じくらい熱心だ」となります。No other の否定が消えています。" },
        { t: "Mika is the only student in the club who practices.", why: "ほかの部員が練習しないとは言っていません。ミカと同じほど熱心ではない、と言っているだけです。" } ] } },

    { name: "the ＋比較級で「その分だけ」",
      body: [
        "The darker it got, the more stars we saw. は「暗くなるほど、多くの星が見えた」です。もとは It got darker.（暗くなった）と We saw more stars.（より多くの星が見えた）です。",
        "作り方は 2 段です。それぞれの比較級に the を付けて、文の先頭に出します。残りは、主語、動詞の順のまま置きます。前の the は「どれだけ〜か」、後ろの the は「その分だけ」を表します。訳は「〜すればするほど、…」です。",
        "先頭に出すときは、比較級だけを切り離さず、つながっている語もいっしょに動かします。We saw more stars. の more は stars に付くので、the more stars we saw です。It becomes more interesting. なら the more interesting it becomes とします。",
        "動詞や、言わなくてもわかる語は省けます。The sooner, the better. は「早ければ早いほどよい」です。",
        "「その分だけ」の the は、1 つだけでも使います。I like him all the more because he makes mistakes. は「彼は失敗をするので、その分いっそう好きだ」です。all は強めの語です。理由は because の文や、for his mistakes のような for のかたまりで示します。",
        "none を付けると、その分がまったくないことになります。I like him none the less for his mistakes. は「失敗をするからといって、好きな気持ちは少しも減らない」です。The bike was none the worse for the rain. は「自転車は、雨にぬれても少しも悪くなっていなかった」です。none the less は、「それでも」という意味のつなぐ語にもなります。このときは、ふつう nonetheless と 1 語で書きます。" ],
      ex: { q: "「長く話せば話すほど、彼の考えがわからなくなった」を、We talked longer. と We understood his idea less. をもとにして英語にしなさい。",
        steps: [
          ["The longer we talked,", "longer に the を付けて先頭に出します。残りは we talked の順のままです。"],
          ["the less we understood his idea.", "less も the を付けて先頭に出します。「わからなくなる」は「わかる程度が下がる」と考えます。"] ],
        a: "The longer we talked, the less we understood his idea." },
      check: { type: "choice", q: "「この本は、読めば読むほどおもしろくなる」を表す正しい英文はどれですか。", to: 5, opts: [
        { t: "The more I read this book, the more interesting it becomes.", ok: true, why: "I read this book more. と It becomes more interesting. がもとの文です。more interesting は、2 語をいっしょに先頭へ出します。" },
        { t: "The more I read this book, it becomes the more interesting.", why: "後ろの文でも、the ＋比較級を先頭に出します。" },
        { t: "I read this book the more, the more interesting it becomes.", why: "前の文でも、the more を先頭に出します。" },
        { t: "The more I read this book, the most interesting it becomes.", why: "後ろも比較級です。程度がだんだん変わる話なので、最上級の the most は使いません。" } ] } },

    { name: "no は「差がゼロ」",
      body: [
        "three years older の three years は、差の大きさでした。同じ場所に no を置くと、「差がゼロ」になります。The room was no bigger than a closet. は「部屋は、押し入れと比べて、大きい分がゼロだった」、つまり「押し入れくらいの大きさしかなかった」です。",
        "数の前でも同じです。He paid no more than five dollars. は、「5 ドルより多い分がゼロ」です。5 ドルを少ない額だと見ていて、「たった 5 ドルしか払わなかった」となります。only five dollars に近い言い方です。",
        "He has no less than five hundred stamps. は、「500 枚より少ない分がゼロ」です。500 枚を多いと見ていて、「500 枚も持っている」となります。数えられるものには no fewer than も使います。",
        "not は「差がゼロ」とは違い、more than five をそのまま打ち消します。not more than five は「5 より多くはない」、つまり「多くても 5」（at most five）です。4 でも 3 でもかまいません。not less than five は「少なくとも 5」（at least five）です。",
        "これは、学校で習う基本の分け方です。2 つを分けていない辞書もあります。実際の英文では、no more than が規則の中で「〜以下」という上限を表すことも、not more than が「ほんの〜」という気持ちで使われることもあります。数が少ないと言いたいのか、上限を言いたいのかを、前後から確かめます。" ],
      ex: { q: "2 つの文を日本語にしなさい。 (1) The whole trip was wonderful, and it cost me no more than twenty dollars. (2) To keep the boat safe, each person may bring not more than two bags.",
        steps: [
          ["(1) 差がゼロ。20 ドルを少ないと見ている", "「すばらしい旅行だったのに」という気持ちが、前の文から読み取れます。"],
          ["(1)「たった 20 ドルしか」", "no more than は「たった〜しか」と訳します。"],
          ["(2) more than two bags を not で打ち消す", "「2 つより多くは持ち込めない」という、上限の話です。1 つでもかまいません。"],
          ["(2)「多くても 2 つまで」", "not more than は「多くても〜」と訳します。"] ],
        a: "(1)「旅行はすべてがすばらしく、それでいて、たった 20 ドルしかかからなかった」　(2)「船の安全のため、1 人が持ち込めるかばんは、多くても 2 つまでだ」" },
      check: { type: "choice", q: "It is a very small village, but it has no less than twenty restaurants. で、書き手が伝えたいことはどれですか。", to: 6, opts: [
        { t: "店が 20 軒もあり、村の大きさのわりに多い。", ok: true, why: "no less than は「少ない分がゼロ」で、20 を多いと見ています。前の「とても小さい村だが」ともつながります。" },
        { t: "店が 20 軒しかなく、もっとあってもよい。", why: "「しか」と少なく見るのは no more than です。but の前後のつながりとも合いません。" },
        { t: "店は 20 軒より少なく、小さい村に見合っている。", why: "no を落として、less than twenty だけを読んでいます。" },
        { t: "店が 20 軒あるかどうかは、よくわからない。", why: "no less than は、数の多さを強調する言い方です。確かでないという意味はありません。" } ] } },

    { name: "no more A than B と no less A than B",
      body: [
        "He is no more a cook than I am. と、歌手の「私」が言ったとします。「差がゼロ」で読むと、「彼が料理人である度合いは、私が料理人である度合いと同じだ」となります。「私」は歌手なので、その度合いはゼロです。すると、彼の度合いもゼロになります。「私が料理人でないのと同じで、彼も料理人ではない」という意味です。",
        "この形では、ふつう than の後ろに、そうでないことがはっきりしているものを置きます。言いたいのは前の文の否定で、than の後ろは、そのためのたとえです。",
        "than の後ろには not がありません。それでも、日本語では「〜でないのと同じで」と否定で訳します。I can no more sing than a fish can. は「魚が歌えないのと同じで、私は歌えない」です。「魚が歌えるのと同じように」と肯定で訳すと、逆の話になります。no more を not … any more に分けて、I cannot sing any more than a fish can. とも言います。",
        "no less A than B は、差がゼロなのは同じですが、than の後ろに、そうであることがはっきりしているものを置きます。Sleep is no less important than food. は「食べ物が大切なのと同じように、睡眠も大切だ」「睡眠は食べ物に劣らず大切だ」です。こちらは、前も後ろも肯定で訳します。",
        "than の後ろが、はっきりと「そうでない」ものとは言えないときは、「差がない」とだけ読みます。This bag is no more expensive than that one. は、ふつう「このかばんは、あのかばんより高いわけではない」です。" ],
      ex: { q: "日本語にしなさい。 Buying running shoes no more makes you a runner than buying a pen makes you a writer.",
        steps: [
          ["buying a pen makes you a writer", "than の後ろは「ペンを買えば作家になれる」という内容です。そんなことがないのは、はっきりしています。"],
          ["「ペンを買っても作家になれないのと同じで」", "はっきりと「そうでない」ものなので、not がなくても否定で訳します。"],
          ["「走るための靴を買っても、走る人にはなれない」", "差がゼロなので、前の文も否定になります。これが言いたいことです。"] ],
        a: "「ペンを買っても作家になれないのと同じで、ランニングシューズを買っても、それだけでランナーになれるわけではない」" },
      check: { type: "choice", q: "My dog can no more read a map than a chair can. の意味はどれですか。", to: 7, opts: [
        { t: "いすに地図が読めないのと同じで、私の犬にも地図は読めない。", ok: true, why: "than a chair can (read a map) と戻します。いすが地図を読めないのは、はっきりしています。差がゼロなので、犬も読めません。" },
        { t: "いすに地図が読めるのと同じように、私の犬にも地図が読める。", why: "than の後ろに not がないので、肯定のまま訳しています。この形では、than の後ろも否定で訳します。" },
        { t: "私の犬にも地図は読めるが、いすほどうまくは読めない。", why: "not as … as のように読んでいます。no は「差がゼロ」なので、程度の違いを言う文ではありません。" },
        { t: "私の犬は、いすよりも、地図を読むのがうまい。", why: "no を落として、more … than だけを読んでいます。" } ] } },

    { name: "否定と比較が重なった文",
      body: [
        "I have never been happier. を「幸せだったことはない」と訳すと、逆になります。happier の後ろに than I am now（今よりも）が消えています。「今より幸せだったことはない」、つまり「今がいちばん幸せだ」です。",
        "The weather couldn't be better. も、後ろに than it is now が消えています。「今よりよくなることは、ありえない」ので、「最高の天気だ」です。The weather couldn't be worse. なら「最悪の天気だ」となります。",
        "読む手順です。**手順 1** than の後ろを戻す。消えていれば「今より」「これより」を補う。**手順 2**「〜より…なことはない」と、否定のまま訳す。**手順 3**「〜がいちばん…だ」と、肯定の最上級に言いかえて、向きを確かめる。",
        "否定の文の後ろに let alone や much less を付けると、「…はなおさら〜ない」となります。He can't boil an egg, let alone cook dinner. は「彼は卵もゆでられない。夕食を作るなど、なおさら無理だ」です。後ろには、前よりもっとありえないことを置きます。",
        "向きを読み違えやすい形が、もう 2 つあります。1 つの人や物について、A と B のどちらがよく当てはまるかを言う less A than B と not so much A as B で、どちらも「A というよりも、むしろ B」です。He was less angry than sad. は「怒っているというよりも、悲しんでいた」です。言いたいのは、後ろの B です。" ],
      ex: { q: "手順にそって、日本語にしなさい。 I have never seen a quieter town than this one.",
        steps: [
          ["than this one", "one は town です。「この町より」とわかります。"],
          ["「この町より静かな町を、見たことがない」", "否定のまま訳します。never は「一度も〜ない」です。"],
          ["「この町は、今まで見た中でいちばん静かだ」", "肯定の最上級に言いかえます。静かなのは this one のほうです。"] ],
        a: "「この町ほど静かな町は、見たことがない」「この町は、私が今まで見た中でいちばん静かな町だ」" },
      check: { type: "choice", q: "友人に新しい仕事のことを聞かれて、Things couldn't be better. と答えました。伝えたいことはどれですか。", to: 8, opts: [
        { t: "最高にうまくいっている。", ok: true, why: "than they are now が消えています。「今よりよくなることはありえない」ので、今が最高です。" },
        { t: "あまりうまくいっていない。", why: "couldn't と better を「よくなれなかった」とつないだ読みです。「今より」を補うと、向きがわかります。" },
        { t: "これから、もっとよくなるだろう。", why: "couldn't be better は「もっとよくなることはありえない」です。今が、いちばん上だと言っています。" },
        { t: "前の仕事のほうがよかった。", why: "比べる相手は「今の状態」です。前の仕事と比べる語は、文の中にありません。" } ] } }
  ],

  points: [
    ["比べる文は、2 つの文を重ねて、同じ所を消したもの。than と as の後ろに、消えた主語と動詞を戻す。", "読むときの最初の一手です。残った語が主語か目的語か、時か場所かを決めてから戻します。比べている性質の語は、英文には書きません。"],
    ["「同じくらい」は as ＋原級＋ as。倍数は 1 つ目の as の前。", "twice as many books as のように、名詞も as と as の間に入れます。not as 〜 as は「…ほど〜でない」で、差があるときに使います。"],
    ["差の大きさは比較級の前。much、far、a little、three years など。", "by three years と後ろにも回せます。very は原級に付ける語で、比較級の前には使えません。"],
    ["比べる相手をそろえる。くり返す名詞は、単数なら that、複数なら those。", "of や in の説明が続くときに使います。書いた後の見直しで、いちばん先に確かめます。持ち主を比べるときは yours や her sister's です。"],
    ["「いちばん」は、最上級のほかに、No other 〜 as … as、than any other ＋単数、Nothing is more … than でも表せる。", "3 つ以上の中の話で使います。2 つのうちの「〜なほう」は the ＋比較級＋ of the two です。"],
    ["the ＋比較級 〜, the ＋比較級 …は「〜すればするほど…」。the は「その分だけ」。", "比較級を先頭に出し、残りは主語、動詞の順に置きます。all the more は「その分いっそう」、none the less は「それでも少しも減らずに」です。"],
    ["no ＋比較級は「差がゼロ」。no more A than B は、A も B も否定。no less A than B は、A も B も肯定。", "than の後ろが、はっきりと「そうでない」ものなら、前後とも否定で訳します。数の前では、no more than は「たった〜」、no less than は「〜も」となります。"],
    ["否定と比較が重なったら、肯定の最上級に言いかえて、向きを確かめる。", "I have never been happier. や couldn't be better では、「今より」を補います。than の相手がどこにもなければ、消えていると考えます。"]
  ],

  basic: [
    { type: "choice", q: "The library is busier on Sundays than on Mondays. の than の後ろに、消えた語を戻した形はどれですか。", to: 0, opts: [
      { t: "than it is on Mondays", ok: true, why: "同じ図書館の、日曜日と月曜日を比べています。主語 The library は it にし、is を写します。busy は書きません。" },
      { t: "than Mondays are", why: "「月曜日が忙しい」という文になり、図書館と月曜日を比べることになります。on Mondays は時を表す語です。" },
      { t: "than they are on Mondays", why: "they に当たる複数の名詞がありません。主語は The library で、1 つです。" },
      { t: "than it is busy on Mondays", why: "比べている性質の busy は、than の後ろではかならず消します。" } ] },
    { type: "choice", q: "My bag is not as heavy as yours. から言えることはどれですか。", to: 1, opts: [
      { t: "あなたのかばんのほうが重い。", ok: true, why: "not as heavy as は「〜ほど重くない」です。私のかばんの重さは、あなたのかばんの重さに届いていません。" },
      { t: "私のかばんのほうが重い。", why: "届いていないのは、主語の My bag のほうです。" },
      { t: "2 つとも、同じくらい軽い。", why: "「同じくらい重くない」と読んだ答えです。not は、「同じくらい」という関係を打ち消しています。" },
      { t: "2 つの重さは、ちょうど同じだ。", why: "not を落として、as heavy as だけを読んでいます。" } ] },
    { type: "order", q: "「この塔は、あの木の 3 倍の高さだ」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 1,
      items: ["This tower is", "three times", "as", "tall", "as that tree."],
      why: "This tower is three times as tall as that tree. 「同じくらいの高さ」の as tall as の前に、three times を置きます。as three times tall とは並べません。" },
    { type: "choice", q: "The hill was steeper than it looked. の意味はどれですか。steep は「（坂が）急だ」です。", to: 2, opts: [
      { t: "その丘は、見た目よりも急だった。", ok: true, why: "than it looked は「（どのくらい急に）見えたか」で、実際の急さと見た目の急さを比べています。上なのは、実際のほうです。" },
      { t: "その丘は、見た目ほど急でなかった。", why: "steeper の付いた The hill was のほうが、程度が上です。向きが逆です。" },
      { t: "その丘は、見れば見るほど急だった。", why: "「〜すればするほど」は、the ＋比較級を 2 つ並べた形で表します。" },
      { t: "その丘は、見たことがないほど急だった。", why: "than it looked の looked は「〜に見えた」です。「見たことがない」という意味はありません。" } ] },
    { type: "word", q: "「新しい橋は、古い橋より 20 メートル長い」 （　）に前置詞を 1 語で入れなさい。 The new bridge is longer than the old one (　) 20 meters.", ans: ["by"], to: 2,
      traps: [["for", "for 20 meters は「20 メートルの間」という距離です。差の大きさを表す前置詞を入れます。"], ["in", "in では、差の大きさを表せません。"], ["to", "to は、行き着く所を表します。差の大きさを表す前置詞を入れます。"], ["with", "with では、差の大きさを表せません。"], ["at", "at は、ある 1 点を示す前置詞です。差の大きさを表す前置詞を入れます。"]],
      after: "差の大きさを後ろに置くときは by を使います。The new bridge is 20 meters longer than the old one. と、比較級の前に置いても同じ意味です。" },
    { type: "choice", q: "「ゾウの耳は、馬の耳より大きい」を表す正しい英文はどれですか。", to: 3, opts: [
      { t: "The ears of an elephant are larger than those of a horse.", ok: true, why: "those は the ears の代わりです。耳と耳を比べています。" },
      { t: "The ears of an elephant are larger than a horse.", why: "「ゾウの耳は、1 頭の馬より大きい」となり、耳と馬の体を比べています。" },
      { t: "The ears of an elephant are larger than that of a horse.", why: "前の名詞は ears で、複数です。複数を受けるときは those にします。" },
      { t: "The ears of an elephant are larger than they of a horse.", why: "they の後ろには、of a horse という説明を付けられません。" } ] },
    { type: "choice", q: "「2 本の道のうち、こちらが短いほうだ」 （　）に入る語句はどれですか。 Of the two roads, this one is (　).", to: 4, opts: [
      { t: "the shorter", ok: true, why: "2 つのうちの「〜なほう」は、1 つに決まるので the ＋比較級です。the shorter road の road が省かれています。" },
      { t: "shorter than", why: "than の後ろに、比べる相手がありません。相手は、先頭の Of the two roads で示されています。" },
      { t: "the more short", why: "short は短い語なので、more を付けずに shorter とします。" },
      { t: "as short", why: "as 〜 as は「同じくらい」です。2 つ目の as もありません。" } ] },
    { type: "order", q: "「ミカは、チームのほかのどの選手よりも速く走る」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 4,
      items: ["Mika runs", "faster", "than", "any other", "player on the team."],
      why: "Mika runs faster than any other player on the team. any other の後ろは単数の名詞です。「ほかのどの選手よりも速い」ので、ミカがいちばん速いという意味になります。" },
    { type: "choice", q: "This is the oldest bridge in the city. と、ほぼ同じ意味の文はどれですか。", to: 4, opts: [
      { t: "No other bridge in the city is as old as this one.", ok: true, why: "「この橋ほど古い橋は、市内にほかにない」です。this one の one は bridge です。" },
      { t: "This bridge is older than another bridge in the city.", why: "another bridge は「別の 1 つの橋」です。1 つの橋より古いだけでは、いちばん古いとは言えません。any other bridge なら合います。" },
      { t: "This bridge is not as old as the other bridges in the city.", why: "not が付いているので、「この橋は、ほかの橋ほど古くない」となります。" },
      { t: "No other bridge in the city is newer than this one.", why: "「これより新しい橋はない」、つまり「この橋がいちばん新しい」という意味です。" } ] },
    { type: "order", q: "「長く歩くほど、かばんは重く感じられた」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 5,
      items: ["The longer", "we walked,", "the heavier", "our bags", "felt."],
      why: "The longer we walked, the heavier our bags felt. もとの文は We walked longer. と Our bags felt heavier. です。比較級に the を付けて先頭に出し、残りは主語、動詞の順に置きます。" },
    { type: "choice", q: "The new teacher was shy, but the students liked her all the more for it. の意味はどれですか。", to: 5, opts: [
      { t: "新しい先生は内気だったが、生徒たちは、だからこそいっそう先生を好きになった。", ok: true, why: "for it は「内気なことのために」です。all the more は「その分いっそう」なので、内気さが好きになる理由になっています。" },
      { t: "新しい先生は内気だったので、生徒たちは、前ほど先生を好きでなくなった。", why: "more なので、好きな気持ちは増えています。but があることとも合いません。" },
      { t: "新しい先生は内気だったが、生徒たちは全員、ほかの先生より先生が好きだった。", why: "all は the more を強める語で、「全員」ではありません。ほかの先生と比べる語も、文の中にありません。" },
      { t: "新しい先生は内気だったが、生徒たちは、それでも前と同じくらい先生が好きだった。", why: "「減らずに」なら none the less です。all the more では「いっそう」と増えています。" } ] },
    { type: "choice", q: "It is no more than ten minutes' walk to the sea, so we can go there before breakfast. の前半の意味はどれですか。", to: 6, opts: [
      { t: "海までは、歩いてほんの 10 分だ。", ok: true, why: "no more than は「10 分より多い分がゼロ」で、10 分を短いと見ています。「だから朝食の前に行ける」とつながります。" },
      { t: "海までは、歩いて 10 分より長くかかる。", why: "no を落として、more than だけを読んでいます。" },
      { t: "海までは、歩いて 10 分もかかる。", why: "「〜も」と多く見るのは no less than です。後ろの「だから朝食の前に行ける」とも合いません。" },
      { t: "海までは、歩いて 10 分ではとても着かない。", why: "no more は「より多い分がゼロ」です。10 分で足りないという意味にはなりません。" } ] },
    { type: "choice", q: "話し手は高校生です。My uncle is no more a doctor than I am. の意味はどれですか。", to: 7, opts: [
      { t: "私が医者でないのと同じで、おじは医者ではない。", ok: true, why: "than I am (a doctor) と戻します。高校生の「私」は医者でないので、差がゼロのおじも医者ではありません。" },
      { t: "私が医者であるのと同じで、おじは医者である。", why: "than I am を肯定のまま訳しています。話し手は高校生なので、医者ではありません。" },
      { t: "おじは医者だが、私ほどよい医者ではない。", why: "not as good a doctor as I am のように読んでいます。no more a doctor は、医者かどうかを言っています。" },
      { t: "おじは、もう私のかかりつけの医者ではない。", why: "no more を「もう〜ない」と読み、than I am を訳していません。than があるときは、比べる文として読みます。" } ] },
    { type: "choice", q: "I can't ride a bicycle, let alone a motorcycle. の意味はどれですか。", to: 8, opts: [
      { t: "私は自転車にも乗れない。まして、オートバイになど乗れるはずがない。", ok: true, why: "let alone は、否定の文の後ろに、もっとありえないものを足します。can't ride がどちらにもかかります。" },
      { t: "私は自転車には乗れないが、オートバイになら 1 人で乗れる。", why: "alone を「1 人で」と読んでいます。let alone で「まして〜ない」という 1 つの言い方です。" },
      { t: "私はオートバイには乗れないが、自転車になら乗れる。", why: "can't は、前の a bicycle にかかっています。自転車にも乗れません。" },
      { t: "私は自転車に乗れないので、オートバイだけに乗ることにしている。", why: "理由を表す語はありません。オートバイのほうが、もっとありえないこととして足されています。" } ] }
  ],

  kyote: [
    { id: "kutsu", title: "ぬれた靴を乾かす", min: 10,
      lead: [
        "You are on a school soccer team, and your shoes often get wet in the rain. You want to know how to dry them by the next morning. You are reading a report on the science club's web page.",
        "**Four Ways to Dry Wet Shoes**",
        "Our club tested four ways to dry shoes overnight. We used four pairs of the same shoes and put 200 grams of water into each pair. At 9:00 p.m., we filled one pair with old newspaper, put one pair in a box of dry rice, and set one pair in front of a fan. We did nothing to the last pair. Then we weighed the shoes twice to find out how much water was still in them. We changed the newspaper once, at midnight.",
        "**Comments from the members**",
        "**Ryo**: I didn't expect much from the newspaper, but in the first three hours, no other way took out as much water. It costs almost nothing, and it makes no noise. Just remember to change the paper once.",
        "**Hana**: The fan was slower at first, but it kept working while we slept. In the morning, the shoes in front of it had only half as much water as those with newspaper in them. The problem is the sound. My sister and I share a room, and she said she had never slept worse.",
        "**Ken**: I had high hopes for the rice, but the shoes in it were not much drier than the pair we did nothing to. We needed five kilograms of rice, too, and picking it out of the shoes couldn't have been less fun.",
        "**Ms. Lund, club teacher**: Good work! Remember, though, that you tested each way only once, on a dry night in May. On a rainy night in June, the numbers may be very different. The more often you test something, the more you can trust the result. Let's do it again next month." ],
      table: { cap: "Water left in each pair of shoes, in grams（この問題のために作った表）", head: ["Way", "9:00 p.m.", "Midnight", "7:00 a.m."],
        rows: [["Newspaper", "200", "110", "60"], ["Rice", "200", "140", "100"], ["Fan", "200", "130", "30"], ["Nothing", "200", "170", "120"]] },
      qs: [
        { type: "choice", q: "According to Ryo and the table, which is true about the shoes at midnight?", to: 4, opts: [
          { t: "The pair with newspaper had the least water in it.", ok: true, why: "no other way took out as much water は「これほど多くの水を取った方法は、ほかになかった」で、新聞紙がいちばんです。表の Midnight でも、110 g がいちばん少ない数です。" },
          { t: "The pair in front of the fan had the least water in it.", why: "扇風機がいちばん少なくなるのは、朝 7 時です。Hana は slower at first と書いています。" },
          { t: "The pair in the rice had more water in it than any other pair.", why: "米は 140 g です。いちばん多いのは、何もしなかった靴の 170 g です。" },
          { t: "The pair with newspaper was as wet as the pair in the rice.", why: "110 g と 140 g なので、同じではありません。" } ] },
        { type: "choice", q: "In the morning, the pair that the club did nothing to had ＿＿ the pair with newspaper in it.", to: 1, opts: [
          { t: "twice as much water as", ok: true, why: "7:00 a.m. の列は 120 g と 60 g です。120 は 60 の 2 倍なので、twice as much water as となります。" },
          { t: "half as much water as", why: "向きが逆です。主語は、何もしなかった靴です。半分なのは、新聞紙の靴のほうです。" },
          { t: "four times as much water as", why: "4 倍なのは、扇風機の靴の 30 g と比べたときです。" },
          { t: "no more water than", why: "no more than なら、差がないことになります。実際は 60 g も多く残っています。" } ] },
        { type: "choice", q: "What does Ms. Lund want to tell the members?", to: 5, opts: [
          { t: "They cannot be very sure after only one test.", ok: true, why: "The more often you test something, the more you can trust the result. は「何度も試すほど、結果を信用できる」です。1 度だけでは、まだ足りないと言っています。" },
          { t: "The more often they test shoes, the drier the shoes get.", why: "the more の文は本文にありますが、後ろは the more you can trust the result です。増えるのは、結果を信用できる度合いです。" },
          { t: "Shoes dry more quickly in June than in May.", why: "6 月の雨の夜には、数が大きく変わるかもしれないと言っています。速く乾くとは書かれていません。" },
          { t: "The numbers will be the same next month.", why: "the numbers may be very different とあります。逆です。" } ] },
        { type: "choice", q: "Your shoes got wet at practice this evening. You share a small room with your brother, who wakes up easily. Which is the best plan for tonight?", to: 2, opts: [
          { t: "Use newspaper, because it is quiet and leaves less water than rice.", ok: true, why: "弟（兄）を起こさないという条件で、扇風機が外れます。残りの中では、朝の水が新聞紙 60 g、米 100 g、何もしない 120 g なので、新聞紙がいちばん合います。" },
          { t: "Use a fan, because it leaves less water than any other way.", why: "理由は表と合っています。しかし、Hana の妹（姉）が she had never slept worse と言うほど音がするので、起きやすい人がいる部屋には合いません。" },
          { t: "Use rice, because it is quiet and leaves less water than newspaper.", why: "朝の水は、米が 100 g、新聞紙が 60 g です。少ないのは新聞紙です。" },
          { t: "Do nothing, because newspaper is no better than doing nothing.", why: "120 g と 60 g なので、新聞紙には大きな効果があります。Ken が「あまり変わらない」と言ったのは、米の話です。" } ] }
      ] },

    { id: "speech", title: "短いスピーチの下書き", min: 10,
      lead: [
        "You are writing an essay for your English class. Your teacher has read your first draft and written four comments. You are now making the essay better, using the comments and the results of your survey.",
        "**Shorter Speeches Are Better**",
        "On big days at our school, the principal, the guests, and the student president all give speeches. On Sports Day last year, one speech lasted longer than any of the races. I think that a speech at a school event should be no longer than three minutes. I have three reasons.",
        "First, we remember short speeches better. Last month, forty of my classmates listened to two speeches by the same speaker. The next day, I asked them what they remembered. The longer speech had more points in it, but they remembered **(1)** __more points__ from the shorter one.",
        "Second, short speeches are kinder to the listeners. On Sports Day we stand in the hot sun, and in winter we sit in a cold gym. The longer we have to listen, the more we think about cold water or warm blankets, and the less we hear. **(2)** ＿＿",
        "Third, short speeches are prepared with more care. **(3)** ＿＿ When you have only three minutes, you have to choose your best story and leave out all the others. My grandfather once gave a two-minute speech at a wedding. He spent a whole week on it, and people in my family still talk about it.",
        "To sum up, speakers at our school events should talk for three minutes or less. **(4)** __Long speeches are boring.__",
        "**Your teacher's comments**",
        "(1) How big was the difference? Use the table to make this clear.",
        "(2) This paragraph ends suddenly. Add a closing sentence.",
        "(3) Some readers may not agree with you here. Show that you know what they think, and then answer them.",
        "(4) This sounds too strong, and it does not cover your three reasons. Write a new sentence." ],
      table: { cap: "Results of your survey（この問題のために作った表）", head: ["Speech", "Length", "Points in the speech", "Points remembered the next day (average)"],
        rows: [["A", "3 minutes", "5", "4"], ["B", "12 minutes", "10", "2"]] },
      qs: [
        { type: "choice", q: "Based on comment (1), which is the best way to rewrite (1)?", to: 1, opts: [
          { t: "twice as many points", ok: true, why: "覚えていた数は、短いほうが 4、長いほうが 2 です。4 は 2 の 2 倍です。文の終わりに as from the longer one（長いほうから覚えた数と比べて）が消えています。前に The longer speech があるので、言わなくてもわかります。" },
          { t: "four times as many points", why: "4 倍になるのは、話の長さ（12 分と 3 分）です。覚えていた数の比ではありません。" },
          { t: "half as many points", why: "半分なのは、話の中にあった数（5 と 10）です。覚えていた数なら、短いほうが多くなります。" },
          { t: "no more points", why: "no more は「差がゼロ」です。4 と 2 で差があるので、表とも、短い話のほうがよく覚えられるという理由とも合いません。" } ] },
        { type: "choice", q: "Based on comment (2), which sentence should you add at (2)?", to: 4, opts: [
          { t: "For tired listeners, nothing is more welcome than a short speech.", ok: true, why: "「疲れた聞き手にとって、短い話ほどありがたいものはない」です。短い話は聞き手にやさしい、という段落の話をまとめています。" },
          { t: "For this reason, Sports Day should be held in a cooler month.", why: "暑い、寒いは、聞き手のつらさを示す例です。運動会の時期は、この段落の話題ではありません。" },
          { t: "However, most students enjoy Sports Day more than any other day.", why: "話の長さと関係がありません。However で向きが変わり、段落がまとまりません。" },
          { t: "That is why good speakers spend more time preparing than others.", why: "準備にかける時間は、次の段落の話題です。前の「長いほど聞かなくなる」ともつながりません。" } ] },
        { type: "choice", q: "Based on comment (3), which sentence should you add at (3)?", to: 8, opts: [
          { t: "Some people call a short speech lazy, but nothing could be further from the truth.", ok: true, why: "反対の考え（短い話は手抜きだ）を先に示し、but で答えています。nothing could be further from the truth は「これ以上、本当のことから遠いものはない」、つまり「まったく違う」です。" },
          { t: "Some people think weddings matter more than school events, and I agree.", why: "Some people think で始まりますが、短い話に反対する考えではありません。and I agree では、答えにもなりません。" },
          { t: "In the same way, students are never happier than during a short speech.", why: "聞き手の気持ちは、前の段落の話です。反対する読み手の考えも、示していません。" },
          { t: "For example, a long speech needs more paper than a short one.", why: "紙の量は、ていねいに準備するという話と関係がありません。反対の考えへの答えにもなりません。" } ] },
        { type: "choice", q: "Based on comment (4), which is the best sentence to replace (4)?", to: 7, opts: [
          { t: "Short speeches are easier to remember, easier to listen to, and prepared with more care.", ok: true, why: "覚えやすい、聞き手にやさしい、ていねいに準備されている、という 3 つの理由を全部入れています。than long ones は、言わなくてもわかるので消えています。" },
          { t: "Short speeches are better than long ones, because listeners remember more.", why: "1 つ目の理由だけです。コメントの it does not cover your three reasons に答えていません。" },
          { t: "Long speeches can be as good as short ones, if they are prepared with care.", why: "長い話でもよい、という話になり、作文の意見と合いません。" },
          { t: "Short speeches are no more interesting than long ones, so length does not matter.", why: "no more interesting than は「長い話より、おもしろいわけではない」です。長さは関係ないとなり、意見と逆です。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、比べた結果を表と照らして選びます。二次の和訳では、than や as の後ろで消えた語を自分で戻し、何と何を比べているかを訳に出します。否定と比較が重なった文は、肯定の最上級に一度言いかえると、向きを間違えません。和文英訳では、「〜ほど…なものはない」を nothing is more … than、「〜すればするほど」を the ＋比較級の組に直します。下の小問で練習してから、6 題に進んでください。初めの 5 題は下線部の和訳です。「雪の日の静けさ」では as 〜 as、「土の中で待つ種」では nothing more … than、「芝生にできた道」では less A than B、「金色だった肖像画」では no more A than B、「ツバメは冬、どこにいるのか」では the ＋比較級＋ of the two が出てきます。最後の「朝の五分」は和文英訳で、比べる文を自分で書きます。関係詞のほかに、まだ習っていない同格や割り込みなども出てくるので、難しければ「骨組み」の段だけを解いてもかまいません。",
    ids: ["snow", "seed", "shibafu", "gold", "tsubame", "k-asa"],
    bridge: [
      { type: "choice", q: "than の後ろに消えた語を戻して、正しい訳を選びなさい。 Children notice far more than the adults around them suppose, and forget less of it than those adults would like.", to: 0, opts: [
        { t: "子どもは、まわりの大人が思っているよりもはるかに多くのことに気づいていて、しかも、大人が望むほどには忘れてくれない。", ok: true, why: "than the adults suppose (they notice)、than those adults would like (them to forget) と戻します。1 つ目は「気づいていると大人が思う量」、2 つ目は「忘れてほしいと大人が望む量」と比べています。" },
        { t: "子どもは、まわりの大人よりもはるかに多くのことに気づいていて、しかも、大人ほどには物事を忘れない。", why: "suppose と would like を訳に出していません。比べる相手は、大人が思う量と、大人が望む量です。" },
        { t: "子どもは、まわりの大人が思っているよりもはるかに多くのことに気づくが、大人が望むよりも多くのことを忘れてしまう。", why: "後半の less を more と読んでいます。less of it は「忘れる量が少ない」です。" },
        { t: "子どもは、まわりの大人が思っているほど多くのことには気づかないが、気づいたことについては、大人が望むほどには忘れてくれない。", why: "前半の向きが逆です。far more は「はるかに多く」なので、大人の予想を上回っています。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 Knowing when to stop is no less a skill than knowing how to begin.", to: 7, opts: [
        { t: "やめ時を知ることは、始め方を知ることに劣らず、1 つの技術である。", ok: true, why: "no less A than B は、差がゼロで、前も後ろも肯定です。than knowing how to begin (is a skill) と戻します。始め方を知ることが技術なのは明らかなので、やめ時を知ることも技術だと言っています。" },
        { t: "やめ時を知ることは、始め方を知ることほどの技術ではない。", why: "not as … as のように読んでいます。no less は「少ない分がゼロ」なので、下に見る文ではありません。" },
        { t: "始め方を知ることが技術でないのと同じで、やめ時を知ることも技術ではない。", why: "no more a skill than の訳です。less なので、前も後ろも肯定になります。" },
        { t: "やめ時を知るのに必要な技術は、始め方を知るのに必要な技術より少ない。", why: "no を落として、less … than だけを読んでいます。a skill は「1 つの技術である」という補語で、必要な量の話ではありません。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 Reading about a storm no more prepares you for one than looking at a menu fills your stomach.", to: 7, opts: [
        { t: "嵐について読んでも、嵐への備えにはならない。献立表を眺めても腹がふくれないのと同じことだ。", ok: true, why: "献立表を眺めても腹がふくれないのは、はっきりしています。差がゼロなので、読むだけで備えになることもありません。for one の one は a storm です。" },
        { t: "嵐について読めば、嵐への備えができる。献立表を眺めれば腹がふくれるのと同じことだ。", why: "than の後ろに not がないので、肯定のまま訳しています。眺めるだけで腹がふくれることはないので、ここで向きの誤りに気づけます。" },
        { t: "嵐について読んでも、もう嵐への備えにはならない。それよりは、献立表を眺めて腹を満たすほうがよい。", why: "no more を「もう〜ない」、than を「それよりは」と、別々に訳しています。no more … than を 1 つの形として読みます。" },
        { t: "嵐について読むことは、嵐への備えになる。ただし、献立表を眺めて腹がふくれるほどの効き目はない。", why: "not as … as のように、程度の差を言う文だと読んでいます。言いたいのは「備えにならない」という否定です。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 I have never felt more like a stranger than on the day I came back to the town where I was born.", to: 8, opts: [
        { t: "生まれた町に帰ってきたあの日ほど、自分をよそ者だと感じたことはない。", ok: true, why: "than I felt on the day … と戻します。「あの日より強くよそ者だと感じたことはない」ので、「あの日、いちばん強くよそ者だと感じた」という意味です。" },
        { t: "生まれた町に帰ってきたあの日から、自分をよそ者だと感じたことはない。", why: "than を since（〜以来）のように読んでいます。than の後ろは、比べる相手の日です。" },
        { t: "生まれた町に帰ってきたあの日には、自分をよそ者だとは少しも感じなかった。", why: "never felt で文を切った読みです。肯定に言いかえると「あの日に、いちばん強く感じた」で、逆になります。" },
        { t: "生まれた町に帰ってきたあの日よりも、よそ者だと強く感じた日が、ほかにある。", why: "never を落としています。more than だけを読むと、あの日を上回る日があることになります。" } ] },
      { type: "choice", q: "「年を取るほど、自分の時間ほど大切なものはないと思うようになる。」を表す正しい英文はどれですか。", to: 5, opts: [
        { t: "The older I get, the more I feel that nothing is more precious than time of my own.", ok: true, why: "「〜するほど」は the ＋比較級の組、「〜ほど…なものはない」は nothing is more … than です。後ろの that 節は「自分の時間がいちばん大切だ」という意味になります。" },
        { t: "The older I get, the more I feel that nothing is less precious than time of my own.", why: "less なので、「自分の時間がいちばん大切でない」と、向きが逆になります。" },
        { t: "The older I get, the more I feel that anything is not more precious than time of my own.", why: "any の付く語を主語にして、後ろで not を付ける形は、ふつう使いません。「何も〜ない」は nothing で始めます。" },
        { t: "As older I get, the more I feel that nothing is more precious than time of my own.", why: "前の文も the ＋比較級で始めます。as を使うなら、As I get older, I feel more and more that … とします。" } ] }
    ]
  },

  miss: [
    ["than や as の後ろの消えた語を戻さずに、残った語だけを訳す", "残った語が主語か目的語か、時か場所かを決め、足りない主語と動詞を前の文から写します。than his wife does なら、his wife は主語です。", 0],
    ["not as heavy as を「同じくらい重くない」と訳す", "「〜ほど重くない」です。not は「同じ」という関係を打ち消し、相手のほうが重いことを表します。", 1],
    ["「3 倍の大きさ」を as three times large as や three times large as と書く", "まず as large as を作り、その前に three times を置きます。three times as large as です。", 1],
    ["The population of Osaka is larger than Kyoto. と、人口と町を比べる", "than the population of Kyoto と戻し、くり返しを that に変えて than that of Kyoto とします。複数なら those です。", 3],
    ["no more than five と not more than five を、いつも同じに訳す", "no は「差がゼロ」で「たった 5」、not は more than five の打ち消しで「多くても 5」が基本です。規則の中の no more than のように重なることもあるので、前後も見ます。", 6],
    ["no more A than B の than の後ろを、肯定で訳す", "「B でないのと同じで、A でない」と、than の後ろも否定で訳します。前も後ろも肯定になるのは no less です。", 7],
    ["couldn't be better や have never been happier を、悪い意味に取る", "「今より」が消えています。「今よりよいことはない」、つまり「今が最高だ」です。", 8],
    ["less A than B を「B というよりも A」と、逆に訳す", "less は A に付いて、A の程度を下げています。言いたいのは B で、「A というよりも、むしろ B」です。", 8]
  ]
});
}
