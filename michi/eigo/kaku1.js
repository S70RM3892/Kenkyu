/* 英語 1 文を書く（和文英訳の入口）。和文、英文、設問、解説、図はすべて自作。語法の確かめと答えは review/michi-eigo-kaku1.md */
{
const { make, seg, txt } = FIGS.kit;

/* 図 1：話す人と聞く人の頭の中。どれのことかが伝わっているかで、a・複数形・the が決まる */
FIGS.kakukanshi = host => {
  const P = 8, G = 14, TOP = 50, H = 128, NP = st => st.w === "u" ? (st.k ? "the advice" : "some advice") : (st.k ? "the " : st.n > 1 ? "some " : "a ") + (st.n > 1 ? "bags" : "bag");
  const bag = (x, cx, cy, on, c) => { x.lineWidth = 2; x.strokeStyle = on ? c.red : c.sub; x.fillStyle = on ? c.redfill : c.paper; x.beginPath(); x.arc(cx, cy - 8, 6, Math.PI, 0); x.stroke(); x.fillRect(cx - 12, cy - 8, 24, 18); x.strokeRect(cx - 12, cy - 8, 24, 18); };
  return make(host, { id: "kakukanshi", label: "話す人の頭の中と、聞く人の頭の中を並べた図。数えられるか、いくつか、聞く人に分かるかを選ぶと、名詞の形が変わる", h: TOP + H + 8, state: { w: "c", n: 1, k: 0 },
    controls: [{ type: "choice", id: "w", label: "名詞", options: [["c", "かばん bag"], ["u", "助言 advice"]] }, { type: "choice", id: "n", label: "いくつか", options: [[1, "1 つ"], [3, "2 つ以上"]] }, { type: "choice", id: "k", label: "聞く人に分かるか", options: [[0, "どれか分からない"], [1, "どれか分かる"]] }],
    draw(x, w, h, st, c) {
      const cw = (w - 2 * P - G) / 2, name = NP(st), lead = "She gave me ", s = w < 340 ? 16 : 18;
      txt(x, lead, [P, 18], c.ink, { b: 1, s }); x.font = "bold " + s + "px " + x.font.replace(/^.*?px\s*/, ""); txt(x, name + ".", [P + x.measureText(lead).width + 1, 18], c.red, { b: 1, s });
      ["話す人の頭の中", "聞く人の頭の中"].forEach((t, i) => {
        const X = P + i * (cw + G), known = !i || st.k; x.strokeStyle = c.line; x.lineWidth = 1.5; x.strokeRect(X, TOP, cw, H); txt(x, t, [X + 8, TOP + 15], c.sub, { s: 13 });
        if (st.w === "c") [[.2, 52], [.5, 52], [.8, 52], [.35, 88], [.65, 88]].forEach(([a, b], j) => bag(x, X + cw * a, TOP + b, known && (st.n > 1 ? j > 1 : j === 3), c));
        else { const a = X + 14, W = cw - 28, y = TOP + 44; x.fillStyle = c.paper; x.fillRect(a, y, W, 44); if (known) { x.fillStyle = c.redfill; x.fillRect(a, y, W * .45, 44); seg(x, [a + W * .45, y], [a + W * .45, y + 44], c.red, 2); } x.strokeStyle = known ? c.red : c.sub; x.lineWidth = 2; x.strokeRect(a, y, W, 44); }
        if (i) txt(x, st.k ? "あれのことだ" : "どれのこと？", [X + cw / 2, TOP + H - 13], st.k ? c.red : c.ink, { a: "center", b: 1, s: 13 }); });
    },
    read: st => st.w === "u" ? `${NP(st)}：advice は切れ目のないかたまりで、1 つ、2 つと数えない。${st.k ? "聞く人にも、どの助言か分かるので the" : "a も s も付けない"}` : st.k ? `${NP(st)}：聞く人にも、どれのことか分かるので the。${st.n > 1 ? "2 つ以上なので s も付ける" : ""}` : st.n > 1 ? "some bags：2 つ以上なので s。どれかはまだ伝わっていないので、the は付けない" : "a bag：1 つ。どれかはまだ伝わっていないので a" });
};
FIG_TASKS.kakukanshi = ["「どれか分からない」を「どれか分かる」に変え、聞く人の側の図と、名詞の前の語がどう変わるかを見る", "「助言 advice」にしてから「1 つ」と「2 つ以上」を切りかえ、英文が変わらないわけを考える"];

/* 図 2：1 つの日本文を、切ったりつないだりする */
FIGS.kakuwakeru = host => {
  const P = 8, JA = ["図書館で借りた", "本を電車に忘れ、", "駅に電話したが、", "まだ見つかっていない。"];
  /* * の付いた語が主語 */
  const S = st => { const out = [st.a ? "*I borrowed a book from the library." : "", (st.a ? "*I left it on the train" : "*I left a book that *I had borrowed from the library on the train")].filter(Boolean); const add = (cut, link, s, conj) => { if (cut) { out[out.length - 1] += "."; out.push((conj || "") + s); } else out[out.length - 1] += link + s; }; add(st.b, ", so ", "*I called the station"); add(st.c, ", but ", "*the *book has not been found yet", "However, "); out[out.length - 1] += "."; return out; };
  const cut = (id, label) => ({ type: "choice", id, label, options: [[0, label + " つなぐ"], [1, "切る"]] });
  return make(host, { id: "kakuwakeru", label: "1 つの日本文を 3 か所で切ったりつないだりすると、英文の数と長さ、主語の数が変わる図", h: w => w < 350 ? 304 : 262, state: { a: 0, b: 0, c: 0 }, controls: [cut("a", "①"), cut("b", "②"), cut("c", "③")],
    draw(x, w, h, st, c) {
      const fam = x.font.replace(/^.*?px\s*/, ""), wide = (t, s, b) => { x.font = (b ? "bold " : "") + s + "px " + fam; return x.measureText(t).width; }; let X = P, y = 18;
      JA.forEach((t, i) => { const W = wide(t, 15, 0); if (X + W > w - P) { X = P; y += 28; } txt(x, t, [X, y], c.ink, { s: 15 }); X += W; if (i < 3) { const on = st["abc"[i]]; txt(x, "①②③"[i], [X + 11, y], on ? c.red : c.sub, { a: "center", b: on, s: 13 }); if (on) seg(x, [X + 22, y - 12], [X + 22, y + 12], c.red, 2.5); X += 27; } });
      y += 34; const L = 25;
      for (const s of S(st)) { const rows = [[]]; let q = P + 10; for (const t of s.split(" ")) { const sub = t[0] === "*", v = sub ? t.slice(1) : t, W = wide(v, 16, sub); if (q + W > w - P - 8) { rows.push([]); q = P + 10; } rows.at(-1).push([v, q, sub]); q += W + 5; }
        const H = rows.length * L + 8; x.fillStyle = c.fill; x.fillRect(P, y - 13, w - 2 * P, H); rows.forEach((r, i) => r.forEach(([v, a, sub]) => txt(x, v, [a, y + 4 + i * L], sub ? c.red : c.ink, { b: sub, s: 16 }))); y += H + 7; }
    },
    read: st => { const s = S(st), n = Math.max(...s.map(t => t.split(" ").length)), k = st.a + st.b + st.c; return `英文は ${s.length} つ。いちばん長い文は ${n} 語。${st.a ? "" : "①をつなぐと、left と on the train が離れて、どこに忘れたのかが読み取りにくい。"}${k === 3 ? "全部切ると、so が消えて、電話したわけが見えにくい。" : st.a && !st.b ? "忘れた文と電話した文を so で結ぶと、電話したわけも見える。" : ""}`; } });
};
FIG_TASKS.kakuwakeru = ["①だけを切り、赤い字の主語と、2 文目の it が何を指すかを確かめる", "3 か所の切り方を変えて、意味がいちばん取りやすいと思う形を選び、わけを言う"];

MICHI.add({
  sub: "eigo", id: "kaku1", name: "1 文を書く", course: "英文を書く", order: 130, need: ["juntai", "katei", "setsuzoku", "tango2"],
  goal: "日本語の文を「だれが、どうする」に直してから英文にし、主語、動詞、時、名詞の順に自分で見直せるようになる。",

  lesson: [
    { name: "主語を決める",
      body: [
        "「この店は、水曜が休みだ」を英語にします。「この店は」も「水曜が」も主語に見えます。水曜が休むのではなく、店が閉まるのですから、This shop is closed on Wednesdays. です。",
        "英文を書く前に、日本語を「だれが（何が）、どうする」に直します。日本語の文を英語にする**和文英訳**は、ここから始めます。「〜は」は話の題を示す語で、英文の主語になるとは限りません。「私は頭が痛い」は I have a headache.、「きのうは雨だった」は It rained yesterday. です。",
        "日本語は、分かりきった主語を言いません。英語では補います。「傘を忘れて、ぬれて帰った」なら、忘れたのも、ぬれたのも「私」なので、I forgot my umbrella and got wet on the way home. とします。",
        "だれにでも当てはまる話なら、you や we や people を主語にします。「ここから海が見える」は You can see the sea from here. です。",
        "時間、天気、距離、明るさの話なら it です。「駅まで歩いて 10 分かかる」は It takes ten minutes to walk to the station. です。",
        "だれがしたかを言う必要がなければ、受け身にします。「この橋は 1900 年に造られた」は This bridge was built in 1900. です。",
        "この単元の例題では、1 行目に手がかりが出ています。**次の行を開く前に、自分の英文を紙に書いて**ください。最後に出る答えは、正しい英文の例です。違う英文でも、各行の要点が入っていて文法が正しければかまいません。" ],
      ex: { q: "英文を紙に書いてから、2 行目から開いて比べなさい。「この部屋は、冬は寒くて勉強できない」",
        steps: [
          ["書く前に：日本語に出ていない主語をさがす", "「寒い」と「勉強できない」の 2 つに分け、それぞれ「何が」「だれが」と考えます。"],
          ["何が寒いのか：この部屋", "「この部屋は」は、「寒い」の主語です。This room is cold が 1 組目です。"],
          ["だれが勉強できないのか：私", "日本語に書かれていません。I を補います。部屋が勉強できないのではありません。"],
          ["「寒くて」のつながり：so cold that …", "寒さが原因です。so＋形容詞＋that … で「とても〜なので…」となります。2 つに分けて、so や because でつないでもかまいません。"] ],
        a: "This room is so cold in winter that I cannot study here.\nまたは It is too cold to study in this room in winter." },
      check: { type: "choice", q: "「この町は坂が多い」を表す正しい英文はどれですか。", to: 0, opts: [
        { t: "There are a lot of hills in this town.", ok: true, why: "「この町には、たくさんの坂がある」と直して書いています。This town has a lot of hills. でも正しい文です。" },
        { t: "This town is a lot of hills.", why: "be 動詞は「町＝たくさんの坂」という意味になります。「〜は」を is だと思うと、この形になります。" },
        { t: "A lot of hills have this town.", why: "主語と目的語が逆です。坂が町を持っていることになります。" },
        { t: "It has a lot of hills in this town.", why: "「〜がある」の There と混ざっています。It が何を指すのかが分かりません。" } ] } },

    { name: "動詞の型を選ぶ",
      body: [
        "「先生に質問する」は ask the teacher、「先生に謝る」は apologize to the teacher です。日本語はどちらも「に」ですが、to が要るかどうかは動詞で決まります。",
        "そのため、主語の次に動詞を決めたら、後ろに何を置く動詞なのかを思い出します。よく使う型は 4 つです。",
        "1 つ目は、名詞をすぐ後ろに置く型で、ask the teacher や join the club（クラブに入る）です。2 つ目は、前置詞が要る型で、apologize to the teacher や agree with her（彼女に賛成する）です。この 2 つの見分けは、「文の骨組み」の単元の最後の節で練習しました。",
        "3 つ目は、**人＋to do** を置く型です。tell 人 to do（〜するように言う）、ask 人 to do（〜するように頼む）、want 人 to do（〜してほしい）。「母は私に、早く寝てほしいと思っている」は My mother wants me to go to bed early. です。",
        "4 つ目は、that の節を置く型です。say that … と tell 人 that … を分けて覚えます。say のすぐ後ろに人は置けず、tell には人が要ります。",
        "型に自信がない動詞は、知っている動詞に取りかえます。英作文では、この逃げ方がいちばん確かです。" ],
      ex: { q: "英文を紙に書いてから、2 行目から開いて比べなさい。「駅員は、私たちに、次の電車を待つように言った」",
        steps: [
          ["書く前に：動詞を 2 つ決める", "「言った」と「待つ」です。それぞれ、後ろに何を置く動詞かを思い出します。"],
          ["だれが、どうした：The station worker told", "「言った」です。後ろに「人に、〜するように」が続くので、say でなく tell を選びます。"],
          ["だれに、何をするように：us to wait", "tell 人 to do の型です。to の前に人を置きます。"],
          ["「待つ」の型：wait for the next train", "wait は、待つ相手の前に for が要ります。"] ],
        a: "The station worker told us to wait for the next train.\nまたは We were told by the station worker to wait for the next train." },
      check: { type: "choice", q: "「医者は父に、もっと歩くように言った」を表す正しい英文はどれですか。", to: 1, opts: [
        { t: "The doctor told my father to walk more.", ok: true, why: "tell 人 to do の型です。to walk をするのは my father です。" },
        { t: "The doctor said my father to walk more.", why: "say のすぐ後ろに「言う相手」は置けません。人＋to do を続けるなら told にします。" },
        { t: "The doctor told to my father to walk more.", why: "「父に」の「に」につられて to を付けています。tell は、人をすぐ後ろに置きます。" },
        { t: "The doctor explained my father to walk more.", why: "explain は、人をすぐ後ろに置けず、人＋to do の型も作りません。" } ] } },

    { name: "時を決める",
      body: [
        "「窓が開いている」は、The window is open. です。「鳥が鳴いている」は A bird is singing.、「10 年前から住んでいる」は have lived for ten years です。日本語はみな「ている」ですが、英語の形は 3 つに分かれます。",
        "動詞の形は、日本語の終わり方から決めずに、次の順に考えて決めます。",
        "**1 いつのことか。**過去、今、これから、いつものこと、のどれかを決めます。「着いたら電話して」の「た」は、これからのことです。Call me when you arrive. とします。",
        "**2 どの時から見ているか。**過去の話の中で、それより前のことだと示すなら had＋過去分詞です。前から今まで続いているなら have＋過去分詞です。",
        "**3 途中か、状態か。**動作の途中なら進行形です。know や have（持っている）のような状態の動詞は、進行形にしません。",
        "1 つの文章の中では、語る時をそろえます。過去の話として書き始めたら、わけもなく現在形に移らないようにします。「〜すると思った」の「する」も、過去にそろえて would にします。" ],
      ex: { q: "英文を紙に書いてから、2 行目から開いて比べなさい。「家に帰ると、弟は眠っていて、テレビがついたままだった」",
        steps: [
          ["書く前に：3 つの動詞の時を決める", "「帰る」「眠っている」「ついたまま」が、いつのことかを考えます。"],
          ["いつのことか：過去", "「帰ると」は現在の形に見えますが、話の終わりが「だった」です。When I got home とします。"],
          ["「眠っていて」：was sleeping", "帰った時に、眠っている途中でした。主語は my brother です。was asleep でもかまいません。"],
          ["「ついたままだった」：was still on", "テレビの状態です。「まだついていた」と言いかえると書けます。"] ],
        a: "When I got home, my brother was sleeping and the TV was still on.\nまたは When I came home, my brother was asleep, and the TV had been left on." },
      check: { type: "choice", q: "「この窓は、今朝からずっと開いている」を表す正しい英文はどれですか。", to: 2, opts: [
        { t: "This window has been open since this morning.", ok: true, why: "今朝から今まで続いている状態です。「開いている」という形容詞の open に、have been を付けます。" },
        { t: "This window is open since this morning.", why: "「開いている」をそのまま is open にしています。since（〜から今まで）があるので、現在完了にします。" },
        { t: "This window was open since this morning.", why: "was では、今まで続いていることが出ません。since this morning は、今まで届く長さを表します。" },
        { t: "This window is opening since this morning.", why: "is opening は、いま開いていく途中という意味です。開いた状態が続いていることを言います。" } ] } },

    { name: "a、the、複数形", fig: "kakukanshi",
      body: [
        "「かばんをくれた」という日本語からは、いくつくれたのかも、どのかばんかも分かりません。英語では、名詞を書くたびに、それを決めます。",
        "**問 1　数えられる名詞か。**water、money、advice（助言）、information（情報）、homework、news、furniture（家具）は数えません。a も、複数の s も付けません。数を言いたいときは a piece of advice のようにします。",
        "**問 2　1 つか、2 つ以上か。**数えられる名詞が 1 つなら a か an を付け、2 つ以上なら s を付けます。bag のような語を、何も付けずに 1 語で置くことは、ふつうできません。",
        "**問 3　読む人に、どれのことか分かるか。**分かるなら the を付けます。前に出てきた物、1 つしかない物（the sun）、その場で決まる物（駅の話での the station）がそうです。",
        "**残りを言う語**も、問 2 と問 3 で決まります。I have two cats. One is white, and the other is black. では、残りが 1 匹に決まるので the other です。3 匹以上いて、どれと決まっていない次の 1 匹なら another、残りの 2 匹以上をまとめて言うなら the others とします。Some people walk, and others take the bus.（歩く人もいれば、バスに乗る人もいる）は、残りの全部とは限らないので、the を付けません。",
        "my、his、this は a や the の代わりをします。a my friend とは言わず、my friend か a friend of mine とします。",
        "「犬というもの」のように、仲間の全体を言うときは、複数形にして the を付けません。I like dogs. です。数えられない名詞なら、そのまま I like music. とします。",
        "by bus（バスで）、go to school（通学する）のように、何も付けないで覚える決まった形もあります。" ],
      ex: { q: "英文を紙に書いてから、2 行目から開いて比べなさい。「駅の前に店がある。その店は、古い家具を売っている」",
        steps: [
          ["書く前に：名詞は 3 つ", "店、駅、家具です。1 つずつ、上の 3 つの問に答えます。"],
          ["a shop", "数えられる名詞で 1 つです。初めて話に出てきて、読む人はどの店か知らないので a です。"],
          ["in front of the station", "話している町の駅だと分かるので the です。"],
          ["The shop sells …", "2 度目なので、読む人にもどの店か分かります。it で受けてもかまいません。"],
          ["old furniture", "furniture は数えません。椅子や机がいくつあっても、s は付きません。"] ],
        a: "There is a shop in front of the station. The shop sells old furniture.\nまたは There is a shop in front of the station. It sells old furniture." },
      check: { type: "choice", q: "「先生は、よい助言をいくつかくれた」を表す正しい英文はどれですか。", to: 3, opts: [
        { t: "My teacher gave me some good advice.", ok: true, why: "advice は数えられない名詞です。「いくつか」は some で表し、s は付けません。" },
        { t: "My teacher gave me some good advices.", why: "「いくつか」につられて s を付けています。advice は複数形になりません。" },
        { t: "My teacher gave me a good advice.", why: "advice には a も付きません。1 つだと言うなら a piece of good advice です。" },
        { t: "My teacher gave me several good advice.", why: "several は「いくつかの」で、後ろには数えられる名詞の複数形が来ます。" } ] } },

    { name: "いっしょに使う語",
      body: [
        "「薬を飲む」は take medicine と言います。「飲む」を drink と覚えていても、薬には take を使います。「語のつながりと言いかえ」の単元で見た組を、書くときに使います。名詞を先に決めて、相手の動詞を選びます。",
        "「する」の組：do my homework（宿題をする）、make a mistake（間違いをする）、play tennis（テニスをする）、have a dream（夢を見る）。",
        "「教える」の組：teach me English（教科ややり方を教える）、tell me your address（住所を教える）、show me the way（いっしょに行ったり、指でさしたりして道を教える）。道を口で説明するなら、tell me the way です。",
        "「書く」と「言う」の組：write a letter（手紙など、文字を書く）、draw a map（線で絵や図をかく）、tell a lie（うそを言う）、say hello（あいさつを言う）。",
        "「強い、激しい」の組：heavy rain（激しい雨）、a strong wind（強い風）、heavy traffic（多い交通量）。",
        "「電車に傘を忘れた」は I left my umbrella on the train. です。「どこに」を言うときは、書き言葉では forget でなく leave を使うのがふつうです。" ],
      ex: { q: "英文を紙に書いてから、2 行目から開いて比べなさい。「道に迷ったので、駅員に地図をかいてほしいと頼んだ」",
        steps: [
          ["書く前に：組になる語を思い出す", "「道に迷う」「地図をかく」を、1 語ずつ置きかえないようにします。"],
          ["「道に迷った」：I got lost", "lost は「迷った」という形容詞です。get lost で 1 組です。"],
          ["「〜してほしいと頼んだ」：asked a station worker to", "ask 人 to do の型です。たまたまいた駅員の 1 人なので a を付けます。"],
          ["「地図をかく」：draw me a map", "地図は線でかくので draw です。write は文字を書くときに使います。"] ],
        a: "I got lost, so I asked a station worker to draw me a map.\nまたは I lost my way, so I asked a station worker to draw a map for me." },
      check: { type: "choice", q: "「私は、同じ間違いを 2 度した」 （　）に入る語はどれですか。 I (　) the same mistake twice.", to: 4, opts: [
        { t: "made", ok: true, why: "「間違いをする」は make a mistake です。" },
        { t: "did", why: "「する」を do に置きかえた形です。mistake の相手は make です。辞書にも、do a mistake と言わないと書いてあります。" },
        { t: "played", why: "play は、スポーツや楽器、遊びを「する」ときに使います。" },
        { t: "took", why: "take は「薬を飲む」「写真をとる」などの相手です。mistake とは組になりません。" } ] } },

    { name: "「こと」「の」「ように」",
      body: [
        "「泳ぐことが好きだ」「弟が泳げることを知っている」「弟が言ったことを覚えている」。同じ「こと」でも、英語は別の形になります。",
        "**すること**なら to do か doing です。I like swimming. / It is important to get up early.（早起きすることは大切だ）。",
        "**〜という事実**なら that です。I know that my brother can swim. 後ろには、欠けた所のない文が来ます。",
        "**したこと、言ったことの中身**なら what です。I remember what my brother said. です。関係詞の単元で見たとおり、said の「何を」が抜けています。",
        "「の」も同じように分けます。「私が買ったのは、この本だ」は What I bought was this book.、「妹が歌うのを聞いた」は I heard my sister sing. です。",
        "「こと」を 1 語で訳さない形もあります。「行ったことがある」は have been、「行くことにした」は decided to go、「行くことがある」は sometimes go です。",
        "「ように」は 4 つに分けます。目的なら so that S can …（〜できるように）。似ているなら like a bird（鳥のように）、as I said（言ったように）。頼みごとなら tell 人 to do。変わったことなら learn to do（〜できるようになる）や come to like（好きになる）です。become の後ろに to do は置けません。" ],
      ex: { q: "英文を紙に書いてから、2 行目から開いて比べなさい。「遅れないように早く家を出たのに、電車が止まっていることを知らなかった」",
        steps: [
          ["書く前に：「ように」と「こと」の種類を決める", "目的か、似ていることか。事実か、中身か。"],
          ["「遅れないように」：so that I would not be late", "目的の「ように」です。so as not to be late でもかまいません。"],
          ["「止まっていること」：that the trains were not running", "事実の「こと」なので that です。「止まっている」は「走っていない」と言いかえました。"],
          ["「のに」：but", "前後が逆の向きなので、but でつなぎます。Although を使うなら、but は付けません。"] ],
        a: "I left home early so that I would not be late, but I did not know that the trains were not running.\nまたは I left home early so as not to be late, but I did not know that the trains had stopped running." },
      check: { type: "choice", q: "「弟が言ったことは本当だった」を表す正しい英文はどれですか。", to: 5, opts: [
        { t: "What my brother said was true.", ok: true, why: "「言ったこと」は、言った中身です。said の「何を」が抜けているので what を使います。" },
        { t: "That my brother said was true.", why: "that の後ろには、欠けた所のない文が要ります。said の「何を」が足りません。" },
        { t: "What did my brother say was true.", why: "疑問文の語順です。文の一部になるときは、what の後ろを主語、動詞の順にします。" },
        { t: "My brother said that it was true.", why: "「弟は、それは本当だと言った」という別の意味です。本当かどうかを決めているのが、弟になっています。" } ] } },

    { name: "かたい言葉をほどく",
      body: [
        "「睡眠不足は集中力の低下を招く」。sleep shortage や concentration decline と 1 語ずつ探すと、手が止まります。友達に話すつもりで言い直すと、「よく眠らないと、集中できない」です。これなら If you do not sleep well, you cannot concentrate. と書けます。",
        "かたい日本語は、短い文が名詞に縮んだものです。もとの文に戻すと、知っている単語で書けます。",
        "**手順 1　名詞を「どうする」「どんなだ」に戻す。**「健康の重要性」は「健康がどれほど大切か」で、how important health is です。",
        "**手順 2　だれがするのかを足す。**「人口の減少」は「町に住む人の数が減っている」です。",
        "**手順 3　たとえは、意味に戻す。**「祖父は口が重い」は「祖父はあまり話さない」です。My grandfather does not talk much. とします。",
        "言いかえたら、もとの文と比べます。だれが、否定、程度（とても、少し）、時の 4 つが変わっていなければ、使ってかまいません。" ],
      ex: { q: "英文を紙に書いてから、2 行目から開いて比べなさい。「試合に負けて、練習不足を痛感した」",
        steps: [
          ["書く前に：「練習不足」と「痛感」をほどく", "友達に話すつもりの言葉に直します。"],
          ["「試合に負けて」：私たちは試合に負けた。それで", "主語を「私たち」と決めます。When we lost the game と書けます。「私」一人の試合と考えて I にしてもかまいません。"],
          ["「練習不足」：十分に練習していなかった", "名詞を「どうする」に戻します。負けた時より前のことなので had not practiced enough です。"],
          ["「痛感した」：はっきり分かった", "realized で書けます。程度を落とさないように clearly などを足します。"] ],
        a: "When we lost the game, we realized very clearly that we had not practiced enough.\nまたは Losing the game made me realize very clearly that I had not practiced enough." },
      check: { type: "choice", q: "「その町は、急速な人口の減少に直面している」と同じことを表す正しい英文はどれですか。", to: 6, opts: [
        { t: "The number of people in the town is falling rapidly.", ok: true, why: "「町の人の数が、速く減っている」とほどいています。「直面している」は、いま起きていることなので進行形で表せます。" },
        { t: "The people in the town are getting smaller rapidly.", why: "人の体が小さくなっていくという意味です。減るのは人の数です。" },
        { t: "The number of people in the town is very small.", why: "いま少ないと言っているだけです。減っていることが出ていません。" },
        { t: "The people in the town are falling down rapidly.", why: "町の人が次々に転んでいるという意味です。「何が減るのか」を主語にします。" } ] } },

    { name: "長い文を 2 つに分ける", fig: "kakuwakeru",
      body: [
        "図の日本文は、本の説明、忘れたこと、電話したこと、今の様子が 1 つにつながっています。英語も 1 文にすると、主語と動詞の組がいくつも重なり、間違えやすくなります。",
        "日本語が 1 文でも、英語は 2 文や 3 文でかまいません。1 文に 1 つか 2 つのことを書きます。",
        "**切る所**は、「〜て、」「〜が、」「〜ので、」です。名詞の前の長い説明も、先に別の文に出せます。",
        "切ったら、後の文にも主語を置きます。日本語では省かれていることが多い所です。前に出た物は it や they で受けます。",
        "**つながり**は残します。原因なら so や because、逆の向きなら but です。文を分けて However, … と始めることもできます。",
        "コンマだけで 2 つの文をつなぐのは誤りです。It was late, I went home. は、It was late, so I went home. か It was late. I went home. に直します。however は副詞なので、コンマを付けても 2 つの文をつなげません。",
        "書き言葉では、Because … だけで文を終わらせません。前の文につなぐか、This is because … とします。" ],
      ex: { q: "英文を紙に書いてから、2 行目から開いて比べなさい。「祖母が毎朝水をやっていた庭の木は、家を建てかえるときに切られてしまったが、根から新しい芽が出てきた」",
        steps: [
          ["書く前に：切る所を 1 つ決める", "名詞の前の長い説明と、「〜が、」に目を付けます。"],
          ["切る所：「…水をやっていた庭の木は」／「…切られてしまったが」", "説明を 1 文目に出し、残りを 2 文目にします。"],
          ["1 文目：祖母は、毎朝、庭の木に水をやっていた", "過去の習慣なので used to を使います。初めて出る木なので a tree です。"],
          ["2 文目の主語：It", "切られたのは木です。前に出たので It で受けます。"],
          ["「出てきた」：have come up", "今もその芽があるので、現在完了にします。new shoots は「新しい芽」です。"] ],
        a: "My grandmother used to water a tree in the garden every morning. It was cut down when we rebuilt our house, but new shoots have come up from the roots.\nまたは My grandmother used to water a tree in the garden every morning. When we rebuilt our house, the tree was cut down. Now new shoots have come up from its roots." },
      check: { type: "choice", q: "「駅で道をたずねた人が、店まで連れて行ってくれたので、約束の時間に間に合った」を分けて書きました。正しいものはどれですか。", to: 7, opts: [
        { t: "I asked a man the way at the station. He took me to the shop, so I was on time.", ok: true, why: "名詞の前の説明を 1 文目に出し、2 文目の主語を He と補っています。原因は so でつないでいます。" },
        { t: "I asked a man the way at the station. And took me to the shop, so I was on time.", why: "2 文目に主語がありません。連れて行ったのはだれかを、He と書きます。" },
        { t: "I asked a man the way at the station, he took me to the shop, I was on time.", why: "3 つの文を、コンマだけでつないでいます。ピリオドで切るか、so などを入れます。" },
        { t: "I asked a man the way at the station. Because he took me to the shop. I was on time.", why: "Because … だけで文が終わっています。Because he took me to the shop, I was on time. とつなぎます。" } ] } },

    { name: "見直しの順番",
      body: [
        "書いた英文を、ただ読み返しても、間違いはなかなか見つかりません。一度に全部を見ようとするからです。見る点を 1 つに決めて、5 回読みます。",
        "**1 回目：中身。**もとの日本語を区切り、どの部分も英文に出ているかを見ます。否定や「だけ」「もう」は落としやすい所です。",
        "**2 回目：主語と動詞。**動詞に線を引き、その主語を指でさします。he や she に合わせる s、時、be 動詞の抜けを見ます。",
        "**3 回目：動詞の後ろ。**前置詞が要るか、to do か doing かを見ます。",
        "**4 回目：名詞。**名詞に丸を付け、a、the、複数の s、my などのどれを付けるか、何も付けないかを 1 つずつ決めます。",
        "**5 回目：つづりと記号。**大文字、ピリオド、コンマだけのつなぎを見ます。",
        "中身から見るのは、先に s を直しても、文ごと書きかえることになればむだになるからです。直した所は、種類を書きとめておきます。自分がいつも間違える所が分かれば、次はそこから見られます。" ],
      ex: { q: "この単元のまとめです。英文を紙に書き、5 回見直してから、2 行目から開いて比べなさい。「おととい買ったばかりの傘を、もう電車に忘れてきた。妹に話すと、今年になってこれで 3 本目だと笑われた」",
        steps: [
          ["書く前に：書かれていない主語を決める", "だれが忘れ、だれが話し、だれが笑ったのかを考えます。"],
          ["要点 1　傘を買った文と、忘れた文に分ける", "I bought an umbrella … , but … とつなげます。初めて出る傘は an、2 度目は it です。"],
          ["要点 2　電車に忘れた：left it on the train", "「どこに」があるので leave を使います。「もう」の already を落とさないようにします。"],
          ["要点 3　妹に話すと：When I told my sister", "tell は人をすぐ後ろに置きます。told to my sister とはしません。"],
          ["要点 4　笑われた：she laughed at me and said that …", "笑ったのも、3 本目だと言ったのも妹です。主語を妹にすると、受け身を使わずに書けます。"],
          ["要点 5　これで 3 本目：the third one I had lost this year", "「私がなくした 3 本目の傘」と考えます。said が過去なので had lost にします。"] ],
        a: "I bought an umbrella the day before yesterday, but I have already left it on the train. When I told my sister, she laughed at me and said that it was the third one I had lost this year." },
      check: { type: "choice", q: "「沖縄へ行く計画を話すと、母は情報をたくさん見つけてくれて、そこで撮った写真も見せてくれた」を英文にしました。直すべき行はどれですか。", to: 8, opts: [
        { t: "② she found a lot of informations for me", ok: true, why: "information は数えられない名詞です。a lot of information と、s を付けずに書きます。4 回目の、名詞の見直しで見つかります。" },
        { t: "① When I told my mother about my plan to visit Okinawa,", why: "正しい行です。tell 人 about 〜 の型です。" },
        { t: "③ and showed me some pictures", why: "正しい行です。she を主語にして、found と showed が並んでいます。" },
        { t: "④ that she had taken there.", why: "正しい行です。写真を撮ったのは、見せたときより前なので had taken です。" } ] } }
  ],

  points: [
    ["書く前に「だれが、どうする」に直す。「〜は」が主語とは限らない。", "いつも最初にします。人の話なら I、you、people など、時間や天気や距離の話なら it です。だれがしたかを言わなくてよいときは、受け身にします。"],
    ["動詞は、後ろの型ごと選ぶ。tell 人 to do、say that …、explain to 人。", "日本語の「に」「を」「について」から前置詞を決めないようにします。型に自信がなければ、知っている動詞に取りかえます。"],
    ["時は、いつのことか、どの時から見るか、途中か状態か、の順に決める。", "日本語が「た」「ている」で終わるときに使います。「着いたら」の「た」のように、これからのこともあります。"],
    ["名詞は、数えられるか、1 つか、どれか分かるか、の順に決める。", "名詞を書くたびに使います。by bus のような決まった形には当てはまりません。"],
    ["「こと」は、すること（to do・doing）、事実（that）、中身（what）に分ける。", "「の」にも使えます。後ろの文に「何を」などが抜けていれば what です。「〜したことがある」のように、1 語で訳さない形もあります。"],
    ["かたい名詞は、「だれが、どうする」の短い文に戻す。", "「〜の重要性」「〜不足」「〜の減少」やたとえに使います。だれが、否定、程度、時の 4 つは変えません。"],
    ["長い文は切って、後の文に主語を補い、つなぐ語を残す。", "「〜て」「〜が」「〜ので」や、名詞の前の長い説明がある文で使います。短い文まで細かく切ると、つながりが見えなくなります。"],
    ["見直しは、中身、主語と動詞、動詞の後ろ、名詞、つづりの順に 5 回。", "書き終えたら必ずします。時間がなければ、2 回目の主語と動詞を先に見ます。"]
  ],

  basic: [
    { type: "choice", q: "「きのうは風が強かった」を表す正しい英文はどれですか。", to: 0, opts: [
      { t: "It was very windy yesterday.", ok: true, why: "天気の話なので it を主語にします。The wind was strong yesterday. でも正しい文です。" },
      { t: "Yesterday was a strong wind.", why: "「きのう＝強い風」という文になります。「きのうは」は主語でなく、「いつ」を表しています。" },
      { t: "Yesterday had very strong.", why: "had の後ろに名詞がありません。strong は形容詞なので、「何を」の役ができません。" },
      { t: "The wind was strongly yesterday.", why: "strongly は副詞なので、be 動詞の後ろで「どんなだ」を表せません。was strong とします。" } ] },
    { type: "word", q: "「ここから駅まで、歩いて 15 分かかる」 （　）に 1 語を入れなさい。 (　) takes fifteen minutes to walk from here to the station.", ans: ["It"], to: 0,
      traps: [["I", "takes は、I に合う形ではありません。かかる時間を言うときは、時間の it を主語にします。"], ["There", "There は「〜がある」の文を作る語です。時間がかかるときは it です。"], ["Here", "Here は「ここに」という副詞なので、主語になりません。"], ["You", "takes は、you に合う形ではありません。時間の it を主語にします。"]],
      after: "時間がかかるときは It takes 〜 to do です。it は、後ろの to walk 以下を指しています。" },
    { type: "order", q: "「母は私に、もっと早く寝るように言った」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語が最後です。", to: 1,
      items: ["My mother", "told", "me", "to go", "to bed", "earlier."],
      why: "My mother told me to go to bed earlier. tell 人 to do の型です。寝るのは me なので、me を to go の前に置きます。" },
    { type: "word", q: "「おじ夫婦は、結婚して 20 年になる」 （　）に be 動詞を正しい形にして、2 語で入れなさい。 My uncle and aunt (　) married for twenty years.", ans: ["have been"], to: 2,
      traps: [["are", "for twenty years は、20 年前から今までの長さです。現在形では表せません。"], ["were", "were だと、今は夫婦でないように読めます。今まで続いているので、現在完了にします。"], ["has been", "主語はおじとおばの 2 人なので、have にします。"], ["had been", "had は、過去のある時まで続いていたことを表します。ここでは今まで続いています。"], ["are being", "結婚している状態は、動作の途中ではありません。進行形にしません。"]],
      after: "be married は「結婚している」という状態です。20 年前から今まで続いているので、have been married とします。" },
    { type: "choice", q: "「私は犬（という動物）が好きだ」を表す正しい英文はどれですか。", to: 3, opts: [
      { t: "I like dogs.", ok: true, why: "犬の仲間の全体を言うので、複数形にして the を付けません。" },
      { t: "I like dog.", why: "dog は数えられる名詞なので、何も付けずに 1 語では置けません。動物でなく、犬の肉のことのようにも聞こえます。" },
      { t: "I like the dog.", why: "the があるので、聞く人にも分かる、ある 1 匹の犬の話になります。" },
      { t: "I like a dog.", why: "「ある 1 匹の犬が好きだ」と聞こえます。仲間の全体を好きだと言うときは、dogs にします。" } ] },
    { type: "digits", q: "相手が初めて聞く話として、次の内容を英語で書く。[ア]、[イ]、[ウ] に入るものを選べ。「おじは、古い車を 1 台持っている。毎週日曜に、その車を洗う。古い車というものは手入れがたくさん要る、と言う。」\nMy uncle has [ア] old car. He washes [イ] car every Sunday. He says that old [ウ] need a lot of care.", ans: { "ア": 1, "イ": 2, "ウ": 1 }, to: 3,
      sets: [ { for: ["ア", "イ"], rep: true, opts: ["a", "an", "the", "何も付けない"] }, { for: ["ウ"], opts: ["car", "cars", "a car", "the car"] } ],
      traps: [["ア", 0, "1 台で初めて出る、という考えは合っています。次の old が母音で始まるので、an にします。"], ["ア", 2, "相手はまだ、どの車か知りません。初めて出るときは the にしません。"], ["ア", 3, "car は数えられる名詞です。1 台なら、何も付けずに置けません。"], ["イ", 0, "a car だと、どれか別の 1 台を洗うように読めます。前の文に出た車なので the です。"], ["イ", 1, "前の文に出た車なので the です。car は子音で始まるので、an も付きません。"], ["イ", 3, "car は数えられる名詞です。何も付けずに 1 台を表せません。"], ["ウ", 0, "車の仲間の全体を言うので、複数形にします。後ろの need に s がないことからも分かります。"], ["ウ", 2, "old の後ろに a は置けません。後ろの need は、複数の主語に合う形です。"], ["ウ", 3, "old の後ろに the は置けません。仲間の全体を言うので、複数形にします。"]],
      after: "初めて出る 1 台は an old car、前の文に出た車は the car です。「古い車というもの」は仲間の全体なので、複数形の old cars にします。" },
    { type: "choice", q: "「あなたの電話番号を教えてください」を表す正しい英文はどれですか。", to: 4, opts: [
      { t: "Please tell me your phone number.", ok: true, why: "番号や名前などを「教える」は、伝えるということなので tell です。" },
      { t: "Please teach me your phone number.", why: "teach は、教科ややり方を習わせるときに使います。番号を伝えるのは tell です。" },
      { t: "Please say me your phone number.", why: "say のすぐ後ろに人は置けません。" },
      { t: "Please explain me your phone number.", why: "explain のすぐ後ろに人は置けません。番号について、くわしい説明を求める文でもありません。" } ] },
    { type: "choice", q: "「祖母は、スマートフォンを使えるようになった」を表す正しい英文はどれですか。", to: 5, opts: [
      { t: "My grandmother has learned to use a smartphone.", ok: true, why: "習って「できるようになる」は learn to do です。今も使えるので、現在完了が合います。" },
      { t: "My grandmother has become to use a smartphone.", why: "「〜になる」を become に置きかえた形です。become の後ろに to do は置けません。" },
      { t: "My grandmother used to use a smartphone.", why: "used to は「昔は使っていた」です。今は使っていないことになります。" },
      { t: "My grandmother is like using a smartphone.", why: "「ように」を like に置きかえた形です。like は「〜に似ている」で、変わったことを表しません。" } ] },
    { type: "word", q: "「祖父が階段をのぼれるように、私は明かりをつけた」 （　）に 1 語を入れなさい。 I turned on the light (　) that my grandfather could go up the stairs.", ans: ["so"], to: 5,
      traps: [["like", "like は「〜に似ている」の「ように」です。ここは目的を表しています。"], ["as", "as は「言ったように」などの「ように」です。that とは組になりません。"], ["for", "for の後ろに that の節は置けません。目的は so that で表します。"], ["in order", "in order that も目的を表しますが、2 語です。1 語なら so です。"], ["such", "such that は程度を表す言い方です。目的の「ように」は so that です。"]],
      after: "目的の「〜できるように」は so that S can … です。turned が過去なので、can も could になっています。" },
    { type: "order", q: "「私が驚いたのは、町がとても静かだったことだ」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 5,
      items: ["What", "surprised me", "was", "that the town", "was so quiet."],
      why: "What surprised me was that the town was so quiet. 「驚いたの」は「私を驚かせたもの」と考えて what、「静かだったこと」は事実なので that です。" },
    { type: "multi", q: "「祖父は口数が少ない」を表す正しい英文を、2 つ選びなさい。", to: 6, opts: [
      { t: "My grandfather does not talk much.", ok: true, why: "「あまり話さない」とほどいています。いちばん書きやすい形です。" },
      { t: "My grandfather is a man of few words.", ok: true, why: "a man of few words は「口数の少ない人」という決まった言い方です。正しい訳は 1 つとは限りません。" },
      { t: "My grandfather has a small mouth.", why: "口の大きさの話になります。「口数」は、話す量のことです。" },
      { t: "My grandfather has only a few mouths.", why: "口が 2、3 個しかないという意味です。1 語ずつ置きかえると、こうなります。" },
      { t: "My grandfather does not know many words.", why: "知っている単語が少ないという意味です。話す量のことではありません。" } ] },
    { type: "choice", q: "「雨が降っていたが、傘を持っていなかった」を表す正しい英文はどれですか。", to: 7, opts: [
      { t: "It was raining. However, I did not have an umbrella.", ok: true, why: "however は副詞なので、ピリオドで文を分けてから使います。It was raining, but I did not … でも正しい文です。" },
      { t: "It was raining, however, I did not have an umbrella.", why: "however を but と同じように使っています。however は 2 つの文をつなげないので、コンマだけでつないだことになります。" },
      { t: "Although it was raining, but I did not have an umbrella.", why: "Although だけで 2 つの文がつながります。but を重ねません。" },
      { t: "It was raining I did not have an umbrella.", why: "2 つの文を、区切りもつなぐ語もなしに並べています。" } ] },
    { type: "choice", q: "「駅の前にとめてある自転車のほとんどは、近くの学校に通う生徒のものだ」を英文にしました。直すべき行はどれですか。", to: 8, opts: [
      { t: "③ belongs to students", ok: true, why: "主語は Most of the bicycles で、複数です。belong to とします。すぐ前の the station に合わせないように、主語を指でさして確かめます。" },
      { t: "① Most of the bicycles", why: "正しい行です。「自転車のほとんど」は most of the の後ろを複数形にします。" },
      { t: "② parked in front of the station", why: "正しい行です。「とめられている」という過去分詞が、bicycles を後ろから説明しています。" },
      { t: "④ who go to a school near here.", why: "正しい行です。who は students を受けるので、go に s は付きません。" } ] },
    { type: "digits", q: "次の 3 つの内容を英語で書く。空欄に入るものを、それぞれ選べ。\n「私には兄が 2 人いる。1 人は医者で、もう 1 人は料理人だ。」\nI have two brothers. One is a doctor, and [ア] is a cook.\n（店で）「このかばんは重すぎます。別のを 1 つ見せてください。」\nThis bag is too heavy. Please show me [イ].\n「クラスには、電車で来る人もいれば、自転車で来る人もいる。歩いて来る人も少しいる。」\nIn my class, some students come to school by train, and [ウ] come by bicycle. A few walk.", ans: { "ア": 1, "イ": 0, "ウ": 2 }, to: 3,
      sets: [ { for: ["ア", "イ", "ウ"], opts: ["another", "the other", "others", "the others"] } ],
      traps: [["ア", 0, "another は、どれと決まっていない別の 1 つです。兄は 2 人なので、残りの 1 人はだれのことか決まります。"], ["ア", 2, "others は 2 人以上です。後ろの動詞も is です。"], ["ア", 3, "the others は、残りが 2 人以上のときに使います。後ろの動詞も is です。"], ["イ", 1, "the other は、残りが 1 つに決まるときに使います。店には、かばんがいくつもあります。"], ["イ", 2, "others は 2 つ以上です。「別のを 1 つ」なので合いません。"], ["イ", 3, "the others だと、残りのかばんを全部見せてもらうことになります。"], ["ウ", 0, "another は 1 人です。後ろの come は、複数の主語に合う形です。"], ["ウ", 1, "the other は 1 人です。後ろの come は、複数の主語に合う形です。"], ["ウ", 3, "the others だと、残りの全員が自転車で来ることになります。歩いて来る人もいるので合いません。"]],
      after: "残りが 1 人に決まるので the other、どれと決まっていない別の 1 つなので another、残りの一部なので others です。残りの数と、決まっているかどうかを、日本語の「もう 1 人」「別の」だけで決めずに確かめます。" }
  ],

  kyote: [
    { id: "bench", title: "ベンチを増やす作文の下書き", min: 10,
      lead: [
        "You are writing an essay for your English class. Your teacher has read your first draft and written four comments. You are now making the essay better, using the comments.",
        "**More Benches on Our Streets**",
        "My grandmother loves walking, but she has stopped going to the market near her house. It is only 800 meters away, but there is not one bench on the way. I think that our town should put more benches along its streets. I have three reasons.",
        "First, benches help people walk more. Many older people can walk for ten minutes, but not for twenty. **(1)** ＿＿ If there is a place to sit halfway, they can rest and then go on. Walking a little farther every day is good for their health, too.",
        "Second, benches bring people together. Last month, I was sitting on a bench by the river with my dog when a woman with a small white dog sat down next to me. We started talking. I was surprised to learn that **(2)** __it__ had been just behind mine for ten years, because we had never spoken to each other. Now we often walk our dogs together.",
        "Third, benches are good for small shops. People who sit down look around, and some of them notice a shop that they have never visited. **(3)** ＿＿ When more people stop on a street, more people buy something there.",
        "In conclusion, our town should put more benches along its streets. **(4)** __Benches are very good.__ Let's start with the road to the market. I want to walk there with my grandmother again.",
        "**Your teacher's comments**",
        "(1) You jump from the problem to the answer. What happens to these people now? Add a sentence.",
        "(2) “It” is not clear here. Use a noun.",
        "(3) Can you give a fact that supports this reason?",
        "(4) This is too simple. Write a sentence that brings your three reasons together.",
        "**Overall comment:** Your own stories make your ideas easy to follow. Fix these four points, and your essay will be even better." ],
      qs: [
        { type: "choice", q: "Based on comment (1), which sentence should you add at (1)?", to: 7, opts: [
          { t: "Without a place to rest, they often decide to stay home.", ok: true, why: "「20 分は歩けない」の次に、「休む所がないので、家にいることになる」と、今の様子をつないでいます。後ろの If there is a place to sit halfway（途中に座る所があれば）にもつながります。" },
          { t: "Most people can walk one kilometer in twenty minutes.", why: "ふつうの人が歩ける長さの話です。長く歩けないお年寄りに何が起きているかを答えていません。" },
          { t: "However, they enjoy talking with people on the bus.", why: "however で向きを変えていますが、バスの話は、歩くことと関係がありません。" },
          { t: "For this reason, they walk for twenty minutes every day.", why: "直前の「20 分は歩けない」と逆のことを言っています。" } ] },
        { type: "choice", q: "Based on comment (2), which is the best way to rewrite (2)?", to: 0, opts: [
          { t: "her house", ok: true, why: "10 年間、mine のすぐ後ろにあったものです。mine は my house で、近くに住んでいたのに話したことがなかったから驚いた、とつながります。" },
          { t: "her dog", why: "it を、近くに出てくる dog と読んでいます。犬が 10 年間、私の犬の後ろにいたことになります。" },
          { t: "the bench", why: "mine は my bench になりますが、私はベンチを持っていません。" },
          { t: "the river", why: "mine は my river になり、意味が通りません。話したことがなかったから驚いた、ともつながりません。" } ] },
        { type: "choice", q: "Based on comment (3), which sentence should you add at (3)?", to: 6, opts: [
          { t: "A bakery on Station Street got 20 percent more customers after a bench was put near it.", ok: true, why: "ベンチを置いた後に客が増えたという事実です。「ベンチは店のためになる」という理由を、直に支えています。" },
          { t: "The benches on Station Street were made by high school students.", why: "ベンチの話ですが、だれが作ったかは、店の客が増えることと関係がありません。" },
          { t: "A bakery on Station Street sells over thirty kinds of bread.", why: "店の紹介です。ベンチがどう役立つのかが出ていません。" },
          { t: "The owner of a bakery on Station Street is too busy to sit on a bench.", why: "店の人が座るかどうかの話です。客のことを言っていません。" } ] },
        { type: "choice", q: "Based on comment (4), which is the best sentence to replace (4)?", to: 6, opts: [
          { t: "They help us walk farther, make new friends, and support small shops.", ok: true, why: "very good の中身を、遠くまで歩ける、新しい友達ができる、小さな店を助ける、という 3 つの動詞にほどいています。" },
          { t: "They help older people walk farther and stay healthy.", why: "1 つ目の理由だけです。コメントは 3 つをまとめるように言っています。" },
          { t: "They help us walk, talk, and shop, but parks need them more.", why: "3 つに触れていますが、終わりで「道より公園のほうが必要だ」と言い、作文の意見と合いません。" },
          { t: "They are cheap, strong, and easy to clean.", why: "3 つ並んでいますが、どれも作文に書いていないことです。" } ] }
      ] },

    { id: "yasai", title: "野菜の箱の案内を直す", min: 10,
      lead: [
        "You are a member of the gardening club at your school. The club gives away vegetables. You have written a notice in English for families from other countries. Ms. Reed, an English teacher, has read your first draft and written some comments. You are now making the notice better, using her comments.",
        "**Free Vegetables from Our Garden**",
        "Our club grows tomatoes, cucumbers, and eggplants behind the gym. In summer we have more than we can eat, so we put some of them in a wooden box by the front gate. If you live in this town, you are welcome to take some home. Please follow these steps.",
        "Step 1: Look for the green flag on the box. When the flag is up, the box is open. We put the flag up at three on Tuesdays and Fridays, when our club meets. At five, we take it down and carry the box inside. **(1)** ＿＿",
        "Step 2: Choose your vegetables and put them in your own bag. Last summer, a few people filled large bags, and the box was empty in ten minutes. This year, **(2)** __can take three__. A family of six has the same limit as a family of two: for example, two tomatoes and one cucumber.",
        "Step 3: Open the notebook next to the box. Write the date, and then write **(3)** __it__. You do not have to write your name. We will use the notebook to decide how many plants of each kind to grow next year.",
        "Step 4: Wash the vegetables well at home. We do not use any chemicals, so bugs sometimes eat them, too. Some of the vegetables have a strange shape, but they taste just as good as the ones in **(4)** __shops and if you find a hole please cut that part off__.",
        "We hope you will enjoy them!",
        "**Ms. Reed's comments**",
        "(1) Busy readers may miss the important point. Add a sentence that tells them when they can come.",
        "(2) There is no subject. Who can take three of what?",
        "(3) “It” is not clear. What should people write?",
        "(4) This sentence is too long. Make two sentences here, but do not change the meaning.",
        "**Overall comment:** Your steps are in a good order. After you fix these four points, let's put the notice on the box." ],
      qs: [
        { type: "choice", q: "Based on comment (1), which sentence should you add at (1)?", to: 2, opts: [
          { t: "Please come between three and five on Tuesday or Friday.", ok: true, why: "旗が上がるのは火曜と金曜の 3 時、下ろすのは 5 時です。その間だけ箱が開いています。" },
          { t: "Please come on any day from Tuesday to Friday.", why: "from Tuesday to Friday は「火曜から金曜まで」で、水曜と木曜も入ります。旗が上がるのは、火曜と金曜の 2 日だけです。" },
          { t: "Please come before our club meets at three.", why: "旗を上げるのは、部活が始まる 3 時です。その前は、箱が開いていません。" },
          { t: "Please come after five and look for the box inside.", why: "5 時は、旗を下ろして箱をしまう時です。その後は、箱が開いていません。" } ] },
        { type: "choice", q: "Based on comment (2), which is the best way to rewrite (2)?", to: 0, opts: [
          { t: "each family can take up to three vegetables", ok: true, why: "次の文に、6 人の家族も 2 人の家族も同じ数までだとあります。トマト 2 個とキュウリ 1 本で 3 個なので、「1 つの家族が 3 個まで」です。" },
          { t: "each person can take up to three vegetables", why: "1 人 3 個だと、6 人の家族は 18 個まで取れます。次の文の「6 人の家族も 2 人の家族も同じ」と合いません。" },
          { t: "each family can take three kinds of vegetables", why: "3 種類になっています。例のトマト 2 個とキュウリ 1 本は 2 種類で、数えると 3 個です。" },
          { t: "each family must take at least three vegetables", why: "at least three は「少なくとも 3 個」です。limit（これより多くは取れない数）と、向きが逆です。" } ] },
        { type: "choice", q: "Based on comment (3), which is the best way to rewrite (3)?", to: 3, opts: [
          { t: "which vegetables you took and how many", ok: true, why: "どの野菜がいくつ持ち帰られたかが分かれば、来年、それぞれを何本育てるかを決められます。" },
          { t: "the names of your family members", why: "次の文に、名前は書かなくてよいとあります。" },
          { t: "how many people live in your house", why: "家族の人数からは、どの野菜を多く育てればよいかが分かりません。" },
          { t: "how you cooked the vegetables at home", why: "書くのは、野菜を取る時です。まだ料理をしていません。" } ] },
        { type: "choice", q: "Based on comment (4), which is the best way to rewrite (4)?", to: 7, opts: [
          { t: "shops. If you find a hole, please cut that part off", ok: true, why: "「形は変だが、味は同じ」と「穴があったら切る」の 2 つに分けています。意味も変わっていません。" },
          { t: "shops if you find a hole. Please cut that part off", why: "if の節が前の文に付いて、「穴があれば、おいしい」という意味になっています。" },
          { t: "shops. If you find a hole, please put the vegetable back", why: "もとの文は、穴の所だけを切り取るように頼んでいます。箱に戻すのではありません。" },
          { t: "shops, if you find a hole, please cut that part off", why: "コンマでつないだだけで、まだ 1 つの文です。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、直す文を選びました。二次では、日本語の文章を読んで、自分で英文を書きます。京大では、このサイトで調べた 2004〜2026 年度のうち 20 年分のどの年にも和文英訳があり、32 題のうち 25 題は、主語が書かれていない文を含んでいました。たとえや決まり文句を意味に戻す所も、26 題にあります。下の小問では、1 つの短い文章を 1 文ずつ英文にします。その後の題は、どれも和文英訳です。まず答案らんに自分の英文を書き、終わりの確認表と比べてください。書いた英文が英訳例と違っていても、確認表の要点が入っていて文法が正しければかまいません。「最後の日の長い列」では、「〜していたなら、…ですんだのではないか」を、過去の事実と違う仮定で書きます。「ほめられると困る人」では、書かれていない主語を補い、決まり文句を意味に戻してから英文にします。",
    ids: ["k-hikidashi", "k-ame", "k-onaka", "k-kikite", "k-kasa", "k-uwasa", "k-nioi", "k-annai", "k-heiten", "k-home"],
    bridge: [
      { type: "choice", q: "次の文章を英語にする。\n「ベランダでトマトを育て始めてから、天気予報を見る目が変わった。前は雨を嫌っていたのに、今は、しばらく降らないと心配になる。空が、少しだけ身近になった気がする。朝いちばんにするのは、実の色を確かめることだ。」\n1 文目を表す正しい英文はどれですか。", to: 6, opts: [
        { t: "Since I started growing tomatoes on my balcony, the way I look at weather forecasts has changed.", ok: true, why: "「見る目」を「見方」と読みかえています。始めた時は過去形、そこから今までの変化は現在完了です。" },
        { t: "Since I started growing tomatoes on my balcony, my eyes have changed to see weather forecasts.", why: "目そのものが変わったという意味になります。「見る目」はたとえなので、「見方」に戻します。" },
        { t: "Since I started growing tomatoes on my balcony, weather forecasts have changed the way they look.", why: "天気予報のほうの見た目が変わったという意味です。変わったのは、私の見方です。" },
        { t: "Since I started growing tomatoes on my balcony, the way I look at weather forecasts changes.", why: "育て始めた時から今までの変化を言うので、現在形の changes では合いません。has changed とします。" } ] },
      { type: "order", q: "同じ文章の 2 文目「前は雨を嫌っていたのに、今は、しばらく降らないと心配になる。」を表す英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 2,
        items: ["I used to", "dislike rain,", "but now", "I worry", "when it", "has not rained for a while."],
        why: "I used to dislike rain, but now I worry when it has not rained for a while. 嫌っていたのも、心配するのも「私」です。「しばらく降らない」は、少し前から今まで雨がないことなので、現在完了で表します。雨の話の主語は it です。" },
      { type: "choice", q: "同じ文章の 3 文目「空が、少しだけ身近になった気がする。」を英語にする前に、やさしい日本語に言いかえる。意味が変わらないものはどれですか。", to: 6, opts: [
        { t: "空のことを、前より少し、自分に関わりのあるものだと感じる。", ok: true, why: "天気を気にするようになった、という前の文につながります。I feel a little more connected to the sky than before. などと書けます。" },
        { t: "空が、前より少し低い所まで下がってきたように見える。", why: "「身近」を、距離の近さと取っています。変わったのは、私の感じ方です。" },
        { t: "空を飛ぶことが、前より少し簡単にできるような気がする。", why: "空を飛ぶ話は、文章に出てきません。" },
        { t: "空についての知識が、前よりずいぶん増えたと思っている。", why: "知識の量の話になっています。「少しだけ」も「ずいぶん」に変わりました。" } ] },
      { type: "choice", q: "同じ文章の 4 文目「朝いちばんにするのは、実の色を確かめることだ。」を表す正しい英文はどれですか。", to: 5, opts: [
        { t: "The first thing I do every morning is to check the color of the tomatoes.", ok: true, why: "「いちばんにするの」を the first thing I do、「確かめること」を to check としています。文章全体では「実」はトマトの実なので、tomatoes とします。" },
        { t: "The first thing I do it every morning is to check the color of the tomatoes.", why: "do の「何を」は the first thing です。it を足すと、目的語が 2 つになります。" },
        { t: "The first thing I do every morning is that the color of the tomatoes checks.", why: "that の節の主語が色になり、「色が確かめる」という意味です。確かめるのは「私」です。" },
        { t: "At first, I checked the color of the tomatoes every morning.", why: "at first は「初めのうちは」で、今は違うという意味になります。時も過去になっています。" } ] },
      { type: "multi", q: "続きの文「雨の音を聞くと、ほっとする。」を表す正しい英文を、2 つ選びなさい。", to: 1, opts: [
        { t: "I feel relieved when I hear the sound of rain.", ok: true, why: "ほっとするのは「私」です。日本語の順に近い、書きやすい形です。" },
        { t: "The sound of rain makes me feel relieved.", ok: true, why: "雨の音を主語にした形です。make 人 feel の型を使っています。同じ日本語から、正しい英文がいくつも作れます。" },
        { t: "When I hear the sound of rain makes me feel relieved.", why: "When の節は、makes の主語になれません。The sound of rain を主語にするか、When の節の後ろに I feel … と続けます。" },
        { t: "The sound of rain makes feel me relieved.", why: "make の後ろは、人、動詞のもとの形の順です。makes me feel とします。" },
        { t: "I relieve when I hear the sound of rain.", why: "relieve は「（人を）ほっとさせる」という他動詞です。自分がほっとするときは feel relieved です。" } ] }
    ]
  },

  miss: [
    ["「この町は坂が多い」を This town is a lot of hills. と書く", "is は「＝」です。何がどうなのかを考え、There are か has を使います。「〜は」を be 動詞に置きかえないようにします。", 0],
    ["切った後の文に、主語を書き忘れる", "「連れて行ってくれた」「もう届いた」のように、日本語で主語が省かれた所に印を付け、he や it を補います。", 7],
    ["He said me that … や He told that … と書く", "say のすぐ後ろに人は置けず、tell には人が要ります。He said that … か He told me that … とします。", 1],
    ["I bought bag. や some advices と書く", "数えられる名詞の 1 つには a を付け、数えられない名詞には a も s も付けません。名詞だけを順に見直します。", 3],
    ["「〜するようになった」を became to do と書く", "become の後ろには、名詞か形容詞を置きます。できるようになったなら learned to do、気持ちが変わったなら came to do です。", 5],
    ["「言ったこと」を that he said と書く", "that の後ろは、欠けた所のない文です。「何を」が抜けているので what he said とします。", 5],
    ["文を、コンマや however だけでつなぐ", "ピリオドで切るか、and、but、so などを入れます。however は、ピリオドの後で使います。", 7],
    ["漢字の言葉を、和英辞典で 1 語ずつ置きかえる", "先に「だれが、どうする」のやさしい日本語に直します。知っている単語だけで書ければ、間違いが減ります。", 6]
  ]
});
}
