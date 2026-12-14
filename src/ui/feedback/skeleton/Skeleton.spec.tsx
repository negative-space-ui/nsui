import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Skeleton } from './Skeleton'

jest.mock('./Skeleton.styles', () => ({
  skeletonStyles: () => 'skeleton-base'
}))

describe('<Skeleton />', () => {
  it('renders a div with the base classes, hidden from assistive tech', () => {
    render(<Skeleton data-testid="skeleton" />)

    const skeleton = screen.getByTestId('skeleton')

    expect(skeleton.tagName).toBe('DIV')
    expect(skeleton).toHaveClass('skeleton-base')
    expect(skeleton).toHaveAttribute('aria-hidden', 'true')
  })

  it('merges a custom className', () => {
    render(<Skeleton data-testid="skeleton" className="my-class" />)

    expect(screen.getByTestId('skeleton')).toHaveClass('skeleton-base', 'my-class')
  })

  it('forwards HTML attributes but keeps aria-hidden fixed', () => {
    render(<Skeleton data-testid="skeleton" id="sk" aria-hidden="false" />)

    const skeleton = screen.getByTestId('skeleton')

    expect(skeleton).toHaveAttribute('id', 'sk')
    expect(skeleton).toHaveAttribute('aria-hidden', 'true')
  })
})
