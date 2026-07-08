interface MetricCardProps {
  label: string
  value: string
}

/**
 * 单个 KPI 指标卡片 — Apple 风格
 */
export default function MetricCard({ label, value }: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 transition-all hover:shadow-md hover:-translate-y-0.5">
      <p className="text-xs font-medium text-apple-secondary uppercase tracking-wide mb-2">
        {label}
      </p>
      <p className="text-4xl font-bold text-apple-primary tracking-tight">
        {value}
      </p>
    </div>
  )
}
