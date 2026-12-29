import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { Button, Dialog, DialogTrigger } from 'react-aria-components'

import { Popover, type PopoverProps } from './Popover'

const mockUseNSUI = jest.fn()
const mockPopoverStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Popover.styles', () => ({
  popoverStyles: (...args: unknown[]) => mockPopoverStyles(...args)
}))

const renderPopover = (props: Partial<PopoverProps> = {}, ref?: React.Ref<HTMLDivElement>) =>
  render(
    <DialogTrigger defaultOpen>
      <Button>Trigger</Button>
      <Popover data-testid="popover" ref={ref} {...props}>
        <Dialog aria-label="Content">Content</Dialog>
      </Popover>
    </DialogTrigger>
  )

describe('<Popover />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockPopoverStyles.mockImplementation(({ animations }) =>
      animations ? `animation-${animations}` : 'popover-base'
    )
    mockUseNSUI.mockReturnValue({
      application: { radius: 'md', transitionColor: true },
      components: { popover: { defaultAnimations: ['scale'] } }
    })
  })

  it('renders the content with the base classes when open', () => {
    renderPopover()

    expect(screen.getByText('Content')).toBeInTheDocument()
    expect(screen.getByTestId('popover')).toHaveClass('popover-base', 'animation-scale')
  })

  it('merges a string className', () => {
    renderPopover({ className: 'my-class' })

    expect(screen.getByTestId('popover')).toHaveClass('popover-base', 'my-class')
  })

  it('merges a className function, calling it with the render values', () => {
    const className = jest.fn(() => 'from-fn')

    renderPopover({ className })

    expect(screen.getByTestId('popover')).toHaveClass('popover-base', 'from-fn')
    expect(className).toHaveBeenCalledWith(
      expect.objectContaining({ isEntering: expect.any(Boolean) })
    )
  })

  it('resolves radius, transitionColor and animations from the provider', () => {
    renderPopover()

    expect(mockPopoverStyles).toHaveBeenLastCalledWith({
      radius: 'md',
      transitionColor: true
    })
    expect(mockPopoverStyles).toHaveBeenCalledWith({ animations: 'scale' })
    expect(mockPopoverStyles).not.toHaveBeenCalledWith({ animations: 'fade' })
  })

  it('lets props replace the provider animations', () => {
    renderPopover({ radius: 'full', transitionColor: false, animations: ['fade'] })

    expect(mockPopoverStyles).toHaveBeenLastCalledWith({
      radius: 'full',
      transitionColor: false
    })
    expect(screen.getByTestId('popover')).toHaveClass('animation-fade')
    expect(screen.getByTestId('popover')).not.toHaveClass('animation-scale')
  })

  it('allows disabling all provider animations with an empty array', () => {
    renderPopover({ animations: [] })

    expect(screen.getByTestId('popover')).toHaveClass('popover-base')
    expect(screen.getByTestId('popover')).not.toHaveClass('animation-scale')
    expect(screen.getByTestId('popover')).not.toHaveClass('animation-fade')
    expect(mockPopoverStyles).not.toHaveBeenCalledWith({ animations: 'scale' })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined, components: undefined })

    expect(() => renderPopover()).not.toThrow()
    expect(mockPopoverStyles).toHaveBeenLastCalledWith({
      radius: undefined,
      transitionColor: undefined
    })
    expect(mockPopoverStyles).not.toHaveBeenCalledWith(
      expect.objectContaining({ animations: expect.anything() })
    )
  })

  it('forwards the ref to the popover element', () => {
    const ref = createRef<HTMLDivElement>()

    renderPopover({}, ref)

    expect(ref.current).toBe(screen.getByTestId('popover'))
  })
})
