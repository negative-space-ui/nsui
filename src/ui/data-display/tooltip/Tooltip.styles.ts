import { tv, type VariantProps } from 'tailwind-variants'

import { radiusTokens } from '@/tokens'

export const tooltipStyles = tv({
  base: 'tooltip',
  variants: {
    radius: radiusTokens,
    animations: {
      fade: 'tooltip--animation-fade',
      scale: 'tooltip--animation-scale'
    },
    transitionColor: {
      true: 'tooltip--transition-color'
    }
  }
})

export type TooltipAnimations = VariantProps<typeof tooltipStyles>['animations']
