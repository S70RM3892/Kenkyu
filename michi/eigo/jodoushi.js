/* 英語 助動詞。英文、設問、解説はすべて自作。語法の確かめと答えは review/michi-eigo-jodoushi.md。図は入れていない */
MICHI.add({
  sub: "eigo", id: "jodoushi", name: "助動詞", course: "英文法", order: 30, need: ["bunkei", "jisei"],
  goal: "助動詞から話し手の判断を読み取り、「〜かもしれない」「〜はずがない」「〜すればよかった」を英語で言い分けられるようになる。",

  lesson: [
    { name: "話し手の判断を足す語",
      body: [
        "ケンの家の前に来ると、窓に明かりがついていました。「ケンは家にいるに違いない」と思ったら、Ken must be at home. と言います。「家にいるかもしれない」と思ったら、Ken may be at home. です。",
        "ケンが本当に家にいるかどうかは、どちらの文でも、まだ確かめていません。違うのは、話し手がどう判断しているかです。確かめた後なら、must も may も付けずに Ken is at home. と言います。",
        "must や may のように、動詞のもとの形の前に置いて、話し手の判断を足す語を**助動詞**といいます。can、may、must、should、will などがあります。",
        "判断は、大きく 2 種類に分けられます。1 つは、**することについての判断**です。「〜してよい」「〜しなければならない」「〜するべきだ」がこれに当たります。もう 1 つは、**本当かどうかについての判断**です。「〜かもしれない」「〜に違いない」がこれに当たり、**推量**と呼びます。「〜できる」や昔の習慣のように、どちらにも入らない使い方は、その節で見ます。",
        "同じ助動詞が、両方の判断に使われます。You must be quiet.（静かにしなければならない）は、することについての判断です。You must be tired.（疲れているに違いない）は推量です。「静かにする」は人に求められますが、「疲れている」は求められて変えられることではありません。迷ったら、相手に求めている話かどうかを考えます。",
        "形の決まりは、どの助動詞も同じです。後ろの動詞はもとの形にします。主語が he や she でも、助動詞に s は付けません。She can swim. の否定文は She cannot swim.、疑問文は Can she swim? です。",
        "could、would、might、should は、もとは can、will、may、shall の過去の形です。でも、過去のことを言うとは限りません。意味は、これから 1 つずつ見ていきます。「もし〜なら」と仮に考える would と could は、仮定法の単元で学びます。" ],
      ex: { q: "must が、「することについての判断」か「推量」かを答え、日本語にしなさい。 (1) You must wash your hands before lunch. (2) That boy must be Emi's brother. He looks just like her.",
        steps: [
          ["(1) 相手に求めている", "手を洗うことは、相手がこれからすることです。「〜しなければならない」と求めています。"],
          ["(2) 本当かどうかを判断している", "弟であることは、求められて変えられることではありません。「顔がそっくりだ」という理由から、「〜に違いない」と推量しています。"] ],
        a: "(1) することについての判断「昼食の前に、手を洗わなければならない」　(2) 推量「あの男の子は、エミの弟に違いない。彼女にそっくりだ」" },
      check: { type: "choice", q: "The lights in the office are still on. Mr. Sato may be there. 2 つ目の文で、話し手が伝えていることはどれですか。", to: 0, opts: [
        { t: "佐藤さんは事務所にいるかもしれないが、確かめてはいない。", ok: true, why: "明かりがついているのを見て、「いるかもしれない」と推量しています。may があるので、いると決まったわけではありません。" },
        { t: "佐藤さんが事務所にいるのを、話し手はもう確かめた。", why: "確かめたのなら Mr. Sato is there. と言います。may は、まだわからないことを示します。" },
        { t: "佐藤さんは、事務所にいなければならない。", why: "「〜しなければならない」は must の意味です。may には、人に求める意味はありません。" },
        { t: "佐藤さんは、昨日は事務所にいたが、今はいない。", why: "昨日のことは書かれていません。may be は、今のことについての推量です。" } ] } },

    { name: "can、could、be able to",
      body: [
        "**can** は「できる」と見る判断です。She can ride a horse.（馬に乗れる）は能力、You can use my pen.（私のペンを使っていいよ）は許可です。It can be cold here in May.（ここは 5 月でも、寒いことがある）のように、「〜することがある」という意味にもなります。",
        "否定は cannot で、1 語で書きます。縮めると can't です。",
        "助動詞は、ふつう 2 つ続けて置けません。「来年は泳げるようになるだろう」を will can とは言えないので、同じ意味の **be able to** を使って I will be able to swim next year. とします。I have been able to 〜（今まで〜できている）のように、完了形も作れます。",
        "**could** は、昔そなわっていた能力を表します。Ken could ride a bicycle when he was four.（ケンは 4 歳のとき、自転車に乗れた）です。",
        "昔のある 1 回に、実際にできたことには、ふつう could を使いません。「昨夜は終電に乗ることができた」は、I was able to catch the last train last night. と言います。苦労してできたのなら managed to（なんとか〜した）も使えます。could は「する力があった」と言うだけなので、本当にしたことまでは伝わりにくいのです。",
        "「できなかった」なら、1 回のことでも could が使えます。I couldn't catch the last train.（終電に乗れなかった）です。see や hear なら、できたことでも could を使い、I could hear music from the next room.（となりの部屋から音楽が聞こえていた）と言えます。",
        "Could you carry this box?（この箱を運んでいただけますか）は、昔のことを聞いていません。Can you 〜? よりも丁寧な頼み方です。「〜してもいいですか」と聞くときは、Can I 〜? と Could I 〜? が使えます。" ],
      ex: { q: "can か be able to を正しい形にして、英語にしなさい。 (1) 来月には、私たちは新しい駅を使えるようになる。 (2) 道は混んでいたが、私たちは時間どおりに着くことができた。",
        steps: [
          ["(1) We will be able to use the new station next month.", "これからのことなので will を使います。will の後ろに can は置けないので、be able to にします。"],
          ["(2) The roads were crowded, but we were able to arrive on time.", "その日の 1 回に、実際にできたことです。could arrive とはせず、were able to にします。managed to arrive とも言えます。"] ],
        a: "(1) We will be able to use the new station next month.　(2) The roads were crowded, but we were able to arrive on time." },
      check: { type: "choice", q: "「雪で遅れたが、昨日はなんとか試験に間に合うことができた」 （　）に入る、いちばんよい語句はどれですか。 It snowed heavily, but I (　) get to the exam on time yesterday.", to: 1, opts: [
        { t: "was able to", ok: true, why: "昨日の 1 回に、実際にできたことです。was able to を使うと、「できて、本当に間に合った」ことが伝わります。" },
        { t: "could", why: "could は、昔そなわっていた能力を言うときに使います。昨日 1 回だけできたことには、ふつう使いません。" },
        { t: "can", why: "yesterday とあるので、昔のことです。can は今やこれからのことに使います。" },
        { t: "was able", why: "to がありません。be able to の 3 語で、助動詞と同じ働きをします。" } ] } },

    { name: "must と have to、need と dare",
      body: [
        "You must show your ticket here.（ここで券を見せなければならない）の **must** は、「必ず〜することが必要だ」という強い判断です。**have to** も「〜しなければならない」で、ふだんの会話では have to のほうがよく使われます。must は、あらたまった規則や、強く言いたいときに合います。",
        "have to の have は、ふつうの動詞と同じ変化をします。She has to go.、Do you have to go?、You don't have to go. となります。",
        "否定にすると、2 つの意味は大きく分かれます。You **must not** open this box. は「開けてはいけない」です。You **don't have to** open this box. は「開けなくてもよい」です。",
        "理由は、not が打ち消す所にあります。must not open では「開けないこと」が必要なので、禁止になります。don't have to open では「開ける必要」がないので、開けても開けなくてもかまいません。",
        "must には過去の形がありません。昔の「〜しなければならなかった」は **had to**、これからなら will have to です。must have＋過去分詞という形もありますが、これは「〜したに違いない」という推量で、第 7 節で学びます。",
        "「〜しなくてよい」は、**need not**（縮めると needn't）でも言えます。You need not hurry.（急がなくてよい）です。この need は助動詞なので、後ろに to を付けず、s も付けません。イギリスの英語で、おもに否定文に使います。疑問文の Need we go? は古い言い方です。ふつうの動詞なら You don't need to hurry.、Do we need to go? です。肯定文は You need to rest. と、ふつうの動詞にします。",
        "**dare** は「〜する勇気がある」です。これも否定文と疑問文で助動詞になり、He dare not tell her the truth.（彼には、彼女に本当のことを言う勇気がない）、Dare we open it?（思い切って開けてみようか）と言います。ふつうの動詞にして、He doesn't dare to tell her. とも言えます。How dare you say that?（よくもそんなことが言えるね）は、怒ったときの決まった言い方です。" ],
      ex: { q: "日本語に合うように、（　）に入る語句を言いなさい。 (1)「自転車が壊れたので、歩いて帰らなければならなかった」 My bike broke down, so I (　) walk home. (2)「明日は休みだから、早く起きなくてよい」 Tomorrow is a holiday, so I (　) get up early.",
        steps: [
          ["(1) had to", "昔の「〜しなければならなかった」です。must には過去の形がないので、have to を過去形にします。"],
          ["(2) don't have to", "早く起きる必要がない、という意味です。must not にすると「早く起きてはいけない」になります。"] ],
        a: "(1) had to　(2) don't have to（need not、don't need to でもよい）" },
      check: { type: "choice", q: "（　）に入る語句はどれですか。 You (　) pay to enter this garden. It is free for everyone.", to: 2, opts: [
        { t: "don't have to", ok: true, why: "だれでも無料なので、払う必要がありません。「〜しなくてよい」は don't have to です。" },
        { t: "must not", why: "「払ってはいけない」という禁止になります。無料なのは、払う必要がないということです。" },
        { t: "have to", why: "「払わなければならない」となり、free（無料の）と合いません。" },
        { t: "need not to", why: "need not は助動詞なので、後ろはもとの形です。to を取って need not pay とすれば正しくなります。" } ] } },

    { name: "should、ought to、had better",
      body: [
        "You **should** see a doctor. は「医者に診てもらうべきだ」「診てもらったほうがよい」です。should は、そうするのが正しい、よいことだという判断を表します。",
        "日本語の「べきだ」は強く聞こえますが、should は You should read this book.（この本、読んでみるといいよ）のように、気軽にすすめるときにも使えます。must ほど強く求める語ではありません。",
        "**ought to** も、should とほとんど同じ意味です。to まで含めて 1 つの助動詞と考えます。否定は to の前に not を置き、You ought not to say that.（そんなことを言うべきではない）です。",
        "**had better** は「〜したほうがよい」と訳されますが、丁寧な助言ではありません。You had better leave now. には、「すぐ出ないと、困ったことになるよ」という警告の気持ちが入ります。should より強く、目上の人に言うと失礼になることがあります。人に何かをすすめるなら should を使います。",
        "had better の had は過去形に見えますが、今からのことを言う形です。後ろはもとの形で、to は付けません。縮めると You'd better 〜 です。否定は You had better not go.（行かないほうがいい。行くと危ない）と、not を better の後ろに置きます。I'd better go now.（もう行かないと）のように、自分に言うこともできます。",
        "should と ought to には、「〜のはずだ」という推量もあります。The bus should be here in five minutes.（バスは、あと 5 分で来るはずだ）は、「予定どおりなら、そうなる」という見込みです。" ],
      ex: { q: "should か had better の、より合うほうを使って英語にしなさい。 (1)（旅行に来た人に）「ぜひ市場にも行ってみるといいですよ」 (2)（黒い雲を見て、出かける弟に）「傘を持っていかないと、ぬれるよ」という気持ちで「傘を持っていきなさい」",
        steps: [
          ["(1) You should visit the market, too.", "よい所だとすすめています。行かなくても困ることはないので、警告の気持ちが入る had better は合いません。"],
          ["(2) You had better take an umbrella.", "持っていかないと困ったことになる、という場面です。弟に強く言うので had better が合います。"] ],
        a: "(1) You should visit the market, too.　(2) You had better take an umbrella." },
      check: { type: "choice", q: "初めて町に来た先生に、気持ちよく博物館をすすめます。（　）に入る、いちばんよい語句はどれですか。 You (　) visit the town museum. You'll like it.", to: 3, opts: [
        { t: "should", ok: true, why: "よい所をすすめています。should は、気軽なすすめにも使えます。" },
        { t: "had better", why: "「行かないと困ったことになる」という警告に聞こえます。先生に何かをすすめる場面には合いません。" },
        { t: "ought", why: "ought は to まで含めて 1 つの助動詞です。ought to visit とします。" },
        { t: "had to", why: "「行かなければならなかった」という過去のことになります。" } ] } },

    { name: "will、would と used to",
      body: [
        "時制の単元では、will を、その場で決めたことや予想に使いました。will のもとにあるのは「〜しよう」という意志です。否定にすると「どうしても〜しようとしない」となり、He won't listen to me.（彼は私の話を聞こうとしない）、This door won't open.（このドアは、どうしても開かない）と言えます。",
        "昔のことなら would を使います。I asked him many times, but he wouldn't answer.（何度も聞いたのに、彼は答えようとしなかった）です。",
        "Cats will sleep in the warmest place in the house.（猫は、家でいちばん暖かい所で寝るものだ）のように、will は、いつもそうする**習性**も表します。",
        "Will you help me?（手伝ってくれる？）は、相手の意志を聞いて頼む言い方です。Would you help me? のほうが丁寧です。",
        "昔くり返したことは、**would** で言えます。When I was small, my father would take me fishing on Sundays.（小さいころ、父はよく日曜日に釣りに連れていってくれたものだ）です。昔の話だとわかる語句や文があるときに使います。",
        "時制の単元で習った **used to** も、昔くり返したことに使えます。違いは状態です。I used to be shy.（昔は内気だった）や We used to live near the sea.（昔は海の近くに住んでいた）のような昔の状態には、used to を使い、ふつう would は使いません。used to には、ふつう「今は違う」という意味も入ります。",
        "used to の否定は I didn't use to like fish.（昔は魚が好きではなかった）です。be used to 〜ing は「〜することに慣れている」で、別の言い方です。準動詞の単元で学びます。" ],
      ex: { q: "（　）に、would と used to の両方が入るか、used to だけが入るかを答えなさい。 (1) When we were children, we (　) swim in the river every summer. (2) That building (　) be a hospital.",
        steps: [
          ["(1) 両方", "「泳ぐ」という動作を、毎年くり返していました。昔の動作のくり返しには、どちらも使えます。"],
          ["(2) used to だけ", "「病院だった」は状態です。昔の状態に would は使いません。used to なら「昔は病院だったが、今は違う」となります。"] ],
        a: "(1) 両方「子どものころ、私たちは毎年夏に川で泳いだものだ」　(2) used to だけ「あの建物は、昔は病院だった」" },
      check: { type: "choice", q: "「何度頼んでも、彼女は理由を言おうとしなかった」 （　）に入る語はどれですか。 I asked her again and again, but she (　) tell me the reason.", to: 4, opts: [
        { t: "wouldn't", ok: true, why: "「〜しようとしなかった」は、昔の意志の否定です。will not を過去にした would not を使います。" },
        { t: "won't", why: "「〜しようとしない」と、今のことになります。asked とあるので、昔のことです。" },
        { t: "mustn't", why: "「言ってはいけない」という禁止になります。言おうとしなかったのは、彼女の意志です。" },
        { t: "shouldn't", why: "「言うべきではない」という判断になります。彼女の意志を表す語ではありません。" } ] } },

    { name: "推量の強さ",
      body: [
        "友達が約束の時間に来ません。「寝ているのかもしれない」なら、He **may** be sleeping. か He **might** be sleeping. と言います。動作の途中のことを推量するので、後ろを be＋ing の形にしています。",
        "might は may の過去の形ですが、ここでは今のことです。could も He could be sleeping. と、同じように使えます。may と might のどちらが確かかは、説明が分かれます。どれも「〜かもしれない」と覚えておけば足ります。",
        "確かな理由があって「〜に違いない」と言うときは **must**、逆に「〜のはずがない」と言うときは **can't**（cannot）です。He can't be sleeping. I saw him at the station just now.（寝ているはずがない。今、駅で見た）となります。must の推量の反対は、ふつう must not とせず can't にします。",
        "まとめると 3 段です。**そうだと強く思うなら must、どちらもありうるなら may、might、could、そうではないと強く思うなら can't** です。日本語では「〜に違いない」「〜かもしれない」「〜のはずがない」に当たります。",
        "may well は「〜する可能性が高い」です。She may well win.（彼女が勝つ見込みは十分ある）のように、may より確かだと見ています。He may well complain about the noise.（彼がその音に文句を言うのも、もっともだ）のように、「〜するのも、もっともだ」という意味になることもあります。",
        "may not には 2 つの意味があります。He may not come today.（今日は来ないかもしれない）は推量です。You may not enter this room.（この部屋に入ってはいけない）は、「〜してよい」という許可の may を否定した、あらたまった言い方です。許可を求める May I sit here?（ここに座ってもよろしいですか）も、あらたまった言い方です。",
        "can は、目の前の 1 つのことを「〜かもしれない」と推量するときには使いません。「今夜は寒いかもしれない」は It may be cold tonight. です。It can be cold here in May. の can は、「そういうことがある」という一般の話でした。" ],
      ex: { q: "日本語の文の終わりに合わせて、（　）に入る助動詞を言いなさい。 (1)「彼女は 5 分前に学校を出たばかりだ。もう家にいるはずがない」 She left school only five minutes ago. She (　) be home yet. (2)「一日中歩いたのだから、疲れているに違いない」 You walked all day. You (　) be tired.",
        steps: [
          ["(1) can't", "5 分前という理由から、「そうではない」と強く思っています。「〜のはずがない」は can't です。"],
          ["(2) must", "一日中歩いたという理由から、「そうだ」と強く思っています。「〜に違いない」は must です。"] ],
        a: "(1) can't（cannot でもよい）　(2) must" },
      check: { type: "choice", q: "（　）に入る語はどれですか。 A: Look! Is that Yuta by the gate?　B: No, it (　) be him. He is in Canada this week.", to: 5, opts: [
        { t: "can't", ok: true, why: "今週はカナダにいるという確かな理由から、「彼のはずがない」と言っています。" },
        { t: "must", why: "「彼に違いない」となり、No という返事と合いません。" },
        { t: "may", why: "「彼かもしれない」となります。No と言い切っていて、カナダにいるという理由もあります。" },
        { t: "should", why: "「彼のはずだ」となり、No とも、カナダにいるという理由とも合いません。" } ] } },

    { name: "過去のことを推量する",
      body: [
        "朝起きると、庭に大きな足あとがありました。昨夜のうちに、犬が入ってきたに違いありません。これを A dog **must have come** into the garden last night. と言います。",
        "助動詞の後ろには、動詞のもとの形しか置けません。came は置けないので、代わりに have＋過去分詞を置いて、過去のことだと示します。",
        "must have＋過去分詞は「〜したに違いない」です。**may have**＋過去分詞と **might have**＋過去分詞は「〜したかもしれない」です。**can't have**＋過去分詞は「〜したはずがない」で、couldn't have＋過去分詞とも言います。",
        "足あとの文では、犬が入ってきたのは昨夜で、「違いない」と判断しているのは今です。日本語でも「した」と「に違いない」の 2 つの部分に分かれます。訳すときは、この両方を文の終わりに出します。",
        "must have を「〜しなければならなかった」と訳すのは誤りです。それは had to の意味です。I must have left my key at home. は「かぎを家に置いてきたに違いない」、I had to leave my key at home. は「かぎを家に置いてこなければならなかった」です。",
        "過去の状態や、途中だったことも推量できます。She must have been tired.（彼女は疲れていたに違いない）、He may have been sleeping when I called.（電話したとき、彼は寝ていたのかもしれない）となります。" ],
      ex: { q: "英語にしなさい。 (1) 部屋が暗い。みんな、もう帰ったに違いない。 (2) 彼がそんなことを言ったはずがない。",
        steps: [
          ["(1) The room is dark. Everyone must have gone home.", "帰ったのは過去で、「違いない」と判断しているのは今です。must の後ろを have gone にします。"],
          ["(2) He can't have said such a thing.", "「〜したはずがない」なので、can't の後ろを have said にします。"] ],
        a: "(1) The room is dark. Everyone must have gone home.　(2) He can't have said such a thing." },
      check: { type: "choice", q: "「うれしそうだね。いい知らせを聞いたに違いない」 （　）に入る語句はどれですか。 You look happy. You (　) some good news.", to: 6, opts: [
        { t: "must have heard", ok: true, why: "聞いたのは過去で、「違いない」と判断しているのは今です。must＋have＋過去分詞にします。" },
        { t: "had to hear", why: "「聞かなければならなかった」という意味になります。推量ではありません。" },
        { t: "must hear", why: "「聞かなければならない」と、これからのことを求める文になります。過去のことだと示す have がありません。" },
        { t: "must heard", why: "助動詞の後ろに、過去形や過去分詞を直接置くことはできません。have を入れます。" } ] } },

    { name: "しなかったことを悔やむ",
      body: [
        "映画館に着くと、席は売り切れでした。「予約しておけばよかった」は、I **should have reserved** a seat. と言います。本当は、予約しませんでした。",
        "should have＋過去分詞は「〜するべきだったのに、しなかった」「〜すればよかった」という意味です。shouldn't have＋過去分詞なら「〜するべきではなかったのに、した」「〜しなければよかった」です。ought to have＋過去分詞も同じ意味です。",
        "「〜するべきだ」と訳すと誤りになります。それは should reserve の意味で、これからのことです。have＋過去分詞があれば、終わったことなので、「べきだった」「すればよかった」と、日本語の文の終わりも過去にします。",
        "似た形があと 2 つあります。**need not have**＋過去分詞は「〜する必要はなかったのに、した」、**could have**＋過去分詞は「〜できたのに、しなかった」です。You need not have waited for me.（待っていてくれなくてもよかったのに）では、相手は待っていました。could have は、仮定法の単元でまた出てきます。",
        "前の節の推量と、この節の後悔は、**本当はどうだったかを、話し手が知っているか**で分かれます。I must have left my umbrella on the bus.（傘をバスに置いてきたに違いない）では、まだわかっていません。I should have brought my umbrella.（傘を持ってくればよかった）では、持ってこなかったことを知っています。",
        "should have＋過去分詞には、「もう〜したはずだ」という見込みの意味もあります。The package should have arrived by now.（荷物は、もう着いたはずだ）です。by now（今ごろはもう）のような語や、前後の話で見分けます。could have も、「〜したかもしれない」という推量になることがあります。" ],
      ex: { q: "日本語にしなさい。 (1) My umbrella isn't here. I must have left it on the train. (2) It's raining, and I'm getting wet. I should have brought my umbrella.",
        steps: [
          ["(1) must have left は推量", "傘がどこにあるかは、まだわかりません。「電車に忘れてきたに違いない」と推量しています。"],
          ["(2) should have brought は後悔", "ぬれているので、傘を持ってこなかったことはわかっています。それを残念に思っています。"] ],
        a: "(1)「傘がここにない。電車に忘れてきたに違いない」　(2)「雨が降っていて、ぬれてきた。傘を持ってくればよかった」" },
      check: { type: "choice", q: "The cake is all gone. I should have come earlier. 話し手について、わかることはどれですか。", to: 7, opts: [
        { t: "早く来なかったことを、残念に思っている。", ok: true, why: "should have come は「来るべきだったのに、来なかった」です。ケーキがもうないので、それを悔やんでいます。" },
        { t: "次はもっと早く来るべきだと、決めている。", why: "should come の意味です。have come なので、もう終わったことを言っています。" },
        { t: "自分は早く来たに違いないと、思っている。", why: "「〜したに違いない」は must have come です。自分が早く来なかったことは、もうわかっています。" },
        { t: "早く来たので、ケーキを食べることができた。", why: "本当に起きたこととして読んでいます。should have come は、しなかったことを言う形です。" } ] } },

    { name: "提案の that 節と、決まった言い方",
      body: [
        "「医者は、彼が 1 週間休むことをすすめた」は、The doctor suggested that he **rest** for a week. と言います。suggested は過去で、主語は he ですが、that の後ろの動詞は rest で、もとの形のままです。",
        "suggest（提案する）、recommend（すすめる）、demand（要求する）、insist（強く求める）のように、人に何かを求める動詞の後ろでは、that の節の動詞を**もとの形**か、**should＋もとの形**にします。He should rest と言う気持ちを that の後ろに置いた、と考えると覚えやすくなります。否定は that he not go のように、not を動詞の前に置きます。",
        "もとの形は、あらたまった文でよく使います。ふだんの会話では rests や rested と言うこともあります。書くときは、もとの形か should にしておけば確かです。suggest と demand は、後ろを him to rest とすることはできません。",
        "同じ動詞でも、求めていないときは、ふつうの時制にします。Her smile suggested that she was happy.（彼女の笑顔は、喜んでいることを示していた）の suggest は「示す」です。He insisted that he was right.（自分は正しいと言い張った）の insist は「言い張る」です。",
        "決まった言い方を 2 つ覚えます。1 つ目は **might as well**（may as well）です。The shop is closed. We might as well go home.（店は閉まっている。家に帰ろうか）のように、「ほかによいことがないので、〜してもよい」という意味です。積極的にすすめる言い方ではありません。",
        "2 つ目は **cannot 〜 too …** で、「いくら…しても、しすぎることはない」です。You cannot be too careful on this road.（この道では、いくら注意してもしすぎることはない）となります。「注意しすぎてはいけない」と訳すと、逆の意味になります。" ],
      ex: { q: "(1) は（　）の動詞を正しい形にし、(2) は日本語にしなさい。 (1) The guide recommended that we (not take) this path after dark. (2) We cannot praise her work too highly.",
        steps: [
          ["(1) not take", "recommend は、人に何かをすすめる動詞です。that の節の動詞はもとの形にし、not をその前に置きます。should not take でも正しい文です。"],
          ["(2) cannot 〜 too highly", "「どれだけ高くほめても、ほめすぎることはできない」です。「とてもすばらしい」という気持ちになります。"] ],
        a: "(1) not take（should not take でもよい）「案内の人は、暗くなってからこの道を通らないようにすすめた」　(2)「彼女の仕事は、いくらほめてもほめすぎることはない」" },
      check: { type: "choice", q: "「医者は、父が数日休むことをすすめた」 （　）に入る語句はどれですか。 The doctor recommended that my father (　) a few days off.", to: 8, opts: [
        { t: "take", ok: true, why: "recommend は、人に何かをすすめる動詞です。that の節の動詞は、主語が my father でも、もとの形にします。should take でもかまいません。" },
        { t: "to take", why: "that の後ろには、主語と動詞のそろった節が要ります。to take は、文の動詞になれません。" },
        { t: "taking", why: "taking だけでは、my father の後ろで文の動詞になれません。" },
        { t: "has taken", why: "「もう休みを取った」という、終わったことになります。すすめているのは、これからのことです。" } ] } }
  ],

  points: [
    ["助動詞は、話し手の判断を足す。後ろは動詞のもとの形。", "「することについての判断」か「本当かどうかについての判断（推量）」かを、まず分けます。もう確かめたことに、推量の助動詞は付けません。"],
    ["「〜してはいけない」は must not、「〜しなくてよい」は don't have to か need not。", "昔の「〜しなければならなかった」は had to です。must have＋過去分詞は、この意味では使えません。"],
    ["昔のある 1 回に「できた」は was able to か managed to。", "could は、昔そなわっていた能力に使います。「できなかった」なら、1 回のことでも couldn't が使えます。"],
    ["すすめるなら should、「しないと困るよ」と警告するなら had better。", "had better は、目上の人へのすすめには、ふつう使いません。否定は had better not です。"],
    ["昔の動作のくり返しは would か used to。昔の状態は used to。", "「昔は〜だった（今は違う）」には used to を使います。would は、昔の話だとわかる所で使います。"],
    ["推量は 3 段：must「〜に違いない」、may／might／could「〜かもしれない」、can't「〜のはずがない」。", "過去のことなら、後ろを have＋過去分詞にします。must の推量の反対は can't です。"],
    ["should have＋過去分詞は「〜すればよかった」。", "本当はしなかったことを知っていて、悔やんだり責めたりするときに使います。by now などがあれば「もう〜したはずだ」の意味にもなります。"],
    ["suggest、recommend、demand の後ろの that 節は、もとの形か should＋もとの形。", "人に何かを求めるときの形です。suggest が「示す」、insist が「言い張る」の意味なら、ふつうの時制にします。"]
  ],

  basic: [
    { type: "word", q: "「妹はまだ泳げないが、来年は泳げるようになるだろう」 （　）に 3 語を入れなさい。able を使うこと。 My sister can't swim yet, but she will (　) swim next year.", ans: ["be able to"], to: 1,
      traps: [["can", "助動詞は、ふつう 2 つ続けて置けません。will の後ろでは、同じ意味の be able to を使います。"], ["able to", "able は動詞ではありません。will の後ろには、もとの形の be が要ります。"], ["be able", "後ろの swim につなぐ to がありません。"], ["is able to", "will の後ろは動詞のもとの形です。is を be にします。"]],
      after: "will と can を続けて置けないので、can を be able to に替えます。will の後ろなので、be はもとの形です。" },
    { type: "choice", q: "図書館の案内です。（　）に入る語句はどれですか。 You (　) eat in the reading room. If you are hungry, please use the tables outside.", to: 2, opts: [
      { t: "must not", ok: true, why: "食べるなら外のテーブルで、と言っているので、閲覧室では「食べてはいけない」という禁止です。" },
      { t: "don't have to", why: "「食べなくてもよい」となり、食べてもかまわないことになります。外で食べるように頼む、次の文と合いません。" },
      { t: "need not", why: "don't have to と同じで、「食べなくてもよい」です。禁止にはなりません。" },
      { t: "have to", why: "「食べなければならない」となります。外で食べるように頼む、次の文と合いません。" } ] },
    { type: "word", q: "「昨日はバスが来なかったので、駅まで歩かなければならなかった」 （　）に、have を正しい形にして 2 語で入れなさい。 The bus didn't come yesterday, so we (　) walk to the station.", ans: ["had to"], to: 2,
      traps: [["must have", "must have の後ろに過去分詞を置くと、「〜したに違いない」という推量になります。昔の「〜しなければならなかった」は had to です。"], ["have to", "yesterday があるので、過去のことです。have を過去形にします。"], ["had", "to がありません。have to の have を過去形にして、had to とします。"], ["has to", "昨日のことなので、過去形の had to にします。"]],
      after: "must には過去の形がありません。have to の have を過去形にして、had to とします。" },
    { type: "order", q: "「ここに自転車を置かないほうがいい（置くと、持っていかれるよ）」という英文になるように並べなさい。大文字で始まる語が先頭、ピリオドの付いた語が最後です。", to: 3,
      items: ["You", "had better", "not", "leave", "your bike", "here."],
      why: "You had better not leave your bike here. had better で 1 つの助動詞と考え、not はその後ろに置きます。「置くと困ったことになる」という警告です。" },
    { type: "choice", q: "「力いっぱい押したが、その窓はどうしても開かなかった」 （　）に入る語句はどれですか。 I pushed the window as hard as I could, but it (　) open.", to: 4, opts: [
      { t: "wouldn't", ok: true, why: "「どうしても〜しなかった」は、won't を過去にした wouldn't です。物が主語のときにも使います。" },
      { t: "won't", why: "「どうしても開かない」と、今のことになります。pushed とあるので、昔のことです。" },
      { t: "didn't have to", why: "「開く必要がなかった」という意味になります。押しても開かなかったことを表せません。" },
      { t: "must not", why: "「開いてはいけない」という禁止になります。押しても開かなかったことを表せません。" } ] },
    { type: "choice", q: "「弟は、昔は犬がこわかったが、今は大好きだ」 （　）に入る語句はどれですか。 My brother (　) be afraid of dogs, but he loves them now.", to: 4, opts: [
      { t: "used to", ok: true, why: "「こわがっていた」は昔の状態です。後ろの but he loves them now とも合い、「今は違う」ことを表します。" },
      { t: "would", why: "昔のことを言う would は、動作のくり返しに使います。be afraid のような状態には、ふつう使いません。" },
      { t: "was used to", why: "be used to は「〜に慣れている」で、後ろは名詞か ing の形です。be は続けられません。" },
      { t: "must", why: "「今、犬がこわいに違いない」という推量になり、今は大好きだという後半と合いません。" } ] },
    { type: "choice", q: "（　）に入る語句はどれですか。 A: Whose notebook is this?　B: It (　) be Mika's. Her name is on the cover.", to: 5, opts: [
      { t: "must", ok: true, why: "表紙に名前があるという、確かな理由があります。「ミカのものに違いない」です。" },
      { t: "can't", why: "「ミカのもののはずがない」となり、名前が書いてあるという理由と逆です。" },
      { t: "had better", why: "had better は「〜したほうがよい」と、することについて言う形です。だれのものかの推量には使えません。" },
      { t: "doesn't have to", why: "「ミカのものでなくてもよい」となります。だれのものかを答える文になりません。" } ] },
    { type: "choice", q: "「トムは明日の会に来ないかもしれない。まだわからないと言っていた」 （　）に入る語句はどれですか。 Tom (　) come to the meeting tomorrow. He said he wasn't sure yet.", to: 5, opts: [
      { t: "may not", ok: true, why: "「〜ないかもしれない」です。来るか来ないかは、まだ決まっていません。" },
      { t: "cannot", why: "「来られない」「来るはずがない」となり、まだわからないという後ろの文と合いません。" },
      { t: "must not", why: "「来てはいけない」という禁止になります。" },
      { t: "doesn't have to", why: "「来なくてもよい」となります。来る必要があるかどうかの話ではありません。" } ] },
    { type: "word", q: "「彼女は約束を忘れたに違いない」 （　）に、must を使い、forget を正しい形にして、3 語で入れなさい。 She (　) our promise.", ans: ["must have forgotten", "must have forgot"], to: 6,
      traps: [["must forget", "「忘れなければならない」という意味になります。過去のことの推量なので、must の後ろを have＋過去分詞にします。"], ["had to forget", "「忘れなければならなかった」という意味です。「〜したに違いない」という推量になりません。"], ["must has forgotten", "主語が she でも、助動詞の後ろはもとの形なので have です。"], ["must had forgotten", "助動詞の後ろはもとの形なので、had を have にします。"], ["must be forgotten", "「忘れられなければならない」という意味になります。過去のことを表すのは have です。"]],
      after: "忘れたのは過去で、「違いない」と判断しているのは今です。must の後ろに have＋過去分詞を置きます。" },
    { type: "choice", q: "（　）に入る語句はどれですか。 Ken (　) the classroom window. It was broken at two o'clock, but he was with me in the library all afternoon.", to: 6, opts: [
      { t: "can't have broken", ok: true, why: "教室の窓が割れた 2 時に、ケンは図書館で話し手といっしょにいました。「割ったはずがない」と、強く打ち消しています。" },
      { t: "must have broken", why: "「割ったに違いない」です。いっしょに図書館にいたという理由と逆になります。" },
      { t: "shouldn't have broken", why: "「割るべきではなかったのに、割った」と、ケンが割ったことになります。" },
      { t: "didn't have to break", why: "「割る必要はなかった」という意味です。割ったかどうかの推量になりません。" } ] },
    { type: "choice", q: "I should have written down her name. の訳として正しいのはどれですか。", to: 7, opts: [
      { t: "彼女の名前を書いておけばよかった。", ok: true, why: "should have＋過去分詞は「〜するべきだったのに、しなかった」です。本当は書いておかなかったので、悔やんでいます。" },
      { t: "彼女の名前を書いておくべきだ。", why: "should write down の訳です。have written なので、もう終わったことです。" },
      { t: "彼女の名前を書いたに違いない。", why: "must have written down の訳です。自分が書かなかったことは、もうわかっています。" },
      { t: "彼女の名前を書かなければならなかったので、書いた。", why: "had to write down の訳です。should have written では、書いていません。" } ] },
    { type: "choice", q: "「そんなにたくさん食べ物を買わなくてもよかったのに」 （　）に入る語句はどれですか。 You (　) so much food. We still have three boxes of sandwiches.", to: 7, opts: [
      { t: "need not have bought", ok: true, why: "「買う必要はなかったのに、買った」です。サンドイッチが 3 箱も残っているので、買ったことがわかります。" },
      { t: "may not have bought", why: "「買わなかったかもしれない」という推量になります。買ったことは、もうわかっています。" },
      { t: "can't have bought", why: "「買ったはずがない」という推量になります。食べ物は、目の前にあります。" },
      { t: "must have bought", why: "「買ったに違いない」という推量になります。「しなくてもよかったのに」という気持ちは出ません。" } ] },
    { type: "order", q: "「私は、彼女がそのことを先生に話すように提案した」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 8,
      items: ["I suggested", "that", "she", "talk to", "the teacher", "about it."],
      why: "I suggested that she talk to the teacher about it. 主語が she で、suggested が過去でも、that の節の動詞はもとの形の talk です。should talk としても正しい文です。" },
    { type: "choice", q: "「次のバスは 1 時間後だ。（ほかにすることもないし）歩こうか」 （　）に入る語句はどれですか。 The next bus comes in an hour. We (　) walk.", to: 8, opts: [
      { t: "might as well", ok: true, why: "「ほかによいことがないので、〜してもよい」です。待っているくらいなら歩こう、という気持ちです。" },
      { t: "may well", why: "「歩く可能性が高い」「歩くのももっともだ」という意味です。歩こうと誘う文にはなりません。" },
      { t: "don't have to", why: "「歩かなくてもよい」となり、歩こうかと誘う日本文と逆の向きになります。" },
      { t: "used to", why: "「昔は歩いたものだ」という、昔の習慣になります。" } ] }
  ],

  kyote: [
    { id: "ichigo", title: "消えるいちご", min: 9,
      lead: [
        "You are a member of the gardening club at your school. Something is eating the club's strawberries at night. It is Wednesday, and you are reading the club's message board and record before you go to the garden.",
        "**Message board**",
        "**Nao (Monday)**: Five strawberries are gone! There are some small holes in the ground, too. The gate was closed all night, and the wall is high, so it can't have been a dog. A bird may have taken them. Let's put a net over the strawberries today.",
        "**Ivan (Tuesday)**: We put the net on yesterday, but seven more strawberries were gone this morning. The net was still in its place, and there wasn't a hole in it. I don't think it was a bird. The thief must have come up from under the ground.",
        "**Mei (Wednesday)**: Last night I left my old phone in the garden to take a video. It stopped at nine o'clock because the battery was almost empty. I should have checked it before I left. The video shows only the net and the leaves, but just before nine you can hear very small feet. It may be a mouse.",
        "**Mr. Okada, club teacher (Wednesday)**: Good work, everyone. Some of you asked me about poison. We must not use it here, because little children from the kindergarten play in this garden. You don't have to take videos with your own phones any more. I have borrowed a night camera, and it should be here tomorrow. Until we know more, you had better pick every red strawberry before you go home. The thief likes them as much as we do." ],
      table: { cap: "Club record（この問題のために作った表）", head: ["Night", "Strawberries lost", "What we found in the morning"],
        rows: [["Sunday", "5", "small holes in the ground"], ["Monday", "7", "the net in its place, one new hole"], ["Tuesday", "4", "the net in its place, two new holes"]] },
      qs: [
        { type: "choice", q: "Which is a fact, not a guess, in the messages and the record?", to: 0, opts: [
          { t: "The net was in its place on Tuesday morning.", ok: true, why: "Ivan の The net was still in its place には助動詞がなく、記録の Monday の夜の行にも the net in its place とあります。朝に見て確かめたことです。" },
          { t: "A bird took the first five strawberries.", why: "Nao は A bird may have taken them と書いています。「鳥が取ったのかもしれない」という推量です。" },
          { t: "The thief came up from under the ground.", why: "Ivan は The thief must have come up … と書いています。「〜に違いない」は強い言い方ですが、まだだれも見ていないので、推量です。" },
          { t: "The small feet in the video were a mouse's.", why: "Mei は It may be a mouse と書いています。足音は聞こえましたが、姿は映っていません。" } ] },
        { type: "choice", q: "What does Mei feel sorry about?", to: 7, opts: [
          { t: "She didn't check her phone's battery.", ok: true, why: "I should have checked it before I left は「確かめておけばよかった」です。it は、すぐ前の the battery を指します。本当は、確かめませんでした。" },
          { t: "She checked her phone too late at night.", why: "should have checked は、しなかったことを言う形です。夜遅くに確かめた話は書かれていません。" },
          { t: "She left her phone outside the garden.", why: "I left my old phone in the garden とあります。置いた場所を悔やんではいません。" },
          { t: "She couldn't hear anything in the video.", why: "you can hear very small feet とあります。足音は聞こえました。" } ] },
        { type: "choice", q: "What does Mr. Okada tell the members?", to: 2, opts: [
          { t: "Poison is not allowed, and red strawberries should be picked today.", ok: true, why: "We must not use it は禁止です。had better pick every red strawberry before you go home は、「摘んで帰らないと、また取られる」という注意です。" },
          { t: "Poison is not necessary, but the members can use it if they want to.", why: "must not を「〜しなくてよい」と読んでいます。must not は「使ってはいけない」です。" },
          { t: "The members must not use their phones in the garden any more.", why: "You don't have to take videos … は「撮らなくてもよい」です。禁止ではありません。" },
          { t: "The night camera has arrived, so the members can use it tonight.", why: "it should be here tomorrow は「明日は届くはずだ」という見込みです。まだ届いていません。" } ] },
        { type: "choice", q: "On Friday, the new camera shows a mouse coming out of a hole under the net. Whose ideas about the thief were right?", to: 6, opts: [
          { t: "Ivan's and Mei's", ok: true, why: "Ivan は「地面の下から来たに違いない」、Mei は「ねずみかもしれない」と推量しました。カメラの映像は、その両方と合います。" },
          { t: "Nao's and Ivan's", why: "Ivan は合っています。Nao は A bird may have taken them と、鳥を考えていました。" },
          { t: "Nao's and Mei's", why: "Mei は合っています。Nao は穴のことも書いていますが、考えた相手は鳥です。" },
          { t: "Only Mei's", why: "Mei だけではありません。網の下の穴から出てきたので、come up from under the ground と書いた Ivan の考えも当たっています。" } ] }
      ] },

    { id: "hako", title: "箱の説明の札", min: 10,
      lead: [
        "You are going to give a short talk in your English class about an article in a museum newsletter. The article was written by a woman who works at the museum. You are reading it and making notes for your talk.",
        "**The Box in Room 2**",
        "There is an old wooden box in Room 2 of our museum. It is as big as a loaf of bread, and it has sixty small holes in one side. When I started working here, the label next to it said, “A box for keeping singing insects, about 1850.” Children loved that label.",
        "Two years ago, a boy asked me a simple question. “How do you know?” I didn't know the answer, so I looked for it in our old papers. A farmer's family gave the box to the museum in 1962. They could not remember what it was for. A museum worker wrote in his notebook, “The holes may have been made for air. Perhaps people kept insects in it.” But when the label was made the next year, “may” and “perhaps” were gone.",
        "I asked a university to look at the box. The researchers found a lot of salt deep in the wood. They told me, “This box must have held something salty for many years, so it can't have been a home for insects.” But they did not agree about its real use. One of them thinks that people salted fish in it. Another thinks that it was used for making pickles.",
        "So I wrote a new label. “What was this box for? It held something salty, but we are not sure what it was. What do you think?” Some of the other workers were worried. “A museum should give answers,” they said. In fact, visitors now stay longer in front of the box. Last month an old woman told me, “My grandmother used to make pickles in a box like this.”",
        "The worker in 1962 was honest in his notebook. We should have kept his careful words on the label. Words like “may” and “perhaps” do not make a museum look weak. They show how much we know today, and they leave room for someone who knows more." ],
      table: { cap: "Your notes for the talk（箱と博物館は、この問題のために作ったもの）", head: ["Part", "Notes"],
        rows: [["The old label", "It was wrong because [1]."], ["The university's study", "[2]"], ["The new label", "Visitors stay longer, and an old woman told a story. From her story, we can say that [3]."], ["The writer's message", "[4]"]] },
      qs: [
        { type: "choice", q: "Choose the best words for [1].", to: 5, opts: [
          { t: "a worker's guess was written as a fact", ok: true, why: "ノートには may have been made と Perhaps があり、推量でした。札を作るときにその 2 語が消えて（“may” and “perhaps” were gone）、本当のことのように書かれました。" },
          { t: "the farmer's family told the museum a wrong story", why: "They could not remember what it was for とあります。家族は、使い道を話していません。" },
          { t: "a worker forgot to write about the holes in his notebook", why: "ノートには The holes may have been made for air と、穴のことが書いてあります。" },
          { t: "the museum believed what a boy said about the box", why: "男の子は How do you know? とたずねただけです。しかも 2 年前のことで、古い札が作られた後です。" } ] },
        { type: "choice", q: "Choose the best sentence for [2].", to: 6, opts: [
          { t: "The box was not used for insects, but its real use is not known.", ok: true, why: "it can't have been a home for insects で虫を打ち消し、they did not agree about its real use で、本当の使い道はわからないままだと言っています。" },
          { t: "The box was used for salting fish, and all the researchers agree.", why: "魚だと考えているのは One of them だけです。もう 1 人は、漬物だと考えています。" },
          { t: "The box may have been used for insects, but the salt was added later.", why: "can't have been は「〜だったはずがない」です。虫の箱だったという考えは、もう残っていません。" },
          { t: "The box must have been used for air, but it is too old to be sure.", why: "must have で言われているのは、塩からいものを入れていたことです。空気の話は、1962 年のノートの推量です。" } ] },
        { type: "choice", q: "Choose the best words for [3].", to: 6, opts: [
          { t: "the box may have been used for making pickles", ok: true, why: "おばあさんが似た箱で漬物を作っていたのは、漬物だと考える研究者と合う話です。ただし、別の箱の話なので、「〜だったかもしれない」までしか言えません。" },
          { t: "the box must have belonged to the old woman's grandmother", why: "a box like this は「これに似た箱」です。同じ箱だとは言っていません。" },
          { t: "the box can't have been used for anything salty", why: "漬物は塩を使うので、塩からいものを入れていたという調べの結果と合います。打ち消す話ではありません。" },
          { t: "the box should have been used for pickles, not for fish", why: "should have been used は「使うべきだったのに、使わなかった」という意味になります。使い方がよかったか悪かったかの話ではありません。" } ] },
        { type: "choice", q: "Choose the best sentence for [4].", to: 0, opts: [
          { t: "A museum should show how sure it is about each thing.", ok: true, why: "最後の段落で、may や perhaps は They show how much we know today と述べています。どれだけ確かなのかを、来た人に見せるべきだという考えです。" },
          { t: "A museum should not show a thing until it knows its use.", why: "この箱は、使い道がわからないまま展示されています。筆者は、それで来る人が長く足を止めるようになったと書いています。" },
          { t: "A museum should give clear answers to all its visitors.", why: "これは、心配したほかの職員の考え（A museum should give answers）です。筆者は In fact の後で、別の見方を示しています。" },
          { t: "A museum should throw away the notebooks of old workers.", why: "筆者は 1962 年のノートを honest とほめ、その言葉を残しておけばよかったと書いています。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、助動詞から、確かめた事実と推量を分けて読みます。二次の和訳では、その判断を日本語の文の終わりに出します。must have been を「〜だった」とだけ訳すと、推量だという情報が消えます。「〜だったに違いない」まで書きます。和文英訳では、日本語の文の終わりから助動詞を選びます。「〜したかもしれない」は may have、「〜したはずがない」は can't have、「〜すればよかった」は should have です。「〜はずだ」は 1 つに決まりません。予定どおりならという見込みなら should がよく合い、確かな理由があって「〜に違いない」と言いかえられるなら must も使えます。下の小問で練習します。その後の 4 題は、下線部の和訳が 2 題と、和文英訳が 2 題です。和訳の 2 題では、ought to have や should have が、「どこに〜か」という節や、語の省かれた割り込みの中に入っています。和文英訳では、「〜なかったはずはない」と、文の終わりの「〜のかもしれない」の出し方を考えます。和訳の 2 題には less A than B や no more A than B も出てくるので、難しければ、比較の単元の後に戻ってきてもかまいません。",
    ids: ["shibafu", "gold", "k-onaka", "k-kikite"],
    bridge: [
      { type: "choice", q: "英文の内容を正しく表した訳はどれですか。 These stones must once have been part of a long wall, and the farmer cannot have built it alone.", to: 6, opts: [
        { t: "これらの石は、かつては長い壁の一部だったに違いなく、農夫が 1 人でそれを築いたはずはない。", ok: true, why: "must have been を「だったに違いない」、cannot have built を「築いたはずはない」と訳し、過去のことと今の判断の両方を、文の終わりに出しています。" },
        { t: "これらの石は、かつては長い壁の一部でなければならず、農夫は 1 人でそれを築けなかった。", why: "must have を had to、cannot have を could not と取り違えています。どちらも推量で、義務や能力の話ではありません。" },
        { t: "これらの石は、今も長い壁の一部であるに違いなく、農夫が 1 人でそれを築くはずはない。", why: "判断は出ていますが、have＋過去分詞の「過去のこと」が抜けています。once（かつて）とも合いません。" },
        { t: "これらの石は、かつては長い壁の一部であり、農夫はそれを 1 人では築かなかった。", why: "過去のことにはなっていますが、must と cannot が訳に出ていません。書き手の推量が、確かめた事実に変わっています。" } ] },
      { type: "choice", q: "英文の内容を正しく表した訳はどれですか。 My grandfather never talked about his childhood, and I should have asked him about it while he was alive.", to: 7, opts: [
        { t: "祖父は子どものころの話をしたことがなく、私は、祖父が生きているうちに聞いておけばよかった。", ok: true, why: "should have asked は「聞くべきだったのに、聞かなかった」です。「聞いておくべきだった」と訳しても合います。" },
        { t: "祖父は子どものころの話をしたことがなく、私は、祖父が生きているうちに聞くべきだ。", why: "should ask の訳です。祖父はもう亡くなっているので、これからのことにはなりません。" },
        { t: "祖父は子どものころの話をしたことがなく、私は、祖父が生きているうちに聞いたに違いない。", why: "must have asked の訳です。自分が聞かなかったことは、わかっています。" },
        { t: "祖父は子どものころの話をしたことがなく、私は、祖父が生きているうちに聞かなければならなかったので、そうした。", why: "had to ask の訳です。should have asked では、聞いていません。" } ] },
      { type: "choice", q: "「手袋が片方ない。電車に忘れてきたのかもしれない。」 2 文目を表す英文はどれですか。", to: 6, opts: [
        { t: "I may have left it on the train.", ok: true, why: "「〜かもしれない」は may、「忘れてきた」は過去のことなので have left です。might have left や could have left でもかまいません。" },
        { t: "I must have left it on the train.", why: "「忘れてきたに違いない」と、強い推量になります。日本文は「かもしれない」です。" },
        { t: "I should have left it on the train.", why: "「電車に置いてくればよかった」という後悔になります。" },
        { t: "I may leave it on the train.", why: "「（これから）電車に忘れるかもしれない」となります。忘れてきたのは過去なので、have left にします。" } ] },
      { type: "choice", q: "「列車は 10 時に出たのだから、2 人はもう京都に着いているはずだ。」 後半を表す英文はどれですか。", to: 7, opts: [
        { t: "They should have arrived in Kyoto by now.", ok: true, why: "この「〜はずだ」は、10 時に出たのだから予定どおりなら、という見込みです。着くのは今までに終わっているので、should have arrived にします。by now があるので、「着けばよかった」という後悔には読みません。「着いたに違いない」と強く思うなら、must have arrived とも言えます。" },
        { t: "They may have arrived in Kyoto by now.", why: "「もう着いているかもしれない」となります。10 時に出たことを理由にした「はずだ」より、弱い言い方です。" },
        { t: "They had to arrive in Kyoto by now.", why: "「着かなければならなかった」という意味になり、見込みを表せません。" },
        { t: "They can't have arrived in Kyoto by now.", why: "「もう着いているはずがない」と、逆の判断になります。" } ] },
      { type: "choice", q: "「あんなに強く言わなければよかった。彼女は傷ついたに違いない。」を表す英文はどれですか。", to: 7, opts: [
        { t: "I shouldn't have spoken so strongly. She must have felt hurt.", ok: true, why: "「〜しなければよかった」は、したことの後悔なので shouldn't have＋過去分詞です。「〜したに違いない」は、過去のことの推量なので must have＋過去分詞です。" },
        { t: "I must not have spoken so strongly. She should have felt hurt.", why: "2 つの助動詞が逆です。後悔は should、強い推量は must で表します。" },
        { t: "I shouldn't speak so strongly. She must feel hurt.", why: "「強く言うべきではない」「今、傷ついているに違いない」となります。どちらも、過去のことだと示す have＋過去分詞がありません。" },
        { t: "I couldn't have spoken so strongly. She may have felt hurt.", why: "前半は「あんなに強く言えたはずがない」、後半は「傷ついたかもしれない」となります。どちらも、日本文の終わりと合いません。" } ] }
    ]
  },

  miss: [
    ["You must not come. を「来なくてもよい」と訳す", "must not は「来ないこと」が必要、つまり「来てはいけない」です。「来なくてもよい」は You don't have to come. です。", 2],
    ["「〜しなければならなかった」を must have＋過去分詞で書く", "must have＋過去分詞は「〜したに違いない」という推量です。昔の義務は had to とします。", 2],
    ["「〜したほうがいいですよ」と先生にすすめるつもりで You had better 〜 と言う", "had better には「しないと困ったことになる」という警告の気持ちが入ります。すすめるなら You should 〜 とします。", 3],
    ["should have＋過去分詞を「〜するべきだ」と訳す", "過去のことです。「〜するべきだったのに、しなかった」「〜すればよかった」と訳します。", 7],
    ["「昨日、終電に乗ることができた」を I could catch the last train yesterday. と書く", "昔のある 1 回に実際にできたことには、was able to や managed to を使います。", 1],
    ["「父は、昔は髪が長かった」を My father would have long hair. と書く", "昔の状態に would は使いません。My father used to have long hair. とします。", 4],
    ["must have been を「〜だった」、may be を「〜だ」と訳す", "話し手の判断が消えています。「〜だったに違いない」「〜かもしれない」と、文の終わりに出します。", 6],
    ["He suggested me to go. と書く", "suggest の後ろに「人＋to 〜」は置けません。「人が〜するように」は that の節で言い、He suggested that I go. か He suggested that I should go. です。", 8]
  ]
});
