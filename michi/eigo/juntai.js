/* 英語 準動詞。英文、設問、解説はすべて自作。事実と語法の確かめは review/michi-eigo-juntai.md */
MICHI.add({
  sub: "eigo", id: "juntai", name: "準動詞", course: "英文法", order: 50, need: ["bunkei", "jisei", "tai"],
  goal: "to do、doing、done のかたまりを見つけ、文の中での仕事と、その動作をするのがだれかを言えるようになる。",

  lesson: [
    { name: "動詞に別の仕事をさせる",
      body: [
        "「私はギターがほしい」は I want a guitar. です。では「私は歌いたい」はどう言うでしょうか。「歌うことがほしい」と考えて、a guitar の場所に「歌うこと」を入れます。",
        "ただし、I want sing. とは言えません。want も sing も文の動詞の形をしているからです。and などで並べるときを除いて、1 つの主語に付く文の動詞は 1 つです。",
        "そこで、2 つ目の動詞の形を変えて I want to sing. とします。to sing は「歌うこと」という意味で、名詞の仕事をしています。to の後ろには、s も ed も付かないもとの形を置きます。これを**原形**といい、「to＋原形」を **to 不定詞**といいます。",
        "動詞の形の変え方は 3 つあります。to write、writing、そして written です。written のような形を**過去分詞**といい、多くの動詞では過去形と同じ ed の形です。is writing や has written のように be 動詞や have と組になると文の動詞ですが、単独では文の動詞になれず、名詞、形容詞、副詞の仕事をします。この 3 つをまとめて**準動詞**といいます。この単元では to do、doing、done と書きます。",
        "仕事が変わっても、動詞の性質は残ります。to sing an old song on the stage（舞台で古い歌を歌うこと）のように、自分の目的語や修飾語を後ろに連れてきます。to から stage までが 1 つのかたまりです。",
        "「〜すること」のかたまりは、名詞の場所に入ります。She decided to sing.（歌うことに決めた）では目的語、My dream is to sing on the stage.（夢は舞台で歌うことだ）では補語です。主語にするときは、It is hard to sing this song.（この歌を歌うのは難しい）のように、It を先に置いて、中身の to sing this song を後ろに回すのがふつうです。",
        "「〜しないこと」は、to のすぐ前に not を置きます。I decided not to sing. は「歌わないことに決めた」です。",
        "how や what の後ろにも置けます。how to sing は「歌い方」、I don't know what to sing. は「何を歌えばよいかわからない」です。She showed me how to use the oven.（彼女は私に、オーブンの使い方を教えてくれた）のように、「人」の後ろにも置けます。" ],
      ex: { q: "文の動詞と「〜すること」のかたまりを見つけ、日本語にしなさい。 My sister wants to study the history of old bridges.",
        steps: [
          ["文の動詞は wants", "s が付いていて、主語 My sister に合っています。study は to の後ろの原形なので、文の動詞ではありません。"],
          ["to study the history (of old bridges)", "study の目的語が the history で、of のかたまりがそれを説明しています。to から bridges までが 1 つのかたまりです。"],
          ["wants の目的語になっている", "My sister wants a bike. の a bike と同じ場所にあるので、名詞の仕事です。"] ],
        a: "文の動詞は wants、かたまりは to study the history of old bridges。「姉（妹）は、古い橋の歴史を勉強したがっている」" },
      check: { type: "choice", q: "「私は、今夜は外出しないことに決めた」を表す英文はどれですか。", to: 0, opts: [
        { t: "I decided not to go out tonight.", ok: true, why: "「外出しないこと」は not to go out です。not を to のすぐ前に置きます。" },
        { t: "I did not decide to go out tonight.", why: "not が decide を打ち消しています。「外出することに決めなかった」という意味で、決めた中身が違います。" },
        { t: "I decided to not going out tonight.", why: "to の後ろは原形なので、going は置けません。" },
        { t: "I decided do not go out tonight.", why: "decided の後ろに do not go という文の動詞の形が続いています。「〜しないこと」という名詞の仕事をさせるには、not to go とします。" } ] } },

    { name: "to do で名詞や文を説明する",
      body: [
        "I want something to drink.（何か飲み物がほしい）の to drink は、直前の something を「飲むための」と説明しています。名詞を説明しているので、形容詞の仕事です。a letter to write（書かなければならない手紙）、a place to sit（座る場所）も同じです。",
        "前置詞が最後に残ることもあります。「座るいす」は a chair to sit on です。sit on a chair がもとの形なので、on が要ります。「話し相手」は、talk with a friend から a friend to talk with となります。place だけは、a place to sit と前置詞を付けない形がふつうです。",
        "I went to the library to borrow some books.（本を借りるために図書館へ行った）の to borrow は、行った目的を言っています。動詞 went を説明しているので、副詞の仕事です。目的だとはっきり示すときは、in order to borrow とします。",
        "副詞の仕事には、ほかの意味もあります。I was glad to see her.（彼女に会えてうれしかった）は気持ちの理由、He grew up to be a pilot.（大人になってパイロットになった）は結果です。",
        "too や enough と組になる形もあります。This tea is too hot to drink. は「このお茶は熱すぎて飲めない」で、not がなくても「できない」という意味になります。She is old enough to drive. は「運転できる年齢だ」です。enough は形容詞の後ろに置きます。",
        "3 つの仕事を見分ける手順です。**手順 1** to から始まるかたまりをかっこに入れて外す。**手順 2** 残りに目的語や補語などが足りなければ、名詞の仕事。**手順 3** 足りていれば、直前の名詞の説明（形容詞）か、動詞や形容詞、文全体の説明（副詞）かを意味で決める。It is hard to sing this song. のように、先頭の It が to do の代わりをしている文では、外して足りて見えても、to do は名詞の仕事です。" ],
      ex: { q: "to write a letter、to write の仕事を言い、日本語にしなさい。 (1) She hopes to write a letter. (2) She has a letter to write. (3) She sat down to write a letter.",
        steps: [
          ["(1) She hopes (to write a letter).", "外すと「何を望むのか」が足りません。hopes の目的語なので、名詞の仕事です。"],
          ["(2) She has a letter (to write).", "外しても She has a letter で文がそろいます。どんな手紙なのかを説明しているので、形容詞の仕事です。"],
          ["(3) She sat down (to write a letter).", "外しても文がそろい、直前に説明する名詞がありません。腰を下ろした目的を言っているので、副詞の仕事です。"] ],
        a: "(1) 名詞「彼女は手紙を書くことを望んでいる」　(2) 形容詞「彼女には書かなければならない手紙がある」　(3) 副詞「彼女は手紙を書くために腰を下ろした」" },
      check: { type: "choice", q: "to のかたまりが「〜するために」という目的を表している文はどれですか。", to: 1, opts: [
        { t: "He stopped at a shop to buy some milk.", ok: true, why: "外すと He stopped at a shop が残り、文がそろっています。店に寄った目的を足しているので、副詞の仕事です。" },
        { t: "He forgot to buy some milk on the way home.", why: "to のかたまりを外すと、何を忘れたのかが足りません。forgot の目的語なので、名詞の仕事です。" },
        { t: "He has a lot of books to read this month.", why: "to read は直前の books を「読むべき」と説明しています。形容詞の仕事です。" },
        { t: "He was happy to get a letter from his son.", why: "to get は、うれしかった理由を表しています。副詞の仕事ですが、目的ではありません。" } ] } },

    { name: "ing の形を名詞にする",
      body: [
        "Swimming is fun.（泳ぐのは楽しい）の Swimming は「泳ぐこと」という意味で、主語になっています。動詞に ing を付けて名詞の仕事をさせた形を**動名詞**といいます。",
        "He is swimming.（彼は泳いでいる）の swimming とは仕事が違います。こちらは is と組になって、「している最中」を表す文の動詞です。His hobby is swimming. では、趣味が泳いでいるわけではないので、「趣味は泳ぐことだ」という動名詞です。",
        "動名詞も、後ろに目的語や修飾語を連れてきます。Learning new words takes time.（新しい単語を覚えるのには時間がかかる）の主語は Learning new words です。かたまりを 1 つの事がらと数えるので、takes に s が付きます。words に合わせて take とはしません。",
        "前置詞の後ろは名詞の場所なので、動詞を置くときは doing にします。He is good at singing.（歌うのが上手だ）、Thank you for helping me.（手伝ってくれてありがとう）です。good at to sing とは言いません。",
        "to には 2 種類あります。want to sing の to は原形を連れてくる to、go to school の to は名詞を連れてくる前置詞です。I'm looking forward to seeing you.（会うのを楽しみにしています）の to は前置詞です。look forward to the party（パーティーを楽しみにする）と名詞を置けることで見分けます。",
        "be used to も同じです。She is used to getting up early. は「早起きに慣れている」です。よく似た She used to get up early. は「昔は早起きしていた」で、used to が can や will のように働き、後ろは原形です。",
        "「〜しないこと」は、ing のすぐ前に not を置きます。I'm sorry for not calling you. は「電話をしなくてごめんなさい」です。" ],
      ex: { q: "（　）の動詞を正しい形にして、日本語にしなさい。 (1) She is interested in ( paint ) old buildings. (2) We used to ( live ) near the sea. (3) We are used to ( live ) near the sea.",
        steps: [
          ["(1) in の後ろは painting", "in は前置詞です。後ろは名詞の場所なので、ing の形にします。"],
          ["(2) used to の後ろは live", "be 動詞がないので、「昔は〜していた」の used to です。後ろは原形です。"],
          ["(3) are used to の後ろは living", "be 動詞があるので、「〜に慣れている」です。この to は前置詞なので、ing の形にします。"] ],
        a: "(1) painting「彼女は古い建物を描くことに興味がある」　(2) live「私たちは昔、海の近くに住んでいた」　(3) living「私たちは海の近くに住むことに慣れている」" },
      check: { type: "word", q: "「彼は朝食を食べずに家を出た」 （　）に eat を正しい形にして、1 語で入れなさい。 He left home without (　) breakfast.", ans: ["eating"], to: 2,
        traps: [["eat", "without は前置詞です。後ろは名詞の場所なので、原形のままでは置けません。"], ["ate", "過去のことでも、文の動詞は left です。前置詞の後ろに過去形は置けません。"], ["to eat", "「1 語で」という条件に合いません。前置詞の後ろに to do を置くこともできません。"], ["eaten", "eaten は「食べられた」という過去分詞です。前置詞の後ろで「食べること」と言うには、ing の形にします。"]],
        after: "without は「〜なしで」という前置詞です。without eating breakfast で「朝食を食べることなしに」、つまり「食べずに」となります。" } },

    { name: "to do と doing を使い分ける",
      body: [
        "「〜することを」と言うとき、to do を取る動詞と doing を取る動詞があります。I hope to see you again.（また会いたい）と I enjoyed seeing you.（会えて楽しかった）です。",
        "to do は、これからすることと相性のよい形です。want、hope、decide（決める）、plan（計画する）、promise（約束する）、refuse（断る）などが取ります。どれも、言っている時点ではまだしていません。",
        "doing は、いましていること、もうしたことと相性のよい形です。enjoy、finish（終える）、practice（練習する）、keep（〜し続ける）、give up（やめる）などが取ります。avoid（避ける）、mind（いやだと思う）、put off（延期する）、suggest（提案する）も doing です。この考え方で全部は決まらないので、迷ったら辞書の例文で確かめます。",
        "start、begin、like、love、hate などは、どちらもほぼ同じ意味で使えます。「雨が降り始めた」は It started to rain. とも It started raining. とも言います。",
        "形で意味が変わる動詞もあります。remember to lock the door は「忘れずにかぎをかける」で、かけるのはこれからです。remember locking the door は「かぎをかけたのを覚えている」で、もうかけています。forget to lock は「かけ忘れる」、forget locking は「かけたことを忘れる」です。",
        "stop talking は「話すのをやめる」です。stop to talk は「話すために立ち止まる（していることを中断する）」で、to talk は目的を表す副詞の仕事です。",
        "try to open the window は「窓を開けようとする」、try opening the window は「試しに窓を開けてみる」です。" ],
      ex: { q: "turn を正しい形にしなさい。 (1) Please remember ( turn ) off the lights when you leave. (2) I remember ( turn ) off the lights, but they are on now.",
        steps: [
          ["(1) to turn", "「帰るときに、忘れずに消してください」と頼んでいます。消すのはこれからなので、to do です。"],
          ["(2) turning", "「消したのを覚えている。でも今はついている」という文です。消したのは前のことなので、doing です。"] ],
        a: "(1) to turn「帰るときに、忘れずに明かりを消してください」　(2) turning「明かりを消したのを覚えているが、今はついている」" },
      check: { type: "choice", q: "The two girls stopped to listen to the music. の意味はどれですか。", to: 3, opts: [
        { t: "2 人の女の子は、その音楽を聴くために立ち止まった。", ok: true, why: "to listen は、立ち止まった目的です。この後で音楽を聴きます。" },
        { t: "2 人の女の子は、その音楽を聴くのをやめた。", why: "「聴くのをやめる」は stopped listening です。やめる動作は、もうしていることなので doing になります。" },
        { t: "2 人の女の子は、その音楽が聞こえないように止めた。", why: "stopped のすぐ後ろに the music がないので、「音楽を止めた」とは読めません。to listen は「聴くために」です。" } ] } },

    { name: "名詞を説明する doing と done",
      body: [
        "The man is sitting by the door. は「男の人がドアのそばに座っている」という文です。is を外した the man sitting by the door は、「ドアのそばに座っている男の人」という名詞のかたまりです。sitting が、直前の man を説明する形容詞の仕事をしています。",
        "「〜される」側の名詞を説明するときは、過去分詞を使います。前の単元で習った受け身の文 This bridge was built in 1920.（この橋は 1920 年に造られた）から was を外した the bridge built in 1920 は、「1920 年に造られた橋」です。",
        "名詞を説明する ing の形は、**現在分詞**といいます。現在分詞と過去分詞をまとめて**分詞**といいます。名前に「現在」「過去」とありますが、分かれ目は時ではありません。「する」側なら現在分詞、「される」側なら過去分詞です。",
        "選ぶときは、説明される名詞を主語にして短い文を作ります。「女の人がピアノを弾く」なら the woman playing the piano、「手紙が書かれる」なら a letter written in English です。日本語の「〜している」だけで決めると間違えます。「割れている窓」は、窓が割られたので a broken window です。",
        "1 語だけなら名詞の前、語句が続くなら名詞の後ろに置きます。a sleeping baby と a baby sleeping on the sofa、a broken window と a window broken by the storm です。",
        "目的語を取らない動詞の過去分詞には、「〜し終わった」という意味で名詞を説明するものがあります。fallen leaves は「（もう地面に）落ちた葉」、falling leaves は「落ちている途中の葉」です。",
        "気持ちを表す動詞は、向きに注意します。surprise は「驚かせる」、excite は「わくわくさせる」、bore は「退屈させる」という他動詞です。人を驚かせるニュースは surprising news、驚かされた人は a surprised man です。「私は退屈だ」は I'm bored. で、I'm boring. は「私は人を退屈させる人間だ」になります。",
        "長い文では、名詞の後ろの過去分詞を文の動詞と取り違えないようにします。The letters sent from the island arrived today. の sent は、過去形にも見えます。しかし、後ろに arrived があるので、文の動詞は arrived です。「島から送られた手紙が、今日届いた」という文です。" ],
      ex: { q: "（　）の動詞を正しい形にして、日本語にしなさい。 (1) The people ( wait ) for the bus looked cold. (2) The shop sells bags ( make ) from old sails.",
        steps: [
          ["(1) The people と wait：人々が待つ", "説明される名詞が「する」側です。現在分詞 waiting にします。文の動詞は looked です。"],
          ["(2) bags と make：かばんが作られる", "かばんは、何かを作る側ではありません。「される」側なので、過去分詞 made にします。"] ],
        a: "(1) waiting「バスを待っている人々は寒そうだった」　(2) made「その店は、古い帆から作られたかばんを売っている」" },
      check: { type: "choice", q: "「私は、英語で書かれた手紙を受け取った」 （　）に入る語はどれですか。 I got a letter (　) in English.", to: 4, opts: [
        { t: "written", ok: true, why: "「手紙が書かれる」という関係です。名詞が「される」側なので、過去分詞にします。" },
        { t: "writing", why: "「手紙が何かを書いている」という関係になります。手紙は書かれる側です。" },
        { t: "wrote", why: "wrote は過去形なので、文の動詞です。この文にはもう got という動詞があります。" },
        { t: "to write", why: "「これから書く手紙」という意味になります。受け取った手紙は、もう書かれています。" } ] } },

    { name: "文に説明を足す doing と done",
      body: [
        "Walking in the park, I met an old friend.（公園を歩いていて、昔の友人に会った）の Walking in the park は、主語でも、名詞の説明でもありません。どんなときに会ったのかを文に足しています。分詞が副詞の仕事をするこの形を**分詞構文**といいます。",
        "When I was walking in the park, I met an old friend. と比べると、仕組みがわかります。つなぐ語の When と、後ろと同じ主語 I がなくなり、動詞が Walking になっています。",
        "意味は、前後の内容から決めます。「〜しながら」は Listening to the radio, he cooked dinner.、「〜なので」は Feeling tired, I went to bed early.、「そして〜」は The train left at noon, arriving in Tokyo at three. です。日本語の「〜て」に近い、ゆるいつなぎ方です。",
        "「〜される」側なら、過去分詞で始めます。Written in easy English, the book is popular with children.（やさしい英語で書かれていて、その本は子どもに人気がある）です。「〜しない」は、分詞の前に not を置きます。Not feeling well, she stayed home.（気分がよくなかったので、彼女は家にいた）です。",
        "隠れている主語は、文の本体の主語と同じです。Walking in the park, a dog ran up to me. と書くと、公園を歩いていたのは犬だという文になります。「私が歩いていると、犬が駆け寄ってきた」は、When I was walking in the park, a dog ran up to me. とします。",
        "with を使って、同時の様子を足す形もあります。He listened with his eyes closed.（目を閉じて聴いた）は、目が「閉じられる」側なので closed です。She ran with her dog following her.（犬を後ろに従えて走った）は、犬が「ついてくる」側なので following です。" ],
      ex: { q: "隠れている主語を言い、日本語にしなさい。 Seen from the hill, the lake looks like a heart.",
        steps: [
          ["文の本体は the lake looks like a heart", "コンマの後ろに、主語と動詞がそろっています。"],
          ["Seen の隠れた主語は the lake", "本体の主語と同じです。湖は「見られる」側なので、過去分詞になっています。"],
          ["「丘から見られると」→「丘から見ると」", "日本語では、受け身のまま訳すと固くなります。つなぎ方は「〜と」が合います。"] ],
        a: "隠れている主語は the lake。「丘から見ると、その湖はハートの形に見える」" },
      check: { type: "choice", q: "「何と言えばよいかわからなかったので、彼は黙っていた」 （　）に入る語句はどれですか。 (　) what to say, he kept quiet.", to: 5, opts: [
        { t: "Not knowing", ok: true, why: "「彼が知る」という関係なので knowing、それを打ち消す not は分詞の前に置きます。" },
        { t: "Knowing not", why: "not の場所が逆です。分詞や to do を打ち消す not は、その前に置きます。" },
        { t: "Not known", why: "known だと「彼が知られていない」という関係になります。彼は「知る」側です。" },
        { t: "He did not know", why: "コンマの前と後ろが、どちらも主語と動詞のある文になります。つなぐ語がないので、1 つの文にできません。" } ] } },

    { name: "だれがするのか",
      body: [
        "I want to sing. で歌うのは「私」です。to do や doing の動作をする人を**意味上の主語**といいます。何も書いていないときは、ふつう、文の主語と同じか、It is fun to sing.（歌うのは楽しい）のように「だれでも」です。",
        "別の人がするときは、その人を to do の前に置きます。I want him to sing. は「彼に歌ってほしい」で、歌うのは彼です。ask（頼む）、tell（言う）、allow（許す）、expect（期待する）なども、「人＋to do」の形を取ります。The teacher asked us to wait. は「先生は私たちに、待つように頼んだ」です。",
        "「〜しないように言う」は、to の前に not を置きます。He told me not to touch the wall. は「彼は私に、壁に触らないように言った」です。",
        "hope と suggest は「人＋to do」の形を取りません。「彼に来てほしい」は、I hope him to come. とせず、I want him to come. か I hope he will come. とします。",
        "It is … to do の文では、for で人を示します。It is hard for me to get up early. は「私には早起きが難しい」です。",
        "kind（親切な）、careless（不注意な）のように、したことからその人の性質を言う語のときは、of を使います。It was kind of you to help me. は「手伝ってくれて、あなたは親切だった」です。You were kind. と言い直せるなら of、と見分けます。",
        "doing の前にも人を置けます。Do you mind my opening the window? は「私が窓を開けてもかまいませんか」です。会話では me opening とも言います。my がなければ、窓を開けるのは相手です。" ],
      ex: { q: "コンピューターを使うのはだれですか。文も日本語にしなさい。 (1) She asked to use the computer. (2) She asked me to use the computer.",
        steps: [
          ["(1) asked のすぐ後ろが to use", "間に人がいません。使うのは、文の主語の She です。「使わせてほしいと頼んだ」となります。"],
          ["(2) asked と to use の間に me がある", "使うのは me です。「使うように頼んだ」となります。"] ],
        a: "(1) 彼女。「彼女は、そのコンピューターを使わせてほしいと頼んだ」　(2) 私。「彼女は私に、そのコンピューターを使うように頼んだ」" },
      check: { type: "choice", q: "「私に道を教えてくれるなんて、彼は親切だった」 （　）に入る語はどれですか。 It was kind (　) him to show me the way.", to: 6, opts: [
        { t: "of", ok: true, why: "He was kind. と言い直せます。人の性質を言っているので of です。" },
        { t: "for", why: "It is hard for me to … の形につられています。kind は彼の性質なので、for は使いません。" },
        { t: "to", why: "He was kind to me. なら「私に親切だった」です。ここの him は、親切にされた人でなく、道を教えた人です。" } ] } },

    { name: "させる、するのを見る",
      body: [
        "The movie made me cry.（その映画を見て、私は泣いた）では、made の後ろに me と cry が並んでいます。「私が泣く」という関係で、S V O C の形です。C に入った、to の付かない原形を**原形不定詞**といいます。",
        "make、let、have は、「〜させる」という意味でこの形を取ります。**使役動詞**といいます。make は「（相手の気持ちに関係なく）させる」、let は「（したいように）させておく」、have は「（頼んで、または仕事として）してもらう」です。My parents made me clean my room.（掃除をさせた）、My parents let me stay up late.（夜ふかしをさせてくれた）、I had the doctor look at my knee.（ひざを診てもらった）です。",
        "get も「してもらう」ですが、to が要ります。I got my brother to help me.（兄に手伝ってもらった）です。help は、help me carry the box と help me to carry the box のどちらも使えます。",
        "O が「される」側なら、C は過去分詞です。I had my bike repaired. は「自転車を修理してもらった」です。my bike と repaired の間に、「自転車が修理される」という関係があります。困ったことにも使い、I had my bike stolen. は「自転車を盗まれた」です。",
        "see、watch、hear、feel のような**知覚動詞**も、この形を取ります。I saw a cat climb the tree. は「猫が木に登るのを（登り終えるまで）見た」、I saw a cat climbing the tree. は「登っている途中を見た」です。I heard my name called. は「自分の名前が呼ばれるのを聞いた」です。",
        "C の形は、O との関係で決まります。「O が〜する」なら原形、「O が〜している」なら doing、「O が〜される」なら done です。keep と leave は原形を取りません。He kept me waiting.（私を待たせておいた）、She left the door locked.（かぎをかけたままにした）となります。",
        "受け身にすると、消えていた to が出てきます。My parents made me clean my room. を「私」から言うと、I was made to clean my room. です。see や hear も同じです。let は受け身にせず、I was allowed to stay up late. と言います。" ],
      ex: { q: "「私は昨日、髪を切ってもらった」を英語にしなさい。",
        steps: [
          ["I had", "人に頼んでしてもらうので、have を使います。昨日のことなので had です。"],
          ["my hair", "髪を O の場所に置きます。"],
          ["cut", "「髪が切られる」という関係なので、過去分詞にします。cut は、原形も過去形も過去分詞も同じ形です。"],
          ["yesterday.", "I cut my hair yesterday. と書くと、自分で切ったことになります。"] ],
        a: "I had my hair cut yesterday." },
      check: { type: "choice", q: "「店長は私たちに、店の前を掃除させた」 （　）に入る語句はどれですか。 The manager made us (　) the street in front of the shop.", to: 7, opts: [
        { t: "clean", ok: true, why: "「私たちが掃除する」という関係です。make は、O の後ろに to のない原形を取ります。" },
        { t: "to clean", why: "to が付くのは、We were made to clean … という受け身のときです。get を使う got us to clean … も to が要ります。" },
        { t: "cleaned", why: "過去分詞だと「私たちが掃除される」という関係になります。掃除されるのは通りです。" },
        { t: "cleaning", why: "make は、「〜させる」の意味で O の後ろに ing の形を取りません。" } ] } },

    { name: "時のずれと、決まった言い方",
      body: [
        "He seems to be ill. は「彼は（今）病気のようだ」です。「（前に）病気だったようだ」と言うには、He seems to have been ill. とします。to の後ろを「have＋過去分詞」にすると、文の動詞より前のことを表します。",
        "ing の形では「having＋過去分詞」です。She is proud of having won the race.（彼女は、競走に勝ったことを誇りにしている）、Having finished his homework, he went out.（宿題を終えてから、彼は出かけた）となります。",
        "remember locking the door（かぎをかけたのを覚えている）のように、前のことだと意味からわかるときは、ふつうの ing の形で足ります。",
        "「〜される」側になるときは、「be＋過去分詞」を to や ing の形にします。Nobody wants to be laughed at.（笑われたい人はいない）、He hates being treated like a child.（彼は子ども扱いされるのをいやがる）です。The car needs washing.（その車は洗う必要がある）のように、need の後ろの ing は、それだけで「される」の意味になります。",
        "ing の形を使う、決まった言い方です。can't help laughing（笑わずにはいられない）、It is no use crying.（泣いてもむだだ）、feel like eating（食べたい気がする）、be worth reading（読む価値がある）、be busy packing（荷造りで忙しい）。",
        "文全体に付ける、決まった言い方もあります。to tell the truth（実を言うと）、to be honest（正直に言うと）、needless to say（言うまでもなく）、judging from the sky（空の様子から判断すると）、generally speaking（一般に言うと）。これらは、隠れた主語が文の本体の主語と違っていてもかまいません。" ],
      ex: { q: "日本語にしなさい。 The old bridge seems to have been built by two brothers.",
        steps: [
          ["seems は「〜らしい」", "そう思われるのは、今のことです。"],
          ["to have been built", "「have＋過去分詞」なので、seems より前のことです。been built は「造られた」という受け身です。"],
          ["by two brothers", "造った人を表しています。"] ],
        a: "「その古い橋は、2 人の兄弟によって造られたらしい」" },
      check: { type: "word", q: "「彼は昨夜、よく眠れなかったようだ」 （　）に入る 1 語を書きなさい。 He doesn't seem to (　) slept well last night.", ans: ["have"], to: 8,
        traps: [["had", "to の後ろは、過去のことでも原形です。had にはしません。"], ["has", "主語が He でも、to の後ろは原形です。s の付く形にはしません。"], ["be", "彼は「〜される」側ではないので、be slept とは言いません。「眠った」という前のことを表すには、別の語を使います。"], ["having", "to の後ろに置くのは原形です。having は、前置詞の後ろや分詞構文で使います。"]],
        after: "ようだと思うのは今、眠れなかったのは昨夜です。文の動詞より前のことなので、to have slept とします。" } }
  ],

  points: [
    ["1 つの主語に、文の動詞は 1 つ。残りの動詞は to do、doing、done に変える。", "文を書くときも読むときも、はじめに使います。and などで動詞を並べるときと、when や because などで文をつなぐときは別です。"],
    ["to do のかたまりを外してみる。目的語や補語が足りなければ「〜すること」、足りていれば名詞か文の説明。", "to do を訳すときに使います。It is … to do の to do は、It の中身なので名詞の仕事です。too … to と enough to は、組で意味を取ります。"],
    ["前置詞の後ろは doing。to の後ろに名詞を置けるなら、その to は前置詞。", "look forward to doing、be used to doing で使います。used to do（昔は〜した）の後ろは原形です。"],
    ["これからすることは to do、していること・もうしたことは doing。", "remember、forget、stop や、want と enjoy の違いに使います。avoid や suggest のように、この考え方では決めにくい動詞もあります。"],
    ["名詞が「する」側なら doing、「される」側なら done。", "名詞の説明にも、分詞構文にも、have O done にも使います。「時」や日本語の「〜している」では決めません。"],
    ["書いていない主語は、ふつう文の主語と同じ。違うなら、その人を前に置く。", "want him to do、for me to do、kind of you to do、my doing で使います。judging from などの決まった言い方は別です。"],
    ["make、let、have、see、hear の後ろは、O＋原形。O が「される」側なら O＋done。", "人にさせるとき、人がするのを見聞きするときに使います。get O to do には to が要ります。受け身の be made to do にも to が要ります。"],
    ["文の動詞より前のことは、to have done、having done。", "seem や分詞構文で、時のずれを示すときに使います。remember doing のように、意味から前のことだとわかるときは要りません。"]
  ],

  basic: [
    { type: "order", q: "「私はこの夏、泳ぎ方を習うことに決めた」という英文になるように並べなさい。大文字の語が先頭、ピリオドの付いた語句が最後です。", to: 0,
      items: ["I", "decided", "to learn", "how to", "swim", "this summer."],
      why: "I decided to learn how to swim this summer. 決めたことは「習うこと」なので、decided の後ろは to learn です。習うのは「泳ぎ方」なので、how to swim を続けます。how to の後ろは原形です。" },
    { type: "word", q: "「彼女は絵をかくのが上手だ」 （　）に draw を正しい形にして、1 語で入れなさい。 She is good at (　) pictures.", ans: ["drawing"], to: 2,
      traps: [["draw", "at は前置詞です。後ろに動詞を置くときは、ing の形にします。"], ["draws", "文の動詞は is です。at の後ろに、もう 1 つ文の動詞は置けません。"], ["to draw", "前置詞の後ろに to do は置けません。"], ["drawn", "drawn は「かかれた」という過去分詞です。ここで要るのは「かくこと」です。"]],
      after: "前置詞 at の後ろなので、動名詞 drawing にします。drawing pictures で「絵をかくこと」です。" },
    { type: "choice", q: "I have a lot of work to do. の to do と同じ仕事をしているものはどれですか。", to: 1, opts: [
      { t: "She has two little brothers to look after.", ok: true, why: "to look after が、直前の brothers を「世話をしなければならない」と説明しています。work を説明する to do と同じ、形容詞の仕事です。" },
      { t: "She hopes to look after small children at a hospital.", why: "hopes の目的語になっています。「世話をすること」という名詞の仕事です。" },
      { t: "She went home early to look after her brother.", why: "早く帰った目的を表しています。副詞の仕事です。" },
      { t: "She was surprised to see her brother at the station.", why: "驚いた理由を表しています。副詞の仕事です。" } ] },
    { type: "order", q: "「子どもがこの川で泳ぐのは危ない」という英文になるように並べなさい。大文字の語が先頭、ピリオドの付いた語句が最後です。", to: 6,
      items: ["It", "is dangerous", "for", "children to swim", "in this river."],
      why: "It is dangerous for children to swim in this river. It を先に置き、中身の「泳ぐこと」を後ろに回します。泳ぐ人は、for を付けて to do の前に置きます。" },
    { type: "choice", q: "「私はちょうどその本を読み終えたところだ」 （　）に入る語句はどれですか。 I have just finished (　) the book.", to: 3, opts: [
      { t: "reading", ok: true, why: "finish は doing を取る動詞です。終えるのは、それまでしていたことです。" },
      { t: "to read", why: "want や decide と同じ形にしています。finish は to do を目的語に取りません。" },
      { t: "read", why: "have finished が文の動詞です。その後ろに、形を変えない動詞は置けません。" },
      { t: "to reading", why: "finish はすぐ後ろに目的語を取ります。前置詞の to は要りません。" } ] },
    { type: "choice", q: "「出かける前に、忘れずに窓を閉めてください」 （　）に入る語句はどれですか。 Please remember (　) the windows before you go out.", to: 3, opts: [
      { t: "to close", ok: true, why: "閉めるのは、これからです。remember to do で「忘れずに〜する」となります。" },
      { t: "closing", why: "remember doing は「〜したのを覚えている」です。まだ閉めていないので合いません。" },
      { t: "close", why: "remember と close という 2 つの動詞が、そのまま並んでいます。後ろの動詞は形を変えます。" },
      { t: "to closing", why: "この to は、原形を連れてくる to です。後ろを ing の形にはしません。" } ] },
    { type: "word", q: "「これは、100 年前に撮られた写真だ」 （　）に take を正しい形にして、1 語で入れなさい。 This is a photo (　) a hundred years ago.", ans: ["taken"], to: 4,
      traps: [["taking", "「写真が撮る」という関係になります。写真は撮られる側です。"], ["took", "took は過去形で、文の動詞の形です。文の動詞には、もう is があります。"], ["take", "文の動詞 is があるので、take の形を変えて photo の説明にします。"], ["taked", "take は不規則に変わります。take、took、taken です。"]],
      after: "「写真が撮られる」という関係なので、過去分詞 taken です。taken a hundred years ago が、a photo を後ろから説明しています。" },
    { type: "choice", q: "「その映画は退屈だったので、私たちは早く出た」 （　）に入る語句はどれですか。 The movie was (　), so we left early.", to: 4, opts: [
      { t: "boring", ok: true, why: "bore は「退屈させる」です。映画は人を退屈させる側なので、ing の形にします。" },
      { t: "bored", why: "bored は「退屈させられた」、つまり人が「退屈している」という意味です。We were bored. なら正しい文です。" },
      { t: "bore", why: "was の後ろに、もう 1 つ文の動詞は置けません。" },
      { t: "to bore", why: "「映画はこれから退屈させることになっていた」という意味になり、早く出た理由として合いません。" } ] },
    { type: "order", q: "「母は私に、その鍋に触らないように言った」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 6,
      items: ["My mother", "told", "me", "not", "to touch", "the pot."],
      why: "My mother told me not to touch the pot. 「人に〜するように言う」は tell 人 to do です。「触らないように」なので、not を to のすぐ前に置きます。" },
    { type: "choice", q: "「彼は、大勢の前で話すことに慣れている」を表す英文はどれですか。", to: 2, opts: [
      { t: "He is used to speaking in front of a lot of people.", ok: true, why: "「〜に慣れている」は be used to です。この to は前置詞なので、後ろは speaking です。" },
      { t: "He used to speak in front of a lot of people.", why: "be 動詞のない used to do は「昔は〜していた」です。「昔は大勢の前で話していた」という意味になります。" },
      { t: "He is used to speak in front of a lot of people.", why: "to の後ろを原形にしています。「慣れている」の to は前置詞なので、原形は置けません。" },
      { t: "He was used to speaking in front of a lot of people.", why: "形は正しいのですが、was なので「慣れていた」という過去のことになります。" } ] },
    { type: "choice", q: "（　）に入れて正しい文になるものはどれですか。 Seen from the top of the hill, (　)", to: 5, opts: [
      { t: "the houses looked very small.", ok: true, why: "Seen の隠れた主語は、文の本体の主語です。丘の上から「見られる」のは家なので、the houses が主語なら合います。" },
      { t: "we were able to see many small houses.", why: "主語が we なので、「私たちが丘の上から見られて」という文になります。見るのが we なら、Looking down from the top of the hill と始めます。" },
      { t: "my sister took a photo of the small houses.", why: "主語が my sister なので、「丘の上から見られた姉」が写真を撮ったことになります。見られているのは家です。" } ] },
    { type: "choice", q: "「私は、隣の部屋で電話が鳴っているのを聞いた」 （　）に入る語句はどれですか。 I heard a phone (　) in the next room.", to: 7, opts: [
      { t: "ringing", ok: true, why: "「電話が鳴っている」という関係です。hear＋O の後ろに doing を置きます。" },
      { t: "to ring", why: "hear は、O の後ろに to do を取りません。to が付くのは、A phone was heard to ring. という受け身のときです。" },
      { t: "rung", why: "過去分詞は「O が〜される」という関係のときです。ここの ring は「鳴る」という自動詞なので、「電話が鳴る」という関係になります。" } ] },
    { type: "word", q: "「旅行の前に、時計を修理してもらう必要がある」 （　）に repair を正しい形にして、1 語で入れなさい。 I need to have my watch (　) before the trip.", ans: ["repaired"], to: 7,
      traps: [["repair", "原形だと「時計が修理する」という関係になります。時計は修理される側です。"], ["repairing", "「時計が修理している」という関係になります。時計は修理される側です。"], ["to repair", "have は、O の後ろに to do を取って「してもらう」とは言いません。それに、時計は修理される側です。"]],
      after: "「時計が修理される」という関係なので、過去分詞にします。have my watch repaired で「時計を修理してもらう」です。" },
    { type: "order", q: "「その寺は、500 年前に建てられたらしい」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 8,
      items: ["The temple", "seems", "to", "have", "been built", "500 years ago."],
      why: "The temple seems to have been built 500 years ago. そう思われるのは今、建てられたのは 500 年前です。文の動詞より前のことなので、to have been built とします。" }
  ],

  kyote: [
    { id: "ishigama", title: "靴の形のパン", min: 11,
      lead: [
        "You are going to give a short talk in your English class about staying abroad. You are reading a story on the blog of Mina, a high school student from Japan who is staying with a family in a small village in England.",
        "**A Loaf like a Shoe**",
        "Behind the church in Hill End, there is a stone oven. For nearly two hundred years, people in the village had their bread baked there. Then nobody used it for a long time, but last year some villagers began to light the fire again. Now, on the first Sunday of every month, everyone is welcome to bring some dough, the soft mix of flour and water that becomes bread.",
        "Last Sunday was my first Stone Oven Day. I walked there with my host mother, Joan. Not wanting my dough to get cold, I held the bowl in both arms all the way. When we got there, Tom, the baker, had already taken the fire out of the oven, so I asked him to put my dough in right away. “Do you want to eat a black stone?” he said, laughing. “The oven is still hot enough to burn it.” Instead, he let me look inside. Standing two meters away, I could feel my face getting hot.",
        "While we were waiting, Joan cut a star in the top of her dough. “All the loaves of bread look alike when they come out,” she said. “Remember to cut your own mark.” I said yes and went on taking pictures of the oven.",
        "Later, thirty brown loaves were put on a long table. Joan soon found her star. I looked for my mark, but there was none to find. I had been too busy with my camera to cut one.",
        "An old man saw me standing there, not knowing what to do. “I lost my mother's bread once,” he told me. “I was ten, and she sent me here to get it. On the way, I stopped to play football, and when I arrived, only one loaf was left. It had another family's mark on it, but I took it home. I still remember eating it that night. It was better than my mother's! I never told her.”",
        "Just then, I heard Joan laughing. She was holding a loaf shaped like a shoe. “Nobody else could make one like this,” she said, and I couldn't help laughing, too. We cut it and asked the old man to join us. “So, is it better than your mother's?” I asked. He closed his eyes and thought for a long time. “Give me another piece,” he said, “and I'll tell you.”" ],
      qs: [
        { type: "choice", q: "Why did Tom not put Mina's dough into the oven right away?", to: 1, opts: [
          { t: "The oven was still too hot for it.", ok: true, why: "still hot enough to burn it は「まだ、それを焦がすほど熱い」です。すぐに入れると、黒い石のようになってしまいます。" },
          { t: "The oven was not hot enough to bake it.", why: "enough to だけを見て、向きを逆に取っています。石窯は熱すぎました。" },
          { t: "He had to take the fire out of the oven first.", why: "had already taken the fire out of the oven とあります。火は、2 人が着く前にもう出してありました。" },
          { t: "He wanted Mina to take pictures of the oven first.", why: "Tom がしてくれたのは、中を見せることです。写真は、Mina が自分から撮っていました。" } ] },
        { type: "choice", q: "What was Mina's problem when the bread was put on the table?", to: 1, opts: [
          { t: "She had not cut a mark in her dough.", ok: true, why: "too busy with my camera to cut one は「写真に忙しすぎて、印を付けられなかった」です。one は a mark を指します。not がなくても「しなかった」という意味になります。" },
          { t: "She had forgotten which mark she had cut in her dough.", why: "印を付けたのに忘れた、と読んでいます。there was none to find（見つけるはずの印が 1 つもなかった）なので、付けていません。" },
          { t: "Her dough had the same mark as Joan's.", why: "star を付けたのは Joan だけです。Joan はすぐに自分の星を見つけています。" },
          { t: "Her bread was burned because the oven was too hot.", why: "burn が出てくるのは、すぐに入れたらどうなるかという Tom の話です。パンは、石窯が冷めるのを待ってから焼きました。" } ] },
        { type: "choice", q: "What did the old man do when he was ten?", to: 3, opts: [
          { t: "He ate bread that was made by another family.", ok: true, why: "another family's mark の付いたパンを持ち帰り、remember eating it（食べたのを覚えている）と言っています。remember doing は、もうしたことを覚えているという意味です。" },
          { t: "He stopped playing football to get the bread on time.", why: "stopped to play は「サッカーをするために寄り道した」です。やめたのなら stopped playing となります。着いたときには、1 つしか残っていませんでした。" },
          { t: "He remembered to take home the bread his mother made.", why: "remember to do は「忘れずに〜する」です。本文は remember eating で、持ち帰ったのも、よその家のパンでした。" },
          { t: "He told his mother that her bread was not the best.", why: "I never told her とあります。母には話していません。" } ] },
        { type: "choice", q: "Choose four of the five events and put them in the order they happened.\n① Joan cut a star in her dough.\n② Joan found Mina's bread.\n③ Mina cut a mark in her dough.\n④ Mina looked inside the oven.\n⑤ The old man took home the last loaf.", to: 5, opts: [
          { t: "⑤ → ④ → ① → ②", ok: true, why: "⑤ は、老人が 10 歳のときの出来事なので、いちばん前です。その後は、石窯の中を見る、Joan が印を付ける、靴の形のパンが見つかる、と進みます。③ は起きていません。" },
          { t: "④ → ① → ⑤ → ②", why: "話に書かれた順に並べています。老人の話は後のほうに出てきますが、I was ten とあり、何十年も前の出来事です。" },
          { t: "⑤ → ① → ④ → ②", why: "① と ④ が逆です。Joan が印を付けたのは While we were waiting、つまり Tom に中を見せてもらった後です。" },
          { t: "④ → ① → ③ → ②", why: "③ は起きていません。印を付けるように言われましたが、too busy … to cut one とあります。" } ] },
        { type: "choice", q: "Which sentence is the best ending for your talk?", to: 6, opts: [
          { t: "A small mistake can start a conversation that we never forget.", ok: true, why: "印を付け忘れて立っていたので、老人が昔の失敗を話してくれました。最後は asked the old man to join us と、パンをいっしょに食べています。話の全体に合います。" },
          { t: "We should not laugh at the mistakes that other people make.", why: "Joan の笑いは、Mina をせめるものではありません。Mina も couldn't help laughing と、いっしょに笑っています。" },
          { t: "Bread is always best when it is made by our own mothers.", why: "老人の話と逆です。よその家のパンのほうが、母のパンよりおいしかったと言っています。" },
          { t: "Taking pictures is the best way to remember a trip.", why: "写真に夢中になったことは、印を付け忘れた原因です。写真をすすめる話ではありません。" } ] }
      ] },

    { id: "mado", title: "手伝いをたのむ鳥", min: 11,
      lead: [
        "You are going to give a talk in your science class about animals that work with people. You are reading an article in a magazine and making slides for your talk.",
        "**A Bird That Asks for Help**",
        "[1] In the woods of northern Mozambique, a country in Africa, some people look for wild honey with a partner. It is a small brown bird called the honeyguide. The bird likes to eat wax, the soft material that bees use to build their nests, and it is very good at finding nests. However, many of them are hidden inside tall trees and guarded by angry bees. To get the wax from such a nest, the bird needs someone to open it.",
        "[2] Wanting to be noticed, the bird comes close to people and makes a special sound. Then it flies from tree to tree toward a nest, with the people following it. When they find the nest, the people use smoke to keep the bees quiet, and then they open it. They carry the honey home, leaving the wax for the bird.",
        "[3] The people can call the bird, too. The honey hunters there use a special call, “brrr-hm,” learned from their fathers. Does the bird understand it? To find out, scientists walked through the woods with hunters many times, playing one of three sounds: the hunters' call, other words spoken by people, or the song of a different bird. With the other two sounds, a honeyguide came and led them about 33 percent of the time. With the hunters' call, the number was about 66 percent. The bird seems to know that people making this call are ready to look for honey.",
        "[4] Honeyguides are wild birds, and nobody trains them to do this. People wrote about them as early as the 1500s, but the partnership seems to have begun long before that. It is not the same everywhere, however. Some hunters in Tanzania burn or hide the wax. They want the bird to stay hungry and look for another nest with them. In other parts of Africa, many people have stopped looking for wild honey because sugar is easier to get. If nobody follows the birds, they may stop coming to lead people." ],
      table: { cap: "Your slides（作りかけのスライド）", head: ["Slide", "Notes"],
        rows: [["1 Why the bird needs people", "The bird [1]."], ["2 Who does what", "The bird's job: [2]"], ["3 The experiment", "[3]"], ["4 Different places", "Some hunters in Tanzania hide the wax [4]."], ["5 What I learned", "(four sentences)"]] },
      qs: [
        { type: "choice", q: "Choose the best words for [1].", to: 1, opts: [
          { t: "can find nests but cannot easily get the wax in them", ok: true, why: "good at finding nests と、needs someone to open it を合わせます。to open の動作をするのは、鳥でなく someone（人）です。" },
          { t: "can open nests but is not good at finding them", why: "できることと、できないことが逆です。見つけるのは鳥、開けるのは人です。" },
          { t: "wants to eat honey but does not like the wax", why: "鳥が食べるのは wax（ハチが巣を作る材料）です。はちみつは、人が家に持ち帰ります。" },
          { t: "wants to build its nest inside a tall tree guarded by bees", why: "木の中に隠れ、ハチに守られているのは、ハチの巣です。鳥が自分の巣を作る話ではありません。" } ] },
        { type: "choice", q: "Choose the best words for [2].", to: 5, opts: [
          { t: "making a sound to be noticed", ok: true, why: "Wanting to be noticed の隠れた主語は、本体の主語の the bird です。「気づいてもらいたくて」、特別な声を出します。" },
          { t: "following its partner from tree to tree", why: "with the people following it は「人々がその後を追って」です。追うのは人で、鳥は先を飛びます。" },
          { t: "using smoke to keep the bees quiet", why: "use smoke の主語は the people です。keep the bees quiet は「ハチをおとなしくさせておく」です。" },
          { t: "leaving the wax for its partner", why: "leaving の隠れた主語は They、つまり人々です。鳥は、残してもらう側です。" } ] },
        { type: "choice", q: "Choose the best sentence for [3].", to: 8, opts: [
          { t: "With the hunters' call, people were about twice as likely to be led by a bird.", ok: true, why: "約 33 % が約 66 % になったので、およそ 2 倍です。to be led は「案内される」という受け身で、案内するのは鳥です。" },
          { t: "The birds led people only when they heard the hunters' call.", why: "ほかの 2 つの音でも、約 33 % は案内しています。only は言いすぎです。" },
          { t: "Birds trained by the hunters led people twice as often as wild birds.", why: "比べたのは 3 つの音です。[4] に nobody trains them とあり、訓練された鳥は出てきません。" },
          { t: "The song of a different bird worked as well as the hunters' call.", why: "別の鳥の声は、other two sounds の 1 つで、約 33 % です。約 66 % の呼び声には及びません。" } ] },
        { type: "choice", q: "Choose the best words for [4].", to: 6, opts: [
          { t: "to make the bird want to lead them again", ok: true, why: "They want the bird to stay hungry and look for another nest with them. の言いかえです。おなかをすかせたままにして、また案内させようとしています。" },
          { t: "to stop the bird from leading them to other nests", why: "向きが逆です。look for another nest with them とあり、次の巣にも案内してほしいのです。" },
          { t: "to thank the bird for finding the nest for them", why: "隠したり燃やしたりすると、鳥は食べられません。お礼に当たるのは、[2] の leaving the wax for the bird です。" },
          { t: "to teach the bird that eating wax is bad for it", why: "鳥の体を心配しているとは書かれていません。stay hungry が、そのねらいです。" } ] },
        { type: "choice", q: "You wrote four sentences for Slide 5. Which one is wrong and should be removed?", to: 8, opts: [
          { t: "People caught the birds and taught them how to find honey.", ok: true, why: "[4] に Honeyguides are wild birds, and nobody trains them to do this. とあります。人が教えたのではないので、この文を外します。" },
          { t: "The partnership probably began before the 1500s.", why: "seems to have begun long before that は「1500 年代よりずっと前に始まったらしい」です。to have begun が seems より前のことを表します。正しい文です。" },
          { t: "Some hunters learned how to call the bird from their fathers.", why: "[3] の learned from their fathers が、直前の a special call を説明しています。「父親から習った呼び声」なので、正しい文です。" },
          { t: "In some places, many people do not look for wild honey any more.", why: "[4] の have stopped looking for wild honey は「天然のはちみつを探すのをやめた」です。stop doing の形なので、正しい文です。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、だれが何をしたかを、選択肢の中から選びます。二次の和訳では、to do や分詞のかたまりがどの語につながり、だれの動作なのかを、自分の訳に出します。過去形と同じ形の過去分詞や、本体とは別の主語が付いた分詞も出てきます。下の小問で読み方を練習してから、5 題に進んでください。「町の正午と時刻表」では persuade O to do と stop doing、「冬を越す技」では stop doing と keep O done、「指だけが知っている結び方」では find it 〜 to do と文の終わりの分詞、「土の中で待つ種」では別の主語が付いた過去分詞と to do が出てきます。まだ習っていない関係詞なども出てくるので、はじめは「骨組み」の段だけを解いてもかまいません。最後の「肩にもたれて眠る人」は和文英訳です。〜ing や to 〜 の動作をするのがだれかを、決めてから書きます。",
    ids: ["noon", "fuyu", "kutsuhimo", "seed", "k-kata"],
    bridge: [
      { type: "choice", q: "分詞の前に、文の本体とは別の主語が置かれることがあります。They stood in line, each holding a ticket. は「それぞれが切符を手に、列に並んでいた」です。では、次の文の本体の主語と動詞の組はどれですか。 Thousands of letters, many of them written by children, reach the small island every December.", to: 5, opts: [
        { t: "letters と reach", ok: true, why: "many of them written by children は、コンマではさまれた割り込みです。them は letters で、「その多くは子どもの書いたものだが」と足しています。外すと Thousands of letters reach the small island が残ります。「毎年 12 月になると、その小さな島に何千通もの手紙が届く。多くは、子どもの書いたものだ」という文です。" },
        { t: "many と written", why: "written は過去分詞で、前に be 動詞がありません。文の動詞にするなら were written となるはずです。それに、これを本体にすると reach が余ります。" },
        { t: "children と reach", why: "reach のすぐ前の名詞に飛びついた読みです。children は by のかたまりの中にあり、コンマで切れています。島に届くのは手紙です。" },
        { t: "letters と written", why: "手紙が書かれたのは確かですが、written は many of them を受けています。文の動詞は、割り込みの後ろにある reach です。" } ] },
      { type: "choice", q: "過去形と同じ形の過去分詞があります。文の本体の主語と動詞の組はどれですか。 A single lamp kept burning in the window all night told the fishermen that someone was waiting for them.", to: 4, opts: [
        { t: "lamp と told", ok: true, why: "keep a lamp burning（明かりをともしておく）を受け身にして、kept burning … all night が lamp を説明しています。外すと A single lamp told the fishermen が残ります。「窓辺に一晩中ともされていた 1 つの明かりを見て、漁師たちは、だれかが自分たちを待っているのだと知った」という文です。" },
        { t: "lamp と kept", why: "kept を過去形と読むと、「明かりは燃え続けた」で文がそろったように見えます。しかし、後ろの told が、つなぐ語のないまま余ります。" },
        { t: "window と told", why: "window は in のかたまりの中の名詞です。漁師たちに知らせたのは、窓でなく明かりです。" },
        { t: "someone と was waiting", why: "that の後ろの、小さい文の中の主語と動詞です。漁師たちが何を知ったのかを表しています。" } ] },
      { type: "choice", q: "only to do が文の後ろに付くと、「〜したが、結局〜することになった」という、期待はずれの結果を表すことがあります。正しい訳はどれですか。 The two boys rowed against the wind all morning, only to find the little island covered with other people's tents.", to: 1, opts: [
        { t: "2 人の少年は午前中ずっと、風に逆らって舟をこいだが、着いてみると、小さな島はよその人のテントでいっぱいだった。", ok: true, why: "to find は結果を表す副詞の仕事です。find the little island covered は、「島がおおわれている」という関係の S V O C です。" },
        { t: "2 人の少年は、よその人のテントでいっぱいの小さな島を見つけるためだけに、午前中ずっと風に逆らって舟をこいだ。", why: "only to find を目的と読んでいます。テントでいっぱいの島を、わざわざ探しに行ったことになります。" },
        { t: "2 人の少年は、小さな島がテントでいっぱいなのを見て、風に逆らって午前中ずっと舟をこぎ、よその島へ移った。", why: "順番が逆です。島の様子がわかったのは、こいだ後です。よその島へ移ったとも書かれていません。" },
        { t: "2 人の少年は午前中ずっと、風に逆らって舟をこぎ、小さな島に着くと、よその人のテントを布でおおった。", why: "covered を、少年たちがした動作と読んでいます。covered は過去分詞で、「島がテントでおおわれている」という関係です。" } ] },
      { type: "choice", q: "主語になっているかたまりと、made の後ろの関係に気をつけて、正しい訳を選びなさい。 Being asked the same question by three children in one afternoon made the old gardener think again about why leaves fall.", to: 8, opts: [
        { t: "ある日の午後だけで 3 人の子どもから同じことをきかれて、年老いた庭師は、なぜ葉が落ちるのかを改めて考えた。", ok: true, why: "主語は Being asked … afternoon で、「きかれたこと」です。made the old gardener think は「庭師に考えさせた」です。「〜されて、庭師は考えた」と開くと、自然な日本語になります。" },
        { t: "ある日の午後だけで 3 人の子どもに同じことをきいてみて、年老いた庭師は、なぜ葉が落ちるのかを改めて考えた。", why: "Being asked は受け身です。きいたのは子ども、きかれたのは庭師です。" },
        { t: "年老いた庭師は、ある日の午後だけで 3 人の子どもに同じことをきき、なぜ葉が落ちるのかを改めて考えさせた。", why: "made の後ろは the old gardener think です。考えたのは庭師で、子どもではありません。" },
        { t: "年老いた庭師は、なぜ葉が落ちるのかを、ある日の午後だけで 3 人の子どもに同じ言葉でもう一度説明した。", why: "think again は「改めて考える」です。説明したとは書かれていません。the same question も「同じ質問」です。" } ] },
      { type: "choice", q: "時のずれと、割り込みの she thought に気をつけて、正しい訳を選びなさい。 The writer is said to have burned her early stories, none of them good enough, she thought, to be read by strangers.", to: 8, opts: [
        { t: "その作家は、初期の作品を焼いてしまったと言われている。どれも、知らない人に読んでもらえる出来ではないと思ったのだ。", ok: true, why: "to have burned は is said より前のことです。none of them (being) good enough は、本体とは別の主語 none of them が付いた形で、焼いた理由を足しています。she thought を外すと、good enough to be read とつながります。" },
        { t: "その作家は、初期の作品を焼くつもりだと言っている。どれも、知らない人に読んでもらえる出来ではないと思っているのだ。", why: "is said は「言われている」という受け身です。to have burned は、もう焼いたことを表します。" },
        { t: "その作家は、初期の作品を焼いてしまったと言われている。知らない人に、十分に読んでもらえなかったと思ったのだ。", why: "enough を read の説明と読んでいます。enough は直前の good に付き、good enough to be read で「読まれるのに十分なほどよい」です。" },
        { t: "その作家の初期の作品は、焼かれたと言われている。それを読んだ知らない人が、どれもよくないと思ったのだ。", why: "she は作家です。よくないと思ったのも、焼いたのも作家自身で、知らない人はまだ読んでいません。" } ] }
    ]
  },

  miss: [
    ["「歌いたい」を I want sing. と書く", "文の動詞は want の 1 つです。sing は to sing に変えて、「歌うこと」という名詞の仕事をさせます。", 0],
    ["「座るいす」を a chair to sit と書く", "sit on a chair がもとの形なので、a chair to sit on と on を残します。動詞の後ろに名詞を戻して確かめます。", 1],
    ["「会うのを楽しみにしています」を I'm looking forward to see you. と書く", "この to は前置詞です。look forward to the party と名詞を置けるので、動詞は seeing にします。", 2],
    ["「読むのを楽しんだ」を enjoyed to read、「本を読み終えた」を finished to read と書く", "enjoy と finish は doing を取ります。enjoyed reading、finished reading とします。", 3],
    ["「私は退屈だ」を I'm boring. と書く", "bore は「退屈させる」です。自分は退屈させられた側なので、I'm bored. とします。", 4],
    ["「公園を歩いていると、犬が駆け寄ってきた」を Walking in the park, a dog ran up to me. と書く", "分詞の隠れた主語は、本体の主語の a dog になります。When I was walking in the park, a dog ran up to me. とします。", 5],
    ["「彼に来てほしい」を I hope him to come. と書く", "hope は「人＋to do」を取りません。I want him to come. か I hope he will come. とします。", 6],
    ["「自転車を盗まれた」を I was stolen my bike. と書く", "盗まれたのは自転車で、私ではありません。I had my bike stolen. か My bike was stolen. とします。", 7]
  ]
});
