import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import { Input } from './Input'

const mockUseNSUI = jest.fn()
const mockInputStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Input.styles', () => ({
  inputStyles: (...args: unknown[]) => mockInputStyles(...args),
  inputPrefixStyles: () => 'input-prefix',
  inputContentStyles: () => 'input-content',
  inputSuffixStyles: () => 'input-suffix'
}))

const getRoot = (container: HTMLElement) => container.firstElementChild as HTMLElement

describe('<Input />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockInputStyles.mockReturnValue('input-root')
    mockUseNSUI.mockReturnValue({
      application: { radius: 'md', transitionColor: true },
      components: { input: { defaultVariant: 'outline' } }
    })
  })

  describe('rendering', () => {
    it('renders an input inside a root wrapper', () => {
      const { container } = render(<Input aria-label="Name" />)

      const root = getRoot(container)
      const input = screen.getByRole('textbox', { name: 'Name' })

      expect(root.tagName).toBe('DIV')
      expect(root).toContainElement(input)
    })

    it('applies the base classes to the root and the input', () => {
      const { container } = render(<Input aria-label="Name" />)

      expect(getRoot(container)).toHaveClass('input-root')
      expect(screen.getByRole('textbox')).toHaveClass('input-content')
    })

    it('does not render prefix and suffix by default', () => {
      const { container } = render(<Input aria-label="Name" />)

      expect(getRoot(container).children).toHaveLength(1)
    })

    it('renders the prefix before the input', () => {
      const { container } = render(<Input aria-label="Name" prefix={<i data-testid="prefix" />} />)

      const root = getRoot(container)

      expect(screen.getByTestId('prefix')).toBeInTheDocument()
      expect(root.firstElementChild).toHaveClass('input-prefix')
      expect(root.lastElementChild?.tagName).toBe('INPUT')
    })

    it('renders the suffix after the input', () => {
      const { container } = render(<Input aria-label="Name" suffix={<i data-testid="suffix" />} />)

      const root = getRoot(container)

      expect(screen.getByTestId('suffix')).toBeInTheDocument()
      expect(root.firstElementChild?.tagName).toBe('INPUT')
      expect(root.lastElementChild).toHaveClass('input-suffix')
    })

    it('renders prefix, input and suffix in the right order', () => {
      const { container } = render(
        <Input
          aria-label="Name"
          prefix={<i data-testid="prefix" />}
          suffix={<i data-testid="suffix" />}
        />
      )

      const [first, second, third] = Array.from(getRoot(container).children)

      expect(first).toContainElement(screen.getByTestId('prefix'))
      expect(second.tagName).toBe('INPUT')
      expect(third).toContainElement(screen.getByTestId('suffix'))
    })
  })

  describe('ref', () => {
    it('forwards the ref to the <input> element', () => {
      const ref = createRef<HTMLInputElement>()

      render(<Input aria-label="Name" ref={ref} />)

      expect(ref.current).toBeInstanceOf(HTMLInputElement)
      expect(ref.current).toBe(screen.getByRole('textbox'))
    })

    it('has a displayName', () => {
      expect(Input.displayName).toBe('Input')
    })
  })

  describe('colors', () => {
    it('uses the "neutral" color by default', () => {
      const { container } = render(<Input aria-label="Name" />)

      expect(getRoot(container)).toHaveClass('input--neutral')
    })

    it('applies the color passed through the color prop', () => {
      const { container } = render(<Input aria-label="Name" color="primary" />)

      const root = getRoot(container)

      expect(root).toHaveClass('input--primary')
      expect(root).not.toHaveClass('input--neutral')
    })

    it('applies "danger" when isDanger is true', () => {
      const { container } = render(<Input aria-label="Name" isDanger />)

      expect(getRoot(container)).toHaveClass('input--danger')
    })

    it('isDanger overrides the color prop', () => {
      const { container } = render(<Input aria-label="Name" isDanger color="primary" />)

      const root = getRoot(container)

      expect(root).toHaveClass('input--danger')
      expect(root).not.toHaveClass('input--primary')
    })
  })

  describe('style variants', () => {
    it('resolves radius, transitionColor and variant from the provider', () => {
      render(<Input aria-label="Name" />)

      expect(mockInputStyles).toHaveBeenCalledWith({
        fullWidth: false,
        radius: 'md',
        transitionColor: true,
        variant: 'outline'
      })
    })

    it('props take precedence over the provider values', () => {
      render(
        <Input aria-label="Name" radius="full" variant="solid" transitionColor={false} fullWidth />
      )

      expect(mockInputStyles).toHaveBeenCalledWith({
        fullWidth: true,
        radius: 'full',
        transitionColor: false,
        variant: 'solid'
      })
    })

    it('respects transitionColor={false} even if the provider enables it', () => {
      render(<Input aria-label="Name" transitionColor={false} />)

      expect(mockInputStyles).toHaveBeenCalledWith(
        expect.objectContaining({ transitionColor: false })
      )
    })

    it('forwards fullWidth to the styles', () => {
      render(<Input aria-label="Name" fullWidth />)

      expect(mockInputStyles).toHaveBeenCalledWith(expect.objectContaining({ fullWidth: true }))
    })

    it('passes undefined values when the provider has no configuration', () => {
      mockUseNSUI.mockReturnValue({ application: undefined, components: undefined })

      expect(() => render(<Input aria-label="Name" />)).not.toThrow()

      expect(mockInputStyles).toHaveBeenCalledWith({
        fullWidth: false,
        radius: undefined,
        transitionColor: undefined,
        variant: undefined
      })
    })
  })

  describe('classNames', () => {
    it('merges classNames.root into the root', () => {
      const { container } = render(<Input aria-label="Name" classNames={{ root: 'my-root' }} />)

      const root = getRoot(container)

      expect(root).toHaveClass('input-root')
      expect(root).toHaveClass('my-root')
    })

    it('merges classNames.content into the input', () => {
      render(<Input aria-label="Name" classNames={{ content: 'my-content' }} />)

      const input = screen.getByRole('textbox')

      expect(input).toHaveClass('input-content')
      expect(input).toHaveClass('my-content')
    })

    it('merges classNames.prefix into the prefix', () => {
      const { container } = render(
        <Input aria-label="Name" prefix={<i />} classNames={{ prefix: 'my-prefix' }} />
      )

      const prefix = getRoot(container).firstElementChild

      expect(prefix).toHaveClass('input-prefix')
      expect(prefix).toHaveClass('my-prefix')
    })

    it('merges classNames.suffix into the suffix', () => {
      const { container } = render(
        <Input aria-label="Name" suffix={<i />} classNames={{ suffix: 'my-suffix' }} />
      )

      const suffix = getRoot(container).lastElementChild

      expect(suffix).toHaveClass('input-suffix')
      expect(suffix).toHaveClass('my-suffix')
    })
  })

  describe('styles', () => {
    it('applies styles.root to the root', () => {
      const { container } = render(
        <Input aria-label="Name" styles={{ root: { marginTop: '4px' } }} />
      )

      expect(getRoot(container)).toHaveStyle({ marginTop: '4px' })
    })

    it('applies styles.content to the input', () => {
      render(<Input aria-label="Name" styles={{ content: { color: '#f00' } }} />)

      expect(screen.getByRole('textbox')).toHaveStyle({ color: '#f00' })
    })

    it('applies styles.prefix to the prefix', () => {
      const { container } = render(
        <Input aria-label="Name" prefix={<i />} styles={{ prefix: { paddingLeft: '8px' } }} />
      )

      expect(getRoot(container).firstElementChild).toHaveStyle({ paddingLeft: '8px' })
    })

    it('applies styles.suffix to the suffix', () => {
      const { container } = render(
        <Input aria-label="Name" suffix={<i />} styles={{ suffix: { paddingRight: '8px' } }} />
      )

      expect(getRoot(container).lastElementChild).toHaveStyle({ paddingRight: '8px' })
    })
  })

  describe('props forwarded to AriaInput', () => {
    it('forwards native attributes such as placeholder, type and name', () => {
      render(<Input aria-label="Email" placeholder="you@mail.com" type="email" name="email" />)

      const input = screen.getByRole('textbox', { name: 'Email' })

      expect(input).toHaveAttribute('placeholder', 'you@mail.com')
      expect(input).toHaveAttribute('type', 'email')
      expect(input).toHaveAttribute('name', 'email')
    })

    it('does not forward the custom props to the DOM input', () => {
      render(
        <Input
          aria-label="Name"
          isDanger
          fullWidth
          radius="md"
          variant="solid"
          transitionColor
          classNames={{ root: 'x' }}
          styles={{ root: {} }}
        />
      )

      const input = screen.getByRole('textbox')

      expect(input).not.toHaveAttribute('isDanger')
      expect(input).not.toHaveAttribute('fullWidth')
      expect(input).not.toHaveAttribute('radius')
      expect(input).not.toHaveAttribute('variant')
      expect(input).not.toHaveAttribute('classNames')
      expect(input).not.toHaveAttribute('styles')
    })

    it('can be disabled', () => {
      render(<Input aria-label="Name" disabled />)

      expect(screen.getByRole('textbox')).toBeDisabled()
    })

    it('can be read-only', () => {
      render(<Input aria-label="Name" readOnly />)

      expect(screen.getByRole('textbox')).toHaveAttribute('readonly')
    })
  })

  describe('interactions', () => {
    it('calls onChange and updates the value when the user types', async () => {
      const user = userEvent.setup()
      const onChange = jest.fn()

      render(<Input aria-label="Name" onChange={onChange} />)

      const input = screen.getByRole('textbox')

      await user.type(input, 'abc')

      expect(onChange).toHaveBeenCalledTimes(3)
      expect(input).toHaveValue('abc')
    })

    it('does not accept typing when disabled', async () => {
      const user = userEvent.setup()
      const onChange = jest.fn()

      render(<Input aria-label="Name" onChange={onChange} disabled />)

      await user.type(screen.getByRole('textbox'), 'abc')

      expect(onChange).not.toHaveBeenCalled()
      expect(screen.getByRole('textbox')).toHaveValue('')
    })

    it('respects a controlled value', () => {
      render(<Input aria-label="Name" value="controlled" onChange={() => {}} />)

      expect(screen.getByRole('textbox')).toHaveValue('controlled')
    })

    it('calls onFocus and onBlur', async () => {
      const user = userEvent.setup()
      const onFocus = jest.fn()
      const onBlur = jest.fn()

      render(<Input aria-label="Name" onFocus={onFocus} onBlur={onBlur} />)

      await user.click(screen.getByRole('textbox'))
      await user.tab()

      expect(onFocus).toHaveBeenCalledTimes(1)
      expect(onBlur).toHaveBeenCalledTimes(1)
    })
  })
})
