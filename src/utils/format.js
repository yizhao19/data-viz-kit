/** 指标数值格式化：千分位、万/亿缩写、百分比、环比箭头。 */

export function formatNumber(value) {
  if (value == null || Number.isNaN(value)) return '-'
  const abs = Math.abs(value)
  if (abs >= 1e8) return trimZero((value / 1e8).toFixed(2)) + '亿'
  if (abs >= 1e4) return trimZero((value / 1e4).toFixed(2)) + '万'
  return value.toLocaleString('zh-CN', { maximumFractionDigits: 2 })
}

export function formatPercent(ratio, digits = 1) {
  if (ratio == null || Number.isNaN(ratio)) return '-'
  return (ratio * 100).toFixed(digits) + '%'
}

/** 环比变化：返回 { text, direction }，direction 为 up/down/flat 供样式着色。 */
export function formatDelta(current, previous) {
  if (!previous) return { text: '-', direction: 'flat' }
  const ratio = (current - previous) / Math.abs(previous)
  const direction = ratio > 0 ? 'up' : ratio < 0 ? 'down' : 'flat'
  const arrow = direction === 'up' ? '↑' : direction === 'down' ? '↓' : '→'
  return { text: `${arrow} ${formatPercent(Math.abs(ratio))}`, direction }
}

function trimZero(text) {
  return text.replace(/\.?0+$/, '')
}
