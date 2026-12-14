import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { InputPassword } from './InputPassword'

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => ({ application: undefined, components: undefined })
}))

jest.mock('@/hooks/useRipple', () => ({
  useRipple: (ref: unknown) => ({ ref, createRipple: jest.fn() })
}))

const getInput = (container: HTMLElement) => container.querySelector('input') as HTMLInputElement

describe('<InputPassword />', () => {
  it('hides the password by default', () => {
    const { container } = render(<InputPassword />)

    expect(getInput(container)).toHaveAttribute('type', 'password')
  })

  it('toggles visibility on click and calls onToggleVisibility', async () => {
    const user = userEvent.setup()
    const onToggleVisibility = jest.fn()

    const { container } = render(<InputPassword onToggleVisibility={onToggleVisibility} />)

    await user.click(screen.getByRole('button'))

    expect(getInput(container)).toHaveAttribute('type', 'text')
    expect(onToggleVisibility).toHaveBeenLastCalledWith(true)

    await user.click(screen.getByRole('button'))

    expect(getInput(container)).toHaveAttribute('type', 'password')
    expect(onToggleVisibility).toHaveBeenLastCalledWith(false)
  })

  it('follows isVisible when controlled, only notifying on click', async () => {
    const user = userEvent.setup()
    const onToggleVisibility = jest.fn()

    const { container } = render(
      <InputPassword isVisible onToggleVisibility={onToggleVisibility} />
    )

    expect(getInput(container)).toHaveAttribute('type', 'text')

    await user.click(screen.getByRole('button'))

    expect(onToggleVisibility).toHaveBeenCalledWith(false)
    expect(getInput(container)).toHaveAttribute('type', 'text')
  })

  it('merges classNames.root and applies classNames.icon / styles.icon', () => {
    const { container } = render(
      <InputPassword
        classNames={{ root: 'my-root', icon: 'my-icon' }}
        styles={{ icon: { width: '20px' } }}
      />
    )

    expect(container.firstElementChild).toHaveClass('my-root')
    expect(container.querySelector('svg')).toHaveClass('my-icon')
    expect(container.querySelector('svg')).toHaveStyle({ width: '20px' })
  })
})
