import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import { Input, TextField } from 'react-aria-components'

import { FieldError } from './FieldError'

const mockUseNSUI = jest.fn()
const mockFieldErrorStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./FieldError.styles', () => ({
  fieldErrorStyles: (...args: unknown[]) => mockFieldErrorStyles(...args)
}))

const renderField = (error: React.ReactNode, isInvalid = true) =>
  render(
    <TextField aria-label="Name" isInvalid={isInvalid}>
      <Input />
      {error}
    </TextField>
  )

describe('<FieldError />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockFieldErrorStyles.mockReturnValue('field-error-base')
    mockUseNSUI.mockReturnValue({ application: { transitionColor: true } })
  })

  it('renders the message with the base classes when the field is invalid', () => {
    renderField(<FieldError>Required field</FieldError>)

    expect(screen.getByText('Required field')).toHaveClass('field-error-base')
  })

  it('renders nothing when the field is valid', () => {
    renderField(<FieldError>Required field</FieldError>, false)

    expect(screen.queryByText('Required field')).not.toBeInTheDocument()
  })

  it('resolves transitionColor from the provider and lets the prop override it', () => {
    const { rerender } = renderField(<FieldError>Required field</FieldError>)

    expect(mockFieldErrorStyles).toHaveBeenLastCalledWith({ transitionColor: true })

    rerender(
      <TextField aria-label="Name" isInvalid>
        <Input />
        <FieldError transitionColor={false}>Required field</FieldError>
      </TextField>
    )

    expect(mockFieldErrorStyles).toHaveBeenLastCalledWith({ transitionColor: false })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined })

    expect(() => renderField(<FieldError>Required field</FieldError>)).not.toThrow()
    expect(mockFieldErrorStyles).toHaveBeenCalledWith({ transitionColor: undefined })
  })
})
