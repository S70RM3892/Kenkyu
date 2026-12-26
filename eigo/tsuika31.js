/* 二次の追加：下線部和訳 2 題（sofa は助動詞、kagi は受け身が鍵）。英文、設問、訳例はすべて自作。
   英文も解説も、中学の文法と、その単元までに習う文法だけで書いてある（表は review/eigo-tsuika31.md）。直すときも、後の単元の形や用語を入れない。
   形は wayaku.js の先頭の説明と同じ。読む順：wayaku.js より後、page.js・kaku.js より前に読む */
EIGO.wayaku.push(
  { id: "sofa", title: "ブルーノとソファー", topic: "父と犬", lv: 1, min: 15, syn: ["語義・比喩", "指示内容", "省略"],
    pre: "Our dog Bruno may not sit on the sofa. My father made this rule five years ago, and Bruno knows it well. When we are at home, he lies on the floor and does not even look at the sofa.",
    u: "But the cushions are often warm when we come home, so he may sleep there while we are out. He must have good ears, because he is always on the floor when the door opens. My father will not look at the brown hairs on the sofa; they could be his own, he says.",
    post: "My father's hair has been gray for ten years. Last Friday I came home an hour early. Bruno was on the floor, as usual, and my father was on the floor beside him. “We are playing,” he said. The sofa was warm in two places.",
    gloss: [["cushion", "（ソファーの）クッション"], ["gray", "（髪が）白くなった、灰色の"], ["as usual", "いつものように"]],
    marks: [["主語", "the cushions"], ["動詞", "are"], ["主語と動詞", "he may sleep"], ["主語と動詞", "He must have"], ["主語", "My father"], ["動詞", "will not look"], ["主語と動詞", "they could be"]],
    bone: { q: "下線部の 1 文目には、中心になる主語と動詞の組が 2 つあります。1 つ目は the cushions are です。2 つ目はどれですか。", opts: [
      { sv: ["he", "may sleep"], ok: 1, why: "so が、the cushions are … と he may sleep … の 2 つをつないでいます。when と while で始まるまとまりは、「いつ」を付け足す部分なので外します。" },
      { sv: ["we", "come"], c: "attach", why: "when の後ろの主語と動詞です。クッションが温かいのはいつか、を付け足しています。" },
      { sv: ["we", "are"], c: "subj", why: "while の後ろの主語と動詞です。「出かけている間」と、いつのことかを付け足しています。" },
      { sv: ["the cushions", "may sleep"], c: "coord", why: "so の後ろには、新しい主語 he が置かれています。クッションが眠るという話になり、意味も通りません。" } ] },
    link: { name: "指示内容", q: "they could be his own の they と his own を、名詞に戻すとどうなりますか。", opts: [
      { en: "the brown hairs could be my father's own hairs", ok: 1, why: "they は、すぐ前の the brown hairs です。own の後ろには hairs が省かれています。he says の he は父なので、his も父です。" },
      { en: "the brown hairs could be Bruno's own hairs", c: "refer", why: "his をブルーノと読んだ訳です。he says と言っているのは父で、his も同じ人を指します。茶色い毛の話を、父が自分に引きつけて言っている所です。" },
      { en: "the cushions could be my father's own cushions", c: "refer", why: "they を、1 文目の the cushions まで戻して読んだ訳です。セミコロン（;）のすぐ前の、複数の名詞は hairs です。" },
      { en: "the cushions could be Bruno's own cushions", c: "ellip", why: "own の後ろに補う語が、前の名詞とずれています。クッションがだれの物かという話は、どこにも出てきません。" } ] },
    mean: { name: "語義", q: "he may sleep there は、ここではどういうことですか。", opts: [
      { t: "そこで眠っているのではないかと、書き手が考えている", ok: 1, why: "so の前に、そう考えた理由があります。帰ると温かいので、だれかがそこにいたのだろう、という推量です。書き手は、眠っている所を見ていません。初めの文の may not（〜してはいけない）とは、同じ may でも使い方が違います。" },
      { t: "留守の間だけは、そこで眠ることを許されている", c: "jodoushi-6", why: "「〜してよい」の may と取った読みです。初めの文の決まりに、「留守なら別」とは書いてありません。クッションが温かいことも、許す理由にはなりません。" },
      { t: "そこで眠っているのを、書き手はもう確かめている", c: "jodoushi-6", why: "確かめたことなら、may を付けずに he sleeps there と言います。戸が開くときには、いつも床の上にいるので、書き手は見ていません。" },
      { t: "これから先は、そこで眠るようになるかもしれない", c: "jodoushi-6", why: "may は、これからのことにも使います。ここでは、前に often warm（温かいことがよくある）とあり、so（だから）でつながっています。もう何度も起きたことが理由なので、これから始まることではなく、今していることの推量です。" } ] },
    slip: { lines: [
      { t: "ところが、私たちが家に帰ると、クッションが温かくなっていることがよくあるので、", c: "natural", why: "warm は、クッションの様子を言う形容詞です。often は「〜ことがよくある」と訳しています。" },
      { t: "ブルーノは、留守の間、そこで眠っているのかもしれない。", c: "refer", why: "there は「ソファーで」です。may は「〜かもしれない」という推量なので、文の終わりに出します。" },
      { t: "戸が開くときには、いつももう床の上にいるのだから、", c: "natural", why: "he is always on the floor は「床の上にいる」という様子です。戸が開いてから下りるのではないので、「もう」を足しています。" },
      { t: "ブルーノは、昔、耳がよかったに違いない。", bad: 1, c: "jodoushi-7", fix: "must have の後ろに過去分詞が来れば、「〜したに違いない」と、過去のことになります。ここで have の後ろにあるのは good ears という名詞なので、have は「持っている」です。今のことを推量しています。「昔、耳がよかった」では、今いつも床の上にいることの説明にもなりません。", right: "ブルーノは、耳がいいに違いない。" },
      { t: "父は、ソファーに付いた茶色い毛を見ようとせず、自分の毛かもしれないと言う。", c: "jodoushi-5", why: "will not は、ここでは「どうしても〜しようとしない」です。could は過去の形ですが、今のことを「〜かもしれない」と言っています。" } ] },
    model: "ところが、私たちが家に帰ると、クッションが温かくなっていることがよくあるので、ブルーノは、留守の間、そこで眠っているのかもしれない。耳がいいに違いない。戸が開くときには、いつももう床の上にいるからだ。父は、ソファーに付いた茶色い毛を見ようとしない。自分の毛かもしれない、と言うのである。",
    parts: [
      ["the cushions are often warm when we come home", "「私たちが帰ると、クッションが温かくなっていることがよくある」「温かいことが多い」", "natural"],
      ["he may sleep there while we are out", "「留守の間、（ブルーノは）そこで眠っているのかもしれない」「眠るのかもしれない」。「眠ってもよい」ではない。「眠っている」と言い切るのも足りない", "word"],
      ["He must have good ears", "「耳がいいに違いない」「きっと耳がいいのだろう」。「耳がよくなければならない」でも、「耳がよかったに違いない」でもない", "jodoushi-6", "mood"],
      ["because he is always on the floor when the door opens", "「戸（ドア）が開くときには、いつも床の上にいるからだ」。耳がいいと考えた理由になっていればよい。「戸が開くと床に下りる」だと、下りるのが後になってしまう", "attach"],
      ["My father will not look at the brown hairs on the sofa", "「父は、ソファーに付いた茶色い毛を、（どうしても）見ようとしない」「目を向けようとしない」。「見ないだろう」だと、これからの予想になる", "jodoushi-5", "neg"],
      ["they could be his own, he says", "「自分（父）の毛かもしれない、と父は言う」。「ブルーノの毛」ではない。「自分の毛だった」「自分の毛にできた」でもない", "refer"] ] },

  { id: "kagi", title: "高い壁の小さな戸", topic: "壁と隣の人", lv: 2, min: 16, syn: ["省略", "語義・比喩"],
    pre: "When my brother Ben was small, his ball often went over the high wall into Mr. Webb's garden. There was a door in the wall, but it was always locked. Ben would go around to the front of the house and ask the old man for the key. Mr. Webb would say no and bring the ball back himself.",
    u: "When Mr. Webb died last spring, Ben was left a small key and a note. The note said, “This key has been asked for a hundred times and never lent. From now on, the door may be opened at any time, and no ball is needed.”",
    post: "Ben is thirty-one, and he has not played with a ball for years. But one evening he opened the door. There was an old chair just inside, and it was facing the wall. “The ball always came down here,” Ben said. He sat down and looked up.",
    gloss: [["note", "短い手紙"], ["lent", "lend（貸す）の過去分詞"], ["from now on", "これからは"], ["face", "〜のほうを向く"]],
    marks: [["主語", "Ben"], ["動詞", "was left"], ["主語", "The note"], ["動詞", "said"], ["主語", "This key"], ["動詞", "has been asked for"], ["主語", "the door"], ["動詞", "may be opened"], ["主語", "no ball"], ["動詞", "is needed"]],
    bone: { q: "下線部の 1 文目で、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["Ben", "was left"], ok: 1, why: "When から spring までは、いつのことかを付け足す部分です。外すと Ben was left が先頭に来ます。left は過去分詞で、was と組になって受け身を作っています。" },
      { sv: ["Ben", "left"], c: "voc", why: "was を見落とした読みです。left だけなら過去形で、ベンがする側の文になります。" },
      { sv: ["Mr. Webb", "died"], c: "attach", why: "When の後ろの主語と動詞です。いつのことかを付け足しているだけなので、中心にはなりません。" },
      { sv: ["a small key", "was left"], c: "bunkei-1", why: "a small key は was left の後ろにあります。主語の場所にあるのは、動詞の前の Ben です。" } ] },
    link: { name: "省略", q: "This key has been asked for a hundred times には、「だれが」が書いてありません。by 〜 を補うなら、どれですか。", opts: [
      { en: "by Ben", ok: 1, why: "下線部の前に、Ben would … ask the old man for the key とあります。ボールが壁を越えるたびに、ウェブさんの家へ行っていたのは、ベンです。" },
      { en: "by Mr. Webb", c: "refer", why: "ウェブさんは、no と答えていた側です。鍵を持っていたのも、ウェブさんでした。" },
      { en: "by a hundred people", c: "word", why: "a hundred times は「百回」と、回数を言っています。百人が来たのではなく、同じ人が何度も来ました。" },
      { en: "by Ben's family", c: "refer", why: "隣の家へ行ったと書かれているのは、ベンだけです。家族の話は、どこにもありません。" } ] },
    mean: { name: "語義", q: "Ben was left a small key and a note は、ここではどういうことですか。", opts: [
      { t: "ウェブさんが、鍵と手紙をベンのために残していった", ok: 1, why: "leave には、後ろに「だれに」「何を」を並べて「人に物を残す」と言う使い方があります。Mr. Webb left Ben a small key and a note. の Ben が主語になり、残した物が後ろに残りました。亡くなった人の話なので、「遺す」に当たります。" },
      { t: "ベンが、鍵と手紙をその場に置いて、立ち去った", c: "voc", why: "Ben left なら、こう読めます。ここは was left なので、ベンは置いていく側ではありません。" },
      { t: "ベンは、鍵と手紙のそばに、一人で取り残された", c: "idiom", why: "「取り残された」と読むなら、a small key の前に beside（〜のそばに）のような語が要ります。ここでは、動詞のすぐ後ろに物の名前があります。" },
      { t: "ベンの手もとには、鍵と手紙だけしか残らなかった", c: "word", why: "「残る」という日本語につられた読みです。only に当たる語はなく、ベンがほかの物をなくした話もありません。" } ] },
    slip: { lines: [
      { t: "この前の春にウェブさんが亡くなり、ベンに、小さな鍵が一つと短い手紙が遺された。", c: "natural", why: "英文の主語は Ben ですが、日本語では、残された物のほうを主語にしても、だれが受け取ったかは変わりません。" },
      { t: "手紙にはこうあった。「この鍵は、どこの鍵なのかと百回もきかれたが、", bad: 1, c: "idiom", fix: "ask for 〜 は「〜をくれ、貸してくれと頼む」です。「〜についてたずねる」なら ask about を使います。文の切れ目は asked for ／ a hundred times です。asked for までが 1 つの動詞で、a hundred times は回数です。ベンは、壁の戸の鍵だと知っていて、頼みに行っていました。", right: "手紙にはこうあった。「この鍵は、貸してくれと百回も頼まれたが、" },
      { t: "一度も貸したことがない。", c: "ellip", why: "never lent は (has) never been lent で、鍵は貸される側です。貸さなかったのは、手紙を書いたウェブさんなので、その人の側から「貸したことがない」と言えます。" },
      { t: "これからは、いつ戸を開けてもかまわないし、", c: "jodoushi-6", why: "ウェブさんがベンにあてた手紙なので、may は「〜してよい」という許可です。日本語では、開ける人の側から言うほうが自然です。" },
      { t: "ボールがなくてもかまわない。」", c: "neg", why: "no ball is needed は「ボールは要らない」なので、「なくてもかまわない」と言えます。これまでベンが来ていたのは、ボールが壁を越えた時でした。" } ] },
    model: "この前の春にウェブさんが亡くなったとき、ベンには、小さな鍵と短い手紙が遺された。手紙にはこう書いてあった。「この鍵は、貸してくれと百回も頼まれたが、一度も貸したことがない。これからは、いつ戸を開けて入ってきてもかまわない。ボールもいらない。」",
    parts: [
      ["Ben was left a small key and a note", "「ベンに、小さな鍵と短い手紙が遺（残）された」「ベンは、小さな鍵と手紙を遺してもらった」。受け取ったのはベン。「ベンが残した」「ベンが取り残された」ではない。前の last spring は、「去年の春」「この前の春」のどちらでもよい", "voc"],
      ["This key has been asked for", "「この鍵は、くれ（貸してくれ）と頼まれてきた」「この鍵を貸してほしいと言われてきた」。「この鍵のことをたずねられた」ではない。「ベンに」は、書いても書かなくてもよい", "idiom"],
      ["a hundred times", "「百回も」「何度も何度も」。asked for の後ろで切れる。回数だとわかればよい。「百人に」「百回のために」ではない", "word"],
      ["and never lent", "「一度も貸したことがない」「一度も貸されたことがない」。貸さなかったのはウェブさん。「一度も借りたことがない」だと、貸す側と借りる側が逆になる", "ellip"],
      ["the door may be opened at any time", "「戸（ドア）は、いつ開けてもよい」「いつでも戸を開けて（入ってきて）よい」。「開けられるかもしれない」「開いているかもしれない」ではない", "jodoushi-6", "mood"],
      ["no ball is needed", "「ボールは要らない」「ボールがなくてもよい」。「もう」は、補っても補わなくてもよい。「ボールを持ってきてはいけない」ではない", "neg"] ] }
);
