/* 二次の追加 3 題（下線部和訳 1 題、長文 1 題、和文英訳 1 題）。英文、和文、設問、訳例はすべて自作。
   形は wayaku.js、setsumei.js、waei.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika2.md。
   読む順：tsuika.js と setsumei.js より後、page.js・kaku.js・yomu.js より前に読む。
   kiro の [1]〜[4] は段落の番号（画面では 1 つに続いて出るため） */
EIGO.wayaku.push(
  { id: "kiro", title: "軽くなれない円柱", topic: "科学とことば", lv: 4, min: 20, syn: ["強調構文", "名詞節", "比較", "関係詞", "関係詞の重なり", "前置詞+関係詞", "省略", "挿入", "指示内容"],
    pre: "[1] Until a few years ago there was one object on earth that could never turn out to be too heavy or too light. It was a small cylinder of platinum and iridium, kept under three glass covers in a vault near Paris, and from 1889 the kilogram was, by international agreement, the mass of that cylinder and nothing else. Nearly every weight in the world, of gold, of flour, of a newborn child, led back to it, through copies and copies of copies.\n[2] Twice in the next hundred years or so it was taken out, cleaned, and compared with the official copies that were kept beside it. They had been made from the same metal in the same way, and the tiny differences between them and it had been carefully recorded at the start. By the second time, around 1990, they had grown heavier in comparison with it, by some fifty millionths of a gram on average, which is about the weight of a grain of salt. Something had changed.\n[3]",
    u: "Which of them it was that had changed was a question the scientists were not so much unable to answer as forbidden to ask, for the one object they had good reason to suspect was losing weight was the object by which losing weight was defined. A cylinder that had been made the measure of all other things could not, without contradiction, be said to have lost anything at all.",
    post: "Strictly speaking, it was the rest of the world that had put on a little weight.\n[4] My grandfather ran his house on the same principle. Dinner was at seven, and seven was when he sat down. If he came in from the garden to find us already eating, nobody dreamed of calling him late; it was the dinner that had been early. We laughed about it among ourselves, but we all set our watches by him. In 2019 the cylinder was excused from its duties. The kilogram is now tied to a number found in nature, which is the same in Paris as on the far side of the moon and does not need to be kept under glass. The old cylinder is still looked after near Paris, and it is free at last to lose a little weight without making the rest of us any heavier.",
    gloss: [["cylinder", "円柱"], ["platinum", "白金"], ["iridium", "イリジウム（金属の名）"], ["vault", "地下の保管室"], ["millionth", "100 万分の 1"], ["contradiction", "矛盾"]],
    marks: [["主語", "Which of them it was that had changed"], ["動詞", "was"], ["主語", "the one object they had good reason to suspect was losing weight"], ["動詞", "was"], ["主語", "A cylinder"], ["動詞", "could not"]],
    bone: { q: "forbidden to ask までの部分で、主節の主語と動詞はどれですか。", opts: [
      { sv: ["Which … changed", "was"], ok: 1, why: "Which of them it was that had changed が「変わったのはどれなのか」という 1 つの名詞のまとまりで、文の主語です。後ろに was a question が続きます。" },
      { sv: ["it", "was"], c: "subj", why: "この it was … that は、which の節の中で「どれ」を強める形です（It was A that had changed. の A をたずねています）。ここを主節にすると、後ろの was a question の主語がなくなります。" },
      { sv: ["the scientists", "were"], c: "ellip", why: "a question と the scientists の間に that が省かれていて、were は question を説明する節の中の動詞です。ここを主節にすると、何が問いなのかが訳に出ません。" },
      { sv: ["them", "had changed"], c: "attach", why: "them は前置詞 of の後ろにあるので、主語になりません。had changed の主語は which（どれ）で、節の中の動詞です。" } ] },
    link: { name: "かかり先", q: "suspect の後ろの was losing weight の主語はどれですか。", opts: [
      { en: "the one object", ok: 1, why: "they had good reason to suspect (that) the one object was losing weight の the one object が、前に出た形です。「重さが減っていると疑うだけの理由がある、ただ 1 つの物」となります。" },
      { en: "they", c: "subj", why: "they は had の主語で、複数なので was とは数が合いません。「科学者の体重が減っている」という話になります。" },
      { en: "good reason", c: "attach", why: "「重さが減っている理由」となり、意味が通りません。good reason to suspect は「疑うだけの十分な理由」という 1 つのまとまりです。" },
      { en: "a question", c: "order", why: "question の説明は、ask の後ろのコンマで終わっています。for の後ろは、理由を述べる新しい文です。" } ] },
    mean: { name: "指示内容", q: "その問いが forbidden to ask だったとは、ここではどういうことですか。", opts: [
      { t: "円柱の重さは変わらないと定義で決まっているので、変わったかと問うことが成り立たない", ok: 1, why: "1 キログラムは「その円柱の質量」と決められていました（[1]）。円柱がどう変わっても 1 キログラムのままなので、「軽くなったのか」という問いは、立てたとたんに矛盾します。" },
      { t: "国どうしの取り決めがあり、円柱の重さについて人に話すと罰せられることになっていた", c: "idiom", why: "forbidden を、法律で禁じることと取った読みです。取り決めの中身は、1 キログラムの決め方です。後ろの for 以下が述べる理由も、罰ではなく矛盾です。" },
      { t: "差があまりに小さく、そのころの道具では、どちらが変わったのかをはかれなかった", c: "comp", why: "それは unable to answer（答えられない）のほうの理由です。not so much A as B は「A というよりも B」で、言いたいのは B のほうです。" },
      { t: "写しのほうが重くなったともうわかっていたので、あらためて問う必要がなかった", c: "refer", why: "forbidden は「してはならない」で、「必要がない」ではありません。はかってわかったのは、円柱と写しの差が変わったことだけです。下線部の後ろの it was the rest of the world … も、定義どおりに言えばそうなる、という話です。" } ] },
    slip: { lines: [
      { t: "円柱と写しのうち、変わったのはどちらなのかという問いは、", c: "subj", why: "Which から changed までを主語として受け、them の中身を出した、正しい訳です。it was … that は、日本語では「変わったのは」と表せます。" },
      { t: "科学者たちにとって、答えられないというよりも、問うことを許されないものだった。", c: "comp", why: "not so much A as B を「A というよりも B」と訳した、正しい訳です。「答えられず、問うことも許されない」と並べると、どちらに重みがあるのかが消えます。" },
      { t: "というのも、重さが減っていると疑うだけの理由が十分にある、ただ 1 つの物が、", c: "attach", why: "was losing weight の主語を the one object と読んだ、正しい訳です。they had good reason to suspect は、その間に入った説明です。" },
      { t: "重さが減るとはどういうことかを決めている、当の物だったからである。", c: "natural", why: "by which losing weight was defined を「〜とはどういうことかを決めている」と開いた、正しい訳です。「それによって重さを失うことが定義された物」のままでも、意味は合っています。" },
      { t: "ほかのあらゆる物の寸法に合わせて作られた円柱が、", bad: 1, c: "voc", fix: "make A B は「A を B にする」です。受け身にすると A is made B で、「A は B にされる」となります。the measure は「（ものをはかる）基準」です。ずれた訳では、円柱のほうがほかの物に合わせたことになり、向きが逆です。", right: "ほかのあらゆる物をはかる基準とされた円柱が、" },
      { t: "少しでも何かを失ったと言えば、どうしても矛盾してしまうのである。", c: "order", why: "割り込みの without contradiction を「言えば矛盾する」と開いた、正しい訳です。could not … be said（言えない）と向きが同じになっています。" } ] },
    model: "円柱と写しのうち、変わったのはどちらなのかという問いは、科学者たちにとって、答えられないというよりも、問うことを許されないものだった。というのも、重さが減っていると疑うだけの理由が十分にある、ただ 1 つの物が、重さが減るとはどういうことかを決めている当の物だったからである。ほかのあらゆる物をはかる基準とされた円柱が、少しでも何かを失ったなどとは、矛盾なしには言えなかったのである。",
    parts: [
      ["Which of them it was that had changed was a question", "主節は「変わったのはどれ（どちら）なのかは、〜な問いだった」。it was … that は強調で、「いったい」などと訳しても、訳さなくてもよい", "subj"],
      ["of them", "them は「円柱と写し」。「そのうちの」だけでなく、中身を出すと確か", "refer"],
      ["not so much unable to answer as forbidden to ask", "「答えられないというよりも、（むしろ）問うことを許されない（禁じられた）」", "comp"],
      ["the one object they had good reason to suspect was losing weight", "「重さが減っている（軽くなっている）と疑うだけの理由が十分にある、ただ 1 つの物」。was losing の主語は the one object", "attach"],
      ["for … was the object by which losing weight was defined", "「〜は、重さが減るということを定義している、その物だったからだ」。for は理由", "natural"],
      ["A cylinder that had been made the measure of all other things", "「ほかのすべての物をはかる基準（尺度）にされた円柱」。「作られた」ではない", "voc", "word"],
      ["could not, without contradiction, be said", "「矛盾なしには、〜と言えない」「〜と言えば矛盾する」", "order"],
      ["to have lost anything at all", "「少しでも何かを失ったと（言う）」。to have lost は、言う時より前のこと。「失っている」でもよい", "juntai-9", "mood"] ] }
);

