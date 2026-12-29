import { tv, type VariantProps } from 'tailwind-variants'

import { radiusTokens } from '@/tokens'

export const popoverStyles = tv({
  base: 'popover',
  variants: {
    radius: radiusTokens,
    animations: {
      fade: 'popover--animation-fade',
      scale: 'popover--animation-scale'
    },
    transitionColor: {
      true: 'popover--transition-color'
    }
  }
})

export type PopoverAnimations = VariantProps<typeof popoverStyles>['animations']
