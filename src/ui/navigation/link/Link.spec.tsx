import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import { Link } from './Link'

const mockUseNSUI = jest.fn()
const mockLinkStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Link.styles', () => ({
  linkStyles: (...args: unknown[]) => mockLinkStyles(...args)
}))

describe('<Link />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockLinkStyles.mockReturnValue('link-base')
    mockUseNSUI.mockReturnValue({
      application: { transitionColor: true },
      components: { link: { defaultUnderline: true } }
    })
  })

  it('renders an <a> with the base classes and the default "neutral" color', () => {
    render(<Link href="/home">Home</Link>)

    const link = screen.getByRole('link', { name: 'Home' })

    expect(link.tagName).toBe('A')
    expect(link).toHaveAttribute('href', '/home')
    expect(link).toHaveClass('link-base', 'link--neutral')
  })

  it('applies a custom color class instead of the default', () => {
    render(
      <Link href="/home" color="muted">
        Home
      </Link>
    )

    const link = screen.getByRole('link')

    expect(link).toHaveClass('link--muted')
    expect(link).not.toHaveClass('link--neutral')
  })

  it('merges a string className', () => {
    render(
      <Link href="/home" className="my-class">
        Home
      </Link>
    )

    expect(screen.getByRole('link')).toHaveClass('link-base', 'my-class')
  })

  it('merges a className function, calling it with the render values', () => {
    const className = jest.fn(() => 'from-fn')

    render(
      <Link href="/home" className={className}>
        Home
      </Link>
    )

    expect(screen.getByRole('link')).toHaveClass('link-base', 'from-fn')
    expect(className).toHaveBeenCalledWith(
      expect.objectContaining({ isHovered: expect.any(Boolean) })
    )
  })

  it('resolves underline and transitionColor from the provider and lets props override them', () => {
    const { rerender } = render(<Link href="/home">Home</Link>)

    expect(mockLinkStyles).toHaveBeenLastCalledWith({
      weight: undefined,
      underline: true,
      italic: undefined,
      transitionColor: true
    })

    rerender(
      <Link href="/home" underline={false} transitionColor={false} weight="bold" italic>
        Home
      </Link>
    )

    expect(mockLinkStyles).toHaveBeenLastCalledWith({
      weight: 'bold',
      underline: false,
      italic: true,
      transitionColor: false
    })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined, components: undefined })

    expect(() => render(<Link href="/home">Home</Link>)).not.toThrow()
    expect(mockLinkStyles).toHaveBeenLastCalledWith({
      weight: undefined,
      underline: undefined,
      italic: undefined,
      transitionColor: undefined
    })
  })

  it('forwards the ref to the anchor element', () => {
    const ref = createRef<HTMLAnchorElement>()

    render(
      <Link href="/home" ref={ref}>
        Home
      </Link>
    )

    expect(ref.current).toBe(screen.getByRole('link'))
  })
})
