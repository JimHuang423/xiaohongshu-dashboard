import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useFilteredNotes } from './useFilteredNotes'
import type { Note, FilterState } from '../types'

const mockNotes: Note[] = [
  { id: 'n1', title: 'A', is_promoted: true, content_structure_code: 'LIST', content_theme_code: 'PRACTICAL', impressions: 100 } as Note,
  { id: 'n2', title: 'B', is_promoted: false, content_structure_code: 'NARRATIVE', content_theme_code: 'SURVIVAL', impressions: 200 } as Note,
  { id: 'n3', title: 'C', is_promoted: true, content_structure_code: 'LIST', content_theme_code: 'PRACTICAL', impressions: 300 } as Note,
  { id: 'n4', title: 'D', is_promoted: false, content_structure_code: 'PHOTO', content_theme_code: 'SURVIVAL', impressions: 400 } as Note,
]

describe('useFilteredNotes', () => {
  it('全部不筛选', () => {
    const filter: FilterState = { promoted: 'all', structure: '', theme: '' }
    const { result } = renderHook(() => useFilteredNotes(mockNotes, filter))
    expect(result.current).toHaveLength(4)
  })

  it('自然流量', () => {
    const filter: FilterState = { promoted: 'natural', structure: '', theme: '' }
    const { result } = renderHook(() => useFilteredNotes(mockNotes, filter))
    expect(result.current).toHaveLength(2)
    expect(result.current.every(n => !n.is_promoted)).toBe(true)
  })

  it('LIST 结构', () => {
    const filter: FilterState = { promoted: 'all', structure: 'LIST', theme: '' }
    const { result } = renderHook(() => useFilteredNotes(mockNotes, filter))
    expect(result.current).toHaveLength(2)
  })

  it('自然流量 + LIST + PRACTICAL (AND 叠加)', () => {
    const filter: FilterState = { promoted: 'natural', structure: 'LIST', theme: 'PRACTICAL' }
    const { result } = renderHook(() => useFilteredNotes(mockNotes, filter))
    // Only n2 matches natural + LIST? No, n2 is NARRATIVE. Let me check:
    // n1: promoted=true, LIST, PRACTICAL → fails promoted filter
    // n2: promoted=false, NARRATIVE, SURVIVAL → fails structure
    // n3: promoted=true, LIST, PRACTICAL → fails promoted filter
    // n4: promoted=false, PHOTO, SURVIVAL → fails structure and theme
    // All fail → 0 results
    expect(result.current).toHaveLength(0)
  })

  it('空数组', () => {
    const filter: FilterState = { promoted: 'all', structure: '', theme: '' }
    const { result } = renderHook(() => useFilteredNotes([], filter))
    expect(result.current).toHaveLength(0)
  })

  it('仅薯条', () => {
    const filter: FilterState = { promoted: 'promoted', structure: '', theme: '' }
    const { result } = renderHook(() => useFilteredNotes(mockNotes, filter))
    expect(result.current).toHaveLength(2)
    expect(result.current.every(n => n.is_promoted)).toBe(true)
  })
})
