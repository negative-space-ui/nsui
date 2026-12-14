import { type CSSProperties, forwardRef } from 'react'
import { Input as AriaInput, type InputProps as AriaInputProps } from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import type { Radius } from '@/types/radius'
import { cn } from '@/utils/cn'

import {
  inputContentStyles,
  inputPrefixStyles,
  inputStyles,
  inputSuffixStyles,
  type InputVariants
} from './Input.styles'

export interface InputProps extends Omit<
  AriaInputProps,
  'className' | 'style' | 'prefix' | 'size'
> {
  /**
   * Custom class names for different parts of the input.
   */
  classNames?: {
    root?: string
    prefix?: string
    content?: string
    suffix?: string
  }
  /**
   * Custom inline styles for different parts of the input.
   */
  styles?: {
    root?: CSSProperties
    prefix?: CSSProperties
    content?: CSSProperties
    suffix?: CSSProperties
  }
  /**
   * Prefix element to be displayed before the input.
   */
  prefix?: React.ReactNode
  /**
   * Suffix element to be displayed after the input.
   */
  suffix?: React.ReactNode
  /**
   * Variant of the input, e.g., 'outline'.
   */
  /**
   * If true, the input will take the full width of its container.
   */
  fullWidth?: boolean
  /**
   * Controls the border radius of the button.
   */
  radius?: Radius
  /**
   * Variant of the input, e.g., 'outline'.
   */
  variant?: InputVariants
  /**
   * Enables smooth transitions between color-related states.
   * Enabled by default.
   */
  transitionColor?: boolean
  /**
   * Applies the `danger` color scheme, overriding the `color` prop.
   */
  isDanger?: boolean
  /**
   * Defines the button's color scheme.
   * Defaults to `muted`. Overridden by `isDanger` when enabled.
   */
  color?: 'neutral' | (string & {})
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      classNames,
      styles,
      prefix,
      suffix,
      fullWidth = false,
      radius,
      variant,
      transitionColor,
      isDanger,
      color = 'neutral',
      ...props
    },
    ref
  ) => {
    const { application, components } = useNSUI()

    const resolvedVariant = variant ?? components?.input?.defaultVariant

    const resolvedRadius = radius ?? application?.radius

    const resolvedTransitionColor = transitionColor ?? application?.transitionColor

    const resolvedColor = isDanger ? 'danger' : (color ?? 'neutral')

    return (
      <div
        className={cn(
          inputStyles({
            fullWidth,
            radius: resolvedRadius,
            transitionColor: resolvedTransitionColor,
            variant: resolvedVariant
          }),
          classNames?.root,
          `input--${resolvedColor}`
        )}
        style={styles?.root}
      >
        {prefix && (
          <span className={cn(inputPrefixStyles(), classNames?.prefix)} style={styles?.prefix}>
            {prefix}
          </span>
        )}
        <AriaInput
          {...props}
          ref={ref}
          className={cn(inputContentStyles(), classNames?.content)}
          style={styles?.content}
        />
        {suffix && (
          <span className={cn(inputSuffixStyles(), classNames?.suffix)} style={styles?.suffix}>
            {suffix}
          </span>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
