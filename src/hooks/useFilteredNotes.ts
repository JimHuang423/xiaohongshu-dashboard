import { useMemo } from 'react'
import type { Note, PromotedFilter } from '../types'

/**
 * 薯条过滤 Hook
 */
export function useFilteredNotes(notes: Note[], filter: PromotedFilter): Note[] {
  return useMemo(() => {
    switch (filter) {
      case 'natural':
        return notes.filter(n => !n.is_promoted)
      case 'promoted':
        return notes.filter(n => n.is_promoted)
      default:
        return notes
    }
  }, [notes, filter])
}
