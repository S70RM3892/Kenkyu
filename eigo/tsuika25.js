/* 二次の追加：下線部和訳 2 題（bell は助動詞、radio は受け身が鍵）。英文、設問、訳例はすべて自作。
   英文も解説も、中学の文法と、その単元までに習う文法だけで書いてある（表は review/eigo-tsuika25.md）。直すときも、後の単元の形や用語を入れない。
   形は wayaku.js の先頭の説明と同じ。読む順：wayaku.js より後、page.js・kaku.js より前に読む */
EIGO.wayaku.push(
  { id: "bell", title: "霧の夜の鐘", topic: "山の家と近所", lv: 2, min: 16, syn: ["並列", "名詞節", "指示内容"],
    pre: "Mr. Doyle lives alone in the last house on a mountain road. On foggy nights he goes out every ten minutes until midnight and rings an old bell. In eleven years, only four lost walkers have knocked at his door.",
    u: "One morning a neighbor told him that nobody had come the night before and that he need not have rung the bell. She may have been right, but somebody out there may have heard it in the dark, found the road again, and gone home without knocking.",
    post: "Mr. Doyle did not argue. That winter a box of apples came from a man he had never met. “Thank you for the bell,” said the card. It did not say which night. Mr. Doyle took half of the apples to his neighbor. “It must have been one of the wasted nights,” he said.",
    gloss: [["foggy", "霧の出た"], ["midnight", "夜の 12 時"], ["knock", "戸をたたく"], ["argue", "言い返す"], ["wasted", "むだになった"]],
    marks: [["主語", "a neighbor"], ["動詞", "told"], ["主語", "She"], ["動詞", "may have been"], ["主語", "somebody"], ["動詞", "may have heard"]],
    bone: { q: "2 文目の but の後ろで、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["somebody", "may have heard"], ok: 1, why: "out there は「外のほうにいる」で、somebody がどこにいるのかを後ろから説明しています。外すと、somebody may have heard が残ります。" },
      { sv: ["there", "may have heard"], c: "subj", why: "there は動詞のすぐ前にありますが、「そこに」と場所を表す語です。鐘を聞くのは somebody です。" },
      { sv: ["the dark", "found"], c: "subj", why: "the dark は、前置詞 in のかたまりの中にあります。「暗い中で」と場所の様子を表すだけで、主語にはなりません。" },
      { sv: ["the road", "gone"], c: "subj", why: "the road は found の後ろにあり、「何を」に当たります。家に帰るのは、道ではなく人です。" } ] },
    link: { name: "かかり先", q: "found the road again の found は、どの語の後ろにつながっていますか。", opts: [
      { t: "may have の後ろ。「見つけたのかもしれない」と推量している", ok: 1, why: "heard、found、gone の 3 つが、コンマと and で並んでいます。gone は過去分詞なので、前に have が要ります。3 つとも may have に続き、「聞いた」「見つけた」「帰った」の全部が推量です。" },
      { t: "somebody の後ろ。「見つけた」と、起きたことを言い切っている", c: "coord", why: "found は過去形も過去分詞も同じ形なので、こう読みたくなります。しかし、並んでいる gone は過去形ではありません。言い切るなら went になります。" },
      { t: "the dark の後ろ。「見つけられた暗やみ」と説明している", c: "attach", why: "後ろから名詞を説明する過去分詞だと考えた読みです。found のすぐ後ろには the road があり、「道を見つける」と続いています。暗やみが見つけられたのではありません。" },
      { t: "heard it の it の後ろ。「鐘が道を見つけた」と言っている", c: "refer", why: "it は the bell で、heard の「何を」に当たります。道を見つけるのは、鐘の音を聞いた人です。" } ] },
    mean: { name: "語義", q: "She may have been right, but … で、書き手は、近所の人の言い分をどう扱っていますか。", opts: [
      { t: "正しかったのかもしれないと認めて、別の見方を続けている", ok: 1, why: "may have been は「〜だったのかもしれない」です。すぐ後ろに but があり、鐘が役に立った場合を挙げています。相手の言い分をいったん認めてから、自分の言いたいことを続ける運びです。" },
      { t: "正しかったに違いないと考えて、そのまま賛成している", c: "jodoushi-7", why: "「〜だったに違いない」は must have been です。また、賛成しているなら、but の後ろに別の見方は続きません。" },
      { t: "正しかったはずがないと考えて、初めから退けている", c: "jodoushi-7", why: "「〜だったはずがない」は can't have been です。書き手は、言い分が当たっている見込みも残しています。" },
      { t: "そう言ってもかまわないと、近所の人に許しを与えている", c: "jodoushi-7", why: "may には「〜してよい」という意味もあります。ここは後ろが have been なので、もう終わったことについての推量です。" } ] },
    slip: { lines: [
      { t: "ある朝、近所の人がドイルさんに、前の晩はだれも来なかったし、", c: "refer", why: "the night before は「（その）前の晩」です。told him の後ろに that が 2 つあり、近所の人は 2 つのことを言っています。" },
      { t: "必要がないので、鐘を鳴らさずにおいたのですね、と言った。", bad: 1, c: "jodoushi-8", fix: "need not have＋過去分詞は「〜する必要はなかったのに、した」です。ドイルさんは、前の晩も鐘を鳴らしています。ずれた訳では、鳴らさなかったことになります。", right: "鐘を鳴らさなくてもよかったのに、と言った。" },
      { t: "確かに、そのとおりだったのかもしれない。", c: "jodoushi-7", why: "「正しかった」と言い切ると、書き手の推量が消えます。「確かに」は、後ろの but に合わせて足した語で、なくてもかまいません。" },
      { t: "しかし、外の暗い中でだれかが鐘の音を聞き、", c: "attach", why: "it は the bell です。日本語では「鐘の音を聞く」とすると自然です。" },
      { t: "元の道を見つけて、戸をたたかずに家へ帰ったのかもしれない。", c: "coord", why: "may have は heard、found、gone の 3 つに続きます。日本語では、最後の「帰ったのかもしれない」の一度で、3 つ全部を推量にできます。" } ] },
    model: "ある朝、近所の人がドイルさんに、前の晩はだれも来なかったし、鐘を鳴らさなくてもよかったのに、と言った。確かに、そのとおりだったのかもしれない。しかし、外の暗い中でだれかが鐘の音を聞き、元の道を見つけて、戸をたたかずに家へ帰ったのかもしれない。",
    parts: [
      ["a neighbor told him that nobody had come the night before", "「近所の人が彼（ドイルさん）に、前の晩はだれも来なかったと言った」。the night before は「その前の晩」。話した言葉として書くなら「昨夜」「ゆうべ」でもよい", "refer"],
      ["he need not have rung the bell", "「鐘を鳴らす必要はなかったのに」「鳴らさなくてもよかったのに」。「鳴らす必要はなかった」だけでもよい。「鳴らさなかった」「鳴らしてはいけなかった」ではない", "jodoushi-8", "mood"],
      ["She may have been right, but", "「（確かに）彼女の言うとおりだったのかもしれないが」。推量を落とさない。「正しかったが」と言い切るのは足りない。「正しくてもよいが」ではない", "word"],
      ["somebody out there may have heard it in the dark", "「外にいただれかが、暗い中でそれ（鐘の音）を聞いたのかもしれない」。out there は somebody の説明。in the dark は「暗やみの中で」", "attach"],
      ["found the road again, and gone home", "「また道を見つけて、家に帰った（のかもしれない）」。2 つとも推量に入れる。again は「もう一度」「元の（道）」のどちらでもよい", "coord"],
      ["without knocking", "「戸をたたかずに」「（ドイルさんの）家には寄らずに」。「ノックせずに」でもよい。「音を立てずに」ではない", "natural"] ] },

  { id: "radio", title: "放送局の壁のカード", topic: "ラジオ局と人", lv: 2, min: 15, syn: ["省略", "語義・比喩", "名詞節", "指示内容"],
    pre: "Nora started our town's radio station thirty years ago in two rooms above a shoe shop. The card on the studio wall is in her handwriting. It shows how each day begins, before the first program.",
    u: "The windows are shut, the cat is put out, and the old clock is looked at but never trusted. We are not told who does all this. Only one person is named, on the last line: the first record is chosen by Henry.",
    post: "Henry cleaned the floors. One day a young announcer asked Nora why the others were not on the card. “You know what you do here,” she said. Henry is eighty-one now and does not work there anymore, but the card has not been changed. Every morning at six, the telephone rings in his kitchen, and he always has a title ready.",
    gloss: [["studio", "放送室"], ["handwriting", "手書きの字"], ["announcer", "アナウンサー"], ["title", "曲の名前"]],
    marks: [["主語と動詞", "The windows are shut"], ["主語と動詞", "the cat is put out"], ["主語", "the old clock"], ["動詞", "is looked at"], ["主語と動詞", "We are not told"], ["主語", "Only one person"], ["動詞", "is named"], ["主語", "the first record"], ["動詞", "is chosen"]],
    bone: { q: "2 文目の We are not told who does all this. で、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["We", "are not told"], ok: 1, why: "tell us who …（だれが〜かを私たちに教える）の us が主語になった受け身です。who から後ろは、教えてもらっていない中身です。" },
      { sv: ["We", "told"], c: "voc", why: "told の前に are があるので、be 動詞＋過去分詞の受け身です。「私たちが話した」のではなく、私たちは教えてもらう側です。" },
      { sv: ["who", "does"], c: "subj", why: "who does all this は「だれがこれを全部するのか」というひとまとまりです。told の後ろに置かれた中身なので、中心にはなりません。" },
      { sv: ["all this", "does"], c: "bunkei-1", why: "all this は does の後ろにあり、「何を」に当たります。する側は who です。" } ] },
    link: { name: "省略", q: "never trusted を、省かれた語を補って書くとどうなりますか。", opts: [
      { en: "the old clock is never trusted", ok: 1, why: "but は is looked at と (is) never trusted を並べています。同じ主語と is は、2 度目には省けます。時計は、見られる側で、信用されない側です。" },
      { en: "the old clock never trusted anyone", c: "voc", why: "trusted を過去形だと考えた読みです。時計が人を信用するという話になり、「だれを」に当たる語も文の中にありません。" },
      { en: "the cat is never trusted", c: "coord", why: "but が並べているのは、すぐ前の is looked at です。その主語は the old clock で、猫の話は and の前で終わっています。" },
      { en: "the old clock was never trusted", c: "ellip", why: "補うのは、前に出ている is です。カードに書いてあるのは毎朝のことで、昔だけの話ではありません。" } ] },
    mean: { name: "語義", q: "Only one person is named の is named は、ここではどういうことですか。", opts: [
      { t: "名前が書いてある", ok: 1, why: "name には「名前を付ける」のほかに、「名前を挙げる」という意味があります。すぐ後ろに、書いてある場所 on the last line があり、コロンの後ろには Henry という名前が出てきます。" },
      { t: "名前を付けてもらった", c: "word", why: "The baby was named Haru. のように、付けた名前が後ろに来るときの意味です。ここでは、名前ではなく、書いてある場所が続いています。" },
      { t: "名前がよく知られている", c: "word", why: "「有名だ」は is famous や is well known です。町の人がヘンリーを知っているかどうかは、下線部に書かれていません。" },
      { t: "責任者に選ばれている", c: "word", why: "name には「役に選ぶ」という意味もあります。ただし、何の役なのかが文の中にありません。on the last line とあるので、カードに出てくる名前の話です。" } ] },
    slip: { lines: [
      { t: "窓は閉め、猫は外に出す。", c: "natural", why: "だれがするのかは書いていないので、「ノラが」「私たちが」と足しません。日本語では、主語を言わずに「閉める」「出す」とすれば自然です。「閉められ、外に出される」でもかまいません。" },
      { t: "古い時計は、見ることは見るが、決してあてにはしない。", c: "ellip", why: "look at の at が、受け身でも残っています。never の前には、is が省かれています。" },
      { t: "こうしたことを全部だれがするのかは、書いていない。", c: "voc", why: "「私たちは教えられていない」という受け身を、カードの話として言いかえています。「私たちにはわからない」でも、中身は合います。" },
      { t: "名前が出てくるのは一人だけで、それは最後の行だ。", c: "word", why: "on the last line は、名前が書いてある場所です。only は one person に付きます。" },
      { t: "最初の曲には、ヘンリーの歌ったレコードが選ばれる。", bad: 1, c: "attach", fix: "by Henry は is chosen に続き、選ぶ人を表します。能動に戻すと Henry chooses the first record. です。前の 1 文目には by が 1 つもなく、ここだけ、する人が書いてあります。どんな曲なのかは、書いてありません。", right: "最初にかけるレコードを選ぶのは、ヘンリーだ。" } ] },
    model: "窓は閉め、猫は外に出し、古い時計は、見ることは見るが、決してあてにはしない。こうしたことを全部だれがするのかは、書いていない。名前が出てくるのは一人だけで、それは最後の行だ。最初にかけるレコードを選ぶのは、ヘンリーである。",
    parts: [
      ["The windows are shut, the cat is put out", "「窓は閉め、猫は外に出す」「窓が閉められ、猫が外に出される」。書かれていない「ノラが」「係の人が」を足さない。「窓は閉まっていて」と様子に訳した答案は、減点は小さい。ただし、カードは毎朝することの話で、後ろの「外に出す」とも並ばないので、「ずれている」に印を付ける", "natural"],
      ["the old clock is looked at but never trusted", "「古い時計は、見られはするが、決して信用されない」「見るだけで、あてにはしない」。どちらの動作も、時計はされる側", "ellip"],
      ["We are not told", "「（私たちには）知らされていない」「書いていない」「わからない」。「私たちは言わない」ではない", "voc"],
      ["who does all this", "「これを全部だれがするのか」。all this は、窓、猫、時計のこと。「だれにこれをさせるのか」ではない", "refer"],
      ["Only one person is named, on the last line", "「一人だけ、最後の行に名前が挙がっている（書いてある）」。「名付けられている」「有名だ」ではない", "word"],
      ["the first record is chosen by Henry", "「最初の（最初にかける）レコードは、ヘンリーが選ぶ」「ヘンリーによって選ばれる」。選ぶ人がヘンリーだとはっきり書く。record は、ラジオ局の話なので「記録」ではなく「レコード」。「曲」でもよい", "attach"] ] }
);
