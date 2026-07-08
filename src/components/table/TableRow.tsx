import type { Note, ColumnDef } from '../../types'
import { formatDate, formatNumber, formatPercent } from '../../utils/format'

interface TableRowProps {
  note: Note
  columns: ColumnDef[]
  onClick: () => void
}

/**
 * 表格单行 — 薯条笔记特殊样式
 */
export default function TableRow({ note, columns, onClick }: TableRowProps) {
  return (
    <tr
      onClick={onClick}
      className={`
        border-b border-apple-divider-subtle cursor-pointer transition-colors
        ${note.is_promoted
          ? 'bg-apple-promoted hover:bg-apple-promoted-hover border-l-2 border-l-apple-warning'
          : 'bg-white hover:bg-gray-50 border-l-2 border-l-transparent'
        }
      `}
    >
      {columns.map(col => {
        const raw = note[col.key as keyof Note]
        const display = formatCell(col.key, note)
        return (
          <td
            key={col.key}
            className={`
              px-4 py-3 text-sm text-apple-primary whitespace-nowrap
              ${col.align === 'right' ? 'text-right tabular-nums' : ''}
              ${col.align === 'center' ? 'text-center' : ''}
              ${col.key === 'title' ? 'max-w-[200px] truncate' : ''}
            `}
            title={col.key === 'title' || col.key === 'notes' ? String(raw) : undefined}
          >
            {col.key === 'title' && note.is_promoted && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-apple-warning/15 text-apple-warning mr-1.5 align-middle">
                薯条
              </span>
            )}
            {display}
          </td>
        )
      })}
    </tr>
  )
}

/** 根据列 key 渲染格式化后的单元格内容 */
function formatCell(key: string, note: Note): string {
  switch (key) {
    case 'publish_date':
      return formatDate(note.publish_date)
    case 'click_rate':
    case 'engagement_rate':
      return formatPercent(note[key as 'click_rate' | 'engagement_rate'])
    case 'impressions':
    case 'views':
    case 'likes':
    case 'comments':
    case 'bookmarks':
    case 'shares':
    case 'followers_gained':
      return formatNumber(note[key as keyof Note] as number)
    case 'avg_watch_duration':
      return `${Math.round(note.avg_watch_duration)}秒`
    case 'is_promoted':
      return note.is_promoted ? '是' : '否'
    case 'title':
      return note.title
    case 'notes':
      return note.notes || '—'
    default:
      return String(note[key as keyof Note] ?? '')
  }
}
