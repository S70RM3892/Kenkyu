/* 国語・理科・地歴の共通の入れ物。各教科のファイルが KYOKA.add({...}) を 1 回呼ぶ。形は tools/BRIEF-kyoka.md */
const KYOKA = { list: [], add(s) { this.list.push(s); } };
