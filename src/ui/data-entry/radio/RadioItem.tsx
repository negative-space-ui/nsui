import type { CSSProperties, ReactNode } from 'react'
import { RadioButton, RadioField, type RadioFieldProps } from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import type { Radius } from '@/types/radius'
import { cn } from '@/utils/cn'

import { Body } from '../../layout/body/Body'
import {
  type RadioAnimations,
  radioDescriptionStyles,
  radioFieldStyles,
  radioIndicatorStyles,
  radioStyles
} from './Radio.styles'

export interface RadioItemProps extends Omit<RadioFieldProps, 'children' | 'className' | 'style'> {
  /**
   * The label content for the radio.
   */
  children?: ReactNode
  /**
   * Custom class names for the different parts of the component.
   */
  classNames?: {
    root?: string
    radio?: string
    indicator?: string
    description?: string
  }
  /**
   * Custom styles for the different parts of the component.
   */
  styles?: {
    root?: CSSProperties
    radio?: CSSProperties
    indicator?: CSSProperties
    description?: CSSProperties
  }
  /**
   * The description content for the radio.
   */
  description?: string
  /**
   * The animation for the radio.
   */
  animations?: RadioAnimations[]
  /**
   * The radius of the radio indicator.
   */
  radius?: Radius
  /**
   * Whether color changes should be animated.
   */
  transitionColor?: boolean
  /**
   * The color of the radio indicator.
   */
  color?: 'neutral' | (string & {})
}

export const RadioItem = ({
  children,
  classNames,
  styles,
  animations,
  description,
  radius = 'full',
  transitionColor,
  color = 'neutral',
  ...props
}: RadioItemProps) => {
  const { application, components } = useNSUI()

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor

  const resolvedAnimations = animations ?? components?.radio?.defaultAnimations

  return (
    <RadioField
      {...props}
      className={cn(radioFieldStyles(), classNames?.root)}
      style={styles?.root}
    >
      <RadioButton
        className={({ isInvalid }) =>
          cn(
            ...(resolvedAnimations ?? []).map((item) => radioStyles({ animations: item })),
            radioStyles({ transitionColor: resolvedTransitionColor }),
            classNames?.radio,
            `radio--${isInvalid ? 'danger' : color}`
          )
        }
        style={styles?.radio}
      >
        <span
          aria-hidden="true"
          className={cn(radioIndicatorStyles({ radius }), classNames?.indicator)}
          style={styles?.indicator}
        />
        {children && <span>{children}</span>}
      </RadioButton>

      {description && (
        <Body
          slot="description"
          className={cn(radioDescriptionStyles(), classNames?.description)}
          style={styles?.description}
        >
          {description}
        </Body>
      )}
    </RadioField>
  )
}
