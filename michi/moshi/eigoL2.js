/* 共通テストの通し：英語リスニング 第 2 回。英文、設問、解説、図、表はすべて自作。設計と確かめは review/moshi-eigoL2.md */
{
/* 人。足もとが (x, y)、高さ 44。A は手の先の場所。long は長い髪 */
const hito = (z, x, y, long, A) => [long ? z.path(`M${x - 9} ${y - 38}A9 9 0 0 1 ${x + 9} ${y - 38}L${x + 10} ${y - 23}L${x - 10} ${y - 23}Z`, "solid") : "", z.line(x, y - 32, x, y - 14, "bold"), z.line(x, y - 14, x - 6, y, "bold"), z.line(x, y - 14, x + 6, y, "bold"), A.map(([a, b]) => z.line(x, y - 26, a, b, "bold")), z.circle(x, y - 38, 6, "hole"), z.path(`M${x - 6} ${y - 39}A6 6 0 0 1 ${x + 6} ${y - 39}Z`, "solid")];

/* 第 1 問 B */
const heya = (t, two, pic) => ({ t, draw: z => z.svg(130, 116, z.line(2, 104, 128, 104), z.rect(36, 62, 58, 26, "area"), z.rect(36, 62, 58, 26), z.rect(36, 80, 58, 18, "hole"), z.rect(36, 80, 58, 18), z.rect(29, 72, 9, 32, "hole"), z.rect(29, 72, 9, 32), z.rect(92, 72, 9, 32, "hole"), z.rect(92, 72, 9, 32),
  (two ? [15, 115] : [15]).map(x => [z.line(x, 58, x, 102, "bold"), z.line(x - 7, 103, x + 7, 103, "bold"), z.poly([[x - 6, 40], [x + 6, 40], [x + 11, 58], [x - 11, 58]], "area"), z.poly([[x - 6, 40], [x + 6, 40], [x + 11, 58], [x - 11, 58]])]),
  pic ? [z.rect(42, 14, 46, 32), z.chain([[45, 42], [57, 26], [66, 36], [73, 30], [85, 42]]), z.circle(77, 22, 3, "solid")] : "") });
const KABIN = "M-6 -34H6L4 -26Q14 -18 11 -7Q9 0 6 0H-6Q-9 0 -11 -7Q-14 -18 -4 -26Z", kabin = z => [z.path(KABIN, "area"), z.path(KABIN), z.line(-12, -15, 12, -15, "thin")];
const tana = (t, f) => ({ t, draw: z => z.svg(130, 116, z.line(2, 106, 128, 106), z.line(6, 46, 62, 46, "bold"), z.line(14, 46, 14, 58), z.line(14, 58, 26, 46, "thin"), f(z)) });
const isu = (t, wa, naka) => ({ t, draw: z => { const C = wa ? [0, 45, 90, 135, 180, 225, 270, 315].map(a => [57 + 39 * Math.sin(a * Math.PI / 180), 62 - 39 * Math.cos(a * Math.PI / 180), a]) : [21, 45, 69, 93].flatMap(x => [[x, 28, 0], [x, 96, 180]]); return z.svg(130, 116, C.map(([x, y, a]) => z.group(`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})`, z.rect(-7, -6, 14, 13), z.line(-8, -7, 8, -7, "bold"))), naka ? [z.circle(57, 62, 10, "area"), z.circle(57, 62, 10)] : [z.circle(118, 12, 10, "area"), z.circle(118, 12, 10)]); } });
const saka = (t, nori, up) => ({ t, draw: z => z.svg(130, 116, z.line(2, 112, 128, 60, "bold"), z.group(`translate(${up ? 70 : 62} ${up ? 84 : 87}) rotate(-22.4) scale(${up ? 1 : -1} 1)`,
  z.circle(-14, -11, 10), z.circle(18, -11, 10), z.chain([[-14, -11], [-6, -26], [11, -26], [2, -11], [-14, -11]]), z.line(2, -11, -7, -29), z.chain([[18, -11], [10, -31], [15, -33]]), z.line(-12, -30, -2, -30, "bold"),
  nori ? [z.line(-6, -32, 4, -53, "bold"), z.line(-6, -32, 5, -23, "bold"), z.line(5, -23, 2, -11, "bold"), z.line(1, -46, 13, -33, "bold"), z.circle(6, -57, 6, "solid")] : [z.line(-31, -20, -23, -44, "bold"), z.line(-31, -20, -24, -11, "bold"), z.line(-24, -11, -28, 0, "bold"), z.line(-31, -20, -41, -1, "bold"), z.line(-26, -36, -9, -31, "bold"), z.circle(-22, -47, 6, "solid")]),
  up ? z.arrow(8, 24, 38, 12, "main") : z.arrow(38, 12, 8, 24, "main")) });

/* 第 2 問 */
const shiro = (t, tou, hata, mon) => ({ t, draw: z => z.svg(130, 116, z.line(2, 106, 128, 106), z.rect(18, 70, 94, 36, "area"), z.rect(18, 70, 94, 36), tou.map(x => { const y = x === 65 ? 40 : 50, P = [[x - 13, 74], [x - 13, y], [x - 6, y], [x - 6, y + 6], [x + 6, y + 6], [x + 6, y], [x + 13, y], [x + 13, 74]]; return [z.poly(P, "hole"), z.poly(P, "area"), z.poly(P)]; }), hata.map(x => { const y = x === 65 ? 46 : 56; return [z.line(x, y, x, y - 34), z.poly([[x, y - 34], [x + 15, y - 28], [x, y - 22]], "solid")]; }), mon ? z.path("M54 106V92A11 11 0 0 1 76 92V106Z", "solid") : "") });
const kyousou = { t: "上から見た競走の図。右のはしにゴールの線があり、4 人が右へ走っている。ゴールに近い順に③、①、④、②。",
  draw: z => z.svg(300, 170, [12, 48, 84, 120, 156].map(y => z.line(8, y, 250, y, "thin")), z.line(250, 12, 250, 156, "bold"), z.text(275, 89, "ゴール"), [["①", 160, 30], ["②", 30, 66], ["③", 206, 102], ["④", 98, 138]].map(([n, x, y]) => [z.text(x, y + 7, n, "middle", 20), z.arrow(x + 13, y, x + 32, y, "main")])) };
const mono = (t, f) => ({ t, draw: z => z.svg(130, 116, f(z)) });

/* 第 4 問 A。山の日の出 */
const YAMA = [
  { t: "小屋の中で、女の子がテーブルの前に立ち、湯気の立つスープの皿を持っている", draw: z => z.svg(130, 116, z.chain([[6, 40], [65, 8], [124, 40]], "bold"), z.line(16, 36, 16, 108), z.line(114, 36, 114, 108), z.line(2, 108, 128, 108), z.rect(82, 44, 22, 20), z.line(93, 44, 93, 64, "thin"), hito(z, 42, 108, true, [[58, 80], [60, 84]]), z.line(54, 88, 104, 88, "bold"), z.line(60, 88, 60, 108), z.line(98, 88, 98, 108), z.path("M59 77H81Q79 87 70 87Q61 87 59 77Z", "area"), z.path("M59 77H81Q79 87 70 87Q61 87 59 77Z"), [65, 74].map(x => z.path(`M${x} 73q-4 -5 0 -9t0 -9`, "thin"))) },
  { t: "女の子が、山にかかったケーブルにつり下がった乗り物に乗っている", draw: z => z.svg(130, 116, z.chain([[0, 112], [34, 78], [52, 92], [96, 44], [130, 82]]), z.line(0, 56, 130, 8, "bold"), z.line(52, 37, 52, 50, "bold"), z.rect(28, 50, 48, 36, "hole"), z.rect(28, 50, 48, 36), z.line(28, 72, 76, 72, "thin"), z.path("M43 62A9 9 0 0 1 61 62L62 72H42Z", "solid"), z.circle(52, 63, 6, "hole"), z.path("M46 62A6 6 0 0 1 58 62Z", "solid")) },
  { t: "月と星の出た夜に、女の子が明かりを持って、山の坂を登っている", draw: z => z.svg(130, 116, z.line(2, 112, 128, 46, "bold"), z.path("M26 14A13 13 0 1 0 40 34A11 11 0 0 1 26 14Z", "solid"), [[58, 16], [82, 30], [104, 12]].map(([x, y]) => [z.line(x - 4, y, x + 4, y), z.line(x, y - 4, x, y + 4)]), z.poly([[80, 62], [122, 38], [118, 50]], "area"), hito(z, 62, 82, true, [[79, 62], [54, 68]]), z.rect(75, 58, 7, 7, "solid")) },
  { t: "走るバスの座席で、女の子が目を閉じて眠っている", draw: z => z.svg(130, 116, z.rect(5, 6, 120, 94, "hole"), z.rect(5, 6, 120, 94), z.rect(14, 16, 58, 42), z.rect(78, 16, 38, 42), z.circle(30, 102, 9, "hole"), z.circle(30, 102, 9), z.circle(100, 102, 9, "hole"), z.circle(100, 102, 9), ["M24 92V46Q24 38 32 38H38V78H78V92Z", "M88 92V46Q88 38 96 38H102V78H120V92Z"].map(d => [z.path(d, "hole"), z.path(d, "area"), z.path(d)]), z.path("M39 46A10 10 0 0 1 59 46L60 62H40Z", "solid"), z.circle(51, 47, 7, "hole"), z.path("M44 45A7 7 0 0 1 58 45Z", "solid"), z.line(52, 49, 56, 49), z.line(49, 56, 49, 77, "bold"), z.line(49, 77, 69, 77, "bold"), z.line(69, 77, 69, 92, "bold"), z.line(49, 62, 62, 73, "bold"), z.text(63, 40, "z"), z.text(65, 29, "z")) },
  { t: "山の上に立った女の子が、雲の間から出た太陽を見ている", draw: z => z.svg(130, 116, z.chain([[0, 104], [22, 84], [48, 84], [76, 112]], "bold"), z.path("M70 66A20 20 0 0 1 110 66Z", "area"), z.path("M70 66A20 20 0 0 1 110 66", "main"), [[90, 40, 90, 28], [70, 48, 61, 39], [110, 48, 119, 39]].map(l => z.line(...l, "main")), z.path("M56 66q8 -8 16 0q8 -8 16 0q8 -8 16 0q8 -8 16 0"), z.path("M78 82q7 -7 14 0q7 -7 14 0q7 -7 14 0"), hito(z, 35, 84, true, [[50, 50], [28, 68]])) }
];

/* 第 5 問のグラフ、第 6 問 B の図 */
const jiko = { t: "棒グラフ。1 つの交差点で 1 年に起きた事故の数。事故の全部は、工事の前 20、後 16。けが人の出た事故は、工事の前 10、後 2。", cap: "Accidents per Year at One Intersection（この問題のために作った数）",
  draw: z => z.svg(320, 196, z.line(16, 146, 304, 146), [["All accidents", 86, 20, 16], ["Accidents with injuries", 230, 10, 2]].map(([n, x, a, b]) => [[[x - 32, a, "before"], [x + 32, b, "after"]].map(([c, v, s], i) => [i ? z.rect(c - 20, 146 - 6 * v, 40, 6 * v, "area") : "", z.rect(c - 20, 146 - 6 * v, 40, 6 * v), z.text(c, 140 - 6 * v, String(v)), z.text(c, 163, s)]), z.text(x, 186, n)])) };
const bou = (t, title, B, low) => ({ t, draw: z => z.svg(130, 142, z.text(65, 14, title), z.line(8, 104, 126, 104), B.map(([n, v, s], i) => { const x = 36 + 60 * i; return [z.rect(x - 14, 104 - v, 28, v, "area"), z.rect(x - 14, 104 - v, 28, v), z.text(x, 99 - v, s), z.text(x, 119, n, "middle", 13)]; }), z.text(65, 137, low, "middle", 13)) });

const IRO = ["blue", "green", "orange", "red", "white", "yellow"], iro = (ok, W, S = []) => IRO.map(t => t === ok ? { t, ok: true, why: W[t] } : { t, ...(S.includes(t) ? { soto: 1 } : {}), why: W[t] });

MOSHI.add({
  sub: "eigo", id: "eigoL2", name: "英語リスニング 第 2 回", min: 30, full: 100, order: 2.5,
  note: "共通テストと同じ時間、配点、長さで解く、自作の問題です。音声は端末の読み上げで、聞こえ方を人の耳では確かめていません。ボタンの横に書いた回数だけ聞くと、本番に近くなります。英文は、採点の後に読んで確かめてください。",
  parts: [
    { id: "a", no: "第 1 問 A", title: "短い発話と文", pt: 16, min: 2,
      lead: ["第 1 問 A は、問 1 から問 4 までの 4 問である。英語を聞き、それぞれの内容と最もよく合っているものを 1 つ選べ。音声は 2 回ずつ聞く。"],
      qs: [
        { type: "choice", pt: 4, unit: "kiku", to: 5, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["W", "I was about to buy a pair of skis when my cousin offered me hers."]] },
          opts: [
            { t: "The speaker had not paid for any skis yet.", ok: true, why: "was about to buy は「ちょうど買おうとしていた」です。買う前に、いとこが「私のを使って」と言ってくれました。" },
            { t: "The speaker bought skis and lent them to her cousin.", why: "まだ買っていません。スキーを出してくれたのは、いとこのほうです。" },
            { t: "The speaker's cousin asked for the speaker's skis.", why: "offered me hers は「自分のを私にどうぞと言った」です。向きが逆です。" },
            { t: "The speaker and her cousin went to buy skis together.", why: "買おうとしていたのは話し手です。いっしょに買いに行ったとは言っていません。" } ] },
        { type: "choice", pt: 4, unit: "jodoushi", to: 7, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["M", "You should have tasted the soup before you added more salt."]] },
          opts: [
            { t: "The listener didn't check the taste first.", ok: true, why: "should have tasted は「味見をするべきだったのに、しなかった」です。聞き手は、味を見ないで塩を足しました。" },
            { t: "The listener tasted the soup and then added salt.", why: "should have＋過去分詞は、しなかったことを言います。味見はしていません。" },
            { t: "The listener forgot to put salt in the soup.", why: "added more salt なので、塩は足しています。しなかったのは味見です。" },
            { t: "The speaker wants more salt in the soup.", why: "塩を足す前に味を見るべきだったと言っています。もっと入れてほしいという話ではありません。" } ] },
        { type: "choice", pt: 4, unit: "setsuzoku", to: 6, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["W", "Not every shop on this street takes cards, so you'd better carry some cash."]] },
          opts: [
            { t: "Cards can't be used in some of the shops.", ok: true, why: "not every は「全部が〜とは限らない」です。カードを使えない店もあるので、現金を持つようにすすめています。" },
            { t: "Cards can't be used in any of the shops.", why: "not every を「1 つもない」と取った読み方です。それなら No shop や None of the shops と言います。" },
            { t: "Cards can be used in all of the shops.", why: "not を聞き落とした読み方です。使えない店があります。" },
            { t: "Cash can't be used on this street.", soto: 1, why: "carry some cash（現金を持っていく）とすすめているので、現金は使えます。" } ] },
        { type: "choice", pt: 4, unit: "juntai", to: 7, q: "最もよく合っているものを選べ。",
          fig: { n: 2, koe: [["M", "We had the roof repaired while we were staying with my sister last spring."]] },
          opts: [
            { t: "Someone fixed the roof for the speaker's family.", ok: true, why: "had the roof repaired は「屋根を修理してもらった」です。直したのは、頼まれたほかの人です。" },
            { t: "The speaker fixed the roof of his sister's house.", why: "had と repaired の間に the roof があるので、「修理してもらった」です。姉妹の家は、その間に泊まっていた所です。" },
            { t: "The speaker's sister helped to fix the roof.", why: "姉妹は、家に泊めてくれた人です。屋根の修理をしたとは言っていません。" },
            { t: "The speaker stayed home while the roof was fixed.", soto: 1, why: "修理の間は、姉妹の所に泊まっていました。家にはいません。" } ] } ] },

    { id: "b", no: "第 1 問 B", title: "短い発話と絵", pt: 12, min: 2,
      lead: ["第 1 問 B は、問 1 から問 4 までの 4 問である。英語を聞き、それぞれの内容と最もよく合っている絵を 1 つ選べ。音声は 2 回ずつ聞く。"],
      qs: [
        { type: "choice", pt: 3, unit: "kiku", to: 4, q: "最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["M", "There's a lamp at each end of the sofa, but there's no picture above it."]] },
          opts: [
            { ...heya("ソファの左右に電灯が 1 つずつある。上の壁には何もない", true, false), ok: true, why: "at each end は「両方の端に 1 つずつ」です。no picture なので、上の壁には何もありません。" },
            { ...heya("ソファの左右に電灯が 1 つずつある。上の壁に絵がかかっている", true, true), why: "but の後ろが no picture です。絵はかかっていません。" },
            { ...heya("ソファの左にだけ電灯がある。上の壁には何もない", false, false), soto: 1, why: "a lamp だけを聞いた読み方です。each end なので、電灯は 2 つあります。" },
            { ...heya("ソファの左にだけ電灯がある。上の壁に絵がかかっている", false, true), why: "電灯の数も、絵があることも違います。" } ] },
        { type: "choice", pt: 3, unit: "jisei", to: 5, q: "最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["W", "The vase has fallen to the floor, but luckily it isn't broken."]] },
          opts: [
            { ...tana("花びんが、割れずに床に転がっている", z => z.group("translate(74 93) rotate(90)", kabin(z))), ok: true, why: "has fallen は、もう落ちて、いま床にあることを表します。isn't broken なので、割れていません。" },
            { ...tana("花びんが、床の上で割れている", z => [["M68 105L72 90L84 97L90 105Z", "M94 105L98 86L110 95L113 105Z"].map(d => [z.path(d, "area"), z.path(d)]), z.poly([[54, 105], [59, 95], [65, 105]]), z.poly([[116, 105], [120, 97], [125, 105]]), z.poly([[84, 88], [89, 79], [95, 87]])]), soto: 1, why: "落ちた所までは合いますが、but luckily の後ろで isn't broken と言っています。" },
            { ...tana("花びんが、壁の棚の上に立っている", z => z.group("translate(40 45)", kabin(z))), why: "落ちる前の様子です。has fallen to the floor と合いません。" },
            { ...tana("花びんが、棚と床の間の空中を落ちている", z => [z.group("translate(76 84) rotate(35)", kabin(z)), z.line(80, 26, 80, 40, "thin"), z.line(92, 22, 92, 38, "thin"), z.line(104, 28, 104, 42, "thin")]), why: "落ちている途中なら is falling です。has fallen to the floor は、もう床に着いています。" } ] },
        { type: "choice", pt: 3, unit: "juntai", to: 5, q: "絵は部屋を上から見たものである。四角はいすで、太い線はその背、丸い物はテーブルを表す。最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["M", "The chairs are set in a circle, with a small table in the middle."]] },
          opts: [
            { ...isu("8 つのいすが輪に並び、そのまん中にテーブルがある", true, true), ok: true, why: "in a circle は「輪になって」です。with a small table in the middle は、まん中にテーブルがある様子を足しています。" },
            { ...isu("8 つのいすが輪に並び、テーブルは輪の外の、右上のすみにある", true, false), why: "いすの並びは合いますが、テーブルが輪の外です。in the middle と合いません。" },
            { ...isu("いすが 4 つずつ 2 列に向かい合い、その間のまん中にテーブルがある", false, true), soto: 1, why: "テーブルの場所は合いますが、いすが 2 列です。輪ではありません。" },
            { ...isu("いすが 4 つずつ 2 列に向かい合い、テーブルは右上のすみにある", false, false), why: "いすの並びも、テーブルの場所も違います。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 4, q: "矢印は、人と自転車の進む向きを表す。最もよく合っている絵を選べ。",
          fig: { n: 2, koe: [["W", "She isn't riding her bicycle. She's pushing it up the hill."]] },
          opts: [
            { ...saka("人が自転車の後ろを歩き、押しながら坂を登っている", false, true), ok: true, why: "isn't riding なので、乗っていません。pushing it up the hill は「押して坂を登っている」です。" },
            { ...saka("人が自転車に乗って、坂を登っている", true, true), why: "isn't の n't を聞き落とした読み方です。乗らずに押しています。" },
            { ...saka("人が自転車の後ろを歩き、押しながら坂を下りている", false, false), soto: 1, why: "押している所は合いますが、向きが逆です。up the hill は登る向きです。" },
            { ...saka("人が自転車に乗って、坂を下りている", true, false), why: "乗っている所も、下りている所も違います。" } ] } ] },

    { id: "c", no: "第 2 問", title: "対話と絵", pt: 12, min: 3,
      lead: ["第 2 問は、問 1 から問 3 までの 3 問である。それぞれの問について、対話の場面が日本語で書かれている。対話とそれについての問いを聞き、答えとして最も適切なものを 1 つ選べ。音声は 2 回ずつ聞く。"],
      qs: [
        { type: "choice", pt: 4, unit: "kiku", to: 3, q: "2 人が、男性が海で作った砂の城（sandcastle）の写真を見ている。",
          fig: { n: 2, koe: [["W", "Is this the sandcastle you made?"], ["M", "Yes. It has three towers and a big gate."], ["W", "But I can see only two flags."], ["M", "The wind blew one away."], ["Q", "Which picture are they looking at?"]] },
          opts: [
            { ...shiro("塔が 3 つ、旗が 2 本。まん中に門がある", [31, 65, 99], [31, 65], true), ok: true, why: "塔は three、旗は only two、門はあります。旗の 1 本は、風で飛ばされました。" },
            { ...shiro("塔が 3 つ、旗が 3 本。まん中に門がある", [31, 65, 99], [31, 65, 99], true), why: "風で 1 本なくなる前の様子です。写真に見える旗は 2 本だけです。" },
            { ...shiro("塔が 2 つ、旗が 2 本。まん中に門がある", [31, 99], [31, 99], true), why: "2 なのは旗の数です。塔は 3 つあります。" },
            { ...shiro("塔が 3 つ、旗が 2 本。門はない", [31, 65, 99], [31, 65], false), soto: 1, why: "塔と旗の数は合いますが、a big gate（大きな門）がありません。" } ] },
        { type: "choice", pt: 4, unit: "kiku", to: 3, q: "2 人が、町の競走を見ている。図は、いまの 4 人の走者を上から見たものである。",
          fig: [{ n: 2, koe: [["W", "Which runner is your brother? The one in front?"], ["M", "No. He was leading at the bridge, but two runners have passed him."], ["W", "The last runner is getting close, too."], ["M", "Run, Ben! Only fifty meters left!"], ["Q", "Which runner is the man's brother?"]] }, kyousou],
          opts: [
            { t: "①", why: "前から 2 番目です。1 人だけに抜かれたなら、ここになります。抜いたのは 2 人です。" },
            { t: "②", soto: 1, why: "いちばん後ろの走者です。女性は「最後の走者も近づいてきた」と、兄弟とは別の人のこととして話しています。" },
            { t: "③", why: "先頭の走者です。先頭だったのは橋の所までで、The one in front? には No と答えています。" },
            { t: "④", ok: true, why: "橋では先頭でしたが、2 人に抜かれたので、いまは 3 番目です。後ろに最後の走者が 1 人います。" } ] },
        { type: "choice", pt: 4, unit: "kiku", to: 5, q: "家の居間で、2 人が、何かの鳴る音を聞いている。",
          fig: { n: 2, koe: [["W", "Something's ringing. Is it your phone?"], ["M", "No, I turned it off."], ["W", "Then it must be the cat's bell."], ["M", "She's asleep. And listen. It rings only when the wind blows."], ["Q", "What is probably making the sound?"]] },
          opts: [
            { ...mono("短冊の付いた風鈴が、窓の上の棒からつり下がっている", z => [z.line(20, 12, 110, 12, "bold"), z.line(65, 12, 65, 28), z.path("M42 56A23 28 0 0 1 88 56Z", "area"), z.path("M42 56A23 28 0 0 1 88 56Z"), z.line(65, 34, 65, 76), z.circle(65, 60, 4, "solid"), z.rect(57, 76, 16, 32)]), ok: true, why: "rings only when the wind blows（風が吹いたときだけ鳴る）が手がかりです。風で鳴る物は、窓につるした風鈴です。" },
            { ...mono("スマートフォンが 1 台ある", z => [z.rect(42, 10, 46, 96), z.rect(47, 20, 36, 72, "area"), z.rect(47, 20, 36, 72, "thin"), z.circle(65, 99, 3, "solid")]), why: "はじめの予想です。男性は、電話の電源を切ってあると答えました。" },
            { ...mono("首に鈴を付けた猫がすわっている", z => [["M46 108Q34 76 52 58H78Q96 76 84 108Z"].map(d => [z.path(d, "area"), z.path(d)]), z.path("M84 104Q112 104 106 78", "bold"), ["hole", ""].map(c => z.poly([[43, 34], [41, 12], [55, 22], [75, 22], [89, 12], [87, 34], [84, 50], [65, 58], [46, 50]], c)), z.circle(56, 36, 2.5, "solid"), z.circle(74, 36, 2.5, "solid"), z.line(62, 45, 68, 45), z.line(48, 62, 82, 62, "bold"), z.circle(65, 69, 6, "hole"), z.circle(65, 69, 6), z.line(65, 69, 65, 75)]), why: "2 番目の予想です。猫は眠っているので、首の鈴は鳴りません。" },
            { ...mono("上にベルが 2 つ付いた目ざまし時計がある", z => [z.circle(65, 64, 34), z.circle(65, 64, 27, "thin"), z.line(65, 64, 65, 46, "bold"), z.line(65, 64, 78, 70, "bold"), ["M34 38A15 15 0 0 1 56 20Z", "M96 38A15 15 0 0 0 74 20Z"].map(d => [z.path(d, "area"), z.path(d)]), z.line(43, 90, 34, 106, "bold"), z.line(87, 90, 96, 106, "bold")]), why: "鳴る物ですが、風が吹いたときだけ鳴ることはありません。会話にも出てきません。" } ] } ] },

    { id: "d", no: "第 3 問", title: "短い対話", pt: 18, min: 5,
      lead: ["第 3 問は、問 1 から問 6 までの 6 問である。それぞれの問について、対話の場面が日本語で書かれている。対話を聞き、問いの答えとして最も適切なものを 1 つ選べ。音声は 1 回だけ聞く。"],
      qs: [
        { type: "choice", pt: 3, unit: "kiku", to: 3, q: "川の掃除に来る人たちの昼食を、2 人が相談している。\nHow many rice balls will they make?",
          fig: { n: 1, koe: [["W", "Twenty people are coming to clean the river tomorrow. Let's make lunch for them."], ["M", "How about two rice balls each?"], ["W", "That's too many for the small children. One each is enough for them."], ["M", "How many children are there?"], ["W", "Five. The others are adults."], ["M", "OK. I'll go and buy rice."]] },
          opts: [
            { t: "35", ok: true, why: "20 人のうち、子どもが 5 人、大人が 15 人です。大人は 2 個ずつで 30 個、子どもは 1 個ずつで 5 個、合わせて 35 個です。" },
            { t: "25", why: "人数の 20 と、子どもの 5 を足した数です。大人は 1 人 2 個です。" },
            { t: "30", why: "大人 15 人の分だけです。子どもの 5 個を足します。" },
            { t: "40", why: "はじめの案（20 人に 2 個ずつ）の数です。子どもは 1 個ずつに変わりました。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 6, q: "旅行に出る女性が、隣の家の男性と話している。\nWhat is the woman worried about?",
          fig: { n: 1, koe: [["W", "Thanks for looking after my plants while I'm away."], ["M", "No problem. I'll water them every morning."], ["W", "Oh, please don't. Once a week is enough for these."], ["M", "Really? But it's so hot this month."], ["W", "They come from the desert. My last ones died because my brother was too kind to them."]] },
          opts: [
            { t: "Her plants may get too much water.", ok: true, why: "毎朝の水やりを Oh, please don't. と断り、週に 1 度で十分だと言っています。前の植物は、兄か弟が世話をしすぎて（too kind）枯れました。" },
            { t: "Her plants may become too dry.", why: "向きが逆です。砂漠の植物なので、水は少なくてよいと言っています。" },
            { t: "The man may forget her plants.", why: "男性は毎朝やると言っています。忘れることでなく、やりすぎることが心配です。" },
            { t: "The weather may be too hot.", soto: 1, why: "暑いと言ったのは男性です。女性は、砂漠から来た植物だと答えています。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 5, q: "チェス（chess）の決勝について、友人同士が話している。\nWhy did the man lose?",
          fig: { n: 1, koe: [["W", "How was the chess final?"], ["M", "I lost, but I was winning until the end."], ["W", "What happened? Did you make a mistake?"], ["M", "No. Each player gets thirty minutes, and I spent twenty of them on one move."], ["W", "So you ran out of time."], ["M", "Right. Next time, I'll trust my first idea."]] },
          opts: [
            { t: "He was too slow.", ok: true, why: "持ち時間は 30 分で、1 手に 20 分も使いました。女性の you ran out of time（時間が足りなくなった）に Right と答えています。" },
            { t: "He made a bad move.", why: "Did you make a mistake? に No と答えています。最後まで勝っていました。" },
            { t: "He arrived late.", why: "時間の話は、着くのが遅れたことではなく、1 手に使った時間のことです。" },
            { t: "He trusted his first idea.", why: "次からそうする、という話です。今回は長く考えすぎました。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 6, q: "女性が、友人の男性に頼みごとをしている。\nWhat does the woman want the man to do?",
          fig: { n: 1, koe: [["W", "I'm singing at my cousin's wedding on Sunday. Could you watch me practice?"], ["M", "Sure, but I don't know much about music."], ["W", "That's fine. My teacher helps me with the song, but she says I look angry."], ["M", "You? Angry?"], ["W", "Yes. So just watch my face."], ["M", "OK. I'll raise my hand if you stop smiling."]] },
          opts: [
            { t: "Tell her how she looks", ok: true, why: "歌うと怒った顔に見えると言われたので、顔を見ていてほしいと頼んでいます。男性は、笑顔でなくなったら手を上げると答えました。" },
            { t: "Teach her a new song", why: "歌は先生に習っています。男性は、音楽はよく知らないと言っています。" },
            { t: "Sing with her on Sunday", why: "日曜に歌うのは女性です。男性に頼んだのは、練習を見ることです。" },
            { t: "Take pictures at the wedding", why: "写真の話は出てきません。watch my face は「顔を見ていて」です。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 4, q: "同じ建物に住む 2 人が、断水のお知らせについて話している。\nWhen will the woman probably wash her curtains?",
          fig: { n: 1, koe: [["M", "This notice says there'll be no water on Friday until noon."], ["W", "Oh, no. I was going to wash my curtains that morning."], ["M", "Why not do it the evening before?"], ["W", "They won't dry at night. And I'm busy all day Saturday."], ["M", "Well, we'll have water again after lunch."], ["W", "That's true. It'll still be sunny."]] },
          opts: [
            { t: "On Friday afternoon", ok: true, why: "水は金曜の正午まで止まります。昼の後は水が戻り、まだ日が当たっていると言っているので、金曜の午後です。" },
            { t: "On Friday morning", why: "はじめの予定です。その時間は水が出ません。" },
            { t: "On Thursday evening", why: "the evening before は木曜の夜です。夜はかわかないと断りました。" },
            { t: "On Saturday morning", why: "土曜は一日じゅう忙しいと言っています。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 5, q: "職場で、2 人が話している。\nWhat is true about both the man and the woman?",
          fig: { n: 1, koe: [["M", "I got my driver's license yesterday!"], ["W", "Congratulations! I've had mine for ten years, but I haven't driven since I moved here."], ["M", "Why not?"], ["W", "I sold my car. The train is faster in this city."], ["M", "I can't buy one yet. But my father's lending me his this weekend."], ["W", "Drive safely!"]] },
          opts: [
            { t: "They don't have a car.", ok: true, why: "女性は車を売りました。男性はまだ買えず、週末は父の車を借ります。" },
            { t: "They will drive this weekend.", why: "週末に運転するのは男性だけです。女性は、引っ越してから運転していません。" },
            { t: "They are new drivers.", why: "きのう取ったのは男性です。女性は 10 年前から持っています。" },
            { t: "They take the train to work.", why: "電車のほうが速いと言ったのは女性です。男性が何で通うかは言っていません。" } ] } ] },

    { id: "e", no: "第 4 問 A〔1〕", title: "山の日の出", pt: 4, min: 2,
      lead: ["女の子が、家族で山へ行った日の話をしている。話を聞き、起きた順に、絵を 4 つ並べよ。絵は 5 つあり、1 つは使わない。音声は 1 回だけ聞く。",
        { n: 1, koe: [["W", "The best part of our trip was the sunrise. We saw it from the top of a mountain. To get there in time, we climbed for three hours in the dark with small lights. It was freezing at the top, so we had hot soup in a little hut until the sky turned orange. We were going to take the cable car down, but it had stopped because of the wind. So we walked. I don't remember the bus ride home. I slept like a baby."]] } ],
      qs: [
        { type: "digits", pt: 4, unit: "kiku", to: 6, q: "起きた順に並べよ。4 つとも合って 4 点である。\n1 番目 [ア]\n2 番目 [イ]\n3 番目 [ウ]\n4 番目 [エ]", ans: { "ア": 2, "イ": 0, "ウ": 4, "エ": 3 },
          sets: [ { for: ["ア", "イ", "ウ", "エ"], opts: YAMA } ],
          traps: [["ア", 4, "日の出は、いちばんよかった事として、はじめに話しただけです。その前に、暗い中を 3 時間登りました。"], ["ア", 0, "スープを飲んだのは、上に着いてからです。先に、暗い中を登りました。"], ["イ", 4, "空がオレンジ色になるまで（until the sky turned orange）、小屋でスープを飲んで待ちました。日の出は、その後です。"], ["ウ", 0, "スープを飲んだのは、日の出を待つ間です。"], ["ウ", 1, "were going to take は「乗るつもりだった」です。風で止まっていたので、乗っていません。"], ["エ", 1, "風で止まっていたので、乗らずに歩いて下りました。この絵は使いません。"]],
          after: "暗い中を登る → 小屋でスープを飲む → 日の出を見る → 帰りのバスで眠る、の順です。いちばんよかった日の出から話が始まるので、聞こえた順と起きた順が違います。ケーブルカーは、乗るつもりだっただけで、乗っていません。" } ] },

    { id: "f", no: "第 4 問 A〔2〕", title: "品物に付ける札の表", pt: 4, min: 2,
      lead: ["売り上げを寄付する市（charity sale）で、係の人が、手伝いの生徒に、品物に付ける札（tag）の色を説明している。説明を聞き、下の表の空欄に入る色を選べ。同じ色を 2 度以上選んでもよい。音声は 1 回だけ聞く。",
        { n: 1, koe: [["M", "Thank you for helping at our charity sale. Before we open, please put a colored tag on each item. Clothes for adults get a blue one, and clothes for children get a yellow one. Toys get the same color as children's clothes, because we sell them on the same table. Anything that uses electricity is orange. All other things for the house are white. Books are usually red, but we used up our red tags last year. So let's use green for them this time."]] } ],
      table: { cap: "Charity Sale Tags", head: ["Item", "Color"], rows: [["Table lamp", "（問\u00a01）"], ["Man's shirt", "blue"], ["Cookbook", "（問\u00a02）"], ["Teddy bear", "（問\u00a03）"], ["Teacup", "（問\u00a04）"]] },
      qs: [
        { type: "choice", pt: 1, unit: "kiku", to: 7, q: "Table lamp の色", opts: iro("orange", { orange: "電気を使う物（anything that uses electricity）はオレンジです。電灯は電気を使います。", white: "白は、電気を使う物のほかの（all other）家庭用品です。電灯は電気を使うので、先にオレンジに入ります。", blue: "青は、大人の服です。", green: "緑は、赤の札の代わりに、本に付けます。", red: "赤の札は、もうありません。", yellow: "黄色は、子どもの服とおもちゃです。" }) },
        { type: "choice", pt: 1, unit: "kiku", to: 4, q: "Cookbook の色", opts: iro("green", { green: "本はいつもは赤ですが、赤の札を使い切ったので、今回は緑です。", red: "いつもの年の色です。but の後で、赤の札は去年使い切ったと言っています。", white: "白は家庭用品です。料理の本は、本として扱います。", blue: "青は、大人の服です。", orange: "オレンジは、電気を使う物です。", yellow: "黄色は、子どもの服とおもちゃです。" }, ["blue", "orange", "white", "yellow"]) },
        { type: "choice", pt: 1, unit: "kiku", to: 7, q: "Teddy bear の色", opts: iro("yellow", { yellow: "おもちゃは子どもの服と同じ色です。子どもの服は黄色なので、くまのぬいぐるみも黄色です。", blue: "青は、大人の服です。おもちゃと同じ色なのは、子どもの服のほうです。", green: "緑は、赤の札の代わりに、本に付けます。", orange: "オレンジは、電気を使う物です。", red: "赤の札は、もうありません。", white: "白は、家庭用品です。" }) },
        { type: "choice", pt: 1, unit: "kiku", to: 7, q: "Teacup の色", opts: iro("white", { white: "ティーカップは、電気を使わない家庭用品なので、all other things for the house に入ります。色は白です。", orange: "オレンジは、電気を使う物です。ティーカップは電気を使いません。", blue: "青は、大人の服です。", green: "緑は、赤の札の代わりに、本に付けます。", red: "赤の札は、もうありません。", yellow: "黄色は、子どもの服とおもちゃです。" }) } ] },

    { id: "g", no: "第 4 問 B", title: "ボードゲームを選ぶ", pt: 4, min: 3,
      lead: ["あなたは、いとこの家に集まった日に、みんなで遊ぶボードゲーム（board game）をさがしている。4 人が、自分の好きなゲームを 1 つずつすすめている。4 人の説明を聞き、次の 3 つの条件をすべて満たすものを選べ。音声は 1 回だけ聞く。",
        "条件 A：7 人でいっしょに遊べる。\n条件 B：1 時間以内に終わる。\n条件 C：字を読めない子も、ひとりで分かる。",
        { n: 1, koe: [
          ["W1", "My favorite is Sheep Market. You trade sheep for bread and houses. There isn't a single word on the cards, so even small children understand them. A game is over in about forty minutes. It's made for four people, but a fifth person can join."],
          ["M1", "Try Lost Keys. You look for a key hidden under one of the cups. Everything is shown with pictures, so my little brother doesn't need any help. Eight of us played it last weekend. Each game took half an hour, and everyone wanted to play again."],
          ["W2", "Moon Garden is great for big groups. Up to ten people can play. You take a card and do what it says. My five-year-old cousin loves it, but someone has to sit beside her and read. It's short, too. It usually ends within forty-five minutes."],
          ["M2", "I recommend Night Fishing. You catch paper fish in a dark room with a small light. The more players you have, the better, and you only need to know your colors. We started at seven, and when somebody finally won, it was almost ten o'clock."]] } ],
      qs: [
        { type: "choice", pt: 4, unit: "kiku", to: 7, q: "3 つの条件をすべて満たすものを選べ。", opts: [
          { t: "Lost Keys", ok: true, why: "8 人で遊んだことがあり、1 回は 30 分です。全部が絵で示されていて、小さい弟も助けが要りません。3 つとも合います。" },
          { t: "Sheep Market", why: "字がなく、40 分ほどで終わりますが、4 人用で、5 人目までしか入れません。条件 A に合いません。" },
          { t: "Moon Garden", why: "10 人まで、45 分以内ですが、カードに書いてあることをする遊びで、5 歳の子には読んであげる人が要ります。条件 C に合いません。" },
          { t: "Night Fishing", why: "人数が多いほどよく、色が分かれば遊べますが、7 時に始めて、終わったのは 10 時近くです。1 時間をこえるので、条件 B に合いません。" } ] } ] },

    { id: "h", no: "第 5 問", title: "信号のない交差点", pt: 16, min: 6,
      lead: ["大学で、環状の交差点（roundabout）を、信号のある交差点（intersection）と比べる講義を、ワークシートにメモを取りながら聞く。先にワークシートと、問 1 から問 3 までを読むこと。問 4 と問 5 には、別の音声がある。どの音声も 1 回だけ聞く。",
        { n: 1, koe: [["", "Think of an intersection, a place where two busy roads cross. What makes it safe? Most people would say traffic lights. But some towns have taken their lights away and built roundabouts. A roundabout is a road in the shape of a circle. All the cars go around it in the same direction, and each one leaves at the road it wants. No light tells you when to go. You have to slow down, look, and wait for a space. That may sound dangerous, but studies tell a different story. When an intersection with traffic lights becomes a roundabout, accidents that hurt people become much less common. Why? When the light is green, drivers feel safe, so they don't slow down. If one driver makes a mistake, a car may hit another car in the side at high speed. At a roundabout, nobody can drive straight through. The curve makes everyone go slowly. Small accidents still happen, but slow cars going the same way don't do much harm. There is another good point. When a storm cuts off the electricity, traffic lights go out, but a roundabout works just as usual. Of course, roundabouts aren't perfect. They often need more land than an intersection with lights, so it can be hard to build one in the middle of a city. And at first, many drivers don't like the idea. But when they are asked again a year later, more of them say they are happy with it. We often think that a place is safe when something tells us what to do. But sometimes a place is safer when it makes us use our own eyes."]] } ],
      table: { cap: "Worksheet", head: ["Topic", "Notes"], rows: [["Main point", "At a roundabout, drivers（問\u00a01）."], ["Bad accidents at traffic lights", "A car is hit in the（問\u00a02\u00a0ア）."], ["Problem with roundabouts", "They often take up a lot of（問\u00a02\u00a0イ）."], ["When a storm stops the electricity", "Compared with other days, a roundabout works（問\u00a03\u00a0ウ）."], ["Drivers' opinions", "They get（問\u00a03\u00a0エ） with time."]] },
      qs: [
        { type: "choice", pt: 3, unit: "kiku", to: 7, q: "ワークシートの（問\u00a01）に入るものを選べ。\nAt a roundabout, drivers (　　　　).", opts: [
          { t: "have to pay attention and go slowly", ok: true, why: "曲がった道なので速く走れず、信号がないので自分で見て待ちます。終わりの use our own eyes も、同じことを言っています。" },
          { t: "don't have to think about what to do", why: "それは、信号が教えてくれる交差点です。環状の交差点では、自分で見て、入れるすき間を待ちます。" },
          { t: "can keep the same speed without stopping", why: "slow down, look, and wait for a space と言っています。道が曲がっているので、速さも落ちます。" },
          { t: "meet fewer cars than at traffic lights", why: "車の数が減るという話はありません。減るのは、けが人の出る事故です。" } ] },
        { type: "digits", pt: 2, unit: "kiku", to: 7, q: "ワークシートの（問\u00a02\u00a0ア）に [ア]、（問\u00a02\u00a0イ）に [イ] を入れよ。2 つとも合って 2 点である。", ans: { "ア": 5, "イ": 3 },
          sets: [ { for: ["ア", "イ"], opts: ["back", "electricity", "front", "land", "money", "side"] } ],
          traps: [["ア", 0, "後ろからぶつかるという話はありません。交わる道から来た車が、横（side）にぶつかります。"], ["ア", 2, "正面の話は出てきません。hit another car in the side と言っています。"], ["イ", 1, "電気が要るのは信号のほうです。嵐で電気が止まっても、環状の交差点はいつもどおり使えます。"], ["イ", 4, "お金の話は出てきません。町のまん中に作りにくいのは、土地が要るからです。"]],
          after: "信号のある交差点では、まちがえた車が、高速で別の車の横（side）にぶつかることがあります。環状の交差点は、信号のある交差点より広い土地（land）が要ることが多いので、町のまん中には作りにくいと言っています。" },
        { type: "digits", pt: 2, unit: "kiku", to: 7, q: "ワークシートの（問\u00a03\u00a0ウ）と（問\u00a03\u00a0エ）に入る語を選べ。2 つとも合って 2 点である。\nウ：[ウ]\nエ：[エ]", ans: { "ウ": 4, "エ": 0 },
          sets: [ { for: ["ウ", "エ"], opts: ["better", "less", "more", "slower", "the same", "worse"] } ],
          traps: [["ウ", 5, "信号は電気が止まると消えますが、環状の交差点は電気を使いません。works just as usual（いつもと同じように使える）と言っています。"], ["ウ", 3, "ゆっくり走るのは、いつものことです。嵐のときだけ遅くなるとは言っていません。"], ["ウ", 0, "信号よりは役に立ちますが、いつもよりよくなるわけではありません。just as usual は「いつもと同じ」です。"], ["エ", 5, "at first は「はじめは」です。1 年後には、よいと言う人が増えます。"], ["エ", 4, "はじめはいやがる人が多く、1 年後には、よいと言う人が増えます。意見は変わっています。"]],
          after: "嵐で電気が止まると信号は消えますが、環状の交差点は works just as usual、つまりいつもと同じ（the same）です。運転する人は、はじめはいやがりますが、1 年後には満足している人が増えます。意見はよく（better）なっていきます。" },
        { type: "choice", pt: 4, unit: "kiku", to: 5, q: "講義の後の、2 人の学生の発言を順に聞け。はじめに男性、次に女性が話す。講義の内容に合うのはどの発言か。",
          fig: { n: 1, koe: [["M", "So a green light can make an intersection more dangerous, because drivers stop being careful."], ["W", "And cars never hit each other at a roundabout, because they're all going the same way around."]] },
          opts: [
            { t: "男性の発言だけ", ok: true, why: "青信号だと運転する人は安心して速度を落とさない、と講義は言っています。男性の発言は合います。女性の発言は合いません。Small accidents still happen（小さな事故はやはり起きる）と言っています。" },
            { t: "女性の発言だけ", why: "never hit each other が言いすぎです。同じ向きに走っていても、小さな事故は起きます。大きな害になりにくいだけです。" },
            { t: "2 人の発言の両方", why: "女性の発言が合いません。同じ向きに走ることは講義のとおりですが、ぶつからないとは言っていません。" },
            { t: "どちらの発言も合わない", why: "男性の発言は合っています。When the light is green, drivers feel safe, so they don't slow down. の言いかえです。" } ] },
        { type: "choice", pt: 5, unit: "yomi2", to: 7, q: "講義の後で、2 人の学生が、下のグラフを見ながら話している。グラフと講義の内容から、どのようなことが言えるか。最も適切なものを選べ。",
          fig: [{ n: 1, koe: [["W", "This graph shows accidents at one intersection in my town, before and after it became a roundabout."], ["M", "There were still sixteen in a year? That's not a big change."], ["W", "Look at the other two bars."], ["M", "Oh, I see. But maybe fewer cars use that road now."], ["W", "No, the number of cars is the same. Think about how they move."]] }, jiko],
          opts: [
            { t: "Far fewer accidents hurt people, as cars go through the intersection more slowly.", ok: true, why: "けが人の出た事故は 10 から 2 に減りました。講義では、曲がった道で全員がゆっくり走るので、ぶつかっても害が小さいと言っています。" },
            { t: "Far fewer accidents hurt people, as many drivers now choose another road.", why: "前半はグラフと合いますが、会話で the number of cars is the same（車の数は同じ）と言っています。" },
            { t: "The number of all accidents fell by half, as drivers became more careful.", why: "事故の全部は 20 から 16 です。半分にはなっていません。" },
            { t: "The number of all accidents went up, as drivers had no lights to follow.", why: "事故の全部も 20 から 16 に減っています。増えていません。" } ] } ] },

    { id: "i", no: "第 6 問 A", title: "字幕か、吹きかえか", pt: 6, min: 2,
      lead: ["Marcus と Winnie が、これから見る外国の映画の、字幕（subtitles）について話している。2 人の対話を聞き、問 1 と問 2 の答えとして最も適切なものを 1 つずつ選べ。音声は 1 回だけ聞く。",
        { n: 1, koe: [["Marcus", "Winnie, there are two ways to see the French movie today. One has subtitles. In the other, everyone speaks English."], ["Winnie", "Let's see the one with subtitles, Marcus. I want to hear the real actors."], ["Marcus", "But you don't understand a word of French."], ["Winnie", "No, but I can hear when someone is afraid, or trying not to cry. If another person speaks for them, you lose that."], ["Marcus", "I see. My problem is that when I'm reading, I miss things on the screen. Last time, I didn't even notice the thief."], ["Winnie", "You'll get used to it. After ten minutes, I forget that I'm reading."], ["Marcus", "Maybe. But what about my sister? She's coming with us, and she's only six."], ["Winnie", "Oh, I forgot about Lucy. She can't read that fast, can she?"], ["Marcus", "No. She'd be asking us questions all the time, and everyone around us would get angry."], ["Winnie", "Then we have no choice today. I'll go again with my mother and see it my way."], ["Marcus", "Thanks, Winnie. I'll get three tickets."]] } ],
      qs: [
        { type: "choice", pt: 3, unit: "kiku", to: 5, q: "What is Winnie's main point about movies with subtitles?", opts: [
          { t: "The actors' own voices carry their feelings.", ok: true, why: "こわがっているときや、泣くのをこらえているときが声で分かる、別の人の声ではそれがなくなる、と言っています。それをまとめた言い方です。" },
          { t: "They are a good way to learn a foreign language.", why: "フランス語が分からないと言われて、No（分からない）と認めています。勉強のためとは言っていません。" },
          { t: "Reading helps people notice small things.", why: "読んでいると画面の物を見落とす、と言ったのは Marcus です。向きも逆です。" },
          { t: "Children can enjoy them with some help.", why: "6 歳の妹は字幕を速く読めない、という話になりました。" } ] },
        { type: "choice", pt: 3, unit: "kiku", to: 4, q: "What did Marcus and Winnie decide to do today?", opts: [
          { t: "See the movie in English", ok: true, why: "妹は字幕を読めないので、Winnie は Then we have no choice today. と言いました。残るのは、みんなが英語を話すほうです。" },
          { t: "See the movie with subtitles", why: "Winnie のはじめの案です。それは、別の日に母と見に行くことにしました。" },
          { t: "Leave Marcus's sister at home", soto: 1, why: "妹も行きます。Marcus が買うのは 3 人分の券です。" },
          { t: "Go to the movie another day", why: "別の日にもう一度行くのは、Winnie と母です。きょうも 3 人で見ます。" } ] } ] },

    { id: "j", no: "第 6 問 B", title: "校庭の落ち葉", pt: 8, min: 3,
      lead: ["Mike、Morris、Wilma の 3 人の生徒が、校庭の落ち葉をはく（sweep）ことについて話している。会話を聞き、問 1 と問 2 の答えとして最も適切なものを 1 つずつ選べ。音声は 1 回だけ聞く。",
        { n: 1, koe: [["Mike", "Morris, Wilma, are you free on Saturday? We're going to sweep up all the leaves in the schoolyard."], ["Morris", "All of them, Mike? I'd leave the ones on the grass under the trees."], ["Mike", "Why, Morris? They look messy, and they'll blow all over the place."], ["Morris", "A lot of insects sleep under them in winter. Our science club counted. We found more than twice as many under the leaves as on the bare ground. And birds need those insects to feed their babies in spring."], ["Wilma", "But wet leaves are dangerous, Morris. My grandfather slipped on some last winter and hurt his back."], ["Morris", "On a path, right? I'd sweep the paths, of course. Nobody walks under those trees, Wilma."], ["Wilma", "Oh, if the paths are clear, that's fine with me. And we'd have less work."], ["Mike", "Well, it did take ten of us three hours last year."], ["Morris", "So you agree, Mike?"], ["Mike", "Sorry, no. Our parents are visiting the school next week, and I want the whole yard to look clean."], ["Wilma", "We could put up a sign to tell them why the leaves are there."], ["Mike", "A sign won't make it look better, Wilma. Let's ask our teacher to decide."], ["Morris", "Fair enough. I'll show her the numbers from our science club."]] } ],
      qs: [
        { type: "choice", pt: 4, unit: "kiku", to: 8, q: "会話の終わりで、木の下の落ち葉を残すことに賛成しているのは、3 人のうちだれか。", opts: [
          { t: "Morris と Wilma", ok: true, why: "Morris は、はじめから木の下の葉を残したいと言っています。Wilma は、すべると心配しましたが、道をはくなら that's fine with me と考えを変えました。Mike は Sorry, no. と断っています。" },
          { t: "Morris だけ", why: "Wilma は、はじめは心配していましたが、道をはくと聞いて賛成に変わりました。" },
          { t: "Mike と Wilma", why: "Mike は、保護者が来るので全部きれいにしたいと言っています。残したいと言い出したのは Morris です。" },
          { t: "3 人とも", why: "Mike は、終わりまで賛成していません。A sign won't make it look better と言っています。" } ] },
        { type: "choice", pt: 4, unit: "kiku", to: 8, q: "Morris の意見の根拠になる図を選べ。図の数は、この問題のために作ったものである。", opts: [
          { ...bou("棒グラフ。1 平方メートルで見つかった虫の数。葉の下が 60、何もない地面が 25", "Insects found", [["leaves", 64, "60"], ["bare", 27, "25"]], "per square meter"), ok: true, why: "Morris は、葉の下の虫が、何もない地面（bare ground）の 2 倍より多かったと言っています。60 は 25 の 2 倍より多い数です。" },
          { ...bou("棒グラフ。すべった人の数。ぬれた葉の上が 8、かわいた葉の上が 2", "People slipped", [["wet", 64, "8"], ["dry", 16, "2"]], "on leaves"), why: "ぬれた葉ですべると言ったのは Wilma です。葉を残すことへの心配で、Morris の理由とは逆の向きです。" },
          { ...bou("棒グラフ。落ち葉をはく時間。校庭の全部が 3 時間、道だけが 1 時間", "Time to sweep", [["all", 64, "3"], ["paths", 21, "1"]], "hours"), why: "仕事が減ると言ったのは Wilma、3 時間と言ったのは Mike です。Morris は、時間を理由にしていません。" },
          { ...bou("棒グラフ。学校に来た保護者の数。2024 年が 120 人、2025 年が 150 人", "Parents' visit", [["2024", 51, "120"], ["2025", 64, "150"]], "people"), why: "保護者が来ることを気にしているのは Mike です。全部をはきたい理由になります。" } ] } ] } ]
});
}
