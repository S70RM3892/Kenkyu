/* 英語 受け身。英文、設問、解説、図はすべて自作。語法の確かめと答えは review/michi-eigo-tai.md */
{
const { make, seg, txt } = FIGS.kit;

/* 図：前の文に出たものが、次の文のどこに出てくるか。赤い語どうしを線で結ぶ。[文字, 赤か] */
FIGS.taitsunagu = host => {
  const S = {
    t: { a: [["Our town has ", 0], ["a small theater", 1], [".", 0]], act: [["Ms. Ogawa designed ", 0], ["it", 1], [".", 0]], pas: [["It", 1], [" was designed by Ms. Ogawa.", 0]] },
    o: { a: [["Ms. Ogawa", 1], [" teaches art.", 0]], act: [["She", 1], [" designed our theater.", 0]], pas: [["Our theater was designed by ", 0], ["her", 1], [".", 0]] } };
  const good = st => (st.m === "t") === (st.v === "pas");
  return make(host, { id: "taitsunagu", label: "2 つの英文を上下に並べた図。1 文目に出たものと、2 文目で同じものを指す語を線で結ぶ。話の中心と、2 文目の形を選べる", h: 186, state: { m: "t", v: "act" },
    controls: [{ type: "choice", id: "m", label: "1 文目の話", options: [["t", "劇場の話"], ["o", "小川先生の話"]] }, { type: "choice", id: "v", label: "2 文目の形", options: [["act", "能動"], ["pas", "受け身"]] }],
    draw(x, w, h, st, c) {
      const fam = x.font.replace(/^.*?px\s*/, ""), P = 10, z = w < 340 ? 16 : 18, wide = (t, b) => { x.font = (b ? "bold " : "") + z + "px " + fam; return x.measureText(t).width; };
      const row = (L, y) => { let q = P, at = null; for (const [t, on] of L) { const W = wide(t, on); if (on) { x.fillStyle = c.redfill; x.fillRect(q - 3, y - 15, W + 6, 30); at = [q, W]; } txt(x, t, [q, y], on ? c.red : c.ink, { b: on, s: z }); q += W; } return at; };
      txt(x, "1 文目", [P, 14], c.sub, { s: 13 }); const a = row(S[st.m].a, 42), b = row(S[st.m][st.v], 142), on = good(st);
      seg(x, [a[0] + a[1] / 2, 59], [b[0] + b[1] / 2, 125], c.red, on ? 3 : 2, on ? null : [5, 5]);
      txt(x, "2 文目", [P, 172], c.sub, { s: 13 });
    },
    read: st => st.m === "t"
      ? (st.v === "pas" ? "劇場の話が、It で始まる文にそのまま続く。設計した人は、新しいこととして最後に出る。" : "2 文目が、初めて聞く Ms. Ogawa で始まる。劇場の話の続きだとわかるのは、最後の it まで読んだとき。")
      : (st.v === "act" ? "小川先生の話が、She で始まる文にそのまま続く。したことは、新しいこととして後ろに出る。" : "2 文目が Our theater で始まり、話が劇場に移ったように見える。先生の続きだとわかるのは、最後の her を読んだとき。") });
};
FIG_TASKS.taitsunagu = ["「劇場の話」のまま能動と受け身を切りかえ、赤い線の先が 2 文目の前にあるか後ろにあるかを比べる", "「小川先生の話」に変え、線の先が 2 文目の先頭に来るのはどちらの形かを確かめる"];

MICHI.add({
  sub: "eigo", id: "tai", name: "受け身", course: "英文法", order: 40, need: ["jodoushi"],
  goal: "前の文とのつながりから能動と受け身のどちらで言うかを選び、時や助動詞の付いた受け身を正しく読み書きできるようになる。",

  lesson: [
    { name: "される側から言う",
      body: [
        "「祖父がこの木を植えた」は、My grandfather planted this tree. です。同じことを木のほうから「この木は祖父に植えられた」と言うと、This tree was planted by my grandfather. となります。",
        "起きたことは 1 つです。違うのは、どちらを主語にしたかです。する側を主語にしたふつうの文を**能動**の文、される側を主語にして「〜される」と言う文を**受け身**の文といいます。",
        "受け身の動詞は「**be 動詞＋過去分詞**」です。過去分詞は、現在完了で使った、plant-planted-planted、write-wrote-written の 3 番目の形です。する人を言うときは、後ろに by を付けて置きます。",
        "いつのことかは、be 動詞が表します。This room is cleaned every day.（毎日掃除される）、This room was cleaned yesterday.（昨日掃除された）です。否定は be の後ろに not を置いて It was not cleaned.、疑問文は be を前に出して Was it cleaned? とします。",
        "受け身の主語になるのは、能動の文の目的語です。planted this tree の this tree が前に出ました。He arrived. のように目的語のない動詞は、前に出すものがないので、受け身にできません。",
        "過去分詞は、前の語と組にして読みます。is cleaning は「掃除している」、has cleaned は「掃除した」、is cleaned は「掃除される」です。be＋過去分詞だけが、「される」側の話です。" ],
      ex: { q: "英語にしなさい。 (1) この橋は、毎年ペンキを塗られる。 (2) その歌は、英語で書かれたのですか。",
        steps: [
          ["(1) This bridge is painted every year.", "橋は塗られる側です。毎年のことなので、be 動詞は is です。だれが塗るかは、日本語にもないので書きません。"],
          ["(2) Was the song written in English?", "歌は書かれる側です。過去のことなので was を使い、疑問文なので前に出します。write の過去分詞は written です。"] ],
        a: "(1) This bridge is painted every year.　(2) Was the song written in English?" },
      check: { type: "choice", q: "「祖母の腕時計は、スイスで作られた」 （　）に入る語句はどれですか。 My grandmother's watch (　) in Switzerland.", to: 0, opts: [
        { t: "was made", ok: true, why: "腕時計は作られる側です。過去のことなので was＋過去分詞にします。" },
        { t: "made", why: "made だけだと過去形で、「腕時計が何かを作った」という能動の文になります。" },
        { t: "was making", why: "「腕時計が何かを作っている途中だった」となります。be＋ing は、する側の話です。" },
        { t: "has made", why: "have＋過去分詞は「もう作った」という能動です。作られる側なら、be が要ります。" } ] } },

    { name: "受け身を選ぶわけ",
      body: [
        "能動でも受け身でも言えるとき、どちらを選ぶのでしょうか。決め手は、**前の文から、話がどうつながるか**です。",
        "町の劇場の話をしているとします。Our town has a small theater. の次は、It was designed by Ms. Ogawa. と続けると読みやすくなります。劇場の話が It でそのまま続き、設計した人は、新しいこととして最後に出ます。",
        "小川先生の話をしているなら、逆です。Ms. Ogawa teaches art. の次は、She designed our theater. と能動で続けます。英文は、**もう出たものから始めて、新しいことを後ろに置く**と、話がつながりやすくなります。される側がもう出ているとき、それを主語に置くために受け身を使います。",
        "2 つ目のわけは、**する人を言わなくてよい**ことです。だれがしたかわからない（My lunch was stolen. 弁当が盗まれた）、だれでもよい（Rice is grown in this area. この辺りでは米が作られる）、言わなくてもわかる（The thief was caught. どろぼうが捕まった）といった場合です。",
        "その代わり、受け身の文では、だれがしたかが隠れることがあります。花びんを割った人が The vase was broken. とだけ言えば、うそは言っていませんが、大事なことが抜けています。読むときは、「だれが」が書いてあるか、なくてもわかるかを確かめます。",
        "この 2 つのどちらにも当てはまらなければ、能動で書きます。受け身に書きかえられるというだけでは、受け身を選ぶわけになりません。" ],
      fig: "taitsunagu",
      ex: { q: "1 文目に続けるなら、どちらがよくつながりますか。わけも言いなさい。 (1) I bought an old desk at the market. (It was made / Someone made it) about a hundred years ago. (2) My aunt is a carpenter（大工）. (This house was built by her. / She built this house.)",
        steps: [
          ["(1) It was made", "机の話の続きです。もう出た机を It で受けて主語にします。作った人はわからないので、Someone と言っても、伝わることは増えません。"],
          ["(2) She built this house.", "おばの話の続きです。おばを She で受けて主語にすると、能動になります。"] ],
        a: "(1) It was made about a hundred years ago.「市場で古い机を買った。100 年ほど前に作られたものだ」　(2) She built this house.「おばは大工だ。この家を建てたのは、おばだ」" },
      check: { type: "choice", q: "Our school has a large old piano. It was given to us by a hospital in 1985. 2 文目が受け身になっているわけとして、いちばん合うものはどれですか。", to: 1, opts: [
        { t: "ピアノの話の続きなので、ピアノを主語に置いた。", ok: true, why: "1 文目の a large old piano を It で受けています。新しく出てくる a hospital は、後ろに置かれています。" },
        { t: "だれがくれたのかが、わからないから。", why: "by a hospital とあり、くれた相手は書かれています。" },
        { t: "1985 年という、昔のことだから。", why: "昔のことでも、能動で言えます。いつのことかと、受け身を選ぶことは関係がありません。" },
        { t: "病院の話の続きなので、病院を目立たせた。", why: "病院は、2 文目で初めて出てきます。1 文目は、学校のピアノの話です。" } ] } },

    { name: "by とほかの前置詞",
      body: [
        "受け身の文の多くには、by が付きません。English is spoken in many countries.（英語は多くの国で話されている）に by people を足しても、新しいことは何も伝わりません。by someone や by them も同じです。",
        "by を付けるのは、**する人が、聞く人の知りたい新しいことのとき**です。This song was written by a ten-year-old girl.（この歌は 10 歳の女の子が書いた）では、by の後ろがいちばん伝えたい所です。",
        "使った道具には with を付けます。The rope was cut with a knife.（ロープはナイフで切られた）です。",
        "ほかの前置詞と組になる言い方は、かたまりで覚えます。be covered with snow（雪におおわれている）、be filled with water（水でいっぱいだ）、be interested in music（音楽に興味がある）、be surprised at the news（知らせに驚く。by も使います）。",
        "be made of と be made from は、材料の残り方で使い分けるのが目安です。見て材料がわかるなら of で、This bench is made of stone.（石でできている）、形が変わっていれば from で、Cheese is made from milk.（チーズは牛乳から作られる）です。",
        "be known は、後ろの語で意味が変わります。**to** は知っている人（He is known to everyone here. ここではだれもが彼を知っている）、**for** は有名な理由（The town is known for its hot springs. 温泉で有名だ）、**as** は呼び名や立場（She is known as a good cook. 料理上手として知られている）です。" ],
      ex: { q: "（　）に前置詞を入れなさい。 (1) The path was covered (　) yellow leaves. (2) Paper is made (　) wood. (3) Her name is known (　) all the children in the village.",
        steps: [
          ["(1) with", "葉は、道をおおっている物です。be covered with で覚えます。"],
          ["(2) from", "紙を見ても、木の形は残っていません。材料が変わったので from です。"],
          ["(3) to", "all the children は、名前を知っている人たちです。"] ],
        a: "(1) with「小道は黄色い葉におおわれていた」　(2) from「紙は木から作られる」　(3) to「村の子どもはみんな、彼女の名前を知っている」" },
      check: { type: "choice", q: "「その島は、美しい夕日で知られている」 （　）に入る語はどれですか。 The island is known (　) its beautiful sunsets.", to: 2, opts: [
        { t: "for", ok: true, why: "夕日は、島が有名な理由です。" },
        { t: "to", why: "to の後ろは、知っている人です。「夕日が島を知っている」ことになります。" },
        { t: "as", why: "as の後ろは、呼び名や立場です。「島＝夕日」ではありません。" },
        { t: "with", why: "be covered with や be filled with につられています。有名な理由は for で表します。" } ] } },

    { name: "時と助動詞",
      body: [
        "駅のエレベーターの前に、3 通りの札があるとします。It **will be** repaired.（これから修理される）、It **is being** repaired.（修理されている途中だ）、It **has been** repaired.（もう修理された）。もう直っているのは、最後の札のときだけです。",
        "3 つとも、終わりは repaired です。受け身では、時や助動詞の情報を be の側が全部引き受け、過去分詞は変わりません。",
        "作り方は、時制や助動詞の単元と同じです。is cleaned の be を、前の語に合わせて変えます。\n**進行形** be＋ing なので、is **being** cleaned\n**完了形** have＋過去分詞なので、has **been** cleaned\n**助動詞** 後ろはもとの形なので、will **be** cleaned、must **be** cleaned",
        "過去の推量は、助動詞＋have＋過去分詞でした。この過去分詞の所に been が入り、The lock may have **been** changed.（かぎは取りかえられたのかもしれない）となります。",
        "否定の not は、先頭の語の後ろです。has not been cleaned、must not be opened、cannot be used となります。",
        "The shop is closed. には、2 つの読み方があります。The shop is closed at six every day. は「毎日 6 時に閉められる」という動作、The shop is closed now. は「今は閉まっている」という状態です。時を表す語や、前後の話で見分けます。動作だとはっきり言うために、会話では get を使って The window got broken.（窓が割れた）とすることもあります。" ],
      ex: { q: "英語にしなさい。 (1) 体育館は今、ペンキを塗っているところだ。（The gym を主語に） (2) この手紙は、まだだれにも読まれていない。",
        steps: [
          ["(1) The gym is being painted now.", "体育館は塗られる側で、今その途中です。is の後ろを being painted にします。"],
          ["(2) This letter has not been read by anyone yet.", "今までに読まれていないので、完了形です。has not been read とします。read の過去分詞は、つづりが同じ read です。"] ],
        a: "(1) The gym is being painted now.　(2) This letter has not been read by anyone yet." },
      check: { type: "word", q: "「試験の結果は、明日送られる」 （　）に、will を使い、send を正しい形にして、3 語で入れなさい。 The test results (　) tomorrow.", ans: ["will be sent"], to: 3,
        traps: [["will send", "「結果が何かを送る」という能動になります。結果は送られる側なので、be が要ります。"], ["will sent", "will の後ろは動詞のもとの形です。過去分詞の前に be を置きます。"], ["will be send", "be の後ろは過去分詞です。send-sent-sent と変わります。"], ["will been sent", "been は have の後ろの形です。will の後ろは be です。"], ["will be sending", "「結果が何かを送っている途中だ」となります。送られる側なら sent です。"]],
        after: "助動詞の後ろは be、その後ろは過去分詞です。will be sent となります。" } },

    { name: "目的語と補語",
      body: [
        "My uncle gave me this camera. には、目的語が 2 つあります。me と this camera です。どちらも、受け身の主語になれます。",
        "自分の話をしているなら I was given this camera by my uncle.、カメラの話をしているなら This camera was given to me by my uncle. です。ここでも、もう出たほうを主語にします。カメラを主語にしたときは、人の前に to を付けます。",
        "人を主語にすると、**過去分詞の後ろに、もう 1 つの目的語が残ります**。She was shown the photo.（彼女はその写真を見せてもらった）、We were taught the song.（私たちはその歌を教わった）です。",
        "tell 人 that 〜（人に〜と言う）も、人を主語にして **be told that 〜** とします。I was told that the bus was late. は「バスは遅れていると言われた」です。say は人を目的語に取らないので、I was said that とは言えません。",
        "buy や make は「人のために」なので、ふつう物を主語にして、This cake was made for me. とします。",
        "We call the cat Momo. の目的語は the cat で、Momo は補語です。前に出るのは目的語だけなので、The cat is called Momo. となり、補語は後ろに残ります。She left the door open.（ドアを開けたままにした）なら、The door was left open. です。" ],
      ex: { q: "英語にしなさい。 (1) 私たちは、その店は 8 時に開くと言われた。 (2) その赤ちゃんは、ハルと名付けられた。",
        steps: [
          ["(1) We were told that the shop opened at eight.", "tell us that 〜 の us が前に出ます。that から後ろは、そのまま残ります。言われたのは過去なので、opens を opened にずらしています。"],
          ["(2) The baby was named Haru.", "name the baby Haru の the baby が前に出ます。補語の Haru は残ります。前置詞は要りません。"] ],
        a: "(1) We were told that the shop opened at eight.　(2) The baby was named Haru." },
      check: { type: "choice", q: "「生徒は 1 人ずつ、新しい地図を渡された」 （　）に入る語句はどれですか。 Each student (　) a new map.", to: 4, opts: [
        { t: "was given", ok: true, why: "give each student a new map の each student が主語になり、a new map が後ろに残っています。" },
        { t: "gave", why: "「生徒が地図を渡した」という能動です。渡す側と渡される側が逆になります。" },
        { t: "was given to", why: "to が付くのは、物を主語にした A new map was given to each student. のときです。" },
        { t: "was giving", why: "「生徒が地図を渡している途中だった」となります。生徒は渡される側です。" } ] } },

    { name: "2 語以上の動詞",
      body: [
        "Everyone laughed at me.（みんなが私を笑った）の受け身は、I was laughed at by everyone. です。at が残り、by と並びます。",
        "laugh だけでは「笑う」で、「〜を笑う」相手を置けません。laugh at の 2 語で 1 つの動詞と考えます。前に出たのは me だけなので、**動詞の残りの語は、もとの場所に残ります**。",
        "よく使うものを挙げます。speak to（話しかける）、look after と take care of（世話をする）、bring up（育てる）、put off（延期する）、call off（中止する）、turn down（断る）です。",
        "The baby is taken care of by his aunt.（赤ちゃんは、おばが世話をしている）のように、3 語でも同じです。",
        "読むときは、at by や of by のような並びが目印です。能動に戻して、主語を動詞の後ろに入れてみます。laughed at me と、収まる場所が見つかります。",
        "動詞と前置詞が並べば、いつでもできるわけではありません。We arrived at the station. を The station was arrived at. とは、ふつう言いません。上に挙げたもののように、2 語で「笑う」「世話をする」という 1 つの動作になるものに使います。" ],
      ex: { q: "英語にしなさい。 (1) 試合は、雨のために延期された。（put off を使う） (2) その犬は、近所の人が世話をしている。（The dog を主語に、look after を使う）",
        steps: [
          ["(1) The game was put off because of the rain.", "put the game off の the game が前に出て、off は残ります。put の過去分詞は put です。"],
          ["(2) The dog is looked after by a neighbor.", "look after the dog の the dog が前に出ます。after を残し、その後ろに by を置きます。"] ],
        a: "(1) The game was put off because of the rain.　(2) The dog is looked after by a neighbor." },
      check: { type: "word", q: "「私は電車の中で、知らない人に話しかけられた」 （　）に、speak を正しい形にして、3 語で入れなさい。 I was (　) a stranger on the train.", ans: ["spoken to by"], to: 5,
        traps: [["spoken by", "「知らない人に話された」となり、私が言葉のように話されたことになります。speak to me の to を残します。"], ["spoke to by", "spoke は過去形です。be の後ろは過去分詞の spoken です。"], ["speaking to by", "「話しかけていた」という能動の形です。話しかけられる側なので、過去分詞にします。"], ["spoken by to", "to は speak と組なので、by より前に残ります。"], ["spoken to", "する人を示す by がありません。a stranger が何をした人なのか、つながらなくなります。"]],
        after: "A stranger spoke to me. の me が前に出た文です。spoken to までが動詞で、その後ろに by a stranger が続きます。" } },

    { name: "〜と言われている",
      body: [
        "「この湖は凍らないと言われている」は、People say that this lake never freezes. と言えます。言っているのがだれかは大事でないので、受け身にもします。形は 2 つあります。",
        "1 つ目は **It is said that 〜** です。It is said that this lake never freezes. となります。先頭の It は主語の場所をうめる語で、中身は that の後ろにあります。",
        "2 つ目は、湖を主語にします。**主語＋is said to＋動詞のもとの形**で、This lake is said never to freeze. となります。湖の話の続きなら、こちらのほうが前の文とつながります。",
        "believe（信じる）、think（考える）、expect（予想する）、know（知っている）も、同じ 2 つの形を取ります。He is believed to be in Canada.（彼はカナダにいると信じられている）、The bus is expected to arrive at noon.（バスは正午に着く見込みだ）です。",
        "言われている中身が前のことなら、to の後ろを have＋過去分詞にします。The tower is said to have been built in one night. は「その塔は、一晩で建てられたと言われている」です。言われているのは今、建てられたのは昔です。",
        "2 つの形を混ぜて This lake is said that … とはしません。that を使うなら、主語は It です。",
        "読むときは、書き手が確かめた事実とは分けて受け取ります。is said to は、「そういう話がある」ところまでしか言っていません。" ],
      ex: { q: "2 通りの受け身で言いかえなさい。 People say that the old man knows every tree in the forest.",
        steps: [
          ["It is said that the old man knows every tree in the forest.", "It で始めれば、that から後ろはそのままです。"],
          ["The old man is said to know every tree in the forest.", "老人を主語にします。that と he の文は使えないので、to＋もとの形にします。knows は know に戻ります。"] ],
        a: "It is said that the old man knows every tree in the forest. / The old man is said to know every tree in the forest.「その老人は、森の木を 1 本残らず知っていると言われている」" },
      check: { type: "choice", q: "「彼女は 5 つの言語を話すと言われている」 （　）に入る語句はどれですか。 She (　) five languages.", to: 6, opts: [
        { t: "is said to speak", ok: true, why: "人を主語にしたので、is said to＋もとの形です。It is said that she speaks five languages. と同じ内容です。" },
        { t: "is said that she speaks", why: "2 つの形が混ざっています。that を続けるなら、主語を It にします。" },
        { t: "says to speak", why: "「彼女が言う」という能動になります。言っているのは、まわりの人です。" },
        { t: "is said speaking", why: "is said の後ろは to＋もとの形です。ing の形は続けられません。" } ] } },

    { name: "能動で言う動詞",
      body: [
        "日本語で「〜される」「行われる」と言っても、英語では能動にする動詞があります。「駅前で事故が起きた」は An accident happened in front of the station. です。was happened とは言えません。",
        "happen は、目的語を取らない自動詞だからです。occur（起こる）、take place（行われる）、appear（現れる）、disappear（消える）も同じです。「祭りは 8 月に行われる」は The festival takes place in August. です。目的語を取る hold（開く）を使うなら、The festival is held in August. と受け身になります。",
        "状態を表す動詞にも、ふつう受け身にしないものがあります。She resembles her mother.（母親に似ている）、I have two bikes.（2 台持っている）、This bag belongs to me.（私のものだ）などです。",
        "物が主語でも、能動で言えることがあります。The door opened. は「ドアが開いた」、This book sells well. は「この本はよく売れる」です。だれがするかには触れず、物の様子や性質を言っています。",
        "逆に、日本語は「〜する」なのに、英語は受け身の形になるものがあります。I was born in May.（5 月に生まれた）、He was injured in the game.（試合でけがをした）、The train was delayed.（電車が遅れた）です。injure は「けがをさせる」、delay は「遅らせる」という他動詞なので、本人や電車はされる側になります。be surprised（驚く）も、「驚かせる」の受け身です。",
        "迷ったら、その動詞（laugh at のような組なら、組の全体）が目的語を取るかを辞書で確かめます。取らなければ、受け身にはなりません。" ],
      ex: { q: "英語にしなさい。 (1) その古い塔は、1950 年代に姿を消した。（disappear を使う） (2) 3 人の乗客が、その事故でけがをした。（injure を使う）",
        steps: [
          ["(1) The old tower disappeared in the 1950s.", "disappear は「消える」という自動詞です。目的語を取らないので、能動で言います。"],
          ["(2) Three passengers were injured in the accident.", "injure は「けがをさせる」です。乗客はけがをさせられた側なので、受け身にします。"] ],
        a: "(1) The old tower disappeared in the 1950s.　(2) Three passengers were injured in the accident." },
      check: { type: "choice", q: "正しい英文はどれですか。", to: 7, opts: [
        { t: "Something strange happened at school today.", ok: true, why: "happen は「起こる」という自動詞なので、能動で言います。「今日、学校で不思議なことが起きた」です。" },
        { t: "The moon was disappeared behind the clouds.", why: "disappear は「消える」という自動詞です。The moon disappeared … とします。" },
        { t: "This red bicycle is belonged to my sister.", why: "belong to は「〜のものだ」という状態を表します。This red bicycle belongs to my sister. とします。" },
        { t: "The school festival was taken place in May.", why: "take place は 2 語で「行われる」という能動の言い方です。took place か、hold を使って was held とします。" } ] } },

    { name: "訳すとき、書くとき",
      body: [
        "受け身を全部「〜される」と訳すと、ぎこちない日本語になります。はじめは「〜される」で意味を取り、だれが何をされるのかを決めます。その後で、次の 3 つを試します。",
        "**(1) 能動で言う** Stars can be seen from this window. →「この窓から星が見える」\n**(2)「〜てある」「〜ている」にする** The answers are written on the last page. →「答えは最後のページに書いてある」\n**(3)「〜してもらう」「教わる」「聞く」など、受ける側の動詞にする** I was taught French by my aunt. →「おばにフランス語を教わった」",
        "言い方を変えても、する側とされる側は入れかえません。また、だれがしたのか書かれていないときは、「だれかが」「彼が」と人を勝手に足さず、(2) のように言います。",
        "書くときは、日本語の「〜られる」を 1 つずつ疑います。「弟にケーキを食べられた」は、My brother ate my cake. です。I was eaten my cake とは言えません。ate の目的語はケーキで、私は目的語ではないからです。日本語では、困った人を主語にして「〜られた」と言えますが、英語の受け身にはその使い方がありません。",
        "「雨に降られた」も、rain に目的語がないので同じ形にはできません。I was caught in the rain.（雨につかまった）のように、別の動詞を選びます。",
        "形が決まらないときは、順に考えます。**(1)** される側は、前の文でもう出ているか。**(2)** する人は、言わなくてよいか。どちらかに当てはまれば受け身、当てはまらなければ能動です。" ],
      ex: { q: "自然な日本語にしなさい。 Nothing was left on the table except a short note. It was written in pencil.（except：〜のほかに）",
        steps: [
          ["意味を取る：何も残されていなかった。書き置きは、鉛筆で書かれていた", "It は a short note です。だれが残し、だれが書いたのかは、書かれていません。"],
          ["1 文目：「残っていなかった」", "机の上の様子を言っています。「残されて」より「残って」のほうが自然です。"],
          ["2 文目：「書いてあった」", "書いた人がわからないので、人を足しません。「〜てある」が合います。"] ],
        a: "「テーブルの上には、短い書き置きのほかに何も残っていなかった。鉛筆で書いてあった」" },
      check: { type: "choice", q: "「妹に日記を読まれた」を表す正しい英文はどれですか。", to: 8, opts: [
        { t: "My sister read my diary.", ok: true, why: "読んだのは妹、読まれたのは日記です。日記を主語にして My diary was read by my sister. と言うこともできます。" },
        { t: "I was read my diary by my sister.", why: "日本語の「私は〜読まれた」をそのまま写しています。read の目的語は日記で、私ではありません。" },
        { t: "My sister was read by my diary.", why: "読む側と読まれる側が逆です。「日記が妹を読んだ」ことになります。" },
        { t: "My diary read my sister.", why: "能動なので、「日記が妹を読んだ」という文になります。" } ] } }
  ],

  points: [
    ["受け身は be 動詞＋過去分詞。主語になるのは、能動の文の目的語。", "目的語を取らない happen、disappear、take place などでは作れません。いつのことかは be が表します。"],
    ["される側がもう話に出ているか、する人を言わなくてよいなら、受け身。", "どちらも当てはまらなければ、能動で書きます。英文は、もう出たものから始め、新しいことを後ろに置くとつながります。"],
    ["by は、する人が新しく伝えたいことのときだけ付ける。", "道具は with です。be known to（人）、for（理由）、as（呼び名）や、be covered with は、かたまりで覚えます。"],
    ["これからは will be done、途中は is being done、済んだら has been done。", "変わるのは be のほうで、過去分詞はそのままです。昔のことの推量は may have been done とします。"],
    ["目的語が 2 つなら、残りは後ろに残る。I was given a map. / I was told that 〜", "人を主語にするとき、to は付けません。「〜と言われた」は was told that で、was said that とは言えません。"],
    ["laugh at、look after などは、前置詞や副詞を残す。", "I was laughed at by everyone. のように、by と並びます。能動に戻すと、残す語がわかります。"],
    ["「〜と言われている」は、It is said that 〜 か、主語＋is said to do。", "前のことなら to have＋過去分詞です。この 2 つの形は混ぜられません。"],
    ["日本語の「〜られる」と、英語の受け身は一致しない。", "和訳では「〜てある」「見える」「教わる」なども使います。「〜に…を食べられた」のような文は、食べた人を主語にした能動で書きます。"]
  ],

  basic: [
    { type: "word", q: "「この物語は、今も多くの国で読まれている」 （　）に read を使い、2 語で入れなさい。 This story (　) in many countries even now.", ans: ["is read"], to: 0,
      traps: [["reads", "「物語が読む」という能動になります。物語は読まれる側なので、be 動詞が要ります。"], ["is reading", "「物語が何かを読んでいる」となります。読まれる側なら、過去分詞にします。"], ["was read", "even now（今も）があるので、今のことです。"], ["is readed", "read の過去分詞は、つづりが同じ read です。"], ["are read", "主語の This story は 1 つなので、is にします。"]],
      after: "物語は読まれる側で、今も続いていることなので、is＋過去分詞です。read は、もとの形も過去分詞も同じつづりです。" },
    { type: "choice", q: "話がつながるように、A と B に入る組はどれですか。 Near my school, there is a tiny museum. It ( A ) by three sisters in 1988. They ( B ) every weekend for two years to finish it.", to: 1, opts: [
      { t: "A: was built　B: worked", ok: true, why: "2 文目は博物館の話の続きで、It は建てられる側です。3 文目は、2 文目の終わりに出た three sisters を They で受け、働いた側を主語にしています。" },
      { t: "A: was built　B: were worked", why: "A は合っています。姉妹は働く側で、work は「働く」という目的語のない動詞なので、受け身にしません。" },
      { t: "A: built　B: worked", why: "B は合っています。A を built にすると、「博物館が何かを建てた」となり、by three sisters ともつながりません。" },
      { t: "A: built　B: were worked", why: "2 つとも、する側とされる側が逆です。建てられたのが博物館、働いたのが姉妹です。" } ] },
    { type: "choice", q: "by から後ろの語句を消しても、伝わることがほとんど変わらない文はどれですか。", to: 2, opts: [
      { t: "My umbrella was taken by someone.", ok: true, why: "「だれかが」は、言わなくてもわかります。My umbrella was taken. で足ります。" },
      { t: "This picture was painted by a six-year-old girl.", why: "6 歳の女の子がかいたことが、いちばん伝えたい新しいことです。消すと、それがなくなります。" },
      { t: "The lost dog was found by a taxi driver.", why: "見つけた人がだれかという、新しい情報が消えてしまいます。" },
      { t: "The letter was written by the king himself.", why: "himself が「王が自分で」と強めています。消すと、この文で伝えたいことが残りません。" } ] },
    { type: "choice", q: "「朝起きると、庭は雪におおわれていた」 （　）に入る語はどれですか。 When I got up, the garden was covered (　) snow.", to: 2, opts: [
      { t: "with", ok: true, why: "おおっている物には with を付けます。be covered with で覚えます。" },
      { t: "of", why: "be made of の of と混ざっています。雪は、庭の材料ではありません。" },
      { t: "for", why: "be known for の for と混ざっています。雪は、有名な理由ではありません。" },
      { t: "to", why: "be known to の to と混ざっています。雪は、何かを知っている人ではありません。" } ] },
    { type: "word", q: "「私の自転車は今、修理されている途中だ」 （　）に repair を正しい形にして、3 語で入れなさい。 My bike (　) now.", ans: ["is being repaired"], to: 3,
      traps: [["is repairing", "「自転車が何かを修理している」という能動です。修理される側なので、being＋過去分詞にします。"], ["is been repaired", "been は have の後ろの形です。be の後ろで途中を表すのは being です。"], ["has been repaired", "「もう修理された」となります。今は途中なので、being を使います。"], ["is repaired", "2 語です。途中だということを表す being が抜けています。"], ["will be repaired", "「これから修理される」となります。now（今）と合いません。"]],
      after: "進行形は be＋ing、受け身は be＋過去分詞です。重ねると is being repaired となります。" },
    { type: "choice", q: "（　）に入る語句はどれですか。 A: Can I use the copy machine（コピー機） now?　B: Yes. It (　). It works well again.", to: 3, opts: [
      { t: "has been repaired", ok: true, why: "「もう修理された」ので、今使えます。Yes. とも It works well again. とも合います。" },
      { t: "is being repaired", why: "「修理されている途中だ」となります。それなら、まだ使えません。" },
      { t: "will be repaired", why: "「これから修理される」となります。今はまだ直っていません。" },
      { t: "has repaired", why: "been がないので、「コピー機が何かを修理した」という能動になります。" } ] },
    { type: "order", q: "「この手紙は、子どもが書いたに違いない」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 3,
      items: ["This letter", "must", "have", "been", "written", "by a child."],
      why: "This letter must have been written by a child. 昔のことの推量なので must have＋過去分詞、手紙は書かれる側なので been written です。日本語は能動ですが、手紙を主語にした英文では受け身になります。" },
    { type: "choice", q: "「駅で、次の電車は 1 時間後だと言われた」 （　）に入る語句はどれですか。 At the station, I (　) that the next train would come in an hour.", to: 4, opts: [
      { t: "was told", ok: true, why: "tell me that 〜 の me が主語になった形です。" },
      { t: "was said", why: "say は、人を目的語に取りません。そのため、人を主語にした受け身を作れません。" },
      { t: "told", why: "「私が言った」という能動になります。それに、tell のすぐ後ろには、言う相手が要ります。" },
      { t: "was spoken", why: "speak は、後ろに that 〜 を取りません。人に話しかける意味なら、speak to の to も要ります。" } ] },
    { type: "choice", q: "「その窓は、一晩中開けたままになっていた」 （　）に入る語句はどれですか。 The window (　) all night.", to: 4, opts: [
      { t: "was left open", ok: true, why: "leave the window open の the window が主語になり、補語の open が後ろに残っています。" },
      { t: "left open", why: "be がないので、「窓が何かを開けたままにした」という能動になります。" },
      { t: "was left openly", why: "openly は「隠さずに」という副詞です。窓の様子を表す補語には、形容詞の open を使います。" },
      { t: "was leaving open", why: "「窓が何かを残していくところだった」となります。窓は、開けたままにされた側です。" } ] },
    { type: "word", q: "「その男の子は、クラスのみんなに笑われた」 （　）に laugh を正しい形にして、3 語で入れなさい。 The boy was (　) everyone in the class.", ans: ["laughed at by"], to: 5,
      traps: [["laughed by", "laugh at the boy の at が抜けています。laugh at の 2 語で「〜を笑う」です。"], ["laughed at", "笑った人を示す by がありません。2 語なので、数も足りません。"], ["laughed by at", "at は laugh と組なので、by より前に残ります。"], ["laughing at by", "「男の子が笑っていた」という能動の形です。笑われる側なので、過去分詞にします。"]],
      after: "Everyone in the class laughed at the boy. の the boy が前に出た文です。laughed at までが動詞で、その後ろに by が来ます。" },
    { type: "order", q: "「この木は、村でいちばん古い木だと言われている」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 6,
      items: ["This tree", "is said", "to", "be", "the oldest", "in the village."],
      why: "This tree is said to be the oldest in the village. 木を主語にしたので、is said to＋もとの形です。It で始めるなら It is said that this tree is the oldest in the village. となります。" },
    { type: "choice", q: "「コンサートは、来週の土曜日に行われる」 （　）に入る語句はどれですか。 The concert (　) next Saturday.", to: 7, opts: [
      { t: "will take place", ok: true, why: "take place は、これだけで「行われる」という意味の能動の言い方です。hold を使うなら will be held です。" },
      { t: "will be taken place", why: "日本語の「行われる」につられて受け身にしています。take place は受け身にしません。" },
      { t: "will be happened", why: "happen は「起こる」という自動詞です。受け身にできません。" },
      { t: "will hold", why: "hold は「〜を開く」という他動詞です。コンサートは開かれる側なので、will be held とします。" } ] },
    { type: "choice", q: "Breakfast is served from six to nine at this hotel. の訳として、内容が正しく、日本語も自然なものはどれですか。", to: 8, opts: [
      { t: "このホテルでは、朝食は 6 時から 9 時までとれる。", ok: true, why: "serve は「（食事を）出す」です。「朝食が出される」を、客の側から「とれる」と言いかえています。" },
      { t: "このホテルの朝食は、6 時から 9 時まで奉仕されている。", why: "serve の「仕える、奉仕する」を当てています。食事が主語なら「出される」です。" },
      { t: "このホテルでは、朝食を 6 時から 9 時までかけて作る。", why: "from six to nine は、食事を出している時間です。作るのにかかる時間とは書かれていません。" },
      { t: "このホテルの客は、6 時から 9 時まで朝食を出している。", why: "する側を取り違えています。出すのはホテルで、客は出してもらう側です。" } ] },
    { type: "choice", q: "「電車の中で、だれかに足を踏まれた」を表す正しい英文はどれですか。（step on：〜を踏む）", to: 8, opts: [
      { t: "Someone stepped on my foot on the train.", ok: true, why: "踏んだ「だれか」を主語にした能動の文です。足を主語にして My foot was stepped on on the train. とも言えますが、読みにくくなります。" },
      { t: "I was stepped my foot by someone on the train.", why: "日本語の「私は足を踏まれた」を写した形です。step on の目的語は足で、私ではありません。on も抜けています。" },
      { t: "I stepped on someone's foot on the train.", why: "踏んだ側と踏まれた側が逆です。「だれかの足を踏んだ」となります。" },
      { t: "My foot was stepped by someone on the train.", why: "足を主語にするなら、step on の on を残して was stepped on by someone とします。" } ] }
  ],

  kyote: [
    { id: "fukurou", title: "フクロウ 27 番の記録", min: 9,
      lead: [
        "You and some other students help at a wildlife center on weekends. It is ten o'clock on Saturday morning. Before you start work, you are reading a notice, a message, and the record of one bird.",
        "**Notice for weekend helpers**",
        "Every animal here is wild, and we want it to go back to the wild. For this reason, our animals are not given names. They are called by their numbers.",
        "**Blue rooms** are kept dark and quiet. They are cleaned only by the staff. **Green rooms** can be cleaned by helpers, but two people must always work together.",
        "All food is prepared by the staff. No animal may be fed until its number has been checked by a staff member.",
        "**Message from Emi, a staff member (Saturday, 8:30 a.m.)**",
        "Good morning! A TV reporter came yesterday. She was shown Bird 27, and she wanted to know who had saved it. I couldn't tell her. The driver was thanked, of course, but he left before he was asked his name. If he ever calls us, please write down his phone number. One more thing: the lock on Green Room 1 is being repaired this morning, so Bird 27 will not be moved until three o'clock." ],
      table: { cap: "Record of Bird 27, an owl（この問題のために作った記録）", head: ["Day", "Record"],
        rows: [["Tuesday", "It was found beside Route 8 by a truck driver. It had probably been hit by a car. The driver put it in a box and brought it here."], ["Wednesday", "Its left wing was checked by Dr. Sato. The wing was badly hurt, but it was not broken. The owl was put in Blue Room 2 and was fed by hand."], ["Friday", "It ate by itself for the first time."], ["Saturday", "It will be moved to Green Room 1 at noon. If it can fly well there, it will be taken back to the woods near Route 8."]] },
      qs: [
        { type: "choice", q: "What do we know about the owl before it came to the center?", to: 1, opts: [
          { t: "It was found by a person who did not leave his name.", ok: true, why: "記録の was found … by a truck driver と、Emi の he left before he was asked his name を重ねます。名前をきかれる前に帰ったので、だれなのかわかりません。" },
          { t: "It was hit by the same truck driver who found it.", why: "had probably been hit by a car とあるだけで、ぶつけた人は書かれていません。運転手がしたのは、見つけて運んだことです。" },
          { t: "It was checked by Dr. Sato on the side of Route 8.", why: "Dr. Sato が翼を調べたのは、センターに来た次の日の水曜日です。Route 8 は、見つかった場所です。" },
          { t: "It was shown to a TV reporter by the truck driver.", why: "She was shown Bird 27 は、金曜日にセンターで見せてもらったという話です。運転手はもう帰っています。" } ] },
        { type: "choice", q: "Which is true about the owl now?", to: 3, opts: [
          { t: "It is in a blue room, and it will stay there until three.", ok: true, why: "記録では移すのは正午の予定でしたが、Emi の新しい知らせに will not be moved until three o'clock とあります。10 時の今は Blue Room 2 にいます。" },
          { t: "It is in a blue room, and it will stay there until noon.", why: "記録の will be moved … at noon だけを見ています。かぎが is being repaired（修理の途中）なので、3 時に変わりました。" },
          { t: "It is in a green room, and its lock is being repaired.", why: "かぎの修理は今していますが、フクロウはまだ移されていません。will be moved は、これからのことです。" },
          { t: "It is in a green room, and it has begun to fly well.", why: "If it can fly well there は、移した後の話です。もう飛べるようになったとは書かれていません。" } ] },
        { type: "choice", q: "Which job can you do with another student at four o'clock today?", to: 3, opts: [
          { t: "clean the room that the owl has been moved to", ok: true, why: "3 時に移った先は Green Room 1 です。緑の部屋は can be cleaned by helpers で、2 人なら掃除できます。" },
          { t: "clean the room that the owl was in this morning", why: "午前中にいたのは Blue Room 2 です。青い部屋は are cleaned only by the staff で、手伝いの人は掃除できません。" },
          { t: "prepare the owl's food without asking the staff", why: "All food is prepared by the staff とあります。食べ物の用意は、職員の仕事です。" },
          { t: "feed the owl before a staff member checks its number", why: "No animal may be fed until its number has been checked とあります。職員が番号を確かめるまで、食べ物をやれません。" } ] },
        { type: "choice", q: "You are writing about Bird 27 for your school website. Which sentence does NOT match what you have read?", to: 4, opts: [
          { t: "When a reporter came, she was told who had saved it.", ok: true, why: "Emi は I couldn't tell her と書いています。運転手の名前がわからないので、記者は教えてもらえませんでした。見せてもらった（was shown）のは、フクロウです。" },
          { t: "At first, it was fed by hand, but now it can eat without help.", why: "水曜日の was fed by hand と、金曜日の ate by itself に合います。" },
          { t: "A car probably hit it, and one of its wings was hurt.", why: "火曜日の had probably been hit by a car と、水曜日の The wing was badly hurt に合います。" },
          { t: "It may be taken back to the woods if it can fly well.", why: "土曜日の If it can fly well there, it will be taken back … に合います。" } ] }
      ] },

    { id: "yagi", title: "キャベツ 40 個のお知らせ", min: 10,
      lead: [
        "You are going to write a notice for the kitchen at your school. Your teacher gave you an article from another school's newspaper. You are reading it and making notes.",
        "**Forty Cabbages**　by Rina, student council",
        "Our school has three goats. They were given to us by a farmer ten years ago, and they live in a small field behind the gym. One Tuesday morning last fall, they were found in the vegetable garden. The gate of the field had been left open all night, and forty cabbages had been eaten.",
        "I wrote a notice for the student council the same day. “The gate was left open last night, and forty cabbages were eaten. The gate must be closed after use.” It was read by the whole school. I know that because everyone told me how funny it was. The next Monday, the gate was left open again. This time, it was the carrots.",
        "I showed my notice to my grandfather. He worked for a newspaper for thirty years. “Who ate the cabbages?” he asked. “The goats, of course,” I said. “Right. You didn't write that, and you didn't need to. Now, who left the gate open?” I didn't know. “And who must close it?” I opened my mouth, but no name came out. “There is your problem,” he said. “Every reader thought, ‘That's not me.’”",
        "I picked up my pen and started to change every sentence, but he stopped me. “Leave the farmer where he is,” he said. “You are telling people about the goats, so begin with the goats. ‘They were given to us by a farmer’ is a good sentence. But when you want something done, begin with the person who must do it.”",
        "It turned out that the gate was used by only nine students. Our new notice says, “The last person in the field closes the gate. Monday, Sho. Tuesday, Rina.” The other names follow. Since then, the gate has not been left open once. I am told that the goats are not happy about it." ],
      table: { cap: "Your notes（学校と記事は、この問題のために作ったもの）", head: ["Part", "Notes"],
        rows: [["The first notice", "It did not work, because [1]."], ["“Forty cabbages were eaten”", "This part was not a problem, because [2]."], ["The grandfather's advice", "[3]"], ["For my own notice", "Our kitchen is often left dirty after club activities. I will write: “[4]”"]] },
      qs: [
        { type: "choice", q: "Choose the best words for [1].", to: 1, opts: [
          { t: "each reader felt that it was meant for others", ok: true, why: "祖父の Every reader thought, ‘That's not me.’ の言いかえです。must be closed とだけ書いてあり、だれが閉めるのかがありませんでした。" },
          { t: "only a few students stopped and read it", why: "It was read by the whole school とあります。全員が読んだのに、効き目がありませんでした。" },
          { t: "the students did not think that it was true", why: "みんなが言ったのは how funny it was（とてもおもしろい）です。うそだと思ったとは書かれていません。" },
          { t: "it blamed the nine students who used the gate", why: "9 人だとわかったのは、祖父と話した後です。はじめのお知らせには、だれのことも書かれていません。" } ] },
        { type: "choice", q: "Choose the best words for [2].", to: 1, opts: [
          { t: "readers knew who did it without being told", ok: true, why: "The goats, of course に、祖父は you didn't need to と答えています。書かなくてもわかるので、だれがしたかを省いてよい所です。" },
          { t: "nobody could find out who really did it", why: "だれかわからなかったのは、門を開けたままにした人のほうです。食べたのはヤギだと、だれにもわかります。" },
          { t: "the goats' owner had already said sorry", why: "農家の人が出てくるのは、10 年前にヤギをくれた話だけです。謝ったとは書かれていません。" },
          { t: "the carrots were more important to readers", why: "ニンジンは、次の月曜日に食べられたものです。どちらが大事かという話はありません。" } ] },
        { type: "choice", q: "Choose the best sentence for [3].", to: 1, opts: [
          { t: "Start with your topic, but start with a person if you want that person to act.", ok: true, why: "begin with the goats（話していることから始める）と、when you want something done, begin with the person who must do it の 2 つを、どちらも入れています。" },
          { t: "Start every sentence with a person, because readers want to know who did it.", why: "全部の文を直そうとした Rina を、祖父は止めています。ヤギの話では、農家の人から始めなくてよいと言っています。" },
          { t: "Start with the goats in every notice, because funny notices are remembered.", why: "ヤギから始めるのは、ヤギの話をするときです。おもしろいと言われたお知らせは、効き目がありませんでした。" },
          { t: "Start with the name of the person who made the mistake, and then say sorry.", why: "祖父が書くように言ったのは、これからする人です。間違えた人の名前を出すことや、謝ることは、すすめていません。" } ] },
        { type: "choice", q: "You want the kitchen to be cleaned. Which sentence follows the grandfather's advice best for [4]?", to: 1, opts: [
          { t: "The last club to cook washes the pans and the floor.", ok: true, why: "してほしいことがあるので、する人（最後に料理をした部）で始めています。新しいお知らせの The last person in the field closes the gate. と同じ作りです。" },
          { t: "The kitchen must be cleaned after it has been used.", why: "だれが掃除するのかが書かれていません。The gate must be closed after use. と同じで、読む人は自分のことだと思いません。" },
          { t: "The pans were left dirty again last Friday.", why: "起きたことを知らせるだけで、だれに何をしてほしいのかがわかりません。" },
          { t: "It is said that good cooks always keep a clean kitchen.", why: "そういう話がある、と言っているだけです。だれが掃除するのかは決まりません。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、だれがして、だれがされたのかを読み取り、合う選択肢を選びます。二次の和訳では、それを自分の日本語で書きます。「〜される」と訳して日本語が崩れる所は、「〜てある」「教わる」「〜が…した」などに言いかえます。そのとき、する側とされる側を入れかえないことと、書かれていない人を足さないことが大事です。和文英訳では、前の文に出たものを主語に置いてみて、能動か受け身かを決めます。下の小問で練習します。その後の 4 題は、下線部の和訳が 2 題と、和文英訳が 2 題です。「金色だった肖像画」では、受け身の文の途中に、語の省かれた割り込みが入っています。関係詞や no more A than B も出てくるので、難しければ、比較の単元の後に戻ってきてもかまいません。「旅先で頼まれる写真」では、文の中の「〜れる」「〜られる」を 1 つずつ見て、受け身にするか、する人を主語にするかを決めます。",
    ids: ["gold", "k-uwasa", "k-tabi", "kiro"],
    bridge: [
      { type: "choice", q: "内容が正しく、日本語も自然な訳はどれですか。 Children are often told what to do, but they are seldom told why.（seldom：めったに〜ない）", to: 4, opts: [
        { t: "子どもは、何をしなさいとはよく言われるが、そのわけを教えてもらうことはめったにない。", ok: true, why: "同じ told を、前では「言われる」、後ろでは「教えてもらう」と訳し分けています。why の後ろには「それをするのか」に当たる語が省かれています。" },
        { t: "子どもは、何をすればよいかをよく話すが、そのわけを話すことはめったにない。", why: "are told は受け身です。話すのはまわりの人で、子どもは言われる側です。" },
        { t: "子どもは、何をしなさいとよく言われるが、なぜめったに言われないのだろうか。", why: "why を、文全体への疑問と読んでいます。seldom told why は「わけを言われることがめったにない」です。" },
        { t: "子どもは、何をしたのかとよくきかれるが、そのわけをきかれることはめったにない。", why: "told は「言われる」です。「きかれる」なら asked になります。what to do も、これからすることを表します。" } ] },
      { type: "choice", q: "内容が正しく、日本語も自然な訳はどれですか。 The letters had been kept in a tin box, and nothing was said about them until my grandmother was asked.（tin：ブリキの）", to: 8, opts: [
        { t: "手紙はブリキの箱にしまってあったが、祖母にたずねるまで、その話は一度も出なかった。", ok: true, why: "had been kept を「しまってあった」、nothing was said を「話は一度も出なかった」と言いかえています。たずねた人は書かれていないので、「だれが」も足していません。" },
        { t: "手紙はブリキの箱にしまってあったが、祖母がたずねるまで、その話は一度も出なかった。", why: "was asked は受け身です。祖母は、たずねた側でなく、たずねられた側です。「に」と「が」の 1 字で、逆の意味になります。" },
        { t: "祖母は手紙をブリキの箱にしまっていたが、それについては、たずねても何も言わなかった。", why: "しまった人は書かれていないので、祖母だと決められません。until my grandmother was asked は「たずねるまで」で、たずねた後のことは別です。" },
        { t: "手紙はブリキの箱に守られ続けたが、祖母は、それについて何も言われないままだった。", why: "nothing was said about them の them は手紙です。祖母が何か言われたかどうかの話ではありません。" } ] },
      { type: "choice", q: "内容が正しく、日本語も自然な訳はどれですか。 The path is thought to have been made by deer long before it was used by people.（deer：シカ）", to: 6, opts: [
        { t: "その小道は、人が使うようになるずっと前に、シカが通ってできたものだと考えられている。", ok: true, why: "to have been made は、考えられている今より前のことです。made by deer を「シカが通ってできた」、was used by people を「人が使う」と、能動の日本語に開いています。" },
        { t: "その小道は、人が使わなくなったずっと後に、シカが通ってできたものだと考えられている。", why: "long before は「ずっと前に」です。シカと人の順番が逆になっています。" },
        { t: "その小道は、人が使えるように、シカがずっと前から作ろうと考えていたものである。", why: "is thought の主語は小道です。考えているのは世の中の人で、シカではありません。" },
        { t: "その小道は、いずれシカによって作られ、人にも使われるようになると考えられている。", why: "to have been made は、もう作られたことを表します。これからのことなら to be made です。" } ] },
      { type: "choice", q: "「祖父は古い腕時計を持っている。60 年前に父親からもらったもので、今も毎朝、自分でねじを巻く。」 2 文目を表す英文として正しいものはどれですか。（wind：ねじを巻く。過去分詞は wound）", to: 4, opts: [
        { t: "It was given to him by his father sixty years ago, and he still winds it himself every morning.", ok: true, why: "前半は、1 文目に出た時計を It で受けて主語にするので、受け身です。後半は祖父がすることなので、能動に戻しています。" },
        { t: "It gave him to his father sixty years ago, and he still winds it himself every morning.", why: "後半は合っています。前半は能動なので、「時計が祖父を父親にあげた」という文になります。" },
        { t: "It was given to his father by him sixty years ago, and he still winds it himself every morning.", why: "後半は合っています。前半は「祖父が父親にあげた」となり、もらった人とあげた人が逆です。" },
        { t: "It was given to him by his father sixty years ago, and he is still wound himself every morning.", why: "前半は合っています。he is wound だと、祖父がねじを巻かれる側になります。ねじを巻くのは祖父なので、能動です。" } ] },
      { type: "choice", q: "「約束に遅れて、友人に怒られた。おまけに、帰りは雨に降られた。」を表す英文として正しいものはどれですか。", to: 8, opts: [
        { t: "I was late, and my friend got angry with me. Besides, I was caught in the rain on my way home.", ok: true, why: "「怒られた」は、怒った友人を主語にした能動にしています。「降られた」は、catch を使えば、私を主語にした受け身で言えます。日本語の「〜られた」を、1 つずつ別に考えています。" },
        { t: "I was late, and I was angry by my friend. Besides, I was caught in the rain on my way home.", why: "後半は合っています。angry は形容詞なので、I was angry だと、怒ったのは私になります。" },
        { t: "I was late, and my friend got angry with me. Besides, I was fallen rain on my way home.", why: "前半は合っています。fall は「降る、落ちる」という自動詞なので、受け身になりません。" },
        { t: "I was late, and my friend was got angry with me. Besides, it rained on my way home.", why: "後半は合っています。get angry は「怒る」という能動の言い方です。was は要りません。" } ] }
    ]
  },

  miss: [
    ["「事故が起きた」を An accident was happened. と書く", "happen は目的語を取らない自動詞なので、受け身になりません。An accident happened. とします。", 7],
    ["受け身の文には、いつも by を付ける", "by people や by someone は、書いても新しいことを伝えません。する人を知らせたいときだけ付けます。", 2],
    ["書きかえられる文は、どちらで書いても同じだと思う", "前の文に出たものを主語にすると、話がつながります。される側がもう出ていれば受け身、する側が出ていれば能動です。", 1],
    ["「修理されている途中だ」を is repaired や is repairing と書く", "途中は being で表し、is being repaired とします。is repairing だと、修理する側になります。", 3],
    ["「〜と言われた」を I was said that 〜 と書く", "say は人を目的語に取りません。tell me that 〜 から、I was told that 〜 とします。", 4],
    ["「みんなに笑われた」を I was laughed by everyone. と書く", "laugh at の at を落としています。I was laughed at by everyone. です。", 5],
    ["「彼は金持ちだと言われている」を He is said that he is rich. と書く", "2 つの形が混ざっています。It is said that he is rich. か、He is said to be rich. とします。", 6],
    ["「弟にケーキを食べられた」を I was eaten my cake by my brother. と書く", "ate の目的語はケーキです。私を主語にはできないので、My brother ate my cake. とします。", 8]
  ]
});
}
