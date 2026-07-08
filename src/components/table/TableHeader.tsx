import type { ColumnDef, SortConfig } from '../../types'
import SortIndicator from './SortIndicator'

interface TableHeaderProps {
  columns: ColumnDef[]
  sortConfig: SortConfig
  onSort: (field: string) => void
}

/**
 * 可排序列头
 */
export default function TableHeader({ columns, sortConfig, onSort }: TableHeaderProps) {
  return (
    <thead>
      <tr className="border-b border-apple-divider">
        {columns.map(col => (
          <th
            key={col.key}
            onClick={() => col.sortable && onSort(col.key)}
            className={`
              px-4 py-3 text-xs font-semibold text-apple-secondary uppercase tracking-wider
              bg-gray-50 select-none
              ${col.sortable ? 'cursor-pointer hover:text-apple-accent transition-colors' : ''}
              ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}
            `}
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
          </th>
        ))}
      </tr>
    </thead>
  )
}
