import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FilterToggle from './FilterToggle'

const options = [
  { value: 'all', label: '全部笔记' },
  { value: 'natural', label: '自然流量' },
  { value: 'promoted', label: '仅薯条' },
]

describe('FilterToggle', () => {
  it('渲染所有选项', () => {
    render(<FilterToggle options={options} value="all" onChange={() => {}} />)
    expect(screen.getByText('全部笔记')).toBeInTheDocument()
    expect(screen.getByText('自然流量')).toBeInTheDocument()
    expect(screen.getByText('仅薯条')).toBeInTheDocument()
  })

  it('当前选中项有 aria-checked', () => {
    render(<FilterToggle options={options} value="natural" onChange={() => {}} />)
    expect(screen.getByText('自然流量')).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByText('全部笔记')).toHaveAttribute('aria-checked', 'false')
  })

  it('点击触发 onChange', async () => {
    const onChange = vi.fn()
    render(<FilterToggle options={options} value="all" onChange={onChange} />)
    await userEvent.click(screen.getByText('仅薯条'))
    expect(onChange).toHaveBeenCalledWith('promoted')
  })
})
