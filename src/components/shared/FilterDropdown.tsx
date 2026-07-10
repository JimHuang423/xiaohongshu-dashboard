import { useState, useRef, useEffect } from 'react'

interface FilterDropdownProps {
  label: string
  options: { value: string; label: string; count: number }[]
  value: string
  onChange: (value: string) => void
}

/**
 * 筛选下拉框 — 每个选项显示名称 + 篇数统计
 */
export default function FilterDropdown({ label, options, value, onChange }: FilterDropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const selected = options.find(o => o.value === value)
  const displayLabel = selected?.label ?? '全部'

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg
          bg-gray-100 hover:bg-gray-200 text-apple-primary transition-colors"
      >
        <span className="text-apple-secondary">{label}:</span>
        <span>{displayLabel}</span>
        <svg className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} viewBox="0 0 10 6">
          <path d="M0 0l5 6 5-6z" fill="currentColor" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1 z-20 bg-white rounded-lg shadow-lg border border-apple-divider py-1 min-w-[180px] max-h-[300px] overflow-y-auto">
          {options.map(opt => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false) }}
              className={`
                w-full flex items-center justify-between px-3 py-1.5 text-xs transition-colors
                ${opt.value === value
                  ? 'bg-apple-accent/10 text-apple-accent font-medium'
                  : 'text-apple-primary hover:bg-gray-50'
                }
              `}
            >
              <span>{opt.label}</span>
              <span className="text-apple-tertiary ml-2">({opt.count})</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
