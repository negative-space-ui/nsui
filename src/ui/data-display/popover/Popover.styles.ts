import { tv } from 'tailwind-variants'

import { radiusTokens } from '@/tokens'

export const popoverStyles = tv({
  base: 'popover',
  variants: {
    radius: radiusTokens,
    animationScale: {
      true: 'popover--animation-scale'
    },
    animationFade: {
      true: 'popover--animation-fade'
    },
    transitionColor: {
      true: 'popover--transition-color'
    }
  }
})
