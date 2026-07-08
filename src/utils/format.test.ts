import { describe, it, expect } from 'vitest'
import { formatNumber, formatPercent, formatDate, formatDuration } from './format'

describe('formatNumber', () => {
  it('添加千分位', () => {
    expect(formatNumber(12345)).toBe('12,345')
    expect(formatNumber(1000000)).toBe('1,000,000')
    expect(formatNumber(0)).toBe('0')
  })
})

describe('formatPercent', () => {
  it('添加百分号', () => {
    expect(formatPercent(5.2)).toBe('5.2%')
    expect(formatPercent(17.7)).toBe('17.7%')
  })
})

describe('formatDate', () => {
  it('转为中文日期', () => {
    expect(formatDate('2026-06-01')).toBe('2026年6月1日')
    expect(formatDate('2026-12-25')).toBe('2026年12月25日')
  })
})

describe('formatDuration', () => {
  it('秒数小于60时显示秒', () => {
    expect(formatDuration(45.3)).toBe('45秒')
  })
  it('秒数大于60时显示分钟', () => {
    expect(formatDuration(125)).toBe('2分5秒')
  })
  it('整分钟不显示秒', () => {
    expect(formatDuration(120)).toBe('2分')
  })
})
