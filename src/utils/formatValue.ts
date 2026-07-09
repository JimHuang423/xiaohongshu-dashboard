import type { Note } from '../types'
import { formatDate } from './format'

/** 将单元格转成导出用的纯文本（无千分位、无百分号格式化） */
export function formatCellValue(key: string, note: Note): string {
  const val = note[key as keyof Note]
  switch (key) {
    case 'publish_date':
      return formatDate(String(val))
    case 'click_rate':
    case 'engagement_rate':
      return `${val}%`
    case 'avg_watch_duration':
      return `${Math.round(val as number)}`
    case 'is_promoted':
      return val ? '是' : '否'
    case 'notes':
      return (val as string) || ''
    case 'full_text':
    case 'cover_image_path':
      return '' // 正文和封面不导出
    default:
      return String(val ?? '')
  }
}
