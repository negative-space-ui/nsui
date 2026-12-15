/* eslint-disable @typescript-eslint/no-explicit-any */
import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { PasswordField } from './PasswordField'

const mockLabel = jest.fn()
const mockInput = jest.fn()
const mockFieldError = jest.fn()

jest.mock('../../layout/label/Label', () => ({
  Label: (props: unknown) => mockLabel(props)
}))

jest.mock('../input-password/InputPassword', () => ({
  InputPassword: (props: unknown) => mockInput(props)
}))

jest.mock('../../layout/field-error/FieldError', () => ({
  FieldError: (props: unknown) => mockFieldError(props)
}))

jest.mock('./PasswordField.styles', () => ({
  passwordFieldStyles: () => 'password-field-base'
}))

const lastProps = (mock: jest.Mock): any => mock.mock.calls[mock.mock.calls.length - 1][0]

describe('<PasswordField />', () => {
  beforeEach(() => {
    jest.clearAllMocks()

    mockLabel.mockImplementation((props: any) => <span data-testid="label">{props.children}</span>)
    mockInput.mockImplementation(() => <input data-testid="input-password" />)
    mockFieldError.mockImplementation((props: any) => (
      <span data-testid="error">{props.children}</span>
    ))
  })

  it('renders the label, the input and the error', () => {
    render(<PasswordField label="Name" error="Required field" />)

    expect(screen.getByTestId('label')).toHaveTextContent('Name')
    expect(screen.getByTestId('input-password')).toBeInTheDocument()
    expect(screen.getByTestId('error')).toHaveTextContent('Required field')
  })

  it('applies the base classes, classNames.root and styles.root to the root', () => {
    const { container } = render(
      <PasswordField classNames={{ root: 'my-root' }} styles={{ root: { marginTop: '4px' } }} />
    )

    const root = container.firstElementChild

    expect(root).toHaveClass('password-field-base', 'my-root')
    expect(root).toHaveStyle({ marginTop: '4px' })
  })

  it('forwards isInvalid and isRequired to the root', () => {
    const { container } = render(<PasswordField isInvalid isRequired />)

    const root = container.firstElementChild

    expect(root).toHaveAttribute('data-invalid', 'true')
    expect(root).toHaveAttribute('data-required', 'true')
  })

  it('passes isRequired, isDanger (from isInvalid), classNames and styles to the Label', () => {
    const classNames = { root: 'label-root' }
    const styles = { root: { color: 'red' } }

    render(
      <PasswordField
        label="Password"
        isRequired
        isInvalid
        classNames={{ label: classNames }}
        styles={{ label: styles }}
      />
    )

    expect(lastProps(mockLabel)).toEqual(
      expect.objectContaining({
        isRequired: true,
        isDanger: true,
        classNames,
        styles
      })
    )
  })

  it('does not mark the Label as danger when the field is not invalid', () => {
    render(<PasswordField label="Name" />)

    expect(lastProps(mockLabel).isDanger).toBeFalsy()
  })

  it('passes classNames.input and styles.input to the InputPassword', () => {
    const classNames = { root: 'input-root' }
    const styles = { root: { color: 'blue' } }

    render(<PasswordField classNames={{ input: classNames }} styles={{ input: styles }} />)

    expect(lastProps(mockInput)).toEqual(expect.objectContaining({ classNames, styles }))
  })

  it('passes classNames.error and styles.error to the FieldError', () => {
    const style = { color: 'red' }

    render(
      <PasswordField error="Oops" classNames={{ error: 'my-error' }} styles={{ error: style }} />
    )

    expect(lastProps(mockFieldError)).toEqual(
      expect.objectContaining({ className: 'my-error', style })
    )
  })
})
