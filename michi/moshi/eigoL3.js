/* 共通テストの通し：英語リスニング 第 3 回。英文、設問、解説、図、表はすべて自作。設計と確かめは review/moshi-eigoL3.md */
{
/* 人。足もとが (x, y)、高さ 44。A は手の先の場所。long は長い髪 */
const hito = (z, x, y, long, A) => [long ? z.path(`M${x - 9} ${y - 38}A9 9 0 0 1 ${x + 9} ${y - 38}L${x + 10} ${y - 23}L${x - 10} ${y - 23}Z`, "solid") : "", z.line(x, y - 32, x, y - 14, "bold"), z.line(x, y - 14, x - 6, y, "bold"), z.line(x, y - 14, x + 6, y, "bold"), A.map(([a, b]) => z.line(x, y - 26, a, b, "bold")), z.circle(x, y - 38, 6, "hole"), z.path(`M${x - 6} ${y - 39}A6 6 0 0 1 ${x + 6} ${y - 39}Z`, "solid")];
const e = (t, f) => ({ t, draw: z => z.svg(130, 116, f(z)) });

/* 第 1 問 B */
const yuki = (z, x, h, maki) => { const r = h * .3, s = h * .2, y = 106; return [z.circle(x, y - r, r, "hole"), z.circle(x, y - r, r), z.circle(x, y - 2 * r - s * .85, s, "hole"), z.circle(x, y - 2 * r - s * .85, s), z.circle(x - s * .35, y - 2 * r - s, 1.8, "solid"), z.circle(x + s * .35, y - 2 * r - s, 1.8, "solid"), maki ? [z.line(x - s * .95, y - 2 * r + 1, x + s * .95, y - 2 * r + 1, "bold"), z.rect(x - s, y - 2 * r - 3, 2 * s, 7, "main solid"), z.rect(x + s * .2, y - 2 * r + 2, 7, h * .24, "main solid")] : ""]; };
const yukidaruma = (t, hidari, takai) => e(t, z => [z.line(2, 106, 128, 106), yuki(z, 36, hidari ? 96 : 48, hidari === takai), yuki(z, 96, hidari ? 48 : 96, hidari !== takai)]);
const sharin = (z, x) => [z.circle(x, 94, 7, "hole"), z.circle(x, 94, 7, "bold")];
const kuruma = (z, x, ushiro) => [z.path(`M${x} 92V74H${x + 9}L${x + 15} 62H${x + 31}L${x + 37} 74H${x + 50}V92Z`, "hole"), z.path(`M${x} 92V74H${x + 9}L${x + 15} 62H${x + 31}L${x + 37} 74H${x + 50}V92Z`, "main area"), z.path(`M${x} 92V74H${x + 9}L${x + 15} 62H${x + 31}L${x + 37} 74H${x + 50}V92Z`), z.line(x + 23, 63, x + 23, 74, "thin"), z.line(x + 9, 74, x + 37, 74, "thin"), sharin(z, x + 11), sharin(z, x + 39), ushiro ? z.line(x + 10, 73, x + 2, 52, "bold") : z.line(x + 37, 73, x + 46, 53, "bold")];
const torakku = (z, x) => [z.rect(x, 44, 42, 48, "hole"), z.rect(x, 44, 42, 48, "area"), z.rect(x, 44, 42, 48), z.path(`M${x + 44} 92V60H${x + 56}L${x + 64} 76V92Z`), z.path(`M${x + 48} 75V64H${x + 54}L${x + 59} 75Z`, "thin"), sharin(z, x + 12), sharin(z, x + 52)];
const michi = (t, ushiro, nimotsu) => e(t, z => [z.line(1, 101, 129, 101), ushiro ? [kuruma(z, 4, nimotsu), torakku(z, 62)] : [torakku(z, 2), kuruma(z, 76, nimotsu)], z.arrow(48, 22, 84, 22, "main")]);
const futari = (t, bouOnna, kabanOtoko) => e(t, z => z.group("translate(2 113) scale(1.75)", z.line(0, 0, 72, 0, "thin"),
  hito(z, 18, 0, true, [[8, -14], [28, -14]]), hito(z, 52, 0, false, [[42, -14], [62, -14]]),
  (x => [z.path(`M${x - 6} -42V-49Q${x} -53 ${x + 6} -49V-42Z`, "main solid"), z.line(x - 11, -42, x + 11, -42, "main bold")])(bouOnna ? 18 : 52),
  (x => [z.path(`M${x - 3} -9V-12Q${x} -16 ${x + 3} -12V-9`), z.rect(x - 6, -9, 12, 8, "hole"), z.rect(x - 6, -9, 12, 8, "main area"), z.rect(x - 6, -9, 12, 8)])(kabanOtoko ? 62 : 8)));
const ie = (z, x, aku) => [z.poly([[x - 4, 52], [x + 27, 26], [x + 58, 52]], "area"), z.poly([[x - 4, 52], [x + 27, 26], [x + 58, 52]]), z.rect(x, 52, 54, 46), aku ? [z.rect(x + 31, 66, 16, 32, "solid"), z.poly([[x + 31, 66], [x + 22, 71], [x + 22, 104], [x + 31, 98]], "hole"), z.poly([[x + 31, 66], [x + 22, 71], [x + 22, 104], [x + 31, 98]])] : [z.rect(x + 31, 66, 16, 32), z.circle(x + 44, 83, 1.6, "solid")]];
const ki = (z, x) => [z.rect(x + 7, 88, 5, 22, "hole"), z.rect(x + 7, 88, 5, 22, "solid"), z.circle(x + 9, 76, 14, "hole"), z.circle(x + 9, 76, 14, "main area"), z.circle(x + 9, 76, 14)];
const ieKi = (t, aku, k) => e(t, z => [z.line(1, 98, 129, 98), ie(z, 5, aku === 0), ie(z, 71, aku === 1), k.map(i => ki(z, [8, 74][i]))]);

/* 第 2 問 */
const shisei = (t, kata, ue) => e(t, z => [z.line(20, 110, 110, 110), z.line(65, 38, 65, 72, "bold"), z.line(65, 72, 65, 109, "bold"), z.line(65, 109, 73, 109, "bold"), kata ? [z.line(65, 72, 87, 84, "bold"), z.line(87, 84, 69, 95, "bold")] : [z.line(65, 72, 78, 109, "bold"), z.line(78, 109, 86, 109, "bold")],
  ue ? [z.chain([[65, 44], [49, 27], [65, 5]], "bold"), z.chain([[65, 44], [81, 27], [65, 5]], "bold")] : z.line(27, 45, 103, 45, "bold"), z.circle(65, 28, 10, "hole"), z.circle(65, 28, 10)]);
const tatemono = { t: "3 階建ての建物の図。どの階にも窓が 4 つ並ぶ。2 階の左から 2 番目の窓に花がある。①は 2 階の左はし、②は 2 階の左から 3 番目、③は 2 階の右はし、④は 1 階の右はしの窓。",
  draw: z => z.svg(300, 190, z.line(6, 182, 294, 182), z.rect(30, 14, 240, 168), z.line(24, 14, 276, 14, "bold"), [[30, "3 階"], [84, "2 階"], [138, "1 階"]].map(([y]) => [0, 1, 2, 3].map(i => z.rect(48 + 58 * i, y, 32, 32, i === 1 && y === 84 ? "area" : "thin"))),
    z.rect(106, 84, 32, 32, "thin"), z.rect(102, 116, 40, 8, "area"), z.rect(102, 116, 40, 8), [109, 122, 135].map(x => [z.line(x, 116, x, 108), [[0, -5], [5, 0], [0, 5], [-5, 0]].map(([a, b]) => z.circle(x + a * .7, 104 + b * .7, 3, "main solid")), z.circle(x, 104, 2, "hole")]),
    [["①", 64, 107], ["②", 180, 107], ["③", 238, 107], ["④", 238, 161]].map(([n, x, y]) => z.text(x, y, n, "middle", 20))) };
const tokei = (h, m) => ({ ...e(`${h} 時 ${m} 分をさす時計`, z => { const at = (a, r) => [65 + r * Math.sin(a * Math.PI / 180), 58 - r * Math.cos(a * Math.PI / 180)]; return [z.circle(65, 58, 52), Array.from({ length: 12 }, (_, i) => z.line(...at(30 * i, 47), ...at(30 * i, 52))), [["12", 0], ["3", 90], ["6", 180], ["9", 270]].map(([n, a]) => { const [x, y] = at(a, 38); return z.text(x, y + 5, n); }), z.line(65, 58, ...at(30 * h + m / 2, 21), "bold"), z.line(65, 58, ...at(6 * m, 32), "main"), z.circle(65, 58, 3, "solid")]; }) });

/* 第 4 問 A〔1〕のグラフ */
const nomimono = { t: "折れ線グラフ。横が季節、縦が 1 日に売れた数。アは春 36、夏 72、秋 18、冬 6。イは春 9、夏 20、秋 38、冬 50。ウは春 60、夏 50、秋 58、冬 64。エは春 27、夏 4、秋 26、冬 37。", cap: "Cups Sold per Day（この問題のために作った数）",
  draw: z => z.graph(320, 240, { x: [.7, 4.4], y: [0, 80], o: false, grid: [1, 10], name: ["Season", "Cups"], xt: [[1, "spring"], [2, "summer"], [3, "fall"], [4, "winter"]], yt: [[20, "20"], [40, "40"], [60, "60"], [80, "80"]] }, G => [["ア", [36, 72, 18, 6], "dash", true], ["イ", [9, 20, 38, 50], "bold", false], ["ウ", [60, 50, 58, 64], "", false], ["エ", [27, 4, 26, 37], "main dash", false]].map(([n, V, c, o]) => [G.chain(V.map((v, i) => [i + 1, v]), c), V.map((v, i) => G.dot(i + 1, v, o)), G.text(4, V[3], n, 14, 5)])) };

/* 第 5 問のグラフ、第 6 問 B の図 */
const mizu = { t: "折れ線グラフ。横が午前 0 時からの時間、縦が 1 秒に流れる水の量（リットル）。池より上流は、0 時に 10、3 時間後に 60 まで上がり、6 時間後 40、9 時間後 22、12 時間後 14、15 時間後 11、その後は 10。池より下流は、0 時に 10、3 時間後 14、6 時間後 24、9 時間後に 30 まで上がり、12 時間後 29、15 時間後 25、18 時間後 21、21 時間後 18、24 時間後 16。", cap: "Water in One Stream after Heavy Rain（この問題のために作った数）",
  draw: z => z.graph(320, 220, { x: [0, 25], y: [0, 70], o: false, grid: [3, 10], name: ["Hours after midnight", "Water (liters per second)"], xt: [[6, "6"], [12, "12"], [18, "18"], [24, "24"]], yt: [[20, "20"], [40, "40"], [60, "60"]] }, G => { const A = [10, 60, 40, 22, 14, 11, 10, 10, 10], B = [10, 14, 24, 30, 29, 25, 21, 18, 16]; return [G.chain(A.map((v, i) => [3 * i, v])), A.map((v, i) => G.dot(3 * i, v)), G.chain(B.map((v, i) => [3 * i, v]), "dash"), B.map((v, i) => G.dot(3 * i, v, true)), G.text(9.4, 52, "above the ponds"), G.text(15.4, 35, "below the ponds")]; }) };
const bou = (t, title, B, low) => ({ t, draw: z => z.svg(130, 142, z.text(65, 14, title), z.line(8, 104, 126, 104), B.map(([n, v, s], i) => { const x = 36 + 60 * i; return [z.rect(x - 14, 104 - v, 28, v, "area"), z.rect(x - 14, 104 - v, 28, v), z.text(x, 99 - v, s), z.text(x, 119, n, "middle", 13)]; }), z.text(65, 137, low, "middle", 13)) });

const SHOU = ["mug", "nothing", "pen", "picture book", "postcard", "towel"], shou = (ok, W, S = []) => SHOU.map(t => t === ok ? { t, ok: true, why: W[t] } : { t, ...(S.includes(t) ? { soto: 1 } : {}), why: W[t] });

MOSHI.add({
  sub: "eigo", id: "eigoL3", name: "英語リスニング 第 3 回", min: 30, full: 100, order: 2.7,
  note: "共通テストと同じ時間、配点、長さで解く、自作の問題です。音声は端末の読み上げで、聞こえ方を人の耳では確かめていません。ボタンの横に書いた回数だけ聞くと、本番に近くなります。英文は、採点の後に読んで確かめてください。",
  parts: [
    { id: "a", no: "第 1 問 A", title: "短い発話と文", pt: 16, min: 2,
      lead: ["第 1 問 A は、問 1 から問 4 までの 4 問である。英語を聞き、それぞれの内容と最もよく合っているものを 1 つ選べ。音声は 2 回ずつ聞く。"],
      qs: [
        { type: "choice", pt: 4, unit: "juntai", to: 3, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["W", "I'm late because I stopped to help a man change a tire."]] },
          opts: [
            { t: "The speaker helped someone on the way.", ok: true, why: "stopped to help は「手伝うために止まった」です。来る途中で、男の人のタイヤの交換を手伝ったので遅れました。" },
            { t: "The speaker gave up helping a man.", why: "手伝うのをやめたなら stopped helping です。to help は「手伝うために」です。" },
            { t: "The speaker had trouble with her own car.", soto: 1, why: "タイヤをかえていたのは a man です。話し手の車のことは言っていません。" },
            { t: "The speaker came too late to help a man.", why: "遅れたのは、手伝った後で着いた所です。手伝いには間に合っています。" } ] },
        { type: "choice", pt: 4, unit: "jodoushi", to: 6, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["M", "Ken can't have finished his report yet. He only started writing it this morning."]] },
          opts: [
            { t: "The speaker is sure that the report isn't done.", ok: true, why: "can't have finished は「終えたはずがない」です。けさ書き始めたばかりなので、まだできていないと強く考えています。" },
            { t: "The speaker won't let Ken finish the report.", why: "can't を「してはいけない」と取った読み方です。後ろが have finished なので、過去のことの推量です。" },
            { t: "The speaker heard that Ken finished the report.", why: "can't を聞き落とした読み方です。終えたはずがないと言っています。" },
            { t: "The speaker doesn't know when Ken started writing.", soto: 1, why: "2 文目で、けさ書き始めたと言っています。" } ] },
        { type: "choice", pt: 4, unit: "goku", to: 5, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["W", "My husband has never been to Canada, and neither have I. Our daughter lives there now."]] },
          opts: [
            { t: "The speaker and her husband haven't visited Canada.", ok: true, why: "neither have I は「私も行ったことがない」です。否定の文を受けて、同じことが話し手にも当てはまると言っています。" },
            { t: "The speaker has visited Canada without her husband.", why: "neither have I を「でも私は行った」と取った読み方です。neither には否定が入っています。" },
            { t: "The speaker's daughter has come back from Canada.", soto: 1, why: "Our daughter lives there now. なので、娘はいまもカナダに住んでいます。" },
            { t: "The speaker's whole family used to live in Canada.", why: "住んでいるのは娘だけです。夫も話し手も、行ったことがありません。" } ] },
        { type: "choice", pt: 4, unit: "hikaku", to: 5, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["M", "The longer we wait, the more the tickets will cost. Let's buy them tonight."]] },
          opts: [
            { t: "Tickets are cheaper now than they will be later.", ok: true, why: "the longer …, the more … は「長く待つほど、その分だけ高くなる」です。いまがいちばん安いので、今夜買おうと言っています。" },
            { t: "Tickets will become cheaper if people wait.", why: "向きが逆です。待つほど the more … cost（多くかかる）と言っています。" },
            { t: "The speaker has been waiting in a long line.", why: "longer は、買うのを待つ時間のことです。列に並んだ話は出てきません。" },
            { t: "The speaker wants to buy more tickets than before.", why: "more は値段が高くなることです。買う枚数の話ではありません。" } ] } ] },

    { id: "b", no: "第 1 問 B", title: "短い発話と絵", pt: 12, min: 2,
      lead: ["第 1 問 B は、問 1 から問 4 までの 4 問である。英語を聞き、それぞれの内容と最もよく合っている絵を 1 つ選べ。音声は 2 回ずつ聞く。"],
      qs: [
        { type: "choice", pt: 3, unit: "hikaku", to: 1, q: "最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["M", "The snowman on the left is twice as tall as the other, but only the short one has a scarf."]] },
          opts: [
            { ...yukidaruma("左に高い雪だるま、右に低い雪だるま。右の低いほうだけがマフラーを巻いている", true, false), ok: true, why: "on the left is twice as tall なので、左が 2 倍の高さです。only the short one なので、マフラーは右の低いほうだけです。" },
            { ...yukidaruma("左に高い雪だるま、右に低い雪だるま。左の高いほうだけがマフラーを巻いている", true, true), soto: 1, why: "高さは合いますが、マフラーが逆です。only the short one（低いほうだけ）と言っています。" },
            { ...yukidaruma("左に低い雪だるま、右に高い雪だるま。左の低いほうだけがマフラーを巻いている", false, false), why: "左右が逆です。on the left が 2 倍高いほうです。" },
            { ...yukidaruma("左に低い雪だるま、右に高い雪だるま。右の高いほうだけがマフラーを巻いている", false, true), why: "高さの左右も、マフラーを巻いたほうも違います。" } ] },
        { type: "choice", pt: 3, unit: "juntai", to: 4, q: "矢印は、車とトラックの前の向きを表す。最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["W", "The car parked behind the truck has its trunk open."]] },
          opts: [
            { ...michi("トラックの後ろに車が止まっている。車の後ろのふたが開いている", true, true), ok: true, why: "parked behind the truck は the car の説明で、「トラックの後ろに止めてある車」です。trunk は車の後ろの荷物入れです。" },
            { ...michi("トラックの前に車が止まっている。車の後ろのふたが開いている", false, true), why: "荷物入れは合いますが、車がトラックの前にあります。behind は「後ろに」です。" },
            { ...michi("トラックの後ろに車が止まっている。車の前のふたが開いている", true, false), soto: 1, why: "場所は合いますが、開いているのは前のふた（hood）です。" },
            { ...michi("トラックの前に車が止まっている。車の前のふたが開いている", false, false), why: "車の場所も、開いている所も違います。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 1, q: "髪の長いほうが女の子、短いほうが男の子である。最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["M", "He's put his hat on her head, and he's holding her bag."]] },
          opts: [
            { ...futari("髪の長い子がぼうしをかぶり、髪の短い子がかばんを持っている", true, true), ok: true, why: "on her head なので、ぼうしは女の子の頭にあります。he's holding her bag なので、かばんは男の子が持っています。his、her、he は弱く読まれるので、強い語の hat、head、holding、bag と組にして聞きます。" },
            { ...futari("髪の長い子がぼうしをかぶり、かばんも持っている", true, false), why: "ぼうしは合いますが、かばんを持っているのは he（男の子）です。her は、だれのかばんかを言っています。" },
            { ...futari("髪の短い子がぼうしをかぶり、かばんも持っている", false, true), why: "かばんは合いますが、ぼうしは on her head（女の子の頭）です。" },
            { ...futari("髪の短い子がぼうしをかぶり、髪の長い子がかばんを持っている", false, false), why: "ぼうしも、かばんも、2 人が逆です。" } ] },
        { type: "choice", pt: 3, unit: "kankei", to: 2, q: "最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["W", "The house whose door is open has no tree in front of it."]] },
          opts: [
            { ...ieKi("左の家はドアが開いていて、前に木がない。右の家はドアが閉まり、前に木がある", 0, [1]), ok: true, why: "whose door is open は the house の説明で、「ドアが開いている家」です。その家の前に木がないのは、この絵だけです。" },
            { ...ieKi("左の家はドアが開いていて、前に木がある。右の家はドアが閉まり、前に木がない", 0, [0]), why: "木がないのは、ドアの閉まった家のほうです。" },
            { ...ieKi("右の家はドアが開いていて、前に木がある。左の家はドアが閉まり、前に木がない", 1, [1]), why: "木がないのは、ドアの閉まった左の家です。ドアの開いた右の家の前には、木があります。" },
            { ...ieKi("右の家はドアが開いている。左の家はドアが閉まっている。どちらの家の前にも木がある", 1, [0, 1]), soto: 1, why: "どちらの家の前にも木があります。has no tree を聞き落とした読み方です。" } ] } ] },

    { id: "c", no: "第 2 問", title: "対話と絵", pt: 12, min: 3,
      lead: ["第 2 問は、問 1 から問 3 までの 3 問である。それぞれの問について、対話の場面が日本語で書かれている。対話とそれについての問いを聞き、答えとして最も適切なものを 1 つ選べ。音声は 2 回ずつ聞く。"],
      qs: [
        { type: "choice", pt: 4, unit: "kiku", to: 4, q: "女性が、男性に体操を教えている。",
          fig: { n: 2, koe: [["W", "Stand on one leg and hold your arms out."], ["M", "Like this?"], ["W", "Yes. Now put your hands together above your head, but keep your foot up."], ["M", "This is hard!"], ["Q", "Which picture shows the man at the end?"]] },
          opts: [
            { ...shisei("片足で立ち、頭の上で両手を合わせている", true, true), ok: true, why: "手は「横に広げる」から「頭の上で合わせる」に変わりました。足は keep your foot up（上げたまま）なので、片足立ちのままです。" },
            { ...shisei("片足で立ち、両腕を横に広げている", true, false), why: "はじめの形です。Now の後で、手を頭の上で合わせるように言われました。" },
            { ...shisei("両足で立ち、頭の上で両手を合わせている", false, true), soto: 1, why: "手は合いますが、足が下りています。keep your foot up と言っています。" },
            { ...shisei("両足で立ち、両腕を横に広げている", false, false), why: "足も手も違います。片足立ちは、はじめから終わりまで同じです。" } ] },
        { type: "choice", pt: 4, unit: "kiku", to: 3, q: "2 人が、男性の住む建物を外から見ている。",
          fig: [{ n: 2, koe: [["W", "Which window is yours? The one with the flowers?"], ["M", "No, that's my neighbor's. Mine's on the same floor, two windows to the right."], ["W", "Oh, the last one."], ["M", "Yes. I get a lot of sun."], ["Q", "Which window is the man's?"]] }, tatemono],
          opts: [
            { t: "①", soto: 1, why: "花の窓の左どなりです。男性は to the right（右へ）と言っています。" },
            { t: "②", why: "花の窓のすぐ右です。two windows to the right は「右へ 2 つ」です。" },
            { t: "③", ok: true, why: "花の窓と同じ階で、右へ 2 つ行った窓です。その階のはしになるので、女性は the last one と言っています。" },
            { t: "④", soto: 1, why: "右はしですが、1 つ下の階です。on the same floor（同じ階）と言っています。" } ] },
        { type: "choice", pt: 4, unit: "kiku", to: 3, q: "駅の前の店で、2 人が壁の時計を見ている。",
          fig: { n: 2, koe: [["M", "Oh, no! It's half past four. We've missed our train."], ["W", "Don't worry. That clock is fifteen minutes fast."], ["M", "Then we still have ten minutes."], ["W", "Yes. Finish your tea."], ["Q", "Which clock shows the right time now?"]] },
          opts: [
            { ...tokei(4, 15), ok: true, why: "店の時計は 4 時 30 分をさしていますが、15 分進んでいます。正しい時刻は、15 分前の 4 時 15 分です。" },
            { ...tokei(4, 25), why: "電車の時刻です。4 時 15 分から、あと 10 分あると言っています。" },
            { ...tokei(4, 30), why: "店の時計がさしている時刻です。fast は「進んでいる」です。" },
            { ...tokei(4, 45), why: "15 分を足した時刻です。進んでいる時計なので、引きます。" } ] } ] },

    { id: "d", no: "第 3 問", title: "短い対話", pt: 18, min: 5,
      lead: ["第 3 問は、問 1 から問 6 までの 6 問である。それぞれの問について、対話の場面が日本語で書かれている。対話を聞き、問いの答えとして最も適切なものを 1 つ選べ。音声は 1 回だけ聞く。"],
      qs: [
        { type: "choice", pt: 3, unit: "kiku", to: 3, q: "男性が、水族館で入場券を買っている。\nHow much will the man pay?",
          fig: { n: 1, koe: [["M", "Two adults and three children, please."], ["W", "A family ticket is cheaper. It's thirty dollars for two adults and up to three children."], ["M", "Great. Oh, my mother's coming, too. She's seventy."], ["W", "Adults are twelve dollars each, but people over sixty-five pay half."], ["M", "Then one family ticket and one for her, please."]] },
          opts: [
            { t: "36 dollars", ok: true, why: "家族の券が 30 ドルです。母は 70 歳なので、12 ドルの半分の 6 ドルです。合わせて 36 ドルです。" },
            { t: "15 dollars", why: "家族の券の 30 ドルを半分にした額です。半分になるのは、母の 1 人分です。" },
            { t: "30 dollars", why: "家族の券だけの額です。母の分の 6 ドルを足します。" },
            { t: "42 dollars", why: "母の分を、半分にしないで 12 ドルのまま足した額です。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 5, q: "映画を見る約束をした 2 人が、電話で話している。\nWhy can't the man find the woman?",
          fig: { n: 1, koe: [["W", "Where are you? The movie starts in five minutes."], ["M", "I'm in front of the theater, but the doors are locked."], ["W", "Locked? I'm standing in a long line here."], ["M", "That's strange. There's nobody around me."], ["W", "Oh, you're at the old one! They moved across the river last month."], ["M", "Oh, no. Go in without me."]] },
          opts: [
            { t: "The theater is now in a different place.", ok: true, why: "They moved across the river last month. なので、映画館は川の向こうへ移りました。男性は、前の建物の前にいます。" },
            { t: "The theater is closed that day.", why: "閉まっているのは、男性の前にある、もう使っていない建物です。女性のいる映画館には列ができています。" },
            { t: "He is at the end of a long line.", why: "列に並んでいるのは女性です。男性のまわりには、だれもいません。" },
            { t: "He has already gone into the theater.", why: "中に入れないで、戸の前にいます。Go in without me. は、女性に先に入るように言っています。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 6, q: "女性が書いた劇を見た後で、2 人が話している。\nWhat does the man think about the play?",
          fig: { n: 1, koe: [["W", "So, what did you think of my play?"], ["M", "The costumes were wonderful, and nobody forgot a single line."], ["W", "But? I can see it in your face."], ["M", "Well, I looked at my watch during the last scene. More than once."], ["W", "My sister said the same thing. I'll cut it in half."], ["M", "Then it'll be perfect."]] },
          opts: [
            { t: "The last part is too long.", ok: true, why: "終わりの場面で何度も時計を見た、は「長くてあきた」の遠回しな言い方です。女性も、半分に短くすると答えています。" },
            { t: "The actors need more practice.", soto: 1, why: "nobody forgot a single line（1 行も忘れなかった）と、役者をほめています。" },
            { t: "The costumes should be changed.", soto: 1, why: "衣装は wonderful と言っています。" },
            { t: "It is perfect as it is now.", why: "Then it'll be perfect. は、短くした後のことです。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 4, q: "家具の店で、2 人が、台所に置くテーブルを選んでいる。\nWhich table will they probably buy?",
          fig: { n: 1, koe: [["W", "I love this round table."], ["M", "It's pretty, but we couldn't open the kitchen door."], ["W", "How about the small square one?"], ["M", "Where would your parents sit when they visit?"], ["W", "Look. This one gets longer when you pull both ends."], ["M", "It's darker than our chairs, but we can paint those. Let's take it."]] },
          opts: [
            { t: "The one that can change its size", ok: true, why: "両はしを引くと長くなる（gets longer）テーブルです。男性が Let's take it. と言って決まりました。" },
            { t: "The round one", why: "はじめの案です。置くと台所のドアが開かなくなると言われました。" },
            { t: "The small square one", why: "2 番目の案です。女性の両親が来たときに、座る所がありません。" },
            { t: "The one that matches their chairs", soto: 1, why: "選んだテーブルは、いすより色が濃い物です。いすのほうをぬると言っています。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 5, q: "朝早い職場で、2 人が話している。\nWhy does the woman come to work early?",
          fig: { n: 1, koe: [["M", "You're early again. Are the trains less crowded this early?"], ["W", "They are, but that's not the reason. My new neighbor plays the trumpet at six."], ["M", "Every morning? That's terrible!"], ["W", "Actually, he's very good. I just can't sleep through it."], ["M", "Have you told him?"], ["W", "No. I like having a quiet hour here."]] },
          opts: [
            { t: "Music wakes her up.", ok: true, why: "となりの人が 6 時にトランペットを吹くので、寝ていられません（can't sleep through it）。それで早く起きて、早く来ています。" },
            { t: "She wants to avoid crowded trains.", why: "すいているのは本当ですが、that's not the reason と言っています。" },
            { t: "She has too much work to do.", why: "仕事の量の話は出てきません。静かな時間があるのは、早く来てよかったことです。" },
            { t: "She practices the trumpet.", why: "トランペットを吹くのは、となりの人です。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 6, q: "同じ店で働く 2 人が話している。\nWhat did the man and the woman agree to do?",
          fig: { n: 1, koe: [["W", "Can you work for me on Saturday evening? I have a concert."], ["M", "My sister's graduation is that day."], ["W", "Then I'll ask Ken."], ["M", "He's sick. But the ceremony ends at three, so I could come. Could you take my Sunday morning shift?"], ["W", "Gladly! Thank you."]] },
          opts: [
            { t: "Work in each other's place", ok: true, why: "土曜の夜は男性が女性の代わりに、日曜の朝は女性が男性の代わりに働きます。Could you take my Sunday morning shift? に、女性が Gladly! と答えました。" },
            { t: "Ask Ken to work on Saturday", why: "途中の案です。Ken は病気だと言われました。" },
            { t: "Work together on Sunday morning", why: "日曜の朝は、女性が男性の代わりに働きます。2 人いっしょではありません。" },
            { t: "Take Saturday evening off", why: "土曜の夜に休むのは女性だけです。男性は、式の後で働きに来ます。" } ] } ] },

    { id: "e", no: "第 4 問 A〔1〕", title: "店の飲み物のグラフ", pt: 4, min: 2,
      lead: ["喫茶店の人が、4 種類の飲み物の売れ方を、下のグラフを見せながら話している。話を聞き、ア〜エの線が表す飲み物を選べ。音声は 1 回だけ聞く。",
        { n: 1, koe: [["W", "This graph shows how many cups of four drinks my cafe sold last year. Coffee was our best seller in every season but one. In summer, lemonade took its place. Of course, few people asked for lemonade after it got cold. Hot chocolate was just the opposite. We sold almost none in summer, but the numbers went up again in fall and winter. Green tea was new that spring. Not many people tried it at first, but sales grew every season."]] }, nomimono],
      qs: [
        { type: "digits", pt: 4, unit: "yomi2", to: 7, q: "それぞれの線が表す飲み物を選べ。4 つとも合って 4 点である。\nア：[ア]\nイ：[イ]\nウ：[ウ]\nエ：[エ]", ans: { "ア": 3, "イ": 1, "ウ": 0, "エ": 2 },
          sets: [ { for: ["ア", "イ", "ウ", "エ"], opts: ["coffee", "green tea", "hot chocolate", "lemonade"] } ],
          traps: [["ア", 0, "コーヒーは、1 つの季節のほかは、いつも 1 番です。アは夏だけ 1 番で、ほかの季節は下がっています。"], ["ア", 2, "ホットチョコレートは、夏にほとんど売れません。アは夏にいちばん高い線です。"], ["イ", 2, "ホットチョコレートは、夏に almost none まで下がります。イは、夏も春より増えています。"], ["ウ", 3, "レモネードが 1 番なのは夏だけです。ウは、夏のほかの 3 つの季節で 1 番です。"], ["エ", 1, "緑茶は、どの季節も前の季節より増えました。エは、夏に大きく下がっています。"], ["エ", 3, "レモネードは夏に 1 番になりました。エは、夏にほとんど 0 です。"]],
          after: "every season but one は「1 つを除いた全部の季節」です。コーヒーは夏のほかで 1 番なのでウ、その夏に 1 番になったレモネードはアです。夏にほとんど売れないホットチョコレートはエ、季節ごとに増え続けた緑茶はイです。" } ] },

    { id: "f", no: "第 4 問 A〔2〕", title: "町歩きの賞品の表", pt: 4, min: 2,
      lead: ["町を歩いてスタンプ（stamp）を集める催しが終わり、係の人が賞品の説明をしている。説明を聞き、下の表の空欄に入る賞品を選べ。同じ賞品を 2 度以上選んでもよい。音声は 1 回だけ聞く。",
        { n: 1, koe: [["M", "Welcome back from the town walk! Please look at your card. Did you come here by train or bus today? Then add one more stamp. Now, the prizes. Three or four stamps will get you a pen. With five or six, you get a towel, and anyone with all seven gets a mug. If you have only one or two, don't be sad. Take a postcard home. Oh, and children under ten don't have to count. They all get a picture book instead."]] } ],
      table: { cap: "Town Walk Prizes", head: ["Name (age)", "Came by", "Stamps", "Prize"], rows: [["Emma (35)", "train", "6", "（問\u00a01）"], ["Lucas (8)", "car", "7", "（問\u00a02）"], ["Sofia (17)", "car", "4", "pen"], ["Oliver (42)", "bus", "4", "（問\u00a03）"], ["Grace (61)", "car", "2", "（問\u00a04）"]] },
      qs: [
        { type: "choice", pt: 1, unit: "kiku", to: 7, q: "Emma の賞品", opts: shou("mug", { mug: "電車で来たので、6 個に 1 つ足して 7 個です。7 個全部の人はマグカップです。", nothing: "何ももらえない人は、説明に出てきません。", pen: "ペンは、3 個か 4 個の人です。", "picture book": "絵本は、10 歳より下の子どもです。", postcard: "はがきは、1 個か 2 個の人です。", towel: "表の 6 個のまま決めた答えです。電車で来た人は 1 つ足します。" }) },
        { type: "choice", pt: 1, unit: "kiku", to: 7, q: "Lucas の賞品", opts: shou("picture book", { "picture book": "8 歳なので、Children under ten に入ります。スタンプの数を数えないで、みんな絵本です。", mug: "7 個なら大人はマグカップです。10 歳より下の子どもは、数に関係なく絵本です。", nothing: "何ももらえない人は、説明に出てきません。", pen: "ペンは、3 個か 4 個の人です。", postcard: "はがきは、1 個か 2 個の人です。", towel: "タオルは、5 個か 6 個の人です。" }) },
        { type: "choice", pt: 1, unit: "kiku", to: 7, q: "Oliver の賞品", opts: shou("towel", { towel: "バスで来たので、4 個に 1 つ足して 5 個です。5 個か 6 個の人はタオルです。", pen: "表の 4 個のまま決めた答えです。Sofia も 4 個ですが、車で来たので足しません。Oliver はバスなので 1 つ足します。", mug: "マグカップは、7 個全部の人です。1 つ足しても 5 個です。", nothing: "何ももらえない人は、説明に出てきません。", "picture book": "絵本は、10 歳より下の子どもです。", postcard: "はがきは、1 個か 2 個の人です。" }) },
        { type: "choice", pt: 1, unit: "kiku", to: 3, q: "Grace の賞品", opts: shou("postcard", { postcard: "車で来たので足す物はなく、2 個のままです。only one or two の人は、はがきです。", nothing: "don't be sad（がっかりしないで）の後で、はがきがもらえると言っています。", pen: "ペンは 3 個からです。1 つ足せるのは電車かバスで来た人で、Grace は車です。", mug: "マグカップは、7 個全部の人です。", "picture book": "絵本は、10 歳より下の子どもです。", towel: "タオルは、5 個か 6 個の人です。" }, ["nothing", "picture book"]) } ] },

    { id: "g", no: "第 4 問 B", title: "読書会の本を選ぶ", pt: 4, min: 3,
      lead: ["あなたは、友人たちと開く読書会で、次に読む英語の本をさがしている。4 人が、自分の好きな本を 1 冊ずつすすめている。4 人の説明を聞き、次の 3 つの条件をすべて満たすものを選べ。音声は 1 回だけ聞く。",
        "条件 A：200 ページ以内である。\n条件 B：悲しい終わり方をしない。\n条件 C：市の図書館で借りられる。",
        { n: 1, koe: [
          ["W1", "How about Blue Ladder? A boy finds a ladder that goes up into the clouds. It has only a hundred and fifty pages, and I was laughing until the very end. It came out last week, so our city library doesn't have it yet, but any bookstore does."],
          ["M1", "I loved The Last Ferry. An old captain makes one more trip before he retires. I borrowed it from the city library and finished all hundred and eighty pages in one evening. The captain never comes home. I cried so hard that my sister was worried."],
          ["W2", "My choice is The Night Baker. A woman bakes bread while the town sleeps. The city library has four copies, and it's a little under two hundred pages. Everyone is lonely at first, but on the final page they're all having breakfast together."],
          ["M2", "Try The Green Door. Two sisters open a hotel in a forest, and something funny happens every night. It ends with a wedding. I found it at the city library. It's as thick as a dictionary, though, so it took me two months to finish."]] } ],
      qs: [
        { type: "choice", pt: 4, unit: "kiku", to: 7, q: "3 つの条件をすべて満たすものを選べ。", opts: [
          { t: "The Night Baker", ok: true, why: "200 ページより少し少なく、図書館に 4 冊あります。はじめはみんなさびしいのですが、終わりはいっしょに朝ごはんを食べます。3 つとも合います。" },
          { t: "Blue Ladder", why: "150 ページで、終わりまで笑える本ですが、先週出たばかりで、図書館にまだありません。条件 C に合いません。" },
          { t: "The Last Ferry", why: "180 ページで図書館にもありますが、船長は帰ってこず、話す人は泣いています。条件 B に合いません。" },
          { t: "The Green Door", why: "結婚式で終わり、図書館にもありますが、辞書のように厚く、読むのに 2 か月かかりました。条件 A に合いません。" } ] } ] },

    { id: "h", no: "第 5 問", title: "ビーバーのダム", pt: 16, min: 6,
      lead: ["大学で、ビーバー（beaver）が川に作るダム（dam）についての講義を、ワークシートにメモを取りながら聞く。先にワークシートと、問 1 から問 3 までを読むこと。問 4 と問 5 には、別の音声がある。どの音声も 1 回だけ聞く。",
        { n: 1, koe: [["", "For hundreds of years, people in Europe looked at the beaver and saw either a warm coat or a problem. They hunted it for its fur until very few were left. Farmers didn't miss it, because beavers cut down trees and turn fields into ponds. Today, however, several countries are bringing beavers back. One reason is that we've learned how to live with them. A wire fence around a tree keeps their teeth away. If a pond gets too big, you can put a pipe through the dam, and the water goes down. But the main reason is the dams themselves. A beaver builds a dam from sticks and mud so that it can live safely in deep water. This isn't a wall of concrete. Water leaks through it day and night. Now, imagine a stream with ten of these dams, one after another. When heavy rain falls, the ponds behind them fill up. The water still goes down to the towns, but it takes more time. The river there rises more slowly, and it usually doesn't rise as high. The rain doesn't disappear. It just arrives a little at a time. The same ponds may help when there's hardly any rain. In some places, they've kept a stream running through a dry summer. There's another gift. Slow water drops its mud, so the water leaving a pond is often cleaner than the water coming in. Frogs, fish, and birds move in, too. When people try to control a river, they often make it straight. That carries water away as fast as possible. Beavers do the opposite. They make it wait, and that may be just the help we need."]] } ],
      table: { cap: "Worksheet", head: ["Topic", "Notes"], rows: [["Main point", "Beavers' dams（問\u00a01）."], ["Hunting in the past", "People wanted the beavers'（問\u00a02\u00a0ア）."], ["A pond that is too big", "Use a（問\u00a02\u00a0イ）."], ["The river in a town after heavy rain", "With beaver dams upstream, its highest level is usually（問\u00a03\u00a0ウ） than without them."], ["Water leaving a pond", "It is often（問\u00a03\u00a0エ） than the water coming in."]] },
      qs: [
        { type: "choice", pt: 3, unit: "kiku", to: 7, q: "ワークシートの（問\u00a01）に入るものを選べ。\nBeavers' dams (　　　　).", opts: [
          { t: "help people by slowing water down", ok: true, why: "大雨の水はゆっくり町に着き、日照りの夏にも川が流れ続け、泥も落ちます。どれも、水を待たせる（make it wait）ことから起きています。" },
          { t: "help people by stopping all the water", why: "Water leaks through it day and night. と言っています。水は止まらず、少しずつ流れます。" },
          { t: "are stronger than dams made of concrete", why: "This isn't a wall of concrete. は、作りの違いを言っています。強さは比べていません。" },
          { t: "carry water away to the sea quickly", why: "速く流すのは、人がまっすぐにした川です。ビーバーは do the opposite（逆のことをする）と言っています。" } ] },
        { type: "digits", pt: 2, unit: "kiku", to: 7, q: "ワークシートの（問\u00a02\u00a0ア）に [ア]、（問\u00a02\u00a0イ）に [イ] を入れよ。2 つとも合って 2 点である。", ans: { "ア": 1, "イ": 3 },
          sets: [ { for: ["ア", "イ"], opts: ["fence", "fur", "meat", "pipe", "teeth", "wall"] } ],
          traps: [["ア", 2, "肉の話は出てきません。hunted it for its fur（毛皮のために狩った）と言っています。はじめの a warm coat も、毛皮のことです。"], ["ア", 4, "歯は、木を切る物として出てきます。人がほしがったのは、上着になる毛皮です。"], ["イ", 0, "fence は、木を歯から守る物です。池の水を下げるのは、ダムに通す管（pipe）です。"], ["イ", 5, "wall は、ビーバーのダムが壁とは違うという話に出てきます。水を下げる道具ではありません。"]],
          after: "昔の人は、上着にする毛皮（fur）のためにビーバーを狩りました。池が大きくなりすぎたら、ダムに管（pipe）を通して水を下げます。木を守るのは fence です。" },
        { type: "digits", pt: 2, unit: "kiku", to: 7, q: "ワークシートの（問\u00a03\u00a0ウ）と（問\u00a03\u00a0エ）に入る語を選べ。2 つとも合って 2 点である。\nウ：[ウ]\nエ：[エ]", ans: { "ウ": 4, "エ": 0 },
          sets: [ { for: ["ウ", "エ"], opts: ["cleaner", "colder", "dirtier", "higher", "lower", "warmer"] } ],
          traps: [["ウ", 3, "rises だけを聞いた答えです。it usually doesn't rise as high（ふつう、それほど高くは上がらない）と言っています。"], ["エ", 2, "泥（mud）は、池の中に落ちて残ります。出ていく水は、泥が減っています。"], ["エ", 1, "温度の話は出てきません。Slow water drops its mud と言っているので、きれいになります。"]],
          after: "大雨の水は池にたまってから少しずつ下るので、町の川は it usually doesn't rise as high、つまり、いちばん高いときの高さが、ふつうは低く（lower）なります。流れがおそくなると泥が落ちるので、池を出る水は、入る水よりきれい（cleaner）なことが多いと言っています。" },
        { type: "choice", pt: 4, unit: "kiku", to: 5, q: "講義の後の、2 人の学生の発言を順に聞け。はじめに男性、次に女性が話す。講義の内容に合うのはどの発言か。",
          fig: { n: 1, koe: [["M", "I thought a good dam had to stop all the water. Beaver dams help because they let it out slowly."], ["W", "So a farmer can make a pond smaller without taking the dam away."]] },
          opts: [
            { t: "2 人の発言の両方", ok: true, why: "男性の発言は、Water leaks through it と It just arrives a little at a time. に合います。女性の発言は、ダムに管を通すと水が下がる、という話に合います。ダムをこわさなくても、池は小さくなります。" },
            { t: "男性の発言だけ", why: "女性の発言も合っています。put a pipe through the dam, and the water goes down と言っているので、ダムを残したまま池を小さくできます。" },
            { t: "女性の発言だけ", why: "男性の発言も合っています。ダムは水を止めきらないので、大雨の水が少しずつ町に着きます。" },
            { t: "どちらの発言も合わない", why: "2 人とも、講義の内容を別の言い方で言っています。" } ] },
        { type: "choice", pt: 5, unit: "yomi2", to: 7, q: "講義の後で、2 人の学生が、下のグラフを見ながら話している。グラフと講義の内容から、どのようなことが言えるか。最も適切なものを選べ。",
          fig: [{ n: 1, koe: [["M", "This graph shows one stream with beaver ponds. It rained hard from midnight to three."], ["W", "Above the ponds, the water rose and fell quickly. Below them, the line looks like a low hill. Did it rain less there?"], ["M", "No, the two places are only two hundred meters apart."], ["W", "And at noon, there's more water below the ponds than above."], ["M", "So where was it all that time?"]] }, mizu],
          opts: [
            { t: "Below the ponds, the water rose less and later, as the ponds held it for a while.", ok: true, why: "池の下流は、いちばん多いときも 30 で、上流の 60 の半分です。その時も、3 時間後でなく 9 時間後です。講義では、大雨のときに池がいっぱいになり、水が時間をかけて下ると言っています。" },
            { t: "Below the ponds, the water rose less and later, as there was less rain there.", why: "前半はグラフと合いますが、雨の量は違いません。2 つの場所は 200 メートルしか離れていないと言っています。" },
            { t: "Below the ponds, the water rose just as high but later, as it had to go around the dams.", why: "遅くなったのは合いますが、高さが違います。上流は 60、下流は 30 です。" },
            { t: "Below the ponds, the water didn't rise at all, as the dams stopped it completely.", why: "下流も 10 から 30 まで上がっています。ダムは水を止めきりません。" } ] } ] },

    { id: "i", no: "第 6 問 A", title: "送別会を秘密にするか", pt: 6, min: 2,
      lead: ["Martin と Willa が、学校をやめて遠くへ引っ越す Lee 先生の送別会（farewell party）について話している。2 人の対話を聞き、問 1 と問 2 の答えとして最も適切なものを 1 つずつ選べ。音声は 1 回だけ聞く。",
        { n: 1, koe: [["Martin", "Willa, don't tell Mr. Lee about the farewell party on Friday. I want to surprise him."], ["Willa", "Really? I think we should invite him, Martin."], ["Martin", "But imagine his face when we all jump out and shout!"], ["Willa", "That lasts only a minute. When I know about a party, I enjoy the whole week before it. I think about who'll be there and what we'll talk about."], ["Martin", "I've never thought of it that way. The parties I remember best are the ones I didn't expect."], ["Willa", "And he's moving on Saturday, isn't he? What if he's too busy to come?"], ["Martin", "Oh, no. We'd have thirty students, a big cake, and an empty chair."], ["Willa", "So let's give him a card today."], ["Martin", "All right. But not a word about our song, please. Everyone has practiced so hard."], ["Willa", "Of course not. He can look forward to the party, and you can still see that face."], ["Martin", "Perfect! I'll buy a nice card, and we can all write our names on it before lunch."]] } ],
      qs: [
        { type: "choice", pt: 3, unit: "kiku", to: 5, q: "What is Willa's main point about parties?", opts: [
          { t: "Waiting for a party is part of the fun.", ok: true, why: "前もって知っていれば、その前の 1 週間もずっと楽しい、と言っています。それをまとめた言い方です。" },
          { t: "Parties people don't expect are the best.", why: "思いがけない会がいちばん心に残ると言ったのは Martin です。" },
          { t: "Parties with many guests are more fun.", why: "だれが来るかを考えるのが楽しいと言っています。人数が多いほどよいとは言っていません。" },
          { t: "Planning a party takes a whole week.", why: "the whole week は、会を楽しみに待つ 1 週間です。用意にかかる時間ではありません。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 4, q: "What did Martin and Willa decide to do?", opts: [
          { t: "Tell Mr. Lee about the party but not about the song", ok: true, why: "きょうカードをわたして会に招くことにし、歌のことは not a word（ひとことも言わない）と決めました。" },
          { t: "Keep the whole party secret until Friday", why: "Martin のはじめの案です。先生が来られないと困るので、知らせることにしました。" },
          { t: "Hold the party on another day", why: "土曜に引っ越すという話は出ましたが、会は金曜のままです。" },
          { t: "Ask Mr. Lee to sing a song with the students", soto: 1, why: "歌うのは生徒です。先生には、当日まで言いません。" } ] } ] },

    { id: "j", no: "第 6 問 B", title: "文化祭のコップ", pt: 8, min: 3,
      lead: ["Mason、Miguel、Whitney の 3 人の生徒が、文化祭（school festival）で出す飲み物の店について話している。会話を聞き、問 1 と問 2 の答えとして最も適切なものを 1 つずつ選べ。音声は 1 回だけ聞く。",
        { n: 1, koe: [["Whitney", "Mason, Miguel, let's not use paper cups at our drink stand this year. We can lend people real cups and wash them."], ["Miguel", "I like that, Whitney. The trash cans were full by noon last year."], ["Mason", "But who's going to wash them all, Whitney?"], ["Whitney", "The cooking club will let us use their dishwasher, Mason. And listen. Hill High School started lending cups last year, and their trash went down to a third."], ["Mason", "A third? I carried our trash bags last year, and my back hurt for days."], ["Miguel", "But what if people don't bring the cups back?"], ["Whitney", "They pay one dollar more, Miguel, and they get it back when they return the cup."], ["Mason", "That's smart. I'll help you with the dishwasher, Whitney."], ["Miguel", "Wait, Mason. I'm the one who sells the drinks. I'd have to handle money twice for every cup, and the line was too long last year."], ["Whitney", "It takes only a few seconds, Miguel."], ["Miguel", "A few seconds times five hundred people! Sorry, Whitney. Paper cups are faster."], ["Mason", "What if I give the money back at another table, Miguel?"], ["Miguel", "Then they'd have to stand in line twice, Mason. No, let's stay with paper."], ["Whitney", "Well, let's see what the rest of the class thinks."]] } ],
      qs: [
        { type: "choice", pt: 4, unit: "kiku", to: 8, q: "会話の終わりで、コップを貸して洗うことに賛成しているのは、3 人のうちだれか。", opts: [
          { t: "Mason と Whitney", ok: true, why: "Whitney が言い出しました。Mason は、だれが洗うのかと心配しましたが、ごみが減ると聞いて、手伝うと言っています。Miguel は、はじめは賛成でしたが、列が長くなると気づいて Paper cups are faster. に変わりました。" },
          { t: "Miguel と Whitney", why: "はじめの 2 発話の様子です。Miguel は、お金を 2 度やりとりすると気づいて、紙のコップがよいと言いました。" },
          { t: "Mason と Miguel", why: "Miguel は、Mason の案にも No, let's stay with paper. と断っています。言い出した Whitney が入っていません。" },
          { t: "Miguel だけ", why: "Miguel は、終わりでただ 1 人、紙のコップがよいと言っている人です。" } ] },
        { type: "choice", pt: 4, unit: "kiku", to: 8, q: "Whitney の意見の根拠になる図を選べ。図の数は、この問題のために作ったものである。", opts: [
          { ...bou("棒グラフ。ある高校の文化祭のごみの重さ。コップを貸す前が 60 キログラム、後が 20 キログラム", "Festival trash", [["before", 64, "60"], ["after", 21, "20"]], "kilograms"), ok: true, why: "Whitney は、Hill High School でコップを貸し始めたら、ごみが 3 分の 1（a third）に減ったと言っています。60 の 3 分の 1 は 20 です。" },
          { ...bou("棒グラフ。飲み物を 1 つ売る時間。紙のコップが 10 秒、貸すコップが 20 秒", "Time per drink", [["paper", 32, "10"], ["real", 64, "20"]], "seconds"), why: "時間を気にしているのは Miguel です。貸すコップに反対する理由になります。" },
          { ...bou("棒グラフ。文化祭に来た人の数。2024 年が 400 人、2025 年が 500 人", "Visitors", [["2024", 51, "400"], ["2025", 64, "500"]], "people"), why: "500 人と言ったのは Miguel です。人が増えたことは、Whitney の理由ではありません。" },
          { ...bou("棒グラフ。コップ 1 つの値段。紙のコップが 10 セント、貸すコップが 160 セント", "Price per cup", [["paper", 4, "10"], ["real", 64, "160"]], "cents"), why: "コップの値段の話は、だれもしていません。" } ] } ] } ]
});
}
