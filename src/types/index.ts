// ============ 核心数据模型 ============

/** 笔记主表 */
export interface Note {
  id: string                      // UUID
  title: string
  publish_date: string            // "YYYY-MM-DD"
  impressions: number             // 曝光
  views: number                   // 观看
  click_rate: number              // 点击率（百分比数值，如 5.2）
  engagement_rate: number         // 互动率（百分比数值）
  likes: number
  comments: number
  bookmarks: number               // 收藏
  shares: number                  // 分享
  avg_watch_duration: number      // 平均观看时长（秒）
  followers_gained: number        // 涨粉
  notes: string                   // 备注
  is_promoted: boolean            // 是否投放薯条
  full_text: string               // 完整正文文案
  cover_image_path: string | null // 预留：封面图片路径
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

/** 笔记快照表（预留，v1 仅建表结构） */
export interface NoteSnapshot {
  id: string
  note_id: string
  snapshot_date: string           // "YYYY-MM-DD"
  impressions: number
  views: number
  likes: number
  comments: number
  bookmarks: number
  shares: number
  followers_gained: number
}

/** 数据集顶层结构 */
export interface Dataset {
  notes: Note[]
  tags: Tag[]
  note_tags: NoteTag[]
  note_snapshots: NoteSnapshot[]
}

// ============ UI 状态类型 ============

export type ActiveTab = 'overview' | 'table'

export type PromotedFilter = 'all' | 'natural' | 'promoted'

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
