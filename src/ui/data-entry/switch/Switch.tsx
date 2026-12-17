import type { CSSProperties } from 'react'
import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import { cn } from '@/utils/cn'

import { switchStyles, switchThumbStyles, switchTrackStyles } from './Switch.styles'

export interface SwitchProps extends Omit<AriaSwitchProps, 'className' | 'style'> {
  /**
   * Custom class names for the switch components.
   */
  classNames?: {
    root?: string
    track?: string
    thumb?: string
  }
  /**
   * Custom inline styles for the switch components.
   */
  styles?: {
    root?: CSSProperties
    track?: CSSProperties
    thumb?: CSSProperties
  }
  /**
   * Enable transition for the switch track color.
   */
  transitionColor?: boolean
}

export const Switch = ({ classNames, styles, transitionColor, ...props }: SwitchProps) => {
  const { application } = useNSUI()

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor

  return (
    <AriaSwitch
      className={cn(switchStyles({ transitionColor: resolvedTransitionColor }), classNames?.root)}
      style={styles?.root}
      {...props}
    >
      <div className={cn(switchTrackStyles(), classNames?.track)} style={styles?.track}>
        <div className={cn(switchThumbStyles(), classNames?.thumb)} style={styles?.thumb} />
      </div>
    </AriaSwitch>
  )
}
