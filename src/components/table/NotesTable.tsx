import { useState, useRef, useEffect } from 'react'
import { useNotes } from '../../hooks/useNotes'
import { useFilteredNotes } from '../../hooks/useFilteredNotes'
import { useSortable } from '../../hooks/useSortable'
import { useColumnResize } from '../../hooks/useColumnResize'
import FilterToggle from '../shared/FilterToggle'
import EmptyState from '../shared/EmptyState'
import TableHeader from './TableHeader'
import TableRow from './TableRow'
import { COLUMN_DEFS, PROMOTED_FILTER_OPTIONS } from '../../utils/constants'
import { exportExcel, exportCSV } from '../../utils/exportData'
import type { PromotedFilter } from '../../types'

interface NotesTableProps {
  filter: PromotedFilter
  onFilterChange: (filter: string) => void
  onNoteClick: (noteId: string) => void
}

/**
 * 笔记明细表容器 — 排序 + 过滤 + 薯条标记 + 列宽调整 + 导出
 */
export default function NotesTable({ filter, onFilterChange, onNoteClick }: NotesTableProps) {
  const { notes } = useNotes()
  const filteredNotes = useFilteredNotes(notes, filter)
  const { sorted, config, handleSort } = useSortable(filteredNotes)
  const { columnWidths, selectAll, onResizeStart, onResizeDoubleClick, toggleSelectAll } = useColumnResize(filteredNotes, COLUMN_DEFS)

  // 导出下拉
  const [exportOpen, setExportOpen] = useState(false)
  const exportRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (exportRef.current && !exportRef.current.contains(e.target as Node)) {
        setExportOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <section className="space-y-4">
      {/* 工具栏 */}
      <div className="flex items-center justify-between">
        <FilterToggle
          options={PROMOTED_FILTER_OPTIONS}
          value={filter}
          onChange={onFilterChange}
        />
        <div className="flex items-center gap-3">
          {/* 导出按钮 */}
          <div className="relative" ref={exportRef}>
            <button
              onClick={() => setExportOpen(!exportOpen)}
              disabled={sorted.length === 0}
              className="text-xs font-medium text-apple-secondary hover:text-apple-primary transition-colors disabled:opacity-40"
            >
              导出
            </button>
            {exportOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-apple-divider py-1 z-20 min-w-[100px]">
                <button
                  onClick={() => { exportExcel(sorted); setExportOpen(false) }}
                  className="block w-full text-left px-3 py-1.5 text-xs text-apple-primary hover:bg-gray-50 transition-colors"
                >
                  Excel (.xlsx)
                </button>
                <button
                  onClick={() => { exportCSV(sorted); setExportOpen(false) }}
                  className="block w-full text-left px-3 py-1.5 text-xs text-apple-primary hover:bg-gray-50 transition-colors"
                >
                  CSV (.csv)
                </button>
              </div>
            )}
          </div>

          <p className="text-xs text-apple-secondary">
            共 {filteredNotes.length} 篇笔记
          </p>
        </div>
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
