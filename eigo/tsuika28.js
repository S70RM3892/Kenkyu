/* 二次の追加：下線部和訳 2 題（guard は接続詞と否定、glove は語順が動く文が鍵）。英文、設問、訳例はすべて自作。
   英文も解説も、中学の文法と、その単元までに習う文法だけで書いてある（表は review/eigo-tsuika28.md）。直すときも、後の単元の形や用語を入れない。
   形は wayaku.js の先頭の説明と同じ。読む順：wayaku.js より後、page.js・kaku.js より前に読む */
EIGO.wayaku.push(
  { id: "guard", title: "夜の記録の白いページ", topic: "博物館の夜", lv: 2, min: 16, syn: ["否定", "名詞節", "並列"],
    pre: "Our town museum keeps a night book, with one page for each night. For twenty-six years the guard, Walter, wrote the same three words every morning: “Nothing to report.” Then he retired, and a young man named Colin took his place.",
    u: "Since no one seemed to read the book, Colin left the page blank unless something had gone wrong. But not every blank page meant a quiet night, and nobody could tell from the book whether he had checked the rooms and found nothing or had not checked them at all.",
    post: "One morning in March a small silver clock was gone, and the pages for the last eleven nights were blank. The director telephoned Walter. “Those three words were never about the night,” he said. “They meant that I had walked through every room.” The next page in the book is not blank.",
    gloss: [["guard", "警備員"], ["report", "報告する"], ["retire", "退職する"], ["blank", "何も書いていない"], ["director", "館長"]],
    marks: [["主語", "Colin"], ["動詞", "left"], ["主語", "not every blank page"], ["動詞", "meant"], ["主語", "nobody"], ["動詞", "could tell"]],
    bone: { q: "下線部の 1 文目で、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["Colin", "left"], ok: 1, why: "Since から book までと、unless から wrong までは、どちらも接続詞の付いた節です。外すと、Colin left the page blank が残ります。" },
      { sv: ["no one", "seemed"], c: "subj", why: "no one seemed to read the book は、先頭の Since がまとめる節の中にあります。コンマまでを外して、その後ろを見ます。" },
      { sv: ["something", "had gone"], c: "subj", why: "something had gone wrong は、unless がまとめる節の中にあります。この節を外しても、文は成り立ちます。" },
      { sv: ["the page", "left"], c: "voc", why: "the page は left の後ろにあり、「何を」に当たります。その後ろの blank が、ページの様子です。" } ] },
    link: { name: "かかり先", q: "最後の or had not checked them at all の or は、何と何を結んでいますか。", opts: [
      { t: "had checked the rooms and found nothing と、had not checked them at all", ok: 1, why: "or の後ろは had not checked なので、同じ had で始まる形を前からさがします。and は checked と found を結び、ここまでが 1 つ目の場合です。whether A or B の A の中に、and が入っています。" },
      { t: "found nothing と、had not checked them at all", c: "coord", why: "すぐ前の found とだけ結んだ読みです。すると had checked the rooms は、どちらの場合にも本当のことになり、「見て回って、しかもまったく見て回らなかった」という場合ができてしまいます。" },
      { t: "nobody could tell from the book と、had not checked them at all", c: "coord", why: "文の初めまで戻った読みです。had not checked の主語が nobody になり、前にある whether の相手もなくなります。" },
      { t: "something had gone wrong と、had not checked them at all", c: "coord", why: "had という形だけを手がかりに、前の文まで戻った読みです。or が結ぶのは、同じ文の whether の後ろにある 2 つの場合です。them が指す the rooms も、前の文にはまだ出ていません。" } ] },
    mean: { name: "語義", q: "not every blank page meant a quiet night は、ここではどういうことですか。", opts: [
      { t: "白いページの中には、静かな夜だったとはいえないものもあった", ok: 1, why: "every に not が付いているので、「どれも〜とは限らない」と、一部だけを打ち消します。静かな夜の白いページもあれば、そうでない白いページもあったということです。" },
      { t: "白いページの夜は、どれも、静かな夜ではなかった", c: "neg", why: "1 つ残らず打ち消した読みです。それなら No blank page meant a quiet night. と書きます。" },
      { t: "静かな夜だったのに、ページが白くないこともあった", c: "bunkei-1", why: "主語と「何を」を入れかえた読みです。主語は blank page なので、白いページについての話です。何か書いてあるページの話ではありません。" },
      { t: "白いページがあれば、その夜は必ず静かな夜だった", c: "neg", why: "not を落として、every だけを訳した読みです。文の初めの But ともつながりません。" } ] },
    slip: { lines: [
      { t: "だれもその記録帳を読んでいないようだったので、", c: "setsuzoku-3", why: "Since には「〜以来」と「〜なので」があります。前の節は、コリンがそうした理由になっているので「〜なので」です。seemed は「〜ようだった」と訳に出します。" },
      { t: "コリンは、何か問題が起きた夜も、ページを白いままにしておいた。", bad: 1, c: "setsuzoku-5", fix: "unless を even if（たとえ〜でも）と同じに読んだ訳です。unless は「〜でない限り」で、否定をふくみます。白いままにしたのは、問題が起きなかった夜だけです。ずれた訳では、コリンは、どの夜も何も書かなかったことになります。", right: "コリンは、何か問題が起きたときのほかは、ページを白いままにしておいた。" },
      { t: "しかし、白いページがどれも、静かな夜を表すわけではなく、", c: "neg", why: "not every は「どれも〜わけではない」です。「どれも〜なかった」とすると、1 つ残らず打ち消したことになります。" },
      { t: "部屋を見て回って何も異常がなかったのか、", c: "natural", why: "found nothing は「何も見つけなかった」です。警備の仕事なので、「異常がなかった」と言いかえられます。" },
      { t: "それとも、まったく見て回らなかったのかは、記録帳からはだれにもわからなかった。", c: "word", why: "can tell は「わかる、見分ける」です。from the book は「記録帳を見て」に当たります。not … at all は「まったく〜ない」です。" } ] },
    model: "だれもその記録帳を読んでいないようだったので、コリンは、何か問題が起きたときのほかは、ページを白いままにしておいた。しかし、白いページがどれも静かな夜を表すわけではなく、彼が部屋を見て回って何も異常がなかったのか、それともまったく見て回らなかったのかは、記録帳からはだれにもわからなかった。",
    parts: [
      ["Since no one seemed to read the book", "「だれもその本（記録帳）を読んでいないようだったので」。Since は理由。「だれも読まなくなって以来」ではない。「ようだった」が抜けて言い切った答案は、減点は小さい", "setsuzoku-3", "mood"],
      ["Colin left the page blank", "「コリンはページを白いままにしておいた」「何も書かずにおいた」。「白いページを残して去った」ではない", "voc"],
      ["unless something had gone wrong", "「何か問題が起きたときのほかは」「何か起きていない限り」「何もなければ」。書くのは、問題が起きたときだけ。「問題が起きたら白いままにした」は逆。「問題が起きても白いままにした」もちがう", "word"],
      ["not every blank page meant a quiet night", "「白いページがどれも静かな夜を意味したわけではない」「〜とは限らなかった」。「どの白いページも〜なかった」ではない", "neg"],
      ["nobody could tell from the book", "「記録帳からは、だれにもわからなかった」。「だれも言えなかった」は、わからないので言えないという意味に読めればよい。「話してはいけなかった」ではない", "natural"],
      ["whether he had checked the rooms and found nothing or had not checked them at all", "「見て回って何も見つけなかった（異常がなかった）のか、それともまったく見て回らなかったのか」。場合は 2 つ。he はコリン。「全部は見て回らなかった」は、at all を all と取りちがえている", "coord"] ] },

  { id: "glove", title: "柵の上の赤い手袋", topic: "駅前の冬", lv: 2, min: 16, syn: ["倒置", "省略", "譲歩", "指示内容"],
    pre: "Every winter, people put lost gloves on the posts of the low wooden fence outside our station. One morning in January I saw a man running for his train. He stopped, picked up a small red glove from the wet ground, and turned to the fence.",
    u: "Between a gray glove and a child's blue one stood an empty post, and on it he set the red glove. He did not know whose it was, nor did he wait to find out; late as he was, he stepped back to make sure that it could be seen from the road.",
    post: "By Friday the red glove was gone, and the post was empty again. I wanted to tell the man, so I looked for him. But he ran past with his eyes on the station clock, as he did every morning.",
    gloss: [["glove", "手袋"], ["post", "（柵の）杭"], ["fence", "柵"]],
    marks: [["動詞", "stood"], ["主語", "an empty post"], ["主語と動詞", "he set"], ["主語と動詞", "He did not know"], ["主語と動詞", "did he wait"], ["主語と動詞", "he stepped back"]],
    bone: { q: "下線部の 1 文目の、はじめのコンマの前で、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["an empty post", "stood"], ok: 1, why: "Between から one までは場所を言うまとまりで、主語は動詞の後ろにあります。戻すと、An empty post stood between a gray glove and a child's blue one. です。" },
      { sv: ["a child's blue one", "stood"], c: "order", why: "動詞のすぐ前にありますが、Between A and B の B です。前置詞のまとまりの中の名詞なので、主語にはなりません。" },
      { sv: ["a child", "stood"], c: "subj", why: "'s が付いているので、a child は後ろの blue one の持ち主を言っています。子どもは、この場面に出てきません。" },
      { sv: ["a gray glove", "stood"], c: "attach", why: "Between A and B の A です。Between から one までをかっこに入れると、stood の前には何も残りません。" } ] },
    link: { name: "省略", q: "find out の後ろに、省かれた語を補うとどうなりますか。", opts: [
      { en: "find out whose the red glove was", ok: 1, why: "find out は「（知らなかったことを）知る」です。同じ文の did not know の後ろに whose it was があり、その中身がここにも当てはまります。" },
      { en: "find out who the man was", c: "refer", why: "the man は、手袋を拾った本人です。he が自分のことを調べる話になってしまいます。" },
      { en: "find out why the post was empty", c: "ellip", why: "前の文の an empty post と結んだ読みです。省かれた語は、同じ文の did not know と並ぶ所からさがします。" },
      { en: "find out if the glove could be seen", c: "ellip", why: "後ろの文の make sure と結んだ読みです。セミコロンの前で話が切れていて、この時にはまだ出ていない内容です。" } ] },
    mean: { name: "語義", q: "late as he was は、ここではどういうことですか。", opts: [
      { t: "電車に遅れそうだったのに", ok: 1, why: "he was の「どんなだ」が空いていて、そこに先頭の late が戻ります。形容詞が前に出た as は、ふつう「〜だけれども」です。急いでいた人が、わざわざ後ろへ下がったという流れにも合います。" },
      { t: "電車に遅れそうだったので", c: "word", why: "As he was late なら、こう読めます。ここは late が as の前に出ています。それに、急いでいることは、後ろへ下がる理由になりません。" },
      { t: "いつもと同じくらい遅く", c: "comp", why: "as … as で比べる形だと考えた読みです。late の前に as がなく、何と比べるのかも書いてありません。" },
      { t: "時間が遅くなっていくにつれて", c: "word", why: "「〜につれて」の as なら、少しずつ変わることが両方の節に書いてあります。he was late は、その時の様子です。" } ] },
    slip: { lines: [
      { t: "灰色の手袋と、子どもの青い手袋の間に、", c: "refer", why: "one は glove の代わりです。2 つの手袋の間、と読めます。" },
      { t: "何もかぶせていない杭が 1 本立っていて、", c: "natural", why: "empty は「からの」です。ほかの杭には手袋がのっているので、「何もかぶせていない」と言いかえています。「あいている杭」でもかまいません。" },
      { t: "彼はその上に、赤い手袋を置いた。", c: "order", why: "on it が前に出ていますが、he set の順はふつうのままです。set の「何を」に当たる the red glove が、後ろに続いています。" },
      { t: "だれの物かは知らなかったが、わかるまで待っていた。", bad: 1, c: "order", fix: "did he wait の did を、動詞を強める do と取った訳です。それなら he did wait の順になります。did が主語の前に出たのは、否定の意味をもつ nor が先頭にあるからです。戻すと、He did not wait to find out, either. です。", right: "だれの物かは知らなかったし、確かめようと待つこともなかった。" },
      { t: "遅れそうだったのに、後ろへ下がって、手袋が道路から見えることを確かめた。", c: "refer", why: "it は the red glove です。make sure that … は「〜ということを確かめる」です。" } ] },
    model: "灰色の手袋と、子どもの青い手袋の間に、何もかぶせていない杭が 1 本立っていて、彼はその上に赤い手袋を置いた。だれの物かは知らなかったし、確かめようと待つこともなかった。ただ、電車に遅れそうだったのに、後ろへ下がって、手袋が道路から見えることを確かめた。",
    parts: [
      ["Between a gray glove and a child's blue one stood an empty post", "「灰色の手袋と…の間に、あいた杭が（1 本）立っていた（あった）」。立っていたのは杭。「子どもが立っていた」「手袋が立っていた」ではない", "order"],
      ["a child's blue one", "「子どもの青い手袋」「子ども用の青い手袋」。one は手袋。「子どもの青い杭」ではない", "refer"],
      ["on it he set the red glove", "「その上に、彼は赤い手袋を置いた（かぶせた）」。it はあいた杭。「その上に赤い手袋が置いてあった」ではない", "voc"],
      ["nor did he wait", "「待つこともなかった」「待ちもしなかった」。前の「知らなかった」に、もう 1 つ否定を足している。「実際に待った」「待ったのだろうか」ではない", "goku-3", "neg"],
      ["to find out", "「（だれの物かを）知ろうと」「確かめようと」。補った語は、日本語で通じるなら訳に出さなくてよい", "ellip"],
      ["late as he was", "「遅れそうだったのに」「遅れていたけれども」「急いでいたのに」。「遅れていたので」ではない", "word"],
      ["he stepped back to make sure that it could be seen from the road", "「後ろへ下がって、それ（手袋）が道路から見えることを（見えるかどうか）確かめた」。「確かめるために後ろへ下がった」でもよい。「元の場所へ戻った」ではない", "natural"] ] }
);
