/**
 * 数字格式化：添加千分位分隔符
 * 12345 → "12,345"
 */
export function formatNumber(n: number): string {
  return n.toLocaleString('zh-CN')
}

/**
 * 百分比格式化：添加 % 后缀
 * 5.2 → "5.2%"
 */
export function formatPercent(n: number): string {
  return `${n}%`
}

/**
 * 日期格式化：YYYY-MM-DD → 中文日期
 * "2026-06-01" → "2026年6月1日"
 */
export function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}

/**
 * 时长格式化：秒 → 可读格式
 * 45.3 → "45秒"
 * 125 → "2分5秒"
 */
export function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${Math.round(seconds)}秒`
  }
  const min = Math.floor(seconds / 60)
  const sec = Math.round(seconds % 60)
  return sec > 0 ? `${min}分${sec}秒` : `${min}分`
}
