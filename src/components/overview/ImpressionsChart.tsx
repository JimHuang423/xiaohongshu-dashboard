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
import { formatNumber } from '../../utils/format'

interface ImpressionsChartProps {
  notes: Note[]
  onBarClick?: (noteId: string) => void
}

/**
 * 曝光量柱状图 — 每篇笔记的曝光对比
 * X 轴：发布日期（从早到晚）
 * Y 轴：曝光量
 * 颜色：自然流量蓝色 / 薯条橙色
 */
export default function ImpressionsChart({ notes, onBarClick }: ImpressionsChartProps) {
  const sorted = [...notes].sort(
    (a, b) => a.publish_date.localeCompare(b.publish_date)
  )

  const chartData = sorted.map(n => ({
    name: n.title.length > 8 ? n.title.slice(0, 8) + '...' : n.title,
    fullTitle: n.title,
    impressions: n.impressions,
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
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-sm font-semibold text-apple-primary mb-4">
        笔记曝光量对比
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={chartData}
          margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
          onClick={(data) => {
            const payload = (data as { activePayload?: { payload?: { id?: string } }[] })?.activePayload
            if (payload?.[0]?.payload?.id) {
              onBarClick?.(payload[0].payload.id)
            }
          }}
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
            tickFormatter={(v: number) => formatNumber(v)}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #E8E8ED',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              fontSize: '13px',
            }}
            formatter={(value) => [formatNumber(Number(value)), '曝光']}
            labelFormatter={(label) => {
              const found = chartData.find(d => d.date === String(label))
              return found?.fullTitle ?? String(label)
            }}
          />
          <Bar dataKey="impressions" radius={[4, 4, 0, 0]} cursor="pointer">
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
