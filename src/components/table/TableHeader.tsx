import type { ColumnDef, SortConfig } from '../../types'
import SortIndicator from './SortIndicator'

interface TableHeaderProps {
  columns: ColumnDef[]
  sortConfig: SortConfig
  onSort: (field: string) => void
  columnWidths: Record<string, number>
  selectAll: boolean
  onToggleSelectAll: () => void
  onResizeStart: (key: string, e: React.MouseEvent) => void
  onResizeDoubleClick: (key: string) => void
}

/**
 * 可排序列头 — 拖拽调整列宽 + 双击适配 + Excel风格全选
 */
export default function TableHeader({
  columns, sortConfig, onSort,
  columnWidths, selectAll, onToggleSelectAll,
  onResizeStart, onResizeDoubleClick,
}: TableHeaderProps) {
  return (
    <thead>
      <tr className="border-b border-apple-divider">
        {/* 全选角标 — 类似 Excel 的左上角 */}
        <th
          onClick={onToggleSelectAll}
          className={`
            w-8 px-0 py-3 bg-gray-50 border-r border-apple-divider
            cursor-pointer select-none text-center
            transition-colors
            ${selectAll ? 'bg-apple-accent/20 ring-1 ring-inset ring-apple-accent/30' : 'hover:bg-gray-100'}
          `}
          title={selectAll ? '取消全选' : '全选所有列（然后双击任意列间隔一键适配）'}
        >
          <svg
            className={`w-3.5 h-3.5 mx-auto transition-colors ${selectAll ? 'text-apple-accent' : 'text-apple-tertiary'}`}
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <path d="M2 2h4v4H2V2zm0 8h4v4H2v-4zm8-8h4v4h-4V2zm0 8h4v4h-4v-4z" />
          </svg>
        </th>

        {columns.map(col => {
          const width = columnWidths[col.key]
          return (
            <th
              key={col.key}
              onClick={() => col.sortable && onSort(col.key)}
              className={`
                relative px-4 py-3 text-xs font-semibold text-apple-secondary uppercase tracking-wider
                select-none transition-colors
                ${selectAll
                  ? 'bg-apple-accent/15 border-b-2 border-b-apple-accent/40'
                  : 'bg-gray-50'
                }
                ${col.sortable ? 'cursor-pointer hover:text-apple-accent' : ''}
                ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}
              `}
              style={width ? { width, minWidth: width } : undefined}
            >
              <span className="inline-flex items-center">
                {col.label}
                {col.sortable && (
                  <SortIndicator
                    active={sortConfig.field === col.key}
                    direction={sortConfig.direction}
                  />
                )}
              </span>

              {/* 列宽拖拽手柄 */}
              <div
                className={`
                  absolute top-0 right-0 h-full w-2 cursor-col-resize
                  hover:bg-apple-accent/20 transition-colors
                  group
                `}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => onResizeStart(col.key, e)}
                onDoubleClick={(e) => {
                  e.stopPropagation()
                  onResizeDoubleClick(col.key)
                }}
              >
                <div className="absolute right-0 top-2 bottom-2 w-px bg-apple-divider group-hover:bg-apple-accent transition-colors" />
              </div>
            </th>
          )
        })}
      </tr>
    </thead>
  )
}
