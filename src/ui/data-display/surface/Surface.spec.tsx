import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Surface } from './Surface'

const mockUseNSUI = jest.fn()
const mockSurfaceStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Surface.styles', () => ({
  surfaceStyles: (...args: unknown[]) => mockSurfaceStyles(...args)
}))

describe('<Surface />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockSurfaceStyles.mockReturnValue('surface-base')
    mockUseNSUI.mockReturnValue({ application: { radius: 'md', transitionColor: true } })
  })

  it('renders a div with the children, the base classes and the default "muted" color', () => {
    render(<Surface data-testid="surface">Content</Surface>)

    const surface = screen.getByTestId('surface')

    expect(surface.tagName).toBe('DIV')
    expect(surface).toHaveTextContent('Content')
    expect(surface).toHaveClass('surface-base', 'surface--muted')
  })

  it('applies a custom color class instead of the default', () => {
    render(<Surface data-testid="surface" color="primary" />)

    const surface = screen.getByTestId('surface')

    expect(surface).toHaveClass('surface--primary')
    expect(surface).not.toHaveClass('surface--muted')
  })

  it('merges a custom className', () => {
    render(<Surface data-testid="surface" className="my-class" />)

    expect(screen.getByTestId('surface')).toHaveClass('surface-base', 'my-class')
  })

  it('resolves radius and transitionColor from the provider and lets props override them', () => {
    const { rerender } = render(<Surface />)

    expect(mockSurfaceStyles).toHaveBeenLastCalledWith({ radius: 'md', transitionColor: true })

    rerender(<Surface radius="full" transitionColor={false} />)

    expect(mockSurfaceStyles).toHaveBeenLastCalledWith({ radius: 'full', transitionColor: false })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined })

    expect(() => render(<Surface />)).not.toThrow()
    expect(mockSurfaceStyles).toHaveBeenCalledWith({
      radius: undefined,
      transitionColor: undefined
    })
  })

  it('forwards HTML attributes', () => {
    render(<Surface data-testid="surface" id="box" role="region" aria-label="Box" />)

    const surface = screen.getByTestId('surface')

    expect(surface).toHaveAttribute('id', 'box')
    expect(surface).toHaveAttribute('role', 'region')
    expect(surface).toHaveAttribute('aria-label', 'Box')
  })
})
