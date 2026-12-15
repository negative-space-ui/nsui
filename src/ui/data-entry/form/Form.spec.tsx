import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import { Form } from './Form'

jest.mock('./Form.styles', () => ({
  formStyles: () => 'form-base'
}))

describe('<Form />', () => {
  it('renders a <form> with the base classes and children', () => {
    render(
      <Form aria-label="Sign in">
        <button type="submit">Send</button>
      </Form>
    )

    const form = screen.getByRole('form', { name: 'Sign in' })

    expect(form.tagName).toBe('FORM')
    expect(form).toHaveClass('form-base')
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument()
  })

  it('merges a custom className', () => {
    render(<Form aria-label="Sign in" className="my-class" />)

    expect(screen.getByRole('form')).toHaveClass('form-base', 'my-class')
  })

  it('forwards the ref to the <form> element', () => {
    const ref = createRef<HTMLFormElement>()

    render(<Form aria-label="Sign in" ref={ref} />)

    expect(ref.current).toBeInstanceOf(HTMLFormElement)
    expect(ref.current).toBe(screen.getByRole('form'))
  })

  it('forwards props such as onSubmit', async () => {
    const user = userEvent.setup()
    const onSubmit = jest.fn((e) => e.preventDefault())

    render(
      <Form aria-label="Sign in" onSubmit={onSubmit}>
        <button type="submit">Send</button>
      </Form>
    )

    await user.click(screen.getByRole('button', { name: 'Send' }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
  })
})
