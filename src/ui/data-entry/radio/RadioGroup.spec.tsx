import '@testing-library/jest-dom'

import { fireEvent, render, screen } from '@testing-library/react'

import { RadioGroup } from './RadioGroup'

const mockUseNSUI = jest.fn()
const mockRadioItem = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./RadioItem', () => {
  const { Radio } = jest.requireActual('react-aria-components')

  return {
    RadioItem: (props: { value: string; children: string }) => {
      mockRadioItem(props)

      return <Radio value={props.value}>{props.children}</Radio>
    }
  }
})

const items = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' }
]

describe('<RadioGroup />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockUseNSUI.mockReturnValue({ application: {} })
  })

  it('renders the group label and one radio per item', () => {
    render(<RadioGroup label="Plan" items={items} />)

    expect(screen.getByRole('radiogroup', { name: /Plan/ })).toHaveClass('radio-group')
    expect(screen.getAllByRole('radio')).toHaveLength(2)
  })

  it('selects an item and calls onChange', () => {
    const onChange = jest.fn()
    render(<RadioGroup aria-label="Plan" items={items} onChange={onChange} />)

    fireEvent.click(screen.getByRole('radio', { name: 'Pro' }))

    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked()
    expect(onChange).toHaveBeenCalledWith('pro')
  })

  it('passes the shared props to the items', () => {
    render(
      <RadioGroup
        aria-label="Plan"
        items={items}
        animations={[]}
        color="primary"
        radius="md"
        transitionColor={false}
      />
    )

    expect(mockRadioItem).toHaveBeenCalledWith(
      expect.objectContaining({
        value: 'free',
        children: 'Free',
        animations: [],
        color: 'primary',
        radius: 'md',
        transitionColor: false
      })
    )
  })

  it('links the description and the error to the group', () => {
    render(
      <RadioGroup
        aria-label="Plan"
        description="Choose one"
        error="Required field"
        isInvalid
        items={items}
      />
    )

    const group = screen.getByRole('radiogroup')

    expect(group).toHaveAccessibleDescription(/Choose one/)
    expect(group).toHaveAccessibleDescription(/Required field/)
  })
})
