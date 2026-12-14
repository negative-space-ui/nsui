import { tv, type VariantProps } from 'tailwind-variants'

import { fullWidthToken, radiusTokens } from '@/tokens'

export const inputPrefixStyles = tv({
  base: 'input__prefix'
})

export const inputContentStyles = tv({
  base: 'input__content'
})

export const inputSuffixStyles = tv({
  base: 'input__suffix'
})

export const inputStyles = tv({
  base: 'input',
  variants: {
    fullWidth: fullWidthToken,
    radius: radiusTokens,
    transitionColor: {
      true: 'input--transition-color'
    },
    variant: {
      none: '',
      solid: 'input--solid',
      underline: 'input--underline'
    }
  }
})

export type InputVariants = VariantProps<typeof inputStyles>['variant']
