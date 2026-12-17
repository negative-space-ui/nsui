import { tv } from 'tailwind-variants'

export const switchTrackStyles = tv({
  base: 'switch__track'
})

export const switchThumbStyles = tv({
  base: 'switch__thumb'
})

export const switchStyles = tv({
  base: 'switch',
  variants: {
    transitionColor: {
      true: 'switch--transition-color'
    }
  }
})
