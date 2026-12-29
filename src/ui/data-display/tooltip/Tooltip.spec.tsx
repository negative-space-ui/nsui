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
    mockTooltipStyles.mockImplementation(({ animations }) =>
      animations ? `animation-${animations}` : 'tooltip-base'
    )
    mockUseNSUI.mockReturnValue({
      application: { radius: 'md', transitionColor: true },
      components: { tooltip: { defaultAnimations: ['scale'] } }
    })
  })

  it('renders the content with the base classes when open', () => {
    renderTooltip()

    const tooltip = screen.getByRole('tooltip')

    expect(tooltip).toHaveTextContent('Tip')
    expect(tooltip).toHaveClass('tooltip-base', 'animation-scale')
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
      transitionColor: true
    })
    expect(mockTooltipStyles).toHaveBeenCalledWith({ animations: 'scale' })
    expect(mockTooltipStyles).not.toHaveBeenCalledWith({ animations: 'fade' })
  })

  it('lets props replace the provider animations', () => {
    renderTooltip({ radius: 'full', transitionColor: false, animations: ['fade'] })

    expect(mockTooltipStyles).toHaveBeenLastCalledWith({
      radius: 'full',
      transitionColor: false
    })
    expect(screen.getByRole('tooltip')).toHaveClass('animation-fade')
    expect(screen.getByRole('tooltip')).not.toHaveClass('animation-scale')
  })

  it('allows disabling all provider animations with an empty array', () => {
    renderTooltip({ animations: [] })

    expect(screen.getByRole('tooltip')).toHaveClass('tooltip-base')
    expect(screen.getByRole('tooltip')).not.toHaveClass('animation-scale')
    expect(screen.getByRole('tooltip')).not.toHaveClass('animation-fade')
    expect(mockTooltipStyles).not.toHaveBeenCalledWith({ animations: 'scale' })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined, components: undefined })

    expect(() => renderTooltip()).not.toThrow()
    expect(mockTooltipStyles).toHaveBeenLastCalledWith({
      radius: undefined,
      transitionColor: undefined
    })
    expect(mockTooltipStyles).not.toHaveBeenCalledWith(
      expect.objectContaining({ animations: expect.anything() })
    )
  })

  it('forwards the ref to the tooltip element', () => {
    const ref = createRef<HTMLDivElement>()

    renderTooltip({}, ref)

    expect(ref.current).toBe(screen.getByRole('tooltip'))
  })
})
