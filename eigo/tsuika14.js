/* 二次の追加：下線部和訳 1 題（chouritsu）と、和文英訳 1 題（k-home）。英文、日本語の文、設問、訳例はすべて自作。
   形は wayaku.js と waei.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika14.md。
   読む順：wayaku.js、waei.js、tsuika4.js より後、page.js・kaku.js より前に読む。
   [1]〜[4] は段落の番号（和訳の題は、画面では段落が 1 つに続いて出るため） */
EIGO.wayaku.push(
  { id: "chouritsu", title: "年に一度の調律", topic: "音楽と数", lv: 3, min: 20, syn: ["相関", "語義・比喩", "挿入", "譲歩", "否定", "関係詞", "関係詞の重なり", "形式主語・目的語", "省略"],
    pre: "[1] Once a year a woman named Mrs. Hale comes to tune the piano my grandmother left me. When she had finished this spring, I told her how good it was to have it right again. “It isn't right,” she said, putting away her tools. “It's a little wrong everywhere. That is what you pay me for.”\n[2] She sat down again and explained. Start from C, she said, and tune G so that the two go perfectly together. Then tune D to go perfectly with G, A with D, and so on up the keyboard. After twelve steps you ought to arrive at another C, and you do not. You arrive a little too high, always by the same amount. It is not the fault of your ear, or of the piano, but of the numbers behind the notes. And that small error has to go somewhere.\n[3]",
    u: "Just as a carpet that is too big for a room can be made to lie flat in one corner only by being allowed to rise in another, so the error, which no tuner, however good her ear, has ever managed to get rid of, could for centuries be kept small in the keys that composers liked best only by being left to grow large in those which it was hoped nobody would ever use.",
    post: "If you played in one of those, Mrs. Hale said, the instrument howled. People called it the wolf.\n[4] We no longer keep wolves. On a modern piano the error is spread over every key, so thinly that hardly anyone notices it. “People think I take the wrong notes out,” she said. “I only see to it that every key gets its fair share.” Then she played two notes together and told me to listen, and I heard a slow beating, like something breathing inside the sound. I had lived with that piano for thirty years and had never noticed it before. I have thought of her since, in meetings at work, when we go on looking for a plan that will cost nobody anything.",
    gloss: [["tune", "（楽器の）音の高さを合わせる、調律する。tuner は調律師"], ["C, G, D, A", "ド、ソ、レ、ラの音"], ["keyboard", "けん盤"], ["key", "（ここでは）調。ハ長調、ト長調などの「調」"], ["howl", "（オオカミなどが）ほえる"], ["see to it that 〜", "〜となるように取り計らう"], ["beating", "（音の）波うち"]],
    marks: [["主語", "the error"], ["動詞", "could for centuries be kept"]],
    bone: { q: "下線部全体の、主節の主語と動詞はどれですか。", opts: [
      { sv: ["the error", "could be kept"], ok: 1, why: "Just as … another, までは「〜のと同じように」という前置きで、so の後ろから主節です。the error と could の間には、which … get rid of が割り込んでいます。外すと the error could be kept small（ずれは小さくおさえられた）が残ります。" },
      { sv: ["a carpet", "can be made"], c: "idiom", why: "Just as のまとまりの中の、主語と動詞です。Just as A, so B は「A と同じように、B」で、言いたいことは so の後ろの B にあります。" },
      { sv: ["no tuner", "has managed"], c: "order", why: "which で始まり、コンマではさまれた割り込みの中の、主語と動詞です。the error の説明なので、外しても文の骨組みは残ります。" },
      { sv: ["composers", "liked"], c: "attach", why: "that composers liked best は、the keys を後ろから説明する節です。「作曲家がいちばん好んだ調」という、名詞のまとまりの一部です。" } ] },
    link: { name: "かかり先", q: "which it was hoped nobody would ever use の use の後ろには、もともと何があったと考えられますか。本文の意味に合うものを選んでください。", opts: [
      { en: "those", ok: 1, why: "which は those（＝ those keys）を受け、use の目的語です。もとの形に戻すと it was hoped that nobody would ever use those keys（それらの調は、だれも使わないことが望まれていた）です。it was hoped が、which と nobody の間に入っています。" },
      { en: "it", c: "refer", why: "it は was hoped の主語の場所をうめる語で、中身は後ろの nobody would ever use の部分です。「それを使う」と読むと、which の役目がなくなります。" },
      { en: "the error", c: "attach", why: "which は、すぐ前の those を説明しています。「ずれを使う」では、意味も通りません。" },
      { en: "the keys that composers liked best", c: "attach", why: "those は「ほかの調」を指し、the keys that composers liked best と対になっています。好まれた調を、だれも使わないように望むのでは、話が合いません。" } ] },
    mean: { name: "語義", q: "じゅうたんが別の隅で持ち上がること（rise in another）は、調律の話では、どんなことを表していますか。", opts: [
      { t: "使ってほしくないと思われていた調で、音のずれが大きくなること", ok: 1, why: "Just as と so の後ろは、同じ形で並んでいます。lie flat in one corner と be kept small in the keys that composers liked best が対になり、rise in another と grow large in those … が対になります。" },
      { t: "作曲家がいちばん好んだ調で、音のずれが大きくなること", c: "attach", why: "作曲家が好んだ調は、平らになる隅（one corner）のほうに当たります。そこでは、ずれは小さくおさえられていました。" },
      { t: "使ってほしくないと思われていた調で、音が全体に高くなること", c: "idiom", why: "rise を、音の高さの話として受け取っています。持ち上がるのは、余ったじゅうたんです。調律の話で余っているのは、音のずれです。" },
      { t: "調律師の耳がよくなり、音のずれがなくなること", c: "voc", why: "left to grow large は「大きくなるままにしておかれる」で、なくなることではありません。じゅうたんも、余った分は、場所が変わるだけです。" } ] },
    slip: { lines: [
      { t: "部屋に対して大きすぎるじゅうたんは、別の隅で持ち上がるのを許してはじめて、一つの隅で平らに敷ける。それと同じように、", c: "idiom", why: "Just as A, so B を「A と同じように、B」とし、only by を「〜してはじめて」とした、正しい訳です。so は「だから」ではありません。" },
      { t: "音のずれは、どんなに耳のよい調律師でも、めったになくすことができなかったのだが、", bad: 1, c: "neg", fix: "no tuner … has ever managed は「なくせた調律師は、一人もいない」です。「めったに〜ない」では、たまにはなくせたことになります。ずれは耳のせいではなく、いつも同じだけ出るという、前の段落の話とも合いません。", right: "音のずれは、どんなに耳のよい調律師も、なくせたためしがなく、" },
      { t: "何世紀もの間、作曲家がいちばん好んだ調で、それを小さくおさえておくには、", c: "attach", why: "for centuries は could be kept にかかります。that composers liked best は the keys の説明で、liked は過去なので「好んだ」です。" },
      { t: "ほかの調で、それが大きくなるのを、そのままにしておくしかなかった。", c: "voc", why: "leave the error to grow large（ずれが大きくなるままにしておく）を受け身にした being left to grow large を、「〜しておく」と開いた、正しい訳です。" },
      { t: "ほかの調とは、だれも使わないでくれればよいと思われていた調である。", c: "refer", why: "those を「ほかの調」とし、it was hoped を「〜ならよいと思われていた」とした、正しい訳です。長い説明を、別の文に分けています。" } ] },
    model: "部屋に対して大きすぎるじゅうたんは、別の隅が持ち上がるのを許してはじめて、一つの隅を平らにすることができる。それと同じように、音のずれは、どんなに耳のよい調律師も、なくせたためしがなく、何世紀もの間、作曲家がいちばん好んだ調でそれを小さくおさえておくには、だれも使わないでくれればよいと思われていた調で、それが大きくなるままにしておくしかなかった。",
    parts: [
      ["Just as … so the error", "「〜のと同じように、音のずれは」。so を「だから」、just as を「ちょうど〜したとき」としない。the error は「誤差」「狂い」でもよい", "idiom"],
      ["can be made to lie flat in one corner only by being allowed to rise in another", "「別の隅が持ち上がるのを許すことによってだけ、一つの隅を平らにできる」。another の後ろに corner が省かれている。「許さなければ、平らにできない」でもよい", "ellip"],
      ["which no tuner, however good her ear, has ever managed to get rid of", "「どんなに耳のよい調律師も、なくせたためしがない」。「だれも〜ない」の意味が要る。good の後ろに is を補って読む。her は「彼女の」と訳さなくてよい", "neg"],
      ["could for centuries be kept small", "主節の動詞。「何世紀もの間、小さくおさえておくことができた（のは）」。主語は the error で、調律師や調ではない", "subj"],
      ["the keys that composers liked best", "「作曲家がいちばん好んだ調」。key は、けん盤の「キー」や「かぎ」ではない", "word"],
      ["only by being left to grow large", "「それが大きくなるままにしておくことによってだけ」。only の意味（〜しかない、〜だけ）が要る", "voc"],
      ["those which it was hoped nobody would ever use", "「だれも使わないでくれればよいと思われていた調」。those は調。「だれも使わないことが望まれていた」でもよい。it を「それ」と訳さない", "attach"] ] }
);
EIGO.waei.push(
  { id: "k-home", title: "ほめられると困る人", topic: "和文英訳", lv: 3, min: 18, syn: ["口語", "主語なし", "慣用句・比喩", "一般論の人", "強調・限定", "文末のぼかし"],
    ja: "人にほめられると、つい「いえ、たいしたことは」と打ち消してしまう。謙虚なつもりでいたのだが、それでは相手の見る目を疑っているのと同じではないかと友人に言われ、返す言葉がなかった。贈り物をもらって、その場で突き返す人はいないだろう。ほめ言葉も、ありがとうと言って受け取ればよいだけのことなのに、その一言がなかなか出てこない。",
    sv: { q: "最後の「その一言がなかなか出てこない」を、（主語）（動詞）hard to say “thank you.” の形の英文にします。「+ it」は、動詞の後ろに形式目的語の it を置くという印です。文法も意味も正しい組はどれですか。", opts: [
      { sv: ["I", "find + it"], ok: 1, why: "言えずに困っているのは「私」です。find it hard to do で「〜するのを難しいと感じる」となります。it は動詞の一部ではなく、後ろの to say 以下の代わりに置いた目的語です。It is hard for me to say “thank you.” と言っても正しい英文です。" },
      { sv: ["I", "am"], k: "bunpo", c: "esubj", why: "A is hard to say は「A は、言うのが難しい」で、A は言われるもの（言葉）です。I am hard to say とすると、「私」が、口に出して言われるものになります。" },
      { sv: ["Those words", "are"], k: "bunpo", why: "主語の Those words が、say の目的語の役目もします。そのため、say の後ろには何も置けません。Those words are hard to say. で終われば、正しい英文です。" },
      { sv: ["My friend", "finds + it"], k: "imi", c: "esubj", why: "文法は正しい形ですが、「友人は、ありがとうと言うのを難しいと感じている」となります。友人は、2 文目で私に意見を言った人です。" } ] },
    iikae: [
      { q: "「相手の見る目を疑っているのと同じ」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "ほめてくれた人の、よしあしを見分ける力を、信じていないのと同じ", ok: 1, why: "「見る目がある」は、よしあしを正しく見分けられることです。doubt their judgment や、think that they are a poor judge と書けます。" },
        { t: "ほめてくれた人が、本当は思っていないことを言ったと、考えているのと同じ", k: "imi", why: "doubt that they meant it の意味です。疑っているのは、相手が正直かどうかではなく、相手の見方が正しいかどうかです。" },
        { t: "ほめてくれた人の目が、よく見えていないと、心配しているのと同じ", k: "imi", why: "「目」をそのまま eyes や eyesight と訳した読みです。視力の話になります。" },
        { t: "ほめてくれた人が、自分をどんな目で見ているのかを、気にしているのと同じ", k: "imi", why: "how they look at me の意味です。「見る目」は、ここでは目つきや視線ではなく、よしあしを見分ける力です。" } ] },
      { q: "「贈り物をもらって、その場で突き返す人はいないだろう」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "贈り物をもらってすぐに、いらないと言って返す人は、いないはずだ", ok: 1, why: "「その場で」は「すぐに」、「突き返す」は「受け取らずに返す」です。nobody would hand back a gift as soon as they received it のように書けます。だれにでも当てはまる話なので、nobody や you を主語にします。" },
        { t: "もらった贈り物を、もらった場所まで返しに行く人は、いないはずだ", k: "imi", why: "「その場」を at that place と、場所の意味に取っています。「その場で」は、時を表し、on the spot や right away に当たります。" },
        { t: "贈り物をもらってすぐに、お返しの品を渡す人は、いないはずだ", k: "imi", why: "give something in return（お返しをする）の意味です。「突き返す」は、もらった物そのものを、受け取らずに返すことです。" },
        { t: "贈り物をもらったのに、すぐに人にあげてしまう人は、いないはずだ", k: "imi", why: "give it away（人にあげてしまう）の意味です。「突き返す」の相手は、くれた本人です。" } ] } ],
    err: { lines: [
      { t: "When people praise me, I always end up saying, “Oh, it was nothing.”", why: "end up 〜ing は「結局〜することになる」で、「つい〜してしまう」に当たります。いつものことなので、現在形です。" },
      { t: "I thought I was being modest, but a friend told that it was the same as doubting the other person's judgment,", bad: 1, k: "bunpo", fix: "tell は、すぐ後ろに「だれに」が要ります。told me that とするか、said that とします。「言われ」に「私に」が書かれていないので、英文でも me を落としがちです。", right: "I thought I was being modest, but a friend told me that it was the same as doubting the other person's judgment," },
      { t: "and I could not think of anything to say in reply.", why: "「返す言葉がなかった」を「返事に言うことを、何も思いつけなかった」と考えています。前の行とは、コンマと and でつながっています。" },
      { t: "Nobody would hand back a gift as soon as they received it.", why: "nobody を受ける代名詞は、男女を決めずに they とできます。would は「（もし、もらったとしても）〜しないだろう」という想像です。" },
      { t: "With praise, too, I only have to say “thank you” and accept it, but those two words do not come easily.", why: "only have to 〜 は「〜しさえすればよい」です。come easily は「楽に出てくる」で、「なかなか出てこない」を否定の形で書いています。" } ] },
    models: [
      ["英訳例 1", "When people praise me, I always end up saying, “Oh, it was nothing.” I thought I was being modest, but a friend told me that it was the same as doubting the other person's judgment, and I could not think of anything to say in reply. Nobody would hand back a gift as soon as they received it. With praise, too, I only have to say “thank you” and accept it, but I find it very hard to say those two words."],
      ["英訳例 2", "Whenever someone says something nice about me, I find myself saying that it was no big deal. I believed that this was modesty. One day, however, a friend said to me, “Aren't you really saying that the person who praised you is a poor judge?” I had no answer. If you were given a present, you would never push it back at the giver on the spot. A kind word should be accepted in the same way, with a simple “thank you,” and yet I can never quite bring myself to say it."]],
    parts: [
      ["人にほめられると", "when people praise me、when I am praised など。いつものことなので現在形。「人」は people や someone で、a person とすると、だれか一人の話に見える", "homerareru", "goho"],
      ["つい「いえ、たいしたことは」と打ち消してしまう", "言いさした後ろに「ありません」を補う。I always end up saying it was nothing、I find myself saying it was no big deal など。“No, big thing” のように、語を並べるだけにしない。「つい」は、いつもそうなると伝われば、always だけでもよい", "uchikesu", "imi"],
      ["謙虚なつもりでいたのだが", "「自分は謙虚にしていると思っていた」。I thought I was being modest など。友人に言われる前の思いなので過去にする（had thought でもよい）", "etense", "bunpo"],
      ["相手の見る目を疑っているのと同じではないか", "「見る目」は、よしあしを見分ける力。doubting their judgment、saying that they are a poor judge など。eyes や eyesight としない。「〜ではないか」は、友人の意見だとわかれば、断定の形でもよい", "mirume", "imi"],
      ["友人に言われ", "a friend told me that 〜、a friend said that 〜、I was told by a friend that 〜 など。told の後ろの me を落とさない。I was said とはできない", "iwareru", "bunpo"],
      ["返す言葉がなかった", "I could not think of anything to say in reply、I had no answer、I did not know what to say など。「返す」を return と直訳しない", "kaesu", "imi"],
      ["贈り物をもらって、その場で突き返す人はいないだろう", "一般の人の話。nobody would hand back a gift as soon as they received it、you would never 〜 on the spot など。「突き返す」を give something in return（お返しをする）としない", "tsukikaesu", "imi"],
      ["ありがとうと言って受け取ればよいだけのことなのに", "「〜しさえすればよい」。I only have to 〜、all I have to do is (to) 〜 など。「なのに」は but や and yet で出す。受け取るものが、ほめ言葉だとわかるように書く", "dake", "imi"],
      ["その一言がなかなか出てこない", "「ありがとう」が、すぐには言えない。I find it hard to say it、those words do not come easily など。I am hard to say としない。一言を one word とすると、thank you は 2 語なので合わない", "hitokoto", "bunpo"] ] }
);
