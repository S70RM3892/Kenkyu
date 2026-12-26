/* 英語 文の骨組み。英文、設問、解説はすべて自作。事実と語法の確かめは review/michi-eigo-bunkei.md */
MICHI.add({
  sub: "eigo", id: "bunkei", name: "文の骨組み", course: "英文法", order: 10, need: [],
  goal: "英文から主語と動詞を見つけ、前置詞のかたまりを外して、5 つの文型のどれかを言えるようになる。",

  lesson: [
    { name: "「だれが」と「どうする」を並べる",
      body: [
        "この節が終わると、「私は毎朝、牛乳を飲む」のような文を、正しい順番の英語にできます。順番の決まりは「だれが → どうする」です。",
        "The dog chased the cat. は「犬が猫を追った」、The cat chased the dog. は「猫が犬を追った」です。単語は同じです。英語には「が」や「を」がなく、**置く場所が役目を決めます**。",
        "「だれが（何が）」を**主語**（S）、その後ろの「どうする」を**動詞**（V）といい、ふつうの文には 1 組要ります。「忙しい」も I am busy. と主語から言います。この am も動詞です。" ],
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
        { t: "Drink milk every morning.", why: "主語がないので、「毎朝、牛乳を飲みなさい」という命令の文になります。Open the window.（窓を開けて）と同じ形です。「私は」を表す I が要ります。" } ] } },

    { name: "単語の 4 つの仕事",
      body: [
        "I drink water. の water は「水」です。I water the flowers. の water は「水をやる」です。つづりは同じですが、2 つ目は主語 I のすぐ後ろ、つまり動詞の場所にあります。",
        "このように、英語の単語は文の中で仕事を持っています。仕事で分けた単語の種類を**品詞**といいます。はじめに 4 つ覚えます。",
        "**名詞**は、人や物や事がらの名前です。brother、kitchen、「水」の water が名詞です。主語になれるのは名詞です。I、she、it のように、名詞の代わりをする語を代名詞といい、これも主語になれます。**動詞**は、動きや状態を表します。cleans、is、「水をやる」の water が動詞です。動詞のうち、「〜である」「〜にいる」を表す am、is、are、was、were を **be 動詞**、ほかの動詞を**一般動詞**といいます。",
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
        "主語のない文もあります。Open the window.（窓を開けて）のように命令する文では、主語の you を言わず、動詞から始めます。",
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
      { t: "The boy stayed quiet.", ok: true, why: "The boy＝quiet（静かな）の関係です。どちらも S V C の第 2 文型です。「男の子は静かなままだった」です。" },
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
    { id: "dougu", title: "練習台になる散髪", min: 8,
      lead: [
        "You need a haircut before the school photos next Friday. Your friend Nina has sent you a notice from a hair school, with a message.",
        "**Free Haircuts at Mill Street Hair School**",
        "Our evening classes need models! A model sits in the chair, and a student cuts the model's hair for free.",
        "(1) The haircut takes about two hours. Please keep your head still.",
        "(2) The head teacher checks every haircut at the end. If she finds one side longer than the other, she finishes the haircut herself.",
        "(3) There are no sinks in the classroom. Please wash your hair at home before you come.",
        "(4) The students in each class practice only one style. Choose your day from the table, and call us by noon on that day.",
        "**Message from Nina**",
        "Hi! I was a model at this school last month. The boy with the scissors was more nervous than I was. His teacher showed him the same step three times! My mother found my new hair a little short, but I love it.",
        "I know you want to keep your hair long, so choose your day carefully. And don't forget our band practice on Tuesday. It never ends before eight." ],
      table: { cap: "Classes next week, 6:00–8:00 p.m.（この問題のために作った表）", head: ["Day", "Style", "Chairs left"],
        rows: [["Monday", "short cuts, above the ears", "5"], ["Tuesday", "long hair, only the ends", "4"], ["Wednesday", "long hair, only the ends", "2"], ["Thursday", "short cuts, above the ears", "6"]] },
      qs: [
        { type: "choice", q: "What does the head teacher do?", to: 6, opts: [
          { t: "She fixes a haircut when the two sides are different.", ok: true, why: "finds one side longer than the other は、one side＝longer の関係の S V O C です。「片側がもう片側より長いとわかったら」、先生が自分で仕上げます。" },
          { t: "She looks for models with one long side and one short side.", why: "find を「さがす」と読んでいます。longer は one side の様子を表す補語なので、この find は「〜だとわかる」です。" },
          { t: "She cuts the model's hair first, and then a student finishes it.", soto: 1, why: "順番が逆です。A student cuts the model's hair とあり、先生が見るのは at the end（最後）です。" },
          { t: "She teaches the models how to cut their own hair.", soto: 1, why: "models は、いすに座って切ってもらう人です。習っているのは students です。" } ] },
        { type: "choice", q: "What should models do?", to: 7, opts: [
          { t: "Come to the school with clean hair.", ok: true, why: "There are no sinks in the classroom は「教室には流しが 1 つもない」です。髪を洗えないので、家で洗ってから来るように頼んでいます。" },
          { t: "Wash their hair in the classroom.", why: "There are no sinks の no を見落としています。主語の sinks が「1 つもない」と言っている文です。" },
          { t: "Keep looking at the student's hands.", soto: 1, why: "keep your head still は、your head＝still（動かない）の関係で、「頭を動かさないで」です。どこを見るかは書かれていません。" },
          { t: "Call the school two days before the class.", soto: 1, why: "by noon on that day とあります。電話をするのは、選んだ日の正午までです。two は、散髪にかかる時間の数です。" } ] },
        { type: "choice", q: "What does Nina say about her visit to the school?", to: 3, opts: [
          { t: "The student was not calm when he cut her hair.", ok: true, why: "The boy (with the scissors) was more nervous と区切ります。主語は The boy で、はさみを持った男の子が、Nina よりも緊張していました。" },
          { t: "The scissors made her very nervous.", why: "was のすぐ前の scissors を主語にした読みです。scissors は with のかたまりの中の名詞です。複数なので、主語なら were になります。" },
          { t: "The teacher showed her the same step three times.", soto: 1, why: "showed him の him は、The boy です。S V O O の「だれに」は、Nina でなく男の子です。" },
          { t: "Her mother liked her new hair better than she did.", soto: 1, why: "My mother found my new hair a little short は、my new hair＝a little short の関係です。母は「少し短い」と思い、Nina は気に入っています。" } ] },
        { type: "choice", q: "Which is the best day for you?", to: 6, opts: [
          { t: "Monday", why: "表では、耳より上まで切る短い髪の日です。you want to keep your hair long とあり、あなたは髪を長いままにしておきたいのです。" },
          { t: "Tuesday", soto: 1, why: "切り方は合いますが、バンドの練習があります。It never ends before eight なので、6 時からの授業には出られません。" },
          { t: "Wednesday", ok: true, why: "keep your hair long は your hair＝long の関係で、「髪を長いままにしておく」です。毛先だけを切る火曜日と水曜日のうち、火曜日はバンドの練習と重なるので、水曜日が残ります。" },
          { t: "Thursday", why: "金曜日の写真には間に合いますが、短く切る日です。髪を長いままにしておくことができません。" } ] }
      ] },

    { id: "retsu", title: "くぎを 1 本だけ売る店", min: 9,
      lead: [
        "Your group is going to give a short presentation about small stores. You are reading an article from a town magazine.",
        "**One Nail, Please**",
        "The big home center outside Easton sells nails in boxes of one hundred. On Station Street, there is a small store with a different idea. Mr. Bell sells his nails one by one, for two cents each. A customer with a loose chair leg needs only one small screw, and Mr. Bell finds her the right one in a minute.",
        "The drawers along the back wall of the store hold about four thousand kinds of nails, screws, and other small parts. There are no labels on them. “My father left me the store,” Mr. Bell says, “but he didn't leave me a list.” The location of every part is in Mr. Bell's head.",
        "Customers often bring him broken things from home. He never calls a question silly. Last week, a girl with a small metal ring in her hand walked in and asked, “What is this?” It was a part of her grandmother's lamp. Mr. Bell drew her a picture of the lamp and showed her the place for the ring. She went home and fixed the lamp herself. The store made no money from her visit.",
        "Why do people still come to this store? I asked sixty customers for their main reason. Their answers are in the table. The low prices of the big store do not worry Mr. Bell. “A box of nails never asks you about your chair,” he says. Good advice is the best thing in his store, and you will not find it on any shelf." ],
      table: { cap: "Main reasons of the sixty customers（店と数は、この問題のために作ったもの）", head: ["Reason", "Customers"],
        rows: [["I can get good advice.", "33"], ["I can buy just one.", "16"], ["It is near my home.", "8"], ["The prices are low.", "3"]] },
      qs: [
        { type: "choice", q: "How does Mr. Bell find the right part for a customer?", to: 2, opts: [
          { t: "He remembers where each part is.", ok: true, why: "The location（場所）が主語の中心で、The location (of every part) is (in Mr. Bell's head) と区切ります。「どの部品の場所も、Mr. Bell の頭の中にある」、つまり全部覚えています。" },
          { t: "He reads the labels on the drawers.", soto: 1, why: "There are no labels on them とあります。them は The drawers で、札は 1 枚も付いていません。" },
          { t: "He looks at a list from his father.", soto: 1, why: "he didn't leave me a list とあります。父が残したのは店で、一覧は残していません。" },
          { t: "He asks the big store about it.", soto: 1, why: "大きな店は、くぎを箱で売る店として比べられているだけです。たずねる話はありません。" } ] },
        { type: "choice", q: "What did Mr. Bell do for the girl with the ring?", to: 6, opts: [
          { t: "He helped her understand where the ring should go.", ok: true, why: "drew her a picture of the lamp も showed her the place for the ring も S V O O です。ランプの絵をかいて、輪の入る場所を教えました。" },
          { t: "He drew a picture of the girl with her lamp.", why: "drew her だけで切ると「彼女をかいた」になります。後ろに a picture of the lamp が続くので、「彼女に、ランプの絵をかいてあげた」です。" },
          { t: "He fixed the lamp for her grandmother.", soto: 1, why: "fixed the lamp の主語は She、つまり女の子です。herself は「自分で」です。" },
          { t: "He sold her a new part for the lamp.", soto: 1, why: "輪は、女の子が手に持ってきた物です。The store made no money とあるので、何も売っていません。" } ] },
        { type: "choice", q: "Which is the writer's opinion, not a fact?", to: 5, opts: [
          { t: "Good advice is the best thing in Mr. Bell's store.", ok: true, why: "the best は、よいか悪いかの判断を表す語です。Good advice＝the best thing だというのは、書き手の考えです。" },
          { t: "Mr. Bell sells his nails for two cents each.", soto: 1, why: "いくらで売っているかは、店に行けば確かめられる事実です。" },
          { t: "The big store sells nails in boxes of one hundred.", soto: 1, why: "売り方を述べた事実です。よいか悪いかは言っていません。" },
          { t: "More than half of the sixty customers come for advice.", soto: 1, why: "表では 60 人のうち 33 人です。数えた結果なので、事実です。" } ] },
        { type: "choice", q: "Your group made four notes for the presentation. Which one is wrong and should be removed?", to: 3, opts: [
          { t: "Mr. Bell worries about the big store's low prices.", ok: true, why: "The low prices (of the big store) do not worry Mr. Bell の動詞は worry で、ここでは「〜を心配させる」という他動詞です。安い値段は、Mr. Bell を心配させていません。このメモは本文と逆です。" },
          { t: "Mr. Bell never tells customers that their questions are silly.", soto: 1, why: "本文と合います。He never calls a question silly は a question＝silly の関係で、「質問をばかげていると言うことは、決してない」です。" },
          { t: "Only a few customers come mainly for low prices.", soto: 1, why: "本文の表と合います。The prices are low. と答えたのは、60 人のうち 3 人です。" },
          { t: "Mr. Bell got the store from his father.", soto: 1, why: "本文と合います。My father left me the store は S V O O で、「父は私に店を残した」です。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、内容に合う選択肢を選びます。二次の和訳では、訳を自分で書きます。主語と動詞を取り違えると、残りの単語が合っていても文全体の訳がずれます。主語の後ろに長い説明が付いたり、コンマではさんだ説明が割り込んだりする文が多いので、先に骨組みを取り出します。和文英訳では、日本文に書かれていない主語を立ててから、動詞の後ろの並べ方を決めます。",
    ids: ["beans", "seaside", "amy", "toby", "k-shinbun"],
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
