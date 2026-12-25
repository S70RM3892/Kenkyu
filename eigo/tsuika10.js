/* 二次の追加：長文 2 題（空所補充、説明、下線部和訳）。英文、設問、訳例、解答例はすべて自作。
   形は setsumei.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika10.md。
   読む順：setsumei.js より後、page.js・yomu.js より前に読む。 */
EIGO.setsumei.push(
  { id: "hakushi", title: "何も書いていない手紙", topic: "手紙と料金", lv: 3, min: 40, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "The poet Coleridge once told how, near Keswick in the north of England, he had passed a cottage where a man was holding out a letter and asking for a shilling. In those days it was usually the person who received a letter, not the person who sent it, who had to pay. The woman of the house would not take it. Coleridge paid the shilling for her. When the man had gone, she told him that he need not have done so. The letter was from her son, and this was his way of letting her know that he was well. It was never meant to be paid for. They opened it, and there was not a word inside. {A|She had read the whole of it before Coleridge put his hand in his pocket.}",
      "Tricks of this kind were common, and respectable people played them. In 1823, by his own account, a young schoolmaster set out on a holiday tour of the Lake District and Scotland with a bundle of old newspapers. At that time a newspaper could be sent free under the name of a member of Parliament, and he had arranged with his family what the names would mean: a Liberal, that he was feeling better; a Tory, that he was feeling worse. The papers themselves were long out of date. The news was on the outside. The schoolmaster was called Rowland Hill, and it was he who was to put an end to such tricks.",
      "Some years later Hill set himself to find out what a letter really cost the Post Office. The public was charged more than a shilling for a letter from London to Edinburgh. To carry it there, a distance of four hundred miles, cost about one thirty-sixth of a penny. What was expensive was everything that had to be done at the two ends. The charge rose [ア] the distance, and doubled if there was a second sheet of paper, so that every letter had to be examined and marked; and then somebody had to stand at the door while people looked for their money. Hill's answer was a single price for an ordinary letter, one penny to any place in the country, paid in advance. The Penny Post began in 1840, and in that year the number of letters more than doubled.",
      "Nobody would wish this reform undone. Yet something was lost by it. {B|A son with nothing in his pocket had been able to tell his mother the one thing she lay awake wondering about; now that letters were normally paid for before they set out, a blank sheet would have cost him exactly as much as a sheet covered with news, and what had been the cleverest of all ways of writing home became the most foolish.} The letter that said all it had to say simply [イ] arriving had gone out of the world.",
      "Or so it seemed. In much of Africa, when mobile telephones came into use, it was the caller who paid, and a call that nobody answered cost nothing. People soon learned to ring once and hang up. In Rwanda, where this is known as beeping, a researcher named Jonathan Donner asked people how they used it. One man spoke of the farmers from whom he bought milk. A beep from one of them meant that there was milk that day; a beep from another meant that there was none. The man's telephone showed him nothing [ウ] a number and a time. The rest he had to know already.",
      "That is the hidden price of an empty message. It costs nothing to send, but it can be read only by someone who has been told beforehand what it will mean. If the man at the cottage door had torn the letter open, he would not have discovered the son's secret, though not because it was well hidden. It was not there. It had been left at home, with the mother.",
      "My own mother is eighty-four, and lives alone, eight hundred miles from me. It is years since either of us paid for a call by the minute, and we could talk all day [エ] nothing. But at eight every morning my telephone rings once and stops. We settled on this signal when I was a student and calls were expensive. It means that she is up and well, and that I am not to worry. I have told her that she might just as well stay on the line and talk. “What about?” she says. One Sunday last March eight o'clock came, and the telephone did not ring. I sat and looked at it. {C|In all those years she had never told me so much.} By a quarter to nine I was hunting for her neighbor's number. At nine exactly it rang, once, and stopped. The clocks had gone forward in the night, and nobody had told hers."],
    gloss: [["shilling", "シリング（昔のイギリスのお金。1 シリングは 12 ペンス。penny は pence の単数）"], ["Liberal / Tory", "自由党の議員／保守党の議員"], ["Rwanda", "ルワンダ（アフリカの国）"]],
    pool: ["with", "by", "but", "for", "without", "from"],
    blanks: [
      { k: "ア", line: "The charge rose [ア] the distance, and doubled if there was a second sheet of paper", ok: "with",
        yes: "この with は「〜につれて、〜に応じて」です。「料金は、距離が延びるにつれて上がった」となります。だから 1 通ずつ調べて、料金を書きこむ手間がかかりました。",
        no: {
          by: ["rise by の後ろには、five cents のような「上がった幅」が来ます。「距離」は、料金の上がった幅になりません。", "word"],
          but: "but は「しかし」か「〜のほかは」です。料金と距離とをつなぐ働きはありません。",
          for: ["「距離に対する料金」と言うなら the charge for the distance の順です。ここは rose（上がった）の後ろなので、何に応じて上がったのかを言う語が要ります。", "attach"],
          without: "「距離なしに上がった」となり、意味が通りません。後ろに、1 通ずつ調べなければならなかった、とあるので、距離は料金に関係していました。",
          from: ["rise from の後ろには、上がる前の値が来ます。「距離」は、料金のもとの値になりません。", "word"] } },
      { k: "イ", line: "The letter that said all it had to say simply [イ] arriving had gone out of the world.", ok: "by",
        yes: "by 〜ing は「〜することによって」、simply by 〜ing で「ただ〜するだけで」です。着くだけで、言うべきことを全部言ってしまう手紙、つまり、第 1 段落の白紙の手紙です。",
        no: {
          but: "but の後ろに arriving だけを置くと、前の all や say と意味がつながりません。",
          for: ["for 〜ing は、「着いたことに対して」と理由や目的を表します。手紙が「言う」ための手段は表せません。", "word"],
          without: ["「着かずに」では、前の simply（ただ〜だけで）が、何をするだけで伝わるのかを言えません。白紙の手紙は、戸口まで届いたからこそ、母に無事を知らせました。", "refer"],
          from: "from 〜ing は「〜することから」です。keep や stop などの後ろでは「〜しないように」にもなりますが、say とはつながりません。" } },
      { k: "ウ", line: "The man's telephone showed him nothing [ウ] a number and a time.", ok: "but",
        yes: "nothing but 〜 は「〜のほかは何も…ない」、つまり「〜だけ」です。電話の画面に表示されたのは番号と時刻だけなので、残り（The rest）は、前から知っていなければなりませんでした。",
        no: {
          for: "「番号と時刻と引きかえに、何も見せなかった」のような意味になり、次の The rest（残り）が、何の残りなのか分からなくなります。",
          without: ["「番号と時刻がなければ、何も見せなかった」となります。電話がどんなときに何を見せるか、という話ではなく、このとき見えた物を言う文です。", "neg"],
          from: "「番号と時刻から、何も見せなかった」となり、意味が通りません。次の The rest（残り）とも合いません。" } },
      { k: "エ", line: "It is years since either of us paid for a call by the minute, and we could talk all day [エ] nothing.", ok: "for",
        yes: "for nothing は「ただで」です。for は、引きかえに払う額を表します（for five dollars なら「5 ドルで」）。払う額が nothing なので「ただで」になります。通話の長さで払うことはもうないので、一日じゅう話しても、よけいなお金はかかりません。",
        no: {
          without: "nothing がすでに「何も〜ない」を表すので、without nothing では「何もなしではなく」となり、前の「もう払っていない」とつながりません。",
          from: "「何もない所から一日じゅう話す」となり、前の「もう払っていない」とつながりません。" } }],
    qs: [
      { k: "A", kind: "setsumei", q: "下線部 (A) のように言えるのはなぜか。当時の郵便料金の払い方と、息子の手紙がどのようなものだったかがわかるように、日本語で説明しなさい。", len: [100, 160],
        model: "当時は、手紙を受け取る人が料金を払うのがふつうで、受け取りを断れば払わずにすんだ。息子の手紙は、届くこと自体が無事の知らせになるという、母と前から決めてあった合図で、中は白紙だった。母は、手紙が来たのを見ただけで、コールリッジが金を払う前に、息子の伝えたいことを全部知ることができたから。",
        parts: [
          ["当時の払い方", "受け取る人が払うのがふつうだった（断れば払わずにすむことも書けていると、なおよい）"],
          ["the whole of it の中身", "手紙が伝えていたのは「無事でいる」ということだけ", "refer"],
          ["手紙の中と、取り決め", "中は白紙で、届くこと自体が合図だと、母は前から知っていた（第 6 段落）"],
          ["had read … before の意味", "字を読んだのではなく、金を払う前に、来たのを見ただけで用件が全部わかった", "idiom"]],
        bad: [
          ["母親は、コールリッジが金を払う前に、こっそり手紙を開けて全部読んでいたから。", "手紙は、男が帰った後に開けています。中には 1 語も書いてありませんでした。read は、手紙が来たのを見ただけで用件がわかったことの、たとえです。"],
          ["手紙が白紙で、読む所がどこにもなかったから。", "白紙だと言うだけでは、母が何を知ったのかが抜けています。届くことが無事の合図だったことと、受け取らなくてもその合図は受けられたことを書きます。"]] },
      { k: "B", kind: "wayaku", q: "下線部 (B) を日本語に訳しなさい。",
        model: "ポケットに一文もない息子でも、母親が夜も眠れずに気にかけている、ただ一つのことを、母親に知らせることができていた。ところが、手紙はふつう、送り出す前に料金を払うものになったので、白紙の便せんでも、知らせでいっぱいの便せんとちょうど同じだけのお金がかかることになり、家に便りをするあらゆる方法のうちで最も賢かったものが、最も愚かなものになってしまった。",
        parts: [
          ["A son with nothing in his pocket", "「ポケットに何もない（お金のない、一文なしの）息子」", "idiom"],
          ["had been able to tell his mother", "「（それまでは）母親に知らせることができていた」。1840 年より前のこと", "mood"],
          ["the one thing she lay awake wondering about", "「母親が（心配で）眠れずに考えている、ただ一つのこと」。thing と she の間に関係代名詞が省かれている", "ellip"],
          ["now that letters were normally paid for before they set out", "「（今や）手紙は、ふつう、出発する前に（前もって）料金を払うものになったので」。now that は理由を表す", "word"],
          ["a blank sheet would have cost him exactly as much as a sheet covered with news", "「白紙の便せんでも、知らせでいっぱいの便せんと、ちょうど同じだけのお金がかかっただろう」", "comp"],
          ["what had been the cleverest of all ways of writing home", "ここまでが became の主語。「家に便りをするあらゆる方法のうちで、最も賢いものだったもの」", "subj"],
          ["became the most foolish", "「最も愚かなものになった」。後ろに of all ways が省かれている。ただで済む工夫が、お金のむだになった"]],
        bad: [
          ["ポケットの中の無を持った息子は、母親が起きて横になっている一つの物を、母親に話すことができた。…", "nothing in his pocket は「お金がない」、lay awake は「眠れずにいた」です。the one thing の後ろには関係代名詞が省かれていて、wondering about の目的語が the one thing です。"],
          ["…白紙は、ニュースで包まれた紙よりも高くつき、最も賢い家の書き方は何だったのか、最も愚かになった。", "exactly as much as は「ちょうど同じだけ」です。what は疑問詞ではなく「〜もの」で、writing home は「家に手紙を書くこと」です。what から home までのまとまりが became の主語です。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) はどういうことか。母親が毎朝していたことの意味と、この朝の 8 時に起きたこととを明らかにし、電話が鳴らなかったのに「知らせた（told）」と言えるのはなぜかがわかるように、日本語で説明しなさい。", len: [110, 180],
        model: "母は毎朝 8 時に電話を一度だけ鳴らして、無事でいることを知らせていた。この朝はそれが鳴らなかった。合図の意味を知っている筆者にとっては、鳴らないこともまた知らせになり、母の身に何かあったのかもしれないという、ふだんの「変わりない」よりもはるかに重い内容が、何も届かないことによって伝わってきたということ。",
        parts: [
          ["毎朝していたことの意味", "8 時に一度だけ鳴らすのは、起きていて元気だ、心配は要らないという合図"],
          ["この朝の 8 時に起きたこと", "8 時になっても電話が鳴らなかった（9 時に鳴ったことと、時計のことは、なくてよい）"],
          ["鳴らないのに「知らせた」と言えるわけ", "合図の意味を前から知っている人には、合図がないことも意味を持つ（第 6 段落の、空の知らせを読める人）", "refer"],
          ["never … so much の中身", "いつもの「変わりない」よりはるかに重い、何かあったのかもしれないという知らせ", "comp"]],
        bad: [
          ["母はいつも電話でほとんど話さないが、この日は初めて長く話してくれたということ。", "この朝、電話は鳴っていません。9 時に鳴ったのも、いつもと同じ 1 回だけです。told は、話したことではなく、鳴らないことで伝わったことを言っています。"],
          ["時計が 1 時間進んだことを、母が電話で教えてくれたということ。", "時計のことは、9 時に鳴って初めてわかりました。下線部は、8 時を過ぎて鳴らない電話を見ているときの、筆者の受け取り方です。"]] }] },

  { id: "mabataki", title: "みんなが見のがした一瞬", topic: "目と注意", lv: 3, min: 45, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "In the next minute you will probably blink fifteen or twenty times. That is several times more often than your eyes need in order to stay wet, and each time the world goes dark for a fraction of a second. The fractions add up. By one estimate, people who blink fifteen times a minute lose about a tenth of whatever they are watching; in a film of two hours, that makes twelve minutes. {A|Were the lamp in the projector to go out as often and for as long, there would be shouting before the first scene was over, and nobody would leave without asking for their money back; and yet we sit through twelve minutes of a darkness that we have made for ourselves, and go home convinced that we have seen the film.}",
      "We [ア] notice any of this. The brain, it seems, shuts down part of its own machinery for seeing at the moment of the blink, and a darkness that nobody is there to see goes unreported. But the question that interested Tamami Nakano and her colleagues in Japan was not why we fail to notice our blinks but when we make them. In a study published in 2009, fourteen people watched scenes from a British television comedy. While they were watching, their blinks tended to happen [イ], as though somebody had given a signal. When the same people were shown a film of scenery and fish, or listened to a story with nothing on the screen, each of them blinked in his or her own time.",
      "What was the signal? It was not the cut from one scene to the next, which turned out to make little difference. Most of the shared blinks came when a character had just finished doing something, or when there was nothing to look at but a parked car or an empty street. A reader tends to blink at the end of a sentence, and a listener who is watching the speaker's face tends to blink when the speaker pauses. A blink, then, may be a kind of period: the mind comes to the end of something, and the eye closes on it. The story that was only heard had endings enough, but there was nothing in it for the eye to miss. As for the fish, they never finish anything. But people who are following the same story with their eyes keep arriving at the same conclusion at the same moment, without knowing that they have arrived at it: nothing is happening now.",
      "Nobody has a better use for such a moment than a magician. In 2016 Nakano and Richard Wiseman, a psychologist who is also a magician, reported what happened when twenty people watched a two-minute film of a famous performer who plucks silver coins out of the air and drops them into a glass jar. From time to time, of course, the hand has to pick up more coins from a hiding place, and in this film it did so seven times. The viewers seldom blinked together while a wonder was taking place; they often did so just after one. And of the seven secret moves, four fell close to a shared blink. The coin had appeared, and the mind had put in its period. To the viewers the trick was over, when in fact the magician was [ウ] at work on the next one.",
      "It would be going too far to say that the coins were hidden behind the viewers' eyelids. This was a single film, chosen because it seemed likely to show the effect, and three of the seven moves fell at other times. What matters more is that people who share such a moment are not aware of having missed anything. Asked about it, they would swear that they had been watching the whole time, and nobody in the row could prove [エ]. We are usually ready to trust our eyes when the person in the next seat has seen what we have seen. {B|But a witness who blinks when you blink is no witness at all.}",
      "Louis XVI of France kept a diary of sorts: a record of his hunts, receptions, ceremonies, and journeys. For July 14, 1789, the day on which the people of Paris took the Bastille, it contains a single word: “Nothing.” The entry has often been held against him, and not quite fairly. {C|As an entry in that diary, the word was perfectly correct.} The king had been following a story of hunts and ceremonies, and in that story the fourteenth of July was a place where it was safe to blink. “Nothing is happening” sounds like a report of what we have seen. More often it is a decision, made before we looked, about what would count as something. When everybody in the room agrees that nothing is going on, it may be a good time to keep your eyes open, and, if there is a magician present, to look at the other hand."],
    gloss: [["blink", "まばたきする"], ["projector", "映写機"], ["period", "ピリオド（文の終わりの点）"], ["pluck", "つまみ取る"], ["Louis XVI", "ルイ 16 世（在位 1774〜92 年）"], ["the Bastille", "バスティーユ（パリの要塞で、牢獄。ここが襲われて、フランス革命が始まった）"]],
    pool: ["hardly", "together", "already", "otherwise", "apart", "almost"],
    blanks: [
      { k: "ア", line: "We [ア] notice any of this.", ok: "hardly",
        yes: "hardly は「ほとんど〜ない」です。後ろの any と組んで、「こうしたことに、ほとんど何も気づかない」となります。次の goes unreported（知らされないままになる）とも合います。",
        no: {
          together: "together は、動詞の前には置きません。「いっしょに気づく」と取っても、次の goes unreported（知らされないままになる）と逆になります。",
          already: ["「もう気づいている」となり、次の goes unreported（知らされないままになる）と逆になります。any も、ふつうは打ち消しの語といっしょに使います。", "neg"],
          otherwise: "「そうでなければ気づく」と取るには、「そうでなければ」が指す条件が前に要ります。前の文に、そういう条件はありません。",
          apart: "apart は「離れて」で、動詞 notice の前には置けません。",
          almost: ["「もう少しで気づく」となりますが、後ろの any は、ふつう打ち消しの語といっしょに使います。almost に、打ち消しの働きはありません。", "neg"] } },
      { k: "イ", line: "While they were watching, their blinks tended to happen [イ], as though somebody had given a signal.", ok: "together",
        yes: "happen together で「同時に起こる」です。「まるで、だれかが合図をしたかのように」と続きます。次の文の in his or her own time（めいめい自分の調子で）と対になっています。",
        no: {
          already: "tended to happen（起こりがちだった）は、くり返された傾向の話です。already（もう、すでに）と言うための、くらべる時がありません。",
          otherwise: ["「ほかのしかたで起こる」となりますが、何とちがうのかが、前に書かれていません。合図をしたかのように、ともつながりません。", "refer"],
          apart: ["「ばらばらに起こる」となり、「まるで、だれかが合図をしたかのように」と逆になります。めいめい自分の調子でまばたきをしたのは、次の文の、魚の映像や、聞くだけの話のときです。", "refer"],
          almost: "almost は、後ろに来る語の程度を「もう少しで」と言う語です。後ろに語がないので、文が終わりません。" } },
      { k: "ウ", line: "To the viewers the trick was over, when in fact the magician was [ウ] at work on the next one.", ok: "already",
        yes: "「手品は終わったと見えたが、実際には、手品師はもう次の手品に取りかかっていた」となります。was over（終わった）と、already at work on the next one（もう次に）の対比です。",
        no: {
          otherwise: "「ほかのことで」と取ると、手品とは別の仕事をしていたことになります。後ろに on the next one（次の手品に）と、仕事の中身が書いてあります。",
          apart: "apart は「離れて」です。at work on the next one（次の手品に取りかかって）と、意味がつながりません。",
          almost: ["「もう少しで取りかかるところだった」となり、まだ始めていないことになります。このとき、手はすでに、隠した場所からコインを取っています。", "refer"] } },
      { k: "エ", line: "Asked about it, they would swear that they had been watching the whole time, and nobody in the row could prove [エ].", ok: "otherwise",
        yes: "この otherwise は「それとはちがうように」です。prove otherwise で「（ずっと見ていたという話が）ちがうと証明する」となります。同じ列の人も、同じ時に目を閉じていたからです。",
        no: {
          apart: "apart は「離れて」で、prove の「何を」を表せません。何を証明できないのかが、抜けてしまいます。",
          almost: "almost は「もう少しで」で、prove の「何を」を表せません。後ろに語がないので、文が終わりません。" } }],
    qs: [
      { k: "A", kind: "wayaku", q: "下線部 (A) を日本語に訳しなさい。",
        model: "もし映写機のランプが、それと同じくらい何度も、同じくらい長く消えたら、最初の場面が終わらないうちにどなり声が上がり、料金を返せと言わずに帰る人は一人もいないだろう。それなのに私たちは、自分で作り出した 12 分間の暗やみの中に最後まですわっていて、その映画を見たと信じこんで家に帰るのである。",
        parts: [
          ["Were the lamp in the projector to go out", "If the lamp … were to go out の if を省いて were を前に出した形。「もし（仮に）映写機のランプが消えたら」", "order"],
          ["as often and for as long", "後ろに「まばたきと（比べて）」が省かれている。「それと同じくらい何度も、同じくらい長い間」", "ellip"],
          ["there would be shouting before the first scene was over", "「最初の場面が終わらないうちに、どなり声が上がる（騒ぎになる）だろう」。実際には起きていないこと", "mood"],
          ["nobody would leave without asking for their money back", "「料金を返せと言わずに帰る人はいないだろう」「だれもが返金を求めるだろう」", "neg"],
          ["we sit through twelve minutes of a darkness", "「12 分間の暗やみを、席に着いたまま（最後まで）過ごす」", "idiom"],
          ["that we have made for ourselves", "a darkness の説明。「自分で（自分に対して）作り出した」。まばたきのこと", "attach"],
          ["and go home convinced that we have seen the film", "「（私たちは）その映画を見たと信じこんで（確信して）家に帰る」。go は sit と並ぶ", "coord"]],
        bad: [
          ["映写機のランプは、しばしば長い間消えるためのもので、最初の場面の前にはどなり声が上がり、だれもお金をもらわずに帰らないだろう。…", "Were で始まっているのは、if が省かれた仮定の形です。as often、as long は「まばたきと同じくらい」という比較で、「しばしば」「長い間」だけでは、比べる相手が消えます。before … was over は「終わらないうちに」です。"],
          ["…それでも私たちは、私たち自身のために作られた 12 分の暗い映画を見て、見た映画に納得して家に帰る。", "darkness は、まばたきで目の前が暗くなることで、暗い映画のことではありません。convinced that … は「〜だと信じこんで」で、映画の出来に満足したという意味ではありません。"]] },
      { k: "B", kind: "setsumei", q: "下線部 (B) はどういうことか。人がふつう、自分の見たことを確かめるのに何をたよりにしているかを示し、同じ話を見ている人どうしではそれが役に立たないわけがわかるように、日本語で説明しなさい。", len: [120, 180],
        model: "人はふつう、隣の人も同じものを見ていれば、自分の目を信じてよいと考える。しかし、同じ話を目で追う人々は、今は何も起きていないと同じ瞬間に感じて、いっしょに目を閉じやすく、しかもそのことに気づかない。その瞬間の出来事は隣の人も見のがしているので、隣の人の話は、自分が見のがしたかどうかを確かめる役に立たないということ。",
        parts: [
          ["ふつう、たよりにしていること", "隣の人（ほかの人）も同じものを見たということ"],
          ["blinks when you blink の中身", "同じ話を追う人は、何も起きていないと同じ時に感じて、いっしょに目を閉じる（第 3 段落）", "refer"],
          ["気づかないこと", "目を閉じて見のがしたことに、本人も気づいていない"],
          ["no witness at all と言えるわけ", "同じ瞬間を見のがしているので、自分の見のがしを正してもらえない", "neg"]],
        bad: [
          ["まばたきの多い人は、大事な場面を見のがすので、証人として信用できないということ。", "まばたきの多さではなく、「あなたがまばたきするときに」まばたきすることが問題です。自分と違う時に目を閉じる人なら、自分の見のがした所を見ているかもしれません。"],
          ["人はみな同じ時にまばたきをするので、だれも何も見ていないということ。", "話が広すぎます。同時になりやすいのは、同じ話を目で追っていて、何も起きていないと感じる瞬間です。隣の人の証言をあてにできないわけも、書く必要があります。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) のように言えるのはなぜか。王の日記がどのようなものだったかを示し、手品を見ていた人々と王とに共通することもわかるように、日本語で説明しなさい。", len: [120, 190],
        model: "王の日記は、狩りや接見、儀式、旅行など、自分のしたことを書きとめるもので、その日には書くべきことが一つもなかったから。手品を見る人々は、コインが現れて手品が終わったと思ったとき、次の仕掛けに気づかなかった。王も同じように、自分の追っている事がらだけを「出来事」と数えていたので、その外で起きた大事件は「何もない」になったのである。",
        parts: [
          ["日記の中身", "狩り、接見、儀式、旅行など、王が自分のしたことを書く記録"],
          ["that diary にとって correct と言えるわけ", "その日は、その日記に書くようなことが何もなかった（世の中で何も起きなかったという意味ではない）", "refer"],
          ["手品を見る人々の場合", "手品は終わった、今は何も起きていないと思ったときに、次の仕掛けが行われていた"],
          ["共通すること", "何を「出来事」と数えるかが先に決まっていて、その外で起きていることは「何もない」になる", "idiom"]],
        bad: [
          ["王は、その日にパリで起きたことをまだ知らなかったので、「何もない」と書いても間違いではなかったから。", "知っていたかどうかは、本文に書かれていません。本文が言うわけは、日記が狩りや儀式の記録だったことです。a decision, made before we looked（見る前に決めていたこと）にも触れます。"],
          ["王も手品の客と同じように、まばたきをしていて、大事な事件を見のがしたから。", "王について言う blink は、たとえです。実際に目を閉じたのではなく、狩りや儀式を追っていたので、その外の出来事を数えに入れなかったということです。"]] }] }
);
