/* 英語編の共通の入れ物 EIGO と、訳や英作文が崩れる原因。番号 15（everb）は tsuika4.js にある。例文と確認問題はすべて自作。
   原因は設問の形から考えたもので、実際の答案を数えたものではない。
   ex = { en: 例文, ng: ずれた訳, ok: 直した訳 }（和文英訳の 2 つは ja: 和文、ng / ok が英文）
   drills の why = その選択肢を選んだ人への説明。文章は app.js の rich で表示する（**強調**）
   drills の from = 後から足した問題の時刻。これより前に、ほかの問題をすべて正解した人は、終えたままにする（page.js の weak） */
const EIGO = { causes: {
  word: { no: 1, name: "単語の意味", lead: "やさしい単語ほど、別の意味や別の品詞を疑います。",
    body: ["知っている意味で訳して文の形に合わないときは、先に品詞を決めます。主語の後ろで目的語を取っていれば、その語は動詞です。", "品詞が決まったら、主語と目的語の両方に合う意味を選びます。"],
    ex: { en: "The museum houses three hundred clocks.", ng: "博物館の家には、300 の時計がある。", ok: "その博物館は、300 点の時計を所蔵している。" },
    drills: [
      { q: "bear の意味はどれですか。", en: "The old bridge will not bear the weight of a truck.", opts: [
        { t: "支える", ok: 1, why: "主語が橋、目的語が the weight（重さ）なので、「重さを支える」です。" },
        { t: "がまんする", why: "「がまんする」は人が主語のときの意味です。ここの主語は橋です。" },
        { t: "運ぶ", why: "橋は動かないので、トラックの重さを運べません。" } ] },
      { q: "ran の意味はどれですか。", en: "She ran a small hotel by the lake for thirty years.", opts: [
        { t: "経営していた", ok: 1, why: "run の直後に目的語 a small hotel があります。店や宿を目的語に取る run は「経営する」です。" },
        { t: "走って行った", why: "「ホテルまで走る」なら run to a hotel と前置詞が要ります。" },
        { t: "逃げ出した", why: "「ホテルから逃げる」なら run from a hotel です。30 年という期間とも合いません。" } ] } ] },

  idiom: { no: 2, name: "比喩・熟語の直訳", lead: "絵が浮かぶ言い方は、何のたとえかを言葉に戻します。",
    body: ["単語を 1 つずつ訳して場面がおかしくなったら、熟語か比喩を疑います。", "たとえの絵を日本語でも使えるなら残し、伝わらないなら中身だけを書きます。"],
    ex: { en: "Her first novel opened doors for younger writers.", ng: "彼女の最初の小説は、若い作家のためにドアを開けた。", ok: "彼女の最初の小説は、若い作家たちに道を開いた。" },
    drills: [
      { q: "この文の意味はどれですか。", en: "The plan for a new stadium is still up in the air.", opts: [
        { t: "新しい競技場の計画は、まだ決まっていない。", ok: 1, why: "up in the air は、地面に着いていない、つまり「決着していない」ことを表す熟語です。" },
        { t: "新しい競技場を空中に建てる計画が、まだある。", why: "熟語を 1 語ずつ訳した読みです。空中にあるのは計画で、競技場の場所の話ではありません。" },
        { t: "新しい競技場の計画は、もう取り消された。", why: "up in the air は、まだ決まっていないことを表します。取り消しは決まった結果なので合いません。" } ] },
      { q: "in the same boat の意味はどれですか。", en: "We were all in the same boat: nobody had done the homework.", opts: [
        { t: "だれもが同じように困っていた", ok: 1, why: "コロンの後ろで、全員に共通する困りごとを説明しています。" },
        { t: "全員が同じ船に乗っていた", why: "直訳です。後ろの「だれも宿題をしていなかった」が、船に乗っていることの説明になりません。" },
        { t: "全員が同じ意見だった", why: "後ろに書かれているのは宿題をしたかどうかで、意見の話ではありません。" } ] } ] },

  subj: { no: 3, name: "主語の終わりの見誤り", lead: "主節の動詞を見つけるまで、主語は終わりません。",
    body: ["主語の後ろに説明が付くと、途中の動詞を主節の動詞と取り違えます。that や who の節の中の動詞と、to の後ろの原形は、主節の動詞になりません。", "動詞の候補が見つかったら、主語と数が合うかを確かめます。"],
    ex: { en: "The habit of checking the weather three times before leaving the house annoys my brother.", ng: "天気を 3 回調べる癖は、家を出る前に弟をいらだたせる。", ok: "家を出る前に 3 回も天気を調べる癖が、弟をいらいらさせる。" },
    drills: [
      { q: "主節の動詞はどれですか。", en: "The box of old letters found in the attic of an empty house was sold last week.", opts: [
        { t: "was sold", ok: 1, why: "主語は単数の The box で、was と数が合います。" },
        { t: "found", why: "found は前の名詞を説明する過去分詞です。ここで文を切ると、後ろの was sold が余ります。" },
        { t: "last", why: "last week は「先週」で、動詞ではありません。" } ] },
      { q: "主節の動詞はどれですか。", en: "What the neighbors remember most about the fire is the silence that followed.", opts: [
        { t: "is", ok: 1, why: "What から fire までが主語で、is が主節の動詞です。" },
        { t: "remember", why: "What 節の中の動詞です。ここで切ると is が余ります。" },
        { t: "followed", why: "that 節の中で the silence を説明する動詞です。" } ] } ] },

  attach: { no: 4, name: "かかり先の取り違え", lead: "直前の名詞に飛びつかず、数と文の形で確かめます。",
    body: ["関係詞の節は、すぐ前の名詞にかかるとは限りません。節の中の動詞が単数か複数か、節の中で名詞が足りない所はどこかを見ます。", "コンマで割り込みが閉じていれば、かかり先は割り込みの前まで戻ります。", "It was 〜 that … で語句を前に出して目立たせる形（強調構文）では、その語句は that の後ろの動詞にかかります。It was と that を外し、もとの場所に戻して確かめます。"],
    ex: { en: "The photographs of the harbor that were taken at dawn sold quickly.", ng: "明け方に撮られた港の、写真はすぐに売れた。", ok: "明け方に撮った、港の写真はすぐに売れた。（were なので photographs にかかる）" },
    drills: [
      { q: "that keeps us awake は、どの語にかかりますか。", en: "The noise of the trains that keeps us awake stops at midnight.", opts: [
        { t: "The noise", ok: 1, why: "keeps は単数の主語に合う形です。trains は複数なので、The noise に決まります。" },
        { t: "the trains", why: "trains は複数なので、かかるなら that keep になります。" },
        { t: "midnight", why: "関係詞の節は、前にある名詞にかかります。midnight は節の後ろにあります。" } ] },
      { q: "that were on the kitchen table は、どの語にかかりますか。", en: "I lost the keys to the house that were on the kitchen table.", opts: [
        { t: "the keys", ok: 1, why: "were は複数の主語に合う形なので、the keys です。" },
        { t: "the house", why: "house は単数なので、かかるなら that was になります。" },
        { t: "I", why: "that 節は名詞の説明です。I を後ろから説明しているのではありません。" } ] },
      { from: Date.UTC(2026, 11, 24, 23), q: "この文の意味はどれですか。", en: "It is when the children are asleep that the house seems largest.", opts: [
        { t: "子どもたちが眠っているのは、家がいちばん広く感じられるときだ。", why: "かかり方が逆です。目立たせているのは、It is と that の間にある「子どもたちが眠っているとき」のほうです。" },
        { t: "家がいちばん広く感じられるのは、子どもたちが眠っているときだ。", ok: 1, why: "It is と that を外して戻すと、The house seems largest when the children are asleep. です。when から asleep までは、seems largest にかかります。" },
        { t: "それは、子どもたちが眠っている、いちばん広い家だ。", why: "この It は、前に出た物を指す「それ」ではありません。when から asleep までは時を表し、the house の説明ではありません。" } ] } ] },

  coord: { no: 5, name: "並列の範囲の取り違え", lead: "and の後ろの形を見て、同じ形を前から探します。",
    body: ["and、or、but は、同じ形のものを結びます。後ろが原形なら前の原形、疑問詞＋to なら前の疑問詞＋to です。", "結ぶ 2 つが決まったら、両方に共通する主語や目的語を確かめます。"],
    ex: { en: "The manual explains how to clean the filter and when to replace it.", ng: "説明書は、フィルターと交換の時期を掃除する方法を説明している。", ok: "説明書には、フィルターの掃除のしかたと、いつ交換すればよいかが書いてある。" },
    drills: [
      { q: "and が結んでいるのはどれとどれですか。", en: "The children learned to read the clouds and predict rain.", opts: [
        { t: "read と predict", ok: 1, why: "predict は原形なので、to の後ろの read とそろいます。「雲を読み、雨を予測することを学んだ」です。" },
        { t: "learned と predict", why: "learned と並ぶなら predicted になります。" },
        { t: "the clouds と rain", why: "and の直後は predict です。rain はその目的語です。" } ] },
      { q: "umbrellas は、どの動詞の目的語ですか。", en: "He collected and repaired umbrellas that people had thrown away.", opts: [
        { t: "collected と repaired の両方", ok: 1, why: "and が 2 つの動詞を結び、目的語を共有しています。「傘を集めて直していた」です。" },
        { t: "repaired だけ", why: "collected にも目的語が要ります。何を集めたのかが訳から消えます。" },
        { t: "had thrown away だけ", why: "thrown away の目的語は that で、umbrellas を受けています。umbrellas 自体は主節の目的語です。" } ] } ] },

  ellip: { no: 6, name: "省略の見落とし", lead: "足りない所には、前と同じ形を戻します。",
    body: ["主語や動詞が足りない所では、すぐ前にある同じ形の文を探し、語を戻してから訳します。", "if や when の直後に分詞や形容詞が来たら、主節の主語と be 動詞を補います。"],
    ex: { en: "Some of the bells were cast in bronze, others in iron.", ng: "鐘のいくつかは青銅で作られ、ほかは鉄の中にあった。", ok: "青銅で作られた鐘もあれば、鉄で作られた鐘もあった。" },
    drills: [
      { q: "did not の後ろに補う語はどれですか。", en: "She promised to call if she could, but she did not.", opts: [
        { t: "call", ok: 1, why: "約束した動作 call が省かれています。「電話すると約束したが、しなかった」です。" },
        { t: "promise", why: "「約束しなかった」となり、前の promised と矛盾します。" },
        { t: "could", why: "did not の後ろには動詞の原形が入ります。could は入りません。" } ] },
      { q: "If と repaired の間に補う語はどれですか。", en: "If repaired in time, the roof will last another winter.", opts: [
        { t: "it is", ok: 1, why: "主節の主語 the roof を受けて If it is repaired となります。「間に合うように直せば」です。" },
        { t: "it has", why: "「屋根が何かを直した」という能動の意味になります。" },
        { t: "they are", why: "主節の主語 the roof は単数です。" } ] } ] },

  refer: { no: 7, name: "指示内容が空のまま", lead: "「それ」で済ませず、中身を言えるまで確かめます。",
    body: ["it、they、this、such、do so が出たら、候補を前の文から探し、もとの位置に代入します。数が合い、意味が通るものだけが残ります。", "this は名詞 1 つではなく、前の文の内容全体を受けることがよくあります。"],
    ex: { en: "The city closed the tram line and sold the cars. This upset the drivers.", ng: "市は路面電車の路線を廃止し、車両を売った。この車両は運転手を怒らせた。", ok: "市が路面電車の路線を廃止し、車両も売ったことに、運転手たちは腹を立てた。" },
    drills: [
      { q: "the latter は何を指しますか。", en: "The bakery raised its prices, but it also made its loaves bigger. Few customers noticed the latter.", opts: [
        { t: "パンを大きくしたこと", ok: 1, why: "the latter は、並んだ 2 つのうち後のほうです。" },
        { t: "値段を上げたこと", why: "先に出てきたほうなので、the former です。" },
        { t: "客が少ないこと", why: "Few customers は「気づいた客はほとんどいなかった」という意味で、the latter の中身ではありません。" } ] },
      { q: "those は何を指しますか。", en: "The rooms on the north side are smaller than those on the south side.", opts: [
        { t: "the rooms", ok: 1, why: "北側の部屋と南側の部屋を比べています。those は the rooms のくり返しを避けた語です。" },
        { t: "the sides", why: "前にあるのは単数の the north side です。代入すると「南側にある側」となります。" },
        { t: "the people", why: "人は前に出てきません。部屋と人の大きさを比べることになります。" } ] } ] },

  neg: { no: 8, name: "否定の範囲", lead: "not がどこまでを打ち消すかを決めます。",
    body: ["not every、not always は「すべてが〜とは限らない」という部分否定です。none、never は全部を打ち消します。", "not A but B は「A ではなく B」、not only A but also B は「A だけでなく B も」です。only があるかどうかで意味が分かれます。"],
    ex: { en: "Not every key on this ring opens a door.", ng: "この輪のかぎは、どれもドアを開けられない。", ok: "この輪のかぎが全部、ドアを開けられるわけではない。" },
    drills: [
      { q: "この文から言えることはどれですか。", en: "None of the three clocks is exactly right.", opts: [
        { t: "正確な時計は 1 つもない。", ok: 1, why: "none は全部を打ち消します。" },
        { t: "正確な時計も、そうでない時計もある。", why: "それは Not all of the three clocks … の意味です。" },
        { t: "正確な時計は 1 つだけある。", why: "none は 0 個を表します。" } ] },
      { q: "この文から言えることはどれですか。", en: "The two sisters do not always agree.", opts: [
        { t: "2 人の意見が合わないこともある。", ok: 1, why: "not always は「いつも〜とは限らない」です。" },
        { t: "2 人の意見はいつも合わない。", why: "それは never agree の意味です。" },
        { t: "2 人の意見はいつも合う。", why: "not を落とした読みです。それは The two sisters always agree. の意味です。" } ] } ] },

  comp: { no: 9, name: "比較の相手・向き", lead: "何と何を比べ、どちらが上かを決めます。",
    body: ["than や as の後ろを見て、比べている 2 つを文の形でそろえます。省かれた語は、前の節から戻します。", "no more A than B は「B が A でないのと同じで、A でない」です。B には、A でないことが明らかなものが来ます。"],
    ex: { en: "This old map is no more reliable than a child's drawing.", ng: "この古い地図は、子どもの絵ほどは信頼できない。", ok: "この古い地図は、子どもの絵と同じで、当てにならない。" },
    drills: [
      { q: "この文から言えることはどれですか。", en: "Nothing worries the captain less than the rain.", opts: [
        { t: "船長は、雨のことをいちばん気にしていない。", ok: 1, why: "雨ほど船長を心配させないものはない、つまり心配の度合いは雨が最も小さいという意味です。" },
        { t: "船長は、雨のことをいちばん心配している。", why: "それは Nothing worries the captain more than the rain. の意味です。less の向きが逆です。" },
        { t: "船長には、心配なことが何もない。", why: "Nothing worries the captain で文を切った読みです。後ろの less than the rain まで入れて、雨と比べます。" } ] },
      { q: "この文から言えることはどれですか。", en: "She plays the violin no less skillfully than her teacher.", opts: [
        { t: "彼女の腕前は、先生に劣らない。", ok: 1, why: "no less 〜 than は「〜に劣らず」です。先生が上手であることが前提です。" },
        { t: "彼女の腕前は、先生に及ばない。", why: "no を落として less だけを読んだ訳です。" },
        { t: "彼女も先生も、上手ではない。", why: "それは no more skillfully than の意味です。" } ] } ] },

  natural: { no: 10, name: "日本語として不自然", lead: "名詞のまとまりは「だれが、どうする」に開きます。",
    body: ["動詞や形容詞から来た名詞は、文に戻します。his refusal to sign は「彼が署名を拒んだこと」です。", "物が主語で人が目的語の文は、主語を「〜のために」「〜すると」と読みかえ、人を主語にします。"],
    ex: { en: "His refusal to sign delayed the opening of the school.", ng: "彼の署名への拒否が、学校の開きを遅らせた。", ok: "彼が署名を拒んだため、学校の開校が遅れた。" },
    drills: [
      { q: "意味を変えずに、日本語らしく直した訳はどれですか。", en: "A glance at the clock told her that she was late.", opts: [
        { t: "時計をちらりと見て、彼女は遅刻だと気づいた。", ok: 1, why: "見たのも気づいたのも彼女です。told her を「彼女は〜とわかった」と開いています。" },
        { t: "時計を見た人が、彼女に遅刻だと教えた。", why: "ほかの人は出てきません。told の主語は「ちらりと見ること」です。" },
        { t: "時計を見ていたせいで、彼女は遅刻した。", why: "時計を見たのは遅刻の原因ではなく、遅刻に気づいたきっかけです。" } ] },
      { q: "意味を変えずに、日本語らしく直した訳はどれですか。", en: "The discovery of a mistake in the design saved the company a fortune.", opts: [
        { t: "設計の誤りが見つかったおかげで、会社は大金を失わずに済んだ。", ok: 1, why: "save＋人＋お金は「人がお金を使わずに済む」です。The discovery of を「見つかった」と動詞に開いています。" },
        { t: "設計の誤りのおかげで、会社は大金を手に入れた。", why: "役に立ったのは誤りの発見です。save は「手に入れる」ではなく「失わずに済む」です。" },
        { t: "会社は大金をかけて、設計の誤りを見つけた。", why: "a fortune は saved の目的語で、発見にかけた費用ではありません。" } ] } ] },

  mood: { no: 11, name: "仮定・時制を落とす", lead: "would と had の後ろに、起きていないことが隠れています。",
    body: ["if がなくても、would や could があれば仮定を疑います。主語や without 〜 が「もし〜なら」を表すことがあります。", "訳すときは、実際に起きたことと、起きていないことを書き分けます。"],
    ex: { en: "A shorter rope would have saved us an hour.", ng: "短いロープが、1 時間を節約した。", ok: "もっと短いロープだったら、1 時間は節約できただろう。" },
    drills: [
      { q: "実際に起きたことはどれですか。", en: "Without the map, we would have missed the turn.", opts: [
        { t: "曲がり角に気づいた。", ok: 1, why: "「地図がなかったら見落としていただろう」なので、実際には地図があり、見落としませんでした。" },
        { t: "曲がり角を見落とした。", why: "would have missed は、起きなかったことを表します。" },
        { t: "地図を持っていなかった。", why: "Without the map は「もし地図がなかったら」という仮定です。" } ] },
      { q: "この文から言えることはどれですか。", en: "He talks as if he owned the island.", opts: [
        { t: "話し手は、彼を島の持ち主だとは思っていない。", ok: 1, why: "as if の後ろの過去形は、話し手が事実と違うと見ていることを表します。" },
        { t: "彼は昔、その島を持っていた。", why: "owned は過去のことではなく、いまの事実と違う仮定です。主節は現在形の talks です。" },
        { t: "彼は、島を買いたいと話している。", why: "話の中身は書かれていません。書かれているのは話し方です。" } ] } ] },

  order: { no: 12, name: "語順の入れかわりに気づかない", lead: "否定や場所の語句で文が始まったら、do や動詞の後ろに主語がないかを見ます。",
    body: ["否定の語句や only 〜 が前に出ると、do、did、had などが主語の前に来ます。疑問文と同じ語順ですが、疑問文ではありません。", "Had、Were、Should で始まり、疑問符のない文は、if を省いた「もし〜なら」です。主語を前に戻し、if を補って読みます。", "コンマやダッシュではさまれた割り込みは、いったん外して主節をつなぎます。"],
    ex: { en: "Only after the rain stopped did we notice the second bridge.", ng: "雨がやんだ後だけ、2 つ目の橋に注意した。", ok: "雨がやんで初めて、2 つ目の橋に気づいた。" },
    drills: [
      { q: "stood の主語はどれですか。", en: "Behind the counter stood a boy of about ten.", opts: [
        { t: "a boy", ok: 1, why: "場所を表す句が前に出て、主語が動詞の後ろに回っています。" },
        { t: "the counter", why: "the counter は前置詞 Behind の後ろにあるので、主語になりません。" },
        { t: "ten", why: "ten は of about ten の一部で、男の子の年齢です。" } ] },
      { q: "この文から言えることはどれですか。", en: "Never had the village seen such a crowd.", opts: [
        { t: "そこまでの人出は、村にとって初めてだった。", ok: 1, why: "The village had never seen such a crowd. の never が前に出た形です。" },
        { t: "村の人は、その人出に気づかなかった。", why: "never は「それまで一度も〜ない」です。目の前の人出を見なかったのではありません。" },
        { t: "その村に人が集まることは、二度となかった。", why: "had seen は、その時までのことを表します。後のことは書かれていません。" } ] },
      { from: Date.UTC(2026, 11, 24, 23), q: "この文から言えることはどれですか。", en: "Had the letter come a day earlier, he would have taken the job.", opts: [
        { t: "彼は、その仕事に就かなかった。", ok: 1, why: "If the letter had come a day earlier の if を省き、had を前に出した形です。「手紙が 1 日早く来ていたら、就いていただろう」なので、実際には就いていません。" },
        { t: "手紙が 1 日早く来たので、彼はその仕事に就いた。", why: "Had を見落として、起きたことと読んだ訳です。would have taken は、起きなかったことを表します。" },
        { t: "手紙が 1 日早く来たのかどうか、話し手はたずねている。", why: "語順は疑問文と同じですが、疑問符がありません。コンマの後ろには、he would have taken という主節が続いています。" } ] } ] },

  esubj: { no: 13, name: "主語の選び方（和文英訳）", lead: "「〜は」がそのまま英文の主語になるとは限りません。",
    body: ["日本語の「〜は」は話題を示す印です。英文では、その動作をするのがだれか、何かを決めてから書き始めます。", "だれでもよいときは you や people を主語にします。"],
    ex: { ja: "この店は夜遅くまで本が読める。", ng: "This shop can read books until late at night.", ok: "You can read books in this shop until late at night." },
    drills: [
      { q: "「この川は冬でも泳げる。」の英文はどれですか。", opts: [
        { en: "You can swim in this river even in winter.", ok: 1, why: "泳ぐのは人なので、主語は You です。川は場所として in this river に回ります。" },
        { en: "This river can swim even in winter.", why: "川が泳ぐという意味になります。" },
        { en: "It can swim in this river even in winter.", why: "It が指すものがなく、何が泳ぐのかわかりません。" } ] },
      { q: "「昨日、駅で財布を盗まれた。」の英文はどれですか。", opts: [
        { en: "I had my wallet stolen at the station yesterday.", ok: 1, why: "have＋物＋過去分詞で「物を〜される」です。" },
        { en: "I was stolen my wallet at the station yesterday.", why: "盗まれたのは財布です。I was stolen は「私が盗まれた」になります。" },
        { en: "Yesterday was stolen my wallet at the station.", why: "主語がなく、文になっていません。" } ] } ] },

  etense: { no: 14, name: "時制の選び方（和文英訳）", lead: "「た」「ている」を見たら、いつのことかを決めます。",
    body: ["日本語の「た」は、過去の 1 回、過去の習慣、完了のどれにも使います。英文では、いつ起きて、いまも続いているかで形を選びます。", "過去の 2 つのことの前後を示すときは、先に起きたほうを had＋過去分詞にします。"],
    ex: { ja: "子どものころは、よくこの川で泳いだものだ。", ng: "I often swim in this river when I was a child.", ok: "I used to swim in this river when I was a child." },
    drills: [
      { q: "「駅に着いたときには、電車はもう出ていた。」の英文はどれですか。", opts: [
        { en: "When I got to the station, the train had already left.", ok: 1, why: "着いたのは過去で、電車が出たのはその前です。先に起きたほうが had left になります。" },
        { en: "When I got to the station, the train has already left.", why: "has left はいまの時点での完了です。過去の got と並べられません。" },
        { en: "When I got to the station, the train will already leave.", why: "will は未来のことを表します。" } ] },
      { q: "「この町に住んで十年になる。」の英文はどれですか。", opts: [
        { en: "I have lived in this town for ten years.", ok: 1, why: "十年前に始まり、いまも続いているので現在完了です。" },
        { en: "I live in this town for ten years.", why: "現在形は、過去から続いた長さを表せません。" },
        { en: "I am living in this town since ten years.", why: "過去から続くことは have lived で表します。since の後ろには、始まった時点が来ます。" } ] } ] },

  voc: { no: 16, name: "動詞の後ろの語のつながり", lead: "「何を」の後ろや受け身の後ろに語が残ったら、その語の役目を決めます。",
    body: ["make、keep、leave、call、have などは、後ろに「何を」と「どうだ」を並べることがあります。間に「は」や「が」を入れて通れば、「A を B にする」「A を B のままにする」「A を B と呼ぶ」です。have＋物＋過去分詞は「物を〜してもらう、〜される」です。", "受け身では「何を」が主語に回り、残りの語が動詞の後ろに続きます。A was made B は「A は B にされた」、A was given B は「A は B を与えられた」です。もとの形に戻すと、残った語の役目がわかります。"],
    ex: { en: "My grandmother always kept the back door unlocked.", ng: "祖母はいつも、かぎのかかっていない裏口を持っていた。", ok: "祖母はいつも、裏口のかぎを開けたままにしていた。" },
    drills: [
      { q: "この文の意味はどれですか。", en: "At the age of nine, she was given a key to the library.", opts: [
        { t: "9 歳のとき、彼女は図書室のかぎを人にあげた。", why: "was given は受け身です。あげたのは、この文に出てこないほかの人です。" },
        { t: "9 歳のとき、彼女は図書室にかぎをかけられた。", why: "a key は、与えられた物です。かぎをかける動作は、どこにも書かれていません。" },
        { t: "9 歳のとき、彼女は図書室のかぎをもらった。", ok: 1, why: "They gave her a key to the library. の her が主語に回り、a key が後ろに残った形です。かぎを受け取ったのは彼女です。" } ] },
      { q: "木を切ったのはだれですか。", en: "The farmer had the old tree cut down before the storm.", opts: [
        { t: "農家の人自身", why: "自分で切ったのなら、cut down the old tree か had cut down the old tree です。この文では、had と cut の間に the old tree があります。" },
        { t: "だれも切っていない。木はあらしで倒れた。", why: "before the storm なので、あらしが来る前のことです。cut down は「切りたおす」で、風で倒れることではありません。" },
        { t: "農家の人が頼んだ、ほかの人", ok: 1, why: "the old tree と cut down は「木が切られる」という関係です。have＋物＋過去分詞で、「木を切ってもらった」となります。" } ] },
      { q: "a liar（うそつき）は、だれのことですか。", en: "The guide who had warned the climbers was called a liar.", opts: [
        { t: "the guide", ok: 1, why: "They called the guide a liar. を受け身にした形です。the guide と a liar が「案内人はうそつきだ」の関係で、「案内人は、うそつきと呼ばれた」となります。" },
        { t: "the climbers", why: "the climbers は who の節の中で、warned の目的語です。was called の主語は The guide です。" },
        { t: "案内人を呼びつけた、別の人", why: "「うそつきに呼ばれた」なら、was called by a liar と by が要ります。a liar は、案内人に付けられた呼び名です。" } ] } ] }
} };
