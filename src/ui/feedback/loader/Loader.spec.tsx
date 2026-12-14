import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'

import { Loader } from './Loader'

const mockUseNSUI = jest.fn()
const mockLoaderStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Loader.styles', () => ({
  loaderStyles: (...args: unknown[]) => mockLoaderStyles(...args)
}))

describe('<Loader />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockLoaderStyles.mockReturnValue('loader-base')
    mockUseNSUI.mockReturnValue({ application: { transitionColor: true } })
  })

  it('renders a div with role "status" and the base classes', () => {
    render(<Loader />)

    const loader = screen.getByRole('status')

    expect(loader.tagName).toBe('DIV')
    expect(loader).toHaveClass('loader-base')
  })

  it('uses the default size, variant and color', () => {
    render(<Loader />)

    expect(mockLoaderStyles).toHaveBeenCalledWith({
      transitionColor: true,
      size: 'md',
      variant: 'spinner'
    })
    expect(screen.getByRole('status')).toHaveClass('loader-muted')
  })

  it('forwards size and variant to the styles', () => {
    render(<Loader size="lg" variant="spinner" />)

    expect(mockLoaderStyles).toHaveBeenCalledWith(
      expect.objectContaining({ size: 'lg', variant: 'spinner' })
    )
  })

  it('applies a custom color class instead of the default', () => {
    render(<Loader color="primary" />)

    const loader = screen.getByRole('status')

    expect(loader).toHaveClass('loader-primary')
    expect(loader).not.toHaveClass('loader-muted')
  })

  it('lets the transitionColor prop override the provider', () => {
    render(<Loader transitionColor={false} />)

    expect(mockLoaderStyles).toHaveBeenCalledWith(
      expect.objectContaining({ transitionColor: false })
    )
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined })

    expect(() => render(<Loader />)).not.toThrow()
    expect(mockLoaderStyles).toHaveBeenCalledWith(
      expect.objectContaining({ transitionColor: undefined })
    )
  })

  it('merges a custom className', () => {
    render(<Loader className="my-class" />)

    expect(screen.getByRole('status')).toHaveClass('loader-base', 'my-class')
  })

  it('forwards HTML attributes and allows overriding the role', () => {
    render(<Loader aria-label="Loading" data-testid="loader" role="alert" />)

    const loader = screen.getByTestId('loader')

    expect(loader).toHaveAttribute('aria-label', 'Loading')
    expect(loader).toHaveAttribute('role', 'alert')
  })
})
