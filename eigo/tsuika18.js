/* 二次の追加：下線部和訳 1 題（furuhon。語の意味を文脈から決めるのが鍵）と、和文英訳 1 題（k-tabi。受け身が鍵）。英文、日本語の文、設問、訳例はすべて自作。
   形は wayaku.js と waei.js の先頭の説明と同じ。事実と語法の確かめは review/eigo-tsuika18.md。
   読む順：wayaku.js、waei.js、tsuika4.js より後、page.js・kaku.js より前に読む。
   [1]〜[4] は段落の番号（和訳の題は、画面では段落が 1 つに続いて出るため） */
EIGO.wayaku.push(
  { id: "furuhon", title: "郵便で届いた古本", topic: "本と商売", lv: 3, min: 20, syn: ["語義・比喩", "関係詞", "比較", "名詞節", "譲歩", "挿入", "無生物主語", "否定"],
    pre: "[1] Last winter, on a bookseller's list, I came across a novel that I had been hoping to find ever since I was a student. It was an early edition, the price was lower than I had expected, and beside the title stood the word “good,” with a row of abbreviations after it that I did not trouble to look up. I sent my money the same evening. The book that arrived had a spine faded to a pale brown, a dark ring on the cover where somebody had once put down a cup, and notes in pencil, in a small, neat hand, down the side of almost every page.\n[2] I do not often complain, but I wrote to the seller and asked him, as politely as I could, what would have to happen to a book before he stopped calling it good. He answered by return of post. He was sorry, he said, but I had been reading his list as if it were written in ordinary English.\n[3]",
    u: "A man who sells old books by post, he explained, cannot afford words that flatter: “fine” has to be kept for a copy that hardly looks as if anyone has ever opened it, and “fair,” which would be high praise for a judge, is as close as good manners will let the trade come to saying that a book has been through a great deal; as for “good,” it promises the buyer no more than that, however badly the years have treated his copy, not a page is wanting.",
    post: "If I was not satisfied, he added, I had only to send the book back.\n[4] I did not send it back. When I finally read the notes, they turned out to be the work of somebody who had taken a dislike to the hero on the first page, had argued with him for two hundred more, and then, at the end of chapter nine, had written only “Oh.” I went back to chapter nine and read it again, slowly, to find out what I had missed. Since then I have begun to answer the notes, in pencil, underneath. The book, I suppose, is now only “fair.”",
    gloss: [["list", "（ここでは、売る本の）目録"], ["edition", "（本の）版"], ["abbreviation", "略語"], ["spine", "本の背"], ["hand", "（ここでは）筆跡"], ["by return of post", "折り返しの郵便で"], ["take a dislike to 〜", "〜をきらいになる"], ["“fine”, “fair”, “good”", "訳では、英語のまま書いてよい"]],
    marks: [["主語", "A man who sells old books by post"], ["動詞", "cannot afford"], ["主語と動詞", "“fine” has to be kept"], ["主語", "“fair,”"], ["動詞", "is as close"], ["主語と動詞", "it promises"]],
    bone: { q: "“fair,” から a great deal までの部分で、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["“fair”", "is"], ok: 1, why: "コンマにはさまれた which … a judge は、“fair” への付け足しです。外すと “fair” is as close as …（「fair」は、…と同じくらい近い）が残ります。" },
      { sv: ["“fair”", "would be"], c: "subj", why: "would be は、which の節の中の動詞です。ここを中心にすると、後ろの is の主語がなくなります。" },
      { sv: ["good manners", "will let"], c: "comp", why: "2 つ目の as の後ろの主語と動詞です。どれくらい近いのかを言うまとまりの中にあります。" },
      { sv: ["a book", "has been"], c: "attach", why: "saying that の後ろの主語と動詞です。何と言うのか、という中身です。" } ] },
    link: { name: "かかり先", q: "no more than that の that は、「〜ということ」というまとまりを作ります。そのまとまりの中で、中心になる文はどれですか。", opts: [
      { en: "not a page is wanting", ok: 1, why: "however … his copy は、コンマにはさまれた割り込みです。外すと、it promises the buyer no more than that not a page is wanting となり、約束の中身が that の後ろに続きます。" },
      { en: "however badly the years have treated his copy", c: "attach", why: "「どれほど〜でも」という割り込みです。まとまりの中にはありますが、中心ではありません。これだけでは、何を約束したのかが決まりません。" },
      { en: "a book has been through a great deal", c: "refer", why: "これは、前の saying that の that が作るまとまりです。no more than that の that を「それ」と取り、この文を受けると読むと、後ろの not a page is wanting が、どこにもつながらずに残ります。" },
      { en: "anyone has ever opened it", c: "refer", why: "“fine” の説明の中の言葉です。セミコロンと as for “good,” で、話は “good” に移っています。" } ] },
    mean: { name: "語義", q: "この売り手の目録で、本の状態がよいものから順に並べると、どうなりますか。下線部だけでなく、文章の全体から決めなさい。", opts: [
      { t: "fine → good → fair", ok: 1, why: "fine は、開いた人がいるとは思えないほどの本に付きます。残る 2 つは、最後の文でわかります。good だった本が、私の書きこみも増えて、今では only “fair”（せいぜい fair）になっています。" },
      { t: "good → fine → fair", c: "word", why: "good を、ふだんの「よい」のまま読んでいます。good の本は、背の色があせ、しみが付き、書きこみだらけでした。fine のほうが、ずっと上です。" },
      { t: "fine → fair → good", c: "refer", why: "fine が最初なのは合っています。最後の文の only “fair” は、good から下がったことを言っています。" },
      { t: "fair → fine → good", c: "word", why: "fair を、裁判官に使うときのほめ言葉のまま読んでいます。同じ語でも、古本に使うと、ほめる意味が消えます。" } ] },
    slip: { lines: [
      { t: "郵便で古本を売る者には、実物よりよく聞こえる言葉を使う余裕はない、と売り手は説明した。", c: "voc", why: "cannot afford は「〜する余裕がない」です。お金の話ではなく、そんなことをしたら自分が困るので「〜するわけにはいかない」ということです。words that flatter は、本を実物よりよく見せる言葉です。" },
      { t: "「fine」は、これまでにだれかが開いたとはほとんど思えないような一冊のために、取っておかなければならない。", c: "word", why: "copy は「写し」ではなく、同じ本の中の「一冊」です。be kept for 〜 は「〜のために取っておかれる」です。" },
      { t: "また「fair」は、裁判官についてなら大変なほめ言葉になるだろうが、", c: "attach", why: "for a judge は「裁判官に対して使うなら」です。裁判官がほめるのではありません。裁判官なら「公正だ」という意味になります。" },
      { t: "古本屋仲間では、その本が大きな取引を重ねてきたということを、礼儀を失わずに言える、ぎりぎりの言葉である。", bad: 1, c: "word", fix: "a great deal は「たくさんのこと」、be through 〜 は「〜（つらいこと）を経験する」です。deal には「取引」の意味もあり、すぐ前に the trade がありますが、「大きな取引」なら、わざわざ礼儀を気にして言うことではありません。しみや書きこみの付いた本の話とも合いません。", right: "古本屋仲間では、その本がさんざんな目にあってきたということを、礼儀を失わずに言える、ぎりぎりの言葉である。" },
      { t: "「good」はといえば、年月のせいでその本がどれほどひどく傷んでいようと、一ページも欠けてはいないと、買い手に約束しているだけである。", c: "neg", why: "wanting は、ここでは「欠けている」という形容詞です。ページが主語なので「ほしがっている」では合いません。no more than は「〜だけ」です。" } ] },
    model: "郵便で古本を売る者には、実物よりよく聞こえる言葉を使う余裕はない、と売り手は説明した。「fine」は、これまでにだれかが開いたとはほとんど思えないような一冊のために、取っておかなければならない。「fair」は、裁判官についてなら大変なほめ言葉になるだろうが、古本屋仲間では、その本がさんざんな目にあってきたということを、礼儀を失わずに言える、ぎりぎりの言葉である。「good」はといえば、年月のせいでその本がどれほどひどく傷んでいようと、一ページも欠けてはいないと、買い手に約束しているだけなのである。",
    parts: [
      ["A man who sells old books by post … cannot afford words that flatter", "「郵便で古本を売る者には、実物よりよく聞こえる（お世辞の、ほめすぎの）言葉を使う余裕はない」。「使うわけにはいかない」でもよい。「言葉を買うお金がない」ではない", "voc"],
      ["“fine” has to be kept for a copy that hardly looks as if anyone has ever opened it", "「だれかが開いたとはほとんど思えないような（ほぼ新品に見える）一冊のために、取っておかなければならない」。copy は「一冊」「本」。「写し」「コピー」ではない。hardly の打ち消しを落とさない", "setsuzoku-9", "neg"],
      ["which would be high praise for a judge", "「裁判官についてなら（裁判官に使えば）、大変なほめ言葉になるだろうが」。「公正だ」という意味は、書きそえても、書かなくてもよい。「裁判官がほめる」ではない", "attach"],
      ["is as close as good manners will let the trade come to saying that", "「古本屋仲間（この商売の人たち、業界）が、礼儀を守りながら〜と言うのに、いちばん近い言い方だ」。「礼儀の許すかぎりで、〜と言っているのに等しい」でもよい。the trade は「貿易」ではない", "comp"],
      ["a book has been through a great deal", "「本が、さんざんな目にあってきた」「いろいろなことをくぐりぬけてきた」。傷んでいることが伝わればよい。「取引」ではない", "idiom"],
      ["as for “good,” it promises the buyer no more than that", "「good について言えば、〜ということを買い手に約束しているだけだ（〜ということしか約束しない）」。that を「それ」と訳さない", "refer"],
      ["however badly the years have treated his copy", "「年月がその本をどれほどひどく扱っていても」。「どれほど古びて（傷んで）いても」と開いてもよい。his は買い手のこと。「彼の」と訳さなくてよい", "natural"],
      ["not a page is wanting", "「一ページも欠けていない（全部のページがそろっている）」。「一ページも求められていない」ではない", "word"] ] }
);
EIGO.waei.push(
  { id: "k-tabi", title: "旅先で頼まれる写真", topic: "和文英訳", lv: 3, min: 18, syn: ["主語なし", "慣用句・比喩", "文末のぼかし", "長い連体修飾"],
    ja: "旅に出ると、なぜか知らない人によく写真を頼まれる。スマートフォンを渡しても、持って逃げられる心配はないと思われているのだろう。信用されて悪い気はしないので喜んで引き受け、念のため、いつも二枚ずつ撮ることにしている。ところが先日、旅の写真を見返していて、自分の写っているものが一枚もないのに気づいた。今ごろは、私の撮った写真が、だれが撮ったのかも忘れられたまま、どこかの家の壁に飾られているのかもしれない。",
    sv: { q: "2 文目の「持って逃げられる心配はない」を、They must think that even if they hand me their phone,（主語）（動詞）. の形の英文にします。文法も意味も正しい組はどれですか。", opts: [
      { sv: ["I", "will not run away with it"], ok: 1, why: "持って逃げるとすれば「私」です。日本語は「逃げられる」ですが、英語では、する側を主語にして能動で言います。it は their phone です。" },
      { sv: ["they", "will not be run away with it"], k: "bunpo", c: "esubj", why: "「（自分たちが）持って逃げられる」を、そのまま写した形です。run away with の目的語は電話で、頼んだ人たちではありません。困る人を主語にする受け身は、英語にはありません。" },
      { sv: ["I", "will not be run away with it"], k: "bunpo", why: "主語は合っています。「逃げられる」につられて受け身にしたので、私が持って行かれる側になり、it も行き場がなくなります。" },
      { sv: ["their phone", "will not run away with me"], k: "imi", c: "esubj", why: "「電話が私を連れて逃げることはない」という意味になります。する側とされる側が逆です。" } ] },
    iikae: [
      { q: "「知らない人によく写真を頼まれる」を、英語にしやすい日本語に言いかえます。この文章の意味に合うのはどれですか。", opts: [
        { t: "知らない人が、自分たちを撮ってほしいと、よく私に頼む", ok: 1, why: "電話を渡すのは相手で、二枚撮るのは私です。だれが、だれに、何を頼むのかがそろったので、strangers often ask me to 〜 とも、I am often asked by strangers to 〜 とも書けます。" },
        { t: "知らない人が、私を撮らせてほしいと、よく私に頼む", k: "imi", why: "撮る人と写る人が逆です。後の文で、いつも二枚ずつ撮っているのは私です。" },
        { t: "知らない人が、私の写真を分けてほしいと、よく私に頼む", k: "imi", why: "ask me for a picture の意味です。頼まれているのは、写真という物ではなく、撮ることです。" },
        { t: "知らない人に、私を撮ってほしいと、私がよく頼む", k: "imi", why: "頼む側と頼まれる側が逆です。「頼まれる」のは私です。" } ] },
      { q: "「だれが撮ったのかも忘れられたまま」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "撮った人のことを、もうだれも覚えていない状態で", ok: 1, why: "「忘れられる」を「だれも覚えていない」と、能動に開いています。with nobody remembering 〜 や though nobody remembers 〜 につながります。" },
        { t: "写っている人のことを、もうだれも覚えていない状態で", k: "imi", why: "who was in the picture の意味です。忘れられたのは、写っている人ではなく、撮った人です。" },
        { t: "写真があることに、もうだれも気づかない状態で", k: "imi", why: "写真そのものが忘れられた、という意味になります。忘れられたのは「だれが撮ったのか」です。" },
        { t: "撮った場所のことを、私がもう覚えていない状態で", k: "imi", why: "忘れたのは、写真を飾っている家の人です。「だれが」が「どこで」に変わってもいます。" } ] } ],
    err: { lines: [
      { t: "When I travel, I am often asked by strangers, for some reason, to take their picture.", why: "ask me to 〜 の me が主語になった受け身です。「写真」は「自分たちの写真」なので、their を付けています。" },
      { t: "I suppose they think that there is no danger of my running away with their phone.", why: "「思われている」を、they think と能動で言っています。my は、running away をするのが私だということを表します。" },
      { t: "It is rather nice to be trusted, so I gladly say yes, and I always take two pictures, just in case.", why: "信用されるのは私なので、to be trusted と受け身にします。to trust だと、私がだれかを信用することになります。" },
      { t: "The other day, while looking through the pictures from my trips, I noticed that I was not in any of them.", why: "「気づいた」は notice の能動です。「自分の写っているものがない」を「私はどれにも入っていない」と言いかえています。" },
      { t: "By now, one of the pictures I took may be hanging on the wall of somebody's house, though nobody there remembers who it was taken.", bad: 1, k: "bunpo", fix: "it was taken は「それは撮られた」で、もう文がそろっています。すると、who（だれ）の役目がありません。撮った人をきいているので、who を take の主語にして who took it とします。受け身のままなら、by を残して who it was taken by とします。hanging は「掛かっている」で、正しい形です。", right: "By now, one of the pictures I took may be hanging on the wall of somebody's house, though nobody there remembers who took it." } ] },
    models: [
      ["英訳例 1", "When I travel, I am often asked by strangers, for some reason, to take their picture. They must think that even if they hand me their phone, I will not run away with it. It is rather nice to be trusted, so I am glad to do it, and I always take two pictures, just in case. The other day, however, when I was looking through the pictures from my trips, I realized that I was not in a single one of them. By now, a picture that I took may be hanging on the wall of somebody's house, with nobody there remembering who took it."],
      ["英訳例 2", "Whenever I go on a trip, people I have never met often ask me to photograph them, though I don't know why. I suppose I do not look like someone who would run off with their phone if they handed it to me. I rather like being trusted, so I gladly agree, and I make a point of taking two shots each time, in case one does not come out well. But as I was going through my own travel photos the other day, I noticed that there was not one with me in it. Perhaps, by now, one of the photos I took for others has been put up on the wall of a house somewhere, though it has long been forgotten who took it."]],
    parts: [
      ["旅に出ると、なぜか", "when I travel、whenever I go on a trip など、いつものこととして現在で書く。「なぜか」は for some reason、I do not know why など", "tabi", "imi"],
      ["知らない人によく写真を頼まれる", "I am often asked by strangers to take their picture、strangers often ask me to take a picture of them など。受け身でも能動でもよい。撮るのは私、写るのは相手。ask me for a picture としない", "tanomu", "goho"],
      ["スマートフォンを渡しても、持って逃げられる心配はない", "する側の I を主語にし、even if they hand me their phone, I will not run away with it など。run off with や steal でもよい。渡す相手が私だとわかるように書く", "esubj", "bunpo"],
      ["と思われているのだろう", "they must think that 〜、I suppose they think 〜、I must look like someone who 〜 など、推量を入れる。I am thought that 〜 とはしない。人を主語にした受け身なら、that ではなく to 〜 が続く", "omowareru", "bunpo"],
      ["信用されて悪い気はしないので喜んで引き受け", "It is nice to be trusted, so I gladly say yes、I do not mind being trusted, so I am happy to do it など。信用されるのは私なので受け身。trusting だけだと、信用する側になる", "shinyou", "bunpo"],
      ["念のため、いつも二枚ずつ撮ることにしている", "I always take two pictures, just in case、I make a point of taking two など。いつものことなので現在。「〜ことにしている」は always だけでもよい。「ずつ」の each time は、なくてもよい", "nimai", "imi"],
      ["自分の写っているものが一枚もないのに気づいた", "I noticed (realized) that I was not in any of them、there was not a single picture of me など。先日のことなので過去にする。「気づいた」を was noticed としない", "etense", "bunpo"],
      ["今ごろは、私の撮った写真が", "a picture (that) I took、one of the pictures I took など。「今ごろは」は by now、now、at this very moment など。a picture of me だと、私が写っていることになる", "imagoro", "imi"],
      ["だれが撮ったのかも忘れられたまま", "though nobody remembers who took it、with the person who took it forgotten など。受け身の who it was taken by でもよいが、by を落とさない", "dare", "bunpo"],
      ["どこかの家の壁に飾られているのかもしれない", "may be hanging on the wall of somebody's house、may have been put up on a wall in someone's home など。may や perhaps で、想像だとわかるようにする。decorate の「何を」は飾られる場所のほうなので、the picture is decorated とはしない", "kazaru", "goho"] ] }
);
