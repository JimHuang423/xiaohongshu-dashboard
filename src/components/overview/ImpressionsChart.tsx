import { useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import type { Note } from '../../types'
import { CHART_COLORS } from '../../utils/constants'
import { formatNumber, formatPercent } from '../../utils/format'

interface ImpressionsChartProps {
  notes: Note[]
  onBarClick?: (noteId: string) => void
}

interface ChartDataItem {
  name: string
  fullTitle: string
  impressions: number
  views: number
  likes: number
  bookmarks: number
  comments: number
  shares: number
  followers: number
  engagement_rate: number
  isPromoted: boolean
  id: string
  date: string
}

const METRIC_OPTIONS: { key: keyof ChartDataItem; label: string; isPercent?: boolean }[] = [
  { key: 'impressions', label: '曝光量' },
  { key: 'views', label: '阅读量' },
  { key: 'likes', label: '点赞数' },
  { key: 'bookmarks', label: '收藏数' },
  { key: 'comments', label: '评论量' },
  { key: 'engagement_rate', label: '互动率', isPercent: true },
]

const TOOLTIP_FIELDS: { key: keyof ChartDataItem; label: string; isPercent?: boolean }[] = [
  { key: 'impressions', label: '曝光' },
  { key: 'views', label: '观看' },
  { key: 'likes', label: '点赞' },
  { key: 'bookmarks', label: '收藏' },
  { key: 'comments', label: '评论' },
  { key: 'shares', label: '转发' },
  { key: 'followers', label: '涨粉' },
]

function CustomTooltip({ active, payload }: {
  active?: boolean
  payload?: { payload: ChartDataItem }[]
}) {
  if (!active || !payload?.[0]) return null
  const data = payload[0].payload

  return (
    <div
      style={{
        backgroundColor: 'white',
        border: '1px solid #E8E8ED',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        fontSize: '13px',
        padding: '10px 14px',
        minWidth: '150px',
      }}
    >
      <p style={{ fontWeight: 600, color: '#1D1D1F', marginBottom: '8px', maxWidth: '220px' }}>
        {data.fullTitle}
      </p>
      {TOOLTIP_FIELDS.map(f => {
        const val = data[f.key] as number
        return (
          <div key={f.key} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', marginBottom: '2px' }}>
            <span style={{ color: '#86868B' }}>{f.label}</span>
            <span style={{ color: '#1D1D1F', fontWeight: 500, textAlign: 'right' }}>
              {formatNumber(val)}
            </span>
          </div>
        )
      })}
    </div>
  )
}

/**
 * 柱状图 — 每篇笔记的指标对比
 * X 轴：发布日期（从早到晚）
 * Y 轴：用户选择的指标
 * 颜色：自然流量蓝色 / 薯条橙色
 */
export default function ImpressionsChart({ notes, onBarClick }: ImpressionsChartProps) {
  const [metric, setMetric] = useState(METRIC_OPTIONS[0])

  const sorted = [...notes].sort(
    (a, b) => a.publish_date.localeCompare(b.publish_date)
  )

  const chartData: ChartDataItem[] = sorted.map(n => ({
    name: n.title.length > 8 ? n.title.slice(0, 8) + '...' : n.title,
    fullTitle: n.title,
    impressions: n.impressions,
    views: n.views,
    likes: n.likes,
    bookmarks: n.bookmarks,
    comments: n.comments,
    shares: n.shares,
    followers: n.followers_gained,
    engagement_rate: n.engagement_rate,
    isPromoted: n.is_promoted,
    id: n.id,
    date: n.publish_date,
  }))

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-apple-tertiary text-sm">
        暂无数据
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-apple-primary">
          笔记{metric.label}对比
        </h3>

        {/* 指标切换器 */}
        <div className="flex items-center gap-0.5 bg-gray-100 rounded-lg p-0.5">
          {METRIC_OPTIONS.map(m => (
            <button
              key={m.key}
              onClick={() => setMetric(m)}
              className={`
                px-2.5 py-1 text-xs font-medium rounded-md transition-all whitespace-nowrap
                ${metric.key === m.key
                  ? 'bg-white text-apple-primary shadow-sm'
                  : 'text-apple-secondary hover:text-apple-primary'
                }
              `}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={chartData}
          margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#E8E8ED" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#86868B' }}
            tickLine={false}
            axisLine={{ stroke: '#D2D2D7' }}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#86868B' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: number) =>
              metric.isPercent ? formatPercent(v) : formatNumber(v)
            }
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey={metric.key}
            radius={[4, 4, 0, 0]}
            cursor="pointer"
            onClick={(entry: { payload?: { id?: string } }) => {
              if (entry?.payload?.id) onBarClick?.(entry.payload.id)
            }}
          >
            {chartData.map(entry => (
              <Cell
                key={entry.id}
                fill={entry.isPromoted ? CHART_COLORS.promoted : CHART_COLORS.natural}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
