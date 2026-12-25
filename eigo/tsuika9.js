/* 二次の追加 3 題（和文英訳 3 題）。日本語の文、設問、英訳例はすべて自作。
   形は waei.js の先頭の説明と同じ。語法の確かめは review/eigo-tsuika9.md。
   読む順：waei.js と keikou.js より後、page.js・kaku.js より前に読む */
EIGO.waei.push(
  { id: "k-nioi", title: "わが家のにおい", topic: "和文英訳", lv: 2, min: 14, syn: ["主語なし", "一般論の人", "強調・限定", "長い連体修飾"],
    ja: "どの家にも、その家だけのにおいがあるものだ。ところが、自分の家のにおいは、住んでいる者にはわからない。十日ほど留守にして帰ってきた夜、玄関の戸を開けると、古い本のようなにおいがした。入る家をまちがえたのかと思い、つい表札を確かめた。",
    sv: { q: "3 文目の「古い本のようなにおいがした」を英文にします。動詞のすぐ後ろに like old books を置くとき、主語と動詞の組として、文法も意味も正しいのはどれですか。", opts: [
      { sv: ["the house", "smelled"], ok: 1, why: "和文に主語はありませんが、においを出しているのは「家」です。物を主語にした smell は「〜のにおいがする」で、後ろに like 〜、of 〜 や形容詞を置きます。There was a smell like old books. や I noticed a smell like old books. でも正しい英文です。" },
      { sv: ["I", "smelled"], k: "imi", c: "esubj", why: "「私の体が、古い本のようなにおいを出していた」という意味になります。I を主語にするなら、I smelled something like old books. のように、かいだ物を目的語に置きます。" },
      { sv: ["my nose", "smelled"], k: "imi", c: "esubj", why: "後ろに like 〜 があるので、「私の鼻が、古い本のようなにおいを出していた」という意味になります。" },
      { sv: ["the house", "was smelled"], k: "bunpo", why: "「〜のにおいがする」の smell は、目的語を取らないので、受け身にできません。was を取って smelled とします。" } ] },
    iikae: [
      { q: "「どの家にも、その家だけのにおいがあるものだ」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "ふつう、どの家にも、ほかの家とはちがうにおいがある", ok: 1, why: "この「ものだ」は、世の中ではふつうそうだ、と言う形です。Every house has a smell of its own. と現在形で書けます。" },
        { t: "昔は、どの家にも、その家らしいにおいがあった", k: "imi", why: "used to have の意味です。昔をなつかしむ「ものだ」は、「よく泳いだものだ」のように、「た」の後ろに付きます。ここは「ある」なので、今の話です。" },
        { t: "どの家も、その家らしいにおいを持つべきだ", k: "imi", why: "should have の意味です。「人の話は聞くものだ」のように、するべきことを言う「ものだ」と取り違えています。においは、心がけて持つものではありません。" },
        { t: "においがあるのは、その家だけで、ほかの家にはない", k: "imi", why: "「だけ」のかかる所が違います。「どの家にも」とあるので、においはすべての家にあります。" } ] },
      { q: "「自分の家のにおいは、住んでいる者にはわからない」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "その家で暮らす人は、自分の家のにおいに気づかない", ok: 1, why: "「わからない」は、ここでは「感じ取れない」です。do not notice it や cannot smell it themselves と書けます。do not understand（理解しない）は合いません。" },
        { t: "その家で暮らす人は、どんなにおいも感じることができない", k: "imi", why: "cannot smell anything の意味です。わからないのは、自分の家のにおいだけです。" },
        { t: "その家で暮らしていない人は、その家のにおいに気づかない", k: "imi", why: "人が入れかわっています。気づかないのは、住んでいる人のほうです。" },
        { t: "その家で暮らす人は、においがついたわけを知らない", k: "imi", why: "don’t know why の意味です。わけを知っているかどうかは、和文に書かれていません。" } ] } ],
    err: { lines: [
      { t: "Every house has a smell of its own, but the people who live there do not notice it.", why: "every の後ろは単数なので has です。of its own は「それだけの」で、その家だけのものだと言っています。" },
      { t: "One night, I came home after being away during about ten days.", bad: 1, k: "goho", fix: "「十日ほど」と長さを言うときは for です。during の後ろには、during the summer や during my trip のように、いつの間のことかを示す語が来ます。", right: "One night, I came home after being away for about ten days." },
      { t: "When I opened the front door, the house smelled like old books.", why: "においを出しているのは家なので、主語は the house です。smell は受け身にせずに使います。" },
      { t: "I thought that I might have come to the wrong house,", why: "wrong は「まちがったほうの」です。「まちがえたのか」と疑っているだけなので might を使い、来たのは思うより前なので have come としています。" },
      { t: "and before I knew it, I was checking the name on the door.", why: "before I knew it は「気がつくともう」で、「つい」に当たります。表札は、戸に付いた名前と考えて書いています。" } ] },
    models: [
      ["英訳例 1", "Every house has a smell of its own, but the people who live there do not notice it. One night, when I came home after being away for about ten days and opened the front door, the house smelled like old books. Wondering if I had come to the wrong house, I found myself checking the name on the door."],
      ["英訳例 2", "Homes tend to have their own particular smell. However, we are never aware of the smell of the place where we live. When I opened my front door one night after about ten days away, there was a smell like that of old books. Had I come to someone else’s house? I couldn’t help looking at the nameplate to make sure."]],
    parts: [
      ["どの家にも、その家だけのにおいがあるものだ", "「ふつうそうだ」という「ものだ」。現在形で書く。Every house has a smell of its own、Each home has its own smell、Homes tend to have 〜 など。used to や should にしない。「ものだ」に当たる語は、なくてもよい", "etense", "bunpo"],
      ["自分の家のにおいは、住んでいる者にはわからない", "「気づかない」。do not notice it、cannot smell it、are not aware of it。どの家にも言えることなので、主語は the people who live there や we、you など", "wakaranai", "imi"],
      ["十日ほど留守にして帰ってきた夜", "長さは for で表す。after being away for about ten days、after about ten days away、after an absence of about ten days など。1 度だけの話なので、過去形にする", "rusu", "goho"],
      ["古い本のようなにおいがした", "主語を決める。the house smelled like old books、it smelled of old books、there was a smell like 〜、I noticed a smell like 〜。I smelled like 〜 は、自分がにおう意味になる", "esubj", "imi"],
      ["入る家をまちがえたのかと思い", "「ちがう家に来たのかと思って」。thought I had come to the wrong house、wondered if I was in someone else’s house など", "machigae", "imi"],
      ["つい", "「考えるより先に」。without thinking、before I knew it、couldn’t help 〜ing、found myself 〜ing など", "tsui", "imi"],
      ["表札を確かめた", "語を知らなければ、「戸の名前を見た」と考える。checked the name on the door、looked at the nameplate など。by the door や on the gate でもよい", "hyosatsu", "imi"] ] },

  { id: "k-annai", title: "教えてしまった道", topic: "和文英訳", lv: 3, min: 18, syn: ["主語なし", "文末のぼかし", "時制・仮定"],
    ja: "道をたずねられ、自信たっぷりに教えてしまってから、まちがいに気づくことがある。追いかけようにも、相手の姿はもう見えない。あの人は私の言葉を信じて、今もちがう方角へ歩いているのではないか。わからないと正直に言えばよかったと、その日は一日、悔やむことになる。",
    sv: { q: "1 文目の「道をたずねられ」を英文にします。動詞の後ろに for directions（道を教えてほしいと）を置くとき、主語と動詞の組として正しいのはどれですか。", opts: [
      { sv: ["I", "am asked"], ok: 1, why: "ask＋人＋for 〜 は「人に〜を求める」です。求められた「私」を主語にして、受け身にします。Someone asks me for directions. と、たずねる人を主語にしても正しい英文です。" },
      { sv: ["I", "ask"], k: "imi", c: "esubj", why: "「私が、だれかに道をたずねる」という意味になり、たずねる人と教える人が入れかわります。" },
      { sv: ["a stranger", "is asked"], k: "imi", c: "esubj", why: "「見知らぬ人が、道をたずねられる」という意味になります。その人は、たずねる側です。A stranger asks me for directions. なら正しい英文です。" },
      { sv: ["the way", "is asked"], k: "bunpo", c: "esubj", why: "ask 〜 for directions の「〜」に来るのは人です。受け身の主語も人になります。「道を」につられて、道を主語にした形です。" } ] },
    iikae: [
      { q: "「自信たっぷりに教えてしまってから、まちがいに気づく」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "自信を持って教え終えた後で、まちがいだとわかる", ok: 1, why: "この「てしまう」は、したことを元に戻せない気持ちを表します。英語にそのまま当たる語はないので、only after 〜（〜した後になって初めて）や too late（もう遅い）などで出します。" },
        { t: "自信を持って教え始めるが、最後まで言わないうちに、まちがいだとわかる", k: "imi", why: "before I finish の意味です。それなら、その場で言い直せます。「教えてしまってから」なので、教え終わっています。" },
        { t: "まちがいだと知っているのに、自信があるふりをして教える", k: "imi", why: "うそを教えた話になります。まちがいに気づくのは、教えた後です。" },
        { t: "教えた道が正しかったのに、まちがいだったと思いこむ", k: "imi", why: "「気づく」は、本当のことがわかるという意味です。教えた道は、本当にまちがっていました。" } ] },
      { q: "「追いかけようにも、相手の姿はもう見えない」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "追いかけたくても、相手がもう見えないので、追いかけられない", ok: 1, why: "「〜ようにも」は、「〜したくても、できない」と続く言い方です。I would run after them, but … や、I want to go after them, but … と書けます。" },
        { t: "追いかけたのに、途中で相手を見失ってしまった", k: "imi", why: "I ran after them, but … の意味です。「追いかけようにも」では、まだ追いかけていません。" },
        { t: "追いかける気はないので、相手が見えなくなるのを待つ", k: "imi", why: "気持ちが逆です。まちがいを伝えたいので、追いかけたいのです。" },
        { t: "追いかけてくる相手の姿が、もう見えなくなった", k: "imi", why: "追いかける人が入れかわっています。追いかけたいのは「私」です。" } ] } ],
    err: { lines: [
      { t: "Sometimes, when I am asked for directions, I answer with great confidence,", why: "「〜することがある」を sometimes で表しています。時々くり返すことなので現在形です。" },
      { t: "and only after the person has gone do I realize that I was wrong.", why: "only after 〜 が前に出ると、後ろは do I realize と疑問文の語順になります。「〜した後になって初めて」で、「てしまってから」の気持ちが出ます。" },
      { t: "I would run after them, but they are already out of sight.", why: "I would 〜, but … は「〜したいところだが、…」です。them と they は、前の行の the person を受けています。1 人でも、男女を決めずに they で受けられます。" },
      { t: "Perhaps they are still walking to the wrong direction, believing what I said.", bad: 1, k: "goho", fix: "「〜の方角へ」と言うとき、direction の前に置くのは in です。「〜へ」につられて to にしがちです。", right: "Perhaps they are still walking in the wrong direction, believing what I said." },
      { t: "I spend the rest of the day wishing I had simply admitted that I did not know.", why: "spend＋時間＋〜ing で「〜して時間を過ごす」です。過去のことを、そうすればよかったと願うので、had admitted としています。" } ] },
    models: [
      ["英訳例 1", "Sometimes, when someone asks me for directions, I tell them the way with complete confidence, and only later do I realize that I made a mistake. I would run after them, but they are already out of sight. I am afraid that they believed me and are still walking in the wrong direction. I spend the whole day regretting that I was not honest enough to say, “I don’t know.”"],
      ["英訳例 2", "There are times when I confidently tell a stranger the way and then realize, too late, that I was wrong. I want to go after them, but they are nowhere to be seen. Perhaps they took my word for it and are still going the wrong way. “I should have been honest and told them I didn’t know,” I keep saying to myself for the rest of the day."]],
    parts: [
      ["道をたずねられ", "たずねるのは相手、教えるのは「私」。I am asked for directions、someone asks me the way など。だれの動作かを、文ごとに決める", "esubj", "imi"],
      ["自信たっぷりに", "confidently、with great confidence、as if I knew the way perfectly など。I am sure that my directions are right と文にしてもよい", "jishin", "imi"],
      ["教えてしまってから、まちがいに気づくことがある", "「もう直せない」という気持ちを出す。only after 〜、only later、too late など。過去の 1 度の話ではないので、sometimes や there are times when と現在形で書く", "teshimau", "imi"],
      ["追いかけようにも、相手の姿はもう見えない", "「追いかけたくても、できない」。I would run after them, but 〜、I want to go after them, but 〜、even if I want to 〜, I can’t because 〜、it is too late to go after them because 〜 など。out of sight、nowhere to be seen、gone", "younimo", "imi"],
      ["私の言葉を信じて", "believing what I said、trusting me、because they believed me。take my word for it（言われたとおりに信じる）でもよい", "shinjite", "imi"],
      ["今もちがう方角へ歩いているのではないか", "「たぶん歩いている」という心配。perhaps、may、I am afraid that 〜、I worry that 〜 など。direction には in を使い、way なら go the wrong way と前置詞なしで書く", "hogaku", "goho"],
      ["わからないと正直に言えばよかった", "しなかったことを悔やむ形。I should have said 〜、I wish I had said 〜、I regret not saying 〜 など", "etense", "bunpo"],
      ["その日は一日、悔やむことになる", "all day long、for the rest of the day、the whole day など。「ことになる」に当たる語は、なくてもよい", "kuyamu", "imi"] ] },

  { id: "k-shimekiri", title: "いつでもよい仕事", topic: "和文英訳", lv: 3, min: 16, syn: ["長い連体修飾", "抽象名詞", "時制・仮定", "強調・限定", "文末のぼかし"],
    ja: "締め切りさえなければ、どんなによい仕事ができるだろうと思うことがある。しかし、いつでもよいと言われて引き受けた仕事が、仕上がったためしはない。自由を奪っているように見えるものが、かえって私たちを前へ進ませてくれているのかもしれない。",
    sv: { q: "3 文目の「自由を奪っているように見えるものが、…私たちを前へ進ませてくれている」を英文にします。動詞の後ろに us moving forward を置くとき、主語と動詞の組として正しいのはどれですか。", opts: [
      { sv: ["what seems to take away our freedom", "keeps"], ok: 1, why: "「〜もの」を what で書き、そのかたまり全体を主語にします。keep＋人＋〜ing は「人に〜し続けさせる」です。The things that seem to take away our freedom keep … でも正しい英文です。" },
      { sv: ["our freedom", "keeps"], k: "imi", c: "esubj", why: "「自由が、私たちを進ませている」という意味で、言いたいことが逆になります。進ませているのは、自由を奪っているように見えるもののほうです。" },
      { sv: ["it seems to take away our freedom", "keeps"], k: "bunpo", why: "it seems … だけで 1 つの文になり、後ろの keeps の主語がなくなります。文を「〜もの」という名詞に変えるには、it でなく what を使います。" },
      { sv: ["what seems to take away our freedom", "is kept"], k: "bunpo", why: "受け身にすると、「〜ものが、保たれている」となり、後ろの us の置き場がなくなります。us を進ませている側が主語なので、keeps とします。" } ] },
    iikae: [
      { q: "「いつでもよいと言われて引き受けた仕事が、仕上がったためしはない」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "急がないと言われて受けた仕事を、終わらせたことは一度もない", ok: 1, why: "「ためし」は、これまでにあった例のことです。「いつでもよい」は「いつ終わってもよい」と考えます。I have never once finished … と書けます。" },
        { t: "急がないと言われて受けた仕事を、ためしに仕上げてみたことはない", k: "imi", why: "「ためし」を「試し」と読んでいます。ここでは「例」という意味で、試すかどうかの話ではありません。" },
        { t: "急がないと言われて受けた仕事でも、終わらなかったことは一度もない", k: "imi", why: "向きが逆です。「終わらなかったことはない」は、必ず終わらせたという意味です。" },
        { t: "急がないと言われて受けた仕事は、終わるまでに長い時間がかかる", k: "imi", why: "take a long time to finish の意味です。時間はかかっても、終わることになります。" } ] },
      { q: "「自由を奪っているように見えるものが、かえって私たちを前へ進ませてくれている」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "私たちをしばると思えるもののおかげで、実は先へ進めている", ok: 1, why: "「かえって」は、予想と逆になることを表します。じゃまになりそうなものが、助けになっているのです。actually や in fact で出せます。" },
        { t: "私たちをしばるものは、やはり、先へ進むじゃまになっている", k: "imi", why: "予想どおりの話になり、「かえって」が落ちています。「進ませてくれている」とも逆です。" },
        { t: "自由になれたと思えるときに、実はいちばん先へ進めている", k: "imi", why: "「奪っている」を落としています。進ませているのは、自由ではありません。" },
        { t: "私たちをしばるものから逃げるために、先へ進もうとしている", k: "imi", why: "run away from 〜 の意味です。しばるものは、逃げる相手ではなく、進ませてくれるものとして書かれています。" } ] } ],
    err: { lines: [
      { t: "I sometimes think about how much better would my work be", bad: 1, k: "bunpo", fix: "how 〜 のかたまりが about の後ろに入り、文の一部になっています。このときは、疑問文の語順にせず、主語、動詞の順に並べます。", right: "I sometimes think about how much better my work would be" },
      { t: "if there were no deadlines to meet.", why: "締め切りは実際にはあるので、事実と違う仮定として were にしています。meet a deadline は「締め切りに間に合わせる」です。" },
      { t: "And yet I have never once finished a job", why: "今までの経験の話なので現在完了です。never once は「ただの一度も〜ない」です。" },
      { t: "that I took on after being told that there was no hurry.", why: "that が受ける a job は took on（引き受けた）の目的語です。「私」は言われた側なので、being told と受け身にしています。" },
      { t: "The very things that seem to limit our freedom may actually be helping us to move forward.", why: "The very things から freedom までが主語です。things が複数なので、seem に s は付きません。very は「まさにその」で、actually とともに「かえって」の気持ちを出しています。" } ] },
    models: [
      ["英訳例 1", "I sometimes think about how much better my work would be if only there were no deadlines. And yet I have never once finished a job that I took on after being told, “Any time will do.” What seems to take away our freedom may actually be what keeps us moving forward."],
      ["英訳例 2", "“Without deadlines, I could do such wonderful work,” I tell myself from time to time. But of all the jobs I have accepted because I was told there was no hurry, I have not finished a single one. Perhaps the very things that appear to limit our freedom are, in fact, helping us to move forward."]],
    parts: [
      ["締め切りさえなければ", "実際にはあるので、事実と違う仮定にする。if there were no deadlines、if it were not for deadlines、without deadlines など。「さえ」は if only で出すか、仮定の形で伝われば、足さなくてもよい", "etense", "bunpo"],
      ["どんなによい仕事ができるだろうと思うことがある", "how much better my work would be、what good work I could do など。think の後ろでは、主語、動詞の順にする。「ことがある」は sometimes や from time to time", "donnani", "bunpo"],
      ["いつでもよいと言われて引き受けた仕事", "「急がない」と考える。a job that I took on after being told there was no hurry、a job I agreed to do because I could finish it any time など。長ければ、文を分けてもよい", "itsudemo", "bunpo"],
      ["仕上がったためしはない", "「一度も終わらせたことがない」。have never once finished、have not finished a single one、no job 〜 has ever been finished など、今までのこととして現在完了で書く", "tameshi", "imi"],
      ["自由を奪っているように見えるもの", "かたまり全体を主語にする。what seems to take away our freedom、the things that appear to limit our freedom など。things を使うなら、動詞も複数に合わせる", "esubj", "imi"],
      ["かえって私たちを前へ進ませてくれている", "「かえって」は actually、in fact、the very things that 〜 など。keep us moving、help us (to) move forward、make us move forward。make の後ろに to は付けない", "kaette", "goho"],
      ["のかもしれない", "言い切らない。may、might、perhaps など", "kamo", "imi"] ] }
);
