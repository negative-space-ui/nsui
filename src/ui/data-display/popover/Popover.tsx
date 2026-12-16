import { forwardRef } from 'react'
import {
  Popover as AriaPopover,
  type PopoverProps as AriaPopoverProps
} from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import type { Radius } from '@/types/radius'
import { cn } from '@/utils/cn'

import { popoverStyles } from './Popover.styles'

export interface PopoverProps extends AriaPopoverProps {
  /**
   * The border radius of the popover.
   */
  radius?: Radius
  /**
   * Whether to apply a transition to color-related properties.
   */
  transitionColor?: boolean
  /**
   * The animation settings for the popover.
   */
  animation?: {
    scale?: boolean
    fade?: boolean
  }
}

export const Popover = forwardRef<HTMLDivElement, PopoverProps>(
  ({ className = null, radius, transitionColor, animation, ...props }, ref) => {
    const { application, components } = useNSUI()

    const resolvedRadius = radius ?? application?.radius

    const resolvedTransitionColor = transitionColor ?? application?.transitionColor

    const resolvedAnimationScale = animation?.scale ?? components?.popover?.defaultAnimations?.scale
    const resolvedAnimationFade = animation?.fade ?? components?.popover?.defaultAnimations?.fade

    return (
      <AriaPopover
        {...props}
        ref={ref}
        className={(values) =>
          cn(
            popoverStyles({
              radius: resolvedRadius,
              transitionColor: resolvedTransitionColor,
              animationScale: resolvedAnimationScale,
              animationFade: resolvedAnimationFade
            }),
            typeof className === 'function' ? className(values) : className
          )
        }
      />
    )
  }
)

Popover.displayName = 'Popover'
