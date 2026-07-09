import * as XLSX from 'xlsx'
import type { Note } from '../types'
import { COLUMN_DEFS } from './constants'
import { formatCellValue } from './formatValue'

/** 导出笔记为 Excel (.xlsx) */
export function exportExcel(notes: Note[], filename = '小红书笔记数据.xlsx') {
  const headers = COLUMN_DEFS.map(c => c.label)
  const rows = notes.map(note =>
    COLUMN_DEFS.map(col => formatCellValue(col.key, note))
  )

  const sheetData = [headers, ...rows]
  const ws = XLSX.utils.aoa_to_sheet(sheetData)

  // 自动列宽
  ws['!cols'] = headers.map((_, ci) => {
    const maxLen = Math.max(
      headers[ci].length,
      ...rows.map(r => String(r[ci]).length)
    )
    return { wch: Math.min(maxLen + 4, 36) }
  })

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, '笔记数据')
  XLSX.writeFile(wb, filename)
}

/** 导出笔记为 CSV */
export function exportCSV(notes: Note[], filename = '小红书笔记数据.csv') {
  const headers = COLUMN_DEFS.map(c => c.label)
  const rows = notes.map(note =>
    COLUMN_DEFS.map(col => {
      // CSV 中避免逗号冲突，用引号包裹
      const val = formatCellValue(col.key, note)
      return val.includes(',') || val.includes('"') || val.includes('\n')
        ? `"${val.replace(/"/g, '""')}"`
        : val
    })
  )

  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
  const BOM = '﻿' // Excel 识别中文
  const blob = new Blob([BOM + csv], { type: 'text/csv;charset=utf-8' })
  downloadBlob(blob, filename)
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
