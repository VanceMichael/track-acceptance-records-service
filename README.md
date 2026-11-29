# 巡查覆盖与缺陷处置的区间交工

## 数据约定

里程用闭开整数米区间，编号按线路及轨道分别解释。里程版换算表只覆盖列出的区间，长度不保证等值。巡查现场、维修单位与复核席独立上报。from 与 to 使用记录所属版本的米数。

资料为本地合成记录。表与表通过各自辖域的标识关联，缺失值用 JSON `null` 表示。字段字典里的 `int` 表示整数，`text` 表示字符串，`@表名` 表示引用对应表的一条记录。

- `alignments` 包含 `id`, `track`, `version`, `from`, `to`, `newVersion`, `newFrom`, `newTo`。
- `assignments` 包含 `id`, `track`, `version`, `from`, `to`, `team`, `shift`。
- `patrols` 包含 `id`, `assignment`, `from`, `to`, `at`, `received`。
- `defects` 包含 `id`, `patrol`, `from`, `to`, `tag`, `at`, `received`。
- `repairs` 包含 `id`, `defect`, `from`, `to`, `contractor`, `kind`, `at`。
- `handbacks` 包含 `id`, `assignment`, `from`, `to`, `kind`, `at`。
- `limits` 包含 `id`, `defect`, `authority`, `from`, `to`, `requestedAt`, `kind`。

对照区段端点采用相同精度，同一条对照行写明换算前后等长的有效区段，例如 AL1。规范没有给定的旧区间保留原位置与待核标记。limits 是复核席独立发出的限制与解除事实。

## 使用资料

使用 Node.js 22.23.4。读取资料及检查关联只用 Node.js 自带模块。

```sh
npm ci --offline --ignore-scripts
npm test
npm run sample
```

`npm run sample -- alignments` 只输出指定表。读取程序输出原始资料，可用于本地重放，记录的出现顺序以各来源说明为准。
