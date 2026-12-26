/* 確率（場合の数）・空間図形（p101, s101） */
{
  const { make, seg, poly, dot, txt, cam, orbit, TAU } = FIGS.kit;
  const num = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d || 0).toFixed(d).replace("-", "−");
  /* 図の下の 1 行。| で区切った所だけで折り返す */
  const nb = s => s.split("|").map(t => t.replace(/ /g, "\u00a0").replace(/([ぁ-ん一-龥])(?=[ぁ-ん一-龥])/g, "$1\u2060")).join("\u200b");
  /* 模範答案が画面に出るまでは、答えを見せない */
  const shown = () => !!document.querySelector(".model"), answer = label => ({ type: "button", label, act: st => { const ok = shown(); st.msg = !ok; st.ans = ok && !st.ans; } });

  /* 点の名前の置き場所。外向きを基本に、ほかの点、線、円、名前と重ならず、枠からはみ出さない向きを選ぶ
     L: [{ p, t, o（外向き） }], D: 点, S: [端, 端, 重み], C: [中心, 半径], box: [左, 上, 右, 下] */
  const place = (L, D, S, C, box) => {
    const N = 24, wide = t => 8.5 * [...t.replace("^", "")].reduce((n, k) => n + (k === "＝" ? 2 : 1), 0) + 2, at = (l, i) => { const a = Math.atan2(l.o[1], l.o[0]) + i * TAU / N, u = Math.cos(a), v = Math.sin(a), hw = wide(l.t) / 2, t = Math.min((hw + 8) / Math.max(Math.abs(u), 1e-6), 17 / Math.max(Math.abs(v), 1e-6)); return { x: l.p[0] + u * t, y: l.p[1] + v * t, hw, hh: 9 }; };
    const cost = (l, i) => { const q = at(l, i), inn = (p, m) => Math.abs(p[0] - q.x) < q.hw + m && Math.abs(p[1] - q.y) < q.hh + m; let k = 8 * (1 - Math.cos(i * TAU / N));
      if (q.x - q.hw < box[0] + 2 || q.x + q.hw > box[2] - 2 || q.y - q.hh < box[1] + 2 || q.y + q.hh > box[3] - 2) k += 2000;
      for (const m of L) if (m !== l && m.q && Math.abs(m.q.x - q.x) < m.q.hw + q.hw + 2 && Math.abs(m.q.y - q.y) < m.q.hh + q.hh) k += 1000;
      for (const p of D) if (inn(p, 5)) k += 300;
      for (const [a, b, g] of S) for (let n = 0; n <= 40; n++) if (inn([a[0] + (b[0] - a[0]) * n / 40, a[1] + (b[1] - a[1]) * n / 40], 0)) { k += g; break; }
      for (const [c, r] of C) { const e = [-1, 1].flatMap(a => [-1, 1].map(b => Math.hypot(q.x + a * q.hw - c[0], q.y + b * q.hh - c[1]) < r)); if (e.some(v => v !== e[0])) k += 12; }
      return k; };
    for (let n = 0; n < 3; n++) for (const l of L) { let b = 0, m = Infinity; for (let i = 0; i < N; i++) { const k = cost(l, i); if (k < m - 1e-9) { m = k; b = i; } } l.q = at(l, b); }
    return L;
  };

  /* p101: 札の並びと、となりどうしを見くらべる操作。札はドラッグで動かせる */
  FIGS.p101 = host => {
    const geo = (w, n) => { const W = Math.min(w, 520), g = W / n, x0 = (w - W) / 2; return { g, X: i => x0 + (i + .5) * g, at: x => Math.max(0, Math.min(n - 1, Math.floor((x - x0) / g))) }; };
    const Y0 = 176, one = st => { const { a, i } = st; if (a[i] > a[i + 1]) [a[i], a[i + 1]] = [a[i + 1], a[i]]; st.i++; if (st.i === a.length - 1) { st.i = 0; st.t++; } };
    const start = (st, a) => { st.a = a; st.i = st.t = 0; st.hold = -1; }, big = (a, j) => a.slice(0, j).filter(v => v > a[j]).length;
    const mix = n => { const a = Array.from({ length: n }, (_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    return make(host, { id: "p101", label: "番号の書かれた札の列。となりどうしを左から順に見くらべ、左の番号が大きければ入れかえる。札はつかんで動かせる", h: 236, state: { n: 5, a: [3, 5, 1, 4, 2], i: 0, t: 0, hold: -1, ans: 0, msg: 0 },
      drag(st, e) { const j = geo(e.w, st.a.length).at(e.x); if (e.start) { st.hold = j; return; } if (st.hold < 0 || j === st.hold) return; const a = st.a.slice(), [v] = a.splice(st.hold, 1); a.splice(j, 0, v); start(st, a); st.hold = j; },
      controls: [{ id: "n", label: "札の枚数 n", min: 3, max: 8, step: 1, on: st => start(st, mix(st.n)) }, { type: "button", label: "1 か所だけ見くらべる", act: one }, { type: "button", label: "操作を 1 回行う", act: st => { do one(st); while (st.i); } },
        { type: "button", label: "無作為に並べる", act: st => start(st, mix(st.n)) }, answer("模範答案の枚数を見せる")],
      draw(x, w, h, st, c) {
        const { g, X } = geo(w, st.a.length), n = st.a.length, bw = Math.min(g - 6, 46);
        st.a.forEach((v, j) => { const on = j === st.i || j === st.i + 1, H = 34 + (Y0 - 50) * (v - 1) / (n - 1 || 1); x.fillStyle = on ? c.noki : c.wash; x.fillRect(X(j) - bw / 2, Y0 - H, bw, H); x.strokeStyle = on ? c.noki : c.sub; x.lineWidth = 1.2; x.strokeRect(X(j) - bw / 2, Y0 - H, bw, H);
          txt(x, String(v), [X(j), Y0 - 16], on ? c.paper : c.ink, { a: "center", b: 1, s: 17 }); if (st.ans) { const k = big(st.a, j); txt(x, String(k), [X(j), 222], k ? c.red : c.sub, { a: "center", b: 1, s: 16 }); } });
        const a = X(st.i), b = X(st.i + 1), y = Y0 + 8; seg(x, [a, y], [a, y + 8], c.noki, 2); seg(x, [a, y + 8], [b, y + 8], c.noki, 2); seg(x, [b, y + 8], [b, y], c.noki, 2);
      },
      read(st) { const ok = st.a.every((v, j) => v === j + 1); return nb(`操作を ${st.t} 回行った${st.i ? `（|次の操作の途中）` : ""}|　${ok ? "小さい順に|並んでいる" : `次に見くらべるのは、|左から ${st.i + 1} 番目と ${st.i + 2} 番目`}${st.msg && !shown() ? "|　この数は、|模範答案を開くと見られる" : st.ans ? "|　下の数は、|左にある大きい番号の札の枚数" : ""}`); } });
  };
  FIG_TASKS.p101 = ["札を動かして、はじめの並びをいろいろ作り、「操作を 1 回行う」を押す。2 回で小さい順に並ばないのは、どこにどんな札があるときか", "札を 1 枚だけ見つづけて、「1 か所だけ見くらべる」をくり返す。1 回の操作の間に、その札は左や右へどれだけ動くか"];

  /* s101: AB・CD = 2、AC・BD = 3 を保って動く四面体。AB, AC, BC の長さと、BC を折り目にした開き方で決まる */
  FIGS.s101 = host => {
    const get = st => {
      const a = st.ab, b = st.ac, cd = 2 / a, bd = 3 / b, lo = Math.max(Math.abs(a - b), Math.abs(cd - bd)), hi = Math.min(a + b, cd + bd), y = lo + (hi - lo) * st.u, on = (p, q) => { const t = (p * p - q * q + y * y) / (2 * y); return [t - y / 2, Math.sqrt(Math.max(0, p * p - t * t))]; };
      const f = st.fold * Math.PI / 360, [ax, ah] = on(a, b), [dx, dh] = on(bd, cd), V = { A: [ax, -ah * Math.sin(f), ah * Math.cos(f)], B: [-y / 2, 0, 0], C: [y / 2, 0, 0], D: [dx, dh * Math.sin(f), dh * Math.cos(f)] };
      const d = (p, q) => Math.hypot(...V[p].map((v, i) => v - V[q][i])), ad = d("A", "D"), near = (k, l) => V.A.map((v, i) => v + (V[k][i] - v) / (l * l)); return { V, y, ad, x: ad * y, K: a * b * ad, N: { B: near("B", a), C: near("C", b), D: near("D", ad) } };
    };
    const note = st => { const v = get(st).x; st.max = Math.max(st.max, v); st.min = Math.min(st.min, v); }, init = { ab: 1.2, ac: 1.6, u: .5, fold: 80, ans: 0, msg: 0, max: 0, min: 99, yaw: .5, pitch: .5 }; note(init);
    return make(host, { id: "s101", label: "AB と CD の長さの積が 2、AC と BD の長さの積が 3 の四面体 ABCD。指で回せる", h: 320, state: init, drag: orbit,
      controls: [{ id: "ab", label: "AB の長さ", min: 1, max: 2, step: .02, fmt: v => num(v), on: note }, { id: "ac", label: "AC の長さ", min: 1, max: 2, step: .02, fmt: v => num(v), on: note }, { id: "u", label: "BC の長さ", min: .04, max: .96, step: .02, fmt: () => "", on: note }, { id: "fold", label: "2 面の間の角", min: 4, max: 176, step: 2, fmt: v => v + "°", on: note }, answer("模範答案の図をかさねる")],
      draw(x, w, h, st, c) {
        const { V, N } = get(st), P0 = cam(st.yaw, st.pitch, 0, 0, 1), pts = [...Object.values(V), ...(st.ans ? Object.values(N) : [])], q0 = pts.map(P0), mid = i => (Math.min(...q0.map(p => p[i])) + Math.max(...q0.map(p => p[i]))) / 2, G0 = [0, 1, 2].map(i => pts.reduce((s, p) => s + p[i], 0) / pts.length), far = Math.max(...pts.map(p => Math.hypot(...p.map((v, i) => v - G0[i])))), s = Math.min((Math.min(w, h) - 56) / 2 / far, 130);
        const P = cam(st.yaw, st.pitch, w / 2 - s * mid(0), h / 2 - s * mid(1), s), q = Object.fromEntries(Object.entries(V).map(([k, v]) => [k, P(v)])), m = Object.fromEntries(Object.entries(N).map(([k, v]) => [k, P(v)]));
        poly(x, [q.A, q.B, q.C], c.fill); poly(x, [q.D, q.B, q.C], c.wash);
        if (st.ans) for (const k of "BCD") seg(x, q.A, m[k], c.sub, 1.2, [3, 4]);
        for (const [a, b] of ["AB", "CD", "AC", "BD"]) seg(x, q[a], q[b], c.sub, 1.6); seg(x, q.A, q.D, c.noki, 4); seg(x, q.B, q.C, c.noki, 4);
        if (st.ans) poly(x, [m.B, m.C, m.D], c.redfill, c.red, 2.4);
        const M = [w / 2, h / 2], L = [], S = ["AB", "CD", "AC", "BD", "AD", "BC"].map(k => [q[k[0]], q[k[1]], 30]), add = (p, t, red) => L.push({ p, t, red, o: [p[0] - M[0], p[1] - M[1]] });
        for (const k of "ABCD") { dot(x, q[k], 4, c.ink, c.paper); add(q[k], k); } if (st.ans) for (const k of "BCD") { dot(x, m[k], 3.5, c.red, c.paper); add(m[k], k + "'", 1); S.push([m.B, m[k], 20]); }
        for (const l of place(L, L.map(m => m.p), S, [], [0, 0, w, h])) txt(x, l.t, [l.q.x, l.q.y], l.red ? c.red : c.ink, { a: "center", b: 1, s: 15, halo: c.paper });
      },
      read(st) { const g = get(st); return nb(`AB·CD = 2、|AC·BD = 3|　AD = ${num(g.ad)}、|BC = ${num(g.y)}、|AD·BC = ${num(g.x, 3)}|（これまでの最小 ${num(st.min, 3)}、|最大 ${num(st.max, 3)}）${st.msg && !shown() ? "|　この図は、|模範答案を開くと見られる" : st.ans ? `|　C'D' = ${num(2 / g.K)}、|D'B' = ${num(3 / g.K)}、|B'C' = ${num(g.x / g.K)}` : ""}`); } });
  };
  FIG_TASKS.s101 = ["4 つのスライダーを動かして、AD·BC の最大と最小の記録をのばす（「2 面の間の角」は、面 ABC と面 DBC の間の角）。記録がのびるとき、四面体はどんな形に近づくか", "模範答案を開いたあとで、「模範答案の図をかさねる」を押す。AD·BC がいちばん大きいときと小さいとき、赤い三角形はどんな形に近づくか"];

  PROBLEMS.push(
{ id: "p101", field: "確率", title: "となりと見くらべて並べかえる札", scope: "文理共通", min: 30, lv: 3, fig: "p101",
  st: R`$n$ を 3 以上の整数とする。1 から $n$ までの番号が 1 つずつ書かれた $n$ 枚の札を、無作為に横 1 列に並べ、次の操作を 2 回行う。（操作）その時点で左から $i$ 番目と $i+1$ 番目にある札を見くらべ、左の札の番号のほうが大きければ、その 2 枚を入れかえる。これを $i=1,\ 2,\ \dots,\ n-1$ の順に行い、ここまでを 1 回の操作とする。2 回の操作のあと、札が左から番号の小さい順に並んでいる確率を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`札ごとに、自分より左にある大きい番号の札の枚数を数え、1 回の操作でその枚数がどう変わるかを調べる`, ok: 1, why: R`小さい順に並ぶとは、どの札についても、この枚数が 0 になることです。枚数の変わり方が分かれば、はじめの並びの条件に直せます。` },
    { t: R`1 回の操作で、残っている札の最大の番号が右に決まるので、番号 $n$ と $n-1$ 以外の札が、はじめから小さい順に並ぶ確率を求める`, c: "ground", why: R`2 回の操作で、番号 $n$ と $n-1$ の札は正しい場所に来ます。しかし、ほかの札も操作の間に動きます。3, 2, 1, 4 では、2 と 1 が逆の順ですが、2 回の操作で小さい順になります。` },
    { t: R`左の番号のほうが大きい 2 枚の組を全部数え、その数が 2 以下の並べ方を数える`, c: "trans", why: R`1 回の操作で、組がいくつも減ることがあります。4, 1, 2, 3 と 2, 3, 4, 1 は、どちらもこのような組が 3 つです。ところが、小さい順になるまでの操作は、前の並びが 1 回、後の並びが 3 回です。` },
    { t: R`$n-1$ 枚の列に、いちばん大きい番号 $n$ の札を加えたときの変化を調べて、漸化式を作る`, c: "recur", why: R`番号 $n$ の札は、右へ動く途中で多くの札を左へ動かすので、変化を調べにくくなります。漸化式にするなら、加える札は、ほかの札の動き方を変えない、いちばん小さい札です。` } ] },
  key: { q: R`番号 $k$ の札より左に、$k$ より大きい番号の札が $a$ 枚ある。操作を 1 回行うと、この枚数はどうなる？`, opts: [
    { t: R`$a\ge1$ なら $a-1$ になり、$a=0$ なら 0 のまま`, ok: 1, why: R`番号 $k$ の札を左どなりと見くらべるとき、そこには、それまでの札のうちで番号が最大の札が来ています。$a\ge1$ なら、この 1 枚とだけ入れかわります。` },
    { t: R`$a$ がいくつでも 0 になる`, c: "ground", why: R`3, 2, 1 で確かめます。1 の札の左には、大きい札が 2 枚あります。操作を 1 回行うと 2, 1, 3 となり、まだ 1 枚残っています。` },
    { t: R`$a\ge1$ なら $a-1$ になり、$a=0$ なら 1 ふえることがある`, c: "case", why: R`$a=0$ の札は、右へ動くことがあります。しかし、入れかわる相手は自分より小さい札だけなので、大きい札が左に来ることはありません。` },
    { t: R`$a\ge1$ のとき、並び方によって、1 減ることも 2 以上減ることもある`, c: "case", why: R`番号 $k$ の札は、大きい札と 1 回入れかわると、その操作の間はもう見くらべられません。だから、2 枚以上減ることはありません。` } ] },
  calc: [
    { q: R`$n=6$ で、はじめの並びが左から 5, 3, 6, 1, 4, 2 のとき、はじめて小さい順に並ぶのは、操作を何回行ったあと？`, ans: "4", hint: R`それぞれの札について、左にある大きい番号の札の枚数を書き出します。`,
      traps: [["5", R`$n-1=5$ 回行えば、どんな並びでも小さい順になります。この並びでは、もっと早く並びます。`, "ground"], ["10", R`大きい札の枚数を、全部の札について足しています。1 回の操作で、枚数が 1 以上の札は、どれも 1 ずつ減ります。`, "trans"], ["3", R`番号 1 の札だけを見ていませんか。番号 2 の札の左には、大きい札が 5, 3, 6, 4 の 4 枚あります。`, "case"]], after: R`左にある大きい札の枚数は、番号 1 から順に 3, 4, 1, 2, 0, 0 です。いちばん多い 4 枚が 0 になるのは、4 回の操作のあとです。` },
    { ren: 1, q: R`$n=4$ とする。操作を 1 回だけ行ったあと、小さい順に並んでいる確率は？`, ans: "1/3", hint: R`どの札も、左にある大きい札が 1 枚以下である並べ方を数えます。番号 4 の札から順に列へ入れて作ります。`,
      traps: [["1/6", R`番号 4 以外の札がはじめから小さい順の、4 通りだけを数えています。2, 1, 4, 3 も、1 回の操作で小さい順になります。`, "ground"], ["7/24", R`はじめから小さい順に並んでいる 1 通りを除いています。操作のあとも小さい順なので、これも数えます。`, "case"], ["2/3", R`4 枚の札すべてに 2 通りずつあるとして、$2^4=16$ 通りと数えています。番号 4 の札より大きい札はないので、番号 4 の札は 1 通りです。`, "case"]], after: R`番号 4 の札は 1 通り、番号 3, 2, 1 の札は 2 通りずつなので、$2^3=8$ 通りです。確率は $\dfrac8{24}=\dfrac13$ です。` },
    { q: R`2 回の操作のあとに小さい順に並ぶような、はじめの並べ方は何通り？$n$ の式で答える。`, vars: ["n"], ans: "2*3^(n-2)", hint: R`番号の大きい札から順に入れます。番号 $n$ の札と $n-1$ の札は、ほかの札と事情が違います。`,
      traps: [["3^(n-1)", R`番号 $n-1$ の札も 3 通りとしています。この札より大きい札は 1 枚だけなので、枚数は 0 か 1 の 2 通りです。`, "case"], ["3^n", R`全部の札を 3 通りとしています。$n=3$ では 27 通りとなり、全部の並べ方の 6 通りをこえます。`, "case"], ["2^(n-1)", R`操作が 1 回のときの数です。2 回なら、左にある大きい札は 2 枚まであってかまいません。`, "trans"]], after: R`番号 $n$ の札は 1 通り、番号 $n-1$ の札は 2 通り、残りの $n-2$ 枚は 3 通りずつです。これを $n!$ で割ると、求める確率になります。` } ],
  hole: { lines: [
    { t: R`はじめの並びで、番号 $k$ の札より左にある、$k$ より大きい番号の札の枚数を $a_k$ とする。札が小さい順に並んでいることは、どの札についてもこの枚数が 0 であることと同じである。`, why: R`どの札の左にも自分より大きい札がなければ、番号は左から右へ増えていきます。` },
    { t: R`1 回の操作で $i$ 番目と $i+1$ 番目を見くらべるとき、$i$ 番目には、その操作の前に左から $i$ 番目までにあった札のうち、番号が最大のものがある。`, why: R`見くらべるたびに、大きいほうの札が右に置かれます。その札が、次の見くらべの左の札になるからです。` },
    { t: R`番号 $k$ の札の左に大きい札があるとき、$k$ の札は、左どなりに来た大きい札 1 枚と入れかわり、その操作の間はもう動かない。ほかの大きい札は左に残るから、枚数はちょうど 1 減る。`, why: R`左どなりに来るのは、上の行の最大の札です。入れかわったあとの見くらべは、もっと右の 2 枚に移ります。` },
    { t: R`番号 $k$ の札の左に大きい札がないとき、$k$ の札が入れかわる相手は、右どなりの、$k$ より小さい札だけである。よって、枚数は 0 のままである。`, why: R`左どなりの札は $k$ より小さいので、入れかわりません。右へ動くのは、右どなりの札より大きいときだけです。` },
    { t: R`したがって、2 回の操作のあとに小さい順に並ぶための必要十分条件は、すべての $k$ で $a_k\le2$ となることである。`, why: R`1 以上の枚数は、操作のたびに 1 ずつ減ります。2 以下なら 2 回で 0 になり、3 以上なら 0 になりません。` },
    { t: R`札を番号の大きい順に 1 枚ずつ列に入れて、並べ方を作る。番号 $k$ の札を入れる場所は、$a_k$ の値を決めると 1 通りに決まる。番号 $n$ の札は $a_n=0$ の 1 通りで、ほかの $n-1$ 枚は $a_k=0,\ 1,\ 2$ の 3 通りずつだから、条件をみたす並べ方は $3^{n-1}$ 通りである。`, bad: 1 },
    { t: R`並べ方は全部で $n!$ 通りあり、どれも同様に確からしいから、求める確率は $\dfrac{3^{n-1}}{n!}$ である。`, why: "上の行で数えた場合の数を、全体の場合の数で割っています。上の行を認めれば、正しい計算です。" } ],
    c: "case", fix: R`番号 $n-1$ の札より大きい札は、番号 $n$ の 1 枚だけです。だから、$a_{n-1}$ は 0 か 1 の 2 通りしかありません。正しくは $1\cdot2\cdot3^{n-2}$ 通りで、確率は $\dfrac{2\cdot3^{n-2}}{n!}$ です。$n=3$ とすると、$3^{n-1}=9$ は全部の並べ方の $3!=6$ をこえるので、誤りに気づけます。` },
  model: [
    R`$n$ 枚の札の並べ方は $n!$ 通りあり、どれも同様に確からしい。`,
    R`ある並びで、番号 $k$ の札より左にある、$k$ より大きい番号の札の枚数を $a_k$ とする。札が小さい順に並んでいることは、$a_1,\ a_2,\ \dots,\ a_n$ がすべて 0 であることと同じである。`,
    R`**1 回の操作による $a_k$ の変化** $i$ 番目と $i+1$ 番目を見くらべるとき、$i$ 番目には、操作の前に 1 番目から $i$ 番目までにあった札のうち、番号が最大の札がある。…① 実際、$i=1$ のときは明らかである。ある $i$ で①が成り立つとする。$i+1$ 番目の札はまだ動いていないので、見くらべたあとの $i+1$ 番目には、操作の前に 1 番目から $i+1$ 番目までにあった札のうち、番号が最大の札が来る。よって、次の見くらべでも①が成り立つ。`,
    R`操作の前に、番号 $k$ の札が左から $j$ 番目にあるとする。$j-1$ 番目と $j$ 番目を見くらべるまでは、この札は動かず、左にある札の組も変わらない。…②`,
    R`(ア) $a_k\ge1$ のとき、$j\ge2$ である。$j-1$ 番目と $j$ 番目を見くらべるとき、①より、左どなりにあるのは、番号 $k$ の札より左にあった札のうち番号が最大の札で、$a_k\ge1$ だから、その番号は $k$ より大きい。この 2 枚は入れかわり、番号 $k$ の札は $j-1$ 番目に移る。その操作で残っている見くらべは、$j$ 番目から右の札だけで行うから、番号 $k$ の札も、その左にある札も、もう動かない。番号 $k$ の札の左から右へ移ったのは、入れかわった 1 枚だけだから、$a_k$ はちょうど 1 減る。`,
    R`(イ) $a_k=0$ のとき、番号 $k$ の札が左どなりと見くらべられても、②より、左どなりの番号は $k$ より小さいので、入れかわらない。その後、番号 $k$ の札は、右どなりの札の番号が $k$ より小さいときだけ、その札と入れかわる。ほかの札が番号 $k$ の札の右から左へ移るのは、この 2 枚が入れかわるときだけである。よって、大きい番号の札が左に移ることはなく、$a_k$ は 0 のままである。`,
    R`(ア)、(イ)より、2 回の操作のあとの $a_k$ の値は、はじめの値が 2 以下なら 0 であり、3 以上なら 2 減って 1 以上である。よって、2 回の操作のあとに小さい順に並ぶための必要十分条件は、はじめの並びで、すべての $k$ について $a_k\le2$ となることである。…③`,
    R`**並べ方の数** 並べ方は、札を番号 $n,\ n-1,\ \dots,\ 1$ の順に 1 枚ずつ列に入れて作ることができる。番号 $k$ の札を入れるとき、列にあるのは、$k$ より大きい番号の札 $n-k$ 枚だけである。よって、$a_k$ は $0,\ 1,\ \dots,\ n-k$ のどれかになり、値を決めると入れる場所が 1 通りに決まる。あとから入れる札の番号は $k$ より小さいので、$a_k$ の値は変わらない。したがって、並べ方と、$0\le a_k\le n-k$ をみたす整数の組 $(a_1,\ a_2,\ \dots,\ a_n)$ は、1 対 1 に対応する。`,
    R`③をみたす $a_k$ の値は、$k=n$ のとき 0 の 1 通り、$k=n-1$ のとき 0, 1 の 2 通り、$k\le n-2$ のとき 0, 1, 2 の 3 通りである。よって、③をみたす並べ方は $1\cdot2\cdot3^{n-2}$ 通りである。`,
    R`以上より、求める確率は $\dfrac{2\cdot3^{n-2}}{n!}$ である。` ],
  note: R`並び全体を追うと複雑ですが、札ごとの枚数で見ると、どの札も「1 以上なら 1 減る」という同じ規則で動きます。$n=3$ では確率が 1 で、2 回の操作で必ず小さい順になることと合います。別の考え方もできます。いちばん小さい番号の札は、ほかの札どうしの順番の変わり方に影響しません。そこで、番号 2 から $n$ の札の列に番号 1 の札を入れると考えます。左から 3 番目までに入れば間に合うので、$n$ 枚のときの確率は、$n-1$ 枚のときの確率の $\dfrac3n$ 倍です。操作の回数を $m$ $(m\le n)$ にすると、同じ数え方で、確率は $\dfrac{m!\,(m+1)^{n-m}}{n!}$ になります。この操作をくり返す並べかえは、バブルソートとよばれています。` },

{ id: "s101", field: "空間図形", title: "向かい合う辺の長さの積", scope: "文理共通", min: 35, lv: 3, fig: "s101",
  st: R`四面体 ABCD が $AB\cdot CD=2,\ AC\cdot BD=3$ をみたすとき、$AD\cdot BC$ のとりうる値の範囲を求めよ。`,
  plan: { q: "最初の一手として、いちばん見込みがあるのは？", opts: [
    { t: R`半直線 AB, AC, AD の上に、A からの距離がそれぞれ $\dfrac1{AB},\ \dfrac1{AC},\ \dfrac1{AD}$ である点をとり、その 3 点を結ぶ三角形の辺を調べる`, ok: 1, why: R`この三角形の 3 辺は、向かい合う辺の長さの積と同じ比になります。3 つの積の関係が、三角形の 3 辺の関係に変わります。` },
    { t: R`4 つの面のそれぞれで三角形の成立条件を書き、その不等式を掛け合わせる`, c: "nec", why: R`どの不等式も正しい式です。しかし、掛け合わせると、$AB\cdot AC$ のような、となり合う辺の積が残ります。この積は条件から決まらないので、範囲が出ません。` },
    { t: R`向かい合う辺の長さがそれぞれ等しい四面体だけを調べ、そのときの範囲を答えにする`, c: "ground", why: R`調べた値がとれることは言えます。しかし、条件をみたす四面体はほかにもたくさんあります。ほかの四面体がその範囲の外の値をとらないことは、別に示さなければなりません。` },
    { t: R`A を原点とし、B, C, D の座標を文字で表して、$AD\cdot BC$ を式にする`, c: "fix", why: R`座標の向きをうまく選んでも、文字が 6 つ残ります。条件は 2 つだけなので、このままでは、最大も最小も調べにくくなります。` } ] },
  key: { q: R`半直線 AB, AC の上に、それぞれ $AB'=\dfrac1{AB},\ AC'=\dfrac1{AC}$ となる点 $\mathrm{B'}$, $\mathrm{C'}$ をとる。$B'C'$ の長さは？`, opts: [
    { t: R`$\dfrac{BC}{AB\cdot AC}$`, ok: 1, why: R`$AB\cdot AB'=AC\cdot AC'=1$ なので、$AB':AC'=AC:AB$ です。角 A が共通だから、三角形 $\mathrm{AB'C'}$ と三角形 ACB は相似で、相似比は $\dfrac{AB'}{AC}=\dfrac1{AB\cdot AC}$ です。` },
    { t: R`$\dfrac1{BC}$`, c: "ground", why: R`A からの距離は逆数になりますが、B と C の間の距離は、逆数になるとはかぎりません。たとえば $AB=AC=2,\ BC=1$ のとき、$B'C'=\dfrac14$ で、$\dfrac1{BC}=1$ とは違います。` },
    { t: R`$\dfrac{BC}{AB^2}$`, c: "trans", why: R`$\mathrm{B'C'}$ と BC が平行だとみた式です。平行になるのは $AB=AC$ のときだけです。` },
    { t: R`$AB\cdot AC\cdot BC$`, c: "alg", why: R`$\mathrm{B'}$ と $\mathrm{C'}$ は、AB と AC が長いほど A に近づきます。だから、長さの積は分母に来ます。` } ] },
  calc: [
    { q: R`四面体 ABCD は、問題の 2 つの条件のほかに、$AB\cdot AC\cdot AD=6$ もみたす。半直線 AC, AD の上に、$AC'=\dfrac1{AC},\ AD'=\dfrac1{AD}$ となる点 $\mathrm{C'}$, $\mathrm{D'}$ をとると、$C'D'$ の長さは？`, ans: "1/3", hint: R`$C'D'=\dfrac{CD}{AC\cdot AD}$ です。分母と分子に、同じ長さを掛けます。`,
      traps: [["1/2", R`$AC\cdot BD=3$ のほうを使っています。CD と向かい合う辺は AB です。`, "trans"], ["12", R`$AB\cdot CD$ に 6 を掛けています。$C'D'=\dfrac{AB\cdot CD}{AB\cdot AC\cdot AD}$ なので、6 で割ります。`, "alg"]], after: R`$C'D'=\dfrac{AB\cdot CD}{AB\cdot AC\cdot AD}=\dfrac26=\dfrac13$ です。同じように、$D'B'=\dfrac36,\ B'C'=\dfrac{AD\cdot BC}6$ です。` },
    { q: R`$AB=CD=\sqrt2,\ AC=BD=\sqrt3,\ AD=BC=2$ である四面体を、6 つの辺がすべて面の対角線になるように、直方体に入れる。この直方体のいちばん短い辺の長さは？`, ans: "sqrt(2)/2", hint: R`直方体の 3 辺を $p,\ q,\ r$ とすると、$p^2+q^2,\ q^2+r^2,\ r^2+p^2$ が 2, 3, 4 になります。`,
      traps: [["1/2", R`いちばん短い辺の長さの 2 乗です。平方根をとります。`, "alg"], ["sqrt(6)/2", R`2 番目に長い辺の長さです。3 辺の 2 乗は $\dfrac12,\ \dfrac32,\ \dfrac52$ です。`, "trans"]], after: R`3 つの式を足すと $p^2+q^2+r^2=\dfrac92$ です。ここから 2, 3, 4 をそれぞれ引くと、3 辺の 2 乗は $\dfrac52,\ \dfrac32,\ \dfrac12$ です。どれも正なので、この直方体は実際にあります。` },
    { q: R`$AD\cdot BC$ のとりうる値のうち、整数であるものは？小さいほうから、コンマで区切って全部答える。`, ans: ["2", "3", "4"], hint: R`3 辺の比が $AB\cdot CD,\ AC\cdot BD,\ AD\cdot BC$ の三角形があります。この三角形がつぶれることがあるかどうかも考えます。`,
      traps: [[["1", "2", "3", "4", "5"], R`1 と 5 も入れています。$AD\cdot BC$ が 1 や 5 になるのは、A, B, C, D が同じ平面上にあるときだけです。これは四面体ではありません。`, "eq"], [["1", "5"], R`範囲の両端の値を答えています。聞かれているのは、範囲に入る整数です。1 と 5 は、四面体ではとれません。`, "eq"], [["1", "2", "3", "4"], R`$AD\cdot BC<2+3$ だけを使っていませんか。$3<2+AD\cdot BC$ も必要なので、1 は入りません。`, "case"], [["1", "2", "3", "4", "5", "6", "7", "8", "9"], R`3 辺が $\sqrt2,\ \sqrt3,\ \sqrt{AD\cdot BC}$ の三角形ができる条件です。三角形があっても、それを面とする四面体があるとはかぎりません。`, "ground"]], after: R`三角形の成立条件から $3-2<AD\cdot BC<3+2$、すなわち $1<AD\cdot BC<5$ です。両端は入りません。等号が成り立つのは $\mathrm{B'}$, $\mathrm{C'}$, $\mathrm{D'}$ が一直線上に並ぶときで、そのときは A, B, C, D が同じ平面上に来るからです。この範囲の値がすべてとれることは、直方体に入る四面体で確かめます。` } ],
  hole: { lines: [
    { t: R`半直線 AB, AC, AD の上に、$AB'=\dfrac1{AB},\ AC'=\dfrac1{AC},\ AD'=\dfrac1{AD}$ となる点 $\mathrm{B'}$, $\mathrm{C'}$, $\mathrm{D'}$ をとる。三角形 $\mathrm{AB'C'}$ と三角形 ACB は相似だから、$B'C'=\dfrac{BC}{AB\cdot AC}$ である。同様に、$C'D'=\dfrac{CD}{AC\cdot AD},\ D'B'=\dfrac{BD}{AD\cdot AB}$ である。`, why: R`角 A が共通で、$AB':AC'=AC:AB$ だから相似です。相似比は $\dfrac1{AB\cdot AC}$ です。` },
    { t: R`A, B, C, D は同じ平面上にないから、$\mathrm{B'}$, $\mathrm{C'}$, $\mathrm{D'}$ は一直線上になく、三角形 $\mathrm{B'C'D'}$ ができる。$x=AD\cdot BC$ とおく。3 辺を $AB\cdot AC\cdot AD$ 倍すると、3 辺の長さが $x,\ 2,\ 3$ の三角形になる。`, why: R`一直線上にあるとすると、その直線と A を通る平面の上に、B, C, D もあることになります。3 辺は同じ数を掛けたので、もとの三角形と相似です。` },
    { t: R`三角形の成立条件から、$3-2<x<3+2$、すなわち $1<x<5$ である。`, why: R`3 辺が $x,\ 2,\ 3$ の三角形があるための条件は、$|3-2|<x<3+2$ です。` },
    { t: R`逆に、$1<x<5$ とする。$\sqrt3-\sqrt2<1<\sqrt x<\sqrt5<\sqrt3+\sqrt2$ だから、3 辺の長さが $\sqrt2,\ \sqrt3,\ \sqrt x$ の三角形がある。したがって、これと合同な三角形 4 枚を面として、$AB=CD=\sqrt2,\ AC=BD=\sqrt3,\ AD=BC=\sqrt x$ の四面体を作ることができる。`, bad: 1 },
    { t: R`この四面体は $AB\cdot CD=2,\ AC\cdot BD=3,\ AD\cdot BC=x$ をみたす。よって、求める範囲は $1<AD\cdot BC<5$ である。`, why: R`向かい合う辺の長さが等しいので、積は長さの 2 乗になります。$1<x<5$ のどの $x$ もとれることと、上の行までの必要条件を合わせています。` } ],
    c: "eq", fix: R`合同な三角形が 4 枚あっても、四面体になるとはかぎりません。たとえば、3 辺が $\sqrt2,\ \sqrt3,\ \sqrt5$ の直角三角形 4 枚では、組み立てると平らな長方形につぶれます。だから、三角形があることは、四面体がある理由になりません。3 辺の長さが $\sqrt{\dfrac{x-1}2},\ \sqrt{\dfrac{5-x}2},\ \sqrt{\dfrac{x+1}2}$ の直方体をとれば、面の対角線で、この四面体が実際に作れます。$1<x<5$ は、この 3 つの根号の中が、すべて正になる条件です。` },
  model: [
    R`$x=AD\cdot BC$ とおく。半直線 AB, AC, AD の上に、それぞれ $AB'=\dfrac1{AB},\ AC'=\dfrac1{AC},\ AD'=\dfrac1{AD}$ となる点 $\mathrm{B'}$, $\mathrm{C'}$, $\mathrm{D'}$ をとる。`,
    R`$AB\cdot AB'=AC\cdot AC'=1$ より、$AB':AC'=AC:AB$ である。角 A は共通だから、三角形 $\mathrm{AB'C'}$ と三角形 ACB は相似であり、相似比は $\dfrac{AB'}{AC}=\dfrac1{AB\cdot AC}$ である。よって $B'C'=\dfrac{BC}{AB\cdot AC}$ となる。`,
    R`同様に、$C'D'=\dfrac{CD}{AC\cdot AD},\ D'B'=\dfrac{BD}{AD\cdot AB}$ である。$K=AB\cdot AC\cdot AD$ とおくと、$K\cdot B'C'=AD\cdot BC=x$、$K\cdot C'D'=AB\cdot CD=2$、$K\cdot D'B'=AC\cdot BD=3$ …① となる。`,
    R`**必要条件** 3 点 $\mathrm{B'}$, $\mathrm{C'}$, $\mathrm{D'}$ が一直線上にあるとすると、その直線と A を通る平面の上に、直線 $\mathrm{AB'}$, $\mathrm{AC'}$, $\mathrm{AD'}$ があり、B, C, D もその平面上にある。これは ABCD が四面体であることに反する。よって、$\mathrm{B'}$, $\mathrm{C'}$, $\mathrm{D'}$ は一直線上になく、三角形を作る。`,
    R`三角形の 2 辺の長さの和は、残りの辺の長さより大きい（つぶれた三角形ではないから、等しくなることはない）。①より、$x<2+3$ かつ $3<x+2$ である。よって $1<x<5$ となる。`,
    R`**十分条件** 逆に、$1<x<5$ とする。$p=\sqrt{\dfrac{x-1}2},\ q=\sqrt{\dfrac{5-x}2},\ r=\sqrt{\dfrac{x+1}2}$ とおくと、$p,\ q,\ r$ はすべて正である。座標空間に 4 点 A$(0,0,0)$, B$(p,q,0)$, C$(0,q,r)$, D$(p,0,r)$ をとる。`,
    R`B, C, D は平面 $\dfrac Xp+\dfrac Yq+\dfrac Zr=2$ の上にあり、A はこの平面の上にない。また、$\overrightarrow{BC}=(-p,0,r),\ \overrightarrow{BD}=(0,-q,r)$ は平行でないから、B, C, D は一直線上にない。よって、ABCD は四面体である。`,
    R`このとき、$AB^2=CD^2=p^2+q^2=2$、$AC^2=BD^2=q^2+r^2=3$、$AD^2=BC^2=p^2+r^2=x$ である。よって、$AB\cdot CD=2,\ AC\cdot BD=3,\ AD\cdot BC=x$ となる。`,
    R`以上より、求める範囲は $1<AD\cdot BC<5$ である。` ],
  note: R`条件は 2 つの積だけなので、四面体の大きさも形も決まりません。それでも範囲が決まるのは、どんな四面体でも、3 組の向かい合う辺の積を 3 辺とする三角形があるからです。別の証明もできます。A と D が辺 BC をはさんで反対側に来るまで、面 DBC を BC のまわりに回して、4 点を同じ平面にのせます。このとき、AD だけが長くなり、ほかの 5 辺は変わりません。平面の 4 点についてのトレミーの不等式から、回したあとの $AD\cdot BC$ は $AB\cdot CD+AC\cdot BD=5$ 以下なので、もとの値は 5 より小さくなります。同じことを $AC\cdot BD$ について行うと、$3<2+AD\cdot BC$ となり、下の限界も出ます。1 と 5 は、4 点が同じ円周か同じ直線の上に並ぶときの値なので、四面体ではとれません。` }
  );
}
