/* 二次の長文の追加 2 題（空所補充、説明、下線部和訳）。英文、設問、解答例はすべて自作。
   形は setsumei.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika5.md。
   読む順：setsumei.js より後、page.js・yomu.js より前に読む */
EIGO.setsumei.push(
  { id: "takeuma", title: "竹馬に乗ったアリ", topic: "動物の行動", lv: 2, min: 35, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "An ant leaves her nest in the Sahara and goes out to look for food. There is nothing to be seen but flat ground. She turns left, turns right, crosses her own track, and wanders about in this way [ア] she comes upon something to eat. Then she does something remarkable. She does not go back the way she came, but turns toward home, which is a small hole in the ground and quite out of sight, and runs to it in a nearly straight line.",
      "To do this she must know two things: the direction of the nest and its distance. The first was the easier to explain, for she takes her direction from the sky. The second was a puzzle. Perhaps she measured it by the energy she had used; but her judgment of distance is just as good [イ] she is carrying a load or nothing at all. Perhaps, like the honeybee, she watched the ground slide past beneath her; but she can judge distance even in complete darkness. That left her legs. The idea that an ant somehow counts her steps had been put forward as early as 1904, but a hundred years later nobody had yet tested it.",
      "In 2006 three scientists reported a very simple test. They had taught ants to walk along a narrow channel to a feeding place ten meters from the nest. There the ants were caught, and the length of their legs was changed. Some were given stilts, made of pig bristles and fixed on with glue; others had their legs cut short. The ants took up their food and set out for home as if nothing had happened, [ウ] these were not the legs on which they had come. But the channel in which they now found themselves was a second one, laid beside the first, and there was no nest in it. When an ant has gone as far as she thinks she should and finds no hole, she stops running straight ahead and begins to search, hurrying back and forth.",
      "Ants that had been left as they were began to search after about ten meters. The others went wrong. Those on stilts ran straight past that point and did not begin until they had gone about fifteen. Those with shortened legs began before they had gone six. {A|They had done just what they always did, and that was the very reason for their mistake.}",
      "The most telling result came later. The ants were put back into their nest, still on their new legs, and when they turned up at the feeding place again on one of the following days, they were tested a second time. Now both groups began to search at a little over ten meters, just like ants that nobody had touched. {B|What had misled them the first time was not that their legs were too long or too short but that they had gone out on one set of legs and come home on another; for a measure, however odd its length, will serve as well as any other so long as nobody changes it on the way.}",
      "Nobody supposes that the ant says numbers to herself. Something in her seems to keep a record of her steps, but the experiment does not tell us how. Still, it is worth noticing how we came to know even this much. The ants that got home safely had never told anyone how they measured the distance. We cannot learn much from a right answer [エ] we are also shown how it was reached. A wrong answer is more generous. The ants that ran on to fifteen meters taught us more than all the ants that ever found the hole.",
      "When I was six, I was allowed for the first time to go by myself from my grandmother's house to the shop at the end of her street. In my memory it had become a great journey. Last spring, after more than forty years, I came back and walked the same street again, and found myself at the door of the shop while I was still trying to remember how frightened I had been. I asked the old woman behind the counter whether the shop had ever been moved. It had not, she said. {C|I had come home on stilts.}"],
    gloss: [["channel", "（壁で囲んだ細い）通路"], ["stilts", "竹馬"], ["bristle", "（ブタなどの）かたい毛"], ["glue", "接着剤"]],
    pool: ["until", "whether", "although", "unless", "because", "wherever"],
    blanks: [
      { k: "ア", line: "She turns left, turns right, crosses her own track, and wanders about in this way [ア] she comes upon something to eat.", ok: "until",
        yes: "「食べ物に行き当たるまで、歩き回る」です。次の Then she does … で、見つけた後の話に変わります。",
        no: {
          whether: "whether は「〜かどうか」か「〜であろうと…であろうと」です。後ろに or … がなく、「行き当たるかどうか歩き回る」では、文がつながりません。",
          although: "「行き当たるけれども、歩き回る」となります。歩き回るのは、まだ見つけていないからです。",
          unless: ["「行き当たらない限り、歩き回る」と読みたくなりますが、unless は「〜でない限り」と条件を付ける語です。歩き回ることがいつまで続くかは、until で言います。次の文の Then も、見つけた時を受けています。", "word"],
          because: "「行き当たるので、歩き回る」となり、順番が逆です。食べ物を見つけるのは、歩き回った後です。",
          wherever: "「食べ物に行き当たる所ならどこでも、歩き回る」となります。食べ物に行き当たった後は、歩き回らずに、まっすぐ家へ走ります。" } },
      { k: "イ", line: "her judgment of distance is just as good [イ] she is carrying a load or nothing at all", ok: "whether",
        yes: "whether A or B で「A であろうと B であろうと」です。荷物があってもなくても正確なので、使った力で距離を測っているのではない、となります。",
        no: {
          although: "「荷物を運んでいるけれども」とすると、後ろの or nothing at all（何も運んでいない）が余ります。",
          unless: "「荷物を運んでいるか、何も運んでいないかでない限り」となります。どちらでもない場合はないので、意味が通りません。",
          because: ["「荷物を運んでいるので正確だ」とすると、後ろの or nothing at all とつながりません。or の前後に、反対の場合が並んでいます。", "coord"],
          wherever: "「荷物を運んでいる所ならどこでも」となります。場所の話ではなく、後ろの or nothing at all ともつながりません。" } },
      { k: "ウ", line: "The ants took up their food and set out for home as if nothing had happened, [ウ] these were not the legs on which they had come.", ok: "although",
        yes: "「来たときの足ではなかったのに、何もなかったかのように家へ向かった」です。足を変えられたことから予想される様子と、実際の様子が逆になっています。",
        no: {
          unless: "「来たときの足でないのでない限り」となります。足を変えられたことは、もう起きた事実なので、条件にはなりません。",
          because: ["「来たときの足ではなかったので」とすると、後ろの as if nothing had happened（何もなかったかのように）と合いません。足が変わったことは、平気で出発した理由になりません。", "attach"],
          wherever: "「来たときの足でない所ならどこでも」となり、意味が通りません。" } },
      { k: "エ", line: "We cannot learn much from a right answer [エ] we are also shown how it was reached.", ok: "unless",
        yes: "unless は「〜でない限り」です。「どうやって出した答えかも見せてもらわない限り、正しい答えからは多くを学べない」となり、前の文の、無事に帰ったアリが何も教えてくれなかった話に合います。until（〜までは）も形は入りますが、アに入るのが until だけなので、ここは unless です。",
        no: {
          because: ["「出し方も見せてもらえるので、学べない」となり、理由が逆です。出し方を見せてもらえるなら、学べるはずです。", "neg"],
          wherever: "「出し方も見せてもらえる所ならどこでも、学べない」となり、意味が逆です。" } }],
    qs: [
      { k: "A", kind: "setsumei", q: "下線部 (A) について、アリがいつもと同じことをしたのに間違えたのはなぜか。「いつもと同じこと」の中身を示し、竹馬を付けられたアリの場合を例にして、日本語で説明しなさい。", len: [90, 150],
        model: "アリは、行きに歩いた歩数を何らかの形で記録し、同じ歩数だけ歩けば巣に着くものとして帰る。竹馬を付けられたアリは、行きはもとの足で歩いたのに、帰りは足が長くなって一歩が大きくなった。そのため、いつもどおり同じ歩数を歩くと、巣までの距離より先へ行ってしまうから。",
        parts: [
          ["what they always did の中身", "行きと同じ歩数だけ歩いて、家に帰ろうとした（歩数で距離を測った）", "refer"],
          ["変わったこと", "えさ場で足を変えられたので、行きと帰りで足の長さが違う"],
          ["足と一歩の関係", "竹馬を付けると、一歩が長くなる"],
          ["mistake の中身", "同じ歩数で、行きより長く進み、巣までの距離（10 メートル）を通りこして 15 メートルほどまで行った"]],
        bad: [
          ["竹馬を付けられて、いつものようにうまく歩けなくなったから。", "They had done just what they always did と合いません。アリは、いつもどおりに歩いています。それがなぜ間違いになるのかを、歩数と一歩の長さから説明します。"],
          ["実験の通路には巣がなかったので、いつもどおりに走っても、巣を見つけられなかったから。", "足を変えなかったアリも、巣のない通路を走りましたが、10 メートルほどで探し始めました。間違いは、巣が見つからなかったことではなく、探し始めた場所が違ったことです。"]] },
      { k: "B", kind: "wayaku", q: "下線部 (B) を日本語に訳しなさい。",
        model: "最初のときにアリたちを誤らせたのは、足が長すぎたり短すぎたりしたことではなく、行きと帰りで違う足を使ったことだった。というのも、物差しというものは、その長さがどれほど変わったものであっても、途中でだれかが取りかえたりしない限り、ほかのどんな物差しにも劣らず役に立つからである。",
        parts: [
          ["What had misled them the first time", "What から time までが主語。「最初のときに、アリたちを誤らせた（間違えさせた）もの」", "subj"],
          ["was not that … but that", "not A but B。「〜ということではなく、…ということだった」", "neg"],
          ["had gone out on one set of legs and come home on another", "another は another set of legs。「ある足で出かけ、別の足で帰ってきた」「行きと帰りで足が違った」", "ellip"],
          ["for a measure", "for は「というのも〜だから」。measure は「物差し、測る物」", "word"],
          ["however odd its length", "「その長さがどれほど変わっていて（半端で）も」。however は「しかし」ではない", "order"],
          ["will serve as well as any other", "「ほかのどんな物差しとも同じくらい、役に立つ」", "comp"],
          ["so long as nobody changes it on the way", "「途中でだれも変えない限り」。「長い間」ではない", "idiom"]],
        bad: [
          ["…足が長すぎも短すぎもしなかったので間違えたのではなく、…", "not が打ち消すのは、that 節の中身ではなく、「それが原因だ」ということです。足が長すぎたり短すぎたりしたのは本当で、それが原因ではない、と言っています。"],
          ["…しかしながら、その長さは変わっていて、だれも途中で変えないほど長く、ほかの物と同じようによく仕える。", "however は、後ろに形容詞 odd が続くので「どれほど〜でも」です。so long as は「〜する限り」という条件で、長さの話ではありません。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) はどういうことか。筆者の体験のどこがアリの実験と似ているのかがわかるように、日本語で説明しなさい。", len: [110, 170],
        model: "筆者は、祖母の家から店までの道のりを、六歳の子どもの小さな足で歩いて、長い旅だったと覚えていた。大人になり、伸びた足で歩き直すと、あっけなく着いてしまった。道は変わっておらず、変わったのは、測る自分の足のほうである。もとの足で出かけ、竹馬で長くなった足で帰った、最初の実験のアリと同じだったということ。",
        parts: [
          ["もとの足に当たるもの", "六歳の時の小さな足（短い歩幅）で歩き、長い道のりだと覚えたこと"],
          ["stilts の中身", "大人になって足が伸び、一歩が長くなったこと", "idiom"],
          ["起きたこと", "覚えていた長さより、ずっと短く感じた（思っていたより早く店に着いた）", "refer"],
          ["変わっていないもの", "道や店は、もとのまま。変わったのは、自分のほう"],
          ["アリとの共通点", "行きと帰りで、距離を測る足が違っていたこと", "comp"]],
        bad: [
          ["四十年以上たって町の様子が変わり、道が短くなったように感じたということ。", "It had not, she said で、店は動いていないと言っています。変わったのは道のりではなく、歩く自分の足です。"],
          ["大人になって背が高くなり、竹馬に乗ったように、高い所から町を見渡せたということ。", "stilts を、目の高さの話と取っています。アリの実験の竹馬は、一歩を長くする物でした。筆者の話も、店までの道のりが短く感じられたという、距離の話です。"]] }] },

  { id: "narabi", title: "何も言わない並び順", topic: "順番と社会", lv: 3, min: 40, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "Write the names of ten people on a sheet of paper, one below another, and you have already said something about them. Readers will wonder why the first is first, and most of them will think that they can guess. There is a way of making such a list without saying anything, and we meet it so often, on class lists and at the back of books, that we have stopped noticing how odd it is. In alphabetical order Baker comes before Cooper for a reason that has nothing to do with either of them. It has to do with B and C, and why B should come before C nobody really knows.",
      "The scholars who put together the great encyclopedias of the Middle Ages knew of this way of arranging things, and for the most part they would not use it. An encyclopedia, as they saw it, was a mirror of the world, and in the world everything had its place. God came first, then the angels, and so on down to the plants and the stones. The alphabet would have put the angels before God, whose name in Latin begins with D. {A|The trouble with such an arrangement was not that it said something false but that it said nothing.} Even after the alphabet had won, there were some who could not forgive it. In 1803 the poet Coleridge was still complaining of encyclopedias whose arrangement was “determined by the [ア] of initial letters.”",
      "Now consider the young men who entered Harvard College in the middle of the eighteenth century. Some months after they arrived, the members of each new class were put in order, not by grades, and not by the alphabet, but by the supposed dignity of their families. The list was hung where everyone could see it. A student's place on it decided where he sat in class, at table, and in the chapel, and as a rule it was his until he left. In 1769 one father took [イ] because his son had been placed just below a boy whose father had become a justice of the peace more recently than he himself had. The college gave way; and the next year it gave up the whole system. From then on, the names of each new class were to stand in alphabetical order.",
      "What had once been the chief fault of the alphabet was now its chief [ウ]. {B|No father could complain that the alphabet had insulted his son, for it knew no more about one family than about another; and the very emptiness that had made it unfit to describe a world in which everything had its place made it the one order that could be accepted by people who no longer agreed on what those places were.}",
      "But is the alphabet really so empty? In economics it is the [エ] to name the authors of a paper in alphabetical order, and a paper by three or more people is often referred to by the name of the first author alone, the others having shrunk to “and others.” In 2006 two economists, Liran Einav and Leeat Yariv, published a study of the professors in the leading economics departments of the United States. In the top ten, those whose family names came early in the alphabet were more likely than their colleagues to hold a permanent post. In psychology, where authors are not usually named in this way, the two found nothing of the kind.",
      "Einav and Yariv suspected that the custom was behind the difference, but did not claim to have proved it. It would be unfair, in any case, to blame the alphabet, which knows as little about economists as it knew about the families of Harvard. Nor is anyone deceived, for every economist knows how the names came to stand as they do. My own guess is that people had been taking the name at the top for the most important one long before they began to arrange names by their letters, and that a habit does not die just because the reason for it has gone. {C|The alphabet had kept silent; it was the readers who went on hearing something.}",
      "My own family name begins with W, and I spent a good part of my school days waiting. One teacher, Mrs. Hale, used to read the class list from the bottom on Fridays. The boys and girls at the top thought this very unfair, and said so. She heard them out politely. If the order really meant nothing, she said, then it would mean nothing just as well the other way around."],
    gloss: [["dignity", "（家の）格"], ["chapel", "礼拝堂"], ["justice of the peace", "治安判事（地方の裁判を受け持つ役人）"]],
    pool: ["accident", "offense", "merit", "custom", "comfort", "effort"],
    blanks: [
      { k: "ア", line: "In 1803 the poet Coleridge was still complaining of encyclopedias whose arrangement was “determined by the [ア] of initial letters.”", ok: "accident",
        yes: "accident は、ここでは「偶然」です。どの文字で始まるかは、物事の中身と関係のないたまたまのことなので、それで並び方が決まるのは困る、という不満です。",
        no: {
          offense: "「最初の文字の罪」となります。文字が悪いことをしたという話は、出てきません。",
          merit: ["「最初の文字の長所」となります。文字によいところがあって並び方が決まるのなら、不満の中身になりません。前の文の could not forgive it とも合いません。", "attach"],
          custom: "「最初の文字の習慣」となります。習慣を持つのは人や社会で、文字ではありません。",
          comfort: "「最初の文字の心地よさ」となり、complaining（不満を言う）とつながりません。",
          effort: "「最初の文字の努力」となります。文字は努力しません。" } },
      { k: "イ", line: "In 1769 one father took [イ] because his son had been placed just below a boy whose father had become a justice of the peace more recently than he himself had.", ok: "offense",
        yes: "take offense で「腹を立てる」です。自分のほうが先に治安判事になったのに、息子が下に置かれたからです。",
        no: {
          merit: "take merit という組み合わせは使いません。「長所を取る」では、because の後ろともつながりません。",
          custom: "take custom で「腹を立てる」「文句を言う」という意味にはなりません。後ろの The college gave way（大学が折れた）にもつながりません。",
          comfort: ["take comfort（なぐさめを得る）という組み合わせはありますが、息子が下に置かれたことは、なぐさめになりません。次の The college gave way（大学が折れた）とも合いません。", "refer"],
          effort: "It takes effort（努力が要る）とはいいますが、人を主語にして「努力する」というときは make an effort です。" } },
      { k: "ウ", line: "What had once been the chief fault of the alphabet was now its chief [ウ].", ok: "merit",
        yes: "once（かつて）と now（今では）、fault（欠点）と merit（長所）が組になっています。何も言わないという同じ性質が、長所に変わりました。",
        no: {
          custom: "「いちばんの欠点が、いちばんの習慣になった」では、once と now の対比になりません。",
          comfort: ["「なぐさめ」は、受け取る人のものです。its chief comfort だと、アルファベット自身がなぐさめられることになります。fault と組になるのは、アルファベットの長所です。", "refer"],
          effort: "「いちばんの努力」となり、fault（欠点）と組になりません。" } },
      { k: "エ", line: "In economics it is the [エ] to name the authors of a paper in alphabetical order", ok: "custom",
        yes: "it is the custom to 〜で「〜するのが慣例（習わし）だ」です。後ろの In psychology, where authors are not usually named in this way（いつもはそう並べない心理学）と比べられています。",
        no: {
          comfort: "「名前を並べるのがなぐさめだ」となります。だれが何になぐさめられるのかが、どこにも書かれていません。後ろの心理学との対比にもなりません。",
          effort: "「並べるのが努力だ」となります。文字の順に並べるのに、努力は要りません。後ろの心理学との対比にもなりません。" } }],
    qs: [
      { k: "A", kind: "setsumei", q: "下線部 (A) について、such an arrangement が指すものを示し、それが「何も言わない」ことが、中世の学者たちにとってなぜ困ることだったのかを、日本語で説明しなさい。", len: [90, 150],
        model: "中世の学者にとって、百科事典は世界を映す鏡であり、神、天使から草木や石に至るまで、すべての物事が世界の中で占める位置を、並べ方で示すべきものだった。ところがアルファベット順は、名前の文字で並べるだけで、物事の位置については何も示さないから。",
        parts: [
          ["such an arrangement の中身", "物事を、アルファベット順（名前の文字の順）に並べること", "refer"],
          ["百科事典の役目", "世界を映す鏡。世界にある順序を、そのまま表すべきものだった", "idiom"],
          ["世界の順序の中身", "すべての物事に決まった位置がある（神、天使、…、草木、石の順）"],
          ["said nothing の中身", "文字の順は、物事の位置や上下について、何も示さない"]],
        bad: [
          ["アルファベット順だと、天使が神より上だという誤ったことを述べてしまうから。", "not that it said something false と打ち消されています。天使が先に来るのは、文字の順のためで、「天使が上だ」と言っているのではありません。上下について何も言わないことが、困るのです。"],
          ["アルファベット順では、どこに何が書いてあるかがわからず、調べにくいから。", "引きやすさの話は、本文に出てきません。学者が大事にしていたのは、世界の順序を映すことです。"]] },
      { k: "B", kind: "wayaku", q: "下線部 (B) を日本語に訳しなさい。",
        model: "アルファベットが自分の息子を侮辱したと文句を言える父親は、一人もいなかった。アルファベットは、どの家のことも同じように、何も知らないからである。そして、アルファベットは、まさにその中身のなさのために、すべての物事に決まった位置がある世界を描くのには向かなかったのだが、その同じ中身のなさのおかげで、それぞれの位置がどこなのかについてもう意見が合わなくなった人々にも受け入れられる、ただ一つの並べ方になったのである。",
        parts: [
          ["No father could complain", "「文句を言える父親はいなかった」「どの父親も文句を言えなかった」", "neg"],
          ["it knew no more about one family than about another", "it はアルファベット。「どの家についても、ほかの家と同じく知らない」。ある家をほかより多く知っていることはない、でもよい", "comp"],
          ["the very emptiness that had made it unfit", "主語は emptiness。unfit は「不向きな」。「アルファベットを不向きにしていた、まさにその中身のなさ（空っぽさ）が」", "subj"],
          ["a world in which everything had its place", "「すべての物に、決まった（それぞれの）位置がある世界」", "attach"],
          ["made it the one order", "前の made と別の、文全体の動詞。「それを、ただ一つの順番（並べ方）にした」。「〜のおかげで、…になった」と開いてもよい", "voc", "natural"],
          ["that could be accepted by people who no longer agreed", "「もう意見が合わなくなった人々に（も）受け入れられる」", "mood"],
          ["what those places were", "those places は、物事がそれぞれ占める位置。「その位置がどこ（どんなもの）なのか」", "refer"]],
        bad: [
          ["…一つの家のことを、もう一つの家のことよりも多くは知らなかった。…まさにその空虚が、すべてがその場所を持つ世界を作り、それを一つの順番にした。", "前半は、no more A than B を一方の家だけの話にしています。どちらの家も同じように知らない、ということです。後半は、made が 2 つある形を読み違えています。初めの made は that の節の中、後の made が文全体の動詞です。"],
          ["…もはや賛成しない人々によって、それらの場所が何であるかが受け入れられる順番にした。", "agreed on what those places were を切り離しています。what 以下は on の目的語で、「その位置がどこなのかについて、意見が合う」です。受け入れられるのは the one order です。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) で筆者が言おうとしているのは、どういうことか。readers が「聞き」続けたものの中身を明らかにし、本文の経済学者の例を使って、日本語で説明しなさい。", len: [120, 190],
        model: "アルファベット順は、並んだ人の優劣について何も示していない。それなのに読む人のほうが、先にある名前ほど重要だという意味を、昔からの習慣で受け取り続けたということ。経済学では、論文の著者を慣例で文字の順に並べているだけなのに、上位十の学科では、名字の文字が早い人ほど、終身の職に就いていることが多かった。",
        parts: [
          ["kept silent の中身", "アルファベット順は、並んだ人の優劣や重要さについて、何も示していない", "idiom"],
          ["hearing something の中身", "先にある名前の人のほうが重要だ、という意味を受け取ること", "refer"],
          ["went on の中身", "文字で並べるようになる前からの習慣が、理由がなくなった後も残っている"],
          ["経済学者の例", "著者名は文字の順に並べるだけなのに、上位 10 の学科では、名字の文字が早い人のほうが、終身の職に就いていることが多かった。わけを書くなら「〜のせいだと考えられている」まで。証明されたように言い切ると、[6] の did not claim to have proved it と合わない"]],
        bad: [
          ["アルファベットは人を差別しないので、経済学でも、名前の順番によって差が出ることはなかったということ。", "後半の it was the readers who went on hearing something を落としています。経済学では、名字の文字の早い人と遅い人とで、差が見つかっています。"],
          ["経済学者たちが、名前の並び方のきまりを知らず、先にある人が優れていると思い込んだということ。", "every economist knows how the names came to stand as they do と合いません。きまりを知っていても、先の名前を重く見る習慣が残っている、というのが筆者の考えです。"]] }] }
);
