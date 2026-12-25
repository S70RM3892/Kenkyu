/* 二次の追加 2 題（和文英訳 1 題、自由英作文 1 題）。日本語の文、問い、設問、英文の例はすべて自作。
   形は waei.js と jiyu.js の先頭の説明と同じ。語法の確かめは review/eigo-tsuika12.md。
   読む順：waei.js、jiyu.js、tsuika4.js（原因 everb）より後、page.js・kaku.js より前に読む */
EIGO.waei.push(
  { id: "k-heiten", title: "最後の日の長い列", topic: "和文英訳", lv: 3, min: 16, syn: ["時制・仮定", "強調・限定", "擬態語・和語", "文末のぼかし", "主語なし"],
    ja: "近所の古い喫茶店が、店を閉めることになった。張り紙が出たとたん、客がどっと押し寄せ、最後の日には、店の前に長い列ができた。この人たちの半分でも、ふだんから通っていたなら、店は閉めずにすんだのではないか。そう思う私も、なくなると聞いて初めて惜しくなった一人で、その戸を開けるのは五年ぶりだった。",
    sv: { q: "3 文目の「店は閉めずにすんだのではないか」を、（主語）（動詞）to close. の形の英文にします。文法も意味も正しい組はどれですか。", opts: [
      { sv: ["the shop", "might not have had"], ok: 1, why: "実際には、店は閉まりました。過去の事実と違うことを想像するので、might not have＋過去分詞にします。have to close（閉めなければならない）の have が、had になっています。the shop might have stayed open と言っても正しい英文です。" },
      { sv: ["the shop", "did not have"], k: "bunpo", c: "etense", why: "did not have to close は「閉めなくてよかった」と、本当にあったこととして言う形です。実際には閉まったので、想像を表す might や would が要ります。" },
      { sv: ["these people", "might not have had"], k: "imi", c: "esubj", why: "「この人たちは、閉めなくてもよかったかもしれない」となり、客が店を閉めたことになります。閉まるのは店です。" },
      { sv: ["these people", "did not have"], k: "imi", c: "esubj", why: "客が店を閉める話になるうえに、「閉めなくてよかった」と、本当にあったこととして言う形です。主語も動詞も直します。" } ] },
    iikae: [
      { q: "「この人たちの半分でも、ふだんから通っていたなら」を、英語にしやすい日本語に言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "全員でなくても、せめて半分の人が、いつも店に来ていたら", ok: 1, why: "「半分でも」は「半分だけでもよいから」です。if even half of these people や if just half of them と書けます。実際には来ていなかったので、過去の事実と違う仮定にします。" },
        { t: "半分の人は、いつも店に来ていたのだから", k: "imi", why: "because half of them came regularly の意味です。「なら」を「だから」と取り、来ていたことが事実になっています。" },
        { t: "全員が、店の開いている日の半分だけでも、来ていたら", k: "imi", why: "「半分」のかかる所が違います。半分なのは人の数で、来る日の数ではありません。" },
        { t: "半分の人が、これからも店に来てくれるなら", k: "imi", why: "先の話になっています。「通っていたなら」は、今までのことをふり返る言い方です。" } ] },
      { q: "「私も、なくなると聞いて初めて惜しくなった一人で」を言いかえます。意味が変わらないのはどれですか。", opts: [
        { t: "私も、なくなると知るまでは、惜しいと思っていなかった", ok: 1, why: "「〜して初めて」は「〜するまでは、そうでなかった」と言いかえられます。only when 〜 や not … until 〜 で書けます。「一人」は、列の人たちと同じだということです。" },
        { t: "私も、なくなると聞く前から、ずっと惜しいと思っていた", k: "imi", why: "「聞いて初めて」が落ちています。聞く前は、惜しいと思っていませんでした。" },
        { t: "なくなると聞いて惜しいと思ったのは、私だけだった", k: "imi", why: "「一人」を「一人だけ」と取っています。「私も」とあるので、ほかの人も同じ気持ちです。" },
        { t: "なくなるという話を、最初に聞いたのは私だった", k: "imi", why: "the first person to hear の意味です。「初めて」は、聞いた順番のことではなく、惜しくなった時のことを言っています。" } ] } ],
    err: { lines: [
      { t: "An old coffee shop in my neighborhood was going to close.", why: "過去のある時に、これから閉めると決まっていたので、was going to です。closed とすると、もう閉まった後の話になります。" },
      { t: "As soon as a notice was put up on the door, customers came pouring in, and on the last day there was a long line in front of the shop.", why: "as soon as で「とたん」、come pouring in で「どっと押し寄せる」を表しています。貼る人は言わなくてよいので、notice を主語にした受け身です。" },
      { t: "If even half of these people had come regularly, the shop might not have had to close.", why: "過去の事実と違う仮定です。if の中は had come、後ろは might not have had to としています。" },
      { t: "But I was no better: I realized how much I would miss it only after heard that it was closing,", bad: 1, k: "bunpo", fix: "after のすぐ後ろに、heard だけは置けません。after I heard と主語を入れるか、after hearing とします。「聞いて」に主語がないので、英文でも主語を落としがちです。", right: "But I was no better: I realized how much I would miss it only after I heard that it was closing," },
      { t: "and it was the first time in five years that I had opened that door.", why: "「五年ぶり」を「五年間で初めて」と考えています。It was the first time that 〜 の後ろは、その時までの経験なので、had opened と過去完了にするのがふつうです。" } ] },
    models: [
      ["英訳例 1", "An old coffee shop in my neighborhood was going to close. As soon as a notice was put up on the door, customers came pouring in, and on the last day there was a long line in front of the shop. If even half of these people had come regularly, the shop might not have had to close. But I was no better. I realized how much I would miss it only when I heard that it was closing, and it was the first time in five years that I had opened that door."],
      ["英訳例 2", "An old café near my house was closing down. The moment the news was posted on the door, crowds of people rushed there, and on its last day a long line formed outside. Would the café have had to close if just half of them had been regular customers? I was in no position to say so, though. Like them, I had not felt sad about losing it until I heard that it would soon be gone, and I had not set foot in it for five years."]],
    parts: [
      ["店を閉めることになった", "その時には、まだ閉まっていない。was going to close、was closing down、had decided to close など。closed と書くと、もう閉まったことになり、後の「最後の日」とつながらない", "etense", "bunpo"],
      ["張り紙が出たとたん", "as soon as、the moment など。張り紙は a notice。paper だけでは、閉店の知らせだと伝わらない。when the shop announced the news のように、知らせたと考えてもよい", "harigami", "imi"],
      ["客がどっと押し寄せ", "「一度に大勢来た」。customers came pouring in、crowds of people rushed there など。many customers came at once でもよい。there の前に to は付けない", "dotto", "goho"],
      ["店の前に長い列ができた", "there was a long line、a long line formed、people stood in a long line など。イギリス英語では queue。「できた」につられて a long line was made としない", "retsu", "goho"],
      ["この人たちの半分でも、ふだんから通っていたなら", "過去の事実と違う仮定。if even half of these people had come regularly、if just half of them had been regular customers など。if の中を would have come としない", "karini", "bunpo"],
      ["店は閉めずにすんだのではないか", "the shop might not have had to close、it might have stayed open、perhaps it could have survived など。文を I wonder if 〜 で始めてもよい。did not have to close は、本当に閉めずにすんだ意味になる", "sunda", "bunpo"],
      ["なくなると聞いて初めて惜しくなった一人で", "only when I heard 〜、not … until I heard 〜 など。「惜しい」は、なくなるとさびしいと考え、would miss it や felt sad about losing it とする。「一人」は、I, too や like them で出せる", "hajimete", "imi"],
      ["その戸を開けるのは五年ぶりだった", "「五年間で初めて」か「五年間、開けていなかった」と考える。it was the first time in five years that I had opened 〜、I had not been there for five years など（that I opened 〜 も使われる）。since five years とはしない。after five years だけでは、何から五年かが伝わりにくい", "gonenburi", "goho"] ] }
);

