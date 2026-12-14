import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Skeleton } from './Skeleton'

const mockUseNSUI = jest.fn()
const mockSkeletonStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Skeleton.styles', () => ({
  skeletonStyles: (...args: unknown[]) => mockSkeletonStyles(...args)
}))

describe('<Skeleton />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockSkeletonStyles.mockReturnValue('skeleton-base')
    mockUseNSUI.mockReturnValue({ application: { transitionColor: true } })
  })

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

  it('resolves transitionColor from the provider and lets the prop override it', () => {
    const { rerender } = render(<Skeleton />)

    expect(mockSkeletonStyles).toHaveBeenLastCalledWith({ transitionColor: true })

    rerender(<Skeleton transitionColor={false} />)

    expect(mockSkeletonStyles).toHaveBeenLastCalledWith({ transitionColor: false })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined })

    expect(() => render(<Skeleton />)).not.toThrow()
    expect(mockSkeletonStyles).toHaveBeenCalledWith({ transitionColor: undefined })
  })

  it('forwards HTML attributes but keeps aria-hidden fixed', () => {
    render(<Skeleton data-testid="skeleton" id="sk" aria-hidden="false" />)

    const skeleton = screen.getByTestId('skeleton')

    expect(skeleton).toHaveAttribute('id', 'sk')
    expect(skeleton).toHaveAttribute('aria-hidden', 'true')
  })
})
