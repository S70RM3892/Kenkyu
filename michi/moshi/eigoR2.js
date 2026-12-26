/* 共通テストの通し：英語リーディング 第 2 回。英文と図はすべて自作で、人、鉄道、町、調査の数は作ったもの。設計、事実の裏づけ、似た問題の調べは review/moshi-eigoR2.md */
{
/* 第 1 問：縦長の切符。e は絵（todai 灯台、densha 電車、yama 山）、ue と shita は上と下の字、mo は絵の上に足した字 */
const kippu = (e, ue, shita, mo, t) => ({ t, draw: z => {
  const E = {
    todai: [z.poly([[56, 104], [60, 58], [70, 58], [74, 104]]), z.rect(58, 46, 14, 12), z.path("M56 46L65 37L74 46Z"), z.line(58, 81, 72, 81), z.line(44, 104, 86, 104)],
    densha: [z.rect(38, 60, 54, 34), z.rect(43, 66, 12, 12), z.rect(59, 66, 12, 12), z.rect(75, 66, 12, 12), z.circle(50, 98, 4), z.circle(80, 98, 4), z.line(32, 103, 98, 103)],
    yama: [z.poly([[34, 102], [65, 50], [96, 102]]), z.chain([[55, 67], [61, 73], [66, 66], [71, 73], [75, 67]])]
  }[e];
  return z.svg(130, 164, z.rect(18, 4, 94, 156, "bold"), E, ue ? z.text(65, 25, ue, "middle", 13) : "", mo ? z.text(65, 27, mo, "middle", 13) : "", shita ? z.text(65, 144, shita, "middle", 13) : ""); } });
/* 第 7 問：水の割合と、はじけた後の大きさ */
const mizu = (t, f) => ({ t, draw: z => z.graph(130, 116, { x: [0, 28], y: [0, 10], name: ["water (%)", "size"], xt: [[14, "14", 9]] }, G => G.f(f, "main", [3, 25])) });
/* 第 8 問：8 年間の入館者（千人）。4 年目のはじめに値上げ、7 年目のはじめに 2 部屋が閉まる */
const KYAKU = [20, 21, 20, 20, 21, 20, 14, 13];
const oresen = z => z.graph(326, 236, { x: [0, 9], y: [0, 28], name: ["year", "visitors (thousands)"], grid: [1, 5], xt: KYAKU.map((_, i) => [i + 1, String(i + 1)]), yt: [[5, "5"], [10, "10"], [15, "15"], [20, "20"], [25, "25"]] },
  G => [G.chain(KYAKU.map((v, i) => [i + 1, v]), "main"), KYAKU.map((v, i) => G.dot(i + 1, v)), G.seg(3.5, 0, 3.5, 24, "thin dash"), G.seg(6.5, 0, 6.5, 24, "thin dash"), G.text(3.5, 24, "(a)", 0, -4), G.text(6.5, 24, "(b)", 0, -4)]);

MOSHI.add({
  sub: "eigo", id: "eigoR2", name: "英語リーディング 第 2 回", min: 80, full: 100, order: 1.5,
  note: "共通テストと同じ時間、配点、長さで解く、自作の問題です。設問も英語です。第 1 問から第 4 問を 27 分で終えると、長い文章の第 6 問と第 8 問に時間を回せます。",
  parts: [
    { id: "a", no: "第 1 問", title: "記念の切符の図案", pt: 6, min: 4,
      lead: [
        "You enjoy drawing, and you have discovered this notice at a railway station near your school.",
        "**Design Our Anniversary Ticket!**",
        "The Blue Bay Line will be fifty years old this November. As part of the celebration, we will sell special one-day tickets, and we are inviting local students to design them.",
        "**Design rules**",
        "・Use the official form, which is available at every station.",
        "・Draw only one thing, and place it in the center. Choose something that passengers can see from our windows. Please do not draw a train, because every other railway does that!",
        "・Write “Blue Bay Line” below your picture. No additional words are permitted.",
        "・Leave the top part empty. The date will be printed there.",
        "**How to enter**",
        "Hand your form to any member of our station staff by September 11. You may submit two designs, but each design requires a separate form.",
        "**Choosing the winners**",
        "All the designs will be displayed inside our trains throughout October, and passengers will vote for their favorites. The three most popular designs will appear on the tickets. The winners will each receive ten copies of their own ticket, and every participant will receive one of the special tickets." ],
      qs: [
        { type: "choice", q: "Every student who enters the contest will ＿＿.", pt: 2, unit: "tango2", to: 8, opts: [
          { t: "have a design printed on the tickets", why: "切符に印刷されるのは、人気の高い 3 つだけです。応募した人の全員ではありません。" },
          { t: "receive ten copies of a ticket", why: "10 枚もらえるのは winners（選ばれた人）です。応募した人の全員がもらうのは 1 枚です。" },
          { t: "be given a special one-day ticket", ok: true, why: "every participant will receive one of the special tickets とあります。participant は、この催しに応募した人です。special tickets は、記念の 1 日乗車券のことです。" },
          { t: "need two official forms", why: "用紙が 2 枚要るのは、図案を 2 つ出す人です。1 つだけなら 1 枚で足ります。" } ] },
        { type: "choice", q: "The winning designs will be chosen by ＿＿.", pt: 2, unit: "tango2", to: 7, opts: [
          { t: "people who use the trains in October", ok: true, why: "図案は 10 月の間、電車の中に飾られ、passengers will vote（乗客が投票する）とあります。乗客を「電車を使う人」と言いかえています。" },
          { t: "people who buy the tickets in November", soto: 1, why: "切符を売るのは、選ばれた図案ができてからです。買う人は、選ぶことには関わりません。" },
          { t: "employees who collect the forms", soto: 1, why: "駅の人は、用紙を受け取るだけです。選ぶ人としては出てきません。" },
          { t: "local students submitting their designs", soto: 1, why: "生徒は図案を出す人です。投票するのは乗客で、応募したかどうかは関係ありません。" } ] },
        { type: "choice", q: "Which of the following designs follows all the rules in the notice?", pt: 2, unit: "yomi2", to: 7, opts: [
          { ...kippu("densha", "", "Blue Bay Line", "", "縦長の切符。中央に電車の絵、下に Blue Bay Line の字、上は空いている"), why: "字の場所は合っていますが、絵が電車です。Please do not draw a train とあります。" },
          { ...kippu("todai", "", "Blue Bay Line", "", "縦長の切符。中央に灯台の絵、下に Blue Bay Line の字、上は空いている"), ok: true, why: "窓から見える物（灯台）が 1 つだけ中央にあり、下に路線の名前、上は空いています。決まりの全部に合います。" },
          { ...kippu("yama", "Blue Bay Line", "", "", "縦長の切符。中央に山の絵、上に Blue Bay Line の字、下は空いている"), why: "路線の名前が上にあります。上は日付を印刷する所なので、空けておきます。" },
          { ...kippu("todai", "", "Blue Bay Line", "50 years", "縦長の切符。中央に灯台の絵、下に Blue Bay Line の字、上に 50 years の字"), why: "50 years の字が余分です。No additional words are permitted とあり、上に字を入れてもいけません。" } ] } ] },

    { id: "b", no: "第 2 問", title: "話したい人の黄色い席", pt: 12, min: 8,
      lead: [
        "You are studying abroad. Your class is discussing how to build a friendlier community, and you are reading an article in the local newspaper.",
        "**Yellow Seats, New Voices**",
        "Since April, four seats at the front of every Number 8 bus have been bright yellow. A small sign above them says, “Sit here if you feel like talking.” Passengers who prefer a quiet journey simply choose an ordinary blue seat. The project was started by Elena Soto, who has been driving buses for twenty years. She noticed that many passengers greeted her but never one another. “A bus is the best place to meet people from different generations,” she says.",
        "In July, the bus company interviewed 200 regular passengers. Forty percent of them had used the yellow seats. Of these users, almost three quarters had started a conversation with a stranger, and about half had learned something useful about the city. There were also complaints. The company had expected criticism about noise, but the most frequent complaint concerned the location. Because the seats are beside the entrance, conversations are constantly interrupted by passengers getting on. In September, the yellow seats will move to the middle of the bus.",
        "**Comments from passengers**",
        "**Victor (office worker)**: I first sat on a yellow seat by mistake. I was half asleep, but the woman beside me started recommending a dentist, and I have been his patient ever since. I still need silence before work, so I choose a blue seat. In the evening, I look for a yellow one.",
        "**Hana (university student)**: It's a lovely idea, although I've never tried it. When only a yellow seat is available, I remain standing, because sometimes I just want to listen to music. I would prefer one special bus a day for conversation. Then passengers like me could take a different one." ],
      qs: [
        { type: "choice", q: "One **fact** mentioned in the article is that ＿＿.", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "a bus is an ideal place to meet people of different ages", why: "Elena Soto の言葉です。the best place のような評価は、人によって変わる意見です。" },
          { t: "a special bus would be better than the current yellow seats", why: "Hana の希望です。I would prefer とあり、事実ではなく意見です。" },
          { t: "the woman who began the project is an experienced driver", ok: true, why: "who has been driving buses for twenty years とあり、確かめられる事実です。20 年の経験を experienced と言いかえています。" },
          { t: "the yellow seats have made the buses noisier", why: "会社は騒音の苦情を予想しましたが、いちばん多かったのは席の場所でした。うるさくなったという事実は書かれていません。" } ] },
        { type: "choice", q: "According to the interviews, ＿＿.", pt: 3, unit: "yomi2", to: 7, opts: [
          { t: "nearly 60 passengers had spoken to a new person", ok: true, why: "200 人の 40 % で、使った人は 80 人です。その 4 分の 3 近く（almost three quarters）なので、60 人近くです。" },
          { t: "nearly 150 passengers had spoken to a new person", why: "150 人は、200 人の 4 分の 3 です。Of these users とあるので、もとになるのは黄色い席を使った 80 人です。" },
          { t: "about 80 passengers had learned something useful", why: "80 人は、黄色い席を使った人の数です。役に立つことを知ったのは、その半分ほどの約 40 人です。" },
          { t: "about 100 passengers had learned something useful", why: "100 人は、200 人の半分です。about half は、使った 80 人の中の半分です。" } ] },
        { type: "choice", q: "The yellow seats will be moved because ＿＿.", pt: 3, unit: "yomi2", to: 4, opts: [
          { t: "drivers are disturbed by the conversations", soto: 1, why: "席は前のほうにありますが、運転手のじゃまになるという話は書かれていません。" },
          { t: "passengers in the blue seats complain about the noise", why: "騒音は、会社が予想していた苦情です。実際にいちばん多かったのは、場所のことでした。" },
          { t: "few passengers notice the small sign above them", soto: 1, why: "小さい表示があることは書かれていますが、気づかれないという話はありません。" },
          { t: "boarding passengers disturb those who are talking", ok: true, why: "席が入り口のそばにあるため、乗ってくる人で話がとぎれます。前の文の the location（場所）の中身が、Because の文で説明されています。" } ] },
        { type: "choice", q: "Both Victor and Hana say that ＿＿.", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "they have used a yellow seat at least once", why: "使ったことがあるのは Victor だけです。Hana は I've never tried it と言っています。" },
          { t: "they sometimes want to travel without talking", ok: true, why: "Victor は出勤の前は静かにしたく、Hana は音楽を聞いていたいときがあります。わけは別々ですが、話さずに乗りたいときがある点は同じです。" },
          { t: "they received helpful advice from another passenger", why: "歯医者をすすめられたのは Victor だけです。" },
          { t: "they would like the current system to change", why: "話すための特別なバスがよいと言うのは Hana だけです。Victor は、時間によって席を選び分けています。" } ] } ] },

    { id: "c", no: "第 3 問", title: "ゲームに加わった祖母", pt: 9, min: 7,
      lead: [
        "Your English club is collecting stories about families. You are reading a story written by a high school student, Noah.",
        "**Player Two**",
        "Last autumn, my brother left for university, and my mother asked me to visit Grandma every Saturday in his place. I expected long, boring afternoons. On my first visit, I was playing an online game in which four players guide a spaceship through a storm. Grandma sat down beside me. “May I press something?” she asked. She pressed the wrong button, and our ship hit a rock. My teammates were furious. I told them that it was my cat.",
        "The following Saturday, she was waiting for me with a notebook. In it, she had drawn a detailed map of the entire storm. “Your team has a problem,” she said. “Everybody talks, and nobody listens.” Before I could refuse, she had borrowed my headset. “Player Four, slow down. Player One, wait for my signal.” Her voice was completely calm. My teammates, who usually argued about everything, followed her instructions without complaining. We made it through the storm for the first time.",
        "“How did you do that?” I asked. She opened a drawer and handed me an old photograph. A young woman with a headset was sitting in front of a dark screen, in a room high above an airport. “Before your mother was born, I guided planes,” Grandma said. “Sometimes twenty at once. After that, one spaceship is a holiday.” I had known her for sixteen years, and I had never asked about her profession.",
        "Now Grandma has teammates in nine countries, and they call her “the Tower.” Yesterday, I telephoned to say that I would arrive at two o'clock. “Two is difficult,” she said. “Could you come at four? We have a match.” So I have two extra hours to bake a cake and prepare my own notebook. It contains a long list of questions for her, and only the first one is about the game." ],
      qs: [
        { type: "choice", q: "On the second Saturday, the team succeeded because ＿＿.", pt: 3, unit: "yomi2", to: 3, opts: [
          { t: "Noah had prepared a map of the storm", soto: 1, why: "地図をかいたのは Grandma です（she had drawn a detailed map）。人が入れかわっています。" },
          { t: "Grandma had practiced using the buttons", soto: 1, why: "ボタンの練習の話はありません。2 度目の土曜日にしたのは、声で指示を出すことです。" },
          { t: "Noah persuaded his teammates to stop arguing", soto: 1, why: "言い争いがやんだのは、Grandma の落ち着いた指示を聞いたからです。Noah は何も言っていません。" },
          { t: "Grandma told the players exactly what to do", ok: true, why: "だれが何をするかを順に言い（Player Four, slow down.）、仲間は文句を言わずにその指示に従いました。その後に、初めて嵐をぬけたとあります。" } ] },
        { type: "digits", q: "Four of the five events happened in the story. Put them in the order in which they **happened**.\n[ア] → [イ] → [ウ] → [エ]", pt: 3, unit: "jisei", to: 7, ans: { ア: 2, イ: 0, ウ: 4, エ: 1 },
          sets: [{ for: ["ア", "イ", "ウ", "エ"], opts: ["Noah's brother moved away.", "Noah saw an old photograph.", "Grandma worked at an airport.", "Noah drew a map in a notebook.", "Grandma made the spaceship crash."] }],
          traps: [["ア", 0, "兄が家を出たのは去年の秋です。Grandma が空港で働いていたのは、Noah の母が生まれる前なので、もっと前です。"], ["ア", 3, "ノートに地図をかいたのは Grandma です。この文は人が逆で、余りになります。"], ["イ", 3, "ノートに地図をかいたのは Grandma です。この文は人が逆で、余りになります。"], ["ウ", 3, "ノートに地図をかいたのは Grandma です。この文は人が逆で、余りになります。"], ["エ", 3, "ノートに地図をかいたのは Grandma です。この文は人が逆で、余りになります。"], ["ウ", 2, "空港の仕事は 3 段落目で語られますが、Before your mother was born とあり、いちばん前の出来事です。"], ["エ", 2, "空港の仕事は 3 段落目で語られますが、Before your mother was born とあり、いちばん前の出来事です。"], ["イ", 4, "宇宙船が岩に当たったのは、Noah が兄の代わりに通い始めた日です。兄が家を出たのが先です。"]],
          after: "2 → 0 → 4 → 1 です。Grandma が空港で飛行機を導いていたのは、Noah の母が生まれる前です。去年の秋に兄が家を出て、1 度目の訪問で宇宙船が岩に当たり、2 度目の訪問で古い写真を見せてもらいました。語られる順では、空港の仕事が終わりのほうに出てきます。" },
        { type: "choice", q: "At the end of the story, Noah ＿＿.", pt: 3, unit: "yomi2", to: 8, opts: [
          { t: "feels hurt about Grandma's new friendships", soto: 1, why: "4 時に来てほしいと言われても、空いた 2 時間でケーキを焼こうとしています。傷ついた様子はありません。" },
          { t: "is eager to learn more about Grandma herself", ok: true, why: "質問のうち、ゲームのことは最初の 1 つだけ（only the first one is about the game）です。仕事も聞いたことがなかった Noah が、祖母のことをもっと知ろうとしているとわかります。" },
          { t: "plans to take Grandma's place in the next match", soto: 1, why: "試合に出るのは Grandma です。Noah は、試合の後の 4 時に行きます。" },
          { t: "would rather spend Saturdays alone", soto: 1, why: "はじめは退屈だろうと思っていましたが、今はケーキと質問を用意して、訪ねるのを楽しみにしています。" } ] } ] },

    { id: "d", no: "第 4 問", title: "木の名前を 10 覚えよう", pt: 12, min: 8,
      lead: [
        "In your English class, you are writing an essay for the school magazine. You are now using your teacher's comments to improve your first draft.",
        "**Ten Trees Are Enough**",
        "Every day, I pass hundreds of trees on my way to school. Until last spring, I could name only two of them. We recognize dozens of company logos immediately, but the living things beside our own streets remain strangers. I recommend that all students memorize the names of ten local trees.",
        "First, names change what we notice. After I had learned ten names from a small guidebook, the green wall along my street slowly became a line of individual trees. **(1)** __Everything was different.__ I even started leaving home five minutes earlier.",
        "Second, names help us exchange information. When something has a name, we can describe it quickly and exactly. **(2)** ＿＿ “the big green one near the corner” could mean almost anything. Last June, I noticed strange brown spots on a zelkova, a common street tree in Japan. Because I could tell the city office precisely which tree I was worried about, a specialist examined it the following day.",
        "**(3)** ＿＿ Last autumn, the city announced a plan to cut down a row of trees near the station. Few students showed any interest at first. Then our class made a poster introducing each tree by name, with its approximate age. Within a week, over two hundred students had sent messages to the city, and the plan is now being reconsidered.",
        "In conclusion, ten names can change the way we see, discuss, and care for our town. **(4)** __Trees also produce the oxygen that we breathe.__",
        "**Your teacher's comments**",
        "(1) Different in what way? Replace this with details that readers can picture.",
        "(2) The relationship between these two sentences is unclear. Add an expression.",
        "(3) You begin this paragraph with an example. State your main idea first.",
        "(4) This is a new point. Replace it with a sentence that encourages readers to take the first step toward what you recommend.",
        "**Overall comment**: This is an original topic! I had to look up the tree outside my own window." ],
      qs: [
        { type: "choice", q: "Based on comment (1), which is the best replacement for (1)?", pt: 3, unit: "kaku2", to: 3, opts: [
          { t: "It was a wonderful, unforgettable experience for me.", why: "気持ちを言っているだけで、何がどう変わったのかは見えてきません。コメントは、絵に浮かぶ細かいことを求めています。" },
          { t: "One had smooth, silvery bark, and another was covered with tiny flowers.", ok: true, why: "「1 本 1 本の木に見えてきた」の中身が、幹の皮（bark）と花で具体的にわかります。気づくことが変わる、という段落の主張も支えます。" },
          { t: "The guidebook had photographs of silvery leaves and tiny flowers.", why: "葉や花は出てきますが、本の中の写真の説明です。通りの木が前とどう違って見えたのかには答えていません。" },
          { t: "The street itself and the number of trees remained the same.", why: "変わらなかったことを書いています。「どう違ったのか」というコメントへの答えになりません。" } ] },
        { type: "choice", q: "Based on comment (2), which is the best expression to add?", pt: 3, unit: "kaku2", to: 4, opts: [
          { t: "Thanks to its name,", why: "名前のおかげで何のことかわからなくなる、という文になり、前の文と逆です。" },
          { t: "For the same reason,", why: "前の文は「名前があると正確に言える」、後ろは「大きい緑の木では何のことかわからない」です。向きが反対なので、同じ理由ではつながりません。" },
          { t: "Without a name,", ok: true, why: "前の文は名前があるとき、後ろは「角の近くの大きい緑の木」としか言えないときの話です。「名前がなければ」で、2 つの場合が並びます。" },
          { t: "In addition to a name,", why: "名前のほかに何かを足す話ではありません。後ろの「大きい緑の木」は、名前を知らない人の言い方です。" } ] },
        { type: "choice", q: "Based on comment (3), which is the best sentence to add?", pt: 3, unit: "kaku2", to: 2, opts: [
          { t: "Third, we protect things more willingly when we know their names.", ok: true, why: "木を名前で紹介したら、関心のなかった生徒が 200 人あまりも動いた、という例に合います。まとめの care for our town にもつながります。" },
          { t: "Third, posters are the fastest way to share information with students.", why: "ポスターは、例の中で使った手段です。木の名前を覚えるわけになっていません。" },
          { t: "Third, students need more opportunities to express their opinions.", why: "市に意見を送った話から思いつきますが、木の名前が主張に入っていません。作文の題からそれます。" },
          { t: "Third, names make changes in our surroundings easier to notice.", why: "気づくことが変わるのは、1 つ目の理由です。この段落の例は、気づいた話でなく、木を守ろうと動いた話です。" } ] },
        { type: "choice", q: "Based on comment (4), which is the best replacement for (4)?", pt: 3, unit: "kaku2", to: 0, opts: [
          { t: "Today, visit the city office and ask for more street trees.", why: "すぐできることですが、木を増やす話です。この作文がすすめているのは、いまある木の名前を覚えることです。" },
          { t: "This weekend, memorize the names of ten famous trees in foreign countries.", why: "名前を覚える話ですが、作文がすすめているのは近所の木（ten local trees）です。外国の木では、自分の町の見え方は変わりません。" },
          { t: "This evening, read about how trees clean our air.", why: "木と空気の話は、もとの文と同じで、作文の 3 つの理由に出てこない新しい話題です。名前を覚える一歩にもなりません。" },
          { t: "Tomorrow, choose one tree near you and find out its name.", ok: true, why: "作文がすすめているのは、近所の木の名前を 10 覚えることです。1 本を選んで名前を調べるのは、そのはじめの一歩に当たります。" } ] } ] },

    { id: "e", no: "第 5 問", title: "手渡しで運ぶ図書館の引っ越し", pt: 16, min: 12,
      lead: [
        "You and three classmates have volunteered to help the Maple Town Library move to a new building. You are reading a notice, messages from your classmates, and an email from the librarian.",
        "**Notice from the library**",
        "**Help Us Move!**",
        "On Saturday, October 17, our library will move across the street to the former post office. Instead of hiring trucks, we are going to form a “book chain.” Volunteers will stand in a long line between the two buildings and pass approximately 9,000 books from hand to hand. We need assistance with four jobs.",
        "**Job A: Book chain** (10:00–12:00 or 1:00–3:00)　Pass the books along the line. You will remain standing for two hours.",
        "**Job B: Shelves** (1:00–5:00)　Arrange the books on the shelves in the new building according to their numbers. You will spend most of your time on a ladder.",
        "**Job C: Boxes** (9:00–11:00)　Carry boxes of old magazines downstairs. Each box weighs about twelve kilograms.",
        "**Job D: Story corner** (10:00–12:00)　Read picture books aloud to children while their parents are participating in the book chain.",
        "Gloves will be provided. Please bring your own lunch and wear comfortable shoes.",
        "**Messages from your classmates**",
        "**Emma**: I'm free all day, but I injured my foot last week. The doctor told me not to stand for long periods or carry anything heavy.",
        "**Ryo**: I have to leave at noon for a soccer match. I get terribly nervous when I read aloud. Give me something that requires physical strength!",
        "**Sota**: My piano lesson finishes at eleven thirty, so I can only join you in the afternoon. Unfortunately, I'm also afraid of high places. Even a chair is too high for me!",
        "**Email from the librarian**",
        "Thank you for your generous offer. I'm delighted that four high school students will be joining us.",
        "There has been one change since we printed the notice. Several local firefighters kindly transported all the magazines yesterday, so Job C is no longer necessary. The other three jobs still require volunteers.",
        "Let me explain how the book chain works. Every book has a colored sticker. Red represents the first floor of the new building, and blue represents the second floor. The people at the end of the line will separate the books by color, so you can simply pass them on. Occasionally, however, you may receive a book without a sticker. Those books must not enter the new building, because we are going to sell them next month. Please hand them to a staff member in a green jacket.",
        "Before the event, I would like to ask you two favors. First, please send me a list showing the individual responsibilities of your four members, so that I can prepare name cards. Second, ask your storyteller to choose three picture books from our website. We will have them ready in the story corner. You don't need permission letters from your parents, since you are all over fifteen.",
        "In your message, you asked why we are not using a professional moving company. To be honest, that would be considerably faster, and the town had offered to pay for one. Eight years ago, however, when this library was in danger of closing, five thousand residents signed a letter to protect it. We want them to be able to walk into the new building and say, “I carried this library with my own hands.”",
        "When everything is finished, at around five o'clock, all the volunteers are invited to explore the new building before it officially opens.",
        "I look forward to meeting you all.\nJudith Carter, Librarian" ],
      qs: [
        { type: "choice", q: "Based on the notice and the messages, which job is suitable for Emma?", pt: 3, unit: "yomi2", to: 7, opts: [
          { t: "Job A", soto: 1, why: "2 時間立ったままの仕事です（You will remain standing for two hours）。長く立つことは、医者に止められています。" },
          { t: "Job B", soto: 1, why: "ほとんどの時間をはしごの上で過ごします。4 時間のほとんどを立って過ごすことになり、足のけがに合いません。" },
          { t: "Job C", soto: 1, why: "約 12 kg の箱を運ぶ仕事です。重い物を運ぶことは、医者に止められています。" },
          { t: "Job D", ok: true, why: "子どもに絵本を読む仕事なら、長く立つことも、重い物を運ぶこともありません。Emma は 1 日中空いているので、時間も合います。" } ] },
        { type: "choice", q: "After reading the email, you decide on jobs for Ryo and Sota. Choose the best combination.\nRyo: [ア]\nSota: [イ]", pt: 3, unit: "yomi2", to: 7, cols: ["ア", "イ"], opts: [
          { t: ["Book chain (10:00–12:00)", "Book chain (1:00–3:00)"], ok: true, why: "Ryo は正午までしかいられず、箱を運ぶ仕事はもうありません。音読も苦手なので、午前の列に入ります。Sota は午後だけ来られて、高い所がだめなので、はしごを使う棚の仕事でなく、午後の列に入ります。" },
          { t: ["Book chain (10:00–12:00)", "Shelves"], soto: 1 },
          { t: ["Boxes", "Book chain (1:00–3:00)"], soto: 1 },
          { t: ["Boxes", "Shelves"], soto: 1 },
          { t: ["Story corner", "Book chain (1:00–3:00)"], soto: 1 },
          { t: ["Story corner", "Shelves"], soto: 1 } ],
          traps: [["ア", "Boxes", "腕の力が要る仕事ですが、メールに Job C is no longer necessary とあります。雑誌は、消防士がもう運びました。"], ["ア", "Story corner", "Ryo は、声に出して読むととても緊張すると書いています。"], ["イ", "Shelves", "時間は合いますが、ほとんどの時間をはしごの上で過ごします。Sota は高い所が苦手です。"]] },
        { type: "choice", q: "While working in the book chain, you receive a book without a sticker. What should you do?", pt: 3, unit: "jodoushi", to: 2, opts: [
          { t: "Pass it to the next person in the line", why: "そのまま渡してよいのは、赤か青のシールがある本です。シールのない本は、新しい建物に入れてはいけません。" },
          { t: "Attach a red or blue sticker to it", soto: 1, why: "シールは行き先の階を示すものです。自分で付けるようには書かれていません。" },
          { t: "Give it to someone wearing a green jacket", ok: true, why: "Please hand them to a staff member in a green jacket とあります。来月売る本なので、新しい建物には入れません。" },
          { t: "Carry it upstairs to the second floor yourself", soto: 1, why: "2 階へ行くのは、青いシールの本です。シールのない本は、どの階にも行きません。" } ] },
        { type: "choice", q: "Why did the library decide to form a book chain?", pt: 3, unit: "yomi2", to: 4, opts: [
          { t: "It is considerably quicker than a moving company.", why: "To be honest, that would be considerably faster の that は、引っ越しの会社に頼むことです。速いのは会社のほうです。" },
          { t: "It allows local residents to participate in the move.", ok: true, why: "図書館を守った町の人たちに、「自分の手で運んだ」と言えるようになってほしい、とあります。however の付いた文から後ろに、本当のわけが来ています。" },
          { t: "The library did not have enough money for a moving company.", soto: 1, why: "the town had offered to pay とあり、費用は町が出すと言っていました。お金が足りなかったからではありません。" },
          { t: "Trucks are unnecessary for such a short distance.", soto: 1, why: "新しい建物は通りの向かいですが、近いからトラックが要らないとは書かれていません。メールで説明しているのは、町の人の気持ちです。" } ] },
        { type: "multi", q: "What should your group do **before** October 17? (Choose two.)", pt: 4, unit: "tango2", to: 7, opts: [
          { t: "Collect permission letters from your parents", soto: 1, why: "You don't need permission letters とあります。全員が 15 歳を超えているので要りません。" },
          { t: "Divide the jobs among your members", ok: true, why: "4 人それぞれの受け持ち（individual responsibilities）の一覧を送ってほしい、と頼まれています。送るには、先に分担を決めなければなりません。" },
          { t: "Prepare name cards for the volunteers", soto: 1, why: "名札を用意するのは図書館の人です（so that I can prepare name cards）。" },
          { t: "Purchase gloves for your members", soto: 1, why: "お知らせに Gloves will be provided とあり、手袋は図書館が用意します。" },
          { t: "Have one member select some picture books", ok: true, why: "2 つ目の頼みは、読み聞かせをする人（your storyteller）に絵本を 3 冊選んでもらうことです。" },
          { t: "Borrow three picture books from the library", soto: 1, why: "本はウェブサイトで選ぶだけで、当日は図書館が用意してくれます。借りる必要はありません。" } ] } ] },

    { id: "f", no: "第 6 問", title: "バイオリンの中の名前", pt: 12, min: 12,
      lead: [
        "You are going to introduce an English story to your classmates. You are reading the story and completing your notes.",
        "**The Names Inside**",
        "The boy placed the violin case on my worktable as gently as if there were a sleeping animal inside. “It was like this when I opened it,” he said, looking at the floor. His name was Theo, and he was about twelve. The violin was in two pieces. I have been repairing instruments for thirty years, and I have heard that sentence many times. The first time, I was the one who said it.",
        "＊　＊　＊",
        "When I was twelve, I borrowed a violin from my school. There was one strict rule: the instruments must never leave the music room. One snowy Friday, I carried mine home under my coat anyway. My father, a sailor, was returning that evening after three months at sea, and I wanted to surprise him with a performance. On the icy steps in front of our apartment building, I slipped. I wasn't injured, but the violin was. A long crack ran down its front.",
        "I told nobody. On Monday morning, I pushed the violin to the back of the music room closet, behind the drums, and informed my teacher, Ms. Laurent, that I had lost interest in music. “That's a pity,” she said, and nothing else. For two weeks, I went straight home after school and slept terribly. Strangely, I was not especially afraid of being discovered. What disturbed me was the thought of the instrument lying there in the darkness with its secret, exactly like me.",
        "Finally, I took the violin and all my savings to a repair shop behind the station. “It was like this when I found it,” I told the owner, Mr. Adler. He was an enormous man with surprisingly tiny glasses, and he asked no questions. He carefully slid a thin, warm knife along the edge of the instrument and removed the entire front, as easily as you would open a book. Then he handed me a flashlight. “Look,” he said.",
        "There, on the inside of the back, where no audience would ever see them, were several sentences in pencil. “Repaired by J. Moreau, 1911.” Below that, in different handwriting: “Crack closed, 1938. Dropped by a nervous young man an hour before his first concert.” There was a third one, too, from 1962. I read them all twice.",
        "“Customers imagine that a good violin is one that has never been broken,” said Mr. Adler. “This one is still singing because, every time, somebody honestly explained what had happened to it. I can repair a crack. I cannot repair a mystery.”",
        "I stared at the signatures for a long time. “I slipped on some ice,” I whispered.",
        "“Good,” said Mr. Adler, reaching for his tools. “Now we can begin.”",
        "The repairs took a month. Mr. Adler refused to accept any money. Instead, I swept his floor every afternoon, and gradually he allowed me to prepare the glue and hold the wooden pieces together. On the final afternoon, he offered me a pencil. Underneath the other signatures, I added my own, and then: “Dropped by a girl who wanted to surprise her father.”",
        "The following morning, I returned the violin to Ms. Laurent and confessed everything. She listened patiently until the end. Then she opened the closet and pointed at the empty space behind the drums. “I came across it there an hour after you quit,” she said. “I was hoping to hear about it from you.”",
        "＊　＊　＊",
        "Theo was still looking at the floor. I could have told him that a violin does not break by itself inside a closed case. Instead, I reached for the old violin that hangs above my worktable. It is not for sale. My school gave it to me on the day I opened this shop. I handed Theo a flashlight and a small mirror, and I showed him how to look through the narrow opening in the front. He was silent for several minutes, but I could see his lips moving as he read.",
        "“Is the girl you?” he asked.",
        "I placed a pencil next to his broken violin and waited.",
        "“I was using it as a sword,” said Theo.",
        "“Good,” I said. “Now we can begin.”",
        "**Your notes**",
        "**The storyteller's past (in the order in which things happened)**: ＿**(A)**＿",
        "**The violin that the storyteller borrowed**: It ＿**(B)**＿.",
        "**An important line**: “I cannot repair a mystery.” (Mr. Adler meant that ＿**(C)**＿.)",
        "**My question**: Why didn't the storyteller tell Theo that his story was impossible?　**My answer**: Because the storyteller ＿**(D)**＿." ],
      qs: [
        { type: "digits", q: "Choose **four** of the five events for **(A)** and arrange them in the order in which they **happened**.\n[ア] → [イ] → [ウ] → [エ]", pt: 3, unit: "jisei", to: 7, ans: { ア: 1, イ: 3, ウ: 0, エ: 4 },
          sets: [{ for: ["ア", "イ", "ウ", "エ"], opts: ["The storyteller told Mr. Adler about falling on the ice.", "The storyteller gave up playing music at school.", "The storyteller spent her savings on the repair.", "The teacher found the damaged violin.", "The storyteller wrote a message inside the violin."] }],
          traps: [["ア", 3, "先生が見つけたのは an hour after you quit（やめた 1 時間後）です。語り手がバイオリンを隠してやめると言ったのが、それより先です。"], ["エ", 3, "先生が見つけたことは終わりのほうで語られますが、起きたのは語り手がやめた 1 時間後です。修理の前になります。"], ["ウ", 3, "先生が見つけたのは、語り手がやめた 1 時間後です。氷で転んだと打ち明けたのは、2 週間あまり後の修理の店です。"], ["イ", 0, "打ち明けたのは、修理の店へ行ってからです。その 2 週間あまり前に、先生がもう見つけていました。"], ["ア", 2, "Mr. Adler refused to accept any money とあり、お金を受け取っていません。この文は余りです。"], ["イ", 2, "Mr. Adler refused to accept any money とあり、お金を受け取っていません。この文は余りです。"], ["ウ", 2, "Mr. Adler refused to accept any money とあり、お金を受け取っていません。この文は余りです。"], ["エ", 2, "Mr. Adler refused to accept any money とあり、お金を受け取っていません。この文は余りです。"]],
          after: "1 → 3 → 0 → 4 です。月曜日に音楽をやめ、その 1 時間後に先生が戸棚のバイオリンを見つけました。2 週間後に修理の店で「氷で転んだ」と打ち明け、1 か月の修理の終わりに、中に名前とわけを書きました。先生が知っていたことは、返しに行った朝になって、初めて語られます。" },
        { type: "multi", q: "Choose the best options for **(B)**. (Choose two.)", pt: 3, unit: "tango2", to: 7, opts: [
          { t: "had belonged to the storyteller's father", soto: 1, why: "父は、曲を聞かせて驚かせたかった相手です。バイオリンは学校の物でした。" },
          { t: "had been repaired by several different people", ok: true, why: "1911 年、1938 年、1962 年と、別々の字で 3 つの書きこみがありました。語り手が借りる前に、何人もの人が直しています。" },
          { t: "had been broken during a concert", soto: 1, why: "1938 年に落とされたのは、初めての演奏会の 1 時間前（an hour before his first concert）です。演奏の最中ではありません。" },
          { t: "is on sale at the storyteller's shop", soto: 1, why: "It is not for sale とあります。店にありますが、売り物ではありません。" },
          { t: "is now kept in the storyteller's shop", ok: true, why: "店を開いた日に学校からもらい、仕事の机の上にかけてあります。中に自分の書いた言葉があるので、同じバイオリンだとわかります。" } ] },
        { type: "choice", q: "Choose the best option for **(C)**.", pt: 3, unit: "yomi2", to: 8, opts: [
          { t: "he needed to know the truth before starting", ok: true, why: "前の文に「だれかが何があったかを正直に話した」とあり、語り手が転んだと言うと Now we can begin と始めています。mystery は、わけを隠したままのことです。" },
          { t: "he was unable to identify the names in pencil", why: "書きこみは、語り手に読ませるために見せたものです。だれの名前かを調べる話ではありません。" },
          { t: "the crack was too serious for him to repair", soto: 1, why: "I can repair a crack とあります。割れ目は直せると言っています。" },
          { t: "old violins had secrets that nobody understood", why: "secret という語は出てきますが、中の言葉には、壊れたわけが書いてありました。わからないものだという話ではありません。" } ] },
        { type: "choice", q: "Choose the best option for **(D)**.", pt: 3, unit: "yomi2", to: 3, opts: [
          { t: "wanted to ask his music teacher about it first", soto: 1, why: "先生が出てくるのは、語り手の昔の話です。Theo の先生に聞こうとしたとは書かれていません。" },
          { t: "believed that somebody else had broken the violin", soto: 1, why: "語り手は、閉じたケースの中では壊れないと知っています。Theo の話を信じてはいません。" },
          { t: "had once hidden the truth in the same way", ok: true, why: "The first time, I was the one who said it とあり、12 歳のとき、ほとんど同じ言葉で Mr. Adler にうそをつきました。だから責めずに、古いバイオリンを見せました。" },
          { t: "thought that the damage was not very serious", soto: 1, why: "The violin was in two pieces とあり、ひどく壊れています。軽いと思ったとは書かれていません。" } ] } ] },

    { id: "g", no: "第 7 問", title: "ポップコーンがはじけるまで", pt: 16, min: 13,
      lead: [
        "You are going to give a presentation in your science class about the science of everyday food. You have found the following article, and you are preparing slides.",
        "**What Happens Inside a Pop?**",
        "Put some popcorn kernels, the hard, dry seeds of a type of corn, into a covered pan and heat it. For several minutes, absolutely nothing seems to happen. Then one kernel jumps, and suddenly the entire kitchen is filled with tiny explosions. Each small yellow seed has transformed into something white, soft, and many times larger. People have enjoyed popcorn for thousands of years, but scientists have only recently been able to describe precisely what happens during that extremely short process.",
        "A kernel consists of three important parts. On the outside is the hull, a hard shell. Inside, there is a large quantity of starch, the material that a young plant would use as food, and a small quantity of water. When the kernel is heated, the water gradually changes into steam, which occupies considerably more space. In ordinary foods, the steam simply escapes. The hull of a popcorn kernel, however, is both strong and completely sealed, so the pressure inside continues to rise while the starch becomes soft. At approximately 180°C, the hull finally breaks. The soft starch expands like foam, and then it cools and becomes solid almost immediately.",
        "In one experiment, researchers in France heated kernels in an oven, fifty at each temperature. At 170°C, only about a third of them popped, but at 180°C, nearly all of them did. The researchers also recorded popping kernels with a high-speed camera, and the recordings revealed something unexpected. Many people suppose that a kernel is thrown into the air by the escaping steam. In fact, part of the expanding starch forms a kind of leg, which pushes against the hot surface, and the kernel jumps like a gymnast. The familiar popping sound was surprising, too. It is not the sound of the hull breaking, because it comes slightly later. The researchers believe that it is produced when steam suddenly rushes out of the spaces inside the kernel.",
        "The amount of water in the kernel is just as important as the temperature. Popcorn grows largest when water makes up approximately 14 percent of the weight of the kernel. With considerably less water, there is insufficient steam to expand the starch completely. With considerably more, the structure of the kernel becomes weak, and again the popcorn is disappointingly small. Producers therefore measure the moisture in their corn carefully before selling it.",
        "Nearly everybody has discovered hard, unpopped kernels at the bottom of the bowl. Some of these had tiny cracks in their hulls, so the steam leaked out before the pressure became sufficiently high. Unfortunately, nothing can be done about them. Others had simply become too dry, often because their container had been left open. Kernels of this second type can often be rescued. Put them in a glass jar with a spoonful of water, close it tightly, and shake it several times a day. After about a week, the water will have entered the kernels, and they will be ready to try again.",
        "Different varieties of popcorn have different shapes. So-called butterfly popcorn, the type sold in most supermarkets, spreads in every direction and has thin “wings.” It feels pleasantly light in the mouth, but it breaks easily. Mushroom popcorn, in contrast, forms a round, solid ball. Because it does not fall apart when it is mixed with heavy, sticky caramel, candy manufacturers often choose this type. A person who wants to enjoy plain popcorn at home, however, may find it less tender.",
        "The next time you eat popcorn, take a moment to examine one piece carefully. You are holding a tiny pressure cooker that has turned itself inside out.",
        "**Your slides**",
        "**1. A noisy snack**: What happens inside a popcorn kernel?",
        "**2. The three parts of a kernel**　・The hull ＿**(A)**＿.",
        "**3. What the experiment showed**　・＿**(B)**＿",
        "**4. Water and size**　・＿**(C)**＿",
        "**5. Unpopped kernels**　・Some have cracks, and others are too dry.",
        "**6. Butterfly and mushroom popcorn**　・＿**(D)**＿" ],
      qs: [
        { type: "choice", q: "Choose the best option for **(A)**.", pt: 3, unit: "tango1", to: 4, opts: [
          { t: "becomes soft and expands like foam", soto: 1, why: "やわらかくなってふくらむのは starch（でんぷん）です。殻は、ふくらむ前に割れます。" },
          { t: "provides the moisture that turns into steam", soto: 1, why: "水は殻の内側にあります。殻が水を出すとは書かれていません。" },
          { t: "protects the starch from extremely high temperatures", soto: 1, why: "でんぷんは熱でやわらかくなるので、熱から守られてはいません。" },
          { t: "prevents the steam from escaping immediately", ok: true, why: "殻は丈夫でしっかり閉じているので、蒸気が逃げられず、圧力が上がり続けます（the pressure inside continues to rise）。約 180 ℃ で割れるまで、閉じこめています。" } ] },
        { type: "multi", q: "Choose the best options for **(B)**. (Choose two.)", pt: 4, unit: "yomi2", to: 4, opts: [
          { t: "The hull breaks before the popping sound is produced.", ok: true, why: "it comes slightly later とあり、音は殻が割れた少し後です。音のもとは、殻が割れることでなく、蒸気が中のすき間から飛び出すことだと考えられています。" },
          { t: "The sound is produced when the kernel hits the pan.", soto: 1, why: "音は、蒸気がすき間から急に出るときのものだと考えられています。鍋に当たる音の話はありません。" },
          { t: "The escaping steam throws the kernel into the air.", why: "Many people suppose の後ろにある、多くの人の思いこみです。In fact の後ろが、映像でわかったことです。" },
          { t: "The starch pushes the kernel upward from the surface.", ok: true, why: "ふくらんだでんぷんの一部が足（a kind of leg）のようになり、熱い面を押して跳びます。" },
          { t: "The kernel forms a leg after it lands in the pan.", soto: 1, why: "足のような形は、跳ぶ前にできます。その足で面を押すから跳び上がります。順序が逆です。" } ] },
        { type: "choice", q: "Which graph is the best for **(C)**? (Each graph shows the water in the kernels and the average size of the popcorn.)", pt: 3, unit: "yomi2", to: 7, opts: [
          { ...mizu("水が増えるほど大きくなり、14 % を過ぎるとほぼ一定になる曲線", x => 1.5 + 7 / (1 + Math.exp(-(x - 9) / 1.8))), why: "14 % より多いときも大きいままになっています。With considerably more の文に、弱くなって again the popcorn is disappointingly small とあります。" },
          { ...mizu("14 % でいちばん大きくなり、それより少なくても多くても小さくなる、山の形の曲線", x => 1.5 + 7 * Math.exp(-((x - 14) ** 2) / 32)), ok: true, why: "14 % のとき最も大きく、それよりずっと少なくても、ずっと多くても小さくなります。2 つの With considerably … の文が、山の両側に当たります。" },
          { ...mizu("14 % でいちばん小さくなり、それより少なくても多くても大きくなる、谷の形の曲線", x => 8.5 - 7 * Math.exp(-((x - 14) ** 2) / 32)), why: "上下が逆です。Popcorn grows largest when … 14 percent とあるので、14 % は山の頂上です。" },
          { ...mizu("水が増えるほど小さくなっていく、右下がりの直線", x => 9 - .3 * x), why: "水が少ないほど大きくなる形です。少なすぎると蒸気が足りず、十分にふくらみません。" } ] },
        { type: "choice", q: "Choose the best option for **(D)**.", pt: 3, unit: "yomi2", to: 0, opts: [
          { t: "Shape is important because it determines how popcorn tastes.", why: "形で違うのは、壊れやすさと口当たりです。味が決まるとは書かれていません。" },
          { t: "Mushroom popcorn is better because it is stronger.", why: "丈夫さは長所の 1 つです。家でそのまま食べるには less tender（かたく感じる）とあり、いつも良いとは言っていません。" },
          { t: "Each type is appropriate for a different purpose.", ok: true, why: "蝶の形は口当たりが軽く、きのこの形はカラメルと混ぜても壊れません。どちらが良いかは使い道によるという、段落の全体をまとめています。" },
          { t: "Supermarkets should sell both types to customers.", why: "スーパーでよく売られているのが蝶の形だ、とあるだけです。売り方への意見は書かれていません。" } ] },
        { type: "choice", q: "After your presentation, a classmate tells you this:\n“I found some popcorn in our kitchen. The bag had been open for a year. I heated the kernels to 200°C, but hardly any of them popped. I couldn't find any cracks.”\nThe kernels probably had [ア], so your classmate should [イ].", pt: 3, unit: "yomi2", to: 6, cols: ["ア", "イ"], opts: [
          { t: ["too little water", "heat them longer"], soto: 1 },
          { t: ["too little water", "store them with a little water"], ok: true, why: "袋が 1 年開いていて、割れ目はなく、温度も 180 ℃ を超えています。残る原因は乾きすぎです。びんに少しの水と入れて閉じ、1 週間ほどおけば、助けられることが多いとあります。" },
          { t: ["too much water", "leave the bag open"], soto: 1 },
          { t: ["too much water", "heat them longer"], soto: 1 },
          { t: ["weak hulls", "store them with a little water"], soto: 1 },
          { t: ["weak hulls", "leave the bag open"], soto: 1 } ],
          traps: [["ア", "too much water", "袋を開けたままにすると、水は減ります。本文も、開けた袋を乾きすぎの原因に挙げています。"], ["ア", "weak hulls", "割れ目は見つかりませんでした。袋が開いていたという手がかりが示すのは、乾きすぎのほうです。"], ["イ", "heat them longer", "200 ℃ は、はじける温度の約 180 ℃ を超えています。熱が足りないのではなく、蒸気になる水が足りません。"], ["イ", "leave the bag open", "開けたままの袋は、粒が乾く原因です。もっと悪くなります。"]] } ] },

    { id: "h", no: "第 8 問", title: "町の博物館を無料にするか", pt: 17, min: 14,
      lead: [
        "In your English class, you are going to write an essay on this question: “Should the Ashmere Town Museum stop charging for admission?” At present, a ticket costs six dollars for adults and three dollars for children. You will follow the steps below.",
        "**Step 1: Read five opinions about the question.**",
        "**Olivia (mother of two)**: A visit costs our family eighteen dollars, so we go once a year and stay until the children are completely exhausted. If admission were free, we would stop by for twenty minutes on a rainy afternoon, look at one dinosaur skeleton, and go home happy. We would probably do that every month. At the moment, we try to see everything, and nobody enjoys the last hour. Children don't need to see everything in a single day. What they need is the feeling that the museum belongs to them, just as the neighborhood park does.",
        "**Mr. Tanaka (museum guide)**: We hold one free day each year. Visitors hurry from room to room, and few of them stop to listen to my explanations. On ordinary days, people read the descriptions carefully and ask me thoughtful questions. They are not more intelligent than the visitors on the free day. They have simply paid for a ticket, and they want to receive something valuable in return. Six dollars is hardly more than the price of a sandwich, but it changes people's attitude toward the exhibits.",
        "**Ivan (art student)**: Every January, I purchase a one-year ticket for thirty dollars. I don't want to waste it, so I visit almost every week and practice drawing for hours. Meanwhile, my university has an excellent gallery of its own, which costs nothing to enter. I have been intending to look at it properly for three years. I'm slightly embarrassed about this, but I suspect that many people behave similarly.",
        "**Ms. Brandt (gift shop owner)**: My shop is directly opposite the museum. Free admission would certainly bring more people to our street, and naturally I would welcome the additional customers. However, the museum's roof is leaking, and two of its rooms have been closed for nearly two years. If the income from tickets disappears, who will pay for the repairs? The town may decide to use tax money, but then residents who never visit will be contributing, too. I would like to examine a detailed plan before making a decision.",
        "**Grace (retired teacher)**: When I was a child, the museum was free, and on cold afternoons I went there simply to get warm. One day, I sat down in front of an old map and discovered my own street on it. Because of that map, I eventually became a history teacher. My parents would never have bought me a ticket. Even three dollars is a locked door to somebody, and we will never know what that person might have discovered inside.",
        "**Step 2: Take a position.**",
        "**Your position**: The museum should continue to charge for admission.",
        "**Step 3: Make an outline, using additional sources.** You have found a magazine article and a graph. You are going to use them to strengthen your position.",
        "**Introduction**: Explain the present situation of the museum.",
        "**Reason 1**: the opinion shared by two of the five people",
        "**Reason 2**: Free admission does not necessarily attract new visitors. (Use Source A.)",
        "**Reason 3**: The price is not what keeps people away. (Use Source B.)",
        "**Conclusion**: Suggest more effective ways to spend money on the museum.",
        "**Source A**",
        "When the city museum in Corling stopped charging for admission, the results appeared impressive. In a single year, the number of visits rose from 40,000 to 60,000. Local newspapers described the change as a victory for equal opportunity, and several other cities began considering similar proposals. Two researchers, however, examined the figures more closely. They found that approximately 25,000 different people had visited the museum in the year before the change, and that the figure for the following year was almost the same. Those who were already enthusiastic about the museum were simply visiting it more frequently. Residents of the outer districts, who were expected to benefit most, visited as rarely as before. “Counting visits is easy,” said one of the researchers. “We should be counting faces.”",
        "**Source B**",
        { draw: oresen, t: "折れ線グラフ。アシュミア町立博物館の 8 年間の入館者（千人）。1 年目 20、2 年目 21、3 年目 20、4 年目 20、5 年目 21、6 年目 20、7 年目 14、8 年目 13。3 年目と 4 年目の間に (a)、6 年目と 7 年目の間に (b) の縦の破線", cap: "Visitors to the Ashmere Town Museum over the past eight years. (a) The price of adult tickets rose from four to six dollars. (b) Two rooms were closed." },
        "(The towns, the people, and the numbers were invented for this test.)" ],
      qs: [
        { type: "choice", q: "**Step 1** What is Grace's main point?", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "Parents should take their children to museums more frequently so that they can choose a career early.", why: "地図がきっかけで教師になりましたが、親が連れて行くべきだとは言っていません。1 人で入れたことが話の中心です。" },
          { t: "Even a small charge may prevent someone from having an experience that could change a life.", ok: true, why: "Even three dollars is a locked door to somebody が中心です。無料だったから入れて、地図に出会い、歴史の教師になりました。その機会が、わずかな料金で失われると言っています。" },
          { t: "Museums should display more old maps because local history is the most attractive subject for children.", why: "地図は Grace が偶然出会った物です。展示を増やしてほしいという話ではありません。" },
          { t: "Public buildings should be kept comfortable in winter for people who have nowhere else to go.", why: "暖まるために入ったのは、子どもの頃のきっかけです。建物の温度への意見ではありません。" } ] },
        { type: "choice", q: "**Step 1** Both Olivia and Ms. Brandt mention that ＿＿.", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "the museum would probably receive more visits if people did not have to purchase tickets", ok: true, why: "Olivia は「無料なら毎月でも寄る」、Ms. Brandt は「無料にすれば、もっと人が来る」と言っています。賛成かどうかは違いますが、訪れる回数が増えるという見方は同じです。" },
          { t: "the museum would have difficulty paying for repairs if it lost its income from tickets", why: "修理の費用を心配しているのは、Ms. Brandt だけです。" },
          { t: "the current price of a ticket is too high for families with more than one child", why: "家族で 18 ドルかかると言うのは Olivia だけです。Ms. Brandt は、料金が高いとは言っていません。" },
          { t: "all the residents of the town should support the museum, including those who never visit it", why: "行かない人の税金の話をするのは Ms. Brandt だけです。しかも、それでよいとは言っていません。" } ] },
        { type: "digits", q: "**Step 2** Two of the five people, [ア] and [イ], support your position. Both of them believe that [ウ]. Choose the best option for each blank. (Put the two people in the order in which they appear in Step 1.)", pt: 4, unit: "yomi2", to: 5, ans: { ア: 3, イ: 1, ウ: 2 },
          sets: [{ for: ["ア", "イ"], opts: ["Grace", "Ivan", "Ms. Brandt", "Mr. Tanaka", "Olivia"] },
            { for: ["ウ"], opts: ["regular visitors should be able to purchase cheaper tickets", "free days make the museum too crowded to enjoy", "people make better use of things that they have paid for", "the price of a ticket is reasonable compared with that of food"] }],
          traps: [["ア", 1, "Ivan は支える 2 人の 1 人ですが、Step 1 では Mr. Tanaka の後に出てきます。先に出てくる人を [ア] に入れます。"], ["ア", 4, "Olivia は、無料なら毎月でも寄ると言っていて、料金を取り続けることの支えになりません。"], ["ア", 2, "Ms. Brandt は、くわしい計画を見てから決めると言っています。まだ立場を決めていません。"], ["ア", 0, "Grace は、3 ドルでもだれかを閉め出すと言っていて、反対の立場です。"], ["イ", 3, "Mr. Tanaka は合っていますが、Ivan より先に出てくるので [ア] です。"], ["イ", 2, "Ms. Brandt は、くわしい計画を見てから決めると言っています。まだ立場を決めていません。"], ["イ", 0, "Grace は、3 ドルでもだれかを閉め出すと言っていて、反対の立場です。"], ["イ", 4, "Olivia は、無料なら毎月でも寄ると言っていて、料金を取り続けることの支えになりません。"], ["ウ", 0, "1 年券で得をしているのは Ivan ですが、安くするべきだという意見は、2 人とも言っていません。"], ["ウ", 1, "無料の日の様子を話すのは Mr. Tanaka だけです。Ivan の大学の展示室は、混んでいるとは書かれていません。"], ["ウ", 3, "サンドイッチと比べているのは Mr. Tanaka だけです。Ivan は食べ物の値段の話をしていません。"]],
          after: "Mr. Tanaka（3）、Ivan（1）、2 です。Mr. Tanaka は、切符を買った人のほうが説明を読み、質問もすると言います。Ivan は、買った 1 年券はむだにしたくないので毎週通うのに、無料の展示室は 3 年も見ていません。例は違いますが、お金を払ったもののほうを大事に使う、という考えが同じです。" },
        { type: "choice", q: "**Step 3** Based on Source A, which is the best sentence to support Reason 2?", pt: 3, unit: "tango2", to: 8, opts: [
          { t: "After the museum in Corling became free, the number of people who visited it in a year rose from 40,000 to 60,000.", why: "40,000 と 60,000 は、訪れた回数（visits）です。人の数（different people）は、どちらの年も約 25,000 です。" },
          { t: "After the museum in Corling became free, visits increased by half, and nearly all the additional visits were made by people from the outer districts.", why: "外側の地区の人は visited as rarely as before で、増えていません。増えたのは、もともと博物館が好きだった人の回数です。" },
          { t: "After the museum in Corling became free, visits increased by half, but the number of different visitors hardly changed.", ok: true, why: "40,000 から 60,000 で、回数は半分ほど増えました。来た人の数は約 25,000 のままなので、新しい人が来たとは限らないという理由 2 を支えます。" },
          { t: "After the museum in Corling became free, neither the number of visits nor the number of different visitors changed very much.", why: "人の数はほとんど同じですが、回数は 20,000 増えています。neither が合いません。" } ] },
        { type: "choice", q: "**Step 3** Based on Source B, which is the best sentence to support Reason 3?", pt: 4, unit: "yomi2", to: 7, opts: [
          { t: "The number of visitors decreased by approximately a third immediately after the price of adult tickets was raised.", why: "約 3 分の 1 減ったのは、(b) の 2 部屋が閉まった後（20 から 14）です。(a) の値上げの後は、20 のまま変わっていません。" },
          { t: "The museum received more visitors in its first year on the graph than in either of the two most recent years.", why: "20 と、14、13 なので、数は合っています。しかし、料金との関係に触れていないので、理由 3 の支えになりません。" },
          { t: "The number of visitors began to recover soon after the two rooms were closed, even though tickets had become more expensive.", why: "部屋が閉まった後は 14、13 と減ったままです。回復はしていません。" },
          { t: "The number of visitors hardly changed when tickets became more expensive, but it dropped when two rooms were closed.", ok: true, why: "(a) の値上げの前後は 20 前後のままで、(b) の後に 14 へ減りました。人が離れたきっかけは料金でない、という理由 3 を直に支えます。" } ] } ] }
  ]
});
}
