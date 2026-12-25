/* 英語 時制。英文、設問、解説、図はすべて自作。語法の確かめと答えは review/michi-eigo-jisei.md */
{
const { make, seg, dot, txt } = FIGS.kit;
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), two = n => String(n).padStart(2, "0"), clock = (h, m) => `${h + Math.floor(m / 60)}:${two(Math.floor(m % 60))}`;
/* 線の端に近い文字が切れないように、寄せ方を変える */
const near = (x, s, p, w, col, o = {}) => txt(x, s, [lim(p[0], 6, w - 6), p[1]], col, { ...o, a: p[0] < w * .3 ? "left" : p[0] > w * .7 ? "right" : "center" });

/* 図 1：過去のある夕方。夕食の帯と、父が帰ってきた点 */
FIGS.jiseitochuu = host => {
  const LO = 30, HI = 130, A = 60, B = 100, P = 18, X = (w, t) => P + (t - LO) / (HI - LO) * (w - 2 * P), inside = t => t > A && t < B;
  return make(host, { id: "jiseitochuu", label: "過去のある夕方の時の線。7 時から 7 時 40 分までの夕食の帯と、父が帰ってきた時の点", h: 178, state: { t: 80 },
    drag(st, e) { st.t = lim(Math.round((LO + (e.x - P) / (e.w - 2 * P) * (HI - LO)) / 5) * 5, LO, HI); },
    controls: [{ id: "t", label: "父が帰ってきた時刻", min: LO, max: HI, step: 5, fmt: v => clock(6, v) }],
    draw(x, w, h, st, c) {
      const Y = 128, on = inside(st.t), at = X(w, st.t), a = X(w, A), b = X(w, B);
      x.fillStyle = c.fill; x.fillRect(a, 66, b - a, 34); x.strokeStyle = c.noki; x.lineWidth = 1.5; x.strokeRect(a, 66, b - a, 34); txt(x, "夕食", [a + 8, 83], c.ink, { b: 1, s: 14 });
      seg(x, [P, Y], [w - P, Y], c.ink, 2); for (let t = LO; t <= HI; t += 30) { seg(x, [X(w, t), Y - 5], [X(w, t), Y + 5], c.ink, 1.5); txt(x, clock(6, t), [X(w, t), Y + 17], c.sub, { a: "center", s: 12 }); }
      seg(x, [at, 40], [at, Y], on ? c.red : c.noki, 2.5); dot(x, [at, Y], 8, on ? c.red : c.noki, c.paper); near(x, "父が帰ってきた", [at, 24], w, on ? c.red : c.ink, { b: 1, s: 14 });
      txt(x, "過去のある夕方", [P, 168], c.sub, { s: 12 }); txt(x, "今は、この先 →", [w - P, 168], c.sub, { a: "right", s: 12 });
    },
    read: st => inside(st.t) ? "When my father came home, we were eating dinner.（帰ってきた点が、夕食の帯の中にある。途中だったので進行形）" : st.t <= A ? "My father came home, and then we ate dinner.（帰ってきた後に食べた。起きた順に、過去形を 2 つ並べる）" : "We ate dinner, and then my father came home.（食べ終わった後に帰ってきた。起きた順に、過去形を 2 つ並べる）" });
};
FIG_TASKS.jiseitochuu = ["父が帰ってきた点を左右に動かし、進行形の文に変わる範囲を見つける", "点を夕食の帯の前と後ろに置き、過去形の文の順番が入れかわるのを確かめる"];

/* 図 2：奈良に住んでいた時期の帯。右の端が今に届くかどうか */
FIGS.jiseikanryou = host => {
  const LO = -12.6, HI = 1.6, P = 10, X = (w, t) => P + (t - LO) / (HI - LO) * (w - 2 * P), yr = n => `${n} year${n === 1 ? "" : "s"}`;
  const setA = (st, v) => { st.a = lim(Math.round(v), -12, -1); if (st.b <= st.a) st.b = st.a + 1; }, setB = (st, v) => { st.b = lim(Math.round(v), -11, 0); if (st.a >= st.b) st.a = st.b - 1; };
  return make(host, { id: "jiseikanryou", label: "12 年前から今までの時の線。奈良に住んだ期間を表す帯の、左右の端を動かせる", h: 168, state: { a: -6, b: 0, k: "b" },
    drag(st, e) { const t = LO + (e.x - P) / (e.w - 2 * P) * (HI - LO); if (e.start) st.k = Math.abs(t - st.a) < Math.abs(t - st.b) ? "a" : "b"; if (st.k === "a") setA(st, Math.min(t, st.b - 1)); else setB(st, Math.max(t, st.a + 1)); },
    controls: [{ id: "a", label: "住み始めた時", min: -12, max: -1, step: 1, fmt: v => -v + " 年前", on: st => setA(st, st.a) }, { id: "b", label: "奈良を離れた時", min: -11, max: 0, step: 1, fmt: v => v ? -v + " 年前" : "まだ離れていない", on: st => setB(st, st.b) }],
    draw(x, w, h, st, c) {
      const Y = 118, now = X(w, 0), a = X(w, st.a), b = X(w, st.b), on = st.b === 0, col = on ? c.red : c.noki;
      x.fillStyle = on ? c.redfill : c.fill; x.fillRect(a, 58, b - a, 36); x.strokeStyle = col; x.lineWidth = 1.5; x.strokeRect(a, 58, b - a, 36);
      seg(x, [P, Y], [w - P, Y], c.ink, 2); for (let t = -12; t <= 0; t++) { seg(x, [X(w, t), Y - 4], [X(w, t), Y + 4], c.ink, 1); if (t && t % 5 === 0) txt(x, -t + " 年前", [X(w, t), Y + 17], c.sub, { a: "center", s: 12 }); }
      seg(x, [now, 34], [now, Y + 6], c.ink, 2, [5, 4]); txt(x, "今", [now, 22], c.ink, { a: "center", b: 1, s: 15 }); near(x, "奈良に住んだ期間", [(a + b) / 2, 44], w * .86, col, { b: 1, s: 13, halo: c.wash });
      dot(x, [a, 76], 9, col, c.paper); dot(x, [b, 76], 9, col, c.paper); txt(x, "過去", [P, 154], c.sub, { s: 12 });
    },
    read: st => st.b === 0 ? `I have lived in Nara for ${yr(-st.a)}.（帯が今に届いている。現在完了）` : `I lived in Nara for ${yr(st.b - st.a)}.（帯が今より前で終わっている。過去形）` });
};
FIG_TASKS.jiseikanryou = ["帯の右の端を「今」から離して、文が過去形に変わる所を見つける", "住んだ年数を同じ 4 年にしたまま、現在完了の文と過去形の文を 1 つずつ作る"];

