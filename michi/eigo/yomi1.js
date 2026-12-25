/* 英語 長い一文を読む。英文、設問、解説はすべて自作。語法と事実の確かめは review/michi-eigo-yomi1.md */
{
const { make, seg } = FIGS.kit;

/* 文の修飾をたたむと骨組みが残り、開くと戻る。{n …} は n 回目にたたむかたまり、s: v: o: は骨組みの印 */
FIGS.hone = host => {
  const EX = {
    a: { en: "The s:boats {3 painted by the children last summer {2 in the colors {1 they had chosen themselves}}} now v:carry o:visitors {4 from the harbor to the island every morning}.",
      ja: ["子どもたちが去年の夏、自分たちで選んだ色で塗った船が、今では毎朝、港から島へ客を運んでいる。", "子どもたちが去年の夏、その色で塗った船が、今では毎朝、港から島へ客を運んでいる。", "子どもたちが去年の夏に塗った船が、今では毎朝、港から島へ客を運んでいる。", "船が、今では毎朝、港から島へ客を運んでいる。", "船が、今では客を運んでいる。"] },
    b: { en: "The s:letters {3 written by the sailors {2 who spent that winter on the island}} v:are_kept {4 in a small room {1 at the back of the town library}}.",
      ja: ["その冬を島で過ごした水夫たちが書いた手紙は、町の図書館の奥にある小さな部屋に保管されている。", "その冬を島で過ごした水夫たちが書いた手紙は、小さな部屋に保管されている。", "水夫たちが書いた手紙は、小さな部屋に保管されている。", "手紙は、小さな部屋に保管されている。", "手紙は、保管されている。"] },
    c: { en: "{4 When the snow melts in spring,} the s:river {3 that runs behind our school} v:fills {2 with clear cold water} and v:carries_down o:branches {1 broken by the winter storms}.",
      ja: ["春に雪がとけると、私たちの学校の裏を流れる川は、澄んだ冷たい水でいっぱいになり、冬の嵐で折れた枝を運んでくる。", "春に雪がとけると、私たちの学校の裏を流れる川は、澄んだ冷たい水でいっぱいになり、枝を運んでくる。", "春に雪がとけると、私たちの学校の裏を流れる川は、いっぱいになり、枝を運んでくる。", "春に雪がとけると、川は、いっぱいになり、枝を運んでくる。", "川は、いっぱいになり、枝を運んでくる。"] } };
  /* 語とたたみ印の並びに直す。g は、その語を包むかたまりの番号 */
  const parse = s => { const out = [], g = []; for (const m of s.matchAll(/\{(\d) |(\})|([^\s{}]+)/g)) { if (m[1]) { out.push({ pill: +m[1], g: [...g] }); g.push(+m[1]); } else if (m[2]) g.pop(); else { const r = m[3].match(/^([svo]):(.*)$/); out.push({ t: (r ? r[2] : m[3]).replace("_", " "), role: r ? r[1] : "", g: [...g], tight: /^[.,]$/.test(m[3]) }); } } return out; };
  for (const k in EX) EX[k].tok = parse(EX[k].en);
  const Z = 16, GAP = 5, PILL = 24, LH = 41, FAM = '"Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", sans-serif', fnt = b => (b ? "bold " : "") + Z + "px " + FAM; let mx;
  const wide = T => { mx ||= document.createElement("canvas").getContext("2d"); mx.font = fnt(!!T.role); return T.pill ? PILL : mx.measureText(T.t).width; };
  const shown = (T, k) => T.g.every(n => n > k) && (!T.pill || T.pill <= k);
  const lay = (tok, k, w) => { let px = 4, line = 0; const P = tok.map(T => { if (!shown(T, k)) return null; const tw = wide(T); if (T.tight) px -= GAP; else if (px + tw > w - 4) { px = 4; line++; } const p = { x: px, y: 18 + line * LH, w: tw }; px += tw + GAP; return p; }); return { P, lines: line + 1 }; };
  const mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k), names = { s: "S", v: "V", o: "O" };
  return make(host, { id: "hone", label: "英文の説明のかたまりを順にたたみ、骨組みを残す図", h: w => Math.max(...Object.values(EX).map(E => lay(E.tok, 0, w).lines)) * LH + 6, state: { ex: "a", t: 0 },
    controls: [
      { type: "choice", id: "ex", label: "文", options: [["a", "船"], ["b", "手紙"], ["c", "川"]] },
      { id: "t", label: "たたむ", min: 0, max: 4, step: .05, fmt: v => ["もとの文", "1 か所", "2 か所", "3 か所", "骨組み"][Math.round(v)] }],
    draw(x, w, h, st, c) {
      const { tok } = EX[st.ex], a = Math.floor(st.t), b = Math.ceil(st.t), k = ease(st.t - a), A = lay(tok, a, w).P, B = lay(tok, b, w).P, base = x.font;
      /* 前半で、たたむ語を消す。後半で、残る語を行の並びにそって詰める。左の端を出た語は、前の行の右の端から入る */
      const line = p => Math.round((p.y - 18) / LH) * w + p.x, u1 = Math.min(1, k * 2), u2 = ease(Math.max(0, k * 2 - 1));
      const put = (T, X, Y, tw) => { x.textAlign = "left";
        if (T.pill) { x.beginPath(); x.roundRect(X, Y - 9, PILL, 18, 9); x.fillStyle = c.wash; x.fill(); x.strokeStyle = c.sub; x.lineWidth = 1; x.stroke(); x.fillStyle = c.sub; for (const d of [-5, 0, 5]) { x.beginPath(); x.arc(X + PILL / 2 + d, Y, 1.5, 0, 7); x.fill(); } return; }
        x.font = fnt(!!T.role); x.fillStyle = T.role || !T.g.length ? c.ink : c.sub; x.fillText(T.t, X, Y); if (T.role) { seg(x, [X, Y + 11], [X + tw, Y + 11], c.red, 2.5); x.font = "bold 12px " + FAM; x.fillStyle = c.red; x.textAlign = "center"; x.fillText(names[T.role], X + tw / 2, Y + 20); } };
      tok.forEach((T, i) => { let p = A[i]; const q = B[i]; if (!p && !q) return; if (!q) { x.globalAlpha = 1 - u1; if (u1 < 1) put(T, p.x, p.y, p.w); x.globalAlpha = 1; return; }
        x.globalAlpha = p ? 1 : u2; if (!p) p = A[tok.findIndex((U, j) => j > i && A[j])] || q; const L = mix(line(p), line(q), u2), n = Math.floor(L / w), X = L - n * w, Y = 18 + n * LH;
        put(T, X, Y, q.w); if (X + q.w > w) put(T, X - w, Y + LH, q.w); x.globalAlpha = 1; });
      x.font = base; x.textAlign = "left";
    },
    read(st) { return EX[st.ex].ja[Math.round(st.t)]; } });
};
FIG_TASKS.hone = ["「船」を右の端までたたみ、残った語だけで文になっているかを確かめる", "右の端から少しずつ戻し、開いたかたまりが、日本語の訳のどこに入るかを見る"];

/* 英語の順に取った意味のかたまりを、日本語の順に並べかえる */
FIGS.narabekae = host => {
  const EX = {
    u: { row: [["I", "私は"], ["still have", "今も持っている"], ["the letter", "手紙を"], ["my uncle sent me from the ship", "おじが船から送ってくれた"], ["when he crossed the ocean", "海を渡ったときに"], ["for the first time.", "初めて"]], up: [[5, 1], [4, 2], [3, 3], [2, 4]],
      end: "「私は、おじが初めて海を渡ったときに船から送ってくれた手紙を、今も持っている」 後ろの 4 つが前へ出て、2 つ目から後ろが逆の順になりました。" },
    m: { row: [["She gave the boy a map,", "彼女は男の子に地図をあげた"], ["which he folded into a hat", "男の子はそれを折って帽子にし"], ["and wore", "かぶっていた"], ["until it began to rain.", "雨が降りだすまで"]], up: [[3, 2]],
      end: "「彼女は男の子に地図をあげた。男の子はそれを折って帽子にし、雨が降りだすまでかぶっていた」 コンマで切ると、前へ出るのは 1 つだけです。" } };
  /* up は、前へ出すかたまりと行き先。1 つずつ順に動かす */
  for (const E of Object.values(EX)) { let o = E.row.map((_, i) => i); E.at = [o]; for (const [i, to] of E.up) { o = o.filter(j => j !== i); o.splice(to, 0, i); E.at.push(o); } }
  const ease = k => k * k * (3 - 2 * k), RH = 40;
  return make(host, { id: "narabekae", label: "英語の順に並んだ意味のかたまりが、日本語の順に並びかわる動き", h: 6 * RH + 22, state: { ex: "u", t: 0 },
    controls: [
      { type: "choice", id: "ex", label: "文", options: [["u", "後ろから戻す"], ["m", "コンマで切る"]] },
      { id: "t", label: "並べかえる", min: 0, max: 1, step: .02, fmt: v => v < .02 ? "英語の順" : v > .98 ? "日本語の順" : "途中" }],
    draw(x, w, h, st, c) {
      const { row, up, at } = EX[st.ex], T = st.t * up.length, a = Math.min(up.length - 1, Math.floor(T)), k = ease(T - a), base = x.font, font = (n, b) => { x.font = (b ? "bold " : "") + base.replace(/^[^\d]*[\d.]+px/, n + "px"); }, bw = Math.min(w - 40, 330);
      font(12); x.textAlign = "left"; x.fillStyle = c.sub; x.fillText("番号は、英語を読む順", 4, 9);
      const now = up[a][0], done = i => up.findIndex(u => u[0] === i) >= 0 && up.findIndex(u => u[0] === i) < T;
      for (const i of [...row.keys()].sort((p, q) => (p === now) - (q === now))) { const r = row[i], y0 = at[a].indexOf(i), y = 20 + (y0 + (at[a + 1].indexOf(i) - y0) * k) * RH, d = done(i), bx = 4 + (i === now ? Math.sin(Math.PI * k) * 28 : 0);
        x.beginPath(); x.roundRect(bx, y, bw, RH - 5, 6); x.fillStyle = c.paper; x.fill(); if (d) { x.fillStyle = c.redfill; x.fill(); } x.strokeStyle = d ? c.red : c.line; x.lineWidth = d ? 1.6 : 1.2; x.stroke();
        font(14, true); x.fillStyle = d ? c.red : c.sub; x.textAlign = "center"; x.fillText(i + 1, bx + 14, y + 17.5); x.textAlign = "left"; x.fillStyle = c.ink; font(14, true); x.fillText(r[1], bx + 30, y + 11); font(12); x.fillStyle = c.sub; x.fillText(r[0], bx + 30, y + 26); }
      x.font = base; x.textAlign = "left";
    },
    read(st) { return st.t > .98 ? EX[st.ex].end : st.ex === "u" ? "英語は、大事なことを先に言い、説明を後ろに足していきます。" : "コンマの後ろは、前の文に情報を足しています。"; } });
};
FIG_TASKS.narabekae = ["「後ろから戻す」をゆっくり動かし、後ろのかたまりから順に前へ出ることを確かめる", "「コンマで切る」でも同じことをして、前へ出た数を比べる"];

