/* 自由英作文の追加 3 題（会話文の補充、場面に合わせた説明、理由の説明）と、原因 1 つ（everb）。
   問い、会話、設問、答案例はすべて自作。形は jiyu.js の先頭の説明と同じ。語法の確かめは review/eigo-tsuika4.md。
   読む順：jiyu.js と causes.js より後、page.js・kaku.js より前に読む */
EIGO.causes.everb = { no: 15, name: "動詞の選び方（英作文）", lead: "日本語の訳語でなく、後ろに置く相手を見て動詞を選びます。",
  body: ["「名前を教える」は tell、「数学を教える」は teach です。日本語が同じでも、伝えるのか、習わせるのかで、英語の動詞は変わります。", "動詞を決めたら、後ろの形も決めます。tell の後ろは「人＋こと」や「人＋to do」、put の後ろは「物＋場所」です。"],
  ex: { ja: "駅へ行く道を教えてください。", ng: "Please teach me the way to the station.", ok: "Please tell me the way to the station." },
  drills: [
    { q: "「兄は私に、待つように言った。」の英文はどれですか。", opts: [
      { en: "My brother told me to wait.", ok: 1, why: "tell＋人＋to do で「人に〜するように言う」です。" },
      { en: "My brother said me to wait.", why: "say のすぐ後ろに、言う相手は置けません。" },
      { en: "My brother told to me to wait.", why: "「私に」の「に」につられて to を付けています。tell は、人をすぐ後ろに置きます。" } ] },
    { q: "「切手をこの箱に入れてください。」の英文はどれですか。", opts: [
      { en: "Please put the stamps in this box.", ok: 1, why: "put の後ろに、物（the stamps）と場所（in this box）がそろっています。" },
      { en: "Please put the stamps.", why: "どこに入れるのかがありません。put には、物と場所の両方が要ります。" },
      { en: "Please put this box in the stamps.", why: "物と場所が入れかわり、箱を切手の中に入れることになります。" } ] } ] };

