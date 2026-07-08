interface FilterToggleProps {
  options: readonly { value: string; label: string }[]
  value: string
  onChange: (value: string) => void
}

/**
 * 分段控制器 — 用于薯条过滤（全部/自然/仅薯条）
 */
export default function FilterToggle({ options, value, onChange }: FilterToggleProps) {
  return (
    <div className="inline-flex rounded-lg bg-gray-100 p-0.5" role="radiogroup">
      {options.map(opt => (
        <button
          key={opt.value}
          role="radio"
          aria-checked={value === opt.value}
          onClick={() => onChange(opt.value)}
          className={`
            px-4 py-1.5 text-sm font-medium rounded-md transition-all
            ${value === opt.value
              ? 'bg-white text-apple-primary shadow-sm'
              : 'text-apple-secondary hover:text-apple-primary'
            }
          `}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
