import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import { RadioGroup as AriaRadioGroup } from 'react-aria-components'

import { RadioItem, type RadioItemProps } from './RadioItem'

const mockUseNSUI = jest.fn()
const mockRadioStyles = jest.fn()
const mockIndicatorStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Radio.styles', () => ({
  radioFieldStyles: () => 'radio-field',
  radioDescriptionStyles: () => 'radio__description',
  radioStyles: (...args: unknown[]) => mockRadioStyles(...args),
  radioIndicatorStyles: (...args: unknown[]) => mockIndicatorStyles(...args)
}))

const renderItem = (props?: Partial<RadioItemProps>) =>
  render(
    <AriaRadioGroup aria-label="Plan">
      <RadioItem value="free" {...props}>
        Free
      </RadioItem>
    </AriaRadioGroup>
  )

const getLabel = () => screen.getByRole('radio').closest('label')

describe('<RadioItem />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockRadioStyles.mockImplementation(({ animations }) =>
      animations ? `animation-${animations}` : 'radio'
    )
    mockIndicatorStyles.mockReturnValue('radio__indicator')
    mockUseNSUI.mockReturnValue({
      application: { transitionColor: true },
      components: { radio: { defaultAnimations: ['fade'] } }
    })
  })

  it('renders the label, the indicator and the defaults', () => {
    const { container } = renderItem()

    expect(screen.getByRole('radio', { name: 'Free' })).not.toBeChecked()
    expect(getLabel()).toHaveClass('radio', 'radio--neutral', 'animation-fade')
    expect(container.querySelector('.radio__indicator')).toHaveAttribute('aria-hidden', 'true')
    expect(mockIndicatorStyles).toHaveBeenCalledWith({ radius: 'full' })
    expect(mockRadioStyles).toHaveBeenCalledWith({ transitionColor: true })
  })

  it('disables the fade with an empty animations array', () => {
    renderItem({ animations: [] })

    expect(getLabel()).not.toHaveClass('animation-fade')
  })

  it('accepts an explicit animation and does not crash without provider configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined, components: undefined })

    const { unmount } = renderItem({ animations: ['fade'] })

    expect(getLabel()).toHaveClass('animation-fade')

    unmount()
    renderItem()

    expect(getLabel()).not.toHaveClass('animation-fade')
  })

  it('applies custom color, radius, transitionColor and class names', () => {
    renderItem({
      color: 'primary',
      radius: 'md',
      transitionColor: false,
      classNames: { radio: 'my-radio' }
    })

    expect(getLabel()).toHaveClass('radio--primary', 'my-radio')
    expect(mockIndicatorStyles).toHaveBeenCalledWith({ radius: 'md' })
    expect(mockRadioStyles).toHaveBeenCalledWith({ transitionColor: false })
  })

  it('links the description to the input', () => {
    renderItem({ description: 'Billed monthly' })

    expect(screen.getByRole('radio')).toHaveAccessibleDescription(/Billed monthly/)
  })
})
