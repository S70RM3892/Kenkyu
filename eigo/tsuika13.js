/* 二次の追加：下線部和訳 1 題（tamago）と、長文 1 題（shoubou）。英文、設問、訳例、解答例はすべて自作。
   形は wayaku.js と setsumei.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika13.md。
   読む順：wayaku.js と setsumei.js より後、page.js・yomu.js より前に読む。
   [1]〜[4] は段落の番号（和訳の題は、画面では段落が 1 つに続いて出るため。長文は段落ごとに分かれて出るので付けない） */
EIGO.wayaku.push(
  { id: "tamago", title: "隣の家から借りた卵", topic: "近所づきあい", lv: 3, min: 18, syn: ["譲歩", "形式主語・目的語", "指示内容", "省略", "関係詞", "強調構文", "挿入"],
    pre: "[1] The week we moved to the village, I ran out of eggs while I was making supper, and the woman next door, Mrs. Ames, lent me three. The next morning I bought a dozen, took three of them over to her, and thanked her. She looked at them for a moment, said that I really needn't have, and closed the door. For a month after that she was perfectly polite to me, and nothing more.\n[2] My aunt, who had lived in villages all her life, laughed when I told her. You never take back the same number, she said. You take back four, or two and a jar of jam. Four seemed to me foolish, and two hardly honest, and I said so. I have since come around to her view.\n[3]",
    u: "However honest it may seem to give back exactly what you have borrowed, to do so is to treat your neighbor as you would a shop, which wants nothing more from you once the bread is paid for; and it is only as long as one of you still owes the other something, be it no more than an egg, that either of you has a reason to knock at the other's door.",
    post: "The Sunday after I talked to my aunt, I took Mrs. Ames a cake. The plate came back on Wednesday with six pears on it.\n[4] I have lived next door to her for nineteen years now, and I could not tell you which of us is ahead. On the evening of the day my son left for college, she came to the door with a cup in her hand and asked if I could spare her a little sugar. I filled the cup. I had been in her kitchen that morning, and had seen two full bags of sugar on the shelf.",
    gloss: [["dozen", "12 個"], ["needn't have", "そんなことをしなくてもよかったのに"], ["polite", "ていねいな、礼儀正しい"], ["jar", "びん"], ["come around to 〜", "（考えを変えて）〜に賛成するようになる"], ["pear", "洋ナシ"], ["spare", "（余っている物を）分けてやる"]],
    marks: [["主語", "to do so"], ["動詞", "is"]],
    bone: { q: "セミコロン（;）までの部分で、主節の主語と動詞はどれですか。", opts: [
      { sv: ["to do so", "is"], ok: 1, why: "However honest … borrowed, までは、「どんなに〜に見えようとも」という譲歩のまとまりです。その後の to do so（そうすること）が主語で、is が動詞です。To do so is to treat … で「そうすることは、…扱うことだ」となります。" },
      { sv: ["it", "may seem"], c: "order", why: "However ＋形容詞 ＋主語＋動詞は「どんなに〜でも」という、前置きのまとまりです。文の中心は、コンマの後ろにあります。" },
      { sv: ["you", "have borrowed"], c: "attach", why: "what you have borrowed（借りた物）の中の、主語と動詞です。give back の目的語の一部で、文の中心ではありません。" },
      { sv: ["a shop", "wants"], c: "subj", why: "wants の主語は which で、a shop を後ろから説明しているだけです。a shop は would の後ろの目的語で、主節の主語にはなりません。" } ] },
    link: { name: "省略", q: "as you would a shop の would の後ろには、どの語句が省かれていますか。", opts: [
      { en: "treat", ok: 1, why: "すぐ前の treat your neighbor と同じ形のくり返しなので、treat が省かれています。戻すと as you would treat a shop（店を扱うときのように）です。your neighbor と a shop が、どちらも treat の目的語として並びます。" },
      { en: "be", c: "ellip", why: "「あなたが店であるかのように」となり、店の側に立つのがあなたになってしまいます。as の後ろで省かれるのは、前に出た動詞のくり返しです。" },
      { en: "give back", c: "attach", why: "give back は、前置きのまとまりの中の動詞です。主節の treat のほうが近く、「店を返す」では意味も通りません。" },
      { en: "borrow from", c: "ellip", why: "店では、借りるのではなく、お金を払って買います。後ろの the bread is paid for（パンの代金が払われる）とも合いません。" } ] },
    mean: { name: "語義", q: "it is only as long as から下線部の終わりまでは、結局、何を言っていますか。", opts: [
      { t: "少しでも借りが残っている間だけ、貸した人にも借りた人にも、相手の家をたずねるわけがある", ok: 1, why: "It is only … that 〜 は「…だけ、〜」と、間の語句を目立たせる形です。as long as は「〜の間は」、either of you は「二人のどちらにも」です。きっちり返してしまうと、たがいをたずねるわけがなくなる、ということです。" },
      { t: "少しでも借りが残っている間は、借りた人のほうだけに、相手の家をたずねるわけがある", c: "word", why: "either of you は「二人のうちのどちらでも」です。one of you（一方）が借りていれば、貸した側にも、たずねるわけができます。" },
      { t: "少しでも借りが残っている間は、貸した人も借りた人も、相手の家をたずねにくいものである", c: "natural", why: "「借りがあると気まずい」という思いこみで読んだ訳です。英文は has a reason to knock（戸をたたくわけがある）で、向きが逆です。" },
      { t: "すっかり借りを返し終わったときにだけ、貸した人も借りた人も、相手の家をたずねられる", c: "neg", why: "only がかかるのは as long as one of you still owes …（まだ借りている間）です。still（まだ）を落とすと、返し終わった後の話になってしまいます。" } ] },
    slip: { lines: [
      { t: "借りた分をちょうど返すのが、どれほど誠実なことに見えようとも、", c: "order", why: "However honest を「どれほど誠実に〜でも」とし、it が to give back 以下を受けると読んだ、正しい訳です。" },
      { t: "そうすることは、隣の人を、店を相手にするときと同じように扱うことである。", c: "ellip", why: "would の後ろに treat を補って、a shop を目的語にした、正しい訳です。" },
      { t: "店は、パンの代金が払われてしまえば、もうこちらに何も求めない。", c: "attach", why: "which は a shop を受けます。once は「いったん〜すれば」です。" },
      { t: "そして、借りているのが卵一個までの小さな物であるならば、", bad: 1, c: "setsuzoku-5", fix: "be it no more than an egg は、be を主語の前に出した形で、even if it is no more than an egg（たとえ卵一個にすぎなくても）と同じ意味です。「〜ならば」という条件にすると、借りが大きいときには戸をたたくわけがないことになり、「どんなに小さくても、借りがありさえすればよい」という筆者の考えと合いません。", right: "そして、借りているのがたとえ卵一個にすぎなくても、" },
      { t: "二人のうちの一方が、まだ相手に何かを借りている間だけ、", c: "idiom", why: "only as long as を「〜の間だけ」とし、owe A B を「A に B を借りている」とした、正しい訳です。" },
      { t: "二人のどちらにも、相手の家の戸をたたくわけがあるのである。", c: "word", why: "either of you を「どちらにも」とした、正しい訳です。It is … that の強調の形は、前の行の「〜だけ」に出ています。" } ] },
    model: "借りた分をちょうど返すのがどれほど誠実なことに見えようとも、そうすることは、隣の人を、店を相手にするときと同じように扱うことである。店は、パンの代金が払われてしまえば、もうこちらに何も求めない。そして、二人のうちの一方が、たとえ卵一個にすぎなくても、まだ相手に何かを借りている間だけ、二人のどちらにも、相手の家の戸をたたくわけがあるのである。",
    parts: [
      ["However honest it may seem to give back exactly what you have borrowed", "「借りた分（物）をちょうど返すのが、どれほど誠実に見えようとも」。it は to give back 以下を受ける", "order"],
      ["to do so is", "「そうすることは〜である」。do so は、借りた分をちょうど返すこと", "refer"],
      ["treat your neighbor as you would a shop", "「隣の人を、店を扱うのと同じように扱う」。would の後ろに treat が省かれている。店が隣の人を扱うのではない", "ellip"],
      ["which wants nothing more from you once the bread is paid for", "「（店は）いったんパンの代金が払われれば、もうそれ以上何も求めない」。which は a shop。once は「一度」「かつて」ではない", "attach"],
      ["it is only as long as one of you still owes the other something", "「二人の一方が、まだ相手に何かを借りている間だけ」。as long as は、ここでは「〜の間は、〜するかぎり」。後ろの that と組んで目立たせる形", "idiom"],
      ["be it no more than an egg", "「たとえそれ（借りている物）が卵一個にすぎなくても」。「卵一個までならば」という条件ではない", "setsuzoku-5", "mood"],
      ["either of you has a reason to knock at the other's door", "「二人のどちらにも、相手の家の戸をたたく（相手をたずねる）わけがある」", "word"] ] }
);
EIGO.setsumei.push(
  { id: "shoubou", title: "ワシントンから来た消防車", topic: "道具と社会", lv: 3, min: 45, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "On a Sunday in February 1904, a fire broke out in the middle of Baltimore. A strong wind was blowing, and before long the fire was more than the city's own firemen could deal with. The fire chief sent a telegram to Washington. Engines were put on a train, and a few hours after the fire had started they were in Baltimore. The men ran to the nearest hydrants, and there they stopped. The threads on their hoses were not the threads used in Baltimore, and the hoses could not be screwed on.",
      "There was nothing wrong with the hoses. In Washington they worked perfectly. Nor was there anything wrong with the hydrants, which Baltimore's own firemen were using without trouble. An inspector sent to look at the hoses in Washington and the hydrants in Baltimore would have gone home happy, for [ア] were in perfect order. {A|The fault lay somewhere in the miles between the two cities, where nobody was in charge.} The fire burned for thirty hours and destroyed some fifteen hundred buildings. How many of them could have been saved by hoses of the right kind, nobody can say.",
      "The difference had not come about through carelessness. Each maker of hydrants had a thread of its own, which made it hard for a customer to go to somebody else. A town chose a maker, and after that it bought hoses to match. When the government looked into the matter that year, some six hundred kinds of coupling were found to be in use around the country. [イ] of them was a mistake; every one did just what its own town had bought it to do. What was missing was a question that no town had any reason to ask itself: on the worst day we will ever have, who will come to help us, and what will they be carrying? Nor were towns the only ones to be surprised. Late in the same year there was a small fire at the government's Bureau of Standards, and it turned out, by the Bureau's own account, that the hoses in two of its buildings were of different kinds, and that the one kind could not be joined to the [ウ].",
      "The next year a national standard was agreed on: a coupling so many inches across, with so many threads to the inch. It did not have to be the best possible. It only had to be the same everywhere. Yet nine years later, of some eight thousand cities and towns in the country, fewer than three hundred were using it, and it is not hard to see why. {B|What a town gets for its money is not a better hose, since on an ordinary day the new one will do no more than the old one did, but the chance that strangers may be of some use to it on a day that may never come, and, what is harder still to explain to the people who pay, that it may be of some use to strangers.}",
      "In October 1991 a great fire broke out in the hills of Oakland, California, and engines hurried there from the surrounding towns. The standard was by then eighty-six years old. Many of the engines carried hoses with the standard coupling, two and a half inches across. Oakland's hydrants took a three-inch one. The city has since put this right, as Baltimore did, and that seems to be the usual way: first the fire, then the coupling.",
      "I used to tell this story as a joke about town councils. I no longer do, because I have come to think that [エ] of us lives in a town of this kind. We arrange our shelves, our days, our private names for things, and we test every part of the arrangement against the other parts, which we chose to match it. Naturally it passes every test. That something works at home is no sign that it would work for anyone else, and nothing at home will ever tell us so. We find out on the day when somebody comes to help.",
      "My father lived alone for eleven years after my mother died, and he managed very well. Last spring he broke his hip, and I took a week off from work and flew home to look after him. I am a good cook, and I am not afraid of housework. On the first evening I stood in his kitchen and opened one tin after another. The tin marked TEA was full of buttons. The tea was in the one marked SUGAR. His pills were in an egg cup behind the clock. “Everything's in its place,” he called from the bedroom, and so it was. He could have made supper there in the dark. {C|I had come four hundred miles, and my hose would not fit.} The next morning I bought a pack of labels. “What do I want those for?” he said. “I know what's in the tins.” I told him that that was just the trouble."],
    gloss: [["engine", "（ここでは）消防車"], ["hydrant", "消火栓（道にある、消火用の水の取り口）"], ["thread", "ねじの山（ここでは、その太さや間かく）"], ["screw 〜 on", "〜をねじで取りつける"], ["coupling", "（ホースなどの）つなぎ口の金具"], ["Bureau of Standards", "標準局（長さや重さなどの基準を決める国の役所）"], ["by 〜's own account", "〜自身の述べたところでは"], ["so many 〜", "これこれの数の〜"], ["to the inch", "1 インチにつき"], ["council", "議会"], ["break one's hip", "足のつけ根の骨を折る"], ["tin", "缶"]],
    pool: ["both", "other", "each", "none", "another", "neither"],
    blanks: [
      { k: "ア", line: "would have gone home happy, for [ア] were in perfect order", ok: "both",
        yes: "すぐ前の文までで、ワシントンのホースにも、ボルチモアの消火栓にも、悪い所はなかったと言っています。動詞が were なので、「両方とも」の both が入ります。",
        no: {
          other: "other を 1 語だけで「ほかのもの」という主語にすることはできません。the other か others の形にします。",
          each: "each は「それぞれ」で、単数として扱います。動詞が were なので合いません。",
          none: ["「どれも、きちんとした状態ではなかった」となります。前の There was nothing wrong と逆で、検査する人が満足して帰ることもありません。", "neg"],
          another: "another は「もう 1 つ別のもの」で、単数です。were と合わず、何の話かもわかりません。",
          neither: ["「どちらも、きちんとした状態ではなかった」となり、前の文と意味が逆になります。", "neg"] } },
      { k: "イ", line: "[イ] of them was a mistake; every one did just what its own town had bought it to do", ok: "none",
        yes: "them は、約六百種類のつなぎ口です。後ろで「どれも、自分の町がそのために買ったとおりの働きをしていた」と言うので、「まちがいは一つもなかった」となる none が入ります。",
        no: {
          other: "other of them という形はありません。",
          each: ["「どれもまちがいだった」となります。セミコロンの後ろの「どれもきちんと役目を果たしていた」と逆です。", "neg"],
          another: "「そのうちのもう一つが、まちがいだった」となります。前に、まちがいだった一つ目の話がなく、後ろの every one とも合いません。",
          neither: ["neither は、二つのものについて「どちらも〜ない」と言う語です。them は約六百種類なので、使えません。", "refer"] } },
      { k: "ウ", line: "the hoses in two of its buildings were of different kinds, and that the one kind could not be joined to the [ウ]", ok: "other",
        yes: "二つのうちの一方を the one、残りの一方を the other と言います。the other の後ろには kind が省かれています。一方の種類のホースが、もう一方の種類のホースにつながらなかった、となります。",
        no: {
          each: "each の前に the は付きません。",
          another: "another は an と other がくっついた語なので、前に the は付きません。二つのうちの残りは、決まった一つなので the other です。",
          neither: "neither の前に the は付きません。" } },
      { k: "エ", line: "I have come to think that [エ] of us lives in a town of this kind", ok: "each",
        yes: "後ろで We arrange our shelves …と、だれにでもある暮らし方の話が続きます。「私たちの一人一人が、こういう町に住んでいる」となる each が入ります。each of us は単数なので、動詞は lives です。",
        no: {
          another: "「私たちのうちのもう一人が」となります。前に一人目の話がなく、後ろの、だれにも当てはまる話ともつながりません。",
          neither: ["「私たち二人のどちらも、住んでいない」となります。二人だけの話ではなく、後ろの内容とも逆です。", "neg"] } }],
    qs: [
      { k: "A", kind: "setsumei", q: "下線部 (A) はどういうことか。The fault の中身を示し、nobody was in charge と言えるわけを第 3 段落（The difference … で始まる段落）から補って、日本語で説明しなさい。", len: [130, 200],
        model: "ワシントンのホースもボルチモアの消火栓も、自分の町で使うかぎり悪い所はなく、欠陥は、別々の町の物をつなごうとするとねじが合わないことにあった。しかし、どの町も、自分の選んだ会社の消火栓に合うホースを買っていただけで、大きな災害の日によその町から助けが来ることを考えるきっかけがなかったので、町どうしで合うかどうかに責任を持つ人はいなかったということ。",
        parts: [
          ["The fault の中身", "要る：二つの町のホースと消火栓は、ねじが合わず、つながらない。足りない：「二つの町の間に問題があった」だけで、何が合わないのかがない", "refer"],
          ["どちらかの町の物の故障ではないこと", "要る：欠陥は、二つの町の物をつなぐ所にある（「二つの町の間で合わない」と書けていれば、足りる）。あれば、なおよい：ホースも消火栓も、自分の町の中では、きちんと使えていた"],
          ["だれも気を配っていなかったわけ", "要る：どの町も自分の町の中で合う物を買うだけで、よその町の物と合うかどうかを考えるきっかけ（理由）がなかった。あれば、なおよい：会社ごとにねじがちがったこと、助けが要る大きな災害の日のこと。足りない：「不注意だった」（本文は、不注意のせいではないと言っている）"],
          ["nobody was in charge", "要る：「（町どうしで合うかどうかに）責任を持つ人がいなかった」。足りない：「係の人が留守だった」「途中に人がいなかった」", "idiom"]],
        bad: [
          ["ワシントンとボルチモアの間の道のりが長く、途中に責任者がいなかったので、消防車が着くのがおくれたということ。", "miles を、実際の道のりだけで読んでいます。消防車は数時間で着いています。欠陥は、二つの町の物をつなぐとき、はじめて表に出る「合わなさ」のことです。"],
          ["ボルチモアの消火栓が古く、手入れをする人がいなかったので、水が出なかったということ。", "本文は、消火栓に悪い所はなかったと言い、ボルチモアの消防士は問題なく使っていました。"]] },
      { k: "B", kind: "wayaku", q: "下線部 (B) を日本語に訳しなさい。",
        model: "町が金を払って手に入れるのは、前より良いホースではない。ふだんの日には、新しいホースも、古いホースがしていた以上のことはしないからである。手に入るのは、来ないかもしれない日に、よその人たちが町の役にいくらか立ってくれるかもしれないという見込みであり、さらに、金を出す人たちに説明するのがいっそうむずかしいことだが、町のほうがよその人たちの役にいくらか立つかもしれないという見込みなのである。",
        parts: [
          ["What a town gets for its money is not a better hose", "「町が金を払って手に入れるのは、（前）より良いホースではない」。What … money が主語", "subj"],
          ["since on an ordinary day the new one will do no more than the old one did", "「ふだんの日には、新しいホースも、古いホースがしていた以上のことはしないから」。since は「〜以来」ではなく理由", "comp"],
          ["but the chance that", "not A but B の B。「（手に入るのは）〜という見込み（可能性）だ」。chance は「好機」ではなく、that 以下がその中身", "word"],
          ["strangers may be of some use to it", "「よその（見知らぬ）人たちが、町の役にいくらか立つかもしれない」。it は a town。of use は useful と同じ", "refer"],
          ["what is harder still to explain to the people who pay", "間にはさまれた割り込み。「金を出す人たちに説明するのが、さらにむずかしいことだが」。still は「まだ」ではなく比較を強める", "order"],
          ["and … that it may be of some use to strangers", "この that も the chance につながる。「また、町のほうがよその人たちの役にいくらか立つかもしれないという（見込み）」", "coord"]],
        bad: [
          ["町が金のために得るのは良いホースではない。ふつうの日から、新しい物は古い物よりもう何もしないので。しかし、見知らぬ人が来ない日にそれを使う機会がある。…", "for its money は「払った金と引きかえに」です。since は理由、be of use to it は「町の役に立つ」です。but は not a better hose と組になる「〜ではなく…」で、「しかし」で切ると、手に入る物が何かが消えます。"],
          ["…そして、金を払う人々に説明するのがまだむずかしいのは、それが見知らぬ人々の役に立つかもしれないことである。", "what is harder still to explain … pay は、間にはさまれた割り込みです。最後の that は the chance につながり、「〜という見込み」がもう一つ並びます。it も「それ」で済ませず、「町が」と書きます。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) はどういうことか。my hose が何をたとえているのかを明らかにし、第 6 段落（I used to tell this story … で始まる段落）で筆者が述べている考えとのつながりがわかるように、日本語で説明しなさい。", len: [130, 200],
        model: "父の世話をしようと遠くから来た筆者は、家事の腕も手伝う気持ちもあるのに、物の置き場所が父にしかわからないので、役に立てなかったということ。父の台所は、父が一人で使う間は何の不便もなかったが、自分にとってうまくいくことは、ほかの人にも通じるしるしにはならない。そのことは、消防士たちが来たときと同じように、助けに来る人があって、はじめて明らかになった。",
        parts: [
          ["my hose がたとえるもの", "要る：父の世話をするために、筆者が持ってきたもの。「家事の腕」「手伝う力（気持ち）」「自分が身につけた、自分のやり方」の、どれでもよい。足りない：「ホース」のままで、何のたとえかがない", "idiom"],
          ["would not fit の中身", "要る：物の置き場所や缶の中身が父にしかわからず、手伝おうにも手伝えなかった。あれば、なおよい：缶や薬などの例", "refer"],
          ["父にとっては問題がなかったこと", "要る：父が一人で使う間は、困ることがなかった。あれば、なおよい：暗やみでも夕食が作れるほどだったこと"],
          ["第 6 段落とのつながり", "要る：自分の所でうまくいっていても、ほかの人にも通じるとはかぎらず、それは助けに来る人があってはじめてわかる。あれば、なおよい：火事の話とくらべること"]],
        bad: [
          ["筆者は四百マイルも旅をしてきたのに、持ってきたホースの大きさが、父の台所の水道に合わなかったということ。", "台所の場面に、本物のホースは出てきません。火事の話をたとえに使って、手伝う力があるのに役に立てないことを言っています。"],
          ["父が年をとって、物の置き場所をまちがえるようになっていたので、筆者は手伝うのに苦労したということ。", "父は、どこに何があるかをすべて知っていて、一人でうまく暮らしていました。悪いのは父でも筆者でもなく、父のやり方がほかの人に通じないことです。"]] }] }
);
