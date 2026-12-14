import { type CSSProperties, forwardRef } from 'react'
import {
  Input as AriaInput,
  InputContext,
  type InputProps as AriaInputProps,
  useContextProps
} from 'react-aria-components'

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
  classNames?: {
    root?: string
    prefix?: string
    content?: string
    suffix?: string
  }
  styles?: {
    root?: CSSProperties
    prefix?: CSSProperties
    content?: CSSProperties
    suffix?: CSSProperties
  }
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  fullWidth?: boolean
  radius?: Radius
  variant?: InputVariants
  transitionColor?: boolean
  isInvalid?: boolean
  isDanger?: boolean
  color?: 'neutral' | (string & {})
}

export const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const [contextProps, mergedRef] = useContextProps(props, ref, InputContext)

  const {
    classNames,
    styles,
    prefix,
    suffix,
    fullWidth = false,
    radius,
    variant,
    transitionColor,
    isInvalid,
    isDanger,
    color = 'neutral',
    ...inputProps
  } = contextProps

  const { application, components } = useNSUI()

  const resolvedVariant = variant ?? components?.input?.defaultVariant
  const resolvedRadius = radius ?? application?.radius

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor

  const resolvedIsInvalid = isInvalid ?? Boolean(inputProps['aria-invalid'])

  const resolvedIsDanger = resolvedIsInvalid || isDanger

  const resolvedColor = resolvedIsDanger ? 'danger' : color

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
        {...inputProps}
        ref={mergedRef}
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
})

Input.displayName = 'Input'