MICHI.add({
  sub: "eigo", id: "yomi1", name: "長い一文を読む", course: "英文を読む", order: 110, need: ["juntai", "goku"],
  goal: "30 語をこえる英文でも、動詞を数えて骨組みを出し、and や that の働きを決めてから、自然な日本語の順に訳せるようになる。",

  lesson: [
    { name: "動詞を先に数える",
      body: [
        "長い英文を前から 1 語ずつ日本語にしていくと、途中で話がつながらなくなります。先に文の動詞を全部見つけ、いくつあるかを数えます。これが、読む手順の 1 つ目です。",
        "The girl who lives above the bakery says that she never needs an alarm clock because the smell of bread wakes her before the sun comes up. を見ます。文の動詞は lives、says、needs、wakes、comes の 5 つです。",
        "動詞が 2 つ以上あるのは、つなぐ語があるからです。who や what などの関係詞、why や how で始まるまとまりのほかに、that、because、when、if、before なども文と文をつなぎます。この文のつなぐ語は who、that、because、before の 4 つです。",
        "動詞ははじめに 1 つあり、動詞を連れたつなぐ語が 1 つ増えるたびに、1 つ増えます。そこで、**文の動詞の数＝つなぐ語の数＋1** をめやすにします。",
        "数えないものもあります。to do、doing、done だけの形は、文の動詞ではありません。before dawn（夜明け前に）や while waiting（待つ間に）のように、後ろに文の動詞がなければ、before や while も数えません。and、but、or は、文と文、動詞と動詞を結ぶときだけ数えます。that 〜 and that 〜 のように、同じつなぐ語で始まるまとまりを結ぶ and は、数えません。",
        "動詞のほうが多くて数が合わないときは、たいてい、which や that が省かれているか、過去分詞を文の動詞に数えています。この式は、見落としに気づくための手がかりです。同じ動詞が省かれた文、途中に別の文が割り込んだ文、セミコロン（;）で 2 つの文をつないだ文では、合わないことがあります。そのときは、動詞を 1 つずつ主語と組にして確かめます。",
        "つなぐ語が連れている動詞を、1 つずつ外します。who の lives、that の needs、because の wakes、before の comes を外すと、says が残ります。これが文全体の動詞で、骨組みは The girl says that … です。「パン屋の上に住む女の子は、日がのぼる前にパンのにおいで目が覚めるので、目覚まし時計は要らないと言っている」となります。" ],
      ex: { q: "動詞とつなぐ語を数えて、文全体の動詞を答え、日本語にしなさい。 The notebook my grandfather carried in his coat pocket until he retired was full of drawings of birds he had seen on his way to work.",
        steps: [
          ["carried、retired、was、had seen", "文の動詞は 4 つです。had seen は 2 語で 1 つと数えます。"],
          ["つなぐ語は until だけ", "動詞が 4 つなら、つなぐ語は 3 つ要ります。あと 2 つが省かれています。"],
          ["The notebook [(which) my grandfather carried …]", "名詞のすぐ後ろに、別の主語と動詞が続いています。省かれた所の 1 つ目です。"],
          ["birds [(which) he had seen …]", "ここも同じ形です。これで、つなぐ語が 3 つそろいました。"],
          ["The notebook was full of drawings", "つなぐ語が連れている carried、retired、had seen を外すと、was が残ります。"] ],
        a: "文全体の動詞は was。「祖父が仕事をやめるまで上着のポケットに入れて持ち歩いていた手帳には、仕事へ行く途中で見かけた鳥の絵が、いっぱいにかいてあった」" },
      check: { type: "num", q: "次の英文に、文の動詞はいくつありますか。had flown のような 2 語の動詞は 1 つと数えます。 When the teacher asked why the window was open, the boy sitting by the door said that a bird had flown in and that he had let it out.", ans: 5, tol: 0, to: 0,
        traps: [[6, "sitting を数えていませんか。前に be 動詞がない ing の形で、the boy を説明しています。"], [4, "1 つ見落としています。why の後ろの was や、2 つ目の that の後ろの had let も数えます。"], [7, "had flown と had let を、それぞれ 2 つに数えていませんか。2 語で 1 つの動詞です。"], [8, "had flown と had let は、それぞれ 2 語で 1 つです。sitting は、前に be 動詞がないので数えません。"]],
        after: "asked、was、said、had flown、had let の 5 つです。つなぐ語は When、why、that、that の 4 つで、4＋1＝5 と合います。この and は that で始まるまとまりどうしを結んでいるので、数えません。文全体の動詞は said です。" } },

    { name: "主語の終わりを見つけ、骨組みを出す",
      body: [
        "The boats painted by the children last summer in the colors they had chosen themselves now carry visitors from the harbor to the island every morning. を読みます。主語は The boats から始まります。どこで終わるでしょうか。",
        "主語のかたまりは、文全体の動詞の前で終わります。The boats のような名詞のすぐ後ろに、前置詞、関係詞、to do、doing、done が来たら、説明の始まりです。そこでかっこを開け、文全体の動詞の前で閉じます。",
        "painted は、「塗った」という過去形にも見えます。ed の形は、3 つのことで確かめます。(1) 動詞の数は合うか。(2) 後ろに「何を」があるか。(3) 前の名詞は「する」側か、「される」側か。",
        "ここでは、つなぐ語は colors の後ろに省かれた which だけなので、文の動詞は had chosen と carry の 2 つで足ります。painted の後ろに「何を」はなく、船は塗られる側です。painted は「塗られた」という過去分詞で、The boats の説明です。",
        "かっこの中身をたたむと、The boats now carry visitors.（船が、今では客を運んでいる）が残ります。これが骨組みです。はじめに骨組みだけを訳し、かっこを外側から 1 つずつ開いて、訳に足していきます。" ],
      fig: "hone",
      ex: { q: "骨組みを抜き出してから、日本語にしなさい。 The man hired to count the passengers on the last train of the day found that nobody got off at the station where he was waiting.",
        steps: [
          ["found、got、was waiting", "つなぐ語は that と where の 2 つなので、文の動詞は 3 つです。hired を足すと 4 つになり、数が合いません。"],
          ["The man [hired to count … of the day]", "男は「雇われる」側です。hired は過去分詞で、found の前までが説明です。"],
          ["The man found that nobody got off", "これが骨組みです。「男は、だれも降りないことを知った」となります。"],
          ["the station [where he was waiting]", "最後に、かっこの中を開いて足します。"] ],
        a: "骨組みは The man found that nobody got off。「その日の最終列車の乗客を数えるために雇われた男は、自分が待っていた駅では、だれも降りないことを知った」" },
      check: { type: "choice", q: "文全体の動詞はどれですか。 The songs recorded in the village before the valley was flooded were played last night for the grandchildren of the people who had sung them.", to: 1, opts: [
        { t: "were played", ok: true, why: "The songs [recorded in the village [before the valley was flooded]] were played … と区切ります。「谷が水に沈む前に村で録音された歌が、昨夜、それを歌った人たちの孫のために流された」です。" },
        { t: "recorded", why: "歌は「録音される」側です。recorded は過去分詞で、The songs を説明しています。" },
        { t: "was flooded", why: "接続詞 before が連れている動詞です。主語は the valley です。" },
        { t: "had sung", why: "who が連れている動詞です。the people を説明しています。" } ] } },

    { name: "and が結ぶものは、後ろの形で決める",
      body: [
        "She learned to read the sky from her grandfather, who had fished on that coast for fifty years, and to turn back when it began to change. の and は、何と何を結んでいるでしょうか。",
        "and のすぐ前は fifty years ですが、いちばん近い語が相手とは限りません。先に、and のすぐ後ろの形を見ます。**手順 1** 後ろの形を言う。ここでは to turn という to do です。**手順 2** 前へさかのぼって、同じ形をさがす。to read があります。**手順 3** 両方を同じ場所に入れて、意味が通るかを確かめる。",
        "She learned [to read the sky …] and [to turn back …] とつながり、「空の読み方と、空が変わり始めたら引き返すことを学んだ」となります。",
        "but と or も同じです。not A but B（A でなく B）では、A と B の形がそろいます。He went to the harbor not to buy fish but to hear the news. は、to buy fish と to hear the news が組です。「魚を買うためでなく、知らせを聞くために港へ行った」となります。",
        "3 つ以上を並べるときは、A, B, and C とコンマを使います。A、B、C が文の動詞なら、このコンマも and と同じように、つなぐ語 1 つに数えます。",
        "and の後ろの形が前に見つからないときは、and の後ろに割り込みがないかを見ます。and, to our surprise, left では、コンマにはさまれた所を飛ばして、left が後ろの形です。" ],
      ex: { q: "2 つの and が結んでいるものをそれぞれ答えてから、日本語にしなさい。 My aunt sold the house and the land around it, gave the money to the school where she had taught for thirty years, and moved to a room above the shoe shop.",
        steps: [
          ["1 つ目の and の後ろは the land", "名詞です。前の名詞 the house と並び、どちらも sold の目的語です。"],
          ["2 つ目の and の後ろは moved", "過去形の動詞です。前へさかのぼると gave と sold があります。"],
          ["had taught は相手にならない", "where が連れている動詞です。形も「had＋過去分詞」で、moved とそろいません。"],
          ["sold …, gave …, and moved …", "主語 My aunt に、3 つの動詞が付いています。"] ],
        a: "1 つ目は the house と the land、2 つ目は sold と gave と moved。「おばは、家とそのまわりの土地を売り、そのお金を、30 年間教えた学校に寄付して、靴屋の上の部屋へ引っ越した」" },
      check: { type: "choice", q: "and が the storm と結んでいるものはどれですか。 The guide told us about the fishermen who had built the church and the storm that had taken half of its roof, but not about the bell.", to: 2, opts: [
        { t: "the fishermen", ok: true, why: "about の後ろに the fishermen … と the storm … の 2 つが並んでいます。「教会を建てた漁師たちのことと、その屋根の半分を奪った嵐のこと」です。" },
        { t: "the church", why: "いちばん近い名詞です。the church と並べると、「漁師たちが教会と嵐を建てた」となり、意味が通りません。" },
        { t: "us", why: "told の後ろに並べると、「案内人が、私たちと嵐に話した」となります。" },
        { t: "The guide", why: "the storm の後ろは that で始まる説明です。文の主語になるなら、the storm に付く文全体の動詞が要ります。" } ] } },

    { name: "割り込みと、名詞の言いかえ",
      body: [
        "The bridge, local people say, was built in a single night by a man who wanted to marry the ferryman's daughter. の local people say は、「語順が動く文」の単元で見た**挿入**です。長い文では、割り込みが主語と動詞を引き離します。主語のすぐ後ろにコンマかダッシュ（—）があったら、対になるもう 1 つをさがし、その先の動詞へつなぎます。ここでは The bridge was built が骨組みです。",
        "割り込みの中の主語や動詞を、骨組みに混ぜないようにします。上の文を「地元の人たちが橋を造った」と読むのは誤りです。動詞を数えるときも、say は別にします。",
        "コンマは、いつも対になるとは限りません。A, B, and C の並びにも、前置きの終わりにも付きます。はさまれた所を外して、前と後ろがつながるかで決めます。はさまれた所が名詞で、前の名詞と「＝」でつながれば、言いかえ（**同格**）です。1 つの文に、割り込みが 2 つ入ることもあります。",
        "訳すときの置き場所は、長さで決めます。短い割り込みは、「地元の人たちの話では、その橋は、渡し守の娘と結婚したかった男が、一晩で造ったのだそうだ」と、文の先頭や終わりに置きます。Mr. Hale, the last keeper of the lighthouse, のような短い言いかえは、「灯台の最後の番人であるヘイルさんは」と名詞の前に入れます。名詞の前に入りきらない長さなら、「ヘイルさんは…で、」と切ります。",
        "ダッシュが 1 つだけなら、その後ろは、前に言ったことの言いかえか、付け足しです。コロン（:）の後ろにも、前に言ったことの中身や説明が来ます。" ],
      ex: { q: "骨組みを抜き出してから、日本語にしなさい。 The piano, a wedding present from my grandfather's brother, had not been opened for years when the boy next door — he was six at the time — knocked and asked if he could try it.",
        steps: [
          ["The piano ＝ a wedding present …", "コンマにはさまれた名詞です。＝を入れて意味が通るので、言いかえです。"],
          ["— he was six at the time —", "ダッシュにはさまれた割り込みです。the boy next door の年を足しています。"],
          ["The piano had not been opened when the boy knocked and asked", "2 つの割り込みを外すと、骨組みが出ます。and は knocked と asked を結んでいます。"],
          ["「結婚祝いだったそのピアノ」「当時 6 歳だった男の子」", "割り込みは、名詞の前に入れると日本語になじみます。"] ],
        a: "「祖父の兄（弟）からの結婚祝いだったそのピアノは、もう何年も開けられていなかった。そんなとき、当時 6 歳だった隣の男の子がドアをたたき、弾いてみてもいいかとたずねた」" },
      check: { type: "choice", q: "骨組みを正しく抜き出しているのはどれですか。 The village doctor, a quiet man who had once wanted to be an actor, was, as all his patients knew, unable to hide bad news from anyone.", to: 3, opts: [
        { t: "The village doctor was unable to hide bad news", ok: true, why: "a quiet man … an actor は The village doctor の言いかえ、as all his patients knew は割り込みです。was の補語は unable です。「村の医者は、昔は俳優になりたいと思っていた物静かな人で、患者がみな知っていたように、悪い知らせをだれにも隠せなかった」となります。" },
        { t: "The village doctor had once wanted to be an actor", why: "had wanted は、who が連れている動詞です。言いかえの名詞 a quiet man の説明の中にあります。" },
        { t: "All his patients knew bad news", why: "as all his patients knew は、コンマにはさまれた割り込みです。knew の後ろの unable とは、コンマで切れています。" },
        { t: "The village doctor was a quiet man", why: "a quiet man は、was より前にある言いかえです。was の後ろへつながるのは unable です。" } ] } },

    { name: "it と that の働きを決める",
      body: [
        "長い文には、that がいくつも出てきます。どれも「〜ということ」と決めずに、1 つずつ、that の前と後ろの 2 か所を見て決めます。",
        "動詞の後ろにあって「主語＋動詞」が続く that は「〜と」です。名詞の後ろなら、that の後ろに空いた所があるかを見ます。the news that surprised us（私たちを驚かせた知らせ）は、surprised の主語が空いているので関係代名詞です。",
        "the news that the bridge had closed（橋が閉鎖されたという知らせ）には、空いた所がないので、「語順が動く文」の単元で見た同格の that です。長い文では、that の節の終わりまで見てから決めます。訳すときは、節の全部を「〜という」で名詞の前に置きます。fact、idea、rumor（うわさ）、fear、belief のような名詞の後ろによく出ます。",
        "It is（was）が前にあれば、その It と組になる that かどうかも確かめます。外して文が残れば**強調構文**（It was in this room that we met.）、残らなければ**形式主語**（It is clear that he lied.）でした。長い文では、It と that の間に説明や割り込みが入ります。それを先にかっこに入れてから、外します。",
        "強調構文を訳すとき、that の後ろが長ければ、「…したのは、〜だ」と後ろから訳すと、「〜だ」が遠くなります。「〜こそが、…した」と、前から訳してもかまいません。" ],
      ex: { q: "3 つの that の働きをそれぞれ答えてから、日本語にしなさい。 It was the silence of the crowd, not the shouting that had come before it, that made the old singer understand that his final concert was over.",
        steps: [
          ["the shouting [that had come before it]", "had come の主語が空いています。1 つ目の that は関係代名詞です。"],
          ["It was the silence …, …, that made", "It was と that を外すと、The silence made the old singer understand … という文が残ります。2 つ目は強調構文の that です。"],
          ["understand [that his final concert was over]", "動詞の後ろで、空いた所がありません。3 つ目は「〜と」の that です。"],
          ["not the shouting …", "コンマにはさまれた割り込みです。「叫び声でなく」と、the silence に並べます。"] ],
        a: "順に、関係代名詞、強調構文、「〜と」。「年老いた歌手に、最後の演奏会が終わったのだとわからせたのは、その前に上がった叫び声でなく、客席の静けさだった」" },
      check: { type: "choice", q: "1 つ目の that は [ア]、2 つ目の that は [イ] である。[ア] と [イ] に入る語の組はどれですか。 The rumor that the old theater would be sold to a company that builds parking lots brought back people who had not bought a ticket for years.", cols: ["ア", "イ"], to: 4,
        opts: [
          { t: ["同格の that", "関係代名詞"], ok: true, why: "1 つ目の後ろは the old theater would be sold … と、空いた所のない文です。The rumor の中身を言っています。2 つ目は builds の主語が空いていて、a company の説明です。「古い劇場が、駐車場を造る会社に売られるといううわさのおかげで、何年も切符を買っていなかった人たちが戻ってきた」となります。" },
          { t: ["同格の that", "同格の that"] }, { t: ["関係代名詞", "関係代名詞"] }, { t: ["関係代名詞", "同格の that"] } ],
        traps: [["ア", "関係代名詞", "1 つ目の後ろを見ます。the old theater would be sold には主語があり、受け身なので「何を」も要りません。空いた所がないので、同格です。"], ["イ", "同格の that", "2 つ目のすぐ後ろは動詞 builds です。主語が空いているので、関係代名詞です。"]] } },

    { name: "語順が動いた文",
      body: [
        "英語の語順が動くのは、長いものを後ろに置きたいときと、前の文とつながる語や、強めたい語を先頭に出すときです。長い文では、動いた主語や目的語が、動詞から遠く離れます。",
        "**目的語が後ろへ移る** The letter made clear why he had left. の made の後ろは、形容詞 clear です。「何を」に当たる why he had left が長いので、clear の後ろに回っています。「手紙で、彼が去った理由がはっきりした」となります。make の後ろにすぐ形容詞が来たら、その後ろに目的語をさがします。",
        "**否定の語、場所、補語が先頭に出る** 「語順が動く文」の単元で見た**倒置**です。長い文では、**手順 1** 先頭のまとまりが、どこで終わるかを決める。その中に別の主語と動詞があれば、かっこに入れる。**手順 2** すぐ後ろが動詞や did、had なら、その後ろの名詞を主語と考える。**手順 3** 動詞の形が、その主語に合うかを確かめる。",
        "On the shelf stood three small clocks. の主語は three small clocks です。Gone are the days when children played in this street.（子どもがこの通りで遊んだ時代は、過ぎ去った）では、the days が主語で、when から後ろはその説明です。",
        "訳すときは、もとの順に戻して意味を取ってから、先に出た語句を先に訳せないかを考えます。not until や only なら「〜してはじめて」、場所なら「〜には、…がある」と、英語の順のまま訳せます。" ],
      ex: { q: "もとの語順を考えて、日本語にしなさい。 Not until the last guest had gone home did she open the letter that had been lying under a cup on the kitchen table since morning.",
        steps: [
          ["Not until … home", "否定の語で始まっています。後ろに did she open とあるので、倒置です。"],
          ["had gone は、until が連れている動詞", "先頭のまとまりは home まで続きます。ここには、文全体の動詞はありません。"],
          ["She did not open the letter until the last guest had gone home.", "もとの順に戻します。「最後の客が帰るまで、手紙を開けなかった」です。"],
          ["「最後の客が帰ってから、やっと」", "not until は、「〜してはじめて」「〜してからやっと」と前から訳すと、流れがよくなります。"] ],
        a: "「最後の客が帰ってからやっと、彼女は、朝から台所のテーブルの、カップの下に置かれたままになっていた手紙を開けた」" },
      check: { type: "choice", q: "hung の主語の中心になる語はどれですか。 Behind the kitchen door of the farmhouse hung the coats of everyone who had ever worked there, including two that nobody had dared to move since the war.", to: 5, opts: [
        { t: "coats", ok: true, why: "文の先頭は前置詞 Behind のかたまりで、hung の前に主語になれる名詞がありません。動詞の後ろの the coats が主語です。「農家の台所のドアの裏には、そこで働いたことのある人全員の上着が掛かっていて、その中には、戦争のときからだれも動かす勇気のなかった 2 着もあった」となります。" },
        { t: "farmhouse", why: "動詞のすぐ前にありますが、前置詞 of の後ろの名詞です。家がドアの裏に掛かることもありません。" },
        { t: "door", why: "前置詞 Behind の後ろの名詞です。Behind から farmhouse までが「どこに」を表しています。" },
        { t: "everyone", why: "前置詞 of の後ろの名詞で、だれの上着かを言っています。掛かっているのは上着です。" } ] } },

    { name: "消えた語を戻す",
      body: [
        "意味の取れない所があったら、知らない構文だと思う前に、語が消えていないかを考えます。「語順が動く文」の単元で見た、省かれた語を戻す読み方を、長い文で使います。",
        "消えた所は、3 つの目印で見つけます。**(1)** 語句が並ぶだけで、間に動詞がない。**(2)** when、though、if などのすぐ後ろに、主語がない。**(3)** 助動詞や to、be 動詞で、急に文が終わる。(1) と (3) は前の文の動詞や補語を写し、(2) は「主語＋be 動詞」を補います。",
        "Some of the letters were addressed to his wife, and others to a woman nobody knew. の others の後ろには、動詞がありません。写すときは、残っている語が、前の文のどの場所に当たるかを先に決めます。others は Some of the letters と、to a woman は to his wife と並んでいます。間にある were addressed が、消えた語です。",
        "「妻あての手紙もあれば、だれも知らない女の人にあてたものもあった」と訳します。Some …, and others … は、「〜もあれば、…もあった」とまとめると、同じ動詞を 2 度訳さずにすみます。" ],
      ex: { q: "消えている語を 2 か所で補ってから、日本語にしなさい。 When asked why he still repaired shoes that nobody came back for, the old man said that a shoe should be ready even if its owner never was.",
        steps: [
          ["When (he was) asked", "asked の前に主語がありません。本体の主語 the old man を he で受けて、he was を補います。たずねられた側です。"],
          ["its owner never was (ready)", "was で文が終わっています。前の a shoe should be ready から、ready を写します。"],
          ["The old man said that …", "文全体の動詞は said です。that の中に、even if（たとえ〜でも）の文が入っています。"] ],
        a: "When he was asked と never was ready。「だれも取りに来ない靴を、なぜまだ直しているのかときかれて、老人は、持ち主の支度がいつまでもできなくても、靴のほうは支度ができていなければならないのだと言った」" },
      check: { type: "choice", q: "others の後ろに消えている語句はどれですか。 Some of the children had drawn the sea as they remembered it, others as they had seen it in books, and one boy, though born on an island, had left his paper blank.", to: 6, opts: [
        { t: "had drawn the sea", ok: true, why: "others は Some of the children と、as they had seen it in books は as they remembered it と並んでいます。間の had drawn the sea が消えています。「記憶のとおりに海をかいた子もいれば、本で見たとおりにかいた子もいて、ある男の子は、島の生まれなのに、紙を白いままにしていた」となります。" },
        { t: "had seen the sea", why: "had seen は、後ろの as が連れている動詞です。補うと「本で見たとおりに海を見た」となります。" },
        { t: "remembered the sea", why: "remembered は、前の as が連れている動詞です。写すのは、Some of the children に付く動詞です。" },
        { t: "had left the paper blank", why: "後ろの one boy に付く動詞です。消えた語は、前に出た部分から写します。" } ] } },

    { name: "名詞を文にほどく",
      body: [
        "「語順が動く文」の単元で見た**名詞構文**を、長い文の中でほどきます。Her refusal to answer は、She refused to answer. に戻し、「彼女が答えようとしなかったこと」と訳します。長い文では、このような名詞に of や that の説明が重なって、主語や目的語が長くなります。",
        "**手順 1** 骨組みを出し、動詞や形容詞からできた名詞に印を付ける。arrival（arrive）、discovery（discover）、loss（lose）、silence（silent）などです。**手順 2** of や 's の付いた名詞が「だれが」か「何を」かを決める。**手順 3** 短い文にして、骨組みの訳の中へ入れる。名詞のまま訳して通じる所は、ほどかなくてもかまいません。",
        "物やことがらが主語になり、人に何かをさせる文もあります。この主語を**無生物主語**といいます。The arrival of the doctor allowed us to sleep. を「医者の到着が、私たちが眠ることを許した」と訳すと、かたくなります。主語を「〜ので」「〜すると」「〜のおかげで」と訳し、人を主語にします。「医者が着いたので、私たちは眠ることができた」となります。",
        "allow、enable（できるようにする）、force（無理に〜させる）、make、keep、prevent（妨げる）、remind（思い出させる）、tell、show などの動詞が、この形でよく出ます。" ],
      ex: { q: "名詞をほどいて、日本語にしなさい。 A sudden change in the color of the water warned the fishermen of the approach of a storm that no one on the shore had yet noticed.",
        steps: [
          ["A change in the color ＝ The color changed", "change は動詞にもなります。「水の色が急に変わった」です。"],
          ["the approach of a storm ＝ A storm was approaching", "of の後ろの a storm は「何が」に当たります。「嵐が近づいていること」です。"],
          ["warned the fishermen of …", "主語は人ではありません。「水の色が急に変わったので、漁師たちは…を知った」と、人を主語にします。"],
          ["a storm [that no one … had yet noticed]", "noticed の「何を」が空いているので、関係代名詞です。"] ],
        a: "「水の色が急に変わったので、漁師たちは、岸にいる人がまだだれも気づいていない嵐が近づいていることを知った」" },
      check: { type: "choice", q: "正しい訳はどれですか。 The discovery of a mistake on the first page forced the publisher to print the whole book again, and its author to write to everyone who had bought a copy.", to: 7, opts: [
        { t: "1 ページ目に間違いが見つかったために、出版社は本を全部刷り直し、著者は買った人全員に手紙を書かなければならなくなった。", ok: true, why: "The discovery of a mistake は「間違いを見つけたこと」です。and の後ろは its author to write で、the publisher to print と形がそろうので、forced が 2 つの組にかかります。" },
        { t: "1 ページ目に間違いが見つかったために、出版社は本を全部刷り直し、著者と買った人全員に手紙を書かなければならなくなった。", why: "write to everyone の to は、everyone にだけ付きます。its author は「だれに」でなく、to write をする人です。" },
        { t: "1 ページ目の間違いを見つけた出版社は、本を全部刷り直すよう著者に求め、買った人全員に手紙を書いた。", why: "forced の後ろの the publisher は、to print をする側です。著者に刷り直させたのではありません。" },
        { t: "1 ページ目の間違いを見つけたのは著者で、出版社に本を全部刷り直させ、買った人全員に手紙を書かせた。", why: "だれが間違いを見つけたのかは書かれていません。its author は、手紙を書くことになった人です。" } ] } },

    { name: "前から読み、日本語の順に組みかえる",
      body: [
        "意味は、前から順に取ります。かたまりごとに「だれが」「どうした」「何を」「どこで」と確かめ、「何の手紙だろう」と先を予想しながら進みます。訳す順に後ろから戻って読むと、時間がかかり、長い文では前の内容を忘れてしまいます。",
        "訳を書くときは、日本語の順に組みかえます。日本語では、動詞が最後、名詞の説明が名詞の前に来るからです。**手順 1** 骨組みの訳を書く。**手順 2** 説明を、かかる名詞の前に入れる。**手順 3** 「いつ」「なぜ」を、動詞より前に入れる。",
        "名詞の前の説明が長くなりすぎたら、文を切ります。コンマの付いた関係詞や、文の終わりに足された説明は、「〜した。その…は」と前から訳せます。文を切っても、どの名詞の説明かが伝わるようにします。",
        "最後に、it、they、this、such などの中身を確かめます。代名詞なら、数と意味の合う名詞を前からさがします。this は、前の文の内容全体を受けることがよくあります。中身を言葉にして、代わりに入れて読み、意味が通れば決まりです。" ],
      fig: "narabekae",
      ex: { q: "This の中身がわかるように、2 つ目の文を日本語にしなさい。 For years the farmers had let the old wall fall down, stone by stone, because nobody remembered what it was for. This changed on the night when the river flooded the fields and the only dry road left in the valley was the one behind the wall.",
        steps: [
          ["This ＝ 農家の人たちが、古い壁を崩れるままにしていたこと", "すぐ前には、This に合う 1 つの名詞がありません。前の文の内容全体を受けています。"],
          ["This changed on the night", "骨組みです。「それが、その夜に変わった」となります。"],
          ["[when the river flooded … and the only dry road … was …]", "and の後ろは「主語＋動詞」です。flooded の文と was の文が、when の中に並んでいます。"],
          ["the only dry road [left in the valley]、the one ＝ the road", "left は「残された」という過去分詞です。the one は road のくり返しをさけた語です。"],
          ["夜の説明を前に置き、「変わった」を最後に置く", "日本語の順に組みかえます。"] ],
        a: "「川の水が畑にあふれ、谷に残った乾いた道が、壁の裏の道だけになった夜に、古い壁を崩れるままにしておく農家の人たちのやり方は変わった」" },
      check: { type: "choice", q: "2 つ目の文の訳として正しいものはどれですか。 My grandfather never threw away a key, even when he no longer knew what it opened. This habit, which made my grandmother laugh, saved us last winter, when a key from his box turned out to fit the lock of a door that had been closed for forty years.", to: 8, opts: [
        { t: "かぎを決して捨てないというこの習慣を、祖母は笑っていたが、去年の冬、私たちはそのおかげで助かった。祖父の箱にあったかぎが、40 年間閉まっていたドアの錠に合ったのだ。", ok: true, why: "This habit は「かぎを決して捨てないこと」です。骨組みは This habit saved us で、無生物主語を「そのおかげで」と訳しています。when から後ろは、前から順に、切って訳せます。turn out to do は「〜だとわかる」です。" },
        { t: "開けるものがわからないかぎは捨てるというこの習慣を、祖母は笑っていたが、去年の冬、私たちはそのおかげで助かった。40 年間閉まっていたドアの錠に、箱のかぎが合ったのだ。", why: "This habit の中身が逆です。even when は「〜のときでさえ」で、わからなくなっても捨てませんでした。" },
        { t: "かぎを決して捨てないというこの習慣が祖母を笑わせたので、去年の冬、私たちは助かった。祖父の箱にあったかぎが、40 年間閉まっていたドアの錠に合ったのだ。", why: "which made my grandmother laugh はコンマにはさまれた説明です。助かった理由は、笑ったことでなく、かぎを取ってあったことです。" },
        { t: "かぎを決して捨てないというこの習慣を、祖母は笑っていたが、去年の冬、私たちはそのおかげで助かった。40 年間閉まっていた祖父の箱を、かぎで開けられたのだ。", why: "that had been closed for forty years は a door の説明です。箱は、かぎが入っていた所です。" } ] } }
  ],

  points: [
    ["文の動詞の数＝つなぐ語の数＋1 をめやすにする。", "長い文を読み始めるときに、いちばん先に使います。合わなければ、which や that の省略か、過去分詞の数えすぎを疑います。挿入、動詞の省略、セミコロンのある文では、ずれることがあります。"],
    ["主語のかたまりは、文全体の動詞の前まで。間をかっこに入れて、骨組みを先に訳す。", "名詞のすぐ後ろに前置詞、関係詞、to do、doing、done が来たときに使います。ed の形は、名詞が「される」側なら過去分詞です。"],
    ["and、but、or の相手は、すぐ後ろの形を見てから、前に同じ形をさがす。", "いちばん近い語が相手とは限りません。形が合う相手が 2 つあるときは、両方に入れて意味で決めます。"],
    ["2 つのコンマやダッシュにはさまれた所は、外して読む。", "外して前後がつながるときだけです。名詞が並んでいて「＝」でつながれば、言いかえです。"],
    ["that は、前が動詞か名詞か、後ろに空いた所があるかで決める。", "名詞の後ろで空いた所がなければ「〜という」です。It is … that は、外して文が残れば強調構文、残らなければ形式主語です。"],
    ["文の先頭が主語になれない語句なら、動詞の後ろに主語をさがす。", "否定の語、場所、so、補語で始まる文に使います。make clear のように、動詞の後ろがすぐ形容詞なら、目的語が後ろにあります。"],
    ["動詞のないまとまりは、前の文の同じ場所から写す。", "others to …、when asked、even if he never was のような形に使います。残った語がどの場所かを、先に決めます。"],
    ["名詞を動詞に戻し、「だれが何をした」という文にして訳す。", "refusal、discovery、arrival のような名詞に使います。物が主語の文では、主語を「〜ので」と訳し、人を主語にします。"]
  ],

  basic: [
    { type: "num", q: "次の英文に、文の動詞はいくつありますか。had bitten のような 2 語以上の動詞は 1 つと数えます。 The farmer told us that the dog barking at the gate had never bitten anyone, but we waited in the car until he had tied it to a post.", ans: 4, tol: 0, to: 0,
      traps: [[5, "barking を数えていませんか。前に be 動詞がない ing の形で、the dog を説明しています。"], [3, "1 つ見落としています。but の後ろの waited も、until の後ろの had tied も数えます。"], [6, "had bitten と had tied は、それぞれ 2 語で 1 つの動詞です。"]],
      after: "told、had bitten、waited、had tied の 4 つです。つなぐ語は that、but、until の 3 つで、3＋1＝4 と合います。but は文と文を結んでいるので数えます。" },
    { type: "choice", q: "文全体の動詞はどれですか。 The first thing the new nurse noticed when she entered the room was a row of paper birds the patient had hung above the bed.", to: 0, opts: [
      { t: "was", ok: true, why: "The first thing [(that) the new nurse noticed [when she entered the room]] was a row of paper birds [(that) the patient had hung …]. と区切ります。動詞 4 つに対して、つなぐ語は when と、省かれた 2 つです。「新しい看護師が部屋に入って最初に気づいたのは、患者がベッドの上につるした、紙の鳥の列だった」となります。" },
      { t: "noticed", why: "The first thing のすぐ後ろに、別の主語 the new nurse があります。noticed は、省かれた that が連れている動詞です。" },
      { t: "entered", why: "when が連れている動詞です。" },
      { t: "had hung", why: "paper birds の後ろに that が省かれています。had hung は、その説明の中の動詞です。" } ] },
    { type: "choice", q: "骨組みを正しく抜き出しているのはどれですか。 A small stone house at the end of the road, rented every summer by a painter from the city, has a window that looks straight out to sea.", to: 1, opts: [
      { t: "A house has a window", ok: true, why: "at the end of the road と rented … from the city をかっこに入れると、A small stone house has a window が残ります。「道の終わりにあって、毎年夏に町の画家が借りる小さな石の家には、海をまっすぐに見わたす窓がある」です。" },
      { t: "A house rented a painter", why: "rented の後ろは every summer で、「何を」がありません。家は借りられる側なので、過去分詞です。" },
      { t: "A painter has a window", why: "a painter は、前置詞 by の後ろの名詞です。主語にはなりません。" },
      { t: "The road looks out to sea", why: "looks は、that が連れている動詞です。that は a window を受けています。" } ] },
    { type: "choice", q: "この文の called の説明として正しいものはどれですか。 The boy called to the front of the class by the teacher held up a stone he had found on the way to school and smiled.", to: 1, opts: [
      { t: "「呼ばれた」という過去分詞で、The boy を説明している。", ok: true, why: "by the teacher とあり、男の子は呼ばれた側です。文全体の動詞は held up と smiled です。「先生に教室の前へ呼ばれた男の子は、学校へ来る途中で見つけた石をかかげて、にっこり笑った」となります。" },
      { t: "「呼んだ」という過去形で、held と並ぶ文の動詞である。", why: "called と held の間に、つなぐ語がありません。called を文の動詞に数えると、動詞が 1 つ余ります。" },
      { t: "「呼んだ」という過去形で、省かれた who が連れている。", why: "主語の代わりをする who は、ふつう省けません。男の子は、呼んだ側でもありません。" },
      { t: "「呼ばれた」という過去分詞で、the teacher を説明している。", why: "呼んだのが先生です。by the teacher は「先生によって」と、だれに呼ばれたのかを言っています。" } ] },
    { type: "choice", q: "and が the smell と結んでいるものはどれですか。 He could describe the faces of people he had met only once and the smell of every kitchen in which he had ever been given a meal.", to: 2, opts: [
      { t: "the faces", ok: true, why: "describe の目的語が 2 つ並んでいます。「一度しか会ったことのない人の顔と、食事を出してもらったことのあるすべての台所のにおいを、言葉で言い表すことができた」となります。" },
      { t: "people", why: "people は of の後ろの名詞です。並べると「人々とにおいの顔」となり、意味が通りません。" },
      { t: "once", why: "いちばん近い語ですが、once は副詞です。名詞 the smell とは形がそろいません。" },
      { t: "He", why: "the smell に付く文の動詞がないので、主語にはなりません。" } ] },
    { type: "word", q: "and が throwing と結んでいる 1 語を、文の中から抜き出しなさい。 She spent her first morning back at work answering letters that had arrived while she was away and throwing out the flowers that no one had watered.", ans: ["answering"], to: 2,
      traps: [["was", "was throwing と読むと、「出かけていて花を捨てていた間に」となります。職場の花を捨てたのは、戻った朝のことです。"], ["away", "いちばん近い語ですが、away は副詞です。後ろの ing の形とそろう語をさがします。"], ["arrived", "arrived は、that が連れている動詞です。手紙が花を捨てるわけでもありません。"], ["spent", "spent と並べるなら、threw と過去形になります。"]],
      after: "spend＋時間＋doing は「〜して時間を過ごす」です。answering letters … と throwing out the flowers … の 2 つが並んでいます。「仕事に戻った最初の朝を、留守の間に届いた手紙に返事を書き、だれも水をやらなかった花を捨てて過ごした」となります。" },
    { type: "choice", q: "正しい訳はどれですか。 The tea, she explained while pouring it into cups that did not match, had been a gift from a guest whose name she had forgotten.", to: 3, opts: [
      { t: "ふぞろいのカップに注ぎながら、そのお茶は、もう名前を思い出せない客からの贈り物だったと、彼女は説明した。", ok: true, why: "she explained から match までが割り込みです。外すと The tea had been a gift が残ります。she explained は、訳の終わりに回しています。" },
      { t: "お茶について説明しながら、彼女は、もう名前を思い出せない客からの贈り物だったカップに、それを注いだ。", why: "had been a gift の主語は The tea です。cups の説明は that did not match で終わっています。" },
      { t: "彼女が説明したお茶は、ふぞろいのカップに注がれ、もう名前を思い出せない客への贈り物になった。", why: "she explained は、The tea の説明でなく、コンマにはさまれた割り込みです。from a guest は「客から」です。" },
      { t: "ふぞろいのカップに注ぎながら、そのお茶は、彼女の名前を忘れてしまった客からの贈り物だったと、彼女は説明した。", why: "whose name she had forgotten では、忘れたのが she、忘れられたのが客の名前です。" } ] },
    { type: "choice", q: "彼女の荷物について、この文からわかることはどれですか。 Her only luggage — a violin case, a loaf of bread and a book with no cover — sat beside her on the bench while she slept.", to: 3, opts: [
      { t: "荷物は、バイオリンのケースと、パンと、表紙のない本だけだった。", ok: true, why: "ダッシュにはさまれた 3 つの名詞は、Her only luggage の言いかえです。間に「＝」を入れて読めます。sat は「（物が）置かれていた」です。" },
      { t: "ただ 1 つの荷物のほかに、バイオリンのケース、パン、本があった。", why: "別の物を足すなら、and などで結びます。ダッシュの中は、荷物の中身の言いかえです。" },
      { t: "バイオリンのケースの中に、パンと、表紙のない本が入っていた。", why: "3 つは and で対等に並んでいます。中に入っていたとは書かれていません。" },
      { t: "荷物はバイオリンのケースだけで、パンと本はとなりの人の物だった。", why: "beside her は「彼女の横に」です。3 つとも彼女の荷物です。" } ] },
    { type: "choice", q: "若い町長にとって奇妙に思えたのは、どんな考えですか。 The idea that a town needs a place where people can sit without buying anything seemed strange to the young mayor until he broke his leg.", to: 4, opts: [
      { t: "町には、何も買わなくても座れる場所が必要だという考え", ok: true, why: "The idea that … の that の後ろには、空いた所がありません。that から anything までが、考えの中身です。文全体の動詞は seemed です。「足を骨折するまでは、若い町長には奇妙に思えた」と続きます。" },
      { t: "町が必要としている考えを、人は座ったままで買えるということ", why: "that を関係代名詞と読んでいます。needs の「何を」は a place で、もう埋まっています。" },
      { t: "町には、人が座っているだけで何も買わない場所があるという考え", why: "needs は「必要としている」です。いまある場所への苦情ではありません。" },
      { t: "足を折った人のために、町には座る場所が必要だという考え", why: "until he broke his leg は、奇妙に思えていたのがいつまでかを言っています。考えの中身ではありません。" } ] },
    { type: "choice", q: "この文の It was … that の説明として正しいものはどれですか。 It was only after the shop had closed that people began to talk about how much they had liked the old man who ran it.", to: 4, opts: [
      { t: "強調構文で、only after the shop had closed を目立たせている。", ok: true, why: "It was と that を外すと、People began to talk … only after the shop had closed. という文に戻ります。「店が閉まってからやっと、人々は、店をしていた老人をどれほど好きだったかを話し始めた」です。" },
      { t: "It は形式主語で、that から後ろが本当の主語である。", why: "形式主語なら、It was と that を外すと文になりません。ここでは、残りの語だけで文になります。" },
      { t: "It は the shop を指し、that から後ろは the shop の説明である。", why: "the shop に戻すと「その店は、店が閉まった後だけだった」となり、意味が通りません。" },
      { t: "It は形式主語で、that から後ろは after の節の続きである。", why: "after の節は closed で終わっています。that から後ろには、別の主語 people と動詞 began があります。" } ] },
    { type: "choice", q: "made の目的語はどれですか。 The flood made clear to everyone in the valley how much they had depended on a road that none of them had ever thought about.", to: 5, opts: [
      { t: "how much から about まで", ok: true, why: "made の後ろに、すぐ形容詞 clear が来ています。長い目的語 how much … が、後ろに移った形です。「洪水のために、谷の人たちはみな、だれも気にかけたことのなかった道に、自分たちがどれほど頼っていたかを思い知った」となります。" },
      { t: "clear", why: "clear は形容詞です。目的語がどんな様子になるかを言う補語です。" },
      { t: "everyone in the valley", why: "前置詞 to の後ろの名詞です。だれにとって明らかになったのかを言っています。" },
      { t: "a road から about まで", why: "a road は、前置詞 on の後ろの名詞です。depended on a road でひとまとまりです。" } ] },
    { type: "word", q: "was の主語の中心になる名詞を、1 語で抜き出しなさい。 So loud was the rain on the tin roof of the school that the teacher wrote her questions on the board and let us answer on paper.", ans: ["rain"], to: 5,
      traps: [["loud", "loud は形容詞なので、主語になりません。補語の So loud が先頭に出ています。"], ["roof", "roof は、前置詞 on の後ろの名詞です。"], ["school", "school は、前置詞 of の後ろの名詞です。"], ["teacher", "the teacher は、that の後ろの wrote と let の主語です。"], ["it", "この文に it はありません。was の後ろの名詞をさがします。"]],
      after: "もとの順は The rain on the tin roof of the school was so loud that … です。「学校のトタン屋根をたたく雨の音がとても大きかったので、先生は質問を黒板に書き、私たちに紙で答えさせた」となります。" },
    { type: "word", q: "the elder と a judge の間に消えている動詞を、文の中から 1 語で抜き出しなさい。 The younger brother became a cook, the elder a judge, and neither, when invited to speak at their old school, could explain how it had happened.", ans: ["became"], to: 6,
      traps: [["was", "was は、この文の中にありません。前の文と同じ場所にある動詞を写します。"], ["invited", "invited は、when の後ろの形です。前に、主語と was が消えています。"], ["could", "could の主語は neither です。"], ["had", "had happened は、how が連れている動詞です。"]],
      after: "The younger brother と the elder が、a cook と a judge が並んでいます。間の became が消えています。「弟は料理人に、兄は裁判官になった。母校で話をするように招かれたとき、どうしてそうなったのかを、どちらも説明できなかった」となります。" },
    { type: "choice", q: "正しい訳はどれですか。 His grandmother's quiet refusal of every offer for the land kept the valley as it was until the company lost interest and built its hotel somewhere else.", to: 7, opts: [
      { t: "祖母が、土地を買いたいという申し出を静かに断り続けたので、会社があきらめてホテルをほかの場所に建てるまで、谷はもとのままだった。", ok: true, why: "refusal を refuse に戻すと、His grandmother quietly refused every offer. です。主語は人でないので、「断り続けたので」と訳しています。as it was は「もとのまま」です。" },
      { t: "祖母の静かな拒否の申し出が土地を守ったので、会社があきらめてホテルをほかの場所に建てるまで、谷はもとのままだった。", why: "of の後ろの every offer は、断った中身（何を）です。祖母が申し出をしたのではありません。" },
      { t: "土地を売りたいという祖母の申し出を会社が静かに断ったので、会社があきらめてホテルをほかの場所に建てるまで、谷はもとのままだった。", why: "断ったのは祖母です。His grandmother's は、refusal の「だれが」に当たります。申し出をしたのは、土地をほしがる側です。" },
      { t: "祖母が、土地を買いたいという申し出を静かに断り続けたのに、会社はあきらめず、谷をもとのままにしてホテルを建てた。", why: "lost interest は「興味をなくした」、somewhere else は「ほかの場所に」です。谷には建ちませんでした。" } ] }
  ],

  kyote: [
    { id: "ame", title: "雨のにおいのスライド", min: 13,
      lead: [
        "Your school is going to hold a science night for children and their parents. Your group will talk about the smell of rain. You have found an article and are making slides from it.",
        "**Where Does the Smell of Rain Come From?**",
        "[1] On a hot day, after weeks without rain, a few dark spots appear on the road, and a smell rises from the ground that almost everyone knows but few can describe. Some say it is like earth, others like stone or old leaves. We call it the smell of rain, but rain is only water, and clean water has no smell. What we notice is something that was already on the ground, waiting for the water to arrive.",
        "[2] The people who gave this smell a name were two scientists in Australia, Isabel Joy Bear and Richard Thomas. They heated dry rocks and collected from them a small amount of oil that had the smell. Some of this oil, they explained, had first come from plants. In dry weather it is taken in by rocks and soil, where it stays until the air becomes wet. In 1964 they named the smell “petrichor.” The word comes from two Greek words, one meaning “stone” and the other the blood of the gods in old stories.",
        "[3] Oil is only part of the story. Another part is made by living things in the soil that are too small to see. They produce geosmin, the substance that gives wet earth, and also some vegetables such as beets, its special smell. The human nose is surprisingly good at finding it. Even when only a few parts in a trillion are geosmin, some people can smell it.",
        "[4] For a long time, nobody had seen how the smell might leave the ground. Then, in 2015, two researchers in the United States used high-speed cameras to film drops of water falling on many kinds of soil. When a drop hits the ground, it catches air under it. The air forms tiny bubbles, which rise through the drop and break at the top, throwing into the air a great number of much smaller drops that can carry with them whatever was on the ground. It is not a heavy storm but light or moderate rain, the researchers found, that throws up the largest number of these drops. A drop that falls too fast has no time to make bubbles.",
        "[5] But why should anything in the soil make a smell at all? In 2020, a team of scientists from several countries reported one answer. So attractive is geosmin to springtails, tiny animals with six legs, that they come to it and eat the living things that make it. This sounds like bad news for the makers. However, the smell is given off when they are ready to send out spores, which are something like seeds, and the springtails carry the spores to new places on their bodies. The smell that we enjoy after the rain, in other words, was never meant for us.",
        "[6] In Kannauj, a city in northern India, people have learned to put this smell into bottles. They heat pieces of baked clay with water and collect what rises from them. What they sell as the smell of the first rain is made without a single drop of rain.",
        "**Your slides**",
        "Slide 1: What is the smell of rain? It is **(A)**.",
        "Slide 2: Who gave it a name? Bear and Thomas did. They explained that **(B)**.",
        "Slide 3: How does it leave the ground? **(C)**",
        "Slide 4: When should you go outside to smell it? Go out **(D)**.",
        "Slide 5: Did you know? (four short facts)" ],
      qs: [
        { type: "choice", q: "Choose the best words for (A).", to: 6, opts: [
          { t: "something on the ground before the rain", ok: true, why: "[1] の What we notice is something that was already on the ground です。What we notice が主語、文全体の動詞は is です。waiting for the water to arrive は「水が来るのを待って」と足しています。" },
          { t: "something that clean rain brings down", why: "rain is only water, and clean water has no smell とあります。雨そのものには、においがありません。" },
          { t: "something few people have ever noticed", why: "almost everyone knows but few can describe は「ほとんどの人が知っているが、言い表せる人は少ない」です。少ないのは、言い表せる人です。" },
          { t: "something that comes only from old leaves", why: "others like stone or old leaves は、others (say it is) like … と補います。何に似ているかの話で、もとが葉だけだとは書かれていません。" } ] },
        { type: "choice", q: "Choose the best words for (B).", to: 3, opts: [
          { t: "oil from plants stays in rocks and soil until it gets wet", ok: true, why: "[2] の Some of this oil, they explained, had first come from plants. と、その次の文です。they explained は割り込みです。it is taken in by rocks and soil, where it stays … の it は、oil です。" },
          { t: "plants take in oil from rocks and soil in dry weather", why: "向きが逆です。it is taken in by rocks and soil なので、油を取りこむのは岩と土です。" },
          { t: "rocks begin to make oil when the air becomes wet", why: "until the air becomes wet は「空気が湿るまで」岩や土にとどまるという話です。そこで作られ始めるのではありません。" },
          { t: "the blood of animals in stones has a smell like oil", why: "the other (meaning) the blood of the gods は、名前のもとになった語の意味です。岩に血が入っていたのではありません。" } ] },
        { type: "choice", q: "Choose four of the five events and put them in the right order for (C).\n① The bubbles break at the top of the drop.\n② The drop dries in the air before it lands.\n③ Air is caught under the drop.\n④ Smaller drops fly up with things from the ground.\n⑤ Bubbles go up through the drop.", to: 5, opts: [
          { t: "③ → ⑤ → ① → ④", ok: true, why: "[4] の順です。it catches air → bubbles rise → break → throwing into the air … と進みます。throwing の後ろは into the air が先に来て、長い目的語 a great number of much smaller drops … が後ろに移っています。" },
          { t: "③ → ① → ⑤ → ④", why: "which rise through the drop and break at the top とあります。and は rise と break を結び、上がってから割れます。" },
          { t: "⑤ → ③ → ① → ④", why: "泡は、しずくの下につかまった空気からできます。空気をつかまえるのが先です。" },
          { t: "② → ③ → ⑤ → ④", why: "しずくが空中で乾くとは書かれていません。泡が割れる段も抜けています。" },
          { t: "③ → ⑤ → ④ → ①", why: "小さいしずくが飛び出すのは、泡が割れたときです。順番が逆です。" } ] },
        { type: "choice", q: "Choose the best words for (D).", to: 4, opts: [
          { t: "when light rain begins after many dry days", ok: true, why: "2 か所を合わせます。[2] から、油は乾いた天気の間に岩や土にたまります。[4] の It is not a heavy storm but light or moderate rain, … , that … は強調構文で、小さいしずくをいちばん多く飛ばすのは弱めの雨です。" },
          { t: "when a heavy storm comes after many dry days", why: "not A but B の A と B を取り違えています。強い雨では、しずくが速すぎて泡ができません。" },
          { t: "when light rain begins after many wet days", why: "雨の強さは合っていますが、油がとどまるのは空気が湿るまでです。乾いた日が続いた後のほうが、においのもとがたまっています。" },
          { t: "when the ground has been dry for many days", why: "乾いているだけでは、においを飛ばすしずくがありません。においが上がるのは、水が落ちてからです。" } ] },
        { type: "choice", q: "You wrote four facts for Slide 5. Which one should you remove because it does NOT agree with the article?", to: 5, opts: [
          { t: "Springtails make geosmin when they are looking for food.", ok: true, why: "[5] の So attractive is geosmin to springtails … that … は、Geosmin is so attractive to springtails that … がもとの順です。引き寄せられるのが springtails で、geosmin を作るのは、食べられるほうの生き物です。" },
          { t: "Springtails help the makers of geosmin move to new places.", why: "本文と合います。the springtails carry the spores to new places とあります。spores は、作り手が出す、種のようなものです。" },
          { t: "Beets and wet earth share something that gives them their smell.", why: "本文と合います。the substance that gives wet earth, and also some vegetables such as beets, its special smell とあります。and also … beets は割り込みです。" },
          { t: "In Kannauj, the smell of rain is bottled without using rain.", why: "本文と合います。[6] の What they sell as the smell of the first rain までが主語で、is made without a single drop of rain と続きます。" } ] }
      ] },

    { id: "chaimu", title: "チャイムをやめるか", min: 14,
      lead: [
        "Your English teacher has asked you to write a short essay on this question: “Should our school stop ringing bells between classes?” You will read what five people think, choose your position, and then use two sources to support it.",
        "**Aoi (student)**: Last year I spent a month at a school without bells. On the first day I was lost, but by the second week I had stopped waiting for someone to tell me when to move. What the silence taught me was to look at the clock and plan the last five minutes of every class. A bell does this thinking for us. We will never learn to use time well if a machine always does it in our place.",
        "**Ms. Rivera (school nurse)**: Two of our students cannot hear well, and several others cannot see the clock from their seats. The bell — or, for those who cannot hear it, the light that flashes with it — tells everyone the same thing at the same moment. Without it, the students who have the most trouble will be the ones who have done nothing wrong. A school should not ask them to raise their hands every hour and say, “What time is it?”",
        "**Mr. Kondo (science teacher)**: Water does not boil at the same time every day. When the bell rings, my students close their notebooks, even if the most interesting part of the experiment is one minute away, and nothing I say after that is heard. It is true that some teachers might talk too long without a bell. But watching the clock is a skill, and one that teachers, as well as students, can learn only by doing it.",
        "**Mrs. Oda (neighbor)**: I have lived next to the school for forty years. Visitors ask me how I can stand the noise, but it is the school bell, not my own clock, that tells me when to take my medicine and when to start cooking. I would miss it. Still, the school is not there to look after me. If the students can do without the bell, so can I.",
        "**Ken (student)**: I have six classes a day in four different buildings. Now, when the bell rings, everyone stops, and I have ten minutes to run. If one teacher forgets the time, I will be late for the next class, and the next teacher will be angry with me, not with the one who forgot. “Learn to use your time” sounds good, but it is not always my time that is the problem.",
        "**Your position**: Our school should stop ringing bells between classes.",
        "**Your essay plan**",
        "Reason 1: the idea shared by two of the five people",
        "Reason 2: Classes will begin more quietly. (Use Source A.)",
        "Reason 3: The trouble at the beginning will not last. (Use Source B.)",
        "**Source A** (written for this exercise)",
        "When a junior high school in a small town stopped ringing its bells, the teachers expected noise in the halls. What they noticed after a while was the opposite. In the old days, the bell had been the sign to start walking back to the classroom, so every class began with the sound of chairs and of students out of breath. Now most students were already in their seats, talking in low voices, when the teacher came in. Not until the second month, however, did this happen. In the first few weeks, teachers had to stand in the halls and point at the clocks." ],
      table: { cap: "Source B: Changes at a school of 600 students that stopped ringing bells (made for this exercise)", head: ["Time", "Students late for class (a day)", "Classes that ended late (a day)"],
        rows: [["Before the change", "12", "3"], ["First month", "33", "9"], ["Third month", "14", "8"], ["Sixth month", "8", "7"]] },
      qs: [
        { type: "choice", q: "What did Aoi learn at the school without bells?", to: 1, opts: [
          { t: "to check the time and decide what to do with it", ok: true, why: "What the silence taught me was to look at the clock and plan … です。What the silence taught me が主語、was が文全体の動詞です。and は look と plan を結んでいます。" },
          { t: "to wait until someone said it was time to move", why: "had stopped waiting for someone to tell me とあります。待つのをやめた、という話です。" },
          { t: "to finish every class five minutes early", why: "plan the last five minutes of every class は「最後の 5 分の使い方を考える」です。早く終えるのではありません。" },
          { t: "to use a machine to plan the whole day", why: "if a machine always does it in our place は、機械に任せていては時間の使い方が身につかない、という話です。" } ] },
        { type: "choice", q: "Both Ms. Rivera and Ken say that, without bells, ＿＿.", to: 8, opts: [
          { t: "some students would have trouble that is not their fault", ok: true, why: "Ms. Rivera は the ones who have done nothing wrong、Ken は angry with me, not with the one who forgot と書いています。言葉は違いますが、「悪くない生徒が困る」という考えが同じです。" },
          { t: "some students would not be able to see the clock", why: "時計が見えない生徒の話をしているのは、Ms. Rivera だけです。" },
          { t: "some teachers would forget the time and end class late", why: "先生が時間を忘れる話をしているのは、Ken だけです。" },
          { t: "some students would have to ask teachers for the time", why: "What time is it? とたずねる話は、Ms. Rivera だけです。" } ] },
        { type: "choice", q: "Which two people support your position, and what idea do they share? Choose the best one for Reason 1.", to: 2, opts: [
          { t: "Aoi and Mr. Kondo: people should learn to watch the time themselves.", ok: true, why: "Aoi は We will never learn … if a machine always does it、Mr. Kondo は watching the clock is a skill, and one that teachers, as well as students, can learn only by doing it です。as well as students は割り込みで、one は a skill の代わりです。" },
          { t: "Aoi and Mr. Kondo: a class should not end before the work is finished.", why: "2 人の組は合っています。しかし、実験の途中で終わる話は Mr. Kondo だけのものです。" },
          { t: "Aoi and Mrs. Oda: the bells are too noisy for people around the school.", why: "うるさいと言ったのは Visitors です。Mrs. Oda は it is the school bell … that tells me … と、頼りにしています。Aoi も、うるさいとは言っていません。" },
          { t: "Mr. Kondo and Mrs. Oda: the school should think about its neighbors first.", why: "the school is not there to look after me とあります。Mrs. Oda の考えは逆です。" } ] },
        { type: "choice", q: "Which sentence, based on Source A, best supports Reason 2?", to: 5, opts: [
          { t: "After the first month, most students were sitting down before the teacher arrived.", ok: true, why: "Now most students were already in their seats … when the teacher came in と、Not until the second month, however, did this happen を合わせます。否定の語が先頭に出た倒置で、「2 か月目になってはじめて、こうなった」です。" },
          { t: "From the first week, most students were sitting down before the teacher arrived.", why: "Not until the second month を読み落としています。はじめの数週間は、先生が廊下に立っていました。" },
          { t: "Teachers stood in the halls and pointed at the clocks to keep students quiet.", why: "はじめの数週間に困ったことの話です。授業が静かに始まる理由にはなりません。" },
          { t: "The bell was a sign for students to sit down and talk in low voices.", why: "the sign to start walking back to the classroom とあります。低い声で話していたのは、チャイムをやめた後です。" } ] },
        { type: "choice", q: "Which sentence, based on Source B, best supports Reason 3?", to: 8, opts: [
          { t: "More students were late at first, but after six months fewer were late than before.", ok: true, why: "遅刻は 12 → 33 → 14 → 8 人です。はじめに増え、6 か月目には、やめる前の 12 人を下回っています。「困ったことは続かない」という理由に合います。" },
          { t: "In the first month, almost three times as many students were late as before.", why: "12 人から 33 人なので、数は合っています。しかし、困ったことが起きたと言うだけで、続かないことを示していません。" },
          { t: "After six months, more classes were still ending late than before the bells were stopped.", why: "3 から 7 なので、数は合っています。しかし、困ったことが残っている話で、理由 3 とは反対の向きです。" },
          { t: "The number of students who were late went down every month from the start.", why: "はじめの月は 12 人から 33 人に増えています。表と合いません。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、要る一文を見つけて、合う選択肢を選びます。二次の和訳では、その一文の読み方を、自分の訳で全部見せます。このサイトで数えた 20 年分の下線部和訳 109 問では、代名詞や this の中身を決める問が約半分、挿入のある問が 3 問に 1 問ほどありました。訳す順は、いつも同じです。(1) 動詞を数えて骨組みを決める。(2) and、that、挿入の働きを決める。(3) this や they の中身を言葉にする。(4) 名詞を文にほどき、日本語の順に組みかえる。下の小問で練習してから、下の題に進んでください。「指だけが知っている結び方」では物事が主語の文と名詞構文、「真ん中の青い点」では so が前に出た倒置と 3 つの並列、「予報は外れたのか」では名詞構文と、if any の仲間の if at all、「通訳の「わたし」」では 1 つの目的語を 2 つの前置詞が分け合う並列、「一秒に足りない遅れ」では抽象名詞の重なる文、「ツバメは冬、どこにいるのか」では離れた同格の that と、比較の the harder of the two が出てきます。この和訳の題は、どれも下線部が長いので、はじめは「骨組み」の段だけを解いてもかまいません。最後の「引き出しにしまった番号」は長文で、割り込みを外して that のつながる先を決める空所と、入れ子になった名詞のまとまりの和訳が出てきます。小問の終わりの 1 問では、二次と同じように、短い文章の中の下線部を読みます。「駅に早く着く父」は、if の消えた仮定の文と、to の後ろで消えた語を戻す題です。「隣の家から借りた卵」は、どんなに〜でも、という前置きと、省かれた動詞を見ぬいて訳す題です。「年に一度の調律」は、関係詞のすぐ後ろに別の主語と動詞が入る形を、もとの文に戻して訳す題です。「祖父とのチェッカー」は、とても長い主語の終わりを見つけ、so が 2 つ並ぶ so 〜 that を訳す題です。",
    ids: ["kutsuhimo", "chizu", "yohou", "tamago", "chekka", "eki", "chouritsu", "tsuyaku", "tsubame", "okure", "banchi"],
    bridge: [
      { type: "choice", q: "of talking がつながる語はどれですか。 The habit, common among people who live alone, of talking to the objects around them is often taken as a sign of loneliness, but those who have it tend to describe it as a way of keeping their thoughts in order.", to: 3, opts: [
        { t: "The habit", ok: true, why: "common among people who live alone は、コンマにはさまれた割り込みです。外すと The habit of talking to the objects around them is … と続きます。「まわりの物に話しかけるという、一人暮らしの人によくある癖は、さびしさの表れだと受け取られることが多いが、その癖のある人たちは、考えを整理する方法だと言うことが多い」となります。" },
        { t: "common", why: "common は、割り込みの中の形容詞です。of talking は、割り込みが終わった後にあります。" },
        { t: "people", why: "people の説明は who live alone で終わっています。後ろのコンマで切れています。" },
        { t: "a sign", why: "a sign につながるのは of loneliness です。of talking は、文全体の動詞 is taken より前にあります。" } ] },
      { type: "choice", q: "2 つ目の文を、this の中身がわかるように訳したものはどれですか。 When the village bus was cancelled, the driver went on visiting the old people on his route every Thursday in his own car. He never thought of this as kindness; it was, he said, simply that nobody had told him how to stop knowing them.", to: 8, opts: [
        { t: "毎週木曜日に老人たちを訪ね続けることを、彼は親切だとは思っていなかった。どうすれば知り合いでなくなれるのかを、だれも教えてくれなかっただけだ、と彼は言った。", ok: true, why: "this は、前の文の went on visiting … を受けています。he said は割り込みです。stop knowing them は「知り合いであるのをやめる」です。" },
        { t: "村のバスが廃止されたことを、彼は親切だとは思っていなかった。どうすれば知り合いでなくなれるのかを、だれも教えてくれなかっただけだ、と彼は言った。", why: "When の節だけを受けた読みです。kindness（親切）と言えるのは、彼がしたことです。" },
        { t: "毎週木曜日に老人たちを訪ね続けることを、彼は親切だとは思っていなかった。老人たちが訪問をやめてほしがっていることを、だれも教えてくれなかっただけだ、と彼は言った。", why: "how to stop knowing them は「知り合いでなくなる方法」です。老人たちの気持ちは書かれていません。" },
        { t: "毎週木曜日に老人たちを訪ね続けることは親切だと、彼は一度も言わなかった。老人たちを知るのをやめる方法は、だれにもわからなかっただけである。", why: "thought を「言った」と訳し、he said を落としています。nobody had told him は「だれも彼に教えなかった」です。" } ] },
      { type: "choice", q: "名詞を文にほどいて、正しく訳しているものはどれですか。（indifference 無関心、take up 占める） The speed with which we forget the names of people we have just met is no proof of indifference to them; it may only show how much of our attention, in the first few seconds, is taken up by worry about ourselves.", to: 7, opts: [
        { t: "会ったばかりの人の名前をすぐに忘れることは、相手に関心がない証拠にはならない。はじめの数秒に、自分のことが気になって、注意がどれほどそちらに取られているかが、わかるだけのことかもしれない。", ok: true, why: "The speed with which we forget は「どれほど速く忘れるか」、proof of indifference は「関心がないという証拠」です。speed、indifference、worry を、それぞれ文にほどいています。how much of our attention … は「注意のどれほど多くが」です。" },
        { t: "会ったばかりの人の名前をすぐに忘れることは、相手に関心がない証拠にはならない。はじめの数秒に、相手が自分のことをどれほど気にしているかが、わかるだけのことかもしれない。", why: "ourselves は「私たち自身」です。worry about ourselves は、忘れる側の「自分がどう見えるか」のような心配です。" },
        { t: "会ったばかりの人の名前をすぐに忘れるのは、相手に関心がないからである。はじめの数秒に、自分のことが気になって、注意がどれほどそちらに取られているかが、わかるだけのことかもしれない。", why: "is no proof は「証拠にならない」です。関心がないからだと決めつける訳は、向きが逆です。" },
        { t: "会ったばかりの人の名前をどれほど速く忘れるかは、相手に関心があることの証拠である。はじめの数秒に、自分のことが気になって、注意がどれほどそちらに取られているかが、わかるだけのことかもしれない。", why: "indifference は「関心がないこと」です。no proof of indifference は「無関心の証拠にはならない」で、関心がある証拠だとまでは言っていません。" } ] },
      { type: "choice", q: "最後の that nobody had thought to ask は、何と並んでいますか。 Only when the last of the old carpenters had died did the town discover that the knowledge of which wood to cut, and in which month, had never been written down, and that nobody had thought to ask.", to: 2, opts: [
        { t: "that the knowledge から written down まで", ok: true, why: "and のすぐ後ろは that です。前へさかのぼると、discover の後ろに that があります。町が知ったことが 2 つ並んでいます。「年老いた大工の最後の 1 人が亡くなってはじめて、町の人たちは、どの木をどの月に切ればよいのかという知識が一度も書き残されていなかったことと、だれも聞いておこうと思いつかなかったことに気づいた」となります。" },
        { t: "which wood から which month まで", why: "of の後ろに並ぶのは、which wood to cut と in which month の 2 つです。1 つ目の and が、それを結んでいます。" },
        { t: "had never から written down まで", why: "いちばん近いまとまりですが、and の後ろは that で始まっています。形がそろう相手をさがします。" },
        { t: "Only when the last から carpenters had died まで", why: "いつ気づいたのかを言うまとまりです。that で始まっていないので、形がそろいません。" } ] },
      { type: "choice", q: "下線部の訳として正しいものはどれですか。 The morning after my grandfather died, my grandmother walked to the end of the garden to tell his bees. She knocked on each of the wooden boxes where they lived and gave them the news in a low voice. In her village, people had always done so, for they believed that bees would leave a family that kept secrets from them. __This announcement, a strange sight to a city child like me, was, I now think, of more use to her than to the bees. Only after she had said the words to them was she able to say them to us.__", to: 8, opts: [
        { t: "祖母がハチに祖父の死を知らせたことは、都会育ちの子どもだった私には不思議な光景だったが、今思えば、ハチよりも祖母自身の役に立っていた。祖母は、ハチに向かってその言葉を口にしてはじめて、私たちにもそれを言えるようになったのだ。", ok: true, why: "2 つの割り込みを外すと、This announcement was of more use to her than to the bees. が残ります。of use は「役に立つ」です。a strange sight … は This announcement の言いかえです。2 文目は倒置で、She was able to say them to us only after she had said the words to them. に戻ります。say の後ろの them は the words、文の途中の to them は「ハチに」です。" },
        { t: "祖母がハチに祖父の死を知らせたことは、都会育ちの子どもだった私には不思議な光景だったが、今思えば、祖母よりもハチの役に立っていた。祖母は、ハチに向かってその言葉を口にしてはじめて、私たちにもそれを言えるようになったのだ。", why: "more … to her than to the bees は「ハチよりも祖母に」です。than の前と後ろが入れかわっています。" },
        { t: "祖母がハチに祖父の死を知らせたことは、都会育ちの子どもだった私には不思議な光景だったが、今思えば、ハチよりも祖母自身の役に立っていた。祖母は、私たちに向かってその言葉を口にしてはじめて、ハチにもそれを言えるようになったのだ。", why: "Only after が連れているのは she had said the words to them だけです。先に言った相手は、ハチのほうです。" },
        { t: "隠しごとをする家からはハチが出ていくという言い伝えは、都会育ちの子どもだった私には不思議なものだったが、今思えば、ハチよりも祖母自身の役に立っていた。祖母は、ハチに向かってその言葉を口にしてはじめて、私たちにもそれを言えるようになったのだ。", why: "This announcement の中身を取り違えています。announcement は「知らせること」で、gave them the news を受けています。a strange sight（不思議な光景）なので、私が見たことです。" } ] }
    ]
  },

  miss: [
    ["The notebook my grandfather carried … was の carried を、文全体の動詞にする", "名詞のすぐ後ろに別の主語があれば、which や that の省略です。動詞とつなぐ語の数を比べ、残った was を選びます。", 0],
    ["The boats painted by the children を「船が塗った」と過去形で訳す", "前の名詞が「する」側か「される」側かを見ます。船は塗られる側なので、過去分詞です。文全体の動詞は後ろにあります。", 1],
    ["and の相手を、いちばん近い語にする", "and のすぐ後ろの形を先に見て、前へさかのぼって同じ形をさがします。両方に入れて、意味も確かめます。", 2],
    ["The bridge, local people say, was built … を「地元の人が橋を造った」と訳す", "2 つのコンマにはさまれた所は割り込みです。外して The bridge was built を先に訳し、「〜だそうだ」と戻します。", 3],
    ["that を見ると、いつも「〜ということ」と訳す", "名詞の後ろで、that の後ろに空いた所があれば関係代名詞です。It was … that なら、外して文が残るかも試します。", 4],
    ["On the shelf stood three small clocks. の主語を the shelf にする", "前置詞の後ろの名詞は、主語になりません。動詞の後ろの three small clocks が主語です。", 5],
    ["Her refusal to answer を「彼女の答えることの拒否」と訳す", "refusal を動詞 refuse に戻し、「彼女が答えようとしなかったこと」とほどきます。", 7],
    ["前の文を見ずに、this を「これは」とだけ訳す", "前の文から中身を言葉にし、代わりに入れて読みます。名詞 1 つでなく、文の内容全体を受けることもあります。", 8]
  ]
});
}
