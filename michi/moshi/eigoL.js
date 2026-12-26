/* 共通テストの通し：英語リスニング 第 1 回。英文、設問、解説、図、表はすべて自作。設計と確かめは review/moshi-eigoL.md */
{
/* 人。足もとが (x, y)、高さ 44。A は手の先の場所。long は長い髪 */
const hito = (z, x, y, long, A) => [long ? z.path(`M${x - 9} ${y - 38}A9 9 0 0 1 ${x + 9} ${y - 38}L${x + 10} ${y - 23}L${x - 10} ${y - 23}Z`, "solid") : "", z.line(x, y - 32, x, y - 14, "bold"), z.line(x, y - 14, x - 6, y, "bold"), z.line(x, y - 14, x + 6, y, "bold"), A.map(([a, b]) => z.line(x, y - 26, a, b, "bold")), z.circle(x, y - 38, 6, "hole"), z.path(`M${x - 6} ${y - 39}A6 6 0 0 1 ${x + 6} ${y - 39}Z`, "solid")];

/* 第 1 問 B */
const koppu = (t, F) => ({ t, draw: z => z.svg(130, 116, z.line(6, 104, 124, 104, "bold"), [[26, 44], [65, 80], [104, 58]].map(([x, h], i) => { const f = F[i], w = 11 + 4 * f; return [f ? [z.poly([[x - 11, 103], [x - w, 103 - h * f], [x + w, 103 - h * f], [x + 11, 103]], "area"), z.line(x - w, 103 - h * f, x + w, 103 - h * f, "main")] : "", z.chain([[x - 15, 103 - h], [x - 11, 103], [x + 11, 103], [x + 15, 103 - h]])]; })) });
const kawa = (t, x, d) => ({ t, draw: z => z.svg(130, 116, z.rect(0, 26, 130, 66, "area none"), z.line(0, 26, 130, 26), z.line(0, 92, 130, 92), z.path("M100 60Q102 44 113 46T126 60T113 74T100 60Z", "hole"), z.text(113, 65, "島"), z.poly([[-11, -6], [3, -6], [11, 0], [3, 6], [-11, 6]].map(([a, b]) => [x + a * d, 66 + b]), "main solid"), z.rect(42, 18, 12, 84, "hole"), z.arrow(x - 12 * d, 46, x + 13 * d, 46, "main"), z.text(48, 13, "橋")) });
const ringo = (t, up, hold) => ({ t, draw: z => { const at = (d, y) => [54 + d + (106 - y) * 22 / 70, y]; return z.svg(130, 116, z.line(2, 106, 128, 106), z.rect(102, 58, 9, 48), z.circle(103, 36, 26, "hole"), z.circle(103, 36, 26, "area"), [[92, 36], [104, 22], [116, 38], [104, 50]].map(([x, y]) => z.circle(x, y, 4, "main solid")), z.line(...at(0, 106), ...at(0, 36)), z.line(...at(10, 106), ...at(10, 36)), [98, 88, 78, 68, 58, 48].map(y => z.line(...at(0, y), ...at(10, y), "thin")), hito(z, 68, 78, up, [[88, 39], [80, 60]]), hold ? hito(z, 34, 106, !up, [[56, 92], [60, 82]]) : [hito(z, 18, 106, !up, [[8, 90], [28, 92]]), z.poly([[21, 92], [36, 92], [33, 104], [24, 104]])]); } });
const saku = (t, f, g) => ({ t, draw: z => z.svg(130, 116, z.line(2, 100, 128, 100), [6, 90].map(a => [z.line(a, 68, a + 34, 68), z.line(a, 88, a + 34, 88), [0, 9, 18, 27].map(d => { const P = [[a + d, 100], [a + d, 60], [a + d + 3.5, 54], [a + d + 7, 60], [a + d + 7, 100]]; return [z.poly(P, f ? "main solid" : "hole"), z.poly(P)]; })]), z.rect(46, 40, 38, 60, g ? "main solid" : "hole"), z.rect(46, 40, 38, 60), g ? "" : [z.line(46, 40, 84, 100, "thin"), z.line(84, 40, 46, 100, "thin")]) });

/* 第 2 問 */
const subako = (t, sharp, y, bo) => ({ t, draw: z => z.svg(130, 116, z.line(65, 98, 65, 114, "bold"), z.rect(40, 46, 50, 52), sharp ? [z.poly([[30, 46], [65, 14], [100, 46]], "area"), z.poly([[30, 46], [65, 14], [100, 46]])] : [z.rect(30, 38, 70, 8, "area"), z.rect(30, 38, 70, 8)], z.circle(65, y, 8, "solid"), bo ? z.line(65, y + 14, 84, y + 21, "bold") : "") });
const kyoushitsu = { t: "教室を上から見た図。左の壁に窓があり、①は窓のそば。右の壁の上のほうにドアがあり、②はドアのそば。上のまん中に先生の机があり、③は机の左どなり。右下に流しがあり、④は流しの左どなり。まん中に子どもの机が並ぶ。",
  draw: z => z.svg(300, 182, z.rect(14, 10, 272, 164), z.line(14, 56, 14, 130, "bold"), z.line(20, 56, 20, 130, "thin"), z.text(34, 62, "窓"), z.rect(122, 20, 66, 24, "area"), z.rect(122, 20, 66, 24), z.text(155, 37, "先生の机"), z.line(286, 30, 286, 66, "bold"), z.line(280, 30, 280, 66, "thin"), z.text(256, 42, "ドア"), z.rect(222, 142, 54, 24, "area"), z.rect(222, 142, 54, 24), z.text(249, 159, "流し"),
    [82, 128, 174].map(x => [72, 104].map(y => z.rect(x, y, 34, 18, "thin"))), [["①", 42, 100], ["②", 256, 74], ["③", 104, 39], ["④", 204, 161]].map(([n, x, y]) => z.text(x, y, n, "middle", 20))) };
const mono = (t, f) => ({ t, draw: z => z.svg(130, 116, f(z)) });
const te = z => [z.path("M2 46V22H28V46Z", "area none"), z.path("M2 46V14A3.2 3.2 0 0 1 8.5 14V7A3.2 3.2 0 0 1 15 7V5A3.2 3.2 0 0 1 21.5 5V12A3.2 3.2 0 0 1 28 12V28L34 20A3.4 3.4 0 0 1 40 24L28 44V46"), z.line(8.5, 14, 8.5, 24, "thin"), z.line(15, 7, 15, 24, "thin"), z.line(21.5, 8, 21.5, 24, "thin"), z.rect(0, 46, 30, 12)];
const nagagutsu = (z, x, y) => { const d = `M${x} ${y}H${x + 24}V${y + 46}Q${x + 44} ${y + 48} ${x + 44} ${y + 66}H${x}Z`; return [z.path(d, "hole"), z.path(d, "area"), z.path(d), z.line(x, y + 8, x + 24, y + 8, "thin"), z.line(x, y + 60, x + 43, y + 60, "thin")]; };

/* 第 4 問 A。たこ */
const HISHI = [[0, -17], [12, -2], [0, 17], [-12, -2]];
const tako = (z, x, y, r = 0) => z.group(`translate(${x} ${y}) rotate(${r})`, z.poly(HISHI, "hole"), z.poly(HISHI, "main area"), z.line(0, -17, 0, 17, "thin"), z.line(-12, -2, 12, -2, "thin"), z.path("M0 17Q7 23 0 28T0 38", "main"));
const shako = (z, x) => [z.rect(x + 8, 62, 66, 44), z.poly([[x, 62], [x + 41, 38], [x + 82, 62]]), z.rect(x + 20, 76, 42, 30, "thin"), z.line(x + 20, 86, x + 62, 86, "thin"), z.line(x + 20, 96, x + 62, 96, "thin")];
const TAKO = [
  { t: "部屋の壁に、たこがかざってある。下にベッドがある", draw: z => z.svg(130, 116, z.line(2, 108, 128, 108), z.line(14, 62, 14, 108, "bold"), z.line(116, 80, 116, 108, "bold"), z.rect(14, 84, 102, 14, "area"), z.rect(14, 84, 102, 14), z.rect(18, 76, 24, 8), tako(z, 70, 28)) },
  { t: "車庫の屋根の上に、たこが落ちている。人はいない", draw: z => z.svg(130, 116, z.line(2, 106, 128, 106), shako(z, 22), tako(z, 84, 38, 58)) },
  { t: "川の水の上に、たこが落ちている", draw: z => z.svg(130, 116, z.rect(0, 52, 130, 64, "area none"), z.line(0, 52, 130, 52), tako(z, 66, 74, 74), [[8, 66], [96, 72], [12, 92], [78, 100], [40, 110]].map(([x, y]) => z.path(`M${x} ${y}q5 -5 10 0t10 0`, "thin"))) },
  { t: "子どもが、糸を持って、空にたこをあげている", draw: z => z.svg(130, 116, z.line(2, 108, 128, 108), z.line(36, 72, 92, 28, "thin"), hito(z, 24, 108, false, [[36, 72], [32, 90]]), tako(z, 96, 26, 12)) },
  { t: "車庫の横の人が、長いさおで、屋根の上のたこを取っている", draw: z => z.svg(130, 116, z.line(2, 106, 128, 106), shako(z, 2), z.line(112, 90, 66, 24, "bold"), hito(z, 116, 106, false, [[106, 81], [100, 72]]), tako(z, 58, 26, 40)) }
];

/* 第 5 問のグラフ、第 6 問 B の図 */
const yachin = { t: "折れ線グラフ。横が 2 階から 6 階、縦が 1 か月の家賃（ドル）。エレベーターが付く前は 2 階 40、3 階 35、4 階 28、5 階 20、6 階 12 と、上ほど安い。付いた後は 2 階 42、3 階 44、4 階 48、5 階 54、6 階 62 と、上ほど高い。", cap: "Monthly Rent in One Building（この問題のために作った数）",
  draw: z => z.graph(320, 214, { x: [1.5, 6.6], y: [0, 70], o: false, grid: [1, 10], name: ["Floor", "Rent (dollars)"], xt: [[2, "2"], [3, "3"], [4, "4"], [5, "5"], [6, "6"]], yt: [[20, "20"], [40, "40"], [60, "60"]] }, G => { const A = [[2, 42], [3, 44], [4, 48], [5, 54], [6, 62]], B = [[2, 40], [3, 35], [4, 28], [5, 20], [6, 12]]; return [G.chain(A), A.map(([x, y]) => G.dot(x, y)), G.chain(B, "dash"), B.map(([x, y]) => G.dot(x, y, true)), G.text(3.4, 55, "with an elevator"), G.text(3.2, 13, "without an elevator")]; }) };
const bou = (t, title, B, low) => ({ t, draw: z => z.svg(130, 142, z.text(65, 14, title), z.line(8, 104, 126, 104), B.map(([n, v, s], i) => { const x = 36 + 60 * i; return [z.rect(x - 14, 104 - v, 28, v, "area"), z.rect(x - 14, 104 - v, 28, v), z.text(x, 99 - v, s), z.text(x, 119, n, "middle", 13)]; }), z.text(65, 137, low, "middle", 13)) });

const SHIMA = ["beach", "farm", "lighthouse", "market", "museum", "temple"], shima = (ok, W, S = []) => SHIMA.map(t => t === ok ? { t, ok: true, why: W[t] } : { t, ...(S.includes(t) ? { soto: 1 } : {}), why: W[t] || "この島の説明に、この場所は出てきません。" });

MOSHI.add({
  sub: "eigo", id: "eigoL", name: "英語リスニング 第 1 回", min: 30, full: 100, order: 2,
  note: "共通テストと同じ時間、配点、長さで解く、自作の問題です。音声は端末の読み上げで、聞こえ方を人の耳では確かめていません。ボタンの横に書いた回数だけ聞くと、本番に近くなります。英文は、採点の後に読んで確かめてください。",
  parts: [
    { id: "a", no: "第 1 問 A", title: "短い発話と文", pt: 16, min: 2,
      lead: ["第 1 問 A は、問 1 から問 4 までの 4 問である。英語を聞き、それぞれの内容と最もよく合っているものを 1 つ選べ。音声は 2 回ずつ聞く。"],
      qs: [
        { type: "choice", pt: 4, unit: "hikaku", to: 1, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["W", "This kettle is smaller than our old one, but it boils water just as fast."]] },
          opts: [
            { t: "The two kettles boil water at the same speed.", ok: true, why: "just as fast の後ろに as our old one が省かれています。小さくても、わかす速さは前のやかんと同じです。" },
            { t: "The old kettle boiled water more slowly than this one.", why: "just as fast は「ちょうど同じ速さ」です。前のやかんが遅かったとは言っていません。" },
            { t: "The new kettle is as big as the old one.", why: "大きさは smaller（より小さい）です。同じなのは速さです。" },
            { t: "The new kettle takes more time to boil water.", why: "「小さいが」に続くのは「同じくらい速い」です。小さい分だけ遅いという話ではありません。" } ] },
        { type: "choice", pt: 4, unit: "katei", to: 2, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["M", "If I had known about the road work, I would have left home earlier."]] },
          opts: [
            { t: "The speaker did not know about the road work.", ok: true, why: "If I had known は、過去の事実と違う仮定です。実際は知らなかったので、早く出ませんでした。" },
            { t: "The speaker heard about the road work and left early.", why: "事実は、仮定の逆です。知らなかったし、早くも出ていません。" },
            { t: "The speaker stayed home because of the road work.", why: "would have left home earlier は「もっと早く家を出ただろう」です。家を出たことは変わりません。" },
            { t: "The speaker will leave home earlier next time.", why: "話しているのは、もう終わったことです。次にどうするかは言っていません。" } ] },
        { type: "choice", pt: 4, unit: "kiku", to: 5, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["W", "My hands are full. Would you mind holding the door open for me?"]] },
          opts: [
            { t: "The speaker is carrying something.", ok: true, why: "hands are full は「手がふさがっている」です。物を持っているので、ドアを押さえてほしいと頼んでいます。" },
            { t: "The speaker is holding the door.", why: "ドアを押さえるのは、頼まれた聞き手です。" },
            { t: "The speaker wants someone to take her bags.", why: "頼んでいるのは、ドアを開けておくことです。荷物を持ってほしいとは言っていません。" },
            { t: "The speaker wants the door closed.", why: "holding the door open（開けたままにする）なので逆です。" } ] },
        { type: "choice", pt: 4, unit: "setsuzoku", to: 8, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["M", "Hardly anyone in my class had seen the movie, so nobody laughed at my joke."]] },
          opts: [
            { t: "Most of the speaker's classmates didn't know the movie.", ok: true, why: "hardly anyone は「ほとんどだれも〜ない」です。映画を見た人がほとんどいなかったので、冗談が通じませんでした。" },
            { t: "Everyone in the class had already seen the movie.", why: "hardly を聞き落とした読み方です。見た人は、ほとんどいません。" },
            { t: "The speaker's classmates laughed at his joke.", why: "nobody laughed なので、1 人も笑っていません。" },
            { t: "The speaker didn't think the movie was funny.", soto: 1, why: "映画がおもしろかったかどうかは言っていません。笑われなかったのは、話し手の冗談です。" } ] } ] },

    { id: "b", no: "第 1 問 B", title: "短い発話と絵", pt: 12, min: 2,
      lead: ["第 1 問 B は、問 1 から問 4 までの 4 問である。英語を聞き、それぞれの内容と最もよく合っている絵を 1 つ選べ。音声は 2 回ずつ聞く。"],
      qs: [
        { type: "choice", pt: 3, unit: "hikaku", to: 4, q: "コップの中の色のついた所は、入っている水を表す。最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["M", "The tallest glass is empty, and the other two are half full."]] },
          opts: [
            { ...koppu("高さの違う 3 つのコップ。いちばん高いコップは空で、ほかの 2 つは半分まで水がある", [.5, 0, .5]), ok: true, why: "the tallest は 3 つの中でいちばん高い物、the other two は残りの 2 つです。いちばん高い物が空で、残りは半分です。" },
            { ...koppu("高さの違う 3 つのコップ。いちばん高いコップだけに半分まで水があり、ほかの 2 つは空", [0, .5, 0]), why: "empty と half full が逆です。空なのは、いちばん高いコップのほうです。" },
            { ...koppu("高さの違う 3 つのコップ。いちばん高いコップは空で、ほかの 2 つは、ふちの近くまで水がある", [.92, 0, .92]), soto: 1, why: "half full は「半分入っている」です。いっぱいではありません。" },
            { ...koppu("高さの違う 3 つのコップ。いちばん低いコップは空で、ほかの 2 つは半分まで水がある", [0, .5, .5]), why: "空なのが、いちばん低いコップになっています。tallest は「いちばん高い」です。" } ] },
        { type: "choice", pt: 3, unit: "jisei", to: 5, q: "絵は川を上から見たもので、矢印は舟の進む向きを表す。最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["W", "The boat has gone under the bridge and is heading for the island."]] },
          opts: [
            { ...kawa("舟は橋と島の間にあり、矢印は島のほうを向いている", 78, 1), ok: true, why: "has gone under は、もう橋の下を通り終えたことを表します。heading for the island なので、向きは島のほうです。" },
            { ...kawa("舟は、島から見て橋の向こう側にあり、矢印は橋と島のほうを向いている", 18, 1), why: "まだ橋の下を通っていません。has gone（もう通った）と合いません。" },
            { ...kawa("舟は橋と島の間にあり、矢印は橋のほうを向いている", 78, -1), soto: 1, why: "場所は合いますが、向きが逆です。島に背を向けて、橋へ進んでいます。" },
            { ...kawa("舟は橋の真下にあり、矢印は島のほうを向いている", 48, 1), why: "いま通っている途中なら is going under です。has gone は、通り終えた後です。" } ] },
        { type: "choice", pt: 3, unit: "kankei", to: 0, q: "髪の長いほうが女の子、短いほうが男の子である。最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["M", "The boy is holding the ladder for the girl who is picking apples."]] },
          opts: [
            { ...ringo("髪の長い子がはしごの上でりんごを取り、髪の短い子が下ではしごを持っている", true, true), ok: true, why: "who is picking apples は the girl の説明です。上で取っているのが女の子、下ではしごを押さえているのが男の子です。" },
            { ...ringo("髪の短い子がはしごの上でりんごを取り、髪の長い子が下ではしごを持っている", false, true), why: "2 人が逆です。who の直前の名詞は the girl なので、取っているのは女の子です。" },
            { ...ringo("髪の長い子がはしごの上でりんごを取り、髪の短い子は離れて、かごを持っている", true, false), soto: 1, why: "男の子が持っている物が違います。holding the ladder なので、はしごを押さえています。" },
            { ...ringo("髪の短い子がはしごの上でりんごを取り、髪の長い子は離れて、かごを持っている", false, false), why: "取っている人も、下の人が持っている物も違います。" } ] },
        { type: "choice", pt: 3, unit: "tai", to: 3, q: "ペンキをぬった所は、濃い色がついている。最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["W", "The fence has been painted, but nobody has started on the gate yet."]] },
          opts: [
            { ...saku("左右の柵には色がつき、まん中の門には色がついていない", true, false), ok: true, why: "has been painted は「もうぬられた」です。門（gate）は、まだだれも始めていません。" },
            { ...saku("まん中の門に色がつき、左右の柵には色がついていない", false, true), soto: 1, why: "fence（柵）と gate（門）が逆です。" },
            { ...saku("左右の柵にも、まん中の門にも色がついている", true, true), soto: 1, why: "but の後ろに nobody … yet（まだだれも〜ない）があります。門は、ぬられていません。" },
            { ...saku("左右の柵にも、まん中の門にも色がついていない", false, false), why: "has been painted は、もう終わったことを表します。柵には色がついています。" } ] } ] },

    { id: "c", no: "第 2 問", title: "対話と絵", pt: 12, min: 3,
      lead: ["第 2 問は、問 1 から問 3 までの 3 問である。それぞれの問について、対話の場面が日本語で書かれている。対話とそれについての問いを聞き、答えとして最も適切なものを 1 つ選べ。音声は 2 回ずつ聞く。"],
      qs: [
        { type: "choice", pt: 4, unit: "kiku", to: 4, q: "親子が、庭に置く鳥の巣箱（birdhouse）の形を相談している。絵の黒い丸は、鳥の出入り口である。",
          fig: { n: 2, koe: [["M", "Should the roof be flat?"], ["W", "No, rain would stay on it. Make it pointed."], ["M", "OK. And a stick below the door?"], ["W", "Cats could use it. Put the door up high."], ["Q", "Which birdhouse will they make?"]] },
          opts: [
            { ...subako("とがった屋根。出入り口は上のほうにあり、棒はない", true, 62, false), ok: true, why: "屋根は pointed（とがった形）、棒はねこが使うのでなし、出入り口は up high（高い所）です。" },
            { ...subako("平らな屋根。出入り口は上のほうにあり、棒はない", false, 62, false), why: "平らな屋根は、はじめの案です。雨がたまるので、とがった形に変わりました。" },
            { ...subako("とがった屋根。出入り口は上のほうにあり、下に棒が付いている", true, 62, true), why: "棒を付ける案は、ねこが使えてしまうという理由で断られました。" },
            { ...subako("とがった屋根。出入り口は下のほうにあり、棒はない", true, 84, false), soto: 1, why: "出入り口の高さが違います。up high と言っています。" } ] },
        { type: "choice", pt: 4, unit: "kiku", to: 4, q: "2 人の先生が、教室の図を見ながら、水槽（fish tank）を置く場所について話している。",
          fig: [{ n: 2, koe: [["M", "Let's put the fish tank by the window."], ["W", "It's too sunny there. Near the door?"], ["M", "Children might run into it. Next to your desk?"], ["W", "No, by the sink. It'll need fresh water."], ["Q", "Where will the fish tank probably go?"]] }, kyoushitsu],
          opts: [
            { t: "①", why: "窓のそばは、男性のはじめの案です。日が当たりすぎると断られました。" },
            { t: "②", why: "ドアのそばは、女性が一度は出した案です。子どもがぶつかると言われ、最後に別の場所を選びました。" },
            { t: "③", why: "先生の机のとなりは、男性の案です。女性は No と答えています。" },
            { t: "④", ok: true, why: "最後に by the sink（流しのそば）と言っています。新しい水が要るからです。" } ] },
        { type: "choice", pt: 4, unit: "kiku", to: 5, q: "あすの田植えの体験について、2 人が話している。",
          fig: { n: 2, koe: [["W", "I've bought gloves for planting rice."], ["M", "Do you have a hat?"], ["W", "My mother's lending me hers. Should I buy boots?"], ["M", "No, we go in with bare feet. But bring a towel."], ["Q", "What does the woman still have to prepare?"]] },
          opts: [
            { ...mono("タオルが、棒にかかっている", z => [z.line(16, 20, 114, 20, "bold"), z.rect(38, 20, 54, 74, "area"), z.rect(38, 20, 54, 74), z.line(38, 76, 92, 76), z.line(38, 82, 92, 82), [42, 48, 54, 60, 66, 72, 78, 84, 88].map(x => z.line(x, 94, x, 101, "thin"))]), ok: true, why: "手袋は買い、ぼうしは母が貸してくれ、長ぐつは要りません。残るのは、男性が持ってくるように言った towel です。" },
            { ...mono("手袋が 1 組ある", z => [z.group("translate(74 30)", te(z)), z.group("translate(56 30) scale(-1 1)", te(z))]), why: "I've bought gloves なので、もう買ってあります。" },
            { ...mono("つばの広いぼうしが 1 つある", z => [z.path("M8 72Q65 50 122 72Q65 96 8 72Z", "area"), z.path("M8 72Q65 50 122 72Q65 96 8 72Z"), z.path("M36 68C34 20 96 20 94 68Q65 80 36 68Z", "hole"), z.path("M36 58Q65 70 94 58", "main")]), why: "ぼうしは、母のものを借ります。" },
            { ...mono("長ぐつが 1 組ある", z => [nagagutsu(z, 48, 16), nagagutsu(z, 20, 34)]), why: "はだしで田に入る（with bare feet）ので、長ぐつは要りません。" } ] } ] },

    { id: "d", no: "第 3 問", title: "短い対話", pt: 18, min: 5,
      lead: ["第 3 問は、問 1 から問 6 までの 6 問である。それぞれの問について、対話の場面が日本語で書かれている。対話を聞き、問いの答えとして最も適切なものを 1 つ選べ。音声は 1 回だけ聞く。"],
      qs: [
        { type: "choice", pt: 3, unit: "kiku", to: 3, q: "姉と弟が、遠くに住む祖母への電話について話している。\nWhat time will it be where the man is when he calls?",
          fig: { n: 1, koe: [["W", "Did you call Grandma for her birthday?"], ["M", "Not yet. It's eight in the morning here, so it's only six there."], ["W", "She always gets up at seven."], ["M", "Then I'll call an hour from now."], ["W", "She'll be making breakfast. Why don't you wait thirty minutes more?"], ["M", "OK, I will."]] },
          opts: [
            { t: "9:30", ok: true, why: "いま 8 時です。1 時間後の 9 時に、もう 30 分足すので 9 時 30 分です。祖母の所では 7 時 30 分になります。" },
            { t: "9:00", why: "はじめの案の時刻です。女性が、もう 30 分待つようにすすめました。" },
            { t: "8:30", why: "いまの 8 時に 30 分だけを足した時刻です。30 分は、1 時間後からさらに待つ時間です。" },
            { t: "7:30", why: "祖母の所の時刻です。問いは、男性のいる所の時刻です。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 6, q: "職場で、2 人が話している。\nWhat will the woman do next?",
          fig: { n: 1, koe: [["W", "Oh, no! There's coffee on my sleeve, and my speech starts in ten minutes."], ["M", "Cold water might take it off."], ["W", "Then my sleeve would be wet."], ["M", "You can borrow my jacket. It's on the chair in my office."], ["W", "Is the door unlocked?"], ["M", "Yes. Go ahead. I'll watch your bag."]] },
          opts: [
            { t: "Go to the man's office", ok: true, why: "上着はオフィスのいすにあります。鍵が開いているかをたずね、Go ahead.（どうぞ）と言われたので、取りに行きます。" },
            { t: "Wash her sleeve with water", why: "はじめの案です。そでがぬれてしまうと断りました。" },
            { t: "Begin her speech early", why: "スピーチは 10 分後です。早めるという話はありません。" },
            { t: "Look after the man's bag", why: "かばんを見ているのは男性で、かばんは女性の物です。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 6, q: "写真コンテストについて、友人同士が話している。\nWhy is the man unhappy?",
          fig: { n: 1, koe: [["W", "I heard you won second prize in the photo contest!"], ["M", "Thanks."], ["W", "You don't look happy. Were you hoping for first prize?"], ["M", "No, second is great. But the newspaper printed my picture with somebody else's name."], ["W", "That's terrible! Did you tell them?"], ["M", "Yes, but my grandfather has already bought ten copies."]] },
          opts: [
            { t: "The newspaper made a mistake.", ok: true, why: "But の後ろが理由です。新聞が、別の人の名前を付けて写真をのせました。" },
            { t: "He didn't win first prize.", why: "女性の予想です。男性は No, second is great. と答えています。" },
            { t: "His picture was not printed.", soto: 1, why: "写真はのりました。違っていたのは名前です。" },
            { t: "His grandfather lost the newspaper.", soto: 1, why: "祖父は、もう 10 部も買っています。なくした話はありません。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 8, q: "市のプールの新しい決まりについて、2 人が話している。\nWhat do the man and the woman agree about?",
          fig: { n: 1, koe: [["M", "Now we have to book a time to use the pool."], ["W", "I like the new rule. It isn't crowded anymore."], ["M", "But sometimes I just feel like swimming on my way home."], ["W", "That's true. They could leave one lane open for people who haven't booked."], ["M", "That would be perfect. Let's write to them."]] },
          opts: [
            { t: "Some space should be kept for people without bookings.", ok: true, why: "女性が「予約のない人に 1 コース空ける」と言い、男性が That would be perfect. と賛成しています。" },
            { t: "The pool should go back to the way it was before.", why: "女性は、すいたので新しい決まりが好きだと言っています。" },
            { t: "The pool is still too crowded in the evening.", soto: 1, why: "It isn't crowded anymore.（もうこんでいない）と言っています。" },
            { t: "Everyone should have to book a time before swimming.", why: "いまの決まりのことです。2 人は、予約なしで泳げる所もほしいと考えています。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 4, q: "女性が、店に電話をかけている。\nWhat will the shop send to the woman?",
          fig: { n: 1, koe: [["W", "Hello. The lamp I ordered has arrived, but the glass shade is cracked."], ["M", "I'm very sorry. We'll send you a new lamp."], ["W", "The lamp itself works. I only need the shade."], ["M", "We don't usually sell them separately, but I can take one from a lamp in our shop."], ["W", "Thank you. That would be fine."]] },
          opts: [
            { t: "A shade for her lamp", ok: true, why: "女性は I only need the shade. と言い、店の人は、店のランプからかさを外して送ることにしました。" },
            { t: "A new lamp with a shade", why: "店の人のはじめの案です。女性は、本体は使えると答えました。" },
            { t: "A lamp without a shade", why: "要るのは逆に、かさだけです。本体（the lamp itself）は、こわれていません。" },
            { t: "The money for her lamp", soto: 1, why: "お金を返すという話は出てきません。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 5, q: "テレビ番組について、友人同士が話している。\nWhat is true about the woman?",
          fig: { n: 1, koe: [["M", "I saw you on that quiz show last night!"], ["W", "Thanks for watching. It was recorded in June."], ["M", "June? You never said anything about it."], ["W", "We had to promise not to say who won."], ["M", "So you've known for three months that you lost?"], ["W", "Yes, but the winner and I are good friends now."]] },
          opts: [
            { t: "She kept the result secret for months.", ok: true, why: "だれが勝ったかを言わない約束があり、6 月から放送まで黙っていました。" },
            { t: "She won the quiz show in June.", why: "you lost（あなたは負けた）に Yes と答えています。勝ったのは、いま友達になった人です。" },
            { t: "She told the man about the show in June.", why: "男性は You never said anything と言っています。きのうの放送で、はじめて知りました。" },
            { t: "She watched the show with the winner.", why: "勝った人と仲がよいとは言っていますが、いっしょに見たとは言っていません。" } ] } ] },

    { id: "e", no: "第 4 問 A〔1〕", title: "たこの話", pt: 4, min: 2,
      lead: ["男の子が、自分の部屋で、たこ（kite）の話をしている。話を聞き、起きた順に、絵を 4 つ並べよ。絵は 5 つあり、1 つは使わない。音声は 1 回だけ聞く。",
        { n: 1, koe: [["M", "Do you like the kite on my wall? I made it at school, and last Sunday I took it to the park. The wind was strong, and soon the string broke. I ran after the kite because I thought it was going to fall into the river. Luckily, it came down on top of our neighbor's garage. He got it with a long pole. One corner was torn, so I decided not to fly it again. It looks nice above my bed, doesn't it?"]] } ],
      qs: [
        { type: "digits", pt: 4, unit: "kiku", to: 6, q: "起きた順に並べよ。4 つとも合って 4 点である。\n1 番目 [ア]\n2 番目 [イ]\n3 番目 [ウ]\n4 番目 [エ]", ans: { "ア": 3, "イ": 1, "ウ": 4, "エ": 0 },
          sets: [ { for: ["ア", "イ", "ウ", "エ"], opts: TAKO } ],
          traps: [["ア", 0, "話のはじめに出てくるのは、いまの様子です。壁にかざったのは、いちばん後です。"], ["イ", 2, "I thought it was going to fall into the river は「川に落ちると思った」です。Luckily の後で、落ちた所は車庫の屋根だと分かります。"], ["ウ", 2, "川に落ちると思っただけで、実際には落ちていません。"], ["ウ", 0, "壁にかざる前に、となりの人が、さおで屋根から取ってくれました。"], ["エ", 2, "川には落ちていません。この絵は使いません。"], ["エ", 3, "破れた後は、もう飛ばさないことに決めました。飛ばしたのは、はじめです。"]],
          after: "公園であげる → 車庫の屋根に落ちる → となりの人がさおで取る → ベッドの上の壁にかざる、の順です。いまの様子（壁のたこ）から話が始まるので、聞こえた順と起きた順が違います。川に落ちる絵は、心配しただけのことです。" } ] },

    { id: "f", no: "第 4 問 A〔2〕", title: "島の見学の表", pt: 4, min: 2,
      lead: ["島に着いた見学の客に、案内の人が説明している。説明を聞き、下の表の空欄に入る場所を選べ。同じ場所を 2 度以上選んでもよい。音声は 1 回だけ聞く。",
        { n: 1, koe: [["W", "Welcome to Shell Island. We'll visit two places today. The Red group will see the lighthouse this morning and the market this afternoon. The Blue group will go to the same places in the opposite order. The Green group will start at the farm and then walk up to the temple. The Yellow group will do that the other way around. Oh, I've just heard that the market doesn't open until noon today. So, Blue group, please go to the beach this morning instead."]] } ],
      table: { cap: "Shell Island Tour", head: ["Group", "Morning", "Afternoon"], rows: [["Red", "lighthouse", "（問\u00a01）"], ["Blue", "（問\u00a02）", "lighthouse"], ["Green", "farm", "（問\u00a03）"], ["Yellow", "（問\u00a04）", "farm"]] },
      qs: [
        { type: "choice", pt: 1, unit: "kiku", to: 7, q: "Red の午後", opts: shima("market", { market: "the lighthouse this morning and the market this afternoon と、そのまま言っています。市場は昼に開くので、午後なら行けます。", beach: "海岸へ行くのは、午前に市場へ行けなくなった Blue です。", farm: "農場へ行くのは、Green と Yellow です。", lighthouse: "灯台は、Red の午前の場所です。", temple: "寺へ行くのは、Green と Yellow です。" }) },
        { type: "choice", pt: 1, unit: "kiku", to: 4, q: "Blue の午前", opts: shima("beach", { beach: "Red と逆の順なので、はじめの予定は市場でした。市場が昼まで開かないと分かり、instead（代わりに）海岸へ変わりました。", market: "変わる前の予定です。Oh, の後で、市場は昼まで開かないと言っています。", farm: "農場へ行くのは、Green と Yellow です。", lighthouse: "灯台は、Blue の午後の場所です。", temple: "寺へ行くのは、Green と Yellow です。" }, ["farm", "lighthouse", "museum", "temple"]) },
        { type: "choice", pt: 1, unit: "kiku", to: 7, q: "Green の午後", opts: shima("temple", { temple: "start at the farm and then walk up to the temple なので、農場の後は寺です。", beach: "海岸へ行くのは、Blue の午前だけです。", farm: "農場は、Green の午前の場所です。", lighthouse: "灯台へ行くのは、Red と Blue です。", market: "市場へ行くのは、Red だけです。" }) },
        { type: "choice", pt: 1, unit: "kiku", to: 7, q: "Yellow の午前", opts: shima("temple", { temple: "do that the other way around は「それを逆の順でする」です。Green は農場、寺の順なので、Yellow の午前は寺です。", beach: "海岸へ行くのは、Blue の午前だけです。", farm: "Green と同じ順にした答えです。Yellow は逆の順なので、農場は午後です。", lighthouse: "灯台へ行くのは、Red と Blue です。", market: "市場へ行くのは、Red だけです。" }) } ] },

    { id: "g", no: "第 4 問 B", title: "ポッドキャストを選ぶ", pt: 4, min: 3,
      lead: ["あなたは、通学の間に聞く、英語のポッドキャスト（podcast、ネットで聞く番組）をさがしている。4 人が、自分の好きな番組を 1 つずつすすめている。4 人の説明を聞き、次の 3 つの条件をすべて満たすものを選べ。音声は 1 回だけ聞く。",
        "条件 A：1 回分が 20 分以内である。\n条件 B：毎週、新しい回が出る。\n条件 C：話された英語を、文字でも読める。",
        { n: 1, koe: [
          ["W1", "Try Kitchen Stories. Every Monday, a cook talks about a favorite dish. Each story takes about fifteen minutes, just right for my bus ride. You can't find the words written down anywhere, but the speakers are slow and clear, so I've never needed them."],
          ["M1", "I'm a fan of City Sounds. You walk through a famous city with the speaker. Each program is only ten minutes long, and the full text is on the website. A new one comes out on the first day of the month."],
          ["W2", "I recommend Small Questions. A child asks something like why the sky is blue, and a scientist answers. It never takes longer than a quarter of an hour. I look forward to it every Saturday. I also check the words I've missed, because everything they say is printed online."],
          ["M2", "You should listen to Night Train. It's one long mystery, and the next part arrives every Thursday. The writer puts the whole script on her page. I turn off the light and listen in bed for nearly an hour. It's so exciting that I can't fall asleep."]] } ],
      qs: [
        { type: "choice", pt: 4, unit: "kiku", to: 7, q: "3 つの条件をすべて満たすものを選べ。", opts: [
          { t: "Small Questions", ok: true, why: "15 分（a quarter of an hour）をこえず、毎週土曜に新しい回があり、話した内容が全部ネットにのっています。3 つとも合います。" },
          { t: "Kitchen Stories", why: "約 15 分で毎週月曜ですが、can't find the words written down anywhere と言っています。条件 C に合いません。" },
          { t: "City Sounds", why: "10 分で全文も読めますが、新しい回は月の初めの日だけです。条件 B に合いません。" },
          { t: "Night Train", why: "毎週木曜に出て台本も読めますが、1 時間近くかかります。条件 A に合いません。" } ] } ] },

    { id: "h", no: "第 5 問", title: "エレベーターと階の値打ち", pt: 16, min: 6,
      lead: ["大学で、エレベーターの歴史についての講義を、ワークシートにメモを取りながら聞く。先にワークシートと、問 1 から問 3 までを読むこと。問 4 と問 5 には、別の音声がある。どの音声も 1 回だけ聞く。",
        { n: 1, koe: [["", "Imagine the top floor of a tall building. You may think of an expensive hotel or a restaurant with a wonderful view. But a hundred and seventy years ago, in a city like New York, the top was the last place rich people wanted to be. Buildings had five or six floors, and everyone used the stairs. So families with money lived near the street, and the small rooms under the roof were often for their servants. Machines for lifting things already existed. In fact, they are more than two thousand years old. But people were afraid to ride in them. What if the rope broke? In the 1850s, a man named Otis found an answer. He stood on a platform high above a crowd and had the rope cut. The platform dropped only a little and then stopped. His new brake had caught it. After that, people slowly began to trust elevators. Then something interesting happened. When nobody had to climb, people noticed that the upper floors were bright, quiet, and full of fresh air. Over the years, the rooms that used to be the cheapest became the most expensive. In a way, the elevator turned buildings upside down. How does an elevator work? A heavy weight hangs on the other end of the rope. When the elevator goes up, the weight comes down. The two almost balance, so the motor doesn't need much power. Today, the common complaint is not about danger but about waiting. More elevators would help, but they take up space. So some owners put mirrors beside the doors. While people look at themselves, they forget the time. They wait just as long as before, but they complain less."]] } ],
      table: { cap: "Worksheet", head: ["Topic", "Notes"], rows: [["Main point", "The elevator changed（問\u00a01）."], ["Before elevators", "Rooms under the roof: for（問\u00a02\u00a0ア）"], ["Otis in the 1850s", "The platform was safe even without the（問\u00a02\u00a0イ）."], ["The heavy weight", "The motor needs（問\u00a03\u00a0ウ） power."], ["Mirrors by the doors", "The waiting time is（問\u00a03\u00a0エ）."]] },
      qs: [
        { type: "choice", pt: 3, unit: "kiku", to: 7, q: "ワークシートの（問\u00a01）に入るものを選べ。\nThe elevator changed (　　　　).", opts: [
          { t: "which part of a building people valued", ok: true, why: "いちばん安かった上の階が、いちばん高くなりました。turned buildings upside down は、値打ちの上下が入れかわったことを言っています。" },
          { t: "which part of a city rich people moved to", why: "変わったのは、町の中の場所でなく、建物の中の階の値打ちです。" },
          { t: "how builders carried heavy things upstairs", why: "物を持ち上げる機械は、2000 年以上前からありました。講義は、人が乗るようになった後の変化を話しています。" },
          { t: "how servants cleaned the rooms of a building", why: "servants（使用人）は、屋根の下に住んでいた人として出てくるだけです。掃除の話はありません。" } ] },
        { type: "digits", pt: 2, unit: "kiku", to: 7, q: "ワークシートの（問\u00a02\u00a0ア）に [ア]、（問\u00a02\u00a0イ）に [イ] を入れよ。2 つとも合って 2 点である。", ans: { "ア": 4, "イ": 3 },
          sets: [ { for: ["ア", "イ"], opts: ["brake", "guests", "motor", "rope", "servants", "shops"] } ],
          traps: [["ア", 1, "ホテルは、いまの最上階の例です。昔の屋根の下の部屋は、for their servants（使用人のため）でした。"], ["ア", 5, "店が入っていたという話はありません。屋根の下は、使用人の部屋でした。"], ["イ", 0, "brake（ブレーキ）は、台を止めた物です。これがないと落ちてしまいます。"], ["イ", 2, "motor が出てくるのは、重りの説明のときです。オーティスが切らせたのは rope（綱）です。"]],
          after: "お金のある家族は通りに近い階に住み、屋根の下は使用人（servants）の部屋でした。オーティスは綱（rope）を切らせ、それでもブレーキで台が止まることを見せました。" },
        { type: "digits", pt: 2, unit: "kiku", to: 7, q: "ワークシートの（問\u00a03\u00a0ウ）と（問\u00a03\u00a0エ）に入る語を選べ。2 つとも合って 2 点である。\nウ：[ウ]\nエ：[エ]", ans: { "ウ": 1, "エ": 5 },
          sets: [ { for: ["ウ", "エ"], opts: ["extra", "less", "longer", "more", "shorter", "the same"] } ],
          traps: [["ウ", 3, "重りが付くと重くなる、と考えた答えです。人の乗る箱と重りがほぼつり合うので、力は少なくてすみます。"], ["ウ", 5, "doesn't need much power（あまり力が要らない）と言っています。"], ["エ", 4, "短く感じるだけで、時間は変わりません。They wait just as long as before と言っています。"], ["エ", 2, "just as long as before は「前とちょうど同じ長さ」です。long だけを聞くと取り違えます。"]],
          after: "人の乗る箱と重りがほぼつり合うので、モーターの力は少なくて（less）すみます。鏡を付けても、待つ時間は just as long as before、つまり同じ（the same）です。減ったのは不満です。" },
        { type: "choice", pt: 4, unit: "kiku", to: 5, q: "講義の後の、2 人の学生の発言を順に聞け。はじめに男性、次に女性が話す。講義の内容に合うのはどの発言か。",
          fig: { n: 1, koe: [["M", "Otis used a rope that was too strong to break. That's why people felt safe in his elevators."], ["W", "I'm surprised that rooms full of light and fresh air once cost less than rooms near the street."]] },
          opts: [
            { t: "女性の発言だけ", ok: true, why: "上の階は明るく空気もよいのに、昔はいちばん安い部屋でした。女性の発言は合います。男性の発言は合いません。オーティスは綱を切らせ、切れてもブレーキで止まることを見せました。" },
            { t: "男性の発言だけ", why: "綱が強かったから安全だ、という話ではありません。綱が切れても止まるブレーキが、答えでした。" },
            { t: "2 人の発言の両方", why: "男性の発言が合いません。had the rope cut は「綱を切らせた」です。" },
            { t: "どちらの発言も合わない", why: "女性の発言は合っています。used to be the cheapest（前はいちばん安かった）と言っています。" } ] },
        { type: "choice", pt: 5, unit: "yomi2", to: 7, q: "講義の後で、2 人の学生が、下のグラフを見ながら話している。グラフと講義の内容から、どのようなことが言えるか。最も適切なものを選べ。",
          fig: [{ n: 1, koe: [["M", "This graph shows the rent in one old building, before and after it got an elevator."], ["W", "The second floor didn't change much, did it?"], ["M", "No. But look at the sixth floor. And nobody made the rooms any larger."], ["W", "Then why did people start paying so much for them?"], ["M", "Well, remember what we heard about the upper floors."]] }, yachin],
          opts: [
            { t: "The sixth floor gained the most, as people could enjoy its good points without climbing.", ok: true, why: "グラフでは 6 階が 12 ドルから 62 ドルへ、いちばん上がりました。講義では、階段を上らなくてよくなり、明るさ、静かさ、空気のよさに人が気づいたと言っています。" },
            { t: "The sixth floor gained the most, as the owner turned its small rooms into much larger ones.", why: "前半はグラフと合いますが、会話で nobody made the rooms any larger（部屋は広くしていない）と言っています。" },
            { t: "The second floor became much cheaper, as rich families moved to the upper floors.", why: "2 階は 40 ドルから 42 ドルです。安くなっていません。" },
            { t: "All the floors gained by about the same amount, as everyone could use the elevator.", why: "2 階は 2 ドル、6 階は 50 ドルの上がり方です。階によって大きく違います。" } ] } ] },

    { id: "i", no: "第 6 問 A", title: "描くか、撮るか", pt: 6, min: 2,
      lead: ["Matt と Wanda が、植物園（botanical garden）へ行く前に話している。2 人の対話を聞き、問 1 と問 2 の答えとして最も適切なものを 1 つずつ選べ。音声は 1 回だけ聞く。",
        { n: 1, koe: [["Matt", "I've charged my camera for our trip to the botanical garden, Wanda."], ["Wanda", "I'm taking my sketchbook instead, Matt."], ["Matt", "You're going to draw? That takes so long. I can easily take a hundred pictures in an hour."], ["Wanda", "And how many of them do you look at later?"], ["Matt", "Well, not many. But I'm terrible at drawing."], ["Wanda", "It doesn't have to be a good picture. When you draw a flower, you have to look at it again and again. You begin to see how many petals it has, and how the leaves are joined to it."], ["Matt", "I've never counted petals in my life. Still, I want to remember the colors, and we can't carry paints."], ["Wanda", "That's true. I only have pencils."], ["Matt", "Then how about this? We each choose one flower and draw it before lunch. After that, we take pictures of everything we like."], ["Wanda", "All right. Could you photograph my flower, too? I'll add the colors at home."], ["Matt", "Sure, if you give me a few pages of your sketchbook."]] } ],
      qs: [
        { type: "choice", pt: 3, unit: "kiku", to: 5, q: "What is Wanda's main point about drawing?", opts: [
          { t: "It helps people notice small things.", ok: true, why: "描くには何度も見なければならず、花びらの数や葉の付き方が見えてくる、と言っています。それをまとめた言い方です。" },
          { t: "It is quicker than taking pictures.", why: "時間がかかる（takes so long）と言ったのは Matt で、向きも逆です。" },
          { t: "It should be done by skilled people.", why: "It doesn't have to be a good picture.（うまい絵でなくてよい）と言っています。" },
          { t: "It is the best way to remember colors.", why: "色を覚えておきたいと言ったのは Matt です。Wanda は鉛筆しか持っていません。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 4, q: "What did Matt and Wanda decide to do at the garden?", opts: [
          { t: "Draw first and take pictures later", ok: true, why: "昼までに花を 1 つずつ描き、その後で写真を撮るという Matt の案に、Wanda が All right. と答えています。" },
          { t: "Take pictures of flowers before lunch", why: "昼の前にするのは、絵を描くことです。写真は After that です。" },
          { t: "Draw as many flowers as they can", soto: 1, why: "描くのは 1 人 1 つ（each choose one flower）です。" },
          { t: "Paint flowers with bright colors", why: "絵の具は持って行けません。Wanda が色を付けるのは、家に帰ってからです。" } ] } ] },

    { id: "j", no: "第 6 問 B", title: "曲がったにんじん", pt: 8, min: 3,
      lead: ["Max、Wendy、Willow の 3 人が、市場で、曲がった（crooked）にんじんを見ながら話している。会話を聞き、問 1 と問 2 の答えとして最も適切なものを 1 つずつ選べ。音声は 1 回だけ聞く。",
        { n: 1, koe: [["Max", "Look, Wendy. These crooked carrots are much cheaper than the straight ones."], ["Wendy", "But they're hard to peel, Max. It takes me twice as long."], ["Willow", "I always buy them. They taste the same, and if you wash them well, you don't have to peel them. My uncle, who grows carrots, has to throw away one in five just because of its shape. Shops won't take them."], ["Max", "One in five? That's a lot, Willow."], ["Willow", "It is. All the water and work that he put into them is wasted, too."], ["Wendy", "I didn't know that. But if they sell at such a low price, can farmers earn enough?"], ["Willow", "They earn more than they do from carrots in the garbage, Wendy."], ["Max", "That makes sense. I'm making soup tonight, and nobody will see the shape. I'll take a bag."], ["Wendy", "Soup is easy, Max. My plan is different. It's my brother's birthday tomorrow, and I'm going to cut carrots into flowers for his salad."], ["Willow", "Flowers? Then you need thick, straight ones."], ["Wendy", "I'm afraid so. I'll buy those today. Next time I make soup, I'll think of your uncle."], ["Willow", "That's fine. Max, shall we share this big bag? It's even cheaper."], ["Max", "Good idea. I'll carry it, because I came by bicycle."]] } ],
      qs: [
        { type: "choice", pt: 4, unit: "kiku", to: 8, q: "会話の終わりで、きょう曲がったにんじんを買うことにしているのは、3 人のうち何人か。", opts: [
          { t: "2 人", ok: true, why: "Max はスープに使うので買うと言い、Willow は大きな袋を Max と分けます。Wendy は、花の形に切るために、まっすぐなものを買います。" },
          { t: "0 人", why: "Max が I'll take a bag. と言い、終わりに Willow と分けることになりました。" },
          { t: "1 人", why: "Willow も、shall we share this big bag? と言って、Max といっしょに買います。" },
          { t: "3 人", why: "Wendy は I didn't know that. と話を聞きましたが、きょうはまっすぐなものを買います。曲がったものは、次にスープを作るときの話です。" } ] },
        { type: "choice", pt: 4, unit: "kiku", to: 8, q: "Willow の意見の根拠になる図を選べ。図の数は、この問題のために作ったものである。", opts: [
          { ...bou("棒グラフ。1 つの農場のにんじん。使われる物が 80%、捨てられる物が 20%", "Carrots (%)", [["used", 64, "80"], ["wasted", 16, "20"]], "on one farm"), ok: true, why: "Willow は、おじの畑で 5 本に 1 本（20%）が、形のために捨てられると言っています。だから曲がったものを買う、という意見です。" },
          { ...bou("棒グラフ。にんじん 1 袋の値段。まっすぐな物が 200 円、曲がった物が 120 円", "Price (yen)", [["straight", 64, "200"], ["crooked", 38, "120"]], "for one bag"), why: "曲がったもののほうが安いと言ったのは Max です。Willow が安いと言ったのは、大きな袋のことです。" },
          { ...bou("棒グラフ。にんじんの皮をむく時間。まっすぐな物が 2 分、曲がった物が 4 分", "Time to peel", [["straight", 32, "2"], ["crooked", 64, "4"]], "minutes"), why: "皮をむくのに 2 倍かかると言ったのは Wendy です。買わない側の理由になります。" },
          { ...bou("棒グラフ。農家の収入。2015 年が 100、2025 年が 80", "Farm income", [["2015", 64, "100"], ["2025", 51, "80"]], "2015 = 100"), why: "農家の収入を心配したのは Wendy です。収入が何年かで減ったという話は、だれもしていません。" } ] } ] } ]
});
}
