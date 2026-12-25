/* 英語 語彙 1。英文、設問、解説はすべて自作。語の選び方、語法と語源の確かめは review/michi-eigo-tango1.md */
{
const { make, txt, seg, dot } = FIGS.kit;

/* 単元の語の一覧。まとめ（points）と、めくり札の図の両方がここを読む。[語, 手がかり, 訳] */
const TANGO = [
  { n: "前に付く形", s: "前の形", w: [
    ["discourage", "dis（なくす）＋courage（勇気）", "やる気をなくさせる、思いとどまらせる"], ["disappear", "dis（反対）＋appear（現れる）", "消える"], ["mislead", "mis（誤って）＋lead（導く）", "誤解させる"], ["predict", "pre（前もって）＋dict（言う）", "予測する"], ["replace", "re（もとへ、再び）＋place（置く）", "〜に取って代わる、取りかえる"], ["overlook", "over（越えて、上から）＋look（見る）", "見落とす。大目に見る。見下ろす"], ["independent", "in（〜でない）＋dependent（頼っている）", "頼らない、独立した"], ["invaluable", "in（〜でない）＋valuable（値を付けられる）", "とても貴重な"] ] },
  { n: "中心の形", s: "中心の形", w: [
    ["inspect", "in（中を）＋spect（見る）", "検査する、よく調べる"], ["attract", "at（〜へ）＋tract（引く）", "引きつける"], ["distract", "dis（離して）＋tract（引く）", "気を散らす"], ["extract", "ex（外へ）＋tract（引く）", "取り出す、引き抜く"], ["reduce", "re（後ろへ）＋duce（導く）", "減らす"], ["describe", "scribe（書く）が中心", "様子を述べる、描写する"], ["transport", "trans（向こうへ）＋port（運ぶ）", "輸送する"], ["support", "sup（下から）＋port（運ぶ）", "支える、裏づける"] ] },
  { n: "品詞が変わる形", s: "品詞", w: [
    ["decision", "decide（決める）の名詞", "決定"], ["failure", "fail（失敗する）の名詞", "失敗。〜しないこと"], ["variety", "vary（さまざまに変わる）の名詞", "種類の多さ、いろいろ"], ["strengthen", "strength（強さ）の動詞", "強くする"], ["considerable", "量や程度に使う", "かなりの"], ["considerate", "人の気持ちを考える", "思いやりのある"], ["sensible", "よく考えて判断できる", "賢明な、分別のある"], ["sensitive", "小さな変化にも感じる", "敏感な、傷つきやすい"], ["hardly", "hard（一生けんめい）とは別に覚える", "ほとんど〜ない"] ] },
  { n: "前後から決める語", s: "前後", w: [
    ["drought", "雨の降らない時が長く続く", "日照り、干ばつ"], ["scarce", "水、食べ物、お金、時間などに使う", "足りない、乏しい"], ["temporary", "⇔ permanent", "一時的な、仮の"], ["permanent", "⇔ temporary", "ずっと続く、永続する"], ["reluctant", "後ろは to do", "〜したがらない、気が進まない"], ["rural", "⇔ urban", "いなかの"], ["urban", "⇔ rural", "都市の"], ["device", "時計やラジオなど", "装置、機器"] ] },
  { n: "意味が広がる動詞", s: "動詞", w: [
    ["run", "止まらずに動き続ける", "走る、流れる。（機械が）動く。経営する"], ["address", "ある方へ向ける", "宛名を書く。〜に向けて話す。（問題に）取り組む"], ["meet", "出会って、ぴたりと合う", "会う。（求めや基準を）満たす"], ["cover", "上から全体をおおう", "おおう。（範囲を）扱う。（費用を）まかなう。（距離を）進む"], ["draw", "線や人を引く", "描く。引きつける。（結論を）引き出す"], ["hold", "落とさずに保つ", "持つ。（会を）開く。（考えを）抱く"], ["leave", "そのまま置いて離れる", "去る。〜のままにしておく。任せる"], ["raise", "低い所から上げる", "上げる。（金を）集める。（問いを）持ち出す。育てる"] ] },
  { n: "意味が広がる名詞", s: "名詞", w: [
    ["issue", "外へ出てきたもの", "（話し合うべき）問題。（雑誌の）号"], ["account", "数えて、並べて示す", "口座。説明、報告。take 〜 into account で「考慮する」"], ["matter", "もとになる中身", "事がら。物質。（動詞で）重要である"], ["interest", "自分とその物の間の関わり", "興味。利益。利子"], ["figure", "形にしたもの", "数字。図。人の姿、人物"], ["sense", "感じ取ること", "感覚。分別。意味"], ["term", "区切り、限り", "期間。用語。（terms で）条件"], ["subject", "下に置かれて、扱われるもの", "話題。科目。実験を受ける人。be subject to で「〜を受けやすい」"] ] },
  { n: "論説の動詞", s: "論説の動詞", w: [
    ["assume", "自分のほうへ取る", "（証拠なしに）〜だと思いこむ。（役目を）引き受ける"], ["claim", "声を上げて求める", "〜だと主張する。自分のものだと求める。（命を）奪う"], ["maintain", "手に持ち続ける", "保つ。手入れする。〜だと言い続ける"], ["appreciate", "値打ちを見定める", "よさが分かる。感謝する。値上がりする"], ["bear", "重い物を支えて運ぶ", "耐える。（責任、費用を）負う。（実を）結ぶ"], ["observe", "じっと見守る", "観察する。気づく、述べる。（決まりを）守る"], ["reflect", "曲げて返す", "映す、反映する。（on を付けて）よく考える"], ["dismiss", "向こうへ送り出す", "（考えを）退ける。解雇する。解散させる"] ] },
  { n: "論説の抽象語", s: "抽象語", w: [
    ["concept", "まとめてとらえた考え", "概念、考え方"], ["perspective", "ある所からの見え方", "見方、視点"], ["assumption", "assume の名詞", "（証拠なしに）正しいとしていること、前提"], ["evidence", "数えない名詞", "証拠"], ["principle", "もとになる決まり", "原理、主義"], ["consequence", "後に続いて起こること", "結果。of no consequence で「取るに足らない」"], ["distinction", "distinguish（見分ける）の名詞", "区別、違い"], ["tendency", "tend to do（〜しがちだ）の名詞", "傾向、〜しがちなこと"] ] }
];

/* 図 1：前に付く形が、中心の動きの向きを決める。予想してから語を見る */
const KUMI = {
  st: { spect: "見る", tract: "引く", duce: "導く", port: "運ぶ" }, di: { in: "中へ", ex: "外へ", re: "後ろへ", pro: "前へ" },
  w: { spect: { in: ["inspect", "中を見る", "検査する"], ex: ["expect", "外を見て待つ", "予想する、期待する"], re: ["respect", "振り返って見る", "尊敬する"], pro: ["prospect", "前を見る", "見込み"] },
    tract: { ex: ["extract", "外へ引く", "取り出す"], re: ["retract", "後ろへ引く", "引っこめる"] },
    duce: { in: ["induce", "中へ導く", "〜する気にさせる、引き起こす"], re: ["reduce", "後ろへ導く", "減らす"], pro: ["produce", "前へ導き出す", "作り出す"] },
    port: { in: ["import", "中へ運ぶ", "輸入する"], ex: ["export", "外へ運ぶ", "輸出する"], re: ["report", "持ち帰る", "報告する"] } } };
FIGS.tangokumi = host => make(host, { id: "tangokumi", label: "前に付く形と、中心の形を選ぶと、動きの向きと、できる語が出る図", h: 178, state: { s: "tract", d: "ex", o: 0, p: "tractex" },
  controls: [{ type: "choice", id: "s", label: "中心の形", options: Object.entries(KUMI.st).map(([k, t]) => [k, `${k} ${t}`]) }, { type: "choice", id: "d", label: "前に付く形", options: Object.entries(KUMI.di).map(([k, t]) => [k, `${k} ${t}`]) }, { type: "button", label: "できる語を見る", act: st => { st.o = 1; } }],
  draw(x, w, h, st, c) {
    if (st.p !== st.s + st.d) { st.p = st.s + st.d; st.o = 0; }
    const m = w / 2, y = 44, room = st.d === "in" || st.d === "ex", [a, b] = { in: [m - 96, m - 8], ex: [m + 8, m + 96], re: [m + 44, m - 60], pro: [m - 44, m + 60] }[st.d], k = b > a ? 1 : -1;
    if (room) { x.strokeStyle = c.sub; x.lineWidth = 1.5; x.fillStyle = c.fill; x.fillRect(m - 46, 12, 92, 64); x.strokeRect(m - 46, 12, 92, 64); }
    else { seg(x, [m - 110, 74], [m + 110, 74], c.sub, 1); txt(x, "後ろ", [m - 110, 60], c.sub, { s: 13 }); txt(x, "前", [m + 110, 60], c.sub, { a: "right", s: 13 }); }
    seg(x, [a, y], [b, y], c.red, 3); seg(x, [b, y], [b - k * 11, y - 8], c.red, 3); seg(x, [b, y], [b - k * 11, y + 8], c.red, 3); dot(x, [a, y], 5, c.red, c.paper);
    txt(x, `${KUMI.di[st.d]}　＋　${KUMI.st[st.s]}`, [m, 96], c.ink, { a: "center", s: 15 });
    const W = KUMI.w[st.s][st.d]; if (!st.o) return txt(x, "どんな意味になるか、先に予想する", [m, 136], c.sub, { a: "center", s: 14 });
    if (!W) return txt(x, "この組の語は、ふだん使わない", [m, 136], c.ink, { a: "center", s: 15 });
    txt(x, W[0], [m, 126], c.ink, { a: "center", b: 1, s: 22 }); txt(x, W[2], [m, 158], c.red, { a: "center", b: 1, s: 16 });
  },
  read(st) { const same = st.p === st.s + st.d, W = KUMI.w[st.s][st.d], t = `${st.d}（${KUMI.di[st.d]}）と ${st.s}（${KUMI.st[st.s]}）`; return !(same && st.o) ? `${t}を組み合わせる。` : W ? `${t}。${W[0]}：${W[1]} → ${W[2]}` : `${t}。この組の語は、ふだん使わない。`; } });
FIG_TASKS.tangokumi = ["spect で in、ex、re、pro を順に選び、「できる語を見る」を押す前に意味を予想する", "予想と離れていた語を 1 つ選び、直訳から今の意味へ、どうつながるかを言葉にする"];

/* 図 2：同じ動詞の意味が、相手の語で分かれる。[相手, 訳, 英文, 文の訳] */
const HIRO = {
  run: { m: "止まらずに動き続ける", b: [["店、会社を", "経営する", "My aunt runs a flower shop.", "おばは花屋を経営している。"], ["機械が", "動く", "The old clock still runs.", "その古い時計は、まだ動いている。"], ["川、道が", "流れる、通る", "A river runs behind the school.", "学校の裏を川が流れている。"]] },
  address: { m: "ある方へ向ける", b: [["手紙、封筒に", "宛名を書く", "He addressed the letter to his sister.", "彼は、手紙に妹の宛名を書いた。"], ["人々に", "向けて話す", "The mayor addressed the crowd.", "市長は、集まった人々に向けて話した。"], ["問題、原因に", "取り組む", "We must address this problem now.", "私たちは今、この問題に取り組まなければならない。"]] },
  draw: { m: "線や人を引く", b: [["線、絵を", "引く、描く", "She drew a map of the island.", "彼女は島の地図を描いた。"], ["人々を", "引きつける", "The market draws people from other towns.", "その市場には、ほかの町からも人が集まる。"], ["結論を", "引き出す", "What conclusion can we draw from this?", "ここから、どんな結論を引き出せるだろうか。"]] },
  meet: { m: "出会って、ぴたりと合う", b: [["人に", "会う", "I met an old friend on the bus.", "バスで昔の友人に会った。"], ["求め、基準を", "満たす", "This food does not meet our needs.", "この食べ物は、私たちの必要を満たさない。"], ["期限に", "間に合わせる", "We worked all night to meet the deadline.", "しめ切りに間に合わせるため、夜どおし働いた。"]] }
};
FIGS.tangohiro = host => make(host, { id: "tangohiro", label: "動詞の中心の意味を上に、相手の語と訳を下に 3 つ並べた図。選んだ文の行だけに訳が出る", h: 196, state: { k: "run", v: "0", o: 0, p: "run0" },
  controls: [{ type: "choice", id: "k", label: "語", options: Object.keys(HIRO).map(k => [k, k]) }, { type: "choice", id: "v", label: "文", options: [["0", "1 つ目"], ["1", "2 つ目"], ["2", "3 つ目"]] }, { type: "button", label: "訳を見る", act: st => { st.o = 1; } }],
  draw(x, w, h, st, c) {
    if (st.p !== st.k + st.v) { st.p = st.k + st.v; st.o = 0; }
    const o = HIRO[st.k], W = Math.min(w - 16, 420), L = (w - W) / 2;
    x.fillStyle = c.fill; x.fillRect(L, 4, W, 54); x.strokeStyle = c.sub; x.lineWidth = 1; x.strokeRect(L, 4, W, 54);
    txt(x, st.k, [w / 2, 21], c.ink, { a: "center", b: 1, s: 19 }); txt(x, o.m, [w / 2, 44], c.ink, { a: "center", s: 14 });
    o.b.forEach(([a, t], i) => { const on = +st.v === i, y = 72 + i * 41, X = L + 22;
      seg(x, [L + 8, i ? y - 25 : 58], [L + 8, y + 16], c.sub, 1); seg(x, [L + 8, y + 16], [X, y + 16], on ? c.red : c.sub, on ? 3 : 1);
      x.fillStyle = on ? c.redfill : c.paper; x.fillRect(X, y, W - 22, 33); x.strokeStyle = on ? c.red : c.sub; x.lineWidth = on ? 2.5 : 1; x.strokeRect(X, y, W - 22, 33);
      txt(x, a, [X + 10, y + 17], c.ink, { s: 14 }); if (on) txt(x, st.o ? t : "？", [L + W - 10, y + 17], c.red, { a: "right", b: 1, s: 15 }); });
  },
  read(st) { const [, t, en, ja] = HIRO[st.k].b[+st.v]; return st.o && st.p === st.k + st.v ? `${en}　${st.k}：${t}。「${ja}」` : `${en}　この ${st.k} の訳を、声に出して言う。`; } });
FIG_TASKS.tangohiro = ["訳を見る前に、相手の語（店、人々、問題など）から訳を言う", "4 語とも、3 つの訳が中心の意味とどうつながるかを、自分の言葉で言う"];

/* 図 3：めくり札。語を見て訳を言い、めくって確かめる */
FIGS.tangofuda = host => make(host, { id: "tangofuda", label: "この単元の語を 1 枚ずつ出す札。語だけを見て訳を言ってから、めくって確かめる", h: 164, state: { g: "0", i: 0, o: 0, p: "0" },
  controls: [{ type: "choice", id: "g", label: "どの語にするか", options: TANGO.map((k, i) => [String(i), k.s]) }, { type: "button", label: "訳を見る", act: st => { st.o = 1; } }, { type: "button", label: "次の語", act: st => { st.i = (st.i + 1) % TANGO[+st.g].w.length; st.o = 0; } }],
  draw(x, w, h, st, c) {
    if (st.p !== st.g) { st.p = st.g; st.i = 0; st.o = 0; }
    const [a, b, d] = TANGO[+st.g].w[st.i], base = x.font;
    x.fillStyle = st.o ? c.fill : c.paper; x.fillRect(8, 6, w - 16, h - 12); x.strokeStyle = c.sub; x.lineWidth = 1.5; x.strokeRect(8, 6, w - 16, h - 12);
    txt(x, a, [w / 2, st.o ? 32 : 80], c.ink, { a: "center", b: 1, s: 25 });
    if (!st.o) return;
    /* 長い訳は、句読点か＋の後ろで行を分ける。英語の語の途中では切らない */
    const lines = (s, z, bold) => { x.font = (bold ? "bold " : "") + base.replace(/^[^\d]*[\d.]+px/, z + "px"); const out = [""]; let cut = 0;
      for (const p of s.match(/[A-Za-z]+\s?|[^A-Za-z]/g)) { const L = out.length - 1; if (x.measureText(out[L] + p).width > w - 40) { const k = cut || out[L].length; out.push(out[L].slice(k) + p); out[L] = out[L].slice(0, k); cut = 0; } else { out[L] += p; if (/[。、＋]/.test(p)) cut = out[L].length; } }
      x.font = base; return out.filter(Boolean); };
    const put = (s, y, col, z, bold) => { const T = lines(s, z, bold); T.forEach((t, i) => txt(x, t, [w / 2, y + (i - (T.length - 1) / 2) * (z + 6)], col, { a: "center", b: bold, s: z })); };
    put(b, 72, c.sub, 13, 0); put(d, 122, c.red, 15, 1);
  },
  read(st) { const K = TANGO[+st.g], i = st.p === st.g ? st.i : 0, o = st.p === st.g && st.o, [a, b, d] = K.w[i]; return `${K.n}　${i + 1} ／ ${K.w.length} 語目。${o ? `${a}。手がかり：${b}。訳：${d}` : `「${a}」の訳を、声に出して言う`}`; } });
FIG_TASKS.tangofuda = ["1 組を選び、「訳を見る」を押す前に訳を言う。言えなかった語は紙に書き出す", "次の日に、書き出した語だけをもう一度めくる。訳が 2 つ以上ある語は、2 つとも言う"];

const itiran = (i, use) => [`${TANGO[i].n}\n${TANGO[i].w.map(([a, , d]) => `**${a}** ${d}`).join("\n")}`, use];

MICHI.add({
  sub: "eigo", id: "tango1", name: "語の形と意味の広がり", course: "語彙", order: 100, need: ["bunkei", "kankei"],
  goal: "知らない語の意味を、語の形、前後の文、中心の意味の 3 つから決め、よく使う多義語と抽象語を文に合わせて訳せるようになる。",

  lesson: [
    { name: "意味を決める 3 つの道",
      body: [
        "The prize was unexpected. の unexpected を、初めて見たとします。un は「〜でない」、expect は「予想する」です。「予想していなかった」と見当がつきます。これが 1 つ目の道、**語の形** です。",
        "The bread was a week old and too stale to eat. の stale は、形を見ても分かりません。しかし、1 週間たって食べられないパンなので、「古くなった」と読めます。2 つ目の道は、**前後の文** です。",
        "She runs a small hotel. の run は、知っている語です。それでも「走る」では合いません。run の中心は「止まらずに動き続ける」です。相手がホテルなら「動かし続ける」、つまり「経営する」になります。3 つ目の道は、**中心の意味からの広がり** です。2 つ以上の意味を持つ語を **多義語** といいます。",
        "使う順番は、いつも同じです。\n1　前後を読み、文に合う意味を予想する。\n2　知らない語なら、形で予想を確かめる。知っている語なら、中心の意味に戻って広げる。\n3　決めた意味を文に入れて、読み直す。",
        "この単元で「中心」と書くのは、いくつかの訳をつなぐために、こちらで付けた短い言い方です。語源とは限りません。",
        "語は 65 語です。公開されている頻度の一覧（New General Service List）と、過去問の本文に出た回数を参考に選びました。最後の 2 節は、二次の論説で効く語です。1 日に 1 節で十分です。" ],
      ex: { q: "unsatisfactory の意味を決めなさい。 The student's answer was unsatisfactory, so the teacher asked the same question again.",
        steps: [
          ["前後：so the teacher asked the same question again", "同じ質問をもう一度しています。答えは足りなかったのだと予想できます。"],
          ["形：un＋satisfactory", "un は「〜でない」です。satisfactory は satisfy（満足させる）の仲間です。"],
          ["「生徒の答えは不十分だったので、先生は同じ質問をもう一度した」", "文に入れると、so（それで）の前と後がつながります。"] ],
        a: "不十分な、満足できない" },
      check: { type: "choice", q: "damp の意味はどれですか。 The room under the kitchen was damp. The walls felt wet, and our paper boxes had become soft.", to: 0, opts: [
        { t: "湿った", ok: true, why: "2 つ目の文が、壁がぬれ、紙の箱がやわらかくなったと説明しています。形に手がかりのない語なので、前後から決めます。" },
        { t: "暗い", why: "台所の下の部屋なので暗そうですが、明るさの話は出てきません。2 つ目の文の wet と soft に合う意味を選びます。" },
        { t: "せまい", why: "広さの話は出てきません。場所のイメージだけで決めています。" },
        { t: "寒い", why: "温度の話は出てきません。wet と soft を説明できる意味を選びます。" } ] } },

    { name: "語の前に付く形",
      body: [
        "happy に un を付けると unhappy、understand に mis を付けると misunderstand（誤解する）です。語の前に付いて意味を足す部分を **接頭辞** といいます。\nun・in・dis：〜でない、反対　mis：誤って\npre：前もって　re：もとへ、再び　over：越えて、上から",
        "**discourage** やる気をなくさせる\nThe rain did not discourage the runners.＝雨でも、走者たちのやる気はなくならなかった。\n**disappear** 消える\nThe snow disappeared in a day.＝雪は 1 日で消えた。",
        "**mislead** 誤解させる\nThe photo on the box misled many buyers.＝箱の写真が、多くの買い手を誤解させた。\n**predict** 予測する\nNobody can predict the exact time.＝正確な時刻は、だれにも予測できない。",
        "**replace** 取って代わる、取りかえる\nBuses replaced the old trains.＝古い列車に代わって、バスが走るようになった。\n**overlook** 見落とす\nI overlooked a mistake on page 3.＝3 ページの誤りを見落とした。気づいていて許すなら「大目に見る」、丘や部屋が主語なら「見下ろす」です。",
        "**independent** 頼らない、独立した\nShe wants to be independent of her parents.＝彼女は、親に頼らずに暮らしたいと思っている。\n**invaluable** とても貴重な\nYour advice was invaluable.＝あなたの助言は、とても貴重だった。「値を付けられないほど」なので、「価値がない」とは逆です。",
        "形だけで決めると、外れることもあります。include の in は「中に」です。understand は「下に立つ」と分けても、今の意味になりません。形は予想に使い、必ず文に入れて確かめます。" ],
      ex: { q: "overlooked を訳しなさい。 Many readers overlooked the date at the top of the page and believed that the old story was today's news.",
        steps: [
          ["前後：古い記事を、今日のニュースだと信じた", "日付を見ていれば、そうは思いません。日付に気づかなかったのです。"],
          ["形：over＋look", "「越えて見る」ので、目が上を通りすぎて「見落とす」とつながります。"],
          ["「大目に見る」「見下ろす」を入れてみる", "日付を許す話でも、高い所から見る話でもありません。「見落とす」に決まります。"] ],
        a: "見落とした（多くの読者は、ページの上にある日付を見落とし、古い記事を今日のニュースだと信じた）" },
      check: { type: "choice", q: "in が「〜でない」という意味で付いている語はどれですか。", to: 1, opts: [
        { t: "incorrect", ok: true, why: "correct（正しい）に「〜でない」の in が付いて、「正しくない」です。" },
        { t: "include", why: "「中に入れる、含む」です。この in は「中に」です。" },
        { t: "income", why: "「入ってくるお金、収入」です。この in は「中に」です。" },
        { t: "indoor", why: "「屋内の」です。この in は「中に」です。" } ] } },

    { name: "語の中心の形",
      body: [
        "inspect（検査する）と respect（尊敬する）には、同じ spect が入っています。もとのラテン語で「見る」という意味です。inspect は「中を見る」、respect は「振り返って見る」から来ました。語の中心になるこの部分を、**語根** といいます。\nspect：見る　tract：引く　duce：導く　scribe：書く　port：運ぶ",
        "**inspect** 検査する\nThey inspect the elevator every year.＝エレベーターは、毎年検査される。\n**reduce** 減らす\nWe reduced the amount of plastic.＝プラスチックの量を減らした。",
        "**attract** 引きつける\nThe smell of bread attracts people to the shop.＝パンのにおいが、人を店に引きよせる。\n**distract** 気を散らす\nThe noise distracted me from my work.＝音で気が散って、仕事に集中できなかった。\n**extract** 取り出す\nThey extract oil from the seeds.＝種から油を取り出す。",
        "**describe** 様子を述べる\nCan you describe the man you saw?＝見た男の様子を話せますか。目的語をすぐ後ろに置き、about は付けません。",
        "**transport** 輸送する\nTrucks transport the fish to the city.＝トラックが、魚を都市へ運ぶ。\n**support** 支える、裏づける\nThe facts support her story.＝事実が、彼女の話を裏づけている。",
        "reduce の「後ろへ導く」と「減らす」のように、直訳と今の意味が離れた語もあります。下の図で、予想が当たる語と、離れる語を見分けてください。" ],
      fig: "tangokumi",
      ex: { q: "extracts と transports の意味を、形と前後から決めて訳しなさい。 The company extracts salt from sea water and transports it by train.",
        steps: [
          ["extracts：ex（外へ）＋tract（引く）", "後ろに salt from sea water とあります。海水の外へ塩を引き出すので、「取り出す」です。"],
          ["transports：trans（向こうへ）＋port（運ぶ）", "後ろに by train とあります。列車で運ぶので、「輸送する」です。"],
          ["it は salt", "and は extracts と transports をつなぎ、運ばれるのは塩です。"] ],
        a: "その会社は、海水から塩を取り出し、それを列車で輸送している。" },
      check: { type: "choice", q: "（　）に入る語はどれですか。 The birds outside the window (　) him from the lesson, and he did not hear the teacher's question.", to: 2, opts: [
        { t: "distracted", ok: true, why: "dis（離して）＋tract（引く）で、心を授業から引き離しています。distract 人 from 〜の形です。" },
        { t: "attracted", why: "鳥が心を「引きつけた」のは確かですが、後ろは from the lesson です。attract は「〜へ」引くので、attract 人 to 〜の形で使います。" },
        { t: "extracted", why: "extract は、中にある物を外へ取り出すことです。彼が授業から抜き取られた、という話になります。" },
        { t: "supported", why: "support は「支える」です。先生の質問が聞こえなかったこととつながりません。" } ] } },

    { name: "語の終わりと品詞",
      body: [
        "succeed（成功する）、success（成功）、successful（成功した）、successfully（うまく）は、1 つの家族です。終わりの形が変わると、品詞が変わります。語の後ろに付くこの部分を **接尾辞** といいます。\n名詞：-tion、-ment、-ness、-ity、-ure\n形容詞：-ful（多い）、-less（ない）、-able（できる）、-ive\n動詞：-en、-ize、-ify（〜にする）　副詞：-ly",
        "**decision** 決定（← decide）\nWe made the decision in five minutes.＝私たちは 5 分で決めた。\n**failure** 失敗（← fail）\nThe first test ended in failure.＝最初の試験は、失敗に終わった。",
        "**variety** いろいろ（← vary）\nThey sell a variety of seeds.＝いろいろな種を売っている。\n**strengthen** 強くする（← strong、strength）\nThis exercise strengthens your legs.＝この運動は、足を強くする。",
        "もとの語が同じでも、終わりが違うと意味が分かれる組があります。\n**considerable** かなりの\nThe repair cost a considerable amount of money.＝修理に、かなりのお金がかかった。\n**considerate** 思いやりのある\nIt was considerate of you to close the door quietly.＝静かに閉めてくれて、あなたは思いやりがある。",
        "**sensible** 賢明な\nIt was sensible of her to take a map.＝地図を持って行ったのは、賢明だった。\n**sensitive** 敏感な\nMy skin is sensitive to sunlight.＝私の肌は、日光に弱い。",
        "-ly を付けると、意味が離れる副詞もあります。\n**hardly** ほとんど〜ない（work hard の hard は「一生けんめいに」）\nI could hardly hear him.＝彼の声は、ほとんど聞こえなかった。" ],
      ex: { q: "（　）に fail を正しい形にして入れ、訳しなさい。 His (　) to answer the letter made her angry.",
        steps: [
          ["His と made の間", "made が文の動詞です。（　）は主語の中心で、His の後ろなので名詞です。"],
          ["fail → failure", "fail の名詞は -ure の形です。failure to do で「〜しないこと」という意味にもなります。"],
          ["「彼が手紙に返事をしなかったので、彼女は怒った」", "名詞を「彼が〜しなかった」と文に戻すと、自然な日本語になります。"] ],
        a: "failure　彼が手紙に返事をしなかったので、彼女は怒った。" },
      check: { type: "word", q: "decide を名詞の形にして、（　）に 1 語で入れなさい。 After a long talk, they finally made a (　) to sell the house.", ans: ["decision"], to: 3,
        traps: [["decide", "a の後ろなので、名詞の形が要ります。decide は動詞です。"], ["deciding", "a の後ろには、名詞 decision を置きます。make a decision でひとまとまりです。"], ["decisions", "前に a があるので、1 つを表す形にします。"], ["decition", "惜しい形です。t でなく s を使います。"]],
        after: "make a decision to do で「〜することに決める」です。「長く話し合って、とうとう家を売ることに決めた」となります。" } },

    { name: "前後の文から決める",
      body: [
        "初めて見る語の近くには、手がかりが置かれていることがよくあります。手がかりには、4 つの型があります。",
        "**(1) 言いかえ**　コンマ、that is（つまり）、or（すなわち）の後ろで説明する型です。\n**drought** 日照り、干ばつ\nThe farmers feared a drought, that is, a long time without rain.＝農家の人たちは、日照り、つまり長く雨の降らないことを恐れていた。",
        "**(2) 対比**　but、while、unlike、however、by contrast の前と後は、反対の意味になることが多くあります。\n**scarce** 足りない\nWater is easy to find in winter but scarce in August.＝水は、冬はすぐ見つかるが、8 月には足りなくなる。",
        "反対の語は、組で覚えます。\n**temporary** 仮の　**permanent** ずっと続く\nThis bridge is only temporary; a permanent one will open next year.＝この橋は仮のもので、ずっと使う橋が来年開通する。\n**rural** いなかの　**urban** 都市の\nHe left his quiet rural village for an urban life.＝彼は静かないなかの村を出て、都市で暮らし始めた。",
        "**(3) 例**　such as、like、for example の後ろから、まとめの語の意味が分かります。\n**device** 装置、機器\nThe shop repairs small devices, such as clocks and radios.＝その店は、時計やラジオのような小さな機器を直している。",
        "**(4) 原因と結果**　because、so、so 〜 that でつながる 2 つは、片方が分かれば、もう片方を予想できます。\n**reluctant** 〜したがらない\nHe was reluctant to swim because the water was cold.＝水が冷たかったので、彼は泳ぎたがらなかった。",
        "手がかりのない語もあります。そのときは「よい意味か、悪い意味か」だけを決めて、先へ進みます。" ],
      ex: { q: "reticent の意味を決めなさい。 Unlike her brother, who talks to everyone, Mia is reticent. At dinner she may not say a single word.",
        steps: [
          ["Unlike her brother, who talks to everyone", "Unlike は「〜とは違って」です。ミアは、だれとでも話す兄の反対です。"],
          ["At dinner she may not say a single word", "後ろの文が例です。ひと言も話さないことがあります。"],
          ["「無口な」", "2 つの手がかりのどちらにも合います。"] ],
        a: "無口な、あまり話さない" },
      check: { type: "choice", q: "obsolete の意味はどれですか。 By 1990 the machine was obsolete: newer ones did the same job in half the time, and nobody made parts for it any more.", to: 4, opts: [
        { t: "時代おくれの", ok: true, why: "コロンの後ろが説明です。新しい機械のほうが速く、部品も作られていないので、「古くなって、もう使われない」です。" },
        { t: "発明されたばかりの", why: "newer ones は、別の新しい機械です。この機械のほうが古いので、逆の意味になります。" },
        { t: "値段の高い", why: "値段の話は出てきません。説明にあるのは、速さと部品のことです。" },
        { t: "手入れの行き届いた", why: "部品を作る人がいないので、直すのもむずかしい機械です。" } ] } },

    { name: "意味が広がる動詞",
      body: [
        "知っている動詞ほど、いつもの訳で読んで失敗します。中心の意味を 1 つ覚え、**相手の語**（目的語や主語）を見て訳を決めます。",
        "**run** 止まらずに動き続ける → 走る、流れる、動く、経営する\nThe engine is still running.＝エンジンは、まだ動いている。\n**address** ある方へ向ける → 宛名を書く、〜に向けて話す、（問題に）取り組む\nWe must address the noise problem.＝騒音の問題に取り組まなければならない。",
        "**meet** 出会って、ぴたりと合う → 会う、（求めや基準を）満たす\nThe farm cannot meet the demand for milk.＝その農場では、求められる量の牛乳を出せない。\n**cover** 上から全体をおおう → おおう、（範囲を）扱う、（費用を）まかなう、（距離を）進む\nFifty dollars will cover the taxi.＝50 ドルあれば、タクシー代に足りる。",
        "**draw** 線や人を引く → 描く、引きつける、（結論を）引き出す\nThe market draws visitors from other towns.＝その市場は、ほかの町からも客を集めている。\n**hold** 落とさずに保つ → 持つ、（会を）開く、（考えを）抱く\nMany people hold the same view.＝同じ考えを持つ人は多い。",
        "**leave** そのまま置いて離れる → 去る、〜のままにしておく、任せる\nLeave the rest to me.＝残りは私に任せてください。\n**raise** 低い所から上げる → 上げる、（金を）集める、（問いを）持ち出す、育てる\nThey raised money for the library.＝図書館のために、お金を集めた。",
        "下の図では、run、address、draw、meet の訳が、相手の語によって分かれます。訳を見る前に、自分で言ってください。" ],
      fig: "tangohiro",
      ex: { q: "2 つの runs を訳し分けなさい。 My uncle runs the only bus that runs between the two villages.",
        steps: [
          ["1 つ目：主語は My uncle、相手は the only bus", "人がバスを「動かし続ける」ので、「運行している」です。相手が会社や店なら「経営する」と訳します。"],
          ["2 つ目：主語は bus、後ろに目的語がない", "that は the only bus を受けています。バスが道を行き来するので、「走る」です。"],
          ["中心は、どちらも「止まらずに動き続ける」", "だれが動かすのか、何が動くのかで、訳が分かれます。"] ],
        a: "私のおじは、その 2 つの村の間を走るただ 1 本のバスを運行している。" },
      check: { type: "choice", q: "下線の meet と同じ意味で使われている文はどれですか。 This old heater does not __meet__ the new safety standards.", to: 5, opts: [
        { t: "The small hotel could not meet our needs.", ok: true, why: "相手が standards（基準）や needs（必要）のとき、meet は「満たす」です。" },
        { t: "I am going to meet my aunt at the airport.", why: "相手が人なので、「会う、出迎える」です。" },
        { t: "The two rivers meet near the old bridge.", why: "目的語がなく、川が主語です。「合流する」です。" },
        { t: "The chess club meets every Friday after school.", why: "目的語がなく、クラブが主語です。「集まる」です。" } ] } },

    { name: "意味が広がる名詞",
      body: [
        "名詞では、**前後の動詞と、つながる語** を見て訳を決めます。",
        "**issue** 外へ出てきたもの → （話し合うべき）問題、（雑誌の）号\nWater is an important issue in this region.＝水は、この地方の大切な問題だ。\n**account** 数えて、並べて示す → 口座、説明、報告\nHe gave a clear account of the accident.＝彼は、事故の様子をはっきり説明した。take 〜 into account は「〜を考えに入れる」です。",
        "**matter** もとになる中身 → 事がら、物質\nIt is a matter of time.＝それは時間の問題だ。動詞の It does not matter. は「重要でない、かまわない」です。\n**interest** 自分とその物の間の関わり → 興味、利益、利子\nThe bank pays interest.＝銀行は利子を払う。",
        "**figure** 形にしたもの → 数字、図、人の姿、人物\nThe figures in this report are wrong.＝この報告書の数字は間違っている。\n**sense** 感じ取ること → 感覚、分別、意味\nIn what sense is he rich?＝彼は、どういう意味で豊かなのか。make sense は「意味が通る」です。",
        "**term** 区切り、限り → 期間、用語、（terms で）条件\nThis is a legal term.＝これは法律の用語だ。\n**subject** 下に置かれて、扱われるもの → 話題、科目、実験を受ける人\nThe subjects slept in the lab for six hours.＝実験の参加者は、研究室で 6 時間眠った。be subject to 〜は「〜を受けやすい、〜に左右される」です。",
        "つながりが見えないときは、もとから別の語かもしれません。「場合」の case と「箱」の case は、つづりが同じだけの別の語です。" ],
      ex: { q: "accounts と agree を訳しなさい。 The accounts of the two witnesses agree on one point: the light was green.（witness 目撃者）",
        steps: [
          ["accounts of the two witnesses", "目撃者が出すものなので、「口座」では合いません。見たことを順に示す「説明」、つまり「証言」です。"],
          ["agree on one point", "主語は人でなく accounts です。説明どうしが「賛成する」のではなく、「一致する」です。"],
          ["the light was green", "コロンの後ろが、一致した 1 点の中身です。"] ],
        a: "2 人の目撃者の証言は、1 つの点で一致している。信号は青だった、という点だ。" },
      check: { type: "choice", q: "figures の意味はどれですか。 The total is wrong because the figures in the second line were added twice.", to: 6, opts: [
        { t: "数字", ok: true, why: "total（合計）と added（足した）が手がかりです。足し算をするのは「数字」です。" },
        { t: "人物", why: "a public figure（世に知られた人物）のような使い方です。人を合計に足す話ではありません。" },
        { t: "図", why: "本や報告書の figure 1 は「図 1」です。ここでは、足して合計を出しているので合いません。" },
        { t: "体つき", why: "人の姿を言う使い方です。2 行目に書いてあるものではありません。" } ] } },

    { name: "論説でよく使う動詞",
      body: [
        "ここからは、二次の論説で、訳の決め手になりやすい語です。「だれが、何を」を確かめて訳します。",
        "**assume** 自分のほうへ取る → （証拠なしに）思いこむ、（役目を）引き受ける\nDo not assume that silence means agreement.＝だまっているから賛成だと思いこんではいけない。\n**claim** 声を上げて求める → 主張する、（命を）奪う\nThe company claims that the river is clean.＝会社は、川はきれいだと主張している。",
        "**maintain** 手に持ち続ける → 保つ、手入れする、言い続ける\nHe maintains that he was at home.＝彼は、家にいたと言い続けている。\n**appreciate** 値打ちを見定める → よさが分かる、感謝する\nFew people appreciate the difficulty of this job.＝この仕事のむずかしさを分かっている人は少ない。目的語がなければ「値上がりする」です。",
        "**bear** 重い物を支えて運ぶ → 耐える、（責任、費用を）負う、（実を）結ぶ\nThe city must bear the cost.＝市が費用を負担しなければならない。過去形は bore です。\n**observe** じっと見守る → 観察する、気づく、述べる、（決まりを）守る\nVisitors must observe the rules.＝来た人は、決まりを守らなければならない。",
        "**reflect** 曲げて返す → 映す、反映する\nThe price reflects the quality of the wood.＝値段には、木の質が表れている。reflect on 〜は「〜についてよく考える」です。\n**dismiss** 向こうへ送り出す → （考えを）退ける、解雇する\nThey dismissed the idea as a dream.＝彼らは、その考えを夢だと言って相手にしなかった。" ],
      ex: { q: "claims と appreciate に気をつけて訳しなさい。 The writer claims that we do not appreciate clean water until we lose it.",
        steps: [
          ["claims that 〜", "that 節が続くので「〜だと主張する」です。正しいと決まったわけではありません。"],
          ["appreciate clean water", "相手は「きれいな水」です。人に礼を言う話ではないので、「値打ちが分かる、ありがたいと思う」です。"],
          ["not 〜 until …", "「…するまで〜ない」です。「失って初めて〜」と前から訳すこともできます。"] ],
        a: "きれいな水のありがたさは、失って初めて分かるものだと、筆者は主張している。" },
      check: { type: "choice", q: "appreciated の意味はどれですか。 Land near the new station has appreciated by ten percent in two years.", to: 7, opts: [
        { t: "値上がりした", ok: true, why: "主語は土地で、目的語がありません。by ten percent は変わった幅です。「値打ちが上がった」です。" },
        { t: "感謝された", why: "I appreciate your help. の使い方です。土地に礼を言う話ではなく、受け身の形でもありません。" },
        { t: "理解された", why: "目的語を取って「よさや大切さが分かる」と使う意味です。ここには目的語がなく、by ten percent と合いません。" },
        { t: "広くなった", why: "ten percent だけを見て、広さの話だと思った読みです。appreciate に「広がる」という意味はありません。" } ] } },

    { name: "論説の抽象語",
      body: [
        "論説には、形のないものを表す名詞が続きます。漢字 2 字の訳を当てるだけで止まらず、**動詞や文に戻して** 訳すと、意味が見えます。",
        "**concept** 概念、考え方\nChildren learn the concept of time slowly.＝子どもは、時間という考え方を少しずつ身につける。\n**perspective** 見方\nLook at the room from a child's perspective.＝子どもの身になって、部屋を見なさい。",
        "**assumption** 正しいとしていること（← assume）\nThe plan rests on the assumption that oil will stay cheap.＝その計画は、石油がずっと安いと決めてかかっている。\n**evidence** 証拠\nThere is no evidence that he was there.＝彼がそこにいたという証拠はない。どちらも、後ろの that 〜が中身を言っています。",
        "**principle** 原理、主義\nThe two machines work on the same principle.＝その 2 つの機械は、同じ原理で動く。\n**consequence** 結果\nThe delay had serious consequences for the farmers.＝その遅れは、農家の人に重い結果をもたらした。of no consequence は「取るに足らない」です。",
        "**distinction** 区別、違い（← distinguish）\nWe must draw a distinction between price and value.＝値段と値打ちを、分けて考えなければならない。\n**tendency** 傾向（← tend to do）\nPeople have a tendency to remember the last thing they hear.＝人は、最後に聞いたことを覚えていることが多い。",
        "ここまでの 65 語は「まとめ」に並べてあります。下の図は、その語の札です。1 日に 1 組ずつ、訳を言ってからめくってください。" ],
      fig: "tangofuda",
      ex: { q: "名詞を動詞に戻して訳しなさい。 There is a growing tendency to overlook the distinction between having information and understanding it.",
        steps: [
          ["a growing tendency to overlook", "「見落とすという増える傾向」を、「見落とす人が増えている」と動詞に戻します。"],
          ["the distinction between A and B", "「A と B の区別」は、「A と B が違うこと」です。A は having information、B は understanding it です。"],
          ["it は information", "情報を「持っている」ことと「理解している」ことが比べられています。"] ],
        a: "情報を持っていることと、それを理解していることは違うのに、それを見落とす人が増えている。" },
      check: { type: "choice", q: "次の文と同じ内容の文はどれですか。 The hotel makes no distinction between guests who pay a lot and guests who pay a little.", to: 8, opts: [
        { t: "The hotel treats all its guests in the same way.", ok: true, why: "make no distinction between A and B は「A と B を区別しない」です。払う額で扱いを変えていません。" },
        { t: "The hotel asks all its guests to pay the same amount.", why: "多く払う客と少なく払う客がいると書いてあります。同じなのは、払う額でなく扱いです。" },
        { t: "The hotel is not famous among people who pay a lot.", why: "distinction には「優れていること」という意味もありますが、make no distinction between A and B は「区別しない」です。" },
        { t: "The hotel does not know how much each guest pays.", why: "知らないとは書かれていません。分けて扱わない、という話です。" } ] } }
  ],

  points: [
    itiran(0, "見慣れない長い語に出会ったとき。形で予想し、文に入れて確かめる。understand のように、分けても意味が出ない語もある"),
    itiran(1, "同じ語根を持つ語を、まとめて覚えるとき。直訳と今の意味が離れた語（respect、reduce など）は、例文で覚える"),
    itiran(2, "（　）に入る形を選ぶとき、名詞を文に戻して訳すとき。hardly は、hard の意味で訳さない"),
    itiran(3, "言いかえ、対比、例、原因と結果を探す。手がかりがなければ、よい意味か悪い意味かだけを決めて進む"),
    itiran(4, "いつもの訳で文が変になったとき。中心の意味に戻り、目的語と主語を見て訳を決める"),
    itiran(5, "前後の動詞と、つながる語を見て決める。箱の case のように、つづりが同じだけの別の語もある"),
    itiran(6, "二次の和訳で、だれが何をしているかを確かめて訳す。前置詞の有無（reflect と reflect on）でも意味が変わる"),
    itiran(7, "訳語を当てるだけで分かりにくいとき、「〜だと決めてかかる」「〜しがちだ」と、動詞や文に戻す")
  ],

  basic: [
    { type: "choice", q: "misled の意味はどれですか。 The word “homemade” on the label misled many customers. The cakes were in fact made in a large factory.", to: 1, opts: [
      { t: "誤解させた", ok: true, why: "mis（誤って）＋lead（導く）です。手作りだと思わせたのに、実際は工場で作っていました。misled は mislead の過去形です。" },
      { t: "引きつけた", why: "ラベルで客が集まったかもしれませんが、それは attract です。in fact（実際には）が、思わせたことと事実の食い違いを示しています。" },
      { t: "がっかりさせた", why: "本当のことを知れば、がっかりするかもしれません。しかし misled は、間違ったほうへ導くことです。形の mis と lead に戻ります。" },
      { t: "安心させた", why: "文字だけを見た客の気持ちの想像です。形の mis（誤って）と合いません。" } ] },
    { type: "word", q: "「親に頼らない」という意味になるように、depend をもとにした形容詞を 1 語で入れなさい。 After she found a job in the city, she became (　) of her parents.", ans: ["independent"], to: 1,
      traps: [["dependent", "「頼っている」という逆の意味です。「〜でない」を表す部分を前に付けます。後ろの前置詞も、dependent なら on です。"], ["undependent", "否定の形を付ける考えは合っています。この語に付くのは un でなく in です。"], ["independence", "名詞の「独立」です。became の後ろで彼女の様子を言うので、形容詞にします。"], ["independant", "惜しい形です。つづりの終わりは -ent です。"]],
      after: "in（〜でない）＋dependent（頼っている）です。be independent of 〜で「〜に頼らない」となります。" },
    { type: "choice", q: "（　）に入る語はどれですか。 The museum has free concerts on Sundays to (　) young people who have never been there.", to: 2, opts: [
      { t: "attract", ok: true, why: "at（〜へ）＋tract（引く）で「引きつける」です。来たことのない若者を、博物館へ引きよせるための音楽会です。" },
      { t: "distract", why: "「気を散らす」です。引き離す向きなので、来てもらう目的と合いません。" },
      { t: "extract", why: "「取り出す」です。中にある物を外へ出すときに使います。" },
      { t: "inspect", why: "「検査する」です。若者を調べるために音楽会を開く話になります。" } ] },
    { type: "word", q: "strong を動詞の形にして、1 語で入れなさい。 The old bridge was shaking, so they used steel to (　) it.", ans: ["strengthen"], to: 3,
      traps: [["strong", "to の後ろで it を目的語に取るので、動詞が要ります。strong は形容詞です。"], ["strength", "「強さ」という名詞です。ここに en を付けると動詞になります。"], ["strongen", "en を付ける考えは合っています。strong の o が e に変わった名詞 strength に付けます。"], ["strengthens", "to の後ろなので、s の付かない形にします。"]],
      after: "strong → strength（強さ）→ strengthen（強くする）です。「古い橋がゆれていたので、鋼を使って強くした」となります。" },
    { type: "choice", q: "次の文と同じ内容の文はどれですか。 The speaker's voice was so low that we could hardly hear her.", to: 3, opts: [
      { t: "We heard almost nothing the speaker said.", ok: true, why: "hardly は「ほとんど〜ない」です。almost nothing（ほとんど何も〜ない）が同じ意味です。" },
      { t: "We tried hard to hear what the speaker said.", why: "hard（一生けんめいに）と取り違えています。hardly は、別の意味の副詞です。" },
      { t: "We heard the speaker well, though her voice was low.", why: "「よく聞こえた」では逆です。so 〜 that の後ろは、声が小さかった結果です。" },
      { t: "We did not want to hear what the speaker said.", why: "聞きたくなかったとは書かれていません。could hardly は、したくてもほとんどできなかったことを言います。" } ] },
    { type: "choice", q: "[ア] と [イ] に入る語の組み合わせとして正しいものを 1 つ選びなさい。 It was [ア] of you to turn down the lights while the baby was sleeping. A baby's eyes are [イ] to strong light.", cols: ["ア", "イ"], to: 3,
      opts: [
        { t: ["considerate", "sensitive"], ok: true, why: "人のふるまいをほめる It was 〜 of you to do に入るのは、「思いやりのある」considerate です。光に「敏感な」は sensitive です。" },
        { t: ["considerate", "sensible"] },
        { t: ["considerable", "sensitive"] },
        { t: ["considerable", "sensible"] } ],
      traps: [["ア", "considerable", "considerable は、量や程度が「かなりの」です。人のふるまいには使えません。"], ["イ", "sensible", "sensible は「賢明な、分別のある」です。光に強く反応することは sensitive to 〜で言います。"]] },
    { type: "choice", q: "arid の意味はどれですか。 Most of the island is arid. The south, by contrast, gets rain almost every day, and thick forests cover its hills.", to: 4, opts: [
      { t: "雨が少なく、乾いた", ok: true, why: "by contrast（それに対して）の後ろに、雨が多く森が深い南の話が続きます。その反対なので、「乾いた」です。" },
      { t: "緑が多く、豊かな", why: "それは南の様子です。by contrast を見落とし、前と後ろを同じ意味だと読んでいます。" },
      { t: "平らで、低い", why: "hills の反対を考えた読みです。南の説明の中心は、雨と森です。" },
      { t: "人が少なく、静かな", why: "人の数の話は出てきません。" } ] },
    { type: "choice", q: "frugal の意味はどれですか。 My uncle is rich but frugal. He mends his old socks, makes his own lunch every day, and turns off every light he can.", to: 4, opts: [
      { t: "むだづかいをしない", ok: true, why: "2 つ目の文に、例が 3 つ並んでいます。どれも、お金や物を大切に使う行動です。but は、金持ちなのに、とつないでいます。" },
      { t: "人にお金をよく使う", why: "but の前の rich から、気前のよい人だと予想した読みです。例は、どれも出ていくお金を減らす行動です。" },
      { t: "約束をよく忘れる", why: "明かりを消して回る人です。忘れることを示す例はありません。" },
      { t: "お金に困っている", why: "例の行動だけなら合いそうですが、同じ文に rich（金持ち）とあります。" } ] },
    { type: "choice", q: "下線の run と同じ意味で使われている文はどれですか。 Her parents __run__ a small bakery near the station.", to: 5, opts: [
      { t: "He wants to run his own school some day.", ok: true, why: "相手が bakery（パン屋）や school（学校）なので、どちらも「経営する」です。" },
      { t: "The number 5 buses run every ten minutes.", why: "目的語がなく、バスが主語です。「運行している、走る」です。" },
      { t: "The road runs along the coast for ten miles.", why: "目的語がなく、道が主語です。「通っている、のびている」です。" },
      { t: "This machine does not run on ordinary oil.", why: "目的語がなく、機械が主語です。run on 〜で「〜で動く」です。" } ] },
    { type: "choice", q: "次の文と同じ内容の文はどれですか。 The new rule does not address the cause of the accidents.", to: 5, opts: [
      { t: "The new rule does nothing about what makes the accidents happen.", ok: true, why: "相手が cause（原因）なので、address は「取り組む」です。does nothing about 〜（〜に何もしない）が、address しないことに当たります。" },
      { t: "The new rule does not say in which places the accidents happened.", why: "「住所」の address から考えた読みです。ここでは動詞で、相手は場所でなく原因です。" },
      { t: "The new rule was not the thing that made the accidents happen.", why: "決まりが原因かどうかの話に変わっています。もとの文は、原因に手を付けていないと言っています。" },
      { t: "The new rule was not sent to the people who caused the accidents.", why: "手紙に「宛名を書く」意味に寄せた読みです。相手は人でなく、cause（原因）です。" } ] },
    { type: "choice", q: "下線の account と同じ意味で使われている文はどれですか。 Her __account__ of the trip made us laugh.", to: 6, opts: [
      { t: "The police have two different accounts of the fire.", ok: true, why: "account of the trip も accounts of the fire も、起きたことの「説明、話」です。" },
      { t: "I opened an account at the bank near my school.", why: "at the bank が手がかりで、「口座」です。" },
      { t: "You should take the cost into account before you choose.", why: "take 〜 into account で「〜を考えに入れる」です。話や報告のことではありません。" },
      { t: "Please send the money to my sister's account by Friday.", why: "お金を送る先なので、「口座」です。" } ] },
    { type: "choice", q: "下線の語の意味の組み合わせとして正しいものを 1 つ選びなさい。 The letter from the bank was full of __terms__ that only a lawyer would understand. In short, it said that the __interest__ on my loan would go up.（loan 借りたお金）　terms は [ア]、interest は [イ]。", cols: ["ア", "イ"], to: 6,
      opts: [
        { t: ["用語", "利子"], ok: true, why: "法律家にしか分からないものは「用語」、借りたお金に付いて上がるものは「利子」です。" },
        { t: ["用語", "興味"] },
        { t: ["期間", "利子"] },
        { t: ["期間", "興味"] } ],
      traps: [["ア", "期間", "期間を「理解する」とは言いません。only a lawyer would understand に合うのは、専門の言葉です。"], ["イ", "興味", "on my loan が続き、銀行の手紙に書いてあります。お金に付く「利子」です。"]] },
    { type: "choice", q: "次の文と最も近い内容の文はどれですか。 The editor dismissed the letter as a joke.", to: 7, opts: [
      { t: "The editor did not take the letter seriously.", ok: true, why: "dismiss A as B は「A を B だと言って退ける」です。冗談だと決めて、まともに取り上げませんでした。" },
      { t: "The editor lost his job because of the letter.", why: "dismiss には「解雇する」の意味もありますが、相手は the letter です。編集者は退けた側です。" },
      { t: "The editor printed the letter to make people laugh.", why: "退けたのですから、載せたことにはなりません。as a joke は「冗談だとして」です。" },
      { t: "The editor sent the letter to a friend for fun.", why: "dismiss の「送り出す」を、手紙を送ることだと読んでいます。考えや話が相手なら「退ける」です。" } ] },
    { type: "choice", q: "次の文と同じ内容の文はどれですか。 The plan for the new shops rests on the assumption that every family has a car.", to: 8, opts: [
      { t: "The people who made the plan took it as a fact that every family has a car.", ok: true, why: "assumption を動詞 assume に戻します。どの家にも車があると、確かめずに決めてかかった計画です。rest on 〜は「〜に基づく」です。" },
      { t: "The people who made the plan have proved that every family has a car.", why: "assumption は、証拠のないまま正しいとしていることです。確かめて示したのなら、逆になります。" },
      { t: "The people who made the plan are hoping that every family will buy a car.", why: "車を買ってほしいという話ではありません。もう持っているものとして計画しています。" },
      { t: "The people who made the plan stopped their work because every family has a car.", why: "rest を「休む」と読んでいます。rest on 〜は「〜に基づく、〜の上に成り立つ」です。" } ] }
  ],

  kyote: [
    { id: "kokecho", title: "壁のいちばん遅い時計", min: 12,
      lead: [
        "You are preparing a presentation for your English class about something that people often overlook. You have found the following article, and you are now making your slides.",
        "**The Slowest Clock on the Wall**",
        "[1] Look closely at an old stone wall, and you will probably see flat spots of gray, yellow, or orange. Most people take them for dirt or old paint. In fact, they are alive. They are lichens.",
        "[2] A lichen is not one living thing but at least two, living as one. Its body is made by a fungus, a relative of the mushroom. Inside the body live very small green cells, in most cases algae. Each partner does what the other cannot. The fungus gives the algae shelter and holds water for them; the algae use light to make sugar, which feeds both. Because of this arrangement, lichens can settle in places where food is scarce and there is no soil at all: on bare rock, on roofs, on the bark of trees.",
        "[3] Life in such places is hard. A lichen has no roots and no good way to keep water in, so in dry weather it loses almost all the water in its body. Most plants would die. The lichen simply stops. It becomes hard and breaks easily if you touch it, but this state is temporary. When rain comes, the lichen quickly takes in water, turns soft again, and goes back to work.",
        "[4] All this stopping and starting has a price: lichens grow slowly. Some flat kinds that live on rock spread by less than a millimeter a year, so a spot no larger than a coin may be older than your parents. Scientists have found a use for this. On stones whose dates are known, such as gravestones, they first observe how fast one kind of lichen grows in the area. Then they measure the largest lichen of that kind on, for example, a pile of rocks that fell from a mountain, and work out roughly when the rocks fell.",
        "[5] The method has its limits. A lichen does not always settle on a new rock at once; ten years or more may pass first. The speed of growth is also subject to the weather and the kind of rock. And when two lichens grow into each other, they can look like a single one of great age. Some researchers dismiss the method as unreliable. Others maintain that it is useful if it is used with care, for example, to tell which of two rock surfaces is older.",
        "[6] Lichens keep a record of the air, too. With no roots, they take in much of what they need from rain and air, and they cannot keep out the things that harm them. Many kinds are therefore sensitive to the gas that comes from burning coal. Bushy kinds, which hang from branches like hair, are usually among the first to disappear when the air becomes dirty, while some flat kinds can bear it. When the air becomes cleaner, many of the lost kinds slowly return. Looking for lichens on trees needs no machine, so in Britain ordinary people have joined scientists in a survey of this kind.",
        "[7] The next time you pass an old wall, stop for a moment. What you took for dirt may have begun to grow before your parents were born, and it has been keeping an account of the place ever since.",
        "**Your slides**",
        "**Slide 1: Look again!** The spots on old walls are alive.",
        "**Slide 2: How they live on bare rock** Two partners help each other. In dry weather, a lichen (A).",
        "**Slide 3: Telling the age of rocks** People measure the largest lichen. There are problems: (B) and (C).",
        "**Slide 4: Lichens and the air** (Four facts will go here.)" ],
      qs: [
        { type: "choice", q: "In paragraph [2], the word “settle” is closest in meaning to ＿＿.", to: 5, opts: [
          { t: "begin to live", ok: true, why: "in places where … と場所が続き、岩、屋根、木の皮という例があります。「すみつく」です。第 5 段落の settle on a new rock も同じ意味です。" },
          { t: "become quiet", why: "settle down（落ち着く）の意味です。ここは、生き物が、土のない場所で何をするかの話です。" },
          { t: "end a fight", why: "settle a dispute（争いを解決する）の意味です。争いは出てきません。" },
          { t: "pay money", why: "settle a bill（勘定を払う）の意味です。お金の話は出てきません。" } ] },
        { type: "choice", q: "Choose the best words for (A).", to: 4, opts: [
          { t: "stops working and waits for water", ok: true, why: "[3] の The lichen simply stops. と this state is temporary です。temporary は「一時的な」で、すぐ後ろに「雨が来ると、また働きだす」という説明があります。" },
          { t: "dies and leaves its place to new ones", why: "Most plants would die. は、ふつうの植物の話です。地衣類（lichen）は止まるだけです。" },
          { t: "takes water out of the rock below it", why: "岩から水を取るとは書かれていません。水が入るのは、雨が来たときです。" },
          { t: "turns soft so that it does not break", why: "向きが逆です。乾くと固くなって壊れやすくなり、やわらかくなるのは雨の後です。" } ] },
        { type: "multi", q: "Choose two of the following for (B) and (C).", to: 6, opts: [
          { t: "Two lichens may be mistaken for one very old lichen.", ok: true, why: "[5] の when two lichens grow into each other, they can look like a single one of great age と同じ内容です。" },
          { t: "A lichen may start to grow years after a rock has fallen.", ok: true, why: "[5] の does not always settle on a new rock at once; ten years or more may pass first を言いかえています。" },
          { t: "The dates on old gravestones are often impossible to read.", why: "gravestones は、日付が分かる石の例として出ています。読めないとは書かれていません。" },
          { t: "The weather may move the largest lichen to another rock.", why: "subject to the weather は「天気に左右される」です。変わるのは育つ速さで、場所ではありません。" },
          { t: "Lichens stop growing when they are as large as a coin.", why: "coin は、小さくても年を取っていることの例です。そこで止まるとは書かれていません。" } ] },
        { type: "choice", q: "What do the researchers who “dismiss the method” think?", to: 7, opts: [
          { t: "The ages it gives cannot be trusted.", ok: true, why: "[5] の dismiss … as unreliable です。un（〜でない）＋rely（頼る）＋able（できる）で、「当てにならない」と退けています。" },
          { t: "It can show which of two rocks is older.", why: "次の文の Others（ほかの研究者）の考えです。退けた人たちとは別の人です。" },
          { t: "It takes too long to measure a lichen.", why: "時間がかかるのは地衣類の成長です。測る手間の話は出てきません。" },
          { t: "It has done its job and is no longer needed.", why: "dismiss の「仕事をやめさせる」から考えた読みです。相手は方法で、理由は unreliable です。" } ] },
        { type: "choice", q: "You wrote four facts for Slide 4. Which one should you remove because it does NOT agree with the article?", to: 7, opts: [
          { t: "Flat kinds are usually the first to go when the air gets dirty.", ok: true, why: "[6] では、先に消えるのは bushy kinds です。while some flat kinds can bear it の bear は「耐える」で、平たい種類には残るものがあります。" },
          { t: "Some kinds come back after the air gets better.", why: "本文と合います。When the air becomes cleaner, many of the lost kinds slowly return とあります。" },
          { t: "Lichens take in harmful things together with useful ones.", why: "本文と合います。they cannot keep out the things that harm them とあります。" },
          { t: "People who are not scientists have helped to study them.", why: "本文と合います。ordinary people have joined scientists とあります。" } ] }
      ] },

    { id: "kakioki", title: "知っている語ばかりの書き置き", min: 10,
      lead: [
        "You are going to talk about the following story at the next meeting of your English club.",
        "**Almost Every Word**",
        "[1] I still keep the note in my desk. It is brown at one corner, where somebody put down a wet cup, and it smells a little of sugar.",
        "[2] I was sixteen, and I was spending a year in a small town by the sea. My host mother, Mrs. Bell, had a bakery, and I helped her there on Saturdays. On my third Saturday I came down at seven and found the kitchen empty. On the table was this note:",
        "“Haru — My daughter's baby is coming, and I am off to the hospital! Please run the shop until two. Mr. Cole will come for his rolls at ten. He has an account with us, so don't ask him for money. If Mrs. Finch complains about something, address it calmly. You will be fine. — B.”",
        "[3] I knew almost every word in it. That was the trouble.",
        "[4] The first part was not hard. Nobody could want me to run around the shop, so I guessed that I was to take care of it. But at ten a man in an old coat came in for sixty rolls, and I thought of my own account at the bank, which had almost nothing in it. So that was it: the poor man had no money! I put two apple pies into his bag and said, as kindly as I could, “You don't have to pay, sir. Please eat well.” Mr. Cole looked at the pies, then at me, and went out smiling.",
        "[5] At eleven Mrs. Finch came in with a cake box. The name on her husband's birthday cake was wrong. It said “Rob,” and he was Bob. She was not smiling. Address it calmly, I told myself. The only address I knew was the kind you write on an envelope. Perhaps Mrs. Bell was going to send her a new cake later. So I took out a pen and asked her, very calmly, where she lived. “Where I live?” she said. She was so surprised that she told me, and I wrote it down. Then she put the box on the table and went home without the cake.",
        "[6] At noon the shop was quiet, and something began to worry me. I got my dictionary and looked up, one by one, the words I had been so sure of. Under “address” I found more than I had expected. My face grew hot. Then I saw that, by luck, I had just what I needed. I made a new cake and wrote “Bob” on it. When Mrs. Bell came back at two, tired and happy, I ran through the rain to the address on my piece of paper.",
        "[7] Mrs. Finch opened the door and looked at me, wet from head to foot, and then at the cake. “You came all this way for one letter,” she said. She was touched, I think, because she asked me in, and her husband gave me the first piece.",
        "[8] That evening I told Mrs. Bell everything. She laughed until she had to sit down. Mr. Cole, she said, owned the biggest hotel in town. On the last day of every month he paid for all the bread he had taken, as he had done for twenty years. “He called me this afternoon,” she added. “He says it has been a long time since anyone worried about him.”",
        "[9] I am a translator now. When I meet a word I don't know, I look it up, as everyone does. When I meet a word I know, I look at the note." ],
      qs: [
        { type: "choice", q: "What did Mrs. Bell mean by “He has an account with us”?", to: 6, opts: [
          { t: "Mr. Cole pays later for what he takes.", ok: true, why: "[8] の On the last day of every month he paid for all the bread he had taken で分かります。店に、後でまとめて払うための記録があります。" },
          { t: "Mr. Cole does not have enough money for bread.", why: "[4] で Haru がそう思いこみました。[8] で、町でいちばん大きいホテルの持ち主だと分かります。" },
          { t: "Mr. Cole keeps his money in the same bank.", why: "bank は、Haru が自分の口座を思い出した所に出ます。with us の us は、銀行でなくパン屋です。" },
          { t: "Mr. Cole has something to tell people at the shop.", why: "account の「話、説明」から考えた読みです。so don't ask him for money（だから、お金をもらわないで）とつながりません。" } ] },
        { type: "choice", q: "What did Mrs. Bell want Haru to do by “address it calmly”?", to: 5, opts: [
          { t: "deal with the problem in a quiet way", ok: true, why: "it は、Mrs. Finch の苦情を受けています。相手が問題なので、address は「取り組む、対応する」です。" },
          { t: "ask Mrs. Finch where she lives", why: "Haru が実際にしたことです。[5] に、封筒に書く address しか知らなかったとあります。" },
          { t: "write a letter to Mrs. Finch", why: "address の「宛名を書く」から考えた読みです。相手は手紙でなく、it（苦情）です。" },
          { t: "tell Mrs. Finch to come back at two", why: "二時は、店の番が終わる時刻です。出直してもらうようにとは書かれていません。" } ] },
        { type: "choice", q: "Choose four of the five events and put them in the order in which they happened.\n① Haru gave a customer more than he had come for.\n② Haru learned another meaning of a word.\n③ Haru called the owner of a hotel.\n④ Haru carried a cake through the rain.\n⑤ Haru learned where a customer lived.", to: 4, opts: [
          { t: "① → ⑤ → ② → ④", ok: true, why: "十時にパイを足し（①）、十一時に住所を聞き（⑤）、昼に辞書を引き（②）、二時の後にケーキを届けました（④）。③は、電話をした人が逆です。" },
          { t: "① → ② → ⑤ → ④", why: "辞書を引いたのは昼です。住所を聞いた十一時には、まだ別の意味を知りませんでした。" },
          { t: "⑤ → ① → ② → ④", why: "Mr. Cole が来たのは十時、Mrs. Finch が来たのは十一時です。" },
          { t: "① → ⑤ → ④ → ②", why: "ケーキを届けたのは、辞書で意味を知り、自分の間違いに気づいた後です。" },
          { t: "① → ⑤ → ② → ③", why: "[8] の He called me は、Mr. Cole が Mrs. Bell に電話をしたという意味です。Haru は電話をしていません。" } ] },
        { type: "choice", q: "In paragraph [7], “She was touched” means that Mrs. Finch ＿＿.", to: 5, opts: [
          { t: "was moved by Haru's kindness", ok: true, why: "すぐ後ろの because が手がかりです。家に入れてくれたのは、雨の中を来たことに心を動かされたからです。touch（触れる）が、心に触れる意味に広がっています。" },
          { t: "was still angry about the mistake", why: "[5] の店での様子です。[7] では、Haru を家に招いています。" },
          { t: "felt Haru's wet hand on hers", why: "touch の「手で触れる」だけで読んでいます。家に入れた理由になりません。" },
          { t: "was a little afraid of Haru", why: "こわがっていれば、家には入れません。because の後ろと合いません。" } ] },
        { type: "choice", q: "Why does the writer say, “That was the trouble,” in paragraph [3]?", to: 0, opts: [
          { t: "Haru felt sure of the words and did not check them.", ok: true, why: "[6] の the words I had been so sure of と、[9] の「知っている語に出会ったら、書き置きを見る」を合わせます。知っているつもりだったので、別の意味を疑いませんでした。" },
          { t: "Haru found too many new words to read the note.", why: "I knew almost every word と逆です。" },
          { t: "Haru understood the note but did not want to work.", why: "店の番も届け物もしています。いやがったとは書かれていません。" },
          { t: "Haru was looking up words when the customers came.", why: "辞書を引いたのは、昼に店が静かになってからです。客が来たときは、引いていませんでした。" } ] }
      ] }
  ],

  niji: {
    note: "共テでは、前後に合う意味を選べれば足ります。二次の和訳では、その意味を、自分の日本語にして文の中に入れます。このサイトで数えた 20 年分の下線部和訳 109 問では、やさしい語の別の意味や比喩が訳を左右すると見たものが、6 割ほどありました（印の付け方で変わる、めやすの数です）。手順は、(1) いつもの訳で変になる語に印を付ける。(2) 主語と目的語を見て、中心の意味から広げる。(3) 抽象名詞は動詞や文に戻す。(4) 訳した文を、前後と続けて読む。下の小問の後で、二次の題に進んでください。「町の正午と時刻表」では agree と sense、「芝生にできた道」では verdict と reach が決め手です。「芝生にできた道」には、比較の less A than B と、助動詞の ought to have＋過去分詞も出てきます。「どこにでもある一本の木」では、bear と sense の意味を、目的語と前後の語から決めます。「父の結婚式の上着」では、同じ語が 2 回出てきます。それぞれの意味を、前後の文から決めます。",
    ids: ["noon", "shibafu", "ringo", "uwagi"],
    bridge: [
      { type: "choice", q: "正しい訳はどれですか。 The old book gives a full account of how the money was spent, but it does not address the question that interests us most: how such a poor village raised it in a single winter.", to: 5, opts: [
        { t: "その古い本には、お金の使いみちが詳しく書かれている。しかし、私たちがいちばん知りたい問い、つまり、あれほど貧しい村が、どうやって一冬でその金を集めたのかには、触れていない。", ok: true, why: "account of how … は「…の説明」、address the question は「問いに取り組む、触れる」、raise の目的語 it は the money なので「集める」です。" },
        { t: "その古い本には、お金の使いみちが詳しく書かれている。しかし、私たちがいちばん知りたい問い、つまり、あれほど貧しい村が、どうやって一冬でその本を書き上げたのかには、触れていない。", why: "it を the book と読んでいます。raise に「書き上げる」という意味はありません。相手がお金なら「集める」です。" },
        { t: "その古い本には、お金を出し入れした口座がすべて書かれている。しかし、私たちがいちばん知りたい問い、つまり、あれほど貧しい村が、どうやって一冬でその金を集めたのかには、触れていない。", why: "account を「口座」と取っています。後ろの of how the money was spent は、説明の中身です。" },
        { t: "その古い本には、お金の使いみちが詳しく書かれている。しかし、私たちがいちばん知りたい住所、つまり、あれほど貧しい村が、一冬でその金を集めた場所がどこなのかは、書かれていない。", why: "address を名詞の「住所」と取っています。does not の後ろにあるので、動詞です。how も「どこで」にはなりません。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 She bore the loss of her sight with a patience that her friends mistook for a lack of interest, assuming that what she did not mention did not matter to her.", to: 7, opts: [
        { t: "彼女は、目が見えなくなったことに辛抱強く耐えたが、友人たちは、それを関心がないのだと取り違えた。彼女が口にしないことは、彼女にとって大事なことではないのだと、思いこんでいたのである。", ok: true, why: "bore は bear の過去形で、相手が loss（失うこと）なので「耐えた」です。assuming は友人たちの思いこみ、matter は「大事である」です。" },
        { t: "彼女は、目が見えなくなったことに辛抱強く耐えたが、友人たちは、それを関心がないのだと取り違えた。彼女が口にしないことを、大事なことだと思って、代わりに引き受けようとしたのである。", why: "assume には「（役目を）引き受ける」もありますが、that 節が続くときは「〜だと思いこむ」です。did not matter の打ち消しも落ちています。" },
        { t: "彼女は、目が見えなくなったことに飽きて、辛抱できなくなったが、友人たちは、それを関心がないのだと取り違えた。彼女が口にしないことは、彼女にとって大事なことではないのだと、思いこんでいたのである。", why: "bore を「飽きさせる」の bore と取っています。ここでは bear の過去形で、with a patience（辛抱強く）とつながります。" },
        { t: "彼女は、目が見えなくなったことに辛抱強く耐えたが、友人たちは、それを関心がないのだと取り違えた。彼女が口にしないことは、彼女自身にもよく分かっていないことなのだと、思いこんでいたのである。", why: "matter を動詞の「重要である」と取れていません。彼女に分かっているかどうかの話は、文の中にありません。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 To dismiss an old saying as worthless because everyone repeats it is to overlook a simple fact: words of no consequence are not handed down for three hundred years.（hand down 語り伝える）", to: 8, opts: [
        { t: "だれもが口にするからといって、古いことわざを価値がないと片づけるのは、単純な事実を見落とすことである。取るに足らない言葉が、300 年も語り伝えられることはない。", ok: true, why: "dismiss A as B は「A を B だと片づける」、overlook は、相手が fact なので「見落とす」、of no consequence は「取るに足らない」です。" },
        { t: "だれもが口にするからといって、古いことわざを価値がないと片づけるのは、単純な事実を見落とすことである。よい結果を生まない言葉が、300 年も語り伝えられることはない。", why: "consequence を「結果」と取っています。of no consequence は、ひとまとまりで「重要でない」です。前の worthless と響き合っています。" },
        { t: "だれもが口にするからといって、古いことわざを価値がないと片づけるのは、単純な事実を大目に見ることである。取るに足らない言葉が、300 年も語り伝えられることはない。", why: "overlook の「大目に見る」は、相手が誤りや失礼なふるまいのときです。事実は許すものではないので、「見落とす」です。" },
        { t: "だれもが口にするからといって、古いことわざを価値がないと片づけるのは、単純な事実を見落とすことである。取るに足らない言葉でも、300 年は語り伝えられるものである。", why: "are not handed down の打ち消しが落ちて、逆の意味になっています。これでは、ことわざに価値があるという話につながりません。" } ] },
      { type: "choice", q: "正しい訳はどれですか。 Our sense of how long a journey takes often reflects not the distance we have covered but the number of things we have noticed on the way.", to: 7, opts: [
        { t: "旅がどれほど長くかかると感じるかには、進んだ距離でなく、途中で気づいた物事の数が表れていることが多い。", ok: true, why: "sense は後ろに how 節が続くので「感じ方」、reflect は「〜を表す」、cover は相手が distance なので「進む」です。主語が人でないので、「〜には…が表れる」と受けています。" },
        { t: "旅がどれほど長くかかると感じるかによって、進んだ距離でなく、途中で気づいた物事について、よく考えることが多い。", why: "reflect を「よく考える」と取っています。その意味なら reflect on の形です。ここでは目的語が直接続くので「表す」です。" },
        { t: "旅にどれほど長くかけるべきかという分別には、進んだ距離でなく、途中で気づいた物事の数が表れていることが多い。", why: "sense を「分別」と取っています。how long a journey takes は「どれほどかかるか」で、「かけるべきか」とは書かれていません。" },
        { t: "旅がどれほど長くかかると感じるかには、おおいかくした距離でなく、途中で気づいた物事の数が表れていることが多い。", why: "cover を「おおう」と取っています。we have covered は the distance を説明していて、「私たちが進んだ」です。" } ] }
    ]
  },

  miss: [
    ["知らない語に出会うと、そこで止まって辞書の訳を待つ", "先に前後を読みます。言いかえ、対比、例、原因と結果を探し、よい意味か悪い意味かだけでも決めて進みます。", 4],
    ["invaluable を「価値がない」と訳す", "「値を付けられないほど」なので「とても貴重な」です。形で予想したら、文に入れて確かめます。", 1],
    ["「仕事から気がそれた」を He attracted me from my work. と書く", "attract は「〜へ」引く語です。「〜から」気持ちを引き離すのは distract 人 from 〜です。", 2],
    ["I could hardly hear. を「一生けんめい聞けた」と訳す", "hardly は「ほとんど〜ない」です。「一生けんめいに」は hard です。", 3],
    ["address the problem を「問題の住所」と読む", "動詞の場所にあれば「ある方へ向ける」が中心です。相手が問題なら「取り組む」です。", 5],
    ["account、figure、interest を、いつも「口座、図、興味」と訳す", "つながる語を見ます。account of the accident は「事故の説明」、figures と total が並べば「数字」です。", 6],
    ["claim を「苦情を言う」と訳す", "日本語の「クレーム」とは意味が違います。claim that 〜は「〜だと主張する」です。「苦情」は complaint といいます。", 7],
    ["on the assumption that 〜を「〜という仮定の上に」と訳して、中身を考えない", "動詞 assume に戻し、「〜だと決めてかかって」と文にします。だれが決めてかかっているのかも考えます。", 8]
  ]
});
}
