/* 英語 接続詞と否定。英文、設問、解説、図はすべて自作。語法の確かめと答えは review/michi-eigo-setsuzoku.md */
{
const { make, seg, dot, txt } = FIGS.kit;

/* 図 1：until は 5 時まで続くこと、by は 5 時が期限。実際の時刻を動かして、約束と合うかを見る */
FIGS.setsuuntil = host => {
  const A = 3, B = 7, T = 5, hm = v => `${Math.floor(v)} 時${v % 1 ? "半" : ""}`;
  const S = { until: "I will stay here until five.", by: "I will come home by five." };
  return make(host, { id: "setsuuntil", label: "3 時から 7 時までの時の線。until は 5 時まで続く帯、by は 5 時までのどこか 1 点で表す", h: 150, state: { k: "until", t: 4 },
    controls: [{ type: "choice", id: "k", label: "until か by か", options: [["until", "until"], ["by", "by"]] }, { id: "t", label: "実際の時刻", min: 3.5, max: 6.5, step: .5, fmt: hm }],
    draw(x, w, h, st, c) {
      const L = 16, X = v => L + (v - A) / (B - A) * (w - 2 * L), Y = 116, u = st.k === "until", ok = u ? st.t >= T : st.t <= T, col = ok ? c.noki : c.red, late = st.t > 5.6;
      txt(x, S[st.k], [L, 16], c.ink, { b: 1, s: 15 });
      x.fillStyle = c.fill; x.fillRect(X(A), 58, X(T) - X(A), 40); seg(x, [X(T), 40], [X(T), Y], c.ink, 1.5, [4, 4]);
      txt(x, u ? "ここまで、ずっといる" : "この中の、いつか 1 度", [X(A), 46], c.sub, { s: 13 });
      if (u) seg(x, [X(A) + 4, 78], [X(st.t), 78], col, 8); dot(x, [X(st.t), 78], 8, col, c.paper);
      txt(x, u ? "帰った" : "着いた", [X(st.t) + (late ? 0 : 13), late ? 58 : 78], col, { b: 1, s: 13, a: late ? "center" : "left" });
      seg(x, [X(A), Y], [X(B), Y], c.ink, 2); for (let v = A; v <= B; v++) { seg(x, [X(v), Y - 4], [X(v), Y + 4], c.ink, 1.5); txt(x, v + " 時", [X(v), Y + 18], v === T ? c.ink : c.sub, { a: "center", s: 13, b: v === T }); }
    },
    read: st => st.k === "until" ? (st.t < T ? `${hm(st.t)}に帰った。5 時までずっといると言ったので、合わない。` : `${hm(st.t)}に帰った。5 時まではずっといたので、言ったことと合う。`) : (st.t <= T ? `${hm(st.t)}に家に着いた。5 時が期限なので、言ったことと合う。` : `${hm(st.t)}に家に着いた。5 時の期限を過ぎたので、合わない。`) });
};
FIG_TASKS.setsuuntil = ["時刻を 4 時に合わせ、until と by を切りかえて、言ったことと合うのはどちらかを見る", "until でも by でも、言ったことと合う時刻を 1 つ見つける"];

/* 図 2：5 つの明かりのうち、いくつついているか。3 つの文が合うかどうか */
FIGS.setsuzenbu = host => {
  const J = n => [["All of the lights are on.", n === 5 ? "○" : "×"], ["Not all of the lights are on.", n === 5 ? "×" : n ? "○" : "△"], ["None of the lights are on.", n ? "×" : "○"]];
  return make(host, { id: "setsuzenbu", label: "5 つの明かり。ついている数を変えると、All、Not all、None の 3 つの文のどれが合うかが変わる", h: 162, state: { n: 3 },
    controls: [{ id: "n", label: "ついている数", min: 0, max: 5, step: 1 }],
    draw(x, w, h, st, c) {
      const g = Math.min(56, (w - 20) / 5), x0 = w / 2 - g * 2;
      for (let i = 0; i < 5; i++) { const p = [x0 + g * i, 34], on = i < st.n; if (on) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; seg(x, [p[0] + 15 * Math.cos(a), p[1] + 15 * Math.sin(a)], [p[0] + 21 * Math.cos(a), p[1] + 21 * Math.sin(a)], c.red, 2); } dot(x, p, 10, on ? c.red : c.paper, on ? c.red : c.sub); }
      J(st.n).forEach(([s, m], i) => { const y = 84 + i * 28, on = m === "○"; txt(x, m, [18, y], on ? c.red : c.sub, { a: "center", b: 1, s: 16 }); txt(x, s, [36, y], on ? c.ink : c.sub, { b: on, s: 15 }); });
    },
    read: st => st.n === 5 ? "5 つともついている。All が合う。" : st.n ? `${st.n} つついている。全部ではないので Not all が合う。None は、1 つでもついていれば合わない。` : "1 つもついていない。None が合う。△ の Not all は、うそとまでは言えないが、聞いた人は「いくつかはついている」と受け取る。このときは None と言う。" });
};
FIG_TASKS.setsuzenbu = ["Not all の文が ○ になるのは、いくつのときかを全部調べる", "None の文が ○ になる数と比べ、日本語の「全部ついていない」がどちらに当たるかを考える"];

/* 図 3：not の届く範囲を切りかえると、したこととその理由が変わる */
FIGS.setsunot = host => {
  const V = { a: ["いいえ", "はい", "兄がそこで働いていたので、その仕事を引き受けなかった。"], b: ["はい", "いいえ", "その仕事を引き受けたのは、兄がそこで働いていたからではない。"] };
  return make(host, { id: "setsunot", label: "I didn't take the job because my brother worked there. の not が届く範囲を、because の前までと、because の節までとで切りかえる図", h: 172, state: { r: "a" },
    controls: [{ type: "choice", id: "r", label: "not が届く範囲", options: [["a", "because の前まで"], ["b", "because の節まで"]] }],
    draw(x, w, h, st, c) {
      const P = 8, W = Math.min(w - 2 * P, 300), H = st.r === "a" ? 34 : 68; x.fillStyle = c.redfill; x.fillRect(P, 24, W, H); x.strokeStyle = c.red; x.lineWidth = 2; x.strokeRect(P, 24, W, H);
      txt(x, "not が届く範囲", [P, 11], c.red, { b: 1, s: 13 }); txt(x, "I didn't take the job", [P + 10, 42], c.ink, { b: 1, s: 15 }); txt(x, "because my brother worked there.", [P + 10, 75], c.ink, { b: 1, s: 15 });
      [["仕事を引き受けたか", V[st.r][0]], ["兄のことが、その理由か", V[st.r][1]]].forEach(([q, a], i) => { const y = 120 + i * 30; txt(x, q, [P, y], c.sub, { s: 14 }); txt(x, a, [P + 178, y], a === "はい" ? c.noki : c.red, { b: 1, s: 16 }); });
    },
    read: st => V[st.r][2] });
};
FIG_TASKS.setsunot = ["範囲を切りかえ、「仕事を引き受けたか」の答えが逆になることを確かめる", "後ろに I took it because the pay was good. と続くなら、どちらの範囲で読むかを決める"];

