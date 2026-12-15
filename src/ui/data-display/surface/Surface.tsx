import type { HTMLAttributes } from 'react'

import { useNSUI } from '@/provider/useNSUI'
import type { Radius } from '@/types/radius'
import { cn } from '@/utils/cn'

import { surfaceStyles } from './Surface.styles'

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The border radius of the surface.
   */
  radius?: Radius
  /**
   * Whether the surface should have a transition color effect.
   */
  transitionColor?: boolean
  /**
   * Defines the color variant of the surface.
   */
  color?: 'muted' | (string & {})
}

export const Surface = ({
  transitionColor,
  radius,
  className,
  color = 'muted',
  ...props
}: SurfaceProps) => {
  const { application } = useNSUI()

  const resolvedRadius = radius ?? application?.radius

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor

  return (
    <div
      className={cn(
        surfaceStyles({ radius: resolvedRadius, transitionColor: resolvedTransitionColor }),
        className,
        `surface--${color}`
      )}
      {...props}
    />
  )
}
