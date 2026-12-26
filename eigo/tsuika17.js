/* 二次の追加：下線部和訳 1 題（funabin。時制が鍵）と、和文英訳 1 題（k-aikagi。接続詞が鍵）。英文、日本語の文、設問、訳例はすべて自作。
   形は wayaku.js と waei.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika17.md。
   読む順：wayaku.js、waei.js、tsuika4.js より後、page.js・kaku.js より前に読む。
   [1]〜[3] は段落の番号（和訳の題は、画面では段落が 1 つに続いて出るため） */
EIGO.wayaku.push(
  { id: "funabin", title: "船で届く手紙", topic: "手紙と時間", lv: 3, min: 20, syn: ["挿入", "名詞節", "関係詞", "省略", "形式主語・目的語", "比較", "語義・比喩"],
    pre: "[1] When I was nine, my father spent a year at a weather station on an island where a ship called only three times a year. His letters reached us in bundles, months old. “I have caught a terrible cold,” began one that he had written in February. My mother was reading it aloud to us, in June, and she stopped. “Well,” she said at last, “either he got over that months ago or he didn't,” and she went on reading.\n[2] Years later, in a Latin class, I learned that the Romans had noticed the same difficulty. Their letters, too, could be old before they were read, and some writers had found a way around it.",
    u: "Because he knew that by the time his letter was opened he would long since have laid down his pen, and that the cold he was complaining of would, with luck, have left him, a Roman writing to a friend would sometimes, by choice rather than by mistake, put himself in the reader's place and say “I was writing” in a letter he had not yet finished, where we, who take it for granted that now is the same moment for everybody, would say “I am writing.”",
    post: "\n[3] At the time I thought of this as the odd habit of a dead language, and had no use for it. When I catch a cold now, everyone I know can hear about it before I have finished sneezing, and nobody has to wonder whether I still have it. Then, one afternoon last week, I left a note for my daughter on the kitchen table. “I have gone to the shop,” I wrote. “I will be back by five.” I was standing in the kitchen at the time, with one arm in my coat.",
    gloss: [["weather station", "測候所（天気を観測する所）"], ["call", "（ここでは、船が）寄る"], ["bundle", "束"], ["Latin", "ラテン語（昔のローマの人々の言葉）"], ["sneeze", "くしゃみをする"]],
    marks: [["主語", "a Roman"], ["動詞", "would sometimes, by choice rather than by mistake, put"]],
    bone: { q: "下線部全体の、主節の主語と動詞はどれですか。", opts: [
      { sv: ["a Roman", "would put"], ok: 1, why: "Because … have left him, までは理由を言う前置きです。その後ろから主節が始まります。writing to a friend は a Roman の説明で、would と put の間には、割り込みがあります。put と and の後ろの say が並んでいます。" },
      { sv: ["he", "knew"], c: "subj", why: "Because で始まるまとまりの中の、主語と動詞です。この he は、後ろに出てくる a Roman のことです。" },
      { sv: ["the cold", "would have left"], c: "coord", why: "and that の後ろの主語と動詞です。knew の中身は、that by the time … と and that the cold … の 2 つで、これは 2 つ目に当たります。" },
      { sv: ["we", "would say"], c: "attach", why: "where で始まる、後から足した説明の中の、主語と動詞です。「私たちなら〜と言うところで」と、ローマ人と比べています。" } ] },
    link: { name: "かかり先", q: "by the time his letter was opened は、どの動詞の「時」を表していますか。", opts: [
      { en: "would long since have laid down", ok: 1, why: "「手紙が開かれる時までに、もうペンを置いている」というつながりです。書いている時から見て、これから先のある時を決めています。" },
      { en: "knew", c: "attach", why: "that の中の語句を、that の外の動詞にかけています。手紙が届く前、まだ書いているうちから、わかっていたのです。" },
      { en: "was complaining", c: "attach", why: "was complaining は、the cold を説明する節の中の動詞です。かぜのつらさをこぼしているのは、手紙を書いている時です。" },
      { en: "had not yet finished", c: "attach", why: "a letter を説明する節の中の動詞です。手紙が開かれる時までに、まだ書き終えていない、というのでは、話が合いません。" } ] },
    mean: { name: "語義", q: "put himself in the reader's place は、ここでは、どうすることを言っていますか。", opts: [
      { t: "手紙が読まれる時を「今」と考えて書く", ok: 1, why: "そうした結果が、まだ書いている途中なのに “I was writing” と記すことです。友人が読む時には、書くことはもう過去になっています。後ろの now is the same moment for everybody（今はだれにも同じ時だ）とくらべられているのも、「時」の話だからです。" },
      { t: "読んだ友人がどんな気持ちになるかを思いやる", c: "idiom", why: "「相手の身になる」は、気持ちを思いやるときによく使います。けれど、ここで変わっているのは am writing が was writing になる所、つまり、いつから見て言うかです。友人の気持ちの話は出てきません。" },
      { t: "友人が今いる場所の様子を思いうかべて書く", c: "word", why: "place を「場所」と取っています。in 〜's place は「〜の立場に」です。前に出てくるのも、手紙がどこで開かれるかではなく、開かれるころにはどうなっているか、です。" },
      { t: "書き終えた手紙を、友人のつもりで読み返す", c: "jisei-8", why: "この手紙は、まだ書き終えていません（a letter he had not yet finished）。読み手の側に立つのは、書いている途中のことです。" } ] },
    slip: { lines: [
      { t: "自分の手紙が開かれるころには、自分はとっくにペンを置いているだろうし、", c: "jisei-8", why: "would have laid down は、書いている時から見た「これから」のことです。will have laid down の will が、knew に合わせて would になっています。" },
      { t: "つらいとこぼしているかぜも、運がよければ治っていたはずだとわかっていたので、", bad: 1, c: "jisei-8", fix: "would have left は、ここでは「〜だったはずだ（実際はちがう）」という仮定ではありません。前の would have laid down と同じ形で並び、手紙が開かれるころにはどうなっているかを、先回りして考えています。治るかどうかは、まだわかりません。", right: "つらいとこぼしているかぜも、運がよければ治っているだろうとわかっていたので、" },
      { t: "友人に手紙を書くローマ人は、まちがえたからではなく、自分の考えで、", c: "comp", why: "A rather than B は「B ではなく A」「B というより A」です。by choice は「自分で選んで」、by mistake は「まちがえて」です。" },
      { t: "読み手の身になって、書き終えてもいない手紙に「私は書いていた」と記すことがあった。", c: "jodoushi-5", why: "この would は sometimes といっしょに、昔くり返していたことを表します。「〜だろう」とは訳しません。" },
      { t: "今という時はだれにとっても同じだと決めこんでいる私たちなら、「私は書いている」と言うところである。", c: "attach", why: "where 以下を、別の文に分けています。who … everybody は we の説明なので、「〜と決めこんでいる私たち」とまとめています。" } ] },
    model: "自分の手紙が開かれるころには、自分はとっくにペンを置いているだろうし、つらいとこぼしているかぜも、運がよければ治っているだろうとわかっていたので、友人に手紙を書くローマ人は、時に、まちがえたからではなく自分の考えで、読み手の身になって、まだ書き終えてもいない手紙の中で「私は書いていた」と言うことがあった。今という時はだれにとっても同じだと当たり前のように思っている私たちなら、「私は書いている」と言うところである。",
    parts: [
      ["Because he knew that … and that", "「〜とわかっていたので」。わかっていた中身は 2 つある（ペンのことと、かぜのこと）。he は、後ろの a Roman のこと", "coord"],
      ["by the time his letter was opened he would long since have laid down his pen", "「手紙が開かれるころには、とっくにペンを置いているだろう」。書いている時から見た、先のこと。「置いていたはずなのに」としない。「とっくに書き終えているだろう」でもよい", "jisei-8", "mood"],
      ["the cold he was complaining of would, with luck, have left him", "「つらいとこぼしているかぜも、運がよければ治っているだろう」。cold の後ろに that が省かれている。cold は「寒さ」ではない。「かぜが抜けている」でもよい", "ellip"],
      ["a Roman writing to a friend would sometimes", "主節の主語。「友人に手紙を書くローマ人は、〜することがあった」。would は、昔くり返したこと。sometimes を落とさない", "subj"],
      ["by choice rather than by mistake", "「まちがえたからではなく、自分の考えで」。「うっかりではなく、わざと」「あえて」でもよい。どちらを打ち消すのかを逆にしない", "comp"],
      ["put himself in the reader's place", "「読み手の身になって」「読み手の立場に立って」。「読み手の場所に体を置く」では伝わらない", "idiom"],
      ["say “I was writing” in a letter he had not yet finished", "「まだ書き終えていない手紙の中で『私は書いていた』と言う」。in a letter は say にかかる。手紙の文なので、「言う」は「書く」「記す」でもよい", "attach"],
      ["where we", "「私たちなら〜と言うところで」。where は、場所をたずねる「どこ」ではない。2 つの文に分けて「一方、私たちなら〜と言うだろう」でもよい", "order"],
      ["take it for granted that now is the same moment for everybody", "「今はだれにとっても同じ時だと、当たり前に思っている」。it は that 以下のことで、「それ」と訳さない。now は、ここでは名詞で「今という時」", "voc"] ] }
);
EIGO.waei.push(
  { id: "k-aikagi", title: "合いかぎの隠し場所", topic: "和文英訳", lv: 3, min: 18, syn: ["主語なし", "慣用句・比喩", "時制・仮定", "強調・限定", "長い連体修飾"],
    ja: "かぎをなくすといけないと思い、合いかぎを一本、庭に隠しておいた。人に見つかっては困るので、だれも思いつきそうにない場所を選んだ。ところが、いざかぎをなくしてみると、合いかぎをどこに隠したのか、自分でも思い出せない。家に入れなかったのは、備えを怠ったからではなく、用心しすぎたからである。妹が帰ってくるまでの二時間、私は庭じゅうの石を一つ残らず裏返していた。",
    sv: { q: "3 文目の「合いかぎをどこに隠したのか、自分でも思い出せない」を、That day, however,（主語）（動詞）where I had hidden it. の形の英文にします。「いざ〜してみると」は、次の段で考えます。文法も意味も正しい組はどれですか。", opts: [
      { sv: ["I", "could not remember"], ok: 1, why: "思い出せないのは「私」です。日本文は「思い出せない」ですが、かぎをなくした日のことなので、That day に合わせて過去にします。「自分でも」は、even I と主語に付けるか、myself を足して表せます。" },
      { sv: ["I", "cannot remember"], k: "bunpo", c: "etense", why: "「思い出せない」の形につられています。日本語では、過去の話の中に「〜ない」を混ぜて、その場にいるように見せることがあります。英文では、That day に合わせて過去にします。" },
      { sv: ["I", "could not remind"], k: "goho", why: "remind は「（人）に思い出させる」で、すぐ後ろに「だれに」が要ります。自分が思い出すことには remember を使います。" },
      { sv: ["the spare key", "could not be remembered"], k: "bunpo", why: "受け身にして主語を置いたので、後ろの where 以下が、文の中で仕事をしなくなります。where 以下は、remember の「何を」に当たる所に置きます。" } ] },
    iikae: [
      { q: "「かぎをなくすといけないと思い」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "かぎをなくすかもしれないと考え、その時に備えて", ok: 1, why: "隠した時、かぎはまだ手もとにあります。起こるかもしれないことに前もって備えるので、in case を使うか、thinking that I might lose it のように書けます。" },
        { t: "もしかぎをなくしたら、その時になってから", k: "imi", why: "if I lost my key の意味です。なくした後に隠すことになり、順番が逆です。" },
        { t: "かぎをなくすことが、決してないように", k: "imi", why: "so that I would not lose my key の意味です。合いかぎを隠しても、かぎをなくすことは防げません。なくした時に困らないように、備えています。" },
        { t: "かぎをもうなくしてしまい、困っていたので", k: "imi", why: "because I had lost my key の意味です。かぎをなくすのは、3 文目の出来事です。" } ] },
      { q: "「いざかぎをなくしてみると」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "実際にかぎをなくした時になって", ok: 1, why: "「いざ〜してみると」は、考えていたことが本当に起きたときに使います。起きたことなので、if ではなく when を使い、actually や really を足します。" },
        { t: "ためしにかぎをなくしたことにすると", k: "imi", why: "「〜してみる」を try と取っています。わざとなくしたのではありません。" },
        { t: "この先もしかぎをなくすことがあれば", k: "imi", why: "まだ起きていないことを、仮に置く言い方です。この人は本当にかぎをなくし、家に入れませんでした。" },
        { t: "かぎをなくすたびに、いつも決まって", k: "imi", why: "whenever I lost my key の意味です。くり返し起きたことではなく、この日の話です。" } ] } ],
    err: { lines: [
      { t: "I hid a spare key in the garden in case I lost the one I always carried.", why: "the one は the key のことです。in case の後ろは、過去の話なので lost とします。なくしたらどうしよう、と隠した時に考えています。" },
      { t: "I did not want anyone to find it, so I chose a place that nobody was likely to think of.", why: "「見つかっては困る」を「だれにも見つけてほしくない」と考えています。think of の of は、a place を説明するために要る語です。" },
      { t: "When I actually lost my key, however, even I had no idea where the spare one was.", why: "「思い出せない」を「まったくわからなかった」と言いかえています。where の後ろは、主語、動詞の順です。" },
      { t: "I was locked out not because I had failed to prepare but because I had been too much careful.", bad: 1, k: "bunpo", fix: "careful は形容詞なので、「〜しすぎ」は too をすぐ前に置いて too careful とします。too much が付くのは、too much care のような名詞です。強めるなら、順を逆にして much too careful とします。", right: "I was locked out not because I had failed to prepare but because I had been too careful." },
      { t: "I spent the next two hours, until my sister came home, turning over every stone in the garden.", why: "spend＋時間の後ろは 〜ing です。石を裏返すことは、妹が帰る時まで続きました。続くことの終わりなので until です。期限を表す by は使いません。" } ] },
    models: [
      ["英訳例 1", "I hid a spare key in the garden in case I lost the one I carried. I did not want anyone to find it, so I chose a place that nobody was likely to think of. When I actually lost my key, however, even I could not remember where I had hidden the spare one. I could not get into the house, not because I had failed to prepare, but because I had been too careful. I spent the two hours until my sister came home turning over every single stone in the garden."],
      ["英訳例 2", "I was afraid that I might lose my house key, so I kept another one hidden in the garden. Since I did not want it to be found, I had picked a spot that would never occur to anyone. Then I really did lose my key, and I discovered that I myself had no idea where the other one was. What kept me out of my own house was not a lack of preparation but too much caution. My sister did not come home for two hours, and by then there was not a stone in the garden that I had not turned over."]],
    parts: [
      ["かぎをなくすといけないと思い", "起こるかもしれないことに備えている。in case I lost my key、I was afraid that I might lose my key, so 〜 など。if I lost my key や because I lost my key としない", "ikenai", "imi"],
      ["合いかぎを一本、庭に隠しておいた", "I hid a spare key in the garden、I kept another key hidden in the garden など。had hidden でもよい。合いかぎは an extra key や a second key でもよい", "kakusu", "goho"],
      ["人に見つかっては困るので", "I did not want anyone to find it, so 〜、so that nobody would find it など。「困る」を have trouble と直訳しなくてよい", "mitsukaru", "imi"],
      ["だれも思いつきそうにない場所を選んだ", "a place that nobody would think of、a spot that would never occur to anyone など。think の後ろの of を落とさない", "basho", "goho"],
      ["いざかぎをなくしてみると", "本当に起きたこと。when I actually lost my key、then I really did lose my key など。if や「ためしに」の try としない", "iza", "imi"],
      ["合いかぎをどこに隠したのか、自分でも思い出せない", "I could not remember where I had hidden it など、過去にそろえる。where の後ろは、主語、動詞の順で、where had I hidden としない。hidden は had のない I hid でもよい。「自分でも」は even I や myself", "etense", "bunpo"],
      ["家に入れなかったのは、備えを怠ったからではなく、用心しすぎたからである", "打ち消すのは理由のほうで、家に入れなかったことは本当。I could not get in, not because 〜 but because 〜 など。not because of A but because of B と、名詞で書いてもよい。「備えを怠った」は I had failed to prepare や I had not been prepared、「用心しすぎた」は too careful など", "wake", "bunpo"],
      ["妹が帰ってくるまでの二時間", "ずっと続いたことの終わりは until。for two hours, until my sister came home や spent two hours until 〜 など。before my sister came home でもよい。until の後ろに will は置かない。妹は my sister だけでよい", "made", "bunpo"],
      ["庭じゅうの石を一つ残らず裏返していた", "turn over every stone in the garden。二時間続いたことなので、spent two hours turning over 〜 や was turning over 〜 とするとよく合う。turned over でもよい。leave no stone unturned だけだと、「あらゆる手をつくす」という決まった意味に取られやすい", "ishi", "imi"] ] }
);
