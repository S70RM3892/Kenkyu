/* 二次の追加 2 題（下線部和訳 1 題、長文 1 題）。英文、設問、訳例、解答例はすべて自作。
   形は wayaku.js、setsumei.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika6.md。
   読む順：setsumei.js より後、page.js・yomu.js より前に読む。
   ringo の [1]〜[4] は段落の番号（画面では 1 つに続いて出るため） */
EIGO.wayaku.push(
  { id: "ringo", title: "どこにでもある一本の木", topic: "植物と名前", lv: 4, min: 20, syn: ["倒置", "名詞節", "比較", "長い主語", "後置修飾", "挿入", "関係詞", "語義・比喩", "省略"],
    pre: "[1] Around 1809, or so the story goes, a girl named Mary Ann Brailsford pushed a few apple seeds into a flowerpot in Southwell, a small town in the middle of England. One of them did so well that it had to be moved to the garden. Later she married and left the house, and she died without ever knowing, as far as anyone can tell, what she had done.\n[2] By 1856 the house, and the tree with it, belonged to a butcher. A local boy of seventeen named Henry Merryweather asked whether he might take cuttings from the tree and sell the young trees he raised from them. The butcher made one condition. The apple must bear his name, which was Bramley, and it is as the Bramley that every cook in Britain knows it to this day.\n[3]",
    u: "What no seed could ever have done for the tree, the boy did with a sharp knife; for an apple seed owes as much of its character to whatever tree the bee had just come from as to the tree that bore it, while a twig cut from the old tree and bound to the roots of another goes on being, in every sense that matters to a cook, the tree it was cut from, and may in this way outlive the original by centuries.",
    post: "The Bramleys sold in British shops today all go back to that one tree. To put it more exactly, they are all still growing on it.\n[4] The old tree was blown down in a storm around 1900, lived on, and is now said to be dying of a disease for which there is no cure. When I read this in the newspaper, I felt as if there had been a death in the family. My neighbor, who has a small crooked Bramley at the end of her garden, was not so easily moved. She looked it over. “It seems well enough to me,” she said, and went in to find a basket.",
    gloss: [["butcher", "肉屋"], ["cutting", "（植物を増やすために切り取る）枝"], ["twig", "小枝"], ["crooked", "曲がった"]],
    marks: [["主語", "the boy"], ["動詞", "did"], ["主語", "an apple seed"], ["動詞", "owes"], ["主語", "a twig cut from the old tree and bound to the roots of another"], ["動詞", "goes on being"], ["動詞", "may"]],
    bone: { q: "セミコロン（;）までの部分で、主節の主語と動詞はどれですか。", opts: [
      { sv: ["the boy", "did"], ok: 1, why: "What … the tree は「〜したであろうこと」という名詞のまとまりで、did の目的語です。もとの順に直すと the boy did what no seed could ever have done for the tree となります。" },
      { sv: ["What … the tree", "did"], c: "order", why: "名詞のまとまりが文の頭にあると、主語に見えます。でも、did の前には the boy という別の名詞があり、did はその動作です。文の頭のまとまりは、目的語が前に出たものです。" },
      { sv: ["no seed", "could have done"], c: "subj", why: "これは What の節の中の主語と動詞です。ここを主節にすると、後ろの the boy did とつなぐ語がなくなります。" },
      { sv: ["the tree", "did"], c: "attach", why: "the tree は前置詞 for の後ろにあり、「その木のために」というまとまりの一部です。did の主語にはなりません。" } ] },
    link: { name: "かかり先", q: "the tree it was cut from は、前のどの語句につながっていますか。", opts: [
      { en: "goes on being", ok: 1, why: "being の補語です。コンマにはさまれた in every sense that matters to a cook を外すと、goes on being the tree it was cut from（切り取られたもとの木であり続ける）とつながります。" },
      { en: "a cook", c: "order", why: "a cook の言いかえと読むと、「料理人、つまりもとの木」になります。being の補語もなくなってしまいます。" },
      { en: "matters", c: "attach", why: "matters は目的語をとりません。「大切だ」の相手は to a cook で示され、その後ろのコンマで説明は終わっています。" },
      { en: "the roots of another", c: "coord", why: "another は、根のほうになる別の木です。もとの木とは違う木なので、the tree it was cut from と並べることも、言いかえることもできません。" } ] },
    mean: { name: "語義", q: "the tree that bore it の bore は、ここではどういう意味ですか。", opts: [
      { t: "（その種を）実らせた", ok: 1, why: "it は an apple seed です。木が種に対してすることなので、「実を結ぶ」「生み出す」の bear です。種の性質は、この親の木からも来ます。" },
      { t: "（その名を）持っていた", c: "refer", why: "[2] の bear his name の bear は「（名前などを）持つ」です。ここの bore の目的語は it、つまりリンゴの種で、名前ではありません。" },
      { t: "（その重さに）耐えていた", c: "word", why: "「耐える」も bear の意味ですが、種の重さに耐えたかどうかで、種の性質が決まるわけではありません。" },
      { t: "（その種を）運んできた", c: "idiom", why: "bear には「運ぶ」という意味もありますが、木は種を運びません。前半に出てくるハチの仕事と、混ざった読み方です。" } ] },
    slip: { lines: [
      { t: "どんな種にもその木のためにできなかったであろうことを、少年は鋭いナイフでやってのけた。", c: "order", why: "What … the tree を、did の目的語として「〜を」で受けた、正しい訳です。could have done の「できなかったであろう」も出ています。" },
      { t: "というのも、リンゴの種の性質は、その種を実らせた木だけでなく、", c: "comp", why: "owes as much A to B as to C は「A を C に負うのと同じだけ、B にも負う」です。それを「C だけでなく B にも、同じくらい」と、次の行まで続けて開いた、正しい訳です。" },
      { t: "ハチが直前にいた木にも、それがどんな木であれ、同じくらい左右されるが、", c: "attach", why: "whatever tree を「それがどんな木であれ」と開いた、正しい訳です。had just come from の from の相手は、この whatever tree です。" },
      { t: "もとの木から切り取られ、別の木の根に結びつけられた小枝のほうは、", c: "attach", why: "cut と bound を、どちらも a twig の説明として読んだ、正しい訳です。bound は bind（結ぶ）の過去分詞で、another は another tree です。" },
      { t: "料理人が大切にするどの感覚で確かめても、それが切り取られたもとの木であり続け、", bad: 1, c: "word", fix: "in 〜 sense は「〜な意味で」です。sense には「感覚」もありますが、前に in があるので、「どういう意味で同じ木だと言えるか」を述べています。ずれた訳では、料理人が味やにおいを確かめる話になります。", right: "料理人にとって大切なあらゆる意味で、それが切り取られたもとの木であり続け、" },
      { t: "こうして、もとの木より何百年も長く生きることがあるからである。", c: "natural", why: "outlive は out（〜をこえて）と live で「〜より長く生きる」です。by centuries は、その差が何百年もあることを表します。どちらも出ている、正しい訳です。" } ] },
    model: "どんな種にも、その木のためにとうていできなかったであろうことを、少年は 1 本の鋭いナイフでやってのけた。というのも、リンゴの種の性質は、その種を実らせた木と同じくらい、ハチが直前にいた木にも、それがどんな木であれ左右されるのに対して、もとの木から切り取られ、別の木の根に結びつけられた小枝は、料理人にとって大切なあらゆる意味で、それが切り取られたもとの木であり続け、こうして、もとの木より何百年も長く生きることがあるからである。",
    parts: [
      ["What no seed could ever have done for the tree, the boy did", "What のまとまりは did の目的語。「どんな種にもその木のためにできなかったことを、少年はした（やってのけた）」", "order"],
      ["could ever have done", "「（どうしたって）できなかったであろう」。実際にはなかったことを想像した言い方", "mood"],
      ["owes as much of its character to … as to", "「性質を、〜にも…にも同じだけ負う」「…からと同じくらい、〜からも性質を受けつぐ」「〜に左右される度合いは、…と同じくらいだ」", "comp"],
      ["whatever tree the bee had just come from", "「ハチが直前にいた木（ハチが来る前にいた木）が、どんな木であれ」。過去完了なので、種ができる前のこと", "attach"],
      ["the tree that bore it", "「その種を実らせた（実をつけた）木」。bore は bear の過去形で、it は種", "word"],
      ["a twig cut from the old tree and bound to the roots of another", "ここまでが while の後ろの主語。「もとの木から切り取られ、別の木の根に結びつけられた小枝」", "subj"],
      ["goes on being, in every sense that matters to a cook, the tree it was cut from", "「料理人にとって大切な（重要な）あらゆる意味で、それが切り取られた（もとの）木であり続ける」。「どの意味においても」「どの点から見ても」でもよい", "natural"],
      ["may in this way outlive the original by centuries", "the original は「もとの木」。「こうして、もとの木より何百年も長く生きることがある」", "refer"] ] }
);

