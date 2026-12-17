import { type CSSProperties, forwardRef } from 'react'
import { Label as AriaLabel, type LabelProps as AriaLabelProps } from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import { cn } from '@/utils/cn'

import { labelIndicatorStyles, labelStyles } from './Label.styles'

export interface LabelProps extends Omit<AriaLabelProps, 'className' | 'style'> {
  /**
   * The class names for the label and its indicator.
   */
  classNames?: {
    root?: string
    indicator?: string
  }
  /**
   * The styles for the label and its indicator.
   */
  styles?: {
    root?: CSSProperties
    indicator?: CSSProperties
  }
  /**
   * Whether the label text is required.
   */
  isRequired?: boolean
  /**
   * Whether the label text indicates a danger state.
   */
  isDanger?: boolean
  /**
   * Whether the label text should have a transition color effect.
   */
  transitionColor?: boolean
  /**
   * The color of the label text.
   */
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
