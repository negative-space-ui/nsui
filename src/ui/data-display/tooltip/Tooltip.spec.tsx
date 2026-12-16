import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { Button, TooltipTrigger } from 'react-aria-components'

import { Tooltip, type TooltipProps } from './Tooltip'

const mockUseNSUI = jest.fn()
const mockTooltipStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Tooltip.styles', () => ({
  tooltipStyles: (...args: unknown[]) => mockTooltipStyles(...args)
}))

const renderTooltip = (props: Partial<TooltipProps> = {}, ref?: React.Ref<HTMLDivElement>) =>
  render(
    <TooltipTrigger defaultOpen>
      <Button>Trigger</Button>
      <Tooltip ref={ref} {...props}>
        Tip
      </Tooltip>
    </TooltipTrigger>
  )

describe('<Tooltip />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockTooltipStyles.mockReturnValue('tooltip-base')
    mockUseNSUI.mockReturnValue({
      application: { radius: 'md', transitionColor: true },
      components: { tooltip: { defaultAnimations: { scale: true, fade: false } } }
    })
  })

  it('renders the content with the base classes when open', () => {
    renderTooltip()

    const tooltip = screen.getByRole('tooltip')

    expect(tooltip).toHaveTextContent('Tip')
    expect(tooltip).toHaveClass('tooltip-base')
  })

  it('merges a string className', () => {
    renderTooltip({ className: 'my-class' })

    expect(screen.getByRole('tooltip')).toHaveClass('tooltip-base', 'my-class')
  })

  it('merges a className function, calling it with the render values', () => {
    const className = jest.fn(() => 'from-fn')

    renderTooltip({ className })

    expect(screen.getByRole('tooltip')).toHaveClass('tooltip-base', 'from-fn')
    expect(className).toHaveBeenCalledWith(
      expect.objectContaining({ isEntering: expect.any(Boolean) })
    )
  })

  it('resolves radius, transitionColor and animations from the provider', () => {
    renderTooltip()

    expect(mockTooltipStyles).toHaveBeenLastCalledWith({
      radius: 'md',
      transitionColor: true,
      animationScale: true,
      animationFade: false
    })
  })

  it('lets props override the provider values, falling back per animation key', () => {
    renderTooltip({ radius: 'full', transitionColor: false, animation: { fade: true } })

    expect(mockTooltipStyles).toHaveBeenLastCalledWith({
      radius: 'full',
      transitionColor: false,
      animationScale: true,
      animationFade: true
    })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined, components: undefined })

    expect(() => renderTooltip()).not.toThrow()
    expect(mockTooltipStyles).toHaveBeenLastCalledWith({
      radius: undefined,
      transitionColor: undefined,
      animationScale: undefined,
      animationFade: undefined
    })
  })

  it('forwards the ref to the tooltip element', () => {
    const ref = createRef<HTMLDivElement>()

    renderTooltip({}, ref)

    expect(ref.current).toBe(screen.getByRole('tooltip'))
  })
})
