import '@testing-library/jest-dom'

import { fireEvent, render, screen } from '@testing-library/react'

import { Checkbox } from './Checkbox'

const mockUseNSUI = jest.fn()
const mockCheckboxStyles = jest.fn()
const mockIndicatorStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Checkbox.styles', () => ({
  checkboxFieldStyles: () => 'checkbox-field',
  checkboxStyles: (...args: unknown[]) => mockCheckboxStyles(...args),
  checkboxDescriptionStyles: () => 'checkbox__description',
  checkboxIndicatorStyles: (...args: unknown[]) => mockIndicatorStyles(...args)
}))

const getLabel = () => screen.getByRole('checkbox').closest('label')

describe('<Checkbox />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockCheckboxStyles.mockReturnValue('checkbox')
    mockIndicatorStyles.mockReturnValue('checkbox__indicator')
    mockUseNSUI.mockReturnValue({ application: { radius: 'md', transitionColor: true } })
  })

  it('renders the label, the indicator and the default classes', () => {
    const { container } = render(<Checkbox>Accept</Checkbox>)

    expect(screen.getByRole('checkbox', { name: 'Accept' })).not.toBeChecked()
    expect(container.firstChild).toHaveClass('checkbox-field')
    expect(getLabel()).toHaveClass('checkbox', 'checkbox--neutral')
    expect(container.querySelector('.checkbox__indicator')).toHaveAttribute('aria-hidden', 'true')
  })

  it('toggles and calls onChange', () => {
    const onChange = jest.fn()
    render(<Checkbox onChange={onChange}>Accept</Checkbox>)

    fireEvent.click(screen.getByRole('checkbox'))

    expect(screen.getByRole('checkbox')).toBeChecked()
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('renders the indeterminate state', () => {
    const { container } = render(<Checkbox isIndeterminate>Accept</Checkbox>)

    expect(screen.getByRole('checkbox')).toBePartiallyChecked()
    expect(container.querySelector('.checkmark')).toHaveAttribute('data-selected')
  })

  it('applies custom color and class names', () => {
    const { container } = render(
      <Checkbox color="primary" classNames={{ root: 'my-root', checkbox: 'my-checkbox' }}>
        Accept
      </Checkbox>
    )

    expect(container.firstChild).toHaveClass('my-root')
    expect(getLabel()).toHaveClass('checkbox--primary', 'my-checkbox')
    expect(getLabel()).not.toHaveClass('checkbox--neutral')
  })

  it('resolves radius and transitionColor from the provider and lets props override them', () => {
    const { rerender } = render(<Checkbox>Accept</Checkbox>)

    expect(mockIndicatorStyles).toHaveBeenLastCalledWith({ radius: 'md' })
    expect(mockCheckboxStyles).toHaveBeenLastCalledWith({ transitionColor: true })

    rerender(
      <Checkbox radius="full" transitionColor={false}>
        Accept
      </Checkbox>
    )

    expect(mockIndicatorStyles).toHaveBeenLastCalledWith({ radius: 'full' })
    expect(mockCheckboxStyles).toHaveBeenLastCalledWith({ transitionColor: false })
  })

  it('links the description and the error to the input', () => {
    render(
      <Checkbox isInvalid description="Help text" error="Required field">
        Accept
      </Checkbox>
    )

    const checkbox = screen.getByRole('checkbox')

    expect(checkbox).toHaveAccessibleDescription(/Help text/)
    expect(checkbox).toHaveAccessibleDescription(/Required field/)
  })
})
