import { tv } from 'tailwind-variants'

import { radiusTokens } from '@/tokens'

export const checkboxFieldStyles = tv({
  base: 'checkbox-field'
})

export const checkboxIndicatorStyles = tv({
  base: 'checkbox__indicator',
  variants: {
    radius: radiusTokens
  }
})

export const checkboxDescriptionStyles = tv({
  base: 'checkbox__description'
})

export const checkboxStyles = tv({
  base: 'checkbox',
  variants: {
    transitionColor: {
      true: 'checkbox--transition-color'
    }
  }
})
