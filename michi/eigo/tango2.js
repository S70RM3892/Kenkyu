/* 英語 語彙 2。英文、設問、解説はすべて自作。組の用例と、誤答が使えないことの確かめは review/michi-eigo-tango2.md */
{
const { make, txt, seg, dot } = FIGS.kit;

/* 単元の語の一覧。まとめ（points）が読む。[語, 訳] */
const KUMI2 = [
  { n: "動詞と名詞の組", w: [["make an effort", "努力する"], ["make progress", "進歩する"], ["do harm to 〜", "〜に害を与える"], ["pay attention to 〜", "〜に注意を払う"], ["play a role in 〜", "〜で役割を果たす"], ["take advantage of 〜", "〜を利用する、〜につけこむ"], ["reach an agreement", "合意に達する"], ["keep / break a promise", "約束を守る / 破る"], ["form / break a habit", "習慣を身につける / やめる"]] },
  { n: "形容詞、副詞の組", w: [["a large population", "多い人口"], ["a high price", "高い値段"], ["a wide range of 〜", "幅広い〜"], ["a close relationship", "親しい関係"], ["a narrow escape", "あやうく助かること"], ["highly unlikely", "まずありそうもない"], ["deeply grateful", "深く感謝して"], ["badly damaged", "ひどくこわれた"], ["fully aware of 〜", "〜を十分に知っている"]] },
  { n: "前置詞との組", w: [["prevent A from doing", "A が〜するのを防ぐ"], ["differ from 〜", "〜と違う"], ["result from 〜", "〜から起こる（後ろが原因）"], ["result in 〜", "〜という結果になる（後ろが結果）"], ["contribute to 〜", "〜の一因となる、〜に役立つ"], ["adapt to 〜", "〜に慣れる、適応する"], ["concentrate on 〜", "〜に集中する"], ["provide A with B", "A に B を与える"], ["consist of 〜", "〜でできている"], ["be capable of doing", "〜する力がある"]] },
  { n: "似た語の使い分け", w: [["doubt / suspect", "〜ではないと思う / 〜ではないかと思う"], ["avoid / prevent", "自分が〜しないようにする / 人や物が〜するのを防ぐ"], ["rob / steal", "人や店から奪う / 物を盗む"], ["fit / suit", "大きさが合う / 似合う、都合がよい"], ["remember / remind", "自分が覚えている / 人に思い出させる"], ["fare / fee", "乗り物の料金 / 入場や手続きなどの料金"]] },
  { n: "よい意味と悪い意味", w: [["thrifty ⇔ stingy", "倹約な ⇔ けちな"], ["determined ⇔ stubborn", "意志の固い ⇔ がんこな"], ["curious ⇔ nosy", "知りたがる ⇔ せんさく好きな"], ["confident ⇔ arrogant", "自信のある ⇔ いばった"], ["childlike ⇔ childish", "子どもらしい ⇔ 子どもっぽい"], ["famous ⇔ notorious", "有名な ⇔ 悪い評判で知られた"]] },
  { n: "前の文を受ける抽象語", w: [["phenomenon", "現象（複数形は phenomena）"], ["notion", "考え"], ["context", "前後関係、背景"], ["factor", "要因"], ["approach", "取り組み方"], ["challenge", "むずかしい課題"], ["decline", "減ること、おとろえ"], ["burden", "重荷、負担"]] },
  { n: "言いかえに使う語", w: [["vehicle", "乗り物、車両"], ["crop", "農作物"], ["relative", "親族"], ["rarely", "めったに〜ない"], ["refuse", "断る"], ["absent", "欠席の、いない"], ["lack", "足りないこと、ないこと"], ["ban", "禁止する"]] },
  { n: "強さを決める語", w: [["at least", "少なくとも"], ["at most", "多くても"], ["not necessarily", "必ずしも〜とは限らない"], ["likely", "〜しそうな、ありそうな"]] }
];

/* 図 1：1 つの名詞が、始まり、途中、終わりで相手の動詞を替える */
const DANKAI = {
  promise: { ja: "約束", b: [["する", "make", "make a promise", "約束をする"], ["守る", "keep", "keep a promise", "約束を守る"], ["破る", "break", "break a promise", "約束を破る"]] },
  habit: { ja: "習慣", b: [["始まる", "form", "form a habit", "習慣を身につける"], ["続く", "have", "have a habit", "習慣がある"], ["終わる", "break", "break a habit", "習慣をやめる"]] },
  control: { ja: "操作", b: [["始まる", "take", "take control of the boat", "船の操縦を引き受ける"], ["続く", "keep", "keep control of the boat", "船をあやつり続ける"], ["終わる", "lose", "lose control of the boat", "船をあやつれなくなる"]] }
};
FIGS.kumidankai = host => make(host, { id: "kumidankai", label: "1 つの名詞の、始まり、途中、終わりの 3 つの段階に、相手の動詞が 1 つずつ付く図", h: 176, state: { k: "promise", v: "0", o: 0, p: "promise0" },
  controls: [{ type: "choice", id: "k", label: "名詞", options: Object.keys(DANKAI).map(k => [k, `${k} ${DANKAI[k].ja}`]) }, { type: "choice", id: "v", label: "段階", options: [["0", "1 番目"], ["1", "2 番目"], ["2", "3 番目"]] }, { type: "button", label: "動詞を見る", act: st => { st.o = 1; } }],
  draw(x, w, h, st, c) {
    if (st.p !== st.k + st.v) { st.p = st.k + st.v; st.o = 0; }
    const o = DANKAI[st.k], W = Math.min(w - 20, 440), L = (w - W) / 2, X = i => L + W * (i + .5) / 3, y = 66;
    seg(x, [L, y], [L + W, y], c.sub, 2); seg(x, [L + W, y], [L + W - 9, y - 6], c.sub, 2); seg(x, [L + W, y], [L + W - 9, y + 6], c.sub, 2);
    o.b.forEach(([s, v], i) => { const on = +st.v === i; dot(x, [X(i), y], on ? 9 : 6, on ? c.red : c.paper, on ? c.red : c.ink);
      txt(x, s, [X(i), y + 26], on ? c.ink : c.sub, { a: "center", s: 14 }); txt(x, on ? (st.o ? v : "？") : "", [X(i), 34], c.red, { a: "center", b: 1, s: 20 }); });
    const b = o.b[+st.v]; txt(x, st.o ? b[2] : `（　）${b[2].slice(b[1].length)}`, [w / 2, 126], c.ink, { a: "center", b: 1, s: 18 }); txt(x, b[3], [w / 2, 154], c.sub, { a: "center", s: 14 });
  },
  read(st) { const o = DANKAI[st.k], b = o.b[+st.v]; return st.o && st.p === st.k + st.v ? `${b[2]}：${b[3]}` : `「${b[3]}」の動詞を、声に出して言う。`; } });
FIG_TASKS.kumidankai = ["「動詞を見る」を押す前に、3 つの段階の動詞を順に言う", "promise と habit で、同じ break の訳がどう変わるかを比べる"];

/* 図 2：同じ事実を、書き手の気持ちで言い分ける */
const KIMOCHI = {
  a: { n: "お金", f: "お金をあまり使わない", w: [["stingy", "けちだ"], ["spends little money", "お金をあまり使わない"], ["thrifty", "倹約家だ"]] },
  b: { n: "考え", f: "人に言われても考えを変えない", w: [["stubborn", "がんこだ"], ["does not change her mind", "考えを変えない"], ["determined", "意志が固い"]] },
  c: { n: "質問", f: "いろいろなことを知りたがる", w: [["nosy", "せんさく好きだ"], ["asks a lot of questions", "たくさん質問をする"], ["curious", "好奇心が強い"]] },
  d: { n: "自分", f: "自分の力を信じている", w: [["arrogant", "いばっている"], ["believes in her own ability", "自分の力を信じている"], ["confident", "自信がある"]] }
};
FIGS.kotobakimochi = host => make(host, { id: "kotobakimochi", label: "1 つの事実を、悪く言う、気持ちを入れない、よく言う、の 3 通りに言い分ける図", h: 176, state: { k: "a", v: "1" },
  controls: [{ type: "choice", id: "k", label: "事実", options: Object.entries(KIMOCHI).map(([k, o]) => [k, o.n]) }, { type: "choice", id: "v", label: "書き手の気持ち", options: [["0", "悪く言う"], ["1", "入れない"], ["2", "よく言う"]] }],
  draw(x, w, h, st, c) {
    const o = KIMOCHI[st.k], v = +st.v, W = Math.min(w - 40, 380), L = (w - W) / 2, X = i => L + W * i / 2, y = 78, [en, ja] = o.w[v];
    txt(x, "事実：" + o.f, [w / 2, 20], c.ink, { a: "center", s: 15 });
    seg(x, [L, y], [L + W, y], c.sub, 2); [0, 1, 2].forEach(i => { seg(x, [X(i), y - 6], [X(i), y + 6], c.sub, 2); }); dot(x, [X(v), y], 9, c.red, c.red);
    txt(x, "悪く言う", [L - 10, y - 24], v === 0 ? c.red : c.sub, { s: 14 }); txt(x, "よく言う", [L + W + 10, y - 24], v === 2 ? c.red : c.sub, { a: "right", s: 14 });
    txt(x, v === 1 ? `She ${en}.` : `She is ${en}.`, [w / 2, 122], c.ink, { a: "center", b: 1, s: 18 }); txt(x, `彼女は${ja}。`, [w / 2, 152], c.sub, { a: "center", s: 15 });
  },
  read(st) { const o = KIMOCHI[st.k], v = +st.v, [en, ja] = o.w[v]; return `${v === 1 ? "She" : "She is"} ${en}.「彼女は${ja}」。${["書き手は、よく思っていない。", "事実だけを言っている。", "書き手は、よいことだと見ている。"][v]}`; } });
FIG_TASKS.kotobakimochi = ["「悪く言う」と「よく言う」を切りかえ、動かない部分（事実）と、変わる部分（気持ち）を分けて言う", "ほかの 3 つの事実でも、語を見る前に、よく言う語を予想する"];

/* 図 3：本文の語と選択肢の語の広さを比べる。打ち消しにすると、言える向きが逆になる */
const IREKO = [["carrots", "ニンジン"], ["vegetables", "野菜"], ["food", "食べ物"]];
FIGS.kotobairekko = host => make(host, { id: "kotobairekko", label: "食べ物、野菜、ニンジンの 3 つのわくが内側へ重なる図。本文の語と選択肢の語のわくに印が付く", h: 208, state: { g: "y", a: "0", b: "1", o: 0, p: "y01" },
  controls: [{ type: "choice", id: "g", label: "文", options: [["y", "買った"], ["n", "買わなかった"]] }, { type: "choice", id: "a", label: "本文", options: IREKO.map(([e], i) => [String(i), e]) }, { type: "choice", id: "b", label: "選択肢", options: IREKO.map(([e], i) => [String(i), e]) }, { type: "button", label: "判定を見る", act: st => { st.o = 1; } }],
  draw(x, w, h, st, c) {
    const key = st.g + st.a + st.b; if (st.p !== key) { st.p = key; st.o = 0; }
    const W = Math.min(w - 16, 400), L = (w - W) / 2;
    [2, 1, 0].forEach(i => { const k = 2 - i, X = L + k * 14, Y = 6 + k * 44, ww = W - k * 28, hh = 152 - k * 50, A = +st.a === i, B = +st.b === i;
      x.fillStyle = A ? c.redfill : c.paper; x.fillRect(X, Y, ww, hh); x.strokeStyle = B ? c.red : c.sub; x.lineWidth = B ? 3 : 1; x.strokeRect(X, Y, ww, hh);
      txt(x, `${IREKO[i][0]} ${IREKO[i][1]}`, [X + 10, Y + 20], c.ink, { b: 1, s: 15 }); txt(x, A && B ? "本文と選択肢" : A ? "本文" : B ? "選択肢" : "", [X + ww - 10, Y + 20], c.red, { a: "right", b: 1, s: 14 }); });
    const ok = st.g === "y" ? +st.b >= +st.a : +st.b <= +st.a; txt(x, st.o ? (ok ? "本文から、必ず言える" : "本文からは、言えない") : "本文から、選択肢のことが言えるか", [w / 2, 184], st.o ? c.red : c.sub, { a: "center", b: st.o, s: 16 });
  },
  read(st) { const s = i => st.g === "y" ? `She bought ${IREKO[+i][0]}.` : `She did not buy any ${IREKO[+i][0]}.`, a = +st.a, b = +st.b, same = a === b, wide = b > a, o = st.o && st.p === st.g + st.a + st.b;
    return `本文 ${s(a)}　選択肢 ${s(b)}　` + (!o ? "言えるかどうかを予想する。" : same ? "同じ文なので、言える。" : st.g === "y" ? (wide ? "広い語に言いかえたので、言える。" : "せまい語にすると、書かれていないことを足す。") : (wide ? "広い語にすると、買ったかもしれない物まで打ち消す。" : "広いほうを全部打ち消しているので、中の 1 つも打ち消せる。")); } });
FIG_TASKS.kotobairekko = ["「買った」のまま、本文を vegetables にして、選択肢を food と carrots に替える。言えるのはどちらかを予想する", "「買わなかった」に替えて、同じ 2 つを試す。言える向きが、なぜ逆になるかを説明する"];

/* 共テ 2 の資料 B */
const SHOKKI = { cap: "Source B　Dishes (plates, bowls, and glasses) on each student's tray at lunch, one Tuesday, 400 students", t: "昼食のお盆に食器をいくつのせていたかの棒グラフ。1 つが48人、2 つが187人、3 つが121人、4 つが32人、5 つ以上が12人",
  draw: z => z.svg(320, 196, z.line(20, 160, 310, 160, "bold"), ...[["1", 48], ["2", 187], ["3", 121], ["4", 32], ["5+", 12]].flatMap(([t, n], i) => { const X = 28 + i * 56, H = n * .68; return [z.rect(X, 160 - H, 40, H, "area"), z.rect(X, 160 - H, 40, H), z.text(X + 20, 160 - H - 12, String(n), "middle"), z.text(X + 20, 178, t, "middle")]; })) };

const kumi = (i, use) => [`${KUMI2[i].n}\n${KUMI2[i].w.map(([a, b]) => `**${a}** ${b}`).join("\n")}`, use];

MICHI.add({
  sub: "eigo", id: "tango2", name: "語のつながりと言いかえ", course: "語彙", order: 105, need: ["tango1"],
  goal: "語を、いっしょに使う相手と組で覚えて使い分け、語にこもる気持ちと抽象語の中身を読み取り、本文と選択肢の言いかえを見抜けるようになる。",

  lesson: [
    { name: "語には相手がいる",
      body: [
        "「濃いお茶」は strong tea、「濃い霧」は thick fog、「濃い茶色」は dark brown です。日本語では同じ「濃い」でも、英語では、相手の名詞によって語が変わります。",
        "お茶に thick を使うと、「どろっとしたお茶」に聞こえます。文法に合っていても、ふつうは使わない組み合わせがあるのです。いっしょによく使われる語の組を **コロケーション** といいます。この単元では、短く「組」と呼びます。",
        "組には 3 つの形があります。\n動詞と名詞：pay attention（注意を払う）\n形容詞や副詞と、その相手：strong tea（濃いお茶）\n前置詞との組：depend on 〜（〜に頼る、〜しだいである）",
        "組を知っていると、読むときは次に来る語を予想でき、書くときは自然な英文になります。",
        "組が分からないときは、辞書で **相手の名詞** を引きます。「濃いお茶」なら tea の例文を見ます。strong や thick から引くより、早く見つかります。" ],
      ex: { q: "strong、thick、dark を 1 度ずつ使って、（　）に入れなさい。\n(1) She drank two cups of (　) coffee to stay awake.\n(2) The airport was closed because of (　) fog.\n(3) He has (　) brown eyes.",
        steps: [
          ["(1) 相手は coffee", "味の濃さなので strong です。眠らないために飲む、という文にも合います。"],
          ["(2) 相手は fog", "先が見えないほど詰まっている濃さなので thick です。"],
          ["(3) 相手は brown", "色の濃さなので dark です。うすい色なら light を使います。"] ],
        a: "(1) strong　(2) thick　(3) dark" },
      check: { type: "choice", q: "（　）に入る語はどれですか。 I forgot about the tea bag for ten minutes, and the tea became too (　) and bitter to drink.", to: 0, opts: [
        { t: "strong", ok: true, why: "お茶やコーヒーの味が濃いことは strong で言います。" },
        { t: "thick", why: "スープや霧の「濃い」です。お茶に使うと、どろっとしている意味になります。ティーバッグを入れたままでも、どろっとはしません。" },
        { t: "deep", why: "deep blue のように、色には使えます。ここは「濃くて苦い」という味の話です。" },
        { t: "hard", why: "「強い、きつい」から考えた形です。hard は「固い、むずかしい」で、お茶の濃さには使いません。" } ] } },

    { name: "動詞と名詞の組",
      body: [
        "動詞と名詞の組は、名詞を先に決めて、相手の動詞を選びます。「努力する」を do にするような、日本語からの置きかえがいちばん外れやすい所です。",
        "**make an effort** 努力する\nShe made an effort to speak slowly.＝彼女は、ゆっくり話すように努めた。\n**make progress** 進歩する\nHe is making good progress in French.＝彼はフランス語がだいぶ上達している。progress は数えない名詞なので、a も -s も付けません。",
        "**do harm to** 〜に害を与える\nToo much water does harm to the roots.＝水が多すぎると、根をいためる。\n**pay attention to** 〜に注意を払う\nPay attention to the road signs.＝道路の標識に注意しなさい。",
        "**play a role in** 〜で役割を果たす\nLuck played a role in his success.＝彼の成功には、運も一役買った。\n**take advantage of** 〜を利用する\nWe took advantage of the sun to dry the curtains.＝日が出たのを利用して、カーテンを干した。相手が人や弱みなら「〜につけこむ」です。\n**reach an agreement** 合意に達する",
        "1 つの名詞でも、段階が進むと動詞が替わります。\n**keep / break a promise** 約束を守る / 破る\n**form / break a habit** 習慣を身につける / やめる\n図で、始まりから終わりまで続けて覚えてください。" ],
      fig: "kumidankai",
      ex: { q: "（　）に動詞を入れなさい。「運転手は約束を守り、道路によく注意を払って、ゆっくり走った」\nThe driver (　) his promise: he (　) close attention to the road and drove slowly.",
        steps: [
          ["1 つ目の相手は promise", "「守る」は keep です。過去のことなので kept にします。protect の「守る」は、危険から人や物を守ることです。"],
          ["2 つ目の相手は attention", "「払う」は、日本語と同じく pay です。過去形は paid です。"],
          ["close attention", "「よく」の部分は、attention に close を付けて表します。"] ],
        a: "kept、paid" },
      check: { type: "choice", q: "（　）に入る語はどれですか。 Bees (　) an important role in growing fruit.", to: 1, opts: [
        { t: "play", ok: true, why: "play a role in 〜で「〜で役割を果たす」です。" },
        { t: "do", why: "「する、果たす」を do に置きかえた形です。role の相手は play です。" },
        { t: "make", why: "make の相手は effort や progress です。role には使いません。" },
        { t: "act", why: "役者が役を「演じる」から考えた形です。「重要な役割を果たす」は play an important role です。" } ] } },

    { name: "形容詞や副詞の組",
      body: [
        "「多い」「高い」「深く」も、相手によって語が決まります。",
        "**a large population** 多い人口（⇔ small）\nThe city has a large population.＝その都市は人口が多い。population は 1 つのまとまりなので、many や few でなく、大きさの語を使います。",
        "**a high price** 高い値段（⇔ low）\nThey paid a high price for the land.＝彼らは、その土地に高い金を払った。品物が主語なら The land is expensive. です。",
        "**a wide range of** 幅広い〜\nThe shop sells a wide range of teas.＝その店は、さまざまな種類のお茶を売っている。\n**a close relationship** 親しい関係\nShe has a close relationship with her aunt.＝彼女は、おばと仲がよい。",
        "**a narrow escape** あやうく助かること\nWe had a narrow escape on the icy road.＝凍った道で、危ないところを助かった。すき間がせまい、と考えます。",
        "副詞にも相手があります。\n**highly unlikely** まずありそうもない\nRain is highly unlikely today.＝今日は、まず雨は降らない。\n**deeply grateful** 深く感謝して\nI am deeply grateful to you.＝あなたに深く感謝しています。",
        "**badly damaged** ひどくこわれた\n「悪く」でなく、程度の大きさを表します。\n**fully aware of** 〜を十分に知っている\nHe was fully aware of the danger.＝彼は、危険を十分に知っていた。" ],
      ex: { q: "英語にしなさい。「この島は人口が少ないが、野菜の値段は高い」",
        steps: [
          ["「人口が少ない」", "The population of this island is small とします。few や little は使いません。"],
          ["「値段は高い」", "主語が the price なので high です。expensive は、品物を主語にして使います。"],
          ["「〜が、…」", "but でつなぎます。"] ],
        a: "The population of this island is small, but the price of vegetables is high.\nまたは This island has a small population, but vegetables are expensive." },
      check: { type: "choice", q: "（　）に入る語はどれですか。 The population of the village is very (　). Only about ninety people live there.", to: 2, opts: [
        { t: "small", ok: true, why: "人口の多い、少ないは、large と small で言います。" },
        { t: "few", why: "few は、few people のように数えられる名詞の複数形に付けます。population は、住む人の全体を 1 つと見る語です。" },
        { t: "light", why: "交通量の少なさは light traffic と言えますが、人口には使いません。" },
        { t: "narrow", why: "「せまい村」という印象に引かれた形です。narrow は幅のせまさで、人口の少なさは表しません。" } ] } },

    { name: "前置詞との組",
      body: [
        "動詞や形容詞は、後ろの前置詞まで入れて 1 語のように覚えます。前置詞の向きを思いうかべると、覚えやすくなります。",
        "**from** 離れる、もと\n**prevent A from doing** A が〜するのを防ぐ\nThe fence prevents sheep from entering the garden.＝柵があるので、羊は庭に入れない。\n**differ from** 〜と違う",
        "from と in で、原因と結果が入れかわる組があります。\n**result from** 〜から起こる（後ろが原因）\nThe error resulted from a wrong date.＝その誤りは、日付の間違いから起こった。\n**result in** 〜という結果になる（後ろが結果）\nThe error resulted in a long delay.＝その誤りで、大きな遅れが出た。",
        "**to** 届く先\n**contribute to** 〜の一因となる、〜に役立つ\nSalt contributed to the damage.＝塩も、傷みの一因となった。よい結果にも悪い結果にも使います。\n**adapt to** 〜に慣れる\nThe plant adapted to dry soil.＝その植物は、乾いた土に適応した。",
        "**on** 1 点に乗る\n**concentrate on** 〜に集中する\n**with** 持たせる\n**provide A with B** A に B を与える\nThey provided us with maps.＝彼らは、私たちに地図をくれた。",
        "**of** 中身\n**consist of** 〜でできている\nThe team consists of six doctors.＝そのチームは、6 人の医師から成る。\n**be capable of doing** 〜する力がある\nThis bird is capable of flying for days.＝この鳥は、何日も飛び続けられる。" ],
      ex: { q: "原因から結果の順に並べてから、訳しなさい。 The delay resulted from a small mistake, and it resulted in the loss of a whole day's work.",
        steps: [
          ["resulted from a small mistake", "from の後ろが原因です。小さな誤り → 遅れ、となります。"],
          ["resulted in the loss of …", "in の後ろが結果です。遅れ → まる 1 日分の仕事が失われた、となります。"],
          ["小さな誤り → 遅れ → 1 日分の損", "矢印にしてから訳すと、向きを間違えません。"] ],
        a: "その遅れは小さな誤りから起こり、そのために、まる 1 日分の仕事がむだになった。" },
      check: { type: "choice", q: "（　）に入る語句はどれですか。 The flood (　) three days of heavy rain in the mountains.", to: 3, opts: [
        { t: "resulted from", ok: true, why: "大雨が原因で、洪水が結果です。from の後ろに原因を置きます。" },
        { t: "resulted in", why: "in の後ろは結果です。洪水のせいで大雨が降ったことになります。" },
        { t: "contributed to", why: "to の後ろは結果です。洪水が大雨の一因になった、という逆の話になります。" },
        { t: "consisted of", why: "consist of は中身を言う組です。洪水が 3 日間の雨でできている、という文になります。" } ] } },

    { name: "似た語の使い分け",
      body: [
        "訳が似ている語は、訳でなく、次の 3 つで見分けます。\n向き：反対のことを言っていないか\n相手：後ろに何が来るか\n場面：何の話で使うか",
        "**doubt / suspect**（向き）\nI doubt that he is ill.＝彼は病気ではないと思う。\nI suspect that he is ill.＝彼は病気ではないかと思う。\ndoubt は「そうではない」、suspect は「そうらしい」のほうへ傾きます。",
        "**avoid / prevent**（相手）\nHe avoided driving at night.＝彼は、夜の運転をしないようにした。\nSnow prevented him from driving.＝雪で、彼は運転できなかった。\navoid doing は、自分がしないようにすることです。人や物が〜するのを止めるなら prevent A from doing です。avoid an accident のように、後ろが悪い出来事なら、どちらも使えます。",
        "**rob / steal**（相手）\nThey robbed the bank of two million yen.＝彼らは、その銀行から 200 万円を奪った。\nThey stole the money from the bank.＝彼らは、銀行からその金を盗んだ。\nrob の後ろは人や店、steal の後ろは盗む物です。",
        "**remember / remind**（相手）\nI remember her voice.＝彼女の声を覚えている。\nThis song reminds me of her.＝この歌を聞くと、彼女を思い出す。\nremind の後ろには「だれに」が来ます。",
        "**fit / suit**（場面）\nThe coat fits me, but it doesn't suit me.＝そのコートは大きさは合うが、私には似合わない。\n**fare / fee**（場面）\na train fare 列車の運賃　an entrance fee 入場料" ],
      ex: { q: "doubted と suspected の違いが出るように訳しなさい。 The dentist doubted that the pain came from the tooth. She suspected that it came from the ear.",
        steps: [
          ["doubted that 〜", "「〜ではないだろうと思った」です。歯が原因だとは考えていません。"],
          ["suspected that 〜", "「〜ではないかと思った」です。耳が原因らしいと考えています。"],
          ["2 つの文をつなげて読む", "歯ではなく耳だろう、と話がつながります。両方を「疑った」と訳すと、考えが見えません。"] ],
        a: "歯科医は、痛みのもとは歯ではないだろうと思った。耳から来ているのではないかと考えた。" },
      check: { type: "choice", q: "（　）に入る語はどれですか。 The kitchen door was open, and the cookies were gone. We (　) that our dog had been there.", to: 4, opts: [
        { t: "suspected", ok: true, why: "戸が開き、クッキーがなくなっています。「犬が入ったらしい」と考えたので suspect です。" },
        { t: "doubted", why: "「犬が入ったはずはないと思った」となり、逆の意味です。1 つ目の文とつながりません。" },
        { t: "reminded", why: "remind は、remind 人 that 〜のように、すぐ後ろに「だれに」が要ります。" },
        { t: "avoided", why: "avoid の後ろには、避ける物か doing の形が来ます。that 節は置けません。" } ] } },

    { name: "よい意味と悪い意味",
      body: [
        "同じ人を見ても、「倹約家」と言う人と「けち」と言う人がいます。事実は同じで、違うのは、言う人の気持ちです。英語にも、こうした組があります。",
        "**thrifty** 倹約な　⇔　**stingy** けちな\nShe is thrifty and mends her own shoes.＝彼女は倹約家で、靴も自分で直す。\nHe is too stingy to buy his son a pen.＝彼はけちで、息子にペンも買ってやらない。",
        "**determined** 意志の固い　⇔　**stubborn** がんこな\n**curious** 知りたがる、好奇心の強い　⇔　**nosy** せんさく好きな\n**confident** 自信のある　⇔　**arrogant** いばった",
        "**childlike** 子どもらしい　⇔　**childish** 子どもっぽい\nShe has a childlike love of snow.＝彼女は、子どものように雪が好きだ。\nDon't be so childish.＝そんな子どもっぽいことはやめなさい。\n大人の行いに childish を使うと、悪く言うことになります。",
        "**famous** 有名な　⇔　**notorious** 悪い評判で知られた\nThe road is notorious for accidents.＝その道は、事故が多いことで知られている。",
        "書き手の意見は、このような語に出ます。I think と書いていなくても、stingy や notorious があれば、よく思っていないと分かります。文脈で変わる語もあるので、前後も見て決めます。" ],
      fig: "kotobakimochi",
      ex: { q: "stubborn と determined の違いが出るように訳しなさい。 Her classmates called her stubborn. Her coach, who had watched her practice the same jump for a year, called her determined.",
        steps: [
          ["2 人が見た事実は同じ", "同じ跳び方を、1 年も練習し続けたことです。"],
          ["stubborn は同級生の言葉", "悪く言う語なので「がんこだ」とします。"],
          ["determined はコーチの言葉", "よく言う語なので「意志が固い」とします。"] ],
        a: "同級生たちは、彼女をがんこだと言った。同じ跳び方を 1 年間練習するのを見てきたコーチは、意志が固いと言った。" },
      check: { type: "choice", q: "書き手が、隣の人をよく思っていないと分かる文はどれですか。", to: 5, opts: [
        { t: "My neighbor is nosy and asks me every day where I am going.", ok: true, why: "nosy は「せんさく好きな」です。知られたくないことまで聞く、という悪い気持ちが入っています。" },
        { t: "My neighbor is curious and reads books about stars every night.", why: "curious は「好奇心が強い」です。悪く言ってはいません。" },
        { t: "My neighbor is thrifty and grows her own vegetables at home.", why: "thrifty は「倹約な」で、お金を賢く使うことをよく言う語です。悪く言うなら stingy です。" },
        { t: "My neighbor is determined to finish her garden wall by herself.", why: "determined は「決心の固い」です。悪く言うなら stubborn です。" } ] } },

    { name: "抽象語の中身を探す",
      body: [
        "長い文章では、前に書いたことを this decline や this notion のように、1 つの抽象語でまとめて受けます。訳すだけで進むと、話が見えなくなります。",
        "手順は 2 つです。\n1　前の文から、その語が指す出来事や考えを探す。\n2　「だれが、何を、どうした」という文に戻す。",
        "**decline** 減ること、おとろえ\nFewer people use the old bridge every year. This decline worries the shops near it.＝this decline は「古い橋を使う人が年々減っていること」です。\n**notion** 考え\nHe rejects the notion that cats dislike water.＝彼は、猫は水がきらいだという考えを認めない。that の後ろが中身です。",
        "**phenomenon** 現象（複数形は phenomena）\nCity nights are warmer than country nights. This phenomenon is well known.＝「都市の夜が、いなかの夜より暖かいこと」です。\n**factor** 要因　the main factor＝いちばんの要因",
        "**approach** 取り組み方　a new approach＝新しいやり方\n**challenge** むずかしい課題\nFinding clean water was the first challenge.＝きれいな水を見つけるのが、最初の難題だった。",
        "**burden** 重荷、負担\nThe cost is a burden on small farms.＝その費用は、小さな農場の重荷になっている。\n**context** 前後関係、背景\nIn this context, “cold” means “unfriendly.”＝この文脈では、cold は「冷たい、よそよそしい」という意味だ。" ],
      ex: { q: "a heavy burden の中身を、日本語で具体的に言いなさい。 Last winter the town asked every family to clear the snow in front of its own house. For young families this was easy. For people over eighty who lived alone, it was a heavy burden.",
        steps: [
          ["it は、前の this と同じ", "どちらも、町が頼んだ「家の前の雪かき」を指します。"],
          ["だれにとって", "a burden を負うのは、「一人で暮らす 80 歳を過ぎた人」です。若い家族と比べています。"],
          ["「だれが、何を」に戻す", "「重荷」と訳すだけで止めず、人と仕事を入れて文にします。"] ],
        a: "一人暮らしの 80 歳を過ぎた人が、家の前の雪かきを自分でしなければならないこと。" },
      check: { type: "choice", q: "this decline の中身はどれですか。 In 1990 more than two hundred children went to the school by the river. Last year there were only nineteen. People give many reasons for this decline, but nobody knows how to stop it.", to: 6, opts: [
        { t: "川のそばの学校に通う子どもが減ったこと", ok: true, why: "200 人を超えていた子どもが、19 人になりました。この 2 つの文を、decline がまとめて受けています。" },
        { t: "川のそばの学校の建物が、古くこわれてきたこと", why: "decline の「おとろえ」から想像した読みです。建物の話は出てきません。前の 2 文は、子どもの数を比べています。" },
        { t: "学校のそばを流れる川の水が減ったこと", why: "river は、学校の場所を言うために出ています。減ったのは水ではありません。" },
        { t: "減った理由を説明できる人が少なくなったこと", why: "People give many reasons は decline の後の話です。decline が受けるのは、前の 2 文です。" } ] } },

    { name: "言いかえの 3 つの型",
      body: [
        "読解の問では、正解の選択肢は、本文と同じ語を使わずに書かれていることが多くあります。言いかえには 3 つの型があります。",
        "**(1) 広い語でまとめる**\ntrucks and buses → large vehicles\n**vehicle** 乗り物、車両　**crop** 農作物\n**relative** 親族（aunts and cousins → relatives）\nせまい語から広い語へは、言いかえられます。逆はできません。She bought vegetables. から、She bought carrots. とは言えません。",
        "**(2) 反対の語を打ち消す**\nHe is always on time. → He is never late.\n**rarely** めったに〜ない（rarely late → almost always on time）\n**refuse** 断る（refused to go → did not agree to go）\n**absent** 欠席の（was absent → was not there）",
        "**(3) 品詞や文の形を変える**\nBecause it did not rain → Because of a **lack** of rain\nThey no longer allow dogs. → Dogs are **banned**.\n**lack** は「足りないこと、ないこと」、**ban** は「禁止する」です。名詞が動詞に、能動が受け身に変わります。",
        "選択肢を読むときは、語が同じかどうかを見ません。「だれが、何を、どうした」が同じかどうかを見ます。",
        "図では、広い語とせまい語を入れかえて、本文から言えるかどうかを試せます。文を打ち消しにすると、言える向きが逆になります。" ],
      fig: "kotobairekko",
      ex: { q: "2 つの文が同じ内容かどうかを確かめなさい。\n本文：Our relatives arrived late because of a lack of buses.\n選択肢：There were not enough buses, so members of our family did not come on time.",
        steps: [
          ["relatives → members of our family", "relatives は「親族」です。ここでは、family の一員という言い方に替えています。"],
          ["arrived late → did not come on time", "反対の語 on time を打ち消しています。"],
          ["a lack of buses → There were not enough buses", "名詞の lack を、文に開いています。"],
          ["because of → so", "原因はバスの不足、結果は遅れたことです。向きも同じです。"] ],
        a: "同じ内容である。" },
      check: { type: "choice", q: "次の文と同じ内容の文はどれですか。 The shop rarely refuses to take back a bag that it has sold.", to: 7, opts: [
        { t: "The shop accepts almost every bag that a customer returns.", ok: true, why: "rarely（めったに〜ない）と refuse（断る）が打ち消し合い、「ほとんど受け取る」となります。" },
        { t: "The shop accepts only a few of the bags that customers return.", why: "rarely だけを読んで、refuse の「断る」を落としています。" },
        { t: "The shop always sells its bags to people who return them.", why: "take back は「引き取る」です。返しに来た人に売る話ではありません。" },
        { t: "The shop often asks its customers to return their old bags.", why: "店のほうから返してくれと頼むとは、書かれていません。" } ] } },

    { name: "少しだけ違う選択肢",
      body: [
        "本文の語を使っているのに、内容が少しだけずれた選択肢があります。ずれ方は、だいたい次の 4 つです。",
        "**(1) 強さ**　some → all、may → will、rarely → never\n**(2) 向き**　原因と結果、増えると減る、前と後が逆\n**(3) 相手と範囲**　この町の子ども → すべての子ども\n**(4) 足しすぎ**　書かれていない理由や気持ちが付く",
        "とくに (1) は見落としやすいので、強さを決める語に印を付けます。",
        "**at least** 少なくとも　**at most** 多くても\nAt most ten people can ride in the boat.＝その船に乗れるのは、多くて 10 人だ。at least なら「少なくとも 10 人」で、逆の向きの話になります。",
        "**not necessarily** 必ずしも〜とは限らない\nExpensive shoes are not necessarily comfortable.＝高い靴が、はきやすいとは限らない。「はきにくい」とは言っていません。",
        "**likely** 〜しそうな\nThe bus is likely to be late.＝バスは遅れそうだ。likely は「きっと」より弱く、「遅れる」と決めてはいません。",
        "迷った選択肢は、「本文のどの語が、この部分に当たるか」を指でたどります。当たる語のない部分が、ずれた所です。" ],
      ex: { q: "本文から言えるのは、A と B のどちらですか。\n本文：Some of the birds that leave the island in autumn may not come back.\nA：Most of the birds that leave the island never return.\nB：It is not certain that all the birds that leave the island will return.",
        steps: [
          ["Some … may not come back", "「戻らない鳥もいるかもしれない」です。数も、確かさも、弱い言い方です。"],
          ["A：Most … never", "some が most に、may not が never に強まっています。"],
          ["B：not certain that all … will return", "「全部が戻るとは限らない」です。本文と同じ強さです。"] ],
        a: "B" },
      check: { type: "choice", q: "次の文から言えることはどれですか。 Planting trees does not necessarily make a street cooler.", to: 8, opts: [
        { t: "Some streets may stay just as hot after trees are planted.", ok: true, why: "「必ず涼しくなるとは限らない」ので、変わらない通りもありうる、と言えます。" },
        { t: "No street becomes cooler after trees are planted.", why: "強さのずれです。not necessarily は「いつもではない」で、「一度もない」ではありません。" },
        { t: "Streets usually become hotter after trees are planted.", why: "暑くなるとは書かれていません。涼しくならないことがある、という話です。" },
        { t: "Streets must be made cooler before trees can be planted there.", why: "前と後が入れかわっています。木を植えるための条件の話ではありません。" } ] } }
  ],

  points: [
    kumi(0, "「〜する」を英語にするとき。名詞を先に決めて、相手の動詞を選ぶ。迷ったら辞書で名詞を引く"),
    kumi(1, "「多い」「高い」「ひどく」を英語にするとき。品物が主語なら expensive、値段が主語なら high"),
    kumi(2, "原因と結果の文では、矢印を書いて向きを確かめる。from の後ろは原因、in と to の後ろは結果"),
    kumi(3, "訳が同じになる語を選ぶとき。向き、相手、場面の 3 つで見分ける"),
    kumi(4, "書き手の意見や気持ちを聞かれたとき。事実と気持ちを分けて読む。文脈で変わることもある"),
    kumi(5, "this や the に続く抽象語が出たとき。前の文から中身を探し、「だれが、何を、どうした」に戻す"),
    kumi(6, "本文と選択肢を比べるとき。広い語でまとめる、反対の語を打ち消す、品詞や文の形を変える、の 3 つの型を探す"),
    kumi(7, "選択肢の強さを確かめるとき。強さ、向き、相手と範囲、足しすぎの 4 つのずれを見る")
  ],

  basic: [
    { type: "choice", q: "（　）に入る語はどれですか。 The two villages talked all night and finally (　) an agreement about the water.", to: 1, opts: [
      { t: "reached", ok: true, why: "reach an agreement で「合意に達する」です。reach は、すぐ後ろに相手を置きます。" },
      { t: "arrived", why: "「達する」から考えた形です。arrive は、後ろに at が要ります。" },
      { t: "paid", why: "pay の相手は attention です。agreement とは組になりません。" },
      { t: "did", why: "「合意する」を do に置きかえた形です。agreement の相手は do ではありません。" } ] },
    { type: "word", q: "「約束を守る」となるように、k で始まる 1 語を、文に合う形で入れなさい。 You can trust Mr. Mori. He always (　) his promises.", ans: ["keeps"], to: 1,
      traps: [["keep", "動詞は合っています。主語が He で、いつものことなので -s を付けます。"], ["kept", "過去形です。always が付き、前の文も今のことを言っているので、現在形にします。"], ["keeping", "文の動詞になる形が要ります。"]],
      after: "keep a promise で「約束を守る」、break a promise で「約束を破る」です。" },
    { type: "choice", q: "正しい文はどれですか。", to: 1, opts: [
      { t: "Emma has made a lot of progress in math this year.", ok: true, why: "make progress で「進歩する」です。progress は数えない名詞なので、「たくさん」は a lot of で表せます。" },
      { t: "Emma has done a lot of progress in math this year.", why: "progress の相手は do でなく make です。" },
      { t: "Emma has made many progresses in math this year.", why: "make は合っています。progress は数えない名詞なので、many も -es も付きません。" },
      { t: "Emma has made a great progress in math this year.", why: "make は合っています。progress は数えない名詞なので、a は付きません。" } ] },
    { type: "choice", q: "（　）に入る語はどれですか。 It is (　) unlikely that the letter will arrive today. All the roads are closed because of the snow.", to: 2, opts: [
      { t: "highly", ok: true, why: "highly unlikely で「まずありそうもない」です。" },
      { t: "deeply", why: "deeply の相手は grateful（感謝して）のような、気持ちを表す語です。" },
      { t: "badly", why: "badly の相手は damaged（こわれた）のような、傷や害を表す語です。" },
      { t: "strongly", why: "「強く」から考えた形です。strongly は、すすめる、反対するなど、意見を言う動詞に付きます。" } ] },
    { type: "choice", q: "[ア] と [イ] に入る語の組み合わせとして正しいものを 1 つ選びなさい。 The roof was [ア] damaged in the storm. A large tree fell on her bed just after she had left the room. It was a [イ] escape.", cols: ["ア", "イ"], to: 2,
      opts: [
        { t: ["badly", "narrow"], ok: true, why: "badly damaged は「ひどくこわれた」、a narrow escape は「あやうく助かること」です。" },
        { t: ["badly", "small"] },
        { t: ["strongly", "narrow"] },
        { t: ["strongly", "small"] } ],
      traps: [["ア", "strongly", "嵐の強さに引かれた形です。こわれ方の程度は badly で表します。"], ["イ", "small", "「わずかの差」を small に置きかえた形です。escape の相手は narrow です。"]] },
    { type: "choice", q: "（　）に入る語はどれですか。 The noise from the street (　) me from sleeping.", to: 3, opts: [
      { t: "prevented", ok: true, why: "prevent A from doing で「A が〜するのを防ぐ」です。「通りの音で眠れなかった」となります。" },
      { t: "avoided", why: "avoid は、自分が何かを避けることです。avoid A from doing の形はありません。" },
      { t: "refused", why: "refuse は「断る」です。後ろは to do の形で、refuse A from doing とは言いません。" },
      { t: "provided", why: "provide は「与える」です。provide A with B の形で使います。" } ] },
    { type: "digits", q: "[ア]〜[ウ] に入る語を選びなさい。同じ語は 1 度しか使えません。\nVolunteers provide new students [ア] free dictionaries. Some of the books are old, but they differ [イ] the new ones only in the color of the cover. The program has contributed [ウ] a rise in the number of students who read at home.", to: 3,
      ans: { "ア": 2, "イ": 1, "ウ": 4 },
      sets: [{ for: ["ア", "イ", "ウ"], opts: ["on", "from", "with", "of", "to"] }],
      traps: [["ア", 4, "「〜に」と考えた形です。provide の後ろに人が来たら、与える物の前は with です。"], ["ア", 3, "of は、consist of のように中身を言うときの相手です。"], ["イ", 2, "「〜と違う」の「と」を with にした形です。differ の相手は from です。"], ["ウ", 0, "「〜に役立つ」の届く先は to で表します。"]],
      after: "provide A with B（A に B を与える）、differ from 〜（〜と違う）、contribute to 〜（〜の一因となる）です。" },
    { type: "choice", q: "（　）に入る語はどれですか。 The jacket is exactly the right size, but the color does not (　) me.", to: 4, opts: [
      { t: "suit", ok: true, why: "色や形が人に「似合う」は suit です。" },
      { t: "fit", why: "fit は大きさが合うことです。大きさはちょうどよい、と前に書いてあります。" },
      { t: "agree", why: "「合う」を「一致する」と取った形です。agree の後ろに、すぐ me は置けません。" },
      { t: "remind", why: "remind は「思い出させる」です。何を思い出させるのかが、後ろに要ります。" } ] },
    { type: "choice", q: "[ア] と [イ] に入る語の組み合わせとして正しいものを 1 つ選びなさい。 Someone [ア] my bag at the station. I had no money for the bus [イ], so I had to walk home.", cols: ["ア", "イ"], to: 4,
      opts: [
        { t: ["stole", "fare"], ok: true, why: "steal の後ろは盗む物です。乗り物の料金は fare です。" },
        { t: ["stole", "fee"] },
        { t: ["robbed", "fare"] },
        { t: ["robbed", "fee"] } ],
      traps: [["ア", "robbed", "rob の後ろには、奪われる人や店が来ます。rob me of my bag なら使えます。"], ["イ", "fee", "fee は、入場や授業、手続きなどの料金です。乗り物の料金は fare です。"]] },
    { type: "choice", q: "（　）に入る語はどれですか。 The hotel is (　) for its cold soup and dirty beds. Nobody I know has stayed there twice.", to: 5, opts: [
      { t: "notorious", ok: true, why: "冷たいスープと汚れたベッドで知られています。悪い評判なので notorious です。" },
      { t: "admired", why: "「感心されている」です。2 度泊まる人がいないことと合いません。" },
      { t: "curious", why: "curious は「知りたがる」です。後ろは about で、ホテルの評判は表しません。" },
      { t: "grateful", why: "「感謝して」です。冷たいスープに感謝する話になり、2 つ目の文とも合いません。" } ] },
    { type: "choice", q: "2 人の書き手について、正しいものはどれですか。\nWriter A: Ms. Lane is stubborn. She still bakes her bread in the old oven, though everyone tells her to buy a new one.\nWriter B: Ms. Lane is determined. Everyone tells her to buy a new oven, but she still bakes her bread in the old one.", to: 5, opts: [
      { t: "伝えている事実は同じだが、Ms. Lane をよく言っているのは B だけである。", ok: true, why: "古いかまを使い続け、人の勧めを聞かない、という事実は同じです。A は stubborn（がんこな）、B は determined（意志の固い）と、見方が違います。" },
      { t: "伝えている事実は同じだが、Ms. Lane をよく言っているのは A だけである。", why: "stubborn は、ふつう悪く言う語です。2 つの語の気持ちが逆になっています。" },
      { t: "伝えている事実が違い、かまを替えたと書いているのは B だけである。", why: "B にも still … the old one とあります。2 人とも、古いかまを使っていると書いています。" },
      { t: "伝えている事実が違い、新しいかまを勧められたと書いているのは A だけである。", why: "Everyone tells her to buy a new oven は B の文です。勧められたことは、2 人とも書いています。" } ] },
    { type: "choice", q: "this notion の中身はどれですか。 Visitors are often told that the wall was built to keep enemies out. Mr. Ito does not accept this notion. The wall is only one meter high, he says, and its job was to keep sand off the fields.", to: 6, opts: [
      { t: "壁は、敵を防ぐために造られたということ", ok: true, why: "前の文の that 節が中身です。Mr. Ito が認めないのは、この説です。" },
      { t: "壁は、畑に砂が入らないように造られたということ", why: "Mr. Ito 自身の考えです。this notion より後ろに出てきます。" },
      { t: "壁は、高さが 1 メートルしかないということ", why: "Mr. Ito が、説を認めない理由です。中身ではありません。" },
      { t: "壁には、多くの人が見物に来るということ", why: "Visitors と often から作った読みです。often にかかるのは、説明を聞かされることです。" } ] },
    { type: "choice", q: "次の文を言いかえた文はどれですか。 Trucks and buses are no longer allowed to cross the old bridge.", to: 7, opts: [
      { t: "Some large vehicles have been banned from the old bridge.", ok: true, why: "trucks and buses を some large vehicles とまとめ、no longer allowed を have been banned と言いかえています。大きな車の全部が禁止とは書かれていないので、some が付きます。" },
      { t: "All vehicles have been banned from the old bridge.", why: "広げすぎです。乗用車やオートバイまで禁止したとは、書かれていません。" },
      { t: "The old bridge was built for trucks and buses.", why: "もとの文の語を使っていますが、何のために造られたかは書かれていません。" },
      { t: "Truck and bus drivers refuse to use the old bridge.", why: "向きのずれです。運転手が断っているのではなく、通ることを許されていません。" } ] },
    { type: "multi", q: "次の文から言えることを 2 つ選びなさい。 At most thirty people can sit in the hall, and a few of the seats do not have a good view of the stage.", to: 8, opts: [
      { t: "The hall does not have enough seats for forty people.", ok: true, why: "at most thirty は「多くて 30 人」です。40 人は座れません。" },
      { t: "It is hard to see the stage well from some of the seats.", ok: true, why: "a few of the seats を some of the seats、do not have a good view を hard to see と言いかえています。" },
      { t: "The hall has seats for thirty people or more.", why: "at most を at least と取り違えた読みです。" },
      { t: "Most of the seats do not have a good view of the stage.", why: "強さのずれです。a few は「少しの」で、most（ほとんど）ではありません。" },
      { t: "People do not like the hall because the stage is small.", why: "足しすぎです。舞台の大きさも、人の好みも書かれていません。" } ] }
  ],

  kyote: [
    { id: "tsukuroi", title: "繕いの机", min: 10,
      lead: [
        "You are a member of the student council. To get ideas for a new activity, you are reading an article in another school's newspaper.",
        "**The Mending Table**",
        "Last September, a sewing machine appeared in a corner of our school library. Every Thursday since then, from 3:30 to 5:00, members of the Home Arts Club have sat beside it and helped anyone who brings something with a hole in it. They call it the Mending Table. You cannot simply leave your bag there and pick it up later. A club member gives you a needle and shows you what to do. Most visitors go home with a mended bag or sock, and with a new skill.",
        "In February, we asked 120 students about the table.",
        "・25% had never heard of it.\n・45% had heard of it but had never used it.\n・30% had used it at least once.",
        "Three out of four users said that they wanted to go again. The things they brought most often were socks, gloves, and sweaters. Bags came next.",
        "**Voices**",
        "**Aiko, first year:** My family called me stingy when I took in a pair of two-dollar socks. I prefer “thrifty.” I have been there five times, and I always leave in a good mood.",
        "**Ben, second year:** The club members are good teachers, but there is only one machine. On some days I have waited for nearly an hour.",
        "**Chloe, second year:** I used to throw things away without thinking. Now I look for the hole first. My blue sweater has a red patch on it, and I like it better than before.",
        "**Dan, third year:** I have never sat at the table. To be honest, a patch sewn by hand looks childish. But if other people enjoy it, that is fine.",
        "**Ms. Endo, librarian:** I expected the machine to be a burden: noise, and thread all over the floor. In fact, more books are now borrowed on Thursdays than on any other day." ],
      qs: [
        { type: "choice", q: "According to the article, what usually happens at the Mending Table?", to: 7, opts: [
          { t: "Students learn to repair their own things with help from others.", ok: true, why: "A club member gives you a needle and shows you what to do. を、learn … with help from others と言いかえています。" },
          { t: "Students leave their things and come back when they are repaired.", why: "You cannot simply leave your bag there and pick it up later. と逆です。" },
          { t: "Students bring clothes that they do not need and give them away.", why: "持ってくるのは穴のあいた物で、直して持ち帰ります。" },
          { t: "Students buy bags and socks that the club members have made.", why: "bag と sock は、直した物として出てきます。売っているとは書かれていません。" } ] },
        { type: "choice", q: "Which of the following is true about the students who answered the questions in February?", to: 8, opts: [
          { t: "The things that users brought most often were things to wear.", ok: true, why: "socks, gloves, and sweaters を things to wear とまとめています。かばんは、その次です。" },
          { t: "Most of them had used the table at least once.", why: "1 度でも使ったのは 30% です。most とは言えません。" },
          { t: "Most of them had never heard of the table before they were asked.", why: "聞いたこともない人は 25% です。45% と 30% の人は、机のことを知っています。" },
          { t: "Only a few of the users wanted to go back.", why: "また行きたいと答えたのは、使った人の 4 人に 3 人です。only a few とは逆です。" } ] },
        { type: "choice", q: "One opinion among the voices is that ＿＿.", to: 5, opts: [
          { t: "clothes repaired by hand do not look good", ok: true, why: "Dan の a patch sewn by hand looks childish です。childish は悪く言う語なので、見た目についての意見だと分かります。" },
          { t: "the library has only one sewing machine", why: "Ben が言っていますが、数えれば分かる事実です。意見ではありません。" },
          { t: "more books are borrowed on Thursdays", why: "Ms. Endo が言っていますが、記録で確かめられる事実です。" },
          { t: "the club members do not teach very well", why: "Ben は good teachers と言っています。逆の内容です。" } ] },
        { type: "choice", q: "Why does Aiko say, “I prefer ‘thrifty’”?", to: 5, opts: [
          { t: "She thinks that taking good care of cheap things is a good habit.", ok: true, why: "stingy は悪く言う語、thrifty はよく言う語です。2 ドルの靴下を直したという同じ行いを、よいことだと見ています。" },
          { t: "She thinks that her family should spend less money on clothes.", why: "家族のお金の使い方には触れていません。言葉を選んでいるのは、自分の行いについてです。" },
          { t: "She wants her family to know that the socks were not expensive.", why: "靴下が安いことは、家族も知っています。安い物を直したので、stingy と言われたのです。" },
          { t: "She is sorry that she did not buy a new pair of socks.", why: "いつも気分よく帰る、と言っています。後悔は書かれていません。" } ] }
      ] },

    { id: "gaitou", title: "食堂のお盆", min: 13,
      lead: [
        "In your English class, you are going to write an essay on this question: **“Should our school cafeteria stop using trays?”** At your cafeteria, students pay one price and can take as much food as they like. You will follow three steps.",
        "**Step 1: Read five opinions about the question.**",
        "**Mr. Grant, cook:** A tray is like an open invitation. Students put soup, a salad, and two desserts on it because there is room, not because they are hungry. Every afternoon I throw away cake that nobody has touched. With only a plate in their hands, they would stop and ask themselves, “Do I really need this?” We would not have to wash the trays, either, and that would save a lot of hot water.",
        "**Ms. Ruiz, art teacher:** Since my illness, my hands have not been steady. A tray catches the soup that I spill, and it lets me carry my whole lunch at once. Without one, I would have to go back and forth three times or ask for help every single day. People here are kind, and nobody would refuse. But having to ask is a burden, and people with steady hands rarely think about it.",
        "**Mr. Bell, cleaner:** Some people say that students will be more careful if they have no trays. I doubt it. Hungry people do not walk slowly. What falls on a tray does not fall on the floor. Now imagine four hundred students walking across the room with bowls of soup in their hands. A machine washes the trays in ten minutes. There is no machine for the floor. There is only me, and I am sixty-three.",
        "**Kota, student:** One day in June, all the trays were borrowed for the school festival. I carried one plate to my seat, ate everything on it, and went back only for some fruit. On other days I take four dishes at once, and something always goes to waste. The line was shorter, too, because nobody was waiting for a clean tray. I was against the idea before that day. Now I am for it.",
        "**Sara, student:** Our tables are just big enough for four trays. Without trays, six of us could eat together, and I would love that. But on Wednesdays first-year students have only twenty minutes for lunch, and going back for a second dish takes time. Some of them might simply eat less. I can see good points on both sides, so I have not made up my mind.",
        "**Step 2: Take a position.**　You have decided to write that the cafeteria **should** stop using trays.",
        "**Step 3: Make an outline, using Sources A and B.**",
        "Reason 1: (Your main argument from Step 2)\nReason 2: The kitchen will have fewer dishes to wash. (Source A)\nReason 3: Most students can carry their lunch without a tray. (Source B)",
        "**Source A**　In 2009, researchers studied a university dining hall in the United States where people could eat as much as they wanted. Over six days, trays were taken away at some meals but not at others. The researchers counted the dirty dishes and weighed the food that people had left. With trays, people left about 111 grams of food each. Without trays, they left about 76 grams. They also used 27% fewer dishes. One possible reason is that, without a tray, people must make a second trip if they want more, and many decide that they do not. The study covered only six days, however, so it does not tell us whether people would slowly return to their old habits.",
        SHOKKI,
        "(Source A is based on K. Kim and S. Morawski, Journal of Hunger & Environmental Nutrition, 2012. The school, the people, and Source B were made up for this exercise.)" ],
      qs: [
        { type: "choice", q: "Both Ms. Ruiz and Mr. Bell mention that ＿＿.", to: 6, opts: [
          { t: "trays are useful when food or drink is spilled", ok: true, why: "Ms. Ruiz は A tray catches the soup that I spill、Mr. Bell は What falls on a tray does not fall on the floor と言っています。言葉は違いますが、「こぼれた物をお盆が受け止める」という点が同じです。" },
          { t: "carrying lunch without a tray would take several trips", why: "何度も往復する話をするのは、Ms. Ruiz だけです。" },
          { t: "the machine in the kitchen washes trays quickly", why: "お盆を洗う機械の話をするのは、Mr. Bell だけです。" },
          { t: "people at the school do not like to help others", why: "Ms. Ruiz は People here are kind, and nobody would refuse. と言っています。逆の内容です。" } ] },
        { type: "choice", q: "Mr. Bell says, “I doubt it.” What does he doubt?", to: 4, opts: [
          { t: "Without trays, students would carry their food more carefully.", ok: true, why: "it は、前の文の students will be more careful if they have no trays を受けます。それを「そうではないだろう」と言っています。" },
          { t: "Without trays, students would drop more food on the floor.", why: "Mr. Bell 自身の考えに近い内容です。doubt は「そうではないと思う」なので、向きが逆です。" },
          { t: "The trays can be washed by a machine in ten minutes.", why: "事実として話していることです。疑ってはいません。" },
          { t: "Students would carry bowls of soup across the room.", why: "お盆がなくなれば起きることとして、思いうかべるように言っています。" } ] },
        { type: "choice", q: "For Reason 1, you want to use an argument that two people share. [ア] both support your position, and they share argument [イ].\n① Students would take only as much food as they can eat.\n② Students would not have to wait so long in line.\n③ The kitchen would need less hot water.\n④ More friends could eat together at one table.\nChoose the best combination for [ア] and [イ].", cols: ["ア", "イ"], to: 6,
          opts: [
            { t: ["Mr. Grant and Kota", "①"], ok: true, why: "2 人とも賛成です。Mr. Grant は「本当に要るかを考えるようになる」、Kota は「1 皿を全部食べ、果物だけを取りに戻った」と言っています。どちらも「食べられる分だけを取る」とまとめられます。" },
            { t: ["Mr. Grant and Kota", "②"] },
            { t: ["Mr. Grant and Kota", "③"] },
            { t: ["Kota and Sara", "①"] },
            { t: ["Kota and Sara", "②"] },
            { t: ["Kota and Sara", "④"] } ],
          traps: [["ア", "Kota and Sara", "Sara は I have not made up my mind と言っています。大勢で座りたいけれど、昼休みの短い生徒を心配していて、賛成とは決めていません。"], ["イ", "②", "列が短かったと言うのは、Kota だけです。"], ["イ", "③", "お湯の話をするのは、Mr. Grant だけです。"], ["イ", "④", "1 つの机に大勢で座る話をするのは、Sara だけです。"]] },
        { type: "choice", q: "Based on Source A, which is the best sentence for Reason 2?", to: 8, opts: [
          { t: "In one study, people without trays used only about three-quarters as many dishes as people with trays.", ok: true, why: "27% fewer を about three-quarters as many と言いかえています。100 から 27 を引くと 73 で、4 分の 3 に近い数です。洗う食器が減る、という理由を直に支えます。" },
          { t: "In one study, people without trays left about one-third less food on their plates than people with trays.", why: "111 g から 76 g なので、数の読みは合っています。しかし、残した食べ物の話で、洗う食器の数を言っていません。" },
          { t: "In one study, people without trays made more trips to get food, so they used more dishes than people with trays.", why: "向きのずれです。食器は 27% 減りました。もう 1 度取りに行くのをやめる人が多いことが、考えられる理由として書いてあります。" },
          { t: "One study shows that people keep using fewer dishes for many years after a dining hall stops using trays.", why: "足しすぎです。調べたのは 6 日間だけで、その後どうなるかは分からない、と書いてあります。" } ] },
        { type: "choice", q: "Based on Source B, which is the best sentence for Reason 3?", to: 8, opts: [
          { t: "More than half of the students had only one or two dishes, so two hands would have been enough.", ok: true, why: "1 つと 2 つを合わせると 48＋187＝235 人で、400 人の半分の 200 人を超えます。両手で持てる数なので、「お盆がなくても運べる」という理由を支えます。" },
          { t: "About half of the students had only one dish, so one hand would have been enough.", why: "1 つだけの人は 48 人で、400 人の 8 分の 1 より少ない数です。" },
          { t: "About forty percent of the students had three dishes or more, which is too many for two hands.", why: "121＋32＋12＝165 人なので、数の読みは合っています。しかし、お盆が要る人の話で、理由 3 とは反対の向きです。" },
          { t: "Most of the students had three dishes or more, but few of them had more than four.", why: "3 つ以上の人は 165 人で、400 人の半分に届きません。強さのずれです。" } ] }
      ] }
  ],

  niji: {
    note: "共テでは、言いかえた選択肢を選びます。二次では、自分で言いかえます。下線部の和訳では、組をひとまとまりに訳し、抽象語を「だれが、どうする」という文に開きます。下線部の説明では、this や the の付いた抽象語の中身を、前の文から探して書きます。英作文では、名詞を先に決めて、相手の動詞を選びます。下の 5 問で練習してから、下の題に進んでください。「列の帳簿」では、名詞 credit と相手の動詞の組をどう訳すかが、「予報は外れたのか」では、前置詞との組と、抽象語の開き方が決め手です。この 2 題は、文の骨組みを取る力も要ります。「列の帳簿」の the moment は、後ろに「主語＋動詞」が続く形で「〜したとたんに」、「予報は外れたのか」の if at all は、if any の仲間です。「郵便で届いた古本」では、よく知っている語が、古本の目録で、ふだんとちがう意味になります。「何も言わない並び順」は、二次の長文です。空所には、前後の動詞や形容詞と組になる名詞を入れます。説明の問いでは、said nothing や hearing something の中身を、本文から探して書きます。",
    ids: ["retsu", "yohou", "furuhon", "narabi"],
    bridge: [
      { type: "choice", q: "正しい訳はどれですか。 A habit that took years to form cannot be broken in a week, and those who promise to do so are often the least aware of how large a part it plays in their lives.", to: 1, opts: [
        { t: "何年もかけて身についた習慣は、1 週間ではやめられない。やめてみせると約束する人は、その習慣が自分の生活でどれほど大きな役割を果たしているかに、いちばん気づいていないことが多い。", ok: true, why: "form a habit（身につける）、break a habit（やめる）、play a part（役割を果たす）の 3 つの組を、まとまりで訳しています。do so は「1 週間でやめる」です。" },
        { t: "何年もかけて身についた習慣は、1 週間休んだぐらいでは途切れない。続けてみせると約束する人は、その習慣が自分の生活でどれほど大きな役割を果たしているかに、いちばん気づいていないことが多い。", why: "break a habit は、習慣を「やめる」です。「途切れる」と読むと、do so も「続ける」と逆になります。" },
        { t: "何年もかけて身についた習慣は、1 週間ではやめられない。やめてみせると約束する人は、その習慣が自分の生活でどれほど大きな役割を果たしているかに、だれよりもよく気づいていることが多い。", why: "the least aware は「いちばん気づいていない」です。least を most のように読んでいます。" },
        { t: "何年もかけて身についた習慣は、1 週間ではやめられない。やめてみせると約束する人は、自分の生活のどれほど多くの時間をその習慣に使っているかに、いちばん気づいていないことが多い。", why: "play a part は「役割を果たす」です。時間の長さとは書かれていません。" } ] },
      { type: "choice", q: "下線部は、具体的にどういうことですか。 For years the island had one doctor, who came by boat every Monday. Now the clinic has a screen, and a doctor in the city can see a patient on any day of the week. Nobody comes on the Monday boat any more. Everyone praised the change except old Mrs. Kerr. The doctor, she said, had been the one person who always asked about her garden. The gain was easy to count, but __the loss was not on anyone's list__.", to: 6, opts: [
        { t: "訪ねてきて、庭の話を聞いてくれる人がいなくなったことに、ほかの人は目を向けていなかった。", ok: true, why: "the loss の中身は、直前の Mrs. Kerr の言葉にあります。not on anyone's list は、だれも失ったものとして数えていなかった、ということです。" },
        { t: "医者に診てもらえる日が前より少なくなったことに、ほかの人は目を向けていなかった。", why: "診てもらえる日は、週に 1 日から毎日に増えました。これは the gain のほうです。" },
        { t: "月曜日の船が来なくなり、島に物が届かなくなったことに、ほかの人は目を向けていなかった。", why: "来なくなったのは、船に乗ってくる医者です。荷物の話は出てきません。" },
        { t: "Mrs. Kerr が庭の手入れをやめてしまったことに、ほかの人は目を向けていなかった。", why: "garden は、医者がいつも聞いてくれた話題です。手入れをやめたとは書かれていません。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 What her neighbors had called stubbornness in a girl of twelve was praised as determination once she became famous, though she herself had not changed at all.", to: 5, opts: [
        { t: "12 歳の少女だったころ、近所の人たちにがんこだと言われたところが、彼女が有名になると、意志の強さとしてほめられた。彼女自身は、少しも変わっていなかったのに。", ok: true, why: "stubbornness と determination は、同じ性質を悪く言う語とよく言う語です。その差が訳に出ています。" },
        { t: "12 歳の少女だったころ、近所の人たちに意志が強いと言われたところが、彼女が有名になると、がんこさとして悪く言われた。彼女自身は、少しも変わっていなかったのに。", why: "2 つの語の、よい意味と悪い意味が逆です。praised（ほめられた）とも合いません。" },
        { t: "12 歳の少女だったころ、近所の人たちにがんこだと言われたところが、意志の強さとしてほめられたので、彼女は有名になった。彼女自身は、少しも変わっていなかったのに。", why: "once she became famous は「有名になると」です。原因と結果の向きが逆になっています。" },
        { t: "12 歳の少女だったころ、近所の人たちにがんこだと言われたところが、彼女が有名になると、意志の強さとしてほめられた。近所の人たちは、少しも変わっていなかったのに。", why: "she herself は彼女のことです。変わったのは周りの見方で、彼女ではありません。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 Proof that a notion is wrong rarely prevents it from spreading. It may even contribute to its spread, since those who correct it must first repeat it.", to: 3, opts: [
        { t: "ある考えが誤りだと証明されても、それが広まるのを止められることは、めったにない。広まるのを助けることさえある。誤りを正す人は、まずその考えを口にしなければならないからだ。", ok: true, why: "名詞の Proof を「証明されても」と文に開き、prevent A from doing と contribute to を、向きに気をつけて訳しています。" },
        { t: "ある考えが誤りだと証明されれば、たいていは、それが広まるのを止められる。しかし、広まるのを助けることもある。誤りを正す人は、まずその考えを口にしなければならないからだ。", why: "rarely（めったに〜ない）を落としています。「止められることは、めったにない」です。" },
        { t: "ある考えが誤りだと証明されても、それが広まるのを止められることは、めったにない。広まった結果として、証明が進むことさえある。誤りを正す人は、まずその考えを口にしなければならないからだ。", why: "contribute to の後ろは結果です。証明が、広まることを助けるのであって、逆ではありません。" },
        { t: "ある考えが誤りだと証明されても、それが広まるのを止められることは、めったにない。広まるのを助けることさえある。正しい考えを持つ人は、まずその考えを口にしなければならないからだ。", why: "those who correct it の correct は動詞で「正す」です。「正しい」という形容詞ではありません。" } ] },
      { type: "choice", q: "正しい英文はどれですか。「毎日練習しているのに、あまり上達しないので、やり方が間違っているのではないかと思い始めた」", to: 4, opts: [
        { t: "I practice every day but make little progress, so I have begun to suspect that my method is wrong.", ok: true, why: "「上達する」は make progress、「〜ではないかと思う」は suspect です。数えない progress には little を使います。" },
        { t: "I practice every day but make little progress, so I have begun to doubt that my method is wrong.", why: "doubt that 〜は「〜ではないだろうと思う」です。「やり方は間違っていない」と思い始めたことになります。" },
        { t: "I practice every day but do little progress, so I have begun to suspect that my method is wrong.", why: "progress の相手は do でなく make です。" },
        { t: "I practice every day but make few progresses, so I have begun to suspect that my method is wrong.", why: "progress は数えない名詞です。few も -es も付けられません。" } ] }
    ]
  },

  miss: [
    ["「努力する」「進歩する」を do で書く", "effort と progress の相手は make です。名詞を先に決め、辞書で名詞を引いて動詞を確かめます。", 1],
    ["「人口が少ない」を The population is few. と書く", "population は大きさで言います。small か large を使います。", 2],
    ["result in と result from を、同じ「結果」と覚えて読む", "in の後ろは結果、from の後ろは原因です。矢印を書いて向きを確かめます。", 3],
    ["doubt と suspect を、どちらも「疑う」と訳す", "doubt that 〜は「〜ではないだろうと思う」、suspect that 〜は「〜ではないかと思う」です。", 4],
    ["書き手の意見を、I think のある文だけから探す", "stingy、childish、notorious のような語にも、気持ちが入っています。", 5],
    ["this decline や this notion を「この減少」「この考え」と訳して、先へ進む", "前の文から中身を探し、「だれが、何を、どうした」に戻してから進みます。", 6],
    ["本文と同じ語がある選択肢を選ぶ", "正解は言いかえてあることが多いので、語でなく内容を比べます。", 7],
    ["not necessarily や rarely を「決して〜ない」と読む", "「いつもとは限らない」「めったに〜ない」です。some、may、a few の強さも、選択肢と比べます。", 8]
  ]
});
}
