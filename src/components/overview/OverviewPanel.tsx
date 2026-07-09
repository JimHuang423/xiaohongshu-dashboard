import { useMemo } from 'react'
import { useNotes } from '../../hooks/useNotes'
import { useFilteredNotes } from '../../hooks/useFilteredNotes'
import FilterToggle from '../shared/FilterToggle'
import MetricCard from './MetricCard'
import ImpressionsChart from './ImpressionsChart'
import { PROMOTED_FILTER_OPTIONS } from '../../utils/constants'
import { formatNumber, formatPercent } from '../../utils/format'
import type { PromotedFilter } from '../../types'

interface OverviewPanelProps {
  filter: PromotedFilter
  onFilterChange: (filter: string) => void
  onNoteClick: (noteId: string) => void
}

/**
 * 总览看板容器 — 8 指标卡片 + 柱状图 + 薯条过滤
 */
export default function OverviewPanel({ filter, onFilterChange, onNoteClick }: OverviewPanelProps) {
  const { notes } = useNotes()
  const filteredNotes = useFilteredNotes(notes, filter)

  const metrics = useMemo(() => {
    if (filteredNotes.length === 0) {
      return {
        totalImpressions: 0, totalViews: 0, avgEngagement: 0,
        totalLikes: 0, totalBookmarks: 0, totalComments: 0,
        totalShares: 0, totalFollowers: 0,
      }
    }
    const sum = (key: keyof typeof filteredNotes[0]) =>
      filteredNotes.reduce((s, n) => s + (n[key] as number), 0)
    const avgEngagement = filteredNotes.reduce((s, n) => s + n.engagement_rate, 0) / filteredNotes.length

    return {
      totalImpressions: sum('impressions'),
      totalViews: sum('views'),
      avgEngagement,
      totalLikes: sum('likes'),
      totalBookmarks: sum('bookmarks'),
      totalComments: sum('comments'),
      totalShares: sum('shares'),
      totalFollowers: sum('followers_gained'),
    }
  }, [filteredNotes])

  return (
    <section className="space-y-6">
      {/* 过滤 + 指标卡片 */}
      <div className="bg-white rounded-2xl shadow-sm p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-apple-primary">总览</h2>
          <FilterToggle
            options={PROMOTED_FILTER_OPTIONS}
            value={filter}
            onChange={onFilterChange}
          />
        </div>

        {/* 第一行：核心指标 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetricCard label="累计曝光" value={formatNumber(metrics.totalImpressions)} />
          <MetricCard label="累计观看" value={formatNumber(metrics.totalViews)} />
          <MetricCard label="平均互动率" value={formatPercent(Math.round(metrics.avgEngagement * 10) / 10)} />
        </div>

        {/* 第二行：互动指标 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetricCard label="累计点赞" value={formatNumber(metrics.totalLikes)} />
          <MetricCard label="累计收藏" value={formatNumber(metrics.totalBookmarks)} />
          <MetricCard label="累计评论" value={formatNumber(metrics.totalComments)} />
        </div>

        {/* 第三行：传播 + 转化 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetricCard label="累计转发" value={formatNumber(metrics.totalShares)} />
          <MetricCard label="累计涨粉" value={formatNumber(metrics.totalFollowers)} />
        </div>
      </div>

      {/* 柱状图 */}
      <ImpressionsChart notes={filteredNotes} onBarClick={onNoteClick} />
    </section>
  )
}
