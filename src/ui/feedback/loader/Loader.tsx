import { type HTMLAttributes } from 'react'

import { useNSUI } from '@/provider/useNSUI'
import { cn } from '@/utils/cn'

import { type LoaderSizes, loaderStyles, type LoaderVariants } from './Loader.styles'

export interface LoaderProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Defines whether the loader should transition its color.
   */
  transitionColor?: boolean
  /**
   * Defines the color of the loader.
   */
  color?: 'neutral' | 'muted' | (string & {})
  /**
   * Defines the size of the loader.
   */
  size?: LoaderSizes
  /**
   * Defines the variant of the loader.
   */
  variant?: LoaderVariants
}

export const Loader = ({
  className,
  transitionColor,
  color = 'muted',
  size = 'md',
  variant = 'spinner',
  ...props
}: LoaderProps) => {
  const { application } = useNSUI()

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor

  return (
    <div
      className={cn(
        loaderStyles({ transitionColor: resolvedTransitionColor, size, variant }),
        className,
        `loader-${color}`
      )}
      role="status"
      {...props}
    />
  )
}
