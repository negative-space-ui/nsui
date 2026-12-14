import { tv } from 'tailwind-variants'

export const labelIndicatorStyles = tv({
  base: 'label__indicator'
})

export const labelStyles = tv({
  base: 'label',
  variants: {
    transitionColor: {
      true: 'label--transition-color',
      false: ''
    }
  }
})
