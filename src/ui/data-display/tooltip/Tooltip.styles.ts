import { tv } from 'tailwind-variants'

import { radiusTokens } from '@/tokens'

export const tooltipStyles = tv({
  base: 'tooltip',
  variants: {
    radius: radiusTokens,
    animationScale: {
      true: 'tooltip--animation-scale'
    },
    animationFade: {
      true: 'tooltip--animation-fade'
    },
    transitionColor: {
      true: 'tooltip--transition-color'
    }
  }
})
