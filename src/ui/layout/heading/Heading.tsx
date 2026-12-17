import {
  Heading as AriaHeading,
  type HeadingProps as AriaHeadingProps
} from 'react-aria-components'

import { cn } from '@/utils/cn'

import { headingStyles } from './Heading.styles'

export interface HeadingProps extends AriaHeadingProps {
  /**
   * The heading level (1-6).
   */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /**
   * Whether the heading should be underlined.
   */
  /**
   * The font weight of the heading.
   */
  weight?: 'normal' | 'medium' | 'semibold' | 'bold'
  /**
   * Whether the heading should be underlined.
   */
  underline?: boolean
  /**
   * Whether the heading should be italicized.
   */
  italic?: boolean
  /**
   * Whether the heading should have a transition color effect.
   */
  transitionColor?: boolean
  /**
   * The color of the heading.
   */
  color?: 'neutral' | 'muted' | (string & {})
}

export const Heading = ({
  className = undefined,
  level = 1,
  underline = false,
  italic = false,
  transitionColor = false,
  color = 'neutral',
  weight = 'semibold',
  ...props
}: Readonly<HeadingProps>) => {
  return (
    <AriaHeading
      level={level}
      className={cn(
        headingStyles({ level, underline, italic, weight, transitionColor }),
        className,
        `heading--${color}`
      )}
      {...props}
    />
  )
}
