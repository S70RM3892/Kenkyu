/* 二次の追加 4 題（下線部和訳 1 題、長文 1 題、和文英訳 1 題、自由英作文 1 題）。英文、和文、設問、訳例はすべて自作。
   形は wayaku.js、setsumei.js、waei.js、jiyu.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika3.md。
   読む順：tsuika2.js より後、page.js・kaku.js・yomu.js より前に読む。和訳の文章の改行（\n）は段落の切れ目 */
EIGO.wayaku.push(
  { id: "kutsuhimo", title: "指だけが知っている結び方", topic: "体とことば", lv: 2, min: 15, syn: ["無生物主語", "名詞構文", "形式主語・目的語", "分詞構文", "名詞節", "仮定法", "否定"],
    pre: "My nephew, who is six, asked me last summer to teach him how to tie his shoes. I have tied mine every morning for some fifty years, so I sat down beside him on the step and began with confidence. “You make a loop,” I said. “Then the other lace goes around it, and then …” There I stopped. My fingers were ready to go on, but I had nothing to say.\n",
    u: "My failure to explain a simple knot taught me how little I knew of what my own hands had been doing all those years, and I found it impossible to describe the next step without first tying the shoe myself, slowly, watching my fingers as if they belonged to somebody else.",
    post: "My nephew thought this very funny.\nA friend who plays the piano tells me that it is the same with her. Ask her which finger comes next in a piece she has played a thousand times, and she has to go to the piano, or at least to the edge of a table, and find out. There must have been words once. Somebody, my mother I suppose, said them to me again and again, until one day they were no longer needed and quietly went away.\nBy the end of the afternoon the boy could tie his own shoes, after a fashion, whispering each step to himself as he went. I listened carefully, and this time I tried to remember. It will not last. In a month or two he will be as quick as I am, and the surest sign that he has learned will be that he can no longer tell anyone how it is done.",
    gloss: [["loop", "輪"], ["lace", "靴ひも"], ["knot", "結び方、結び目"], ["after a fashion", "どうにか、一応は"]],
    marks: [["主語", "My failure"], ["動詞", "taught"], ["主語と動詞", "I found"]],
    bone: { q: "all those years までの部分で、主節の主語と動詞はどれですか。", opts: [
      { sv: ["My failure", "taught"], ok: 1, why: "to explain a simple knot は、My failure の中身を後ろから説明しています。これを外すと My failure … taught me が残ります。" },
      { sv: ["a simple knot", "taught"], c: "subj", why: "a simple knot は explain の目的語です。「簡単な結び方が私に教えた」とすると、「うまく説明できなかった」という出来事が訳から消えます。" },
      { sv: ["I", "knew"], c: "subj", why: "how little で始まる節の中の主語と動詞です。日本語にすると「私」が主役に見えますが、英文の主節の主語は、物事を表す My failure です。" },
      { sv: ["my own hands", "had been doing"], c: "attach", why: "what で始まる節の中の主語と動詞です。この節は、すぐ前の knew of の目的語になっています。" } ] },
    link: { name: "指示内容", q: "I found it impossible の it は、何を指していますか。", opts: [
      { en: "to describe the next step", ok: 1, why: "find it 〜 to do で「…するのは〜だとわかる」です。it は形だけの目的語で、中身は後ろの to 以下にあります。" },
      { en: "a simple knot", c: "refer", why: "「簡単な結び方は不可能だった」となり、to describe 以下が文の中で余ります。結ぶこと自体は、毎朝できています。" },
      { en: "my failure to explain", c: "refer", why: "「失敗したことは不可能だった」となり、意味が通りません。失敗は、もう起きたことです。" },
      { en: "tying the shoe myself", c: "refer", why: "「自分で靴ひもを結ぶのは不可能だった」となり、話が逆です。結ぶことはできて、言葉で説明することができなかったのです。" } ] },
    mean: { name: "語義", q: "how little I knew of … all those years からわかる「私」の様子は、どれですか。", opts: [
      { t: "自分の手がしてきた動きを、ほとんど知らなかった", ok: 1, why: "a の付かない little は「ほとんど〜ない」です。how little I knew で「どれほどわずかしか知らなかったか」となります。" },
      { t: "自分の手がしてきた動きを、少しは知っていた", c: "neg", why: "それは a little の意味です。little は「ないこと」に重みがあり、すぐ前の I had nothing to say とも合います。" },
      { t: "幼いころは、自分の手の動かし方を知らなかった", c: "word", why: "little を「幼い」と取った読みです。ここの little は knew の目的語で、知っていた量を表しています。" },
      { t: "自分の手がしていた小さな動きまで、よく知っていた", c: "word", why: "little を、動きの小ささと取った読みです。よく知っていたのなら、次の手順の所で言葉に詰まらないはずです。" } ] },
    slip: { lines: [
      { t: "簡単な結び方ひとつ説明できなかったことで、", c: "natural", why: "My failure to explain を「説明できなかったことで」と文に開いた、正しい訳です。物事が主語の文なので、「〜のために」「〜で」と読みかえています。" },
      { t: "自分の手が、その長い年月のあいだ何をしてきたのかを、", c: "attach", why: "what 以下を knew of の目的語と読んだ、正しい訳です。had been doing なので、教えようとした時までずっと続いていたことです。" },
      { t: "自分はほとんど知らなかったのだと思い知らされた。", c: "neg", why: "how little を「ほとんど知らなかった」と訳した、正しい訳です。「どれほどわずかしか知らなかったか」でも合っています。" },
      { t: "そして、生まれて初めて靴ひもを自分でゆっくりと結び、", bad: 1, c: "word", fix: "without first tying の first は「初めて」ではなく「まず、先に」です。筆者は五十年ほど、毎朝自分で結んでいます。説明するより先に、まず結んでみる必要があった、という順番の話です。", right: "そして、まず靴ひもを自分でゆっくりと結び、" },
      { t: "その指を、まるで他人の指であるかのように見つめてみないことには、", c: "mood", why: "as if they belonged を、事実と違うことのたとえとして訳した、正しい訳です。「〜しないことには」は without から来ていて、次の行の「できなかった」と組になります。" },
      { t: "次の手順を言葉にすることは、とてもできなかった。", c: "refer", why: "it の中身を to describe the next step と読んだ、正しい訳です。" } ] },
    model: "簡単な結び方ひとつ説明できなかったことで、自分の手が、その長い年月のあいだ何をしてきたのかを、自分はほとんど知らなかったのだと思い知らされた。そして、まず靴ひもを自分でゆっくりと結び、その指を、まるで他人の指であるかのように見つめてみないことには、次の手順を言葉にすることは、とてもできなかった。",
    parts: [
      ["My failure to explain a simple knot taught me", "「簡単な結び方（結び目）を説明できなかったことで、〜とわかった」。「説明できなかったことが、私に〜を教えた」でもよい", "natural"],
      ["how little I knew of", "「どれほどわずかしか知らなかったか」「ほとんど知らなかったこと」。「少しは知っていた」ではない", "neg"],
      ["what my own hands had been doing all those years", "「自分の手が、その長い年月、何をしてきたのか」「してきたこと」。knew of の目的語", "attach"],
      ["found it impossible to describe the next step", "「次の手順を説明するのは無理だとわかった」「説明できなかった」。it は to describe 以下", "refer"],
      ["without first tying the shoe myself", "「まず自分で結んでみなければ」「先に自分で結ぶことなしには」。first は「初めて」ではない", "word"],
      ["watching my fingers", "見つめているのは「私」。「（結びながら）自分の指を見つめて」と、結ぶことに続ける", "ellip"],
      ["as if they belonged to somebody else", "「まるでほかの人の指（もの）であるかのように」。they は my fingers", "mood"] ] }
);

