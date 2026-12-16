import { tv } from 'tailwind-variants'

import { radiusTokens } from '@/tokens'

export const modalOverlayStyles = tv({
  base: 'modal__overlay',
  variants: {
    showOverlay: {
      true: 'modal__overlay--visible'
    }
  }
})

export const modalStyles = tv({
  base: 'modal',
  variants: {
    radius: radiusTokens,
    animationScale: {
      true: 'modal--animation-scale'
    },
    animationFade: {
      true: 'modal--animation-fade'
    },
    transitionColor: {
      true: 'modal--transition-color'
    }
  }
})