EIGO.jiyu.push(
  { id: "k-namae", title: "覚えられない名前", topic: "会話文の補充", lv: 2, min: 15,
    task: "留学生の Oliver と、同じクラスの Yui が話しています。(1)〜(3) に入る Yui の発言を、前後とつながるように英語で書きましょう。",
    talk: [
      ["Oliver", "I’ve been in this class for a week, but I still can’t remember my classmates’ names."],
      ["Yui", 1],
      ["Oliver", "Only once. On the first day, everyone stood up and said their name, but there were almost forty people!"],
      ["Yui", "Then it’s not surprising. I had the same problem when I started high school."],
      ["Oliver", "Really? What did you do?"],
      ["Yui", 2],
      ["Oliver", "That sounds easy enough. I’ll try it today. But what should I do if I forget someone’s name while we’re talking?"],
      ["Yui", 3],
      ["Oliver", "You’re right. That’s much better than pretending to remember."]],
    fields: [["-1", "(1) の発言", 5, 15], ["-2", "(2) の発言", 25, 40], ["-3", "(3) の発言", 12, 24]],
    suji: [
      { q: "(1) に入る問いとして、Oliver の Only once. が答えになるのはどれですか。", opts: [
        { t: "みんなの名前を、何回聞いたのか。", ok: 1, why: "Only once.（1 回だけ）は、回数を答える言葉です。後ろの「最初の日に、みんなが立って名前を言った」が、その 1 回の中身です。" },
        { t: "どうして名前を覚えられないのか。", k: "suji", why: "理由を聞く問いです。Only once. は回数なので、理由の答えとして始められません。" },
        { t: "このクラスには、何人いるのか。", k: "suji", why: "人数は後ろに出てきますが、問いへの答えは、すぐ後の Only once. です。人数の問いには「1 回だけ」と答えられません。" },
        { t: "いつ、このクラスに入ったのか。", k: "suji", why: "時を聞く問いです。Oliver は、もう「1 週間いる」と言っています。" } ] },
      { q: "(2) に入る内容として、前の問いにも、後の Oliver の言葉にもつながるのはどれですか。", opts: [
        { t: "話しかけるたびに、相手の名前を呼ぶようにした。", ok: 1, why: "What did you do? に、自分がしたことで答えています。すぐにまねができるので、「やさしそうだ。今日やってみる」にもつながります。" },
        { t: "ひと月ほどたつと、しぜんに全員を覚えていた。", k: "suji", why: "どうなったかだけで、何をしたかがありません。Oliver は、今日やってみることを決められません。" },
        { t: "担任の先生が、全員に名札を付けさせてくれた。", k: "suji", why: "先生がしたことです。Yui がしたことの答えにならず、Oliver が自分で今日やってみることもできません。" },
        { t: "一人ずつ家をたずねて、長い時間話を聞いた。", k: "suji", why: "自分がしたことですが、四十人近くの家を回るのはたいへんです。後の「やさしそうだ。今日やってみる」と合いません。" } ] } ],
    tsunagi: [
      { q: "(2) の途中の文です。「1 週間たったころには覚えていた」という意味になるように、（　）に入れるのはどれですか。", line: "I said “Good morning, Haruka” instead of just “Good morning.” (　　), I knew almost everyone’s name.", opts: [
        { en: "After a week", ok: 1, why: "「1 週間たつと」です。続けたことと、その結果が、時の順につながります。" },
        { en: "For a week", k: "imi", why: "「1 週間のあいだは知っていた」となり、その後は忘れたように聞こえます。" },
        { en: "A week ago", k: "imi", why: "「今から 1 週間前」です。Yui が話しているのは、高校に入ったころのことです。" },
        { en: "Since a week", k: "bunpo", why: "since の後ろには、始まった時点が来ます。a week のような長さは置けません。" } ] },
      { q: "(3) の途中の文です。（　）に入れると、前と後ろがうまくつながるのはどれですか。", line: "Most people forget names too, (　　) they will understand.", opts: [
        { en: "so", ok: 1, why: "みんなも名前を忘れるので、わかってくれる、という理由と結果です。" },
        { en: "but", k: "imi", why: "「忘れる。しかし、わかってくれる」となります。自分も忘れるからわかるのに、逆のことのようにつないでいます。" },
        { en: "because", k: "imi", why: "「わかってくれるから、忘れる」となり、理由と結果が逆です。" },
        { en: "or", k: "imi", why: "「忘れるか、わかってくれるか」と、どちらか 1 つを選ぶ文になります。" } ] } ],
    weak: { q: "(2) と (3) に書く英文の例です。英語の間違いが 1 つあります。その行を選んでください。", lines: [
      { t: "I tried to use each name as soon as I heard it.", why: "What did you do? に、自分がしたことを過去形で答えています。" },
      { t: "After a week, I knew almost everyone’s name.", why: "everyone は 1 人ずつを考える語なので、name は単数でかまいません。" },
      { t: "If you forget a name, be honest and say you’re sorry.", why: "say の後ろに、that を省いた文 you’re sorry が来ています。" },
      { t: "Then ask, “Could you teach me your name again?”", bad: 1, k: "goho", c: "everb", fix: "teach は、教科ややり方を習わせることです。名前や電話番号のように、言えば伝わることには tell を使います。", right: "Then ask, “Could you tell me your name again?”" },
      { t: "Most people forget names too, so they will understand.", why: "正直に言ってもだいじょうぶな理由を足しています。" } ] },
    models: [
      ["(1) の例（回数を聞く）", "How many times have you heard their names?"],
      ["(1) の別の例（名乗ってくれたかを聞く）", "That must be hard. Have they introduced themselves to you?"],
      ["(2) の例（声に出す）", "I tried to use each name as soon as I heard it. For example, I said “Good morning, Haruka” instead of just “Good morning.” After a week, I knew almost everyone’s name."],
      ["(2) の別の例（書いて見返す）", "I drew a map of the classroom and wrote everyone’s name on it. I also added one small fact about each person, such as “has two dogs.” I looked at the map every night before I went to bed."],
      ["(3) の例（相手の気持ちを言う）", "Just say you’re sorry and ask again. Most people forget names too, so they will understand."],
      ["(3) の別の例（聞く言葉を教える）", "Be honest and say, “I’m sorry, but could you tell me your name again?” Nobody will get angry about that."]],
    parts: [
      ["(1) が、Only once. と答えられる問いになっている", "How many times … と回数を聞くほか、「みんなは名乗ってくれたか」のように聞いてもよい。Only once. まで続けて読み、通じるかを見る", "kaisuu", "suji"],
      ["(2) に、自分がしたことを書いた", "Oliver が「今日やってみる」と言えるように、何をしたかがわかる行いを 1 つ以上書く", "houhou", "suji"],
      ["(3) が、覚えているふりをしないやり方になっている", "話している途中でどうするかを書く。もう一度聞く、正直に言うなど", "sonoba", "suji"],
      ["3 か所とも、すぐ後の発言と続けて読んで通じる", "(1) は Only once.、(2) は I’ll try it today.、(3) は That’s much better than … の前に置いて読む", "tsuzuki", "imi"],
      ["問いの語順と、(2) の時制が合っている", "(1) は have you … や did they … の語順。(2) は高校に入ったころの話なので過去形", "etense", "bunpo"],
      ["「教える」「言う」の動詞を選び分けた", "名前を教えるのは tell。tell の後ろは人、say の後ろは言う中身。使っていなければ「できている」でよい", "everb", "goho"],
      ["語数が決まりに入っている", "(1) は 5〜15 語、(2) は 25〜40 語、(3) は 12〜24 語。短縮形は 1 語と数える", "gosu", "suji"] ] },

  { id: "k-hako", title: "箱の中の店番", topic: "場面に合わせて説明する", lv: 2, min: 20,
    task: "次の問いに、80〜100 語の英語で答えましょう。相手に英語は通じ、今のお金も渡してあるものとします。machine と button の 2 語は使わず、ほかの言葉で言いかえること。",
    ask: "Imagine that a person from the Japan of 300 years ago has come to our time. This person sees a vending machine in front of a station and asks you, “What is this big box? I can see bottles behind the glass, but nobody is here to sell them. How can I buy one?” Write your answer to this person. Explain what the box is for, how to buy a drink step by step, and one way in which the box is more convenient than a shop with a shopkeeper.",
    fields: [["", "自分の答案", 80, 100]],
    suji: [
      { q: "書き出しに置く説明として、この人に「何をする物か」が伝わるのはどれですか。", opts: [
        { t: "これは、飲み物を売る箱だ。店の人がいなくても買える。", ok: 1, why: "相手が知っている言葉（箱、売る、店の人）だけで、何をする物かを言っています。「売る人がいない」という相手の疑問にも答えています。" },
        { t: "これは、とても便利な物で、今の日本ではどの町でも見かける。", k: "suji", why: "便利さと、どこにあるかだけです。何をする物かが、わからないままです。" },
        { t: "これは、コンビニの飲み物の棚を、小さくしたような物だ。", k: "suji", why: "300 年前の人は、コンビニを知りません。知らない物にたとえても、伝わりません。" },
        { t: "これは、電気で飲み物を冷やしておく物だ。", k: "suji", why: "電気は、この人が知らない物です。飲み物を買えることも書かれていません。" } ] },
      { q: "買い方の順序として、初めて見た人が、この説明だけで飲み物を手に取れるのはどれですか。", opts: [
        { t: "細い口にお金を入れる → ほしい飲み物の下の四角を押す → 下の口から取り出す", ok: 1, why: "する順に並び、どこに入れ、どこを押し、どこから取るかまで書いてあります。" },
        { t: "お金を入れる → ほしい飲み物を買う → 飲む", k: "suji", why: "「買う」のやり方を聞かれているのに、「買う」とだけ答えています。どこを押すのかがわかりません。" },
        { t: "下の口から取り出す → ほしい飲み物の下の四角を押す → 細い口にお金を入れる", k: "suji", why: "順序が逆です。お金を入れて押すまで、飲み物は出てきません。" },
        { t: "細い口にお金を入れる → ほしい飲み物の下の四角を押す → 少し待つ", k: "suji", why: "飲み物が下に出てくることが書かれていません。この人は、箱の前で待ち続けるかもしれません。" } ] } ],
    tsunagi: [
      { q: "順序を示すつもりで At first と書きました。何に直しますか。", line: "At first, put your money into this narrow opening. Then press the small square under the drink you want.", opts: [
        { en: "First", ok: 1, why: "手順の 1 つ目を示す語です。後ろの Then と組になります。at first は「はじめのうちは」で、後で変わることを言うときに使います。" },
        { en: "For the first time", k: "imi", why: "「初めて」という意味です。それまでにしたことがない、という話になります。" },
        { en: "At last", k: "imi", why: "「やっと、ついに」という意味です。待っていたことが起きたときに使います。" },
        { en: "In the end", k: "imi", why: "「結局、最後には」という意味です。1 つ目の手順には使えません。" } ] },
      { q: "「店の人がいる店とくらべて便利な点」を書きます。前の文に続けるのはどれですか。", line: "A shopkeeper has to close the shop and sleep.", opts: [
        { en: "This box works all night, so you do not have to wait until morning.", ok: 1, why: "店の人は眠る、箱は一晩じゅう動く、とくらべ、だから朝まで待たなくてよい、と便利な点を言っています。" },
        { en: "This box is a little taller than I am, and it is painted blue.", k: "suji", why: "大きさと色の説明です。店の人がいる店とくらべた、便利な点ではありません。" },
        { en: "A shopkeeper can also tell you which drink tastes good.", k: "suji", why: "店の人がいる店のほうの、よい点です。箱の便利な点になっていません。" },
        { en: "You should get some sleep, too, if you are tired.", k: "suji", why: "相手の体の話に移っています。箱のことに戻っていません。" } ] } ],
    weak: { q: "答案例です（語数は決まりより短くしてあります）。言いたいことと違う意味になっている行が 1 つあります。その行を選んでください。", lines: [
      { t: "This is a box that sells drinks.", why: "a box を that sells drinks で説明し、machine を使わずに、何をする物かを言っています。" },
      { t: "First, put your money into this narrow opening.", why: "put の後ろに、物（your money）と場所（into this narrow opening）がそろっています。" },
      { t: "Then press the small square under the drink you want.", why: "button を使わずに、押す所を「飲み物の下の小さな四角」と言いかえています。" },
      { t: "The bottle will appear at the bottom, and you can take it out.", why: "押した後に何が起き、何をすればよいかがわかります。" },
      { t: "This box can buy a drink even at midnight.", bad: 1, k: "imi", c: "esubj", fix: "箱が、飲み物を買うことになります。「この箱は夜中でも飲み物が買える」の「この箱は」は話題です。買うのは人なので、you を主語にします。", right: "You can buy a drink from this box even at midnight." } ] },
    models: [
      ["店の人とくらべる例", "This is a box that sells drinks. You can buy one even when there is no shopkeeper. First, put your money into this narrow opening. Then press the small square under the drink you want. The bottle will appear at the bottom, and you can take it out through this little door. If you put in too much money, the box will give you your change. A shopkeeper has to close the shop and sleep, but this box works all night. So even if you get thirsty at midnight, you can buy a cold drink here."],
      ["小さな店にたとえる例", "Imagine a small shop that sells drinks and never closes. This box works just like that, but there is nobody inside. To buy a drink, you only need to do three things. First, drop some coins into the small hole on the right. Next, push the small square below the bottle you want. Finally, reach into the opening at the bottom, and your drink will be there. In an ordinary shop, you may have to wait while the shopkeeper is talking to another customer. Here, you can get your drink in a few seconds."]],
    parts: [
      ["何をする物かを言った", "a box that sells drinks など。便利さや見た目だけで終わらない。はじめの 2 文までに置くと、買い方の説明が伝わりやすい", "nanimono", "suji"],
      ["買い方を、最後まで順に書いた", "お金を入れる、選んで押す、取り出す、の 3 つがそろっているか", "junjo", "suji"],
      ["店の人がいる店とくらべて、便利な点を書いた", "店の人や、ふつうの店を文に出してくらべる。夜でも買える、待たなくてよいなど", "kurabe", "suji"],
      ["相手が知らない物の名前を使っていない", "machine と button は使わない。convenience store や electricity も、説明なしには出さない", "aite", "imi"],
      ["順序を示す語が、合っている", "First、Then、Next、Finally など。1 つ目に At first（はじめのうちは）を使わない。語を付けなくても、する順に並んでいればよい", "tejun", "imi"],
      ["「買う」の主語が、箱になっていない", "You can buy … や Drinks can be bought …。箱を主語にするなら sell を使う", "esubj", "imi"],
      ["put や drop の後ろに、物と場所がある", "put your money into … のように、「何を」と「どこに」を書く。put in your money の in（中へ）だけでもよい。別の動詞なら、その後ろの形を見直す", "everb", "goho"],
      ["語数が 80〜100 語に入っている", "短縮形は 1 語と数える", "gosu", "suji"] ] },

  { id: "k-nayami", title: "人の悩み、自分の悩み", topic: "理由を説明する", lv: 3, min: 25,
    task: "次の問いに、80〜100 語の英語で答えましょう。例には、友だちなど、ほかの人の問題と、自分の問題の両方を入れること。",
    ask: "People often find it easier to solve a friend’s problem than their own. Why do you think this is so? Explain your reason with an example from your own life.",
    fields: [["", "自分の答案", 80, 100]],
    suji: [
      { q: "Why do you think this is so? に答えているのはどれですか。", opts: [
        { t: "自分の問題では気持ちがじゃまをするが、友だちの問題は、外から落ち着いて見られるからだ。", ok: 1, why: "自分の問題と友だちの問題のちがいを出し、なぜ友だちのほうが解きやすいのかを説明しています。" },
        { t: "たしかに、自分の問題より、友だちの問題のほうが解きやすいと、私も思う。", k: "suji", why: "問いの文に賛成しただけです。賛成か反対かではなく、そうなる理由を聞かれています。" },
        { t: "友だちは大切なので、困っているときには、すぐに助けるべきだ。", k: "suji", why: "「助けるべきだ」という意見です。なぜ解きやすいのかは、わからないままです。" },
        { t: "友だちに悩みを話すと、気持ちが軽くなるからだ。", k: "suji", why: "人に相談することのよさです。友だちの問題のほうが解きやすい理由ではありません。" } ] },
      { q: "「自分の問題では、気持ちがじゃまをする」という理由を支える例はどれですか。", opts: [
        { t: "妹とけんかした友だちには「先にあやまれば」とすぐ言えた → 自分が兄とけんかしたときは、腹が立って、同じことができなかった", ok: 1, why: "同じ悩みで、友だちの場合と自分の場合をくらべています。ちがいを生んだのが「腹が立って」という気持ちなので、理由とつながります。" },
        { t: "妹とけんかした友だちに「先にあやまれば」と言った → 二人は仲直りし、友だちにとても感謝された", k: "suji", why: "友だちの場合だけです。自分の問題では気持ちがじゃまをする、という所が出てきません。" },
        { t: "友だちに、数学の問題の解き方を聞かれた → 二人で考えても解けず、先生に聞きに行った", k: "suji", why: "友だちの問題も解けなかった話です。気持ちのことも出てこないので、理由を支えません。" },
        { t: "兄とけんかして、一週間口をきかなかった → 兄のほうから話しかけてきて、仲直りした", k: "suji", why: "自分の場合だけです。友だちの問題なら落ち着いて考えられる、という所が示せません。" } ] } ],
    tsunagi: [
      { q: "書き言葉では、Because … だけで文を終わらせません。意味を変えずに 1 文にしたものはどれですか。", line: "I was able to give her good advice. Because I was not angry.", opts: [
        { en: "I was able to give her good advice because I was not angry.", ok: 1, why: "「怒っていなかったから、よい助言ができた」という、理由と結果のままです。Because の節を、結果の文につないでいます。" },
        { en: "I was able to give her good advice, so I was not angry.", k: "imi", why: "「よい助言ができたので、怒っていなかった」となり、理由と結果が逆です。" },
        { en: "Because I was able to give her good advice, I was not angry.", k: "imi", why: "because の節に、結果のほうを入れています。「よい助言ができたから、怒っていなかった」となります。" },
        { en: "I was able to give her good advice, but I was not angry.", k: "imi", why: "but でつなぐと、逆の内容になります。怒っていなかったことが、理由に見えなくなります。" } ] },
      { q: "緊張していたのも、あやまったのも、友だちの Mika です。それがはっきり伝わるように、2 文目を書き直したものはどれですか。", line: "I told Mika to talk to her sister. She was nervous, but she said sorry that evening.", opts: [
        { en: "Mika was nervous, but she said sorry that evening.", ok: 1, why: "元の She は、Mika にも妹にも読めます。文の初めで名前をくり返すと、後ろの she も Mika に決まります。" },
        { en: "She was nervous, but Mika said sorry that evening.", k: "imi", why: "先に She、後で Mika と書くと、2 人は別の人に見えます。緊張していたのは、妹のほうだと読まれます。" },
        { en: "Her sister was nervous, but she said sorry that evening.", k: "imi", why: "後ろの she が、文の主語の her sister を受けます。緊張したのも、あやまったのも、妹になります。" },
        { en: "She was nervous, but her sister said sorry that evening.", k: "imi", why: "あやまったのが、妹になります。" } ] } ],
    weak: { q: "答案例です（語数は決まりより短くしてあります）。「なぜか」の説明から外れている行が 1 つあります。その行を選んでください。", lines: [
      { t: "When a problem is our own, strong feelings get in the way.", why: "なぜ自分の問題が難しいのかを、最初に答えています。get in the way は「じゃまをする」です。" },
      { t: "When my friend had a fight with her sister, I told her to say sorry first, and it worked.", why: "友だちの問題のほうは、すぐに解けた例です。" },
      { t: "Friends are important because they help us when we are in trouble.", bad: 1, k: "suji", fix: "友だちの大切さに、話が移っています。friend という語が問いにあると書きたくなりますが、聞かれているのは、なぜ友だちの問題のほうが解きやすいかです。", right: "However, a month later, I could not follow my own advice." },
      { t: "When I had a fight with my brother, I was too angry to say sorry.", why: "自分の問題の例です。怒っていて言えなかったので、1 行目の理由とつながります。" },
      { t: "I knew what to do, but my feelings got in the way.", why: "気持ちがじゃまをするという理由に戻って、結んでいます。" } ] },
    models: [
      ["気持ちのちがいで説明する例", "When a problem is our own, strong feelings get in the way. When it is a friend’s, we can stay calm and think clearly. Last year, my friend Mika had a fight with her sister. I told her to say sorry first, and it worked. A month later, I had a fight with my brother. The same advice would have helped me, but I was too angry to say sorry, and we did not speak for a week. I knew what to do, but my feelings got in the way."],
      ["だれが実行するかで説明する例", "I think the reason is that we do not have to follow the advice we give to others. Once, a classmate wanted to run for the student council but was worried about making a speech. “Just try it,” I said right away. The next year, I wanted to run, too. This time, I was the one who had to make the speech, and I kept making excuses until it was too late. It is easy to tell others to be brave, but it is much harder to be brave ourselves."]],
    parts: [
      ["「なぜか」への答えを、はっきり書いた", "I agree だけで終わらず、自分の問題とほかの人の問題の、何がちがうのかを書く。はじめの 2 文までに置くと伝わりやすい", "riyu", "suji"],
      ["例に、ほかの人の問題と自分の問題の両方がある", "いつ、だれが、どんなことで困り、どうなったかまで書く。he や she が、だれのことかわかるように書く", "rei", "suji"],
      ["2 つの結果のちがいが、理由で説明できる", "「気持ちがじゃまをする」と書いたなら、自分の例に、そのときの気持ちが出ているか", "chigai", "suji"],
      ["例を、理由に結びつけた", "例の中か、その後に、「なぜか」への答えとのつながりを書く。友だちの大切さなど、別の話で終わらない", "modoru", "imi"],
      ["Because … だけの文がない", "前の文につないで 1 文にする。The reason is that … や This is because … でもよい", "setsu", "bunpo"],
      ["時制と、名詞の形がそろっている", "いつものことは現在形、1 回の体験は過去形。advice は数えないので、a も s も付けない", "etense", "bunpo"],
      ["「言う」の後ろの形が合っている", "tell＋人＋to do（〜するように言う）、say＋言う中身。said her … や told to her … としない。使っていなければ「できている」でよい", "everb", "goho"],
      ["語数が 80〜100 語に入っている", "短縮形は 1 語と数える", "gosu", "suji"] ] }
);
