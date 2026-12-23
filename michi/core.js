/* 単元の道（初学 → 基礎 → 共テ → 二次）の入れ物。各単元のファイルが MICHI.add({...}) を 1 回呼ぶ。形は tools/BRIEF-michi.md */
const MICHI = { list: [], add(u) { this.list.push(u); } };
