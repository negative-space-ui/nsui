import { type CSSProperties, forwardRef } from 'react'
import { Label as AriaLabel, type LabelProps as AriaLabelProps } from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import { cn } from '@/utils/cn'

import { labelIndicatorStyles, labelStyles } from './Label.styles'

export interface LabelProps extends Omit<AriaLabelProps, 'className' | 'style'> {
  classNames?: {
    root?: string
    indicator?: string
  }
  styles?: {
    root?: CSSProperties
    indicator?: CSSProperties
  }
  isRequired?: boolean
  isDanger?: boolean
  transitionColor?: boolean
  color?: 'neutral' | (string & {})
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  (
    { classNames, styles, isRequired, isDanger, color, transitionColor, children, ...labelProps },
    ref
  ) => {
    const { application } = useNSUI()

    const resolvedTransitionColor = transitionColor ?? application?.transitionColor

    const resolvedColor = isDanger ? 'danger' : color

    return (
      <AriaLabel
        {...labelProps}
        ref={ref}
        className={cn(
          labelStyles({ transitionColor: resolvedTransitionColor }),
          `label--${resolvedColor}`,
          classNames?.root
        )}
        style={styles?.root}
      >
        {children}
        {isRequired && (
          <span
            className={cn(labelIndicatorStyles(), classNames?.indicator)}
            style={styles?.indicator}
            aria-hidden="true"
          >
            *
          </span>
        )}
      </AriaLabel>
    )
  }
)

Label.displayName = 'Label'
