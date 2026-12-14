import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Label } from './Label'

const mockUseNSUI = jest.fn()
const mockLabelStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Label.styles', () => ({
  labelStyles: (...args: unknown[]) => mockLabelStyles(...args)
}))

describe('<Label />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockLabelStyles.mockReturnValue('label-base')
    mockUseNSUI.mockReturnValue({ application: { transitionColor: true } })
  })

  it('renders a <label> with the children and the base classes', () => {
    render(<Label>Name</Label>)

    const label = screen.getByText('Name')

    expect(label.tagName).toBe('LABEL')
    expect(label).toHaveClass('label-base')
  })

  it('merges a custom className', () => {
    render(<Label classNames={{ root: 'my-class' }}>Name</Label>)

    expect(screen.getByText('Name')).toHaveClass('label-base', 'my-class')
  })

  it('resolves transitionColor from the provider and lets the prop override it', () => {
    const { rerender } = render(<Label>Name</Label>)

    expect(mockLabelStyles).toHaveBeenLastCalledWith({ transitionColor: true })

    rerender(<Label transitionColor={false}>Name</Label>)

    expect(mockLabelStyles).toHaveBeenLastCalledWith({ transitionColor: false })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined })

    expect(() => render(<Label>Name</Label>)).not.toThrow()
    expect(mockLabelStyles).toHaveBeenCalledWith({ transitionColor: undefined })
  })

  it('forwards props to AriaLabel (e.g. htmlFor, id)', () => {
    render(
      <Label htmlFor="email" id="email-label">
        Email
      </Label>
    )

    const label = screen.getByText('Email')

    expect(label).toHaveAttribute('for', 'email')
    expect(label).toHaveAttribute('id', 'email-label')
  })
})
