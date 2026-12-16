import { tv } from 'tailwind-variants'

export const bodyStyles = tv({
  base: 'body',
  variants: {
    weight: {
      normal: 'body--weight-normal',
      medium: 'body--weight-medium',
      semibold: 'body--weight-semibold',
      bold: 'body--weight-bold'
    },
    underline: {
      true: 'body--underline'
    },
    italic: {
      true: 'body--italic'
    },
    transitionColor: {
      true: 'body--transition-color'
    }
  }
})
