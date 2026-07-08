import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useColumnResize } from './useColumnResize'
import type { Note, ColumnDef } from '../types'

const columns: ColumnDef[] = [
  { key: 'title', label: '标题', sortable: true, align: 'left' },
  { key: 'impressions', label: '曝光', sortable: true, align: 'right' },
]

const mockNotes: Note[] = [
  { id: 'n1', title: '短标题', impressions: 100 } as Note,
  { id: 'n2', title: '这是一个比较长的笔记标题需要更多空间', impressions: 999999 } as Note,
]

describe('useColumnResize', () => {
  it('初始状态未全选', () => {
    const { result } = renderHook(() => useColumnResize(mockNotes, columns))
    expect(result.current.selectAll).toBe(false)
  })

  it('toggleSelectAll 切换全选状态', () => {
    const { result } = renderHook(() => useColumnResize(mockNotes, columns))
    act(() => result.current.toggleSelectAll())
    expect(result.current.selectAll).toBe(true)
    act(() => result.current.toggleSelectAll())
    expect(result.current.selectAll).toBe(false)
  })

  it('全选模式下双击任意列 → 适配所有列宽度', () => {
    const { result } = renderHook(() => useColumnResize(mockNotes, columns))
    act(() => result.current.toggleSelectAll())
    expect(result.current.selectAll).toBe(true)

    // 双击「曝光」列间隔
    act(() => result.current.onResizeDoubleClick('impressions'))

    // 全选模式自动退出
    expect(result.current.selectAll).toBe(false)
    // 两列都被设置了宽度
    expect(result.current.columnWidths.title).toBeGreaterThan(0)
    expect(result.current.columnWidths.impressions).toBeGreaterThan(0)
    // 标题列宽度应大于曝光列（因为标题文字更长）
    expect(result.current.columnWidths.title).toBeGreaterThan(result.current.columnWidths.impressions)
  })

  it('非全选模式下双击 → 仅适配当前列', () => {
    const { result } = renderHook(() => useColumnResize(mockNotes, columns))
    act(() => result.current.onResizeDoubleClick('title'))

    expect(result.current.columnWidths.title).toBeGreaterThan(0)
    // 曝光列未被设置
    expect(result.current.columnWidths.impressions).toBeFalsy()
  })
})
