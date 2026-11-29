# 巡查覆盖与缺陷处置的区间交工

## 数据约定

所有区间以整数米表示，含起点、不含终点。两个区间只在端点相接时没有重叠。路线对照两端沿用这个约定。assignments 以线路、股道及里程版定位，以下合成资料使用单条线路。alignments 各行给出两版对应的等长区间，未给出对照的米标保留原版。defect_links 是现场人员对两条观察是否同一实体的确认原件。

资料为本地合成记录。JSON 中的 null 表示该来源未给出字段值。字段字典中的 `int` 是整数，`text` 是字符串，`@表名` 是对相应表记录号的引用。

- `alignments` 包含 `id`, `track`, `version`, `from`, `to`, `newVersion`, `newFrom`, `newTo`。
- `assignments` 包含 `id`, `track`, `version`, `from`, `to`, `team`, `shift`。
- `patrols` 包含 `id`, `assignment`, `from`, `to`, `at`, `received`。
- `defects` 包含 `id`, `patrol`, `from`, `to`, `tag`, `at`, `received`。
- `repairs` 包含 `id`, `defect`, `from`, `to`, `contractor`, `kind`, `at`。
- `handbacks` 包含 `id`, `assignment`, `from`, `to`, `kind`, `at`。
- `limits` 包含 `id`, `defect`, `authority`, `from`, `to`, `requestedAt`, `kind`, `prior`。
- `defect_links` 包含 `id`, `left`, `right`, `observer`, `at`, `kind`。

patrols 和 defects 的 received 是送达分钟。limits 来自养护复核席，cleared 引用之前 active 的限制号并可只覆盖部分米标。handbacks.issued 是已签出的交工回执，crewAccepted 是接班确认。

limits 中 authority 对应发出限制或核准解除的人，修缮单位的 repairs 不能代签。

## 使用资料

使用 Node.js 22.23.4。读取资料及检查关联只用 Node.js 自带模块。

```sh
npm ci --offline --ignore-scripts
npm test
npm run sample
```

`npm run sample -- alignments` 只输出指定表。读取程序输出原始资料，可用于本地重放，记录的出现顺序以各来源说明为准。
