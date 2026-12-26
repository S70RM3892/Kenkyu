/* 二次の追加：下線部和訳 2 題（nurse は語の形と意味の広がり、heater は語のつながりと言いかえが鍵）。英文、設問、訳例はすべて自作。
   英文も解説も、その単元までに習うことだけで書いてある（表は review/eigo-tsuika29.md）。直すときも、後の単元の用語を入れない。
   形は wayaku.js の先頭の説明と同じ。読む順：wayaku.js より後、page.js・kaku.js より前に読む */
EIGO.wayaku.push(
  { id: "nurse", title: "保健室のベッド", topic: "学校と人", lv: 2, min: 16, syn: ["語義・比喩", "名詞構文", "無生物主語", "否定"],
    pre: "My mother was a school nurse for thirty years. When children came in with a stomachache, she asked them where it hurt. Most of them pointed to two or three places. “Here,” they said, “or maybe here.”",
    u: "This inability to describe the pain never weakened their claim to a bed. What raised doubts in my mother's mind was a faultless description, right down to the minute the pain began, because in her experience a child in real pain hardly ever looks at the clock.",
    post: "One morning a boy told her that his stomach had started to hurt at 9:42, on the left side, after two glasses of milk. She asked him what his next class was. “Math,” he said, and looked at the floor. She gave him a bed anyway. “Something was hurting him,” she told me years later. “It just wasn't his stomach.”",
    gloss: [["nurse", "（学校の）保健室の先生、看護師"], ["stomachache", "腹痛"], ["right down to 〜", "〜に至るまで"], ["anyway", "それでも"]],
    marks: [["主語", "This inability"], ["動詞", "weakened"], ["主語", "What raised doubts in my mother's mind"], ["動詞", "was"], ["主語", "a child"], ["動詞", "looks"]],
    bone: { q: "下線部の 1 文目で、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["This inability", "weakened"], ok: 1, why: "to describe the pain は、何ができないのかを説明しています。かっこに入れて外すと、This inability never weakened が残ります。人でなく、「できないこと」が主語です。" },
      { sv: ["the pain", "weakened"], c: "subj", why: "the pain は動詞の近くにありますが、describe の「何を」に当たります。「痛みが弱まった」という話ではありません。" },
      { sv: ["their claim", "weakened"], c: "bunkei-1", why: "their claim は weakened の後ろにあり、「何を」に当たります。弱める側は、前の This inability です。" },
      { sv: ["This inability", "describe"], c: "attach", why: "describe の前には to があります。to describe the pain は inability の中身の説明で、文の動詞にはなりません。" } ] },
    link: { name: "抽象名詞", q: "This inability to describe the pain を、「だれが、どうする」という文に戻すと、どうなりますか。", opts: [
      { en: "Most of the children could not describe the pain.", ok: 1, why: "inability は in（〜でない）＋ability（できること）で、able の仲間です。「できないこと」なので、could not に戻せます。だれができないのかは、This が受ける前の文にあります。" },
      { en: "Most of the children did not want to describe the pain.", c: "word", why: "「したがらないこと」なら reluctance（reluctant の名詞）などを使います。子どもたちは、聞かれて答えています。言いたくないのではなく、うまく言えないのです。" },
      { en: "Most of the children could not bear the pain.", c: "word", why: "describe は「様子を言葉で表す」です。「耐える」ではありません。前の文も、どこが痛いのかを答えている場面です。" },
      { en: "My mother could not describe the pain to the children.", c: "refer", why: "This は、前の文に出てきた子どもたちの答え方を受けています。母は聞く側で、痛みを言い表す側ではありません。" } ] },
    mean: { name: "語義", q: "their claim to a bed は、ここではどういうものですか。", opts: [
      { t: "ベッドで休ませてほしいという、子どもたちの正当な求め", ok: 1, why: "claim の中心は「声を上げて求める」です。claim to＋物 で「それを求める権利」になります。保健室に来た子どもが求めるベッドなので、「休ませてもらう」と読めます。" },
      { t: "ベッドで寝ていても楽にならないという、子どもたちの苦情", c: "word", why: "日本語の「クレーム」に引かれた読みです。英語の claim に「苦情」の意味はなく、苦情は complaint です。" },
      { t: "ベッドまで一人で歩けるという、子どもたちの言い分", c: "voc", why: "to を「〜まで」と、行き先のように取った読みです。それなら、前に walk や go のような動く動作が要ります。claim to＋物 の to の後ろに来るのは、求めている物です。" },
      { t: "おなかが本当に痛いのだという、子どもたちの訴え", c: "voc", why: "claim の中身を、前の the pain から取った読みです。痛いという訴えなら、claim that they are in pain のように書きます。ここでは to の後ろが a bed なので、求めている物はベッドです。" } ] },
    slip: { lines: [
      { t: "このように、痛みをうまく言い表せないからといって、ベッドで休ませてほしいという求めが軽く見られることは、決してなかった。", c: "natural", why: "「できないことが、求めを弱めなかった」を、日本語らしく開いています。「弱める」は、「軽く見られる」と言いかえました。This は「このように」で出しています。" },
      { t: "母の心に疑いが生まれるのは、痛みが始まった時刻まで挙げて、自分は悪くないと説明されたときだった。", bad: 1, c: "word", fix: "faultless は fault（誤り、欠点）＋less（ない）で、ここでは「誤りのない」です。fault には「（悪いことの）責任」の意味もあり、ずれた訳は、それを「自分は悪くない」と子どものことに使っています。しかし、faultless が説明しているのは a description です。後ろの right down to the minute（何分というところまで）も、説明のくわしさを言っています。", right: "母の心に疑いが生まれるのは、痛みが始まった時刻に至るまで、少しのまちがいもない説明を聞いたときだった。" },
      { t: "というのも、母の経験から言うと、", c: "coord", why: "because から後ろは、疑いが生まれる理由です。in her experience は「母の経験では」と、はさみこんだ言葉です。" },
      { t: "本当に痛がっている子どもは、", c: "attach", why: "in real pain は a child の説明です。「本当の痛みの中にいる」を「本当に痛がっている」としています。" },
      { t: "時計など、まず見ないからである。", c: "setsuzoku-9", why: "hardly は「ほとんど〜ない」です。hard（一生けんめいに）とは意味が離れています。hardly ever で「めったに〜ない」となります。" } ] },
    model: "このように、痛みをうまく言い表せないからといって、ベッドで休ませてほしいという子どもたちの求めが軽く見られることは、決してなかった。母が疑いを抱いたのは、痛みが始まった時刻の何分というところまで、完璧に説明されたときだった。母の経験では、本当に痛がっている子どもが時計を見ることは、めったにないからである。",
    parts: [
      ["This inability to describe the pain", "「痛みをこのように（うまく）説明できないこと」「説明できないからといって」。This は、痛い所をはっきり言えない前の文の様子を受ける。「説明しないこと」「説明したがらないこと」ではない", "refer"],
      ["never weakened their claim to a bed", "「ベッドで休ませてほしいという（子どもたちの）求めを弱めることは、決してなかった」「だからベッドを使わせない、ということは決してなかった」。claim は「求め」「権利」「言い分」のどれでもよい。「苦情」ではない。「ベッドの主張」のままでは足りない", "idiom"],
      ["What raised doubts in my mother's mind was", "「母の心に疑いを起こさせたのは…だった」「母があやしいと思ったのは…だった」。raise は「（疑いを）生じさせる」。「疑いを育てた」ではない", "voc"],
      ["a faultless description, right down to the minute the pain began", "「痛みが始まった時刻（の何分か）に至るまで、まちがいのない（完璧な）説明」「完璧に説明されること」。「責任のない説明」「欠点のある説明」ではない。the minute を「その 1 分間」としない", "word"],
      ["in her experience a child in real pain", "「母の経験では、本当に痛がっている（本当に痛い）子どもは」。「本当の苦しみの経験の中で」と、experience に続けない", "attach"],
      ["hardly ever looks at the clock", "「時計をめったに見ない」「時計などまず見ない」。「一生けんめいに見る」「いつも見る」ではない", "setsuzoku-9", "neg"] ] },

  { id: "heater", title: "玄関に置いたヒーター", topic: "アパートと人", lv: 2, min: 16, syn: ["語義・比喩", "指示内容", "無生物主語", "関係詞", "関係詞の重なり"],
    pre: "Last January the heating in our building broke down, and we had to wait ten weeks for the repair. The manager had one large heater, so he put it in the entrance hall with some chairs around it. Every evening we came down and sat there in our coats.",
    u: "This arrangement resulted from a lack of heaters, not from any wish to bring us together, and yet it resulted in conversations we had been avoiding for years. The repair in March lifted a burden from our shoulders, but it also broke a habit that none of us knew we had formed.",
    post: "Now each of us is warm behind a closed door, but the chairs are still in the hall. Last Sunday I took my tea down there. Mr. Lind from the third floor was already sitting by the wall in his coat. “The heating is working,” I told him. “I know,” he said, and he took his cup off the chair beside him.",
    gloss: [["the heating", "（建物の）暖房"], ["break down", "故障する"], ["manager", "管理人"], ["entrance hall", "玄関の広間"], ["arrangement", "（物の）置き方、やり方"]],
    marks: [["主語", "This arrangement"], ["動詞", "resulted"], ["主語", "it"], ["動詞", "resulted"], ["主語", "The repair"], ["動詞", "lifted"], ["主語", "it"], ["動詞", "broke"]],
    bone: { q: "2 文目の but の後ろで、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["it", "broke"], ok: 1, why: "it は The repair in March です。that から後ろは、どんな a habit なのかを説明しています。かっこに入れて外すと、it also broke a habit が残ります。" },
      { sv: ["none of us", "knew"], c: "subj", why: "that の後ろにある主語と動詞です。a habit の説明の中なので、文の中心にはなりません。" },
      { sv: ["we", "had formed"], c: "attach", why: "knew の後ろに続く「私たちが身につけていた」という部分です。何を身につけたのかは、前の a habit にあります。" },
      { sv: ["a habit", "knew"], c: "bunkei-1", why: "a habit は broke の後ろにあり、「何を」に当たります。knew の主語は、すぐ前の none of us です。" } ] },
    link: { name: "原因と結果", q: "1 文目の内容を、原因から結果の順に矢印で並べると、どうなりますか。", opts: [
      { t: "ヒーターが足りない → 玄関に 1 台だけ置く → 住人が話すようになる", ok: 1, why: "result from は後ろが原因、result in は後ろが結果です。a lack of heaters が原因、conversations が結果で、間に This arrangement が入ります。" },
      { t: "玄関に 1 台だけ置く → ヒーターが足りない → 住人が話すようになる", c: "word", why: "resulted from を「〜という結果になった」と読んでいます。from は「離れる、もと」なので、足りないことが、置き方の原因です。" },
      { t: "住人が話すようになる → 玄関に 1 台だけ置く → ヒーターが足りない", c: "word", why: "from と in の向きが、両方とも逆です。会話は、玄関に集まったことから生まれています。" },
      { t: "住人を親しくさせたい → 玄関に 1 台だけ置く → 住人が話すようになる", c: "neg", why: "not from any wish to bring us together とあります。親しくさせたいという願いは、原因ではないと言っています。" } ] },
    mean: { name: "語義", q: "it also broke a habit は、ここではどういうことですか。", opts: [
      { t: "夜は玄関に集まって話すという、いつのまにかできた習慣が、なくなった", ok: 1, why: "form a habit は「習慣を身につける」、break a habit は「習慣をやめる、終わらせる」です。暖房が直れば、玄関へ下りる必要がありません。十週間続いた夜の集まりが終わったのです。" },
      { t: "夜は部屋で静かに過ごすという、みんなで決めた約束が、破られた", c: "word", why: "「約束を破る」なら break a promise です。相手の名詞が habit なので、「習慣を終わらせる」と読みます。" },
      { t: "寒い部屋でがまんするという、よくない習慣を、みんなが努力してやめた", c: "natural", why: "broke の主語は it、つまり修理です。だれかが努力してやめたのではありません。また、住人は夜になると、部屋でなく玄関にいました。" },
      { t: "近所の人とは話さないという、長年の習慣が、暖房の修理で終わった", c: "refer", why: "話さない間がらは、修理の前に、玄関に集まったことで変わっています。but の前の「負担がなくなった」と反対の向きになるのは、失って惜しい習慣のほうです。" } ] },
    slip: { lines: [
      { t: "このようにヒーターが玄関に置かれたのは、台数が足りなかったからで、", c: "refer", why: "This arrangement の中身は、すぐ前の「1 台のヒーターを玄関に置き、まわりにいすを並べたこと」です。a lack of 〜 は「〜が足りないこと」なので、文に開いています。" },
      { t: "私たちを親しくさせようという考えからではなかった。", c: "neg", why: "bring us together は「私たちをいっしょにする」、つまり「親しくさせる」です。「集めよう」としてもかまいません。" },
      { t: "それなのに、その結果、何年も避けてきた会話が始まった。", c: "jisei-8", why: "had been avoiding は、その冬までの何年もの間のことです。「避けてきた」に、長く続いたことが出ています。" },
      { t: "三月の修理で、私たちの肩には重い費用の負担がかかり、", bad: 1, c: "idiom", fix: "lift は「持ち上げる」です。lift a burden from A's shoulders は、荷物を肩から持ち上げて取りのぞくことなので、「負担をなくす」になります。負担をかけるなら put a burden on です。from と on で、向きが逆になります。", right: "三月に暖房が直って、私たちは肩の荷を下ろしたが、" },
      { t: "同時に、自分たちも気づかないうちに身についていた習慣が、終わることにもなった。", c: "attach", why: "that none of us knew we had formed は a habit の説明です。we had formed a habit（習慣を身につけていた）と none of us knew（だれも知らなかった）が重なっています。" } ] },
    model: "このようにヒーターが玄関に置かれたのは、台数が足りなかったからで、私たちを親しくさせようという考えからではなかった。それなのに、その結果、私たちは、何年も避けてきた会話を交わすようになった。三月に暖房が直って、私たちは肩の荷を下ろしたが、同時に、身についていたとはだれも気づいていなかった習慣が、失われることにもなった。",
    parts: [
      ["This arrangement", "「このやり方」「このような置き方」「こうしてヒーターが玄関に置かれたこと」。1 台のヒーターを玄関に置き、いすを並べたことを指すとわかればよい。「この約束」「この整理」ではない", "refer"],
      ["resulted from a lack of heaters, not from any wish to bring us together", "「ヒーターが足りないから起こったことで、私たちを親しくさせよう（集めよう）という願いからではなかった」。from の後ろが原因。「ヒーター不足という結果になった」ではない", "neg"],
      ["and yet it resulted in conversations we had been avoiding for years", "「それなのに、（その結果）何年も（ずっと）避けてきた会話が生まれた」。in の後ろが結果。「何年も会話を避けることになった」ではない", "jisei-8", "mood"],
      ["lifted a burden from our shoulders", "「私たちの肩の荷を下ろした」「負担をなくした」「負担から解放した」。主語は The repair。「肩に負担をかけた」ではない。「肩から荷物を持ち上げた」のままでは足りない", "idiom"],
      ["it also broke a habit", "「（修理は）習慣を終わらせることにもなった」「習慣がなくなった（途切れた）」。「習慣をこわした」は、直訳だが意味は通るので、減点は小さい。「約束を破った」ではない", "word"],
      ["that none of us knew we had formed", "「私たちのだれも、身につけていたと気づいていなかった」「知らないうちに身についていた」。習慣の説明として訳す。「だれも習慣を知らなかったので、私たちが作った」ではない", "attach"] ] }
);
