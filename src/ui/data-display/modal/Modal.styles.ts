import { tv, type VariantProps } from 'tailwind-variants'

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
    animations: {
      scale: 'modal--animation-scale',
      fade: 'modal--animation-fade'
    },
    transitionColor: {
      true: 'modal--transition-color'
    }
  }
})

export type ModalAnimations = VariantProps<typeof modalStyles>['animations']
