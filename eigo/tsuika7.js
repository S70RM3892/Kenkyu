/* 二次の追加 2 題（下線部和訳 1 題、長文 1 題）。英文、設問、訳例、解答例はすべて自作。
   形は wayaku.js、setsumei.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika7.md。
   読む順：setsumei.js より後、page.js・yomu.js より前に読む。
   sode の [1]〜[4] は段落の番号（画面では 1 つに続いて出るため） */
EIGO.wayaku.push(
  { id: "sode", title: "舞台の袖で待つ人", topic: "仕事と沈黙", lv: 3, min: 18, syn: ["倒置", "挿入", "強調構文", "省略", "比較", "指示内容", "関係詞", "長い主語"],
    pre: "[1] For nineteen years my aunt Ruth was the prompter at a small theater in our town. She sat on a kitchen chair at the side of the stage, just out of sight, with the script on her knees and a very small lamp beside her, and her job was to whisper the next few words to any actor who had forgotten them. As a child I felt sorry for her. It seemed to me a dull way to spend an evening, waiting for somebody to make a mistake.\n[2] When I was old enough to know better, I told her so, and she laughed. It was not the mistakes that wore her out, she said, but the pauses. A good play is full of them. A man is asked whether he has ever loved his wife, and for four or five seconds he says nothing at all, and those seconds are the best thing in the evening. She had marked every one of them in her script in pencil, but an actor on the stage does not go by the pencil. One night the four seconds would be six, and another night nine.\n[3]",
    u: "Not one word of hers, if all went well, would the audience hear, and yet it was on the evenings when all went well, she told me, that she worked hardest; for a silence that has been rehearsed and a silence that has not sound exactly alike, and to break the first is as great a crime as to leave the second unbroken.",
    post: "On a bad evening she might whisper three times. On a good one she decided, thirty or forty times before the curtain came down, not to.\n[4] My uncle is eighty-four now. He still tells stories at the dinner table, but names sometimes escape him, and he will stop in the middle of a sentence with his fork in the air. Last Sunday he stopped like that, and I, who had heard the story before, opened my mouth to help. My aunt did not even look at me. She only laid her hand on my arm, and we sat and waited until he went on. I still do not know which kind of silence it was. I think she did.",
    gloss: [["prompter", "（劇の）せりふを教える係"], ["go by", "〜に従う"], ["rehearse", "（劇などを）けいこする"]],
    marks: [["動詞", "would"], ["主語", "the audience"], ["動詞", "hear"], ["主語", "a silence that has been rehearsed and a silence that has not"], ["動詞", "sound"], ["主語", "to break the first"], ["動詞", "is"]],
    bone: { q: "最初の and の前までの部分で、主節の主語と動詞はどれですか。", opts: [
      { sv: ["the audience", "would hear"], ok: 1, why: "Not one word of hers は hear の目的語です。否定の語句が文の頭に出たので、would が the audience の前に来ています。もとの順に直すと、The audience would not hear one word of hers となります。" },
      { sv: ["Not one word of hers", "would hear"], c: "order", why: "文の頭の名詞を主語にすると、「言葉が聞く」となり、the audience の役目もなくなります。否定の語句で始まる文では、助動詞の後ろに主語をさがします。" },
      { sv: ["all", "went"], c: "attach", why: "if all went well（すべてうまくいけば）という、コンマにはさまれた割り込みの中の主語と動詞です。外しても、文は成り立ちます。" },
      { sv: ["all", "would hear"], c: "subj", why: "all は went の主語で、if の節は went well で終わっています。コンマで切れた後の would が、主節の始まりです。would の主語は、その後ろにあります。" } ] },
    link: { name: "省略", q: "a silence that has not の後ろに省かれている語はどれですか。", opts: [
      { en: "been rehearsed", ok: 1, why: "前の a silence that has been rehearsed と並ぶので、同じ語を戻します。「けいこで決めてあった沈黙」と「けいこで決めていなかった沈黙」の組です。" },
      { en: "sounded alike", c: "ellip", why: "後ろの sound を、has not と組にしています。has の後ろなら sounded の形になるはずです。sound は、2 つの沈黙を受ける、文全体の動詞です。" },
      { en: "been broken", c: "refer", why: "break は、この後で初めて出てきます。省けるのは、前に出てきた語です。" },
      { en: "gone well", c: "coord", why: "went well は、セミコロンの前の evenings の話です。has not と並んでいるのは、すぐ前の has been rehearsed です。" } ] },
    mean: { name: "指示内容", q: "to leave the second unbroken は、何をすることですか。", opts: [
      { t: "俳優がせりふを忘れて黙っているのに、教えずにいること", ok: 1, why: "the second は、2 つ並べたうちの後のほう、つまりけいこになかった沈黙です。せりふを忘れてできた沈黙なので、そのままにすると、劇が止まってしまいます。" },
      { t: "俳優がけいこのとおりに黙っているのを、じゃませずにおくこと", c: "refer", why: "けいこのとおりの沈黙は、the first です。それをそのままにするのは正しいことで、a crime（罪）にはなりません。" },
      { t: "俳優が同じ劇の中で 2 度目に黙ったときには、もう教えないこと", c: "word", why: "the second は「2 度目の」という回数の話ではありません。すぐ前に並べた 2 種類の沈黙の、後のほうを受けています。" },
      { t: "俳優が黙っている間に、観客に聞こえるほどの声を出すこと", c: "voc", why: "声を出すのは、沈黙を破ること（break）です。leave … unbroken は「破らないままにする」なので、向きが逆です。" } ] },
    slip: { lines: [
      { t: "すべてがうまくいけば、おばの言葉は、一言も観客の耳に入らない。", c: "order", why: "Not one word of hers を hear の目的語として読み、否定も出ている、正しい訳です。「観客は、おばの言葉を一言も聞かない」と同じ内容です。" },
      { t: "それなのに、おばがいちばん懸命に働いた夜には、すべてがうまくいったのだと、おばは話してくれた。", bad: 1, c: "attach", fix: "it was … that は強調の形で、目立たせているのは on the evenings when all went well です。もとの文は she worked hardest on the evenings when all went well で、「すべてがうまくいく夜に、いちばん懸命に働く」となります。ずれた訳では、懸命に働いたおかげでうまくいった、という話になります。", right: "それなのに、おばがいちばん懸命に働くのは、すべてがうまくいく夜なのだと、おばは話してくれた。" },
      { t: "というのも、けいこで決めてあった沈黙と、そうでない沈黙とは、まったく同じように聞こえ、", c: "ellip", why: "has not の後ろに been rehearsed を戻し、sound を文全体の動詞として読んだ、正しい訳です。" },
      { t: "前のほうの沈黙を破ることは、", c: "refer", why: "the first は、先に出てきた、けいこで決めてあった沈黙です。「けいこのとおりの沈黙を破ることは」と、中身を出してもかまいません。" },
      { t: "後のほうの沈黙を破らずにおくことと同じくらい、大きな罪だからである。", c: "comp", why: "as great a crime as 〜 は「〜と同じくらい大きな罪」です。比べているのは、to break と to leave の 2 つの行いです。どちらも出ている、正しい訳です。" } ] },
    model: "すべてがうまくいけば、おばの言葉は一言も観客の耳に入らないのだが、おばがいちばん懸命に働くのは、すべてがうまくいく夜なのだと、おばは話してくれた。というのも、けいこで決めてあった沈黙と、そうでない沈黙とは、まったく同じように聞こえ、前のほうを破ることは、後のほうを破らずにおくことと同じくらい、大きな罪だからである。",
    parts: [
      ["Not one word of hers", "hear の目的語。「おばの言葉を一言も聞かない」「おばの言葉は、一言も聞こえない」。hers は her words のことで、「彼女の」だけでは足りない", "order"],
      ["if all went well", "「すべてがうまくいけば」。当時、そのたびにそうだったという話で、「うまくいっていたら（実際は違った）」ではない", "katei-2", "mood"],
      ["it was on the evenings when all went well … that she worked hardest", "強調の形。「いちばん懸命に働くのは（働いたのは）、すべてがうまくいく夜だ」", "attach"],
      ["she told me", "コンマにはさまれた割り込み。「〜だと、おばは話してくれた」", "goku-8", "natural"],
      ["a silence that has been rehearsed and a silence that has not", "「けいこで決めてあった沈黙と、けいこになかった沈黙」。has not の後ろに been rehearsed を戻す", "ellip"],
      ["sound exactly alike", "sound は動詞で、主語は 2 つの沈黙。「まったく同じように聞こえる」「聞いただけでは区別がつかない」", "subj"],
      ["to break the first", "the first は、けいこで決めてあったほうの沈黙。「前者を破ること」でもよい", "refer"],
      ["as great a crime as to leave the second unbroken", "「後のほうを破らずにおくのと同じくらい、大きな（重い）罪だ」。比べる向きを逆にして「後のほうを破らずにおくのは、前のほうを破るのと同じくらい」としても、内容は変わらない", "comp"] ] }
);

