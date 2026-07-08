import { useMemo } from 'react'
import db from '../data/db.json'
import type { Dataset, Note, Tag } from '../types'

/**
 * 数据访问 Hook：import JSON 并构建快速查找映射
 */
export function useNotes() {
  const dataset = db as Dataset

  // tagId → Tag 快速查找
  const tagMap = useMemo(() => {
    const map = new Map<string, Tag>()
    for (const tag of dataset.tags) {
      map.set(tag.id, tag)
    }
    return map
  }, [dataset.tags])

  // noteId → Tag[] 快速查找
  const noteTagsMap = useMemo(() => {
    const map = new Map<string, Tag[]>()
    for (const nt of dataset.note_tags) {
      const tag = tagMap.get(nt.tag_id)
      if (!tag) continue
      const list = map.get(nt.note_id)
      if (list) {
        list.push(tag)
      } else {
        map.set(nt.note_id, [tag])
      }
    }
    // 没有标签的笔记也初始化空数组
    for (const note of dataset.notes) {
      if (!map.has(note.id)) {
        map.set(note.id, [])
      }
    }
    return map
  }, [dataset.note_tags, tagMap])

  const getTagsForNote = (noteId: string): Tag[] =>
    noteTagsMap.get(noteId) ?? []

  const getNoteById = (noteId: string): Note | undefined =>
    dataset.notes.find(n => n.id === noteId)

  return {
    notes: dataset.notes,
    tags: dataset.tags,
    noteSnapshots: dataset.note_snapshots,
    getTagsForNote,
    getNoteById,
  }
}
