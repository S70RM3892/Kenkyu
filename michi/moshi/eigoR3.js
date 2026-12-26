/* 共通テストの通し：英語リーディング 第 3 回。英文と図はすべて自作で、人、学校、会社、町、島、調査の数は作ったもの。設計、事実の裏づけ、似た問題の調べは review/moshi-eigoR3.md */
{
/* 第 1 問：F の字のスタンプ。ura は左右を逆にするか、nuki は字を切り取ってまわりを残すか。黒い所が、残っていて色の付く所 */
const EF = [[46, 28], [88, 28], [88, 41], [60, 41], [60, 58], [79, 58], [79, 71], [60, 71], [60, 102], [46, 102]];
const hanko = (ura, nuki, t) => ({ t, draw: z => { const P = EF.map(([x, y]) => [ura ? 130 - x : x, y]), d = P.map(([x, y], i) => (i ? "L" : "M") + x + " " + y).join("") + "Z", M = ura ? "M18 12L112 12L112 118L18 118Z" : "M18 12L18 118L112 118L112 12Z"; return z.svg(130, 130, nuki ? z.path(M + d, "solid") : z.poly(P, "solid"), z.rect(18, 12, 94, 106, "bold")); } });
const kaado = z => z.svg(130, 150, z.rect(8, 6, 114, 138), z.poly(EF.map(([x, y]) => [x - 2, y + 10]), "solid"));
/* 第 7 問：雑音の波と、足す音の波 */
const zatsu = x => Math.sin(x) + .5 * Math.sin(2 * x), nami = f => z => z.graph(130, 116, { x: [0, 14], y: [-1.7, 1.7], name: ["time", ""], o: false }, G => G.f(f, "main", [0, 12.56]));
const oto = (t, f) => ({ t, draw: nami(f) });
/* 第 8 問：1 年間に止まった便の数。[季節, 天気, ほか] */
const KEKKO = [["Spring", 12, 3], ["Summer", 6, 4], ["Autumn", 20, 3], ["Winter", 34, 3]];
const obi = z => z.svg(326, 220, z.rect(8, 6, 14, 14, "area"), z.rect(8, 6, 14, 14), z.text(28, 18, "Strong wind or high waves", "start"), z.rect(8, 28, 14, 14, "solid"), z.text(28, 40, "Engine trouble or lack of staff", "start"),
  KEKKO.map(([t, a, b], i) => { const y = 58 + i * 40; return [z.text(62, y + 18, t, "end"), z.rect(70, y, a * 5.8, 26, "area"), z.rect(70, y, a * 5.8, 26), z.text(70 + a * 2.9, y + 18, String(a), "middle"), z.rect(70 + a * 5.8, y, b * 5.8, 26, "solid"), z.text(76 + (a + b) * 5.8, y + 18, String(b), "start")]; }), z.line(70, 52, 70, 214));

MOSHI.add({
  sub: "eigo", id: "eigoR3", name: "英語リーディング 第 3 回", min: 80, full: 100, order: 1.7,
  note: "共通テストと同じ時間、配点、長さで解く、自作の問題です。設問も英語です。第 1 問から第 4 問を 27 分で終えると、長い文章の第 6 問と第 8 問に時間を回せます。",
  parts: [
    { id: "a", no: "第 1 問", title: "ゴムのスタンプを作る", pt: 6, min: 4,
      lead: [
        "You have signed up for a weekend activity at the community center in your town. You are reading a page about it.",
        "**Make Your Own Rubber Stamp!**",
        "Saturday, March 6, from 1 p.m. to 4 p.m. in Room 3",
        "In a single afternoon, you will transform a simple picture or a letter into a stamp that will last for years.",
        "**Before the workshop**",
        "Choose your design and draw it on paper in soft pencil. It must be no larger than four centimeters on each side. Knives, rubber blocks, and ink will be provided.",
        "**At the workshop**",
        "**Step 1**: Place your drawing face down on the rubber and rub the back of the paper. The pencil lines will move onto the rubber. Your design will now appear reversed, as if in a mirror. Don't worry! Printing will make it normal again.",
        "**Step 2**: Cut away the surrounding white areas. Only the parts that remain standing will carry the ink.",
        "**Step 3**: Press the stamp gently onto the ink, and then onto a card.",
        "**Please note**",
        "・Children under twelve are welcome, but an adult must sit beside them whenever they use a knife.",
        "・Participants may take home their stamp and three printed cards. Additional rubber blocks cost 200 yen each.",
        "・If you need additional time, you may continue in Room 3 on the following Monday evening. Knives must not leave the building." ],
      qs: [
        { type: "choice", q: "Before the workshop, participants should ＿＿.", pt: 2, unit: "yomi2", to: 0, opts: [
          { t: "obtain a knife and a block of rubber", soto: 1, why: "ナイフ、ゴム、インクは、会場で用意されます（will be provided）。買っておく必要はありません。" },
          { t: "prepare a small drawing in pencil", ok: true, why: "Before the workshop の所に、図案を選んで、紙にやわらかい鉛筆でかくようにとあります。1 辺が 4 cm までなので、小さい絵です。" },
          { t: "draw their design as if in a mirror", soto: 1, why: "左右が逆になるのは、当日の Step 1 で、紙をふせてこすったときです。家では、ふつうの向きでかきます。" },
          { t: "practice cutting away white areas", soto: 1, why: "白い所を切り取るのは、当日の Step 2 です。練習してくるようには書かれていません。" } ] },
        { type: "choice", q: "Which of the following is permitted?", pt: 2, unit: "jodoushi", to: 1, opts: [
          { t: "A beginner borrows a knife and finishes the stamp at home.", soto: 1, why: "Knives must not leave the building とあります。続きは、月曜の夜に Room 3 でします。" },
          { t: "A participant takes home a second rubber block for free.", soto: 1, why: "持ち帰ってよいのは、スタンプと、印刷したカード 3 枚です。追加のゴムは 1 つ 200 円かかります。" },
          { t: "A student prints a design ten centimeters wide.", soto: 1, why: "図案は、1 辺が 4 cm までです（no larger than four centimeters）。" },
          { t: "An eleven-year-old uses a knife next to her father.", ok: true, why: "12 歳より下の子は、大人がとなりにすわっていれば、ナイフを使えます。11 歳で、父親がとなりにいるので、条件に合います。" } ] },
        { type: "choice", q: "You want to print the card below. Which picture shows what your stamp should look like after Step 2? (The black areas are the parts that remain standing.)", fig: { draw: kaado, t: "白いカードに、黒い F の字が、ふつうの向きで印刷されている", cap: "The card" }, pt: 2, unit: "yomi2", to: 7, opts: [
          { ...hanko(false, false, "四角いゴム。ふつうの向きの F の字が黒く、まわりは白い"), why: "ふつうの向きの F を押すと、カードでは左右が逆になります。スタンプの上では、鏡に映したような（as if in a mirror）向きになっているはずです。" },
          { ...hanko(true, true, "四角いゴム。左右が逆の F の字が白く、まわりは黒い"), why: "向きは合っていますが、字のほうを切り取っています。残っている所にインクが付くので、黒い四角の中に白い F が出ます。" },
          { ...hanko(true, false, "四角いゴム。左右が逆の F の字が黒く、まわりは白い"), ok: true, why: "Step 1 で図案は左右が逆になり、Step 2 でまわりの白い所を切り取ります。残った字にインクが付き、押すと、ふつうの向きの黒い F になります。" },
          { ...hanko(false, true, "四角いゴム。ふつうの向きの F の字が白く、まわりは黒い"), why: "向きも、残す所も逆です。押すと、黒い四角の中に、左右が逆の白い F が出ます。" } ] } ] },

    { id: "b", no: "第 2 問", title: "明かりをつけたままの映画", pt: 12, min: 8,
      lead: [
        "Your class is making a list of inexpensive improvements that could help more residents enjoy their town. You have found the following article on a local news website.",
        "**Lights On at the Cinema**",
        "On the first Tuesday of every month, something appears to be wrong at the Palm Cinema. The film has already started, but the lights are still half on. The sound is lower than usual, and nobody complains when members of the audience talk, stand up, or walk around. These “Bright Screenings” were introduced two years ago. The films and the tickets are exactly the same as at ordinary screenings.",
        "The manager, Dale Nolan, originally designed them for parents with babies. “In the dark, parents worry about every little sound their child makes,” he explains. At the very first screening, however, he counted more gray heads than babies. Steps are difficult to see in a dark theater, so many older customers appreciated the soft lighting. Last year, approximately 1,500 people attended Bright Screenings. About half of them were over sixty-five, and about a third were accompanied by small children. Nolan believes that every cinema should offer similar screenings. From next month, his own cinema will hold them twice a month.",
        "**Comments from customers**",
        "**Rosa (mother of a one-year-old)**: Last week, my son started crying in the middle of the film. At an ordinary screening, I would have left immediately. Instead, I walked up and down beside the wall until he fell asleep, and I saw the ending of a film for the first time in a year.",
        "**Mr. Feld (retired teacher)**: Finally, I can find my seat without holding my wife's arm. I wouldn't choose a Bright Screening for a serious drama, because the conversations around me can be distracting. For a comedy, though, it's perfect. People laugh more freely when they can see one another." ],
      qs: [
        { type: "choice", q: "Which of the following is **not** different at a Bright Screening?", pt: 3, unit: "yomi2", to: 4, opts: [
          { t: "The behavior permitted in the audience", why: "話す、立つ、歩くことを、だれも責めません。ふつうの上映とは違います。" },
          { t: "The brightness of the theater", why: "明かりは半分ついたままです（the lights are still half on）。" },
          { t: "The ticket price", ok: true, why: "The films and the tickets are exactly the same as at ordinary screenings とあり、映画と切符は、ふつうの上映と同じです。値段も変わりません。" },
          { t: "The volume of the film", why: "The sound is lower than usual とあり、音はいつもより小さくしてあります。" } ] },
        { type: "choice", q: "One **opinion** reported in the article is that ＿＿.", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "older people are the largest group of customers at the screenings", why: "65 歳を超える人が約半分で、いちばん多いのは本当です。ただし、数えればわかる事実なので、意見ではありません。" },
          { t: "Bright Screenings will soon take place more frequently", why: "来月から月 2 回になるという、決まった予定です。意見ではありません。" },
          { t: "parents should sit near the wall with their babies", soto: 1, why: "Rosa が壁のそばを歩いた話はありますが、そうするべきだとは、だれも言っていません。" },
          { t: "other cinemas ought to introduce the same type of screening", ok: true, why: "Nolan believes の後ろの every cinema should offer similar screenings を言いかえています。should は、するべきだという意見の目印です。" } ] },
        { type: "choice", q: "What does Rosa say about her experience last week?", pt: 3, unit: "katei", to: 6, opts: [
          { t: "She left the cinema soon after her son began to cry.", why: "I would have left は「出ていただろう」で、ふつうの上映だったら、という仮定の話です。実際には出ていません。" },
          { t: "She remained in the theater until the film finished.", ok: true, why: "At an ordinary screening が仮定の代わりで、実際にしたことは Instead の後ろです。壁のそばを歩いて子を寝かせ、終わりまで見ました。" },
          { t: "She missed the ending because her son needed her.", soto: 1, why: "I saw the ending とあります。1 年ぶりに、映画の終わりを見ることができました。" },
          { t: "She had already seen the film at an ordinary screening.", why: "ordinary screening は、もしふつうの上映だったら、という話に出てくるだけです。前に見たとは言っていません。" } ] },
        { type: "choice", q: "Mr. Feld suggests that the reactions of other people in the theater ＿＿.", pt: 3, unit: "yomi2", to: 4, opts: [
          { t: "make some films more enjoyable but spoil others", ok: true, why: "まじめな劇では、まわりの話し声で気が散ります。喜劇では、顔が見えると人がのびのびと笑うので、ぴったりだと言っています。though の前と後で、向きが変わります。" },
          { t: "are more noticeable when the lights are off", why: "人がよく笑うのは、おたがいが見えるとき（when they can see one another）です。明かりがついているときの話です。" },
          { t: "make it difficult for him to find his seat", soto: 1, why: "席が見つけにくかったのは、暗かったからです。まわりの人の声とは関係がありません。" },
          { t: "distract him no matter what he is watching", why: "気が散るのは、まじめな劇のときです。喜劇のときは perfect と言っています。" } ] } ] },

    { id: "c", no: "第 3 問", title: "島は待ってくれる", pt: 9, min: 7,
      lead: [
        "Your English club is collecting stories about difficult decisions. You are reading a story written by a high school student, Jun.",
        "**The Island Can Wait**",
        "Every August, the members of our kayak club paddle their small boats to Kettle Island, five kilometers from the beach. This year, it was finally my turn. I had practiced since April, and I had already described to my entire class the photograph that I was going to take there.",
        "We departed at seven on a calm, bright morning. Our leader was Nao, a university student who had belonged to the club for six years. After an hour, I could count the trees on the island. Suddenly, Nao raised her paddle. “Look behind the island,” she said. In the distance, a thin white line had appeared on the water. “The wind is coming. We're going back.” The other members turned their kayaks without complaining. “But we're almost there!” I shouted. “We only need twenty minutes!” “Perhaps,” said Nao. “And how long do we need to get back?”",
        "On the way home, I refused to speak to her. By the time we had pulled our kayaks onto the sand, the sea was covered with enormous waves, and the island had completely disappeared behind the rain. Nao sat down beside me. In her first summer with the club, she told me, her leader had made the same decision. She had been so angry that she hadn't attended practice for a month. “Then I realized something,” she said. “He had wanted to reach the island, too.”",
        "On Monday, my classmates asked to see the photograph. I showed them the only one I had: six kayaks lying on a wet beach. “Where's the island?” somebody asked. “Exactly where it was,” I answered. “It can wait.” Next summer, I will finally be old enough to lead a group myself. I have borrowed three books from the library, and every one of them is about the wind." ],
      qs: [
        { type: "choice", q: "Nao's question, “And how long do we need to get back?” suggests that ＿＿.", pt: 3, unit: "yomi2", to: 3, opts: [
          { t: "Jun was paddling too slowly", soto: 1, why: "進む速さの話ではありません。Jun が言った 20 分を、Nao は Perhaps と受けていて、争ってはいません。" },
          { t: "reaching the island was only half of the trip", ok: true, why: "20 分で島に着けても、旅は半分です。帰りの海には強い風が来ます。着くことだけを考えている Jun に、帰る時間も要ると気づかせています。" },
          { t: "Nao had forgotten the exact distance", soto: 1, why: "6 年も続けている指導役で、道のりを忘れたという話はありません。答えを知りたくて聞いたのではなく、考えさせるための問いです。" },
          { t: "the group should rest on the island", soto: 1, why: "We're going back と言って、すぐ引き返しています。島で休むという案は出ていません。" } ] },
        { type: "digits", q: "Four of the five events happened in the story. Put them in the order in which they **happened**.\n[ア] → [イ] → [ウ] → [エ]", pt: 3, unit: "jisei", to: 7, ans: { ア: 3, イ: 4, ウ: 1, エ: 0 },
          sets: [{ for: ["ア", "イ", "ウ", "エ"], opts: ["Jun heard about Nao's first summer.", "Nao noticed a change in the weather.", "Jun photographed Kettle Island.", "Nao stayed away from practice.", "Jun announced a plan to the class."] }],
          traps: [["ア", 4, "Jun が級友に写真をとる計画を話したのは、今年の旅の前です。Nao が練習を休んだのは、クラブに入った最初の夏で、もっと前のことです。"], ["ア", 2, "Jun が見せた写真に写っているのは、ぬれた浜のカヤックだけです。島の写真は撮っていないので、この文は余ります。"], ["イ", 2, "Jun が見せた写真に写っているのは、ぬれた浜のカヤックだけです。島の写真は撮っていないので、この文は余ります。"], ["ウ", 2, "Jun が見せた写真に写っているのは、ぬれた浜のカヤックだけです。島の写真は撮っていないので、この文は余ります。"], ["エ", 2, "Jun が見せた写真に写っているのは、ぬれた浜のカヤックだけです。島の写真は撮っていないので、この文は余ります。"], ["エ", 3, "Nao が練習を休んだ話は、浜にもどってから語られます。起きたのは Nao の最初の夏なので、いちばん前です。"], ["ウ", 3, "Nao が練習を休んだ話は、浜にもどってから語られます。起きたのは Nao の最初の夏なので、いちばん前です。"], ["ア", 1, "風のしるしに気づいたのは、今年の旅の途中です。Nao の最初の夏と、Jun が級友に話したことが、それより前にあります。"], ["ウ", 4, "I had already described とあり、級友に写真の話をしたのは、海に出るより前です。"], ["イ", 1, "I had already described とあり、級友に話したのは、海に出るより前です。白い線に気づいたのは、海の上です。"]],
          after: "3 → 4 → 1 → 0 です。いちばん前は、何年も前の Nao の最初の夏で、怒って 1 か月練習を休みました。今年、Jun は出発の前に、とるつもりの写真のことを級友に話し（had already described）、海の上で Nao が風のしるしに気づき、浜にもどってから、Jun は Nao の昔の話を聞きました。" },
        { type: "choice", q: "At the end of the story, Jun ＿＿.", pt: 3, unit: "yomi2", to: 8, opts: [
          { t: "considers good judgment more important than arriving", ok: true, why: "It can wait（島は待ってくれる）と言い、急いで着こうとはしていません。来年は自分が指導役になれる年で、借りた本はどれも風の本です。着くことより、Nao のように風を見て決める力のほうを、大事に思うようになりました。" },
          { t: "wants the classmates to visit the island", soto: 1, why: "級友に行くようにすすめてはいません。見せてと頼まれて、写真を見せただけです。" },
          { t: "is ashamed of the photograph of the kayaks", soto: 1, why: "写真は、級友に見せています。島のことを聞かれても、落ち着いて答えていて、恥じている様子はありません。" },
          { t: "has completely lost interest in kayaking", soto: 1, why: "本は風の本で、来年は自分で組を率いるつもりです。やめようとはしていません。" } ] } ] },

    { id: "d", no: "第 4 問", title: "「わかりません」と言おう", pt: 12, min: 8,
      lead: [
        "In your English class, you are writing an essay about a behavior that should become more common. You are now revising your first draft according to your teacher's comments.",
        "**Three Honest Words**",
        "Last summer, my little cousin pointed at a sign in a foreign park and asked me what it said. I had never studied the language, but I was too embarrassed to say so. “It says ‘Welcome,’” I answered. Many of us do the same in the classroom, in the workplace, and even among friends. I believe that we should say “I don't know” more frequently, and I have three reasons.",
        "First, these words help us learn. **(1)** **[W]** If we pretend to understand something, nobody will explain it to us. **[X]** Last month, I finally told a classmate that I had never understood one of the symbols in our mathematics textbook. **[Y]** Two minutes and one simple picture later, my confusion had disappeared. **[Z]**",
        "Second, honest words prevent accidents. My aunt is a nurse. During her first week at the hospital, a doctor asked her to prepare some unfamiliar equipment. She said, “I don't know how,” and a colleague immediately showed her what to do. If she had remained silent, a patient might have been seriously injured. **(2)** __This__ is an important part of her job.",
        "Third, these words create a comfortable atmosphere. Our English teacher sometimes says, “I don't know. Let's find out together.” Whenever this happens, several students offer suggestions, because we realize that perfection is not expected of us, either. **(3)** ＿＿",
        "In conclusion, **(4)** __saying “I don't know” always solves our problems.__ The next time you are about to invent an answer, try these three honest words instead. My cousin and I translated the sign last week. It said, “Wet Paint.”",
        "**Your teacher's comments**",
        "(1) How did your classmate react? Add this sentence in the best position: “Instead of laughing, as I had feared, she reached for a pencil.”",
        "(2) It is not clear what “This” means. Replace it with a more specific expression.",
        "(3) Some readers will object that teachers are supposed to know the answers. Acknowledge this opinion, and then respond to it.",
        "(4) This statement goes beyond your evidence. Rewrite it so that it corresponds to your three reasons.",
        "**Overall comment**: Your conclusion made me laugh. I hope that nobody sat down!" ],
      qs: [
        { type: "choice", q: "Based on comment (1), what is the most appropriate position for the sentence?", pt: 3, unit: "yomi2", to: 3, opts: [
          { t: "[W]", why: "ここではまだ、she に当たる人が出ていません。笑われるかもしれない場面も、始まっていません。" },
          { t: "[X]", why: "すぐ後ろの文で、初めて a classmate が出てきます。she は、その人が出た後でないと使えません。" },
          { t: "[Y]", ok: true, why: "she は、前の文の a classmate を受けます。打ち明ける、笑わずに鉛筆を取る、1 枚の図で分かる、と順につながります。" },
          { t: "[Z]", why: "she は受けられますが、もう図をかいてもらって、分かった後です。鉛筆を取るのは、図をかく前でなければなりません。" } ] },
        { type: "choice", q: "Based on comment (2), which is the best replacement for “This” in (2)?", pt: 3, unit: "tango2", to: 6, opts: [
          { t: "Following instructions without asking questions", why: "例と逆です。おばは、使い方がわからないと言ったので、事故を防げました。だまって従うことをすすめる話ではありません。" },
          { t: "Admitting that she lacks certain knowledge", ok: true, why: "例の中心は、使い方がわからないと正直に言ったことです。「知らないことがあると認める」が This の中身で、段落の初めの honest words prevent accidents とも合います。" },
          { t: "Preparing equipment before it is needed", why: "器具の用意は、頼まれた仕事の中身です。正直な言葉が事故を防ぐ、という段落の主張につながりません。" },
          { t: "Teaching her colleagues to use equipment", why: "教えたのは同僚のほうで、おばは教わった人です。人が入れかわっています。" } ] },
        { type: "choice", q: "Based on comment (3), which is the best pair of sentences to add?", pt: 3, unit: "kaku2", to: 5, opts: [
          { t: "Teachers should certainly be knowledgeable. However, by searching with us, they demonstrate how to learn.", ok: true, why: "1 文目の certainly で、先生は知っているべきだという見方を認めています。2 文目は、いっしょに調べることで学び方を見せていると、その点に答えています。" },
          { t: "Teachers should certainly be knowledgeable. However, some subjects contain more difficult vocabulary than others do.", why: "1 文目は合いますが、2 文目は科目の難しさの話です。先生が「わからない」と言ってもよいわけには、答えていません。" },
          { t: "Some people expect teachers to know everything. For example, my science teacher always answers our questions.", why: "反対の見方に、それを支える例を足しています。返事がないので、自分の主張が弱くなります。" },
          { t: "Some students are afraid of making mistakes. However, our teacher waits patiently for them.", why: "However で返す形ですが、取り上げているのは、生徒が間違いをこわがるという別の見方です。先生は答えを知っているはずだ、という反対に触れていません。" } ] },
        { type: "choice", q: "Based on comment (4), which is the best replacement for (4)?", pt: 3, unit: "setsuzoku", to: 6, opts: [
          { t: "saying “I don't know” is never as useful as giving a quick answer.", why: "強すぎる言い方が残っているうえに、作文の主張と逆です。" },
          { t: "saying “I don't know” may occasionally improve our mathematics scores.", soto: 1, why: "言い方は弱めてありますが、数学の話は 1 つ目の理由の例だけです。事故と、教室の空気の話が入っていません。" },
          { t: "saying “I don't know” guarantees that we will gain knowledge, stay safe, and make lasting friends.", why: "3 つ並んでいますが、guarantees（必ずもたらす）は always と同じくらい強い言い方です。友情の話も、作文の理由にはありません。" },
          { t: "saying “I don't know” can help us gain knowledge, avoid accidents, and feel relaxed.", ok: true, why: "always solves を can help に弱めて、知識が得られる、事故を防ぐ、気楽になる、という 3 つの理由に合わせています。" } ] } ] },

    { id: "e", no: "第 5 問", title: "学校で映画を撮る", pt: 16, min: 12,
      lead: [
        "You are the president of the student council at North Hill High School. A small film company has requested permission to use your school. You are reading an email from the film director, a message from your teacher, and a table of rooms.",
        "**Email from the director**",
        "Dear Student Council President,",
        "My name is Carla Reyes, and I am the director of Blue Door Films. We are producing a film about two friends who meet again after forty years. The most important scenes take place at their old high school, and we would appreciate the opportunity to use yours. My assistant and I visited eleven schools in your region this summer. Most of them had larger classrooms and more modern facilities, but yours was the only one where the wooden floors made a noise when we walked across them. That sound immediately reminded me of my own childhood, and I realized that our search was over. I want our audience to hear those footsteps, so please do not repair or polish the floors before we arrive!",
        "We need to film three scenes on the weekend of November 14 and 15. Each scene will take approximately three hours.",
        "**Scene 1**: One of the friends sits alone in an ordinary classroom. The early morning sunlight falls directly on the desks.",
        "**Scene 2**: The two friends play the piano together. We will record their performance at the same time, so complete silence is essential.",
        "**Scene 3**: Students hurry through a corridor on the first floor. For this scene, we would like to invite about thirty of your students. Acting experience is unnecessary, but they should wear their school uniforms.",
        "In return for your kindness, we would be happy to offer your school either a payment or a free one-day class on film production. Please tell us your preference. The name of your school will also appear at the end of the film. We will, of course, clean every room and remove all our equipment before leaving.",
        "I look forward to receiving your response.\nCarla Reyes",
        "**Message from your teacher**",
        "I have discussed the director's request with the principal, and she is delighted. Naturally, there are several conditions.",
        "First, the building opens at seven in the morning and closes at five in the evening, so everything must be completed by then. Second, the baseball team practices on the sports ground from eight until noon on both days. Their shouting is extremely loud! Third, students may participate only if their parents have signed a permission form. I will distribute the form tomorrow. Please collect the signed forms and bring them to me by November 6. Remind the participants that they will need patience, because directors sometimes repeat the same scene a dozen times.",
        "As for the director's offer, the principal feels that money is quickly spent, while practical skills remain with us. I completely agree with her, so let's accept the class.",
        "Please look at the table of rooms below and decide when and where each scene can be filmed. There has been one important change since I prepared it. The brass band will perform at a festival on Sunday, so its practice that afternoon has been canceled.",
        "After you have made your decisions, please write to Ms. Reyes and ask her one additional question. Half of the parking area is currently under construction. How many vehicles does she plan to bring?\nK. Ishida" ],
      table: { cap: "Rooms on November 14 and 15", head: ["Room", "Windows", "Saturday", "Sunday"], rows: [
        ["1A", "face east", "free", "English test, 8:00–12:00"],
        ["2C", "face west", "free", "free"],
        ["3B", "face north", "free", "free"],
        ["Music room", "face the sports ground", "brass band, 1:00–5:00", "brass band, 1:00–5:00"] ] },
      qs: [
        { type: "choice", q: "Ms. Reyes selected your school because of ＿＿.", pt: 3, unit: "tango2", to: 7, opts: [
          { t: "its modern, spacious classrooms", soto: 1, why: "larger classrooms と more modern facilities は、ほかの学校の説明です。" },
          { t: "its convenient location", soto: 1, why: "同じ地域の 11 校を見て回っていて、場所のよさには触れていません。" },
          { t: "the sound of its old floors", ok: true, why: "木の床が、歩くと音を立てるのは、この学校だけでした。その足音を観客に聞かせたい、と書いています。" },
          { t: "the experience of its student actors", soto: 1, why: "生徒の演技の経験は unnecessary とあり、演技で選んだわけではありません。" } ] },
        { type: "choice", q: "Where and when should Scene 1 be filmed?\nClassroom [ア] on [イ] morning", pt: 3, unit: "yomi2", to: 7, cols: ["ア", "イ"], opts: [
          { t: ["1A", "Saturday"], ok: true, why: "朝の早い光が机にまっすぐ当たるのは、窓が東を向いた 1A です。日曜の午前は英語の試験で使われているので、土曜の朝になります。野球の音は、この場面では条件に入っていません。" },
          { t: ["1A", "Sunday"] },
          { t: ["2C", "Saturday"] },
          { t: ["2C", "Sunday"] },
          { t: ["3B", "Saturday"] },
          { t: ["3B", "Sunday"] } ],
          traps: [["ア", "2C", "窓が西を向いているので、日が差しこむのは午後です。朝の光は机に当たりません。"], ["ア", "3B", "窓が北を向いた教室には、朝の光がまっすぐ差しこみません。"], ["イ", "Sunday", "1A は、日曜の 8 時から 12 時まで英語の試験で使われています。建物が開く 7 時に始めても、3 時間の撮影は終わりません。"]] },
        { type: "choice", q: "When should Scene 2 be filmed in the music room?", pt: 3, unit: "yomi2", to: 7, opts: [
          { t: "On Saturday morning", soto: 1, why: "音楽室の窓は運動場に向いていて、8 時から正午まで野球部の声が入ります。complete silence is essential とあり、少しの音も入ってはいけない場面です。" },
          { t: "On Saturday afternoon", why: "土曜の午後は、表のとおり、吹奏楽部が 1 時から 5 時まで使います。中止になったのは日曜の練習です。" },
          { t: "On Sunday morning", soto: 1, why: "野球部の練習は on both days なので、日曜の午前も音が入ります。" },
          { t: "On Sunday afternoon", ok: true, why: "表では吹奏楽部が使うことになっていますが、先生の伝言に、日曜の午後の練習は中止とあります。野球部の練習も正午に終わるので、静かに録音できます。" } ] },
        { type: "choice", q: "You have prepared some notes for the next council meeting. Which note should you **remove** because it is incorrect?", pt: 3, unit: "tango2", to: 8, opts: [
          { t: "Students without acting experience may participate in Scene 3.", soto: 1, why: "Acting experience is unnecessary とあり、合っています。要るのは制服と、保護者の許可です。" },
          { t: "The company has already completed filming at several other schools.", ok: true, why: "監督は 11 の学校を見て回りました（visited eleven schools）が、撮影したとは書いていません。見て回っただけなのに、撮り終えたことになっているので、消すのはこのメモです。" },
          { t: "The filming will take approximately nine hours altogether.", soto: 1, why: "3 つの場面が、それぞれ約 3 時間なので、合わせて約 9 時間です。合っています。" },
          { t: "No scene can be filmed after the building closes at five.", soto: 1, why: "建物は 5 時に閉まり、それまでに全部を終えます。合っています。" } ] },
        { type: "multi", q: "What should you include in your response to Ms. Reyes? (Choose two.)", pt: 4, unit: "yomi2", to: 6, opts: [
          { t: "A list of the students whose parents have given permission", soto: 1, why: "署名のある用紙を渡す相手は K. Ishida 先生です（bring them to me）。監督に送るようには言われていません。" },
          { t: "A question about the number of vehicles", ok: true, why: "駐車場の半分が工事中なので、何台で来るかを監督に聞いてほしい、と頼まれています。" },
          { t: "A request to reduce the noise of the footsteps", soto: 1, why: "足音は、監督が観客に聞かせたいものです。減らすように頼むのは逆です。" },
          { t: "An explanation of how the payment will be used", soto: 1, why: "校長も先生も、お金でなく講座を選びました。使い道を伝える必要はありません。" },
          { t: "The school's decision to accept the one-day class", ok: true, why: "監督は、お金と講座のどちらがよいかを教えてほしいと書いています。先生は let's accept the class と言っているので、それを伝えます。" },
          { t: "An apology for the size of the school building", soto: 1, why: "監督は、ほかの学校のほうが教室が大きいと書いていますが、困ってはいません。謝る理由がありません。" } ] } ] },

    { id: "f", no: "第 6 問", title: "40 ページの湖", pt: 12, min: 12,
      lead: [
        "Your English reading group is going to discuss a story. You are reading the story and completing your discussion notes.",
        "**The Lake on Page Forty**",
        "“Every honest map contains one lie,” my boss told me in my first month at the company. I was twenty-three, and I assumed that he was joking. He wasn't. Other companies, Mr. Haas explained, sometimes copied our maps instead of doing the work themselves. If we invented something small, and it appeared on their maps as well, we could prove that they had stolen our work. “Choose a place where nobody ever goes,” he said, “and don't tell anyone.”",
        "I chose page forty, an empty area between two farms near a village called Orsby. With a blue pen, I drew a lake no larger than my smallest fingernail. A lake needs a name, so I called it Lake Alma, after my grandmother, who had always dreamed of living beside the water. Then I turned the page and forgot about it completely.",
        "Six years later, when I was sitting in Mr. Haas's old chair, a letter arrived. The handwriting was enormous and extremely careful.",
        "“Dear Map Makers, My name is Ines, and I am ten. We moved to Orsby in September. I have looked for Lake Alma every Saturday since then, and I still can't find it. Dad says that maps are never wrong, so I must be doing something wrong. I already have a fishing rod. Which path should I take?”",
        "I began three replies. “Due to a printing error …” “We regret to inform you …” Each of them was polite, and each of them was another lie. I threw them all away, and on Saturday I took a train to Orsby.",
        "Opposite the station, there was a small café. Its sign said **The Lake Alma Café**. I stared at it for so long that the owner came outside. “It's the dry season,” he said cheerfully. “The lake comes and goes.” When I told him where I worked, his smile disappeared, and then it slowly returned. “Four years ago, a couple arrived here with your map, searching for the lake,” he said. “They were so disappointed that I offered them free coffee. The next day, I painted that sign. Visitors always ask about it, and then they sit down and order something.”",
        "Ines was standing in the field between the farms, exactly where my pen had been, in rubber boots. I had prepared a careful explanation during the journey, but it came out as a single sentence. “There is no lake, because I made it up.” I waited for her to cry or shout.",
        "She unfolded her map and examined the tiny blue spot, and then the grass around her boots. “How deep is it?” she asked.",
        "“I'm sorry. It isn't real.”",
        "“You made it,” said Ines patiently. “So how deep is it?”",
        "Nobody had ever asked me that. I thought about my grandmother, who had never learned to swim. “Up to your shoulders,” I said at last. “And there's an island in the middle, just big enough for one tree.” Ines wrote everything down in a notebook. She asked about the fish, the color of the water in winter, and the best place to sit. We remained there until it was nearly dark, and by the end, I could see it, too.",
        "For a year and a half, I heard nothing. Then a large envelope arrived. Inside was a photograph of a pond, not much bigger than a tennis court, with muddy edges and one very thin tree standing on a surprisingly small island. “The farmer needed water for his cows,” Ines had written on the back. “He was planning to dig an ordinary hole, so I showed him my notebook. Half of the village helped. Please don't change your map!”",
        "Last week, we were preparing the next edition. A new employee was examining page forty. He had recently learned about our secret habit, and he was obviously proud of knowing it. “Let me guess,” he said, pointing at the small blue spot. “This is the lie, isn't it?”",
        "“It used to be,” I said. Then I picked up my blue pen, and for the first time, I added the island.",
        "**Your notes**",
        "**The invented lake**: The storyteller ＿**(A)**＿.",
        "**What happened after the lake was drawn (in order)**: ＿**(B)**＿",
        "**An important line**: “You made it. So how deep is it?” (Ines meant that ＿**(C)**＿.)",
        "**A question for discussion**: Why did the storyteller add something to the map at the end?　**My answer**: Because ＿**(D)**＿." ],
      qs: [
        { type: "multi", q: "Choose the best options for **(A)**. (Choose two.)", pt: 3, unit: "tango2", to: 7, opts: [
          { t: "selected a location that was popular with travelers", soto: 1, why: "Mr. Haas に、だれも行かない所を選ぶように言われ、農場の間の何もない土地を選びました。" },
          { t: "expected it to reveal whether competing companies were copying the map", ok: true, why: "ほかの会社の地図にも同じ湖があれば、写した証拠になります。小さなうそを入れるわけを、Mr. Haas が説明しています。" },
          { t: "had repeatedly visited the area before drawing it", soto: 1, why: "行ったとは書かれていません。語り手が Orsby へ行く場面は、6 年後に手紙が来てからです。" },
          { t: "named it after a relative", ok: true, why: "I called it Lake Alma, after my grandmother とあります。水辺に住みたかった祖母の名前です。" },
          { t: "wanted to surprise the residents of the village", soto: 1, why: "だれにも言わないように、と言われた秘密でした。村の人を驚かせるつもりだったとは書かれていません。" } ] },
        { type: "digits", q: "Choose **four** of the five events for **(B)** and arrange them in the order in which they **happened**.\n[ア] → [イ] → [ウ] → [エ]", pt: 3, unit: "jisei", to: 7, ans: { ア: 4, イ: 1, ウ: 0, エ: 3 },
          sets: [{ for: ["ア", "イ", "ウ", "エ"], opts: ["The storyteller told Ines the truth.", "Ines began searching for the lake.", "The storyteller mailed a reply to Ines.", "Ines showed her notebook to a farmer.", "A café was named after the lake."] }],
          traps: [["ア", 1, "Ines が越してきたのは、手紙を書く少し前の 9 月です。喫茶店の看板は、語り手が村へ行った時の 4 年前にかかれたので、もっと前です。"], ["イ", 4, "喫茶店の話は、語り手が村に着いてから出てきます。けれども、Four years ago とあるので、Ines が越してくるより前の出来事です。"], ["ウ", 4, "喫茶店の話は、語り手が村に着いてから出てきます。けれども、Four years ago とあるので、Ines が越してくるより前の出来事です。"], ["ア", 2, "返事は 3 つ書きかけて、全部捨てました（I threw them all away）。送っていないので、この文は余ります。"], ["イ", 2, "返事は 3 つ書きかけて、全部捨てました（I threw them all away）。送っていないので、この文は余ります。"], ["ウ", 2, "返事は 3 つ書きかけて、全部捨てました（I threw them all away）。送っていないので、この文は余ります。"], ["エ", 2, "返事は 3 つ書きかけて、全部捨てました（I threw them all away）。送っていないので、この文は余ります。"], ["ウ", 3, "農場の人が見たノートは、語り手が本当のことを言った日に、Ines が湖の様子を書きとめたものです。打ち明けたのが先です。"], ["イ", 0, "語り手が村へ行ったのは、Ines が 9 月から毎週さがして、手紙を書いた後です。"]],
          after: "4 → 1 → 0 → 3 です。湖が地図にのってから 2 年ほどで、喫茶店に湖の名が付きました（語り手が村へ行った時の Four years ago）。その後、Ines が越してきて湖をさがし始め、語り手が会いに行って本当のことを話しました。その日に書いたノートを、後で農場の人が見ました。" },
        { type: "choice", q: "Choose the best option for **(C)**.", pt: 3, unit: "yomi2", to: 8, opts: [
          { t: "the storyteller was still hiding information about the lake", why: "湖が作り物だということは、You made it と受け入れています。まだうそをついていると疑ってはいません。" },
          { t: "the storyteller ought to measure the lake more carefully", why: "本物の湖はないので、測ることはできません。Ines が聞いているのは、作った人の頭の中の湖です。" },
          { t: "the storyteller should dig a real lake there to apologize", why: "掘ってほしいとは言っていません。池は、後で農場の人が水のために掘ったものです。" },
          { t: "the storyteller could decide what the lake was like", ok: true, why: "作った人なら、どんな湖かを決められる、という考えです。語り手は、深さや島を思いうかべて答え、終わりには自分にも湖が見えるようになりました。" } ] },
        { type: "choice", q: "Choose the best option for **(D)**.", pt: 3, unit: "yomi2", to: 3, opts: [
          { t: "the lake now existed, and the map could describe it correctly", ok: true, why: "It used to be（前はうそだった）と言った後に、島をかき足しています。写真のとおりの池と島ができたので、うそのしるしが、本当の場所の記録に変わりました。" },
          { t: "Ines had requested a correction to the name on the map", soto: 1, why: "Ines が写真に書いたのは Please don't change your map です。直してほしいとは頼んでいません。" },
          { t: "the company needed a new lie that was harder to discover", soto: 1, why: "新しい社員が湖を言い当てましたが、語り手は、もううそではないと答えています。新しいうそを作ったのではありません。" },
          { t: "the island had been accidentally left out of the first edition", soto: 1, why: "初めの地図の湖は、頭の中で作ったもので、島の話が出るのは Ines に会ってからです。かき忘れたのではありません。" } ] } ] },

    { id: "g", no: "第 7 問", title: "音で音を消すヘッドホン", pt: 16, min: 13,
      lead: [
        "You are going to give a presentation in your science class about the technology in everyday products. You have found the following article, and you are preparing a poster.",
        "**Making Silence out of Sound**",
        "On a long flight, the engines roar constantly. Put on a pair of noise-canceling headphones, however, and press a small switch. Within a second or two, the roar almost disappears. Many passengers assume that the headphones have simply shut the noise out. In fact, they have done something much stranger. They have added more sound.",
        "To understand this technique, we need to know what sound is. When an engine vibrates, it pushes and pulls the surrounding air. These changes in pressure travel through the air as a wave, and our ears recognize them as sound. Now imagine a second sound that pulls the air at precisely the moment when the first one pushes it, and with precisely the same strength. The air at your ear hardly moves, so you hear almost nothing. It is like two people pushing a door from opposite sides: both are working hard, but the door remains still. Engineers call the second sound “anti-noise.”",
        "Noise-canceling headphones create anti-noise continuously. Tiny microphones detect background noise, an electronic circuit calculates the opposite wave, and the speakers play it together with your music. All of this happens in a tiny fraction of a second, and it requires electricity, which is why the headphones contain a battery.",
        "This method is extremely effective for low, steady sounds, such as those of engines, trains, and air conditioners. Their waves are long and repeat the same pattern, so the circuit can easily predict what will come next. High sounds are a different matter. Their waves are so short that even the slightest delay spoils the effect. Sudden sounds are also difficult, because they are often over before the circuit can respond. Against high sounds, headphones depend on a more traditional solution: thick, soft cushions that cover the ears and block the sound. Even so, voices are not completely removed. Some passengers actually notice a crying baby more than before, because the roar that previously hid it has disappeared.",
        "The basic idea is surprisingly old. An inventor obtained a patent for it in the 1930s, but the electronic components available at the time were not advanced enough. In 1978, an American engineer named Amar Bose was flying home from Europe. He was disappointed that the engines spoiled the music in his headphones, and he began calculating a solution before the plane had landed. It took his company more than ten years to develop a commercial product. The first customers were not music lovers but professional pilots, who spent their working lives beside loud engines.",
        "Could the same technology make an entire street silent? Unfortunately, the answer is no. The two waves must meet in exactly the right way, and this is possible only within a limited space, such as the space between a headphone speaker and your ear. For a person standing a few meters away, the same two waves would arrive at slightly different times, and the noise might even become louder. Some car manufacturers do use anti-noise to reduce the low sounds of the road and the engine, but only inside the car.",
        "Noise-canceling headphones offer another benefit. In noisy places, people often turn up their music to a dangerous level. With less background noise, they can enjoy it at a lower volume, which protects their hearing. However, silence has its own disadvantages. A pedestrian who cannot hear an approaching truck is in danger, so many headphones now include a function that lets outside sounds in. We have learned to switch off the noise of the world. We also need to learn when to switch it on again.",
        "**Your poster**",
        "**1. A surprising fact**　・The headphones ＿**(A)**＿.",
        "**2. How anti-noise works**　・Two graphs: ＿**(B)**＿",
        "**3. Different sounds, different methods**　・＿**(C)**＿",
        "**4. From an idea to a product**　・The first users were pilots.",
        "**5. The limits of the technology**　・It cannot make a street silent because ＿**(D)**＿." ],
      qs: [
        { type: "choice", q: "Choose the best option for **(A)**.", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "hide the noise behind louder music", soto: 1, why: "音楽を大きくするのは、うるさい所で人がしがちなことです。このヘッドホンなら、音を小さくしても楽しめます。" },
          { t: "reduce the noise by producing another sound", ok: true, why: "In fact の後ろに、They have added more sound とあります。音を足して音を減らすという、意外な事実です。" },
          { t: "prevent the engines from vibrating the air", soto: 1, why: "エンジンは、空気をゆらし続けています。変わるのは、耳の所の空気の動きです。" },
          { t: "eliminate every sound around the passenger", why: "Many passengers assume の後ろにある思いこみに近い内容です。泣き声などは残るので、every も言いすぎです。" } ] },
        { type: "choice", q: "You are going to draw two waves for **(B)**. The graph below represents the noise. Which graph represents the most effective anti-noise? (In each graph, the line goes up when the air is pushed and goes down when it is pulled.)", fig: { draw: nami(zatsu), t: "雑音の波。はじめに高く上がり、いったん平らに近くなってから深く沈み、また上がる形を 2 回くり返す", cap: "The noise" }, pt: 3, unit: "yomi2", to: 7, opts: [
          { ...oto("雑音の波と同じ形、同じ大きさで、上がる所も下がる所も同じ波", zatsu), why: "雑音と同じ波です。押すときにいっしょに押すので、音は大きくなります。" },
          { ...oto("雑音の波の上下を逆にして、大きさを半分より小さくした波", x => -.4 * zatsu(x)), why: "向きは逆ですが、強さが足りません。with precisely the same strength とあり、同じ大きさでないと、雑音が残ります。" },
          { ...oto("雑音の波の上下を逆にした、同じ大きさの波", x => -zatsu(x)), ok: true, why: "雑音が上がる（押す）所で下がり（引き）、大きさも同じです。precisely the moment と precisely the same strength の両方に合います。" },
          { ...oto("雑音の波の上下を逆にして、2 倍の速さでくり返す波", x => -zatsu(2 * x)), why: "大きさは同じですが、上下する速さが 2 倍です。雑音が押している時に、いっしょに押す所ができるので、消せません。" } ] },
        { type: "multi", q: "Choose the best options for **(C)**. (Choose two.)", pt: 4, unit: "yomi2", to: 4, opts: [
          { t: "Low sounds are difficult to cancel because their waves are short.", why: "波が短いのは高い音です。低い音の波は長く、消しやすい音です。" },
          { t: "Steady sounds are easier to cancel because they are predictable.", ok: true, why: "repeat the same pattern なので、回路が次に来る波を予想できます（can easily predict what will come next）。" },
          { t: "The cushions around the ears work mainly against high sounds.", ok: true, why: "Against high sounds の文に、耳をおおう厚いクッションに頼るとあります。高い音は、さえぎる方法で減らします。" },
          { t: "The electronic circuit responds most effectively to sudden sounds.", why: "急な音は、回路が応じる前に終わってしまうことが多く、苦手な音です。" },
          { t: "Voices become louder when the headphones are switched on.", soto: 1, why: "声が目立つのは、声を隠していた低い音が消えたからです。声そのものが大きくなるとは書かれていません。" } ] },
        { type: "choice", q: "Choose the best option for **(D)**.", pt: 3, unit: "setsuzoku", to: 2, opts: [
          { t: "the noise of traffic is too low for anti-noise to be effective", soto: 1, why: "低い音は、むしろ消しやすい音です。車の中では、道路の低い音を減らすのに使われています。" },
          { t: "headphones cannot get enough electricity outdoors", soto: 1, why: "電気が要るのは本当ですが、通りで使えないわけとしては書かれていません。" },
          { t: "pedestrians need to be able to hear approaching vehicles", soto: 1, why: "車の音が聞こえないと危ない、という話は、終わりの段落の、使う人への注意です。技術としてできない理由ではありません。" },
          { t: "the two waves must meet within a limited space", ok: true, why: "2 つの波がちょうどよく重なるのは、only within a limited space です。数メートル離れた人には、ずれて届き、かえって大きくなることもあります。" } ] },
        { type: "choice", q: "After your presentation, four classmates tell you why they want noise-canceling headphones. Who is most likely to be **disappointed**?", pt: 3, unit: "yomi2", to: 6, opts: [
          { t: "**Aki**: The air conditioner in my bedroom hums all night.", soto: 1, why: "エアコンの低く続く音は、本文に出てくる、よく消せる音です。" },
          { t: "**Ben**: I travel for two hours on a train every weekend.", soto: 1, why: "列車の低く続く音も、よく消せる音の例に入っています。" },
          { t: "**Cara**: I spend my lunch break beside a noisy engine.", soto: 1, why: "エンジンの低く続く音は、初めの利用者のパイロットが悩んでいた音で、よく消せます。" },
          { t: "**Dan**: My brother often shouts while he is playing computer games.", ok: true, why: "ときどき急に上がる叫び声は、波の形を予想できず、回路が応じる前に終わることもあります。声は完全には消えない（voices are not completely removed）ともあります。" } ] } ] },

    { id: "h", no: "第 8 問", title: "島に橋をかけるか", pt: 17, min: 14,
      lead: [
        "In your English class, you are going to write an essay on this question: “Should Tolan Island have a bridge to the mainland?” At present, the only regular transportation is a ferry, which takes forty minutes. A public meeting about the proposal will be held next month. You will follow the steps below.",
        "**Step 1: Read five opinions about the question.**",
        "**Yuna (high school student)**: My school is on the mainland, and the last ferry leaves at ten past six. As a result, I have never seen the end of a club meeting. My friends kindly send me messages about everything that was decided. However, the best jokes, the liveliest discussions, and the most creative ideas all happen while I am running to the harbor. I have no desire to live anywhere else. I would simply like to go home when the day is finished, not when a timetable tells me to.",
        "**Mr. Lund (hotel owner)**: My guests often tell me that their holiday begins the moment the ferry leaves the harbor. They stand outside, watch the town grow smaller, and finally stop checking their phones. If they could drive here in ten minutes, most of them would photograph the beach, buy an ice cream, and return home before dinner. The island would probably attract more visitors than it does today, and my twelve bedrooms would be empty.",
        "**Dr. Osei (the island's doctor)**: Most illnesses can wait until the following morning. One night last February, one could not. The wind was too strong for the ferry and even for the rescue helicopter, so I sat beside my patient for nine hours until conditions improved. Fortunately, the patient survived, and everybody called it a miracle. I would rather not depend on miracles. Babies and heart attacks do not check the ferry timetable before they arrive.",
        "**Captain Moreau (ferry captain)**: People expect me to oppose the bridge because I would lose my job. Actually, I am planning to retire soon, and I have spent too many nights worrying about the weather. Something else concerns me. About a third of my regular passengers are either too old or too young to drive. For them, a bridge without a bus service would be nothing but beautiful scenery. I will support the plan or oppose it when somebody explains how those people are going to travel.",
        "**Aya (artist who moved from the city)**: In the city, I never learned my neighbors' names. Here, I can go shopping only once a month, and I always forget something. I borrow paint from one neighbor and lend my ladder to another. Nobody on the island has everything, so everybody sometimes needs somebody. If a large supermarket were only ten minutes away, life would certainly be more convenient, but I suspect that we would gradually become strangers.",
        "**Step 2: Take a position.**",
        "**Your position**: Tolan Island should have a bridge.",
        "**Step 3: Make an outline, using additional sources.** You have found a magazine article and a graph. You are going to use them to strengthen your position.",
        "**Introduction**: Describe the present transportation system.",
        "**Reason 1**: the opinion shared by two of the five people",
        "**Reason 2**: A bridge does not cause residents to leave an island. (Use Source A.)",
        "**Reason 3**: Improving the ferry service would not solve the problem of cancellations. (Use Source B.)",
        "**Conclusion**: Suggest how the town could support residents who do not drive.",
        "**Source A**",
        "Opponents of new bridges often mention Ansel Island. During the fifteen years after its bridge was completed, its population decreased from 4,000 to 3,400. A famous newspaper article called it “the bridge that carried everyone away.” Recently, however, a researcher compared Ansel with Corrie, a neighboring island where conditions are similar except that it has never had a bridge. In the same fifteen years, the population of Corrie decreased from 2,000 to 1,500. After interviewing two hundred former residents, she concluded that young people were leaving both islands because there were too few employment opportunities. She also discovered one significant difference. About one in five of the young people who had left Ansel later returned, and most of them now drive to work on the mainland every morning. Hardly anyone had returned to Corrie.",
        "**Source B**",
        { draw: obi, t: "積み上げた横の棒グラフ。トーラン島の船が 1 年に止まった便の数。強い風か高い波による数と、エンジンの故障か人手不足による数。春 12 と 3、夏 6 と 4、秋 20 と 3、冬 34 と 3", cap: "Reasons for canceled ferries to Tolan Island last year (number of ferries)" },
        "(The islands, the people, and the statistics are imaginary.)" ],
      qs: [
        { type: "choice", q: "**Step 1** What is Captain Moreau's main point?", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "The ferry service should continue even after the bridge is completed so that its employees do not lose their jobs.", why: "仕事を失うから反対するだろう、というのは、まわりの人の予想です。Actually の後ろで、もうすぐ引退すると言っています。" },
          { t: "The bridge should be constructed immediately because operating a ferry in bad weather is exhausting.", why: "天気の心配をする夜が多すぎたとは言っていますが、賛成するとは決めていません。" },
          { t: "The needs of residents who cannot drive should be considered before a decision is made about the bridge.", ok: true, why: "乗客のおよそ 3 分の 1 は、年を取りすぎているか若すぎて、運転できません。その人たちがどう移動するかの説明を聞いてから、賛成か反対かを決めると言っています。" },
          { t: "The bridge should be designed so that both residents and visitors can enjoy the beautiful scenery from a bus.", why: "scenery は、バスがなければ橋はながめるだけの物になる、という皮肉です。景色を楽しむ話ではありません。" } ] },
        { type: "choice", q: "**Step 1** Both Mr. Lund and Aya suggest that ＿＿.", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "being difficult to reach has a positive influence on life on the island", ok: true, why: "Mr. Lund は、船で離れることが休みの始まりになり、客が泊まると言います。Aya は、買い物に行きにくいので、近所で助け合うと言います。例は違いますが、行き来の不便さがよいものを生んでいる、という点が同じです。" },
          { t: "a bridge would reduce the number of visitors to the island", why: "Mr. Lund は、訪れる人はたぶん増えると言っています。減るのは泊まる客です。Aya は、訪れる人の話をしていません。" },
          { t: "the residents of the island depend on one another in their everyday lives", why: "近所で貸し借りをする話は、Aya だけのものです。" },
          { t: "shopping would become more convenient for residents if a bridge were constructed", why: "店が近くなって便利になると認めているのは Aya だけです。Mr. Lund は、買い物の便利さには触れていません。" } ] },
        { type: "digits", q: "**Step 2** Two of the five people, [ア] and [イ], support your position. Both of them believe that [ウ]. Choose the best option for each blank. (Put the two people in the order in which they appear in Step 1.)", pt: 4, unit: "yomi2", to: 5, ans: { ア: 4, イ: 2, ウ: 1 },
          sets: [{ for: ["ア", "イ"], opts: ["Aya", "Captain Moreau", "Dr. Osei", "Mr. Lund", "Yuna"] },
            { for: ["ウ"], opts: ["the island should have better medical services at night", "important events do not always follow the ferry timetable", "the ferry takes too long to reach the mainland", "young residents should have the opportunity to live on the mainland"] }],
          traps: [["ア", 2, "Dr. Osei は支える 2 人の 1 人ですが、Step 1 では Yuna の後に出てきます。先に出てくる人を [ア] に入れます。"], ["ア", 3, "Mr. Lund は、橋ができると泊まる客がいなくなると心配していて、反対の側です。"], ["ア", 1, "Captain Moreau は、車を運転しない人の移動の説明を聞いてから決めると言っています。まだ立場を決めていません。"], ["ア", 0, "Aya は、便利になると助け合いがなくなると心配していて、反対の側です。"], ["イ", 4, "Yuna は合っていますが、Dr. Osei より先に出てくるので [ア] です。"], ["イ", 3, "Mr. Lund は、橋ができると泊まる客がいなくなると心配していて、反対の側です。"], ["イ", 1, "Captain Moreau は、車を運転しない人の移動の説明を聞いてから決めると言っています。まだ立場を決めていません。"], ["イ", 0, "Aya は、便利になると助け合いがなくなると心配していて、反対の側です。"], ["ウ", 0, "夜の急な病気の話をするのは Dr. Osei だけです。Yuna の話には、病気は出てきません。"], ["ウ", 2, "40 分かかることは、問いの説明に出てきます。2 人が困っているのは、かかる時間の長さでなく、船の出る時刻や、船が出ないことです。"], ["ウ", 3, "Yuna は、ほかの所に住みたいとは思わないと言っています。Dr. Osei も、住む場所の話はしていません。"]],
          after: "Yuna（4）、Dr. Osei（2）、1 です。Yuna は、部の集まりのいちばんよい所が、最後の船へ走っている間に起きると言います。Dr. Osei は、赤ん坊や心臓の発作は、船の時刻表を見てから来るわけではないと言います。場面は違いますが、大事なことは船の時刻に合わせて起きてはくれない、という考えが同じです。" },
        { type: "choice", q: "**Step 3** Based on Source A, which sentence provides the strongest support for Reason 2?", pt: 3, unit: "yomi2", to: 7, opts: [
          { t: "During the fifteen years after the bridge to Ansel was completed, the population of the island decreased by 600.", why: "4,000 から 3,400 で、数は合っています。しかし、これだけでは、橋のせいで人が出ていったように見えます。理由 2 を支えません。" },
          { t: "In the same fifteen years, Corrie, which has no bridge, lost an even larger proportion of its population than Ansel.", ok: true, why: "Ansel は 4,000 人のうち 600 人で 15 %、橋のない Corrie は 2,000 人のうち 500 人で 25 % 減りました。橋がなくても人は減るので、橋が原因ではないという理由 2 を支えます。" },
          { t: "In the same fifteen years, Ansel lost fewer people than Corrie, although the conditions on the two islands were similar.", why: "減った人数は、Ansel が 600 人、Corrie が 500 人で、Ansel のほうが多くなります。小さいのは、もとの人口に対する割合です。" },
          { t: "Most of the young people who had left Ansel later returned because the bridge had created employment opportunities on the island.", why: "もどったのは about one in five（5 人に 1 人ほど）です。仕事も、島でなく本土にあり、毎朝車で通っています。" } ] },
        { type: "choice", q: "**Step 3** Based on Source B, which sentence provides the strongest support for Reason 3?", pt: 4, unit: "yomi2", to: 7, opts: [
          { t: "Cancellations were most frequent in winter and least frequent in summer, so residents should avoid traveling in winter.", why: "冬が 37、夏が 10 で、数の比べは合っています。しかし、船をよくしても解決しない、という理由 3 につながりません。冬の旅を避けるという話も、別の提案です。" },
          { t: "In summer, engine trouble and a lack of staff caused more cancellations than strong wind and high waves did.", why: "夏も、天気が 6、ほかが 4 で、天気のほうが多くなっています。どの季節も、いちばんの原因は天気です。" },
          { t: "The number of cancellations caused by engine trouble or a lack of staff hardly changed from one season to another.", why: "3、4、3、3 なので、数は合っています。しかし、船や人手を増やしても解決しないことの説明になっていません。" },
          { t: "The great majority of cancellations were caused by weather conditions, which new engines and additional staff cannot change.", ok: true, why: "天気による数は 12＋6＋20＋34 で 72、全部で 85 なので、8 割を超えます。船をよくしてもなくせるのは残りの 13 だけなので、理由 3 を直に支えます。" } ] } ] }
  ]
});
}
