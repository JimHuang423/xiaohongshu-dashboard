import type { ColumnDef } from '../types'

/** 笔记明细表列定义 */
export const COLUMN_DEFS: ColumnDef[] = [
  { key: 'title', label: '标题', sortable: true, align: 'left' },
  { key: 'publish_date', label: '发布日期', sortable: true, align: 'left' },
  { key: 'content_structure_code', label: '内容结构', sortable: true, align: 'left' },
  { key: 'content_theme_code', label: '内容主题', sortable: true, align: 'left' },
  { key: 'impressions', label: '曝光', sortable: true, align: 'right' },
  { key: 'views', label: '观看', sortable: true, align: 'right' },
  { key: 'click_rate', label: '点击率', sortable: true, align: 'right' },
  { key: 'engagement_rate', label: '互动率', sortable: true, align: 'right' },
  { key: 'likes', label: '点赞', sortable: true, align: 'right' },
  { key: 'comments', label: '评论', sortable: true, align: 'right' },
  { key: 'bookmarks', label: '收藏', sortable: true, align: 'right' },
  { key: 'shares', label: '分享', sortable: true, align: 'right' },
  { key: 'avg_watch_duration', label: '观看时长(秒)', sortable: true, align: 'right' },
  { key: 'followers_gained', label: '涨粉', sortable: true, align: 'right' },
  { key: 'notes', label: '备注', sortable: false, align: 'left' },
  { key: 'is_promoted', label: '薯条', sortable: true, align: 'center' },
]

/** 图表颜色 */
export const CHART_COLORS = {
  natural: '#0071E3',
  promoted: '#FF9F0A',
}

/** 流量类型筛选选项 */
export const PROMOTED_FILTER_OPTIONS = [
  { value: 'all', label: '全部' },
  { value: 'natural', label: '自然流量' },
  { value: 'promoted', label: '仅薯条' },
] as const
