import { tv, type VariantProps } from 'tailwind-variants'

export const checkmarkStyles = tv({
  base: 'checkmark',
  variants: {
    animations: {
      fade: 'checkmark--animation-fade',
      pop: 'checkmark--animation-pop'
    },
    transitionColor: {
      true: 'checkmark--transition-color'
    }
  }
})

export type CheckmarkAnimations = VariantProps<typeof checkmarkStyles>['animations']
