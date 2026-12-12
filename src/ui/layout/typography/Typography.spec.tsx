import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Typography, type TypographyAs } from './Typography'

const mockTypographyStyles = jest.fn()

jest.mock('./Typography.styles', () => ({
  typographyStyles: (...args: unknown[]) => mockTypographyStyles(...args)
}))

const nonParagraphTags: TypographyAs[] = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span']

describe('<Typography />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockTypographyStyles.mockReturnValue('typography-base')
  })

  describe('rendering', () => {
    it('renders children', () => {
      render(<Typography>Hello world</Typography>)

      expect(screen.getByText('Hello world')).toBeInTheDocument()
    })

    it('renders a <p> by default', () => {
      render(<Typography>Text</Typography>)

      expect(screen.getByText('Text').tagName).toBe('P')
    })

    it.each<TypographyAs>(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span'])(
      'renders a <%s> when as="%s"',
      (tag) => {
        render(<Typography as={tag}>Text</Typography>)

        expect(screen.getByText('Text').tagName).toBe(tag.toUpperCase())
      }
    )

    it('exposes headings with the correct accessibility role', () => {
      render(<Typography as="h2">Title</Typography>)

      expect(screen.getByRole('heading', { level: 2, name: 'Title' })).toBeInTheDocument()
    })

    it('does not leak the "as" prop to the DOM', () => {
      render(<Typography as="span">Text</Typography>)

      expect(screen.getByText('Text')).not.toHaveAttribute('as')
    })
  })

  describe('className', () => {
    it('applies the classes returned by typographyStyles', () => {
      render(<Typography>Text</Typography>)

      expect(screen.getByText('Text')).toHaveClass('typography-base')
    })

    it('merges a custom className', () => {
      render(<Typography className="my-class">Text</Typography>)

      const element = screen.getByText('Text')

      expect(element).toHaveClass('typography-base')
      expect(element).toHaveClass('my-class')
    })
  })

  describe('color', () => {
    it('uses the "neutral" color by default', () => {
      render(<Typography>Text</Typography>)

      expect(screen.getByText('Text')).toHaveClass('typography--neutral')
    })

    it.each(['neutral', 'muted'] as const)('applies the built-in "%s" color', (color) => {
      render(<Typography color={color}>Text</Typography>)

      expect(screen.getByText('Text')).toHaveClass(`typography--${color}`)
    })

    it('applies a custom color string', () => {
      render(<Typography color="primary">Text</Typography>)

      const element = screen.getByText('Text')

      expect(element).toHaveClass('typography--primary')
      expect(element).not.toHaveClass('typography--neutral')
    })
  })

  describe('style variants', () => {
    it('calls typographyStyles with the default values', () => {
      render(<Typography>Text</Typography>)

      expect(mockTypographyStyles).toHaveBeenCalledWith({
        as: 'p',
        transitionColor: true,
        weight: 'normal',
        underline: false,
        italic: false
      })
    })

    it('forwards the "as" tag to typographyStyles', () => {
      render(<Typography as="h3">Text</Typography>)

      expect(mockTypographyStyles).toHaveBeenCalledWith(expect.objectContaining({ as: 'h3' }))
    })

    it('forwards underline and italic', () => {
      render(
        <Typography underline italic>
          Text
        </Typography>
      )

      expect(mockTypographyStyles).toHaveBeenCalledWith(
        expect.objectContaining({ underline: true, italic: true })
      )
    })

    it('enables transitionColor by default', () => {
      render(<Typography>Text</Typography>)

      expect(mockTypographyStyles).toHaveBeenCalledWith(
        expect.objectContaining({ transitionColor: true })
      )
    })

    it('allows disabling transitionColor', () => {
      render(<Typography transitionColor={false}>Text</Typography>)

      expect(mockTypographyStyles).toHaveBeenCalledWith(
        expect.objectContaining({ transitionColor: false })
      )
    })
  })

  describe('weight', () => {
    it('defaults to "normal" on a <p> when weight is not provided', () => {
      render(<Typography>Text</Typography>)

      expect(mockTypographyStyles).toHaveBeenCalledWith(
        expect.objectContaining({ as: 'p', weight: 'normal' })
      )
    })

    it('falls back to "normal" on a <p> when weight is explicitly undefined', () => {
      render(<Typography weight={undefined}>Text</Typography>)

      expect(mockTypographyStyles).toHaveBeenCalledWith(
        expect.objectContaining({ weight: 'normal' })
      )
    })

    it.each(['normal', 'medium', 'semibold', 'bold'] as const)(
      'respects weight="%s" on a <p>',
      (weight) => {
        render(<Typography weight={weight}>Text</Typography>)

        expect(mockTypographyStyles).toHaveBeenCalledWith(expect.objectContaining({ weight }))
      }
    )

    it.each(nonParagraphTags)('uses "semibold" on <%s> and ignores the weight prop', (tag) => {
      render(
        <Typography as={tag} weight="bold">
          Text
        </Typography>
      )

      expect(mockTypographyStyles).toHaveBeenCalledWith(
        expect.objectContaining({ as: tag, weight: 'semibold' })
      )
    })

    it.each(nonParagraphTags)('uses "semibold" on <%s> when weight is not provided', (tag) => {
      render(<Typography as={tag}>Text</Typography>)

      expect(mockTypographyStyles).toHaveBeenCalledWith(
        expect.objectContaining({ as: tag, weight: 'semibold' })
      )
    })
  })

  describe('props forwarding', () => {
    it('forwards native attributes such as id, title and data-*', () => {
      render(
        <Typography id="intro" title="Introduction" data-testid="typo">
          Text
        </Typography>
      )

      const element = screen.getByTestId('typo')

      expect(element).toHaveAttribute('id', 'intro')
      expect(element).toHaveAttribute('title', 'Introduction')
    })

    it('forwards aria attributes', () => {
      render(<Typography aria-label="Description">Text</Typography>)

      expect(screen.getByLabelText('Description')).toBeInTheDocument()
    })

    it('forwards element-specific props (e.g. onClick)', () => {
      const onClick = jest.fn()

      render(<Typography onClick={onClick}>Text</Typography>)

      screen.getByText('Text').click()

      expect(onClick).toHaveBeenCalledTimes(1)
    })
  })
})
