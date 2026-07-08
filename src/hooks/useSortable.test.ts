import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useSortable } from './useSortable'
import type { Note } from '../types'

const mockNotes: Note[] = [
  { id: 'n2', title: 'B笔记', publish_date: '2026-06-10', impressions: 200, is_promoted: false } as Note,
  { id: 'n1', title: 'A笔记', publish_date: '2026-06-01', impressions: 100, is_promoted: true } as Note,
  { id: 'n3', title: 'C笔记', publish_date: '2026-06-20', impressions: 300, is_promoted: false } as Note,
]

describe('useSortable', () => {
  it('初始状态不排序，保持原序', () => {
    const { result } = renderHook(() => useSortable(mockNotes))
    expect(result.current.config.field).toBeNull()
    expect(result.current.sorted).toEqual(mockNotes)
  })

  it('点击列头 → 升序排列', () => {
    const { result } = renderHook(() => useSortable(mockNotes))
    act(() => result.current.handleSort('impressions'))
    expect(result.current.config.field).toBe('impressions')
    expect(result.current.config.direction).toBe('asc')
    expect(result.current.sorted[0].impressions).toBe(100)
    expect(result.current.sorted[2].impressions).toBe(300)
  })

  it('再点同列 → 降序', () => {
    const { result } = renderHook(() => useSortable(mockNotes))
    act(() => result.current.handleSort('impressions'))
    act(() => result.current.handleSort('impressions'))
    expect(result.current.config.direction).toBe('desc')
    expect(result.current.sorted[0].impressions).toBe(300)
  })

  it('第三次点击 → 取消排序', () => {
    const { result } = renderHook(() => useSortable(mockNotes))
    act(() => result.current.handleSort('impressions'))
    act(() => result.current.handleSort('impressions'))
    act(() => result.current.handleSort('impressions'))
    expect(result.current.config.field).toBeNull()
    expect(result.current.sorted).toEqual(mockNotes)
  })

  it('日期列按字符串排序', () => {
    const { result } = renderHook(() => useSortable(mockNotes))
    act(() => result.current.handleSort('publish_date'))
    expect(result.current.sorted[0].publish_date).toBe('2026-06-01')
    expect(result.current.sorted[2].publish_date).toBe('2026-06-20')
  })
})
