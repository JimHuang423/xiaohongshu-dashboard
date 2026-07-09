interface MetricCardProps {
  label: string
  value: string
  small?: boolean
}

/**
 * 单个 KPI 指标卡片 — Apple 风格
 * small 模式用于次要指标（更小的字号和内边距）
 */
export default function MetricCard({ label, value, small = false }: MetricCardProps) {
  return (
    <div className={`
      bg-white rounded-xl shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5
      ${small ? 'p-3.5' : 'p-6'}
    `}>
      <p className="text-xs font-medium text-apple-secondary uppercase tracking-wide mb-1.5">
        {label}
      </p>
      <p className={`
        font-bold text-apple-primary tracking-tight
        ${small ? 'text-2xl' : 'text-4xl'}
      `}>
        {value}
      </p>
    </div>
  )
}