EIGO.setsumei.push(
  { id: "taion", title: "体温計の小さな矢印", topic: "数と体", lv: 3, min: 40, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "In the house in Ohio where I grew up there was a glass thermometer in the bathroom cabinet, and on the glass, at 98.6 degrees, was a small red arrow. To the right of the arrow lay a day in bed with a book; to the left of it lay school. It never occurred to me that anybody had decided where to put it. I thought that the temperature of the human body had been discovered, as islands are discovered, and that it had been waiting at 98.6 since the beginning of the world.",
      "The number goes back to a German doctor named Carl Wunderlich. At a time when a thermometer might have to be held in place for fifteen minutes or more, he had the temperatures of his patients in Leipzig taken at least twice a day, and in 1868 he published a book based on nearly 25,000 cases. Healthy people were not all alike, he wrote, and the same person was cooler in the morning than in the evening; anything from 36.25 to 37.5 degrees might be normal. Even these limits, he admitted, could not be fixed with certainty, and when he named a single number he could write “just about 37.”",
      "Then the book was put into English. Its new readers used the other scale, on which water freezes at 32 degrees and boils at 212, and so 37 became 98.6. The arithmetic is correct. But 37 looks like a round number, and a person who says it is usually understood to mean “37 or so.” Nobody hears 98.6 and thinks “98.6 or so.” When the scale was changed, the number was [ア] a decimal point, and with it an air of exactness, though nobody's temperature had been taken again. {A|It was the same temperature, but it no longer said the same thing.} The word “about” was still there on the page. But small words are easily lost on a long journey, and by the time the number reached our bathroom, this one was gone.",
      "An average does not have to be anybody's temperature. The average shoe size on a train may be a size that fits none of the passengers. Nor is there any line in the body with health on one side of it and illness on the other. Yet in homes and schools this average was [イ] the border between the sick and the well, just as a river may be chosen to divide two countries. {B|That a number drawn from thousands of different people has come to be used to tell any one of us whether we are as we ought to be is strange enough; stranger still is how few of us have ever thought of asking where it came from.}",
      "In 1992 a group of doctors in Baltimore published the temperatures of 148 healthy men and women. The average was 98.2. If they were right, a good many children who said that they felt ill must have been [ウ] by a red arrow that they were well enough to put on their coats and go to school. And where had the difference come from? Either the old thermometers had read too high, or the thermometers had been right and it was people who had changed.",
      "In 2020 a group at Stanford University put this to the test with three sets of American records, taken from soldiers of the Civil War examined in later life, from people examined in the early 1970s, and from patients of our own time. From each set to the next, the average went down. That alone would prove nothing, for the thermometers had changed too. But the old soldiers had not all been born in the same years, and even among them, the later a man was born, the cooler, on the whole, he was. A thermometer does not know when its patient was born. It seems, then, that the change has taken place in us. The group's guess is that people used to be ill for years on end far more often, and that a body which is always fighting something stays a little warmer. It is only a guess, and one of the Baltimore doctors still doubts whether the old records can be trusted that far. For the present, the question has to be [エ] open.",
      "Last winter my daughter, who had a math test that morning, put the thermometer under her tongue. It is an electronic one, and has no arrow. She read the number aloud, and I could hear that she had hoped for a higher one. “Is that right?” she asked. I thought of the doctor in Leipzig. “About right,” I said, and handed her her coat. {C|It had taken a hundred and fifty years to get that small word back.}"],
    gloss: [["98.6 degrees", "カ氏での値（アメリカでは、ふだんカ氏を使う）"], ["decimal point", "小数点"], ["the Civil War", "（アメリカの）南北戦争（1861〜65 年）"]],
    pool: ["given", "made", "told", "left", "taken", "found"],
    blanks: [
      { k: "ア", line: "When the scale was changed, the number was [ア] a decimal point, and with it an air of exactness", ok: "given",
        yes: "give A B の A（数）が主語になった受け身で、B の a decimal point が後ろに残っています。「小数点を与えられ、それとともに、正確そうな様子も与えられた」となります。",
        no: {
          made: ["make A B の受け身なら「A が B にされる」なので、「数が小数点にされた」となります。数に小数点が付いたのであって、数が小数点に変わったのではありません。", "voc"],
          told: "「数が小数点を告げられた」となります。告げられる相手になるのは人で、a decimal point も、告げる中身になりません。",
          left: ["leave A B の受け身なら「A が B を残される」です。残すのは、前からあったものです。37 には、小数点はありませんでした。", "voc"],
          taken: "「A から B を取る」は take B from A で、take A B とは言いません。意味も、小数点を取られてなくすことになり、98.6 に小数点が付いたのと逆です。",
          found: ["find A B の受け身なら「A が B を見つけてもらう」です。だれかが数のために小数点を探した、という話ではありません。", "voc"] } },
      { k: "イ", line: "Yet in homes and schools this average was [イ] the border between the sick and the well", ok: "made",
        yes: "make A B（A を B にする）の受け身で、「この平均が、境目にされた」となります。後ろの a river may be chosen（川が選ばれる）と同じで、人が決めた境目だ、という話です。",
        no: {
          told: "「この平均が、境目を告げられた」となります。tell の受け身の主語になって話を聞くのは、人です。",
          left: "「この平均が、境目を残された」となります。前から境目があったことになり、Nor is there any line（そんな線はない）と合いません。",
          taken: ["「境目だと見なされた」と言うなら、take A as B や take A for B の受け身で、the border の前に as や for が要ります。このままでは、the border がつながりません。", "voc"],
          found: ["「境目だとわかった」と取ると、体の中に、もとから境目があったことになります。前の文の Nor is there any line（そんな線はない）と、後ろの chosen（選ばれる）に合いません。", "refer"] } },
      { k: "ウ", line: "a good many children who said that they felt ill must have been [ウ] by a red arrow that they were well enough to put on their coats and go to school", ok: "told",
        yes: "tell A that 〜（A に〜だと言う）の受け身です。矢印より低いので「コートを着て学校へ行けるくらい元気だ」と、体温計に言われたことになります。",
        no: {
          left: "leave の受け身は「残される、置いていかれる」で、後ろに that 〜（〜だということ）は続きません。",
          taken: "take の受け身は「取られる、連れていかれる」で、後ろに that 〜（〜だということ）は続きません。",
          found: "「〜だとわかった」と言うなら It was found that 〜 です。children を主語にすると「子どもたちが見つけられた」となり、that 〜 が続きません。矢印は、子どもに伝える側です。" } },
      { k: "エ", line: "For the present, the question has to be [エ] open.", ok: "left",
        yes: "leave A open（A を開いたままにしておく）の受け身です。まだ推測で、疑う人もいるので、「この問いには、今のところ答えを出さずにおくしかない」となります。問いはもともと答えが出ていないので、make（開いた状態に変える）は合いません。",
        no: {
          taken: ["take A open という形は使いません。問いを「取りあげる」と言うなら take up で、open が余ってしまいます。", "voc"],
          found: "「問いが開いていると気づかれなければならない」となります。答えが出ていないことは、すでに前の文でわかっています。今すべきことは、開いたままにしておくことです。" } }],
    qs: [
      { k: "A", kind: "setsumei", q: "下線部 (A) はどういうことか。温度としては「同じ」だと言えるわけと、受け取られ方がどう変わったのかがわかるように、日本語で説明しなさい。", len: [90, 150],
        model: "98.6 度は 37 度を別の目盛りに正しく計算し直した値で、温度としては同じである。しかし、37 が「およそ 37 度」と受け取られるのに対し、98.6 は、だれも体温を測り直していないのに、小数点が付いたために、ちょうどその値だという正確な数に見えるようになったということ。",
        parts: [
          ["the same temperature の中身", "37 度を別の目盛りに直すと 98.6 度で、計算は正しい", "refer"],
          ["もとの数が述べていたこと", "37 は切りのよい数で、「およそ 37 度」と受け取られる", "idiom"],
          ["no longer said the same thing の中身", "98.6 は小数点が付いて、ちょうどその値だという、正確な数に見える", "neg"],
          ["正確そうに見えるわけ", "目盛りを替えただけで、体温を測り直したのではない"]],
        bad: [
          ["37 度を 98.6 度に直すときに計算を間違えたので、別の温度になってしまったということ。", "The arithmetic is correct（計算は正しい）と合いません。温度は同じです。変わったのは、数の受け取られ方です。"],
          ["目盛りが違うと、同じ体温でも数字が変わるということ。", "数字が変わることだけでは、足りません。「37 くらい」が「ちょうど 98.6」に見えるようになった、という受け取られ方の変化が、said the same thing の中身です。"]] },
      { k: "B", kind: "wayaku", q: "下線部 (B) を日本語に訳しなさい。",
        model: "何千人もの別々の人から得られた数が、私たちのだれに対しても、あるべき状態にあるかどうかを告げるのに使われるようになったということだけでも、十分に奇妙である。だが、それよりもさらに奇妙なのは、その数がどこから来たのかを尋ねてみようと思ったことのある人が、私たちの中にどれほど少ないかということだ。",
        parts: [
          ["That a number … is strange enough", "That から we ought to be までが主語。「〜ということ（だけでも）、十分に奇妙だ」", "subj"],
          ["drawn from thousands of different people", "a number の説明。「何千人もの違う（別々の）人から取られた（得られた、引き出された）」", "attach"],
          ["has come to be used to tell", "「告げる（教える）のに使われるようになった」。come to do は「〜するようになる」、be used to do は「〜するのに使われる」で、「慣れている」ではない", "mood"],
          ["any one of us whether we are as we ought to be", "「私たちのだれに対しても（だれか一人に、どの一人にも）、あるべき状態にある（しかるべき体調だ）かどうかを」", "ellip"],
          ["stranger still is how few of us", "how 以下が主語で、補語が前に出た形。「さらに奇妙なのは、〜がどれほど少ないかだ」", "order"],
          ["how few of us have ever thought of asking", "「尋ねてみようと思ったことのある人が、どれほど少ないか」「ほとんどだれも思ったことがないこと」", "neg"],
          ["where it came from", "it は a number。「その数がどこから来たのか」", "refer"]],
        bad: [
          ["何千人もの違う人が描いたあの数は、私たちに、そうあるべきかどうかを言うのに慣れてきたので、十分に奇妙だ。…", "That を「あの」と取っています。That から we ought to be までの長いまとまりが、is の主語です。また、be used to tell は「告げるために使われる」で、「言うのに慣れている」ではありません。"],
          ["…もっと奇妙な静けさは、少しの人がそれがどこから来たかを聞こうとしたことだ。", "still は比較級を強める「さらに」です。few は、数がゼロに近いことを言う語なので、how few は「どれほど少ないか」です。「少しの人が聞こうとした」では、向きが逆になります。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) について、that small word とは何かを示し、それがいつ、どのようにして失われたのか、また、筆者の答え方がなぜそれを「取りもどした」ことになるのかを、日本語で説明しなさい。", len: [120, 190],
        model: "that small word は「およそ」を表す about である。19 世紀にドイツの医師は、体温には幅があると知って「およそ 37 度」と書いたが、それが 98.6 度に直されて広まるうちに「およそ」が落ち、平均が健康と病気の境目として扱われてきた。筆者は、娘の体温について「だいたいそれでいい」と答え、体温の正しい値を、また幅のあるものとして語ったのである。",
        parts: [
          ["that small word の中身", "about（およそ、だいたい）", "refer"],
          ["もとは付いていたわけ", "ドイツの医師は、体温が人や時刻で違うと知って、「およそ 37 度」と書いた"],
          ["失われ方", "英語になり 98.6 度に直されて広まるうちに、「およそ」が落ちて、ちょうどの数、健康と病気の境目として扱われた。「いつ」は、1868 年の本が英語になった後、とわかればよい。英語の本には about が残っていたので、「訳すときに削られた」は誤り", "idiom"],
          ["取りもどしたと言えるわけ", "筆者が About right と答え、正しい体温を、幅のあるものとして語ったこと"]],
        bad: [
          ["that small word は right で、150 年かかって、正しい体温がやっとわかったということ。", "筆者の答えの About right のうち、前に一度なくなった語は about です（[3] の this one was gone）。right は、なくなったとは書かれていません。正しい値がわかったという話でもありません。"],
          ["体温計が電子式になって矢印がなくなり、体温を正確に測れるようになったということ。", "正確になったことではなく、「およそ」が戻ったことを言っています。向きが逆です。矢印がないことは、境目の目印がなくなったことを示すだけです。"]] }] }
);
