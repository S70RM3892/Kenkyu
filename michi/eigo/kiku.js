/* 英語 聞き取り。英文、設問、解説、図はすべて自作。音の決まりと事実の確かめは review/michi-eigo-kiku.md */
{
const { make, txt, seg, dot } = FIGS.kit;
/* 英文を語の切れ目で折る */
const wrap = (x, s, z, W) => { const base = x.font; x.font = base.replace(/^[^\d]*[\d.]+px/, z + "px"); const out = [""]; for (const p of s.split(" ")) { const t = out.at(-1) ? out.at(-1) + " " + p : p; if (x.measureText(t).width > W && out.at(-1)) out.push(p); else out[out.length - 1] = t; } x.font = base; return out; };

/* 図 1：強く読まれる語（* を付けた語）と、弱く読まれる語 */
const YOWAI = {
  a: { en: "The *keys are in the *bag by the *front *door.", g: "鍵、かばん、玄関のドア。「鍵が、玄関のかばんにある」と見当がつく。", c: "keys が複数なので are。かばんの「中」なので in、ドアの「そば」なので by。" },
  b: { en: "*Tom has been *working at the *bakery since *May.", g: "トム、働く、パン屋、5 月。「トムがパン屋で働く。5 月に関係がある」と見当がつく。", c: "working の前だから be 動詞の形。5 月から今まで続くので has been 〜 since。" },
  c: { en: "Can you *tell him that the *meeting *starts at *ten?", g: "言う、会議、始まる、10。「会議が 10 時に始まる、と言う」と見当がつく。", c: "tell は「だれに」が要るので him。伝える中身の前に that、時刻の前に at。" } };
FIGS.kikuYowai = host => make(host, { id: "kikuYowai", label: "1 つの英文の中で、強く読まれる語を大きく、弱く読まれる語を小さく書いた図。弱い語を隠すこともできる", h: 128, state: { k: "a", m: "all" },
  controls: [{ type: "choice", id: "k", label: "英文", options: [["a", "文 1"], ["b", "文 2"], ["c", "文 3"]] }, { type: "choice", id: "m", label: "見せ方", options: [["all", "全部の語"], ["strong", "強い語だけ"], ["weak", "弱い語を戻す"]] }],
  draw(x, w, h, st, c) {
    const T = YOWAI[st.k].en.split(" ").map(t => { const b = t[0] === "*"; return { t: b ? t.slice(1) : t, b, s: b ? 21 : 15 }; }), base = x.font, rows = [[]]; let X = 0;
    for (const t of T) { x.font = (t.b ? "bold " : "") + base.replace(/^[^\d]*[\d.]+px/, t.s + "px"); t.w = x.measureText(t.t).width; if (X + t.w > w - 28 && X) { rows.push([]); X = 0; } t.x = X; X += t.w + 9; rows.at(-1).push(t); } x.font = base;
    rows.forEach((R, i) => { const W = R.at(-1).x + R.at(-1).w, L = (w - W) / 2, y = h / 2 + (i - (rows.length - 1) / 2) * 38; for (const t of R) if (t.b || st.m !== "strong") txt(x, t.t, [L + t.x, y + (t.b ? 0 : 3)], t.b ? c.ink : st.m === "weak" ? c.red : c.sub, { b: t.b, s: t.s }); else seg(x, [L + t.x, y + 10], [L + t.x + t.w, y + 10], c.line, 2); });
  },
  read(st) { const o = YOWAI[st.k]; return { all: "大きい語は強く、小さい語は弱く短く読まれる。", strong: "聞こえた語：" + o.g, weak: "弱い語の手がかり：" + o.c }[st.m]; } });
FIG_TASKS.kikuYowai = ["「強い語だけ」にして、文の意味を先に言ってみる", "隠れた語を、文法から 1 つずつ言い、「弱い語を戻す」で確かめる"];

/* 図 2：始まる時刻から、早めに着く分と、バスの分をさかのぼる。0 分 = 5:30 */
const at = m => { const t = 330 + m; return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };
FIGS.kikuJikan = host => make(host, { id: "kikuJikan", label: "映画が始まる 7:20 から、早めに着く時間と、バスに乗る時間をさかのぼって、家を出る時刻を出す図", h: 142, state: { e: 0, b: 30 },
  controls: [{ id: "e", label: "早めに着く", min: 0, max: 40, step: 5, fmt: v => v + " 分前" }, { id: "b", label: "バスの時間", min: 10, max: 60, step: 5, fmt: v => v + " 分" }],
  draw(x, w, h, st, c) {
    const X = m => 20 + m / 120 * (w - 40), y = 100, s = 110, a = s - st.e, l = a - st.b;
    seg(x, [X(0), y], [X(120), y], c.sub, 1.5); for (let m = 0; m <= 120; m += 30) { seg(x, [X(m), y - 4], [X(m), y + 4], c.sub, 1); txt(x, at(m), [X(m), y + 20], c.sub, { a: "center", s: 13 }); }
    seg(x, [X(l), y], [X(a), y], c.red, 6); if (st.e) seg(x, [X(a), y], [X(s), y], c.noki, 6);
    [[s, 16, "始まる ", c.ink], [a, 40, "着く ", c.ink], [l, 64, "家を出る ", c.red]].forEach(([m, Y, t, col], i) => { if (i === 1 && !st.e) return; seg(x, [X(m), Y - 8], [X(m), y], col, 1.5); dot(x, [X(m), y], 5, col, c.paper); const right = X(m) < 112; txt(x, t + at(m), [X(m) + (right ? 7 : -7), Y], col, { a: right ? "left" : "right", b: i !== 1, s: 14 }); });
  },
  read(st) { const a = 110 - st.e; return `${st.e ? `7:20 の ${st.e} 分前に着くので ${at(a)}。` : "7:20 ちょうどに着く。"}そこからバスの ${st.b} 分をさかのぼって、家を出るのは ${at(a - st.b)}。`; } });
FIG_TASKS.kikuJikan = ["20 分前に着き、バスが 25 分のとき、家を出る時刻を暗算してから合わせる", "「早めに着く分」を忘れると、答えが何分ずれるかを見る"];

/* 図 3：発話が進むと、名前の横の印が変わる */
const IKEN = [
  ["Wendy", "Let's eat lunch outside from now on.", ["○", "", ""], "Wendy が案を出した。賛成の ○ を書く。"],
  ["Mark", "Isn't it too cold?", ["○", "？", ""], "Mark はたずねただけ。まだ × にしない。"],
  ["Whitney", "I don't like the idea. My soup gets cold.", ["○", "？", "×"], "Whitney は反対。"],
  ["Wendy", "How about only on warm days?", ["○", "？", "×"], "Wendy が、暖かい日だけという条件を付けた。"],
  ["Mark", "Then I'm in, Wendy.", ["○", "○", "×"], "Then の後で Mark の考えが決まった。I'm in. は「私も加わる」。"],
  ["Whitney", "Warm days are fine, but the bees love my juice. I'll stay inside.", ["○", "○", "×"], "fine と言っても、but の後が答え。Whitney は × のまま。"] ];
FIGS.kikuIken = host => make(host, { id: "kikuIken", label: "3 人の会話を 1 発話ずつ進めると、名前の下の賛成と反対の印が変わる図", h: 178, state: { i: 0 },
  controls: [{ type: "button", label: "次の発話", act: st => { st.i = Math.min(IKEN.length - 1, st.i + 1); } }, { type: "button", label: "はじめから", act: st => { st.i = 0; } }],
  draw(x, w, h, st, c) {
    const [who, en, M] = IKEN[st.i], W = Math.min(w - 16, 440), L = (w - W) / 2; txt(x, who, [L, 16], c.red, { b: 1, s: 16 }); wrap(x, en, 16, W).forEach((t, i) => txt(x, t, [L, 42 + i * 22], c.ink, { s: 16 }));
    ["Wendy", "Mark", "Whitney"].forEach((n, i) => { const g = (W - 16) / 3, X = L + i * (g + 8), on = n === who; x.fillStyle = on ? c.redfill : c.paper; x.fillRect(X, 98, g, 74); x.strokeStyle = on ? c.red : c.line; x.lineWidth = on ? 2.5 : 1; x.strokeRect(X, 98, g, 74); txt(x, n, [X + g / 2, 114], c.ink, { a: "center", b: 1, s: 14 }); if (M[i]) txt(x, M[i], [X + g / 2, 147], on ? c.red : c.ink, { a: "center", b: 1, s: 26 }); });
  },
  read(st) { return `${st.i + 1} ／ ${IKEN.length}　${IKEN[st.i][3]}`; } });
FIG_TASKS.kikuIken = ["1 発話ごとに、自分の紙にも ○、×、？ を書いてから次へ進む", "最後の Whitney の印を、fine の所で決めた場合と、文の終わりまで聞いた場合で比べる"];

/* 動かない図 */
const cake = (t, lit) => ({ t, draw: z => z.svg(130, 116, z.line(8, 104, 122, 104, "bold"), z.rect(18, 64, 94, 40, "area"), z.rect(18, 64, 94, 40), z.path("M18 74Q30 84 42 74T65 74T88 74T112 74", "thin"), [32, 54, 76, 98].map((x, i) => [z.rect(x - 3, 42, 6, 22), lit.includes(i) ? z.path(`M${x} 16Q${x + 10} 32 ${x} 39Q${x - 10} 32 ${x} 16Z`, "main area") : z.line(x, 42, x, 37, "thin")])) });
const room = (t, hat, ball) => ({ t, draw: z => { const [hx, hy] = hat ? [40, 50] : [100, 72], bx = ball ? 40 : 101; return z.svg(130, 116, z.line(3, 106, 127, 106), z.rect(8, 50, 64, 5), z.line(14, 55, 14, 106), z.line(66, 55, 66, 106), z.rect(84, 72, 34, 5), z.line(118, 72, 118, 34, "bold"), z.line(88, 77, 88, 106), z.line(116, 77, 116, 106), z.path(`M${hx - 9} ${hy - 3}C${hx - 9} ${hy - 22} ${hx + 9} ${hy - 22} ${hx + 9} ${hy - 3}Z`, "main area"), z.line(hx - 15, hy - 2, hx + 15, hy - 2, "main"), z.circle(bx, 97, 8, "main area"), z.path(`M${bx - 8} 97Q${bx} 91 ${bx + 8} 97`, "thin")); } });
const pizza = (t, n) => ({ t, draw: z => { const P = (r, i) => { const a = (i / 4 - .5) * Math.PI; return `${(65 + r * Math.cos(a)).toFixed(1)} ${(58 + r * Math.sin(a)).toFixed(1)}`; }; return z.svg(130, 116, z.circle(65, 58, 54, "thin"), Array.from({ length: n }, (_, i) => z.path(`M65 58L${P(44, i)}A44 44 0 0 1 ${P(44, i + 1)}Z`, "main area"))); } });
const chizu = { t: "キャンプ場の地図。左に川、右に道がある。①は川のそばで木の下、②は道のそばで木の下、③は川のそばで木がない所、④は道のそばで木がない所。",
  draw: z => z.svg(300, 178, z.path("M16 4Q34 48 16 92T16 174L46 174Q28 136 46 92T46 4Z", "area"), z.path("M16 4Q34 48 16 92T16 174", "thin"), z.path("M46 4Q64 48 46 92T46 174", "thin"), z.text(33, 98, "川"), z.line(258, 4, 258, 174, "bold"), z.line(290, 4, 290, 174, "bold"), z.text(274, 98, "道"),
    [72, 128, 184, 240].map(x => [z.line(x, 54, x, 72, "bold"), z.circle(x, 40, 14, "area"), z.circle(x, 40, 14)]), z.text(156, 45, "木"), [["①", 100, 58], ["②", 212, 58], ["③", 100, 136], ["④", 212, 136]].map(([n, x, y]) => z.text(x, y + 6, n, "middle", 20))) };
const lamps = { t: "横の棒グラフ。See the road 58%、Save electricity 24%、See the stars 11%、Help insects 7%。", cap: "What do you want most from street lights?（Lakeside という架空の町の 200 人。1 人 1 つ）",
  draw: z => z.svg(320, 142, [["See the road", 58], ["Save electricity", 24], ["See the stars", 11], ["Help insects", 7]].map(([t, v], i) => { const y = 8 + i * 33; return [z.text(130, y + 17, t, "end"), z.rect(138, y, v * 2.3, 24, "area"), z.rect(138, y, v * 2.3, 24), z.text(144 + v * 2.3, y + 17, v + "%", "start")]; }), z.line(138, 2, 138, 138)) };
const bars = (t, title, B, low) => ({ t, draw: z => z.svg(130, 142, z.text(65, 14, title), z.line(12, 102, 124, 102), B.map(([n, v], i) => { const g = 112 / B.length, x = 12 + g * (i + .5); return [z.rect(x - 12, 102 - v, 24, v, "area"), z.rect(x - 12, 102 - v, 24, v), z.text(x, 118, n)]; }), z.text(65, 137, low)) });
const kaikei = { t: "折れ線グラフ。横が品物の数、縦が払い終わるまでの分。機械の線は、15 個より少ないと店員の線より下、15 個より多いと上にある。",
  draw: z => z.svg(130, 142, z.text(65, 14, "Minutes to pay"), z.line(14, 102, 126, 102), z.line(14, 102, 14, 22), z.line(14, 70, 122, 50, "bold"), z.line(14, 96, 122, 30, "main"), z.line(75, 59, 75, 102, "thin dash"), z.text(18, 60, "staff", "start"), z.text(108, 32, "machine", "end"), z.text(75, 118, "15"), z.text(65, 137, "items")) };

MICHI.add({
  sub: "eigo", id: "kiku", name: "聞き取り", course: "英語を聞く", order: 150, need: ["jisei", "tango2"],
  goal: "選択肢から聞くことを先に決め、弱い語やつながる音を文法で補いながら、対話、講義、3 人の話し合いの要点を聞き取れるようになる。",

  lesson: [
    { name: "聞くことを先に決める",
      body: [
        "音声は、文章のように前へ戻って読み直せません。全部を覚えようとすると、答えに要る所を落とします。そこで、**聞く前に問いと選択肢を読み、何を聞けばよいかを 1 つに決めます**。",
        "たとえば、選択肢が He will take a bus. / He will walk. / He will ask his sister for a ride. なら、聞くのは「男性が、どうやって行くか」です。バスの色や値段は、聞き流してかまいません。",
        "見る所は 3 つです。(1) 選択肢どうしで違う所。場所か、時刻か、することか。(2) だれのことか。He と She、問いの the man と the woman を見る。(3) いつのことか。now、first、next など。",
        "聞こえた語が入っている選択肢を、すぐに選ばないようにします。話の中には、ほかの選択肢の語もたいてい出てきます。その語について何と言ったかまで聞いて決めます。",
        "**この単元の音声**：「音声を聞く」を押すと、端末の声が読みます。W は女性、M は男性です。解いた後に「英文を見る」を開き、聞き落とした所を確かめます。声が出ない端末の人、聞こえにくい人は、はじめから英文を開いて解いてください。どの問も、英文だけで答えが決まります。" ],
      ex: { q: "先に選択肢を読み、聞くことを決めてから聞きなさい。\nWhat will the man do after school today?\n(ア) He will see his dentist.\n(イ) He will help the woman.\n(ウ) He will pick up his brother.",
        fig: { koe: [["M", "I'm free after school today, so I can help you with the poster."], ["W", "Thanks, but don't you have to pick up your brother?"], ["M", "My father's doing that today. And my dentist appointment was moved to Friday."], ["W", "Great. Then let's meet in the art room at four."]] },
        steps: [
          ["see his dentist / help the woman / pick up his brother", "選択肢の違う所は「すること」です。聞くのは「男性が、きょうの放課後にすること」です。"],
          ["pick up your brother → My father's doing that today.", "弟を迎えに行くのは父です。(ウ) は消えます。"],
          ["my dentist appointment was moved to Friday", "歯医者は金曜に変わりました。きょうのことではないので、(ア) も消えます。"],
          ["I can help you / let's meet at four", "きょうの放課後にするのは、女性の手伝いです。"] ],
        a: "(イ) He will help the woman." },
      check: { type: "choice", q: "選択肢を先に読み、聞くことを決めてから聞きなさい。\nWhere does the woman think her umbrella is?", to: 0,
        fig: { koe: [["W", "My umbrella isn't by the front door. Did I leave it on the train?"], ["M", "No, you had it when we left the station. It was raining when you went into the bakery, wasn't it?"], ["W", "You're right. I put it down while I was paying. I'll go back and get it."]] },
        opts: [
          { t: "At the bakery", ok: true, why: "聞くのは「かさのある場所」です。最後に、パン屋でお金を払っている間に置いたと言い、取りに戻ろうとしています。" },
          { t: "By the front door", why: "はじめの文に出ますが、isn't by the front door（玄関にはない）と言っています。" },
          { t: "On the train", why: "女性が「電車に忘れたかな」とたずね、男性が No と答えています。" },
          { t: "At the station", why: "駅を出たときは、かさを持っていました。" } ] } },

    { name: "弱く読まれる語",
      body: [
        "英語は、文の中のすべての語を同じ強さでは読みません。意味の中心になる語は強く、文を組み立てる語は弱く短く読みます。",
        "**強い語**：名詞、動詞、形容詞、副詞、数、疑問詞、not のような否定の語。\n**弱い語**：a と the、前置詞、代名詞、be 動詞、助動詞、and や that。",
        "弱く読まれると、母音の多くが、口を軽く開けただけの短い音に変わります。can は「クン」、of は「アヴ」、and は「アン」や「ン」に近くなります。カタカナは、聞くときの近い音のめやすです。発音のお手本にはしません。次の節も同じです。",
        "同じ語でも、文の終わりにあるときや、ほかと比べて目立たせるときは強く読みます。Yes, I can. の can、What are you looking at? の at がそうです。",
        "聞き方は 2 段です。**強い語をつないで、だれが、どうした、を先につかむ。次に、弱い語を文法で補う**。working の前には be 動詞があり、a cup と tea の間には of がある、と考えます。",
        "弱い語が意味を決めることもあります。She's の 's は、has か is を縮めた形です。後ろが過去分詞で「した」という意味なら has、ing 形や形容詞なら is です。" ],
      fig: "kikuYowai",
      ex: { q: "強い語だけが brother、waiting、front、station、half、hour と聞こえた。弱い語を補って、どんな文かを考えなさい。",
        fig: { koe: [["", "My brother has been waiting in front of the station for half an hour."]] },
        steps: [
          ["brother … waiting … station", "骨組みをつかみます。「兄か弟が、駅で待っている」です。"],
          ["has been waiting", "waiting の前には be 動詞が要ります。half an hour（30 分）続いているので、has been waiting と考えられます。"],
          ["in front of the station", "front と station の間は、決まった形 in front of 〜（〜の前で）です。"],
          ["for half an hour", "時間の長さの前なので for です。"] ],
        a: "My brother has been waiting in front of the station for half an hour.「兄（弟）は、駅の前で 30 分待っている」" },
      check: { type: "choice", q: "She's の 's は、何を縮めた形ですか。文の意味も合うものを選びなさい。", to: 1,
        fig: { koe: [["", "Don't call Emma at work. She's just left the office."]] },
        opts: [
          { t: "has。エマは、いま会社を出たところだ", ok: true, why: "just の後ろの left は leave の過去分詞です。has just left で「ちょうど出たところだ」となり、だから会社に電話しても、もういません。" },
          { t: "is。エマは、これから会社を出るところだ", why: "それなら She's just leaving. のように ing 形になります。" },
          { t: "is。エマは、会社に 1 人で残っている", why: "残っているなら、会社に電話してもかまいません。Don't call とつながりません。" },
          { t: "has。エマは、前に会社をやめたことがある", why: "just があるので、昔の経験でなく「ちょうど今したところ」です。" } ] } },

    { name: "つながる音、消える音",
      body: [
        "紙の上では語と語の間に空白がありますが、続けて読むと、語の間はあきません。知っている語でも、前後の語とつながると別の語に聞こえます。よくある変わり方を 4 つ覚えます。",
        "**(1) 子音と母音がつながる**\npick it up は、k と i、t と u がつながって「ピキタップ」のように続きます。half an hour の hour は h を読まないので、これも母音で始まる語です。",
        "**(2) 同じ子音が並ぶと、1 つに続く**\nsome milk や this summer では、m や s を 2 度言い直さず、少し長い 1 つの音にします。",
        "**(3) 子音にはさまれた t は落ちることがある**\nlast night や next door の t は、落ちるか、聞こえにくくなります。",
        "**(4) 弱い代名詞などの h は落ちることがある**\ntell him の him は「イム」、ask her の her は「アー」に近くなり、前の語につながります。助動詞の had、has、have も同じです。文のはじめの He や Her の h は残ります。",
        "got you が「ガッチャ」のように聞こえるなど、t と you が 1 つになることもあります。どれも、速くくだけた話し方で起こりやすく、いつも起こるわけではありません。端末の声では、変わらずに聞こえることもあります。",
        "知らない語に聞こえたら、**切れ目を入れ直します**。前の語の終わりの子音を戻し、後ろの語の頭に h を足して、意味の通る形をさがします。" ],
      ex: { q: "速く読まれると、どこがつながり、どの音が消えやすいかを答えなさい。",
        fig: { koe: [["", "Ask her if she left it on the bus last night."]] },
        steps: [
          ["Ask her", "弱い her の h が落ちて、k と母音がつながります。"],
          ["left it on", "left の t と it、it の t と on がつながります。"],
          ["bus last", "s の後ろは l です。母音でないので、上の (1) は起こりません。"],
          ["last night", "last の t は、s と n という子音にはさまれています。落ちるか、聞こえにくくなる所です。"] ],
        a: "つながるのは Ask her と left it on。消えやすいのは、her の h と last の t。「彼女に、ゆうべそれをバスに置き忘れたのか聞いてください」" },
      check: { type: "choice", q: "上の (3) の決まりから考えて、last の t がいちばん消えやすいのはどれですか。", to: 2, opts: [
        { t: "last month", ok: true, why: "t が、前の s と後ろの m という 2 つの子音にはさまれています。「ラスマンス」のように聞こえやすくなります。" },
        { t: "last April", why: "後ろが母音なので、t は April の A とつながって残ります。" },
        { t: "last hour", why: "hour の h は読みません。母音で始まる語なので、t がつながって残ります。" },
        { t: "at last", why: "last の後ろに語がありません。子音にはさまれていないので、この決まりは当てはまりません。" } ] } },

    { name: "数、時刻、値段",
      body: [
        "数は、聞こえた順にメモします。数だけを書くと後で分からなくなるので、「7:20 映画」「25 分 バス」のように、何の数かも 1 語で書きます。",
        "**-teen と -ty**：thirteen は、ふつう後ろの teen を強く長く、thirty は前を強く読みます。ただし、thirteen candles のように後ろに名詞が続くと、前が強くなることもあります。音だけで決めず、話の筋でも確かめます。",
        "**時刻**：half past six は 6:30、a quarter past seven は 7:15、a quarter to seven は「7 時まで 15 分」なので 6:45 です。twenty past seven は 7:20 です。",
        "**日**：the day after tomorrow は、あさって。two days before Friday は水曜。a week from Monday は、月曜の 1 週間後です。",
        "**値段**：each は 1 つあたり、two for ten dollars は 2 つで 10 ドル、half price は半額です。",
        "聞こえた数が、そのまま答えになるとは限りません。足す、引く、かけるの計算が 1 つ残っていることがあります。出発の時刻なら、始まる時刻から、**着く時刻、出る時刻の順にさかのぼります**。" ],
      fig: "kikuJikan",
      ex: { q: "What time will the woman leave home?　時刻を答えなさい。",
        fig: { koe: [["M", "The movie starts at twenty past seven, doesn't it?"], ["W", "Yes, but let's meet at the theater twenty minutes before that. I want to buy something to drink."], ["M", "All right. How are you getting there?"], ["W", "By bus. It takes twenty-five minutes from my house, so I know when to leave."]] },
        steps: [
          ["7:20　映画", "twenty past seven は 7 時 20 分です。"],
          ["20 分前に会う → 7:00", "twenty minutes before that の that は、映画の始まる時刻です。"],
          ["バス 25 分 → 6:35", "会う時刻から、バスの 25 分をさかのぼります。"] ],
        a: "6:35。「20 分前」を忘れると 6:55、会う時刻で止まると 7:00 になる。" },
      check: { type: "num", q: "How much will the woman pay for the notebooks?　ドルの数を答えなさい。", ans: 20, tol: 0, unit: "ドル", to: 3,
        fig: { koe: [["W", "These notebooks are three dollars each, right?"], ["M", "They were last week. Now you can get four for ten dollars."], ["W", "That's a good price. I'll take eight, please."]] },
        traps: [[24, "3 ドル × 8 冊です。1 冊 3 ドルは先週の値段です。"], [10, "10 ドルは 4 冊分です。買うのは 8 冊です。"], [80, "10 ドルは 1 冊の値段でなく、4 冊まとめての値段です。"]],
        after: "今は 4 冊で 10 ドルです。8 冊はその 2 倍なので、20 ドルです。" } },

    { name: "否定と、変わった案",
      body: [
        "意味をひっくり返すのは、小さな語です。never（1 度も〜ない）、hardly（ほとんど〜ない）、no longer（もう〜ない）、without（〜なしで）、few と little（ほとんどない）は、not がなくても否定です。",
        "almost は「もう少しで」です。I almost missed the train. は、乗り遅れそうになったが、間に合ったということです。",
        "**can と can't**：can はふつう弱く短く、can't は母音をはっきり強く読みます。can't の t は、はっきり聞こえないことが多いので、t をさがさず、強く読まれたかどうかと、話の筋で決めます。",
        "会話では、はじめの案が途中で変わります。**but、actually（実は）、then、how about 〜、in that case（それなら）** の後ろに、新しい案が来ます。はじめに聞こえた物や時刻に、すぐ印を付けないようにします。",
        "賛成のしるしは Yes だけではありません。I'll bring my camera. や See you at three. のように、次の行動を言えば、その案に決まったことになります。" ],
      ex: { q: "Where will they study together?　場所を日本語で答えなさい。",
        fig: { koe: [["W", "Let's study at the library on Monday."], ["M", "It's closed on Mondays. How about the cafe next to it?"], ["W", "It's hard to find a seat there. Actually, we have a big table in our kitchen. Come to my house."], ["M", "Sounds good. I'll bring some cookies."]] },
        steps: [
          ["library → closed on Mondays", "1 つ目の案は、月曜が休みなので消えます。"],
          ["How about the cafe → hard to find a seat", "2 つ目の案も、席がないので消えます。"],
          ["Actually, … Come to my house.", "actually の後ろに 3 つ目の案が来ました。"],
          ["Sounds good. I'll bring some cookies.", "賛成し、次の行動を言っています。これで決まりです。"] ],
        a: "女性の家" },
      check: { type: "choice", q: "話している人について、正しいのはどれですか。", to: 4,
        fig: { koe: [["", "I almost didn't come to the party tonight. I'm so glad I changed my mind."]] },
        opts: [
          { t: "The speaker came to the party and is happy about it.", ok: true, why: "almost didn't come は「もう少しで来ないところだった」、つまり来ています。考えを変えてよかった、と喜んでいます。" },
          { t: "The speaker didn't come to the party.", why: "didn't come だけを聞くと、この答えになります。前に almost があります。" },
          { t: "The speaker is sorry about coming to the party.", why: "I'm so glad と言っています。後悔はしていません。" },
          { t: "The speaker wants to go home early and has changed the plan.", why: "変えたのは「来ない」という考えです。帰ることは話していません。" } ] } },

    { name: "言いかえを見抜く",
      body: [
        "共通テストの正しい選択肢は、聞こえた語をそのまま使わず、別の言い方にしていることが多くあります。反対に、誤りの選択肢には、聞こえた語がよく入っています。",
        "「語のつながりと言いかえ」の単元で見た型は、聞き取りでも使います。反対の語と否定（It isn't open. → It's closed.）と、広い語でまとめる形（apples and pears → fruit）です。ここでは、あと 2 つ足します。\n**(1) 行動と、その結果**：I've lost my key. → She can't open the door.",
        "**(2) 理由から分かること**：I only paid for my father. なら、自分の分は払っていません。言っていないことでも、必ずそうなるなら正解になります。",
        "一方、「そうかもしれない」だけのことは選びません。He likes old films. から He doesn't like new films. とは言えません。",
        "手順は、聞いた内容を短い日本語で言ってみて、それと同じ意味の選択肢をさがす、です。耳に残った単語でさがすと、誤りの選択肢に引っかかります。" ],
      ex: { q: "話している人について分かることを、1 つ選びなさい。\n(ア) The speaker is under eighteen.\n(イ) The speaker's father is a guide at the museum.\n(ウ) The speaker went to the museum alone.",
        fig: { koe: [["", "The museum is free for anyone under eighteen, so I only had to pay for my father."]] },
        steps: [
          ["「18 歳未満は無料。だから父の分だけ払った」", "まず、聞いた内容を短い日本語にします。"],
          ["自分の分は払っていない → 無料だった", "so（だから）があるので、理由は 18 歳未満だからです。(ア) と合います。"],
          ["father と museum が入った (イ)", "聞こえた語が並んでいますが、父が案内人だとは言っていません。"],
          ["alone の (ウ)", "父の分を払ったので、1 人ではありません。"] ],
        a: "(ア) The speaker is under eighteen." },
      check: { type: "choice", q: "What did the man do?", to: 5,
        fig: { koe: [["M", "My old bike broke again last week. This time the shop told me it would be cheaper to get a new one, so that's what I did."]] },
        opts: [
          { t: "He bought another bicycle.", ok: true, why: "that's what I did の that は、get a new one（新しいのを手に入れる）です。new bike を another bicycle と言いかえています。" },
          { t: "He had his old bike repaired last week.", why: "先週は、こわれたのです。店は、直すより買うほうが安いと言いました。" },
          { t: "He looked for a cheaper shop.", why: "cheaper は、直すことと買うことを比べた語です。店をさがしたとは言っていません。" },
          { t: "He sold his old bike to the shop.", why: "店に売ったとは言っていません。店は意見を言っただけです。" } ] } },

    { name: "気持ちと次の行動",
      body: [
        "話す人は、「私は悲しい」のように気持ちをはっきり言うとは限りません。手がかりは、期待と結果のずれです。I was looking forward to it. と過去形で言えば、楽しみにしていたのに、そうならなかったという流れが多くなります。What a relief! は「ほっとした」、Not again! は「またか」です。",
        "**疑問の形が、質問とは限りません。** Could you 〜? は頼む、Shall I 〜? と I can 〜. は申し出る、Why don't we 〜? は誘う言い方です。I'd love to, but … は、ていねいな断りです。",
        "**次にすること**を問われたら、終わりの 2 発話を特によく聞きます。頼まれて Sure. と答えたら、それをします。",
        "順番を表す語にも気をつけます。first（まず）、before that（その前に）が出ると、後から聞こえた行動のほうを先にします。" ],
      ex: { q: "What will the man do first?　日本語で答えなさい。",
        fig: { koe: [["W", "We're out of milk, and the guests will be here at five."], ["M", "Shall I go and get some?"], ["W", "Yes, please. But could you take the bread out of the oven before that? I have to change my clothes."], ["M", "Sure. Then I'll run to the shop."]] },
        steps: [
          ["Shall I go and get some?", "男性が、牛乳を買いに行くと申し出ました。"],
          ["could you take the bread out of the oven before that?", "形は質問ですが、頼んでいます。before that なので、買い物より前です。"],
          ["Sure. Then I'll run to the shop.", "引き受けました。Then（それから）の後が、2 番目の行動です。"] ],
        a: "パンをオーブンから出す（その後で牛乳を買いに行く）" },
      check: { type: "choice", q: "How does the woman feel about the change?", to: 6,
        fig: { koe: [["M", "Did you hear? The concert's been moved from the park to the city hall."], ["W", "Really? I was looking forward to hearing it under the stars."], ["M", "Well, they say it's going to rain."], ["W", "I know, so it makes sense. But it won't be the same."]] },
        opts: [
          { t: "She understands the reason but is disappointed.", ok: true, why: "it makes sense（もっともだ）と理由は認めています。But の後の it won't be the same（同じようには楽しめない）が本当の気持ちです。" },
          { t: "She is glad because she doesn't like rain.", why: "雨がきらいだとは言っていません。星の下で聞くのを楽しみにしていました。" },
          { t: "She is worried that the concert won't take place.", why: "場所が変わるだけで、中止の話は出ていません。" },
          { t: "She is angry because nobody told her earlier.", why: "Really? は驚きです。知らせが遅いことには、ふれていません。" } ] } },

    { name: "講義のメモ",
      body: [
        "1 人の長い話では、全部を書き取らず、**話の骨組みだけをメモします**。共通テストの講義は、ワークシートの空欄をうめる形です。空欄は、話の順に並びます。",
        "聞く前に、空欄の前後を読み、入る語の種類（物、向き、増える・減る）を決めます。選択肢に bigger と smaller のような反対の組があれば、向きを聞く所です。",
        "話の向きを知らせる語があります。**First, Second**（並べる）、**for example**（例。前の文が大事）、**However / But**（向きが変わる）、**That's why / So**（結果）です。",
        "メモは記号で短く書きます。増える ↑、減る ↓、だから →、反対 ⇔ のように、自分の決まりを作ります。",
        "講義の語が、選択肢では言いかえられることもあります。The light gets weak. と聞いて、空欄に darker を入れる、という形です。1 つ聞き落としたら、そこで止まらず、次の空欄へ進みます。" ],
      ex: { q: "ジャムの話を聞き、メモの空欄に入る語を考えなさい。\nFresh fruit: goes bad quickly\nJam: keeps for a long time\nSugar holds the (ア) → mold cannot grow\nLess sugar → put it in the (イ)",
        fig: { koe: [["", "Fresh strawberries go bad in a few days, but strawberry jam keeps for months. Why? Heating the fruit helps, because it kills mold, the tiny living things that make food go bad. But new mold can fall into the jar when you open it. What protects the jam then is sugar. Sugar holds on to the water in the fruit, so mold cannot use it. That's why jam with less sugar should be put in the refrigerator after you open it."]] },
        steps: [
          ["(ア) は holds the の後ろ → 物の名前", "Sugar を主語にした文を待ちます。"],
          ["Sugar holds on to the water in the fruit", "だから、mold（カビ）は水を使えません。(ア) は water です。"],
          ["(イ) は in the の後ろ → 場所", "Less sugar の話を待ちます。"],
          ["That's why jam with less sugar should be put in the refrigerator", "That's why は結果の合図です。(イ) は refrigerator です。"] ],
        a: "(ア) water　(イ) refrigerator" },
      check: { type: "digits", q: "海辺の風の話を聞き、メモの空欄に入る語を選びなさい。\nDay: the land gets [ア] than the sea → the wind blows from the [イ]\nNight: the wind blows from the [ウ]", ans: { "ア": 1, "イ": 1, "ウ": 0 }, to: 7,
        fig: { koe: [["", "Near the coast, the wind often changes direction twice a day. During the day, the sun heats the land faster than the water. Warm air over the land goes up, and cooler air from the sea moves in to take its place. So on a sunny afternoon, you feel a cool wind from the water. At night, the opposite happens. The land cools down faster than the sea, so the wind turns around."]] },
        sets: [ { for: ["ア"], opts: ["cooler", "warmer", "wetter"] }, { for: ["イ", "ウ"], rep: true, opts: ["land", "sea"] } ],
        traps: [["ア", 0, "陸が先に冷えるのは夜です。昼は the sun heats the land faster than the water と言っています。"], ["ア", 2, "しめり気の話は出ていません。"], ["イ", 0, "昼は、海の冷たい空気が陸へ入ってきます。"], ["ウ", 1, "At night, the opposite happens. なので、昼と逆の向きです。"]],
        after: "昼は、陸が速く温まり（warmer）、海（sea）から風が来ます。夜は the opposite（反対のこと）が起こるので、風は陸（land）から吹きます。" } },

    { name: "何人かの意見を分ける",
      body: [
        "3 人の話し合いでは、だれがどちらの立場かを問われます。聞く前に紙に 3 人の名前を書き、賛成は ○、反対は ×、まだ分からないなら ？ を付けます。",
        "短い会話を聞いてください。声は女性 2 人と男性 1 人です。だれの発話かは、声のほかに、呼びかける名前からも分かります。Then I'm in, Wendy.（私も加わる）と言うのは、Wendy でない人です。",
        { koe: IKEN.map(l => [l[0], l[1]]) },
        "**たずねただけの人は数えません。** Isn't it too cold? は、心配を口にした質問です。立場は、後の発話で決まります。",
        "**考えを変える人がいます。** then、in that case、you're right の後で、印を書き直します。",
        "**fine や I see your point は、賛成とは限りません。** 相手の言うことを認めてから、but で自分の考えを言う形です。but の後ろを聞いて決めます。" ],
      fig: "kikuIken",
      ex: { q: "Mark、Wendy、Whitney の 3 人が、祭りへの行き方を話している。夜行バス（night bus）で行くのは、だれか。",
        fig: { koe: [["Mark", "The night bus to the festival is cheap. Let's take it."], ["Wendy", "I can't sleep on buses, Mark. I'd rather pay more and take the train."], ["Whitney", "Me too, Wendy. How much is the train?"], ["Mark", "About three times as much, Whitney."], ["Whitney", "Three times? Then I'm coming with you, Mark."], ["Wendy", "Well, I'm not changing my mind. See you both there."]] },
        steps: [
          ["Mark ○　Let's take it.", "はじめに案を出した人です。"],
          ["Wendy ×　I'd rather pay more and take the train.", "would rather 〜 は「むしろ〜したい」です。"],
          ["Whitney × → ○　Then I'm coming with you, Mark.", "はじめは Wendy と同じでしたが、値段を聞いて変わりました。"],
          ["Wendy は × のまま　I'm not changing my mind.", "「考えは変えない」と言っています。"] ],
        a: "Mark と Whitney" },
      check: { type: "choice", q: "3 人が、図書館で音楽を流すことについて話している。会話の終わりで、音楽を流すことに賛成しているのはだれですか。", to: 8,
        fig: { koe: [["Whitney", "Our library may start playing quiet music. What do you think, Mark?"], ["Mark", "I don't like it. I go there because it's silent."], ["Wendy", "I'd enjoy it, Mark. Silence makes me sleepy. How about you, Whitney?"], ["Whitney", "I was against it at first. But they'll play it only on the first floor, and people can still read upstairs in silence. That's fair to everyone."], ["Mark", "I see your point, but I still don't want it."]] },
        opts: [
          { t: "Wendy と Whitney", ok: true, why: "Wendy は I'd enjoy it. と賛成です。Whitney は「はじめは反対だった」の後の But から、賛成に変わっています。" },
          { t: "Wendy だけ", why: "Whitney の against は、at first（はじめは）の話です。1 階だけならみなに公平だ、と考えを変えました。" },
          { t: "Mark と Wendy", why: "Mark の I see your point は、相手の言い分を認めただけです。but の後で、まだ反対だと言っています。" },
          { t: "3 人とも", why: "Mark は最後まで反対です。" } ] } } ],

  points: [
    ["**聞く前に決める**\n選択肢の違う所、だれのことか、いつのことか", "音声が流れる前の時間に使う。聞こえた語が入っているだけの選択肢は選ばない。"],
    ["**強い語 → 弱い語**\n名詞、動詞、数、否定をつなぎ、a や the、前置詞、助動詞は文法で補う", "弱い語が聞こえなかったとき。文の終わりや、比べて目立たせるときは、弱い語も強く読まれる。"],
    ["**つながる、消える**\n子音＋母音、同じ子音、子音にはさまれた t、弱い him や her の h", "知らない語に聞こえたとき、切れ目を入れ直す。いつも起こるわけではない。"],
    ["**時刻はさかのぼる**\n始まる → 着く → 出る", "出発の時刻を問われたとき。a quarter to seven は 6:45。計算が 1 つ残っていないかを見る。"],
    ["**案が変わる合図**\nbut、actually、then、how about、in that case", "どうすることに決めたかを問われたとき。最後の案と、それに同意した発話で決める。"],
    ["**正解は言いかえ**\n反対の語と否定、まとめる語、行動と結果", "選択肢を選ぶとき。言っていないことは、必ずそうなる場合だけ選ぶ。"],
    ["**○、×、？ を書き直す**\n質問しただけの人は ？、考えが変わったら書きかえる", "3 人の話し合い。fine や I see your point の後ろに but がないかを聞く。"] ],

  basic: [
    { type: "choice", q: "選択肢を先に読んでから聞きなさい。\nWhat did the woman do on Sunday?", to: 0,
      fig: { koe: [["M", "How was your Sunday? I went fishing with my uncle."], ["W", "That sounds fun. I was going to visit my grandmother, but she came to our house instead."], ["M", "Oh, what did you do together?"], ["W", "We cooked lunch and looked at old photos."]] },
      opts: [
        { t: "She cooked at home with her grandmother.", ok: true, why: "祖母が女性の家に来て、いっしょに昼食を作りました。" },
        { t: "She went fishing with her uncle.", why: "つりに行ったのは男性です。問いの主語は the woman です。" },
        { t: "She visited her grandmother's house.", why: "行くつもりだった（was going to visit）だけです。but の後で、祖母のほうが来たと言っています。" },
        { t: "She took photos of her family.", why: "写真は見た（looked at）のです。撮ったとは言っていません。" } ] },
    { type: "word", q: "聞いて、空欄に入る 2 語を書きなさい。\nWe're looking (　　　　) new place to live.", ans: ["for a"], to: 1,
      fig: { koe: [["", "We're looking for a new place to live."]] },
      traps: [["for", "2 語です。place は数えられる名詞の単数形なので、new の前に a が要ります。"], ["for the", "はじめて話に出る「新しい住まい」で、どれとも決まっていないので a です。"], ["at a", "look at は「見る」です。「さがす」は look for です。"], ["a", "2 語です。look a new place とは言えません。「さがす」は look for です。"]],
      after: "for も a も弱く短く読まれます。聞こえにくくても、look for（さがす）と、単数の place の前の a から、文法で補えます。" },
    { type: "choice", q: "音声の My friend's の 's は [ア]、she's の 's は [イ] を縮めた形である。[ア] と [イ] に入る語の組はどれですか。", cols: ["ア", "イ"], to: 1,
      fig: { koe: [["M", "Is anyone sitting here?"], ["W", "Yes. My friend's using that chair, but she's gone to get some coffee."]] },
      opts: [ { t: ["is", "has"], ok: true, why: "My friend's の後ろは using なので、is using（使っている）。she's の後ろは過去分詞 gone で、has gone（行ってしまって、今ここにいない）です。" }, { t: ["is", "is"] }, { t: ["has", "has"] }, { t: ["has", "is"] } ],
      traps: [["ア", "has", "後ろが ing 形の using です。has を使うなら、has used や has been using になります。"], ["イ", "is", "gone は go の過去分詞です。「コーヒーを取りに行って、今いない」という完了の文なので、has です。"]] },
    { type: "choice", q: "続けて読んだとき、前の語の終わりの子音と、次の語の初めの母音がつながる所が**ない**のはどれですか。", to: 2, opts: [
      { t: "hot tea", ok: true, why: "hot の t の後ろも t です。母音とつながるのでなく、同じ子音が 1 つに続きます。" },
      { t: "turn off", why: "turn の n と、off の o がつながります。" },
      { t: "an hour", why: "hour の h は読まないので、母音で始まる語です。an の n とつながります。" },
      { t: "pick it", why: "pick の k と、it の i がつながります。" } ] },
    { type: "num", q: "図書館が閉まるまで、あと何分ですか。", ans: 45, tol: 0, unit: "分", to: 3,
      fig: { koe: [["W", "The library closes at eight, doesn't it?"], ["M", "That's on weekdays. It's Saturday today, so it closes two hours earlier."], ["W", "Oh, and it's already a quarter past five."], ["M", "Don't worry. We only need to return these books."]] },
      traps: [[165, "8 時は平日の時刻です。土曜は 2 時間早い 6 時に閉まります。"], [15, "a quarter past five は 5:15 で、5 時を 15 分過ぎた時刻です。6 時まで何分かを出します。"], [75, "a quarter past five を 4:45 と取っていませんか。past は「過ぎた」なので 5:15 です。"]],
      after: "土曜は 8 時の 2 時間前、6:00 に閉まります。今は 5:15 なので、あと 45 分です。" },
    { type: "choice", q: "What day of the week is it today?", to: 3,
      fig: { koe: [["M", "The math test is on Thursday, isn't it?"], ["W", "It was. Mr. Hill moved it to the next day."], ["M", "Really? So it's the day after tomorrow."], ["W", "That's right. You have some more time to study."]] },
      opts: [
        { t: "Wednesday", ok: true, why: "試験は木曜の次の日、金曜になりました。それがあさってなので、きょうは水曜です。" },
        { t: "Tuesday", why: "木曜の 2 日前です。試験は It was.（そうだった）の後で、次の日に変わっています。" },
        { t: "Thursday", why: "木曜は、変わる前の試験の日です。" },
        { t: "Friday", why: "金曜は試験の日です。問いは、きょうの曜日です。" } ] },
    { type: "choice", q: "話の内容に合う文を 1 つ選びなさい。", to: 4,
      fig: { koe: [["", "There's hardly any paper left in the printer. Could you bring some from the office?"]] },
      opts: [
        { t: "The printer needs more paper.", ok: true, why: "hardly any は「ほとんどない」です。紙が足りないので、持ってきてほしいと頼んでいます。" },
        { t: "The printer has plenty of paper.", why: "hardly を聞き落とすと、逆の意味になります。" },
        { t: "The paper in the printer is too hard.", why: "hardly は「ほとんど〜ない」です。hard（かたい）とは別の語です。" },
        { t: "The printer should be taken to the office.", why: "事務室から持ってくるのは紙です。" } ] },
    { type: "choice", q: "What will they give their teacher?", to: 4,
      fig: { koe: [["W", "What should we give Ms. Hall? Flowers?"], ["M", "She's moving to another city tomorrow. They'd be hard to carry."], ["W", "Good point. A book, then?"], ["M", "We don't know which books she has. How about a card with everyone's photo in it?"], ["W", "I'll get my camera."]] },
      opts: [
        { t: "A card", ok: true, why: "How about の後の案です。I'll get my camera. は、カードに入れる写真を撮るという行動で、賛成を表しています。" },
        { t: "Flowers", why: "1 つ目の案です。引っ越しで持ち運びにくい、と断られました。" },
        { t: "A book", why: "2 つ目の案です。先生がどの本を持っているか分からない、と断られました。" },
        { t: "A camera", why: "カメラは、写真を撮るために取りに行く物です。" } ] },
    { type: "choice", q: "話の内容に合う文を 1 つ選びなさい。", to: 5,
      fig: { koe: [["", "I've lived next door to the Wilsons for ten years, but I've never been inside their house."]] },
      opts: [
        { t: "The speaker hasn't visited the neighbors' home.", ok: true, why: "next door（となり）を neighbors、never been inside を hasn't visited と言いかえています。" },
        { t: "The speaker used to live with the Wilsons.", why: "となりに住んでいるのです。いっしょに住んだとは言っていません。" },
        { t: "The Wilsons have never been to the speaker's house.", why: "入ったことがないのは話している人のほうです。ウィルソン家の人のことは言っていません。" },
        { t: "The Wilsons moved in next door last year.", why: "10 年間、となりどうしです。" } ] },
    { type: "order", q: "プロジェクターの使い方の説明を聞き、することを順に並べなさい。", to: 6,
      fig: { koe: [["", "Before you turn on the projector, close the curtains. When the light comes on, connect your computer. Oh, and take off the lens cap before you do anything else. We often forget that."]] },
      items: ["レンズのふたを外す", "カーテンを閉める", "プロジェクターの電源を入れる", "コンピューターをつなぐ"],
      why: "ふたのことは終わりに言いますが、before you do anything else（ほかの何よりも前に）なので 1 番目です。カーテンは電源を入れる前、コンピューターは明かりがついた後です。" },
    { type: "digits", q: "パンの話を聞き、メモの空欄に入る語を選びなさい。（dough パン生地）\nYeast (tiny living things) eats [ア] → makes [イ] → the dough gets bigger\nCold kitchen → it takes [ウ] time", ans: { "ア": 2, "イ": 0, "ウ": 1 }, to: 7,
      fig: { koe: [["", "Bread is full of small holes. Where do they come from? The answer is yeast, tiny living things in the dough. Yeast eats sugar and gives off a gas. The gas can't get out easily, so it pushes the dough up from inside. This works well in a warm room. In a cold kitchen, however, yeast works slowly, and you have to wait longer. When the dough is baked, the holes stay in the bread."]] },
      sets: [ { for: ["ア", "イ"], opts: ["gas", "salt", "sugar", "water"] }, { for: ["ウ"], opts: ["less", "more"] } ],
      traps: [["ア", 0, "ガスは、イーストが出すほうです。Yeast eats sugar and gives off a gas. と言っています。"], ["ア", 1, "塩の話は出ていません。"], ["ア", 3, "水の話は出ていません。"], ["イ", 2, "砂糖は、イーストが食べるほうです。"], ["イ", 1, "塩の話は出ていません。"], ["イ", 3, "水の話は出ていません。"], ["ウ", 0, "however の後です。寒いとゆっくり働くので、待つ時間は長くなります。"]],
      after: "イーストは砂糖（sugar）を食べ、ガス（gas）を出します。寒い台所では you have to wait longer なので、時間が多く（more）かかります。" },
    { type: "num", q: "Mark、Wendy、Whitney の 3 人が話している。あしたの朝、川ぞいを走るのは何人になりますか。", ans: 1, tol: 0, unit: "人", to: 8,
      fig: { koe: [["Mark", "I'm going to run by the river at six tomorrow morning. Who's coming?"], ["Wendy", "At six? In this cold?"], ["Whitney", "I'll come, Mark. I need the exercise."], ["Wendy", "Don't you have swimming practice tomorrow morning, Whitney?"], ["Whitney", "Oh, you're right. I can't miss that. Sorry, Mark."], ["Mark", "That's all right. How about you, Wendy? You can use my warm jacket."], ["Wendy", "Thanks, but I'll be warmer in bed. Tell me about it at lunch."]] },
      traps: [[2, "Whitney は I'll come. と言いましたが、水泳の練習を思い出して取り消しました。Wendy の Thanks, but の後は断りです。"], [3, "Whitney は途中で取り消し、Wendy は but の後で断っています。"], [0, "はじめに案を出した Mark は、走るつもりのままです。"]],
      after: "Whitney は ○ から × に変わり、Wendy は「ベッドのほうが暖かい」と断りました。走るのは Mark だけです。" } ],

  kyote: [
    { id: "mijikai", title: "短い発話と絵", min: 6,
      lead: [
        "実物の第 1 問と第 2 問の形である。音声は 2 回ずつ聞く。1 回目で答えを決め、2 回目は残った違いだけを聞くこと。",
        "問 1〜4 は短い発話、問 5 と問 6 は対話である。対話の後に問い（Q）も読まれる。" ],
      qs: [
        { type: "choice", q: "発話の内容に最も合う文を 1 つ選べ。", to: 4,
          fig: { n: 2, koe: [["W", "I haven't eaten all the cookies. I left two for you."]] },
          opts: [
            { t: "There are still some cookies.", ok: true, why: "haven't eaten all は「全部は食べていない」です。2 枚残してあります。" },
            { t: "The speaker hasn't had any cookies.", why: "not … all は「全部は〜ない」です。1 枚も食べていないという意味にはなりません。" },
            { t: "The speaker wants two more cookies.", soto: 1, why: "2 枚は、聞き手のために残した数です。" },
            { t: "The listener ate two cookies.", soto: 1, why: "聞き手の分は、これから食べる物です。" } ] },
        { type: "choice", q: "発話の内容に最も合う文を 1 つ選べ。", to: 5,
          fig: { n: 2, koe: [["M", "I thought this coat would be too big for me, but it fits perfectly. My brother can't have it back."]] },
          opts: [
            { t: "The speaker is going to keep the coat.", ok: true, why: "「兄（弟）には返せない」は、自分の物にするということです。" },
            { t: "The coat is too large for the speaker.", soto: 1, why: "大きすぎると思った（I thought）のは、着る前です。but の後で、ぴったりだと言っています。" },
            { t: "The speaker's brother will wear the coat.", why: "can't have it back なので、兄（弟）の手には戻りません。" },
            { t: "The speaker has to give the coat back soon.", why: "back は聞こえますが、can't が付いています。返す気はありません。" } ] },
        { type: "choice", q: "発話の内容に合う絵を 1 つ選べ。", to: 4,
          fig: { n: 2, koe: [["W", "All but one of the candles on the cake have gone out."]] },
          opts: [
            { ...cake("4 本のろうそくのうち、左から 3 本目だけに火がついている", [2]), ok: true, why: "all but one は「1 つを除いて全部」、go out は「消える」です。4 本のうち 1 本だけに火が残っています。" },
            { ...cake("4 本のろうそくのうち、左から 2 本目だけ火が消えている", [0, 2, 3]), why: "1 本だけ消えた絵です。消えたのは「1 本を除いた全部」なので、逆です。" },
            { ...cake("4 本のろうそくの全部に火がついている", [0, 1, 2, 3]), soto: 1, why: "have gone out（消えてしまった）と合いません。" },
            { ...cake("4 本のろうそくの、どれにも火がついていない", []), why: "all だけを聞いた答えです。but one（1 本を除いて）が付いています。" } ] },
        { type: "choice", q: "発話の内容に合う絵を 1 つ選べ。", to: 4,
          fig: { n: 2, koe: [["M", "She's moved her hat from the chair to the table, but the ball is still under the chair."]] },
          opts: [
            { ...room("帽子は机の上、ボールはいすの下にある", true, false), ok: true, why: "帽子は、いすから机に移りました。ボールは still（まだ）いすの下です。" },
            { ...room("帽子はいすの上、ボールはいすの下にある", false, false), why: "帽子がいすの上にあったのは、動かす前です。from と to の後ろを聞き分けます。" },
            { ...room("帽子は机の上、ボールも机の下にある", true, true), why: "ボールの場所が違います。but の後で、いすの下だと言っています。" },
            { ...room("帽子はいすの上、ボールは机の下にある", false, true), why: "帽子とボールの両方が違います。" } ] },
        { type: "choice", q: "対話とそれについての問いを聞き、答えとなる絵を 1 つ選べ。ピザは、もとは 8 切れあった。", to: 3,
          fig: { n: 2, koe: [["W", "Is there any of that pizza left?"], ["M", "Half of it was there when I went out this morning."], ["W", "So, four pieces. Dad had one of them for lunch."], ["M", "And I've just eaten another."], ["Q", "Which picture shows the pizza now?"]] },
          opts: [
            { ...pizza("8 切れのうち 2 切れが残っている", 2), ok: true, why: "半分の 4 切れから、父が 1 切れ、男性が 1 切れ食べました。残りは 2 切れです。" },
            { ...pizza("8 切れのうち 3 切れが残っている", 3), why: "父の分だけを引いた数です。男性も 1 切れ食べたばかりです。" },
            { ...pizza("8 切れのうち 4 切れが残っている", 4), why: "朝の数です。その後で 2 切れ減りました。" },
            { ...pizza("8 切れのうち 6 切れが残っている", 6), why: "8 切れから 2 切れを引いた数です。朝には、もう半分になっていました。" } ] },
        { type: "choice", q: "2 人が、キャンプ場の地図を見ながら話している。対話とそれについての問いを聞き、答えを 1 つ選べ。", to: 4,
          fig: [{ n: 2, koe: [["M", "Let's put our tent by the river."], ["W", "It's going to rain. Let's stay away from the water."], ["M", "How about by the road, then, under the trees?"], ["W", "It'll be windy, too. I don't want to sleep under branches."], ["Q", "Where will they probably put their tent?"]] }, chizu],
          opts: [
            { t: "①", why: "川のそばで、木の下です。雨が降るので水から離れよう、と言っています。" },
            { t: "②", why: "男性の 2 つ目の案です。風が強いのに枝の下で寝るのはいやだ、と断られました。" },
            { t: "③", why: "川のそばは、はじめの案です。雨が降るので消えました。" },
            { t: "④", ok: true, why: "川から離れた道のそばで、枝の下でもない所です。" } ] } ] },

    { id: "kaiwa", title: "対話と説明", min: 9,
      lead: [
        "実物の第 3 問、第 4 問、第 6 問 A の形である。音声は 1 回だけ読まれる。先に問いと選択肢を読み、聞くことを決めてから音声を流すこと。",
        "人、店、施設の名前は、すべて架空のものである。" ],
      qs: [
        { type: "choice", q: "What time should the woman take the bus?", to: 3,
          fig: { n: 1, koe: [["M", "Are you coming to my game on Saturday?"], ["W", "Of course. It starts at one, right?"], ["M", "Yes, but get there thirty minutes early, or you won't find a seat."], ["W", "OK. The bus from my house takes forty minutes."], ["M", "It takes an hour on Saturdays."], ["W", "Oh, I'm glad you told me."]] },
          opts: [
            { t: "At 11:30", ok: true, why: "1:00 の 30 分前の 12:30 に着き、バスの 1 時間をさかのぼるので 11:30 です。" },
            { t: "At 11:50", why: "バスを 40 分で計算しています。土曜は 1 時間かかると、男性が直しました。" },
            { t: "At 12:00", why: "30 分早く着くことを忘れ、1:00 から 1 時間を引いた時刻です。" },
            { t: "At 12:30", why: "会場に着く時刻です。問いは、バスに乗る時刻です。" } ] },
        { type: "choice", q: "What is the man worried about?", to: 6,
          fig: { n: 1, koe: [["M", "I lent Karen my camera for her trip."], ["W", "Are you afraid she'll break it?"], ["M", "No, she's careful. But my photos from Italy are still on the memory card."], ["W", "She won't erase them."], ["M", "Not on purpose. But the card is nearly full, and she takes hundreds of pictures."], ["W", "Then call her tonight."]] },
          opts: [
            { t: "He may lose his pictures.", ok: true, why: "カードがほとんどいっぱいなので、カレンが新しく撮るうちに、男性の写真がうっかり消えることを心配しています。" },
            { t: "His camera may get broken.", why: "女性がたずねたことです。男性は No と答え、カレンはていねいに扱う人だと言っています。" },
            { t: "Karen may forget to call him.", soto: 1, why: "電話するのは男性のほうで、それも女性の助言です。" },
            { t: "Karen may miss her trip to Italy.", soto: 1, why: "イタリアは、男性の写真の場所です。カレンの行き先は言っていません。" } ] },
        { type: "digits", q: "夏の手作り教室の説明を聞き、作品を持ち帰れる日の表を完成させよ。\nCandles: [ア]\nPaper: [イ]\nPottery: [ウ]\nColored bags: [エ]", ans: { "ア": 0, "イ": 1, "ウ": 4, "エ": 2 }, to: 4,
          fig: { n: 1, koe: [["W", "Welcome to our summer craft classes. Candles get hard quickly, so you can carry yours home right after class. Handmade paper has to dry overnight. Please come back for it in the morning. Pottery takes the longest. The cups dry for a week, and then they need one more week in our workshop. The bags you color are usually ready at the same time as the paper. But this week our dryer is broken, so please give us three days for the bags."]] },
          sets: [ { for: ["ア", "イ", "ウ", "エ"], rep: true, opts: ["the same day", "the next day", "three days later", "one week later", "two weeks later", "one month later"] } ],
          traps: [["ア", 1, "次の日まで待つのは紙です。ろうそくは right after class（授業のすぐ後）です。"], ["イ", 0, "紙は一晩かわかすので、その日には持ち帰れません。"], ["ウ", 3, "1 週間はかわかす時間です。その後に、もう 1 週間かかります。"], ["エ", 1, "ふだんは紙と同じですが、But this week の後で 3 日に変わりました。"]],
          after: "ろうそくは授業の直後、紙は一晩かわかして次の朝、焼き物は 1 週間と 1 週間で 2 週間後です。色を付けるかばんは、最後の But の後で「3 日」に変わっています。" },
        { type: "choice", q: "クラブで、30 人の会を開く場所をさがしている。4 つの施設の説明を順に聞き、3 つの条件をすべて満たすものを選べ。\n条件 A：30 人が入れる。\n条件 B：食べ物を持ちこめる。\n条件 C：日曜日に使える。", to: 7,
          fig: { n: 1, koe: [["W1", "Green Park House has a big room for sixty people. It's bright, and you can see the garden from every seat. You're welcome to bring your own lunch and eat it there. We're open from Monday to Saturday, and on Sundays we close for cleaning."],
            ["M1", "The Old Station Cafe is open every day of the week. We have tables for forty, and groups can use the whole place after three. Our sandwiches and cakes are famous in this town, so we ask guests to enjoy them and not to bring food from outside."],
            ["W2", "Riverside Hall is quiet on weekends, and you can use it on either day. We have fifty chairs and a long table. There's also a small kitchen, so you can heat up the dishes you've made at home. Please take your garbage with you."],
            ["M2", "Hill Street Gallery opens its back room to groups only on Sundays. Food and drinks are fine if you clean the tables after you finish. The room has a nice old piano. It isn't large, so please keep your group under twenty."]] },
          opts: [
            { t: "Riverside Hall", ok: true, why: "いすが 50、家で作った料理を温められる、週末のどちらの日も使える。3 つとも合います。" },
            { t: "Green Park House", why: "60 人が入り、昼食も持ちこめますが、日曜は掃除のため休みです。" },
            { t: "Hill Street Gallery", why: "日曜に使え、食べ物もよいのですが、20 人未満に限っています。" },
            { t: "The Old Station Cafe", why: "毎日開いていて 40 人が入れますが、外からの食べ物を断っています。" } ] },
        { type: "choice", q: "Mark と Wendy の対話を聞き、この問と次の問に答えよ。\nWhat does Mark say about repairing things?", to: 5,
          fig: { n: 1, koe: [["Wendy", "Mark, a leg has come off this kitchen chair again. It's time to buy a new one."], ["Mark", "Really? Dad made it himself. I'd rather repair it."], ["Wendy", "I love it too, but we've already fixed it twice. And a repair shop would charge more than a new chair costs."], ["Mark", "Money isn't the point, Wendy. When you repair something yourself, you learn how it's made, and you look after it better."], ["Wendy", "Maybe. But I don't want a guest to fall on the floor. It has to be safe."], ["Mark", "Fair enough. There's a free class at the community center on Saturday. You bring something broken, and a carpenter helps you fix it."], ["Wendy", "Would he check that it's strong enough to sit on?"], ["Mark", "I'm sure he would. If he says no, we'll use it as a stand for plants and buy another."], ["Wendy", "I can live with that. What time does it start?"], ["Mark", "At ten. I'll look for Dad's tools."]] },
          opts: [
            { t: "It makes people take better care of things.", ok: true, why: "you look after it better（前より大切に扱う）を、take better care と言いかえています。" },
            { t: "It costs less than buying new things.", why: "お金のことを言ったのは Wendy で、店に頼むと直すほうが高いという話です。Mark は「お金の問題ではない」と答えています。" },
            { t: "It should be done only at repair shops.", why: "Mark は yourself（自分で）直すことをすすめています。" },
            { t: "It is dangerous when a guest is visiting.", why: "客が落ちる心配をしたのは Wendy です。直す作業が危ないという話でもありません。" } ] },
        { type: "choice", q: "前の問と同じ対話について答えよ。\nWhat did Mark and Wendy decide to do on Saturday?", to: 4,
          opts: [
            { t: "Take the chair to a class", ok: true, why: "Wendy が I can live with that.（それならいい）と言い、始まる時刻をたずねています。土曜の教室へ持っていくことに決まりました。" },
            { t: "Go out and buy a new chair", why: "Wendy のはじめの案です。買うのは、大工に「だめだ」と言われた場合だけです。" },
            { t: "Leave the chair at a repair shop", why: "修理の店は高い、と Wendy が言っただけです。" },
            { t: "Turn the chair into a plant stand", why: "座れるほど強くないと言われた場合の話です。if の付いた案は、まだ決まったことではありません。" } ] } ] },

    { id: "kougi", title: "街灯の講義とレジの話", min: 10,
      lead: [
        "実物の第 5 問と第 6 問 B の形である。音声は 1 回だけ読まれる。問 1〜4 は講義、問 5 と問 6 は 3 人の会話についての問である。",
        "人名、町の名、グラフの数は、この問題のために作ったものである。",
        "**講義**　大学で、街灯についての講義を聞く。先に問 1 と問 2 のワークシートを読むこと。",
        { n: 1, koe: [["", "What makes good street lights? For a long time, many people had a simple answer: the more light, the better. Today, some towns are asking a different question. Where, and when, do people really need light? Let's begin with the problem. Imagine an old lamp shaped like a glass ball. Some of its light reaches the sidewalk, but much of it goes sideways or up into the sky. That light helps nobody. It wastes electricity, and it hides the stars. Light that shines straight into your eyes can even make it harder to see a step or a person in the shadows. Insects have trouble, too. Moths, for example, visit flowers at night. When they come near a bright lamp, many of them fly around it again and again until they are tired. The flowers lose their visitors. So, what can a town do? There are three steps. The first is direction. A cover over the lamp stops light from going up, so more of it falls on the street. The second is color. White light with a lot of blue in it attracts more insects and makes the night sky brighter. For this reason, some towns choose a warmer color, like the light of a candle. The third is timing. When a street is empty, sensors can turn the lamps down. When somebody comes near, the lamps become bright again. Notice that none of these steps means giving up light. Someone walking home can still see the road, perhaps better than before. The goal is not a dark town. It is a town where light does its job and then takes a rest."]] } ],
      qs: [
        { type: "choice", q: "ワークシートの空欄に入るものを選べ。\nOld idea: More light is always better.\nNew idea: Towns should (　　　　).", to: 7, opts: [
          { t: "give light only where and when people need it", ok: true, why: "Where, and when, do people really need light? という新しい問いへの答えです。3 つの工夫も、要る所と要る時に光を使うためのものです。" },
          { t: "turn off their street lights to bring back the stars", why: "光が星をかくすとは言っていますが、none of these steps means giving up light（どの工夫も、光をやめることではない）と言っています。" },
          { t: "keep every lamp equally bright until the morning", why: "3 つ目の工夫と逆です。通りにだれもいないときは、灯りを弱くします。" },
          { t: "use street lights to help moths find flowers", why: "ガは灯りの周りを飛び続けて、花に行かなくなります。灯りは、花をさがす助けになっていません。" } ] },
        { type: "digits", q: "ワークシートの空欄に入る語を選べ。\nThree steps for better street lights\nDirection: send the light [ア]\nColor: change it from [イ] to [ウ]\nTiming: make the lamps [エ] when nobody is there", ans: { "ア": 2, "イ": 0, "ウ": 5, "エ": 4 }, to: 7,
          sets: [ { for: ["ア", "イ", "ウ", "エ"], opts: ["bluish", "brighter", "downward", "upward", "weaker", "yellowish"] } ],
          traps: [["ア", 3, "上へ行く光は、むだになる光です。おおい（cover）は、それを止めるための物です。"], ["イ", 5, "黄色みの光（ろうそくのような色）は、変えた後の色です。"], ["ウ", 0, "青みの多い光は、変える前の色です。虫を多く引きつけます。"], ["エ", 1, "明るく戻すのは、だれかが近づいたときです。だれもいないときは turn the lamps down です。"]],
          after: "おおいで光を下へ（downward）向け、青みの光（bluish）を、ろうそくのような黄色みの光（yellowish）に変えます。通りにだれもいないときは、turn down するので弱く（weaker）します。" },
        { type: "choice", q: "講義の後の、2 人の学生の発言を順に聞け。はじめの男性を A、次の女性を B とする。講義の内容に合うのはどの発言か。", to: 5,
          fig: { n: 1, koe: [["M", "I always thought a brighter lamp made it easier to see. But light that comes straight into your eyes can hide things in dark places."], ["W", "I feel sorry for the moths. The street lights make them stop flying, so they stay on the same flower until the morning."]] },
          opts: [
            { t: "A の発言だけ", ok: true, why: "A は、目に直接入る光で、暗い所の段や人が見えにくくなるという話と合います。B は逆で、moth（ガ）は灯りの周りを飛び続け、花には行かなくなります。" },
            { t: "B の発言だけ", why: "moth は飛ぶのをやめず、疲れるまで灯りの周りを飛び続けます。花は、来る虫を失います。" },
            { t: "A と B の両方の発言", why: "B が合いません。again and again（何度も何度も）飛ぶ、と言っていました。" },
            { t: "どちらの発言も合わない", why: "A は合っています。まぶしい光は、影の中の物を見えにくくします。" } ] },
        { type: "choice", q: "2 人の学生の会話を、グラフを見ながら聞け。グラフと講義から言えることを 1 つ選べ。", to: 7,
          fig: [{ n: 1, koe: [["M", "Look at this graph. Only a few people chose the stars or the insects."], ["W", "I'm not surprised. Most of them just want to see the road when they walk home."], ["M", "Then I'm afraid they won't like the new lamps."], ["W", "Why not? Think about what a cover does to the light."], ["M", "Oh, I see. The professor talked about that."]] }, lamps],
          opts: [
            { t: "New lamps can give most people in the graph what they want and help insects, too.", ok: true, why: "いちばん多い願いは「道が見えること」です。講義では、おおいを付けると光が通りに多く落ち、道は前よりよく見えるかもしれないと言っていました。青みを減らした色は、虫も集めにくくなります。" },
            { t: "Most people want to see the road, so towns need lamps that shine in every direction.", why: "前半はグラフと合いますが、後半が講義と逆です。横や上へ行く光は、だれの役にも立ちません。" },
            { t: "Helping insects matters to more people than saving electricity, so the color should change.", soto: 1, why: "グラフの読み取りが逆です。虫は 7%、電気の節約は 24% です。" },
            { t: "More people have wanted to see the stars since their town put covers on its lamps.", soto: 1, why: "このグラフは 1 回の調査で、前と後の比べはありません。" } ] },
        { type: "choice", q: "スーパーでの Mark、Wendy、Whitney の会話を聞き、この問と次の問に答えよ。会話の終わりで、機械のレジ（self-checkout machine）で払うことにしているのは、だれか。", to: 8,
          fig: { n: 1, koe: [["Mark", "Look at that long line. Let's use the self-checkout machines, Wendy."], ["Wendy", "I don't like them, Mark. I always press the wrong button, and then someone has to come and help me."], ["Whitney", "I'm with Wendy. Besides, I like talking with the staff. For some older people, that may be their only conversation of the day."], ["Mark", "That's a nice point, Whitney. But each of us has only four or five things. I heard that the machines are quicker when you don't buy much. With a full basket, the staff are faster."], ["Wendy", "Really? So it depends on how much you buy?"], ["Mark", "Right. After about fifteen items, the line with a person wins."], ["Wendy", "Our bus leaves at four. All right, I'll try a machine if you stand next to me."], ["Mark", "No problem. How about you, Whitney?"], ["Whitney", "You two go ahead. I'm taking a later bus, and I want to ask Mr. Ross at the register about his new baby."], ["Mark", "OK. See you tomorrow, then."]] },
          opts: [
            { t: "Mark と Wendy", ok: true, why: "Wendy は、はじめは反対でしたが、バスの時刻を考え、となりにいてくれるならと言って変わりました。Mark は No problem. と答えたので、条件も満たされます。" },
            { t: "Mark だけ", why: "Wendy のはじめの意見で止まっています。All right, の後で変わりました。" },
            { t: "Mark と Whitney", why: "Whitney は、店員と話したいので You two go ahead.（2 人はお先に）と言っています。" },
            { t: "3 人とも", why: "Whitney は、遅いバスに乗るので急いでいません。店員のいるレジに並びます。" } ] },
        { type: "choice", q: "前の問と同じ会話について答えよ。Mark の意見の根拠になる図を 1 つ選べ。", to: 8,
          opts: [
            { ...kaikei, ok: true, why: "Mark は「品物が少なければ機械が速く、15 個ほどをこえると店員のほうが速い」と言っています。15 で上下が入れかわる図です。" },
            { ...bars("棒グラフ。年齢ごとの、機械を使う人の割合。20 代、40 代、60 代の順に低くなる", "Users (%)", [["20s", 66], ["40s", 48], ["60s", 26]], "age"), why: "年配の人のことを言ったのは Whitney で、それも会話の話です。Mark は、使う人の割合を言っていません。" },
            { ...bars("棒グラフ。店にある機械の数。2015 年より 2025 年が多い", "Machines", [["2015", 20], ["2025", 64]], "year"), soto: 1, why: "機械の数が増えたという話は、だれもしていません。" },
            { ...bars("棒グラフ。レジで話す分の数。店員のほうが、機械よりずっと長い", "Minutes of talk", [["staff", 62], ["machine", 8]], "checkout"), why: "店員と話すのが好きだと言ったのは Whitney です。" } ] } ] } ],

  miss: [
    ["聞こえた単語が入っている選択肢を選ぶ", "誤りの選択肢にも、聞こえた語が入っています。その語について何と言ったかを、短い日本語で言ってから選びます。", 5],
    ["弱い語が聞こえず、そこで止まる", "強い語を先につなぎます。a、of、has などは、後ろの語の形から文法で補います。", 1],
    ["つながった音を、知らない語だと思う", "前の語の終わりの子音を戻し、him や her の h を足して、切れ目を入れ直します。", 2],
    ["着く時刻や、途中の数で答える", "数の横に、何の数かを書きます。始まる、着く、出る、の順にさかのぼります。", 3],
    ["はじめに出た案を答えにする", "but、actually、how about の後ろの案と、それに同意した発話で決めます。", 4],
    ["hardly や almost を聞き落とす", "hardly は「ほとんど〜ない」、almost missed は「間に合った」です。小さな語が、意味を逆にします。", 4],
    ["最後に聞こえた行動を、最後にすることだと思う", "before that や first があれば、順番を入れかえます。", 6],
    ["質問した人や、fine と言った人を賛成に数える", "質問だけなら ？ にします。fine や I see your point の後ろに but がないかを聞きます。", 8] ]
});
}
