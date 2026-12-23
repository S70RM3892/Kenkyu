/* 国語・理科の共通の入れ物。各教科のファイルが KYOKA.add({...}) を 1 回呼ぶ。形は tools/BRIEF-kyoka.md。
   題を足すファイル（kyoka/<教科id>-<名前>.js）は、教科のファイルの後に読み、KYOKA.more("<教科id>", { causes, problems }) を 1 回呼ぶ。causes は新しい原因だけ（なければ省く） */
const KYOKA = { list: [], add(s) { this.list.push(s); }, more(id, o) { const s = this.list.find(x => x.id === id); Object.assign(s.causes, o.causes); s.problems.push(...o.problems); } };
