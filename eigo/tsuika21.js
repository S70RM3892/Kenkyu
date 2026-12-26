/* 二次の追加：下線部和訳 2 題（seaside は文の骨組み、oscar は受け身が鍵）。英文、設問、訳例はすべて自作。
   英文も解説も、中学の文法と、その単元までに習う文法だけで書いてある（表は review/eigo-tsuika21.md）。直すときも、後の単元の形や用語を入れない。
   形は wayaku.js の先頭の説明と同じ。読む順：wayaku.js より後、page.js・kaku.js より前に読む */
EIGO.wayaku.push(
  { id: "seaside", title: "海に背を向けたベンチ", topic: "村と人", lv: 2, min: 15, syn: ["語義・比喩", "無生物主語", "並列", "指示内容"],
    pre: "The only bench in my aunt's village stands with its back to the sea. Every summer some visitor offers to turn it around, but the three old women on it always say no. “We have seen the sea,” they say.",
    u: "The sea at their backs has shown them the same face every morning of their lives and now leaves them cold, but the road never fails them: every car from outside the village brings them a small question, and a good one keeps them company until supper.",
    post: "Last Tuesday a truck went by with a piano on the back. Whose piano was it? They were still busy with it when the streetlights came on. I asked about their best question of the summer, and they laughed. It was about a small blue car from the city, on my first day there. It lasted them a week.",
    gloss: [["offer to 〜", "〜しようと申し出る"], ["go by", "通り過ぎる"], ["on the back", "（トラックの）荷台に"], ["streetlight", "街灯"], ["last", "（ここでは動詞で、後ろに人と期間を置いて）人にとって〜の間もつ"]],
    marks: [["主語", "The sea"], ["動詞", "has shown"], ["動詞", "leaves"], ["主語", "every car"], ["動詞", "brings"]],
    bone: { q: "but の前には、and で結ばれた動詞が 2 つあります。2 つ目の動詞と、その主語の組はどれですか。", opts: [
      { sv: ["The sea", "leaves"], ok: 1, why: "at their backs と of their lives をかっこに入れて外すと、The sea has shown them the same face … and now leaves them cold が残ります。1 つの主語に、動詞が 2 つ付いています。" },
      { sv: ["their lives", "leaves"], c: "subj", why: "すぐ前の名詞に飛びついた読みです。their lives は of のかたまりの中にあります。複数なので、主語なら leave になります。" },
      { sv: ["the same face", "leaves"], c: "voc", why: "the same face は、has shown の「何を」です。and の後ろの leaves は、has shown と並んで、文のはじめの主語につながります。" },
      { sv: ["every morning", "leaves"], c: "attach", why: "every morning は「毎朝」と、いつのことかを表す語句です。文の主語にすると、「毎朝が三人を〜する」となり、海の話が途中で切れます。" } ] },
    link: { name: "指示内容", q: "a good one の one は、どの語の代わりですか。文の中の語から選んでください。", opts: [
      { en: "question", ok: 1, why: "すぐ前の a small question を受けています。後ろの文章でも、ピアノがだれの物かを三人で考え、筆者は their best question of the summer をたずねています。" },
      { en: "car", c: "refer", why: "「よい車」と読むと、どんな車がよいのかが、どこにも書かれていません。三人の相手をしてくれるのは、通り過ぎた車ではなく、後に残った疑問のほうです。" },
      { en: "village", c: "refer", why: "village は from outside のかたまりの中の語で、「村の外から」と場所を言っているだけです。" },
      { en: "morning", c: "refer", why: "morning は、海の話の中の語です。a good one が出てくるのは、コロンの後ろの、道の話です。" } ] },
    mean: { name: "語義", q: "the road never fails them は、ここではどういうことですか。", opts: [
      { t: "道は、見ている三人をがっかりさせることがない", ok: 1, why: "fail は、人を目的語に取ると「（人の）期待にそむく」という意味になります。コロンの後ろに、三人が道から何を受け取っているかが書いてあります。" },
      { t: "道は、一日じゅう車の流れがとぎれることがない", c: "voc", why: "目的語の them を落とした読みです。車の数が多いとは書かれていません。ピアノを積んだトラック 1 台で、三人は街灯がつくまで忙しくしています。" },
      { t: "道は、三人が渡るときに、一度も事故がない", c: "word", why: "fail から「失敗、事故」と考えた読みです。三人は座っていて、道を渡る話はありません。" },
      { t: "道は、三人に悪い点数を付けたことがない", c: "word", why: "先生が主語なら、fail は「落第させる」です。ここの主語は道なので、合いません。" } ] },
    slip: { lines: [
      { t: "背後の海は、三人が生まれてから今日まで、毎朝、同じ顔を見せてきたので、", c: "voc", why: "show の後ろに「だれに」と「何を」が並んでいます。「三人に」は、前に「三人が」とあるので、書かなくても伝わります。「見せてきて、今では〜」という続き方なので、「ので」とつないでもかまいません。" },
      { t: "今では、三人に寒い思いをさせているが、", bad: 1, c: "idiom", fix: "leave A B は「A を B のままにしておく」です。cold は、ここでは体の寒さではなく、心が動かない様子を表します。三人は、前の文で We have seen the sea と言っていて、海はもう見あきています。but の後ろの道の話と反対の中身になるのも、こちらの意味です。", right: "今ではもう、三人の心を動かすことがないが、" },
      { t: "道のほうは、期待を裏切ることがない。", c: "word", why: "never fails them の訳です。海と比べているので、「道のほうは」としています。" },
      { t: "村の外から車が来るたびに、ちょっとした疑問が一つ、三人のもとに届き、", c: "natural", why: "「どの車も、三人に小さな疑問を運んでくる」という文です。every car を「車が来るたびに」と開いても、中身は同じです。" },
      { t: "中におもしろいものがあれば、夕食の時まで、三人は退屈せずにいられるのである。", c: "refer", why: "keep 人 company は「人の相手をする」です。相手をしてもらう三人を主語にして、「退屈せずにいられる」と言いかえています。" } ] },
    model: "背後の海は、三人が生まれてこのかた毎朝、同じ顔を見せてきたので、今ではもう三人の心を動かさない。しかし、道のほうは期待を裏切ることがない。村の外から来る車は、どれもちょっとした謎を運んできてくれるし、それがおもしろい謎なら、夕食の時まで三人の相手をしてくれるのである。",
    parts: [
      ["The sea at their backs", "「（三人の）背後の海は」「背中の側にある海は」。at their backs は The sea の説明", "attach"],
      ["has shown them the same face every morning of their lives", "「生まれてからずっと毎朝、三人に同じ顔を見せてきた」。「顔」は「表情」「姿」でもよい。「人生の朝」と直訳しただけでは、毎朝ずっと見てきたことが伝わらない", "voc"],
      ["and now leaves them cold", "「今ではもう、三人の心を動かさない」「三人は、もう何とも思わない（見あきている、興味がない）」。leaves の主語は The sea。「寒くさせる」「冷たく立ち去る」ではない", "idiom"],
      ["but the road never fails them", "「道のほうは、三人の期待を裏切ることがない」「がっかりさせない」。them（三人を）が目的語だとわかる訳にする", "word"],
      ["every car from outside the village", "「村の外から来る車は、どれも」。主語の中心は car。「車が来るたびに」と開いてもよい", "subj"],
      ["brings them a small question", "「ちょっとした疑問（謎）を三人に運んでくる」。「質問」だと、車が三人に何かをきくように聞こえるので、「疑問」「謎」「考える種」などのほうがよい", "natural"],
      ["a good one keeps them company until supper", "one は question。「よい（おもしろい）疑問なら、夕食まで三人の相手をしてくれる」「三人を退屈させない」。company は「会社」ではない", "refer"] ] },

  { id: "oscar", title: "オスカーの火曜日", topic: "訓練と人", lv: 2, min: 16, syn: ["語義・比喩", "省略", "否定", "指示内容"],
    pre: "The gray house outside our town is filled with smoke every Tuesday, but nobody worries. It belongs to the fire school. Only Oscar lives there. He is made of cloth and sand, he is as heavy as a man, and the students must find him in the dark.",
    u: "In nine years he has been lost, dropped, and carried down a ladder by four hundred beginners, and he is not known to have thanked anyone. But people in this town are saved every winter by hands that were taught by him, and they are never told his name.",
    post: "My sister was one of the four hundred. Last January she carried a small boy out of a burning house. “Weren't you afraid?” a reporter asked. “I was busy,” she said. “And he was much lighter than Oscar.” The last sentence was not printed.",
    gloss: [["fire school", "消防学校（消防士になる人が学ぶ所）"], ["cloth", "布"], ["ladder", "はしご"], ["reporter", "（新聞などの）記者"], ["print", "（ここでは）新聞にのせる"]],
    marks: [["主語", "he"], ["動詞", "has been lost"], ["主語と動詞", "he is not known"], ["主語", "people"], ["動詞", "are saved"]],
    bone: { q: "下線部の 1 文目には、中心になる主語と動詞の組が 2 つあります。2 つ目は he is not known です。1 つ目はどれですか。", opts: [
      { sv: ["he", "has been lost"], ok: 1, why: "has been＋過去分詞なので、「〜されてきた」という受け身です。In nine years は「いつの間に」を表す前置詞のかたまりなので、外します。" },
      { sv: ["he", "lost"], c: "voc", why: "has been を見落とした読みです。「彼が何かをなくした」なら、lost の後ろに「何を」が要りますが、ここにはありません。" },
      { sv: ["nine years", "has been lost"], c: "subj", why: "「9 年が失われた」という読みです。nine years は In のかたまりの中にあり、複数なので has とも合いません。" },
      { sv: ["four hundred beginners", "carried"], c: "bunkei-1", why: "運んだのは新米たちですが、この文では by の後ろに置かれています。主語の場所にあるのは、運ばれた he です。" } ] },
    link: { name: "指示内容", q: "最後の they は、だれを指していますか。文の中の語から選んでください。", opts: [
      { en: "people in this town", ok: 1, why: "2 文目の主語をそのまま受けています。助けてもらったのに、オスカーの名前を聞くことがない人たちです。" },
      { en: "hands", c: "refer", why: "すぐ前の複数の名詞に飛びついた読みです。hands は火事から人を助け出す人たちの手で、その人たちは、学校でオスカーを知っています。" },
      { en: "four hundred beginners", c: "refer", why: "新米たちは、学校でオスカーをさがして運んでいます。その一人だった筆者の姉（妹）も、名前を口にしています。" },
      { en: "anyone", c: "refer", why: "anyone は 1 文目の「礼を言う相手」です。But の後ろは別の話に移っていて、they に当たる人は、その文の主語として出ています。" } ] },
    mean: { name: "語義", q: "is not known to have thanked anyone は、ここではどういうことですか。", opts: [
      { t: "だれかに礼を言ったという話が、伝わっていない", ok: 1, why: "It is not known that he thanked anyone. と同じ中身です。not は known を打ち消し、to have thanked は、それより前のことを表します。布と砂の人形なのに、礼を言わない人のように書いた、冗談の文です。" },
      { t: "礼を言った相手がだれだったのか、わかっていない", c: "neg", why: "これだと、だれかに礼を言ったことは確かで、相手だけがわからないことになります。この文は、礼を言ったこと自体が知られていない、と言っています。" },
      { t: "だれからも礼を言われていないと、知られている", c: "voc", why: "to have thanked は「礼を言った」で、受け身ではありません。礼を言う側は he です。" },
      { t: "礼の言い方を知らない人だと、みんなに思われている", c: "word", why: "「彼が知らない」なら、he does not know です。is known は「知られている」という受け身で、知る側は彼ではありません。" } ] },
    slip: { lines: [
      { t: "この九年のあいだに、オスカーは、四百人の新米たちに、", c: "coord", why: "by four hundred beginners は、lost、dropped、carried の 3 つ全部の「だれに」です。日本語では、はじめに出すとわかりやすくなります。" },
      { t: "見失われたり、落とされたり、はしごで運び下ろされたりしてきたが、", c: "ellip", why: "has been は、dropped と carried の前にも補います。lost は、暗い中で彼をさがす話なので、「見失われる」です。" },
      { t: "礼の一つも言ったとは聞かない。", c: "neg", why: "「言ったと知られていない」を、「言ったとは聞かない」と、日本語らしく言いかえています。" },
      { t: "それでも、この町の人たちは、毎年冬になると、オスカーにものを教えた手に救われていて、", bad: 1, c: "attach", fix: "教える側と教わる側が逆です。hands that were taught by him を能動に戻すと、he taught the hands（彼がその手に教えた）となります。新米たちの手は、オスカーを運ぶ練習で、仕事を覚えたのです。", right: "それでも、この町の人たちは、毎年冬になると、オスカーにものを教わった手に救われていて、" },
      { t: "しかも、オスカーの名前を聞かされることは決してないのである。", c: "refer", why: "tell 人 his name の「人」が主語になった受け身です。「教えられない」とすると、「教えることができない」とも読めるので、「聞かされることはない」としています。" } ] },
    model: "この九年のあいだに、オスカーは、四百人の新米たちに見失われ、落とされ、はしごで運び下ろされてきたが、だれかに礼を言ったという話は聞かない。しかし、この町では毎年冬になると、オスカーに仕込まれた手が人々を救っている。それなのに、救われた人たちは、オスカーの名前を聞かされることが決してないのである。",
    parts: [
      ["In nine years he has been lost, dropped, and carried down a ladder", "「この九年で、彼は〜され、〜され、はしごで運び下ろされてきた」。has been は 3 つ全部にかかる。今までに何度もあったこととして訳す", "ellip"],
      ["lost", "「（暗い中や煙の中で）見失われ」「見つけてもらえず」。「負け」「失われ」では、場面に合わない", "word"],
      ["by four hundred beginners", "「四百人の新米（練習生）たちに」。3 つの動作をした側。「初心者」でもよい", "coord"],
      ["is not known to have thanked anyone", "「だれかに礼を言ったという話は聞かない（伝わっていない）」。礼を言ったことが、知られていない。「礼を言わないことで有名だ」ではない", "neg"],
      ["people in this town are saved every winter by hands", "「この町の人々は、毎年冬に、〜手に救われている」。「〜手が人々を救っている」と、能動で言ってもよい。助ける側と助けられる側が入れかわっていなければよい", "natural"],
      ["hands that were taught by him", "「彼に教わった（仕込まれた）手」「彼を相手に仕事を覚えた手」。教えた側が彼。「手」は「人たち」としてもよい", "attach"],
      ["they are never told his name", "「（助けられた）人々は、彼の名前を聞かされることがない」。they は people in this town、his は he（オスカー）", "refer"] ] }
);
