import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatNumber, formatPercent, formatDelta } from '../src/utils/format.js'

test('formatNumber 缩写万与亿', () => {
  assert.equal(formatNumber(128540), '12.85万')
  assert.equal(formatNumber(320000000), '3.2亿')
  assert.equal(formatNumber(8632), '8,632')
  assert.equal(formatNumber(null), '-')
})

test('formatPercent 与 formatDelta', () => {
  assert.equal(formatPercent(0.046), '4.6%')
  assert.deepEqual(formatDelta(110, 100), { text: '↑ 10.0%', direction: 'up' })
  assert.equal(formatDelta(90, 100).direction, 'down')
  assert.equal(formatDelta(100, 0).text, '-')
})
