import { useNotes } from '../../hooks/useNotes'
import { useFilteredNotes } from '../../hooks/useFilteredNotes'
import { useSortable } from '../../hooks/useSortable'
import { useColumnResize } from '../../hooks/useColumnResize'
import FilterDropdown from '../shared/FilterDropdown'
import EmptyState from '../shared/EmptyState'
import TableHeader from './TableHeader'
import TableRow from './TableRow'
import { COLUMN_DEFS, PROMOTED_FILTER_OPTIONS } from '../../utils/constants'
import { exportExcel, exportCSV } from '../../utils/exportData'
import { useState, useRef, useEffect } from 'react'
import type { FilterState } from '../../types'

interface NotesTableProps {
  filter: FilterState
  onFilterChange: (f: FilterState) => void
  onNoteClick: (noteId: string) => void
}

/**
 * 笔记明细表容器 — 三层筛选 + 排序 + 列宽 + 导出
 */
export default function NotesTable({ filter, onFilterChange, onNoteClick }: NotesTableProps) {
  const { notes, getActiveOptions, getCategoryName } = useNotes()
  const filteredNotes = useFilteredNotes(notes, filter)
  const { sorted, config, handleSort } = useSortable(filteredNotes)
  const { columnWidths, selectAll, onResizeStart, onResizeDoubleClick, toggleSelectAll } = useColumnResize(filteredNotes, COLUMN_DEFS)

  // ─── 下拉选项 ───
  const countBy = (key: 'is_promoted' | 'content_structure_code' | 'content_theme_code', val: string | boolean) =>
    notes.filter(n => {
      if (key === 'is_promoted') {
        if (val === true) return n.is_promoted
        if (val === false) return !n.is_promoted
        return true
      }
      return n[key] === val
    }).length

  const promotedOptions = PROMOTED_FILTER_OPTIONS.map(o => ({
    ...o,
    count: o.value === 'all' ? notes.length : o.value === 'natural' ? countBy('is_promoted', false) : countBy('is_promoted', true),
  }))

  const structureOptions = [
    { value: '', label: '全部', count: notes.length },
    ...getActiveOptions('内容结构').map(d => ({
      value: d.code, label: d.name, count: countBy('content_structure_code', d.code),
    })),
  ]

  const themeOptions = [
    { value: '', label: '全部', count: notes.length },
    ...getActiveOptions('内容主题').map(d => ({
      value: d.code, label: d.name, count: countBy('content_theme_code', d.code),
    })),
  ]

  const set = (k: keyof FilterState, v: string) =>
    onFilterChange({ ...filter, [k]: v })

  // ─── 导出下拉 ───
  const [exportOpen, setExportOpen] = useState(false)
  const exportRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (exportRef.current && !exportRef.current.contains(e.target as Node)) setExportOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <section className="space-y-4">
      {/* 工具栏 */}
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <FilterDropdown label="流量类型" options={promotedOptions} value={filter.promoted} onChange={v => set('promoted', v)} />
          <FilterDropdown label="内容结构" options={structureOptions} value={filter.structure} onChange={v => set('structure', v)} />
          <FilterDropdown label="内容主题" options={themeOptions} value={filter.theme} onChange={v => set('theme', v)} />
        </div>

        <div className="flex items-center gap-3">
          <div className="relative" ref={exportRef}>
            <button onClick={() => setExportOpen(!exportOpen)} disabled={sorted.length === 0}
              className="text-xs font-medium text-apple-secondary hover:text-apple-primary transition-colors disabled:opacity-40">
              导出
            </button>
            {exportOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-apple-divider py-1 z-20 min-w-[100px]">
                <button onClick={() => { exportExcel(sorted); setExportOpen(false) }}
                  className="block w-full text-left px-3 py-1.5 text-xs text-apple-primary hover:bg-gray-50">Excel (.xlsx)</button>
                <button onClick={() => { exportCSV(sorted); setExportOpen(false) }}
                  className="block w-full text-left px-3 py-1.5 text-xs text-apple-primary hover:bg-gray-50">CSV (.csv)</button>
              </div>
            )}
          </div>
          <p className="text-xs text-apple-secondary">共 {filteredNotes.length} 篇笔记</p>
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
                columns={COLUMN_DEFS} sortConfig={config} onSort={handleSort}
                columnWidths={columnWidths} selectAll={selectAll}
                onToggleSelectAll={toggleSelectAll} onResizeStart={onResizeStart}
                onResizeDoubleClick={onResizeDoubleClick}
              />
              <tbody>
                {sorted.map(note => (
                  <TableRow key={note.id} note={note} columns={COLUMN_DEFS}
                    columnWidths={columnWidths} getCategoryName={getCategoryName} onClick={() => onNoteClick(note.id)}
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
