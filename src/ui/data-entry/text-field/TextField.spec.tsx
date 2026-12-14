/* eslint-disable @typescript-eslint/no-explicit-any */
import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { TextField } from './TextField'

const mockLabel = jest.fn()
const mockInput = jest.fn()
const mockFieldError = jest.fn()

jest.mock('../../layout/label/Label', () => ({
  Label: (props: unknown) => mockLabel(props)
}))

jest.mock('../input/Input', () => ({
  Input: (props: unknown) => mockInput(props)
}))

jest.mock('../../layout/field-error/FieldError', () => ({
  FieldError: (props: unknown) => mockFieldError(props)
}))

jest.mock('./TextField.styles', () => ({
  textFieldStyles: () => 'text-field-base'
}))

const lastProps = (mock: jest.Mock): any => mock.mock.calls[mock.mock.calls.length - 1][0]

describe('<TextField />', () => {
  beforeEach(() => {
    jest.clearAllMocks()

    mockLabel.mockImplementation((props: any) => <span data-testid="label">{props.children}</span>)
    mockInput.mockImplementation(() => <input data-testid="input" />)
    mockFieldError.mockImplementation((props: any) => (
      <span data-testid="error">{props.children}</span>
    ))
  })

  it('renders the label, the input and the error', () => {
    render(<TextField label="Name" error="Required field" />)

    expect(screen.getByTestId('label')).toHaveTextContent('Name')
    expect(screen.getByTestId('input')).toBeInTheDocument()
    expect(screen.getByTestId('error')).toHaveTextContent('Required field')
  })

  it('applies the base classes, classNames.root and styles.root to the root', () => {
    const { container } = render(
      <TextField classNames={{ root: 'my-root' }} styles={{ root: { marginTop: '4px' } }} />
    )

    const root = container.firstElementChild

    expect(root).toHaveClass('text-field-base', 'my-root')
    expect(root).toHaveStyle({ marginTop: '4px' })
  })

  it('forwards isInvalid and isRequired to the root', () => {
    const { container } = render(<TextField isInvalid isRequired />)

    const root = container.firstElementChild

    expect(root).toHaveAttribute('data-invalid', 'true')
    expect(root).toHaveAttribute('data-required', 'true')
  })

  it('passes isRequired, isDanger (from isInvalid), classNames and styles to the Label', () => {
    const classNames = { root: 'label-root' }
    const styles = { root: { color: 'red' } }

    render(
      <TextField
        label="Name"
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
    render(<TextField label="Name" />)

    expect(lastProps(mockLabel).isDanger).toBeFalsy()
  })

  it('passes classNames.input and styles.input to the Input', () => {
    const classNames = { root: 'input-root' }
    const styles = { root: { color: 'blue' } }

    render(<TextField classNames={{ input: classNames }} styles={{ input: styles }} />)

    expect(lastProps(mockInput)).toEqual(expect.objectContaining({ classNames, styles }))
  })

  it('passes classNames.error and styles.error to the FieldError', () => {
    const style = { color: 'red' }

    render(<TextField error="Oops" classNames={{ error: 'my-error' }} styles={{ error: style }} />)

    expect(lastProps(mockFieldError)).toEqual(
      expect.objectContaining({ className: 'my-error', style })
    )
  })
})
