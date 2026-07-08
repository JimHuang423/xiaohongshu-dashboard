import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useFilteredNotes } from './useFilteredNotes'
import type { Note } from '../types'

const mockNotes: Note[] = [
  { id: 'n1', title: 'A', is_promoted: true, impressions: 100, views: 50 } as Note,
  { id: 'n2', title: 'B', is_promoted: false, impressions: 200, views: 100 } as Note,
  { id: 'n3', title: 'C', is_promoted: true, impressions: 300, views: 150 } as Note,
  { id: 'n4', title: 'D', is_promoted: false, impressions: 400, views: 200 } as Note,
]

describe('useFilteredNotes', () => {
  it('返回全部笔记当 filter="all"', () => {
    const { result } = renderHook(() => useFilteredNotes(mockNotes, 'all'))
    expect(result.current).toHaveLength(4)
  })

  it('只返回自然流量笔记当 filter="natural"', () => {
    const { result } = renderHook(() => useFilteredNotes(mockNotes, 'natural'))
    expect(result.current).toHaveLength(2)
    expect(result.current.every(n => !n.is_promoted)).toBe(true)
  })

  it('只返回薯条笔记当 filter="promoted"', () => {
    const { result } = renderHook(() => useFilteredNotes(mockNotes, 'promoted'))
    expect(result.current).toHaveLength(2)
    expect(result.current.every(n => n.is_promoted)).toBe(true)
  })

  it('无笔记时返回空数组', () => {
    const { result } = renderHook(() => useFilteredNotes([], 'all'))
    expect(result.current).toHaveLength(0)
  })
})
