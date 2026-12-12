import { tv, type VariantProps } from 'tailwind-variants'

import { fullWidthToken, radiusTokens } from '@/tokens'

export const buttonPrefixStyles = tv({
  base: 'button__prefix'
})

export const buttonContentStyles = tv({
  base: 'button__content'
})

export const buttonSuffixStyles = tv({
  base: 'button__suffix'
})

export const buttonStyles = tv({
  base: 'button',
  variants: {
    fullWidth: fullWidthToken,
    radius: radiusTokens,
    size: {
      xs: 'button--xs',
      sm: 'button--sm',
      md: 'button--md',
      lg: 'button--lg',
      xl: 'button--xl',
      '2xl': 'button--2xl',
      '3xl': 'button--3xl',
      '4xl': 'button--4xl'
    },
    animation: {
      scale: 'button--scale-animation'
    },
    transitionColor: {
      true: 'button--color-transition',
      false: ''
    },
    variant: {
      none: '',
      solid: 'button--solid',
      outline: 'button--outline',
      ghost: 'button--ghost'
    }
  }
})

export type ButtonSizes = VariantProps<typeof buttonStyles>['size']
export type ButtonVariants = VariantProps<typeof buttonStyles>['variant']
