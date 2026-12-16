import { tv } from 'tailwind-variants'

export const headingStyles = tv({
  base: 'heading',
  variants: {
    level: {
      1: 'heading--level-1',
      2: 'heading--level-2',
      3: 'heading--level-3',
      4: 'heading--level-4',
      5: 'heading--level-5',
      6: 'heading--level-6'
    },
    weight: {
      normal: 'heading--weight-normal',
      medium: 'heading--weight-medium',
      semibold: 'heading--weight-semibold',
      bold: 'heading--weight-bold'
    },
    underline: {
      true: 'heading--underline'
    },
    italic: {
      true: 'heading--italic'
    },
    transitionColor: {
      true: 'heading--transition-color'
    }
  }
})
