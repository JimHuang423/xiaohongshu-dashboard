import { useMemo } from 'react'
import db from '../data/db.json'
import type { Dataset, Note, Tag, CategoryDictionary } from '../types'

/**
 * 数据访问 Hook
 */
export function useNotes() {
  const dataset = db as Dataset

  // tagId → Tag
  const tagMap = useMemo(() => {
    const map = new Map<string, Tag>()
    for (const tag of dataset.tags) map.set(tag.id, tag)
    return map
  }, [dataset.tags])

  // noteId → Tag[]
  const noteTagsMap = useMemo(() => {
    const map = new Map<string, Tag[]>()
    for (const nt of dataset.note_tags) {
      const tag = tagMap.get(nt.tag_id)
      if (!tag) continue
      const list = map.get(nt.note_id)
      if (list) list.push(tag)
      else map.set(nt.note_id, [tag])
    }
    for (const note of dataset.notes) {
      if (!map.has(note.id)) map.set(note.id, [])
    }
    return map
  }, [dataset.note_tags, tagMap])

  // code → CategoryDictionary
  const dictMap = useMemo(() => {
    const map = new Map<string, CategoryDictionary>()
    for (const d of dataset.category_dictionary) map.set(d.code, d)
    return map
  }, [dataset.category_dictionary])

  const getTagsForNote = (noteId: string): Tag[] => noteTagsMap.get(noteId) ?? []

  const getNoteById = (noteId: string): Note | undefined =>
    dataset.notes.find(n => n.id === noteId)

  /** code → 中文名 */
  const getCategoryName = (code: string): string =>
    dictMap.get(code)?.name ?? (code || '—')

  /** 获取某维度的生效中选项 */
  const getActiveOptions = (dimension: '内容结构' | '内容主题'): CategoryDictionary[] =>
    dataset.category_dictionary.filter(d =>
      d.dimension === dimension && !d.expiry_date
    )

  return {
    notes: dataset.notes,
    tags: dataset.tags,
    noteSnapshots: dataset.note_snapshots,
    categoryDictionary: dataset.category_dictionary,
    getTagsForNote,
    getNoteById,
    getCategoryName,
    getActiveOptions,
  }
}
