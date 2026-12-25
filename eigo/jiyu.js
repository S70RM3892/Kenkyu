/* 自由英作文の診断 2 題（会話文の補充と、意見を書くもの）。問い、会話、設問、答案例はすべて自作。画面は kaku.js。
   talk = [話す人, 発言] の会話（数字だけの発言は空所の番号）か、ask = 英語の問い。task は日本語の指示。note は話の背景。
   fields は答案の欄 [記録の名前の後ろ, 見出し, 語数の下限, 上限]。
   suji（内容の筋）→ tsunagi（文のつながり）→ weak（答案例の弱い所）→ 確認表 の順に解く。
   opts、weak.lines、models、parts の形は waei.js と同じ。line は設問の前に出す英文 */
EIGO.jiyu = [
  { id: "k-chime", title: "五時の音楽", topic: "会話文の補充", lv: 2, min: 15,
    task: "留学生の Emma と Naoki が話しています。(1) と (2) に入る Naoki の発言を、前後とつながるように英語で書きましょう。",
    talk: [
      ["Emma", "Every day at five, I hear slow music from a loudspeaker near the park. What is it for?"],
      ["Naoki", 1],
      ["Emma", "I see. But most people carry a phone these days. Do we still need it?"],
      ["Naoki", 2],
      ["Emma", "Oh, that makes sense. I hope they never turn it off, then."]],
    note: "参考：日本の多くの町では、夕方にスピーカーから音楽が流れます。子どもに帰る時刻を知らせるほか、災害のときに使うスピーカーが動くかどうかを確かめる役目もあります。",
    fields: [["-1", "(1) の発言", 12, 20], ["-2", "(2) の発言", 25, 40]],
    suji: [
      { q: "(1) に入る内容として、Emma の問いに答えているのはどれですか。", opts: [
        { t: "子どもに、家へ帰る時刻だと知らせるための音楽だ。", ok: 1, why: "What is it for? は「何のためのものか」を問う文です。目的を答えています。" },
        { t: "この町で昔から親しまれている、古い歌だ。", k: "suji", why: "どんな曲かを答えています。Emma が知りたいのは、流す目的です。" },
        { t: "市役所が、町のあちこちのスピーカーから流している。", k: "suji", why: "だれが、どこから流すかを答えています。何のためかは、わからないままです。" },
        { t: "静かな曲なので、聞くと気持ちが落ち着く。", k: "suji", why: "曲の感想を答えています。What do you think of it? と聞かれたときの答えです。" } ] },
      { q: "(2) に入る内容として、前の問いにも、後の Emma の言葉にもつながるのはどれですか。", opts: [
        { t: "必要だ。大地震で電話が使えなくても、あのスピーカーなら知らせられる。", ok: 1, why: "Do we still need it? に「必要だ」と答え、電話だけでは足りない理由を出しています。だから Emma は「ずっと止めないでほしい」と言えます。" },
        { t: "もう必要ない。音がうるさいという人もいるし、毎日流すのはむだだ。", k: "suji", why: "意見としては成り立ちます。ただ、これでは後の I hope they never turn it off, then.（それなら、ずっと止めないでほしい）につながりません。" },
        { t: "必要だ。毎日五時に、公園の近くのスピーカーから音楽が流れる。", k: "suji", why: "理由になっていません。Emma が最初に言ったことを、くり返しただけです。" },
        { t: "電話は便利だ。Emma も、もっとよい電話に買いかえたほうがよい。", k: "suji", why: "問われているのは、音楽がまだ必要かどうかです。電話の買い物に、話が移っています。" } ] } ],
    tsunagi: [
      { q: "(2) の途中の文です。so では、前と後ろがうまくつながりません。so を何に直しますか。", line: "Phones are useful, so they may not work after a big earthquake.", opts: [
        { en: "but", ok: 1, why: "前は電話のよい点、後ろは電話が使えない場面です。向きが変わるので、but でつなぎます。" },
        { en: "because", k: "imi", why: "「大地震の後に使えないかもしれないから、便利だ」という意味になります。使えないことは、便利な理由になりません。" },
        { en: "if", k: "imi", why: "「大地震の後に使えないかもしれないなら、便利だ」という意味になります。" },
        { en: "or", k: "imi", why: "「または」と、2 つのうちのどちらかを言う語です。便利なことと、使えないかもしれないことは、どちらも本当のことなので、選ぶ形にはなりません。" } ] },
      { q: "続きの文です。（　）に入れると、「毎日流すこと」と「確かめられること」がつながるのはどれですか。", line: "The city plays music through the speakers every day. (　　), it can make sure that they are working.", opts: [
        { en: "That way", ok: 1, why: "「そうすることで」という意味です。前の文が方法、後ろの文がそれでできることです。" },
        { en: "However", k: "imi", why: "「しかし」と、逆の内容をつなぐ語です。毎日流すことと確かめられることは、逆の内容ではありません。" },
        { en: "For example", k: "imi", why: "「たとえば」と、実例を出す語です。確かめられることは、毎日流すことの実例ではありません。" },
        { en: "Otherwise", k: "imi", why: "「そうしなければ」という意味です。「流さなければ確かめられる」となり、話が逆になります。" } ] } ],
    weak: { q: "(2) の答案例です。「必要だ」という答えを、かえって弱くしている行が 1 つあります。その行を選んでください。", lines: [
      { t: "Yes, I think we do.", why: "Do we still need it? に、最初に答えています。do は need it の代わりです。" },
      { t: "Small children don’t usually carry phones, so they still need the music.", why: "電話を持たない人を出し、「たいていの人は電話を持っている」という Emma の言葉に答えています。" },
      { t: "Also, you can easily check the time on your phone.", bad: 1, k: "suji", fix: "時刻が電話でわかるなら、音楽は要らないことになります。「必要だ」という自分の答えと、逆の立場の理由です。", right: "Also, phones do not always work." },
      { t: "After a big earthquake, those speakers can tell everyone what to do.", why: "災害のときの役目を言い、スピーカーが要る理由を足しています。" } ] },
    models: [
      ["(1) の例", "It tells children that it is time to go home. Many towns play music like that every evening."],
      ["(1) の別の例", "It’s a signal for children playing outside. When they hear it, they know they should go home."],
      ["(2) の例", "Yes, I think we do. Phones may not work after a big earthquake, but the speakers around town can still tell everyone what to do. Playing the music every day shows that they are working."],
      ["(2) の別の例", "I think so. Small children don’t usually carry phones, and they get so absorbed in playing that they forget the time. The music reaches all of them at once, so nobody has to go around calling them home."]],
    parts: [
      ["(1) で、何のための音楽かを答えた", "曲名や感想ではなく、目的を書く", "mokuteki", "suji"],
      ["(2) の最初で、必要かどうかを答えた", "Yes, I think we do. など。後の Emma の言葉につながるのは「必要だ」のほう", "tachiba", "suji"],
      ["(2) で、電話だけでは足りない理由を書いた", "電話が使えない場面や、電話を持たない人を出すなど", "riyu", "suji"],
      ["文と文の向きが合っている", "逆の内容は but、理由は because、結果は so", "muki", "imi"],
      ["文法を見直した", "children は複数なので are や they で受ける。music は数えないので a も s も付けない", "katachi", "bunpo"],
      ["語数が決まりに入っている", "(1) は 12〜20 語、(2) は 25〜40 語。短縮形は 1 語と数える", "gosu", "suji"] ] },

  { id: "k-taikutsu", title: "退屈は役に立つか", topic: "意見を書く", lv: 3, min: 20,
    task: "次の問いに、80〜100 語の英語で答えましょう。",
    ask: "Some people say that being bored is good for you. Do you agree or disagree? Give your reasons and at least one example.",
    fields: [["", "自分の答案", 80, 100]],
    suji: [
      { q: "賛成の立場で書くことにします。意見、理由、例がつながっている筋はどれですか。", opts: [
        { t: "退屈は役に立つ → することがないと、自分で楽しみを考え出す → 電車が遅れて退屈し、駅で絵を描き始めた話", ok: 1, why: "絵を描き始めたことが、「自分で楽しみを考え出す」という理由の実例になっています。" },
        { t: "退屈は役に立つ → することがないと、自分で楽しみを考え出す → 予定がいっぱいで、ずっと忙しかった夏休みの話", k: "suji", why: "例が理由を支えていません。忙しかった話なので、することがないときに何が起きるかを示せません。" },
        { t: "退屈は役に立つ → 退屈すると、時間がとても長く感じられる → 授業がなかなか終わらなかった日の話", k: "suji", why: "理由が意見を支えていません。時間が長く感じられることは、役に立つ理由になりません。" },
        { t: "退屈は役に立つ → 忙しい人ほど、多くのことを身につける → 部活と勉強を両立した先輩の話", k: "suji", why: "忙しいほうがよいという、逆の立場の理由です。意見と理由の向きが反対になっています。" } ] } ],
    tsunagi: [
      { q: "However では、前と後ろがうまくつながりません。何に直しますか。", line: "When I have nothing to do, I start looking for something interesting. However, when my train was delayed last winter, I began to draw the people on the platform.", opts: [
        { en: "For example", ok: 1, why: "後ろは、前の文に書いたことが実際に起きた話です。実例を出す For example でつなぎます。" },
        { en: "Nevertheless", k: "imi", why: "「それにもかかわらず」という意味で、However と同じく逆の内容をつなぎます。後ろの文は前の文の実例なので、逆ではありません。" },
        { en: "On the other hand", k: "imi", why: "「その一方で」と、2 つのことを比べる語です。ここには、比べる相手がありません。" },
        { en: "Otherwise", k: "imi", why: "「そうしなければ」という意味です。「おもしろいことを探さなければ、絵を描き始めた」となり、話が合いません。" } ] },
      { q: "この例の後に 1 文を足して、「退屈は役に立つ」という意見に戻します。どの文を足しますか。", line: "My train was delayed for an hour, and I had nothing to do. So I took out a pencil and began to draw the people on the platform.", opts: [
        { en: "That boring hour gave me a hobby that I still enjoy.", ok: 1, why: "退屈な時間（That boring hour）と、そこから得たもの（a hobby）が 1 文に入り、意見に戻っています。" },
        { en: "The train finally came, and I got home at seven.", k: "suji", why: "話の続きを書いただけです。退屈がどう役に立ったのかが、わからないままです。" },
        { en: "That is why trains should never be late.", k: "suji", why: "電車の遅れについての、別の意見になります。待ち時間が役に立ったという話とも合いません。" },
        { en: "Drawing people is harder than drawing buildings.", k: "suji", why: "絵の難しさに、話が移っています。退屈のことに戻っていません。" } ] } ],
    weak: { q: "答案例です（語数は決まりより短くしてあります）。最初の行の意見とつながっていない行が 1 つあります。その行を選んでください。", lines: [
      { t: "I agree that being bored is good for us.", why: "賛成だと、最初にはっきり言っています。" },
      { t: "When people have nothing to do, they begin to think for themselves and come up with new ideas.", why: "退屈が何の役に立つかを言った、1 つ目の理由です。" },
      { t: "For example, my grandfather had nothing to do one snowy winter, so he started making toys out of old boxes. Now children in the neighborhood love them.", why: "することがなかった冬に、おもちゃ作りを思いついた話です。前の行の「新しい考えが出る」の実例になっています。" },
      { t: "Another reason is that many young people use their smartphones every day.", bad: 1, k: "suji", fix: "毎日使う人が多いのは事実かもしれませんが、退屈が役に立つ理由になっていません。次の行にも phone が出ますが、同じ話題の語があるだけで、理由にはなりません。Another reason と書いたら、最初の意見を支える内容を続けます。", right: "Another reason is that a quiet hour without a phone lets a tired mind rest." },
      { t: "So the next time I feel bored, I will not reach for my phone right away.", why: "退屈をすぐに消さないと言い、最初の意見に戻って結んでいます。" } ] },
    models: [
      ["賛成の例", "I agree that being bored is good for us. When we have nothing to do, we start looking for something interesting on our own. For example, last winter my train was delayed for an hour, and my phone battery was dead. I soon got bored, so I took out a pencil and began to draw the people on the platform. I enjoyed it so much that I still draw every day. If I had been busy with my phone, I would never have discovered this hobby. A little boredom gives us a chance to find what we like."],
      ["反対の例", "I disagree with this idea. People say that boredom makes us creative, but in my experience, it usually just makes us waste time. For example, last summer I had no plans at all. I thought I would try something new, but I just lay on the sofa and watched the same videos again and again. In September, when school and club activities kept me busy, I managed to read three novels during my short breaks. Having something to do gives our days a rhythm, and that rhythm gives us energy. We need rest, not boredom."]],
    parts: [
      ["最初の文で、賛成か反対かを言った", "I agree that … や I disagree with …。どちらの立場でもよい", "tachiba", "suji"],
      ["理由が、その立場を支えている", "理由の後に「だから役に立つ」「だから役に立たない」と続けて、意味が通るか", "riyu", "suji"],
      ["例が、理由の実例になっている", "いつ、だれが、何をして、どうなったかまで書く", "rei", "suji"],
      ["文と文の向きが合っている", "for example の後ろは実例、but の後ろは逆の内容、so の後ろは結果", "muki", "imi"],
      ["時制がそろっている", "意見やいつものことは現在形、1 回の体験は過去形", "etense", "bunpo"],
      ["bored と boring を使い分けた", "退屈している人は bored、人を退屈させる物は boring", "bored", "goho"],
      ["語数が 80〜100 語に入っている", "短縮形は 1 語と数える", "gosu", "suji"] ] }
];
