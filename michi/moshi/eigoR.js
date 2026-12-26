/* 共通テストの通し：英語リーディング。英文と図はすべて自作で、人、学校、町、調査の数は作ったもの。設計、事実の裏づけ、似た問題の調べは review/moshi-eigoR.md */
{
/* 第 1 問：横から見たリュック。上の段、中の段の背中側と外側、下の段に入れる物 */
const ryukku = (top, back, out, low, t) => ({ t, draw: z => z.svg(130, 164,
  z.path("M50 22Q73 4 96 22"), z.rect(20, 22, 108, 118, "bold"), z.line(20, 58, 128, 58), z.line(20, 100, 128, 100), z.line(72, 58, 72, 100), z.line(9, 22, 9, 140, "main bold"),
  z.text(74, 45, top, "middle", 13), z.text(46, 84, back, "middle", 13), z.text(100, 84, out, "middle", 13), z.text(74, 125, low, "middle", 13), z.text(2, 158, "back", "start", 13)) });
/* 第 7 問：硬貨をのけた後の 2 枚の紙。k は "soto"（硬貨の外が黄色い）、"naka"（硬貨の下が黄色い）、"nashi"（変わらない） */
const kami = (a, b, t) => ({ t, draw: z => { const one = (x, k) => [k === "soto" ? z.rect(x, 26, 58, 78, "area") : "", z.rect(x, 26, 58, 78), k === "soto" ? z.circle(x + 29, 65, 15, "hole") : k === "naka" ? [z.circle(x + 29, 65, 15, "area"), z.circle(x + 29, 65, 15)] : z.circle(x + 29, 65, 15, "thin dash")]; return z.svg(130, 110, one(3, a), one(69, b), z.text(1, 17, "newspaper", "start", 13), z.text(101, 17, "office", "middle", 13)); } });
/* 第 8 問：横の棒グラフ */
const RIYU = [["To enjoy the New Year sales", 42, 20], ["To pass the time", 30, 24], ["Had forgotten to buy something", 16, 32], ["Needed something suddenly", 8, 16], ["Other reasons", 4, 8]];
const bou = z => z.svg(326, 318, z.rect(8, 6, 14, 14, "area"), z.text(28, 18, "Under 40", "start"), z.rect(128, 6, 14, 14, "solid"), z.text(148, 18, "40 or over", "start"),
  RIYU.map(([t, a, b], i) => { const y = 34 + i * 57; return [z.text(14, y + 12, t, "start"), [a, b].map((v, j) => [z.rect(8, y + 18 + j * 16, v * 6, 14, j ? "solid" : "area"), z.text(14 + v * 6, y + 30 + j * 16, v + "%", "start")])]; }), z.line(8, 30, 8, 314));

MOSHI.add({
  sub: "eigo", id: "eigoR", name: "英語リーディング 第 1 回", min: 80, full: 100, order: 1,
  note: "共通テストと同じ時間、配点、長さで解く、自作の問題です。設問も英語です。第 1 問から第 4 問を 27 分で終えると、長い文章の第 6 問と第 8 問に時間を回せます。",
  parts: [
    { id: "a", no: "第 1 問", title: "リュックの詰め方", pt: 6, min: 4,
      lead: [
        "You are going to join a two-day school camp next week. Before packing your backpack, you are reading a page from the camp guidebook.",
        "**Pack Well, Walk Easily**",
        "We will walk for approximately an hour from the bus stop to Cedar Lake. A badly organized backpack feels twice as heavy as it really is! The night before departure, pack your belongings in these three steps.",
        "**Step 1: The bottom**　Put your sleeping bag in first because it is unnecessary until bedtime.",
        "**Step 2: The middle**　Next come heavy items, such as your water bottle, which must be close to your back. Put softer items, such as clothes, on the outer side.",
        "**Step 3: The top**　Anything that you may need immediately goes in last. Everyone must carry a raincoat here, even if the weather forecast promises sunshine.",
        "**Additional information**",
        "・Keep your clothes in a plastic bag in case your bottle leaks.",
        "・The camp lends flashlights and cups for free, so you can leave yours at home.",
        "・Do not hang anything on the outside of your backpack. Branches along the path may catch it.",
        "・Your group leader will check your backpack at school. If it weighs over six kilograms, you will be asked to remove something." ],
      qs: [
        { type: "choice", q: "What is the main purpose of this page?", pt: 2, unit: "yomi2", to: 0, opts: [
          { t: "To ask students to help carry equipment for the camp", why: "書かれているのは、自分の荷物の詰め方です。キャンプの道具を運ぶ手伝いの話は出てきません。" },
          { t: "To explain how students can travel to Cedar Lake", why: "バス停から 1 時間歩くことは、詰め方が大事なわけとして 1 文だけ出てきます。道順の案内はありません。" },
          { t: "To show students how to make their bags comfortable to carry", ok: true, why: "題の Walk Easily と、「詰め方が悪いと 2 倍重く感じる」の後に、3 つの手順が続きます。楽に運べる詰め方を教えるページです。" },
          { t: "To recommend a particular type of bag for the camp", why: "bag や backpack は何度も出ますが、どの種類のかばんがよいかは書かれていません。" } ] },
        { type: "choice", q: "Which statement is true about the camp?", pt: 2, unit: "jodoushi", to: 2, opts: [
          { t: "A raincoat is necessary only when rain is expected.", why: "Everyone must carry a raincoat … even if the weather forecast promises sunshine とあります。晴れの予報でも要ります。" },
          { t: "Participants do not have to bring their own lights.", ok: true, why: "The camp lends flashlights … for free, so you can leave yours at home です。懐中電灯は借りられるので、持っていかなくてもかまいません。" },
          { t: "Students should weigh their backpacks at home the night before.", soto: 1, why: "前の晩にするのは荷造りです。重さは、班のリーダーが学校で確かめます。" },
          { t: "Wet clothes can be hung on the outside of the backpack.", soto: 1, why: "Do not hang anything on the outside of your backpack とあります。枝に引っかかるからです。" } ] },
        { type: "choice", q: "Which picture shows a backpack packed as the page suggests? (The thick line on the left is the back of the person.)", pt: 2, unit: "yomi2", to: 7, opts: [
          { ...ryukku("raincoat", "clothes", "bottle", "sleeping bag", "上がレインコート、中の段は背中側が服で外側が水筒、下が寝袋のリュック"), why: "重い水筒が外側にあります。手順 2 は、重い物を背中の近くに置くように言っています。" },
          { ...ryukku("clothes", "bottle", "raincoat", "sleeping bag", "上が服、中の段は背中側が水筒で外側がレインコート、下が寝袋のリュック"), why: "レインコートと服が入れかわっています。急に要る物は、いちばん上です。" },
          { ...ryukku("sleeping bag", "bottle", "clothes", "raincoat", "上が寝袋、中の段は背中側が水筒で外側が服、下がレインコートのリュック"), why: "寝袋とレインコートの上下が逆です。寝袋は寝る時まで使わないので、いちばん下に入れます。" },
          { ...ryukku("raincoat", "bottle", "clothes", "sleeping bag", "上がレインコート、中の段は背中側が水筒で外側が服、下が寝袋のリュック"), ok: true, why: "下に寝袋、中の段の背中側に重い水筒、その外側に服、上にレインコートです。3 つの手順の全部に合います。" } ] } ] },

    { id: "b", no: "第 2 問", title: "立って使う机の 1 か月", pt: 12, min: 8,
      lead: [
        "Your class is considering introducing something new next year. To get ideas, you are reading a report in the student newspaper of another high school.",
        "**Standing Up to Learn**",
        "Last month, tall desks were introduced at the back of four classrooms at Harbor High School. Students there are now free to leave their chairs at any time and continue working while standing. The suggestion came from the school nurse, who believes that increasing daily movement is the easiest way for busy students to stay healthy.",
        "At the end of the month, we interviewed the 120 students in these classrooms about their experiences. Sixty-five percent had used a tall desk at least once a week. More than half of these users reported feeling less sleepy in the afternoon. In contrast, only about one in five of them said that their notes had improved. The most common complaint was tired feet. In fact, few users remained standing for an entire lesson; most of them returned to their chairs after approximately twenty minutes. The school will purchase ten additional desks this spring, and the nurse is planning to put soft mats on the floor.",
        "**Comments from students**",
        "**Dana (first year)**: I was worried that everyone would look at me, so I stayed in my chair throughout the first week. Then a friend and I tried a tall desk together, and nobody seemed to notice. I don't need one constantly, but now I move to the back whenever I feel my eyes closing.",
        "**Luis (third year)**: I enjoy working on my feet, but I'm not particularly tall, and I can't see the board from there. Couldn't we have several desks along the windows? Some teachers complain that the desks encourage conversation rather than learning, but I have never noticed that in my class." ],
      qs: [
        { type: "choice", q: "One **opinion** of the school nurse is that ＿＿.", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "tall desks were placed in four different classrooms", why: "本当のことですが、起きた事実で、養護教諭の考えではありません。意見には believes のような目印が付きます。" },
          { t: "students can protect their health simply by becoming more active", ok: true, why: "who believes that increasing daily movement is the easiest way for busy students to stay healthy の言いかえです。believes があるので、養護教諭の意見だとわかります。" },
          { t: "busy students should get additional sleep at night", soto: 1, why: "busy students は出てきますが、夜の睡眠についての助言は書かれていません。眠気は、調査の結果の話です。" },
          { t: "soft mats would help students remain standing for an entire lesson", soto: 1, why: "マットを敷く計画はありますが、授業の間ずっと立っていられるようになる、とは書かれていません。" } ] },
        { type: "choice", q: "What does the report say about students who used the tall desks?", pt: 3, unit: "hikaku", to: 2, opts: [
          { t: "Most of them remained standing throughout entire lessons.", soto: 1, why: "few users remained standing for an entire lesson と逆です。たいていは 20 分ほどで、いすに戻りました。" },
          { t: "Their most frequent complaint was about taking notes.", soto: 1, why: "いちばん多い不満は tired feet です。ノートの話は、よくなったと答えた割合です。" },
          { t: "Only about one in five of them used the desks every week.", soto: 1, why: "one in five は、ノートがよくなったと答えた人の割合です。週に 1 度以上使った人は、120 人の 65 % です。" },
          { t: "More of them noticed a difference in their sleepiness than in their notes.", ok: true, why: "眠気が減ったのは使った人の半分より多く、ノートがよくなったのは 5 人に 1 人ほどです。どちらも同じ「使った人」の中の割合なので、そのまま比べられます。" } ] },
        { type: "choice", q: "Why did Dana not use a tall desk at first?", pt: 3, unit: "tango2", to: 7, opts: [
          { t: "Dana did not want to attract attention.", ok: true, why: "I was worried that everyone would look at me の言いかえです。attract attention は「人の目を引く」です。" },
          { t: "Dana's friend was unwilling to move to the back.", soto: 1, why: "友人とは、いっしょに試しています。これは、使い始めたきっかけの話です。" },
          { t: "Dana did not feel sleepy during the first week.", soto: 1, why: "眠いときに後ろへ行くのは、使い始めてからの話です。最初の週の眠気については書かれていません。" },
          { t: "Dana's eyes were too tired to read at the back.", why: "my eyes closing は、眠くなることです。目の疲れで読めないという話ではありません。" } ] },
        { type: "choice", q: "Which statement would Luis probably agree with?", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "The desks encourage students to chat during lessons.", why: "おしゃべりの話は Some teachers complain … で、先生たちの声です。Luis は、自分の組では見たことがないと答えています。" },
          { t: "Working at a tall desk is physically exhausting.", why: "I enjoy working on my feet とあります。疲れるという不満は、調査に出てきた声です。" },
          { t: "The desks would be more convenient in a different part of the classroom.", ok: true, why: "後ろからは黒板が見えないので、窓ぎわにも置けないかと言っています。Couldn't we …? は提案の形です。" },
          { t: "The desks should be reserved for taller students.", soto: 1, why: "I'm not particularly tall は、後ろから黒板が見えないわけです。背の低い人にも使える場所に置いてほしい、という話です。" } ] } ] },

    { id: "c", no: "第 3 問", title: "ひものもう一方の端", pt: 9, min: 7,
      lead: [
        "Your English club is collecting stories about sports. You are reading a story written by a high school student, Kai.",
        "**The Other End of the Rope**",
        "“It's only three kilometers,” my uncle said. He was looking for someone to run with Mr. Oda in the town race, because his own knee was injured. Mr. Oda is blind, so when he runs, he holds one end of a short rope, and a guide beside him holds the other. I wanted to refuse. I had left the school track team the previous spring, embarrassed about always finishing last. But my uncle had already asked everyone else he knew, and the race was only a month away.",
        "At our first practice, I discovered that my legs were not the problem. “You're very quiet,” said Mr. Oda, after we had nearly fallen together. I had noticed the step in the road, but I hadn't said a word about it. That night, I tied a towel over my eyes and asked my sister to lead me around the house. By the time I had hit the kitchen table twice, I understood how much a voice could do.",
        "From the next day, I talked constantly. “Small hill. Left turn. A dog, but it's asleep.” Soon I was describing the shape of the clouds and the bright blue roof of the bakery, too. “I've been running along this street for ten years,” he laughed, “and today I'm seeing it for the first time.”",
        "On the day of the race, we were passed by children, grandparents, and a man in a penguin costume. I didn't count them. I was too busy searching for interesting things to tell Mr. Oda. When we finally crossed the finish line, somebody shouted cheerfully, “You're last!” “Are we?” said Mr. Oda. “My guide forgot to mention it.” I laughed so hard that I had to sit down.",
        "The following Monday, I returned to the track team. My times are still nothing to talk about. When I run now, however, I have plenty of other things to talk about." ],
      qs: [
        { type: "choice", q: "Kai became Mr. Oda's guide because ＿＿.", pt: 3, unit: "setsuzoku", to: 2, opts: [
          { t: "Kai's uncle had nobody else to ask", ok: true, why: "断りたかったのですが、おじはもう知り合い全員に頼んでいて（had already asked everyone else he knew）、大会も近いので引き受けました。" },
          { t: "Kai wanted to return to the track team", soto: 1, why: "部は春にやめています。戻るのは大会の後で、この時の目的ではありません。" },
          { t: "Mr. Oda requested a talkative guide", soto: 1, why: "話すことの大切さは、最初の練習の後で Kai が気づいたことです。Mr. Oda が案内役の条件を出した話はありません。" },
          { t: "Mr. Oda had injured his knee", soto: 1, why: "ひざを痛めているのは、おじです（his own knee）。人が入れかわっています。" } ] },
        { type: "digits", q: "Four of the five events happened in the story. Put them in the order in which they **happened**.\n[ア] → [イ] → [ウ] → [エ]", pt: 3, unit: "jisei", to: 7, ans: { ア: 4, イ: 2, ウ: 3, エ: 1 },
          sets: [{ for: ["ア", "イ", "ウ", "エ"], opts: ["Kai led a family member around.", "Kai described things along the street.", "Kai failed to warn Mr. Oda.", "Kai walked without seeing anything.", "Kai gave up a school activity."] }],
          traps: [["ア", 2, "部をやめたことは、had left と過去完了で書かれています。最初の練習より前の、春の出来事です。"], ["ア", 0, "asked my sister to lead me です。手を引かれたのが Kai なので、この文は人が逆で、余りになります。"], ["イ", 0, "asked my sister to lead me です。手を引かれたのが Kai なので、この文は人が逆で、余りになります。"], ["ウ", 0, "asked my sister to lead me です。手を引かれたのが Kai なので、この文は人が逆で、余りになります。"], ["エ", 0, "asked my sister to lead me です。手を引かれたのが Kai なので、この文は人が逆で、余りになります。"], ["イ", 3, "目かくしは That night のことです。その日の練習で、段差のことを言わずに転びかけたのが先です。"], ["エ", 4, "部をやめた話は 1 段落目の途中に出ますが、had left とあり、いちばん前の出来事です。"]],
          after: "4 → 2 → 3 → 1 です。春に部をやめ、最初の練習で段差を知らせず、その夜にタオルで目をかくして歩き、次の日から道の様子を話しました。語られる順では、部をやめた話が、おじの頼みの後に出てきます。had left が「それより前」の印です。" },
        { type: "choice", q: "At the end of the story, Kai ＿＿.", pt: 3, unit: "yomi2", to: 8, opts: [
          { t: "has become a faster runner", soto: 1, why: "My times are still nothing to talk about とあります。記録は、今も自慢できるものではありません。" },
          { t: "is still embarrassed about being slow", soto: 1, why: "抜かれた数を数えず、最後だと言われて大笑いしています。最下位を気にしていたのは、春のことです。" },
          { t: "has chosen guiding instead of the track team", soto: 1, why: "I returned to the track team とあり、部に戻っています。" },
          { t: "has discovered that there is more to running than winning", ok: true, why: "いつも最後なのが恥ずかしくて部をやめた Kai が、記録は変わらないまま部に戻りました。走りながら話せることが増えたという結びの文から、順位のほかの楽しみを見つけたとわかります。" } ] } ] },

    { id: "d", no: "第 4 問", title: "声に出して読む作文の下書き", pt: 12, min: 8,
      lead: [
        "In your English class, you are writing an essay recommending a habit to other students. You are now using your teacher's comments to improve your first draft.",
        "**Reading Aloud Is Not Just for Children**",
        "When I was small, my father read to me every night. Then I learned to read independently, and our house became quiet. Most people stop reading aloud at about that age, but I believe that this is a mistake. High school students should read something aloud for several minutes every day. I have three reasons.",
        "First, reading aloud strengthens our memory. In several experiments, people remembered words read aloud better than words read silently. When we read aloud, we use not only our eyes but also our mouths and ears. **(1)** ＿＿ I divided twenty unfamiliar English words into two groups. I read one group aloud and the other silently. The following day, I remembered nine words from the first group and only five from the second.",
        "Second, reading aloud improves our own writing. Our eyes are kind to our mistakes. They jump over missing words and fail to notice sentences that are too long. **(2)** ＿＿ Last week, I read an email to my host family aloud before sending it. I ran out of breath in the middle of one sentence, so I divided it into two.",
        "Third, reading aloud brings people together. My grandmother has difficulty reading small letters. On Sundays, I read her an interesting newspaper article after dinner. She asks questions, my brother joins us, and the discussion often continues for an hour. **(3)** __My grandmother once worked for a newspaper company.__",
        "In conclusion, reading aloud is not something to leave behind with our picture books. **(4)** __It improves our memory.__ Choose one page tonight, close the door if you feel shy, and let your voice do some of the reading.",
        "**Your teacher's comments**",
        "(1) This example starts suddenly. Add an expression to introduce it.",
        "(2) There is a gap between your general statement and your example. Add a sentence.",
        "(3) This information is unrelated to your point. Replace it with a sentence that concludes the paragraph.",
        "(4) This mentions only part of your argument. Rewrite the sentence.",
        "**Overall comment**: I enjoyed your draft, and yes, I read it aloud! Small improvements will make your three reasons easier to follow." ],
      qs: [
        { type: "choice", q: "Based on comment (1), which is the best expression to add?", pt: 3, unit: "kaku2", to: 4, opts: [
          { t: "After I had completed the test,", why: "まだ何のテストも出てきていません。しかも、語を 2 組に分けたのは、覚える前にしたことです。" },
          { t: "Because my memory was getting worse,", why: "記憶が悪くなった話は、下書きのどこにもありません。前の研究の話ともつながりません。" },
          { t: "Even though the experiments were unreliable,", why: "結果は研究と同じ向き（9 語と 5 語）です。研究があてにならないという話にすると、理由 1 が崩れます。" },
          { t: "To see whether this was true for me,", ok: true, why: "前の文までは一般の研究の話、後ろは自分で試した話です。「自分にも当てはまるかを確かめるために」とあると、試したわけがわかります。" } ] },
        { type: "choice", q: "Based on comment (2), which is the best sentence to add?", pt: 3, unit: "yomi2", to: 3, opts: [
          { t: "Our voices, however, stop where something is wrong.", ok: true, why: "前は「目はまちがいを飛ばす」、後ろは「声に出したら、長すぎる文で息が切れた」です。目と声を比べる文が間に入ると、例が意見を支えます。" },
          { t: "Emails, however, are generally easier to write than letters.", why: "メールは、例として出てきただけです。メールと手紙の書きやすさは、この段落の話題ではありません。" },
          { t: "In addition, professional writers often use long sentences.", why: "下書きは、長すぎる文を直すものとして書いています。プロも長い文を使うと言うと、向きが逆になります。" },
          { t: "As a result, our eyes become tired when we read at night.", why: "目の疲れは話題がちがいます。まちがいを見つけるという段落の内容からも、後ろの例からもそれます。" } ] },
        { type: "choice", q: "Based on comment (3), which is the best replacement for (3)?", pt: 3, unit: "kaku2", to: 2, opts: [
          { t: "Older people should have their eyes examined regularly.", why: "小さい字が読みにくいことは、読んで聞かせるわけです。目の検査をすすめる段落ではありません。" },
          { t: "This is why I prefer reading the newspaper alone.", why: "1 人で読むのでは、人をつなぐという段落の主張と逆になります。" },
          { t: "A story shared in this way becomes the beginning of a conversation.", ok: true, why: "段落のはじめの「人と人をつなぐ」に戻る文です。this way は、読んで聞かせたら話が続いた、という例を受けています。" },
          { t: "Asking questions is the best way to remember information.", why: "覚えることは、1 つ目の理由です。ここは 3 つ目の段落なので、まとめになりません。" } ] },
        { type: "choice", q: "Based on comment (4), which is the best replacement for (4)?", pt: 3, unit: "kaku2", to: 0, opts: [
          { t: "It helps us memorize new words and perform well on tests.", why: "1 つ目の理由だけです。もとの文と同じで、書くことと人とのつながりが入っていません。" },
          { t: "It strengthens our memory, our writing, and our relationships.", ok: true, why: "覚える力（memory）、文章（writing）、人とのつながり（relationships）の 3 つがそろい、作文の全体に合います。" },
          { t: "It provides good exercise for our eyes, ears, and mouths.", why: "3 つ並んでいますが、1 つ目の理由の段落に出てきた体の部分です。3 つの理由ではありません。" },
          { t: "It helps us write emails that our host families will appreciate.", why: "2 つ目の理由の例だけを取り上げています。覚えることが抜けています。" } ] } ] },

    { id: "e", no: "第 5 問", title: "演劇部の合宿の宿", pt: 16, min: 12,
      lead: [
        "You are the leader of the drama club at your high school. You are choosing a place to stay for the club's summer camp. You are reading an email from your teacher, a web page, and a reply from one of the places.",
        "**Email from Ms. Hayashi**",
        "Hello,\nThank you for organizing our summer camp. The dates have been decided: August 5 to 7. Twenty-two students and two teachers will participate.",
        "This year, we will use the camp to complete the stage scenery for the cultural festival, so we need a room where painting is permitted. Also, do you remember last summer? We had to stop at five every day because the neighbors complained about the noise, and everyone was disappointed. This year, I would like to continue practicing after dinner.",
        "Our maximum budget is 6,000 yen a night for each person, including dinner and breakfast. Two of our members are allergic to eggs, so please ask about that, too.",
        "Please recommend a place that satisfies all of these conditions. I will make the reservation myself after receiving your recommendation.\nK. Hayashi",
        "**Web page: Group Stays in the Aoba Hills** (All prices are for one person.)",
        "**Birch House**　For up to 40 guests. Our spacious hall has recently been given a beautiful new carpet, so paint and glue are strictly prohibited. The hall is available until 10 p.m. 5,500 yen a night with two meals.",
        "**Old School Lodge**　For up to 30 guests. This wooden building was an elementary school until 2010. The gym is open until 9 p.m., and the art room still has colorful paint all over its floor. Feel free to add more! 5,800 yen a night with two meals.",
        "**Riverside Inn**　For up to 28 guests. Our outdoor stage beside the water is perfect for music, drama, and painting. To keep the evenings peaceful for everyone, practice is not permitted anywhere after 5 p.m. 4,900 yen a night with two meals.",
        "**Hilltop Cabins**　For up to 60 guests. There are two practice halls that never close and a workshop for constructing and painting things. 3,500 yen a night without meals. Most groups prepare their own, but dinner and breakfast can be ordered for an additional 2,800 yen a day.",
        "**Notes for all groups**: Groups of fifteen or more can use our free bus service from Aoba Station. Before departure, please clean the rooms that you have used.",
        "**Email from Old School Lodge**",
        "Dear drama club leader,\nThank you for your message. Our rooms are available from August 5 to 7, and we will hold them for you until this Saturday. Before then, please have your teacher call us. Unfortunately, we cannot accept reservations directly from students.",
        "Our cook will gladly prepare every meal without eggs for the two members. We only need to know their names. Could you send them to us by the end of July?",
        "One detail is different from the information on the web page. New lighting will be installed in the gym this summer, so it will close at 5 p.m. during your stay. In the evening, you can use the music room on the second floor instead. It is considerably smaller, but the walls are extremely thick, so you will not disturb anybody even just before nine, when it closes. Painting in the art room is possible at any time before dinner. We have plenty of old sheets to protect the furniture, so you don't need to bring any.",
        "Your group is large enough to use our bus, which meets every train arriving before noon. You will enjoy the magnificent views along the way.\nWe look forward to welcoming you in August.\nTomas Berg" ],
      qs: [
        { type: "choice", q: "What does Ms. Hayashi want to change from last year's camp?", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "The number of teachers participating", soto: 1, why: "今年は先生が 2 人とありますが、去年の人数は書かれていません。" },
          { t: "The hours available for practice", ok: true, why: "去年は、近所から音の苦情があって 5 時に終わり、みんながっかりしたとあります。今年は夕食の後も続けたい、と書いています。" },
          { t: "The season of the camp", soto: 1, why: "last summer とあり、去年も夏です。8 月 5 日から 7 日は、決まった日取りを伝えているだけです。" },
          { t: "The method of choosing a play", soto: 1, why: "文化祭のために仕上げるのは、舞台の背景です。劇の選び方の話はありません。" } ] },
        { type: "choice", q: "Which **two** statements are true of **all four** places on the web page?\n(1) Your entire group can stay there.\n(2) Painting is permitted.\n(3) Practice is possible after dinner.\n(4) Transportation from the station is free.", pt: 3, unit: "setsuzoku", to: 6, opts: [
          { t: "(1) and (2)", soto: 1, why: "(1) は合っています。(2) は、Birch House が新しいじゅうたんのために絵の具を断っているので、4 つ全部には当てはまりません。" },
          { t: "(1) and (3)", soto: 1, why: "(1) は合っています。(3) は、Riverside Inn では午後 5 時より後に練習できないので外れます。" },
          { t: "(1) and (4)", ok: true, why: "24 人は、いちばん小さい Riverside Inn（28 人まで）にも入れます。無料のバスは Notes for all groups にあり、15 人以上なら、どの宿でも使えます。" },
          { t: "(2) and (3)", soto: 1, why: "(2) は Birch House、(3) は Riverside Inn に当てはまりません。" },
          { t: "(2) and (4)", soto: 1, why: "(4) は合っています。(2) は、Birch House に当てはまりません。" },
          { t: "(3) and (4)", soto: 1, why: "(4) は合っています。(3) は、Riverside Inn に当てはまりません。" } ] },
        { type: "choice", q: "Why is Hilltop Cabins **not** suitable for your club?", pt: 3, unit: "yomi2", to: 7, opts: [
          { t: "Guests always have to cook for themselves.", soto: 1, why: "自分で作る団体が多いだけで、dinner and breakfast can be ordered とあります。always が合いません。" },
          { t: "Its halls close early in the evening.", soto: 1, why: "two practice halls that never close とあり、一晩中使えます。" },
          { t: "It has no space for painting.", soto: 1, why: "a workshop for constructing and painting things（物を作ったり塗ったりする部屋）があります。" },
          { t: "It exceeds the club's budget.", ok: true, why: "3,500 円に、夕食と朝食の 2,800 円を足すと 6,300 円です。先生のメールの、食事こみで 6,000 円までという条件を超えます。" } ] },
        { type: "choice", q: "You are planning the first day at Old School Lodge. Choose the best combination.\n2:00 p.m.: Paint the stage scenery in the [ア].\n7:00 p.m.: Practice the play in the [イ].", pt: 3, unit: "yomi2", to: 4, cols: ["ア", "イ"], opts: [
          { t: ["art room", "gym"], soto: 1 },
          { t: ["art room", "music room"], ok: true, why: "絵の具は、床に色が付いている art room です。体育館は、明かりの工事で 5 時に閉まります。返信の In the evening, you can use the music room … instead から、夜は music room です。" },
          { t: ["gym", "art room"], soto: 1 },
          { t: ["gym", "music room"], soto: 1 },
          { t: ["music room", "gym"], soto: 1 },
          { t: ["music room", "art room"], soto: 1 } ],
          traps: [["ア", "gym", "ウェブのページで、色を付けてよいと言っているのは art room です。体育館で塗ってよいとは書かれていません。"], ["ア", "music room", "music room は、夜の練習の場所として出てきます。絵の具の話は art room だけです。"], ["イ", "gym", "ウェブのページでは 9 時までですが、返信に it will close at 5 p.m. during your stay とあります。新しいほうの知らせに従います。"], ["イ", "art room", "art room は、夕食の前に絵の具を使う所です。夜の練習に返信がすすめているのは、壁の厚い music room です。"]] },
        { type: "multi", q: "What does Mr. Berg ask your group to do before the camp? (Choose two.)", pt: 4, unit: "tango2", to: 8, opts: [
          { t: "Bring sheets to protect the furniture", why: "you don't need to bring any とあります。宿にたくさんあります。" },
          { t: "Tell him which members need special meals", ok: true, why: "卵を食べられない 2 人の名前を、7 月の終わりまでに送ってほしいと書いています。" },
          { t: "Send payment for the bus service", soto: 1, why: "バスは無料です。返信にも、乗れると書いてあるだけです。" },
          { t: "Help install the gym lighting", soto: 1, why: "明かりを替えるのは、宿の工事です。手伝いは頼まれていません。" },
          { t: "Ask Ms. Hayashi to contact the lodge", ok: true, why: "please have your teacher call us です。生徒からは予約を受けられないので、先生の電話が要ります。" },
          { t: "Reserve rooms yourself by Saturday", why: "土曜日までは合っていますが、we cannot accept reservations directly from students とあります。予約するのは先生です。" } ] } ] },

    { id: "f", no: "第 6 問", title: "温かいじゃがいも", pt: 12, min: 12,
      lead: [
        "Your group is going to produce a short video based on an English story. You are reading the story and completing a planning sheet for the video.",
        "**The Warm Potato**",
        "“He never says hello,” complained my daughter Ella, dropping her wet boots by the door. She meant the elderly man who had moved into the house across the street. “I said good morning to him three times this week. He just looked at the ground.” Outside, the first snow of the winter was coming down. I watched it for a moment, and suddenly I was fourteen again.",
        "＊　＊　＊",
        "In the village where I grew up, every young person had one responsibility in winter: clearing the snow from the steps of a neighbor who needed assistance. The year I turned fourteen, I was given Ms. Voss's house, and my classmates felt sorry for me. Ms. Voss lived alone near the church, and she had not spoken to anyone for years. Nobody could explain why.",
        "On the first morning, I cleared all twelve steps before school. When I looked up, I noticed her face at the window. I waved. She didn't wave back, and the curtain closed. “Not even a thank-you,” I thought. The next morning, something wrapped in newspaper was waiting for me on the lowest step. It was a potato, hot from the oven. Did she imagine that I was working for a potato? I was so offended that I almost threw it away. But my fingers were painful from the cold, so I pushed it deep into my jacket pocket and held it there. It remained warm all the way to school.",
        "After that, a potato appeared every morning, although I never actually saw her put it there. Eventually, I began to leave little presents on the step, too: usually a pinecone, but once an orange, and once a drawing of her house with smoke rising from the chimney. They had always disappeared by the following day, but no response ever came, except for another potato. We continued this strange exchange for several weeks, like two people playing chess by mail.",
        "One dark morning in February, the lowest step was empty. I told myself that she was still asleep. I cleared the snow and walked as far as the church, and there I stopped. My hands were cold. For weeks, on that road, my hands had never been cold. I ran back and knocked repeatedly, and when nobody answered, I pushed the door open. She was lying on the kitchen floor beside the oven. She had fallen during the night and was unable to get up. I covered her with my jacket and ran for the doctor.",
        "It was the doctor who explained everything. Ten years before, a serious illness had taken most of Ms. Voss's words away. She understood everything that people said, but whenever she tried to answer, the wrong words came out. Some of the villagers had laughed at her mistakes, and in the end, she had stopped trying altogether. “People think that she is cold,” he said. “She is only afraid.”",
        "When I visited her the following week, she was sitting in her chair by the oven. My drawing was hanging on the wall above it, and seven pinecones were arranged in a line on the shelf. I didn't know what to say, so I didn't say anything. She pushed a plate across the table. We each ate a potato with salt, and we watched the snow cover the steps that I would clear in the morning. I have had thousands of conversations since then, and I remember few of them so clearly.",
        "＊　＊　＊",
        "“So what should I do?” asked Ella, when I had finished. “Should I stop saying good morning?”",
        "“No, keep saying it,” I answered. “Just don't decide too quickly what his silence means.”",
        "The next day, she got up earlier than I did. From the window, I noticed her in front of the elderly man's house, clearing the path to his entrance with our enormous red shovel. His curtain moved slightly, but nobody came out. Ella looked at the window for a while, and then she continued working. I went into the kitchen to see if we had any potatoes.",
        "**Planning Sheet**",
        "**The storyteller**: a parent who grew up in a small village",
        "**What the storyteller learned about Ms. Voss**: She ＿**(A)**＿.",
        "**Scenes from the past (in the order in which things happened)**: ＿**(B)**＿",
        "**An important line for the video**: “My hands were cold.” (At this moment, the storyteller realized that ＿**(C)**＿.)",
        "**The message of our video**: ＿**(D)**＿" ],
      qs: [
        { type: "multi", q: "Choose the best options for **(A)**. (Choose two.)", pt: 3, unit: "tango2", to: 7, opts: [
          { t: "had kept the presents from the storyteller", ok: true, why: "絵は壁に、松ぼっくりは棚に並んでいました。贈った物が次の日に消えていたのは、しまっておいたからです。" },
          { t: "had lost her hearing because of a serious illness", why: "病気で失ったのは、言葉を話す力です。She understood everything that people said とあり、耳は聞こえています。" },
          { t: "could follow what the people around her said", ok: true, why: "She understood everything that people said の言いかえです。この follow は「話についていく、わかる」です。" },
          { t: "had been laughed at by the village doctor", why: "笑ったのは Some of the villagers（村の人の何人か）です。医者は、わけを教えてくれた人です。" },
          { t: "wanted the steps to be cleared more carefully", soto: 1, why: "雪かきへの不満は書かれていません。毎朝のじゃがいもは、不満とは反対の気持ちの印です。" } ] },
        { type: "digits", q: "Choose **four** of the five events for **(B)** and arrange them in the order in which they **happened**.\n[ア] → [イ] → [ウ] → [エ]", pt: 3, unit: "jisei", to: 7, ans: { ア: 1, イ: 4, ウ: 3, エ: 0 },
          sets: [{ for: ["ア", "イ", "ウ", "エ"], opts: ["The storyteller discovered a picture on Ms. Voss's wall.", "Some villagers made fun of the way Ms. Voss spoke.", "Ms. Voss explained her silence to the storyteller.", "The storyteller turned back on the way to school.", "The storyteller was annoyed by something on the steps."] }],
          traps: [["ア", 4, "じゃがいもの話が先に語られますが、村の人に笑われたことは、もっと前の出来事です（had laughed）。起きた順では、こちらが先です。"], ["ア", 2, "わけを話したのは医者です（It was the doctor who explained everything）。Ms. Voss は話していないので、この文は余りです。"], ["イ", 2, "わけを話したのは医者です（It was the doctor who explained everything）。Ms. Voss は話していないので、この文は余りです。"], ["ウ", 2, "わけを話したのは医者です（It was the doctor who explained everything）。Ms. Voss は話していないので、この文は余りです。"], ["エ", 2, "わけを話したのは医者です（It was the doctor who explained everything）。Ms. Voss は話していないので、この文は余りです。"], ["イ", 1, "笑われたことは過去完了で書かれています。語り手が雪かきを始めるより前です。"], ["ウ", 1, "笑われたことは過去完了で書かれています。語り手が雪かきを始めるより前です。"], ["エ", 1, "語られるのは後のほうですが、had laughed とあり、起きたのはいちばん前です。"]],
          after: "1 → 4 → 3 → 0 です。病気になった Ms. Voss が笑われたのが、いちばん前です。語り手は 14 歳の冬に、段の上のじゃがいもを見て腹を立て、2 月の朝に教会の所から引き返し、次の週に、壁の自分の絵を見ました。" },
        { type: "choice", q: "Choose the best option for **(C)**.", pt: 3, unit: "yomi2", to: 3, opts: [
          { t: "that morning was the coldest of the entire winter", why: "手が冷たいのは、いつものじゃがいもがなかったからです。その朝がいちばん寒かったとは書かれていません。" },
          { t: "something might be wrong at Ms. Voss's house", ok: true, why: "いつも手が温かかったのは、毎朝のじゃがいものおかげです。それがないことの意味に気づき、すぐに走って戻りました。" },
          { t: "it was time to stop working for Ms. Voss", soto: 1, why: "その後も the steps that I would clear in the morning とあり、雪かきを続けています。" },
          { t: "Ms. Voss had disliked the presents on the step", why: "手が冷たいことは、じゃがいもがないことを知らせています。贈り物が気に入られたかどうかとは、つながりません。" } ] },
        { type: "choice", q: "Choose the best option for **(D)**.", pt: 3, unit: "yomi2", to: 6, opts: [
          { t: "Good neighbors should make time for conversation every day.", why: "語り手と Ms. Voss は、言葉を交わしていません。いちばん覚えているのも、だまって食べた時間です。" },
          { t: "We should help others without revealing who we are.", why: "Ms. Voss は語り手の姿を窓から見ています。名を隠す話ではありません。" },
          { t: "Children often understand elderly people better than adults do.", why: "語り手も Ella も、はじめは相手のだまっているわけがわかりませんでした。子どものほうがわかるという話ではありません。" },
          { t: "People who appear unfriendly may be expressing their kindness quietly.", ok: true, why: "冷たく見えた Ms. Voss は、毎朝じゃがいもを置いていました。Just don't decide too quickly what his silence means という娘への言葉も、同じ考えです。" } ] } ] },

    { id: "g", no: "第 7 問", title: "紙が黄色くなるわけ", pt: 16, min: 13,
      lead: [
        "You are going to give a presentation in your science class about how everyday materials change over time. You have found the following article, and you are preparing slides.",
        "**Why Does Old Paper Turn Yellow?**",
        "Leave today's newspaper beside a sunny window for a week, and it will begin to resemble something from your grandparents' closet. Meanwhile, a page from a book printed five hundred years ago may still be nearly white. You may have noticed something similar on the bookshelves in your own home. How can older paper look younger? The answer depends on the materials that the paper contains and the conditions in which it has been stored.",
        "Most modern paper is produced from wood, which contains two important materials. One is cellulose, which forms long, thin fibers and gives paper its strength. The other is lignin, a natural substance that functions like glue: it holds the fibers together and makes a tree hard enough to stand. When lignin is exposed to light and the oxygen in the air, however, it gradually changes into different substances that appear yellow or brown.",
        "The amount of lignin varies according to the type of paper. To produce paper for newspapers, manufacturers usually just grind wood into extremely small pieces, so most of the lignin remains in the paper. This method is inexpensive and wastes little of the tree, and few readers expect a newspaper to last for years. In contrast, the wood for office paper is cooked with chemicals that remove most of the lignin. You can observe the difference through a simple experiment. Place a coin on a piece of newspaper and another on a sheet of office paper. Leave both in strong sunlight for several days, and then remove the coins.",
        "What about the five-hundred-year-old book? In Europe at that time, paper was usually produced not from wood but from old clothing. The cloth came from plants containing considerably less lignin than trees. In the nineteenth century, however, education spread, the number of readers increased rapidly, and newspapers began to sell in enormous quantities. There was simply not enough old clothing, so paper manufacturers turned to the forests.",
        "Although yellow paper may look weak, color and strength are two completely separate matters. One of the greatest enemies of strength is acid. During the nineteenth century, many manufacturers began adding a new chemical to their paper to prevent ink from spreading on the page. Over the years, this chemical produced acid in the paper, and the acid cut the long fibers into shorter pieces. Some nineteenth-century books break like dry leaves when readers turn the pages, even when their color has hardly changed.",
        "Libraries around the world possess an enormous number of books from that period, and some libraries now treat them with a substance that makes the acid harmless. The treatment cannot join the broken fibers together again, so it must be completed before a book becomes too weak. Fortunately, manufacturers have also learned from this experience. Much of the paper used for books today contains no acid, and it is expected to survive for hundreds of years.",
        "This scientific knowledge is also useful at home. Light, heat, and humid air all cause paper to age more rapidly, so a shelf beside a sunny window is an unsuitable place for your favorite books. A box in a cool, dry closet is a much better choice. Be especially careful with newspaper, because its acid can move into neighboring materials, including photographs. If you want to preserve an article in your photo album, copy it onto high-quality paper and use the copy instead. The original may turn yellow, but your copy should remain clear for much longer.",
        "**Your slides**",
        "**1. A mystery**: Why can older paper look younger?",
        "**2. What is lignin?**　・It ＿**(A)**＿.",
        "**3. Try it yourself**　・The result of the coin test: ＿**(B)**＿",
        "**4. From cloth to wood**　・Paper companies changed their material because ＿**(C)**＿.",
        "**5. Weak paper and how to protect it**　・＿**(D)**＿",
        "**6. Advice for our classmates**　・Keep paper away from light, heat, humid air, and acid." ],
      qs: [
        { type: "choice", q: "Choose the best option for **(A)**.", pt: 3, unit: "tango1", to: 4, opts: [
          { t: "gives trees their hardness but causes paper to change color", ok: true, why: "木を立っていられる硬さにする一方で、光と空気中の酸素に触れると、黄色や茶色の物質に変わります。どちらも 2 段落目にあります。" },
          { t: "keeps paper white by blocking sunlight and oxygen", soto: 1, why: "光と酸素に触れて色が変わるのがリグニンです。防ぐという話は逆です。" },
          { t: "forms the long, thin fibers that strengthen paper", soto: 1, why: "これは cellulose（セルロース）の説明です。2 つの材料が入れかわっています。" },
          { t: "is a type of glue that factories add during paper production", why: "functions like glue は、のりのような働きをするというたとえです。もともと木の中にあり、工場で足すものではありません。" } ] },
        { type: "choice", q: "Which picture is the best for **(B)**? (The colored parts have turned yellow. If there is no change, a broken line shows the position of the coin.)", pt: 3, unit: "yomi2", to: 7, opts: [
          { ...kami("naka", "nashi", "新聞紙は硬貨のあった丸の中だけに色が付いている。オフィス用紙は変わらない"), why: "硬貨の下は、日光が当たらない所です。黄色くなるのは、光の当たった外側です。" },
          { ...kami("nashi", "soto", "新聞紙は変わらない。オフィス用紙は硬貨のあった丸の外側に色が付いている"), why: "2 枚の紙が入れかわっています。リグニンが多く残っているのは、木を砕いただけの新聞紙です。" },
          { ...kami("soto", "nashi", "新聞紙は硬貨のあった丸の外側に色が付いている。オフィス用紙は変わらない"), ok: true, why: "新聞紙にはリグニンの大部分が残っていて、光の当たった所が黄色くなります。硬貨の下は光が当たらず、丸く残ります。オフィス用紙は、リグニンの大部分を薬品で除いてあります。" },
          { ...kami("soto", "soto", "新聞紙もオフィス用紙も、硬貨のあった丸の外側に色が付いている"), why: "オフィス用紙からは、リグニンの大部分が除かれています。You can observe the difference とあるので、2 枚の結果は同じになりません。" } ] },
        { type: "choice", q: "Choose the best option for **(C)**.", pt: 3, unit: "setsuzoku", to: 2, opts: [
          { t: "paper produced from cloth turned yellow too quickly", soto: 1, why: "布の紙はリグニンが少なく、五百年たっても白に近いままのことがあります。" },
          { t: "the supply of cloth could not satisfy the demand for paper", ok: true, why: "読む人と新聞が増えて、紙が多く要るようになりました。not enough old clothing（古着が足りない）なので、森の木に移りました。supply は「供給」、demand は「需要」です。" },
          { t: "people wanted books that would last considerably longer", soto: 1, why: "長くもつことを目ざして木に変えたとは書かれていません。むしろ 19 世紀の紙には、もろくなった本があります。" },
          { t: "the clothing of that period contained too much acid", soto: 1, why: "酸は、19 世紀に工場が加えた薬品から出たものです。布に酸が多いという話はありません。" } ] },
        { type: "multi", q: "Choose the best options for **(D)**. (Choose two.)", pt: 4, unit: "yomi2", to: 4, opts: [
          { t: "Acid entered the paper from the ink of that period.", soto: 1, why: "酸のもとは、インクのにじみを止めるために紙に加えた薬品です。インクから入ったとは書かれていません。" },
          { t: "The treatment repairs the broken fibers in old books.", soto: 1, why: "cannot join the broken fibers together again とあります。切れた繊維は元に戻りません。" },
          { t: "A book can be easily damaged even if it does not look old.", ok: true, why: "even when their color has hardly changed（色はあまり変わっていなくても）、めくると枯れ葉のように割れる本があります。色と強さは別の問題です。" },
          { t: "Books should receive treatment while they are still relatively strong.", ok: true, why: "it must be completed before a book becomes too weak を言いかえています。切れた繊維は元に戻らないので、早いうちに処理します。" },
          { t: "Manufacturers are still unable to produce paper without acid.", soto: 1, why: "Much of the paper used for books today contains no acid とあります。" } ] },
        { type: "choice", q: "After your presentation, four classmates describe how they keep things. Which **two** should change what they are doing?\n**Aki**: I store my grandfather's letters in a box in a cool, dry closet.\n**Ben**: I keep a newspaper article about my team between my photographs.\n**Chie**: I copied a newspaper recipe onto high-quality paper for my cookbook.\n**Dan**: I display my old comic books by the window, where they get the morning sunshine.", pt: 3, unit: "yomi2", to: 6, opts: [
          { t: "Aki and Ben", soto: 1, why: "Ben は合っています。Aki のしまい方は、すすめられている A box in a cool, dry closet と同じです。" },
          { t: "Aki and Chie", soto: 1, why: "2 人とも、最後の段落の助言のとおりにしています。" },
          { t: "Aki and Dan", soto: 1, why: "Dan は合っています。Aki は、涼しく乾いた所の箱に入れているので、変えなくてかまいません。" },
          { t: "Ben and Chie", soto: 1, why: "Ben は合っています。Chie は、よい紙に写したものをしまっているので、助言のとおりです。" },
          { t: "Ben and Dan", ok: true, why: "Ben の新聞は、写真に触れて酸が移ります。Dan の漫画は、日の当たる窓ぎわにあります。どちらも、最後の段落が避けるように言っていることです。" },
          { t: "Chie and Dan", soto: 1, why: "Dan は合っています。Chie は、よい紙に写したものをしまっているので、助言のとおりです。" } ] } ] },

    { id: "h", no: "第 8 問", title: "元日に店を閉めるか", pt: 17, min: 14,
      lead: [
        "In your English class, you are going to write an essay on this question: “Should the stores in our town close on January 1?” You will follow the steps below.",
        "**Step 1: Read five opinions about the question.**",
        "**Marta (works at a supermarket)**: I have two days off every week, so people assume that I have sufficient time for my family. However, my days off are usually Tuesday and Thursday, when my children are at school and my husband is at work. I clean the apartment and watch television alone. On January 1, everyone in my family is at home except me. They enjoy a traditional lunch together and send me photographs of it. I would happily exchange two of my Tuesdays for that one day.",
        "**Mr. Kwon (owns a small restaurant near a temple)**: Visitors arrive at the temple from early in the morning on January 1, and they want something hot. The income from that day supports my business through the quiet weeks of February. If I am exhausted, I can close my restaurant, but I want to make that decision myself. A regulation that works well for a supermarket with two hundred employees may be completely unsuitable for a small restaurant like mine, where I am the owner, the cook, and the cleaner.",
        "**Priya (university student from India)**: On my first New Year's Day in this country, every store in my neighborhood was closed, and I ate crackers for dinner. My neighbors had food in their kitchens and families to share it with. For people who live alone or who have recently moved here, an open store is more than a convenient place to buy things. It is a bright, comfortable space where somebody says hello. That is particularly important on a holiday, when everyone else seems to be celebrating with relatives.",
        "**Dr. Lind (researches working conditions)**: Store owners often worry about the income that they will lose if they close. In many cases, their customers simply visit on a different day. That does not necessarily mean that every business should be closed, however. A community cannot do without its drugstores and gas stations even for a day, and travelers depend on the convenience stores inside stations. We should examine each type of business carefully before introducing a general regulation.",
        "**Goro (truck driver)**: I deliver food to supermarkets, so I work whenever they are open. I used to play soccer regularly with some old classmates. One works at a bakery, and another sells shoes. We all have days off, but never the same ones, and we haven't had a game for three years. A holiday is not simply a day without work. It is an opportunity to say, “See you there,” and know that everyone can come. If the stores closed on January 1, we could finally play together again.",
        "**Step 2: Take a position.**",
        "**Your position**: The stores in our town should close on January 1.",
        "**Step 3: Make an outline, using additional sources.** You have found a newspaper article and the results of a survey. You are going to use them to strengthen your position.",
        "**Introduction**: Explain why people in our community are discussing this question.",
        "**Reason 1**: the opinion shared by two of the five people",
        "**Reason 2**: Closing for one day does not have to damage business. (Use Source A.)",
        "**Reason 3**: Few people really need to go shopping on January 1. (Use Source B.)",
        "**Conclusion**: Encourage stores and customers to prepare together for one peaceful day.",
        "**Source A**",
        "One winter, the forty stores on Lake Street in Elmford agreed to close on January 1 for the first time. Several owners were nervous about losing a day of business. In the middle of December, they displayed posters to inform their customers about the decision. Researchers at a local college then compared their sales with those of the previous year. During the last two days of December, sales increased by approximately a third, and they were slightly higher on January 2, too. Over the entire week, the stores sold only about one percent less than in the previous year. One store, however, had forgotten to display a poster. Its customers found the entrance locked, and many of them went to a neighboring town instead. Its sales for the week decreased by twelve percent. “Customers don't mind waiting for a day,” explained one of the researchers. “They mind being surprised.”",
        "**Source B**",
        { draw: bou, t: "横の棒グラフ。1 月 1 日に店へ行ったわけの割合。新年の売り出しを楽しむため：40 歳未満 42 %、40 歳以上 20 %。時間をつぶすため：30 %、24 %。買い忘れた物があった：16 %、32 %。急に要る物ができた：8 %、16 %。そのほか：4 %、8 %", cap: "Why did you go to a store on January 1? (150 shoppers under 40 and 150 shoppers aged 40 or over chose one answer each.)" },
        "(The town, the people, and the numbers in both sources were invented for this test.)" ],
      qs: [
        { type: "choice", q: "**Step 1** What is Priya's main point?", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "Stores should offer a greater variety of international food for people from other countries.", why: "Priya は留学生ですが、品ぞろえの話はしていません。困ったのは、店が開いていなかったことです。" },
          { t: "People should purchase enough food before the holiday season begins, just as Priya's neighbors did.", why: "クラッカーで済ませた話から思いつきますが、買い置きをすすめてはいません。開いた店の役目を言っています。" },
          { t: "Neighbors should invite people who live alone to share their traditional holiday meals.", why: "近所の人には食べ物と家族があった、と自分と比べているだけです。招いてほしいとは言っていません。" },
          { t: "An open store can support people who have nobody nearby to depend on, especially during holidays.", ok: true, why: "1 人で暮らす人や町に来たばかりの人にとって、店は more than a convenient place to buy things だと言っています。明るくて、あいさつをする人がいる場所です。" } ] },
        { type: "choice", q: "**Step 1** Both Mr. Kwon and Dr. Lind mention that ＿＿.", pt: 3, unit: "yomi2", to: 5, opts: [
          { t: "customers will simply do their shopping on a different day if stores are closed", why: "これは Dr. Lind だけです。Mr. Kwon は、その日に来る寺の客で稼いでいます。" },
          { t: "the same rule may not be appropriate for every type of store", ok: true, why: "Mr. Kwon は「大きいスーパーに合う決まりが、うちには合わないかもしれない」、Dr. Lind は「店の種類ごとに見るべきだ」と言っています。" },
          { t: "business owners should be free to choose their own holidays", why: "自分で決めたいと言うのは Mr. Kwon だけです。Dr. Lind は、町が決まりを作る前にすることを話しています。" },
          { t: "certain stores are necessary for the community every day of the year", why: "薬局やガソリンスタンドの話は、Dr. Lind だけです。Mr. Kwon の店が役に立つのは、寺に来る人たちです。" } ] },
        { type: "digits", q: "**Step 2** Two of the five people, [ア] and [イ], support your position. Both of them believe that [ウ]. Choose the best option for each blank. (Put the two people in the order in which they appear in Step 1.)", pt: 4, unit: "yomi2", to: 5, ans: { ア: 2, イ: 1, ウ: 3 },
          sets: [{ for: ["ア", "イ"], opts: ["Dr. Lind", "Goro", "Marta", "Mr. Kwon", "Priya"] },
            { for: ["ウ"], opts: ["people who work at stores need more holidays than they have at present", "store employees would give up something else in exchange for this holiday", "closing stores would allow people in other occupations to rest, too", "free time becomes more valuable when it can be shared with others"] }],
          traps: [["ア", 1, "Goro は支える 2 人の 1 人ですが、Step 1 では最後に出てきます。先に出てくる人を [ア] に入れます。"], ["ア", 3, "Mr. Kwon は、元日の稼ぎが大事で、休みは自分で決めたいと言っています。"], ["ア", 0, "Dr. Lind は、店の種類ごとに見るべきだと言っていて、閉めることに賛成とは言っていません。"], ["ア", 4, "Priya は、開いている店が要ると言っています。"], ["イ", 0, "Dr. Lind は、店の種類ごとに見るべきだと言っていて、閉めることに賛成とは言っていません。"], ["イ", 3, "Mr. Kwon は、元日の稼ぎが大事で、休みは自分で決めたいと言っています。"], ["イ", 4, "Priya は、開いている店が要ると言っています。"], ["イ", 2, "Marta は合っていますが、Step 1 でいちばん先に出てくるので [ア] です。"], ["ウ", 0, "Marta は週に 2 日休みがあり、Goro の友人にも休みはあります。2 人が言うのは、休みがほかの人とそろわないことです。"], ["ウ", 1, "火曜日を 2 日あげてもよいと言うのは、Marta だけです。Goro は、引きかえにするものの話をしていません。"], ["ウ", 2, "店が閉まれば運転手も休める、という話が読み取れるのは Goro だけです。Marta は自分の家族の話をしています。"]],
          after: "Marta（2）、Goro（1）、3 です。Marta は、家族がそろう元日の 1 日を、1 人で過ごす火曜日の 2 日より大切にしています。Goro は、みんなの休みがそろわず試合ができないと言います。例は家族と友人でちがいますが、「いっしょに過ごせてこそ、休みの値打ちが大きい」という考えが同じです。" },
        { type: "choice", q: "**Step 3** Based on Source A, which is the best sentence to support Reason 2?", pt: 3, unit: "tango2", to: 8, opts: [
          { t: "If stores inform their customers in advance, people shop before or after the holiday, and total sales hardly change.", ok: true, why: "12 月の半ばに知らせた店では、前後の日に売り上げが増え、週の全体では約 1 % 減っただけでした。1 % が hardly change に当たります。" },
          { t: "If stores close on January 1, their sales for the entire week become about a third higher than those of the previous year.", why: "約 3 分の 1 増えたのは、12 月の最後の 2 日です。週の全体では、少し減っています。" },
          { t: "If stores close without displaying posters, their customers are pleasantly surprised and return the following day.", why: "ポスターのなかった店の客は、多くが隣の町へ行きました。売り上げは 12 % 減っています。" },
          { t: "If all the stores on a street close together, most of their customers go shopping in a neighboring town instead.", why: "隣の町へ行ったのは、知らせのなかった 1 軒の客です。通りの店の全体には当てはまらず、理由 2 も支えません。" } ] },
        { type: "choice", q: "**Step 3** Based on Source B, which is the best sentence to support Reason 3?", pt: 4, unit: "yomi2", to: 7, opts: [
          { t: "Approximately a third of the shoppers aged 40 or over went to a store because they suddenly needed something.", why: "32 % は、買い忘れた物があった人です。急に要る物ができた人は 16 % です。" },
          { t: "Shoppers under 40 were more than twice as likely as shoppers aged 40 or over to visit stores for the New Year sales.", why: "42 % と 20 % なので、数は合っています。しかし、売り出しに行く人が若い人に多いという話で、買い物がどうしても要る人の少なさを示していません。" },
          { t: "In both age groups, fewer than one in five shoppers went to a store because they suddenly needed something.", ok: true, why: "8 % と 16 % で、どちらも 5 人に 1 人（20 %）より少なくなっています。元日にどうしても買い物が要る人は少ない、という理由 3 を直に支えます。" },
          { t: "In both age groups, more than half of the shoppers went to a store either for the New Year sales or to pass the time.", why: "40 歳未満は 42＋30 で 72 % ですが、40 歳以上は 20＋24 で 44 % です。both が合いません。" } ] } ] }
  ]
});
}
