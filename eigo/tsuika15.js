/* 二次の追加：下線部和訳 1 題（chekka）と、長文 1 題（kusatori）。英文、設問、訳例、解答例はすべて自作。
   形は wayaku.js と setsumei.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika15.md。
   読む順：wayaku.js と setsumei.js より後、page.js・yomu.js より前に読む。
   [1]〜[4] は段落の番号（和訳の題は、画面では段落が 1 つに続いて出るため。長文は段落ごとに分かれて出るので付けない） */
EIGO.wayaku.push(
  { id: "chekka", title: "祖父とのチェッカー", topic: "家族とゲーム", lv: 3, min: 18, syn: ["長い主語", "相関", "挿入", "比較", "関係詞", "同格", "省略", "指示内容", "形式主語・目的語"],
    pre: "[1] The winter I was seven, my mother was in the hospital, and I spent the evenings at my grandfather's house, playing checkers with him. I won nearly every night. This did not surprise me, for I thought that I was good at it. He would hold his hand over the board for a long time, make his move, and groan when he saw what he had done.\n[2] I was past thirty before I learned anything more about it. At the funeral of one of his friends, an old man asked me whether I was any relation to Walter Price. When I told him, he shook his head. The two of them had played every Thursday for twenty years, he said, and in all that time he had beaten my grandfather twice.\n[3]",
    u: "Anyone can beat a boy of seven; but to lose to him by so little, and so late in the game, that he goes to bed quite certain that he has really won, when there is nothing he watches for so closely as some sign that he is being treated like a child, is as hard for a strong player as it is for a good actor to play a bad one and be believed.",
    post: "On the way home I went over those evenings in my mind, and of everything I could remember it was the groans that I admired most.\n[4] He is ninety-one now. He forgets whose turn it is, and sometimes he moves my pieces instead of his own. I go there on Sunday evenings, and I have learned to hold my hand over the board for a long time. Last week he won by a single piece. He did not look pleased. He looked at the board for a while, and then, for rather longer, at me. “That was very well played,” he said.",
    gloss: [["checkers", "チェッカー（盤の上で、相手のこまを取り合う二人用のゲーム）"], ["board", "盤"], ["move", "（ゲームの）一手、（こまを）動かす"], ["groan", "うめき声（を上げる）"], ["funeral", "葬式"], ["relation", "親せき"], ["piece", "こま"]],
    marks: [["主語", "to lose"], ["動詞", "is as hard"]],
    bone: { q: "セミコロン（;）の後ろの部分で、文の中心になる主語と動詞はどれですか。", opts: [
      { sv: ["to lose", "is"], ok: 1, why: "to lose から like a child までが、とても長い主語です。so 〜 that のまとまりと、when のまとまりを外すと、to lose to him … is as hard …（負けることは…と同じくらいむずかしい）が残ります。" },
      { sv: ["he", "goes"], c: "attach", why: "goes は、so little, and so late … that の後ろの動詞です。どれほどうまく負けるかを言うまとまりの一部で、文の中心ではありません。" },
      { sv: ["he", "watches"], c: "subj", why: "he watches for は、nothing を後ろから説明しています。それをふくむ when のまとまりは、長い主語の中への割り込みです。" },
      { sv: ["it", "is"], c: "comp", why: "2 つ目の as の後ろの主語と動詞で、くらべる相手を言う部分です。中心は、1 つ目の as の前の is です。" } ] },
    link: { name: "かかり先", q: "that he goes to bed の that は、前のどの語句と組になっていますか。", opts: [
      { en: "so little, and so late", ok: 1, why: "so ＋形容詞・副詞 … that 〜 の形です。so が 2 つ並び、「とてもわずかな差で、しかもとてもおそくなってから負けるので、その子は〜」と、どちらも that につながります。" },
      { en: "the game", c: "attach", why: "the game を説明する関係詞なら、that の後ろに、名詞の足りない所があるはずです。he goes to bed には、足りない所がありません。" },
      { en: "him", c: "refer", why: "that の後ろには he goes … と、主語がもうあります。him を説明する関係詞なら、that の後ろに he はいりません。" },
      { en: "as hard", c: "comp", why: "as hard は that より後ろにあり、as it is for a good actor の as と組になっています。" } ] },
    mean: { name: "語義", q: "when there is nothing から like a child までは、男の子のどんな様子を言っていますか。", opts: [
      { t: "子ども扱いされていないかどうかに、何よりも気をつけて目を光らせている", ok: 1, why: "nothing … so 〜 as A は「A ほど〜なものは、ほかに何もない」、つまり「A がいちばん〜」です。he watches for は nothing の説明で、「その子が（現れないかと）見張っているもの」です。that he is being … は、some sign（しるし）の中身です。" },
      { t: "子ども扱いされていても、そのしるしにはまったく気づかずに遊んでいる", c: "comp", why: "nothing だけを見て「何も見ていない」と取った読みです。nothing は so closely as とひとまとまりで、「それより注意して見張っているもの」がない、と言っています。" },
      { t: "勝ち負けはよく見ているが、子ども扱いのしるしは、それほど注意して見ていない", c: "coord", why: "くらべる向きが逆です。いちばん注意して見張っているのが、as の後ろの「子ども扱いのしるし」です。" },
      { t: "子どもとしてやさしくしてもらえるしるしを、何よりも楽しみに待っている", c: "word", why: "be treated like a child は「子ども扱いされる」で、一人前に見てもらえないことです。それを楽しみに待っているのなら、わざと負けたことを、これほどうまくかくす必要はありません。" } ] },
    slip: { lines: [
      { t: "七つの男の子に勝つことなら、だれにでもできる。", c: "word", why: "肯定文の anyone は「だれでも」です。beat は、ここでは「（勝負で）負かす」です。" },
      { t: "しかし、ごくわずかの差で、しかも、勝負がずっと進んでから負けて、", c: "coord", why: "by so little と so late in the game の 2 つを、どちらも lose につないだ、正しい訳です。by は差を表します。" },
      { t: "その子が、ほんとうに自分の力で勝ったとすっかり信じて寝床に入るようにすることは、", c: "attach", why: "so little, and so late … that 〜 の that 以下を、負け方の結果として訳した、正しい訳です。has really won は、「負けてもらったのではなく、ほんとうに勝った」ということです。" },
      { t: "その子が、子ども扱いされているしるしはないかと、何よりも注意深く見張っているというのに、", c: "idiom", why: "nothing … so closely as 〜 を「何よりも注意深く」と開き、when を「〜だというのに」とした、正しい訳です。" },
      { t: "強い人にとってむずかしいことであり、", c: "subj", why: "is as hard for a strong player を、長い主語（負けて、その子が…入るようにすること）につないだ、正しい訳です。" },
      { t: "そのむずかしさは、うまい役者が、悪役を演じて、本物だと思わせるのと同じほどである。", bad: 1, c: "refer", fix: "a bad one の one は、前の actor の代わりです。a bad actor は「へたな役者」で、「悪役」ではありません。悪役と読むと、うまい人がわざとへたに見せるという話でなくなり、「強い人が、わざと負ける」ことのたとえになりません。", right: "そのむずかしさは、うまい役者が、へたな役者を演じて、本物だと思わせるのと同じほどである。" } ] },
    model: "七つの男の子に勝つことなら、だれにでもできる。しかし、その子が、子ども扱いされているしるしはないかと、何よりも注意深く見張っているというのに、ごくわずかの差で、しかも勝負がずっと進んでから負けて、ほんとうに自分の力で勝ったとすっかり信じて寝床に入るようにすることは、強い人にとって、うまい役者がへたな役者を演じて本物だと思わせるのと同じくらい、むずかしい。",
    parts: [
      ["to lose to him … is as hard for a strong player", "「（その子に）…負けることは、強い人にとって同じくらいむずかしい」。to lose から like a child までが主語", "subj"],
      ["by so little, and so late in the game", "「とてもわずかな差で、しかも勝負のとてもおそい所で」。2 つとも lose につながる", "coord"],
      ["that he goes to bed quite certain that he has really won", "so 〜 that の that。「その子が、ほんとうに（自分の力で）勝ったとすっかり信じて（確信して）寝床に入るほど（ように）」", "attach"],
      ["when there is nothing he watches for so closely as some sign", "「しるしがないかと、何よりも注意深く見張っているのに」。when は「〜するときに」「〜ので」でもよい。「何も見ていない」ではない", "comp", "neg"],
      ["that he is being treated like a child", "「（自分が）子ども扱いされているという」。some sign の中身", "natural"],
      ["as it is for a good actor", "「うまい役者にとって（むずかしいの）と同じくらい」。is の後ろに hard が省かれ、it は後ろの to play 以下を受ける", "ellip"],
      ["to play a bad one and be believed", "「へたな役者を演じて、本物だと思ってもらう（信じてもらう）」。one は actor。「悪役」ではない", "refer"] ] }
);
EIGO.setsumei.push(
  { id: "kusatori", title: "イネの間に立つ草", topic: "植物と人", lv: 3, min: 50, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "Anyone who has weeded a rice field by hand knows the trouble. Among the young rice plants stands another grass. It is as green at the foot as they are, its stems are just as straight, and its shape is almost exactly [ア] of the rice around it; but nobody will ever get any rice from it. There is a way to tell the two apart. Where the leaf of the rice meets the stem there is a thin piece of skin, easy to miss, and on the other grass there is nothing. But one has to hold the leaf and look closely, and a farmer with a whole field to get through before dark does not do that for every plant.",
      "It is natural to say that the weed has disguised itself, and then to wonder how a grass could know what rice looks like. It knows nothing, of course. Its ordinary relatives are not so easily taken for rice: they are often red at the foot, and their stems spread out low over the ground. But no two plants are ever quite alike, and year after year farmers went through the rice and pulled out whatever did not seem to belong there. [イ] that could pass for rice at a glance were left standing and dropped their seeds, and the next summer their children were looked over in turn. {A|No plant had set out to look like rice, and certainly no farmer had wanted one to; all that was needed was that sharp eyes should pass over the same fields summer after summer, taking out whatever they could recognize, until nothing was left there but the rice and a weed that had been taught to look like it by the very people who were most anxious to be rid of it.}",
      "All this took time. In 2019 a group of scientists in China and the United States compared the genes of more than three hundred of these grasses from the valley of the Yangzi River, and concluded that the kind that looks like rice had parted from the ordinary kind about a thousand years ago. If they are right, a thousand summers of weeding have gone into the plant, and we may read in it what the weeders saw. They saw a touch of red at the foot, and a stem that leaned over when it should have stood up straight. The piece of skin at the base of the leaf they seem to have let go. {B|What grows among the rice today is a portrait of the farmer, or at any rate of his eye.}",
      "A weed of this kind may go further than anyone expects. Rye, according to the Russian botanist Nikolai Vavilov, began as a weed, nothing more than a nuisance in the fields. It is thought to have grown among the wheat, where the farmers pulled it up whenever they knew it, and sifted it out of the grain, and so the rye that came back each year was the rye most like wheat, with heavy grains that stayed on the stalk until the harvest. That is exactly what one asks of a crop. It is also thought that when people carried their wheat into higher and colder country, the wheat did badly and the rye did not, and that there came a year when somebody looked over his field and, instead of sighing, called it a field of rye. Centuries of being turned away had given the plant everything it needed to be let in. This is how one of the breads of Europe began, or [ウ] it is believed, for the story has never been quite proved.",
      "I think of that weed whenever somebody tells me that the cure for cheating is a stricter test. A friend of mine worked for years in an office, reading letters from people who wanted to be hired. At first she threw out the letters that had mistakes in spelling, and later the ones that did not say why the writer wished to work for that company and no other. By the time she retired there was not a mistake in any of them, and every one explained, in a fresh and personal style, why its writer could never be happy anywhere else. “I used to be able to tell,” she said to me. A test does more than sort what is put before it. Given time, it raises a crop of whatever can pass.",
      "My aunt has weeded the same garden for forty years, on her knees, and nothing, she says, gets past her. Against the south wall, in line with the roses, stands a tall, straight plant with small white flowers. She does not remember putting it in, but it looked so much at home there that she supposed she must have, and in dry weather she waters it. Last June I took a friend with me to tea, a teacher of botany, and on the way back to the car he told me in a low voice that the plant was a weed, and a very common [エ]. A week later I told her. She went out and stood in front of it for some time. “Well,” she said, “it lives here now.” {C|And she went to fill the watering can.}"],
    gloss: [["weed", "雑草。（〜の）草取りをする"], ["disguise oneself", "変装する、姿を変えてごまかす"], ["pass for 〜", "〜として通る、〜だと思われる"], ["look 〜 over", "〜を調べる、見て回る"], ["Yangzi River", "長江（中国の川）"], ["rye", "ライ麦（寒い土地でも育つ穀物。黒パンのもとになる）"], ["botanist", "植物学者"], ["nuisance", "じゃまなもの"], ["sift", "ふるいにかけて分ける"], ["stalk", "（穀物の）茎"], ["crop", "作物"], ["botany", "植物学"], ["watering can", "じょうろ"], ["foot", "（ここでは、植物の）根もと"], ["( イ )", "文の初めに来る語も、選択肢では小文字で示す"]],
    pool: ["those", "so", "it", "that", "such", "one"],
    blanks: [
      { k: "ア", line: "its shape is almost exactly [ア] of the rice around it", ok: "that",
        yes: "「その草の形」と「まわりのイネの形」が、ほとんど同じだと言っています。前に出た the shape のくり返しを避けて、that of 〜 とします。",
        no: {
          those: ["those も that と同じ使い方をしますが、複数の名詞の代わりです。ここで受けるのは its shape（単数）です。", "refer"],
          so: "so は、後ろに of 〜 を付けて名詞の代わりをすることはできません。",
          it: ["it は「その物そのもの」を指し、後ろに of the rice のような説明を付けられません。", "refer"],
          such: "such of the rice という形では、「イネの形」の意味になりません。",
          one: ["one は「（いくつかあるうちの）一つ」です。one of the rice では「イネのうちの一つ」のような形になり、「イネの形」を表せません。", "refer"] } },
      { k: "イ", line: "[イ] that could pass for rice at a glance were left standing", ok: "those",
        yes: "後ろの that could … a glance は、空所を説明する関係詞の節です。動詞が were なので複数で、「ちょっと見ただけならイネで通るもの（草）は」となる Those が入ります。",
        no: {
          so: "So that could pass … としても、could の主語がありません。後ろの were left の主語になる語もなくなります。",
          it: ["it は単数で、後ろの were と合いません。that … の節で説明を付けることもできません。", "refer"],
          such: "such that 〜 は「〜するような程度で」という形で、were left の主語になりません。",
          one: ["One that could … なら「〜できる一本は」と読めますが、単数なので were と合いません。", "subj"] } },
      { k: "ウ", line: "This is how one of the breads of Europe began, or [ウ] it is believed", ok: "so",
        yes: "so は、believe、think、say などと使って、前の文の内容を受けます。or so it is believed で「少なくとも、そう考えられている」と、言い切りを弱めています。",
        no: {
          it: ["or it it is believed とする形はありません。it is believed の it は、もう主語の場所にあります。前の文全体を「そう」と受けるのは so です。", "refer"],
          such: "such は「そのような」で、後ろに名詞が要ります。文の内容を believe の中身として受けることはできません。",
          one: ["one は「（同じ種類の）一つ」で、文の内容を受けることはできません。", "refer"] } },
      { k: "エ", line: "the plant was a weed, and a very common [エ]", ok: "one",
        yes: "a very common weed の weed を、one で受けています。one の前には、a ＋形容詞を置けます。",
        no: {
          it: ["it には、a や形容詞を付けられません。", "refer"],
          such: "such は、名詞の代わりとして a very common の後ろに置くことはできません。such a common weed のように、a の前に置きます。" } }],
    qs: [
      { k: "A", kind: "wayaku", q: "下線部 (A) を日本語に訳しなさい。",
        model: "イネに似ようとくわだてた草は一本もなかったし、まして、草がイネに似ることを望んだ農民など一人もいなかった。必要だったのはただ、鋭い目が、夏が来るたびに同じ田を見て回り、それと見分けのつくものを残らず取り除いていくことだけだった。そしてついに、田に残っているのは、イネと、一種類の雑草だけになったが、この雑草は、それをいちばん取り除きたがっていた、まさにその人々の手で、イネに似るように仕込まれたものだった。",
        parts: [
          ["No plant had set out to look like rice", "「イネに似ようとした（くわだてた）草は一本もなかった」。set out は「出発する」ではない", "word"],
          ["certainly no farmer had wanted one to", "「まして（もちろん）、草がイネに似ることを望んだ農民はいなかった」。one は草（a plant）、to の後ろに look like rice が省かれている", "ellip"],
          ["all that was needed was that sharp eyes should pass over the same fields summer after summer", "「必要だったのは、鋭い目が、毎年夏に同じ田を見て回ることだけだった」。All … needed が主語", "subj"],
          ["taking out whatever they could recognize", "「（雑草だと）見分けのつくものは何でも取り除きながら（取り除いて）」。they は eyes（草取りをする人の目）"],
          ["until nothing was left there but the rice and a weed", "「ついに、そこには、イネと一種類の雑草のほかには何も残らなくなった」。but は「しかし」ではなく「〜のほかに」", "neg"],
          ["that had been taught to look like it", "「イネに似るように仕込まれた（教えこまれた）」。it は the rice。説明されているのは a weed", "refer"],
          ["by the very people who were most anxious to be rid of it", "「それ（雑草）をいちばん取り除きたがっていた、まさにその人々によって」。be anxious to 〜 は「心配する」ではなく「ぜひ〜したがる」。この it は雑草", "idiom"]],
        bad: [
          ["…農民も、それを欲しいとは思わなかった。必要だったすべては、鋭い目が同じ田を通りすぎることで、…しかし、イネと雑草は何も残らなかった。", "wanted one to は「草がイネに似ることを望んだ」で、to の後ろに look like rice が消えています。nothing … but 〜 は「〜のほかに何も…ない」なので、イネと雑草は、最後まで残ったものです。"],
          ["…それがなくなることをいちばん心配していた人々によって、それに似るように教えられた雑草…", "be anxious to 〜 は「ぜひ〜したいと思う」、be rid of 〜 は「〜がなくなってせいせいする、〜を片づける」です。2 つの it も、はじめはイネ、終わりは雑草と、中身がちがいます。"]] },
      { k: "B", kind: "setsumei", q: "下線部 (B) はどういうことか。この草がイネに似ている点を 2 つと、似ていない点を 1 つ、本文から具体的に挙げ、それぞれが農民について何を示しているのかがわかるように、日本語で説明しなさい。", len: [130, 200],
        model: "農民は、草取りのときに目についたちがいのある草を抜き、気づかなかった草を残してきた。そのため、根もとが緑で、茎がまっすぐな所がイネにそっくりなのは、農民が色と茎の立ち方を見て草を見分けていたことを示し、葉のつけ根の薄い皮がないままなのは、農民がそこまでは見ていなかったことを示している。草の今の姿に、農民が何を見て、何を見のがしてきたかが表れているということ。",
        parts: [
          ["似ている点", "要る：色（根もとが緑なこと）と、茎がまっすぐなことの 2 つ。どちらか 1 つの代わりに、全体の形を挙げてもよい", "refer"],
          ["似ていない点", "要る：葉が茎につく所に、イネにはある薄い皮が、この草にはないこと。足りない：「細かい所がちがう」だけ"],
          ["それぞれが示すこと", "要る：似ている点は農民が見ていた所、似ていない点は農民が見ていなかった（見のがした）所であること。足りない：農民が「見分け方を知らなかった」とだけ書いたもの（本文は、見分け方はあるが、一本ずつ葉を手に取って見てはいられないと言っている）"],
          ["portrait of his eye", "要る：農民の目のつけ方（何を見て、何を見なかったか）が、草の姿に表れているということ。あれば、なおよい：目についた草を抜き、気づかなかった草を残した結果だというわけ", "idiom"]],
        bad: [
          ["農民が毎年ていねいに世話をしたので、草がだんだん農民の顔に似てきたということ。", "portrait（肖像画）を、そのままの意味で取っています。草が似たのはイネで、草に表れているのは、農民が草取りのときにどこを見ていたかです。"],
          ["この草はイネとまったく同じ姿になったので、農民の目では、もう見分けられないということ。", "本文は、葉のつけ根の薄い皮を見れば見分けられると言っています。似ていない点が残っていることも、農民の目について何かを語っている、というのが下線部の考えです。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) のおばの行動は、どういうことを表しているか。この草がそれまで抜かれずにいたわけを示し、雑草だと知ったあとのおばの態度が、第 4 段落（A weed of this kind … で始まる段落）の話の終わりで人々がライ麦に対してとった態度と、どう似ているかがわかるように、日本語で説明しなさい。", len: [130, 200],
        model: "この草は、背が高くまっすぐで、バラと並んで庭になじんで見えたので、おばは自分が植えた花だと思いこみ、抜かずに世話をしてきた。雑草だと知らされても、おばは抜かずに水をやり続け、庭の草花の一つとして受け入れることにした。じゃまな草として抜いていたライ麦を、人々がやがて作物として認めたのと同じように、取り除くはずの草を、あってよいものとして受け入れたということ。",
        parts: [
          ["抜かれずにいたわけ", "要る：庭になじんで見えた（バラと並んで、背が高くまっすぐに立っていた）ので、おばは自分が植えたものだと思っていた。足りない：「雑草だと知らなかった」だけ", "refer"],
          ["おばの行動が表すこと", "要る：雑草だと知ったうえで、抜かずに世話を続け、庭にあってよいものとして受け入れたこと。足りない：「水をやりに行った」だけ"],
          ["ライ麦の話", "要る：ライ麦も、もとは畑のじゃまな草で、後に作物として認められたこと"],
          ["似ている点", "要る：どちらも、人が、取り除くはずの草を受け入れるようになったこと。あれば、なおよい：どちらの草も、そこにあるべき植物に似ていた（そう見えた）ので残ったこと"]],
        bad: [
          ["おばは、友人の言うことを信じず、この草は雑草ではないと考えたので、水をやりに行ったということ。", "it lives here now（今はここに住んでいる）は、雑草だということを打ち消す言葉ではありません。どこから来たにしても、今はこの庭のものだと認めています。"],
          ["おばは、四十年も草取りをしてきたのに雑草に気づかなかったことがはずかしく、ごまかそうとしたということ。", "はずかしさのことは、本文に書かれていません。じゃまな草だったライ麦が、ある年、作物と呼ばれるようになった話と重ねて読みます。"]] }] }
);
