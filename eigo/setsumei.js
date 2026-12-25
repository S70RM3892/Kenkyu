/* 長文（空所補充、説明、下線部和訳）2 題。英文、設問、解答例はすべて自作。事実の裏づけは review/eigo-setsumei.md。画面は yomu.js。
   paras   段落。[ア] は空所、{A|…} は下線部
   pool    空所に入る語の候補。同じ語は 1 度しか使わない。答えた語は、次の空所の選択肢から消える
   blanks  { k 記号, line 空所のある文, ok 正解, yes 正解の理由, no: { 残っている誤答: 理由 か [理由, 原因の id] } }
   qs      { k 記号, kind "setsumei" か "wayaku", q 問い, len 字数の目安（説明だけ）, model 解答例,
             parts: [[見出し, 答案に出すこと, 原因の id（なければ省く）, 付けかえる前の id（付けかえた行だけ）]], bad: [[よくある答案, 足りない所]] }
   stages  記録の段階。空所と問いを並べた順に s0, s1, …（michi/page.js が、数だけを見る） */
EIGO.setsumei = [
  { id: "michishio", title: "わけを書かない潮の表", topic: "科学の歴史", lv: 3, min: 40, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "In the thirteenth century, a table headed “flood at London Bridge” was copied into a book belonging to the abbey of St Albans. To use it, you counted the days since the last new moon and read off the hour at which the water would be highest. Each day the hour moved on by forty-eight minutes. The table gave no reasons. Few who consulted it could have [ア] for this strange agreement between the moon and the river, and a boatman waiting to pass under the bridge with a full load would not have thanked you for trying. What he wanted was the hour, and the hour was there.",
      "It is easy to smile at knowledge of this kind, but it was not easily won. The tide, as the monk Bede had noticed centuries before, does not keep the same time in every place, so each harbor had to be watched for itself, by people patient enough to write down what they saw. The same table, carried to another port, would not have [イ]. It held no rule from which the hours of a new place could be calculated, only the habits of one stretch of one river.",
      "Now consider Galileo, one of the sharpest minds that ever turned to the sea. He believed that the tides were caused by the movement of the earth. Because the earth spins while it travels around the sun, he argued, every part of its surface is forever speeding up and slowing down, and the sea must swing back and forth in its bed like the water in a moving boat. There was one difficulty, and he knew it. On his theory the sea ought to rise once a day; as any fisherman could have told you, it rises twice. He blamed the second tide on the shape and depth of the sea, and went on believing.",
      "What makes the story painful is that the right clue was already in print. In 1609 Kepler had suggested that the moon draws the waters of the sea toward itself. Galileo was astonished that a man of such intelligence could have [ウ] to a notion like that. To him, a pull that crossed empty space belonged with spells and secret powers. He had long tried to free the study of nature from things of that sort, by admitting only causes that could be shown at work, and he [エ] Kepler's suggestion in a few lines. {A|He went wrong, in other words, by holding on to a good rule.}",
      "{B|The abbey's table, which explained nothing, could be trusted by a man with a loaded boat; Galileo's theory, which explained everything except what actually happened, could not, and it is tempting to conclude that the sea had simply been kinder to those who asked it fewer questions.} But a table knows only what has been put into it. When Newton showed, in 1687, how the pull of the moon could raise the water on two sides of the earth at once, he gave the second tide the reason that Galileo had never found. By itself, however, his explanation was of little use to a sailor. It said why there must be tides, but not when the water would be high at London Bridge, for that depends on the shape of the coast and the depth of the river.",
      "The two kinds of knowledge met at last in 1872, in a machine of wheels and pulleys designed by William Thomson. The theory that began with Newton showed what regular rhythms the moon and the sun must set going in the sea, and each main wheel stood for one of them; how far each rhythm moved the water, and how late, had to be learned from the records of the port in question. Once the wheels had been set, the machine could draw a year of tides for that port in a few hours. {C|It needed the old watchers' patience as much as it needed Newton's reasons.}",
      "Most of what carries us through a day is knowledge of the first kind. We know that the dough rises and that the old door sticks in wet weather, and few of us could say why. There is no shame in that, so long as we do not mistake a good table for a reason, or a beautiful reason for the sea."],
    gloss: [["flood", "（ここでは）満潮"], ["abbey", "修道院"], ["new moon", "新月"], ["harbor", "港"], ["spell", "まじない"], ["pulley", "滑車"], ["dough", "パンの生地"]],
    pool: ["accounted", "worked", "listened", "dismissed", "relied", "proved"],
    blanks: [
      { k: "ア", line: "Few who consulted it could have [ア] for this strange agreement between the moon and the river", ok: "accounted",
        yes: "account for 〜で「〜を説明する」です。前の文の The table gave no reasons と、後ろの文の for trying（説明しようとすること）に合います。",
        no: {
          worked: "work for 〜は「〜のために働く」です。月と川の不思議な一致は、働いて手に入れるものではありません。",
          listened: ["listen for 〜は「〜が聞こえないかと耳をすます」です。月と川の時刻の一致は、音ではありません。", "word"],
          dismissed: "dismiss は「退ける」で、目的語がすぐ後ろに来ます。for があるので入りません。",
          relied: "rely の後ろは on です。for をとって「〜をあてにする」とはいえません。",
          proved: "prove は、証明する内容がすぐ後ろに来ます。「〜を証明する」のとき、for は付きません。" } },
      { k: "イ", line: "The same table, carried to another port, would not have [イ].", ok: "worked",
        yes: "work は、ここでは「（道具ややり方が）役に立つ、うまくいく」です。次の文が、新しい場所の時刻は計算できないと理由を述べています。",
        no: {
          listened: "主語は The same table です。表は、耳を傾けることができません。",
          dismissed: "dismiss は「〜を退ける」で、目的語が要ります。文はここで終わっています。",
          relied: "rely には on 〜が要ります。意味も「表があてにする」となり、あてにする人と物が逆です。",
          proved: "prove は「〜を証明する」か「〜だとわかる」で、どちらも後ろに語が要ります。would not have proved useful なら成り立ちますが、文はここで終わっています。" } },
      { k: "ウ", line: "Galileo was astonished that a man of such intelligence could have [ウ] to a notion like that.", ok: "listened",
        yes: "listen to 〜は、音だけでなく「（考えや忠告に）耳を貸す」ときにも使います。ガリレオは、ケプラーほどの人がこの考えに耳を貸したことに驚いています。",
        no: {
          dismissed: "「退けた」なら、ガリレオと同じ考えなので、驚く理由がありません。dismiss は目的語がすぐ後ろに来るので、to とも合いません。",
          relied: "「頼った」という意味は近く見えますが、rely の後ろは on で、to は付きません。",
          proved: "prove 〜 to 人で「人に〜を証明する」です。to の後ろは a notion（考え）で人ではなく、証明する内容もありません。" } },
      { k: "エ", line: "he [エ] Kepler's suggestion in a few lines.", ok: "dismissed",
        yes: "dismiss は「（考えを）取り上げる値打ちがないと退ける」です。この考えをまじないの仲間と見ている、前の文に合います。",
        no: {
          relied: "rely は on が要るので、Kepler's suggestion をすぐ後ろに置けません。",
          proved: "形は合いますが、「ケプラーの考えを証明した」となります。まじないの仲間だと見て除こうとした、という前の内容と逆です。" } }],
    qs: [
      { k: "A", kind: "setsumei", q: "下線部 (A) はどういうことか。a good rule の中身と、それがどのような誤りにつながったのかを明らかにして、日本語で説明しなさい。", len: [90, 140],
        model: "ガリレオは、働きを示すことのできる原因だけを認め、神秘的な力を自然の研究から除くという、それ自体は正しい方針を守った。そのために、月が海の水を引くという、正しい手がかりだったケプラーの考えまで退け、潮の原因を見誤ったということ。",
        parts: [
          ["a good rule の中身", "働きを示せる原因だけを認める（まじないのような力を、自然の研究から除く）", "refer"],
          ["きまりを当てはめた相手", "月が海の水を引くという、ケプラーの考えを退けた"],
          ["went wrong の中身", "その考えは正しい手がかりだった。だから、潮の原因を（地球の動きだと）見誤った", "idiom"],
          ["by holding on to のつながり", "よいきまりを「守ったせいで」間違えた、という関係を出す。きまりを破ったからではない", "attach"]],
        bad: [
          ["ガリレオは、潮が地球の動きで起きるという自分の考えにこだわったために、間違えたということ。", "a good rule を、潮についての自分の理論と取っています。in other words は、すぐ前の内容の言いかえです。すぐ前で守っているのは、「働きを示せる原因だけを認める」という研究のきまりです。"],
          ["よいきまりを守り続けたために、ガリレオは間違ってしまったということ。", "英文を訳しただけです。どんなきまりか、何をどう間違えたのかが、どちらも書かれていません。"]] },
      { k: "B", kind: "wayaku", q: "下線部 (B) を日本語に訳しなさい。",
        model: "修道院の表は、何ひとつ説明してはいなかったが、荷を積んだ舟を持つ人が信頼できるものだった。一方、ガリレオの理論は、実際に起こることを除けばすべてを説明していたのに、信頼できるものではなかった。そこで、海は、自分にあまり問いかけない人たちに、より親切だったというだけのことだ、とつい結論したくなる。",
        parts: [
          ["The abbey's table … could be trusted by a man with a loaded boat", "「修道院の表は、荷を積んだ舟を持つ人が信頼できた」", "subj"],
          ["which explained nothing", "「何ひとつ説明していなかった」。表の説明", "neg"],
          ["everything except what actually happened", "「実際に起こることを除いて、すべて」。except の後ろの what は「〜すること」", "word"],
          ["Galileo's theory … could not", "not の後ろに be trusted を戻し、「信頼できなかった」", "ellip"],
          ["it is tempting to conclude that", "「つい〜と結論したくなる」。it は to conclude 以下", "idiom"],
          ["asked it fewer questions", "it は「海」。「海にあまり問いかけない」", "refer"],
          ["had simply been kinder to those who", "「〜する人たちのほうに、より親切だっただけだ」。比べる相手は、多く問いかけた人", "comp"]],
        bad: [
          ["…ガリレオの理論は、実際に起こること以外はすべて説明したが、そうすることができず、…", "could not の後ろに、直前の explained を戻した訳です。セミコロンの前の could be trusted と組になっているので、戻すのは be trusted です。"],
          ["…海は、質問の少ない人たちに対して、単純に優しかったと結論することは誘惑的である。", "kinder の比べる気持ちと、it（海）が落ちています。tempting は、ここでは「つい〜したくなる」と人の気持ちに開きます。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) のように言えるのはなぜか。the old watchers' patience と Newton's reasons がそれぞれ何を指すかがわかるように、日本語で説明しなさい。", len: [100, 160],
        model: "月や太陽がどんなリズムで海を動かすかは、ニュートンに始まる理論からわかる。しかし、それぞれのリズムがある港の水をどれだけ、どれほど遅れて動かすかは、その土地の地形によって違い、理論だけでは決まらない。人々がその港の潮を根気よく見て残した記録も使わないと、機械を合わせて潮を予測することができないから。",
        parts: [
          ["Newton's reasons", "潮がなぜ起こるかの説明。月や太陽が海を動かす、という理論", "refer"],
          ["理論が受け持つこと", "月や太陽が、海にどんな決まったリズムを起こすかを示す（機械の歯車が、その 1 つずつを表す）"],
          ["the old watchers' patience", "港ごとに、潮を根気よく見て書きとめること（その記録）", "idiom"],
          ["記録が受け持つこと", "それぞれのリズムが、その港の水をどれだけ、どれほど遅れて動かすかは、記録からしかわからない。土地の形で変わり、理論だけでは決まらない"],
          ["as much as の関係", "両方がそろって、はじめて予測できる。片方だけでは足りない", "comp"]],
        bad: [
          ["機械は多くの歯車と滑車でできていて、作るのに、ニュートンの理論と同じくらい、昔の人のような忍耐が要ったから。", "patience を、機械を作る人のがまんと取っています。the old watchers は、第 2 段落に出てきた、港の潮を見て書きとめた人たちです。"],
          ["潮の時刻は港ごとに違うので、その港の記録がないと、機械を動かせなかったから。", "記録が要るわけは書けています。as much as のもう一方、理論が何の役に立つのかが抜けています。"]] }] },

  { id: "kagami", title: "半分の大きさの顔", topic: "心と感覚", lv: 3, min: 40, stages: ["ア", "イ", "ウ", "エ", "A", "B", "C"],
    paras: [
      "The next time the bathroom mirror is covered with steam, try a small experiment. Stand in front of it, close one eye, and with the tip of a finger trace the outline of your head on the glass. Then step aside and look at what you have drawn. It is far too small: half as wide as your head, and half as tall. Nor will it help to stand farther back, for the outline stays half your size however far away you go. The art historian Ernst Gombrich recommended the experiment in 1960, and psychologists who have studied the matter since then report that people who have not tried it are [ア] to get the answer wrong. They expect an outline as large as the head itself, or one that shrinks as they walk away.",
      "The geometry is simple enough. The person in the mirror seems to stand as far behind the glass as you stand in front of it, so the glass cuts every line between the two of you exactly in the middle. What is harder to explain is that we can meet this half-sized head every morning for fifty years without once becoming [イ] of its size. The reason, I think, is that we never look at the glass. We look past it, at the person who seems to be standing on the far side, and that person is, of course, just as big as we are.",
      "The mirror keeps another secret from us. The head it shows is reversed, so that the hair falls to the wrong side and the crooked smile climbs toward the wrong ear. This reversed face is [ウ] to its owner and strange to everyone else. In 1977 three psychologists put the difference to use. They photographed a number of people, printed each portrait in two ways, once as the world sees the face and once as the mirror shows it, and asked which of the two was more pleasing. The people in the pictures tended to choose the mirror print; their friends, shown the same pair, tended to choose the other. The usual explanation is that we grow [エ] of whatever we have seen often. {A|Both sides were choosing what they knew, and for that very reason they could not agree.}",
      "A photograph, you may say, would show us what we really look like. But what a mirror hides from us goes far beyond left and right. The moment we catch sight of ourselves we lift the chin and arrange the mouth; the face in the glass is always a face that knows it is being watched. The one that listens to a long story, the one that hears bad news on the telephone, the one that falls asleep on a train: these we have never met, and a camera catches them only by accident. {B|Of the thousands of faces that we wear in the course of a day, the one we know best is the one we put on for nobody but ourselves, and the rest are known only to people who, if we asked them, would be at a loss to say what they had seen.}",
      "They would be at a loss because they had not been looking at a face at all, or not as one looks at a picture. They had been looking for what lay behind it. My sister can tell that I am about to lose my temper before I know it myself, and yet, when a stranger was to meet me at a station, she told him to look for a person with brown eyes. My eyes are gray. {C|In this respect a friend looks at my face much as I look into a mirror.}",
      "I used to think of my face as the most private thing I owned. It now seems to me more like the front of a house. I live behind it, and may even repaint it from time to time, but it is the neighbors across the street who have the view. So when my sister looks up from her book and asks what the matter is, I no longer say, “Nothing.” I say, “I was hoping you could tell me.”"],
    gloss: [["steam", "湯気"], ["trace", "なぞる"], ["outline", "輪郭"], ["geometry", "図形の理屈"], ["crooked", "ゆがんだ"], ["portrait", "顔の写真"], ["lose one's temper", "怒りだす"]],
    pool: ["likely", "aware", "familiar", "fond", "capable", "similar"],
    blanks: [
      { k: "ア", line: "people who have not tried it are [ア] to get the answer wrong", ok: "likely",
        yes: "be likely to do で「〜しそうだ、たいてい〜する」です。後ろの文が、どう間違えるかを述べています。",
        no: {
          aware: "aware の後ろは of 〜か that 〜です。「〜することに気づいている」を to do で表すことはできません。",
          familiar: "be familiar to 〜の to は前置詞で、後ろには人が来ます。動詞の原形 get は続きません。",
          fond: "fond の後ろは of 〜です。「〜するのが好きだ」は be fond of 〜ing です。",
          capable: "「間違えることがありうる」と読みたくなりますが、capable の後ろは of 〜ing です。to do は続きません。",
          similar: "be similar to 〜の to は前置詞で、後ろには名詞が来ます。動詞の原形 get は続きません。" } },
      { k: "イ", line: "without once becoming [イ] of its size", ok: "aware",
        yes: "become aware of 〜で「〜に気づく」です。次の文の「ガラスを見ていないから」が、気づかない理由になります。",
        no: {
          familiar: "「〜をよく知っている」は be familiar with 〜です。of は付きません。",
          fond: "「大きさが好きになる」となります。次の「ガラスを見ていないから」は、好きにならない理由ではなく、気づかない理由です。",
          capable: ["capable of の後ろは「できること」です。「その大きさができるようになる」では、意味をなしません。", "word"],
          similar: "similar の後ろは to です。of は付きません。" } },
      { k: "ウ", line: "This reversed face is [ウ] to its owner and strange to everyone else.", ok: "familiar",
        yes: "be familiar to 人で「人にとって見慣れている」です。後ろの strange to everyone else（ほかのみんなには見慣れない）と反対の組になります。",
        no: {
          fond: "fond は、好きだと思う人を主語にします。顔は主語にならず、後ろも of です。",
          capable: "capable の後ろは of です。to は付きません。",
          similar: ["to は付きますが、「持ち主に似ている」となります。strange to everyone else と組になるのは、「見慣れている」という意味の語です。", "coord"] } },
      { k: "エ", line: "we grow [エ] of whatever we have seen often", ok: "fond",
        yes: "grow fond of 〜で「〜が好きになる」です。どちらの写真が好ましいかを選んだ実験なので、「よく見たものが好きになる」が説明になります。",
        no: {
          capable: ["「よく見たものができるようになる」となり、意味をなしません。", "word"],
          similar: "similar の後ろは to です。意味も「見たものに似てくる」となり、写真を選んだ理由になりません。" } }],
    qs: [
      { k: "A", kind: "setsumei", q: "下線部 (A) について、Both sides がだれを指すかを明らかにし、選ぶ写真が分かれたのはなぜかを日本語で説明しなさい。", len: [90, 150],
        model: "人は見慣れたものを好きになる。写真に写った本人が見慣れているのは、鏡に映る左右が逆の顔だが、友人が見慣れているのは、逆になっていない顔である。どちらも自分が見慣れた顔を選んだので、本人は鏡の向きの写真を、友人はふつうの向きの写真を好むことになったから。",
        parts: [
          ["Both sides", "写真に写った本人と、その友人", "refer"],
          ["that very reason の中身", "どちらも、見慣れたもののほうを好んだ", "idiom"],
          ["本人が見慣れた顔", "鏡で見る、左右が逆の顔。だから鏡の向きの写真を選んだ"],
          ["友人が見慣れた顔", "じかに見る、逆になっていない顔。だから、ふつうの向きの写真を選んだ"]],
        bad: [
          ["本人は自分の顔をよく知っているが、友人は本人ほどよく知らないので、選ぶ写真が違ったから。", "Both sides were choosing what they knew に合いません。友人も、自分がよく知っている顔を選んでいます。違うのは、知っている程度ではなく、見慣れた向きです。"],
          ["本人も友人も、見慣れた顔のほうを選んだから。", "これだけでは、同じ写真を選びそうに読めます。見慣れた顔が、本人と友人とで左右逆だということが要ります。"]] },
      { k: "B", kind: "wayaku", q: "下線部 (B) を日本語に訳しなさい。",
        model: "一日のうちに私たちが見せる何千もの顔のうち、私たちがいちばんよく知っているのは、ほかのだれでもなく自分だけに向けて作る顔である。残りの顔を知っているのはほかの人たちだけだが、その人たちも、もし私たちが尋ねたとしたら、自分が何を見たのかを言おうとして答えに困るだろう。",
        parts: [
          ["the one we know best is the one", "one は「顔」。「いちばんよく知っている顔は、〜の顔だ」", "subj"],
          ["Of the thousands of faces that", "前に出た Of 〜を「何千もの顔のうちで」と訳し、the one we know best につなぐ", "order"],
          ["faces that we wear in the course of a day", "「一日のうちに見せる（浮かべる）顔、表情」。wear を「着る」としない", "idiom"],
          ["we put on for nobody but ourselves", "「自分のほかにはだれのためでもなく作る」。but は「〜を除いて」", "neg"],
          ["the rest are known only to people who", "the rest は「残りの顔」。「残りの顔を知っているのは、〜の人たちだけだ」", "refer"],
          ["if we asked them, would be", "「もし尋ねたとしたら、〜だろう」。実際には尋ねていない", "mood"],
          ["at a loss to say what they had seen", "「何を見たのかを言おうとして困る」。loss を「失う」としない", "word"]],
        bad: [
          ["…いちばんよく知っているのは、だれでもないが自分のために身につけるものであり、…", "but を「しかし」と取っています。nobody but ourselves で「自分以外のだれでもない」です。the one が「顔」であることも、出ていません。"],
          ["…残りは、もし尋ねれば、見たものを言って途方に暮れるような人々にだけ知られている。", "at a loss to say は、「言おうとしても言えずに困る」です。言った後で困るのではありません。"]] },
      { k: "C", kind: "setsumei", q: "下線部 (C) はどういうことか。友人が私の顔を見るときと、私が鏡を見るときに共通することを、それぞれの場合の具体的な内容をあげて、日本語で説明しなさい。", len: [110, 170],
        model: "私は鏡を見るとき、向こう側に立っているように見える自分を見ていて、ガラスに映る像が半分の大きさであることには気づかない。友人も私の顔を見るとき、その奥にある気持ちを見ていて、目の色のような顔そのものの特徴には気づかない。どちらも、目の前の面を通りこして、その先にあるものを見ているということ。",
        parts: [
          ["鏡で見ているもの", "ガラスの面ではなく、向こう側に立っているように見える自分", "refer"],
          ["鏡で気づかないもの", "ガラスの上の像の大きさ（実物の半分しかないこと）"],
          ["友人が見ているもの", "顔の奥にあるもの（怒りだしそうだといった気持ち）。例の sister は、姉でも妹でもよい", "idiom"],
          ["友人が気づかないもの", "目の色など、顔そのものの見た目。例をあげるか、「顔の見た目」とまとめる"],
          ["共通すること（In this respect）", "目の前の面を通りこして、その先を見ているので、面そのものに気づかない", "comp"]],
        bad: [
          ["友人は、私が鏡で見るのと同じように、左右が逆になった私の顔を見ているということ。", "友人が見る顔は、左右が逆になっていません（第 3 段落）。In this respect（この点で）が指すのは、すぐ前の、見た目に気づかずその奥を見ている、という内容です。"],
          ["友人も私も、相手の顔をよく見ていないということ。", "見ていない所だけを書いています。その代わりに何を見ているのかが抜け、鏡の話の中身（像の大きさに気づかない）もありません。"]] }] }
];
