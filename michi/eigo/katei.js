/* 英語 仮定法（助動詞の過去形を含む）。英文、設問、解説、図はすべて自作。語法の確かめと答えは review/michi-eigo-katei.md */
{
const { make, seg, dot, txt } = FIGS.kit;
const arrow = (x, a, b, col) => { seg(x, a, b, col, 2.5); const t = Math.atan2(b[1] - a[1], b[0] - a[0]); for (const k of [-.5, .5]) seg(x, b, [b[0] - 9 * Math.cos(t + k), b[1] - 9 * Math.sin(t + k)], col, 2.5); };

/* 図 1：いつのことか（過去・今）と、どんな話か（本当・離れた話）の 4 つの場所。昔へ 1 つ、現実から 1 つで、know の形がずれる */
FIGS.kateizure = host => {
  const P = 6, G = 24, H = 62, TOP = 8, LOW = 112, VERB = ["know", "knew", "had known"], MAIN = ["can go", "could go", "could have gone"], step = (t, r) => 1 - t + r;
  const SAY = [
    ["I didn't know the way, so I couldn't go alone.（道を知らなかったので、1 人では行けなかった。過去の本当のこと。昔へ 1 つずらす）", "If I had known the way, I could have gone alone.（道を知っていたら、1 人で行けたのに。過去のことを、現実から離れて言う。2 つずらす）"],
    ["I don't know the way, so I can't go alone.（道を知らないので、1 人では行けない。今の本当のこと。ずらさない）", "If I knew the way, I could go alone.（道を知っていれば、1 人で行けるのに。今のことを、現実から離れて言う。1 つずらす）"]];
  return make(host, { id: "kateizure", label: "今と過去、本当のことと現実から離れた話を組み合わせた 4 つの場所。場所ごとに know の形が変わる", h: 246, state: { t: 1, r: 0 },
    controls: [{ type: "choice", id: "t", label: "いつのことか", options: [[0, "過去のこと"], [1, "今のこと"]] }, { type: "choice", id: "r", label: "どんな話か", options: [[0, "本当のこと"], [1, "離れた話"]] }],
    draw(x, w, h, st, c) {
      const cw = (w - 2 * P - G) / 2, X = t => P + t * (cw + G), Y = r => r ? TOP : LOW, mid = t => X(t) + cw / 2;
      for (const t of [0, 1]) for (const r of [0, 1]) {
        const on = t === st.t && r === st.r, n = step(t, r); x.fillStyle = on ? c.redfill : c.fill; x.fillRect(X(t), Y(r), cw, H); x.strokeStyle = on ? c.red : c.line; x.lineWidth = on ? 2.5 : 1; x.strokeRect(X(t), Y(r), cw, H);
        txt(x, (t ? "今の" : "過去の") + (r ? "、離れた話" : "、本当のこと"), [X(t) + 8, Y(r) + 13], c.sub, { s: 12 }); txt(x, VERB[n], [X(t) + 8, Y(r) + 32], on ? c.red : c.ink, { b: 1, s: 16 }); txt(x, MAIN[n], [X(t) + 8, Y(r) + 50], c.ink, { s: 13 }); }
      if (!st.t) { arrow(x, [X(1) - 1, LOW + H / 2], [X(0) + cw + 4, LOW + H / 2], c.red); txt(x, "昔へ 1 つ", [w / 2, LOW + H + 13], c.red, { a: "center", b: 1, s: 13 }); }
      if (st.r) { arrow(x, [mid(st.t), LOW - 2], [mid(st.t), TOP + H + 5], c.red); txt(x, "現実から 1 つ", [mid(st.t) + (st.t ? -10 : 10), (TOP + H + LOW) / 2 + 1], c.red, { a: st.t ? "right" : "left", b: 1, s: 13 }); }
      const n = step(st.t, st.r), y = 212, ww = Math.min(130, (w - 2 * P) / 3), x0 = w / 2 - ww * 1.5; seg(x, [x0 + ww / 2, y], [x0 + ww * 2.5, y], c.line, 2);
      VERB.forEach((v, i) => { const q = [x0 + ww * (i + .5), y]; dot(x, q, i === n ? 8 : 5, i === n ? c.red : c.sub, c.paper); txt(x, v, [q[0], y + 20], i === n ? c.red : c.sub, { a: "center", b: i === n, s: 13 }); });
    },
    read: st => SAY[st.t][st.r] });
};
FIG_TASKS.kateizure = ["「今のこと」のまま「本当のこと」と「離れた話」を切りかえ、know の形がどう変わるかを見る", "knew になる場所を 2 つ見つけ、文のほかの部分のどこで見分けられるかを考える"];

/* 図 2：if の節と主節の時を、別々に選ぶ */
FIGS.kateimazeru = host => {
  const P = 10, A = { p: ["If I had bought a car last year,", "去年、車を買っていれば、", "if の節は過去のことで 2 つ"], n: ["If I had a car,", "車があれば、", "if の節は今もそうなので 1 つ"] }, B = { p: ["I would have driven you home last night.", "昨夜、家まで車で送ったのに。", "主節は過去のことで 2 つずらす"], n: ["I would drive to work every day.", "毎日、車で仕事に行くのに。", "主節は今のことで 1 つずらす"] };
  return make(host, { id: "kateimazeru", label: "去年、昨夜、今を並べた時の線。if の節の時と、主節の時を、別々に選べる", h: 206, state: { a: "p", b: "n" },
    controls: [{ type: "choice", id: "a", label: "if の節の時", options: [["p", "もし去年"], ["n", "もし今"]] }, { type: "choice", id: "b", label: "主節の時", options: [["p", "昨夜は"], ["n", "ふだんは"]] }],
    draw(x, w, h, st, c) {
      const X = k => P + k * (w - 2 * P), T = { last: .1, night: .6, now: .84 }, Y = 178, ya = 48, yb = 122, bx = st.b === "p" ? X(T.night) : X(T.now), ax = st.a === "p" ? X(T.last) : bx;
      seg(x, [P, Y], [w - P, Y], c.ink, 2); for (const [k, s] of [["last", "去年"], ["night", "昨夜"], ["now", "今"]]) { seg(x, [X(T[k]), Y - 5], [X(T[k]), Y + 5], c.ink, 1.5); txt(x, s, [X(T[k]), Y + 17], k === "now" ? c.ink : c.sub, { a: "center", s: 13, b: k === "now" }); }
      const band = (a, b, y, fill, col) => { x.fillStyle = fill; x.fillRect(X(a), y - 9, X(b) - X(a), 18); x.strokeStyle = col; x.lineWidth = 1.5; x.strokeRect(X(a), y - 9, X(b) - X(a), 18); };
      txt(x, A[st.a][0], [P, 18], c.noki, { b: 1, s: 14 }); if (st.a === "n") band(.02, 1, ya, c.fill, c.noki);
      arrow(x, st.a === "p" ? [ax + 10, ya + 6] : [ax, ya + 11], [bx - (st.a === "p" ? 9 : 0), yb - 14], c.sub); if (st.a === "p") dot(x, [ax, ya], 9, c.noki, c.paper);
      if (st.b === "n") band(.7, .98, yb, c.redfill, c.red); else dot(x, [bx, yb], 9, c.red, c.paper);
      txt(x, B[st.b][0], [w - P, 148], c.red, { a: "right", b: 1, s: w < 340 ? 13 : 14 });
    },
    read: st => `${A[st.a][0]} ${B[st.b][0]}（${A[st.a][1]}${B[st.b][1]}${A[st.a][2]}、${B[st.b][2]}）` });
};
FIG_TASKS.kateimazeru = ["if の節の時だけを切りかえ、主節の形がそのまま変わらないことを確かめる", "主節の時だけを切りかえ、would の後ろがどう変わるかを見る"];

MICHI.add({
  sub: "eigo", id: "katei", name: "仮定法", course: "英文法", order: 80, need: ["bunkei", "jisei", "jodoushi"],
  goal: "動詞の形を 1 つ昔へずらして現実から離れた話を作り、if がない文でも仮定に気づいて訳せるようになる。",

  lesson: [
    { name: "今の現実から離れて話す",
      body: [
        "友達に「傘を貸して」と頼まれました。でも、あなたも傘を持っていません。こういうときは If I had an umbrella, I would lend it to you.（傘を持っていれば、貸すのに）と言います。",
        "今の話なのに、have が過去形の had になっています。will も、過去の形の would になっています。「昔、傘を持っていた」という意味はありません。本当のことは「今、傘を持っていない」です。",
        "英語では、**動詞の形を 1 つ昔へずらすと、現実から離れた話をしている合図になります。**今から昔へ離れるときの形を借りて、現実から離れるのです。この単元に出てくる仮定の形の多くは、この考えで説明できます。",
        "事実と違うことや、起こりそうもないことを仮に考えて話すときの、動詞の形を**仮定法**といいます。if の節に過去形を使う上の形は**仮定法過去**と呼びます。名前に「過去」とありますが、中身は今のことです。",
        "形は「If＋主語＋過去形 …, 主語＋would＋動詞のもとの形 ….」です。文の中心になる主節でも、will を would にずらします。if の節を後ろに置いて、I would lend you an umbrella if I had one. と言っても、意味は同じです。",
        "be 動詞は、主語が I や he や it でも **were** にします。If I were taller, I could reach the shelf.（もっと背が高ければ、棚に手が届くのに）です。話し言葉では was もよく使われますが、書くときは were にしておけば確かです。この単元の問でも were を使います。",
        "読むときは、本当のことに戻します。If I knew the answer, I would tell you.（答えを知っていれば、教えるのに）なら、本当は「答えを知らないので、教えられない」です。肯定と否定が、本当のこととは逆になります。" ],
      ex: { q: "「お金が足りないので、あの自転車は買わない」という本当のことを、「お金が足りていれば、あの自転車を買うのに」という仮定の文にしなさい。",
        steps: [
          ["I don't have enough money, so I won't buy that bike.", "先に、本当のことを英文にします。今のことなので、現在形の don't have と、will not を縮めた won't を使います。"],
          ["If I had enough money,", "don't have を逆の have にして、1 つ昔へずらします。have は had になります。"],
          ["I would buy that bike.", "won't を逆の will にして、would にずらします。後ろの buy はもとの形のままです。"] ],
        a: "If I had enough money, I would buy that bike." },
      check: { type: "choice", q: "If Ken lived near the school, he would walk there. から分かる、本当のことはどれですか。", to: 0, opts: [
        { t: "ケンは今、学校の近くに住んでいない。", ok: true, why: "lived は、今のことを現実から離れて言うために、live を 1 つずらした形です。本当のことはその逆なので、近くに住んでいません。" },
        { t: "ケンは昔、学校の近くに住んでいた。", why: "lived を、昔のことを表す過去形と読んでいます。主節に would があるので、今の現実から離れた話です。" },
        { t: "ケンは今、学校まで歩いて通っている。", why: "would walk は、もし近くに住んでいたらという話の中のことです。実際には歩いていません。" },
        { t: "ケンは、もうすぐ学校の近くへ引っ越す。", why: "これからの予定は書かれていません。「近くに住んでいたら」と仮に考えているだけです。" } ] } },

    { name: "would、could、might を選び、ただの if と見分ける",
      body: [
        "will、can、may のような助動詞にも、1 つ昔へずらした形があります。will は would、can は could、may は might です。",
        "仮定の文の主節では、この 3 つを意味で使い分けます。If I had a car, I would drive to the sea.（車があれば、海まで運転していくのに）は「〜するのに、〜だろう」、I could drive to the sea. は「運転していけるのに」、I might drive to the sea. は「運転していくかもしれない」です。",
        "if の節の中には、ふつう would を置きません。If I would have a car とはせず、If I had a car とします。could は、can をずらした形として if の節にも入ります。If I could swim, I would go with you.（泳げれば、いっしょに行くのに）です。",
        "if があれば、いつも形をずらすわけではありません。If it rains tomorrow, I will stay home.（明日雨が降ったら、家にいる）では、雨は本当に降るかもしれません。現実の中の話なので、時制の単元で習ったとおり、if の節は現在形、主節は will です。",
        "これからのことをどちらの形で言うかは、話し手の見方で決まります。If I win tomorrow, I will call you. は「勝つかもしれない」と思っている言い方です。If I won a million dollars, I would buy an island.（100 万ドル当たったら、島を買うだろう）は「当たるとは思っていない」という言い方です。",
        "if の後ろが過去形でも、本当の過去を言う文があります。When I was a child, if it rained, we played inside.（子どものころ、雨が降れば家の中で遊んだ）です。主節は played で、would も could も might もありません。昔、実際にくり返していたことです。",
        "見分けるときは、**主節の動詞**を見ます。would、could、might があって、昔の話をしているのでなければ、仮定法だと考えます。" ],
      ex: { q: "正しいほうを選びなさい。 (1)（駅の係の人が、傘をなくした人に）If we (find / found) your umbrella, we will call you. (2) If I (am / were) you, I would call her right now.",
        steps: [
          ["(1) 主節は will call なので find", "傘は、本当に見つかるかもしれません。現実の中の話なので、形をずらさず、if の節は現在形にします。"],
          ["(2) 主節は would call なので were", "「私があなたなら」は、実際にはありえないことです。am を were にずらします。人にすすめるときの決まった言い方です。"] ],
        a: "(1) find「傘が見つかったら、お電話します」　(2) were「私があなたなら、今すぐ彼女に電話するよ」" },
      check: { type: "word", q: "「この部屋のかぎを持っていれば、開けてあげるのに」 （　）に have を正しい形にして、1 語で入れなさい。 If I (　) the key to this room, I would open it for you.", ans: ["had"], to: 1,
        traps: [["have", "have だと、かぎを持っているかもしれないという話になり、主節の would と合いません。今持っていないので、1 つ昔へずらします。"], ["has", "主語は I です。また、持っていないことを仮に考えているので、過去形にずらします。"], ["would have", "if の節の中には、ふつう would を置きません。1 語の過去形にします。"], ["have had", "have had は、過去から今までの継続や経験を表す現在完了です。ここでは、have を 1 つ昔へずらすだけです。"], ["had had", "had had は 2 つずらした形で、過去のことを仮に考えるときに使います。次の節で学びます。"]],
        after: "主節に would があり、本当はかぎを持っていません。今のことを現実から離れて言うので、have を 1 つ昔へずらした had にします。" } },

    { name: "過去の「もし」は、もう 1 つ昔へ",
      body: [
        "昨日のバスケットボールの試合で、最後のシュートが外れて、1 点差で負けました。「あのシュートを決めていれば、勝っていたのに」は、If I had made that shot, we would have won. と言います。",
        "本当のことは I didn't make that shot, so we didn't win. です。過去のことなので、動詞は過去形で、すでに 1 つ昔へずれています。そこから現実を離れるために、さらに 1 つずらします。過去形より 1 つ昔の形は、時制の単元で習った「had＋過去分詞」です。",
        "主節の would の後ろには、動詞のもとの形しか置けません。そこで、have＋過去分詞を置いて、過去のことだと示します。win は would have won になります。",
        "if の節に had＋過去分詞、主節に would have＋過去分詞を使うこの形を、**仮定法過去完了**といいます。過去の事実と違うことを、仮に考えて話すときに使います。",
        "主節の助動詞は、ここでも 3 つを使い分けます。would have＋過去分詞は「〜していただろう」、could have＋過去分詞は「〜できただろう」、might have＋過去分詞は「〜していたかもしれない」です。",
        "訳すときの文の終わり方にも、使い分けがあります。勝てなかったことが惜しいなら「勝っていただろうに」「勝っていたのに」と言えます。If I had not set the alarm, I would have missed the train. では、乗り遅れずに済んでいます。「目覚ましをかけていなかったら、電車に乗り遅れていただろう」と訳し、「のに」や「だろうに」は付けません。" ],
      fig: "kateizure",
      ex: { q: "「彼女の住所を知らなかったので、手紙を送れなかった」という本当のことを、「彼女の住所を知っていたら、手紙を送れたのに」という仮定の文にしなさい。",
        steps: [
          ["I didn't know her address, so I couldn't send her a letter.", "本当のことを先に英文にします。過去のことです。"],
          ["If I had known her address,", "didn't know を逆の「知っていた」にします。過去から現実を離れるので、knew をもう 1 つ昔へずらして had known にします。"],
          ["I could have sent her a letter.", "「送れた」なので could を使います。過去のことなので、後ろは have＋過去分詞の have sent です。"] ],
        a: "If I had known her address, I could have sent her a letter." },
      check: { type: "choice", q: "「昨日、もっと早く目が覚めていたら、朝食を食べられたのに」 （　）に入る語句はどれですか。 If I had woken up earlier yesterday, I (　) breakfast.", to: 2, opts: [
        { t: "could have eaten", ok: true, why: "昨日の朝食のことなので、could の後ろを have＋過去分詞にします。「〜できたのに」という意味になります。" },
        { t: "could eat", why: "今のことを仮に考える形です。昨日の朝食の話なので、時が合いません。" },
        { t: "can have eaten", why: "can のままでは、現実から離れた話になりません。could にずらします。" },
        { t: "had eaten", why: "had＋過去分詞は、if の節の中で使う形です。主節には would、could、might が要ります。" } ] } },

    { name: "if の節と主節で、時が違うとき",
      body: [
        "「昨夜もっと寝ていれば、今こんなに眠くないのに」は、If I had slept more last night, I would not be so sleepy now. と言います。",
        "if の節は昨夜のことなので、2 つずらして had slept にします。主節は今のことなので、1 つずらして would not be にします。前の節で習った形と、最初の節で習った形が、1 つの文に入っています。",
        "**if の節と主節は、それぞれ「いつのことか」を考えて、別々に形を決めます。**今のことや、いつもそうであることなら 1 つずらします。過去のことなら 2 つずらします。片方が had＋過去分詞でも、もう片方が would have＋過去分詞になるとは限りません。",
        "逆の組み合わせもあります。If I spoke Spanish, I would have taken that job last year.（スペイン語が話せるなら、去年、あの仕事を引き受けていただろうに）です。話せないことは今も続いているので spoke、引き受けなかったのは去年のことなので would have taken です。",
        "now、today、still（今も）、last night、then（そのとき）のような語は、どちらの時かを教えてくれます。日本語の「今ごろは」「今も」も同じです。時を表す語がないときは、前後の話から決めます。" ],
      fig: "kateimazeru",
      ex: { q: "（　）の動詞を正しい形にしなさい。「先週、腕を骨折していなければ、今日の試合に出られるのに」 If I (not break) my arm last week, I (can play) in today's game.",
        steps: [
          ["If I had not broken my arm last week,", "骨折したのは先週のことです。過去のことを仮に考えるので、had＋過去分詞にします。not は had の後ろに置きます。"],
          ["I could play in today's game.", "試合は今日のことです。1 つだけずらして could にし、後ろはもとの形にします。"] ],
        a: "If I had not broken my arm last week, I could play in today's game." },
      check: { type: "choice", q: "「今朝、上着を持ってきていれば、今こんなに寒くないのに」 （　）に入る語句はどれですか。 If I had brought my jacket this morning, I (　) so cold now.", to: 3, opts: [
        { t: "would not be", ok: true, why: "寒いのは今（now）のことです。主節は 1 つだけずらして、would の後ろを be にします。" },
        { t: "would not have been", why: "if の節の had brought につられた形です。これは過去の寒さの話になり、now と合いません。" },
        { t: "will not be", why: "上着は持ってきていません。現実と違う話なので、will を would にずらします。" },
        { t: "was not", why: "主節に would がなく、「寒くなかった」という過去の事実になります。今は寒いのです。" } ] } },

    { name: "これからのことを仮に考える were to と should",
      body: [
        "これからのことも、現実から離れて考えることができます。前に見た If I won a million dollars, … のように、過去形にずらすのが基本です。このほかに、were to と should を使う形があります。",
        "If this bridge were to close, the town would lose half of its visitors.（もし仮に、この橋が通れなくなるようなことがあれば、町は客の半分を失うだろう）と言います。「if＋主語＋**were to**＋動詞のもとの形」は、これからのことを話の上でだけ仮に置いてみる言い方です。主節には would、could、might を使います。",
        "be 動詞＋to には「これから〜することになっている」という使い方があります。We are to meet at six.（6 時に会うことになっている）です。この be を were にずらして、「仮に、これから〜することになったら」としたのが were to です。",
        "If you should have any trouble, call me at once.（万一困ったことがあったら、すぐ電話して）と言います。「if＋主語＋**should**＋動詞のもとの形」は、「たぶんないと思うが、もしかして」と、起こる見込みを低く見る言い方です。この should には「〜すべきだ」という意味はありません。",
        "should は、起こることもあると思って使います。そのため、主節には will や can、「〜して」と頼む形（命令文）をよく使います。were to のほうは、主節の助動詞もずらします。",
        "訳すときは、were to を「仮に〜するようなことがあれば」、should を「万一〜なら」とすると、違いが出ます。should は、店や案内所の掲示で「何かありましたら」の意味でもよく使います。" ],
      ex: { q: "日本語にしなさい。 (1) If you should lose this card, please let us know at once. (2) If the village were to lose its only school, many young families would move away.",
        steps: [
          ["(1) should ＋ please let us know", "主節は、相手に頼む形です。カードをなくすことは、あまりないが、あるかもしれないと見ています。「万一〜なら」とします。"],
          ["(2) were to ＋ would move away", "主節は would です。学校がなくなったと仮に考えて、どうなるかを述べています。「仮に〜するようなことがあれば、…だろう」とします。"] ],
        a: "(1) 万一このカードをなくされたら、すぐにお知らせください。　(2) 仮に、その村がただ 1 つの学校を失うようなことがあれば、若い家族の多くは、よそへ引っ越してしまうだろう。" },
      check: { type: "choice", q: "「仮に、その川が干上がるようなことがあれば、魚はどうなるだろうか」 （　）に入る語句はどれですか。 If the river (　) dry up, what would happen to the fish?", to: 4, opts: [
        { t: "were to", ok: true, why: "これからのことを、話の上で仮に置いています。were to の後ろは、動詞のもとの形の dry です。" },
        { t: "were", why: "to がありません。were の後ろに、もとの形の dry を直接置くことはできません。" },
        { t: "will", why: "条件を表す if の節の中では、これからのことでも、ふつう will を使いません。主節が would なので、形もずらします。" },
        { t: "would", why: "would を置くのは主節のほうです。if の節の中には、ふつう置きません。" } ] } },

    { name: "かなわない願いの I wish と、「まるで〜」の as if",
      body: [
        "「もっと時間があればいいのに」は、I wish I had more time. と言います。**wish** は、かなわないことや、今の様子と違うことを「〜ならいいのに」と願う動詞です。後ろの節は現実と違うので、have を had にずらします。本当は、時間がありません。",
        "ずらす数の決め方は、if の節と同じです。今のことなら 1 つなので I wish I had more time.、過去のことなら 2 つなので I wish I had brought my camera.（カメラを持ってくればよかった）です。can や will も could や would にずらします。I wish I could stay longer.（もっと長くいられたらいいのに）、I wish it would stop raining.（雨がやんでくれたらいいのに）です。",
        "かなう見込みがある願いには **hope** を使い、形をずらしません。I hope it stops raining soon.（雨が早くやむといいな）です。I wish より強く願うときは、If only I had more time!（ああ、もっと時間があれば）とも言います。",
        "He talks as if he knew everything. は「彼はまるで何でも知っているかのように話す」です。**as if** は「まるで〜のように」で、as though も同じ意味です。本当は何でも知っているわけではないので、know を knew にずらします。",
        "as if の後ろも、話している様子と同じ時のことなら 1 つ、それより前のことなら 2 つずらします。She described the party as if she had been there.（彼女は、まるでその場にいたかのように、パーティーの様子を話した）では、パーティーは話をした時より前のことなので had been です。",
        "同じ時かどうかは、wish や talk の時を基準にして考えます。I wished I had more time. は「もっと時間があればいいのにと思った」です。wish が過去形になっても、願った時と同じ時のことなら had のままです。",
        "as if があっても、本当にそうらしいと思っているなら、ずらしません。It looks as if it is going to rain.（雨が降りそうだ）です。前の動詞が過去形のときは、時制の一致で、本当らしいことでも過去の形になります。It looked as if it was going to rain.（雨が降りそうだった）です。このときは、形だけでは決められません。現実から離れた話かどうかを、前後の話から考えます。",
        "「もう〜する時間だ」と急がせるときも、同じ形を使います。It's time you went to bed.（もう寝る時間だよ）です。まだ寝ていないという現実から離れて、寝ている場面を思いえがくので、go を went にずらします。" ],
      ex: { q: "（　）の動詞を正しい形にしなさい。 (1)「フランス語が話せたらいいのに」 I wish I (can) speak French. (2)「昨日、彼にあんなことを言わなければよかった」 I wish I (not say) that to him yesterday.",
        steps: [
          ["(1) could", "今、話せないことを残念に思っています。can を 1 つずらして could にします。"],
          ["(2) had not said", "昨日、実際には言ってしまいました。過去のことなので、2 つずらして had＋過去分詞にし、not を had の後ろに置きます。"] ],
        a: "(1) I wish I could speak French.　(2) I wish I had not said that to him yesterday." },
      check: { type: "choice", q: "「あなたが（今）もっと近くに住んでいたらいいのに」 （　）に入る語句はどれですか。 I wish you (　) closer to me.", to: 5, opts: [
        { t: "lived", ok: true, why: "本当は、今、近くに住んでいません。今のことなので、live を 1 つずらして lived にします。" },
        { t: "live", why: "形をずらしていないので、現実から離れた話になりません。wish の後ろの節では 1 つ昔へずらします。" },
        { t: "will live", why: "wish の後ろに will は置きません。will を使うのは、かなう見込みがある hope のときです。" },
        { t: "had lived", why: "2 つずらすと「（あのとき）近くに住んでいたらよかったのに」と、過去のことを残念に思う文になります。" } ] } },

    { name: "if の節がないときは、仮定を探す",
      body: [
        "Without your advice, I would have bought the wrong size.（あなたの助言がなかったら、違う大きさのものを買っていただろう）には、if がありません。それでも would have bought とあるので、現実から離れた話だとわかります。本当は、助言のおかげで、正しい大きさのものを買いました。",
        "**if がなくても、主節に would、could、might があれば、「もし何だったら？」とたずねて、仮定の代わりになる語句を探します。**よくある場所は 4 つです。昔くり返したことや丁寧な頼み方の would と could は別で、最後の節で見分けます。",
        "1 つ目は、**without や with のかたまり**です。without は「〜がなければ、〜がなかったら」、with は「〜があれば、〜があったら」です。With a little more salt, this soup would be perfect.（もう少し塩を入れれば、このスープは申し分ないのに）のように使います。書き言葉の but for も、without と同じ意味で使います。",
        "2 つ目は **otherwise**（そうでなければ、そうしていなければ）です。I took a taxi. Otherwise, I would have been late.（タクシーに乗った。そうしていなければ、遅刻していただろう）では、前の文の事実の逆が仮定になります。",
        "3 つ目は**主語**です。A local person would know a better way.（土地の人なら、もっとよい道を知っているだろう）では、「もしその人が土地の人なら」という仮定が、主語に入っています。日本語にするときは「〜は」とせず、「〜なら」「〜だったら」と訳すと、仮定が伝わります。",
        "4 つ目は、**時や場所、することを表す語句**です。A hundred years ago, this trip would have taken three days.（100 年前なら、この旅は 3 日かかっただろう）、It would be quicker to go by train.（電車で行けば、そのほうが早いだろう）のように、「〜なら」「〜すれば」と訳せます。",
        "どこにもないときは、前後の話の中にあります。I would never say such a thing. は「（私がその立場でも）そんなことは決して言わない」です。何と比べて言っているのかを、前の文から考えます。",
        "訳の終わりは、今かこれからのことなら「〜だろう」、過去のことなら「〜ていただろう」が基本です。そうならなかったのが惜しいと読み取れるときは「〜だろうに」「〜のに」とします。最初の文のように、悪いことが起きずに済んだときは「だろうに」にしません。" ],
      ex: { q: "次の文の仮定を日本語で言い、全体を訳しなさい。 With ten more minutes, I could have solved the last problem.",
        steps: [
          ["could have solved", "could と have＋過去分詞があります。過去のことを、現実から離れて言っています。本当は解けませんでした。"],
          ["With ten more minutes ＝「あと 10 分あったら」", "if がないので、仮定の代わりを探します。with のかたまりがそれに当たります。if を使うと If I had had ten more minutes です。"],
          ["「解けただろうに」", "解けなかったことを惜しんでいるので、「〜だろうに」や「〜のに」が合います。"] ],
        a: "仮定は「あと 10 分あったら」。全体は「あと 10 分あったら、最後の問題を解けただろうに」。" },
      check: { type: "choice", q: "英文の内容を正しく表した訳はどれですか。 Without the old man's warning, we would have walked onto the thin ice.（warning：注意　thin ice：薄い氷）", to: 6, opts: [
        { t: "老人が注意してくれなかったら、私たちは薄い氷の上に足を踏み入れていただろう。", ok: true, why: "Without … が仮定で、「注意がなかったら」です。本当は、注意があったので、氷の上に行っていません。悪いことが起きずに済んだので、「だろうに」にはしません。" },
        { t: "老人の注意がなかったので、私たちは気づかずに、薄い氷の上へ歩いていってしまった。", why: "would have walked を、本当に起きたこととして訳しています。would があるので、現実から離れた話です。" },
        { t: "もし老人が注意してくれていたら、私たちが薄い氷の上へ歩いていくことはなかっただろうに。", why: "本当のことと仮定が逆です。without は「〜がなかったら」なので、実際には注意してくれています。" },
        { t: "老人の注意を聞かないで、私たちは薄い氷の上を歩いていくつもりだった。", why: "would have＋過去分詞に「〜するつもりだった」という意味はありません。without を「聞かないで」と取るのも誤りです。" } ] } },

    { name: "if を消して、語順を入れかえる",
      body: [
        "Had I known your address, I would have sent you a card. は、If I had known your address, …（住所を知っていたら、カードを送ったのに）と同じ意味です。if を消した合図に、had を主語の前へ出しています。",
        "このように、主語と、その後ろの動詞や助動詞の順を入れかえることを**倒置**といいます。if の代わりに前へ出すのは、were、had、should の 3 つです。Were I in your place, I would say no.（私があなたの立場なら、断るだろう）、Should you have any questions, please ask the staff.（ご質問がありましたら、係の者におたずねください）となります。",
        "書き言葉や、あらたまった案内で使います。If I knew her name のように、一般の動詞の過去形だけの節では、ふつう、この入れかえをしません。had も、ふつうは、過去分詞といっしょに使う had だけを前に出します。",
        "not が付くときは、主語の後ろに残します。Had it not rained, we would have played the game.（雨が降らなかったら、試合をしていただろう）です。Hadn't it rained とはしません。",
        "「〜がなければ」には、決まった言い方があります。今のことなら **If it were not for** this road, few people would visit the village.（この道がなければ、村を訪れる人はほとんどいないだろう）です。過去のことなら **If it had not been for** the rain, the fire would have spread.（雨が降らなかったら、火は燃え広がっていただろう）です。if を消すと、Were it not for this road、Had it not been for the rain になります。意味は without 〜 と同じです。",
        "読むときの手順を決めておきます。文が Were、Had、Should と主語で始まり、最後に「?」がなければ、疑問文ではありません。頭に「もし」を補い、コンマの後ろの would や命令文につなげます。" ],
      ex: { q: "if を使った文に書きかえて、日本語にしなさい。 Had the train been on time, we would have seen the start of the game.",
        steps: [
          ["If the train had been on time,", "最後が「?」でなく、後ろに would have seen があります。Had を主語 the train の後ろに戻し、If を置きます。"],
          ["「電車が時間どおりだったら、」", "had been は、2 つずらした形です。過去のことで、本当は電車が遅れました。"],
          ["「試合の始まりを見られただろうに」", "見られなかったことを惜しんでいます。"] ],
        a: "If the train had been on time, we would have seen the start of the game.「電車が時間どおりだったら、試合の始まりを見られただろうに」" },
      check: { type: "choice", q: "「お手伝いが必要でしたら、このボタンを押してください」 （　）に入る語はどれですか。 (　) you need any help, please press this button.", to: 7, opts: [
        { t: "Should", ok: true, why: "If you should need any help の if を消し、should を前へ出した形です。後ろの need は、もとの形のままです。" },
        { t: "Had", why: "前に出す had は、過去分詞といっしょに使います。need はもとの形なので合いません。過去のことでもありません。" },
        { t: "Were", why: "were の後ろに、もとの形の need を直接置くことはできません。were を使うなら to need とします。" },
        { t: "Would", why: "if の代わりに前へ出せるのは、were、had、should です。would は前へ出しても「もし」の意味になりません。" } ] } },

    { name: "丁寧な言い方と、助動詞の過去形の見分け",
      body: [
        "人に頼むとき、Can you open the window? より Could you open the window?（窓を開けていただけますか）のほうが丁寧です。can を could にずらすと、現実から 1 歩離れて「もしできれば」とたずねる言い方になり、押しつける感じが弱まります。Will you 〜? と Would you 〜? も同じです。",
        "答えるときは、離れる必要がありません。Yes, of course. や Sure. と言います。can を使うなら Yes, I can. で、ふつう Yes, I could. とは言いません。",
        "自分の望みは、I want some water. より I would like some water. が丁寧です。縮めると I'd like です。もっと控えめに頼むときは、I was wondering if you could help me.（手伝っていただけないかと思いまして）と、動詞もずらします。was が付いていても、今の頼みごとです。",
        "意見をやわらげるときにも使います。That could be true.（それは本当かもしれない）、It might rain.（雨が降るかもしれない）、It would be difficult.（難しいでしょうね）です。どれも、言い切らずに少し離れて述べています。",
        "助動詞の過去形には、本当に昔のことを言う使い方もあります。My grandfather could swim very fast when he was young.（祖父は若いころ、とても速く泳げた）は昔の能力、She said she would come.（来ると言った）は、時制の単元で習った時制の一致です。When I was small, I would often sleep on the sofa.（小さいころ、よくソファで寝たものだ）の would は、昔くり返したことを表します。時を表す語句や said が目印です。",
        "**should have＋過去分詞**は、ふつう「〜すべきだったのに（しなかった）」という意味です。You should have told me earlier.（もっと早く言ってくれればよかったのに）では、相手は早く言いませんでした。**could have＋過去分詞**も、if がなければ「〜できたのに（しなかった）」という意味になることがよくあります。",
        "have＋過去分詞が付いても、仮定とは限りません。She is late. She might have missed the bus.（遅いね。バスに乗り遅れたのかもしれない）は、本当はどうなのかわからず、推量しています。本当のことがわかっていて、その逆を言っているときが仮定です。" ],
      ex: { q: "次の could が、昔の能力、丁寧な頼み方、仮定のどれかを答えなさい。 (1) Could you speak more slowly? (2) My sister could read when she was three. (3) We could swim here if the water were warmer.",
        steps: [
          ["(1) 相手に頼んでいる", "Could you 〜? と、相手にしてほしいことを言っています。丁寧な頼み方です。"],
          ["(2) when she was three がある", "昔のいつかを表す節があります。3 歳のときに、本当に読めました。昔の能力です。"],
          ["(3) if the water were warmer がある", "水がもっと温かければ、という仮定です。今は冷たくて泳げません。"] ],
        a: "(1) 丁寧な頼み方「もっとゆっくり話していただけますか」　(2) 昔の能力「姉は 3 歳のとき、字が読めた」　(3) 仮定「水がもっと温かければ、ここで泳げるのに」" },
      check: { type: "choice", q: "知らせてくれなかった相手に、「もっと早く言ってくれればよかったのに」と言う文です。（　）に入る語句はどれですか。 You (　) me earlier. I heard about it only this morning.", to: 8, opts: [
        { t: "should have told", ok: true, why: "「〜すべきだったのに、しなかった」です。過去のことなので、should の後ろを have＋過去分詞にします。" },
        { t: "should tell", why: "「言うべきだ」と、今やこれからのことを言う形です。もう済んだことなので合いません。" },
        { t: "must have told", why: "「私に言ったに違いない」という推測になります。今朝やっと知ったという後ろの文と合いません。" },
        { t: "would tell", why: "過去にしなかったことを残念に思う文です。would tell には、過去のことだと示す have＋過去分詞がありません。" } ] } }
  ],

  points: [
    ["動詞の形を 1 つ昔へずらすと、現実から離れた話になる。", "事実と違うことや、起こりそうもないことを仮に考えるときに使います。本当に起こるかもしれないこと（If it rains, …）には使いません。"],
    ["今のこと：If＋過去形, would／could／might＋もとの形。be 動詞は were。", "「（今）〜なら、…だろうに」に使います。if の節の中には、ふつう would を置きません。"],
    ["過去のこと：If＋had＋過去分詞, would／could／might＋have＋過去分詞。", "「（あのとき）〜だったら、…ていただろう」に使います。惜しいときは「だろうに」「のに」と訳します。悪いことが起きずに済んだときは、付けません。"],
    ["if の節と主節は、いつのことかを別々に決める。", "「あのとき〜していれば、今ごろは…」は had＋過去分詞と would＋もとの形です。now や today などの語で見分けます。"],
    ["これからのことを仮に置くなら were to。「万一」なら should。", "were to の主節には would など、should の主節には will や命令文をよく使います。この should に「〜すべき」の意味はありません。"],
    ["I wish と as if の後ろも、同じ時のことなら 1 つ、それより前のことなら 2 つずらす。", "「〜ならいいのに」「まるで〜のように」に使います。かなう見込みのある hope や、本当らしいと思って言う as if では、ずらしません。"],
    ["if がなくても、would や could があれば仮定を探す。", "without、with、otherwise、主語、時や場所の語句、Were／Had／Should＋主語の形に隠れています。昔のくり返し、時制の一致、丁寧な言い方の would や could には当てはまりません。"],
    ["Could you 〜? と Would you 〜? は丁寧な頼み方。should have＋過去分詞は「〜すべきだったのに」。", "答えるときは Yes, I can. と、形をずらしません。might have＋過去分詞は、本当のことがわからないときの推量にも使います。"]
  ],

  basic: [
    { type: "word", q: "「彼の電話番号を知っていれば、今すぐかけるのに」 （　）に know を正しい形にして、1 語で入れなさい。 If I (　) his number, I would call him right now.", ans: ["knew"], to: 0,
      traps: [["know", "本当は番号を知りません。現実と違うことなので、1 つ昔へずらします。主節の would とも合いません。"], ["had known", "had known は、過去のことを仮に考える形です。right now があるので、今のことです。"], ["would know", "if の節の中には、ふつう would を置きません。"], ["knowed", "know の過去形は knew です。know-knew-known と変わります。"], ["known", "known だけでは、文の動詞になれません。過去形の knew にします。"]],
      after: "今、番号を知らないという現実から離れるので、know を 1 つ昔へずらして knew にします。" },
    { type: "order", q: "「私があなたの立場なら、先生に相談するだろう」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 0,
      items: ["If I", "were", "in your place,", "I would", "talk to", "the teacher."],
      why: "If I were in your place, I would talk to the teacher. 主語が I でも、仮定なので were を使います。コンマまでが if の節で、その後ろの主節に would を置きます。" },
    { type: "choice", q: "（　）に入る語句はどれですか。 A: The sky is getting dark.　B: Let's take an umbrella. If it (　) on the way, we will need it.", to: 1, opts: [
      { t: "rains", ok: true, why: "空が暗くなってきたので、雨は本当に降るかもしれません。主節も will です。現実の中の話なので、条件を表す if の節は現在形にします。" },
      { t: "rained", why: "if を見て、いつも過去形にするのは誤りです。主節が will なので、形をずらさない文です。" },
      { t: "would rain", why: "if の節の中には、ふつう would を置きません。現実の中の話なので、ずらす必要もありません。" },
      { t: "had rained", why: "過去のことを仮に考える形です。雨が降るかどうかは、これからのことです。" } ] },
    { type: "choice", q: "「車の運転ができれば、空港まで迎えに行ってあげられるのに（今は運転できない）」 （　）に入る語句はどれですか。 If I could drive, I (　) you up at the airport.", to: 1, opts: [
      { t: "could pick", ok: true, why: "「行ってあげられる」なので can を 1 つずらした could を使います。後ろはもとの形です。" },
      { t: "can pick", why: "運転できないので、現実から離れた話です。主節の can も could にずらします。" },
      { t: "could have picked", why: "「迎えに行ってあげられたのに」という過去の話になります。日本文は、今のことです。" },
      { t: "picked", why: "主節に助動詞がありません。仮定の文の主節には、would、could、might のどれかが要ります。" } ] },
    { type: "word", q: "「その知らせを聞いていたら、彼女はすぐに帰ってきていただろう」 （　）に hear を正しい形にして、2 語で入れなさい。 If she (　) the news, she would have come back at once.", ans: ["had heard"], to: 2,
      traps: [["heard", "過去形の heard だけだと、今のことを仮に考える形になります。過去のことなので、もう 1 つ昔へずらします。"], ["has heard", "has heard は、今に立って見る現在完了です。過去から現実を離れるので、had にします。"], ["would have heard", "if の節の中には、ふつう would を置きません。would have を使うのは主節のほうです。"], ["had hear", "had の後ろは過去分詞です。hear の過去分詞は heard です。"], ["had heared", "hear の過去分詞は heard とつづります。"]],
      after: "主節が would have come なので、過去のことです。本当は、知らせを聞きませんでした。過去のことを仮に考えるので、had＋過去分詞にします。" },
    { type: "choice", q: "If the shop had not closed early, Mika could have bought the last cake. 実際に起きたことはどれですか。", to: 2, opts: [
      { t: "店は早く閉まり、ミカは最後のケーキを買えなかった。", ok: true, why: "had not closed も could have bought も、過去の事実の逆です。両方を逆に戻します。" },
      { t: "店は早く閉まらず、ミカは最後のケーキを買えた。", why: "英文を、そのまま起きたこととして読んでいます。could have bought があるので、現実から離れた話です。" },
      { t: "店は早く閉まったが、ミカは最後のケーキを買えた。", why: "後半を逆に戻していません。could have bought は「買えたのに」で、本当は買えませんでした。" },
      { t: "店は早く閉まらなかったが、ミカは最後のケーキを買えなかった。", why: "前半を逆に戻していません。had not closed の逆なので、本当は早く閉まりました。" } ] },
    { type: "choice", q: "「彼が（今も昔も）あんなに頑固でなければ、あのとき私の忠告を聞いていただろうに」 （　）に入る語句はどれですか。 If he (　) so stubborn, he would have listened to my advice then.（stubborn：頑固な）", to: 3, opts: [
      { t: "were not", ok: true, why: "頑固なのは今も続く性質なので、1 つだけずらします。忠告を聞かなかったのは過去のことなので、主節は would have listened です。" },
      { t: "is not", why: "本当は頑固なので、現実と違う話です。is を were にずらします。" },
      { t: "would not be", why: "if の節の中には、ふつう would を置きません。would は主節で使います。" },
      { t: "has not been", why: "現在完了は、本当のことを今に立って見る形です。現実から離れるには、過去の形にずらします。" } ] },
    { type: "choice", q: "見学の案内です。「万一、見学中にご気分が悪くなりましたら、すぐに係の者にお知らせください」 （　）に入る語はどれですか。 If you (　) feel sick during the tour, please tell the guide at once.", to: 4, opts: [
      { t: "should", ok: true, why: "起こる見込みは低いが、あるかもしれないと見る言い方です。主節には、頼む形がよく来ます。" },
      { t: "would", why: "if の節の中には、ふつう would を置きません。「万一」の意味にもなりません。" },
      { t: "were", why: "were の後ろに、もとの形の feel を直接置くことはできません。were を使うなら to feel とします。" },
      { t: "had", why: "had の後ろは過去分詞の felt です。見学はこれからなので、過去のことを仮に考える形も合いません。" } ] },
    { type: "word", q: "「あのとき、本当のことを話せばよかった」 （　）に tell を正しい形にして、2 語で入れなさい。 I wish I (　) the truth then.", ans: ["had told"], to: 5,
      traps: [["told", "told だと、今のことを願う形になります。then（あのとき）があり、過去のことなので 2 つずらします。"], ["have told", "have told は、今に立って見る現在完了です。wish の後ろでは、現実から離れるために had にします。"], ["would tell", "would は、これからしてほしいことを願うときに使います。あのときのことは、もう変えられません。"], ["could tell", "「（今）話せたらいいのに」という意味になります。あのときのことなので合いません。"], ["had tell", "had の後ろは過去分詞です。tell-told-told と変わります。"]],
      after: "本当は、話しませんでした。過去のことを残念に思うので、2 つずらして had told にします。" },
    { type: "choice", q: "（　）に入る語句はどれですか。 She told the story as if she (　) it with her own eyes. In fact, she had only read about it.", to: 5, opts: [
      { t: "had seen", ok: true, why: "本で読んだだけなので、「見た」は現実と違います。見るのは、話した時より前のことになるので、had＋過去分詞にします。" },
      { t: "sees", why: "形をずらしていません。本当は見ていないので、現実から離れた形にします。" },
      { t: "has seen", why: "現在完了は、今に立って見る形です。話したのは過去なので、時が合いません。" },
      { t: "would see", why: "話した時より後の「これから見る」という意味になります。見てきたように話した、という話に合いません。" } ] },
    { type: "choice", q: "「駅から走った。そうしていなければ、コンサートの始まりを聞き逃していただろう」 （　）に入る語句はどれですか。 I ran all the way from the station. Otherwise, I (　) the beginning of the concert.", to: 6, opts: [
      { t: "would have missed", ok: true, why: "Otherwise が「走っていなければ」という仮定の代わりです。過去のことなので、would have＋過去分詞にします。" },
      { t: "missed", why: "「聞き逃した」と、本当に起きたことになります。走ったので、間に合っています。" },
      { t: "will miss", why: "これからのことを言う形です。コンサートはもう終わった話で、現実とも違います。" },
      { t: "had missed", why: "had＋過去分詞は、if の節の中で使う形です。主節には would などの助動詞が要ります。" } ] },
    { type: "order", q: "「もっと経験のある登山者なら、この地点で引き返していただろう」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 6,
      items: ["A more experienced", "climber", "would", "have", "turned back", "at this point."],
      why: "A more experienced climber would have turned back at this point. if がなく、主語に「もっと経験のある登山者なら」という仮定が入っています。過去のことなので、would have＋過去分詞です。" },
    { type: "order", q: "「あなたの助言がなかったら、私は違う電車に乗っていただろう」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 7,
      items: ["Had it", "not been", "for", "your advice,", "I would", "have taken", "the wrong train."],
      why: "Had it not been for your advice, I would have taken the wrong train. If it had not been for 〜（〜がなかったら）の if を消し、had を it の前へ出した形です。not は it の後ろに残ります。" },
    { type: "choice", q: "知らない人に、駅への道を丁寧にたずねる文はどれですか。", to: 8, opts: [
      { t: "Could you tell me the way to the station?", ok: true, why: "can を could にずらして、「もしできれば」と 1 歩離れてたずねています。押しつける感じが弱く、丁寧です。" },
      { t: "Tell me the way to the station.", why: "命令文なので、「教えなさい」と言いつけているように聞こえます。" },
      { t: "Could you have told me the way to the station?", why: "have＋過去分詞が付くと、過去のことになります。「教えることができたのですか」のような意味で、頼む文になりません。" },
      { t: "Did you tell me the way to the station?", why: "「道を教えてくれましたか」と、過去のことをたずねる文です。Did は、丁寧にするためのずらしではありません。" } ] }
  ],

  kyote: [
    { id: "hiyari", title: "起きなかった事故のノート", min: 10,
      lead: [
        "You are a new member of a school hiking club. You are going to make a safety poster for the club. To get ideas, you are reading some notes and a table in the club's notebook.",
        "**The Almost Notebook**",
        "After every trip, we write here about accidents that almost happened. Please do not just write “I was careless.” Write three things: what happened, what stopped it from getting worse, and what you would do if you were there again. (Mr. Ellis, club teacher)",
        "**Mt. Kasa, last Sunday**",
        "**Riku**: The sign at the first fork, where the path divides in two, was behind some branches. I took the left path. After a few steps, Yuna called me back. If she had not been looking at the map, all five of us would have walked down to the river. I think the sign should be in a better place.",
        "**Yuna**: I slipped on a wet rock, but I only got my hands dirty, because I was wearing hiking boots. In my old running shoes, I would have fallen much harder. Next time, I will walk more slowly on rocks like that.",
        "**Sota**: At lunch, my water bottle was already empty. Emi gave me half of her water. Without it, I could not have walked down safely in that heat. “Two bottles of water” was on our list of things to bring. I wish I had read the list more carefully.",
        "**Emi**: We got to the bus stop at 2:50, fifteen minutes before the last bus. If we had taken our break at the lake, as we had planned, we would have missed it. Should we climb this mountain again, I will check the time at every stop and tell everyone." ],
      table: { cap: "Our plan and the real times（この問題のために作った表）", head: ["Place", "Plan", "Real time"],
        rows: [["Start", "8:30", "9:10"], ["First fork", "9:00", "9:40"], ["Top (lunch)", "11:40–12:20", "12:20–1:00"], ["Lake", "1:20–1:40 (break)", "2:00 (no break)"], ["Bus stop", "2:30", "2:50"]] },
      qs: [
        { type: "choice", q: "Which two notes are about a member who was helped by another member?", to: 6, opts: [
          { t: "Riku's and Sota's", ok: true, why: "Riku は Yuna に呼び戻され、Sota は Emi に水を分けてもらいました。If she had not been looking at the map と Without it が、「その助けがなかったら」に当たります。" },
          { t: "Riku's and Yuna's", why: "Riku は合っています。Yuna は、Riku を助けた側です。Yuna 自身のけがを防いだのは、はいていた靴です。" },
          { t: "Yuna's and Emi's", why: "Yuna を守ったのは靴です。Emi が書いた乗り遅れは、全員が休憩をとらずに歩いたので防げました。だれかに助けられた話ではありません。" },
          { t: "Sota's and Emi's", why: "Sota は合っています。Emi は、Sota に水をあげた側です。Emi の記録は、バスに間に合ったという話です。" } ] },
        { type: "choice", q: "One opinion written in the notes is that ＿＿.", to: 2, opts: [
          { t: "the sign at the first fork should be moved", ok: true, why: "I think the sign should be in a better place とあります。Riku の考えなので、意見です。" },
          { t: "the sign at the first fork was behind some branches", why: "本文にありますが、見たとおりの事実です。考えを述べた文ではありません。" },
          { t: "the club did not take a break at the lake", why: "これは事実です。If we had taken our break at the lake の逆が本当のことで、表にも no break とあります。" },
          { t: "the club should stop climbing this mountain", why: "Should we climb this mountain again は「もしまた登るなら」です。登るのをやめようという意見は、だれも書いていません。" } ] },
        { type: "choice", q: "Look at Emi's note and the table. What would have happened if they had taken the full break at the lake, as they had planned?", to: 2, opts: [
          { t: "They would have reached the bus stop five minutes after the last bus.", ok: true, why: "表から、休憩の予定は 20 分です。2:50 に 20 分を足すと 3:10 です。最後のバスは 2:50 の 15 分後の 3:05 なので、5 分遅れます。" },
          { t: "They would have reached the bus stop twenty minutes after the last bus.", why: "20 分は休憩の長さです。実際には 15 分の余裕があったので、遅れは 20 − 15 = 5 分です。" },
          { t: "They would have reached the bus stop fifteen minutes before the last bus.", why: "これは、休まずに歩いて実際に着いた時刻です。仮定のほうではありません。" },
          { t: "They would have reached the bus stop at 2:30, as they had planned.", why: "2:30 は、8:30 に出発したときの計画です。湖に着いたのは 2:00 で、もう計画より 40 分遅れていました。" } ] },
        { type: "choice", q: "You want to put a new note on your poster as a good example. Which one has all three things that Mr. Ellis asks for?", to: 1, opts: [
          { t: "My phone slipped out of my hand on the bridge. The strap saved it. If I crossed that bridge again, I would keep the phone in my bag.", ok: true, why: "起きたこと、それ以上ひどくならなかった理由、またそこへ行ったらどうするか、の 3 つがそろっています。最後の文は、仮に考えた話です。" },
          { t: "My phone slipped out of my hand on the bridge. I was careless, and I felt very bad about it. I will be more careful with everything next time.", why: "起きたことは書いてあります。何が防いだのかがなく、次にどうするかも具体的ではありません。I was careless とだけ書かないように頼まれています。" },
          { t: "I fell on the bridge because it was wet. If I had not been wearing thick gloves, I would have hurt my hands badly.", why: "起きたことと、それ以上ひどくならなかった理由（手袋）はあります。またそこへ行ったらどうするかがありません。" },
          { t: "I saw a rare bird from the bridge. If I had had my camera, I could have taken a good picture. Next time, I will bring it.", why: "仮定の文も、次にすることも書いてありますが、起きそうだった事故の話ではありません。" } ] }
      ] },

    { id: "eki", title: "駅ができなかった町", min: 10,
      lead: [
        "You are going to give a short talk in your English class about a story in a school magazine. The story was written by a high school student. You are reading it and making notes for your talk.",
        "**The Station We Never Had**",
        "Visitors to my town, Minoki, love our old street of wooden shops. They often ask my grandmother, “How did you save this beautiful street?” Her answer always surprises them. “We didn't save it,” she says. “We were just unlucky.”",
        "In 1912, a railway company made a plan to build a line through our valley, with a station in Minoki. People here were very happy, and some of them borrowed money and built new hotels. Then the company learned that a tunnel through Kuro Hill would be too expensive. It changed the plan, and in 1916 the station opened in Ogawa, the next town. Had the tunnel been cheaper, the trains would have come to us. The new hotels in Minoki closed one after another.",
        "Ogawa grew quickly. Banks, offices, and a wide road took the place of its old houses. “Our parents wanted the same thing,” my grandmother says. “With a little more money, they would have built a whole new street. But they had none, so the old shops stayed.”",
        "About thirty years ago, a photographer from Tokyo took pictures of our street, and visitors began to come. Many of them are from Ogawa. “I wish our town had a street like this,” they say. A wiser town would have made a plan to keep its old houses. Ours kept them only because it had no money.",
        "If the station had been built here, I would be walking home along a wide road now, and nobody would ask my grandmother any questions. When I think of that, I want to say thank you to Kuro Hill." ],
      table: { cap: "Your notes for the talk（町と人物は、この問題のために作ったもの）", head: ["Part", "Notes"],
        rows: [["The grandmother's answer", "Visitors are surprised to hear that [1]."], ["What happened", "[2]"], ["Two groups of people", "The grandmother's parents and the visitors from Ogawa are alike. [3]"], ["My last words", "[4]"]] },
      qs: [
        { type: "choice", q: "Choose the best words for [1].", to: 6, opts: [
          { t: "nobody made a plan to save the street", ok: true, why: "We didn't save it と We were just unlucky が祖母の答えです。第 4 段落でも、賢い町なら計画を立てただろうが、Minoki にはお金がなかっただけだと言っています。" },
          { t: "the street was saved by a wise plan", why: "A wiser town would have made a plan は「もっと賢い町なら、計画を立てていただろう」という仮定です。Minoki は計画を立てていません。" },
          { t: "the street was built by the railway company", why: "鉄道の会社が作ろうとしたのは線路と駅です。通りを作った話はありません。" },
          { t: "the street was closed after the hotels were built", why: "閉まったのは、新しいホテルです。古い店の通りは残りました。" } ] },
        { type: "choice", q: "Choose four of the five events and put them in the right order for [2].\n① The railway company found that a tunnel would cost too much.\n② New hotels were built in Minoki.\n③ The station opened in Ogawa.\n④ Minoki's old shops were replaced by new ones.\n⑤ A photographer visited Minoki.", to: 2, opts: [
          { t: "② → ① → ③ → ⑤", ok: true, why: "計画を喜んでホテルを建てた後（Then）、会社がトンネルの値段を知り、1916 年に Ogawa に駅が開きました。写真家が来たのは、約 30 年前です。④ は would have built a whole new street という仮定で、起きていません。" },
          { t: "① → ② → ③ → ⑤", why: "ホテルが建ったのは、会社がトンネルの値段を知る前です。Then the company learned … の Then が順を示しています。" },
          { t: "② → ① → ③ → ④", why: "④ は起きていません。would have built は「建てていただろう」で、お金がなかったので、古い店が残りました。" },
          { t: "② → ③ → ④ → ⑤", why: "④ は起きていません。Ogawa の古い家がなくなったことと、Minoki の話を取り違えています。" },
          { t: "③ → ② → ① → ⑤", why: "Ogawa の駅が開いたのは、会社が計画を変えた後です。ホテルは、Minoki に駅ができると思って建てられました。" } ] },
        { type: "choice", q: "Choose the best sentence for [3].", to: 5, opts: [
          { t: "Both wanted a street like the one in the other town.", ok: true, why: "祖母の親たちは、Ogawa のような新しい通りをほしがりました（wanted the same thing）。Ogawa の客は、Minoki のような古い通りをほしがっています（I wish our town had …）。どちらも、となりの町にあるものを望んでいます。" },
          { t: "Both thought that old houses should be kept.", why: "そう思っているのは、Ogawa から来る客のほうだけです。祖母の親たちは、お金があれば新しい通りを作っていました。" },
          { t: "Both had too little money to build a new street.", why: "お金がなかったのは、祖母の親たちだけです。Ogawa には、銀行や広い道ができました。" },
          { t: "Both were glad that the station opened in Ogawa.", why: "Minoki の人は、駅が来なかったことを不運だと思っていました。Ogawa の客が駅をどう思っているかは、書かれていません。" } ] },
        { type: "choice", q: "Choose the best sentence for [4].", to: 3, opts: [
          { t: "Bad luck can sometimes turn into good luck.", ok: true, why: "駅が来なかったのは不運でしたが、そのおかげで古い通りが残りました。最後の段落で、駅ができていたら今ごろは広い道を歩いているだろうと考えて、Kuro Hill に感謝しています。" },
          { t: "A town needs a station if it wants many visitors.", why: "話と逆です。Minoki は、駅ができなかったために残った通りを見に、客が来るようになりました。" },
          { t: "A wise plan is the only way to keep an old street.", why: "Minoki の通りは、計画がなくても残りました。only は言いすぎです。" },
          { t: "People should not borrow money for a new hotel.", why: "お金を借りてホテルを建てた人の話は、第 2 段落に出てくる細かい点です。話の全体をまとめていません。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、本当に起きたことと、起きなかったことを分けて読み、合う選択肢を選びます。二次では、その区別を自分の言葉で書きます。和訳では、would や could を見たら、主語、without などのかたまり、前の文から「もし〜なら」を探し、訳に出します。文の終わりは、今かこれからのことなら「〜だろう」、過去のことなら「〜ていただろう」が基本です。「〜だろうに」は、そうならなくて惜しいと読み取れるときに使います。和文英訳では、「〜だろうに」「〜のに」「まるで〜ように」「〜すればよかった」が、形をずらす合図になります。下の小問で練習します。その後の題は、下線部の和訳が 2 題、和文英訳が 2 題、長文が 1 題です。would が名詞を説明する節の中に入っていたり、if の後ろの語が省かれていたりします。関係詞が難しければ、その単元を見直してください。",
    ids: ["snow", "jisho", "k-denwa", "k-shimekiri", "nisemono"],
    bridge: [
      { type: "choice", q: "英文の内容を正しく表した訳はどれですか。 A more careful reader would have noticed that the two letters came from the same person.", to: 6, opts: [
        { t: "もっと注意深い読み手なら、2 通の手紙が同じ人からのものだと気づいていただろう。", ok: true, why: "主語に仮定が入っています。「もっと注意深い読み手なら」と訳すと、would have noticed の「気づいていただろう」につながります。実際に読んだ人は、気づきませんでした。" },
        { t: "もっと注意深い読み手がいて、2 通の手紙が同じ人からのものだと気づいた。", why: "would have を訳していません。だれかが本当に気づいたことになります。" },
        { t: "もっと注意深い読み手は、2 通の手紙が同じ人からのものだと、いつか気づくだろう。", why: "これからのことになっています。would have＋過去分詞は、過去のことを仮に考える形です。" },
        { t: "もっと注意深く読んだので、2 通の手紙が同じ人からのものだと気づくことができた。", why: "本当に起きたこととして訳しています。reader（読み手）という主語も消えています。" } ] },
      { type: "choice", q: "名詞の後ろの説明に would が入った文です。正しい訳はどれですか。 She quietly admitted a mistake that most people would have blamed on the weather.（admit：認める　blame A on B：A を B のせいにする）", to: 6, opts: [
        { t: "彼女は、たいていの人なら天気のせいにしていたであろう失敗を、静かに認めた。", ok: true, why: "that から weather までが a mistake の説明です。その中の would have blamed は仮定で、仮定の中身は主語の most people にあります。「たいていの人なら」と訳に出します。" },
        { t: "彼女は、実際にはたいていの人が天気のせいにしてしまった失敗を、静かに認めた。", why: "would have を落としています。ほかの人たちが、本当に天気のせいにしたことになります。" },
        { t: "彼女は、天気のせいで起きた失敗だと、たいていの人に静かに認めさせた。", why: "admitted の主語は She で、認めたのは彼女自身です。「〜させる」に当たる語はありません。" },
        { t: "彼女が静かに失敗を認めると、たいていの人は、それを天気のせいにしてくれた。", why: "that 以下は a mistake の説明です。認めた後に起きたことを並べた文ではありません。" } ] },
      { type: "choice", q: "if の後ろに省略がある文です。正しい訳はどれですか。 My neighbors never complained about my piano, and I would have stopped at once if they had.（complain：苦情を言う）", to: 2, opts: [
        { t: "近所の人が私のピアノに苦情を言ったことは一度もなく、もし言われていたら、私はすぐにやめていただろう。", ok: true, why: "if they had の後ろには、前に出た complained が省かれています。If they had complained で、本当は苦情を言われていません。" },
        { t: "近所の人が私のピアノに苦情を言ったことは一度もなく、もし同じピアノを持っていたら、私はすぐにやめていただろう。", why: "had を「持っていた」と読んでいます。had の後ろに何が省かれているかを、前の文の動詞から探します。" },
        { t: "近所の人が私のピアノに苦情を言ったことは一度もなかったが、あるとき言われたので、私はすぐにやめた。", why: "if they had を、本当に起きたこととして訳しています。would have stopped なので、やめていません。" },
        { t: "近所の人が私のピアノに苦情を言ったことは一度もなく、もし私がやめていたら、すぐに残念がっただろう。", why: "仮定と結果を入れかえています。if の節の主語は they で、近所の人のほうです。残念がるという語もありません。" } ] },
      { type: "choice", q: "「あのとき 1 本早いバスに乗っていたら、今ごろは家で夕飯を食べているだろうに」を表す英文はどれですか。", to: 3, opts: [
        { t: "If I had taken the earlier bus, I would be eating dinner at home now.", ok: true, why: "「あのとき」は過去なので had taken、「今ごろは」は今なので would be eating です。if の節と主節を、別々に決めています。" },
        { t: "If I had taken the earlier bus, I would have eaten dinner at home now.", why: "if の節は合っています。would have eaten は過去の結果を言う形なので、now と合いません。" },
        { t: "If I took the earlier bus, I would be eating dinner at home now.", why: "主節は合っています。took は今やこれからのことを仮に考える形なので、「あのとき」と合いません。" },
        { t: "If I had taken the earlier bus, I will be eating dinner at home now.", why: "本当は、まだ家に着いていません。現実から離れた話なので、will を would にずらします。" } ] },
      { type: "choice", q: "「彼女は、まるでその村で育ったかのように、昔の祭りの話をしてくれた。実際は、一度も行ったことがないという。」 1 文目を表す英文はどれですか。", to: 5, opts: [
        { t: "She told me about the old festivals as if she had grown up in the village.", ok: true, why: "育ったのは、話してくれた時より前のことです。しかも現実と違うので、as if の後ろを had＋過去分詞にします。" },
        { t: "She told me about the old festivals because she had grown up in the village.", why: "because だと、本当にその村で育ったことになります。「まるで〜のように」は as if です。" },
        { t: "She told me about the old festivals as if she would grow up in the village.", why: "would grow up は、話した時より後のことになります。「これから育つかのように」という意味で、日本文と合いません。" },
        { t: "She told me about the old festivals as if she has grown up in the village.", why: "has grown up は、本当のことを今に立って見る形です。told は過去で、中身も現実と違うので、had にずらします。" } ] }
    ]
  },

  miss: [
    ["If I had time を「時間があったので」「時間があったら〜した」と、昔のことに訳す", "主節に would や could があれば、今の現実から離れた話です。「（今）時間があれば〜するのに」と訳します。", 0],
    ["If I would have a car, … と書く", "if の節の中には、ふつう would を置きません。If I had a car, I would … とします。", 1],
    ["if を見たら、いつでも過去形にする", "本当に起こるかもしれないことなら、If it rains tomorrow, I will stay home. のように現在形です。主節が will か would かを見ます。", 1],
    ["過去のことなのに If I knew …, I would tell you. と書く", "過去の事実と違うことは、もう 1 つずらします。If I had known …, I would have told you. です。", 2],
    ["if の節が had＋過去分詞なら、主節をいつも would have＋過去分詞にする", "主節が今のことなら would＋もとの形です。now や「今ごろは」がないかを見て、別々に決めます。", 3],
    ["「〜ならいいのに」を I wish I can … と書く", "wish の後ろは、現実から離れた話です。今のことなら I wish I could …、過去のことなら I wish I had＋過去分詞 … とします。", 5],
    ["A local person would know. を「土地の人は知っているだろう」とだけ訳す", "主語に仮定が入っているときは「土地の人なら」と訳すと伝わります。if がなくても、would があれば仮定を探します。", 6],
    ["Had や Were や Should で始まる文を、疑問文だと思う", "最後に「?」がなければ、if を消して語順を入れかえた形です。頭に「もし」を補って読みます。", 7]
  ]
});
}
