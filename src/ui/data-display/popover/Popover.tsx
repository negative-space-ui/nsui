import { forwardRef } from 'react'
import {
  Popover as AriaPopover,
  type PopoverProps as AriaPopoverProps
} from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import type { Radius } from '@/types/radius'
import { cn } from '@/utils/cn'

import { type PopoverAnimations, popoverStyles } from './Popover.styles'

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
  animations?: PopoverAnimations[]
}

export const Popover = forwardRef<HTMLDivElement, PopoverProps>(
  ({ className = null, radius, transitionColor, animations, ...props }, ref) => {
    const { application, components } = useNSUI()

    const resolvedRadius = radius ?? application?.radius

    const resolvedTransitionColor = transitionColor ?? application?.transitionColor

    const resolvedAnimations = animations ?? components?.popover?.defaultAnimations ?? []

    return (
      <AriaPopover
        {...props}
        ref={ref}
        className={(values) =>
          cn(
            ...resolvedAnimations.map((item) => popoverStyles({ animations: item })),
            popoverStyles({
              radius: resolvedRadius,
              transitionColor: resolvedTransitionColor
            }),
            typeof className === 'function' ? className(values) : className
          )
        }
      />
    )
  }
)

Popover.displayName = 'Popover'
