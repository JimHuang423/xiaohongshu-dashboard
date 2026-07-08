import { useNotes } from '../../hooks/useNotes'
import { useFilteredNotes } from '../../hooks/useFilteredNotes'
import { useSortable } from '../../hooks/useSortable'
import { useColumnResize } from '../../hooks/useColumnResize'
import FilterToggle from '../shared/FilterToggle'
import EmptyState from '../shared/EmptyState'
import TableHeader from './TableHeader'
import TableRow from './TableRow'
import { COLUMN_DEFS, PROMOTED_FILTER_OPTIONS } from '../../utils/constants'
import type { PromotedFilter } from '../../types'

interface NotesTableProps {
  filter: PromotedFilter
  onFilterChange: (filter: string) => void
  onNoteClick: (noteId: string) => void
}

/**
 * 笔记明细表容器 — 排序 + 过滤 + 薯条标记 + Excel风格列宽调整
 */
export default function NotesTable({ filter, onFilterChange, onNoteClick }: NotesTableProps) {
  const { notes } = useNotes()
  const filteredNotes = useFilteredNotes(notes, filter)
  const { sorted, config, handleSort } = useSortable(filteredNotes)
  const { columnWidths, selectAll, onResizeStart, onResizeDoubleClick, toggleSelectAll } = useColumnResize(filteredNotes, COLUMN_DEFS)

  return (
    <section className="space-y-4">
      {/* 工具栏 */}
      <div className="flex items-center justify-between">
        <FilterToggle
          options={PROMOTED_FILTER_OPTIONS}
          value={filter}
          onChange={onFilterChange}
        />
        <p className="text-xs text-apple-secondary">
          共 {filteredNotes.length} 篇笔记
        </p>
      </div>

      {/* 表格 */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {sorted.length === 0 ? (
          <EmptyState message="没有符合条件的笔记" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" style={{ tableLayout: 'fixed' }}>
              <TableHeader
                columns={COLUMN_DEFS}
                sortConfig={config}
                onSort={handleSort}
                columnWidths={columnWidths}
                selectAll={selectAll}
                onToggleSelectAll={toggleSelectAll}
                onResizeStart={onResizeStart}
                onResizeDoubleClick={onResizeDoubleClick}
              />
              <tbody>
                {sorted.map(note => (
                  <TableRow
                    key={note.id}
                    note={note}
                    columns={COLUMN_DEFS}
                    columnWidths={columnWidths}
                    onClick={() => onNoteClick(note.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}