EIGO.jiyu.push(
  { id: "k-henji", title: "おばあさんとの土曜日", topic: "条件に合わせて提案する", lv: 2, min: 20,
    task: "留学生の友だち Lena からのメッセージに、80〜100 語の英語で返事を書きましょう。案を 1 つ選び、その案が Lena とおばあさんに合う理由と、困る点をどう解決するかの、両方を書くこと。どの案を選んでもかまいません。書かれていないことは、ふつうにありそうな範囲で決めてよいものとします。語数には、Hi Lena! などの呼びかけも入れます。",
    ask: "“My grandmother is coming to see me this Saturday. We will meet at the station at one and must be back there by five. She cannot walk very far, and she does not like noisy places. I have three plans, but each has a problem. (A) Visit the garden of an old temple. It is quiet and open until four, but it is a thirty-minute walk from the station. (B) Go to the summer festival right outside the station. It goes on all day, but the music is very loud. (C) Make Japanese sweets in a small, quiet class next to the station. It starts at three and ends at half past five. Which plan should we choose, and what can we do about its problem?”",
    fields: [["", "自分の答案", 80, 100]],
    suji: [
      { q: "(A) を選ぶことにします。(A) には、おばあさんにとって困る点があります。それを解決しているのはどれですか。", opts: [
        { t: "駅から寺まで、行きも帰りもタクシーに乗る。", ok: 1, why: "(A) の困る点は、歩いて三十分かかることです。タクシーなら、長く歩けないおばあさんも、庭を見て帰ってこられます。" },
        { t: "庭は四時に閉まるので、会ったらすぐに駅を出て歩く。", k: "suji", why: "閉まる時刻には間に合います。でも、三十分歩くことは変わらないので、おばあさんの困る点が残ります。" },
        { t: "寺までの道は景色がよいので、話しながらゆっくり歩く。", k: "suji", why: "歩くことが楽しくはなりますが、道のりは短くなりません。She cannot walk very far. に答えていません。" },
        { t: "おばあさんが疲れたら、無理をせずに、途中で駅へもどる。", k: "suji", why: "もどる道も歩くうえに、庭を見られません。その案がうまくいくやり方を考えます。" } ] },
      { q: "今度は (C) を選んだとします。この案が Lena とおばあさんに合う理由として、Lena がメッセージに書いた条件に結びついているのはどれですか。", opts: [
        { t: "教室は駅のとなりにあるので、おばあさんは長く歩かなくてすむ。", ok: 1, why: "She cannot walk very far. という条件に、next to the station という事実で答えています。" },
        { t: "和菓子は形も色もきれいなので、写真にとって友だちに見せられる。", k: "suji", why: "和菓子のよい点ですが、Lena がメッセージに書いた条件と結びついていません。先に、条件に合うことを書きます。" },
        { t: "私は前にその教室へ行ったことがあり、とても楽しかった。", k: "suji", why: "自分の感想です。長く歩けず、うるさい所が苦手な人に合うかどうかは、わかりません。" },
        { t: "教室は五時半に終わるので、五時までに駅へもどれる。", k: "suji", why: "条件に触れていますが、計算が合いません。終わりまでいると、五時を過ぎます。これは (C) の困る点です。" } ] } ],
    tsunagi: [
      { q: "「おばあさんが長く歩かなくてすむように」のつもりで because と書きました。何に直しますか。", line: "Take a taxi from the station because your grandmother does not have to walk far.", opts: [
        { en: "so that", ok: 1, why: "「〜するように」と、目的を表します。because のままだと、「長く歩かなくてよいから、タクシーに乗って」となり、理由が逆に聞こえます。" },
        { en: "even though", k: "imi", why: "「〜なのに」という意味です。「長く歩かなくてよいのに、タクシーに乗って」となります。" },
        { en: "unless", k: "imi", why: "「〜でなければ」という意味です。「長く歩かなくてよいのでなければ、タクシーに乗って」となり、目的を表せません。" },
        { en: "until", k: "imi", why: "「〜するまでずっと」という意味です。目的ではなく、いつまで乗るかの話になります。" } ] },
      { q: "(C) の困る点を解決します。前の文に続けるのはどれですか。", line: "The class ends at half past five, but you do not have to stay until the end.", opts: [
        { en: "If you leave at a quarter to five, you can easily be back by five.", ok: 1, why: "教室は駅のとなりなので、五時十五分前に出れば、五時に間に合います。いつ出るかを決めて、条件を守れることまで言っています。" },
        { en: "If you leave at a quarter past five, you can still make a lot of sweets.", k: "suji", why: "五時十五分に出ると、五時までに駅へもどれません。困る点が残っています。" },
        { en: "It is a pity that the class does not start a little earlier.", k: "suji", why: "困る点を、もう一度言っただけです。どうすればよいかが、わからないままです。" },
        { en: "Japanese sweets are often made from beans and sugar.", k: "suji", why: "和菓子の説明に、話が移っています。早く出ることと、つながっていません。" } ] } ],
    weak: { q: "(B) を選んだ答案例です（語数は決まりより短くしてあります）。困る点を解決するつもりで書いたのに、解決になっていない行が 1 つあります。その行を選んでください。", lines: [
      { t: "I think you should choose (B).", why: "どの案を選ぶかを、最初にはっきり言っています。" },
      { t: "The festival is right outside the station, so your grandmother will not have to walk far.", why: "おばあさんは長く歩けない、という条件に合うことを言っています。" },
      { t: "The music is loud, but she will soon get used to it if you stay near the stage.", bad: 1, k: "suji", fix: "おばあさんは、うるさい所が苦手です。がまんしてもらうのでは、解決になりません。音の小さい所で過ごせるやり方を書きます。", right: "The music is loud, but you can watch the festival through the window of a quiet café." },
      { t: "Also, the festival goes on all day, so you can leave whenever you like.", why: "五時までに駅へもどる、という条件に合うことを言っています。" },
      { t: "I hope you both have a wonderful time.", why: "2 人に向けたひとことで、返事を結んでいます。" } ] },
    models: [
      ["(A) を選んだ例", "Hi Lena! I think you should choose (A). Your grandmother does not like noisy places, so a quiet temple garden will be perfect for her. The only problem is the long walk. Why don’t you take a taxi from the station so that she does not have to walk far? If you leave soon after one, you will have plenty of time to sit and enjoy the garden before it closes. Then you can call another taxi and be back at the station long before five. I hope she has a wonderful day in Japan."],
      ["(C) を選んだ例", "Hi Lena! I recommend (C). The class is next to the station, so your grandmother will not have to walk far, and it is small and quiet. It is true that it ends at half past five, but you do not have to stay until the end. I suggest that you call the teacher before Saturday and ask if you can leave at a quarter to five. You will still have more than an hour and a half to make sweets, and you will be back at the station by five. Have fun together!"]],
    parts: [
      ["どの案を選ぶかを、はっきり言った", "はじめの 2 文までに、1 つだけ選ぶ。どれを選んでもよい。途中で変えない", "tachiba", "suji"],
      ["選んだ理由が、Lena がメッセージに書いた条件に結びついている", "長く歩けない、うるさい所が苦手、五時までに駅へもどる、のどれかに触れる。自分の好みだけで終わらない", "riyu", "suji"],
      ["その案の困る点を、正しく書いた", "(A) は三十分の道のり、(B) は大きな音楽、(C) は終わる時刻。よい点だけを書いて、困る点をかくさない", "komaru", "suji"],
      ["書いたとおりにすれば、困る点がなくなる", "(A) は歩く道のりが短くなるか、(B) は静かな所で過ごせるか、(C) は五時までに駅へもどれるか。がまんする、急ぐ、だけでは足りない。直したために、ほかの条件が守れなくなっていないかも見る", "kaiketsu", "suji"],
      ["Lena への返事になっている", "Lena は you、おばあさんは your grandmother や she。だれのことかわかるように書く", "aite", "imi"],
      ["すすめる言い方の形と強さが合っている", "You should 〜、Why don’t you 〜?、I suggest that you 〜 など。suggest you to 〜 や recommend you to 〜 とは書かない。You had better 〜 は、「しないと困るよ」と強く聞こえることがあるので、友だちへの提案には使わないほうがよい", "everb", "goho"],
      ["if や when の節の形が合っている", "先のことでも、「もし〜すれば」の if や「〜するとき」の when の中は現在形。If you take a taxi, you will 〜 と書き、If you will take としない", "etense", "bunpo"],
      ["語数が 80〜100 語に入っている", "Hi Lena! などの呼びかけも数える。短縮形と (A) は、それぞれ 1 語と数える", "gosu", "suji"] ] }
);
