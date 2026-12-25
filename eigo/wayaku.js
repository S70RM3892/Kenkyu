/* 下線部和訳の診断 6 題。英文、設問、訳例はすべて自作。
   pre + u + post が文章（u が下線部）、gloss は語注、marks は骨組みを終えたあと下線部に付ける印。
   bone（骨組み）→ link（かかり先か省略）→ mean（指示内容か語義）→ slip（1 か所だけずれた訳）の順に解く。
   opts：sv = [主語, 動詞]、en = 英語の選択肢、t = 日本語の選択肢。c = その読み方のもとになる原因の id（causes.js）、why = その読み方をすると訳がどうずれるか。
   slip.lines：bad の行がずれた訳で、fix が理由、right が直した形。ほかの行は正しく、why がその理由。
   parts は要素ごとの確認表 [英語, 訳に出すこと, 原因の id, 付けかえる前の id（付けかえた行だけ）]。1 題の中で同じ id は 2 度使わない（AI の添削が id ごとに結果を返すため） */
EIGO.wayaku = [
  { id: "seed", title: "土の中で待つ種", topic: "植物", lv: 2, min: 12, syn: ["前置詞+関係詞", "関係詞", "挿入", "省略", "比較", "語義・比喩"],
    pre: "Plow a field and leave it unplanted, and within weeks it will be green with plants that nobody sowed.",
    u: "The seeds from which these plants grow, some of them buried before the present farmer was born, often need nothing more to wake them than the few seconds of daylight that reach them when the soil is turned.",
    post: "Knowing this, some farmers have tried plowing at night, and they say that fewer weeds come up in the fields they turn in the dark.",
    gloss: [["plow", "（畑を）耕す"], ["sow", "（種を）まく"], ["weed", "雑草"]],
    marks: [["主語", "The seeds"], ["動詞", "need"]],
    bone: { q: "主節の主語と動詞はどれですか。", opts: [
      { sv: ["The seeds", "need"], ok: 1, why: "from which … grow は seeds の説明で、some of them … born はコンマではさまれた割り込みです。両方を外すと The seeds often need nothing more が残ります。" },
      { sv: ["these plants", "grow"], c: "subj", why: "grow は from which で始まる節の中の動詞です。ここを主節にすると、植物の話で文が終わり、種子に何が必要かという本題が訳から消えます。" },
      { sv: ["some of them", "buried"], c: "ellip", why: "buried は過去分詞で、前に having been が省かれています（分詞構文）。ここを主節にすると「その一部が何かを埋めた」という、だれも書いていない話になります。" },
      { sv: ["the few seconds of daylight", "reach"], c: "attach", why: "reach は that 節の中で、直前の名詞を説明する動詞です。ここを主節にすると「日光が種子に届く」が結論になり、日光だけで足りるという意味が落ちます。" } ] },
    link: { name: "かかり先", q: "before the present farmer was born は、どの語の「時」を表していますか。", opts: [
      { en: "buried", ok: 1, why: "コンマ 2 つにはさまれた some of them … born が 1 つのまとまりです。before 節は、その中の buried がいつのことかを表します。" },
      { en: "grow", c: "attach", why: "「いまの農家の人が生まれる前に育つ植物」となり、数週間で生えてくるという前の文と合いません。grow は 1 つ目のコンマの前で切れています。" },
      { en: "need", c: "order", why: "割り込みの終わりを見落とした読みです。「生まれる前に日光を必要とする」となりますが、need は 2 つ目のコンマの後ろにあります。" },
      { en: "reach", c: "attach", why: "「生まれる前に届く日光」となります。reach の時を表すのは、直後の when the soil is turned です。" } ] },
    mean: { name: "語義", q: "wake them は、ここでは何をすることですか。", opts: [
      { t: "種子に芽を出させること", ok: 1, why: "them は主語の The seeds です。土の中で待っていた種子が動き出すことを、眠りから覚めることにたとえています。" },
      { t: "伸びた植物を、日の光のほうへ向けること", c: "refer", why: "them を these plants と読んだ訳です。日光が届くのは土が掘り返されたときなので、相手は土の中にある種子です。" },
      { t: "種子を、土の外へ掘り出すこと", c: "word", why: "wake に「掘り出す」という意味はありません。この訳では、土を動かす人の仕事を日光がすることになります。" },
      { t: "農家の人を、朝早く起こすこと", c: "idiom", why: "wake を文字どおりに取った訳です。farmer は単数で、them とは数が合いません。「種子が人を起こすのに日光を必要とする」という話になります。" } ] },
    slip: { lines: [
      { t: "こうした植物が落とした種子は、", bad: 1, c: "attach", fix: "from which these plants grow は、which（＝ seeds）を戻すと these plants grow from the seeds です。種子から植物が育ちます。ずれた訳では、植物が種子を落としたことになり、順番が逆です。", right: "こうした植物のもとになった種子は、" },
      { t: "中には、いまの農家の人が生まれる前に土に埋もれたものもあるが、", c: "ellip", why: "some of them (having been) buried の省略を補った、正しい訳です。「いくつかの種子を埋めた」と能動に読むと、だれが埋めたのかがわからなくなります。" },
      { t: "土が掘り返されたときに届く", c: "word", why: "the soil is turned は、耕して土を返すことです。「土が曲がる」と読むと、日光が届く理由が消えます。" },
      { t: "ほんの数秒の日光のほかには、", c: "comp", why: "nothing more … than を「〜のほかには何も」と開いた、正しい訳です。「日光より多くのものを必要としない」と直訳すると、日光だけで足りることが伝わりません。" },
      { t: "目を覚ますのに何もいらないことが多い。", c: "idiom", why: "芽を出すことを「目を覚ます」と表しています。日本語でも伝わるたとえなので、残してかまいません。" } ] },
    model: "こうした植物のもとになった種子の中には、いまの農家の人が生まれる前に土に埋もれたものもあるが、種子は、土が掘り返されたときに届くほんの数秒の日光さえあれば、それだけで目を覚ますことが多い。",
    parts: [
      ["The seeds … often need", "主節は「種子は〜を必要とする」。often は「〜ことが多い」", "subj"],
      ["from which these plants grow", "「こうした植物が育つもとになった」（種子が先、植物が後）", "attach"],
      ["some of them buried before the present farmer was born", "「中には、いまの農家の人が生まれる前に埋もれたものもある」と受け身に補う", "ellip"],
      ["nothing more … than the few seconds of daylight", "「数秒の日光のほかには何もいらない」「日光さえあればよい」", "comp"],
      ["wake them", "「（種子が）目を覚ます」「芽を出す」", "idiom"],
      ["that reach them when the soil is turned", "「土が掘り返されたときに（種子に）届く」", "word"] ] },

  { id: "noon", title: "町の正午と時刻表", topic: "歴史", lv: 2, min: 12, syn: ["名詞節", "長い主語", "無生物主語", "否定", "関係詞", "語義・比喩"],
    pre: "Before the railroad came, every town set its clocks by the sun, and nobody minded that noon arrived a minute or so earlier in the next town to the east.",
    u: "What finally persuaded the towns to give up their own noon was not an argument about astronomy but a printed timetable whose neat columns made no sense unless every clock along the line agreed.",
    post: "Within a generation, people had stopped looking up at the sky to set their clocks.",
    gloss: [["timetable", "時刻表"], ["column", "（縦の）列、欄"]],
    marks: [["主語", "What finally persuaded the towns to give up their own noon"], ["動詞", "was"]],
    bone: { q: "主節の主語と動詞はどれですか。", opts: [
      { sv: ["What … noon", "was"], ok: 1, why: "What から noon までが 1 つの名詞のまとまりで、文の主語です。was がその動詞です。" },
      { sv: ["What", "persuaded"], c: "subj", why: "persuaded は What 節の中の動詞です。ここで切ると「何が町を説得したのか」という疑問文になり、後ろの was の行き場がなくなります。" },
      { sv: ["the towns", "give up"], c: "subj", why: "give up は to の後ろの原形です。ここを主節にすると「町は正午をあきらめる」で終わり、何がそうさせたのかという文の中心が消えます。" },
      { sv: ["timetable … columns", "made"], c: "attach", why: "made は whose の節の中の動詞です。ここを主節にすると「時刻表の列が意味をなさなかった」が結論になり、町を動かしたものが何かが訳に出ません。" } ] },
    link: { name: "かかり先", q: "whose neat columns の whose は、どの語を受けていますか。", opts: [
      { en: "a printed timetable", ok: 1, why: "whose は、前に出た名詞を受けます。きちんと並んだ列（neat columns）を持つのは、時刻を並べた表です。" },
      { en: "the towns", c: "word", why: "columns を建物の柱と読むと「町の整った柱」になり、made no sense（意味をなさない）とつながりません。the towns は What 節の中で、was より前にあります。" },
      { en: "astronomy", c: "attach", why: "「天文学の整った列」となり、意味が通りません。whose のすぐ前にある名詞は a printed timetable です。" },
      { en: "every clock", c: "attach", why: "whose は前に出た名詞を受けます。every clock は後ろにあり、unless の節の主語です。" } ] },
    mean: { name: "語義", q: "every clock along the line agreed は、どういうことですか。", opts: [
      { t: "沿線のどの時計も、同じ時刻を示していた", ok: 1, why: "主語は時計で、the line は鉄道の路線です。町ごとに時刻が違ったという前の文から、agree は「一致する」だと決まります。" },
      { t: "沿線の町の人が全員、賛成していた", c: "word", why: "agree を「賛成する」とだけ覚えていると起こるずれです。主語は人ではなく時計です。何に賛成するのかも書かれていません。" },
      { t: "時計がすべて、一直線に並んでいた", c: "idiom", why: "along the line を文字どおりに取った訳です。agreed に「並ぶ」という意味はなく、時刻表が読めなくなる理由になりません。" },
      { t: "どの時計も、天文学の計算に合っていた", c: "refer", why: "一致する相手を前の astronomy に求めた訳です。この節にあるのは時計と路線だけで、天文学の計算は出てきません。" } ] },
    slip: { lines: [
      { t: "町々に、ついに自分の町だけの正午を手放させたのは、", c: "natural", why: "物が人を動かす文を「〜に…させたのは」と受けた、正しい訳です。「町を説得したものは」のままだと、町が何をしたのかが伝わりにくくなります。" },
      { t: "天文学についての議論だけでなく、印刷された時刻表でもあった。", bad: 1, c: "neg", fix: "not A but B は「A ではなく B」です。「A だけでなく B も」は not only A but also B の訳です。ずれた訳では、天文学の議論も町を動かしたことになります。", right: "天文学についての議論ではなく、印刷された時刻表だった。" },
      { t: "そこに整然と並ぶ時刻の列は、", c: "attach", why: "whose neat columns を「時刻表の列」と受けた、正しい訳です。columns を「柱」と訳すと、時刻表とのつながりが切れます。" },
      { t: "沿線のすべての時計がぴったり合っていなければ、", c: "word", why: "agreed を「（時刻が）合う」と訳しています。「賛成しなければ」では、時計が主語の文になりません。" },
      { t: "何の意味もなさなかったのである。", c: "idiom", why: "make sense は「意味をなす」という熟語です。「感覚を作らなかった」と 1 語ずつ訳すと、文の意味が通りません。" } ] },
    model: "町々に、ついに自分の町だけの正午を手放させたのは、天文学についての議論ではなく、印刷された時刻表だった。整然と並ぶ時刻の列は、沿線の時計がすべて同じ時刻を示していなければ、何の意味もなさなかったのである。",
    parts: [
      ["What … their own noon was", "主節は「〜したのは…だった」。What から noon までが主語", "subj"],
      ["finally persuaded the towns to give up their own noon", "「ついに、町に自分だけの正午を手放させた」と、町が何をしたかが伝わる形に開く", "natural"],
      ["not an argument about astronomy but a printed timetable", "「天文学についての議論ではなく、印刷された時刻表」。argument は「論争」「論拠」でもよい", "neg"],
      ["whose neat columns", "「時刻表の、きちんと並んだ列（欄）」", "attach"],
      ["made no sense", "「意味をなさなかった」「役に立たなかった」", "idiom"],
      ["unless every clock along the line agreed", "「沿線のどの時計も同じ時刻を示していなければ」", "word"] ] },

  { id: "gold", title: "金色だった肖像画", topic: "美術", lv: 3, min: 14, syn: ["指示内容", "関係詞", "挿入", "省略", "名詞節", "比較"],
    pre: "For as long as anyone could remember, the portraits in the town hall had glowed with a golden light. Last spring they were cleaned, the gold turned out to be nothing but old varnish, and several visitors wrote to complain.",
    u: "Those who did so were not told, as perhaps they should have been, that what they missed was no more a part of the artists' work than the dust on the frames.",
    post: "Their letters were politely answered, and the matter was closed.",
    gloss: [["portrait", "肖像画"], ["varnish", "ニス（絵の表面に塗る、透明な保護の膜。古くなると黄ばむ）"]],
    marks: [["主語", "Those who did so"], ["動詞", "were not told"]],
    bone: { q: "主節の主語と動詞はどれですか。", opts: [
      { sv: ["Those", "were not told"], ok: 1, why: "who did so は Those の説明です。外すと Those were not told that … が残ります。" },
      { sv: ["Those", "did"], c: "subj", why: "did は who の節の中の動詞です。ここを主節にすると「その人たちはそうした」で文が終わり、were not told の行き場がなくなります。" },
      { sv: ["they", "should have been"], c: "order", why: "コンマではさまれた割り込みの中です。ここを主節にすると「彼らはそうあるべきだった」が結論になり、知らされなかったという事実が消えます。" },
      { sv: ["what they missed", "was"], c: "subj", why: "told の内容を表す that 節の中の主語と動詞です。ここを主節にすると、だれが知らされなかったのかが訳に出ません。" } ] },
    link: { name: "省略", q: "as perhaps they should have been の後ろに省かれている語はどれですか。", opts: [
      { en: "told", ok: 1, why: "直前の were not told と同じ形です。they は主節の主語と同じ人たちで、「知らされるべきだったのかもしれないが」となります。" },
      { en: "cleaned", c: "refer", why: "they を肖像画と読んだ形です。「肖像画はきれいにされるべきだった」となりますが、they は主節の主語 Those を受けています。" },
      { en: "missed", c: "ellip", why: "missed は as 節より後ろに初めて出る語なので、省略された語にはなりません。「惜しまれるべきだった」という訳になります。" },
      { en: "a part of the artists' work", c: "ellip", why: "これも as 節より後ろに出る語です。「その人たちは作品の一部であるべきだった」と、人が作品になってしまいます。" } ] },
    mean: { name: "指示内容", q: "did so は、何をしたことを指していますか。", opts: [
      { t: "苦情の手紙を書いた", ok: 1, why: "do so は、前に出た動作を受けます。人が自分から動いているのは several visitors wrote to complain で、Those の説明にも合います。" },
      { t: "肖像画をきれいにした", c: "refer", why: "前の文は they were cleaned という受け身で、だれがしたかは書かれていません。この訳だと、絵を洗った本人がニスのことを知らされなかった話になります。" },
      { t: "金色の輝きを覚えていた", c: "refer", why: "anyone could remember は、期間を表す言い方の一部です。この訳だと、町の人がみな、知らされなかった人に入ります。" },
      { t: "金色がニスだと突き止めた", c: "subj", why: "turned out の主語は the gold で、人ではありません。この訳だと、ニスだと知っている人にそのことを知らせなかった話になり、後ろの内容と合いません。" } ] },
    slip: { lines: [
      { t: "苦情の手紙を書いた人たちは、", c: "refer", why: "did so の中身を出した、正しい訳です。「そうした人たちは」のままでは、何をした人かが伝わりません。" },
      { t: "本当は知らされるべきだったのかもしれないが、", c: "ellip", why: "should have been (told) の省略を補った、正しい訳です。not は戻しません。「知らされなくて当然だった」と読むと、丁寧に返事をしただけで話を終えた、という次の文の皮肉が消えます。" },
      { t: "自分たちが失って惜しんでいるものが、", c: "word", why: "miss は「なくなったのを寂しく思う」です。「見逃したもの」と訳すと、長年見てきた金色の輝きを見ていなかったことになります。" },
      { t: "額縁のほこりほどには画家の作品の一部でないことを、", bad: 1, c: "comp", fix: "no more A than B は「B が A でないのと同じで、A でない」です。額縁のほこりは、もちろん作品の一部ではありません。ずれた訳では、ほこりのほうが作品に近いことになります。", right: "額縁のほこりと同じく、画家の作品の一部ではないことを、" },
      { t: "知らされなかった。", c: "subj", why: "主節の were not told です。主語の「手紙を書いた人たちは」とつながっています。" } ] },
    model: "苦情の手紙を書いた人たちは、本当は知らされるべきだったのかもしれないが、自分たちが失って惜しんでいるものが、額縁のほこりと同じく画家の作品の一部ではないということを、知らされなかった。",
    parts: [
      ["Those … were not told … that", "主節は「〜した人たちは、…ということを知らされなかった」", "subj"],
      ["did so", "「苦情の手紙を書いた」と中身を出す", "refer"],
      ["as perhaps they should have been", "told を補い、「知らされるべきだったのかもしれないが」", "ellip"],
      ["what they missed", "「（その人たちが）失って惜しんでいるもの」", "word"],
      ["no more a part of the artists' work than the dust on the frames", "「額縁のほこりと同じく、画家の作品の一部ではない」", "comp"] ] },

  { id: "snow", title: "雪の日の静けさ", topic: "音と街", lv: 2, min: 12, syn: ["後置修飾", "前置詞+関係詞", "関係詞", "仮定法", "比較", "指示内容"],
    pre: "After a heavy snowfall a city seems to hold its breath, and not only because the cars have stopped.",
    u: "Fresh snow, full of tiny spaces in which sound loses its way, swallows the noise that bare stone would send back, so that a street we have walked down for years can seem as unfamiliar as one in a foreign city.",
    post: "A day or two later, when the surface has frozen hard, the spell is broken and every footstep can be heard again.",
    gloss: [["bare", "むき出しの"], ["spell", "魔法"]],
    marks: [["主語", "Fresh snow"], ["動詞", "swallows"]],
    bone: { q: "主節の主語と動詞はどれですか。", opts: [
      { sv: ["Fresh snow", "swallows"], ok: 1, why: "full of … its way は、コンマではさまれた snow の説明です。外すと Fresh snow swallows the noise が残ります。" },
      { sv: ["sound", "loses"], c: "subj", why: "loses は in which の節の中の動詞です。ここを主節にすると「音が迷う」で文が終わり、雪が騒音を消すという中心が訳から落ちます。" },
      { sv: ["bare stone", "would send"], c: "attach", why: "the noise を説明する that 節の中です。ここを主節にすると「石が音を返す」が結論になり、静かになる理由と逆の話になります。" },
      { sv: ["a street", "can seem"], c: "subj", why: "so that の後ろは、結果を表す節です。ここを主節にすると、何の結果で通りが違って見えるのかが訳に出ません。" } ] },
    link: { name: "かかり先", q: "that bare stone would send back は、どの語にかかりますか。", opts: [
      { en: "the noise", ok: 1, why: "send back の後ろに目的語がありません。that が the noise を受けて、その目的語になっています。" },
      { en: "Fresh snow", c: "attach", why: "「石が送り返す雪」となります。snow は swallows の主語で、that との間には動詞と目的語があります。" },
      { en: "tiny spaces", c: "attach", why: "「石が送り返すすき間」となり、意味が通りません。spaces の説明は in which … its way で終わり、コンマで閉じています。" },
      { en: "a street", c: "coord", why: "a street の前で so that という新しい節が始まっています。「石が通りを送り返す」という訳になります。" } ] },
    mean: { name: "指示内容", q: "as unfamiliar as one in a foreign city の one は、何を指しますか。", opts: [
      { t: "通り", ok: 1, why: "比べる 2 つは形がそろいます。a street が as 〜 as の前にあるので、後ろの one も a street です。" },
      { t: "人", c: "comp", why: "「外国の町にいる人と同じくらい見慣れない」となり、通りと人を比べる文になります。比べる相手がそろいません。" },
      { t: "騒音", c: "refer", why: "「外国の町の騒音と同じくらい」となり、通りと騒音を比べることになります。the noise は、雪が飲み込むものとして出てきただけです。" },
      { t: "町", c: "refer", why: "すぐ後ろの city に飛びついた読みです。one の後ろには in a foreign city が付いているので、「外国の町の中にある町」となってしまいます。" } ] },
    slip: { lines: [
      { t: "降ったばかりの雪は、中で音が道に迷ってしまう小さなすき間だらけで、", c: "attach", why: "in which は「そのすき間の中で」です。「音が雪に迷う」とだけ訳すと、すき間のために音が消えるという理由が抜けます。" },
      { t: "むき出しの石がいったんはね返した騒音を飲み込んでしまう。", bad: 1, c: "mood", fix: "would は「雪がなく、石がむき出しだったら、はね返すはずの」という仮定です。ずれた訳では、雪の日にも石が音をはね返していることになります。", right: "むき出しの石ならはね返すはずの騒音を、飲み込んでしまう。" },
      { t: "そのため、何年も歩いてきた通りが、", c: "ellip", why: "a street (that) we have walked down の省略を補った、正しい訳です。補わないと「通りを私たちは歩いた」と、別の文になってしまいます。" },
      { t: "外国の町の通りと同じくらい、", c: "refer", why: "one を「通り」と訳に出しています。「外国の町の 1 つと同じくらい」では、町と比べているように読めます。" },
      { t: "見慣れないものに思えることがある。", c: "word", why: "can は「〜することがある」です。「思うことができる」と訳すと、わざとそう見ようとしている話になります。" } ] },
    model: "降ったばかりの雪は、中で音が道に迷ってしまう小さなすき間だらけで、むき出しの石ならはね返すはずの騒音を飲み込んでしまう。そのため、何年も歩いてきた通りが、外国の町の通りと同じくらい見慣れないものに思えることがある。",
    parts: [
      ["Fresh snow … swallows the noise", "主節は「降ったばかりの雪が騒音を飲み込む」", "subj"],
      ["full of tiny spaces in which sound loses its way", "「音がその中で迷ってしまう小さなすき間でいっぱいの」（雪の説明）", "attach"],
      ["that bare stone would send back", "「むき出しの石なら、はね返すはずの」と仮定を出す", "mood"],
      ["a street we have walked down for years", "「私たちが何年も歩いてきた通り」（関係詞の省略）", "ellip"],
      ["as unfamiliar as one in a foreign city", "「外国の町の通りと同じくらい、見慣れない」", "refer"],
      ["so that … can seem", "「そのため、〜に思えることがある」", "word"] ] },

  { id: "jisho", title: "辞書を作る人への問い", topic: "ことば", lv: 3, min: 15, syn: ["否定", "譲歩", "挿入", "並列", "関係詞", "省略", "仮定法", "指示内容"],
    pre: "Dictionary editors are often asked who gave them the right to decide what a word means.",
    u: "The question, though a fair one, rests on a misunderstanding, since editors do not lay down the law but follow, often some years behind, the habits of speakers who have never heard of them and would not obey them if they had.",
    post: "A new meaning enters the book only after people the editors will never meet have used it, in print and in conversation, often enough for someone to notice.",
    gloss: [["editor", "編者"], ["fair", "もっともな"]],
    marks: [["主語", "The question"], ["動詞", "rests on"]],
    bone: { q: "主節の主語と動詞はどれですか。", opts: [
      { sv: ["The question", "rests on"], ok: 1, why: "though a fair one は割り込み、since より後ろは理由を表す節です。外すと The question rests on a misunderstanding が残ります。" },
      { sv: ["a fair one", "rests on"], c: "order", why: "though (it is) a fair one という割り込みの一部で、コンマで閉じています。ここを主語にすると「公平な人が誤解に頼る」のような訳になり、何の話かわからなくなります。" },
      { sv: ["editors", "do not lay down"], c: "subj", why: "since の後ろは理由の節です。ここを主節にすると、この問いは思い違いだ、という文の結論が訳から落ちます。" },
      { sv: ["speakers", "have never heard"], c: "attach", why: "who の節の中で speakers を説明する動詞です。ここを主節にすると「話し手は聞いたことがない」が結論になります。" } ] },
    link: { name: "省略", q: "最後の if they had の後ろに省かれている語はどれですか。", opts: [
      { en: "heard of them", ok: 1, why: "直前の have never heard of them と同じ形です。「たとえ聞いたことがあったとしても」となります。" },
      { en: "obeyed them", c: "ellip", why: "「従ったとしても従わないだろう」という、つじつまの合わない訳になります。" },
      { en: "habits", c: "word", why: "had を「持っていた」と読んだ形です。「習慣があったとしても」となりますが、話し手に習慣があることは the habits of speakers ですでに言っています。" },
      { en: "laid down the law", c: "refer", why: "they を editors と読んだ形です。do not lay down は現在形なので、これを受けるなら if they did になります。had の後ろに戻すのは、同じ完了形 have never heard of them の heard 以下です。" } ] },
    mean: { name: "指示内容", q: "would not obey them の them は、だれ（何）を指しますか。", opts: [
      { t: "辞書の編者", ok: 1, why: "聞いたことがなく、従いもしない相手です。決める権利があるのかと問われているのは編者なので、「従う」相手に合います。" },
      { t: "話し手自身", c: "refer", why: "speakers 自身を受けるなら themselves になります。「自分たちのことを聞いたこともない」という訳になり、意味が通りません。" },
      { t: "話し手の習慣", c: "refer", why: "「自分の習慣を聞いたこともなく、守りもしない」となります。習慣は本人たちがふだんしていることなので、矛盾します。" },
      { t: "国の法律", c: "idiom", why: "the law は単数なので them と数が合いません。lay down the law は「決まりを押しつける」という熟語で、国の法律の話でもありません。" } ] },
    slip: { lines: [
      { t: "この問いは、もっともではあるが、思い違いの上に成り立っている。", c: "order", why: "割り込みの though a fair one を「もっともではあるが」と入れた、正しい訳です。a fair one を主語にすると、rests on の主語が入れかわります。" },
      { t: "編者は決まりを押しつけているのではなく、", c: "idiom", why: "lay down the law は「一方的に決まりを押しつける」という熟語です。「法律を下に置く」と 1 語ずつ訳すと、辞書の話とつながりません。" },
      { t: "多くの場合、何年も陰に隠れたまま、", bad: 1, c: "word", fix: "some years behind は「何年か遅れて」です。behind の前に some years という量があるので、場所の「陰」ではなく、遅れの大きさを表します。ずれた訳では、編者が隠れて見張っていることになります。", right: "多くの場合、何年か遅れて、" },
      { t: "話し手の習慣のあとを追っているからだ。", c: "coord", why: "not … but follow の follow と、割り込みの後ろにある目的語 the habits をつないだ、正しい訳です。目的語を見落とすと、編者が何を追うのかが消えます。" },
      { t: "その話し手たちは編者のことなど聞いたこともなく、", c: "attach", why: "who have never heard of them は speakers の説明です。habits の説明と読むと「聞いたことのない習慣」になり、だれが聞いたことがないのかが変わります。" },
      { t: "聞いたことがあったとしても、従いはしないだろう。", c: "ellip", why: "if they had (heard of them) を補い、would を「だろう」と訳しています。had を「持っていたら」と読むと、何を持つのかがわかりません。" } ] },
    model: "この問いは、もっともではあるが、思い違いの上に成り立っている。編者は決まりを押しつけているのではなく、多くの場合何年か遅れて、話し手の習慣のあとを追っているからだ。その話し手たちは編者のことなど聞いたこともなく、聞いたことがあったとしても、その言うとおりにはしないだろう。",
    parts: [
      ["The question … rests on a misunderstanding", "主節は「その問いは、思い違いの上に成り立っている」", "subj"],
      ["though a fair one", "「もっともな問いではあるが」と割り込みを入れる", "order"],
      ["since editors do not lay down the law", "「編者は決まりを押しつけるのではない」。「決まり（法）を定める」でもよい。since は理由で、「〜からだ」と受ける", "idiom"],
      ["but follow … the habits of speakers", "「話し手の習慣を追っている」（not A but B の B）", "coord"],
      ["often some years behind", "「多くの場合、何年か遅れて」。「何年も遅れて」でも、遅れだと読めていればよい", "word"],
      ["have never heard of them and would not obey them", "them は「編者」。「編者のことを聞いたこともなく、従いもしないだろう」", "refer"],
      ["if they had", "heard of them を補い、「聞いたことがあったとしても」", "ellip"] ] },

  { id: "fuyu", title: "冬を越す技", topic: "食と暮らし", lv: 2, min: 12, syn: ["倒置", "挿入", "後置修飾", "関係詞", "比較", "語義・比喩"],
    pre: "Drying fish, salting cabbage and burying carrots in sand are now left to specialists and hobbyists. A century ago they were simply what a household did in October.",
    u: "Not until the refrigerator reached ordinary kitchens did families stop passing on the skills, once as common as sewing, that had kept their grandparents fed from autumn to spring.",
    post: "Recovering those skills from books has proved harder than anyone expected.",
    gloss: [["hobbyist", "趣味で楽しむ人"]],
    marks: [["動詞", "did"], ["主語", "families"], ["動詞", "stop"]],
    bone: { q: "主節の主語と動詞はどれですか。", opts: [
      { sv: ["families", "did … stop"], ok: 1, why: "Not until … kitchens という否定の語句が前に出たので、did families stop と疑問文の語順になっています。" },
      { sv: ["the refrigerator", "reached"], c: "order", why: "reached は until の節の中の動詞です。ここを主節にすると「冷蔵庫は台所に届かなかった」となり、Not が打ち消すものが変わってしまいます。" },
      { sv: ["the refrigerator", "did … stop"], c: "order", why: "did … stop の主語は、did の後ろの families です。前にある the refrigerator を主語にすると「冷蔵庫がやめた」となり、until の節の reached の主語もなくなります。" },
      { sv: ["families", "passing on"], c: "subj", why: "passing on は stop の目的語になる動名詞です。ここを主節の動詞にすると、「やめた」が訳から消え、意味が逆になります。" } ] },
    link: { name: "かかり先", q: "that had kept their grandparents fed … は、どの語にかかりますか。", opts: [
      { en: "the skills", ok: 1, why: "once as common as sewing は、2 つのコンマで閉じた割り込みです。外すと the skills that had kept … とつながります。" },
      { en: "sewing", c: "attach", why: "直前の語に飛びついた読みです。sewing はコンマの中の割り込みの一部で、そこで切れています。「縫い物が祖父母を食べさせてきた」という訳になります。" },
      { en: "families", c: "attach", why: "「祖父母を食べさせてきた家族」となります。families と that の間には stop passing on the skills という動詞と目的語があります。that が受けるのは、その目的語の the skills です。" },
      { en: "ordinary kitchens", c: "order", why: "until の節は kitchens で終わり、その後ろから主節が始まっています。「祖父母を食べさせてきた台所」と、主節を飛びこえた訳になります。" } ] },
    mean: { name: "語義", q: "passing on the skills は、ここではどういうことですか。", opts: [
      { t: "技を、次の世代に伝えること", ok: 1, why: "前の文に、昔はどの家でもしていたことが、いまは専門家と趣味の人に任されているとあります。家で受け継がれなくなった、という流れに合うのは「伝える」です。" },
      { t: "技を習うのを断ること", c: "word", why: "pass on には「見送る、断る」の意味もあります。ここに入れると「断るのをやめた」、つまり習い始めたことになり、前の文と逆になります。" },
      { t: "技の横を通り過ぎること", c: "idiom", why: "pass と on を 1 語ずつ訳した読みです。「通り過ぎるのをやめた」では、技がどうなったのかがわかりません。" },
      { t: "技を、同じ人が使い続けること", c: "word", why: "on を「続けて」とだけ読んだ訳です。使い続けるなら keep on using と言います。この訳だと、親から子へ渡すという中身が消えます。" } ] },
    slip: { lines: [
      { t: "ふつうの家の台所に冷蔵庫が届く前に、家庭では、技を次の世代に伝えるのをやめていた。", bad: 1, c: "order", fix: "Not until A did B は「A して初めて B した」です。伝えるのをやめたのは、冷蔵庫が届いた後です。ずれた訳では、順番が逆になります。", right: "ふつうの家の台所に冷蔵庫が届いて初めて、家庭では、技を次の世代に伝えるのをやめた。" },
      { t: "それは、かつては縫い物と同じくらいありふれていて、", c: "comp", why: "once (they were) as common as sewing です。「縫い物ほどありふれてはいなかった」と読むと、同じ程度という意味が消えます。" },
      { t: "秋から春まで", c: "attach", why: "from autumn to spring は fed にかかり、食べ物が乏しい季節を表します。主節にかけると「秋から春までに伝えるのをやめた」という話になります。" },
      { t: "祖父母の食事を支えてきた技だった。", c: "voc", why: "keep＋人＋fed を「食事を支える」と開いた、正しい訳です。「祖父母を食べさせられた状態に保った」と直訳すると、日本語として読みにくくなります。" } ] },
    model: "ふつうの家の台所に冷蔵庫が届いて初めて、家庭では、かつては縫い物と同じくらいありふれていて、秋から春まで祖父母の食事を支えてきた技を、次の世代に伝えるのをやめた。",
    parts: [
      ["Not until the refrigerator reached ordinary kitchens did families stop", "「ふつうの家の台所に冷蔵庫が届いて初めて、家庭では〜するのをやめた」", "order"],
      ["passing on the skills", "「技を次の世代に伝える」", "word"],
      ["once as common as sewing", "「かつては縫い物と同じくらいありふれていた」", "comp"],
      ["the skills … that had kept", "that 節は the skills にかける。割り込みをまたぐ", "attach"],
      ["had kept their grandparents fed from autumn to spring", "「秋から春まで、祖父母が食べていけるようにしていた」", "voc", "natural"] ] }
];