EIGO.setsumei.push(
  { id: "banchi", title: "引き出しにしまった番号", topic: "家と国", lv: 2, min: 38, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "My grandmother's house had no number. To reach it, you went past the church, turned left at a mill that had burned down before I was born, and looked for what everyone called the blue door, which in my time was green. Then, in the year I turned twelve, the county decided to give every house in the valley a number, and a young man brought her a small white plate with 47 on it. She thanked him and put the plate away in a drawer. She had lived in that house for thirty years, she said, and had never once had any trouble finding it.",
      "I have since learned that she had history on her side. In 1770 the Empress Maria Theresa ordered a count of the people in her Austrian and Bohemian lands. Officials and army officers went from house to house, writing down who lived there, and a number was painted above each door. {A|Helping a stranger to find the right door was not what the people who had the numbers painted had in mind; what they wanted to know was not where a house stood but who lived in it, and how many of the men they found there would make good soldiers.}",
      "As a rule, the first house the officials came to was number 1, the next was number 2, and so on to the end of the village. A house that was built later was given the next number on the list, [ア] it happened to stand, so that 48 might turn up between 5 and 6. Within a generation the numbers said more about when a house had been built than about how to get to it. To the army, which had the list, that made no difference at all.",
      "It did not take people long to see [イ] such a number could mean for their sons. In some places they threw dirt at the new numbers or scratched them off the walls, and when the count was extended to Hungary, in the 1780s, an officer was killed. People had understood that a number over a door has its back to the family. It faces the street, and it speaks to whoever comes looking.",
      "Nothing shows this more plainly than a story that one historian tells, about a small house in Lower Austria, number 22. In 1771 the authorities, acting on a suspicion, for which they may have had good reason, [ウ] the people living there were thieves, had the house pulled down. The number, however, was saved. It was fixed to a stake driven into the ground where the house had stood. There was no longer a door to knock on; but there was a 22 on the list, and so, it seems, there had to be a 22 on the ground. We usually suppose that the number is there for the sake of the house. {B|Here it was the other way around.}",
      "And yet the numbers won, though it was not the army that won the battle for them. Toward the end of the century there were, in Vienna and its suburbs, twenty-nine houses [エ] name was the Golden Eagle, and a visitor could easily end up at the wrong one. A number, even if it was no help on the way, at least told you when you had arrived. As early as the 1770s people were putting the numbers of their houses in newspaper advertisements, and nobody had ordered them to. {C|The numbers had not changed, nor had the lists; what had changed was who might be expected to come looking, and a mark that had been hated so long as it could bring nobody to the door but a sergeant became, once it could bring a doctor or a letter from a son, something that no household wanted to be without.} To be found is what we dread when the wrong person is looking, and what we long for when the right one is.",
      "One night last winter, thirty years after she had put the plate away, my grandmother slipped on the kitchen floor and could not get up, but she managed to pull the telephone down by its cord. The woman who answered was forty miles away, and knew nothing of the mill or the blue door. “What number is the house?” she asked. “Forty-seven,” said my grandmother, who had not, as far as any of us knew, opened that drawer since the day she closed it. The plate is up now, though not on the house. When she came home from the hospital, she had me fix it to the gate. The house, she says, knows where it is."],
    gloss: [["mill", "粉をひく小屋"], ["county", "郡"], ["Bohemian", "ボヘミア（今のチェコの一部）の"], ["stake", "くい"], ["sergeant", "軍曹（兵士を率いる下級の軍人）"]],
    pool: ["what", "that", "whose", "wherever", "which", "how"],
    blanks: [
      { k: "ア", line: "A house that was built later was given the next number on the list, [ア] it happened to stand, so that 48 might turn up between 5 and 6.", ok: "wherever",
        yes: "wherever は「どこに〜しても」です。it happened to stand は、stand の場所のほかに足りないものがない文で、「たまたまどこに建っていても、名簿の次の番号が付いた」となります。だから 48 番が、5 番と 6 番の間に出てきます。",
        no: {
          what: "what の後ろは、主語か目的語の空いた文です。it happened to stand は、「建っている」という意味では目的語が要らないので、空いた所がありません。",
          that: ["the list の説明と読むと、後ろの文に空いた所が要ります。it happened to stand には、名簿が入る所がありません。so 〜 that の that でもありません。", "attach"],
          whose: "whose の後ろには、「だれ（何）の〜」の「〜」に当たる名詞が、冠詞なしで来ます。it は、その名詞になれません。",
          which: ["the next number や the list の説明と読むと、「番号が（名簿が）建つ」か「番号を（名簿を）建つ」となり、stand と合いません。", "attach"],
          how: "「どのように建っているか」という名詞のまとまりになりますが、前に文がもうそろっているので、入る場所がありません。" } },
      { k: "イ", line: "It did not take people long to see [イ] such a number could mean for their sons.", ok: "what",
        yes: "mean の目的語が空いています。what が see の目的語になるまとまりを作り、「そういう番号が、息子たちにとって何を意味しうるか」となります。息子が兵士に取られるかもしれない、ということです。",
        no: {
          that: ["that の後ろは、足りないもののない文です。mean の後ろには目的語がなく、「何を」意味するのかが抜けてしまいます。", "attach"],
          whose: "whose の後ろには、冠詞の付かない名詞が来ます。such a number の前には置けません。",
          which: "which は、決まった範囲の中から「どれを」と聞く語です。ここには、選ぶ相手になるものが、前にも後ろにも出ていません。",
          how: "how は「どのように」で、目的語の代わりにはなりません。mean の後ろに「何を」に当たる語がないので、文が足りなくなります。" } },
      { k: "ウ", line: "In 1771 the authorities, acting on a suspicion, for which they may have had good reason, [ウ] the people living there were thieves, had the house pulled down.", ok: "that",
        yes: "for which … reason は、コンマにはさまれた割り込みです。外すと a suspicion that the people living there were thieves とつながります。that の後ろに足りないものはなく、「そこに住む人々が泥棒だという疑い」と、疑いの中身を言う同格の that です。",
        no: {
          whose: "whose の後ろには、冠詞の付かない名詞が来ます。the people の前には置けません。",
          which: ["which の後ろの文には、空いた所が要ります。the people living there were thieves には、足りないものがありません。前の for which とも並びません。並べるなら and が要ります。", "attach"],
          how: "how は「どのように」で、were thieves に、やり方や程度の話はありません。疑いの中身を言うのは、how の役目ではありません。" } },
      { k: "エ", line: "Toward the end of the century there were, in Vienna and its suburbs, twenty-nine houses [エ] name was the Golden Eagle", ok: "whose",
        yes: "name に the も its も付いていません。whose name で「その（家の）名前」となり、29 軒の家が、どれも the Golden Eagle という名前だったことになります。",
        no: {
          which: ["which name was だと、name の前に「その家の」に当たる語がなくなります。houses の後ろに主語 name だけが続き、文が作れません。", "attach"],
          how: "houses を説明するまとまりを作れません。how は「どのように」で、「だれの名前か」を表すこともできません。" } }],
    qs: [
      { k: "A", kind: "wayaku", q: "下線部 (A) を日本語に訳しなさい。",
        model: "よその人が目当ての家の戸口を見つける手助けをすることは、番号を描かせた人々が考えていたことではなかった。その人々が知りたかったのは、家がどこに建っているかではなく、だれがそこに住んでいるのか、そして、そこで見つけた男たちのうち何人がよい兵士になりそうかということだった。",
        parts: [
          ["Helping a stranger to find the right door", "ここまでが主語。「よその（見知らぬ）人が、正しい（目当ての）戸口を見つけるのを手伝うことは」", "subj"],
          ["the people who had the numbers painted", "「番号を描かせた人々」。had と painted で「〜を描かせる（描いてもらう）」。自分で描いたのではない", "voc", "attach"],
          ["what … had in mind", "「考えていたこと」「ねらい」。had in mind の主語は the people で、who の節は painted で終わる", "idiom"],
          ["not where a house stood but who lived in it", "「家がどこに建っているかではなく、だれがそこに住んでいるか」", "neg"],
          ["and how many", "who lived in it と how many 以下が、but の後ろで並ぶ。どちらも知りたかったこと", "coord"],
          ["the men they found there", "「（役人たちが）そこで見つけた男たち」。men と they の間に関係代名詞が省かれている", "ellip"],
          ["would make good soldiers", "「よい兵士になる（だろう）」。make は「〜になる素質がある」で、「作る」ではない", "word"]],
        bad: [
          ["…人々が、番号を描いて心の中に持っていたことではなかった。", "had the numbers painted は「番号を描かせた」で、描いたのは別の人です。have 〜 in mind は「〜を考えている、〜のつもりである」で、2 つ目の had は、what の節の動詞です。"],
          ["…だれが住んでいるかではなく、見つけた男たちが、どれだけ多くのよい兵士を作るかだった。", "not A but B の B は、who 以下と how many 以下の両方です。また、make good soldiers は「よい兵士になる」で、男たちが兵士を作るのではありません。"]] },
      { k: "B", kind: "setsumei", q: "下線部 (B) で、筆者は何がどう逆だったと言っているのか。家と番号の関係について、ふつうの考え方と、ここで起きたこととを対比し、筆者の考えるわけも入れて、日本語で説明しなさい。", len: [100, 160],
        model: "ふつうは、まず家があり、番号はその家のために付いていると考える。ところがここでは、盗みを疑われて家が取りこわされた後も、番号だけがくいに付けて跡地に残された。名簿に 22 番がある以上、現地にも 22 番がなければならないというわけで、番号のほうを保つために、家のない場所に印が立てられたということ。",
        parts: [
          ["ふつうの考え方", "番号は家のためにある（家があるから番号が付く）", "refer"],
          ["ここで起きたこと", "家は取りこわされたのに、番号はくいに付けて、家のあった所に残された"],
          ["筆者の考えるわけ", "名簿に 22 番があるので、現地にも 22 番がなければならなかった"],
          ["逆の向き", "家のために番号があるのではなく、番号（名簿）のほうが先にあって、それに現地を合わせた", "comp"]],
        bad: [
          ["ふつうは家を建ててから番号を付けるが、ここでは番号を付けてから家を建てたということ。", "家は先に建っていて、後で取りこわされました。跡地に新しい家を建てたとも書かれていません。逆になったのは、時間の順ではなく、どちらがどちらのためにあるかです。"],
          ["泥棒の家が取りこわされ、番号がくいに付けられて残ったということ。", "起きたことだけで、「逆」の中身がありません。We usually suppose … の文と対比して、番号のほうが家のためにあるのでなくなったことを書きます。"]] },
      { k: "C", kind: "wayaku", q: "下線部 (C) を日本語に訳しなさい。",
        model: "番号が変わったわけではなく、名簿が変わったわけでもなかった。変わったのは、だれが捜しに来ると考えられるかだった。軍曹のほかにはだれも戸口に連れてくることができないあいだは憎まれていた印が、医者や、息子からの手紙を連れてくることができるようになると、どの家も手放したくないと思うものになったのである。",
        parts: [
          ["nor had the lists", "後ろに changed が省かれている。「名簿も変わっていなかった」", "ellip"],
          ["what had changed was who might be expected to come looking", "「変わったのは、だれが捜しに来ると考えられるか（来そうか）だった」。捜す相手は、その家の人", "subj"],
          ["a mark … became", "文の骨組みは a mark became something。that had been hated から sergeant までは a mark の説明", "attach"],
          ["so long as it could bring nobody to the door but a sergeant", "「（番号が）戸口に、軍曹のほかはだれも連れてくることができないあいだは」。but は「〜のほかは」で、「しかし」ではない", "neg"],
          ["once it could bring a doctor or a letter from a son", "「（番号が）医者や、息子からの手紙を連れてくることができるようになると」。once は接続詞で、「かつて」ではない", "word"],
          ["something that no household wanted to be without", "「どの家も、なしではいたくないもの」「どの家にも、手放したくないもの」", "natural"]],
        bad: [
          ["…だれも戸口に連れて来られず、しかし軍曹は、かつて医者や息子の手紙を運べるようになった。", "but を「しかし」、once を「かつて」と取っています。nobody … but a sergeant は「軍曹のほかはだれも〜ない」です。became の主語は a sergeant ではなく、a mark です。"],
          ["…変わったのは、何かを探しに来ることを期待していた人だった。", "expect しているのは who ではありません。who might be expected to come は「来ると（まわりから）思われる人はだれか」で、受け身です。捜されるのは、その家の人です。"]] }] }
);
