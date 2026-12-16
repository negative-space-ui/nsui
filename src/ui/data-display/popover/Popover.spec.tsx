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
    mockPopoverStyles.mockReturnValue('popover-base')
    mockUseNSUI.mockReturnValue({
      application: { radius: 'md', transitionColor: true },
      components: { popover: { defaultAnimations: { scale: true, fade: false } } }
    })
  })

  it('renders the content with the base classes when open', () => {
    renderPopover()

    expect(screen.getByText('Content')).toBeInTheDocument()
    expect(screen.getByTestId('popover')).toHaveClass('popover-base')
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
      transitionColor: true,
      animationScale: true,
      animationFade: false
    })
  })

  it('lets props override the provider values, falling back per animation key', () => {
    renderPopover({ radius: 'full', transitionColor: false, animation: { fade: true } })

    expect(mockPopoverStyles).toHaveBeenLastCalledWith({
      radius: 'full',
      transitionColor: false,
      animationScale: true,
      animationFade: true
    })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined, components: undefined })

    expect(() => renderPopover()).not.toThrow()
    expect(mockPopoverStyles).toHaveBeenLastCalledWith({
      radius: undefined,
      transitionColor: undefined,
      animationScale: undefined,
      animationFade: undefined
    })
  })

  it('forwards the ref to the popover element', () => {
    const ref = createRef<HTMLDivElement>()

    renderPopover({}, ref)

    expect(ref.current).toBe(screen.getByTestId('popover'))
  })
})
