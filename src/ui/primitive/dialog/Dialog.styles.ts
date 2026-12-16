import { tv } from 'tailwind-variants'

export const dialogStyles = tv({
  base: 'dialog',
  variants: {
    transitionColor: {
      true: 'dialog--transition-color'
    }
  }
})
