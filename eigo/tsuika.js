/* 二次の追加 4 題（下線部和訳 2 題、和文英訳 2 題）。英文、和文、設問、訳例はすべて自作。
   形は wayaku.js と waei.js の先頭の説明と同じ。語法の確かめは review/niji-eigo-tsuika.md。
   読む順：wayaku2.js と waei.js より後、page.js と kaku.js より前に読む。
   ketsumatsu の [1]〜[4] は段落の番号。段落をまたいで読む題なので、画面で 1 つに続いても切れ目がわかるように付けた */
EIGO.wayaku.push(
  { id: "ketsumatsu", title: "結末から読む人", topic: "読書", lv: 3, min: 18, syn: ["指示内容", "長い主語", "関係詞", "分詞構文", "名詞節", "否定"],
    pre: "[1] My aunt reads the last chapter of a novel first. She does it openly, in the bookstore if there is a chair, and she has never understood why anyone should mind. My uncle minds a great deal. A story, he says, is a locked room, and the author has taken the trouble to hide the key. A reader who begins at the end has broken a window, and all she will find inside is the furniture.\n[2] For years I took his side. There is no denying that a surprise can be enjoyed only once, or that my aunt, book after book, gives up a pleasure most of us would hate to miss.\n[3]",
    u: "The loss is real, but those of us who go back every few years to a favorite novel, knowing perfectly well who will be dead by the last page, can hardly call it the loss of the story itself without admitting that we have no idea what we go back for.",
    post: "The question that carries us through a first reading is what will happen. Once it has been answered, a slower one takes its place: how did it come to this? My aunt simply starts with the second question.\n[4] My uncle, I should add, has read the same detective story four times. I asked him the other day what he still finds in there, now that the window is broken. He thought for a while. The furniture, he said, is very good.",
    gloss: [["take the trouble to do", "手間をかけて〜する"]],
    marks: [["主語", "The loss"], ["動詞", "is"], ["主語", "those of us"], ["動詞", "can hardly call"]],
    bone: { q: "この文は、real, but で 2 つの文が並んでいます。but の後ろの文の、主節の主語と動詞はどれですか。", opts: [
      { sv: ["those of us", "can … call"], ok: 1, why: "who go back … novel は us の説明、knowing … page はコンマではさまれた割り込みです。両方を外すと those of us can hardly call it … が残ります。" },
      { sv: ["those of us", "go back"], c: "subj", why: "go back は who の節の中の動詞です。ここを主節にすると「私たちは小説に戻る」で文が終わり、後ろの can hardly call の主語がなくなります。" },
      { sv: ["who", "will be dead"], c: "attach", why: "knowing の目的語になる節の中です。ここを主節にすると「だれが死んでいるだろうか」という問いになり、筆者の考えが訳に出ません。" },
      { sv: ["we", "have no idea"], c: "subj", why: "admitting that の節の中の主語と動詞です。ここを主節にすると「何を求めて読み返すのかわからない」が結論になります。その前の without を読み落としています。" } ] },
    link: { name: "指示内容", q: "The loss（失うこと）は、前の段落のどんな内容を受けていますか。", opts: [
      { t: "結末を初めて知るときの驚きを、味わえなくなること", ok: 1, why: "[2] の a surprise can be enjoyed only once と gives up a pleasure を受けます。There is no denying that …（〜は否定できない）で認めたことを、The loss is real ともう一度認め、but で向きを変えています。" },
      { t: "作者が手間をかけて鍵を隠したことが、むだになること", c: "refer", why: "[1] のおじの言葉から考えた読みです。[2] で筆者が「否定できない」と認めているのは、読む人が楽しみを 1 つ手放すことです。" },
      { t: "筆者が、長いあいだ味方だったおじと対立するようになったこと", c: "idiom", why: "For years I took his side は「何年も、おじと同じ意見だった」です。筆者が何かを失ったとは書かれていません。" },
      { t: "気に入った小説を読み返す楽しみが、年とともに薄れること", c: "attach", why: "読み返す話は but の後ろで初めて出てきます。The loss は、前に出たことを受けます。" } ] },
    mean: { name: "語義", q: "the loss of the story itself と呼ぶのは、どういう考えですか。", opts: [
      { t: "結末を先に知ると、その小説に読む値打ちは残らない、という考え", ok: 1, why: "[1] のおじの言葉、all she will find inside is the furniture（中には家具しかない）を言いかえています。itself は「物語そのもの」と強める語です。筆者は、この呼び方には賛成していません。" },
      { t: "結末を知って読むと、なぜそうなったのかに目が向く、という考え", c: "refer", why: "下線部の後ろで筆者が述べる、2 つ目の問いの話です。それは読む楽しみで、the loss of …（〜を失うこと）とは向きが逆です。" },
      { t: "読んだ小説の話は、何年かたつと忘れてしまう、という考え", c: "attach", why: "every few years（数年ごとに）は、読み返す間隔です。knowing perfectly well とあるので、話はよく覚えています。" },
      { t: "おばは結末しか読まないので、話の全体を知らずに終わる、という考え", c: "word", why: "[1] は reads the last chapter … first で、「最後の章を先に読む」です。「最後の章だけを読む」とは書かれていません。" } ] },
    slip: { lines: [
      { t: "失うものがあるのは確かだ。", c: "refer", why: "The loss is real を、損があると認める文として訳した、正しい訳です。real は「本当にある」で、筆者は [2] で認めたことをくり返しています。" },
      { t: "しかし、最後のページまでにだれが死んでいるのかをよく知りながら、", c: "attach", why: "knowing … の主語は those of us です。「知りながら読み返す」とつながります。「知るために」と目的に読むと、perfectly well と合いません。" },
      { t: "気に入った小説を数年ごとに読み返す私たちのような者には、", c: "idiom", why: "go back to a novel を「読み返す」と開いた、正しい訳です。「小説の所へ戻る」と 1 語ずつ訳すと、何をするのかが伝わりません。" },
      { t: "それを、物語そのものを失うことだとは、まず言えない。", c: "word", why: "hardly は「ほとんど〜ない」です。hard と取り違えて「苦労して言う」と訳すと、向きが逆になります。" },
      { t: "そして、自分が何を求めて読み返すのかわからないと、認めることもない。", bad: 1, c: "setsuzoku-9", fix: "can hardly … without 〜ing は「〜せずには、まず…できない」、つまり「…すれば、〜することになる」です。without 以下は、言えない理由になっています。ずれた訳では、「言えない」と「認めない」が別々に並び、なぜ言えないのかがわかりません。", right: "言えば、自分が何を求めて読み返すのかまったくわからないと、認めることになる。" } ] },
    model: "失うものがあるのは確かだ。しかし、最後のページまでにだれが死んでいるのかをよく知りながら、気に入った小説を数年ごとに読み返す私たちのような者には、それを、物語そのものを失うことだとは、まず言えない。そう言えば、自分が何を求めて読み返すのかまったくわからないと、認めることになるからだ。",
    parts: [
      ["The loss is real, but", "「失うものがあるのは確かだが」と、驚きを失うことを認めてから向きを変える", "refer"],
      ["those of us … can hardly call", "主節は「〜する私たちのような者は、まず…と呼べない」", "subj"],
      ["who go back every few years to a favorite novel", "「気に入った小説を数年ごとに読み返す」。「小説に立ち戻る」でも意味は合う", "idiom"],
      ["knowing perfectly well who will be dead by the last page", "「最後のページまでにだれが死んでいるのかをよく知りながら（知ったうえで）」", "attach"],
      ["call it the loss of the story itself", "it は The loss。「それを、物語そのものを失うことだと言う（呼ぶ）」", "voc", "word"],
      ["can hardly … without admitting", "「認めずには、まず…と言えない」「…と言えば、認めることになる」。「まず〜ない」は「とても〜ない」でもよい", "setsuzoku-9", "neg"],
      ["we have no idea what we go back for", "「自分が何を求めて（何のために）読み返すのか、まったくわからない」。for を落とさない", "natural"] ] },

  { id: "retsu", title: "開店前の列", topic: "街と人", lv: 3, min: 17, syn: ["語義・比喩", "挿入", "関係詞", "並列", "省略", "譲歩"],
    pre: "The bakery near my office opens at seven, and by half past six there is already a line outside it. No rope marks its course, and no guard watches over it. Most of us have never exchanged more than a nod. Yet anyone there could tell you exactly who is ahead of whom.",
    u: "The line, which to a passerby must look like simple patience, is really a set of accounts that all of us keep in our heads: people build up credit simply by standing there, draw on it when a stranger tries to cut in, and lose it all the moment they walk off, however pressing the business that calls them away.",
    post: "Last Friday a man in a good coat stepped in front of me and explained that he had a train to catch. Nobody raised a voice. The woman behind me merely remarked that she had been there since twenty past six, and he went quietly to the back. It was as if she had shown him a figure at the bottom of a page. There is one exception to the rule, and it takes a neighbor to make it. Before the doors opened, the same woman found that she had left her purse in the car. “Would you save my place?” she asked. I said that I would, though I could not have told you her name. When she came back a few minutes later, no one said a word, and her account was exactly as she had left it.",
    gloss: [["passerby", "通りすがりの人"]],
    marks: [["主語", "The line"], ["動詞", "is"], ["主語", "people"], ["動詞", "build up"]],
    bone: { q: "この文は、コロンの前と後ろに分かれています。コロンの前の、主節の主語と動詞はどれですか。", opts: [
      { sv: ["The line", "is"], ok: 1, why: "which to a passerby … patience は、コンマではさまれた The line の説明です。外すと The line is really a set of accounts が残ります。" },
      { sv: ["a passerby", "must look"], c: "attach", why: "a passerby は前置詞 to の後ろにあるので、主語になりません。look の主語は which、つまり The line です。「列は、通りすがりの人には〜に見える」となります。" },
      { sv: ["The line", "must look"], c: "subj", why: "must look は which の節の中の動詞です。ここを主節にすると「列は辛抱に見えるにちがいない」が結論になり、really の後ろにある筆者の考えが訳から落ちます。" },
      { sv: ["all of us", "keep"], c: "subj", why: "that の節の中で accounts を説明する動詞です。ここを主節にすると「私たち全員がつけている」で終わり、何の話なのかがわかりません。" } ] },
    link: { name: "かかり先", q: "and lose it all の lose の主語はどれですか。", opts: [
      { en: "people", ok: 1, why: "build up、draw on、lose の 3 つが、コンマと and で並んでいます。主語はどれも people です。" },
      { en: "a stranger", c: "coord", why: "a stranger は単数なので、主語なら loses になります。tries to cut in の後ろのコンマで、when の節は閉じています。" },
      { en: "a passerby", c: "attach", why: "単数なので、主語なら loses になります。列に並んでいない人なので、失うものもありません。" },
      { en: "the business", c: "order", why: "the business は後ろに出てくる名詞です。however で始まる節の中で、calls them away の主語になっています。" } ] },
    mean: { name: "語義", q: "people build up credit の credit は、ここではどういうものですか。", opts: [
      { t: "待った分だけたまっていく、先に買ってよいと認められる立場", ok: 1, why: "accounts を「帳簿」と取れば、credit はそこにたまる「残高」です。立っているだけでたまり、割りこまれそうなときに使い、離れると消えます。6 時 20 分から並んでいると言った女性が、それを使っています。" },
      { t: "代金を後で払うと約束して、先にパンを受け取れるしくみ", c: "idiom", why: "on credit（つけで）の credit と読んだ形です。店とのお金の貸し借りは出てきません。帳簿は、並んでいる人の頭の中にあります。" },
      { t: "まじめで信用できる人だという、町の人の間での長年の評判", c: "word", why: "credit には「信用」の意味もあります。しかし、評判なら、立っているだけでたまることも、列を離れたとたんにすべて消えることもありません。" },
      { t: "辛抱強く待っていて立派だと、通りすがりの人がくれるほめ言葉", c: "refer", why: "credit には「称賛」の意味もあります。しかし、通りすがりの人は列を外から見るだけです。ほめ言葉では、割りこむ人を止められません。" } ] },
    slip: { lines: [
      { t: "列は、通りすがりの人には、ただの辛抱に見えるにちがいないが、", c: "attach", why: "which to a passerby must look like … を「通りすがりの人には〜に見えるにちがいない」と受けた、正しい訳です。a passerby を look の主語にすると、「通りすがりの人が辛抱強く見える」という話になります。" },
      { t: "実は、並んでいる私たち全員が頭の中でつけている帳簿である。", c: "word", why: "keep accounts は「帳簿をつける」です。accounts を「説明」と訳すと、credit や draw on とつながりません。「口座」でも後ろとはつながりますが、a set of accounts は、ひとそろいの帳簿のことを言うのがふつうです。" },
      { t: "人は、ただそこに立っているだけで残高をふやし、", c: "natural", why: "credit を帳簿の「残高」と訳し、simply を「ただ〜だけで」と受けた、正しい訳です。" },
      { t: "知らない人が割りこもうとすると、それを引き出して使い、", c: "idiom", why: "draw on を「（ためた物を）引き出して使う」と訳した、正しい訳です。it は、すぐ前の credit です。" },
      { t: "列を離れたとたんに、すべて失ってしまう。", c: "coord", why: "lose を people につなぎ、the moment を「〜したとたんに」と訳した、正しい訳です。the moment を「その瞬間を」と目的語に読むと、they walk off が余ります。" },
      { t: "ただし、差し迫った用事に呼ばれたときは別である。", bad: 1, c: "ellip", fix: "however のすぐ後ろに形容詞 pressing があるので、「ただし」ではなく「どれほど〜でも」です。however pressing the business (is) の is が省かれています。急ぎの用事も例外にはならない、という話なので、ずれた訳では向きが逆です。", right: "どれほど差し迫った用事に呼ばれたのだとしても、そうなるのだ。" } ] },
    model: "列は、通りすがりの人には、ただの辛抱に見えるにちがいないが、実は、並んでいる私たち全員が頭の中でつけている帳簿である。人は、ただそこに立っているだけで残高をふやし、知らない人が列に割りこもうとするとそれを引き出して使い、列を離れたとたんに、どれほど差し迫った用事に呼ばれたのだとしても、すべて失ってしまうのだ。",
    parts: [
      ["The line … is really a set of accounts", "主節は「列は、実は帳簿である」", "subj"],
      ["which to a passerby must look like simple patience", "「通りすがりの人には、ただの辛抱（ただ辛抱強く待っているだけ）に見えるにちがいない」", "attach"],
      ["accounts that all of us keep in our heads", "keep accounts は「帳簿をつける」。「私たち全員が頭の中でつけている帳簿」。「勘定」や「口座」でも、後ろの「ためる」「引き出す」とつながっていればよい", "word"],
      ["build up credit simply by standing there", "「ただそこに立っているだけで残高をふやす」。「待った分の権利をためる」のように開いてもよい。「貸し」や「信用」でも、次の「引き出して使う」とつながっていればよい", "natural"],
      ["draw on it when a stranger tries to cut in", "「知らない人が（列に）割りこもうとすると、それを引き出して使う」。「頼りにする」でも意味は合う", "idiom"],
      ["and lose it all the moment they walk off", "lose の主語は people。「（列を）離れたとたんに、すべて失う」", "coord"],
      ["however pressing the business that calls them away", "「どれほど差し迫った用事に呼ばれたのだとしても」。is を補って読む", "ellip"] ] }
);

