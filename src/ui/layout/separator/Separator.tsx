import {
  Separator as AriaSeparator,
  type SeparatorProps as AriaSeparatorProps
} from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import { cn } from '@/utils/cn'

import { separatorStyles } from './Separator.styles'

export interface SeparatorProps extends AriaSeparatorProps {
  /**
   * Whether the separator should transition its color.
   */
  transitionColor?: boolean
  /**
   * The color of the separator.
   */
  color?: 'neutral' | 'muted' | (string & {})
}

export const Separator = ({
  className = undefined,
  transitionColor,
  color = 'muted',
  ...props
}: SeparatorProps) => {
  const { application } = useNSUI()

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor

  return (
    <AriaSeparator
      {...props}
      className={cn(
        separatorStyles({ transitionColor: resolvedTransitionColor }),
        className,
        `separator--${color}`
      )}
    />
  )
}
