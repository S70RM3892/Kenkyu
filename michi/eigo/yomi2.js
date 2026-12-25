/* 英語 論理を追って読む。英文、設問、解説はすべて自作。語法と事実の確かめは review/michi-eigo-yomi2.md */
{
const { make, seg, dot } = FIGS.kit;
const FAM = '"Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", sans-serif', ease = k => k * k * (3 - 2 * k);
/* 英文を幅で折る */
const wrap = (x, t, w) => { const L = [""]; for (const s of t.split(" ")) { const n = L.at(-1) ? L.at(-1) + " " + s : s; if (x.measureText(n).width > w && L.at(-1)) L.push(s); else L[L.length - 1] = n; } return L; };

/* 1 文ずつ読み、広い話は上、1 つの場合の話は下に点を打つ */
FIGS.takasa = host => {
  const EX = {
    a: [[.95, "", "A small change in a place can change the way people act.", "場所と人の一般の話。いちばん広い文です。"],
      [.4, "例", "In one office, for example, the only printer was moved from a back room to the hall.", "for example で、1 つの会社の話へ下ります。"],
      [.22, "続き", "People who had never spoken to each other began to talk while they waited for their papers.", "その会社で起きたことの続きです。"],
      [.1, "続き", "A few of them now eat lunch together.", "them は、前の文の人たちです。さらに少ない人の話になりました。"],
      [.16, "続き", "Nobody had asked them to become friends.", "まだ同じ会社の話です。広い文は (1) だけで、(1) が中心の文です。"]],
    b: [[.15, "", "The cat in our house sleeps by the south window in winter.", "猫 1 匹の話から始まります。"],
      [.15, "並べる", "The dog waits at the door at five, when my brother comes home.", "犬の話です。(1) と同じ高さに並びます。"],
      [.15, "並べる", "The sparrows arrive when my mother shakes the tablecloth.", "スズメの話です。ここまで、例が 3 つ続きました。"],
      [.95, "まとめ", "Animals learn the habits of a house better than we do.", "動物の全体の話へ上がります。いちばん広い文です。"],
      [.15, "例", "The dog is never late, even when our clock is wrong.", "犬の話へ下り、(4) の例をもう 1 つ足しています。(4) が中心の文です。"]] };
  return make(host, { id: "takasa", label: "文を順に読み、広い話は上、1 つの場合の話は下に点を打って線で結ぶ図", h: 214, state: { ex: "a", n: 1 },
    controls: [{ type: "choice", id: "ex", label: "段落", options: [["a", "印刷機"], ["b", "動物"]] }, { id: "n", label: "読む", min: 1, max: 5, step: .05, fmt: v => `${Math.floor(v + 1e-6)} 文目` }],
    draw(x, w, h, st, c) {
      const P = EX[st.ex], n = Math.min(P.length, st.n), X = i => 34 + i * (w - 68) / 4, Y = v => h - 38 - v * (h - 84), k = Math.floor(n + 1e-6), r = ease(Math.max(0, n - k));
      x.textAlign = "left"; x.font = "bold 13px " + FAM; x.fillStyle = c.sub; x.fillText("広い話（抽象）", 6, 11); x.fillText("1 つの場合の話（具体）", 6, h - 9); seg(x, [6, Y(1.12)], [w - 6, Y(1.12)], c.line, 1); seg(x, [6, Y(-.06)], [w - 6, Y(-.06)], c.line, 1);
      for (let i = 1; i < P.length; i++) { const f = i < k ? 1 : i === k ? r : 0; if (!f) continue; const a = [X(i - 1), Y(P[i - 1][0])], b = [X(i), Y(P[i][0])], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; seg(x, a, [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], c.ink, 2); if (f === 1) { const big = Math.abs(a[1] - b[1]) > 40; x.font = "13px " + FAM; x.fillStyle = c.sub; x.textAlign = big ? "left" : "center"; x.fillText(P[i][1], big ? m[0] + (b[1] > a[1] ? 10 : -10 - x.measureText(P[i][1]).width) : m[0], big ? m[1] - 6 : m[1] - 15); } }
      P.forEach((p, i) => { if (i >= k) return; const at = [X(i), Y(p[0])], now = i === k - 1; dot(x, at, now ? 14 : 12, now ? c.red : c.paper, now ? c.red : c.ink); x.font = "bold 13px " + FAM; x.textAlign = "center"; x.fillStyle = now ? c.paper : c.ink; x.fillText(i + 1, at[0], at[1] + .5); }); x.textAlign = "left";
    },
    read(st) { const P = EX[st.ex], i = Math.min(P.length, Math.floor(st.n + 1e-6)) - 1; return `(${i + 1}) ${P[i][2]} ${P[i][3]}`; } });
};
FIG_TASKS.takasa = ["「印刷機」を 1 文目から 5 文目まで読み、話が下りるのはどの言葉の所かを見る", "「動物」に替えて、いちばん高い点が何番目に来るかを比べる"];

/* 段落から、役目ごとに文を外していく。外しすぎると何がなくなるかも見る */
FIGS.kezuri = host => {
  const S = [["中心", 9, "Good signs use few words."], ["例", 1, "The sign at our pool says only “Walk.”"], ["例", 1, "The one at the station says only “Left side.”"], ["理由", 3, "Long signs are not read, because people look at them while they are moving."], ["言いかえ", 2, "In short, a sign should be as short as a glance."]];
  const font = b => (b ? "bold 13px " : "16px ") + FAM, LH = 22, TAG = 66; let mx; const lay = w => { mx ||= document.createElement("canvas").getContext("2d"); mx.font = font(); return S.map(s => { const L = wrap(mx, s[2], w - TAG - 12); return { L, h: L.length * LH + 14 }; }); };
  return make(host, { id: "kezuri", label: "段落の文を、例、言いかえ、理由の順に外していく図", h: w => lay(w).reduce((a, r) => a + r.h, 0) + 4, state: { t: 0 },
    controls: [{ id: "t", label: "外す", min: 0, max: 3, step: .05, fmt: v => ["もとの段落", "例を外す", "言いかえも外す", "理由まで外す"][Math.round(v)] }],
    draw(x, w, h, st, c) {
      const R = lay(w); let y = 2;
      S.forEach((s, i) => { const u = Math.max(0, Math.min(1, st.t - s[1] + 1)), a = Math.max(0, 1 - u * 2), k = 1 - ease(Math.max(0, u * 2 - 1)); if (a > 0) { x.globalAlpha = a; x.beginPath(); x.roundRect(1, y + 2, TAG - 6, 22, 5); x.fillStyle = s[1] === 9 ? c.redfill : c.fill; x.fill(); x.font = font(1); x.textAlign = "center"; x.fillStyle = s[1] === 9 ? c.red : c.sub; x.fillText(s[0], (TAG - 4) / 2, y + 13.5); x.textAlign = "left"; x.font = font(); x.fillStyle = c.ink; R[i].L.forEach((t, j) => x.fillText(t, TAG + 4, y + 13 + j * LH)); x.globalAlpha = 1; } y += R[i].h * k; });
    },
    read(st) { return ["もとの段落です。英文の左に、それぞれの文の役目を書いています。", "例がなくなっても、言いたいことは変わりません。", "残った 2 文をつなぐと、「よい看板は言葉が少ない。人は、動きながら看板を見るからだ」という要約になります。", "なぜそう言えるのかが、なくなりました。ここまで外すと、削りすぎです。"][Math.round(st.t)]; } });
};
FIG_TASKS.kezuri = ["「言いかえも外す」まで動かし、残った 2 文だけで言いたいことが伝わるかを読む", "「理由まで外す」と比べて、何が分からなくなったかを言う"];

/* 棒グラフ。S は系列ごとの数、key は系列の名前（1 つなら書かない） */
const bars = (names, S, key, max) => z => {
  const W = 320, H = 196, base = 166, top = key ? 48 : 26, gw = (W - 16) / names.length, bw = S.length > 1 ? 36 : 44, k = ["area", "solid"];
  return z.svg(W, H, key ? key.map((t, j) => [z.rect(10 + j * 150, 6, 14, 14, k[j]), z.text(30 + j * 150, 18, t, "start")]) : "", names.map((t, i) => { const cx = 8 + gw * (i + .5); return [z.text(cx, base + 20, t), S.map((s, j) => { const h = s[i] / max * (base - top), x = cx + (j - S.length / 2) * bw + 2; return [z.rect(x, base - h, bw - 4, h, k[j]), z.text(x + bw / 2 - 2, base - h - 6, s[i].toLocaleString("en-US"))]; })]; }), z.line(8, base, W - 8, base));
};
const POOL = { draw: bars(["2022", "2023", "2024", "2025"], [[4000, 3000, 3600, 4500]], null, 4500), t: "棒グラフ。町のプールに来た人の数は、2022 年 4,000 人、2023 年 3,000 人、2024 年 3,600 人、2025 年 4,500 人", cap: "図　Visitors to the town pool（この単元のために作ったデータ）" };
const MUSEUM = [["A", "thin", [40, 30, 20]], ["B", "dash", [29, 31, 30]], ["C", "bold", [10, 24, 45]]], YEAR = [.1, 1.05, 2];

/* 二次の橋で使う文章（自作） */
const MICHI_A = "次の文章を読んで答えよ。（bound to 〜するに違いない、come to light 明らかになる、familiarity 慣れ、permission 許し）\nWe like to say that we know our own street, as though years of passing through a place were bound to teach us about it. Yet a man may walk the same road to work for thirty years and be able to tell you almost nothing about it. What he has gained is ease, and ease is often taken for knowledge. The mistake comes to light only when a visitor asks a simple question: what color is the house on the corner, how many trees stand before the bridge? He has passed them thousands of times, and he has not looked at them since the first week. __Familiarity, in short, is less a way of knowing a thing than permission to stop looking at it__, and the trouble is that no one tells us when that permission has been given.\n";
const SORA_B = "次の文章を読んで答えよ。（wonder 不思議に思う）\nOf course, most of the questions that a child asks can now be answered in a few seconds. Why is the sky blue? Why do leaves turn red? The answers are on the phone in her father's pocket, and they are usually correct. It would be foolish to complain about this. But a child who asks why the sky is blue is not always asking about the sky. She may be asking whether this is the kind of thing that people are allowed to wonder about, and whether anyone will wonder with her. To such a child, a father who says, “I have no idea. Let's go out and look at it for a while,” has given (1) __the better answer of the two__, though he has taught her nothing about light. (2) __An answer closes a question. What he has offered is a reason to ask another.__\n";

MICHI.add({
  sub: "eigo", id: "yomi2", name: "論理を追って読む", course: "英文を読む", order: 120, need: ["yomi1", "tango2"],
  goal: "段落と文章の中で、文と文がどうつながっているかを本文の言葉で示し、筆者の主張をつかんで、要約や下線部の説明ができるようになる。",

  lesson: [
    { name: "中心の文と、支える文",
      body: [
        "長い英文も、段落の集まりです。段落は、行を改めて始まるひとまとまりで、ふつう 1 つの内容を述べます。次の段落を読みます。この単元の英文は全部自作で、共テ形式の「氷の記録」のほかは作り話です。",
        "(1) A small change in a place can change the way people act. (2) In one office, for example, the only printer was moved from a back room to the hall. (3) People who had never spoken to each other began to talk while they waited for their papers. (4) A few of them now eat lunch together. (5) Nobody had asked them to become friends.",
        "(1) は「場所の小さな変化が、人のふるまいを変えることがある」と、広いことを言っています。(2) から後ろは、1 つの会社で印刷機を動かしたときの話です。(1) が、この段落で伝えたい**中心の文**、(2)〜(5) がそれを**支える文**です。",
        "印刷機や昼食のように、1 つの場合を言う言い方を**具体**的、多くの場合をまとめる言い方を**抽象**的といいます。中心の文は抽象的で、支える文は具体的なことが多くあります。",
        "中心の文は、次の手順でさがします。**手順 1** 文ごとに、広い話か、1 つの場合の話かを見る。**手順 2** いちばん広い文を選ぶ。**手順 3** ほかの文が「たとえば」「なぜなら」「つまり」でその文につながるかを確かめる。",
        "中心の文の場所は決まっていません。例を並べた後に来ることも、途中に来ることもあります。中心の文が書かれていない段落もあります。そのときは、全部の文に共通することを、自分の言葉で言います。" ],
      fig: "takasa",
      ex: { q: "中心の文を選び、ほかの文がそれをどう支えているかを言いなさい。\n(1) My grandfather counts the steps every time he climbs to the temple. (2) My neighbor writes the color of the evening sky in a notebook. (3) A friend of mine keeps the ticket from every train he takes. (4) None of the three can explain why they do these things. (5) Small, useless habits like these seem to make an ordinary day our own.",
        steps: [
          ["(1) 祖父、(2) 近所の人、(3) 友人", "1 人ずつの話なので、具体的な文です。例が 3 つ並んでいます。"],
          ["(4) None of the three … these things", "3 人をまとめていますが、まだこの 3 人の話です。"],
          ["(5) Small, useless habits like these … our own", "like these が (1)〜(3) を受け、our own で、私たちみんなの話に広がります。いちばん広い文です。"],
          ["(5)「小さな習慣は、1 日を自分のものにしてくれる」たとえば (1)(2)(3)", "間に「たとえば」を入れて、つながるかを確かめます。(4) は、useless（役に立たない）を支えています。"] ],
        a: "中心の文は (5)。(1)〜(3) は習慣の例、(4) は、はっきりした目的のない習慣であることを示している" },
      check: { type: "choice", q: "この段落の中心の文はどれですか。\n(1) Many visitors think that the old market is busy because its fish is cheap. (2) In fact, the supermarket across the street sells the same fish for less. (3) What brings people to the market is talk. (4) The man at the fish shop remembers what you cooked last week. (5) One customer told me that she goes there even on days when she does not want any fish.", to: 0, opts: [
        { t: "(3) What brings people to the market is talk.", ok: true, why: "「市場に人を呼んでいるのは、おしゃべりだ」です。(4) と (5) は「たとえば」でつながり、(1) と (2) は、値段が理由でないことを先に示しています。" },
        { t: "(1) Many visitors think that the old market is busy because its fish is cheap.", why: "はじめにありますが、多くの客の考えです。(2) の In fact（実際には）で退けられています。" },
        { t: "(2) In fact, the supermarket across the street sells the same fish for less.", why: "向かいの店のほうが安いという 1 つの事実です。(1) の考えが合わないことを示しています。" },
        { t: "(5) One customer told me that she goes there even on days when she does not want any fish.", why: "客 1 人の話です。魚が目当てでないことを示して、(3) を支えています。終わりにあるからといって、中心とは限りません。" } ] } },

    { name: "前の文を受ける言葉",
      body: [
        "2 つ目からの文には、たいてい、前の文を受ける言葉が入っています。it、they、this、that、such、there などです。これを**指示語**といいます。指示語の中身が決まると、文と文がつながります。",
        "**this と that** は、1 つの名詞だけでなく、前の文の内容全体も受けます。this habit や this difference のように名詞が付けば、その名詞が、中身の種類を教えてくれます。",
        "**such ＋名詞** は「前に言ったような〜」です。such people なら、前に出た特徴を持つ人たち全体を言います。前に出た人だけに限りません。",
        "**名詞の言いかえ** もあります。「語のつながりと言いかえ」の単元で見た this decline と同じ受け方です。The town closed the main street to cars. Shop owners hated the decision at first. A year later, the experiment had doubled their sales. の the decision も the experiment も、「大通りに車を入れないことにした」という 1 つのことです。決めた面から見れば decision、試した面から見れば experiment です。",
        "英語の文章では、同じ語のくり返しをさけることがよくあります。the の付いた名詞が初めて出てきたように見えたら、前に出たものの言いかえかもしれません。",
        "さがす手順です。**手順 1** 受ける言葉のある文を、終わりまで読む。**手順 2** 近い所から順に、前へさがす。**手順 3** 見つけた中身を入れて、意味が通るかを確かめる。" ],
      ex: { q: "this waste、the same habit、Such mornings が受けているものを、それぞれ答えなさい。（waste むだ）\nBefore he leaves the workshop, my uncle always breaks one thing that he has made that day. He makes it again the next morning. His students were shocked by this waste. Years later, most of them had the same habit. “Such mornings taught me more than my successes,” one of them told me.",
        steps: [
          ["were shocked by this waste", "学生が驚いたことが入ります。前の 2 文から「その日に作った物を 1 つこわすこと」です。"],
          ["waste は、学生から見た言い方", "おじはむだと思っていません。名詞の言いかえには、だれかの見方が入ることがあります。"],
          ["had the same habit", "学生たちも、同じ習慣を持つようになりました。「1 つこわして、翌朝作り直すこと」です。"],
          ["Such mornings taught me", "教えてくれた朝です。「前の日にこわした物を作り直す、そういう朝」と入れて読めます。"] ],
        a: "this waste は、その日に作った物を 1 つこわすこと。the same habit は、1 つこわして翌朝作り直す習慣。Such mornings は、こわした物を作り直す朝" },
      check: { type: "choice", q: "the plan は [ア]、such a gift は [イ] を受けている。[ア] と [イ] に入る語句の組はどれですか。\nWhen the library closed for repairs, the town asked every family to take ten books home and keep them for a year. Nobody expected much from the plan. But when the doors opened again, many of the books came back with letters inside, written to the next reader. The librarians had never received such a gift.", cols: ["ア", "イ"], to: 1,
        opts: [
          { t: ["本を家で預かってもらうこと", "次に読む人への手紙"], ok: true, why: "the plan は、町が家族に頼んだことを受けています。gift は、図書館が新しくもらったものなので、本にはさまれていた手紙です。" },
          { t: ["本を家で預かってもらうこと", "1 年後に戻ってきた本"] }, { t: ["図書館の建物を直すこと", "次に読む人への手紙"] }, { t: ["図書館の建物を直すこと", "1 年後に戻ってきた本"] } ],
        traps: [["ア", "図書館の建物を直すこと", "repairs は、図書館が閉まった理由です。plan（計画）は、すぐ前の the town asked …（町が頼んだこと）を受けています。"], ["イ", "1 年後に戻ってきた本", "本は、もともと図書館のものです。図書館への gift（贈り物）にはなりません。"]] } },

    { name: "つなぎの言葉は予告",
      body: [
        "The shop sold only one kind of bread. の次に、However, there was always a line outside.（それでも、いつも列ができていた）と続くことがあります。Therefore, people went somewhere else for cake.（だから、ケーキはほかの店で買った）とも続けられます。はじめの文は同じです。",
        "however や therefore のように、文と文の関係を示す言葉を、この単元では**接続語**と呼びます。出てきたら、次に何が来るかを予想します。",
        "**予想と違うこと**が来る：but、however、yet、still、nevertheless。**例**が来る：for example、for instance。**結果**が来る：so、therefore、thus、as a result。",
        "**理由**が来る：because、since、after all（文の先頭で「だって〜なのだから」）。**言いかえ**が来る：in other words、that is、in short。**加えること**が来る：also、moreover、in addition。",
        "however は、文の途中にも入ります。The line, however, was always long. は、文の先頭に However を移して読めば、前の文との関係が分かります。",
        "理由と結果は、向きを確かめます。This is because … は、後ろに理由が来ます。This is why … は、後ろに結果が来ます。",
        "空所に接続語を入れるときは、選択肢を見る前に、前の文と後ろの文を読みます。「予想と違う」「その例だ」と、関係を日本語で言ってから語を選びます。" ],
      ex: { q: "(1) と (2) に入るのは、As a result、However、For example のどれですか。\nThe night bus is slow, cold, and never on time. (1), its seats are full every weekend. (2), the company has added a second bus, which is just as slow.",
        steps: [
          ["前：遅くて寒い　後：週末はいつも満席", "悪いバスなら、すいているはずです。予想と違うことが来ています。"],
          ["(1) は However", "「それでも」と入れて読めます。"],
          ["前：いつも満席　後：会社が 2 台目を出した", "満席だから増やした、という結果です。"],
          ["(2) は As a result", "2 台目のバスは、満席であることの例にはなりません。"] ],
        a: "(1) However　(2) As a result" },
      check: { type: "choice", q: "[ア] と [イ] に入る語の組はどれですか。\nTrains used to stop at our village ten times a day. Now they stop only twice. [ア], the station is busier than ever. [イ], a baker uses the old ticket office, children do their homework in the waiting room, and someone gives a concert on the platform every Sunday.", cols: ["ア", "イ"], to: 2,
        opts: [
          { t: ["However", "For example"], ok: true, why: "列車が減ったのに、駅は前よりにぎやかです。予想と違うので However が入ります。その後には、駅がどうにぎやかなのかの例が 3 つ並んでいます。" },
          { t: ["Therefore", "For example"] }, { t: ["However", "Nevertheless"] }, { t: ["Therefore", "Nevertheless"] } ],
        traps: [["ア", "Therefore", "Therefore の後ろには結果が来ます。列車が減ったことから、駅がにぎやかになるとは予想できません。"], ["イ", "Nevertheless", "Nevertheless は「それでも」です。パン屋や子どもの話は、にぎやかだという話と同じ向きです。"]] } },

    { name: "つなぎの言葉がない所",
      body: [
        "The river rose in the night. The school was closed. には、つなぐ言葉がありません。それでも、「川の水が増えたので、休校になった」と読めます。読めば分かる関係は、よく省かれます。",
        "そこで、文と文の間に、自分で言葉を入れてみます。使うのは「しかし」「たとえば」「なぜなら」「だから」「つまり」「また」の 6 つです。",
        "He never locks his bike. Nobody would want it. は「なぜなら」。She speaks five languages. She is silent in all of them. は「しかし」。Everything in the kitchen has a second use. The broken cup holds pens. は「たとえば」です。",
        "手がかりは 2 つです。1 つ目は、it、this、the 〜 が、どの文を受けているか。2 つ目は、前の文と比べて、話が狭くなったか、広くなったか、反対を向いたかです。",
        "コロン（:）の後ろには、前に言ったことの中身や説明が来ます。セミコロン（;）は、関係の深い 2 つの文を並べる印です。どんな関係かは、自分で言葉を入れて決めます。",
        "文を並べる問や、文を入れる場所の問も、同じ手がかりで解きます。初めて出る物にはふつう a が付き、次からは it や the で受けます。this や those のある文は、ふつう、受けるものより後ろに来ます。入れた後で、すぐ前と、すぐ後ろの両方につながるかを確かめます。" ],
      ex: { q: "次の文を入れる場所は、①〜④のどこですか。\n**The green ones always came first, because they were my favorite.**\nMy grandmother kept a box of buttons. ① Some had come from coats, and others from school uniforms. ② When I was ill, she let me sort them by color. ③ There were forty-one of those, but only two red ones. ④",
        steps: [
          ["The green ones", "ones は buttons です。「緑のボタン」なので、色の話が出た後に入ります。色で分けたのは、③のすぐ前です。"],
          ["came first", "「先に来た」のは、色ごとに分ける順番のことです。ここでも、sort them by color の後だと分かります。"],
          ["③ の後ろの forty-one of those", "those の中身が要ります。red ones と並んでいるので、ほかの 1 つの色です。入れる文の green ones なら合います。"],
          ["④ では", "those の受けるものがなくなります。③だけが、前にも後ろにもつながります。"] ],
        a: "③" },
      check: { type: "order", q: "1 つの話になるように並べなさい。", to: 3,
        items: ["There is a blue notebook on a table in the mountain hut.", "The people who sleep there are free to write in it.", "Most of them write about the weather or their feet.", "One woman, however, used a whole page to thank a stranger who had lent her a light.", "Ten pages later, there is an answer: “It was mine. Keep it.”"],
        why: "a blue notebook が初めに出て、it で受けます。there は山小屋です。Most of them の them は、泊まる人たちを受けています。One woman, however は、多くの人（Most）と違う 1 人です。an answer は、彼女の書いたページへの返事なので、最後です。" } },

    { name: "対比と譲歩",
      body: [
        "2 つのものを並べて、違いをはっきりさせる書き方を**対比**といいます。A letter can wait in a drawer for years, while a phone call disappears when it ends. では、手紙と電話を並べています。比べている点は「後に残るか」です。",
        "目印は、while、on the other hand、in contrast、unlike、比較級などです。同じ点について、「手紙は残る、電話は消える」と左右に書き出します。2 つのうち前に出たほうを the former、後に出たほうを the latter と受けることもあります。",
        "よく似た別の形があります。Of course, a phone call disappears when it ends. But that is why we listen so carefully. の 1 文目は、読み手が言いそうなことを先に認めています。2 文目の But で、筆者の言いたいことへ向きを変えます。although で見た**譲歩**を、2 つの文に分けた形です。先に認めて、一歩ゆずります。",
        "譲歩の目印は、Of course、It is true that …、Certainly、may、although などです。見つけたら、後ろの but、however、yet をさがします。後ろに向きを変える語がなければ、Of course は「もちろん」と言っているだけです。",
        "譲歩した内容は、筆者も本当だと認めています。上の例の筆者は、「電話は消えない」とは言っていません。「消えるけれども、それがよい」と言っています。認めた部分を、筆者が反対していることだと読まないようにします。" ],
      ex: { q: "筆者が認めていることと、いちばん言いたいことを、分けて答えなさい。\nOf course, a handmade chair costs more than one from a factory. It is also true that it takes months to arrive. But a factory chair is finished on the day you buy it, while a handmade one is repaired again and again by the person who made it. When you buy a handmade chair, you are buying the hands as well.",
        steps: [
          ["Of course … ／ It is also true that …", "譲歩の目印です。「値段が高い」「届くまで何か月もかかる」は、認めています。"],
          ["But", "ここで向きが変わります。"],
          ["a factory chair … , while a handmade one …", "対比です。比べているのは「買った後」です。工場のいすは買った日で終わり、手作りのいすは、作った人が何度も直します。"],
          ["you are buying the hands as well", "the hands は、作って直してくれる人のことです。対比をまとめた、いちばん広い文です。"] ],
        a: "認めているのは、手作りのいすは高く、届くのも遅いこと。言いたいのは、手作りのいすを買えば、作った人にずっと直してもらえるということ" },
      check: { type: "choice", q: "筆者の考えに合うものはどれですか。（ferry 渡し船）\nIt is true that the new bridge has cut the trip to the hospital from forty minutes to ten, and no one in the valley wants to go back to the ferry. On the ferry, however, there was nothing to do but talk with whoever happened to be there. We used to cross the river together. Now we cross it faster, and alone.", to: 4, opts: [
        { t: "橋は必要だが、人といっしょに川を渡る時間はなくなった。", ok: true, why: "It is true that … で橋のよさを認め、however の後ろで、なくなったものを述べています。終わりの together と alone が対比になっています。" },
        { t: "橋は病院へ行く役に立っていないので、渡し船に戻すほうがよい。", why: "40 分が 10 分になったと認めています。渡し船に戻りたい人はいない、とも書いています。" },
        { t: "橋ができて速く渡れるので、谷の人が話をする時間は長くなった。", why: "向きが逆です。今は alone（1 人で）渡っている、とあります。" },
        { t: "渡し船には何もすることがなかったので、橋のほうが楽しく渡れる。", why: "nothing to do but talk は「話すほかに、することがない」です。筆者は、話したことを、なくなったよいものとして書いています。" } ] } },

    { name: "だれの意見か",
      body: [
        "文章には、筆者のほかの人の考えも出てきます。Many people think that a good memory is like a full shelf. と始まっても、これは「多くの人」の考えです。筆者がどう思うかは、まだ分かりません。",
        "ほかの人の考えの目印は、Some people say …、It is often said that …、According to 〜 などです。筆者の考えの目印は、I think、in my view、should、must です。目印のない言い切りの文も、ふつうは筆者の考えか、筆者の知っている事実です。",
        "紹介した考えに筆者が賛成かどうかは、後ろの文で決まります。But this is only half the story. なら、賛成していません。Indeed, …（実際に）と支える文が続けば、賛成です。",
        "動詞にも、筆者の見方が出ます。He claims that … は「彼は〜だと言っている」で、証明されていないという感じがあります。He is right that … なら、筆者も認めています。",
        "意見と事実も分けます。**事実**は、数えたり調べたりして、合っているかを確かめられることです。**意見**は、その人の考えや評価です。The hall has 300 seats. は事実、The hall is too small. は意見です。good、too、best、should などの語が手がかりです。",
        "The mayor says that the hall is too small. では、町長がそう言ったことは事実でも、「狭すぎる」は町長の意見です。だれの意見かまで言えるようにします。" ],
      ex: { q: "料理人の考えと、筆者の考えを、それぞれ答えなさい。\nIt is often said that children today cannot wait. A famous cook wrote recently that they want everything at once, like boiling water. Yet at the pool near my house, I see ten-year-olds practice the same turn a hundred times. They can wait. What they cannot do is wait without knowing what they are waiting for. That, I think, has never been easy for anyone.",
        steps: [
          ["It is often said that … ／ A famous cook wrote …", "世間の考えと、料理人の考えです。「子どもは待てない」と言っています。"],
          ["Yet … a hundred times", "向きが変わります。同じターンを 100 回練習する、という筆者が見た事実です。"],
          ["They can wait.", "言い切りの文です。筆者は、はじめの考えに反対しています。"],
          ["That, I think, has never been easy for anyone.", "That は「何を待っているか知らずに待つこと」です。子どもに限らない、と話を広げています。"] ],
        a: "料理人は、今の子どもは何でもすぐに欲しがると考えている。筆者は、子どもも待てるし、何を待つのかを知らずに待つのは、だれにとっても難しいと考えている" },
      check: { type: "choice", q: "筆者の意見はどれですか。\nLast year our town planted two hundred cherry trees along the river. The mayor called them the best gift that the town had ever received. According to a scientist at the university, however, if all the trees are of one kind, a single disease can kill every one of them. I would have chosen five kinds, even if fewer visitors came to see them.", to: 5, opts: [
        { t: "The town should have planted several kinds of trees.", ok: true, why: "I would have chosen five kinds（私なら 5 種類を選んだだろう）を言いかえています。I が目印です。" },
        { t: "The trees are the best gift that the town has ever received.", why: "best は意見の語ですが、The mayor called them … とあります。町長の意見です。" },
        { t: "The town planted two hundred cherry trees along the river.", why: "数えて確かめられる事実です。だれの意見でもありません。" },
        { t: "The town should plant trees that will bring more visitors.", why: "本文にない意見です。筆者は even if fewer visitors came（来る人が減っても）と、客の数より木の種類を取っています。" } ] } },

    { name: "組み立てと要約",
      body: [
        "段落ごとの中心をつかんだら、段落どうしの関係を見ます。段落の間にも、「しかし」「たとえば」「だから」が入ります。",
        "段落には役目があります。話題を出す、問いを立てる、ほかの人の考えを紹介する、例や証拠を出す、反論に答える、まとめる、などです。段落ごとに、「何の話か」と「何のためにあるか」を短くメモします。",
        "「よくある考え、合わない例、筆者の考え」や「問い、答え、証拠」と進む文章が、よくあります。けれども、どの文章も同じ形とは限りません。形を先に決めず、つなぐ言葉と中身から役目を決めます。",
        "大事な所だけを残して短くすることを**要約**といいます。残すのは、主張と、それを支えるおもな理由です。例とくり返しは削ります。",
        "Good signs use few words. The sign at our pool says only “Walk.” The one at the station says only “Left side.” Long signs are not read, because people look at them while they are moving. In short, a sign should be as short as a glance. を図で削ってみます。（glance ちらりと見ること）",
        "書いた要約は、2 つの点で見直します。例 1 つだけの話になっていれば、狭すぎます。本文にない所まで言っていれば、広すぎます。自分の感想も入れません。" ],
      fig: "kezuri",
      ex: { q: "次の文章を、日本語の 1 文で要約しなさい。\n[1] A recipe looks like a complete set of orders. Follow it, we think, and the dish will be right.\n[2] But look at the words. “Cook until soft.” “Add a little salt.” “Wait until it smells good.” How soft is soft? The writer does not say, because she cannot.\n[3] What she leaves out is not a mistake. It is the part that the cook must bring: the tongue, the nose, the memory of the last time. A recipe is finished only in somebody's kitchen.",
        steps: [
          ["[1] we think：よくある考え", "「レシピは完全な指示だ」です。looks like（〜に見える）とあり、筆者はまだ賛成していません。"],
          ["[2] But：合わない例", "「柔らかくなるまで」「塩を少し」。言葉では決めきれない所がある、とまとめます。3 つの例は削ります。"],
          ["[3] 筆者の考え", "the tongue, the nose, the memory は「作る人の感覚と経験」とまとめます。終わりの文が、いちばん広い文です。"],
          ["[2] と [3] をつなぐ", "「言葉で決めきれない所を、作る人が補って、はじめて完成する」となります。"] ],
        a: "「レシピは完全な指示に見えるが、言葉で決めきれない所があり、作る人が自分の感覚と経験で補って、はじめて完成する」" },
      check: { type: "choice", q: "次の文章の要約として、最もよいものはどれですか。\n[1] Our museum used to put a long explanation beside every painting.\n[2] One spring, the new signs were not ready in time, and for a month there were no words on the walls. The guards noticed something strange. Visitors stood in front of each picture longer than before, and they talked to one another about it.\n[3] The signs are back now, but they hang near the exit. An explanation is welcome, we have learned, after people have had time to look.", to: 6, opts: [
        { t: "絵の説明は、客が自分の目で見た後に読めるようにするのがよい。", ok: true, why: "[3] の終わりの文が、美術館の学んだことです。[1] と [2] は、そう考えるようになったわけを示しています。" },
        { t: "絵の説明は、客のじゃまになるので、置かないほうがよい。", why: "The signs are back now とあります。出口の近くに移しただけで、なくしていません。" },
        { t: "新しい札が間に合わず、美術館の壁には 1 か月の間、説明がなかった。", why: "[2] に合いますが、起きたことの一部だけです。そこから何が分かったのかが抜けていて、狭すぎます。" },
        { t: "どの美術館でも、説明を読まない客のほうが、絵をよく理解できる。", why: "広すぎます。1 つの美術館の話で、分かったのは見る時間が長くなったことです。よく理解できたとは書かれていません。" } ] } },

    { name: "図や表と本文",
      body: [
        "論説には、グラフや表が付くことがあります。はじめに、題、単位、何と何を比べているかの 3 つを見ます。",
        POOL,
        "数の言い方には、決まった組があります。fell **by** 1,000 は「1,000 減った」で、**差**を言います。fell **to** 3,000 は「3,000 まで減った」で、**着いた所**を言います。図の 2022 年から 2023 年は、どちらでも言えます。",
        "half（半分）、a third（3 分の 1）、two thirds（3 分の 2）、three out of four（4 つのうち 3 つ）、twice as many as …（〜の 2 倍）もよく出ます。more than は「〜より多い」、almost は「もう少しで〜」です。",
        "次に、図が本文のどの文と関係があるかを確かめます。数が正しくても、主張と関係がなければ、主張を支えたことになりません。",
        "図から分かるのは、「どうなったか」までです。なぜそうなったかは、本文に書かれているときだけ言えます。" ],
      ex: { q: "上の図と次の文章を読んで、筆者の主張を答えなさい。また、「朝 6 時に開けたので、客が増えた」と言い切れるかを答えなさい。\nWhen the pool raised its price in 2023, the number of visitors fell to 3,000. Some people said that the pool would soon have to close. They were wrong. After it began to open at six in the morning in 2024, the number rose by 600, and by 2025 it was higher than it had been before the price went up. A low price is not the only thing that brings people to a pool.",
        steps: [
          ["fell to 3,000 ＝ 2023 年の棒", "to なので、着いた所です。4,000 から 1,000 減りました。"],
          ["rose by 600 ＝ 2024 年の棒", "by なので、差です。3,000＋600＝3,600 と、図に合います。"],
          ["higher than … before the price went up", "値上げの前は 2022 年の 4,000 人です。2025 年の 4,500 人は、それより多くなっています。"],
          ["A low price is not the only thing …", "Some people の予想を退けた後の、いちばん広い文です。"],
          ["After it began to open …", "after は、時間の順を言っています。開けたことが原因だとは、本文にも図にも書かれていません。"] ],
        a: "主張は、人がプールに来る理由は安さだけでないということ。早く開けた後に増えたことは分かるが、それが原因だとは言い切れない" },
      check: { type: "choice", q: "生徒会は、英語の新聞に More tables are needed in the garden.（庭にもっと席が要る）と書く。図の数に合い、この主張を支える文はどれですか。", to: 7,
        fig: { draw: bars(["Classroom", "Garden", "Hall"], [[40, 75, 35], [150, 30, 60]], ["Want to eat there", "Seats"], 150), t: "棒グラフ。昼食をそこで食べたい生徒の数と、席の数。教室は 40 人と 150 席、庭は 75 人と 30 席、ホールは 35 人と 60 席", cap: "図　Lunch at our school: 150 students（この問題のために作ったデータ）" },
        opts: [
        { t: "Half of the students want to eat in the garden, but it has only thirty seats.", ok: true, why: "150 人のうち 75 人で、ちょうど半分です。席が 30 しかないことと合わせて、庭の席が足りないと言えます。" },
        { t: "The classroom has five times as many seats as the garden, so every student can sit down.", why: "150 は 30 の 5 倍なので、数は合っています。しかし、席は足りているという話で、庭に席が要る理由になりません。" },
        { t: "Only thirty students want to eat in the garden, but it has seventy-five seats.", why: "2 つの棒が入れかわっています。75 は食べたい人、30 は席です。" },
        { t: "Two thirds of the students want to eat in the garden, but it has only thirty seats.", why: "150 人の 3 分の 2 は 100 人です。庭で食べたい人は 75 人で、半分です。" } ] } },

    { name: "下線部を説明する",
      body: [
        "On the first day, our guide walked so slowly that some of us laughed. By noon we had stopped laughing. He was still walking at the same speed, and we were sitting on rocks, breathing hard. On the second day, nobody tried to pass him. He never told us to slow down. He did not need to; __the mountain had already said it__.",
        "下線部を訳すと、「山が、もうそれを言っていた」です。訳しただけでは、何のことか分かりません。山は話さないので、たとえです。説明の答えは、前後の具体的な文にあります。",
        "**手順 1** 下線部を訳し、そのままでは分からない言葉に印を付ける。ここでは「山が言った」と「それ」です。",
        "**手順 2** 指示語の中身を入れる。it は、told us to slow down を受けて、「ゆっくり歩きなさいということ」です。",
        "**手順 3** たとえや抽象的な言葉を、本文の具体に戻す。1 日目の昼、急いだ人たちは息を切らして、岩に座りこんでいました。山を登ってみて分かった、ということです。",
        "**手順 4** 問いの形に合わせてまとめる。「どういうことか」なら「〜ということ」、「なぜか」なら「〜から」で終えます。「急いで登ると途中で動けなくなると、1 日目に自分の体で知ったので、ゆっくり歩くべきだと、もう分かっていたということ」となります。",
        "答えには、本文に書かれていない考えを足しません。書き終えたら、答えの言葉の 1 つずつに、本文のもとの所があるかを確かめます。" ],
      ex: { q: "下線部はどういうことか、日本語で説明しなさい。\nThe city built a beautiful glass wall along the station so that people could watch the trains. Within a year, workers had covered the lower half with paper stars. “Children kept walking into it,” one of them told me. The stars are badly cut, and some are upside down, but nobody has asked the city to take them away. __A wall that cannot be seen is only half finished.__",
        steps: [
          ["「見えない壁は、半分しかできていない」", "訳します。「見えない壁」と「半分しかできていない」に印を付けます。"],
          ["a wall that cannot be seen ＝ a beautiful glass wall", "ガラスで透き通っている壁です。Children kept walking into it とあり、子どもがぶつかりました。"],
          ["half finished", "建物としては、できあがっています。足りなかったのは、そこに壁があると分かることです。紙の星が、それを補いました。"],
          ["「どういうことか」なので「〜ということ」で終える", "ガラス、子ども、星を、答えに要る分だけ入れます。"] ],
        a: "「透き通っていて目に見えない壁は、人がぶつかってしまうので、そこに壁があると分かる印が付いて、はじめて役目を果たせるということ」" },
      check: { type: "choice", q: "下線部はどういうことですか。\nWhen the new elevator was put in, we all praised it. Then the old stairs began to change. No one swept them. The light on the third floor went out, and for a month no one noticed. My neighbor, who is eighty, still used them every day. “It is not age that is doing this to the stairs,” she said to me. “__They are being forgotten.__”", to: 8, opts: [
        { t: "階段が悪くなるのは、人が使わなくなり、手入れをしなくなったためだということ", ok: true, why: "No one swept them（だれも掃かなかった）と、明かりが消えても 1 か月気づかなかったことが、forgotten の具体です。It is not age that … で、古さのせいでないと言っています。" },
        { t: "階段が悪くなるのは、長い年月がたって、造りが弱くなったためだということ", why: "すぐ前の It is not age that is doing this と合いません。女性が退けている考えです。" },
        { t: "階段の場所を忘れた人が多く、エレベーターしか使えなくなったということ", why: "forgotten を、場所を思い出せないことと取っています。本文の具体は、掃かれないことと、明かりに気づかれないことです。" },
        { t: "階段が使えなくなると、毎日使っている女性のことも忘れられてしまうということ", why: "They は the stairs を受けています。女性が忘れられるとは書かれていません。" } ] } }
  ],

  points: [
    ["中心の文は、いちばん広い文。ほかの文が「たとえば」「なぜなら」でつながるかを確かめる。", "段落ごとに使います。はじめにあるとは限りません。広いことを言っていても、ほかの人の考えとして退けられていれば、中心ではありません。"],
    ["this、such、the ＋名詞は、前の文を受ける。中身を入れて読む。", "the ＋名詞が急に出たら、前に出たものの言いかえかを疑います。such 〜 は、前に出た人や物だけに限りません。"],
    ["接続語は予告。however は予想と違うこと、for example は例、therefore は結果。", "空所では、前後の関係を日本語で言ってから語を選びます。This is because の後ろは理由、This is why の後ろは結果です。"],
    ["つなぎの言葉がなければ、「しかし」「たとえば」「なぜなら」「だから」「つまり」「また」を入れてみる。", "並べかえと、文を入れる問でも使います。前と後ろの両方につながる所が答えです。"],
    ["Of course … But … は、認めてから向きを変える形。言いたいことは But の後ろ。", "認めた内容は、筆者も本当だと思っています。後ろに but や however がない Of course は、譲歩ではありません。"],
    ["意見は、だれのものかまで言う。Some people say の後ろは、筆者の考えとは限らない。", "意見と事実を分ける問と、筆者の主張を選ぶ問で使います。賛成か反対かは、後ろの文で決めます。"],
    ["要約は、主張とおもな理由を残し、例とくり返しを削る。", "例 1 つだけなら狭すぎ、本文にない所まで言えば広すぎです。"],
    ["下線部の説明は、指示語を入れ、たとえを本文の具体に戻し、問いの形で終える。", "「どういうことか」は「〜ということ」、「なぜか」は「〜から」です。本文にない考えは足しません。"]
  ],

  basic: [
    { type: "choice", q: "この段落の中心の文はどれですか。\n(1) The clocks in my house never agree. (2) The one in the kitchen is five minutes fast, because my mother hates being late. (3) The one in my brother's room stopped in August. (4) The one in the hall is right, but nobody believes it.", to: 0, opts: [
      { t: "(1) The clocks in my house never agree.", ok: true, why: "「家の時計は、どれも時刻が合わない」です。The clocks は家の時計全部で、(2)〜(4) の The one は、その中の 1 つずつです。" },
      { t: "(2) The one in the kitchen is five minutes fast, because my mother hates being late.", why: "台所の時計 1 つの話です。because … は、それが進んでいる理由です。" },
      { t: "(3) The one in my brother's room stopped in August.", why: "兄（弟）の部屋の時計 1 つの話です。(1) の例になっています。" },
      { t: "(4) The one in the hall is right, but nobody believes it.", why: "but がありますが、玄関の時計 1 つの話です。段落の全体をまとめていません。" } ] },
    { type: "choice", q: "次の段落には、中心の文が書かれていません。中心の文として足すのに、最もよいものはどれですか。\nThe woman at the bakery puts one extra roll in the bag when it rains. The bus driver waits when he sees someone running. The man at the station, who speaks no English, walks with lost visitors all the way to their hotel.", to: 0, opts: [
      { t: "People in this town do small, kind things without being asked.", ok: true, why: "3 人に共通するのは、頼まれなくても、小さな親切をすることです。3 つの文が、どれも「たとえば」でつながります。" },
      { t: "People in this town are good at talking to visitors from abroad.", why: "駅の人は speaks no English とあります。パン屋と運転手は、外国から来た人の話でもありません。" },
      { t: "The buses in this town always wait for people who are late.", why: "運転手の話だけです。パン屋と駅の人が入らず、狭すぎます。" },
      { t: "People everywhere are kinder now than they used to be.", why: "昔と比べた文はありません。この町の話が、世界中の話に広がっています。" } ] },
    { type: "choice", q: "this の中身として正しいものはどれですか。\nOur teacher used to answer every question at once. One morning she lost her voice. We had to ask one another, and by the end of the class we had found most of the answers ourselves. She got her voice back in a week. She has not forgotten this, though, and now she often waits before she answers.", to: 1, opts: [
      { t: "声が出なかった日に、生徒が自分たちで答えを見つけたこと", ok: true, why: "後ろの now she often waits before she answers とつながる中身です。生徒だけで答えにたどり着いたことを覚えているので、すぐに答えずに待っています。" },
      { t: "出なくなった声が、1 週間でもとに戻ったこと", why: "すぐ前の文ですが、入れて読むと、待つようになったわけが分かりません。" },
      { t: "生徒のどの質問にも、前はすぐに答えていたこと", why: "昔のやり方です。though（けれども）で向きが変わり、待つようになったわけにもなりません。" },
      { t: "話しすぎたために、声が出なくなってしまったこと", why: "声が出なくなった原因は、書かれていません。" } ] },
    { type: "word", q: "the invention と The thing は、同じものを受けています。それを表す名詞を、1 語で抜き出しなさい。\nA hundred years ago, a farmer in our village built a gate that opened by itself when a horse stepped on a board. People walked for miles to see the invention. His wife was less impressed. The thing, she said, also opened for cows.", ans: ["gate", "a gate", "the gate"], to: 1,
      traps: [["board", "board は、馬が踏む板です。それを踏むと開いたのは何かを見ます。"], ["horse", "馬は、農夫が作ったものではありません。"], ["cow", "牛にも開いたのは何かを答えます。"], ["cows", "牛にも開いたのは何かを答えます。"], ["village", "The thing … also opened（それは開いた）とあります。開くものをさがします。"]],
      after: "農夫が作ったものは a gate（門）です。the invention は感心した人たちの見方、The thing は、感心していない妻の言い方です。opened という動詞も手がかりになります。" },
    { type: "choice", q: "[ア] と [イ] に入る語の組はどれですか。\nThe island has no doctor. [ア], nobody there seems worried. Everyone over the age of ten has learned how to clean a cut, stop bleeding, and carry a person who cannot walk. [イ], the whole island is the doctor.", cols: ["ア", "イ"], to: 2,
      opts: [
        { t: ["However", "In other words"], ok: true, why: "医者がいなければ心配なはずなので、However が入ります。終わりの文は、「だれもが手当てを知っている」ことを、「島全体が医者だ」と言いかえています。" },
        { t: ["As a result", "In other words"] }, { t: ["However", "On the other hand"] }, { t: ["As a result", "On the other hand"] } ],
      traps: [["ア", "As a result", "As a result の後ろには結果が来ます。医者がいない結果として、心配しなくなるのは不自然です。"], ["イ", "On the other hand", "On the other hand は、比べるもう一方を出す語です。後ろの文は、前の文と同じことを言っています。"]] },
    { type: "choice", q: "空所に入るものはどれですか。\nThe old theater does not sell tickets for the front row. ＿＿ the stage is so high that people sitting there can see only the actors' shoes.", to: 2, opts: [
      { t: "This is because", ok: true, why: "後ろは「舞台が高くて、最前列からは靴しか見えない」で、席を売らない理由です。This is because の後ろには理由が来ます。" },
      { t: "This is why", why: "This is why の後ろには結果が来ます。席を売らない結果として、舞台が高くなったのではありません。" },
      { t: "In addition,", why: "加えることを言う語です。舞台の高さは、席を売らないことに並べる別の話でなく、その理由です。" },
      { t: "As a result,", why: "向きが逆です。後ろの文が原因、前の文が結果です。" } ] },
    { type: "choice", q: "2 つ目の文と 3 つ目の文の間に入れる言葉として、正しいものはどれですか。\nOur village has only one traffic light. It turns red twice a day, for ten minutes each time. The children are walking to school or back home then.", to: 3, opts: [
      { t: "なぜなら", ok: true, why: "1 日に 2 回だけ赤になる理由が、3 つ目の文です。twice a day と、行きと帰りの 2 回が合っています。" },
      { t: "しかし", why: "向きは変わっていません。赤になる時と、子どもが歩く時は同じです。" },
      { t: "たとえば", why: "子どもが歩くことは、信号が赤になることの 1 つの例ではありません。" },
      { t: "それでも", why: "予想と違うことが来る言葉です。子どもが通るときに赤になるのは、予想どおりです。" } ] },
    { type: "order", q: "1 つの話になるように並べなさい。", to: 3,
      items: ["A man once left a guitar on the last train.", "It was found by a cleaner who had always wanted to play one.", "She took it to the lost and found office, as the rules say.", "But every evening after work, she went there and asked to look at it.", "After three months, when nobody had come for it, the office gave it to her.", "She still plays it on her days off, with his name on the case."],
      why: "a guitar を It で、a cleaner を She で受けます。went there の there は the office なので、届け出た文の後ろです。After three months の gave it to her は、見に通った後です。終わりの still（今も）は、もらってからの話です。" },
    { type: "choice", q: "次の文を入れる場所は、①〜④のどこですか。\n**That number surprised even the people who had built it.**\nThe footbridge was built for tourists, and the city hoped that a hundred of them would use it each day. ① In the first summer, somebody counted. ② Nine hundred people crossed it on a single Monday. ③ Most of the walkers were not tourists at all, but nurses from the hospital on the other side. ④ They had found a shorter way to work.", to: 3, opts: [
      { t: "③", ok: true, why: "That number は、すぐ前の Nine hundred を受けます。100 人のつもりが 900 人だったので、造った人たちも驚いた、とつながります。it は橋です。" },
      { t: "①", why: "①の前の数は a hundred です。市が見こんだ数なので、造った人たちが驚くことはありません。" },
      { t: "②", why: "somebody counted とありますが、数はまだ出ていません。That number の中身がありません。" },
      { t: "④", why: "④の後ろの They は、近道を見つけた nurses です。間に入れると、They が橋を造った人たちになってしまいます。" } ] },
    { type: "choice", q: "筆者が言いたいことに合うものはどれですか。\nOf course, a robot can carry plates faster than I can, and it never drops them. My boss reminds me of this every week. But last night, a customer who was eating alone asked me whether the soup was like my mother's. “No,” I said, “it's better.” He laughed, and stayed for dessert. The robot passed us twice without stopping.", to: 4, opts: [
      { t: "店で働く人には、皿を速く運ぶことのほかにも、できることがある。", ok: true, why: "Of course … で、速さでは負けると認めています。But の後ろは、客と話して喜ばれた例です。終わりの文では、止まらずに通りすぎるロボットと対比しています。" },
      { t: "ロボットは皿を落とすので、人が運ぶほうが安心できる。", why: "it never drops them（決して落とさない）と逆です。筆者も認めていることです。" },
      { t: "速さではロボットに勝てないので、この仕事を続ける意味はない。", why: "But の前だけの読みです。後ろの例は、筆者が客に喜ばれた話です。" },
      { t: "1 人で来る客は、話しかけられずに食べるほうを好む。", why: "話しかけたのは客のほうです。笑って、デザートまで残りました。" } ] },
    { type: "choice", q: "図の A、B、C は、3 つの博物館（museum）である。おもちゃ博物館は [ア]、ガラス博物館は [イ] である。[ア] と [イ] に入る記号の組はどれですか。\nThe toy museum had the fewest visitors in 2023, but two years later it had more than the other two. The glass museum lost visitors every year. The number of visitors to the train museum hardly changed.", cols: ["ア", "イ"], to: 7,
      fig: { draw: z => z.graph(320, 214, { x: [0, 2.35], y: [0, 50], name: ["", "人（千）"], o: false, grid: [9, 10], xt: [[.1, "2023"], [1.05, "2024"], [2, "2025"]], yt: [[10, "10"], [30, "30"], [50, "50"]] }, G => MUSEUM.map(([n, k, v]) => [G.chain(v.map((y, i) => [YEAR[i], y]), k), v.map((y, i) => G.dot(YEAR[i], y)), G.text(2, v[2], n, 14, 5)])), t: "折れ線グラフ。来た人の数は、A が 4 万人、3 万人、2 万人、B が 2 万 9 千人、3 万 1 千人、3 万人、C が 1 万人、2 万 4 千人、4 万 5 千人", cap: "図　来た人の数（この問題のために作ったデータ）" },
      opts: [
        { t: ["C", "A"], ok: true, why: "2023 年にいちばん少なく、2025 年にいちばん多いのは C です。毎年減っているのは A です。hardly changed（ほとんど変わらなかった）は B です。" },
        { t: ["A", "C"] }, { t: ["C", "B"] }, { t: ["B", "A"] } ],
      traps: [["ア", "A", "A は、2023 年にいちばん多くなっています。the fewest は「いちばん少ない」です。"], ["ア", "B", "2023 年にいちばん少ないのは C です。B は、2025 年にもいちばん多くなっていません。"], ["イ", "C", "C は毎年増えています。lost visitors は「客が減った」です。"], ["イ", "B", "B は、2023 年から 2024 年に少し増えています。every year（毎年）減ったのではありません。"]] },
    { type: "choice", q: "筆者の意見を述べている文はどれですか。\n(1) The river bus started in April, and a ticket costs three dollars. (2) The captain says that it is the most beautiful way to cross the city. (3) According to the city office, two out of three passengers are over sixty. (4) The boats should run at night, too, when older people are afraid to drive.", to: 5, opts: [
      { t: "(4)", ok: true, why: "should は意見の目印です。だれかの言葉として紹介されていないので、筆者の意見です。" },
      { t: "(1)", why: "始まった月と料金は、調べて確かめられる事実です。" },
      { t: "(2)", why: "the most beautiful は意見の語ですが、The captain says とあります。船長の意見です。" },
      { t: "(3)", why: "数えて分かる事実です。According to … は、どこで調べたことかを示しています。" } ] },
    { type: "choice", q: "[2] の段落の役目はどれですか。\n[1] Most of us believe that we choose our seats freely.\n[2] In my class, nobody has a fixed seat. Yet when I made a map of who sat where for a month, it was almost the same every day. One Monday I took a different chair, and the boy who usually sat there looked at me as if I had stolen his shoes.\n[3] A rule does not have to be written down. We make some of our strongest ones without noticing.", to: 6, opts: [
      { t: "[1] の考えと合わない事実を挙げて、[3] の主張を支えている", ok: true, why: "[1] は believe とあり、多くの人の考えです。[2] では、自由なはずの席が毎日同じでした。ここから、「気づかずに決まりを作っている」という [3] へ進みます。" },
      { t: "[1] の考えに合う事実を挙げて、それが正しいことを示している", why: "Yet（それなのに）で向きが変わっています。席は、自由に選ばれていませんでした。" },
      { t: "[1] の考えに代わる筆者の主張を、まとめて述べている", why: "主張は [3] です。[2] には、1 つのクラスで見たことだけが書かれています。" },
      { t: "[1] から話題を変えて、席の決め方を読み手に勧めている", why: "席の話が続いています。勧める言い方は、どこにもありません。" } ] },
    { type: "choice", q: "下線部はどういうことですか。\nWhen the last bookshop in town closed, its owner put the unsold books on a cart by the door with a sign: “Take one. Bring it back if it was good.” A few weeks later, there were more books on the cart than on the first day. Some had never been his. People, it seems, had read the sign in their own way. __He had closed a shop and opened something else.__", to: 8, opts: [
      { t: "店はなくなったが、町の人が本を分け合う場所が生まれたということ", ok: true, why: "something else の中身を、前の具体に戻します。店のものでない本まで置かれ、本が増えていたので、町の人が本を持ち寄っています。" },
      { t: "店主は本屋をやめて、同じ場所で別の商売を始めたということ", why: "opened を、商売を始めたと取っています。置いてあるのは、ただで持っていける本です。" },
      { t: "店主が残った本を全部配り終えて、店の片づけが済んだということ", why: "本は、減らずに増えています。something else（別のもの）の説明にもなっていません。" },
      { t: "町の人が札のとおりに本を返し、売れ残りの本が全部戻ったということ", why: "Some had never been his（店主のものでなかった本もある）とあります。戻った本だけでは、初めの日より多くなりません。" } ] }
  ],

  kyote: [
    { id: "koori", title: "氷の記録", min: 13,
      lead: [
        "You are going to give a short talk in your history class. The topic is “Learning from Old Records.” You have found an article and are using it to make your slides.",
        "**The Priests, the Merchant, and the Ice**",
        "[1] People write things down for their own reasons. A farmer notes the day when he plants his rice; a cook keeps a list of her guests. Most of these notes are of no use to anyone once the writer is gone. A few, however, have been asked a question that their writers never thought of, and have been able to answer it.",
        "[2] Lake Suwa lies among the mountains of Nagano, in central Japan. In a cold winter the whole lake freezes, and the ice sometimes cracks and rises in a long line. According to an old story, this is the path of a god who crosses the lake to visit a goddess on the other side. For the priests of the shrine there, it was important enough to write down. Their records of the day when the lake froze go back to 1443.",
        "[3] On the Torne River, in northern Europe, the ice mattered for a different reason. The river was a road for goods and people, and a place to get food. When the ice broke up in spring, all of this changed. In 1693 a merchant, a man who made his living by buying and selling, began to record the date when it happened. An enemy army once made him leave his town, but he came back, and other people have carried the work on ever since.",
        "[4] Neither the priests nor the merchant knew anything about climate science. Yet in 2016 a group of scientists from four countries studied the two records together and found the same story in both. The lake was freezing later, the ice on the river was breaking up earlier, and both changes had become faster after people began to use coal in large factories. The table shows a part of what they found about the lake.",
        "[5] Of course, such records are not perfect. The calendar was changed, and for a long time the date of a ceremony was sometimes written in place of the date of the ice. For reasons like these, the scientists decided not to use the dates from a period of more than two hundred years. But a record with a hole in it is still far better than no record at all. There are other ways to learn about old winters, such as looking at the rings inside a tree. The tree, however, was not watching the lake. Somebody on the shore was.",
        "[6] It is often said that we should keep only the information that we need. The priests and the merchant show us the trouble with this advice: nobody knows today what will be needed in five hundred years. Their records are valuable, not because they guessed our question, but because they and those who followed them wrote down the same simple thing, year after year, for reasons of their own.",
        "**Your slides**",
        "Slide 1: Why did people first record the ice? **(A)**",
        "Slide 2: What did the scientists find? **(B)**",
        "Slide 3: What does the table tell us? **(C)**",
        "Slide 4: Can we trust old records? (Talk about paragraph [5].)",
        "Slide 5: My message to the class: **(D)**",
        "(The article was written for this exercise. The facts and the numbers in the table are based on S. Sharma and others, Scientific Reports, 2016.)" ],
      table: { cap: "Winters when Lake Suwa did not freeze", head: ["Period", "Length of the period", "Winters without freezing"],
        rows: [["1443–1700", "about 255 years", "3"], ["1950–2004", "55 years", "12"], ["2005–2014", "10 years", "5"]] },
      qs: [
        { type: "choice", q: "Choose the best sentence for (A).", to: 4, opts: [
          { t: "At the lake it was part of an old story, and on the river it changed people's daily life.", ok: true, why: "[3] の for a different reason が、2 つの場所を対比しています。湖では神が渡る道という言い伝え、川では荷物や人の行き来と食べ物が、記録した理由です。" },
          { t: "At the lake it changed people's daily life, and on the river it was part of an old story.", why: "2 つの場所が入れかわっています。According to an old story … は、[2] の湖の話です。" },
          { t: "At both places, people wanted to know how the climate was changing over the years.", why: "[4] に Neither the priests nor the merchant knew anything about climate science とあります。気候を調べたのは、2016 年の科学者です。" },
          { t: "At both places, people wanted to choose the best day for a ceremony on the ice.", why: "ceremony は [5] に出てきますが、氷の日付の代わりに書かれた日付の話です。川の話には、儀式は出てきません。" } ] },
        { type: "choice", q: "Choose the best sentence for (B).", to: 1, opts: [
          { t: "Both records pointed the same way: the lake was freezing later, and the river ice was breaking up earlier.", ok: true, why: "[4] の the same story の中身です。凍るのが遅くなることと、割れるのが早くなることは、どちらも、寒い時期が短くなる向きの変化です。" },
          { t: "The two records told opposite stories: winters were getting colder at the lake and warmer on the river.", why: "found the same story in both とあります。湖の凍る日が遅くなるのも、冬が暖かくなる向きの変化です。" },
          { t: "The same change was found in both records, but it became slower after people began to use coal in large factories.", why: "both changes had become faster（速くなった）と、向きが逆です。前半は合っているので、終わりまで照らします。" },
          { t: "Both records pointed the same way: the lake was freezing earlier, and the river ice was breaking up later.", why: "later と earlier が入れかわっています。the lake was freezing later です。" } ] },
        { type: "choice", q: "Choose the best sentence for (C).", to: 7, opts: [
          { t: "Before 1700, a winter without freezing was very rare, but from 2005 to 2014 it happened in half of the winters.", ok: true, why: "約 255 年で 3 回と、10 年で 5 回です。期間の長さが違うので、回数でなく割合で比べます。" },
          { t: "The number of winters without freezing fell from twelve to five after 2004, so the winters have been getting colder again.", why: "12 回は 55 年の間、5 回は 10 年の間の数です。割合で見ると、約 5 年に 1 回から 2 年に 1 回に増えています。" },
          { t: "From 1950 to 2004, the lake did not freeze in more than half of the winters.", why: "55 年のうち 12 回なので、4 分の 1 より少なくなっています。半分に当たるのは、2005 年からの 10 年です。" },
          { t: "Before 1700, the lake froze every winter, but after 1950 it sometimes did not.", why: "every winter が言いすぎです。1700 年までの期間にも、凍らなかった冬が 3 回あります。" } ] },
        { type: "choice", q: "After hearing about Slide 4, a classmate says, “So the writer thinks that we should not use these records.” What is the best answer?", to: 4, opts: [
          { t: "No. The writer admits that they have weak points, but still thinks that they are worth using.", ok: true, why: "Of course, … の後ろで弱い点を認め、But a record with a hole in it is still far better than no record at all で、筆者の考えを言っています。譲歩の形です。" },
          { t: "Yes. The writer says that the date of a ceremony was sometimes written in place of the date of the ice.", why: "儀式の日付のことは本文にありますが、筆者が先に認めた部分です。But の後ろを読むと、筆者は使えると考えています。" },
          { t: "No. The writer says that the scientists were able to use every date in the two records.", why: "二百年より長い期間の日付は使わないと決めた、とあります。No という答えは合っていても、理由が本文と逆です。" },
          { t: "Yes. The writer thinks that the rings inside a tree tell us more about the lake than people do.", why: "The tree, however, was not watching the lake. と続きます。木の年輪は、直接見た人の記録と比べるために出しています。" } ] },
        { type: "choice", q: "Choose the best sentence for (D).", to: 6, opts: [
          { t: "Something written for one reason today may answer a very different question in the future.", ok: true, why: "[1] の終わりの文と、[6] の nobody knows today what will be needed を合わせた、文章全体の主張です。湖と川の話は、その例です。" },
          { t: "We have too much information today, so we should keep only the part that we really need.", why: "It is often said that … で紹介された考えです。後ろの the trouble with this advice で、筆者は退けています。" },
          { t: "We should record the ice on lakes and rivers, because ice tells us more than anything else.", why: "氷は、古い記録の 1 つの例です。ほかの何よりも多くを教えるとは、書かれていません。" },
          { t: "Old records are valuable when their writers could guess what people would ask in the future.", why: "[6] の not because they guessed our question と逆です。" } ] }
      ] },

    { id: "gomibako", title: "公園のごみ箱", min: 14,
      lead: [
        "Your English teacher has asked you to write an essay on this question: “Should our city take the trash cans out of its parks?” First, you will read the opinions of five people. Then you will take a position and use two sources to support it.",
        "**Haru (high school student)**: Last summer my class picked up trash in Midori Park. Most of it was not far out on the grass. It was right around the trash cans, because they were full and people had put their bags on the ground next to them. A trash can tells us, “Somebody else will take care of this.” I think people would remember that the trash is theirs if the cans were not there.",
        "**Ms. Brandt (tour guide)**: My guests walk all day. They buy a drink in one place and finish it in another, and their hotel may be an hour away. Of course they can carry an empty bottle, and most of them do. But after two hours with a sticky cup in her hand, a visitor does not think, “What a clean city!” She thinks that the city does not want her there.",
        "**Mr. Sato (park worker)**: People often say to me, “You must want more trash cans. They would make your work easier.” It is the other way around. I spend three hours every morning emptying the cans, and half of what I find in them was never used in the park: broken toys, old pans, even a lamp. People bring it from home because the cans are there. Picking up what is left on the grass takes me twenty minutes.",
        "**Dr. Ito (university teacher)**: Some cities became cleaner after they took their trash cans away, and others became dirtier. Each side in this discussion likes to talk about the city that fits its story. In my view, the cans matter less than the words. Where people were told the reason, they changed their habits. Where the cans simply disappeared one night, they did not.",
        "**Emma (mother of two)**: I don't mind taking a lunch box home. A baby's dirty diaper on a hot day is another matter. Some of my friends say that they will stop coming to the park if the cans are gone. It is easy to say, “Take your trash home,” when all you have is a candy wrapper. Rules like that are made by people whose bags are light.",
        "**Your position**: Our city should take the trash cans out of its parks.",
        "**Your essay plan**",
        "Reason 1: the idea shared by two of the five people",
        "Reason 2: Many visitors will help if the city talks to them first. (Use Source A.)",
        "Reason 3: In the end, the paths can be cleaner than they are now. (Use Source B.)",
        "**Source A** (written for this exercise)",
        "One spring, the city of Kita took the trash cans out of two parks. In East Park, they were gone one Monday morning, and nobody had been told. In West Park, students stood at the gate for two weeks before the change. They explained that crows were pulling trash out of the cans, and that birds in the pond were eating it. In June, a reporter asked visitors what they did with their trash. In West Park, four out of five said that they took it home. In East Park, fewer than half did. “I would carry it home if I knew why,” said one man there. “I thought somebody had stolen the cans.”",
        "**Source B** (made for this exercise)",
        { draw: bars(["Before", "1 month", "6 months"], [[20, 24, 8], [20, 46, 28]], ["West Park", "East Park"], 46), t: "棒グラフ。道 100 メートルあたりに落ちていたごみの数。West Park は、前が 20、1 か月後が 24、6 か月後が 8。East Park は、前が 20、1 か月後が 46、6 か月後が 28", cap: "Pieces of trash on the ground for every 100 meters of path, before and after the change" } ],
      qs: [
        { type: "choice", q: "What does Mr. Sato want to say about his work?", to: 5, opts: [
          { t: "The trash cans give him more work, not less.", ok: true, why: "It is the other way around（その逆だ）が、Mr. Sato の考えです。ごみ箱を空にするのに 3 時間、芝生のごみを拾うのは 20 分です。" },
          { t: "More trash cans would make his work easier.", why: "引用符の中は、People often say to me とある、ほかの人の考えです。Mr. Sato は、その逆だと言っています。" },
          { t: "Picking up trash from the grass takes most of his morning.", why: "芝生は twenty minutes です。three hours かかるのは、ごみ箱を空にする仕事です。" },
          { t: "He finds more trash on the grass than in the cans.", why: "ごみ箱の中と芝生の上の量は、比べられていません。比べているのは、かかる時間です。" } ] },
        { type: "choice", q: "Both Ms. Brandt and Emma say that ＿＿.", to: 6, opts: [
          { t: "taking trash home is harder for some people than for others", ok: true, why: "ホテルまで 1 時間ある旅行者と、おむつを持ち歩く親です。どちらも、「持ち帰るのが大変な人がいる」という考えの例になっています。" },
          { t: "some people will stop coming to the park without trash cans", why: "公園に来なくなると言っているのは、Emma の友人だけです。" },
          { t: "visitors will think that the city does not welcome them", why: "旅行者の気持ちの話をしているのは、Ms. Brandt だけです。" },
          { t: "most people do not want to carry even an empty bottle", why: "Ms. Brandt は most of them do（たいていの人は持ち歩く）と認めています。Emma は、空のびんの話をしていません。" } ] },
        { type: "choice", q: "Which two people support your position, and what idea do they share? Choose the best one for Reason 1.", to: 6, opts: [
          { t: "Haru and Mr. Sato: trash cans make people leave trash that they should take care of themselves.", ok: true, why: "Haru は Somebody else will take care of this、Mr. Sato は People bring it from home because the cans are there です。例は違いますが、「ごみ箱があると、自分で始末しなくなる」という考えが同じです。" },
          { t: "Haru and Mr. Sato: people bring trash from home and put it in the trash cans in the park.", why: "2 人の組は合っています。しかし、家から持ってくる話は Mr. Sato だけです。Haru は、いっぱいのごみ箱のまわりに袋が置かれていた話をしています。" },
          { t: "Haru and Dr. Ito: a city always becomes cleaner when its trash cans are taken away.", why: "Dr. Ito は others became dirtier（汚くなった町もある）と言っています。always が合いません。" },
          { t: "Dr. Ito and Emma: people should be told the reason before the trash cans are taken away.", why: "理由を知らせる話は、Dr. Ito だけです。Emma は、持ち帰るのが大変だと言っていて、この立場を支えていません。" } ] },
        { type: "choice", q: "Which sentence, based on Source A, best supports Reason 2?", to: 4, opts: [
          { t: "In the park where students explained the change, most visitors said that they took their trash home.", ok: true, why: "理由を話した West Park では 5 人のうち 4 人、知らせなかった East Park では半分より少ない、という対比です。「先に話せば協力する」という理由 2 に合います。" },
          { t: "In both of the parks, most visitors said that they took their trash home after the change.", why: "East Park は fewer than half（半分より少ない）です。most とは言えません。" },
          { t: "In West Park, students stood at the gate and picked up the trash that visitors had left.", why: "生徒がしたのは explained（説明した）ことです。拾ったとは書かれていません。" },
          { t: "In East Park, one man thought that the trash cans had been stolen from the park.", why: "本文に合いますが、1 人の思い違いの話です。話せば協力してくれることを、直に示していません。" } ] },
        { type: "choice", q: "Which sentence, based on Source B, best supports Reason 3?", to: 7, opts: [
          { t: "In West Park, there was less than half as much trash after six months as before the change.", ok: true, why: "20 から 8 です。20 の半分は 10 なので、半分より少なくなっています。「今よりきれいになりうる」という理由 3 に合います。" },
          { t: "In East Park, the amount of trash fell by eighteen pieces between the first month and the sixth.", why: "46 から 28 なので、数は合っています。しかし、28 は前の 20 より多く、今よりきれいになったとは言えません。" },
          { t: "In both parks, there was less trash on the ground after six months than before the change.", why: "East Park は 20 から 28 に増えています。both が合いません。" },
          { t: "In East Park, there was more than twice as much trash after one month as before the change.", why: "20 から 46 なので、数は合っています。しかし、汚くなったという話で、理由 3 とは反対の向きです。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、合う選択肢を選びます。令和 7・8 年度の第6〜8問は、本文が 660〜810 語ほどで、ここの 2 題より長めです。二次では、下線部の和訳や、日本語での説明を自分で書きます。このサイトで調べた 20 年分では、日本語で説明する問は 2015〜2019 年度と 2025・2026 年度に出ています。どちらの形でも、下線部だけを見ていては、it や this の中身も、語の意味も決まりません。下の小問は、短い論説を 2 つ読んで、指す言葉、譲歩、下線部の説明を練習します。選ぶ前に、紙に自分の言葉で答えを書き、正解の文とくらべてください。そのあとの「結末から読む人」は、4 段落のエッセーの下線部和訳です。相手の言い分をどこまで認めているかを、段落ごとに追ってから訳します。残りは二次の長文で、空所、日本語での説明、下線部の和訳を、1 題 40 分ほどで解きます。その 1 つの「体温計の小さな矢印」では、小さな語が 1 つ落ちたことを、段落をまたいで追います。「何も書いていない手紙」と「みんなが見のがした一瞬」では、離れた 2 つの段落をつないで、下線部のわけを説明します。「だれかのために植えた木」は、2 つの話のちがいをおさえてから、最後の一言を説明する題です。「ワシントンから来た消防車」では、火事の話と台所の話が、同じ考えでつながることを読み取ります。「イネの間に立つ草」では、that や one などの代わりの語を決めてから、離れた段落の細かい事実をつないで、たとえの意味を説明します。",
    ids: ["ketsumatsu", "michishio", "kagami", "sukima", "taion", "shoubou", "kusatori", "mori", "hakushi", "mabataki", "nisemono"],
    bridge: [
      { type: "choice", q: MICHI_A + "The mistake の内容として正しいものはどれですか。", to: 1, opts: [
        { t: "道を楽に歩けるだけなのに、その道をよく知っていると思いこむこと", ok: true, why: "すぐ前の ease is often taken for knowledge（楽に通れることは、知っていることだと、よく思いちがいされる）を受けています。take A for B は「A を B だと思いこむ」です。" },
        { t: "30 年も歩いた道なのに、途中で曲がる所を間違えること", why: "mistake という語だけから想像した内容です。道に迷った話は、書かれていません。" },
        { t: "客に質問されて、角の家の色を間違えて答えてしまうこと", why: "質問は、間違いが明らかになる（comes to light）きっかけです。間違いそのものは、質問される前からあります。" },
        { t: "同じ道を長い年月歩けば、その道を楽に通れるようになると考えること", why: "楽になることは What he has gained is ease とあり、本当に起きています。間違いは、それを「知っている」と取ることです。" } ] },
      { type: "choice", q: MICHI_A + "下線部はどういうことですか。", to: 8, opts: [
        { t: "何かに慣れると、よく知るようになるというより、もう見なくてよいと思って、注意を向けなくなるということ", ok: true, why: "less A than B は「A というよりも B」です。permission to stop looking は、「初めの週から後は、家も木も見ていない」という具体に戻せます。" },
        { t: "何かに慣れると、細かい所までいちいち見なくても、その物のことがよく分かるようになるということ", why: "筆者が退けている考えです。毎日通っても almost nothing（ほとんど何も）言えない、とあります。" },
        { t: "何かをよく知るためには、それを見るのをやめてよいと、だれかに言ってもらう必要があるということ", why: "permission を文字どおりに取っています。no one tells us … とあり、だれも言ってくれません。" },
        { t: "何かに慣れるまでには長い年月がかかるので、途中で見るのをやめてしまう人が多いということ", why: "見るのをやめるのは、慣れる途中でなく、慣れたためです。やめる人の数の話もありません。" } ] },
      { type: "choice", q: SORA_B + "筆者は、[ア] ことを認めたうえで、[イ] と述べている。[ア] と [イ] に入る語句の組はどれですか。", cols: ["ア", "イ"], to: 4,
        opts: [
          { t: ["電話ですぐ正しい答えが分かる", "子どもは答えだけを求めているとは限らない"], ok: true, why: "Of course … から It would be foolish to complain … までが譲歩です。But の後ろの not always asking about the sky が、筆者の言いたいことの始まりです。" },
          { t: ["電話ですぐ正しい答えが分かる", "子どもに電話で調べさせてはいけない"] }, { t: ["電話の答えには間違いが多い", "子どもは答えだけを求めているとは限らない"] }, { t: ["電話の答えには間違いが多い", "子どもに電話で調べさせてはいけない"] } ],
        traps: [["ア", "電話の答えには間違いが多い", "they are usually correct（たいてい正しい）とあります。"], ["イ", "子どもに電話で調べさせてはいけない", "It would be foolish to complain about this（これに文句を言うのはばかげている）とあります。禁じてはいません。"]] },
      { type: "choice", q: SORA_B + "下線部 (1) の the two は、何と何ですか。", to: 4, opts: [
        { t: "電話で調べて分かる答えと、「いっしょに見よう」という父の言葉", ok: true, why: "2 つの答えを比べています。電話の答えは correct ですが、子どもが知りたいことに答えているとは限りません。父の言葉は、「いっしょに不思議に思ってくれる人がいるか」への答えになっています。" },
        { t: "空が青い理由についての答えと、葉が赤くなる理由についての答え", why: "はじめに並んだ 2 つの質問です。どちらも電話ですぐ分かる答えなので、父の言葉がよいほうになりません。" },
        { t: "子どもが空についてした質問と、それに対する父の言葉", why: "the better answer なので、比べているのは答えどうしです。質問は入りません。" },
        { t: "不思議に思ってよいのかという疑問と、だれかが付き合ってくれるのかという疑問", why: "whether が 2 つ並んでいますが、子どもの疑問です。父が与えた答えではありません。" } ] },
      { type: "choice", q: SORA_B + "下線部 (2) を説明した答案として、最もよいものはどれですか。", to: 8, opts: [
        { t: "正しい答えは疑問をそこで終わらせるが、いっしょに見ようという父の言葉は、子どもが次の疑問を持つきっかけになるということ。", ok: true, why: "closes a question を「疑問を終わらせる」、What he has offered を父の言葉、another を「別の疑問」と、本文の具体に戻しています。" },
        { t: "正しい答えは疑問をそこで終わらせてしまうので、父は理由を知っていたのに、子どものためにわざと教えなかったということ。", why: "I have no idea と言っています。知っていて隠したとは書かれていません。本文にない考えを足しています。" },
        { t: "父が正しい答えを教えられなかったので、子どもは、空が青い理由をほかの人にもう一度たずねることになるということ。", why: "ask another の another は another question（別の疑問）です。「ほかの人」ではありません。" },
        { t: "父が光について正しく説明したことで疑問は解けたが、子どもはその説明から、さらに別の疑問を持つようになるということ。", why: "though he has taught her nothing about light（光については何も教えていないが）と合いません。" } ] }
    ]
  },

  miss: [
    ["段落のはじめの文を、いつも中心の文だと決める", "いちばん広い文を選び、ほかの文が「たとえば」「なぜなら」でつながるかを確かめます。途中や終わりにあることもあります。", 0],
    ["the experiment や the decision を、新しく出た別の話だと思う", "the ＋名詞が急に出たら、前の文の内容の言いかえでないかを確かめます。中身を入れて読めれば、同じものです。", 1],
    ["空所の後ろだけを読んで、接続語を選ぶ", "前の文と後ろの文を読み、「予想と違う」「結果」「例」と、関係を日本語で言ってから選びます。", 2],
    ["This is why の後ろを、理由だと読む", "後ろに理由が来るのは This is because です。This is why の後ろには、結果が来ます。", 2],
    ["Of course の後ろを、筆者のいちばん言いたいことだと読む", "後ろに but や however があれば、認めて一歩ゆずった所です。言いたいことは、向きを変えた後ろにあります。", 4],
    ["Some people say や It is often said の後ろを、筆者の意見にする", "だれの考えかを言い、後ろの文で、筆者が賛成か反対かを確かめます。", 5],
    ["fell by 1,000 を「1,000 まで減った」と読む", "by は差、to は着いた所です。グラフの 2 つの数を引いて、どちらかを確かめます。", 7],
    ["下線部の説明を、訳だけで終える", "指示語の中身を入れ、たとえや抽象的な言葉を、本文の具体に戻します。最後を「〜ということ」「〜から」で終えます。", 8]
  ]
});
}