EIGO.waei.push(
  { id: "k-asa", title: "朝の五分", topic: "和文英訳", lv: 2, min: 14, syn: ["程度・比例", "主語なし", "時制・仮定", "慣用句・比喩"],
    ja: "朝の五分は、夜の五分よりもはるかに短く感じられる。急げば急ぐほど、かぎや靴下が見つからない。出かける前の自分ほど当てにならないものはないと思い知ってからは、持ち物は前の晩にそろえることにしている。",
    sv: { q: "1 文目の「朝の五分は、…短く感じられる」を英文にします。動詞のすぐ後ろに much shorter を置くとき、主語と動詞の組として、文法も意味も正しいのはどれですか。", opts: [
      { sv: ["five minutes in the morning", "feels"], ok: 1, why: "feel は、物事を主語にして「〜と感じられる」と言えます。5 分をひとまとまりと見て feels としますが、複数と見て feel と書いてもかまいません。" },
      { sv: ["I", "feel"], k: "imi", c: "esubj", why: "I feel much shorter と続けると、自分の背が低くなったように感じるという意味になります。短いのは「朝の五分」です。I を主語にするなら、I feel that five minutes in the morning is much shorter … と文を続けます。これは正しい英文です。" },
      { sv: ["five minutes in the morning", "is felt"], k: "bunpo", why: "「〜と感じられる」を受け身にした形です。この意味の feel は、受け身にせずに、後ろに形容詞を置きます。" },
      { sv: ["my morning", "has five minutes"], k: "imi", c: "esubj", why: "「私の朝には 5 分ある」という意味です。朝の時間の長さの話になり、夜の 5 分と比べられません。" } ] },
    iikae: [
      { q: "「急げば急ぐほど、かぎや靴下が見つからない」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "急ぐ気持ちが強くなるにつれて、見つけるのが難しくなる", ok: 1, why: "2 つのことが、いっしょに進む言い方です。The more I hurry, the harder it is to find them. と、the＋比較級を 2 つ並べて書けます。" },
        { t: "急いで探したのに、結局は見つけることができなかった", k: "imi", why: "1 度だけの、過去の話になります。「〜すればするほど」という、いっしょに進む関係も消えます。" },
        { t: "急がずに、ゆっくり支度をした日にだけ、見つからない", k: "imi", why: "向きが逆です。見つからないのは、急いでいるときです。" },
        { t: "見つからないので、出かけるのをあきらめたくなる", k: "imi", why: "「あきらめる」ことは、和文に書かれていません。急ぐことと見つからないことの関係も出ていません。" } ] },
      { q: "「出かける前の自分ほど当てにならないものはない」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "出かける前の自分が、何よりもいちばん当てにならない", ok: 1, why: "「〜ほど…ないものはない」は、いちばん上の程度を表します。No one is less reliable than I am just before going out. や I am least reliable just before I go out. と書けます。" },
        { t: "出かける前の自分は、いちばん当てにしてよい", k: "imi", why: "向きが逆です。「当てにならない」の「ない」と、「ものはない」の「ない」を、打ち消しあうと読んでいます。" },
        { t: "出かける前の自分は、ほかの人と同じくらい当てになる", k: "imi", why: "as reliable as other people の意味です。もとの文は、当てになる程度が、だれよりも下だと言っています。" },
        { t: "出かける前の自分には、当てにできる人がだれもいない", k: "imi", why: "there is no one I can rely on の意味です。当てにならないのは、ほかの人ではなく、自分です。" } ] } ],
    err: { lines: [
      { t: "Five minutes in the morning feels much shorter", why: "比較級の前で「はるかに」を表すのは much や far です。very は置けません。" },
      { t: "than five minutes at night. The more I hurry,", why: "than の前と後ろに、朝の 5 分と夜の 5 分がそろっています。" },
      { t: "the harder it is to find my keys and socks.", why: "It is hard to find … の hard を the harder にして、前に出した形です。残りは it is to find の順のままです。" },
      { t: "I have learned that no one is as unreliable than I am", bad: 1, k: "bunpo", fix: "as で始めたら、後ろも as で受けます。than を残すなら、no one is more unreliable than I am とします。どちらの直し方も正解で、no one は nothing でもかまいません。", right: "I have learned that no one is as unreliable as I am" },
      { t: "right before going out, so I always get my things ready the night before.", why: "the night before は「その前の晩」です。last night は「昨日の夜」なので、習慣の話には使えません。" } ] },
    models: [
      ["英訳例 1", "Five minutes in the morning feels much shorter than five minutes at night. The more I hurry, the harder it is to find my keys and socks. Ever since I learned the hard way that no one is less reliable than I am just before going out, I have made a point of getting my things ready the night before."],
      ["英訳例 2", "Five minutes seems far shorter in the morning than it does at night. When I am looking for my keys or my socks, the more I rush, the longer it takes to find them. Experience has taught me that I am never less reliable than right before I leave home, so now I always get everything ready the evening before."]],
    parts: [
      ["朝の五分は、夜の五分よりも…短く感じられる", "比べる相手をそろえる。than five minutes at night、または … shorter in the morning than (it does) at night。主語は「朝の五分」で、「私」にするなら I feel that … や … to me を使う。seem to go by much faster（早く過ぎるように思える）でもよい", "esubj", "imi"],
      ["はるかに", "much、far、a lot、a great deal などを比較級の前に置く。very は置けない", "haruka", "bunpo"],
      ["急げば急ぐほど、…見つからない", "the＋比較級を 2 つ並べる。The more I hurry, the harder it is to find 〜。the faster I try to get ready や、the less likely I am to find 〜 でもよい", "isogu", "bunpo"],
      ["出かける前の自分ほど当てにならないものはない", "「いちばん当てにならない」。no one is less reliable than I am、nothing is as unreliable as 〜、I am at my least reliable など。than me と書いてもよい。最上級で書いてもよい。向きを逆にしない", "hodo", "imi"],
      ["思い知ってからは", "「身にしみてわかってから」。since I learned the hard way that 〜、experience has taught me that 〜。since を使うなら、後ろの主節は現在完了にするのがふつう。文を分けるか、Having learned that 〜 で始めて、now を使えば、現在形でよい", "omoishiru", "bunpo"],
      ["前の晩にそろえることにしている", "いまの習慣なので、現在形か現在完了。get 〜 ready、prepare、pack などに the night before や the evening before を付ける。last night は使えない", "etense", "bunpo"] ] },

  { id: "k-kasa", title: "戻ってこない傘", topic: "和文英訳", lv: 3, min: 16, syn: ["慣用句・比喩", "主語なし", "長い連体修飾", "程度・比例"],
    ja: "友人に貸した傘が、なかなか戻ってこない。返してほしいと言えば角が立つし、かといって、なかったことにできるほど心は広くない。雨が降るたびに、言い出せないまま、空をにらんでいる。",
    sv: { q: "1 文目の「友人に貸した傘が、なかなか戻ってこない」を英文にします。目的語に the umbrella を置くとき、主語と動詞の組として、文法も意味も正しいのはどれですか。", opts: [
      { sv: ["my friend", "hasn’t returned"], ok: 1, why: "傘は自分では戻れません。返すのは友人なので、My friend still hasn’t returned the umbrella … と書けます。目的語を置かない形なら、The umbrella … still hasn’t come back でも正しい英文です。" },
      { sv: ["I", "haven’t returned"], k: "imi", c: "esubj", why: "文法は正しいのですが、「私が、まだ傘を返していない」という意味になり、貸した人と借りた人が入れかわります。" },
      { sv: ["my friend", "hasn’t been returned"], k: "bunpo", c: "esubj", why: "受け身なので、「友人が、まだ返されていない」という意味になります。後ろに目的語の the umbrella も置けません。" },
      { sv: ["my friend", "isn’t returning to"], k: "imi", why: "return to 〜 は「〜へ戻る」です。「友人が傘の所へ戻らない」という意味になります。「〜を返す」の return には、to を付けずに目的語を置きます。" } ] },
    iikae: [
      { q: "「返してほしいと言えば角が立つ」の「角が立つ」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "相手との間が、気まずくなる", ok: 1, why: "人との関係が、穏やかでなくなることです。make things awkward between us や hurt our friendship と書けます。" },
        { t: "相手よりも、自分の立場が上になる", k: "imi", why: "「立つ」を「立場」と結び付けた読みです。関係が悪くなることが出ません。" },
        { t: "言いたいことの筋が、はっきり通る", k: "imi", why: "「筋が通る」の意味です。よいことになってしまい、言うのをためらう理由になりません。" },
        { t: "町の角に立って、相手を待つことになる", k: "imi", why: "stand on the corner と 1 語ずつ訳した読みです。待ち合わせの話になります。" } ] },
      { q: "「なかったことにできるほど心は広くない」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "傘のことを忘れて許してあげられるほど、寛大ではない", ok: 1, why: "「なかったことにする」は、貸した傘のことをもう言わずに済ませることです。I am not so generous that I can just forget about it. と書けます。" },
        { t: "傘を貸したことを、自分でもほとんど覚えていない", k: "imi", why: "「なかったことにできない」のですから、よく覚えています。向きが逆です。" },
        { t: "傘をなくしても困らないほど、お金に余裕がない", k: "imi", why: "「広くない」を、お金の余裕と読んでいます。心の広さは、人を許せるかどうかの話です。" },
        { t: "傘を貸してあげるほど、親しい友人ではなかった", k: "imi", why: "傘はもう貸しています。「なかったこと」は、親しくなかったという意味ではありません。" } ] } ],
    err: { lines: [
      { t: "A friend of mine still hasn’t returned the umbrella I lent her.", why: "「なかなか〜ない」を、still と現在完了の否定で表しています。umbrella の後ろに that が省かれています。" },
      { t: "Asking for it back would make things awkward between us,", why: "Asking が主語です。ask for 〜 back は「〜を返してほしいと言う」で、it は間に入れます。" },
      { t: "but I am not enough generous", bad: 1, k: "goho", fix: "enough は、形容詞の後ろに置きます。名詞なら enough time のように前に置くので、取り違えやすい語です。", right: "but I am not generous enough" },
      { t: "to act as if I had never lent it to her.", why: "act as if 〜 は「〜であるかのようにふるまう」です。事実と違うことなので、had never lent としています。" },
      { t: "Every time it rains, I glare at the sky, still unable to bring the matter up with her.", why: "Every time は接続詞のように使えて、後ろに文を置けます。いつものことなので現在形です。glare at は「〜をにらむ」、bring 〜 up は「〜の話を切り出す」です。" } ] },
    models: [
      ["英訳例 1", "A friend of mine still hasn’t returned the umbrella I lent him. Asking for it back would make things awkward between us, but I am not generous enough to forget about it, either. So every time it rains, I glare at the sky, still unable to say anything to him about it."],
      ["英訳例 2", "I lent my umbrella to a friend quite a while ago, and I am still waiting to get it back. If I told her that I wanted it back, it would hurt our friendship. That does not mean, though, that I am kind enough to act as if nothing had happened. Whenever it rains, I find myself looking up angrily at the sky, because I can’t bring the matter up with her."]],
    parts: [
      ["友人に貸した傘が、…戻ってこない", "返すのは友人。My friend … hasn’t returned the umbrella、I haven’t got my umbrella back、The umbrella … hasn’t come back、… has yet to come back など", "esubj", "imi"],
      ["なかなか", "「まだ〜ない」と考え、still と現在完了の否定で書く。I am still waiting for 〜 や、it is taking 〜 a long time to … でもよい", "etense", "bunpo"],
      ["返してほしいと言えば角が立つ", "「返してと言うと、気まずくなる」。make things awkward、hurt our friendship、cause bad feelings、offend him など。角（corner）は使わない", "kado", "imi"],
      ["かといって", "「しかし、もう一方もできない」。but … either、at the same time、that does not mean … など。but だけでも、前後のつながりがわかればよい", "katoitte", "imi"],
      ["なかったことにできるほど心は広くない", "「忘れて許せるほど寛大ではない」。not generous enough to forget about it、… to pretend it never happened、not so big-hearted that I can let it go など。enough は形容詞の後ろ", "kokoro", "goho"],
      ["雨が降るたびに", "every time it rains、whenever it rains。いつものことなので現在形。each time や always と when の組でもよい", "tabi", "bunpo"],
      ["言い出せないまま、空をにらんでいる", "「傘のことを友人に言えずに、怒った目で空を見る」。without saying anything about it、still unable to bring it up、unable to bring myself to ask など。glare at、look up angrily at など。文を 2 つに分けてもよい", "iidasu", "imi"] ] }
);