EIGO.setsumei.push(
  { id: "nisemono", title: "だれの目にも偽物", topic: "美術と時代", lv: 4, min: 45, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "In May 1945, a few weeks after the war ended in the Netherlands, a painter named Han van Meegeren was arrested. A picture believed to be the work of Johannes Vermeer, the seventeenth-century master, had turned up among the possessions of Hermann Göring, one of the most powerful men in Nazi Germany, and the trail had led back to van Meegeren. To help a national treasure into the hands of the enemy was a crime that could be punished by death. After a time in a cell he offered a defense that nobody had expected. He had not sold the enemy a Vermeer, he said. He had sold the enemy a van Meegeren.",
      "At first he was not believed; it is not often that a forger has to beg to be recognized as one. {A|His only hope was to show that the picture was worthless}, and so he was given paints and brushes, and while witnesses looked on he produced one more “Vermeer” before their eyes. The charge of helping the enemy was dropped. He was tried for forgery instead, and in the autumn of 1947 he was sentenced to a year in prison. He died a few weeks later.",
      "The greater puzzle lies elsewhere. Göring was no scholar, but van Meegeren had fooled far better judges. In 1937 Abraham Bredius, who had spent a long life among Dutch paintings, examined another of his pictures and declared it to be Vermeer's masterpiece. It was bought for a museum in Rotterdam at an enormous price, and one critic wrote that the place where it hung was as quiet as a chapel. Show the same picture to people today, and the usual response is [ア]. The cheeks are hollow, the eyelids are heavy, and the whole scene speaks of the 1930s far more clearly than of the seventeenth century. How, they ask, could anyone have taken this for a Vermeer? Yet nobody has repainted it. What has changed is the eyes in front of it.",
      "Van Meegeren bought old canvases, and he mixed his colors with a modern resin and baked them, so that the paint would stand up to any [イ] that a dealer of the time was likely to carry out. But no oven could help him with the faces. A forger looks at the past with the eyes of the present, and what he finds beautiful is what his neighbors find beautiful. That would have given him away, if his judges had not been his neighbors too. {B|Had a visitor in 1938 remarked that these hollow faces belonged to the twentieth century, she would have been asked what made her think so, and she would have found it no easier to answer than most of us find it to hear our own accent; for the taste of one's own day is not noticed as a taste at all, but is taken for the way things look when they are beautiful.}",
      "There was a second trap. Once a forgery had been accepted, it took its place among the true Vermeers, and the next one was compared not only with them but also with it. In this way the [ウ] by which a Vermeer was judged moved, step by step, toward van Meegeren. His later pictures were worse than the one in Rotterdam, and they were accepted all the same. Like a family of liars, they vouched for one another. When one fell, the rest fell with it, and once they had been taken out of Vermeer's company, anyone could see whose children they were.",
      "It is pleasant to feel wiser than the experts of 1937, and it costs us nothing, which ought to make us suspicious. It is not that we have better eyes. What we have, and they did not, is [エ]: the taste of the 1930s is now far enough away from us to look like a taste. The taste of our own day is not. Perhaps in some museum there hangs a picture painted ten years ago by a forger as clever as van Meegeren, and visitors stop in front of it and feel that the old master is speaking directly to them, as he has never done in any other picture. {C|That feeling may be the best evidence they will ever have against it.} Their grandchildren will see at once what is wrong, and will wonder how anyone could have been so blind."],
    gloss: [["forger", "偽物を作る人"], ["hollow", "（頬が）こけた"], ["canvas", "（絵をかく）画布"], ["resin", "樹脂"], ["dealer", "美術商"], ["vouch for", "〜を本物だと請け合う"]],
    pool: ["disbelief", "test", "standard", "distance", "praise", "silence"],
    blanks: [
      { k: "ア", line: "Show the same picture to people today, and the usual response is [ア].", ok: "disbelief",
        yes: "disbelief は「信じられないという気持ち」です。後ろの How, they ask, could anyone have taken this for a Vermeer?（どうしてこれをフェルメールだと思えたのか）が、その中身です。",
        no: {
          test: "test は数えられる名詞なので、a や the なしでは置けません。「反応は検査だ」では、意味も通りません。",
          standard: "standard を「標準的な」という形容詞と読むと形は合いますが、「ふつうの反応は標準的だ」と、同じことのくり返しになります。後ろの問いともつながりません。",
          distance: ["「反応は距離だ」となります。後ろにあるのは、絵から離れる話ではなく、「どうして本物だと思えたのか」という問いです。", "word"],
          praise: "ほめたのは 1937 年の専門家です。今の人は、頬がこけ、まぶたが重く、1930 年代らしく見えると言っています。",
          silence: ["静かだったのは、絵が飾られたころの部屋です。今の人は、後ろで How, they ask と問いを口にしています。", "refer"] } },
      { k: "イ", line: "so that the paint would stand up to any [イ] that a dealer of the time was likely to carry out", ok: "test",
        yes: "carry out a test で「検査をする」、stand up to 〜で「〜に耐える」です。固く焼いた絵の具が、古い絵かどうかを調べる検査に通った、という話です。",
        no: {
          standard: ["「基準」は、carry out（実行する）の目的語になりません。「基準に合う」は meet a standard です。", "word"],
          distance: "「距離を実行する」となり、意味が通りません。",
          praise: "praise は数えられない名詞で、carry out の目的語になりません。絵の具がほめ言葉に耐える、というのも意味が通りません。",
          silence: "「沈黙を実行する」となり、意味が通りません。" } },
      { k: "ウ", line: "In this way the [ウ] by which a Vermeer was judged moved, step by step, toward van Meegeren.", ok: "standard",
        yes: "the standard by which 〜 is judged で「〜を判断する基準」です。偽物が本物の仲間に入り、次の絵がそれとも比べられるので、基準のほうが偽物に近づきます。test も形は入りますが、少しずつ偽物へ動いたのは、検査ではなく、何をフェルメールらしいと見るかです。",
        no: {
          distance: ["「フェルメールの絵を判断する距離」となり、by which とつながりません。後ろの moved, step by step だけを見ると合うように見えます。", "attach"],
          praise: "ほめ言葉は、絵を判断する物差しになりません。前の文は、何と比べて判断したかの話です。",
          silence: "「絵を判断する沈黙」となり、意味が通りません。" } },
      { k: "エ", line: "What we have, and they did not, is [エ]: the taste of the 1930s is now far enough away from us to look like a taste.", ok: "distance",
        yes: "コロンの後ろの far enough away（十分に離れている）が、distance（隔たり）の言いかえです。目がよいのではなく、時代が離れているから見える、という流れです。",
        no: {
          praise: "私たちがほめられているという話は出てきません。コロンの後ろの「離れている」とも合いません。",
          silence: "「私たちには沈黙がある」となり、コロンの後ろの「離れている」とつながりません。" } }],
    qs: [
      { k: "A", kind: "setsumei", q: "下線部 (A) のように言えるのはなぜか。ファン・メーヘレンが初めに問われていた罪の内容を示して、日本語で説明しなさい。", len: [80, 130],
        model: "ファン・メーヘレンは、国の宝であるフェルメールの絵を敵に渡した罪に問われ、死刑になるおそれがあった。その絵が自分の描いた、宝としての値打ちのない偽物だと示せれば、敵に渡したのは国の宝ではないことになり、その罪を免れるから。",
        parts: [
          ["問われていた罪", "国の宝（フェルメールの絵）を、敵の手に渡したこと"],
          ["His only hope と言える重さ", "死刑になるおそれがあった。または、ほかに罪を免れる道がなかった"],
          ["worthless の中身", "本物ではなく、自分が描いた偽物だということ", "idiom"],
          ["罪とのつながり", "偽物なら、国の宝を敵に渡したことにならない。だから、その罪を免れる"]],
        bad: [
          ["絵の値段が安かったと示せば、敵に大きな得をさせたことにならず、罪が軽くなるから。", "worthless を、売った値段の話と取っています。示したいのは、絵が本物のフェルメールではないことです。罪が軽くなるのではなく、「宝を敵に渡した」という罪そのものがなくなります。"],
          ["絵が偽物だと証明することだけが、助かる道だったから。", "英文を言いかえただけです。偽物だとなぜ助かるのかが書かれていません。何の罪に問われていたのかを示すと、つながりが出ます。"]] },
      { k: "B", kind: "wayaku", q: "下線部 (B) を日本語に訳しなさい。",
        model: "もし 1938 年に、絵を見に来た人が、この頬のこけた顔は 20 世紀のものだと言ったとしたら、その人は、なぜそう思うのかと問われただろう。そして、その問いに答えるのは、私たちの多くが自分自身のなまりを聞き取るのと同じくらい難しい、と思っただろう。というのも、自分の生きている時代の好みは、好みだとはまったく気づかれず、美しいときの物の見え方とはそういうものだと思われてしまうからである。",
        parts: [
          ["Had a visitor in 1938 remarked", "if を使わない仮定。「もし（絵を見に来た）人が〜と言ったとしたら」", "order"],
          ["she would have been asked", "実際には起きなかったこと。「問われただろう」", "mood"],
          ["what made her think so", "「何がそう思わせたのか」「なぜそう思うのか」", "natural"],
          ["found it no easier to answer than", "it は to answer を指す形だけの目的語。「〜のと同じくらい、答えるのは難しい（〜より易しくはない）と思っただろう」。「〜ほど易しくはない」とすると、なまりを聞き取るのは易しいことになり、ずれる", "comp"],
          ["most of us find it to hear our own accent", "前と同じ形で、it は to hear 以下。easy を補って読む。「私たちの多くにとって、自分（自身）のなまりを聞き取るのが」", "ellip"],
          ["the taste of one's own day", "「自分の（生きている）時代の好み（趣味、美意識）」。taste を「味」としない", "word"],
          ["is not noticed as a taste at all, but is taken for", "「好みだとはまったく気づかれず、〜だと思い込まれる」。not A but B", "neg"],
          ["the way things look when they are beautiful", "they は things。「物が美しいときの見え方」「美しい物とはこう見えるものだということ」", "refer"]],
        bad: [
          ["1938 年に、来館者はこの頬のこけた顔が 20 世紀のものだと言っていて、なぜそう思うのかと尋ねられ、…", "Had が前に出た形を、過去の事実と読んでいます。後ろに would have been asked があるので、「もし言ったとしたら」という仮定です。事実なら、この文章の「だれも時代の好みに気づかない」という話と逆になります。"],
          ["…自分の一日の味は、まったく味として気づかれないが、美しいときに物が見える道と受け取られるからだ。", "one's own day は「自分の時代」、taste は「好み」、the way things look は「物の見え方」です。どれも、やさしい単語の別の意味を選びます。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) はどういうことか。That feeling の内容と、そう言える理由がわかるように、日本語で説明しなさい。", len: [110, 180],
        model: "昔の巨匠が、ほかの絵とは違って、自分に直接語りかけてくるという感動。偽物を作る人は、自分の時代の好みを絵に入れてしまうが、同じ時代の人は、それを時代の好みとは気づかず、ただ美しいと感じる。だから、その絵だけに強くひかれるのは、昔の絵ではなく、いまの時代に描かれた偽物だからかもしれないということ。",
        parts: [
          ["That feeling の内容", "昔の巨匠が自分に直接語りかけてくる、という気持ち。ほかの絵では感じない", "refer"],
          ["偽物に入るもの", "偽物を作る人は、自分の時代の好みを、知らずに絵に入れてしまう"],
          ["見る人が気づかないこと", "同じ時代の人は、それを時代の好みだと気づかず、美しさだと思ってしまう", "neg"],
          ["against のつながり", "だから、特別にひかれることは、いまの時代に描かれた偽物だと疑う理由になる（本物の証拠にはならない）", "idiom"]],
        bad: [
          ["絵が直接語りかけてくると感じるのは、それが巨匠の描いたすぐれた絵だという、何よりの証拠だということ。", "against（〜に不利な）を落とし、向きが逆になっています。1937 年の専門家が感動した絵も、偽物でした。"],
          ["人の気持ちは当てにならないので、絵が本物かどうかは、科学の検査で決めるべきだということ。", "この段落に、検査をすすめる話はありません。気持ち一般ではなく、「この絵だけが直接語りかけてくる」という気持ちが、なぜ疑う理由になるのかを、時代の好みと結び付けて書きます。"]] }] }
);

EIGO.waei.push(
  { id: "k-uwasa", title: "本人だけが知らない", topic: "和文英訳", lv: 3, min: 18, syn: ["強調・限定", "一般論の人", "主語なし", "文末のぼかし", "慣用句・比喩"],
    ja: "うわさは、だれが言い出したのかもわからないまま広まっていく。確かめもせずに人に話してしまうのは、悪意からというより、相手を驚かせたいからなのだろう。そうして町じゅうに知れわたっても、うわさをされている本人の耳にだけは、いつまでたっても届かない。",
    sv: { q: "3 文目の「うわさをされている本人の耳にだけは、…届かない」を英文にします。動詞の後ろに目的語の it（うわさ）を置くとき、主語と動詞の組として正しいのはどれですか。", opts: [
      { sv: ["the person being talked about", "never hears"], ok: 1, why: "本人は、話される側です。talk about の目的語が前に出た受け身なので、being talked about と about まで残します。「耳に届かない」は「聞かない、知らない」と考えます。" },
      { sv: ["the person talking about it", "never hears"], k: "imi", c: "esubj", why: "talking だと、うわさをしている側の人になります。その人は、もううわさを知っています。" },
      { sv: ["the rumor", "is never heard"], k: "bunpo", why: "受け身なので、後ろに目的語の it を置けません。The rumor is never heard by the person it is about. なら、正しい英文です。" },
      { sv: ["the person’s ears", "never reach"], k: "imi", c: "esubj", why: "「耳のほうが、うわさの所まで届かない」という意味になります。届くのはうわさです。The rumor never reaches the person’s ears. なら、正しい英文です。" } ] },
    iikae: [
      { q: "「悪意からというより、相手を驚かせたいから」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "大きなわけは、悪意よりも、驚かせたい気持ちのほうだ", ok: 1, why: "「A というより B」は、B のほうに重みを置く言い方です。not so much out of malice as out of a wish to 〜 や、not because 〜 but because … と書けます。" },
        { t: "悪意があるうえに、相手を驚かせたい気持ちもある", k: "imi", why: "not only A but also B の意味です。悪意があることを、はっきり認めてしまいます。" },
        { t: "相手を驚かせたい気持ちよりも、悪意のほうが大きい", k: "imi", why: "向きが逆です。「〜というより」の後ろに来るほうが、言いたいことです。" },
        { t: "悪意のある人は、相手を驚かせることのほうを好む", k: "imi", why: "「悪意」を人の種類と読んでいます。悪意と、驚かせたい気持ちは、どちらも、つい話してしまうわけです。" } ] },
      { q: "「町じゅうに知れわたっても、…本人の耳にだけは、いつまでたっても届かない」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "町の人がみな知っているのに、本人だけは、ずっと知らないままだ", ok: 1, why: "「耳に届く」は「聞いて知る」ことです。the only person who never hears it や、everyone except the person … と書けます。" },
        { t: "町の人がみな話しているので、本人は聞こえないふりをする", k: "imi", why: "pretend not to hear の意味です。本人は、うわさがあることを知りません。" },
        { t: "町の人は知らないのに、本人だけが、ずっと前から知っている", k: "imi", why: "知っている人と知らない人が、逆になっています。" },
        { t: "町は広いので、本人の所に届くまでに長い時間がかかる", k: "imi", why: "it takes a long time to reach 〜 の意味です。「いつまでたっても」は、待っても届かないということです。「だけは」も消えています。" } ] } ],
    err: { lines: [
      { t: "Rumors spread without anyone knowing who started them.", why: "without の後ろに、knowing の主語として anyone を置いた形です。who started them は、だれが始めたかをたずねる節で、who が主語なので、語順は変わりません。" },
      { t: "When people repeat a story without even checking whether it is true,", why: "without の後ろは checking と〜ing にします。「確かめもせずに」の「も」を even で表しています。" },
      { t: "they probably do so less out of malice than out of a wish to surprise others.", why: "do so は、前の行の「確かめずに話す」を受けています。less A than B は「A というより B」で、A と B が、どちらも out of 〜（〜の気持ちから）でそろっています。" },
      { t: "Even the whole town has heard the story,", bad: 1, k: "bunpo", fix: "even は副詞なので、それだけでは 2 つの文をつなげません。even after、even when、even though のように、接続詞と組にします。although でもつなげます。5 行目の初めに but を足しても文はつながりますが、Even the whole town が「町全体でさえ」となり、「知れわたっても」の意味が出ません。", right: "Even after the whole town has heard the story," },
      { t: "it never reaches the ears of the one person it is about.", why: "it は、2 つとも the story です。the one person it is about は「その話の当人ただ 1 人」で、「だけは」の気持ちも出ます。reach the ears of 〜 は「〜の耳に届く」です。" } ] },
    models: [
      ["英訳例 1", "Rumors spread without anyone knowing who started them. When people pass on a story without even checking whether it is true, they probably do so not so much out of malice as out of a wish to surprise the listener. And even when the whole town knows about it, the person being talked about is the only one who never hears it."],
      ["英訳例 2", "A rumor gets around even though nobody knows who first started it. We tell it to others without making sure that it is true, probably not because we mean any harm, but because we want to see how surprised they are. In this way it comes to be known all over town, and yet it never reaches the ears of the very person it is about."]],
    parts: [
      ["うわさは…広まっていく", "いつものことなので現在形。Rumors spread、A rumor gets around、… is passed from one person to another など", "etense", "bunpo"],
      ["だれが言い出したのかもわからないまま", "「だれが始めたかを、だれも知らずに」。without anyone knowing who started them、though nobody knows who started it。who の後ろに did を入れない", "iidashi", "bunpo"],
      ["確かめもせずに人に話してしまう", "話すのは「人」。people か we を主語にする。without checking whether it is true。without の後ろは〜ing", "esubj", "imi"],
      ["悪意からというより、相手を驚かせたいからなのだろう", "後ろのほうに重みを置く。not so much A as B、not A but B、less A than B、more because B than because A など。「なのだろう」は probably、perhaps、I suppose で出す", "toiuyori", "imi"],
      ["町じゅうに知れわたっても", "even when、even after、even though、and yet など、文をつなぐ語を使う。even だけではつなげない", "temo", "bunpo"],
      ["うわさをされている本人", "話される側の人。the person being talked about、the person the rumor is about。about を落とさない", "honnin", "bunpo"],
      ["耳にだけは、いつまでたっても届かない", "「本人だけは、ずっと知らない」。the only person who never hears it、never reaches the ears of 〜、everyone except 〜。「だけ」を落とさない", "dakeha", "imi"] ] }
);
