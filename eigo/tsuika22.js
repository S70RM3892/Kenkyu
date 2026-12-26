/* 二次の追加：下線部和訳 2 題（amy は文の骨組み、carter は準動詞が鍵）。英文、設問、訳例はすべて自作。
   英文も解説も、中学の文法と、その単元までに習う文法だけで書いてある（表は review/eigo-tsuika22.md）。直すときも、後の単元の形や用語を入れない。
   形は wayaku.js の先頭の説明と同じ。読む順：wayaku.js より後、page.js・kaku.js より前に読む */
EIGO.wayaku.push(
  { id: "amy", title: "妹がかいた駅からの地図", topic: "町と家族", lv: 2, min: 15, syn: ["長い主語", "語義・比喩", "無生物主語", "並列", "否定"],
    pre: "When we moved to this town, my sister Amy was five, and she drew Grandma a map and mailed it. The next Sunday Grandma walked from the station with it in her hand and did not take one wrong turn.",
    u: "Amy's map of the streets between the station and our house did the town little justice: it gave the tall church on the corner a thin gray line, gave the dog at Number 9 half the paper, and called our street “the Long One.” But it served Grandma well.",
    post: "“Every town has a church,” she told us. “But only one dog in the world sits on the roof of its house.” My uncle came by car, with a map of the country on his phone. He was an hour late. He turned left at the wrong church.",
    gloss: [["mail", "郵便で送る"], ["turn", "（ここでは名詞で）曲がること、曲がり角"], ["Number 9", "九番地（の家）"], ["justice", "公平な扱い"]],
    marks: [["主語", "Amy's map"], ["動詞", "did"], ["主語と動詞", "it gave"], ["動詞", "gave"], ["動詞", "called"], ["主語と動詞", "it served"]],
    bone: { q: "はじめからコロン（:）の前までの部分で、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["Amy's map", "did"], ok: 1, why: "of the streets と between the station and our house をかっこに入れて外すと、Amy's map did the town little justice が残ります。" },
      { sv: ["our house", "did"], c: "coord", why: "and をはさんで、our house did という新しい文が始まったように見えます。しかし、between は「A と B の間」なので、the station and our house で 1 組です。" },
      { sv: ["the streets", "did"], c: "subj", why: "the streets は、of のかたまりの中にあります。何の地図かを説明しているだけで、主語の中心は map です。" },
      { sv: ["the town", "did"], c: "bunkei-1", why: "the town は、動詞 did の後ろにあります。後ろにある名詞なので、「する」側ではなく「される」側です。" } ] },
    link: { name: "かかり先", q: "the dog at Number 9 は、すぐ前の gave に対して、どんな役目をしていますか。", opts: [
      { t: "「だれに」に当たり、紙の半分をもらっている", ok: 1, why: "gave の後ろに「だれに」「何を」が並んでいます。1 つ目の gave は「教会に」「細い灰色の線を」、2 つ目の gave は「犬に」「紙の半分を」です。主語は、どちらも it（地図）です。" },
      { t: "「何を」に当たり、紙の半分といっしょに教会がもらっている", c: "coord", why: "もらう相手を、前に出た教会のままだと考えた読みです。ここでは gave をもう一度書いて、新しい相手を出しています。教会がもらうのは、灰色の線だけです。" },
      { t: "「何が」に当たり、紙の半分を教会にあげている", c: "subj", why: "この gave の主語は、コロンのすぐ後ろの it（地図）です。犬は gave の後ろにあるので、あげる側ではなく、もらう側です。" },
      { t: "「どこに」に当たり、教会が立っている場所を表している", c: "attach", why: "教会の場所は、on the corner と書いてあります。the dog の前には、場所を表す前置詞がありません。" } ] },
    mean: { name: "語義", q: "did the town little justice は、ここではどういうことですか。コロンの後ろも見て決めなさい。", opts: [
      { t: "町の本当の様子を、ほとんど伝えていなかった", ok: 1, why: "do A justice は「A を公平に、正しく扱う」です。絵や写真や地図などが主語なら、「A のありのままを、きちんと伝える」という意味になります。little は「ほとんど〜ない」です。コロンの後ろに、高い教会が線 1 本、犬が紙の半分、という中身があります。" },
      { t: "町を、本当の大きさより少しだけ小さくかいていた", c: "setsuzoku-9", why: "little を「少し」「小さい」と取った読みです。a の付かない little は「ほとんど〜ない」と打ち消します。コロンの後ろも、町全体の大きさの話ではありません。" },
      { t: "町の人が決めた規則を、ほとんど守っていなかった", c: "word", why: "justice を「法」「正義」と取り、「正しいことをしない」から規則の話へ進んだ読みです。コロンの後ろは、地図に何がどうかいてあるかの話で、規則の話はありません。" },
      { t: "町のよくない所を、見る人にそのまま知らせていた", c: "word", why: "コロンの後ろには、よくない所は書かれていません。どれも、町の実際の様子とはちがうかき方の例です。" } ] },
    slip: { lines: [
      { t: "駅からうちまでの通りをかいたエイミーの地図は、ありのままの町とは、ほど遠いものだった。", c: "subj", why: "map を説明する 2 つのかたまりを、日本語では前に出しています。between A and B は「A から B までの」と言っても同じです。" },
      { t: "角の高い教会は、細い灰色の線が一本あるだけなのに、", c: "natural", why: "英文は「地図が教会に線を与えた」という形です。日本語では、地図の上で教会がどうなっているかを言うと、自然になります。「だけなのに」は、犬と比べる気持ちを出したものです。" },
      { t: "九番地の犬には、紙の半分が使ってあり、", c: "coord", why: "gave の後ろは「犬に」「紙の半分を」の順です。それだけ大きくかいてあった、ということです。" },
      { t: "うちの前の通りには、「ながいみち」と声までかけていた。", bad: 1, c: "voc", fix: "call A B は「A を B と呼ぶ」です。our street が A、“the Long One” が B で、「うちの通り＝ながいみち」という関係です。通りに呼びかけたのではなく、通りの名前がそう書いてあったのです。", right: "うちの前の通りは、「ながいみち」という名前になっていた。" },
      { t: "それでも、祖母にはりっぱに役立ったのである。", c: "word", why: "物が主語で serve 人 well なら、「人の役に立つ」です。祖母は、この地図で、一度も曲がる所をまちがえずに着いています。" } ] },
    model: "駅からうちまでの通りをかいたエイミーの地図は、町の本当の姿をほとんど伝えていなかった。角の高い教会は細い灰色の線一本で片づけられ、九番地の犬には紙の半分が使われていて、うちの前の通りは「ながいみち」という名前になっていた。しかし、その地図は、祖母には十分に役立ったのである。",
    parts: [
      ["Amy's map of the streets between the station and our house", "「駅からうちまで（駅とうちの間）の通りをかいた、エイミーの地図は」。ここまでが 1 つの主語。「うちは」を主語にしない", "subj"],
      ["did the town little justice", "「町の本当の姿（様子）をほとんど伝えていなかった」「町を正しくかいているとは、とても言えなかった」。「町をほとんど公平に扱っていなかった」でもよい。「正義」「少しだけ」ではない", "setsuzoku-9", "neg"],
      ["it gave the tall church on the corner a thin gray line", "「角の高い教会には、細い灰色の線を一本与えた（かいただけだった）」。「与えた」のままでもよいが、地図の上でどうかいてあったのかが伝わるようにする", "natural"],
      ["gave the dog at Number 9 half the paper", "「九番地の犬には、紙の半分を与えた（使った）」。主語は it（地図）。犬は、教会がもらった物ではない", "coord"],
      ["called our street “the Long One.”", "「うちの（前の）通りを『ながいみち』と呼んでいた」「〜という名前にしていた」。“the Long One” は「長いやつ」「ながいの」などでもよい。「電話した」「呼びかけた」ではない", "voc"],
      ["it served Grandma well", "「祖母の役に（十分）立った」。it は地図。「祖母によく仕えた」は、たとえとしては通じるが、「役に立った」のほうがよい。「食事を出した」ではない", "word"] ] },

  { id: "carter", title: "カーター先生の船の話", topic: "教室と声", lv: 2, min: 16, syn: ["分詞構文", "語義・比喩", "並列", "指示内容"],
    pre: "When Miss Carter came to teach us, we were the noisiest class in the school. Every teacher before her had a loud voice. Her first lesson began with a story about a ship caught in the ice.",
    u: "We were used to being shouted at. But Miss Carter, finding us still talking, went on with her story in a voice just loud enough to reach the front row, leaving the other rows to choose between finishing their own stories and hearing the end of hers.",
    post: "I sat in the fourth row. By the third lesson I was asking my friends to be quiet, and by the fifth they were asking me. She never told us to listen. Now I teach too, and some mornings I shout. Shouting is easy. It is harder to find a story worth lowering your voice for.",
    gloss: [["caught in the ice", "氷に閉じこめられた"], ["row", "（座席の）列"], ["lower", "（ここでは動詞で）低くする、小さくする"]],
    marks: [["主語", "We"], ["動詞", "were used"], ["主語", "Miss Carter"], ["動詞", "went on"]],
    bone: { q: "下線部の 2 文目（But から後ろ）で、中心になる主語と動詞はどれですか。", opts: [
      { sv: ["Miss Carter", "went on"], ok: 1, why: "finding us still talking はコンマではさまれた説明なので、外します。残った Miss Carter went on with her story が骨組みです。leaving から後ろも、文に足した説明です。" },
      { sv: ["Miss Carter", "finding"], c: "subj", why: "主語は合っていますが、finding は be 動詞のない ing の形なので、文の動詞になりません。先生がどんな様子に気づいたのかを足しています。" },
      { sv: ["us", "went on"], c: "attach", why: "us は finding の目的語で、「私たちを」の形です。コンマで切れているので、went on の主語にはなりません。" },
      { sv: ["the other rows", "choose"], c: "voc", why: "leaving の後ろに「ほかの列」と「選ぶこと」が並んだ形です。選ぶのは確かにほかの列ですが、to choose は文の動詞ではありません。" } ] },
    link: { name: "指示内容", q: "最後の hers は、何を短く言いかえた語ですか。", opts: [
      { en: "her story", ok: 1, why: "their own stories と her story を並べています。先生が話し続けていたのは、氷に閉じこめられた船の物語です。その結末を聞く、ということです。" },
      { en: "her voice", c: "refer", why: "「先生の声の終わり」となり、finishing their own stories と、選ぶ 2 つの物がそろいません。" },
      { en: "her row", c: "refer", why: "row は生徒の座席の列です。先生の列という話は、文章のどこにもありません。" },
      { en: "her class", c: "refer", why: "「授業の終わりを聞く」となります。授業は、静かにしなくても、時間が来れば終わります。class という語も、下線部にはありません。" } ] },
    mean: { name: "語義", q: "leaving the other rows to choose between … は、ここではどういうことですか。", opts: [
      { t: "ほかの列の生徒は、しゃべり続けるなら、物語の結末をあきらめるしかなくなった", ok: 1, why: "leave A to do は「A が do するのにまかせる」です。She left the door locked.（かぎをかけたままにした）の leave とは、後ろの形も意味も違います。先生の声は最前列にしか届かないので、後ろで話していると、物語が聞こえません。先生は何も命じずに、どちらにするかを生徒にまかせた形です。" },
      { t: "ほかの列の生徒は、話をするか聞くかのどちらがよいかを、先生にたずねられた", c: "voc", why: "leave に「たずねる」という意味はありません。先生は、生徒に声をかけず、物語を続けただけです。" },
      { t: "ほかの列の生徒は、先生が教室を出て行ったので、好きなことを選んでよくなった", c: "word", why: "leave を「去る」と取った読みです。went on with her story とあるので、先生は教室で話し続けています。" },
      { t: "ほかの列の生徒は、最前列に移って聞くか、そのままの席にいるかを選ばされた", c: "coord", why: "between の後ろの 2 つは、「自分たちの話を終わりまですること」と「先生の物語の結末を聞くこと」です。席を移る話は書かれていません。" } ] },
    slip: { lines: [
      { t: "私たちは、どなられることには慣れっこだった。", c: "idiom", why: "be used to 〜ing は「〜することに慣れている」です。being shouted at は「どなられること」で、どなるのは先生たちです。「昔はよくどなった」ではありません。" },
      { t: "ところが、カーター先生は、私たちがまだしゃべっているのを見ても、", c: "natural", why: "find A 〜ing は「A が〜しているのに気づく」です。静かにさせずに話を続けたので、「見ても」とつないでいます。「見ると」「見て」「気づくと」でもかまいません。" },
      { t: "最前列まで響きわたる大きな声で、", bad: 1, c: "word", fix: "loud enough to 〜 は「〜するのに足りるだけの大きさの」で、「大声」とは限りません。前に just があるので、「ちょうど足りるだけ」、つまり最前列にやっと届く声です。大声なら、ほかの列にも聞こえるので、後ろの「選ぶ」話が成り立ちません。", right: "最前列にやっと届くくらいの声で、" },
      { t: "物語の続きを話していったので、ほかの列の生徒たちは、", c: "voc", why: "leaving から後ろは、先生が話し続けた結果です。「〜したので、…は」と、前から順につないでいます。rows は「列」ですが、選ぶのは、そこに座っている生徒たちです。" },
      { t: "自分たちのおしゃべりを終わりまで続けるか、先生の物語の結末を聞くか、どちらかを選ぶことになった。", c: "coord", why: "between A and B の A が finishing …、B が hearing … です。生徒の stories は、授業中にしゃべっていた話なので、「おしゃべり」としています。" } ] },
    model: "私たちは、どなられることには慣れっこだった。ところが、カーター先生は、私たちがまだしゃべっているのに気づいても、最前列にやっと届くくらいの声で、そのまま物語を続けた。そのため、ほかの列の生徒たちは、自分たちのおしゃべりを終わりまで続けるか、先生の物語の結末を聞くか、どちらかを選ぶことになった。",
    parts: [
      ["We were used to being shouted at", "「私たちは、どなられることに慣れていた」「どなられても平気だった」。「昔はよくどなられた」「どなることに慣れていた」ではない", "idiom"],
      ["Miss Carter, finding us still talking", "「カーター先生は、私たちがまだしゃべっているのを見ても」。「見ると」「見て」「気づくと」「気づいても」のどれでもよい。気づいたのは先生、しゃべっているのは私たち", "subj"],
      ["went on with her story", "「（そのまま）物語を続けた」。「自分の話を続けた」でもよいが、身の上話のように聞こえない書き方がよい", "natural"],
      ["in a voice just loud enough to reach the front row", "「最前列にやっと（ちょうど）届くだけの声で」。just を出す。「大きな声で」ではない", "word"],
      ["leaving the other rows to choose", "「（その結果）ほかの列の生徒たちは、選ぶことになった（選ぶしかなかった）」「〜に選ばせた」。「列」のままでも、生徒のことだとわかればよい。「去る」ではない", "voc"],
      ["between finishing their own stories and hearing the end of", "「自分たちの話（おしゃべり）を終わりまでするか、〜の結末（終わり）を聞くか」。and が結ぶのは finishing と hearing", "coord"],
      ["hers", "「先生の物語（の）」。「彼女のもの」だけでは足りない", "refer"] ] }
);
