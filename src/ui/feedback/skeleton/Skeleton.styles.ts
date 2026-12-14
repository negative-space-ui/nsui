import { tv } from 'tailwind-variants'

export const skeletonStyles = tv({
  base: 'skeleton',
  variants: {
    transitionColor: {
      true: 'skeleton--transition-color',
      false: ''
    }
  }
})