MICHI.add({
  sub: "eigo", id: "setsuzoku", name: "接続詞と否定", course: "英文法", order: 90, need: ["bunkei", "jisei", "juntai", "kankei"],
  goal: "文と文がどうつながり、not がどこまで届くかを決めてから、英文を正しい向きで訳せるようになる。",

  lesson: [
    { name: "and が結ぶ相手をさがす",
      body: [
        "I washed the cups and put them on the shelf.（カップを洗って、棚に置いた）の and は、何と何を結んでいるでしょうか。and のすぐ前は cups ですが、結ばれているのは washed と put です。",
        "and、but、or のように、2 つのものを対等に結ぶ語を**等位接続詞**といいます。結ばれた 2 つは、文の中で同じ仕事をし、ふつうは形もそろいます。この関係を**並列**といいます。",
        "相手は、後ろから見つけます。**and のすぐ後ろの形を見て、前から同じ形をさがします。**My father told me to check the windows and to lock the door. なら、後ろが to lock なので、相手は to check です。",
        "見つけたら、両方を told me の後ろに入れてみます。「窓を確かめて、ドアにかぎをかけるようにと、父は私に言った」と意味が通ります。",
        "3 つ以上を並べるときは、A, B, and C とします。2 つ目からの to は、省くことがよくあります。She wants to buy a van, visit small towns, and sell her pictures. では、to の後ろに buy、visit、sell が並んでいます。",
        "組になる言い方でも、A と B の形をそろえます。both A and B（A も B も両方）、either A or B（A か B のどちらか）、neither A nor B（A も B も〜ない）です。My aunt speaks neither English nor French. は「おばは、英語もフランス語も話さない」です。",
        "命令文の後ろの and は「そうすれば」、or は「そうしないと」です。Hurry up, or you'll miss the bus.（急がないと、バスに乗り遅れるよ）のように使います。" ],
      ex: { q: "and が結んでいるものを全部答えてから、日本語にしなさい。 The old man opened the box, took out a small key, and gave it to the girl standing by the door.",
        steps: [
          ["and の後ろは gave", "過去形の動詞です。前から、過去形の動詞をさがします。"],
          ["opened、took、gave", "コンマで区切られた A, B, and C の形です。3 つとも、主語は The old man です。"],
          ["standing は並べない", "standing by the door は the girl の説明です。過去形ではないので、この組に入りません。"] ],
        a: "opened と took と gave。「老人は箱を開け、小さなかぎを取り出して、ドアのそばに立っている女の子に渡した」" },
      check: { type: "choice", q: "and が to make と結んでいるものはどれですか。 The children ran out of the house to see the snow and to make a snowman.", to: 0, opts: [
        { t: "to see", ok: true, why: "and の後ろは to do の形です。前の to see と並び、「雪を見るためと、雪だるまを作るため」と、走り出た目的を 2 つ言っています。" },
        { t: "ran", why: "ran は過去形の動詞です。and の後ろが過去形の made なら、ran と並びます。" },
        { t: "the snow", why: "and のすぐ前にあるだけです。the snow は名詞で、to make とは形も仕事も違います。" },
        { t: "the house", why: "名詞なので、to make とは並びません。形をそろえて相手をさがします。" } ] } },

    { name: "that、whether、where などの節",
      body: [
        "I know that he is busy. の that he is busy は「何を」に当たる場所に入っています。名詞と同じ仕事をする節を、**名詞節**といいます。",
        "that は「〜ということ」と節をまとめ、別の文の一部にする語です。このような接続詞を**従属接続詞**といいます。when、because、if、although も、この仲間です。",
        "主語にするときは、ふつう It is strange that the lights are still on.（まだ明かりがついているのは変だ）と、先頭を It でうめて、that の節を後ろに回します。",
        "「〜かどうか」は **whether** です。I don't know whether she will come.（彼女が来るかどうか、わからない）です。**that は決まった中身、whether はまだ決まっていない中身**をまとめます。",
        "know や ask の後ろの「〜かどうか」には if も使えます。しかし、文の先頭の主語、前置詞の後ろ、to do の前では whether を使います。I can't decide whether to buy it. は「買うかどうか決められない」です。",
        "who、what、where などの**疑問詞**も、名詞節を作ります。Where is he? を know の後ろに入れると、I don't know where he is.（彼がどこにいるのか、わからない）です。**節の中は、主語＋動詞の順に戻します。**Where did he go? なら、did が消えて where he went です。who came（だれが来たか）は、疑問詞が主語なので、順は同じです。",
        "名詞のすぐ後ろの that の節が、その中身を言うこともあります。the news that the bridge was closed は「橋が通れなくなったという知らせ」です。この関係を**同格**といいます。the news that I heard yesterday（昨日聞いた知らせ）の that は、heard の「何を」が空いているので関係代名詞です。" ],
      ex: { q: "日本語にしなさい。 (1) The question is whether the ice is thick enough. (2) We were surprised at the news that the old theater would open again.",
        steps: [
          ["(1) The question ＝ whether …", "is の後ろに whether の節が入り、「問題は、〜かどうかだ」となります。thick enough は「十分に厚い」です。"],
          ["(2) the news ＝ that …", "that の後ろは the old theater would open again で、空いた所がありません。news の中身を言う同格です。「〜という知らせ」とします。"] ],
        a: "(1)「問題は、氷が十分に厚いかどうかだ」　(2)「私たちは、古い劇場がまた開くという知らせに驚いた」" },
      check: { type: "choice", q: "（　）に入る語はどれですか。 We haven't decided (　) to hold the party in the garden or in the classroom.", to: 1, opts: [
        { t: "whether", ok: true, why: "庭か教室かが、まだ決まっていません。whether A or B で「A か B か」です。後ろが to hold でも使えます。" },
        { t: "if", why: "if も「〜かどうか」を表しますが、to do の前には置けません。" },
        { t: "that", why: "that は決まった中身をまとめる語です。後ろには、主語と動詞のある節が要ります。" },
        { t: "what", why: "what to hold なら「何を開くか」です。the party が hold の目的語としてもうあるので、空いた所がありません。" } ] } },

    { name: "時と理由のつなぎ方",
      body: [
        "She smiled when she saw the dog. から when she saw the dog を外しても、文は成り立ちます。「いつ」を足す副詞の仕事をしている節なので、**副詞節**といいます。文の先頭に置くときは、節の終わりにコンマを打ちます。",
        "1 つの接続詞が、時と理由の両方に使われることがあります。**つなぐ語だけで訳を決めず、2 つの節の内容を比べて決めます。**",
        "**since** I have known her since we were six.（6 歳のときから知っている）では「〜以来」です。主節に、今まで続くことを表す現在完了があります。Since it was raining, we stayed home. では「〜なので」です。",
        "**as** As it was late, we took a taxi. は「〜なので」です。As we climbed higher, the air became colder. は「登るにつれて」です。両方の節に、少しずつ変わることが書いてあります。",
        "**while** While I was cooking, my brother set the table. は「〜している間に」です。My sister likes the sea, while I like the mountains. は「〜だが、一方」と、2 つを比べています。",
        "**until と by** I will stay here until five. は、5 時まで「いる」ことが続きます。I will come home by five. は、5 時が期限で、それより早くてもかまいません。",
        "until の後ろには節も置けます。not と組になると「〜するまで…しない」です。I didn't notice the mistake until I got home. は「家に着くまで、まちがいに気づかなかった」で、「家に着いて、はじめて気づいた」とも訳せます。" ],
      fig: "setsuuntil",
      ex: { q: "Since の意味を考えて、日本語にしなさい。 (1) Since my sister moved to Sendai, she has called me every Sunday. (2) Since the shop was closed, we ate at home.",
        steps: [
          ["(1) has called と every Sunday", "引っ越した時から今まで、毎週続いています。Since は、続く期間の始まりを言う「〜以来」です。"],
          ["(2) was closed → ate at home", "続いていることは書かれていません。店が閉まっていたことが、家で食べた理由です。"] ],
        a: "(1)「姉（妹）は、仙台に引っ越してから、毎週日曜日に電話をくれる」　(2)「店が閉まっていたので、私たちは家で食べた」" },
      check: { type: "choice", q: "（　）に入る語はどれですか。 I have to finish my homework (　) nine because my favorite TV show starts then.", to: 2, opts: [
        { t: "by", ok: true, why: "9 時は、宿題を終える期限です。8 時に終わってもかまいません。" },
        { t: "until", why: "until は、その時まで続くことに使います。finish（終える）は 1 度で済むことなので、合いません。" },
        { t: "since", why: "since は「〜以来」と、始まりの時を言う語です。ここの 9 時は、終わりの期限です。" },
        { t: "while", why: "while の後ろには、主語と動詞のある節が来ます。「9 時」だけを置くことはできません。" } ] } },

    { name: "接続詞か、前置詞か",
      body: [
        "「雨のせいで遅れた」は、I was late because it rained. とも I was late because of the rain. とも言えます。because の後ろは it rained という節、because of の後ろは the rain という名詞です。",
        "**後ろに節（主語＋動詞）を連れるのが接続詞、名詞を連れるのが前置詞です。**意味が同じでも、後ろの形で使い分けます。",
        "組にして覚えます。理由は because と because of。「〜の間」は while と during。「〜だけれども」は although と despite、in spite of です。前が接続詞、後ろが前置詞の働きをします。despite に of は付けません。",
        "before、after、until、since は、どちらにも使えます。before he left（彼が出る前に）も before dinner（夕食の前に）も正しい形です。",
        "後ろに動詞が見えても、節とは限りません。Because of the noise that the trucks made, I couldn't sleep.（トラックの立てる音のせいで、眠れなかった）の made は、the noise を説明する関係詞節の動詞です。関係詞節を外すと the noise だけが残るので、because of が合います。",
        "前置詞の後ろに節の内容を置きたいときは、同格を使って the fact that を足します。Despite the fact that he was ill, he came to work. は「病気だったのに、仕事に来た」です。",
        "however（しかし）は副詞で、接続詞ではありません。2 つの文をコンマと however だけではつなげません。It was cold. However, we went out. のように、文を分けます。" ],
      ex: { q: "正しいほうを選びなさい。 (1) (While / During) the concert, someone's phone rang. (2) (Although / Despite) the bus was late, we arrived on time. (3) (Because / Because of) the snow that fell last night, the road is closed.",
        steps: [
          ["(1) the concert は名詞", "動詞がありません。前置詞の During です。"],
          ["(2) the bus was late は節", "主語 the bus と動詞 was があります。接続詞の Although です。"],
          ["(3) that fell last night を外す", "fell は the snow の説明の中の動詞です。外すと the snow だけが残るので、Because of です。"] ],
        a: "(1) During「演奏会の間に、だれかの電話が鳴った」　(2) Although「バスは遅れたが、私たちは時間どおりに着いた」　(3) Because of「昨夜降った雪のせいで、その道は通れない」" },
      check: { type: "word", q: "「強い風のせいで、船は遅れた」 （　）に because を使って、2 語で入れなさい。 The boat was late (　) the strong wind.", ans: ["because of"], to: 3,
        traps: [["because", "後ろは the strong wind という名詞だけで、動詞がありません。because だけだと、主語と動詞のある節が要ります。"], ["because the", "the はもう書いてあります。名詞を連れる前置詞の形にします。"], ["because was", "主語がないので節になりません。名詞を連れる形にします。"]],
        after: "the strong wind は名詞なので、前置詞の働きをする because of を使います。The boat was late because the wind was strong. なら、後ろが節なので because です。" } },

    { name: "「もし」と「〜けれども」",
      body: [
        "条件を表す if は「もし〜なら」です。**unless** は「〜でない限り」で、否定の意味をもう含んでいます。You can't enter unless you have a ticket. は「切符を持っていない限り入れない」、つまり「切符がなければ入れない」です。",
        "**as long as** は「〜する限りは、〜しさえすれば」です。You can stay as long as you are quiet.（静かにしていれば、いてもいい）となります。",
        "**in case** は「〜するといけないので」と、前もって備えることに使います。Take an umbrella in case it rains.（雨が降るといけないので、傘を持っていきなさい）では、傘を持つのは、雨が降る前です。",
        "**although** と **though** は「〜だけれども」です。強めると even though になります。Although と but を 1 つの文で重ねて使うことはしません。このように、主節に合わないように見える事がらを認めて言うことを**譲歩**といいます。書き手の言いたいことは、ふつう主節のほうです。",
        "**even though** は本当のこと、**even if** は「たとえ〜でも」と、仮に置くことに使います。Even though it rained, we went out. では、雨は降りました。Even if it rains, we will go out. では、降るかどうか、まだわかりません。",
        "whether にも副詞節の使い方があります。Whether you win or lose, I will be proud of you. は「勝っても負けても、あなたを誇りに思う」です。外しても I will be proud of you. が文として残るので、名詞節の「〜かどうか」と見分けられます。" ],
      ex: { q: "日本語にしなさい。 (1) I won't call you unless there is a problem. (2) Even if the tickets are expensive, I want to see the show.",
        steps: [
          ["(1) unless there is a problem", "unless が「〜でない」を含むので、「問題がある」を打ち消して「問題がない限り」とします。"],
          ["(2) Even if", "値段が高いかどうかは、まだわかりません。「たとえ高くても」と仮に置きます。"] ],
        a: "(1)「問題がない限り、電話はしません」（電話が鳴ったら、問題が起きたということ）　(2)「たとえ切符が高くても、そのショーを見たい」" },
      check: { type: "choice", q: "次の英文から分かることはどれですか。 The game will be played unless it snows.", to: 4, opts: [
        { t: "雪が降らなければ、試合は行われる。", ok: true, why: "unless it snows は「雪が降らない限り」、つまり「雪が降らなければ」です。" },
        { t: "雪が降らなければ、試合は行われない。", why: "unless が含む否定を、主節の will be played にも付けています。主節は「行われる」のままです。" },
        { t: "雪が降れば、試合は行われる。", why: "unless を if と同じ意味に読んでいます。unless は「〜でない」を含みます。" },
        { t: "雪が降っても、試合は行われる。", why: "これは even if it snows の意味です。unless では、雪が降ったら話が変わります。" } ] } },

    { name: "so that と so … that",
      body: [
        "She spoke slowly so that everyone could understand. は「みんながわかるように、ゆっくり話した」です。**so that** の節に can や will が入ると、ふつう「〜できるように、〜するように」と目的を表します。主節が過去なら could や would にします。",
        "同じ so that が、結果を表すこともあります。The road was covered with deep snow, so that no cars could pass. は「道が深い雪におおわれ、そのため車は通れなかった」です。so that の前に、よくコンマを置きます。",
        "so と that が離れると、別の形になります。The box was **so heavy that** I couldn't lift it. は「とても重かったので、持ち上げられなかった」です。「持ち上げられないほど重かった」と、that の節から訳すこともできます。",
        "名詞が付くときは **such** です。It was such a heavy box that I couldn't lift it. と、such a ＋形容詞＋名詞の順にします。数えられない名詞や 2 つ以上のときは a を付けず、such cold weather、such big shoes とします。many と much には so を使い、so many people とします。",
        "決まった形もあります。He had no sooner opened the window than a bird flew in.（窓を開けるとすぐに、鳥が飛びこんできた）と、She had hardly closed her eyes when the bell rang.（目を閉じるとすぐに、ベルが鳴った）です。had の付いたほうが、ほんの少し前に起きています。同じことは **the moment**（〜したとたんに）でも言えます。後ろに節を続けて、The moment he opened the window, a bird flew in. とします。" ],
      ex: { q: "2 つの文を、so … that の文と such … that の文にしなさい。 The film was very good. I watched it three times.",
        steps: [
          ["so good that …", "so の後ろは形容詞 good だけです。The film was so good とします。"],
          ["such a good film that …", "名詞 film を付けるので such です。a は such の後ろに置きます。先頭は It was とします。"],
          ["I watched it three times", "that の後ろは、欠けた所のない文です。どれほど良かったかを説明しています。"] ],
        a: "The film was so good that I watched it three times. ／ It was such a good film that I watched it three times.「とても良い映画だったので、3 回見た」" },
      check: { type: "choice", q: "（　）に入る語句はどれですか。 We had (　) bad weather that we stayed in the hotel all day.", to: 5, opts: [
        { t: "such", ok: true, why: "後ろに weather という名詞があります。weather は数えられないので、a を付けずに such bad weather とします。" },
        { t: "such a", why: "名詞に合わせて such を選んだのは正しいです。weather は数えられない名詞なので、a は付きません。" },
        { t: "so", why: "後ろに名詞の weather があるので such を使います。The weather was so bad that … なら正しい形です。" },
        { t: "very", why: "very は、that の節と組になりません。「〜なほど」とつなぐには so か such が要ります。" } ] } },

    { name: "全部の否定と、一部の否定",
      body: [
        "教室に明かりが 5 つあり、3 つだけついています。Not all of the lights are on. と言えます。「全部がついているわけではない」という意味で、ついている明かりもあります。",
        "**全部を表す語に not が付くと、「全部とは限らない」と、一部だけを打ち消します。**これを**部分否定**といいます。全部を表す語は、all、every、both（両方）、always（いつも）、necessarily（必ず）などです。",
        "Not every student has a bike. は「どの生徒も自転車を持っているわけではない」、The answer is not always simple. は「答えは、いつも簡単だとは限らない」です。「〜わけではない」「〜とは限らない」と訳します。",
        "1 つ残らず打ち消すのは**全体否定**です。None of the lights are on.（1 つもついていない）のように、no、none、never、neither を使います。**not … any** も同じ意味で、I don't know any of them. は「1 人も知らない」です。",
        "2 つのときは、both と either を使い分けます。I don't know both of them. は「両方を知っているわけではない」で、ふつう、片方だけを知っているときに使います。I don't know either of them. は「どちらも知らない」です。neither を使って、I know neither of them. とも言えます。",
        "「だれも来なかった」は Nobody came. です。Anybody didn't come. と、any を not より前に置くことはしません。",
        "All the lights are not on. は、2 つの意味のどちらにも取れることがあります。自分で書くときは Not all … か None … にします。" ],
      fig: "setsuzenbu",
      ex: { q: "意味の違いがわかるように、日本語にしなさい。 (1) I haven't read all of these books. (2) I haven't read any of these books.",
        steps: [
          ["(1) not ＋ all", "全部を表す all に not が付いた部分否定です。読んだ本もあります。"],
          ["(2) not … any", "全体否定です。読んだ本は 1 冊もありません。"] ],
        a: "(1)「この本を全部読んだわけではない」　(2)「この本は 1 冊も読んでいない」" },
      check: { type: "choice", q: "駅前の案内に書いてある英文です。意味はどれですか。 Not every bus stops here.", to: 6, opts: [
        { t: "ここに止まらないバスもある。", ok: true, why: "every に Not が付いた部分否定です。止まるバスもあれば、止まらないバスもあります。" },
        { t: "ここに止まるバスは 1 台もない。", why: "全体否定の訳です。それなら No buses stop here. とします。" },
        { t: "どのバスも、ここに止まる。", why: "Not を見落としています。Every bus stops here. の意味です。" },
        { t: "ここに止まらないバスは 1 台だけだ。", why: "止まらないバスが何台かは、この文からはわかりません。言っているのは「全部ではない」ということだけです。" } ] } },

    { name: "not はどこまで届くか",
      body: [
        "I didn't take the job because my brother worked there. は、2 通りに読めます。「兄がそこで働いていたので、引き受けなかった」と、「引き受けたのは、兄がそこで働いていたからではない」です。引き受けたかどうかが、逆になります。",
        "not の打ち消す力が届く所を、**否定の範囲**といいます。1 つ目の読みでは because の前で止まり、2 つ目の読みでは because の節まで届いて、理由のほうを打ち消しています。",
        "because の前にコンマがあれば、not はふつうコンマの前で止まります。just because なら、ふつう because の節まで届き、「〜というだけで…するわけではない」となります。どちらもなければ、前後の文から、**動詞が本当に起きたかどうか**を確かめます。",
        "範囲をはっきりさせる言い方が、**not A but B**（A でなく B）です。I took the job not because the pay was good but because I liked the people.（引き受けたのは、給料が良かったからでなく、そこの人たちが好きだったからだ）では、not が打ち消すのは A だけです。A と B の形はそろいます。",
        "**not only A but also B** は「A だけでなく B も」です。A も B も本当のことで、力が入るのは B のほうです。also は省くことがあります。この形が主語なら、動詞は B に合わせ、Not only the students but also the teacher was late. とします。",
        "not が前に出ることもあります。「彼は家にいないと思う」は、ふつう I don't think he is at home. と言います。not は think に付いていますが、打ち消したいのは後ろの節の「家にいる」です。訳すときは「いないと思う」と戻します。" ],
      fig: "setsunot",
      ex: { q: "1 文目を日本語にしなさい。 My grandmother doesn't keep the old radio because it works well. It hasn't made a sound for years. She keeps it because it was a present from her father.",
        steps: [
          ["ラジオをとってあるか", "3 文目に She keeps it とあります。ラジオは、今もとってあります。"],
          ["not が届くのは because の節まで", "keep は本当のことなので、打ち消されているのは理由です。何年も音が出ないので、「よく鳴るから」は理由になりません。"],
          ["「〜からではない」", "本当のことを先に言い、理由を打ち消す形で訳します。"] ],
        a: "「祖母がその古いラジオをとってあるのは、よく鳴るからではない」" },
      check: { type: "choice", q: "1 文目の意味はどれですか。 Ken didn't sell his bike because it was old. He needed money for a camera. The new owner rides the bike to work every day.", to: 7, opts: [
        { t: "ケンは自転車を売ったが、古かったことがその理由ではない。", ok: true, why: "3 文目に新しい持ち主がいるので、自転車は売れています。not は because の節まで届き、理由を打ち消しています。" },
        { t: "自転車が古かったので、ケンはそれを売らなかった。", why: "not を because の前で止めた読みです。それでは、3 文目の新しい持ち主の話と合いません。" },
        { t: "ケンが自転車を売ったのは、それが古かったからだ。", why: "not を訳していません。売った理由は、2 文目の、カメラを買うお金です。" },
        { t: "自転車が古くなかったので、ケンはそれを売らなかった。", why: "1 つの not で、2 か所を打ち消しています。売らなかったという読みは、3 文目とも合いません。" } ] } },

    { name: "not のない否定、二重の否定",
      body: [
        "I could hardly hear her voice. は「彼女の声が、ほとんど聞こえなかった」です。not はありませんが、否定の文です。",
        "**hardly** と scarcely は「ほとんど〜ない」と程度を、**rarely** と seldom は「めったに〜ない」と回数を表します。これらを**準否定語**といいます。もう否定の意味があるので、not を重ねません。hard（熱心に）とは別の語で、He hardly works. は「ほとんど働かない」です。",
        "**few** と **little** も準否定語です。few は数、little は量に使います。Few people knew the path. は「その道を知っている人は、ほとんどいなかった」です。",
        "a が付くと、「少しはある」と、あるほうに目を向けます。A few people knew the path. は「その道を知っている人が、何人かいた」です。人数が同じでも、話し手の見方が違います。",
        "1 つの文に否定が 2 つあると、打ち消し合って肯定に近い意味になります。これを**二重否定**といいます。He never visits us without bringing flowers. は「花を持たずに来ることは決してない」、つまり「来るときは、必ず花を持ってくる」です。",
        "There is no one who doesn't know her songs. は「彼女の歌を知らない人はいない」、つまり「だれもが知っている」です。It is not impossible. は「不可能ではない」です。こちらは「できる」と言い切るより控えめなので、訳でも二重否定を残します。",
        "**読むときは、否定の語に印を付けて数えます。**not、no、never のほかに、hardly、few、little、without、unless、impossible のような語も数えます。2 つあれば、一度そのまま訳し、肯定に言いかえて向きを確かめます。" ],
      ex: { q: "否定の語に印を付けてから、日本語にしなさい。 There are few days when she doesn't play the piano.",
        steps: [
          ["few と doesn't", "否定の語が 2 つあります。few は「ほとんどない」です。"],
          ["when she doesn't play the piano", "days を説明する関係詞節です。「彼女がピアノを弾かない日」となります。"],
          ["「弾かない日はほとんどない」＝「ほとんど毎日弾く」", "肯定に言いかえると、向きを確かめられます。"] ],
        a: "「彼女がピアノを弾かない日は、ほとんどない」（ほとんど毎日弾く）" },
      check: { type: "choice", q: "英文の内容に合うものはどれですか。 I could hardly hear the speaker, because a few people behind me were talking.", to: 8, opts: [
        { t: "後ろで何人かが話していて、講演者の声がほとんど聞こえなかった。", ok: true, why: "hardly は「ほとんど〜ない」、a few は「何人かの」です。話している人がいたので、聞こえませんでした。" },
        { t: "後ろで話す人がほとんどいなかったので、講演者の声がよく聞こえた。", why: "a few を few（ほとんどいない）と読み、hardly の否定も落としています。" },
        { t: "後ろで何人かが話していたが、講演者の声を熱心に聞いた。", why: "hardly を hard（熱心に）と取り違えています。" },
        { t: "後ろで大勢が話していたが、講演者の声は少ししか聞きのがさなかった。", why: "a few は「何人かの」で、大勢ではありません。hardly は「ほとんど聞こえなかった」なので、聞きのがしたほうが多いのです。" } ] } }
  ],

  points: [
    ["and、but、or の相手は、すぐ後ろの形を見て、前の同じ形からさがす。", "to do と to do、過去形と過去形のように、同じ仕事をするものが並びます。すぐ前の語が相手とは限りません。"],
    ["that は決まった中身、whether は決まっていない中身をまとめる名詞節を作る。", "主語、前置詞の後ろ、to do の前の「〜かどうか」には、if でなく whether を使います。where や who の節の中は、主語＋動詞の順です。名詞の後ろの that は、後ろに空いた所がなければ同格で「〜という」です。"],
    ["since、as、while は、2 つの節の内容を比べて訳を決める。", "時（以来、つれて、間に）と、理由（なので）や比べる言い方（一方）があります。until は続くことの終わり、by は期限です。"],
    ["後ろが節なら because、while、although。名詞なら because of、during、despite。", "名詞に長い関係詞節が付いているときは、それを外してから見ます。before、after、until、since はどちらにも使えます。"],
    ["unless は否定を含む。even though は本当のこと、even if は仮のこと。", "unless は「〜でない限り」です。譲歩の節があるとき、言いたいことはふつう主節にあります。"],
    ["so ＋形容詞・副詞＋ that、such ＋（a）＋形容詞＋名詞＋ that。", "「とても…なので〜」「〜ほど…」です。so that と続いていて can や will があれば、ふつう「〜するように」という目的です。"],
    ["全部を表す語に not が付くと、「全部とは限らない」。", "not all、not every、not both、not always が部分否定です。no、none、neither、not … any は、1 つ残らず打ち消します。"],
    ["not … because は、動詞が本当に起きたかを確かめて、not の届く範囲を決める。", "コンマがあれば because の前で止まり、just because なら because の節まで届くのがふつうです。not A but B では、B が本当のことです。"]
  ],

  basic: [
    { type: "choice", q: "work と並んでいるものはどれですか。 Mika wants to study abroad, learn about old buildings, and work for a museum.", to: 0, opts: [
      { t: "study と learn", ok: true, why: "to の後ろに study、learn、work の 3 つが並んでいます。to は最初の 1 つにだけ付いています。" },
      { t: "wants だけ", why: "主語は Mika なので、wants と並ぶなら works になります。work はもとの形です。" },
      { t: "abroad と buildings", why: "コンマのすぐ前にある語を選んでいます。どちらも、動詞のもとの形ではありません。" },
      { t: "learn だけ", why: "learn は合っています。A, B, and C の形なので、A に当たる study も並んでいます。" } ] },
    { type: "word", q: "「彼女は、ピアノを弾くことと、山に登ることが好きだ」 （　）に climb を正しい形にして、1 語で入れなさい。 She enjoys playing the piano and (　) mountains.", ans: ["climbing"], to: 0,
      traps: [["climb", "and の後ろは、enjoys の目的語の playing と形をそろえます。もとの形は playing と並びません。"], ["climbs", "climbs だと enjoys と並び、「弾くことが好きで、山に登る」となります。「登ることが好き」なので、playing と並べます。"], ["climbed", "過去形は、playing とも enjoys とも合いません。"]],
      after: "enjoy の目的語に「弾くこと」と「登ること」の 2 つが並びます。playing と形をそろえて climbing にします。" },
    { type: "order", q: "「問題は、その橋が重いトラックに耐えられるかどうかだ」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 1,
      items: ["The question", "is", "whether", "the bridge", "can carry", "heavy trucks."],
      why: "The question is whether the bridge can carry heavy trucks. 「問題は〜だ」を先に作り、is の後ろに「〜かどうか」の whether の節を入れます。" },
    { type: "choice", q: "that の節が「〜という」と、前の名詞の中身を言っているものはどれですか。", to: 1, opts: [
      { t: "the idea that we should start a newspaper", ok: true, why: "we should start a newspaper には、空いた所がありません。「新聞を始めようという考え」で、idea の中身を言う同格です。" },
      { t: "the idea that she gave us at the last meeting", why: "gave us の後ろに「何を」が空いています。「前の会合で彼女がくれた考え」で、関係代名詞です。" },
      { t: "the song that everyone in the class knows", why: "knows の目的語が空いています。「クラスのだれもが知っている歌」で、関係代名詞です。" },
      { t: "the letter that came yesterday", why: "came の主語が空いています。「昨日来た手紙」で、関係代名詞です。" } ] },
    { type: "choice", q: "英文の意味はどれですか。 As the years went by, the two brothers talked less and less.", to: 2, opts: [
      { t: "年がたつにつれて、兄弟はだんだん話さなくなった。", ok: true, why: "went by（過ぎていった）と less and less（だんだん少なく）の両方が、少しずつ変わることを表します。As は「〜につれて」です。" },
      { t: "何年もたったのに、兄弟が話す量は減らなかった。", why: "As に「〜のに」の意味を当て、less を打ち消してしまっています。話す量は減りました。" },
      { t: "何年かたつまで、兄弟はほとんど話をしなかった。", why: "As を until と取り違えています。less and less は、だんだん減っていったことを表します。" },
      { t: "年がたつと、兄弟は前よりもよく話すようになった。", why: "less は little の比較級で、「より少なく」です。向きが逆です。" } ] },
    { type: "choice", q: "「6 時までは席にいますので、それまでにファイルを送ってください」 空欄に入る語の組はどれですか。 I will be at my desk [ア] six, so please send me the file [イ] then.", cols: ["ア", "イ"], to: 2, opts: [
      { t: ["until", "by"], ok: true, why: "席にいることは 6 時まで続くので until、送るのは 6 時が期限なので by です。" },
      { t: ["until", "until"] }, { t: ["by", "by"] }, { t: ["by", "until"] } ],
      traps: [["ア", "by", "「席にいる」は続くことです。by は期限を言う語なので、続くことの終わりには until を使います。"], ["イ", "until", "ファイルを送るのは 1 度だけです。「6 時までずっと送り続ける」という意味になってしまいます。"]] },
    { type: "choice", q: "「私は、彼女が先週の日曜日にどこへ行ったのか知らない」を表す正しい英文はどれですか。", to: 1, opts: [
      { t: "I don't know where she went last Sunday.", ok: true, why: "where の節が、know の目的語になっています。節の中は she went と、主語＋動詞の順です。過去のことは went で表します。" },
      { t: "I don't know where did she go last Sunday.", why: "Where did she go? という疑問文の順のままです。know の後ろに入れて文の一部にするときは、did を外して she went とします。" },
      { t: "I don't know where she go last Sunday.", why: "主語＋動詞の順は合っています。did を外したので、過去のことだと示すために、動詞を went にします。" },
      { t: "I don't know that where she went last Sunday.", why: "where が節をまとめているので、that は要りません。つなぐ語を 2 つ重ねています。" } ] },
    { type: "choice", q: "（　）に入る語句はどれですか。 (　) the cold wind that came from the sea, the children kept playing on the beach.", to: 3, opts: [
      { t: "Despite", ok: true, why: "that came from the sea は the cold wind の説明です。外すと名詞だけが残るので、前置詞の Despite を使います。" },
      { t: "Although", why: "came を見て、節だと考えています。came は関係詞節の中の動詞で、the cold wind を主語とする動詞がありません。" },
      { t: "Even if", why: "接続詞なので、後ろに節が要ります。came は関係詞節の中の動詞です。" },
      { t: "In spite", why: "意味は合いますが、in spite は of と組にして、In spite of the cold wind とします。" } ] },
    { type: "choice", q: "英文の意味はどれですか。 I wrote down his number in case I lost my phone.", to: 4, opts: [
      { t: "電話をなくすといけないので、彼の番号を書いておいた。", ok: true, why: "in case は、起こるかもしれないことに前もって備える言い方です。書いたとき、電話はまだ手もとにあります。" },
      { t: "電話をなくしてしまったので、彼の番号を書きとめた。", why: "in case を because と読んでいます。電話は、まだなくしていません。" },
      { t: "電話をなくしたら、彼の番号を書きとめるつもりだった。", why: "in case を if と読んでいます。wrote なので、もう書いてあります。" },
      { t: "彼の番号を書いておいたので、電話をなくさずに済んだ。", why: "番号を書いても、電話をなくすことは防げません。なくしたときに困らないようにする備えです。" } ] },
    { type: "order", q: "「とても強い風だったので、私たちは立っていられなかった」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 5,
      items: ["It was", "such", "a", "strong", "wind that", "we couldn't", "stand up."],
      why: "It was such a strong wind that we couldn't stand up. 名詞 wind があるので such を使い、such、a、形容詞、名詞の順に並べます。" },
    { type: "choice", q: "（　）に入る語句はどれですか。 Please write your name clearly (　) the teacher can read it.", to: 5, opts: [
      { t: "so that", ok: true, why: "後ろに the teacher can read it という節があります。can が入り、「先生が読めるように」と目的を表しています。" },
      { t: "in order to", why: "目的を表しますが、後ろは動詞のもとの形です。ここには主語 the teacher があります。" },
      { t: "even though", why: "「先生が読めるのに」となり、はっきり書いてほしいと頼む文に合いません。" },
      { t: "because of", why: "because of の後ろは名詞です。ここには the teacher can read it という節があります。" } ] },
    { type: "choice", q: "「私は、2 つの計画のどちらにも賛成ではない」 （　）に入る語はどれですか。 I don't agree with (　) of the two plans.", to: 6, opts: [
      { t: "either", ok: true, why: "not … either で「どちらも〜ない」です。2 つとも打ち消しています。" },
      { t: "both", why: "not と both では、「両方に賛成しているわけではない」と、一部だけを打ち消す意味になります。" },
      { t: "neither", why: "neither は、それだけで「どちらも〜ない」です。don't と重ねると、否定が 2 つになります。I agree with neither なら正しい形です。" },
      { t: "all", why: "all は、3 つ以上をまとめる語です。not が付くと「全部に賛成しているわけではない」という部分否定になる点でも、日本文と合いません。" } ] },
    { type: "choice", q: "友人が言ったことの意味はどれですか。 Don't buy that coat just because it is cheap.", to: 7, opts: [
      { t: "安いというだけの理由で、そのコートを買ってはいけない。", ok: true, why: "just because なので、打ち消す力は because の節まで届きます。ほかに良い理由があれば、買ってもかまいません。" },
      { t: "安いものなのだから、そのコートは買わないほうがよい。", why: "Don't の力を because の前で止めた読みです。just があるので、「〜というだけで」と理由のほうを打ち消します。" },
      { t: "安くなっていないのなら、そのコートを買ってはいけない。", why: "because の節に「安くない」という否定を入れています。コートは、実際に安いのです。" },
      { t: "そのコートを買うのは、ちょうど安くなったときがよい。", why: "just because に「ちょうど〜のとき」という意味はありません。Don't の打ち消しも落ちています。" } ] },
    { type: "choice", q: "英文の内容に合うものはどれですか。 My grandfather never goes fishing without taking his old hat.", to: 8, opts: [
      { t: "祖父は、釣りに行くときは必ず古い帽子を持っていく。", ok: true, why: "never と without で、否定が 2 つです。「持たずに行くことは決してない」は、「行くときは必ず持っていく」と同じです。" },
      { t: "祖父は、釣りに行くとき、古い帽子を決して持っていかない。", why: "without の否定を落としています。never が打ち消すのは、「持たずに行く」こと全体です。" },
      { t: "祖父は古い帽子を持っていないので、釣りには行かない。", why: "without を、行かない理由のように読んでいます。祖父は釣りに行きます。" },
      { t: "祖父は、古い帽子を持たずに釣りに行くことがときどきある。", why: "never は「決して〜ない」です。持たずに行くことは、1 度もありません。" } ] }
  ],

  kyote: [
    { id: "hotaru", title: "ホタルの夜の案内", min: 10,
      lead: [
        "You are the leader of a school nature club. Today is June 3. You have found a notice about night walks in the next town, and you want to choose a date for the club. You are reading the notice, a message from Mio, a club member, and a table of dates.",
        "**Firefly Night Walks at Mori River**",
        "Walk quietly along the river for an hour with our guides and see hundreds of fireflies, small insects that make their own light.",
        "**Groups**: Students under 16 cannot join unless an adult comes with them. One adult can bring up to eight students.",
        "**Rules**: The path is not wet everywhere, but part of it always is, so everyone must wear boots. Bright light is bad for fireflies, so please keep phones and flashlights in your bag until the walk is over.",
        "**Weather**: We do not cancel a walk just because it is raining. The river can be beautiful in light rain, too. We cancel only when the wind is strong or the river is high. We decide by 4 p.m. and put the news on our website.",
        "**Booking**: Send us the form by the Monday before your walk. After that, you can still change the number of people until noon on the day of the walk.",
        "**Mio's message**",
        "I asked everyone in the club. There are seven of us, and we are all 15. Few of us have ever seen fireflies, so we are really excited! Ms. Kato can come with us on any of the dates except June 20. Everyone wants to have tea at the shop by the river after the walk. One more thing: Sota has hurt his leg. He may not be able to walk that far, and he can't tell us until the morning of the walk." ],
      table: { cap: "Dates in June（この問題のために作った表）", head: ["Date", "Start", "Places left", "Tea shop"],
        rows: [["Fri., June 12", "7:30 p.m.", "6", "open"], ["Sat., June 13", "7:30 p.m.", "15", "closed"], ["Fri., June 19", "7:45 p.m.", "12", "open"], ["Sat., June 20", "7:45 p.m.", "10", "open"]] },
      qs: [
        { type: "choice", q: "You wrote four notes for the club. Which one is wrong and should be taken out?", to: 4, opts: [
          { t: "We are all 15, so we can join the walk without Ms. Kato.", ok: true, why: "Students under 16 cannot join unless an adult comes with them. は「16 歳未満は、大人がいっしょでない限り参加できない」です。15 歳だけでは参加できません。" },
          { t: "We must all wear boots, although only part of the path is wet.", why: "not wet everywhere は「どこもぬれているわけではない」という部分否定です。part of it always is とあり、長靴は全員がはくので、正しいメモです。" },
          { t: "We cannot take pictures with our phones during the walk.", why: "until the walk is over は「歩き終わるまで」です。その間、電話はかばんの中なので、正しいメモです。" },
          { t: "Most of us will see fireflies for the first time.", why: "Few of us have ever seen fireflies は「見たことのある人は、ほとんどいない」です。はじめて見る人が多いので、正しいメモです。" } ] },
        { type: "choice", q: "Which date is the best for the club?", to: 4, opts: [
          { t: "Friday, June 19", ok: true, why: "生徒 7 人と Ms. Kato で 8 人です。12 日は空きが 6、13 日は喫茶店が休み、20 日は Ms. Kato が来られません。どの条件にも合うのは 19 日です。" },
          { t: "Friday, June 12", why: "喫茶店は開いていて、Ms. Kato も来られますが、空きが 6 人分しかありません。Ms. Kato を入れて 8 人です。" },
          { t: "Saturday, June 13", why: "人数は足りています。喫茶店が closed なので、全員がお茶を飲みたいという希望に合いません。" },
          { t: "Saturday, June 20", why: "空きも喫茶店も合います。any of the dates except June 20 とあり、Ms. Kato が来られないのがこの日です。" } ] },
        { type: "choice", q: "On the day of your walk, the website says at 4 p.m. that the walk will be held. At six, light rain begins. There is little wind, and the river is low. What will probably happen?", to: 7, opts: [
          { t: "The walk will be held, as rain alone is not a reason to cancel it.", ok: true, why: "do not cancel a walk just because it is raining は「雨が降っているというだけでは、中止しない」です。中止になるのは、風が強いときか、川の水が多いときだけです。" },
          { t: "The walk will be canceled, as the guides never walk in the rain.", why: "案内と逆です。not が just because の節まで届くので、雨だけでは中止になりません。" },
          { t: "The walk will be held, but only if the rain stops by the start time.", why: "雨がやむことは条件になっていません。light rain の川もきれいだと書いてあります。" },
          { t: "The walk will be moved to another date, as the whole path will be wet.", why: "道がぬれることは、中止や延期の理由に入っていません。長靴をはくように書いてあるだけです。" } ] },
        { type: "choice", q: "What is the best thing to do about Sota?", to: 2, opts: [
          { t: "Book for everyone now, and tell the guides before noon on the day if Sota can't come.", ok: true, why: "申し込みの期限は、その前の月曜日です。人数は、当日の正午まで変えられます。Sota の返事は当日の朝なので、間に合います。" },
          { t: "Wait for Sota's answer, and send the form on the morning of the walk.", why: "Send us the form by the Monday before your walk とあります。当日の朝では、申し込みの期限を過ぎています。" },
          { t: "Book without Sota, because the number of people can't be changed after Monday.", why: "月曜日は、用紙を送る期限です。After that, you can still change the number of people とあり、人数は当日の正午まで変えられます。" },
          { t: "Book for everyone now, and tell the guides at the start of the walk if Sota can't come.", why: "前半は合っています。人数を変えられるのは until noon なので、夜の出発のときでは遅すぎます。" } ] }
      ] },

    { id: "harigami", title: "パン屋の窓のカード", min: 10,
      lead: [
        "You are going to talk about a short story in your English class. Read the story from a school magazine to get ready for your talk.",
        "**The Card in the Bakery Window**",
        "Every Friday after school, Nina bought cinnamon bread at Mr. Bell's bakery on Hill Street. One Friday in September, she found a card in the window. It said, “I am not moving my shop because the new hotel is opening. — G. Bell”",
        "Nina smiled. Everyone in town was talking about the big hotel across the street. It was not finished yet, but it was going to have two hundred rooms. “Two hundred hungry people every morning!” she thought. “Of course he wants to stay.” She told her friends the good news. None of them asked what the card said.",
        "Two weeks later, there was hardly any bread in the shop, and there were boxes all over the floor. “Are you cleaning?” Nina asked. “I'm packing,” said Mr. Bell. “But your card says you're not moving!” Mr. Bell looked at the window for a moment and began to laugh. “Oh, dear. I am moving, Nina, at the end of the month. The hotel just isn't the reason.”",
        "Then he told her everything. For years, he had wanted to teach young people how to bake, but his shop was too small for that. In spring, his daughter found an old school kitchen near the lake, and in June he signed the papers to rent it. The plan for the hotel did not appear in the newspaper until July. Then people began to say, “Poor Mr. Bell! That hotel is pushing him out.” Some of them even wrote angry letters to the hotel. “That wasn't fair,” he said, “so I put up the card.”",
        "Nina asked for a pen and a new card. She wrote, “I am moving, but not because of the hotel. Come and bake with me by the lake!” Mr. Bell read it twice and put it in the window.",
        "On her way home, Nina thought about the first card. She had read every word of it. But she loved the shop, and before she finished reading, she had already chosen the ending she wanted." ],
      qs: [
        { type: "choice", q: "When Nina first read the card, how did she understand it?", to: 7, opts: [
          { t: "Mr. Bell would stay, because the hotel would be good for his shop.", ok: true, why: "Two hundred hungry people every morning! と Of course he wants to stay. から分かります。not を because の前で止め、「ホテルが開くので、店を移さない」と読みました。" },
          { t: "Mr. Bell would stay, although the hotel would be bad for his shop.", why: "「移らない」と読んだことは合っています。Nina は、ホテルの客がパンを買いに来ると考えたので、店に良いことだと思っています。" },
          { t: "Mr. Bell would leave, because the hotel would take his customers.", why: "これは、町の人たちの言っていたことに近い考えです。Nina は、店が残ると思って喜びました。" },
          { t: "Mr. Bell would leave, but the hotel was not the reason for it.", why: "これは、カードを書いた Mr. Bell の言いたかったことです。Nina がそれを知ったのは、2 週間後です。" } ] },
        { type: "choice", q: "Why did Mr. Bell put up the first card?", to: 5, opts: [
          { t: "He wanted people to stop blaming the hotel.", ok: true, why: "町の人が、ホテルのせいで Mr. Bell が追い出されると言い、怒りの手紙まで書きました。That wasn't fair, so I put up the card. とあるので、ホテルが悪く言われるのを止めたかったのです。" },
          { t: "He wanted the hotel to buy his bread every morning.", why: "ホテルの客がパンを買うと考えたのは Nina です。Mr. Bell は、そのようなことを言っていません。" },
          { t: "He wanted people to know when he was going to move.", why: "カードに日は書かれていません。月末に移ることは、Nina が直接聞きました。" },
          { t: "He wanted young people to come and bake with him.", why: "湖のそばでいっしょに焼こうと誘っているのは、Nina が書いた 2 枚目のカードです。" } ] },
        { type: "choice", q: "Choose four of the five events and put them in the order they happened.\n① Mr. Bell signed the papers for the school kitchen.\n② Nina told her friends about the card.\n③ Mr. Bell's daughter found a place near the lake.\n④ The hotel across the street opened.\n⑤ The plan for the hotel appeared in the newspaper.", to: 2, opts: [
          { t: "③ → ① → ⑤ → ②", ok: true, why: "春に娘が場所を見つけ、6 月に書類に署名し、7 月にホテルの計画が新聞に出て、9 月に Nina がカードを見ました。did not appear … until July は「7 月になって、はじめて出た」です。ホテルは、まだ開いていません。" },
          { t: "② → ③ → ① → ⑤", why: "話に書かれた順に並べています。Mr. Bell の打ち明け話は、Nina がカードを見るより前の出来事です。" },
          { t: "⑤ → ③ → ① → ②", why: "ホテルの計画が出たので場所をさがした、という順です。計画が新聞に出たのは 7 月で、6 月の署名より後です。" },
          { t: "③ → ① → ② → ④", why: "④ は起きていません。It was not finished yet とあり、話の終わりまでに、開いたとは書かれていません。" },
          { t: "③ → ⑤ → ① → ②", why: "⑤ と ① が逆です。署名は 6 月、新聞に計画が出たのは 7 月です。" } ] },
        { type: "choice", q: "Which sentence is the best ending for your talk?", to: 7, opts: [
          { t: "We sometimes read not what is written but what we hope to find.", ok: true, why: "最後の段落で、Nina は全部の語を読んだのに、店が好きなので、望んだ結末を先に選んでいたと気づきました。書いてあることでなく、望むことを読んでいたのです。" },
          { t: "We always understand a message if we read every word of it.", why: "最後の段落と逆です。Nina は every word を読みましたが、正しくわかっていませんでした。" },
          { t: "We should not believe good news unless a friend tells us about it.", why: "Nina の友人たちは、カードに何と書いてあるかをたずねずに信じました。友人から聞けば確かだという話ではありません。" },
          { t: "We should write long messages, because short ones are never clear.", why: "Nina の書いた 2 枚目のカードは、短くてもはっきりしています。never は言いすぎです。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、つなぐ語や not を手がかりに、本文と合う選択肢を選びます。二次の和訳では、not が何を打ち消し、何が本当のことなのかを、自分の訳で見せます。訳を書く前に、否定の語とつなぐ語に印を付け、(1) 本当に起きたことは何か、(2) not はどこまで届くか、(3) 節の仕事は、名詞か、副詞か、名詞の説明か、の 3 つを決めます。下の小問で練習してから、下の題に進んでください。はじめの 2 題は、下線部の和訳です。「町の正午と時刻表」では not A but B と unless、「辞書を作る人への問い」では though、since と、語句が割り込んだ not A but B が出てきます。「竹馬に乗ったアリ」は、1 つの長い文章を通して読む題です。空所に、until や unless などのつなぐ語を入れてから、下線部の説明と和訳を書きます。関係詞と仮定法も出てくるので、難しければ、その単元を見直してください。最後の「合いかぎの隠し場所」は和文英訳です。「〜といけない」「〜からではなく」「〜まで」の意味を決めてから、つなぐ語を選びます。",
    ids: ["noon", "jisho", "takeuma", "k-aikagi"],
    bridge: [
      { type: "choice", q: "正しい訳はどれですか。 People remember the old ferry not because it was fast but because it was always late.（ferry：渡し船）", to: 7, opts: [
        { t: "人々がその古い渡し船を覚えているのは、速かったからでなく、いつも遅れていたからだ。", ok: true, why: "not A but B の A と B に because の節が入っています。not は 1 つ目の because の節だけを打ち消し、remember は本当のことです。" },
        { t: "人々がその古い渡し船を覚えていないのは、速くはなく、いつも遅れていたからだ。", why: "not を remember に付けています。not は remember の後ろにあり、because の節だけを打ち消しています。" },
        { t: "人々がその古い渡し船を覚えているのは、速かっただけでなく、いつも遅れていたからだ。", why: "not only A but also B の訳です。only がないので、「速かったから」は打ち消されています。" },
        { t: "人々はその古い渡し船を覚えているが、速かったからなのか、遅れていたからなのかはわからない。", why: "whether A or B のように読んでいます。not A but B では、B のほうが本当だと言い切っています。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 Being able to explain a rule does not always mean that you can follow it yourself.", to: 6, opts: [
        { t: "規則を説明できるからといって、自分がそれを守れるとは限らない。", ok: true, why: "not always は「いつも〜とは限らない」という部分否定です。直訳は「説明できることは、守れることをいつも意味するわけではない」です。" },
        { t: "規則を説明できる人は、自分では決してそれを守ることができない。", why: "not always を never と同じに訳しています。守れる人もいます。" },
        { t: "規則を説明できなければ、自分がそれを守れるとはいえない。", why: "not を Being able to explain のほうにも付けています。主語は「説明できること」です。" },
        { t: "規則を説明できるということは、自分がそれをいつも守っているということだ。", why: "not を落とし、always を follow に付けています。always は mean を説明しています。" } ] },
      { type: "choice", q: "否定の語と so … that が重なった文です。正しい訳はどれですか。 There are few habits so small that they leave no mark on the way we live.", to: 8, opts: [
        { t: "私たちの暮らし方に何の跡も残さないほど小さな習慣は、ほとんどない。", ok: true, why: "few と no で、否定が 2 つです。so small that … は habits を説明しています。「どんなに小さな習慣でも、たいていは跡を残す」という意味になります。" },
        { t: "私たちの暮らし方に何の跡も残さないほど小さな習慣が、少しはある。", why: "few を a few と読んでいます。a がないので、「ほとんどない」です。" },
        { t: "習慣はどれもとても小さいので、私たちの暮らし方にほとんど跡を残さない。", why: "few を habits から離し、「どれも」と訳しています。few は「そういう習慣はほとんどない」と、数を打ち消しています。" },
        { t: "私たちの暮らし方に大きな跡を残すほどの習慣は、ほとんどない。", why: "that の節の no を落としています。no mark は「跡がない」です。文の言いたいことが逆になります。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 The belief that a quiet child has nothing to say is hard to give up, even for teachers who were once quiet children themselves.（belief：思い込み）", to: 1, opts: [
        { t: "おとなしい子には言いたいことがないという思い込みは、自分もかつておとなしい子だった教師にとってさえ、捨てにくいものだ。", ok: true, why: "that a quiet child has nothing to say には空いた所がないので、The belief の中身を言う同格です。文全体の動詞は is です。" },
        { t: "おとなしい子が心に持っている思い込みは、自分もかつておとなしい子だった教師にとってさえ、口に出して言えるものではない。", why: "that を関係代名詞と読み、「子が持っている思い込み」としています。has の目的語は nothing なので、空いた所はありません。" },
        { t: "おとなしい子には言いたいことがないという思い込みは、自分もかつておとなしい子だった教師なら、捨てやすいものだ。", why: "even for は「〜にとってさえ」です。捨てやすそうな人にとっても難しい、と言っています。" },
        { t: "おとなしい子には言いたいことがないと信じるのは難しく、自分もかつておとなしい子だった教師でさえ、そう信じるのをあきらめる。", why: "is hard to give up を 2 つに分けています。難しいのは「捨てること」で、「信じること」ではありません。" } ] },
      { type: "choice", q: "「便利だからといって、物は必ずしも必要だとは限らない」を表す英文はどれですか。", to: 7, opts: [
        { t: "Things are not always necessary just because they are convenient.", ok: true, why: "not always で「必ずしも〜とは限らない」、just because で「〜だからといって」を表します。not は just because の節まで届いています。" },
        { t: "Things are not necessary, because they are convenient.", why: "コンマがあるので、not は because の前で止まります。「便利なので、必要でない」という文になります。" },
        { t: "Things are always unnecessary because they are convenient.", why: "「便利なので、いつも不要だ」となります。always が打ち消されていないので、部分否定になりません。" },
        { t: "Things are always necessary because they are convenient.", why: "否定の語がありません。「便利なので、いつも必要だ」と、逆の意味になります。" } ] }
    ]
  },

  miss: [
    ["and の相手を、すぐ前の語だと決める", "and の後ろの形を見て、前から同じ形をさがします。両方を同じ場所に入れて読み、意味が通るかを確かめます。", 0],
    ["I don't know where is he. と書く", "大きな文の一部になった節の中は、主語＋動詞の順です。I don't know where he is. とします。", 1],
    ["「5 時までに帰る」を I will come home until five. と書く", "期限は by です。until は、「いる」「待つ」のような続くことに使います。", 2],
    ["because the rain、although the rain と書く", "名詞だけを連れるのは because of と despite です。後ろに主語と動詞があるかを見ます。", 3],
    ["「雨が降らない限り」を unless it doesn't rain と書く", "unless は、もう否定を含みます。unless it rains とします。", 4],
    ["Not all や not every を「全部〜ない」と訳す", "「全部〜とは限らない」「〜でないものもある」です。1 つもないときは none や not … any を使います。", 6],
    ["not … because を見て、いつも「〜なので、…しなかった」と訳す", "動詞が本当に起きたかを、前後から確かめます。起きていれば「…したのは、〜だからではない」です。", 7],
    ["few と a few、hardly と hard を同じだと思う", "few は「ほとんどない」、a few は「少しはある」です。hardly は「ほとんど〜ない」で、「熱心に」の意味はありません。", 8]
  ]
});
}
