import { tv } from 'tailwind-variants'

export const fieldErrorStyles = tv({
  base: 'field-error',
  variants: {
    transitionColor: {
      true: 'field-error--transition-color',
      false: ''
    }
  }
})
