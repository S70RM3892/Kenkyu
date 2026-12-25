/* 二次の追加：下線部和訳 2 題（michishirube は文型が鍵、uwagi は語の意味を文脈から決めるのが鍵）。英文、設問、訳例はすべて自作。
   形は wayaku.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika16.md。
   読む順：wayaku.js より後、page.js より前に読む。
   [1]〜[4] は段落の番号（和訳の題は、画面では段落が 1 つに続いて出るため） */
EIGO.wayaku.push(
  { id: "michishirube", title: "分かれ道の道しるべ", topic: "村と道", lv: 3, min: 18, syn: ["長い主語", "関係詞", "形式主語・目的語", "無生物主語", "並列", "倒置", "前置詞+関係詞"],
    pre: "[1] The winter I was six, a milk lorry knocked down the signpost at the fork in the road below our village. It had two arms, one for the village and one for the sea, and the next day somebody put it up again the wrong way round. From then on the sea, according to the post, was at the top of our hill. Nobody in the village needed a signpost, so nobody gave it a thought. Strangers did need one. Every summer their cars climbed up to us, came out into the square, where the road ends, and stopped.\n[2] On the square was Mrs. Penrose's tea shop. The sea, she would tell them, was back down the hill and to the left, and she drew it for them on a paper napkin. But they had come such a long way, and the children were hungry, and there was a smell of apple cake, and so they sat down. Some of them came again the next year, by the same wrong road, on purpose. If Mrs. Penrose ever guessed what was bringing them to her door, she never said so. It went on for nineteen years.\n[3]",
    u: "The men from the county who at last set the signpost right went home pleased to have spared strangers a useless climb, and it never struck them that the mistake had kept the shop open all those years, or that within two summers their small kindness would cost Mrs. Penrose most of her customers and leave empty, one after another, the chairs in which so many people had found being lost no great misfortune.",
    post: "The shop is somebody's holiday home now.\n[4] My car has a voice in it that tells me where to turn, and it is hardly ever wrong. It takes me to the sea by the shortest road, and I get there without having spoken to anyone. Last August, for once, it led me up a farm track as far as a locked gate. A woman came out of the house, wiping her hands, and looked at the car, and then at me. “You'll be wanting the sea,” she said. “They all do. Come in. The kettle's on.”",
    gloss: [["lorry", "トラック"], ["signpost", "道しるべ（行き先を書いた板を付けた柱）"], ["fork", "（道の）分かれ目"], ["arm", "（ここでは、道しるべの）行き先を書いた板"], ["the wrong way round", "向きを逆にして"], ["square", "広場"], ["county", "（イギリスの）州（ここでは、州の役所）"], ["misfortune", "不運、災難"], ["farm track", "農場へ入る細い道"], ["You'll be wanting the sea", "海へ行きたいのでしょう"], ["the kettle's on", "お湯をわかしているところだ"]],
    marks: [["主語", "The men from the county"], ["動詞", "went home"], ["主語と動詞", "it never struck"]],
    bone: { q: "文の初めから、and it never struck them の前までの部分で、文の中心になる主語と動詞はどれですか。", opts: [
      { sv: ["The men from the county", "went"], ok: 1, why: "who at last set the signpost right は The men の説明です。外すと The men from the county went home（州の職員たちは家に帰った）が残ります。pleased 以下は、帰ったときの気持ちです。" },
      { sv: ["The men from the county", "set"], c: "subj", why: "set は、who の後ろにあり、The men を説明する節の動詞です。ここで主語が終わったと思うと、後ろの went の主語がなくなります。" },
      { sv: ["the county", "set"], c: "attach", why: "who は人を受けるので、すぐ前の the county ではなく The men にかかります。the county は from のかたまりの中の名詞です。" },
      { sv: ["The men from the county", "spared"], c: "voc", why: "to have spared は、pleased（満足して）の後ろで、なぜ満足したのかを言う形です。to の後ろにあるので、文の中心の動詞にはなりません。" } ] },
    link: { name: "かかり先", q: "leave empty の empty は「空（から）の」です。何が空になるのですか。文の中の語句から選んでください。", opts: [
      { en: "the chairs", ok: 1, why: "ふつうの順なら leave the chairs empty（いすを空のままにする）です。the chairs の後ろに長い説明が付くので、短い empty を先に言い、長い「何を」を後ろへ回しています。one after another は、間にはさまった語句です。" },
      { en: "Mrs. Penrose", c: "voc", why: "Mrs. Penrose は、cost の後ろで「だれに」に当たる語です。and の後ろの leave には、別の「何を」が要ります。" },
      { en: "most of her customers", c: "coord", why: "cost の後ろの「何を」です。and が結ぶのは cost … と leave … で、leave の「何を」は leave の後ろにあります。" },
      { en: "their small kindness", c: "order", why: "これは would cost と leave の主語で、空にする側です。leave の「何を」は、empty と one after another の後ろをさがします。" } ] },
    mean: { name: "語義", q: "the chairs in which … no great misfortune から、そのいすに座った人たちについて、どんなことがわかりますか。", opts: [
      { t: "道に迷ったことを、それほどひどい目にあったとは思わなかった", ok: 1, why: "found の後ろは、「何を」が being lost（道に迷っていること）、「どうだ」が no great misfortune（たいした不運ではない）です。find A B で「A を B だと思う、A が B だとわかる」です。" },
      { t: "道に迷ったうえに、めったにないほどひどい目にあった", c: "neg", why: "no を落とした読みです。no great misfortune は「たいした不運ではない」です。お茶とケーキで休み、次の年にまた来た人までいました。" },
      { t: "道に迷った人を見つけて、ひどい目にあわずにすむようにした", c: "word", why: "found を「見つけた」と読んでいます。being lost は「迷っている人」ではなく「道に迷っていること」です。迷っていたのは、座った人たち自身です。" },
      { t: "道に迷わずに店を見つけたので、ひどい目にあわなかった", c: "natural", why: "no を being lost に付けた読みです。この人たちは、道しるべのせいで道に迷い、海へ行くつもりで村に来ていました。" } ] },
    slip: { lines: [
      { t: "ようやく道しるべを正しい向きに直した州の職員たちは、よその人たちがむだに坂を上らずにすむようにしてやれたと満足して、家に帰った。", c: "voc", why: "set A right は「A を正しい状態にする」、spare 人 A は「人に A（いやなこと）をさせずにすませる」です。どちらも、動詞の後ろの 2 つの語句を正しく訳しています。" },
      { t: "あの間違いのおかげで、店がその何年もの間、閉まらずにいたのだとは、彼らは少しも思いつかなかった。", c: "natural", why: "kept the shop open は「店を開いたままにしておいた」です。物が主語なので「間違いのおかげで」と開いた、正しい訳です。strike は、ここでは「（考えが）頭に浮かぶ」です。" },
      { t: "また、夏が二度過ぎるまでに、自分たちの小さな親切のせいで、ペンローズさんが、客のほとんどにお金を払うことになるとも、", bad: 1, c: "voc", fix: "cost A B は「A に B を失わせる」です。A が Mrs. Penrose、B が most of her customers なので、失うのが客です。客はお金を払う相手ではありません。店がなくなったという、後ろの話ともつながりません。", right: "また、夏が二度過ぎるまでに、自分たちの小さな親切のせいで、ペンローズさんが、客のほとんどを失うことになるとも、" },
      { t: "そして、あれほど多くの人が腰をおろして、道に迷ったのもたいした災難ではないと感じた、あのいすが、", c: "attach", why: "in which 以下は the chairs の説明です。in which（そのいすで）を「腰をおろして」と出し、no great misfortune を「たいした災難ではない」とした、正しい訳です。" },
      { t: "一つ、また一つと空いてしまうとも、思いつかなかった。", c: "coord", why: "or that … would cost … and leave … の全体が、it never struck them の中身です。前の that と同じく「〜とは思いつかなかった」でまとめた、正しい訳です。" } ] },
    model: "ようやく道しるべを正しい向きに直した州の職員たちは、よその人たちがむだな坂を上らずにすむようにしてやれたと満足して、家に帰った。だが、あの間違いのおかげで店がその何年もの間続いてこられたのだとは、また、自分たちの小さな親切のせいで、夏が二度過ぎるまでに、ペンローズさんが客のほとんどを失い、あれほど多くの人が腰をおろして、道に迷ったのもたいした災難ではないと思ったいすが、次々に空になってしまうとは、彼らは思ってもみなかった。",
    parts: [
      ["The men from the county who at last set the signpost right went home", "「ようやく道しるべを正しい向きに直した州の職員（役人、人）たちは、家に帰った」。「郡の」でもよい。主節の動詞は went。set 〜 right は「正しく直す」。「右に置く」ではない", "subj"],
      ["pleased to have spared strangers a useless climb", "「見知らぬ（よその）人たちが、むだな坂を上らずにすむようにしてやったことに満足して」。「むだな手間を省いてやった」でもよい。「上り坂を分けてやった」ではない", "word"],
      ["it never struck them that", "「〜とは、彼らは思ってもみなかった（まったく思いつかなかった）」。it は that 以下を受けるので、「それ」と訳さない。「打つ」としない", "idiom"],
      ["the mistake had kept the shop open all those years", "「（道しるべの向きの）間違いのおかげで、店がその何年もの間、続いてきた（閉まらずにいた）」。「間違いが店を開かせ続けた」と、物を主語にしたままでもよい", "natural"],
      ["or that within two summers", "or は 2 つの that を結び、どちらも「思ってもみなかった」ことの中身。within two summers は「夏が二度過ぎるまでに」。「二年とたたないうちに」でもよい", "coord"],
      ["their small kindness would cost Mrs. Penrose most of her customers", "「彼らの小さな親切が、ペンローズさんに、客のほとんどを失わせる」。「親切のせいで、ペンローズさんが客のほとんどを失う」と開いてもよい。「費用がかかる」ではない", "voc"],
      ["leave empty, one after another, the chairs", "「いすを次々に空にしてしまう」。「空のいすを残す」とすると、いすが空になっていくという変化が消えるので、足りない", "order"],
      ["in which so many people had found being lost no great misfortune", "「（そこに座って）あれほど多くの人が、道に迷ったのもたいした不運（災難）ではないと思った（感じた）」。「そう悪いことではない」でもよい。the chairs の説明。「見つけた」ではない", "attach"] ] },

  { id: "uwagi", title: "父の結婚式の上着", topic: "服と体", lv: 3, min: 18, syn: ["語義・比喩", "指示内容", "関係詞", "名詞節", "並列", "分詞構文", "挿入", "省略"],
    pre: "[1] When I turned forty, my father gave me the jacket of the suit he had been married in. It was dark gray, and it had been made for him by a tailor in the town where he grew up. It would not button. I took it to Mr. Costa, who has a shop behind the station, and asked him, without much hope, whether anything could be done. A jacket is cut to a size, I thought, and that is the end of the matter.\n[2] Mr. Costa did not reach for his tape. He turned the jacket inside out. There was no lining in the back, and he ran his thumb down the long seam in the middle and smiled. “Whoever made this was expecting you,” he said. He showed me what he meant. On each side of the seam, where nobody would ever look, a strip of cloth as wide as his thumb had been folded back and left there. It had been waiting for more than forty years. I asked him why anyone should waste good cloth like that.\n[3]",
    u: "A good tailor, he told me, never takes the figures he has written in his book for the last word on the figure standing in front of him; he assumes that the man who orders a suit and the man who will be wearing it ten years later are two customers, each with a claim on him, and, allowing for dinners that have not yet been eaten, he puts away inside the seams, for the second, cloth that the first has paid for.",
    post: "He always tells the first one about it, Mr. Costa said, and the first one always says that he has no intention of getting fat.\n[4] When I went back a week later, the jacket buttoned easily. Down the back, on either side of the seam, ran a narrow band of darker gray that had never seen the sun. It would fade, he said, if I gave it a few summers. At home I turned the jacket inside out. He had not used all of the cloth. On each side there was still a thin strip of it, folded back and waiting, and from the kitchen my son, who is nine, was shouting that dinner was ready.",
    gloss: [["tailor", "仕立屋（注文に合わせて服を作ったり直したりする人）"], ["button", "ボタンがかかる"], ["tape", "（体をはかる）巻き尺"], ["turn 〜 inside out", "〜を裏返す"], ["lining", "裏地"], ["seam", "縫い目"], ["strip", "細長い布"], ["band", "帯のような線"], ["fade", "色があせる"]],
    marks: [["主語", "A good tailor"], ["動詞", "takes"], ["主語と動詞", "he assumes"], ["主語と動詞", "he puts away"]],
    bone: { q: "セミコロン（;）の後ろには、文の中心になる主語と動詞の組が 2 つあります。1 つ目は he assumes です。2 つ目はどれですか。", opts: [
      { sv: ["he", "puts away"], ok: 1, why: "and の後ろの allowing … eaten は、コンマではさまれた割り込みです。外すと he assumes … and he puts away …（彼は〜と考え、〜をしまっておく）と、同じ形が並びます。" },
      { sv: ["the man", "will be wearing"], c: "subj", why: "who の節の中の動詞で、どの男のことかを説明しています。その外側の the man … and the man … are two customers も、全体が assumes の中身です。" },
      { sv: ["he", "allowing"], c: "order", why: "allowing は、be 動詞のない ing の形なので、文の動詞になれません。and と he puts away の間に割り込んで、どんなことを考えてそうするのかを言っています。" },
      { sv: ["the first", "has paid"], c: "attach", why: "that the first has paid for は、cloth の説明です。どんな布かを言うまとまりの一部です。" } ] },
    link: { name: "指示内容", q: "for the second の the second は、だれのことですか。", opts: [
      { en: "the man who will be wearing it ten years later", ok: 1, why: "two customers を the first と the second で受けています。前に挙げた順のとおり、注文する男が the first、十年後に着ている男が the second です。" },
      { en: "the man who orders a suit", c: "refer", why: "こちらは先に挙げた客で、the first に当たります。布の代金を払うのは、注文する男のほうです。" },
      { en: "the next customer who comes to the shop", c: "natural", why: "店に次に来る、ほかの客ではありません。two customers の中身は、are の前に書いてあります。" },
      { en: "the figure standing in front of him", c: "attach", why: "目の前に立っているのは、今、服を注文している客です。その人のためだけなら、余分な布をしまっておく必要はありません。" } ] },
    mean: { name: "語義", q: "1 つ目の the figures と、2 つ目の the figure の意味の組み合わせとして、文脈に合うものはどれですか。", opts: [
      { t: "1 つ目は、はかった寸法。2 つ目は、客の体つき", ok: 1, why: "帳面に「書いた」もので、服を作るのに使う figures は、寸法の数字です。目の前に「立っている」figure は、人の体の形です。書いた数字と、変わっていく生身の体とを比べています。" },
      { t: "1 つ目は、服の図案。2 つ目は、図案どおりにできた服", c: "word", why: "figure には「図」の意味もありますが、「目の前に立っている」のは服ではなく客です。十年後の体の話にもつながりません。" },
      { t: "1 つ目は、服の値段。2 つ目は、客が払うつもりの金額", c: "natural", why: "1 つ目だけなら値段とも読めますが、金額が「目の前に立っている」とは言いません。文の後半も、金額ではなく、太ることの話です。" },
      { t: "1 つ目は、これまでの客の名前。2 つ目は、今いる客の名前", c: "refer", why: "figure には「人物」の意味がありますが、名前の意味はありません。後半は、同じ一人の客の、今と十年後の話です。" } ] },
    slip: { lines: [
      { t: "腕のよい仕立屋は、帳面に書いた寸法を、目の前に立っている客の体つきについての最終的な答えだとは、決して考えないのだという。", c: "idiom", why: "take A for B は「A を B だと思う」、the last word on 〜 は「〜についての最終的な結論」です。he told me を「〜のだという」と、文の終わりで出した、正しい訳です。" },
      { t: "服を注文する男と、十年後にその服を着ている男とは、二人の別々の客であって、", c: "coord", why: "the man who … and the man who … の全体が are の主語です。同じ一人の、今と十年後を、別の客とみなしています。" },
      { t: "どちらも、自分に苦情を言ってくるものと考え、", bad: 1, c: "word", fix: "claim は「苦情」ではなく、「当然のものとして求めること、その権利」です。日本語の「クレーム」とは意味がちがいます。each with a claim on him は「どちらも、仕立屋に対して求める権利を持っている」です。だから、今の客だけでなく、十年後の客のためにも布を残します。「要求できる立場にある」「言い分がある」と訳してもかまいません。「主張する」は動詞のときの意味なので、ここには合いません。", right: "どちらも、自分に対して求める権利を持っているものと考え、" },
      { t: "まだ食べていない晩ごはんの分を見こんで、", c: "natural", why: "allow for 〜 は「〜を計算に入れておく、見こむ」です。これから食べる晩ごはんで、体が大きくなる分を考えに入れています。" },
      { t: "一人目が代金を払った布を、二人目のために、縫い目の内側にしまっておくのである。", c: "attach", why: "puts away の「何を」は、後ろの cloth です。inside the seams と for the second が間に入っています。cloth の後ろの that 節も、正しくかけています。" } ] },
    model: "コスタさんによれば、腕のよい仕立屋は、帳面に書きとめた寸法を、目の前に立っている客の体つきについての最終的な答えだとは、決して考えない。服を注文する男と、十年後にそれを着ている男とは、二人の別々の客であり、どちらにも自分に対して求める権利があるものと考える。そして、まだ食べていない晩ごはんの分を見こんで、一人目が代金を払った布を、二人目のために、縫い目の内側にしまっておくのである。",
    parts: [
      ["never takes the figures … for the last word on", "「…を、〜についての最終的な（決定的な）答えだとは、決して思わない」。the last word は「最後の言葉」「最後の単語」と直訳しただけでは足りない", "idiom"],
      ["the figures he has written in his book … the figure standing in front of him", "前は「帳面に書いた寸法（数字）」、後ろは「目の前に立っている客の体（体つき）」。後ろは「人の姿」「人」でもよい。どちらも「数字」としたり、どちらも「図」としたりしない", "word"],
      ["he assumes that the man who orders a suit and the man who will be wearing it ten years later are two customers", "「注文する男と、十年後に着ている男とは、（別々の）二人の客だと考える」。assume は「（はじめから）〜だと考えておく、〜だとみなす」。「二人の客がいる」だけでは、だれが二人なのかが出ない", "subj"],
      ["each with a claim on him", "「どちらも、彼（仕立屋）に対して求める権利を持つ」。「言い分がある」「要求できる立場にある」でも、仕立屋の側から「どちらにも責任を負っている」「どちらの求めにも応えなければならない」としてもよい。何を求めるのかは、書かなくてよい。「苦情がある」や、動詞の意味の「主張する」ではない", "ellip"],
      ["allowing for dinners that have not yet been eaten", "「まだ食べていない（これから食べる）晩ごはんの分を見こんで（計算に入れて）」。太る分だと補ってもよい。「晩ごはんを許して」ではない", "natural"],
      ["he puts away inside the seams", "「縫い目の内側にしまっておく（とっておく、残しておく）」。he assumes と並ぶ、2 つ目の中心の動詞。「かたづける」だけでは足りない", "coord"],
      ["for the second", "「二人目のために」。十年後に着ている男のこと。「二番目の服」や「次に来る客」ではない", "refer"],
      ["cloth that the first has paid for", "「一人目が代金を払った布」。puts away の「何を」に当たる。the first は、服を注文する男", "attach"] ] }
);
