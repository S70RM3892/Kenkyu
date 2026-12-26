/* 二次の追加：下線部和訳 2 題（beans は文の骨組み、coffee は時を表す形が鍵）。英文、設問、訳例はすべて自作。
   英文も解説も、その単元までに習うことだけで書いてある（表は review/eigo-tsuika30.md）。直すときも、後の単元の用語を入れない。
   形は wayaku.js の先頭の説明と同じ。読む順：wayaku.js より後、page.js・kaku.js より前に読む */
EIGO.wayaku.push(
  { id: "beans", title: "ノートンさんの豆畑", topic: "畑と人", lv: 1, min: 15, syn: ["語義・比喩", "無生物主語", "指示内容", "否定"],
    pre: "When I was a child, our neighbor Mr. Norton planted beans every May. But first he cleared his field. The winter frost always pushed new stones up out of the ground, and he carried them to the side of the road in a bucket.",
    u: "The field on the hill behind his house grew more stones than beans, and the stones grew into a low wall. It ran along the road for a while and stopped. It kept nothing in and nothing out, but every spring it grew a little longer, and Mr. Norton grew a little older.",
    post: "One summer a man from the city stopped his car beside the wall. “It's beautiful,” he said. “Why did you build it?” Mr. Norton looked at the wall, and then he looked at the field. “I didn't build a wall,” he said. “I grew beans.”",
    gloss: [["neighbor", "近所の人"], ["plant", "（種や苗を）植える、まく"], ["clear", "（じゃまな物を）取りのぞく、片づける"], ["frost", "霜、（土が）こおること"], ["bucket", "バケツ"]],
    marks: [["主語", "The field"], ["動詞", "grew"], ["主語", "the stones"], ["動詞", "grew"], ["主語", "It"], ["動詞", "ran"], ["動詞", "stopped"], ["主語", "It"], ["動詞", "kept"], ["主語", "it"], ["動詞", "grew"], ["主語", "Mr. Norton"], ["動詞", "grew"]],
    bone: { q: "下線部の 1 文目の、and より前の部分で、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["The field", "grew"], ok: 1, why: "on the hill と behind his house は、前置詞のかたまりです。かっこに入れて外すと、The field grew more stones が残ります。人ではなく、畑が主語です。" },
      { sv: ["his house", "grew"], c: "subj", why: "his house は動詞のすぐ前にありますが、behind のかたまりの中の名詞です。どこの丘かを説明しているだけなので、主語になりません。" },
      { sv: ["the hill", "grew"], c: "subj", why: "the hill は on のかたまりの中の名詞です。ここを主語にすると、はじめの The field が余ります。" },
      { sv: ["more stones", "grew"], c: "bunkei-1", why: "more stones は grew の後ろにあります。英語は置く場所が役目を決めるので、ここは「何を」に当たる目的語です。" } ] },
    link: { name: "指示内容", q: "It ran along the road for a while and stopped. は、どういうことですか。はじめに、It が何を指すかを決めなさい。", opts: [
      { t: "塀は、道に沿ってしばらく続き、そこで終わっていた", ok: 1, why: "It は、すぐ前の a low wall です。長い物が主語のとき、run は「のびている、続いている」という意味になります。stop も、そこで塀が終わることを表します。" },
      { t: "ノートンさんは、道に沿ってしばらく走り、そこで立ち止まった", c: "refer", why: "人なら He です。It は、人の名前の代わりにはなりません。ここまでの下線部にも、人を表す主語は出てきません。" },
      { t: "石は、道に沿ってしばらく転がり、そこで動かなくなった", c: "refer", why: "the stones は 2 つ以上なので、代わりの語は They です。It で受けるのは、1 つの物です。" },
      { t: "塀を造る仕事は、道に沿ってしばらく進み、そこで打ち切られた", c: "refer", why: "「仕事」に当たる語は、前にありません。また、後ろの文では、塀が春のたびに長くなっています。打ち切られてはいません。" } ] },
    mean: { name: "語義", q: "It kept nothing in and nothing out は、ここではどういうことですか。", opts: [
      { t: "何かを囲っておく役目も、外から入る物を防ぐ役目も、していなかった", ok: 1, why: "keep A in は「A を中にいるままにする」、keep A out は「A を外にいるままにする」です。A が nothing なので、中に囲っている物も、外で止めている物もありません。羊の囲いや、どろぼうよけの塀とはちがう、という話です。" },
      { t: "中から出ようとする物も、外から入ろうとする物も、一つも通さなかった", c: "neg", why: "意味が逆です。kept everything in and everything out なら、この訳に近くなります。ここは nothing なので、止めた物が一つもありません。" },
      { t: "塀の内側にも外側にも、物は何ひとつ置かれていなかった", c: "word", why: "keep を「物を置く、しまう」と取った読みです。その意味なら、keep the bucket in the house のように、置く場所を表す語が続きます。ここの in と out は、「中に」「外に」とどめておくことです。" },
      { t: "塀の内側も外側も、だれも手入れをしていなかった", c: "voc", why: "「よい状態に保つ」と言うなら、keep the field clean のように、どんな様子かを表す語が続きます。それに、ノートンさんは毎年、畑の石を片づけています。" } ] },
    slip: { lines: [
      { t: "彼の家の裏の丘にある畑では、豆よりも石のほうがたくさんとれ、", c: "voc", why: "この grew は、後ろに more stones という「何を」があるので、「〜を育てる」です。畑が主語なので、「畑では〜がとれる」と言いかえています。" },
      { t: "その石は、前からそこにあった低い塀に、少しずつ積み足されていった。", bad: 1, c: "idiom", fix: "「前からそこにあった」に当たる語は、英文にありません。grew の後ろを見ます。a low wall の前に into があるので、「何を」育てたという形ではありません。into は、change into 〜（〜に変わる）と同じで、行き着いた姿を表します。grow into 〜 は「育って〜になる」なので、塀は、石がたまってできた物です。", right: "その石がたまって、やがて低い塀になった。" },
      { t: "塀は道に沿ってしばらくのび、そこでとぎれていた。", c: "word", why: "主語が塀なので、ran は「走った」ではなく「続いていた」です。" },
      { t: "それは、何かを囲う塀でも、何かが入るのを防ぐ塀でもなかったが、", c: "neg", why: "keep … in と keep … out を、塀の役目として言いかえています。" },
      { t: "春が来るたびに、塀は少し長くなり、ノートンさんは少し年をとっていった。", c: "natural", why: "grew の後ろの longer と older は、どちらも主語の様子を表す語です。「〜になる」の grew なので、塀は「長くなる」、人は「年をとる」とします。" } ] },
    model: "ノートンさんの家の裏の丘にある畑では、豆よりも石のほうがたくさんとれ、その石がたまって、やがて低い塀になった。塀は、道に沿ってしばらく続いたかと思うと、そこで終わっていた。何かを囲うためにも、何かが入るのを防ぐためにも、役には立っていなかったが、春が来るたびに、塀は少しずつ長くなり、ノートンさんは少しずつ年をとっていった。",
    parts: [
      ["The field on the hill behind his house", "「彼の（ノートンさんの）家の裏の丘にある畑は（では）」。主語の中心は The field。on the hill と behind his house は説明", "attach"],
      ["grew more stones than beans", "「豆よりも石のほうが多くとれた」「豆より石をたくさん実らせた」。more stones は grew の目的語。「石のほうが大きく育った」ではない", "voc"],
      ["the stones grew into a low wall", "「（運んだ）石がたまって、低い塀になった」「石は、やがて低い塀へと育った」。「塀の中に入った」「塀に積み足された」ではない", "idiom"],
      ["It ran along the road for a while and stopped", "「塀は、道に沿ってしばらく続き（のび）、そこで終わって（とぎれて）いた」。It は塀。「走って止まった」のままでは足りない", "word"],
      ["It kept nothing in and nothing out", "「何かを囲うためでも、何かが入るのを防ぐためでもなかった」「中にとどめる物も、外にとどめる物もなかった」。「中にも外にも何もなかった」「何も通さなかった」ではない", "neg"],
      ["every spring it grew a little longer, and Mr. Norton grew a little older", "「春が来るたびに（毎年春になると）、塀は少しずつ長くなり、ノートンさんは少しずつ年をとった」。grew は「〜になる」。人に「古くなった」「大きく育った」は合わない", "natural"] ] },

  { id: "coffee", title: "ドアに掛けた札", topic: "通りと人", lv: 2, min: 16, syn: ["語義・比喩", "省略", "指示内容"],
    pre: "Mr. Abel had a bicycle shop on our street. Every morning he put a sign on the door and went to the café across the road for coffee. The sign said, “Back in ten minutes.” One morning two years ago, his daughter telephoned him at the café. He left half a cup on the table and took the next train to her town. He has lived there ever since.",
    u: "The sign was right for thirty years and has been wrong for the last two, but nobody on our street has taken it down. When strangers ask about him, we do not say that he closed the shop; we say that he has gone out for coffee and will be back when he has finished it.",
    post: "Last winter he sent us a card. “Is my sign still on the door?” he wrote. “Please leave it there. I have not finished my coffee yet.”",
    gloss: [["sign", "札、看板"], ["café", "喫茶店"], ["telephone", "（動詞で）電話をかける"], ["ever since", "それからずっと"]],
    marks: [["主語", "The sign"], ["動詞", "was"], ["動詞", "has been"], ["主語", "nobody"], ["動詞", "has taken"], ["主語", "we"], ["動詞", "do not say"], ["主語", "we"], ["動詞", "say"]],
    bone: { q: "下線部の 2 文目は、セミコロン（;）で前半と後半に分かれています。前半の中心になる主語と動詞はどれですか。", opts: [
      { sv: ["we", "do not say"], ok: 1, why: "When strangers ask about him は「いつ」を表す節です。that he closed the shop は、言う中身です。両方を外すと、we do not say が残ります。" },
      { sv: ["strangers", "ask"], c: "subj", why: "When で始まる節の中の主語と動詞です。「〜するとき」と場面を置いているだけなので、文の中心にはなりません。" },
      { sv: ["strangers", "do not say"], c: "attach", why: "strangers と組になる動詞は ask です。コンマの後ろに、we という新しい主語があります。" },
      { sv: ["he", "closed"], c: "attach", why: "that の後ろの節の中の主語と動詞です。何と「言わない」のか、その中身を表しています。" } ] },
    link: { name: "時の関係", q: "① for thirty years が表す期間と、② for the last two が表す期間を、時間の順に並べると、どうなりますか。", opts: [
      { t: "①はもう終わっていて、その後に来た②は、今も続いている", ok: 1, why: "for は長さを言うだけなので、動詞の形で決めます。was は今と切れた過去、has been は過去から今に届く形です。two の後ろには years が省かれていて、the last two years は「今までの二年」です。" },
      { t: "②は①の終わりの部分で、①も②も昔のことである", c: "word", why: "last を「最後の」と取り、三十年の終わりに②を入れた読みです。それなら、昔のことなので、2 つ目の動詞も was になります。" },
      { t: "①は今も続いていて、②はその途中で終わっている", c: "jisei-7", why: "2 つの動詞の形を、逆に取っています。今に届くのは has been のほうです。店の主人が出ていったのも、二年前です。" },
      { t: "②が先にあって、その後に来た①が、今も続いている", c: "jisei-7", why: "①の動詞は was なので、今には届きません。店の主人が毎朝札を掛けていたのは、娘の町へ行く前のことです。" } ] },
    mean: { name: "言い方のちがい", q: "通りの人は、he closed the shop と言わずに、he has gone out for coffee と言います。この言い方では、エイベルさんは、どんな人だということになりますか。", opts: [
      { t: "ちょっと出かけていて、まだ戻っていない人", ok: 1, why: "has gone out は「出ていって、今ここにいない」です。出かけている間のことが、今も続いています。closed なら、店をたたむという出来事が、過去の点として終わったことになります。" },
      { t: "毎朝コーヒーを飲みに出かけていた、昔の店の主人", c: "jisei-6", why: "それなら、過去の習慣なので used to go out for coffee や went out for coffee every morning とします。has gone は、今いないことまで伝える形です。" },
      { t: "向かいの店へ、コーヒーを飲みに行ったことがある人", c: "jisei-6", why: "「行ったことがある」なら has been です。has gone は、行ってしまって、今ここにいないことを表します。" },
      { t: "店をやめて、コーヒーを売る仕事に出ている人", c: "idiom", why: "go out for coffee は「コーヒーを飲みに出る」です。前の文章でも、エイベルさんは went to the café … for coffee と、飲みに行く側でした。" } ] },
    slip: { lines: [
      { t: "札は、三十年の間は正しく、この二年はずっとまちがっているのに、", c: "ellip", why: "the last two の後ろに years を戻しています。「ずっとまちがっている」に、今も続いていることが出ています。but は「のに」でつないでもかまいません。" },
      { t: "この通りには、それを外した人がいない。", c: "idiom", why: "take down は、掛けてある物を「取り外す」です。it はドアの札を指します。has taken なので、今も掛かったままです。" },
      { t: "知らない人にエイベルさんのことをたずねられても、私たちは、店をたたんだとは言わない。", c: "natural", why: "「知らない人が彼についてたずねるとき」を、私たちを主語にして言いかえています。closed は、ここでは店をやめることです。" },
      { t: "あの人はコーヒーを飲みに出かけていて、", c: "jisei-6", why: "has gone out は「出ていって、今ここにいない」です。「出かけていて」に、まだ戻っていないことが出ています。" },
      { t: "もう飲み終えたから、じきに戻ってくるだろう、と言うのである。", bad: 1, c: "jisei-5", fix: "when he has finished it は「〜したら」と時を表す節です。前に will be back があるので、これからのことを言っています。この has finished は、「もう終えた」ではなく、「終えたら」と読みます。これからの話でも、時を表す節の中では will を使わないからです。手紙の I have not finished my coffee yet とも合います。", right: "飲み終えたら戻ってくる、と言うのである。" } ] },
    model: "札に書いてあることは、三十年の間は正しく、この二年はずっとまちがったままだが、私たちの通りには、札を外した人がいない。知らない人にエイベルさんのことをたずねられても、私たちは、店をたたんだとは言わない。コーヒーを飲みに出ていて、飲み終えたら戻ってくる、と言うのである。",
    parts: [
      ["The sign was right for thirty years", "「札（に書いてあること）は、三十年の間、正しかった」「うそをつかなかった」。「正しい」は「そのとおりだった」でもよい。「右にあった」ではない", "word"],
      ["has been wrong for the last two", "「この二年は、ずっとまちがっている（まちがったままだ）」。two の後ろに years を戻す。今も続いていることを出す。「最後の二つ」「最後の二年はまちがっていた」ではない", "ellip"],
      ["nobody on our street has taken it down", "「私たちの通りのだれも、それを外していない」。「書きとめていない」ではない", "idiom"],
      ["When strangers ask about him", "「知らない人（よその人）が彼のことをたずねると」「たずねられると」。him はエイベルさん", "refer"],
      ["we do not say that he closed the shop", "「私たちは、彼が店をたたんだ（閉めた、やめた）とは言わない」。not は say を打ち消す。「閉めなかったと言う」ではない", "neg"],
      ["he has gone out for coffee … will be back when he has finished it", "「コーヒーを飲みに出ていて（出かけたところで）、飲み終えたら戻ってくる」。has finished は、これからのこと。「飲みに行ったことがある」「もう飲み終えた」ではない", "jisei-6", "mood"] ] }
);
