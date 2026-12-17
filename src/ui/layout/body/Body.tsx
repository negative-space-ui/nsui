import { Text as AriaText, type TextProps as AriaTextProps } from 'react-aria-components'

import { cn } from '@/utils/cn'

import { bodyStyles } from './Body.styles'

export interface BodyProps extends AriaTextProps {
  /**
   * Whether the body should be underlined.
   */
  /**
   * The font weight of the text.
   */
  weight?: 'normal' | 'medium' | 'semibold' | 'bold'
  /**
   * Whether the body should be underlined.
   */
  underline?: boolean
  /**
   * Whether the body should be italicized.
   */
  italic?: boolean
  /**
   * Whether the body should have a transition color effect.
   */
  transitionColor?: boolean
  /**
   * The color of the body.
   */
  color?: 'neutral' | 'muted' | (string & {})
}

export const Body = ({
  className = undefined,
  weight = 'normal',
  underline = false,
  italic = false,
  color = 'neutral',
  transitionColor = false,
  ...props
}: Readonly<BodyProps>) => {
  return (
    <AriaText
      className={cn(
        bodyStyles({ underline, italic, weight, transitionColor }),
        className,
        `body--${color}`
      )}
      {...props}
    />
  )
}
