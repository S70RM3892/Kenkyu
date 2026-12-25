/* 英語 段落を書く（自由英作文の入口）。英文、設問、解説、図はすべて自作。語法の確かめと答えは review/michi-eigo-kaku2.md */
{
const { make, seg, txt } = FIGS.kit;
const FAM = '"Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", sans-serif';
/* 英文を幅で折る */
const wrap = (x, t, w) => { const L = [""]; for (const s of t.split(" ")) { const n = L.at(-1) ? L.at(-1) + " " + s : s; if (x.measureText(n).width > w && L.at(-1)) L.push(s); else L[L.length - 1] = n; } return L; };
let mx; const ruler = f => { mx ||= document.createElement("canvas").getContext("2d"); mx.font = f; return mx; };

/* 図 1：主張、理由、例の 3 段。となりどうしが「なぜなら」「たとえば」でつながるかを、組を替えて試す */
FIGS.kakusasae = host => {
  const C = "It is good to take a different way home sometimes.";
  const R = [["We notice things that we usually miss.", 1], ["The usual way is the shortest.", 0]];
  const E = ["Last month, I found a shop that repairs old radios.", "Last week, I got home in ten minutes by the usual way.", "Last night, I was too tired to do my homework."];
  const OK = [[1, 0, 0], [0, 1, 0]], F = "16px " + FAM, LH = 22, GAP = 34, rows = (st, w) => [["主張", C], ["理由", R[st.r][0]], ["例", E[st.e]]].map(([k, t]) => { const L = wrap(ruler(F), t, w - 72); return { k, L, h: L.length * LH + 16 }; });
  return make(host, { id: "kakusasae", label: "主張、理由、例を上から並べ、となりどうしがつながるかどうかを線で示す図", h: w => Math.max(...[0, 1].flatMap(r => [0, 1, 2].map(e => rows({ r, e }, w).reduce((a, b) => a + b.h, 0)))) + 2 * GAP + 6, state: { r: 0, e: 1 },
    controls: [{ type: "choice", id: "r", label: "理由", options: [[0, "理由：気づく"], [1, "理由：近い"]] }, { type: "choice", id: "e", label: "例", options: [[0, "例：古い店"], [1, "例：10 分"], [2, "例：宿題"]] }],
    draw(x, w, h, st, c) {
      let y = 3; const good = [R[st.r][1], OK[st.r][st.e]];
      rows(st, w).forEach((b, i) => {
        x.fillStyle = i ? c.paper : c.redfill; x.fillRect(2, y, w - 4, b.h); x.strokeStyle = c.line; x.lineWidth = 1.5; x.strokeRect(2, y, w - 4, b.h); txt(x, b.k, [12, y + 8 + LH / 2], i ? c.sub : c.red, { b: 1, s: 14 }); x.font = F; x.fillStyle = c.ink; b.L.forEach((t, j) => x.fillText(t, 58, y + 8 + LH * (j + .5))); y += b.h;
        if (i < 2) { const g = good[i], m = 30; if (g) seg(x, [m, y + 2], [m, y + GAP - 2], c.red, 3); else { seg(x, [m, y + 2], [m, y + 10], c.sub, 2); seg(x, [m, y + GAP - 10], [m, y + GAP - 2], c.sub, 2); seg(x, [m - 5, y + GAP / 2 - 5], [m + 5, y + GAP / 2 + 5], c.ink, 2); seg(x, [m + 5, y + GAP / 2 - 5], [m - 5, y + GAP / 2 + 5], c.ink, 2); } txt(x, ["なぜなら", "たとえば"][i] + (g ? "：つながる" : "：切れている"), [58, y + GAP / 2], g ? c.red : c.ink, { b: 1, s: 14 }); y += GAP; } });
    },
    read: st => [["3 つともつながる。古い店は、ふだん見落とす物の 1 つなので、理由の例になっている。", "上はつながる。いつもの道を 10 分で帰った話には、新しく気づいた物が出てこない。", "上はつながる。疲れていた話は、気づくこととも、道とも関係がない。"], ["いつもの道が近いことは、違う道をすすめる理由にならない。古い店の話も、近いことの例ではない。", "下はつながる。しかし、理由が主張と逆の向きなので、例がよくても主張は支えられない。", "どこもつながらない。知っている文を並べただけになっている。"]][st.r][st.e] });
};
FIG_TASKS.kakusasae = ["「理由：近い」と「例：10 分」を選び、下の線はつながるのに、主張が支えられないわけを考える", "上も下もつながる組をさがし、「なぜなら」「たとえば」を入れて声に出して読む"];

/* 図 2：足す文を選ぶと、語数の棒と段落が変わる */
FIGS.kakugosu = host => {
  const T = { c: "I think it is good to take a different way home sometimes.", r: "On a new road, we notice things that we usually miss.",
    e0: "For example, last month I found an old shop by the river.", e1: "For example, last month my usual road was closed, so I walked along the river. There I found a small shop that repairs old radios. The owner let me open one, and now I am building my own.",
    g: "It is true that the new way took twenty minutes longer. But I would have spent that time looking at my phone.", k: "As I said, taking a different way home is a good thing to do.", z: "A small change can show us a new side of our own town." };
  const N = t => t.split(" ").length, S = st => [["主張", T.c], ["理由", T.r], ["例", st.e ? T.e1 : T.e0, st.e], ["返す", T.g, 1, !st.g], ["言い直し", T.k, 1, !st.k], ["まとめ", T.z]].filter(s => !s[3]), F = "16px " + FAM, LH = 23, MAX = 120, TOP = 74;
  /* 続けて書いた段落を、足した所が分かるように折る */
  const flow = (st, w) => { const m = ruler(F), sp = m.measureText(" ").width, L = [[]]; let X = 0; for (const s of S(st)) for (const t of s[1].split(" ")) { const W = m.measureText(t).width; if (X + W > w - 8) { L.push([]); X = 0; } L.at(-1).push([t, X, s[2]]); X += W + sp; } return L; };
  return make(host, { id: "kakugosu", label: "足す文を選ぶと、段落と語数が変わる図。80 語から 100 語までの範囲に帯がある", h: w => TOP + flow({ e: 1, g: 1, k: 1 }, w).length * LH + 6, state: { e: 0, g: 0, k: 0 },
    controls: [{ type: "choice", id: "e", label: "例", options: [[0, "例：短い"], [1, "くわしい"]] }, { type: "choice", id: "g", label: "ゆずって返す", options: [[0, "ゆずって返す：なし"], [1, "あり"]] }, { type: "choice", id: "k", label: "言い直し", options: [[0, "主張の言い直し：なし"], [1, "あり"]] }],
    draw(x, w, h, st, c) {
      const X = v => 4 + v / MAX * (w - 8), P = S(st), n = P.reduce((a, s) => a + N(s[1]), 0); let a = 0;
      x.fillStyle = c.redfill; x.fillRect(X(80), 22, X(100) - X(80), 36); [80, 100].forEach(v => { seg(x, [X(v), 22], [X(v), 58], c.red, 1.5); txt(x, String(v), [X(v), 11], c.sub, { a: "center", s: 13 }); });
      P.forEach(s => { const b = a + N(s[1]); x.fillStyle = s[2] ? c.red : c.sub; x.fillRect(X(a) + 1, 31, X(b) - X(a) - 2, 18); a = b; }); txt(x, n + " 語", [4, 11], n >= 80 && n <= 100 ? c.red : c.ink, { b: 1, s: 15 });
      x.font = F; flow(st, w).forEach((r, i) => r.forEach(([t, q, on]) => { x.fillStyle = on ? c.red : c.ink; x.fillText(t, 4 + q, TOP + LH * (i + .5)); })); },
    read: st => { const n = S(st).reduce((a, s) => a + N(s[1]), 0), k = `いま ${n} 語。`; if (n > 100) return k + "100 語を超えた。先に外すのは、同じことをくり返している言い直しの文。"; if (st.k) return k + (n >= 80 ? "80〜100 語に入ったが、" : "") + "言い直しの文は、同じことを言っているだけで、主張を強くしていない。"; if (n >= 80) return k + "80〜100 語に入った。足した文が、どれも主張を支えている。"; return k + (st.e ? "例に、いつ、何をして、どうなったかが入った。あと少し足りない。" : st.g ? "反対の考えに答えたが、例が短く、何が起きたのかが分からない。" : "4 つの役目はそろっているが、例が短い。"); } });
};
FIG_TASKS.kakugosu = ["「例：短い」のまま、ほかの 2 つを足して 80 語を超えさせ、段落を読んで、弱い所をさがす", "80〜100 語に入り、同じことのくり返しがない組をさがす"];

MICHI.add({
  sub: "eigo", id: "kaku2", name: "段落を書く", course: "英文を書く", order: 140, need: ["kaku1", "yomi2"],
  goal: "問いに自分の意見で答え、理由と例で支えた 80〜100 語ほどの段落を書いて、自分で見直せるようになる。",

  lesson: [
    { name: "意見を先に書く",
      body: [
        "「ときどき違う道で帰るのは、よいことだと思いますか」と英語で聞かれました。次の 4 文は、その答えです。",
        "(1) I think it is good to take a different way home sometimes. (2) On a new road, we notice things that we usually miss. (3) For example, last month I found an old shop by the river. (4) A small change can show us a new side of our own town.",
        "(1) は意見です。答える人の意見を、この単元では**主張**と呼びます。(2) はなぜそう言えるかで、**理由**です。(3) はそれが実際に起きた 1 つの場合で、**例**です。(4) は主張に戻る**まとめ**です。",
        "主張は最初に書きます。後の文を何のために読むのかが、読む人にすぐ伝わるからです。賛成か反対かを聞かれたら I agree that … や I disagree with this idea.、よいかどうかなら I think it is good to … のように、**問いの言葉を使って**答えます。",
        "立場は、例を思いつくほうを選びます。途中で変えないようにします。",
        "まとめでは、主張を別の言葉で言います。新しい理由は足しません。",
        "例題では、**次の行を開く前に、紙に自分の英文を書いて**ください。答えは書き方の 1 つなので、立場も中身も違ってかまいません。終わりの「点検」に合っているかを見ます。" ],
      ex: { q: "4 文の段落を紙に書いてから、2 行目から開いて比べなさい。\nIs it good to read the same book twice?",
        steps: [
          ["書く前に：立場を決め、日本語で 4 行のメモを作る", "主張、理由、例、まとめの 4 行です。例が思いうかぶほうの立場にします。"],
          ["主張：I think it is good to read the same book twice.", "問いの言葉をそのまま使っています。"],
          ["理由：When we know the ending, we can enjoy the small details.", "「結末を知っていれば、細かい所を楽しめる」。「だから 2 度読むのはよい」と続けて、意味が通ります。"],
          ["例：Last winter, I read a mystery again and noticed that the thief was already on the first page.", "推理小説を読み直した話です。細かい所を楽しんだ、1 つの場合になっています。"],
          ["まとめ：The second time, a book that we know becomes a new one.", "「知っている本が、2 度目には新しい本になる」。主張を別の言葉で言いました。"] ],
        a: "I think it is good to read the same book twice. When we know the ending, we can enjoy the small details. Last winter, I read a mystery again and noticed that the thief was already on the first page. The second time, a book that we know becomes a new one.\n点検 1：1 文目だけで、立場が分かるか。\n点検 2：理由の後に「だから（主張）」と続けて、意味が通るか。\n点検 3：まとめに、新しい理由が入っていないか。" },
      check: { type: "choice", q: "次の問いに答える段落の、1 文目として最もよいものはどれですか。\nIs it better to travel without a plan?", to: 0, opts: [
        { t: "I think it is better to make a plan before we travel.", ok: true, why: "「計画を立てるほうがよい」と、立場をはっきり言っています。計画なしの旅に反対する立場でもかまいません。" },
        { t: "Last summer, my family traveled to Nagoya without a plan.", why: "体験から始めています。計画がないほうがよいと思うのかどうかが、まだ分かりません。" },
        { t: "Many people make a plan before they travel in summer.", why: "多くの人がすることを言っただけです。自分がどう思うかを答えていません。" },
        { t: "There are both good and bad points about making a plan.", why: "どちらがよいかを聞かれています。両方あると言うだけでは、立場が決まりません。" } ] } },

    { name: "理由と例を分ける", fig: "kakusasae",
      body: [
        "I like small towns. Last summer, I went to one with my aunt. と書いても、なぜ好きなのかは伝わりません。行った話は例で、理由が抜けています。",
        "**理由**は、1 回だけの話でなく、広く言える文にします。主張との間に「なぜなら」が入ります。**例**は「いつ」「だれが」と聞かれたら答えられる、1 つの場合です。理由との間に「たとえば」が入ります。",
        "書いたら、下から上へ戻って確かめます。例から理由へ「このように」、理由から主張へ「だから」と続けて、意味が通るかを見ます。",
        "よくある失敗は 3 つです。1 つ目は、理由を書かずに例へ進むこと。2 つ目は、理由と関係のない例を書くこと。3 つ目は、主張を言い直しただけで理由だと思うことです。Reading is good because it is a good thing to do. は、なぜよいのかを言っていません。" ],
      ex: { q: "主張は I want our town to keep its small cinema.（町の小さな映画館を残してほしい）です。(a)〜(c) を「理由」「例」「どちらでもない」に分け、主張の後に続く形に並べなさい。\n(a) Last month, a man next to me told me about his first date there while we were waiting for the film to start.\n(b) The cinema has ninety seats and a red door.\n(c) In a small cinema, people who do not know each other begin to talk.",
        steps: [
          ["(c) は理由", "「小さな映画館では、知らない人どうしが話し始める」。広く言える文です。「だから残してほしい」とつながります。"],
          ["(a) は例", "いつ（先月）、だれが（隣の男の人）と答えられます。知らない人と話した 1 つの場合なので、(c) の例です。"],
          ["(b) はどちらでもない", "本当のことでも、残してほしいわけになりません。外します。"],
          ["主張 → (c) → For example, (a)", "理由が先、例が後です。間に For example を入れます。"] ],
        a: "I want our town to keep its small cinema. In a small cinema, people who do not know each other begin to talk. For example, last month, a man next to me told me about his first date there while we were waiting for the film to start." },
      check: { type: "choice", q: "主張は Our school should keep the old piano in the hall. です。「なぜなら」でつながり、広く言える理由になっているものはどれですか。", to: 1, opts: [
        { t: "Students who pass by can enjoy music even on busy days.", ok: true, why: "「通りかかる生徒が、忙しい日でも音楽を楽しめる」。「だから残すべきだ」と続きます。" },
        { t: "Last Friday, a boy I did not know was playing it after school.", why: "先週の金曜の、1 人の話です。理由の後に置けば、よい例になります。" },
        { t: "The piano was made in 1968, and it has eighty-eight keys.", why: "ピアノについての事実です。残すべきわけになっていません。" },
        { t: "It is important for our school to keep the old piano there.", why: "主張を言い直しただけです。なぜ大切なのかが書かれていません。" } ] } },

    { name: "1 段落に 1 つの主張",
      body: [
        "I like our school library. It is quiet, and it has many books about trains. The library at my old school was quiet, too. My old school had a large pool, and I was on the swimming team.",
        "どの文も、すぐ前の文とは語がつながっています。それなのに、図書館の話が、終わりには水泳の話になりました。",
        "1 つの段落では、1 つの主張だけを支えます。書いた文を 1 つずつ主張と並べて、「この文は、主張の何を助けているか」と考えます。答えられない文は、正しい文でも外します。",
        "まぎれこみやすいのは、前の文から思い出した別の話、知っているだけの知識、反対の立場の理由の 3 つです。",
        "理由を 2 つ書くときは、Another reason is that … や Also, で始めます。2 つ目の理由も、すぐ前の例にではなく、**最初の主張**につながるかを確かめます。80〜100 語なら、理由 1 つに詳しい例を付けても、理由を 2 つにして例を短くしてもかまいません。",
        "長い作文では、理由ごとに段落を分けます。そのときは段落の 1 文目に、その段落の理由を書きます。" ],
      ex: { q: "主張を助けていない文を 1 つ見つけ、その代わりに入れる文を紙に書いてから、2 行目から開いて比べなさい。\n(1) Our class should grow flowers in front of the station. (2) Visitors see the station first when they come to our town. (3) Flowers there would tell them that people care about this place. (4) The station was built in 1962, and trains stop there every ten minutes.",
        steps: [
          ["書く前に：1 文ずつ、主張の何を助けているかを言う", "主張は (1)「駅の前に花を育てるべきだ」です。"],
          ["(2) と (3) は助けている", "「客が最初に見る所だ」「花があれば、町を大切にしていると伝わる」。2 文で、花を植える理由になっています。"],
          ["(4) が外れている", "駅の古さと電車の数です。駅という語から思い出しただけで、花とは関係がありません。"],
          ["代わり：We walk past the station every morning, so we could water them on our way to school.", "「毎朝通るので、水をやれる」。自分たちのクラスがするべき理由になります。them は flowers です。"] ],
        a: "外す文は (4)。代わりの例：We walk past the station every morning, so we could water them on our way to school.\n点検：代わりの文に「だから、私たちのクラスが花を育てるべきだ」と続けて、意味が通るか。" },
      check: { type: "choice", q: "2 つ目の理由として足すのに、最もよいものはどれですか。\nI think every family should have breakfast together once a week. It gives them time to talk without hurrying. On Sundays, my father tells us about his work, and we laugh a lot.", to: 2, opts: [
        { t: "Another reason is that a family can notice when someone is not feeling well.", ok: true, why: "「だれかの具合が悪いときに気づける」。「だから、いっしょに食べるべきだ」と、最初の主張につながります。" },
        { t: "Another reason is that some people do not feel hungry in the morning.", why: "朝は食べたくない人がいるという話です。いっしょに食べることに反対する人の理由になります。" },
        { t: "Another reason is that my father's office is far from our house.", why: "前の文の「父の仕事」から思い出した話です。最初の主張につながりません。" },
        { t: "Another reason is that breakfast is the first meal of the day.", why: "だれでも知っている事実です。家族でいっしょに食べるべき理由になっていません。" } ] } },

    { name: "具体を足す",
      body: [
        "「音楽は役に立つ」の例として、2 つを比べます。(a) Music is very good, and it helps me a lot. (b) Before the speech contest last fall, I listened to one song three times, and my hands stopped shaking.",
        "(a) は、何がどう役に立ったのかが分かりません。(b) は、場面が目にうかびます。",
        "例には、**いつ、だれが、何をして、どうなったか**を入れます。とくに落としやすいのは「どうなったか」です。(b) なら「手のふるえが止まった」が、役に立ったという理由に戻る所です。",
        "good、nice、a lot、many things と書いたら、そこを物の名前、数、動きに替えます。He was kind. なら He carried my bag up the stairs. です。",
        "細かければよいわけではありません。(b) に靴の色を足しても、理由は強くなりません。理由につながる細部だけを残します。",
        "自分の体験がなければ、家族や友達の話でも、If you forget your umbrella, … のような「もし」の場面でも書けます。調べていない数や調査の結果を、本当のことのように書いてはいけません。" ],
      ex: { q: "次の理由に続ける例を、1〜3 文で紙に書いてから、2 行目から開いて比べなさい。\nWe remember things well when we make a mistake.（間違えたことは、よく覚える）",
        steps: [
          ["書く前に：4 つのメモを作る", "いつ、だれが、何をして、どうなったかを、日本語で 1 つずつ書きます。"],
          ["いつ、だれが：last year, I", "1 回だけの体験なので、動詞は過去形になります。"],
          ["何をして：wrote “desert” instead of “dessert” on a menu for our school festival", "「デザート」を「砂漠」と書き間違えました。間違いの中身を、語まで書いています。"],
          ["どうなったか：Everyone laughed, and I have never made that mistake again.", "二度と間違えていません。「よく覚える」という理由に戻りました。今までのことなので、現在完了です。"] ],
        a: "For example, last year I wrote “desert” instead of “dessert” on a menu for our school festival. Everyone laughed, and I have never made that mistake again.\n点検 1：いつ、だれが、何をして、どうなったかがあるか。\n点検 2：「どうなったか」が、「よく覚える」に戻っているか。" },
      check: { type: "choice", q: "理由は Old things can start a conversation.（古い物は、会話のきっかけになる）です。例として最もよいものはどれですか。", to: 3, opts: [
        { t: "When I used my grandfather's camera in the park, two strangers came up and asked me about it.", ok: true, why: "何をして（祖父のカメラを使った）、どうなったか（知らない人が 2 人、話しかけてきた）があり、会話のきっかけになったと分かります。" },
        { t: "Old things are very interesting, and many people like to talk about them with their friends.", why: "理由を、ほとんど同じ広さで言い直しています。いつ、だれが、の答えがありません。" },
        { t: "My grandfather bought his camera in 1975, and he took more than nine hundred pictures with it.", why: "年や数があって具体的ですが、だれとも話していません。理由の例になっていません。" },
        { t: "When I bought a new phone last month, I asked a woman in the shop how to use its camera.", why: "会話はありますが、きっかけは新しい電話です。古い物の例になっていません。" } ] } },

    { name: "つなぐ語を選ぶ",
      body: [
        "I missed the bus. の次に、So I walked. とも But I was not late. とも続けられます。つなぐ語は、後ろに何を書くかで決まります。",
        "読むときに見た however、for example、as a result などは、書くときも同じ使い方です。ここでは、書くときに役立つ 3 つを足します。どれも、すぐ前の文を受けます。",
        "**That way,**（そうすれば）の後ろは、前の方法でできること。I put my shoes by the door at night. That way, I can leave home quickly.",
        "**Instead,**（その代わりに）の後ろは、前のことをしないで、したこと。I did not take the bus. Instead, I walked with my sister.",
        "**Otherwise,**（そうしなければ）の後ろは、前のことをしないと起きること。I set two alarms. Otherwise, I would miss the first train.",
        "2 つの物を比べるときは On the other hand を、理由や事実を足すときは Also を使います。",
        "全部の文に付ける必要はありません。出来事を順に書く所は、it や she で受ければつながります。付けるのは、逆の内容、例、結果など、関係をはっきり見せたい所です。" ],
      ex: { q: "[ア]〜[ウ] に That way、Instead、Otherwise を 1 つずつ入れなさい。先に、前後の関係を日本語で言うこと。\nOur class does not throw old towels away.\n[ア], we cut them into small pieces and clean the windows with them. We wash each piece after we use it.\n[イ], it would soon start to smell. We also write the date on every piece.\n[ウ], we can see which ones are too old to use.",
        steps: [
          ["[ア] の前：捨てない　後：切って窓をふく", "捨てる代わりにすることです。Instead が入ります。"],
          ["[イ] の前：毎回洗う　後：すぐにおいが出る", "洗わなければ起きることです。Otherwise が入ります。would は、実際には起きていないことを表します。"],
          ["[ウ] の前：日付を書く　後：どれが古すぎるかが分かる", "その方法でできることです。That way が入ります。"] ],
        a: "[ア] Instead　[イ] Otherwise　[ウ] That way" },
      check: { type: "choice", q: "（　）に入るものはどれですか。\nWhen my umbrella broke, I did not buy a new one. (　), I fixed the old one with a piece of wire.", to: 4, opts: [
        { t: "Instead", ok: true, why: "「買わなかった。その代わりに、針金で直した」です。しなかったことの後に、代わりにしたことが来ています。" },
        { t: "Otherwise", why: "「そうしなければ」です。後ろの「直した」は、実際にしたことなので合いません。" },
        { t: "For example", why: "直したことは、「新しい傘を買わなかった」ことの 1 つの例ではありません。" },
        { t: "In the same way", why: "「同じように」と、似たことを並べる語です。買わなかったことと直したことは、似た 2 つの行いではありません。" } ] } },

    { name: "ゆずって返す",
      body: [
        "違う道で帰るのはよい、と書きました。読む人は「時間がかかる」と思うかもしれません。先に答えておくと、意見が強くなります。",
        "It is true that the new way took twenty minutes longer. But I would have spent that time looking at my phone.",
        "1 文目で相手の言い分を認め、2 文目で自分の側へ戻します。読む単元で習った譲歩を、自分で使う形です。",
        "**形**は 2 つ覚えれば足ります。自分も本当だと思うことなら It is true that … But …、ほかの人の考えとして出すなら Some people say that … However, … です。",
        "**返す文は、相手が言ったその点に答えます。**「時間がかかる」に But the river is beautiful. と返すと、時間の話に答えていません。But I don't think so. も、反対だと言っただけです。",
        "譲る文は 1 文で足ります。長く書くと、反対の立場の作文に見えてしまいます。語数が少ないときは、譲歩を入れずに、例を詳しくするほうを先にします。" ],
      ex: { q: "主張は Our town library should open on Sundays. です。反対の人が言いそうなことを 1 つ認めてから返す 2 文を、紙に書いてから、2 行目から開いて比べなさい。",
        steps: [
          ["書く前に：反対の人が言いそうなことを 1 つ選ぶ", "働く人が要る、お金がかかる、来る人が少ない、などがあります。答えられるものを選びます。"],
          ["認める：It is true that someone has to work there on Sundays.", "「日曜に働く人が要る」です。本当のことなので It is true that で始めました。"],
          ["返す：But the library could close on Mondays, when fewer people visit it.", "「来る人の少ない月曜に閉めればよい」。働く人の問題に答えています。"] ],
        a: "It is true that someone has to work there on Sundays. But the library could close on Mondays, when fewer people visit it.\n別の例：Some people say that few people would come. However, many students are free only on Sundays.\n点検：返す文が、認めた文と同じ点（働く人、来る人の数）に答えているか。" },
      check: { type: "choice", q: "主張は Children should be allowed to climb trees in the park. です。＿＿ に入る返す文として、最もよいものはどれですか。\nIt is true that they may fall and get hurt. ＿＿", to: 5, opts: [
        { t: "But they learn what is safe by climbing low branches first.", ok: true, why: "「けがをするかもしれない」という点に、「低い枝から始めれば、何が安全かを学べる」と答えています。" },
        { t: "But climbing trees is a lot of fun for most children.", why: "楽しいことは、賛成の別の理由になります。けがの心配には答えていません。" },
        { t: "But I do not agree with people who worry about that.", why: "賛成しないと言っただけです。なぜ心配しなくてよいのかがありません。" },
        { t: "So parents should tell them to stay away from the trees.", why: "けがの心配にそのまま従い、自分の主張と反対のことを言っています。" } ] } },

    { name: "短い文に分けて書く",
      body: [
        "「違う道で帰ったおかげで、ふだんは気づかなかった古い店を見つけ、店の人と話すうちに、ラジオのしくみに興味がわいた」。頭の中の日本語は、このように長くつながっています。このまま英語にしようとすると、手が止まります。",
        "**手順 1** 「だれが、どうした」を 1 行に 1 つずつ書く。「私は違う道で帰った／私は古い店を見つけた／前は気づかなかった／私は店の人と話した／ラジオに興味を持った」。",
        "**手順 2** 1 行を 1 文にする。書けない行は、もっとやさしい日本語に替えます。",
        "**手順 3** 近い内容の 2 行だけを、and、so、when などでつなぐ。I took a different way home and found an old shop. I had never noticed it before. I talked with the owner and became interested in radios.",
        "決められた日本語を訳すときと違い、自分の作文では、**日本語のほうを変えてかまいません**。「しくみに興味がわく」が書けなければ「ラジオを作りたくなった」に替えます。書ける英語で言えることを書けば、間違いが減ります。",
        "この単元では、1 文 10〜15 語をめやすにします。決まりではなく、越えたら切れる所をさがす合図です。関係詞や because が 1 文に 2 つ以上入ったときも同じです。" ],
      ex: { q: "次の内容を、短い行に分けてから、3〜5 文の英語で紙に書き、2 行目から開いて比べなさい。\n「祖母に編み物を習ったとき、何度もやり直すうちに失敗を気にしなくなり、今では、新しいことを始めるのがこわくなくなった」",
        steps: [
          ["書く前に：「だれが、どうした」の行に分ける", "日本語に出ていない「だれが」も書きます。"],
          ["祖母が、私に編み物を教えてくれた", "「習った」を「教えてくれた」に替えました。My grandmother taught me how to knit. と書けます。"],
          ["私は、たくさん間違えて、そのたびにやり直した", "I made many mistakes, and each time I started again. です。"],
          ["私は、少しずつ、間違いを気にしなくなった", "I stopped worrying about mistakes. です。「気にするのをやめた」と考えます。"],
          ["今、私は、新しいことを始めるのがこわくない", "ここだけ今の話なので、現在形に替えます。"] ],
        a: "My grandmother taught me how to knit. I made many mistakes, and each time I started again. Little by little, I stopped worrying about mistakes. Now I am not afraid of trying something new.\n点検 1：どの文にも、主語と動詞があるか。\n点検 2：昔の話は過去形、今の話は現在形になっているか。" },
      check: { type: "choice", q: "次の内容を英語で書くために、短い行に分けました。意味が変わらず、いちばん英語にしやすいものはどれですか。\n「毎朝、犬と散歩するうちに、近所の人に名前を覚えてもらい、この町の一員だという気持ちがわいてきた」", to: 6, opts: [
        { t: "私は毎朝、犬と歩く。近所の人が、私の名前を覚えてくれた。今、私は、この町の一員だと感じる。", ok: true, why: "どの行にも「だれが、どうする」があります。覚えたのは近所の人、感じるのは私です。" },
        { t: "毎朝の犬の散歩の継続。近所の人による名前の記憶。町の一員としての意識の発生。", why: "名詞だけになっていて、だれが何をするのかが見えません。英語の主語と動詞が決まりません。" },
        { t: "私は毎朝、犬と歩く。私は、近所の人の名前を全部覚えた。今、私は、この町の一員だと感じる。", why: "覚えた人が入れかわっています。覚えてくれたのは、近所の人です。" },
        { t: "犬は毎朝、私と歩く。犬は、近所の人の名前を覚えた。今、犬は、この町の一員だと感じる。", why: "主語が全部、犬になっています。もとの文に出てくる気持ちは、私のものです。" } ] } },

    { name: "語数を合わせる", fig: "kakugosu",
      body: [
        "「80〜100 語で」と言われたら、書く前に割り当てを決めます。1 文を 12 語ほどで書くなら、7〜8 文です。",
        "割り当ての例：主張 10 語、理由 15 語、例 40 語、ゆずって返す 20 語、まとめ 10 語。合わせて 95 語です。いちばん多く使うのは例です。",
        "**足りないとき**は、例に「何をして」「どうなったか」を足します。次に、ゆずって返す 2 文か、2 つ目の理由を足します。主張の言い直しや very で増やしても、意見は強くなりません。",
        "**多いとき**は、同じことを 2 度言った文、理由につながらない細部の順に外します。理由や、例の「どうなったか」は残します。",
        "語は、間のあいた所で数えます。It's や don't は 1 語です。ピリオドやコンマは数えません。試験に数え方の指示があれば、それに従います。",
        "図では、同じ段落に文を足していきます。語数だけでなく、足した文が主張を助けているかを読んでください。" ],
      ex: { q: "次の答案は 57 語です。80〜100 語になるように、足す文を紙に書いてから、2 行目から開いて比べなさい。\nI think it is good for high school students to cook dinner sometimes. When we cook, we learn how much work is behind every meal. For example, I made dinner for my family last Sunday. It was hard. Now I always say thank you to my mother. Cooking makes us kinder to the people who feed us.",
        steps: [
          ["書く前に：中身のうすい文をさがす", "It was hard. は 3 語で、どのように大変だったのかが分かりません。"],
          ["It was hard. を替える：It took me two hours to make curry and salad, but my family finished eating in fifteen minutes.", "作るのに 2 時間、食べるのは 15 分。「1 回の食事に、どれだけの手間があるか」という理由に、数で戻っています。18 語です。"],
          ["もう 1 文足す：Then I had to wash all the dishes before I could do my homework.", "食べた後にも仕事があります。これも手間の例です。14 語です。"],
          ["数え直す：57 − 3 ＋ 18 ＋ 14 ＝ 86", "80〜100 語に入りました。"] ],
        a: "I think it is good for high school students to cook dinner sometimes. When we cook, we learn how much work is behind every meal. For example, I made dinner for my family last Sunday. It took me two hours to make curry and salad, but my family finished eating in fifteen minutes. Then I had to wash all the dishes before I could do my homework. Now I always say thank you to my mother. Cooking makes us kinder to the people who feed us.\n点検 1：80〜100 語に入ったか。\n点検 2：足した文が、「どれだけの手間があるか」の例になっているか。" },
      check: { type: "choice", q: "語数が多すぎるので、1 文を外します。外しても意見が弱くならない文はどれですか。\n(1) I think our school should have a small vegetable garden. (2) Students can learn how their food is grown. (3) At my elementary school, a boy who hated carrots grew some and ate them with a smile. (4) I believe that a vegetable garden is a very good idea for our school. (5) After a month in the garden, no student will throw a carrot away without thinking.", to: 7, opts: [
        { t: "(4)", ok: true, why: "(1) を言い直しただけの文です。外しても、理由も例も残ります。" },
        { t: "(2)", why: "理由です。外すと、なぜ畑が要るのかが分からなくなります。" },
        { t: "(3)", why: "例です。自分で育てて、食べ物への気持ちがどう変わったかを見せています。" },
        { t: "(5)", why: "まとめです。畑で学ぶと何が変わるかを言って、主張に戻っています。(1) と同じ言葉のくり返しではありません。" } ] } },

    { name: "段落の見直し",
      body: [
        "1 文を書く単元では、中身、主語と動詞、動詞の後ろ、名詞、つづりの順に見直しました。段落では、その前に、文と文の間を見ます。大きい所から順に、5 回読みます。",
        "**1 回目：答え。**1 文目だけを読み、問いに答えているかを見ます。",
        "**2 回目：支え。**理由の後に「だから（主張）」、例の後に「これは（理由）の例だ」と続けて、意味が通るかを見ます。",
        "**3 回目：つながり。**つなぐ語に丸を付けます。for example の後ろは実例、but の後ろは逆の内容、so の後ろは結果です。",
        "**4 回目：1 文ずつ。**意見やいつものことは現在形、1 回の体験は過去形にします。気持ちの語も見ます。人が感じるなら bored、interested、surprised、感じさせる物なら boring、interesting、surprising です。それから、前の単元の順に 1 文ずつ見ます。",
        "**5 回目：語数。**指定に入っているかを数えます。",
        "例を取りかえれば、その文の文法を直した手間はむだになります。だから、支えを先に見ます。20 分で書くときの割り当ての例は、メモ 5 分、書く 10 分、見直し 5 分です。自分の速さに合わせて変えてください。" ],
      ex: { q: "この単元のまとめです。60〜80 語の段落を紙に書き、5 回見直してから、2 行目から開いて比べなさい。\nSome people say that we should always finish a book once we start it. Do you agree or disagree? Give a reason and an example.",
        steps: [
          ["書く前に：立場を決め、メモを 4 行作る", "主張、理由、例、まとめです。例が思いうかぶほうの立場にします。"],
          ["1 回目　主張：I disagree with this idea.", "賛成なら I agree with this idea. です。どちらでもかまいません。"],
          ["2 回目　支え：無理に読むと本が嫌いになる ← 長い小説に 3 週間かかり、ほかの本を開かなかった", "例の終わりに「どうなったか」があり、理由に戻っているかを見ます。"],
          ["3 回目　つながり：For example、Then", "For example の後ろは実例です。その後は、起きた順に Then で進めています。"],
          ["4 回目　1 文ずつ：boring book ／ spent、gave up、finished", "退屈させるのは本なので boring です。体験は、全部過去形にそろえます。"] ],
        a: "反対の例（78 語）\nI disagree with this idea. If we force ourselves to finish a boring book, we may start to dislike reading itself. For example, last summer I spent three weeks on a long novel that I did not enjoy, and I did not open any other book during that time. Then I gave up and chose a short book about bees. I finished it in one night and wanted another. A book should open a door, not close one.\n賛成の例（75 語）\nI agree with this idea. The best part of a book sometimes comes late. For example, when I was thirteen, I almost stopped reading a novel about a lighthouse because nothing happened in the first hundred pages. My sister told me to keep going. In the last chapter, all those quiet days suddenly had a meaning, and I cried on the train. If we stop in the middle, we may miss a moment like that.\n点検：上の 1〜5 回目を、自分の英文でも 1 つずつ行ったか。" },
      check: { type: "choice", q: "4 回目の見直しで、直すべき文はどれですか。\n(1) I agree that it is good to keep old letters. (2) They tell us what people were thinking at the time. (3) For example, last winter I find a letter from my aunt in a drawer. (4) I was surprised to learn that she once wanted to be a pilot.", to: 8, opts: [
        { t: "(3)", ok: true, why: "last winter とある 1 回の体験なので、find を found にします。" },
        { t: "(1)", why: "正しい文です。今の意見なので、現在形です。" },
        { t: "(2)", why: "正しい文です。いつも言えることは現在形、手紙を書いた当時のことは過去進行形です。" },
        { t: "(4)", why: "正しい文です。驚いたのは「私」という人なので、surprised です。" } ] } }
  ],

  points: [
    ["主張、理由、例、まとめ。主張は最初に、問いの言葉を使って書く。", "意見を聞かれたときに使います。立場は、例を思いつくほうを選びます。まとめに新しい理由は足しません。"],
    ["理由は「なぜなら」で主張に、例は「たとえば」で理由につながる。", "広く言える文が理由、「いつ」「だれが」に答えられる文が例です。どちらかが抜けていないかを、下から上へ読んで確かめます。"],
    ["1 つの段落で支える主張は 1 つ。助けていない文は、正しくても外す。", "2 つ目の理由も、すぐ前の例でなく、最初の主張につなげます。"],
    ["例には、いつ、だれが、何をして、どうなったかを入れる。", "落としやすいのは「どうなったか」です。理由につながらない細部は足しません。"],
    ["That way は方法とできること、Instead は代わりにしたこと、Otherwise はしないと起きること。", "どれも、すぐ前の文を受けます。関係を日本語で言ってから選びます。順に進む話には、付けなくてもかまいません。"],
    ["ゆずって返すときは、認めたその点に答える。", "It is true that … But … の形です。語数に余裕がなければ入れません。別のよい点を言っても、返したことになりません。"],
    ["長い日本語は「だれが、どうした」の行に分け、1 行を 1 文にする。", "自分の作文なら、書けない行は日本語のほうを替えてかまいません。和文英訳では、もとの意味を変えられません。"],
    ["語数は例で合わせる。見直しは、答え、支え、つながり、1 文ずつ、語数の順。", "足りなければ例の中身を足し、多ければ言い直しを外します。主張のくり返しで増やすのはやめます。"]
  ],

  basic: [
    { type: "choice", q: "この段落で、(2) の役目はどれですか。\n(1) I think every classroom should have a plant. (2) Taking care of something together makes a class friendlier. (3) Last year, our class had a small tree, and a boy who hardly ever spoke began to remind us to water it. (4) One small plant can bring a whole class together.", to: 0, opts: [
      { t: "理由", ok: true, why: "「いっしょに世話をすると、クラスの仲がよくなる」と、広く言える形で、(1) のわけを述べています。" },
      { t: "主張", why: "主張は (1) です。(2) は、教室に植物を置くべきだとは言っていません。" },
      { t: "例", why: "いつ、だれの話かが書かれていません。1 つの場合の話は (3) です。" },
      { t: "まとめ", why: "まだ (3) の例が続きます。主張に戻って終えているのは (4) です。" } ] },
    { type: "choice", q: "段落の終わりに置くまとめとして、最もよいものはどれですか。\nI think it is good to write a letter by hand. It shows that you spent time on someone. When I was in the hospital, a friend sent me four pages, and I read them every night. ＿＿", to: 0, opts: [
      { t: "The time in a letter is a gift that the reader can keep.", ok: true, why: "「手紙にかけた時間は、読む人の手元に残る贈り物だ」。理由と例を受けて、主張に戻っています。" },
      { t: "Another good point is that paper is cheaper than a phone.", why: "新しい理由を足しています。まとめは、すでに書いたことに戻る文です。" },
      { t: "I left the hospital in May and went back to school.", why: "例の話の続きです。手紙のよさに戻っていません。" },
      { t: "That is why it is better to send a short e-mail.", why: "主張と逆の結論です。手書きがよいと言ってきたことと合いません。" } ] },
    { type: "digits", q: "主張は I want to learn to play an instrument after I turn sixty. である。(a)〜(c) の役目を選べ。(a) は [ア]、(b) は [イ]、(c) は [ウ] である。\n(a) My neighbor started the violin at sixty-five, and now she cannot wait for her next lesson.\n(b) The violin has four strings and is usually made of wood.\n(c) People who are learning something new look forward to tomorrow.", ans: { "ア": 1, "イ": 2, "ウ": 0 }, to: 1,
      sets: [ { for: ["ア", "イ", "ウ"], rep: true, opts: ["理由", "例", "どちらでもない"] } ],
      traps: [["ア", 0, "近所の人 1 人の話です。「だれが」に答えられるので、例です。"], ["ア", 2, "65 歳で習い始めて、次の練習を待ちきれずにいます。(c) の「明日を楽しみにする」の 1 つの場合です。"], ["イ", 0, "弦の数や材料は、習いたいわけになりません。"], ["イ", 1, "バイオリンについての知識です。新しいことを習った人の話ではありません。"], ["ウ", 1, "「新しいことを習っている人は」と、広く言っています。1 つの場合の話ではありません。"], ["ウ", 2, "「明日を楽しみにする。だから、60 歳を過ぎても習いたい」とつながります。"]],
      after: "主張 → (c) 理由 → (a) 例、の順に並べると段落になります。(b) は本当のことでも、主張を助けていないので外します。" },
    { type: "choice", q: "次の理由の例になっているものはどれですか。\nPeople become more careful with a thing after they repair it themselves.（自分で直した物は、前よりも大切に使う）", to: 1, opts: [
      { t: "Since I fixed a leg of my chair, I have never tipped it back on two legs.", ok: true, why: "いすの脚を直してから、後ろの 2 本の脚だけで立つように傾けることを、一度もしていません。大切に使うようになった 1 つの場合です。" },
      { t: "When a leg of my chair broke, my father bought me a better one.", why: "自分で直していません。新しいいすを買ってもらった話です。" },
      { t: "Since I fixed a leg of my chair, I have repaired two other chairs.", why: "直した話ですが、ほかのいすも直したことを言っています。大切に使うようになったかが分かりません。" },
      { t: "When people fix a thing by themselves, they use it more carefully.", why: "理由を言い直した、同じ広さの文です。1 つの場合になっていません。" } ] },
    { type: "choice", q: "主張を助けていないので、外すほうがよい文はどれですか。\n(1) Our town should plant more trees along the main street. (2) In August, the street is so hot that few people walk there after noon. (3) Trees would give shade to shoppers and to the people who wait for the bus. (4) The bus company changed the color of its buses last year. (5) If walking were pleasant, more people would visit the small shops on the street.", to: 2, opts: [
      { t: "(4)", ok: true, why: "バスの色の話です。(3) の bus から思い出した別の話で、木を植えることを助けていません。" },
      { t: "(2)", why: "今の困ったことです。木が要るわけになっています。" },
      { t: "(3)", why: "木があるとどうなるかを言った、いちばん大事な理由です。" },
      { t: "(5)", why: "歩きやすくなれば、店にも客が来るという、もう 1 つのよい点です。主張を助けています。" } ] },
    { type: "multi", q: "理由は The people who work in small shops know their customers well. です。この理由の例になっているものを、2 つ選びなさい。", to: 3, opts: [
      { t: "The man at the bakery puts two rolls aside for my father, who always comes at six.", ok: true, why: "いつも 6 時に来る客のことを覚えていて、パンを取っておきます。店の人がしたことまで書いてあります。" },
      { t: "When I was sick for a week, the woman at the bookshop asked my sister how I was.", ok: true, why: "1 週間来なかったことに気づいて、たずねています。客をよく知っている 1 つの場合です。" },
      { t: "Small shops are very nice, and a lot of people in our town like them.", why: "nice や a lot of だけで、店の人が何を知っているのかが出ていません。" },
      { t: "The bakery near the station opened thirty years ago and sells twenty kinds of bread.", why: "数があって具体的ですが、店の紹介です。客を知っている話ではありません。" },
      { t: "At a big supermarket, I once waited fifteen minutes to pay for one bottle of water.", why: "大きな店で待たされた話です。小さな店の人が客を知っていることの例になりません。" } ] },
    { type: "order", q: "主張、理由、例、まとめの順の段落になるように並べなさい。例は 2 文あります。", to: 0,
      items: ["Students should pass their old uniforms on to younger students.", "A uniform costs a lot, but we grow out of it in a year or two.", "I grew out of mine last spring, for example, and gave it to a boy in the tennis club.", "He wears it every day, and his parents did not have to buy a new one.", "So if yours is too small for you now, someone else may be waiting for it."],
      why: "主張は should のある文、理由は、制服全体について言った A uniform costs a lot … です。grow out of は「大きくなって着られなくなる」です。mine（私の制服）と for example で例に入り、a boy を He で受けます。終わりの文は、So でここまでを受け、読む人に呼びかけて主張に戻っています。" },
    { type: "choice", q: "[ア] と [イ] に入る語の組はどれですか。\nMy brother does not use an alarm clock. [ア], he leaves his curtain open, and the sun wakes him up. [イ], one dark, rainy morning last week, he slept until ten.", cols: ["ア", "イ"], to: 4,
      opts: [
        { t: ["Instead", "However"], ok: true, why: "目覚ましを使わない代わりに、カーテンを開けておきます。日の光で起きるはずなのに 10 時まで寝たので、後ろは予想と違うことです。" },
        { t: ["Instead", "That way"] }, { t: ["Otherwise", "However"] }, { t: ["Otherwise", "That way"] } ],
      traps: [["ア", "Otherwise", "「そうしなければ」の後ろには、しないと起きることが来ます。カーテンを開けておくのは、実際にしていることです。"], ["イ", "That way", "「そうすれば」の後ろには、その方法でできることが来ます。10 時まで寝てしまったのは、うまくいかなかった話です。"]] },
    { type: "choice", q: "（　）に入るものはどれですか。\nMy grandfather writes the name of each seed on its bag. (　), he would not know what he was planting.", to: 4, opts: [
      { t: "Otherwise", ok: true, why: "「名前を書かなければ、何を植えているか分からなくなる」です。後ろの would not が、実際には起きていないことを示しています。" },
      { t: "That way", why: "「そうすれば」です。名前を書けば、何を植えるかは分かるので、後ろと逆になります。" },
      { t: "Instead", why: "「その代わりに」です。名前を書かないとは言っていないので、代わりにすることが来る所ではありません。" },
      { t: "As a result", why: "「その結果」です。名前を書いた結果、分からなくなるのでは、話が合いません。" } ] },
    { type: "choice", q: "主張は Students should plan our school trip by themselves. です。＿＿ に入る返す文として、最もよいものはどれですか。\nSome people say that students would forget something important, such as the cost. ＿＿", to: 5, opts: [
      { t: "However, a teacher could check the plan before it is decided.", ok: true, why: "「大事なことを忘れる」という点に、「決める前に先生が見ればよい」と答えています。計画を立てるのは生徒のままなので、主張も変わりません。" },
      { t: "However, students know many places that they want to visit.", why: "生徒が計画するよい点ですが、忘れるという心配には答えていません。" },
      { t: "However, the cost of a school trip goes up every year.", why: "費用という語は同じでも、生徒が忘れるかどうかの話ではありません。" },
      { t: "For this reason, teachers should make the plan as before.", why: "相手の考えに従っています。生徒が計画するべきだという主張と逆です。" } ] },
    { type: "choice", q: "「電車で席をゆずったら、おじいさんがうれしそうに孫の話を始め、降りる駅まで退屈しなかった」を短い文に分けて書きました。正しいものはどれですか。", to: 6, opts: [
      { t: "I gave my seat to an old man on the train. He looked happy and began to talk about his grandchildren. The ride was never boring.", ok: true, why: "うれしそうにしたのも、話し始めたのもおじいさんなので、2 文目を He で始めています。「退屈しなかった」は、主語を ride に替えて書いています。" },
      { t: "I gave my seat to an old man on the train. I looked happy and began to talk about my grandchildren. The ride was never boring.", why: "2 文目の主語が I です。孫の話をしたのが、自分になっています。" },
      { t: "I gave my seat to an old man on the train. He looked happy and began to talk about his grandchildren. I was never boring on the ride.", why: "I was never boring は「私は人を退屈させなかった」です。自分の気持ちなら bored にします。" },
      { t: "I gave my seat to an old man on the train. He looks happy and begins to talk about his grandchildren. The ride was never boring.", why: "2 文目だけ現在形になっています。同じ日の 1 回の体験なので、過去形にそろえます。" } ] },
    { type: "num", q: "次の英文は何語ですか。短縮形は 1 語と数えなさい。\nI don't think it's a waste of time, and I'd do it again.", ans: 13, tol: 0, unit: "語", to: 7,
      traps: [[16, "don't、it's、I'd を、2 語ずつに分けて数えています。短縮形は 1 語です。"], [12, "1 語数え落としています。a や I のような 1 文字の語も 1 語です。"]],
      after: "I / don't / think / it's / a / waste / of / time / and / I'd / do / it / again の 13 語です。コンマとピリオドは数えません。" },
    { type: "choice", q: "次の答案を 15 語ほど増やします。足す文として最もよいものはどれですか。\nI agree that it is useful to talk to yourself. When we say something aloud, our thoughts become clear. For example, before my math test last week, I explained one problem to my cat. Talking to yourself is a cheap and simple way to study.", to: 7, opts: [
      { t: "In the middle of the second sentence, I found the mistake that I had been making.", ok: true, why: "例に足りない「どうなったか」です。説明している途中で間違いに気づいたので、「考えがはっきりする」という理由に戻ります。" },
      { t: "As I said before, I really think that talking to yourself is very, very useful.", why: "主張を言い直しただけです。語数は増えても、意見は強くなりません。" },
      { t: "My cat is three years old, and she likes to sleep on my desk every night.", why: "猫についての細部です。考えがはっきりしたかどうかにつながりません。" },
      { t: "However, some students cannot study well when someone near them is talking.", why: "反対の立場の理由です。答えずに置いたままにすると、意見が弱くなります。" } ] },
    { type: "choice", q: "[ア] と [イ] に入る語の組はどれですか。\nThe first room of the museum was [ア], so I walked through it quickly. In the second room, I became so [イ] in the old maps that I forgot to eat lunch.", cols: ["ア", "イ"], to: 8,
      opts: [
        { t: ["boring", "interested"], ok: true, why: "部屋は、人を退屈させる側なので boring です。地図に興味を持ったのは「私」なので interested です。" },
        { t: ["boring", "interesting"] }, { t: ["bored", "interested"] }, { t: ["bored", "interesting"] } ],
      traps: [["ア", "bored", "bored は、人が退屈しているときの語です。部屋は退屈を感じません。"], ["イ", "interesting", "「地図に興味を持った」なら interested in です。interesting は、物や人が「おもしろい」ときに使います。"]] }
  ],

  kyote: [
    { id: "koukan", title: "部活の交換日の作文", min: 10,
      lead: [
        "You are writing an essay for your English class. Your teacher has read your first draft and written four comments. You are now making the essay better, using the comments.",
        "**One Day in Another Club**",
        "At our school, most students join one club and stay in it for three years. I play tennis, and until last fall I had never even opened the door of the music room. I think that our school should have a club exchange day. On that day, every student would join the practice of another club. I have three reasons.",
        "First, we can bring new ideas back to our own club. Last November, two members of the brass band came to our tennis practice. They showed us how they breathe before they start to play. **(1)** ＿＿, many of us now take one slow breath before every serve, and we make fewer mistakes.",
        "**(2)** ＿＿ Our team used to laugh at the newspaper club because its members “just sat all day.” Then one of us spent an afternoon with them and tried to write a headline. It took her two hours to choose six words. Nobody on our team laughs at them now.",
        "**(3)** Third, an exchange day can help students who are not happy where they are. ⓐ Now, they have to leave their club before they can see what the others are really like. ⓑ This is a big step, and many students are afraid to take it. ⓒ The art club has more members than any other club. ⓓ One day as a visitor would let them look first and decide later.",
        "Some people may say that one day is too short to learn anything. **(4)** __I do not think so.__ For these reasons, I hope that our school will choose a day in November and open every door.",
        "**Your teacher's comments**",
        "(1) Did your team change because of the brass band? Add words that show the connection.",
        "(2) This paragraph needs a first sentence. Tell readers your second reason.",
        "(3) One sentence in this paragraph does not help your third reason. Take it out.",
        "(4) You only say “no” here. Answer these people with something from your essay.",
        "**Overall comment:** I enjoyed your stories about real people. Fix these four points, and your reasons will be much easier to follow." ],
      qs: [
        { type: "choice", q: "Based on comment (1), which is the best expression to add at (1)?", to: 4, opts: [
          { t: "Thanks to their visit", ok: true, why: "「来てくれたおかげで」です。吹奏楽部に教わったことが原因で、サーブの前に息をするようになった、というつながりが出ます。" },
          { t: "On the other hand", why: "2 つの物を比べる語です。後ろは、教わったことをまねした話で、比べる相手がありません。" },
          { t: "Before their visit", why: "now（今は）と合いません。来る前からしていたなら、教わって変わったことにもなりません。" },
          { t: "In spite of their visit", why: "「来たのに」と、逆の内容をつなぐ形です。訪問のおかげで変わった話と合いません。" } ] },
        { type: "choice", q: "Based on comment (2), which is the best sentence to add at (2)?", to: 2, opts: [
          { t: "Second, we learn to respect what other clubs do.", ok: true, why: "前は笑っていた新聞部を、もう笑わなくなったという話です。段落全体を、広く言える理由にまとめています。" },
          { t: "Second, we can become better at writing in English.", why: "見出しを書いたのは 1 人だけで、書くのが上手になったとも書かれていません。" },
          { t: "Second, the newspaper club needs more new members.", why: "新聞部の人数の話は、段落に出てきません。" },
          { t: "Second, we can rest from the hard work of our own club.", why: "just sat all day は、よく知らずに笑っていたときの言葉です。6 語を選ぶのに 2 時間かかったので、休みになったとは言えません。" } ] },
        { type: "choice", q: "Based on comment (3), which sentence should you take out of the paragraph?", to: 2, opts: [
          { t: "ⓒ", ok: true, why: "美術部の人数の話です。今の部活が合わない生徒を助ける、という理由につながりません。外すと、ⓑ の「大きな一歩」から ⓓ の「先に見て、後で決める」へ、うまく続きます。" },
          { t: "ⓐ", why: "やめてからでないと、ほかの部を見られないという、今の困ったことです。外すと、ⓑ の This が何を指すかが分からなくなります。" },
          { t: "ⓑ", why: "部をやめるのはこわい、という話です。交換の日が助けになるわけを示しています。" },
          { t: "ⓓ", why: "交換の日が、どう助けになるかを言っています。この段落でいちばん大事な文です。" } ] },
        { type: "choice", q: "Based on comment (4), which is the best sentence to use in place of the underlined one?", to: 5, opts: [
          { t: "However, a single visit from the brass band gave us a habit that we still have today.", ok: true, why: "「1 日では短すぎて何も学べない」という点に、「1 回来てもらっただけで、今も続く習慣ができた」と、作文の中の出来事で答えています。" },
          { t: "However, one day in another club may be too long for busy students.", why: "向きが逆の心配です。1 日で学べるかどうかに答えず、自分の案も弱めています。" },
          { t: "However, most students at our school stay in one club for three years.", why: "作文の初めにあることですが、1 日で何かを学べることを示していません。" },
          { t: "That is why students should practice more in their own clubs.", why: "相手の考えに従っていて、交換の日を作ろうという主張と逆になります。" } ] }
      ] },

    { id: "suzushii", title: "暑い日の地図の報告", min: 10,
      lead: [
        "You are writing a report about a class project for the English page of your school's website. Ms. Owen, an English teacher, has read your first draft and written four comments. You are now making the report better, using her comments.",
        "**(4)** __Our Class Project__",
        "One afternoon last July, a first-year student at our school became sick on her way home. It was 35 degrees, and she had walked in the sun for twenty minutes. There was another road with many trees, but she did not know about it. Our class decided to make a map for people like her.",
        "**(1)** ⓐ We wrote all of these numbers on a large map of the town. ⓑ First, we divided the town into six areas, and each group took one. ⓒ The map showed us that a road with trees can be fifteen degrees cooler than the road next to it. ⓓ Around noon on July 20, every group measured how hot the ground was at twenty places in its area.",
        "**(2)** However, a road with trees is not enough. **①** Older people also need a place to sit down. **②** We visited eleven shops and asked the owners to put a chair outside. **③** One was that the chairs might be stolen. The other was that people might leave trash around them. **④** After we promised to clean up and carry the chairs inside every evening, nine of the owners agreed.",
        "We finished our map in August. The town office printed it, and it has already changed the way people walk. **(3)** __For example, it is printed in six colors on strong paper.__ We hope that our map will help you, too. You can get one at the school gate.",
        "**Ms. Owen's comments**",
        "(1) I could not follow your steps because the sentences are in the wrong order. Put them in the right order.",
        "(2) “One” and “the other” come too suddenly in this paragraph. Add this sentence: “Most of them said no, for two reasons.”",
        "(3) This example does not support the sentence before it. Use a better one.",
        "(4) Now go back to your title. It does not tell readers what the report is about.",
        "**Overall comment:** What a useful project! I want to use your map myself." ],
      qs: [
        { type: "choice", q: "Based on comment (1), which is the right order of the four sentences?", to: 4, opts: [
          { t: "ⓑ → ⓓ → ⓐ → ⓒ", ok: true, why: "町を 6 つに分け（ⓑ）、受け持ちの its area で測り（ⓓ）、these numbers を地図に書き（ⓐ）、できた The map から分かったこと（ⓒ）へ進みます。" },
          { t: "ⓑ → ⓐ → ⓓ → ⓒ", why: "ⓐ の these numbers が受ける数が、まだ出ていません。測る ⓓ が先です。" },
          { t: "ⓓ → ⓑ → ⓐ → ⓒ", why: "ⓓ の its area（その班の受け持ち）は、町を分けた後でないと決まりません。ⓑ の First とも合いません。" },
          { t: "ⓑ → ⓓ → ⓒ → ⓐ", why: "ⓒ は、数を書いた地図を見て分かったことです。地図に数を書く ⓐ が先です。" } ] },
        { type: "choice", q: "Based on comment (2), which is the best place to add the new sentence?", to: 4, opts: [
          { t: "③", ok: true, why: "them は、すぐ前の the owners です。two reasons の後ろに、One と The other が続きます。" },
          { t: "①", why: "まだ、だれにも何も頼んでいません。them と said no の中身がありません。" },
          { t: "②", why: "すぐ前にいるのは Older people です。お年寄りが断ったことになり、後ろの We visited ともつながりません。" },
          { t: "④", why: "2 つの理由を言い終えた後です。One と The other が、急に出てくるままになります。" } ] },
        { type: "choice", q: "Based on comment (3), which is the best sentence to replace the underlined example?", to: 1, opts: [
          { t: "For example, an old man told us that he now takes the road with trees when he goes to the hospital.", ok: true, why: "すぐ前の文は「人の歩き方が変わった」です。now takes が、地図ができて道を替えたことを示しています。" },
          { t: "For example, the town office has put two thousand copies of our map in the station.", why: "地図がたくさん置かれた話です。人の歩き方が変わったかどうかは、分かりません。" },
          { t: "For example, we walked around the town many times to make the map for the students.", why: "歩いたのは、作った生徒です。地図を使った人の変化ではありません。" },
          { t: "For example, many people say that summer in our town is hotter than it used to be.", why: "地図が役に立つ背景ですが、地図が何を変えたかの例ではありません。" } ] },
        { type: "choice", q: "Based on comment (4), which is the best new title for the whole report?", to: 2, opts: [
          { t: "A Map for Walking on Hot Days", ok: true, why: "きっかけ、道の温度、いす、地図の使われ方の全部が、「暑い日に歩くための地図」に入ります。" },
          { t: "How Hot Is the Ground in Our Town at Noon?", why: "道の温度を測った、1 つの段落だけの題です。" },
          { t: "Nine Kind Shops and the Chairs in Front of Them", why: "いすを頼んだ、1 つの段落だけの題です。" },
          { t: "Our Town Needs More Trees along Its Roads", why: "木を増やそうとは、報告のどこにも書かれていません。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、直す文を選びました。二次では、理由も例も自分で作って書きます。京大では、このサイトで調べた 20 年分のうち、2016〜2019 年度と 2023〜2026 年度の 8 年に、自分で考えて英語を書く問がありました。4 年は 80〜100 語ほどの文章、4 年は会話の空所です。会話の空所では、前の問いに答えることに加えて、**空所の後の言葉につながる**ことが要ります。先に、後の言葉を読みます。下の小問で、会話、理由の決め方、並べ方、直す順を練習します。その後の題は、答案らんに自分の英文を書いてから、答案例と確認表で比べてください。「覚えられない名前」と「五時の音楽」は会話の空所、残りは自分で組み立てる文章です。「箱の中の店番」では、相手の知っている言葉だけで、順を追って説明します。「多数決か、話し合いか」では、2 つの主張から 1 つを選び、選ばなかったほうの言い分にも触れます。「人の悩み、自分の悩み」では、「なぜか」の答えを、自分の体験で支えます。「おばあさんとの土曜日」では、3 つの案から 1 つを選び、その案の困る点をどう直すかまで書きます。",
    ids: ["k-namae", "k-chime", "k-taikutsu", "k-hako", "k-henji", "k-kimekata", "k-nayami"],
    bridge: [
      { type: "choice", q: "(1) に入る発言として、前にも後ろにもつながるものはどれですか。（class diary 学級日誌）\nSho: Today it's my turn to write the class diary. We take turns, and our teacher reads it every day.\nLucy: That sounds like a lot of work. Do you think it's useful?\nSho: ( 1 )\nLucy: I see. So even quiet students can tell the teacher something.", to: 0, opts: [
        { t: "Yes, I do. Some of us find it hard to speak in class, but we can write what we think.", ok: true, why: "useful かという問いに答え、「話すのが苦手でも、書けば伝えられる」と理由を言っています。だから Lucy は「静かな生徒でも先生に伝えられる」と受けられます。" },
        { t: "Yes, I do. We write the date, the weather, and the names of students who are absent.", why: "役に立つと答えていますが、続きは書くことの説明です。Lucy の quiet students につながりません。" },
        { t: "No, I don't. Our teacher is so busy that she sometimes forgets to read it.", why: "先生が読まないこともあるなら、Lucy の「先生に伝えられる」と合いません。" },
        { t: "It takes about fifteen minutes. I usually write it after I finish cleaning the room.", why: "かかる時間の答えです。役に立つと思うかを聞かれています。" } ] },
      { type: "choice", q: "会話の続きです。(2) に入る発言として、前にも後ろにもつながるものはどれですか。\nLucy: But why do you use a notebook? You could send your teacher a message by phone.\nSho: ( 2 )\nLucy: Oh, so it's for your classmates, too. Can I read some of the old pages?", to: 5, opts: [
        { t: "That's true, but only our teacher would see it then. Anyone in the class can open the notebook and read it.", ok: true, why: "電話でもできると認めてから、「それでは先生しか見られない。ノートなら、クラスのだれでも読める」と返しています。Lucy の「同級生のためでもある」につながります。" },
        { t: "That's true, and it would be faster. I'll ask our teacher if we can stop using the notebook.", why: "ノートをやめる話になり、「古いページを読んでもいいか」と続きません。" },
        { t: "That's true, but our teacher wants us to practice writing by hand. She checks our spelling, too.", why: "ノートを使う理由にはなっています。しかし、同級生の役に立つ話が出てこないので、Lucy の so it's for your classmates, too が急になります。" },
        { t: "That's true, but some students leave their phones at home. They have to go home and get them.", why: "電話だけでは困るという話です。日誌が同級生のためにもなるとは言っていません。" } ] },
      { type: "choice", q: "次の問いに、賛成の立場で書く。＿＿ に入る理由として、主張にも例にもつながるものはどれですか。\nSome people say that it is good to keep things that we no longer use. Do you agree or disagree?\n主張：I agree with this idea.\n理由：＿＿\n例：Last winter, my sister found a train ticket in our grandfather's old jacket. When our grandmother saw it, she told us about a trip that they had taken fifty years before.", to: 1, opts: [
        { t: "Old things help us remember people and days that we have forgotten.", ok: true, why: "上へは「だから、取っておくのはよい」とつながります。下へは、切符を見て祖母が旅行を思い出した話が、例になっています。" },
        { t: "Old things are often stronger than the new ones in the shops.", why: "主張の理由にはなります。しかし、例は旅行を思い出した話で、上着の丈夫さは出てきません。" },
        { t: "We can save money if we wear old clothes a little longer.", why: "着て使うなら「もう使わない物」ではありません。例にも、お金の話は出てきません。" },
        { t: "Our family has kept many of our grandfather's clothes.", why: "この家族だけの事実です。なぜよいのかを、広く言える形で述べていません。" } ] },
      { type: "order", q: "「道に迷ったとき、電話を見るより人に聞くほうがよいか」という問いに答える段落です。主張、理由、例（2 文）、ゆずって返す（2 文）の順になるように並べなさい。", to: 5,
        items: ["When I am lost, I think it is better to ask someone than to look at my phone.", "A person can tell us something that we did not ask about.", "In Nara last fall, for example, a woman showed me the way to a temple and added that its gate would close in twenty minutes.", "I ran, and I got there just in time.", "It is true that a phone shows us the shortest way in a second.", "But mine would not have told me to run."],
        why: "「聞いていないことまで教えてくれる」という広い理由の後に、寺の門の例が来ます。I ran は、門が閉まると聞いたからです。It is true that … で電話のよさを認め、mine（私の電話）で受けて返します。to run は、例の I ran に戻っています。" },
      { type: "choice", q: "「使わない物を取っておくのはよいか」という問いに、反対の立場で書いた答案です。最初に直す所はどれですか。\n(1) I disagree with this idea. (2) When we keep too many things, we cannot find what we need. (3) For example, my sister bought three pairs of shoes last month. (4) A room with fewer things makes every morning easier.", to: 8, opts: [
        { t: "(3) を、物が多くて、要る物が見つからなかった体験に替える。", ok: true, why: "靴を買った話は、「要る物が見つからない」という理由の例になっていません。文法に誤りがなくても、2 回目の「支え」の見直しで直します。" },
        { t: "(1) を、賛成とも反対とも取れる、やわらかい言い方に替える。", why: "(1) は、問いにはっきり答えています。立場がぼやけると、後の文が何を支えるのか分からなくなります。" },
        { t: "(3) の bought を、(2) と時をそろえるために buys に直す。", why: "last month とある 1 回の出来事なので、過去形で正しい文です。理由は現在形、体験は過去形です。" },
        { t: "(4) の前に However, を入れて、前の文とつながるようにする。", why: "(4) は、物を減らすよさを言ったまとめです。(1) や (2) と逆の内容ではありません。" } ] }
    ]
  },

  miss: [
    ["体験だけを書いて、理由を書かない", "体験の前に「なぜよいのか」を、広く言える 1 文で書きます。体験は、その文の例にします。", 1],
    ["主張を言いかえただけの文を、理由だと思う", "「なぜ」ともう一度聞いてみます。It is good because it is important. では、まだ答えていません。", 1],
    ["例が、前の文から思い出しただけの話になる", "例の後に「これは（理由）の例だ」と続けて読みます。つながらなければ、例を取りかえます。", 2],
    ["例に「どうなったか」がない", "何をしたかで終えずに、その後に何が変わったかを 1 文足します。理由の言葉に戻る所です。", 3],
    ["つなぐ語を、文の先頭に毎回付ける", "逆の内容、例、結果など、関係を見せたい所だけにします。前後の関係を日本語で言えなければ、外します。", 4],
    ["反対の考えを出したまま、答えない", "譲ったら、必ず同じ点に答えます。答えられない反対意見は、出さないほうを選びます。", 5],
    ["語数を、主張のくり返しや very で増やす", "例に「何をして」「どうなったか」を足します。次に、ゆずって返す 2 文か、2 つ目の理由です。", 7],
    ["文法から見直して、例のずれに気づかない", "先に、答え、支え、つながりを見ます。a や s は、その後で直します。", 8]
  ]
});
}
