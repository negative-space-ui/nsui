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
    mockCheckmarkStyles.mockImplementation(({ animations }) =>
      animations ? `animation-${animations}` : 'checkmark-base'
    )
    mockUseNSUI.mockReturnValue({
      application: { transitionColor: true },
      components: { checkmark: { defaultAnimations: ['fade', 'pop'] } }
    })
  })

  it('renders a selected svg with the default animation and color', () => {
    render(<Checkmark data-testid="checkmark" />)

    const checkmark = screen.getByTestId('checkmark')

    expect(checkmark.tagName.toLowerCase()).toBe('svg')
    expect(checkmark).toHaveAttribute('data-selected', 'true')
    expect(checkmark).toHaveClass(
      'checkmark-base',
      'animation-fade',
      'animation-pop',
      'checkmark-neutral'
    )
  })

  it('removes data-selected when isSelected is false', () => {
    render(<Checkmark data-testid="checkmark" isSelected={false} />)

    expect(screen.getByTestId('checkmark')).not.toHaveAttribute('data-selected')
  })

  it('applies every animation passed', () => {
    render(<Checkmark data-testid="checkmark" animations={['fade', 'pop']} />)

    expect(screen.getByTestId('checkmark')).toHaveClass('animation-fade', 'animation-pop')
  })

  it('replaces provider animations and allows disabling them with an empty array', () => {
    const { rerender } = render(<Checkmark data-testid="checkmark" animations={['pop']} />)

    expect(screen.getByTestId('checkmark')).toHaveClass('animation-pop')
    expect(screen.getByTestId('checkmark')).not.toHaveClass('animation-fade')

    rerender(<Checkmark data-testid="checkmark" animations={[]} />)

    expect(screen.getByTestId('checkmark')).toHaveClass('checkmark-base')
    expect(screen.getByTestId('checkmark')).not.toHaveClass('animation-pop')
    expect(screen.getByTestId('checkmark')).not.toHaveClass('animation-fade')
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
