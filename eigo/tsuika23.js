/* 二次の追加：和文英訳 2 題（k-subako。時制が鍵）（k-shinbun。文の骨組みが鍵）。日本語の文、設問、英訳例はすべて自作。
   どちらも、中学の文法と、その単元までに習う文法だけで書ける。文法の表と語法の確かめは review/eigo-tsuika23.md。
   形は waei.js の先頭の説明と同じ。読む順：waei.js、tsuika4.js より後、page.js・kaku.js より前に読む */
EIGO.waei.push(
  { id: "k-subako", title: "三年目の巣箱", topic: "和文英訳", lv: 2, min: 16, syn: ["時制・仮定", "主語なし", "慣用句・比喩"],
    ja: "祖父が庭の木に巣箱をかけて、三年になる。鳥はまだ一羽も入っていない。きのう庭に出ると、祖父ははしごに上って、その空き家をそうじしていた。春になったら、きっとだれかが引っ越してくると言うのである。",
    sv: { q: "2 文目の「鳥はまだ一羽も入っていない」を、（主語）（動詞）into the birdhouse yet. の形の英文にします。文法も意味も正しい組はどれですか。", opts: [
      { sv: ["No birds", "have moved"], ok: 1, why: "巣箱をかけた時から今まで、一度も起きていないことです。今に立って、それまでを見るので、現在完了にします。「一羽も〜ない」は、主語を No birds にして表しています。" },
      { sv: ["No birds", "are moving"], k: "imi", c: "etense", why: "「入っていない」の「ている」を、進行形にしています。これだと「今、入っていく途中の鳥はいない」という話になり、三年のあいだ一羽も来なかったことが出ません。" },
      { sv: ["No birds", "had moved"], k: "bunpo", c: "etense", why: "had moved は、過去のある時に立って、それまでを見る形です。この文は、今の巣箱のことを言っているので、have にします。" },
      { sv: ["Any birds", "have not moved"], k: "bunpo", why: "時の形は合っていますが、any を not より前に置いて「一羽も〜ない」とは言えません。No birds を主語にします。" } ] },
    iikae: [
      { q: "「巣箱をかけて、三年になる」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "巣箱をかけたのは、今から三年前だ", ok: 1, why: "かけたのは、過去の 1 回のことです。三年前という点に置いて過去形で書くか、その時から今までの長さを It has been three years since 〜 と書きます。become は使いません。" },
        { t: "巣箱をかけ終えるまでに、三年かかった", k: "imi", why: "It took three years to 〜 の意味です。三年は、作業にかかった長さではなく、かけた後にたった時間です。" },
        { t: "三年のあいだ、次々に巣箱をかけてきた", k: "imi", why: "have been putting up birdhouses の意味です。巣箱は 1 つで、かけたのは 1 回だけです。" },
        { t: "巣箱は三年間、庭の木にかかっていた", k: "imi", why: "was in the tree for three years の意味です。今はもうないように聞こえます。巣箱は今も木にあります。" } ] },
      { q: "「春になったら、きっとだれかが引っ越してくる」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "春が来れば、鳥が巣箱で暮らし始めるにちがいない", ok: 1, why: "「なったら」の「た」は、過去ではありません。この次の春のことです。「だれか」は鳥を人のように言っているので、英語でも someone や a new family と書けます。" },
        { t: "春が来たので、もう鳥が巣箱で暮らし始めたようだ", k: "imi", why: "「なったら」を、もう起きたことと取っています。巣箱はまだ空で、春はこれから来ます。" },
        { t: "春が来るたびに、鳥が巣箱で暮らし始めたものだ", k: "imi", why: "昔、毎年くり返していたことになります。この巣箱には、まだ一羽も入っていません。" },
        { t: "春が来れば、人が隣の空き家で暮らし始めるはずだ", k: "imi", why: "「空き家」と「だれか」を、本当の家と人の話に取っています。「その空き家」は、前の文の巣箱のことです。" } ] } ],
    err: { lines: [
      { t: "It has been three years since my grandfather put up a birdhouse in a tree in our garden.", why: "since の後ろは、始まった時を表す過去の点なので、過去形です。put は、過去形も同じ put です。" },
      { t: "The birdhouse is still empty.", why: "「まだ一羽も入っていない」を、今の様子から言っています。今の状態なので、現在形で合っています。" },
      { t: "When I went out into the garden yesterday, he was standing on a ladder and cleaning the little house.", why: "庭に出たのが点、そうじが帯です。点が帯の中にあるので、was cleaning になります。cleaning の前の was は、くり返さなくてもかまいません。" },
      { t: "“When spring will come,” he said,", bad: 1, k: "bunpo", c: "etense", fix: "「春になったら」は、時を表す節です。これからのことでも、この節の中では will を使わず、現在形にします。これからの話だということは、次の行の will が表しています。", right: "“When spring comes,” he said," },
      { t: "“someone will surely move in.”", why: "祖父の言葉をそのまま書いているので、will のままです。move in は「引っ越してくる」です。" } ] },
    models: [
      ["英訳例 1", "My grandfather put up a birdhouse in a tree in our garden three years ago, but no birds have moved in yet. When I went out into the garden yesterday, he was standing on a ladder and cleaning the empty house. He says that someone will surely move in when spring comes."],
      ["英訳例 2", "It has been three years since my grandfather put a birdhouse in one of the trees in our garden. Not a single bird has moved into it yet. Yesterday I went out into the garden and found him up on a ladder. He was cleaning the empty little house. He told me that a new family would surely move in when spring came."]],
    parts: [
      ["祖父が庭の木に巣箱をかけて", "my grandfather put up（put、hung）a birdhouse in a tree in our garden など。巣箱は nest box、bird box、a small house for birds などでもよい。put は過去形も put で、putted としない", "kakeru", "goho"],
      ["三年になる", "three years ago と過去形、または It has been three years since 〜。It is three years since 〜 や Three years have passed since 〜 でもよい。It becomes three years や、have put up 〜 three years ago としない", "sannen", "bunpo"],
      ["鳥はまだ一羽も入っていない", "今までに一度もないこと。no birds have moved in yet、not a single bird has lived in it など。have not … any birds の順でもよい。The birdhouse is still empty. と、今の様子で書いてもよい。are not entering としない", "etense", "bunpo"],
      ["きのう庭に出ると", "庭に出たのは「私」。when I went out into the garden yesterday など。1 回の出来事なので過去形にする。if としない", "esubj", "imi"],
      ["はしごに上って", "はしごの上にいたことが伝わればよい。he was standing on a ladder and …、he was up on a ladder など。was climbing a ladder だと、上る途中になる。he was on a ladder, cleaning 〜 のように、後の単元で習う形で書いてあっても、正しい英文ならよい", "hashigo", "goho"],
      ["その空き家をそうじしていた", "庭に出た時の途中のことなので、was cleaning。cleaned だと、私が出た後にそうじを始めたように読める。空き家は the empty house や the empty birdhouse。前の文に birdhouse があれば、it でもよい", "souji", "bunpo"],
      ["春になったら", "この次の春のこと。when spring comes と現在形で書く。when spring will come としない。in spring や next spring でもよい。if spring comes だと、春が来るかどうかわからない話になる", "haru", "bunpo"],
      ["きっとだれかが引っ越してくる", "someone（a new family、some birds）will surely move in、is sure to move in など。「きっと」と思っているのは祖父なので、he is sure。I'm sure は、祖父の言葉を “ ” で書くときだけ使える。come to live there でもよい", "hikkoshi", "imi"],
      ["と言うのである", "言うのは祖父。he says（said、told me）that 〜。said や told を使ったら、後ろは would と came にする。この次の春はまだ来ていないので、will と comes のままでもよい。祖父の言葉を “ ” でそのまま書いてもよい", "iu", "bunpo"] ] },

  { id: "k-shinbun", title: "箱のすきまの新聞", topic: "和文英訳", lv: 2, min: 16, syn: ["主語なし", "長い一文"],
    ja: "祖母が毎月、畑の野菜を送ってくれる。箱のすきまには、いつも古い新聞が入っている。野菜を傷めないためだというが、母は野菜を玄関に置いたまま、先に新聞を読み始める。生まれた町の様子がわかるからである。",
    sv: { q: "4 文目の「生まれた町の様子がわかる」を、（主語）（動詞）her a lot about her hometown. の形の英文にします。her は「母」です。文法も意味も正しい組はどれですか。", opts: [
      { sv: ["The newspapers", "tell"], ok: 1, why: "わかるのは母ですが、知らせてくれるのは新聞です。新聞を主語にすると、tell＋「だれに」＋「何を」の形で書けます。a lot（多くのこと）が「何を」です。日本文にない主語を、自分で立てます。" },
      { sv: ["My mother", "tells"], k: "imi", c: "esubj", why: "文の形は正しいのですが、母がほかの女の人に町のことを話す、という意味になります。母は、知らせを受け取るほうです。" },
      { sv: ["The newspapers", "explain"], k: "goho", why: "主語は合っています。ただ、explain は、後ろに「だれに」「何を」と 2 つ並べられません。explain a lot to her と、「だれに」を to のかたまりにします。" },
      { sv: ["My mother", "knows"], k: "goho", why: "「わかる」を know と訳した形です。know は、後ろに「だれに」「何を」と 2 つ並べられません。母を主語にするなら、My mother can learn a lot about her hometown. のように、後ろの形も変えます。" } ] },
    iikae: [
      { q: "「箱のすきまには、いつも古い新聞が入っている」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "箱の中の、野菜と野菜の間に、いつも古い新聞がある", ok: 1, why: "話に初めて出てくる物が「ある」と知らせる文です。「入る」という動作ではないので、There are 〜 で始められます。" },
        { t: "箱のふたを開けると、いつも古い新聞が落ちてくる", k: "imi", why: "新聞が動く話になっています。「入っている」は、そこにあるという状態です。" },
        { t: "祖母の使う箱は、いつも古い新聞紙で作ってある", k: "imi", why: "The box is made of old newspapers. の意味です。新聞は、箱の材料ではなく、中に入っている物です。" },
        { t: "箱のすきまから、いつも古い新聞の記事が読める", k: "imi", why: "can read の話になっています。日本文は、新聞がそこにあることだけを言っています。" } ] },
      { q: "「野菜を傷めないためだというが」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "新聞があれば野菜が傷つかないのだ、と祖母は言うが", ok: 1, why: "新聞を入れたのは祖母なので、わけを言うのも祖母です。すきまに詰めてあるので、「傷めない」は「ぶつかって傷つかない」ことです。keep＋「何を」＋「どんな様子」の形や、protect で書けます。" },
        { t: "新聞があれば野菜が傷つかないのだ、と母は言うが", k: "imi", c: "esubj", why: "言う人が入れかわっています。後ろの「が、母は」で、母はわけを言う人とは別の人だとわかります。" },
        { t: "野菜の保ち方が新聞にのっている、と祖母は言うが", k: "imi", why: "新聞の記事の話になっています。祖母が言っているのは、新聞を箱に入れるわけです。" },
        { t: "野菜がもう傷んでしまった、と祖母は言うが", k: "imi", why: "意味が逆です。傷めないように、新聞を入れています。" } ] } ],
    err: { lines: [
      { t: "My grandmother sends us a box of vegetables every month, and there are always some old newspapers in it.", why: "sends us a box は「だれに」「何を」の順です。there are の形は、後ろの主語 some old newspapers に合わせています。" },
      { t: "She says that they keep the vegetables safely,", bad: 1, k: "bunpo", fix: "keep the vegetables の後ろには、野菜がどんな様子かを表す語が来ます。「野菜は無事だ」と名詞を説明するので、副詞の safely ではなく、形容詞の safe にします。safely だと「安全なやり方で保管する」となり、新聞が野菜をしまっておく人のようになります。", right: "She says that they keep the vegetables safe," },
      { t: "but my mother leaves the vegetables by the front door", why: "「置いたまま」を leave で表しています。leave＋「何を」＋「どこに」で、「〜を…に置いておく」です。" },
      { t: "and begins to read the newspapers first.", why: "主語は、前の行の my mother です。leaves と begins が and で並んでいます。" },
      { t: "They tell her a lot about her hometown.", why: "They は新聞です。tell＋「だれに」＋「何を」の形で、a lot が「多くのこと」に当たります。" } ] },
    models: [
      ["英訳例 1", "Every month my grandmother sends us vegetables from her garden. There are always some old newspapers in the box, between the vegetables. She says that the papers keep them safe, but my mother leaves the vegetables by the front door and starts to read the newspapers first, because they tell her a lot about her hometown."],
      ["英訳例 2", "My grandmother grows vegetables and sends some to us every month. She always puts old newspapers between them. “The paper protects the vegetables,” she says. My mother, however, does not take the vegetables to the kitchen right away. She leaves them in the hall and reads the newspapers first. In this way she can learn a lot about the town she was born in."]],
    parts: [
      ["祖母が毎月、畑の野菜を送ってくれる", "sends us vegetables from her garden、sends vegetables to us など。日本文にない us を書く。毎月のことなので sends と現在形にする。畑は field でもよい", "okuru", "goho"],
      ["箱のすきまには、いつも古い新聞が入っている", "There are always some old newspapers between the vegetables. など。She always puts old newspapers between them. と、祖母を主語にしてもよい。There has 〜 や Old newspapers are entering 〜 としない。「すきま」は between the vegetables や in the gaps。in the box だけだと「すきま」が出ないが、意味のまちがいではない", "sukima", "bunpo"],
      ["野菜を傷めないためだ", "keep the vegetables safe、protect the vegetables など。「ぶつかって傷つかないように」と読むのが自然だが、「新鮮に保つ」と読んで keep the vegetables fresh としてもよい。safe や fresh を、safely や freshly としない。「〜するために」「〜しないように」を、後の単元で習う形で書いてあっても、正しい英文ならよい", "itameru", "bunpo"],
      ["というが", "言うのは祖母。she says that 〜, but … とする。前に「母」が出ているときは、she ではなく my grandmother と書くと確か", "esubj", "imi"],
      ["母は野菜を玄関に置いたまま", "my mother leaves the vegetables by the front door（in the hall）など。at the front door でもよい。「運ばずに、そこに置いておく」が伝わればよい。without taking them to the kitchen でもよい", "okippanashi", "goho"],
      ["先に新聞を読み始める", "starts to read（begins reading）the newspapers first など。reads 〜 first でもよい。at first は「はじめのうちは」なので使わない", "sakini", "goho"],
      ["生まれた町の", "母の生まれた町。her hometown、the town she was born in など。my hometown としない", "umareta", "imi"],
      ["様子がわかるからである", "新聞を主語にして they tell her a lot about 〜（the news from 〜）、母を主語にして she can learn a lot about 〜 など。because でつなぐか、文を分ける。Because 〜 だけで 1 つの文にしない。explain her 〜 としない", "wakaru", "goho"] ] }
);
