/* 二次の追加：和文英訳 1 題（k-kabe。時制が鍵）と、下線部和訳 1 題（toby。文の骨組みが鍵）。日本語の文、英文、設問、訳例はすべて自作。
   どちらも、中学の文法と、その単元までに習う文法だけで解ける。文法の表と語法の確かめは review/eigo-tsuika26.md。直すときも、後の単元の形や用語を入れない。
   形は waei.js と wayaku.js の先頭の説明と同じ。読む順：waei.js、wayaku.js、tsuika4.js より後、page.js・kaku.js より前に読む */
EIGO.waei.push(
  { id: "k-kabe", title: "カレンダーの下の壁", topic: "和文英訳", lv: 2, min: 18, syn: ["時制・仮定", "主語なし"],
    ja: "引っ越しの前の日、台所の壁からカレンダーを外すと、その下だけが白く残っていた。それまで七年、毎日見ていた壁である。私たちは、もともと黄色い壁だと思っていた。色が少しずつ変わっていたことに、だれも気づかなかったのである。",
    sv: { q: "2 文目の「それまで七年、毎日見ていた」を、主語に we を補って、By then, we （　　） that wall every day for seven years. の形の英文にします。（　　）に入れて、文法も意味も正しい動詞の形はどれですか。", opts: [
      { en: "had seen", ok: 1, why: "見る時は「それまで」、つまりカレンダーを外した日です。その過去の日に立って、七年前からその日までを見るので、had＋過去分詞にします。自分の英文では、had been looking at と書いても正解です。" },
      { en: "were seeing", k: "bunpo", c: "etense", why: "「見ていた」の「ていた」を、進行形にしています。過去進行形は、ある時の途中を見せる形で、その時までの七年という長さは表せません。それに、「見える」の see は、ふつう進行形にしない動詞です。" },
      { en: "have seen", k: "bunpo", c: "etense", why: "have seen は、今に立って、今までを見る形です。この話では、カレンダーを外した過去の日に立っています。By then（その時までに）とも合いません。" },
      { en: "used to see", k: "bunpo", c: "etense", why: "used to は「昔はよく〜していた」と、今は違う習慣を言う形です。for seven years のように、続いた長さを言う文には使いません。" } ] },
    iikae: [
      { q: "「その下だけが白く残っていた」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "カレンダーの後ろの所だけは、まだ白いままだった", ok: 1, why: "外した時に、どんな様子だったかを言っています。動作の途中ではなく状態なので、was still white と書けます。「残っていた」を、進行形にする必要はありません。" },
        { t: "カレンダーの後ろの所だけを、まだ白く塗っていた", k: "imi", why: "「ていた」を、動作の途中と取っています。was painting の意味になり、だれかが壁を塗っている場面になります。" },
        { t: "カレンダーを外した所だけが、急に白くなり始めた", k: "imi", why: "began to turn white の意味です。白いのは、外したから変わったのではなく、前からずっと白かった所です。" },
        { t: "白いカレンダーだけが、台所の壁にまだ残っていた", k: "imi", why: "白いのがカレンダーになっています。カレンダーはもう外しました。白いのは、その下の壁です。" } ] },
      { q: "「もともと黄色い壁だと思っていた」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "壁ははじめから黄色だったのだと、信じていた", ok: 1, why: "「はじめから」は、思っていた時よりも前からのことです。had always been yellow のように、always を使って書けます。" },
        { t: "壁は前は黄色だったが、今は違うと信じていた", k: "imi", why: "the wall used to be yellow の意味です。「もともと」を「昔は」と取っています。壁は、見ていた間も黄色く見えていました。" },
        { t: "壁をいつか黄色に塗りかえようと考えていた", k: "imi", why: "were thinking of painting the wall yellow の意味で、これからの計画の話です。「黄色い壁だ」と思っていたのであって、黄色にしたかったのではありません。" },
        { t: "壁は毎年、少しずつ黄色くなるのだと知っていた", k: "imi", why: "最後の文と逆になります。色が変わっていることには、だれも気づいていませんでした。" } ] } ],
    err: { lines: [
      { t: "The day before we moved, I took the calendar down from the kitchen wall, and only the part behind it was still white.", why: "took は 1 回の動作、was still white はその時の様子です。どちらも過去形で表せます。only the part behind it が「その下だけ」に当たります。" },
      { t: "Until then, we were believing that the wall had always been yellow.", bad: 1, k: "bunpo", c: "etense", fix: "believe は、考えの状態を表す動詞です。日本語が「思っていた」「信じていた」でも、進行形にはしません。Until then（その時まで）があるので、had believed としてもかまいません。", right: "Until then, we believed that the wall had always been yellow." },
      { t: "We had seen that wall every day for seven years.", why: "カレンダーを外した日に立って、そこまでの七年を見ています。had＋過去分詞で合っています。" },
      { t: "Its color had been changing little by little all that time,", why: "change は「変わる」という動作なので、進行形にできます。その日までずっと変わり続けていたので、had been changing です。" },
      { t: "but nobody had noticed.", why: "その日まで、一度も気づかなかったということです。nobody に「だれも〜ない」がふくまれるので、not は付けません。" } ] },
    models: [
      ["英訳例 1", "The day before we moved, I took the calendar down from the kitchen wall. Only the part behind it was still white. We had seen that wall every day for seven years, and we believed that it had always been yellow. Its color had been changing little by little, but nobody had noticed."],
      ["英訳例 2", "On the day before our move, I took down the kitchen calendar and found a white square on the wall. By then we had been looking at that wall every day for seven years. We all thought that it had been yellow from the beginning. In fact, it had been slowly turning yellow all that time, and none of us had noticed."]],
    parts: [
      ["引っ越しの前の日", "the day before we moved、the day before our move など。the day before だけだと、何の前の日かが決まらない。過去の話なので、yesterday にはしない", "zenjitsu", "goho"],
      ["カレンダーを外すと", "日本文に主語がない。外した人は I でも we でも正解。took the calendar down（off the wall）、when I took down the calendar など。1 回の出来事なので過去形にする。if としない", "esubj", "imi"],
      ["その下だけが白く残っていた", "その時の様子。only the part behind it was still white、stayed white、remained white など。「その下」はカレンダーにかくれていた所なので、behind がよい。under は「カレンダーより下のほう」とも読める。found a white square on the wall でもよい。was remaining white としない。only が抜けると、ほかの所も白かったように読める", "nokoru", "bunpo"],
      ["それまで七年、毎日見ていた", "その日までの七年のこと。had seen、had looked at、had been looking at のどれを使って 〜 every day for seven years と書いても正解。have seen、were seeing、used to see 〜 for seven years としない。The wall was the one we had seen … のように、壁を説明する形で書いてもよい", "etense", "bunpo"],
      ["もともと黄色い壁だと思っていた", "thought（believed、had thought）that the wall had always been yellow、that it was a yellow wall など。were believing や were thinking としない。thought の後ろを is yellow のままにしない。「もともと」は always や from the beginning で出す", "omou", "bunpo"],
      ["色が少しずつ変わっていた", "ずっと続いていた変化。had been changing little by little、was slowly changing など。had changed little by little でもよい。is changing や has been changing としない。「少しずつ」は slowly や gradually でもよい", "kawaru", "bunpo"],
      ["だれも気づかなかった", "nobody（none of us）had noticed または noticed。「変わっていたこと」を、noticed that 〜 と後ろに続けてもよい。nobody didn't notice と、打ち消しを 2 つ重ねない", "kizuku", "goho"] ] }
);
EIGO.wayaku.push(
  { id: "toby", title: "トビーと歩く公園", topic: "公園と犬", lv: 2, min: 16, syn: ["長い主語", "並列", "無生物主語", "語義・比喩"],
    pre: "Every evening for six years I have walked our dog, Toby, in the park behind the station, and I have talked about the weather with the same ten people.",
    u: "The owners of the dogs in the park call one another “Max's mom” or “Bella's uncle,” and find any face without a dog beside it a complete mystery. This habit makes a small dog with three legs a star and leaves the judge at the other end of its leash without a name.",
    post: "Last month I was standing in line at the bank. The woman behind the glass looked at me for a long time, and I looked at her. I knew her, and she knew me. But who was she? Then she looked down at the floor beside my feet. “Oh,” she said, “you're Toby's brother. How is he?”",
    gloss: [["owner", "飼い主"], ["mom", "お母さん"], ["judge", "裁判官"], ["leash", "（犬をつなぐ）引き綱、リード"]],
    marks: [["主語", "The owners"], ["動詞", "call"], ["動詞", "find"], ["主語", "This habit"], ["動詞", "makes"], ["動詞", "leaves"]],
    bone: { q: "下線部の 1 文目で、はじめに出てくる主語と動詞の組はどれですか。", opts: [
      { sv: ["The owners", "call"], ok: 1, why: "of the dogs と in the park をかっこに入れて外すと、The owners call が残ります。and の後ろの find も、主語は同じ The owners です。" },
      { sv: ["the dogs", "call"], c: "subj", why: "the dogs は of のかたまりの中にあり、だれの飼い主かを説明しています。複数なので call と形は合いますが、主語にはなりません。" },
      { sv: ["the park", "call"], c: "attach", why: "the park は動詞のすぐ前にありますが、in のかたまりの中です。単数なので、主語なら calls になるはずです。" },
      { sv: ["any face", "find"], c: "bunkei-1", why: "any face は find の後ろにあります。「する」側ではなく「される」側で、主語は前の The owners です。" } ] },
    link: { name: "かかり先", q: "find any face without a dog beside it a complete mystery で、a complete mystery は、何のことを言っていますか。", opts: [
      { t: "any face のことで、その顔がまったくのなぞだという関係", ok: 1, why: "without a dog beside it をかっこに入れると、find any face a complete mystery が残ります。間に is を入れて any face is a complete mystery と言えるので、「A を B だと思う」という形です。A に長い説明が付いて、B が離れています。" },
      { t: "a dog のことで、そばの犬がまったくのなぞだという関係", c: "attach", why: "近くにある a dog と結んだ読みです。a dog は without のかたまりの中にあり、しかも「そばに犬がいない」と言っているので、その犬の説明はできません。" },
      { t: "The owners のことで、飼い主たちがまったくのなぞだという関係", c: "voc", why: "主語とイコールになる語だと考えた読みです。find は be 動詞とちがい、後ろの 2 つ、「何を」と「どうだと」を結びます。それに、The owners は複数なので、a mystery と 1 つにはなりません。" },
      { t: "find の「何を」で、どの顔にもなぞを見つけてやるという関係", c: "voc", why: "「だれに」「何を」と並ぶ形だと考えた読みです。find は「人に物を見つけてやる」とも使えますが、ここでは「顔に、なぞを見つけてやる」となり、知り合いの呼び方の話につながりません。" } ] },
    mean: { name: "語義", q: "leaves the judge at the other end of its leash without a name は、ここではどういうことですか。", opts: [
      { t: "犬の横にいる裁判官は、だれにも名前を知られないままだ", ok: 1, why: "leave A B は「A を B のままにしておく」です。A は the judge で、at the other end of its leash は、裁判官がどこにいるかの説明です。B が without a name（名前のない）です。its は、三本足の犬を指します。" },
      { t: "裁判官は、名前の書いていない引き綱を置いて帰ってしまう", c: "attach", why: "without a name を、すぐ前の leash にかけ、leave を「置いていく」と取った読みです。leaves の主語は裁判官ではなく、This habit です。" },
      { t: "裁判官は、自分の犬に名前を付けないまま散歩をさせている", c: "subj", why: "名前がないのを、犬のほうだと考えた読みです。leaves のすぐ後ろにあるのは the judge なので、「名前のない」のは裁判官です。" },
      { t: "裁判官は、名前も言わずに引き綱を外して公園を出ていく", c: "word", why: "leave を「去る」と取った読みです。「去る」なら、主語が人や乗り物で、後ろに出ていく場所が来ます。ここの主語は「習慣」で、後ろは人です。" } ] },
    slip: { lines: [
      { t: "公園に来る犬の飼い主たちは、", c: "subj", why: "The owners of the dogs in the park までが主語です。「公園で会う犬の飼い主たちは」でもかまいません。" },
      { t: "互いを「マックスのお母さん」「ベラのおじさん」などと呼び、", c: "word", why: "call A B で「A を B と呼ぶ」です。one another（お互い）が A、“ ” の中が B です。" },
      { t: "そばに犬のいない顔は、どれも、だれの顔なのか、まったく見当がつかない。", c: "natural", why: "「まったくのなぞだと思う」を、日本語らしく言いかえています。「だれの顔なのか」は、何がなぞなのかをはっきりさせるために足した言葉です。" },
      { t: "この習慣のおかげで、三本足の小さな犬にも、あこがれのスターができ、", bad: 1, c: "voc", fix: "make の後ろを「犬に」「スターを」と取った訳です。with three legs をかっこに入れると、a small dog と a star が並び、その間が切れ目だとわかります。切れ目に is を入れると、a small dog is a star と言えるので、「A を B にする」の形です。スターなのは、三本足の犬のほうです。", right: "この習慣のおかげで、三本足の小さな犬は人気者になり、" },
      { t: "引き綱のもう一方の端にいる裁判官は、名前のないままになっている。", c: "attach", why: "its leash は、その三本足の犬の引き綱です。片方の端に犬、もう片方の端に、綱を持つ裁判官がいます。" } ] },
    model: "公園に来る犬の飼い主たちは、互いを「マックスのお母さん」や「ベラのおじさん」と呼び、そばに犬がいない顔は、どれもまったくのなぞだと感じる。この習慣のせいで、三本足の小さな犬は人気者になるのに、その引き綱のもう一方の端にいる裁判官は、名前を知られないままである。",
    parts: [
      ["The owners of the dogs in the park", "「公園の（公園に来る）犬の飼い主たちは」。ここまでが 1 つの主語。「犬たちは」「公園は」を主語にしない", "subj"],
      ["call one another “Max's mom” or “Bella's uncle,”", "「互いを『マックスのお母さん』や『ベラのおじさん』と呼ぶ」。「呼び合う」でもよい。「電話する」「お母さんを呼ぶ」ではない", "word"],
      ["find any face without a dog beside it a complete mystery", "「そばに犬のいない顔は、どれもまったくのなぞだと思う（だれだかまったくわからない）」。顔＝なぞの関係が出ていればよい。「なぞを見つける」「なぞの犬」ではない。any を「どんな顔でも」と訳してもよい", "voc"],
      ["This habit makes a small dog with three legs a star", "「この習慣は、三本足の小さな犬をスター（人気者）にする」「この習慣のせいで（おかげで）、…人気者になる」。犬＝スターの関係。切れ目は legs と a star の間。「犬にスターを作る」「星を作る」ではない", "idiom"],
      ["leaves the judge at the other end of its leash", "「その犬の引き綱のもう一方の端にいる裁判官を、…のままにする」。「引き綱を持っている裁判官」でもよい。主語は This habit。「裁判官は去る」「引き綱を残す」ではない", "attach"],
      ["without a name", "裁判官の様子。「名前のないまま」「名前を知られないまま」「名なしのまま」。「名前のない引き綱」「名前のない犬」ではない", "natural"] ] }
);
