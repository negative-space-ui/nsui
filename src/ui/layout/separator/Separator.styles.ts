import { tv } from 'tailwind-variants'

export const separatorStyles = tv({
  base: 'separator',
  variants: {
    transitionColor: {
      true: 'separator--transition-color'
    }
  }
})
