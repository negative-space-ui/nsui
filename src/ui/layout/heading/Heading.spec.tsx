import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Heading } from './Heading'

const mockHeadingStyles = jest.fn()

jest.mock('./Heading.styles', () => ({
  headingStyles: (...args: unknown[]) => mockHeadingStyles(...args)
}))

describe('<Heading />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockHeadingStyles.mockReturnValue('heading-base')
  })

  it('renders an <h1> by default with the base classes', () => {
    render(<Heading>Title</Heading>)

    const heading = screen.getByRole('heading', { level: 1, name: 'Title' })

    expect(heading.tagName).toBe('H1')
    expect(heading).toHaveClass('heading-base')
  })

  it.each([1, 2, 3, 4, 5, 6] as const)(
    'renders an <h%s> and forwards the level to the styles',
    (level) => {
      render(<Heading level={level}>Title</Heading>)

      expect(screen.getByRole('heading', { level })).toBeInTheDocument()
      expect(mockHeadingStyles).toHaveBeenCalledWith(expect.objectContaining({ level }))
    }
  )

  it('calls the styles with the default values', () => {
    render(<Heading>Title</Heading>)

    expect(mockHeadingStyles).toHaveBeenCalledWith({
      level: 1,
      underline: false,
      italic: false,
      weight: 'semibold',
      transitionColor: false
    })
  })

  it('forwards underline, italic, weight and transitionColor to the styles', () => {
    render(
      <Heading underline italic weight="bold" transitionColor>
        Title
      </Heading>
    )

    expect(mockHeadingStyles).toHaveBeenCalledWith({
      level: 1,
      underline: true,
      italic: true,
      weight: 'bold',
      transitionColor: true
    })
  })

  it('merges a custom className', () => {
    render(<Heading className="my-class">Title</Heading>)

    expect(screen.getByRole('heading')).toHaveClass('heading-base', 'my-class')
  })

  it('forwards native attributes without leaking the custom props to the DOM', () => {
    render(
      <Heading id="intro" underline italic weight="bold" transitionColor>
        Title
      </Heading>
    )

    const heading = screen.getByRole('heading')

    expect(heading).toHaveAttribute('id', 'intro')
    expect(heading).not.toHaveAttribute('underline')
    expect(heading).not.toHaveAttribute('italic')
    expect(heading).not.toHaveAttribute('weight')
    expect(heading).not.toHaveAttribute('transitionColor')
  })
})
