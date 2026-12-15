import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Separator } from './Separator'

const mockUseNSUI = jest.fn()
const mockSeparatorStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Separator.styles', () => ({
  separatorStyles: (...args: unknown[]) => mockSeparatorStyles(...args)
}))

describe('<Separator />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockSeparatorStyles.mockReturnValue('separator-base')
    mockUseNSUI.mockReturnValue({ application: { transitionColor: true } })
  })

  it('renders a separator with the base classes and the default "muted" color', () => {
    render(<Separator />)

    expect(screen.getByRole('separator')).toHaveClass('separator-base', 'separator--muted')
  })

  it('applies a custom color class instead of the default', () => {
    render(<Separator color="primary" />)

    const separator = screen.getByRole('separator')

    expect(separator).toHaveClass('separator--primary')
    expect(separator).not.toHaveClass('separator--muted')
  })

  it('merges a custom className', () => {
    render(<Separator className="my-class" />)

    expect(screen.getByRole('separator')).toHaveClass('separator-base', 'my-class')
  })

  it('resolves transitionColor from the provider and lets the prop override it', () => {
    const { rerender } = render(<Separator />)

    expect(mockSeparatorStyles).toHaveBeenLastCalledWith({ transitionColor: true })

    rerender(<Separator transitionColor={false} />)

    expect(mockSeparatorStyles).toHaveBeenLastCalledWith({ transitionColor: false })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined })

    expect(() => render(<Separator />)).not.toThrow()
    expect(mockSeparatorStyles).toHaveBeenCalledWith({ transitionColor: undefined })
  })

  it('forwards props to AriaSeparator (e.g. id, data-*)', () => {
    render(<Separator id="sep" data-testid="sep" />)

    expect(screen.getByTestId('sep')).toHaveAttribute('id', 'sep')
  })
})
