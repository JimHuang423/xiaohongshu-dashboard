import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import TagBadge from './TagBadge'

describe('TagBadge', () => {
  it('渲染标签名称', () => {
    render(<TagBadge name="穿搭" />)
    expect(screen.getByText('穿搭')).toBeInTheDocument()
  })
})
