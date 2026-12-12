import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import { useRipple } from '@/hooks/useRipple'

import { Button } from './Button'

const mockCreateRipple = jest.fn()
const mockUseNSUI = jest.fn()

jest.mock('@/hooks/useRipple', () => ({
  useRipple: jest.fn((ref: unknown) => ({
    ref,
    createRipple: (...args: unknown[]) => mockCreateRipple(...args)
  }))
}))

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

describe('<Button />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockUseNSUI.mockReturnValue({ application: { radius: 'md' } })
  })

  describe('rendering', () => {
    it('renders children inside a button', () => {
      render(<Button>Click me</Button>)

      expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
      expect(screen.getByText('Click me')).toBeInTheDocument()
    })

    it('does not render prefix and suffix by default', () => {
      const { container } = render(<Button>Text</Button>)

      expect(container.querySelectorAll('button > span')).toHaveLength(1)
    })

    it('renders the prefix before the content', () => {
      render(<Button prefix={<i data-testid="prefix" />}>Text</Button>)

      const prefix = screen.getByTestId('prefix')
      const content = screen.getByText('Text')

      expect(prefix).toBeInTheDocument()
      expect(
        prefix.compareDocumentPosition(content) & Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy()
    })

    it('renders the suffix after the content', () => {
      render(<Button suffix={<i data-testid="suffix" />}>Text</Button>)

      const suffix = screen.getByTestId('suffix')
      const content = screen.getByText('Text')

      expect(suffix).toBeInTheDocument()
      expect(
        content.compareDocumentPosition(suffix) & Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy()
    })

    it('renders prefix and suffix together', () => {
      render(
        <Button prefix={<i data-testid="prefix" />} suffix={<i data-testid="suffix" />}>
          Text
        </Button>
      )

      expect(screen.getByTestId('prefix')).toBeInTheDocument()
      expect(screen.getByTestId('suffix')).toBeInTheDocument()
    })
  })

  describe('ref', () => {
    it('passes the forwarded ref to useRipple', () => {
      const ref = createRef<HTMLButtonElement>()

      render(<Button ref={ref}>Text</Button>)

      expect(useRipple).toHaveBeenCalledWith(ref)
    })
  })

  describe('colors', () => {
    it('uses the "neutral" color by default', () => {
      render(<Button>Text</Button>)

      expect(screen.getByRole('button')).toHaveClass('button--neutral')
    })

    it('applies the color passed through the color prop', () => {
      render(<Button color="primary">Text</Button>)

      expect(screen.getByRole('button')).toHaveClass('button--primary')
    })

    it('applies "danger" when isDanger is true', () => {
      render(<Button isDanger>Text</Button>)

      expect(screen.getByRole('button')).toHaveClass('button--danger')
    })

    it('isDanger overrides the color prop', () => {
      render(
        <Button isDanger color="primary">
          Text
        </Button>
      )

      const button = screen.getByRole('button')

      expect(button).toHaveClass('button--danger')
      expect(button).not.toHaveClass('button--primary')
    })
  })

  describe('classNames', () => {
    it('keeps the custom classNames', () => {
      render(<Button classNames={{ root: 'my-class' }}>Text</Button>)

      expect(screen.getByRole('button')).toHaveClass('my-class')
    })
  })

  describe('styles', () => {
    it('applies custom styles to the root element', () => {
      render(<Button styles={{ root: { color: '#ff0000' } }}>Text</Button>)

      const button = screen.getByRole('button')

      expect(button).toHaveStyle('color: #ff0000')
    })
  })

  describe('interactions', () => {
    it('calls onPress when clicked', async () => {
      const user = userEvent.setup()
      const onPress = jest.fn()

      render(<Button onPress={onPress}>Text</Button>)

      await user.click(screen.getByRole('button'))

      expect(onPress).toHaveBeenCalledTimes(1)
    })

    it('does not call onPress when isDisabled', async () => {
      const user = userEvent.setup()
      const onPress = jest.fn()

      render(
        <Button onPress={onPress} isDisabled>
          Text
        </Button>
      )

      await user.click(screen.getByRole('button'))

      expect(onPress).not.toHaveBeenCalled()
      expect(screen.getByRole('button')).toBeDisabled()
    })

    it('can be activated with the keyboard (Enter and Space)', async () => {
      const user = userEvent.setup()
      const onPress = jest.fn()

      render(<Button onPress={onPress}>Text</Button>)

      screen.getByRole('button').focus()

      await user.keyboard('{Enter}')
      await user.keyboard(' ')

      expect(onPress).toHaveBeenCalledTimes(2)
    })
  })

  describe('ripple', () => {
    it('creates a ripple on pointer down by default (solid variant)', async () => {
      const user = userEvent.setup()

      render(<Button>Text</Button>)

      await user.pointer({
        keys: '[MouseLeft>]',
        target: screen.getByRole('button'),
        coords: { clientX: 10, clientY: 20 }
      })

      expect(mockCreateRipple).toHaveBeenCalledTimes(1)
      expect(mockCreateRipple).toHaveBeenCalledWith({ x: 10, y: 20 })
    })

    it.each(['none', 'ghost'] as const)(
      'does not create a ripple by default on the "%s" variant',
      async (variant) => {
        const user = userEvent.setup()

        render(<Button variant={variant}>Text</Button>)

        await user.pointer({
          keys: '[MouseLeft>]',
          target: screen.getByRole('button')
        })

        expect(mockCreateRipple).not.toHaveBeenCalled()
      }
    )

    it('creates a ripple on the "ghost" variant when animation.ripple is true', async () => {
      const user = userEvent.setup()

      render(
        <Button variant="ghost" animation={{ ripple: true }}>
          Text
        </Button>
      )

      await user.pointer({
        keys: '[MouseLeft>]',
        target: screen.getByRole('button')
      })

      expect(mockCreateRipple).toHaveBeenCalledTimes(1)
    })

    it('does not create a ripple when animation.ripple is false', async () => {
      const user = userEvent.setup()

      render(<Button animation={{ ripple: false }}>Text</Button>)

      await user.pointer({
        keys: '[MouseLeft>]',
        target: screen.getByRole('button')
      })

      expect(mockCreateRipple).not.toHaveBeenCalled()
    })

    it('does not create a ripple when isDisabled', async () => {
      const user = userEvent.setup()

      render(<Button isDisabled>Text</Button>)

      await user.pointer({
        keys: '[MouseLeft>]',
        target: screen.getByRole('button')
      })

      expect(mockCreateRipple).not.toHaveBeenCalled()
    })

    it('does not create a ripple when isPending', async () => {
      const user = userEvent.setup()

      render(<Button isPending>Text</Button>)

      await user.pointer({
        keys: '[MouseLeft>]',
        target: screen.getByRole('button')
      })

      expect(mockCreateRipple).not.toHaveBeenCalled()
    })
  })

  describe('props forwarded to AriaButton', () => {
    it('forwards attributes such as type, aria-label and data-*', () => {
      render(
        <Button type="submit" aria-label="Submit" data-testid="btn">
          Text
        </Button>
      )

      const button = screen.getByTestId('btn')

      expect(button).toHaveAttribute('type', 'submit')
      expect(button).toHaveAttribute('aria-label', 'Submit')
    })
  })

  describe('radius', () => {
    it('reads the radius from the provider when the prop is not provided', () => {
      render(<Button>Text</Button>)

      expect(screen.getByRole('button')).toBeInTheDocument()
      expect(mockUseNSUI).toHaveBeenCalled()
    })

    it('does not crash when application is undefined', () => {
      mockUseNSUI.mockReturnValue({ application: undefined })

      expect(() => render(<Button>Text</Button>)).not.toThrow()
    })
  })
})
