/* 二次の追加：下線部和訳 2 題（kido。時制が鍵）（hanataba。助動詞が鍵）。英文、設問、訳例はすべて自作。
   どちらも、中学の文法と、その単元までに習う文法だけで書いてある。文法の表と語法の確かめは review/eigo-tsuika20.md。
   形は wayaku.js の先頭の説明と同じ。読む順：wayaku.js より後、page.js より前に読む */
EIGO.wayaku.push(
  { id: "kido", title: "庭の門を直した日", topic: "家族と道具", lv: 2, min: 15, syn: ["語義・比喩", "指示内容"],
    pre: "Last month my father finally mended our garden gate, and for a week it gave us a lot of trouble.",
    u: "He had been meaning to do the job since I was six, and over the years the rest of us had learned the gate's ways: it stuck when the weather was wet, and it opened easily if you pushed and lifted at the same time.",
    post: "On the first wet morning, my sister pushed and lifted as usual, and she nearly fell into the road. The gate had opened like an ordinary gate. My grandmother spoke to it sharply. For days we all went on lifting it. There was nothing wrong with the gate; there was something wrong with us. My father says he is going to mend the kitchen window next. We have told him to take his time.",
    gloss: [["mend", "直す"], ["as usual", "いつものように"], ["ordinary", "ふつうの"], ["sharply", "きつい調子で"], ["take one's time", "急がずにゆっくりやる"]],
    marks: [["主語", "He"], ["動詞", "had been meaning"], ["主語", "the rest of us"], ["動詞", "had learned"]],
    bone: { q: "and over the years から、コロン（:）の前までの部分で、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["the rest of us", "had learned"], ok: 1, why: "over the years は「いつ」を表すかたまりです。かっこに入れて外すと、the rest of us had learned the gate's ways が残ります。" },
      { sv: ["the years", "had learned"], c: "subj", why: "the years は、前置詞 over のかたまりの中にあるので、主語になりません。ここを主語にすると、年月が門について何かを覚えたことになります。" },
      { sv: ["us", "had learned"], c: "subj", why: "us は「私たちを」「私たちに」の形で、of のかたまりの中にあります。動詞のすぐ前にありますが、主語の中心は rest です。" },
      { sv: ["the gate's ways", "stuck"], c: "subj", why: "the gate's ways は had learned の目的語で、「何を」に当たります。stuck はコロンの後ろの動詞で、主語は it（門）です。" } ] },
    link: { name: "指示内容", q: "had been meaning と had learned の had は、過去のある時に立って、「その時までに」と言う形です。2 つの had のどちらにも合う「ある時」は、いつですか。", opts: [
      { t: "先月、父が門を直した時", ok: 1, why: "前の文に Last month my father finally mended … とあります。その時に立って、六歳の時からそこまでのことを見ています。父が「するつもり」でいたのも、家族が覚えたのも、門が直るまでの間のことです。" },
      { t: "「私」が六歳だった時", c: "jisei-8", why: "六歳は、since が示す始まりの時です。ここに立つと、父がそう思っていたのは、六歳になる前のことになります。" },
      { t: "「私」がこの話を書いている今", c: "jisei-8", why: "今に立って見るなら、has been meaning、have learned とします。門はもう直っているので、父が今もそのつもりでいる、という話にはなりません。" },
      { t: "姉か妹が、道へ転びそうになった朝", c: "refer", why: "その朝には、門はもう直っていました。父が「直すつもり」でいたのは、門が直った時までで、その朝までではありません。" } ] },
    mean: { name: "語義", q: "the gate's ways は、ここではどういう意味ですか。コロンの後ろに書いてあることも見て決めなさい。", opts: [
      { t: "その門ならではの、動き方の癖", ok: 1, why: "コロンの後ろに中身があります。ぬれた天気の日と、押しながら持ち上げた時とで、門の動き方が違います。way には「いつものやり方、ふるまい方」という意味があり、門のことなら「癖」がよく合います。" },
      { t: "その門を通って行ける、別の道", c: "word", why: "way の「道」という意味を当てた読みです。コロンの後ろに、行き先や道の話はありません。" },
      { t: "その門をもとどおりに直す方法", c: "refer", why: "直すつもりでいたのは父です。the rest of us は父を除く家族で、コロンの後ろにも、直し方は書いてありません。" },
      { t: "その門を通るときの礼儀や作法", c: "word", why: "way を「作法」と取った読みです。押しながら持ち上げるのは、礼儀ではなく、門を開けるためです。" } ] },
    slip: { lines: [
      { t: "父は、私が六歳のときから、いつかその仕事をしようと思いながら、ずっと手をつけずにいた。", c: "word", why: "mean to 〜 は「〜するつもりだ」です。had been meaning と、つもりのまま続いていたので、「手をつけずにいた」と補えます。「意味していた」では、the job とつながりません。" },
      { t: "その何年もの間に、父を除く家族は、門の癖をすっかりのみこんでいた。", c: "word", why: "the rest of us は「私たちのうちの、残りの人たち」です。前に父の話があるので、父を除く家族です。「休み」ではありません。" },
      { t: "雨でじめじめした日には、門は手にくっついて離れないが、", bad: 1, c: "word", fix: "stuck は stick の過去の形です。stick には「くっつく」のほかに、戸や窓や引き出しが「引っかかって動かなくなる」という意味があります。英文に「手」に当たる語はありません。すぐ後ろに「楽に開いた」とあるので、ここはその反対の、開かない話です。", right: "雨でじめじめした日には、門は引っかかって動かなくなるが、" },
      { t: "押すのと同時に持ち上げてやると、", c: "natural", why: "この you は「あなた」という特定の人ではなく、門を開ける人ならだれでもです。日本語では、主語を書かないほうが自然です。" },
      { t: "楽に開くのだった。", c: "jisei-1", why: "opened は過去形ですが、ある 1 日の出来事ではなく、そのころいつもそうだったことを表します。" } ] },
    model: "父は、私が六歳のときから、いつかその仕事をしようと思いながら、ずっと手をつけずにいた。その何年もの間に、父を除く家族は、門の癖をすっかりのみこんでいた。雨でじめじめした日には、門は引っかかって動かなくなるが、押すのと同時に持ち上げてやると、楽に開くのだった。",
    parts: [
      ["He had been meaning to … since I was six", "「私が六歳のときからずっと、〜するつもりでいた（〜しようと思っていた）」。続いていたことを出す。「手をつけずにいた」は、書いても書かなくてもよい。「意味していた」ではない", "jisei-8", "mood"],
      ["do the job", "「その仕事をする」「門を直す」のどちらでもよい。「職業につく」ではない", "refer"],
      ["over the years the rest of us", "「その何年もの間に（長年のうちに）、父を除く（ほかの、残りの）家族は」。「残りの私たちは」でもよい。「休み」ではない", "subj"],
      ["had learned the gate's ways", "「門の癖（動き方の特徴、扱い方のこつ）を覚えていた、のみこんでいた」。「道」ではない。「門の方法」だけでは、何のことかが伝わらない", "idiom"],
      ["it stuck when the weather was wet", "「天気が湿っぽい（雨の、じめじめした）ときは、引っかかって動かなかった（開きにくかった）」。「くっついた」だけでは足りない", "word"],
      ["it opened easily if you pushed and lifted at the same time", "「押すのと同時に持ち上げると（押しながら持ち上げれば）、楽に開いた」。you は訳さないほうが自然。「あなたが」と書いても、意味のまちがいではない", "natural"] ] },

  { id: "hanataba", title: "おばの誕生日の花", topic: "家族とことば", lv: 2, min: 15, syn: ["語義・比喩", "指示内容", "否定", "並列"],
    pre: "Last spring my four-year-old brother Tim picked some flowers for my aunt Helen's birthday and took them to her house next door.",
    u: "“Oh, you shouldn't have brought me flowers!” she said, and he must have taken her at her word, because he turned round at once and carried them home again; he may have been hurt, but he would not cry, and he would not tell us what had happened.",
    post: "My mother had to go and ask my aunt. “He was gone before I could thank him,” she said. My mother explained to Tim that people often say such things when they are very pleased. He thought about this. “Then she should say so,” he said. The next morning he took the flowers back to her. “Thank you, Tim,” said my aunt. This time she said nothing else, and that cannot have been easy for her.",
    gloss: [["next door", "隣の"], ["pleased", "喜んで"]],
    marks: [["主語", "she"], ["動詞", "said"], ["主語", "he"], ["動詞", "must have taken"], ["主語と動詞", "he may have been"], ["主語と動詞", "he would not cry"], ["主語と動詞", "he would not tell"]],
    bone: { q: "文の初めからセミコロン（;）までの部分には、中心になる主語と動詞の組が 2 つあります。1 つ目は she said です。2 つ目はどれですか。", opts: [
      { sv: ["he", "must have taken"], ok: 1, why: "she said と he must have taken を、and が並べています。because から後ろは、理由を付け足す部分です。" },
      { sv: ["you", "shouldn't have brought"], c: "subj", why: "“ ” の中の主語と動詞です。おばが何と言ったのか、という said の中身に当たります。" },
      { sv: ["he", "turned"], c: "subj", why: "because の後ろの主語と動詞です。前に書いたことの理由を付け足す部分なので、中心にはなりません。" },
      { sv: ["he", "carried"], c: "coord", why: "すぐ前の and は、turned と carried を並べています。どちらも because のまとまりの中にあります。" } ] },
    link: { name: "指示内容", q: "最後の what had happened（何があったのか）は、どの出来事のことですか。", opts: [
      { t: "花を届けに行った先で、おばにあの言葉を言われたこと", ok: 1, why: "had happened は、弟が話そうとしなかった時より、前に起きたことです。弟は、花を持って帰ってきたわけを、家族に言いませんでした。" },
      { t: "花をつんでいるときに、転んで手にけがをしたこと", c: "word", why: "hurt を「けがをした」と読むと、こう考えたくなります。けがの話は、本文のどこにもありません。hurt は「気持ちが傷ついた」という意味でも使います。" },
      { t: "おばが、花を受け取ってお礼を言ってくれたこと", c: "refer", why: "弟は、花を持ったまま帰っています。おばがお礼を言ったのは、次の日の朝です。" },
      { t: "母がおばの家へ行って、わけをたずねたこと", c: "jisei-8", why: "母がおばにたずねに行ったのは、弟が何も話そうとしなかった後です。had happened は、それより前のことを表します。" } ] },
    mean: { name: "語義", q: "take her at her word は、ここではどうすることですか。後で母が弟に説明したことも手がかりにして決めなさい。", opts: [
      { t: "おばの言葉を、文字どおりの意味に受け取ること", ok: 1, why: "母は、うれしいときにもそういう言い方をするのだと説明しています。弟は、言葉の裏にある気持ちに気づかず、言われたとおりの意味に受け取っていました。" },
      { t: "おばとした約束を、終わりまで守ること", c: "word", why: "word には「約束」という意味もあり、keep one's word なら「約束を守る」です。ここでは、弟とおばは何も約束していません。" },
      { t: "おばの話をさえぎって、自分が先に話すこと", c: "idiom", why: "take と word から、「言葉を取り上げる」と考えた読みです。弟は何も言わずに帰り、家でもわけを話しませんでした。" },
      { t: "おばの言葉を、本心ではないと見ぬくこと", c: "idiom", why: "意味が逆です。見ぬいていれば、花を持って帰ることはなく、母が後で説明することもありませんでした。" } ] },
    slip: { lines: [
      { t: "「まあ、お花なんて持ってくることなかったのに」とおばは言い、", c: "jodoushi-8", why: "shouldn't have＋過去分詞は「〜するべきではなかったのに、した」です。弟は、もう花を持ってきています。形のとおりなら「持ってくるべきではなかったのに」ですが、おばはうれしくて言っているので、しかっているように聞こえない言い方にしています。" },
      { t: "弟は、その言葉を文字どおりに受け取らなければならなかった。", bad: 1, c: "jodoushi-7", fix: "must have＋過去分詞は「〜したに違いない」という推量です。「〜しなければならなかった」なら had to を使います。弟がどう受け取ったかは、弟の心の中のことです。「私」は、弟が花を持って帰ってきたのを見て、そう判断しています。", right: "弟は、その言葉を文字どおりに受け取ったに違いない。" },
      { t: "というのも、すぐにくるりと向きを変え、花を持って家に帰ってきてしまったからだ。", c: "coord", why: "because の後ろは、he turned と (he) carried の 2 つが並んでいます。この again は「もう一度」ではなく「もとの所へ」で、花が家に戻ったことを表します。" },
      { t: "傷ついたのかもしれないが、", c: "word", why: "may have been は「〜だったのかもしれない」です。hurt は、ここでは気持ちのことで、けがの話ではありません。" },
      { t: "どうしても泣こうとはせず、何があったのかも、私たちに話そうとしなかった。", c: "jodoushi-5", why: "昔のことを言う would not は、「どうしても〜しようとしなかった」です。「〜しないだろう」という、これからの話ではありません。" } ] },
    model: "「まあ、お花なんて持ってくることなかったのに」とおばは言い、弟は、その言葉を文字どおりに受け取ったに違いない。というのも、すぐにくるりと向きを変え、花を持って家に帰ってきてしまったからだ。弟は傷ついたのかもしれないが、どうしても泣こうとはせず、何があったのかも、私たちに話そうとしなかった。",
    parts: [
      ["you shouldn't have brought me flowers!", "「花なんて持ってくることなかったのに」「持ってこなくてもよかったのに」。形のとおりの「持ってくるべきではなかったのに」や、「持ってきてはいけなかったのに」でもよい。もう持ってきた後の言葉だとわかるように書く。「持ってきてはいけない」だと、これからの話になる", "jodoushi-8", "natural"],
      ["he must have", "「〜したに違いない」「きっと〜したのだろう」。「私」の推量だとわかる終わり方にする。「〜しなければならなかった」ではなく、「〜した」と言い切るのも足りない", "jodoushi-7", "mood"],
      ["taken her at her word", "「おばの言葉を文字どおりに（言葉どおりに、そのまま）受け取った」「真に受けた」。「約束」ではない", "idiom"],
      ["because he turned round at once and carried them home again", "「すぐに（くるりと）向きを変えて（引き返して）、花を家に持って帰ったからだ」。2 つの動作を並べる。them は花。again を「もう一度」と訳さない", "coord"],
      ["he may have been hurt", "「（気持ちが）傷ついたのかもしれない」。推量を落とさない。「けがをした」ではない", "word"],
      ["he would not cry … he would not tell us", "「（どうしても）泣こうとせず、（私たちに）話そうともしなかった」。「泣かなかった」「話さなかった」だけだと、弟の意地が弱くなる。「〜しないだろう」ではない", "jodoushi-5", "neg"],
      ["what had happened", "「何があったのか（を）」「起きたこと（を）」。「何が起きるか」ではない", "refer"] ] }
);
