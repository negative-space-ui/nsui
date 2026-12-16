import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Body } from './Body'

const mockBodyStyles = jest.fn()

jest.mock('./Body.styles', () => ({
  bodyStyles: (...args: unknown[]) => mockBodyStyles(...args)
}))

describe('<Body />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockBodyStyles.mockReturnValue('body-base')
  })

  it('renders a <span> by default with the base classes and the default "neutral" color', () => {
    render(<Body>Text</Body>)

    const body = screen.getByText('Text')

    expect(body.tagName).toBe('SPAN')
    expect(body).toHaveClass('body-base', 'body--neutral')
  })

  it('renders the element passed through elementType', () => {
    render(<Body elementType="p">Text</Body>)

    expect(screen.getByText('Text').tagName).toBe('P')
  })

  it('applies a custom color class instead of the default', () => {
    render(<Body color="muted">Text</Body>)

    const body = screen.getByText('Text')

    expect(body).toHaveClass('body--muted')
    expect(body).not.toHaveClass('body--neutral')
  })

  it('calls the styles with the default values', () => {
    render(<Body>Text</Body>)

    expect(mockBodyStyles).toHaveBeenCalledWith({
      underline: false,
      italic: false,
      weight: 'normal',
      transitionColor: false
    })
  })

  it('forwards underline, italic, weight and transitionColor to the styles', () => {
    render(
      <Body underline italic weight="bold" transitionColor>
        Text
      </Body>
    )

    expect(mockBodyStyles).toHaveBeenCalledWith({
      underline: true,
      italic: true,
      weight: 'bold',
      transitionColor: true
    })
  })

  it('merges a custom className', () => {
    render(<Body className="my-class">Text</Body>)

    expect(screen.getByText('Text')).toHaveClass('body-base', 'my-class')
  })

  it('forwards native attributes without leaking the custom props to the DOM', () => {
    render(
      <Body id="intro" underline italic weight="bold" transitionColor color="muted">
        Text
      </Body>
    )

    const body = screen.getByText('Text')

    expect(body).toHaveAttribute('id', 'intro')
    expect(body).not.toHaveAttribute('underline')
    expect(body).not.toHaveAttribute('italic')
    expect(body).not.toHaveAttribute('weight')
    expect(body).not.toHaveAttribute('transitionColor')
  })
})
