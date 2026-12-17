import { tv } from 'tailwind-variants'

export const linkStyles = tv({
  base: 'link',
  variants: {
    weight: {
      normal: 'link--weight-normal',
      medium: 'link--weight-medium',
      semibold: 'link--weight-semibold',
      bold: 'link--weight-bold'
    },
    underline: {
      true: 'link--underline'
    },
    italic: {
      true: 'link--italic'
    },
    transitionColor: {
      true: 'link--transition-color'
    }
  }
})
