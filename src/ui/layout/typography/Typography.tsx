import type { ComponentPropsWithoutRef, ReactElement } from 'react'

import { useNSUI } from '@/provider/useNSUI'
import { cn } from '@/utils/cn'

import { typographyStyles } from './Typography.styles'

export type TypographyAs = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'

export type TypographyProps<T extends TypographyAs = 'p'> = {
  /**
   * The HTML element to render the typography as.
   */
  as?: T
  /**
   * The weight of the typography. Can be 'normal', 'semibold', or 'bold'.
   * Defaults to 'normal' for paragraphs and 'semibold' for headings.
   */
  weight?: 'normal' | 'medium' | 'semibold' | 'bold'
  /**
   * Whether the typography should be underlined.
   */
  underline?: boolean
  /**
   * Whether the typography should be italic.
   */
  italic?: boolean
  /**
   * Enables smooth transitions between color-related states.
   * Enabled by default.
   */
  transitionColor?: boolean
  /**
   * The color of the typography.
   */
  color?: 'neutral' | 'muted' | (string & {})
} & Omit<ComponentPropsWithoutRef<T>, 'as'>

export const Typography = <T extends TypographyAs = 'p'>({
  as,
  className,
  transitionColor,
  weight,
  underline = false,
  italic = false,
  color = 'neutral',
  ...props
}: TypographyProps<T>): ReactElement => {
  const Component = as ?? 'p'

  const { application } = useNSUI()

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor

  const resolvedWeight = Component === 'p' ? (weight ?? 'normal') : 'semibold'

  return (
    <Component
      {...props}
      className={cn(
        typographyStyles({
          as: Component,
          transitionColor: resolvedTransitionColor,
          weight: resolvedWeight,
          underline,
          italic
        }),
        `typography--${color}`,
        className
      )}
    />
  )
}