EIGO.setsumei.push(
  { id: "sukima", title: "単語と単語のすき間", topic: "文字と読み方", lv: 3, min: 40, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "Open a Latin book that was copied in Italy in the fifth century, and you will look in vain for the gaps between the words. The letters run on in an unbroken line, and it is left to the reader to discover where each word ends and the next begins. It is tempting to put this down to [ア], but the Romans knew perfectly well what they were leaving out. In earlier times they had often set small dots between their words, but by about the year 200 the dots had gone out of use.",
      "The trouble began when the books traveled. Ireland had never been part of the Roman Empire, and to the monks who copied books there in the seventh century, Latin was a language of church and school. An Italian who lost his way in a line could say it aloud and let his ear lead him from word to word, for what he read was still not so very far from what he spoke. The Irish monk had no such [イ] in his ear. If he was to know where the words were, he had to see them. So he did a simple thing: when he copied a page, he left little gaps between the words.",
      "{A|It was, if you like, a confession of weakness.} A learned Roman might have smiled at it, as a strong swimmer smiles at a child's water wings. Yet it was not only the weak who took to it. Slowly, over several hundred years, the habit spread to England and across the continent, until even scribes whose own speech had grown out of Latin were leaving gaps too.",
      "In a famous passage Augustine recalls how, in Milan in the 380s, he used to watch Bishop Ambrose at his books: the eyes moved over the page, but the voice and the tongue were at rest. Scholars once took this as [ウ] that hardly anyone in the ancient world could read in silence. They went too far, for there is plenty of evidence that others did so too. But some historians believe that it was the gaps that made silent reading easy enough for everyone. {B|What had been put on the page to help those who read badly proved no less useful to those who read well, for an eye that need not stop to hunt for the edges of words is free to run ahead of the voice, and a reader who has left the voice behind can hurry, stop, turn back, or quarrel with the author without anyone else in the room being any the wiser.}",
      "It may be objected that we like the gaps only because we grew up with them. Take them out of an English text, and our speed drops by roughly a third to a half; but that settles nothing, for we have had years of [エ] in reading with them and none in reading without. A fairer test would need strong swimmers who had grown up without the wings. Thai is written to this day without gaps between the words, and in a small study published in 1997 eight Thai students read passages aloud in their own language, some with gaps added and some without. Most of them were a little faster with the gaps, and they made fewer mistakes; and yet they were inclined to say that the gaps, if anything, had got in their way.",
      "Not every kind of writing needs this help. A Japanese newspaper does very well without it, because the Chinese characters stand out among the kana and show where many of the words begin. In textbooks for the youngest children, who know few characters, the gaps are there; they disappear as the children learn more. In Japan, then, the water wings come off when you can swim. {C|In Europe they were never taken off, and it turned out that the strongest swimmers went faster in them.}",
      "I think of the monk whenever I see someone pulling a heavy suitcase up the little slope at a street corner, where the curb has been cut away for wheelchairs. We usually picture help as flowing downward, from the strong to the weak. Now and then it flows the other way. Somebody finds a thing difficult, is honest enough to admit it, and makes a small change, and people who would never have asked for it are carried along. We do not know the monk's name. All he added to the page was a little nothing, and it is still here, between this word and the next."],
    gloss: [["monk", "修道士"], ["water wings", "（泳げない子が両腕に付ける）浮き輪"], ["scribe", "本を書き写す人"], ["bishop", "司教"], ["curb", "（歩道の）縁石"]],
    pool: ["carelessness", "guide", "proof", "practice", "patience", "memory"],
    blanks: [
      { k: "ア", line: "It is tempting to put this down to [ア], but the Romans knew perfectly well what they were leaving out.", ok: "carelessness",
        yes: "put A down to B で「A を B のせいだと考える」です。but の後ろの「何を省いているのか、よくわかっていた」が、「不注意のせいだ」という見方を打ち消しています。",
        no: {
          guide: "guide は数えられる名詞なので、a や the なしでは置けません。「案内人のせいで空きがない」では、意味も通りません。",
          proof: "「証拠のせいだ」となり、意味が通りません。何かの証拠の話は、まだ出ていません。",
          practice: ["「練習のせいだ」となります。but の後ろは、省いたのがうっかりではないという話なので、練習では打ち消す相手になりません。", "attach"],
          patience: "「がまん強さのせいだ」という見方は、後ろの「何を省いているのか、よくわかっていた」では打ち消せません。",
          memory: "「記憶のせいだ」となり、but の後ろとつながりません。忘れたという意味なら、a poor memory のように書きます。" } },
      { k: "イ", line: "The Irish monk had no such [イ] in his ear.", ok: "guide",
        yes: "such は、前の文の let his ear lead him（耳に導いてもらう）を受けています。導いてくれるものが guide です。「耳の中の案内役」がいないので、後ろの「目で見るしかなかった」に続きます。",
        no: {
          proof: "前の文に、証拠に当たるものがありません。書かれているのは、耳が単語から単語へ導いてくれることです。",
          practice: ["「そのような練習（習慣）はなかった」と読みたくなりますが、後ろの in his ear とつながりません。such が受けるのは、耳が単語から単語へ導いてくれることです。", "refer"],
          patience: "イタリア人ががまん強かったとは書かれていません。修道士は、目で見て単語を探す、手間のかかるほうです。",
          memory: "前の文は、耳が単語から単語へ導くという話です。記憶は出てきません。" } },
      { k: "ウ", line: "Scholars once took this as [ウ] that hardly anyone in the ancient world could read in silence.", ok: "proof",
        yes: "take A as proof that … で「A を…という証拠と受け取る」です。後ろの there is plenty of evidence that others did so too が、その証拠では足りなかったと述べています。",
        no: {
          practice: "後ろに that の文を続けて、「…という練習」とはいえません。",
          patience: "「…というがまん強さ」となり、that 以下の内容とつながりません。",
          memory: ["memory that 〜という形はありますが、学者が古代のことを思い出しているのではありません。アウグスティヌスの文章から、昔の人の読み方を判断している所です。", "refer"] } },
      { k: "エ", line: "for we have had years of [エ] in reading with them and none in reading without", ok: "practice",
        yes: "practice in 〜ing で「〜する練習、慣れ」です。空きのある文だけを読み慣れてきたので、速さを比べても公平な試験にならない、という流れです。",
        no: {
          patience: "空きのある文を読むのに、長年のがまんは要りません。何もしてこなかった読み方と比べているので、慣れの話です。",
          memory: "years of の後ろに置いて「何年分もの記憶」とはしにくく、in reading ともつながりません。" } }],
    qs: [
      { k: "A", kind: "setsumei", q: "下線部 (A) について、It が指すことを明らかにし、それを「弱さの告白」と言えるのはなぜかを、日本語で説明しなさい。", len: [80, 140],
        model: "アイルランドの修道士が、書き写す本の単語と単語の間に空きを入れたこと。ラテン語に近い言葉を話す人なら、声に出せば耳で単語の切れ目がわかる。空きを入れるのは、ラテン語が外国語の自分たちには、目で見なければ切れ目がわからないと認めることになるから。",
        parts: [
          ["It の中身", "（ラテン語の本を書き写すときに）単語と単語の間に空きを入れたこと", "refer"],
          ["修道士にとってのラテン語", "母語ではない、外国語（教会と学校で習う言葉）だった"],
          ["weakness の中身", "声に出して耳で切れ目を知ることができず、目で見ないと、どこが単語かわからない", "idiom"],
          ["confession のつながり", "空きを入れることが、その弱さを自分で認めることになる"]],
        bad: [
          ["アイルランドの修道士が、自分たちはローマ人よりも能力が低いと認めたということ。", "It（空きを入れたこと）が出ていません。弱さは、能力一般の話ではなく、母語でないラテン語では耳に頼れない、ということです。"],
          ["単語の間に空きを入れると、文章がずっと読みやすくなるから。", "空きの便利さだけを書いています。それがなぜ「弱さ」なのか、空きがないと何に困ったのかが抜けています。"]] },
      { k: "B", kind: "wayaku", q: "下線部 (B) を日本語に訳しなさい。",
        model: "うまく読めない人を助けるためにページに入れられたものが、よく読める人にも、それに劣らず役に立つことがわかった。というのも、単語の切れ目を探していちいち止まる必要のない目は、声を追い越して自由に先へ進むことができ、声を後に残した読み手は、部屋にいるほかのだれにも気づかれずに、急いだり、止まったり、前に戻ったり、著者に反論したりすることができるからである。",
        parts: [
          ["What had been put on the page to help those who read badly", "What から badly までが主語。「うまく読めない人を助けるために、ページに入れられたもの」", "subj"],
          ["proved no less useful to those who read well", "「よく読める人にも、劣らず役に立つとわかった」「同じくらい役に立った」。「役に立たなかった」ではない", "comp"],
          ["an eye that need not stop to hunt for the edges of words", "「単語の切れ目（端）を探すために止まる必要のない目」。need not は「〜しなくてよい」", "neg"],
          ["is free to run ahead of the voice", "「声より先へ、自由に進むことができる」", "idiom"],
          ["a reader who has left the voice behind", "「声を後に残した（追い越した）読み手」。声を忘れてきた、ではない", "word"],
          ["can hurry, stop, turn back, or quarrel with the author", "4 つの動詞は、どれも can に続く。「急いだり、止まったり、戻ったり、著者に反論（文句を）言ったりできる」", "coord"],
          ["without anyone else in the room being any the wiser", "「部屋のほかのだれにも気づかれずに（知られずに）」。anyone else が being の主語", "natural"]],
        bad: [
          ["…よく読める人には、それほど役に立たないことがわかった。", "no less を、less だけで読んでいます。no less useful は「劣らず役に立つ」で、後ろの for 以下も、よく読める人に役立つ理由を述べています。"],
          ["…部屋にいるほかのだれも、より賢くなることなしに、急いだり…", "be any the wiser は、not や without と一緒に使うと「（起きていることに）気づかない」の意味です。声に出さないので、何をしていても周りの人にはわからない、ということです。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) はどういうことか。they と the strongest swimmers がそれぞれ何をたとえているかを明らかにし、日本の場合との違いがわかるように、日本語で説明しなさい。", len: [110, 180],
        model: "日本では、幼い子の教科書にある単語の間の空きは、漢字を覚えて読めるようになると、なくなる。ヨーロッパでは、うまく読めない人の助けとして入れられたその空きが、よく読める人の本にも残り、そのおかげで、よく読める人たちまで、声に出さずに、いっそう速く読めるようになったということ。",
        parts: [
          ["they（the water wings）の中身", "単語と単語の間の空き。うまく読めない人のための助け", "refer"],
          ["日本の場合", "漢字を覚えて読めるようになると、空きはなくなる"],
          ["were never taken off の中身", "ヨーロッパでは、読む力のある人の本にも、空きが残った", "idiom"],
          ["the strongest swimmers の中身", "とてもよく読める人たち", "word"],
          ["went faster の中身", "空きのおかげで、（声を追い越して）いっそう速く読めるようになった。「読みやすくなった」でもよい"]],
        bad: [
          ["ヨーロッパの人は、浮き輪を外さずに泳ぎ続けたので、日本人よりも泳ぎが速くなったということ。", "たとえを、そのまま訳しています。浮き輪が単語の間の空き、泳ぐ人が文章を読む人だと示して、読み方の話に戻します。"],
          ["日本では子どもの本にしか空きがないが、ヨーロッパでは大人の本にも空きが残っているということ。", "前半は書けています。it turned out 以下、よく読める人にとっても空きが役に立ったことが抜けています。"]] }] }
);

EIGO.waei.push(
  { id: "k-onaka", title: "静かな教室のおなか", topic: "和文英訳", lv: 2, min: 15, syn: ["擬態語・和語", "主語なし", "強調・限定", "時制・仮定", "長い一文"],
    ja: "試験が始まって、しんと静まりかえった教室で、よりによって私のおなかがぐうと鳴った。だれも顔を上げなかったが、聞こえなかったはずはない。みんなが気づかないふりをしてくれているのだと思うと、かえって恥ずかしくなり、せきをしてごまかした。",
    sv: { q: "1 文目の「私のおなかがぐうと鳴った」を英文にします。動詞で文を終えるとき、主語と動詞の組として正しいのはどれですか。", opts: [
      { sv: ["my stomach", "growled"], ok: 1, why: "音を立てたのは「おなか」です。growl は、おなかが鳴ることにも使い、目的語なしで文が終わります。「ぐうと」は、この動詞の中に入っています。" },
      { sv: ["I", "growled"], k: "imi", c: "esubj", why: "人が主語だと、「私はうなり声を上げた」という意味になります。I を主語にするなら、I heard my stomach growl. と書けます。" },
      { sv: ["my stomach", "was growled"], k: "bunpo", why: "growl は、ここでは目的語を取らない動詞なので、受け身にできません。「鳴った」は、おなかが自分で音を立てたことです。" },
      { sv: ["the quiet classroom", "growled"], k: "imi", c: "esubj", why: "教室がうなったことになります。教室は音がした場所なので、in the quiet classroom と書きます。" } ] },
    iikae: [
      { q: "「聞こえなかったはずはない」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "きっと、みんなに聞こえていた", ok: 1, why: "「〜なかったはずはない」は、「〜だったにちがいない」ということです。must have heard と書けます。" },
        { t: "みんなに聞こえたはずがない", k: "imi", why: "can’t have heard の意味で、向きが逆です。「なかった」と「ない」で、2 回打ち消しています。" },
        { t: "聞こえた人も、いたかもしれない", k: "imi", why: "may have heard の意味です。「はずはない」は、もっと強く言い切っています。" },
        { t: "みんなに聞かれてはいけなかった", k: "imi", why: "してはいけないことの話になります。元の文は、聞こえたかどうかを推し量っています。" } ] },
      { q: "「みんなが気づかないふりをしてくれているのだと思うと、かえって恥ずかしくなり」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "気づいたのに黙っていてくれるとわかるので、いっそう恥ずかしくなり", ok: 1, why: "「かえって」は、ふつうの予想と逆になることを表します。気づかいを受けたら楽になりそうなのに、もっと恥ずかしくなったのです。even more embarrassed と書けます。" },
        { t: "気づかないふりをしてもらえたので、恥ずかしさが消えて", k: "imi", why: "予想どおりに楽になった話です。「かえって」が落ちています。" },
        { t: "だれも本当に気づいていないので、恥ずかしがらずにすんで", k: "imi", why: "「気づかないふり」は、気づいているのに、そう見せないことです。" },
        { t: "気づいてほしかったのに知らん顔をされて、恥ずかしくなり", k: "imi", why: "「してくれている」は、ありがたいと受け取る言い方です。気づいてほしかったとは書かれていません。" } ] } ],
    err: { lines: [
      { t: "The exam had started, and the classroom was completely silent.", why: "おなかが鳴った時には、試験はもう始まっていたので had started です。「しんと」は completely silent で表しています。" },
      { t: "Then, of all the stomachs in the room, it was mine that growled.", why: "mine は my stomach のことです。of all 〜 と it was mine that 〜 で「よりによって」の気持ちを出しています。" },
      { t: "Nobody looked up, but they must have heard it.", why: "過去のことを「〜だったにちがいない」と推し量るので、must have＋過去分詞です。nobody を they で受けるのは、ふつうの書き方です。" },
      { t: "The thought that they were pretending not to notice made me to feel even more embarrassed,", bad: 1, k: "goho", fix: "make＋人の後ろは、to の付かない原形です。「人に〜させる」の force や cause は to do を取りますが、make は取りません。", right: "The thought that they were pretending not to notice made me feel even more embarrassed," },
      { t: "so I coughed to cover it up.", why: "cover 〜 up は「（気持ちや失敗を）隠す」です。it は、恥ずかしいと感じたことを受けています。おなかの音のことと取っても、文は通ります。" } ] },
    models: [
      ["英訳例 1", "The exam had started, and the classroom was completely silent. Then, of all the stomachs in the room, it was mine that growled. No one looked up, but they must have heard it. When I realized that they were all kindly pretending not to notice, I felt even more embarrassed, and I coughed to cover it up."],
      ["英訳例 2", "During an exam, when the room was so quiet that you could have heard a pin drop, my stomach chose that moment to rumble. Nobody raised their head, but I was sure that everyone had heard the noise. The thought that they were pretending not to have noticed, just to be nice to me, only made me more embarrassed. I tried to hide it by coughing."]],
    parts: [
      ["試験が始まって、しんと静まりかえった教室で", "completely silent、dead silent、so quiet that you could hear a pin drop など。「しんと」は音ではなく、静かさの程度。silently ではなく、形容詞で書く", "shinto", "imi"],
      ["よりによって私のおなかが", "「ほかにもあるのに、私のが」という間の悪さ。of all the stomachs in the room、of all people、chose that moment to 〜 など。it was mine that 〜 でもよい", "yorini", "imi"],
      ["ぐうと鳴った", "主語は my stomach。growled、rumbled、made a loud noise。I を主語にするなら I heard my stomach growl", "esubj", "imi"],
      ["聞こえなかったはずはない", "過去のことを強く推し量る。must have heard it、I was sure that everyone had heard it、can’t have missed it など", "etense", "bunpo"],
      ["みんなが気づかないふりをしてくれている", "pretend not to notice、pretend that they hadn’t noticed。「してくれている」は kindly、to be nice などで出すか、文のつながりで伝われば、足さなくてもよい", "furi", "goho"],
      ["かえって恥ずかしくなり", "even more、all the more で「かえって」を出す。気持ちを感じる人は embarrassed、そうさせる物事は embarrassing", "kaette", "goho"],
      ["せきをしてごまかした", "「隠すためにせきをした」。coughed to cover it up、tried to hide it by coughing。lie や cheat は、うそやずるの意味になる", "gomakasu", "imi"] ] }
);

