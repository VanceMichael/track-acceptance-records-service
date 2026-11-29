import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const load = async name => JSON.parse(await readFile(new URL('../samples/' + name, import.meta.url), 'utf8'))
const [data, schema] = await Promise.all([load('records.json'), load('fields.json')])
const row = (table, id) => data[table].find(item => item.id === id)

test('样本字段、记录号及关联表可以独立读取', () => {
  assert.deepEqual(Object.keys(data), Object.keys(schema))
  for (const [table, fields] of Object.entries(schema)) {
    assert.ok(data[table].length > 0)
    const ids = new Set(data[table].map(item => item.id))
    assert.equal(ids.size, data[table].length, table)
    for (const item of data[table]) {
      assert.deepEqual(Object.keys(item), Object.keys(fields), table)
      for (const [key, kind] of Object.entries(fields)) {
        const value = item[key]
        if (value === null) continue
        if (kind === 'int') assert.ok(Number.isSafeInteger(value), table + '.' + key)
        else if (kind.startsWith('@')) assert.ok(row(kind.slice(1), value), table + '.' + key)
        else assert.equal(typeof value, 'string', table + '.' + key)
      }
    }
  }
})

test('关联样本保留来源范围和实际发生顺序', () => {
  assert.ok(row('alignments','AL1').to < row('alignments','AL2').from)
  assert.ok(row('defects','D3').from < row('alignments','AL1').to && row('defects','D3').to > row('alignments','AL1').to)
  assert.ok(row('defects','D3').received > row('handbacks','H3').at)
  assert.equal(row('limits','L3').prior,'L2')
  assert.ok(row('limits','L3').to < row('limits','L2').to)
  assert.ok(row('handbacks','H3').to <= row('patrols','P1').to)
  assert.ok(row('handbacks','H3').from > row('limits','L1').to)
  assert.equal(row('defect_links','DL3').right,'D5')
})

test('迟报缺陷跨越里程对照终点，旧签发和换版接班各有实据', () => {
  const alignment = row('alignments', 'AL1')
  const next = row('alignments', 'AL2')
  const defect = row('defects', 'D3')
  const issued = row('handbacks', 'H3')
  const accepted = row('handbacks', 'H2')
  assert.ok(defect.from < issued.to && issued.to < alignment.to)
  assert.ok(alignment.to < defect.to && defect.to < next.from)
  const mappedStart = alignment.newFrom + defect.from - alignment.from
  assert.ok(accepted.from <= mappedStart && alignment.newTo <= accepted.to)
  assert.ok(issued.at < defect.received && accepted.at < defect.received)
})
