import { useState, useCallback, useRef, useEffect } from 'react'
import type { Note, ColumnDef } from '../types'

/** 测量文本像素宽度 */
function measureText(text: string, fontSize: number = 14): number {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return text.length * fontSize * 0.6
  ctx.font = `${fontSize}px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif`
  return ctx.measureText(text).width
}

/** 列头默认最小宽度 */
const MIN_WIDTH: Record<string, number> = {
  title: 140,
  publish_date: 100,
  notes: 80,
  is_promoted: 56,
}
const DEFAULT_MIN = 64
const PADDING = 48 // 列头 padding + 排序箭头 + 拖拽手柄空间

export function useColumnResize(notes: Note[], columns: ColumnDef[]) {
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({})
  const [selectAll, setSelectAll] = useState(false)
  const resizingRef = useRef<{ key: string; startX: number; startWidth: number } | null>(null)

  // 鼠标移动
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const r = resizingRef.current
    if (!r) return
    const delta = e.clientX - r.startX
    const newWidth = Math.max(MIN_WIDTH[r.key] ?? DEFAULT_MIN, r.startWidth + delta)
    setColumnWidths(prev => ({ ...prev, [r.key]: newWidth }))
  }, [])

  // 鼠标释放
  const handleMouseUp = useCallback(() => {
    if (resizingRef.current) {
      resizingRef.current = null
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
  }, [])

  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [handleMouseMove, handleMouseUp])

  // 开始拖拽
  const onResizeStart = useCallback((key: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const currentWidth = columnWidths[key] ?? 0
    resizingRef.current = { key, startX: e.clientX, startWidth: currentWidth || getDefaultWidth(key, notes, columns) }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }, [columnWidths, notes, columns])

  // 双击自适配（全选模式下适配全部，否则只适配当前列）
  const onResizeDoubleClick = useCallback((key: string) => {
    if (selectAll) {
      // Excel 风格：全选状态下双击任意列间隔 → 适配所有列
      setColumnWidths(prev => {
        const next = { ...prev }
        for (const col of columns) {
          const maxWidth = getAutoFitWidth(col.key, notes, columns)
          next[col.key] = Math.max(MIN_WIDTH[col.key] ?? DEFAULT_MIN, maxWidth)
        }
        return next
      })
      setSelectAll(false)
    } else {
      const maxWidth = getAutoFitWidth(key, notes, columns)
      setColumnWidths(prev => ({ ...prev, [key]: Math.max(MIN_WIDTH[key] ?? DEFAULT_MIN, maxWidth) }))
    }
  }, [selectAll, notes, columns])

  // 切换全选模式
  const toggleSelectAll = useCallback(() => {
    setSelectAll(prev => !prev)
  }, [])

  return { columnWidths, selectAll, onResizeStart, onResizeDoubleClick, toggleSelectAll }
}

/** 获取列默认宽度 */
function getDefaultWidth(key: string, notes: Note[], columns: ColumnDef[]): number {
  return Math.max(MIN_WIDTH[key] ?? DEFAULT_MIN, getAutoFitWidth(key, notes, columns))
}

/** 计算列自适配宽度（包含内容 + 列标题） */
function getAutoFitWidth(key: string, notes: Note[], columns: ColumnDef[]): number {
  let maxW = 0

  // 列标题宽度（用稍大字重测量）
  const colDef = columns.find(c => c.key === key)
  const headerW = measureText(colDef?.label ?? key, 12) + PADDING + 16
  if (headerW > maxW) maxW = headerW

  // 内容宽度
  for (const note of notes) {
    const text = getCellText(key, note)
    const w = measureText(text) + PADDING
    if (w > maxW) maxW = w
  }
  return Math.ceil(maxW)
}

/** 获取单元格文本 */
function getCellText(key: string, note: Note): string {
  switch (key) {
    case 'publish_date': {
      const d = new Date(note.publish_date)
      return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
    }
    case 'click_rate':
      return `${note.click_rate}%`
    case 'engagement_rate':
      return `${note.engagement_rate}%`
    case 'impressions':
      return note.impressions.toLocaleString('zh-CN')
    case 'views':
      return note.views.toLocaleString('zh-CN')
    case 'likes':
      return note.likes.toLocaleString('zh-CN')
    case 'comments':
      return note.comments.toLocaleString('zh-CN')
    case 'bookmarks':
      return note.bookmarks.toLocaleString('zh-CN')
    case 'shares':
      return note.shares.toLocaleString('zh-CN')
    case 'followers_gained':
      return note.followers_gained.toLocaleString('zh-CN')
    case 'avg_watch_duration':
      return `${Math.round(note.avg_watch_duration)}秒`
    case 'is_promoted':
      return note.is_promoted ? '是' : '否'
    case 'title':
      return note.title
    case 'notes':
      return note.notes || '—'
    default:
      return ''
  }
}
