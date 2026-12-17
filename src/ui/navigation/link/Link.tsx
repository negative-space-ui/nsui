import { forwardRef } from 'react'
import { Link as AriaLink, type LinkProps as AriaLinkProps } from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import { cn } from '@/utils/cn'

import { linkStyles } from './Link.styles'

export interface LinkProps extends AriaLinkProps {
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

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      className = undefined,
      weight,
      underline,
      italic,
      transitionColor,
      color = 'neutral',
      ...props
    },
    ref
  ) => {
    const { application, components } = useNSUI()

    const resolvedUnderline = underline ?? components?.link?.defaultUnderline

    const resolvedTransitionColor = transitionColor ?? application?.transitionColor

    return (
      <AriaLink
        {...props}
        ref={ref}
        className={(values) =>
          cn(
            linkStyles({
              weight,
              underline: resolvedUnderline,
              italic,
              transitionColor: resolvedTransitionColor
            }),
            typeof className === 'function' ? className(values) : className,
            `link--${color}`
          )
        }
      />
    )
  }
)
