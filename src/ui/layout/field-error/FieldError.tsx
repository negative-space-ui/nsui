import {
  FieldError as AriaFieldError,
  type FieldErrorProps as FieldAriaFieldErrorProps
} from 'react-aria-components'

import { cn } from '@/utils/cn'

import { fieldErrorStyles } from './FieldError.styles'

export interface FieldErrorProps extends FieldAriaFieldErrorProps {
  transitionColor?: boolean
}

export const FieldError = ({ transitionColor, ...props }: FieldErrorProps) => {
  return <AriaFieldError {...props} className={cn(fieldErrorStyles({ transitionColor }))} />
}
