import { type CSSProperties, forwardRef, type ReactNode, useCallback } from 'react'
import { Button as AriaButtom, type ButtonProps as AriaButtonProps } from 'react-aria-components'

import { useRipple } from '@/hooks/useRipple'
import { useNSUI } from '@/provider/useNSUI'
import type { Radius } from '@/types/radius'
import { cn, composeTV } from '@/utils/cn'

import {
  buttonContentStyles,
  buttonPrefixStyles,
  buttonStyles,
  buttonSuffixStyles,
  type ButtonVariants
} from './Button.styles'

export interface ButtonProps extends Omit<AriaButtonProps, 'className' | 'style'> {
  /**
   * Custom class names for different parts of the button.
   */
  classNames?: {
    root?: string
    prefix?: string
    content?: string
    suffix?: string
  }
  /**
   * Custom inline styles for different parts of the button.
   */
  styles?: {
    root?: CSSProperties
    prefix?: CSSProperties
    content?: CSSProperties
    suffix?: CSSProperties
  }
  /**
   * Content to be displayed before the button's main content.
   */
  prefix?: ReactNode
  /**
   * Content to be displayed after the button's main content.
   */
  suffix?: ReactNode
  /**
   * Expands the button to fill the width of its container.
   */
  fullWidth?: boolean
  /**
   * Controls the border radius of the button.
   */
  radius?: Radius
  /**
   * Configures the button's interactive animations.
   */
  animation?: {
    /**
     * Enables the ripple effect on interaction.
     * Enabled by default, except for the `none` and `ghost` variants.
     */
    ripple?: boolean
    /**
     * Enables the scale effect when the button is pressed.
     * Enabled by default.
     */
    scale?: boolean
  }
  /**
   * Enables smooth transitions between color-related states.
   * Enabled by default.
   */
  transitionColor?: boolean
  /**
   * Defines the visual style of the button.
   */
  variant?: ButtonVariants
  /**
   * Applies the `danger` color scheme, overriding the `color` prop.
   */
  isDanger?: boolean
  /**
   * Defines the button's color scheme.
   * Defaults to `neutral`. Overridden by `isDanger` when enabled.
   */
  color?: 'neutral' | (string & {})
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      classNames,
      styles,
      prefix,
      children,
      suffix,
      fullWidth = false,
      radius,
      animation,
      transitionColor,
      isDanger,
      variant,
      color,
      onPress,
      isDisabled,
      isPending,
      ...props
    },
    ref
  ) => {
    const { application, components } = useNSUI()

    const resolvedRadius = radius ?? application?.radius

    const resolvedVariant = variant ?? components?.button?.defaultVariant

    const resolvedRippleAnimation =
      animation?.ripple ?? !['none', 'ghost'].includes(resolvedVariant as string)

    const resolvedAnimation = (animation?.scale ?? true) ? ('scale' as const) : undefined

    const resolvedTransitionColor = transitionColor ?? application?.transitionColor

    const resolvedColor = isDanger ? 'danger' : (color ?? 'neutral')

    const { ref: buttonRef, createRipple } = useRipple(ref)

    const handlePointerDown = useCallback(
      (e: React.PointerEvent<HTMLButtonElement>) => {
        if (!resolvedRippleAnimation || isDisabled || isPending) return

        createRipple({
          x: e.clientX,
          y: e.clientY
        })
      },
      [createRipple, resolvedRippleAnimation, isDisabled, isPending]
    )

    return (
      <AriaButtom
        {...props}
        ref={buttonRef}
        className={composeTV(
          classNames?.root,
          buttonStyles,
          {
            fullWidth,
            radius: resolvedRadius,
            transitionColor: resolvedTransitionColor,
            animation: resolvedAnimation,
            variant: resolvedVariant
          },
          `button--${resolvedColor}`
        )}
        style={styles?.root}
        onPress={onPress}
        onPointerDown={handlePointerDown}
        isDisabled={isDisabled}
        isPending={isPending}
      >
        {prefix && (
          <span className={cn(buttonPrefixStyles(), classNames?.prefix)} style={styles?.prefix}>
            {prefix}
          </span>
        )}
        <span className={cn(buttonContentStyles(), classNames?.content)} style={styles?.content}>
          {children as ReactNode}
        </span>
        {suffix && (
          <span className={cn(buttonSuffixStyles(), classNames?.suffix)} style={styles?.suffix}>
            {suffix}
          </span>
        )}
      </AriaButtom>
    )
  }
)
