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
 * 总览看板容器 — 指标卡片 + 柱状图 + 薯条过滤
 * 布局：核心指标大字突出 + 次要指标小字，确保一屏可见
 */
export default function OverviewPanel({ filter, onFilterChange, onNoteClick }: OverviewPanelProps) {
  const { notes } = useNotes()
  const filteredNotes = useFilteredNotes(notes, filter)

  const metrics = useMemo(() => {
    if (filteredNotes.length === 0) {
      return {
        totalImpressions: 0, totalViews: 0, avgEngagement: 0,
        totalLikes: 0, totalBookmarks: 0, totalComments: 0,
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
    }
  }, [filteredNotes])

  return (
    <section className="space-y-3">
      {/* 过滤 + 指标卡片 */}
      <div className="bg-white rounded-2xl shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-apple-primary">总览</h2>
          <FilterToggle
            options={PROMOTED_FILTER_OPTIONS}
            value={filter}
            onChange={onFilterChange}
          />
        </div>

        {/* 核心指标：大字突出 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <MetricCard label="累计曝光" value={formatNumber(metrics.totalImpressions)} />
          <MetricCard label="累计观看" value={formatNumber(metrics.totalViews)} />
          <MetricCard label="平均互动率" value={formatPercent(Math.round(metrics.avgEngagement * 10) / 10)} />
        </div>

        {/* 次要指标：小字 */}
        <div className="grid grid-cols-3 gap-3">
          <MetricCard label="累计点赞" value={formatNumber(metrics.totalLikes)} small />
          <MetricCard label="累计收藏" value={formatNumber(metrics.totalBookmarks)} small />
          <MetricCard label="累计评论" value={formatNumber(metrics.totalComments)} small />
        </div>
      </div>

      {/* 柱状图 */}
      <ImpressionsChart notes={filteredNotes} onBarClick={onNoteClick} />
    </section>
  )
}
