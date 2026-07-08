import { useState, useMemo, useCallback } from 'react'
import type { SortConfig, SortDirection, Note } from '../types'

/**
 * 通用排序 Hook
 */
export function useSortable(data: Note[]) {
  const [config, setConfig] = useState<SortConfig>({
    field: null,
    direction: 'asc',
  })

  const handleSort = useCallback((field: string) => {
    setConfig(prev => {
      if (prev.field !== field) {
        return { field, direction: 'asc' as SortDirection }
      }
      if (prev.direction === 'asc') {
        return { field, direction: 'desc' as SortDirection }
      }
      // 第三次点击回到默认（取消排序）
      return { field: null, direction: 'asc' as SortDirection }
    })
  }, [])

  const sorted = useMemo(() => {
    if (!config.field) return data

    return [...data].sort((a, b) => {
      const aVal = a[config.field as keyof Note]
      const bVal = b[config.field as keyof Note]

      // 日期字符串比较
      if (config.field === 'publish_date') {
        const cmp = (aVal as string).localeCompare(bVal as string)
        return config.direction === 'asc' ? cmp : -cmp
      }

      // 标题字符串比较
      if (config.field === 'title' || config.field === 'notes') {
        const cmp = String(aVal).localeCompare(String(bVal), 'zh-CN')
        return config.direction === 'asc' ? cmp : -cmp
      }

      // 布尔值
      if (typeof aVal === 'boolean' && typeof bVal === 'boolean') {
        const cmp = (aVal === bVal) ? 0 : aVal ? 1 : -1
        return config.direction === 'asc' ? cmp : -cmp
      }

      // 数字比较
      const aNum = Number(aVal)
      const bNum = Number(bVal)
      const cmp = aNum - bNum
      return config.direction === 'asc' ? cmp : -cmp
    })
  }, [data, config])

  return { sorted, config, handleSort }
}
