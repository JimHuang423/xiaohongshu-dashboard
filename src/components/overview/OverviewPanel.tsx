import { useMemo } from 'react'
import { useNotes } from '../../hooks/useNotes'
import { useFilteredNotes } from '../../hooks/useFilteredNotes'
import FilterDropdown from '../shared/FilterDropdown'
import MetricCard from './MetricCard'
import ImpressionsChart from './ImpressionsChart'
import { PROMOTED_FILTER_OPTIONS } from '../../utils/constants'
import { formatNumber, formatPercent } from '../../utils/format'
import type { FilterState } from '../../types'

interface OverviewPanelProps {
  filter: FilterState
  onFilterChange: (f: FilterState) => void
  onNoteClick: (noteId: string) => void
}

/**
 * 总览看板 — 三层下拉框 + 指标卡片 + 柱状图
 */
export default function OverviewPanel({ filter, onFilterChange, onNoteClick }: OverviewPanelProps) {
  const { notes, getActiveOptions } = useNotes()
  const filteredNotes = useFilteredNotes(notes, filter)

  // ─── 下拉选项计算（全量统计，不受其他下拉影响）───
  const countBy = (key: 'is_promoted' | 'content_structure_code' | 'content_theme_code', val: string | boolean) =>
    notes.filter(n => {
      if (key === 'is_promoted') {
        if (val === true) return n.is_promoted
        if (val === false) return !n.is_promoted
        return true
      }
      return n[key] === val
    }).length

  const promotedOptions = PROMOTED_FILTER_OPTIONS.map(o => ({
    ...o,
    count: o.value === 'all' ? notes.length : o.value === 'natural' ? countBy('is_promoted', false) : countBy('is_promoted', true),
  }))

  const structureOptions = [
    { value: '', label: '全部', count: notes.length },
    ...getActiveOptions('内容结构').map(d => ({
      value: d.code,
      label: d.name,
      count: countBy('content_structure_code', d.code),
    })),
  ]

  const themeOptions = [
    { value: '', label: '全部', count: notes.length },
    ...getActiveOptions('内容主题').map(d => ({
      value: d.code,
      label: d.name,
      count: countBy('content_theme_code', d.code),
    })),
  ]

  const set = (k: keyof FilterState, v: string) =>
    onFilterChange({ ...filter, [k]: v })

  // ─── 聚合指标 ───
  const metrics = useMemo(() => {
    if (filteredNotes.length === 0) {
      return {
        totalImpressions: 0, totalViews: 0, avgEngagement: 0,
        totalLikes: 0, totalBookmarks: 0, totalComments: 0,
      }
    }
    const sum = (key: keyof typeof filteredNotes[0]) =>
      filteredNotes.reduce((s, n) => s + (n[key] as number), 0)
    const avgEngagement = sum('engagement_rate') / filteredNotes.length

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
      <div className="bg-white rounded-2xl shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-apple-primary">总览</h2>
        </div>

        {/* 三层下拉筛选 */}
        <div className="flex flex-wrap items-center gap-2">
          <FilterDropdown label="流量类型" options={promotedOptions} value={filter.promoted} onChange={v => set('promoted', v)} />
          <FilterDropdown label="内容结构" options={structureOptions} value={filter.structure} onChange={v => set('structure', v)} />
          <FilterDropdown label="内容主题" options={themeOptions} value={filter.theme} onChange={v => set('theme', v)} />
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

      <ImpressionsChart notes={filteredNotes} onBarClick={onNoteClick} />
    </section>
  )
}
