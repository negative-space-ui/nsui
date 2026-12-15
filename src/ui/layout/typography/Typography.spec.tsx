import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Typography, type TypographyAs } from './Typography'

const mockUseNSUI = jest.fn()
const mockTypographyStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Typography.styles', () => ({
  typographyStyles: (...args: unknown[]) => mockTypographyStyles(...args)
}))

const nonParagraphTags: TypographyAs[] = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span']

describe('<Typography />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockTypographyStyles.mockReturnValue('typography-base')
    mockUseNSUI.mockReturnValue({ application: { transitionColor: true } })
  })

  it('renders a <p> by default with the base classes and the default "neutral" color', () => {
    render(<Typography>Text</Typography>)

    const element = screen.getByText('Text')

    expect(element.tagName).toBe('P')
    expect(element).toHaveClass('typography-base', 'typography--neutral')
  })

  it.each<TypographyAs>(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span'])(
    'renders a <%s> and forwards the tag to the styles',
    (tag) => {
      render(<Typography as={tag}>Text</Typography>)

      expect(screen.getByText('Text').tagName).toBe(tag.toUpperCase())
      expect(mockTypographyStyles).toHaveBeenCalledWith(expect.objectContaining({ as: tag }))
    }
  )

  it('applies a custom color class instead of the default', () => {
    render(<Typography color="primary">Text</Typography>)

    const element = screen.getByText('Text')

    expect(element).toHaveClass('typography--primary')
    expect(element).not.toHaveClass('typography--neutral')
  })

  it('merges a custom className', () => {
    render(<Typography className="my-class">Text</Typography>)

    expect(screen.getByText('Text')).toHaveClass('typography-base', 'my-class')
  })

  it('calls the styles with the default values', () => {
    render(<Typography>Text</Typography>)

    expect(mockTypographyStyles).toHaveBeenCalledWith({
      as: 'p',
      transitionColor: true,
      weight: 'normal',
      underline: false,
      italic: false
    })
  })

  it('forwards underline and italic to the styles', () => {
    render(
      <Typography underline italic>
        Text
      </Typography>
    )

    expect(mockTypographyStyles).toHaveBeenCalledWith(
      expect.objectContaining({ underline: true, italic: true })
    )
  })

  it('resolves transitionColor from the provider and lets the prop override it', () => {
    const { rerender } = render(<Typography>Text</Typography>)

    expect(mockTypographyStyles).toHaveBeenLastCalledWith(
      expect.objectContaining({ transitionColor: true })
    )

    rerender(<Typography transitionColor={false}>Text</Typography>)

    expect(mockTypographyStyles).toHaveBeenLastCalledWith(
      expect.objectContaining({ transitionColor: false })
    )
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined })

    expect(() => render(<Typography>Text</Typography>)).not.toThrow()
    expect(mockTypographyStyles).toHaveBeenCalledWith(
      expect.objectContaining({ transitionColor: undefined })
    )
  })

  it.each(['normal', 'medium', 'semibold', 'bold'] as const)(
    'respects weight="%s" on a <p>',
    (weight) => {
      render(<Typography weight={weight}>Text</Typography>)

      expect(mockTypographyStyles).toHaveBeenCalledWith(expect.objectContaining({ weight }))
    }
  )

  it.each(nonParagraphTags)('forces "semibold" on <%s>, ignoring the weight prop', (tag) => {
    render(
      <Typography as={tag} weight="bold">
        Text
      </Typography>
    )

    expect(mockTypographyStyles).toHaveBeenCalledWith(
      expect.objectContaining({ as: tag, weight: 'semibold' })
    )
  })

  it('forwards native attributes without leaking the custom props to the DOM', () => {
    render(
      <Typography id="intro" data-testid="typo" underline italic color="primary" weight="bold">
        Text
      </Typography>
    )

    const element = screen.getByTestId('typo')

    expect(element).toHaveAttribute('id', 'intro')
    expect(element).not.toHaveAttribute('underline')
    expect(element).not.toHaveAttribute('italic')
    expect(element).not.toHaveAttribute('weight')
    expect(element).not.toHaveAttribute('color')
  })
})
