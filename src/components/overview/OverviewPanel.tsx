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
 */
export default function OverviewPanel({ filter, onFilterChange, onNoteClick }: OverviewPanelProps) {
  const { notes } = useNotes()
  const filteredNotes = useFilteredNotes(notes, filter)

  const metrics = useMemo(() => {
    if (filteredNotes.length === 0) {
      return { totalImpressions: 0, totalViews: 0, avgEngagement: 0 }
    }
    const totalImpressions = filteredNotes.reduce((s, n) => s + n.impressions, 0)
    const totalViews = filteredNotes.reduce((s, n) => s + n.views, 0)
    const avgEngagement = filteredNotes.reduce((s, n) => s + n.engagement_rate, 0) / filteredNotes.length
    return { totalImpressions, totalViews, avgEngagement }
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetricCard label="累计曝光" value={formatNumber(metrics.totalImpressions)} />
          <MetricCard label="累计观看" value={formatNumber(metrics.totalViews)} />
          <MetricCard label="平均互动率" value={formatPercent(Math.round(metrics.avgEngagement * 10) / 10)} />
        </div>
      </div>

      {/* 柱状图 */}
      <ImpressionsChart notes={filteredNotes} onBarClick={onNoteClick} />
    </section>
  )
}
