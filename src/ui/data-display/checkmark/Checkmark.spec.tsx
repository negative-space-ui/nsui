import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Checkmark } from './Checkmark'

const mockUseNSUI = jest.fn()
const mockCheckmarkStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Checkmark.styles', () => ({
  checkmarkStyles: (...args: unknown[]) => mockCheckmarkStyles(...args)
}))

describe('<Checkmark />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockCheckmarkStyles.mockImplementation(({ animation }) =>
      animation ? `animation-${animation}` : 'checkmark-base'
    )
    mockUseNSUI.mockReturnValue({ application: { transitionColor: true } })
  })

  it('renders a selected svg with the default animation and color', () => {
    render(<Checkmark data-testid="checkmark" />)

    const checkmark = screen.getByTestId('checkmark')

    expect(checkmark.tagName.toLowerCase()).toBe('svg')
    expect(checkmark).toHaveAttribute('data-selected', 'true')
    expect(checkmark).toHaveClass('checkmark-base', 'animation-fade', 'checkmark-neutral')
  })

  it('removes data-selected when isSelected is false', () => {
    render(<Checkmark data-testid="checkmark" isSelected={false} />)

    expect(screen.getByTestId('checkmark')).not.toHaveAttribute('data-selected')
  })

  it('applies every animation passed', () => {
    render(<Checkmark data-testid="checkmark" animation={['fade', 'pop']} />)

    expect(screen.getByTestId('checkmark')).toHaveClass('animation-fade', 'animation-pop')
  })

  it('applies a custom color and className', () => {
    render(<Checkmark data-testid="checkmark" color="muted" className="my-class" />)

    const checkmark = screen.getByTestId('checkmark')

    expect(checkmark).toHaveClass('checkmark-muted', 'my-class')
    expect(checkmark).not.toHaveClass('checkmark-neutral')
  })

  it('resolves transitionColor from the provider and lets the prop override it', () => {
    const { rerender } = render(<Checkmark />)

    expect(mockCheckmarkStyles).toHaveBeenCalledWith({ transitionColor: true })

    mockCheckmarkStyles.mockClear()
    rerender(<Checkmark transitionColor={false} />)

    expect(mockCheckmarkStyles).toHaveBeenCalledWith({ transitionColor: false })
  })

  it('defaults transitionColor to false without provider configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined })

    render(<Checkmark />)

    expect(mockCheckmarkStyles).toHaveBeenCalledWith({ transitionColor: false })
  })
})
