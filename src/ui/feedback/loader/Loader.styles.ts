import { tv, type VariantProps } from 'tailwind-variants'

export const loaderStyles = tv({
  base: 'loader',
  variants: {
    transitionColor: {
      true: 'loader--transition-color',
      false: ''
    },
    size: {
      sm: 'loader--sm',
      md: 'loader--md',
      lg: 'loader--lg',
      xl: 'loader--xl'
    },
    variant: {
      spinner: 'loader--spinner'
    }
  }
})

export type LoaderSizes = VariantProps<typeof loaderStyles>['size']

export type LoaderVariants = VariantProps<typeof loaderStyles>['variant']
