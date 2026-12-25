/* 二次の追加 2 題（下線部和訳）。英文、設問、訳例はすべて自作。
   形は wayaku.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika8.md。
   読む順：wayaku.js より後、page.js より前に読む。
   [1]〜[4] は段落の番号（画面では 1 つに続いて出るため） */
EIGO.wayaku.push(
  { id: "tsuyaku", title: "通訳の「わたし」", topic: "法廷とことば", lv: 3, min: 18, syn: ["並列", "挿入", "譲歩", "名詞節", "否定", "指示内容", "関係詞"],
    pre: "[1] My sister interprets in court. When a witness says in Portuguese, “I never saw the car,” she says in English, “I never saw the car,” and nobody in the room supposes that she is talking about herself. As long as she is at work, the word “I” belongs to other people. If she wants a glass of water, she has to find some other way to ask for it. “The interpreter would like some water, Your Honor,” she says, and the judge nods.\n[2] I used to think that this must be the hard part. One gets used to it in a week, she says. What is hard is the answer that does not answer. A lawyer asks a man what time he got home, and the man replies that his mother was very ill that winter. My sister knows what he was asked. She can see the lawyer frown, and she could set the matter right with a single word. Instead she says, in perfectly good English, “My mother was very ill that winter,” and waits. I once asked her why she did not simply help the man.\n[3]",
    u: "An interpreter, she told me, may add nothing to, and must leave nothing out of, what she hears, however foolish it may make the speaker, or her, look; for the court is there to hear the witness, not her idea of what he meant, and an answer that she has quietly improved is an answer that nobody has given.",
    post: "An evasion must arrive as an evasion, and a slip of the tongue as a slip. If the lawyer wants something better, it is for the lawyer to ask again.\n[4] Last spring our mother, who speaks very little English, had to see a doctor about her back, and my sister went with her to interpret. I sat in the corner. The doctor asked how bad the pain was. Our mother, who had hardly slept for a week, thought it over. “Nothing to speak of,” she said in Portuguese. My sister looked at her for a long moment. “Nothing to speak of,” she said in English, in the same cheerful voice. Then she turned back to the doctor. “The interpreter,” she said, “would like to add that this is not true.”",
    gloss: [["interpret", "通訳する"], ["witness", "証人"], ["Your Honor", "（裁判官への呼びかけ）裁判長"], ["evasion", "言いのがれ"], ["slip of the tongue", "言いまちがい"]],
    marks: [["主語", "An interpreter"], ["動詞", "may add"], ["動詞", "must leave"], ["主語", "the court"], ["動詞", "is"], ["主語", "an answer"], ["動詞", "is"]],
    bone: { q: "セミコロン（;）までの部分で、主節の主語と、最初の動詞はどれですか。", opts: [
      { sv: ["An interpreter", "may add"], ok: 1, why: "she told me は、コンマにはさまれた割り込み（挿入）です。外すと An interpreter may add nothing … と続きます。and の後ろの must leave も、主語は同じ An interpreter です。" },
      { sv: ["she", "told"], c: "attach", why: "「〜だと、姉は話してくれた」という、コンマにはさまれた割り込みです。外しても文が成り立つので、骨組みではありません。" },
      { sv: ["nothing", "must leave"], c: "coord", why: "nothing は add の目的語です。and が結ぶのは may add … to と must leave … out of で、must leave の主語も An interpreter です。" },
      { sv: ["she", "hears"], c: "subj", why: "what she hears（彼女が聞くこと）という、名詞のまとまりの中の主語と動詞です。このまとまりの全体が、前の動詞とつながります。" } ] },
    link: { name: "かかり先", q: "what she hears は、前のどの語の目的語ですか。", opts: [
      { t: "to と out of の両方", ok: 1, why: "add nothing to の to は、後ろに名詞がないまま、コンマで切れています。leave nothing out of の of と同じ名詞を待っている形です。もとに戻すと、may add nothing to what she hears, and must leave nothing out of what she hears です。" },
      { t: "out of だけ", c: "coord", why: "これでは、add nothing to の「何に」が空いたままになります。コンマで切れた to も、同じ名詞を待っています。" },
      { t: "add と leave", c: "voc", why: "add と leave の目的語は、それぞれの後ろの nothing です。「何に」付け加え、「何から」落とすのかを、what she hears が表します。" },
      { t: "told だけ", c: "attach", why: "she told me は、コンマで閉じた割り込みです。told の中身は、An interpreter から始まる文の全体です。" } ] },
    mean: { name: "語義", q: "an answer that nobody has given とは、ここではどういう答えですか。", opts: [
      { t: "証人が言ったことにならない、だれの証言でもない答え", ok: 1, why: "証人は、そのとおりには言っていません。通訳は、自分の考えで答えてよい人ではありません。よくした答えは、もう、だれの答えでもなくなります。" },
      { t: "これまでだれも思いつかなかったほど、すぐれた答え", c: "idiom", why: "通訳が答えをよくすることは、ここではしてはならないこととして書かれています。ほめ言葉と取ると、前の「何も付け加えてはならない」と合いません。" },
      { t: "証人が口を閉ざして、最後まで言わなかった答え", c: "neg", why: "証人は、ずれた答えではあっても、答えています。nobody has given は「そういう答えを言った人はいない」で、「だれも口をきかなかった」ではありません。" },
      { t: "だれにも伝えられないまま、通訳が胸にしまった答え", c: "natural", why: "quietly improved は「（だまって）手を入れてよくした」です。通訳は、その答えを口に出しています。" } ] },
    slip: { lines: [
      { t: "姉の話では、通訳は、耳にしたことに何も付け加えてはならず、そこから何も落としてはならない。", c: "coord", why: "what she hears を to と out of の両方につなげた、正しい訳です。may … nothing は「何も〜してはならない」です。" },
      { t: "たとえそのために、話し手が、あるいは通訳自身が、どんなに愚かに見えることになっても、である。", c: "voc", why: "make A look foolish（A を愚かに見せる）を読み取った、正しい訳です。her は通訳を指します。" },
      { t: "というのも、法廷は、証人の話を聞くためにあるのであって、", c: "word", why: "for は接続詞で、「というのも〜だからだ」です。後ろの行まで続けて読みます。" },
      { t: "証人が何を言いたかったのかは、通訳にはわからないからである。", bad: 1, c: "coord", fix: "not her idea は「彼女にはわからない」（she has no idea）ではありません。not は the witness と her idea を対比していて、どちらも hear の目的語です。法廷が聞くのは証人の話で、「証人はこう言いたかったのだろう」という通訳の考えではない、ということです。[2] の姉も、何が起きているかは、よくわかっています。", right: "証人の言いたかったことについての、通訳の考えを聞くためにあるのではないからである。" },
      { t: "そして、通訳がだまって手を入れてよくした答えは、だれも言っていない答えなのである。", c: "attach", why: "that she has quietly improved を an answer の説明と読み、後ろの is を文の動詞にした、正しい訳です。" } ] },
    model: "姉の話では、通訳は、耳にしたことに何も付け加えてはならず、そこから何も落としてはならない。たとえそのために、話し手が、あるいは通訳自身が、どんなに愚かに見えることになっても、である。というのも、法廷は証人の話を聞くためにあるのであって、証人の言いたかったことについての、通訳の考えを聞くためにあるのではないし、通訳がだまって手を入れてよくした答えは、だれも言っていない答えだからである。",
    parts: [
      ["may add nothing to", "「何も付け加えてはならない」。may … nothing は「〜してもよい」ではなく、禁止になる", "neg"],
      ["must leave nothing out of", "「何も落としてはならない」「省いてはならない」。leave 〜 out of … で「…から〜を抜かす」", "voc"],
      ["what she hears", "「（通訳が）聞いたこと」。add nothing to と leave nothing out of の両方につながっている", "coord"],
      ["however foolish it may make", "「たとえ（そのことで）どんなに愚かに見えることになっても」。however は「しかし」ではない。foolish は、もとは look の後ろにある語", "order"],
      ["the speaker, or her, look", "「話し手（証人）や、通訳自身」。her は通訳のことで、「彼女の外見」ではない", "refer"],
      ["to hear the witness, not her idea of what he meant", "「証人の話を聞くためで、証人の言いたかったことについての通訳の考えを聞くためではない」。not の後ろに to hear を補って読む。the witness と her idea は、どちらも hear の目的語", "ellip"],
      ["an answer that she has quietly improved", "「通訳がだまって（こっそり）よくした答え」。ここまでが is の主語", "subj"],
      ["is an answer that nobody has given", "「だれも言っていない答えである」「だれの答えでもない」", "natural"] ] },

  { id: "okure", title: "一秒に足りない遅れ", topic: "観測と人", lv: 4, min: 20, syn: ["名詞構文", "無生物主語", "長い主語", "並列", "同格", "前置詞+関係詞", "後置修飾", "関係詞", "語義・比喩"],
    pre: "[1] Early in 1796 the head of the Royal Observatory at Greenwich, Nevil Maskelyne, dismissed his assistant. David Kinnebrook was a young man of twenty-four, hardworking and in most ways useful. Part of his job was to watch a star through the telescope, to listen to the beat of a clock, and to judge, to a tenth of a second, the moment at which the star passed a thin wire inside the instrument. In this he had fallen behind. His stars passed the wire eight-tenths of a second later than his master's.\n[2] It seems a small thing to lose a job over. But the observatory clock was checked against the stars, and finding one's position at sea depended, in the end, on that clock. Maskelyne could think of only one explanation: the young man had slipped into some confused method of his own, and was not likely to get over it.\n[3] Some twenty years later a German astronomer, Friedrich Bessel, read of the case and began to compare his own observations with those of other skilled astronomers. Careful as they all were, the numbers would not agree. One of his colleagues was later than he was by more than a second, and regularly so.",
    u: "His discovery of a steady difference between himself and men whose care nobody could doubt turned Kinnebrook's lateness from a fault to be corrected by greater effort into a fact to be measured and, in time, allowed for, and it left no room for the assumption, on which the dismissal had rested, that disagreement between two observers was proof of some failing in one of them.",
    post: "Later astronomers gave the difference a name, the personal equation, and built machines to make it smaller.\n[4] Kinnebrook did not live to hear of any of this. He had gone home to Norwich, and he died there in 1802, at the age of thirty. What stays with me is a point so simple that it is easy to miss. Bessel could say by how much he and his colleague differed, but not which of them was right, for anyone he might have asked would have brought a pair of eyes and a pair of ears of his own. It was perfectly true that Kinnebrook had been late. All that this had ever meant was “later than Maskelyne.”",
    gloss: [["observatory", "天文台"], ["dismiss", "解雇する（名詞は dismissal）"], ["astronomer", "天文学者"], ["personal equation", "個人差（天文学の用語）"]],
    marks: [["主語", "His discovery"], ["動詞", "turned"], ["主語", "it"], ["動詞", "left"]],
    bone: { q: "allowed for までの部分で、主節の主語と動詞はどれですか。", opts: [
      { sv: ["His discovery", "turned"], ok: 1, why: "of から doubt までは、何を発見したのかの説明です。外すと His discovery turned Kinnebrook's lateness from … into … が残ります。" },
      { sv: ["nobody", "could doubt"], c: "attach", why: "whose care nobody could doubt は、men を説明する節です。could doubt は、その節の中の動詞です。" },
      { sv: ["a steady difference", "turned"], c: "subj", why: "a steady difference は、of の後ろにある、発見の中身です。差はずっと前からありました。遅れの意味を変えたのは、差があると気づいたことのほうです。" },
      { sv: ["himself and men", "turned"], c: "coord", why: "and は between A and B の and で、himself と men を結びます。「自分とその人たちとの間の」という説明の中なので、主語にはなりません。" } ] },
    link: { name: "かかり先", q: "in time, allowed for の allowed は、どの語と並んでいますか。", opts: [
      { en: "measured", ok: 1, why: "to be measured and to be allowed for と並ぶ、受け身の形です。allow for 〜 は「〜を計算に入れる」なので、「測られ、やがては計算に入れられるべき事実」となります。in time（やがて）は割り込みです。" },
      { en: "turned", c: "coord", why: "過去形の動詞と取ると、for の後ろに「何を」に当たる語がなくて困ります。a fact が、allow for の「何を」に当たります。" },
      { en: "corrected", c: "coord", why: "corrected は from a fault … の側の語です。into でまとまりが変わるので、並ぶ相手は into の後ろでさがします。" },
      { en: "doubt", c: "attach", why: "doubt は could の後ろの原形で、whose の節の中の動詞です。allowed とは形が合いません。" } ] },
    mean: { name: "語義", q: "His discovery of a steady difference between himself and men … を文に開くと、どうなりますか。", opts: [
      { t: "彼は、自分とその人たちとの間に、いつも同じような差があることを発見した", ok: 1, why: "His が「彼は」、discovery が「発見した」、of の後ろが「何を」に当たります。steady は「変わらない、一定の」です。" },
      { t: "彼の発見と、その人たちの発見との間には、いつも差があった", c: "attach", why: "between は、discovery ではなく difference につながっています。比べているのは、himself（彼自身）と men です。" },
      { t: "彼は、自分とその人たちとの差が、しだいに大きくなることを発見した", c: "word", why: "steady は「一定の」です。a steady increase なら「着実な増加」ですが、ここには、ふえるという語がありません。すぐ前の regularly とも合いません。" },
      { t: "彼は、その人たちに発見されて、自分との差を知らされた", c: "natural", why: "His discovery of 〜 の His は、発見した側です。of の後ろの a steady difference が、発見されたものです。" } ] },
    slip: { lines: [
      { t: "注意深さをだれも疑えない人たちと自分との間に、いつも変わらない差があることを、彼が発見したことで、", c: "natural", why: "discovery を「発見したこと」と文に開いた、正しい訳です。care は「世話」ではなく「注意深さ」です。" },
      { t: "キネブルックの遅れは、もっと努力して直すべき落ち度ではなく、", c: "voc", why: "turn A from B into C（A を B から C に変える）の、from の側です。「落ち度から」と訳しても合っています。" },
      { t: "測って、やがては計算に入れるべき事実になった。", c: "coord", why: "measured と allowed for を、どちらも to be に続けた、正しい訳です。" },
      { t: "また、2 人の観測者の結果が食いちがえば、それは一方に何か落ち度があった証拠だという思いこみは、", c: "refer", why: "that から後ろを the assumption の中身と読み、disagreement と failing（落ち度）を文に開いた、正しい訳です。" },
      { t: "解雇の後に生まれたものだったが、", bad: 1, c: "attach", fix: "on which the dismissal had rested は、the dismissal had rested on the assumption（解雇は、その思いこみをよりどころにしていた）ということです。先にあったのは思いこみのほうで、解雇はその結果です。had rested という形も、この発見より前のことだと示しています。", right: "解雇のよりどころになっていたものだが、" },
      { t: "もう成り立つ余地がなくなった。", c: "idiom", why: "leave no room for 〜 は「〜の余地を残さない」です。部屋の話ではありません。" } ] },
    model: "注意深さをだれも疑えない人たちと自分との間に、いつも変わらない差があることを、彼が発見したことで、キネブルックの遅れは、もっと努力して直すべき落ち度ではなく、測って、やがては計算に入れるべき事実になった。また、2 人の観測者の結果が食いちがえば、それは一方に何か落ち度があった証拠だという、解雇のよりどころになっていた思いこみも、もう成り立つ余地がなくなった。",
    parts: [
      ["His discovery of a steady difference between himself and men", "「彼が、自分と〜な人たちとの間に、一定の（いつも変わらない）差があることを発見したこと」。「彼の発見」で止めず、何を発見したのかまで開く", "natural"],
      ["whose care nobody could doubt", "「注意深さをだれも疑えない（人たち）」。care は「世話」「心配」ではない", "word"],
      ["turned Kinnebrook's lateness from a fault to be corrected by greater effort", "「キネブルックの遅れを、もっと努力して直すべき落ち度から〜に変えた」「落ち度ではなく〜にした」。from と into が組になる", "voc"],
      ["a fact to be measured and, in time, allowed for", "「測って、やがては計算に入れる（見こんでおく）べき事実」。allowed は measured と並ぶ。「許される」ではない", "coord"],
      ["left no room for the assumption", "「（〜という）思いこみの余地をなくした」「思いこみは成り立たなくなった」", "idiom"],
      ["on which the dismissal had rested", "「解雇のよりどころになっていた」。解雇が、思いこみにもとづいていた", "attach"],
      ["that disagreement between two observers was proof of some failing in one of them", "the assumption の中身。「2 人の観測者の結果が食いちがうのは、一方に何か落ち度があった証拠だという」。failing は「至らない点、落ち度」という名詞。them は two observers", "refer"] ] }
);
