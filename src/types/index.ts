// ============ 核心数据模型 ============

/** 笔记主表 */
export interface Note {
  id: string
  title: string
  publish_date: string
  impressions: number
  views: number
  click_rate: number
  engagement_rate: number
  likes: number
  comments: number
  bookmarks: number
  shares: number
  avg_watch_duration: number
  followers_gained: number
  notes: string
  is_promoted: boolean
  full_text: string
  cover_image_path: string | null
  // v2 新增：双维度分类
  content_structure_code: string   // '' 表示未分类
  content_theme_code: string       // '' 表示未分类
  theme_note: string               // 混合分类备注
}

/** 标签表 */
export interface Tag {
  id: string
  name: string
}

/** 笔记-标签多对多关联 */
export interface NoteTag {
  note_id: string
  tag_id: string
}

/** 笔记快照表（预留） */
export interface NoteSnapshot {
  id: string
  note_id: string
  snapshot_date: string
  impressions: number
  views: number
  likes: number
  comments: number
  bookmarks: number
  shares: number
  followers_gained: number
}

/** 分类字典表 */
export interface CategoryDictionary {
  dimension: '内容结构' | '内容主题'
  code: string          // PK
  name: string          // 中文名
  description: string
  effective_date: string
  expiry_date: string | null
}

/** 数据集顶层结构 */
export interface Dataset {
  notes: Note[]
  tags: Tag[]
  note_tags: NoteTag[]
  note_snapshots: NoteSnapshot[]
  category_dictionary: CategoryDictionary[]
}

// ============ UI 状态类型 ============

export type ActiveTab = 'overview' | 'table'

/** 三层筛选状态 */
export interface FilterState {
  promoted: 'all' | 'natural' | 'promoted'
  structure: string    // '' = 全部
  theme: string        // '' = 全部
}

export type SortDirection = 'asc' | 'desc'

export interface SortConfig {
  field: string | null
  direction: SortDirection
}

export interface ColumnDef {
  key: string
  label: string
  sortable: boolean
  align: 'left' | 'right' | 'center'
}
