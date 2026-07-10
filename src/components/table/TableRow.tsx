import type { Note, ColumnDef } from '../../types'
import { formatDate, formatNumber, formatPercent } from '../../utils/format'

interface TableRowProps {
  note: Note
  columns: ColumnDef[]
  columnWidths: Record<string, number>
  onClick: () => void
  getCategoryName?: (code: string) => string
}

/**
 * 表格单行 — 薯条笔记特殊样式 + 内容分类
 */
export default function TableRow({ note, columns, columnWidths, onClick, getCategoryName }: TableRowProps) {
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
      {/* 全选角标占位 */}
      <td className="w-8 border-r border-apple-divider-subtle" />

      {columns.map(col => {
        const display = formatCell(col.key, note, getCategoryName)
        const width = columnWidths[col.key]
        const isTruncate = col.key === 'title' || col.key === 'notes'
        return (
          <td
            key={col.key}
            className={`
              px-4 py-3 text-sm text-apple-primary
              ${col.align === 'right' ? 'text-right tabular-nums' : ''}
              ${col.align === 'center' ? 'text-center' : ''}
            `}
            style={width ? { width, maxWidth: width } : undefined}
            title={isTruncate ? String(display) : undefined}
          >
            <div className={isTruncate ? 'truncate' : ''}>
              {col.key === 'title' && note.is_promoted && (
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-apple-warning/15 text-apple-warning mr-1.5 align-middle">
                  薯条
                </span>
              )}
              {display}
            </div>
          </td>
        )
      })}
    </tr>
  )
}

/** 根据列 key 渲染格式化后的单元格内容 */
function formatCell(key: string, note: Note, getName?: (code: string) => string): string {
  switch (key) {
    case 'publish_date': return formatDate(note.publish_date)
    case 'click_rate': case 'engagement_rate':
      return formatPercent(note[key as 'click_rate' | 'engagement_rate'])
    case 'impressions': case 'views': case 'likes': case 'comments':
    case 'bookmarks': case 'shares': case 'followers_gained':
      return formatNumber(note[key as keyof Note] as number)
    case 'avg_watch_duration': return `${Math.round(note.avg_watch_duration)}秒`
    case 'is_promoted': return note.is_promoted ? '是' : '否'
    case 'title': return note.title
    case 'content_structure_code':
      return getName ? getName(note.content_structure_code) : note.content_structure_code || '—'
    case 'content_theme_code':
      return getName ? getName(note.content_theme_code) : note.content_theme_code || '—'
    case 'notes': {
      let text = note.notes || '—'
      // 混合体/混合主题时追加 theme_note
      if (note.theme_note) {
        text = text === '—' ? note.theme_note : `${text} / ${note.theme_note}`
      }
      return text
    }
    default: return String(note[key as keyof Note] ?? '')
  }
}