EIGO.jiyu.push(
  { id: "k-kimekata", title: "多数決か、話し合いか", topic: "2 つの主張から選ぶ", lv: 3, min: 20,
    task: "次の (A) と (B) のどちらか 1 つを選び、それを支持する意見を、80〜100 語の英語で書きましょう。選ばなかったほうの言い分にも、必ず触れること。",
    ask: "When people in a group have different opinions, (A) they should take a vote and go with the majority, or (B) they should keep talking until everyone can agree. Which do you support, and why?",
    fields: [["", "自分の答案", 80, 100]],
    suji: [
      { q: "(B) を選ぶことにします。意見、相手の言い分、それへの答え、例がつながっている筋はどれですか。", opts: [
        { t: "話し合いを続ける → 時間はかかる → でも、全員が納得すれば、決めた後によく動く → 三日話し合って劇を決めたら、準備に全員が来た話", ok: 1, why: "相手の言い分（時間がかかる）を認めたうえで、それより大きなよい点を出しています。例も、「決めた後によく動く」の実例です。" },
        { t: "話し合いを続ける → 時間はかかる → だから、急ぐときは早く決めたほうがよい → 出し物を五分で決めて、すぐに準備を始めた話", k: "suji", why: "相手の言い分を認めたまま、(A) の側に移っています。but や however で、自分の意見に戻す所がありません。" },
        { t: "話し合いを続ける → 時間はかかる → でも、全員が納得すれば、決めた後によく動く → 多数決で決めた旅行が、とても楽しかった話", k: "suji", why: "例が (A) の実例になっています。話し合って決めた後に、みんながどう動いたかを書きます。" },
        { t: "話し合いを続ける → 時間はかかる → でも、友だちと話すのは楽しい → 昼休みに、いつも友だちと話している話", k: "suji", why: "理由と例が、おしゃべりの楽しさに移っています。問われているのは、意見が分かれたときの決め方です。" } ] },
      { q: "今度は (A) を選んだとします。「多数決では、少ないほうの意見が無視される」という言い分への答えになっているのはどれですか。", opts: [
        { t: "投票の前に、全員が意見を言う時間を取れば、少ないほうの意見も聞いてから決められる。", ok: 1, why: "「無視される」に、無視しないやり方を出して答えています。(A) の立場も変わっていません。" },
        { t: "たしかに、少ないほうの意見は無視されるので、投票はしないほうがよい。", k: "suji", why: "相手の言い分に賛成して終わり、(A) を支持できなくなっています。" },
        { t: "投票は手を上げるだけなので、だれにでもすぐにできる。", k: "suji", why: "投票のよい点ですが、「無視される」には答えていません。別の理由として使うなら、ほかの所に書きます。" },
        { t: "四十人の組なら、少ないほうは、多くても十九人だ。", k: "suji", why: "人数を言っただけです。その人たちの意見をどうするのかが、わからないままです。" } ] } ],
    tsunagi: [
      { q: "Therefore では、前と後ろがうまくつながりません。何に直しますか。", line: "It is true that talking takes a lot of time. Therefore, people work harder for a plan that they have all agreed on.", opts: [
        { en: "However", ok: 1, why: "It is true that … で相手の言い分を認め、However で自分の意見に戻します。前は話し合いの弱い点、後ろはよい点なので、向きが変わります。" },
        { en: "For example", k: "imi", why: "「たとえば」と、実例を出す語です。よく働くことは、時間がかかることの実例ではありません。" },
        { en: "As a result", k: "imi", why: "Therefore と同じく、結果を表します。「時間がかかる結果、よく働く」となり、理由と結果が合いません。" },
        { en: "In other words", k: "imi", why: "「言いかえると」という意味です。前と後ろは、同じ内容ではありません。" } ] },
      { q: "この例の後に 1 文を足して、「(B) 話し合いを続けるほうがよい」という意見に戻します。どの文を足しますか。", line: "Our class talked for three days before we chose a play for the school festival. When we began to build the stage, all of us came to help.", opts: [
        { en: "Because nobody felt ignored, everybody was willing to work.", ok: 1, why: "全員が手伝いに来たわけを、話し合ったこと（だれも無視されたと感じなかった）と結び付け、意見に戻っています。" },
        { en: "The play was about a ghost who lived in an old theater.", k: "suji", why: "劇の中身に、話が移っています。決め方のよさとは関係がありません。" },
        { en: "That is why we should choose a play more quickly next time.", k: "suji", why: "早く決めたほうがよいという、(A) に近い意見になっています。全員が来たという例とも合いません。" },
        { en: "The stage was much larger than the one we built last year.", k: "suji", why: "舞台の大きさの話です。話し合って決めたことが、どう役に立ったのかがわかりません。" } ] } ],
    weak: { q: "(A) を選んだ答案例です（語数は決まりより短くしてあります）。(A) という意見を、かえって弱くしている行が 1 つあります。その行を選んでください。", lines: [
      { t: "I support (A).", why: "どちらを選んだかを、最初にはっきり言っています。" },
      { t: "If everyone has to agree, one person can stop the whole group.", why: "(B) のやり方で困ることを出し、(A) を選ぶ理由にしています。" },
      { t: "Some people say that a vote ignores the minority, but a group can listen to every opinion before it votes.", why: "相手の言い分に触れ、but の後ろで答えています。" },
      { t: "Moreover, people who lose a vote often stop helping the group.", bad: 1, k: "suji", fix: "負けた人が手伝わなくなるのは、多数決の弱い点です。Moreover（そのうえ）でつなぐと、(A) を支える理由のように並びますが、(B) を選ぶ人の言い分です。", right: "Moreover, once a vote is over, everyone knows what to do next." },
      { t: "For these reasons, voting is the better way to decide.", why: "最初の意見に戻って、結んでいます。" } ] },
    models: [
      ["(A) を選んだ例", "I support (A). If everyone has to agree, one stubborn person can stop the whole group. Some people say that a vote ignores the minority, but this is not true if everyone has a chance to speak first. For example, my chorus club argued for a month about which song to sing at a concert. Finally, each of us spoke for one minute, and then we voted. My choice lost, but I accepted the result because the others had listened to me. The next day we were singing instead of arguing. A fair vote lets a group move forward."],
      ["(B) を選んだ例", "I support (B). It is true that talking until everyone agrees takes a lot of time. However, a plan works only if people are willing to carry it out, and those who lose a vote often are not. Last year my class could not agree on a play for the school festival. Instead of voting, we talked for three days and finally combined two ideas. Nobody got exactly what they wanted, but nobody felt ignored, either. When we began to build the stage, all of us came to help. Those three days were not wasted."]],
    parts: [
      ["最初に、(A) か (B) かを言った", "I support (A). など。どちらを選んでもよい。途中で変えない", "tachiba", "suji"],
      ["理由が、選んだほうを支えている", "その理由の後に「だから投票がよい」「だから話し合いがよい」と続けて、意味が通るか", "riyu", "suji"],
      ["選ばなかったほうの言い分に触れた", "It is true that …、Some people say that … など。だれかが本当に言いそうな言い分にする", "iibun", "suji"],
      ["その言い分に答えて、自分の意見に戻った", "but や However の後ろで答える。認めただけで終わらない", "kotae", "suji"],
      ["例が、理由の実例になっている", "いつ、だれが、どう決めて、どうなったかまで書く。例が要らないほど理由をくわしく書いたなら、それでもよい", "rei", "suji"],
      ["時制と、名詞の数がそろっている", "1 回の体験は過去形、いつものことは現在形。vote、opinion は数えられるので a か s を付ける", "etense", "bunpo"],
      ["語数が 80〜100 語に入っている", "短縮形と (A) は、それぞれ 1 語と数える", "gosu", "suji"] ] }
);
