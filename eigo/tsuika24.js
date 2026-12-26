/* 二次の追加：下線部和訳 2 題（cloth は語の形と意味の広がり、simon は準動詞が鍵）。英文、設問、訳例はすべて自作。
   simon は、英文も解説も、中学の文法と、準動詞の単元までに習う文法だけで書いてある（表は review/eigo-tsuika24.md）。直すときも、後の単元の形や用語を入れない。
   形は wayaku.js の先頭の説明と同じ。読む順：wayaku.js より後、page.js・kaku.js より前に読む */
EIGO.wayaku.push(
  { id: "cloth", title: "祖母の白いテーブルクロス", topic: "家族と道具", lv: 2, min: 15, syn: ["語義・比喩", "無生物主語", "省略", "否定"],
    pre: "My grandmother's white tablecloth was only for holidays, and when it was on the table we hardly dared to touch our forks. One winter my father washed it with my new red socks.",
    u: "The red ran. The tablecloth came out of the wash an uneven pink, almost red at one end and nearly white at the other, and rewashing did not undo the damage. My grandmother spread it on the kitchen table, where it has not been spotless for a single day since.",
    post: "She never said a word about my socks. The brown ring is from the night the lights went out, and the soup stain is from the evening my cousin told us she was getting married. “When it was white, it gave me no trouble,” my grandmother says. “But I can't remember a single dinner we ate on it.”",
    gloss: [["dare to do", "思いきって〜する"], ["the wash", "洗濯"], ["ring", "（ここでは）輪の形のしみ"], ["stain", "しみ、よごれ"]],
    marks: [["主語", "The red"], ["動詞", "ran"], ["主語", "The tablecloth"], ["動詞", "came out"], ["主語", "rewashing"], ["動詞", "did not undo"], ["主語", "My grandmother"], ["動詞", "spread"]],
    bone: { q: "The tablecloth から the damage までの文では、「主語と動詞」の組が 2 つ、and で結ばれています。2 つ目の組はどれですか。", opts: [
      { sv: ["rewashing", "did not undo"], ok: 1, why: "almost red … at the other は、コンマではさまれた、色の説明です。外すと、The tablecloth came out … と rewashing did not undo … の 2 つが残ります。rewashing は「洗い直すこと」です。" },
      { sv: ["The tablecloth", "did not undo"], c: "coord", why: "1 つ目の主語が、and の後ろまで続くと考えた読みです。and の後ろには rewashing という新しい主語があります。" },
      { sv: ["the other", "did not undo"], c: "attach", why: "the other は at の後ろにあり、「もう片方の端では」という色の説明の中にあります。and の前で、説明は終わっています。" },
      { sv: ["the damage", "undo"], c: "bunkei-1", why: "the damage は undo の後ろにあります。「元に戻す」側ではなく、「元に戻される」側です。" } ] },
    link: { name: "語義", q: "uneven は un＋even です。この even と同じ意味の even を使っている文はどれですか。", opts: [
      { en: "The cook cut the carrots into even pieces.", ok: 1, why: "「大きさのそろった」です。even には「どこも同じで、ばらつきがない」という形容詞の意味があります。un が付くと「そろっていない」です。すぐ後ろに、片方の端は赤に近く、もう片方は白に近いとあるので、色に「むらがある」と決まります。" },
      { en: "Even my little brother can swim.", c: "word", why: "「弟でさえ」の even は副詞です。いちばんよく見る使い方ですが、ここの uneven は、名詞 pink を説明する形容詞です。" },
      { en: "Six is an even number.", c: "word", why: "「偶数の」です。uneven が「奇数の」になるのは、数の話をしているときです。ここで説明されているのは、色です。" },
      { en: "She ran even faster the next day.", c: "word", why: "faster を強めて「さらに」と言う副詞です。ここの uneven の後ろには、比べる語がありません。" } ] },
    mean: { name: "語義", q: "The red ran. は、ここではどういうことですか。前の文と次の文を見て決めなさい。", opts: [
      { t: "赤い靴下の色が水に溶け出し、ほかの布に移った", ok: 1, why: "run の中心は「止まらずに動き続ける」です。川が主語なら「流れる」になります。ここの主語は the red（赤い色）で、前の文では赤い靴下を白い布と洗い、次の文では布がピンクになっています。色が「流れ出る」、つまり、水に溶け出して、ほかの布へ移ることです。" },
      { t: "赤い靴下の糸が切れて、穴が広がってしまった", c: "word", why: "run には、ストッキングなどの穴が「伝わって広がる」という使い方もあります。しかし、主語は the socks ではなく the red です。次の文も、穴ではなく色の話です。" },
      { t: "赤い明かりがついて、洗濯機が動き始めた", c: "word", why: "機械が主語なら、run は「動く」です。しかし、明かりの話はどこにもありません。red は、前の文の red socks の赤です。" },
      { t: "赤い靴下が、洗濯の間にどこかへ消えてしまった", c: "idiom", why: "「走った」から「いなくなった」へ進んだ読みです。靴下がなくなっただけなら、次の文で布がピンクになっているわけが説明できません。" } ] },
    slip: { lines: [
      { t: "赤い色が溶け出して、ほかの布に移った。", c: "word", why: "「赤い色が流れ出した」「赤い色が移った」でもかまいません。「赤が走った」では、洗濯の話だとわかりません。" },
      { t: "洗い上がったテーブルクロスは、片方の端は赤に近く、もう片方はほとんど白い、", c: "ellip", why: "at the other は at the other end の end を省いた形です。色の説明を、日本語では pink の前に置いています。" },
      { t: "むらのあるピンクになっていた。", c: "voc", why: "The tablecloth ＝ an uneven pink という関係です。come out の後ろに、出てきたときの様子を置いています。" },
      { t: "布が傷むので、洗い直しはしなかった。", bad: 1, c: "word", fix: "undo は「しない」ではありません。un が動詞に付くと「逆のことをする」で、undo は「したことを元に戻す」です。主語は rewashing なので、洗い直しはしています。それでも、起きてしまったことは元に戻らなかったのです。", right: "洗い直しても、元には戻らなかった。" },
      { t: "祖母はそれを台所の食卓に広げた。それからというもの、しみ一つない日は、一日もない。", c: "neg", why: "spotless は spot（しみ）＋less（ない）です。前に not があるので、「しみのない日が、一日もない」、つまり、いつもどこかにしみがあるということです。" } ] },
    model: "赤い色が溶け出して、ほかの布に移った。洗い上がったテーブルクロスは、片方の端は赤に近く、もう片方の端はほとんど白いという、むらのあるピンクになっていて、洗い直しても元には戻らなかった。祖母はそれを台所の食卓に広げた。それ以来、テーブルクロスにしみ一つない日は、一日もない。",
    parts: [
      ["The red ran", "「赤い色が溶け出して、ほかの布に移った」。「赤い色が流れ出した」「色が移った」「色落ちした」でもよい。「赤い色が落ちた」は、消えたとも読めるが、ここではまちがいにしない。「赤（い靴下）が走った」「逃げた」ではない", "word"],
      ["came out of the wash an uneven pink", "「洗い上がると、むらのあるピンクになっていた」。uneven は「まだらな」「均一でない」でもよい。「洗濯から出てきた」のままでもよい", "voc"],
      ["almost red at one end and nearly white at the other", "「片方の端は赤に近く、もう片方の端はほとんど白い」。the other は「もう片方の端」。「ほかの所は白い」ではない", "ellip"],
      ["rewashing did not undo the damage", "「洗い直しても、元には戻らなかった」。「洗い直しても、その被害（失敗）は取り消せなかった」でもよい。「洗い直さなかった」ではない", "natural"],
      ["My grandmother spread it on the kitchen table", "「祖母はそれを台所の食卓に広げた（掛けた）」。it はテーブルクロス", "refer"],
      ["where it has not been spotless for a single day since", "「それ以来、（そこで）しみ一つない日は、一日もない」「毎日どこかにしみがある」。「一日もしみが付いていない」では逆になる", "neg"] ] },

  { id: "simon", title: "病人の役をするおじ", topic: "病院と会話", lv: 2, min: 16, syn: ["分詞構文", "否定", "語義・比喩", "指示内容"],
    pre: "For eleven years my uncle Simon has been paid to be ill. Medical students need patients to practice on, so twice a month he sits in a small room and plays a man with chest pain. This man's brother had the same pain, and died at forty.",
    u: "Having been told not to mention the brother without being asked, he has watched hundreds of students thank him and leave the room, carrying pages of numbers, with the most important question still waiting to be asked. He is not allowed to call them back.",
    post: "Last month a young woman's pen rolled under his chair. While they were looking for it, she asked, just to be polite, if he had any brothers. “I had one,” he said. She forgot about the pen. Nobody else heard about the brother that day. My uncle still has the pen.",
    gloss: [["practice on 〜", "〜を相手に練習する"], ["play", "（ここでは）〜の役をする"], ["chest", "胸"], ["mention", "〜のことを口に出す"]],
    marks: [["主語と動詞", "he has watched"], ["主語と動詞", "He is not allowed"]],
    bone: { q: "下線部の 1 文目（Having から be asked まで）で、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["he", "has watched"], ok: 1, why: "Having から being asked までは、文に説明を足すかたまりです。外すと、he has watched が残ります。carrying と with から後ろも、足した説明です。" },
      { sv: ["hundreds of students", "leave"], c: "voc", why: "watch A do で「A が do するのを見る」です。leave は to の付かない原形で、学生が何をするのを見たのかを表しています。文の動詞ではありません。" },
      { sv: ["the brother", "being asked"], c: "subj", why: "the brother は mention の目的語です。being asked は without の後ろに置いた ing の形で、文の動詞ではありません。" },
      { sv: ["the most important question", "waiting"], c: "attach", why: "with の後ろに「質問」と「待っている」が並んだ形です。waiting の前に be 動詞がないので、文の動詞ではありません。" } ] },
    link: { name: "かかり先", q: "thank him and leave the room, carrying pages of numbers で、礼を言われる人と、紙を持っている人は、それぞれだれですか。", opts: [
      { t: "礼を言われるのはおじで、紙を持っているのは学生", ok: 1, why: "him は、文の主語の he と同じ、おじです。carrying の前には人が書いてありませんが、すぐ前の leave the room に足した説明なので、紙を持っているのは、部屋を出ていく学生です。" },
      { t: "礼を言われるのも、紙を持っているのも、おじ", c: "attach", why: "carrying を、文の主語 he に足した説明だと考えた読みです。ing のかたまりの隠れた主語は、文の主語と同じことが多いのですが、ここでは、すぐ前に「学生が部屋を出ていく」があります。紙を持って出ていくのは学生で、おじは部屋に残ります。" },
      { t: "礼を言われるのは役の男の兄弟で、紙を持っているのは学生", c: "refer", why: "him を、前に出た the brother だと考えた読みです。その人は、話の中でもう亡くなっています。学生が部屋で会っているのは、おじです。" },
      { t: "礼を言われるのは学生で、紙を持っているのはおじ", c: "voc", why: "watch A do の A は、do をする人です。ここの A は hundreds of students なので、礼を言うのが学生で、言われるのが him（おじ）です。" } ] },
    mean: { name: "語義", q: "with the most important question still waiting to be asked は、学生が部屋を出ていくときの、どんな様子を表していますか。", opts: [
      { t: "兄弟のことを聞く質問が、まだ出ていない", ok: 1, why: "待っているのは「質問」で、to be asked は「されること」です。質問がされるのを待っている、つまり、学生は、まだその質問をしていません。いちばん大事な質問が何かは、下線部の前の、同じ痛みがあって四十歳で亡くなった兄弟の話からわかります。" },
      { t: "学生が、大事な質問をされるのを待っている", c: "subj", why: "待っている人を学生だと考えた読みです。with のすぐ後ろにあるのは question なので、waiting の主語は「質問」です。学生は、もう部屋を出ていきます。" },
      { t: "おじが、学生に大事な質問をしようとしている", c: "voc", why: "to be asked は「される」の形です。それに、おじは患者の役なので、質問をする側ではありません。" },
      { t: "学生が、大事な質問の答えをまだ出せずにいる", c: "word", why: "ask は「聞く」で、「答える」ではありません。答えが出ないのではなく、質問そのものが出ていないのです。" } ] },
    slip: { lines: [
      { t: "兄弟のことは、たとえ聞かれても口にしないように言われているので、", bad: 1, c: "neg", fix: "being asked は「聞かれること」で、聞かれるのはおじ、聞くのは学生です。not A without B は「B なしに A しない」です。ここでは「聞かれもしないのに話してはいけない」なので、聞かれれば話してかまいません。後ろでも、おじは、兄弟がいるかと聞かれて「いました」と答えています。", right: "兄弟のことは、聞かれないかぎり口にしないように言われているので、" },
      { t: "おじはこれまで、何百人もの学生が、礼を言って部屋を出ていくのを見てきた。", c: "coord", why: "and が結んでいるのは thank と leave です。どちらも学生がすることで、watched の後ろに置かれています。" },
      { t: "その学生たちは、数字の並んだ紙を何枚も手にしていたが、", c: "attach", why: "carrying のすぐ前の動作は leave です。紙を持って出ていくのは、学生です。日本語では、ここで文を切ってもかまいません。" },
      { t: "いちばん大事な質問は、まだ出ていなかった。", c: "natural", why: "with から後ろは、学生が部屋を出ていくときの様子です。「質問が、されるのを待っている」を、日本語らしく言いかえています。「待っている」を残した訳でもかまいません。" },
      { t: "おじは、学生を呼び戻すことを許されていない。", c: "refer", why: "them は students です。call A back には「A に電話をかけ直す」という意味もありますが、ここでは部屋を出ていく学生の話です。" } ] },
    model: "兄弟のことは、聞かれないかぎり口にしないように言われているので、おじはこれまで、何百人もの学生が、数字の並んだ紙を何枚も手に、礼を言って部屋を出ていくのを見てきたが、そのとき、いちばん大事な質問は、まだされないままだった。おじは、学生を呼び戻すことを許されていない。",
    parts: [
      ["Having been told not to mention the brother", "「兄弟のことを口にしないように言われているので」。brother は「兄」「弟」「兄弟」のどれでもよい。「言われていて」「言われたおじは」でもよい。言われたのはおじで、見てきたことより前", "juntai-9", "mood"],
      ["without being asked", "「聞かれないかぎり」「聞かれもしないのに（話してはいけない）」。「聞かれても（話さない）」ではない", "neg"],
      ["he has watched hundreds of students thank him and leave the room", "「おじは、何百人もの学生が自分に礼を言って部屋を出ていくのを見てきた」。礼を言うのも出ていくのも学生", "voc"],
      ["carrying pages of numbers", "「数字の並んだ（数字を書いた）紙を何枚も持って」。持っているのは学生", "attach"],
      ["with the most important question still waiting to be asked", "「（学生が部屋を出ていくとき）いちばん大事な質問は、まだされないまま（残っている）」。「質問が、聞かれるのをまだ待っている」でもよい。待っているのは質問で、学生やおじではない", "natural"],
      ["He is not allowed to call them back", "「おじは、学生（彼ら）を呼び戻すことを許されていない」「呼び戻してはいけない」。「電話をかけ直す」ではない", "refer"] ] }
);