/* 図 3：今、駅に着く時、電車が出る時。3 つの前後で文の形が変わる。今は 2 分 30 秒ずらした位置にだけ止まるので、出来事とは重ならない */
FIGS.jiseidensha = host => {
  const P = 18, X = (w, t) => P + t / 60 * (w - 2 * P), ev = v => lim(Math.round(v / 5) * 5, 5, 55), nw = v => lim(Math.round((v - 2.5) / 5) * 5 + 2.5, 2.5, 57.5);
  const say = ({ n, a, d }) => a < n && d < a ? ["a", "When I got to the station, the train had already left.", "着いた時までに出ていた。着いたのは過去なので、過去完了"] : a < n && d === a ? ["a", "When I got to the station, the train was leaving.", "着いた時に、ちょうど出ていく途中だった。過去進行形"]
    : a < n && d < n ? ["a", "When I got to the station, the train had not left yet.", "着いた時には、まだ出ていなかった。過去完了"] : a < n ? ["n", "I am at the station. The train has not left yet.", "今までに出ていない。見る時は今なので、現在完了"]
    : d < n ? ["n", "I am not at the station yet, but the train has already left.", "今までに出てしまった。見る時は今なので、現在完了"] : d < a ? ["a", "When I get to the station, the train will have already left.", "着くころまでに出てしまう。着くのはこれからなので、未来完了"]
    : d === a ? ["a", "When I get to the station, the train will be leaving.", "着く時に、ちょうど出ていく途中だろう。未来進行形"] : ["a", "When I get to the station, the train will not have left yet.", "着くころには、まだ出ていないだろう。未来完了"];
  return make(host, { id: "jiseidensha", label: "7 時から 8 時までの時の線。今、私が駅に着く時、電車が出る時の 3 つを動かせる", h: 222, state: { n: 42.5, a: 30, d: 20, k: "a" },
    drag(st, e) { if (e.start) st.k = e.y < 62 ? "n" : e.y < 126 ? "a" : "d"; const v = (e.x - P) / (e.w - 2 * P) * 60; st[st.k] = st.k === "n" ? nw(v) : ev(v); },
    controls: [{ id: "n", label: "今", min: 2.5, max: 57.5, step: 5, fmt: v => clock(7, v) }, { id: "a", label: "私が駅に着く", min: 5, max: 55, step: 5, fmt: v => clock(7, v) }, { id: "d", label: "電車が出る", min: 5, max: 55, step: 5, fmt: v => clock(7, v) }],
    draw(x, w, h, st, c) {
      const Y = 196, base = say(st)[0], bx = X(w, st[base]), now = X(w, st.n);
      seg(x, [bx, base === "n" ? 40 : 102], [bx, Y], c.red, 3); if (base !== "n") seg(x, [now, 40], [now, Y], c.ink, 1.5, [5, 4]);
      seg(x, [P, Y], [w - P, Y], c.ink, 2); for (let t = 0; t <= 60; t += 10) { seg(x, [X(w, t), Y - 5], [X(w, t), Y + 5], c.ink, 1.5); if (!(t % 20)) txt(x, clock(7, t), [X(w, t), Y + 17], c.sub, { a: "center", s: 12 }); }
      const mark = (t, y, s, hot, col) => { const p = [X(w, t), y]; dot(x, p, 10, hot ? c.red : col, c.paper); near(x, s, [p[0], y - 21], w, hot ? c.red : c.ink, { b: 1, s: 14, halo: c.wash }); };
      mark(st.n, 40, "今", base === "n", c.ink); mark(st.a, 102, "私が駅に着く", base === "a", c.noki); mark(st.d, 166, "電車が出る", false, c.noki);
      if (now > 90) txt(x, "← 過去", [now - 20, 40], c.sub, { a: "right", s: 13 }); if (w - now > 100) txt(x, "これから →", [now + 20, 40], c.sub, { s: 13 });
    },
    read: st => { const [, en, ja] = say(st); return `${en}（${ja}）`; } });
};
FIG_TASKS.jiseidensha = ["「今」だけを右の端から左の端へ動かし、had left が has left や will have left に変わる所を見つける", "赤い線は、文を作るときに立って見る時を示す。赤い線が「今」に来るのは、3 つがどんな順番のときかを調べる"];

