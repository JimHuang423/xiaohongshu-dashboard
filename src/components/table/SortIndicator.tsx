import type { SortDirection } from '../../types'

interface SortIndicatorProps {
  active: boolean
  direction: SortDirection
}

/**
 * 排序方向指示箭头
 */
export default function SortIndicator({ active, direction }: SortIndicatorProps) {
  if (!active) {
    return (
      <span className="inline-flex flex-col ml-1 text-apple-tertiary">
        <svg className="w-2.5 h-2.5 -mb-1" viewBox="0 0 10 6"><path d="M5 0L0 6h10z" fill="currentColor"/></svg>
        <svg className="w-2.5 h-2.5" viewBox="0 0 10 6"><path d="M5 6L0 0h10z" fill="currentColor"/></svg>
      </span>
    )
  }

  return (
    <span className="inline-flex flex-col ml-1 text-apple-accent">
      <svg className="w-2.5 h-2.5 -mb-1" viewBox="0 0 10 6">
        <path d="M5 0L0 6h10z" fill={direction === 'asc' ? 'currentColor' : '#D2D2D7'}/>
      </svg>
      <svg className="w-2.5 h-2.5" viewBox="0 0 10 6">
        <path d="M5 6L0 0h10z" fill={direction === 'desc' ? 'currentColor' : '#D2D2D7'}/>
      </svg>
    </span>
  )
}
