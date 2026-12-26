/* 二次の追加：下線部和訳 2 題（barber は準動詞、pizza は関係詞が鍵）。英文、設問、訳例はすべて自作。
   英文も解説も、中学の文法と、その単元までに習う文法だけで書いてある（表は review/eigo-tsuika27.md）。直すときも、後の単元の形や用語を入れない。
   形は wayaku.js の先頭の説明と同じ。読む順：wayaku.js より後、page.js・kaku.js より前に読む */
EIGO.wayaku.push(
  { id: "barber", title: "第一金曜日の床屋", topic: "祖父と床屋", lv: 2, min: 16, syn: ["後置修飾", "分詞構文", "否定", "指示内容"],
    pre: "On the first Friday of every month my grandfather puts on a clean shirt and walks to Frank's barbershop. He has done this for forty years.",
    u: "With almost no hair left to cut, he still goes to have it cut, and Frank, trying not to finish too soon, keeps the scissors moving in the air around my grandfather's ears for half an hour. The two men seem to have decided long ago not to talk about it.",
    post: "Then Frank holds up a mirror, and my grandfather looks at the back of his head for a long time. “A little shorter in the back,” he sometimes says. Last winter Frank was ill, and a young man took his place. He looked at my grandfather's head and told him kindly that he did not need a haircut. My grandfather was home again in ten minutes. He took off the clean shirt. “I need a haircut,” he said.",
    gloss: [["barbershop", "床屋"], ["scissors", "はさみ"], ["haircut", "散髪"]],
    marks: [["主語", "he"], ["動詞", "goes"], ["主語", "Frank"], ["動詞", "keeps"], ["主語と動詞", "The two men seem"]],
    bone: { q: "下線部の 1 文目で、はじめに出てくる「主語と文の動詞」の組はどれですか。", opts: [
      { sv: ["he", "goes"], ok: 1, why: "With から 1 つ目の cut までは、文に様子を足すかたまりです。外すと he still goes が残ります。goes には、主語 he に合う es が付いています。" },
      { sv: ["almost no hair", "left"], c: "subj", why: "left は過去形にも見えますが、ここでは過去分詞です。hair は With の後ろにあり、with のかたまりの中にいるので、文の主語にはなりません。" },
      { sv: ["he", "have"], c: "voc", why: "have の前に to があります。to の後ろは原形で、文の動詞ではありません。文の動詞なら、he に合わせて has になります。" },
      { sv: ["it", "cut"], c: "voc", why: "have の後ろに it と cut が並んだ形で、cut は過去分詞です。文の動詞なら、it に合わせて cuts になるはずです。" } ] },
    link: { name: "だれの動作か", q: "he still goes to have it cut で、it を cut するのはだれですか。また、to have は、goes とどうつながっていますか。", opts: [
      { t: "切るのは床屋のフランク。切ってもらう目的で出かける", ok: 1, why: "have A done で「A を〜してもらう」です。it（髪）は「切られる」側なので、cut は過去分詞です。to have は、出かける目的を表しています。" },
      { t: "切るのは祖父。自分で切る目的で出かける", c: "voc", why: "自分で切るなら goes to cut it です。have の後ろに it が先に出て、その後ろに cut があるので、切る人は別にいます。" },
      { t: "切るのは祖父。自分で切り終えてから出かける", c: "voc", why: "to have cut it という、前のことを表す形と取り違えた読みです。その形では、have のすぐ後ろに過去分詞が来ます。ここでは、間に it があります。" },
      { t: "切るのはフランク。切ってもらいに行かなくてはならない", c: "word", why: "have to do（〜しなければならない）と取り違えた読みです。ここの並びは have to ではなく、to have です。" } ] },
    mean: { name: "語のつながり", q: "The two men seem to have decided long ago not to talk about it は、二人のどんな様子を言っていますか。", opts: [
      { t: "そのことは話さないと、ずっと前に決めたらしい", ok: 1, why: "to have decided は、seem より前のことを表します。not は後ろの to talk を打ち消し、not to talk about it が、決めた中身になっています。" },
      { t: "ずっと前に決めたことを、もう話さなくなったらしい", c: "neg", why: "not to talk about it を、決めた後の様子だと考えた読みです。decided to do の to do は、何を決めたのかを表します。" },
      { t: "そのことは話さないと、これから決めるらしい", c: "juntai-9", why: "to have decided は、もう決めてあることを表します。long ago（ずっと前に）も付いているので、これからの話ではありません。" },
      { t: "そのことを話すとは、ずっと前から決めていないらしい", c: "neg", why: "not が decided を打ち消すと考えた読みです。それなら not が to have decided の前に来ます。ここでは、to talk のすぐ前にあります。" } ] },
    slip: { lines: [
      { t: "前の散髪で、髪をほとんど残さず切ってしまったのに、", bad: 1, c: "attach", fix: "left は「残っている」と hair を説明しています。to cut も hair を説明していて、「（これから）切るための髪」です。髪を切り終えたという話ではありません。後で、代わりの若い人が散髪はいらないと言ったのも、髪がもうほとんどないからです。", right: "切る髪は、もうほとんど残っていないのに、" },
      { t: "祖父はそれでも、髪を切ってもらいに出かける。", c: "voc", why: "it は hair です。still は「それでも」「今でも」のどちらでもかまいません。" },
      { t: "フランクは、早く終わりすぎないように気をつけて、", c: "neg", why: "not は to finish too soon を打ち消しています。「早く終わらせまいとして」でもかまいません。" },
      { t: "祖父の耳のまわりの、何もない所で、三十分間はさみを動かし続ける。", c: "natural", why: "in the air は「空中で」です。髪に当てずに動かしているので、「何もない所で」と言いかえています。" },
      { t: "二人は、そのことは話さないでおこうと、ずっと前に決めたらしい。", c: "refer", why: "「そのこと」は、切る髪がないのに散髪を続けていることです。訳では「そのこと」のままでかまいません。" } ] },
    model: "切る髪はもうほとんど残っていないのに、祖父はそれでも髪を切ってもらいに出かける。フランクは、早く終わりすぎないように気をつけて、祖父の耳のまわりの何もない所で、三十分間はさみを動かし続ける。二人は、そのことは話さないでおこうと、ずっと前に決めたらしい。",
    parts: [
      ["With almost no hair left to cut", "「切る（ための）髪がもうほとんど残っていないのに」。「残っていない状態で」「残っていないが」でもよい。almost を落とさない。「髪をほとんど切らずに残して」「切り残しがほとんどなくて」ではない", "attach"],
      ["he still goes to have it cut", "「祖父は、それでも（今でも）髪を切ってもらいに行く」。切るのは床屋。「自分で切りに」「切ってから」ではない。日本語の「髪を切りに行く」は、床屋で切ってもらう意味にもなるので、認める", "voc"],
      ["trying not to finish too soon", "「早く終わりすぎないようにしながら」「早く終わらせまいとして」。気をつけているのはフランク。「早く終わらせようとせずに」は、意味がずれる", "neg"],
      ["keeps the scissors moving in the air around my grandfather's ears for half an hour", "「祖父の耳のまわりの空中で、三十分間はさみを動かし続ける」。in the air を落とすと、本当に髪を切っていることになる", "natural"],
      ["The two men seem to have decided long ago", "「二人は、ずっと前に決めたらしい（ようだ）」。「らしい」は今の推量、「決めた」は前のこと。「決めるらしい」「決めたらしかった」ではない", "juntai-9", "mood"],
      ["not to talk about it", "「そのことは話さない（口にしない）と」。決めた中身。it は、切る髪がほとんどないのに散髪を続けていること。「髪がないこと」とだけ取ってもよい", "refer"] ] },

  { id: "pizza", title: "おばにかかってくる電話", topic: "電話と町", lv: 2, min: 17, syn: ["関係詞", "挿入", "指示内容", "長い主語"],
    pre: "In our small town, my aunt's telephone number is almost the same as the pizza shop's. For a year she just said “Wrong number” and hung up. Now there is a card with the shop's number beside her phone.",
    u: "Callers who she thinks are only hungry are given the number they meant to call. Callers whose voices tell her something else are asked what they had for lunch, which has brought my aunt several friends whose faces she has never seen.",
    post: "Mr. Lopez calls on Mondays. He has known for two years that she does not make pizza. Last month my aunt had a bad cold, and for three days she let the phone ring. On the fourth evening a boy from the shop came to her door with a pizza she had not ordered. It was already paid for. Inside the lid somebody had written, “And what did you have for lunch?”",
    gloss: [["hang up", "電話を切る"], ["caller", "電話をかけてくる人"], ["mean to do", "〜するつもりである"], ["lid", "（箱の）ふた"]],
    marks: [["主語", "Callers"], ["動詞", "are given"], ["主語", "Callers"], ["動詞", "are asked"]],
    bone: { q: "下線部の 1 文目で、文全体の主語と動詞はどれですか。", opts: [
      { sv: ["Callers", "are given"], ok: 1, why: "who she thinks are only hungry が Callers の説明です。2 つ目の are の前で説明が終わり、外すと Callers are given the number が残ります。" },
      { sv: ["Callers", "are only hungry"], c: "subj", why: "1 つ目の are は、who で始まる説明の中の動詞です。ここを文全体の動詞にすると、後ろの are given が余ります。" },
      { sv: ["she", "thinks"], c: "attach", why: "she thinks は、who の後ろに入りこんだ語句です。Callers の説明の中にあるので、文全体の主語と動詞にはなりません。" },
      { sv: ["they", "meant"], c: "attach", why: "they meant to call は the number の説明です。number の後ろに which か that が省かれています。" } ] },
    link: { name: "which の中身", q: "which has brought my aunt several friends の which は、何を受けていますか。", opts: [
      { t: "相手に、昼に何を食べたかをたずねること", ok: 1, why: "コンマの後ろの which は、前に述べた内容の全体を受けることがあります。たずねると話が始まり、それがおばに友達を連れてきました。" },
      { t: "相手が、その日の昼に食べたもの", c: "attach", why: "すぐ前の what they had for lunch だけを受けると考えた読みです。食べたものが、おばに友達を連れてきたことになり、意味が通りません。" },
      { t: "電話から聞こえてくる、相手の声", c: "refer", why: "voices を受けると考えた読みです。voices は複数なので、受けるなら has ではなく have になります。" },
      { t: "相手に、ピザ屋の番号を教えること", c: "refer", why: "前の文の内容です。番号を教える相手と、昼のことをたずねる相手は、別の人たちです。which は、同じ文の中の内容を受けています。" } ] },
    mean: { name: "説明の読み方", q: "Callers who she thinks are only hungry は、どんな人たちのことですか。", opts: [
      { t: "おなかがすいているだけだと、おばが思う人たち", ok: 1, why: "she thinks をいったん外すと、who are only hungry が見えます。who は are の主語の代わりです。そこに「〜とおばが思う」を戻します。" },
      { t: "おなかがすいているのはおばのほうだと、思っている人たち", c: "order", why: "思う人と、思われる人が逆です。thinks のすぐ前は she なので、思うのはおばです。それに、are の主語は、1 人のおばではありません。" },
      { t: "おなかをすかせて、おばのことを思い出す人たち", c: "subj", why: "who を thinks の主語にした読みです。who は複数の Callers を受けるので、主語なら think となり、she も要りません。" },
      { t: "おばがいつも気にかけている、おなかのすいた人たち", c: "word", why: "「〜のことを気にかける」なら、thinks の後ろに about や of が要ります。ここの thinks は、「〜だと思う」です。" } ] },
    slip: { lines: [
      { t: "おなかがすいているだけだとおばが思う相手には、かけるつもりだった番号を教える。", c: "voc", why: "are given は「与えられる」側です。日本語では、おばを「する」側にして「教える」とすると自然です。番号は、ピザ屋の番号です。" },
      { t: "声をかけてきて、おばに別の話を始める相手には、", bad: 1, c: "subj", fix: "whose voices tell her something else は、もとの文に戻すと Their voices tell her something else. です。tell の主語は「声」で、電話の相手ではありません。声の調子から、おなかがすいているのとは別の何かがわかる、ということです。相手が別の話をするなら、Callers who tell her something else となります。", right: "声の様子から、それだけではないとわかる相手には、" },
      { t: "昼に何を食べたのかをたずねる。", c: "voc", why: "are asked の主語は Callers なので、たずねられるのは電話の相手、たずねるのはおばです。" },
      { t: "そのおかげで、おばには友達が何人かできた。", c: "refer", why: "bring A B は「A に B をもたらす」です。「おばに何人かの友達をもたらした」を、日本語らしく言いかえています。" },
      { t: "どの友達も、おばは顔を一度も見たことがない。", c: "attach", why: "whose faces は seen の目的語で、もとの文は She has never seen their faces. です。前から順に訳して、ここで文を分けてもかまいません。" } ] },
    model: "おなかがすいているだけだとおばが思う相手には、かけるつもりだった番号を教える。声の様子から、それだけではないとわかる相手には、昼に何を食べたのかをたずねる。そのおかげで、おばには、顔を一度も見たことのない友達が何人かできた。",
    parts: [
      ["Callers who she thinks are only hungry", "「おなかがすいているだけだと、おば（彼女）が思う（電話の）相手は」。思うのはおば、おなかがすいているのは相手。「電話をかけてくる人は、おなかがすいているだけだ」と言い切らない", "attach"],
      ["are given the number they meant to call", "「かけるつもりだった番号を教えてもらえる」「…番号を教える」。番号を教えるのはおば。the number が meant to call の「何に」に当たる", "voc"],
      ["Callers whose voices tell her something else", "「声が、おばに何か別のことを伝えてくる相手」「声の様子から、それだけではないとわかる相手」。伝えるのは声。「別の話をする人」ではない", "subj"],
      ["are asked what they had for lunch", "「昼に何を食べたかをたずねられる」「昼に何を食べたかをたずねる」。「昼に食べたものをきかれる」でもよい。「昼食をたのまれる」ではない", "word"],
      ["which has brought my aunt several friends", "「そのことが、おばに何人かの友達をもたらした」「そのおかげで友達が何人かできた」。which は、昼のことをたずねるという内容を受ける。「友達が昼食を持ってきた」ではない", "refer"],
      ["whose faces she has never seen", "「（その人たちの）顔を、おばが一度も見たことのない」。friends の説明。「おばの顔を見たことがない友達」ではない", "order"] ] }
);