MICHI.add({
  sub: "eigo", id: "jisei", name: "時制", course: "英文法", order: 20, need: ["bunkei"],
  goal: "出来事を時の線の上に置いて、いつのことか、途中か、どの時までのことかを考え、動詞の形を選べるようになる。",

  lesson: [
    { name: "いつものことと、終わったこと",
      body: [
        "「私は電車で学校に通っている」は、I go to school by train. です。話している今、電車に乗っていなくても、こう言えます。",
        "この go のような形を**現在形**といいます。昨日も今日も明日も変わらない「いつものこと」を表します。よく使うのは 3 つの場面です。習慣（I go to school by train.）、今の状態（She lives in Nara.）、変わらない事実（Water freezes at 0 degrees. 水は 0 度で凍る）です。",
        "現在形の動詞は、主語が he、she、it や 1 人の人、1 つの物のとき、最後に s が付きます。go は goes、study は studies、have は has になります。「〜しない」は I do not go. / She does not go.、「〜しますか」は Do you go? / Does she go? です。does を使うときは、動詞をもとの形に戻します。",
        "「昨日は歩いて学校に行った」は、I walked to school yesterday. です。ed の付いた walked や、go に対する went のような形を**過去形**といいます。もう終わった、今とは切れた出来事を表します。「〜しなかった」は I did not walk.、「〜しましたか」は Did you walk? で、did を使うときも動詞はもとの形です。",
        "横に 1 本の線を引き、左を過去、まん中を今、右をこれからとします。これを**時の線**と呼びます。I walked to school yesterday. は、今より左に打った 1 つの点です。I go to school by train. は、今をまたいで左右に広がる帯です。",
        "このように、いつのことかに合わせて動詞の形を変えるしくみを**時制**といいます。迷ったら、時の線に点や帯をかいてから、動詞の形を選びます。",
        "昔の習慣や状態で、今は違うものには、used to＋動詞のもとの形も使えます。I used to walk to school.（昔は歩いて通っていた）、There used to be a shop here.（昔はここに店があった）のように言うと、「今は違う」がはっきり出ます。" ],
      ex: { q: "正しいほうを選び、日本語にしなさい。 (1) My grandmother is 80 now, and she (gets / got) up at five every morning. (2) She (gets / got) up at seven yesterday.",
        steps: [
          ["(1) 今をまたぐ帯なので gets", "is 80 now と every morning から、今も毎朝くり返している習慣だとわかります。主語が she なので s が付きます。"],
          ["(2) 今より左の点なので got", "yesterday（昨日）の 1 回だけのことです。get の過去形は got です。"] ],
        a: "(1) gets「祖母は今 80 歳で、毎朝 5 時に起きる」　(2) got「昨日は 7 時に起きた」" },
      check: { type: "choice", q: "Emi plays the piano. が表しているのはどれですか。", to: 0, opts: [
        { t: "エミは、ふだんピアノを弾く。", ok: true, why: "plays は現在形です。習慣や趣味としてピアノを弾くことを表します。話している今、弾いているかどうかは言っていません。" },
        { t: "エミは今、ピアノを弾いている最中だ。", why: "今の瞬間の動作は、ふつう、現在形では表しません。Emi is playing the piano. と言います。この形は次の節で学びます。" },
        { t: "エミは昔、ピアノを弾いていた。", why: "過去のことなら played や used to play にします。plays は、今も変わらないことを表します。" },
        { t: "エミは、もうすぐピアノを弾き始める。", why: "これからのことを表す語がありません。plays だけなら、いつもの習慣と読みます。" } ] } },

    { name: "途中を見せる進行形",
      body: [
        "夕食を食べている途中に、父が帰ってきました。これを英語では When my father came home, we were eating dinner. と言います。",
        "were eating のような「be 動詞＋動詞の ing の形」を**進行形**といいます。もう始まっていて、まだ終わっていない「途中」を見せる形です。",
        "時の線では、「帰ってきた」は 1 つの点です。「食べている」は幅のある帯で、点がその帯の中に入っています。点には過去形の came、帯には進行形の were eating を使います。",
        "When my father came home, we ate dinner. と過去形を 2 つ使うと、点が 2 つ並びます。「父が帰ってきて、それから夕食を食べた」という順番の話になります。",
        "be 動詞は、見る時に合わせて変えます。今の途中なら We are eating dinner.（**現在進行形**）、過去のある時の途中なら We were eating dinner.（**過去進行形**）、これからのある時の途中なら We will be eating dinner.（**未来進行形**）です。",
        "現在形と比べます。I read before bed. は「寝る前に本を読む習慣がある」、I am reading. は「今、読んでいる途中だ」です。now（今）や Look!（見て）があれば、目の前の途中のことが多くなります。",
        "今この瞬間に動いていなくても、しばらくの間だけ続くことなら現在進行形にします。My sister is studying in Canada this year.（姉は今年、カナダで勉強している）がその例です。",
        "ing の付け方には決まりがあります。make は e を取って making、run や sit は最後の文字を重ねて running、sitting、lie（横になる）は lying です。" ],
      fig: "jiseitochuu",
      ex: { q: "（　）の動詞を正しい形にしなさい。「雨が降りだしたとき、私たちは公園を散歩していた」 We (walk) in the park when it (start) to rain.",
        steps: [
          ["it started to rain", "「降りだした」は、時の線の上の 1 つの点です。過去形にします。"],
          ["We were walking in the park", "「散歩していた」は、その点の前から続いている帯です。過去の途中なので、were＋walking にします。"] ],
        a: "We were walking in the park when it started to rain." },
      check: { type: "choice", q: "「母が帰ってきたとき、私は宿題をしている途中だった」を表す英文はどれですか。", to: 1, opts: [
        { t: "I was doing my homework when my mother came home.", ok: true, why: "came home が点、was doing が帯です。点が帯の中に入っています。" },
        { t: "I did my homework when my mother came home.", why: "点が 2 つ並び、「母が帰ってきて、それから宿題をした」と読まれます。途中だったことが出ません。" },
        { t: "I am doing my homework when my mother came home.", why: "am doing は今の途中です。母が帰ってきたのは過去なので、見る時が合いません。" },
        { t: "I was doing my homework when my mother was coming home.", why: "was coming home は「帰る途中だった」です。母がまだ家に着いていないことになります。" } ] } },

    { name: "進行形にしない動詞",
      body: [
        "「私は彼女を知っている」は I know her. です。日本語は「ている」ですが、I am knowing her. とは言いません。",
        "進行形は、動作の途中を見せる形です。「知っている」は、いつ見ても同じ**状態**で、途中という場面がありません。状態を表す動詞は、ふつう進行形にしません。",
        "4 組に分けて覚えます。**考え**の know、believe、understand、remember。**好みや望み**の like、love、want、need。**持ち物や関係**の have（持っている）、own（所有する）、belong to（〜のものだ、〜に入っている）、contain（含む）。**感じ方**の see、hear、smell、taste、seem（〜のようだ）です。",
        "同じ動詞でも、動作を表すときは進行形にできます。have は、She has a car.（車を持っている）なら状態で、She is having lunch.（昼食を食べている）なら動作です。",
        "think と taste も同じです。I think you are right.（正しいと思う）は状態、I am thinking about my future.（将来のことを考えている）は動作です。This soup tastes good.（おいしい味がする）は状態、The cook is tasting the soup.（味見をしている）は動作です。",
        "迷ったら、日本語で「今、〜している最中だ」と言えるかを試します。「食べている最中だ」は言えます。「知っている最中だ」「車を持っている最中だ」は変です。変に聞こえる動詞は、進行形にしないほうが安全です。",
        "この試し方が合わない語もあります。「座っている最中だ」「着ている最中だ」は変に聞こえますが、He is sitting on the bench. や She is wearing a red hat. は正しい英文です。sit、stand、lie、wear は、進行形にできる動詞として別に覚えます。" ],
      ex: { q: "英語にしなさい。 (1) 彼は大きな犬を飼っている。 (2) 彼は今、朝食を食べている。どちらも have を使います。",
        steps: [
          ["(1) He has a big dog.", "「飼っている」は、犬がいるという状態です。「飼っている最中だ」とは言いにくいので、現在形にします。"],
          ["(2) He is having breakfast now.", "「食べている最中だ」と言えるので、動作です。now もあるので、現在進行形にします。"] ],
        a: "(1) He has a big dog.　(2) He is having breakfast now." },
      check: { type: "word", q: "「私はあの女の人を知っている」 （　）に know を正しい形にして入れなさい。 I (　) that woman.", ans: ["know"], to: 2,
        traps: [["am knowing", "「知っている」は動作でなく状態です。日本語の「ている」につられて進行形にしないようにします。"], ["knows", "主語が I なので、s は付きません。"], ["knew", "knew は過去形です。「知っている」は今のことです。"], ["known", "known だけでは文の動詞になれません。今の状態なので現在形にします。"]],
        after: "know は状態を表す動詞なので、今のことでも進行形にしません。現在形の know を使います。" } },

    { name: "これからのことの言い方",
      body: [
        "英語の動詞には、過去形に当たる「未来の形」がありません。これからのことは、別の語を足すか、現在形や進行形を借りて言います。よく使う言い方は 4 つです。",
        "1 つ目は **will＋動詞のもとの形**です。電話が鳴ったのを聞いて「私が出るよ」と言うときは、I'll get it. です。**その場で決めたこと**を表します。I'll は I will を縮めた形です。She will be sixteen next month.（来月 16 歳になる）のような**予想や、自然にそうなること**にも使います。「〜しない」は will not、縮めると won't です。",
        "2 つ目は **be going to＋動詞のもとの形**です。I'm going to paint the roof this afternoon.（午後、屋根を塗るつもりだ）のように、**話す前から決めていたこと**を表します。黒い雲を見て It's going to rain. と言うように、**もうきざしが見えていること**にも使います。",
        "3 つ目は**現在進行形**です。I'm meeting Ken at three tomorrow.（明日 3 時にケンと会うことになっている）のように、相手や日時まで決まっている予定を表します。tomorrow のような語か、前後の話がないと、「今、会っているところだ」と取られます。",
        "4 つ目は**現在形**です。The last bus leaves at 11:15 tonight.（最終バスは今夜 11 時 15 分に出る）のように、時刻表や日程表で決まっていることに使います。",
        "予想を言うときは、will と be going to のどちらでもよいことがよくあります。違いがはっきり出るのは、「今その場で決めた」のか「前から決めていた」のかです。",
        "これからのある時に途中であることは、第 2 節で見た未来進行形で言います。At this time tomorrow, I will be flying to Okinawa.（明日の今ごろは、沖縄へ向かう飛行機に乗っている）となります。" ],
      ex: { q: "(1) と (2) に、will か be going to を正しい形で入れなさい。 A: Why did you buy so many eggs?　B: I (1) make a big cake for my sister's birthday.　A: That's a lot of work. I (2) help you.",
        steps: [
          ["(1) I am going to make a big cake", "もう卵を買ってあります。話す前から、ケーキを作ると決めていたことがわかります。"],
          ["(2) I will help you.", "B の話を聞いて、その場で手伝うと決めました。前から決めていたことではないので、will を使います。"] ],
        a: "(1) am going to　(2) will（I'll help you. でもよい）" },
      check: { type: "choice", q: "友達が It's hot in here.（ここは暑いね）と言ったのを聞いて、その場で「私が窓を開けるよ」と申し出る文はどれですか。", to: 3, opts: [
        { t: "I'll open the window.", ok: true, why: "相手の言葉を聞いて、その場で決めたことです。申し出には will を使います。" },
        { t: "I'm going to open the window.", why: "「前から開けるつもりだった」という言い方です。友達の言葉を聞いて決めたことが伝わりません。" },
        { t: "I open the window.", why: "現在形は、いつもの習慣を表します。「私は（ふだん）窓を開ける」と読まれます。" },
        { t: "I opened the window.", why: "過去形なので、「もう窓を開けた」という話になります。" } ] } },

    { name: "when や if の後ろの現在形",
      body: [
        "「明日雨が降ったら、家にいる」は、If it rains tomorrow, I will stay home. です。tomorrow とあっても、if の後ろは rains です。will rain とはしません。",
        "この文には、主語と動詞の組が 2 つあります。it rains と I will stay です。文の中にあって、主語と動詞を持つまとまりを**節**といいます。I will stay home のように文の中心になる節を**主節**といいます。if it rains tomorrow は「もし〜なら」という**条件**を表す節、when she comes は「〜するとき」という**時**を表す節です。",
        "**時や条件を表す節では、これからのことも現在形で言います。**主節に will などがあるので、これからの話だとわかります。if の節は「雨が降るとして」と場面を置く所で、降るかどうかの予想を述べる所ではない、と考えると覚えやすくなります。",
        "この形になるつなぎの語は、when、before、after、until（〜するまで）、as soon as（〜するとすぐに）、by the time（〜するときまでに）、if、unless（〜しない限り）などです。I will wait here until she comes.（彼女が来るまで、ここで待つ）のように使います。",
        "同じ when でも、will を使う場合があります。I don't know when he will come.（彼がいつ来るか、わからない）です。この when の節は know の目的語で、「何を」知らないのかを表しています。「〜するとき」という時の説明をしていないので、これからのことにはふつうに will を使います。",
        "if も、「〜かどうか」の意味なら目的語になります。I don't know if it will rain tomorrow.（明日雨が降るかどうか、わからない）です。",
        "見分けるには、日本語にしてみます。「〜するとき」「〜したら」「〜するまで」なら現在形です。「いつ〜するか」「〜かどうか」なら、これからのことには will を使います。" ],
      ex: { q: "正しいほうを選びなさい。 (1) I will call you when I (arrive / will arrive) at the airport. (2) Nobody knows when the rain (stops / will stop).",
        steps: [
          ["(1) arrive", "「空港に着いたら、電話する」です。when の節は、いつ電話するのかを説明する、時を表す節です。これからのことでも現在形にします。"],
          ["(2) will stop", "「雨がいつやむか、だれにもわからない」です。when の節は knows の目的語です。これからのことなので will を使います。"] ],
        a: "(1) arrive　(2) will stop" },
      check: { type: "choice", q: "「明日雨が降ったら、試合を日曜日に延ばす」 （　）に入る語はどれですか。 If it (　) tomorrow, we will put off the game until Sunday.", to: 4, opts: [
        { t: "rains", ok: true, why: "条件を表す if の節の中なので、明日のことでも現在形です。主語が it なので s が付きます。" },
        { t: "will rain", why: "tomorrow につられた形です。これからの話だということは、主節の will put off が表しています。" },
        { t: "rained", why: "日本語の「降った」につられた形です。ここの「〜たら」は条件を表していて、過去の出来事ではありません。" },
        { t: "rain", why: "現在形にする所は合っていますが、主語が it なので s が要ります。" } ] } },

    { name: "今につながる現在完了",
      body: [
        "かぎがなくて、家に入れません。このとき、英語では I have lost my key. と言います。I lost my key. は、なくしたという過去の出来事を伝えるだけです。have lost とすると、「なくして、今も手元にない」と、今の様子まで伝わります。",
        "「have＋過去分詞」の形を**現在完了**といいます。主語が he、she、it や 1 人の人、1 つの物なら has にします。**過去分詞**は、walk-walked-walked、lose-lost-lost、see-saw-seen、go-went-gone の 3 番目の形です。時の線では、過去から今まで線を引き、今に立って見る形です。意味は、大きく 3 つに分かれます。",
        "**完了・結果**は「〜したところだ」「もう〜した」です。I have just finished lunch.（ちょうど昼食を終えたところだ）、She has already left.（彼女はもう出た）、I have not finished yet.（まだ終えていない）のように、just、already、yet がよく付きます。yet は、疑問文では「もう」、否定文では「まだ」です。",
        "**経験**は「〜したことがある」です。I have seen that movie twice.（その映画を 2 回見たことがある）、Have you ever eaten this fruit?（この果物を食べたことがありますか）、I have never eaten it.（一度も食べたことがない）のように言います。",
        "**継続**は「ずっと〜している」です。We have lived here for ten years.（10 年前からここに住んでいる）、I have known her since 2020.（2020 年から彼女を知っている）です。for の後ろには長さ、since の後ろには始まった時を置きます。日本語では「住んでいる」でも、過去からの長さを言うなら、現在形の live は使えません。",
        "動作がずっと続いていることは、have been＋ing の**現在完了進行形**でも言います。It has been raining since last night.（昨夜から降り続いている）がその例です。know のような状態の動詞は、この形にしません。",
        "gone と been は、意味がまったく違います。She has gone to Kyoto. は「京都へ行ってしまって、今ここにいない」です。She has been to Kyoto. は「京都へ行ったことがある」で、今は戻ってきています。",
        "時や条件を表す節で「〜し終えたら」と言うときも、現在完了が使えます。I will go out when I have finished my homework.（宿題を終えたら出かける）です。will have finished とはしません。" ],
      ex: { q: "日本語にし、完了・結果、経験、継続のどれかを答えなさい。 (1) I have already cleaned my room. (2) I have climbed this mountain three times. (3) I have had this bike for six years.",
        steps: [
          ["(1) already がある", "「もう〜した」です。過去に掃除をして、今は部屋がきれいになっています。"],
          ["(2) three times がある", "今までに何回したかを言っています。「〜したことがある」という経験です。"],
          ["(3) for six years がある", "6 年という長さが、今まで続いています。have had の have は「持っている」という状態の動詞なので、進行形にはしません。"] ],
        a: "(1)「もう部屋を掃除した」完了・結果　(2)「この山に 3 回登ったことがある」経験　(3)「6 年前からこの自転車を持っている」継続" },
      check: { type: "choice", q: "Tom has lost his bike key. から分かることはどれですか。", to: 5, opts: [
        { t: "トムは今、自転車のかぎを持っていない。", ok: true, why: "has lost は、なくした結果が今も続いていることを表します。まだ見つかっていません。" },
        { t: "トムは昨日、自転車のかぎをなくした。", why: "いつなくしたかは、この文からはわかりません。「昨日」と言うなら Tom lost his bike key yesterday. です。" },
        { t: "トムは自転車のかぎをなくしたが、もう見つけた。", why: "見つけた後なら、過去形の lost を使います。has lost は、今もないことを伝える形です。" },
        { t: "トムは今、自転車のかぎを探している。", why: "探しているかどうかは書かれていません。それを言うなら Tom is looking for his bike key. です。" } ] } },

    { name: "過去形と現在完了を選び分ける",
      body: [
        "「かぎをなくした」という日本語は、I lost my key. にも I have lost my key. にもなります。どちらにするかは、2 つのことを順に確かめて決めます。",
        "**確かめ 1：過去のいつかを表す語句があるか。**yesterday、last week、two days ago、in 2015、when I was a child などがあれば、過去形にします。現在完了は今に立って見る形なので、今と切れた時を表す語句とは合いません。I have lost my key yesterday. は誤りで、I lost my key yesterday. とします。",
        "When did you buy it?（いつ買ったの）のように、過去の時をたずねるときも過去形です。When have you bought it? とは言いません。",
        "**確かめ 2：今とつながっているか。**1 が当てはまらなければ、結果が今も残っているか、今まで続いているか、今までの経験かを考えます。どれかに当てはまれば、現在完了を使います。",
        "for と since は、分けて考えます。for は長さを言うだけなので、どちらの形とも使えます。We lived in Kobe for three years. は「3 年間住んだ（今は住んでいない）」、We have lived in Kobe for three years. は「3 年前から、今も住んでいる」です。",
        "since は「〜から今まで」なので、現在完了と使います。「2010 年に始めた」は点なので He started this job in 2010.、「2010 年からしている」は今に届く帯なので He has done this job since 2010. です。yesterday や last week も、since yesterday（昨日から）のように since が付けば、今に届く帯になり、現在完了と使えます。since の後ろに文を置くときは、始まった時が過去の点なので I have played the violin since I was six. と過去形にします。",
        "today や this week は、まだ終わっていない時です。I have drunk four cups of tea today.（今日はもう 4 杯、お茶を飲んだ）のように、現在完了と使えます。",
        "アメリカの英語では、I already finished. のように、already や just と過去形をいっしょに使うこともあります。読むときは誤りと決めつけず、自分で書くときは I have already finished. としておけば確かです。" ],
      fig: "jiseikanryou",
      ex: { q: "（　）の動詞を正しい形にしなさい。 (1)「1 年生のときに、このクラブに入った」 I (join) this club when I was a first-year student. (2)「2 年前から、このクラブに入っている」 I (be) in this club for two years.",
        steps: [
          ["(1) joined", "when I was a first-year student が、過去のいつかを表しています。確かめ 1 に当てはまるので、過去形です。"],
          ["(2) have been", "for two years は長さです。今も入っていて、帯が今に届いているので、現在完了の継続にします。was にすると「2 年間入っていた（今はやめた）」になります。"] ],
        a: "(1) I joined this club when I was a first-year student.　(2) I have been in this club for two years." },
      check: { type: "word", q: "「彼は 3 年前に、この町へ引っ越してきた」 （　）に move を正しい形にして入れなさい。 He (　) to this town three years ago.", ans: ["moved"], to: 6,
        traps: [["has moved", "three years ago は、過去のいつかを表す語句です。今に立って見る現在完了とは、いっしょに使えません。"], ["move", "過去のことなので、過去形にします。"], ["moves", "moves は、いつものことを表す現在形です。3 年前の 1 回のことなので、過去形にします。"], ["had moved", "had moved は、過去のある時より前のことを言う形で、次の節で学びます。ここには、比べる過去の時がありません。"]],
        after: "three years ago は、今と切れた過去の点です。過去形の moved にします。He has lived in this town for three years. なら、今までの長さを言う文です。" } },

    { name: "見る時をずらす：過去完了と未来完了",
      body: [
        "駅に着いたら、電車はもう出た後でした。着いたのは過去で、電車が出たのはそれより前です。英語では When I got to the station, the train had already left. と言います。",
        "「had＋過去分詞」を**過去完了**といいます。現在完了は、今に立って、それまでのことを見る形でした。過去完了では、立つ場所を過去のある時へずらします。上の文は、駅に着いた時に立って、その時までのことを見ています。",
        "意味は、現在完了と同じ 3 つです。had already left は完了・結果です。I had never seen snow before I came here.（ここに来るまで、雪を見たことがなかった）は経験、We had known each other for ten years when we got married.（結婚したとき、知り合って 10 年だった）は継続です。",
        "過去の 2 つのことのうち、先に起きたほうを示すときにも使います。I found that I had left my phone on the train.（電車に電話を忘れてきたことに気づいた）では、気づいたのが後、忘れたのが先です。文に出てくる順番が起きた順番と逆でも、had を見れば順番がわかります。",
        "起きた順に並べるだけなら、過去形で足ります。I locked the door and left.（かぎをかけて出かけた）です。before や after があって順番がはっきりしているときも、過去形で済ませることがよくあります。過去の話だからといって、何でも had にしないようにします。",
        "立つ場所を、これからのある時へずらすこともできます。The train will have left by the time we get to the station.（私たちが駅に着くころには、電車は出てしまっているだろう）です。「will have＋過去分詞」を**未来完了**といいます。by the time の後ろは時を表す節なので、現在形の get を使います。",
        "継続も言えます。Next April, Ms. Sato will have taught at this school for twenty years.（来年の 4 月で、佐藤先生がこの学校で教えて 20 年になる）です。",
        "3 つの完了形は、立って見る時だけが違います。今なら have、過去のある時なら had、これからのある時なら will have です。まず見る時を決めてから、形を選びます。" ],
      fig: "jiseidensha",
      ex: { q: "（　）の end を正しい形にしなさい。 (1)「私が着いたとき、会議はもう終わっていた」 The meeting (end) when I got there. (2)「私が着くころには、会議は終わっているだろう」 The meeting (end) by the time I get there.",
        steps: [
          ["(1) 見る時は「着いたとき」", "when I got there は過去です。その時までに終わっていたので、had＋過去分詞にします。「もう」の already は、had の後ろに入れます。"],
          ["(2) 見る時は「着くころ」", "by the time I get there は、これからのことです。その時までに終わるので、will have＋過去分詞にします。"] ],
        a: "(1) The meeting had already ended when I got there.　(2) The meeting will have ended by the time I get there." },
      check: { type: "choice", q: "「私たちが会場に着いたとき、演奏はもう始まっていた」 （　）に入る語句はどれですか。 When we got to the hall, the concert (　).", to: 7, opts: [
        { t: "had already started", ok: true, why: "見る時は、会場に着いた過去の時です。始まったのはその前なので、過去完了にします。" },
        { t: "has already started", why: "現在完了は、今に立って見る形です。got は過去なので、見る時が合いません。" },
        { t: "will have already started", why: "これからのある時に立って見る形です。もし When we get to the hall なら、これが入ります。" },
        { t: "was starting", why: "「ちょうど始まるところだった」という途中の形です。「もう始まっていた」とは合いません。" } ] } },

    { name: "伝える動詞が過去のとき",
      body: [
        "昨日、ケンが I am tired. と言いました。これを別の人に伝えると、Ken said that he was tired. となります。said の後ろの that は「〜と」に当たる語で、省くこともあります。",
        "am が was に変わるのは、said が過去で、ケンが疲れていたのもその時のことだからです。このように、主節の動詞が過去のとき、後ろの節の動詞も過去のほうへずらすことを**時制の一致**といいます。日本語の「疲れていると言った」につられて、is のままにしないようにします。thought（思った）、knew（知っていた）、told me（私に話した）などの後ろでも同じです。",
        "ずらし方をまとめます。現在形は過去形に、will は would に、can は could にします。He said that he would call me.（電話すると言った）となります。現在完了と過去形は、ふつう、どちらも「had＋過去分詞」にします。She said that she had finished her work.（仕事を終えたと言った）となります。",
        "人や時を表す語も、伝える側から見た言い方に直します。I は he や she に、tomorrow は the next day（次の日）に、yesterday は the day before（前の日）に変わります。その日のうちに伝えるなら、tomorrow のままで合います。",
        "今も変わらない事実は、現在形のままにできます。Our teacher told us that light travels faster than sound.（光は音より速く進むと、先生が教えてくれた）です。",
        "人の質問を伝えるときは、asked（たずねた）を使います。ケンの Where do you live? を伝えると、Ken asked me where I lived.（ケンは私に、どこに住んでいるのかとたずねた）です。asked に合わせて過去の lived にするほかに、**語順も変わります**。where の後ろは I lived と、主語、動詞の順です。文の一部になった質問では、do、does、did を前に出さず、？も付けません。",
        "Are you busy? のように、はい・いいえで答える質問には、where のような語がありません。代わりに、「〜かどうか」の if を置きます。She asked me if I was busy.（彼女は私に、忙しいかとたずねた）です。whether も使えます。これからのことなら、She asked me if I would come.（来るかとたずねた）と、will を would にします。" ],
      ex: { q: "人の言葉を伝える文にしなさい。 (1) My aunt said, “I have never been abroad.” (2) Tom asked me, “Where did you buy the bag?”",
        steps: [
          ["(1) My aunt said that she had never been abroad.", "おばの言う I は、伝える側から見ると she です。said が過去なので、have never been を had never been にずらします。"],
          ["(2) Tom asked me where I", "トムの言う you は、伝える側の私です。where の後ろに主語の I を置き、did は使いません。"],
          ["had bought the bag.", "買ったのは、トムがたずねた時より前です。過去形の did … buy を、had bought にずらします。"] ],
        a: "(1) My aunt said that she had never been abroad.「おばは、外国に行ったことが一度もないと言った」　(2) Tom asked me where I had bought the bag.「トムは私に、どこでそのかばんを買ったのかとたずねた」" },
      check: { type: "word", q: "「昨夜、彼女は疲れていると言った」 （　）に be 動詞を正しい形で、1 語で入れなさい。 Last night she said that she (　) tired.", ans: ["was"], to: 8,
        traps: [["is", "日本語の「疲れている」をそのまま訳した形です。疲れていたのは、昨夜のその時のことです。said に合わせて過去にずらします。"], ["be", "be 動詞は、主語と時に合わせて形を変えます。主語は she で、昨夜のことです。"], ["were", "主語は she で 1 人なので、were にはなりません。"], ["has been", "has been は、今に立って見る形です。昨夜の話なので、過去の形にします。"]],
        after: "彼女の言葉は I am tired. です。said が過去なので、am を was にずらします。" } }
  ],

  points: [
    ["現在形は、習慣、今の状態、変わらない事実。今をまたぐ帯で考える。", "「ふだん〜する」に使います。今この瞬間の動作は進行形にします。時刻表の予定と、時や条件を表す節では、これからのことにも使います。"],
    ["過去形は、今と切れた過去の点。", "yesterday、last week、〜 ago、in 2015 などがあるときに使います。have＋過去分詞は、これらといっしょに使えません（since yesterday のように、since が付くときは別です）。過去のことを「いつ」とたずねるときも、When did 〜? と過去形です。"],
    ["進行形（be＋ing）は途中。点を包む帯で考える。", "「その時、〜している最中だった」に使います。know、want、belong や「持っている」の have のような状態の動詞には、ふつう使いません。"],
    ["その場で決めたら will、前から決めていたら be going to。", "申し出や予定を言うときに使い分けます。予想を言うときは、どちらでもよいことがよくあります。時刻表で決まっていることは現在形です。"],
    ["時や条件を表す節では、これからのことも現在形。", "when、until、as soon as、if などの後ろで使います。「いつ〜するか」「〜かどうか」という意味で目的語になるときは、will を使います。"],
    ["現在完了（have＋過去分詞）は、過去から今まで引いた線。完了・結果、経験、継続。", "since は始まった時、for は長さです。過去のいつかを表す語句があるときは使えません。"],
    ["見る時が過去なら had＋過去分詞、これからなら will have＋過去分詞。", "「その時までに」と言えるときに使います。起きた順に並べるだけなら、過去形で足ります。"],
    ["said や asked の後ろの節は、動詞を過去のほうへずらす。will は would。", "人の言葉や考えを伝えるときに使います。今も変わらない事実は、現在形のままでもかまいません。質問を伝えるなら、if か where などの後ろを、主語、動詞の順にします。"]
  ],

  basic: [
    { type: "word", q: "「月は地球の周りを回っている」 （　）に go を正しい形にして、1 語で入れなさい。 The moon (　) around the earth.", ans: ["goes"], to: 0,
      traps: [["is going", "「回っている」につられて進行形にした形です。いつも変わらない事実なので、現在形にします。"], ["go", "主語の The moon は 1 つの物なので、s の付いた形にします。"], ["went", "過去形にすると、昔の話になります。今も変わらない事実です。"], ["gos", "go に s を付けるときは、goes とつづります。"]],
      after: "昔も今もこれからも変わらない事実なので、現在形です。日本語が「ている」でも、進行形にはしません。" },
    { type: "order", q: "「父は、昔はバスで仕事に行っていた（今は違う）」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語句が最後です。", to: 0,
      items: ["My father", "used to", "go", "to work", "by bus."],
      why: "My father used to go to work by bus. 昔の習慣を言う used to の後ろは、動詞のもとの形の go です。「今は違う」ことまで伝わります。" },
    { type: "word", q: "「電話が鳴ったとき、私は風呂に入っている途中だった」 （　）に take を正しい形にして、2 語で入れなさい。 I (　) a bath when the phone rang.", ans: ["was taking"], to: 1,
      traps: [["took", "took にすると、「電話が鳴って、それから風呂に入った」と読まれます。途中だったことを表す形にします。"], ["am taking", "am taking は今の途中です。rang は過去なので、be 動詞も過去にします。"], ["were taking", "主語が I なので、過去の be 動詞は was です。"], ["was takeing", "take は e を取ってから ing を付けます。"]],
      after: "rang が点、風呂に入っているのが帯です。点が帯の中にあるので、過去進行形の was taking にします。" },
    { type: "choice", q: "正しい英文はどれですか。", to: 2, opts: [
      { t: "This bag belongs to my aunt.", ok: true, why: "belong to は「〜のものだ」という状態を表します。今のことでも、進行形にせず現在形で言います。" },
      { t: "This soup is containing milk.", why: "contain は「含む」という状態の動詞です。This soup contains milk. とします。" },
      { t: "I am knowing his phone number.", why: "know は「知っている」という状態の動詞です。I know his phone number. とします。" },
      { t: "My uncle is having two cars.", why: "「持っている」の have は状態なので、My uncle has two cars. とします。is having にできるのは、「食べている」のような動作のときです。" } ] },
    { type: "choice", q: "（　）に入る語句はどれですか。 A: Why are you carrying that ladder（はしご）?　B: I (　) the roof after lunch.", to: 3, opts: [
      { t: "am going to paint", ok: true, why: "もうはしごを運んでいます。屋根を塗ることは、話す前から決めていたのです。" },
      { t: "will paint", why: "will は、その場で決めたことを表します。A にたずねられて初めて、塗ると決めたように聞こえます。はしごを運んでいる理由になりません。" },
      { t: "paint", why: "現在形は、いつもの習慣や時刻表の予定を表します。今日だけの、自分のつもりには使いません。" },
      { t: "have painted", why: "現在完了は今に立って見る形なので、after lunch（昼食の後）のような、いつのことかを示す語句とは合いません。塗るのも、これからです。" } ] },
    { type: "word", q: "「雨がやんだら、散歩に行こう」 （　）に stop を正しい形にして、1 語で入れなさい。 Let's go for a walk when the rain (　).", ans: ["stops"], to: 4,
      traps: [["will stop", "when の節は、いつ散歩に行くのかを表す、時の節です。これからのことでも will を使いません。"], ["stopped", "日本語の「やんだ」につられた形です。雨がやむのは、これからのことです。"], ["stop", "主語の the rain に合わせて、s を付けます。"], ["has stopped", "has stopped も正しい文になりますが、2 語です。1 語なら現在形にします。"]],
      after: "時を表す when の節の中なので、これからのことでも現在形の stops にします。" },
    { type: "choice", q: "「彼女が何時に帰ってくるかはわからないが、帰ってきたら知らせるよ」 A と B に入る組はどれですか。 I don't know when she ( A ) back, but I'll tell you when she ( B ) back.", to: 4, opts: [
      { t: "A: will come　B: comes", ok: true, why: "A の when の節は know の目的語で、「いつ帰ってくるか」です。これからのことなので will を使います。B は「帰ってきたら」と時を表す節なので、現在形です。" },
      { t: "A: comes　B: will come", why: "2 つを逆にしています。「いつ〜するか」が will、「〜したら」が現在形です。" },
      { t: "A: will come　B: will come", why: "A は合っています。B は時を表す節なので、これからのことでも現在形にします。" },
      { t: "A: came　B: comes", why: "B は合っています。A を came にすると、もう帰ってきた話になり、「帰ってきたら知らせる」とつながりません。" } ] },
    { type: "word", q: "「私はその映画を、もう 3 回見たことがある」 （　）に see を正しい形にして、2 語で入れなさい。 I (　) that movie three times.", ans: ["have seen"], to: 5,
      traps: [["saw", "saw は過去形で、1 語です。今までの経験を「〜したことがある」と言うので、現在完了にします。"], ["have saw", "saw は過去形です。have の後ろには、過去分詞の seen を置きます。"], ["has seen", "主語が I なので、have を使います。"], ["am seeing", "今までに何回見たかを言う文です。途中を表す進行形ではありません。"], ["had seen", "had を使うのは、過去のある時までのことを言うときです。ここでは、今までの経験を言っています。"]],
      after: "今までに 3 回という経験なので、現在完了です。see-saw-seen の 3 番目の形を使います。" },
    { type: "choice", q: "（　）に入る語句はどれですか。 A: Is Mr. Ono in his office now?　B: No, he (　) to the bank. He'll be back at three.", to: 5, opts: [
      { t: "has gone", ok: true, why: "「銀行へ行ってしまって、今ここにいない」です。He'll be back at three. から、まだ戻っていないことがわかります。" },
      { t: "has been", why: "has been to は「行ったことがある」です。今いない理由になりません。" },
      { t: "goes", why: "現在形なので、「ふだん銀行へ行く」という習慣の話になります。今いない理由を答える文です。" },
      { t: "had gone", why: "had gone は、過去のある時までに行っていたことを表します。ここで見る時は、now（今）です。" } ] },
    { type: "choice", q: "正しい英文はどれですか。", to: 6, opts: [
      { t: "I lost my umbrella yesterday.", ok: true, why: "yesterday は、今と切れた過去の時です。過去形を使います。" },
      { t: "I have lost my umbrella yesterday.", why: "現在完了は今に立って見る形なので、yesterday とはいっしょに使えません。yesterday を取れば正しい文です。" },
      { t: "I have lost my umbrella two days ago.", why: "two days ago も、過去のいつかを表す語句です。I lost my umbrella two days ago. とします。" },
      { t: "When have you lost your umbrella?", why: "過去の時をたずねるので、過去形にします。When did you lose your umbrella? です。" } ] },
    { type: "word", q: "「父は 2010 年から、この店で働いている」 （　）に work を正しい形にして、2 語か 3 語で入れなさい。 My father (　) at this store since 2010.", ans: ["has worked", "has been working"], to: 6,
      traps: [["is working", "日本語の「働いている」につられた形です。2010 年から今までの長さを言うので、現在完了にします。"], ["works", "現在形は、いつから続いているかを言う文には使えません。"], ["worked", "worked だと、今と切れた過去の話になります。since 2010 は「2010 年から今まで」です。"], ["have worked", "主語の My father は 1 人なので、has にします。"], ["have been working", "主語の My father は 1 人なので、has にします。"], ["was working", "was working は、過去のある時の途中です。今まで続いていることが出ません。"]],
      after: "2010 年に始まり、今も続いています。has worked と has been working は、どちらも正しい答えです。" },
    { type: "order", q: "「私が家に着いたとき、妹はもう寝てしまっていた」という英文になるように並べなさい。大文字で始まる語句が先頭、ピリオドの付いた語が最後です。", to: 7,
      items: ["My sister", "had already", "gone", "to bed", "when", "I got", "home."],
      why: "My sister had already gone to bed when I got home. 見る時は、家に着いた過去の時です。寝たのはその前なので、had gone にします。go to bed は「寝る、床に就く」です。" },
    { type: "choice", q: "「来月で、祖父はこの店を 50 年続けたことになる」 （　）に入る語句はどれですか。 Next month, my grandfather (　) this shop for fifty years.", to: 7, opts: [
      { t: "will have run", ok: true, why: "見る時は来月です。その時までに 50 年続くので、未来完了にします。run は「経営する」で、過去分詞も run です。" },
      { t: "will run", why: "見る時までの長さが出ません。「来月から 50 年間続ける」という、これから始まる話に読めます。" },
      { t: "has run", why: "現在完了は、今までの長さを表します。50 年になるのは来月なので、Next month と合いません。" },
      { t: "had run", why: "過去のある時までのことを表す形です。来月は、これからの時です。" } ] },
    { type: "choice", q: "「先週、彼は私に、次の日に電話してくれるかとたずねた」 （　）に入る語句はどれですか。 Last week, he asked me (　) him the next day.", to: 8, opts: [
      { t: "if I would call", ok: true, why: "彼の言葉は Will you call me tomorrow? です。「〜かどうか」の if を置き、I would call と、主語、助動詞、動詞の順にします。asked が過去なので、will は would にずらします。" },
      { t: "if would I call", why: "would にずらした所は合っています。質問の語順が残っているので、if の後ろを主語の I から始めます。" },
      { t: "if I will call", why: "語順は合っています。たずねたのは先週で、次の日ももう過ぎているので、will を would にずらします。" },
      { t: "that I would call", why: "that は「〜と（いうこと）」で、人が言い切った中身を伝えるときに使います。はい・いいえで答える質問なので、「〜かどうか」の if が要ります。" } ] }
  ],

  kyote: [
    { id: "eigakai", title: "花屋の引きつぎノート", min: 9,
      lead: [
        "You work at a flower shop after school. It is four o'clock on Friday afternoon, and you have just arrived. Nobody else is in the shop, so you are reading today's notebook and the list of orders.",
        "**Friday's notebook**",
        "**Tess (9:30)**: The roses have arrived, but the lilies haven't. The driver called and said that the mountain road was closed because of snow. He will bring them late this afternoon.",
        "**Tess (12:20)**: I have finished Orders 1 and 2. Mr. Hill has already picked his up. The other one is in the blue bucket by the door. I'm going home now. Leo will be here this afternoon.",
        "**Leo (2:15)**: Ms. Oda called. She asked if we were open until seven. I said yes, so she is going to come after work.",
        "**Leo (3:10)**: We have no white ribbon. I ran to the gift shop at the station, but when I got there, it had already closed. It closes at three on Fridays. I'll buy some tomorrow morning and then make Order 3.",
        "**Leo (3:45)**: I'm leaving for the hotel with Order 4. I'll be back by five. If the lilies arrive before I get back, please count the boxes and put them in the cold room. Don't open them. There should be six boxes." ],
      table: { cap: "Orders（店と注文は、この問題のために作ったもの）", head: ["Order", "Customer", "Flowers", "When and how"],
        rows: [["1", "Mr. Hill", "red roses", "Friday, he picks them up at noon"], ["2", "Ms. Oda", "pink roses", "Friday, she picks them up in the evening"], ["3", "Kita School", "lilies with a white ribbon", "Saturday, a teacher picks them up at 11:00"], ["4", "Lake Hotel", "yellow roses", "Friday, we take them to the hotel by 4:30"]] },
      qs: [
        { type: "choice", q: "Which order is finished and still in the shop at four o'clock?", to: 5, opts: [
          { t: "Order 1", why: "Mr. Hill has already picked his up は「もう自分のを受け取った」です。現在完了なので、受け取った結果が今も続いていて、店にはありません。" },
          { t: "Order 2", ok: true, why: "I have finished Orders 1 and 2 とあり、2 つともできています。1 は渡したので、青いバケツの The other one は 2 です。Ms. Oda は仕事の後に来る予定で、まだ来ていません。" },
          { t: "Order 3", why: "ゆりはまだ届かず、白いリボンもありません。Leo が作るのは明日の朝です。" },
          { t: "Order 4", why: "できあがっていますが、3 時 45 分に Leo がホテルへ持って出ました。4 時には店にありません。" } ] },
        { type: "choice", q: "Why couldn't Leo get any white ribbon today?", to: 7, opts: [
          { t: "The gift shop closed before he got there.", ok: true, why: "when I got there, it had already closed は過去完了です。着いた時に立って見ると、店はもう閉まった後でした。" },
          { t: "The gift shop closed while he was looking for some.", why: "「さがしている途中に閉まった」なら、when it closed, I was looking for some と言います。had already closed なので、着く前に閉まっています。" },
          { t: "The gift shop had sold all of its white ribbon.", why: "売り切れたとは書かれていません。had already の後ろは closed です。" },
          { t: "He was too busy to go to the gift shop.", why: "I ran to the gift shop と過去形で書いてあり、実際に行っています。" } ] },
        { type: "choice", q: "What did Ms. Oda want to know when she called?", to: 8, opts: [
          { t: "Whether she could come to the shop in the evening", ok: true, why: "She asked if we were open until seven の if は「〜かどうか」です。電話での言葉は Are you open until seven? で、仕事の後でも間に合うかを知りたかったのです。" },
          { t: "Whether her roses had already arrived", why: "ばらが届いたことは Tess が朝に書いていますが、Ms. Oda がたずねたのは、店が開いている時間です。" },
          { t: "Where she could buy flowers after seven", why: "asked の後ろは where でなく if です。場所をたずねてはいません。" },
          { t: "What time Leo was going to finish work", why: "after work は、Ms. Oda の仕事の後です。Leo の仕事の終わりの話ではありません。" } ] },
        { type: "choice", q: "The lilies arrive at 4:30. What should you do?", to: 4, opts: [
          { t: "Check the number of boxes and keep them in the cold room.", ok: true, why: "If the lilies arrive before I get back の arrive と get は、これからのことを言う現在形です。Leo が戻るのは 5 時ごろなので、4 時 30 分に届いたら、あなたが数えて冷たい部屋に入れます。" },
          { t: "Leave the boxes by the door, because Leo will count them.", why: "I'll be back by five とあり、4 時 30 分には、まだ戻っていないかもしれません。数えるのは、店にいるあなたです。" },
          { t: "Open the boxes and make the order for Kita School.", why: "Don't open them とあります。学校の花は、Leo が明日の朝、リボンを買ってから作ります。" },
          { t: "Tell the driver that the mountain road is closed.", why: "the mountain road was closed は、朝に運転手が伝えたことです。4 時 30 分には、もう運転手が着いています。" } ] }
      ] },

    { id: "tokei", title: "3 番まであった校歌", min: 10,
      lead: [
        "You are looking for a story for your English speech. You found this post on a student's blog.",
        "**The Third Verse**　by Kana",
        "Our school will be seventy years old next month. We sing the school song every Monday morning. It has two parts, or verses, and I have sung them so many times that I never think about the words.",
        "In May, our music club was cleaning the old piano room when Riku found a sheet of paper behind the piano. It was our school song, but it had three verses. Someone had put a line through the last one. We asked Ms. Hara, our music teacher, if she had ever heard the third verse. She hadn't. Nobody else at school had, either.",
        "My grandmother was one of the first students at our school. That night, I asked her if she remembered the third verse. She put down her cup and sang it for me. She had not sung it for more than sixty years, but she remembered every word. It was about the big chestnut tree by the school gate.",
        "I asked her why the students had stopped singing it. “The tree fell in a storm in my last year,” she said. “The next Monday, the piano played the third verse, but nobody sang. No teacher had told us to stop. We just couldn't sing it.”",
        "Last week, we planted a young chestnut tree by the gate. On the school's birthday, we are going to sing all three verses. I asked Grandma if she would sing with us. “I'll sing the first two,” she said. “When you get to the third, I want to listen.”" ],
      qs: [
        { type: "choice", q: "What did the music club learn about Ms. Hara?", to: 8, opts: [
          { t: "She did not know the third verse.", ok: true, why: "We asked Ms. Hara … if she had ever heard the third verse は「3 番を聞いたことがあるかどうか、たずねた」です。答えの She hadn't は She hadn't heard it で、聞いたことがありませんでした。" },
          { t: "She wanted to hear the third verse.", why: "if she had ever heard は、クラブの人がたずねた中身です。先生が聞きたがったとは書かれていません。" },
          { t: "She had put the line through the third verse.", why: "Someone had put a line とあるだけで、だれが引いたかは書かれていません。" },
          { t: "She had sung the third verse as a student.", why: "この学校の初めのころの生徒で、3 番を歌っていたのは Kana の祖母です。" } ] },
        { type: "choice", q: "Why did the students stop singing the third verse?", to: 7, opts: [
          { t: "They felt sad because the tree was gone.", ok: true, why: "3 番は、門のそばの大きな栗の木の歌でした。木が嵐で倒れた次の月曜日に、We just couldn't sing it（どうしても歌えなかった）と言っています。" },
          { t: "Their teachers told them not to sing it.", why: "No teacher had told us to stop とあります。過去完了で、「その時までに、やめるように言った先生はいなかった」と打ち消しています。" },
          { t: "They had forgotten the words of the verse.", why: "祖母は 60 年以上たっても she remembered every word でした。言葉を忘れたから歌わなかったのではありません。" },
          { t: "The piano was broken in the storm.", why: "嵐で倒れたのは木です。次の月曜日に、the piano played the third verse とあります。" } ] },
        { type: "choice", q: "Choose four of the five events and put them in the order they happened.\n① The music club found the old paper.\n② The students stopped singing the third verse.\n③ All three verses were sung on the school's birthday.\n④ A young tree was planted by the gate.\n⑤ The big tree by the gate fell.", to: 7, opts: [
          { t: "⑤ → ② → ① → ④", ok: true, why: "祖母が生徒だったころに木が倒れ、次の月曜日から 3 番が歌われなくなりました。今年の 5 月に紙が見つかり、先週、若い木を植えました。had stopped や had told の had が、昔のことだと教えてくれます。" },
          { t: "① → ⑤ → ② → ④", why: "ブログに出てくる順です。紙を見つけたのは今年の 5 月で、木が倒れたのは祖母が生徒だったころです。" },
          { t: "② → ⑤ → ① → ④", why: "3 番を歌えなくなったのは、木が倒れた次の月曜日です。⑤ が先になります。" },
          { t: "⑤ → ② → ① → ③", why: "③ は、まだ起きていません。we are going to sing all three verses は、来月の予定です。" },
          { t: "⑤ → ① → ④ → ③", why: "③ は、まだ起きていません。来月の誕生日に歌うつもりだと書いてあります。" } ] },
        { type: "choice", q: "What will Kana's grandmother probably do on the school's birthday?", to: 4, opts: [
          { t: "She will sing two verses and then listen to the students.", ok: true, why: "When you get to the third の get は、時を表す節の中の現在形で、これからのことです。1 番と 2 番はいっしょに歌い、3 番になったら聞くつもりです。" },
          { t: "She will sing the third verse alone for the students.", why: "3 番は I want to listen と言っています。歌うのは生徒たちです。" },
          { t: "She will listen to all three verses without singing.", why: "I'll sing the first two とあるので、初めの 2 つは歌います。" },
          { t: "She will teach the third verse to the music teacher.", why: "先生に教えるという話はありません。祖母が答えたのは、いっしょに歌うかどうかという問いです。" } ] }
      ] }
  ],

  niji: {
    note: "共テの形では、時制から出来事の順番や今の様子を読み取り、合う選択肢を選びます。二次では、それを自分の言葉で書きます。和訳では、have や had が示す「今まで」「その時まで」を日本語に出します。和文英訳では、日本語の「た」や「ている」が 1 つの形に決まらないので、いつのことか、どの時から見ているかを決めてから書きます。下の小問で、その決め方を練習します。その後の 4 題は、和文英訳が 2 題と、下線部の和訳が 2 題です。まだ習っていない関係詞なども出てきます。はじめは、どの時から見ているかだけを確かめ、残りは関係詞の単元の後に戻ってきてもかまいません。「冬を越す技」には語順の動いた文もあるので、語順が動く文の単元の後が合います。「船で届く手紙」では、何度も出てくる would の意味を、1 つずつ決めてから訳します。関係詞も出てくるので、難しければ、関係詞と助動詞の単元の後に戻ってきてください。",
    ids: ["k-ame", "k-denwa", "fuyu", "funabin"],
    bridge: [
      { type: "choice", q: "英文の内容を正しく表した訳はどれですか。have や had が示す時に注意します。 The village had been empty for thirty years when a road finally reached it.", to: 7, opts: [
        { t: "ようやく道が通じたとき、村に人がいなくなってから、すでに 30 年がたっていた。", ok: true, why: "見る時は、道が通じた過去の時です。had been empty for thirty years は、その時までの 30 年を表します。「30 年間無人だった」を「人がいなくなってから 30 年がたっていた」と開いています。" },
        { t: "ようやく道が通じた後、村はそれから 30 年ものあいだ、人がいないままだった。", why: "30 年を、道が通じた後に置いています。それなら had been でなく was を使います。had は、道が通じた時より前だと教えてくれます。" },
        { t: "ようやく村に道が通じるまでに、工事を始めてからおよそ 30 年もかかった。", why: "30 年は村が無人だった長さです。工事のことは、英文に書かれていません。" },
        { t: "ようやく道が通じたので、30 年間だれもいなかった村に、人々が戻ってきた。", why: "人が戻ったとは書かれていません。原文にないことを足した訳です。" } ] },
      { type: "choice", q: "英文の内容を正しく表した訳はどれですか。have や had が示す時に注意します。 People have always complained about the weather, and no forecast has ever stopped them.（forecast：予報）", to: 5, opts: [
        { t: "人は昔からずっと天気に文句を言ってきたし、どんな予報が出ても、それがやんだことは一度もない。", ok: true, why: "have always complained は、昔から今まで続いていることです。no … has ever stopped は「今まで一度も止めたことがない」という経験です。どちらも「今まで」が訳に出ています。" },
        { t: "人は昔、いつも天気に文句を言っていたが、予報が出るようになってからは、だれも言わなくなった。", why: "過去形の complained の訳になっています。have があるので、今も文句を言っています。後半も、意味が逆です。" },
        { t: "人はこれからもずっと天気に文句を言うだろうし、どんな予報が出ても、それがやむことはないだろう。", why: "will の訳になっています。現在完了が見ているのは、過去から今までです。これからのことは書かれていません。" },
        { t: "人は今ちょうど天気に文句を言い終えたところで、予報はまだ一度もそれを止めていない。", why: "just があるときの「〜したところだ」を当てています。always があるので、続いてきたことを表します。" } ] },
      { type: "choice", q: "和文英訳の一部です。「久しぶりに駅前を歩いたら、昔よく通った本屋がなくなっていた。」 （　）に入る語句はどれですか。 I walked past the station for the first time in years and found that the bookstore I used to go to (　).", to: 7, opts: [
        { t: "had closed", ok: true, why: "見る時は、気づいた（found）時です。店がなくなったのはその前なので、過去完了にします。I used to go to は bookstore の説明で、「昔よく通った」に当たります。" },
        { t: "will have closed", why: "これからのある時に立って見る形です。気づいたのも、店がなくなったのも過去のことなので、見る時が合いません。" },
        { t: "was closing", why: "「閉まるところだった」という途中の形です。「なくなっていた」は、もう終わったことです。" },
        { t: "would close", why: "「閉まるだろう」と、気づいた時より後のことを言う形です。もうなくなっていたので合いません。" } ] },
      { type: "choice", q: "「その本を読み終わったら、私に貸してください」を表す英文はどれですか。", to: 4, opts: [
        { t: "Please lend me the book when you have finished it.", ok: true, why: "読み終わるのはこれからですが、時を表す節なので will を使いません。「し終えたら」をはっきり出すために、現在完了にしています。when you finish it でも正しい文です。" },
        { t: "Please lend me the book when you finished it.", why: "日本語の「終わったら」の「た」を過去と取った形です。読み終わるのは、これからのことです。" },
        { t: "Please lend me the book when you will finish it.", why: "これからのことだと気づいたのはよいのですが、時を表す節の中では will を使いません。" },
        { t: "Please lend me the book when you had finished it.", why: "had finished は、過去のある時までのことです。これからのことには使えません。" } ] },
      { type: "choice", q: "「今日は晴れると思っていたのに、朝起きると雨が降っていた」を表す英文はどれですか。", to: 8, opts: [
        { t: "I thought it would be sunny today, but it was raining when I got up.", ok: true, why: "「晴れると思っていた」は、thought に合わせて would be にします。「降っていた」は、起きた時の途中なので was raining です。日本語の「晴れる」「降っていた」の形にとらわれず、いつのことかで決めています。" },
        { t: "I thought it will be sunny today, but it was raining when I got up.", why: "「晴れる」をそのまま will にしています。思ったのは過去なので、will も would にずらします。" },
        { t: "I thought it would be sunny today, but it rained when I got up.", why: "前半は合っています。rained だと点が 2 つ並び、「起きたら降りだした」と読まれます。起きた時に降っている途中だったので、進行形にします。" },
        { t: "I think it would be sunny today, but it is raining when I got up.", why: "think と is raining は今のことです。got up は過去なので、時がそろっていません。" } ] }
    ]
  },

  miss: [
    ["「知っている」「持っている」を I am knowing、I am having と書く", "日本語の「ている」は、動作の途中にも、続いている状態にも使います。状態なら I know、I have と現在形にします。", 2],
    ["When I will get home, I will call you. と書く", "時や条件を表す節の中では、これからのことも現在形です。When I get home, I will call you. とします。", 4],
    ["when や if を見たら、いつでも will を消す", "「いつ〜するか」「〜かどうか」という意味で目的語になる節では、will を使います。I don't know when he will come. は正しい文です。", 4],
    ["I have seen him yesterday. と書く", "yesterday は、今と切れた過去の時です。I saw him yesterday. とします。過去のことを When 〜? とたずねるときも過去形です。", 6],
    ["「10 年住んでいる」を I live here for ten years. と書く", "過去から今までの長さを言うので、I have lived here for ten years. とします。", 5],
    ["He has gone to Hawaii twice. を「2 回行ったことがある」のつもりで書く", "has gone は「行ってしまって、今いない」です。経験は He has been to Hawaii twice. と言います。", 5],
    ["過去の話の動詞を、全部 had＋過去分詞にする", "起きた順に並べるだけなら過去形で足ります。had を使うのは、過去のある時に立って、それより前のことを言うときです。", 7],
    ["「疲れていると言った」を She said that she is tired. と書く", "said が過去なら、ふつう、後ろの動詞も過去のほうへずらします。She said that she was tired. です。質問を伝える文では、語順も直します。He asked me where did I live. でなく、He asked me where I lived. です。", 8]
  ]
});
}
