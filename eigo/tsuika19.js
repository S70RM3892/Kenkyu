/* 二次の追加：下線部和訳 1 題（juunin。関係詞が鍵）と、和文英訳 1 題（k-kata。準動詞が鍵）。英文、日本語の文、設問、訳例はすべて自作。
   形は wayaku.js と waei.js の先頭の説明と同じ。語法の確かめは review/eigo-tsuika19.md。
   読む順：wayaku.js、waei.js、tsuika4.js より後、page.js・kaku.js より前に読む。
   [1]〜[4] は段落の番号（和訳の題は、画面では段落が 1 つに続いて出るため） */
EIGO.wayaku.push(
  { id: "juunin", title: "会ったことのない前の住人", topic: "住まいと人", lv: 3, min: 18, syn: ["関係詞", "前置詞+関係詞", "関係詞の重なり", "省略", "挿入", "並列", "語義・比喩"],
    pre: "[1] When I moved into my flat, I put the letters that came for Mr. Finch in a drawer, thinking that he would soon call for them. He had lived there before me, and he had left no address; that was all the landlord could tell me. He never called. The letters went on coming. I never opened one, and I never needed to, for the outsides of envelopes are great talkers. “Your Library Book Is Late!” said one. “It's Time to See Your Dentist,” said another, and, from the same dentist six months later, “We Miss You.” A society for the protection of owls wrote every spring.\n[2] By the end of my second year the drawer was full, and I could have passed an examination in Mr. Finch. He had wide feet. He had turned forty in March. He had once, for a month or two, meant to learn the accordion. When a friend asked why I did not simply throw the whole lot away, I was shocked. One does not do that to a person one knows.\n[3]",
    u: "A person who moves away takes with him whatever he thinks worth carrying, but what he leaves behind, without knowing it, is somebody made entirely of paper, to whom shops and dentists who have not heard the news go on writing as if he were still at home, and about whom the stranger who picks up the envelopes may come to know things that friends he has had for years have never thought to ask him.",
    post: "I would not know Mr. Finch if he sat down beside me on the bus.\n[4] Last spring it was my turn to move. I gave the landlord my new address, meant to write to everybody else, and forgot. Yesterday a thick envelope arrived. In it were eleven letters for me, and on top of them lay a card in a hand that I had never seen. “Have a happy birthday on Thursday,” it said. “I hope the tooth is better. By the way, who is Mr. Finch? The owls have written again.”",
    gloss: [["flat", "（アパートなどの）部屋"], ["call for 〜", "〜を取りに立ち寄る（後の He never called. も「立ち寄る」で、「電話する」ではない）"], ["landlord", "家主"], ["envelope", "封筒"], ["society", "（ここでは）会、団体"], ["owl", "フクロウ"], ["accordion", "アコーディオン"], ["the whole lot", "全部"], ["dentist", "歯医者"], ["hand", "（ここでは）筆跡"]],
    marks: [["主語", "A person who moves away"], ["動詞", "takes"], ["主語", "what he leaves behind"], ["動詞", "is"]],
    bone: { q: "but の後ろで、文の中心になる主語と動詞はどれですか。", opts: [
      { sv: ["what he leaves behind", "is"], ok: 1, why: "what he leaves behind（後に残していくもの）が、1 つの名詞の働きをする主語です。コンマではさまれた without knowing it を外すと、すぐ後ろに is が見えます。" },
      { sv: ["he", "leaves"], c: "subj", why: "what で始まるまとまりの中の、主語と動詞です。ここを文の中心にすると、後ろの is の主語がなくなります。" },
      { sv: ["shops and dentists", "go on"], c: "attach", why: "to whom で始まる説明の中の、主語と動詞です。somebody made entirely of paper がどんな人かを言っています。" },
      { sv: ["the stranger", "may come"], c: "coord", why: "and の後ろにありますが、about whom で始まる説明の中です。and が結ぶのは、to whom … と about whom … の 2 つの説明です。" } ] },
    link: { name: "かかり先", q: "have never thought の主語はどれですか。文の中の語から選んでください。", opts: [
      { en: "friends", ok: 1, why: "friends の後ろの he has had for years は、関係代名詞が省かれた説明です。ここを [ ] に入れて外すと、friends have never thought to ask him が残ります。" },
      { en: "he", c: "attach", why: "he は has had の主語です。he has had for years までで、friends の説明が終わります。he の動詞なら、have ではなく has になります。" },
      { en: "things", c: "order", why: "things は、後ろの that を通して ask の「何を」に入ります。考えるのは人なので、「物事が考えた」とは言えません。" },
      { en: "the stranger", c: "subj", why: "the stranger の動詞は may come です。the stranger は単数なので、have とも合いません。" } ] },
    mean: { name: "語義", q: "somebody made entirely of paper は、ここでは何のことですか。", opts: [
      { t: "届き続ける手紙の上にだけ残っている、前の住人の姿", ok: 1, why: "後ろに、この「だれか」に店や歯医者が手紙を書き続けるとあります。本人はもういないのに、手紙の上では、まだそこに住んでいることになっています。" },
      { t: "前の住人が、部屋に忘れていった紙の人形", c: "idiom", why: "文字どおりに取った読みです。店や歯医者が、人形に手紙を書くことはありません。" },
      { t: "前の住人が、自分のことを書いて残した紙", c: "refer", why: "書いたのは、本人ではなく、店や歯医者です。本人は、残していくことに気づいてもいません（without knowing it）。" },
      { t: "前の住人の後に入り、封筒を拾う新しい住人", c: "refer", why: "封筒を拾う人は the stranger で、別に出てきます。この「だれか」は、店や歯医者が手紙を書き続ける相手です。" } ] },
    slip: { lines: [
      { t: "よそへ移っていく人は、持っていく値打ちがあると思う物は何でも持っていくが、", c: "voc", why: "takes の「何を」が、whatever で始まるまとまりです。he thinks は、whatever … worth carrying の間に入っています。" },
      { t: "自分では気づかずに後に残していくのは、全身が紙でできた、一人の人間なのである。", c: "subj", why: "what he leaves behind が主語、is が動詞です。without knowing it を「自分では気づかずに」と出しています。" },
      { t: "引っ越したことを聞いていない店や歯医者は、本人がまだ家にいるかのように、その紙の人に手紙を書き続ける。", c: "word", why: "the news は「ニュース番組」ではなく、引っ越したという知らせです。to whom は go on writing につながり、「その紙の人に」と出しています。as if の後ろの he は、引っ越した本人です。" },
      { t: "そして、封筒を拾い上げる見ず知らずの人について、その紙の人は、いろいろなことを知るようになるかもしれないが、", bad: 1, c: "attach", fix: "知る人と、知られる人が逆です。about whom の whom は somebody made entirely of paper なので、もとに戻すと the stranger may come to know things about him（見ず知らずの人が、その紙の人について知るようになる）です。", right: "そして、封筒を拾い上げる見ず知らずの人が、その紙の人について、いろいろなことを知るようになるかもしれないが、" },
      { t: "それは、長年の友人たちが、本人にたずねてみようと思ったこともないようなことなのである。", c: "ellip", why: "friends he has had for years は、「彼が何年も持っている友人」、つまり「長年の友人」です。things の後ろの説明を、別の文に分けて訳しています。" } ] },
    model: "よそへ移っていく人は、持っていく値打ちがあると思う物は何でも持っていくが、自分では気づかずに、全身が紙でできた一人の人間を後に残していく。引っ越したという知らせを聞いていない店や歯医者は、本人がまだ家にいるかのように、その紙の人に宛てて手紙を書き続ける。そして、封筒を拾い上げる見ず知らずの人が、その紙の人について、長年の友人たちでさえ本人にたずねようと思ったこともないようなことを、知るようになるかもしれないのである。",
    parts: [
      ["A person who moves away takes with him whatever he thinks worth carrying", "「引っ越していく人は、持っていく値打ちがあると思う物は何でも持っていく」。whatever は takes の「何を」。「たとえ何を持っていっても」としない", "voc"],
      ["what he leaves behind … is somebody", "「彼が後に残していくのは、〜な人（だれか）である」。「〜な人を後に残していく」と、動詞にして訳してもよい。what を「何」と訳さない", "subj"],
      ["without knowing it", "「自分では気づかずに」「それと知らずに」。it は、だれかを後に残していくこと", "refer"],
      ["somebody made entirely of paper", "「全身が紙でできた人（だれか）」。「紙の上だけの人」と、意味を出して訳してもよい。「紙を作った人」ではない", "idiom"],
      ["shops and dentists who have not heard the news", "「（引っ越したという）知らせを聞いていない店や歯医者」。「そのことをまだ知らない」でもよい。「ニュースを聞いていない」だけでは足りない", "word"],
      ["to whom … go on writing as if he were still at home", "「本人がまだ家にいる（住んでいる）かのように、その紙の人に手紙を書き続ける」。実際には、もう住んでいない。to whom は、手紙の宛先が伝わればよく、どちらも「その人」としてもよい", "mood"],
      ["about whom the stranger who picks up the envelopes may come to know things", "「封筒を拾い上げる見ず知らずの人が、その紙の人について、いろいろなことを知るようになるかもしれない」。知るのは the stranger、知られるのは紙の人（手紙の上の本人）。「その人について」でもよい", "attach"],
      ["friends he has had for years", "「本人の長年の友人たち」「何年も前から付き合っている友人たち」。friends の後ろに関係代名詞が省かれている。「たずねようと思ったこともない」のは、この友人たち", "ellip"],
      ["things that … have never thought to ask him", "「（友人たちが）本人にたずねようと思ったこともないようなこと」。things の説明。「〜を知るかもしれないが、それは…だ」と、文を分けてもよい", "natural"] ] }
);
EIGO.waei.push(
  { id: "k-kata", title: "肩にもたれて眠る人", topic: "和文英訳", lv: 3, min: 16, syn: ["主語なし", "慣用句・比喩", "長い連体修飾"],
    ja: "電車で隣に座った人が、私の肩にもたれて眠りこんでしまった。起こすのも気の毒で、じっと動かずにいるうちに、降りるはずの駅を乗り過ごした。三つ先の駅で、その人は急に目を覚まし、何事もなかったかのように降りていった。腹を立てるひまもなかった。やっと自由に動けるようになったというのに、軽くなった肩が、なぜか少しさびしかった。",
    sv: { q: "1 文目を、On the train,（主語）（動詞）asleep on my shoulder. の形の英文にします。文法も意味も正しい組はどれですか。", opts: [
      { sv: ["the person sitting next to me", "fell"], ok: 1, why: "sitting next to me が the person を説明し、文の動詞は fell だけです。fall asleep は「眠りこむ」です。" },
      { sv: ["the person sat next to me", "fell"], k: "bunpo", why: "sat と fell の、文の動詞が 2 つ並んでいます。「隣に座っている」という説明は、標準の書き言葉では sitting です。sat を使うなら、the person who sat next to me とします。" },
      { sv: ["the person sitting next to me", "felt"], k: "goho", why: "felt は feel（感じる）の過去形です。「眠りこむ」は fall asleep なので、過去形は fell です。" },
      { sv: ["the person sitting next to me", "was falling"], k: "imi", c: "etense", why: "was falling asleep は「眠りかけていた」で、まだ眠っていません。「眠りこんでしまった」は、もう眠ったことを言います。" } ] },
    iikae: [
      { q: "「起こすのも気の毒で」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "起こすのはかわいそうに思えて、起こさずに", ok: 1, why: "まだ起こしていません。it seemed unkind to wake him や、I did not have the heart to wake him（起こす気になれなかった）と書けます。" },
        { t: "起こしてしまったことを、申しわけなく思い", k: "imi", why: "I was sorry that I had woken him の意味で、もう起こしたことになります。その人が目を覚ますのは、3 文目です。" },
        { t: "よく眠っているその人を、気の毒な人だと思い", k: "imi", why: "I felt sorry for him の意味です。気の毒なのは、その人の身の上ではなく、せっかく眠っているのを起こすことです。" },
        { t: "起こそうとしても、起こし方がわからなくて", k: "imi", why: "I did not know how to wake him の意味です。起こせなかったのではなく、起こさないことにしたのです。" } ] },
      { q: "「軽くなった肩が、なぜか少しさびしかった」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "もたれていた人がいなくなり、私は少し物足りなかった", ok: 1, why: "さびしいのは「私」です。もたれていた人がいなくなって、肩が軽くなったからです。I felt a little lonely without him there のように書けます。" },
        { t: "重い荷物を下ろしたので、私の肩の疲れが少し取れた", k: "imi", why: "「軽くなった」を、荷物や疲れの話に取っています。肩にのっていたのは、眠っていた人の頭です。「さびしかった」も消えています。" },
        { t: "一人で降りていった人が、私には少しさびしそうに見えた", k: "imi", why: "he looked a little lonely の意味です。さびしいと感じたのは、残った「私」のほうです。" },
        { t: "肩の力が抜けて、私はようやく少しほっとした", k: "imi", why: "I felt relieved の意味です。やっと動けるのだからほっとするはずなのに、そうではなかった、という文です。" } ] } ],
    err: { lines: [
      { t: "The man next to me on the train fell asleep with his head on my shoulder.", why: "next to me on the train は The man の説明で、文の動詞は fell です。with his head on my shoulder は「頭を私の肩にのせて」と、眠った様子を足しています。" },
      { t: "Sitting quite still so as not to wake him, my station went by.", bad: 1, k: "bunpo", fix: "文の初めの Sitting の主語は、文の本体の主語と同じです。このままだと、じっと座っていたのは my station（駅）になります。本体の主語を I にします。", right: "Sitting quite still so as not to wake him, I missed my station." },
      { t: "Three stops later, he suddenly woke up and got off as if nothing had happened.", why: "woke up と got off が and で並んでいます。何事かがあったとすれば降りる前なので、as if の後ろは had happened です。" },
      { t: "It all happened so quickly that I had no time to get angry.", why: "to get angry が time を説明し、「腹を立てるひま」になっています。so quickly that … は「とても速く起きたので…」です。" },
      { t: "I could move freely again at last, but, strangely, I missed the weight on my shoulder.", why: "この miss は「〜がなくなってさびしく思う」です。日本文の「肩が」ではなく、さびしいと感じた I を主語にしています。" } ] },
    models: [
      ["英訳例 1", "On the train, the person sitting next to me fell asleep, leaning on my shoulder. It seemed unkind to wake them up, and while I was sitting there trying not to move, I missed the station where I was supposed to get off. Three stops later, the person suddenly woke up and got off as if nothing had happened. I did not even have time to get angry. I was free to move at last, and yet, for some reason, I felt a little lonely without the weight on my shoulder."],
      ["英訳例 2", "A man who was sitting beside me on the train fell fast asleep with his head resting on my shoulder. Not having the heart to wake him, I kept perfectly still, and the train carried me past my stop. Three stations further on, he woke with a start and got off, looking as though nothing had happened. It was all over too quickly for me to get annoyed. Now I could finally move as I liked, but my shoulder felt strangely light, and somehow I rather missed having him there."]],
    parts: [
      ["電車で隣に座った人が", "the person sitting next to me on the train、a man who was sitting beside me など。who sat でもよい。who のない the person sat next to me としない。he、she、they のどれで受けてもよい", "tonari", "bunpo"],
      ["私の肩にもたれて眠りこんでしまった", "fell asleep leaning on（against）my shoulder、fell asleep with his head on my shoulder など。fell asleep on my shoulder でもよい。felt asleep としない", "motare", "goho"],
      ["起こすのも気の毒で", "まだ起こしていない。it seemed unkind to wake him、I did not have the heart to wake him、I felt bad about waking him など。I did not want to wake him でもよい", "kinodoku", "imi"],
      ["じっと動かずにいるうちに", "while I was sitting still、I kept still and 〜、trying not to move など。文の初めを 〜ing にするなら、本体の主語は I にする", "jitto", "bunpo"],
      ["降りるはずの駅を乗り過ごした", "I missed my stop（station）、the train carried me past my stop など。「降りるはずの」は my だけでも伝わる。I missed my train としない", "norisugo", "imi"],
      ["三つ先の駅で、その人は急に目を覚まし", "three stops（stations）later、at the third station after that など。he suddenly woke up、he woke with a start。the person とくり返してもよい", "mittsu", "goho"],
      ["何事もなかったかのように降りていった", "got off as if（as though）nothing had happened。nothing was happened としない。電車から降りるのは get off", "nanigoto", "bunpo"],
      ["腹を立てるひまもなかった", "I did not even have time to get angry、it happened too quickly for me to get angry など。time の後ろは to 〜 で説明する。before I could get angry でもよい", "hima", "bunpo"],
      ["やっと自由に動けるようになったというのに", "後ろとは逆のつながり。I was free to move at last, and yet 〜、although I could finally move など。because や so でつながない", "yatto", "imi"],
      ["軽くなった肩が、なぜか少しさびしかった", "さびしいのは「私」。I missed the weight on my shoulder、I felt a little lonely without his head on my shoulder など。「なぜか」は for some reason、somehow、strangely など。「軽くなった」は、重みがなくなったことが伝われば、light と書かなくてもよい。my shoulder felt a little lonely と肩を主語にしても、重みがなくなったことを書いてあれば伝わるが、I を主語にするほうが確か", "esubj", "imi"] ] }
);
