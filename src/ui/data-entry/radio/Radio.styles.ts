import { tv, type VariantProps } from 'tailwind-variants'

import { radiusTokens } from '@/tokens'

export const radioGroupStyles = tv({ base: 'radio-group' })

export const radioGroupItemsStyles = tv({ base: 'radio-group__items' })

export const radioGroupDescriptionStyles = tv({ base: 'radio-group__description' })

export const radioFieldStyles = tv({ base: 'radio-field' })

export const radioDescriptionStyles = tv({ base: 'radio__description' })

export const radioStyles = tv({
  base: 'radio',
  variants: {
    transitionColor: { true: 'radio--transition-color' },
    animations: { fade: 'radio--animation-fade' }
  }
})

export const radioIndicatorStyles = tv({
  base: 'radio__indicator',
  variants: { radius: radiusTokens }
})

export type RadioAnimations = VariantProps<typeof radioStyles>['animations']
