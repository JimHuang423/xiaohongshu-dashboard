import { useMemo } from 'react'
import type { Note, FilterState } from '../types'

/**
 * 多层筛选 Hook — promoted + structure + theme (AND 叠加)
 */
export function useFilteredNotes(notes: Note[], filter: FilterState): Note[] {
  return useMemo(() => {
    return notes.filter(n => {
      // 流量类型
      if (filter.promoted === 'natural' && n.is_promoted) return false
      if (filter.promoted === 'promoted' && !n.is_promoted) return false

      // 内容结构
      if (filter.structure && n.content_structure_code !== filter.structure) return false

      // 内容主题
      if (filter.theme && n.content_theme_code !== filter.theme) return false

      return true
    })
  }, [notes, filter])
}
