import { forwardRef } from 'react'
import {
  Tooltip as AriaTooltip,
  type TooltipProps as AriaTooltipProps
} from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import type { Radius } from '@/types/radius'
import { cn } from '@/utils/cn'

import { tooltipStyles } from './Tooltip.styles'

export type TooltipProps = AriaTooltipProps & {
  /**
   * The border radius of the tooltip.
   */
  radius?: Radius
  /**
   * Whether to apply a transition to color-related properties.
   */
  transitionColor?: boolean
  /**
   * The animation settings for the tooltip.
   */
  animation?: {
    scale?: boolean
    fade?: boolean
  }
}

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  ({ className = undefined, radius, transitionColor, animation, offset = 10, ...props }, ref) => {
    const { application, components } = useNSUI()

    const resolvedRadius = radius ?? application?.radius

    const resolvedTransitionColor = transitionColor ?? application?.transitionColor

    const resolvedAnimationScale = animation?.scale ?? components?.tooltip?.defaultAnimations?.scale
    const resolvedAnimationFade = animation?.fade ?? components?.tooltip?.defaultAnimations?.fade

    return (
      <AriaTooltip
        ref={ref}
        className={(values) =>
          cn(
            tooltipStyles({
              radius: resolvedRadius,
              transitionColor: resolvedTransitionColor,
              animationScale: resolvedAnimationScale,
              animationFade: resolvedAnimationFade
            }),
            typeof className === 'function' ? className(values) : className
          )
        }
        offset={offset}
        {...props}
      />
    )
  }
)

Tooltip.displayName = 'Tooltip'
