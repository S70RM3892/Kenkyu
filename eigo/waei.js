/* 和文英訳の診断 4 題。日本語の文、設問、英訳例はすべて自作。画面は kaku.js。
   ja が和文。sv（主語と動詞）→ iikae（言いかえ 2 問）→ err（1 か所だけ間違えた英文）→ 確認表 の順に解く。
   opts：sv = [主語, 動詞]、t = 日本語の選択肢。why = それを選んだ人への説明。k = 減点の理由（kaku.js の TYPE）、c = 原因の id（causes.js）。
   err.lines：bad の行が間違いで、fix が理由、right が直した形。ほかの行は正しく、why がその理由。
   models は英訳例 [見出し, 英文]。parts は確認表 [和文の部分, 英文に出すこと, 記録の名前, 減点の理由]。記録の名前が causes.js の id なら、弱点の記録にも入る。1 題の中で同じ名前は 2 度使わない。
   syn は keikou.js の types の名前 */
EIGO.waei = [
  { id: "k-ame", title: "雨の日の長靴", topic: "和文英訳", lv: 2, min: 12, syn: ["主語なし", "慣用句・比喩", "時制・仮定", "長い連体修飾"],
    ja: "子どものころは、雨の日が待ち遠しかった。買ってもらったばかりの長靴をはいて、わざわざ水たまりを選んで歩いたものだ。いつから、雨と聞くだけで気が重くなるようになったのだろう。",
    sv: { q: "1 文目の「雨の日が待ち遠しかった」を英文にします。主語と動詞の組として正しいのはどれですか。", opts: [
      { sv: ["I", "looked forward to"], ok: 1, why: "待ち遠しいと感じたのは「私」です。「雨の日」は主語にせず、to の後ろに rainy days と置きます。" },
      { sv: ["Rainy days", "looked forward to"], k: "imi", c: "esubj", why: "雨の日のほうが、何かを楽しみに待っていたという意味になります。look forward to の主語は、楽しみに待つ人です。" },
      { sv: ["Rainy days", "were waiting"], k: "imi", c: "esubj", why: "「雨の日が（だれかを）待っていた」という意味です。「待ち遠しい」は、来るのを待つ人の気持ちです。" },
      { sv: ["I", "am looking forward to"], k: "bunpo", c: "etense", why: "いま、これから来る雨の日を楽しみにしているという意味になります。「子どものころは」とあるので、過去の形にします。" } ] },
    iikae: [
      { q: "「わざわざ水たまりを選んで歩いた」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "水たまりのある所を、わざと通って歩いた", ok: 1, why: "よけられるのに、自分から入っていったということです。went out of my way to walk through puddles や、walked through puddles on purpose と書けます。" },
        { t: "水たまりに入らないように、道を選んで歩いた", k: "imi", why: "向きが逆です。walked around the puddles（よけて歩いた）となり、新しい長靴をはいた楽しさが伝わりません。" },
        { t: "知らないうちに、水たまりに入っていた", k: "imi", why: "「わざわざ」が消えます。stepped into a puddle by accident（うっかり入った）と同じ意味になります。" },
        { t: "気に入った水たまりを 1 つ選び、そこまで歩いた", k: "imi", why: "「選んで」を choose a puddle と 1 語ずつ訳した読みです。どの水たまりにするかを選んだ話になり、水の中を歩いたことが出ません。" } ] },
      { q: "「いつから、…気が重くなるようになったのだろう」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "気が重くなり始めたのは、いつだったのだろう", ok: 1, why: "気持ちが変わった時をたずねています。When did … start 〜? や I wonder when … began と書けます。「気が重くなる」は feel gloomy などで表します。" },
        { t: "気が重くなるのは、いつもどんなときだろう", k: "imi", why: "When do I feel gloomy? の意味です。いまの習慣をたずねる文になり、子どものころから変わったことが出ません。" },
        { t: "この先、いつになったら気が重くなるのだろう", k: "imi", why: "When will I …? の意味で、これからの話です。いまはもう、雨と聞くだけで気が重くなっています。" },
        { t: "気が重くなるようになったのは、どうしてだろう", k: "imi", why: "Why did I start 〜? の意味です。和文がたずねているのは、理由ではなく、時です。" } ] } ],
    err: { lines: [
      { t: "As a child, I always looked forward to rainy days.", why: "look forward to の to は前置詞なので、後ろに名詞を置けます。" },
      { t: "I would put on the rain boots my parents have just bought me", bad: 1, k: "bunpo", c: "etense", fix: "長靴をはいたのは過去の話で、買ってもらったのはその前です。have just bought は「いま買ったところ」という意味なので、過去の would put on と時が合いません。", right: "I would put on the rain boots my parents had just bought me" },
      { t: "and go out of my way to walk through puddles.", why: "go は、前の行の put と同じく would に続く原形です。go out of my way to do は「わざわざ〜する」です。" },
      { t: "I wonder when the mere mention of rain", why: "mention は「口に出すこと」という名詞です。the mere mention of 〜 で「〜と聞くだけで」に当たります。I wonder の後ろは、疑問文の語順にしません。" },
      { t: "began to make my heart sink.", why: "主語は、前の行の the mere mention です。make＋目的語＋原形なので、sink に to は付きません。" } ] },
    models: [
      ["英訳例 1", "When I was a child, I could hardly wait for rainy days. I would put on the rain boots I had just been given and walk through puddles on purpose. When did just hearing the word “rain” start to make me feel gloomy?"],
      ["英訳例 2", "As a child, I always looked forward to rainy days. Wearing the brand-new rain boots my parents had bought me, I used to go out of my way to step in every puddle I could find. I wonder when I became someone whose heart sinks at the mere mention of rain."]],
    parts: [
      ["子どものころは、雨の日が待ち遠しかった", "待つのは「私」。looked forward to や could hardly wait for など、過去の形で書く", "esubj", "imi"],
      ["買ってもらったばかりの長靴", "買ったのは、はく前のこと。my parents had just bought me や I had just been given など。brand-new（真新しい）を使うときも、my parents had bought me などを添えると確か", "nagagutsu", "bunpo"],
      ["わざわざ水たまりを選んで", "自分から入ったことが伝わるようにする。on purpose、go out of my way to。puddle（水たまり）が出ないときは、pools of rainwater でもよい", "wazawaza", "imi"],
      ["歩いたものだ", "過去にくり返したこと。used to や would。過去形に often などを付けてもよい", "etense", "bunpo"],
      ["雨と聞くだけで", "「だけで」を落とさない。just hearing 〜、the mere mention of 〜", "dakede", "imi"],
      ["気が重くなる", "体の重さではなく、気持ちのこと。feel gloomy、my heart sinks", "kigaomoi", "imi"],
      ["いつから…ようになったのだろう", "変わり始めたのはいつかを問う。When did … start 〜? か I wonder when …", "itsukara", "bunpo"] ] },

  { id: "k-hikidashi", title: "引き出しの奥", topic: "和文英訳", lv: 2, min: 14, syn: ["主語なし", "慣用句・比喩", "長い連体修飾", "長い一文"],
    ja: "引き出しを片づけていると、必ずといっていいほど手が止まる。とうに用の済んだ切符や、だれにもらったのかも思い出せない貝殻が出てきて、捨てるに捨てられないのである。",
    sv: { q: "1 文目の「手が止まる」を英文にします。主語と動詞の組として、意味が合うのはどれですか。", opts: [
      { sv: ["I", "stop"], ok: 1, why: "片づけるのを途中でやめるのは「私」です。I stop working や I find myself stopping と書けます。" },
      { sv: ["The drawer", "stops"], k: "imi", c: "esubj", why: "引き出しが途中で動かなくなるという意味になります。引き出しは、片づけられる物です。" },
      { sv: ["My hands", "are stopped"], k: "imi", c: "esubj", why: "受け身なので、だれかに手を押さえられた話になります。" },
      { sv: ["It", "stops"], k: "imi", c: "esubj", why: "It が指すものがなく、何が止まるのかがわかりません。" } ] },
    iikae: [
      { q: "「だれにもらったのかも思い出せない貝殻」は、1 つの名詞にまとめると英文が組み立てにくいので、2 つの文に分けて言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "ある人が貝殻をくれた。それがだれだったのか、もう思い出せない", ok: 1, why: "seashells somebody gave me と書き、though I can’t even remember who を後ろに足せます。" },
        { t: "ある人に貝殻をあげた。それがだれだったのか、もう思い出せない", k: "imi", why: "seashells I gave somebody の意味で、渡す向きが逆です。貝殻をもらったのは「私」です。" },
        { t: "ある人が貝殻をくれた。その人は、くれたことをもう覚えていない", k: "imi", why: "忘れた人が入れかわります。思い出せないのは「私」です。" },
        { t: "ある人が貝殻をくれた。それがいつだったのか、もう思い出せない", k: "imi", why: "I can’t remember when の意味です。思い出せないのは、時ではなく、くれた人です。" } ] },
      { q: "「捨てるに捨てられない」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "捨てようとしても、どうしてもその気になれない", ok: 1, why: "気持ちの問題です。cannot bring myself to throw them away と書けます。" },
        { t: "どうやって捨てればよいのか、わからない", k: "imi", why: "don’t know how to throw them away の意味です。ごみの分け方に迷っている話になります。" },
        { t: "決まりがあって、捨てることを許されていない", k: "imi", why: "am not allowed to throw them away の意味です。だれかに禁じられている話になります。" },
        { t: "捨ててしまったことを、あとで悔やんでいる", k: "imi", why: "regret throwing them away の意味で、もう捨てた後の話です。「捨てられない」のですから、まだ手元にあります。" } ] } ],
    err: { q: "次の英文は、文法も語法も正しいのですが、和文と意味が合わない所が 1 か所あります。その行を選んでください。", lines: [
      { t: "When I tidy up my drawers, I always stop partway through.", bad: 1, k: "imi", fix: "「必ずといっていいほど」は「ほとんどいつも」です。always だけだと、手が止まらないことは 1 度もないという意味になります。", right: "When I tidy up my drawers, I almost always stop partway through." },
      { t: "I come across tickets that served their purpose long ago,", why: "serve one’s purpose は「役目を果たす」です。「とうに」は long ago に当たります。" },
      { t: "or seashells somebody gave me, though I can’t even remember who,", why: "somebody の前に that が省かれています。who の後ろには gave them to me が省かれています。" },
      { t: "and I just can’t bring myself", why: "bring myself to do は「〜する気になる」です。次の行の to に続きます。" },
      { t: "to throw them away.", why: "them や it などの代名詞は、throw と away の間に入れます。名詞なら、throw away the tickets と後ろにも置けます。" } ] },
    models: [
      ["英訳例 1", "Whenever I tidy up my drawers, I almost always find myself stopping halfway. I come across tickets I used long ago, or seashells that somebody gave me, though I can’t even remember who, and I just can’t bring myself to throw them away."],
      ["英訳例 2", "When I clean out my drawers, I can hardly ever finish the job without stopping. There are always things like tickets that served their purpose long ago and a seashell someone gave me. Who was it? I can’t even remember. I want to throw such things out, but somehow I can’t."]],
    parts: [
      ["引き出しを片づけていると", "いつものことなので現在形。When、Whenever、Every time など", "etense", "bunpo"],
      ["必ずといっていいほど", "「ほとんどいつも」。almost always など。always だけだと、例外がないという意味になる", "hotondo", "imi"],
      ["手が止まる", "やめるのは「私」。「片づけるのを途中でやめてしまう」", "esubj", "imi"],
      ["とうに用の済んだ切符", "「ずっと前に役目を終えた切符」。served their purpose long ago、I used long ago など。「とうに」（ずっと前に）を落とさない", "kippu", "imi"],
      ["だれにもらったのかも思い出せない貝殻", "思い出せないのは、だれがくれたか。1 つの名詞に詰めこめないときは、though で後ろに足すか、文を分ける", "kaigara", "bunpo"],
      ["捨てるに捨てられない", "「捨てる気になれない」。cannot bring myself to throw them away。them は throw と away の間", "suteru", "bunpo"] ] },

  { id: "k-denwa", title: "母からの電話", topic: "和文英訳", lv: 3, min: 15, syn: ["長い連体修飾", "長い一文", "主語なし", "時制・仮定", "慣用句・比喩"],
    ja: "ふだんは標準語で通している友人が、故郷の母親から電話がかかってきたとたん、聞いたこともない早口の方言で話し始めた。長い付き合いなのに、初めて会う人を見ているような気がした。",
    sv: { q: "2 文目の「初めて会う人を見ているような気がした」を英文にします。主語と動詞の組として正しいのはどれですか。", opts: [
      { sv: ["I", "felt"], ok: 1, why: "そう感じたのは、友人を見ていた「私」です。日本語に書かれていない主語を補い、I felt as if … と続けます。" },
      { sv: ["My friend", "felt"], k: "imi", c: "esubj", why: "友人のほうが「初めて会う人を見ている」と感じた話になります。友人は電話で話していて、それを見ていたのは「私」です。" },
      { sv: ["I", "was felt"], k: "bunpo", c: "esubj", why: "受け身なので、「私」がだれかに感じ取られたという意味になります。「気がした」は自分が感じることなので、felt とします。" },
      { sv: ["I", "am feeling"], k: "bunpo", c: "etense", why: "いま感じているという意味になります。1 文目が「話し始めた」と過去の話なので、felt にそろえます。" } ] },
    iikae: [
      { q: "「標準語で通している」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "ほかの話し方を交ぜず、標準語だけで話している", ok: 1, why: "「通す」は、1 つのやり方を続けることです。speaks only standard Japanese や、sticks to standard Japanese と書けます。「ふだんは」は usually や normally です。" },
        { t: "標準語でなら、相手に話が通じる", k: "imi", why: "can be understood in standard Japanese の意味です。言葉が通じるかどうかの話になり、標準語だけを使っていることが出ません。" },
        { t: "標準語を習いに、学校へ通っている", k: "imi", why: "goes to a school to learn standard Japanese の意味です。「通す」と「通う」を取り違えています。" },
        { t: "標準語を話す人に、間に入ってもらっている", k: "imi", why: "speaks through someone の意味で、通訳を頼んでいる話になります。友人は、自分で標準語を話しています。" } ] },
      { q: "1 文目は主語の説明が長いので、2 つの文に分けて言いかえます。だれが何をしたかが変わらないのはどれですか。", opts: [
        { t: "友人は、ふだん標準語だけで話す。故郷の母親から電話が来たとたん、その友人が早口の方言で話し始めた", ok: 1, why: "A friend of mine usually speaks only standard Japanese. But the moment she got a call from her mother, she … と書けます。1 文にするなら、A friend of mine who … の長い主語の後ろに、動詞の began を忘れずに置きます。" },
        { t: "友人は、ふだん標準語だけで話す。故郷の母親に電話をかけたとたん、その友人が早口の方言で話し始めた", k: "imi", why: "the moment she called her mother の意味で、電話の向きが逆です。かけてきたのは母親です。" },
        { t: "友人は、ふだん標準語だけで話す。友人に電話をかけてきたとたん、故郷の母親が早口の方言で話し始めた", k: "imi", why: "方言で話した人が、母親に入れかわります。「話し始めた」の主語は、文のはじめの「友人が」です。" },
        { t: "友人の母親は、ふだん標準語だけで話す。その母親から電話が来たとたん、友人が早口の方言で話し始めた", k: "imi", why: "標準語で通す人が、母親に入れかわります。「ふだんは標準語で通している」は、友人の説明です。" } ] } ],
    err: { lines: [
      { t: "A friend of mine who usually speaks only standard Japanese", why: "who から Japanese までが friend の説明です。friend は単数なので speaks です。" },
      { t: "got a call from her mother back home and right away", why: "back home は「故郷にいる」です。「かかってきた」を、友人を主語にして got a call と書いています。" },
      { t: "began talking fast in a dialect I had never heard.", why: "began は、前の行の got と and で並んでいて、主語はどちらも friend です。その時までに聞いたことがないので had never heard です。" },
      { t: "Although we had known each other for years, but I felt", bad: 1, k: "bunpo", fix: "Although だけで、前と後ろの文がつながります。but を足すと、つなぐ語が 2 つになります。but を残したいときは、Although のほうを取ります。", right: "Although we had known each other for years, I felt" },
      { t: "as if I were looking at a complete stranger.", why: "as if の後ろは、事実と違う見え方を言っているので were です。" } ] },
    models: [
      ["英訳例 1", "A friend of mine usually speaks nothing but standard Japanese. But the moment she got a call from her mother back home, she started talking rapidly in a dialect I had never heard before. Although we had been friends for a long time, I felt as if I were looking at someone I was meeting for the first time."],
      ["英訳例 2", "My friend, who normally sticks to standard Japanese, got a phone call from his mother back in his hometown. The instant he answered, he switched to a dialect that was completely new to me, speaking at great speed. We go back a long way, yet it was like watching a total stranger."]],
    parts: [
      ["ふだんは標準語で通している友人", "「ふだんは標準語だけで話す友人」。usually や normally の後ろに speaks only、sticks to など", "tosu", "imi"],
      ["故郷の母親から電話がかかってきたとたん", "「電話が来ると、すぐに」。the moment、as soon as、the instant", "totan", "imi"],
      ["聞いたこともない早口の方言で", "聞いたことがないのは「私」で、その時までのこと。a dialect I had never heard。早口は fast や rapidly で動詞に付けると書きやすい", "etense", "bunpo"],
      ["話し始めた", "主語は友人。began talking、started to speak。文が長ければ 2 つに分ける", "hanashi", "bunpo"],
      ["長い付き合いなのに", "「何年も前からの友人なのに」。Although と but は、どちらか片方だけ使う", "tsukiai", "bunpo"],
      ["見ているような気がした", "「私は」を補う。I felt as if I were looking at 〜、it was like watching 〜", "esubj", "imi"],
      ["初めて会う人", "「知らない人」に言いかえてもよい。a stranger、someone I had never met、someone I was meeting for the first time", "hajimete", "imi"] ] },

  { id: "k-kikite", title: "聞き上手の沈黙", topic: "和文英訳", lv: 3, min: 16, syn: ["一般論の人", "慣用句・比喩", "主語なし", "抽象名詞", "長い連体修飾", "文末のぼかし"],
    ja: "聞き上手な人は、気のきいた助言をしてくれるわけではない。こちらの話が途切れても、ただ急かさずに待っていてくれる。その沈黙のおかげで、自分でも気づいていなかった本音が、口をついて出るのかもしれない。",
    sv: { q: "3 文目の「本音が、口をついて出る」を英文にします。主語と動詞の組として、文法も意味も正しいのはどれですか。", opts: [
      { sv: ["you", "find yourself saying"], ok: 1, why: "本音を言うのは「こちら」、つまり話している人です。だれにでも当てはまる話なので、you や we を主語にします。find yourself saying は「気づくと言っている」です。" },
      { sv: ["your mouth", "comes out"], k: "imi", c: "esubj", why: "口が外に出てくるという意味になります。出てくるのは、口ではなく言葉です。" },
      { sv: ["the silence", "says"], k: "imi", c: "esubj", why: "沈黙が本音を話すことになります。沈黙は、本音が出るきっかけです。" },
      { sv: ["your true feelings", "are come out"], k: "bunpo", why: "「本音」を主語にするのは正しい書き方です。誤りは動詞の形で、come は受け身にできません。are を取って your true feelings come out とします。" } ] },
    iikae: [
      { q: "「こちらの話が途切れても」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "話している人が、途中で黙ってしまっても", ok: 1, why: "「こちら」は話している人です。even when you stop talking や、even if you run out of words と書けます。" },
        { t: "聞いている人が、話をさえぎっても", k: "imi", why: "interrupt の意味になり、話を止めた人が入れかわります。さえぎる人は、聞き上手とは言えません。" },
        { t: "話している人が、最後まで話し終えても", k: "imi", why: "after you have finished の意味です。言いたいことを言い終えた後なら、続きを待つ必要がありません。" },
        { t: "話の内容が、相手に伝わらなくても", k: "imi", why: "even if you don’t make sense の意味です。「途切れる」は、話が途中で止まることです。" } ] },
      { q: "「口をついて出る」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "言うつもりがなくても、つい言ってしまう", ok: 1, why: "slip out や find yourself saying と書けます。" },
        { t: "言おうとしても、言葉にならない", k: "imi", why: "can’t find the words の意味です。言葉が出ない話になり、向きが逆です。" },
        { t: "前から用意しておいた言葉を言う", k: "imi", why: "say what you have prepared の意味です。自分でも気づいていなかった本音なので、用意はできません。" },
        { t: "人の言ったことに、すぐ言い返す", k: "imi", why: "talk back の意味で、言い争いの話になります。相手は黙って待っています。" } ] } ],
    err: { lines: [
      { t: "Good listeners do not necessarily give you clever advices.", bad: 1, k: "goho", fix: "advice は数えられない名詞なので、複数の s も a も付きません。数を言いたいときは a piece of advice とします。", right: "Good listeners do not necessarily give you clever advice." },
      { t: "They simply wait, without hurrying you,", why: "この hurry は「急がせる」という動詞で、you が目的語です。" },
      { t: "even when you stop talking in the middle of what you are saying.", why: "stop talking は「話すのをやめる」です。stop to talk だと「話すために立ち止まる」になります。" },
      { t: "Thanks to that silence, you may find yourself putting into words", why: "put 〜 into words は「〜を言葉にする」です。目的語が長いので、次の行に回っています。" },
      { t: "true feelings that you had not been aware of.", why: "be aware of 〜 の目的語を that が受けているので、of が文の終わりに残ります。" } ] },
    models: [
      ["英訳例 1", "Good listeners do not necessarily give you clever advice. They just wait without hurrying you, even when you run out of words. Perhaps it is thanks to that silence that your true feelings, which you yourself had not noticed, slip out."],
      ["英訳例 2", "Being a good listener does not mean offering brilliant advice. It simply means waiting patiently when people stop talking partway through. That silence may be what leads them to say, almost without meaning to, things they had not even realized they felt."]],
    parts: [
      ["聞き上手な人は", "a good listener、good listeners、people who are good at listening など。後ろの代名詞とそろえる（a good listener は they でも受けられる）", "kikite", "bunpo"],
      ["気のきいた助言をしてくれるわけではない", "「助言をくれるとは限らない」とも「助言をくれるのではなく、ただ待つ」とも読める。do not necessarily give でも do not give でもよい。advice に a や s は付けない", "jogen", "goho"],
      ["こちらの話が途切れても", "「こちら」は話している人。you か we などに決めたら、最後まで変えない", "esubj", "imi"],
      ["ただ急かさずに待っていてくれる", "「ただ」は just や simply。wait without hurrying you、wait patiently", "matsu", "imi"],
      ["その沈黙のおかげで", "thanks to that silence。silence を主語にして、That silence helps you to … でもよい", "chinmoku", "imi"],
      ["自分でも気づいていなかった本音", "「本当の気持ち」。気づいていなかったのは、口に出す前のこと", "etense", "bunpo"],
      ["口をついて出るのかもしれない", "「つい言ってしまう」。「かもしれない」は may や perhaps で出す", "kuchi", "imi"] ] }
];
