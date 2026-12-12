import { tv } from 'tailwind-variants'

export const typographyStyles = tv({
  base: 'typography',
  variants: {
    as: {
      h1: 'typography--h1',
      h2: 'typography--h2',
      h3: 'typography--h3',
      h4: 'typography--h4',
      h5: 'typography--h5',
      h6: 'typography--h6',
      p: 'typography--body',
      span: 'typography--body'
    },
    transitionColor: {
      true: 'typography--transition-color',
      false: ''
    },
    weight: {
      normal: 'typography--weight-normal',
      medium: 'typography--weight-medium',
      semibold: 'typography--weight-semibold',
      bold: 'typography--weight-bold'
    },
    underline: {
      true: 'typography--underline',
      false: ''
    },
    italic: {
      true: 'typography--italic',
      false: ''
    }
  }
})
