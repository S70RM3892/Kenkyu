/* 英作文の「よくある答案」。題の id → [受験生が書きそうな英文, 判定とわけ] の並び（和文の順）。画面は kaku.js が、例のすぐ下に出す。
   判定は「このままでよい」「直すとよくなる」「意味が変わる」のどれかで始める。直した英文は、わけの後ろに改行（\n）で置く。
   確認表と段の設問で言っていることは、くり返さない。英文はすべて自作。読む順：causes.js より後、kaku.js より前 */
EIGO.aruaru = {
  /* ── 和文英訳 ── */
  "k-ame": [
    ["When I was a child, rainy days were something I always looked forward to.", "このままでよい。主語は rainy days ですが、動詞が were なので、楽しみに待つ人は I のままです。文の終わりの to も落としていません。"],
    ["I would put on my new long boots and walk through puddles on purpose.", "直すとよくなる。long boots は、丈が長いことを言うだけで、革や乗馬用のブーツにも取れるので、避けたほうが確かです。雨の日の長靴は rain boots と言います。\nI would put on my new rain boots and walk through puddles on purpose."],
    ["I was used to walk through puddles on purpose.", "直すとよくなる。was used to は「〜に慣れていた」と言う形で、そのときは後ろが walking になります。昔よくしたことは、was を取って used to walk とします。\nI used to walk through puddles on purpose."],
    ["From when did just hearing the word “rain” begin to make me feel gloomy?", "直すとよくなる。「いつから」を 1 語ずつ写した形です。begin で、変わり始めた時を聞いているので、When だけで始めます。\nWhen did just hearing the word “rain” begin to make me feel gloomy?"],
    ["Now I feel gloomy just hearing rain.", "意味が変わる。hear rain は「雨の音が聞こえる」です。「雨と聞く」のは、雨ということばなので、the word を足します。\nNow I feel gloomy just hearing the word “rain.”"]
  ],
  "k-hikidashi": [
    ["When I tidy up my drawers, I almost always stop to work.", "意味が変わる。stop to work は「作業をするために立ち止まる」です。していることをやめるのは、stop working です。\nWhen I tidy up my drawers, I almost always stop working partway through."],
    ["Old tickets and shells come out of the drawer.", "直すとよくなる。切符や貝殻が、自分から出てくるように聞こえるので、避けたほうが確かです。見つけるのは「私」と考えます。\nI come across old tickets and shells in the drawer."],
    ["I find tickets that I used them long ago.", "直すとよくなる。that が tickets の代わりに、used の目的語になっています。them を残すと、目的語が 2 つになります。\nI find tickets that I used long ago."],
    ["I find tickets I have not needed for years, and shells that someone gave me, though I can’t remember who it was.", "このままでよい。「とうに用の済んだ」を「もう何年も要らないままの」と言いかえています。who it was は「それがだれだったか」で、くれた人のことです。"],
    ["I can’t help throwing them away.", "意味が変わる。can’t help 〜ing は「〜しないではいられない」です。どうしても捨ててしまうことになり、向きが逆です。\nI can’t bring myself to throw them away."]
  ],
  "k-denwa": [
    ["As soon as her mother called to her, she began to speak in a dialect.", "意味が変わる。call to 〜 は「〜に大声で呼びかける」です。「〜に電話をかける」の call に、to は付きません。\nAs soon as her mother called her, she began to speak in a dialect."],
    ["She suddenly started talking with a dialect.", "直すとよくなる。どの言葉で話すかは、in English と同じく in で表すほうが確かです。with が付くのは、with an accent（なまりのある発音で）です。\nShe suddenly started talking in a dialect."],
    ["Although we were friends for a long time, I felt as if she were a stranger.", "直すとよくなる。were friends for a long time だと、友人だった時期がもう終わったようにも読まれます。その時まで続いていた付き合いなので、had been とします。\nAlthough we had been friends for a long time, I felt as if she were a stranger."],
    ["I had known her for many years, but I felt as if I was looking at someone I did not know.", "このままでよい。「長い付き合い」を「何年も前から知っていた」と言いかえています。as if の後ろは、were のほかに was もよく使われます。"],
    ["I felt as if I were looking at a person I met first.", "意味が変わる。この first は「ほかの人より先に」と、順番の話に読まれます。「初めて会う」は for the first time です。\nI felt as if I were looking at a person I was meeting for the first time."]
  ],
  "k-kikite": [
    ["Good listeners just give you time when you can’t find the words to go on.", "このままでよい。「急かさずに待つ」を「時間をくれる」、「話が途切れる」を「続ける言葉が見つからない」と言いかえています。"],
    ["Even if my talk is cut, they just wait for me.", "意味が変わる。my talk is cut は「私の講演が短くされる」のように読まれます。話している人が黙るだけなので、I を主語にします。\nEven if I stop talking partway through, they just wait for me."],
    ["Thanks for the silence, I may find myself saying how I really feel.", "意味が変わる。Thanks for 〜 は「〜をありがとう」と、お礼を言う形です。「〜のおかげで」は thanks to 〜 です。\nThanks to the silence, I may find myself saying how I really feel."],
    ["The silence may bring out feelings that I didn’t aware of.", "直すとよくなる。aware は形容詞なので、did ではなく be 動詞といっしょに使います。気づいていなかったのは口に出す前なので、had not been とします。\nThe silence may bring out feelings that I had not been aware of."],
    ["My real intention may slip out.", "意味が変わる。intention は「しようとしていること、ねらい」です。かくしていたねらいが、ばれる話に読まれます。ここの「本音」は気持ちなので、feelings です。\nMy true feelings may slip out."]
  ],
  "k-asa": [
    ["Five minutes in the morning feels much shorter than that of night.", "直すとよくなる。「夜の」を of で写した形です。in the morning と比べるので at night とそろえ、five minutes もくり返します。\nFive minutes in the morning feels much shorter than five minutes at night."],
    ["The more I hurry, the more trouble I have finding my keys and socks.", "このままでよい。have trouble 〜ing は「〜するのに苦労する」です。more は trouble に付くので、the more trouble をひとまとまりで前に出しています。"],
    ["The more I hurry, the more I can’t find my keys.", "直すとよくなる。can’t find は「見つからない」と言い切る形で、「ますます」という程度を付けにくいので、避けたほうが確かです。「見つけるのが、より難しくなる」と考えます。\nThe more I hurry, the harder it is to find my keys."],
    ["There is no one I believe less than myself just before I go out.", "意味が変わる。believe＋人は「その人の言うことを本当だと思う」です。「当てにする」は trust や rely on です。\nThere is no one I trust less than myself just before I go out."],
    ["I decide to get my things ready the night before.", "意味が変わる。decide to 〜 は「〜しようと決める」で、決心の話になります。「〜することにしている」は、いつもしていることなので、always などで表します。\nI always get my things ready the night before."]
  ],
  "k-kasa": [
    ["I borrowed my umbrella to a friend, and he still hasn’t returned it.", "意味が変わる。borrow は「借りる」で、貸し借りの向きが逆になります。「貸す」は lend で、過去形は lent です。\nI lent my umbrella to a friend, and he still hasn’t returned it."],
    ["I lent an umbrella to a friend, but he hasn’t given it back yet.", "このままでよい。「なかなか〜ない」は、still のほか、否定文の終わりの yet でも出せます。give 〜 back は「〜を返す」で、it は間に置きます。"],
    ["If I say him to give it back, things will get awkward between us.", "直すとよくなる。say のすぐ後ろに「だれに」は置けません。「〜してほしいと言う」は、ask＋人＋to 〜 です。\nIf I ask him to give it back, things will get awkward between us."],
    ["My heart is not wide enough to forget about it.", "直すとよくなる。wide は、道や川などの幅が広いことを言う語です。「心が広い」には使わず、人を主語にして generous と言います。\nI am not generous enough to forget about it."],
    ["Whenever it rains, I stare the sky angrily.", "直すとよくなる。stare は、look と同じで、見る相手の前に at が要ります。\nWhenever it rains, I stare at the sky angrily."]
  ],
  "k-uwasa": [
    ["Rumors spread without anyone knowing that who started them.", "直すとよくなる。who started them が、そのまま knowing の目的語になります。who の前に、つなぎの that は置けません。\nRumors spread without anyone knowing who started them."],
    ["People pass on rumors without making sure they are true, probably not to hurt anyone but to surprise their listeners.", "このままでよい。「悪意から」を「だれかを傷つけるため」と言いかえています。not to 〜 but to 〜 と、同じ形が 2 つそろっています。"],
    ["They just want to make the listener surprise.", "直すとよくなる。surprise は「〜を驚かせる」なので、驚かせる人をすぐ後ろに置けます。make は要りません。\nThey just want to surprise the listener."],
    ["Only the person who is rumored never hears it.", "直すとよくなる。is rumored は、後ろに to be 〜 などを続けて「〜だとうわさされている」と言う形で、ここでは止められません。「そのうわさの当人」と考えます。\nOnly the person the rumor is about never hears it."],
    ["The person being talked about never listens to it.", "意味が変わる。listen to は「耳をかたむけて聞く」なので、本人が聞こうとしない話になります。「耳に届く」は hear です。\nThe person being talked about never hears it."]
  ],
  "k-onaka": [
    ["My stomach sounded loudly in the quiet classroom.", "直すとよくなる。sound は、ベルや笛が鳴るときや、「〜に聞こえる」と言うときの動詞です。おなかには growl や rumble を使います。\nMy stomach growled loudly in the quiet classroom."],
    ["No one looked up, but there was no way they had not heard it.", "このままでよい。there is no way 〜 は「〜のはずがない」です。後ろを否定にして、「聞こえなかったはずはない」を日本文と同じ形で言えています。"],
    ["Everyone was pretending to ignore me.", "意味が変わる。「無視するふり」となり、本当は無視していないことになります。みんながしているのは「気づかないふり」です。\nEveryone was pretending not to notice."],
    ["I felt even more ashamed.", "直すとよくなる。ashamed は、おもに、悪いことをしたと感じて「恥じている」ときの語です。人前で気まずいときの「恥ずかしい」は embarrassed です。\nI felt even more embarrassed."],
    ["I coughed for hiding the sound.", "直すとよくなる。「〜するために」と動作の目的を言うときは、for 〜ing ではなく to 〜 を使います。\nI coughed to hide the sound."]
  ],
  "k-nioi": [
    ["Every family’s house smells different, but you don’t notice how your own smells.", "このままでよい。smell を動詞に使い、「家ごとに、ちがうにおいがする」と言っています。your own の後ろには house が省かれています。"],
    ["I came back to home after being away for about ten days.", "直すとよくなる。この home は「家へ」という副詞です。to の意味がもう入っているので、to は付けません。\nI came back home after being away for about ten days."],
    ["When I opened the front door, I felt a smell like old books.", "直すとよくなる。「においを感じる」の動詞は、feel ではなく notice や smell です。\nWhen I opened the front door, I noticed a smell like old books."],
    ["I wondered that I had come to the wrong house.", "意味が変わる。wonder that 〜 は「〜とは驚きだ」と、本当のこととして言う形です。「〜かと思う」は、if でつなぎます。\nI wondered if I had come to the wrong house."],
    ["I couldn’t help to check the name on the door.", "直すとよくなる。「〜せずにはいられない」と言う can’t help の後ろは、to 〜 ではなく 〜ing です。\nI couldn’t help checking the name on the door."]
  ],
  "k-annai": [
    ["Sometimes a stranger asks me how can they get to the station.", "直すとよくなる。how から後ろは、文の一部になっています。疑問文の語順にせず、主語、動詞の順に並べます。\nSometimes a stranger asks me how they can get to the station."],
    ["I teach them the way with great confidence.", "直すとよくなる。teach は、教科ややり方を習わせることです。道を口で教えるのは tell です。\nI tell them the way with great confidence."],
    ["I doubt that they are still walking in the wrong direction.", "意味が変わる。doubt は「〜ではないと思う」なので、もう歩いていないだろう、となります。「〜ではないか」という心配は、I’m afraid で表します。\nI’m afraid that they are still walking in the wrong direction."],
    ["If only I had been honest and said that I had no idea!", "このままでよい。If only 〜! は、I wish 〜 と同じ「〜ならよかったのに」です。過去のことなので had been とし、said の前には had が省かれています。"],
    ["I regret to tell them the wrong way.", "意味が変わる。regret to 〜 は「残念ながら、これから〜する」です。してしまったことを悔やむときは、regret 〜ing です。\nI regret telling them the wrong way."]
  ],
  "k-shimekiri": [
    ["Sometimes I think, “I could do much better work if I had no deadlines.”", "このままでよい。思ったことを “ ” の中に、そのまま書いています。how much better 〜 の語順に迷ったら、この形が確かです。"],
    ["I sometimes wonder how good work I could do without deadlines.", "直すとよくなる。この work は数えない名詞なので、how good work とは言えません。名詞まで続けるときは what です。\nI sometimes wonder what good work I could do without deadlines."],
    ["I have never finished works without deadlines.", "直すとよくなる。works と複数にすると、絵や小説などの「作品」に読まれやすくなります。仕事を 1 つずつ数えるときは job です。\nI have never finished a job that had no deadline."],
    ["What seems to rob our freedom may help us move forward.", "直すとよくなる。rob のすぐ後ろに置くのは、奪われる人です。奪われる物は、of の後ろに置きます。\nWhat seems to rob us of our freedom may help us move forward."],
    ["Deadlines may be encouraging us moving forward.", "直すとよくなる。encourage は、人の後ろに to 〜 を置きます。keep us moving の形と、取り違えやすい語です。\nDeadlines may be encouraging us to move forward."]
  ],
  "k-heiten": [
    ["An old coffee shop in my neighborhood became to close.", "直すとよくなる。become の後ろに to 〜 は置けません。「〜することになった」は、決まった予定と考えて was going to とします。\nAn old coffee shop in my neighborhood was going to close."],
    ["As soon as the notice was put up, a lot of guests came at once.", "直すとよくなる。guest は、おもに、招かれた客やホテルの客です。喫茶店の客は customer と書くほうが確かです。\nAs soon as the notice was put up, a lot of customers came at once."],
    ["If even half people of them had come regularly, the shop might have stayed open.", "直すとよくなる。half のすぐ後ろに people は置けません。half of them や half of the people とします。\nIf even half of them had come regularly, the shop might have stayed open."],
    ["When I heard that it would close, I thought it was wasteful.", "意味が変わる。wasteful は「むだづかいだ」と、お金や物の使い方を責める語です。ここの「惜しい」は、なくなるとさびしいという気持ちです。\nWhen I heard that it would close, I felt sad about losing it."],
    ["I opened that door first time in five years.", "直すとよくなる。「〜ぶりに」と文に足すときは、for the first time in 〜 とします。for と the は落とせません。\nI opened that door for the first time in five years."],
    ["Five years had passed since I last opened that door.", "このままでよい。「五年ぶり」を「最後に開けてから、五年がたっていた」と言いかえています。この last は「最後に」という副詞です。"]
  ],
  "k-home": [
    ["When someone pays me a compliment, I can’t help saying that it was nothing special.", "このままでよい。pay＋人＋a compliment は「人をほめる」です。「つい〜してしまう」を can’t help 〜ing で出しています。"],
    ["I was going to be modest, but my friend did not think so.", "意味が変わる。was going to は「〜する予定だった」と、先のことを言う形です。「〜のつもりでいた」は「そう思っていた」と考えます。\nI thought I was being modest, but my friend did not think so."],
    ["That is the same with doubting their judgment.", "直すとよくなる。「〜と同じ」は the same as 〜 です。「と」につられて with にしがちです。\nThat is the same as doubting their judgment."],
    ["When my friend said that, I lost my words.", "直すとよくなる。「言葉を失う」を 1 語ずつ写した形で、ふつうの英語では使わないので、避けたほうが確かです。be at a loss for words という決まった言い方があります。\nWhen my friend said that, I was at a loss for words."],
    ["I only have to accept a compliment with saying “thank you.”", "直すとよくなる。「〜と言って」と、やり方を言うときは、with ではなく by 〜ing です。\nI only have to accept a compliment by saying “thank you.”"]
  ],
  "k-aikagi": [
    ["I hid a spare key in the garden in case of losing my key.", "直すとよくなる。in case of の後ろは、in case of fire（火事のときは）のように名詞を置くのがふつうで、〜ing は避けたほうが確かです。in case の後ろに文を置きます。\nI hid a spare key in the garden in case I lost my key."],
    ["I hid a spare key somewhere in the garden where no one would think of looking.", "このままでよい。「だれも思いつきそうにない場所」を「だれも探そうと思わない所」と言いかえています。where が場所を受けるので、looking の後ろに in は要りません。"],
    ["Even I could not memorize where I had hidden it.", "意味が変わる。memorize は「（単語や詩を）暗記する」です。前に知っていたことを「思い出す」は remember です。\nEven I could not remember where I had hidden it."],
    ["I could not enter into my house because I had been too careful.", "直すとよくなる。「（建物に）入る」の enter は、すぐ後ろに場所を置きます。enter into は「（話し合いや契約を）始める、結ぶ」です。\nI could not enter my house because I had been too careful."],
    ["I turned over all of stones in the garden.", "直すとよくなる。all of の後ろの名詞には、the や my などが要ります。of のない all the stones でも正しい形です。\nI turned over all of the stones in the garden."]
  ],
  "k-tabi": [
    ["I am often asked by unknown people to take a picture.", "直すとよくなる。unknown people は「世に知られていない人」や「身元のわからない人」と読まれます。「私の知らない人」は、people I don’t know か strangers です。\nI am often asked by people I don’t know to take a picture."],
    ["They must think that I will not escape with their phone.", "直すとよくなる。escape は、おもに、つかまっている所や危ない所から逃げることなので、避けたほうが確かです。物を持って逃げるのは run off with です。\nThey must think that I will not run off with their phone."],
    ["While I was looking back my travel photos, I noticed that I was not in any of them.", "直すとよくなる。look back は「ふり返る」で、見る物の前に at が要ります。\nWhile I was looking back at my travel photos, I noticed that I was not in any of them."],
    ["The other day, I was looking back at my travel photos and realized that I had no pictures of myself from any of my trips.", "このままでよい。pictures of myself は「自分が写っている写真」です。だれが撮ったかを言う pictures I took とは、別の意味です。"],
    ["Nowadays, a picture I took may be hanging on the wall of someone’s house.", "意味が変わる。nowadays は「（昔とちがって）近ごろは」です。「今ごろは、もう」は by now です。\nBy now, a picture I took may be hanging on the wall of someone’s house."]
  ],
  "k-kata": [
    ["He leaned my shoulder and fell asleep.", "直すとよくなる。lean は「もたれる」で、もたれる相手の前に on や against が要ります。\nHe leaned on my shoulder and fell asleep."],
    ["I didn’t want to wake him, so I sat as still as I could and ended up missing my stop.", "このままでよい。「じっとしているうちに乗り過ごした」という成り行きを、end up 〜ing（結局〜することになる）で出しています。この still は「じっとして」という形容詞です。"],
    ["I missed the station I was going to get off.", "直すとよくなる。「その駅で降りる」は get off at the station です。station が前に出ても、at は文の終わりに残します。\nI missed the station I was going to get off at."],
    ["I had no free time to get angry.", "意味が変わる。free time は、仕事や勉強のない「自由に使える時間」なので、忙しかった話に読まれます。ここの「ひま」は、ほんの少しの間のことなので、time だけにします。\nI had no time to get angry."],
    ["At last I became possible to move freely.", "直すとよくなる。「（人が）〜できる」と言うとき、人を possible の主語にはできません。人には able を使います。\nAt last I was able to move freely."]
  ],
  "k-subako": [
    ["My grandfather put up a birdhouse in a tree in our garden three years ago, and it has been empty ever since.", "このままでよい。「鳥はまだ一羽も入っていない」を「それからずっと空だ」と言いかえています。ever since は「その時から今までずっと」なので、現在完了と合います。"],
    ["Yesterday I went out into the garden, my grandfather was cleaning the birdhouse.", "直すとよくなる。コンマだけでは、2 つの文をつなげません。「〜すると」を when で表します。\nWhen I went out into the garden yesterday, my grandfather was cleaning the birdhouse."],
    ["My grandfather was cleaning the empty house on the ladder.", "直すとよくなる。「はしごの上にある空き家」とも読めます。on a ladder は、はしごに上っている人のほうに近づけます。\nMy grandfather was on a ladder, cleaning the empty house."],
    ["Someone must move in when spring comes.", "意味が変わる。move のような動作の前の must は、「〜しなければならない」と読まれます。「きっと〜する」は will surely 〜 です。\nSomeone will surely move in when spring comes."],
    ["He says that a new family will surely move to there.", "直すとよくなる。there は「そこへ」で、to の意味がもう入っています。「引っ越してくる」は move in と言えます。\nHe says that a new family will surely move in."]
  ],
  "k-shinbun": [
    ["Every month a box of vegetables from my grandmother’s garden arrives at our house.", "このままでよい。「送ってくれる」を「届く」と言いかえ、野菜の箱を主語にしています。主語の中心は a box なので、arrives と s が付きます。"],
    ["My grandmother sends us vegetables of her field every month.", "直すとよくなる。「畑の」の「の」を of で写した形です。どこから来た物かは from で表します。\nMy grandmother sends us vegetables from her field every month."],
    ["There are always old newspapers in the space of the box.", "直すとよくなる。the space of the box は「箱の広さ」のように聞こえ、すきまのことだと伝わりません。「野菜と野菜の間」と考えます。\nThere are always old newspapers in the spaces between the vegetables."],
    ["She says that it is for not damaging the vegetables.", "直すとよくなる。for not 〜ing は「〜しなかったことで（しかられる）」のように、わけを言う形です。目的を言うときは to 〜 にし、「野菜を守るため」と考えます。\nShe says that it is to protect the vegetables."],
    ["My mother leaves the vegetables on the entrance.", "直すとよくなる。on だと、入口の上にのせるように読まれます。玄関の中なら in the hall、戸のそばなら by the front door です。\nMy mother leaves the vegetables by the front door."],
    ["She can know the situation of her hometown from the newspapers.", "直すとよくなる。know は「（もう）知っている」です。読んで「わかる」は learn や find out です。the situation は、もめごとなどの情勢に聞こえることがあるので、避けたほうが確かです。\nShe can learn what is going on in her hometown from the newspapers."]
  ],
  "k-kabe": [
    ["Before the day we moved, I took down the calendar.", "意味が変わる。「引っ越しの日より前に」となり、何日前かが決まりません。「前の日」は the day before です。\nThe day before we moved, I took down the calendar."],
    ["I took off the calendar from the kitchen wall.", "直すとよくなる。take off のすぐ後ろには、ぬぐ服や、外すふたなどを置くことが多いので、避けたほうが確かです。かけてある物を外すのは take down です。took the calendar off the wall の形なら使えます。\nI took down the calendar from the kitchen wall."],
    ["We thought that the wall was yellow at first.", "意味が変わる。at first は「はじめのうちは（後で変わった）」です。「もともと」は from the beginning などで表します。\nWe thought that the wall had been yellow from the beginning."],
    ["The color of the wall had been changed little by little.", "意味が変わる。受け身なので、だれかが色を変えていた話に読まれます。ひとりでに変わるときの change は、受け身にしません。\nThe color of the wall had been changing little by little."],
    ["None of us had noticed that the wall was slowly turning yellow.", "このままでよい。「色が変わる」を「黄色くなる」と、くわしく言いかえています。turn＋色で「〜色になる」です。"],
    ["Nobody noticed about the change.", "直すとよくなる。notice は「〜に気づく」で、気づく物をすぐ後ろに置きます。about は付けません。\nNobody noticed the change."]
  ],
  /* ── 自由英作文：文のつくりとつながりだけを見る ── */
  "k-chime": [
    ["(1) It is played to let children know that they should go home before it gets dark.", "このままでよい。It is played と受け身にして、だれが流すかを言わずに、目的の to 〜 につなげています。before の後ろは、これからのことでも現在形です。"],
    ["(1) The music informs children to go home.", "直すとよくなる。inform＋人の後ろに、to 〜 は置けません。「〜するように言う」は tell＋人＋to 〜 です。\nThe music tells children to go home."],
    ["(2) Yes, I think so too.", "意味が変わる。too を付けると「私もあなたと同じ考えです」となります。Emma は、必要だとは言っていません。\nYes, I think so."],
    ["(2) We need it yet.", "直すとよくなる。「まだ必要だ」と、続いていることを言うのは still です。yet は、おもに疑問文や、「まだ〜ない」という文で使います。\nWe still need it."],
    ["(2) We may be not able to use our phones after a big earthquake.", "直すとよくなる。may や can などを使う文では、not をそのすぐ後ろに置きます。\nWe may not be able to use our phones after a big earthquake."]
  ],
  "k-taikutsu": [
    ["I agree this opinion.", "直すとよくなる。agree は、意見や人の前に with が要ります。disagree も同じです。\nI agree with this opinion."],
    ["Boredom is not a waste of time, because it pushes us to try something new.", "このままでよい。「退屈」を名詞の boredom で書き、主語にしています。push＋人＋to 〜 は「人に〜するよううながす」です。"],
    ["When we have nothing to do, we think hardly.", "意味が変わる。hardly は「ほとんど〜ない」という別の語です。「一生けんめいに」は、hard のままの形で使います。\nWhen we have nothing to do, we think hard."],
    ["When I had nothing to do. I started to draw.", "直すとよくなる。When 〜 だけでは、文が終わりません。ピリオドをコンマにして、後ろにつなぎます。\nWhen I had nothing to do, I started to draw."],
    ["Because of I had nothing to do, I read an old book on the shelf.", "直すとよくなる。because of の後ろは名詞です。主語と動詞のある形をつなぐときは、because だけにします。\nBecause I had nothing to do, I read an old book on the shelf."]
  ],
  "k-kimekata": [
    ["We should discuss about the plan until everyone agrees.", "直すとよくなる。discuss は「〜について話し合う」で、about の意味がもう入っています。talk なら about が要ります。\nWe should discuss the plan until everyone agrees."],
    ["It is true that voting is quick, but quick decisions are not always good ones.", "このままでよい。but の後ろで quick をくり返し、相手の言い分にそのまま答えています。ones は decisions の代わりです。"],
    ["Talking takes time, however, everyone can agree in the end.", "直すとよくなる。however は副詞なので、コンマだけで 2 つの文をつなげません。文を分けるか、but を使います。\nTalking takes time. However, everyone can agree in the end."],
    ["Some of my classmates opposed to my idea.", "直すとよくなる。動詞の oppose は、反対する物をすぐ後ろに置きます。to が付くのは were opposed to の形です。\nSome of my classmates opposed my idea."],
    ["After the vote, everyone didn’t help us.", "意味が変わる。「全員が手伝ったわけではない」とも読まれ、手伝った人がいたのかどうかがわかりません。「だれも〜しなかった」は nobody です。\nAfter the vote, nobody helped us."]
  ],
  "k-namae": [
    ["(1) How many times have you introduced yourself?", "意味が変わる。名乗ったのが Oliver になり、後の「みんなが立って名前を言った」とつながりません。\nHow many times have they introduced themselves?"],
    ["(2) I tried to call their names when I talked to them.", "直すとよくなる。call someone’s name は、離れた人に大きな声で呼びかける場面に取られやすいので、避けたほうが確かです。話の中で名前を口にするのは use です。\nI tried to use their names when I talked to them."],
    ["(2) I wrote everyone’s name on my notebook.", "直すとよくなる。on だと、ノートの表紙に書いたように読まれます。中のページに書くのは in です。\nI wrote everyone’s name in my notebook."],
    ["(3) I’d just say, “I’m really sorry, but what was your name again?”", "このままでよい。名前を聞き直すときに、よく使う言い方です。この was は「お名前は何でしたか」と同じで、いまの名前をやわらかく聞いています。"],
    ["(3) You should apologize them and ask their name again.", "直すとよくなる。apologize は、あやまる相手の前に to が要ります。\nYou should apologize to them and ask their name again."],
    ["(3) Don’t mind. Everyone forgets names.", "直すとよくなる。「気にしないで」と人をはげますときは、Don’t worry と言います。Don’t mind だけでは、その意味になりません。\nDon’t worry. Everyone forgets names."]
  ],
  "k-hako": [
    ["First, enter your money into this narrow opening.", "直すとよくなる。enter は「（人が）入る」や「（文字や数を）打ちこむ」です。物を中に入れるのは put です。\nFirst, put your money into this narrow opening."],
    ["The drink will be appeared at the bottom.", "直すとよくなる。appear は「現れる」で、目的語を取らない動詞なので、受け身にできません。\nThe drink will appear at the bottom."],
    ["Drinks are sold here day and night, even when no one is around.", "このままでよい。Drinks を主語にして受け身で書き、「売る人」を言わずにすませています。day and night は「昼も夜も」です。"],
    ["This box is convenient more than a shop.", "直すとよくなる。convenient を比べる形にするときは、more をすぐ前に置きます。\nThis box is more convenient than a shop."],
    ["You are convenient because you do not have to wait.", "意味が変わる。convenient は、物や時や場所が「都合がよい」という語です。you を主語にすると、相手のことを「便利な人だ」と言っているように聞こえます。\nThis box is convenient because you do not have to wait."]
  ],
  "k-nayami": [
    ["When it comes to my own problems, I can’t think as clearly as I do about other people’s.", "このままでよい。When it comes to 〜 は「〜のことになると」です。do は think の代わりで、people’s の後ろには problems が省かれています。"],
    ["We can stay calm about a friend’s problem. On the contrary, we get upset about our own.", "直すとよくなる。On the contrary は、前の文を打ち消して「それどころか」と言う語です。2 つをくらべるときは On the other hand などを使います。\nWe can stay calm about a friend’s problem. On the other hand, we get upset about our own."],
    ["My friend Mika talked me about her problem.", "直すとよくなる。talk は、話す相手の前に to が要ります。すぐ後ろに相手を置けるのは tell です。\nMy friend Mika talked to me about her problem."],
    ["I adviced her to say sorry first.", "直すとよくなる。advice は名詞です。「助言する」という動詞は advise で、つづりがちがいます。\nI advised her to say sorry first."],
    ["I could not say sorry to my brother. That’s why I was angry.", "意味が変わる。That’s why の後ろには、結果が来ます。「あやまれなかった。だから腹が立った」となり、理由と結果が逆です。\nI could not say sorry to my brother. That was because I was angry."]
  ],
  "k-henji": [
    ["How about going to the temple garden by taxi? That way, your grandmother won’t have to walk very far.", "このままでよい。How about 〜ing? は、友だちに案を出すときの言い方です。That way（そうすれば）で、困る点の解決につなげています。"],
    ["I recommend (C) because there is next to the station.", "直すとよくなる。there is 〜 は「〜がある」で、後ろに、ある物の名前が要ります。教室がどこにあるかを言うときは it is です。\nI recommend (C) because it is next to the station."],
    ["If you take a taxi, she must not walk far.", "意味が変わる。must not は「〜してはいけない」です。「〜しなくてよい」は don’t have to で、先のことなら won’t have to です。\nIf you take a taxi, she won’t have to walk far."],
    ["You can arrive the station before five.", "直すとよくなる。arrive は、着く場所の前に at などが要ります。\nYou can arrive at the station before five."],
    ["You need to be back at the station until five.", "意味が変わる。until は「〜までずっと」なので、五時まで駅にいる話に読まれます。「五時までに」という期限は by です。\nYou need to be back at the station by five."],
    ["I hope you and your grandmother will enjoy.", "直すとよくなる。enjoy は、楽しむ物を後ろに置きます。それを言わないなら、have a good time と書けます。\nI hope you and your grandmother will have a good time."]
  ]
};
