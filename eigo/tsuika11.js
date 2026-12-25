/* 二次の追加：下線部和訳 1 題（eki）と、長文 1 題（mori）。英文、設問、訳例、解答例はすべて自作。
   形は wayaku.js と setsumei.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika11.md。
   読む順：wayaku.js と setsumei.js より後、page.js・yomu.js より前に読む。
   [1]〜[4] は段落の番号（和訳の題は、画面では段落が 1 つに続いて出るため。長文は段落ごとに分かれて出るので付けない） */
EIGO.wayaku.push(
  { id: "eki", title: "駅に早く着く父", topic: "家族と時間", lv: 3, min: 18, syn: ["倒置", "仮定法", "形式主語・目的語", "省略", "長い主語", "後置修飾", "比較", "挿入", "指示内容"],
    pre: "[1] My father believed in being early. If a train left at ten, he was on the platform by nine, sitting on the same bench with his hat on his knees, and whoever was traveling with him sat there too. He never missed a train in his life, and he used to say, with some pride, that he had never wasted an hour waiting for the next one.\n[2] The year I turned sixteen, I set out to show him that it was nothing to be proud of. By then he had been going to the city twice a month for forty years. He kept a diary, in which he put down every trip he made, together with anything that had held him up on the way to the station: a flat tire, snow on the road, a neighbor's cows. I went through forty volumes of it at the kitchen table, with a pencil.\n[3]",
    u: "Had he left home when the rest of us thought it sensible to, he would have missed, by my count, two trains in forty years; and a man careless enough to miss one every month, and patient enough to wait an hour for the next, would have had to live to be a hundred to waste as much time as my father had spent making sure that he never wasted any.",
    post: "I took him the figures. He went over them twice, slowly, and could find nothing wrong with them. “And what was I doing all those hours?” he asked. Nothing, I said; that was the point. He nodded, and the next time he took me to the city we were on the bench by nine.\n[4] He has been dead for eleven years now. I could not tell you what we did in the city on any of those days. But I know how he met my mother, and what he was afraid of as a boy, and why he never spoke to his brother, because he told me, a little at a time, with his hat on his knees, while there was nothing else to do. The sum was right. I have checked it since. It was only that I had put the hours in the wrong column.",
    gloss: [["hold up", "（人を）足止めする"], ["flat tire", "タイヤのパンク"], ["volume", "（日記などの）1 冊"], ["sum", "計算"], ["column", "（帳簿の）欄"]],
    marks: [["主語と動詞", "he would have missed"], ["主語", "a man"], ["動詞", "would have had to live"]],
    bone: { q: "セミコロン（;）までの部分で、主節の主語と動詞はどれですか。", opts: [
      { sv: ["he", "would have missed"], ok: 1, why: "Had he left … sensible to, までは、「もし〜していたら」という条件のまとまりです。その後の he would have missed が主節です。by my count（私の数えたところでは）は、間に入った割り込みです。" },
      { sv: ["he", "Had left"], c: "order", why: "had が主語の前に出ているのは、If he had left の if が省かれたしるしです。文の終わりに疑問符もありません。ここは条件のほうで、主節ではありません。" },
      { sv: ["the rest of us", "thought"], c: "attach", why: "when から始まる「父をのぞく私たち家族が〜と思う時刻に」というまとまりの中の、主語と動詞です。" },
      { sv: ["my count", "would have missed"], c: "subj", why: "my count は by の後ろの名詞なので、主語になりません。前後のコンマで、割り込みだとわかります。列車に乗りおくれるのは he（父）です。" } ] },
    link: { name: "省略", q: "thought it sensible to の to の後ろには、どの語句が省かれていますか。", opts: [
      { en: "leave home", ok: 1, why: "同じ文の前のほうに出た left home のくり返しを、to だけで済ませた形です。it は、この to leave home を指します。もとに戻すと、when the rest of us thought it sensible to leave home（家を出るのがちょうどよいと、ほかの家族が思う時刻に）となります。" },
      { en: "miss two trains", c: "attach", why: "to の後ろのコンマで、条件のまとまりは終わります。two trains は主節の missed の目的語です。乗りおくれるのを「ちょうどよい」と思う、という話にもなりません。" },
      { en: "be on the platform by nine", c: "refer", why: "10 時の列車のために 9 時に着くのは、父のやり方です。the rest of us は父以外の家族なので、逆になります。省かれるのは、同じ文に出たばかりの語句です。" },
      { en: "be proud of it", c: "ellip", why: "proud は前の段落の語です。to だけを残して省くときは、すぐ前に出た動詞のまとまりを補います。ここでは left home です。" } ] },
    mean: { name: "語義", q: "a man careless enough … の部分は、結局、何を言っていますか。", opts: [
      { t: "同じ年数でくらべれば、父が早く着くために使った時間は、毎月乗りおくれる人がむだにする時間より、ずっと多い", ok: 1, why: "毎月乗りおくれて 1 時間ずつ待つ人が、父の使った時間に追いつくには、百歳まで生きなければならない。それほど、父の使った時間は多い、ということです。行きの列車だけで数えると、父は月に 2 時間を四十年で 960 時間、乗りおくれる人は月に 1 時間なので 80 年かかり、二十歳から始めてちょうど百歳になります。" },
      { t: "同じ年数でくらべれば、毎月乗りおくれる人がむだにする時間は、父が早く着くために使った時間より、ずっと多い", c: "comp", why: "向きが逆です。百歳まで生きて、やっと as much time as（同じだけの時間）になるのは、乗りおくれる人のほうです。" },
      { t: "毎月乗りおくれていたある人が、百歳まで生きて、父と同じだけの時間をむだにした", c: "mood", why: "would have had to は、「もしそういう人がいたら、〜しなければならなかっただろう」です。実際にいた人の話ではありません。" },
      { t: "時間を気にせず、のんびり待てる人のほうが、時間を気にする父よりも長生きする", c: "natural", why: "live to be a hundred は、時間の多さを言うために持ち出された年数です。長生きのわけを述べた文ではありません。" } ] },
    slip: { lines: [
      { t: "父をのぞく私たち家族がちょうどよいと思う時刻に、父が家を出ていたとしたら、", c: "order", why: "Had he left を If he had left に戻した、正しい訳です。to の後ろに leave home を補って読んでいます。" },
      { t: "私の数えたところでは、四十年の間に二本、列車に乗りおくれていただろう。", c: "mood", why: "would have missed は、実際には起きなかったことです。父は一本も乗りおくれていません。" },
      { t: "また、毎月一本乗りおくれるほど不注意で、しかも次の列車を一時間待てるほど気の長い人が、", c: "coord", why: "careless enough と patient enough を並べて、どちらも a man の説明にした、正しい訳です。one は a train です。" },
      { t: "列車に決して乗りおくれないようにするために父が使ったのと", bad: 1, c: "refer", fix: "never wasted any の any の後ろに省かれているのは、time です。waste（むだにする）の目的語で、すぐ前に waste as much time とあるからです。「次の列車を待って一時間をむだにしたことは一度もない」という、第 1 段落の父の自慢を受けています。train の話だと取ると、「時間をむだにしないために、こんなに時間を使った」という、この文のおかしみが消えます。", right: "時間を少しもむだにしないようにするために父が使ったのと" },
      { t: "同じだけの時間をむだにするには、百歳まで生きなければならなかっただろう。", c: "comp", why: "as much time as を「同じだけの時間」とし、would have had to を仮定の「〜しなければならなかっただろう」とした、正しい訳です。" } ] },
    model: "父をのぞく私たち家族がちょうどよいと思う時刻に、父が家を出ていたとしたら、私の数えたところでは、四十年の間に二本、列車に乗りおくれていただろう。また、毎月一本乗りおくれるほど不注意で、しかも次の列車を一時間待てるほど気の長い人が、時間を少しもむだにしないようにするために父が使ったのと同じだけの時間をむだにするには、百歳まで生きなければならなかっただろう。",
    parts: [
      ["Had he left home", "「もし（父が）家を出ていたら」。If he had left の if を省いて had を前に出した形。疑問文ではない", "order"],
      ["when the rest of us thought it sensible to", "「父をのぞく私たち家族が、家を出るのにちょうどよい（出るのが賢明だ）と思う時刻に」。to の後ろに leave home が省かれている", "ellip"],
      ["he would have missed, by my count, two trains", "「私の数えたところでは、二本乗りおくれていただろう」。実際には乗りおくれていない。miss は「さびしく思う」ではない", "mood"],
      ["careless enough to miss one every month, and patient enough to wait an hour for the next", "「毎月一本（列車に）乗りおくれるほど不注意で、次の列車を一時間待てるほど気の長い（人）」。2 つとも a man の説明", "coord"],
      ["would have had to live to be a hundred", "a man を主語にして、「百歳まで生きなければならなかっただろう」と訳す", "subj"],
      ["to waste as much time as my father had spent", "「父が使ったのと同じだけの時間をむだにするには（むだにしようと思えば）」", "comp"],
      ["making sure that he never wasted any", "「（時間を）少しもむだにしないようにするために（使った）」。any の後ろに time が省かれている", "refer"] ] }
);
EIGO.setsumei.push(
  { id: "mori", title: "だれかのために植えた木", topic: "木と時間", lv: 3, min: 45, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "Stories about foresight are popular, and here is one of the best. The dining hall of New College, Oxford, was built in the fourteenth century, and its roof was held up by great beams of oak. Some five hundred years later the beams were found to be full of beetles. Nobody could think where to find oaks of that size, until it occurred to somebody to ask the college forester. He had been expecting the question, he said. When the hall was built, oaks had been planted so that there would be new beams when the old ones failed, and the order to leave those trees alone had been handed [ア] from forester to forester for five hundred years.",
      "It is a pity that the story is not true. The college's archivist has called it a myth. The hall did get a new roof in the 1860s, and the oak for it, we are told, came from woods belonging to the college. But the college did not own those woods until 1441, by which time the hall had been standing for fifty years and more, so when it was built nobody could have set the trees [イ] for its roof. What had happened, it seems, was much more ordinary. The woodsmen cut the smaller trees, the hazel and the ash, about every twenty years, and left the oaks among them to grow for a hundred and fifty years or more. They did not know what the oaks would be wanted for. They knew only that sooner or later somebody always wants a large piece of timber. I have explained this to people who were fond of the story, and they were seldom grateful.",
      "There is another story of the same kind, and this one happens to be true. In the early nineteenth century the ships of the Swedish navy were built of oak, and the government wished to be certain that the country would never run short of it. So in the 1830s planting began on Visingsö, a long, narrow island in a lake in the south of Sweden. In time some three hundred thousand oaks were put in, with other trees between them, so that each oak would have to climb toward the light and would grow tall and straight. It was slow work, but it was carried [ウ] with great care, by people who knew that none of them would live to see the timber cut.",
      "In 1975 the navy was informed that its oaks were ready. By then warships had long been made of steel, and it had no use for them. It is easy to laugh, but the people who planted that forest were no fools. {A|They must have asked themselves how many trees a fleet would need, what should be planted between them, and how many lifetimes it would be before the first of them could be cut; what they seem not to have asked, no doubt because it never struck them as a question, was whether anyone would still be building ships of wood by the time there was wood enough to build them.}",
      "The oaks, of course, were never told that they had been a mistake. They went on growing. Today a few of them are cut at a time, to be made into floors and whisky barrels, and visitors come over by ferry to walk or cycle under the rest. None of these uses was in the plan. They turned [エ] later, as uses will once there is something to use. In this the island is not so different from the college woods. What the planter leaves us is a tree. What the tree is for can be written down, but that is the one part of the gift that does not keep.",
      "Why, then, does the false story have so many more friends than the true one? Both are about people who took trouble for the sake of others they would never meet. The difference, I think, lies in the last scene. In Oxford we go to the forester with our trouble, and find that we have been expected. On the island somebody had been expected too, but it was not us. {B|What pleases us in the story of the beams is not so much the patience of the foresters as the compliment it pays us.}",
      "The week I was born, my grandfather planted a walnut tree behind his house. It was to be my desk, he told everyone, for he had made up his mind that I would be a lawyer, and a lawyer needs a good desk. I am a nurse. I work standing up. The house is mine now, and the tree is taller than the roof. My children have hung a swing from the lowest branch, and it is seldom empty while there is light to see by. Last fall a man knocked at the door and offered me a very fair price for the walnut. I asked him what he meant to do with it. He made furniture, he said; a trunk like that would make a beautiful desk. I looked out at the swing, thanked him, and said I was sorry, but {C|the tree was already in use}."],
    gloss: [["beam", "梁（はり。屋根を支える太い横木）"], ["beetle", "甲虫（ここでは、木を食いあらす虫）"], ["forester / woodsman", "森の番人／森で木を切る人"], ["archivist", "古い記録を管理する人"], ["hazel / ash", "ハシバミ／トネリコ（木の名前）"], ["Visingsö", "ヴィシングエー島（スウェーデンの島）"], ["fleet", "艦隊"], ["keep", "（食べ物などが）長もちする"], ["walnut", "クルミの木"]],
    pool: ["aside", "up", "down", "through", "away", "back"],
    blanks: [
      { k: "ア", line: "the order to leave those trees alone had been handed [ア] from forester to forester for five hundred years", ok: "down",
        yes: "hand down 〜 は「（次の代へ）伝える」です。木を切るなという命令が、番人から番人へ、五百年にわたって伝えられてきた、となります。",
        no: {
          aside: "aside は「わきへ」です。from forester to forester（番人から番人へ）という、受けわたしの向きと合いません。",
          up: ["hand up は「（上にいる人に）手わたす」です。前の代から次の代へ伝えることは、英語では「下へ」の down で表します。", "voc"],
          through: "hand 〜 through は「（窓などを）通して手わたす」です。何を通すのかが、後ろに書かれていません。",
          away: "away は「離れた所へ」です。命令をよそへやってしまうと、次の番人に伝わりません。",
          back: ["hand back は「（もとの持ち主に）返す」です。五百年にわたって次の番人へ伝わっていくのとは、向きが逆です。", "voc"] } },
      { k: "イ", line: "when it was built nobody could have set the trees [イ] for its roof", ok: "aside",
        yes: "set 〜 aside for … は「〜を…のために取っておく」です。its roof は食堂の屋根です。食堂が建ったとき、森はまだ大学のものではなかったので、屋根のためにオークを取っておくことはだれにもできなかった、となり、作り話だったことの説明になります。",
        no: {
          up: ["set up は「組み立てる、設ける」です。森に生えている木を、屋根のために「設ける」とは言いません。", "voc"],
          through: "set 〜 through という決まった言い方はありません。「通して」では、木をどうしたのかがわかりません。",
          away: "「離れた所に置く」では、for its roof（屋根のために）とつながりません。木は、もとから森に生えています。",
          back: ["set back は「遅らせる、後ろに下げる」です。屋根のために木の育ちを遅らせる、という話はどこにもありません。", "voc"] } },
      { k: "ウ", line: "It was slow work, but it was carried [ウ] with great care", ok: "through",
        yes: "carry 〜 through は「（むずかしいことを）最後までやりとげる」です。時間のかかる仕事だったが、ていねいにやりとげられた、となります。",
        no: {
          up: "「上へ運ばれた」となります。it は slow work（時間のかかる仕事）なので、運び上げる物ではありません。",
          away: ["be carried away は「（人が）夢中になって我を忘れる」か「運び去られる」です。主語は仕事で、後ろの with great care（十分に気をつけて）とも合いません。", "idiom"],
          back: "「もとの所へ運ばれた」となります。仕事は、もとの場所にもどす物ではありません。" } },
      { k: "エ", line: "They turned [エ] later, as uses will once there is something to use.", ok: "up",
        yes: "turn up は「（思いがけず）現れる、見つかる」です。They は these uses（床や、たるや、散歩の場所という使い道）です。計画になかった使い道が、後から現れた、となります。",
        no: {
          away: ["turn away は「顔をそむける、立ち去る」です。使い道が去ってしまうと、今、床やたるに使われていることと合いません。", "refer"],
          back: "turn back は「引き返す」です。使い道は前にはなかったので、引き返す先がありません。" } }],
    qs: [
      { k: "A", kind: "wayaku", q: "下線部 (A) を日本語に訳しなさい。",
        model: "この人たちは、艦隊には何本の木が必要か、木と木の間には何を植えればよいか、最初の一本を切れるようになるまでに人の一生の何回分の時間がかかるかを、自分に問いかけたにちがいない。問わなかったらしいのは、きっとそれが疑問だとは思いもしなかったからだろうが、船を造れるだけの木がそろうころになっても、木で船を造る人がまだいるのかどうか、ということだった。",
        parts: [
          ["They must have asked themselves", "「自分に問いかけたにちがいない」「自問したはずだ」。must have ＋過去分詞は、過去のことへの確かな推量", "mood"],
          ["how many trees … what should be planted … how many lifetimes", "「何本の木が要るか」「（木の）間に何を植えればよいか」「何世代かかるか」の 3 つが並び、どれも asked の目的語", "coord"],
          ["it would be before the first of them could be cut", "「最初の一本を切れるようになるまでに、人の一生の何回分（何世代分）の時間がかかるか」。It is 〜 before … は「…までに〜かかる」", "idiom"],
          ["what they seem not to have asked", "「問わなかったらしいこと」。ここが was の主語になる。what は「何を」ではなく「〜こと」", "subj"],
          ["no doubt because it never struck them as a question", "「きっと、それが疑問だとは思いもしなかったからだろうが」。strike A as B は「A に B だと思われる」。no doubt は「疑いがない」より「きっと、たぶん」", "word"],
          ["was whether anyone would still be building ships of wood", "「木で船を造っている（木の船を造っている）人が、まだいるのかどうか（ということだった）」。主語は anyone", "attach"],
          ["by the time there was wood enough to build them", "「船を造れるだけの木がそろうころには」。them は ships", "refer"]],
        bad: [
          ["彼らは、艦隊が何本の木を必要とし、間に何を植え、最初の木が切られる前に何回生きるかを、自分にたずねなければならなかった。…", "must have asked は「問わなければならなかった」ではなく「問うたにちがいない」です。how many lifetimes it would be before … は「…までに、人の一生の何回分かかるか」です。"],
          ["…彼らは何をたずねなかったようか。疑いのない問題が彼らを打たなかったので、木の船を造る時間がまだあるかどうかだった。", "what は疑問詞ではなく「〜こと」で、was の主語を作ります。it never struck them as a question は「それが疑問だとは思いもしなかった」です。whether の中の主語は anyone で、「造る人がまだいるかどうか」となります。"]] },
      { k: "B", kind: "setsumei", q: "下線部 (B) はどういうことか。the compliment の中身を梁の話の内容にそって示し、島の話ではそれが得られないわけもわかるように、日本語で説明しなさい。", len: [130, 200],
        model: "梁の話が好まれるのは、番人たちの根気に感心するからというよりも、五百年も前の人が、後の時代の自分たちのことを考え、困ったときに要る物まで正しく見ぬいて残してくれていたと思えて、自分が大切にされたような気になれるからだということ。島の森は木の船を使う海軍のために植えられたもので、今の私たちのことを考えたものではなかったので、この喜びは得られない。",
        parts: [
          ["not so much A as B の向き", "喜びのもとを、番人たちの根気ではなく、「私たち」への the compliment の側に置いている。根気のことは、書いてあってもなくてもよい", "comp"],
          ["the compliment の中身", "昔の人が、はるか後の自分たちのことを考え、何が要るかまで見通して用意してくれていた。自分たちが、それだけ大切に思われていた", "refer"],
          ["島の話では得られないわけ", "島で考えられていたのは、木の船を造る海軍（今の私たちではない）"]],
        bad: [
          ["梁の話では、番人たちが五百年も命令を守り続けたことがすばらしく、読む人はその根気に感心するということ。", "not so much A as B は「A よりもむしろ B」です。根気（the patience）は A で、筆者が「それよりも」と言っている側です。"],
          ["番人が、木を取りに来た大学の人たちにお世辞を言ったので、喜ばれているということ。", "ほめているのは番人ではなく、the story（it）です。お世辞の言葉があるのではなく、「五百年前から考えていてもらった」という話の中身が、聞く人をいい気分にします。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) はどういうことか。祖父がこの木を植えた目的と、木の今の使われ方を示し、第 5 段落（The oaks, of course, で始まる段落）で筆者が述べている考えとのつながりがわかるように、日本語で説明しなさい。", len: [120, 190],
        model: "祖父は、弁護士になるはずの筆者の机にしようと、この木を植えた。しかし筆者は看護師になり、木は今、子どもたちのぶらんこを下げる木として毎日使われている。後の人に残るのは木だけで、何のための木かという植えた人の考えは残らず、使い道は後から生まれる。だから、机にはならなくても、この木はもう十分に役目を果たしているということ。",
        parts: [
          ["祖父の目的", "弁護士になる（と祖父が決めていた）筆者の机にするため"],
          ["今の使われ方", "子どもたちが、枝にぶらんこを下げて遊んでいる。これが in use の中身", "refer"],
          ["第 5 段落とのつながり", "植えた人が残せるのは木だけで、何のための木かは残らない。計画になかった使い道が後から現れる"],
          ["already と言えるわけ", "机にしなくても、木はもう使われている（役に立っている）。だから売らない、まで書けていると、なおよい。机を作りたいという男の申し出のことは、書いてあってもなくてもよい", "word"]],
        bad: [
          ["この木は、もうほかの人に売る約束をしてあるので、売れないということ。", "ほかの買い手は、本文に出てきません。筆者は、答える前にぶらんこを見ています。in use の中身は、子どもたちが遊んでいることです。"],
          ["祖父が筆者の机にするために植えた大切な木なので、その願いを守って売らないということ。", "筆者は机の要らない仕事に就いていて、机にする約束を守ろうとしているのではありません。第 5 段落の「何のための木かは長もちしない」という考えとも逆になります。"]] }] }
);
