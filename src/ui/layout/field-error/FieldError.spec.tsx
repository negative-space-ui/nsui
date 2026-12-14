import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import { Input, TextField } from 'react-aria-components'

import { FieldError } from './FieldError'

const mockFieldErrorStyles = jest.fn()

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
  })

  it('renders the message with the base classes when the field is invalid', () => {
    renderField(<FieldError>Required field</FieldError>)

    expect(screen.getByText('Required field')).toHaveClass('field-error-base')
  })

  it('renders nothing when the field is valid', () => {
    renderField(<FieldError>Required field</FieldError>, false)

    expect(screen.queryByText('Required field')).not.toBeInTheDocument()
  })

  it('forwards transitionColor to the styles', () => {
    renderField(<FieldError transitionColor>Required field</FieldError>)

    expect(mockFieldErrorStyles).toHaveBeenLastCalledWith({ transitionColor: true })
  })

  it('calls the styles with transitionColor undefined by default', () => {
    renderField(<FieldError>Required field</FieldError>)

    expect(mockFieldErrorStyles).toHaveBeenLastCalledWith({ transitionColor: undefined })
  })
})
