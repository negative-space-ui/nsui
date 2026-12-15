import { tv } from 'tailwind-variants'

import { radiusTokens } from '@/tokens'

export const surfaceStyles = tv({
  base: 'surface',
  variants: {
    radius: radiusTokens,
    transitionColor: {
      true: 'surface--transition-color'
    }
  }
})
