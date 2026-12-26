/* 英語 関係詞。英文、設問、解説はすべて自作。事実と語法の確かめは review/michi-eigo-kankei.md */
{
const { make, seg } = FIGS.kit;

/* 代名詞が関係代名詞に変わり、先頭へ動き、先行詞の後ろに入るまで */
FIGS.kankeitsunagu = host => {
  const EX = {
    s: { ant: "The woman", main: "is a nurse.", pro: "She", rel: "who", words: ["lives", "next door"], at: 0 },
    o: { ant: "The photo", main: "is old.", pro: "it", rel: "which", words: ["Ken", "took"], at: 2 } };
  const cl = v => Math.max(0, Math.min(1, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k);
  const stage = t => t < .5 ? 0 : t < 2 ? 1 : t < 3 ? 2 : 3;
  return make(host, { id: "kankeitsunagu", label: "2 つの英文が、関係代名詞で 1 つの英文になるまでの動き", h: 176, state: { ex: "o", t: 0 },
    controls: [
      { type: "choice", id: "ex", label: "例", options: [["s", "主語の代わり"], ["o", "目的語の代わり"]] },
      { id: "t", label: "進める", min: 0, max: 3, step: .05, fmt: v => ["もとの 2 文", "語を変えた", "先頭に置いた", "1 つの文"][stage(v)] }],
    draw(x, w, h, st, c) {
      const E = EX[st.ex], obj = E.at > 0, base = x.font, PAD = 6, GAP = 4, HOLE = 24;
      let z = 17; const font = (n, b) => { x.font = (b ? "bold " : "") + base.replace(/^[^\d]*[\d.]+px/, n + "px"); };
      const W = s => { font(z, true); return x.measureText(s).width + PAD * 2; };
      const total = () => [E.ant, E.rel, ...E.words, E.main].reduce((a, s) => a + W(s) + GAP, 0) + (obj ? HOLE + GAP : 0);
      while (z > 10 && total() > w - 8) z -= .5;
      const X0 = 4, A = 44, B = 116, H = z + 15, k1 = cl(st.t), k2 = ease(cl(st.t - 1)), k3 = cl(st.t - 2), shift = ease(cl(k3 * 2)), rise = ease(cl(k3 * 2 - 1));
      const slot = W(E.rel), front = slot + GAP, after = X0 + W(E.ant) + GAP;
      const inner = E.words.reduce((a, s) => a + W(s) + GAP, 0) + (obj ? HOLE + GAP : 0), clause = front + inner;
      const box = (s, bx, by, on, bw) => { const ww = bw || W(s); x.beginPath(); x.roundRect(bx, by - H / 2, ww, H, 6); x.fillStyle = on ? c.redfill : c.paper; x.fill(); x.strokeStyle = on ? c.red : c.line; x.lineWidth = on ? 2 : 1.2; x.stroke(); font(z, on); x.fillStyle = c.ink; x.textAlign = "center"; x.fillText(s, bx + ww / 2, by + 1); };
      const note = (s, nx, ny, a) => { x.globalAlpha = a; font(12); x.textAlign = "left"; x.fillStyle = c.sub; x.fillText(s, nx, ny); x.globalAlpha = 1; };
      note(rise === 1 ? "1 つになった文" : "骨組みの文", X0, A - H / 2 - 11, 1); note("説明の文", X0, B - H / 2 - 11, 1 - cl(k3 * 3));
      box(E.ant, X0, A, true); box(E.main, mix(after, after + clause, shift), A, false);
      const ox = mix(X0, after, shift), oy = mix(B, A, rise), lead = obj ? front * k2 : front; let px = ox + lead;
      for (const s of E.words) { box(s, px, oy, false); px += W(s) + GAP; }
      if (obj && k2 > 0) { x.globalAlpha = k2; x.setLineDash([3, 3]); x.beginPath(); x.roundRect(px, oy - H / 2, HOLE, H, 6); x.strokeStyle = c.red; x.lineWidth = 1.5; x.stroke(); x.setLineDash([]); x.globalAlpha = 1; }
      box(k1 < .5 ? E.pro : E.rel, obj ? mix(px, ox, k2) : ox, oy + (obj ? Math.sin(Math.PI * k2) * (H + 5) : 0), true, slot);
      if (rise === 1) { const y = A + H / 2 + 8; seg(x, [after, y], [after + clause - GAP, y], c.noki, 2.5); note(E.ant + " の説明", after, y + 14, 1); }
      x.font = base; x.textAlign = "left";
    },
    read(st) { const s = st.ex === "s", n = stage(st.t);
      return [s ? "She は The woman と同じ人です。" : "it は The photo と同じ物です。",
        s ? "She を who に変えました。" : "it を which に変えました。",
        s ? "who は、はじめから先頭にあるので動きません。" : "which が先頭へ動き、took の後ろが空きました。",
        s ? "The woman who lives next door is a nurse. 「となりに住んでいる女の人は看護師だ」" : "The photo which Ken took is old. 「ケンが撮った写真は古い」"][n]; } });
};
FIG_TASKS.kankeitsunagu = ["「主語の代わり」と「目的語の代わり」で、赤い語が動く距離を比べる", "「目的語の代わり」を最後まで進め、空いた所がどの語の後ろに残るかを見る"];

MICHI.add({
  sub: "eigo", id: "kankei", name: "関係詞", course: "英文法", order: 60, need: ["bunkei"],
  goal: "名詞の後ろに続く長い説明を正しく区切って読み、who、which、whose、where、what などを選んで、2 つの文を 1 つにまとめられるようになる。",

  lesson: [
    { name: "名詞の後ろに、文で説明を付ける",
      body: [
        "日本語では「となりに住んでいる女の人」のように、説明を名詞の前に置きます。英語では、文の形をした長い説明を名詞の後ろに置き、the woman who lives next door と言います。先に「女の人」と言ってから、「となりに住んでいる」と続ける順番です。",
        "もとは 2 つの文だと考えます。The woman is a nurse.（その女の人は看護師だ）と、She lives next door.（彼女はとなりに住んでいる）です。She は The woman と同じ人です。そこで She を who に変え、The woman のすぐ後ろに入れます。The woman who lives next door is a nurse. で「となりに住んでいる女の人は看護師だ」となります。",
        "who は 2 つの仕事をしています。she の代わりに lives の主語になることと、説明を The woman につなぐことです。このような語を**関係代名詞**といいます。説明される名詞（ここでは The woman）を**先行詞**、who から door までの説明のまとまりを**関係詞節**といいます。「節」は、中に主語と動詞を持つまとまりのことです。",
        "先行詞が人なら who、物や動物なら which を使います。a shop which sells old maps は「古い地図を売る店」です。that は人にも物にも使えるので、a shop that sells old maps も正しい形です。",
        "who や which が主語の代わりをするとき、すぐ後ろの動詞の形は先行詞に合わせます。1 人なら the woman who lives next door、2 人以上なら the people who live next door です。",
        "the woman who she lives next door とは言いません。who が she の代わりをしているので、she は残しません。" ],
      ex: { q: "2 つの文を 1 つにしなさい。 I know a man. He has eight cats.",
        steps: [
          ["He ＝ a man", "2 つの文で、同じものを指している語を見つけます。"],
          ["He → who", "He は has の主語で、人を指しています。人を表す who に変えます。"],
          ["I know a man who has eight cats.", "a man のすぐ後ろに入れます。先行詞の a man は 1 人なので、動詞は has です。"] ],
        a: "I know a man who has eight cats.「私は、猫を 8 匹飼っている男の人を知っている」（who の代わりに that でも正しい）" },
      check: { type: "choice", q: "「駅の前にある喫茶店は、7 時に開く」を表す英文はどれですか。", to: 0, opts: [
        { t: "The café which stands in front of the station opens at seven.", ok: true, why: "先行詞 The café のすぐ後ろに、which で始まる説明が入っています。説明を外すと The café opens at seven. が残ります。which は that でも正しい形です。" },
        { t: "The café stands in front of the station which opens at seven.", why: "which のすぐ前は the station なので、「喫茶店は、7 時に開く駅の前にある」という文になります。説明は、説明したい名詞のすぐ後ろに置きます。" },
        { t: "The café which it stands in front of the station opens at seven.", why: "which が it の代わりをしているので、it が余ります。" },
        { t: "The café who stands in front of the station opens at seven.", why: "who は人を説明するときの語です。喫茶店は物なので、which か that を使います。" } ] } },

    { name: "抜けた所をさがす",
      body: [
        "今度は The photo is old.（その写真は古い）と Ken took it.（ケンがそれを撮った）を 1 つにします。it は The photo と同じ物で、took の目的語です。",
        "it を which に変えます。関係代名詞は先行詞の隣に置くので、which を説明の先頭へ動かして which Ken took とします。これを The photo の後ろに入れると、The photo which Ken took is old.（ケンが撮った写真は古い）ができます。",
        "took の後ろに注目します。「何を」に当たる語がありません。which が前へ動いて、そこが空いたからです。関係詞節を読むときは、空いた所をさがします。the photo が took の「何を」に当たるとわかれば、「ケンが撮った写真」と読めます。",
        "主語の代わりをする形を**主格**、目的語の代わりをする形を**目的格**といいます。目的格には、物なら which か that、人なら who か that を使います。人には whom という形もあり、おもにかたい書き言葉で使います。",
        "目的格の関係代名詞は、省くことができます。The photo Ken took is old. も正しい文です。名詞のすぐ後ろに別の主語と動詞が続いていたら、間に関係代名詞が省かれていないかを考えます。",
        "主格は、ふつう省けません。The woman lives next door is a nurse. とすると、動詞が lives と is の 2 つになるのに、つなぐ語がなくなってしまいます。" ],
      fig: "kankeitsunagu",
      ex: { q: "日本語にしなさい。 The cake my sister made for the party disappeared in ten minutes.",
        steps: [
          ["The cake [my sister made for the party]", "名詞 The cake のすぐ後ろに、別の主語 my sister と動詞 made があります。間に which か that が省かれています。"],
          ["made の後ろが空いている", "「何を」作ったのかが書いてありません。前にある The cake が、その「何を」に当たります。"],
          ["The cake disappeared in ten minutes.", "説明を外した残りが、文の骨組みです。"] ],
        a: "「姉（妹）がパーティーのために作ったケーキは、10 分でなくなった」" },
      check: { type: "choice", q: "関係代名詞を省いても、正しい文になるのはどれですか。", to: 1, opts: [
        { t: "The bag which I bought last week is too small.", ok: true, why: "bought の後ろが空いているので、目的格です。The bag I bought last week is too small. と言えます。" },
        { t: "The bag which was on the bench is not mine.", why: "which は was の主語の代わりです。省くと was と is の 2 つの動詞が残り、つながりがなくなります。" },
        { t: "The bus which goes to the airport leaves at noon.", why: "which のすぐ後ろが動詞 goes です。主格なので省けません。" },
        { t: "The song which makes me happy is an old one.", why: "後ろに me があるので目的格に見えますが、me は makes の目的語です。which は makes の主語の代わりなので、省けません。" } ] } },

    { name: "「その人の〜」をつなぐ whose",
      body: [
        "「父親がパイロットの友人」を考えます。もとの 2 文は I have a friend. と Her father is a pilot. です。Her は a friend のことで、「彼女の」と持ち主を表しています。",
        "持ち主を表す his、her、its、their の代わりをする関係代名詞が whose です。I have a friend whose father is a pilot.（私には、父親がパイロットの友人がいる）となります。この形を**所有格**といいます。",
        "whose の後ろには、だれの「何」なのかを表す名詞が続きます。the や her は付けません。whose her father や whose the father は誤りです。",
        "whose と名詞の組が、目的語になることもあります。もとの文が We read his poems. なら、his poems をひとまとまりで先頭へ動かして、the poet whose poems we read（私たちが詩を読んだ詩人）とします。poems だけを後ろに残すことはできません。",
        "whose は、物の説明にも使えます。a house whose roof is red は「屋根の赤い家」です。会話では a house with a red roof と言うことも多くあります。",
        "who's は who is や who has を短くした形です。発音は whose と同じですが、別の語です。" ],
      ex: { q: "2 つの文を 1 つにしなさい。 The boy thanked me. I found his wallet.",
        steps: [
          ["his ＝ The boy の", "his は「その男の子の」という持ち主を表しています。whose に変えます。"],
          ["whose wallet I found", "his wallet は found の目的語です。2 語を組にして、説明の先頭へ動かします。"],
          ["The boy whose wallet I found thanked me.", "先行詞 The boy のすぐ後ろに入れます。thanked が文全体の動詞です。"] ],
        a: "The boy whose wallet I found thanked me.「私が財布を見つけてあげた男の子は、私にお礼を言った」" },
      check: { type: "word", q: "「自転車を盗まれた女の人は、警察に電話をした」 （　）に関係代名詞を 1 語で入れなさい。 The woman (　) bicycle was stolen called the police.", ans: ["whose"], to: 2,
        traps: [["who", "who は she や her（彼女を）の代わりです。ここは「その人の自転車」なので、持ち主を表す her（彼女の）の代わりをする語が要ります。"], ["who's", "who's は who is や who has を短くした形です。持ち主を表すのは whose です。"], ["her", "her では、2 つの文をつなぐ語がなくなります。her の代わりとつなぐ仕事を、1 語でするのが whose です。"], ["which", "which は、後ろの名詞と組になって持ち主を表すことができません。"], ["that", "that には、持ち主を表す使い方がありません。"]],
        after: "もとの文は Her bicycle was stolen. です。Her を whose に変えて、The woman の後ろに入れます。" } },

    { name: "前置詞といっしょに動く",
      body: [
        "The company is small.（その会社は小さい）と He works for it.（彼はそこで働いている）を 1 つにします。it は、前置詞 for の後ろの名詞です。it を which に変えて先頭へ動かすと、The company which he works for is small. となります。for は、もとの場所に残ります。",
        "for を which といっしょに先頭へ動かすこともできます。The company for which he works is small. です。意味は同じで、書き言葉に多い、かたい言い方です。",
        "前置詞を後ろに残した形では、which を that に変えても、省いてもかまいません。The company that he works for is small. も The company he works for is small. も正しい文です。",
        "前置詞のすぐ後ろには、that を置けません。省くこともできません。前置詞のすぐ後ろに置くのは、物なら which、人なら whom です（whose と名詞の組が来ることもあります）。the man with whom she spoke（彼女が話をした男の人）となります。with who とは、ふつう書きません。",
        "どの前置詞を使うかは、もとの文に戻して決めます。the pen (　) which she wrote the letter なら、もとは She wrote the letter with the pen. です。「ペンを使って」の with が入ります。",
        "前置詞を落とさないことも大切です。「彼が住んでいる家」は the house he lives in です。He lives the house. と言えないので、the house he lives とも言えません。" ],
      ex: { q: "（　）に入る前置詞を答えなさい。 This is the drawer (　) which my grandmother kept her letters.",
        steps: [
          ["which ＝ the drawer", "which を先行詞に置きかえます。drawer は「引き出し」です。"],
          ["My grandmother kept her letters (　) the drawer.", "もとの文に戻します。「引き出しの中に」手紙をしまっていたと考えます。"],
          ["in", "「〜の中に」を表す前置詞は in です。"] ],
        a: "in「これは、祖母が手紙をしまっていた引き出しだ」" },
      check: { type: "choice", q: "「彼女が話しかけていた男の人は、私のおじだ」を表す正しい英文はどれですか。", to: 3, opts: [
        { t: "The man she was talking to is my uncle.", ok: true, why: "もとの文は She was talking to him. です。him の代わりの関係代名詞が省かれ、to が後ろに残っています。The man to whom she was talking も正しい形です。" },
        { t: "The man she was talking is my uncle.", why: "「〜に話しかける」は talk to です。to がないと、The man とのつながりがわかりません。" },
        { t: "The man to that she was talking is my uncle.", why: "前置詞のすぐ後ろには that を置けません。人なら whom を使います。that を使うなら、to を後ろに残します。" },
        { t: "The man she was talking to him is my uncle.", why: "The man が to の後ろの名詞に当たるので、him が余ります。" } ] } },

    { name: "where、when、why、how でつなぐ",
      body: [
        "This is the town.（これがその町だ）と I was born in the town.（私はその町で生まれた）を 1 つにします。前に習った形なら This is the town in which I was born. です。この in which を 1 語で言いかえたのが where で、This is the town where I was born. となります。",
        "where は in the town、つまり「そこで」の代わりです。「そこで」は副詞の働きなので、where を**関係副詞**といいます。時には when、理由には why を使います。the day when we met（私たちが会った日）、the reason why he left（彼が去った理由）です。",
        "場所を表す名詞の後ろが、いつも where になるとは限りません。the town which I visited では、visited の「何を」が空いているので、名詞の代わりをする which を使います。the town where I was born では、I was born に足りない名詞がありません。",
        "見分ける手順は 2 つです。まず、関係詞の後ろに、主語や目的語、前置詞の後ろの名詞が欠けていないかを見ます。欠けていれば which や that、欠けていなければ where や when を選びます。",
        "「〜する方法」は、how と the way のどちらか 1 つで表します。This is how she makes bread. または This is the way she makes bread. です。the way how と並べません。",
        "時や理由では、when や why を that に変えることも、省くこともあります。the day (that) we met、the reason (that) he left です。先行詞のほうを省いて、This is where I was born.（ここが私の生まれた所だ）と言うこともできます。" ],
      ex: { q: "（　）に入るのは where と which のどちらですか。 (1) This is the lake (　) we swam last summer. (2) This is the lake (　) we saw from the train.",
        steps: [
          ["(1) We swam in the lake.", "もとの文に戻すと、「その湖で」と in が要ります。we swam last summer だけで、欠けている名詞はありません。"],
          ["(1) where", "in the lake をまとめて受ける where を入れます。in which でも同じ意味です。"],
          ["(2) We saw the lake.", "saw の「何を」が欠けています。in は要りません。"],
          ["(2) which", "目的語の代わりなので which です。that を使うことも、省くこともできます。"] ],
        a: "(1) where「これは、私たちが去年の夏に泳いだ湖だ」　(2) which「これは、私たちが列車から見た湖だ」" },
      check: { type: "choice", q: "「私は、島で過ごした 1 週間を決して忘れない」 （　）に入る語はどれですか。 I will never forget the week (　) we spent on the island.", to: 4, opts: [
        { t: "which", ok: true, why: "もとの文は We spent the week on the island. です。spent の「何を」が欠けているので、目的語の代わりをする which を入れます。that でも正しく、省くこともできます。" },
        { t: "when", why: "week という時の名詞につられた答えです。後ろの spent に目的語が欠けているので、名詞の代わりをする語が要ります。" },
        { t: "where", why: "island につられた答えです。先行詞は、すぐ前の the week です。" },
        { t: "what", why: "what は、前に説明される名詞があるときには使えません。くわしくは次に学びます。" } ] } },

    { name: "先行詞をのみこんだ what",
      body: [
        "「私が欲しいもの」は the thing which I want と言えます。the thing which を 1 語にまとめたのが what で、what I want だけで「私が欲しいもの」という意味になります。先行詞は what の中に入っているので、前に名詞を置きません。",
        "what で始まるまとまりは、1 つの名詞と同じ働きをします。What she said was true.（彼女が言ったことは本当だった）では主語です。I remember what she said.（彼女が言ったことを覚えている）では目的語、This is what I want.（これが私の欲しいものだ）では補語です。",
        "what の後ろにも、1 か所だけ空いた所があります。what I want では want の目的語、what happened last night（昨夜起きたこと）では happened の主語が空いています。",
        "what と that で迷ったら、前と後ろを見ます。I believe (　) he said. は、前に説明される名詞がなく、said の「何を」が空いているので what です。I believe (　) he is honest. は、後ろの文に欠けた所がありません。「〜ということ」を表す that を入れます。",
        "what には「何」という意味もあります。I don't know what this is. は「これが何かわからない」です。まず「もの、こと」を当て、合わなければ「何」と訳してみます。",
        "決まった言い方もあります。what he is today（今の彼）、what he used to be（昔の彼）、what is called（いわゆる）、what is more（その上）です。" ],
      ex: { q: "日本語にしなさい。 What the children found in the box was an old map.",
        steps: [
          ["[What the children found in the box] was an old map.", "文全体の動詞は was です。その前までが、What で始まる主語です。"],
          ["found の後ろが空いている", "What が「何を」に当たります。「子どもたちが箱の中で見つけたもの」です。"],
          ["What … ＝ an old map", "was の前と後ろは、イコールの関係です。"] ],
        a: "「子どもたちが箱の中で見つけたのは、古い地図だった」" },
      check: { type: "choice", q: "「彼女がベッドの下で見つけたのは、自分がなくした指輪だった」 （　）に入る語はどれですか。 (　) she found under the bed was the ring she had lost.", to: 5, opts: [
        { t: "What", ok: true, why: "前に先行詞がなく、found の「何を」が空いています。「見つけたもの」という主語のまとまりを作る What を入れます。" },
        { t: "That", why: "That で「〜ということ」を表すなら、後ろは欠けた所のない文になります。ここでは found の目的語が空いています。" },
        { t: "Which", why: "Which を関係代名詞として使うには、前に先行詞が要ります。文の先頭なので、説明される名詞がありません。" },
        { t: "Where", why: "「見つけた所」なら、where she found the ring のように、found の目的語も要ります。" } ] } },

    { name: "コンマを付けて、情報を足す",
      body: [
        "2 つの文を比べます。(1) My brother who lives in Nagoya is a cook. (2) My brother, who lives in Nagoya, is a cook. (1) は、何人かいる兄弟の中から「名古屋に住んでいるほう」を選んでいます。(2) は、どの兄弟の話かがもうわかっていて、「名古屋に住んでいるのですが」と情報を足しています。",
        "(1) のように、どれのことかを決める使い方を**限定用法**、(2) のように、コンマを付けて情報を足す使い方を**継続用法**といいます。",
        "Kyoto や Mr. Mori のような名前は、それだけでどれのことかが決まります。説明を足すなら、Kyoto, which has many old temples, … とコンマを付けます。",
        "コンマの後ろでは that を使いません。省くこともできません。who、whom、which、whose、where、when を使います。We went to Nara, where we saw a lot of deer.（私たちは奈良へ行き、そこでたくさんの鹿を見た）となります。",
        "訳すときは、前から順に「〜。そしてその人は…」と続けると、自然になることが多くあります。I called Mr. Mori, who told me the news. は「森さんに電話をすると、森さんがその知らせを教えてくれた」です。",
        "コンマの後ろの which は、前の文が述べた内容全体を受けることもあります。Tom passed the test, which surprised us. は「トムは試験に合格した。そのことに私たちは驚いた」です。" ],
      ex: { q: "日本語にしなさい。 He said nothing at dinner, which worried his mother.",
        steps: [
          ["which ＝ dinner と考えてみる", "すぐ前の名詞を当てはめると、「夕食が母親を心配させた」となり、前の文とつながりません。"],
          ["which ＝ 夕食のとき何も言わなかったこと", "前の文の内容全体を当てはめると、意味が通ります。"],
          ["そのことが母親を心配させた", "「それで母親は心配になった」と開くと、自然な日本語になります。"] ],
        a: "「彼は夕食のとき何も言わなかった。それで母親は心配になった」" },
      check: { type: "choice", q: "「びわ湖は日本でいちばん大きい湖で、京都に水を送っている」を表す正しい英文はどれですか。", to: 6, opts: [
        { t: "Lake Biwa, which is the largest lake in Japan, supplies water to Kyoto.", ok: true, why: "Lake Biwa は名前だけでどの湖かが決まります。コンマを付け、which で情報を足しています。" },
        { t: "Lake Biwa, that is the largest lake in Japan, supplies water to Kyoto.", why: "コンマを付けて情報を足す形では、that を使えません。" },
        { t: "Lake Biwa, is the largest lake in Japan, supplies water to Kyoto.", why: "コンマの後ろの関係代名詞は省けません。しかも、ここは is の主語の代わりです。" },
        { t: "Lake Biwa, where is the largest lake in Japan, supplies water to Kyoto.", why: "湖は場所ですが、後ろの is に主語が欠けています。名詞の代わりをする which が要ります。" } ] } },

    { name: "ever を付けた whoever、whatever、however",
      body: [
        "who に ever を付けた whoever は、「〜する人はだれでも」という意味です。Whoever comes first gets the best seat. は「最初に来た人が、だれであっても、いちばんよい席をもらえる」です。anyone who を 1 語にした形だと考えます。",
        "whatever は「〜するものは何でも」です。You can take whatever you like.（好きなものを何でも持っていっていい）となります。限られた数の中から「どれでも」と言うときは、whichever を使います。どれも what と同じで、前に先行詞を置きません。",
        "wherever は「〜する所ならどこでも」、whenever は「〜するときはいつでも」です。My dog follows me wherever I go. は「私の犬は、私がどこへ行っても付いてくる」です。",
        "もう 1 つ、「たとえ〜でも」という使い方があります。Whatever happens, I will call you tonight. は「何が起きても、今夜あなたに電話する」です。コンマまでを外しても、I will call you tonight. という文が残ります。",
        "however は、形容詞か副詞をすぐ後ろに連れて「どんなに〜でも」を表します。However tired she is, she reads before bed.（どんなに疲れていても、彼女は寝る前に本を読む）です。However she is tired とは並べません。no matter how tired she is と言いかえられます。「しかし」という意味の however とは、使い方が違います。" ],
      ex: { q: "2 つの文を日本語にしなさい。 (1) Whatever my father cooks tastes good. (2) Whatever my father cooks, my brother asks for curry.",
        steps: [
          ["(1) [Whatever my father cooks] tastes good.", "tastes の前に主語が要ります。Whatever で始まるまとまりが、文の主語です。"],
          ["(1)「父が作るものは何でも」", "名詞の働きをしているときは、「〜するものは何でも」と訳します。"],
          ["(2) [Whatever my father cooks], my brother asks for curry.", "コンマの後ろに、主語 my brother と動詞 asks がそろっています。Whatever のまとまりは、骨組みの外にあります。"],
          ["(2)「父が何を作っても」", "骨組みの外にあるときは、「たとえ〜でも」と訳します。"] ],
        a: "(1)「父が作るものは、何でもおいしい」　(2)「父が何を作っても、弟（兄）はカレーを欲しがる」" },
      check: { type: "word", q: "「どんなに寒くても、彼は毎朝、海で泳ぐ」 （　）に 1 語を入れなさい。 (　) cold it is, he swims in the sea every morning.", ans: ["however"], to: 7,
        traps: [["whatever", "whatever は「何でも、何が〜でも」です。形容詞 cold の程度を言うには、how に ever を付けた語が要ります。"], ["how", "how だけでは「たとえ〜でも」の意味になりません。ever を付けます。"], ["no matter how", "英文としては正しい言い方です。ここは 1 語で入れる問いなので、同じ意味の 1 語を考えます。"], ["whenever", "whenever を使うなら、whenever it is cold と、すぐ後ろに主語と動詞を置きます。意味も「寒いときはいつでも」に変わります。"]],
        after: "however のすぐ後ろに形容詞 cold を置き、その後ろに it is と続けます。However cold it is で「どんなに寒くても」です。" } },

    { name: "名詞の後ろの長い説明を読む手順",
      body: [
        "The bridge that the two villages built together after the flood still stands. を読みます。動詞が built と stands の 2 つあります。説明の始まりと終わりを見つけて [ ] に入れると、どちらが文全体の動詞かがわかります。",
        "**手順 1** 説明の始まりを見つける。名詞の後ろの who、which、that、whose、where などが目印です。名詞のすぐ後ろに別の主語と動詞が来たときも、そこから始まります。",
        "**手順 2** 説明の中の動詞と、空いた所を確かめる。ここでは built の「何を」が空いていて、The bridge がそこに入ります。",
        "**手順 3** 説明の終わりを決める。説明の中の文が終わり、次の動詞が出てきたら、その前で ] を閉じます。The bridge [that the two villages built together after the flood] still stands. となります。",
        "**手順 4** [ ] を外して骨組みを読み、最後に説明を戻す。骨組みは The bridge still stands. です。「洪水の後で 2 つの村が力を合わせて造った橋は、今も立っている」と訳せます。",
        "先行詞が、関係詞のすぐ前にないこともあります。I found a photo of my grandparents that was taken in 1960. では、動詞が was なので、先行詞は 1 枚の a photo です。grandparents なら were になります。意味と動詞の形の両方で確かめます。",
        "関係詞のすぐ後ろに I think や she said などが入ることもあります。The man who I thought was a doctor was a cook. は、I thought をいったん外すと who was a doctor が見えます。「医者だと私が思っていた男の人は、料理人だった」です。この形では、was の主語の代わりをする who も省けて、The man I thought was a doctor と言えます。" ],
      ex: { q: "日本語にしなさい。 The letters that my grandfather wrote to a friend he met on a ship are now in a museum.",
        steps: [
          ["a friend [he met on a ship]", "名詞 a friend のすぐ後ろに、主語 he と動詞 met があります。met の「だれに」が空いているので、「船の上で出会った友人」です。"],
          ["The letters [that my grandfather wrote to a friend … a ship]", "that から始まる説明の中に、もう 1 つの説明が入っています。wrote の「何を」が空いていて、The letters がそこに入ります。"],
          ["The letters are now in a museum.", "次の動詞 are の前で、説明が終わります。外した残りが骨組みです。"] ],
        a: "「祖父が、船の上で出会った友人に書いた手紙は、今は博物館にある」" },
      check: { type: "choice", q: "文全体の動詞はどれですか。 The small shop where my mother used to buy the bread we ate every Sunday closed last month.", to: 8, opts: [
        { t: "closed", ok: true, why: "The small shop [where my mother used to buy the bread [we ate every Sunday]] closed last month. と区切ります。「毎週日曜日に私たちが食べていたパンを、母が買っていた小さな店は、先月閉店した」です。" },
        { t: "used to buy", why: "where で始まる説明の中の動詞です。主語は my mother です。" },
        { t: "ate", why: "the bread の後ろに続く説明の中の動詞です。間に which か that が省かれています。" } ] } }
  ],

  points: [
    ["文の形をした説明は、名詞のすぐ後ろに置く。代名詞を関係代名詞に変えて、説明の先頭に出す。", "2 つの文を 1 つにするときの基本です。もとの代名詞は残しません。"],
    ["人は who、物は which。that はどちらにも使える。", "主語や目的語の代わりをするときに使います。that は、前置詞やコンマのすぐ後ろには置けません。先行詞に all、the only、the best などが付けば、that をよく使います。"],
    ["関係代名詞の後ろは 1 か所が空く。空いた所に先行詞を戻して読む。", "読むときも、書いた文を見直すときも使います。前置詞が落ちていないかも、これでわかります。関係副詞の後ろには、欠けた名詞がありません。"],
    ["省ける関係代名詞は、目的語の代わりをする who、whom、which、that。", "名詞の後ろにすぐ別の主語と動詞が続くときに思い出します。主語の代わりをする形、whose、前置詞のすぐ後ろ、コンマの後ろは省けません。"],
    ["whose の後ろは名詞。「その人の〜」「その物の〜」を表す。", "his、her、its、their の代わりに使います。whose と名詞の間に、the や her は入れません。"],
    ["where は in which や at which、when は on which や in which の言いかえ。", "後ろに欠けた名詞がないときに使います。場所や時の名詞でも、visit や spend の目的語が欠けていれば which か that です。"],
    ["what は「〜するもの、こと」。whoever と whatever も、先行詞を中に含む。", "前に説明される名詞がないときに使います。名詞が前にあれば、which や that を使います。"],
    ["コンマのない形はどれのことかを決め、コンマのある形は情報を足す。", "名前のように 1 つに決まる名詞には、コンマを付けます。コンマの後ろの which は、前の内容全体を受けることもあります。"]
  ],

  basic: [
    { type: "order", q: "「屋根の上で眠っている猫は、近所の人のものだ」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 0,
      items: ["The cat", "that", "is sleeping on the roof", "belongs", "to my neighbor."],
      why: "The cat that is sleeping on the roof belongs to my neighbor. 説明は、先行詞 The cat のすぐ後ろに置きます。外すと The cat belongs to my neighbor.（その猫は近所の人のものだ）が残ります。The cat is sleeping on the roof that belongs to my neighbor. も正しい英文ですが、「猫は、近所の人の屋根の上で眠っている」という別の意味になります。" },
    { type: "word", q: "「私には、毎朝 5 時に起きる姉がいる」 （　）に get を正しい形にして、1 語で入れなさい。 I have a sister who (　) up at five every morning.", ans: ["gets"], to: 0,
      traps: [["get", "who の後ろの動詞は、先行詞に合わせます。a sister は 1 人なので、s が要ります。"], ["she gets", "who が she の代わりをしているので、she は要りません。"], ["got", "every morning とあり、今の習慣なので、現在の形にします。"], ["getting", "ing の形だけでは、who の後ろの動詞になれません。"]],
      after: "もとの文は She gets up at five every morning. です。She を who に変えても、動詞の形は変わりません。" },
    { type: "choice", q: "「私が昨日読んだ本はおもしろかった」を表す正しい英文はどれですか。", to: 1, opts: [
      { t: "The book I read yesterday was interesting.", ok: true, why: "read の目的語の代わりをする which か that が省かれています。The book which I read yesterday や The book that I read yesterday も正しい形です。" },
      { t: "The book I read it yesterday was interesting.", why: "The book が read の「何を」に当たるので、it が余ります。" },
      { t: "The book who I read yesterday was interesting.", why: "who は人を説明するときの語です。本なので which か that を使うか、省きます。" },
      { t: "The book was interesting I read yesterday.", why: "説明が先行詞から離れ、つなぐ語もありません。The book のすぐ後ろに置きます。" } ] },
    { type: "order", q: "「私たちが昨夜見た映画は、長すぎた」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 1,
      items: ["The movie", "we", "saw last night", "was", "too long."],
      why: "The movie we saw last night was too long. saw の目的語の代わりをする関係代名詞が省かれています。we saw last night を外すと、The movie was too long. が残ります。" },
    { type: "order", q: "「私は、だれも名前を思い出せない男の子に会った」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 2,
      items: ["I met", "a boy", "whose", "name", "nobody", "could remember."],
      why: "I met a boy whose name nobody could remember. もとの文は Nobody could remember his name. です。his name を whose name に変え、2 語を組にして先頭へ動かします。" },
    { type: "word", q: "「彼女がさがしていた指輪は、ポケットの中にあった」 （　）に前置詞を 1 語で入れなさい。 The ring (　) which she was looking was in her pocket.", ans: ["for"], to: 3,
      traps: [["at", "look at は「〜を見る」です。「彼女が見ていた指輪」になってしまいます。"], ["in", "look in the ring では「指輪の中を見る」となり、意味が通りません。"], ["after", "look after は「〜の世話をする」です。"]],
      after: "もとの文は She was looking for the ring. です。「〜をさがす」は look for なので、for が入ります。The ring she was looking for と、for を後ろに残しても正しい形です。" },
    { type: "choice", q: "「私がいっしょに働いている人たちは親切だ」 （　）に入る語はどれですか。 The people with (　) I work are kind.", to: 3, opts: [
      { t: "whom", ok: true, why: "前置詞 with のすぐ後ろで、先行詞は人なので whom です。会話では The people I work with are kind. と言うほうがふつうです。" },
      { t: "that", why: "that は、前置詞のすぐ後ろに置けません。that を使うなら、The people that I work with と、with を後ろに残します。" },
      { t: "which", why: "which は、物や動物を説明するときの語です。先行詞は The people です。" },
      { t: "them", why: "them では、2 つの文をつなぐ語がなくなります。" } ] },
    { type: "choice", q: "（A）と（B）に入る語の組はどれですか。 The village (A) we visited had no shops. / The village (B) we stayed for a week had no shops.", to: 4, opts: [
      { t: "A which　B where", ok: true, why: "A は We visited the village. で、visited の目的語が欠けています。B は We stayed in the village for a week. で、in the village をまとめて受ける where が入ります。" },
      { t: "A where　B where", why: "どちらも場所の名詞なので where だと考えた答えです。visited の後ろには「どこを」に当たる名詞が欠けています。" },
      { t: "A which　B which", why: "B に which を入れるなら、The village which we stayed in と、in が要ります。" },
      { t: "A where　B which", why: "A と B が逆です。もとの文に戻して、in が要るかどうかを確かめます。" } ] },
    { type: "choice", q: "「このようにして、彼女は英語を身につけた」 （　）に入る語句はどれですか。 This is (　) she learned English.", to: 4, opts: [
      { t: "how", ok: true, why: "how だけで「〜する方法」を表します。This is the way she learned English. も同じ意味です。" },
      { t: "the way how", why: "the way と how は、どちらか 1 つだけを使います。" },
      { t: "what", why: "what の後ろには、欠けた名詞が要ります。she learned English は、主語も目的語もそろっています。" },
      { t: "which", why: "前に先行詞がなく、後ろの文にも欠けた名詞がありません。" } ] },
    { type: "word", q: "「私に必要なのは、長い休みだ」 w で始まる 1 語を入れなさい。 (　) I need is a long holiday.", ans: ["what"], to: 5,
      traps: [["which", "前に先行詞がないので、which は使えません。The thing which I need なら正しい形です。"], ["whatever", "whatever は「必要なものは何でも」です。1 つに決まったものを言う文には合いません。"], ["where", "need の「何を」が欠けています。名詞の代わりをする語が要ります。"], ["when", "need の「何を」が欠けています。名詞の代わりをする語が要ります。"]],
      after: "What I need までが主語で、「私が必要とするもの」です。動詞は is、a long holiday が補語です。" },
    { type: "choice", q: "Our bus left ten minutes early, which never happens. の意味はどれですか。", to: 6, opts: [
      { t: "バスが 10 分早く出た。そんなことは、ふだん決してない。", ok: true, why: "happen は「（出来事が）起こる」なので、主語に合うのは出来事です。which は「バスが 10 分早く出たこと」を受けています。" },
      { t: "ふだん決して来ないバスが、10 分早く出た。", why: "which を bus の説明と読んでいます。bus は離れた所にあり、happens（起こる）の主語にも合いません。" },
      { t: "バスが 10 分早く出たことは、今まで一度もない。", why: "前半の Our bus left ten minutes early は、実際に起きたことです。今回は早く出ました。" },
      { t: "バスが 10 分早く出たので、何も起こらなかった。", why: "never happens の主語は、前の内容を受ける which です。「何も」に当たる語はありません。" } ] },
    { type: "choice", q: "次の 2 文のうち、(2) からだけわかることはどれですか。 (1) The students who had umbrellas stayed dry. (2) The students, who had umbrellas, stayed dry.", to: 6, opts: [
      { t: "話に出ている生徒は、全員が傘を持っていた。", ok: true, why: "(2) はコンマで情報を足しています。「その生徒たちはぬれなかった。みんな傘を持っていた」という文です。" },
      { t: "傘を持っていた生徒は、ぬれなかった。", why: "これは (1) からも (2) からもわかります。" },
      { t: "傘を持っていなかった生徒が、ほかにいた。", why: "(1) から受ける感じです。(1) は「傘を持っていた生徒」を選び出しているので、持っていない生徒もいたと考えられます。" },
      { t: "生徒は、だれも傘を持っていなかった。", why: "stayed dry は「ぬれないままだった」です。(2) にも had umbrellas とあります。" } ] },
    { type: "word", q: "「だれが電話をかけてきても、私は留守だと言ってください」 w で始まる 1 語を入れなさい。 (　) calls, say that I am out.", ans: ["whoever"], to: 7,
      traps: [["who", "「たとえだれが〜でも」の意味にするには、ever が要ります。"], ["whomever", "calls の主語の代わりなので、目的語の形の whomever は使いません。"], ["whenever", "calls の主語が欠けています。whenever を使うなら、whenever someone calls とします。"], ["whatever", "電話をかけてくるのは人です。whatever は物や事がらに使います。"]],
      after: "whoever が calls の主語の代わりをしています。コンマの後ろの say that I am out が文の骨組みです。No matter who calls と言いかえられます。" },
    { type: "choice", q: "The woman who runs the bakery my father likes used to be a pilot. の意味はどれですか。", to: 8, opts: [
      { t: "父の好きなパン屋を営んでいる女の人は、以前パイロットだった。", ok: true, why: "The woman [who runs the bakery [my father likes]] used to be a pilot. と区切ります。likes の「何を」が空いていて、the bakery がそこに入ります。" },
      { t: "父は、以前パイロットだった女の人が営むパン屋が好きだ。", why: "書かれている事がらは似ていますが、骨組みが違います。文全体の主語は The woman、動詞は used to be です。" },
      { t: "父が好きな女の人は、以前パイロットで、今はパン屋を営んでいる。", why: "my father likes は、すぐ前の the bakery の説明です。父が好きなのは、パン屋です。" },
      { t: "パン屋を営んでいる女の人は、以前パイロットだった父が好きだ。", why: "used to be a pilot の主語を my father と読んでいます。my father の動詞は likes で、そこで説明が終わります。" } ] }
  ],

  kyote: [
    { id: "kasa", title: "船着き場の忘れ物", min: 10,
      lead: [
        "You are a volunteer at the lost and found office of a ferry company. The office keeps things that people leave on the ferries and at North Pier. You are reading the rules on the office's website, an email from Aya, a high school student, and a list of umbrellas.",
        "**Rules for Passengers**",
        "(1) The list on our website does not show everything we know about an item. To get your item back, tell us something about it that is not on the list.",
        "(2) If you cannot come to the office, you can send someone else. The person you send must bring a letter that you have signed.",
        "(3) We keep each item for 30 days. After that, we sell the items that nobody has asked for.",
        "**Email from Aya**",
        "Hello,",
        "I am looking for an umbrella that I lost on May 10. It is a black umbrella whose handle is made of wood. My grandfather, who used to repair umbrellas for a living, made the handle for me. On the bottom of it, there is a small star that he cut into the wood with a knife.",
        "That afternoon, I took the 4:30 ferry from North Pier with a friend. I had my umbrella in the café where we had tea, and I still had it when we sat down in the waiting room. When we got on the ferry, I was holding a black umbrella, but then I saw that its handle was plastic. What I had picked up in the waiting room was someone else's umbrella!",
        "I live two hours from the pier, so my cousin Ken, who works near it, will visit your office this Saturday. He will also bring the umbrella I took by mistake. I hope you can find the person it belongs to.",
        "Thank you for your help,",
        "Aya" ],
      table: { cap: "Umbrellas found on May 10（この問題のために作った表）", head: ["No.", "Color", "Handle", "Place where it was found"],
        rows: [["1", "black", "wood", "the café at North Pier"], ["2", "black", "wood", "the waiting room at North Pier"], ["3", "black", "wood", "the 2:00 ferry"], ["4", "black", "plastic", "the 4:30 ferry"]] },
      qs: [
        { type: "choice", q: "What do we learn about Aya's grandfather?", to: 6, opts: [
          { t: "Repairing umbrellas was once his job.", ok: true, why: "コンマではさまれた who used to repair umbrellas for a living が、祖父の情報を足しています。for a living は「仕事として」、used to は「以前は〜していた」です。" },
          { t: "He repairs umbrellas at North Pier now.", soto: 1, why: "used to repair は昔のことです。働いていた場所も書かれていません。" },
          { t: "He bought the umbrella for Aya in a shop.", why: "骨組みは My grandfather made the handle for me. です。持ち手を作ってくれた人で、買ったとは書かれていません。" },
          { t: "He lost the umbrella that he had made.", soto: 1, why: "傘をなくしたのは Aya です。an umbrella that I lost とあります。" } ] },
        { type: "choice", q: "What did Aya find out on the ferry?", to: 5, opts: [
          { t: "The umbrella she was holding was not hers.", ok: true, why: "持ち手がプラスチックなのを見て気づきました。What I had picked up … was someone else's umbrella は「私が手に取ったのは、ほかの人の傘だった」です。" },
          { t: "The umbrella she had left in the café was broken.", soto: 1, why: "I had my umbrella in the café [where we had tea] とあります。喫茶店では自分の傘を持っていて、こわれた話もありません。" },
          { t: "The friend who was with her had taken her umbrella.", why: "傘を取りちがえたのは Aya です。What I had picked up の主語は I です。" },
          { t: "The handle that her grandfather made had changed color.", soto: 1, why: "持ち手は、色が変わったのではありません。木とプラスチックなので、別の傘です。" } ] },
        { type: "choice", q: "Which umbrella on the list is most likely Aya's?", to: 2, opts: [
          { t: "Umbrella 2", ok: true, why: "whose handle is made of wood から、持ち手は木です。What I had picked up in the waiting room から、待合室で取りちがえ、自分の傘をそこに置いてきたとわかります。両方に合うのは 2 番です。" },
          { t: "Umbrella 1", soto: 1, why: "喫茶店を出た後、待合室で座ったときにも、自分の傘を持っていました。喫茶店に忘れたのではありません。" },
          { t: "Umbrella 3", soto: 1, why: "色と持ち手は合いますが、Aya が乗ったのは 4:30 の船です。" },
          { t: "Umbrella 4", why: "乗った船は合いますが、持ち手がプラスチックです。" } ] },
        { type: "choice", q: "Which information in the email will help you most to make sure that the umbrella is Aya's?", to: 0, opts: [
          { t: "the star that is cut into its handle", ok: true, why: "規則 (1) は something about it [that is not on the list] で、「一覧にのっていないこと」です。表にないのは、星の印だけです。" },
          { t: "the material that its handle is made of", why: "表の Handle の列にのっています。一覧を見た人なら、だれでも言えます。" },
          { t: "the color that Aya remembers", why: "表の Color の列にのっています。しかも、4 本とも黒です。" },
          { t: "the place where Aya sat before she took the ferry", why: "待合室は、表の見つかった場所の列にのっています。that is not on the list の not を読み落としています。" } ] },
        { type: "choice", q: "What should Ken bring to the office on Saturday?", to: 1, opts: [
          { t: "a letter Aya has signed and the umbrella she took by mistake", ok: true, why: "規則 (2) の a letter [that you have signed] の you は、傘をなくした本人、つまり Aya です。もう 1 つは the umbrella [I took by mistake] で、took の「何を」が空いています。" },
          { t: "a letter Aya has signed and the umbrella her grandfather worked on", why: "手紙は合っています。祖父が持ち手を作った傘は、Ken がこれから受け取るものです。" },
          { t: "a letter he has signed and the umbrella Aya took by mistake", why: "傘は合っています。that you have signed の you は、来られない本人です。代わりに来る Ken は、The person [you send] に当たります。" },
          { t: "a letter he has signed and the umbrella her grandfather worked on", why: "2 つとも違います。署名をするのは Aya で、祖父が持ち手を作った傘は、事務所で受け取るものです。" } ] }
      ] },

    { id: "kabe", title: "古い壁に残る文字", min: 11,
      lead: [
        "Your class is going to talk about what to do with an old sign in your town. To get ready, you are reading an article and three comments on a website.",
        "**Words on Old Walls**",
        "In many old towns, there are brick walls with words that have almost disappeared. They are advertisements, or ads, that painters made by hand, often about a hundred years ago. Many are for shops and products that no longer exist. People call them “ghost signs.”",
        "On walls that stood in busy places, a new ad was often painted over the old one. The two layers of paint are now disappearing at different speeds, so you can sometimes read words from both. Other signs were hidden for years by buildings that went up right next to them. When such a building is pulled down, the sign that it was hiding can be surprisingly clear. For years, the building kept the sunlight away from it.",
        "What should a town do with a sign whose words are hard to read? Some towns paint it again. A designer in the United States found another way. He studies old photographs to learn what the sign looked like when it was new. Then he shows those words and colors on the wall with light. When the light goes off, the wall is just as it was before.",
        "**Comments**",
        "**Olga**: I teach history. A ghost sign that has been painted again is just a new sign. What I love is the marks that years of sun and rain have left on it. Every town should take photographs of its signs now. If the words disappear one day, that is part of their story, too.",
        "**Ben**: I am a painter. The people who made these ads wanted them to be read, so a sign that nobody can read is not doing its job. First, take a photograph that shows every mark on it. Then paint it again in the colors it had when it was new.",
        "**Kumi**: The town where my grandmother lives painted an old soap ad again last year. Children who used to walk past it now stop and ask her about it. It is the most beautiful wall in the town." ],
      qs: [
        { type: "choice", q: "Why can you read words from two ads on some walls?", to: 8, opts: [
          { t: "The older ad can be seen through the newer one that was painted over it.", ok: true, why: "a new ad was often painted over the old one と、The two layers of paint are now disappearing at different speeds を合わせます。上の新しい広告が薄くなると、下の古い字が見えてきます。" },
          { t: "Two shops that shared a wall painted their ads next to each other.", soto: 1, why: "over the old one は「古い広告の上に重ねて」です。横に並べたとは書かれていません。" },
          { t: "Painters wrote the same words twice so that they would last longer.", soto: 1, why: "重ねて書かれたのは、別の新しい広告です。同じ言葉を 2 度書いたとは書かれていません。" },
          { t: "A building that hid one of the ads was pulled down.", soto: 1, why: "建物に隠れていたのは Other signs、つまり別の看板の話です。2 つの広告が重なって見える理由ではありません。" } ] },
        { type: "choice", q: "According to the article, which sign may be clear even today?", to: 0, opts: [
          { t: "one that another building hid for many years", ok: true, why: "the sign [that it was hiding] can be surprisingly clear とあります。it は取り壊された建物で、hiding の「何を」が空いています。日光が当たらなかったので、文字がよく残ります。" },
          { t: "one that has always been in the sun", soto: 1, why: "向きが逆です。the building kept the sunlight away from it が、よく残った理由です。" },
          { t: "one that had a new ad painted over it", soto: 1, why: "重ねて書かれた看板は、2 つの広告の字がいっしょに見えると書かれています。はっきり残るという話ではありません。" },
          { t: "one that was made for a shop that no longer exists", soto: 1, why: "Many are for shops and products that no longer exist は、多くの看板に当てはまることです。はっきり残る理由になりません。" } ] },
        { type: "choice", q: "One opinion in Kumi's comment is that the wall ＿＿.", to: 1, opts: [
          { t: "is the most beautiful one in the town", ok: true, why: "beautiful は、見る人によって変わる評価です。ほかの人は、別の壁を選ぶかもしれません。opinion（意見）に当たります。" },
          { t: "is in the town where her grandmother lives", soto: 1, why: "本文と合っていますが、確かめられる事実です。聞かれているのは、意見のほうです。" },
          { t: "has a soap ad that was painted again last year", soto: 1, why: "本文と合っていますが、いつ何をしたかという事実です。意見ではありません。" },
          { t: "is one that children used to stop and look at", why: "向きが逆です。Children [who used to walk past it] now stop なので、以前は通り過ぎていました。事実としても合いません。" } ] },
        { type: "choice", q: "Both Olga and Ben think that ＿＿.", to: 5, opts: [
          { t: "photographs of old signs should be taken", ok: true, why: "Olga は Every town should take photographs of its signs now、Ben は First, take a photograph と言っています。塗り直すかどうかでは反対ですが、写真を残すことは同じです。" },
          { t: "a sign that nobody can read is not doing its job", soto: 1, why: "Ben だけの考えです。Olga は、文字が消えることも that is part of their story と受け入れています。" },
          { t: "what makes a sign good is the marks left by sun and rain", why: "What I love is the marks … と言うのは Olga だけです。Ben は、新しかったときの色に塗り直そうと言っています。" },
          { t: "a sign that has been painted again is just a new sign", soto: 1, why: "Olga だけの考えです。Ben は、塗り直すことをすすめています。" } ] },
        { type: "choice", q: "Which is the best reason why Olga might like the designer's way?", to: 5, opts: [
          { t: "It does not change what is on the wall.", ok: true, why: "Olga が大切にするのは、日光と雨が残した跡です。the wall is just as it was before とあり、光なら跡が残ります。what is on the wall は「壁にあるもの」です。" },
          { t: "It gives the wall new paint that looks old.", soto: 1, why: "デザイナーが使うのは光で、ペンキは塗りません。新しいペンキは、Olga がいやがるものです。" },
          { t: "It keeps the words from disappearing.", soto: 1, why: "光が消えれば、壁は元のままです。文字が消えていくのは止まりません。Olga は、消えることも話の一部だと言っています。" },
          { t: "It lets people see signs that photographs cannot show.", soto: 1, why: "He studies old photographs とあり、もとになるのは写真です。写真に写らないものを見せるのではありません。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、内容に合う選択肢を選びます。二次の和訳では、説明がどの名詞にかかるかを、自分の訳で示します。説明を付ける名詞を 1 つ間違えると、文全体の意味が変わります。まず [ ] で区切り、空いた所に先行詞を戻してから訳を書きます。題には、比べる文や、would を使った仮定の文も出てきます。難しければ、単元『比較』『仮定法』を学んでから戻ってきてもかまいません。",
    ids: ["pizza", "snow", "seed", "noon", "juunin"],
    bridge: [
      { type: "choice", q: "文全体の主語の中心と動詞の組はどれですか。 The path by which the villagers once carried salt over the mountains is now a road on which few drivers ever stop.", to: 3, opts: [
        { t: "path と is", ok: true, why: "The path [by which the villagers once carried salt over the mountains] is now a road [on which few drivers ever stop]. と区切ります。「かつて村人たちが塩を運んで山を越えた道は、今では、車を止める人もめったにいない道路だ」という文です。" },
        { t: "villagers と carried", why: "by which で始まる説明の中の主語と動詞です。もとの文は The villagers once carried salt over the mountains by the path. です。" },
        { t: "mountains と is", why: "is のすぐ前の名詞に飛びついた読みです。mountains は複数なので、is とも合いません。" },
        { t: "drivers と stop", why: "on which で始まる説明の中の主語と動詞です。a road がどんな道路かを表しています。" } ] },
      { type: "choice", q: "that が受けている語はどれですか。 There was a silence in the room that none of us knew how to break.", to: 8, opts: [
        { t: "a silence", ok: true, why: "空いているのは break の「何を」です。break a silence で「沈黙を破る」となります。「部屋には、だれも破り方のわからない沈黙があった」という文です。" },
        { t: "the room", why: "that のすぐ前にありますが、break に戻すと「部屋を壊す」となり、silence の話とつながりません。in the room は、間に入った「どこで」です。" },
        { t: "us", why: "us は none of us という主語の一部です。that の後ろにあるので、先行詞にはなりません。" },
        { t: "受ける語はなく、「〜ということ」を表す", why: "「〜ということ」の that なら、後ろの文に欠けた所はありません。ここでは break の目的語が欠けています。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 He sold the one painting that he knew his daughter had always loved.", to: 8, opts: [
        { t: "彼は、娘がずっと好きだったと知っている、ただ 1 枚の絵を売った。", ok: true, why: "he knew をいったん外すと、the one painting that his daughter had always loved が見えます。loved の「何を」が空いていて、the one painting がそこに入ります。he knew は「〜と彼が知っている」と戻します。" },
        { t: "彼は、自分がよく知っている、娘をかいた絵を 1 枚売った。", why: "that の説明を he knew で切っています。その後ろの had always loved が訳に出ていません。娘をかいた絵とも書かれていません。" },
        { t: "彼は、娘をずっと愛していたと気づき、1 枚の絵を売った。", why: "had always loved の主語は his daughter です。「彼が娘を」と読むと、主語と目的語が逆になります。" },
        { t: "彼が売った 1 枚の絵を、娘はずっと前から知っていた。", why: "knew の主語は he です。文全体の動詞は sold なので、「彼は売った」が骨組みです。" } ] },
      { type: "choice", q: "what の後ろに名詞が続いて、「〜するすべての（名詞）」を表すことがあります。what little は「少ないながらも、あるだけ全部の」です。正しい訳はどれですか。 She spent what little money she had on a map of a country she would never see.", to: 5, opts: [
        { t: "彼女は、わずかな持ち金をすべて使って、自分が決して目にすることのない国の地図を買った。", ok: true, why: "what little money she had が spent の目的語です。spend A on B は「A を B に使う」です。a country の後ろには which か that が省かれていて、see の「何を」が空いています。" },
        { t: "彼女は、持っているお金をほんの少し使って、自分が決して目にすることのない国の地図を買った。", why: "little は、持っていたお金の額が少ないことを表しています。使ったのは、その全部です。" },
        { t: "彼女は、地図に使うお金がどれほど少ないかを知り、その国を見ることをあきらめた。", why: "what を「どれほど」とたずねる語として読んでいます。spent の目的語は「お金」です。「あきらめた」に当たる語もありません。" },
        { t: "彼女は、わずかな持ち金をすべて使ったが、行きたい国の地図は見つからなかった。", why: "she would never see は a country の説明です。空いているのは see の後ろで、見ないのは国です。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 The old man had grown up speaking a language in which there is no word for “goodbye,” which may be why he never said it to us.", to: 6, opts: [
        { t: "老人は、「さようなら」に当たる語のない言葉を話して育った。私たちに一度もそう言わなかったのは、そのためかもしれない。", ok: true, why: "in which は a language の説明で、「その言葉には〜がない」です。コンマの後ろの which は、前の内容全体を受けています。which may be why … は「それが、…の理由かもしれない」です。" },
        { t: "老人は、「さようなら」に当たる語のない言葉を話して育った。それなのに、なぜその言葉を使わないのかを、私たちに一度も話さなかった。", why: "why を never said の目的語として読んでいます。said の目的語は it（さようなら）です。why he never said it が「言わなかった理由」というまとまりです。" },
        { t: "老人は、一度も私たちに言わなかったが、「さようなら」に当たる語のない言葉を話して育ったのかもしれない。", why: "may の置き場所が違います。言い切っているのは育った言葉のことで、「かもしれない」が付くのは理由のほうです。" },
        { t: "老人は、「さようなら」という語の意味を知らずに育った。だから、私たちに理由をたずねることもなかったのかもしれない。", why: "a language in which there is no word for … は「〜に当たる語がない言葉」です。語の意味を知らないとは書かれていません。said は「たずねる」でもありません。" } ] }
    ]
  },

  miss: [
    ["the man who he lives next door と、もとの代名詞を残す", "who が he の代わりをしているので、he を消します。the man who lives next door です。", 0],
    ["「私が作ったケーキ」を the cake I made it と書く", "The cake が made の「何を」に当たります。it を消して、the cake I made とします。", 1],
    ["The boy lives here is Ken. と、主語の代わりをする語を省く", "関係代名詞を省けるのは、ふつう、目的語の代わりをするときだけです。The boy who lives here is Ken. とします。", 1],
    ["「父親がパイロットの友人」を a friend who father is a pilot と書く", "「その人の父親」なので、持ち主を表す whose を使います。a friend whose father is a pilot です。", 2],
    ["「彼が住んでいる家」を the house he lives と書く", "もとの文は He lives in the house. です。the house he lives in と in を残すか、the house where he lives とします。", 3],
    ["場所の名詞の後ろは、いつも where だと思う", "後ろに欠けた名詞があるかを見ます。the town which I visited は visited の目的語が欠けているので、which か that です。", 4],
    ["the thing what I want と、名詞の後ろに what を置く", "what は the thing which を 1 語にした形です。what I want か、the thing (that) I want とします。", 5],
    ["コンマの後ろに that を使い、Kyoto, that has many temples と書く", "コンマを付けて情報を足すときは which や who を使います。Kyoto, which has many temples, … とします。", 6]
  ]
});
}
