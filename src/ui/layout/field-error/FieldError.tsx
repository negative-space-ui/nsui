import {
  FieldError as AriaFieldError,
  type FieldErrorProps as FieldAriaFieldErrorProps
} from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import { cn } from '@/utils/cn'

import { fieldErrorStyles } from './FieldError.styles'

export interface FieldErrorProps extends FieldAriaFieldErrorProps {
  transitionColor?: boolean
}

export const FieldError = ({
  className = undefined,
  transitionColor,
  ...props
}: FieldErrorProps) => {
  const { application } = useNSUI()

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor

  return (
    <AriaFieldError
      {...props}
      className={(values) =>
        cn(
          fieldErrorStyles({ transitionColor: resolvedTransitionColor }),
          typeof className === 'function' ? className(values) : className
        )
      }
    />
  )
}
