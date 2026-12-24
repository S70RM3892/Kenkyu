/* 英語 文の骨組み。英文、設問、解説はすべて自作。事実と語法の確かめは review/michi-eigo-bunkei.md */
MICHI.add({
  sub: "eigo", id: "bunkei", name: "文の骨組み", course: "英文法", order: 10, need: [],
  goal: "英文から主語と動詞を見つけ、前置詞のかたまりを外して、5 つの文型のどれかを言えるようになる。",

  lesson: [
    { name: "「だれが」と「どうする」を並べる",
      body: [
        "「犬が猫を追いかけた」は、「猫を犬が追いかけた」と並べかえても意味が変わりません。「が」と「を」が、それぞれの役目を示しているからです。",
        "英語には「が」や「を」に当たる目印がありません。The dog chased the cat. は「犬が猫を追いかけた」、The cat chased the dog. は「猫が犬を追いかけた」です。使った単語は同じで、違うのは置いた場所だけです。",
        "英語では、置く場所が役目を決めます。先に「だれが（何が）」を置き、そのすぐ後ろに「どうする」を置きます。「だれが」に当たる部分を**主語**（S）、「どうする」に当たる語を**動詞**（V）といいます。",
        "I am busy. の am も動詞です。「〜である」「〜にいる」を表す am、is、are、was、were を **be 動詞**といいます。chased や drink のような、ほかの動詞は**一般動詞**といいます。",
        "ふつうの英文には、主語と動詞が 1 組要ります。日本語では「忙しい」だけで通じますが、英語では I am busy. と両方を言います。Open the window.（窓を開けて）のように命令する文だけは、主語の you を言いません。" ],
      ex: { q: "次の英文の主語と動詞を見つけ、日本語にしなさい。 My brother cleans the kitchen on Sundays.",
        steps: [
          ["動詞は cleans", "「どうする」に当たる語を探します。「掃除する」です。"],
          ["主語は My brother", "動詞のすぐ前を見ます。「だれが」掃除するのかが書いてあります。my と brother の 2 語で 1 つのまとまりです。"],
          ["the kitchen は「何を」、on Sundays は「いつ」", "主語と動詞の後ろには、説明が続きます。名前は、後の節で 1 つずつ付けます。"] ],
        a: "主語は My brother、動詞は cleans。「兄（弟）は、日曜日に台所を掃除する」" },
      check: { type: "choice", q: "「私は毎朝、牛乳を飲む」を表す英文はどれですか。", to: 0, opts: [
        { t: "I drink milk every morning.", ok: true, why: "主語 I、動詞 drink の順に並び、その後ろに「何を」「いつ」が続いています。" },
        { t: "I am drink milk every morning.", why: "動詞が am と drink の 2 つになっています。「私は」の「は」を am だと思うと、この形になります。「飲む」が動詞なので、am は要りません。" },
        { t: "Milk drinks me every morning.", why: "主語の場所に Milk があるので、「牛乳が私を飲む」という文になります。英語は、置いた場所で役目が決まります。" },
        { t: "Drink milk every morning.", why: "主語がないので、「毎朝、牛乳を飲みなさい」という命令の文になります。「私は」を表す I が要ります。" } ] } },

    { name: "単語の 4 つの仕事",
      body: [
        "I drink water. の water は「水」です。I water the flowers. の water は「水をやる」です。つづりは同じですが、2 つ目は主語 I のすぐ後ろ、つまり動詞の場所にあります。",
        "このように、英語の単語は文の中で仕事を持っています。仕事で分けた単語の種類を**品詞**といいます。はじめに 4 つ覚えます。",
        "**名詞**は、人や物や事がらの名前です。brother、kitchen、「水」の water が名詞です。主語になれるのは名詞です。I、she、it のように、名詞の代わりをする語を代名詞といい、これも主語になれます。**動詞**は、動きや状態を表します。cleans、is、「水をやる」の water が動詞です。",
        "**形容詞**は、名詞がどんな物かを説明します。a quiet room（静かな部屋）の quiet です。名詞の前か、The room is quiet. のように be 動詞などの後ろに置きます。",
        "**副詞**は、名詞のほかを説明します。She spoke quietly.（静かに話した）の quietly は、動詞 spoke を説明しています。very old（とても古い）の very は、形容詞 old を説明しています。「どのように」「いつ」「どこで」「どのくらい」を表す語の多くが副詞です。",
        "quiet に ly を付けると quietly になるように、形容詞に ly を付けた副詞がたくさんあります。例外もあります。friendly（親しみやすい）は形容詞です。fast（速い、速く）は、形容詞も副詞も同じ形です。" ],
      ex: { q: "（　）に入るのは quiet と quietly のどちらですか。 (1) The library was (　). (2) He closed the door (　).",
        steps: [
          ["(1) は The library を説明する", "「図書館」がどんな様子だったかを言う文です。名詞を説明するのは形容詞です。"],
          ["(2) は closed を説明する", "「どのように」閉めたかを言う文です。動詞を説明するのは副詞です。"] ],
        a: "(1) quiet「図書館は静かだった」　(2) quietly「彼は静かにドアを閉めた」" },
      check: { type: "word", q: "「赤ちゃんは一晩中、静かに眠った」 （　）に quiet を正しい形にして、1 語で入れなさい。 The baby slept (　) all night.", ans: ["quietly"], to: 1,
        traps: [["quiet", "quiet は名詞を説明する形容詞です。ここは slept（眠った）を「どのように」と説明するので、副詞の形にします。"], ["quietness", "quietness は「静けさ」という名詞です。動詞を説明することはできません。"]],
        after: "slept（眠った）を「どのように」と説明する語なので、副詞の quietly です。" } },

    { name: "前置詞のかたまりを外す",
      body: [
        "The cat slept.（猫が眠った）に、どこで眠ったのかを加えると The cat slept on my desk. になります。この on のように、名詞の前に置いて「どこで」「いつ」「だれと」などを表す語を**前置詞**といいます。in、on、at、to、for、with、from、of、under、behind、near などがあります。",
        "前置詞は、後ろの名詞と組になって働きます。on my desk、in the morning、with a white dog のように、前置詞から名詞までが 1 つのかたまりです。",
        "かたまりは、ほかの語を説明します。The cat slept on my desk. では slept を説明して「机の上で眠った」です。the book on my desk では直前の book を説明して「机の上の本」です。このように説明を足す部分を**修飾語**（M）といいます。",
        "前置詞のかたまりの中の名詞は、文の主語になりません。そこで、かたまりをかっこに入れて外すと、文の骨組みが見えます。手順は 3 つです。",
        "**手順 1** 前置詞を見つけ、名詞までをかっこに入れる。**手順 2** 残った語から動詞を見つける。**手順 3** 動詞の前に残った名詞を主語とする。",
        "外すのは、骨組みを見る間だけです。She is in the garden.（彼女は庭にいる）のように、外すと意味が足りなくなる文もあります。訳すときは、必ずかっこの中を戻します。" ],
      ex: { q: "骨組みを取り出しなさい。 In the evening, the old man with a white dog walks along the river.",
        steps: [
          ["(In the evening), the old man (with a white dog) walks (along the river).", "前置詞は In、with、along の 3 つです。それぞれ名詞までをかっこに入れます。"],
          ["the old man walks", "かっこを外した残りです。動詞は walks、その前の the old man が主語です。dog は with のかたまりの中にあるので、主語になりません。"],
          ["with a white dog は man を、along the river は walks を説明する", "かっこの中を戻します。1 つ目は「白い犬を連れた」、2 つ目は「川沿いを」です。"] ],
        a: "骨組みは the old man walks。「夕方、白い犬を連れた老人が、川沿いを歩く」" },
      check: { type: "choice", q: "The keys to the front door are in my bag. の主語の中心になる名詞はどれですか。", to: 2, opts: [
        { t: "keys", ok: true, why: "to the front door と in my bag をかっこに入れると、The keys are が残ります。「玄関のかぎは、私のかばんの中にある」です。" },
        { t: "door", why: "are のすぐ前にありますが、to the front door というかたまりの中の名詞です。door は 1 つなので、are とも数が合いません。" },
        { t: "bag", why: "in my bag というかたまりの中の名詞です。かぎがどこにあるかを表しています。" } ] } },

    { name: "長い主語と、動詞のさがし方",
      body: [
        "The boy with two big dogs lives next door. は「大きな犬を 2 匹連れた男の子が、隣に住んでいる」です。lives のすぐ前は dogs ですが、住んでいるのは男の子です。with two big dogs をかっこに入れると、The boy lives が残ります。",
        "動詞の形も手がかりになります。dogs が主語なら、動詞は s の付かない live になるはずです。lives の s が、主語は 1 人の The boy だと教えてくれます。",
        "動詞を見つける目印は次のとおりです。(1) am、is、are、was、were。(2) s や ed の付いた形と、went や made のような過去の形。(3) can、will、may などと、その後ろの語。(4) have、has、had と、その後ろの finished や seen のような形。",
        "動詞は 2 語以上になることもあります。can swim、is reading、has finished、does not know は、それぞれひとまとまりで 1 つの動詞と考えます。",
        "目印に似ていて、文の動詞にならないものがあります。1 つは a plan to build a bridge（橋を造る計画）の build のように、to の後ろにある形です。もう 1 つは the man sitting by the door（ドアのそばに座っている男の人）の sitting のように、be 動詞が前にない ing の形です。",
        "名詞と動詞が同じ形の語にも注意します。cover（おおい、おおう）、plan（計画、計画する）、show（見せ物、見せる）などです。主語が終わった所にあれば、動詞です。" ],
      ex: { q: "主語と動詞を見つけ、日本語にしなさい。 The students in the band from our school practice on the roof every day.",
        steps: [
          ["The students (in the band) (from our school) practice (on the roof) every day.", "前置詞は in、from、on です。それぞれ名詞までをかっこに入れます。from のかたまりは our school で終わります。"],
          ["The students practice", "practice には「練習」という名詞もあります。ここでは主語が終わった所にあり、ほかに動詞がないので、「練習する」です。"],
          ["every day は「いつ」", "前置詞は付いていませんが、「毎日」という副詞の働きをする語句です。骨組みには入りません。"] ],
        a: "主語は The students in the band from our school（中心は students）、動詞は practice。「私たちの学校のバンドの生徒たちは、毎日、屋上で練習する」" },
      check: { type: "choice", q: "「この部屋の壁の写真は、1950 年の町を写している」 （　）に入る語はどれですか。 The pictures on the wall of this room (　) the town in 1950.", to: 3, opts: [
        { t: "show", ok: true, why: "on the wall と of this room を外すと、主語の中心は The pictures です。複数なので、s の付かない show にします。" },
        { t: "shows", why: "直前の room や wall に合わせた形です。どちらも前置詞のかたまりの中にあるので、主語ではありません。" },
        { t: "showing", why: "ing の形だけでは、文の動詞になれません。これを入れると、文に動詞がなくなります。" } ] } },

    { name: "「何を」が要る動詞、要らない動詞",
      body: [
        "He laughed.（彼は笑った）は、ここで終わっても足りない所がありません。She bought. は「何を？」と聞きたくなります。She bought a ticket.（彼女は切符を買った）とすれば、文がそろいます。",
        "a ticket のように、動詞のすぐ後ろに前置詞なしで置き、「何を」「だれを」に当たる名詞を**目的語**（O）といいます。目的語を取る動詞を**他動詞**、取らない動詞を**自動詞**といいます。",
        "骨組みが S と V だけの文を**第 1 文型**、S、V、O と並ぶ文を**第 3 文型**といいます。第 2 文型は、次の節で出てきます。",
        "We went to the station. の the station は、前置詞 to のかたまりの中にあります。目的語ではないので、骨組みは We went で、第 1 文型です。We visited the station. なら the station が目的語で、第 3 文型です。",
        "同じ動詞が、両方に使われることもよくあります。The door opened. は「ドアが開いた」、She opened the door. は「彼女はドアを開けた」です。",
        "目的語があると、意味が大きく変わる動詞もあります。He runs every morning. は「毎朝走る」ですが、He runs a small hotel. は「小さなホテルを経営している」です。知っている意味で訳して変だと思ったら、すぐ後ろに目的語があるかを見ます。" ],
      ex: { q: "2 つの文の walks の意味を比べなさい。 (1) The old man walks in the park. (2) The old man walks two dogs in the park.",
        steps: [
          ["(1) The old man walks (in the park).", "in the park をかっこに入れると、walks の後ろに名詞が残りません。目的語のない第 1 文型です。"],
          ["(2) The old man walks two dogs (in the park).", "walks のすぐ後ろに、前置詞の付かない two dogs があります。目的語なので、第 3 文型です。"],
          ["(2) の walks は「歩かせる」", "目的語の犬に対してすることです。日本語では「散歩させる」と言います。"] ],
        a: "(1)「老人は公園を歩く」　(2)「老人は公園で犬を 2 匹散歩させる」" },
      check: { type: "choice", q: "目的語がある文はどれですか。", to: 4, opts: [
        { t: "They watched the birds in the tree.", ok: true, why: "watched のすぐ後ろに、前置詞の付かない the birds があります。「彼らは木にいる鳥を見つめた」です。" },
        { t: "He arrived at the station by bus.", why: "the station は at の、bus は by のかたまりの中にあります。両方を外すと He arrived だけが残ります。" },
        { t: "The train stopped at midnight.", why: "at midnight は「いつ」を表すかたまりです。骨組みは The train stopped です。" },
        { t: "She sang in the bath.", why: "in the bath は「どこで」を表すかたまりです。骨組みは She sang です。" } ] } },

    { name: "主語とイコールになる語",
      body: [
        "She became a doctor.（彼女は医者になった）では、She と a doctor は同じ人です。The soup is hot.（スープは熱い）では、hot が The soup の様子を表しています。どちらも「主語＝後ろの語」の関係です。",
        "主語が何なのか、どんな様子なのかを表すこの語を**補語**（C）といいます。補語になるのは、名詞か形容詞です。S、V、C と並ぶ文を**第 2 文型**といいます。",
        "目的語とは、イコールになるかどうかで見分けます。She became a doctor. は She＝a doctor なので、補語です。She met a doctor.（彼女は医者に会った）は別の人なので、目的語です。",
        "補語を取る動詞でよく使うものは、be 動詞のほかに 3 組あります。「〜になる」の become、get、turn、grow。「〜のままでいる」の keep、stay、remain。「〜に見える」「〜に感じられる」などの look、sound、smell、taste、feel、seem です。",
        "「おいしそうに見える」につられて、looks deliciously としないようにします。説明している相手は、動詞の「見える」でなく、主語の食べ物です。名詞を説明するのは形容詞なので、It looks delicious. となります。",
        "同じ動詞でも、後ろの形で意味が変わります。The leaves turned red.（葉が赤くなった）は leaves＝red で第 2 文型、He turned the key.（かぎを回した）は第 3 文型です。" ],
      ex: { q: "2 つの文の grew の意味を比べなさい。 (1) My grandfather grew tomatoes. (2) My grandfather grew old.",
        steps: [
          ["(1) My grandfather ≠ tomatoes", "祖父はトマトではありません。tomatoes は目的語で、第 3 文型です。grew は「育てた」です。"],
          ["(2) My grandfather ＝ old", "old は形容詞で、祖父の様子を表しています。補語なので、第 2 文型です。grew は「〜になった」です。"] ],
        a: "(1)「祖父はトマトを育てた」　(2)「祖父は年を取った」" },
      check: { type: "choice", q: "「このスープはおいしい」 （　）に入る語はどれですか。 This soup tastes (　).", to: 5, opts: [
        { t: "good", ok: true, why: "This soup＝good の関係です。主語の様子を表すので、形容詞を置きます。" },
        { t: "well", why: "「よく味がする」と考えて選びたくなりますが、「上手に、よく」の well は副詞です。スープがどんな味かを表すには、形容詞が要ります。" },
        { t: "deliciously", why: "「おいしく」という日本語につられた形です。副詞は補語になれません。delicious なら入ります。" } ] } },

    { name: "動詞の後ろに 2 つ並ぶとき",
      body: [
        "She gave me a key.（彼女は私にかぎをくれた）では、gave の後ろに me と a key が並んでいます。「だれに」と「何を」です。どちらも目的語なので、S、V、O、O と並ぶ**第 4 文型**です。",
        "We named the cat Momo.（私たちはその猫をモモと名付けた）でも、2 つ並んでいます。ただし、the cat＝Momo です。目的語が何なのか、どんな様子なのかを表す語も補語といいます。S、V、O、C と並ぶ**第 5 文型**です。",
        "見分けるには、2 つの間に is や are を入れてみます。「私はかぎだ」はおかしいので、第 4 文型です。「その猫はモモだ」は成り立つので、第 5 文型です。",
        "第 4 文型を作るのは、give、send、show、tell、teach、lend、buy、make、find、cook などです。She gave a key to me. や He bought a ticket for me. のように、「だれに」を後ろに回すこともできます。相手に届ける give、send、show などは to、相手のためにする buy、make、find、cook などは for です。",
        "第 5 文型を作るのは、call（〜と呼ぶ）、name（〜と名付ける）、make（〜にする）、keep（〜にしておく）、leave（〜のままにする）、find（〜だとわかる、〜だと思う）などです。",
        "make はどちらにも使います。She made me a cake. は「私にケーキを作ってくれた」、She made me happy. は「私を幸せにした」です。",
        "これで 5 つの文型がそろいました。第 1 文型 S V、第 2 文型 S V C、第 3 文型 S V O、第 4 文型 S V O O、第 5 文型 S V O C です。前置詞のかたまりと副詞は、数に入れません。" ],
      ex: { q: "2 つの文の found の意味を比べなさい。 (1) My uncle found me a job. (2) My uncle found the job hard.",
        steps: [
          ["(1) me と a job：「私は仕事だ」はおかしい", "イコールにならないので、「だれに」「何を」の第 4 文型です。found は「見つけてくれた」です。"],
          ["(2) the job と hard：「その仕事はきつい」が成り立つ", "hard は the job の様子を表す補語です。第 5 文型で、found は「〜だと思った」です。"] ],
        a: "(1)「おじは私に仕事を見つけてくれた」　(2)「おじは、その仕事をきついと思った」" },
      check: { type: "choice", q: "Please keep the windows open. の意味はどれですか。", to: 6, opts: [
        { t: "窓を開けたままにしておいてください。", ok: true, why: "the windows＝open（開いている）の関係です。keep＋O＋C で「O を C の状態にしておく」という第 5 文型です。" },
        { t: "開いている窓を、しっかり見張っていてください。", why: "open を windows の説明として読んでいます。「開いている窓」なら、the open windows と名詞の前に置きます。" },
        { t: "窓を開けるのを、もう少し待ってください。", why: "keep に「待つ」という意味はありません。後ろの 2 つが「窓が開いている」という関係になっていることに目を付けます。" } ] } },

    { name: "There is で始まる文",
      body: [
        "「屋根の上に猫がいる」と、話に初めて出てくるものを知らせるとき、英語では There is a cat on the roof. と言います。A cat is on the roof. で始めるより自然です。",
        "この There は「そこに」という意味を持ちません。文の先頭の場所をうめる語です。「いる」「ある」と言われている a cat は、be 動詞の後ろにあります。これがこの文の主語です。on the roof を外すと、骨組みは There＋V＋S です。主語が後ろに回った第 1 文型と考えます。",
        "be 動詞の形は、後ろの主語に合わせます。There is a chair in the room. / There are two chairs in the room. / There was some milk in the glass. となります。milk は数えないので、is か was を使います。",
        "「〜がない」は There is no milk. や There are not any chairs. と言います。「〜がありますか」は Is there a bank near here? のように、be 動詞を前に出します。",
        "相手がもう知っている物の場所を言うときは、There is を使いません。「私のかばんは机の上にある」は、My bag is on the desk. です。",
        "「この町には駅がある」は、There is a station in this town. か This town has a station. です。There has a station. のように、2 つを混ぜないようにします。" ],
      ex: { q: "「公園の近くに、小さな図書館が 2 つある」を英語にしなさい。",
        steps: [
          ["There are", "初めて話に出す物が「ある」と知らせる文です。図書館は 2 つなので、are にします。"],
          ["two small libraries", "主語を be 動詞の後ろに置きます。形容詞 small は名詞の前です。"],
          ["near the park", "「どこに」を表す前置詞のかたまりを、最後に置きます。"] ],
        a: "There are two small libraries near the park." },
      check: { type: "word", q: "「今、その箱には卵が 3 個入っている」 （　）に be 動詞を正しい形で、1 語で入れなさい。 There (　) three eggs in the box now.", ans: ["are"], to: 7,
        traps: [["is", "直後の主語は three eggs で、複数です。後ろの box に合わせると is にしてしまいます。"], ["be", "be 動詞は、主語と時に合わせて形を変えます。"], ["were", "were は過去の形です。now（今）とあるので、現在の形にします。"]],
        after: "主語は be 動詞の後ろの three eggs です。複数で現在のことなので、are です。" } },

    { name: "前置詞を付けたくなる動詞",
      body: [
        "「計画について話し合う」は discuss the plan、「パイロットと結婚する」は marry a pilot と言います。日本語の「について」「と」につられて about や with を付けると、誤りになります。discuss と marry は他動詞で、目的語を直接取るからです。",
        "同じように目的語を直接取る動詞をまとめます。reach（〜に着く）、enter（部屋などに入る）、attend（〜に出席する）、approach（〜に近づく）、answer（〜に答える）、resemble（〜に似ている）、mention（〜について触れる）です。",
        "反対に、日本語では「を」や「に」だけで済むのに、前置詞が要る動詞もあります。listen to the radio（ラジオを聞く）、wait for the bus（バスを待つ）、look at the map（地図を見る）、arrive at the station（駅に着く）、graduate from high school（高校を卒業する）です。",
        "意味の近い 2 つを、組にして覚えると混ざりません。reach the station と arrive at the station。discuss the plan と talk about the plan。answer the email と reply to the email。marry him と get married to him。",
        "explain（説明する）は、後ろに 2 つ並べる第 4 文型を作れません。「私に規則を説明する」は explain the rule to me です。explain me the rule とは言いません。tell me the rule や teach me the rule は正しい形です。",
        "動詞は、意味だけで覚えるより、discuss the plan のように後ろの形ごと短く覚えるほうが使えます。" ],
      ex: { q: "「先生は私たちにその計画を説明した。それから、私たちはそれについて話し合った」を英語にしなさい。",
        steps: [
          ["The teacher explained the plan", "explain のすぐ後ろには、説明する中身を置きます。"],
          ["to us.", "「だれに」は to のかたまりにします。explained us the plan とは言いません。"],
          ["Then we discussed it.", "discuss は他動詞なので、it をすぐ後ろに置きます。about は付けません。"] ],
        a: "The teacher explained the plan to us. Then we discussed it." },
      check: { type: "choice", q: "「私たちは正午に駅に着いた」を表す正しい英文はどれですか。", to: 8, opts: [
        { t: "We reached the station at noon.", ok: true, why: "reach は「〜に着く」という他動詞です。the station を目的語として、直接置きます。" },
        { t: "We reached to the station at noon.", why: "「駅に」の「に」につられて to を付けています。to が要るのは get to the station のほうです。" },
        { t: "We arrived the station at noon.", why: "arrive は自動詞なので、駅をすぐ後ろに置けません。arrive at the station とします。" },
        { t: "We came the station at noon.", why: "come も自動詞です。came to the station と、前置詞が要ります。" } ] } }
  ],

  points: [
    ["英語は、置く場所が役目を決める。主語（だれが）、動詞（どうする）の順に置く。", "文を読むときも書くときも、はじめに使います。命令する文では主語の you を言いません。There is の文と、Is he busy? のような be 動詞の疑問文では、主語が be 動詞の後ろに来ます。"],
    ["名詞を説明するのは形容詞。動詞や形容詞を説明するのは副詞。", "形を選ぶときに使います。ly があれば副詞、とは決められません。friendly は形容詞です。"],
    ["前置詞から名詞までをかっこに入れて外すと、骨組みが見える。", "長い文で主語や動詞を探すときに使います。to build のように、to の後ろに動詞があるときは、前置詞のかたまりとは別の形です。訳すときは、かっこの中を戻します。"],
    ["動詞の目印は、be 動詞、s や ed、can や will、have や has。", "主語が長い文で使います。to の後ろの動詞と、be 動詞が前にない ing は、文の動詞になりません。"],
    ["後ろの名詞や形容詞が主語とイコールなら補語（C）、名詞が主語とイコールでなければ目的語（O）。", "動詞の後ろに 1 つだけ来る文で使います。前置詞のかたまりの中の名詞は、C にも O にもなりません。"],
    ["動詞の後ろに 2 つ並んだら、間に is を入れてみる。成り立てば S V O C、成り立たなければ S V O O。", "make や find の意味を決めるときに使います。every day のような「いつ」を表す語句は、2 つのうちに数えません。"],
    ["There is の主語は be 動詞の後ろ。形もその主語に合わせる。", "初めて話に出す物が「ある」「いる」と言うときに使います。my bag のように相手が知っている物の場所を言うときは使いません。"],
    ["discuss、marry、reach、enter は前置詞なし。explain は「物 to 人」。", "動詞の後ろの形を決めるときに使います。同じ意味でも talk about、get married to、arrive at は前置詞が要ります。"]
  ],

  basic: [
    { type: "order", q: "「弟はその黒い猫が大好きだ」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語が最後です。", to: 0,
      items: ["My brother", "loves", "the", "black", "cat."],
      why: "My brother loves the black cat. 主語 My brother の後ろに動詞 loves を置きます。形容詞 black は、the と名詞 cat の間に入ります。" },
    { type: "word", q: "「祖父はとても慎重に運転する」 （　）に careful を正しい形にして、1 語で入れなさい。 My grandfather drives very (　).", ans: ["carefully"], to: 1,
      traps: [["careful", "careful は名詞を説明する形容詞です。ここは drives（運転する）を「どのように」と説明しています。"], ["carefuly", "careful に ly を付けるので、l が 2 つ続きます。"]],
      after: "動詞 drives を説明する語なので、副詞の carefully です。very は、その carefully を説明する副詞です。" },
    { type: "choice", q: "Students plant trees behind the gym in March. の動詞はどれですか。", to: 1, opts: [
      { t: "plant", ok: true, why: "主語 Students のすぐ後ろにあり、「植える」という動詞です。「生徒たちは 3 月に、体育館の裏に木を植える」です。" },
      { t: "trees", why: "plant を「植物」という名詞だと思うと、動詞が見つからなくなります。trees は「何を」に当たる目的語です。" },
      { t: "behind", why: "behind は「〜の後ろに」という前置詞です。the gym と組になって、場所を表しています。" },
      { t: "March", why: "march には「行進する」という動詞もありますが、大文字で始まる March は「3 月」です。前置詞 in のかたまりの中にあります。" } ] },
    { type: "order", q: "「机の下の箱は空だ」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語が最後です。", to: 2,
      items: ["The box", "under", "the desk", "is", "empty."],
      why: "The box under the desk is empty. under the desk は The box を説明するかたまりなので、The box のすぐ後ろに置きます。外すと The box is empty. が残ります。" },
    { type: "order", q: "「この通りの古い家の屋根は青い」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語が最後です。", to: 3,
      items: ["The roof", "of", "the old house", "on this street", "is", "blue."],
      why: "The roof of the old house on this street is blue. 主語の中心は The roof です。of のかたまりが roof を、on のかたまりが house を説明します。2 つを外すと The roof is blue. が残ります。" },
    { type: "word", q: "「彼女のおじは、海の近くで小さなホテルを経営している」 r で始まる 1 語を、正しい形で入れなさい。 Her uncle (　) a small hotel near the sea.", ans: ["runs"], to: 4,
      traps: [["run", "主語の Her uncle は 1 人で、現在のことです。動詞に s が要ります。"], ["ran", "ran は過去の形です。「経営している」と、現在のことを言っています。"]],
      after: "run のすぐ後ろに目的語 a small hotel があるときは、「経営する」です。目的語がなければ「走る」です。" },
    { type: "choice", q: "The sky grew dark.（空が暗くなった）と同じ文型の文はどれですか。", to: 5, opts: [
      { t: "The boy stayed calm.", ok: true, why: "The boy＝calm（落ち着いた）の関係です。どちらも S V C の第 2 文型です。「男の子は落ち着いたままだった」です。" },
      { t: "The farmer grew corn.", why: "同じ grew ですが、The farmer と corn はイコールになりません。「農家の人はトウモロコシを育てた」という S V O です。" },
      { t: "The bus turned left.", why: "left は「左へ」という副詞で、バスの様子を表していません。骨組みは The bus turned で、S V です。" },
      { t: "The family stayed at a hotel.", why: "stayed は同じですが、a hotel は at のかたまりの中にあります。外すと S V だけが残ります。" } ] },
    { type: "word", q: "「その知らせを聞いて、彼女は悲しそうに見えた」 「見えた」に当たる 1 語を入れなさい。 She (　) sad at the news.", ans: ["looked", "seemed", "appeared"], to: 5,
      traps: [["looks", "「見えた」は過去のことなので、過去の形にします。"], ["saw", "saw は「〜を見た」です。悲しそうに「見えた」のは彼女なので、look を使います。"], ["watched", "watch は「〜をじっと見る」です。後ろに形容詞だけを置くことはできません。"], ["look", "「見えた」は過去のことなので、過去の形にします。"]],
      after: "She＝sad の関係を作る動詞です。looked のほか、seemed や appeared でも正しい文になります。後ろは副詞の sadly でなく、形容詞の sad です。" },
    { type: "order", q: "「祖母は私に古い写真を何枚か見せてくれた」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 6,
      items: ["My grandmother", "showed", "me", "some", "old photos."],
      why: "My grandmother showed me some old photos. 「だれに」の me を先に、「何を」の some old photos を後ろに置く S V O O です。" },
    { type: "order", q: "「長い会議のせいで、私たちは全員眠くなった」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語が最後です。", to: 6,
      items: ["The long meeting", "made", "all", "of us", "sleepy."],
      why: "The long meeting made all of us sleepy. 「長い会議が、私たち全員を眠い状態にした」と考えます。all of us＝sleepy の関係なので、S V O C です。" },
    { type: "word", q: "「父は私に中古の自転車を買ってくれた」 （　）に前置詞を 1 語で入れなさい。 My father bought a used bike (　) me.", ans: ["for"], to: 6,
      traps: [["to", "give や send のように相手へ届ける動詞なら to です。buy は「相手のために買う」ので、別の前置詞を使います。"], ["with", "with me は「私といっしょに」です。「私に」という意味になりません。"]],
      after: "buy、make、find、cook は、「だれに」を後ろに回すと for になります。My father bought me a used bike. と同じ内容です。" },
    { type: "order", q: "「この近くに郵便局はありますか」という英文になるように並べなさい。大文字で始まる語が先頭、？の付いた語が最後です。", to: 7,
      items: ["Is", "there", "a post office", "near", "here?"],
      why: "Is there a post office near here? There is a post office near here. の is を前に出した形です。主語は a post office です。" },
    { type: "word", q: "「彼らは 1 時間、その問題について話し合った」 dis で始まる 1 語を、正しい形で入れなさい。 They (　) the problem for an hour.", ans: ["discussed"], to: 8,
      traps: [["discuss", "「話し合った」は過去のことなので、ed の付いた形にします。"], ["discussed about", "discuss は他動詞なので、about を付けません。the problem をすぐ後ろに置きます。"], ["discused", "s が 2 つ続きます。もとの形は discuss です。"], ["disputed", "dispute は「言い争う」です。落ち着いて「話し合う」には discuss を使います。"]],
      after: "discuss は「〜について話し合う」という他動詞です。1 語で「について」まで表します。talk を使うなら talked about the problem です。" },
    { type: "order", q: "「彼は私にそのゲームのルールを説明してくれた」という英文になるように並べなさい。大文字で始まる語が先頭、ピリオドの付いた語句が最後です。", to: 8,
      items: ["He", "explained", "the rules", "of the game", "to me."],
      why: "He explained the rules of the game to me. explain のすぐ後ろには、説明する中身を置きます。「だれに」は to me とします。explained me the rules とは言いません。" }
  ],

  kyote: [
    { id: "dougu", title: "道具を貸す図書館", min: 12,
      lead: [
        "次のお知らせ、表、メールを読み、問いに答えなさい。設問も英語で書いてある。",
        "Sophie is reading an email from Ren, a 17-year-old student, and a notice from the Green Street Tool Library.",
        "**Notice: Green Street Tool Library (in the Town Library)**",
        "Why buy a ladder for one afternoon? Borrow one from us!",
        "(1) Anyone aged 16 or over with a town library card can borrow tools.",
        "(2) The loan period for tools with a motor is three days. The loan period for all other tools is two weeks.",
        "(3) First-time users of tools with a motor must take a free ten-minute safety lesson. The lessons start at 10:00 and 2:00 every Saturday.",
        "(4) Please return all tools to a staff member at the desk. The box by the door is for books only.",
        "**Email from Ren**",
        "Hi Sophie,",
        "Can you help me this Saturday? The leaves from the big tree behind my grandmother's house cover her garden every fall. There is only one rake in her shed, so I'm going to borrow two more from the tool library. I also want to borrow a leaf blower. My brother in Boston uses one at work, but I have never used a tool with a motor.",
        "Today I went to the library with my card. A woman at the desk found me a place in the morning lesson this Saturday. I'll borrow everything after the lesson, so meet me in front of the library at 10:15.",
        "The work will make us hungry, but you don't need to bring lunch. Grandma will make us her famous pumpkin soup.",
        "Ren",
        "（注）tool 道具　ladder はしご　loan period 貸し出しの期間　rake 落ち葉などを集める、熊手　shed 物置　leaf blower 風で落ち葉を集める機械　drill 穴を開ける機械" ],
      table: { cap: "Tools and fees for one loan（この問題のために作った表）", head: ["Tool", "Motor", "Fee for one tool", "Number of tools"],
        rows: [["Rake", "no", "free", "8"], ["Ladder", "no", "2 dollars", "2"], ["Drill", "yes", "3 dollars", "2"], ["Leaf blower", "yes", "5 dollars", "1"]] },
      qs: [
        { type: "choice", q: "Who can borrow a ladder from the tool library?", to: 3, opts: [
          { t: "a 16-year-old student with a town library card", ok: true, why: "規則 (1) の主語は Anyone aged 16 or over with a town library card です。Anyone に 2 つの説明が付いていて、「16 歳以上」と「町の図書館カードを持っている」の両方が要ります。" },
          { t: "a 40-year-old visitor without a town library card", why: "年齢の条件だけを見ています。with a town library card も Anyone を説明しているので、カードも要ります。" },
          { t: "a 15-year-old student with a town library card", why: "カードの条件だけを見ています。aged 16 or over は 16 歳以上なので、15 歳は入りません。" },
          { t: "only a student who has taken the safety lesson", why: "規則 (3) の主語は First-time users of tools with a motor です。講習が要るのは、モーターの付いた道具を初めて使う人です。はしごにはモーターがありません。" } ] },
        { type: "choice", q: "What does Ren say about his grandmother's garden?", to: 3, opts: [
          { t: "Leaves lie all over it every fall.", ok: true, why: "The leaves (from the big tree) (behind my grandmother's house) cover her garden と区切ります。主語は The leaves、動詞は cover、目的語は her garden です。" },
          { t: "It is in the shade of a tall house.", why: "cover のすぐ前にある house を主語にすると、こう読んでしまいます。house は behind のかたまりの中の名詞です。それに主語が house なら、covers になります。" },
          { t: "A big tree fell on it last fall.", why: "tree は from のかたまりの中の名詞で、文の主語ではありません。fall はここでは「秋」という名詞です。" },
          { t: "There are three rakes in it.", why: "There is only one rake in her shed とあります。熊手は物置に 1 本だけです。2 本は、これから借りるものです。" } ] },
        { type: "choice", q: "Why does Ren have to take the safety lesson?", to: 2, opts: [
          { t: "It will be his first time using a tool with a motor.", ok: true, why: "メールに I have never used a tool with a motor とあり、表では Leaf blower の Motor が yes です。規則 (3) の、初めて使う人に当たります。" },
          { t: "His brother has never used a leaf blower.", why: "My brother (in Boston) uses one の one は a leaf blower です。兄（弟）は、仕事で使っています。使ったことがないのは Ren です。" },
          { t: "He wants to borrow two rakes for his grandmother.", why: "表では、Rake の Motor は no です。熊手を借りるのに講習は要りません。" },
          { t: "He is too young to borrow a leaf blower.", why: "Ren は 17 歳で、規則 (1) の条件に合っています。講習が要る理由は、年齢と関係がありません。" } ] },
        { type: "choice", q: "What did the woman at the desk do for Ren?", to: 6, opts: [
          { t: "She put him in the 10:00 lesson.", ok: true, why: "found me a place は S V O O で、「私に空きを見つけてくれた」です。me と a place はイコールになりません。morning lesson は、規則 (3) から 10:00 の回です。" },
          { t: "She found him in front of the library.", why: "found me だけで切ると「私を見つけた」になります。その後ろに、前置詞なしで a place が続いていることに目を付けます。" },
          { t: "She gave him a lesson on the same day.", why: "Ren が図書館に行ったのは today で、講習は this Saturday です。found me のすぐ後ろの目的語は a place で、a lesson ではありません。" },
          { t: "She told him a good place to use the tools.", why: "a place (in the morning lesson) と続くので、この place は講習の「空き、席」です。道具を使う場所の話ではありません。" } ] },
        { type: "num", q: "How much will Ren pay to borrow all the tools in his plan? Write the number.", ans: 5, tol: 0, unit: "dollars", to: 4,
          traps: [[0, "熊手だけを数えています。I also want to borrow a leaf blower ともあります。"], [2, "2 ドルは、はしごの料金です。Ren がメールで借りると言っているのは、熊手と leaf blower です。"], [10, "leaf blower は 1 台だけです。two more は、直前の文の rake を受けています。"], [7, "はしごの 2 ドルを足しています。はしごは、お知らせの例に出ているだけです。"]],
          after: "borrow の目的語を集めます。two more（熊手 2 本）は無料、a leaf blower は 1 台だけで 5 ドルです。合わせて 5 ドルになります。" },
        { type: "choice", q: "Which is true about Ren's tools after this Saturday?", to: 3, opts: [
          { t: "He can keep the rakes longer than the leaf blower.", ok: true, why: "規則 (2) の 2 つの文は、どちらも The loan period が主語です。(for tools with a motor) なら 3 日、(for all other tools) なら 2 週間です。熊手にはモーターがないので、2 週間借りられます。" },
          { t: "He can keep all the tools for two weeks.", why: "all other tools の other を読み落としています。モーターの付いた道具を除いた、残り全部という意味です。" },
          { t: "He must return the rakes within three days.", why: "3 日なのは tools with a motor です。with a motor が tools を説明していることを見落とすと、すべての道具が 3 日だと読んでしまいます。" },
          { t: "He must put the leaf blower in the box by the door.", why: "The box (by the door) is for books only とあります。道具は、受付の職員に返します。" } ] },
        { type: "choice", q: "What does Ren tell Sophie about lunch?", to: 6, opts: [
          { t: "His grandmother will cook for them.", ok: true, why: "Grandma will make us her famous pumpkin soup は、us と soup がイコールにならない S V O O です。「私たちに自慢のかぼちゃスープを作ってくれる」です。" },
          { t: "His grandmother will be very hungry.", why: "make us hungry の us は、Ren と Sophie です。us＝hungry の関係で、おなかがすくのは働く 2 人です。" },
          { t: "Sophie should make some soup for them.", why: "you don't need to bring lunch とあります。Sophie は何も持って行かなくてよいのです。make の主語は Grandma です。" },
          { t: "They will buy lunch near the library.", why: "図書館の前は、10:15 に待ち合わせる場所です。昼食は、おばあさんがスープを作ってくれます。" } ] }
      ] },

    { id: "retsu", title: "まっすぐに並ぶ木", min: 13,
      lead: [
        "次の説明文を読み、問いに答えなさい。設問も英語で書いてある。",
        "**Trees in a Straight Line**",
        "[1] In some old, wet forests on the west coast of North America, visitors sometimes find several tall trees in an almost straight line. Nobody planted them there. The reason for the line is a dead tree.",
        "[2] The ground in these forests is dark, and thick moss covers it. The tall trees drop a great number of tiny seeds. The tiny young trees in the moss get little light, and most of them soon die. The trunk of a fallen tree, however, gives young trees a better place. It is higher than the moss around it. Its soft old wood stays wet and slowly gives them water and food. For this reason, people call a fallen tree like this a \"nurse log.\"",
        "[3] The roots of the strongest young trees on the log grow down its sides and, after many years, reach the ground. The log under them slowly becomes softer and smaller, and at last it disappears. The trees stay in their line, and the empty space under their roots shows us the position of the old log.",
        "[4] You may find a fallen tree ugly. In these forests, however, it is a home for new life. The death of one tree gives many others a start.",
        "（注）moss コケ　seed 種　trunk 木の幹　nurse 世話をする人、看護師　log 丸太　root 根　position 位置" ],
      qs: [
        { type: "choice", q: "Why do the tall trees in paragraph [1] stand in a line?", to: 2, opts: [
          { t: "They started their lives on the same fallen tree.", ok: true, why: "The reason (for the line) is a dead tree とあり、[2] と [3] がその中身です。倒れた 1 本の木の上で育ったので、その木があった所に沿って並んでいます。" },
          { t: "People planted them in a line many years ago.", why: "Nobody planted them there とあります。主語が Nobody なので、「植えた人はだれもいない」という意味です。" },
          { t: "A falling tree pushed them into a line.", why: "a dead tree が並んだ理由ですが、押したとは書かれていません。[2] の gives young trees a better place が、倒れた木のしたことです。" },
          { t: "The moss grew only along a straight line.", why: "[2] に thick moss covers it とあります。it は The ground で、コケは地面をおおっています。" } ] },
        { type: "choice", q: "Why do most of the young trees on the ground soon die?", to: 3, opts: [
          { t: "They do not get enough light.", ok: true, why: "The tiny young trees (in the moss) get little light と区切ります。光をほとんど得られないのは、若い木です。a の付かない little は「ほとんどない」という意味です。" },
          { t: "The moss around them does not get enough light.", why: "get のすぐ前の moss を主語にした読みです。moss は in のかたまりの中の名詞なので、主語になりません。" },
          { t: "The old trees around them take all their water.", why: "本文に、水を取り合うという話はありません。water が出てくるのは、倒れた木が若い木に水と養分を与えるという文です。" },
          { t: "Seeds from the tall trees fall on them.", why: "the tall trees drop a great number of tiny seeds とありますが、これは若い木がどこから来るのかを述べた文です。枯れる理由ではありません。" } ] },
        { type: "multi", q: "According to paragraph [2], what does the trunk of a fallen tree give young trees? Choose all the correct answers.", to: 6, opts: [
          { t: "water", ok: true, why: "Its soft old wood … slowly gives them water and food とあります。them は young trees で、water and food が「何を」に当たります。" },
          { t: "food", ok: true, why: "Its soft old wood … slowly gives them water and food とあります。gives them water and food は S V O O で、them は young trees です。" },
          { t: "a place above the moss", ok: true, why: "It is higher than the moss around it とあります。It は The trunk です。コケより高いので、光が届きやすくなります。" },
          { t: "a lot of new seeds", why: "種を落とすのは the tall trees です。The tall trees drop a great number of tiny seeds の動詞は drop で、その前が主語です。" },
          { t: "shade from the sun", why: "この森の地面はもともと暗く、光が足りません。日かげがほしいという話は、本文にありません。" } ] },
        { type: "order", q: "Put these events in the order in which they happen.", to: 3,
          items: ["An old tree falls.", "Young trees start to grow on the fallen tree.", "The roots of the young trees reach the ground.", "The fallen tree disappears."],
          why: "[2] で木が倒れて若い木の育つ場所になり、[3] で根が地面に届き、その後に丸太がなくなります。The roots … grow down … and … reach the ground では、主語 The roots に動詞が 2 つ付いています。at last it disappears の it は The log です。reach は、前置詞なしで the ground を目的語に取っています。" },
        { type: "choice", q: "What can we learn from the empty space under the roots?", to: 6, opts: [
          { t: "where the old log was", ok: true, why: "shows us the position (of the old log) は S V O O です。us が「だれに」、the position が「何を」に当たります。" },
          { t: "how tall the old tree was", why: "shows us の後ろの目的語は the position（位置）です。木の高さのことは書かれていません。" },
          { t: "where new seeds will fall", why: "the position (of the old log) とあるので、昔あった丸太の位置です。これから種が落ちる場所の話ではありません。" },
          { t: "why the roots are so strong", why: "strongest は、根が地面まで届く木を説明する語です。すき間が、根の強さの理由を示すわけではありません。" } ] },
        { type: "choice", q: "What does the first sentence of paragraph [4] mean?", to: 6, opts: [
          { t: "You may think that a fallen tree does not look nice.", ok: true, why: "a fallen tree＝ugly の関係で、S V O C です。find は「〜だと思う」という意味になります。" },
          { t: "You may discover an ugly tree on the ground.", why: "find を「見つける」と読んでいます。「醜い倒木を見つける」なら、an ugly fallen tree と、ugly が名詞の前に来ます。" },
          { t: "You may make the forest ugly if a tree falls.", why: "文の動詞は find で、make ではありません。木が倒れて森が醜くなるとは書かれていません。" },
          { t: "You may not be able to find any fallen trees.", why: "may は「〜かもしれない」で、この文に not はありません。" } ] },
        { type: "choice", q: "Which sentence best gives the main point of the passage?", to: 3, opts: [
          { t: "In some forests, dead trees help new trees grow.", ok: true, why: "[1] の The reason is a dead tree、[2] の gives young trees a better place、[4] の The death (of one tree) gives many others a start が、同じことを言っています。" },
          { t: "In some forests, moss gives young trees a good home.", why: "a home for new life の主語は it、つまり a fallen tree です。コケの中の若い木は、ほとんどが枯れます。" },
          { t: "Workers should plant young trees in straight lines.", why: "まっすぐな列は、だれも植えていないのにできたものです。植え方をすすめる文ではありません。" },
          { t: "Fallen trees are ugly, so we should take them away.", why: "[4] の 1 文目だけを取った読みです。次の文の however の後ろで、新しい命の家だと述べています。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、内容に合う選択肢を選びます。二次の和訳では、訳を自分で書きます。主語と動詞を取り違えると、残りの単語が合っていても文全体の訳がずれます。主語の後ろに長い説明が付いたり、コンマではさんだ説明が割り込んだりする文が多いので、下の小問で骨組みの取り出し方を練習します。その後の 3 題には、まだ習っていない関係詞なども出てきます。はじめは「骨組み」の段だけを解き、残りは関係詞の単元の後に戻ってきてもかまいません。",
    ids: ["snow", "seed", "noon"],
    bridge: [
      { type: "choice", q: "主語の中心と動詞の組はどれですか。 The first light of the morning on the walls of the old castle draws painters from all over the country.", to: 3, opts: [
        { t: "light と draws", ok: true, why: "The first light (of the morning) (on the walls) (of the old castle) draws painters (from all over the country) と区切ります。draw は「引き寄せる」です。「古い城の壁に当たる朝一番の光にひかれて、国中から画家が集まってくる」という文です。" },
        { t: "castle と draws", why: "draws のすぐ前の名詞に飛びついた読みです。castle は of のかたまりの中にあります。この読みでは、画家を集めるのが城になり、光の話が消えます。" },
        { t: "painters と draws", why: "draw を「絵をかく」と読むと、かくのは画家だと思えます。painters は動詞の後ろにあるので、目的語です。複数なので、主語なら draw になります。" },
        { t: "walls と draws", why: "walls は on のかたまりの中の名詞です。複数なので、draws の s とも合いません。" } ] },
      { type: "choice", q: "コンマではさまれた説明を外して読みます。文の動詞はどれですか。 The wooden bridge, built by two brothers more than a century ago, still carries the children of the village to school.", to: 3, opts: [
        { t: "carries", ok: true, why: "built … ago は、2 つのコンマではさまれた The wooden bridge の説明です。外すと The wooden bridge still carries the children が残ります。「1 世紀以上前に 2 人の兄弟が造ったその木の橋は、今も、学校へ行く村の子どもたちを渡している」という文です。" },
        { t: "built", why: "橋が何かを建てたのではありません。ここの built は「造られた」という意味で、前の bridge を説明しています。これを文の動詞にすると、後ろの carries が余ります。" },
        { t: "still", why: "still は「今もなお」という副詞です。carries を説明しています。" },
        { t: "school", why: "to school は「学校へ」という前置詞のかたまりです。名詞なので、文の動詞ではありません。" } ] },
      { type: "choice", q: "名詞の後ろに、もう 1 組の主語と動詞が続くことがあります。the stories that my grandmother told me は「祖母が私にしてくれた話」です。では、次の文全体の主語の中心と動詞の組はどれですか。 The stories that my grandmother told me in the dark stay with me even now.", to: 3, opts: [
        { t: "stories と stay", ok: true, why: "that から in the dark までが The stories の説明です。外すと The stories stay (with me) even now が残ります。「暗い中で祖母がしてくれた話は、今も私の心に残っている」という文です。" },
        { t: "grandmother と told", why: "that で始まる説明の中の主語と動詞です。これを文全体の骨組みにすると、後ろの stay が余ります。" },
        { t: "grandmother と stay", why: "主語が grandmother なら、stays と s が付くはずです。grandmother と組になる動詞は told です。" },
        { t: "stories と told", why: "話をしたのは祖母です。told の主語は、that のすぐ後ろの my grandmother です。" } ] },
      { type: "choice", q: "What で始まるまとまりが主語になることもあります。what made me happy は「私を幸せにしたもの」です。次の文の主語はどこまでですか。 What surprised the visitors most was the silence of the streets.", to: 3, opts: [
        { t: "What surprised the visitors most", ok: true, why: "was が文の動詞なので、その前までが主語です。「訪れた人たちをいちばん驚かせたのは、通りの静けさだった」という S V C の文です。" },
        { t: "What", why: "What だけを主語にすると、surprised が文の動詞になり、was が余ります。文の最後に「？」もないので、「何が」とたずねる文ではありません。" },
        { t: "the visitors", why: "visitors は複数なので、主語なら were になります。ここでは surprised の目的語です。" },
        { t: "What surprised the visitors most was the silence", why: "was は文の動詞なので、主語には入りません。the silence は、主語とイコールになる補語です。" } ] },
      { type: "choice", q: "骨組みを正しくとらえ、英文にない内容を足していない訳はどれですか。 The sudden silence of the audience made the young singer nervous.", to: 6, opts: [
        { t: "客席が急に静まり返ったので、若い歌手は緊張した。", ok: true, why: "The sudden silence (of the audience) made the young singer nervous は S V O C です。「静けさが歌手を緊張させた」を、「〜ので、歌手は緊張した」と開くと、自然な日本語になります。二次の和訳でよく使う書き方です。" },
        { t: "若い歌手が緊張したので、客席は急に静まり返った。", why: "原因と結果が逆です。主語の「静けさ」が、the young singer＝nervous の状態を作りました。" },
        { t: "客席の人々は急に黙りこみ、緊張した若い歌手を育てた。", why: "主語の中心を audience と読み、nervous を singer の説明にしています。「緊張した若い歌手」なら、the nervous young singer と名詞の前に置きます。" },
        { t: "客席が急に静かになり、若い歌手は不安をかくせなかった。", why: "「かくせなかった」に当たる語が、英文にありません。made … nervous は「緊張させた」までです。原文にないことを足した訳です。" } ] }
    ]
  },

  miss: [
    ["「私はテニスをする」を I am play tennis. と書く", "動詞の場所に入るのは 1 つです。「する」を表す play があるので、am は要りません。「今している」なら I am playing tennis. です。", 0],
    ["「上手に歌う」を sing beautiful と書く", "sing は動詞なので、説明するのは副詞です。She sings beautifully. とします。", 1],
    ["動詞のすぐ前の名詞を、いつも主語だと思う", "前置詞のかたまりをかっこに入れてから、残った名詞を主語にします。The boy with two dogs lives here. の主語は The boy です。", 3],
    ["「駅に着いた」を arrived the station と書く", "arrive は自動詞なので、名詞をすぐ後ろに置けません。arrived at the station か、reached the station とします。", 4],
    ["「悲しそうに見える」を look sadly と書く", "主語の様子を表す語は補語なので、形容詞にします。She looks sad. です。look sadly at the picture なら「悲しそうにその絵を見る」という別の意味になります。", 5],
    ["She made me happy. と She made me a cake. を同じ形だと思う", "後ろの 2 つの間に is を入れて確かめます。me＝happy は成り立つので S V O C、me＝a cake は成り立たないので S V O O です。", 6],
    ["「私のかばんは机の上にある」を There is my bag on the desk. と書く", "There is は、初めて話に出す物を知らせる文です。私のかばんの場所を言うなら、My bag is on the desk. とします。", 7],
    ["discuss about the plan、marry with him、explain me the rule と書く", "discuss the plan、marry him、explain the rule to me が正しい形です。日本語の「について」「と」「に」をそのまま前置詞に置きかえず、動詞ごとに後ろの形を覚えます。", 8]
  ]
});
